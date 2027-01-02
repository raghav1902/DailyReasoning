// Four pages for groups of learners, and two pages on how the site is made. Plain text: the template escapes every field.
// Numbers about the app are written as names in double braces and filled at build time (see facts.mjs).
export const PERSONA_PAGES = [
  {
    slug: 'for-students',
    eyebrow: 'For Classes 1 to 12',
    color: 'puzzles',
    title: 'DailyReasoning for school students, Class 1 to Class 12',
    seoTitle: 'Maths and reasoning practice for Classes 1 to 12',
    description: 'Lessons, questions and puzzles for each class from 1 to 12, in Hindi and English. No account, no ads, and it works without internet after the first load.',
    keywords: 'reasoning app for students, maths practice for school, logic puzzles for children, reasoning questions class 6, offline study app Hindi',
    lead: 'Tell the app your age and class, and it shows lessons and questions at that level. There are {{classLessons}} class lessons, {{classLevels}} questions for each class, and puzzles for the days when you want a change from sums.',
    points: [
      ['Lessons in small steps', 'A lesson shows one idea at a time. You see the rule, try an example, learn the usual mistake, and then answer new questions.'],
      ['Questions for your class', 'Each class has {{classLevels}} questions of its own. One you missed waits in Review, and comes back after 3, 10 and 30 days once you get it right.'],
      ['{{puzzles}} puzzles of {{puzzleTypes}} types', 'Number grids, patterns, mazes, memory and word puzzles in {{worlds}} worlds. A new daily puzzle comes every day.'],
      ['No account, no chat, no ads', 'A child can start without signing up, and this version shows no ads. Progress stays on the device. The app cannot replace a teacher, and it has no video lessons.']
    ],
    recommended: [['Squares, cubes and tables', './cheat-sheets/squares-cubes-tables.html'], ['How to focus while studying', './blog/how-to-focus-more-on-exams.html'], ['How to revise and remember', './blog/active-recall-spaced-repetition-feynman-guide.html']]
  },
  {
    slug: 'for-placement-prep',
    eyebrow: 'For campus placements',
    color: 'subjects',
    title: 'DailyReasoning for campus placement aptitude tests',
    seoTitle: 'Campus placement aptitude practice: TCS, Infosys, Wipro',
    description: 'Practise the multiple-choice part of TCS NQT, Infosys, Wipro, Accenture, Cognizant and Capgemini tests at full length, with a clock for each section.',
    keywords: 'campus placement aptitude practice, TCS NQT mock test, Infosys Systems Engineer mock, Wipro NLTH practice, Accenture technical assessment practice',
    lead: 'Most campus drives begin with an online test. DailyReasoning has full papers for the multiple-choice part of six companies, and questions for aptitude, reasoning and verbal. Coding, essay, speaking and game rounds are not in the app.',
    points: [
      ['Full papers in the reported patterns', 'TCS NQT, Infosys Systems Engineer and Wipro run section by section, and you cannot go back, as in the real test. There are also papers for Accenture, Cognizant and Capgemini.'],
      ['{{examLevels}} questions of your track', 'Questions on percentages, ratio, speed and work, series, seating, data, grammar and more, from easy to hard.'],
      ['A rough sheet on the screen', 'Draw your working beside the question with a pen, an eraser and undo. In the real test you will have paper or a similar tool.'],
      ['What you must practise elsewhere', 'Use a coding site for programming, and speak aloud for the communication round. Memory and grid puzzles in the app are useful exercise, but they are not copies of any company’s games.']
    ],
    recommended: [['30-day placement plan', './blog/30-day-placement-aptitude-study-plan.html'], ['TCS Ninja, Digital and Prime compared', './compare/tcs-ninja-vs-digital-vs-prime.html'], ['Resume mistakes to avoid', './blog/ats-fresher-resume-mistakes-placements.html']]
  },
  {
    slug: 'for-bank-ssc-aspirants',
    eyebrow: 'For SSC, bank and railway exams',
    color: 'quant',
    title: 'DailyReasoning for SSC, bank, railway, CAT and GATE aptitude',
    seoTitle: 'SSC, bank and railway practice with full mock papers',
    description: 'Full timed papers for SSC CGL, IBPS PO, RRB Group D, CAT and GATE aptitude, with negative marking, formula sheets and a list of your wrong answers.',
    keywords: 'SSC CGL mock paper offline, IBPS PO prelims mock, RRB Group D practice, bank exam reasoning practice, aptitude practice in Hindi',
    lead: 'Learn a topic, practise it question by question, then sit a full paper with the clock and the penalty of the exam. The screens, the lessons and the maths, reasoning and awareness questions are in Hindi and English. Questions that test English stay in English. It works without internet once it has loaded.',
    points: [
      ['Full papers, timed by section', 'SSC CGL Tier 1, IBPS PO Prelims, RRB Group D, CAT and GATE aptitude follow the latest pattern. Your score counts negative marking.'],
      ['{{aptitudeLessons}} aptitude lessons and {{formulaSheets}} formula sheets', 'Each lesson covers one topic in quant, reasoning or verbal. The sheets are for quick revision before a paper.'],
      ['Your mistakes come back', 'Each wrong answer goes to a review list and returns after 3, 10 and 30 days. A skill breakdown over six areas shows where you lose marks.'],
      ['General awareness, but no news', 'The SSC and railway papers include general awareness: history, polity, geography, economy and science. The app has no current affairs and no previous-year papers, so add a monthly news summary and the official old papers.']
    ],
    recommended: [['Negative marking calculator', './tools/negative-marking-calculator.html'], ['How normalisation works', './blog/how-normalization-works-ssc-rrb-ibps.html'], ['Time per question in each exam', './benchmarks/index.html']]
  },
  {
    slug: 'for-seniors-brain-training',
    eyebrow: 'For adults and seniors',
    color: 'visual',
    title: 'Daily puzzles for seniors, with large text and no timer',
    seoTitle: 'Daily puzzles for seniors: large text and no timer',
    description: 'Number, word and memory puzzles for older adults. Turn on large text, bigger buttons, high contrast and read aloud, and switch the timer off. No account.',
    keywords: 'puzzles for seniors, large text puzzle app, daily sudoku for elders, memory puzzles without timer, puzzles in Hindi',
    lead: 'A daily puzzle should be easy to read and calm to play. You can make the text and buttons larger, turn the timer off, and choose Hindi or English for the screens and the puzzles.',
    points: [
      ['Easier to see and touch', 'Settings has separate switches for large text, larger buttons and tiles, high contrast, and less movement on the screen. Another switch adds bold borders to coloured pieces, for people who find colours hard to tell apart.'],
      ['No hurry', 'Relaxed mode turns timed rounds off everywhere, so you can stop, think and come back.'],
      ['Read aloud', 'A speaker button can read the rules and hints of a puzzle. You can make the voice slower or faster.'],
      ['Simple and private', 'There is no account and no ad in this version, and your progress stays on your device. These puzzles are for enjoyment. They do not test, treat or prevent any illness.']
    ],
    recommended: [['About DailyReasoning', './about.html'], ['Privacy', './privacy.html'], ['Common questions', './faq/index.html']]
  }
];

