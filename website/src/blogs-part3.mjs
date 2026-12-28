// Blogs 13–16: AI for exam prep, best YouTube channels, ATS resume fixes, and IT placement OA patterns.
export const BLOGS_PART_3 = [
  {
    slug: 'use-ai-chatgpt-gemini-for-exam-prep',
    title: 'How to Use AI (ChatGPT & Gemini) for Exam Prep Without Hurting Your Score',
    seoTitle: 'How to Use ChatGPT & Gemini for Exam Prep (6 Active-Recall Prompts) | DailyReasoning',
    description: 'Stop asking AI to dump summaries. Use these 6 copy-paste Socratic, Feynman, flashcard, and mock-debrief prompts to turn ChatGPT or Gemini into a real exam tutor.',
    keywords: 'how to use ChatGPT for exam preparation, Gemini prompts for studying, AI active recall prompts, AI study tips competitive exams, Socratic tutor prompt',
    category: 'Study Science',
    color: 'puzzles',
    readTime: '7 min read',
    published: '2026-12-29',
    updated: '2026-12-29',
    featured: false,
    quickAnswer: 'Use ChatGPT or Gemini to test you—not to read for you. Tell the AI explicitly: "Do not give me the answer first; quiz me one question at a time and wait for my reply." Use AI for Socratic drills, Feynman gap checks, PYQ trap breakdowns, and custom weakness sets—while always cross-checking dates, formulas, and rules against verified textbooks.',
    takeaways: [
      'Asking AI for chapter summaries produces passive reading—the exact fluency trap that fails inside exam halls.',
      'Always add "Wait for my answer" and "Do not reveal the solution yet" to force real active recall.',
      'Treat AI as a practice partner, never an infallible primary textbook—verify facts and statutory numbers.',
      'Combine AI error analysis with distraction-free offline drills so you build real stopwatch speed.'
    ],
    sections: [
      {
        id: 'passive-vs-active-ai',
        heading: 'Why Most Students Use AI Wrong During Exam Prep',
        html: `
          <p>Pasting a chapter into ChatGPT or Gemini and reading a clean bullet summary feels wildly productive—until you face a twisted MCQ three days later and draw a blank. Why? Because reading someone else's clean answer exercises recognition, not retrieval.</p>
          <p>The real edge comes from flipping the roles: <strong>make the AI behave like a strict examiner</strong> who refuses to spoil the answer until you try.</p>
        `
      },
      {
        id: 'six-prompts',
        heading: '6 Copy-Paste Prompts That Actually Lift Exam Scores',
        html: `
          <h3>1. The One-by-One Socratic Quizzer</h3>
          <div class="tip-box"><code>Act as a strict examiner for [Exam Name, e.g., SSC CGL / CAT / TCS NQT]. Quiz me on [Topic] using active recall. Ask ONLY one question at a time and wait for my answer. Do not give summaries or spoil the answer first. If I am wrong, give one small hint before revealing the solution. Increase difficulty gradually.</code></div>

          <h3>2. The Feynman Explanation Check</h3>
          <div class="tip-box"><code>I will explain [Concept/Formula] in my own words. Grade my explanation for [Exam Name]. Point out exact logic gaps, missing edge cases or units, and ask 3 trick follow-up questions that catch common student mistakes.</code></div>

          <h3>3. Notes-to-Recall Drill (No Spoilers)</h3>
          <div class="tip-box"><code>Using only the notes below, create: (a) 5 conceptual MCQs, (b) 5 fill-in-the-blank formula/fact checks, and (c) 3 classic exam traps. Show ONLY the questions first—hold the answer key until I reply.</code></div>

          <h3>4. Flashcard Table Builder (for Anki / Leitner Boxes)</h3>
          <div class="tip-box"><code>Convert these notes on [Topic] into a 2-column Q&amp;A table for active-recall flashcards. Column 1: concise recall prompt. Column 2: exact answer in under 15 words. Skip fluff.</code></div>

          <h3>5. PYQ Trap Reverse-Engineer</h3>
          <div class="tip-box"><code>Here is a past question from [Exam]: [Paste Q]. Explain (1) why the right option works, (2) why each wrong option is a tempting trap, and (3) write 2 original questions testing the same trap with fresh numbers. Wait for my answers.</code></div>

          <h3>6. The Mock-Test Weakness Hunter</h3>
          <div class="tip-box"><code>I missed these questions in a timed mock: [List topics/questions]. Diagnose the root pattern behind my mistakes and give me a 3-question rapid drill targeting only those weak spots.</code></div>
        `
      },
      {
        id: 'hallucination-guard',
        heading: 'Three Rules to Avoid AI Mistakes & Distractions',
        html: `
          <ul>
            <li><strong>Verify calculations and official data:</strong> LLMs occasionally slip on multi-step arithmetic, exact legal articles, or brand-new exam notifications. Cross-check math independently on rough paper and confirm exam patterns on official portals (or our <a href="../exams/index.html">Exams Hub</a>).</li>
            <li><strong>Don't bounce between chat tabs during timed blocks:</strong> Use AI for 15 minutes during <em>mock debriefs</em>, then close the browser and take timed sets offline inside <a href="../index.html">DailyReasoning</a> so you build real exam stamina.</li>
            <li><strong>Pair with proven memory systems:</strong> Feed the AI's flashcard table directly into the routine from our <a href="./active-recall-spaced-repetition-feynman-guide.html">Active Recall, Spaced Repetition &amp; Feynman Guide</a>.</li>
          </ul>
        `
      }
    ],
    faqs: [
      { q: 'Can ChatGPT or Gemini replace coaching notes or textbooks for competitive exams?', a: 'No. Treat AI as a personal quizmaster and doubt-explainer alongside verified standard textbooks, previous-year papers, and dedicated offline practice apps. AI can occasionally hallucinate niche dates, syllabus edits, or arithmetic steps.' },
      { q: 'Is using AI to practice interview or aptitude questions helpful?', a: 'Yes—especially for role-playing behavioral HR questions, checking Feynman explanations, generating fresh variations of mistakes, and drafting targeted recall flashcards.' }
    ]
  },
  {
    slug: 'best-free-youtube-channels-ssc-ibps-cat',
    title: 'Best Free YouTube Channels for SSC CGL, IBPS PO & CAT Aptitude (2026)',
    seoTitle: 'Best Free YouTube Channels for SSC CGL, IBPS PO & CAT | DailyReasoning',
    description: 'Cut through thousands of random playlists. Curated list of trusted free YouTube channels for SSC CGL, IBPS PO Banking, and CAT Quant, Reasoning & DILR.',
    keywords: 'best YouTube channels for SSC CGL, best YouTube channels for IBPS PO, free CAT preparation YouTube channels, best aptitude teachers YouTube India',
    category: 'Exams',
    color: 'quant',
    readTime: '7 min read',
    published: '2026-12-29',
    updated: '2026-12-29',
    featured: false,
    quickAnswer: 'For free exam-specific aptitude prep on YouTube, stick to one primary teacher per subject: Gagan Pratap Maths, Aditya Ranjan (Rankers Gurukul), Pawan Rao, or Piyush Varshney for SSC CGL; Aashish Arora (Studified/YesOfficer), Banking Chronicle (Ankush Lamba), and Adda247 for IBPS/SBI PO; and Rodha, MBA Pathshala, or Elites Grid for CAT.',
    takeaways: [
      'Watching 5 teachers explain Percentages wastes hours—pick ONE teacher per subject and finish their playlist.',
      'Videos teach concepts; only timed self-solving actually moves your exam score.',
      'Pair a 40-minute concept video with at least 60 minutes of independent question solving.',
      'Use CAT channels (like Rodha or MBA Pathshala) on tough Arithmetic topics if you want deeper intuition for any exam.'
    ],
    sections: [
      {
        id: 'channel-table',
        heading: 'Quick Picks by Exam & Subject',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Exam</th><th>Subject</th><th>Widely Followed Free Channels</th><th>Strength</th></tr>
              </thead>
              <tbody>
                <tr><td><strong><a href="../exams/ssc-cgl.html">SSC CGL</a></strong></td><td>Quant (Arithmetic + Adv)</td><td>Gagan Pratap Maths, Aditya Ranjan (Rankers Gurukul), Pawan Rao</td><td>Foundation playlists, PYQs &amp; Geometry/Trig speed</td></tr>
                <tr><td><strong><a href="../exams/ssc-cgl.html">SSC CGL</a></strong></td><td>Reasoning</td><td>Reasoning by Piyush Varshney, SSC LAB</td><td>TCS-style series, syllogism &amp; marathon revisions</td></tr>
                <tr><td><strong><a href="../exams/ibps-po.html">IBPS</a> / <a href="../exams/sbi-po.html">SBI PO</a></strong></td><td>Quant &amp; DI</td><td>Aashish Arora (Studified / YesOfficer), Adda247 (Shantanu Shukla / Sumit Verma)</td><td>Speed math, Prelims/Mains DI &amp; daily sets</td></tr>
                <tr><td><strong><a href="../exams/ibps-po.html">IBPS</a> / <a href="../exams/sbi-po.html">SBI PO</a></strong></td><td>Puzzles &amp; Reasoning</td><td>Banking Chronicle (Ankush Lamba)</td><td>Zero-to-Mains floor, box &amp; seating puzzles</td></tr>
                <tr><td><strong><a href="../exams/cat.html">CAT</a></strong></td><td>QA &amp; DILR</td><td>Rodha (Ravi Prakash), MBA Pathshala (Udit Saini), Elites Grid</td><td>Deep conceptual clarity &amp; multi-variable sets</td></tr>
              </tbody>
            </table>
          </div>
          <p class="muted" style="font-size:0.88rem">Channel rosters and free playlist availability can change; verify directly on YouTube. Always avoid pirated paid courses.</p>
        `
      },
      {
        id: 'how-to-study-videos',
        heading: 'The 40/60 Rule for Learning From YouTube Without Wasting Months',
        html: `
          <p>The biggest trap in free YouTube prep is <strong>binge-watching 6 hours of classes</strong> and calling it a study day. Watching someone solve a ratio problem smoothly feels easy; solving it solo with a ticking clock is a different skill.</p>
          <ol>
            <li><strong>Pause before every example:</strong> Attempt the question on rough paper for 45–60 seconds before hitting play.</li>
            <li><strong>Spend 60% of your block solving solo:</strong> Watch 40 minutes of concept, then close YouTube and grind 20–25 questions yourself.</li>
            <li><strong>Avoid recommended-feed rabbit holes:</strong> Bookmark the exact playlist URL, switch to full-screen, or use an offline practice app and our <a href="../formulas/index.html">Formula Sheets Hub</a> during revision days.</li>
          </ol>
        `
      },
      {
        id: 'cross-exam-hack',
        heading: 'The Cross-Exam Upgrade Hack',
        html: `
          <p>Preparing for tough shifts in SSC CGL Tier 2 or Bank Mains? Watch one conceptual playlist from <strong>Rodha</strong> or <strong>MBA Pathshala</strong> for Arithmetic (Percentages, Ratios, TSD, Mixtures). Deeper first-principles thinking protects you when an exam introduces unfamiliar wordings that break rote shortcut templates.</p>
        `
      }
    ],
    faqs: [
      { q: 'Can you crack SSC CGL, IBPS PO, or CAT using only free YouTube playlists?', a: 'Yes, many rankers build their entire conceptual base through structured free playlists plus dedicated mock test series and daily self-practice. Paid courses mostly buy convenience, curation, and doubt support—not secret formulas.' },
      { q: 'Should I follow multiple teachers for Quantitative Aptitude?', a: 'No. Following 3–4 teachers for the same chapter creates conflicting shortcut habits and slows you down in the exam hall. Pick one teacher whose style clicks and complete their topic-wise playlist.' }
    ]
  },
  {
    slug: 'ats-fresher-resume-mistakes-placements',
    title: '8 ATS Resume Mistakes Freshers Make in Campus Placements (and Exact Fixes)',
    seoTitle: '8 ATS-Friendly Fresher Resume Mistakes for Campus Placements | DailyReasoning',
    description: 'Stop getting auto-rejected before interviews. Fix multi-column Canva templates, missing academic cutoffs, weak project bullets, bad headings, and image PDFs.',
    keywords: 'ATS friendly fresher resume India, campus placement resume mistakes, fresher resume tips 2026, ATS resume format engineering freshers, resume XYZ formula',
    category: 'Placements',
    color: 'subjects',
    readTime: '7 min read',
    published: '2026-12-29',
    updated: '2026-12-29',
    featured: false,
    quickAnswer: 'To pass campus placement ATS filters, use a clean single-column text-selectable PDF with standard headings (Education, Technical Skills, Projects, Internships, Achievements), list exact 10th/12th/CGPA marks clearly, drop photos and skill progress bars, replace generic Objectives with a 2-line targeted summary, and rewrite project bullets using the XYZ impact formula.',
    takeaways: [
      'Fancy two-column Canva layouts, tables, and graphical skill bars often scramble inside ATS parsers.',
      'Mass recruiters (TCS, Infosys, Wipro) filter hard on 10th, 12th, and graduation marks—keep them obvious.',
      'Swap generic "Objective" statements for a sharp 2-line Summary mentioning degree, stack, and impact.',
      'Always test that you can highlight and copy text from your final exported PDF before uploading.'
    ],
    sections: [
      {
        id: 'mistakes-table',
        heading: 'The 8 Mistakes That Kill Fresher Resumes Early',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Mistake</th><th>Why ATS / Recruiters Reject It</th><th>Exact Fix</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1. Multi-column / Canva graphics</strong></td><td>Parsers read left-to-right across columns, jumbling projects &amp; grades</td><td>Use a clean single-column template (10–11 pt standard font)</td></tr>
                <tr><td><strong>2. Bio-data header &amp; photo</strong></td><td>Father's name, DOB, marital status &amp; photos waste space &amp; break parsing</td><td>Text header only: Name, Phone, Email, LinkedIn, GitHub</td></tr>
                <tr><td><strong>3. Generic "Objective"</strong></td><td>Zero keywords; says nothing except "I want a job"</td><td>2-line Summary with degree, stack &amp; one standout project</td></tr>
                <tr><td><strong>4. Duty bullets instead of XYZ</strong></td><td>"Made frontend" shows no tools, scale, or outcome</td><td>Use: <em>Built X using Y, resulting in Z</em></td></tr>
                <tr><td><strong>5. Hidden 10th / 12th / CGPA</strong></td><td>Automated cutoff scripts miss buried percentages</td><td>Clean Education list showing degree, board, year &amp; exact %/CGPA</td></tr>
                <tr><td><strong>6. Creative headings</strong></td><td>"My Arsenal" or "Where I've Been" confuse category parsers</td><td>Standard headers: Education, Technical Skills, Projects, Internships</td></tr>
                <tr><td><strong>7. One-size-fits-all CV</strong></td><td>Sending a web-dev CV to a Java/SQL or data analyst JD tanks match score</td><td>Reorder Skills &amp; top 2 projects to reflect the JD honestly</td></tr>
                <tr><td><strong>8. Image PDF / messy filename</strong></td><td>Flattened design PDF reads blank; <code>final_v3(2).pdf</code> looks sloppy</td><td>Selectable-text PDF named <code>FirstName_LastName_Resume.pdf</code></td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'xyz-examples',
        heading: 'Before vs After: Rewriting Project Bullets With the XYZ Formula',
        html: `
          <ul>
            <li><strong>Weak:</strong> "Built a movie recommendation website using Python."</li>
            <li><strong>Strong (XYZ):</strong> "Built a content-based movie recommender using Python, Pandas, and scikit-learn over 5,000+ titles, cutting lookup latency under 120 ms via precomputed similarity vectors."</li>
            <li><strong>Weak:</strong> "Worked on college event portal frontend."</li>
            <li><strong>Strong (XYZ):</strong> "Developed a responsive event registration portal in React and Node.js supporting 1,200+ student sign-ups with client-side validation and zero downtime."</li>
          </ul>
          <p class="muted" style="font-size:0.88rem">Only include metrics you genuinely measured or can explain honestly in a live technical interview.</p>
        `
      },
      {
        id: 'quick-checklist',
        heading: '60-Second Pre-Upload Checklist',
        html: `
          <ol>
            <li>Fits neatly on <strong>1 page</strong> for freshers with readable spacing.</li>
            <li>Every link (GitHub, live demo, LinkedIn) actually opens without a 404.</li>
            <li>Press <code>Ctrl+A → Ctrl+C</code> and paste into Notepad—if it reads cleanly top-to-bottom, ATS can read it too!</li>
            <li>No typos, no fake skill percentages ("Java: 85%"), and zero claims you can't defend on a whiteboard.</li>
          </ol>
          <p>Next up: prepare for the screening test itself with <a href="./infosys-wipro-accenture-capgemini-exam-patterns.html">Infosys, Wipro, Accenture &amp; Capgemini OA Patterns</a> and <a href="./hr-interview-questions-freshers-star-method.html">HR Interview STAR Answers</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Should freshers in India keep a photo on their placement resume?', a: 'Generally no—unless a specific company or non-tech role explicitly requests one. Modern IT and product firms prefer photo-free, single-column text resumes that parse cleanly in ATS systems.' },
      { q: 'Can a fresher resume be 2 pages?', a: 'Stick to 1 crisp page unless you have multiple substantial internships, published research, and strong open-source work that fill a genuine second page.' }
    ]
  },
  {
    slug: 'infosys-wipro-accenture-capgemini-exam-patterns',
    title: 'Infosys, Wipro, Accenture & Capgemini Assessment Patterns Compared (2026)',
    seoTitle: 'Infosys, Wipro, Accenture & Capgemini OA Patterns Compared | DailyReasoning',
    description: 'Side-by-side comparison of online assessment rounds, aptitude, pseudocode, game-based cognitive tests, essay, and coding sections across India’s top IT recruiters.',
    keywords: 'Infosys exam pattern 2026, Accenture online assessment pattern, Capgemini pseudocode pattern, Wipro NTH exam pattern, IT placement aptitude comparison',
    category: 'Placements',
    color: 'subjects',
    readTime: '8 min read',
    published: '2026-12-29',
    updated: '2026-12-29',
    featured: false,
    quickAnswer: 'All four major IT recruiters test Aptitude + Reasoning + Verbal, with distinct twist rounds: Infosys adds Pseudocode and 2 analytical puzzles; Accenture adds gamified cognitive tests, Technical MCQs, Coding, and a spoken Communication test; Wipro adds a timed Essay plus 2 coding questions; and Capgemini puts heavy weight on Pseudocode and 4 game-based aptitude modules.',
    takeaways: [
      'Pseudocode output tracing is now a major elimination gate in Infosys, Accenture, and Capgemini.',
      'Game-based cognitive rounds (Accenture & Capgemini) test working memory, spatial logic, and calm speed—not memorization.',
      'TCS NQT, Infosys, Wipro, Accenture, and Capgemini all heavily reward clean 60–75 sec/MCQ aptitude pace.',
      'Exact durations and counts shift slightly per drive—always verify your official test invitation email.'
    ],
    sections: [
      {
        id: 'compare-table',
        heading: 'Online Assessment Patterns Side by Side',
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Company</th><th>Approx. Duration</th><th>Aptitude &amp; Verbal</th><th>Signature Twist Rounds</th><th>Coding</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Infosys (SE / SP)</strong></td><td>~100 min–3 hr</td><td>Quant, Logical Reasoning, Verbal</td><td>Pseudocode (~5 Q) + 2 Logic Puzzles</td><td>Mandatory for SP/PP tracks</td></tr>
                <tr><td><strong>Accenture</strong></td><td>~175 min total</td><td>Behavioral + Gamified Cognitive</td><td>45 Technical/Pseudocode MCQs + Spoken Communication</td><td>2–3 coding Q (~60 min)</td></tr>
                <tr><td><strong>Wipro (Elite / NTH)</strong></td><td>~128 min</td><td>Quant, Logical, Verbal</td><td>Automated English Essay writing test</td><td>2 coding Q (~60 min)</td></tr>
                <tr><td><strong>Capgemini (Exceller)</strong></td><td>~90–120 min</td><td>English Comm (~30 Q) + Behavioral</td><td>20–30 Pseudocode Q + 4 Game-Based Aptitude modules</td><td>Role-dependent / interview</td></tr>
              </tbody>
            </table>
          </div>
          <p class="muted" style="font-size:0.88rem">Note: Exact question counts, sectional navigation rules, and negative marking vary across campus vs off-campus drives. Also see our dedicated <a href="../exams/tcs-nqt.html">TCS NQT Guide</a>.</p>
        `
      },
      {
        id: 'pseudocode-strategy',
        heading: 'How to Crack Pseudocode Rounds (Without Guessing)',
        html: `
          <p>Pseudocode questions aren't about knowing obscure syntax—they test whether you can <strong>trace execution line-by-line on paper</strong> without dropping a variable update:</p>
          <ul>
            <li><strong>Build a tiny variable trace table:</strong> Draw columns for <code>i</code>, <code>j</code>, <code>sum</code>, and update one row per loop iteration.</li>
            <li><strong>Watch classic traps:</strong> 0-based vs 1-based indexing, bitwise ops (<code>&amp;</code>, <code>|</code>, <code>^</code>, shifts), short-circuit logic (<code>&amp;&amp;</code> / <code>||</code>), post-increment vs pre-increment, and base-case recursion depth.</li>
            <li><strong>Refresh Core CS basics:</strong> Arrays, stacks, queues, linked lists, SQL basics, and OOPs pillars cover most technical MCQs in Accenture and Capgemini.</li>
          </ul>
        `
      },
      {
        id: 'gamified-cognitive',
        heading: 'How to Prepare for Game-Based Cognitive Assessments',
        html: `
          <p>Capgemini and Accenture use interactive mini-games assessing memory recall, path planning, grid switching, and spatial rotation—nearly identical to brain-training mechanics inside <a href="../index.html">DailyReasoning</a> (Recall, Labyrinths, Geometry, and Sequences worlds). Practice accuracy first: rushing random clicks usually penalizes efficiency metrics harder than taking one steady extra second.</p>
          <p>Need a structured schedule? Start with our <a href="./30-day-placement-aptitude-study-plan.html">30-Day Placement &amp; Aptitude Study Plan</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Which single skill overlaps across Infosys, Wipro, Accenture, Capgemini, and TCS NQT?', a: 'Core Quantitative + Logical Aptitude paired with dry-running loops/pseudocode on paper. Strong fundamentals in both immediately cover the first elimination gate of nearly every major IT campus drive.' },
      { q: 'Can I pass Capgemini game-based aptitude without gaming experience?', a: 'Yes. Those games measure calm working memory, spatial switching, and grid planning—not controller reflexes. Practicing puzzle mechanics like sequence recall, sliding grids, and shortest paths prepares you directly.' }
    ]
  }
];
