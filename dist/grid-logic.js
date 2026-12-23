import {hash} from './engine.js';

/*
 * One solver for every number grid with row and column rules: cross sums, product grids,
 * skylines and equation grids. It proves that a board has one answer, says whether plain
 * deduction is enough to reach it, and turns that deduction into hints and explanations.
 */

export const GRID_RULES = ['crossSums', 'productSums', 'skyline', 'equation'];
export const isLogicGrid = p => GRID_RULES.includes(p?.rule);
/* These boards use each of 1 to 9 once across the whole grid. */
export const usesDigitsOnce = p => ['crossSums', 'productSums', 'equation'].includes(p?.rule);

const span = n => Array.from({ length: n }, (_, i) => i);

export function seededShuffle(items, seed, salt) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = hash(seed + '/' + salt + '/' + i) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const apply = (a, op, b) => op === '+' ? a + b : op === '×' ? a * b : a - b;
const visible = heights => {
  let top = 0, seen = 0;
  for (const h of heights) if (h > top) { top = h; seen++; }
  return seen;
};

/** What a tile is for: a digit cell, a total, an edge clue, a printed operator, or empty space. */
export function tileRole(p, i) {
  const w = p.columns, r = Math.floor(i / w), c = i % w;
  if (p.rule === 'crossSums' || p.rule === 'productSums') {
    if (r < 3 && c < 3) return 'cell';
    return r === 3 && c === 3 ? 'blank' : 'target';
  }
  if (p.rule === 'skyline') {
    if (r > 0 && c > 0 && r < w - 1 && c < w - 1) return 'cell';
    return p.tiles[i] ? 'clue' : 'blank';
  }
  if (p.rule === 'equation') {
    if (r < 5 && c < 5 && r % 2 === 0 && c % 2 === 0) return 'cell';
    if ((c === 6 && r < 5 && r % 2 === 0) || (r === 6 && c < 5 && c % 2 === 0)) return 'target';
    return p.tiles[i] ? 'op' : 'blank';
  }
  return 'cell';
}

/** Digit cells plus the rule each row and column has to satisfy. */
export function gridModel(p) {
  const w = p.columns, n = p.rule === 'skyline' ? w - 2 : 3, lines = [];
  const at = (r, c) => p.rule === 'skyline' ? (r + 1) * w + c + 1 : p.rule === 'equation' ? 2 * r * w + 2 * c : r * w + c;
  for (const down of [false, true]) for (const k of span(n)) {
    const cells = span(n).map(j => down ? at(j, k) : at(k, j)), name = (down ? 'column ' : 'row ') + (k + 1);
    if (p.rule === 'skyline') {
      const near = Number(p.tiles[down ? k + 1 : (k + 1) * w]) || 0;
      const far = Number(p.tiles[down ? (w - 1) * w + k + 1 : (k + 1) * w + w - 1]) || 0;
      const sides = down ? ['from the top', 'from the bottom'] : ['from the left', 'from the right'];
      lines.push({
        cells, name, near, far, down,
        need: [near && near + ' ' + sides[0], far && far + ' ' + sides[1]].filter(Boolean).join(' and '),
        ok: v => (!near || visible(v) === near) && (!far || visible([...v].reverse()) === far)
      });
    } else if (p.rule === 'equation') {
      const ops = down ? [p.tiles[w + 2 * k], p.tiles[3 * w + 2 * k]] : [p.tiles[2 * k * w + 1], p.tiles[2 * k * w + 3]];
      const total = Number(p.tiles[down ? 6 * w + 2 * k : 2 * k * w + 6]);
      lines.push({ cells, name, need: 'equals ' + total, ok: v => apply(apply(v[0], ops[0], v[1]), ops[1], v[2]) === total });
    } else {
      const total = Number(String(p.tiles[down ? 3 * w + k : k * w + 3]).replace(/\D/g, ''));
      const times = down && p.rule === 'productSums';
      lines.push({ cells, name, need: (times ? 'multiplies to ' : 'adds to ') + total, ok: v => (times ? v[0] * v[1] * v[2] : v[0] + v[1] + v[2]) === total });
    }
  }
  return { n, lines, cells: span(n * n).map(i => at(Math.floor(i / n), i % n)), digits: span(p.rule === 'skyline' ? n : 9).map(i => i + 1), once: usesDigitsOnce(p) };
}

/** Values on the board now, as {tile index: digit}. */
export function knownCells(p, filled = []) {
  const known = {};
  let hole = 0;
  p.tiles.forEach((v, i) => {
    const value = v === null ? filled[hole++] : v;
    if (value != null && tileRole(p, i) === 'cell') known[i] = Number(value);
  });
  return known;
}

