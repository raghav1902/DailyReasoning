// Verified Official Exam Patterns (checked 2026-12-24 via official portals & major prep summaries).
// Notes explicitly state where live exams include sections outside this app's aptitude scope (e.g. GA/Coding).
export const OFFICIAL_PATTERNS = [
  {
    id: 'tcs-nqt-official',
    company: 'TCS NQT',
    title: 'TCS NQT Foundation + Adv Pattern',
    category: 'placement',
    verifiedDate: '2026-12-24',
    officialNote: 'Integrated Ninja/Digital/Prime structure (approx. counts; exact counts vary slightly per drive). Live Advanced Coding (2 Q, 90 min) excluded from MCQ runner.',
    totalMinutes: 100,
    totalQuestions: 80,
    positiveMarks: 1,
    negativeMarks: 0,
    markingLabel: '+1 / 0 (no negative)',
    sections: [
      { name: 'Numerical Ability', pillar: 'quant', count: 20, minutes: 25 },
      { name: 'Verbal Ability', pillar: 'verbal', count: 25, minutes: 25 },
      { name: 'Reasoning Ability', pillar: 'logic', pillars: ['logic', 'visual'], count: 20, minutes: 25 },
      { name: 'Advanced Quant & Reasoning', pillar: 'quant', pillars: ['quant', 'visual'], count: 15, minutes: 25 }
    ]
  },
  {
    id: 'ssc-cgl-t1',
    company: 'SSC CGL Tier 1',
    title: 'SSC CGL Tier 1 (Aptitude Core)',
    category: 'government',
    verifiedDate: '2026-12-24',
    officialNote: 'Official Tier 1 is 100 Q / 200 M / 60 min (15 min per section, +2 / −0.50). General Awareness (25 Q) is excluded from this aptitude mock.',
    totalMinutes: 45,
    totalQuestions: 75,
    positiveMarks: 2,
    negativeMarks: 0.5,
    markingLabel: '+2 / −0.50',
    sections: [
      { name: 'General Intelligence & Reasoning', pillar: 'logic', pillars: ['logic', 'visual'], count: 25, minutes: 15 },
      { name: 'Quantitative Aptitude', pillar: 'quant', count: 25, minutes: 15 },
      { name: 'English Comprehension', pillar: 'verbal', count: 25, minutes: 15 }
    ]
  },
  {
    id: 'ibps-po-prelims',
    company: 'IBPS PO Prelims',
    title: 'IBPS PO Prelims (Revised Pattern)',
    category: 'bank',
    verifiedDate: '2026-12-24',
    officialNote: 'Official revised pattern: 100 Q / 100 M / 60 min (20 min per section). Eng 30Q/30M, Quant 35Q/30M, Reasoning 35Q/40M; −0.25 negative marking.',
    totalMinutes: 60,
    totalQuestions: 100,
    positiveMarks: 1,
    negativeMarks: 0.25,
    markingLabel: '−¼ negative (100 M total)',
    sections: [
      { name: 'English Language', pillar: 'verbal', count: 30, minutes: 20, marks: 30 },
      { name: 'Quantitative Aptitude', pillar: 'quant', pillars: ['quant', 'visual'], count: 35, minutes: 20, marks: 30 },
      { name: 'Reasoning Ability', pillar: 'logic', count: 35, minutes: 20, marks: 40 }
    ]
  },
  {
    id: 'cat-official',
    company: 'CAT',
    title: 'CAT Full-Length Pattern (MCQ)',
    category: 'management',
    verifiedDate: '2026-12-24',
    officialNote: 'Official CAT: 68 Q / 204 M / 120 min (40 min each). +3 correct, −1 wrong MCQ (0 for TITA non-MCQ in live exam).',
    totalMinutes: 120,
    totalQuestions: 68,
    positiveMarks: 3,
    negativeMarks: 1,
    markingLabel: '+3 / −1 (MCQ)',
    sections: [
      { name: 'VARC', pillar: 'verbal', count: 24, minutes: 40 },
      { name: 'DILR', pillar: 'logic', pillars: ['visual', 'logic'], count: 22, minutes: 40 },
      { name: 'Quantitative Ability', pillar: 'quant', count: 22, minutes: 40 }
    ]
  },
  {
    id: 'rrb-group-d-cbt',
    company: 'RRB Group D',
    title: 'RRB Group D (Math + Reasoning)',
    category: 'railways',
    verifiedDate: '2026-12-24',
    officialNote: 'Official CBT is 100 Q / 100 M / 90 min (+1 / −⅓). Science (25 Q) and GA (20 Q) are excluded; this covers the 55 Q Reasoning + Math core.',
    totalMinutes: 50,
    totalQuestions: 55,
    positiveMarks: 1,
    negativeMarks: 1 / 3,
    markingLabel: '+1 / −⅓',
    sections: [
      { name: 'General Intelligence & Reasoning', pillar: 'logic', pillars: ['logic', 'visual'], count: 30, minutes: 27 },
      { name: 'Mathematics', pillar: 'quant', count: 25, minutes: 23 }
    ]
  },
  {
    id: 'gate-ga-official',
    company: 'GATE GA',
    title: 'GATE General Aptitude (10 Q)',
    category: 'engineering',
    verifiedDate: '2026-12-24',
    officialNote: 'Official GA: 10 Q / 15 M (5 × 1-mark, 5 × 2-mark). Negative marking: −⅓ for 1-mark MCQ, −⅔ for 2-mark MCQ.',
    totalMinutes: 25,
    totalQuestions: 10,
    positiveMarks: 1.5,
    negativeMarks: 0.5,
    markingLabel: '5×1M + 5×2M (−⅓ / −⅔)',
    sections: [
      { name: 'Verbal & Analytical Aptitude', pillar: 'verbal', count: 4, minutes: 10 },
      { name: 'Quantitative & Spatial Aptitude', pillar: 'quant', pillars: ['visual', 'quant'], count: 6, minutes: 15 }
    ]
  }
];

