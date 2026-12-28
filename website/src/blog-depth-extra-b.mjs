// Second deep-dive layer (Batch B: 9 blogs) so every rendered <article> comfortably clears 1,550+ substantive words.
export const BLOG_DEPTH_EXTRA_B = {
  'how-to-stop-making-silly-mistakes-in-exams': {
    sections: [
      {
        id: 'environment-and-fatigue-slips',
        heading: 'Fix Hidden Physical Triggers Behind Careless Slips',
        html: `
          <p>Careless mistakes aren't purely a mental habit—physical fatigue, rushing posture, and eye strain quietly multiply arithmetic slips by minute 40 of any computer-based exam:</p>
          <ul>
            <li><strong>Tiny scribbled digits:</strong> Writing micro-numbers in the corner of your rough sheet makes a hastily looped <code>6</code> look like <code>0</code>, or a rushed <code>7</code> look like <code>1</code>. Keep handwriting slightly larger and space fraction lines cleanly—paper is cheap, lost negative marks aren't.</li>
            <li><strong>Dehydration &amp; stale focus:</strong> Even mild dehydration measurably slows working-memory accuracy. Sip plain water steadily before entering the hall and avoid heavy sugary snacks right before a morning test slot.</li>
            <li><strong>Skipping units on intermediate lines:</strong> Always tag numbers briefly when juggling ratios, times, or currencies (<code>40 m/s</code>, <code>3.5 hrs</code>, <code>₹120 MP</code>). Seeing the unit visually on paper stops you from adding km/h to m/s by reflex.</li>
            <li><strong>Hunching over the monitor:</strong> Locking your neck inches from the screen produces tunnel vision—you miss qualifiers like <em>"excluding Sundays"</em> or <em>"not necessarily true."</em> Sit back comfortably with the full question paragraph inside your peripheral field.</li>
          </ul>
          <p>Combine neat physical habits with your 3-second pre-click check (asked variable, unit, real-world sanity bound) and track your personal top-3 error triggers every Sunday. Within three weeks, those infuriating "I literally knew that!" losses drop sharply—adding effortless free points straight onto your final score.</p>
        `
      },
      {
        id: 'worked-mistake-audit',
        heading: 'Mini Audit: Spotting Reading Slips Before They Happen',
        html: `
          <p>Read this sample trap prompt rapidly like an exam clock is ticking: <em>"A shopkeeper marks an article 40% above cost price and allows a 25% discount. If the selling price is ₹420, what is the cost price, and how much profit in rupees did he earn?"</em></p>
          <p>Half of rushed students solve <code>CP = 420 / 1.05 = ₹400</code>, spot <strong>₹400</strong> sitting temptingly in Option A, and click instantly—missing that the prompt asked for <strong>profit in rupees (₹20)</strong> or both values! Option writers deliberately plant intermediate numbers (<code>x</code> when <code>2x</code> is asked, <code>CP</code> when <code>profit</code> is asked, <code>radius</code> when <code>diameter</code> is asked) as distractor traps. Assume every tempting clean match is a distractor until your eyes verify the final 6 words of the question one calm last time.</p>
        `
      }
    ]
  },
  'hr-interview-questions-freshers-star-method': {
    sections: [
      {
        id: 'preparing-your-5-story-bank',
        heading: 'How to Build Your Personal 5-Story Interview Bank in One Evening',
        html: `
          <p>Do not wait until an HR call arrives to invent examples on the spot. Grab one blank sheet tonight and sketch <strong>five real 4-bullet stories</strong> drawn from your own college projects, labs, clubs, sports, hackathons, or internships. Almost every behavioral prompt interviewers ask maps cleanly onto one of these five themes:</p>
          <ol>
            <li><strong>The Collaboration / Conflict Story:</strong> A genuine technical or scheduling disagreement resolved calmly using facts, prototyping, or compromise.</li>
            <li><strong>The Ownership / Initiative Story:</strong> Something broken, disorganized, or missing that you voluntarily stepped up to fix beyond your assigned part.</li>
            <li><strong>The Deadline / Pressure Story:</strong> A sudden scope shift, bug crash, or tight submission window navigated cleanly via prioritization and clear communication.</li>
            <li><strong>The Failure / Mistake Story:</strong> An honest error you owned early (never blaming teammates!), fixed thoroughly, and backed up with a permanent habit afterward.</li>
            <li><strong>The Fast-Learning Story:</strong> Picking up an unfamiliar framework, database, tool, or domain quickly enough to ship working output on a real project or internship.</li>
          </ol>
          <p>Write only <strong>8–12 keywords per letter</strong> (S, T, A, R) instead of stiff essays. Review those 5 story cards for 10 minutes the evening before any placement drive—you'll speak with authentic calm confidence instead of memorizing robotic scripts that break under follow-ups.</p>
        `
      },
      {
        id: 'smart-questions-for-hr',
        heading: '5 Smart Questions to Ask at the End of an HR Interview',
        html: `
          <p>When the panel asks, "Do you have any questions for us?", asking thoughtful role-oriented questions signals genuine curiosity and professionalism (skip asking about package/leave rules inside early screening rounds unless the recruiter invites it):</p>
          <ul>
            <li>"What does the typical first 90-day onboarding and learning curve look like for a fresher joining this team?"</li>
            <li>"Which engineering or analytical skills differentiate your strongest new graduates during year one?"</li>
            <li>"Could you share a bit about the types of live projects or client domains recent campus hires have contributed to?"</li>
            <li>"How does feedback and mentorship work across teams for early-career engineers/analysts?"</li>
            <li>"What are the next steps and approximate timeline in the selection process?"</li>
          </ul>
          <p>Wrap up warmly by thanking the panel by name, smiling naturally, and sending a concise follow-up note if you have a recruiter contact email. Pair crisp behavioral stories with clean technical fundamentals and you stand out instantly among hundreds of nervous fresher candidates.</p>
        `
      }
    ]
  },
  'infosys-wipro-accenture-capgemini-exam-patterns': {
    sections: [
      {
        id: 'core-cs-mcq-checklist',
        heading: 'High-Yield Core CS Checklist for Technical MCQs (Accenture & Capgemini)',
        html: `
          <p>Beyond aptitude and pseudocode tracing, technical MCQ blocks inside Accenture, Capgemini, and upgraded service-track assessments pull heavily from four foundational semester subjects. Revise these exact concepts cleanly over one focused weekend:</p>
          <ul>
            <li><strong>OOPs Pillars:</strong> Encapsulation vs Abstraction, Compile-time (overloading) vs Runtime polymorphism (overriding), Inheritance types &amp; diamond problem, Abstract classes vs Interfaces, Constructors/Destructors, Static vs Instance members.</li>
            <li><strong>DBMS &amp; SQL:</strong> Primary/Foreign/Candidate keys, Normalization (1NF, 2NF, 3NF, BCNF basics), ACID properties, INNER vs LEFT vs RIGHT vs FULL JOIN outputs, <code>GROUP BY</code> + <code>HAVING</code> vs <code>WHERE</code>, Subqueries &amp; Indexing basics.</li>
            <li><strong>Operating Systems:</strong> Process vs Thread, CPU scheduling basics (FCFS, SJF, Round Robin), Deadlock 4 Coffman conditions, Paging vs Segmentation, Virtual Memory &amp; Thrashing.</li>
            <li><strong>Data Structures &amp; Networks:</strong> Array vs Linked List time complexity, Stack (LIFO) vs Queue (FIFO), BFS vs DFS traversal, Binary Search Tree rules, OSI 7 layers &amp; TCP vs UDP differences, HTTP status codes (200, 301, 400, 401, 403, 404, 500).</li>
          </ul>
        `
      },
      {
        id: 'exam-day-checklist-oa',
        heading: 'Online Assessment Tech & Setup Checklist (Zero Avoidable Disqualifications)',
        html: `
          <p>Every placement season, capable students lose valid attempts to avoidable proctoring warnings, battery drops, or noisy Wi-Fi. Lock this 5-point check 30 minutes before launching any proctored Infosys, Wipro, Accenture, or Capgemini link:</p>
          <ol>
            <li><strong>Power &amp; Backup Internet:</strong> Laptop plugged directly into wall power; mobile hotspot tested and ready as instant backup if home Wi-Fi blips.</li>
            <li><strong>Clean Browser &amp; Background Apps:</strong> Close every extra tab, Discord, WhatsApp Desktop, antivirus popups, and notification banners—proctoring tools flag focus-loss tab switches immediately.</li>
            <li><strong>Camera Lighting &amp; Framing:</strong> Clear plain background, light source in front of your face (not behind!), stable surface, and zero people walking behind you during the session.</li>
            <li><strong>Rough Paper &amp; Water:</strong> Two clean blank A4 sheets + pen + clear water bottle placed right beside the keyboard before identity verification starts (so you never stand up mid-test).</li>
            <li><strong>Read Rules Before Clicking Start:</strong> Double-check whether negative marking applies, whether section jumping is disabled, and how many coding languages are supported on the compiler toolbar.</li>
          </ol>
          <p>Combine technical readiness, clean dry-run tracing, and calm proctoring hygiene—you will navigate all four major IT placement assessments reliably without nasty surprises.</p>
        `
      }
    ]
  },
  'mental-math-shortcuts-for-competitive-exams': {
    sections: [
      {
        id: 'divisibility-quick-reference',
        heading: 'Essential Divisibility Shortcuts for Fast Number System & Cancellation',
        html: `
          <p>Nothing speeds up fraction reduction, ratio checks, and Number System MCQs faster than glancing at a 5-digit number and killing common factors instantaneously:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Divisor</th><th>Fast Visual Check</th><th>Quick Example</th></tr></thead>
              <tbody>
                <tr><td><strong>3 &amp; 9</strong></td><td>Sum of digits divisible by 3 or 9</td><td><code>4,329 → 4+3+2+9 = 18</code> (÷9 ✓)</td></tr>
                <tr><td><strong>4 &amp; 8</strong></td><td>Last 2 digits ÷ 4; last 3 digits ÷ 8</td><td><code>7,512 → 512 ÷ 8 = 64</code> (÷8 ✓)</td></tr>
                <tr><td><strong>6</strong></td><td>Even (÷2) AND digit sum ÷ 3</td><td><code>414 → even &amp; sum 9</code> (÷6 ✓)</td></tr>
                <tr><td><strong>11</strong></td><td>(Odd-pos sum − Even-pos sum) = 0 or multiple of 11</td><td><code>2,728 → (2+2)−(7+8) = −11</code> (÷11 ✓)</td></tr>
                <tr><td><strong>12</strong></td><td>Passes BOTH ÷3 and ÷4 rules</td><td><code>1,536 → sum 15 (÷3), 36 (÷4)</code> ✓</td></tr>
                <tr><td><strong>25</strong></td><td>Ends in 00, 25, 50, or 75</td><td><code>3,875</code> (÷25 ✓)</td></tr>
              </tbody>
            </table>
          </div>
          <p>Bonus exam saver: <strong>cross-cancellation inside option bounds!</strong> Whenever you encounter an ugly expression like <code>(486 × 75) ÷ (18 × 25)</code>, cancel cleanly first: <code>486/18 = 27</code> and <code>75/25 = 3</code> → instant answer <code>81</code> in two seconds flat.</p>
        `
      },
      {
        id: 'three-week-fluency-plan',
        heading: 'How to Turn Shortcuts Into Automatic Reflexes in 21 Days',
        html: `
          <p>Reading a list of tricks once helps nobody under a ticking red clock—your brain reverts to slow school-style vertical multiplication under adrenaline unless shortcuts become muscle memory. Build reflex fluency in <strong>7 minutes every morning</strong>:</p>
          <ol>
            <li><strong>Days 1–7 (Fraction &amp; Speed Pairs):</strong> Convert 10 random percentages to fractions (and back) plus 5 km/h ↔ m/s speeds mentally while sipping morning water or waiting for the bus.</li>
            <li><strong>Days 8–14 (Squares, Cubes &amp; ×5/×25/×11):</strong> Spot everyday license-plate or bill numbers and run one rapid mental transform—squaring numbers ending in 5 or multiplying 2-digit bills by 11.</li>
            <li><strong>Days 15–21 (Real Exam Integration):</strong> Apply one chosen shortcut deliberately inside every practice set (e.g., LCM unit method for all Time &amp; Work, CI–SI gap formula for all 2-year interest Qs). Track total time saved per 10 questions!</li>
          </ol>
          <p>Also keep printable backup drills handy on <a href="../formulas/quantitative-aptitude-formulas.html">our Quantitative Aptitude Formula Sheet</a> and test rapid mental agility inside DailyReasoning's Focus and Numbers worlds.</p>
        `
      }
    ]
  },
  'mock-test-analysis-error-log-method': {
    sections: [
      {
        id: 'three-mock-pattern-audit',
        heading: 'How to Spot Hidden Patterns Across Your Last 3 Mocks',
        html: `
          <p>A single mock test shows snapshots; three consecutive mocks reveal your true habits. Every two weeks, lay your last three Error Logs side-by-side for ten minutes and look for repeating clusters:</p>
          <ul>
            <li><strong>Same chapter appearing 4+ times:</strong> That chapter isn't bad luck—it has a genuine conceptual gap or broken shortcut. Pause full mocks for two days, reopen chapter lessons, and drill 25 clean graduated problems on that topic alone.</li>
            <li><strong>Same error bucket dominating (&gt;50% of losses):</strong> If Silly Slips dominate, slow down and enforce the 3-second pre-click check. If Time Traps dominate, practice Pass 1 ruthless skipping and 30-second bailouts. If Concept Gaps dominate, return briefly to structured concept learning.</li>
            <li><strong>End-of-section crash:</strong> Notice whether accuracy collapses steeply in Questions 20–35 of a 20-minute section. That signals clock-panic rushing—usually cured by cutting out two time-draining stubborn problems earlier in the section!</li>
          </ul>
        `
      },
      {
        id: 'turn-error-log-into-score-boost',
        heading: 'Mini Walkthrough: Cutting 14 Lost Marks in One Week',
        html: `
          <p>Suppose Mock #6 gave you 61/100 on an IBPS PO Prelims pattern: Quant 18/30 (4 wrong), Reasoning 24/40 (3 wrong), English 19/30 (5 wrong). That's 12 wrong answers costing <strong>−3 negative marks directly</strong>—plus roughly <strong>15–18 missed easy marks</strong> lost to poor time allocation. Analyzing calmly reveals:</p>
          <ul>
            <li>2 wrong Quant items took 3+ minutes each inside a messy Caselet DI (skip earlier → recover time for 4 clean quadratic/arithmetic sitters).</li>
            <li>3 English misses were hasty extreme-word Reading Comp inferences ("always", "solely").</li>
            <li>2 Reasoning misses happened from swapping inward/outward facing direction arrows.</li>
          </ul>
          <p>Fixing just those three concrete behaviors—with zero brand-new syllabus crammed—routinely lifts Mock #7 and #8 cleanly into the 72–76/100 zone. Remember: top scorers rarely "know more formulas" than middle scorers; they simply harvest more of what they already know through calm, honest post-mock reviews.</p>
        `
      }
    ]
  },
  'prepare-competitive-exams-with-college-or-job': {
    sections: [
      {
        id: 'sunday-reset-system',
        heading: 'The 20-Minute Sunday Reset That Saves Your Entire Work Week',
        html: `
          <p>Full-time aspirants can improvise their Tuesday afternoon; working professionals and final-year students cannot. One tiny 20-minute Sunday evening planning ritual keeps weekdays frictionless even when office standups or lab assignments run chaotic:</p>
          <ol>
            <li><strong>Pick exactly 2 focus chapters for the week:</strong> Not 7! Attempting five subjects across 15 weekday hours leaves every chapter half-done. Finish two cleanly with practice sets and spaced reviews.</li>
            <li><strong>Pre-assign weekday mornings vs evenings:</strong> Write down Mon–Fri morning targets ("Mon: 15 TSD train Qs", "Tue: 12 Boat/Stream Qs") and light evening targets ("1 RC + 10 Syllogisms").</li>
            <li><strong>Download offline materials in one batch:</strong> Sync PDFs, formula sheets, or DailyReasoning offline lessons once on Sunday night so weekday commutes work even with spotty metro/bus signal.</li>
            <li><strong>Pick one non-negotiable minimum viable habit:</strong> Decide ahead of time what counts as "streak saved" on brutal workdays—e.g., 10 quick MCQs or 1 Five-Minute Mind workout—so one late meeting never wipes out the whole week.</li>
          </ol>
        `
      },
      {
        id: 'smart-use-of-leaves-and-holidays',
        heading: 'Using Holidays & Study Breaks Strategically',
        html: `
          <p>Treat 3-day long weekends and festival breaks like mini bootcamps without burning yourself out:</p>
          <ul>
            <li><strong>Morning block:</strong> One full-length timed mock under real exam conditions (same hour slot as your actual paper if possible).</li>
            <li><strong>Afternoon block:</strong> Deep Error-Log analysis + clearing one tough multi-hour chapter you keep deferring on tired weeknights (like Geometry proofs, complex Caselet DI, or long Number System sets).</li>
            <li><strong>Evening:</strong> Genuine guilt-free rest, family time, and hobbies—returning Monday morning genuinely refreshed instead of silently resenting your exam prep.</li>
          </ul>
          <p>Combine steady weekday micro-habits with rested weekend execution and you compete toe-to-toe with full-time aspirants while protecting your degree, paycheck, and peace of mind. Track progress honestly inside our <a href="../exams/index.html">Exams Hub</a> and revisit your printable <a href="../formulas/index.html">Formula Sheets</a> during every spare 10-minute break.</p>
        `
      }
    ]
  },
  'ssc-cgl-vs-ibps-po-vs-cat-aptitude-guide': {
    sections: [
      {
        id: 'dual-exam-weekly-plan',
        heading: 'Sample Weekly Schedule If You Are Targeting SSC CGL + IBPS PO Together',
        html: `
          <p>Many Indian graduates write both SSC and Banking exams in the same year—which works cleanly only when you explicitly separate the shared 60% foundation from the exam-specific 40% divergence. Use this simple Monday-to-Sunday split so neither exam quietly starves:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Day</th><th>Shared Foundation (60%)</th><th>Exam-Specific Divergence (40%)</th></tr></thead>
              <tbody>
                <tr><td><strong>Mon – Tue</strong></td><td>Arithmetic (%, Ratios, Profit/Loss, TSD, T&amp;W)</td><td><strong>SSC slot:</strong> Geometry, Mensuration &amp; Trigonometry</td></tr>
                <tr><td><strong>Wed – Thu</strong></td><td>Core Verbal (RC + Grammar) &amp; Syllogisms</td><td><strong>IBPS slot:</strong> Missing/Caselet DI &amp; Floor/Box Puzzles</td></tr>
                <tr><td><strong>Friday</strong></td><td>Number Series, Coding, Averages &amp; Error Log</td><td><strong>SSC slot:</strong> Algebra identities &amp; static GK highlights</td></tr>
                <tr><td><strong>Saturday</strong></td><td>Alternate full mock (Week A: SSC Tier 1 · Week B: IBPS Prelims)</td><td>60-min Error-Log analysis same day</td></tr>
                <tr><td><strong>Sunday</strong></td><td>Formula sheet recall + Leitner flashcards</td><td>Catch up weak topics from whichever exam is coming up next</td></tr>
              </tbody>
            </table>
          </div>
          <p>Shift to an 80/20 weighting toward whichever exam is within 30 days—never try to stay at peak speed for two wildly different mock formats on the exact same weekend.</p>
        `
      },
      {
        id: 'time-and-accuracy-mindset',
        heading: 'Why Switching Mock Strategies Between Exams Matters',
        html: `
          <p>The #1 hidden mistake dual-exam aspirants make is carrying one exam's pacing reflex straight into another. In <strong>SSC CGL Tier 1</strong>, clearing Reasoning quickly with familiar memorized theorems lets you hit 80%+ attempts cleanly. Carry that "rush every question!" reflex straight into <strong>CAT</strong> and negative marking (−1 per MCQ) plus subtle inference traps shred your percentile. Conversely, bring CAT's relaxed 2-minute reflection pace into <strong>IBPS PO Prelims</strong> and the 20-minute sectional lock slams shut with half your DI unanswered. Always take 4–5 consecutive exam-specific mocks immediately before any real exam date to recalibrate your internal stopwatch cleanly.</p>
        `
      }
    ]
  },
  'stop-doomscrolling-while-studying': {
    sections: [
      {
        id: 'design-study-desk-friction',
        heading: 'Redesign Your Study Desk in 5 Minutes (Make Focus the Default Path)',
        html: `
          <p>Good habits collapse when distractions take 1 tap while studying takes 5 minutes of setup. Invert the friction completely so starting focused work takes <strong>2 seconds</strong> and scrolling takes <strong>30 annoying seconds</strong>:</p>
          <ol>
            <li><strong>Leave the desk pre-loaded overnight:</strong> Open notebook, sharpened pen, printed <a href="../formulas/index.html">formula sheet</a>, and water bottle already sitting squarely in front of your chair. Zero morning hunt.</li>
            <li><strong>Sign out of social web apps on your laptop:</strong> Never stay logged into Instagram, Reddit, or X inside your study browser. Requiring a password + 2FA login every time breaks 80% of mindless muscle-memory tab opening instantaneously.</li>
            <li><strong>Use a physical cheap timer (or dedicated clock):</strong> Checking the time on your smartphone ("just glancing at the clock!") is the #1 Trojan horse that triggers 25 minutes of accidental notifications and scrolling. Keep a simple desk clock or wall watch nearby instead.</li>
            <li><strong>Move charging cables away from bed &amp; desk:</strong> Put your charger across the room near the doorway. Both late-night bed-scrolling and mid-lecture phone grabs fade dramatically once grabbing the phone forces you to stand up physically.</li>
          </ol>
        `
      },
      {
        id: 'audit-hidden-triggers',
        heading: 'Spot Your Exact 3 Emotional Triggers for Reaching for Your Phone',
        html: `
          <p>Notice the micro-second right BEFORE your hand shoots toward your pocket during study prep. Almost every doomscroll episode starts from one of three quiet triggers:</p>
          <ul>
            <li><strong>Confusion trigger:</strong> Hit a hard algebra line or confusing RC paragraph → pause, write the exact stuck step in plain English on scrap paper instead of escaping to a feed.</li>
            <li><strong>Boredom trigger:</strong> Long repetitive revision block → shorten to crisp 25-minute active-recall sprints with blank-page blurting so your brain stays actively challenged.</li>
            <li><strong>Fatigue / Stress trigger:</strong> Tired eyes after 3 hours or nagging exam worry → stand up, drink water, stretch outside, or take a clean 20-minute nap. Feeds never genuinely rest a tired mind—they just add noisy stimulation on top of exhaustion.</li>
          </ul>
          <p>Track your daily screen-free study blocks on a simple wall grid with clean checkmarks. Watching a 14-day chain grow builds genuine pride that effortlessly out-competes cheap algorithmic scrolling.</p>
        `
      }
    ]
  },
  'use-ai-chatgpt-gemini-for-exam-prep': {
    sections: [
      {
        id: 'building-a-personal-study-prompt-sheet',
        heading: 'How to Save a Reusable Prompt Sheet & Avoid Prompt Fatigue',
        html: `
          <p>Students frequently get hooked tweaking elaborate 400-word "mega prompts" instead of actually solving exam problems. Keep things dead simple: pin your favorite 3–4 short active-recall prompts (Socratic Quizzer, Feynman Grader, PYQ Trap Analyzer, Mock Debrief) inside one plain note or bookmarked chat thread called <code>Exam Tutor</code>, and keep every interaction tightly scoped to <strong>10–15 minutes per topic</strong>.</p>
          <p>Whenever you start a fresh thread, drop one quick 2-line context header so every answer hits your exact exam standard without repeating instructions:</p>
          <div class="tip-box"><code>Context: Preparing for [Exam Name, e.g., IBPS PO Prelims / SSC CGL Tier 1 / TCS NQT]. Keep explanations concise, exam-speed focused, and avoid fluff. Never reveal final answers before I attempt the question.</code></div>
        `
      },
      {
        id: 'offline-vs-ai-balance',
        heading: 'The 80/20 Balance Between Offline Practice and AI Tutoring',
        html: `
          <p>Think of AI as an incredible <strong>spotter</strong>—not someone who lifts the weights for you. Spending 20% of study time using AI to dissect mistakes, quiz tough definitions, mock HR questions aloud, or clarify confusing worked steps creates massive leverage. Spending 80% of study time reading generated explanations leaves you unprepared for silent, pen-and-paper, zero-internet exam halls.</p>
          <ul>
            <li><strong>80% Offline Solo Work:</strong> Pen-and-paper calculations, timed mock sections, clean 2×3 rough sheets, printable <a href="../formulas/index.html">formula sheets</a>, and distraction-free daily reasoning workouts in <a href="../index.html">DailyReasoning</a>.</li>
            <li><strong>20% Active AI Review:</strong> Post-mock blind spots, Feynman concept grading, flashcard generation, and STAR interview role-play.</li>
          </ul>
          <p>Hold that honest 80/20 split and AI becomes a genuine superpower for clearing cutoffs faster—without ever eroding your independent thinking speed or exam-day confidence.</p>
        `
      }
    ]
  }
};
