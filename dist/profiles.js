/* Multi-profile local state management & safe legacy save migration. */
import { appConfig } from './config.js';
import { sanitizeMonthSets, sanitizePlanUse, sanitizePro } from './plan.js';
import { sanitizeEndless, mergeEndless } from './play-modes.js';
import { PUZZLE_SECTION, PUZZLE_TOTAL, growPuzzles } from './puzzle-levels.js';
import { LOG_KEYS, cleanLogs, emptyLogs, mergeLogs } from './study-log.js';

export const chapterPassScore = 6;
function chapterProgress(apt) {
  const entries = obj => Object.entries(obj || {});
  const quizBest = Object.fromEntries(entries(apt?.quizBest).filter(([,n])=>Number.isInteger(n) && n>=0 && n<=10));
  const completed = Object.fromEntries(entries(apt?.completed).filter(([id, done]) => {
    if (done !== true) return false;
    const passedPractice = [1, 2, 3].some(tier => {
      const stars = apt?.levels?.[id + ':' + tier]?.stars;
      return Number.isInteger(stars) && stars >= 1 && stars <= 3;
    });
    return passedPractice || quizBest[id] >= chapterPassScore;
  }));
  const notes = Object.fromEntries(entries(apt?.notes).filter(([,v])=>typeof v==='string').map(([id,v])=>[id,v.slice(0,4000)]));
  return {quizBest,completed,notes};
}

export const PROFILE_KEYS = [
  'experience', 'profile', 'player', 'homeView', 'dailySolved', 'stars', 'clean', 'hintBalance', 'adsRemoved', 'placementPro', 'placementAdUnlocks', 'placementProgress', 'adCounter',
  'practice', 'days', 'endless', 'playedDays', 'streakShields', 'shieldedDays', 'workout', 'dna', 'mistakes', 'badges', 'aptitude',
  'questionBookmarks', 'reviewQueue', 'topicStats', 'dayStats', 'savedQuiz', 'hintDay', 'adDay', 'dailyQuestion', 'asked', 'dayDone', 'goalCheered', 'planCheered', 'practiceSet', 'planUse', 'monthSets', 'removedItems', 'retryNonce', 'offlineMeta', 'analyticsMeta', ...LOG_KEYS,
  'last', 'book', 'books', 'levelBook', 'puzzleSize', 'theme', 'unlockedThemes', 'stats', 'settings', 'seen', 'session'
];

/* Short hashes of the questions already answered, oldest first. */
const MAX_ASKED = 6000;
const sanitizeAsked = raw => Array.isArray(raw) ? [...new Set(raw.filter(k => typeof k === 'string' && /^[0-9a-z]{1,9}$/.test(k)))].slice(-MAX_ASKED) : [];
/* Which steps of the day's plan are done. Only the current day is kept. */
const DAY_STEPS = ['lesson', 'practice', 'level', 'review', 'mock'];
const sanitizeDayDone = raw => raw && /^\d{4}-\d{2}-\d{2}$/.test(raw.day) && Array.isArray(raw.done) ? {day: raw.day, done: DAY_STEPS.filter(k => raw.done.includes(k))} : null;
/* The learner's last choices on the Practice page. */
const sanitizePracticeSet = raw => raw && typeof raw === 'object' && !Array.isArray(raw) ? {
  subject: typeof raw.subject === 'string' && /^[a-z0-9-]{2,40}$/.test(raw.subject) ? raw.subject : 'all',
  topics: Array.isArray(raw.topics) ? [...new Set(raw.topics.filter(t => typeof t === 'string' && /^[a-z0-9-]{2,64}$/.test(t)))].slice(0, 80) : [],
  count: [5, 10, 20, 30].includes(raw.count) ? raw.count : 10,
  level: ['mix', '1', '2', '3'].includes(raw.level) ? raw.level : 'mix',
  timed: raw.timed === true
} : null;
/* Items taken off the saved and review lists, with the time. The newest are enough: the list only settles two open tabs. */
const MAX_REMOVED = 300;
const sanitizeRemoved = raw => Object.fromEntries(Object.entries(isPlainObj(raw) ? raw : {})
  .filter(([k, at]) => /^(saved|review):/.test(k) && k.length < 140 && Number.isFinite(at)).sort((a, b) => b[1] - a[1]).slice(0, MAX_REMOVED));
/* How many times a level or daily puzzle was failed, which decides the fresh board that replaces it. */
const sanitizeRetryNonce = raw => Object.fromEntries(Object.entries(isPlainObj(raw) ? raw : {})
  .filter(([k, n]) => k.length < 64 && Number.isInteger(n) && n > 0).slice(-500));
const isPlainObj = v => Boolean(v && typeof v === 'object' && !Array.isArray(v));
function sanitizePlacementProgress(raw) {
  if (!isPlainObj(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw).slice(0, 50)) {
    if (!/^[a-z0-9-]{2,48}$/.test(k) || !isPlainObj(v)) continue;
    const total = clampInt(v.total, 1, 200, 1);
    const bestScore = clampInt(v.bestScore, 0, total, 0);
    const bestPct = clampInt(v.bestPct, 0, 100, Math.round((bestScore / total) * 100));
    const attempts = clampInt(v.attempts, 0, 100000, 0);
    const lastDay = isDateLabel(v.lastDay) ? v.lastDay : '';
    if (attempts > 0 || bestScore > 0) out[k] = { bestScore, total, bestPct, attempts, lastDay };
  }
  return out;
}
const clampInt = (v, min, max, fallback = min) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.floor(n))) : fallback;
};
const clampNum = (v, min, max, fallback) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
};
const isDateLabel = k => /^\d{4}-\d{2}-\d{2}$/.test(String(k));
const sanitizeTimeStr = (v, fallback) => /^\d{2}:\d{2}$/.test(String(v || '')) ? String(v) : fallback;

