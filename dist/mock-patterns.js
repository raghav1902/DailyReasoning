/* Section counts, time and marks of each exam, checked on 2 January 2027 against the official notices.
 * RRB notices were read from copies of the official PDFs. The notes say where a notice leaves something open.
 * Recheck when a new notice comes out: SSC (ssc.gov.in), RRB, IBPS (ibps.in), SBI, CAT (iimcat.ac.in), GATE. */
import { ENGLISH_SKILLS } from './question-supply.js';

const q = (n, skills, level) => ({ n, skills, ...(level ? { level } : {}) });
const ga = (n, topics) => ({ n, facts: 'ga', topics });
/* A section: name, minutes of its own clock (0 when the whole paper shares one), then its parts. `marks` and `minus` are for papers where sections differ. */
const s = (name, minutes, parts, more = {}) => ({ name, minutes, parts, count: parts.reduce((n, p) => n + p.n, 0), english: parts.every(p => p.skills?.every(k => ENGLISH_SKILLS.includes(k))), ...more });

// The mix of general awareness topics follows released papers of 2025 and 2026. Current affairs are from news.js: 7 to 11 of 40 in NTPC, most of the 20 in Group D, and a few in SSC.
const GA_CGL = { 'Current affairs': 2, 'Art and culture': 4, 'Sports and awards': 2, History: 4, Polity: 4, Geography: 3, Economy: 3, Physics: 1, Chemistry: 1, Biology: 1 };
const GA_CHSL = { 'Current affairs': 2, 'Art and culture': 5, 'Sports and awards': 2, History: 4, Polity: 3, Geography: 2, Economy: 2, Physics: 2, Chemistry: 1, Biology: 2 };
const GA_NTPC = { 'Current affairs': 9, History: 5, Polity: 6, 'Art and culture': 3, 'Sports and awards': 1, Geography: 4, Economy: 3, Computer: 3, Physics: 2, Chemistry: 2, Biology: 2 };
const GA_RRB_D = { 'Current affairs': 14, 'Art and culture': 1, 'Sports and awards': 1, History: 1, Polity: 1, Geography: 1, Economy: 1 };
const { 'Current affairs': _, ...GA_FACTS } = GA_NTPC; // Everything that does not change with the news.
const SCIENCE = { Physics: 9, Chemistry: 8, Biology: 8 };
const NEWS_NOTE = 'Current affairs in this paper are from the months in the app.';

const reasoning = n => s('General Intelligence and Reasoning', 15, [q(Math.round(n * .24), ['coding']), q(Math.round(n * .2), ['series']), q(Math.round(n * .2), ['blood', 'direction']), q(Math.round(n * .12), ['ranking']), q(Math.round(n * .12), ['syllogism', 'calendar']), q(n - Math.round(n * .24) - 2 * Math.round(n * .2) - 2 * Math.round(n * .12), ['spatial'])]);
const sscQuant = () => s('Quantitative Aptitude', 15, [q(4, ['num', 'simplify']), q(8, ['percent', 'profit', 'interest', 'ratio', 'average', 'mixture']), q(3, ['timework', 'tsd']), q(3, ['algebra']), q(3, ['geometry']), q(2, ['trig']), q(2, ['di', 'stats'])]);
const sscEnglish = name => s(name, 15, [q(8, ['vocab']), q(6, ['usage']), q(5, ['grammar']), q(2, ['jumble']), q(4, ['reading'])]);
const shared = section => ({ ...section, minutes: 0 });
const bankEnglish = n => s('English Language', 20, [q(9, ['reading']), q(n - 21, ['grammar']), q(6, ['usage', 'vocab']), q(6, ['jumble'])]);
const bankReasoning = (n, more) => s('Reasoning Ability', 20, [q(n - 20, ['ranking']), q(5, ['syllogism']), q(5, ['inequality']), q(6, ['coding', 'series']), q(4, ['blood', 'direction', 'ds'])], more);
const bankQuant = (n, more) => s('Quantitative Aptitude', 20, [q(10, ['di']), q(n - 20, ['percent', 'profit', 'interest', 'ratio', 'average', 'mixture', 'timework', 'tsd']), q(5, ['simplify']), q(5, ['series', 'algebra'])], more);

