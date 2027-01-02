import {hash} from './engine.js';
import {PUZZLE_SECTION, PUZZLE_TOTAL, STORED_STAGE, moveId} from './puzzle-levels.js';

/* ---------- Daily: 366-day rotating schedule with weekday difficulty rhythm ---------- */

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

/* How many unique daily puzzle slots make up a full year (covers leap years too). */
export const DAILY_YEAR_DAYS = 366;

/* Diverse pool combining all 7 Daily logic specials plus 72 curated mechanics from all 12 worlds. */
export const DAILY_POOL = [
  ...DAILY_WEEK.map(item => ({ ...item, dailyKind: item.kind })),
  // World 0 — Numbers
  { world: 0, mechanic: 0, title: 'Missing Numbers', icon: 'plus', sub: 'Restore the gaps using a constant step.' },
  { world: 0, mechanic: 1, title: 'Number Sequences', icon: 'chart', sub: 'Track the growing gap to extend the sequence.' },
  { world: 0, mechanic: 2, title: 'Target Trail', icon: 'flag', sub: 'Tap numbers in order to hit each running total.' },
  { world: 0, mechanic: 3, title: 'Number Lattice', icon: 'grid', sub: 'Complete every addition row in the lattice.' },
  { world: 0, mechanic: 4, title: 'Number Arrangement', icon: 'stars', sub: 'Pick every number cleanly from smallest to largest.' },
  { world: 0, mechanic: 5, title: 'Arithmetic Logic', icon: 'plus', sub: 'Balance each multiplication row to unlock the total.' },
  { world: 0, mechanic: 6, title: 'Magic Square', icon: 'grid', sub: 'Every row, column and diagonal shares one sum.' },
  // World 1 — Patterns
  { world: 1, mechanic: 0, title: 'Shape Sequence', icon: 'shapes', sub: 'Spot the repeating symbol rhythm to finish the line.' },
  { world: 1, mechanic: 1, title: 'Colour Rhythm', icon: 'stars', sub: 'Extend the alternating colour cycle without breaking it.' },
  { world: 1, mechanic: 2, title: 'Missing Tiles', icon: 'puzzle', sub: 'Match the structure across rows to fill the blank.' },
  { world: 1, mechanic: 4, title: 'Mirror Garden', icon: 'shapes', sub: 'Reflect each symbol across the centre line.' },
  { world: 1, mechanic: 5, title: 'Pattern Matrix', icon: 'grid', sub: 'Follow the row shift to deduce the hidden symbol.' },
  { world: 1, mechanic: 6, title: 'Visual Analogies', icon: 'eye', sub: 'Apply the same transformation rule to the second row.' },
  // World 2 — Grids
  { world: 2, mechanic: 0, title: 'Pocket Sudoku', icon: 'grid', sub: 'A brisk 4×4 Sudoku with one unique answer.' },
  { world: 2, mechanic: 1, title: 'Six-Square Sudoku', icon: 'grid', sub: 'Fill 1–6 across every row, column and box.' },
  { world: 2, mechanic: 2, title: 'Classic Sudoku', icon: 'grid', sub: 'A full 9×9 Sudoku verified for one solution.' },
  { world: 2, mechanic: 3, title: 'Binary Garden', icon: 'grid', sub: 'Balance 0s and 1s with no three in a row.' },
  { world: 2, mechanic: 4, title: 'Latin Square', icon: 'grid', sub: 'Place every digit once per row and column.' },
  { world: 2, mechanic: 5, title: 'Number Placement', icon: 'grid', sub: 'Use line elimination to lock each missing digit.' },
  { world: 2, mechanic: 6, title: 'Arithmetic Cages', icon: 'plus', sub: 'Satisfy both the grid rules and each cage total.' },
  // World 3 — Deduction
  { world: 3, mechanic: 0, title: 'Deduction', icon: 'bulb', sub: 'Eliminate options until only one fact fits.' },
  { world: 3, mechanic: 1, title: 'Object Arrangement', icon: 'users', sub: 'Place every object into its exact clue-bound spot.' },
  { world: 3, mechanic: 2, title: 'Logic Grid', icon: 'grid', sub: 'Pair each item with its unique matching attribute.' },
  { world: 3, mechanic: 3, title: 'Rule Filter', icon: 'sliders', sub: 'Test every rule to isolate the qualifying tile.' },
  { world: 3, mechanic: 4, title: 'Conditional Trail', icon: 'bulb', sub: 'Follow the chain of if–then clues to the end.' },
  { world: 3, mechanic: 5, title: 'Ordering Challenge', icon: 'users', sub: 'Rank every item strictly from first to last.' },
  { world: 3, mechanic: 6, title: 'Constraint Chain', icon: 'link', sub: 'Combine linked clues to uncover the unique order.' },
  // World 4 — Recall
  { world: 4, mechanic: 0, title: 'Matching Pairs', icon: 'tree', sub: 'Flip matching symbol pairs in as few moves as possible.' },
  { world: 4, mechanic: 1, title: 'Sequence Recall', icon: 'tree', sub: 'Watch the flash order carefully, then repeat it.' },
  { world: 4, mechanic: 2, title: 'Grid Memory', icon: 'grid', sub: 'Memorise the lit positions and tap them back.' },
  { world: 4, mechanic: 3, title: 'Position Memory', icon: 'eye', sub: 'Track where each cue appeared before it fades.' },
  { world: 4, mechanic: 4, title: 'Colour Memory', icon: 'stars', sub: 'Replay the colour sequence from memory.' },
  { world: 4, mechanic: 5, title: 'Object Recognition', icon: 'eye', sub: 'Remember each object location and pair them all.' },
  // World 5 — Geometry
  { world: 5, mechanic: 0, title: 'Mirror Studio', icon: 'cube', sub: 'Complete the exact reflection across the axis.' },
  { world: 5, mechanic: 1, title: 'Quarter Turns', icon: 'restart', sub: 'Predict how each shape sits after rotating 90°.' },
  { world: 5, mechanic: 2, title: 'Silhouette Pairs', icon: 'shapes', sub: 'Match each shape neatly with its matching outline.' },
  { world: 5, mechanic: 3, title: 'Mosaic Tiles', icon: 'grid', sub: 'Swap tiles into place to restore the target mosaic.' },
  { world: 5, mechanic: 4, title: 'Compass Rose', icon: 'map', sub: 'Follow the step rule to aim the next direction.' },
  { world: 5, mechanic: 5, title: 'Folded Paper', icon: 'cube', sub: 'Work out the mirrored pattern after unfolding.' },
  { world: 5, mechanic: 6, title: 'Shape Workshop', icon: 'shapes', sub: 'Fit every block cleanly inside the target frame.' },
  { world: 5, mechanic: 7, title: 'Tangram Atelier', icon: 'puzzle', sub: 'Turn and place pieces to fill the silhouette.' },
  // World 6 — Circuits
  { world: 6, mechanic: 0, title: 'Domino Trail', icon: 'link', sub: 'Link domino halves in order so touching ends match.' },
  { world: 6, mechanic: 1, title: 'Circuit Tracing', icon: 'link', sub: 'Connect the circuit from start to finish.' },
  { world: 6, mechanic: 2, title: 'Pipe Workshop', icon: 'link', sub: 'Rotate each pipe to form one unbroken flow.' },
  { world: 6, mechanic: 3, title: 'Waypoint Network', icon: 'map', sub: 'Thread through every required stop in order.' },
  { world: 6, mechanic: 4, title: 'Signal Chain', icon: 'link', sub: 'Link the nodes so the signal passes every gate.' },
  { world: 6, mechanic: 5, title: 'One-Way Links', icon: 'right', sub: 'Reach the target obeying every one-way arrow.' },
  { world: 6, mechanic: 6, title: 'Paired Trails', icon: 'link', sub: 'Join matching letters without crossing paths.' },
  { world: 6, mechanic: 7, title: 'Flow Circuit', icon: 'link', sub: 'Fill the board with clean non-overlapping routes.' },
  { world: 6, mechanic: 8, title: 'Single Stroke', icon: 'pen', sub: 'Draw every edge exactly once in a single path.' },
  // World 7 — Labyrinths
  { world: 7, mechanic: 0, title: 'Garden Maze', icon: 'maze', sub: 'Chart a clear path from start to goal.' },
  { world: 7, mechanic: 1, title: 'Move Budget', icon: 'maze', sub: 'Reach the exit before your steps run out.' },
  { world: 7, mechanic: 2, title: 'Portal Crossing', icon: 'maze', sub: 'Use portals wisely to shortcut the labyrinth.' },
  { world: 7, mechanic: 3, title: 'Key Keeper', icon: 'lock', sub: 'Pick up the key before unlocking the exit.' },
  { world: 7, mechanic: 4, title: 'Ice Passage', icon: 'maze', sub: 'Slide straight until a wall stops your momentum.' },
  { world: 7, mechanic: 5, title: 'Arrow Alley', icon: 'maze', sub: 'Navigate the maze following directional clues.' },
  // World 8 — Sequences
  { world: 8, mechanic: 0, title: 'Sliding Mosaic', icon: 'grid', sub: 'Slide tiles into the gap to restore order.' },
  { world: 8, mechanic: 1, title: 'Number Line', icon: 'sliders', sub: 'Rearrange the numbers into ascending sequence.' },
  { world: 8, mechanic: 2, title: 'Stack Unwind', icon: 'stars', sub: 'Sort every token stack one move at a time.' },
  { world: 8, mechanic: 3, title: 'Colour Shelves', icon: 'grid', sub: 'Group matching symbols cleanly onto their shelves.' },
  { world: 8, mechanic: 4, title: 'Tile Exchange', icon: 'restart', sub: 'Swap pairs of tiles to match the target layout.' },
  { world: 8, mechanic: 5, title: 'Rack Sort', icon: 'sliders', sub: 'Reorder the rack into a tidy matching sequence.' },
  { world: 8, mechanic: 6, title: 'Water Sort', icon: 'stars', sub: 'Pour matching colours together until every tube clears.' },
  { world: 8, mechanic: 7, title: 'Tower Sort', icon: 'castle', sub: 'Group matching tokens neatly by tower.' },
  { world: 8, mechanic: 8, title: 'Block Escape', icon: 'cube', sub: 'Slide blocking pieces aside to free the main block.' },
  // World 9 — Mastermind
  { world: 9, mechanic: 0, title: 'Mirror Cipher', icon: 'crown', sub: 'Reflect and shift each symbol using the key.' },
  { world: 9, mechanic: 1, title: 'Locked Passage', icon: 'lock', sub: 'Unlock gates in order inside the labyrinth.' },
  { world: 9, mechanic: 2, title: 'Alternating Signal', icon: 'crown', sub: 'Read the alternating rule to crack the sequence.' },
  { world: 9, mechanic: 3, title: 'Twisted Mosaic', icon: 'puzzle', sub: 'Untangle the shifted tiles into alignment.' },
  { world: 9, mechanic: 4, title: 'Portal Relay', icon: 'crown', sub: 'Chain portals cleanly to reach the final exit.' },
  { world: 9, mechanic: 5, title: 'Compass Cipher', icon: 'map', sub: 'Decode each directional turn with the cipher key.' },
  // World 10 — Lexicon
  { world: 10, mechanic: 0, title: 'Missing Letter', icon: 'book', sub: 'Use the clue to fill the missing letter.' },
  { world: 10, mechanic: 1, title: 'Word Scramble', icon: 'book', sub: 'Unscramble the letters to spell the matching word.' },
  { world: 10, mechanic: 2, title: 'Opposite Match', icon: 'book', sub: 'Pair each word with its exact opposite.' },
  { world: 10, mechanic: 3, title: 'Synonym Pairs', icon: 'book', sub: 'Match every word with its closest meaning.' },
  { world: 10, mechanic: 4, title: 'Word Chain', icon: 'link', sub: 'Order words so each starts with the last letter.' },
  { world: 10, mechanic: 5, title: 'Alphabet Order', icon: 'book', sub: 'Tap the words cleanly in dictionary order.' },
  // World 11 — Focus
  { world: 11, mechanic: 0, title: 'Odd One Out', icon: 'eye', sub: 'Spot the single item that breaks the group rule.' },
  { world: 11, mechanic: 1, title: 'Clock & Time', icon: 'clock', sub: 'Calculate the exact finish time mentally.' },
  { world: 11, mechanic: 2, title: 'Fraction Match', icon: 'sliders', sub: 'Match each fraction to its simplified form.' },
  { world: 11, mechanic: 3, title: 'Stroop Focus', icon: 'eye', sub: 'Stay sharp and match the exact target rule.' },
  { world: 11, mechanic: 4, title: 'Quick Count', icon: 'eye', sub: 'Count the target items accurately at a glance.' },
  { world: 11, mechanic: 5, title: 'Change Maker', icon: 'award', sub: 'Find the exact change due from each purchase.' }
];

