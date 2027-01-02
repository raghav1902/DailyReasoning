/* Fills the sections of a long mock with questions this learner has not answered.
 * A section is {name, count, minutes, parts}. A part is one of
 *   {n, skills, level}          made by the question generators, with hand-written questions mixed in;
 *   {n, facts: 'ga' | 'tech', topics}   taken from the fact tables, spread over the topics by weight. */
import { originalQuestions } from './original-bank.js';
import { PLACEMENT_QUESTIONS } from './placement-questions.js';
import { ENGLISH_SKILLS, askedKey, hasSeen, makeSet } from './question-supply.js';
import { skillOf, SKILL_NAMES } from './exam-plans.js';
import { seededRandom } from './gen-tools.js';
import { factSet } from './fact-quiz.js';
import { GA, TECH } from './fact-banks.js';
import { isHindi } from './i18n.js';


/* The skills behind each topic name of the written company questions. */
export const TOPIC_MAKERS = {
  'Percentages': ['percent'], 'Ratios & Proportions': ['ratio'], 'Number Series': ['series'], 'Syllogisms': ['syllogism'], 'Averages': ['average'], 'Time & Work': ['timework'], 'Probability': ['prob'],
  'Quantitative Aptitude': ['percent', 'profit', 'ratio', 'timework', 'tsd', 'num'], 'Quant Fundamentals': ['num', 'percent', 'average', 'ratio'], 'Percentages & Profit': ['percent', 'profit'], 'Time, Work & TSD': ['timework', 'tsd'],
  'Combinatorics & Probability': ['prob'], 'Number Theory & Modular Math': ['num'], 'Logical Reasoning': ['series', 'coding', 'blood', 'direction', 'ranking'], 'Critical Reasoning': ['syllogism', 'ds'], 'Coding-Decoding': ['coding'],
  'Cryptarithmetic & Puzzles': ['ranking', 'coding'], 'Game Theory & Deduction': ['ranking'], 'Algorithmic & Graph Logic': ['computing'], 'Syllogisms & Coding': ['syllogism', 'coding'], 'Seating & Direction': ['ranking', 'direction'],
  'Flowchart Logic': ['pseudo'], 'Computer Fundamentals': ['computing'], 'Pseudocode & Binary': ['pseudo'], 'Data Interpretation': ['di'], 'Verbal & DI': ['vocab', 'grammar'],
  'Verbal Ability': ['vocab', 'grammar', 'usage', 'jumble'], 'Verbal': ['vocab', 'grammar', 'usage'], 'Verbal Grammar': ['grammar'], 'Verbal Accuracy': ['grammar', 'usage'], 'Reading Comprehension': ['reading']
};
const companyQuestions = Object.entries(PLACEMENT_QUESTIONS).filter(([id]) => id !== 'tcs-nqt-sample').flatMap(([, list]) => list);
let shelf = null;
/* Hand-written questions by skill, sorted once. */
function written(skill) {
  if (!shelf) {
    shelf = new Map();
    const put = (s, q) => { if (!shelf.has(s)) shelf.set(s, []); shelf.get(s).push(q); };
    for (const q of originalQuestions) { const s = skillOf(q); if (s) put(s, q); }
    for (const q of companyQuestions) for (const s of TOPIC_MAKERS[q.topic] || []) put(s, q);
  }
  return shelf.get(skill) || [];
}
const NAMES = { ...SKILL_NAMES, pseudo: 'Pseudocode' };
const shuffled = (list, rand) => list.map(x => [rand(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

function skillPart({ n, skills, level = [0, 1, 1, 2] }, { state, rand, used, english }) {
  const free = q => !hasSeen(state, q) && !used.has(askedKey(q)), out = [];
  const keep = (q, skill) => { used.add(askedKey(q)); out.push({ ...q, topicTitle: NAMES[skill] || q.topic, chapterId: q.chapter || null, english: english || ENGLISH_SKILLS.includes(skill) }); };
  // Hand-written questions exist only in English, so a paper in Hindi takes them for the English section alone.
  const share = Math.floor(n * .4), each = Math.ceil(share / skills.length);
  for (const skill of shuffled(skills, rand)) {
    if (isHindi() && !english && !ENGLISH_SKILLS.includes(skill)) continue;
    for (const q of shuffled(written(skill).filter(free), rand).slice(0, Math.min(each, share - out.length))) keep(q, skill);
  }
  for (const q of makeSet(skills, n - out.length, { level, seed: Math.floor(rand() * 0xFFFFFFFF), skip: q => !free(q) })) keep(q, q.skill);
  // Questions of one topic stay together, as in the real papers.
  return skills.flatMap(s => out.filter(q => q.topicTitle === (NAMES[s] || ''))).concat(out.filter(q => !skills.some(s => NAMES[s] === q.topicTitle)));
}
function factPart({ n, facts, topics }, { state, rand, used, english }) {
  const list = factSet(facts === 'ga' ? GA : TECH, n, { seed: Math.floor(rand() * 0xFFFFFFFF), share: topics, plain: facts === 'tech', skip: q => hasSeen(state, q) || used.has(askedKey(q)) });
  list.forEach(q => used.add(askedKey(q)));
  const order = Object.keys(topics || {});
  return list.map(q => ({ ...q, topicTitle: q.topic, chapterId: null, english })).sort((a, b) => order.indexOf(a.topic) - order.indexOf(b.topic));
}

/* `english` marks a test that is held only in English, so its questions are never shown in Hindi. */
export function fillSections(sections, { state = {}, seed = Math.floor(Math.random() * 0xFFFFFFFF), english = false } = {}) {
  const tools = { state, rand: seededRandom(seed), used: new Set(), english };
  return sections.flatMap(s => s.parts.flatMap(p => (p.facts ? factPart : skillPart)(p, tools)).map(q => ({ ...q, sectionName: s.name })));
}
