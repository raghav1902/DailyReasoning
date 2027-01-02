/* Adaptive Weak-Topic Practice, Question Bookmarks, Mistake Review Queue & Diagnostic Summary */
import { hash } from './engine.js';
import { track } from './analytics.js';
import { freshMix, levelOf, startTier } from './question-supply.js';

const MAX_BOOKMARKS = 200;
const MAX_REVIEW_QUEUE = 200;
const MAX_TOPIC_STATS = 250;

export function questionKey(q, prefix = 'q') {
  // Several questions can share one wording, so the passage or table is part of the key.
  const raw = typeof q === 'string' ? q : (q?.q || '') + (q?.passage ? '\u0001' + q.passage : '') + (q?.table ? '\u0001' + JSON.stringify(q.table.rows) : '');
  return `${prefix}:${hash(raw).toString(36)}`;
}

/* A question about a passage or a table is only complete with it. */
const contextOf = q => ({ ...(q?.passage ? { passage: q.passage } : {}), ...(q?.table ? { table: structuredClone(q.table) } : {}), ...(q?.english ? { english: true } : {}) });

/**
 * Saved and missed questions stored before the passage and table were kept get them back.
 * Returns how many were repaired.
 */
export function restoreQuestionContext(state, questions) {
  const known = new Map(questions.filter(q => q?.passage || q?.table).map(q => [q.q, q]));
  let fixed = 0;
  for (const item of [...Object.values(state?.questionBookmarks || {}), ...Object.values(state?.reviewQueue || {})]) {
    const source = known.get(item?.q);
    if (!source || (item.passage || !source.passage) && (item.table || !source.table)) continue;
    Object.assign(item, contextOf(source));
    fixed++;
  }
  return fixed;
}

export function validateRuntimeQuestion(q, contextId = 'unknown', { silent = false } = {}) {
  const report = reason => { if (!silent) track('content_validation_fallback', { content_type: 'question', item_id: String(contextId), reason }); return false; };
  if (!q || typeof q !== 'object') return report('not_object');
  if (typeof q.q !== 'string' || !q.q.trim()) return report('missing_prompt');
  if (!Array.isArray(q.choices) || q.choices.length < 2) return report('invalid_choices');
  if (!Number.isInteger(q.ans) || q.ans < 0 || q.ans >= q.choices.length) return report('invalid_answer_index');
  return true;
}

const MAX_RECENT = 12;
/* How strong a topic is now, 0 to 100. The latest answers count most, hard questions count more than easy ones,
 * and a handful of answers is not enough for a high score. Returns null before the first answer. */
export function strengthOf(stat) {
  if (!stat?.attempts) return null;
  const list = Array.isArray(stat.recent) && stat.recent.length ? stat.recent : null, sure = Math.min(1, (stat.attempts + 2) / 8);
  if (!list) return Math.round(80 * sure * stat.correct / stat.attempts);
  let got = 0, all = 0;
  list.forEach((x, i) => { const w = .88 ** (list.length - 1 - i); all += w; if (x > 0) got += w * [0, .65, .85, 1][x]; });
  return Math.round(100 * sure * got / all);
}
/* The same for a group of lessons, such as a subject. Lessons not started count as zero. */
export function groupStrength(state, chapters) {
  const list = chapters.map(ch => strengthOf(state?.topicStats?.['ch:' + ch.id]));
  return list.some(x => x !== null) ? Math.round(list.reduce((n, x) => n + (x || 0), 0) / list.length) : null;
}

