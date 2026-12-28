import { PLACEMENT_QUESTIONS } from './placement-questions.js';
import { hasSeen, makeSet } from './question-supply.js';

export const PLACEMENT_FREE_PREVIEW_COUNT = 2;

// The companies a practice set is about come first; every pack stays available.
const TRACK_COMPANIES = {campus: ['TCS NQT', 'Cognizant GenC', 'Capgemini'], wipro: ['Wipro NLTH', 'Infosys SP', 'Accenture', 'Capgemini'], shared: ['Accenture', 'Wipro NLTH', 'Cognizant GenC']};
export function placementPacksFor(track) {
  const lead = TRACK_COMPANIES[track] || [], rank = p => (lead.indexOf(p.company) + 1) || 99;
  return [...PLACEMENT_PACKS].sort((a, b) => rank(a) - rank(b));
}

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
    difficulty: 'Moderate–Hard',
    freeSample: false,
    timed: true,
    parSec: 1440,
    questionCount: 20,
    syllabus: ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Data Interpretation'],
    description: 'Full 20-question timed placement mock with detailed step-by-step solutions.',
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
    parSec: 1440,
    questionCount: 20,
    syllabus: ['Cryptarithmetic & Puzzles', 'Syllogisms', 'Reading Comprehension', 'Probability'],
    description: 'Timed reasoning and quantitative mock in the Infosys Specialist Programmer and DSE pattern.',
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
    description: 'Practice mock in the Wipro NLTH pattern, covering speed math, deduction, and verbal accuracy.',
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
    description: 'Timed cognitive and computing fundamentals mock in the Accenture campus test pattern.',
    pillars: ['logic', 'quant', 'verbal'],
    seed: 505
  },
  {
    id: 'product-hard-mock-1',
    company: 'Product & Tier-1',
    title: 'Product & Tier-1 Hard Mock',
    badge: 'Ad / Pro',
    difficulty: 'Hard',
    freeSample: false,
    timed: true,
    parSec: 1500,
    questionCount: 20,
    syllabus: ['Combinatorics & Probability', 'Number Theory & Modular Math', 'Game Theory & Deduction', 'Algorithmic & Graph Logic'],
    description: '20 hard practice problems in the style of product-company tests, covering combinatorics, modular arithmetic, game theory, and graph logic.',
    pillars: ['quant', 'logic', 'verbal'],
    seed: 606
  },
  {
    id: 'cognizant-genc-mock-1',
    company: 'Cognizant GenC',
    title: 'Cognizant GenC Aptitude Mock 1',
    badge: 'Ad / Pro',
    difficulty: 'Moderate',
    freeSample: false,
    timed: true,
    parSec: 1080,
    questionCount: 15,
    syllabus: ['Percentages & Profit', 'Time, Work & TSD', 'Syllogisms & Coding', 'Verbal & DI'],
    description: 'Timed 15-question cognitive mock modeled on the Cognizant GenC aptitude pattern with step-by-step solutions.',
    pillars: ['quant', 'logic', 'verbal'],
    seed: 707
  },
  {
    id: 'capgemini-mock-1',
    company: 'Capgemini',
    title: 'Capgemini Cognitive & Pseudocode Mock',
    badge: 'Ad / Pro',
    difficulty: 'Moderate',
    freeSample: false,
    timed: true,
    parSec: 1080,
    questionCount: 15,
    syllabus: ['Quant Fundamentals', 'Pseudocode & Binary', 'Seating & Direction', 'Verbal Accuracy'],
    description: '15-question timed practice mock covering Capgemini-style quantitative, pseudocode, deduction, and verbal problems.',
    pillars: ['quant', 'logic', 'verbal'],
    seed: 808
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

/** Takes the pack away again after a refund. Progress, scores and hints stay. */
export function lockPlacementPro(state) {
  if (!state) return false;
  state.placementPro = false;
  state.adsRemoved = false;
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

/* The skills behind each topic name of the packs, so a question that was answered can be replaced by a new one like it. */
const TOPIC_MAKERS = {
  'Percentages': ['percent'], 'Ratios & Proportions': ['ratio'], 'Number Series': ['series'], 'Syllogisms': ['syllogism'], 'Averages': ['average'], 'Time & Work': ['timework'], 'Probability': ['prob'],
  'Quantitative Aptitude': ['percent', 'profit', 'ratio', 'timework', 'tsd', 'num'], 'Quant Fundamentals': ['num', 'percent', 'average', 'ratio'], 'Percentages & Profit': ['percent', 'profit'], 'Time, Work & TSD': ['timework', 'tsd'],
  'Combinatorics & Probability': ['prob'], 'Number Theory & Modular Math': ['num'], 'Logical Reasoning': ['series', 'coding', 'blood', 'direction', 'ranking'], 'Critical Reasoning': ['syllogism', 'ds'], 'Coding-Decoding': ['coding'],
  'Cryptarithmetic & Puzzles': ['ranking', 'coding'], 'Game Theory & Deduction': ['syllogism', 'ranking'], 'Algorithmic & Graph Logic': ['computing', 'ranking'], 'Syllogisms & Coding': ['syllogism', 'coding'], 'Seating & Direction': ['ranking', 'direction'],
  'Flowchart Logic': ['computing'], 'Computer Fundamentals': ['computing'], 'Pseudocode & Binary': ['computing'], 'Data Interpretation': ['di'], 'Verbal & DI': ['vocab', 'grammar', 'di'],
  'Verbal Ability': ['vocab', 'grammar', 'usage', 'jumble'], 'Verbal': ['vocab', 'grammar', 'usage'], 'Verbal Grammar': ['grammar'], 'Verbal Accuracy': ['grammar', 'usage'], 'Reading Comprehension': ['reading']
};
/* The written questions come first. Any that the learner has answered give way to new ones on the same topic. */
export function buildPlacementDrill(packId, { state = {}, seed } = {}) {
  const pack = placementPackById(packId);
  if (!pack) return null;
  const used = new Set(), level = /Hard|Advanced/.test(pack.difficulty) ? 2 : pack.freeSample ? 0 : 1;
  const questions = collectPoolForPack(pack).slice(0, pack.questionCount).map((q, i) => {
    if (!hasSeen(state, q)) { used.add(q.q); return q; }
    const [made] = makeSet(TOPIC_MAKERS[q.topic] || ['percent'], 1, { level, ...(seed ? { seed: seed + i * 7919 } : {}), skip: x => used.has(x.q) || hasSeen(state, x) });
    if (!made) return q;
    used.add(made.q);
    return { ...made, topic: q.topic, topicTitle: q.topic, chapterId: null, company: pack.company, id: q.id };
  });
  return { pack, questions };
}
