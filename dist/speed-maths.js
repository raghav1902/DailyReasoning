/* Speed maths: one minute of tables, squares, cubes, percents or quick sums, typed on a keypad.
 * A fact that was missed comes back first until it is known. In relaxed mode there is no clock: a round has 20 questions. */
import { esc, icon } from './ui.js';

const ROUND_MS = 60000, CALM_COUNT = 20, SHOW_MS = 1100;
const num = n => Number(n.toFixed(2)).toString();

/* How far each kind goes: a class has the numbers it has met, an exam learner the ones the exams ask. */
export function rangesFor(schoolClass) {
  const c = Number(schoolClass) || 0;
  if (c && c <= 2) return { tables: [2, 5], add: 20 };
  if (c && c <= 5) return { tables: [2, 12], squares: 12, add: 100 };
  if (c && c <= 8) return { tables: [2, 20], squares: 25, cubes: 10, percent: 10, add: 200 };
  if (c) return { tables: [3, 20], squares: 30, cubes: 15, percent: 16, add: 500 };
  return { tables: [6, 30], squares: 50, cubes: 20, percent: 25, add: 500 };
}
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const PERCENT_OF = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 16, 20, 25];
/* Every fact of one kind: {key, ask, ans}. Percents have a choice of four, because their answers have decimals. */
export function factsOf(mode, r) {
  if (mode === 'tables') return Array.from({ length: r.tables[1] - r.tables[0] + 1 }, (_, i) => r.tables[0] + i).flatMap(a => [2, 3, 4, 5, 6, 7, 8, 9, 10].map(b => ({ key: a + 'x' + b, ask: a + ' × ' + b, ans: String(a * b) })));
  if (mode === 'squares') return Array.from({ length: r.squares - 1 }, (_, i) => i + 2).map(n => ({ key: 's' + n, ask: n + '²', ans: String(n * n) }));
  if (mode === 'cubes') return Array.from({ length: r.cubes - 1 }, (_, i) => i + 2).map(n => ({ key: 'c' + n, ask: n + '³', ans: String(n ** 3) }));
  if (mode === 'percent') return PERCENT_OF.filter(d => d <= r.percent).flatMap(d => Array.from({ length: d - 1 }, (_, i) => i + 1).filter(n => gcd(n, d) === 1 && (d < 12 || n < 6)).map(n => ({ key: 'p' + n + '/' + d, ask: n + '/' + d, ans: num(100 * n / d) + '%', value: n / d })));
  return [];
}
const NAMES = { tables: 'Tables', squares: 'Squares', cubes: 'Cubes', percent: 'Percents', add: 'Quick sums', mix: 'Mixed' };
const asksOf = (mode, r) => mode === 'tables' ? 'Tables from ' + r.tables[0] + ' to ' + r.tables[1] : mode === 'squares' ? 'Squares up to ' + r.squares : mode === 'cubes' ? 'Cubes up to ' + r.cubes : mode === 'percent' ? 'Fractions as percents' : mode === 'add' ? 'Adding and taking away' : 'A bit of everything';
const modesOf = r => ['tables', 'squares', 'cubes', 'percent', 'add'].filter(m => r[m]).concat('mix');

const pick = list => list[Math.floor(Math.random() * list.length)];
function sum(max) {
  const a = 11 + Math.floor(Math.random() * (max - 10)), b = 2 + Math.floor(Math.random() * Math.max(8, max / 2));
  const less = Math.random() < .45 && a > b;
  return { key: '', ask: a + (less ? ' − ' : ' + ') + b, ans: String(less ? a - b : a + b) };
}
/* The next one: two in five come from the facts missed before, and none that was asked in the last six. */
export function nextFact(mode, r, miss, recent = []) {
  const kind = mode === 'mix' ? pick(modesOf(r).slice(0, -1)) : mode;
  if (kind === 'add') return { ...sum(r.add), kind };
  const all = factsOf(kind, r), free = all.filter(f => !recent.includes(f.key)), weak = free.filter(f => miss[f.key]), f = weak.length && Math.random() < .4 ? pick(weak) : pick(free.length ? free : all);
  if (kind !== 'percent') return { ...f, kind };
  const near = all.filter(x => x.ans !== f.ans).sort((a, b) => Math.abs(a.value - f.value) - Math.abs(b.value - f.value)).slice(0, 5), options = [f.ans];
  while (options.length < 4 && near.length) { const [x] = near.splice(Math.floor(Math.random() * near.length), 1); if (!options.includes(x.ans)) options.push(x.ans); }
  return { ...f, kind, options: options.sort((a, b) => parseFloat(a) - parseFloat(b)) };
}

