// Blogs 1–6: Deep, actionable, human-written aptitude & exam strategy guides for SEO, GEO, and AEO.
export const BLOGS_PART_1 = [
  {
    slug: 'how-to-focus-more-on-exams',
    title: 'How to Stay More Focused During Exams (and While Studying)',
    seoTitle: 'How to Focus More on Exams: 9 Practical Habits That Work | DailyReasoning',
    description: 'Struggling to concentrate while studying or during a 2-hour test? Learn 9 practical focus techniques, 50/10 deep-work blocks, and a 2-minute exam-hall reset.',
    keywords: 'how to focus more on exams, how to concentrate on studies, exam focus tips, stop getting distracted while studying, focus during competitive exams',
    category: 'Focus',
    color: 'puzzles',
    readTime: '7 min read',
    published: '2026-12-18',
    updated: '2026-12-28',
    featured: true,
    quickAnswer: 'To focus better on exams, switch from long passive reading to 50-minute active-recall blocks (with 10-minute screen-free breaks), keep your phone in another room during study sessions, and train with timed mock sections. Inside the exam hall, use a 2-minute reset—deep exhale, scan easy questions first, and read the last sentence of every prompt twice.',
    takeaways: [
      'A phone sitting face-down on your desk still pulls working memory—leave it in another room.',
      '50/10 study blocks with active recall beat 4-hour passive highlighting sessions.',
      'Attention fades in the middle of a 60–120 minute test; build stamina with full-length offline mocks.',
      'Use a 3-step visual anchor (underline numbers, units, and words like NOT or EXCEPT) to stop mental drift.'
    ],
    sections: [
      {
        id: 'why-focus-breaks',
        heading: 'Why Your Brain Loses Focus During Exam Prep',
        html: `
          <p>Most students blame willpower when they drift off mid-chapter or re-read the same Reading Comprehension paragraph four times. Usually, willpower isn't the problem—<strong>cognitive switching and passive study habits</strong> are.</p>
          <p>Every time a notification lights up your phone or you jump from Quantitative Aptitude to YouTube explanations to WhatsApp notes, your brain pays an attention-switching cost that lingers for minutes. Combine that with passive reading (re-reading notes without testing yourself), and your brain goes on autopilot.</p>
        `
      },
      {
        id: 'study-blocks',
        heading: 'Use 50/10 Deep-Work Blocks Instead of Marathon Hours',
        html: `
          <p>Sitting at a desk for 10 hours rarely produces 10 hours of output. Structured intervals let you push hard when the timer runs and actually recover when it stops.</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Interval</th><th>Best For</th><th>What to Do on Break</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>25 / 5 (Pomodoro)</strong></td><td>Low-energy days, starting a hard topic, vocabulary drills</td><td>Stand up, stretch, drink water (no reels)</td></tr>
                <tr><td><strong>50 / 10 (Deep Block)</strong></td><td>Quantitative aptitude sets, DILR puzzles, mock analysis</td><td>Walk to another room, rest your eyes off-screen</td></tr>
                <tr><td><strong>60 / 15 (Exam Sim)</strong></td><td>Matching SSC CGL Tier 1 or IBPS PO Prelims 60-min sprint</td><td>Check errors after the full block, never mid-set</td></tr>
              </tbody>
            </table>
          </div>
          <p>Notice the break rule: <strong>no short-form video feeds during breaks</strong>. Scrolling for 5 minutes floods your working memory with novelty and makes returning to percentages or syllogisms feel painfully slow.</p>
        `
      },
      {
        id: 'offline-environment',
        heading: 'Kill Friction: Study Offline Whenever Possible',
        html: `
          <p>The fastest way to double your focus is removing the option to switch tabs. Keep your phone on Airplane Mode (or in another room) during problem sets. If you practice on your phone, use an app whose core study features work offline like <a href="../index.html">DailyReasoning</a> so you can solve timed puzzles and revise <a href="../formulas/index.html">formula sheets</a> without banners, video suggestions, or chat pings pulling you away.</p>
          <div class="tip-box"><strong>The 10-Second Rule:</strong> Write your distraction urge on a scrap paper ("check cricket score", "lookup formula") instead of acting on it immediately. Handle the list after the 50-minute block ends. Nine times out of ten, you won't care anymore.</div>
        `
      },
      {
        id: 'active-recall',
        heading: 'Replace Re-Reading With Active Recall',
        html: `
          <p>Highlighting a formula sheet creates a comfortable illusion of progress—the words look familiar, so you assume you know them. Then the exam asks a twisted version and your mind goes blank.</p>
          <ul>
            <li><strong>Blank-page recall:</strong> Close your notes and write every formula for <a href="../formulas/quantitative-aptitude-formulas.html">Time, Speed &amp; Distance or Profit &amp; Loss</a> from memory in 3 minutes. Check what you missed.</li>
            <li><strong>Teach-back test:</strong> Explain why the CI–SI 2-year difference equals <code>P × (r/100)²</code> in one plain sentence. If you can't, re-derive it once.</li>
            <li><strong>Mixed problem sets:</strong> Instead of solving 20 identical percentage problems in a row, mix 4 topics together. Your brain stays alert because it must <em>identify</em> the method before calculating.</li>
          </ul>
        `
      },
      {
        id: 'exam-hall-focus',
        heading: 'How to Stay Locked In Inside the Exam Hall',
        html: `
          <p>Even well-prepared students hit a concentration slump around minute 40 of a 2-hour test like <a href="../exams/cat.html">CAT</a> or <a href="../exams/upsc-csat.html">UPSC CSAT</a>. Treat focus as a repeatable mechanic:</p>
          <ol>
            <li><strong>Use your pen or finger as a pacer:</strong> On dense Reading Comprehension passages or seating puzzles, jot short constraints (<code>A ≠ C</code>, <code>B = 2nd</code>) directly on the rough sheet instead of holding five rules in your head.</li>
            <li><strong>Read the final line of every question twice:</strong> Confirm whether the question asks for <em>total time</em> or <em>remaining time</em>, <em>speed in m/s</em> or <em>km/h</em>, <em>TRUE</em> or <em>NOT true</em>.</li>
            <li><strong>Run a 20-second reset when stuck:</strong> Drop your shoulders, exhale slowly for 5 seconds, skip the question (mark for review), and knock out one easy question to restart momentum.</li>
            <li><strong>Match your biological clock:</strong> If your real exam slot is 9:00 AM, take at least 4–5 full mocks at 9:00 AM in the final two weeks so your brain expects peak sharpness at that hour.</li>
          </ol>
        `
      },
      {
        id: 'sleep-fuel',
        heading: 'Sleep, Hydration, and Light Exercise Matter More Than One Extra Hour',
        html: `
          <p>Cutting sleep from 7.5 hours to 5 hours to squeeze in another chapter reliably tanks working memory and increases careless calculation slips the next day. Protect consistent sleep, drink a glass of water before sitting down to a mock test, and take a brisk 15-minute walk daily to reset mental fatigue.</p>
          <p>Next step: pair these focus habits with our guide on <a href="./how-to-save-time-in-competitive-exams.html">saving time in competitive exams</a> and <a href="./beat-exam-anxiety-and-stay-calm.html">staying calm under test pressure</a>.</p>
        `
      }
    ],
    howToSteps: [
      { name: 'Remove phone distractions', text: 'Place your phone in another room or enable Airplane Mode before starting a study block.' },
      { name: 'Set a 50-minute deep-work timer', text: 'Focus on one concrete target such as 20 mixed aptitude questions or one DI set.' },
      { name: 'Practice active recall', text: 'Solve questions without peeking at formulas, then review mistakes only after the timer ends.' },
      { name: 'Take a screen-free 10-minute break', text: 'Stand up, drink water, and rest your eyes without scrolling social media.' },
      { name: 'Use the 20-second exam reset', text: 'During a test, exhale slowly, skip stuck questions for review, and clear an easy item to restore focus.' }
    ],
    faqs: [
      { q: 'How many hours should I study per day to stay focused?', a: 'For most competitive exam aspirants, 5 to 6 hours of distraction-free deep work split into 50/10 blocks beats 10 to 12 hours of unfocused desk time. Consistency over 60–90 days matters more than exhausting single-day marathons.' },
      { q: 'Why do I lose focus right in the middle of a mock test?', a: 'Mid-test fatigue happens when you hold too many details in working memory or stay stuck on one stubborn question. Offload clues to your rough sheet, respect a strict per-question bailout timer, and build stamina with full-length timed mocks.' },
      { q: 'Is music helpful while studying for aptitude exams?', a: 'Lyrical music usually hurts verbal reasoning and reading comprehension because lyrics compete with language processing. If you need noise masking, try plain ambient rain/brown noise or practice in complete silence to mirror the real exam hall.' }
    ]
  },
  {
    slug: 'how-to-save-time-in-competitive-exams',
    title: 'How to Save Time in Competitive & Aptitude Exams (10 Proven Tactics)',
    seoTitle: 'How to Save Time in Competitive Exams: 10 Speed Tactics | DailyReasoning',
    description: 'Running out of time in SSC CGL, IBPS PO, CAT, or TCS NQT? Learn the 3-pass round strategy, bailout rules, elimination tricks, and rough-sheet habits.',
    keywords: 'how to save time in exam, time management in competitive exams, aptitude exam speed tips, finish paper on time, exam hall time strategy',
    category: 'Time Management',
    color: 'logic',
    readTime: '8 min read',
    published: '2026-12-20',
    updated: '2026-12-28',
    featured: false,
    quickAnswer: 'To save time in competitive exams, attempt every section in three passes (Easy → Medium → Hard), enforce a strict bailout rule if a question shows zero path in 30 seconds, eliminate options by unit digits and bounds before computing exact answers, and memorize core fraction-to-percentage and speed-conversion pairs.',
    takeaways: [
      'A 15-minute or 20-minute section rewards smart question selection far more than heroic algebra.',
      'Never spend 4 minutes on a 1-mark question when four 30-second questions wait behind it.',
      'Option elimination, unit-digit checks, and smart estimation shave 20–40 seconds off calculation-heavy MCQs.',
      'Keep your rough sheet divided into numbered boxes so you never lose track of a paused calculation.'
    ],
    sections: [
      {
        id: 'time-math',
        heading: 'Know Your Seconds-Per-Question Budget Before You Enter',
        html: `
          <p>In timed computer-based tests, you are racing the clock on every single click. Looking at the real seconds available per question makes it obvious why rigid perfectionism destroys scores:</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Exam</th><th>Section Window</th><th>Questions</th><th>Avg Time / Q</th></tr>
              </thead>
              <tbody>
                <tr><td><a href="../exams/ssc-cgl.html">SSC CGL Tier 1</a></td><td>15 min per section</td><td>25 Q</td><td><strong>36 sec</strong></td></tr>
                <tr><td><a href="../exams/ibps-po.html">IBPS PO Prelims</a></td><td>20 min per section</td><td>30–35 Q</td><td><strong>34–40 sec</strong></td></tr>
                <tr><td><a href="../exams/tcs-nqt.html">TCS NQT Foundation</a></td><td>25 min per section</td><td>20–25 Q</td><td><strong>60–75 sec</strong></td></tr>
                <tr><td><a href="../exams/rrb-ntpc.html">RRB NTPC CBT 1</a></td><td>90 min total</td><td>100 Q</td><td><strong>54 sec</strong></td></tr>
                <tr><td><a href="../exams/cat.html">CAT (QA / VARC / DILR)</a></td><td>40 min per section</td><td>22–24 Q</td><td><strong>100–109 sec</strong></td></tr>
              </tbody>
            </table>
          </div>
          <p>You don't need to finish 100% of a section in most merit exams—you need to harvest the fastest marks first without getting trapped.</p>
        `
      },
      {
        id: 'three-pass',
        heading: 'Use the 3-Pass Round Strategy',
        html: `
          <ol>
            <li><strong>Pass 1 — Sitters (40–45% of time):</strong> Solve every question you can read and solve cleanly in under 30–45 seconds (simplification, direct analogies, short syllogisms, clean arithmetic). Mark medium ones for review; skip ugly ones immediately.</li>
            <li><strong>Pass 2 — Calculable Mediums (40% of time):</strong> Return to marked questions where you already know the exact setup but needed extra algebra or a small table.</li>
            <li><strong>Pass 3 — Tough Picks (final 15–20%):</strong> Attack one high-yield puzzle or tricky geometry question with zero guilt—your safe score is already banked.</li>
          </ol>
        `
      },
      {
        id: 'bailout-rule',
        heading: 'Set a Brutal 30-Second Bailout Rule',
        html: `
          <p>Ego costs more ranks than lack of knowledge. If you have stared at a question for <strong>30 seconds with no clear opening step</strong> (or 60 seconds in CAT), mark it and move on. The same question often clicks effortlessly on the second pass once your stress drops.</p>
          <div class="callout"><strong>Remember:</strong> Under negative-marking exams like SSC CGL (+2 / −0.50) or CAT (+3 / −1), every question carries the exact same marks whether it takes 20 seconds or 4 minutes. Treat stubborn problems as optional bonuses, not personal duels.</div>
        `
      },
      {
        id: 'option-elimination',
        heading: 'Calculate Less: Let the Options Work for You',
        html: `
          <p>Multiple-choice questions don't require textbook derivations. Check these four shortcuts before touching long multiplication:</p>
          <ul>
            <li><strong>Unit digit check:</strong> Only multiply the last digits (<code>347 × 689 → 7 × 9 = 63 → ends in 3</code>). If only one option ends in 3, lock it in 2 seconds.</li>
            <li><strong>Approximation &amp; rounding:</strong> In Data Interpretation, round <code>498 / 1,990</code> to <code>500 / 2,000 = 25%</code> unless two options sit within 1% of each other.</li>
            <li><strong>Plug in options (back-solving):</strong> On age problems, equations, or mixtures, test Option B or C first. Often one quick sanity check eliminates half the choices.</li>
            <li><strong>Sanity bounds:</strong> Average speed over equal distances is always <em>strictly less</em> than the simple average. A discount after markup cannot exceed simple intuition checks.</li>
          </ul>
        `
      },
      {
        id: 'memorize-anchors',
        heading: 'Memorize High-Frequency Numeric Anchors',
        html: `
          <p>Stop dividing <code>1/8</code> or multiplying <code>5/18</code> under panic. Lock these tiny tables into muscle memory (see more in our <a href="./mental-math-shortcuts-for-competitive-exams.html">15 mental math shortcuts guide</a>):</p>
          <ul>
            <li><strong>Squares 1–30 &amp; Cubes 1–15</strong></li>
            <li><strong>Fraction-to-Percent pairs:</strong> <code>1/6 = 16.67%</code>, <code>1/7 = 14.28%</code>, <code>1/8 = 12.5%</code>, <code>1/9 = 11.11%</code>, <code>1/11 = 9.09%</code>, <code>1/12 = 8.33%</code></li>
            <li><strong>Speed conversions:</strong> <code>36 km/h = 10 m/s</code>, <code>54 = 15 m/s</code>, <code>72 = 20 m/s</code>, <code>90 = 25 m/s</code></li>
            <li><strong>Alphabet positions (EJOTY):</strong> E=5, J=10, O=15, T=20, Y=25, plus opposite pairs summing to 27 (A↔Z, B↔Y, C↔X).</li>
          </ul>
        `
      },
      {
        id: 'rough-sheet',
        heading: 'Organize Your Rough Sheet Like a Grid',
        html: `
          <p>Scribbling diagonally across a single page wastes 2–3 minutes every exam hunting for earlier values. Fold or lightly draw a 2×3 grid on each sheet, write the question number in the corner of each box, and never erase an unfinished setup when skipping to Pass 2—you'll pick right back up in seconds.</p>
          <p>Practice this exact habit offline with DailyReasoning's built-in squared-paper Rough Sheet and review all shortcuts inside our <a href="../formulas/index.html">Formula Sheets Hub</a>.</p>
        `
      }
    ],
    howToSteps: [
      { name: 'Divide rough sheet into boxes', text: 'Create small labeled boxes on your rough paper before starting calculations.' },
      { name: 'Run Pass 1 on easy questions', text: 'Clear every sub-45-second question first to lock in safe marks early.' },
      { name: 'Apply the 30-second bailout', text: 'Skip and mark for review any question without a clear opening path after 30 seconds.' },
      { name: 'Use option elimination', text: 'Check unit digits, bounds, and clean fractions before running full calculations.' },
      { name: 'Return for Pass 2 and 3', text: 'Solve marked medium questions calmly, leaving hard puzzles for your final minutes.' }
    ],
    faqs: [
      { q: 'How do I increase my speed in Quantitative Aptitude without losing accuracy?', a: 'Speed follows fluency, not rushing. Drill one calculation shortcut at a time (such as fraction-to-percentage pairs or the LCM method for Time & Work) and track errors after every timed set. Accuracy climbs first; time per question drops naturally within 2–3 weeks.' },
      { q: 'Should I read the question first or the passage first in Reading Comprehension?', a: 'Skim the passage structure first in 60–90 seconds (focus on the opening line, closing line, and contrast pivots like "however" or "yet"), then tackle specific questions. Reading blindly word-for-word wastes time on minor details.' },
      { q: 'How much time should I spend on one seating arrangement or DI set?', a: 'For Bank Prelims (20 min section), aim to crack a standard puzzle in 2.5–3 minutes and bail out if two cases stall past 90 seconds. In CAT DILR (40 min), spend the first 4–5 minutes picking the 2 cleanest sets before committing deeply.' }
    ]
  },
  {
    slug: 'how-to-score-high-in-aptitude-exams',
    title: 'How to Score High in Aptitude & Reasoning Exams (Accuracy-First Playbook)',
    seoTitle: 'How to Score High in Aptitude Exams: Proven Strategy | DailyReasoning',
    description: 'Learn the accuracy-first method to jump your aptitude & reasoning score: negative-marking math, 80/20 topic priority, weekly mock rhythm, and revision loops.',
    keywords: 'how to score good in exam, how to score high in aptitude exam, competitive exam strategy, increase mock test score, negative marking strategy',
    category: 'Exam Strategy',
    color: 'quant',
    readTime: '7 min read',
    published: '2026-12-21',
    updated: '2026-12-28',
    featured: false,
    quickAnswer: 'High scores in aptitude exams come from balancing selective attempts with 85–90%+ accuracy rather than blindly attempting every question. Master the 20% of high-weightage topics first, understand exact negative-marking break-even odds before guessing, keep a weekly mistake notebook, and practice short daily timed drills rather than weekend cramming.',
    takeaways: [
      'Under −¼ negative marking, even a 50/50 guess has positive expected value—blind 1-in-4 guessing does not.',
      'Jumping accuracy from 70% to 90% on 70 attempts often adds more marks than attempting 15 extra rushed questions.',
      'Use a simple 4-week loop: Concept → Timed Drill → Full Mock → Error Log Revision.',
      'Consistent 30–45 minute daily practice beats once-a-week 8-hour marathons.'
    ],
    sections: [
      {
        id: 'accuracy-vs-attempts',
        heading: 'Why Accuracy Beats Raw Attempts Every Time',
        html: `
          <p>Look at two students writing <a href="../exams/ssc-cgl.html">SSC CGL Tier 1</a> (+2 for correct, −0.50 for wrong):</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Strategy</th><th>Attempted</th><th>Right / Wrong</th><th>Net Score</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Rushed guessing</strong></td><td>88 Q</td><td>64 Right / 24 Wrong</td><td>128 − 12 = <strong>116 / 200</strong></td></tr>
                <tr><td><strong>Accuracy-first</strong></td><td>74 Q</td><td>66 Right / 8 Wrong</td><td>132 − 4 = <strong>128 / 200</strong></td></tr>
              </tbody>
            </table>
          </div>
          <p>The second student attempted <strong>14 fewer questions</strong> and still beat the first student by <strong>12 marks</strong>—often the difference between missing the cutoff and clearing it comfortably.</p>
        `
      },
      {
        id: 'negative-marking-math',
        heading: 'Understand Smart Guessing vs Blind Guessing',
        html: `
          <p>Expected value math tells you exactly when to take an educated risk on an eliminated MCQ:</p>
          <ul>
            <li><strong>Zero negative marking (<a href="../exams/tcs-nqt.html">TCS NQT</a>):</strong> Never leave a question blank. Make your best elimination guess on remaining questions in the last 60 seconds.</li>
            <li><strong>−¼ negative marking (<a href="../exams/ibps-po.html">IBPS PO</a>, <a href="../exams/sbi-po.html">SBI PO</a>, SSC CGL):</strong> If you eliminate <em>two</em> options (50/50 odds), guessing averages <code>0.5×1 − 0.5×0.25 = +0.375</code> marks. Blind 1-in-4 guessing averages <code>+0.06</code> and introduces huge variance—usually skip if you have zero clue.</li>
            <li><strong>−⅓ negative marking (<a href="../exams/rrb-ntpc.html">RRB NTPC</a>, <a href="../exams/upsc-csat.html">UPSC CSAT</a>, <a href="../exams/gate-ga.html">GATE GA</a>):</strong> Blind guessing averages zero. Guess only when you can confidently rule out at least 1–2 wrong options.</li>
          </ul>
        `
      },
      {
        id: 'four-step-loop',
        heading: 'The 4-Step Weekly Loop That Raises Scores Steadily',
        html: `
          <ol>
            <li><strong>Learn one core concept cleanly:</strong> Understand the underlying identity (not just a single trick). Example: use our <a href="../formulas/quantitative-aptitude-formulas.html">Percentages &amp; Profit-Loss sheet</a>.</li>
            <li><strong>Solve 15 untimed → 15 timed questions:</strong> Nail accuracy first, then turn on a stopwatch.</li>
            <li><strong>Take 1–2 realistic mocks per week:</strong> Mirror the real sectional locks and marking scheme.</li>
            <li><strong>Spend 60 minutes dissecting errors:</strong> Log every miss and every question that took 2× your target time in an error notebook. Read the full workflow in <a href="./mock-test-analysis-error-log-method.html">our mock test analysis guide</a>.</li>
          </ol>
        `
      },
      {
        id: 'daily-consistency',
        heading: 'Micro-Habits Build Real Exam Instinct',
        html: `
          <p>Quantitative intuition and verbal flow compound daily—just like fitness. Even on busy college or work days, finish a 5-minute warm-up (quick math + word analogy + one logic grid) to keep your streak alive. DailyReasoning's <strong>Five-Minute Mind</strong> and <strong>Learn From Mistakes</strong> queue are built specifically for this loop.</p>
          <p>Want to know exactly which chapters carry the most marks? Read <a href="./best-topics-to-cover-before-exams.html">Best Topics to Cover Before Exams</a> next.</p>
        `
      }
    ],
    faqs: [
      { q: 'What is a good accuracy percentage in aptitude exams?', a: 'Target 85% to 92% accuracy in Reasoning and Quantitative Aptitude, and 75% to 85% in Verbal Ability/English Comprehension. If your accuracy dips below 75% with negative marking, slow down and skip weak question types.' },
      { q: 'How many mock tests should I take before an exam?', a: 'Take 12 to 20 full-length mocks across the final 2–3 months, analyzed thoroughly. Taking 40 unanalyzed mocks simply repeats the same errors faster without lifting your score.' },
      { q: 'Can an average student score in the top percentile in aptitude?', a: 'Yes. Aptitude exams test repeatable arithmetic, logic patterns, and calm execution—not innate genius. Consistent daily drills, a mistake log, and disciplined question selection routinely take average scorers past cutoffs within 8–12 weeks.' }
    ]
  },
  {
    slug: 'best-websites-for-campus-placements',
    title: 'Best Websites for Campus Placement Preparation in India (2026 Guide)',
    seoTitle: 'Best Websites for Campus Placements in India (Aptitude, DSA & Jobs) | DailyReasoning',
    description: 'Curated list of the best free and paid websites for campus placement prep in India: aptitude, DSA coding sheets, core CS notes, company mocks, and off-campus jobs.',
    keywords: 'best websites for placements, campus placement preparation websites, aptitude practice websites, DSA websites India, TCS NQT preparation websites, off campus jobs websites',
    category: 'Placements',
    color: 'subjects',
    readTime: '8 min read',
    published: '2026-12-22',
    updated: '2026-12-28',
    featured: false,
    quickAnswer: 'No single website covers every campus placement round. Build a lean 4-tool stack: IndiaBIX or DailyReasoning (offline) for daily aptitude & reasoning, GeeksforGeeks for core CS (OS, DBMS, CN, OOPs), LeetCode plus takeUforward (Striver A2Z) for DSA coding rounds, and Unstop / Internshala for off-campus drives and internships.',
    takeaways: [
      'Split your prep stack by round: Aptitude, DSA/Coding, Core CS, and Mock Assessments.',
      'Pick 2–3 core platforms and stick to them—bookmarking 15 sites leads to tutorial paralysis.',
      'Practice aptitude offline daily to clear mass-recruiter screening filters like TCS NQT, Infosys, and Wipro.',
      'Start Core CS (SQL, DBMS, OS, OOPs) and resume projects at least 30 days before interview week.'
    ],
    sections: [
      {
        id: 'comparison-table',
        heading: 'Quick Comparison: Best Placement Prep Websites by Goal',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Website / Tool</th><th>Best For</th><th>Pricing</th><th>Ideal Target</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>DailyReasoning (App)</strong></td><td>Offline aptitude, logic puzzles, rough sheet &amp; TCS NQT mocks</td><td>Free core</td><td>Daily speed &amp; zero-distraction prep</td></tr>
                <tr><td><strong>IndiaBIX</strong></td><td>Foundational quant, reasoning, verbal &amp; technical MCQs</td><td>Free</td><td>First-pass aptitude revision</td></tr>
                <tr><td><strong>PrepInsta</strong></td><td>Company-specific patterns (TCS, Infosys, Wipro, Cognizant)</td><td>Freemium</td><td>Service-based placement drives</td></tr>
                <tr><td><strong>GeeksforGeeks</strong></td><td>Core CS (OS, DBMS, CN, OOPs) &amp; company-tagged DSA</td><td>Freemium</td><td>Technical rounds &amp; HR prep</td></tr>
                <tr><td><strong>takeUforward (Striver)</strong></td><td>Structured A2Z DSA sheet &amp; video walkthroughs</td><td>Freemium</td><td>Step-by-step DSA roadmap</td></tr>
                <tr><td><strong>LeetCode</strong></td><td>Pattern-based coding problems (LeetCode 75 / Blind 75)</td><td>Freemium</td><td>Product companies &amp; OAs</td></tr>
                <tr><td><strong>NeetCode</strong></td><td>Visual pattern roadmap (Two Pointers, Sliding Window, DP)</td><td>Freemium</td><td>Coding interview clarity</td></tr>
                <tr><td><strong>HackerRank</strong></td><td>Real corporate online-assessment compiler UI practice</td><td>Free</td><td>OA time management</td></tr>
                <tr><td><strong>Unstop</strong></td><td>Hackathons, hiring challenges &amp; off-campus competitions</td><td>Free</td><td>Direct hiring &amp; PPIs</td></tr>
                <tr><td><strong>Internshala</strong></td><td>Internships, fresher tech/data roles &amp; resume exposure</td><td>Free</td><td>Early experience &amp; off-campus</td></tr>
              </tbody>
            </table>
          </div>
          <p class="muted" style="font-size:0.88rem">Note: Pricing tiers and free limits change periodically; verify directly on each platform's official site.</p>
        `
      },
      {
        id: 'aptitude-round',
        heading: '1. Best Platforms for Aptitude, Reasoning & Verbal Rounds',
        html: `
          <p>Most campus drives—especially <a href="../exams/tcs-nqt.html">TCS NQT</a>, Infosys, Wipro, Capgemini, and Accenture—use aptitude as the very first elimination gate. If you fail this filter, nobody sees your DSA projects.</p>
          <ul>
            <li><strong>IndiaBIX (indiabix.com):</strong> Simple, fast, and free. Great for brushing up step-by-step solutions on standard quantitative and verbal MCQs plus basic C/Java/SQL MCQs.</li>
            <li><strong>PrepInsta (prepinsta.com):</strong> Strong for checking company-specific syllabus breakdowns, pseudocode questions, and drive-level difficulty expectations.</li>
            <li><strong>DailyReasoning (Android App):</strong> Ideal for building real speed without getting distracted in a browser—1,200 logic puzzles, 127 structured study chapters, formula sheets, a built-in Rough Sheet, and timed TCS NQT-style mocks whose core practice works offline (internet is only used for optional ads, Play purchases/restore, or updates).</li>
          </ul>
        `
      },
      {
        id: 'dsa-coding',
        heading: '2. Best Websites for DSA & Online Coding Assessments',
        html: `
          <ul>
            <li><strong>takeUforward / Striver (takeuforward.org):</strong> One of the most structured free roadmaps in India. Follow the A2Z DSA sheet sequentially instead of jumping randomly between topics.</li>
            <li><strong>LeetCode (leetcode.com):</strong> The standard for product-based company interviews. Focus on medium-level patterns—arrays, hashing, binary search, trees, graphs, and sliding window—before chasing obscure hard problems.</li>
            <li><strong>NeetCode (neetcode.io):</strong> Best when you want to learn <em>repeatable coding patterns</em> rather than memorizing solutions.</li>
            <li><strong>HackerRank (hackerrank.com):</strong> Great for getting comfortable with standard input/output (stdin/stdout) formatting used in real corporate online coding tests.</li>
          </ul>
        `
      },
      {
        id: 'core-cs-and-jobs',
        heading: '3. Core CS Fundamentals & Off-Campus Opportunities',
        html: `
          <ul>
            <li><strong>GeeksforGeeks (geeksforgeeks.org):</strong> Still the fastest reference for Operating Systems, DBMS normalization &amp; SQL joins, Computer Networks (OSI/TCP-IP), and OOPs interview FAQs.</li>
            <li><strong>Unstop (unstop.com):</strong> Watch for national hiring challenges, case competitions, and hackathons where top performers earn direct interviews.</li>
            <li><strong>Internshala (internshala.com):</strong> Useful for landing paid internships and fresher roles during your 6th–8th semester to strengthen your resume before final placements.</li>
          </ul>
        `
      },
      {
        id: 'daily-stack',
        heading: 'Suggested Daily Split (2.5 Hours total)',
        html: `
          <p>Stop switching tabs randomly. Pair our <a href="./30-day-placement-aptitude-study-plan.html">30-Day Placement &amp; Aptitude Plan</a> with this simple daily split:</p>
          <ul>
            <li><strong>35 minutes:</strong> Aptitude &amp; reasoning speed drill (Quant + Logic + 1 RC or grammar set).</li>
            <li><strong>90 minutes:</strong> 2–3 DSA problems following a single sheet (no jumping platforms).</li>
            <li><strong>25 minutes:</strong> Core CS revision (1 DBMS/SQL, OS, or OOPs concept) + project explanation practice.</li>
          </ul>
        `
      }
    ],
    faqs: [
      { q: 'Are free websites enough to crack campus placements in India?', a: 'Yes. Many students clear both service-based (TCS, Infosys, Wipro) and product-based interviews using completely free resources: IndiaBIX/DailyReasoning for aptitude, Striver A2Z + LeetCode free tier for DSA, GeeksforGeeks articles for Core CS, and Unstop for hiring challenges.' },
      { q: 'Which website is best specifically for TCS NQT aptitude?', a: 'Combine IndiaBIX or DailyReasoning offline mocks (for foundation speed in Quant, Verbal, and Reasoning) with PrepInsta to understand exact company-specific section structures and past question styles.' },
      { q: 'Should I start with DSA or Aptitude for campus placements?', a: 'Prepare both in parallel. Aptitude gets you past the online screening test, while DSA and Core CS decide technical interview selection. Even 30 minutes of daily aptitude prevents a surprise elimination on drive day.' }
    ]
  },
  {
    slug: 'best-topics-to-cover-before-exams',
    title: 'Best Topics to Cover Before Exams: High-Weightage Revision Checklist',
    seoTitle: 'Best Topics to Cover Before Exams: High-Weightage Checklist | DailyReasoning',
    description: 'Short on time before SSC CGL, IBPS PO, CAT, GATE GA, or TCS NQT? Use this 80/20 high-weightage topic checklist across Quant, Reasoning, Verbal & DI.',
    keywords: 'best topics to cover before exams, high weightage aptitude topics, important reasoning topics for exams, last minute exam revision checklist, SSC IBPS CAT important topics',
    category: 'Revision',
    color: 'verbal',
    readTime: '7 min read',
    published: '2026-12-23',
    updated: '2026-12-28',
    featured: false,
    quickAnswer: 'Before any aptitude or competitive exam, prioritize high-weightage core chapters first: Percentages, Ratio & Proportion, Profit & Loss, Averages, Time & Work, and Time-Speed-Distance in Quant; Seating/Puzzles, Coding-Decoding, Series, Syllogisms, and Blood Relations in Reasoning; Reading Comprehension and Grammar Spot-the-Error in Verbal; and Tables/Pie/Bar Data Interpretation.',
    takeaways: [
      'Percentages and Ratios unlock nearly half of Quantitative Aptitude AND Data Interpretation.',
      'Focus on exam-specific weightage: Advanced Math for SSC CGL, Puzzles + DI for IBPS, Arithmetic + Algebra for CAT.',
      'Skip low-weightage niche chapters in the final 10 days—revise formulas and your error log instead.',
      'Pair every topic on this list directly with our printable Formula Sheets Hub.'
    ],
    sections: [
      {
        id: 'universal-tier-1',
        heading: 'Tier 1: Must-Master Topics for Almost Every Exam',
        html: `
          <p>Whether you are taking a banking exam, SSC, UPSC CSAT, MBA entrance, or campus placement test, these chapters show up over and over again:</p>
          <ul>
            <li><strong>Quantitative Aptitude:</strong> Percentages, Ratios &amp; Proportion, Profit/Loss &amp; Discount, Averages &amp; Ages, Time &amp; Work (with Pipes), Time, Speed &amp; Distance (Trains/Boats), Simple &amp; Compound Interest, Number System &amp; Divisibility.</li>
            <li><strong>Logical Reasoning:</strong> Number &amp; Letter Series, Coding-Decoding, Seating Arrangement &amp; Puzzles, Syllogisms, Blood Relations, Direction Sense, Ranking &amp; Ordering.</li>
            <li><strong>Verbal Ability:</strong> Reading Comprehension (Main Idea &amp; Inference), Subject-Verb Agreement &amp; Error Spotting, Para-Jumbles, Synonyms/Antonyms in context.</li>
            <li><strong>Data Interpretation:</strong> Tables, Bar Graphs, Line Graphs, and Pie Charts (converting % to degrees via <code>× 3.6°</code>).</li>
          </ul>
          <p>Grab every formula for these chapters in one printable page inside our <a href="../formulas/index.html">Formula Sheets Hub</a>.</p>
        `
      },
      {
        id: 'exam-matrix',
        heading: 'Exam-by-Exam High-Weightage Priority Matrix',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Exam</th><th>Top Quant Priorities</th><th>Top Reasoning / Verbal Priorities</th></tr>
              </thead>
              <tbody>
                <tr><td><strong><a href="../exams/ssc-cgl.html">SSC CGL</a></strong></td><td>Geometry, Mensuration, Algebra, Trigonometry, Arithmetic</td><td>Coding-Decoding, Series, Analogy, Non-verbal mirror/paper fold</td></tr>
                <tr><td><strong><a href="../exams/ibps-po.html">IBPS PO</a> / <a href="../exams/sbi-po.html">SBI PO</a></strong></td><td>DI (Caselets/Tables/Graphs), Quadratic Eq., Number Series, Arithmetic</td><td>Floor/Box/Circular Puzzles (50–60%!), Syllogism, Inequalities</td></tr>
                <tr><td><strong><a href="../exams/cat.html">CAT</a></strong></td><td>Arithmetic (35–45%), Algebra, Geometry, Numbers</td><td>VARC Reading Comp (16/24 Q!), DILR Arrangements &amp; Tournaments</td></tr>
                <tr><td><strong><a href="../exams/tcs-nqt.html">TCS NQT</a></strong></td><td>Number System, Percentages, TSD, Time &amp; Work, P&amp;C, Probability</td><td>Syllogism, Blood Relations, Visual Patterns, Cloze &amp; Error Spotting</td></tr>
                <tr><td><strong><a href="../exams/gate-ga.html">GATE GA</a></strong></td><td>Ratios, Percentages, Geometry, Probability, Graphs</td><td>Spatial rotation/paper folding, Analytical deduction, Grammar</td></tr>
                <tr><td><strong><a href="../exams/upsc-csat.html">UPSC CSAT</a></strong></td><td>Number System (huge share!), Remainders, P&amp;C, Percentages</td><td>Inference-heavy Reading Comprehension, Assumptions, Syllogisms</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'final-7-days',
        heading: 'What to Revise (and Skip) in the Final 7 Days',
        html: `
          <ul>
            <li><strong>Revise heavily:</strong> Formula sheets, square/cube/fraction tables, your personal error notebook, and 2–3 timed sectional tests on your strongest areas to keep confidence sharp.</li>
            <li><strong>Skip completely:</strong> Starting a brand-new topic from zero 48 hours before the exam. New unpracticed methods panic your working memory and steal marks from chapters you already know well.</li>
          </ul>
          <p>Comparing two exams at once? Check our <a href="./ssc-cgl-vs-ibps-po-vs-cat-aptitude-guide.html">SSC CGL vs IBPS PO vs CAT Aptitude Breakdown</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Which single math chapter helps the most across aptitude exams?', a: 'Percentages—paired closely with Ratios & Proportion. Once you master fraction-to-percentage equivalents and multiplier scaling, Profit & Loss, Interest, Data Interpretation, Mixtures, and even Probability comparisons become dramatically faster.' },
      { q: 'Should I skip Geometry and Trigonometry for Bank exams?', a: 'Yes, for IBPS PO and SBI PO Prelims/Mains focus primarily on Data Interpretation, Arithmetic, Speed Math, and Quadratic Equations. Geometry and Trigonometry are heavy in SSC CGL and CAT, not in banking exams.' },
      { q: 'How can I revise all aptitude formulas quickly the night before an exam?', a: 'Do not read full textbooks. Spend 30–40 minutes scanning a single printed cheat sheet—like DailyReasoning’s Quantitative, Logic, Verbal, and DI Formula Sheets—and re-solve 1 mistake per key chapter.' }
    ]
  },
  {
    slug: 'how-to-stop-making-silly-mistakes-in-exams',
    title: 'How to Stop Making Silly Mistakes in Mock Tests & Real Exams',
    seoTitle: 'How to Stop Making Silly Mistakes in Exams (Type A/B/C Fix) | DailyReasoning',
    description: 'Losing 10–20 marks to careless errors? Fix reading slips, unit mismatches, and arithmetic mistakes permanently with the 3-type Error Log method.',
    keywords: 'how to avoid silly mistakes in exams, silly mistakes in mock tests, careless calculation errors, exam accuracy tips, stop misreading questions',
    category: 'Exam Strategy',
    color: 'visual',
    readTime: '6 min read',
    published: '2026-12-24',
    updated: '2026-12-28',
    featured: false,
    quickAnswer: 'To stop making silly mistakes, classify every wrong answer into Reading Slips (missed "NOT", wrong units, wrong variable asked), Calculation Slips (sign error, wrong table recall), or Premature Rounding. Build a micro-checklist for the final 3 seconds before clicking Save & Next: re-read the asked quantity, verify units, and sanity-check the sign/magnitude.',
    takeaways: [
      '"Silly mistake" is a lazy label—every careless error has a specific, repeatable trigger.',
      'Most lost marks come from just 3 habits: misreading units, solving for x when 2x was asked, and sign flips.',
      'A 3-second final check before clicking Save & Next catches over half of all preventable slips.',
      'Write clean intermediate steps on a gridded rough sheet instead of juggling negative signs mentally.'
    ],
    sections: [
      {
        id: 'three-types',
        heading: 'Categorize Every Silly Mistake Into 3 Buckets',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Error Type</th><th>Common Example</th><th>Instant Fix</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Type A — Reading Slip</strong></td><td>Ignoring <em>"NOT"</em>, <em>"except"</em>, <em>"respectively"</em>, or giving A's age instead of B's</td><td>Whisper/trace the final 6 words of the question before solving</td></tr>
                <tr><td><strong>Type B — Unit / Base Slip</strong></td><td>Adding km/h directly to meters, or dividing profit % by SP instead of CP</td><td>Write the unit right next to your final number (<code>m/s</code>, <code>₹</code>, <code>years</code>)</td></tr>
                <tr><td><strong>Type C — Calculation Slip</strong></td><td><code>17 × 6 = 92</code>, dropping a minus sign, or wrong decimal shift</td><td>Cross-check with the unit digit or reverse estimation before locking</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'three-second-check',
        heading: 'The 3-Second Pre-Click Verification Ritual',
        html: `
          <p>Before you tap <strong>Save &amp; Next</strong>, spend literally 3 seconds verifying three things:</p>
          <ol>
            <li><strong>Variable check:</strong> Did they ask for <em>total</em> or <em>difference</em>? <em>Present</em> age or age <em>5 years ago</em>? <em>Diameter</em> or <em>radius</em>?</li>
            <li><strong>Unit check:</strong> Seconds vs minutes, meters vs kilometers, annual vs half-yearly compounding?</li>
            <li><strong>Magnitude check:</strong> Does the number make real-world sense? (A boat upstream can't be faster than downstream; a discount can't yield a higher price.)</li>
          </ol>
        `
      },
      {
        id: 'mental-load',
        heading: 'Stop Trying to Impress Yourself With Mental Algebra',
        html: `
          <p>Doing simple multiplications in your head saves 2 seconds. Doing 3-step simultaneous equations with minus signs in your head loses 2.5 marks. Write every sign flip cleanly on your rough sheet and save mental math for anchor shortcuts you actually own (see <a href="./mental-math-shortcuts-for-competitive-exams.html">15 Mental Math Shortcuts</a>).</p>
          <div class="tip-box"><strong>Track your top 3 triggers:</strong> Keep a sticky note inside your notebook with your 3 most frequent slips (e.g., "Check diameter vs radius", "Train + platform length", "Ratio order A:B vs B:A"). Read it for 30 seconds right before every mock.</div>
        `
      }
    ],
    faqs: [
      { q: 'How many marks do students typically lose to silly mistakes?', a: 'Across timed aptitude mocks, students routinely lose 8% to 15% of their total possible score to preventable reading, unit, and calculation errors—often enough to drop below a cutoff despite knowing the syllabus.' },
      { q: 'Will double-checking every answer slow me down too much?', a: 'Don’t re-solve every question from scratch. A focused 3-second check (asked variable, units, magnitude) adds barely 2 minutes over a 40-question set while rescuing multiple marks.' }
    ]
  }
];
