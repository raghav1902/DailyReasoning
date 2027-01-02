// Builds every brain puzzle level, checks that each can be solved and that none appears twice.
// --write also stores the first stage (campaign.json), the seeds of the rest (puzzle-picks.js) and the report.
// Each audience is checked on its own core: learners under 18 get every puzzle type, adults skip the ones made for children.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {Worker, isMainThread, parentPort, workerData} from 'node:worker_threads';
import {fresh, levelPlan, engine, mechanics} from './dist/engine.js';
import {PUZZLE_SECTION, PUZZLE_TOTAL, STORED_STAGE, puzzleLevel, puzzlePlan, puzzleSeed} from './dist/puzzle-levels.js';
import {allowedMechanicIndices} from './dist/world-data.js';
import {worlds} from './dist/ui.js';

const fingerprint = p => JSON.stringify([p.kind, p.columns, p.tiles, p.objective, p.answer, p.gridRule]);
const AUDIENCES = {everyone: {player: {age: 12}}, adults: {player: {age: 24}}};

/* The stored stage never changes, so stars stay with their puzzles. */
function storedStage() {
  const seen = new Set(), out = [];
  for (let n = 1; n <= mechanics.length * STORED_STAGE; n++) {
    const {world, mechanic, difficulty} = levelPlan(n);
    let puzzle = null;
    for (let attempt = 0; attempt < 100 && !puzzle; attempt++) {
      const next = fresh(world, mechanic, difficulty, 'mindfinity-v1/' + n + '/' + attempt);
      if (!seen.has(fingerprint(next))) puzzle = next;
    }
    assert(puzzle, 'Unique puzzle generation exhausted at ' + n);
    seen.add(fingerprint(puzzle)); out.push({id: n, world, mechanic, difficulty, puzzle});
  }
  return out;
}

const typesFor = name => mechanics.map((_, w) => allowedMechanicIndices(w, AUDIENCES[name]));

/* One seed for each level and puzzle type, so that nothing repeats whoever is playing. */
function choosePicks(stored) {
  const seen = new Set(stored.map(l => fingerprint(l.puzzle))), picks = {}, done = new Set();
  for (const types of Object.keys(AUDIENCES).map(typesFor)) for (let id = 1; id <= PUZZLE_TOTAL; id++) {
    const world = Math.floor((id - 1) / PUZZLE_SECTION), plan = puzzlePlan(id, types[world]), key = id + '.' + plan.mechanic;
    if ((plan.stored && !plan.swapped) || done.has(key)) continue;
    let attempt = 0, print = '';
    do {
      assert(attempt < 200, 'No new puzzle for level ' + key);
      print = fingerprint(fresh(world, plan.mechanic, plan.difficulty, puzzleSeed(id, plan, attempt++), stored, {allowExpert: !!plan.expert}));
    } while (seen.has(print));
    seen.add(print); done.add(key);
    if (attempt > 1) picks[key] = attempt - 1;
  }
  return picks;
}

/* A lineup is checked from its printed clues alone: of all 720 orders, only the answer may fit every one. */
const CLUES = [
  [/^(\w+) sits beside (\w+)\.$/, (a, b) => Math.abs(a - b) === 1],
  [/^(\w+) comes before (\w+)\.$/, (a, b) => a < b],
  [/^Exactly one tile sits between (\w+) and (\w+)\.$/, (a, b) => Math.abs(a - b) === 2],
  [/^(\w+) sits two places after (\w+)\.$/, (a, b) => a - b === 2]
];
const ORDERS = (function orders(list) { return list.length < 2 ? [list] : list.flatMap((x, i) => orders(list.filter((_, j) => j !== i)).map(r => [x, ...r])); })([0, 1, 2, 3, 4, 5]);
function onlyOrder(p) {
  const tests = p.clues.map(text => {
    const [form, holds] = CLUES.find(([re]) => re.test(text)) || assert.fail('Unknown clue: ' + text), [, a, b] = text.match(form), i = p.tiles.indexOf(a), j = p.tiles.indexOf(b);
    return order => holds(order.indexOf(i), order.indexOf(j));
  });
  const fits = ORDERS.filter(o => tests.every(t => t(o)));
  return fits.length === 1 && String(fits[0]) === String(p.answer);
}

/* Every level as this audience will see it. */
function check(name, stored) {
  const seen = new Set(), types = typesFor(name), difficulty = {}, categories = {}, used = new Set();
  let slowest = 0;
  for (let id = 1; id <= PUZZLE_TOTAL; id++) {
    const t = performance.now(), level = puzzleLevel(id, types[Math.floor((id - 1) / PUZZLE_SECTION)], stored);
    slowest = Math.max(slowest, performance.now() - t);
    const print = fingerprint(level.puzzle);
    assert(!seen.has(print), name + ': level ' + id + ' repeats a puzzle');
    assert(level.puzzle.rule === 'lineup' ? onlyOrder(level.puzzle) : engine(level.world).validate(level.puzzle), name + ': invalid solution at ' + id);
    seen.add(print); used.add(level.world + '/' + level.mechanic);
    difficulty[level.difficulty] = (difficulty[level.difficulty] || 0) + 1; categories[worlds[level.world]] = (categories[worlds[level.world]] || 0) + 1;
  }
  assert.equal(used.size, types.flat().length, name + ': a puzzle type is never used');
  return {slowest: Math.round(slowest), report: {levels: seen.size, types: used.size, difficulty, categories}};
}

if (!isMainThread) parentPort.postMessage(check(workerData.name, workerData.stored));
else {
  const stored = storedStage();
  if (process.argv.includes('--write')) {
    fs.writeFileSync(new URL('./dist/campaign.json', import.meta.url), JSON.stringify(stored));
    fs.writeFileSync(new URL('./dist/puzzle-picks.js', import.meta.url), '// Written by `npm run generate`. For a level and puzzle type: which seed gives a puzzle that no other level has. Levels not listed use seed 0.\nexport const PICKS = ' + JSON.stringify(choosePicks(stored)) + ';\n');
  } else assert.deepEqual(JSON.parse(fs.readFileSync(new URL('./dist/campaign.json', import.meta.url), 'utf8')), stored, 'campaign.json no longer matches the generator');
  // The workers start after the files are written, so they read the new seeds.
  const parts = await Promise.all(Object.keys(AUDIENCES).map(name => new Promise((done, fail) => new Worker(new URL(import.meta.url), {workerData: {name, stored}}).once('message', m => done([name, m])).once('error', fail))));
  const report = {total: PUZZLE_TOTAL, perSection: PUZZLE_SECTION, stored: stored.length, duplicates: 0, unsolvable: 0, audiences: Object.fromEntries(parts.map(([name, m]) => [name, m.report]))};
  const file = new URL('./validation-report.json', import.meta.url);
  if (process.argv.includes('--write')) fs.writeFileSync(file, JSON.stringify(report, null, 2));
  else assert.deepEqual(JSON.parse(fs.readFileSync(file, 'utf8')), report, 'validation-report.json is out of date');
  console.log(JSON.stringify(report, null, 2));
  console.log('Slowest level to build: ' + Math.max(...parts.map(([, m]) => m.slowest)) + ' ms.');
}