// Weekday difficulty: Mon=1 (Easy), Tue/Wed=2 (Medium), Thu-Sun=3 (Hard).
const WEEKDAY_LEVEL = [3, 1, 2, 2, 3, 3, 3];

// Build a deterministic 366-slot schedule avoiding consecutive same-world entries.
// Classic daily specials keep their natural difficulty on matching weekdays, and all 82 types share the year evenly.
function buildDailyYear() {
  const specials = DAILY_POOL.filter(x => x.dailyKind != null);
  const regular = DAILY_POOL.filter(x => x.dailyKind == null);
  const worldCount = new Map(), itemCount = new Map(), lastUsed = new Map();
  const keys = new Map(DAILY_POOL.map(it => [it, it.dailyKind != null ? 'd' + it.dailyKind : 'w' + it.world + '-' + it.mechanic]));
  const keyOf = it => keys.get(it);
  // Runs on every start of the app, so it looks for the best one in a single pass and does not sort all of them for each day.
  const pickBest = (candidates, prevWorld, dayIdx) => {
    const order = (a, b) => {
      const ka = keyOf(a), kb = keyOf(b);
      const ca = itemCount.get(ka) || 0, cb = itemCount.get(kb) || 0;
      if (ca !== cb) return ca - cb;
      const la = lastUsed.has(ka) ? dayIdx - lastUsed.get(ka) : 999;
      const lb = lastUsed.has(kb) ? dayIdx - lastUsed.get(kb) : 999;
      if (la !== lb) return lb - la;
      const wa = worldCount.get(a.world) || 0, wb = worldCount.get(b.world) || 0;
      if (wa !== wb) return wa - wb;
      return hash('daily-yr/' + dayIdx + '/' + ka) - hash('daily-yr/' + dayIdx + '/' + kb);
    };
    const first = list => list.reduce((best, x) => order(x, best) < 0 ? x : best);
    const elsewhere = candidates.filter(x => x.world !== prevWorld);
    return first(elsewhere.length ? elsewhere : candidates);
  };
  const schedule = [];
  let prevWorld = -1;
  // Anchor day 361 (2026-12-27, Sunday) to Skyline 5×5 (kind 6) so the showcase day stays aligned.
  const anchor = specials.find(s => s.dailyKind === 6);
  for (let idx = 0; idx < DAILY_YEAR_DAYS; idx++) {
    // 2026-01-01 is Thursday (dow=4). Map idx directly to 2026's weekday rhythm for natural difficulty.
    const dow = (4 + idx) % 7;
    const lvl = WEEKDAY_LEVEL[dow];
    let picked;
    if (idx === 360 && anchor) {
      picked = anchor;
    } else {
      const matchingSpecials = specials.filter(s => s.level === lvl && s !== anchor);
      picked = pickBest([...regular, ...matchingSpecials], prevWorld, idx);
    }
    const k = keyOf(picked);
    itemCount.set(k, (itemCount.get(k) || 0) + 1);
    worldCount.set(picked.world, (worldCount.get(picked.world) || 0) + 1);
    lastUsed.set(k, idx);
    prevWorld = picked.world;
    schedule.push(picked);
  }
  return schedule;
}

