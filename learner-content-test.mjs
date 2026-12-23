// Every learner must see content made for them: their exam, their placement tests or their class.
import assert from 'node:assert/strict';
import {examSection, planTracks, suitsTrack} from './dist/exam-plans.js';
import {examMocks, buildExamMock} from './dist/exam-mocks.js';
import {WORDS, wordPeers} from './dist/word-bank.js';
import {tracks, learningPath, defaultTrack} from './dist/learning-paths.js';
import {curriculum, chapterById} from './dist/aptitude.js';
import {getAdultWorldLevelOverride, worldPrepSummary} from './dist/world-data.js';
import {schoolLessons} from './dist/school-lessons.js';
import {placementPacksFor, PLACEMENT_PACKS} from './dist/placement-packs.js';
import {questions} from './dist/prep-questions.js';
import {trackQuestions} from './dist/track-questions.js';

const PAPER = /^(RRB Group D|RRB NTPC|CAT|NIMCET|JEE Main)\b/, SUBJECTS = ['computing', 'accounts', 'geography'];
const examTracks = tracks.filter(t => t[0] !== 'general').map(t => t[1]);
assert.deepEqual([...planTracks].sort(), [...examTracks].sort(), 'every placement and exam track needs a question plan');

const firstLevels = new Set();
for (const [goal, track] of tracks.filter(t => t[0] !== 'general')) {
  const seen = new Set(), titles = new Set(), player = {age: 22, prepGoal: goal, prepTrack: track};
  for (let world = 0; world < 12; world++) {
    const section = examSection(track, world);
    titles.add(section.title);
    assert.equal(section.questions.length, 100, track + ' section ' + world);
    for (const q of section.questions) {
      assert(q.q && q.explain && q.choices.length >= 3, track + ': ' + q.q);
      assert(Number.isInteger(q.ans) && q.choices[q.ans] !== undefined, track + ': ' + q.q);
      assert.equal(new Set(q.choices).size, q.choices.length, track + ': ' + q.q);
      assert(!/\bundefined\b|\bNaN\b/.test(q.choices.join()), track + ': ' + q.q);
      seen.add(q.q);
    }
    assert(chapterById(worldPrepSummary(world, {player}).bankId) || !worldPrepSummary(world, {player}).bankId);
  }
  assert.equal(seen.size, 1200, track + ' repeats a question');
  assert.equal(titles.size, 12, track + ' repeats a section title');
  firstLevels.add([...seen].slice(0, 100).join());
  for (const id of learningPath(player).ids) assert(chapterById(id), 'missing lesson ' + id);
  // The same question must come back each time, or saved stars would point at something else.
  assert.equal(getAdultWorldLevelOverride(501, {player}).puzzle.objective, examSection(track, 5).questions[0].q);
}
assert.equal(firstLevels.size, examTracks.length, 'two exams open with the same section');

// Questions that need a chart, passage or earlier question that is not there cannot be answered.
for (const q of [...questions, ...trackQuestions]) {
  assert(!/-Based Questions/.test(q.topic), 'no chart data: ' + q.q);
  assert(!/__\d+__|printed in bold|(provided|information) in Question \d+|from (the )?question \d+/i.test(q.q), 'missing context: ' + q.q);
  const shown = [q.q, ...q.choices, q.explain].join(' ');
  assert(!/₦|naira|(?<![A-Z])\$ ?\d/i.test(shown) || PAPER.test(q.sourceLabel), 'foreign money: ' + q.q);
  assert(!/<svg|<\/|\|\s*:?-{2,}|\)\/\(\d+\)|∈t|\\_/.test(shown), 'raw markup: ' + q.q);
  assert(!/correct (option|answer) is \(?[A-Da-d]\)?\.?$|answer key|likely typo/i.test(q.explain), 'explanation points at a letter or a key: ' + q.q);
  if (q.table) assert(q.table.rows.every(r => r.length === q.table.headers.length), 'uneven table: ' + q.q);
  // Nothing is kept that no learner can reach.
  assert(PAPER.test(q.sourceLabel) || SUBJECTS.includes(q.group) || planTracks.some(t => suitsTrack(q, t)), 'unused question: ' + q.q);
}

// Every mock must fill all its places with different questions.
for (const player of [...examTracks.map(t => ({age: 22, prepGoal: tracks.find(x => x[1] === t)[0], prepTrack: t})), ...[1, 7, 12].map(c => ({age: c + 5, schoolClass: String(c)}))]) {
  const {plan, mine, other} = examMocks(player);
  for (const set of [plan, mine, other]) {
    const asked = set.flatMap(m => { const list = buildExamMock(m.id, player).questions; assert.equal(list.length, m.questionCount, m.id + ' is short'); return list.map(q => q.q); });
    assert.equal(new Set(asked).size, asked.length, 'mocks repeat a question for ' + (player.prepTrack || 'class ' + player.schoolClass));
  }
}

// Vocabulary options are the same kind of word, so grammar does not give the answer away.
for (const kind of ['synonyms', 'antonyms', 'oneWord']) for (const entry of WORDS[kind]) assert(wordPeers(kind, entry).length >= 3, 'too few options for ' + entry[0]);

for (let grade = 1; grade <= 12; grade++) {
  const player = {age: grade + 5, schoolClass: String(grade)}, chapters = curriculum(player);
  assert(chapters.length >= 8, 'Class ' + grade + ' has too few lessons');
  assert(chapters.every(ch => !ch.id.startsWith('prep-') && (!/^class-\d/.test(ch.id) || ch.id.split('-')[1] === String(grade))), 'Class ' + grade + ' shows another learner’s lesson');
}
for (const lesson of schoolLessons) {
  const ch = chapterById(lesson.id), scored = Object.values(ch.levels).flat();
  assert.equal(scored.length, 15, lesson.id);
  assert.equal(new Set(scored.map(q => q.q)).size, 15, lesson.id + ' repeats a question');
  for (const example of ch.examples) assert(!scored.some(q => q.q === example.q), lesson.id + ' scores a worked example');
}

assert.equal(defaultTrack('placement'), 'campus');
assert.equal(defaultTrack('competitive'), '');
assert.equal(placementPacksFor('wipro')[0].company, 'Wipro NLTH');
assert.equal(placementPacksFor('campus').length, PLACEMENT_PACKS.length);
console.log(examTracks.length + ' exam tracks with 1,200 questions each and ' + schoolLessons.length + ' new class lessons passed.');
