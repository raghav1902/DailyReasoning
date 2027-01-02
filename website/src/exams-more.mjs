// Exam guides, part 2. Every pattern was checked against the page named in `source` on the day in `checked`.
// A guide with no `checked` could not be checked well enough. Plain text only: the template escapes every field.
const DAY = '2027-01-02';

export const EXAMS_MORE = [
  {
    slug: 'ibps-clerk',
    name: 'IBPS Clerk',
    fullName: 'IBPS Customer Service Associate (CRP CSA, earlier called Clerk)',
    category: 'banking',
    categoryLabel: 'Banking',
    color: 'logic',
    conductingBody: 'Institute of Banking Personnel Selection (IBPS)',
    officialUrl: 'https://www.ibps.in',
    checked: DAY,
    source: { name: 'IBPS CRP CSA XVI notification (PDF)', url: 'https://www.ibps.in/wp-content/uploads/Notification_CRP_CSA_XVI-Final.pdf' },
    duration: '60 min in Prelims, 20 min a section',
    questionsMarks: '100 questions, 100 marks (Prelims)',
    negativeMarking: 'A wrong answer costs ¼ of its marks',
    avgTime: '34 to 40 sec a question',
    seoTitle: 'IBPS Clerk exam pattern: Prelims and Mains marks, timing',
    description: 'IBPS Clerk (Customer Service Associate) 2026 pattern: 100 questions in Prelims, 160 in Mains, the time for each section, the penalty and language test.',
    keywords: 'IBPS Clerk exam pattern 2026, IBPS CSA exam pattern, IBPS Clerk mains marks, IBPS Clerk syllabus, IBPS clerk interview',
    quickAnswer: 'IBPS Clerk, now called Customer Service Associate, has two online tests and no interview. Prelims has 100 questions for 100 marks in 60 minutes: English (30), numerical ability (35) and reasoning (35), 20 minutes each. Mains has 160 questions for 200 marks in 125 minutes and decides the result. A wrong answer costs a quarter of its marks.',
    sections: [
      { name: 'Prelims: English Language', questions: '30', marks: '30', time: '20 min' },
      { name: 'Prelims: Numerical Ability', questions: '35', marks: '35', time: '20 min' },
      { name: 'Prelims: Reasoning Ability', questions: '35', marks: '35', time: '20 min' },
      { name: 'Mains: General and Financial Awareness', questions: '40', marks: '50', time: '20 min' },
      { name: 'Mains: General English', questions: '40', marks: '40', time: '35 min' },
      { name: 'Mains: Reasoning Ability', questions: '40', marks: '60', time: '35 min' },
      { name: 'Mains: Quantitative Aptitude', questions: '40', marks: '50', time: '35 min' }
    ],
    stages: 'Prelims (screening), then Mains (merit), then a local language test that you must pass. There is no interview.',
    highWeightage: [
      'Numerical ability: simplification, approximation, number series, simple data interpretation and arithmetic.',
      'Reasoning: seating and floor puzzles, syllogism, inequality, coding, blood relations and directions.',
      'English: reading comprehension, error spotting, cloze test and fill in the blanks.',
      'Mains awareness: banking terms, the economy and recent news.'
    ],
    strategy: 'The Prelims questions are short, so speed with small sums matters. Practise simplification until most of them take under 20 seconds, and learn squares, cubes and fraction values. You must qualify in each of the three sections, so give your weakest one extra time every day. In Mains, 40 awareness questions come in 20 minutes: read banking news from the start. DailyReasoning has a full Prelims paper with the three 20-minute clocks.',
    faqs: [
      { q: 'Does IBPS Clerk have an interview?', a: 'No. The result comes from Mains, and you must also pass the local language test.' },
      { q: 'Do Prelims marks count in the final result?', a: 'No. Prelims only decides who writes Mains.' }
    ]
  },
  {
    slug: 'sbi-clerk',
    name: 'SBI Clerk',
    fullName: 'State Bank of India: Junior Associate (Customer Support and Sales)',
    category: 'banking',
    categoryLabel: 'Banking',
    color: 'logic',
    conductingBody: 'State Bank of India (SBI)',
    officialUrl: 'https://sbi.bank.in/web/careers',
    checked: DAY,
    source: { name: 'Adda247: SBI Clerk syllabus and pattern', url: 'https://www.adda247.com/sbi-clerk/syllabus' },
    duration: '60 min in Prelims, 20 min a section',
    questionsMarks: '100 questions, 100 marks (Prelims)',
    negativeMarking: 'A wrong answer costs ¼ of its marks',
    avgTime: '34 to 40 sec a question',
    seoTitle: 'SBI Clerk exam pattern: Prelims, Mains, language test',
    description: 'SBI Clerk (Junior Associate) pattern: 100 questions in Prelims, 190 in Mains for 200 marks, minutes for each section, the penalty and the language test.',
    keywords: 'SBI Clerk exam pattern 2026, SBI Junior Associate mains marks, SBI Clerk syllabus, SBI Clerk language test',
    quickAnswer: 'SBI Clerk Prelims has 100 questions for 100 marks in 60 minutes: English (30), numerical ability (35) and reasoning (35), 20 minutes each. Mains has 190 questions for 200 marks in 160 minutes and decides the result. A wrong answer costs a quarter of its marks. There is no interview, but some candidates must pass a local language test.',
    sections: [
      { name: 'Prelims: English Language', questions: '30', marks: '30', time: '20 min' },
      { name: 'Prelims: Numerical Ability', questions: '35', marks: '35', time: '20 min' },
      { name: 'Prelims: Reasoning Ability', questions: '35', marks: '35', time: '20 min' },
      { name: 'Mains: General and Financial Awareness', questions: '50', marks: '50', time: '35 min' },
      { name: 'Mains: General English', questions: '40', marks: '40', time: '35 min' },
      { name: 'Mains: Quantitative Aptitude', questions: '50', marks: '50', time: '45 min' },
      { name: 'Mains: Reasoning and Computer Aptitude', questions: '50', marks: '60', time: '45 min' }
    ],
    stages: 'Prelims (screening), then Mains (merit), then a language test for those who did not study the local language in Class 10 or 12. There is no interview.',
    highWeightage: [
      'Numerical ability: simplification, number series, tables and bar charts, and arithmetic.',
      'Reasoning: linear and circular seating, floor puzzles, syllogism, inequality and coding.',
      'English: reading, error spotting, cloze test and vocabulary.',
      'Mains: reasoning with computer aptitude gives 60 marks for 50 questions, the most of any section.'
    ],
    strategy: 'Use the same base for SBI Clerk and IBPS Clerk, because the Prelims paper is the same size. Get fast at simplification first, then add data interpretation and puzzles. SBI has no cutoff for each Prelims section, so your total decides. Before you apply, check that you can read, write and speak the language of the state you choose. Vacancies are for one state only.',
    faqs: [
      { q: 'How is SBI Clerk Mains different from IBPS Clerk Mains?', a: 'SBI has 190 questions in 160 minutes and IBPS has 160 questions in 125 minutes. Both are for 200 marks.' },
      { q: 'Who has to take the SBI Clerk language test?', a: 'Selected candidates who did not study the local language of their state in Class 10 or Class 12. It must be passed before joining.' }
    ]
  },
  {
    slug: 'rrb-group-d',
    name: 'RRB Group D',
    fullName: 'Railway Recruitment Boards: Level 1 posts (Group D)',
    category: 'railways',
    categoryLabel: 'Railways',
    color: 'subjects',
    conductingBody: 'Railway Recruitment Boards (RRBs)',
    officialUrl: 'https://www.rrbapply.gov.in',
    checked: DAY,
    source: { name: 'Adda247: RRB Group D exam pattern', url: 'https://www.adda247.com/jobs/rrb-group-d-exam-pattern/' },
    duration: '90 min, one shared clock',
    questionsMarks: '100 questions, 100 marks',
    negativeMarking: '+1, −⅓ for a wrong answer',
    avgTime: '54 sec a question',
    seoTitle: 'RRB Group D exam pattern: subjects, marks, physical test',
    description: 'RRB Group D has one computer test of 100 questions in 90 minutes: science, maths, reasoning and general awareness. Marks, penalty and the physical test.',
    keywords: 'RRB Group D exam pattern 2026, RRB Group D syllabus, railway group D negative marking, RRB Group D physical test',
    quickAnswer: 'The RRB Group D computer test has 100 questions for 100 marks in 90 minutes: reasoning (30), mathematics (25), general science (25), and general awareness and current affairs (20). One clock covers the whole paper. A wrong answer costs one third of a mark. There is no English section. A physical test, document check and medical test follow.',
    sections: [
      { name: 'General Intelligence and Reasoning', questions: '30', marks: '30', time: 'Shared 90 min' },
      { name: 'Mathematics', questions: '25', marks: '25', time: 'Shared 90 min' },
      { name: 'General Science (Class 10 level)', questions: '25', marks: '25', time: 'Shared 90 min' },
      { name: 'General Awareness and Current Affairs', questions: '20', marks: '20', time: 'Shared 90 min' }
    ],
    stages: 'Computer test (merit), then a physical efficiency test that you must pass, document check and medical test.',
    highWeightage: [
      'Reasoning: series, analogy, coding, syllogism, Venn diagrams, directions and mathematical operations.',
      'Mathematics: number system, BODMAS, LCM and HCF, ratio, percentages, mensuration, speed, time and work.',
      'Science: Class 9 and 10 physics, chemistry and biology from the NCERT books.',
      'General awareness: in recent papers almost all of it was current affairs.'
    ],
    strategy: 'Science and awareness questions take less time than sums, so answer those 45 first, in about 25 minutes. That leaves 65 minutes for 55 maths and reasoning questions. Start running early, because the physical test removes people who scored well: men run 1,000 m in 4 minutes 15 seconds and women in 5 minutes 40 seconds. DailyReasoning has a full Group D paper. It has no current affairs, so use a monthly news summary for those 20 questions.',
    faqs: [
      { q: 'Is there an English section in RRB Group D?', a: 'No. The paper has reasoning, mathematics, general science and general awareness, and you can choose Hindi, English or another listed language.' },
      { q: 'Will the next Group D exam use the same pattern?', a: 'It is not certain. This is the pattern of the CEN 09/2025 exam. The first notice for CEN 10/2026 came on 30 December 2026 and gives no pattern, so check the full notice.' }
    ]
  },
  {
    slug: 'ssc-chsl',
    name: 'SSC CHSL',
    fullName: 'SSC Combined Higher Secondary (10+2) Level Examination',
    category: 'government',
    categoryLabel: 'Government',
    color: 'quant',
    conductingBody: 'Staff Selection Commission (SSC)',
    officialUrl: 'https://ssc.gov.in',
    checked: DAY,
    source: { name: 'SSC CHSL 2026 notice (PDF)', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_chsl_2026.pdf' },
    duration: '60 min in Tier 1, 15 min a section',
    questionsMarks: '100 questions, 200 marks (Tier 1)',
    negativeMarking: '+2, −0.50 (Tier 1). −1 (Tier 2)',
    avgTime: '36 sec a question',
    seoTitle: 'SSC CHSL exam pattern: Tier 1, Tier 2 and typing test',
    description: 'SSC CHSL 2026 pattern from the official notice: four 15-minute sections in Tier 1, every part of Tier 2, negative marking and the typing or skill test.',
    keywords: 'SSC CHSL exam pattern 2026, SSC CHSL syllabus, SSC CHSL negative marking, SSC CHSL typing test, SSC CHSL tier 2',
    quickAnswer: 'SSC CHSL Tier 1 has 100 questions for 200 marks in 60 minutes: English, reasoning, quantitative aptitude and general awareness, 25 questions and 15 minutes each. A right answer gives 2 marks and a wrong one costs 0.50. Tier 2 decides the merit list. It also has a computer test and a typing or skill test that you must pass.',
    sections: [
      { name: 'Tier 1: English Language', questions: '25', marks: '50', time: '15 min' },
      { name: 'Tier 1: General Intelligence', questions: '25', marks: '50', time: '15 min' },
      { name: 'Tier 1: Quantitative Aptitude', questions: '25', marks: '50', time: '15 min' },
      { name: 'Tier 1: General Awareness', questions: '25', marks: '50', time: '15 min' },
      { name: 'Tier 2 Section I: Mathematical Abilities', questions: '30', marks: '90', time: '30 min' },
      { name: 'Tier 2 Section I: Reasoning and General Intelligence', questions: '30', marks: '90', time: '30 min' },
      { name: 'Tier 2 Section II: English Language', questions: '40', marks: '120', time: '40 min' },
      { name: 'Tier 2 Section II: General Awareness', questions: '20', marks: '60', time: '20 min' },
      { name: 'Tier 2 Section III: Computer Knowledge (must pass)', questions: '15', marks: '45', time: '15 min' },
      { name: 'Tier 2 Section III: Skill or typing test (must pass)', questions: 'One task', marks: 'Pass or fail', time: '15 min (DEO), 10 min (LDC, JSA)' }
    ],
    stages: 'Tier 1 (screening), then Tier 2 (merit, with the computer and typing tests), then document check.',
    highWeightage: [
      'Quantitative aptitude: percentages, profit and loss, ratio, speed, work, geometry, algebra and basic trigonometry.',
      'Reasoning: coding, series, analogy, syllogism, paper folding and mirror images.',
      'English: error spotting, voice and narration, cloze test, idioms and vocabulary.',
      'General awareness: history, polity, geography, science and some recent events.'
    ],
    strategy: 'Practise sets of 25 questions in 15 minutes, because the clock for a section does not carry over. Many people find English and reasoning faster than maths, so use those two sections to collect marks. Begin typing practice as soon as you apply: fifteen minutes, three or four days a week, is enough to build speed slowly. DailyReasoning has a full Tier 1 paper, with general awareness but no current affairs.',
    faqs: [
      { q: 'Is the typing test compulsory in SSC CHSL?', a: 'Yes. LDC and JSA posts need the typing test and DEO posts need the skill test. Both are pass or fail and add no marks.' },
      { q: 'What does a wrong answer cost in Tier 2?', a: 'One mark, out of the 3 marks for a right answer. This applies to the multiple-choice sections of Tier 2.' }
    ]
  },
  {
    slug: 'ssc-mts',
    name: 'SSC MTS',
    fullName: 'SSC Multi-Tasking (Non-Technical) Staff and Havaldar',
    category: 'government',
    categoryLabel: 'Government',
    color: 'quant',
    conductingBody: 'Staff Selection Commission (SSC)',
    officialUrl: 'https://ssc.gov.in',
    checked: DAY,
    source: { name: 'SSC MTS and Havaldar 2025 notice (PDF)', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_mts_2025.pdf' },
    duration: '90 min: two sessions of 45 min',
    questionsMarks: '90 questions, 270 marks',
    negativeMarking: 'Session 1: none. Session 2: −1',
    avgTime: '68 sec in session 1, 54 sec in session 2',
    seoTitle: 'SSC MTS exam pattern: Session 1, Session 2 and marks',
    description: 'SSC MTS has two 45-minute sessions. Session 1 has no negative marking, and Session 2 costs 1 mark for a wrong answer and decides the merit list.',
    keywords: 'SSC MTS exam pattern 2026, SSC MTS negative marking session 1 session 2, SSC MTS syllabus, SSC Havaldar exam pattern',
    quickAnswer: 'SSC MTS has one computer test with two sessions of 45 minutes on the same day, 90 questions for 270 marks in all. Session 1 (maths 20, reasoning 20) has no negative marking and you only need to pass it. Session 2 (general awareness 25, English 25) costs 1 mark for each wrong answer and decides the merit list.',
    sections: [
      { name: 'Session 1: Numerical and Mathematical Ability', questions: '20', marks: '60', time: 'Shared 45 min' },
      { name: 'Session 1: Reasoning Ability and Problem Solving', questions: '20', marks: '60', time: 'Shared 45 min' },
      { name: 'Session 2: General Awareness', questions: '25', marks: '75', time: 'Shared 45 min' },
      { name: 'Session 2: English Language and Comprehension', questions: '25', marks: '75', time: 'Shared 45 min' }
    ],
    stages: 'Session 1 (must pass), Session 2 (merit). Havaldar posts also have a physical efficiency test and a physical standard test.',
    highWeightage: [
      'Session 1: whole numbers, fractions, LCM and HCF, percentages, ratio, averages, interest, series, coding and directions.',
      'Session 2: science, history, geography, polity, grammar, vocabulary and short reading.'
    ],
    strategy: 'Answer all 40 questions in Session 1, because a wrong answer costs nothing there. In Session 2 each right answer gives 3 marks and each wrong one takes 1, so guess only when you can remove at least one option. Since Session 2 makes the merit list, give general awareness and English more of your study time than maths. DailyReasoning has a full MTS paper with both sessions.',
    faqs: [
      { q: 'Which session decides the SSC MTS merit list?', a: 'Session 2, general awareness and English, for everyone who passes Session 1.' },
      { q: 'Is this the 2026 pattern?', a: 'It comes from the 2025 notice, the latest one we could open on 2 January 2027. Check the new notice on ssc.gov.in before you start.' }
    ]
  },
  {
    slug: 'afcat',
    name: 'AFCAT',
    fullName: 'Air Force Common Admission Test (Indian Air Force)',
    category: 'defence',
    categoryLabel: 'Defence',
    color: 'puzzles',
    conductingBody: 'Indian Air Force (IAF)',
    officialUrl: 'https://afcat.edcil.co.in',
    checked: DAY,
    source: { name: 'AFCAT 01/2027 notification (PDF)', url: 'https://afcat.edcil.co.in/assets/images/news/Notification%20for%20AFCAT%2001%20of%202027%20Final.pdf' },
    duration: '120 min',
    questionsMarks: '100 questions, 300 marks',
    negativeMarking: '+3, −1 for a wrong answer',
    avgTime: '72 sec a question',
    seoTitle: 'AFCAT exam pattern 2027: marks, time and topics',
    description: 'AFCAT 01/2027 pattern from the official notification: 100 questions, 300 marks, 2 hours, +3 and −1. The four subjects, the AFSB stage and how to prepare.',
    keywords: 'AFCAT exam pattern 2027, AFCAT syllabus, AFCAT negative marking, AFCAT 1 2027, AFCAT military aptitude',
    quickAnswer: 'AFCAT is a 2-hour computer test with 100 questions for 300 marks. A right answer gives 3 marks and a wrong one costs 1. It covers general awareness, verbal ability in English, numerical ability, and reasoning with military aptitude. The paper is in English only. The notification does not give a question count for each subject.',
    sections: [
      { name: 'General Awareness', questions: 'Not fixed', marks: 'Part of 300', time: 'Shared 120 min' },
      { name: 'Verbal Ability in English', questions: 'Not fixed', marks: 'Part of 300', time: 'Shared 120 min' },
      { name: 'Numerical Ability', questions: 'Not fixed', marks: 'Part of 300', time: 'Shared 120 min' },
      { name: 'Reasoning and Military Aptitude Test', questions: 'Not fixed', marks: 'Part of 300', time: 'Shared 120 min' }
    ],
    stages: 'AFCAT, then the AFSB interview and a medical test. The final list uses the marks of AFCAT and AFSB.',
    highWeightage: [
      'Reasoning and military aptitude: hidden figures, dot position, odd figure out, analogy and Venn diagrams.',
      'Numerical ability: fractions, percentages, averages, ratio, profit and loss, interest, speed, work.',
      'English: reading, error spotting, synonyms and antonyms, idioms and sentence completion.',
      'General awareness: defence, history, geography, sports and recent events.'
    ],
    strategy: 'There is one clock for all four subjects, so decide your order before the day. Figure questions are quick after practice, and a fast reader can finish English early, which leaves time for maths. With +3 and −1, a guess between four options gains and loses the same on average. Guess only when you can remove an option. AFCAT 01/2027 is on 31 January 2027.',
    faqs: [
      { q: 'Does AFCAT still have a separate test for engineers (EKT)?', a: 'The AFCAT 01/2027 notification does not mention an Engineering Knowledge Test. Older notices did, so follow the notice of the cycle you apply for.' },
      { q: 'Where is the AFCAT website now?', a: 'The 2027 notification is at afcat.edcil.co.in. The older address was afcat.cdac.in.' }
    ]
  },
  {
    slug: 'xat',
    name: 'XAT',
    fullName: 'Xavier Aptitude Test for XLRI and other business schools',
    category: 'management',
    categoryLabel: 'MBA',
    color: 'verbal',
    conductingBody: 'XLRI Jamshedpur',
    officialUrl: 'https://xatonline.in',
    checked: DAY,
    source: { name: 'XAT 2027 official website', url: 'https://xatonline.in' },
    duration: '180 min: Part 1 is 170, Part 2 is 10',
    questionsMarks: '95 questions, 95 marks',
    negativeMarking: '−0.25 wrong, −0.10 a blank after 12',
    avgTime: 'About 2 min 15 sec in Part 1',
    seoTitle: 'XAT exam pattern 2027: 12 free skips, marks and time',
    description: 'XAT 2027 pattern: 75 questions in Part 1 and 20 in GK, −0.25 for a wrong answer, and a penalty for blanks that now starts after 12 and not after 8.',
    keywords: 'XAT exam pattern 2027, XAT unattempted penalty 12 questions, XAT decision making, XAT negative marking, XLRI entrance',
    quickAnswer: 'XAT 2027, on 3 January 2027, has 95 questions in 180 minutes. Part 1 gives 170 minutes for verbal (26), decision making (21) and quant with data interpretation (28). Part 2 gives 10 minutes for 20 GK questions. In Part 1 a wrong answer costs 0.25, and each blank after the first 12 costs 0.10. Until last year the limit was 8 blanks.',
    sections: [
      { name: 'Part 1: Verbal and Logical Ability', questions: '26', marks: '26', time: 'Shared 170 min' },
      { name: 'Part 1: Decision Making', questions: '21', marks: '21', time: 'Shared 170 min' },
      { name: 'Part 1: Quantitative Ability and Data Interpretation', questions: '28', marks: '28', time: 'Shared 170 min' },
      { name: 'Part 2: General Knowledge', questions: '20', marks: '20', time: '10 min' }
    ],
    stages: 'XAT, then a shortlist by each institute, then a group discussion or written test and a personal interview.',
    highWeightage: [
      'Decision making: short business or ethics cases where you weigh fairness, rules and results. CAT does not have this section.',
      'Verbal: dense reading passages, poems, critical reasoning and sentence order.',
      'Quant and data interpretation: arithmetic, algebra, geometry and charts.',
      'GK: about 8 questions from general facts and 12 from recent events.'
    ],
    strategy: 'Part 1 has no clock for each section, so set your own, for example 55 minutes for verbal, 45 for decision making and 70 for quant. You may leave 12 of the 75 questions blank for free. If you would leave 20 blank, the last 8 cost 0.80 in all. XAT gives five options, so a pure guess neither gains nor loses on average. Past the 12 blanks, a guess is better than a blank. Solve past decision making papers and compare your reasons with the answers.',
    faqs: [
      { q: 'Does GK count in the XAT percentile?', a: 'No, and it has no negative marking. XLRI can still use the GK score later in selection.' },
      { q: 'How many questions can I leave blank in XAT 2027?', a: 'Twelve in Part 1 without a penalty. After that each blank costs 0.10. One older part of the XAT website still says 8, so read the rules on your test screen too.' }
    ]
  },
  {
    slug: 'nmat',
    name: 'NMAT',
    fullName: 'NMAT by GMAC for NMIMS and other business schools',
    category: 'management',
    categoryLabel: 'MBA',
    color: 'verbal',
    conductingBody: 'GMAC (Graduate Management Admission Council)',
    officialUrl: 'https://www.mba.com/exams/nmat',
    checked: DAY,
    source: { name: 'MBAUniverse: NMAT 2026 pattern', url: 'https://www.mbauniverse.com/nmat/pattern' },
    duration: '120 min, with a clock for each section',
    questionsMarks: '108 questions, score from 36 to 360',
    negativeMarking: 'None',
    avgTime: '47 to 87 sec, by section',
    seoTitle: 'NMAT exam pattern: sections, timing and adaptive scoring',
    description: 'NMAT by GMAC has 108 questions in 120 minutes: language 28, quant 52 and logic 40 minutes. How the adaptive test works, the score range and attempts.',
    keywords: 'NMAT exam pattern 2026, NMAT adaptive scoring, NMAT negative marking, NMAT section order, NMAT attempts',
    quickAnswer: 'NMAT has 108 questions in 120 minutes, 36 in each section: language skills (28 minutes), quantitative skills (52) and logical reasoning (40). You choose the order of the sections. The test is adaptive, so the next question depends on your last answers and you cannot go back. Scores run from 36 to 360 and there is no negative marking.',
    sections: [
      { name: 'Language Skills', questions: '36', marks: 'Score 12 to 120', time: '28 min' },
      { name: 'Quantitative Skills', questions: '36', marks: 'Score 12 to 120', time: '52 min' },
      { name: 'Logical Reasoning', questions: '36', marks: 'Score 12 to 120', time: '40 min' }
    ],
    stages: 'NMAT (up to three attempts in one cycle), then a shortlist by each institute and its own interview round.',
    highWeightage: [
      'Language: short reading, analogies, error spotting, prepositions and sentence order, at 47 seconds a question.',
      'Quant: arithmetic, number properties, probability, geometry and data interpretation.',
      'Logic: statements and conclusions, arrangements, coding, series and input-output.'
    ],
    strategy: 'You must answer a question to see the next one, and you cannot mark it for later. If a question has taken twice its share of time, choose the best option and move on. Answer all 36 in every section, because there is no penalty. Language is the tightest section, so many people begin with the section they are strongest in to settle down. Try each order once in practice before the test day.',
    faqs: [
      { q: 'Can I go back to an earlier question in NMAT?', a: 'No. The test picks each question from your earlier answers, so there is no review button.' },
      { q: 'How many times can I take NMAT in a year?', a: 'Up to three times in one cycle: the first test and two retakes.' }
    ]
  },
  {
    slug: 'snap',
    name: 'SNAP',
    fullName: 'Symbiosis National Aptitude Test',
    category: 'management',
    categoryLabel: 'MBA',
    color: 'verbal',
    conductingBody: 'Symbiosis International (Deemed University)',
    officialUrl: 'https://www.snaptest.org',
    checked: DAY,
    source: { name: 'SNAP official syllabus page', url: 'https://www.snaptest.org/snap-exam-syllabus' },
    duration: '60 min, one shared clock',
    questionsMarks: '60 questions, 60 marks',
    negativeMarking: '+1, −0.25 for a wrong answer',
    avgTime: '60 sec a question',
    seoTitle: 'SNAP exam pattern 2026: new ethics section and marks',
    description: 'SNAP 2026 has a new pattern: English 10, analytical and logical 20, quant 20 and a new ethics section of 10. 60 questions, 60 minutes, −0.25 if wrong.',
    keywords: 'SNAP exam pattern 2026, SNAP syllabus, SNAP negative marking, SNAP ethics section, SNAP attempts',
    quickAnswer: 'SNAP has 60 questions for 60 marks in 60 minutes. The 2026 pattern has four sections: general English (10), analytical and logical reasoning (20), quantitative, data interpretation and data sufficiency (20), and a new one on ethics, morality and values (10). A wrong answer costs 0.25. There is no clock for each section.',
    sections: [
      { name: 'General English', questions: '10', marks: '10', time: 'Shared 60 min' },
      { name: 'Analytical and Logical Reasoning', questions: '20', marks: '20', time: 'Shared 60 min' },
      { name: 'Quantitative, Data Interpretation and Data Sufficiency', questions: '20', marks: '20', time: 'Shared 60 min' },
      { name: 'Ethics, Morality and Values', questions: '10', marks: '10', time: 'Shared 60 min' }
    ],
    stages: 'SNAP (up to three attempts, the best score counts), then a group exercise and personal interview at each Symbiosis institute.',
    highWeightage: [
      'Reasoning: series, coding, clocks and calendars, blood relations, syllogism and arrangements.',
      'Quant: percentages, ratio, speed, work, counting, probability, and data sufficiency.',
      'English: grammar, vocabulary, idioms and sentence correction.',
      'Ethics, morality and values: new in 2026, so few practice papers exist. Read the official syllabus page for it.'
    ],
    strategy: 'You have one minute a question and no section clock, so the order is your choice. Start with the 20 quick ones, English and ethics, and try to finish them in 14 or 15 minutes. That leaves 45 minutes for 40 reasoning and quant questions. Skip any sum that needs more than 90 seconds. Older books and mocks use the 15-25-20 split, which is out of date.',
    faqs: [
      { q: 'What changed in SNAP 2026?', a: 'English has 10 questions and reasoning has 20, and there is a new 10-question section on ethics, morality and values.' },
      { q: 'Can I take SNAP more than once?', a: 'Yes, up to three times in a cycle. Your best score is used and the scores are not normalised.' }
    ]
  },
  {
    slug: 'infosys-sp',
    name: 'Infosys SE and SP',
    fullName: 'Infosys Systems Engineer, and Specialist Programmer or Digital Specialist Engineer',
    category: 'placement',
    categoryLabel: 'Placements',
    color: 'subjects',
    conductingBody: 'Infosys',
    officialUrl: 'https://www.infosys.com/careers.html',
    checked: DAY,
    source: { name: 'PrepInsta: Infosys syllabus and test pattern', url: 'https://prepinsta.com/infosys-syllabus' },
    duration: 'Systems Engineer: 100 min. Specialist: 180 min',
    questionsMarks: 'SE: 54 questions. SP: 3 coding problems',
    negativeMarking: 'None reported',
    avgTime: '1 to 3.5 min, by section (SE)',
    seoTitle: 'Infosys exam pattern: Systems Engineer and SP tests',
    description: 'Infosys has two tests. Systems Engineer: 54 aptitude questions in 100 minutes. Specialist Programmer: 3 coding problems in 3 hours. Both explained.',
    keywords: 'Infosys exam pattern 2026, Infosys Systems Engineer test pattern, Infosys specialist programmer exam, Infosys DSE, Infosys pseudocode',
    quickAnswer: 'Infosys uses two different tests. The Systems Engineer test is aptitude: 54 multiple-choice questions in 100 minutes across logic, maths, verbal, pseudocode and puzzles. The Specialist Programmer and Digital Specialist Engineer test is coding: 3 problems in 180 minutes and no aptitude. These are reported patterns, because Infosys does not publish its own.',
    sections: [
      { name: 'Systems Engineer: Logical Reasoning', questions: '15', marks: 'Not published', time: '25 min' },
      { name: 'Systems Engineer: Mathematical Ability', questions: '10', marks: 'Not published', time: '35 min' },
      { name: 'Systems Engineer: Verbal Ability', questions: '20', marks: 'Not published', time: '20 min' },
      { name: 'Systems Engineer: Pseudocode', questions: '5', marks: 'Not published', time: '10 min' },
      { name: 'Systems Engineer: Puzzle Solving', questions: '4', marks: 'Not published', time: '10 min' },
      { name: 'Specialist Programmer and DSE: Coding', questions: '3 problems', marks: 'Test cases', time: '180 min' }
    ],
    stages: 'Systems Engineer: aptitude test, then an interview. Specialist Programmer and DSE: coding test, then a technical interview on your code and core subjects.',
    highWeightage: [
      'Systems Engineer, logic and puzzles: arrangements, syllogism, data sufficiency, series and short number puzzles.',
      'Systems Engineer, maths: number system, counting, probability, ratio, speed and work, with 3.5 minutes a question.',
      'Systems Engineer, pseudocode: loops, conditions, recursion and arrays. Trace the values by hand.',
      'Specialist Programmer: arrays, strings, greedy methods, trees, graphs and dynamic programming.'
    ],
    strategy: 'Find out first which role your college drive is for, because the preparation is different. For Systems Engineer, practise one section at a time: the sections are timed separately and you cannot go back. No penalty is reported, so fill every answer. Some candidates also report 5 grammar questions and a 10-minute essay. For Specialist Programmer, start with the easiest of the three problems and get all its test cases, then collect partial marks on the others. DailyReasoning has the Systems Engineer test as a full paper. It has no coding practice.',
    faqs: [
      { q: 'Does the Infosys Specialist Programmer test have aptitude questions?', a: 'No. It is reported as three coding problems in three hours. Aptitude is in the Systems Engineer test.' },
      { q: 'Why do websites give different Infosys patterns?', a: 'Some mix the two tests, and the count can change between drives. Your college invitation is the final word.' }
    ]
  },
  {
    slug: 'nda',
    name: 'NDA',
    fullName: 'National Defence Academy and Naval Academy Examination (UPSC)',
    category: 'defence',
    categoryLabel: 'Defence',
    color: 'puzzles',
    conductingBody: 'Union Public Service Commission (UPSC)',
    officialUrl: 'https://upsc.gov.in',
    checked: DAY,
    source: { name: 'UPSC NDA and NA (II) 2026 notice, copy on AglaSem', url: 'https://docs.aglasem.com/view/d7ccdd34-8cd3-11f1-a574-0aa932765c8b' },
    duration: '5 hours: two papers of 2½ hours',
    questionsMarks: '900 marks written, 900 marks SSB',
    negativeMarking: 'One third of the marks of the question',
    avgTime: '75 sec (maths), 60 sec (GAT)',
    seoTitle: 'NDA exam pattern: maths, GAT, SSB, negative marking',
    description: 'NDA written exam pattern: mathematics 300 marks and General Ability Test 600 marks, 2½ hours each, one-third negative marking and a 900-mark SSB interview.',
    keywords: 'NDA exam pattern 2026, NDA syllabus maths GAT, NDA negative marking, NDA SSB marks, UPSC NDA written exam',
    quickAnswer: 'The NDA written exam has two papers of 2½ hours each: mathematics for 300 marks and the General Ability Test (GAT) for 600 marks. Inside GAT, English gives 200 marks and general knowledge gives 400. A wrong answer costs one third of its marks. Those who pass go to the SSB interview, which is worth another 900 marks.',
    sections: [
      { name: 'Paper I: Mathematics', questions: '120 in recent papers', marks: '300', time: '150 min' },
      { name: 'Paper II: GAT, English', questions: '50 in recent papers', marks: '200', time: 'Shared 150 min' },
      { name: 'Paper II: GAT, General Knowledge', questions: '100 in recent papers', marks: '400', time: 'Shared 150 min' }
    ],
    stages: 'Written exam (900 marks), then the SSB intelligence and personality test (900 marks), then a medical test. UPSC holds the exam twice a year.',
    highWeightage: [
      'Mathematics: algebra, trigonometry, matrices and determinants, calculus, vectors, statistics and probability.',
      'GAT English: grammar, vocabulary, comprehension and sentence order.',
      'GAT general knowledge: physics, chemistry, general science, history, geography and current events.'
    ],
    strategy: 'GAT carries twice the marks of maths, and many students spend nearly all their time on maths. Give English a fixed half hour every day: 200 marks come from it. In maths a wrong answer costs 0.83, and in GAT it costs 1.33, so mark only what you can support. UPSC can set a minimum for each paper, so do not leave either one weak.',
    faqs: [
      { q: 'How much does one wrong answer cost in NDA?', a: 'With 120 questions for 300 marks, a maths question is worth 2.5 and a wrong one costs 0.83. In GAT a question is worth 4 and a wrong one costs 1.33.' },
      { q: 'Is there a fixed minimum mark in each NDA paper?', a: 'The notice gives no number. It says UPSC can decide the minimum marks for any paper.' }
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
    checked: DAY,
    source: { name: 'UPSC CDS (II) 2026 notice, copy on AglaSem', url: 'https://docs.aglasem.com/view/c3e4c84a-8cd3-11f1-b750-0aa932765c8b' },
    duration: '2 hours for each paper',
    questionsMarks: '300 marks (IMA, INA, AFA), 200 (OTA)',
    negativeMarking: 'One third of the marks of the question',
    avgTime: '60 sec (English, GK), 72 sec (maths)',
    seoTitle: 'CDS exam pattern: IMA, INA, AFA and OTA papers, marks',
    description: 'CDS pattern for IMA, INA, AFA and OTA: English, general knowledge and elementary maths, 100 marks and 2 hours each, penalty and the SSB interview marks.',
    keywords: 'CDS exam pattern 2026, CDS OTA vs IMA papers, CDS elementary mathematics, CDS negative marking, CDS SSB marks',
    quickAnswer: 'CDS has three written papers of 2 hours and 100 marks each: English, general knowledge and elementary mathematics. Candidates for the Military, Naval and Air Force academies write all three. Candidates for the Officers’ Training Academy (OTA) write only English and general knowledge. A wrong answer costs one third of its marks.',
    sections: [
      { name: 'English', questions: '120 in recent papers', marks: '100', time: '120 min' },
      { name: 'General Knowledge', questions: '120 in recent papers', marks: '100', time: '120 min' },
      { name: 'Elementary Mathematics (not for OTA)', questions: '100 in recent papers', marks: '100', time: '120 min' }
    ],
    stages: 'Written exam, then the SSB interview (300 marks for IMA, INA and AFA, 200 marks for OTA), then a medical test.',
    highWeightage: [
      'Mathematics: arithmetic, algebra, trigonometry, geometry, mensuration and statistics, at Class 10 level.',
      'English: error spotting, order of words and sentences, comprehension, idioms and synonyms.',
      'General knowledge: science, polity, history, geography, defence and current events.'
    ],
    strategy: 'English and maths are the papers you can prepare most surely, because the topics repeat. General knowledge is wide, so read the NCERT books for science, history and geography first and add the news daily. UPSC can set a minimum mark in each paper, so no paper can be ignored. If maths is your weak point, OTA is a real option, because it has no maths paper.',
    faqs: [
      { q: 'Do OTA candidates write the maths paper in CDS?', a: 'No. They write English and general knowledge, 200 marks in all.' },
      { q: 'What does a wrong answer cost in the CDS maths paper?', a: 'In recent papers there were 100 questions for 100 marks, so a wrong answer costs 0.33 of a mark.' }
    ]
  }
];
