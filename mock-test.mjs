// The long papers: right length, right parts, no repeats, and the clocks and marks of each section.
import assert from 'node:assert/strict';
import {loadFacts, GA, TECH, needsFacts} from './dist/fact-banks.js';
import {factProblems, factIndex} from './dist/fact-quiz.js';
import {OFFICIAL_PATTERNS} from './dist/mock-patterns.js';
import {examMocks, buildExamMock} from './dist/exam-mocks.js';
import {PLACEMENT_PACKS, buildPlacementDrill} from './dist/placement-packs.js';
import {askedKey, markAsked} from './dist/question-supply.js';
import {setUpParts, isLockedPaper, canOpen, lastPart, endOfRun, nextPart, partReport, paperMarks} from './dist/mock-sections.js';

await loadFacts();
assert.deepEqual(factProblems(GA), [], 'General awareness tables');
assert.deepEqual(factProblems(TECH), [], 'Technical tables');
assert(factIndex(GA).length >= 1000, 'Too few awareness questions: ' + factIndex(GA).length);

const sound = (id, questions, count) => {
  assert.equal(questions.length, count, id + ' length');
  assert.equal(new Set(questions.map(askedKey)).size, count, id + ' repeats a question');
  for (const q of questions) assert(q.q && q.choices?.length >= 4 && new Set(q.choices).size === q.choices.length && q.choices[q.ans] !== undefined && q.explain, id + ' bad question: ' + q.q);
};
const student = {age: 22, prepGoal: 'competitive', prepTrack: 'government'};

// 1. Every exam pattern and every company paper, several times over.
for (const p of OFFICIAL_PATTERNS) for (const seed of [1, 2, 3]) {
  const {pack, questions} = buildExamMock('official-' + p.id, student, {seed});
  sound(p.id, questions, p.totalQuestions);
  let at = 0;
  for (const s of p.sections) { assert(questions.slice(at, at + s.count).every(q => q.sectionName === s.name), p.id + ': ' + s.name + ' is out of place'); at += s.count; }
  assert.equal(pack.sections.length, p.sections.length);
}
for (const p of PLACEMENT_PACKS) for (const seed of [1, 2]) sound(p.id, buildPlacementDrill(p.id, {seed}).questions, p.questionCount);
for (const m of examMocks(student).awareness) { assert(needsFacts(m)); sound(m.id, buildExamMock(m.id, student, {seed: 3}).questions, m.questionCount); }

// 2. A paper called a full mock has the length of a real one; every SSC and railway paper asks general awareness or science.
for (const p of PLACEMENT_PACKS) if (/full mock/i.test(p.title)) assert(p.questionCount >= 50 && p.parSec >= 45 * 60, p.id + ' is too short to be called a full mock');
for (const p of OFFICIAL_PATTERNS) if (/^(ssc|rrb)/.test(p.id)) assert(needsFacts(p), p.id + ' has no general awareness');

// 3. Questions already answered stay out of the next paper.
const state = {};
const first = buildExamMock('official-ssc-cgl-t1', student, {state, seed: 7}).questions;
first.forEach(q => markAsked(state, q));
const second = buildExamMock('official-ssc-cgl-t1', student, {state, seed: 8}).questions, old = new Set(first.map(askedKey));
assert.equal(second.filter(q => old.has(askedKey(q))).length, 0, 'A second paper repeats the first');

// 4. Section clocks: a finished section stays closed, and the next one starts with its own time.
const tcs = buildPlacementDrill('tcs-nqt-mock-1', {seed: 1});
const ds = setUpParts({questions: tcs.questions, index: 0, answers: [], qTimes: [], examMode: true, parSec: tcs.pack.parSec, startTime: 1000, positiveMarks: 1, negative: 0}, tcs.pack);
assert(isLockedPaper(ds)); assert.equal(ds.parts.length, 4); assert.equal(ds.parSec, 25 * 60);
assert.equal(canOpen(ds, 0), true); assert.equal(canOpen(ds, 20), false);
ds.index = 19; assert.equal(endOfRun(ds), true); assert.equal(lastPart(ds), false);
assert.equal(nextPart(ds, 1000 + 600000), true);
assert.equal(ds.index, 20); assert.equal(ds.spent, 600); assert.equal(ds.startTime, 601000); assert.equal(canOpen(ds, 0), false);
nextPart(ds, 601000 + 9e6); assert.equal(ds.spent, 600 + 25 * 60, 'A section cannot use more than its own time');
nextPart(ds, 9e9); assert.equal(lastPart(ds), true); assert.equal(nextPart(ds, 9e9), false);

// 5. Marks: SSC CGL gives 2 and takes 0.5. Study mode takes nothing.
const cgl = buildExamMock('official-ssc-cgl-t1', student, {seed: 2});
const sat = examMode => setUpParts({questions: cgl.questions, index: 0, answers: cgl.questions.map((q, i) => i < 10 ? q.ans : i < 14 ? (q.ans + 1) % q.choices.length : null), qTimes: [], examMode, parSec: 3600, startTime: 0}, cgl.pack);
assert.equal(paperMarks(sat(true)).marks, 18); assert.equal(paperMarks(sat(true)).full, 200); assert.equal(paperMarks(sat(false)).marks, 20);
assert.deepEqual((({right, wrong, left}) => ({right, wrong, left}))(partReport(sat(true))[0]), {right: 10, wrong: 4, left: 11});
console.log(`Long papers: ${OFFICIAL_PATTERNS.length} exam patterns, ${PLACEMENT_PACKS.length} company papers, ${factIndex(GA).length} awareness and ${factIndex(TECH).length} technical questions passed.`);
