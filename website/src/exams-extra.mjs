// Exam guides, part 3. Every pattern was checked against the page named in `source` on the day in `checked`.
// A guide with no `checked` could not be checked well enough. Plain text only: the template escapes every field.
const DAY = '2027-01-02';

export const EXAMS_EXTRA = [
  {
    slug: 'ssc-gd',
    name: 'SSC GD',
    fullName: 'SSC Constable (GD) in the CAPFs and SSF, and Rifleman (GD) in Assam Rifles',
    category: 'defence',
    categoryLabel: 'Defence',
    color: 'puzzles',
    conductingBody: 'Staff Selection Commission (SSC)',
    officialUrl: 'https://ssc.gov.in',
    checked: DAY,
    source: { name: 'SSC GD Constable 2026 notice (PDF)', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_CTGD_2026.pdf' },
    duration: '60 min, one shared clock',
    questionsMarks: '80 questions, 160 marks',
    negativeMarking: '+2, −0.25 for a wrong answer',
    avgTime: '45 sec a question',
    seoTitle: 'SSC GD exam pattern: marks, −0.25 penalty and PET',
    description: 'SSC GD Constable 2026 pattern: 80 questions for 160 marks in 60 minutes, −0.25 for a wrong answer, four equal sections, and the physical tests after it.',
    keywords: 'SSC GD exam pattern 2026, SSC GD negative marking 0.25, SSC GD syllabus, SSC GD constable PET PST',
    quickAnswer: 'The SSC GD Constable computer test has 80 questions for 160 marks in 60 minutes: reasoning, general knowledge, elementary mathematics, and English or Hindi, 20 questions each. A right answer gives 2 marks and a wrong one costs only 0.25. One clock covers all four sections. Physical and medical tests follow.',
    sections: [
      { name: 'General Intelligence and Reasoning', questions: '20', marks: '40', time: 'Shared 60 min' },
      { name: 'General Knowledge and General Awareness', questions: '20', marks: '40', time: 'Shared 60 min' },
      { name: 'Elementary Mathematics', questions: '20', marks: '40', time: 'Shared 60 min' },
      { name: 'English or Hindi', questions: '20', marks: '40', time: 'Shared 60 min' }
    ],
    stages: 'Computer test (merit), then a physical efficiency test (PET), a physical standard test (PST), a medical test and document check.',
    highWeightage: [
      'Mathematics: number system, percentages, ratio, averages, profit and loss, interest, speed, work and mensuration.',
      'Reasoning: analogy, series, coding, number patterns, figures and Venn diagrams.',
      'English or Hindi: basic grammar, vocabulary, fill in the blanks and short reading.',
      'General knowledge: India and its neighbours, history, geography, polity, science and sports.'
    ],
    strategy: 'A wrong answer costs one eighth of what a right one gives. Even a blind guess between four options gains about 0.31 marks on average, so leave no question blank. You have 45 seconds each: finish general knowledge and language in 20 minutes, and keep 40 for maths and reasoning. Start running at the same time as the books, since the physical test comes soon after the result. DailyReasoning has a full GD paper, with English as the language section.',
    faqs: [
      { q: 'Can I choose Hindi in place of English in SSC GD?', a: 'Yes. The language section is English or Hindi, and you choose one.' },
      { q: 'Should I guess in SSC GD?', a: 'Yes, once you have solved what you know. With +2 and −0.25, guessing gains marks on average.' }
    ]
  },
  {
    slug: 'rrb-alp',
    name: 'RRB ALP',
    fullName: 'Railway Recruitment Boards: Assistant Loco Pilot',
    category: 'railways',
    categoryLabel: 'Railways',
    color: 'subjects',
    conductingBody: 'Railway Recruitment Boards (RRBs)',
    officialUrl: 'https://www.rrbapply.gov.in',
    checked: DAY,
    source: { name: 'Oliveboard: RRB ALP exam pattern', url: 'https://www.oliveboard.in/rrb-alp-exam-pattern/' },
    duration: '60 min (CBT 1), 150 min (CBT 2)',
    questionsMarks: '75 questions, 75 marks (CBT 1)',
    negativeMarking: '+1, −⅓ for a wrong answer. CBAT: none',
    avgTime: '48 sec a question (CBT 1)',
    seoTitle: 'RRB ALP exam pattern: CBT 1, CBT 2, CBAT and merit',
    description: 'RRB ALP 2026 pattern: CBT 1 has no general awareness now, CBT 2 has two parts, and the final merit is half CBT 2 Part A and half CBAT. Marks and timing.',
    keywords: 'RRB ALP exam pattern 2026, RRB ALP CBT 1 syllabus, RRB ALP CBT 2 Part A Part B, RRB ALP CBAT, ALP merit list',
    quickAnswer: 'RRB ALP has three computer stages. CBT 1 is a screening test: 75 questions in 60 minutes from maths, mental ability and general science, with no general awareness since 2026. CBT 2 has Part A (100 questions, 90 minutes) and Part B on your trade (75 questions, 60 minutes). Then comes CBAT, an aptitude test. A wrong answer in CBT costs one third of a mark.',
    sections: [
      { name: 'CBT 1: Mathematics, Mental Ability, General Science', questions: '75', marks: '75', time: '60 min' },
      { name: 'CBT 2 Part A: Maths, Reasoning, Basic Science and Engineering', questions: '100', marks: '100', time: '90 min' },
      { name: 'CBT 2 Part B: your trade (must pass, 35%)', questions: '75', marks: '75', time: '60 min' }
    ],
    stages: 'CBT 1 (screening), CBT 2, the Computer Based Aptitude Test (CBAT), then document check and medical test. The final merit is 50% CBT 2 Part A and 50% CBAT.',
    highWeightage: [
      'Mental ability: analogy, series, coding, syllogism, Venn diagrams, directions and statement questions.',
      'Mathematics: number system, BODMAS, LCM and HCF, ratio, percentages, mensuration, speed, work.',
      'Basic science and engineering (CBT 2): units, mass and weight, work, power and energy, heat, levers, simple machines, drawing.'
    ],
    strategy: 'The CBT 1 notice does not give a split between subjects. In November 2026 papers, candidates reported about 30 maths, 39 mental ability and 6 science questions, so reasoning and maths come first. CBAT counts for half the final merit, and you need a score of at least 42 in each of its tests. Practise its memory, direction and speed tasks early. Do not ignore your trade: Part B removes you if you get less than 35%. DailyReasoning has a full CBT 1 paper.',
    faqs: [
      { q: 'How is the RRB ALP merit list made?', a: 'Half comes from CBT 2 Part A and half from CBAT, for candidates who pass Part B. CBT 1 marks are not added.' },
      { q: 'Is there negative marking in CBAT?', a: 'No. CBAT has no negative marking, but you must reach the minimum score in every test in it.' }
    ]
  },
  {
    slug: 'lic-aao',
    name: 'LIC AAO',
    fullName: 'LIC Assistant Administrative Officer (Generalist)',
    category: 'banking',
    categoryLabel: 'Insurance and banking',
    color: 'logic',
    conductingBody: 'Life Insurance Corporation of India (LIC)',
    officialUrl: 'https://licindia.in',
    checked: DAY,
    source: { name: 'LIC AAO Generalist 2025 notification (PDF)', url: 'https://licindia.in/documents/d/guest/aao-generalist-notification-2025-final' },
    duration: '60 min in Prelims, 20 min a section',
    questionsMarks: '100 questions, 70 marks count for rank',
    negativeMarking: 'None for Generalist posts',
    avgTime: '34 to 40 sec a question',
    seoTitle: 'LIC AAO exam pattern: Prelims, Mains and interview',
    description: 'LIC AAO Generalist pattern: 100 questions in Prelims with no negative marking, English only to pass, a 300-mark Mains and a 60-mark interview explained.',
    keywords: 'LIC AAO exam pattern, LIC AAO negative marking, LIC AAO mains pattern, LIC AAO English qualifying, LIC AAO 2025 notification',
    quickAnswer: 'LIC AAO (Generalist) Prelims has 100 questions in 60 minutes: reasoning (35), quantitative aptitude (35) and English (30), 20 minutes each. English only has to be passed, so the rank is out of 70. The 2025 notification gives no negative marking in Prelims or Mains. Mains has 300 marks and the interview has 60.',
    sections: [
      { name: 'Prelims: Reasoning Ability', questions: '35', marks: '35', time: '20 min' },
      { name: 'Prelims: Quantitative Aptitude', questions: '35', marks: '35', time: '20 min' },
      { name: 'Prelims: English Language (must pass)', questions: '30', marks: '30, not ranked', time: '20 min' },
      { name: 'Mains: Reasoning Ability', questions: '30', marks: '90', time: '40 min' },
      { name: 'Mains: General Knowledge and Current Affairs', questions: '30', marks: '60', time: '20 min' },
      { name: 'Mains: Data Analysis and Interpretation', questions: '30', marks: '90', time: '40 min' },
      { name: 'Mains: Insurance and Financial Market Awareness', questions: '30', marks: '60', time: '20 min' },
      { name: 'Mains: Descriptive English (must pass)', questions: '2', marks: '25, not ranked', time: '30 min' }
    ],
    stages: 'Prelims (screening), then Mains (300 marks), an interview (60 marks) and a medical test. The merit list is out of 360.',
    highWeightage: [
      'Prelims: puzzles, seating, syllogism, inequality, data interpretation, simplification and arithmetic.',
      'Mains: data analysis and reasoning, which give 180 of the 300 marks.',
      'Mains awareness: insurance terms, IRDAI, financial markets and the news.'
    ],
    strategy: 'With no negative marking, answer all 35 questions before each 20-minute clock ends. You still need the minimum in every section: in the 2025 notification it was 18 of 35 in reasoning and in maths, and 10 of 30 in English, with a lower mark for SC, ST and PwBD candidates. Insurance awareness gives 60 marks in Mains and is short enough to finish in a few weeks, so start it early.',
    faqs: [
      { q: 'Why is the LIC AAO Prelims rank out of 70?', a: 'English has 30 marks but only has to be passed. The shortlist is made from reasoning (35) and quantitative aptitude (35).' },
      { q: 'Is there negative marking for LIC specialist posts?', a: 'Yes. The notice for specialist posts in the same year had a penalty of a quarter of the marks. Read the notice for your own post.' }
    ]
  },
  {
    slug: 'clat',
    name: 'CLAT UG',
    fullName: 'Common Law Admission Test for the five-year law course at National Law Universities',
    category: 'university',
    categoryLabel: 'Law and university',
    color: 'verbal',
    conductingBody: 'Consortium of National Law Universities',
    officialUrl: 'https://consortiumofnlus.ac.in',
    checked: DAY,
    source: { name: 'Consortium of NLUs: CLAT 2027 UG question format', url: 'https://consortiumofnlus.ac.in/clat-2027/ug-question-format.html' },
    duration: '120 min, pen and paper',
    questionsMarks: '120 questions, 120 marks',
    negativeMarking: '+1, −0.25 for a wrong answer',
    avgTime: '60 sec a question, with reading',
    seoTitle: 'CLAT UG exam pattern: 120 questions, 5 subjects, marks',
    description: 'CLAT 2027 UG pattern from the Consortium: 120 questions in 2 hours, −0.25 for a wrong answer, and the range of questions in each of the five subjects.',
    keywords: 'CLAT UG exam pattern 2027, CLAT syllabus 120 questions, CLAT negative marking, CLAT legal reasoning, CLAT quantitative techniques',
    quickAnswer: 'CLAT UG is a 2-hour pen-and-paper test with 120 questions for 120 marks. A wrong answer costs 0.25. The questions come from passages in five subjects: English, current affairs with general knowledge, legal reasoning, logical reasoning and quantitative techniques. The Consortium gives a range for each subject and not a fixed number.',
    sections: [
      { name: 'English Language', questions: '22 to 26', marks: '22 to 26', time: 'Shared 120 min' },
      { name: 'Current Affairs and General Knowledge', questions: '28 to 32', marks: '28 to 32', time: 'Shared 120 min' },
      { name: 'Legal Reasoning', questions: '28 to 32', marks: '28 to 32', time: 'Shared 120 min' },
      { name: 'Logical Reasoning', questions: '22 to 26', marks: '22 to 26', time: 'Shared 120 min' },
      { name: 'Quantitative Techniques', questions: '10 to 14', marks: '10 to 14', time: 'Shared 120 min' }
    ],
    stages: 'One written test, then central counselling for seats in the National Law Universities.',
    highWeightage: [
      'Legal reasoning: apply the rule given in the passage to new facts. You do not need to know the law beforehand.',
      'Current affairs: news of the last year, with the background of each event.',
      'English and logic: main idea, inference, assumptions, and what makes an argument stronger or weaker.',
      'Quantitative techniques: percentages, ratio, averages and data from a short text or table, at Class 10 level.'
    ],
    strategy: 'Every question needs reading, so read a long newspaper article each day and write its main point in one line. In legal reasoning, use only the rule in the passage, even if you think the real law is different. The 10 to 14 maths questions use Class 10 ideas, and many students leave them: with a little practice they are safe marks. Keep them for a fixed 15-minute slot, so that they do not get squeezed out at the end.',
    faqs: [
      { q: 'Is CLAT online or offline?', a: 'Offline. You mark the answers with a pen on an OMR sheet. CLAT 2027 was held on 6 December 2026.' },
      { q: 'Do I have to learn laws for CLAT UG?', a: 'No. The rule you need is given in the passage. The test checks how you apply it.' }
    ]
  },
  {
    slug: 'ipmat',
    name: 'IPMAT Indore',
    fullName: 'IIM Indore: aptitude test for the five-year Integrated Programme in Management',
    category: 'management',
    categoryLabel: 'MBA after Class 12',
    color: 'verbal',
    conductingBody: 'IIM Indore',
    officialUrl: 'https://www.iimidr.ac.in',
    checked: DAY,
    source: { name: 'IIM Indore: IPM 2026 to 2031 admission procedure (PDF)', url: 'https://iimidr.ac.in/wp-content/uploads/2026/01/AdmissionProcedure_IPM-2026-31_-Domestic-Applicants.pdf' },
    duration: '120 min, 40 min a section',
    questionsMarks: '90 questions, 360 marks (reported)',
    negativeMarking: '+4, −1 if the question has options. Short answer: none',
    avgTime: '53 to 160 sec, by section',
    seoTitle: 'IPMAT Indore exam pattern: three sections and weights',
    description: 'IPMAT Indore 2026 pattern: short answer, maths with options and verbal, 40 minutes each, +4 and −1. Section weights, interview share and how to prepare.',
    keywords: 'IPMAT Indore exam pattern 2026, IPMAT negative marking short answer, IPMAT syllabus, IIM after Class 12, IPM Indore weightage',
    quickAnswer: 'IPMAT Indore has three sections of 40 minutes each: quantitative ability with short answers, quantitative ability with options, and verbal ability with options. A right answer gives 4 marks. A wrong option costs 1, and a wrong short answer costs nothing. Coaching sites report 15, 30 and 45 questions. The notice itself does not give the counts.',
    sections: [
      { name: 'Quantitative Ability: short answer', questions: '15 (reported)', marks: '60', time: '40 min' },
      { name: 'Quantitative Ability: multiple choice', questions: '30 (reported)', marks: '120', time: '40 min' },
      { name: 'Verbal Ability: multiple choice', questions: '45 (reported)', marks: '180', time: '40 min' }
    ],
    stages: 'The test, then a personal interview. In 2026 the two maths sections had a weight of 25% each and verbal 50%. The final list used 65% for the test and 35% for the interview.',
    highWeightage: [
      'Maths: arithmetic, algebra, logarithms, functions, sequences, matrices, counting, probability and geometry.',
      'Verbal: reading comprehension, grammar, sentence order, paragraph completion and vocabulary.'
    ],
    strategy: 'Type an answer for every short-answer question, because it cannot cost you marks. IIM Indore asks for a minimum score in each of the three sections, so you cannot pass on maths alone. Verbal carries half the weight of the test: read for 30 minutes a day from the start of Class 12. The maths includes some Class 11 and 12 topics, such as logarithms and matrices, so do not stop at Class 10 arithmetic.',
    faqs: [
      { q: 'Is there negative marking in the short-answer section?', a: 'No. Only a wrong multiple-choice answer costs 1 mark.' },
      { q: 'Is this the 2027 pattern?', a: 'It comes from the 2026 admission procedure. Check the new document on iimidr.ac.in when the 2027 form opens.' }
    ]
  },
  {
    slug: 'cuet-pg',
    name: 'CUET PG',
    fullName: 'Common University Entrance Test for postgraduate courses (NTA)',
    category: 'university',
    categoryLabel: 'University, PG',
    color: 'verbal',
    conductingBody: 'National Testing Agency (NTA)',
    officialUrl: 'https://exams.nta.nic.in/cuet-pg/',
    checked: DAY,
    source: { name: 'ExamGuidance: CUET PG 2027 exam pattern', url: 'https://examguidance.in/cuet-pg-exam-pattern/' },
    duration: '90 min, one shared clock',
    questionsMarks: '75 questions, 300 marks',
    negativeMarking: '+4, −1 for a wrong answer',
    avgTime: '72 sec a question',
    seoTitle: 'CUET PG exam pattern 2027: questions, marks and time',
    description: 'CUET PG 2027 pattern: each paper has 75 compulsory questions for 300 marks in 90 minutes, +4 and −1. Subject papers, the management paper and a plan.',
    keywords: 'CUET PG exam pattern 2027, CUET PG 75 questions 90 minutes, CUET PG negative marking, COQP12 management paper',
    quickAnswer: 'Each CUET PG paper has 75 questions for 300 marks in 90 minutes, and all are compulsory. A right answer gives 4 marks and a wrong one costs 1. Most papers test one subject at degree level. The general paper for management courses (COQP12) tests English, maths, data interpretation and reasoning.',
    sections: [
      { name: 'One paper: your subject, or the general management paper', questions: '75', marks: '300', time: '90 min' }
    ],
    stages: 'One computer test. Each university then makes its own merit list and holds its own counselling.',
    highWeightage: [
      'Management paper (COQP12): arithmetic, data interpretation, reasoning puzzles, syllogism, grammar and reading.',
      'Subject papers: the NTA syllabus for that subject, at degree level.'
    ],
    strategy: 'First find the paper code that your course asks for on the university website, because the same course can need a different paper elsewhere. With +4 and −1, a guess between four options gains a quarter of a mark on average, so leave nothing blank at the end. There is no clock for each part. In the management paper, put a limit of two minutes on any one sum.',
    faqs: [
      { q: 'Does CUET PG have a general section in every paper?', a: 'No. Older papers had 25 general questions. Now all 75 questions come from the paper you choose.' },
      { q: 'Is there a passing mark in CUET PG?', a: 'NTA does not set one. Each university decides its own cutoff.' }
    ]
  },
  {
    slug: 'gate-cs-vs-da',
    name: 'GATE CS vs DA',
    fullName: 'GATE Computer Science (CS) and Data Science and AI (DA) compared',
    category: 'engineering',
    categoryLabel: 'Engineering',
    color: 'visual',
    conductingBody: 'IISc and the IITs (IIT Madras for GATE 2027)',
    officialUrl: 'https://gate2027.iitm.ac.in',
    checked: DAY,
    source: { name: 'GATE 2027 information brochure, IIT Madras (PDF)', url: 'https://gate2027.iitm.ac.in/static/doc/IB/GATE2027-IB.pdf' },
    duration: '180 min for each paper',
    questionsMarks: '65 questions, 100 marks in each paper',
    negativeMarking: 'MCQ: −⅓ (1 mark), −⅔ (2 marks). MSQ and NAT: none',
    avgTime: 'About 2 min 45 sec a question',
    seoTitle: 'GATE CS vs DA: marks, syllabus overlap, which to choose',
    description: 'GATE CS and GATE DA compared: marks split, subjects they share, subjects that differ, and how to write both papers in GATE 2027 with one study plan.',
    keywords: 'GATE CS vs DA 2027, GATE CS DA syllabus overlap, GATE data science and AI paper, GATE two paper combination CS DA',
    quickAnswer: 'Both papers have 65 questions for 100 marks in 3 hours, with 15 marks of general aptitude. CS has 13 marks of engineering mathematics and 72 of computer science. DA has 85 marks of its own subject, which includes probability, statistics, linear algebra, machine learning and AI. GATE 2027 allows you to write both.',
    sections: [
      { name: 'Both: General Aptitude', questions: '10', marks: '15', time: 'Shared 180 min' },
      { name: 'CS: Engineering Mathematics', questions: 'Not fixed', marks: '13', time: 'Shared 180 min' },
      { name: 'CS: Computer Science subjects', questions: 'Not fixed', marks: '72', time: 'Shared 180 min' },
      { name: 'DA: all subjects, with the maths', questions: '55', marks: '85', time: 'Shared 180 min' }
    ],
    stages: 'One test for each paper, then M.Tech admission through COAP (IITs) and CCMT (NITs), or a PSU application. Each institute and PSU lists the papers it accepts.',
    highWeightage: [
      'In both: linear algebra, calculus, probability, programming, data structures, algorithms and databases.',
      'Only in CS: operating systems, computer networks, theory of computation, compilers, computer organisation and digital logic.',
      'Only in DA: statistics in depth, optimisation, machine learning, artificial intelligence and data warehousing.'
    ],
    strategy: 'If you studied computer science and want the widest choice, take CS first. If you are stronger in maths and statistics than in computer systems, look at DA. To write both, finish the shared subjects and aptitude first, then add machine learning and statistics for DA. Before you decide, open the admission page of two institutes you want and check that they accept your paper for your course.',
    faqs: [
      { q: 'Can I write both GATE CS and GATE DA in one year?', a: 'Yes. CS and DA are on the list of allowed pairs in the GATE 2027 brochure. The brochure calls that list tentative, so check it again before you pay.' },
      { q: 'Is General Aptitude different in the two papers?', a: 'No. It is 10 questions for 15 marks in both.' }
    ]
  },
  {
    slug: 'state-pcs-overview',
    name: 'State PCS',
    fullName: 'State Public Service Commission exams: UPPSC, BPSC, MPPSC and RPSC RAS',
    category: 'government',
    categoryLabel: 'Government',
    color: 'puzzles',
    conductingBody: 'The public service commission of each state',
    officialUrl: 'https://uppsc.up.nic.in',
    source: { name: 'PW: UPPSC PCS syllabus and pattern', url: 'https://www.pw.live/state-psc/exams/uppsc-syllabus' },
    duration: '2 to 3 hours a paper, by state',
    questionsMarks: 'Differs by state',
    negativeMarking: 'Mostly one third, check your notice',
    avgTime: '48 to 72 sec a question',
    seoTitle: 'State PCS exam pattern: UPPSC, BPSC, MPPSC and RAS',
    description: 'How the prelims differ in UPPSC, BPSC, MPPSC and RPSC RAS: number of papers, questions, marks, negative marking, and which states have a CSAT paper.',
    keywords: 'State PCS exam pattern, UPPSC vs BPSC vs MPPSC pattern, state PSC CSAT, RPSC RAS prelims pattern, UPSC and state PCS together',
    quickAnswer: 'State PCS exams have three stages like UPSC: prelims, mains and interview. The prelims are different in each state. UPPSC and MPPSC have a second paper on aptitude that you only need to pass. BPSC and RPSC RAS have one general studies paper and no CSAT. Always use the pattern in the latest notice of your own state.',
    sections: [
      { name: 'UPPSC Paper I: General Studies', questions: '150', marks: '200', time: '120 min' },
      { name: 'UPPSC Paper II: CSAT (must pass)', questions: '100', marks: '200', time: '120 min' },
      { name: 'BPSC: General Studies, one paper', questions: '150', marks: '150', time: '120 min' },
      { name: 'MPPSC Paper I: General Studies', questions: '100', marks: '300', time: '120 min' },
      { name: 'MPPSC Paper II: General Aptitude (must pass)', questions: '100', marks: '300', time: '120 min' },
      { name: 'RPSC RAS: General Knowledge and Science, one paper', questions: '150', marks: '200', time: '180 min' }
    ],
    stages: 'Prelims (screening), then written mains, then an interview. The mains papers differ a lot between states.',
    highWeightage: [
      'Common with UPSC: polity, modern history, geography, economy, environment and science.',
      'Only for your state: its history, geography, culture, budget and government schemes.',
      'Aptitude paper, where there is one: comprehension, reasoning, and arithmetic up to Class 10.'
    ],
    strategy: 'Download the last notice and the last prelims paper of your state before you buy any book. Count how many questions were about the state itself, and plan your time from that count. If you also prepare for UPSC, study the common subjects once and keep a separate notebook for the state. Rules on negative marking change: MPPSC added it for the first time in its 2026 prelims.',
    faqs: [
      { q: 'Do all state PCS exams have a CSAT paper?', a: 'No. UPPSC and MPPSC have an aptitude paper that you must pass. BPSC and RPSC RAS have only one prelims paper.' },
      { q: 'Can I apply for the PCS of another state?', a: 'Often yes, in the general category. Reservation is usually for residents of the state, and some states test the local language. Read the eligibility part of the notice.' }
    ]
  }
];
