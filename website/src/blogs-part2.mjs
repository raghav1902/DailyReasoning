// Blogs 7–12: Study plans, exam comparisons, shortcuts, puzzles, mock analysis, and mindset.
export const BLOGS_PART_2 = [
  {
    slug: '30-day-placement-aptitude-study-plan',
    title: '30-Day Placement & Aptitude Study Plan (Day-by-Day Roadmap)',
    seoTitle: '30-Day Placement Aptitude Study Plan & Roadmap | DailyReasoning',
    description: 'Only one month left for TCS NQT, Infosys, Wipro, or campus placements? Follow this structured 30-day aptitude, reasoning & verbal roadmap with daily targets.',
    keywords: '30 day aptitude study plan, placement preparation roadmap 30 days, TCS NQT 30 day plan, how to prepare aptitude in one month, daily aptitude routine',
    category: 'Placements',
    color: 'subjects',
    readTime: '8 min read',
    published: '2026-12-24',
    updated: '2026-12-28',
    featured: false,
    quickAnswer: 'To prepare for placement aptitude in 30 days, dedicate 60–90 minutes daily across four weekly sprints: Week 1 builds Number System, Percentages, Ratios & Verbal basics; Week 2 tackles Profit/Loss, Time & Work, TSD & Reasoning puzzles; Week 3 adds P&C, Probability, DI & sectional timers; and Week 4 runs full-length TCS NQT-style mocks plus error-log revision.',
    takeaways: [
      'A focused 30-day plan covers every high-weightage campus placement chapter cleanly at 60–90 min/day.',
      'Week 1–2 prioritize accuracy and formula fluency; Week 3–4 shift to strict timers and mock patterns.',
      'Save Days 27–30 strictly for revision, formula sheets, and confidence-building mock reviews.',
      'Pair this plan with DSA practice and Core CS notes from our Best Placement Websites guide.'
    ],
    sections: [
      {
        id: 'roadmap-table',
        heading: 'The 4-Week Placement Aptitude Roadmap',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Days</th><th>Quantitative Aptitude</th><th>Reasoning &amp; Verbal</th><th>Daily Drill</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Days 1–3</strong></td><td>Number System, Divisibility, HCF &amp; LCM</td><td>Number &amp; Letter Series, Coding-Decoding</td><td>20 untimed Q + formula notes</td></tr>
                <tr><td><strong>Days 4–7</strong></td><td>Percentages, Ratios, Averages &amp; Ages</td><td>Grammar (SVA, Tenses), Synonyms/Antonyms</td><td>25 Q + 1 short RC passage</td></tr>
                <tr><td><strong>Days 8–10</strong></td><td>Profit, Loss, Discount &amp; SI/CI</td><td>Blood Relations, Directions &amp; Ranking</td><td>25 Q mixed with Week 1</td></tr>
                <tr><td><strong>Days 11–14</strong></td><td>Time &amp; Work, Pipes, TSD (Trains &amp; Boats)</td><td>Syllogisms, Seating &amp; Para-Jumbles</td><td>30 Q (start light timers)</td></tr>
                <tr><td><strong>Days 15–18</strong></td><td>Mixtures, Algebra, Mensuration (2D/3D)</td><td>Data Sufficiency, Visual &amp; Mirror Logic</td><td>2 timed 20-min sets</td></tr>
                <tr><td><strong>Days 19–22</strong></td><td>Permutations, Combinations &amp; Probability</td><td>Data Interpretation (Tables, Pies, Bars)</td><td>Full sectional mocks + log</td></tr>
                <tr><td><strong>Days 23–26</strong></td><td>Weak-topic revision + speed math drills</td><td>Full Verbal &amp; Reasoning timed sets</td><td>2 full placement mocks</td></tr>
                <tr><td><strong>Days 27–30</strong></td><td>Formula sheets + Error Book re-solve</td><td>1 light mock (Day 28) + rest before drive</td><td>No brand-new chapters!</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'daily-session',
        heading: 'How to Structure Each 75-Minute Session',
        html: `
          <ol>
            <li><strong>First 10 minutes — Warm-up:</strong> Recall yesterday's 3 key formulas + run 5 quick calculation drills (fraction-to-%, squares, or EJOTY codes).</li>
            <li><strong>Next 25 minutes — Learn + Worked Examples:</strong> Study 1 focused chapter in DailyReasoning or <a href="../formulas/index.html">our formula sheets</a>.</li>
            <li><strong>Next 30 minutes — Active Problem Set:</strong> Solve 15–20 mixed MCQs on your rough sheet without peeking at solutions.</li>
            <li><strong>Final 10 minutes — Log Mistakes:</strong> Record any missed formula or reading slip so you review it automatically on Day 7, 14, and 28.</li>
          </ol>
        `
      },
      {
        id: 'staying-consistent',
        heading: 'If You Miss a Day, Don’t Quit the Plan',
        html: `
          <p>College assignments and lab submissions happen. If you miss Tuesday, do a 10-minute streak session instead of trying to cram 3 hours on Wednesday. Consistency wins campus placement seasons.</p>
          <p>Looking for coding and Core CS resources to pair alongside this? Check <a href="./best-websites-for-campus-placements.html">Best Websites for Campus Placements</a> and the <a href="../exams/tcs-nqt.html">TCS NQT Exam Guide</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Is 30 days enough to clear placement aptitude rounds?', a: 'Yes, if you stay consistent for 60–90 minutes daily and focus on high-weightage chapters first (Percentages, Ratios, TSD, Time & Work, Number System, Series, Syllogisms, RC, and basic P&C/Probability).' },
      { q: 'Do service-based companies ask advanced geometry or calculus?', a: 'Rarely calculus. Most placement drives stick to 10th-level arithmetic, basic algebra, probability, counting, elementary geometry/mensuration, and analytical reasoning. Focus on accuracy and speed over obscure Olympiad tricks.' }
    ]
  },
  {
    slug: 'ssc-cgl-vs-ibps-po-vs-cat-aptitude-guide',
    title: 'SSC CGL vs IBPS PO vs CAT: Aptitude Pattern & Strategy Compared',
    seoTitle: 'SSC CGL vs IBPS PO vs CAT: Exam Pattern & Strategy | DailyReasoning',
    description: 'Side-by-side comparison of SSC CGL Tier 1, IBPS PO Prelims, and CAT exam patterns, negative marking, question depth, speed vs logic focus, and prep overlap.',
    keywords: 'SSC CGL vs IBPS PO vs CAT, difference between SSC and bank exam, CAT vs SSC CGL difficulty, competitive exams comparison India, prepare SSC and bank together',
    category: 'Exams',
    color: 'quant',
    readTime: '7 min read',
    published: '2026-12-25',
    updated: '2026-12-28',
    featured: false,
    quickAnswer: 'SSC CGL rewards formula fluency and fast Advanced Math (Geometry, Algebra, Trig) in 15-minute Tier 1 sprints. IBPS PO rewards rapid Data Interpretation, Speed Math, and complex Seating Puzzles in strict 20-minute sections. CAT gives more time per question (40 min/section) but tests deeper conceptual reasoning in VARC, DILR sets, and Arithmetic/Algebra.',
    takeaways: [
      'Roughly 55–65% of core Arithmetic, basic Reasoning, and English overlap across all three exams.',
      'SSC CGL demands Advanced Math (Geometry/Trig/Mensuration); IBPS demands Puzzles & DI; CAT demands deep logic.',
      'You can prepare SSC + Bank together only if you explicitly schedule separate slots for Advanced Math vs Puzzles/DI.',
      'Check exact updated marking rules on each dedicated exam guide before starting mocks.'
    ],
    sections: [
      {
        id: 'head-to-head',
        heading: 'Side-by-Side Exam Pattern Comparison',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Factor</th><th><a href="../exams/ssc-cgl.html">SSC CGL Tier 1</a></th><th><a href="../exams/ibps-po.html">IBPS PO Prelims</a></th><th><a href="../exams/cat.html">CAT</a></th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Total Q / Marks</strong></td><td>100 Q / 200 M</td><td>100 Q / 100 M</td><td>68 Q / 204 M</td></tr>
                <tr><td><strong>Total Duration</strong></td><td>60 min (15 min/sec)</td><td>60 min (20 min/sec)</td><td>120 min (40 min/sec)</td></tr>
                <tr><td><strong>Negative Marking</strong></td><td>+2 / −0.50</td><td>+1 / −0.25</td><td>+3 / −1 MCQ (0 TITA)</td></tr>
                <tr><td><strong>Avg Speed Needed</strong></td><td>~36 sec / Q</td><td>~34–40 sec / Q</td><td>~100–109 sec / Q</td></tr>
                <tr><td><strong>Core Challenge</strong></td><td>Advanced Math + speed + GA</td><td>DI, Arithmetic &amp; Puzzles</td><td>Deep logic, RC &amp; set selection</td></tr>
                <tr><td><strong>Extra Stages</strong></td><td>Tier 2 (merit) + Typing/DEST</td><td>Mains + Descriptive + Interview</td><td>WAT / GD / Personal Interview</td></tr>
              </tbody>
            </table>
          </div>
          <p class="muted" style="font-size:0.88rem">Patterns reflect verified 2025–2026 structures; always confirm final details with official SSC, IBPS, and IIM notifications.</p>
        `
      },
      {
        id: 'how-to-pick',
        heading: 'Which Exam Fits Your Strengths Best?',
        html: `
          <ul>
            <li><strong>Pick SSC CGL if:</strong> You enjoy clean formula-based math (triangles, identities, trigonometry), quick GK/static facts, and repeatable question styles.</li>
            <li><strong>Pick IBPS / SBI PO if:</strong> You thrive under fast numerical estimation, enjoy untangling multi-clue seating/floor puzzles, and want predictable yearly hiring cycles.</li>
            <li><strong>Pick CAT if:</strong> You are a strong reader who prefers fewer, trickier, brain-bending problems over high-volume calculation sprints—and you want top MBA programs.</li>
          </ul>
        `
      },
      {
        id: 'combined-prep',
        heading: 'Can You Prepare for Two of Them Together?',
        html: `
          <p>Yes—build a shared foundation first (Percentages, Ratios, TSD, Time &amp; Work, Reading Comprehension, Grammar, Syllogisms). Then add two dedicated divergence blocks each week: e.g., <strong>3 hours of Geometry/Trig</strong> for SSC CGL alongside <strong>3 hours of DI Caselets &amp; Seating Puzzles</strong> for IBPS PO.</p>
          <p>Explore all 29 exam hubs on our <a href="../exams/index.html">Exams Information Hub</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Which is harder: SSC CGL, IBPS PO, or CAT?', a: 'Conceptually, CAT has the highest question depth and reading complexity. Speed-wise, IBPS PO Prelims and SSC CGL Tier 1 are intensely competitive because you get under 40 seconds per question and high cutoffs require both speed and near-perfect accuracy.' },
      { q: 'Does preparing for CAT automatically clear SSC CGL and Bank PO?', a: 'Not automatically. CAT builds strong Arithmetic, Logic, and Reading skills, which help hugely—but you still need to practice SSC-specific speed formulas (Trig/Mensuration/GA) or Bank-specific high-speed DI, Simplification, and Floor Puzzles.' }
    ]
  },
  {
    slug: 'mental-math-shortcuts-for-competitive-exams',
    title: '15 Mental Math Shortcuts That Actually Save Time in Exams',
    seoTitle: '15 Mental Math Shortcuts for Competitive Exams | DailyReasoning',
    description: 'Skip gimmicks. Master 15 practical mental math tricks for percentages, squares, 5/18 speed conversions, fractions, CI–SI differences, and multiplication.',
    keywords: 'mental math shortcuts for exams, fast calculation tricks aptitude, vedic math tricks competitive exams, percentage shortcut tricks, speed math IBPS SSC',
    category: 'Shortcuts',
    color: 'quant',
    readTime: '7 min read',
    published: '2026-12-25',
    updated: '2026-12-28',
    featured: false,
    quickAnswer: 'The best exam math shortcuts are reliable, easy to verify, and work on real exam numbers: swap percentages (x% of y = y% of x), use fraction equivalents (12.5% = 1/8), square numbers ending in 5 with n(n+1)25, convert km/h to m/s with ×5/18, and compute 2-year CI−SI directly as P×(r/100)².',
    takeaways: [
      'Avoid obscure tricks that only work on magic numbers like 9999—you forget them under stress.',
      'Reversing percentages (16% of 25 = 25% of 16 = 4) works instantly on dozens of word problems.',
      'The LCM unit method eliminates messy fractions from Time & Work and Pipes problems.',
      'Practice 5 minutes daily until shortcuts feel automatic, not forced.'
    ],
    sections: [
      {
        id: 'percentage-tricks',
        heading: 'Percentage & Ratio Shortcuts (1–5)',
        html: `
          <ol>
            <li><strong>Percentage Swap:</strong> <code>x% of y = y% of x</code>. Example: <code>16% of 25 = 25% of 16 = 4</code>.</li>
            <li><strong>Break into 10%, 5%, 1%:</strong> Find <code>17% of 420</code> → <code>42 + 21 + 8.4 = 71.4</code>.</li>
            <li><strong>Fraction Equivalents:</strong> Replace <code>12.5% → 1/8</code>, <code>16.67% → 1/6</code>, <code>14.28% → 1/7</code>, <code>37.5% → 3/8</code>, <code>66.67% → 2/3</code>.</li>
            <li><strong>Equal +r% and −r% Change:</strong> Always results in a net loss of <code>−(r² / 100)%</code>. Example: +20% then −20% = <strong>−4%</strong> (never 0%!).</li>
            <li><strong>Offsetting Price Jump:</strong> If price rises by <code>r%</code>, cut consumption by <code>r / (100 + r) × 100%</code> to keep spend constant. (+25% price → 25/125 = 20% drop.)</li>
          </ol>
        `
      },
      {
        id: 'multiplication-squares',
        heading: 'Fast Multiplication & Squares (6–10)',
        html: `
          <ol start="6">
            <li><strong>Square numbers ending in 5:</strong> Compute <code>n(n+1)</code> and attach <code>25</code>. Example: <code>75² → 7×8 = 56 → 5625</code>.</li>
            <li><strong>Multiply by 5:</strong> Halve the number and add a zero (or move decimal right). <code>468 × 5 = 2340</code>.</li>
            <li><strong>Multiply by 25:</strong> Divide by 4, then multiply by 100. <code>64 × 25 = 1600</code>.</li>
            <li><strong>Difference of squares:</strong> When two numbers sit equally around a round base, use <code>(a+b)(a−b) = a² − b²</code>. Example: <code>48 × 52 = 50² − 2² = 2496</code>.</li>
            <li><strong>Multiply by 11 (2-digit):</strong> Sum the digits and place in the middle: <code>53 × 11 → 5 (5+3) 3 = 583</code> (carry if sum ≥ 10).</li>
          </ol>
        `
      },
      {
        id: 'word-problem-shortcuts',
        heading: 'Word-Problem Time Savers (11–15)',
        html: `
          <ol start="11">
            <li><strong>Speed Anchor Pairs:</strong> <code>× 5/18</code> converts km/h → m/s. Lock in <code>36→10</code>, <code>54→15</code>, <code>72→20</code>, <code>90→25 m/s</code>.</li>
            <li><strong>2-Year CI − SI Difference:</strong> Skip calculating CI and SI separately. Use <code>Δ₂ = P × (r/100)²</code>.</li>
            <li><strong>LCM Unit Method (Time &amp; Work):</strong> If A takes 12 days and B takes 18 days, set Total Work = <code>LCM(12,18) = 36 units</code>. Rates are <code>3</code> and <code>2</code> units/day → together = <code>36/5 = 7.2 days</code>.</li>
            <li><strong>Average Speed (equal distance):</strong> <code>2ab / (a + b)</code>—never <code>(a+b)/2</code>.</li>
            <li><strong>Pie Chart Angle ↔ %:</strong> Remember <code>1% = 3.6°</code> (and <code>10% = 36°</code>, <code>25% = 90°</code>).</li>
          </ol>
          <p>Want the full printable reference? Open our <a href="../formulas/quantitative-aptitude-formulas.html">Quantitative Aptitude Formula Sheet</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Are mental math shortcuts safe to use under exam pressure?', a: 'Simple, universal shortcuts (fraction equivalents, percentage swap, LCM method, difference of squares) are very reliable and reduce arithmetic slips. Avoid fragile tricks that require memorizing 10 exceptions.' },
      { q: 'How long does it take to build fast calculation speed?', a: 'With 10 minutes of daily mental math drills—like computing percentages of daily bills or playing DailyReasoning Quick Count and Number Lattice puzzles—most learners notice a clear jump within 2 to 3 weeks.' }
    ]
  },
  {
    slug: 'how-to-solve-logical-reasoning-puzzles-faster',
    title: 'How to Solve Logical Reasoning & Seating Puzzles 2x Faster',
    seoTitle: 'How to Solve Logical Reasoning & Seating Puzzles Faster | DailyReasoning',
    description: 'Stop rewriting clues ten times. Learn the fixed-anchor method, shorthand notation, case-elimination branching, and common traps for seating & floor puzzles.',
    keywords: 'how to solve seating arrangement faster, logical reasoning puzzle tricks, bank exam puzzle strategy, syllogism tricks, floor puzzle shorthand',
    category: 'Reasoning',
    color: 'logic',
    readTime: '7 min read',
    published: '2026-12-26',
    updated: '2026-12-28',
    featured: false,
    quickAnswer: 'To solve logical reasoning puzzles 2x faster, read clues once while writing compact visual shorthand, lock definite ("anchor") clues into a grid first, link related clues into one chain, run at most two parallel cases side-by-side instead of erasing, and verify every constraint once at the end before answering the 4–5 linked questions.',
    takeaways: [
      'Never draw one messy diagram and keep erasing it—run Case 1 and Case 2 cleanly side by side.',
      'Start with definite facts (exact position/floor/edge), never vague "either/or" statements.',
      'Consistent shorthand symbols (→, ≠, +, −) cut clue-rereading time in half.',
      'Always spend 10 seconds double-checking your solved grid against every negative clue.'
    ],
    sections: [
      {
        id: 'anchor-first',
        heading: '1. Start With Definite Anchors, Not Loose Clues',
        html: `
          <p>Beginners read sentence 1 and immediately try to place it. Often sentence 1 says something fuzzy like "A sits second to the right of B," creating 8 possibilities. Scan the whole clue block first and drop in:</p>
          <ul>
            <li>Exact ends or floors (<em>"P lives on floor 4"</em>, <em>"T sits at the extreme left end"</em>)</li>
            <li>Blocks of maximum span (<em>"Three people sit between M and N"</em> inside a 7-person row!)</li>
            <li>Facing direction locks (remember: facing <strong>South/Outward</strong> flips your Left and Right!)</li>
          </ul>
        `
      },
      {
        id: 'shorthand-system',
        heading: '2. Use a Tiny Shorthand System',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Clue Meaning</th><th>Fast Shorthand</th></tr>
              </thead>
              <tbody>
                <tr><td>A sits 2nd to the right of B</td><td><code>B _ A</code> (facing North)</td></tr>
                <tr><td>Two people between X and Y</td><td><code>X _ _ Y</code> (draw arrow both ways if order unknown)</td></tr>
                <tr><td>C is NOT next to D</td><td><code>C ≠ adj D</code> (strike it out once verified)</td></tr>
                <tr><td>Male / Female (Blood relations)</td><td><code>M+ / F−</code>, couple <code>A=B</code>, vertical line for generations</td></tr>
                <tr><td>Floor puzzle direction</td><td>Number floors top-down (8 to 1) in a fixed column</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'parallel-cases',
        heading: '3. Branch Into 2 Clean Cases Instead of Erasing',
        html: `
          <p>When a clue leaves exactly two possible placements (say M on Floor 2 or Floor 5), draw <strong>two tiny columns immediately</strong> and test both in parallel. The wrong case almost always collides with a negative clue within 20–30 seconds—saving you the pain of rebuilding from scratch.</p>
        `
      },
      {
        id: 'logic-traps',
        heading: '4. Watch Out for Classic Reasoning Traps',
        html: `
          <ul>
            <li><strong>Syllogisms:</strong> "All A are B" never implies "All B are A". Always draw the minimum-overlap Venn diagram first, then test possible counterexamples.</li>
            <li><strong>Line ranking:</strong> Total people = <code>Left + Right − 1</code> (never forget to subtract 1 so the anchor person isn't double-counted).</li>
            <li><strong>Mirror clocks &amp; shadows:</strong> Morning (AM) sun is in the East, so shadows fall West; evening (PM) shadows fall East. Draw the facing arrow before naming Left or Right.</li>
          </ul>
          <p>Bookmark our <a href="../formulas/logical-reasoning-cheat-sheet.html">Logical Reasoning Cheat Sheet</a> for instant revision, and train pattern fluency daily with DailyReasoning's Deduction, Grids, and Recall worlds.</p>
        `
      }
    ],
    faqs: [
      { q: 'Why do I get stuck on Bank Prelims seating puzzles?', a: 'Usually because you read the paragraph repeatedly without converting clues into a shorthand list, or you miss a single word like "facing the center vs outward" or "immediate neighbor". Always note the facing rule in bold above your diagram.' },
      { q: 'How many puzzles should I practice daily to get fast?', a: 'Solve 3 to 4 varied timed puzzles daily (one linear, one circular/square, one floor/box) rather than 15 of the same type once a week. Time yourself and note which clue broke each grid.' }
    ]
  },
  {
    slug: 'mock-test-analysis-error-log-method',
    title: 'How to Analyze Mock Tests Properly (The Error-Log Method)',
    seoTitle: 'How to Analyze Mock Tests: The 4-Bucket Error-Log Method | DailyReasoning',
    description: 'Taking mocks without reviewing them wastes hours. Learn the 60-minute post-mock analysis workflow, 4-bucket Error Log, and weekly re-attempt routine.',
    keywords: 'how to analyze mock tests, mock test error log method, mistake notebook competitive exams, how to improve mock test score, post mock review',
    category: 'Exam Strategy',
    color: 'visual',
    readTime: '6 min read',
    published: '2026-12-26',
    updated: '2026-12-28',
    featured: false,
    quickAnswer: 'Analyze every mock test within 24 hours by spending 45–60 minutes sorting every wrong, skipped, and slow question into 4 buckets: Concept Gap, Silly Slip, Time Trap, or Lucky Guess. Record the exact fix—not the whole solution—in a Mistake Notebook, and re-attempt all missed questions untimed every Sunday.',
    takeaways: [
      'A 1-hour mock test without a 1-hour analysis is basically cardio without tracking your pace.',
      'Re-attempt missed questions yourself BEFORE reading the written solution.',
      'Don’t ignore correct answers that took 2.5× too long—those slow wins choke your time budget.',
      'Review your Mistake Notebook for 20 minutes right before your next mock.'
    ],
    sections: [
      {
        id: 'four-buckets',
        heading: 'Sort Every Non-Perfect Question Into 4 Buckets',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Bucket</th><th>What Happened</th><th>Your Action</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1. Concept Gap</strong></td><td>Didn't know the formula, rule, or setup</td><td>Revise chapter notes + solve 10 practice Qs that week</td></tr>
                <tr><td><strong>2. Silly Slip</strong></td><td>Misread question, wrong unit, sign/calc error</td><td>Tag trigger (Type A/B/C) inside your checklist</td></tr>
                <tr><td><strong>3. Time Trap</strong></td><td>Got it right (or skipped) after 2–3× target time</td><td>Compare your path vs the faster solution method</td></tr>
                <tr><td><strong>4. Lucky Guess</strong></td><td>Correct answer, unsure why other options failed</td><td>Treat like a Concept Gap—never count lucky marks</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'workflow',
        heading: 'The 60-Minute Post-Mock Routine',
        html: `
          <ol>
            <li><strong>Step 1 (10 min) — Scan metrics:</strong> Write down Score, Accuracy %, Time per section, and Top 2 weak topics.</li>
            <li><strong>Step 2 (25 min) — Blind re-attempt:</strong> Re-solve wrong and unattempted questions <em>without</em> looking at answers. Notice how many you actually knew!</li>
            <li><strong>Step 3 (15 min) — Check faster paths:</strong> Read official solutions even on questions you solved slowly to grab cleaner shortcuts.</li>
            <li><strong>Step 4 (10 min) — Update Error Log:</strong> Write 1 concise line per error: <em>Topic → Mistake → 1-line Rule</em>.</li>
          </ol>
          <div class="tip-box"><strong>In DailyReasoning:</strong> Every question you miss or need a hint on automatically feeds into the <strong>Learn From Mistakes</strong> review queue—so your re-attempt loop happens without maintaining spreadsheets if you prefer.</div>
        `
      },
      {
        id: 'score-plateau',
        heading: 'How to Break Through a Stubborn Score Plateau',
        html: `
          <p>When your score stalls around the same mark for 3–4 mocks straight, check your Error Log counts. If 60% of losses are <strong>Silly Slips</strong>, stop reading new chapters—switch to strict accuracy drills. If 60% are <strong>Concept Gaps</strong> in two specific chapters, pause full mocks for 4 days and rebuild those chapters properly.</p>
        `
      }
    ],
    faqs: [
      { q: 'Should I analyze a mock test immediately after finishing it?', a: 'Take a 15–30 minute break to clear your head, then analyze it the same day while you still remember why you chose each wrong option or skipped a tough puzzle.' },
      { q: 'What should I write in a mock test mistake notebook?', a: 'Keep entries ultra short: Date, Topic, Why I missed it (1 phrase), and The Fix/Formula (1 sentence). Long copied paragraphs rarely get revised before exam day.' }
    ]
  },
  {
    slug: 'beat-exam-anxiety-and-stay-calm',
    title: 'How to Beat Exam Anxiety and Avoid Blanking Out in the Test Hall',
    seoTitle: 'How to Beat Exam Anxiety & Avoid Blanking Out | DailyReasoning',
    description: 'Mind goes blank when the timer starts? Use these practical, grounded techniques—box breathing, test-day scripts, simulation mocks, and first-5-minute routines.',
    keywords: 'how to beat exam anxiety, avoid blanking out in exam, exam stress tips for students, stay calm during competitive exams, test anxiety tips',
    category: 'Focus',
    color: 'puzzles',
    readTime: '6 min read',
    published: '2026-12-27',
    updated: '2026-12-28',
    featured: false,
    quickAnswer: 'To stop exam anxiety and blanking out, desensitize your nervous system with realistic timed mocks at the same hour as your exam, lock down the night-before logistics so morning brings zero surprises, use 4-4-4-4 box breathing if your heart races, and deliberately pick 2 easy warm-up questions in the first 3 minutes to break initial panic.',
    takeaways: [
      'Mild nerves actually sharpen alertness—the goal is steadiness, not total numbness.',
      'Blanking out is usually temporary adrenaline narrowing working memory; a slow exhale resets it in ~30 seconds.',
      'Your first 3 minutes set the emotional tone of the entire paper—start with guaranteed easy wins.',
      'Avoid doom-scrolling Telegram/WhatsApp groups the night before or morning of the exam.'
    ],
    sections: [
      {
        id: 'why-blank-out',
        heading: 'Why Your Mind Goes Blank (Even When You Prepared Well)',
        html: `
          <p>When a hard Question #1 shocks you on screen, stress hormones momentarily crowd out working memory—the exact scratchpad your brain needs to recall formulas and trace clues. That's why the answer magically pops back into your head walking out of the exam center.</p>
          <p>The fix isn't "don't care about the exam." It's giving your brain a <strong>simple mechanical script</strong> so panic never gets to drive.</p>
        `
      },
      {
        id: 'simulation-script',
        heading: 'Build Calm Through Realistic Practice',
        html: `
          <ul>
            <li><strong>Rehearse the exact clock:</strong> Sit at a desk (not lying in bed), use a physical pen + rough paper, and take timed sections without pausing for tea.</li>
            <li><strong>Practice recovering from an ugly start:</strong> Deliberately start a practice mock on your weakest topic once a week so your brain learns: <em>"Even if Question 1 looks awful, I calmly skip to Question 2."</em></li>
          </ul>
        `
      },
      {
        id: 'test-day-reset',
        heading: 'The First-5-Minute Exam Hall Protocol',
        html: `
          <ol>
            <li><strong>Before the screen unlocks:</strong> Do 3 rounds of <strong>4-4-4-4 box breathing</strong> (inhale 4s, hold 4s, exhale 4s, hold 4s). Longer exhales physically slow your heart rate.</li>
            <li><strong>When the timer starts:</strong> Ignore the question number. Scan quickly and grab <strong>two 20-second confidence builders</strong> first to prove to your brain that you are sharp today.</li>
            <li><strong>Mid-exam spike:</strong> If a tough question freezes you, drop your shoulders, look away from the monitor for 5 seconds, sip water if allowed, and click <em>Mark for Review &amp; Next</em>.</li>
          </ol>
        `
      },
      {
        id: 'night-before',
        heading: 'Night-Before & Morning Rules',
        html: `
          <ul>
            <li>Pack admit card, ID proof, pens, and water bottle by 8:00 PM—zero morning scrambling.</li>
            <li>Mute exam chat groups and "last-minute leaked pattern" videos. Comparison anxiety destroys sleep.</li>
            <li>Review one printed formula sheet lightly, eat a familiar meal (nothing too heavy or brand-new), and sleep on time.</li>
          </ul>
          <p>Combine this with our guides on <a href="./how-to-focus-more-on-exams.html">How to Stay More Focused on Exams</a> and <a href="./how-to-score-high-in-aptitude-exams.html">Scoring High in Aptitude Exams</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'What should I do if I blank out right in the middle of a math problem?', a: 'Stop staring at the stuck line. Drop the pen for 10 seconds, take two slow exhales, write down just the known numbers cleanly in a fresh box—or mark it for review and solve one simple question to restore working memory flow.' },
      { q: 'Is it okay to study lightly the morning of the exam?', a: 'Yes, skimming your own 1-page formula sheet or error triggers for 15–20 minutes is completely fine. Avoid solving hard timed mocks or learning anything new on exam morning.' }
    ]
  }
];
