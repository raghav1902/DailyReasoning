package com.mrapps.mindfinity;

import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

public class MainActivity extends BridgeActivity {

    private static final long TOO_SOON_MS = 10_000;
    private static long pageLostAt = 0;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(HomeWidgetPlugin.class);
        registerPlugin(CloudBackupPlugin.class);
        registerPlugin(AutoPayPlugin.class);
        registerPlugin(SpeechPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        hardenWebView();
        surviveLostPage();
    }

    /**
     * A phone that is short of memory ends the process that draws the page. Unless the app says that it has dealt with
     * it, Android then ends the whole app, and the learner sees a crash. Progress is saved after every answer, so
     * opening the page again is enough. If it is lost again at once, the app closes quietly and does not go round in a loop.
     */
    private void surviveLostPage() {
        if (getBridge() == null) return;
        getBridge().addWebViewListener(new WebViewListener() {
            @Override
            public boolean onRenderProcessGone(WebView webView, RenderProcessGoneDetail detail) {
                long now = SystemClock.elapsedRealtime();
                boolean again = pageLostAt > 0 && now - pageLostAt < TOO_SOON_MS;
                pageLostAt = now;
                if (again) finish();
                else recreate();
                return true;
            }
        });
    }

    @Override
    public void onStart() {
        super.onStart();
        hardenWebView();
    }

    private void hardenWebView() {
        if (getBridge() == null) return;
        WebView webView = getBridge().getWebView();
        if (webView == null) return;
        WebSettings settings = webView.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setGeolocationEnabled(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            settings.setSafeBrowsingEnabled(true);
        }
    }
}