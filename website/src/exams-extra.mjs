// 8 additional verified exam guides (bringing Exams Hub from 21 → 29 guides).
export const EXAMS_EXTRA = [
  {
    slug: 'ssc-gd',
    name: 'SSC GD',
    fullName: 'SSC GD Constable (CAPFs, SSF, Rifleman GD)',
    category: 'defence',
    categoryLabel: 'Defence',
    color: 'puzzles',
    conductingBody: 'Staff Selection Commission (SSC)',
    officialUrl: 'https://ssc.gov.in',
    duration: '60 min (no sectional timer)',
    questionsMarks: '80 Q / 160 M (+2 / −0.25)',
    negativeMarking: '−0.25 per wrong answer',
    avgTime: '45 sec / Q',
    seoTitle: 'SSC GD Constable Exam Pattern, Negative Marking & Syllabus | DailyReasoning',
    description: 'SSC GD CBT exam pattern: 80 MCQs for 160 marks in 60 minutes (+2 / −0.25), Reasoning, GK, Elementary Math, English/Hindi, plus PET/PST stages.',
    keywords: 'SSC GD exam pattern 2026, SSC GD negative marking 0.25, SSC GD syllabus, constable CBT',
    quickAnswer: 'SSC GD Constable CBT runs 80 MCQs for 160 marks in 60 minutes with no sectional timers. Correct answers award +2 marks and wrong answers deduct only −0.25 marks (one-eighth penalty). Sections are Reasoning, GK, Elementary Math, and English or Hindi (20 Q / 40 M each).',
    sections: [
      { name: 'General Intelligence & Reasoning', questions: '20', marks: '40', time: 'Shared 60 min' },
      { name: 'General Knowledge & Awareness', questions: '20', marks: '40', time: 'Shared 60 min' },
      { name: 'Elementary Mathematics', questions: '20', marks: '40', time: 'Shared 60 min' },
      { name: 'English or Hindi', questions: '20', marks: '40', time: 'Shared 60 min' }
    ],
    stages: 'CBT (160 M) → Physical Efficiency Test (PET) & PST → Medical & Document Verification.',
    highWeightage: [
      'Math: Ratios, Percentages, Profit/Loss, Averages, SI/CI, Time & Work, TSD, Mensuration basics.',
      'Reasoning: Coding-Decoding, Series, Analogy, Blood Relations, Mirror/Paper Fold, Venn.',
      'English/Hindi: Grammar, Synonyms/Antonyms, Idioms, Fillers, Comprehension.'
    ],
    strategy: 'Because −0.25 against +2 is only an 11.1% break-even threshold, educated elimination guesses are strongly profitable whenever you rule out even one wrong option.',
    faqs: [
      { q: 'What is the negative marking in SSC GD?', a: '+2 marks for right answers and −0.25 marks deducted for wrong answers.' },
      { q: 'Can you choose Hindi instead of English?', a: 'Yes, candidates pick either English or Hindi for the 20-question language section.' }
    ]
  },
  {
    slug: 'rrb-alp',
    name: 'RRB ALP',
    fullName: 'Railway Recruitment Board — Assistant Loco Pilot',
    category: 'railways',
    categoryLabel: 'Railways',
    color: 'subjects',
    conductingBody: 'Railway Recruitment Boards (RRBs)',
    officialUrl: 'https://www.rrbapply.gov.in',
    duration: '60 min (CBT 1) · 150 min (CBT 2)',
    questionsMarks: '75 Q / 75 M (CBT 1)',
    negativeMarking: '−⅓ (0.33) per wrong answer',
    avgTime: '48 sec / Q (CBT 1)',
    seoTitle: 'RRB ALP CBT 1 & CBT 2 Exam Pattern, CBAT & Marking | DailyReasoning',
    description: 'Complete RRB ALP guide: CBT 1 (75 Q / 60 min), CBT 2 Part A (100 Q / 90 min merit) & Part B (75 Q trade qualifying), CBAT, and −⅓ negative marking.',
    keywords: 'RRB ALP exam pattern 2026, RRB ALP CBT 1 CBT 2 syllabus, ALP negative marking, CBAT test',
    quickAnswer: 'RRB ALP runs four stages: CBT 1 screening (75 Q / 75 M / 60 min, −⅓ penalty covering Math, Mental Ability, Science & GA), CBT 2 Part A merit (100 Q / 90 min, −⅓), CBT 2 Part B trade-qualifying (75 Q / 60 min), and CBAT aptitude testing.',
    sections: [
      { name: 'CBT 1 — Math, Mental Ability & Science', questions: '75', marks: '75', time: '60 min' },
      { name: 'CBT 2 Part A — Merit (Math, Reas, Basic Sci & Engg)', questions: '100', marks: '100', time: '90 min' },
      { name: 'CBT 2 Part B — Relevant Trade (Qualifying)', questions: '75', marks: '75', time: '60 min' }
    ],
    stages: 'CBT 1 (Screening) → CBT 2 (Part A + B) → Computer-Based Aptitude Test (CBAT) → DV & Medical.',
    highWeightage: [
      'Mental Ability: Analogies, Number/Alphabet Series, Coding, Syllogism, Venn, Directions.',
      'Math: Number System, BODMAS, Decimals/Fractions, HCF/LCM, Percentages, Ratio, TSD, Time & Work, Mensuration.',
      'Basic Science & Engineering (CBT 2 Part A): Units, Measurements, Work/Power/Energy, Heat, Levers & Simple Machines.'
    ],
    strategy: 'Build clean speed on Class 10 Science numericals and fast mental reasoning. Do not ignore Part B trade basics—failing Part B disqualifies even a top Part A score.',
    faqs: [
      { q: 'Does CBT 1 score count toward final ALP merit?', a: 'No, CBT 1 is screening. Final merit combines CBT 2 Part A (70% weight) and CBAT (30% weight).' },
      { q: 'Is there negative marking in CBAT?', a: 'No negative marking inside CBAT psychometric/aptitude battery tests.' }
    ]
  },
  {
    slug: 'lic-aao',
    name: 'LIC AAO',
    fullName: 'LIC Assistant Administrative Officer (Generalist)',
    category: 'banking',
    categoryLabel: 'Insurance / Banking',
    color: 'logic',
    conductingBody: 'Life Insurance Corporation of India (LIC)',
    officialUrl: 'https://licindia.in',
    duration: '60 min (Prelims) · 20 min/section',
    questionsMarks: '100 Q · 70 M counted (English qualifying)',
    negativeMarking: 'No negative marking',
    avgTime: '34–40 sec / Q',
    seoTitle: 'LIC AAO Exam Pattern, Zero Negative Marking & English Rule | DailyReasoning',
    description: 'LIC AAO Prelims and Mains pattern: English qualifying rule (not counted in 70-mark merit), zero negative marking, 20-min sectional timers, and Insurance Awareness.',
    keywords: 'LIC AAO exam pattern 2026, LIC AAO negative marking, LIC AAO English qualifying, insurance exam prep',
    quickAnswer: 'LIC AAO Prelims runs 100 Q in 60 minutes (20 min per section) with ZERO negative marking. Only Reasoning (35 Q / 35 M) and Quantitative Aptitude (35 Q / 35 M) count toward the 70-mark ranking; English (30 Q / 30 M) is strictly qualifying.',
    sections: [
      { name: 'Reasoning Ability', questions: '35', marks: '35 (merit)', time: '20 min' },
      { name: 'Quantitative Aptitude', questions: '35', marks: '35 (merit)', time: '20 min' },
      { name: 'English Language', questions: '30', marks: '30 (qualifying only)', time: '20 min' }
    ],
    stages: 'Prelims (Qualifying) → Mains (300 M Objective + 25 M Descriptive qualifying) → Interview & Medical.',
    highWeightage: [
      'Prelims Merit (100% Quant + Reasoning): Puzzles, Seating, Syllogism, Inequalities, DI, Simplification, Arithmetic.',
      'Mains adds Insurance & Financial Market Awareness plus Data Analysis & Interpretation.'
    ],
    strategy: 'Because there is zero negative marking, never leave a blank MCQ at the end of any 20-minute section. Just make sure you clear the minimum English cutoff safely.',
    faqs: [
      { q: 'Does LIC AAO have negative marking?', a: 'No, official LIC AAO notifications specify zero negative marking in Prelims and Mains.' },
      { q: 'Why is LIC AAO Prelims out of 70 marks instead of 100?', a: 'English Language (30 marks) is qualifying only, so merit ranking is computed strictly out of Quant (35) + Reasoning (35) = 70.' }
    ]
  },
  {
    slug: 'clat',
    name: 'CLAT UG',
    fullName: 'Common Law Admission Test (24 National Law Universities)',
    category: 'university',
    categoryLabel: 'Law / University',
    color: 'verbal',
    conductingBody: 'Consortium of NLUs',
    officialUrl: 'https://consortiumofnlus.ac.in',
    duration: '120 min (offline OMR)',
    questionsMarks: '120 Q / 120 M (+1 / −0.25)',
    negativeMarking: '−0.25 per wrong answer',
    avgTime: '60 sec / Q',
    seoTitle: 'CLAT UG Exam Pattern, 120 Passage MCQs & Strategy | DailyReasoning',
    description: 'CLAT UG offline OMR guide: 120 passage-based questions in 2 hours (+1 / −0.25), Legal Reasoning, English, Current Affairs, Logical Reasoning & Quantitative Techniques.',
    keywords: 'CLAT UG exam pattern 2026, CLAT syllabus 120 questions, CLAT negative marking, NLU entrance prep',
    quickAnswer: 'CLAT UG is a 2-hour offline OMR exam with 120 passage-based MCQs for 120 marks (+1 correct, −0.25 wrong). It tests English, Current Affairs/GK, Legal Reasoning, Logical Reasoning, and Quantitative Techniques—rewarding fast, calm reading comprehension over rote memorization.',
    sections: [
      { name: 'English Language', questions: '~22–26', marks: '~22–26', time: 'Shared 120 min' },
      { name: 'Current Affairs & GK', questions: '~28–32', marks: '~28–32', time: 'Shared 120 min' },
      { name: 'Legal Reasoning', questions: '~28–32', marks: '~28–32', time: 'Shared 120 min' },
      { name: 'Logical Reasoning', questions: '~22–26', marks: '~22–26', time: 'Shared 120 min' },
      { name: 'Quantitative Techniques (DI passages)', questions: '~10–14', marks: '~10–14', time: 'Shared 120 min' }
    ],
    stages: 'Single Offline OMR Exam → Centralized NLU Counselling.',
    highWeightage: [
      'Legal Reasoning (~25%): Applying given legal principles strictly to passage facts—ignore outside opinions.',
      'Quantitative Techniques (~10%): Class 10 percentages, ratios, averages, and table/caselet DI—easy high-ROI marks most law aspirants skip!',
      'Logical & English: Critical assumptions, strengthening/weakening arguments, inference, tone.'
    ],
    strategy: 'Build daily reading speed (2–3 editorials/day) and refuse to skip the 10–14 Quant DI questions—nailing them cleanly often jumps NLU ranks by hundreds.',
    faqs: [
      { q: 'Is CLAT conducted online or pen-and-paper?', a: 'Offline pen-and-paper OMR format.' },
      { q: 'Do you need to memorize IPC/BNS sections before CLAT UG?', a: 'No. Legal Reasoning gives the exact principle inside the passage and tests logical application.' }
    ]
  },
  {
    slug: 'ipmat',
    name: 'IPMAT Indore',
    fullName: 'IIM Indore — Integrated Programme in Management Aptitude Test',
    category: 'management',
    categoryLabel: 'MBA / UG',
    color: 'verbal',
    conductingBody: 'IIM Indore',
    officialUrl: 'https://www.iimidr.ac.in',
    duration: '120 min (3 × 40 min locked)',
    questionsMarks: '90 Q / 360 M (+4 / −1 MCQ)',
    negativeMarking: 'MCQ: −1 · Short Answer: 0',
    avgTime: '45–160 sec / Q by section',
    seoTitle: 'IPMAT Indore Exam Pattern, Short Answer & Verbal Marks | DailyReasoning',
    description: 'IPMAT Indore pattern for Class 12 students: QA Short Answer (15 Q, 0 penalty), QA MCQ (30 Q), and Verbal Ability (45 Q), 40 min each, +4/−1 marking.',
    keywords: 'IPMAT Indore exam pattern 2026, IPMAT negative marking SA, IPMAT syllabus, IIM after 12th',
    quickAnswer: 'IPMAT Indore runs 90 questions (360 marks) in 120 minutes with three locked 40-minute sections: QA Short Answer (15 Q / 60 M, zero negative marking), QA MCQ (30 Q / 120 M, +4/−1), and Verbal Ability (45 Q / 180 M, +4/−1).',
    sections: [
      { name: 'Quantitative Ability (Short Answer / TITA)', questions: '15', marks: '60', time: '40 min' },
      { name: 'Quantitative Ability (MCQ)', questions: '30', marks: '120', time: '40 min' },
      { name: 'Verbal Ability (MCQ)', questions: '45', marks: '180', time: '40 min' }
    ],
    stages: 'IPMAT CBT → Personal Interview (IIM Indore + partner institutes accepting score).',
    highWeightage: [
      'QA: Higher Math (Logs, Functions, Matrices, Sequences, P&C, Probability, Modulus) + core Arithmetic & Geometry.',
      'Verbal (50% of total marks!): RC, Grammar correction, Para-jumbles, Para-completion, Vocabulary.'
    ],
    strategy: 'Attempt every single Short Answer question since wrong typed answers cost 0 penalty. Remember Verbal carries half of all total marks—treat daily reading as equal priority to math.',
    faqs: [
      { q: 'Is there negative marking in IPMAT Short Answer questions?', a: 'No. Short Answer (typed) questions have zero negative marking.' },
      { q: 'Can non-math Class 12 students apply for IPMAT Indore?', a: 'Historically yes for general eligibility, though you still must clear the QA sectional cutoffs through self-study.' }
    ]
  },
  {
    slug: 'cuet-pg',
    name: 'CUET PG',
    fullName: 'CUET Postgraduate Entrance Test (NTA)',
    category: 'university',
    categoryLabel: 'University / PG',
    color: 'verbal',
    conductingBody: 'National Testing Agency (NTA)',
    officialUrl: 'https://pgcuet.samarth.ac.in',
    duration: '90 min (no sectional timer)',
    questionsMarks: '75 Q / 300 M (+4 / −1)',
    negativeMarking: '−1 per wrong answer',
    avgTime: '72 sec / Q',
    seoTitle: 'CUET PG Exam Pattern, 75 Q / 300 M Marking & General Paper | DailyReasoning',
    description: 'Updated CUET PG pattern: 75 domain-specific MCQs, 300 marks, 90 minutes (+4 / −1), plus General Paper (COQP11/12 MBA) aptitude coverage.',
    keywords: 'CUET PG exam pattern 2026, CUET PG 75 questions 90 minutes, CUET PG negative marking, COQP12 MBA',
    quickAnswer: 'CUET PG runs 75 domain-specific MCQs worth 300 marks in 90 minutes (+4 correct, −1 wrong) with no sectional timers. For General / MBA papers (such as COQP11 and COQP12), questions test Quantitative Aptitude, Logical Reasoning, Verbal Ability, and Data Interpretation.',
    sections: [
      { name: 'Domain / General Paper MCQs', questions: '75', marks: '300', time: '90 min' }
    ],
    stages: 'Single NTA CBT → Participating University Counselling & Merit Lists.',
    highWeightage: [
      'For General / MBA codes: Arithmetic, Algebra, Geometry, Number System, DI, Puzzles, Syllogism, Grammar & RC.',
      'For subject codes: Graduate-level core domain syllabus published by NTA.'
    ],
    strategy: 'With +4 / −1 marking, break-even accuracy is only 20%. Eliminating even one wrong option makes educated guessing strongly profitable.',
    faqs: [
      { q: 'Does CUET PG still have the older 25-question Part A general section?', a: 'Under the updated NTA format, the paper consists of 75 unified domain-specific questions across 90 minutes.' },
      { q: 'What is the marking scheme in CUET PG?', a: '+4 for every correct answer and −1 for every wrong answer.' }
    ]
  },
  {
    slug: 'gate-cs-vs-da',
    name: 'GATE CS vs DA',
    fullName: 'GATE Computer Science (CS) vs Data Science & AI (DA)',
    category: 'engineering',
    categoryLabel: 'Engineering',
    color: 'visual',
    conductingBody: 'IISc / IITs',
    officialUrl: 'https://gate2026.iitg.ac.in',
    duration: '180 min per paper',
    questionsMarks: '65 Q / 100 M each (incl. 15 M GA)',
    negativeMarking: 'MCQ: −⅓ (1M), −⅔ (2M) · MSQ/NAT: 0',
    avgTime: '2.7 min / Q',
    seoTitle: 'GATE CS vs DA: Overlap, Registrations (2.6L vs 92k) & Strategy | DailyReasoning',
    description: 'Compare GATE CS (~2.60L reg.) and GATE DA (~91.8k reg.): 30%–40% syllabus overlap, exclusive subjects, PSU options, and writing both as a two-paper combo.',
    keywords: 'GATE CS vs DA 2026, GATE CS DA syllabus overlap, GATE data science registrations, two paper combination CS DA',
    quickAnswer: 'GATE CS (~2.60 lakh registrations) focuses on core systems—OS, CN, TOC, Compiler, COA, Digital Logic. GATE DA (~91.8k registrations) focuses on math-heavy AI—Machine Learning, AI search, Statistics, Linear Algebra, and Optimization. They share ~30%–40% overlap and are officially permitted together as a two-paper combination.',
    sections: [
      { name: 'General Aptitude (Both Papers)', questions: '10', marks: '15', time: '~22 min' },
      { name: 'Shared Core (Linear Alg, Prob, DSA, SQL)', questions: 'Varies', marks: '~30–35%', time: 'Shared study' },
      { name: 'CS Only (OS, CN, TOC, Compiler, COA, DL)', questions: 'Varies', marks: '~50%', time: 'CS track' },
      { name: 'DA Only (ML, AI, Stats, Optimization, DW)', questions: 'Varies', marks: '~50%', time: 'DA track' }
    ],
    stages: 'Single or Dual CBT → COAP (IITs) / CCMT (NITs) M.Tech & PSU Interviews.',
    highWeightage: [
      'Shared Overlap (~30%–40%): Linear Algebra, Calculus, Probability, Programming & Data Structures, Basic Algorithms, Relational DB/SQL.',
      'Pick CS primary for broad PSU eligibility (ISRO, DRDO, NIC) plus core M.Tech seats.',
      'Pick DA alongside CS if strong in statistics, Python/DSA, calculus, and ML fundamentals.'
    ],
    strategy: 'Build the shared 30%–40% core plus 15-mark General Aptitude solidly first. Adding DA as a second paper requires focused extra prep only on ML, AI search, Statistics, and Convex Optimization.',
    faqs: [
      { q: 'Can you write both GATE CS and GATE DA in the same year?', a: 'Yes, CS and DA are an officially permitted two-paper combination.' },
      { q: 'Which paper gets more registrations?', a: 'GATE CS leads with roughly 2.60 lakh registrations (~2.11 lakh appeared), while GATE DA sees roughly 91.8k registrations (~69.2k appeared).' }
    ]
  },
  {
    slug: 'state-pcs-overview',
    name: 'State PCS',
    fullName: 'State Public Service Commission Exams (UPPSC, BPSC, MPPSC, RAS, etc.)',
    category: 'government',
    categoryLabel: 'Government',
    color: 'puzzles',
    conductingBody: 'Individual State PSCs',
    officialUrl: 'https://upsc.gov.in',
    duration: '120 min per Prelims paper (typical)',
    questionsMarks: 'Varies by state (GS + CSAT)',
    negativeMarking: 'Varies (0 in BPSC history/updates or −⅓)',
    avgTime: '48–75 sec / Q',
    seoTitle: 'State PCS Exams Overview: UPPSC, BPSC, MPPSC, RAS vs UPSC | DailyReasoning',
    description: 'How major Indian State PCS exams (UPPSC, BPSC, MPPSC, RPSC RAS, MPSC) compare in structure, state-specific GK weight, CSAT qualification, and overlap with UPSC.',
    keywords: 'State PCS exam overview, UPPSC vs BPSC vs MPPSC pattern, State PSC CSAT qualifying, prepare UPSC and State PCS together',
    quickAnswer: 'State PCS exams mirror UPSC’s 3-stage format (Prelims → Mains → Interview) for Group A/B state administrative roles (SDM, DSP, BDO). Most states pair a factual GS Paper I with a qualifying CSAT aptitude Paper II (often 33%), while adding 20%–35% state-specific history, geography, schemes, and budget.',
    sections: [
      { name: 'Prelims Paper I — GS + State Special GK', questions: '100–150', marks: '150–200', time: '120 min' },
      { name: 'Prelims Paper II — CSAT (in most states)', questions: '80–100', marks: '100–200 (Qual.)', time: '120 min' }
    ],
    stages: 'Prelims → Descriptive Mains (varies by state) → Interview.',
    highWeightage: [
      'Core Overlap with UPSC (65%–75%): Polity, Modern History, Geography, Economy, Environment, Science.',
      'State-Specific Add-On (20%–35%): State geography, census, budget, heritage & welfare schemes.',
      'CSAT Aptitude: Number System, Percentages, Averages, Reasoning, Comprehension & Communication.'
    ],
    strategy: 'Always check the exact annual notification of your target state PSC—negative marking (0 vs −¼ vs −⅓), optional-subject removal, and language rules differ state by state.',
    faqs: [
      { q: 'Can you apply for another state’s PCS exam?', a: 'Usually yes as a general-category candidate, though you must satisfy local language or domicile rules where specified.' },
      { q: 'Is CSAT harder in UPSC or State PCS?', a: 'UPSC CSAT typically demands deeper Number System and inference reasoning; many State PCS CSAT papers test more straightforward arithmetic, Hindi/English comprehension, and basic reasoning.' }
    ]
  }
];
