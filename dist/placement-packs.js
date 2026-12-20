import { PLACEMENT_QUESTIONS } from './placement-questions.js';
import { hash } from './engine.js';

export const PLACEMENT_FREE_PREVIEW_COUNT = 2;

export const PLACEMENT_PACKS = [
  {
    id: 'tcs-nqt-sample',
    company: 'TCS NQT',
    title: 'TCS NQT Cognitive Sample',
    badge: 'Free',
    difficulty: 'Foundational',
    freeSample: true,
    timed: true,
    parSec: 720,
    questionCount: 10,
    syllabus: ['Percentages', 'Ratios & Proportions', 'Number Series', 'Syllogisms'],
    description: 'Free offline sample set modeled on TCS NQT cognitive sections with full step-by-step solutions.',
    pillars: ['quant', 'logic', 'verbal'],
    seed: 101
  },
  {
    id: 'tcs-nqt-mock-1',
    company: 'TCS NQT',
    title: 'TCS NQT Full Mock 1',
    badge: 'Ad / Pro',
    difficulty: 'Moderate',
    freeSample: false,
    timed: true,
    parSec: 1080,
    questionCount: 15,
    syllabus: ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Data Interpretation'],
    description: 'Full 15-question timed placement mock with detailed step-by-step solutions.',
    pillars: ['quant', 'logic', 'verbal'],
    seed: 202
  },
  {
    id: 'infosys-sp-mock-1',
    company: 'Infosys SP',
    title: 'Infosys SP & DSE Mock 1',
    badge: 'Ad / Pro',
    difficulty: 'Advanced',
    freeSample: false,
    timed: true,
    parSec: 1080,
    questionCount: 15,
    syllabus: ['Cryptarithmetic & Puzzles', 'Syllogisms', 'Reading Comprehension', 'Probability'],
    description: 'Timed reasoning and quantitative mock tailored for Infosys Specialist Programmer & DSE.',
    pillars: ['logic', 'quant', 'verbal'],
    seed: 303
  },
  {
    id: 'wipro-nlth-mock-1',
    company: 'Wipro NLTH',
    title: 'Wipro NLTH Reasoning & Quant Mock',
    badge: 'Ad / Pro',
    difficulty: 'Moderate',
    freeSample: false,
    timed: true,
    parSec: 1080,
    questionCount: 15,
    syllabus: ['Averages', 'Time & Work', 'Coding-Decoding', 'Verbal Grammar'],
    description: 'Company-tagged placement mock covering speed math, deduction, and verbal accuracy.',
    pillars: ['quant', 'logic', 'verbal'],
    seed: 404
  },
  {
    id: 'accenture-cognitive-mock',
    company: 'Accenture',
    title: 'Accenture Cognitive & Tech Mock',
    badge: 'Ad / Pro',
    difficulty: 'Moderate',
    freeSample: false,
    timed: true,
    parSec: 1080,
    questionCount: 15,
    syllabus: ['Critical Reasoning', 'Flowchart Logic', 'Computer Fundamentals', 'Verbal'],
    description: 'Timed cognitive and computing fundamentals mock for Accenture campus drives.',
    pillars: ['logic', 'quant', 'verbal'],
    seed: 505
  }
];

export function placementPackById(id) {
  return PLACEMENT_PACKS.find(p => p.id === id) || null;
}

export function hasPackAccess(state, packId) {
  const pack = placementPackById(packId);
  if (!pack) return false;
  if (pack.freeSample) return true;
  if (state?.placementPro) return true;
  return Boolean(state?.placementAdUnlocks && state.placementAdUnlocks[packId]);
}

export function isQuestionFreePreview(pack, index) {
  if (!pack) return false;
  if (pack.freeSample) return true;
  return index < PLACEMENT_FREE_PREVIEW_COUNT;
}

export function unlockPackWithAd(state, packId) {
  if (!state || !placementPackById(packId)) return false;
  state.placementAdUnlocks ??= {};
  state.placementAdUnlocks[packId] = Date.now();
  return true;
}

export function unlockPlacementPro(state) {
  if (!state) return false;
  state.placementPro = true;
  state.adsRemoved = true;
  return true;
}

function collectPoolForPack(pack) {
  const bank = PLACEMENT_QUESTIONS[pack.id];
  if (!Array.isArray(bank)) return [];
  return bank.map(q => ({
    ...q,
    chapterId: null,
    topicTitle: q.topic || pack.company,
    explain: q.explain || ''
  }));
}

export function buildPlacementDrill(packId) {
  const pack = placementPackById(packId);
  if (!pack) return null;
  const pool = collectPoolForPack(pack);
  const chosen = [];
  const seenQ = new Set();
  for (const q of pool) {
    if (seenQ.has(q.q)) continue;
    seenQ.add(q.q);
    chosen.push(q);
    if (chosen.length >= pack.questionCount) break;
  }
  return {
    pack,
    questions: chosen
  };
}