export function recordTopicAttempt(state, { topicKey, label, category = 'aptitude', isCorrect, timeSpentMs = 0, tier = 1, now = Date.now() }) {
  if (!state || !topicKey) return;
  state.topicStats ??= {};
  const prev = state.topicStats[topicKey] || { attempts: 0, correct: 0, totalMs: 0, lastAt: 0, category, label: label || topicKey };
  const clampedMs = Math.max(0, Math.min(600000, Math.round(Number(timeSpentMs) || 0)));
  // The level moves up after three right in a row at that level or above, and down after two wrong at or below it.
  const at = Math.max(1, Math.min(3, Number(tier) || 1));
  let level = prev.attempts ? levelOf(prev) : startTier(state), run = Number(prev.run) || 0;
  if (isCorrect && at >= level) { run = Math.max(0, run) + 1; if (run >= 3) { level = Math.min(3, level + 1); run = 0; } }
  else if (!isCorrect && at <= level) { run = Math.min(0, run) - 1; if (run <= -2) { level = Math.max(1, level - 1); run = 0; } }
  state.topicStats[topicKey] = {
    level, run,
    recent: [...(Array.isArray(prev.recent) ? prev.recent : []), isCorrect ? at : -at].slice(-MAX_RECENT),
    attempts: prev.attempts + 1,
    correct: prev.correct + (isCorrect ? 1 : 0),
    totalMs: prev.totalMs + clampedMs,
    lastAt: now,
    category: category || prev.category,
    label: label || prev.label || topicKey
  };
  const d = new Date(now), day = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  state.dayStats ??= {};
  const today = state.dayStats[day] || { total: 0, right: 0 };
  // `sec` is the time spent on questions that day, for the weekly report.
  state.dayStats[day] = { total: today.total + 1, right: today.right + (isCorrect ? 1 : 0), sec: (today.sec || 0) + Math.round(clampedMs / 1000) };
  const keys = Object.keys(state.topicStats);
  if (keys.length > MAX_TOPIC_STATS) {
    keys.sort((a, b) => (state.topicStats[a].lastAt || 0) - (state.topicStats[b].lastAt || 0));
    for (let i = 0; i < keys.length - MAX_TOPIC_STATS; i++) delete state.topicStats[keys[i]];
  }
}

export function getTopicPerformance(state) {
  const stats = state?.topicStats || {};
  return Object.entries(stats)
    .filter(([, v]) => v && v.attempts > 0)
    .map(([key, v]) => {
      // The last few answers say more about today than the first ones ever given.
      const recent = Array.isArray(v.recent) && v.recent.length >= 5 ? v.recent : null;
      const accuracyPct = Math.round(100 * (recent ? recent.filter(x => x > 0).length / recent.length : v.correct / v.attempts));
      const avgMs = Math.round(v.totalMs / v.attempts);
      // Weakness score: higher when accuracy is low and response time is high
      const errWeight = (100 - accuracyPct) * 1.4;
      const slowPenalty = Math.min(25, Math.max(0, (avgMs - 15000) / 1500));
      const confidence = Math.min(1, v.attempts / 3);
      const weaknessScore = Math.round((errWeight + slowPenalty) * (0.65 + 0.35 * confidence));
      return {
        key,
        label: v.label || key,
        category: v.category || 'aptitude',
        attempts: v.attempts,
        correct: v.correct,
        accuracyPct,
        avgMs,
        avgSec: Math.max(1, Math.round(avgMs / 1000)),
        lastAt: v.lastAt || 0,
        weaknessScore
      };
    });
}

export function getWeakTopics(state, chapters = [], { limit = 5, category = null } = {}) {
  const chapterSet = new Set(chapters.map(c => c.id));
  return getTopicPerformance(state)
    .filter(t => {
      if (category && t.category !== category) return false;
      if (t.key.startsWith('ch:') && chapters.length && !chapterSet.has(t.key.slice(3))) return false;
      return t.accuracyPct < 85 || t.avgSec >= 25;
    })
    .sort((a, b) => b.weaknessScore - a.weaknessScore || a.accuracyPct - b.accuracyPct || b.attempts - a.attempts)
    .slice(0, limit);
}

/* Items saved before the passage was part of the key are still found under the old one. */
function savedKey(map, q) {
  const key = questionKey(q), old = questionKey(q?.q || '');
  return !map?.[key] && map?.[old] && (map[old].passage || '') === (q?.passage || '') ? old : key;
}

export function isQuestionBookmarked(state, q) {
  const key = typeof q === 'string' && q.startsWith('q:') ? q : savedKey(state?.questionBookmarks, q);
  return Boolean(state?.questionBookmarks?.[key]);
}

/* Remembers what the learner took off a list, so a second open tab cannot bring it back when the two copies merge. */
function noteRemoval(state, list, key, now) {
  state.removedItems = { ...state.removedItems, [list + ':' + key]: now };
}
/* Removes a question from Review, and remembers that, so a merge with another copy does not bring it back. */
export function removeReview(state, key, now = Date.now()) {
  if (!state?.reviewQueue?.[key]) return;
  delete state.reviewQueue[key];
  noteRemoval(state, 'review', key, now);
}

/* The same for a saved question. */
export function removeBookmark(state, key, now = Date.now()) {
  if (!state?.questionBookmarks?.[key]) return;
  delete state.questionBookmarks[key];
  noteRemoval(state, 'saved', key, now);
}

