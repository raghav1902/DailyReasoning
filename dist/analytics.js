/* Centralized, privacy-safe product, performance & reliability analytics layer.
 * Zero PII by design: enforces snake_case event names, strict per-event property allowlists,
 * bounded primitive values, and a pluggable sink/adapter interface.
 */

const STORAGE_KEY = 'mindfinity.analytics.v1';
const MAX_LOCAL_EVENTS = 200;
const EVENT_NAME_RE = /^[a-z][a-z0-9_]{1,48}$/;
const PII_KEY_RE = /(name|email|dob|birth|phone|address|note|raw|prompt|message|secret|token|password)/i;

export const EVENT_SCHEMA = {
  app_opened: {
    platform: ['web', 'pwa', 'android', 'ios', 'node'],
    start_type: ['cold', 'warm'],
    offline: 'boolean',
    theme: ['classic', 'midnight']
  },
  onboarding_started: {
    step: 'number'
  },
  onboarding_completed: {
    age_group: ['kids', 'teen', 'adult', 'senior'],
    learning_goal: ['aptitude', 'balanced', 'brain'],
    daily_goal: 'number',
    duration_ms: 'number'
  },
  first_learning_action: {
    action_type: ['lesson', 'drill', 'puzzle', 'quiz', 'review'],
    mode: 'string',
    time_since_open_ms: 'number'
  },
  session_started: {
    mode: ['adventure', 'practice', 'daily', 'endless', 'workout', 'chapter', 'assessment', 'mixed', 'weak_drill', 'review_queue', 'bookmark_drill', 'placement_pack', 'topic_level', 'practice_set', 'single', 'daily_question', 'custom', 'month'],
    category: 'string',
    difficulty: 'number',
    question_count: 'number'
  },
  session_completed: {
    mode: ['adventure', 'practice', 'daily', 'endless', 'workout', 'chapter', 'assessment', 'mixed', 'weak_drill', 'review_queue', 'bookmark_drill', 'placement_pack', 'topic_level', 'practice_set', 'single', 'daily_question', 'custom', 'month'],
    category: 'string',
    score_pct: 'number',
    stars: 'number',
    duration_ms: 'number',
    questions_total: 'number',
    questions_correct: 'number'
  },
  question_answered: {
    question_id: 'string',
    topic: 'string',
    difficulty: 'number',
    is_correct: 'boolean',
    time_spent_ms: 'number',
    mode: 'string'
  },
  limit_reached: {
    kind: ['levels', 'questions']
  },
  lesson_completed: {
    chapter_id: 'string',
    pillar: 'string',
    quiz_score: 'number'
  },
  weak_topic_drill_started: {
    topic: 'string',
    question_count: 'number',
    avg_accuracy_pct: 'number'
  },
  question_bookmarked: {
    question_id: 'string',
    topic: 'string',
    bookmarked: 'boolean',
    source_mode: 'string'
  },
  review_queue_completed: {
    reviewed_count: 'number',
    correct_count: 'number',
    remaining_count: 'number',
    duration_ms: 'number'
  },
  streak_updated: {
    streak_days: 'number',
    status: ['started', 'extended', 'maintained', 'recovered', 'shielded', 'broken']
  },
  ad_requested: {
    ad_type: ['rewarded_hint', 'rewarded_streak', 'rewarded_placement', 'interstitial'],
    placement: 'string'
  },
  ad_shown: {
    ad_type: ['rewarded_hint', 'rewarded_streak', 'rewarded_placement', 'interstitial'],
    placement: 'string'
  },
  ad_dismissed: {
    ad_type: ['rewarded_hint', 'rewarded_streak', 'rewarded_placement', 'interstitial'],
    placement: 'string'
  },
  ad_rewarded: {
    ad_type: ['rewarded_hint', 'rewarded_streak', 'rewarded_placement'],
    placement: 'string',
    reward_amount: 'number'
  },
  ad_error: {
    ad_type: ['rewarded_hint', 'rewarded_streak', 'rewarded_placement', 'interstitial'],
    placement: 'string',
    error_code: 'string'
  },
  notification_permission_changed: {
    permission: ['granted', 'denied', 'prompt'],
    channel: 'string'
  },
  notification_opened: {
    notification_id: 'number',
    reminder_type: 'string'
  },
  perf_timing: {
    metric: ['app_startup_ms', 'campaign_load_ms', 'screen_render_ms', 'dataset_parse_ms'],
    duration_ms: 'number',
    page: 'string'
  },
  app_error: {
    error_type: ['uncaught', 'unhandled_rejection', 'storage_error', 'network_error', 'render_error'],
    source: 'string',
    fatal: 'boolean'
  },
  content_validation_fallback: {
    content_type: 'string',
    item_id: 'string',
    reason: 'string'
  }
};

