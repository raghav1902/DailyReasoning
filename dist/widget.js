/* Home screen widget: picks one exam question a day and tells Android what to show.
 * The widget itself is native (StreakWidget.java); on the web nothing here runs. */
import { hash } from './engine.js';
import { dayNumber, streakInfo } from './streak.js';
import { language, tr } from './i18n.js';

const DAYS_AHEAD = 14;
const MAX_TEXT = 130;

export const widgetPlugin = () => (typeof window !== 'undefined' ? window.Capacitor?.Plugins?.HomeWidget : null) || null;

const dayLabel = n => new Date(n * 86400000).toISOString().slice(0, 10);

/* Only questions that read well in a few lines of plain text. */
export const fitsWidget = q => typeof q?.q === 'string' && q.q.length >= 12 && q.q.length <= MAX_TEXT && !q.passage && !q.table && !q.svg && !q.figure && !/[\n<|]/.test(q.q);

const gcd = (a, b) => b ? gcd(b, a % b) : a;

/* The same day always gives the same question, and none comes back until the whole list has been used.
 * `pool` is a list of {ch, q}. */
export function dailyQuestion(pool, day) {
  const list = pool.filter(item => fitsWidget(item.q)), n = list.length, d = dayNumber(day);
  if (!n || !Number.isInteger(d)) return null;
  let step = Math.max(1, Math.floor(n * 0.618));
  while (gcd(step, n) !== 1) step++;
  return list[(hash('widget:' + n) + d * step) % n];
}

export function widgetData(state, pool, today) {
  const info = streakInfo(state.playedDays, today, state.shieldedDays), t = dayNumber(today);
  const active = key => Boolean(state.playedDays?.[key] || state.shieldedDays?.[key]);
  const list = pool.filter(item => fitsWidget(item.q));
  return {
    lang: language(),
    streak: info.current,
    lastDay: info.today ? today : info.current && active(dayLabel(t - 1)) ? dayLabel(t - 1) : '',
    shields: Math.max(0, Math.floor(Number(state.streakShields) || 0)),
    answeredDay: state.dailyQuestion?.day || '',
    questions: Array.from({ length: DAYS_AHEAD }, (_, i) => dayLabel(t + i)).flatMap(day => {
      const pick = dailyQuestion(list, day);
      return pick ? [{ day, topic: tr(pick.ch.title), text: pick.q.english ? pick.q.q : tr(pick.q.q) }] : [];
    })
  };
}

let sent = '';
/* Sends the widget its data, but only when something it shows has changed. */
export async function syncWidget(data, plugin = widgetPlugin()) {
  if (!plugin?.sync) return false;
  const text = JSON.stringify(data);
  if (text === sent) return false;
  try {
    await plugin.sync({ data: text });
    sent = text;
    return true;
  } catch {
    return false;
  }
}
