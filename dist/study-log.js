/* What the study tools remember about a learner: every mock taken, why answers went wrong, notes on questions, reports,
 * speed rounds, words learned and current affairs scores. Only records and plain rules are here, no screens, so that
 * profiles.js can clean and merge them like the rest of a profile. */
import { questionKey } from './learning-engine.js';

const isObj = v => Boolean(v && typeof v === 'object' && !Array.isArray(v));
const int = (v, min, max, fallback = min) => { const n = Number(v); return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : fallback; };
const mark = v => { const n = Number(v); return Number.isFinite(n) ? Math.round(Math.max(-999, Math.min(9999, n)) * 100) / 100 : 0; };
const text = (v, max) => typeof v === 'string' ? v.slice(0, max) : '';
const isDay = v => /^\d{4}-\d{2}-\d{2}$/.test(v || '');
const STAMP = 9999999999999;

export const LOG_KEYS = ['mockLog', 'whyWrong', 'qNotes', 'reports', 'speed', 'words', 'news'];
export const emptyLogs = () => ({ mockLog: [], whyWrong: {}, qNotes: {}, reports: [], speed: { best: {}, runs: 0, miss: {} }, words: { c: {}, day: '', fresh: 0 }, news: { best: {} } });

/* ---------- Mocks ---------- */
const MAX_MOCKS = 60;
/* One finished mock as a short record. `lost` is what the wrong answers took away, on top of the marks they did not bring. */
export function mockEntry(ds, { marks, full, parts = [], day, now = Date.now() }) {
  const own = ds.questions.map((q, i) => { const a = ds.answers[i], sec = int(ds.qTimes?.[i], 0, 36000, 0); return { i, sec, topic: text(q.topicTitle || q.topic || 'General', 60), state: !Number.isInteger(a) ? -1 : a === q.ans ? 1 : 0 }; });
  const wrong = own.filter(x => x.state === 0), right = own.filter(x => x.state === 1).length, topics = new Map();
  for (const x of own) { const t = topics.get(x.topic) || [x.topic, 0, 0, 0]; t[1] += x.state === 1 ? 1 : 0; t[2]++; t[3] += x.sec; topics.set(x.topic, t); }
  const taken = parts.length ? parts.reduce((n, p) => n + p.lost, 0) : wrong.length * (ds.negative || 0);
  return cleanMock({
    id: ds.packId, at: now, day, title: ds.title, exam: ds.examMode === true, n: own.length, right, wrong: wrong.length, marks, full, lost: taken, sec: ds.totalSec, par: ds.parTotal || ds.parSec || 0,
    parts: parts.map(p => [p.name, p.right, p.wrong, p.left, p.marks, p.sec, p.minutes || 0]),
    topics: [...topics.values()].sort((a, b) => a[1] / a[2] - b[1] / b[2] || b[2] - a[2]),
    slow: [...own].sort((a, b) => b.sec - a.sec).slice(0, 5).filter(x => x.sec).map(x => [x.i + 1, x.topic, x.sec, x.state]),
    waste: wrong.reduce((n, x) => n + x.sec, 0), rush: wrong.filter(x => x.sec && x.sec <= RUSH).length
  });
}
/* An answer given this fast was hardly read. */
export const RUSH = 8;
function cleanMock(m) {
  if (!isObj(m) || !/^[a-z0-9-]{2,64}$/.test(m.id || '') || !isDay(m.day)) return null;
  const n = int(m.n, 1, 300, 1), right = int(m.right, 0, n, 0), rows = (list, max, make) => (Array.isArray(list) ? list : []).filter(Array.isArray).slice(0, max).map(make);
  return {
    id: m.id, at: int(m.at, 0, STAMP, 0), day: m.day, title: text(m.title, 90), exam: m.exam === true, n, right, wrong: int(m.wrong, 0, n - right, 0),
    marks: mark(m.marks), full: mark(m.full) || n, lost: Math.max(0, mark(m.lost)), sec: int(m.sec, 0, 360000, 0), par: int(m.par, 0, 360000, 0),
    parts: rows(m.parts, 8, p => [text(p[0], 60), int(p[1], 0, 300), int(p[2], 0, 300), int(p[3], 0, 300), mark(p[4]), int(p[5], 0, 360000), int(p[6], 0, 600)]),
    topics: rows(m.topics, 14, t => [text(t[0], 60), int(t[1], 0, 300), int(t[2], 1, 300, 1), int(t[3], 0, 360000)]),
    slow: rows(m.slow, 5, s => [int(s[0], 1, 300, 1), text(s[1], 60), int(s[2], 0, 36000), int(s[3], -1, 1)]),
    waste: int(m.waste, 0, 360000, 0), rush: int(m.rush, 0, 300, 0)
  };
}
export function keepMock(state, entry) { if (entry) state.mockLog = [...(state.mockLog || []), entry].slice(-MAX_MOCKS); }
export const mockPct = m => Math.max(0, Math.round(100 * m.marks / Math.max(1, m.full)));

