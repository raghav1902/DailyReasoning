/* The week of a school learner, for a parent: on a page, and as a short message that fits WhatsApp. */
import { esc, icon } from './ui.js';
import { weeklyAccuracy } from './learning-engine.js';
import { streakInfo } from './streak.js';
import { isHindi, tr } from './i18n.js';

const DAY = 864e5, key = t => new Date(t).toLocaleDateString('en-CA');
/* Everything the report says, from the last seven days. `back` 1 is the week before. */
export function weekFacts(state, today, back = 0) {
  const end = new Date(today + 'T12:00:00').getTime() - back * 7 * DAY, days = Array.from({ length: 7 }, (_, i) => key(end - (6 - i) * DAY)), stat = d => state.dayStats?.[d] || { total: 0, right: 0, sec: 0 };
  const sum = f => days.reduce((n, d) => n + (stat(d)[f] || 0), 0), total = sum('total'), right = sum('right');
  // A topic counts for the week in which it was last practised, by its latest twelve answers.
  const from = new Date(days[0] + 'T00:00:00').getTime(), to = end + DAY / 2, topics = Object.values(state.topicStats || {}).filter(t => t.category === 'aptitude' && t.lastAt >= from && t.lastAt <= to && t.recent?.length >= 3).map(t => ({ name: t.label, pct: Math.round(100 * t.recent.filter(x => x > 0).length / t.recent.length) })).sort((a, b) => b.pct - a.pct);
  return {
    days: days.map(d => ({ day: d, played: !!state.playedDays?.[d], total: stat(d).total })), played: days.filter(d => state.playedDays?.[d]).length, total, right, pct: total ? Math.round(100 * right / total) : null, min: Math.round(sum('sec') / 60),
    strong: topics.filter(t => t.pct >= 75).slice(0, 3), weak: topics.filter(t => t.pct < 65).reverse().slice(0, 3), streak: streakInfo(state.playedDays, today, state.shieldedDays).current, from: days[0], to: days[6]
  };
}
export function weekText(state, today, { shortDate, countOf, name }) {
  const w = weekFacts(state, today), before = weekFacts(state, today, 1), names = list => list.map(t => tr(t.name)).join(', ');
  return (isHindi() ? [
    '*' + (name ? name + ' का' : 'आपके बच्चे का') + ' हफ़्ता, DailyReasoning पर*', tr(shortDate(w.from) + ' to ' + shortDate(w.to)), '',
    'पढ़ाई के दिन: 7 में से ' + w.played, 'प्रश्न: ' + w.total + (w.pct === null ? '' : ', ' + w.pct + '% सही') + (before.pct === null || w.pct === null ? '' : ' (पिछले हफ़्ते ' + before.pct + '%)'),
    w.min ? 'प्रश्नों पर समय: ' + w.min + ' मिनट' : '', w.strong.length ? 'अच्छा चल रहा है: ' + names(w.strong) : '', w.weak.length ? 'मदद चाहिए: ' + names(w.weak) : '', w.streak > 1 ? 'लगातार पढ़ाई: ' + w.streak + ' दिन' : ''
  ] : [
    '*' + (name || 'Your child') + '’s week on DailyReasoning*', shortDate(w.from) + ' to ' + shortDate(w.to), '',
    'Days studied: ' + w.played + ' of 7', 'Questions: ' + w.total + (w.pct === null ? '' : ', ' + w.pct + '% right') + (before.pct === null || w.pct === null ? '' : ' (last week ' + before.pct + '%)'),
    w.min ? 'Time on questions: ' + countOf(w.min, 'minute') : '', w.strong.length ? 'Good at: ' + names(w.strong) : '', w.weak.length ? 'Needs help with: ' + names(w.weak) : '', w.streak > 1 ? 'Streak: ' + w.streak + ' days in a row' : ''
  ]).filter((x, i) => x || i === 2).join('\n');
}
export function act(kit, view, what, param) { if (what === 'send') kit.sendText(weekText(kit.state, kit.today(), { shortDate: kit.shortDate, countOf: kit.countOf, name: kit.name() }), param); }
export function draw(kit) {
  const w = weekFacts(kit.state, kit.today()), before = weekFacts(kit.state, kit.today(), 1), name = kit.name() || 'This learner', best = Math.max(1, ...w.days.map(d => d.total));
  const diff = before.pct === null || w.pct === null ? '' : w.pct === before.pct ? 'The same as last week' : (w.pct > before.pct ? 'Up ' : 'Down ') + Math.abs(w.pct - before.pct) + ' points from last week';
  const bars = '<ol class="weekBars" aria-label="Questions on each day">' + w.days.map(d => '<li><b>' + (d.total || '') + '</b><i style="height:' + Math.round(6 + 74 * d.total / best) + 'px"' + (d.total ? ' class="on"' : '') + '></i><small>' + new Date(d.day + 'T12:00:00Z').toLocaleDateString('en', { weekday: 'short', timeZone: 'UTC' }) + '</small></li>').join('') + '</ol>';
  const topics = (title, list, ic) => list.length ? '<section><h2 class="homeH2">' + title + '</h2><ul class="resNotes">' + list.map(t => '<li>' + icon(ic) + '<span><strong>' + esc(t.name) + '</strong><small>' + t.pct + '% right in the latest answers</small></span></li>').join('') + '</ul></section>' : '';
  return '<div class="toolPage weekPage"><div class="aptHead"><h1 class="pageTitle">' + esc(name) + '’s week</h1><span class="meta">' + kit.shortDate(w.from) + ' to ' + kit.shortDate(w.to) + '</span></div><div class="toolCols"><div class="toolMain">'
    + kit.statTiles([[w.played + '/7', 'Days studied'], [String(w.total), w.total === 1 ? 'Question' : 'Questions'], [w.pct === null ? '–' : w.pct + '%', 'Right'], [String(w.min), w.min === 1 ? 'Minute' : 'Minutes']]) + (diff ? '<p class="muted">' + diff + '.</p>' : '') + bars
    + '<section class="sendBox"><h2 class="homeH2">Send it to a parent</h2><p class="muted">A short message with these numbers. You choose who gets it.</p><div class="row">' + kit.btn('toolDo:send:whatsapp', 'Send on WhatsApp', 'upload', 'primary') + kit.btn('toolDo:send:copy', 'Copy', 'copy', 'secondary') + '</div></section></div><div class="toolSide">'
    + (topics('Going well', w.strong, 'check') + topics('Needs help', w.weak, 'bulb') || '<p class="muted">Topics show here after three answers in a topic.</p>') + '</div></div></div>';
}