const exam = o => ({ verifiedDate: '2027-01-02', positiveMarks: 1, negativeMarks: 0, locked: false, ...o, totalQuestions: o.sections.reduce((n, x) => n + x.count, 0), totalMinutes: o.minutes || o.sections.reduce((n, x) => n + x.minutes, 0) });
const THIRD = { negativeMarks: 1 / 3, markingLabel: '+1, and −⅓ for a wrong answer' };

export const OFFICIAL_PATTERNS = [
  exam({
    id: 'ssc-cgl-t1', company: 'SSC CGL', title: 'SSC CGL Tier 1', category: 'government', locked: true, positiveMarks: 2, negativeMarks: 0.5, markingLabel: '+2, and −0.50 for a wrong answer', officialNote: NEWS_NOTE,
    sections: [reasoning(25), s('General Awareness', 15, [ga(25, GA_CGL)]), sscQuant(), sscEnglish('English Comprehension')]
  }),
  exam({
    id: 'ssc-chsl-t1', company: 'SSC CHSL', title: 'SSC CHSL Tier 1', category: 'government', locked: true, positiveMarks: 2, negativeMarks: 0.5, markingLabel: '+2, and −0.50 for a wrong answer', officialNote: NEWS_NOTE,
    sections: [sscEnglish('English Language'), reasoning(25), sscQuant(), s('General Awareness', 15, [ga(25, GA_CHSL)])]
  }),
  exam({
    id: 'ssc-mts', company: 'SSC MTS', title: 'SSC MTS and Havaldar', category: 'government', locked: true, positiveMarks: 3, negativeMarks: 1, markingLabel: '+3. A wrong answer costs 1 mark in session 2 only', officialNote: 'From the 2025 notice. ' + NEWS_NOTE,
    sections: [
      s('Session 1: Maths and Reasoning', 45, [q(10, ['num', 'simplify', 'ratio', 'percent']), q(10, ['average', 'interest', 'profit', 'timework', 'tsd', 'geometry', 'di']), q(8, ['series', 'coding']), q(7, ['direction', 'blood', 'calendar']), q(5, ['ranking', 'spatial'])].map(p => ({ ...p, level: [0, 0, 1] })), { minus: 0 }),
      s('Session 2: General Awareness and English', 45, [ga(25, GA_CHSL), q(9, ['vocab'], [0, 1]), q(5, ['usage'], [0, 1]), q(6, ['grammar'], [0, 1]), q(2, ['jumble'], [0, 1]), q(3, ['reading'], [0, 1])])
    ]
  }),
  exam({
    id: 'ssc-gd', company: 'SSC GD', title: 'SSC GD Constable', category: 'government', minutes: 60, positiveMarks: 2, negativeMarks: 0.25, markingLabel: '+2, and −0.25 for a wrong answer', officialNote: 'The real paper lets you take Hindi in place of English. ' + NEWS_NOTE,
    sections: [
      shared(reasoning(20)), s('General Knowledge', 0, [ga(20, GA_CGL)]),
      s('Elementary Mathematics', 0, [q(8, ['num', 'simplify', 'ratio', 'average'], [0, 1]), q(8, ['percent', 'profit', 'interest', 'timework', 'tsd'], [0, 1]), q(4, ['geometry', 'di'], [0, 1])]),
      s('English', 0, [q(7, ['vocab'], [0, 1]), q(4, ['usage'], [0, 1]), q(5, ['grammar'], [0, 1]), q(1, ['jumble'], [0, 1]), q(3, ['reading'], [0, 1])])
    ]
  }),
  exam({
    id: 'rrb-ntpc-cbt1', company: 'RRB NTPC', title: 'RRB NTPC CBT 1', category: 'railways', minutes: 90, ...THIRD, officialNote: 'In the real paper the subjects come mixed together. Here each has its own section, so you can see where you lose marks. ' + NEWS_NOTE,
    sections: [
      s('General Awareness', 0, [ga(40, GA_NTPC)]),
      s('Mathematics', 0, [q(6, ['num', 'simplify']), q(12, ['percent', 'profit', 'interest', 'ratio', 'average']), q(5, ['timework', 'tsd']), q(3, ['algebra', 'trig']), q(4, ['geometry', 'stats'])]),
      shared(reasoning(30))
    ]
  }),
  exam({
    id: 'rrb-group-d-cbt', company: 'RRB Group D', title: 'RRB Group D CBT', category: 'railways', minutes: 90, ...THIRD, officialNote: 'Pattern of the 2025–26 recruitment. In recent papers almost all general awareness questions were current affairs, so here it is 14 of the 20.',
    sections: [
      s('General Science', 0, [ga(25, SCIENCE)]),
      s('Mathematics', 0, [q(6, ['num', 'simplify'], [0, 1]), q(10, ['percent', 'profit', 'interest', 'ratio', 'average'], [0, 1]), q(5, ['timework', 'tsd'], [0, 1]), q(4, ['geometry', 'algebra', 'stats'], [0, 1])]),
      shared(reasoning(30)), s('General Awareness', 0, [ga(20, GA_RRB_D)])
    ]
  }),
  exam({
    id: 'rrb-alp-cbt1', company: 'RRB ALP', title: 'RRB ALP CBT 1', category: 'railways', minutes: 60, ...THIRD, officialNote: 'Since 2026 this paper has no general awareness. The notice gives only the total of 75 questions; the split here follows reports of the November 2026 papers.',
    sections: [
      s('Mathematics', 0, [q(6, ['num', 'simplify']), q(12, ['percent', 'profit', 'interest', 'ratio', 'average']), q(6, ['timework', 'tsd']), q(6, ['geometry', 'algebra', 'trig'])]),
      shared({ ...reasoning(39), name: 'Mental Ability' }), s('General Science', 0, [ga(6, SCIENCE)])
    ]
  }),
  exam({
    id: 'ibps-po-prelims', company: 'IBPS PO', title: 'IBPS PO Prelims', category: 'bank', locked: true, negativeMarks: 0.25, markingLabel: 'A wrong answer costs a quarter of its marks', officialNote: '100 questions for 100 marks. Quant gives 30 marks and Reasoning 40.',
    sections: [bankEnglish(30), bankQuant(35, { marks: 30 }), bankReasoning(35, { marks: 40 })]
  }),
  exam({
    id: 'ibps-clerk-prelims', company: 'IBPS Clerk', title: 'IBPS Clerk Prelims', category: 'bank', locked: true, negativeMarks: 0.25, markingLabel: '+1, and −¼ for a wrong answer', officialNote: 'IBPS now calls this post Customer Service Associate.',
    sections: [bankEnglish(30), { ...bankQuant(35), name: 'Numerical Ability' }, bankReasoning(35)]
  }),
  exam({
    id: 'sbi-po-prelims', company: 'SBI PO', title: 'SBI PO Prelims', category: 'bank', locked: true, negativeMarks: 0.25, markingLabel: '+1, and −¼ for a wrong answer', officialNote: 'English has 40 questions since 2026.',
    sections: [bankEnglish(40), bankQuant(30), bankReasoning(30)]
  }),
  exam({
    id: 'cat-official', company: 'CAT', title: 'CAT full length', category: 'management', locked: true, english: true, positiveMarks: 3, negativeMarks: 1, markingLabel: '+3, and −1 for a wrong answer', officialNote: 'The real test also has typed answers with no penalty. Here every question has options.',
    sections: [
      s('Verbal Ability and Reading', 40, [q(16, ['reading'], [1, 2, 2]), q(8, ['jumble'], [1, 2, 2])]),
      s('Data Interpretation and Logic', 40, [q(10, ['di'], [1, 2, 2]), q(8, ['ranking'], [2]), q(4, ['ds', 'syllogism'], [2])]),
      s('Quantitative Ability', 40, [q(9, ['percent', 'profit', 'ratio', 'mixture', 'timework', 'tsd'], [1, 2, 2]), q(6, ['algebra', 'highermath'], [1, 2, 2]), q(4, ['geometry', 'coordinate'], [1, 2, 2]), q(3, ['num', 'prob'], [2])])
    ]
  }),
  exam({
    id: 'gate-ga-official', company: 'GATE', title: 'GATE General Aptitude', category: 'engineering', english: true, minutes: 20, negativeMarks: 1 / 3, markingLabel: 'A wrong answer costs a third of its marks', officialNote: 'In GATE these ten questions share three hours with your subject paper.',
    sections: [
      s('One mark each', 0, [q(2, ['vocab', 'grammar']), q(2, ['percent', 'ratio', 'num']), q(1, ['syllogism'])], { marks: 5 }),
      s('Two marks each', 0, [q(1, ['reading'], [2]), q(2, ['prob', 'di'], [1, 2]), q(1, ['ranking', 'series'], [2]), q(1, ['spatial'], [1, 2])], { marks: 10 })
    ]
  })
];