/* ---------- Why an answer went wrong ---------- */
export const REASONS = [['concept', 'Did not know how'], ['calc', 'Calculation slip'], ['time', 'In a hurry'], ['guess', 'Guessed']];
const REASON_IDS = REASONS.map(r => r[0]), MAX_WHY = 400, newest = (map, max) => Object.fromEntries(Object.entries(map).sort((a, b) => b[1].at - a[1].at).slice(0, max));
/* `marks` is what the question cost: its marks, and the penalty in a mock. Choosing the same reason again takes it away. */
export function setReason(state, q, reason, { topic = '', chapterId = '', marks = 1, now = Date.now() } = {}) {
  const key = questionKey(q), all = { ...state.whyWrong };
  if (!REASON_IDS.includes(reason)) return;
  if (all[key]?.r === reason) delete all[key];
  else all[key] = { r: reason, t: text(topic, 60), c: text(chapterId || '', 64), m: Math.max(0, mark(marks)), at: now };
  state.whyWrong = newest(all, MAX_WHY);
}
export const reasonFor = (state, q) => state.whyWrong?.[questionKey(q)]?.r || '';
/* Marks and answers for each reason, the most costly first, with the topics behind each. `since` is a time. */
export function reasonTotals(state, since = 0) {
  const list = Object.values(state.whyWrong || {}).filter(x => x.at >= since);
  return REASONS.map(([id, name]) => {
    const own = list.filter(x => x.r === id), topics = new Map();
    for (const x of own) { const t = topics.get(x.t) || { topic: x.t, chapterId: x.c, count: 0 }; t.count++; topics.set(x.t, t); }
    return { id, name, count: own.length, marks: mark(own.reduce((n, x) => n + x.m, 0)), topics: [...topics.values()].filter(t => t.topic).sort((a, b) => b.count - a.count).slice(0, 4) };
  }).sort((a, b) => b.marks - a.marks || b.count - a.count);
}

/* ---------- Notes on questions ---------- */
const MAX_NOTES = 300;
export const NOTE_LENGTH = 600;
export function setNote(state, q, note, { topic = '', now = Date.now() } = {}) {
  const key = questionKey(q), all = { ...state.qNotes };
  if (note.trim()) all[key] = { t: note.slice(0, NOTE_LENGTH), q: text(q.q, 600), a: text(String(q.choices?.[q.ans] ?? ''), 200), topic: text(topic, 80), at: now };
  else delete all[key];
  state.qNotes = newest(all, MAX_NOTES);
}
export const noteFor = (state, q) => state.qNotes?.[questionKey(q)]?.t || '';
export const listNotes = state => Object.entries(state.qNotes || {}).map(([key, n]) => ({ key, ...n })).sort((a, b) => b.at - a.at);

/* ---------- Reports about a question ---------- */
const MAX_REPORTS = 50;
export const REPORT_KINDS = [['answer', 'The answer is wrong'], ['unclear', 'The question is not clear'], ['language', 'A spelling or Hindi mistake'], ['other', 'Something else']];
export function addReport(state, q, kind, note = '', now = Date.now()) {
  const made = cleanReport({ at: now, kind, note, q: q.q, options: (q.choices || []).join(' | '), answer: String(q.choices?.[q.ans] ?? ''), id: q.id || q.from || questionKey(q) });
  if (made) state.reports = [...(state.reports || []), made].slice(-MAX_REPORTS);
  return made;
}
const cleanReport = r => isObj(r) && typeof r.q === 'string' && r.q ? { at: int(r.at, 0, STAMP, 0), kind: REPORT_KINDS.some(k => k[0] === r.kind) ? r.kind : 'other', note: text(r.note, 500), q: text(r.q, 900), options: text(r.options, 900), answer: text(r.answer, 200), id: text(r.id, 120) } : null;
export const reportText = r => ['Question: ' + r.q, 'Options: ' + r.options, 'Marked answer: ' + r.answer, 'Problem: ' + REPORT_KINDS.find(k => k[0] === r.kind)[1], r.note && 'Note: ' + r.note, 'Id: ' + r.id].filter(Boolean).join('\n');

