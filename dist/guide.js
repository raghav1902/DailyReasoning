import {moveLimit,starsFor} from './rules.js';

/*
 * The picture and wording behind "How to play" and "Rules": one small worked example per puzzle
 * type, then the facts of the round being played.
 */
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const ARROWS = ['↑', '→', '↓', '←'];

/* A mini board. Prefix a cell with ! for the square being filled, ~ for loose text, _ for a faint cell, ^ for a related one. */
const MARKS = {'!': 'fill', '~': 'loose', '_': 'faint', '^': 'near'};
function board(cells, cols = cells.length, cls = '') {
  return '<div class="mini ' + cls + '" style="--n:' + cols + '">' + cells.map(c => {
    const kind = MARKS[c[0]] || '', text = kind ? c.slice(1) : c;
    return '<span class="' + kind + '">' + esc(text) + '</span>';
  }).join('') + '</div>';
}
const then = '<b class="miniThen">→</b>';

/* Side view of a street: which towers can be seen from the left. */
function street() {
  const heights = [2, 1, 4, 3], seen = [true, false, true, false], unit = 21, base = 112;
  const towers = heights.map((h, i) => {
    const x = 78 + i * 48, y = base - h * unit;
    return '<g class="' + (seen[i] ? 'seen' : 'hid') + '"><rect x="' + x + '" y="' + y + '" width="38" height="' + h * unit + '" rx="3"/><text x="' + (x + 19) + '" y="' + (base - 5) + '">' + h + '</text></g>';
  }).join('');
  const sight = [[78, base - 2 * unit + 5], [174, base - 4 * unit + 5]].map(([x, y]) => '<path class="sight" d="M44 60 L' + x + ' ' + y + '"/>').join('');
  return '<svg class="street" viewBox="0 0 280 122" aria-hidden="true"><path class="ground" d="M66 112H274"/>' + sight + towers +
    '<path class="eye" d="M12 60q15-17 30 0q-15 17-30 0Z"/><circle class="pupil" cx="27" cy="60" r="5"/></svg>';
}
function maze() {
  const map = ['#######', 'S..#..G', '##...##', '#######'], cell = 30;
  const squares = map.slice(0, 3).flatMap((row, y) => [...row].map((c, x) => '<rect class="' + (c === '#' ? 'wall' : 'floor') + '" x="' + x * cell + '" y="' + y * cell + '" width="' + cell + '" height="' + cell + '"/>')).join('');
  return '<svg class="mazePic" viewBox="0 0 210 90" aria-hidden="true">' + squares +
    '<path class="route" d="M15 45H75V75H135V45H195"/><g class="ends"><circle cx="15" cy="45" r="12"/><circle cx="195" cy="45" r="12"/><text x="15" y="50">S</text><text x="195" y="50">G</text></g></svg>';
}
const tubes = (list) => '<div class="miniTubes">' + list.map(t => '<span>' + [...t].map(x => '<i>' + (x === '◇' ? '' : esc(x)) + '</i>').join('') + '</span>').join('') + '</div>';

