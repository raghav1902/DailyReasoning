// Which levels a learner sees. Every exam, every class and the brain puzzles is a "book" of its own:
// its own sections, its own questions and its own saved stars.
import {learningPath, learnerAge} from './learning-paths.js';
import {examPlan, examSectionTitle, examReference, hasPlan, planQuestion, skillOf, SKILL_NAMES} from './exam-plans.js';
import {chapterById} from './aptitude.js';
import {SCHOOL} from './school-generators.js';
import {askedKey, makeQuestion} from './question-supply.js';
import {SKILL_GROUP} from './practice-bank.js';
import {hash} from './engine.js';

export const PUZZLES = 'puzzles';
export const SECTION_SIZE = {exam: 300, school: 200, puzzles: 100};
const STAGES = {exam: ['Core', 'Exam level', 'Challenge'], school: ['Learn', 'Challenge'], puzzles: ['']};
const isGrade = key => /^class-\d+$/.test(key);
const typeOf = key => key === PUZZLES ? 'puzzles' : isGrade(key) ? 'school' : 'exam';
export const sectionSize = key => SECTION_SIZE[typeOf(key || PUZZLES)];

/* The question levels made for this learner: their class, their exam, or their daily practice. Empty when nothing is chosen yet. */
export function ownBook(state) {
  const player = state?.player || {}, age = learnerAge(player);
  if (age == null) return '';
  if (age < 18) return learningPath(player) ? 'class-' + Number(player.schoolClass) : '';
  if (state.profile === 'kids') return '';
  return hasPlan(player.prepTrack) ? player.prepTrack : player.prepGoal === 'general' ? 'daily-logic' : 'campus';
}
/* Everyday learners and those who asked for brain games start with puzzles; everyone else starts with their questions. */
const startsWithPuzzles = state => state.player?.learningGoal === 'brain' || state.player?.prepGoal === 'general';

/* The lessons of a class, without its revision set, which only repeats the others. */
const classLessons = key => learningPath({age: Number(key.slice(6)) + 5, schoolClass: key.slice(6)}).ids.filter(id => SCHOOL[id] && !id.endsWith('-revision'));

export function bookOf(key) {
  const type = typeOf(key), size = SECTION_SIZE[type], count = type === 'school' ? classLessons(key).length : 12;
  return {key, type, size, count, total: size * count, stages: STAGES[type]};
}
export function bookFor(state) {
  const questions = ownBook(state), want = state?.levelBook || (startsWithPuzzles(state || {}) ? PUZZLES : 'questions');
  return bookOf(questions && want === 'questions' ? questions : PUZZLES);
}

/* ---------- Class levels ---------- */
const TIER = i => i < 60 ? 0 : i < 130 ? 1 : 2, made = new Map();
const DIGEST = 0x9E3779B1;
/* Made in order, 20 at a time and only as far as they are needed, so opening a class is quick on a small phone. */
function classQuestion(key, section, local) {
  const id = key + ':' + section, lessons = classLessons(key), makers = SCHOOL[lessons[section]];
  if (!made.has(id)) {
    // Two lessons that share a kind of maker split its questions, so no question appears twice in a class.
    const owners = makers.map(m => lessons.map((l, i) => SCHOOL[l].some(x => String(x) === String(m)) ? i : -1).filter(i => i >= 0));
    made.set(id, {out: [], used: new Set(), seed: hash(id), owners});
  }
  const part = made.get(id), upTo = Math.min(SECTION_SIZE.school, Math.ceil((local + 1) / 20) * 20);
  for (let i = part.out.length; i < upTo; i++) {
    let q = null;
    for (let tries = 0; tries < 1500 && !q; tries++) {
      part.seed = (part.seed + DIGEST) >>> 0;
      const m = (i + Math.floor(tries / 40)) % makers.length, tier = tries < 300 ? TIER(i) : (TIER(i) + 1 + Math.floor(tries / 150)) % 3, next = makeQuestion(makers[m], part.seed, tier);
      if (!next) continue;
      const k = askedKey(next);
      if (part.used.has(k) || part.owners[m][hash(k) % part.owners[m].length] !== section) continue;
      part.used.add(k); q = {...next, difficulty: tier + 1};
    }
    if (!q) throw new Error('Not enough questions for ' + lessons[section]);
    part.out.push(q);
  }
  return part.out[local];
}

