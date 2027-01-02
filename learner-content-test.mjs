// Every learner must see content made for them: their exam, their placement tests or their class.
import assert from 'node:assert/strict';
import {examSection, planTracks, suitsTrack} from './dist/exam-plans.js';
import {examMocks, buildExamMock} from './dist/exam-mocks.js';
import {WORDS, wordPeers} from './dist/word-bank.js';
import {tracks, learningPath, defaultTrack} from './dist/learning-paths.js';
import {curriculum, chapterById} from './dist/aptitude.js';
import {questionLevel, worldPrepSummary} from './dist/world-data.js';
import {schoolLessons} from './dist/school-lessons.js';
import {placementPacksFor, PLACEMENT_PACKS, buildPlacementDrill} from './dist/placement-packs.js';
import {originalQuestions} from './dist/original-bank.js';
import {fullBank} from './dist/practice-bank.js';
import {askedKey, markAsked, hasSeen} from './dist/question-supply.js';
import {loadFacts} from './dist/fact-banks.js';

await loadFacts(); // The awareness sections of the exam papers.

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
      seen.add(askedKey(q));
      assert(!/(matrix|table|passage) above/i.test(q.q) || q.passage || q.table, 'missing context: ' + q.q);
    }
    assert(chapterById(worldPrepSummary(world, {player}).bankId) || !worldPrepSummary(world, {player}).bankId);
  }
  assert.equal(seen.size, 1200, track + ' repeats a question');
  assert.equal(titles.size, 12, track + ' repeats a section title');
  firstLevels.add([...seen].slice(0, 100).join());
  for (const id of learningPath(player).ids) assert(chapterById(id), 'missing lesson ' + id);
  // The same question must come back each time, or saved stars would point at something else.
  assert.equal(questionLevel(1501, {player}).puzzle.objective, examSection(track, 5).questions[0].q);
}
assert.equal(firstLevels.size, examTracks.length, 'two exams open with the same section');

// Only our own questions ship: nothing copied from an exam paper, a book or a website.
const OURS = /^DailyReasoning/;
for (const q of [...originalQuestions, ...fullBank()]) {
  assert(OURS.test(q.sourceLabel || q.source), 'outside source: ' + q.q);
  assert(q.skill || originalQuestions.includes(q), q.q);
  if (q.skill && !['vectors', 'coordinate', 'calculus', 'highermath'].includes(q.skill)) assert(planTracks.some(t => suitsTrack(q, t)), 'unused question: ' + q.q);
}

// An exam level that was answered once comes back with a new question on the same topic, with its passage or table.
{
  const state = {player: {age: 22, prepGoal: 'competitive', prepTrack: 'csat'}};
  let context = 0;
  for (let id = 1; id <= 3600; id += 20) {
    const first = questionLevel(id, state).puzzle, q = {q: first.objective, passage: first.passage, table: first.table};
    if (first.passage || first.table) context++;
    markAsked(state, q); assert(hasSeen(state, q));
    assert.equal(questionLevel(id, state).puzzle.objective, first.objective);
    const again = questionLevel(id, state, {replay: true}).puzzle;
    assert.notEqual(askedKey({q: again.objective, passage: again.passage, table: again.table}), askedKey(q), 'level ' + id + ' repeats');
    assert.equal(again.title, first.title);
  }
  assert(context > 5, 'levels lost their passages');
}

// Every mock fills all its places, and taking it again brings a new paper.
for (const player of [...examTracks.map(t => ({age: 22, prepGoal: tracks.find(x => x[1] === t)[0], prepTrack: t})), ...[1, 7, 12].map(c => ({age: c + 5, schoolClass: String(c)}))]) {
  const {plan, official, original} = examMocks(player), who = player.prepTrack || 'class ' + player.schoolClass;
  for (const m of [...plan, ...(player.prepTrack === 'bank' ? [...official, ...original] : [])]) {
    const state = {};
    for (let run = 0; run < 3; run++) {
      const list = buildExamMock(m.id, player, {state, seed: run * 7919 + 1}).questions;
      assert.equal(list.length, m.questionCount, m.id + ' is short');
      assert.equal(new Set(list.map(askedKey)).size, list.length, m.id + ' repeats a question for ' + who);
      for (const q of list) { assert(!hasSeen(state, q), m.id + ' brings back: ' + q.q); markAsked(state, q); }
    }
  }
}
for (const pack of PLACEMENT_PACKS) {
  const state = {};
  for (let run = 0; run < 3; run++) for (const q of buildPlacementDrill(pack.id, {state, seed: run + 1}).questions) { assert(!hasSeen(state, q), pack.id + ' brings back: ' + q.q); markAsked(state, q); }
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