const BY_RULE = {
  skyline: () => [street(), 'Looking from the left you see the 2 and the 4, so that edge number is 2. The 1 and the 3 are hidden behind taller towers.'],
  crossSums: () => [board(['3', '!5', '1', '~= 9']), '3 and 1 make 4. The row total is 9, so the gap is 5.'],
  productSums: () => [board(['2', '!4', '3', '~= 9', '5', '_', '_', '~', '1', '_', '_', '~', '~= 10', '~', '~', '~'], 4), 'The top row adds up: 2 + 4 + 3 = 9. The first column multiplies: 2 × 5 × 1 = 10.'],
  equation: () => [board(['3', '~+', '!5', '~= 8']), 'Rows and columns are both equations. 3 + 5 makes 8, so the gap is 5.'],
  halfTurn: () => ['<div class="miniTurn">' + board(['^★', '♥', '●', '■', '_', '■', '●', '♥', '!★'], 3, 'joined') + '<svg viewBox="-92 -92 184 184" aria-hidden="true"><path d="M-46 -65.5A80 80 0 1 1 65.5 46"/><path d="m64 33 1 13 13-3"/></svg></div>', 'A half turn carries the top-left square to the bottom-right, so both hold the same shape.'],
  mirror: () => [board(['♥', '^★', '!★', '♥'], 4, 'joined folded'), 'Squares the same distance from the middle line hold the same shape.'],
  cipher: p => {
    const key = (/key (.+?)\.?$/.exec(p.objective)?.[1] || '★ → ◆ → ●').split(' → ');
    return [board(['^' + key[0], '!' + key[1]], 2, 'joined folded'), key[0] + ' reflects across the line, then moves one step along the key to become ' + key[1] + '.'];
  },
  pair: () => [board(['^◆', '!◆'], 2, 'joined'), 'The gap takes the same shape as the square on its left.'],
  wordFill: () => [board(['N', 'E', '!S', 'T'], 4, 'joined'), 'With the clue “a bird’s home”, the missing letter is S.'],
  fractionMatch: () => [board(['^7/14', '!1/2'], 2, 'joined wide'), 'Divide the top and the bottom by 7.'],
  clockMath: () => [board(['06:00', '~+ 20 min', '!06:20'], 3, 'wide'), 'Add the minutes to the starting time.'],
  changeMaker: () => [board(['$10', '~− $4', '!$6'], 3, 'wide'), 'Take the price away from the money paid.'],
  escape: () => [board(['A', 'A', '~→', '_', '_'], 5, 'joined'), 'A block only slides along its own length. Clear the row so A can reach the right edge.'],
  water: () => [tubes(['●▲', '▲◇']) + then + tubes(['●◇', '▲▲']), 'A drop can land on a matching drop or in an empty tube.'],
  stackSort: () => [tubes(['●▲', '▲◇']) + then + tubes(['●◇', '▲▲']), 'Only the end token of a stack can move.'],
  pairsPath: () => [board(['^A', '^·', '^·', 'B', 'B', '^A'], 3, 'joined'), 'Join each letter to its partner through squares that touch.'],
  pipeRoute: () => [board(['┌']) + then + board(['!┐']), 'Each tap turns a pipe a quarter turn clockwise.'],
  stroke: () => [board(['^●', '~─', '^●', '~─', '○'], 5), 'Tap the next circle and the line to it is drawn.'],
  fit: () => [board(['^■', '~', '^■', '^■'], 2) + then + board(['!', '_', '!', '!'], 2, 'joined'), 'Pick a piece, then tap the square where its first block goes.'],
  tangram: () => [board(['^◣']) + then + board(['!◤']), 'Tap a piece to pick it up, tap it again to turn it, then tap where it goes.']
};
const BY_TITLE = {
  'Missing Numbers': () => [board(['2', '~+3', '5', '~+3', '!8'], 5), 'Every jump is the same size. 2 to 5 is 3, so the next number is 8.'],
  'Number Sequences': () => [board(['1', '~+1', '2', '~+2', '4', '~+3', '!7'], 7), 'Each jump is one bigger than the last.'],
  'Number Lattice': () => [board(['3', '~+', '4', '~=', '!7'], 5), 'The first two numbers in a row add up to the third.'],
  'Arithmetic Logic': () => [board(['3', '~×', '4', '~=', '!12'], 5), 'The first two numbers in a row multiply to make the third.'],
  'Magic Square': () => [board(['2', '7', '6', '9', '5', '1', '4', '3', '!8'], 3, 'joined'), 'Here every row, column and diagonal adds up to 15.'],
  'Quarter Turns': () => [board(['↑', '→', '↓', '!←'], 4, 'joined'), 'The arrow turns a quarter turn clockwise each time.'],
  'Mirror Garden': () => [board(['♥', '^★', '!★', '♥'], 4, 'joined folded'), 'Squares the same distance from the middle line hold the same shape.'],
  'Pattern Matrix': () => [board(['★', '●', '■', '●', '■', '!★'], 3, 'joined'), 'The second row is the first row moved one place left.'],
  'Missing Tiles': () => [board(['★', '●', '^■', '★', '●', '!■'], 3, 'joined'), 'The second row copies the first, so the gap is ■.'],
  'Visual Analogies': () => [board(['★♥', '♥★', '●■', '!■●'], 2, 'joined'), 'The first row swaps its shapes, so the second row does the same.'],
  'Opposite Match': () => [board(['^Near', '!Far'], 2, 'joined wide'), 'Far is the opposite of near.'],
  'Synonym Pairs': () => [board(['^Shut', '!Close'], 2, 'joined wide'), 'Shut and close mean the same.'],
  'Logic Grid': () => [board(['Key', '★', 'Cup', '!●'], 2, 'joined wide'), 'Each shape is used once. The key has ★, so the cup takes ●.']
};
const BY_KIND = {
  fill: () => [board(['★', '●', '★', '!●'], 4, 'joined'), 'The pattern repeats, so the gap is ●.'],
  pairs: () => [board(['^★', '?', '^★', '?'], 4), 'A matching pair stays open. Other tiles turn back over.'],
  memory: () => [board(['^2', '_', '^1', '_', '^3', '_'], 3), 'The numbers show the order the tiles lit up. Tap them back in that order.'],
  rotate: p => [board([(p.glyphs || ARROWS)[0]]) + then + board(['!' + (p.glyphs || ARROWS)[1]]), 'Each tap turns a tile a quarter turn clockwise.'],
  swap: () => [board(['^B', '^A', 'C']) + then + board(['!A', '!B', 'C']), 'Tap two tiles and they trade places.'],
  slide: () => [board(['A', '^B', '_']) + then + board(['A', '_', '!B']), 'A tile next to the gap slides into it.'],
  path: () => [maze(), 'Drag from S, or tap squares one at a time. Dark squares are walls.'],
  sequence: p => p.answer.length === 1
    ? [board(['?', '!✓', '?', '?']), 'Only one tile fits. Tap it.']
    : [board(['^1st', '^2nd', '^3rd', '4th'], 4, 'order'), 'Work out the order first, then tap the tiles one after another.'],
  manipulate: () => [board(['^■']) + then + board(['!■']), 'Tap a piece, then tap where it goes.']
};

