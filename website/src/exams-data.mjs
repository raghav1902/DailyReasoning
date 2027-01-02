// Exam guides, part 1. Every pattern was checked against the page named in `source` on the day in `checked`.
// A guide with no `checked` could not be checked well enough. Plain text only: the template escapes every field.
const DAY = '2027-01-02';

export const EXAMS = [
  {
    slug: 'ssc-cgl',
    name: 'SSC CGL',
    fullName: 'Staff Selection Commission: Combined Graduate Level Examination',
    category: 'government',
    categoryLabel: 'Government',
    color: 'quant',
    conductingBody: 'Staff Selection Commission (SSC)',
    officialUrl: 'https://ssc.gov.in',
    checked: DAY,
    source: { name: 'SSC CGL 2026 notice (PDF)', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf' },
    duration: '60 min in Tier 1, 15 min a section',
    questionsMarks: '100 questions, 200 marks (Tier 1)',
    negativeMarking: '+2, −0.50 (Tier 1). −1 (Tier 2 Paper I)',
    avgTime: '36 sec a question',
    seoTitle: 'SSC CGL exam pattern: Tier 1, Tier 2, negative marking',
    description: 'SSC CGL 2026 pattern from the official notice: Tier 1 and Tier 2 sections, marks, the new 15-minute section clock, negative marking and what to study.',
    keywords: 'SSC CGL exam pattern 2026, SSC CGL syllabus, SSC CGL negative marking, SSC CGL tier 1 timing, SSC CGL tier 2 pattern',
    quickAnswer: 'SSC CGL Tier 1 has 100 questions for 200 marks in 60 minutes: reasoning, general awareness, quantitative aptitude and English, 25 questions each. Since 2026 each part has its own 15-minute clock. A right answer gives 2 marks and a wrong one costs 0.50. Tier 1 is a screening test, and Tier 2 decides the merit list.',
    sections: [
      { name: 'Tier 1: General Intelligence and Reasoning', questions: '25', marks: '50', time: '15 min' },
      { name: 'Tier 1: General Awareness', questions: '25', marks: '50', time: '15 min' },
      { name: 'Tier 1: Quantitative Aptitude', questions: '25', marks: '50', time: '15 min' },
      { name: 'Tier 1: English Comprehension', questions: '25', marks: '50', time: '15 min' },
      { name: 'Tier 2 Section I: Mathematical Abilities', questions: '30', marks: '90', time: '30 min' },
      { name: 'Tier 2 Section I: Reasoning and General Intelligence', questions: '30', marks: '90', time: '30 min' },
      { name: 'Tier 2 Section II: English Language and Comprehension', questions: '45', marks: '135', time: '40 min' },
      { name: 'Tier 2 Section II: General Awareness', questions: '25', marks: '75', time: '20 min' },
      { name: 'Tier 2 Section III: Computer Knowledge (must pass)', questions: '20', marks: '60', time: '15 min' },
      { name: 'Tier 2 Section IV: Data Entry Speed Test (must pass)', questions: 'One typing task', marks: 'Pass or fail', time: '15 min' }
    ],
    stages: 'Tier 1 (screening), then Tier 2 (merit). Paper I of Tier 2 is for everyone. Statistics posts also write Paper II, and Assistant Audit or Accounts Officer posts also write Paper III: 100 questions, 200 marks and 2 hours each, with −0.50 for a wrong answer.',
    highWeightage: [
      'Arithmetic: percentages, profit, loss and discount, ratio, averages, interest, time and work, speed and distance.',
      'Higher maths: geometry, mensuration, algebra and trigonometry. These come back at a harder level in Tier 2.',
      'Reasoning: series, coding-decoding, analogy, syllogism, blood relations, paper folding and mirror images.',
      'English: error spotting, active and passive voice, direct and indirect speech, cloze test, synonyms and antonyms, reading.',
      'General awareness: history, polity, geography, economy and science, with a few questions on recent events.'
    ],
    strategy: 'With a clock on every section, you can no longer save time in reasoning and spend it in maths. Practise each subject as a separate set of 25 questions in 15 minutes. Learn the geometry and trigonometry formulas early, because Tier 2 tests them again and Tier 2 decides the result. Start typing practice before Tier 1, since the speed test can stop you even when your marks are high. DailyReasoning has a full Tier 1 paper in this pattern. It has general awareness but no current affairs, so read the news separately.',
    faqs: [
      { q: 'Does SSC CGL Tier 1 have a time limit for each section?', a: 'Yes. The 2026 notice gives 15 minutes for each of the four sections. Earlier CGL papers had one clock of 60 minutes for the whole paper.' },
      { q: 'Do Tier 1 marks count in the final merit list?', a: 'No. Tier 1 is used to shortlist candidates for Tier 2. The merit list is made from Tier 2 marks, and the computer and typing tests must be passed.' }
    ]
  },
  {
    slug: 'ibps-po',
    name: 'IBPS PO',
    fullName: 'IBPS Probationary Officer and Management Trainee (CRP PO/MT)',
    category: 'banking',
    categoryLabel: 'Banking',
    color: 'logic',
    conductingBody: 'Institute of Banking Personnel Selection (IBPS)',
    officialUrl: 'https://www.ibps.in',
    checked: DAY,
    source: { name: 'IBPS CRP PO/MT XVI notification (PDF)', url: 'https://www.ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XVI_Final_V1_30.06.2026.pdf' },
    duration: '60 min in Prelims, 20 min a section',
    questionsMarks: '100 questions, 100 marks (Prelims)',
    negativeMarking: 'A wrong answer costs ¼ of its marks',
    avgTime: '34 to 40 sec a question',
    seoTitle: 'IBPS PO exam pattern: Prelims and Mains marks and timing',
    description: 'IBPS PO 2026 pattern from the official notification: questions, marks and minutes in Prelims and Mains, the quarter-mark penalty, interview and topics.',
    keywords: 'IBPS PO exam pattern 2026, IBPS PO prelims marks, IBPS PO mains pattern, IBPS PO negative marking, IBPS PO syllabus',
    quickAnswer: 'IBPS PO Prelims has 100 questions for 100 marks in 60 minutes: English (30 questions, 30 marks), quantitative aptitude (35 questions, 30 marks) and reasoning (35 questions, 40 marks). Each section gets 20 minutes. A wrong answer costs a quarter of the marks of that question. You must qualify in each of the three sections.',
    sections: [
      { name: 'Prelims: English Language', questions: '30', marks: '30', time: '20 min' },
      { name: 'Prelims: Quantitative Aptitude', questions: '35', marks: '30', time: '20 min' },
      { name: 'Prelims: Reasoning Ability', questions: '35', marks: '40', time: '20 min' },
      { name: 'Mains: Reasoning', questions: '40', marks: '60', time: '45 min' },
      { name: 'Mains: General, Economy, Banking and Digital Awareness', questions: '50', marks: '60', time: '35 min' },
      { name: 'Mains: English Language', questions: '40', marks: '20', time: '35 min' },
      { name: 'Mains: Data Analysis and Interpretation', questions: '40', marks: '60', time: '45 min' },
      { name: 'Mains: Descriptive English', questions: '2', marks: '25', time: '30 min' }
    ],
    stages: 'Prelims (screening), then Mains, a personality test that carries no marks, and a common interview. Mains and interview count in the ratio 80 to 20.',
    highWeightage: [
      'Reasoning: seating arrangement and floor puzzles, syllogism, inequality, blood relations, coding and directions.',
      'Quantitative aptitude: data interpretation, simplification and approximation, number series, quadratic comparison and arithmetic.',
      'English: reading comprehension, cloze test, error spotting, sentence order and word use.',
      'Mains awareness: banking terms, RBI circulars, the economy and the news of the last few months.'
    ],
    strategy: 'Reasoning gives 40 marks for 35 questions, so each one is worth a little more than a maths question. Do syllogism, inequality and the other short questions first, then pick two or three puzzles that give you a firm starting clue. Leave a puzzle when 90 seconds have passed and nothing is fixed. Geometry and trigonometry are rare here, so spend that time on data interpretation and fast calculation. DailyReasoning has a full Prelims paper with the same three 20-minute clocks.',
    faqs: [
      { q: 'Can I move between sections in IBPS PO Prelims?', a: 'No. Each section closes after its 20 minutes and the next one opens.' },
      { q: 'How many marks do I lose for a wrong answer in reasoning?', a: 'A reasoning question is worth 40 ÷ 35, or about 1.14 marks. A wrong answer costs a quarter of that, about 0.29.' }
    ]
  },
  {
    slug: 'sbi-po',
    name: 'SBI PO',
    fullName: 'State Bank of India: Probationary Officer',
    category: 'banking',
    categoryLabel: 'Banking',
    color: 'logic',
    conductingBody: 'State Bank of India (SBI)',
    officialUrl: 'https://sbi.bank.in/web/careers',
    checked: DAY,
    source: { name: 'PracticeMock: SBI PO 2026 pattern', url: 'https://www.practicemock.com/blog/sbi-po-mains-exam-pattern-2026/' },
    duration: '60 min in Prelims, 20 min a section',
    questionsMarks: '100 questions, 100 marks (Prelims)',
    negativeMarking: 'A wrong answer costs ¼ of its marks',
    avgTime: '30 to 40 sec a question',
    seoTitle: 'SBI PO exam pattern 2026: Prelims, Mains and interview',
    description: 'SBI PO 2026 pattern: English 40, quant 30 and reasoning 30 in Prelims, the four Mains papers, the descriptive test, and how the final merit is made.',
    keywords: 'SBI PO exam pattern 2026, SBI PO prelims marks, SBI PO mains pattern, SBI PO sectional cutoff, SBI PO syllabus',
    quickAnswer: 'SBI PO Prelims has 100 questions for 100 marks in 60 minutes: English (40), quantitative aptitude (30) and reasoning (30), with 20 minutes for each. A wrong answer costs 0.25. There is no separate cutoff for a section, so your total decides. Prelims marks are not added later: Mains counts for 75 and the last stage for 25.',
    sections: [
      { name: 'Prelims: English Language', questions: '40', marks: '40', time: '20 min' },
      { name: 'Prelims: Quantitative Aptitude', questions: '30', marks: '30', time: '20 min' },
      { name: 'Prelims: Reasoning Ability', questions: '30', marks: '30', time: '20 min' },
      { name: 'Mains: Reasoning and Computer Aptitude', questions: '40', marks: '60', time: '50 min' },
      { name: 'Mains: Data Analysis and Interpretation', questions: '30', marks: '60', time: '45 min' },
      { name: 'Mains: General, Economy and Banking Knowledge', questions: '60', marks: '60', time: '45 min' },
      { name: 'Mains: English Language', questions: '40', marks: '20', time: '40 min' },
      { name: 'Mains: Descriptive English', questions: 'Written answers', marks: '30', time: '30 min' }
    ],
    stages: 'Prelims (screening), then Mains, a psychometric test, a group exercise (20 marks) and an interview (30 marks).',
    highWeightage: [
      'English: reading comprehension, sentence order, error spotting and words in context.',
      'Quantitative aptitude: data interpretation, number series, quadratic comparison and arithmetic word problems.',
      'Reasoning: seating and floor puzzles, syllogism, inequality, blood relations and coding.'
    ],
    strategy: 'English is 40 of the 100 marks in Prelims, more than in IBPS PO. You get 30 seconds a question, so start with error spotting and vocabulary and leave the long passage for the end. There is no section cutoff, so a weak section can be covered by a strong one, but each clock still closes after 20 minutes. Data analysis is the hardest Mains paper for many people: start it before the Prelims result. DailyReasoning has a full SBI PO Prelims paper.',
    faqs: [
      { q: 'How is SBI PO different from IBPS PO?', a: 'SBI PO has more English in Prelims (40 questions against 30) and no cutoff for each section. IBPS PO gives more marks to reasoning, asks you to qualify in every section, and recruits for several public sector banks.' },
      { q: 'Do Prelims marks count in the final SBI PO result?', a: 'No. Prelims only decides who writes Mains.' }
    ]
  },
  {
    slug: 'cat',
    name: 'CAT',
    fullName: 'Common Admission Test for the IIMs and other business schools',
    category: 'management',
    categoryLabel: 'MBA',
    color: 'verbal',
    conductingBody: 'Indian Institutes of Management (IIMs)',
    officialUrl: 'https://iimcat.ac.in',
    checked: DAY,
    source: { name: 'MBAUniverse: CAT 2026 analysis', url: 'https://www.mbauniverse.com/cat/analysis' },
    duration: '120 min, 40 min a section',
    questionsMarks: '68 questions, 204 marks',
    negativeMarking: '+3, −1 if the question has options. None for typed answers',
    avgTime: '100 to 109 sec a question',
    seoTitle: 'CAT exam pattern: sections, marks and negative marking',
    description: 'The CAT 2026 paper had 68 questions for 204 marks: 24 in VARC, 22 in DILR and 22 in quant, 40 minutes each. Marking, topics and how to plan the time.',
    keywords: 'CAT exam pattern 2026, CAT syllabus, CAT negative marking TITA, CAT VARC DILR QA, CAT sectional time',
    quickAnswer: 'The CAT held on 29 November 2026 had 68 questions for 204 marks in 120 minutes: VARC (24), DILR (22) and quantitative ability (22). Each section has its own 40 minutes and the order is fixed. A right answer gives 3 marks. A wrong multiple-choice answer costs 1 mark. A wrong typed answer (TITA) costs nothing.',
    sections: [
      { name: 'Verbal Ability and Reading Comprehension (VARC)', questions: '24', marks: '72', time: '40 min' },
      { name: 'Data Interpretation and Logical Reasoning (DILR)', questions: '22', marks: '66', time: '40 min' },
      { name: 'Quantitative Ability (QA)', questions: '22', marks: '66', time: '40 min' }
    ],
    stages: 'CAT, then a shortlist by each institute, then a written test or group discussion and a personal interview. Each IIM publishes its own rules for the shortlist.',
    highWeightage: [
      'VARC: four reading passages, sentence order and summary questions. In 2026, cloze questions took the place of the odd sentence out.',
      'DILR: arrangements, games and tournaments, routes and networks, Venn diagrams and tables with missing values.',
      'QA: arithmetic first (percentages, ratio, speed, work, mixtures), then algebra, geometry and number systems.'
    ],
    strategy: 'Few people finish CAT, so the skill to practise is choosing. In DILR, read all the sets for the first four or five minutes and start with the one whose rules you can draw at once. In quant, go through the section twice: solve what you can see a method for, then return to the rest. Never leave a typed-answer question blank if you have a fair estimate, because it cannot cost you marks. DailyReasoning has a full CAT paper with the three 40-minute clocks.',
    faqs: [
      { q: 'How many typed-answer (TITA) questions are there in CAT?', a: 'It changes every year and the IIMs do not announce it before the test. For CAT 2026, about 25 of the 68 questions were reported as typed answers.' },
      { q: 'Can I choose the section order in CAT?', a: 'No. The order is VARC, DILR, then QA, and you cannot go back to a section.' }
    ]
  },
  {
    slug: 'tcs-nqt',
    name: 'TCS NQT',
    fullName: 'TCS National Qualifier Test for Ninja, Digital and Prime roles',
    category: 'placement',
    categoryLabel: 'Placements',
    color: 'subjects',
    conductingBody: 'TCS and TCS iON',
    officialUrl: 'https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring',
    checked: DAY,
    source: { name: 'TCS All India NQT Hiring page', url: 'https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring' },
    duration: '190 min: 75 foundation, 25 advanced, 90 coding',
    questionsMarks: '80 questions and coding (reported)',
    negativeMarking: 'None reported',
    avgTime: '60 to 100 sec a question',
    seoTitle: 'TCS NQT exam pattern: sections, timing and coding round',
    description: 'TCS NQT pattern for Ninja, Digital and Prime: numerical, verbal, reasoning, advanced aptitude and coding, with the official timings and reported counts.',
    keywords: 'TCS NQT exam pattern 2026, TCS NQT syllabus, TCS NQT Ninja Digital Prime, TCS NQT aptitude, TCS NQT negative marking',
    quickAnswer: 'TCS NQT takes 190 minutes: a 75-minute foundation part (numerical, verbal and reasoning), 25 minutes of advanced quant and reasoning, and 90 minutes of coding. TCS publishes these timings. The question counts are reported by candidates and prep sites: 20, 25, 20 and about 15. No negative marking is reported, so answer every question.',
    sections: [
      { name: 'Foundation: Numerical Ability', questions: '20 (reported)', marks: 'Not published', time: '25 min' },
      { name: 'Foundation: Verbal Ability', questions: '25 (reported)', marks: 'Not published', time: '25 min' },
      { name: 'Foundation: Reasoning Ability', questions: '20 (reported)', marks: 'Not published', time: '25 min' },
      { name: 'Advanced: Quantitative and Reasoning', questions: '14 to 16 (reported)', marks: 'Not published', time: '25 min' },
      { name: 'Advanced: Coding', questions: 'Coding problems', marks: 'Test cases', time: '90 min' }
    ],
    stages: 'The test, then a technical interview and an HR or managerial interview. One test places you in the Ninja, Digital or Prime pool.',
    highWeightage: [
      'Numerical: number system, percentages, ratio, averages, profit and loss, speed, work, probability and data interpretation.',
      'Reasoning: series, coding, blood relations, directions, seating, syllogism and figure patterns.',
      'Verbal: reading, error spotting, sentence completion and sentence order.',
      'Coding: arrays, strings, hashing, sorting and simple dynamic programming.'
    ],
    strategy: 'The sections are timed one by one and you cannot return to a finished one. Before each clock ends, put an answer on every question, since no penalty is reported. For Digital and Prime, the advanced part and coding matter most, so keep half your week for programming. DailyReasoning has the multiple-choice part as a full paper: 80 questions in 100 minutes. It has no coding practice, so use a coding site for that.',
    faqs: [
      { q: 'Is the TCS NQT pattern fixed?', a: 'No. TCS can change it for any drive, and it does not publish question counts. This is the 2026 pattern. We found no announcement for the 2027 batch as of late December 2026.' },
      { q: 'Do I apply separately for Ninja, Digital and Prime?', a: 'No. Everyone writes the same test, and the score decides which interview you are called for.' }
    ]
  },
  {
    slug: 'gate-ga',
    name: 'GATE GA',
    fullName: 'GATE General Aptitude, the common section of all 30 papers',
    category: 'engineering',
    categoryLabel: 'Engineering',
    color: 'visual',
    conductingBody: 'IISc and the IITs (IIT Madras for GATE 2027)',
    officialUrl: 'https://gate2027.iitm.ac.in',
    checked: DAY,
    source: { name: 'GATE 2027 information brochure, IIT Madras (PDF)', url: 'https://gate2027.iitm.ac.in/static/doc/IB/GATE2027-IB.pdf' },
    duration: 'Part of a 3-hour paper, no separate clock',
    questionsMarks: '10 questions, 15 of 100 marks',
    negativeMarking: 'MCQ: −⅓ (1 mark), −⅔ (2 marks). MSQ and NAT: none',
    avgTime: 'About 2 min a question',
    seoTitle: 'GATE General Aptitude: pattern, marks, negative marking',
    description: 'General Aptitude gives 15 of the 100 marks in every GATE paper. See the 2027 pattern, negative marking for MCQ, MSQ and NAT, the syllabus and a time plan.',
    keywords: 'GATE general aptitude pattern, GATE GA syllabus, GATE GA negative marking, GATE spatial aptitude, GATE 2027 aptitude',
    quickAnswer: 'General Aptitude is in all 30 GATE papers and gives 15 of the 100 marks: 5 questions of 1 mark and 5 questions of 2 marks. A wrong MCQ costs one third of its marks. Multiple-select (MSQ) and numerical (NAT) questions have no negative marking, and an MSQ that is only partly right gets no marks.',
    sections: [
      { name: '1-mark aptitude questions', questions: '5', marks: '5', time: 'No separate clock' },
      { name: '2-mark aptitude questions', questions: '5', marks: '10', time: 'No separate clock' }
    ],
    stages: 'One computer test of 3 hours: aptitude (15 marks) and your subject (85 marks). In most engineering papers, 13 of those 85 marks are engineering mathematics.',
    highWeightage: [
      'Verbal: grammar, vocabulary, sentence completion, order of sentences and short reading.',
      'Quantitative: ratio, percentages, powers, logarithms, counting, probability, mensuration and charts.',
      'Analytical: deduction, induction, analogy and number relations.',
      'Spatial: mirror images, rotation, paper folding, cutting and joining shapes in 2D and 3D.'
    ],
    strategy: 'Every GATE paper has these 15 marks, and the topics are close to what you learnt by Class 10. Keep about 20 minutes for them, and do them when your head is fresh. Solve the verbal and arithmetic questions first. For folding and rotation, practise by drawing the steps, because they get quicker with practice. DailyReasoning has a 10-question GATE aptitude paper and spatial puzzles in its Geometry world.',
    faqs: [
      { q: 'Is General Aptitude compulsory in every GATE paper?', a: 'Yes. All 30 papers of GATE 2027 have the same 15 marks for it.' },
      { q: 'What does a wrong 2-mark aptitude question cost?', a: 'If it is an MCQ, it costs two thirds of a mark (0.67). If it is an MSQ or a NAT question, it costs nothing.' }
    ]
  },
  {
    slug: 'upsc-csat',
    name: 'UPSC CSAT',
    fullName: 'UPSC Civil Services Preliminary Examination: General Studies Paper II (CSAT)',
    category: 'government',
    categoryLabel: 'Government',
    color: 'puzzles',
    conductingBody: 'Union Public Service Commission (UPSC)',
    officialUrl: 'https://upsc.gov.in',
    checked: DAY,
    source: { name: 'EduTap: UPSC CSAT pattern', url: 'https://edutap.in/upsc-csat/pattern/' },
    duration: '120 min',
    questionsMarks: '80 questions, 200 marks (66 to pass)',
    negativeMarking: '+2.5, −0.83 (one third)',
    avgTime: '90 sec a question',
    seoTitle: 'UPSC CSAT pattern: 66 marks to pass, negative marking',
    description: 'UPSC CSAT has 80 questions for 200 marks in 2 hours, and you need 33%, or 66 marks, to pass. See the marking, the syllabus and a safe plan for attempts.',
    keywords: 'UPSC CSAT exam pattern, UPSC CSAT qualifying marks, CSAT negative marking, CSAT syllabus, CSAT number system',
    quickAnswer: 'CSAT is Paper II of the UPSC civil services prelims: 80 questions, 200 marks, 2 hours. A right answer gives 2.5 marks and a wrong one costs one third of that, 0.83. You need 33%, which is 66 marks. The marks are not added to your prelims score, but if you get less than 66, Paper I is not counted.',
    sections: [
      { name: 'Comprehension', questions: 'Not fixed', marks: 'Part of 200', time: 'Shared 120 min' },
      { name: 'Basic numeracy and data interpretation', questions: 'Not fixed', marks: 'Part of 200', time: 'Shared 120 min' },
      { name: 'Logical reasoning, analytical ability and mental ability', questions: 'Not fixed', marks: 'Part of 200', time: 'Shared 120 min' }
    ],
    stages: 'Prelims (General Studies Paper I for the shortlist, CSAT to pass), then Mains and the personality test.',
    highWeightage: [
      'Number system: divisibility, remainders, last digits, factors and digit puzzles.',
      'Arithmetic: percentages, ratio, averages, speed, work, and clocks and calendars.',
      'Counting and probability: arrangements, selections and simple cases.',
      'Reading: the main idea, what follows from a passage, and what the writer assumes.'
    ],
    strategy: 'UPSC does not fix how many questions come from each topic, so prepare reading and maths both. You need 27 right answers with none wrong to cross 66. A safer plan is about 45 attempts: with 36 right and 9 wrong you score 90 − 7.5 = 82.5. Mark the questions you can surely solve in the first hour, and use the second hour for passages that need a second look. Write at least one full past paper in two hours before the exam, even if you are good at maths.',
    faqs: [
      { q: 'Are CSAT marks added to the prelims cutoff?', a: 'No. Only General Studies Paper I decides the cutoff. CSAT must be passed with 33%.' },
      { q: 'Is the maths in CSAT above Class 10 level?', a: 'The syllabus says Class 10 level. The questions often need more thinking than a school sum, mostly in number system and counting.' }
    ]
  },
  {
    slug: 'rrb-ntpc',
    name: 'RRB NTPC',
    fullName: 'Railway Recruitment Boards: Non-Technical Popular Categories',
    category: 'railways',
    categoryLabel: 'Railways',
    color: 'subjects',
    conductingBody: 'Railway Recruitment Boards (RRBs)',
    officialUrl: 'https://www.rrbapply.gov.in',
    checked: DAY,
    source: { name: 'Oliveboard: RRB NTPC graduate level pattern', url: 'https://www.oliveboard.in/blog/rrb-ntpc-graduate-level-exam-pattern/' },
    duration: '90 min in each CBT',
    questionsMarks: '100 questions, 100 marks (CBT 1)',
    negativeMarking: '+1, −⅓ for a wrong answer',
    avgTime: '54 sec a question (CBT 1)',
    seoTitle: 'RRB NTPC exam pattern: CBT 1, CBT 2, negative marking',
    description: 'RRB NTPC pattern for CBT 1 and CBT 2: general awareness, maths and reasoning counts, 90 minutes each, one-third negative marking and what to study first.',
    keywords: 'RRB NTPC exam pattern 2026, RRB NTPC CBT 1 syllabus, RRB NTPC CBT 2 pattern, RRB NTPC negative marking',
    quickAnswer: 'RRB NTPC CBT 1 has 100 questions for 100 marks in 90 minutes: general awareness (40), mathematics (30) and reasoning (30). CBT 2 has 120 questions in 90 minutes: 50, 35 and 35. A wrong answer costs one third of a mark in both, and there is no clock for each section. CBT 1 is a screening test.',
    sections: [
      { name: 'CBT 1: General Awareness', questions: '40', marks: '40', time: 'Shared 90 min' },
      { name: 'CBT 1: Mathematics', questions: '30', marks: '30', time: 'Shared 90 min' },
      { name: 'CBT 1: General Intelligence and Reasoning', questions: '30', marks: '30', time: 'Shared 90 min' },
      { name: 'CBT 2: General Awareness', questions: '50', marks: '50', time: 'Shared 90 min' },
      { name: 'CBT 2: Mathematics', questions: '35', marks: '35', time: 'Shared 90 min' },
      { name: 'CBT 2: General Intelligence and Reasoning', questions: '35', marks: '35', time: 'Shared 90 min' }
    ],
    stages: 'CBT 1 (screening), then CBT 2 (merit), document check and medical test. Some posts in earlier notices also had a typing test or an aptitude test. The posts in CEN 06/2026 do not.',
    highWeightage: [
      'General awareness: science up to Class 10, history, polity, geography, railways and the news of the last year.',
      'Mathematics: number system, fractions, LCM and HCF, ratio, percentages, interest, speed, work, mensuration.',
      'Reasoning: series, analogy, coding, mathematical operations, Venn diagrams, syllogism and statement questions.'
    ],
    strategy: 'General awareness is the largest section, and each question is either known or not known. Answer it in 15 to 20 minutes and keep the other 70 for the 60 maths and reasoning questions. With a penalty of one third and four options, a blind guess gains nothing on average, so guess only after removing at least one option. DailyReasoning has a full CBT 1 paper. Its general awareness leaves out current affairs, so add a monthly news summary.',
    faqs: [
      { q: 'Is there a time limit for each section in RRB NTPC?', a: 'No. You get one clock of 90 minutes and can answer in any order.' },
      { q: 'How many general awareness questions are from current affairs?', a: 'The notice does not fix it. In recent CBT 1 papers it has been about 7 to 11 of the 40 questions.' }
    ]
  },
  {
    slug: 'cuet-gat',
    name: 'CUET GAT',
    fullName: 'CUET UG: General Aptitude Test (test code 501)',
    category: 'university',
    categoryLabel: 'University',
    color: 'verbal',
    conductingBody: 'National Testing Agency (NTA)',
    officialUrl: 'https://cuet.nta.nic.in',
    checked: DAY,
    source: { name: 'NTA CUET UG 2026 information bulletin (PDF)', url: 'https://cdnbbsr.s3waas.gov.in/s3d1a21da7bca4abff8b0b61b87597de73/uploads/2026/01/202601031633478370.pdf' },
    duration: '60 min',
    questionsMarks: '50 questions, 250 marks, all compulsory',
    negativeMarking: '+5, −1 for a wrong answer',
    avgTime: '72 sec a question',
    seoTitle: 'CUET UG General Aptitude Test (501): pattern and topics',
    description: 'CUET UG General Aptitude Test (code 501) has 50 compulsory questions for 250 marks in 60 minutes, +5 and −1. Syllabus and how to plan the hour.',
    keywords: 'CUET UG general aptitude test pattern, CUET GAT 501 syllabus, CUET general test marking scheme, CUET 2026 general test',
    quickAnswer: 'The CUET UG General Aptitude Test (code 501) has 50 questions for 250 marks in 60 minutes, and all 50 are compulsory. A right answer gives 5 marks and a wrong one costs 1. It covers general knowledge, current affairs, mental ability, numerical ability, basic maths and logical reasoning. NTA does not fix a count for each topic.',
    sections: [
      { name: 'General knowledge and current affairs', questions: 'Not fixed', marks: 'Part of 250', time: 'Shared 60 min' },
      { name: 'General mental ability and logical reasoning', questions: 'Not fixed', marks: 'Part of 250', time: 'Shared 60 min' },
      { name: 'Numerical ability and quantitative reasoning', questions: 'Not fixed', marks: 'Part of 250', time: 'Shared 60 min' }
    ],
    stages: 'One computer test. Each university then makes its own merit list and decides which courses need test 501.',
    highWeightage: [
      'Maths: simple uses of arithmetic, algebra, geometry, mensuration and statistics.',
      'Reasoning: series, coding, directions, blood relations, syllogism, and clocks and calendars.',
      'General knowledge: India and the world, science, and the news of the last year.'
    ],
    strategy: 'First check that the course you want asks for test 501, since many courses do not. With +5 and −1, a guess between four options gains half a mark on average, so leave nothing blank at the end. Do reasoning and general knowledge first, and give the time you save to maths. Practise sets of 50 questions in 60 minutes.',
    faqs: [
      { q: 'Can I skip any question in CUET test 501?', a: 'You can leave one blank for 0 marks, but there is no choice of questions. In older papers you could answer 50 out of 60. Now all 50 are compulsory.' },
      { q: 'Is this pattern the same for CUET UG 2027?', a: 'This is the 2026 bulletin. The 2027 bulletin was not out when we checked on 2 January 2027, so read it before you apply.' }
    ]
  }
];
