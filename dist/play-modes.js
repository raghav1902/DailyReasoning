import {hash} from './engine.js';

/* ---------- Daily: one kind of puzzle per weekday, harder towards the weekend ---------- */

/* `kind` is the number dailyPuzzle() takes. It is part of shared links, so never renumber it. */
export const DAILY_WEEK = [
  { kind: 6, world: 2, level: 3, title: 'Skyline 5×5', icon: 'castle', sub: 'Work out 25 towers from the views at the edges.' },
  { kind: 3, world: 0, level: 1, title: 'Cross Sums', icon: 'plus', sub: 'Fill the grid so every row and column adds up.' },
  { kind: 1, world: 3, level: 2, title: 'Lineup', icon: 'users', sub: 'Six tiles, a few clues and only one possible order.' },
  { kind: 4, world: 2, level: 2, title: 'Skyline', icon: 'castle', sub: 'Place the towers so every edge view is right.' },
  { kind: 2, world: 0, level: 3, title: 'Product Grid', icon: 'grid', sub: 'Rows add up, columns multiply.' },
  { kind: 5, world: 0, level: 3, title: 'Equation Grid', icon: 'puzzle', sub: 'Six equations share nine digits.' },
  { kind: 0, world: 0, level: 3, title: 'Expert Cross Sums', icon: 'plus', sub: 'Fewer digits printed, the same totals to reach.' }
];
/* ---------- Shared puzzles: one short code per puzzle, read back by parseShareCode ---------- */

const whole = (text, min, max) => /^\d{1,10}$/.test(text) && Number(text) >= min && Number(text) <= max ? Number(text) : null;

/** What a share code points at, or null when it is not one of ours. */
export function parseShareCode(code) {
  const parts = String(code ?? '').split('-'), seed = whole(parts.at(-1), 0, 4294967295);
  if (seed === null) return null;
  const at = (i, min, max) => whole(parts[i] ?? '', min, max);
  if (parts[0] === 'lvl') return parts.length === 2 && at(1, 1, 1200) !== null ? { kind: 'level', id: seed } : null;
  if (parts[0] === 'exp') return parts.length === 2 ? { kind: 'expert', seed } : null;
  if (parts[0] === 'daily') return parts.length === 3 && at(1, 0, 6) !== null ? { kind: 'daily', type: at(1, 0, 6), seed } : null;
  if (parts[0] === 'endless') return parts.length === 3 && at(1, 1, 8) !== null ? { kind: 'endless', type: at(1, 1, 8), seed } : null;
  if (parts[0] === 'workout') return parts.length === 4 && at(1, 0, 2) !== null && at(2, 1, 3) !== null ? { kind: 'workout', step: at(1, 0, 2), difficulty: at(2, 1, 3), seed } : null;
  if (parts.length !== 4) return null;
  const world = at(0, 0, 11), mechanic = at(1, 0, 99), difficulty = at(2, 1, 3);
  return world === null || mechanic === null || difficulty === null ? null : { kind: 'puzzle', world, mechanic, difficulty, seed };
}

/**
 * The code for a game. It depends on the puzzle, not on how it was opened, so a puzzle
 * that arrived through a link can be shared on. Empty when the puzzle cannot be rebuilt.
 */
export function shareCode(g) {
  if (!g) return '';
  const mechanic = String(g.mechanic ?? ''), [type, n] = mechanic.split('-');
  const code = g.id ? 'lvl-' + g.id
    : mechanic === 'expert' ? 'exp-' + g.seed
    : type === 'daily' ? 'daily-' + n + '-' + g.seed
    : type === 'workout' ? 'workout-' + n + '-' + (g.difficulty || 2) + '-' + g.seed
    : type === 'endless' ? 'endless-' + (Number(n) + 1) + '-' + g.seed
    : [g.world, g.mechanic, g.difficulty, g.seed].join('-');
  return parseShareCode(code) ? code : '';
}

export const LEVEL_NAMES = ['', 'Easy', 'Medium', 'Hard'];

const pad = n => String(n).padStart(2, '0');
const noon = date => new Date(date + 'T12:00:00Z');

