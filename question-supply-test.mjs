// The question supply: enough questions, correct answers, and nothing asked twice.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {GENERATORS, generateQuestion} from './dist/exam-generators.js';
import {fullBank, BANK_TOTAL, SKILL_GROUP} from './dist/practice-bank.js';
import {makeQuestion, freshLessonSet, freshMix, smartSet, adaptNext, readyTier, markAsked, hasSeen, askedCount, askedKey, canGenerate} from './dist/question-supply.js';
import {SCHOOL} from './dist/school-generators.js';
import {allChapters, curriculum} from './dist/aptitude.js';
import {tracks} from './dist/learning-paths.js';

import {recordTopicAttempt, strengthOf, enqueueMissedQuestion, resolveReviewedQuestion, listReviewQueue, upcomingReviews} from './dist/learning-engine.js';
import {originalQuestions} from './dist/original-bank.js';

const BAD = /\bundefined\b|\bNaN\b|\[object|Infinity|\$\{|\s{2,}|\.\.(?!\.)|…\.|\?\?/;
const problems = [];
const check = (q, where) => {
  // A shown program is indented on purpose.
  const shown = [q.q, ...q.choices, q.explain, ...(q.passage && !q.passage.startsWith('CODE\n') ? [q.passage] : [])].map(String), bad = (why) => problems.push(`${where}: ${why}: ${q.q.slice(0, 160)} | ${q.choices.join(' / ')} | ${q.explain}`);
  if (q.choices.length !== 4 || new Set(q.choices.map(c => String(c).trim().toLowerCase())).size !== 4) bad('options are not four different ones');
  if (!Number.isInteger(q.ans) || q.ans < 0 || q.ans > 3) bad('no answer');
  if (shown.some(x => BAD.test(x.replace(/\n\n/g, ' ')) || !x.trim())) bad('broken text');
  if (q.table && !q.table.rows.every(r => r.length === q.table.headers.length)) bad('uneven table');
};

// 1. Every question type, many seeds: well formed, and the second calculation agrees where there is one.
let made = 0, verified = 0;
for (const [skill, list] of Object.entries(GENERATORS)) {
  // Programs are asked only in the company mocks (pseudo-test.mjs runs each one), so they are not in the numbered bank.
  assert(SKILL_GROUP[skill] || skill === 'pseudo', skill + ' has no group');
  const topics = new Set();
  for (let i = 0; i < list.length * 150; i++) {
    const q = generateQuestion(skill, i * 2654435761 % 4294967296, i % 11 / 10, true, {check: true});
    if (!q) continue;
    made++; topics.add(q.topic); check(q, skill);
    if (q.verify) { verified++; if (!q.verify()) problems.push(`${skill}: second calculation disagrees: ${q.q} → ${q.choices[q.ans]}`); }
  }
  assert(topics.size, skill + ' makes nothing');
}
for (const [id, makers] of Object.entries(SCHOOL)) for (const [m, maker] of makers.entries()) {
  let ok = 0;
  for (let i = 0; i < (id.endsWith('revision') ? 15 : 120); i++) { const q = makeQuestion(maker, i * 7919 + m, i % 3); if (q) { ok++; made++; check(q, id); } }
  assert(ok, id + ' maker ' + m + ' makes nothing');
}
assert.equal(problems.length, 0, problems.length + ' bad questions\n' + [...new Map(problems.map(p => [p.slice(0, 70).replace(/\d+/g, '#'), p])).values()].slice(0, 40).join('\n'));

// 2. The numbered bank holds what it promises, with no repeats and a fair spread of answers.
const bank = fullBank(), spread = [0, 0, 0, 0];
assert.equal(bank.length, BANK_TOTAL);
assert(bank.length >= 5000, 'only ' + bank.length + ' numbered questions');
assert.equal(new Set(bank.map(askedKey)).size, bank.length, 'the bank repeats a question');
bank.forEach(q => spread[q.ans]++);
assert(Math.max(...spread) - Math.min(...spread) < bank.length * .06, 'answers lean to one letter: ' + spread);

// 3. Playing for months never brings a question back.
const lessons = allChapters().filter(ch => canGenerate(ch.id));
for (const ch of lessons) {
  const state = {}, sets = /jumble|reading/.test(ch.id) ? 12 : 24; let again = 0;
  for (let i = 0; i < sets; i++) {
    const set = freshLessonSet(state, ch, {tier: i % 3 + 1, count: 5, seed: i * 104729 + 7, firstTry: i < 3});
    assert.equal(set.length, 5, ch.id + ' gave a short set');
    assert.equal(new Set(set.map(askedKey)).size, 5, ch.id + ' repeats inside a set');
    for (const q of set) { if (hasSeen(state, q)) again++; markAsked(state, q); }
  }
  assert.equal(again, 0, `${ch.id} repeated ${again} of ${sets * 5} questions`);
}
for (const player of [...tracks.map(t => ({age: 22, prepGoal: t[0], prepTrack: t[1]})), ...Array.from({length: 12}, (_, i) => ({age: i + 6, schoolClass: String(i + 1)}))]) {
  const state = {}, chapters = curriculum(player); let n = 0;
  assert(chapters.length && chapters.every(ch => canGenerate(ch.id)), 'a lesson cannot make new questions: ' + chapters.filter(ch => !canGenerate(ch.id)).map(ch => ch.id));
  for (let i = 0; i < 20; i++) for (const q of freshMix(state, chapters, {count: 20, tier: [1, 2, 3], seed: i * 7919 + 3})) { assert(!hasSeen(state, q), 'mixed practice repeated: ' + q.q); markAsked(state, q); n++; }
  assert.equal(n, 400);
}

// 4. Today's set: weak topics come first, at the learner's level, and it never repeats either.
{
  const chapters = curriculum({age: 22, prepGoal: 'placement', prepTrack: 'campus'}), weak = chapters[2], strong = chapters[0];
  const state = {topicStats: {['ch:' + weak.id]: {attempts: 10, correct: 3, lastAt: 9e12}, ['ch:' + strong.id]: {attempts: 20, correct: 19, lastAt: 9e12}}};
  assert.equal(readyTier(state, weak), 1); assert.equal(readyTier(state, strong), 3); assert.equal(readyTier(state, chapters[5]), 1);
  for (let i = 0; i < 30; i++) {
    const set = smartSet(state, chapters, {count: 10, seed: i * 31 + 1});
    assert.equal(set.length, 10); assert.equal(set.filter(q => q.chapterId === weak.id).length, 2, 'a weak topic gets two questions');
    for (const q of set) { assert(!hasSeen(state, q), 'today’s set repeated: ' + q.q); markAsked(state, q); }
  }
  assert.equal(smartSet({}, [chapters[0]], {count: 10}).length, 10); assert.equal(smartSet({}, [], {count: 10}).length, 0);
}

// 5. The memory of answered questions stays small.
const big = {}; for (let i = 0; i < 7000; i++) markAsked(big, {q: 'q' + i});
assert.equal(askedCount(big), 6000); assert(!hasSeen(big, {q: 'q0'})); assert(hasSeen(big, {q: 'q6999'}));
assert(JSON.stringify(big.asked).length < 70000);

// 6. Picking an option by its size must not work: the right number is the smallest, second, third and largest about equally often.
const place = q => { const v = q.choices.map(c => parseFloat(String(c).replace(/[₹,%]/g, '').replace('−', '-'))); return v.every(Number.isFinite) && new Set(v).size === 4 ? [...v].sort((a, b) => a - b).indexOf(v[q.ans]) : -1; };
for (const [name, list] of [['numbered bank', bank], ['lesson levels', allChapters().filter(ch => !ch.questionTotal).flatMap(ch => Object.values(ch.levels || {}).flat())], ['original questions', originalQuestions]]) {
  const by = [0, 0, 0, 0]; list.map(place).filter(x => x >= 0).forEach(x => by[x]++);
  const total = by.reduce((a, b) => a + b, 0);
  assert(total > 300 && Math.max(...by) / total < .36 && Math.min(...by) / total > .15, name + ' can be guessed from size: ' + by);
}

// 7. The level follows the learner, and the strength score follows the latest answers.
{
  const ch = curriculum({age: 22, prepGoal: 'placement', prepTrack: 'campus'})[0], state = {}, key = 'ch:' + ch.id, answer = (isCorrect, tier) => recordTopicAttempt(state, {topicKey: key, isCorrect, tier}), strength = () => strengthOf(state.topicStats[key]);
  assert.equal(strengthOf(undefined), null);
  for (let i = 0; i < 3; i++) answer(true, 1); assert.equal(readyTier(state, ch), 2);
  for (let i = 0; i < 3; i++) answer(true, 2); assert.equal(readyTier(state, ch), 3);
  answer(false, 3); assert.equal(readyTier(state, ch), 3, 'one slip is not a drop'); answer(false, 3); assert.equal(readyTier(state, ch), 2);
  const low = strength(); for (let i = 0; i < 6; i++) answer(true, 3); assert(strength() > low + 20); assert(strength() <= 100);
  const set = freshMix(state, [ch], {count: 4, tier: 1, seed: 5}), before = askedKey(set[1]);
  assert(set.every(q => q.tier === 1)); assert(adaptNext(state, set, 1, () => ch)); assert.equal(set[1].tier, 3); assert.notEqual(askedKey(set[1]), before); assert(!adaptNext(state, set, 1, () => ch));
}

// 8. A missed question comes back after 3, 10 and 30 days, starts again when missed, and leaves once it is learned.
{
  const q = bank[0], DAY = 864e5, state = {}; let now = 1.8e12;
  enqueueMissedQuestion(state, q, {now}); assert.equal(listReviewQueue(state, now).length, 1);
  for (const gap of [3, 10, 30]) {
    assert(!resolveReviewedQuestion(state, q, true, now).learned); assert.equal(listReviewQueue(state, now).length, 0); assert.equal(upcomingReviews(state, now).length, 1);
    assert.equal(listReviewQueue(state, now + (gap - 1) * DAY).length, 0); now += gap * DAY; assert.equal(listReviewQueue(state, now).length, 1);
  }
  const again = structuredClone(state); resolveReviewedQuestion(again, q, false, now); assert.equal(listReviewQueue(again, now).length, 1); assert.equal(Object.values(again.reviewQueue)[0].step, 0);
  assert(resolveReviewedQuestion(state, q, true, now).learned); assert.equal(Object.keys(state.reviewQueue).length, 0);
}

// 9. A solution is shown step by step, and a step never ends in the middle of a sum.
{
  const src = fs.readFileSync(new URL('./dist/app.js', import.meta.url), 'utf8').replace(/\r/g, '');
  const render = new Function('const esc = String, tr = String;\n' + src.slice(src.indexOf('function splitBalancedSentences'), src.indexOf('function showWinModal')) + '\nreturn renderMethod')();
  const texts = new Set([...bank, ...originalQuestions, ...allChapters().flatMap(c => Object.values(c.levels).flat())].map(q => q.explain).filter(Boolean));
  const cut = [...texts].filter(t => { const parts = render(t).split(/<\/li>|<br>/).map(x => x.replace(/<[^>]+>/g, '').trim()).filter(Boolean); return parts.some((x, i) => i < parts.length - 1 && /[=+−×÷–(,-]$/.test(x)); });
  assert(texts.size > 3000, 'only ' + texts.size + ' solutions read'); assert.deepEqual(cut.slice(0, 5), []);
}

console.log(`${made} generated questions checked, ${verified} answers confirmed by a second method. Numbered bank: ${bank.length}. No repeats across ${lessons.length} lessons and ${tracks.length + 12} plans.`);
