package com.mrapps.mindfinity;

import android.app.PendingIntent;
import androidx.activity.result.ActivityResult;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.IntentSenderRequest;
import androidx.activity.result.contract.ActivityResultContracts;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.auth.GoogleAuthUtil;
import com.google.android.gms.auth.api.identity.AuthorizationRequest;
import com.google.android.gms.auth.api.identity.AuthorizationResult;
import com.google.android.gms.auth.api.identity.Identity;
import com.google.android.gms.common.ConnectionResult;
import com.google.android.gms.common.GoogleApiAvailability;
import com.google.android.gms.common.api.ApiException;
import com.google.android.gms.common.api.CommonStatusCodes;
import com.google.android.gms.common.api.Scope;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Google sign-in and backup. The backup is one file in the hidden app folder of the learner's own Google Drive,
 * so there is no server, no password and no copy with the developer. Google recognises the app by its package name
 * and signing certificate, so no key or secret is stored here. Setup steps: docs/google-backup-setup.md
 */
@CapacitorPlugin(name = "CloudBackup")
public class CloudBackupPlugin extends Plugin {

    private static final Scope APP_FOLDER = new Scope("https://www.googleapis.com/auth/drive.appdata");
    private static final String FILES = "https://www.googleapis.com/drive/v3/files";
    private static final String UPLOAD = "https://www.googleapis.com/upload/drive/v3/files";
    private static final String FILE_NAME = "dailyreasoning-backup.json";
    private static final int MAX_BYTES = 5_000_000;

    /** Work that needs an access token. Runs off the main thread. */
    private interface Job {
        JSObject run(String token) throws IOException, JSONException;
    }

    private static final class HttpError extends IOException {

        final int status;

        HttpError(int status, String message) {
            super(message);
            this.status = status;
        }
    }

    private final ExecutorService network = Executors.newSingleThreadExecutor();
    private ActivityResultLauncher<IntentSenderRequest> consent;
    private PluginCall waitingCall;
    private Job waitingJob;

    @Override
    public void load() {
        consent = getBridge().registerForActivityResult(new ActivityResultContracts.StartIntentSenderForResult(), this::onConsent);
    }

    @Override
    protected void handleOnDestroy() {
        network.shutdown();
    }

    /** Shows Google's account chooser when needed, then says whose account it is and whether it holds a backup. */
    @PluginMethod
    public void connect(PluginCall call) {
        withToken(call, true, token -> {
            JSONObject about = new JSONObject(text(request("GET", "https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)", token, null, null)));
            JSONObject user = about.optJSONObject("user");
            JSObject result = download(token);
            result.put("email", user == null ? "" : user.optString("emailAddress", ""));
            return result;
        });
    }

    @PluginMethod
    public void load(PluginCall call) {
        withToken(call, true, this::download);
    }

    /**
     * Saves the backup. Unless "force" is set, it refuses when the file on Drive is not the one this phone saved last,
     * so one phone never silently replaces another phone's progress.
     */
    @PluginMethod
    public void save(PluginCall call) {
        String data = call.getString("data");
        if (data == null || data.isEmpty()) {
            call.reject("data is required", "bad_request");
            return;
        }
        String known = call.getString("version", "");
        boolean force = Boolean.TRUE.equals(call.getBoolean("force", false));
        withToken(call, Boolean.TRUE.equals(call.getBoolean("interactive", false)), token -> {
            JSONObject file = findFile(token);
            JSObject result = new JSObject();
            if (file != null && !force && !file.optString("md5Checksum").equals(known)) {
                result.put("conflict", true);
                return result;
            }
            byte[] body = data.getBytes(StandardCharsets.UTF_8);
            JSONObject saved = new JSONObject(text(file == null ? create(token, body)
                : request("PATCH", UPLOAD + "/" + file.getString("id") + "?uploadType=media&fields=id,md5Checksum", token, "application/json; charset=UTF-8", body)));
            result.put("conflict", false);
            result.put("version", saved.optString("md5Checksum"));
            return result;
        });
    }

    /** Deletes the backup from Drive and takes back the app's access. */
    @PluginMethod
    public void erase(PluginCall call) {
        withToken(call, true, token -> {
            JSONObject file;
            while ((file = findFile(token)) != null) request("DELETE", FILES + "/" + file.getString("id"), token, null, null);
            revoke(token);
            return new JSObject();
        });
    }

    /** Takes back the app's access and leaves the backup on Drive. */
    @PluginMethod
    public void disconnect(PluginCall call) {
        withToken(call, false, token -> {
            revoke(token);
            return new JSObject();
        });
    }

    // Access

    private void withToken(PluginCall call, boolean interactive, Job job) {
        if (GoogleApiAvailability.getInstance().isGooglePlayServicesAvailable(getContext()) != ConnectionResult.SUCCESS) {
            call.reject("Google Play services is not available", "unavailable");
            return;
        }
        AuthorizationRequest request = AuthorizationRequest.builder().setRequestedScopes(Collections.singletonList(APP_FOLDER)).build();
        Identity.getAuthorizationClient(getContext())
            .authorize(request)
            .addOnSuccessListener(result -> {
                if (!result.hasResolution()) run(call, result, job);
                else if (interactive) askConsent(call, result.getPendingIntent(), job);
                else call.reject("Sign in again", "signin_needed");
            })
            .addOnFailureListener(error -> fail(call, error));
    }

