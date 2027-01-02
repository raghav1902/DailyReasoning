package com.mrapps.mindfinity;

import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Locale;
import java.util.UUID;

/**
 * Reads lessons and questions aloud with the voice of the phone. The page inside the app has no voice of its own.
 * It only speaks: it never listens, so it needs no permission, and the text stays on the phone.
 */
@CapacitorPlugin(name = "Speech")
public class SpeechPlugin extends Plugin {

    private TextToSpeech voice;
    private boolean ready = false;
    private PluginCall current;
    private String currentId;

    /** Speaks `text` in `lang` (hi-IN or en-IN). The call ends when the text was spoken, stopped, or could not be spoken. */
    @PluginMethod
    public void speak(PluginCall call) {
        String text = call.getString("text", "");
        if (text == null || text.trim().isEmpty()) {
            call.resolve();
            return;
        }
        getActivity().runOnUiThread(() -> {
            end(null);
            current = call;
            if (voice != null && ready) {
                say(call);
                return;
            }
            close();
            voice = new TextToSpeech(getContext(), status -> getActivity().runOnUiThread(() -> {
                ready = status == TextToSpeech.SUCCESS;
                if (!ready) {
                    close();
                    end("no voice");
                    return;
                }
                voice.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override
                    public void onStart(String id) {}

                    @Override
                    public void onDone(String id) {
                        finished(id, null);
                    }

                    @Override
                    public void onStop(String id, boolean interrupted) {
                        finished(id, null);
                    }

                    @Override
                    @SuppressWarnings("deprecation")
                    public void onError(String id) {
                        finished(id, "could not speak");
                    }

                    @Override
                    public void onError(String id, int code) {
                        finished(id, "could not speak");
                    }
                });
                if (current != null) say(current);
            }));
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            if (voice != null) voice.stop();
            end(null);
            call.resolve();
        });
    }

    private void say(PluginCall call) {
        Locale locale = Locale.forLanguageTag(call.getString("lang", "en-IN"));
        int known = voice.setLanguage(locale);
        if (known == TextToSpeech.LANG_MISSING_DATA || known == TextToSpeech.LANG_NOT_SUPPORTED) {
            end("no voice");
            return;
        }
        Double rate = call.getDouble("rate", 1.0);
        voice.setSpeechRate(rate == null ? 1f : (float) Math.max(0.5, Math.min(2.0, rate)));
        currentId = UUID.randomUUID().toString();
        if (voice.speak(call.getString("text", ""), TextToSpeech.QUEUE_FLUSH, new Bundle(), currentId) != TextToSpeech.SUCCESS) end("could not speak");
    }

    /** The voice answers on a thread of its own, and may still answer for a text that was replaced. */
    private void finished(String id, String problem) {
        if (getActivity() == null) return;
        getActivity().runOnUiThread(() -> {
            if (id != null && id.equals(currentId)) end(problem);
        });
    }

    private void end(String problem) {
        PluginCall call = current;
        current = null;
        currentId = null;
        if (call == null) return;
        if (problem == null) call.resolve();
        else call.reject(problem);
    }

    private void close() {
        if (voice != null) voice.shutdown();
        voice = null;
        ready = false;
    }

    /** Nobody wants to hear a lesson from an app they have left. */
    @Override
    protected void handleOnPause() {
        super.handleOnPause();
        if (voice != null) voice.stop();
        end(null);
    }

    @Override
    protected void handleOnDestroy() {
        close();
        end(null);
        super.handleOnDestroy();
    }
}
