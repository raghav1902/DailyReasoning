import { SITE } from './site-config.mjs';

export async function buildMorePages(helpers) {
  const { esc, absUrl, trackSitemap, writePage, layout, renderBreadcrumbs, renderFaqs, faqSchema, breadcrumbSchema, renderCtaBand } = helpers;
  const llmsOut = { rankings: [], quiz: [], downloads: [] };

  // ==========================================================
  // 1. NITs RANKING (/rankings/nits-ranking.html)
  // ==========================================================
  const nitRows = [
    ['9', 'NIT Tiruchirappalli (Trichy)', 'Tamil Nadu', '68.14', '#1 NIT'],
    ['13', 'NIT Rourkela', 'Odisha', '66.62', '#2 NIT'],
    ['17', 'NITK Surathkal', 'Karnataka', '64.59', '#3 NIT'],
    ['21', 'NIT Calicut', 'Kerala', '63.05', '#4 NIT'],
    ['28', 'NIT Warangal', 'Telangana', '61.05', '#5 NIT']
  ];
  const nitFaqs = [
    { q: 'Which NIT ranks #1 in India under NIRF?', a: 'NIT Tiruchirappalli (Trichy) holds the #1 NIT spot with NIRF Engineering Rank 9 and a score of 68.14.' },
    { q: 'How does Home State (HS) vs Other State (OS) quota work at NITs?', a: '50% of seats at each NIT are reserved for candidates who passed Class 12 from that NIT’s state (Home State quota), while the remaining 50% go to Other State candidates through JoSAA counselling.' },
    { q: 'Are NIT admissions based on JEE Main or JEE Advanced?', a: 'JEE Main rank only. JEE Advanced is for IITs.' }
  ];
  trackSitemap('rankings/nits-ranking.html', SITE.updatedDate, 'monthly', '0.9');
  llmsOut.rankings.push(`- [Top NITs Ranking (NIRF Scores)](${absUrl('rankings/nits-ranking.html')}): Exact NIRF ranks and scores for NIT Trichy, Rourkela, Surathkal, Calicut & Warangal.`);
  await writePage(
    'rankings/nits-ranking.html',
    layout({
      relPath: 'rankings/nits-ranking.html',
      depth: 1,
      activeNav: '',
      title: 'Top NITs Ranking in India (NIRF Engineering Scores) | DailyReasoning',
      description: 'Compare India’s top NITs by NIRF Engineering rank and score: NIT Trichy (#9, 68.14), Rourkela (#13, 66.62), Surathkal (#17, 64.59), Calicut (#21, 63.05) & Warangal (#28, 61.05).',
      keywords: 'top NITs ranking NIRF, NIT Trichy vs Surathkal vs Warangal, best NIT India, JEE Main NIT cutoff ranking',
      ogType: 'article',
      showProgress: true,
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Benchmarks', url: 'benchmarks/index.html' }, { name: 'NITs Ranking', url: 'rankings/nits-ranking.html' }], '../'),
        faqSchema(nitFaqs)
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:980px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Benchmarks', href: 'benchmarks/index.html' }, { name: 'NITs Ranking' }], '../')}
          <span class="card-tag c-subjects">NIRF Engineering Baseline</span>
          <h1>Top NITs Ranking in India (Exact NIRF Ranks &amp; Scores)</h1>
          <p class="lead">Where India’s leading National Institutes of Technology sit inside the national NIRF Engineering framework—admitted through JEE Main and JoSAA.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:980px">
          <aside class="quick-answer"><span class="quick-answer-label">Quick Answer</span><p>The top five NITs in the NIRF Engineering baseline data shown here are <strong>NIT Trichy (#9 overall, 68.14)</strong>, <strong>NIT Rourkela (#13, 66.62)</strong>, <strong>NITK Surathkal (#17, 64.59)</strong>, <strong>NIT Calicut (#21, 63.05)</strong>, and <strong>NIT Warangal (#28, 61.05)</strong>.</p></aside>
          <div class="table-wrap"><table>
            <thead><tr><th>Overall NIRF Rank</th><th>Institute</th><th>State</th><th>Score (/ 100)</th><th>NIT Standing</th></tr></thead>
            <tbody>${nitRows.map((r) => `<tr><td><strong>#${r[0]}</strong></td><td><strong>${esc(r[1])}</strong></td><td>${esc(r[2])}</td><td><code>${r[3]}</code></td><td><span class="card-tag c-subjects" style="margin:0">${r[4]}</span></td></tr>`).join('')}</tbody>
          </table></div>
          <p class="muted" style="font-size:0.86rem">Source note: Based on official NIRF Engineering data (<a href="https://www.nirfindia.org" target="_blank" rel="noopener nofollow">nirfindia.org</a>). Ranks shift slightly each annual release; confirm the latest edition before JoSAA choice filling.</p>
          <h2>Home State (HS) vs Other State (OS) Choice Tips</h2>
          <ul>
            <li>Every NIT reserves <strong>50% of B.Tech seats for Home State</strong> candidates (where you completed Class 12) and 50% for Other State candidates.</li>
            <li>Compare <strong>placement medians for your exact branch</strong> rather than trusting one overall institute average—software recruiting strongly favors CSE, IT, and ECE across all top-5 NITs.</li>
            <li>Check peer siblings: compare <a href="./iits-ranking.html">IITs NIRF Ranking</a> and <a href="./iiits-and-bits-comparison.html">IIITs vs BITS Comparison</a>.</li>
          </ul>
          <h2>FAQs</h2>
          ${renderFaqs(nitFaqs)}
        </div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  // ==========================================================
  // 2. IIMs & MANAGEMENT RANKING (/rankings/iims-ranking.html)
  // ==========================================================
  const iimRows = [
    ['1', 'IIM Ahmedabad', '83.29', '~₹27.50 L', 'IIM (Old)'],
    ['2', 'IIM Bangalore', '81.56', '~₹26.0 – ₹27.5 L', 'IIM (Old)'],
    ['3', 'IIM Kozhikode', '79.85', '~₹23.5 – ₹26.0 L', 'IIM (Old)'],
    ['4', 'IIT Delhi (DMS)', '78.94', '~₹11.2 – ₹12.0 L', 'IIT B-School'],
    ['5', 'IIM Lucknow', '77.97', '~₹20.75 L', 'IIM (Old)'],
    ['6', 'IIM Mumbai (NITIE)', '77.58', '~₹21.0 – ₹25.0 L', 'IIM'],
    ['7', 'IIM Calcutta', '77.34', '~₹27.00 L', 'IIM (Old)'],
    ['8', 'IIM Indore', '75.68', '~₹25.15 L', 'IIM (Old)'],
    ['9', 'MDI Gurgaon', '71.96', '~₹34.25 – ₹36.0 L', 'Private'],
    ['10', 'XLRI Jamshedpur', '70.63', '~₹30.0 – ₹32.0 L', 'Private (XAT)'],
    ['11', 'SIBM Pune', '67.90', '~₹24.0 – ₹26.0 L', 'Private (SNAP)'],
    ['12', 'IIT Kharagpur (VGSoM)', '~66.8–67.5', '~₹14.0 – ₹15.0 L', 'IIT B-School'],
    ['13', 'IIT Bombay (SJMSOM)', '~66.1–66.8', '~₹11.5 – ₹13.0 L', 'IIT B-School'],
    ['14', 'IIT Madras (DMS)', '~65.5–66.0', '~₹12.90 L', 'IIT B-School'],
    ['15', 'IIM Raipur', '65.03', '~₹20.0 – ₹22.0 L', 'IIM (New)']
  ];
  const iimFaqs = [
    { q: 'Which IIM ranks #1 under NIRF Management?', a: 'IIM Ahmedabad ranks #1 with a score of 83.29, followed by IIM Bangalore (81.56) and IIM Kozhikode (79.85).' },
    { q: 'Why do IIT management schools offer lower MBA fees?', a: 'DMS IIT Delhi, SJMSOM IIT Bombay, DMS IIT Madras, and VGSoM IIT Kharagpur are government-subsidized engineering-university schools—typically charging ₹11.2 L to ₹15 L total versus ₹25 L–₹27.5 L at older IIMs.' },
    { q: 'Which exam admits to XLRI and SIBM Pune?', a: 'XLRI accepts XAT (not CAT). SIBM Pune accepts SNAP (not CAT). Almost all IIMs and IIT B-schools accept CAT.' }
  ];
  trackSitemap('rankings/iims-ranking.html', SITE.updatedDate, 'monthly', '0.92');
  llmsOut.rankings.push(`- [Top IIMs & MBA Colleges Ranking (NIRF Top 15 + Fees)](${absUrl('rankings/iims-ranking.html')}): Exact NIRF Management ranks, scores, and approximate 2-year fees.`);
  await writePage(
    'rankings/iims-ranking.html',
    layout({
      relPath: 'rankings/iims-ranking.html',
      depth: 1,
      activeNav: '',
      title: 'Top IIMs & MBA Colleges Ranking (NIRF Top 15 + Fees) | DailyReasoning',
      description: 'Compare India’s top 15 NIRF Management colleges with scores and approximate 2-year MBA/PGP fees: IIM Ahmedabad, Bangalore, Kozhikode, Lucknow, Mumbai, Calcutta, Indore, XLRI, MDI & IIT B-schools.',
      keywords: 'IIM ranking India NIRF, top 15 MBA colleges India fees, IIM Ahmedabad vs Bangalore vs Calcutta, XLRI SIBM fee comparison',
      ogType: 'article',
      showProgress: true,
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Benchmarks', url: 'benchmarks/index.html' }, { name: 'IIMs Ranking', url: 'rankings/iims-ranking.html' }], '../'),
        faqSchema(iimFaqs)
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:1020px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Benchmarks', href: 'benchmarks/index.html' }, { name: 'IIMs Ranking' }], '../')}
          <span class="card-tag c-verbal">NIRF Management Baseline</span>
          <h1>Top IIMs &amp; MBA Colleges Ranking (Top 15 Scores &amp; Fees)</h1>
          <p class="lead">Exact NIRF Management scores alongside approximate 2-year flagship MBA/PGP fees—plus budget-friendly IIT management schools.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:1020px">
          <aside class="quick-answer"><span class="quick-answer-label">Quick Answer</span><p><strong>IIM Ahmedabad (#1, 83.29)</strong>, <strong>IIM Bangalore (#2, 81.56)</strong>, and <strong>IIM Kozhikode (#3, 79.85)</strong> lead the NIRF Management table. Legacy IIM fees sit around <strong>₹20.75 L to ₹27.5 L</strong>, while top IIT management schools (Delhi, Bombay, Madras, Kharagpur) cost roughly <strong>₹11.2 L to ₹15 L</strong>.</p></aside>
          <div class="table-wrap"><table>
            <thead><tr><th>Rank</th><th>Institute</th><th>NIRF Score</th><th>Approx. 2-Yr Fees</th><th>Type</th></tr></thead>
            <tbody>${iimRows.map((r) => `<tr><td><strong>#${r[0]}</strong></td><td><strong>${esc(r[1])}</strong></td><td><code>${r[2]}</code></td><td>${r[3]}</td><td>${esc(r[4])}</td></tr>`).join('')}</tbody>
          </table></div>
          <p class="muted" style="font-size:0.86rem">Note: Fee ranges reflect indicative tuition + basic facilities from public disclosures. Mess advances, refundable deposits, and personal costs typically add ₹1.5 L–₹2.5 L across 2 years. Verify exact schedules on each institute portal.</p>
          <div class="btn-row" style="margin:20px 0">
            <a class="btn btn-secondary btn-sm" href="../compare/cat-vs-xat-vs-snap.html">CAT vs XAT vs SNAP →</a>
            <a class="btn btn-secondary btn-sm" href="../exams/cat.html">CAT Pattern Guide →</a>
          </div>
          <h2>FAQs</h2>
          ${renderFaqs(iimFaqs)}
        </div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  // ==========================================================
  // 3. IIITs vs BITS COMPARISON (/rankings/iiits-and-bits-comparison.html)
  // ==========================================================
  const iiitFaqs = [
    { q: 'Does BITS Pilani accept JEE Main scores?', a: 'No. Admission to BITS Pilani, Goa, and Hyderabad campuses goes through BITSAT (or direct entry for central/state board first rankers).' },
    { q: 'Which top IIIT has the lowest B.Tech tuition?', a: 'IIIT Allahabad is a centrally funded Institute of National Importance, so tuition runs roughly ₹1.3 L–₹1.6 L/year—significantly lower than IIIT Hyderabad, IIIT Delhi, IIIT Bangalore, or BITS Pilani.' }
  ];
  trackSitemap('rankings/iiits-and-bits-comparison.html', SITE.updatedDate, 'monthly', '0.88');
  llmsOut.rankings.push(`- [IIITs vs BITS Pilani Comparison](${absUrl('rankings/iiits-and-bits-comparison.html')}): Admission exams, counselling routes, and indicative B.Tech fees.`);
  await writePage(
    'rankings/iiits-and-bits-comparison.html',
    layout({
      relPath: 'rankings/iiits-and-bits-comparison.html',
      depth: 1,
      activeNav: '',
      title: 'IIIT Hyderabad, Delhi, Bangalore & Allahabad vs BITS Pilani: Fees & Exams | DailyReasoning',
      description: 'Compare premier IIITs and BITS Pilani (Pilani, Goa, Hyderabad): admission routes (BITSAT vs JEE Main vs JoSAA), indicative annual tuition, and research/CS strengths.',
      keywords: 'IIIT Hyderabad vs BITS Pilani, IIIT Allahabad fees, IIIT Delhi vs IIIT Bangalore, BITSAT vs JEE Main colleges',
      ogType: 'article',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Benchmarks', url: 'benchmarks/index.html' }, { name: 'IIITs vs BITS', url: 'rankings/iiits-and-bits-comparison.html' }], '../'),
        faqSchema(iiitFaqs)
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:1000px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Benchmarks', href: 'benchmarks/index.html' }, { name: 'IIITs vs BITS' }], '../')}
          <span class="card-tag c-quant">CS &amp; Tech Shortlist</span>
          <h1>Top IIITs vs BITS Pilani: Admission Exams, Fees &amp; Strengths</h1>
          <p class="lead">If you want strong computer science and product-tech placements outside the top-7 IITs, these five institutes belong on your shortlist.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:1000px">
          <div class="table-wrap"><table>
            <thead><tr><th>Institute</th><th>Admission Exam</th><th>Counselling</th><th>Approx. Tuition / Yr</th><th>Standout Strength</th></tr></thead>
            <tbody>
              <tr><td><strong>BITS Pilani (Pilani, Goa, Hyd)</strong></td><td>BITSAT</td><td>Direct BITS portal</td><td>~₹5.83 L (~₹6.5–7 L total)</td><td>NIRF #11 overall, zero reservation, strong startup culture</td></tr>
              <tr><td><strong>IIIT Hyderabad</strong></td><td>JEE Main / UGEE / Olympiads</td><td>Own portal</td><td>~₹5.0 L (~₹6.3–6.5 L total)</td><td>Deep CS/AI research &amp; coding intensity</td></tr>
              <tr><td><strong>IIIT Allahabad</strong></td><td>JEE Main</td><td>JoSAA / CSAB</td><td>~₹1.3 – ₹1.6 L</td><td>Central-govt subsidy, strong IT/CP placements</td></tr>
              <tr><td><strong>IIIT Delhi (IIITD)</strong></td><td>JEE Main (JAC Delhi)</td><td>JAC Delhi</td><td>~₹3.5 – ₹5.0 L</td><td>Modern CS/AI labs, Delhi tech hub</td></tr>
              <tr><td><strong>IIIT Bangalore (IIITB)</strong></td><td>JEE Main</td><td>Own portal</td><td>~₹3.5 – ₹5.0 L</td><td>Bengaluru industry access &amp; strong iM.Tech</td></tr>
            </tbody>
          </table></div>
          <p class="muted" style="font-size:0.86rem">Tuition figures are indicative recent-batch estimates subject to annual revisions; verify current fee PDFs on bits-pilani.ac.in and each IIIT’s official admission site.</p>
          <h2>FAQs</h2>
          ${renderFaqs(iiitFaqs)}
        </div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  // ==========================================================
  // 4. INTERACTIVE 5-QUESTION TIMED MINI-QUIZ (/quiz/)
  // ==========================================================
  trackSitemap('quiz/index.html', SITE.updatedDate, 'monthly', '0.94');
  llmsOut.quiz.push(`- [4-Minute Timed Aptitude Mini-Quiz](${absUrl('quiz/index.html')}): 5 random Quant, Logic, Verbal, or Mixed MCQs with instant explanations and timer.`);
  await writePage(
    'quiz/index.html',
    layout({
      relPath: 'quiz/index.html',
      depth: 1,
      activeNav: 'tools',
      title: 'Free 4-Minute Timed Aptitude Mini-Quiz (Quant, Logic & Verbal) | DailyReasoning',
      description: 'Test your speed right now: 5 random aptitude questions in 4 minutes across Quant, Logical Reasoning, Verbal Ability, or Mixed—with instant shortcut explanations.',
      keywords: 'timed aptitude quiz online free, 5 question reasoning quiz, quick math speed test, DailyReasoning mini quiz',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Mini-Quiz', url: 'quiz/index.html' }], '../'),
        { '@context': 'https://schema.org', '@type': 'Quiz', name: 'DailyReasoning 4-Minute Aptitude Mini-Quiz', educationalUse: 'Practice' }
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:780px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Mini-Quiz' }], '../')}
          <span class="eyebrow">4-Minute Speed Check</span>
          <h1>Free Timed Aptitude Mini-Quiz</h1>
          <p class="lead">Pick a subject, start the 4-minute clock, and see your real accuracy and shortcut explanations immediately.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:780px">
          <div class="tool-panel" data-mini-quiz>
            <div id="mq-start">
              <div class="field" style="max-width:340px">
                <label for="mq-cat">Choose Category</label>
                <select id="mq-cat">
                  <option value="mixed">Mixed (Quant + Logic + Verbal)</option>
                  <option value="quant">Quantitative Aptitude</option>
                  <option value="logic">Logical Reasoning</option>
                  <option value="verbal">Verbal Ability &amp; Grammar</option>
                </select>
              </div>
              <div class="btn-row" style="margin-top:18px">
                <button id="mq-begin" type="button" class="btn btn-primary">Start 4-Minute Quiz →</button>
                <a class="btn btn-secondary" href="../questions/index.html">Browse 108 Solved MCQs</a>
              </div>
            </div>

            <div id="mq-play" style="display:none">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:12px;flex-wrap:wrap">
                <strong id="mq-prog">Question 1 of 5</strong>
                <span class="card-tag c-logic" style="margin:0;font-size:0.95rem">⏱ <span id="mq-timer">04:00</span></span>
              </div>
              <div id="mq-q" class="quiz-prompt" style="font-size:1.22rem"></div>
              <div id="mq-opts" class="quiz-options"></div>
              <div id="mq-exp" class="result-note" style="display:none;margin-top:14px"></div>
              <div style="margin-top:16px">
                <button id="mq-next" type="button" class="btn btn-primary btn-sm" style="display:none">Next Question →</button>
              </div>
            </div>

            <div id="mq-end" style="display:none">
              <h2 style="margin-top:0">Quiz Complete</h2>
              <div class="result-strip">
                <div class="result-box primary"><small>Score</small><strong id="mq-score">0 / 5</strong></div>
                <div class="result-box"><small>Accuracy</small><strong id="mq-acc">0%</strong></div>
                <div class="result-box"><small>Time Used</small><strong id="mq-time">00:00</strong></div>
              </div>
              <p id="mq-rec" class="result-note"></p>
              <div class="btn-row" style="margin-top:16px">
                <button id="mq-retry" type="button" class="btn btn-primary btn-sm">Try Another Set</button>
                <a class="btn btn-secondary btn-sm" href="${SITE.playStoreUrl}" target="_blank" rel="noopener">Get 1,200+ Puzzles Offline</a>
              </div>
            </div>
          </div>
        </div></section>
        <script src="../assets/js/quiz.js" defer></script>
        ${renderCtaBand('../')}
      `
    })
  );

  // ==========================================================
  // 5. PRINTABLE TRACKERS & CHECKLISTS (/downloads/)
  // ==========================================================
  const dlList = [
    { slug: 'error-log-printable', title: 'Printable Mock Test Error Log (A4 Sheet)', color: 'quant', desc: 'Clean 15-row mistake notebook template sorted by Concept Gap, Silly Slip, Time Trap, and Lucky Guess.' },
    { slug: '30-day-study-tracker', title: 'Printable 30-Day Study & Mock Habit Tracker', color: 'puzzles', desc: 'Check off daily deep-work blocks, offline drills, active recall, and weekly mocks on one wall sheet.' },
    { slug: 'exam-day-checklist', title: 'Printable Exam-Day & Night-Before Checklist', color: 'logic', desc: 'Documents, travel buffer, sleep cutoff, rough-sheet grid prep, and first-5-minute calm protocol.' }
  ];

  trackSitemap('downloads/index.html', SITE.updatedDate, 'monthly', '0.88');
  llmsOut.downloads.push(`- [Printable Exam Trackers & Checklists](${absUrl('downloads/index.html')}): Free A4 Error Log, 30-Day Habit Grid & Exam-Day Checklist.`);
  await writePage(
    'downloads/index.html',
    layout({
      relPath: 'downloads/index.html',
      depth: 1,
      activeNav: 'tools',
      title: 'Free Printable Exam Trackers, Error Log & Checklists (A4 PDF) | DailyReasoning',
      description: 'Print or save as PDF: blank mock-test Error Log sheet, 30-day study habit tracker grid, and exam-day readiness checklist.',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Printables', url: 'downloads/index.html' }], '../')],
      bodyHtml: `
        <section class="page-hero"><div class="container">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Printables' }], '../')}
          <span class="eyebrow">A4 Print &amp; Save PDF</span>
          <h1>Printable Study Trackers &amp; Exam Checklists</h1>
          <p class="lead">Keep your desk offline. Open any sheet below and hit <strong>Print / Save PDF</strong>—zero email signup required.</p>
        </div></section>
        <section class="section-tight"><div class="container"><div class="grid-3">
          ${dlList.map((d) => `<a class="card-link" href="./${d.slug}.html"><article class="card c-${d.color}" style="height:100%"><span class="card-tag">A4 Printable</span><h3>${esc(d.title)}</h3><p class="muted" style="margin:0">${esc(d.desc)}</p></article></a>`).join('')}
        </div></div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  // Error Log printable
  trackSitemap('downloads/error-log-printable.html', SITE.updatedDate, 'yearly', '0.8');
  await writePage(
    'downloads/error-log-printable.html',
    layout({
      relPath: 'downloads/error-log-printable.html',
      depth: 1,
      activeNav: 'tools',
      title: 'Printable Mock Test Error Log Sheet (A4 PDF) | DailyReasoning',
      description: 'Free blank printable Error Log table to track mock test Concept Gaps, Silly Slips, Time Traps, and Lucky Guesses.',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Printables', url: 'downloads/index.html' }, { name: 'Error Log Sheet', url: 'downloads/error-log-printable.html' }], '../')],
      bodyHtml: `
        <section class="page-hero"><div class="container">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Printables', href: 'downloads/index.html' }, { name: 'Error Log Sheet' }], '../')}
          <h1>Mock Test Error Log (Printable A4)</h1>
          <p class="lead">Write one concise row per wrong, skipped, or slow question. Cover the last column every Sunday to re-test yourself cold.</p>
          <button type="button" class="btn btn-primary btn-sm" data-print-page style="margin-top:12px">Print / Save PDF</button>
        </div></section>
        <section class="section-tight"><div class="container">
          <div class="table-wrap"><table>
            <thead><tr><th>#</th><th>Mock / Date</th><th>Topic</th><th>Bucket (C / S / T / L)</th><th>What Went Wrong</th><th>1-Line Fix / Rule</th><th>Re-Solved?</th></tr></thead>
            <tbody>
              ${Array.from({ length: 16 }, (_, i) => `<tr><td>${i + 1}</td><td style="height:36px">&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>☐</td></tr>`).join('\n              ')}
            </tbody>
          </table></div>
          <p class="muted" style="font-size:0.86rem">Buckets: <strong>C</strong> = Concept Gap · <strong>S</strong> = Silly Slip (unit/reading/sign) · <strong>T</strong> = Time Trap · <strong>L</strong> = Lucky Guess. Guide: <a href="../blog/mock-test-analysis-error-log-method.html">Error-Log Method</a>.</p>
        </div></section>
      `
    })
  );

  // 30-day study tracker
  trackSitemap('downloads/30-day-study-tracker.html', SITE.updatedDate, 'yearly', '0.8');
  await writePage(
    'downloads/30-day-study-tracker.html',
    layout({
      relPath: 'downloads/30-day-study-tracker.html',
      depth: 1,
      activeNav: 'tools',
      title: 'Printable 30-Day Study & Habit Tracker (A4 PDF) | DailyReasoning',
      description: 'Printable 30-day checkbox grid for tracking deep study blocks, active recall, offline aptitude drills, mock tests, and sleep.',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Printables', url: 'downloads/index.html' }, { name: '30-Day Tracker', url: 'downloads/30-day-study-tracker.html' }], '../')],
      bodyHtml: `
        <section class="page-hero"><div class="container">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Printables', href: 'downloads/index.html' }, { name: '30-Day Tracker' }], '../')}
          <h1>30-Day Study &amp; Consistency Tracker</h1>
          <p class="lead">Target exam: ____________________ &nbsp; Start date: ____________</p>
          <button type="button" class="btn btn-primary btn-sm" data-print-page style="margin-top:12px">Print / Save PDF</button>
        </div></section>
        <section class="section-tight"><div class="container">
          <div class="num-grid" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">
            ${Array.from({ length: 30 }, (_, i) => `<div class="num-tile" style="text-align:left;padding:12px"><strong>Day ${i + 1}</strong><span style="display:block;margin-top:6px;line-height:1.7">☐ Deep Block 1<br>☐ Timed Practice<br>☐ Error Review<br>☐ 7+ hr Sleep</span></div>`).join('\n            ')}
          </div>
          <p class="muted" style="font-size:0.86rem">Pair with <a href="../blog/30-day-placement-aptitude-study-plan.html">30-Day Placement Plan</a> or <a href="../tools/study-plan-generator.html">Custom Study Plan Generator</a>.</p>
        </div></section>
      `
    })
  );

  // Exam day checklist
  trackSitemap('downloads/exam-day-checklist.html', SITE.updatedDate, 'yearly', '0.8');
  await writePage(
    'downloads/exam-day-checklist.html',
    layout({
      relPath: 'downloads/exam-day-checklist.html',
      depth: 1,
      activeNav: 'tools',
      title: 'Printable Exam-Day & Night-Before Checklist (A4 PDF) | DailyReasoning',
      description: 'Never forget ID proof, admit card, travel buffer, or your first-5-minute calm protocol. Print this clean 1-page exam-day checklist.',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Printables', url: 'downloads/index.html' }, { name: 'Exam-Day Checklist', url: 'downloads/exam-day-checklist.html' }], '../')],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:860px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Printables', href: 'downloads/index.html' }, { name: 'Exam-Day Checklist' }], '../')}
          <h1>Exam-Day &amp; Night-Before Checklist</h1>
          <p class="lead">Check every box by 8:00 PM the night before so exam morning requires zero scrambling.</p>
          <button type="button" class="btn btn-primary btn-sm" data-print-page style="margin-top:12px">Print / Save PDF</button>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:860px">
          <div class="grid-2">
            <div class="card"><h3 style="margin-top:0">Documents &amp; Gear</h3><ul style="list-style:none;padding:0;line-height:1.9"><li>☐ Printed Admit Card (2 copies)</li><li>☐ Original Photo ID + photocopy</li><li>☐ Passport photos (if required)</li><li>☐ 2 transparent blue/black pens</li><li>☐ Clear water bottle (label removed)</li><li>☐ Dress-code check (watches/metal rules)</li></ul></div>
            <div class="card"><h3 style="margin-top:0">Night Before &amp; Morning</h3><ul style="list-style:none;padding:0;line-height:1.9"><li>☐ Route + 45 min travel buffer checked</li><li>☐ Skim 1-page formula sheet (max 20 min)</li><li>☐ Mute exam chat &amp; rumor groups</li><li>☐ Phone charging outside bed area</li><li>☐ Light familiar breakfast + water</li><li>☐ Skip hallway post-mortems outside gate</li></ul></div>
          </div>
          <div class="card" style="margin-top:18px"><h3 style="margin-top:0">First 5 Minutes Inside the Hall</h3><ul style="list-style:none;padding:0;line-height:1.9;margin:0"><li>☐ Test mouse, keyboard, and chair height</li><li>☐ Lightly divide rough sheet into numbered 2×3 boxes</li><li>☐ Take 3 slow rounds of 4-4-4-4 box breathing</li><li>☐ Lock 2 easy warm-up questions first (Pass 1)</li><li>☐ Enforce bailout timer on stubborn setups &amp; 3-second unit check before clicking Next</li></ul></div>
        </div></section>
      `
    })
  );

  return llmsOut;
}
