// Levels: every exam and class has its own questions, its own sections and its own saved stars.
import assert from 'node:assert/strict';
import {bookOf, bookFor, bookQuestion, bookSectionTitle, bookLesson, bookTopics, ownBook, syncBook, allStars, puzzleStars, PUZZLES} from './dist/level-books.js';
import {examPlan} from './dist/exam-plans.js';
import {tracks} from './dist/learning-paths.js';
import {chapterById} from './dist/aptitude.js';
import {askedKey, markAsked} from './dist/question-supply.js';
import {questionLevel, worldPrepSummary} from './dist/world-data.js';
import {migrateState, mergeProfileStates, sanitizeBackupPayload} from './dist/profiles.js';

const adult = (prepGoal, prepTrack, extra = {}) => ({age: 22, prepGoal, prepTrack, learningGoal: 'aptitude', ...extra});
const pupil = c => ({age: c + 5, schoolClass: String(c), learningGoal: 'balanced'});

// 1. No question twice in a book, every one can be answered, and every section leads to a real lesson.
const keys = [...tracks.map(t => t[1]), ...Array.from({length: 12}, (_, i) => 'class-' + (i + 1))], openings = new Set();
let total = 0;
for (const key of keys) {
  const book = bookOf(key), seen = new Set(), titles = new Set();
  assert.equal(book.total, key.startsWith('class-') ? 1600 : 3600, key);
  for (let id = 1; id <= book.total; id++) {
    const q = bookQuestion(book, id), where = key + ' ' + id + ': ' + q?.q;
    assert(q?.q && q.explain && q.topic, where);
    assert(q.choices.length >= 4 && new Set(q.choices.map(String)).size === q.choices.length && q.choices[q.ans] !== undefined, where);
    assert(!/\bundefined\b|\bNaN\b|\[object/.test([q.q, ...q.choices, q.explain].join()), where);
    assert(!/(matrix|table|passage) above/i.test(q.q) || q.passage || q.table, where);
    seen.add(askedKey(q));
  }
  assert.equal(seen.size, book.total, key + ' repeats a question');
  for (let s = 0; s < book.count; s++) {
    titles.add(bookSectionTitle(book, s));
    assert(chapterById(bookLesson(book, s)), key + ' section ' + s + ' has no lesson');
    assert(bookTopics(book, s), key + ' section ' + s + ' does not say what is inside');
  }
  assert.equal(titles.size, book.count, key); assert(!titles.has(''), key);
  openings.add(bookQuestion(book, 1).q + bookQuestion(book, 2).q + bookQuestion(book, 3).q);
  total += seen.size;
}
assert.equal(openings.size, keys.length, 'two books open with the same questions');
assert.equal(bookQuestion(bookOf('bank'), 0), null); assert.equal(bookQuestion(bookOf('bank'), 3601), null); assert.equal(bookQuestion(bookOf(PUZZLES), 1), null);
// Later stages are harder than the first.
const levelOfStage = n => { let sum = 0; for (let s = 0; s < 12; s++) for (let i = 1; i <= 100; i++) sum += bookQuestion(bookOf('government'), s * 300 + n * 100 + i).difficulty; return sum; };
assert(levelOfStage(0) < levelOfStage(1) && levelOfStage(1) < levelOfStage(2));

// 2. Everyone gets the levels made for them, and can still switch to the puzzles.
for (const [goal, track] of tracks) {
  const state = {player: adult(goal, track)};
  assert.equal(ownBook(state), track); assert.equal(bookFor(state).key, goal === 'general' ? PUZZLES : track);
  assert.equal(bookFor({...state, levelBook: 'questions'}).key, track); assert.equal(bookFor({...state, levelBook: 'puzzles'}).key, PUZZLES);
}
for (let c = 1; c <= 12; c++) assert.equal(bookFor({player: pupil(c)}).key, 'class-' + c);
assert.equal(bookFor({player: {}}).key, PUZZLES); assert.equal(bookFor({player: adult('placement', 'campus', {learningGoal: 'brain'})}).key, PUZZLES);
assert.equal(worldPrepSummary(0, {player: pupil(5)}).trackLabel, 'Class 5'); assert.equal(worldPrepSummary(8, {player: pupil(5)}), null);
assert(questionLevel(1600, {player: pupil(5)}) && !questionLevel(1601, {player: pupil(5)}));
{
  // A finished level comes back with a new question.
  const state = {player: pupil(7)}, first = questionLevel(250, state).puzzle.objective;
  markAsked(state, bookQuestion(bookOf('class-7'), 250)); assert.equal(questionLevel(250, state).puzzle.objective, first); assert.notEqual(questionLevel(250, state, {replay: true}).puzzle.objective, first);
}

// 3. Stars belong to one exam. Changing exam starts fresh, and coming back finds everything as it was.
{
  const state = {player: adult('placement', 'campus'), stars: {}, clean: {}, last: 1};
  syncBook(state); state.stars[1] = 3; state.stars[2] = 2; state.last = 3; assert(!syncBook(state));
  state.player = adult('competitive', 'government'); assert(syncBook(state)); assert.deepEqual(state.stars, {}); assert.equal(state.last, 1);
  state.stars[1] = 1; state.levelBook = 'puzzles'; syncBook(state); assert.deepEqual(state.stars, {}); state.stars[700] = 2;
  assert.equal(allStars(state).length, 4); assert.deepEqual(puzzleStars(state), {700: 2});
  state.levelBook = ''; state.player = adult('placement', 'campus'); syncBook(state);
  assert.deepEqual(state.stars, {1: 3, 2: 2}); assert.equal(state.last, 3); assert.deepEqual(puzzleStars(state), {700: 2}); assert.equal(allStars(state).length, 4);
  // It survives saving, a backup and a merge with a copy that has another exam open.
  const saved = migrateState(JSON.parse(JSON.stringify(state)), '2026-12-28'); assert.equal(saved.book, 'campus'); assert.deepEqual(saved.stars, state.stars); assert.deepEqual(saved.books, state.books);
  assert.deepEqual(sanitizeBackupPayload(JSON.parse(JSON.stringify(state))).books, state.books);
  const other = structuredClone(saved); other.player = adult('competitive', 'government'); syncBook(other); other.stars[2] = 3; other.offlineMeta = {updatedAt: 9};
  const merged = mergeProfileStates({...saved, stars: {...saved.stars, 5: 1}}, other);
  assert.equal(merged.book, 'government'); assert.deepEqual(merged.stars, {1: 1, 2: 3}); assert.deepEqual(merged.books.campus.stars, {1: 3, 2: 2, 5: 1}); assert.deepEqual(merged.books.puzzles.stars, {700: 2});
  assert.deepEqual(migrateState({book: '__proto__', books: {'__proto__': {stars: {1: 3}}, bank: {stars: {1: 9, 4: 2, 99999: 1}}, BAD: 1}}, '2026-12-28').books, {bank: {stars: {4: 2}, clean: {}, last: 1}});
}

// 4. Stars from before stay on the same question, or on the same puzzle.
{
  const old = {player: adult('competitive', 'bank'), stars: {1: 3, 100: 2, 101: 1, 1200: 3}, clean: {101: true}, last: 102};
  syncBook(old); assert.equal(old.book, 'bank'); assert.deepEqual(old.stars, {1: 3, 100: 2, 301: 1, 3400: 3}); assert.deepEqual(old.clean, {301: true}); assert.equal(old.last, 302);
  const plan = examPlan('bank'); assert.equal(bookQuestion(bookOf('bank'), 301).q, plan[1].questions[0].q); assert.equal(bookQuestion(bookOf('bank'), 3400).q, plan[11].questions[99].q);
  const kid = {player: pupil(6), stars: {1: 3, 250: 2}, clean: {}, last: 251}; syncBook(kid);
  // Puzzle sections grew from 100 to 500: level 50 of the third section is still level 50 of the third section.
  assert.equal(kid.book, PUZZLES); assert.deepEqual(kid.stars, {1: 3, 1050: 2}); assert.equal(kid.last, 1051); syncBook(kid); assert.deepEqual(kid.stars, {1: 3, 1050: 2});
  kid.levelBook = 'questions'; syncBook(kid); assert.equal(kid.book, 'class-6'); assert.deepEqual(puzzleStars(kid), {1: 3, 1050: 2});
  // A save whose puzzles were not open, a backup, and a merge with a tab that still runs the old version.
  const shelved = {player: adult('placement', 'campus'), book: 'campus', stars: {7: 3}, clean: {}, last: 8, books: {puzzles: {stars: {101: 1, 1200: 3}, clean: {101: true}, last: 102}}};
  const moved = migrateState(structuredClone(shelved), '2026-12-28'); syncBook(moved);
  assert.deepEqual(puzzleStars(moved), {501: 1, 5600: 3}); assert.deepEqual(moved.books.puzzles.clean, {501: true}); assert.equal(moved.books.puzzles.last, 502); assert.deepEqual(moved.stars, {7: 3});
  const again = migrateState(JSON.parse(JSON.stringify(moved)), '2026-12-28'); syncBook(again); assert.deepEqual(puzzleStars(again), {501: 1, 5600: 3});
  assert.deepEqual(mergeProfileStates(moved, structuredClone(shelved)).books.puzzles.stars, {501: 1, 5600: 3}); assert.deepEqual(mergeProfileStates(structuredClone(shelved), moved).books.puzzles.stars, {501: 1, 5600: 3});
}
console.log(total.toLocaleString('en') + ' question levels in ' + keys.length + ' exams and classes passed: none repeats inside its exam or class, and stars are kept for each one.');