function sanitizePropValue(rule, raw) {
  if (raw == null) return undefined;
  if (Array.isArray(rule)) {
    const val = String(raw).slice(0, 64);
    return rule.includes(val) ? val : undefined;
  }
  if (rule === 'boolean') return Boolean(raw);
  if (rule === 'number') {
    const n = Number(raw);
    return Number.isFinite(n) ? Math.max(-1e9, Math.min(1e9, Math.round(n * 100) / 100)) : undefined;
  }
  if (rule === 'string') {
    return String(raw).replace(/[\r\n\t]+/g, ' ').trim().slice(0, 64);
  }
  return undefined;
}

export function sanitizeEventPayload(eventName, props = {}) {
  if (typeof eventName !== 'string' || !EVENT_NAME_RE.test(eventName)) return null;
  const schema = EVENT_SCHEMA[eventName];
  if (!schema) return null;
  const cleanProps = {};
  if (props && typeof props === 'object' && !Array.isArray(props)) {
    for (const [k, rule] of Object.entries(schema)) {
      if (PII_KEY_RE.test(k)) continue;
      const sanitized = sanitizePropValue(rule, props[k]);
      if (sanitized !== undefined) cleanProps[k] = sanitized;
    }
  }
  return cleanProps;
}

function readLocalBuffer() {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(raw) ? raw.slice(-MAX_LOCAL_EVENTS) : [];
  } catch {
    return [];
  }
}

function writeLocalBuffer(list) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(-MAX_LOCAL_EVENTS)));
  } catch {}
}

let debugEnabled = false;
let localBuffer = readLocalBuffer();
const sinks = new Map();

// Built-in local ring-buffer sink
sinks.set('local_buffer', {
  id: 'local_buffer',
  send(entry) {
    localBuffer.push(entry);
    if (localBuffer.length > MAX_LOCAL_EVENTS) localBuffer = localBuffer.slice(-MAX_LOCAL_EVENTS);
    writeLocalBuffer(localBuffer);
    if (debugEnabled && typeof console !== 'undefined' && console.debug) {
      console.debug('[analytics]', entry.event, entry.props);
    }
  }
});

export function registerSink(sink) {
  if (!sink || typeof sink.id !== 'string' || typeof sink.send !== 'function') return false;
  sinks.set(sink.id, sink);
  return true;
}

export function unregisterSink(id) {
  if (id === 'local_buffer') return false;
  return sinks.delete(id);
}

export function listSinks() {
  return [...sinks.keys()];
}

export function setDebug(enabled) {
  debugEnabled = Boolean(enabled);
}

export function isDebug() {
  return debugEnabled;
}

export function getEvents() {
  return localBuffer.map(e => ({ ...e, props: { ...e.props } }));
}

export function clearEvents() {
  localBuffer = [];
  writeLocalBuffer(localBuffer);
}

function localDateLabel(ts = Date.now()) {
  const d = new Date(ts);
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}

export function track(eventName, props = {}, { ts = Date.now() } = {}) {
  const cleanProps = sanitizeEventPayload(eventName, props);
  if (!cleanProps) return null;
  const entry = {
    event: eventName,
    ts: Number.isFinite(ts) ? ts : Date.now(),
    day: localDateLabel(Number.isFinite(ts) ? ts : Date.now()),
    props: cleanProps
  };
  for (const sink of sinks.values()) {
    try {
      sink.send(entry);
    } catch {}
  }
  return entry;
}

export function detectPlatformContext() {
  if (typeof window === 'undefined') return 'node';
  const cap = window.Capacitor;
  const plat = cap?.getPlatform?.();
  if (plat === 'android' || plat === 'ios') return plat;
  const standalone = window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator?.standalone;
  return standalone ? 'pwa' : 'web';
}