const test = (id, subject, title, questionCount, minutes, more = {}) => ({ id, subject, company: 'DailyReasoning Original', title, questionCount, parSec: minutes * 60, timed: true, positiveMarks: 1, negativeMarks: 0, markingLabel: 'No negative marking', ...more });
export const SUBJECT_MOCKS = [
  test('orig-subj-quant', 'quant', 'Quantitative Aptitude', 50, 60), test('orig-subj-logic', 'logic', 'Logical Reasoning', 40, 40), test('orig-subj-verbal', 'verbal', 'Verbal Ability', 40, 40),
  test('orig-subj-visual', 'visual', 'Visual reasoning and data', 25, 30), test('orig-subj-subjects', 'subjects', 'Computing, accounts and geography', 30, 30),
  test('orig-full-mixed', 'all', 'Full mixed mock', 100, 90, { negativeMarks: 0.25, markingLabel: '−¼ for a wrong answer' })
];
/* General awareness on its own, for learners whose exam has it. */
export const GA_TESTS = [
  test('ga-news', 'ga', 'Current affairs', 25, 15, { topics: { 'Current affairs': 1 }, news: true }),
  test('ga-all', 'ga', 'General Awareness, all topics', 50, 25, { topics: GA_FACTS }), test('ga-science', 'ga', 'General Science', 25, 15, { topics: SCIENCE }),
  test('ga-history', 'ga', 'History', 20, 10, { topics: { History: 1 } }), test('ga-polity', 'ga', 'Indian polity', 20, 10, { topics: { Polity: 1 } }),
  test('ga-geography', 'ga', 'Geography', 20, 10, { topics: { Geography: 1 } }), test('ga-economy', 'ga', 'Economy', 20, 10, { topics: { Economy: 1 } }),
  test('ga-culture', 'ga', 'Art, culture, sports and awards', 20, 10, { topics: { 'Art and culture': 2, 'Sports and awards': 1 } }), test('ga-computer', 'ga', 'Computer awareness', 20, 10, { topics: { Computer: 1 } })
];