function startSets(model, known) {
  const used = new Set(model.once ? Object.values(known) : []);
  return Object.fromEntries(model.cells.map(i => [i, known[i] ? [known[i]] : model.digits.filter(d => !used.has(d))]));
}

/* Keep only digits that appear in some arrangement of the line that obeys its rule. */
function narrowLine(line, sets) {
  const keep = line.cells.map(() => new Set()), pick = [];
  (function visit(k) {
    if (k === line.cells.length) {
      if (line.ok(pick)) pick.forEach((v, j) => keep[j].add(v));
      return;
    }
    for (const d of sets[line.cells[k]]) if (!pick.includes(d)) { pick.push(d); visit(k + 1); pick.pop(); }
  })(0);
  return keep;
}

/** Repeats the row and column checks until nothing changes. False means the board is impossible. */
function propagate(model, sets) {
  for (let changed = true; changed;) {
    changed = false;
    const set = (i, next) => { if (next.length < sets[i].length) { sets[i] = next; changed = true; } };
    for (const line of model.lines) {
      const keep = narrowLine(line, sets);
      line.cells.forEach((i, j) => set(i, sets[i].filter(d => keep[j].has(d))));
      if (line.cells.some(i => !sets[i].length)) return false;
    }
    if (model.once) {
      for (const i of model.cells) if (sets[i].length === 1) for (const o of model.cells) if (o !== i) set(o, sets[o].filter(d => d !== sets[i][0]));
      for (const d of model.digits) {
        const homes = model.cells.filter(i => sets[i].includes(d));
        if (!homes.length) return false;
        if (homes.length === 1) set(homes[0], [d]);
      }
    }
    if (model.cells.some(i => !sets[i].length)) return false;
  }
  return true;
}

/** Number of answers, counted up to two. */
export function countGridSolutions(p) {
  const model = gridModel(p);
  let found = 0;
  (function visit(sets) {
    if (!propagate(model, sets)) return;
    const open = model.cells.filter(i => sets[i].length > 1).sort((a, b) => sets[a].length - sets[b].length)[0];
    if (open === undefined) { found++; return; }
    for (const d of sets[open]) {
      visit({ ...sets, [open]: [d] });
      if (found > 1) return;
    }
  })(startSets(model, knownCells(p)));
  return found;
}

/** True when row and column checks alone finish the board, with no trial and error. */
export function solvableByLogic(p) {
  const model = gridModel(p), sets = startSets(model, knownCells(p));
  return propagate(model, sets) && model.cells.every(i => sets[i].length === 1);
}

/* Digits a square can still take, looking only at its own row and column. */
function directChoices(model, sets, i) {
  let out = sets[i];
  for (const line of model.lines.filter(l => l.cells.includes(i))) {
    const keep = narrowLine(line, sets)[line.cells.indexOf(i)];
    out = out.filter(d => keep.has(d));
  }
  return out;
}

const either = list => list.length < 2 ? String(list[0]) : list.slice(0, -1).join(', ') + ' or ' + list.at(-1);
const place = (model, i) => {
  const k = model.cells.indexOf(i);
  return 'row ' + (Math.floor(k / model.n) + 1) + ', column ' + (k % model.n + 1);
};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const linesOf = (model, i) => model.lines.filter(l => l.cells.includes(i));

/** First hint: what this square's row and column still ask for. */
export function gridClue(p, i) {
  const model = gridModel(p), lines = linesOf(model, i);
  if (p.rule === 'equation') return lines.map(l => cap(l.name) + ' ' + l.need).join('. ') + '. Work out what the other two squares must make.';
  const notes = lines.map(l => {
    const side = [[l.near, l.down ? 'top' : 'left'], [l.far, l.down ? 'bottom' : 'right']].find(([v]) => v === 1 || v === model.n);
    if (side) return cap(l.name) + ' shows ' + side[0] + ' from the ' + side[1] + ', so ' + (side[0] === 1 ? 'the ' + model.n + ' stands at that end.' : 'heights climb from 1 to ' + model.n + '.');
    return l.need ? cap(l.name) + ' shows ' + l.need + '.' : '';
  }).filter(Boolean);
  return notes.join(' ') || 'No edge clue touches this square. Use the heights already placed in its row and column.';
}

/** Second hint: the digits that still fit, without giving the answer away unless only one is left. */
export function gridChoicesHint(p, filled, i) {
  const model = gridModel(p), sets = startSets(model, knownCells(p, filled)), list = directChoices(model, sets, i);
  return list.length === 1 ? 'Only ' + list[0] + ' fits both the row and the column here.' : 'The row and column leave ' + either(list) + ' for this square.';
}

