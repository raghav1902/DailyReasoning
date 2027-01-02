// The brain puzzle levels: 12 sections of 500, in five stages from easy to hard.
// The first stage of a section is stored in campaign.json. The rest are built on the phone from a seed when they are
// opened, so they add nothing to the download. puzzle-picks.js says which seed to use, so no puzzle appears twice.
import {fresh, hash, levelPlan, mechanics} from './engine.js';
import {PICKS} from './puzzle-picks.js';

export const PUZZLE_SECTION = 500;
export const PUZZLE_STAGES = ['Start', 'Build', 'Sharpen', 'Expert', 'Master'];
export const STORED_STAGE = 100;
export const PUZZLE_TOTAL = mechanics.length * PUZZLE_SECTION;

/* Types with too few different puzzles to fill more than the first stage. */
const SMALL_TYPES = {1: [3]};
/* After this share of a stage the puzzles go from medium to hard. The last stage is hard all the way. */
const HARD_FROM = [0, 60, 35, 15, 0];
/* From this stage on, logic orders are the six-tile kind with one answer. */
const EXPERT_STAGE = 3;

function shuffled(list, seed) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) { const j = hash(seed + '/' + i) % (i + 1); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
/* Every type comes up once before any comes up again, and never twice in a row. */
function typeAt(world, n, types) {
  const round = Math.floor(n / types.length), order = r => shuffled(types, 'bag/' + world + '/' + r), now = order(round);
  if (types.length > 1 && round && order(round - 1).at(-1) === now[0]) now.push(now.shift());
  return now[n % types.length];
}

/** What kind of puzzle a level holds. `types` are the puzzle types this learner gets in that section. */
export function puzzlePlan(id, types) {
  const world = Math.floor((id - 1) / PUZZLE_SECTION), local = (id - 1) % PUZZLE_SECTION;
  const wide = types.filter(t => !SMALL_TYPES[world]?.includes(t)), large = wide.length ? wide : types;
  if (local < STORED_STAGE) {
    const stored = world * STORED_STAGE + local + 1, plan = levelPlan(stored), swapped = !types.includes(plan.mechanic);
    return {...plan, mechanic: swapped ? large[plan.mechanic % large.length] : plan.mechanic, stored, swapped};
  }
  const stage = Math.floor(local / STORED_STAGE);
  return {world, mechanic: typeAt(world, local - STORED_STAGE, large), difficulty: local % STORED_STAGE < HARD_FROM[stage] ? 2 : 3, stored: 0, expert: stage >= EXPERT_STAGE};
}

/* The same puzzle comes up in both lists when the type is the same, so a seed only needs the level, the type and the try. */
export const puzzleSeed = (id, plan, attempt) => plan.stored ? 'prep/' + plan.stored + '/' + attempt : 'more-v1/' + id + '/' + plan.mechanic + '/' + attempt;
const pickKey = (id, plan) => id + '.' + plan.mechanic;

/** One level with its puzzle. `retry` above 0 gives a new puzzle of the same kind, for a level that is played again. */
export function puzzleLevel(id, types, stored, retry = 0) {
  if (!Number.isInteger(id) || id < 1 || id > PUZZLE_TOTAL) return null;
  const plan = puzzlePlan(id, types), {world, mechanic, difficulty} = plan, entry = {id, world, mechanic, difficulty};
  const build = seed => fresh(world, mechanic, difficulty, seed, stored, {allowExpert: !!plan.expert});
  if (retry) { try { return {...entry, retry, puzzle: build('retry/' + id + '/' + mechanic + '/' + retry)}; } catch {} }
  if (plan.stored && !plan.swapped) return stored[plan.stored - 1] ? {...entry, puzzle: stored[plan.stored - 1].puzzle} : null;
  return {...entry, puzzle: build(puzzleSeed(id, plan, PICKS[pickKey(id, plan)] || 0))};
}

/* ---------- Saved stars ---------- */
/* A level keeps its section and its place in it when sections change size. */
export const moveId = (id, from, to) => Math.floor((id - 1) / from) * to + (id - 1) % from + 1;
export const moveIds = (map, from, to) => Object.fromEntries(Object.entries(map || {}).map(([id, v]) => [moveId(id, from, to), v]));

/** Sections grew from 100 levels to 500. Moves the stars of an older save along with their puzzles. Changes `state` once. */
export function growPuzzles(state) {
  const open = !state.book || state.book === 'puzzles';
  // A save from before books has one list for everything. syncBook decides whose stars those are first.
  if (state.puzzleSize === PUZZLE_SECTION || (!state.book && Object.keys(state.stars || {}).length)) return state;
  const kept = open ? state : state.books?.puzzles;
  if (kept) {
    const moved = {stars: moveIds(kept.stars, STORED_STAGE, PUZZLE_SECTION), clean: moveIds(kept.clean, STORED_STAGE, PUZZLE_SECTION), last: moveId(kept.last || 1, STORED_STAGE, PUZZLE_SECTION)};
    if (open) Object.assign(state, moved); else state.books = {...state.books, puzzles: moved};
  }
  state.puzzleSize = PUZZLE_SECTION;
  return state;
}
