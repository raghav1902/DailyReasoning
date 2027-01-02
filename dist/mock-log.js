/* Mock history: every attempt, what it lost to negative marking, and where its time went.
 * The same analysis stands on the result of a mock and on the history page. Records are made in study-log.js. */
import { esc, icon } from './ui.js';
import { RUSH, mockPct, reasonTotals } from './study-log.js';

const marks = n => String(Math.round(n * 100) / 100).replace('-', '−');
const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + marks(Math.abs(n));
const log = kit => kit.state.mockLog || [];
const note = (ic, title, text) => '<li>' + icon(ic) + '<span><strong>' + title + '</strong>' + (text ? '<small>' + text + '</small>' : '') + '</span></li>';

/* One attempt. `before` is the attempt at the same paper before this one. */
function analysis(kit, m, before) {
  const left = m.n - m.right - m.wrong, tried = m.right + m.wrong, out = [];
  if (before) { const d = m.marks / m.full * 100 - before.marks / before.full * 100; out.push(note('chart', Math.abs(d) < .5 ? 'The same as last time' : signed(m.marks - before.marks) + ' marks since last time', 'On ' + kit.shortDate(before.day) + ' it was ' + marks(before.marks) + ' of ' + marks(before.full))); }
  if (m.exam) out.push(m.lost ? note('info', marks(m.lost) + (m.lost === 1 ? ' mark' : ' marks') + ' lost to negative marking', 'Without it you would have ' + marks(m.marks + m.lost) + '. ' + (m.wrong > left ? 'Leave a question when you cannot rule out two options.' : 'You left the doubtful ones, which is right.'))
    : m.wrong ? note('info', 'No marks lost to negative marking', 'This paper does not take marks for wrong answers, so never leave one empty.') : '');
  out.push(note('pen', tried + ' of ' + m.n + ' tried', tried ? Math.round(100 * m.right / tried) + '% of those were right' : ''));
  if (m.sec) out.push(note('clock', kit.clockText(Math.max(1, Math.round(m.sec / Math.max(1, m.n)))) + ' for each question', m.par ? m.sec < m.par - 30 ? kit.clockText(m.par - m.sec) + ' were left at the end' : 'The whole time was used' : ''));
  if (m.waste) out.push(note('bulb', kit.clockText(m.waste) + ' went into wrong answers', m.rush ? m.rush + ' answered in ' + RUSH + ' seconds or less' : ''));
  const slow = m.slow.length ? '<section class="resBlock"><h2>Questions that took longest</h2><ol class="slowList">' + m.slow.map(([no, topic, sec, state]) => '<li><span class="resMark ' + (state > 0 ? 'ok' : state < 0 ? 'skip' : 'bad') + '" aria-hidden="true">' + (state > 0 ? icon('check') : state < 0 ? '–' : '×') + '</span><span class="homeTileCopy"><strong>Question ' + no + '</strong><small>' + esc(topic) + '</small></span><span class="lineEnd"><b>' + kit.clockText(sec) + '</b> · ' + (state > 0 ? 'Right' : state < 0 ? 'Skipped' : 'Wrong') + '</span></li>').join('') + '</ol></section>' : '';
  return '<section class="resBlock"><h2>Marks and time</h2><ul class="resNotes">' + out.join('') + '</ul></section>' + slow;
}
/* Under the result of a mock that was just finished. */
export function afterMock(kit, at) {
  const list = log(kit), i = list.findIndex(m => m.at === at), m = list[i];
  if (!m) return '';
  const before = list.slice(0, i).findLast(x => x.id === m.id), said = reasonTotals(kit.state, at - 1).filter(r => r.count), count = said.reduce((n, r) => n + r.count, 0);
  const why = m.wrong ? '<section class="resBlock"><h2>Why the marks went</h2>' + (count ? '<ul class="resNotes">' + said.map(r => note('chart', r.name + ': ' + marks(r.marks) + ' marks', r.count + (r.count === 1 ? ' answer' : ' answers'))).join('') + '</ul>' : '') + '<p class="muted">' + (count >= m.wrong ? 'Every wrong answer has a reason now.' : 'Open a wrong answer below and say what happened. ' + (m.wrong - count) + ' left.') + '</p></section>' : '';
  return analysis(kit, m, before) + why + (list.length > 1 ? kit.btn('tool:mocklog', 'All your mocks', 'chart', 'secondary') : '');
}

export function start(kit, view, arg) { view.id = 'all'; view.at = Number(arg) || log(kit).at(-1)?.at || 0; view.more = false; }
export function act(kit, view, what, param) {
  if (what === 'pick') { view.at = Number(param); return kit.redraw(); }
  // On a phone the details stand below the list, so the page goes to them.
  if (what === 'open') { view.at = Number(param); kit.redraw(); document.querySelector('.mockOne')?.scrollIntoView({ block: innerWidth < 700 ? 'start' : 'nearest' }); return; }
  if (what === 'more') { view.more = true; return kit.redraw(); }
}
/* A choice list on this page changes which mock is shown. */
if (typeof document !== 'undefined') document.addEventListener('change', ev => {
  if (ev.target?.id !== 'mockLogPick' || !seen?.kit.here('mocklog')) return;
  seen.view.id = ev.target.value;
  seen.view.at = log(seen.kit).filter(m => ev.target.value === 'all' || m.id === ev.target.value).at(-1)?.at || 0;
  seen.kit.redraw();
});
let seen = null;