export const CHAPTER_MOCK_LABELS = {
  'percentages': 'Percentages', 'profit-loss': 'Profit, loss and discount', 'interest': 'Simple and compound interest',
  'ratios': 'Ratios and partnership', 'averages': 'Averages and ages', 'hcf-lcm': 'HCF and LCM',
  'number-system': 'Number system', 'tsd': 'Speed, trains and boats', 'time-work': 'Time, work and pipes',
  'mixtures': 'Mixtures and alligation', 'algebra': 'Algebra and equations', 'probability': 'Probability and counting',
  'mensuration': 'Mensuration (2D and 3D)', 'geometry': 'Geometry and triangles', 'number-series': 'Number and letter series',
  'clocks-calendars': 'Clocks and calendars', 'coding-directions': 'Coding, directions and relations',
  'deduction': 'Syllogisms, seating and logic', 'data-sufficiency': 'Data sufficiency',
  'word-relations': 'Synonyms, antonyms and analogies', 'grammar-spot': 'Grammar and sentence correction',
  'para-jumbles': 'Para-jumbles', 'reading-comp': 'Reading comprehension',
  'spatial-mirror': 'Painted cubes and space', 'data-interpretation': 'Data interpretation and tables',
  'prep-computing': 'Computer fundamentals', 'prep-accounts': 'Accounting basics', 'prep-geography': 'Maps and geography'
};