/** The solution as a list of steps, easiest square first. */
export function explainGrid(p, limit = 9) {
  const model = gridModel(p), known = knownCells(p), steps = [];
  const total = model.cells.filter(i => !known[i]).length;
  let hole = 0;
  const answer = {};
  p.tiles.forEach((v, i) => { if (v === null) answer[i] = Number(p.answer[hole++]); });
  while (steps.length < Math.min(limit, total)) {
    const sets = startSets(model, known), open = model.cells.filter(i => !known[i]);
    const ranked = open.map(i => ({ i, list: directChoices(model, sets, i) })).sort((a, b) => a.list.length - b.list.length);
    let i = ranked[0].i, why;
    const needs = linesOf(model, i).filter(l => l.need).map(l => l.name + (p.rule === 'skyline' ? ' shows ' : ' ') + l.need).join(' and ');
    if (ranked[0].list.length === 1) why = needs ? needs : 'every other height is used in its row or column';
    else {
      const all = { ...sets };
      propagate(model, all);
      const forced = open.find(o => all[o].length === 1);
      if (forced !== undefined) { i = forced; why = 'comparing the open squares rules out everything else'; }
      else why = 'trying ' + either(ranked[0].list) + ' in turn leaves one that works';
    }
    known[i] = answer[i];
    steps.push(cap(place(model, i)) + ' is ' + answer[i] + ' because ' + why + '.');
  }
  if (steps.length < total) steps.push('The remaining squares follow from the same checks.');
  return steps.join('\n');
}

/* Blank as many squares as the rules allow while the answer stays unique. */
function carve(build, solution, seed, { logicOnly = false, extra = 0 } = {}) {
  const givens = solution.slice(), order = seededShuffle(span(solution.length), seed, 'carve');
  const good = p => countGridSolutions(p) === 1 && (!logicOnly || solvableByLogic(p));
  for (const i of order) {
    givens[i] = null;
    if (!good(build(givens))) givens[i] = solution[i];
  }
  for (const i of order.filter(k => givens[k] === null).slice(0, extra)) givens[i] = solution[i];
  return givens;
}

function finish(p, answer) {
  const out = { ...p, answer: answer.map(String), kind: 'fill' };
  out.explanation = explainGrid(out);
  return out;
}

const digits19 = () => span(9).map(i => String(i + 1));

/** Cross sums that never need guessing, with a few more digits printed. */
export function gentleCrossSums(seed, title) {
  const solution = seededShuffle(span(9).map(i => i + 1), seed, 'gentle');
  const row = r => solution[r * 3] + solution[r * 3 + 1] + solution[r * 3 + 2];
  const col = c => solution[c] + solution[c + 3] + solution[c + 6];
  const build = g => ({
    rule: 'crossSums', columns: 4,
    tiles: [...span(3).flatMap(r => [...span(3).map(c => g[r * 3 + c] == null ? null : String(g[r * 3 + c])), 'Σ ' + row(r)]), ...span(3).map(c => 'Σ ' + col(c)), 'Σ']
  });
  const givens = carve(build, solution, seed, { logicOnly: true, extra: 1 });
  return finish({
    ...build(givens), title, choices: digits19(),
    objective: 'Use the digits 1–9 exactly once. Each row must add to its right-hand total, and each column to the total below it.',
    clue: 'Subtract the known digits from a line total. Check which unused digits also fit the crossing line.'
  }, solution.filter((_, i) => givens[i] == null));
}

/** Skyline: a Latin square where edge numbers count the towers visible from that side. */
export function skyline(seed, size = 4, title = 'Skyline') {
  const rows = [], perm = r => seededShuffle(span(size).map(i => i + 1), seed, 'row' + r);
  (function place(cell) {
    if (cell === size * size) return true;
    const r = Math.floor(cell / size), c = cell % size;
    rows[r] ??= [];
    for (const h of perm(cell)) {
      if (rows[r].slice(0, c).includes(h) || rows.slice(0, r).some(x => x[c] === h)) continue;
      rows[r][c] = h;
      if (place(cell + 1)) return true;
    }
    rows[r].length = c;
    return false;
  })(0);
  const w = size + 2, column = c => rows.map(r => r[c]);
  const clueAt = {};
  for (const k of span(size)) {
    clueAt[k + 1] = visible(column(k));
    clueAt[(w - 1) * w + k + 1] = visible(column(k).reverse());
    clueAt[(k + 1) * w] = visible(rows[k]);
    clueAt[(k + 1) * w + w - 1] = visible([...rows[k]].reverse());
  }
  const shown = new Set(Object.keys(clueAt).map(Number)), given = new Set();
  const build = () => ({
    rule: 'skyline', columns: w,
    tiles: span(w * w).map(i => {
      const r = Math.floor(i / w) - 1, c = i % w - 1;
      if (r >= 0 && c >= 0 && r < size && c < size) return given.has(r * size + c) ? String(rows[r][c]) : null;
      return shown.has(i) ? String(clueAt[i]) : '';
    })
  });
  // The propagation fixpoint is unique, so a board it finishes has exactly one answer.
  for (const cell of seededShuffle(span(size * size), seed, 'given')) {
    if (solvableByLogic(build())) break;
    given.add(cell);
  }
  const keep = size === 4 ? 7 : 11;
  for (const i of seededShuffle([...shown], seed, 'clues')) {
    if (shown.size <= keep) break;
    shown.delete(i);
    if (!solvableByLogic(build())) shown.add(i);
  }
  return finish({
    ...build(), title, choices: span(size).map(i => String(i + 1)),
    objective: 'Put towers 1–' + size + ' once in every row and column. An edge number says how many towers you can see from there; taller ones hide shorter ones.',
    clue: 'Start at an edge showing 1: the tallest tower stands right next to it.'
  }, rows.flat().filter((_, i) => !given.has(i)));
}