export const TRUST_PAGES = [
  {
    slug: 'editorial-policy',
    title: 'How we check what we write',
    seoTitle: 'Editorial policy: how we check exam facts',
    description: 'Where the exam patterns on this site come from, how each formula and answer is checked, what we do not publish, and how to tell us about a mistake.',
    lead: 'Exam rules change every year. This page says where our facts come from, and what we do when something is wrong.',
    sections: [
      {
        h: 'Where exam patterns come from',
        p: 'We read the official notice first: SSC, IBPS, LIC, NTA, UPSC, the IITs and the other bodies that hold the exams. When a notice was not open to us, we used exam-preparation sites that agree with each other. Each exam guide names the page it was checked against and the day we checked it. A guide that we could not check fully has no date.'
      },
      {
        h: 'Company tests are reported patterns',
        p: 'TCS publishes the timing of its test. Most other companies publish no pattern. What we write about them comes from candidates and preparation sites, and we call it a reported pattern. It can change from one college drive to the next.'
      },
      {
        h: 'Numbers that go out of date',
        p: 'Rankings, applicant counts and dates are given with the year and a link to the source. We do not publish cutoffs, salaries or success rates that we cannot trace to a source.'
      },
      {
        h: 'Formulas and solved questions',
        p: 'The questions and solutions are written for this site. They are not copied from other websites, books or test papers. If a step or an answer looks wrong to you, tell us.'
      },
      {
        h: 'If you find a mistake',
        p: 'Please tell us through the contact page, or from Settings, then Help and support, in the app. We correct the page and change its date. The official notice is always right, so check it before you fill a form or pay a fee.'
      },
      {
        h: 'We are independent',
        p: 'DailyReasoning is made by MRAPPS. It is not connected with SSC, IBPS, SBI, LIC, the IIMs, the IITs, NTA, UPSC, the Railway Recruitment Boards or any company named on this site. Their names are used only to describe their exams.'
      }
    ]
  },
  {
    slug: 'methodology',
    title: 'How our calculators and scores work',
    seoTitle: 'How our calculators and skill scores work',
    description: 'The formulas behind the negative marking and exam time calculators, how the app checks its puzzles, and what the six-area skill breakdown can tell you.',
    lead: 'These are the exact formulas behind the tools on this site, and a plain account of what the skill scores in the app mean.',
    sections: [
      {
        h: 'Negative marking and guessing',
        p: 'Say a right answer gives P marks, a wrong answer costs N marks, and each question has K options. Your score is (right × P) − (wrong × N). You break even when your share of right answers is N ÷ (P + N). A blind guess gains (1 ÷ K) × P − ((K − 1) ÷ K) × N on average. If you have removed all but two options, a guess gains 0.5 × P − 0.5 × N on average. Example: with +2 and −0.50 and four options, a blind guess gains 0.125 marks on average.'
      },
      {
        h: 'Exam time calculator',
        p: 'Seconds for each question = (minutes × 60) ÷ questions. If you plan to attempt fewer questions, divide by that number. The tool splits the paper into three rounds: 42% of the time for easy questions, 40% for medium ones and 18% for the hard ones left. This split is our suggestion. Change it after you have seen your own mock papers.'
      },
      {
        h: 'How the app checks its puzzles',
        p: 'Before each release, a program builds all {{puzzles}} puzzles of the {{puzzleTypes}} types, checks that every one can be solved, and checks that no puzzle appears twice. A second program checks the questions and their answers.'
      },
      {
        h: 'What the skill breakdown means',
        p: 'The app shows a score in six areas: maths and numbers, words, focus and speed, patterns, logic, and memory and strategy. It comes from your own rounds: right answers, hints used, how hard the question was, and the time you took. It tells you what to practise next. It is not an IQ score, a psychological test or a medical test, and it cannot predict an exam result.'
      }
    ]
  }
];
