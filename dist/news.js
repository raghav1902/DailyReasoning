/* Current affairs: one file a month in news/, newest month first in this list.
 *
 * To add a month: make news/2027-01.js in the same shape, add it here and to DEFERRED_ASSETS in sw.js, then run mock-test.mjs and study-tools-test.mjs.
 * An item: {day, topic, level, t, e, q, a, w, src}
 *   t headline, e two sentences that say what happened and when, q a question, a its answer, w three wrong options,
 *   each as [English, Hindi], or one string when both are written the same way. src is the page the fact was checked on.
 *   The question must still be right a year later, so it says the month or the year: never "the present chief".
 *   When a later event changes an item, correct the item too. Exams ask about the last 6 to 12 months, so drop a month after a year.
 * Only facts that a source confirms go in, and every item is written in our own words. */
import { isHindi, teach } from './i18n.js';
import dec26 from './news/2026-12.js';
import nov26 from './news/2026-11.js';
import oct26 from './news/2026-10.js';
import sep26 from './news/2026-09.js';
import aug26 from './news/2026-08.js';
import jul26 from './news/2026-07.js';

export const NEWS_TOPIC = 'Current affairs';
export const NEWS_MONTHS = [['2026-12', dec26], ['2026-11', nov26], ['2026-10', oct26], ['2026-09', sep26], ['2026-08', aug26], ['2026-07', jul26]];
export const NEWS = NEWS_MONTHS.flatMap(m => m[1]);
/* The last day the news goes up to. */
export const NEWS_UNTIL = NEWS.reduce((d, x) => x.day > d ? x.day : d, '');
/* The same items as questions, in the shape of the fact tables. */
export const newsFacts = (items = NEWS) => items.map(({ q, a, w, e, level }) => ({ topic: NEWS_TOPIC, q, a, w, e, level }));
/* Headlines are only on the page, so the fact tables do not teach them. */
export function teachNews() { if (isHindi()) for (const x of NEWS) teach(...x.t); }

/* Problems in the items, for the tests. */
export function newsProblems() {
  const bad = [], hindi = /[\u0900-\u097F]/, titles = new Set(), topics = ['National', 'World', 'Economy and banking', 'Sports', 'Awards', 'Science and defence', 'Appointments'];
  for (const [month, list] of NEWS_MONTHS) for (const x of list) {
    const at = x.day + ' ' + x.t?.[0], all = [x.q, x.a, ...x.w].flat().join(' ');
    if (!x.day.startsWith(month) || Number.isNaN(Date.parse(x.day))) bad.push(at + ': the day is not in ' + month);
    if (!topics.includes(x.topic)) bad.push(at + ': unknown topic');
    if (!hindi.test(x.t?.[1] || '')) bad.push(at + ': the headline needs Hindi');
    if (titles.has(x.t[0])) bad.push(at + ': twice'); titles.add(x.t[0]);
    if (!/^https:\/\/\S+$/.test(x.src || '')) bad.push(at + ': needs a source');
    if (/[!—]|\b(?:current|present|now|recently)\b/i.test([x.t[0], x.e[0], x.q[0], ...all.match(/!|—/g) || []].join(' ')) && !/current account|current affairs/i.test(x.e[0])) bad.push(at + ': a word that goes out of date, or a mark we do not use');
    if (!/20\d\d/.test(x.q[0]) && !/20\d\d/.test(x.e[0])) bad.push(at + ': no year');
  }
  return bad;
}
