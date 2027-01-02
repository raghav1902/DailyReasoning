/* Where marks go: the reasons the learner gave for wrong answers, most costly first, and one thing to do about each. */
import { esc, textTabs } from './ui.js';
import { reasonTotals } from './study-log.js';

const DAY = 864e5, marks = n => String(Math.round(n * 100) / 100);
/* [what it means, what to do]. The action depends on the topic where it happens most. */
const ADVICE = {
  concept: ['You did not know the method. Read the lesson before doing more questions.', t => t?.chapterId ? ['chapter:' + t.chapterId, 'Open ' + t.topic] : ['learn', 'Open the lessons']],
  calc: ['You knew the method and the sum went wrong. Write each step, and get faster at tables and squares.', () => ['tool:speed', 'Play speed maths']],
  time: ['You rushed. Practise with a clock until the pace feels normal.', () => ['placementHub', 'Take a timed mock']],
  guess: ['You guessed. Where wrong answers cost marks, leave a question unless you can rule out two options.', () => ['startReviewDrill', 'Go over what you missed']]
};
export function start(kit, view) { view.days = 30; }
export function act(kit, view, what, param) { if (what === 'days') { view.days = Number(param) || 0; kit.redraw(); } }

export function draw(kit, view) {
  const ever = reasonTotals(kit.state).reduce((n, r) => n + r.count, 0), head = '<div class="aptHead"><h1 class="pageTitle">Where your marks go</h1></div>';
  if (!ever) return '<div class="toolPage">' + head + '<section class="emptyStudy"><h2>Nothing here yet</h2><p class="muted">After a wrong answer, tap what happened: you did not know how, a calculation slip, a hurry or a guess. This page then shows what costs you most.</p>' + kit.btn('startMixedQuiz', 'Start a quiz', 'play', 'primary') + '</section></div>';
  const list = reasonTotals(kit.state, view.days ? Date.now() - view.days * DAY : 0).filter(r => r.count), all = list.reduce((n, r) => n + r.marks, 0), top = list[0];
  const tabs = textTabs('Time', [['toolDo:days:30', 'Last 30 days', view.days === 30], ['toolDo:days:0', 'All time', !view.days]]);
  if (!top) return '<div class="toolPage">' + head + tabs + '<p class="muted">No reasons given in the last 30 days.</p></div>';
  const [say, todo] = ADVICE[top.id], [act, label] = todo(top.topics[0]);
  return '<div class="toolPage">' + head + tabs + '<div class="toolCols"><div class="toolMain">'
    + kit.heroFolder({ sub: 'sun', scn: 'bars', kicker: 'Most marks go here', title: top.name, note: marks(top.marks) + ' of ' + marks(all) + ' marks. ' + say, actions: kit.btn(act, esc(label), '', 'primary') }) + '</div>'
    + '<section class="toolSide"><h2 class="homeH2">By reason</h2><ul class="whyList">' + list.map(r => {
      const [say, todo] = ADVICE[r.id], [act, label] = todo(r.topics[0]);
      return '<li><div class="spread"><strong>' + r.name + '</strong><span>' + marks(r.marks) + (r.marks === 1 ? ' mark' : ' marks') + '</span></div><div class="progress"><i style="' + kit.progStyle(100 * r.marks / Math.max(.01, all)) + '"></i></div><p>' + kit.countOf(r.count, 'answer') + (r.topics.length ? ' · most in:' + r.topics.slice(0, 2).map(t => '<span> ' + esc(t.topic) + '</span>').join(',') : '') + '</p>' + (r === top ? '' : '<p class="muted">' + say + '</p>' + kit.btn(act, esc(label), '', 'subtle compactBtn')) + '</li>';
    }).join('') + '</ul></section></div></div>';
}