/* ---------- One place to ask about a section or a level ---------- */
export function bookSectionTitle(book, section) {
  if (book.type === 'exam') return examSectionTitle(book.key, section);
  return book.type === 'school' ? chapterById(classLessons(book.key)[section])?.title || '' : '';
}
const TRACK_LESSON = {num:'number-system', simplify:'number-system', percent:'percentages', profit:'profit-loss', interest:'interest', ratio:'ratios', average:'averages', mixture:'mixtures', timework:'time-work', tsd:'tsd', algebra:'algebra',
  geometry:'geometry', trig:'geometry', prob:'probability', stats:'data-interpretation', di:'data-interpretation', series:'number-series', coding:'coding-directions', direction:'coding-directions', blood:'coding-directions', calendar:'clocks-calendars',
  syllogism:'deduction', inequality:'deduction', ranking:'deduction', ds:'data-sufficiency', vocab:'word-relations', usage:'word-relations', grammar:'grammar-spot', jumble:'para-jumbles', reading:'reading-comp', spatial:'spatial-mirror'};
/* The lesson that teaches a section, so a learner can study it outside the levels. */
export function bookLesson(book, section) {
  if (book.type === 'puzzles') return '';
  if (book.type === 'school') return classLessons(book.key)[section];
  const skill = examPlan(book.key)[section].skills[0];
  if (['computing', 'accounts', 'geography'].includes(skill)) return 'prep-' + skill;
  if (['daily-logic', 'everyday-verbal'].includes(book.key)) return TRACK_LESSON[skill] || '';
  const group = SKILL_GROUP[skill], sub = group === 'verbal' ? 'verbal' : group === 'logic' || skill === 'spatial' ? 'logic' : 'quant';
  return book.key === 'ailet' && sub === 'quant' ? 'prep-logic-ailet' : 'prep-' + sub + '-' + book.key;
}
export function bookTopics(book, section) {
  if (book.type === 'exam') return examPlan(book.key)[section].skills.slice(0, 3).map(s => SKILL_NAMES[s]).join(', ');
  return book.type === 'school' ? chapterById(classLessons(book.key)[section])?.keyIdea || '' : '';
}
export const bookReference = book => book.type === 'school' ? 'Class ' + book.key.slice(6) + ' topics' : examReference(book.key);
export function bookQuestion(book, id) {
  if (!Number.isInteger(id) || id < 1 || id > book.total || book.type === 'puzzles') return null;
  const section = Math.floor((id - 1) / book.size), local = (id - 1) % book.size;
  const q = book.type === 'exam' ? planQuestion(book.key, section, local) : classQuestion(book.key, section, local);
  return book.type === 'exam' ? q : {...q, topic: bookSectionTitle(book, section)};
}
/* What to draw a new question from when a level is played again. */
export const bookMakers = (book, id, q) => book.type === 'exam' ? [skillOf(q)] : SCHOOL[classLessons(book.key)[Math.floor((id - 1) / book.size)]];
const AXIS = {quant: 'math', logic: 'logic', verbal: 'words', visual: 'visual', subjects: 'logic'};
export const bookAxis = (book, section) => AXIS[chapterById(bookLesson(book, section))?.pillar] || 'math';

/* ---------- Saved stars ---------- */
const moveIds = (map, from, to) => Object.fromEntries(Object.entries(map || {}).map(([id, v]) => [Math.floor((id - 1) / from) * to + (id - 1) % from + 1, v]));
const moveId = (id, from, to) => Math.floor((id - 1) / from) * to + (id - 1) % from + 1;
/* Puts the stars of the chosen book in state.stars and keeps the others in state.books. Safe to call at any time. */
export function syncBook(state) {
  state.books ??= {};
  if (!state.book && Object.keys(state.stars || {}).length) {
    // Before books there was one list for everything. It belongs to whatever the learner was doing then.
    const age = learnerAge(state.player || {}), exam = age != null && age >= 18 && state.profile !== 'kids' && !startsWithPuzzles(state);
    if (exam) {
      state.book = ownBook(state);
      state.stars = moveIds(state.stars, 100, SECTION_SIZE.exam); state.clean = moveIds(state.clean, 100, SECTION_SIZE.exam); state.last = moveId(state.last || 1, 100, SECTION_SIZE.exam);
    } else { state.book = PUZZLES; if (!startsWithPuzzles(state)) state.levelBook = PUZZLES; }
  }
  const {key} = bookFor(state);
  if (state.book === key) return false;
  if (state.book) state.books[state.book] = {stars: state.stars || {}, clean: state.clean || {}, last: state.last || 1};
  const next = state.books[key] || {};
  delete state.books[key];
  state.stars = next.stars || {}; state.clean = next.clean || {}; state.last = next.last || 1;
  state.book = key; state.session = null;
  return true;
}
/* Every star of every book: rank, badges and the profile count them all. */
export const allStars = state => [state.stars || {}, ...Object.values(state.books || {}).map(b => b.stars || {})].flatMap(m => Object.values(m));
export const puzzleStars = state => (!state.book || state.book === PUZZLES ? state.stars : state.books?.[PUZZLES]?.stars) || {};
