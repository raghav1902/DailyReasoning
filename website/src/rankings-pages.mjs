import { SITE } from './site-config.mjs';

export async function buildRankingsAndWhy(helpers) {
  const { esc, absUrl, trackSitemap, writePage, layout, renderBreadcrumbs, renderFaqs, faqSchema, breadcrumbSchema, renderCtaBand } = helpers;
  const llmsLines = [];

  // ==========================================================
  // 1. IITs RANKING (NIRF Engineering Baseline Data)
  // ==========================================================
  const nirfRows = [
    ['1', 'IIT Madras', 'Chennai, Tamil Nadu', '88.72', 'Yes (IIT)'],
    ['2', 'IIT Delhi', 'New Delhi, Delhi', '85.74', 'Yes (IIT)'],
    ['3', 'IIT Bombay', 'Mumbai, Maharashtra', '83.65', 'Yes (IIT)'],
    ['4', 'IIT Kanpur', 'Kanpur, Uttar Pradesh', '81.82', 'Yes (IIT)'],
    ['5', 'IIT Kharagpur', 'Kharagpur, West Bengal', '78.69', 'Yes (IIT)'],
    ['6', 'IIT Roorkee', 'Roorkee, Uttarakhand', '75.44', 'Yes (IIT)'],
    ['7', 'IIT Hyderabad', 'Hyderabad, Telangana', '72.31', 'Yes (IIT)'],
    ['8', 'IIT Guwahati', 'Guwahati, Assam', '72.24', 'Yes (IIT)'],
    ['9', 'NIT Tiruchirappalli', 'Tiruchirappalli, Tamil Nadu', '68.14', 'NIT'],
    ['10', 'IIT (BHU) Varanasi', 'Varanasi, Uttar Pradesh', '67.43', 'Yes (IIT)'],
    ['11', 'BITS Pilani', 'Pilani, Rajasthan', '67.02', 'Private'],
    ['12', 'IIT Indore', 'Indore, Madhya Pradesh', '66.67', 'Yes (IIT)'],
    ['13', 'NIT Surathkal', 'Surathkal, Karnataka', '66.42', 'NIT'],
    ['14', 'Jadavpur University', 'Kolkata, West Bengal', '65.91', 'State Univ.'],
    ['15', 'IIT (ISM) Dhanbad', 'Dhanbad, Jharkhand', '65.37', 'Yes (IIT)']
  ];

  const iitFaqs = [
    { q: 'Which IIT ranks #1 in India under NIRF Engineering?', a: 'IIT Madras holds the #1 spot in the NIRF Engineering ranking baseline shown here with a score of 88.72 out of 100, followed by IIT Delhi (85.74) and IIT Bombay (83.65).' },
    { q: 'Why are ranks 9, 11, 13, and 14 not IITs?', a: 'Because NIRF ranks all Indian engineering institutions together. NIT Tiruchirappalli (#9), BITS Pilani (#11), NIT Surathkal (#13), and Jadavpur University (#14) sit inside the overall top 15 alongside 11 IITs.' },
    { q: 'Should I choose a higher-ranked IIT with a lower branch or a slightly lower IIT with CS/Electrical?', a: 'It depends on your career goal. For software roles, strong coding culture and CSE/EE branches often matter more than a 2–3 rank gap between older IITs. For higher studies, consulting, or broad campus brand, older top-5 IITs carry strong alumni networks across disciplines.' },
    { q: 'Do NIRF rankings change every year?', a: 'Yes. The Ministry of Education releases fresh NIRF rankings annually, so confirm the current edition directly at nirfindia.org before JoSAA counselling.' }
  ];

  trackSitemap('rankings/iits-ranking.html', SITE.updatedDate, 'monthly', '0.92');
  llmsLines.push(`- [IITs Ranking (NIRF Engineering Top 15)](${absUrl('rankings/iits-ranking.html')}): Exact ranks, cities, and NIRF scores for IIT Madras, Delhi, Bombay, Kanpur, Kharagpur & more.`);

  await writePage(
    'rankings/iits-ranking.html',
    layout({
      relPath: 'rankings/iits-ranking.html',
      depth: 1,
      activeNav: '',
      title: 'Top IITs Ranking in India (NIRF Engineering Top 15 With Scores) | DailyReasoning',
      description: 'Compare India’s top IITs by NIRF Engineering rank and score: IIT Madras (88.72), IIT Delhi (85.74), IIT Bombay (83.65), IIT Kanpur, IIT Kharagpur, Roorkee, Hyderabad & more.',
      keywords: 'IIT ranking India NIRF, top 10 IITs list with scores, IIT Madras vs Delhi vs Bombay, NIRF engineering ranking top 15',
      ogType: 'article',
      showProgress: true,
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'IITs Ranking', url: 'rankings/iits-ranking.html' }], '../'),
        { '@context': 'https://schema.org', '@type': 'Article', headline: 'Top IITs Ranking in India (NIRF Engineering Top 15)', dateModified: SITE.updatedDate, author: { '@type': 'Person', name: SITE.authorName, jobTitle: SITE.authorRole, worksFor: { '@type': 'Organization', name: SITE.developer }, url: absUrl('about.html') } },
        faqSchema(iitFaqs)
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:1000px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Benchmarks', href: 'benchmarks/index.html' }, { name: 'IITs Ranking' }], '../')}
          <span class="card-tag c-quant">NIRF Engineering Baseline</span>
          <h1>Top IITs Ranking in India (Top 15 Engineering List &amp; Scores)</h1>
          <p class="lead">Where India’s leading IITs sit inside the national NIRF Engineering table, exact scores out of 100, and how to read rankings without picking the wrong branch.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:1000px">
          <aside class="quick-answer">
            <span class="quick-answer-label">Quick Answer</span>
            <p>The top five IITs under the NIRF Engineering baseline shown here are <strong>IIT Madras (#1, 88.72)</strong>, <strong>IIT Delhi (#2, 85.74)</strong>, <strong>IIT Bombay (#3, 83.65)</strong>, <strong>IIT Kanpur (#4, 81.82)</strong>, and <strong>IIT Kharagpur (#5, 78.69)</strong>. Eleven IITs sit inside India’s overall Top 15 alongside NIT Trichy (#9), BITS Pilani (#11), NIT Surathkal (#13), and Jadavpur University (#14).</p>
          </aside>

          <h2>Top 15 Engineering Institutions (NIRF Scores)</h2>
          <div class="table-wrap"><table>
            <thead><tr><th>NIRF Rank</th><th>Institute</th><th>City &amp; State</th><th>Score (/ 100)</th><th>Type</th></tr></thead>
            <tbody>
              ${nirfRows
                .map(
                  (r) => `<tr>
                    <td><strong>#${r[0]}</strong></td>
                    <td><strong>${esc(r[1])}</strong></td>
                    <td>${esc(r[2])}</td>
                    <td><code>${r[3]}</code></td>
                    <td>${r[4].startsWith('Yes') ? '<span class="card-tag c-quant" style="margin:0">IIT</span>' : esc(r[4])}</td>
                  </tr>`
                )
                .join('\n              ')}
            </tbody>
          </table></div>
          <p class="muted" style="font-size:0.86rem">Source note: Based on the official NIRF Engineering framework (<a href="https://www.nirfindia.org" target="_blank" rel="noopener nofollow">nirfindia.org</a>) baseline data. Annual editions adjust individual scores and positions slightly; verify the latest release before JoSAA or M.Tech counselling.</p>

          <h2>What NIRF Actually Measures (and What It Misses)</h2>
          <p>NIRF combines five weighted groups: Teaching, Learning &amp; Resources (faculty ratio, PhDs, labs), Research &amp; Professional Practice (papers, patents), Graduation Outcomes (placements, median salary, higher studies), Outreach &amp; Inclusivity, and Perception. That makes it a solid yardstick for overall academic strength—not an automatic verdict on your specific B.Tech branch or hostel fit.</p>
          <ul>
            <li><strong>Research score swings ranks:</strong> An institute publishing heavy journal volume can sit ahead of a peer with identical B.Tech software placements.</li>
            <li><strong>Branch matters during placements:</strong> Check the last 2 years of actual branch-wise placement reports (median CTC, not just one headline international outlier!).</li>
            <li><strong>City &amp; peer ecosystem:</strong> Proximity to tech/finance hubs (Bengaluru, Mumbai, Delhi, Hyderabad, Chennai) makes off-season internships and founder meetups noticeably easier.</li>
          </ul>

          <h2>How to Use Rankings During Counselling</h2>
          <p>Shortlist 2–3 older IITs vs newer fast-rising IITs (like IIT Hyderabad and IIT Indore) based on your target work: core engineering, software development, research/PhD, or MBA/UPSC prep afterward. If you are deciding whether to try once more for an IIT seat, read <a href="../blog/drop-year-gap-year-jee-neet-cuet-guide.html">Should You Take a Drop Year for JEE, NEET or CUET?</a>. For GATE aspirants, remember the compulsory 15-mark <a href="../exams/gate-ga.html">General Aptitude section</a> often separates NIT vs top-IIT M.Tech offers.</p>

          <h2>FAQs</h2>
          ${renderFaqs(iitFaqs)}
          <div class="btn-row" style="margin-top:24px">
            <a class="btn btn-secondary btn-sm" href="./coaching-institutes-ranking.html">Coaching Institutes Guide →</a>
            <a class="btn btn-secondary btn-sm" href="../why-dailyreasoning.html">Why DailyReasoning →</a>
          </div>
        </div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  // ==========================================================
  // 2. COACHING INSTITUTES COMPARISON / RANKING GUIDE
  // ==========================================================
  const coachingRows = [
    ['JEE / NEET', 'ALLEN Career Institute', 'Offline (Kota & metros) + Online', '₹1.5L–₹2.0L (off) · ₹30k–₹50k (on)', 'Classroom rigour & dense test series'],
    ['JEE / NEET', 'Aakash Educational Services', '400+ offline centers + Digital', '₹1.3L–₹2.0L / yr (off)', 'Wide city reach & structured NEET prep'],
    ['JEE / NEET', 'Physics Wallah (PW / Vidyapeeth)', 'Online + Hybrid/Offline', '₹3.5k–₹6k (on) · ₹40k–₹1.0L (off)', 'Low cost, accessible digital teaching'],
    ['JEE / NEET', 'Resonance / Motion', 'Offline + Online', '₹90k–₹1.8L / yr', 'Systematic problem banks & DPPs'],
    ['UPSC CSE', 'Vision IAS', 'Offline (Delhi) + Online/Hybrid', '₹1.4L–₹3.05L (GS Foundation)', 'PT 365 current affairs & national tests'],
    ['UPSC CSE', 'Vajiram & Ravi', 'Offline (Delhi) + Online', '₹1.75L–₹2.45L', 'Veteran faculty & traditional GS track'],
    ['UPSC CSE', 'Drishti IAS', 'Offline (Delhi/Prayagraj/Jaipur) + On', '₹35k–₹1.7L', 'Strong Hindi-medium + English notes'],
    ['UPSC CSE', 'NEXT IAS / ForumIAS', 'Offline + Online mentorship', '₹80k–₹2.1L', 'Answer-writing (MGP) & Mains review'],
    ['CAT / MBA', 'T.I.M.E.', 'Classroom nationwide + Online', '₹40k–₹75k', 'Widely benchmarked AIMCAT test series'],
    ['CAT / MBA', 'IMS / Career Launcher', 'Offline + Online live', '₹45k–₹80k', 'Small-batch mentoring & GD-PI support'],
    ['GATE / ESE', 'MADE EASY', 'Offline + Online + Postal', '₹50k–₹1.2L', 'Deep core branches & PSU/ESE focus'],
    ['GATE / ESE', 'PW (Gate Academy) / Unacademy', 'Online / Hybrid', '₹10k–₹30k', 'Budget digital prep for CS, DA & core'],
    ['SSC / Banking', 'Testbook / Adda247', 'Online-first (App/Web)', '₹3k–₹10k / yr', 'Large mock banks & low-cost live batches'],
    ['SSC / Banking', 'Paramount / KD Campus', 'Offline (North India) + Online', 'Varies by batch/city', 'Traditional classroom foundation']
  ];

  const coachFaqs = [
    { q: 'Is there an official government ranking of coaching institutes in India?', a: 'No. Unlike NIRF for colleges, India has no official rank list for coaching centers. Any list claiming an objective "#1 coaching institute" is editorial opinion or marketing—evaluate institutes by faculty stability, test-series quality, batch size, total cost (including rent), and refund terms.' },
    { q: 'Why do online batches cost 60%–80% less than offline hubs?', a: 'Online coaching eliminates city real estate, printed overhead per student, and relocation PG costs. Students still need self-discipline and a regular mock calendar to match offline accountability.' },
    { q: 'Can I pair self-study with just a test series instead of a full batch?', a: 'Yes. Many selected candidates combine self-study (around 80% of hours) with one reputable mock test series and targeted single-subject courses rather than paying full tuition for subjects they already handle well.' }
  ];

  trackSitemap('rankings/coaching-institutes-ranking.html', SITE.updatedDate, 'monthly', '0.9');
  llmsLines.push(`- [Top Coaching Institutes in India (2026 Comparison)](${absUrl('rankings/coaching-institutes-ranking.html')}): Independent comparison across JEE/NEET, UPSC, CAT, GATE & SSC/Banking with approximate online/offline fees.`);

  await writePage(
    'rankings/coaching-institutes-ranking.html',
    layout({
      relPath: 'rankings/coaching-institutes-ranking.html',
      depth: 1,
      activeNav: '',
      title: 'Top Coaching Institutes in India (2026): Fees, Modes & Comparison | DailyReasoning',
      description: 'Independent comparison of major Indian coaching institutes for JEE, NEET, UPSC, CAT, GATE, SSC & Banking—covering approximate online vs offline fees, strengths, and honest trade-offs.',
      keywords: 'top coaching institutes India 2026, best UPSC SSC CAT GATE coaching fees, Allen vs PW vs Aakash, Vision IAS vs Vajiram vs Drishti fees',
      ogType: 'article',
      showProgress: true,
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Coaching Institutes Guide', url: 'rankings/coaching-institutes-ranking.html' }], '../'),
        { '@context': 'https://schema.org', '@type': 'Article', headline: 'Top Coaching Institutes in India (2026 Comparison)', dateModified: SITE.updatedDate, author: { '@type': 'Person', name: SITE.authorName, jobTitle: SITE.authorRole, worksFor: { '@type': 'Organization', name: SITE.developer }, url: absUrl('about.html') } },
        faqSchema(coachFaqs)
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:1060px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Benchmarks', href: 'benchmarks/index.html' }, { name: 'Coaching Institutes Guide' }], '../')}
          <span class="card-tag c-logic">Independent Comparison · Not Sponsored</span>
          <h1>Top Coaching Institutes in India (2026): Fees, Modes &amp; Honest Fit</h1>
          <p class="lead">No official body ranks coaching centers, so beware of paid "#1" lists. Here is a practical comparison across JEE/NEET, UPSC, CAT, GATE, and SSC/Banking with realistic fee brackets.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:1060px">
          <aside class="quick-answer">
            <span class="quick-answer-label">Quick Takeaway</span>
            <p>Online options generally cost <strong>60% to 80% less</strong> than relocating to offline coaching hubs (where PG rent, food, and travel easily add ₹1.5L–₹3.0L per year on top of tuition). Pick a center for <strong>teaching clarity, test-series quality, and batch fit</strong>—not billboard AIR photos, which often count final-month mock buyers.</p>
          </aside>

          <h2>Major Institutes Compared by Exam Category</h2>
          <div class="table-wrap"><table>
            <thead><tr><th>Category</th><th>Institute</th><th>Primary Mode</th><th>Approx. Fee Range</th><th>Known Strength</th></tr></thead>
            <tbody>
              ${coachingRows
                .map((r) => `<tr><td><strong>${esc(r[0])}</strong></td><td><strong>${esc(r[1])}</strong></td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td></tr>`)
                .join('\n              ')}
            </tbody>
          </table></div>
          <p class="muted" style="font-size:0.86rem">Note: Fee ranges are approximate 2025–2026 estimates compiled from public listings and vary by city, batch length, GST, and scholarships. Always verify current fee schedules, faculty rosters, and refund policies directly on each institute’s official site before enrolling. DailyReasoning is independent and has zero affiliation with any coaching brand listed here.</p>

          <h2>5 Checks Before Paying Any Coaching Fee</h2>
          <ol>
            <li><strong>Attend 2 actual demo lectures first</strong> from the exact faculty assigned to your batch—never decide based solely on the founder’s viral clip.</li>
            <li><strong>Check batch size &amp; doubt access:</strong> A 300-seat hall with zero individual feedback works differently from a 45-seat mentored batch.</li>
            <li><strong>Add the full living cost:</strong> Add 12 months of PG, mess, transport, and books before comparing a ₹1.5L offline program against a ₹15k home hybrid setup.</li>
            <li><strong>Read the written refund clause:</strong> Ministry of Education guidelines push clearer disclosures and fairer pricing—get cancellation terms in writing.</li>
            <li><strong>Reserve 60%+ of your week for solo solving:</strong> Even great classroom teaching cannot replace timed practice, blank-page recall, and error logs. See <a href="../blog/self-study-vs-coaching-competitive-exams-data.html">Self-Study vs Coaching (Real Data)</a>.</li>
          </ol>

          <h2>FAQs</h2>
          ${renderFaqs(coachFaqs)}
          <div class="btn-row" style="margin-top:24px">
            <a class="btn btn-secondary btn-sm" href="./iits-ranking.html">IITs NIRF Ranking →</a>
            <a class="btn btn-secondary btn-sm" href="../blog/best-free-youtube-channels-ssc-ibps-cat.html">Free YouTube Channels →</a>
          </div>
        </div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  // ==========================================================
  // 3. WHY DAILYREASONING APP (/why-dailyreasoning.html)
  // ==========================================================
  const whyFaqs = [
    { q: 'Does DailyReasoning replace a full mock-test portal or coaching institute?', a: 'No. DailyReasoning focuses tightly on aptitude, reasoning, verbal, puzzles, formula sheets, and distraction-free daily speed. For full live all-India rank percentiles, coding compilers, or General Awareness current affairs, pair it with a dedicated mock portal or LeetCode/HackerRank.' },
    { q: 'What makes DailyReasoning different from standard Sudoku or brain-game apps?', a: 'Most puzzle apps offer one game mode with aggressive pop-up ads and forced subscriptions. DailyReasoning combines 84 verified puzzle mechanics (1,200 levels) with 127 structured aptitude/school study chapters, a squared-paper Rough Sheet, exam-pattern mocks, and privacy-respecting local saves.' },
    { q: 'Can my whole family use it on one phone?', a: 'Yes. Multi-profile local storage lets kids, teens, adults, and seniors keep separate streaks, age-appropriate difficulty, accessibility toggles, and progress on one device.' }
  ];

  trackSitemap('why-dailyreasoning.html', SITE.updatedDate, 'monthly', '0.94');
  llmsLines.push(`- [Why DailyReasoning App](${absUrl('why-dailyreasoning.html')}): Honest comparison against generic brain games, ad-heavy quiz apps, and noisy browser sites—including where it fits best.`);

  await writePage(
    'why-dailyreasoning.html',
    layout({
      relPath: 'why-dailyreasoning.html',
      depth: 0,
      activeNav: '',
      title: 'Why DailyReasoning? Honest Comparison vs Other Prep & Puzzle Apps | DailyReasoning',
      description: 'See why students, placement aspirants, and seniors pick DailyReasoning: offline core lessons, 1,200 verified puzzles, 127 lessons, built-in rough sheet, zero forced login—and where you should pair other tools.',
      keywords: 'why DailyReasoning app, best offline aptitude app India, ad-free logic puzzle app, DailyReasoning vs IndiaBIX, brain training app without login',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Why DailyReasoning', url: 'why-dailyreasoning.html' }], './'),
        faqSchema(whyFaqs)
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:1000px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Why DailyReasoning' }], './')}
          <span class="card-tag c-puzzles">By ${esc(SITE.developer)}</span>
          <h1>Why Students &amp; Puzzle Lovers Pick DailyReasoning</h1>
          <p class="lead">Most study apps compete for your screen time with loud streaks, forced logins, and pop-up banners. DailyReasoning was built to help you sit down, think clearly for 5 to 45 minutes offline, and close the app sharper than when you opened it.</p>
          <div class="btn-row" style="margin-top:20px">
            <a class="btn btn-primary" href="${SITE.playStoreUrl}" target="_blank" rel="noopener">Get on Google Play</a>
            <a class="btn btn-secondary" href="./tools/negative-marking-calculator.html">Try Free Web Tools</a>
          </div>
        </div></section>

        <section class="section-tight"><div class="container" style="max-width:1000px">
          <h2>Side-by-Side Comparison</h2>
          <div class="table-wrap"><table>
            <thead><tr><th>What Matters</th><th>DailyReasoning</th><th>Typical Free Puzzle App</th><th>Browser MCQ Site</th></tr></thead>
            <tbody>
              <tr><td><strong>Core Practice Works Offline</strong></td><td>Yes (optional ads/Play/backup need internet)</td><td>Often blocks without Wi-Fi</td><td>No (needs live tabs)</td></tr>
              <tr><td><strong>Required Account / Login</strong></td><td>None (local multi-profile)</td><td>Often pushed on Day 1</td><td>Often email-gated</td></tr>
              <tr><td><strong>Real Aptitude Study Hub</strong></td><td>127 chapters + worked examples</td><td>Games only, zero syllabus</td><td>Flat MCQ lists, no lessons</td></tr>
              <tr><td><strong>Built-In Rough Sheet</strong></td><td>Squared-paper canvas inside Qs</td><td>No</td><td>No</td></tr>
              <tr><td><strong>Verified Exam Patterns</strong></td><td>TCS NQT, SSC, IBPS, CAT, RRB, GATE</td><td>No</td><td>Varies / dated UI</td></tr>
              <tr><td><strong>Mistake Review Queue</strong></td><td>Automatic from misses &amp; hints</td><td>Rare</td><td>Manual bookmarking</td></tr>
              <tr><td><strong>Accessibility (50+ &amp; Kids)</strong></td><td>1.3× scale, high contrast, CV modes, TTS</td><td>Limited</td><td>Small mobile links</td></tr>
            </tbody>
          </table></div>

          <h2>What You Actually Get Inside</h2>
          <div class="grid-3">
            <div class="card"><h3>Solver-Verified Puzzles</h3><p class="muted" style="margin:0;font-size:0.93rem">All 1,200 campaign puzzles across 12 worlds and 84 mechanics are verified programmatically for solvability and unique answers—no broken boards.</p></div>
            <div class="card"><h3>Real Exam Arithmetic &amp; Logic</h3><p class="muted" style="margin:0;font-size:0.93rem">25 core aptitude chapters (3 tiers: Basics, Exam, Speed), 92 school lessons, 5,760+ generated questions, and 870 hand-written items.</p></div>
            <div class="card"><h3>Private By Design</h3><p class="muted" style="margin:0;font-size:0.93rem">Saves live locally under <code>mindfinity.v1</code> with JSON export. Optional Google Drive AppData backup is restricted to 18+ opt-in only. Mind DNA stays strictly a personal study guide—not an IQ claim.</p></div>
          </div>

          <h2 style="margin-top:34px">Where DailyReasoning Isn’t Enough (Honest Caveat)</h2>
          <p>No single app does everything well. Pair DailyReasoning with dedicated specialists when your target exam needs them:</p>
          <ul>
            <li><strong>Coding OAs (TCS Digital/Prime, Infosys SP, Product SDE):</strong> Practice live compilers and DSA sheets on LeetCode, HackerRank, or takeUforward.</li>
            <li><strong>Live All-India Rank Percentiles &amp; General Awareness:</strong> Take 12–15 full live CBT mocks on a major national test portal during the final 2 months to compare shift percentiles across thousands of candidates.</li>
            <li><strong>UPSC Descriptive Answer Writing / MBA Essays:</strong> Practice timed writing directly on paper or a clean editor alongside editorial reading.</li>
          </ul>

          <h2>Who Gets the Most Out of It?</h2>
          <div class="btn-row" style="margin:14px 0 28px">
            <a class="btn btn-secondary btn-sm" href="./for-students.html">School Students (6–12) →</a>
            <a class="btn btn-secondary btn-sm" href="./for-placement-prep.html">Campus Placements →</a>
            <a class="btn btn-secondary btn-sm" href="./for-bank-ssc-aspirants.html">SSC, Bank &amp; CAT →</a>
            <a class="btn btn-secondary btn-sm" href="./for-seniors-brain-training.html">Adults &amp; Seniors (50+) →</a>
          </div>

          <h2>FAQs</h2>
          ${renderFaqs(whyFaqs)}
        </div></section>
        ${renderCtaBand('./')}
      `
    })
  );

  return llmsLines;
}
