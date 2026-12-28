// 4 persona/use-case landing pages + 2 E-E-A-T trust pages (clean human prose).
export const PERSONA_PAGES = [
  {
    slug: 'for-students',
    eyebrow: 'For Classes 6–12 & Curious Learners',
    color: 'puzzles',
    title: 'DailyReasoning for School Students: Build Logic Without Screen Noise',
    seoTitle: 'DailyReasoning for Students (Classes 6–12): Offline Math & Logic | DailyReasoning',
    description: '92 school lessons, 1,380 practice questions, 1,200 logic puzzles, and kid-safe ad protections—with core study working offline and zero forced accounts.',
    keywords: 'reasoning app for students, offline math puzzle app kids teens, Olympiad logic practice app, school aptitude lessons',
    lead: 'Sharp number sense and logical thinking are easier to build in 10 quiet minutes a day than by cramming before exams. DailyReasoning gives school learners 92 guided chapters and 1,200 progressive puzzles with no social feed and no forced login.',
    points: [
      ['92 School Lessons & 1,380 Practice Questions', 'Structured chapters paired with worked examples and clear visual diagrams, grouped by age and class level.'],
      ['Kid-Safe Privacy & Ad Protections', 'Learners under 18 (or without an age entered) see only child-directed, non-personalised, G-rated ads—never full-screen ads between levels.'],
      ['Kids Comfort Mode & Accessibility', 'One-tap font scaling, larger touch targets, color-vision palettes, and optional voice read-aloud for younger learners.'],
      ['Works Offline Anywhere', 'Bus rides, study halls, or home Wi-Fi outages never interrupt lessons or puzzles.']
    ],
    recommended: [['Square, Cube & Table Cheat Sheet', './cheat-sheets/squares-cubes-tables.html'], ['Focus Tips Without Phone Distraction', './blog/how-to-focus-more-on-exams.html'], ['Active Recall Revision Guide', './blog/active-recall-spaced-repetition-feynman-guide.html']]
  },
  {
    slug: 'for-placement-prep',
    eyebrow: 'For Final-Year Engineering & Campus Placements',
    color: 'subjects',
    title: 'DailyReasoning for Campus Placements: Clear the Aptitude Gate First',
    seoTitle: 'DailyReasoning for Campus Placements (TCS NQT, Infosys, Wipro) | DailyReasoning',
    description: 'Daily offline aptitude, reasoning, rough-sheet practice, and TCS NQT-style mocks to clear screening tests without losing focus in browser tabs.',
    keywords: 'campus placement aptitude app, TCS NQT offline mock app, Infosys Capgemini reasoning prep, engineering placement prep',
    lead: 'Before a company looks at your React app or DSA streak, you have to pass the aptitude screening filter. DailyReasoning trains quantitative speed, logical puzzles, verbal accuracy, and visual cognitive games in one offline tool.',
    points: [
      ['TCS NQT-Style Pattern Mocks', 'Practice Foundation and Advanced aptitude pacing under zero negative marking—mirroring the exact screening tempo.'],
      ['Built-In Squared-Paper Rough Sheet', 'Work out trains, ratios, and seating clues directly on screen with pen, eraser, and undo controls.'],
      ['Cognitive Game Readiness', 'Worlds like Recall, Labyrinths, Geometry, and Sequences directly sharpen the memory and spatial logic tested in Accenture and Capgemini games.'],
      ['Learn From Mistakes Queue', 'Every missed or hinted item returns automatically for focused review before drive day.']
    ],
    recommended: [['30-Day Placement Plan', './blog/30-day-placement-aptitude-study-plan.html'], ['TCS Ninja vs Digital vs Prime', './compare/tcs-ninja-vs-digital-vs-prime.html'], ['ATS Resume Fixes', './blog/ats-fresher-resume-mistakes-placements.html']]
  },
  {
    slug: 'for-bank-ssc-aspirants',
    eyebrow: 'For SSC, IBPS, SBI, CAT, GATE & Railways',
    color: 'quant',
    title: 'DailyReasoning for Competitive Exam Aspirants: Speed, Accuracy & Calm',
    seoTitle: 'DailyReasoning for SSC CGL, IBPS PO, CAT & GATE Aspirants | DailyReasoning',
    description: 'Offline timed aptitude mocks modeled on SSC CGL, IBPS PO, CAT, RRB Group D, and GATE GA—with real negative-marking math and mistake tracking.',
    keywords: 'SSC CGL offline practice app, IBPS PO reasoning app, CAT aptitude puzzle app, competitive exam preparation offline',
    lead: 'Competitive exams punish distractions and careless slips. DailyReasoning pairs official-pattern aptitude cores with 3-tier chapter drills (Basics, Exam, Speed), formula sheets, and Mind DNA skill snapshots—so spare commute minutes actually move your score.',
    points: [
      ['Verified Exam-Pattern Cores', 'Timed mocks aligned with SSC CGL Tier 1, IBPS PO Prelims, CAT, RRB Group D, and GATE GA—displaying real negative-marking impact.'],
      ['25 Core Aptitude Chapters (3 Tiers Each)', 'Move cleanly from untimed Basics to Exam level and 4-minute Speed sprints across Quant, Logic, Verbal, and DI.'],
      ['Mind DNA Weak-Topic Radar', 'See accuracy, clean no-hint solves, difficulty, and pacing across six reasoning areas so you stop revising chapters you already know.'],
      ['Zero Ad-Spam Distractions', 'Core practice runs offline with zero popups interrupting a timed calculation block.']
    ],
    recommended: [['Negative Marking Calculator', './tools/negative-marking-calculator.html'], ['How Normalization Works', './blog/how-normalization-works-ssc-rrb-ibps.html'], ['Exam Benchmarks Table', './benchmarks/index.html']]
  },
  {
    slug: 'for-seniors-brain-training',
    eyebrow: 'For Adults & Seniors (50+)',
    color: 'visual',
    title: 'DailyReasoning for Seniors: Calm Daily Puzzles Built for Comfort',
    seoTitle: 'DailyReasoning for Seniors: Accessible Offline Brain Puzzles | DailyReasoning',
    description: 'Five-minute daily logic, word, and memory workouts with large text (1.3×), high contrast, bigger touch targets, color-vision support, and read-aloud.',
    keywords: 'brain puzzle app for seniors, accessible offline Sudoku word games, daily memory puzzles large text, ad-free gentle brain games',
    lead: 'Good brain puzzles should be relaxing to read, easy to tap, and free of flashing timers. DailyReasoning includes dedicated Senior Comfort accessibility controls and a calm Five-Minute Mind routine designed for daily enjoyment.',
    points: [
      ['Senior Comfort One-Tap Preset', 'Switches on larger readable typography (up to 1.3× scale), high-contrast lines, and ≥50 px touch targets in a single tap.'],
      ['Relaxed Untimed Mode', 'Turn off countdown timers anytime so Sudoku, word chains, matching pairs, and pattern grids feel enjoyable, not stressful.'],
      ['Color-Vision & Voice Support', 'Includes deuteranopia/tritanopia-friendly palettes, symbol coding labels, and adjustable-speed text-to-speech read-aloud.'],
      ['100% Private Local Storage', 'No email signup, no public leaderboards, and no personal data sent to developer servers.']
    ],
    recommended: [['About DailyReasoning', './about.html'], ['Privacy & Local-Only Design', './privacy.html'], ['Frequently Asked Questions', './faq/index.html']]
  }
];

