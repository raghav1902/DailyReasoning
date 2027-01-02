import {learnerAge,learningPath} from './learning-paths.js';
import {bookFor,bookSectionTitle,bookLesson,bookTopics,bookReference,bookQuestion,bookMakers,bookAxis} from './level-books.js';
import {mechanics} from './engine.js';
import {PUZZLE_SECTION, puzzleLevel, puzzlePlan} from './puzzle-levels.js';
import {hasSeen,inLanguage,isEnglish,makeSet} from './question-supply.js';

/**
 * Age-aware Worlds & Puzzle-Type Registry.
 * - Below 18 (kids / school learners): keeps all 84 game-type mechanics & campaign puzzles.
 * - Above 17: filters out kid-oriented puzzle types.
 * - Question levels (level-books.js) are made for the learner's own exam or class.
 */

export const KID_ONLY_MECHANICS = {
  1: [0, 1, 4],       // Patterns: Shape Sequence, Colour Rhythm, Mirror Garden
  2: [0],             // Grids: Pocket Sudoku (4x4 intro)
  4: [0, 4, 5],       // Recall: Matching Pairs, Colour Memory, Object Recognition
  5: [2, 3],          // Geometry: Silhouette Pairs, Mosaic Tiles
  6: [0, 2],          // Circuits: Domino Trail, Pipe Workshop
  7: [0],             // Labyrinths: Garden Maze
  8: [3],             // Sequences: Colour Shelves
  10: [0, 2, 5],      // Lexicon: Missing Letter, Opposite Match, Alphabet Order
  11: [0, 2, 5]       // Focus: Odd One Out, Fraction Match, Change Maker
};

export function isAdultPrepLearner(state) {
  if (!state || state.profile === 'kids') return false;
  const age = learnerAge(state.player);
  return age != null && age >= 18;
}

export function isAdultExamMode(state) {
  return isAdultPrepLearner(state) && state.player?.prepGoal !== 'general' && state.player?.learningGoal !== 'brain';
}

export function allowedMechanicIndices(world, state) {
  const list = mechanics[world] || [];
  const all = list.map((_, i) => i);
  if (!isAdultPrepLearner(state)) return all;
  const blocked = new Set(KID_ONLY_MECHANICS[world] || []);
  const filtered = all.filter(i => !blocked.has(i));
  return filtered.length ? filtered : all;
}

/** One brain puzzle level, built for this learner. */
export const puzzleLevelFor = (id, state, stored, retry = 0) => puzzleLevel(id, allowedMechanicIndices(Math.floor((id - 1) / PUZZLE_SECTION), state), stored, retry);
export const puzzlePlanFor = (id, state) => puzzlePlan(id, allowedMechanicIndices(Math.floor((id - 1) / PUZZLE_SECTION), state));

export function allowedMechanicsForWorld(world, state) {
  const list = mechanics[world] || [];
  return allowedMechanicIndices(world, state).map(i => ({ index: i, name: list[i] }));
}

export function mapMechanicForPlayer(world, mechanic, state) {
  if (!Number.isInteger(mechanic)) return mechanic;
  const allowed = allowedMechanicIndices(world, state);
  if (allowed.includes(mechanic)) return mechanic;
  return allowed[Math.abs(mechanic) % allowed.length];
}

/* A section of the learner's question levels, or null while they are on the brain puzzles. */
export function worldPrepSummary(world, state) {
  const book = bookFor(state);
  if (book.type === 'puzzles' || !(world >= 0 && world < book.count)) return null;
  return {
    subjectTitle: bookSectionTitle(book, world),
    trackLabel: learningPath(state.player)?.label || (state.player?.prepGoal === 'competitive' ? 'Competitive prep' : 'Placement prep'),
    trackKey: book.key,
    topics: bookTopics(book, world),
    bankId: bookLesson(book, world)
  };
}

export function resolveOriginMeta(sourceLabel, fallbackRefs = ['Placement patterns']) {
  const raw = typeof sourceLabel === 'string' ? sourceLabel.trim() : '';
  const match = raw.match(/^(.+?)\s+((?:19|20)\d{2})$/);
  if (match) {
    return {
      sourceType: 'company',
      company: match[1].trim(),
      year: Number(match[2]),
      refCompanies: []
    };
  }
  const refs = Array.isArray(fallbackRefs) && fallbackRefs.length ? fallbackRefs : ['Placement patterns'];
  return {
    sourceType: 'reference',
    company: null,
    year: null,
    refCompanies: refs
  };
}

export function formatOriginBadge(meta) {
  if (meta?.sourceType === 'company' && meta.company && meta.year) {
    return `${meta.company} · ${meta.year}`;
  }
  const refs = meta?.refCompanies?.length ? meta.refCompanies : ['Placement patterns'];
  return `Ref: ${refs.join(', ')}`;
}

/* The question behind a level, as a game entry. Null on the brain puzzles.
   With `replay`, a question the learner has already answered makes way for a new one on the same skill. */
export function questionLevel(id, state, {replay = false} = {}) {
  const book = bookFor(state);
  let q = bookQuestion(book, id);
  if (!q) return null;
  const world = Math.floor((id - 1) / book.size);
  // In Hindi, a question that was written only in English gives way to a made one on the same skill: the same one every time.
  if (!inLanguage(q)) {
    const [made] = makeSet(bookMakers(book, id, q), 1, {level: Math.max(0, (q.difficulty || 2) - 1), seed: id * 7919});
    if (made) q = {...made, topic: q.topic, difficulty: q.difficulty};
  }
  if (replay && hasSeen(state, q)) {
    const [made] = makeSet(bookMakers(book, id, q), 1, {level: Math.max(0, (q.difficulty || 2) - 1), skip: x => hasSeen(state, x)});
    if (made) q = {...made, topic: q.topic, difficulty: q.difficulty};
  }
  const choices = q.choices.map((_,i)=>String.fromCharCode(65+i));
  return {id,world,mechanic:0,difficulty:q.difficulty||1,puzzle:{
    kind:'fill',rule:'examQuestion',columns:1,tiles:[null],choices,answer:[choices[q.ans]],
    title:q.topic,objective:q.q,optionText:q.choices,clues:q.choices.map((option,i)=>choices[i]+'. '+option),
    clue:'Compare each option with the conditions in the question.',
    explanation:q.explain, questionSource:q.source, sourceLabel:q.sourceLabel, skillId:bookAxis(book,world),
    // A language world is about English words, also when its questions are made on the spot.
    ...(isEnglish(q) || bookAxis(book,world) === 'words' ? {english:true} : {}), ...(q.passage ? {passage:q.passage} : {}), ...(q.table ? {table:q.table} : {}),
    origin:resolveOriginMeta(null, [bookReference(book)])
  }};
}
