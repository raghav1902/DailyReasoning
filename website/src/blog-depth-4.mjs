// Deep-dive expansion modules for Blogs 16–20 (bringing each article to 1,550–1,900+ substantive words).
export const BLOG_DEPTH_4 = {
  'infosys-wipro-accenture-capgemini-exam-patterns': {
    sections: [
      {
        id: 'pseudocode-worked-example',
        heading: 'Worked Example: Tracing a Classic Placement Pseudocode Trap',
        html: `
          <p>Trace this short loop cleanly on paper before glancing at the answer—it mirrors the exact style tested in Infosys, Accenture, and Capgemini drives:</p>
          <div class="tip-box"><code>Integer a = 2, b = 3, sum = 0<br>For i = 1 to 4<br>&nbsp;&nbsp;sum = sum + (a * i)<br>&nbsp;&nbsp;If (i % 2 == 0) Then a = a + 1 Else b = b + a<br>End For<br>Print (sum + b)</code></div>
          <p>Build a 4-row mini trace table instead of guessing mentally:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>i</th><th>a (start)</th><th>sum update</th><th>If (i % 2 == 0)</th><th>End (a, b, sum)</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>2</td><td>0 + 2×1 = 2</td><td>False → b = 3 + 2 = 5</td><td>(2, 5, 2)</td></tr>
                <tr><td>2</td><td>2</td><td>2 + 2×2 = 6</td><td>True → a = 2 + 1 = 3</td><td>(3, 5, 6)</td></tr>
                <tr><td>3</td><td>3</td><td>6 + 3×3 = 15</td><td>False → b = 5 + 3 = 8</td><td>(3, 8, 15)</td></tr>
                <tr><td>4</td><td>3</td><td>15 + 3×4 = 27</td><td>True → a = 3 + 1 = 4</td><td>(4, 8, 27)</td></tr>
              </tbody>
            </table>
          </div>
          <p>Final printed value: <code>sum + b = 27 + 8 = 35</code>. That tiny trace table takes 25 seconds and guarantees 100% accuracy where rushed mental tracing slips on <code>i = 3</code>.</p>
        `
      },
      {
        id: 'essay-and-spoken-comm',
        heading: 'Scoring High on Wipro Essay & Accenture Communication Rounds',
        html: `
          <p>Technical students often underestimate non-coding elimination filters—and get knocked out right after solving the coding questions!</p>
          <ul>
            <li><strong>Wipro Automated Essay (18–20 min):</strong> Use a rock-solid 4-paragraph structure (~220–260 words): <em>Intro (define topic + clear stance, 2–3 lines) → Body 1 (key benefit/reason + concrete example) → Body 2 (challenge/counterpoint + practical fix) → Conclusion (crisp 2-line wrap).</em> Leave the final 2 minutes strictly to catch typos, missing spaces, and subject-verb agreement slips.</li>
            <li><strong>Accenture Spoken Communication Test:</strong> Sit in a genuinely quiet room with a clean wired headset mic. Speak at a calm, clear moderate pace—rushing creates dropped syllables that automated speech graders penalize far more than speaking slightly slower with clean pronunciation.</li>
          </ul>
        `
      },
      {
        id: 'two-week-sprint-plan',
        heading: 'The 14-Day Multi-Company IT Placement Prep Sprint',
        html: `
          <ol>
            <li><strong>Days 1–5 (Core Aptitude + Speed):</strong> Percentages, Ratios, TSD, Time &amp; Work, P&amp;C, Probability, Syllogisms, Blood Relations, Series, RC. Practice 30 timed MCQs daily in DailyReasoning or IndiaBIX.</li>
            <li><strong>Days 6–9 (Pseudocode + Core CS):</strong> Trace 10 pseudocode output puzzles daily (loops, recursion, bitwise, arrays). Revise OOPs pillars, SQL joins/normalization, OS scheduling, and basic CN layers.</li>
            <li><strong>Days 10–12 (Coding + Cognitive Games):</strong> Solve 2 easy–medium array/string/HashMap problems daily on HackerRank UI + play sequence recall, grid path, and spatial puzzles for Capgemini/Accenture readiness.</li>
            <li><strong>Days 13–14 (Mock Simulation + Essay/Comm):</strong> Run 1 full timed mock, 1 20-min typed essay, and read 2 mock STAR interview scripts aloud.</li>
          </ol>
        `
      }
    ],
    faqs: [
      { q: 'What is the toughest round for most students in Capgemini Exceller?', a: 'Pseudocode combined with Data Structures MCQs typically causes the sharpest elimination, followed by unfamiliar game-based aptitude modules where rushing hurts efficiency scores.' },
      { q: 'Do Infosys, Wipro, and Accenture allow switching between sections?', a: 'Usually no—most blocks enforce strict per-section timers or sequential locking. Always read the live test-platform instruction banner carefully before clicking Start.' },
      { q: 'Can non-CS branch students (ECE, Mechanical, Civil) clear these IT drives?', a: 'Yes, thousands do every year! Nail core Aptitude, basic C/Python/Java loops, arrays, SQL fundamentals, and one solid project you can explain clearly.' }
    ]
  },
  'active-recall-spaced-repetition-feynman-guide': {
    sections: [
      {
        id: 'science-behind-forgetting',
        heading: 'Why Cramming Evaporates Within 72 Hours',
        html: `
          <p>Human memory follows a steep forgetting curve: without active review, a huge share of newly read facts fades within 24–72 hours. Cramming 8 hours the night before exploits short-term recognition—which lets you recognize definitions passively right up until a stressful exam question asks you to <em>apply</em> two concepts together from memory.</p>
          <p>Every time you force your brain to retrieve an answer cold (even right when it feels slightly rusty!), you trigger what cognitive psychologists call the <strong>testing effect</strong>—rewiring recall pathways to fire faster and survive higher exam pressure.</p>
        `
      },
      {
        id: 'subject-by-subject-recall',
        heading: 'How to Apply Active Recall & Feynman to Each Exam Subject',
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Subject</th><th>Active Recall Method</th><th>Feynman Check Question</th></tr></thead>
              <tbody>
                <tr><td><strong>Quantitative Aptitude</strong></td><td>Blank-page formula dump + mixed closed-book MCQs</td><td>"Why does average speed equal <code>2ab/(a+b)</code> instead of <code>(a+b)/2</code>?"</td></tr>
                <tr><td><strong>Logical Reasoning</strong></td><td>Re-solve 3 missed puzzles cleanly 5 days later without notes</td><td>"Why does 'All A are B' fail to prove 'All B are A'?"</td></tr>
                <tr><td><strong>English / Verbal</strong></td><td>Daily Leitner deck of missed words, idioms &amp; grammar rules</td><td>"What exact clue separates the opening sentence in a Para-Jumble?"</td></tr>
                <tr><td><strong>Core CS / GK / Polity</strong></td><td>Blurting mind-maps after reading 2 pages + flashcard tests</td><td>"How does a SQL LEFT JOIN differ from an INNER JOIN with a 3-row example?"</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'sample-14-day-tracker',
        heading: 'A Simple 1-3-7-14 Spaced Revision Calendar You Can Run on Paper',
        html: `
          <p>No complicated apps needed—draw a 5-column checkbox tracker in the back of your notebook:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Chapter / Topic</th><th>Day 0 (Learn)</th><th>+1 Day</th><th>+3 Days</th><th>+7 Days</th><th>+14 Days</th></tr></thead>
              <tbody>
                <tr><td>Percentages &amp; Profit-Loss</td><td>Dec 1</td><td>Dec 2 (✓)</td><td>Dec 4 (✓)</td><td>Dec 8 (✓)</td><td>Dec 15 (✓)</td></tr>
                <tr><td>Time, Speed &amp; Distance</td><td>Dec 3</td><td>Dec 4 (✓)</td><td>Dec 6 (✗→reset)</td><td>Dec 10</td><td>Dec 17</td></tr>
                <tr><td>Syllogisms &amp; Clocks</td><td>Dec 5</td><td>Dec 6 (✓)</td><td>Dec 8 (✓)</td><td>Dec 12</td><td>Dec 19</td></tr>
              </tbody>
            </table>
          </div>
          <p>Notice Row 2: if a +3-day recall drops below 80% accuracy, mark <code>✗</code> and reset it back to a quick next-day refresh. That single honest feedback rule saves you from wasting hours re-reading chapters you already mastered while quietly fixing fragile ones.</p>
        `
      },
      {
        id: 'pairing-with-interleaving',
        heading: 'Bonus Accelerator: Mix Interleaving Into Your Spaced Reviews',
        html: `
          <p>Instead of practicing 15 Profit &amp; Loss problems together during Day +7 review, mix 3 Profit &amp; Loss + 3 Time &amp; Work + 3 Syllogisms + 3 Grammar items into a single 15-minute set. Interleaving forces your brain to choose <em>which method applies</em>—mirroring real competitive exams directly.</p>
        `
      }
    ],
    faqs: [
      { q: 'How long should each Leitner flashcard session take?', a: 'Keep it crisp—12 to 20 minutes maximum, ideally right after waking or in the final half-hour before sleep. Short daily consistency massively outperforms bloated 2-hour flashcard marathons that cause burnout.' },
      { q: 'Is writing flashcards by hand better than using Anki?', a: 'Handwritten index cards slow you down slightly in a good way (forcing concise wording and deeper encoding), while digital apps like Anki excel when managing 500+ vocabulary or static GK facts automatically. Pick whichever you will actually open every single day.' },
      { q: 'Does the Feynman Technique work for math formulas too?', a: 'Yes! Explaining why a formula holds—for instance, why trailing zeros in n! depend on factors of 5 instead of 2—turns fragile rote memorization into flexible understanding that handles exam twists effortlessly.' }
    ]
  },
  'stop-doomscrolling-while-studying': {
    sections: [
      {
        id: 'friction-ladder',
        heading: 'The Friction Ladder: Match Your Fix to How Hooked You Feel',
        html: `
          <p>Mild distraction doesn't need extreme measures, while heavy exam-week doomscrolling needs real physical friction. Climb one rung up until your daily study hours feel effortless again:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Level</th><th>Current Habit</th><th>Practical Fix</th></tr></thead>
              <tbody>
                <tr><td><strong>Level 1 (Mild)</strong></td><td>Glancing at notifications 5–6×/hr</td><td>Do Not Disturb + place phone face-down across the desk</td></tr>
                <tr><td><strong>Level 2 (Moderate)</strong></td><td>Opening reels on "5-min breaks"</td><td>Other-Room Rule + screen-free breaks + greyscale display</td></tr>
                <tr><td><strong>Level 3 (Heavy)</strong></td><td>Losing 2–3 hrs/day autopilot scrolling</td><td>Temporary uninstall of short-video apps + scheduled app blockers + analog study blocks</td></tr>
                <tr><td><strong>Level 4 (Crisis)</strong></td><td>Doomscrolling past 1 AM nightly</td><td>Charge phone outside bedroom + physical ₹300 alarm clock + accountability partner check-in</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'dopamine-detox-myth',
        heading: 'Skip Extreme "Dopamine Detox" Fads — Do Sustainable Swaps Instead',
        html: `
          <p>Sitting in a dark blank room staring at the wall for 24 hours makes for flashy YouTube videos, but rarely fixes next Tuesday's study block. Build <strong>realistic, genuinely enjoyable offline replacements</strong> for the tiny moments where you usually reach for a feed:</p>
          <ul>
            <li><strong>Instead of morning bed-scrolling:</strong> Drink water, open curtains for daylight, and knock out 1 short 5-minute puzzle warm-up or review 3 formulas.</li>
            <li><strong>Instead of stressful mid-break news/memes:</strong> Do 10 wall push-ups, refill your water bottle, stretch shoulders, or step outside for fresh air.</li>
            <li><strong>Instead of late-night scrolling:</strong> Read 10 pages of a light paperback book or plan tomorrow's top 3 tasks on paper so your brain closes open loops calmly before sleep.</li>
          </ul>
        `
      },
      {
        id: 'relapse-rule',
        heading: 'What to Do Right After You Slip and Scroll for 40 Minutes',
        html: `
          <p>The hidden enemy isn't one 40-minute slip—it's the <strong>"already ruined the whole day" spiral</strong> that turns 40 minutes into 6 wasted hours. Use a zero-shame 30-second reset: close the app, toss the phone into another room, splash cool water on your face, set a tiny <strong>15-minute comeback timer</strong>, and solve just 5 easy questions. Getting back in the chair immediately breaks the guilt loop cold.</p>
          <p>Check out our <a href="./how-to-focus-more-on-exams.html">Focus Guide</a> and <a href="./prepare-competitive-exams-with-college-or-job.html">Balancing College/Job + Exams</a> for sustainable daily routines.</p>
        `
      }
    ],
    faqs: [
      { q: 'I need Telegram and YouTube for study PDFs and classes—how do I avoid getting distracted there?', a: 'Download needed PDFs once a day in a single 10-minute batch (e.g., 8:00 PM), turn off group notifications permanently, and mute all non-essential channels. Read downloaded PDFs offline in Airplane Mode or print your key formula sheets.' },
      { q: 'How long does it take to break the automatic phone-checking urge?', a: 'With consistent physical friction (phone in another room during deep blocks + phone-free mornings), most students notice the reflexive itch drops sharply within 7 to 10 days.' },
      { q: 'Is taking one guilt-free entertainment hour in the evening okay?', a: 'Yes! Scheduled enjoyment AFTER hitting your daily study checklist satisfies relaxation cleanly without hijacking your peak focus hours.' }
    ]
  },
  'hr-interview-questions-freshers-star-method': {
    sections: [
      {
        id: 'more-hr-questions',
        heading: '6 More High-Frequency Fresher HR Questions (& Winning Angles)',
        html: `
          <p>Beyond behavioral STAR prompts, campus HR panels almost always open or close with these classic questions. Keep your answers short, genuine, and structured:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Question</th><th>What HR Evaluates</th><th>Best Angle</th></tr></thead>
              <tbody>
                <tr><td><strong>"Tell me about yourself."</strong></td><td>Clarity, confidence &amp; relevance</td><td>90-sec Present → Past → Future pitch (Degree/Stack → 1–2 Projects/Internship → Why this role)</td></tr>
                <tr><td><strong>"Why do you want to join our company?"</strong></td><td>Preparation &amp; genuine fit</td><td>Mention 1 real product, scale fact, tech domain, or training culture—never generic praise</td></tr>
                <tr><td><strong>"Where do you see yourself in 5 years?"</strong></td><td>Growth mindset &amp; stability</td><td>Talk about growing depth in engineering/analytics, owning modules &amp; mentoring juniors</td></tr>
                <tr><td><strong>"What is your biggest weakness?"</strong></td><td>Honesty + improvement action</td><td>Share a real past habit (e.g., saying yes too fast, skipping docs early) + concrete fix you now use</td></tr>
                <tr><td><strong>"Are you open to relocation / shifts?"</strong></td><td>Flexibility</td><td>Give a clear honest answer aligned with your real constraints—avoid misleading later</td></tr>
                <tr><td><strong>"Do you have any questions for us?"</strong></td><td>Curiosity &amp; engagement</td><td>Ask smart role-focused questions: team onboarding, learning roadmap, or Day-90 expectations</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'red-flags-avoid',
        heading: '5 Subtle Mistakes That Hurt Otherwise Good HR Answers',
        html: `
          <ul>
            <li><strong>Trashing teammates or professors:</strong> Even if a teammate genuinely slacked off, frame it professionally around alignment, clear task splits, and shipping the project anyway.</li>
            <li><strong>Using "we" for the entire story:</strong> Interviewers can't evaluate what <em>you</em> did if every sentence starts with "we designed" or "we coded." Credit the team briefly, then specify your exact piece cleanly.</li>
            <li><strong>Rambling past 2 minutes:</strong> Nervous candidates stack extra backstory until the panel stops listening. Pause cleanly after your Result sentence and smile.</li>
            <li><strong>Saying "No questions, thank you":</strong> Always keep 2 genuine role questions ready—it signals active interest in doing the job well.</li>
            <li><strong>Sounding rehearsed like a textbook:</strong> Practice speaking your 5 stories out loud in front of a mirror or voice recorder twice—aim for calm conversational tone, not speed-reading.</li>
          </ul>
        `
      },
      {
        id: 'salary-and-closing',
        heading: 'Handling Online Video Interviews Smoothly',
        html: `
          <p>For virtual campus rounds: sit facing a bright window/lamp (never backlit), place the camera at eye level, keep water + your printed resume out of frame beside the screen, close extra tabs so notifications stay silent, and look directly at the camera lens when delivering your opening 30-second intro.</p>
          <p>Pair this with our guides on <a href="./ats-fresher-resume-mistakes-placements.html">ATS Fresher Resume Fixes</a> and <a href="./best-websites-for-campus-placements.html">Best Placement Prep Websites</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'How long should my "Tell me about yourself" answer be?', a: 'Aim for 60 to 90 seconds—long enough to highlight your degree, top technical/aptitude strengths, 1–2 real projects or internships, and why you’re excited about the role, without reciting your entire 10th-grade bio.' },
      { q: 'What should I answer if asked about a low semester CGPA or active backlog history?', a: 'Own it concisely without excuses, explain clearly what study/time habit changed afterward, and pivot straight to your upward trend in recent semesters, working projects, or skills you built independently.' },
      { q: 'Are HR rounds just a formality after clearing technical interviews?', a: 'No! Strong companies reject candidates in the HR round every drive for poor communication clarity, arrogance, red-flag attitude about teamwork, or obvious contradictions with their resume.' }
    ]
  },
  'prepare-competitive-exams-with-college-or-job': {
    sections: [
      {
        id: 'energy-mapping',
        heading: 'Match Tasks to Brain Energy (Not Just Clock Hours)',
        html: `
          <p>When you only have 3 hours outside a full-time job or college classes, stuffing a brutal Data Interpretation caselet into 10:15 PM after debugging code all day guarantees frustration and zero retention. Sort every syllabus task into three energy tiers:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Energy Level</th><th>Best Time Window</th><th>Exact Tasks to Assign</th></tr></thead>
              <tbody>
                <tr><td><strong>High Energy</strong></td><td>Early morning (pre-work/college) &amp; Sat/Sun mornings</td><td>New Quant chapters, Geometry/Algebra proofs, full mocks, tough DILR puzzles</td></tr>
                <tr><td><strong>Medium Energy</strong></td><td>Early evening / post-college break</td><td>Timed mixed MCQs, Reading Comprehension passages, Mock Error-Log analysis</td></tr>
                <tr><td><strong>Low Energy</strong></td><td>Commute, lunch break, late evening wind-down</td><td>Formula flashcards, vocabulary, static GK, offline 5-min puzzles, light PYQ skims</td></tr>
              </tbody>
            </table>
          </div>
          <p>This one shift doubles output per hour without stealing a single extra minute of sleep.</p>
        `
      },
      {
        id: 'five-micro-pockets',
        heading: 'Recover 60+ Hidden Minutes Daily Without Waking at 4 AM',
        html: `
          <p>You already own tiny forgotten slices of daylight—stacking four of them quietly adds an entire extra study session every single weekday:</p>
          <ul>
            <li><strong>Commute (20–30 min):</strong> Listen to clean current-affairs summaries or solve offline logic/quant micro-drills in DailyReasoning instead of social feeds.</li>
            <li><strong>Pre-lecture / pre-meeting gap (10 min):</strong> Run 10 Leitner flashcards or mentally review 1 printed <a href="../formulas/index.html">formula sheet</a> section.</li>
            <li><strong>Lunch tail (15 min):</strong> Eat calmly away from screens, then spend the last 10–15 minutes reading 1 short editorial passage for RC fluency.</li>
            <li><strong>Evening transition (10 min):</strong> Skip "just checking reels for 5 minutes" right after walking home—take a quick water/wash reset and dive straight into your written evening task.</li>
          </ul>
        `
      },
      {
        id: 'month-by-month-timeline',
        heading: 'How to Adjust Your Timeline Realistically',
        html: `
          <p>Working aspirants fail most often by copying a full-time topper's 60-day crash timetable—hitting burnout by Day 18 and quitting. Scale honestly instead:</p>
          <ol>
            <li><strong>Months 1–3 (Syllabus Core):</strong> Complete high-weightage foundation chapters cleanly during golden morning slots. Skip obscure niche topics until basics clear 80% accuracy.</li>
            <li><strong>Months 4–5 (Sectionals &amp; Speed):</strong> Add strict 15–25 min evening sectional drills and 1 analyzed mock every Saturday morning.</li>
            <li><strong>Final 4–6 Weeks (Peak &amp; Leave Planning):</strong> Take 2 full mocks weekly, review your Error Log ruthlessly, and—if your job permits—save 3–5 paid leave days right before the exam for calm final revision and rested sleep.</li>
          </ol>
        `
      },
      {
        id: 'social-and-sleep-rules',
        heading: 'Protect Sleep & Boundaries So You Last the Whole Season',
        html: `
          <p>Cutting sleep down to 4.5 hours works for exactly four days—then office focus tanks, silly mock errors double, and immunity crashes right before exam month. Lock a non-negotiable 6.5–7.5 hour sleep window, communicate your exam months kindly to friends/family (one relaxed Sunday evening catch-up keeps morale high!), and measure progress across weeks rather than single tiring days.</p>
        `
      }
    ],
    faqs: [
      { q: 'Should I quit my job to prepare full-time for competitive exams?', a: 'Usually no—keep your financial stability and test-taking calm intact unless you have already cleared preliminary stages, built strong consistent discipline over 6+ months, and have a clear financial safety net. Many top rankers crack SSC, Banking, CAT, and GATE while employed.' },
      { q: 'How do I handle college semester exams while prepping for placements or CAT/GATE?', a: 'Pause new aptitude chapters during your 10-day semester exam window, but protect a tiny 15-minute daily formula/puzzle habit so momentum stays warm—then ramp back up right after your last semester paper.' },
      { q: 'What is the #1 secret working toppers share about consistency?', a: 'Zero morning decision fatigue. Lay out exact books, problem numbers, and printed rough sheets on your desk the night before so your sleepy 5:30 AM self starts solving in under 60 seconds.' }
    ]
  }
};