let kitNow = null, viewNow = null, tick = 0, wait = 0;
const calm = kit => !!kit.state.settings.relaxedMode;
export function start(kit, view, arg) {
  kitNow = kit; viewNow = view;
  view.range = rangesFor(kit.state.player?.schoolClass);
  view.mode = modesOf(view.range).includes(arg) ? arg : modesOf(view.range)[0];
  view.stage = 'choose';
}
export function leave() { clearInterval(tick); clearTimeout(wait); if (viewNow?.stage === 'play') viewNow.stage = 'choose'; }

function begin(kit, view) {
  Object.assign(view, { stage: 'play', right: 0, wrong: [], asked: 0, typed: '', shown: null, recent: [], best: kit.state.speed.best[view.mode] || 0, endAt: Date.now() + ROUND_MS, calm: calm(kit) });
  view.now = nextFact(view.mode, view.range, kit.state.speed.miss);
  clearInterval(tick);
  if (!view.calm) tick = setInterval(() => {
    if (!kit.here('speed') || view.stage !== 'play') return clearInterval(tick);
    const left = Math.max(0, view.endAt - Date.now()), bar = document.querySelector('.speedClock i'), text = document.querySelector('.speedTime');
    if (bar) bar.style.setProperty('--left', (left / ROUND_MS).toFixed(3));
    if (text) text.textContent = Math.ceil(left / 1000) + 's';
    if (!left) finish(kit, view);
  }, 200);
  kit.fresh();
}
function answer(kit, view, given) {
  const f = view.now, ok = given === f.ans, miss = kit.state.speed.miss;
  view.asked++;
  if (ok) { view.right++; if (miss[f.key] && !--miss[f.key]) delete miss[f.key]; }
  else { if (f.key) miss[f.key] = Math.min(9, (miss[f.key] || 0) + 2); view.wrong.push(f); }
  kit.sound(ok ? 'mark' : 'wrong');
  const go = () => {
    view.shown = null; view.typed = '';
    if (view.calm && view.asked >= CALM_COUNT) return finish(kit, view);
    view.recent = [...view.recent, f.key].slice(-6);
    view.now = nextFact(view.mode, view.range, miss, view.recent);
    kit.redraw();
  };
  if (ok) return go();
  // The right answer stays for a moment, so that it is learned and not only counted.
  view.shown = given || 'skip'; kit.redraw();
  clearTimeout(wait); wait = setTimeout(() => { if (kit.here('speed') && view.stage === 'play') go(); }, SHOW_MS);
}
function finish(kit, view) {
  clearInterval(tick); clearTimeout(wait);
  const s = kit.state.speed;
  view.stage = 'over';
  view.record = !view.calm && view.right > view.best;
  if (view.record) s.best = { ...s.best, [view.mode]: view.right };
  s.runs++;
  kit.fresh(); kit.sound(view.record ? 'pass' : 'finish');
  if (view.right >= 5) kit.counted(); else kit.save('speed_round');
}

