/* Free and Pro: what each one includes, what is left today, and when it is fair to talk about Pro.

   Free stays useful every day: every lesson, formula, review and daily puzzle, and a number of new levels and practice
   questions. What was finished once is never taken away. Pro removes the daily numbers, opens every mock, and gets each
   month's new questions on the 1st; Free gets the same questions a month later.
   Nobody meets a limit they cannot pay to remove: until Pro can really be bought, everything is open. On a computer
   (localhost) the limits are on, so that they can be tried. */
import { appConfig } from './config.js';
import { isBillingAvailable, isLocalPreview } from './ads.js';

const DAY = 864e5, isDay = v => /^\d{4}-\d{2}-\d{2}$/.test(v || ''), whole = (v, max = 1e6) => Math.max(0, Math.min(max, Math.floor(Number(v) || 0)));
export const FREE = { levels: appConfig.freeLevelsPerDay, questions: appConfig.freeQuestionsPerDay };
export const MONTH_PARTS = 4, PART_SIZE = 10;

export const proOnSale = () => appConfig.proOnSale === true && isBillingAvailable();
export const limitsOn = () => proOnSale() || isLocalPreview();
export const trialActive = (state, now = Date.now()) => (state.pro?.trialEnds || 0) > now;
export const trialReady = state => appConfig.proTrialDays > 0 && !state.pro?.trialEnds && !state.pro?.active && !state.pro?.paid;
export const trialDaysLeft = (state, now = Date.now()) => trialActive(state, now) ? Math.ceil((state.pro.trialEnds - now) / DAY) : 0;
/* A plan that was bought, or a trial that is running. */
export const hasPlan = (state, now = Date.now()) => state.pro?.active === true || trialActive(state, now);
/* No daily limits: either the learner has Pro, or this build has nothing to sell. */
export const isOpen = state => !limitsOn() || hasPlan(state);

export function startTrial(state, now = Date.now()) {
  if (!trialReady(state)) return false;
  state.pro = { ...state.pro, trialEnds: now + appConfig.proTrialDays * DAY };
  return true;
}
/* True once, on the first look after a trial has run out. */
export function trialJustEnded(state, now = Date.now()) {
  const p = state.pro;
  if (!p?.trialEnds || p.active || p.trialEnds > now || p.endSeen) return false;
  p.endSeen = true;
  freshDay(state);
  return true;
}
/* The plan whose payment has been opened. It may be confirmed much later, after the app was closed. */
export const askPlan = (state, plan = '') => { state.pro = { ...state.pro, asked: plan }; };
/* Google Play has confirmed a payment. It says that there is a plan but not which one, so on a new phone `plan` is empty.
   `autoPay` is 'on', 'off' when the buyer has stopped it, or empty when Google Play did not say. */
export function setPro(state, plan = '', { now = Date.now(), since = 0, autoPay = '' } = {}) {
  // A plan that waited for a payment is the same plan when it goes on.
  const old = state.pro?.active || state.pro?.onHold ? state.pro : null;
  state.pro = { ...state.pro, active: true, paid: true, ended: false, onHold: false, autoPay, asked: '', plan: plan || state.pro?.asked || old?.plan || '', since: old?.since || (since > 0 && since <= now ? since : now) };
}
/* Google Play no longer lists the plan: it ran out, it was given back, or (`onHold`) the next payment failed. */
export function endPro(state, { onHold = false } = {}) {
  state.pro = { ...state.pro, active: false, ended: true, onHold, autoPay: '', plan: onHold ? state.pro?.plan || '' : '', since: 0 };
  freshDay(state);
}
/* Auto pay was turned on or off in Google Play, or a failed payment was given up. True when something is different. */
export function notePay(state, { autoPay = state.pro?.autoPay || '', onHold = state.pro?.onHold === true } = {}) {
  const old = state.pro;
  if ((old?.autoPay || '') === autoPay && (old?.onHold === true) === onHold) return false;
  state.pro = { ...old, autoPay, onHold };
  return true;
}
/* True once, on the first look after a bought plan was over. */
export function planJustEnded(state) {
  if (!state.pro?.ended) return false;
  state.pro.ended = false;
  return true;
}
/* What was done today without a limit is not held against a learner who is on Free again. */
function freshDay(state) { if (state.planUse) state.planUse = { ...state.planUse, levels: 0, questions: 0 }; }