export const SUBJECT_MOCKS = [
  { id: 'orig-subj-quant', subject: 'quant', company: 'DailyReasoning Original', title: 'Quantitative Aptitude — Original Drill (50 Q)', questionCount: 50, parSec: 3600, timed: true, positiveMarks: 1, negativeMarks: 0, markingLabel: '+1 / 0' },
  { id: 'orig-subj-logic', subject: 'logic', company: 'DailyReasoning Original', title: 'Logical Reasoning — Original Drill (40 Q)', questionCount: 40, parSec: 2400, timed: true, positiveMarks: 1, negativeMarks: 0, markingLabel: '+1 / 0' },
  { id: 'orig-subj-verbal', subject: 'verbal', company: 'DailyReasoning Original', title: 'Verbal Ability — Original Drill (40 Q)', questionCount: 40, parSec: 2400, timed: true, positiveMarks: 1, negativeMarks: 0, markingLabel: '+1 / 0' },
  { id: 'orig-subj-visual', subject: 'visual', company: 'DailyReasoning Original', title: 'Visual & DI — Original Drill (25 Q)', questionCount: 25, parSec: 1800, timed: true, positiveMarks: 1, negativeMarks: 0, markingLabel: '+1 / 0' },
  { id: 'orig-subj-subjects', subject: 'subjects', company: 'DailyReasoning Original', title: 'Computing, Accounts & Geo — Original (30 Q)', questionCount: 30, parSec: 1800, timed: true, positiveMarks: 1, negativeMarks: 0, markingLabel: '+1 / 0' },
  { id: 'orig-full-mixed', subject: 'all', company: 'DailyReasoning Original', title: 'Full Original Mixed Mock (100 Q)', questionCount: 100, parSec: 5400, timed: true, positiveMarks: 1, negativeMarks: 0.25, markingLabel: '+1 / −¼' }
];

export const CHAPTER_MOCK_LABELS = {
  'percentages': 'Percentages', 'profit-loss': 'Profit, Loss & Discount', 'interest': 'Simple & Compound Interest',
  'ratios': 'Ratios & Partnership', 'averages': 'Averages & Ages', 'hcf-lcm': 'HCF & LCM',
  'number-system': 'Number System', 'tsd': 'Speed, Trains & Boats', 'time-work': 'Time, Work & Pipes',
  'mixtures': 'Mixtures & Alligation', 'algebra': 'Algebra & Equations', 'probability': 'Probability & P&C',
  'mensuration': 'Mensuration (2D & 3D)', 'geometry': 'Geometry & Triangles', 'number-series': 'Number & Letter Series',
  'clocks-calendars': 'Clocks & Calendars', 'coding-directions': 'Coding, Directions & Blood Rel.',
  'deduction': 'Syllogisms, Seating & Logic', 'data-sufficiency': 'Data Sufficiency',
  'word-relations': 'Synonyms, Antonyms & Analogies', 'grammar-spot': 'Grammar & Sentence Correction',
  'para-jumbles': 'Para-Jumbles', 'reading-comp': 'Reading Comprehension',
  'spatial-mirror': 'Painted Cubes & Spatial', 'data-interpretation': 'Data Interpretation & Tables',
  'prep-computing': 'Computer Fundamentals', 'prep-accounts': 'Accounting Basics', 'prep-geography': 'Maps & Geography'
};