export function act(kit, view, what, param) {
  if (what === 'mode' && modesOf(view.range).includes(param)) { view.mode = param; view.stage = 'choose'; return kit.redraw(); }
  if (what === 'start') return begin(kit, view);
  if (what === 'choose') { view.stage = 'choose'; return kit.fresh(); }
  if (view.stage !== 'play' || view.shown) return;
  if (what === 'key' && /^\d$/.test(param)) {
    view.typed = (view.typed + param).slice(0, view.now.ans.length);
    return view.typed.length === view.now.ans.length ? answer(kit, view, view.typed) : kit.redraw();
  }
  if (what === 'erase') { view.typed = view.typed.slice(0, -1); return kit.redraw(); }
  if (what === 'skip') return answer(kit, view, '');
  if (what === 'pick') return answer(kit, view, view.now.options?.[Number(param)] || '');
}
// A keyboard works too.
if (typeof document !== 'undefined') document.addEventListener('keydown', ev => {
  if (!kitNow?.here('speed') || viewNow?.stage !== 'play' || ev.ctrlKey || ev.metaKey || ev.altKey || kitNow.dialogOpen()) return;
  const choice = viewNow.now.options;
  if (/^\d$/.test(ev.key)) { ev.preventDefault(); choice ? Number(ev.key) >= 1 && Number(ev.key) <= 4 && act(kitNow, viewNow, 'pick', Number(ev.key) - 1) : act(kitNow, viewNow, 'key', ev.key); }
  else if (ev.key === 'Backspace') { ev.preventDefault(); act(kitNow, viewNow, 'erase'); }
});

/* ---------- On screen ---------- */
const chart = (mode, r) => mode === 'tables'
  ? '<div class="tableGrid">' + Array.from({ length: r.tables[1] - r.tables[0] + 1 }, (_, i) => r.tables[0] + i).map(a => '<details><summary>Table of ' + a + '</summary><ol class="factGrid one">' + Array.from({ length: 10 }, (_, i) => i + 1).map(b => '<li>' + a + ' × ' + b + ' <b>' + a * b + '</b></li>').join('') + '</ol></details>').join('') + '</div>'
  : '<ol class="factGrid">' + factsOf(mode, r).map(f => '<li>' + f.ask + ' <b>' + f.ans + '</b></li>').join('') + '</ol>';
