// Blogs 17–20: Active recall / Feynman, quitting doomscrolling, HR STAR interviews, and balancing college/job + exams.
export const BLOGS_PART_4 = [
  {
    slug: 'active-recall-spaced-repetition-feynman-guide',
    title: 'Active Recall, Spaced Repetition & Feynman Technique: Complete Revision System',
    seoTitle: 'Active Recall, Spaced Repetition & Feynman Technique Guide | DailyReasoning',
    description: 'Stop forgetting chapters right before exam day. Combine Active Recall, the 1-3-7-14 Spaced Repetition schedule, Leitner boxes, and the Feynman Technique.',
    keywords: 'active recall vs passive reading, spaced repetition schedule exams, Feynman technique study guide, Leitner system flashcards, how to remember what you study',
    category: 'Study Science',
    color: 'verbal',
    readTime: '7 min read',
    published: '2026-12-29',
    updated: '2026-12-29',
    featured: false,
    quickAnswer: 'Combine three evidence-backed methods into one revision loop: use the Feynman Technique to understand a new topic simply (patching gaps immediately), convert key facts/formulas into Leitner-box flashcards for Active Recall (blurting from memory instead of re-reading), and review them on a 1-3-7-14 day Spaced Repetition schedule to beat the forgetting curve.',
    takeaways: [
      'Highlighting and re-reading create the illusion of mastery—retrieval practice builds durable memory.',
      'Four short 30-minute spaced reviews beat one exhausted 2-hour cram session every time.',
      'In the Leitner system, every missed card drops back to Box 1 so weak topics get 5× more reps.',
      'If you cannot explain a formula in plain language without jargon, you will freeze on twisted questions.'
    ],
    sections: [
      {
        id: 'four-pillars',
        heading: 'How the 4 Cognitive-Science Methods Work Together',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Technique</th><th>Core Action</th><th>When to Use It</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Feynman Technique</strong></td><td>Explain a concept simply like teaching a 10-year-old</td><td>Day 0 — first time learning a tough concept</td></tr>
                <tr><td><strong>Active Recall (Blurting)</strong></td><td>Close notes &amp; pull facts/formulas onto a blank sheet</td><td>End of every chapter &amp; pre-mock warmups</td></tr>
                <tr><td><strong>Spaced Repetition</strong></td><td>Review right before you forget (Day 1 → 3 → 7 → 14)</td><td>Across weeks leading up to exam day</td></tr>
                <tr><td><strong>Leitner System</strong></td><td>Physical or digital boxes promoting mastered cards &amp; resetting misses</td><td>Daily 15-min formulas, vocab, static GK</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'leitner-setup',
        heading: 'Set Up a 3-Box Leitner System in 5 Minutes',
        html: `
          <ol>
            <li><strong>Box 1 (Every Day):</strong> New formulas, tricky grammar rules, synonyms, and missed mock mistakes.</li>
            <li><strong>Box 2 (Every 3 Days):</strong> Cards you answered cleanly from Box 1 without peeking.</li>
            <li><strong>Box 3 (Once a Week):</strong> Cards you answered cleanly twice in a row.</li>
            <li><strong>The Golden Rule:</strong> Answer right → move up one box. Answer wrong → <strong>send straight back to Box 1</strong>.</li>
          </ol>
          <p>Zero fancy apps required—three envelopes or index stacks on your desk work perfectly, or use spaced tools like Anki alongside our printable <a href="../formulas/index.html">Formula Sheets Hub</a>.</p>
        `
      },
      {
        id: 'weekly-workflow',
        heading: 'Putting It All Into One Simple Exam-Week Loop',
        html: `
          <ul>
            <li><strong>Learn:</strong> Read the chapter once, then do a 3-minute Feynman explanation on scratch paper. Spot where you hesitate—that's your real gap.</li>
            <li><strong>Test:</strong> Solve 15–20 mixed problems closed-book. Mark misses straight into Box 1 (or DailyReasoning's automatic <em>Learn From Mistakes</em> queue).</li>
            <li><strong>Space:</strong> Run 15 minutes of Box 1/2/3 reviews each morning on the <strong>1-3-7-14 day</strong> rhythm.</li>
          </ul>
          <p>Want to supercharge this with AI? Grab our 6 prompts in <a href="./use-ai-chatgpt-gemini-for-exam-prep.html">How to Use ChatGPT &amp; Gemini for Exam Prep</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Why does blurting feel harder than re-reading my highlighted notes?', a: 'Because retrieval requires actual mental effort—and that productive struggle is precisely what signals your brain to strengthen the memory trace. Easy re-reading feels comfortable but fades quickly under exam stress.' },
      { q: 'What spaced repetition intervals work best when an exam is 30 days away?', a: 'Use a compressed 1-3-7-14 day review cycle (and review Box 1 misses daily). For a 6-month syllabus, stretch Box 3/4 out to 21–30 days once concepts are solid.' }
    ]
  },
  {
    slug: 'stop-doomscrolling-while-studying',
    title: 'How to Stop Doomscrolling & Beat Phone Addiction During Exam Prep',
    seoTitle: 'How to Stop Doomscrolling While Studying (7 Practical Fixes) | DailyReasoning',
    description: 'Break the "quick 5-minute scroll" trap during exam season with environmental friction, greyscale screens, phone-free breaks, and analog study blocks.',
    keywords: 'how to stop doomscrolling while studying, beat phone addiction exam prep, stop using Instagram during exams, student digital detox practical tips',
    category: 'Focus',
    color: 'puzzles',
    readTime: '6 min read',
    published: '2026-12-29',
    updated: '2026-12-29',
    featured: false,
    quickAnswer: 'Stop doomscrolling during exam prep by changing your environment instead of relying on willpower: keep your phone in another room while books are open, schedule automatic app blockers during study hours, switch your display to greyscale, ban scrolling during 5-to-10-minute breaks, and guard the first and last 30 minutes of your day completely phone-free.',
    takeaways: [
      'Your decision-making willpower is lowest right when a hard topic gets boring—use physical friction instead.',
      'A 5-minute reel break floods attention with novelty and makes returning to study twice as painful.',
      'Greyscale display mode instantly strips away the visual pull of vibrant social media icons.',
      'Reward yourself with planned screen time AFTER hitting daily targets, never in the middle.'
    ],
    sections: [
      {
        id: 'why-scroll',
        heading: 'Why One "Quick Check" Turns Into 50 Lost Minutes',
        html: `
          <p>Doomscrolling isn't a character flaw. The moment a seating puzzle stalls or a chapter feels uncertain, your brain asks for a low-effort escape. Short-form feeds deliver variable rewards instantly—turning a tired moment into an automatic hour-long scroll loop followed by guilt and exam panic.</p>
        `
      },
      {
        id: 'seven-fixes',
        heading: '7 Practical Environmental Fixes That Stick',
        html: `
          <ol>
            <li><strong>The Other-Room Rule:</strong> Put your phone physically out of arm's reach in another room or inside a zipped bag during study blocks. Even a face-down phone on your desk pulls background attention.</li>
            <li><strong>Write Your First Task Before Opening Anything:</strong> Never sit down asking "what should I study?" Ambiguity triggers instant phone grabs. Keep one line ready: <em>"Solve Q1–Q15 of Time &amp; Work."</em></li>
            <li><strong>Hard-Lock Apps Automatically:</strong> Set recurring schedules inside Android Digital Wellbeing / iOS Screen Time / Forest so social feeds stay locked daily (e.g., 9 AM–12 PM, 4 PM–7 PM) with zero willpower required.</li>
            <li><strong>Keep Breaks 100% Screen-Free:</strong> Stretch, drink water, step onto the balcony, or walk around the room during 10-minute breaks—never touch feeds mid-session.</li>
            <li><strong>Switch Display to Greyscale:</strong> Enable black-and-white color filter in Accessibility settings during exam month. Feeds look remarkably dull without bright red badges.</li>
            <li><strong>Protect Morning &amp; Night Bookends:</strong> Avoid screens for the first 25 minutes after waking and last 45 minutes before sleeping. Bad sleep multiplies next-day doomscrolling.</li>
            <li><strong>Go Analog &amp; Offline Where Possible:</strong> Print <a href="../formulas/index.html">formula sheets</a>, solve on paper, and practice drills in an offline app like <a href="../index.html">DailyReasoning</a> so notifications never hijack you.</li>
          </ol>
        `
      },
      {
        id: 'checklist',
        heading: 'Tonight’s 2-Minute Reset',
        html: `
          <div class="tip-box"><strong>Do this before bed tonight:</strong> Turn off non-emergency notifications, move social icons off your home screen into a nested folder, plug your phone in across the room instead of beside your pillow, and write tomorrow's first 30-minute study target on paper.</div>
          <p>Pair these habits with <a href="./how-to-focus-more-on-exams.html">How to Stay More Focused During Exams</a> and <a href="./beat-exam-anxiety-and-stay-calm.html">How to Beat Exam Anxiety</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Should I completely delete Instagram and YouTube before exams?', a: 'You don’t need to delete YouTube if you use playlists for study—simply clear history, unsubscribe from distraction channels, or use a dedicated browser extension/blocker. Deleting entertainment-only apps temporarily during the final 30–60 days removes huge friction.' },
      { q: 'Why does scrolling during a study break ruin my focus afterward?', a: 'High-stimulation short videos flood working memory with rapid context switches, making slow analytical reading or arithmetic feel unusually flat and irritating once you go back to your desk.' }
    ]
  },
  {
    slug: 'hr-interview-questions-freshers-star-method',
    title: 'Top HR Interview Questions for Freshers (with STAR Method Sample Answers)',
    seoTitle: 'Top HR Interview Questions for Freshers (STAR Answers 2026) | DailyReasoning',
    description: 'Ace campus placement HR rounds with clear STAR Method frameworks and realistic sample answers for conflict, deadlines, failure, fast learning & initiative.',
    keywords: 'HR interview questions for freshers, STAR method sample answers freshers, campus placement HR round tips, behavioral interview questions India',
    category: 'Placements',
    color: 'verbal',
    readTime: '8 min read',
    published: '2026-12-29',
    updated: '2026-12-29',
    featured: false,
    quickAnswer: 'Answer fresher HR behavioral questions using the STAR method: Situation (1–2 sentences of context), Task (your specific responsibility), Action (50% of the answer explaining what YOU did), and Result (concrete outcome, metric, or lesson). Use college projects, hackathons, clubs, or internships—and memorize story outlines, never robotic word-for-word scripts.',
    takeaways: [
      'Recruiters use behavioral questions to check ownership, teamwork, composure, and learning agility.',
      'Always emphasize "I" for your concrete actions—even when describing a team project.',
      'Skip cliché fake weaknesses ("I work too hard"); share a genuine past slip plus the system that fixed it.',
      'Add real numbers whenever true: users, registration counts, hours saved, or grade outcome.'
    ],
    sections: [
      {
        id: 'star-framework',
        heading: 'The STAR Framework at a Glance',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Letter</th><th>Time Share</th><th>What to Cover</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>S — Situation</strong></td><td>~15%</td><td>Set context quickly (capstone, hackathon, club event, internship)</td></tr>
                <tr><td><strong>T — Task</strong></td><td>~15%</td><td>Clarify the specific challenge or deadline you owned</td></tr>
                <tr><td><strong>A — Action</strong></td><td>~50%</td><td>Detail concrete steps <em>you</em> took, decisions made, and trade-offs</td></tr>
                <tr><td><strong>R — Result</strong></td><td>~20%</td><td>Close with a measurable result, feedback, or honest lesson learned</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'five-questions',
        heading: '5 Common HR Questions & Adaptable STAR Outlines',
        html: `
          <h3>1. "Tell me about a time you handled a disagreement in a team."</h3>
          <p><strong>Checks:</strong> Collaboration &amp; maturity. <strong>Outline:</strong> (S) Teammate and I disagreed on database choice (MongoDB vs PostgreSQL) for our final-year app. (T) We had 48 hours to lock architecture. (A) I listed project constraints objectively, heard their scaling points, and ran a quick evening benchmark test on our relational transactions. (R) Data settled the debate smoothly without friction, and we shipped cleanly on time.</p>

          <h3>2. "Describe a tight deadline under pressure."</h3>
          <p><strong>Checks:</strong> Prioritization &amp; calm execution. <strong>Outline:</strong> (S) Tech-fest assets arrived 36 hours before registrations opened. (T) I owned frontend launch stability. (A) Synced for 15 minutes, split must-have validation from nice-to-haves, reused clean UI blocks, and ran systematic morning testing. (R) Went live 2 hours early and handled sign-ups smoothly with zero crashes.</p>

          <h3>3. "Tell me about a failure or mistake you made."</h3>
          <p><strong>Checks:</strong> Accountability &amp; self-awareness. <strong>Outline:</strong> (S) Lost unsaved backend scripts in a 2nd-year mini-project due to skipping version control. (T) Demo was the next morning. (A) Owned it immediately to my guide, rebuilt cleanly overnight using proper Git commits and backups. (R) Submitted on time and adopted Git workflows permanently for every project since.</p>

          <h3>4. "Tell me about a time you learned a new skill quickly."</h3>
          <p><strong>Checks:</strong> Learning agility. <strong>Outline:</strong> (S) Internship required React, which wasn't in my semester syllabus. (T) Needed to ship a working dashboard component in 4 days. (A) Studied official docs over the weekend, built a small sandbox widget, and requested daily code-review feedback. (R) Shipped to staging on day four.</p>

          <h3>5. "Tell me about a time you took initiative."</h3>
          <p><strong>Checks:</strong> Proactiveness. <strong>Outline:</strong> (S) Group research report had mismatched formatting across four members. (T) My role covered only data sizing, not design. (A) Created one shared styling template, copy-edited sections into one voice, and added a crisp summary visual. (R) Team earned top marks for presentation clarity.</p>
        `
      },
      {
        id: 'hr-golden-rules',
        heading: '3 Golden Rules for Sounding Natural',
        html: `
          <ul>
            <li><strong>Build a 5-story bank:</strong> Prepare 5 real stories from your own college life (conflict, deadline, failure, quick learning, initiative). Almost every HR prompt maps onto one of them.</li>
            <li><strong>Keep answers 60–90 seconds:</strong> Crisp storytelling beats rambling 4-minute monologues. Pause and let the interviewer ask follow-ups.</li>
            <li><strong>Pair with strong basics:</strong> Make sure your resume matches your stories — check <a href="./ats-fresher-resume-mistakes-placements.html">8 ATS Resume Mistakes Freshers Make</a>.</li>
          </ul>
        `
      }
    ],
    faqs: [
      { q: 'What if I have zero internships or corporate work experience for HR questions?', a: 'Totally fine for freshers. Recruiters expect examples from academic group projects, hackathons, student clubs, volunteering, sports, or personal side-projects—focus on the actions you took and what you learned.' },
      { q: 'Should I memorize my HR answers word for word?', a: 'No—memorized scripts sound stiff and break the moment an interviewer asks a follow-up. Memorize the 4 bullet keywords (S, T, A, R) and speak naturally.' }
    ]
  },
  {
    slug: 'prepare-competitive-exams-with-college-or-job',
    title: 'How to Prepare for Competitive Exams With College or a Full-Time Job',
    seoTitle: 'How to Prepare for Competitive Exams With College or Job | DailyReasoning',
    description: 'Realistic 3–4 hour weekday routines, weekend mock blocks, commute micro-drills, and burnout prevention tips for working professionals and college students.',
    keywords: 'prepare competitive exams with full time job, exam preparation with college routine, daily timetable working aspirants, study 3 hours daily SSC IBPS CAT GATE',
    category: 'Time Management',
    color: 'logic',
    readTime: '7 min read',
    published: '2026-12-29',
    updated: '2026-12-29',
    featured: false,
    quickAnswer: 'To crack competitive exams while attending college or working 9-to-6, protect 2 fresh morning hours for heavy concepts, use commute/lunch gaps for light vocab or formula cards, spend 1–1.5 tired evening hours on practice MCQs/revision (not brand-new tough theory), and reserve Saturday–Sunday for full mocks, error analysis, and weekly backlog catch-up.',
    takeaways: [
      '3 focused deep-work hours on weekdays + 6 hours on weekends beats unfocused 10-hour burnout.',
      'Start 2–3 months earlier than full-time aspirants to trade intensity for sustainable consistency.',
      'Never schedule heavy new chapters at 9:30 PM after a long office day—save mornings for hard math.',
      'Use offline micro-sessions (5–15 min) during commute gaps instead of scrolling social media.'
    ],
    sections: [
      {
        id: 'weekday-routines',
        heading: 'Two Realistic Weekday Schedules',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Time Window</th><th>College Student (~4 hrs)</th><th>Working Professional (~3.5 hrs)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Early Morning</strong></td><td>6:00–8:00 AM: Heavy Quant / new concepts</td><td>5:30–7:30 AM: Golden hours — new concepts &amp; core math</td></tr>
                <tr><td><strong>Midday Gaps</strong></td><td>Free lectures: revise formula sheet / 15 MCQs</td><td>Commute / lunch: vocab, current affairs, offline puzzles</td></tr>
                <tr><td><strong>Evening</strong></td><td>4:30–6:00 PM: English / Reasoning / Theory</td><td>Work finishes; rest 45 min, hydrate, eat light</td></tr>
                <tr><td><strong>Night Slot</strong></td><td>8:30–9:30 PM: Timed MCQs + 15-min review</td><td>8:30–10:00 PM: Low-energy PYQs, revision &amp; error log</td></tr>
              </tbody>
            </table>
          </div>
          <p class="muted" style="font-size:0.88rem">Adapt start times if you are a night owl—just keep heavy analytical work in your freshest 2-hour window and never steal from core sleep.</p>
        `
      },
      {
        id: 'weekend-weapon',
        heading: 'Turn Weekends Into Your Secret Weapon',
        html: `
          <ul>
            <li><strong>Saturday Morning:</strong> 1 full-length timed mock test replicating real exam pressure.</li>
            <li><strong>Saturday Afternoon:</strong> Deep <a href="./mock-test-analysis-error-log-method.html">Error-Log Mock Analysis</a> (just as important as the test!).</li>
            <li><strong>Sunday:</strong> Revise the full week's notes, clear missed weekday topics, and lock Monday–Friday's exact 5-line study checklist so zero weekday minutes go to planning.</li>
          </ul>
        `
      },
      {
        id: 'burnout-rules',
        heading: 'Survive Busy Weeks Without Breaking Your Streak',
        html: `
          <p>Deadlines, mid-semester exams, and late office releases will happen. When a crazy Tuesday leaves you zero energy, <strong>shrink the day—don’t erase it</strong>. Solve just 5 quick reasoning puzzles or review one <a href="../formulas/index.html">formula sheet</a> for 10 minutes before sleep. DailyReasoning's <em>Five-Minute Mind</em> workout and streak shields exist specifically for days like this.</p>
          <p>Also read: <a href="./best-topics-to-cover-before-exams.html">Best Topics to Cover Before Exams</a> to maximize every limited hour you have.</p>
        `
      }
    ],
    faqs: [
      { q: 'Are 3 hours on weekdays really enough to crack SSC CGL, IBPS PO, CAT, or GATE?', a: 'Yes, thousands of working professionals and final-year students clear top exams on 3–4 focused weekday hours plus structured weekend mocks—provided they stick to high-weightage topics, avoid distraction, and start a few months earlier.' },
      { q: 'What should I do on days when work or college runs late?', a: 'Do a minimum-viable 15-minute session (formula flashcards, 10 MCQs, or a short daily reasoning workout) to keep your habit unbroken, then resume your full routine the next morning without guilt.' }
    ]
  }
];
