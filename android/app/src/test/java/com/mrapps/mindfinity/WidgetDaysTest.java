package com.mrapps.mindfinity;

import static org.junit.Assert.*;

import java.time.LocalDate;
import org.junit.Test;

public class WidgetDaysTest {

    private static final LocalDate TODAY = LocalDate.of(2026, 12, 23);

    @Test
    public void streakStaysAliveTodayAndTomorrow() {
        assertEquals(5, WidgetDays.streakOn(TODAY, "2026-12-23", 5, 0));
        assertEquals(5, WidgetDays.streakOn(TODAY, "2026-12-22", 5, 0));
        assertTrue(WidgetDays.playedOn(TODAY, "2026-12-23"));
        assertFalse(WidgetDays.playedOn(TODAY, "2026-12-22"));
    }

    @Test
    public void missedDaysEndTheStreakUnlessShieldsCoverThem() {
        assertEquals(0, WidgetDays.streakOn(TODAY, "2026-12-21", 5, 0));
        assertEquals(6, WidgetDays.streakOn(TODAY, "2026-12-21", 5, 1));
        assertEquals(0, WidgetDays.streakOn(TODAY, "2026-12-19", 5, 2));
    }

    @Test
    public void missingOrBrokenDatesCountAsNoStreak() {
        assertEquals(0, WidgetDays.streakOn(TODAY, "", 5, 3));
        assertEquals(0, WidgetDays.streakOn(TODAY, null, 5, 3));
        assertEquals(0, WidgetDays.streakOn(TODAY, "not-a-date", 5, 3));
    }
}
