/* Smart streak-aware local notification planner (100% offline/on-device). */
import { ageFromDob, ageGroupFromAge, effectiveReminderTime } from './profiles.js';
export { ageFromDob, ageGroupFromAge };

const DAILY_HOOKS = [
  name => [`${name}, today’s puzzle is ready`, 'Solve today’s daily puzzle.'],
  name => [`Daily puzzle ready, ${name}`, 'One new puzzle for today.'],
  (name, rank) => [`${rank} ${name}`, 'Today’s puzzle is waiting for you.']
];

const clock = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');

function outsideQuietHours(s, date) {
  const eff = effectiveReminderTime({ ...s, notifTime: clock(date) });
  if (!eff.shifted) return date;
  const [h, m] = eff.time.split(':').map(Number), moved = new Date(date);
  moved.setHours(h, m, 0, 0);
  if (moved < date) moved.setDate(moved.getDate() + 1);
  return moved;
}

export function buildNotificationPlan({ state, todaySolved = false, streakCount = 0, focusName = 'Logic & Puzzles', hardestMech = '', rank = 'Starter', now = new Date() }) {
  const s = state.settings || {};
  const name = (state.player?.name || '').trim() || 'Player';
  const eff = effectiveReminderTime(s);
  const [prefH, prefM] = eff.time.split(':').map(Number);

  // Evening streak-saver defaults to 20:00 (shifted cleanly if Quiet Hours block it)
  const saverBase = effectiveReminderTime({ ...s, notifTime: '20:00' });
  const [savH, savM] = saverBase.time.split(':').map(Number);

  const notifications = [];
  const previews = [];

  if (s.notifDaily) {
    const dayIdx = Math.floor((now.getTime() || Date.now()) / 86400000) % DAILY_HOOKS.length;
    const [title, body] = DAILY_HOOKS[dayIdx](name, rank);
    notifications.push({
      id: 101,
      title,
      body,
      schedule: { on: { hour: prefH, minute: prefM }, isExactNotification: false }
    });
    previews.push({ tag: 'Daily · ' + eff.time, title, body });
  }

  if (s.notifWorkout) {
    const woTotal = (prefH * 60 + prefM + 2) % 1440;
    const woH = Math.floor(woTotal / 60), woM = woTotal % 60;
    const woTime = String(woH).padStart(2, '0') + ':' + String(woM).padStart(2, '0');
    const title = 'Daily Workout';
    const body = `${name}, 3 quick rounds across Memory, Words & Logic.`;
    notifications.push({
      id: 102,
      title,
      body,
      schedule: { on: { hour: woH, minute: woM }, isExactNotification: false }
    });
    previews.push({ tag: 'Workout · ' + woTime, title, body });
  }

  if (s.notifStreakSaver) {
    // Played today: the alert is for tomorrow evening. Finishing something tomorrow moves it on again.
    const targetAt = new Date(now);
    targetAt.setHours(savH, savM, 0, 0);
    if (todaySolved || targetAt <= now) targetAt.setDate(targetAt.getDate() + 1);
    let title, body;
    if (streakCount >= 3) {
      title = `Keep your ${streakCount}-day streak, ${name}`;
      body = `Finish one puzzle before midnight to keep your ${streakCount}-day streak.`;
    } else if (streakCount >= 1) {
      title = `${streakCount}-day streak reminder`;
      body = `Solve 1 puzzle today for a ${streakCount + 1}-day streak.`;
    } else {
      title = `Play a quick puzzle today?`;
      body = `Start a new streak in ${focusName}.`;
    }
    notifications.push({
      id: 103,
      title,
      body,
      schedule: { at: targetAt, isExactNotification: false }
    });
    previews.push({ tag: 'Streak · ' + (targetAt.getDate() === now.getDate() ? 'today ' : 'tomorrow ') + saverBase.time, title, body });

    // Comeback alert after 36h away, at least 12h after the streak alert and never in Quiet Hours.
    // By then the streak may have ended, so the text does not promise one.
    const comebackAt = outsideQuietHours(s, new Date(Math.max(now.getTime() + 36 * 3600 * 1000, targetAt.getTime() + 12 * 3600 * 1000)));
    const cbTitle = `Ready for a puzzle, ${name}?`;
    const cbBody = hardestMech
      ? `Try ${hardestMech} again in Practice mode.`
      : `Jump back into ${focusName} with a quick round.`;
    notifications.push({
      id: 104,
      title: cbTitle,
      body: cbBody,
      schedule: { at: comebackAt, isExactNotification: false }
    });
    previews.push({ tag: 'If you stay away · ' + comebackAt.toLocaleDateString('en-GB', { weekday: 'short' }) + ' ' + clock(comebackAt), title: cbTitle, body: cbBody });
  }

  return { notifications, previews, effectiveTime: eff.time, shifted: eff.shifted, saverTime: saverBase.time };
}
