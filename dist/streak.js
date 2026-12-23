// Use UTC only to compare civil date labels. The caller supplies the player's local date.
export const MAX_SHIELDS = 3;
/* Seven days played in one streak earn a shield. */
export const SHIELD_EVERY = 7;

export function dayNumber(label) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(label)) return NaN;
  const ms = Date.parse(label + 'T00:00:00Z');
  return Number.isFinite(ms) && new Date(ms).toISOString().startsWith(label)
    ? ms / 86400000 : NaN;
}

function dayLabel(n) {
  return new Date(n * 86400000).toISOString().slice(0, 10);
}

function plainMap(v) {
  return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
}

export function streakInfo(played = {}, today, shielded = {}) {
  const end = dayNumber(today);
  const p = plainMap(played);
  const sh = plainMap(shielded);
  if (!Number.isInteger(end)) {
    return { current: 0, best: 0, today: false, week: [] };
  }
  const allKeys = new Set([...Object.keys(p), ...Object.keys(sh)]);
  const days = [...allKeys]
    .filter(key => p[key] || sh[key])
    .map(dayNumber)
    .filter(n => Number.isInteger(n) && n <= end)
    .sort((a, b) => a - b);
  let previous, run = 0, best = 0;
  for (const day of days) {
    run = day === previous + 1 ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  }
  const week = Array.from({ length: 7 }, (_, i) => {
    const key = dayLabel(end - 6 + i);
    const isPlayed = !!p[key];
    return { key, played: isPlayed, shielded: !isPlayed && !!sh[key] };
  });
  return {
    current: previous >= end - 1 ? run : 0,
    best,
    today: !!p[today],
    week
  };
}

/**
 * Automatically consumes Streak Shields to bridge missed gap days up to yesterday
 * only when the player has enough shields to keep the active streak intact.
 */
export function reconcileStreakShields(state, today) {
  if (!state || typeof state !== 'object') return 0;
  const shields = Math.max(0, Math.floor(Number(state?.streakShields) || 0));
  if (!shields) return 0;
  const end = dayNumber(today);
  if (!Number.isInteger(end)) return 0;
  const played = plainMap(state.playedDays);
  if (!state.shieldedDays || typeof state.shieldedDays !== 'object' || Array.isArray(state.shieldedDays)) {
    state.shieldedDays = {};
  }
  const activeBeforeToday = [...new Set([...Object.keys(played), ...Object.keys(state.shieldedDays)])]
    .filter(k => played[k] || state.shieldedDays[k])
    .map(dayNumber)
    .filter(n => Number.isInteger(n) && n < end)
    .sort((a, b) => a - b);
  if (!activeBeforeToday.length) return 0;
  const lastActive = activeBeforeToday[activeBeforeToday.length - 1];
  const gapDays = (end - 1) - lastActive;
  if (gapDays <= 0 || gapDays > shields) return 0;
  for (let d = lastActive + 1; d <= end - 1; d++) {
    state.shieldedDays[dayLabel(d)] = true;
  }
  state.streakShields = shields - gapDays;
  return gapDays;
}


/* Days really played in the streak that is running now. Days covered by a shield hold it together but do not count. */
export function playedInStreak(played = {}, today, shielded = {}) {
  const end = dayNumber(today), p = plainMap(played), sh = plainMap(shielded);
  if (!Number.isInteger(end)) return 0;
  let count = 0;
  for (let d = p[today] ? end : end - 1; p[dayLabel(d)] || sh[dayLabel(d)]; d--) if (p[dayLabel(d)]) count++;
  return count;
}

/** Days still to play before the next shield. */
export const daysToShield = (played, today, shielded) => SHIELD_EVERY - playedInStreak(played, today, shielded) % SHIELD_EVERY;

/**
 * Marks today as played. The one place that does it, so every kind of practice counts the same.
 * Only the first finish of a day can earn a shield.
 */
export function markDayPlayed(state, today) {
  reconcileStreakShields(state, today);
  state.playedDays = plainMap(state.playedDays);
  if (state.playedDays[today]) return { first: false, shield: false };
  state.playedDays[today] = true;
  const held = Math.max(0, Math.floor(Number(state.streakShields) || 0));
  const shield = held < MAX_SHIELDS && playedInStreak(state.playedDays, today, state.shieldedDays) % SHIELD_EVERY === 0;
  if (shield) state.streakShields = held + 1;
  return { first: true, shield };
}

/**
 * Checks if the player missed exactly yesterday (1-day gap) and had an active streak
 * ending 2 days ago, so they can recover it via a Rewarded Ad.
 */
export function canRecoverStreak(played = {}, shielded = {}, today) {
  const end = dayNumber(today);
  if (!Number.isInteger(end)) return { canRecover: false, missedDay: null };
  const p = plainMap(played);
  const sh = plainMap(shielded);
  const yesterday = dayLabel(end - 1);
  const twoDaysAgo = dayLabel(end - 2);
  if (p[yesterday] || sh[yesterday]) return { canRecover: false, missedDay: null };
  if (!(p[twoDaysAgo] || sh[twoDaysAgo])) return { canRecover: false, missedDay: null };
  return { canRecover: true, missedDay: yesterday };
}
