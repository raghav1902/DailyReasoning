import {learnerAge,learningPath} from './learning-paths.js';
import {mechanics} from './engine.js';
import {examWorldQuestion} from './prep-curriculum.js';

/**
 * Age-aware Worlds & Puzzle-Type Registry.
 * - Below 18 (kids / school learners): keeps all 84 game-type mechanics & campaign puzzles.
 * - Above 17 (placements / competitive prep): filters out kid-oriented puzzle types and
 *   provides a clean hook for real-world data overrides per world/track.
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

// Extensible real-data world sets for 18+ tracks (populated separately from game puzzles).
export const adultWorldDataSets = Array.from({length:12},(_,world)=>
  Array.from({length:100},(_,local)=>examWorldQuestion(world,local)));

export function isAdultPrepLearner(state) {
  if (!state || state.profile === 'kids') return false;
  const age = learnerAge(state.player);
  return age != null && age >= 18;
}

export function allowedMechanicIndices(world, state) {
  const list = mechanics[world] || [];
  const all = list.map((_, i) => i);
  if (!isAdultPrepLearner(state)) return all;
  const blocked = new Set(KID_ONLY_MECHANICS[world] || []);
  const filtered = all.filter(i => !blocked.has(i));
  return filtered.length ? filtered : all;
}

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

// Titles follow the topics in each consecutive 100-question set.
const sectionTitles = [
  'Arithmetic and problem solving', 'Analytical reasoning', 'Algebra and quantitative methods',
  'Functions and trigonometry', 'Grammar and vocabulary', 'Calculus and coordinate geometry',
  'Equations and graphs', 'Geometry and measurement', 'Number systems and data interpretation',
  'Statistics, probability and functions', 'English grammar and usage', 'Vocabulary and spoken English'
];

export function worldPrepSummary(world, state) {
  if (!isAdultPrepLearner(state)) return null;
  const path = learningPath(state.player);
  const trackKey = state.player?.prepTrack || state.player?.prepGoal || 'general';
  const customSet = adultWorldDataSets[world] || null;
  const allowed = allowedMechanicsForWorld(world, state);
  return {
    subjectTitle: customSet?.length ? sectionTitles[world] : null,
    trackLabel: path?.label || (state.player?.prepGoal === 'competitive' ? 'Competitive prep' : 'Placement prep'),
    trackKey,
    hasRealData: Boolean(customSet?.length),
    customSet,
    allowedCount: allowed.length,
    totalCount: (mechanics[world] || []).length
  };
}

export function getAdultWorldLevelOverride(id, state) {
  if (!isAdultPrepLearner(state)) return null;
  const world = Math.floor((id - 1) / 100);
  const local = (id - 1) % 100;
  const q = adultWorldDataSets[world]?.[local];
  if (!q) return null;
  const choices = q.choices.map((_,i)=>String.fromCharCode(65+i));
  return {id,world,mechanic:0,difficulty:1,puzzle:{
    kind:'fill',rule:'examQuestion',columns:1,tiles:[null],choices,answer:[choices[q.ans]],
    title:q.topic,objective:q.q,optionText:q.choices,clues:q.choices.map((option,i)=>choices[i]+'. '+option),
    clue:'Compare each option with the conditions in the question.',
    explanation:q.explain, questionSource:q.source, sourceLabel:q.sourceLabel
  }};
}