/* The brain puzzles are the largest book. */
const MAX_LEVEL = PUZZLE_TOTAL;
function sanitizeStars(raw) {
  if (!isPlainObj(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    const id = Number(k);
    const st = Number(v);
    if (Number.isInteger(id) && id >= 1 && id <= MAX_LEVEL && Number.isInteger(st) && st >= 1 && st <= 3) {
      out[String(id)] = st;
    }
  }
  return out;
}

const levelId = k => Number.isInteger(Number(k)) && Number(k) >= 1 && Number(k) <= MAX_LEVEL;
const BOOK_KEY = /^[a-z][a-z0-9-]{1,23}$/;
/* Stars of the exams, classes and puzzles that are not open right now. */
function sanitizeBooks(raw) {
  if (!isPlainObj(raw)) return {};
  return Object.fromEntries(Object.entries(raw).filter(([k, b]) => BOOK_KEY.test(k) && isPlainObj(b)).slice(0, 40)
    .map(([k, b]) => [k, {stars: sanitizeStars(b.stars), clean: sanitizeBoolMap(b.clean, levelId), last: clampInt(b.last, 1, MAX_LEVEL, 1)}]));
}
const bookFields = raw => ({book: BOOK_KEY.test(raw?.book || '') ? raw.book : '', books: sanitizeBooks(raw?.books), levelBook: ['questions', 'puzzles'].includes(raw?.levelBook) ? raw.levelBook : '', puzzleSize: raw?.puzzleSize === PUZZLE_SECTION ? PUZZLE_SECTION : 0});

function sanitizeBoolMap(raw, keyFilter = null) {
  if (!isPlainObj(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (v && (!keyFilter || keyFilter(k))) out[k] = true;
  }
  return out;
}

function sanitizeDaysMap(raw) {
  if (!isPlainObj(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!isDateLabel(k) || !v || typeof v !== 'object') continue;
    out[k] = {
      stars: clampInt(v.stars, 1, 3, 1),
      moves: clampInt(v.moves, 0, 9999, 0),
      ...(Number(v.sec) > 0 ? { sec: clampInt(v.sec, 1, 86400, 1) } : {}),
      ...(v.late === true ? { late: true } : {})
    };
  }
  return out;
}

function sanitizeDailySolved(raw) {
  if (!isPlainObj(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (isDateLabel(k)) out[k] = clampInt(v, 0, 9999, 0);
  }
  return out;
}

/* Lesson and practice results. Every way in (start, restore, profile switch) goes through here, so no part can be forgotten. */
function sanitizeLevels(raw, maxStars) {
  if (!isPlainObj(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!isPlainObj(v)) continue;
    out[k] = {
      stars: clampInt(v.stars, 0, maxStars, 0),
      best: clampInt(v.best, 0, 5, 0),
      attempts: clampInt(v.attempts, 0, 9999, 0),
      bestTime: v.bestTime == null ? null : clampInt(v.bestTime, 0, 3600, 0),
      lastDay: typeof v.lastDay === 'string' ? v.lastDay.slice(0, 10) : ''
    };
  }
  return out;
}

function sanitizeDrills(raw) {
  if (!isPlainObj(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!isPlainObj(v)) continue;
    out[k] = {
      best: clampInt(v.best, 0, 5, 0),
      attempts: clampInt(v.attempts, 0, 9999, 0),
      lastDay: typeof v.lastDay === 'string' ? v.lastDay.slice(0, 10) : ''
    };
  }
  return out;
}

function sanitizeAptitude(raw) {
  const apt = isPlainObj(raw) ? raw : {};
  return {
    ...chapterProgress(apt),
    read: sanitizeBoolMap(apt.read),
    // The step a lesson was left at.
    at: Object.fromEntries(Object.entries(isPlainObj(apt.at) ? apt.at : {}).filter(([, n]) => Number.isInteger(n) && n > 0 && n < 40)),
    bookmarks: sanitizeBoolMap(apt.bookmarks),
    drills: sanitizeDrills(apt.drills),
    levels: sanitizeLevels(apt.levels, 3),
    topicLevels: sanitizeLevels(apt.topicLevels, 5)
  };
}

/* The table a data question is about. Without it the question cannot be answered. */
function sanitizeTable(raw) {
  if (!isPlainObj(raw) || !Array.isArray(raw.headers) || !Array.isArray(raw.rows)) return null;
  const cell = c => String(c ?? '').slice(0, 200);
  const rows = raw.rows.filter(Array.isArray).slice(0, 40).map(r => r.slice(0, 12).map(cell));
  if (!raw.headers.length || !rows.length) return null;
  return { ...(raw.caption ? { caption: String(raw.caption).slice(0, 300) } : {}), headers: raw.headers.slice(0, 12).map(cell), rows };
}

function sanitizeQuestionMap(raw, isReview = false) {
  if (!isPlainObj(raw)) return {};
  const out = {};
  // Newest first, so a full list drops its oldest question and not the one just added.
  const when = v => Number(v?.[isReview ? 'lastMissedAt' : 'savedAt']) || 0;
  const entries = Object.entries(raw).sort((a, b) => when(b[1]) - when(a[1])).slice(0, 200);
  for (const [k, v] of entries) {
    if (!isPlainObj(v) || typeof v.q !== 'string' || !Array.isArray(v.choices) || v.choices.length < 2) continue;
    const choices = v.choices.slice(0, 6).map(c => String(c).slice(0, 500));
    const ans = clampInt(v.ans, 0, choices.length - 1, 0);
    const item = {
      id: String(v.id || k).slice(0, 120),
      sourceType: String(v.sourceType || 'aptitude').slice(0, 32),
      chapterId: v.chapterId ? String(v.chapterId).slice(0, 64) : null,
      tier: clampInt(v.tier, 1, 3, 1),
      world: v.world != null && Number.isInteger(Number(v.world)) ? clampInt(v.world, 0, 11, 0) : null,
      mechanic: v.mechanic != null ? String(v.mechanic).slice(0, 32) : null,
      topic: String(v.topic || 'General').slice(0, 80),
      q: v.q.slice(0, 2000),
      choices,
      ans,
      explain: typeof v.explain === 'string' ? v.explain.slice(0, 2000) : ''
    };
    if (typeof v.passage === 'string' && v.passage.trim()) item.passage = v.passage.slice(0, 6000);
    const table = sanitizeTable(v.table);
    if (table) item.table = table;
    if (isReview) {
      item.missedCount = clampInt(v.missedCount, 1, 99, 1);
      item.lastMissedAt = clampInt(v.lastMissedAt, 0, 9999999999999, 0);
      item.step = clampInt(v.step, 0, 3, 0);
      item.due = clampInt(v.due, 0, 9999999999999, 0);
      item.lastWrongIdx = v.lastWrongIdx != null && Number.isInteger(Number(v.lastWrongIdx)) ? clampInt(v.lastWrongIdx, 0, choices.length - 1, 0) : null;
    } else {
      item.savedAt = clampInt(v.savedAt, 0, 9999999999999, 0);
    }
    out[String(k).slice(0, 120)] = item;
  }
  return out;
}

function sanitizeTopicStats(raw) {
  if (!isPlainObj(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw).slice(0, 250)) {
    if (!isPlainObj(v)) continue;
    const attempts = clampInt(v.attempts, 0, 999999, 0);
    const correct = clampInt(v.correct, 0, attempts, 0);
    out[String(k).slice(0, 100)] = {
      attempts,
      correct,
      totalMs: clampInt(v.totalMs, 0, 999999999, 0),
      lastAt: clampInt(v.lastAt, 0, 9999999999999, 0),
      category: String(v.category || 'aptitude').slice(0, 32),
      label: String(v.label || k).slice(0, 80),
      ...(v.level ? {level: clampInt(v.level, 1, 3, 1), run: clampInt(v.run, -2, 3, 0)} : {}),
      ...(Array.isArray(v.recent) ? {recent: v.recent.slice(-12).map(Number).filter(x => Number.isInteger(x) && x && Math.abs(x) <= 3)} : {})
    };
  }
  return out;
}

/* Answers per day, for the accuracy trend. About six months is kept. */
const MAX_DAY_STATS = 200;
function sanitizeDayStats(raw) {
  if (!isPlainObj(raw)) return {};
  const out = {};
  for (const k of Object.keys(raw).filter(isDateLabel).sort().slice(-MAX_DAY_STATS)) {
    const total = clampInt(raw[k]?.total, 0, 99999, 0);
    const sec = clampInt(raw[k]?.sec, 0, 86400, 0);
    if (total) out[k] = { total, right: clampInt(raw[k].right, 0, total, 0), ...(sec ? { sec } : {}) };
  }
  return out;
}

/* Half-finished quizzes: one mock and one other quiz per profile. */
function sanitizeSavedQuiz(raw) {
  if (!isPlainObj(raw)) return {};
  const out = {};
  for (const slot of ['mock', 'quiz']) {
    const q = raw[slot];
    if (!isPlainObj(q) || typeof q.kind !== 'string' || !Array.isArray(q.questions) || !Array.isArray(q.answers) || !q.questions.length || q.questions.length > 200) continue;
    out[slot] = {
      ...structuredClone(q),
      index: clampInt(q.index, 0, q.questions.length - 1, 0),
      score: clampInt(q.score, 0, q.questions.length, 0),
      elapsed: clampInt(q.elapsed, 0, 86400000, 0),
      answers: q.questions.map((_, i) => clampInt(q.answers[i] ?? -1, -1, 20, -1))
    };
  }
  return out;
}

function sanitizeSettings(raw, baseSettings) {
  const s = { ...baseSettings, ...(isPlainObj(raw) ? raw : {}) };
  s.fontScale = clampNum(s.fontScale, 0.85, 1.5, baseSettings.fontScale);
  s.effectsVolume = clampInt(s.effectsVolume, 0, 100, baseSettings.effectsVolume);
  delete s.music;
  delete s.musicVolume;
  s.ttsRate = clampNum(s.ttsRate, 0.6, 1.6, baseSettings.ttsRate);
  s.appearance = ['light', 'dark', 'system'].includes(s.appearance) ? s.appearance : (s.appearance === 'neon' ? 'dark' : baseSettings.appearance);
  s.colorVision = ['none', 'deut', 'trit'].includes(s.colorVision) ? s.colorVision : 'none';
  s.notifTime = sanitizeTimeStr(s.notifTime, baseSettings.notifTime);
  s.quietStart = sanitizeTimeStr(s.quietStart, baseSettings.quietStart);
  s.quietEnd = sanitizeTimeStr(s.quietEnd, baseSettings.quietEnd);
  return s;
}

export const learningGoals = [
  { id: 'aptitude', label: 'Aptitude & Exam Prep', desc: 'Study chapters, formulas and timed drills.' },
  { id: 'balanced', label: 'Learn + Play (Balanced)', desc: 'Aptitude chapters paired with brain puzzles.' },
  { id: 'brain', label: 'Brain Puzzles Only', desc: 'Focus on levels, daily streaks, and Mind DNA.' }
];

export function validatePlayerName(raw) {
  const clean = String(raw || '').trim().replace(/\s+/g, ' ').slice(0, 24);
  if (clean.length < 2) return { ok: false, clean, error: 'Enter at least 2 characters for your name.' };
  if (!/[\p{L}\p{N}]/u.test(clean) || (clean.match(/[\p{L}\p{N}]/gu) || []).length < 2) {
    return { ok: false, clean, error: 'Use at least 2 letters or numbers in your name.' };
  }
  return { ok: true, clean, error: '' };
}

export const RANKS = [[0, 'Starter'], [50, 'Solver'], [200, 'Tactician'], [500, 'Strategist'], [900, 'Master'], [2500, 'Grandmaster']];
export const rankTitleFor = done => RANKS.findLast(([from]) => done >= from)[1];

export const ageGroups = [
  { id: 'kids', label: 'Kids (<13)', short: 'Kids', profile: 'kids' },
  { id: 'teen', label: 'Teen (13–17)', short: 'Teen', profile: 'learner' },
  { id: 'adult', label: 'Adult (18–49)', short: 'Adult', profile: 'learner' },
  { id: 'senior', label: 'Senior (50+)', short: 'Senior', profile: 'elder' }
];

export const profiles = {
  kids: { label: 'Kids (6–12)', short: 'Kids Mode', desc: 'Larger text, relaxed pace, guided hints & voice help.' },
  learner: { label: 'Learner (13–45)', short: 'Learner Mode', desc: 'Balanced progression, streaks & timed rounds.' },
  elder: { label: 'Elder (50+)', short: 'Elder Comfort', desc: 'Large clear tiles, no timer & daily workout.' }
};

export function ageFromDob(dobStr, refDate = new Date()) {
  if (!dobStr || !/^\d{4}-\d{2}-\d{2}$/.test(String(dobStr))) return null;
  const [y, m, d] = String(dobStr).split('-').map(Number);
  const birth = new Date(y, m - 1, d);
  if (Number.isNaN(birth.getTime()) || birth.getFullYear() !== y || birth.getMonth() !== m - 1 || birth.getDate() !== d) return null;
  let age = refDate.getFullYear() - y;
  const monthDiff = refDate.getMonth() - (m - 1);
  if (monthDiff < 0 || (monthDiff === 0 && refDate.getDate() < d)) age--;
  if (age < 5 || age > 99) return null;
  return age;
}

export function ageGroupFromAge(age) {
  if (age == null) return null;
  if (age < 13) return 'kids';
  if (age <= 17) return 'teen';
  if (age <= 49) return 'adult';
  return 'senior';
}

export function effectiveReminderTime(s) {
  const t = s.notifTime || '09:00';
  if (!s.quietEnabled) return { time: t, shifted: false };
  const toMin = v => { const [h, m] = String(v || '00:00').split(':').map(Number); return (h || 0) * 60 + (m || 0); };
  const m = toMin(t), qs = toMin(s.quietStart || '22:00'), qe = toMin(s.quietEnd || '07:00');
  const inQuiet = qs <= qe ? (m >= qs && m < qe) : (m >= qs || m < qe);
  return inQuiet ? { time: s.quietEnd || '07:00', shifted: true } : { time: t, shifted: false };
}

export function applyProfilePreset(state, id) {
  if (!profiles[id]) return false;
  state.profile = id;
  if (id === 'kids' || id === 'elder') {
    if (state.experience) state.experience = 'Beginner';
    Object.assign(state.settings, { tutorial: true, largeText: true, largeTargets: true, fontScale: 1.15, tts: true, relaxedMode: true, confirmRestart: true });
  } else {
    if (state.experience) state.experience = 'Intermediate';
    Object.assign(state.settings, { tutorial: true, largeText: false, largeTargets: false, fontScale: 1, tts: false, relaxedMode: false, confirmRestart: true });
  }
  return true;
}

export function buildDefaultState(dateStr, defaultReduced = false) {
  return {
    schemaVersion: 2,
    experience: null,
    profile: null,
    homeView: 'all',
    player: {
      name: '',
      dob: '',
      profession: '',
      learningGoal: 'balanced',
      focusWorld: 0,
      startAt: 'lesson',
      ageGroup: 'adult',
      avatar: 'stars',
      dailyGoal: 3,
      onboardingDone: false,
      tourDone: false,
      joinedAt: dateStr
    },
    dailySolved: {},
    stars: {},
    clean: {},
    hintBalance: appConfig.freeHints,
    adsRemoved: false,
    placementPro: false,
    placementAdUnlocks: {},
    placementProgress: {},
    adCounter: 0,
    practice: 0,
    days: {},
    endless: sanitizeEndless(null),
    playedDays: {},
    streakShields: 0,
    shieldedDays: {},
    workout: {},
    dna: { skills: {}, baseline: null, history: [] },
    mistakes: {},
    badges: {},
    aptitude: { ...chapterProgress(), read: {}, at: {}, bookmarks: {}, drills: {}, levels: {}, topicLevels: {} },
    questionBookmarks: {},
    reviewQueue: {},
    topicStats: {},
    dayStats: {},
    ...emptyLogs(),
    savedQuiz: {},
    hintDay: '',
    adDay: null,
    dailyQuestion: null,
    asked: [],
    dayDone: null,
    goalCheered: '',
    planCheered: '',
    pro: null,
    planUse: null,
    monthSets: {},
    removedItems: {},
    retryNonce: {},
    practiceSet: null,
    offlineMeta: { updatedAt: 0, mutationSeq: 0, pendingQueue: [] },
    analyticsMeta: { firstOpenAt: 0, firstLearningAt: 0, onboardStartedAt: 0, sessionCount: 0, debug: false },
    last: 1,
    book: '',
    books: {},
    levelBook: '',
    puzzleSize: PUZZLE_SECTION,
    theme: 'classic',
    lastLightTheme: 'classic',
    lastDarkTheme: 'midnight',
    unlockedThemes: { classic: true, midnight: true },
    stats: { solved: 0, totalTime: 0, bestTime: null, endless: 0, daily: 0, fixed: 0 },
    settings: {
      appearance: 'light',
      fontScale: 1,
      effects: true,
      mute: false,
      haptics: true,
      largeText: false,
      largeTargets: false,
      colorVision: 'none',
      tts: false,
      ttsRate: 1,
      autoClearNotes: true,
      confirmRestart: true,
      adaptiveDifficulty: true,
      autoSave: true,
      showTimer: true,
      smartHints: true,
      mistakeHighlight: true,
      keepAwake: false,
      relaxedMode: false,
      notifDaily: false,
      notifWorkout: false,
      notifStreakSaver: false,
      notifExam: false,
      notifLesson: true,
      notifQuestion: true,
      notifReview: true,
      notifRecall: true,
      notifTime: '09:00',
      quietEnabled: false,
      quietStart: '22:00',
      quietEnd: '07:00',
      effectsVolume: 45,
      tapSounds: true,
      reduced: defaultReduced,
      high: false,
      symbols: false,
      tutorial: true
    },
    seen: {},
    session: null,
    profiles: { activeId: 'p1', order: ['p1'], list: {} }
  };
}

export function extractProfileSnapshot(state, base) {
  const snap = {};
  for (const k of PROFILE_KEYS) {
    snap[k] = structuredClone(state[k] ?? base[k]);
  }
  return snap;
}

export function sanitizeJsonValue(val, depth = 0) {
  if (depth > 8 || val === null || typeof val === 'string' || typeof val === 'boolean') return val;
  if (typeof val === 'number') return Number.isFinite(val) ? val : 0;
  if (Array.isArray(val)) return val.slice(0, 1500).map(v => sanitizeJsonValue(v, depth + 1));
  if (typeof val === 'object') {
    const out = {};
    for (const k of Object.keys(val)) {
      if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
      out[k] = sanitizeJsonValue(val[k], depth + 1);
    }
    return out;
  }
  return undefined;
}

export function sanitizeBackupPayload(raw) {
  if (!isPlainObj(raw) || !isPlainObj(raw.stars)) return null;
  const clean = sanitizeJsonValue(raw);
  if (raw?.asked != null) clean.asked = sanitizeAsked(raw.asked);
  if (raw?.dayDone != null) clean.dayDone = sanitizeDayDone(raw.dayDone);
  if (raw?.practiceSet != null) clean.practiceSet = sanitizePracticeSet(raw.practiceSet);
  // A plan belongs to the Google account that paid for it, so no file can bring one.
  delete clean.pro;
  if (raw?.planUse != null) clean.planUse = sanitizePlanUse(raw.planUse);
  if (raw?.monthSets != null) clean.monthSets = sanitizeMonthSets(raw.monthSets);
  clean.stars = sanitizeStars(clean.stars);
  if (clean.clean != null) clean.clean = sanitizeBoolMap(clean.clean, k => Number.isInteger(Number(k)) && Number(k) >= 1 && Number(k) <= MAX_LEVEL);
  delete clean.coins;
  if (clean.last != null) clean.last = clampInt(clean.last, 1, MAX_LEVEL, 1);
  Object.assign(clean, bookFields(raw));
  if (clean.practice != null) clean.practice = clampInt(clean.practice, 0, 1000000, 0);
  if (clean.hintBalance != null) clean.hintBalance = clampInt(clean.hintBalance, 0, 999, 0);
  if (clean.adsRemoved != null) clean.adsRemoved = clean.adsRemoved === true;
  if (clean.placementPro != null) clean.placementPro = clean.placementPro === true;
  if (clean.placementPro === true) clean.adsRemoved = true;
  if (clean.placementAdUnlocks != null) {
    const out = {};
    if (isPlainObj(clean.placementAdUnlocks)) {
      for (const [k, v] of Object.entries(clean.placementAdUnlocks).slice(0, 50)) {
        if (/^[a-z0-9-]{2,48}$/.test(k) && Number.isFinite(Number(v)) && Number(v) > 0) {
          out[k] = clampInt(v, 1, 9999999999999, 1);
        }
      }
    }
    clean.placementAdUnlocks = out;
  }
  if (clean.placementProgress != null) clean.placementProgress = sanitizePlacementProgress(clean.placementProgress);
  if (clean.homeView != null) clean.homeView = ['all', 'topics', 'puzzles', 'placement'].includes(clean.homeView) ? clean.homeView : 'all';
  if (clean.adCounter != null) clean.adCounter = clampInt(clean.adCounter, 0, 20, 0);
  if (clean.streakShields != null) clean.streakShields = clampInt(clean.streakShields, 0, 3, 0);
  if (clean.days != null) clean.days = sanitizeDaysMap(clean.days);
  if (clean.endless != null) clean.endless = sanitizeEndless(clean.endless);
  if (clean.playedDays != null) clean.playedDays = sanitizeBoolMap(clean.playedDays, isDateLabel);
  if (clean.shieldedDays != null) clean.shieldedDays = sanitizeBoolMap(clean.shieldedDays, isDateLabel);
  if (clean.dailySolved != null) clean.dailySolved = sanitizeDailySolved(clean.dailySolved);
  if (clean.questionBookmarks != null) clean.questionBookmarks = sanitizeQuestionMap(clean.questionBookmarks, false);
  if (clean.reviewQueue != null) clean.reviewQueue = sanitizeQuestionMap(clean.reviewQueue, true);
  if (clean.topicStats != null) clean.topicStats = sanitizeTopicStats(clean.topicStats);
  if (clean.dayStats != null) clean.dayStats = sanitizeDayStats(clean.dayStats);
  const logs = cleanLogs(raw);
  for (const k of LOG_KEYS) if (raw[k] != null) clean[k] = logs[k];
  delete clean.savedQuiz;
  if (clean.settings && isPlainObj(clean.settings)) {
    if (clean.settings.fontScale != null) clean.settings.fontScale = clampNum(clean.settings.fontScale, 0.85, 1.5, 1);
    if (clean.settings.effectsVolume != null) clean.settings.effectsVolume = clampInt(clean.settings.effectsVolume, 0, 100, 45);
    if (clean.settings.ttsRate != null) clean.settings.ttsRate = clampNum(clean.settings.ttsRate, 0.6, 1.6, 1);
    if (clean.settings.appearance != null && !['light', 'dark', 'system'].includes(clean.settings.appearance)) clean.settings.appearance = clean.settings.appearance === 'neon' ? 'dark' : 'light';
  }
  if (clean.player && isPlainObj(clean.player)) {
    const validGoals = new Set(['aptitude', 'balanced', 'brain']);
    if (!validGoals.has(clean.player.learningGoal)) clean.player.learningGoal = 'balanced';
    if (clean.player.startLevel != null) clean.player.startLevel = clampInt(clean.player.startLevel, 0, 3, 0);
    if (clean.player.dailyGoal != null) clean.player.dailyGoal = [1, 3, 5].includes(Number(clean.player.dailyGoal)) ? Number(clean.player.dailyGoal) : 3;
  }
  if (clean.aptitude && isPlainObj(clean.aptitude)) clean.aptitude = sanitizeAptitude(clean.aptitude);
  return clean;
}

export function migrateState(raw, dateStr, defaultReduced = false) {
  const base = buildDefaultState(dateStr, defaultReduced);
  if (!isPlainObj(raw)) {
    base.profiles.list.p1 = extractProfileSnapshot(base, base);
    return base;
  }
  const safePlayer = isPlainObj(raw.player) ? raw.player : {};
  const safeStats = isPlainObj(raw.stats) ? raw.stats : {};
  const safeStars = sanitizeStars(raw.stars);
  const safeDays = sanitizeDaysMap(raw.days);
  const merged = {
    ...base,
    ...raw,
    schemaVersion: 2,
    player: {
      ...base.player,
      ...safePlayer,
      name: typeof safePlayer.name === 'string' ? safePlayer.name.slice(0, 24) : base.player.name,
      dailyGoal: [1, 3, 5].includes(Number(safePlayer.dailyGoal)) ? Number(safePlayer.dailyGoal) : base.player.dailyGoal,
      startLevel: clampInt(safePlayer.startLevel, 0, 3, 0), // 0: not asked yet
      focusWorld: clampInt(safePlayer.focusWorld, 0, 11, 0),
      learningGoal: ['aptitude', 'balanced', 'brain'].includes(safePlayer.learningGoal) ? safePlayer.learningGoal : base.player.learningGoal,
      onboardingDone: Boolean(safePlayer.onboardingDone ?? (raw.experience && ((safePlayer.name || '').trim() || safePlayer.dob || Object.keys(safeStars).length > 0))),
      tourDone: Boolean(safePlayer.tourDone),
      joinedAt: typeof safePlayer.joinedAt === 'string' && safePlayer.joinedAt ? safePlayer.joinedAt : dateStr
    },
    dailySolved: sanitizeDailySolved(raw.dailySolved),
    stars: safeStars,
    clean: sanitizeBoolMap(raw.clean, k => Number.isInteger(Number(k)) && Number(k) >= 1 && Number(k) <= MAX_LEVEL),
    last: clampInt(raw.last, 1, MAX_LEVEL, 1),
    ...bookFields(raw),
    practice: clampInt(raw.practice, 0, 1000000, 0),
    days: safeDays,
    endless: sanitizeEndless(raw.endless),
    hintBalance: raw.hintBalance == null ? appConfig.freeHints : clampInt(raw.hintBalance, 0, 999, 0),
    adsRemoved: raw.adsRemoved === true || raw.placementPro === true,
    placementPro: raw.placementPro === true,
    placementAdUnlocks: (() => {
      if (!isPlainObj(raw.placementAdUnlocks)) return {};
      const out = {};
      for (const [k, v] of Object.entries(raw.placementAdUnlocks).slice(0, 50)) {
        if (/^[a-z0-9-]{2,48}$/.test(k) && Number.isFinite(Number(v)) && Number(v) > 0) {
          out[k] = clampInt(v, 1, 9999999999999, 1);
        }
      }
      return out;
    })(),
    placementProgress: sanitizePlacementProgress(raw.placementProgress),
    pro: sanitizePro(raw.pro),
    planUse: sanitizePlanUse(raw.planUse),
    monthSets: sanitizeMonthSets(raw.monthSets),
    adCounter: clampInt(raw.adCounter, 0, 20, 0),
    shieldedDays: sanitizeBoolMap(raw.shieldedDays, isDateLabel),
    streakShields: clampInt(raw.streakShields, 0, 3, 0),
    workout: isPlainObj(raw.workout) ? structuredClone(raw.workout) : {},
    dna: {
      skills: isPlainObj(raw.dna?.skills) ? structuredClone(raw.dna.skills) : {},
      baseline: isPlainObj(raw.dna?.baseline) ? structuredClone(raw.dna.baseline) : null,
      history: Array.isArray(raw.dna?.history) ? structuredClone(raw.dna.history.slice(-16)) : []
    },
    mistakes: isPlainObj(raw.mistakes) ? structuredClone(raw.mistakes) : {},
    badges: sanitizeBoolMap(raw.badges),
    aptitude: sanitizeAptitude(raw.aptitude),
    questionBookmarks: sanitizeQuestionMap(raw.questionBookmarks, false),
    reviewQueue: sanitizeQuestionMap(raw.reviewQueue, true),
    topicStats: sanitizeTopicStats(raw.topicStats),
    dayStats: sanitizeDayStats(raw.dayStats),
    ...cleanLogs(raw),
    asked: sanitizeAsked(raw.asked),
    dayDone: sanitizeDayDone(raw.dayDone),
    goalCheered: isDateLabel(raw.goalCheered) ? raw.goalCheered : '',
    planCheered: isDateLabel(raw.planCheered) ? raw.planCheered : '',
    removedItems: sanitizeRemoved(raw.removedItems),
    retryNonce: sanitizeRetryNonce(raw.retryNonce),
    practiceSet: sanitizePracticeSet(raw.practiceSet),
    savedQuiz: sanitizeSavedQuiz(raw.savedQuiz),
    hintDay: isDateLabel(raw.hintDay) ? raw.hintDay : '',
    adDay: isDateLabel(raw.adDay?.day) ? { day: raw.adDay.day, count: clampInt(raw.adDay.count, 0, 50, 0) } : null,
    dailyQuestion: isDateLabel(raw.dailyQuestion?.day) ? { day: raw.dailyQuestion.day, correct: raw.dailyQuestion.correct === true } : null,
    offlineMeta: {
      updatedAt: clampInt(raw.offlineMeta?.updatedAt, 0, 9999999999999, 0),
      mutationSeq: clampInt(raw.offlineMeta?.mutationSeq, 0, 999999999, 0),
      pendingQueue: Array.isArray(raw.offlineMeta?.pendingQueue) ? raw.offlineMeta.pendingQueue.slice(-100) : []
    },
    analyticsMeta: {
      firstOpenAt: clampInt(raw.analyticsMeta?.firstOpenAt, 0, 9999999999999, 0),
      firstLearningAt: clampInt(raw.analyticsMeta?.firstLearningAt, 0, 9999999999999, 0),
      onboardStartedAt: clampInt(raw.analyticsMeta?.onboardStartedAt, 0, 9999999999999, 0),
      sessionCount: clampInt(raw.analyticsMeta?.sessionCount, 0, 999999, 0),
      debug: Boolean(raw.analyticsMeta?.debug)
    },
    unlockedThemes: { ...base.unlockedThemes, ...(isPlainObj(raw.unlockedThemes) ? raw.unlockedThemes : {}), midnight: true },
    stats: {
      solved: clampInt(safeStats.solved, 0, 1000000, 0),
      totalTime: clampInt(safeStats.totalTime, 0, 999999999, 0),
      bestTime: safeStats.bestTime == null ? null : clampInt(safeStats.bestTime, 0, 86400, 0),
      endless: clampInt(safeStats.endless, 0, 1000000, 0),
      daily: clampInt(safeStats.daily, 0, 1000000, 0),
      fixed: clampInt(safeStats.fixed, 0, 1000000, 0)
    },
    settings: sanitizeSettings(raw.settings, base.settings),
    seen: sanitizeBoolMap(raw.seen)
  };
  merged.playedDays = isPlainObj(raw.playedDays)
    ? sanitizeBoolMap(raw.playedDays, isDateLabel)
    : Object.fromEntries(Object.keys(safeDays).map(k => [k, true]));
  if (merged.settings.largeText && (!isPlainObj(raw.settings) || raw.settings.fontScale == null)) {
    merged.settings.fontScale = 1.15;
  }
  if (!raw.settings?.appearance && (merged.theme === 'midnight' || merged.theme === 'neon')) {
    merged.settings.appearance = 'dark';
    merged.lastDarkTheme = 'midnight';
  }
  if (merged.theme === 'neon') merged.theme = 'midnight';
  if (merged.lastDarkTheme === 'neon') merged.lastDarkTheme = 'midnight';
  if (merged.unlockedThemes) delete merged.unlockedThemes.neon;

  // Ensure multi-profile envelope exists & active profile matches top-level state.
  const rawProf = isPlainObj(raw.profiles) ? raw.profiles : {};
  const list = isPlainObj(rawProf.list) ? structuredClone(rawProf.list) : {};
  const activeId = rawProf.activeId && typeof rawProf.activeId === 'string' ? rawProf.activeId : 'p1';
  const order = Array.isArray(rawProf.order) && rawProf.order.length ? [...new Set(rawProf.order.filter(id => typeof id === 'string' && id))] : Object.keys(list);
  if (!order.includes(activeId)) order.unshift(activeId);
  list[activeId] = extractProfileSnapshot(merged, base);
  for (const id of order) {
    if (!isPlainObj(list[id])) list[id] = extractProfileSnapshot(base, base);
  }
  delete merged.coins;
  for (const snapshot of Object.values(list)) if (isPlainObj(snapshot)) delete snapshot.coins;
  merged.profiles = { activeId, order, list };
  return merged;
}

export function syncActiveIntoRegistry(state, dateStr, defaultReduced = false) {
  const base = buildDefaultState(dateStr, defaultReduced);
  state.profiles ??= { activeId: 'p1', order: ['p1'], list: {} };
  const id = state.profiles.activeId || 'p1';
  if (!state.profiles.order.includes(id)) state.profiles.order.push(id);
  state.profiles.list[id] = extractProfileSnapshot(state, base);
}

/** Another tab saved while it had a different profile open: take its copy of every profile except the one open here. */
export function adoptOtherProfiles(state, incoming) {
  const mine = state.profiles, theirs = incoming?.profiles;
  if (!isPlainObj(mine?.list) || !isPlainObj(theirs?.list)) return;
  const id = mine.activeId, order = Array.isArray(theirs.order) ? theirs.order : [];
  mine.list = { ...theirs.list, [id]: mine.list[id] ?? theirs.list[id] };
  mine.order = order.includes(id) ? [...order] : [...order, id];
}

export function applySnapshot(state, snap, dateStr, defaultReduced = false) {
  const base = buildDefaultState(dateStr, defaultReduced);
  for (const k of PROFILE_KEYS) {
    state[k] = structuredClone(snap?.[k] ?? base[k]);
  }
  state.player = {
    ...base.player,
    ...(isPlainObj(state.player) ? state.player : {}),
    learningGoal: ['aptitude', 'balanced', 'brain'].includes(state.player?.learningGoal) ? state.player.learningGoal : base.player.learningGoal,
    onboardingDone: Boolean(state.player?.onboardingDone),
    tourDone: Boolean(state.player?.tourDone),
    joinedAt: state.player?.joinedAt || dateStr
  };
  state.stars = sanitizeStars(state.stars);
  state.clean = sanitizeBoolMap(state.clean);
  delete state.coins;
  state.hintBalance = clampInt(state.hintBalance, 0, 999, appConfig.freeHints);
  state.placementPro = state.placementPro === true;
  state.adsRemoved = state.adsRemoved === true || state.placementPro;
  state.placementAdUnlocks = (() => {
    if (!isPlainObj(state.placementAdUnlocks)) return {};
    const out = {};
    for (const [k, v] of Object.entries(state.placementAdUnlocks).slice(0, 50)) {
      if (/^[a-z0-9-]{2,48}$/.test(k) && Number.isFinite(Number(v)) && Number(v) > 0) {
        out[k] = clampInt(v, 1, 9999999999999, 1);
      }
    }
    return out;
  })();
  state.placementProgress = sanitizePlacementProgress(state.placementProgress);
  state.pro = sanitizePro(state.pro);
  state.planUse = sanitizePlanUse(state.planUse);
  state.monthSets = sanitizeMonthSets(state.monthSets);
  state.homeView = ['all', 'topics', 'puzzles', 'placement'].includes(state.homeView) ? state.homeView : 'all';
  state.last = clampInt(state.last, 1, MAX_LEVEL, 1);
  Object.assign(state, bookFields(state));
  state.playedDays = sanitizeBoolMap(state.playedDays, isDateLabel);
  state.shieldedDays = sanitizeBoolMap(state.shieldedDays, isDateLabel);
  state.days = sanitizeDaysMap(state.days);
  state.endless = sanitizeEndless(state.endless);
  state.settings = sanitizeSettings(state.settings, base.settings);
  state.aptitude = sanitizeAptitude(state.aptitude);
  state.questionBookmarks = sanitizeQuestionMap(state.questionBookmarks, false);
  state.reviewQueue = sanitizeQuestionMap(state.reviewQueue, true);
  state.topicStats = sanitizeTopicStats(state.topicStats);
  state.dayStats = sanitizeDayStats(state.dayStats);
  Object.assign(state, cleanLogs(state));
  state.asked = sanitizeAsked(state.asked);
  state.dayDone = sanitizeDayDone(state.dayDone);
  state.removedItems = sanitizeRemoved(state.removedItems);
  state.retryNonce = sanitizeRetryNonce(state.retryNonce);
  state.practiceSet = sanitizePracticeSet(state.practiceSet);
  state.savedQuiz = sanitizeSavedQuiz(state.savedQuiz);
  state.offlineMeta = {
    updatedAt: clampInt(state.offlineMeta?.updatedAt, 0, 9999999999999, 0),
    mutationSeq: clampInt(state.offlineMeta?.mutationSeq, 0, 999999999, 0),
    pendingQueue: Array.isArray(state.offlineMeta?.pendingQueue) ? state.offlineMeta.pendingQueue.slice(-100) : []
  };
  state.analyticsMeta = {
    firstOpenAt: clampInt(state.analyticsMeta?.firstOpenAt, 0, 9999999999999, 0),
    firstLearningAt: clampInt(state.analyticsMeta?.firstLearningAt, 0, 9999999999999, 0),
    onboardStartedAt: clampInt(state.analyticsMeta?.onboardStartedAt, 0, 9999999999999, 0),
    sessionCount: clampInt(state.analyticsMeta?.sessionCount, 0, 999999, 0),
    debug: Boolean(state.analyticsMeta?.debug)
  };
  state.dna = {
    skills: isPlainObj(state.dna?.skills) ? structuredClone(state.dna.skills) : {},
    baseline: isPlainObj(state.dna?.baseline) ? state.dna.baseline : null,
    history: Array.isArray(state.dna?.history) ? state.dna.history : []
  };
  state.unlockedThemes = { ...base.unlockedThemes, ...(isPlainObj(state.unlockedThemes) ? state.unlockedThemes : {}), midnight: true };
  state.stats = { ...base.stats, ...(isPlainObj(state.stats) ? state.stats : {}) };
}

const BACKUP_SKIP = ['session', 'removedItems', 'retryNonce', 'savedQuiz', 'offlineMeta', 'analyticsMeta', 'placementPro', 'adsRemoved', 'placementAdUnlocks', 'adDay', 'pro', 'planUse'];

/* One learner's progress as text they can keep. Purchases belong to the store account, so they are left out. */
export function createBackup(state, now = new Date()) {
  const profile = {};
  for (const k of PROFILE_KEYS) if (!BACKUP_SKIP.includes(k) && state[k] !== undefined) profile[k] = state[k];
  return JSON.stringify({ app: 'DailyReasoning', backup: 1, savedAt: now.toISOString(), profile });
}

export function readBackup(text) {
  try {
    const raw = JSON.parse(String(text).trim());
    if (raw?.app !== 'DailyReasoning' || !isPlainObj(raw.profile)) return null;
    const profile = sanitizeBackupPayload(raw.profile);
    if (!profile || !isPlainObj(profile.player)) return null;
    return { profile, savedAt: Number.isNaN(Date.parse(raw.savedAt)) ? '' : raw.savedAt };
  } catch {
    return null;
  }
}

/* Replaces the active profile's progress and leaves other profiles, and anything bought here, alone. */
export function restoreBackup(state, profile, dateStr, defaultReduced = false) {
  const own = {};
  for (const k of BACKUP_SKIP) own[k] = k === 'session' ? null : k === 'savedQuiz' ? {} : state[k];
  return migrateState({ ...profile, ...own, profiles: state.profiles }, dateStr, defaultReduced);
}

export function switchLocalProfile(state, targetId, dateStr, defaultReduced = false) {
  syncActiveIntoRegistry(state, dateStr, defaultReduced);
  if (!state.profiles.list[targetId] || targetId === state.profiles.activeId) return false;
  state.profiles.activeId = targetId;
  applySnapshot(state, state.profiles.list[targetId], dateStr, defaultReduced);
  syncActiveIntoRegistry(state, dateStr, defaultReduced);
  return true;
}

export function createLocalProfile(state, { name = '', dob = '', profession = '', learningGoal = 'balanced', focusWorld = 0, ageGroup = 'adult', avatar = 'stars', experience = 'Beginner', profilePreset = null }, dateStr, defaultReduced = false) {
  syncActiveIntoRegistry(state, dateStr, defaultReduced);
  const id = 'p' + (Date.now().toString(36) + Math.random().toString(36).slice(2, 5));
  const fresh = buildDefaultState(dateStr, defaultReduced);
  const cleanName = String(name).trim().slice(0, 24);
  fresh.player = {
    ...fresh.player,
    name: cleanName,
    dob: String(dob || ''),
    profession: String(profession || ''),
    learningGoal: ['aptitude', 'balanced', 'brain'].includes(learningGoal) ? learningGoal : 'balanced',
    focusWorld: Number.isFinite(Number(focusWorld)) ? Number(focusWorld) : 0,
    ageGroup,
    avatar,
    dailyGoal: 3,
    onboardingDone: true,
    tourDone: false,
    joinedAt: dateStr
  };
  fresh.experience = experience;
  if (profilePreset) applyProfilePreset(fresh, profilePreset);
  else fresh.profile = null;
  state.profiles.order.push(id);
  state.profiles.list[id] = extractProfileSnapshot(fresh, fresh);
  state.profiles.activeId = id;
  applySnapshot(state, state.profiles.list[id], dateStr, defaultReduced);
  syncActiveIntoRegistry(state, dateStr, defaultReduced);
  return id;
}

export function deleteLocalProfile(state, targetId, dateStr, defaultReduced = false) {
  syncActiveIntoRegistry(state, dateStr, defaultReduced);
  const order = state.profiles.order.filter(id => id !== targetId && state.profiles.list[id]);
  if (!order.length) return false;
  delete state.profiles.list[targetId];
  state.profiles.order = order;
  if (state.profiles.activeId === targetId) {
    state.profiles.activeId = order[0];
    applySnapshot(state, state.profiles.list[order[0]], dateStr, defaultReduced);
  }
  syncActiveIntoRegistry(state, dateStr, defaultReduced);
  return true;
}

/**
 * Records a lightweight mutation envelope for offline durability and conflict resolution.
 */
export function recordOfflineMutation(state, kind = 'state_save', now = Date.now()) {
  if (!state || typeof state !== 'object') return;
  state.offlineMeta ??= { updatedAt: 0, mutationSeq: 0, pendingQueue: [] };
  state.offlineMeta.mutationSeq = (Number(state.offlineMeta.mutationSeq) || 0) + 1;
  state.offlineMeta.updatedAt = Math.max(Number(state.offlineMeta.updatedAt) || 0, Number(now) || Date.now());
  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  if (isOffline) {
    state.offlineMeta.pendingQueue ??= [];
    state.offlineMeta.pendingQueue.push({
      seq: state.offlineMeta.mutationSeq,
      kind: String(kind || 'state_save').slice(0, 32),
      ts: state.offlineMeta.updatedAt
    });
    if (state.offlineMeta.pendingQueue.length > 100) {
      state.offlineMeta.pendingQueue = state.offlineMeta.pendingQueue.slice(-100);
    }
  }
}

export function acknowledgeOfflineQueue(state) {
  if (!state?.offlineMeta?.pendingQueue?.length) return 0;
  const count = state.offlineMeta.pendingQueue.length;
  state.offlineMeta.pendingQueue = [];
  return count;
}

/* The better result for each level, whichever copy it came from. */
function mergeLevels(older, newer) {
  const out = structuredClone(older || {});
  for (const [k, v] of Object.entries(newer || {})) {
    const prev = out[k];
    out[k] = !prev ? structuredClone(v) : {
      ...prev,
      ...v,
      stars: Math.max(prev.stars || 0, v.stars || 0),
      best: Math.max(prev.best || 0, v.best || 0),
      attempts: Math.max(prev.attempts || 0, v.attempts || 0),
      bestTime: prev.bestTime == null ? (v.bestTime ?? null) : v.bestTime == null ? prev.bestTime : Math.min(prev.bestTime, v.bestTime),
      lastDay: (v.lastDay || '') > (prev.lastDay || '') ? v.lastDay : prev.lastDay || ''
    };
  }
  return out;
}

const mergeCounts = (older, newer) => {
  const out = { ...older };
  for (const [k, v] of Object.entries(newer)) out[k] = Math.max(out[k] || 0, v);
  return out;
};

/**
 * Deterministic non-destructive merge between two snapshots of the same profile
 * (e.g. concurrent tab storage update or offline state reconciliation).
 * Monotonic achievements/stars/streaks/bookmarks are unioned/maxed; newer timestamp wins for settings.
 */
export function mergeProfileStates(localState, incomingState) {
  if (!isPlainObj(localState)) return incomingState;
  if (!isPlainObj(incomingState)) return localState;
  localState = growPuzzles({...localState});
  incomingState = growPuzzles({...incomingState});
  const localTs = Number(localState.offlineMeta?.updatedAt) || 0;
  const incTs = Number(incomingState.offlineMeta?.updatedAt) || 0;
  const newer = incTs > localTs ? incomingState : localState;
  const older = incTs > localTs ? localState : incomingState;

  const merged = structuredClone(newer);
  // Union stars book by book (keep max per level): the two copies may have different exams open.
  const shelf = src => ({...sanitizeBooks(src.books), [src.book || '']: {stars: sanitizeStars(src.stars), clean: sanitizeBoolMap(src.clean, levelId), last: clampInt(src.last, 1, MAX_LEVEL, 1)}});
  const was = shelf(older), now = shelf(newer), open = newer.book || '';
  merged.books = {};
  for (const key of new Set([...Object.keys(was), ...Object.keys(now)])) {
    const a = was[key], b = now[key], both = a && b ? {stars: mergeCounts(a.stars, b.stars), clean: {...a.clean, ...b.clean}, last: b.last} : a || b;
    if (key === open) Object.assign(merged, both); else if (key) merged.books[key] = both;
  }
  merged.playedDays = { ...sanitizeBoolMap(older.playedDays, isDateLabel), ...sanitizeBoolMap(newer.playedDays, isDateLabel) };
  merged.shieldedDays = { ...sanitizeBoolMap(older.shieldedDays, isDateLabel), ...sanitizeBoolMap(newer.shieldedDays, isDateLabel) };
  merged.days = { ...sanitizeDaysMap(older.days), ...sanitizeDaysMap(newer.days) };
  // A puzzle solved on its own day counts for the streak, so a late replay never replaces it.
  for (const [k, v] of Object.entries(sanitizeDaysMap(older.days))) if (!v.late) merged.days[k] = v;
  merged.endless = mergeEndless(older.endless, newer.endless);
  merged.badges = { ...sanitizeBoolMap(older.badges), ...sanitizeBoolMap(newer.badges) };
  merged.unlockedThemes = { ...older.unlockedThemes, ...newer.unlockedThemes, midnight: true };
  delete merged.coins;

  // Merge aptitude progress monotonically
  const oldApt = older.aptitude || {};
  const newApt = newer.aptitude || {};
  const quizBest = { ...(oldApt.quizBest || {}) };
  for (const [k, v] of Object.entries(newApt.quizBest || {})) {
    quizBest[k] = Math.max(quizBest[k] || 0, Number(v) || 0);
  }
  const completed = { ...(oldApt.completed || {}), ...(newApt.completed || {}) };
  merged.aptitude = {
    ...newApt,
    quizBest,
    completed,
    // A removed bookmark must stay removed, so the newer copy decides.
    bookmarks: { ...(newApt.bookmarks || {}) },
    read: { ...(oldApt.read || {}), ...(newApt.read || {}) },
    notes: { ...(oldApt.notes || {}), ...(newApt.notes || {}) },
    drills: mergeLevels(sanitizeDrills(oldApt.drills), sanitizeDrills(newApt.drills)),
    levels: mergeLevels(sanitizeLevels(oldApt.levels, 3), sanitizeLevels(newApt.levels, 3)),
    topicLevels: mergeLevels(sanitizeLevels(oldApt.topicLevels, 5), sanitizeLevels(newApt.topicLevels, 5))
  };

  // Both copies' questions are kept, except any that either copy removed after it was last added.
  const removed = sanitizeRemoved(mergeCounts(sanitizeRemoved(older.removedItems), sanitizeRemoved(newer.removedItems)));
  const unionList = (field, list, stamp) => Object.fromEntries(Object.entries({ ...older[field], ...newer[field] })
    .filter(([k, v]) => !(removed[list + ':' + k] >= (Number(v?.[stamp]) || 0))));
  merged.removedItems = removed;
  merged.questionBookmarks = sanitizeQuestionMap(unionList('questionBookmarks', 'saved', 'savedAt'), false);
  merged.reviewQueue = sanitizeQuestionMap(unionList('reviewQueue', 'review', 'lastMissedAt'), true);

  // Merge topicStats cumulatively by max attempts per topic
  const tStats = sanitizeTopicStats(older.topicStats);
  for (const [k, v] of Object.entries(sanitizeTopicStats(newer.topicStats))) {
    if (!tStats[k] || v.attempts >= tStats[k].attempts) tStats[k] = v;
  }
  merged.topicStats = tStats;
  const dayStats = sanitizeDayStats(older.dayStats);
  for (const [k, v] of Object.entries(sanitizeDayStats(newer.dayStats))) if (!dayStats[k] || v.total >= dayStats[k].total) dayStats[k] = v;
  merged.dayStats = dayStats;
  Object.assign(merged, mergeLogs(older, newer));
  merged.asked = sanitizeAsked([...sanitizeAsked(older.asked), ...sanitizeAsked(newer.asked)]);
  merged.dailySolved = mergeCounts(sanitizeDailySolved(older.dailySolved), sanitizeDailySolved(newer.dailySolved));
  merged.practice = Math.max(clampInt(older.practice, 0, 1000000, 0), clampInt(newer.practice, 0, 1000000, 0));
  merged.offlineMeta = {
    updatedAt: Math.max(localTs, incTs),
    mutationSeq: Math.max(Number(localState.offlineMeta?.mutationSeq) || 0, Number(incomingState.offlineMeta?.mutationSeq) || 0),
    pendingQueue: Array.isArray(newer.offlineMeta?.pendingQueue) ? newer.offlineMeta.pendingQueue.slice(-100) : []
  };
  return merged;
}
