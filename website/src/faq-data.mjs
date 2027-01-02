// Questions for the FAQ page and its FAQPage data. At most 30. Plain text: the template escapes every field.
// Exam facts match the guides in exams-*.mjs (checked 2 January 2027). App numbers are names in double braces, filled at build time.
export const MASTER_FAQS = [
  // Exam rules
  { cat: 'Exam Rules', q: 'Does SSC CGL Tier 1 have a time limit for each section?', a: 'Yes. Since the 2026 notice, each of the four sections has 25 questions and its own 15 minutes. Time left in one section is not added to the next.' },
  { cat: 'Exam Rules', q: 'What is the negative marking in SSC CGL?', a: 'In Tier 1, a right answer gives 2 marks and a wrong one costs 0.50. In Tier 2 Paper I, a right answer gives 3 marks and a wrong one costs 1.' },
  { cat: 'Exam Rules', q: 'How does SSC make marks from different shifts equal?', a: 'SSC uses a percentile method announced in June 2025. It compares your rank inside your own shift with the same rank in the other shifts. In a harder shift, the same marks can become a higher final score.' },
  { cat: 'Exam Rules', q: 'What is the difference between IBPS PO and SBI PO Prelims?', a: 'Both have 100 questions in 60 minutes. IBPS PO gives 40 marks to reasoning and you must qualify in each section. SBI PO gives 40 marks to English and looks only at your total.' },
  { cat: 'Exam Rules', q: 'Do IBPS Clerk and SBI Clerk have an interview?', a: 'No. Mains marks decide the result. There is also a local language test, which you must pass if it applies to you.' },
  { cat: 'Exam Rules', q: 'Is there negative marking for TITA questions in CAT?', a: 'No. A wrong typed answer costs nothing. A wrong multiple-choice answer costs 1 mark, and a right answer of either kind gives 3.' },
  { cat: 'Exam Rules', q: 'Can I choose the order of sections in CAT or NMAT?', a: 'In CAT, no: the order is VARC, DILR, then QA. In NMAT, yes: you choose the order before you start.' },
  { cat: 'Exam Rules', q: 'Which GATE questions have no negative marking?', a: 'Multiple-select (MSQ) and numerical answer (NAT) questions. A wrong single-choice question (MCQ) costs one third of its marks.' },
  { cat: 'Exam Rules', q: 'How many marks do I need in UPSC CSAT?', a: 'You need 33% of 200, which is 66 marks. The marks are not added to your prelims score, but without them your General Studies paper is not counted.' },
  { cat: 'Exam Rules', q: 'Does XAT cut marks for questions left blank?', a: 'Yes. In XAT 2027 you can leave 12 questions of Part 1 blank for free. Each blank after that costs 0.10. Until last year the limit was 8.' },
  { cat: 'Exam Rules', q: 'Which session of SSC MTS decides the merit list?', a: 'Session 2, which has general awareness and English and a penalty of 1 mark. Session 1, maths and reasoning, has no penalty and only has to be passed.' },
  { cat: 'Exam Rules', q: 'Does the RRB ALP first test have general awareness?', a: 'No, not since 2026. CBT 1 has maths, mental ability and general science: 75 questions in 60 minutes, and a wrong answer costs one third of a mark.' },

  // Preparation
  { cat: 'Preparation', q: 'When should I guess if there is negative marking?', a: 'With four options and a penalty of one third, a blind guess gains nothing on average. If you can remove two options, a guess gains marks in every exam listed on this site. With a small penalty, as in SSC GD (+2, −0.25), even a blind guess gains a little.' },
  { cat: 'Preparation', q: 'How many full mock papers should I take?', a: 'One or two a week is enough for most people in the last two months. Spend as much time on checking a mock as on writing it. A mock you never check teaches you very little.' },
  { cat: 'Preparation', q: 'Can I prepare without coaching?', a: 'Many people do. You need the official syllabus, one book or course for each subject, old papers, and a weekly mock. Coaching helps most if you need a fixed timetable or someone to answer your doubts.' },
  { cat: 'Preparation', q: 'Why do I forget formulas after a week?', a: 'Because you read them and do not pull them out of memory. Write the formula with the book closed, check it, and do it again after 1, 3, 7 and 14 days.' },
  { cat: 'Preparation', q: 'What should I study in the last two days?', a: 'Your formula sheets, your table of squares and fractions, and your own list of common mistakes. Do not start a new chapter. Sleep at your normal time, and keep your admit card and ID ready.' },
  { cat: 'Preparation', q: 'How can I use an AI chatbot for exam preparation?', a: 'Ask it to explain a step you did not follow, or to ask you one question at a time. Check every number and fact in your book, because these tools make mistakes. Use the official notice for exam rules.' },

  // Campus placements
  { cat: 'Placements', q: 'Does TCS NQT have negative marking?', a: 'None is reported, so answer every question. The multiple-choice part is reported as 80 questions in 100 minutes, and the coding part has 90 minutes.' },
  { cat: 'Placements', q: 'How are TCS Ninja, Digital and Prime different?', a: 'All three come from the same test. A good foundation score can lead to a Ninja interview. Digital and Prime need a strong advanced section and good coding.' },
  { cat: 'Placements', q: 'How is the Infosys Specialist Programmer test different from Systems Engineer?', a: 'Systems Engineer is an aptitude test: 54 questions in 100 minutes. Specialist Programmer is a coding test: three problems in three hours. Both are reported patterns.' },
  { cat: 'Placements', q: 'Do Accenture, Cognizant and Capgemini still ask aptitude?', a: 'Less than before. Accenture now reports a technical test of 45 questions, Cognizant a 30-question maths round with games, and Capgemini a test on AI basics and technical topics. Games, coding and communication rounds have grown.' },
  { cat: 'Placements', q: 'Should a fresher use a two-column resume?', a: 'A single column is safer. Some company software reads columns, tables and images in the wrong order. Save the file as a PDF in which you can select the text.' },
  { cat: 'Placements', q: 'What is the STAR method in an interview?', a: 'It is an order for telling a story: the situation, your task, the action you took, and the result. Spend most of the time on what you did yourself.' },

  // The app
  { cat: 'DailyReasoning App', q: 'Does DailyReasoning work without internet?', a: 'Yes, after it has loaded once. Lessons, questions, puzzles, mock papers and the rough sheet all work offline.' },
  { cat: 'DailyReasoning App', q: 'Do I need an account?', a: 'No. Your progress is saved on your own device. If you clear the browser or change your phone, it is lost, so copy a backup from Settings and restore it on the new device.' },
  { cat: 'DailyReasoning App', q: 'What is inside DailyReasoning?', a: '{{lessons}} lessons, {{puzzles}} puzzles of {{puzzleTypes}} types, {{examLevels}} questions for each exam, {{formulaSheets}} formula sheets and {{paperMocks}} full papers, in English and Hindi.' },
  { cat: 'DailyReasoning App', q: 'What is not in DailyReasoning?', a: 'There are no video lessons, live classes, teachers, current affairs, coding practice or previous-year papers. Use the news for current affairs and the official websites for old papers.' },
  { cat: 'DailyReasoning App', q: 'Does the skill breakdown measure IQ?', a: 'No. It shows how you did in six areas inside the app, so you know what to practise next. It is not an IQ score or a medical test.' },
  { cat: 'DailyReasoning App', q: 'Where can I use DailyReasoning?', a: 'In the browser of a phone, tablet or computer. Open the app from this website. There is nothing to buy in this version, and it has no ads.' }
];