function chooseHtml(kit, view) {
  const r = view.range, mode = view.mode, best = kit.state.speed.best[mode], modes = modesOf(r), miss = kit.state.speed.miss;
  const mine = modes.slice(0, -1).filter(m => mode === 'mix' || m === mode).flatMap(m => factsOf(m, r)).filter(f => miss[f.key]).sort((a, b) => miss[b.key] - miss[a.key]).slice(0, 12);
  const grid = '<div class="pickGrid" role="group" aria-label="What to practise" style="--n:3">' + modes.map(m => '<button class="pickChip' + (m === mode ? ' on' : '') + '" data-act="toolDo:mode:' + m + '" aria-pressed="' + (m === mode) + '">' + NAMES[m] + '</button>').join('') + '</div>';
  return '<div class="toolPage speedPage"><div class="aptHead"><h1 class="pageTitle">Speed maths</h1><span class="meta">' + (kit.state.speed.runs ? kit.countOf(kit.state.speed.runs, 'round') + ' done' : '') + '</span></div>'
    + '<div class="toolCols"><div class="toolMain">' + grid
    + kit.heroFolder({ sub: 'quant', scn: 'clock', kicker: calm(kit) ? CALM_COUNT + ' questions, no clock' : '60 seconds', title: asksOf(mode, r), note: calm(kit) ? 'The clock is off in your settings.' : best ? 'Your best: ' + best + ' right' : 'How many can you get right?', actions: kit.btn('toolDo:start', 'Start', 'play', 'primary') })
    + (mine.length ? '<section><h2 class="homeH2">Learn these</h2><p class="muted">You missed them. They come back more often until you know them.</p><ol class="factGrid">' + mine.map(f => '<li>' + f.ask + ' <b>' + f.ans + '</b></li>').join('') + '</ol></section>' : '') + '</div>'
    + (['mix', 'add'].includes(mode) ? '' : '<section class="toolSide"><h2 class="homeH2">Look them up</h2>' + chart(mode, r) + '</section>') + '</div></div>';
}
function playHtml(view) {
  const f = view.now, off = view.shown !== null, face = f.options ? '?' : view.typed || ' ';
  const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '<button class="speedKey" data-act="toolDo:key:' + n + '"' + (off ? ' disabled' : '') + '>' + n + '</button>').join('')
    + '<button class="speedKey small" data-act="toolDo:erase" aria-label="Erase"' + (off ? ' disabled' : '') + '>' + icon('undo') + '</button><button class="speedKey" data-act="toolDo:key:0"' + (off ? ' disabled' : '') + '>0</button><button class="speedKey small" data-act="toolDo:skip"' + (off ? ' disabled' : '') + '>Skip</button>';
  const choices = f.options ? '<div class="speedPicks">' + f.options.map((o, i) => '<button class="speedKey' + (off ? o === f.ans ? ' right' : o === view.shown ? ' wrong' : '' : '') + '" data-act="toolDo:pick:' + i + '"' + (off ? ' disabled' : '') + '>' + o + '</button>').join('') + '</div><button class="subtle" data-act="toolDo:skip"' + (off ? ' disabled' : '') + '>Skip</button>' : '<div class="speedKeys">' + keys + '</div>';
  return '<section class="toolPage speedPlay"><h1 class="srOnly">Speed maths, ' + NAMES[view.mode] + '</h1><div class="speedTop"><span class="speedTime" aria-hidden="true">' + (view.calm ? (view.asked + 1) + ' of ' + CALM_COUNT : Math.ceil(Math.max(0, view.endAt - Date.now()) / 1000) + 's') + '</span><span class="qCount">' + view.right + ' right</span></div>'
    + '<div class="speedClock" aria-hidden="true"><i style="--left:' + (view.calm ? 1 - view.asked / CALM_COUNT : Math.max(0, view.endAt - Date.now()) / ROUND_MS).toFixed(3) + '"></i></div>'
    + '<div class="speedAsk' + (off ? ' bad' : '') + '" aria-live="polite"><strong>' + f.ask + '</strong><span class="speedEq">=</span><b>' + (off ? f.ans : face) + '</b></div><p class="speedSay" role="status">' + (off ? f.ask + ' = ' + f.ans : '') + '</p>' + choices + '</section>';
}
function overHtml(kit, view) {
  const wrong = [...new Map(view.wrong.filter(f => f.key).map(f => [f.key, f])).values()], tried = view.asked;
  return '<div class="toolPage speedOver"><section class="speedScore"><p class="stepName">' + NAMES[view.mode] + (view.calm ? '' : ' · 60 seconds') + '</p><h1 class="pageTitle" tabindex="-1"><span class="speedBig">' + view.right + '</span> right</h1><p class="lead">' + (view.record ? (view.best ? 'A new best. It was ' + view.best + '.' : 'Your first score. Now beat it.') : view.calm ? tried + ' questions, no clock.' : view.best ? 'Your best is ' + view.best + '.' : 'Try again when you are ready.') + '</p></section>'
    + '<div class="resActions">' + kit.btn('toolDo:start', 'Play again', 'restart', 'primary') + kit.btn('toolDo:choose', 'Change', '', 'secondary') + '</div>'
    + (wrong.length ? '<section><h2 class="homeH2">Learn these</h2><ol class="factGrid">' + wrong.map(f => '<li>' + esc(f.ask) + ' <b>' + esc(f.ans) + '</b></li>').join('') + '</ol></section>' : tried ? '<p class="muted speedClean">No mistakes in this round.</p>' : '') + '</div>';
}
export const draw = (kit, view) => view.stage === 'play' ? playHtml(view) : view.stage === 'over' ? overHtml(kit, view) : chooseHtml(kit, view);