export function dailyFor(date) {
  const plan = DAILY_WEEK[noon(date).getUTCDay()];
  return { ...plan, date, w: plan.world, k: 'daily-' + plan.kind, d: plan.level, dailyKind: plan.kind };
}

export const shiftDay = (date, days) => new Date(noon(date).getTime() + days * 86400000).toISOString().slice(0, 10);

/** Days solved on the day itself. Catching up later fills the calendar but not the streak. */
export const onTimeDays = (days = {}) => Object.fromEntries(Object.entries(days).filter(([, v]) => v && !v.late));

/* How many months back the calendar goes. */
export const CALENDAR_MONTHS = 3;

/** One calendar month, Monday first. `back` is how many months before today's. */
export function calendarMonth(today, back = 0, days = {}) {
  const [y, m] = today.split('-').map(Number), first = new Date(Date.UTC(y, m - 1 - back, 1, 12));
  const prefix = first.getUTCFullYear() + '-' + pad(first.getUTCMonth() + 1) + '-';
  const length = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0, 12)).getUTCDate();
  const cells = Array.from({ length }, (_, i) => {
    const date = prefix + pad(i + 1);
    return { date, day: i + 1, record: days[date] || null, today: date === today, future: date > today };
  });
  return {
    title: first.toLocaleDateString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
    lead: (first.getUTCDay() + 6) % 7, cells,
    solved: cells.filter(c => c.record).length, open: cells.filter(c => !c.future).length
  };
}

/** "9 h 12 min" until the next local midnight. */
export function untilMidnight(now = new Date()) {
  const min = Math.max(1, Math.ceil((new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now) / 60000));
  return min < 60 ? min + ' min' : Math.floor(min / 60) + ' h' + (min % 60 ? ' ' + min % 60 + ' min' : '');
}

/* ---------- Endless: a saved run that follows how you play ---------- */

export const LOGIC_EVERY = 3;
export const isLogicRound = round => round % LOGIC_EVERY === 0;
export const ROUND_SECONDS = 180;
const STEP = 3; // clean rounds in a row that raise the level by one
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function newRun({ world = -1, difficulty = 1, timed = false, steady = false }, seed) {
  return { round: 1, score: 0, clean: 0, heat: 0, world, difficulty: clamp(difficulty, 1, 3), timed: !!timed, steady: !!steady, seed: seed >>> 0, recent: [], errors: 0, elapsed: 0 };
}

/** Difficulty of the current round: the chosen start, moved by recent results unless the run is steady. */
export const runLevel = run => run.steady ? run.difficulty : clamp(run.difficulty + Math.floor(run.heat / STEP), 1, 3);

/** Clean rounds still needed for the next level, or 0 when the level cannot rise. */
export const cleanToNext = run => run.steady || runLevel(run) === 3 ? 0 : STEP - ((run.heat % STEP) + STEP) % STEP;

/* Kinds for endlessSpecial(), by level. They rotate, so the same grid does not come twice in a row. */
const LOGIC_KINDS = { 1: [8, 4, 5], 2: [2, 5, 6, 4], 3: [3, 7, 6, 1, 2] };

/**
 * Chooses what the current round is. It avoids the last four topics and any type seen
 * recently, and one round in four goes to the learner's weakest skill.
 */
export function pickRound(run, { types, weakWorlds = [] }) {
  const level = runLevel(run);
  if (isLogicRound(run.round)) {
    const list = LOGIC_KINDS[level];
    return { logic: list[(run.round / LOGIC_EVERY - 1) % list.length], level };
  }
  const roll = salt => hash(run.seed + '/' + salt);
  const lately = run.recent.slice(-4).map(key => Number(key.split(':')[0]));
  let world = run.world;
  if (world < 0) {
    const free = types.map((_, i) => i).filter(i => types[i].length && !lately.includes(i)), weak = weakWorlds.filter(i => free.includes(i));
    const pool = weak.length && roll('weak') % 4 === 0 ? weak : free;
    world = pool[roll('world') % pool.length];
  }
  const fresh = types[world].filter(k => !run.recent.includes(world + ':' + k)), pool = fresh.length ? fresh : types[world];
  return { world, mechanic: pool[roll('type') % pool.length], level };
}

