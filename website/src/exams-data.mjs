// Verified Indian competitive & placement exam guides (checked Dec 2026).
// Always note that official conducting bodies may update dates, counts, or rules per cycle.
export const EXAMS = [
  {
    slug: 'ssc-cgl',
    name: 'SSC CGL',
    fullName: 'Staff Selection Commission — Combined Graduate Level',
    category: 'government',
    categoryLabel: 'Government',
    color: 'quant',
    conductingBody: 'Staff Selection Commission (SSC)',
    officialUrl: 'https://ssc.gov.in',
    duration: '60 min (Tier 1) · 15 min/section',
    questionsMarks: '100 Q / 200 M (Tier 1)',
    negativeMarking: '+2 / −0.50 (Tier 1) · −1 (Tier 2 Sec I/II/III)',
    avgTime: '~36 sec / Q',
    seoTitle: 'SSC CGL Exam Pattern, Syllabus, Negative Marking & Strategy | DailyReasoning',
    description: 'Complete SSC CGL Tier 1 & Tier 2 exam pattern, sectional timing, negative marking (+2/−0.50), high-weightage quant & reasoning topics, and prep strategy.',
    keywords: 'SSC CGL exam pattern 2026, SSC CGL syllabus, SSC CGL negative marking, SSC CGL tier 1 timing, SSC CGL preparation strategy',
    quickAnswer: 'SSC CGL Tier 1 is a qualifying 60-minute Computer-Based Test with 100 MCQs for 200 marks across 4 sections (25 Q each, 15 minutes per section): Reasoning, General Awareness, Quantitative Aptitude, and English. Marking is +2 for correct and −0.50 for wrong answers. Tier 2 determines final merit and adds Computer Knowledge & Data Entry.',
    sections: [
      { name: 'General Intelligence & Reasoning', questions: '25', marks: '50', time: '15 min' },
      { name: 'General Awareness', questions: '25', marks: '50', time: '15 min' },
      { name: 'Quantitative Aptitude', questions: '25', marks: '50', time: '15 min' },
      { name: 'English Comprehension', questions: '25', marks: '50', time: '15 min' }
    ],
    stages: 'Tier 1 (Qualifying CBT) → Tier 2 (Merit CBT: Math, Reasoning, English, GA, Computer Knowledge + DEST/Typing).',
    highWeightage: [
      'Quant — Advanced Math: Geometry (Triangles, Circles, Polygons), Mensuration (2D/3D), Algebra Identities, Trigonometry.',
      'Quant — Arithmetic: Percentages, Profit/Loss & Discount, Ratios, Time & Work, Time-Speed-Distance.',
      'Reasoning: Coding-Decoding, Number/Letter Series, Syllogisms, Analogies, Blood Relations, Mirror/Paper Folding.',
      'English: Grammar Error Spotting, Active/Passive & Narration, Cloze Test, Synonyms/Antonyms, Reading Comprehension.'
    ],
    strategy: 'Build Advanced Math formula fluency early (it dominates Tier 2). In Tier 1, clear Reasoning and English quickly to maintain 85–90%+ accuracy under 15-minute sectional locks. DailyReasoning mirrors the 75-question aptitude core of SSC CGL Tier 1 offline.',
    faqs: [
      { q: 'Does SSC CGL Tier 1 have sectional timing?', a: 'Yes, under the updated CBT pattern Tier 1 enforces 15 minutes per section for 25 questions (60 minutes total).' },
      { q: 'What is the negative marking in SSC CGL Tier 1 and Tier 2?', a: 'Tier 1 deducts 0.50 marks for each wrong answer (+2 for correct). Tier 2 Paper I deducts 1 mark for each wrong answer in Sections I, II, and III.' }
    ]
  },
  {
    slug: 'ibps-po',
    name: 'IBPS PO',
    fullName: 'IBPS Probationary Officer (CRP PO/MT)',
    category: 'banking',
    categoryLabel: 'Banking',
    color: 'logic',
    conductingBody: 'Institute of Banking Personnel Selection (IBPS)',
    officialUrl: 'https://www.ibps.in',
    duration: '60 min (Prelims) · 20 min/section',
    questionsMarks: '100 Q / 100 M (Prelims)',
    negativeMarking: '−¼ (0.25) per wrong answer',
    avgTime: '34–40 sec / Q',
    seoTitle: 'IBPS PO Exam Pattern, Revised Marks Distribution & Syllabus | DailyReasoning',
    description: 'Updated IBPS PO Prelims pattern (Eng 30Q/30M, Quant 35Q/30M, Reasoning 35Q/40M), sectional timers, negative marking, Mains overview, and high-weightage puzzles.',
    keywords: 'IBPS PO exam pattern 2026, IBPS PO revised pattern, IBPS PO prelims syllabus, IBPS PO negative marking, IBPS PO preparation',
    quickAnswer: 'IBPS PO Prelims is a 60-minute online CBT with 100 questions for 100 marks across 3 strictly timed 20-minute sections under the revised pattern: English Language (30 Q / 30 M), Quantitative Aptitude (35 Q / 30 M), and Reasoning Ability (35 Q / 40 M). Each incorrect answer incurs −¼ negative marking.',
    sections: [
      { name: 'English Language', questions: '30', marks: '30', time: '20 min' },
      { name: 'Quantitative Aptitude', questions: '35', marks: '30', time: '20 min' },
      { name: 'Reasoning Ability', questions: '35', marks: '40', time: '20 min' }
    ],
    stages: 'Prelims (Qualifying) → Mains (Objective + Descriptive Letter/Essay) → Personal Interview.',
    highWeightage: [
      'Reasoning (40 M!): Floor, Box, Linear & Circular Seating Puzzles (50–60% of section), Syllogisms, Inequalities, Blood Relations.',
      'Quant (30 M): Data Interpretation (Tables, Bar/Line, Caselets), Simplification/Approximation, Number Series, Quadratic Equations, Arithmetic.',
      'English (30 M): Reading Comprehension, Cloze Test, Error Spotting, Para-Jumbles, Word Swap/Fillers.'
    ],
    strategy: 'Because Reasoning carries 40 marks in Prelims, solving 3 clean puzzles accurately is a massive edge. Never enter a puzzle without shorthand notation and a 90-second case-stall check. Skip Geometry & Trigonometry—banking focuses heavily on DI, Speed Math, and Arithmetic.',
    faqs: [
      { q: 'Are IBPS PO Prelims sections switchable?', a: 'No. Each section locks automatically after 20 minutes and moves to the next section.' },
      { q: 'Is there sectional cutoff in IBPS PO?', a: 'Yes, IBPS PO typically enforces both sectional cutoffs and overall aggregate cutoffs—avoid ignoring any single section.' }
    ]
  },
  {
    slug: 'sbi-po',
    name: 'SBI PO',
    fullName: 'State Bank of India — Probationary Officer',
    category: 'banking',
    categoryLabel: 'Banking',
    color: 'logic',
    conductingBody: 'State Bank of India (SBI)',
    officialUrl: 'https://sbi.co.in/web/careers',
    duration: '60 min (Prelims) · 20 min/section',
    questionsMarks: '100 Q / 100 M (Prelims)',
    negativeMarking: '−¼ (0.25) per wrong answer',
    avgTime: '36 sec / Q',
    seoTitle: 'SBI PO Prelims Exam Pattern, Updated Questions & Strategy | DailyReasoning',
    description: 'Latest SBI PO Prelims pattern (Eng 40Q, Quant 30Q, Reasoning 30Q), no sectional cutoff rule, negative marking, Mains + Interview stages, and prep guide.',
    keywords: 'SBI PO exam pattern 2026, SBI PO prelims marks, SBI PO syllabus, SBI PO sectional cutoff, SBI PO preparation tips',
    quickAnswer: 'SBI PO Prelims is a qualifying 60-minute CBT with 100 questions for 100 marks across 20-minute non-switchable sections: English Language (40 Q / 40 M), Quantitative Aptitude (30 Q / 30 M), and Reasoning Ability (30 Q / 30 M). Negative marking is −0.25 per wrong answer, and SBI PO Prelims has NO sectional cutoffs—only overall merit.',
    sections: [
      { name: 'English Language', questions: '40', marks: '40', time: '20 min' },
      { name: 'Quantitative Aptitude', questions: '30', marks: '30', time: '20 min' },
      { name: 'Reasoning Ability', questions: '30', marks: '30', time: '20 min' }
    ],
    stages: 'Prelims (Qualifying) → Mains (Objective + Descriptive) → Psychometric Test, Group Exercise & Interview.',
    highWeightage: [
      'English (40 Q!): Reading Comprehension, Inference, Para-Jumbles, Error Detection, Vocabulary in Context.',
      'Quant: Caselet & Multi-chart DI, Wrong-Number Series, Quadratic Equations, Arithmetic Word Problems.',
      'Reasoning: Variable-based Seating Puzzles, Floor/Flat Puzzles, Blood Relations, Coded Inequalities, Syllogisms.'
    ],
    strategy: 'With English now carrying 40% of Prelims marks and zero sectional cutoffs, maximizing English accuracy plus banking clean non-puzzle marks first gives you a huge cushion before attacking multi-variable DI and puzzles.',
    faqs: [
      { q: 'Does SBI PO Prelims have sectional cutoffs?', a: 'No. SBI PO Prelims evaluates candidates on the overall aggregate score, though each section still has a strict 20-minute timer.' },
      { q: 'How does SBI PO differ from IBPS PO?', a: 'SBI PO Prelims gives higher weight to English (40 Q vs 30 Q in IBPS PO), has no Prelims sectional cutoff, and typically features slightly tougher puzzles and Mains Data Analysis.' }
    ]
  },
  {
    slug: 'cat',
    name: 'CAT',
    fullName: 'Common Admission Test (IIM MBA Entrance)',
    category: 'management',
    categoryLabel: 'MBA',
    color: 'verbal',
    conductingBody: 'Indian Institutes of Management (IIMs)',
    officialUrl: 'https://iimcat.ac.in',
    duration: '120 min · 40 min/section',
    questionsMarks: '68 Q / 204 M',
    negativeMarking: '+3 / −1 (MCQ) · 0 (TITA non-MCQ)',
    avgTime: '100–109 sec / Q',
    seoTitle: 'CAT Exam Pattern, VARC/DILR/QA Marks & Strategy | DailyReasoning',
    description: 'Complete CAT exam guide: 68 questions / 204 marks, 40-minute fixed section order (VARC → DILR → QA), MCQ vs TITA negative marking, and high-yield topics.',
    keywords: 'CAT exam pattern 2026, CAT syllabus, CAT negative marking TITA, CAT VARC DILR QA strategy, MBA entrance aptitude',
    quickAnswer: 'CAT is a 120-minute Computer-Based Test with 68 questions (204 marks) across three fixed 40-minute sections in order: VARC (24 Q), DILR (22 Q), and QA (22 Q). Correct answers award +3 marks; wrong MCQs lose −1 mark; TITA (Type-In-The-Answer) non-MCQs carry ZERO negative marking.',
    sections: [
      { name: 'VARC (Verbal & Reading Comp)', questions: '24', marks: '72', time: '40 min' },
      { name: 'DILR (Data Int. & Logical Reasoning)', questions: '22', marks: '66', time: '40 min' },
      { name: 'Quantitative Ability (QA)', questions: '22', marks: '66', time: '40 min' }
    ],
    stages: 'CAT CBT → IIM Shortlisting (Score + Profile) → WAT / GD / Personal Interview.',
    highWeightage: [
      'VARC: 4 Reading Comprehension passages (16 Q) + Para-Summary, Para-Jumbles (TITA), Odd Sentence Out.',
      'DILR: Arrangements, Games & Tournaments, Routes & Networks, Venn Max-Min, Missing-data Caselets.',
      'QA: Arithmetic (35–45%: Ratios, %, TSD, T&W, Mixtures), Algebra (Linear/Quad, Logs, AP/GP), Geometry, Number Systems.'
    ],
    strategy: 'CAT is a test of **selection and composure**, not finishing all 68 questions. In DILR, spend the first 4–5 minutes scanning all sets to pick the 2 cleanest ones. Always attempt every TITA question since there is zero penalty for wrong non-MCQs.',
    faqs: [
      { q: 'Is there negative marking for TITA questions in CAT?', a: 'No. Type-In-The-Answer (TITA) questions carry 0 negative marking, so always enter your best logical estimate.' },
      { q: 'Can you change the section order in CAT?', a: 'No. Sections appear strictly in fixed order: VARC → DILR → QA, locking automatically after 40 minutes each.' }
    ]
  },
  {
    slug: 'tcs-nqt',
    name: 'TCS NQT',
    fullName: 'TCS National Qualifier Test (Ninja / Digital / Prime)',
    category: 'placement',
    categoryLabel: 'Placements',
    color: 'subjects',
    conductingBody: 'TCS iON',
    officialUrl: 'https://learning.tcsionhub.in/hub/national-qualifier-test/',
    duration: '~190 min total (Foundation + Advanced)',
    questionsMarks: 'Foundation + Advanced + Coding',
    negativeMarking: 'No negative marking',
    avgTime: '60–75 sec / MCQ',
    seoTitle: 'TCS NQT Exam Pattern, Foundation vs Advanced Syllabus | DailyReasoning',
    description: 'Latest TCS NQT Integrated pattern for Ninja, Digital & Prime roles: Foundation (Numerical, Verbal, Reasoning), Advanced Quant/Logic, Coding, and zero negative marking strategy.',
    keywords: 'TCS NQT exam pattern 2026, TCS NQT syllabus, TCS NQT Ninja Digital Prime, TCS NQT aptitude preparation, TCS NQT negative marking',
    quickAnswer: 'TCS NQT evaluates freshers for Ninja, Digital, and Prime roles across two stages: a Foundation Section (~75 min covering Numerical, Verbal, and Reasoning Ability) and an Advanced Section (~115 min covering Advanced Quant/Reasoning plus 2–3 Coding questions). There is NO negative marking, so attempt every MCQ.',
    sections: [
      { name: 'Foundation — Numerical, Verbal & Reasoning', questions: '~60–65', marks: 'Scaled', time: '~75 min' },
      { name: 'Advanced Quant & Reasoning', questions: '~15–20', marks: 'Scaled', time: '~25 min' },
      { name: 'Advanced Coding', questions: '2–3', marks: 'Test cases', time: '~90 min' }
    ],
    stages: 'NQT Online In-Centre Assessment → Technical Interview → Managerial / HR Interview.',
    highWeightage: [
      'Numerical Ability: Number System, HCF/LCM, Percentages, Profit/Loss, TSD, Time & Work, Averages, P&C, Probability, DI.',
      'Reasoning Ability: Syllogisms, Blood Relations, Coding-Decoding, Directions, Seating, Visual/Paper-Fold Patterns.',
      'Verbal Ability: Reading Comprehension, Error Spotting, Sentence Completion, Para-Jumbles.',
      'Coding: Arrays, Strings, HashMaps, Number Math, Sorting, Basic DP/Greedy (C++/Java/Python).'
    ],
    strategy: 'Because there is ZERO negative marking, never leave a blank MCQ—lock an elimination guess before the timer closes. Exact question counts vary slightly per hiring cycle. Practice Foundation + Advanced MCQ timing in DailyReasoning alongside coding on HackerRank/LeetCode.',
    faqs: [
      { q: 'Does TCS NQT have negative marking?', a: 'No, TCS NQT has no negative marking for MCQs. Always answer every question before time runs out.' },
      { q: 'What is the difference between TCS Ninja, Digital, and Prime?', a: 'Ninja relies heavily on clearing the Foundation section well; Digital and Prime require strong Advanced Aptitude plus passing multiple test cases in Advanced Coding and technical interviews.' }
    ]
  },
  {
    slug: 'gate-ga',
    name: 'GATE GA',
    fullName: 'GATE General Aptitude (All 30 Papers)',
    category: 'engineering',
    categoryLabel: 'Engineering',
    color: 'visual',
    conductingBody: 'IISc / IITs (Rotating Organising Institute)',
    officialUrl: 'https://gate2026.iitg.ac.in',
    duration: 'Part of 180 min paper (~20–25 min ideal)',
    questionsMarks: '10 Q / 15 M (out of 100 M)',
    negativeMarking: 'MCQ: −⅓ (1M), −⅔ (2M) · MSQ/NAT: 0',
    avgTime: '2–2.5 min / Q',
    seoTitle: 'GATE General Aptitude Pattern, Weightage & Formula Guide | DailyReasoning',
    description: 'GATE General Aptitude (GA) carries 15% of every GATE paper. Learn the 5×1M + 5×2M pattern, MCQ vs MSQ/NAT negative marking, spatial aptitude, and scoring tips.',
    keywords: 'GATE general aptitude pattern, GATE GA syllabus, GATE GA negative marking, GATE spatial aptitude, GATE 15 marks aptitude',
    quickAnswer: 'GATE General Aptitude (GA) is compulsory in all 30 GATE papers and awards 15 out of 100 total marks: 5 questions of 1 mark + 5 questions of 2 marks. For MCQs, negative marking is −⅓ for 1-mark and −⅔ for 2-mark questions; MSQ and NAT questions have ZERO negative marking.',
    sections: [
      { name: '1-Mark GA Questions', questions: '5', marks: '5', time: '~8 min' },
      { name: '2-Mark GA Questions', questions: '5', marks: '10', time: '~15 min' }
    ],
    stages: 'Single 3-hour CBT (General Aptitude 15 M + Engineering/Core Subject 85 M).',
    highWeightage: [
      'Verbal Aptitude: Grammar, Sentence Completion, Vocabulary, Narrative Sequencing, Reading Comprehension.',
      'Quantitative Aptitude: Ratios, Percentages, Powers/Exponents, Logarithms, Probability, Permutations, Data Charts.',
      'Analytical Aptitude: Syllogisms, Deductions, Analogies, Number/Word Relations.',
      'Spatial Aptitude: Mirror/Rotation, Paper Folding/Cutting, 2D/3D Assembling & Grouping.'
    ],
    strategy: 'GA is the highest-ROI 15 marks in GATE—spending 20–25 focused minutes here reliably adds 11–14 marks and dramatically lifts your percentile/AIR. Practice spatial folding and cube nets visually inside DailyReasoning’s Geometry world.',
    faqs: [
      { q: 'Is General Aptitude compulsory for every GATE branch?', a: 'Yes, all 30 GATE papers include the 15-mark General Aptitude section.' },
      { q: 'What is the negative marking on 2-mark GATE GA MCQs?', a: 'Incorrect 2-mark MCQs lose ⅔ (0.67) marks. Incorrect 1-mark MCQs lose ⅓ (0.33) marks. NAT and MSQ have zero negative marking.' }
    ]
  },
  {
    slug: 'upsc-csat',
    name: 'UPSC CSAT',
    fullName: 'UPSC Civil Services Preliminary Exam — Paper II (CSAT)',
    category: 'government',
    categoryLabel: 'Government',
    color: 'puzzles',
    conductingBody: 'Union Public Service Commission (UPSC)',
    officialUrl: 'https://upsc.gov.in',
    duration: '120 min (2 hours)',
    questionsMarks: '80 Q / 200 M (33% qualifying = 66 M)',
    negativeMarking: '+2.5 / −0.83 (⅓ penalty)',
    avgTime: '90 sec / Q',
    seoTitle: 'UPSC CSAT Exam Pattern, Qualifying Marks & High-Yield Topics | DailyReasoning',
    description: 'Complete UPSC CSAT (GS Paper II) guide: 80 questions, 200 marks, 33% qualifying cutoff (66 M), −⅓ negative marking, Number System weightage & RC tips.',
    keywords: 'UPSC CSAT exam pattern, UPSC CSAT qualifying marks, CSAT negative marking, CSAT important topics, CSAT number system strategy',
    quickAnswer: 'UPSC CSAT (Prelims Paper II) is a qualifying 2-hour exam with 80 MCQs worth 200 marks (+2.5 correct, −0.83 wrong). Candidates must score at least 33% (66 out of 200 marks) regardless of their GS Paper I score. Recent papers emphasize Number System, P&C, Logical Reasoning, and inference-heavy Reading Comprehension.',
    sections: [
      { name: 'Reading Comprehension (Assumptions, Inferences, Corollaries)', questions: '~25–28', marks: '~65–70', time: '45–50 min' },
      { name: 'Basic Numeracy & Number System', questions: '~30–35', marks: '~75–85', time: '45–50 min' },
      { name: 'Logical Reasoning & Analytical Ability', questions: '~18–22', marks: '~45–55', time: '25–30 min' }
    ],
    stages: 'CSAT is qualifying inside Prelims (must score ≥ 66/200 for GS Paper I to count toward Mains merit).',
    highWeightage: [
      'Number System (consistently huge!): Divisibility, Remainders, Unit Digits, Factorial Trailing Zeros, Digit-Sum puzzles.',
      'Permutations, Combinations & Probability (counting arrangements, constraints).',
      'Percentages, Ratios, Averages, Time-Speed-Distance, Clocks & Calendars.',
      'Critical Reading Comprehension: Most Logical Inference, Crucial Message, Valid Assumption.'
    ],
    strategy: 'You do not need 180/200 in CSAT—you need a rock-solid 90–105 marks safely above 66. Pick your 45–50 cleanest questions (Number System + strong RC + Syllogisms/Blood Relations), verify units carefully, and avoid risky blind guesses under −⅓ penalty.',
    faqs: [
      { q: 'How many correct questions safely pass UPSC CSAT?', a: 'At 2.5 marks each, 27 clean correct answers give 67.5 marks. Aim for 45–50 confident attempts at ~80% accuracy to stay comfortably above the 66-mark qualifying cutoff.' },
      { q: 'Why do strong GS aspirants still fail CSAT?', a: 'Overconfidence without timed practice—recent CSAT papers feature dense Number System and subtle inference passages where skipping traps and protecting accuracy matter far more than speed.' }
    ]
  },
  {
    slug: 'rrb-ntpc',
    name: 'RRB NTPC',
    fullName: 'Railway Recruitment Board — Non-Technical Popular Categories',
    category: 'railways',
    categoryLabel: 'Railways',
    color: 'subjects',
    conductingBody: 'Railway Recruitment Boards (RRBs)',
    officialUrl: 'https://www.rrbapply.gov.in',
    duration: '90 min (CBT 1)',
    questionsMarks: '100 Q / 100 M (CBT 1)',
    negativeMarking: '+1 / −⅓ per wrong answer',
    avgTime: '54 sec / Q',
    seoTitle: 'RRB NTPC CBT 1 Exam Pattern, Math & Reasoning Syllabus | DailyReasoning',
    description: 'RRB NTPC CBT 1 pattern (GA 40Q, Math 30Q, Reasoning 30Q), 90-minute duration, −⅓ negative marking, CBT 2 preview, and fast accuracy strategy.',
    keywords: 'RRB NTPC exam pattern 2026, RRB NTPC CBT 1 syllabus, RRB NTPC negative marking, railway exam aptitude preparation',
    quickAnswer: 'RRB NTPC CBT 1 is a 90-minute Computer-Based Test with 100 MCQs for 100 marks: General Awareness (40 Q), Mathematics (30 Q), and General Intelligence & Reasoning (30 Q). Each wrong answer carries −⅓ negative marking. Math and Reasoning together make up 60% of the paper.',
    sections: [
      { name: 'General Awareness', questions: '40', marks: '40', time: 'Shared 90 min' },
      { name: 'Mathematics', questions: '30', marks: '30', time: 'Shared 90 min' },
      { name: 'General Intelligence & Reasoning', questions: '30', marks: '30', time: 'Shared 90 min' }
    ],
    stages: 'CBT 1 (Screening) → CBT 2 (Merit: 120 Q / 90 min) → CBAT/Typing Skill Test (post-specific) → Document Verification.',
    highWeightage: [
      'Mathematics: Number System, Decimals/Fractions, HCF/LCM, Ratios, Percentages, Mensuration, Time & Work, TSD, SI/CI, Basic Geometry/Trig.',
      'Reasoning: Analogies, Number & Alphabetical Series, Coding-Decoding, Mathematical Operations, Venn Diagrams, Syllogisms, Data Sufficiency.'
    ],
    strategy: 'Because there are NO sectional timers in CBT 1, finish General Awareness rapidly in 15–18 minutes, leaving 70+ minutes for the 60 Math & Reasoning questions—where steady accuracy locks high normalized scores. (DailyReasoning also includes dedicated RRB Group D pattern mocks.)',
    faqs: [
      { q: 'Is there sectional timing in RRB NTPC CBT 1?', a: 'No. You get a combined 90-minute clock for all 100 questions, so plan to sweep General Awareness first.' },
      { q: 'What is the negative marking in RRB NTPC?', a: 'Each wrong answer deducts ⅓ (0.33) of a mark.' }
    ]
  },
  {
    slug: 'cuet-gat',
    name: 'CUET GAT',
    fullName: 'CUET UG — General Aptitude Test (Code 501)',
    category: 'university',
    categoryLabel: 'University',
    color: 'verbal',
    conductingBody: 'National Testing Agency (NTA)',
    officialUrl: 'https://cuet.nta.nic.in',
    duration: '60 min',
    questionsMarks: '50 Q (all compulsory) / 250 M',
    negativeMarking: '+5 / −1 per wrong answer',
    avgTime: '72 sec / Q',
    seoTitle: 'CUET UG General Aptitude Test (501) Pattern & Syllabus | DailyReasoning',
    description: 'Latest CUET UG General Aptitude Test (Test Code 501) pattern: 50 compulsory MCQs, 60 minutes, 250 marks (+5/−1), Quant, Reasoning & GK syllabus.',
    keywords: 'CUET UG general aptitude test pattern, CUET GAT 501 syllabus, CUET general test marking scheme, CUET preparation',
    quickAnswer: 'CUET UG General Aptitude Test (Test Code 501) has 50 compulsory MCQs worth 250 marks in 60 minutes. Each right answer earns +5 marks and each wrong answer deducts −1 mark. It tests General Knowledge, Current Affairs, Mental Ability, Numerical Ability, basic Quant (Class 8–10 level), and Logical Reasoning.',
    sections: [
      { name: 'General Mental Ability & Logical Reasoning', questions: '~15–20', marks: 'Part of 250', time: 'Shared 60 min' },
      { name: 'Numerical & Quantitative Reasoning', questions: '~15–20', marks: 'Part of 250', time: 'Shared 60 min' },
      { name: 'GK & Current Affairs', questions: '~10–15', marks: 'Part of 250', time: 'Shared 60 min' }
    ],
    stages: 'Single-stage NTA examination required by participating central/state universities for specific UG programs.',
    highWeightage: [
      'Numerical & Quant: Basic Arithmetic (Percentages, Ratios, Averages, Profit/Loss, TSD), Simple Algebra, Geometry, Mensuration & Statistics.',
      'Logical Reasoning: Series, Coding-Decoding, Directions, Blood Relations, Syllogisms, Mirror/Paper Folding, Clocks & Calendars.'
    ],
    strategy: 'With +5 / −1 marking, eliminating even one wrong option strongly tilts expected value in your favor—but don’t rush Class 10 arithmetic slips. Master our Formula Sheets Hub and practice 50-question 60-minute sprints.',
    faqs: [
      { q: 'Are all 50 questions compulsory in CUET UG General Aptitude Test?', a: 'Yes, under the updated NTA pattern all 50 questions are compulsory with no optional skips out of 60.' },
      { q: 'What is the marking scheme for CUET GAT?', a: '+5 marks for every correct answer, −1 mark for every incorrect answer, and 0 for unattempted questions.' }
    ]
  }
];
