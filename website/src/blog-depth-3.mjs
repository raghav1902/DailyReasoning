// Deep-dive expansion modules for Blogs 11–15 (bringing each article to 1,550–1,900+ substantive words).
export const BLOG_DEPTH_3 = {
  'mock-test-analysis-error-log-method': {
    sections: [
      {
        id: 'sample-error-log-table',
        heading: 'Exact Error-Log Template You Can Copy Into a Notebook or Sheet',
        html: `
          <p>Most students write giant paragraph solutions they never open again. Copy this ultra-lean 5-column layout—one single row per mistake takes 20 seconds to write and 3 seconds to revise before exam day:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Date / Mock</th><th>Topic</th><th>Bucket</th><th>What Went Wrong</th><th>1-Line Fix / Rule</th></tr></thead>
              <tbody>
                <tr><td>Mock #4</td><td>Boats &amp; Streams</td><td>Silly Slip</td><td>Used downstream as still-water speed</td><td>Check <code>U &lt; Boat &lt; D</code> before clicking</td></tr>
                <tr><td>Mock #4</td><td>Mensuration</td><td>Silly Slip</td><td>Plugged diameter 14 instead of radius 7</td><td>Always write <code>r = d/2</code> on line 1</td></tr>
                <tr><td>Mock #4</td><td>Number System</td><td>Concept Gap</td><td>Couldn't count trailing zeros in 100!</td><td><code>⌊100/5⌋ + ⌊100/25⌋ = 20 + 4 = 24</code></td></tr>
                <tr><td>Mock #4</td><td>Seating Puzzle</td><td>Time Trap</td><td>Burned 4m 20s chasing 1 dead case</td><td>Branch Case 1/2 cleanly; bail at 90s</td></tr>
                <tr><td>Mock #4</td><td>Para-Jumble</td><td>Lucky Guess</td><td>Matched tone, ignored pronoun link</td><td>Lock full noun → "this/they" pair first</td></tr>
              </tbody>
            </table>
          </div>
          <p>Reviewing ten rows like this before Mock #5 immediately prevents repeating the exact same 6–10 lost marks.</p>
        `
      },
      {
        id: 'reading-percentile-metrics',
        heading: 'Which 4 Mock Analytics Actually Matter (and Which to Ignore)',
        html: `
          <p>Modern test portals throw dozens of graphs at you. Focus strictly on four numbers and ignore emotional noise like single-mock rank dips:</p>
          <ul>
            <li><strong>Accuracy % by Section:</strong> Target 85%+ in Quant &amp; Reasoning, 75–85% in Verbal. If accuracy crashes while attempts climb, you are guessing under clock panic.</li>
            <li><strong>Average Time on WRONG Answers:</strong> If your average wrong answer costs 2 minutes 15 seconds, you are paying a double penalty—losing both marks AND clock budget. Bail earlier!</li>
            <li><strong>Unattempted Easy Questions:</strong> Count how many questions marked "Easy" (by accuracy stats) you never even reached. Usually poor Pass 1 filtering—not weak knowledge—hides behind that number.</li>
            <li><strong>3-Mock Rolling Trend:</strong> One rough paper means nothing (maybe a brutal Quant shift). Track the moving average across your last 3 mocks to judge real progress calmly.</li>
          </ul>
        `
      },
      {
        id: 'sunday-reattempt-ritual',
        heading: 'The Sunday 45-Minute Re-Attempt Ritual',
        html: `
          <p>Every Sunday afternoon, cover the right-hand column ("1-Line Fix") of your Error Log from that week's mocks and re-attempt every missed question cold on blank scratch paper. If you solve it cleanly and fast, strike a light green tick beside it. If you stumble a second time, star it for Box 1 daily review—that single loop turns a stagnant plateau into steady upward climbs inside 3 weeks.</p>
          <p>Pair this with <a href="./how-to-stop-making-silly-mistakes-in-exams.html">How to Stop Making Silly Mistakes</a> and <a href="./how-to-score-high-in-aptitude-exams.html">How to Score High in Aptitude Exams</a>.</p>
        `
      },
      {
        id: 'common-analysis-mistakes',
        heading: '3 Common Mock-Analysis Traps to Avoid',
        html: `
          <ol>
            <li><strong>Skipping the mock if you feel "underprepared":</strong> Waiting until 100% syllabus completion means you never build pacing muscles. Take baseline mocks early to see which chapters truly matter.</li>
            <li><strong>Reading solutions passively without solving again:</strong> Nodding "oh right, that makes sense!" tricks your brain into false confidence. Close the explanation and finish the last 2 arithmetic steps yourself.</li>
            <li><strong>Over-taking mocks (1 every single day):</strong> Daily full mocks leave zero hours to fix weak topics—you simply lock bad habits deeper at high speed. Two thoroughly analyzed mocks per week beat six rushed unreviewed mocks.</li>
          </ol>
        `
      }
    ],
    faqs: [
      { q: 'How long should mock test analysis take compared to the mock itself?', a: 'A healthy rule is 1:1 for Prelims/60-min exams (60 min test → 45–60 min analysis) and roughly 90 minutes for a 2-hour exam like CAT. As your accuracy rises past 85%, analysis naturally drops toward 30–40 minutes.' },
      { q: 'Should I take notes on General Awareness and Vocabulary misses too?', a: 'Keep a separate compact section (or Leitner flashcard deck) for high-frequency vocab, idioms, and recurring GK facts—don’t bury math trap rules inside pages of static history dates.' },
      { q: 'What if my mock score suddenly drops 20 marks right before the real exam?', a: 'Check difficulty level and fatigue first—never panic over one outlier shift. Verify whether you made unusually many silly slips or slept poorly, take a light confidence-building sectional set, and prioritize rest before exam day.' }
    ]
  },
  'beat-exam-anxiety-and-stay-calm': {
    sections: [
      {
        id: 'physical-calm-techniques',
        heading: '3 Fast Physical Resets You Can Use Invisibly at Your Desk',
        html: `
          <p>When heart rate spikes and palms sweat inside a quiet exam hall, telling yourself "just calm down" almost always backfires. Reset the nervous system physically instead—takes under 30 seconds and nobody around you notices:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Technique</th><th>How to Do It</th><th>When It Works Best</th></tr></thead>
              <tbody>
                <tr><td><strong>Physiological Sigh</strong></td><td>Two quick nasal inhales (one full + one tiny top-off), followed by one long slow mouth exhale. Repeat 2–3×.</td><td>Sudden adrenaline spike after seeing a scary Q1 or red timer</td></tr>
                <tr><td><strong>Box Breathing (4-4-4-4)</strong></td><td>Inhale 4s → Hold 4s → Exhale 4s → Hold 4s. Three steady rounds.</td><td>Sitting in the center before the login countdown hits 00:00</td></tr>
                <tr><td><strong>Shoulder &amp; Jaw Drop</strong></td><td>Clench shoulders up for 2s, drop heavily while unclenching your jaw &amp; loosening pen grip.</td><td>Mid-exam tension headaches &amp; tunnel vision around minute 45</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'reframe-catastrophic-thoughts',
        heading: 'Replace Catastrophic Scripts With Mechanical Next-Step Scripts',
        html: `
          <p>Anxiety speaks in loud absolute predictions. Pre-write short neutral counter-scripts before exam week so you don't invent calm answers while panicked:</p>
          <ul>
            <li><strong>Panic thought:</strong> <em>"I couldn't solve the first 3 questions—my entire year is ruined."</em> → <strong>Reset script:</strong> <em>"Tough opening set means tough shift for everyone. Normalization adjusts for difficulty. Skip to Q4 and bank clean easy marks."</em></li>
            <li><strong>Panic thought:</strong> <em>"Only 12 minutes left and 18 questions remain!"</em> → <strong>Reset script:</strong> <em>"I don't need all 18. Hunt the 6 fastest clean questions and execute my 3-second check."</em></li>
            <li><strong>Panic thought:</strong> <em>"Everyone around me is typing furiously—I'm behind."</em> → <strong>Reset script:</strong> <em>"Rapid clicking often means wild guessing or a different shuffled section. Eyes on my own screen."</em></li>
          </ul>
        `
      },
      {
        id: 'exam-day-timeline',
        heading: 'Stress-Free Exam-Day Timeline (Night Before → Hall Exit)',
        html: `
          <ol>
            <li><strong>Night Before (7:00 PM):</strong> Close heavy books. Skim one printed formula sheet for 20 minutes max, pack admit card, valid photo ID, transparent pen/water bottle, and check center route + travel buffer.</li>
            <li><strong>Morning Of:</strong> Wake at a normal hour, eat a light familiar breakfast (avoid skipping food OR eating heavy fried meals that trigger drowsiness), drink plain water, and stay off exam chat groups completely.</li>
            <li><strong>Waiting Outside Center:</strong> Avoid loud groups debating "predicted tough shifts" or quizzing obscure formulas. Listen to calm audio or simply observe your breathing.</li>
            <li><strong>Inside the Lab (First 3 Minutes):</strong> Adjust chair/mouse, test rough paper space (draw your 2×3 grid calmly once allowed), run 3 box breaths, and commit to Pass 1 easy wins first.</li>
          </ol>
        `
      },
      {
        id: 'chronic-vs-situational',
        heading: 'Remember: Test Anxiety Drops Fastest With Familiar Repetitions',
        html: `
          <p>Unknown environments amplify nerves. The more times your brain rehearses sitting at a desk with a timer, rough paper, and strict skip rules (using offline mocks and DailyReasoning timed sets), the more the real exam hall feels like just another Tuesday practice session. Confidence isn't a pep talk—it's evidence stacked across 15+ calm simulations.</p>
          <p>Pair this guide with <a href="./how-to-focus-more-on-exams.html">How to Stay More Focused During Exams</a> and <a href="./stop-doomscrolling-while-studying.html">How to Stop Doomscrolling During Exam Prep</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Why do I score 20 marks higher at home than in the real exam center?', a: 'At home you sit in a comfortable room, pause mentally between clicks, drink tea anytime, and carry zero outcome pressure. Close that gap by taking mocks strictly at a desk with a real ticking clock, no pauses, external ambient noise occasionally, and realistic negative marking.' },
      { q: 'What if I cannot sleep properly the night before my exam?', a: 'One restless night rarely wrecks performance if you slept consistently all week prior. Avoid staring anxiously at the clock—rest quietly with eyes closed and calm breathing. Adrenaline naturally keeps alertness high during the 1–2 hour exam window itself.' },
      { q: 'Should I discuss my attempted count with friends immediately after the exam?', a: 'If you have another shift, interview, or exam coming up soon, skip hallway post-mortems completely—they spike regret without changing a single mark. Take a clean break and check official answer keys calmly once released.' }
    ]
  },
  'use-ai-chatgpt-gemini-for-exam-prep': {
    sections: [
      {
        id: 'ai-study-workflow-by-exam',
        heading: 'How to Use AI Differently for SSC, Banking, CAT & Placements',
        html: `
          <p>General prompts give generic advice. Tailor your AI practice sessions directly to the exact challenge of your target exam:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Target Exam</th><th>Highest-Value AI Use Case</th><th>What NOT to Ask AI</th></tr></thead>
              <tbody>
                <tr><td><strong>SSC CGL / Railways</strong></td><td>Rapid grammar rule error quizzes, idiom stories &amp; formula derivation checks</td><td>Unverified static GK dates or brand-new shift cutoffs without checking sources</td></tr>
                <tr><td><strong>IBPS / SBI PO</strong></td><td>Generating 20-line editorial RC inference drills &amp; checking Descriptive essay structure</td><td>Expecting AI to never slip on complex multi-variable seating puzzles without verification</td></tr>
                <tr><td><strong>CAT (VARC / DILR)</strong></td><td>Debating <em>why</em> your eliminated RC option fails tone/scope against the passage</td><td>Accepting shortcut tricks blindly for hard algebraic inequalities</td></tr>
                <tr><td><strong>Campus Placements</strong></td><td>Dry-running pseudocode, reviewing STAR HR stories, &amp; mocking OS/DBMS rapid-fire interviews</td><td>Copy-pasting AI code straight into practice OAs without typing &amp; debugging solo</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'mock-interview-prompt',
        heading: 'Bonus Prompt: Realistic Placement HR & Technical Mock Interviewer',
        html: `
          <p>Speaking answers aloud reveals stumbles that silent reading hides. Paste your resume bullets (removing personal phone/email/address first for privacy!) and run this prompt:</p>
          <div class="tip-box"><code>Act as a campus placement technical and HR interviewer for a [Role, e.g., Software Engineer / Analyst] fresher drive. Here are my project bullets and skills: [Paste redacted bullets]. Ask ONLY ONE interview question at a time—mixing project deep-dives, Core CS basics (SQL/OOPs/OS), and behavioral STAR questions. After each answer I give, score it out of 10 on clarity, depth, and conciseness, then ask a tougher follow-up.</code></div>
          <p>Privacy tip: never paste your phone number, home address, Aadhaar, college ID numbers, or real account credentials into any public AI prompt.</p>
        `
      },
      {
        id: 'ai-trap-checklist',
        heading: 'Signs AI Is Quietly Hurting Your Prep (and How to Reset)',
        html: `
          <ul>
            <li><strong>You understand every explanation instantly—but bomb timed mocks:</strong> That's classic recognition bias. Enforce a strict 2-minute pen-and-paper attempt rule before opening any prompt.</li>
            <li><strong>You spend 40 minutes tweaking "perfect study plans":</strong> Ask for one simple 7-day plan once, print or copy it to paper, and execute it. Endless replanning is disguised procrastination.</li>
            <li><strong>You trust every arithmetic step blindly:</strong> Always verify dividing, compounding, and geometry steps manually—language models predict tokens, so subtle digit slips still happen on messy math.</li>
          </ul>
          <p>Keep your core daily drills offline and clock-accurate inside <a href="../index.html">DailyReasoning</a>, and cross-verify exam rules inside our <a href="../exams/index.html">Exams Hub</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Which is better for studying: ChatGPT or Google Gemini?', a: 'Both work excellently when prompted actively. Use whichever fits your workflow—keep strict Socratic instructions ("ask one question at a time, wait for my reply") and always verify fast-changing official notifications directly on government/company portals.' },
      { q: 'Is it safe to paste my entire syllabus or mock PDF into AI?', a: 'Avoid uploading private personal data (admit cards, roll numbers, contact details, IDs). Pasting plain syllabus topic names, practice passages, or your own redacted study notes is generally much cleaner and safer.' },
      { q: 'Can AI explain a math solution in simpler steps if coaching notes confuse me?', a: 'Yes—that is one of its best uses! Try: "Explain this step using the LCM unit method and a simple everyday analogy, then give me a similar problem to solve myself." Always double-check the final computed number yourself.' }
    ]
  },
  'best-free-youtube-channels-ssc-ibps-cat': {
    sections: [
      {
        id: 'anti-playlist-trap',
        heading: 'How to Build a Clean, Zero-Distraction YouTube Study Setup',
        html: `
          <p>YouTube is an incredible free university—and simultaneously the #1 focus trap on earth. Five minutes into a Percentages lecture, a thumbnail pulls you sideways and suddenly 50 minutes are gone. Set up a clean study browser in 3 minutes:</p>
          <ol>
            <li><strong>Create a separate "Study Only" profile or browser window</strong> with zero entertainment subscriptions, muted recommendations, and clean history.</li>
            <li><strong>Bookmark exact topic playlists</strong> rather than typing searches onto the homepage every evening.</li>
            <li><strong>Keep playback at 1.25×–1.5× only on revision</strong>—watch first-time tough Geometry or DILR proofs at normal 1.0× speed while pausing actively to derive each step on paper.</li>
            <li><strong>Take 3-line summary notes, never full transcripts:</strong> Copying every slide word-for-word wastes time without testing comprehension. Jot only: <em>Formula → One example → One trap.</em></li>
          </ol>
        `
      },
      {
        id: 'english-and-practice-picks',
        heading: 'What About Free English, Verbal & Daily Mock Practice?',
        html: `
          <p>Most students obsess over Quant teachers and forget Verbal Ability—even though English carries 25% of SSC CGL, 30–40% of Banking Prelims, and 33% of CAT! Build verbal fluency systematically alongside video playlists:</p>
          <ul>
            <li><strong>Daily reading habit (20 min):</strong> Read one crisp editorial or science/economics essay daily. Summarize its thesis in one line and note 3 unfamiliar words in context.</li>
            <li><strong>Rule-based grammar drills:</strong> Combine concise grammar playlists with active error-spotting drills—review our printable <a href="../formulas/verbal-ability-and-grammar-rules.html">Verbal Ability &amp; Grammar Rules Sheet</a>.</li>
            <li><strong>Offline timed practice:</strong> After learning a chapter on YouTube, close the video completely and solve timed questions inside <a href="../index.html">DailyReasoning</a> so you build speed without auto-play interruptions.</li>
          </ul>
        `
      },
      {
        id: 'switching-teachers-guide',
        heading: 'When Is It Actually Smart to Switch Teachers?',
        html: `
          <p>Give a chosen playlist at least 3 full lectures before judging it. Switch only if explanations repeatedly skip crucial "why" steps, leave you guessing formulas, or fail to match your target exam's actual pattern (for instance, learning slow school algebra for a 35-second IBPS speed sprint). Once you find a clear communicator, commit cleanly through the entire syllabus.</p>
        `
      }
    ],
    faqs: [
      { q: 'Are marathon "12-Hour Complete Quant" videos useful before exams?', a: 'Marathons work nicely for light last-week revision of chapters you ALREADY know—they are terrible for learning brand-new chapters from zero because passive attention collapses after 90 minutes without solo problem solving.' },
      { q: 'Should I take handwritten notes while watching YouTube lectures?', a: 'Yes, lightly. Write formulas, shortcut conditions, and starred mistakes in a compact notebook—then immediately solve 10 practice questions closed-book so the learning sticks.' },
      { q: 'How do I practice previous year questions (PYQs) alongside YouTube?', a: 'Finish one chapter playlist, then solve the last 5 years of PYQs for that exact chapter under a light timer. That instantly validates whether the teacher’s methods hold up under real exam twists.' }
    ]
  },
  'ats-fresher-resume-mistakes-placements': {
    sections: [
      {
        id: 'ideal-fresher-structure',
        heading: 'The Ideal 1-Page Fresher Resume Structure (Top to Bottom)',
        html: `
          <p>When recruiters skim a fresher resume for 7 seconds, predictable visual order wins instantly. Follow this clean single-column sequence:</p>
          <ol>
            <li><strong>Header (3 lines max):</strong> Full Name (bold 16–18 pt) | City, Phone, Professional Email | LinkedIn, GitHub, Portfolio URL.</li>
            <li><strong>2-Line Summary (optional):</strong> Degree, primary tech stack/domain, and one sharp proof point—skip fluffy adjectives like "hardworking dynamic self-starter."</li>
            <li><strong>Education:</strong> Degree, College, Expected Year, CGPA / % — followed clearly by 12th (%) and 10th (%) with passing years and boards so automated cutoffs extract cleanly.</li>
            <li><strong>Technical Skills (grouped neatly):</strong> Languages · Frameworks/Tools · Databases · Core CS Concepts (e.g., DSA, OOPs, DBMS, OS, SQL). Never list MS Paint or fake proficiency bars.</li>
            <li><strong>Projects (2–3 strong projects):</strong> Title + Tech Stack + Live/GitHub link + 2–3 crisp XYZ bullets highlighting problem solved, architecture/tools, and real scale/outcome.</li>
            <li><strong>Internships / Training (if any):</strong> Role, Organization, Dates, 2–3 impact bullets.</li>
            <li><strong>Achievements / Certifications:</strong> Verified hackathon ranks, coding ratings, relevant certifications, or club leadership (keep short and truthful).</li>
          </ol>
        `
      },
      {
        id: 'role-keyword-guide',
        heading: 'Common JD Keywords Freshers Forget to Mention Honestly',
        html: `
          <p>If you genuinely built with these tools or studied these subjects, make sure the exact standard name appears cleanly in your Skills or Project bullets (not hidden inside logos!):</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Target Role</th><th>Core Technical Keywords to Include (If Actually Known)</th></tr></thead>
              <tbody>
                <tr><td><strong>Software Engineer (SDE)</strong></td><td>Java / Python / C++, Data Structures &amp; Algorithms, REST APIs, Git, SQL, DBMS, OOPs, Operating Systems, Unit Testing</td></tr>
                <tr><td><strong>Full-Stack / Web Dev</strong></td><td>HTML, CSS, JavaScript/TypeScript, React, Node.js, Express, PostgreSQL/MongoDB, Authentication, Deployment</td></tr>
                <tr><td><strong>Data / Business Analyst</strong></td><td>SQL (Joins, Window Functions), Python (Pandas, NumPy), Excel (Pivot Tables, XLOOKUP), Power BI / Tableau, Statistics</td></tr>
                <tr><td><strong>QA / Testing / Support</strong></td><td>Manual Testing, Test Cases, Selenium/Playwright, Bug Tracking (Jira), API Testing (Postman), SQL, Linux Basics</td></tr>
              </tbody>
            </table>
          </div>
          <p>Golden honesty rule: <strong>never put a keyword on your resume that you cannot explain for 5 minutes in an interview.</strong> One bluff exposed immediately tanks interviewer trust across the entire panel.</p>
        `
      },
      {
        id: 'font-margin-specs',
        heading: 'Safe Formatting Specs That Parse Cleanly Everywhere',
        html: `
          <ul>
            <li><strong>Fonts:</strong> Calibri, Arial, Inter, Georgia, or Times New Roman (10–11 pt body, 12–13 pt section headers).</li>
            <li><strong>Margins:</strong> 0.5 to 0.75 inches all sides—plenty of breathing room without spilling onto page 2.</li>
            <li><strong>Bullets &amp; Dates:</strong> Plain round bullets (•) and consistent <code>MMM YYYY – MMM YYYY</code> date format (e.g., <code>May 2026 – Jul 2026</code>).</li>
            <li><strong>Links:</strong> Keep hyperlink text clean and readable so printed copies still show your actual GitHub handle or portfolio URL.</li>
          </ul>
          <p>Once your resume clears ATS, make sure your aptitude and coding basics are sharp using our <a href="./best-websites-for-campus-placements.html">Best Placement Websites Guide</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Are free online ATS score checkers reliable?', a: 'Treat ATS score checkers as rough sanity checks for missing JD keywords and parsing glitches—not absolute pass/fail laws. If pasting your PDF into plain Notepad looks orderly and your genuine skills match the job description, you are already ahead of most submissions.' },
      { q: 'Should I include college mini-projects or only major final-year projects?', a: 'Include your 2–3 strongest working projects—mini-projects count great if they are cleanly built, use real data/APIs, and are hosted on GitHub with a clear README explaining architecture and setup.' },
      { q: 'Can I list hobbies and extracurriculars on a fresher resume?', a: 'Only if they show leadership, consistency, or teamwork (e.g., coding club coordinator, college sports captain, NSS volunteer lead) and fit neatly on one page. Skip generic lines like "listening to music, watching movies".' }
    ]
  }
};
