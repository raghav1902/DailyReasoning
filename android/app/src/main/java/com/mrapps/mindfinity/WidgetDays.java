package com.mrapps.mindfinity;

import java.time.DateTimeException;
import java.time.LocalDate;

/** Works out what the streak is on a given day, even when the app has not been opened since. */
final class WidgetDays {

    private WidgetDays() {}

    static boolean playedOn(LocalDate today, String lastDay) {
        LocalDate last = parse(lastDay);
        return last != null && last.equals(today);
    }

    /**
     * Mirrors dist/streak.js: a streak is alive if the last active day was yesterday or later,
     * and streak shields cover missed days when there are enough of them.
     */
    static int streakOn(LocalDate today, String lastDay, int streak, int shields) {
        LocalDate last = parse(lastDay);
        if (last == null || streak <= 0) return 0;
        long missed = today.toEpochDay() - 1 - last.toEpochDay();
        if (missed <= 0) return streak;
        return missed <= shields ? streak + (int) missed : 0;
    }

    private static LocalDate parse(String day) {
        if (day == null || day.isEmpty()) return null;
        try {
            return LocalDate.parse(day);
        } catch (DateTimeException e) {
            return null;
        }
    }
}
