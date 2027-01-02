/* Campus tests: the multiple-choice part of each company's test, at its real length, with our own questions.
 * Patterns checked on 2 January 2027. Companies change them between drives, and only TCS publishes its timings,
 * so every note says how sure the pattern is. Coding, speaking and game rounds cannot be a multiple-choice mock and are named in the note. */
import { PLACEMENT_QUESTIONS } from './placement-questions.js';
import { askedKey, hasSeen, makeSet } from './question-supply.js';
import { fillSections, TOPIC_MAKERS } from './mock-build.js';

export const PLACEMENT_FREE_PREVIEW_COUNT = 2;

// The companies a practice set is about come first; every pack stays available.
const TRACK_COMPANIES = { campus: ['TCS NQT', 'Cognizant GenC', 'Capgemini'], wipro: ['Wipro NLTH', 'Infosys', 'Accenture', 'Capgemini'], shared: ['Accenture', 'Wipro NLTH', 'Cognizant GenC'] };
export function placementPacksFor(track) {
  const lead = TRACK_COMPANIES[track] || [], rank = p => (lead.indexOf(p.company) + 1) || 99;
  return [...PLACEMENT_PACKS].sort((a, b) => rank(a) - rank(b));
}

/* Only the mocks of the companies that a practice set is about. */
export const companyPacksFor = track => PLACEMENT_PACKS.filter(p => TRACK_COMPANIES[track]?.includes(p.company));

const ARITHMETIC = ['percent', 'profit', 'ratio', 'average', 'mixture', 'interest', 'timework', 'tsd', 'num'];
const s = (name, minutes, ...parts) => ({ name, minutes, parts, count: parts.reduce((n, p) => n + p.n, 0) });
const q = (n, skills, level) => ({ n, skills, ...(level ? { level } : {}) });
const facts = (n, topics) => ({ n, facts: 'tech', topics });
const HARD = [1, 2, 2];

function pack(o) {
  const count = o.sections.reduce((n, x) => n + x.count, 0), minutes = o.minutes || o.sections.reduce((n, x) => n + x.minutes, 0);
  return { badge: 'Ad / Pro', freeSample: false, timed: true, english: true, pillars: ['quant', 'logic', 'verbal'], markingLabel: 'No negative marking', positiveMarks: 1, negativeMarks: 0, ...o, questionCount: count, parSec: minutes * 60, syllabus: o.sections.map(x => x.name) };
}

