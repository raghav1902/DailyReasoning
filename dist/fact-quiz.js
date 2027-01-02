/* Turns tables of facts into multiple-choice questions, in English and Hindi together.
 *
 * A set:   {topic, ask: [en, hi], back?: [en, hi], rows: [[a, b, level?, note?], ...]}
 *   `ask` gives b and asks for a; `back` gives a and asks for b. {x} in the sentence is the part that is given.
 *   a and b are [en, hi], or one string when both languages write it the same way.
 *   Wrong options are other answers of the same set, so every a must be wrong for every other row (and every b too when there is a `back`).
 *   `near: n` takes the wrong options from the n rows on each side, for values such as years.
 * A single: {topic, q: [en, hi], a, w: [x, y, z], e: [en, hi], level?}  a written question with its own options.
 *
 * Levels are 0 easy, 1 medium, 2 hard. */
import {seededRandom, tools} from './gen-tools.js';
import {isHindi, teach} from './i18n.js';

const both = x => Array.isArray(x) ? x : [x, x];
const fill = (s, x) => s.replace('{x}', x);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
/* An option starts with a capital. Symbols and mixed words such as kg, pH and mRNA stay as they are. */
const option = s => /^(an? [a-z]{2,}|[a-z]{3,}(?![A-Za-z0-9/(.]))/.test(s) ? cap(s) : s;

/* Gives the Hindi side of every table to the screen translator. Saved and missed questions come back as plain English text, so all of them are taught, not only the ones just asked. */
export function teachFacts(sets) {
  if (!isHindi()) return;
  for (const {s, r, back} of factIndex(sets)) {
    const set = sets[s];
    if (r < 0) { teach(...set.q); teach(...set.e); for (const x of [set.a, ...set.w]) teachOption(both(x)); continue; }
    const row = set.rows[r], text = back ? set.back : set.ask, given = both(row[back ? 0 : 1]);
    teach(cap(fill(text[0], given[0])), fill(text[1], given[1]));
    teachOption(both(row[back ? 1 : 0])); teach(...noteOf(row));
  }
}
const teachOption = ([en, hi]) => { teach(en, hi); teach(option(en), hi); };
const noteOf = row => row[3] || [0, 1].map(l => cap(both(row[1])[l]) + ': ' + both(row[0])[l] + (l ? '।' : '.'));

/* Every question a list of sets can ask, as small records. Building the words waits until one is chosen. */
export function factIndex(sets) {
  return sets.flatMap((set, s) => set.rows
    ? set.rows.flatMap((row, r) => [{s, r, back: false, level: row[2] ?? 1, topic: set.topic}, ...(set.back ? [{s, r, back: true, level: row[2] ?? 1, topic: set.topic}] : [])])
    : [{s, r: -1, back: false, level: set.level ?? 1, topic: set.topic}]);
}

/* `plain` keeps options exactly as written, for commands and code. */
export function factQuestion(sets, {s, r, back, level}, seed, plain = false) {
  const set = sets[s], t = tools(seededRandom(seed), .5);
  let q, right, wrong, note;
  if (r < 0) {
    q = set.q; right = both(set.a); wrong = set.w.map(both); note = set.e;
  } else {
    const want = back ? 1 : 0, row = set.rows[r], given = both(row[1 - want]), others = set.rows.filter((_, i) => i !== r && (!set.near || Math.abs(i - r) <= set.near));
    right = both(row[want]);
    q = (back ? set.back : set.ask).map((text, l) => cap(fill(text, given[l])));
    const names = new Set([right[0]]);
    wrong = t.shuffle(others.map(o => both(o[want]))).filter(o => !names.has(o[0]) && names.add(o[0])).slice(0, 3);
    note = noteOf(row);
  }
  if (wrong.length < 3) return null;
  const choices = t.shuffle([right, ...wrong]);
  return {q: q[0], choices: choices.map(c => plain ? c[0] : option(c[0])), ans: choices.indexOf(right), explain: note[0], topic: set.topic, level, source: 'DailyReasoning practice', sourceLabel: 'DailyReasoning practice'};
}

/* `count` questions from the sets, spread over the topics in `share` ({topic: weight}) and not seen before when possible. */
export function factSet(sets, count, {seed, skip = () => false, share = null, level = null, plain = false} = {}) {
  const rand = seededRandom(seed), index = factIndex(sets).map(x => [rand(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const topics = share || Object.fromEntries([...new Set(index.map(x => x.topic))].map(k => [k, 1])), total = Object.values(topics).reduce((a, b) => a + b, 0);
  const want = Object.entries(topics).map(([k, w]) => [k, count * w / total]), quota = new Map(want.map(([k, n]) => [k, Math.floor(n)]));
  let left = count - [...quota.values()].reduce((a, b) => a + b, 0);
  for (const [k] of want.sort((a, b) => b[1] % 1 - a[1] % 1)) { if (!left) break; quota.set(k, quota.get(k) + 1); left--; }
  const out = [], names = new Set(), perSet = new Map();
  // A fact is asked one way in a paper, and no table gives more than its turn until the others have had theirs.
  const take = (x, seenToo) => {
    const key = x.s + '/' + x.r;
    if (names.has(key)) return false;
    const q = factQuestion(sets, x, Math.floor(rand() * 0xFFFFFFFF), plain);
    if (!q || (!seenToo && skip(q))) return false;
    names.add(key); perSet.set(x.s, (perSet.get(x.s) || 0) + 1); out.push(q);
    return true;
  };
  for (const [topic, n] of quota) {
    const own = index.filter(x => x.topic === topic && (level === null || x.level === level || level === -1));
    let got = 0;
    for (const [cap, seenToo] of [[1, false], [2, false], [9, false], [9, true]]) for (const x of own) { if (got >= n) break; if ((perSet.get(x.s) || 0) < cap && take(x, seenToo)) got++; }
  }
  for (const seenToo of [false, true]) for (const x of index) { if (out.length >= count) break; take(x, seenToo); }
  return out.slice(0, count);
}

/* Problems in the tables themselves, for the tests. */
export function factProblems(sets) {
  const bad = [], hindi = /[\u0900-\u097F]/;
  sets.forEach((set, s) => {
    const at = 'set ' + s + ' (' + set.topic + ')';
    if (set.rows) {
      for (const k of ['ask', 'back']) if (set[k] && (set[k].length !== 2 || set[k].some(x => !x.includes('{x}')) || !hindi.test(set[k][1]))) bad.push(at + ': ' + k + ' needs an English and a Hindi sentence, each with {x}');
      if (!set.ask) bad.push(at + ': no ask');
      if (set.rows.length < 5) bad.push(at + ': fewer than 5 rows');
      for (const side of set.back ? [0, 1] : [0, 1]) {
        const list = set.rows.map(r => both(r[side])[0].toLowerCase());
        if (new Set(list).size !== list.length) bad.push(at + ': repeats in column ' + side + ': ' + list.filter((x, i) => list.indexOf(x) !== i).join(', '));
      }
      set.rows.forEach((r, i) => { if (r[3] && (r[3].length !== 2 || !hindi.test(r[3][1]))) bad.push(at + ' row ' + i + ': the note needs both languages'); });
    } else {
      if (!set.q || set.q.length !== 2 || !hindi.test(set.q[1])) bad.push(at + ': q needs both languages');
      if (!set.e || set.e.length !== 2 || !hindi.test(set.e[1])) bad.push(at + ': e needs both languages');
      const all = [set.a, ...(set.w || [])].map(x => both(x)[0]);
      if (all.length !== 4 || new Set(all).size !== 4) bad.push(at + ': needs four different options: ' + all.join(' | '));
    }
  });
  return bad;
}