export const DAILY_YEAR = buildDailyYear();
/* ---------- Shared puzzles: one short code per puzzle, read back by parseShareCode ---------- */

const whole = (text, min, max) => /^\d{1,10}$/.test(text) && Number(text) >= min && Number(text) <= max ? Number(text) : null;

/** What a share code points at, or null when it is not one of ours. */
export function parseShareCode(code) {
  const parts = String(code ?? '').split('-'), seed = whole(parts.at(-1), 0, 4294967295);
  if (seed === null) return null;
  const at = (i, min, max) => whole(parts[i] ?? '', min, max);
  if (parts[0] === 'level') return parts.length === 4 && at(1, 1, PUZZLE_TOTAL) !== null && at(2, 0, 9) !== null && at(3, 0, 1e6) !== null ? { kind: 'level', id: at(1, 1, PUZZLE_TOTAL), mechanic: at(2, 0, 9), retry: seed } : null;
  // Codes from before the sections grew to 500 levels.
  if (parts[0] === 'lvl') return parts.length === 2 && at(1, 1, 12 * STORED_STAGE) !== null ? { kind: 'level', id: moveId(seed, STORED_STAGE, PUZZLE_SECTION) } : null;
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
  // A question level belongs to one exam or class, so its number means nothing to someone else.
  if (!g || g.puzzle?.rule === 'examQuestion') return '';
  const mechanic = String(g.mechanic ?? ''), [type, n] = mechanic.split('-');
  const code = g.id ? 'level-' + g.id + '-' + g.mechanic + '-' + (g.retry || 0)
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
  const d = noon(date);
  const yearStart = Date.UTC(d.getUTCFullYear(), 0, 1, 12);
  const dayNum = Math.floor((d.getTime() - yearStart) / 86400000) + 1;
  const plan = DAILY_YEAR[(dayNum - 1) % DAILY_YEAR_DAYS];
  const level = plan.dailyKind != null ? plan.level : WEEKDAY_LEVEL[d.getUTCDay()];
  const isSpecial = plan.dailyKind != null;
  return {
    ...plan,
    date,
    dayNum,
    totalDays: DAILY_YEAR_DAYS,
    level,
    w: plan.world,
    k: isSpecial ? 'daily-' + plan.dailyKind : plan.mechanic,
    d: level,
    dailyKind: isSpecial ? plan.dailyKind : null
  };
}

export const shiftDay = (date, days) => new Date(noon(date).getTime() + days * 86400000).toISOString().slice(0, 10);

/** Days solved on the day itself. Catching up later fills the calendar but not the streak. */
export const onTimeDays = (days = {}) => Object.fromEntries(Object.entries(days).filter(([, v]) => v && !v.late));

/* How many months back the calendar goes (11 back + current month = 12 months / 1 full year). */
export const CALENDAR_MONTHS = 11;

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
