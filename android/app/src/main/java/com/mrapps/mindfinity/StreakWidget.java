package com.mrapps.mindfinity;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.net.Uri;
import android.view.View;
import android.widget.RemoteViews;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Home screen widget: the streak and one exam question a day. It only reads what the app saved. */
public class StreakWidget extends AppWidgetProvider {

    static final String PREFS = "home_widget";
    static final String KEY_DATA = "data";
    private static final String ACTION_NEW_DAY = "com.mrapps.mindfinity.WIDGET_NEW_DAY";

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        draw(context, manager, ids);
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        String action = intent.getAction();
        if (ACTION_NEW_DAY.equals(action) || Intent.ACTION_TIME_CHANGED.equals(action) || Intent.ACTION_TIMEZONE_CHANGED.equals(action)) {
            refresh(context);
            return;
        }
        super.onReceive(context, intent);
    }

    @Override
    public void onDisabled(Context context) {
        AlarmManager alarms = context.getSystemService(AlarmManager.class);
        if (alarms != null) alarms.cancel(newDayIntent(context));
    }

    static void refresh(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        if (manager == null) return;
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, StreakWidget.class));
        if (ids.length > 0) draw(context, manager, ids);
    }

    private static void draw(Context context, AppWidgetManager manager, int[] ids) {
        manager.updateAppWidget(ids, build(context, LocalDate.now()));
        scheduleNewDay(context);
    }

    private static RemoteViews build(Context context, LocalDate today) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_streak);
        JSONObject data = read(context);
        Context words = inAppLanguage(context, data.optString("lang", "en"));
        String lastDay = data.optString("lastDay", "");
        int streak = WidgetDays.streakOn(today, lastDay, data.optInt("streak"), data.optInt("shields"));
        boolean playedToday = WidgetDays.playedOn(today, lastDay);

        String streakText = words.getResources().getQuantityString(R.plurals.widget_streak_days, streak, streak);
        String status = words.getString(playedToday ? R.string.widget_done : streak > 0 ? R.string.widget_keep : R.string.widget_start);
        views.setTextViewText(R.id.widget_streak, streakText);
        views.setTextViewText(R.id.widget_status, status);
        views.setTextColor(R.id.widget_status, context.getColor(playedToday ? R.color.widget_accent : R.color.widget_warm));

        JSONObject question = questionFor(data.optJSONArray("questions"), today);
        boolean answered = today.toString().equals(data.optString("answeredDay", ""));
        String title;
        String body;
        String action;
        String link;
        if (question != null) {
            title = question.optString("topic", "");
            body = question.optString("text", "");
            action = words.getString(answered ? R.string.widget_see_answer : R.string.widget_answer);
            link = "question";
        } else {
            title = words.getString(R.string.widget_daily_title);
            body = words.getString(data.length() == 0 ? R.string.widget_first_open : R.string.widget_daily_body);
            action = words.getString(R.string.widget_open);
            link = "home";
        }
        views.setTextViewText(R.id.widget_topic, title);
        views.setTextViewText(R.id.widget_question, body);
        views.setTextViewText(R.id.widget_action, action);
        views.setViewVisibility(R.id.widget_topic, title.isEmpty() ? View.GONE : View.VISIBLE);
        views.setContentDescription(R.id.widget_root, streakText + ". " + status + ". " + title + ". " + body);

        views.setOnClickPendingIntent(R.id.widget_root, openApp(context, link));
        return views;
    }

    /** The widget speaks the language chosen in the app, which can differ from the phone's. */
    private static Context inAppLanguage(Context context, String language) {
        Configuration config = new Configuration(context.getResources().getConfiguration());
        config.setLocale(Locale.forLanguageTag("hi".equals(language) ? "hi" : "en"));
        return context.createConfigurationContext(config);
    }

    private static JSONObject read(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        try {
            return new JSONObject(prefs.getString(KEY_DATA, "{}"));
        } catch (JSONException e) {
            return new JSONObject();
        }
    }

    private static JSONObject questionFor(JSONArray questions, LocalDate today) {
        if (questions == null) return null;
        for (int i = 0; i < questions.length(); i++) {
            JSONObject q = questions.optJSONObject(i);
            if (q != null && today.toString().equals(q.optString("day")) && !q.optString("text").isEmpty()) return q;
        }
        return null;
    }

    private static PendingIntent openApp(Context context, String link) {
        Intent intent = new Intent(context, MainActivity.class)
            .setAction(Intent.ACTION_VIEW)
            .setData(Uri.parse(context.getString(R.string.custom_url_scheme) + "://widget/" + link))
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        return PendingIntent.getActivity(context, 0, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static PendingIntent newDayIntent(Context context) {
        Intent intent = new Intent(context, StreakWidget.class).setAction(ACTION_NEW_DAY);
        return PendingIntent.getBroadcast(context, 1, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** An inexact alarm that never wakes the phone: the widget changes the next time the screen is on after midnight. */
    private static void scheduleNewDay(Context context) {
        AlarmManager alarms = context.getSystemService(AlarmManager.class);
        if (alarms == null) return;
        long midnight = LocalDate.now().plusDays(1).atStartOfDay(ZoneId.systemDefault()).toInstant().toEpochMilli();
        alarms.set(AlarmManager.RTC, midnight + 1000, newDayIntent(context));
    }
}
