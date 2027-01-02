/* Current affairs: the news of each month to read, and a quiz on it. Only learners whose exam asks it see this page.
 * The news itself is in news.js. It comes with the app, so it also works offline, and newer months come with an update. */
import { esc, icon } from './ui.js';
import { NEWS, NEWS_MONTHS, NEWS_UNTIL, newsFacts } from './news.js';
import { newsAsked } from './learning-paths.js';
import { factSet } from './fact-quiz.js';
import { hasSeen } from './question-supply.js';
import { isHindi, teach } from './i18n.js';

const QUIZ = 10, OLD_DAYS = 50;
const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const TOPICS = ['National', 'World', 'Economy and banking', 'Sports', 'Awards', 'Science and defence', 'Appointments'];
const monthName = (key, list = FULL) => list[Number(key.slice(5)) - 1] + ' ' + key.slice(0, 4);
const itemsOf = key => key === 'all' ? NEWS : NEWS_MONTHS.find(m => m[0] === key)?.[1] || [];
const titleOf = key => key === 'all' ? 'All ' + NEWS_MONTHS.length + ' months' : monthName(key);

export function start(kit, view, arg) {
  if (isHindi()) for (const x of NEWS) for (const pair of [x.t, x.e]) teach(...pair);
  view.month = itemsOf(arg).length ? arg : NEWS_MONTHS[0][0];
  view.topic = '';
}
function quiz(kit, month) {
  const items = itemsOf(month), topicOf = new Map(items.map(x => [x.q[0], x.topic]));
  const questions = factSet(newsFacts(items), QUIZ, { seed: Math.floor(Math.random() * 0xFFFFFFFF), skip: q => hasSeen(kit.state, q) })
    .map(q => ({ ...q, topicTitle: topicOf.get(q.q), topicKey: 'news:' + month, category: 'news' }));
  kit.startSet('news', { title: 'Current affairs · ' + titleOf(month), questions, again: ['tool:news:' + month + ':quiz', 'New quiz'], info: { month } });
}
export function act(kit, view, what, param) {
  if (what === 'month' && itemsOf(param).length) { view.month = param; view.topic = ''; return kit.redraw(); }
  if (what === 'topic') { view.topic = TOPICS.includes(param) ? param : ''; return kit.redraw(); }
  if (what === 'quiz') return quiz(kit, view.month);
}
/* The best result of each month stays. */
export function finished(kit, ds) {
  const key = ds.info?.month, of = ds.questions.length, old = kit.state.news.best[key];
  if (key && of && (!old || ds.score / of > old[0] / old[1])) kit.state.news.best = { ...kit.state.news.best, [key]: [ds.score, of] };
}

const siteOf = src => new URL(src).hostname.replace(/^www\./, '');
/* The source opens in the browser. A child under 13 only reads its name, because nothing takes them out of the app without a parent. */
function source(kit, x) {
  const label = '<span>Source</span> <span translate="no">' + esc(siteOf(x.src)) + '</span>';
  return kit.canShareOut() ? '<a class="newsSource" href="' + esc(x.src) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc('Source: ' + x.t[0]) + '">' + label + '</a>' : '<p class="newsSource">' + label + '</p>';
}
function item(kit, x) {
  return '<li class="newsItem"><p class="newsWhen">' + kit.shortDate(x.day) + ' · ' + x.topic + '</p><h3>' + esc(x.t[0]) + '</h3><p>' + esc(x.e[0]) + '</p>' + source(kit, x) + '</li>';
}
export function draw(kit, view) {
  const items = itemsOf(view.month), topics = TOPICS.filter(t => items.some(x => x.topic === t)), list = items.filter(x => !view.topic || x.topic === view.topic).sort((a, b) => b.day.localeCompare(a.day));
  const best = kit.state.news.best[view.month], old = (Date.parse(kit.today()) - Date.parse(NEWS_UNTIL)) / 864e5 > OLD_DAYS, asked = newsAsked(kit.state.player);
  const chip = (act, label, on, name = label) => '<button class="pickChip' + (on ? ' on' : '') + '" data-act="' + act + '" aria-pressed="' + on + '" aria-label="' + name + '">' + label + '</button>';
  const months = '<div class="pickGrid" role="group" aria-label="Month" style="--n:' + (NEWS_MONTHS.length < 7 ? NEWS_MONTHS.length + 1 : 5) + '">' + NEWS_MONTHS.map(([key]) => chip('toolDo:month:' + key, SHORT[Number(key.slice(5)) - 1], key === view.month, monthName(key))).join('') + chip('toolDo:month:all', 'All', view.month === 'all', titleOf('all')) + '</div>';
  const hero = kit.heroFolder({ sub: 'subjects', scn: 'book', kicker: Math.min(QUIZ, items.length) + ' questions', title: titleOf(view.month), note: best ? 'Your best: ' + best[0] + ' of ' + best[1] : 'Read the news first, then see what stayed', actions: kit.btn('toolDo:quiz', 'Start the quiz', 'play', 'primary') });
  const pick = topics.length > 1 ? '<div class="pickRow newsTopics" role="group" aria-label="Topic">' + chip('toolDo:topic:', 'All topics', !view.topic) + topics.map(t => chip('toolDo:topic:' + t, t, t === view.topic)).join('') + '</div>' : '';
  return '<div class="toolPage newsPage"><div class="aptHead"><h1 class="pageTitle">Current affairs</h1><span class="meta">Up to ' + kit.shortDate(NEWS_UNTIL) + ' ' + NEWS_UNTIL.slice(0, 4) + '</span></div>'
    + (old ? '<p class="newsOld">' + icon('info') + '<span>This news is more than a month old. Update the app to get the newer months.</span></p>' : '')
    + '<div class="toolCols sideFirst"><div class="toolSide">' + months + hero + (asked ? '<p class="muted newsAsked">' + asked + '</p>' : '') + '</div>'
    + '<section class="toolMain"><h2 class="homeH2">' + kit.countOf(list.length, 'news item') + '</h2>' + pick + '<ul class="newsList">' + list.map(x => item(kit, x)).join('') + '</ul></section></div></div>';
}