export function draw(kit, view) {
  seen = { kit, view };
  const all = log(kit), head = '<div class="aptHead"><h1 class="pageTitle">Mock history</h1><span class="meta">' + (all.length ? kit.countOf(all.length, 'mock') : '') + '</span></div>';
  if (!all.length) return '<div class="toolPage">' + head + '<section class="emptyStudy"><h2>No mocks yet</h2><p class="muted">Finish a mock test and it is here, with your marks, the time and what negative marking took.</p>' + kit.btn('placementHub', 'See the mock tests', '', 'primary') + '</section></div>';
  const papers = [...new Map(all.map(m => [m.id, m.title])).entries()], own = all.filter(m => view.id === 'all' || m.id === view.id), last = own.slice(-8), m = own.find(x => x.at === view.at) || own.at(-1);
  const before = all.slice(0, all.indexOf(m)).findLast(x => x.id === m.id), lost = last.reduce((n, x) => n + x.lost, 0), avg = Math.round(last.reduce((n, x) => n + mockPct(x), 0) / last.length);
  const bars = last.length > 1 ? '<div class="trend" role="group" aria-label="Your marks in the last mocks" style="--cols:' + last.length + '">' + last.map(x => '<button class="trendBar' + (x === m ? ' on' : '') + '" data-act="toolDo:pick:' + x.at + '" aria-pressed="' + (x === m) + '" aria-label="' + esc(kit.shortDate(x.day) + ': ' + mockPct(x) + '%') + '"><span class="trendPlot"><b>' + (x === m ? mockPct(x) + '%' : '') + '</b><i style="height:' + Math.max(3, mockPct(x)) + '%"></i></span><small>' + kit.shortDate(x.day) + '</small></button>').join('') + '</div>' : '';
  const choose = papers.length > 1 ? '<label class="lineSelect"><span>Show</span><select id="mockLogPick"><option value="all"' + (view.id === 'all' ? ' selected' : '') + '>Every mock</option>' + papers.map(([id, title]) => '<option value="' + id + '"' + (view.id === id ? ' selected' : '') + '>' + esc(title) + '</option>').join('') + '</select></label>' : '';
  const parts = m.parts.length > 1 ? '<section class="resBlock"><h2>By section</h2><div class="refTableWrap"><table class="refTable paperPlan"><thead><tr><th>Section</th><th>Right</th><th>Wrong</th><th>Skipped</th><th>Marks</th></tr></thead><tbody>' + m.parts.map(p => '<tr><th scope="row">' + esc(p[0]) + '<small>' + kit.clockText(p[5]) + '</small></th><td>' + p[1] + '</td><td>' + p[2] + '</td><td>' + p[3] + '</td><td>' + marks(p[4]) + '</td></tr>').join('') + '</tbody></table></div></section>' : '';
  const topics = m.topics.length > 1 ? '<section class="resBlock"><h2>Weakest topics in it</h2><div class="diagTopicList">' + m.topics.slice(0, 5).map(t => '<div class="diagTopicRow"><div class="grow"><span>' + esc(t[0]) + '</span><div class="progress miniProg"><i style="' + kit.progStyle(100 * t[1] / t[2]) + '"></i></div></div><strong>' + t[1] + ' of ' + t[2] + '</strong></div>').join('') + '</div></section>' : '';
  const rows = [...own].reverse(), shown = view.more ? rows : rows.slice(0, 8);
  const list = '<section><h2 class="homeH2">Every attempt</h2><ul class="lineList">' + shown.map(x => '<li><button class="lineRow' + (x === m ? ' on' : '') + '" data-act="toolDo:open:' + x.at + '"' + (x === m ? ' aria-current="true"' : '') + '><span class="homeTileCopy"><strong>' + esc(x.title) + '</strong><small>' + kit.shortDate(x.day) + ' · ' + (x.exam ? 'Exam mode' : 'Study mode') + (x.lost ? ' · −' + marks(x.lost) + ' negative' : '') + '</small></span><span class="lineEnd"><b>' + marks(x.marks) + '</b> of ' + marks(x.full) + '</span>' + icon('right') + '</button></li>').join('') + '</ul>' + (rows.length > shown.length ? kit.btn('toolDo:more', 'Show all ' + rows.length, '', 'subtle compactBtn') : '') + '</section>';
  return '<div class="toolPage">' + head + '<div class="toolCols"><div class="toolMain">' + choose + kit.statTiles([[avg + '%', 'Average marks'], [String(own.length), own.length === 1 ? 'Mock' : 'Mocks'], [marks(lost), 'Negative marks']]) + bars + list + '</div><div class="toolSide"><div class="mockOne"><p class="stepName">' + kit.shortDate(m.day) + '</p><h2>' + esc(m.title) + '</h2><p class="resMarks"><strong>' + marks(m.marks) + ' of ' + marks(m.full) + ' marks</strong> · ' + m.right + ' right, ' + m.wrong + ' wrong, ' + (m.n - m.right - m.wrong) + ' skipped</p></div>' + analysis(kit, m, before) + parts + topics + '</div></div></div>';
}