/** Scores a solved round and moves the run on. Returns the parts of the score for the result screen. */
export function clearRound(run, { stars, sec, key, seed }) {
  const level = runLevel(run), clean = stars === 3, logic = isLogicRound(run.round);
  const parts = [['Round cleared', 100 * level]];
  if (logic) parts.push(['Logic round', 100]);
  if (clean) parts.push(['No mistakes or hints', 50]);
  if (clean && run.clean) parts.push([run.clean + 1 + ' clean in a row', 10 * Math.min(5, run.clean)]);
  if (run.timed && sec < ROUND_SECONDS) parts.push(['Time left', Math.floor((ROUND_SECONDS - sec) / 3)]);
  const points = parts.reduce((sum, [, n]) => sum + n, 0), round = run.round;
  run.score += points;
  run.clean = clean ? run.clean + 1 : 0;
  run.heat = clamp(run.heat + (clean ? 1 : stars === 2 ? 0 : -1), -STEP, (3 - run.difficulty) * STEP + STEP - 1);
  moveOn(run, seed);
  run.round++;
  if (key) run.recent = [...run.recent, key].slice(-8);
  return { round, points, parts, level, nextLevel: runLevel(run), score: run.score };
}

/** Out of tries in a relaxed run: same round, new puzzle, easier if this keeps happening. */
export function missRound(run, seed) {
  const level = runLevel(run);
  run.clean = 0;
  run.heat = Math.max(-STEP, run.heat - 2);
  moveOn(run, seed);
  return { level, nextLevel: runLevel(run) };
}

function moveOn(run, seed) {
  run.seed = seed >>> 0;
  run.errors = 0;
  run.elapsed = 0;
}

export const bestKey = timed => timed ? 'timed' : 'relaxed';

/** Keeps the best round and score for each mode. True when either one improved. */
export function keepBest(endless, run) {
  const best = endless.best[bestKey(run.timed)], cleared = run.round - 1, better = cleared > best.round || run.score > best.score;
  best.round = Math.max(best.round, cleared);
  best.score = Math.max(best.score, run.score);
  return better;
}

const num = (v, lo, hi, fallback) => { const n = Number(v); return Number.isFinite(n) ? clamp(Math.floor(n), lo, hi) : fallback; };
const plain = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};

/** Safe copy of saved Endless progress. */
export function sanitizeEndless(raw) {
  const e = plain(raw), best = plain(e.best), r = plain(e.run);
  const record = v => ({ round: num(plain(v).round, 0, 99999, 0), score: num(plain(v).score, 0, 99999999, 0) });
  return {
    best: { relaxed: record(best.relaxed), timed: record(best.timed) },
    run: num(r.round, 0, 99999, 0) < 1 ? null : {
      round: num(r.round, 1, 99999, 1), score: num(r.score, 0, 99999999, 0), clean: num(r.clean, 0, 99999, 0), heat: num(r.heat, -STEP, 3 * STEP - 1, 0),
      world: num(r.world, -1, 11, -1), difficulty: num(r.difficulty, 1, 3, 1), timed: r.timed === true, steady: r.steady === true, seed: num(r.seed, 0, 4294967295, 1),
      recent: Array.isArray(r.recent) ? r.recent.filter(k => /^\d{1,2}:\d{1,2}$/.test(k)).slice(-8) : [],
      errors: num(r.errors, 0, 2, 0), elapsed: num(r.elapsed, 0, ROUND_SECONDS * 1000, 0)
    }
  };
}

/** Joins two copies of one learner's Endless progress: best results from both, run from the newer. */
export function mergeEndless(older, newer) {
  const a = sanitizeEndless(older), b = sanitizeEndless(newer);
  for (const k of ['relaxed', 'timed']) for (const f of ['round', 'score']) b.best[k][f] = Math.max(a.best[k][f], b.best[k][f]);
  return b;
}
