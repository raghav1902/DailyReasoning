// Side-by-side comparison pages. Exam facts match the guides in exams-*.mjs (checked 2 January 2027).
// headers, rows, quickAnswer and faqs are plain text. `verdict` items may hold HTML.
export const COMPARISONS = [
  {
    slug: 'ssc-cgl-vs-ssc-chsl',
    title: 'SSC CGL vs SSC CHSL: eligibility, pattern and posts',
    shortTitle: 'SSC CGL vs SSC CHSL',
    color: 'quant',
    seoTitle: 'SSC CGL vs SSC CHSL: eligibility, pattern and posts',
    description: 'SSC CGL needs a degree and SSC CHSL needs Class 12. Tier 1 is almost the same in both. See how Tier 2, the typing test and the posts are different.',
    keywords: 'SSC CGL vs SSC CHSL, difference between CGL and CHSL, SSC CHSL or CGL after graduation, prepare SSC CGL and CHSL together',
    quickAnswer: 'SSC CGL is for graduates and leads to posts such as Assistant Section Officer, Inspector and Auditor. SSC CHSL is for people who have passed Class 12 and leads to clerk and data entry posts. Tier 1 has the same size in both: 100 questions, 200 marks, 60 minutes, 15 minutes a section, and −0.50 for a wrong answer.',
    headers: ['What to compare', 'SSC CGL', 'SSC CHSL'],
    rows: [
      ['Minimum education', 'Bachelor’s degree', 'Class 12'],
      ['Tier 1', '100 questions, 200 marks, 60 min', '100 questions, 200 marks, 60 min'],
      ['Clock in Tier 1', '15 min for each section', '15 min for each section'],
      ['Marking in Tier 1', '+2, −0.50', '+2, −0.50'],
      ['Tier 2 maths and reasoning', '60 questions, 180 marks, 60 min', '60 questions, 180 marks, 60 min'],
      ['Tier 2 English and general awareness', '45 + 25 questions, 210 marks', '40 + 20 questions, 180 marks'],
      ['Tier 2 computer test (must pass)', '20 questions, 15 min', '15 questions, 15 min'],
      ['Typing', 'Data entry speed test, 15 min', 'Typing test 10 min, or skill test 15 min'],
      ['Common posts', 'Assistant Section Officer, Inspector, Auditor, Accountant, Tax Assistant', 'Lower Division Clerk, Junior Secretariat Assistant, Data Entry Operator']
    ],
    verdict: [
      '<strong>If you are a graduate, prepare for both.</strong> The subjects are the same, so one plan works. CGL maths goes deeper in geometry, algebra and trigonometry, so study at CGL level.',
      '<strong>If you have passed Class 12, start with CHSL.</strong> You can write it now, and the preparation stays useful when you finish your degree and apply for CGL.',
      '<strong>Practise typing for either one.</strong> The typing test gives no marks, but failing it ends your chance for the post.'
    ],
    links: [['SSC CGL guide', '../exams/ssc-cgl.html'], ['SSC CHSL guide', '../exams/ssc-chsl.html'], ['Negative marking calculator', '../tools/negative-marking-calculator.html']],
    faqs: [
      { q: 'Can a graduate apply for both SSC CGL and SSC CHSL?', a: 'Yes, if you meet the age limit for the post. CHSL asks for Class 12, and a higher qualification is not a bar.' },
      { q: 'Is CHSL maths easier than CGL maths?', a: 'The topics are mostly the same. CHSL questions are set for Class 12 candidates, and CGL Tier 2 questions usually take more steps.' }
    ]
  },
  {
    slug: 'ibps-po-vs-sbi-po',
    title: 'IBPS PO vs SBI PO: Prelims, Mains, cutoffs and merit',
    shortTitle: 'IBPS PO vs SBI PO',
    color: 'logic',
    seoTitle: 'IBPS PO vs SBI PO: pattern, cutoffs and final merit',
    description: 'IBPS PO gives more marks to reasoning and SBI PO gives more to English. Compare Prelims, section cutoffs, Mains, the descriptive test and final merit.',
    keywords: 'IBPS PO vs SBI PO, difference between SBI PO and IBPS PO, SBI PO sectional cutoff, IBPS PO mains vs SBI PO mains',
    quickAnswer: 'Both exams choose Probationary Officers through Prelims, Mains and an interview. IBPS PO Prelims gives 40 of its 100 marks to reasoning, and you must qualify in every section. SBI PO Prelims gives 40 marks to English and has no section cutoff. Both take a quarter of a question’s marks for a wrong answer.',
    headers: ['What to compare', 'IBPS PO', 'SBI PO'],
    rows: [
      ['Who recruits', 'Public sector banks that use the IBPS process', 'State Bank of India'],
      ['Prelims: English', '30 questions, 30 marks', '40 questions, 40 marks'],
      ['Prelims: quantitative aptitude', '35 questions, 30 marks', '30 questions, 30 marks'],
      ['Prelims: reasoning', '35 questions, 40 marks', '30 questions, 30 marks'],
      ['Time in Prelims', '20 min a section', '20 min a section'],
      ['Section cutoff in Prelims', 'Yes', 'No, only the total counts'],
      ['Mains, objective part', '170 questions, 200 marks, 160 min', '170 questions, 200 marks, 180 min'],
      ['Mains, descriptive part', '25 marks, 30 min', '30 marks, 30 min'],
      ['After Mains', 'Personality test, interview', 'Psychometric test, group exercise, interview'],
      ['Final merit', 'Mains 80, interview 20', 'Mains 75, last stage 25']
    ],
    verdict: [
      '<strong>Apply for both.</strong> The subjects are the same, and the same daily practice covers both. Change only the mock paper in the last few weeks before each exam.',
      '<strong>If you read English fast,</strong> SBI PO Prelims suits you: 40 marks come from it, and a weak section can be covered by a strong one.',
      '<strong>If you are good at puzzles,</strong> IBPS PO Prelims suits you: reasoning gives 40 marks. Keep the other two sections above the cutoff.'
    ],
    links: [['IBPS PO guide', '../exams/ibps-po.html'], ['SBI PO guide', '../exams/sbi-po.html'], ['Exam time calculator', '../tools/exam-time-budget-calculator.html']],
    faqs: [
      { q: 'Which is harder, IBPS PO or SBI PO?', a: 'There is no official measure. SBI PO adds a group exercise, and its Mains gives 90 seconds for each data analysis question, against about 68 seconds in IBPS PO. Solve one past paper of each and compare your own scores.' },
      { q: 'Can I prepare for bank clerk exams with the same plan?', a: 'Yes, for Prelims. The subjects are the same and the questions are usually shorter. Clerk exams have no interview.' }
    ]
  },
  {
    slug: 'tcs-ninja-vs-digital-vs-prime',
    title: 'TCS Ninja vs Digital vs Prime: one test, three roles',
    shortTitle: 'TCS Ninja vs Digital vs Prime',
    color: 'subjects',
    seoTitle: 'TCS Ninja vs Digital vs Prime: what the NQT decides',
    description: 'TCS Ninja, Digital and Prime all come from one NQT. See which part of the test matters most for each role, and what to prepare for the interview.',
    keywords: 'TCS Ninja vs Digital vs Prime, difference between TCS Ninja and Digital, TCS NQT coding questions, TCS NQT Prime role',
    quickAnswer: 'You do not apply for Ninja, Digital and Prime separately. Everyone writes the same TCS NQT of 190 minutes, and the score decides the role you are interviewed for. The foundation part matters for all three. The advanced aptitude and coding parts matter most for Digital and Prime. TCS does not publish cutoffs, so treat any cutoff you read as a guess.',
    headers: ['What to compare', 'Ninja', 'Digital', 'Prime'],
    rows: [
      ['Test', 'Same NQT', 'Same NQT', 'Same NQT'],
      ['Foundation, 75 min', 'Matters most', 'Needed', 'Needed'],
      ['Advanced quant and reasoning, 25 min', 'Matters less', 'Matters', 'Matters'],
      ['Coding, 90 min', 'Matters less', 'Needs good solutions', 'Needs the strongest solutions'],
      ['Negative marking', 'None reported', 'None reported', 'None reported'],
      ['Interview, as candidates report it', 'Basics of one language, SQL, your project, HR', 'Data structures, core subjects, your project', 'Harder data structures and deeper questions on core subjects']
    ],
    verdict: [
      '<strong>Start with the foundation part.</strong> It is common to all three roles, and it is the part most students can improve in a month.',
      '<strong>For Digital or Prime, give half your week to coding.</strong> Arrays, strings, hashing, sorting and simple dynamic programming are the usual first topics.',
      '<strong>Leave nothing blank.</strong> No penalty is reported, so mark an answer on every question before the section closes.'
    ],
    links: [['TCS NQT guide', '../exams/tcs-nqt.html'], ['Infosys SE and SP guide', '../exams/infosys-sp.html'], ['30-day placement plan', '../blog/30-day-placement-aptitude-study-plan.html']],
    faqs: [
      { q: 'What is the salary for Ninja, Digital and Prime?', a: 'The pay is different for the three roles and it changes by year and by degree. We have no official page to quote, so ask your placement cell for the figure in this year’s offer.' },
      { q: 'Can I choose the role I want in TCS NQT?', a: 'No. The test score decides which interview you are called for.' }
    ]
  },
  {
    slug: 'cat-vs-xat-vs-snap',
    title: 'CAT vs XAT vs SNAP: pattern, marking and time',
    shortTitle: 'CAT vs XAT vs SNAP',
    color: 'verbal',
    seoTitle: 'CAT vs XAT vs SNAP: pattern, marking and time compared',
    description: 'CAT has fixed 40-minute sections, XAT adds decision making and a penalty for blanks, and SNAP gives one minute a question. Compare the latest patterns.',
    keywords: 'CAT vs XAT vs SNAP, difference between CAT and XAT, SNAP vs CAT, MBA entrance exams comparison, XAT skip penalty',
    quickAnswer: 'CAT has 68 questions in 120 minutes, with 40 minutes fixed for each section. XAT has 95 questions in 180 minutes, a decision making section, and a penalty for blanks after the first 12. SNAP has 60 questions in 60 minutes, and since 2026 it has a section on ethics. SNAP can be taken up to three times in a year, and the other two only once.',
    headers: ['What to compare', 'CAT 2026', 'XAT 2027', 'SNAP 2026'],
    rows: [
      ['Who uses it', 'The IIMs and many other business schools', 'XLRI and other business schools', 'Symbiosis institutes'],
      ['Questions and time', '68 in 120 min', '95 in 180 min', '60 in 60 min'],
      ['Clock for each section', 'Yes, 40 min each, fixed order', 'No for Part 1 (170 min). GK has 10 min', 'No'],
      ['Right answer', '+3', '+1', '+1'],
      ['Wrong answer', '−1 with options, 0 for typed answers', '−0.25, none in GK', '−0.25'],
      ['Blank answer', '0', '−0.10 each after 12 blanks', '0'],
      ['Section you will not see elsewhere', 'DILR sets with their own clock', 'Decision Making', 'Ethics, Morality and Values'],
      ['Attempts in one year', '1', '1', 'Up to 3, best score counts']
    ],
    verdict: [
      '<strong>Prepare for CAT first.</strong> Its maths, reading and data sets cover most of what XAT and SNAP ask.',
      '<strong>For XAT, add decision making.</strong> Solve the papers of the last few years and write one line on why each answer is fair to the people in the case.',
      '<strong>For SNAP, practise speed.</strong> A CAT data set can take 12 minutes. In SNAP, leave any question that crosses 90 seconds. Use a mock with the new four-section pattern.'
    ],
    links: [['CAT guide', '../exams/cat.html'], ['XAT guide', '../exams/xat.html'], ['SNAP guide', '../exams/snap.html']],
    faqs: [
      { q: 'Is CAT preparation enough for SNAP?', a: 'For maths, reasoning and English, mostly yes. You still need a few 60-minute mocks for speed, and some reading for the new ethics section.' },
      { q: 'How many blanks can I leave in XAT?', a: 'Twelve in Part 1 for XAT 2027. Each blank after that costs 0.10. Until last year the limit was 8, so many older pages are out of date.' }
    ]
  },
  {
    slug: 'active-recall-vs-spaced-repetition',
    title: 'Active recall vs spaced repetition: how to use both',
    shortTitle: 'Active recall vs spaced repetition',
    color: 'puzzles',
    seoTitle: 'Active recall vs spaced repetition: how to use both',
    description: 'Active recall is how you revise: from memory, with the book closed. Spaced repetition is when you revise: after growing gaps. Use them together this way.',
    keywords: 'active recall vs spaced repetition, difference between active recall and spaced repetition, how to revise for exams, Leitner box schedule',
    quickAnswer: 'Active recall is about how you revise. You close the book and bring the answer out of your memory. Spaced repetition is about when you revise. You return to a topic after a gap, and each gap is longer than the last one. They solve different problems, so use both: test yourself, and do it again on a schedule.',
    headers: ['What to compare', 'Active recall', 'Spaced repetition'],
    rows: [
      ['Question it answers', 'How do I revise?', 'When do I revise again?'],
      ['What you do', 'Write from memory, use flashcards, solve questions with the book closed', 'Return to the topic after 1, 3, 7, 14 and 30 days'],
      ['Problem it solves', 'Notes look familiar, but you cannot use them in the exam', 'You learnt it well and forgot it in two weeks'],
      ['What you need', 'A blank page and some questions', 'A calendar, or three boxes of cards'],
      ['If you use it alone', 'One long evening of testing fades in some weeks', 'Reading the same notes again and again takes time and tests nothing']
    ],
    verdict: [
      '<strong>On the first day,</strong> read the topic once, close the book, write the rules from memory, and solve ten questions.',
      '<strong>Fix the next dates at once.</strong> Put the topic in your calendar for tomorrow, then day 3, day 7 and day 14. If you get it wrong, start the gaps again.',
      '<strong>There is research behind both.</strong> A <a href="https://journals.sagepub.com/doi/10.1177/1529100612453266" target="_blank" rel="noopener">2013 review of ten study methods</a> rated practice testing and spreading out study as the two most useful, and rated highlighting and re-reading low.'
    ],
    links: [['Full revision guide', '../blog/active-recall-spaced-repetition-feynman-guide.html'], ['Formula sheets', '../formulas/index.html'], ['Study plan generator', '../tools/study-plan-generator.html']],
    faqs: [
      { q: 'My exam is in 7 days. Which one should I use?', a: 'Active recall. There is no time for long gaps. Write formulas from memory every morning and solve again the questions you got wrong in mocks.' },
      { q: 'Does spaced repetition work for maths?', a: 'Yes, if you repeat the solving and not the reading. Solve a question you missed again after 3 days and after 10 days, without looking at the old solution.' }
    ]
  }
];