export const PLACEMENT_PACKS = [
  {
    id: 'tcs-nqt-sample', company: 'TCS NQT', title: 'TCS NQT quick sample', badge: 'Free', difficulty: 'A first look', freeSample: true, timed: true, english: true, parSec: 720, questionCount: 10,
    syllabus: ['Percentages', 'Ratios & Proportions', 'Number Series', 'Syllogisms'],
    description: 'Ten questions of the kind TCS asks, with full solutions.', pillars: ['quant', 'logic', 'verbal'], seed: 101
  },
  pack({
    id: 'tcs-nqt-mock-1', company: 'TCS NQT', title: 'TCS NQT full mock', difficulty: 'Full length', locked: true,
    note: 'TCS publishes the timings. It does not publish the question counts. The real test ends with a 90-minute coding section, which is not in this mock.',
    description: 'All four aptitude sections at full length, each with its own clock.',
    sections: [
      s('Numerical Ability', 25, q(15, ARITHMETIC), q(2, ['geometry']), q(3, ['di', 'stats'])),
      s('Verbal Ability', 25, q(8, ['vocab', 'usage']), q(8, ['grammar']), q(5, ['jumble']), q(4, ['reading'])),
      s('Reasoning Ability', 25, q(6, ['series', 'coding']), q(5, ['ranking', 'direction']), q(3, ['blood']), q(3, ['syllogism']), q(3, ['ds', 'spatial'])),
      s('Advanced Quant and Reasoning', 25, q(8, ['timework', 'tsd', 'percent', 'num', 'algebra'], HARD), q(3, ['prob'], HARD), q(4, ['ranking', 'ds', 'series'], HARD))
    ]
  }),
  pack({
    id: 'infosys-sp-mock-1', company: 'Infosys', title: 'Infosys Systems Engineer full mock', difficulty: 'Full length', locked: true,
    note: 'The pattern reported by five prep sites. Some drives add a grammar section and an essay. The Specialist Programmer and DSE tests are coding only, so they have no mock here.',
    description: 'The five multiple-choice sections of the Systems Engineer test, each with its own clock.',
    sections: [
      s('Logical Reasoning', 25, q(5, ['ranking']), q(4, ['syllogism', 'ds']), q(6, ['coding', 'series', 'direction'])),
      s('Mathematical Ability', 35, q(6, ['percent', 'timework', 'tsd', 'ratio'], HARD), q(2, ['prob'], HARD), q(2, ['di'], HARD)),
      s('Verbal Ability', 20, q(8, ['grammar']), q(4, ['jumble']), q(4, ['vocab', 'usage']), q(4, ['reading'])),
      s('Pseudocode', 10, q(5, ['pseudo'])),
      s('Puzzle Solving', 10, q(4, ['ranking', 'num'], [2]))
    ]
  }),
  pack({
    id: 'wipro-nlth-mock-1', company: 'Wipro NLTH', title: 'Wipro Elite NLTH full mock', difficulty: 'Full length', locked: true,
    note: 'The 48 minutes are widely reported. The question counts differ between sources. The real test also has an essay and two coding problems.',
    description: 'The three aptitude sections of the Elite National Talent Hunt, each with its own clock.',
    sections: [
      s('Quantitative Ability', 16, q(12, ARITHMETIC), q(2, ['prob']), q(2, ['di'])),
      s('Logical Ability', 14, q(5, ['coding', 'series']), q(5, ['blood', 'direction']), q(4, ['syllogism', 'ds'])),
      s('Verbal Ability', 18, q(8, ['vocab', 'usage']), q(7, ['grammar']), q(4, ['jumble']), q(3, ['reading']))
    ]
  }),
  pack({
    id: 'accenture-mock-1', company: 'Accenture', title: 'Accenture technical assessment', difficulty: 'Full length', minutes: 45,
    note: 'The multiple-choice round that Accenture uses now. The 45 questions in 45 minutes are well reported; the split between topics is not. Behavioural questions, games, coding and a speaking test come before or after it.',
    description: 'Pseudocode, MS Office, networking, security and cloud, with one shared clock.',
    sections: [
      s('MS Office', 0, facts(12, { 'MS Office': 1 })),
      s('Pseudocode and Programming', 0, q(14, ['pseudo']), facts(8, { 'Programming basics': 1 })),
      s('Networking, Security and Cloud', 0, facts(11, { 'Networking, security and cloud': 1 }))
    ]
  }),
  pack({
    id: 'accenture-cognitive-mock-1', company: 'Accenture', title: 'Accenture cognitive test, older pattern', difficulty: 'Full length', minutes: 90,
    note: 'The 90-question pattern used before games replaced the cognitive part. Good practice, but newer drives may not ask its first three sections.',
    description: 'English, critical reasoning, abstract reasoning and the technical topics.',
    sections: [
      s('English Ability', 0, q(6, ['vocab', 'usage']), q(5, ['grammar']), q(3, ['jumble']), q(3, ['reading'])),
      s('Critical Reasoning', 0, facts(8, { 'Critical thinking': 1 }), q(6, ['ranking', 'syllogism']), q(4, ['ds', 'percent', 'timework'])),
      s('Abstract Reasoning', 0, q(6, ['series']), q(5, ['coding']), q(4, ['spatial'])),
      s('MS Office', 0, facts(12, { 'MS Office': 1 })),
      s('Pseudocode', 0, q(18, ['pseudo'])),
      s('Networking, Security and Cloud', 0, facts(10, { 'Networking, security and cloud': 1 }))
    ]
  }),
  pack({
    id: 'cognizant-genc-mock-1', company: 'Cognizant GenC', title: 'Cognizant GenC quant round', difficulty: 'Full length', minutes: 30,
    note: 'Candidates report 30 quant questions in 30 minutes, followed by four games. A speaking test and a coding test are separate rounds.',
    description: 'The aptitude questions of the current GenC test, one minute each.',
    sections: [s('Quantitative Aptitude', 30, q(20, ARITHMETIC), q(4, ['prob']), q(3, ['geometry']), q(3, ['calendar', 'series']))]
  }),
  pack({
    id: 'cognizant-genc-mock-2', company: 'Cognizant GenC', title: 'Cognizant GenC three-part test', difficulty: 'Full length', locked: true,
    note: 'A longer pattern reported by some sources: numerical, logical and verbal. Check which one your drive announces.',
    description: 'Numerical, logical and verbal ability, each with its own clock.',
    sections: [
      s('Numerical Ability', 35, q(18, ARITHMETIC), q(3, ['prob']), q(4, ['di', 'stats'])),
      s('Logical Ability', 45, q(12, ['series', 'coding']), q(9, ['ranking', 'direction']), q(6, ['blood']), q(8, ['syllogism', 'ds'])),
      s('Verbal Ability', 20, q(7, ['vocab', 'usage']), q(6, ['grammar']), q(3, ['jumble']), q(4, ['reading']))
    ]
  }),
  pack({
    id: 'capgemini-mock-1', company: 'Capgemini', title: 'Capgemini AI and technical module', difficulty: 'Full length', minutes: 45,
    note: 'The 2027 pattern, from several reports: 40 questions on AI literacy and technical basics. Communication, debugging, AI-assisted coding and games are separate rounds.',
    description: 'How AI models work, and the technical basics, with one shared clock.',
    sections: [
      s('AI Literacy', 0, facts(20, { 'AI literacy': 1 })),
      s('Technical', 0, q(7, ['pseudo']), facts(9, { 'Programming basics': 1 }), facts(4, { 'Networking, security and cloud': 1 }))
    ]
  }),
  pack({
    id: 'capgemini-mock-2', company: 'Capgemini', title: 'Capgemini technical and English', difficulty: 'Full length', locked: true,
    note: 'The pattern of the 2025 and 2026 batches: pseudocode and technical questions, then English.',
    description: 'Forty technical questions, then thirty in English.',
    sections: [
      s('Technical and Pseudocode', 45, q(20, ['pseudo']), facts(12, { 'Programming basics': 1 }), facts(8, { 'Networking, security and cloud': 1 })),
      s('English', 30, q(11, ['vocab', 'usage']), q(9, ['grammar']), q(5, ['jumble']), q(5, ['reading']))
    ]
  }),
  pack({
    id: 'product-hard-mock-1', company: 'Hard practice', title: 'Hard mixed aptitude', difficulty: 'Hard', minutes: 60,
    note: 'Product companies have no common aptitude paper, so this is not any company’s pattern. It is practice for strong candidates.',
    description: 'Forty hard questions: selections, numbers, deduction and code.',
    sections: [
      s('Quantitative', 0, q(10, ['prob', 'num', 'algebra'], [2]), q(6, ['timework', 'tsd', 'mixture'], [2])),
      s('Deduction', 0, q(10, ['ranking', 'ds', 'syllogism'], [2]), facts(4, { 'Critical thinking': 1 })),
      s('Code and Data', 0, q(6, ['pseudo'], [2]), q(4, ['di', 'computing'], [2]))
    ]
  })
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

/* The sample keeps its ten written questions. Any that the learner has answered give way to new ones on the same topic. */
function buildSample(sample, state, seed) {
  const used = new Set();
  return PLACEMENT_QUESTIONS[sample.id].map((x, i) => {
    const base = { ...x, chapterId: null, topicTitle: x.topic, explain: x.explain || '', english: true };
    if (!hasSeen(state, x)) { used.add(askedKey(x)); return base; }
    const [made] = makeSet(TOPIC_MAKERS[x.topic] || ['percent'], 1, { level: 0, ...(seed ? { seed: seed + i * 7919 } : {}), skip: y => used.has(askedKey(y)) || hasSeen(state, y) });
    if (!made) return base;
    used.add(askedKey(made));
    return { ...base, ...made, topic: x.topic, topicTitle: x.topic, company: sample.company, id: x.id };
  });
}
/* A new paper on every attempt. The same seed gives the same paper. */
export function buildPlacementDrill(packId, { state = {}, seed } = {}) {
  const found = placementPackById(packId);
  if (!found) return null;
  const questions = found.sections ? fillSections(found.sections, { state, seed, english: true }).map(x => ({ ...x, company: found.company })) : buildSample(found, state, seed);
  return { pack: found, questions };
}