export function toggleQuestionBookmark(state, q, meta = {}, now = Date.now()) {
  if (!state || !validateRuntimeQuestion(q, meta.chapterId || 'bookmark')) return { bookmarked: false, key: '' };
  state.questionBookmarks ??= {};
  const key = savedKey(state.questionBookmarks, q);
  if (state.questionBookmarks[key]) {
    removeBookmark(state, key, now);
    return { bookmarked: false, key };
  }
  state.questionBookmarks[key] = {
    id: key,
    sourceType: meta.sourceType || 'aptitude',
    chapterId: meta.chapterId || q.chapterId || null,
    tier: meta.tier || 1,
    world: meta.world ?? null,
    mechanic: meta.mechanic ?? null,
    topic: meta.topic || q.topicTitle || 'General',
    source: q.source,
    sourceLabel: q.sourceLabel,
    q: q.q,
    choices: [...q.choices],
    ans: q.ans,
    explain: q.explain || '',
    ...contextOf(q),
    savedAt: now
  };
  const keys = Object.keys(state.questionBookmarks);
  if (keys.length > MAX_BOOKMARKS) {
    keys.sort((a, b) => (state.questionBookmarks[a].savedAt || 0) - (state.questionBookmarks[b].savedAt || 0));
    for (let i = 0; i < keys.length - MAX_BOOKMARKS; i++) delete state.questionBookmarks[keys[i]];
  }
  return { bookmarked: true, key };
}

export function listBookmarkedQuestions(state) {
  return Object.values(state?.questionBookmarks || {})
    .filter(q => validateRuntimeQuestion(q, q?.id || 'bookmark', { silent: true }))
    .sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
}

export function enqueueMissedQuestion(state, q, { chapterId = null, tier = 1, sourceType = 'aptitude', topic = '', wrongIdx = null, world = null, mechanic = null, now = Date.now() } = {}) {
  if (!state || !validateRuntimeQuestion(q, chapterId || 'review')) return null;
  state.reviewQueue ??= {};
  const key = savedKey(state.reviewQueue, q);
  const prev = state.reviewQueue[key];
  state.reviewQueue[key] = {
    id: key,
    sourceType,
    chapterId: chapterId || q.chapterId || prev?.chapterId || null,
    tier: tier || prev?.tier || 1,
    world: world ?? prev?.world ?? null,
    mechanic: mechanic ?? prev?.mechanic ?? null,
    topic: topic || q.topicTitle || q.topic || prev?.topic || 'General',
    source: q.source,
    sourceLabel: q.sourceLabel,
    q: q.q,
    choices: [...q.choices],
    ans: q.ans,
    explain: q.explain || '',
    ...contextOf(q),
    missedCount: Math.min(20, (prev?.missedCount || 0) + 1),
    lastMissedAt: now,
    step: 0,
    due: now,
    lastWrongIdx: Number.isInteger(wrongIdx) ? wrongIdx : (prev?.lastWrongIdx ?? null)
  };
  const keys = Object.keys(state.reviewQueue);
  if (keys.length > MAX_REVIEW_QUEUE) {
    keys.sort((a, b) => (state.reviewQueue[a].lastMissedAt || 0) - (state.reviewQueue[b].lastMissedAt || 0));
    for (let i = 0; i < keys.length - MAX_REVIEW_QUEUE; i++) delete state.reviewQueue[keys[i]];
  }
  return state.reviewQueue[key];
}

/* Spaced review: a question answered right comes back after 3 days, then 10, then 30. Right all four times, it is learned and leaves.
 * A wrong answer starts it again. */
export const REVIEW_GAPS = [3, 10, 30];
const DAY = 86400000;
export function resolveReviewedQuestion(state, keyOrQuestion, isCorrect, now = Date.now()) {
  if (!state?.reviewQueue) return { removed: false, learned: false, remaining: 0 };
  const key = typeof keyOrQuestion === 'string' && keyOrQuestion.startsWith('q:') ? keyOrQuestion : savedKey(state.reviewQueue, keyOrQuestion);
  const item = state.reviewQueue[key];
  let learned = false;
  if (item && isCorrect) {
    const step = Number(item.step) || 0;
    if (step >= REVIEW_GAPS.length) { removeReview(state, key, now); learned = true; }
    // A few hours early still counts, so a morning learner is not told to wait until the afternoon.
    else Object.assign(item, { step: step + 1, due: now + REVIEW_GAPS[step] * DAY - DAY / 4 });
  } else if (item) Object.assign(item, { missedCount: Math.min(20, (item.missedCount || 1) + 1), lastMissedAt: now, step: 0, due: now });
  return { removed: Boolean(item && isCorrect), learned, remaining: listReviewQueue(state, now).length };
}