    private void askConsent(PluginCall call, PendingIntent intent, Job job) {
        if (intent == null || waitingCall != null) {
            call.reject("Google sign-in is already open", "busy");
            return;
        }
        waitingCall = call;
        waitingJob = job;
        try {
            consent.launch(new IntentSenderRequest.Builder(intent.getIntentSender()).build());
        } catch (RuntimeException error) {
            waitingCall = null;
            waitingJob = null;
            fail(call, error);
        }
    }

    private void onConsent(ActivityResult answer) {
        PluginCall call = waitingCall;
        Job job = waitingJob;
        waitingCall = null;
        waitingJob = null;
        if (call == null) return;
        try {
            run(call, Identity.getAuthorizationClient(getContext()).getAuthorizationResultFromIntent(answer.getData()), job);
        } catch (ApiException error) {
            fail(call, error);
        }
    }

    private void run(PluginCall call, AuthorizationResult access, Job job) {
        String token = access.getAccessToken();
        // Google lets people untick a permission on the consent screen.
        if (token == null || !access.getGrantedScopes().contains(APP_FOLDER.getScopeUri())) {
            call.reject("Drive permission was not given", "permission");
            return;
        }
        network.execute(() -> {
            try {
                call.resolve(job.run(token));
            } catch (Exception error) {
                if (error instanceof HttpError && ((HttpError) error).status == 401) forget(token);
                fail(call, error);
            }
        });
    }

    /** Drops a token Google no longer accepts, so the next try gets a new one. */
    private void forget(String token) {
        try {
            GoogleAuthUtil.clearToken(getContext(), token);
        } catch (Exception ignored) {
            // The next request simply fails the same way.
        }
    }

    private void revoke(String token) throws IOException {
        byte[] body = ("token=" + URLEncoder.encode(token, "UTF-8")).getBytes(StandardCharsets.UTF_8);
        request("POST", "https://oauth2.googleapis.com/revoke", null, "application/x-www-form-urlencoded", body);
        forget(token);
    }

    private void fail(PluginCall call, Exception error) {
        String code = "failed";
        if (error instanceof ApiException) {
            int status = ((ApiException) error).getStatusCode();
            if (status == CommonStatusCodes.CANCELED) code = "cancelled";
            else if (status == CommonStatusCodes.DEVELOPER_ERROR) code = "not_set_up";
            else if (status == CommonStatusCodes.NETWORK_ERROR) code = "offline";
        } else if (error instanceof HttpError) {
            int status = ((HttpError) error).status;
            code = status == 401 ? "signin_needed" : status == 403 ? "refused" : "failed";
        } else if (error instanceof IOException) {
            code = "offline";
        }
        call.reject(String.valueOf(error.getMessage()), code);
    }

    // Drive

    private JSONObject findFile(String token) throws IOException, JSONException {
        String query = URLEncoder.encode("name = '" + FILE_NAME + "' and trashed = false", "UTF-8");
        String url = FILES + "?spaces=appDataFolder&orderBy=modifiedTime%20desc&pageSize=1&fields=files(id,md5Checksum)&q=" + query;
        JSONArray files = new JSONObject(text(request("GET", url, token, null, null))).optJSONArray("files");
        return files == null || files.length() == 0 ? null : files.getJSONObject(0);
    }

    private JSObject download(String token) throws IOException, JSONException {
        JSONObject file = findFile(token);
        JSObject result = new JSObject();
        result.put("found", file != null);
        if (file != null) {
            result.put("version", file.optString("md5Checksum"));
            result.put("data", text(request("GET", FILES + "/" + file.getString("id") + "?alt=media", token, null, null)));
        }
        return result;
    }

    private byte[] create(String token, byte[] body) throws IOException, JSONException {
        String boundary = "dailyreasoning" + System.nanoTime();
        JSONObject about = new JSONObject().put("name", FILE_NAME).put("parents", new JSONArray().put("appDataFolder"));
        ByteArrayOutputStream parts = new ByteArrayOutputStream();
        parts.write(("--" + boundary + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + about + "\r\n--" + boundary
            + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n").getBytes(StandardCharsets.UTF_8));
        parts.write(body);
        parts.write(("\r\n--" + boundary + "--").getBytes(StandardCharsets.UTF_8));
        return request("POST", UPLOAD + "?uploadType=multipart&fields=id,md5Checksum", token, "multipart/related; boundary=" + boundary, parts.toByteArray());
    }

    private static byte[] request(String method, String url, String token, String type, byte[] body) throws IOException {
        HttpURLConnection connection = (HttpURLConnection) new URL(url).openConnection();
        try {
            connection.setRequestMethod(method);
            connection.setConnectTimeout(15000);
            connection.setReadTimeout(20000);
            if (token != null) connection.setRequestProperty("Authorization", "Bearer " + token);
            if (body != null) {
                connection.setDoOutput(true);
                connection.setRequestProperty("Content-Type", type);
                connection.setFixedLengthStreamingMode(body.length);
                try (OutputStream out = connection.getOutputStream()) {
                    out.write(body);
                }
            }
            int status = connection.getResponseCode();
            if (status < 200 || status > 299) throw new HttpError(status, "Google Drive answered " + status);
            try (InputStream in = connection.getInputStream()) {
                return readAll(in);
            }
        } finally {
            connection.disconnect();
        }
    }

    private static byte[] readAll(InputStream in) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] chunk = new byte[16384];
        int n;
        while ((n = in.read(chunk)) != -1) {
            out.write(chunk, 0, n);
            if (out.size() > MAX_BYTES) throw new IOException("Backup is too large");
        }
        return out.toByteArray();
    }

    private static String text(byte[] bytes) {
        return new String(bytes, StandardCharsets.UTF_8);
    }
}
