/* Adaptive Weak-Topic Practice, Question Bookmarks, Mistake Review Queue & Diagnostic Summary */
import { hash } from './engine.js';
import { track } from './analytics.js';

const MAX_BOOKMARKS = 200;
const MAX_REVIEW_QUEUE = 200;
const MAX_TOPIC_STATS = 250;

export function questionKey(q, prefix = 'q') {
  const raw = typeof q === 'string' ? q : (q?.q || '');
  return `${prefix}:${hash(raw).toString(36)}`;
}

/* A question about a passage or a table is only complete with it. */
const contextOf = q => ({ ...(q?.passage ? { passage: q.passage } : {}), ...(q?.table ? { table: structuredClone(q.table) } : {}) });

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

export function validateRuntimeQuestion(q, contextId = 'unknown') {
  if (!q || typeof q !== 'object') {
    track('content_validation_fallback', { content_type: 'question', item_id: String(contextId), reason: 'not_object' });
    return false;
  }
  if (typeof q.q !== 'string' || !q.q.trim()) {
    track('content_validation_fallback', { content_type: 'question', item_id: String(contextId), reason: 'missing_prompt' });
    return false;
  }
  if (!Array.isArray(q.choices) || q.choices.length < 2) {
    track('content_validation_fallback', { content_type: 'question', item_id: String(contextId), reason: 'invalid_choices' });
    return false;
  }
  if (!Number.isInteger(q.ans) || q.ans < 0 || q.ans >= q.choices.length) {
    track('content_validation_fallback', { content_type: 'question', item_id: String(contextId), reason: 'invalid_answer_index' });
    return false;
  }
  return true;
}

export function recordTopicAttempt(state, { topicKey, label, category = 'aptitude', isCorrect, timeSpentMs = 0, now = Date.now() }) {
  if (!state || !topicKey) return;
  state.topicStats ??= {};
  const prev = state.topicStats[topicKey] || { attempts: 0, correct: 0, totalMs: 0, lastAt: 0, category, label: label || topicKey };
  const clampedMs = Math.max(0, Math.min(600000, Math.round(Number(timeSpentMs) || 0)));
  state.topicStats[topicKey] = {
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
  state.dayStats[day] = { total: today.total + 1, right: today.right + (isCorrect ? 1 : 0) };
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
      const accuracyPct = Math.round((v.correct / v.attempts) * 100);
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

export function isQuestionBookmarked(state, q) {
  const key = typeof q === 'string' && q.startsWith('q:') ? q : questionKey(q);
  return Boolean(state?.questionBookmarks?.[key]);
}

export function toggleQuestionBookmark(state, q, meta = {}, now = Date.now()) {
  if (!state || !validateRuntimeQuestion(q, meta.chapterId || 'bookmark')) return { bookmarked: false, key: '' };
  state.questionBookmarks ??= {};
  const key = questionKey(q);
  if (state.questionBookmarks[key]) {
    delete state.questionBookmarks[key];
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
    .filter(q => validateRuntimeQuestion(q, q?.id || 'bookmark'))
    .sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
}

export function enqueueMissedQuestion(state, q, { chapterId = null, tier = 1, sourceType = 'aptitude', topic = '', wrongIdx = null, world = null, mechanic = null, now = Date.now() } = {}) {
  if (!state || !validateRuntimeQuestion(q, chapterId || 'review')) return null;
  state.reviewQueue ??= {};
  const key = questionKey(q);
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
    lastWrongIdx: Number.isInteger(wrongIdx) ? wrongIdx : (prev?.lastWrongIdx ?? null)
  };
  const keys = Object.keys(state.reviewQueue);
  if (keys.length > MAX_REVIEW_QUEUE) {
    keys.sort((a, b) => (state.reviewQueue[a].lastMissedAt || 0) - (state.reviewQueue[b].lastMissedAt || 0));
    for (let i = 0; i < keys.length - MAX_REVIEW_QUEUE; i++) delete state.reviewQueue[keys[i]];
  }
  return state.reviewQueue[key];
}

export function resolveReviewedQuestion(state, keyOrQuestion, isCorrect) {
  if (!state?.reviewQueue) return { removed: false, remaining: 0 };
  const key = typeof keyOrQuestion === 'string' && keyOrQuestion.startsWith('q:') ? keyOrQuestion : questionKey(keyOrQuestion);
  const item = state.reviewQueue[key];
  if (!item) return { removed: false, remaining: Object.keys(state.reviewQueue).length };
  let removed = false;
  if (isCorrect) {
    if ((item.missedCount || 1) <= 1) {
      delete state.reviewQueue[key];
      removed = true;
    } else {
      item.missedCount -= 1;
    }
  } else {
    item.missedCount = Math.min(20, (item.missedCount || 1) + 1);
    item.lastMissedAt = Date.now();
  }
  return { removed, remaining: Object.keys(state.reviewQueue).length };
}

export function listReviewQueue(state) {
  return Object.values(state?.reviewQueue || {})
    .filter(q => validateRuntimeQuestion(q, q?.id || 'review_queue'))
    .sort((a, b) => (b.missedCount || 0) - (a.missedCount || 0) || (b.lastMissedAt || 0) - (a.lastMissedAt || 0));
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

  const pool = [];
  const seen = new Set();
  for (const ch of targetChapters) {
    const qs = ch.bank ? ch.bank.slice(0, 15) : Object.values(ch.levels || {}).flat();
    for (const q of qs) {
      if (!validateRuntimeQuestion(q, ch.id) || seen.has(q.q)) continue;
      seen.add(q.q);
      pool.push({
        ...q,
        chapterId: ch.id,
        topicTitle: ch.title,
        skillId: ch.skillId,
        topicKey: 'ch:' + ch.id
      });
    }
  }
  // Deterministic shuffle
  let s = (Number(seed) || 1) >>> 0;
  const rand = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 5);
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
