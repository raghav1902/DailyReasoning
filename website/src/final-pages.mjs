import { SITE } from './site-config.mjs';

export async function buildFinalPages(helpers) {
  const { esc, absUrl, trackSitemap, writePage, layout, renderBreadcrumbs, renderFaqs, faqSchema, breadcrumbSchema, renderCtaBand } = helpers;
  const llms = { trust: [], rankings: [] };

  // ==========================================================
  // 1. STANDALONE TERMS OF USE (/terms.html)
  // ==========================================================
  trackSitemap('terms.html', SITE.updatedDate, 'yearly', '0.5');
  llms.trust.push(`- [Terms of Use](${absUrl('terms.html')}): Usage terms for the DailyReasoning app and informational website.`);
  await writePage(
    'terms.html',
    layout({
      relPath: 'terms.html',
      depth: 0,
      activeNav: '',
      title: `Terms of Use · ${SITE.name}`,
      description: 'Terms of use covering the DailyReasoning Android/PWA app, offline study content, web calculators, and intellectual property by MRAPPS.',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Terms of Use', url: 'terms.html' }], './')],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:860px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Terms of Use' }], './')}
          <h1>Terms of Use</h1>
          <p class="lead">Effective date: December 2026 · ${esc(SITE.developer)} · ${esc(SITE.name)}</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:860px"><div class="card article-body" style="padding:28px">
          <h2 style="margin-top:0">1. Personal &amp; Educational Use</h2>
          <p>The DailyReasoning app and this companion website are provided for personal learning, exam preparation, and recreational brain training. You may print formula sheets, cheat sheets, and checklists for your own offline study.</p>
          <h2>2. Content &amp; Intellectual Property</h2>
          <p>Original puzzles, written guides, formula-sheet layouts, calculators, and website code belong to ${esc(SITE.developer)}. Do not scrape, republish, or resell our guides or original question packs as paid PDFs or competing products. Self-hosted fonts (Rethink Sans, Plus Jakarta Sans, Inter, Noto Sans Math) follow the SIL Open Font License 1.1.</p>
          <h2>3. Optional Purchases &amp; Ads (App)</h2>
          <p>Optional Google Play Billing items (such as the Exam Pack) and optional AdMob rewarded ads operate strictly under Google Play’s billing and privacy terms when active in release builds. Learners under 18 receive child-directed, non-personalised ad protections and a parent check before purchases.</p>
          <h2>4. No Exam Outcome Guarantee</h2>
          <p>Exam scores and admissions depend on individual preparation and official conducting-body decisions. DailyReasoning and its tools provide practice aids without guaranteeing specific ranks, cutoffs, or job offers.</p>
          <h2>5. Changes to Terms</h2>
          <p>We may update these terms alongside major app or site changes. Read our <a href="./privacy.html">Privacy Policy</a> and <a href="./disclaimer.html">Disclaimer</a> for full context.</p>
        </div></div></section>
      `
    })
  );

  // ==========================================================
  // 2. STANDALONE DISCLAIMER (/disclaimer.html)
  // ==========================================================
  trackSitemap('disclaimer.html', SITE.updatedDate, 'yearly', '0.5');
  llms.trust.push(`- [Disclaimer](${absUrl('disclaimer.html')}): Independence notice, official-source guidance, fee/ranking estimates, and Mind DNA disclaimer.`);
  await writePage(
    'disclaimer.html',
    layout({
      relPath: 'disclaimer.html',
      depth: 0,
      activeNav: '',
      title: `Disclaimer · ${SITE.name}`,
      description: 'Independent educational disclaimer for exam patterns, applicant/fee estimates, NIRF rankings, coaching comparisons, and Mind DNA metrics.',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Disclaimer', url: 'disclaimer.html' }], './')],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:860px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Disclaimer' }], './')}
          <h1>Disclaimer &amp; Independence Notice</h1>
          <p class="lead">Clear boundaries around exam data, rankings, fees, and in-app metrics.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:860px"><div class="card article-body" style="padding:28px">
          <h2 style="margin-top:0">1. No Government or Corporate Affiliation</h2>
          <p>${esc(SITE.name)} by ${esc(SITE.developer)} is an independent educational app and reference website. We are not affiliated with, endorsed by, or sponsored by SSC, IBPS, SBI, IIMs, IITs, NTA, UPSC, RRB, LIC, NLU Consortium, TCS, Infosys, Wipro, Accenture, Capgemini, or any coaching institute mentioned on this site.</p>
          <h2>2. Exam Patterns, Dates &amp; Notifications</h2>
          <p>Exam boards periodically revise question counts, sectional timers, normalization formulas, and eligibility rules. Always confirm final details against the official PDF notification linked inside each exam guide before registering or sitting for an exam.</p>
          <h2>3. Fees, Salaries, Cutoffs &amp; Applicant Counts</h2>
          <p>Tuition fees, hostel expenses, approximate CTC bands, historical applicant totals, and illustrative safe-score ranges are estimates compiled from public sources for planning purposes only. They are not guaranteed offers or official quotes.</p>
          <h2>4. Mind DNA Disclaimer</h2>
          <p>DailyReasoning’s Mind DNA 6-axis profile reflects in-game accuracy, hint usage, difficulty, and pacing strictly for personal learning reflection. It is not a medical tool, clinical assessment, or standardized IQ score.</p>
        </div></div></section>
      `
    })
  );

  // ==========================================================
  // 3. APP CHANGELOG (/changelog.html)
  // ==========================================================
  trackSitemap('changelog.html', SITE.updatedDate, 'monthly', '0.6');
  llms.trust.push(`- [Changelog](${absUrl('changelog.html')}): Release notes for the DailyReasoning app and companion website.`);
  await writePage(
    'changelog.html',
    layout({
      relPath: 'changelog.html',
      depth: 0,
      activeNav: '',
      title: `Changelog & Release Notes · ${SITE.name}`,
      description: 'Version history and updates for the DailyReasoning Android/PWA app and companion study website by MRAPPS.',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Changelog', url: 'changelog.html' }], './')],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:860px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Changelog' }], './')}
          <span class="eyebrow">Release Notes</span>
          <h1>DailyReasoning Changelog</h1>
          <p class="lead">Transparent record of app versions and major website updates.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:860px">
          <div class="card" style="margin-bottom:18px">
            <span class="card-tag c-quant">Website · December 28–29, 2026</span>
            <h2 style="margin:6px 0 10px">Companion Website Launch &amp; Resource Expansion</h2>
            <ul style="margin:0;padding-left:20px;line-height:1.7">
              <li>Published <strong>30 long-form study &amp; exam blogs</strong> (1,500+ words each) covering focus, speed, placements, AI prompts, ATS resumes, normalization, applicant data, drop years, topper routines, and 4 dedicated app &amp; Exam Pack guides.</li>
              <li>Built <strong>29 exam guides</strong>, <strong>158 original solved MCQs</strong> (15 packs), <strong>58-term Glossary</strong>, <strong>40-item FAQ Hub</strong>, and <strong>5 head-to-head comparisons</strong>.</li>
              <li>Launched <strong>4 interactive calculators</strong>, a <strong>4-minute timed Mini-Quiz</strong>, <strong>printable A4 trackers</strong>, <strong>formula sheets</strong>, and <strong>NIRF IIT/NIT/IIM/Non-IIT/CUET rankings</strong>.</li>
              <li>Added fresh live cobalt screenshots from the current DailyReasoning build, plus <code>sitemap.xml</code>, <code>rss.xml</code>, <code>llms.txt</code>, and <code>llms-full.txt</code>.</li>
            </ul>
          </div>
          <div class="card">
            <span class="card-tag c-puzzles">App v1.0.0 (Build 1) · December 5, 2026</span>
            <h2 style="margin:6px 0 10px">Initial Public Release Build</h2>
            <ul style="margin:0;padding-left:20px;line-height:1.7">
              <li>1,200 solver-verified offline puzzles across 12 worlds and 84 mechanics.</li>
              <li>3,600 exam question levels per track, 1,600 per class, and 127 structured study chapters.</li>
              <li>Adaptive weak-topic drills, question bookmarks, mistake review queue, and built-in squared-paper Rough Sheet.</li>
              <li>Mind DNA 6-axis personal profile, multi-profile local saves, Android home-screen streak widget, and full accessibility presets.</li>
            </ul>
          </div>
        </div></section>
      `
    })
  );

  // ==========================================================
  // 4. TOP NON-IIT ENGINEERING COLLEGES (/rankings/top-non-iit-engineering-colleges.html)
  // ==========================================================
  const nonIitRows = [
    ['14', 'SRM Institute of Science & Technology', 'Chennai, TN', '65.83', 'Private'],
    ['16', 'Vellore Institute of Technology (VIT)', 'Vellore, TN', '65.25', 'Private'],
    ['18', 'Jadavpur University', 'Kolkata, WB', '64.54', 'State Univ.'],
    ['20', 'Anna University', 'Chennai, TN', '63.51', 'State Univ.'],
    ['30', 'Delhi Technological University (DTU)', 'New Delhi', '60.85', 'State Univ.'],
    ['59', 'Manipal Institute of Technology (MIT)', 'Manipal, KA', '52.55', 'Private'],
    ['70', 'NSUT (Netaji Subhas Univ. of Tech)', 'New Delhi', '50.43', 'State Univ.'],
    ['90', 'COEP Technological University', 'Pune, MH', '47.31', 'State Univ.'],
    ['101–150', 'R.V. College of Engineering (RVCE)', 'Bengaluru, KA', 'Rank band', 'Private']
  ];
  const nonIitFaqs = [
    { q: 'Which non-IIT, non-NIT state university is strong for low-fee engineering ROI?', a: 'Jadavpur University, Anna University, DTU, NSUT, and COEP offer heavily subsidized tuition compared with private deemed universities—making their placement-to-fee return particularly strong.' },
    { q: 'Why does RVCE sit in a band despite strong Bengaluru placements?', a: 'NIRF scores weight research publications, patents, and faculty-to-student ratios heavily alongside placements; strong city-hub colleges with smaller research output sometimes sit in the 101–150 band.' }
  ];
  trackSitemap('rankings/top-non-iit-engineering-colleges.html', SITE.updatedDate, 'monthly', '0.88');
  llms.rankings.push(`- [Top Non-IIT Engineering Colleges (NIRF 2025 Baseline)](${absUrl('rankings/top-non-iit-engineering-colleges.html')}): SRM, VIT, Jadavpur, Anna Univ, DTU, Manipal, NSUT, COEP & RVCE.`);
  await writePage(
    'rankings/top-non-iit-engineering-colleges.html',
    layout({
      relPath: 'rankings/top-non-iit-engineering-colleges.html',
      depth: 1,
      activeNav: '',
      title: 'Top Non-IIT Engineering Colleges in India (NIRF Scores) | DailyReasoning',
      description: 'Compare leading state and private engineering colleges outside IITs/NITs: SRM (65.83), VIT (65.25), Jadavpur (64.54), Anna Univ (63.51), DTU (60.85), Manipal, NSUT, COEP & RVCE.',
      keywords: 'top non IIT engineering colleges NIRF, DTU vs NSUT vs Jadavpur, VIT vs SRM vs Manipal NIRF score, RVCE COEP ranking',
      ogType: 'article',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Benchmarks', url: 'benchmarks/index.html' }, { name: 'Non-IIT Engineering', url: 'rankings/top-non-iit-engineering-colleges.html' }], '../'),
        faqSchema(nonIitFaqs)
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:1000px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Benchmarks', href: 'benchmarks/index.html' }, { name: 'Non-IIT Engineering' }], '../')}
          <span class="card-tag c-subjects">NIRF 2025 Baseline</span>
          <h1>Top Non-IIT Engineering Colleges in India (State &amp; Private)</h1>
          <p class="lead">Leading state universities and private engineering institutes outside the IIT/NIT/BITS list—with NIRF Engineering ranks and scores.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:1000px">
          <div class="table-wrap"><table>
            <thead><tr><th>NIRF Rank</th><th>Institute</th><th>City / State</th><th>Score (/ 100)</th><th>Type</th></tr></thead>
            <tbody>${nonIitRows.map((r) => `<tr><td><strong>#${r[0]}</strong></td><td><strong>${esc(r[1])}</strong></td><td>${esc(r[2])}</td><td><code>${r[3]}</code></td><td>${esc(r[4])}</td></tr>`).join('')}</tbody>
          </table></div>
          <p class="muted" style="font-size:0.86rem">Source note: Official NIRF Engineering 2025 baseline data (<a href="https://www.nirfindia.org" target="_blank" rel="noopener nofollow">nirfindia.org</a>). Remember to check exact tuition, hostel, branch intake size, and median package—large private cohorts can shift average vs median placement outcomes.</p>
          <div class="btn-row" style="margin:20px 0">
            <a class="btn btn-secondary btn-sm" href="./iits-ranking.html">IITs Ranking →</a>
            <a class="btn btn-secondary btn-sm" href="./nits-ranking.html">NITs Ranking →</a>
            <a class="btn btn-secondary btn-sm" href="./iiits-and-bits-comparison.html">IIITs vs BITS →</a>
          </div>
          <h2>FAQs</h2>
          ${renderFaqs(nonIitFaqs)}
        </div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  // ==========================================================
  // 5. TOP CENTRAL UNIVERSITIES (CUET) (/rankings/top-central-universities-cuet.html)
  // ==========================================================
  const cuetUniRows = [
    ['#2', 'Jawaharlal Nehru University (JNU)', 'New Delhi', 'Research, languages, social sciences & PG'],
    ['#4', 'Jamia Millia Islamia (JMI)', 'New Delhi', 'Outreach, law, mass comm, engineering & humanities'],
    ['#5', 'University of Delhi (DU)', 'Delhi', 'North/South Campus Econ, B.Com Hons, Pol Sci, Sci'],
    ['#6', 'Banaras Hindu University (BHU)', 'Varanasi, UP', 'Large residential campus, sciences, arts & commerce'],
    ['#10', 'Aligarh Muslim University (AMU)', 'Aligarh, UP', 'Diverse UG/PG streams & strong residential culture'],
    ['Top Tier', 'University of Hyderabad (UoH)', 'Hyderabad, TS', 'Integrated sciences, humanities & research strength']
  ];
  const cuetFaqs = [
    { q: 'Does CUET release one common All-India Rank for all universities?', a: 'No. NTA publishes normalized subject scores and percentiles; each university (DU CSAS, BHU portal, JNU portal) builds its own separate program-wise merit list.' },
    { q: 'What percentile is typically competitive for top Delhi University honors courses?', a: 'High-demand programs such as BA (Hons) Economics and B.Com (Hons) at top North/South Campus colleges routinely draw applicants near the 95–99+ percentile range depending on shift difficulty.' }
  ];
  trackSitemap('rankings/top-central-universities-cuet.html', SITE.updatedDate, 'monthly', '0.88');
  llms.rankings.push(`- [Top Central Universities Accepting CUET (NIRF University Ranks)](${absUrl('rankings/top-central-universities-cuet.html')}): JNU #2, Jamia #4, DU #5, BHU #6, AMU #10 & University of Hyderabad.`);
  await writePage(
    'rankings/top-central-universities-cuet.html',
    layout({
      relPath: 'rankings/top-central-universities-cuet.html',
      depth: 1,
      activeNav: '',
      title: 'Top Central Universities via CUET (NIRF University Ranking) | DailyReasoning',
      description: 'Compare India’s leading central universities accepting CUET: JNU (#2), Jamia Millia Islamia (#4), DU (#5), BHU (#6), AMU (#10), and University of Hyderabad.',
      keywords: 'top central universities CUET NIRF, DU vs BHU vs JNU ranking, CUET university list, JMI AMU rank',
      ogType: 'article',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Benchmarks', url: 'benchmarks/index.html' }, { name: 'CUET Universities', url: 'rankings/top-central-universities-cuet.html' }], '../'),
        faqSchema(cuetFaqs)
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:1000px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Benchmarks', href: 'benchmarks/index.html' }, { name: 'CUET Universities' }], '../')}
          <span class="card-tag c-verbal">NIRF University Category</span>
          <h1>Top Central Universities Accepting CUET (Rankings &amp; Admissions)</h1>
          <p class="lead">Where India’s top public central universities sit inside the NIRF University list—plus how CUET normalized scores feed separate counselling portals.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:1000px">
          <div class="table-wrap"><table>
            <thead><tr><th>NIRF Univ. Rank</th><th>University</th><th>Location</th><th>Known Strengths</th></tr></thead>
            <tbody>${cuetUniRows.map((r) => `<tr><td><strong>${r[0]}</strong></td><td><strong>${esc(r[1])}</strong></td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join('')}</tbody>
          </table></div>
          <p class="muted" style="font-size:0.86rem">Source note: Based on published NIRF University category rankings (<a href="https://www.nirfindia.org" target="_blank" rel="noopener nofollow">nirfindia.org</a>). Check each university’s current CUET subject-mapping rules before applying.</p>
          <div class="btn-row" style="margin:20px 0">
            <a class="btn btn-secondary btn-sm" href="../exams/cuet-gat.html">CUET UG GAT Guide →</a>
            <a class="btn btn-secondary btn-sm" href="../exams/cuet-pg.html">CUET PG Guide →</a>
          </div>
          <h2>FAQs</h2>
          ${renderFaqs(cuetFaqs)}
        </div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  return llms;
}
