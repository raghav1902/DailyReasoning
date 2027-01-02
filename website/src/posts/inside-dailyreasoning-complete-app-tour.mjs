export default {
  slug: 'inside-dailyreasoning-complete-app-tour',
  title: 'Inside DailyReasoning: a tour of every tab',
  seoTitle: 'DailyReasoning app tour: lessons, mocks, puzzles',
  description: 'What is in each tab of DailyReasoning: daily plan, lessons, practice sets, mock papers, levels, puzzles, progress and backup, and what it does not have.',
  keywords: 'DailyReasoning features, DailyReasoning app tour, DailyReasoning mock tests, DailyReasoning puzzles, DailyReasoning rough sheet, how to use DailyReasoning',
  category: 'App Guide',
  color: 'visual',
  published: '2026-12-29',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'DailyReasoning has five tabs. Home shows what to do today. Lessons has notes, formulas, saved questions and a review list. Practice has quick sets, mock papers and brain puzzles. The fourth tab has your exam or class levels and all the puzzles. Progress shows your accuracy and your weak topics. It works offline once it has loaded, in Hindi and English.',
  takeaways: [
    'Start from the main card on Home. It always holds your next step.',
    'Questions you get wrong come back after 3, 10 and 30 days.',
    'Mock papers keep your answers if you stop in the middle.',
    'Your progress is only on your device, so save a backup once a week.'
  ],
  sections: [
    {
      id: 'home-and-plan',
      heading: 'Home: what to do today',
      html: `<p>When you start, the app asks for your name, age, goal and exam or class. Home then shows one main card with your next step. Below it is <strong>Today's plan</strong>, a short list that ticks itself off as you work. If you add your exam date, Home counts the days and turns to revision as the date comes near.</p>
          <p>There is also a daily puzzle and a streak. Seven days in a row give you a shield, and you can hold three. A shield covers one missed day, so a fever does not end your streak.</p>`
    },
    {
      id: 'lessons-and-study-hub',
      heading: 'Lessons: notes, formulas, saved and review',
      html: `<p>There are {{lessons}} lessons: {{aptitudeLessons}} for aptitude exams, {{classLessons}} for Classes 1 to 12, and some extra ones. Each has short notes, worked examples and a small drill. Aptitude chapters have three levels, from basics to speed.</p>
          <ul>
            <li><strong>Formulas:</strong> {{formulaSheets}} sheets with a search box.</li>
            <li><strong>Saved:</strong> the questions you marked to see again.</li>
            <li><strong>Review:</strong> the questions you got wrong. Each comes back after 3, 10 and 30 days.</li>
          </ul>`
    },
    {
      id: 'practice-and-mocks',
      heading: 'Practice: quick sets and mock papers',
      html: `<p><strong>Today's set</strong> gives you 5, 10, 20 or 30 questions. It starts with ones you missed and topics where you are weak. You can also pick your own topics and difficulty, with or without a clock.</p>
          <p><strong>Mock tests</strong> has {{paperMocks}} full papers, timed section by section. They include TCS NQT, Infosys, Wipro, Accenture, Cognizant, Capgemini, SSC CGL Tier 1, IBPS PO Prelims, CAT, RRB Group D and GATE aptitude. In a mock you can mark a question for later, clear an answer, see all question numbers in a grid, and stop and carry on another time.</p>
          <p>We wrote these papers to match each test's pattern. They are not official or previous-year papers. The company papers have the multiple-choice part only, without coding, essay or speaking.</p>
          <p>The <strong>rough sheet</strong> opens over the question. You can write with a finger, a pen or a mouse, and rub out, undo or clear. In the real exam you will use paper or the exam's own tools, so do some mocks with pen and paper too.</p>`
    },
    {
      id: 'aptitude-and-12-worlds',
      heading: 'The fourth tab: levels and puzzles',
      html: `<p>Its name depends on you. Exam learners see <strong>Aptitude</strong>, school learners see <strong>Levels</strong>, and people who only want puzzles see <strong>Puzzles</strong>.</p>
          <ul>
            <li><strong>Levels, one question each:</strong> {{examLevels}} for each exam, or {{classLevels}} for each class. You finish one to open the next, and every section has a few open from the start.</li>
            <li><strong>Puzzles:</strong> {{puzzles}} puzzles of {{puzzleTypes}} types, in {{worlds}} worlds such as numbers, grids, deduction, words and mazes.</li>
          </ul>
          <p>If you are stuck, a hint rules out one wrong answer in a question. You get one free hint a day, for puzzles and questions together.</p>`
    },
    {
      id: 'progress-tab',
      heading: 'Progress: where you are weak',
      html: `<p>Here you see your accuracy week by week, the topics to work on next, your badges, and a breakdown of six skills: numbers, language, focus and speed, visual patterns, logic and memory. It is worked out from your answers, hints and speed in this app. It is not an IQ score, and it cannot tell you your rank in an exam.</p>`
    },
    {
      id: 'settings-and-backup',
      heading: 'Settings worth changing on the first day',
      html: `<ul>
            <li><strong>Language:</strong> English or Hindi. English grammar questions and the company mocks stay in English, as in the real tests.</li>
            <li><strong>Theme:</strong> light, dark, or the same as your phone.</li>
            <li><strong>Accessibility:</strong> large text, bigger buttons, high contrast, symbols for colour-blind users, less animation, and reading aloud.</li>
            <li><strong>Relaxed mode:</strong> turns off the clock everywhere except in mocks.</li>
            <li><strong>Profiles:</strong> brothers and sisters can share one device, each with their own progress.</li>
            <li><strong>Backup and reset:</strong> save a backup file or copy the backup text. If you clear the browser data or lose the phone, this is the only way to get your progress back.</li>
          </ul>`
    },
    {
      id: 'what-it-lacks',
      heading: 'What you will not find',
      html: `<p>There are no video lessons, live classes, teachers, current affairs, coding practice or previous-year papers. For those, see our lists of <a href="./best-free-youtube-channels-ssc-ibps-cat.html">free YouTube channels</a> and <a href="./best-websites-for-campus-placements.html">placement websites</a>.</p>
          <h3>Your first 15 minutes</h3>
          <ol>
            <li>Choose your exam or class, and add the exam date if you know it.</li>
            <li>Do a set of 10 questions in Practice. It shows the app, and you, where to start.</li>
            <li>Open the lesson for the topic you got wrong, and do its drill.</li>
          </ol>
          <p>DailyReasoning is not on Google Play yet. <a href="../app/">The web version</a> runs in the browser on a phone or a laptop. Open it once with internet, and after that it works without.</p>`
    }
  ],
  faqs: [
    { q: 'Can I use it on my phone and my laptop together?', a: 'You can use both, but they do not sync. Each device keeps its own progress. To move from one to the other, copy the backup text on the first and restore it on the second.' },
    { q: 'Is it suitable for school children?', a: 'Yes. It has lessons and questions for Classes 1 to 12. Choose the class at the start. There is no chat, no account and no ads in this release.' }
  ]
};
