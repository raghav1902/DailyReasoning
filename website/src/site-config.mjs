// Central configuration for the DailyReasoning website.
// Update siteUrl to your live HTTPS domain before deploying, then re-run: npm run build
export const SITE = {
  name: 'DailyReasoning',
  developer: 'MRAPPS',
  packageId: 'com.mrapps.mindfinity',
  siteUrl: 'https://dailyreasoning.app',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.mrapps.mindfinity',
  tagline: 'Reason better, every day.',
  heroTitle: 'Train Your Mind. Crack Every Exam. Even Offline.',
  heroSubtitle: 'DailyReasoning by MRAPPS brings 1,200 solver-verified puzzles, 127 aptitude & school lessons, formula sheets, and exam-pattern mocks into one offline app with zero forced accounts.',
  updatedDate: '2026-12-28',
  updatedLabel: 'December 28, 2026',
  copyrightYear: '2026',
  twitterHandle: '@dailyreasoning',
  authorName: 'Raghav Kakrania',
  authorRole: 'Founder, DailyReasoning (MRAPPS)',
  authorInitials: 'RK',
  // Set your real email before going live.
  supportEmail: '',
  stats: [
    { value: '3,600', label: 'Exam Levels / Track', detail: '12 sections of 300 + separate track progress' },
    { value: '1,200', label: 'Brain Puzzles', detail: 'Across 12 worlds & 84 verified mechanics' },
    { value: '127', label: 'Study Chapters', detail: '92 school lessons + 25 core aptitude chapters' },
    { value: '0', label: 'Forced Logins', detail: 'Core practice works offline; private local saves' }
  ],
  worlds: [
    { name: 'Numbers', color: 'quant', desc: 'Missing numbers, sequences, magic squares & arithmetic logic' },
    { name: 'Patterns', color: 'logic', desc: 'Shape sequences, quarter turns, mirror grids & visual analogies' },
    { name: 'Grids', color: 'visual', desc: 'Pocket & classic Sudoku, Latin squares, binary garden & cages' },
    { name: 'Deduction', color: 'logic', desc: 'Logic grids, rule filters, ordering & conditional trails' },
    { name: 'Recall', color: 'verbal', desc: 'Sequence, grid, position, colour & matching memory games' },
    { name: 'Geometry', color: 'visual', desc: 'Folded paper, compass rose, silhouette pairs & tangrams' },
    { name: 'Circuits', color: 'subjects', desc: 'Domino trails, pipes, flow circuits & single-stroke paths' },
    { name: 'Labyrinths', color: 'puzzles', desc: 'Move-budget mazes, portals, key keepers & ice passages' },
    { name: 'Sequences', color: 'quant', desc: 'Water sort, tower sort, block escape & sliding mosaics' },
    { name: 'Mastermind', color: 'logic', desc: 'Mirror ciphers, locked passages & multi-step relays' },
    { name: 'Lexicon', color: 'verbal', desc: 'Word scrambles, synonyms, antonyms & word chains' },
    { name: 'Focus', color: 'puzzles', desc: 'Stroop focus, clock & time, quick count & fraction match' }
  ],
  features: [
    {
      badge: 'Adaptive Learning',
      color: 'quant',
      title: 'Mind DNA 6-Axis Skill Profile',
      desc: 'Visualizes accuracy, clean no-hint solves, difficulty, and pacing across Math, Words, Focus, Visual, Logic, and Memory—strictly for personal learning.'
    },
    {
      badge: 'Zero Distraction',
      color: 'visual',
      title: 'Built-In Rough Sheet & Study Lessons',
      desc: 'Work through calculations directly on the built-in squared-paper canvas scratchpad, read worked examples, and drill weak topics on a train or flight.'
    },
    {
      badge: 'Exam Ready',
      color: 'logic',
      title: 'Official Exam-Pattern Mocks',
      desc: 'Timed mocks modeled on TCS NQT, SSC CGL Tier 1, IBPS PO Prelims, CAT, RRB Group D, and GATE GA—with real negative-marking math and error review.'
    },
    {
      badge: 'Built for Consistency',
      color: 'puzzles',
      title: 'Five-Minute Mind & Streak Shields',
      desc: 'A 3-stage daily routine (Memory → Words → Logic) plus earnable streak shields and a home-screen widget so you build aptitude daily without burnout.'
    },
    {
      badge: 'Accessible by Design',
      color: 'verbal',
      title: 'Kids, Teens, Adults & Seniors',
      desc: 'Font scaling, high contrast, larger touch targets, deuteranopia/tritanopia color-vision modes, symbol coding, and optional text-to-speech read-aloud.'
    },
    {
      badge: 'Privacy First',
      color: 'subjects',
      title: 'No Forced Accounts or Trackers',
      desc: 'Progress stays locally on your device with multi-profile support and JSON export. Optional Google Drive AppData backup is strictly opt-in for adults (18+).'
    }
  ],
  homeFaqs: [
    {
      q: 'What is DailyReasoning by MRAPPS?',
      a: 'DailyReasoning is a brain training, logic puzzle, and aptitude exam prep app built by MRAPPS for Android and Web/PWA. It combines 1,200 solver-verified puzzles across 12 worlds with 127 study chapters, quick formula sheets, a built-in rough sheet scratchpad, and timed exam-pattern mock tests.'
    },
    {
      q: 'Does DailyReasoning work without an internet connection?',
      a: 'Core learning features work offline: puzzles, chapter lessons, formula sheets, practice drills, built-in rough sheet, and local saves need no connection or sign-up. Optional features—Google Play Exam Pack purchase/restore, optional rewarded ads, app updates, and optional 18+ Google Drive backup (when enabled)—require an internet connection.'
    },
    {
      q: 'Which competitive and placement exams does DailyReasoning help prepare for?',
      a: 'DailyReasoning covers Quantitative Aptitude, Logical Reasoning, Verbal Ability, and Data Interpretation aligned with major Indian exams including TCS NQT, Infosys & Wipro placement tests, SSC CGL, IBPS PO, SBI PO, CAT, GATE General Aptitude, UPSC CSAT, RRB NTPC/Group D, and CUET UG General Aptitude Test.'
    },
    {
      q: 'Are the formula sheets and exam guides on this website free?',
      a: 'Yes. All 30 in-depth study and strategy blogs, 29 detailed exam guides, 4 interactive calculators, a 4-minute timed mini-quiz, 58 glossary definitions, 158 solved MCQs (15 packs), 5 comparisons, printable cheat sheets/trackers, and formula sheet hubs on this website are completely free with no account or email signup.'
    },
    {
      q: 'Is DailyReasoning free to use, and how do hints work?',
      a: 'Core puzzles, lessons, and daily workouts are free to play offline. Every learner profile gets free daily hints that eliminate a wrong answer or reveal guidance. An optional Exam Pack and rewarded ads are designed cleanly around learning, with child-directed ad protections for learners under 18.'
    },
    {
      q: 'What is Mind DNA in DailyReasoning? Is it an IQ test?',
      a: 'No. Mind DNA is a personal 6-axis learning radar (Math & Numbers, Words & Language, Focus & Speed, Visual & Patterns, Logic & Reasoning, and Memory & Strategy) calculated strictly from in-game accuracy, hint independence, difficulty, and pacing. It is designed to show your next best study topic—not a clinical diagnosis or IQ score.'
    }
  ]
};