const ROWS = {4: [...'1324'], 5: [...'13524'], 6: [...'254163'], 9: [...'534678912']};
function example(p) {
  const rule = typeof p.rule === 'string' ? p.rule : '';
  if (Object.hasOwn(BY_RULE, rule)) return BY_RULE[rule](p);
  if (p.gridRule) {
    const size = p.gridRule.size, gap = Math.floor(size / 2), row = ROWS[size] || ROWS[4];
    return [board(row.map((v, i) => i === gap ? '!' + v : v), row.length, 'joined'), 'This row already has every number from 1 to ' + row.length + ' except ' + row[gap] + '.'];
  }
  if (p.binaryRule) return [board(['0', '0', '!1', '1'], 4, 'joined'), 'Two zeros already sit side by side, so the next square is 1.'];
  if (p.rule?.type === 'compass') {
    const step = p.rule.step, row = [0, 1, 2].map(i => ARROWS[(i * step) % 4]);
    return [board([row[0], row[1], '!' + row[2]], 3, 'joined'), 'In this puzzle each arrow turns ' + (step === 1 ? 'one quarter turn' : step + ' quarter turns') + ' clockwise from the one before it.'];
  }
  if (p.kind === 'fill' && Object.hasOwn(BY_TITLE, p.title)) return BY_TITLE[p.title](p);
  return (BY_KIND[p.kind] || BY_KIND.fill)(p);
}

/** The worked picture for a puzzle, with the sentence that explains it. */
export function exampleFigure(p) {
  const [picture, note] = example(p);
  return '<figure class="how"><div class="howPic" aria-hidden="true">' + picture + '</div><figcaption>' + esc(note) + '</figcaption></figure>';
}

const pips = (left, all) => '<span class="qTries" aria-hidden="true"><span>' + Array.from({length: all}, (_, i) => '<i' + (i < left ? ' class="on"' : '') + '></i>').join('') + '</span></span>';
const fact = (title, text, now) => '<div class="roundRow"><dt>' + title + '</dt><dd class="roundNow">' + now + '</dd><dd>' + text + '</dd></div>';

/** Tries, stars and hints for the round in play, each with where the player stands now. */
export function roundFacts(game, {maxTries, hints, notes}) {
  const p = game.puzzle, rows = [];
  if (game.mode === 'practice') rows.push(fact('Practice', 'Nothing is scored, and Answer shows a sample solution.', 'No limit'));
  else {
    const left = Math.max(0, maxTries - (game.errors || 0)), stars = starsFor(game);
    rows.push(fact('Tries', (game.inRun ? 'They last for the whole run.' : 'A wrong answer costs one.') + (p.kind === 'pairs' ? ' Turning over a pair that does not match is free.' : ''), pips(left, maxTries) + left + ' left'));
    rows.push(fact('Stars', 'For 3★, make no mistakes, use no hints and take at most ' + moveLimit(p) + ' moves.', stars === 3 ? '3★ possible' : 'Up to ' + stars + '★'));
  }
  if (p.limit) rows.push(fact('Moves', 'Each step uses one. Undo gives it back.', Math.max(0, p.limit - (game.board.route.length - 1)) + ' left'));
  rows.push(fact('Hints', 'When you run out, a short ad gives one more where ads are available.', hints + ' left'));
  const keys = [['H', 'Hint'], ...(notes ? [['N', 'Notes']] : []), ['Z', 'Undo'], ['Esc', 'Pause']];
  return '<dl class="round">' + rows.join('') + '</dl><p class="keysLine">' + keys.map(([k, t]) => '<span><kbd>' + k + '</kbd>' + t + '</span>').join('') + '</p>';
}
