// Deep-dive expansion modules for Blogs 1–5 (bringing each article to 1,550–1,900+ substantive words).
export const BLOG_DEPTH_1 = {
  'how-to-focus-more-on-exams': {
    sections: [
      {
        id: 'realistic-focus-schedule',
        heading: 'A Sample Full-Day Focus Schedule for Serious Aspirants',
        html: `
          <p>Knowing about 50/10 blocks is helpful, but executing them from morning to night is where most plans break down. Energy fluctuates naturally across the day, so assign the heaviest cognitive work—new Quantitative Aptitude chapters, multi-variable seating puzzles, or full-length mocks—to your sharpest window rather than forcing algebra late at night when willpower is empty.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Time Slot</th><th>Block Type</th><th>Exact Focus Task</th><th>Break Activity</th></tr></thead>
              <tbody>
                <tr><td><strong>7:00 – 7:50 AM</strong></td><td>Deep Block 1</td><td>Learn 1 high-weightage quant chapter + 8 worked examples</td><td>10 min walk + water (no phone)</td></tr>
                <tr><td><strong>8:00 – 8:50 AM</strong></td><td>Deep Block 2</td><td>20 mixed practice questions on paper (no peeking at notes)</td><td>10 min stretch + breakfast prep</td></tr>
                <tr><td><strong>10:00 – 11:00 AM</strong></td><td>Exam Simulation</td><td>Timed 60-min mock or 3 × 20-min sectional sprints</td><td>15 min off-screen reset</td></tr>
                <tr><td><strong>11:15 – 12:05 PM</strong></td><td>Analysis Block</td><td>Dissect every wrong, skipped, and slow question in Error Log</td><td>Lunch break (no exam chat groups)</td></tr>
                <tr><td><strong>4:00 – 4:50 PM</strong></td><td>Medium Block</td><td>2 Reading Comprehension passages + 15 grammar/para-jumble Qs</td><td>10 min balcony / eyes away</td></tr>
                <tr><td><strong>5:00 – 5:50 PM</strong></td><td>Puzzle Block</td><td>3–4 seating, floor, or blood-relation sets with timer</td><td>Evening exercise / brisk walk</td></tr>
                <tr><td><strong>8:00 – 8:30 PM</strong></td><td>Recall Wrap</td><td>Blank-page formula dump + Leitner Box 1 flashcards</td><td>Digital shutdown, sleep prep</td></tr>
              </tbody>
            </table>
          </div>
          <p>Notice that this entire plan totals roughly 5 hours and 40 minutes of genuine, distraction-free output—yet leaves real room for meals, physical movement, and full sleep. Aspirants who consistently execute 5.5 clean hours beat candidates sitting anxiously at a desk for 11 unfocused hours while toggling between Telegram channels and short videos.</p>
        `
      },
      {
        id: 'attention-traps-by-subject',
        heading: 'How to Fix Focus Loss in Specific Subjects',
        html: `
          <p>Concentration breaks differently depending on what you are studying. Use a targeted anchor for each exam pillar instead of forcing the exact same trick everywhere:</p>
          <ul>
            <li><strong>Reading Comprehension &amp; Verbal:</strong> Eyes gliding over lines without absorbing meaning is called regression. Use your finger or mouse pointer smoothly beneath each line, pause at every paragraph end, and summarize its main point in <strong>five words mentally</strong> ("critics reject subsidy model", "new battery doubles range"). That tiny check stops daydreaming instantly.</li>
            <li><strong>Quantitative Aptitude:</strong> Mental fatigue creeps in when you read a 4-line word problem twice without writing anything down. Start translating sentence 1 straight into short symbols on your rough sheet (<code>P = ?, r = 10%, Δ₂ = 45</code>). Physical writing locks attention onto the concrete problem.</li>
            <li><strong>Logical Reasoning &amp; Puzzles:</strong> Working memory overflows when you juggle six conditions mentally. Keep two clean columns—Placed Facts and Pending Clues—and cross out each constraint the instant you apply it.</li>
            <li><strong>Data Interpretation:</strong> Rows of dense percentages blur together after 15 minutes. Cover adjacent rows lightly with your rough-sheet edge or fingertip while extracting values so your eye never jumps to the wrong year or branch.</li>
          </ul>
        `
      },
      {
        id: 'three-day-focus-reset',
        heading: 'The 3-Day Focus Recovery Protocol (When You Feel Burnt Out)',
        html: `
          <p>If you have spent the last week staring blankly at pages, switching tabs every 4 minutes, and feeling constant guilt, pushing harder usually deepens the slump. Run this quick 3-day reset to rebuild momentum cleanly:</p>
          <ol>
            <li><strong>Day 1 — Cut Volume in Half, Double Cleanliness:</strong> Commit to just two 40-minute phone-free blocks in the morning. Stop completely afterward and spend the evening outdoors or sleeping early. Proving you can keep a small promise rebuilds focus confidence fast.</li>
            <li><strong>Day 2 — Practice Only Easy/Medium Wins:</strong> Solve one familiar topic and run a short 20-minute puzzle workout. Momentum thrives on crisp progress signals rather than beating your head against your hardest chapter all afternoon.</li>
            <li><strong>Day 3 — Return to Full Blocks With Strict Hygiene:</strong> Lock social apps during morning blocks, re-introduce one timed sectional mock, and log every distraction impulse on paper rather than acting on it.</li>
          </ol>
        `
      }
    ],
    faqs: [
      { q: 'What should I do when my eyes keep drifting off the computer screen during CBT mocks?', a: 'Blink deliberately for 3 seconds, glance at a distant wall point for 5 seconds, re-anchor the last sentence of the question using your mouse cursor, and write down the exact known numbers on your rough sheet. Micro-breaks of 5 seconds recover focus far faster than re-reading the same blurred sentence four times.' },
      { q: 'Does caffeine help exam focus or hurt it?', a: 'One moderate cup of coffee or tea 45 minutes before a morning study block can sharpen alertness. Heavy caffeine late in the afternoon wrecks deep sleep, and high doses right before an exam often worsen racing thoughts and careless reading slips. Test your exact caffeine routine during mocks—never experiment on exam day.' }
    ]
  },
  'how-to-save-time-in-competitive-exams': {
    sections: [
      {
        id: 'worked-speed-examples',
        heading: '5 Worked Examples: Textbook Way vs Exam-Hall Fast Way',
        html: `
          <p>Speed tactics only click when you compare the slow textbook path directly against the shortcut side-by-side. Notice how every fast approach removes unnecessary multi-digit multiplication:</p>
          <ol>
            <li><strong>Successive Percentage Change:</strong> A price increases 20% then drops 25%. <em>Slow way:</em> assume 100 → 120 → compute 25% of 120 = 30 → 90. <em>Fast way:</em> multiply clean fractions directly: <code>6/5 × 3/4 = 18/20 = 9/10 → −10%</code>.</li>
            <li><strong>Compound vs Simple Interest (2 Years):</strong> Find CI − SI on ₹8,000 at 5% for 2 years. <em>Slow way:</em> compute full <code>8000 × (1.05)²</code> minus <code>8000 × 0.10</code>. <em>Fast way:</em> apply <code>Δ₂ = P × (r/100)² = 8000 × (1/20)² = 8000 / 400 = ₹20</code> in four seconds.</li>
            <li><strong>Average Speed Over Equal Distances:</strong> Travel 60 km at 30 km/h and return at 60 km/h. <em>Trap:</em> guessing 45 km/h. <em>Fast way:</em> <code>2ab/(a+b) = (2 × 30 × 60)/90 = 40 km/h</code>.</li>
            <li><strong>Time &amp; Work (3 Workers):</strong> A takes 12 days, B takes 15 days, C takes 20 days. <em>Slow way:</em> add <code>1/12 + 1/15 + 1/20</code>. <em>Fast way:</em> set total work = <code>LCM(12,15,20) = 60 units</code>. Rates are <code>5 + 4 + 3 = 12 units/day</code> → done in <code>60/12 = 5 days</code>.</li>
            <li><strong>Train Crossing a Platform:</strong> A 180 m train at 72 km/h crosses a 220 m platform. <em>Fast way:</em> instantly recall <code>72 km/h = 20 m/s</code>. Total distance = <code>180 + 220 = 400 m</code>. Time = <code>400 / 20 = 20 sec</code>.</li>
          </ol>
        `
      },
      {
        id: 'section-order-and-interface',
        heading: 'Save 3–5 Minutes Just Using the CBT Interface Smartly',
        html: `
          <p>Computer-based exams like SSC CGL, IBPS PO, CAT, and TCS NQT reward candidates who move through the question palette intentionally instead of clicking blindly from Question 1 to 100:</p>
          <ul>
            <li><strong>Know the button states cold:</strong> Use <em>Mark for Review &amp; Next</em> only on Pass 2 candidates (questions where you see a clear path but need 60–90 seconds). Never mark hopeless blanks—cluttering the palette with purple icons slows Pass 2 scanning.</li>
            <li><strong>Cluster similar quick wins:</strong> In banking sections with mixed Simplification, Quadratics, and DI, clear all 5 Quadratics and 5 Number Series first. Staying in one mental gear eliminates switching friction.</li>
            <li><strong>Stop re-reading answered questions:</strong> Unless you caught a genuine unit mistake immediately, resist the urge to second-guess already solved Pass 1 answers during your final 3 minutes. Statistically, first clean calculations outperform panicked last-second swaps.</li>
            <li><strong>Keep your mouse hand active during reading:</strong> Don't wait until finishing a calculation to reach for the mouse—hover near the Next button once you spot the matching unit digit.</li>
          </ul>
        `
      },
      {
        id: 'speed-drills-weekly',
        heading: 'A 15-Minute Daily Drill Routine That Builds Real Speed',
        html: `
          <p>You can't force speed on exam morning if you only practice untimed at home. Spend 15 minutes every morning running three rapid sprints on a timer:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Sprint</th><th>Time</th><th>Target</th><th>Track</th></tr></thead>
              <tbody>
                <tr><td><strong>Calculation Warm-Up</strong></td><td>5 min</td><td>15 random fraction-to-%, squares, or 2-digit products</td><td>Accuracy + seconds total</td></tr>
                <tr><td><strong>Series / Coding Burst</strong></td><td>5 min</td><td>10 number series or coding-decoding items</td><td>Pattern spotting under 30s</td></tr>
                <tr><td><strong>Quick Word Problems</strong></td><td>5 min</td><td>5 mixed arithmetic MCQs using option elimination</td><td>Zero full equations if avoidable</td></tr>
              </tbody>
            </table>
          </div>
          <p>Within 21 days, these anchor numbers fire reflexively—giving you extra calm minutes for multi-step DI sets and reading passages when it counts most.</p>
        `
      }
    ],
    faqs: [
      { q: 'Is the online on-screen calculator in CAT or GATE fast to use?', a: 'Use the on-screen calculator strictly for ugly 3-digit divisions, roots, or decimal powers—never for 15×8 or 25% of 160. Clicking tiny buttons costs 4–6 seconds per operation and breaks concentration far more than simple mental anchors.' },
      { q: 'What is the biggest time-waster for average students in aptitude exams?', a: 'Spending 3 to 4 minutes chasing one stubborn question out of sunk-cost bias ("I already spent 2 minutes, just one more minute!"). Enforcing a strict bailout rule immediately frees time to capture 3 or 4 easy questions waiting behind it.' }
    ]
  },
  'how-to-score-high-in-aptitude-exams': {
    sections: [
      {
        id: 'percentile-vs-percentage',
        heading: 'Think in Cutoffs & Percentiles, Not 100% School Marks',
        html: `
          <p>School conditioned most students to chase 95 out of 100 by attempting every single question cleanly. Competitive aptitude exams play by completely different rules: question papers are intentionally packed with tough time-traps so that even top-1% rankers skip strategically.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Exam</th><th>Typical Strong Score Zone*</th><th>What It Signals</th></tr></thead>
              <tbody>
                <tr><td><strong>SSC CGL Tier 1</strong></td><td>150–170+ / 200 (varies by shift &amp; normalization)</td><td>High accuracy on Reasoning, English, Arithmetic &amp; core Adv Math</td></tr>
                <tr><td><strong>IBPS / SBI PO Prelims</strong></td><td>65–78+ / 100 (category &amp; vacancy dependent)</td><td>Speed math + 2–3 clean puzzles + calm English accuracy</td></tr>
                <tr><td><strong>CAT (99+ Percentile)</strong></td><td>~85–105+ / 204 (depends on yearly difficulty)</td><td>~50% of total paper solved accurately—massive selective skipping!</td></tr>
                <tr><td><strong>UPSC CSAT</strong></td><td>66 / 200 to pass (target 90–105 safely)</td><td>Zero need for heroics; protect clean Number System + RC picks</td></tr>
              </tbody>
            </table>
          </div>
          <p class="muted" style="font-size:0.86rem">*Illustrative historical ranges only; actual cutoffs shift every year based on paper difficulty, vacancies, and normalization.</p>
          <p>Once this clicks, half your exam panic disappears. Skipping 15 ugly questions isn't failure—it is literally how high scorers protect accuracy on the other 55–85 questions.</p>
        `
      },
      {
        id: 'four-pillars-scoring',
        heading: 'The 4-Pillar Score Improvement Blueprint (Weeks 1–12)',
        html: `
          <p>If your current mock score feels stuck around the 45–55% mark, use a structured three-phase climb instead of taking random full mocks every evening:</p>
          <ol>
            <li><strong>Phase 1 (Weeks 1–4) — Concept Consolidation:</strong> Finish all Tier-1 chapters (Percentages, Ratios, Profit/Loss, Averages, TSD, Time &amp; Work, Number System, Series, Coding, Syllogisms, Core Grammar). Untimed practice only until topic accuracy clears 85%.</li>
            <li><strong>Phase 2 (Weeks 5–8) — Sectional Speed &amp; Selection:</strong> Shift strictly to 15–25 minute sectional timers. Train Pass 1 vs Pass 2 sorting, option elimination, and your 3-second pre-click check. Identify your bottom 3 repeating error chapters and drill each for 40 questions.</li>
            <li><strong>Phase 3 (Weeks 9–12) — Full Simulation &amp; Peak Accuracy:</strong> Take 2 full-length mocks weekly at your real exam slot hour. Spend equal time on Error-Log review. Stop learning obscure fringe topics in week 11 and polish formula recall + clean composure.</li>
          </ol>
        `
      },
      {
        id: 'expected-value-table',
        heading: 'Quick Decision Table: When to Guess vs Skip Under Negative Marking',
        html: `
          <p>Never rely on gut panic when deciding whether to mark an uncertain MCQ. Use exact break-even math based on how many options you honestly ruled out:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Penalty Rule</th><th>Blind Guess (1 of 4)</th><th>Eliminated 1 (1 of 3)</th><th>50/50 Split (1 of 2)</th></tr></thead>
              <tbody>
                <tr><td><strong>No Penalty (TCS NQT)</strong></td><td>Always Guess (+0.25)</td><td>Always Guess (+0.33)</td><td>Always Guess (+0.50)</td></tr>
                <tr><td><strong>+1 / −0.25 (IBPS, SBI, SSC*)</strong></td><td>Marginal (+0.06) — skip unless confident</td><td>Good EV (+0.17)</td><td>Strong EV (+0.375)</td></tr>
                <tr><td><strong>+1 / −⅓ (RRB, CSAT, GATE 1M)</strong></td><td>Zero EV (0.00) — skip!</td><td>Positive (+0.11)</td><td>Strong EV (+0.33)</td></tr>
                <tr><td><strong>+3 / −1 (CAT MCQ)</strong></td><td>Zero EV (0.00) — skip!</td><td>Positive (+0.33)</td><td>Strong EV (+1.00)</td></tr>
              </tbody>
            </table>
          </div>
          <p>Notice the golden insight: <strong>ruling out two clearly wrong options turns almost every negative-marking exam into a profitable educated guess</strong>—while random blind guessing on a 4-option −⅓ paper adds pure risk for zero expected gain.</p>
        `
      },
      {
        id: 'plateau-check',
        heading: 'What to Do When You Feel Ready But Scores Won’t Budge',
        html: `
          <p>Run a 15-minute diagnostic across your last three mocks. Tally every mark left on the table into three causes: <strong>(1) Unattempted Easy Questions</strong> (you ran out of time—fix question selection), <strong>(2) Wrong on Known Topics</strong> (fix reading/unit slips), and <strong>(3) Untouched Weak Chapters</strong> (schedule two focused 90-minute rebuild blocks). Fixing the single biggest leak almost always jumps your net score by 8–15% faster than buying another test series.</p>
        `
      }
    ],
    faqs: [
      { q: 'Should I focus more on my strong section or my weak section?', a: 'Clear minimum sectional cutoffs first by bringing your weakest section to a steady baseline. Once safe, push your strongest section toward 90%+ mastery—turning a strong section into a huge score cushion is often faster than forcing a hated chapter to perfection.' },
      { q: 'How many months of preparation are enough for a decent aptitude exam score?', a: 'With 2–3 focused hours daily, campus placement aptitude usually takes 1–2 months; SSC CGL Tier 1 or IBPS/SBI PO Prelims take 3–5 months; and CAT top-percentile readiness typically takes 6–9 months of consistent mock practice and deep reading.' }
    ]
  },
  'best-websites-for-campus-placements': {
    sections: [
      {
        id: 'role-specific-stacks',
        heading: 'Pick Your Exact 3-Site Stack Based on Your Target Role',
        html: `
          <p>Instead of opening twelve bookmarks every evening and accomplishing nothing, choose the lean stack tailored to the companies visiting your campus this season:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Target Track</th><th>Aptitude &amp; Reasoning</th><th>Coding / Domain</th><th>Interview &amp; Resume</th></tr></thead>
              <tbody>
                <tr><td><strong>Service-Based IT (TCS, Infosys, Wipro, Capgemini)</strong></td><td>DailyReasoning (offline) + PrepInsta / IndiaBIX</td><td>HackerRank basics + Pseudocode tracing + SQL</td><td>GeeksforGeeks Core CS (OOPs/DBMS/OS)</td></tr>
                <tr><td><strong>Product-Based SDE (Tier-1 Tech &amp; Startups)</strong></td><td>30 min/day DailyReasoning timed logic &amp; quant</td><td>takeUforward (Striver A2Z) + LeetCode 75 / NeetCode</td><td>System Design basics + STAR stories + GitHub demos</td></tr>
                <tr><td><strong>Data Analyst / Business Analyst</strong></td><td>DailyReasoning DI, Percentages, Ratios &amp; Logic</td><td>SQLZoo / HackerRank SQL + Python Pandas + Excel</td><td>Case study breakdowns + portfolio dashboards</td></tr>
                <tr><td><strong>Non-Tech / Consulting / Management Trainee</strong></td><td>DailyReasoning Quant, DI, RC &amp; Verbal</td><td>Guesstimates, Excel charts &amp; business news</td><td>Unstop case competitions + structured HR prep</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'how-to-avoid-tutorial-hell',
        heading: 'How to Use Placement Websites Without Falling Into Tutorial Hell',
        html: `
          <p>Countless final-year students bookmark 400-question spreadsheets, watch solution videos for three weeks, and still freeze on an unseen array problem during the actual OA. Protect your progress with these execution rules:</p>
          <ul>
            <li><strong>20-minute solo rule on DSA:</strong> Spend a genuine 20 minutes sketching test cases and brute-force logic on paper before opening the editorial. Even a failed attempt teaches your brain why the optimal HashMap or Two-Pointer insight works.</li>
            <li><strong>Spaced re-solving:</strong> Keep a short list of every coding or aptitude problem you couldn't solve solo. Re-solve it cleanly from scratch 5 days later with zero hints.</li>
            <li><strong>Real OA simulation:</strong> Turn off Copilot/autocomplete inside your practice editor once a week and write clean syntax under a 45-minute countdown.</li>
            <li><strong>Balance Core CS early:</strong> Interviewers ask surprisingly basic questions—<em>What is ACID? Difference between process and thread? Left Join vs Inner Join? Virtual functions?</em> Twenty minutes a day on GeeksforGeeks Core CS notes beats cramming 300 PDFs the night before interviews.</li>
          </ul>
        `
      },
      {
        id: 'off-campus-tips',
        heading: 'Extra Tips for Standing Out in Off-Campus Applications',
        html: `
          <p>Online portals like Unstop, Internshala, LinkedIn, and company career pages receive thousands of applications per posting. Three practical habits dramatically raise your callback odds:</p>
          <ol>
            <li><strong>Apply within the first 24 hours</strong> of a fresh role or hackathon posting while recruiters are actively screening incoming cohorts.</li>
            <li><strong>Attach working proof, not just bullet text:</strong> Two deployed, clean projects with clear READMEs and short demo GIFs beat five copied tutorial clones every single time.</li>
            <li><strong>Keep your resume ATS-clean:</strong> Run our quick checks in <a href="./ats-fresher-resume-mistakes-placements.html">8 ATS Resume Mistakes Freshers Make</a> before uploading to any job board.</li>
          </ol>
        `
      },
      {
        id: 'weekly-placement-tracker',
        heading: 'A Simple Weekly Placement Scorecard',
        html: `
          <p>Measure output—not hours spent staring at tabs. Every Sunday night, verify four realistic numbers for the week: <strong>(a) 150+ aptitude MCQs solved under light timer, (b) 10–14 DSA problems attempted solo, (c) 1 Core CS subject module revised, and (d) 1 mock assessment or mock interview completed.</strong> Hit those four targets for 8 consecutive weeks and you enter placement week calmer and sharper than 90% of your batch.</p>
        `
      }
    ],
    faqs: [
      { q: 'Are paid placement courses like PrepInsta Prime or Striver Plus mandatory?', a: 'Not mandatory. Free resources (IndiaBIX, DailyReasoning offline core, GeeksforGeeks articles, LeetCode free tier, HackerRank, and YouTube playlists) cover almost every concept needed. Paid bundles mainly offer curated dashboards, video organization, and company-specific mock convenience.' },
      { q: 'How many DSA problems do freshers actually need for campus placements?', a: 'Depth beats raw volume. Solving 150–250 well-chosen problems across core patterns (Arrays, Strings, Hashing, Binary Search, Two Pointers, Sliding Window, Linked Lists, Stacks/Queues, Trees, Basic Graphs & DP) thoroughly—being able to re-code them cleanly—prepares you better than rushing 600 half-understood solutions.' }
    ]
  },
  'best-topics-to-cover-before-exams': {
    sections: [
      {
        id: 'dependency-map',
        heading: 'Learn Topics in Dependency Order (So Everything Clicks Faster)',
        html: `
          <p>Students waste weeks studying chapters in random syllabus order—jumping into Compound Interest or Data Interpretation before nailing Percentages, or starting Permutations before basic counting logic. Follow this natural dependency order so every new chapter builds smoothly on the previous one:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Stage</th><th>Foundation Chapter</th><th>Chapters It Immediately Unlocks</th></tr></thead>
              <tbody>
                <tr><td><strong>1</strong></td><td>Percentages &amp; Fractions</td><td>Profit/Loss, Discount, SI/CI, DI Pie/Bar growth, Successive changes</td></tr>
                <tr><td><strong>2</strong></td><td>Ratios &amp; Proportion</td><td>Partnership, Mixtures &amp; Alligation, Ages, Time-Speed-Distance scaling</td></tr>
                <tr><td><strong>3</strong></td><td>HCF / LCM &amp; Divisibility</td><td>Time &amp; Work (LCM unit method), Pipes &amp; Cisterns, Number System remainders</td></tr>
                <tr><td><strong>4</strong></td><td>Averages &amp; Linear Equations</td><td>Age word problems, Replacement shifts, Quadratic setups, Data Sufficiency</td></tr>
                <tr><td><strong>5</strong></td><td>Series &amp; Alphabet Ranks (EJOTY)</td><td>Coding-Decoding, Analogies, Odd-One-Out, Missing Letter grids</td></tr>
                <tr><td><strong>6</strong></td><td>Venn Diagrams &amp; Directions</td><td>Syllogisms, Logical Deductions, Blood Relations, Shadow/Compass problems</td></tr>
              </tbody>
            </table>
          </div>
          <p>Once Stages 1–3 feel effortless, nearly 60% of competitive Quantitative Aptitude becomes fast variations of familiar ratios and factors.</p>
        `
      },
      {
        id: 'triage-low-weightage',
        heading: 'How to Triage Weak Topics With Only 15 Days Left',
        html: `
          <p>Two weeks before your exam, stop treating every untouched chapter as equally urgent. Place every remaining topic into one of three rapid buckets:</p>
          <ul>
            <li><strong>High Yield + Easy Win (Study NOW):</strong> Chapters with predictable formulas that appear frequently—e.g., Averages, Time &amp; Work, Syllogisms, Mirror/Clock angles, Quadratic Equations, Subject-Verb Agreement. Two hours of practice yields immediate marks.</li>
            <li><strong>High Yield + Hard (Partial Capture):</strong> Large chapters like Geometry, Mensuration, or Seating Puzzles. Don't chase Olympiad extremes—master just the top 5 standard patterns (e.g., basic triangle similarity, tangent-radius right angle, cylinder/cone volume) so you grab the easy Level-1 questions inside that chapter.</li>
            <li><strong>Low Yield + Niche (Skip Safely):</strong> Rare fringe topics like esoteric Trigonometry identities (if taking a Bank exam) or obscure probability distributions (if taking SSC CGL). Protecting sleep and revising your Error Log returns far more marks.</li>
          </ul>
        `
      },
      {
        id: 'topic-drill-checklist',
        heading: 'Minimum Practice Standard Before Marking a Topic "Done"',
        html: `
          <p>Watching a video or skimming a formula sheet does <strong>not</strong> mean a chapter is finished. Only check off a chapter on your revision tracker once you can pass this 3-part test:</p>
          <ol>
            <li>Write the chapter's 3–5 core formulas cleanly on blank paper without peeking.</li>
            <li>Solve <strong>12 mixed medium questions</strong> with at least <strong>80%+ accuracy</strong> (10/12 right).</li>
            <li>Identify the #1 classic trap in that chapter (e.g., train + platform length, false-weight actual divisor, CI–SI compounding period, or "All A are B ↛ All B are A").</li>
          </ol>
          <p>Use our printable <a href="../formulas/index.html">Formula Sheets Hub</a> to run Step 1 rapidly every morning during your final two weeks.</p>
        `
      },
      {
        id: 'last-48-hours',
        heading: 'The Final 48-Hour Revision Plan',
        html: `
          <p>Two days before the exam, shift completely into <strong>light recall mode</strong>: skim quantitative anchor pairs (fractions, squares 1–30, speed conversions), flip through logical shorthand traps (clocks, calendars, painted cubes, syllogisms), re-read your personal Mistake Notebook triggers, and verify exam-day logistics early. Entering the hall rested, hydrated, and sharp beats cramming one extra chapter at 2:00 AM every time.</p>
        `
      }
    ],
    faqs: [
      { q: 'Which reasoning topics score the fastest marks with minimal prep?', a: 'Syllogisms, Blood Relations, Direction Sense, Ranking & Ordering, Coding-Decoding, and Mirror/Clock formulas. All six follow crisp deterministic rules you can master thoroughly in a single weekend.' },
      { q: 'Are Data Interpretation questions really just Percentages and Ratios?', a: 'Yes—roughly 85% of DI questions boil down to four operations: percentage increase/decrease, ratio comparison, average calculation, and pie-chart degree conversions (1% = 3.6°). Strengthening core arithmetic automatically doubles your DI speed.' }
    ]
  }
};
