package com.mrapps.mindfinity;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Hands the streak and the coming days' questions from the web app to the home screen widget. */
@CapacitorPlugin(name = "HomeWidget")
public class HomeWidgetPlugin extends Plugin {

    @PluginMethod
    public void sync(PluginCall call) {
        String data = call.getString("data");
        if (data == null) {
            call.reject("data is required");
            return;
        }
        Context context = getContext();
        context.getSharedPreferences(StreakWidget.PREFS, Context.MODE_PRIVATE).edit().putString(StreakWidget.KEY_DATA, data).apply();
        StreakWidget.refresh(context);
        call.resolve();
    }

    @PluginMethod
    public void status(PluginCall call) {
        AppWidgetManager manager = AppWidgetManager.getInstance(getContext());
        JSObject result = new JSObject();
        result.put("canPin", manager != null && manager.isRequestPinAppWidgetSupported());
        result.put("added", manager != null && manager.getAppWidgetIds(provider()).length > 0);
        call.resolve(result);
    }

    @PluginMethod
    public void pin(PluginCall call) {
        AppWidgetManager manager = AppWidgetManager.getInstance(getContext());
        boolean asked = manager != null && manager.isRequestPinAppWidgetSupported() && manager.requestPinAppWidget(provider(), null, null);
        JSObject result = new JSObject();
        result.put("asked", asked);
        call.resolve(result);
    }

    private ComponentName provider() {
        return new ComponentName(getContext(), StreakWidget.class);
    }
}