// --- Retention & Funnel Helpers (Layer 5) ---

function dayIndex(label) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(label || ''))) return NaN;
  const ms = Date.parse(label + 'T00:00:00Z');
  return Number.isFinite(ms) ? Math.floor(ms / 86400000) : NaN;
}

export function computeActivityBuckets(eventsOrDays, today = localDateLabel()) {
  const end = dayIndex(today);
  if (!Number.isInteger(end)) return { dau: false, wau: false, mau: false, activeDaysLast7: 0, activeDaysLast30: 0 };
  const days = new Set();
  if (Array.isArray(eventsOrDays)) {
    for (const ev of eventsOrDays) {
      if (ev?.day) days.add(ev.day);
    }
  } else if (eventsOrDays && typeof eventsOrDays === 'object') {
    for (const [k, v] of Object.entries(eventsOrDays)) {
      if (v) days.add(k);
    }
  }
  let active7 = 0, active30 = 0;
  for (const d of days) {
    const idx = dayIndex(d);
    if (!Number.isInteger(idx) || idx > end) continue;
    const diff = end - idx;
    if (diff < 7) active7++;
    if (diff < 30) active30++;
  }
  return {
    dau: days.has(today),
    wau: active7 > 0,
    mau: active30 > 0,
    activeDaysLast7: active7,
    activeDaysLast30: active30
  };
}

export function cohortRetentionDay(installDate, activeDates = [], refDate = localDateLabel()) {
  const start = dayIndex(installDate);
  const end = dayIndex(refDate);
  const activeSet = new Set(Array.isArray(activeDates) ? activeDates : Object.keys(activeDates || {}).filter(k => activeDates[k]));
  const activeIdx = new Set([...activeSet].map(dayIndex).filter(Number.isInteger));
  if (!Number.isInteger(start) || !Number.isInteger(end) || end < start) {
    return { daysSinceInstall: 0, d1Eligible: false, d1Retained: false, d7Eligible: false, d7Retained: false, d30Eligible: false, d30Retained: false };
  }
  const age = end - start;
  return {
    daysSinceInstall: age,
    d1Eligible: age >= 1,
    d1Retained: activeIdx.has(start + 1),
    d7Eligible: age >= 7,
    d7Retained: activeIdx.has(start + 7),
    d30Eligible: age >= 30,
    d30Retained: activeIdx.has(start + 30)
  };
}

export function computeFunnelConversion(events = []) {
  const order = ['app_opened', 'onboarding_started', 'onboarding_completed', 'first_learning_action', 'session_completed'];
  const counts = Object.fromEntries(order.map(e => [e, 0]));
  for (const ev of events) {
    if (Object.hasOwn(counts, ev?.event)) counts[ev.event]++;
  }
  const base = Math.max(1, counts.app_opened);
  const steps = order.map((step, idx) => ({
    step,
    count: counts[step],
    pctOfTop: Math.round((counts[step] / base) * 100),
    pctOfPrev: idx === 0 ? 100 : (counts[order[idx - 1]] > 0 ? Math.round((counts[step] / counts[order[idx - 1]]) * 100) : 0)
  }));
  return {
    steps,
    overallConversionPct: counts.app_opened > 0 ? Math.round((counts.session_completed / counts.app_opened) * 100) : 0
  };
}

export function computeFeatureAdoption(events = []) {
  const features = ['weak_topic_drill_started', 'question_bookmarked', 'review_queue_completed', 'lesson_completed', 'ad_rewarded'];
  const counts = Object.fromEntries(features.map(f => [f, 0]));
  let totalSessions = 0;
  for (const ev of events) {
    if (ev?.event === 'session_started') totalSessions++;
    if (Object.hasOwn(counts, ev?.event)) counts[ev.event]++;
  }
  return { totalEvents: events.length, totalSessions, counts };
}

if (typeof window !== 'undefined') {
  window.__mindfinityAnalytics = {
    track, getEvents, clearEvents, setDebug, isDebug, registerSink, unregisterSink, listSinks,
    computeActivityBuckets, cohortRetentionDay, computeFunnelConversion, computeFeatureAdoption
  };
}
