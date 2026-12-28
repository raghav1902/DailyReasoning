// 12 additional verified exam guides (bringing Exams Hub from 9 → 21 guides).
export const EXAMS_MORE = [
  {
    slug: 'ibps-clerk',
    name: 'IBPS Clerk',
    fullName: 'IBPS Customer Service Associate (CRP Clerk)',
    category: 'banking',
    categoryLabel: 'Banking',
    color: 'logic',
    conductingBody: 'Institute of Banking Personnel Selection (IBPS)',
    officialUrl: 'https://www.ibps.in',
    duration: '60 min (Prelims) · 20 min/section',
    questionsMarks: '100 Q / 100 M (Prelims)',
    negativeMarking: '−¼ (0.25) per wrong answer',
    avgTime: '34–40 sec / Q',
    seoTitle: 'IBPS Clerk Exam Pattern, Prelims & Mains Marks | DailyReasoning',
    description: 'IBPS Clerk Prelims (100 Q / 60 min) and Mains (160 Q / 200 M / 125 min) exam pattern, sectional timers, no-interview rule, and speed strategy.',
    keywords: 'IBPS Clerk exam pattern 2026, IBPS Clerk mains marks, IBPS Clerk syllabus, bank clerk no interview',
    quickAnswer: 'IBPS Clerk has two CBT stages and no interview. Prelims runs 100 Q / 100 M in 60 minutes (English 30 Q, Numerical Ability 35 Q, Reasoning 35 Q; 20 minutes each, −0.25 penalty). Mains carries 160 Q / 200 M in 125 minutes across four timed sections and decides final merit.',
    sections: [
      { name: 'English Language (Prelims)', questions: '30', marks: '30', time: '20 min' },
      { name: 'Numerical Ability (Prelims)', questions: '35', marks: '35', time: '20 min' },
      { name: 'Reasoning Ability (Prelims)', questions: '35', marks: '35', time: '20 min' }
    ],
    stages: 'Prelims (Qualifying) → Mains (160 Q / 200 M / 125 min, Final Merit). No interview.',
    highWeightage: [
      'Quant: Simplification/Approximation (10–15 Q), Number Series, basic DI, Arithmetic word problems.',
      'Reasoning: Straightforward Linear/Circular/Floor Puzzles, Syllogisms, Inequalities, Coding, Blood Relations.',
      'English: Reading Comprehension, Error Spotting, Cloze Test, Fillers.'
    ],
    strategy: 'Clerk Prelims cutoffs sit high because questions stay direct. Aim for rapid simplification (under 20 sec/Q) and near-zero careless errors under −0.25 negative marking.',
    faqs: [
      { q: 'Does IBPS Clerk conduct an interview?', a: 'No. Selection rests strictly on Mains examination merit.' },
      { q: 'How many questions are in IBPS Clerk Mains?', a: '160 MCQs for 200 marks across 125 minutes with individual sectional timers (GA 40/50, English 40/40, Reasoning 40/60, Quant 40/50).' }
    ]
  },
  {
    slug: 'sbi-clerk',
    name: 'SBI Clerk',
    fullName: 'State Bank of India — Junior Associate (Customer Support & Sales)',
    category: 'banking',
    categoryLabel: 'Banking',
    color: 'logic',
    conductingBody: 'State Bank of India (SBI)',
    officialUrl: 'https://sbi.co.in/web/careers',
    duration: '60 min (Prelims) · 20 min/section',
    questionsMarks: '100 Q / 100 M (Prelims)',
    negativeMarking: '−¼ (0.25) per wrong answer',
    avgTime: '34–40 sec / Q',
    seoTitle: 'SBI Clerk Exam Pattern, Mains 190 Q & LPT Guide | DailyReasoning',
    description: 'SBI Clerk (Junior Associate) Prelims and Mains pattern (190 Q / 200 M / 160 min), no interview rule, Local Language Proficiency Test, and prep priorities.',
    keywords: 'SBI Clerk exam pattern 2026, SBI Junior Associate mains marks, SBI Clerk syllabus, SBI Clerk LPT',
    quickAnswer: 'SBI Clerk Prelims runs 100 Q / 100 M in 60 minutes (English 30 Q, Numerical Ability 35 Q, Reasoning 35 Q; 20 min/section, −0.25 penalty). Mains runs 190 Q / 200 M in 160 minutes with zero interview—only a Local Language Proficiency Test (LPT) if applicable.',
    sections: [
      { name: 'English Language (Prelims)', questions: '30', marks: '30', time: '20 min' },
      { name: 'Numerical Ability (Prelims)', questions: '35', marks: '35', time: '20 min' },
      { name: 'Reasoning Ability (Prelims)', questions: '35', marks: '35', time: '20 min' }
    ],
    stages: 'Prelims (Qualifying) → Mains (190 Q / 200 M / 160 min) → Local Language Proficiency Test (LPT). No interview.',
    highWeightage: [
      'Mains Reasoning & Computer Aptitude carries 60 marks (50 Q × 1.2 M).',
      'Prelims rewards rapid Speed Math, Tables/Bar DI, and clean 2-minute basic seating puzzles.',
      'Check state language proficiency rules carefully before submitting your state preference.'
    ],
    strategy: 'Build speed on Prelims simplifications first, then layer financial awareness and moderate Mains DI sets once mock accuracy crosses 88%.',
    faqs: [
      { q: 'What is the difference between SBI Clerk and IBPS Clerk Mains?', a: 'SBI Clerk Mains has 190 Q in 160 minutes (200 marks), while IBPS Clerk Mains has 160 Q in 125 minutes (200 marks).' },
      { q: 'Who must take the SBI Clerk LPT?', a: 'Candidates who did not study the selected state’s specified local language in Class 10 or Class 12 must pass the qualifying language test before final joining.' }
    ]
  },
  {
    slug: 'rrb-group-d',
    name: 'RRB Group D',
    fullName: 'Railway Recruitment Board — Level 1 (Group D)',
    category: 'railways',
    categoryLabel: 'Railways',
    color: 'subjects',
    conductingBody: 'Railway Recruitment Boards (RRBs)',
    officialUrl: 'https://www.rrbapply.gov.in',
    duration: '90 min (combined CBT)',
    questionsMarks: '100 Q / 100 M',
    negativeMarking: '−⅓ (0.33) per wrong answer',
    avgTime: '54 sec / Q',
    seoTitle: 'RRB Group D Exam Pattern, CBT Marks & Science Weightage | DailyReasoning',
    description: 'RRB Group D CBT pattern: Reasoning 30 Q, Math 25 Q, General Science 25 Q, GA 20 Q (90 min, −⅓ penalty), PET stage, and zero-English advantage.',
    keywords: 'RRB Group D exam pattern 2026, RRB Group D syllabus, railway group D negative marking, RRB Group D PET',
    quickAnswer: 'RRB Group D CBT asks 100 MCQs for 100 marks in 90 minutes with no sectional timers and −⅓ negative marking: Reasoning (30 Q), Mathematics (25 Q), Class 10 General Science (25 Q), and General Awareness (20 Q). There is no English section. Shortlisted candidates clear PET, DV, and Medical.',
    sections: [
      { name: 'General Intelligence & Reasoning', questions: '30', marks: '30', time: 'Shared 90 min' },
      { name: 'Mathematics', questions: '25', marks: '25', time: 'Shared 90 min' },
      { name: 'General Science (Class 10)', questions: '25', marks: '25', time: 'Shared 90 min' },
      { name: 'General Awareness & Current Affairs', questions: '20', marks: '20', time: 'Shared 90 min' }
    ],
    stages: 'CBT (100 Q / 90 min) → Physical Efficiency Test (PET) → Document Verification & Medical.',
    highWeightage: [
      'Reasoning (30%): Series, Analogy, Coding, Syllogism, Venn, Directions, Mathematical Operations.',
      'Math (25%): Number System, BODMAS, HCF/LCM, Ratios, Percentages, Mensuration, TSD, Time & Work.',
      'Science (25%): NCERT Class 9–10 Physics numericals, Chemistry reactions, Biology basics.'
    ],
    strategy: 'Finish GA and Science in 22–25 minutes so you enjoy 65+ calm minutes for the 55 Math & Reasoning questions. Train running stamina early for PET alongside CBT mocks.',
    faqs: [
      { q: 'Does RRB Group D have an English section?', a: 'No. The CBT covers only Reasoning, Math, General Science, and General Awareness.' },
      { q: 'What is the negative marking penalty in RRB Group D?', a: 'Each incorrect answer deducts ⅓ (0.33) marks.' }
    ]
  },
  {
    slug: 'ssc-chsl',
    name: 'SSC CHSL',
    fullName: 'SSC Combined Higher Secondary Level (10+2)',
    category: 'government',
    categoryLabel: 'Government',
    color: 'quant',
    conductingBody: 'Staff Selection Commission (SSC)',
    officialUrl: 'https://ssc.gov.in',
    duration: '60 min (Tier 1) · 15 min/section',
    questionsMarks: '100 Q / 200 M (Tier 1)',
    negativeMarking: '+2 / −0.50 (Tier 1) · −1 (Tier 2)',
    avgTime: '36 sec / Q',
    seoTitle: 'SSC CHSL Tier 1 & Tier 2 Exam Pattern, Timing & Typing | DailyReasoning',
    description: 'Complete SSC CHSL pattern for LDC/JSA/DEO: 15-minute sectional timing in Tier 1, Tier 2 marks, Computer test, typing speed requirements, and prep guide.',
    keywords: 'SSC CHSL exam pattern 2026, SSC CHSL syllabus, SSC CHSL negative marking, SSC CHSL typing test',
    quickAnswer: 'SSC CHSL Tier 1 is a 60-minute qualifying CBT with 100 Q / 200 M across four 15-minute sections (English, Reasoning, Quant, GA; +2 / −0.50). Tier 2 adds deeper CBT modules (−1 penalty), Computer Knowledge, and a mandatory Skill / Typing Test.',
    sections: [
      { name: 'English Language', questions: '25', marks: '50', time: '15 min' },
      { name: 'General Intelligence & Reasoning', questions: '25', marks: '50', time: '15 min' },
      { name: 'Quantitative Aptitude', questions: '25', marks: '50', time: '15 min' },
      { name: 'General Awareness', questions: '25', marks: '50', time: '15 min' }
    ],
    stages: 'Tier 1 (Qualifying CBT) → Tier 2 (Merit CBT + Computer Knowledge + Typing/Skill Test).',
    highWeightage: [
      'Quant: Percentage, Profit/Loss, Ratio, TSD, Geometry triangles/circles, Algebra, Trig basics.',
      'Reasoning: Coding, Number/Letter Series, Analogies, Mirror/Paper fold, Syllogism.',
      'English: Grammar Error Spotting, Active/Passive, Narration, Cloze Test, Idioms.'
    ],
    strategy: 'Start 15 minutes of typing practice twice a week months before Tier 2. On Tier 1, protect near-90% accuracy in Reasoning and English to stay comfortably above normalized shift cutoffs.',
    faqs: [
      { q: 'Does SSC CHSL Tier 1 have sectional timers?', a: 'Yes, each of the 4 sections gets an individual 15-minute timer (60 min total).' },
      { q: 'Is the typing test optional in SSC CHSL?', a: 'No, passing the Skill/Typing Test in Tier 2 is mandatory for LDC/JSA/DEO appointments.' }
    ]
  },
  {
    slug: 'ssc-mts',
    name: 'SSC MTS',
    fullName: 'SSC Multi-Tasking (Non-Technical) Staff & Havaldar',
    category: 'government',
    categoryLabel: 'Government',
    color: 'quant',
    conductingBody: 'Staff Selection Commission (SSC)',
    officialUrl: 'https://ssc.gov.in',
    duration: '90 min (2 × 45 min sessions)',
    questionsMarks: '90 Q / 270 M',
    negativeMarking: 'Session I: 0 · Session II: −1 (+3 right)',
    avgTime: '67.5 sec (S1) · 54 sec (S2)',
    seoTitle: 'SSC MTS Exam Pattern, Session I vs Session II Marking | DailyReasoning',
    description: 'SSC MTS CBT pattern explained clearly: why Session I (Math + Reasoning) has NO negative marking while Session II (GA + English) carries −1 penalty.',
    keywords: 'SSC MTS exam pattern 2026, SSC MTS negative marking session 1 2, SSC MTS syllabus',
    quickAnswer: 'SSC MTS holds two 45-minute mandatory sessions on the same day (90 Q / 270 M, +3 per correct). Session I (Math 20 Q + Reasoning 20 Q) is qualifying with ZERO negative marking. Session II (GA 25 Q + English 25 Q) carries −1 negative marking and decides final merit.',
    sections: [
      { name: 'Session I — Numerical & Math Ability', questions: '20', marks: '60', time: 'Shared 45 min' },
      { name: 'Session I — Reasoning & Problem Solving', questions: '20', marks: '60', time: 'Shared 45 min' },
      { name: 'Session II — General Awareness', questions: '25', marks: '75', time: 'Shared 45 min' },
      { name: 'Session II — English Language', questions: '25', marks: '75', time: 'Shared 45 min' }
    ],
    stages: 'Session I (Qualifying) → Session II (Merit-determining) → PET/PST (Havaldar posts only).',
    highWeightage: [
      'Session I (Zero penalty!): Basic arithmetic, HCF/LCM, Percentages, Ratios, Series, Coding, Directions.',
      'Session II (Merit!): Static GK, Current Affairs, English Grammar, Vocab, Idioms & Cloze Test.'
    ],
    strategy: 'Never leave a single Session I question blank since there is zero negative marking. Save your tightest elimination discipline strictly for Session II where every wrong answer drops −1 mark.',
    faqs: [
      { q: 'Which session decides the final SSC MTS merit list?', a: 'Session II (General Awareness + English Language) determines final merit once you qualify Session I.' },
      { q: 'Is there negative marking in SSC MTS Session I?', a: 'No, Session I has zero negative marking.' }
    ]
  },
  {
    slug: 'afcat',
    name: 'AFCAT',
    fullName: 'Air Force Common Admission Test (IAF)',
    category: 'defence',
    categoryLabel: 'Defence',
    color: 'puzzles',
    conductingBody: 'Indian Air Force (IAF)',
    officialUrl: 'https://afcat.cdac.in',
    duration: '120 min (AFCAT)',
    questionsMarks: '100 Q / 300 M (+3 / −1)',
    negativeMarking: '−1 mark (⅓) per wrong answer',
    avgTime: '72 sec / Q',
    seoTitle: 'AFCAT Exam Pattern, Marking Scheme & Reasoning Topics | DailyReasoning',
    description: 'Complete AFCAT guide: 100 Q / 300 M in 2 hours (+3 / −1), Verbal, Numerical, Reasoning & Military Aptitude, GA, and optional EKT for technical branches.',
    keywords: 'AFCAT exam pattern 2026, AFCAT syllabus, AFCAT negative marking, AFCAT EKT',
    quickAnswer: 'AFCAT is a 2-hour CBT with 100 questions worth 300 marks (+3 correct, −1 wrong) covering General Awareness, Verbal Ability, Numerical Ability, and Reasoning & Military Aptitude. Technical branch applicants also take the 45-minute EKT (50 Q / 150 M).',
    sections: [
      { name: 'General Awareness', questions: '~25', marks: '~75', time: 'Shared 120 min' },
      { name: 'Verbal Ability in English', questions: '~30', marks: '~90', time: 'Shared 120 min' },
      { name: 'Numerical Ability', questions: '~20', marks: '~60', time: 'Shared 120 min' },
      { name: 'Reasoning & Military Aptitude', questions: '~25', marks: '~75', time: 'Shared 120 min' }
    ],
    stages: 'AFCAT CBT (+ EKT if technical) → AFSB Interview (5 days) → Medical.',
    highWeightage: [
      'Spatial & Visual Reasoning: Embedded figures, dot situation, odd figure out, Venn diagrams.',
      'Numerical Ability: Decimals, Fractions, Time & Work, Averages, Profit/Loss, Percentages, SI/CI, TSD.',
      'English: Reading Comprehension, Synonyms/Antonyms, Idioms, Error Detection.'
    ],
    strategy: 'Because there are no sectional timers and Military Aptitude carries predictable visual questions, clear English and spatial items first to push calmly above the 160–180+/300 safe cushion.',
    faqs: [
      { q: 'What is the negative marking in AFCAT?', a: '+3 for each correct answer and −1 for each wrong answer.' },
      { q: 'Who takes the EKT exam?', a: 'Candidates applying for Ground Duty (Technical) branches take the 45-minute Engineering Knowledge Test.' }
    ]
  },
  {
    slug: 'xat',
    name: 'XAT',
    fullName: 'Xavier Aptitude Test (XLRI & 160+ B-Schools)',
    category: 'management',
    categoryLabel: 'MBA',
    color: 'verbal',
    conductingBody: 'XLRI Jamshedpur',
    officialUrl: 'https://xatonline.in',
    duration: '180 min (170m Part 1 + 10m GK)',
    questionsMarks: '~95 Q / 95 M',
    negativeMarking: '−0.25 wrong · −0.10 skip > 8',
    avgTime: '~2 min / Q (Part 1)',
    seoTitle: 'XAT Exam Pattern, Decision Making & Skip Penalty Rule | DailyReasoning',
    description: 'XAT exam pattern explained: VALR, Decision Making (DM), QA & DI, GK (Part 2), −0.25 wrong penalty, and the unique −0.10 unattempted penalty after 8 skips.',
    keywords: 'XAT exam pattern 2026, XAT unattempted penalty 8 questions, XAT decision making, XLRI entrance',
    quickAnswer: 'XAT is a 180-minute CBT with ~95 questions split into Part 1 (170 min: VALR, Decision Making, QA & DI) and Part 2 (10 min: GK, excluded from percentile). Incorrect Part 1 answers deduct −0.25, and skipping more than 8 consecutive/total Part 1 questions triggers −0.10 per extra unattempted question.',
    sections: [
      { name: 'Verbal & Logical Ability (VALR)', questions: '~26', marks: '~26', time: 'Shared 170 min' },
      { name: 'Decision Making (DM)', questions: '~21', marks: '~21', time: 'Shared 170 min' },
      { name: 'Quantitative Ability & DI', questions: '~28', marks: '~28', time: 'Shared 170 min' },
      { name: 'General Knowledge (Part 2)', questions: '~20', marks: '~20', time: '10 min (not in %ile)' }
    ],
    stages: 'XAT CBT → Shortlisting (XLRI / XIMB / IMT / GIM etc.) → GD / WAT / Personal Interview.',
    highWeightage: [
      'Decision Making: Ethical dilemmas, business trade-offs, stakeholder balance (unique to XAT!).',
      'VALR: Dense inference RC, poems, critical reasoning.',
      'QA & DI: Arithmetic, Algebra, Geometry, multi-chart caselets.'
    ],
    strategy: 'Manage the 8-skip allowance intentionally—if you leave 18 blanks, you lose −1.00 automatic penalty. Take educated 50/50 guesses on narrow options rather than leaving huge blank blocks.',
    faqs: [
      { q: 'Does GK count toward the XAT percentile?', a: 'No. Part 2 GK scores are not included in XAT percentile calculation, though XLRI considers them during interview shortlisting.' },
      { q: 'How does the XAT unattempted question penalty work?', a: 'After 8 unattempted Part 1 questions, each extra skipped question incurs −0.10 negative marks.' }
    ]
  },
  {
    slug: 'nmat',
    name: 'NMAT',
    fullName: 'NMAT by GMAC (NMIMS & Partner B-Schools)',
    category: 'management',
    categoryLabel: 'MBA',
    color: 'verbal',
    conductingBody: 'GMAC (Graduate Management Admission Council)',
    officialUrl: 'https://www.mba.com/exams/nmat',
    duration: '120 min (fixed section timers)',
    questionsMarks: '108 Q · Scaled 36–360',
    negativeMarking: 'No negative marking',
    avgTime: '47–87 sec / Q by section',
    seoTitle: 'NMAT Exam Pattern, Adaptive Scoring & Zero Penalty Strategy | DailyReasoning',
    description: 'NMAT by GMAC complete guide: 108 questions across Language (28m), Quant (52m), and Logical (40m), scaled 36–360 score, adaptive rules, and zero negative marking.',
    keywords: 'NMAT exam pattern 2026, NMAT adaptive scoring, NMAT negative marking, NMAT section order',
    quickAnswer: 'NMAT is a 120-minute adaptive CBT with 108 questions (36 Language in 28 min, 36 Quant in 52 min, 36 Logical in 40 min). Scores scale from 36 to 360 (12–120 per section). There is ZERO negative marking, and you choose your own section order—but you cannot skip questions inside a section.',
    sections: [
      { name: 'Language Skills', questions: '36', marks: '12–120 scaled', time: '28 min' },
      { name: 'Quantitative Skills', questions: '36', marks: '12–120 scaled', time: '52 min' },
      { name: 'Logical Reasoning', questions: '36', marks: '12–120 scaled', time: '40 min' }
    ],
    stages: 'NMAT CBT (up to 3 attempts in window) → B-School Shortlisting → Interview / WAT.',
    highWeightage: [
      'Language: Speed RC, analogies, para-jumbles, error identification (only 46 sec/Q!).',
      'Quant: Arithmetic, Number properties, Probability, DI tables/graphs.',
      'Logical: Input-output, assumptions/conclusions, arrangements, coding.'
    ],
    strategy: 'Because NMAT is computer-adaptive with NO going back and zero negative marking, never leave a question unanswered at the end of a timer—unattempted questions carry heavy scaling drag.',
    faqs: [
      { q: 'Can I pick my section order in NMAT?', a: 'Yes, candidates pick their preferred order among the 3 sections before beginning.' },
      { q: 'Is there negative marking in NMAT?', a: 'No, zero negative marking for wrong answers—just be sure to answer every question before time runs out.' }
    ]
  },
  {
    slug: 'snap',
    name: 'SNAP',
    fullName: 'Symbiosis National Aptitude Test',
    category: 'management',
    categoryLabel: 'MBA',
    color: 'verbal',
    conductingBody: 'Symbiosis International University (SIU)',
    officialUrl: 'https://www.snaptest.org',
    duration: '60 min',
    questionsMarks: '60 Q / 60 M',
    negativeMarking: '−¼ (0.25) per wrong answer',
    avgTime: '60 sec / Q',
    seoTitle: 'SNAP Exam Pattern, 60-Min Sprint & Marking Scheme | DailyReasoning',
    description: 'SNAP complete guide: 60 MCQs in 60 minutes (+1 / −0.25), no sectional timers, English, Quant-DI-DS, Analytical Reasoning, and speed-first tactics.',
    keywords: 'SNAP exam pattern 2026, SNAP syllabus, SNAP negative marking, SIBM Pune cutoff',
    quickAnswer: 'SNAP is a high-speed 60-minute CBT with 60 MCQs for 60 marks (+1 correct, −0.25 wrong) and NO sectional timers. It tests General English, Quantitative–DI–Data Sufficiency, and Analytical & Logical Reasoning—rewarding rapid 1-minute selection.',
    sections: [
      { name: 'General English', questions: '~15', marks: '~15', time: 'Shared 60 min' },
      { name: 'Analytical & Logical Reasoning', questions: '~25', marks: '~25', time: 'Shared 60 min' },
      { name: 'Quant, DI & Data Sufficiency', questions: '~20', marks: '~20', time: 'Shared 60 min' }
    ],
    stages: 'SNAP CBT (best score across up to 3 slots) → GE / PI at Symbiosis institutes.',
    highWeightage: [
      'Logical Reasoning (~42% of total paper!): Clocks, calendars, coding, series, syllogisms, arrangements.',
      'Quant: Percentages, Ratios, TSD, Time & Work, P&C, Probability, Mensuration.',
      'English: Grammar, Idioms, Figures of speech, Vocab (short passages or none).'
    ],
    strategy: 'Finish the 15 English questions inside 8–10 minutes first to bank ~50 full minutes for the 45 Reasoning and Quant problems.',
    faqs: [
      { q: 'Does SNAP have sectional timing or sectional cutoffs?', a: 'No. SNAP uses one shared 60-minute clock and evaluates total overall score.' },
      { q: 'Can I take more than one SNAP attempt?', a: 'Yes, candidates can typically take up to 3 slots in a cycle; your best score counts.' }
    ]
  },
  {
    slug: 'infosys-sp',
    name: 'Infosys SP / PP',
    fullName: 'Infosys Specialist Programmer / Power Programmer Track',
    category: 'placement',
    categoryLabel: 'Placements',
    color: 'subjects',
    conductingBody: 'Infosys (incl. HackWithInfy pipeline)',
    officialUrl: 'https://www.infosys.com/careers.html',
    duration: '180 min (3 hrs pure coding)',
    questionsMarks: '3 DSA Coding Questions',
    negativeMarking: 'Hidden test-case scoring',
    avgTime: '30m / 60m / 90m split',
    seoTitle: 'Infosys SP & PP Exam Pattern, DSA Topics & Package Guide | DailyReasoning',
    description: 'Infosys Specialist Programmer (SP), Power Programmer (PP), and DSE tracks explained: 3-hour coding assessment (Easy/Medium/Hard DP & Graphs), packages & prep roadmap.',
    keywords: 'Infosys SP exam pattern 2026, Infosys specialist programmer syllabus, HackWithInfy coding rounds, DSE vs SP',
    quickAnswer: 'Unlike the standard SE aptitude test, Infosys SP/PP candidates write a 3-hour pure coding assessment with 3 algorithmic questions: 1 Easy (arrays/strings), 1 Medium (greedy/sliding window/trees), and 1 Hard (DP/graphs/backtracking). Solving 1.5–2+ qualifies for DSE; cracking Hard/all 3 opens SP/PP interviews (~₹9.5–12+ LPA approx.).',
    sections: [
      { name: 'Question 1 — Easy (Implementation / Arrays)', questions: '1', marks: 'Partial/Full', time: '~25–30 min' },
      { name: 'Question 2 — Medium (Greedy / Trees / Two Pointer)', questions: '1', marks: 'Partial/Full', time: '~55–60 min' },
      { name: 'Question 3 — Hard (DP / Graphs / Backtracking)', questions: '1', marks: 'Partial/Full', time: '~90 min' }
    ],
    stages: 'Coding Assessment (or HackWithInfy) → Rigorous Technical DSA + CS Interview → HR.',
    highWeightage: [
      'Dynamic Programming (1D/2D knapsack, subsequences, bitmask basics).',
      'Graphs (BFS/DFS, Dijkstra, MST, topological sort).',
      'Greedy intervals, Prefix Sums, Hashing, Binary Search on Answer.'
    ],
    strategy: 'Secure 100% test cases on Q1 quickly, lock partial brute-force/memoized passes on Q2 and Q3 if stuck, and watch strict time/space constraints (`O(n log n)` vs `O(n²)`).',
    faqs: [
      { q: 'Does Infosys SP include standard aptitude MCQs?', a: 'No. SP/PP hiring tracks focus on the 3-hour pure DSA coding assessment, though strong reasoning speed helps enormously in spotting patterns.' },
      { q: 'What is the approximate package difference between SE, DSE, and SP?', a: 'Approximate historical CTC bands: SE ~₹3.6–4.0 LPA, DSE ~₹6.25–8.0 LPA, and SP/PP ~₹9.5–12+ LPA (varies by drive/campus).' }
    ]
  },
  {
    slug: 'nda',
    name: 'NDA',
    fullName: 'National Defence Academy & Naval Academy Exam (UPSC)',
    category: 'defence',
    categoryLabel: 'Defence',
    color: 'puzzles',
    conductingBody: 'Union Public Service Commission (UPSC)',
    officialUrl: 'https://upsc.gov.in',
    duration: '5 hrs (2 × 2.5 hr OMR papers)',
    questionsMarks: '270 Q / 900 M (+ 900 SSB)',
    negativeMarking: '−⅓ mark (Math −0.83, GAT −1.33)',
    avgTime: '75 sec (Math) · 60 sec (GAT)',
    seoTitle: 'NDA Exam Pattern, Math & GAT Negative Marking | DailyReasoning',
    description: 'UPSC NDA offline OMR exam guide: Paper I Math (120 Q / 300 M), Paper II GAT (150 Q / 600 M), −⅓ negative marking, SSB 900 marks, and prep strategy.',
    keywords: 'NDA exam pattern 2026, NDA syllabus maths GAT, NDA negative marking, UPSC NDA written',
    quickAnswer: 'NDA is an offline OMR exam held twice a year with two 2.5-hour papers totaling 900 marks: Paper I Mathematics (120 Q / 300 M, +2.5 / −0.83) and Paper II GAT (150 Q / 600 M, +4 / −1.33). Written qualifiers advance to the 900-mark SSB Interview.',
    sections: [
      { name: 'Paper I — Mathematics', questions: '120', marks: '300', time: '150 min' },
      { name: 'Paper II — GAT (English 50 Q + GK/Science 100 Q)', questions: '150', marks: '600', time: '150 min' }
    ],
    stages: 'Written OMR (900 M) → 5-Day SSB Interview (900 M) → Medical Exam.',
    highWeightage: [
      'Math: Matrices/Determinants, Trigonometry, Algebra, Vector/3D, Calculus, Probability & Statistics.',
      'GAT: English (200 M — huge ROI!), Physics, Chemistry, General Science, History, Geography & Current Events.'
    ],
    strategy: 'Remember both papers carry separate qualifying cutoffs (often ~25% per paper) plus overall merit—never ignore Math or English while chasing GK facts.',
    faqs: [
      { q: 'Is NDA conducted online or offline?', a: 'NDA is an offline pen-and-paper OMR exam conducted twice annually by UPSC.' },
      { q: 'How much negative marking applies in NDA?', a: 'One-third of each question’s value: −0.83 per wrong Math MCQ and −1.33 per wrong GAT MCQ.' }
    ]
  },
  {
    slug: 'cds',
    name: 'CDS',
    fullName: 'Combined Defence Services Examination (UPSC)',
    category: 'defence',
    categoryLabel: 'Defence',
    color: 'puzzles',
    conductingBody: 'Union Public Service Commission (UPSC)',
    officialUrl: 'https://upsc.gov.in',
    duration: '2 hrs per paper (OMR)',
    questionsMarks: '300 M (IMA/INA/AFA) · 200 M (OTA)',
    negativeMarking: '−⅓ of assigned mark',
    avgTime: '60 sec (Eng/GK) · 72 sec (Math)',
    seoTitle: 'CDS Exam Pattern, IMA/INA/AFA vs OTA Marks & Marking | DailyReasoning',
    description: 'UPSC CDS offline exam guide: English, GK, and Elementary Math (100 M each, 2 hrs each), OTA exemption from Math, −⅓ penalty, and SSB stage.',
    keywords: 'CDS exam pattern 2026, CDS OTA vs IMA syllabus, CDS elementary mathematics, CDS negative marking',
    quickAnswer: 'CDS is an offline OMR exam by UPSC. IMA, INA, and AFA candidates take three 2-hour papers (English 100 M, GK 100 M, Elementary Math 100 M = 300 M total). OTA candidates skip Math and write only English and GK (200 M). Negative marking is −⅓ of each question’s marks.',
    sections: [
      { name: 'English', questions: '~120', marks: '100', time: '120 min' },
      { name: 'General Knowledge', questions: '~120', marks: '100', time: '120 min' },
      { name: 'Elementary Mathematics (skip for OTA)', questions: '~100', marks: '100', time: '120 min' }
    ],
    stages: 'Written OMR → SSB Interview → Medical & Merit.',
    highWeightage: [
      'Elementary Math: Arithmetic, Algebra, Trigonometry, Geometry, Mensuration, Statistics (Class 10–11 core).',
      'English: Grammar, Spotting Errors, Ordering of Sentences, Comprehension, Idioms.',
      'GK: NCERT Science (huge share!), Polity, Modern History, Geography & Defence Current Affairs.'
    ],
    strategy: 'Every paper demands clearing a sectional minimum (~20% typically). Push English and Elementary Math cleanly to offset unpredictable GK shifts.',
    faqs: [
      { q: 'Do OTA candidates need to write Mathematics in CDS?', a: 'No. Officers’ Training Academy (OTA) candidates write only English and General Knowledge (200 marks total).' },
      { q: 'What is the negative marking in CDS?', a: 'One-third (⅓) of the marks allotted to the wrong question are deducted.' }
    ]
  }
];