/* ---------- Cleaning and merging ---------- */
const mapOf = (raw, max, make) => newest(Object.fromEntries(Object.entries(isObj(raw) ? raw : {}).map(([k, v]) => [k.slice(0, 120), isObj(v) ? make(v) : null]).filter(([, v]) => v)), max);
const SPEED_MODE = /^[a-z]{3,12}$/, WORD_ID = /^[a-z]{1,2}:.{1,90}$/;
const cleanSpeed = raw => ({
  best: Object.fromEntries(Object.entries(isObj(raw?.best) ? raw.best : {}).filter(([k]) => SPEED_MODE.test(k)).slice(0, 20).map(([k, v]) => [k, int(v, 0, 300, 0)])),
  runs: int(raw?.runs, 0, 1000000, 0),
  miss: Object.fromEntries(Object.entries(isObj(raw?.miss) ? raw.miss : {}).filter(([k, v]) => k.length < 24 && Number(v) > 0).slice(-120).map(([k, v]) => [k, int(v, 1, 9, 1)]))
});
/* A word is [box, day it is due]. Box 0 is new or missed, and the last box is known. */
const cleanWords = raw => ({
  c: Object.fromEntries(Object.entries(isObj(raw?.c) ? raw.c : {}).filter(([k, v]) => WORD_ID.test(k) && Array.isArray(v) && isDay(v[1])).slice(0, 1500).map(([k, v]) => [k, [int(v[0], 0, 5, 0), v[1]]])),
  day: isDay(raw?.day) ? raw.day : '', fresh: int(raw?.fresh, 0, 500, 0)
});
const cleanNews = raw => ({ best: Object.fromEntries(Object.entries(isObj(raw?.best) ? raw.best : {}).filter(([k, v]) => /^(\d{4}-\d{2}|all)$/.test(k) && Array.isArray(v)).slice(-36).map(([k, v]) => { const of = int(v[1], 1, 50, 10); return [k, [int(v[0], 0, of, 0), of]]; })) });

export function cleanLogs(raw) {
  return {
    mockLog: (Array.isArray(raw?.mockLog) ? raw.mockLog : []).map(cleanMock).filter(Boolean).slice(-MAX_MOCKS),
    whyWrong: mapOf(raw?.whyWrong, MAX_WHY, v => REASON_IDS.includes(v.r) ? { r: v.r, t: text(v.t, 60), c: text(v.c, 64), m: Math.max(0, mark(v.m)), at: int(v.at, 0, STAMP, 0) } : null),
    qNotes: mapOf(raw?.qNotes, MAX_NOTES, v => text(v.t, NOTE_LENGTH).trim() ? { t: text(v.t, NOTE_LENGTH), q: text(v.q, 600), a: text(v.a, 200), topic: text(v.topic, 80), at: int(v.at, 0, STAMP, 0) } : null),
    reports: (Array.isArray(raw?.reports) ? raw.reports : []).map(cleanReport).filter(Boolean).slice(-MAX_REPORTS),
    speed: cleanSpeed(raw?.speed), words: cleanWords(raw?.words), news: cleanNews(raw?.news)
  };
}
/* Two copies of one learner. Records are kept from both; where both have one, the newer or the better stays.
   A note or a reason taken away on one of them can return: that is better than losing one. */
export function mergeLogs(older, newer) {
  const a = cleanLogs(older), b = cleanLogs(newer), list = (x, y, key) => [...new Map([...x, ...y].map(v => [key(v), v])).values()].sort((p, q) => p.at - q.at);
  const top = (x, y) => Object.fromEntries([...new Set([...Object.keys(x), ...Object.keys(y)])].map(k => [k, Math.max(x[k] || 0, y[k] || 0)])), later = (x, y) => { const out = { ...x }; for (const [k, v] of Object.entries(y)) if (!out[k] || v.at >= out[k].at) out[k] = v; return out; };
  const c = { ...a.words.c };
  for (const [k, v] of Object.entries(b.words.c)) if (!c[k] || v[1] >= c[k][1]) c[k] = v;
  const best = { ...a.news.best };
  for (const [k, v] of Object.entries(b.news.best)) if (!best[k] || v[0] / v[1] >= best[k][0] / best[k][1]) best[k] = v;
  return cleanLogs({
    mockLog: list(a.mockLog, b.mockLog, m => m.id + m.at), whyWrong: later(a.whyWrong, b.whyWrong), qNotes: later(a.qNotes, b.qNotes), reports: list(a.reports, b.reports, r => r.at + r.q),
    speed: { best: top(a.speed.best, b.speed.best), runs: Math.max(a.speed.runs, b.speed.runs), miss: b.speed.miss },
    words: { c, day: b.words.day, fresh: b.words.fresh }, news: { best }
  });
}
