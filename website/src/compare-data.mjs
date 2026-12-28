// 5 head-to-head comparison pages tailored for SEO/AEO/GEO "X vs Y" queries. Plain human prose.
export const COMPARISONS = [
  {
    slug: 'ssc-cgl-vs-ssc-chsl',
    title: 'SSC CGL vs SSC CHSL: Syllabus, Difficulty, Salary & Eligibility Compared',
    shortTitle: 'SSC CGL vs SSC CHSL',
    color: 'quant',
    seoTitle: 'SSC CGL vs SSC CHSL: Key Differences, Pattern & Which to Pick | DailyReasoning',
    description: 'Side-by-side comparison of SSC CGL and SSC CHSL: eligibility (graduate vs 12th pass), Tier 1 & Tier 2 pattern, difficulty, typing test, and job roles.',
    keywords: 'SSC CGL vs SSC CHSL, difference between CGL and CHSL, SSC CHSL vs CGL difficulty, prepare SSC CGL and CHSL together',
    quickAnswer: 'SSC CGL requires a bachelor’s degree and recruits for higher-pay Group B and C roles (Inspector, ASO, Auditor). SSC CHSL requires only Class 12 (10+2) and recruits for LDC, JSA, and DEO clerical/data posts. Both share nearly identical Tier 1 patterns (100 Q / 200 M / 60 min, 15 min per section, +2 / −0.50).',
    headers: ['Feature', 'SSC CGL', 'SSC CHSL'],
    rows: [
      ['Minimum Qualification', 'Graduation (any stream)', 'Class 12 / 10+2 pass'],
      ['Tier 1 Pattern', '100 Q / 200 M / 60 min (15 min/sec)', '100 Q / 200 M / 60 min (15 min/sec)'],
      ['Negative Marking (Tier 1)', '+2 / −0.50', '+2 / −0.50'],
      ['Tier 2 Depth', 'Higher math & reasoning level, Computer + DEST', '10+2 level math, Computer + mandatory Typing Test'],
      ['Typical Posts', 'ASO, GST Inspector, Auditor, Accountant, TA', 'LDC, JSA, DEO (Group C)'],
      ['Syllabus Overlap', '~80%–85% shared across Quant, Reasoning, English, GA', 'Same core; slightly simpler Advanced Math']
    ],
    verdict: [
      '<strong>Pick SSC CHSL first if:</strong> you are currently completing your degree or want a faster clerical entry ticket before chasing Group B posts.',
      '<strong>Prepare both if you are a graduate:</strong> one single mock and formula stack covers roughly 85% of both exams. Add 15 minutes of typing practice twice weekly so Tier 2 Skill Test never surprises you.',
      '<strong>Do not assume CHSL is easy:</strong> simpler questions push normalized cutoffs sharply higher, meaning silly reading or unit errors hurt worse.'
    ],
    links: [['SSC CGL Guide', '../exams/ssc-cgl.html'], ['SSC CHSL Guide', '../exams/ssc-chsl.html'], ['Negative Marking Calculator', '../tools/negative-marking-calculator.html']],
    faqs: [
      { q: 'Can a graduate apply for both SSC CGL and SSC CHSL?', a: 'Yes, assuming you meet the respective age limits set in the annual SSC notification.' },
      { q: 'Is the math in SSC CHSL easier than SSC CGL?', a: 'The topics match closely (Arithmetic, Geometry, Algebra, Trigonometry), though CHSL Tier 2 questions usually stay slightly less complex than CGL Tier 2.' }
    ]
  },
  {
    slug: 'ibps-po-vs-sbi-po',
    title: 'IBPS PO vs SBI PO: Prelims Pattern, Sectional Cutoffs, Salary & Difficulty',
    shortTitle: 'IBPS PO vs SBI PO',
    color: 'logic',
    seoTitle: 'IBPS PO vs SBI PO: Marks Split, Cutoffs & Career Comparison | DailyReasoning',
    description: 'Direct comparison of IBPS PO and SBI PO: revised Prelims question counts (30/35/35 vs 40/30/30), sectional cutoff rules, Mains difficulty, and posting culture.',
    keywords: 'IBPS PO vs SBI PO, difference between SBI PO and IBPS PO, SBI PO sectional cutoff, bank PO comparison',
    quickAnswer: 'Both select Probationary Officers on a 60-minute Prelims, Mains + Descriptive test, and Interview. Under revised Prelims patterns, IBPS PO splits marks English 30 (30 M), Quant 35 (30 M), Reasoning 35 (40 M) WITH sectional cutoffs. SBI PO splits English 40, Quant 30, Reasoning 30 with NO Prelims sectional cutoff.',
    headers: ['Feature', 'IBPS PO', 'SBI PO'],
    rows: [
      ['Participating Banks', '11 public sector banks (PNB, BoB, Canara, etc.)', 'State Bank of India only'],
      ['Prelims Split (100 Q / 100 M)', 'Eng 30 (30M) · Quant 35 (30M) · Reas 35 (40M)', 'Eng 40 · Quant 30 · Reas 30'],
      ['Sectional Timer', '20 min each (locked)', '20 min each (locked)'],
      ['Prelims Sectional Cutoff', 'Yes (must clear each section)', 'No (overall score only)'],
      ['Negative Marking', '−¼ (0.25) per wrong answer', '−¼ (0.25) per wrong answer'],
      ['Mains Difficulty', 'Moderate–High DI & puzzles', 'Slightly higher; heavier Reading & variable DI']
    ],
    verdict: [
      '<strong>Play to your strength:</strong> strong readers get a clear cushion in SBI PO Prelims because English carries 40 marks and weak Quant cannot trigger a sectional rejection.',
      '<strong>Strong puzzle solvers gain in IBPS PO:</strong> Reasoning alone carries 40 out of 100 Prelims marks—three clean puzzles move you comfortably ahead of the pack.',
      '<strong>Apply for both:</strong> roughly 90% of preparation transfers cleanly across IBPS PO, SBI PO, IBPS Clerk, and SBI Clerk.'
    ],
    links: [['IBPS PO Guide', '../exams/ibps-po.html'], ['SBI PO Guide', '../exams/sbi-po.html'], ['Exam Time Calculator', '../tools/exam-time-budget-calculator.html']],
    faqs: [
      { q: 'Which exam is harder: IBPS PO or SBI PO?', a: 'SBI PO is widely regarded as slightly tougher—especially in Mains Data Analysis, Reading Comprehension nuance, and Psychometric/Group Exercise rounds.' },
      { q: 'Does SBI PO have sectional cutoffs in Prelims?', a: 'No. SBI PO Prelims scores only the aggregate total across all three sections.' }
    ]
  },
  {
    slug: 'tcs-ninja-vs-digital-vs-prime',
    title: 'TCS Ninja vs Digital vs Prime: Exam Pattern, Coding Requirement & Package',
    shortTitle: 'TCS Ninja vs Digital vs Prime',
    color: 'subjects',
    seoTitle: 'TCS Ninja vs Digital vs Prime: CTC, NQT Pattern & Cutoffs | DailyReasoning',
    description: 'Understand how one single TCS NQT exam routes freshers into Ninja (~₹3.36–3.6 LPA), Digital (~₹7–7.3 LPA), or Prime (~₹9–11.5+ LPA) interview pools.',
    keywords: 'TCS Ninja vs Digital vs Prime, TCS NQT Prime package, difference between TCS Ninja and Digital, TCS NQT coding questions',
    quickAnswer: 'TCS runs one unified NQT exam (~190 min) with zero negative marking. Foundation scores alone (~75 min) target Ninja (~₹3.36–3.6 LPA). Strong Advanced Aptitude plus partial/solid coding targets Digital (~₹7–7.3 LPA). Top Advanced Aptitude percentiles and solving both Advanced Coding questions cleanly target Prime (~₹9–11.5+ LPA).',
    headers: ['Metric', 'TCS Ninja', 'TCS Digital', 'TCS Prime'],
    rows: [
      ['Approx. CTC (UG/PG varies)', '₹3.36 – ₹3.6 LPA', '₹7.0 – ₹7.3 LPA', '₹9.0 – ₹11.5+ LPA'],
      ['Foundation Section (~75 min)', 'Clear baseline cutoff', 'Strong score required', 'High score required'],
      ['Advanced Quant & Logic (~25 min)', 'Not heavily decisive', 'Solid accuracy needed', 'High percentile needed'],
      ['Advanced Coding (2 Q / ~90 min)', 'Minimal / optional edge', '1 full or strong partial pass', 'Both Q solved cleanly (hidden cases)'],
      ['Negative Marking', 'None (0)', 'None (0)', 'None (0)'],
      ['Typical Interview Focus', 'Basics, SQL, projects, HR', 'DSA, Core CS, project depth', 'Harder DSA, architecture, CS fundamentals']
    ],
    verdict: [
      '<strong>Never skip Foundation speed:</strong> weak Foundation scores knock candidates out before recruiters even check coding.',
      '<strong>Zero penalty rule:</strong> answer every single MCQ in both Foundation and Advanced sections before the timer expires.',
      '<strong>Aim for Prime prep even if targeting Digital:</strong> practicing Arrays, HashMaps, Sliding Window, and basic DP covers both Digital and Prime coding rounds plus Infosys DSE.'
    ],
    links: [['TCS NQT Guide', '../exams/tcs-nqt.html'], ['Infosys SP / PP Guide', '../exams/infosys-sp.html'], ['30-Day Placement Plan', '../blog/30-day-placement-aptitude-study-plan.html']],
    faqs: [
      { q: 'Do I have to apply for three separate TCS tests?', a: 'No. One integrated TCS NQT attempt evaluates candidates for Ninja, Digital, and Prime interview shortlists.' },
      { q: 'Can you upgrade from Ninja to Digital later?', a: 'Yes, TCS typically conducts internal upgrade assessments (Wings/Elevate style programs) after joining.' }
    ]
  },
  {
    slug: 'cat-vs-xat-vs-snap',
    title: 'CAT vs XAT vs SNAP: Pattern, Time Pressure, Negative Marking & B-Schools',
    shortTitle: 'CAT vs XAT vs SNAP',
    color: 'verbal',
    seoTitle: 'CAT vs XAT vs SNAP: Pattern, Decision Making & Strategy | DailyReasoning',
    description: 'Compare India’s top 3 MBA entrance tests: CAT (68 Q / 120 min), XAT (95 Q / 180 min + Decision Making + skip penalty), and SNAP (60 Q / 60 min speed sprint).',
    keywords: 'CAT vs XAT vs SNAP, difference between CAT and XAT, SNAP vs CAT difficulty, MBA entrance exams comparison',
    quickAnswer: 'CAT tests deep reasoning under fixed 40-minute sections (68 Q / 120 min, +3/−1 MCQ, 0 TITA). XAT runs longer (180 min, ~95 Q), adds a unique Decision Making section, and penalizes unattempted questions past 8 skips (−0.10). SNAP is a fast 60-minute sprint (60 Q / 60 M, −0.25) with no sectional timers.',
    headers: ['Feature', 'CAT', 'XAT', 'SNAP'],
    rows: [
      ['Primary Institutes', '21 IIMs + FMS, MDI, SPJIMR', 'XLRI + XIMB, IMT, GIM, etc.', 'SIBM Pune, SCMHRD, Symbiosis'],
      ['Total Q / Duration', '68 Q / 120 min', '~95 Q / 180 min (170m + 10m GK)', '60 Q / 60 min'],
      ['Sectional Timers', 'Yes (40 min each, fixed order)', 'Part 1 shared 170m; GK 10m', 'No (single 60-min clock)'],
      ['Negative Marking', '+3 / −1 MCQ · 0 TITA', '−0.25 wrong · −0.10 skip > 8', '+1 / −0.25'],
      ['Signature Twist', 'Dense RC + tough DILR set picking', 'Decision Making (DM) + poems', 'Pure 60-sec selection speed'],
      ['Attempts Per Cycle', '1', '1', 'Up to 3 (best score counts)']
    ],
    verdict: [
      '<strong>Don’t skip XAT just because CAT felt tough:</strong> strong readers and ethical thinkers routinely score 95–99%ile in XAT even after an uneven CAT slot.',
      '<strong>Recalibrate your stopwatch:</strong> CAT rewards spending 12 minutes unlocking one DILR set. SNAP punishes dwelling past 90 seconds on any single question.',
      '<strong>Practice XAT Decision Making early:</strong> 15 past DM sets teach you XLRI’s balanced stakeholder reasoning faster than any textbook.'
    ],
    links: [['CAT Guide', '../exams/cat.html'], ['XAT Guide', '../exams/xat.html'], ['SNAP Guide', '../exams/snap.html']],
    faqs: [
      { q: 'Does CAT preparation cover SNAP automatically?', a: 'Conceptually yes—SNAP Quant and English feel lighter than CAT. You still need 4–5 timed 60-minute mocks to shift from CAT pacing into fast 1-minute sprints.' },
      { q: 'Is XAT GK counted in the final percentile?', a: 'No. GK is excluded from percentile calculation, though XLRI reviews it during interviews.' }
    ]
  },
  {
    slug: 'active-recall-vs-spaced-repetition',
    title: 'Active Recall vs Spaced Repetition: What Each Does & How to Pair Them',
    shortTitle: 'Active Recall vs Spaced Repetition',
    color: 'puzzles',
    seoTitle: 'Active Recall vs Spaced Repetition: Difference & Study Workflow | DailyReasoning',
    description: 'Clear comparison between Active Recall (how you test memory) and Spaced Repetition (when you review), with a practical 1-3-7-14 day exam schedule.',
    keywords: 'active recall vs spaced repetition, difference between active recall and spaced repetition, exam memory technique, Leitner schedule',
    quickAnswer: 'Active Recall answers HOW you study: closing the book and pulling facts or formulas out of memory instead of re-reading. Spaced Repetition answers WHEN you study: reviewing that material across widening gaps (Day 1 → 3 → 7 → 14) right before you forget. Use both together inside one loop for durable exam recall.',
    headers: ['Dimension', 'Active Recall', 'Spaced Repetition'],
    rows: [
      ['Core Question', 'HOW do I practice this topic?', 'WHEN do I review this topic again?'],
      ['Action', 'Blurting, flashcards, closed-book MCQs, Feynman check', 'Scheduled revisits (Day 1, 3, 7, 14, 30)'],
      ['Problem It Solves', 'Illusion of fluency from passive highlighting', 'The steep 24–72 hour forgetting curve'],
      ['Simple Tool', 'Blank paper + past-year questions', '3-box Leitner stack or Anki queue'],
      ['Solo Limitation', 'Crammed in one night, still fades next week', 'Spacing passive re-reading wastes hours']
    ],
    verdict: [
      '<strong>Start with Active Recall on Day 0:</strong> read once, close the sheet, write formulas and solve 10 questions cold.',
      '<strong>Schedule Spaced Reviews immediately:</strong> log every miss into Box 1 (review tomorrow) and follow the 1-3-7-14 day rhythm.',
      '<strong>Never pick one over the other:</strong> spaced re-reading stays weak, and single-day active recall still decays before exam month.'
    ],
    links: [['Full Revision System Guide', '../blog/active-recall-spaced-repetition-feynman-guide.html'], ['Printable Formula Sheets', '../formulas/index.html'], ['Study Plan Generator', '../tools/study-plan-generator.html']],
    faqs: [
      { q: 'Which one matters more if my exam is only 7 days away?', a: 'Active Recall wins in the final week. Prioritize closed-book blank-page formula dumps, past errors, and mixed timed MCQs every day.' },
      { q: 'Can you use spaced repetition for quantitative math too?', a: 'Yes. Space your re-attempts of missed mock problems 3 days and 7 days later instead of re-solving easy exercises.' }
    ]
  }
];