/* ---------- Today's numbers ---------- */
function useOf(state, today) {
  const u = state.planUse;
  if (u?.day === today) return u;
  // The days on which the limit was reached are kept for two weeks: they say whether Pro is worth it for this learner.
  return state.planUse = { day: today, levels: 0, questions: 0, full: (u?.full || []).slice(-14) };
}
export function countUse(state, kind, today) {
  const u = useOf(state, today);
  u[kind]++;
  if (u[kind] === FREE[kind] && u.full.at(-1) !== today) u.full.push(today);
}
export const leftToday = (state, kind, today) => isOpen(state) ? Infinity : Math.max(0, FREE[kind] - (state.planUse?.day === today ? state.planUse[kind] : 0));
export const daysAtLimit = (state, today, within = 7) => (state.planUse?.full || []).filter(d => (Date.parse(today) - Date.parse(d)) / DAY < within).length;

/* An honest answer to "is Pro worth it for me?", from the learner's own record. `worth` is false when Free is enough. */
export function planFit({ state, today, examDays = 0, done = 0, total = 0 }) {
  const hits = daysAtLimit(state, today), left = total - done, reach = Math.min(left, FREE.levels * Math.max(0, examDays));
  const pace = examDays > 0 && reach < left ? `Your exam is in ${examDays} ${examDays === 1 ? 'day' : 'days'}. At ${FREE.levels} new levels a day you will reach ${(done + reach).toLocaleString('en')} of ${total.toLocaleString('en')}.` : '';
  if (hits >= 2) return { worth: true, title: `You reached the free limit on ${hits} of the last 7 days`, note: pace || 'On those days you wanted to go on. Pro has no daily limit.' };
  if (pace && examDays <= 120) return { worth: true, title: 'You have more levels than days', note: pace };
  return { worth: false, title: 'Free fits how you practise now', note: `You reached the limit on ${hits ? 'one' : 'none'} of the last 7 days. Pro makes sense once ${FREE.levels} new levels a day is not enough.` };
}

/* ---------- New questions every month ---------- */
export const monthOf = today => today.slice(0, 7);
export const shiftMonth = (key, by) => { const [y, m] = key.split('-').map(Number), d = new Date(Date.UTC(y, m - 1 + by, 1)); return d.toISOString().slice(0, 7); };
export const monthName = key => new Date(key + '-01T12:00:00Z').toLocaleDateString('en', { month: 'long', timeZone: 'UTC' });
/* The month whose questions this learner can open now, and the one that Pro already has. */
export function months(state, today) {
  const now = monthOf(today), open = isOpen(state) ? now : shiftMonth(now, -1);
  return { now, open, waiting: open === now ? '' : now, opensOn: shiftMonth(now, 1) + '-01' };
}
export const monthScores = (state, key) => Array.from({ length: MONTH_PARTS }, (_, i) => state.monthSets?.[key]?.[i] ?? -1);
export const nextPart = (state, key) => monthScores(state, key).findIndex(s => s < 0);
export function keepMonthScore(state, key, part, score) {
  const all = { ...state.monthSets }, row = monthScores(state, key);
  row[part] = Math.max(row[part], score);
  all[key] = row;
  // Six months are enough to look back on.
  state.monthSets = Object.fromEntries(Object.entries(all).sort(([a], [b]) => a < b ? 1 : -1).slice(0, 6));
}

/* ---------- Saved data ---------- */
export const sanitizePro = raw => raw && typeof raw === 'object' ? { active: raw.active === true, plan: ['monthly', 'yearly'].includes(raw.plan) ? raw.plan : '', since: whole(raw.since, 1e14), trialEnds: whole(raw.trialEnds, 1e14), endSeen: raw.endSeen === true, paid: raw.paid === true || raw.active === true, ended: raw.ended === true, autoPay: ['on', 'off'].includes(raw.autoPay) ? raw.autoPay : '', onHold: raw.onHold === true && raw.active !== true, asked: ['monthly', 'yearly'].includes(raw.asked) ? raw.asked : '' } : null;
export const sanitizePlanUse = raw => raw && isDay(raw.day) ? { day: raw.day, levels: whole(raw.levels), questions: whole(raw.questions), full: (Array.isArray(raw.full) ? raw.full : []).filter(isDay).slice(-14) } : null;
export const sanitizeMonthSets = raw => Object.fromEntries(Object.entries(raw && typeof raw === 'object' ? raw : {}).filter(([k, v]) => /^\d{4}-\d{2}$/.test(k) && Array.isArray(v)).map(([k, v]) => [k, Array.from({ length: MONTH_PARTS }, (_, i) => Number.isInteger(v[i]) ? Math.max(-1, Math.min(PART_SIZE, v[i])) : -1)]));
