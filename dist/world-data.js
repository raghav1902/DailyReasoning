import {learnerAge,learningPath} from './learning-paths.js';
import {mechanics} from './engine.js';
import {examSection,examSectionTitle,examReference,showsPaper} from './exam-plans.js';

/**
 * Age-aware Worlds & Puzzle-Type Registry.
 * - Below 18 (kids / school learners): keeps all 84 game-type mechanics & campaign puzzles.
 * - Above 17 (placements / competitive prep): filters out kid-oriented puzzle types and
 *   shows the 1,200 exam questions planned for the learner's own track.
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

const trackOf = state => state.player?.prepTrack || 'campus';
// The subject lesson that matches a section, so a learner can practise it outside the levels.
const BANK_SUBJECT = {vocab:'verbal', usage:'verbal', grammar:'verbal', series:'logic', coding:'logic', direction:'logic', blood:'logic', calendar:'logic', syllogism:'logic', inequality:'logic', ranking:'logic', ds:'logic'};
function sectionLesson(section, track) {
  const skill = section.skills[0];
  if (['computing', 'accounts', 'geography'].includes(skill)) return 'prep-' + skill;
  const sub = BANK_SUBJECT[skill] || 'quant';
  if (track === 'ailet' && sub === 'quant') return 'prep-logic-ailet';
  return 'prep-' + sub + '-' + track;
}

export function worldPrepSummary(world, state) {
  if (!isAdultExamMode(state)) return null;
  const path = learningPath(state.player);
  const trackKey = state.player?.prepTrack || state.player?.prepGoal || 'general';
  const section = examSection(trackOf(state), world), customSet = section?.questions || null;
  const allowed = allowedMechanicsForWorld(world, state);
  return {
    subjectTitle: section ? examSectionTitle(trackOf(state), world) : null,
    trackLabel: path?.label || (state.player?.prepGoal === 'competitive' ? 'Competitive prep' : 'Placement prep'),
    trackKey,
    hasRealData: Boolean(customSet?.length),
    customSet,
    bankId: section ? sectionLesson(section, trackOf(state)) : '',
    allowedCount: allowed.length,
    totalCount: (mechanics[world] || []).length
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

export function getAdultWorldLevelOverride(id, state) {
  if (!isAdultExamMode(state)) return null;
  const world = Math.floor((id - 1) / 100);
  const local = (id - 1) % 100;
  const track = trackOf(state), q = examSection(track, world)?.questions[local];
  if (!q) return null;
  const choices = q.choices.map((_,i)=>String.fromCharCode(65+i));
  return {id,world,mechanic:0,difficulty:q.difficulty||1,puzzle:{
    kind:'fill',rule:'examQuestion',columns:1,tiles:[null],choices,answer:[choices[q.ans]],
    title:q.topic,objective:q.q,optionText:q.choices,clues:q.choices.map((option,i)=>choices[i]+'. '+option),
    clue:'Compare each option with the conditions in the question.',
    explanation:q.explain, questionSource:q.source, sourceLabel:q.sourceLabel,
    origin:showsPaper(q, track) ? resolveOriginMeta(q.sourceLabel) : resolveOriginMeta(null, [examReference(track)])
  }};
}