const reviewItems = state => Object.values(state?.reviewQueue || {}).filter(q => validateRuntimeQuestion(q, q?.id || 'review_queue', { silent: true }));
/* What to review now: questions just missed, and older ones whose turn has come. */
export function listReviewQueue(state, now = Date.now()) {
  return reviewItems(state)
    .filter(q => !(q.due > now))
    .sort((a, b) => (b.missedCount || 0) - (a.missedCount || 0) || (b.lastMissedAt || 0) - (a.lastMissedAt || 0));
}
/* Answered right once or more and waiting for the next check, soonest first. */
export function upcomingReviews(state, now = Date.now()) {
  return reviewItems(state).filter(q => q.due > now).sort((a, b) => a.due - b.due);
}

export function buildReviewQueueDrill(state, limit = 10) {
  return listReviewQueue(state)
    .slice(0, limit)
    .map(item => ({
      ...item,
      topicTitle: item.topic || 'Mistake Review',
      reviewKey: item.id
    }));
}

export function buildBookmarkDrill(state, limit = 10) {
  return listBookmarkedQuestions(state)
    .slice(0, limit)
    .map(item => ({
      ...item,
      topicTitle: item.topic || 'Saved Question'
    }));
}

export function buildWeakTopicDrill(state, chapters = [], targetTopicKey = null, seed = Date.now()) {
  const weak = getWeakTopics(state, chapters, { limit: 6, category: 'aptitude' });
  const targetKeys = targetTopicKey ? [targetTopicKey] : weak.map(w => w.key);
  const chIds = targetKeys
    .filter(k => k.startsWith('ch:'))
    .map(k => k.slice(3));

  const targetChapters = chIds.length
    ? chapters.filter(c => chIds.includes(c.id))
    : chapters.slice(0, 5);

  return freshMix(state, targetChapters, { count: 10, tier: [1, 2], seed: (Number(seed) || 1) >>> 0 });
}

export function computeSessionDiagnostics(ds, state, streakNow = 0) {
  const qs = ds?.questions || [];
  const totalQ = qs.length;
  const correctQ = ds?.score || 0;
  const accuracyPct = totalQ > 0 ? Math.round((correctQ / totalQ) * 100) : 0;
  const totalSec = Math.max(1, Number(ds?.totalSec) || 1);
  const avgSec = totalQ > 0 ? Math.round((totalSec / totalQ) * 10) / 10 : 0;

  const byTopic = new Map();
  qs.forEach((q, i) => {
    const topic = q.topicTitle || q.topic || 'General';
    const ok = ds.answers?.[i] === q.ans;
    const t = Number(ds.qTimes?.[i]) || avgSec;
    const cur = byTopic.get(topic) || { topic, total: 0, correct: 0, totalSec: 0, chapterId: q.chapterId || null };
    cur.total += 1;
    cur.correct += ok ? 1 : 0;
    cur.totalSec += t;
    byTopic.set(topic, cur);
  });

  const topicBreakdown = [...byTopic.values()].map(b => ({
    ...b,
    accuracyPct: Math.round((b.correct / Math.max(1, b.total)) * 100),
    avgSec: Math.round((b.totalSec / Math.max(1, b.total)) * 10) / 10
  }));
  const sorted = [...topicBreakdown].sort((a, b) => a.accuracyPct - b.accuracyPct);
  const weakestTopic = sorted[0] && sorted[0].accuracyPct < 100 ? sorted[0] : null;
  const reviewCount = listReviewQueue(state).length;
  const dailyGoal = state?.player?.dailyGoal || 3;

  return {
    totalQ,
    correctQ,
    accuracyPct,
    totalSec,
    avgSec,
    topicBreakdown,
    weakestTopic,
    reviewCount,
    streakNow,
    dailyGoal
  };
}

/* Accuracy for each of the last few weeks, oldest first. A week with no answers has pct null. */
export function weeklyAccuracy(state, todayKey, weeks = 8) {
  const end = new Date(todayKey + 'T12:00:00Z').getTime(), day = 86400000;
  return Array.from({ length: weeks }, (_, i) => {
    const last = end - (weeks - 1 - i) * 7 * day;
    let total = 0, right = 0;
    for (let d = 6; d >= 0; d--) {
      const s = state?.dayStats?.[new Date(last - d * day).toISOString().slice(0, 10)];
      if (s) { total += s.total; right += s.right; }
    }
    return { from: new Date(last - 6 * day).toISOString().slice(0, 10), to: new Date(last).toISOString().slice(0, 10), total, right, pct: total ? Math.round(100 * right / total) : null };
  });
}