export const TRUST_PAGES = [
  {
    slug: 'editorial-policy',
    title: 'Editorial Policy & Fact-Checking Standards',
    seoTitle: 'Editorial Policy & Fact-Checking Standards | DailyReasoning',
    description: 'How DailyReasoning researches exam patterns, verifies mathematical formulas, attributes approximate statistics, prevents misleading claims, and handles corrections.',
    lead: 'Competitive exam rules and placement patterns change every year. Here is how MRAPPS keeps guides, calculators, and formula sheets accurate, readable, and transparent.',
    sections: [
      {
        h: '1. Official Sources First',
        p: 'Exam patterns, marks splits, sectional timers, and negative-marking rules are checked directly against conducting-body portals (ssc.gov.in, ibps.in, sbi.co.in, iimcat.ac.in, upsc.gov.in, cuet.nta.nic.in, gate2026.iitg.ac.in, xatonline.in, snaptest.org, and TCS iON) before publication. Where coaching estimates or rolling-cycle figures are shown—such as applicant counts, revised vacancies, or approximate CTC bands—we mark them plainly as approximate and note that official bulletins take priority.'
      },
      {
        h: '2. Mathematical Verification',
        p: 'Every formula sheet entry and worked MCQ solution is derived from first principles and checked numerically (often with two independent paths—such as both multiplier factors and direct arithmetic) before going live. No third-party question banks or copyrighted test PDFs are copied.'
      },
      {
        h: '3. Plain-Language Writing Standard',
        p: 'We avoid inflated hype, filler introductions, fake testimonials, and invented Play Store ratings. Guides aim to answer the student’s exact question cleanly in the first paragraph, back recommendations with concrete numbers, and note honest trade-offs.'
      },
      {
        h: '4. Update Dates & Correction Policy',
        p: 'Every blog article, exam guide, and tool displays its last updated date. When a board revises a pattern—such as SSC’s shift to Equipercentile Normalization or IBPS PO’s revised Prelims mark split—we update the affected guide, comparison table, calculator preset, and sitemap together. Readers can report typos or updates via DailyReasoning → Settings → Help & Support.'
      },
      {
        h: '5. Independence & No Fake Endorsements',
        p: 'DailyReasoning by MRAPPS is an independent learning app and informational website. We are not affiliated with SSC, IBPS, SBI, IIMs, IITs, NTA, UPSC, RRB, TCS, Infosys, Wipro, Accenture, or Capgemini. All company and exam names appear strictly for factual educational reference.'
      }
    ]
  },
  {
    slug: 'methodology',
    title: 'Methodology: Formulas, Break-Even Math & Mind DNA',
    seoTitle: 'Methodology: Exam Math, Calculators & Mind DNA | DailyReasoning',
    description: 'Exact mathematical formulas behind our Negative Marking Calculator, Exam Time Budget tool, Equipercentile examples, and DailyReasoning’s 6-axis Mind DNA radar.',
    lead: 'This page documents the exact formulas and assumptions used across our website tools and inside the DailyReasoning Android/PWA app.',
    sections: [
      {
        h: '1. Negative Marking & Guessing Expected Value (EV)',
        p: 'For an exam awarding +P marks per correct answer and deducting −N marks per wrong answer across K total options: Net Score = (Correct × P) − (Wrong × N). Break-Even Accuracy = N ÷ (P + N). Blind-guess Expected Value = (1 ÷ K) × P − ((K − 1) ÷ K) × N. A 50/50 eliminated guess yields 0.5 × P − 0.5 × N. Remember that zero-penalty tests (N = 0) always yield positive expected value on every unanswered question.'
      },
      {
        h: '2. Exam Time Budget & Bailout Formula',
        p: 'Average seconds per question across the full paper = (Minutes × 60) ÷ Total Questions. Adjusted pace for selective attempts = (Minutes × 60) ÷ Target Attempts. Our Pass 1 / Pass 2 / Pass 3 split allocates 42% / 40% / 18% of available minutes so easy questions are secured before medium setups and hard puzzles. Suggested bailout threshold sits around 72% of target pace per question.'
      },
      {
        h: '3. How DailyReasoning Verifies Its 1,200 Puzzles & Question Banks',
        p: 'Automated checks inside the app repository (`validate.mjs`, `validate-content.mjs`, and `question-supply-test.mjs`) run deterministic solver verification on all 1,200 campaign puzzles across 84 mechanics, confirm unique answers on number-grid puzzles, and cross-check generated math answers with secondary calculations.'
      },
      {
        h: '4. What Mind DNA Measures (and What It Does Not)',
        p: 'Inside the app, Mind DNA plots six practice areas: Math & Numbers, Words & Language, Focus & Speed, Visual & Patterns, Logic & Reasoning, and Memory & Strategy. Scores reflect in-game accuracy, clean no-hint clears, star rating, difficulty, and pacing. Mind DNA is strictly a personal practice guide—it is not an IQ score, standardized psychological test, or medical diagnosis.'
      }
    ]
  }
];