/* Only pairs where left to right and the usual order of operations agree. */
const OP_PAIRS = [['+', '+'], ['+', '−'], ['−', '+'], ['×', '+'], ['×', '−'], ['×', '×']];

/** Six crossing equations that share nine different digits. */
export function equationGrid(seed, title = 'Equation Grid', { logicOnly = false, extra = 0 } = {}) {
  let solution, ops, totals;
  for (let attempt = 0; attempt < 400; attempt++) {
    const s = hash(seed + '/eq/' + attempt);
    solution = seededShuffle(span(9).map(i => i + 1), s, 'digits');
    ops = span(6).map(i => OP_PAIRS[hash(s + '/op/' + i) % OP_PAIRS.length]);
    totals = ops.map((pair, i) => {
      const v = i < 3 ? span(3).map(j => solution[i * 3 + j]) : span(3).map(j => solution[j * 3 + i - 3]);
      return apply(apply(v[0], pair[0], v[1]), pair[1], v[2]);
    });
    const signs = ops.flat();
    if (totals.every(t => t > 0 && t < 100) && signs.filter(x => x === '×').length >= 2 && signs.filter(x => x === '×').length <= 4 && signs.includes('−')) break;
  }
  const build = g => {
    const tiles = Array(49).fill('');
    for (const r of span(3)) for (const c of span(3)) {
      tiles[2 * r * 7 + 2 * c] = g[r * 3 + c] == null ? null : String(g[r * 3 + c]);
      if (c < 2) tiles[2 * r * 7 + 2 * c + 1] = ops[r][c];
      if (r < 2) tiles[(2 * r + 1) * 7 + 2 * c] = ops[3 + c][r];
    }
    for (const k of span(3)) {
      tiles[2 * k * 7 + 5] = '='; tiles[2 * k * 7 + 6] = String(totals[k]);
      tiles[5 * 7 + 2 * k] = '='; tiles[6 * 7 + 2 * k] = String(totals[3 + k]);
    }
    return { rule: 'equation', columns: 7, tiles };
  };
  const givens = carve(build, solution, seed, { logicOnly, extra });
  return finish({
    ...build(givens), title, choices: digits19(),
    objective: 'Use 1–9 once each so that every row and every column makes a true equation.',
    clue: 'Start with a × line: few digit pairs multiply to a number that size.'
  }, solution.filter((_, i) => givens[i] == null));
}

/** Totals and edge clues whose row or column is completely filled in. */
export function finishedClues(p, filled) {
  const known = knownCells(p, filled), w = p.columns, out = new Set();
  for (const line of gridModel(p).lines) {
    if (!line.cells.every(i => known[i])) continue;
    const step = line.cells[1] - line.cells[0], first = line.cells[0], last = line.cells.at(-1);
    out.add(last + step);
    if (p.rule === 'skyline') out.add(first - step);
  }
  return new Set([...out].filter(i => ['target', 'clue'].includes(tileRole(p, i)) && i >= 0 && i < w * w));
}

/** Spoken name of a tile, so a screen reader hears what each square is for. */
export function tileName(p, i, value) {
  const role = tileRole(p, i), model = gridModel(p);
  if (role === 'cell') return cap(place(model, i)) + ', ' + (value || 'empty');
  if (role === 'target') return cap(...model.lines.filter(l => 2 * l.cells.at(-1) - l.cells.at(-2) === i).map(l => l.name + ' ' + l.need));
  if (role === 'clue') {
    const w = p.columns, r = Math.floor(i / w), c = i % w, side = r === 0 ? 'top' : r === w - 1 ? 'bottom' : c === 0 ? 'left' : 'right';
    return (r === 0 || r === w - 1 ? 'Column ' + c : 'Row ' + r) + ' shows ' + p.tiles[i] + ' from the ' + side;
  }
  return role === 'op' ? value : '';
}
