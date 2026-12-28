import { SITE } from './site-config.mjs';
import { GLOSSARY_TERMS } from './glossary-data.mjs';
import { MASTER_FAQS } from './faq-data.mjs';
import { QUESTION_PACKS as BASE_PACKS } from './questions-data.mjs';
import { QUESTION_PACKS_MORE } from './questions-more.mjs';
import { QUESTION_PACKS_FINAL } from './questions-final.mjs';
const QUESTION_PACKS = [...BASE_PACKS, ...QUESTION_PACKS_MORE, ...QUESTION_PACKS_FINAL];
import { COMPARISONS } from './compare-data.mjs';
import { PERSONA_PAGES, TRUST_PAGES } from './personas-data.mjs';

export async function buildAllExtras(helpers, allExams) {
  const { esc, absUrl, trackSitemap, writePage, layout, renderBreadcrumbs, renderFaqs, faqSchema, breadcrumbSchema, renderCtaBand } = helpers;
  const llmsGroups = { tools: [], hubs: [], compare: [], cheatSheets: [], trust: [] };

  // ==========================================================
  // TIER 1: INTERACTIVE TOOLS (/tools/)
  // ==========================================================
  const toolsList = [
    { slug: 'negative-marking-calculator', title: 'Negative Marking & Guessing EV Calculator', color: 'quant', tag: 'Calculator', desc: 'Compute net score, accuracy %, marks lost to penalty, break-even threshold, and 50/50 guessing EV for 14 Indian exams.' },
    { slug: 'percentage-fraction-converter', title: 'Percentage ↔ Fraction Converter & Speed Quiz', color: 'logic', tag: 'Converter + Quiz', desc: 'Convert any fraction or percentage into decimals and pie-chart degrees—then drill speed recognition live.' },
    { slug: 'exam-time-budget-calculator', title: 'Exam Time Budget & Pass-Split Calculator', color: 'visual', tag: 'Pacing Tool', desc: 'Get exact seconds per question, recommended bailout limit, and a 3-pass (Easy / Medium / Hard) time split.' },
    { slug: 'study-plan-generator', title: 'Custom Printable Study Plan Generator', color: 'puzzles', tag: 'Planner', desc: 'Choose your exam, days left, and daily hours to print a phased roadmap linked straight to formula sheets and guides.' },
    { slug: '../quiz/index', title: '4-Minute Timed Aptitude Mini-Quiz', color: 'verbal', tag: 'Timed Quiz', desc: 'Test 5 random Quant, Logic, Verbal, or Mixed MCQs against a 04:00 countdown with instant shortcut explanations.' },
    { slug: '../downloads/index', title: 'Printable A4 Trackers & Checklists', color: 'subjects', tag: 'Printables', desc: 'Print blank Error Logs, a 30-day habit checkbox grid, and an exam-day checklist—no email signup needed.' }
  ];

  trackSitemap('tools/index.html', SITE.updatedDate, 'monthly', '0.95');
  llmsGroups.tools.push(`- [Free Exam Tools Hub](${absUrl('tools/index.html')}): 4 interactive calculators and planners for competitive exams.`);
  await writePage(
    'tools/index.html',
    layout({
      relPath: 'tools/index.html',
      depth: 1,
      activeNav: 'tools',
      title: 'Free Aptitude & Exam Prep Tools (Calculators & Planners) | DailyReasoning',
      description: 'Free browser-based tools for SSC CGL, IBPS PO, CAT, TCS NQT, GATE & CSAT: Negative Marking Calculator, Fraction-% Speed Quiz, Time Budget Planner & Study Plan Generator.',
      keywords: 'negative marking calculator, exam time calculator, percentage fraction converter quiz, study plan generator India',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Tools', url: 'tools/index.html' }], '../')],
      bodyHtml: `
        <section class="page-hero"><div class="container">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Tools' }], '../')}
          <span class="eyebrow">Free Interactive Tools</span>
          <h1>Calculators &amp; Planners Built for Exam Day</h1>
          <p class="lead">Four fast, zero-login browser tools to check negative-marking odds, drill fraction speeds, split section timers, and print a realistic study schedule.</p>
        </div></section>
        <section class="section-tight"><div class="container"><div class="grid-3">
          ${toolsList
            .map(
              (t) => `<a class="card-link" href="./${t.slug}.html"><article class="card c-${t.color}" style="height:100%">
                <span class="card-tag">${t.tag}</span>
                <h3>${esc(t.title)}</h3>
                <p class="muted" style="margin:0">${esc(t.desc)}</p>
              </article></a>`
            )
            .join('\n          ')}
        </div></div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  // Tool 1: Negative Marking Calculator
  trackSitemap('tools/negative-marking-calculator.html', SITE.updatedDate, 'monthly', '0.95');
  llmsGroups.tools.push(`- [Negative Marking Calculator](${absUrl('tools/negative-marking-calculator.html')}): Score, accuracy, break-even %, and guessing EV across 14 exam presets.`);
  await writePage(
    'tools/negative-marking-calculator.html',
    layout({
      relPath: 'tools/negative-marking-calculator.html',
      depth: 1,
      activeNav: 'tools',
      title: 'Negative Marking Calculator (SSC, IBPS, CAT, RRB, GATE, CSAT) | DailyReasoning',
      description: 'Free interactive negative-marking & guessing EV calculator for SSC CGL (+2/−0.50), IBPS/SBI PO (−0.25), CAT (+3/−1), RRB NTPC (−⅓), GATE (1M/2M), UPSC CSAT, and CUET.',
      keywords: 'negative marking calculator, SSC CGL score calculator, IBPS PO negative marking, CAT score calculator, UPSC CSAT calculator, guessing expected value',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Tools', url: 'tools/index.html' }, { name: 'Negative Marking Calculator', url: 'tools/negative-marking-calculator.html' }], '../'),
        { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Negative Marking & Guessing EV Calculator', applicationCategory: 'EducationalApplication', operatingSystem: 'Any browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } },
        faqSchema([
          { q: 'How is net score calculated with negative marking?', a: 'Net Score = (Correct × Positive Marks) − (Wrong × Negative Penalty). Skipped answers add zero.' },
          { q: 'What is break-even accuracy?', a: 'Break-even accuracy equals Negative Penalty ÷ (Positive + Negative). Above that rate, attempts gain marks on average.' }
        ])
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:960px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Tools', href: 'tools/index.html' }, { name: 'Negative Marking Calculator' }], '../')}
          <span class="eyebrow">Interactive Tool</span>
          <h1>Negative Marking &amp; Break-Even Calculator</h1>
          <p class="lead">Pick an exam preset or enter custom marks to see your net score, accuracy, penalty drag, and whether guessing pays off.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:960px">
          <div class="tool-panel" data-nm-calc>
            <div class="tool-grid">
              <div class="field field-wide">
                <label for="nm-preset">Exam Preset</label>
                <select id="nm-preset">
                  <option value="ssc-cgl">SSC CGL Tier 1 (+2 / −0.50)</option>
                  <option value="ibps-po">IBPS PO Prelims (+1 / −0.25, 5 opts)</option>
                  <option value="sbi-po">SBI PO Prelims (+1 / −0.25, 5 opts)</option>
                  <option value="cat-mcq">CAT MCQ (+3 / −1, 0 for TITA)</option>
                  <option value="rrb-ntpc">RRB NTPC / Group D (+1 / −⅓)</option>
                  <option value="gate-1m">GATE 1-Mark MCQ (+1 / −⅓)</option>
                  <option value="gate-2m">GATE 2-Mark MCQ (+2 / −⅔)</option>
                  <option value="upsc-csat">UPSC CSAT (+2.5 / −0.833)</option>
                  <option value="cuet-gat">CUET UG GAT (+5 / −1)</option>
                  <option value="ssc-chsl">SSC CHSL Tier 1 (+2 / −0.50)</option>
                  <option value="afcat">AFCAT (+3 / −1)</option>
                  <option value="nda-math">NDA Paper I Math (+2.5 / −0.833)</option>
                  <option value="xat">XAT Part 1 (+1 / −0.25, 5 opts)</option>
                  <option value="tcs-nqt">TCS NQT (+1 / 0 penalty)</option>
                  <option value="custom">Custom Marking Scheme</option>
                </select>
              </div>
              <div class="field"><label for="nm-total">Total Questions</label><input id="nm-total" type="number" min="1" value="100"></div>
              <div class="field"><label for="nm-correct">Correct Answers</label><input id="nm-correct" type="number" min="0" value="68"></div>
              <div class="field"><label for="nm-wrong">Wrong Answers</label><input id="nm-wrong" type="number" min="0" value="12"></div>
              <div class="field"><label for="nm-pos">Marks per Right (+)</label><input id="nm-pos" type="number" step="0.01" min="0.1" value="2"></div>
              <div class="field"><label for="nm-neg">Penalty per Wrong (−)</label><input id="nm-neg" type="number" step="0.001" min="0" value="0.5"></div>
              <div class="field"><label for="nm-options">Choices per MCQ</label><input id="nm-options" type="number" min="2" max="6" value="4"></div>
            </div>
            <p class="muted" id="nm-preset-note" style="font-size:0.89rem;margin:4px 0 0"></p>
            <div class="result-strip">
              <div class="result-box primary"><small>Net Score</small><strong id="nm-net">—</strong></div>
              <div class="result-box"><small>Accuracy</small><strong id="nm-acc">—</strong></div>
              <div class="result-box"><small>Penalty Lost</small><strong id="nm-lost">—</strong></div>
              <div class="result-box"><small>Skipped</small><strong id="nm-skip">—</strong></div>
              <div class="result-box"><small>Break-Even Rate</small><strong id="nm-breakeven">—</strong></div>
              <div class="result-box"><small>Blind Guess EV</small><strong id="nm-ev-blind">—</strong></div>
              <div class="result-box"><small>50/50 Guess EV</small><strong id="nm-ev-5050">—</strong></div>
            </div>
            <div id="nm-verdict" class="result-note"></div>
          </div>
          <div class="card">
            <h2 style="margin-top:0">How to Use These Numbers Before Exam Day</h2>
            <p>Look at your last three mock tests and notice how often a 50/50 guess beats leaving blanks. On a <strong>+1 / −0.25</strong> exam, cutting options down to two gives an expected value of <strong>+0.375 marks per guess</strong>. Blindly picking 1 out of 4 on a <strong>−⅓</strong> paper gives exactly <strong>0.00</strong>—pure risk with no average payoff.</p>
            <p>Full formula details live on our <a href="../methodology.html">Methodology page</a> and <a href="../benchmarks/index.html">Exam Benchmarks Hub</a>.</p>
          </div>
        </div></section>
        <script src="../assets/js/tools.js" defer></script>
        ${renderCtaBand('../')}
      `
    })
  );

  // Tool 2: Percentage <-> Fraction Converter & Quiz
  trackSitemap('tools/percentage-fraction-converter.html', SITE.updatedDate, 'monthly', '0.9');
  llmsGroups.tools.push(`- [Percentage ↔ Fraction Converter & Quiz](${absUrl('tools/percentage-fraction-converter.html')}): Instant conversion with pie-chart degrees and live speed quiz.`);
  await writePage(
    'tools/percentage-fraction-converter.html',
    layout({
      relPath: 'tools/percentage-fraction-converter.html',
      depth: 1,
      activeNav: 'tools',
      title: 'Percentage to Fraction Converter & Speed Quiz (With Pie Degrees) | DailyReasoning',
      description: 'Convert fractions to percentages, decimals, and pie-chart degrees instantly. Practice 20 high-frequency exam pairs with a live speed quiz.',
      keywords: 'percentage to fraction converter, fraction to percentage table quiz, pie chart degree calculator, speed math tool',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Tools', url: 'tools/index.html' }, { name: 'Percentage ↔ Fraction Tool', url: 'tools/percentage-fraction-converter.html' }], '../'),
        { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Percentage to Fraction Converter & Speed Quiz', applicationCategory: 'EducationalApplication', operatingSystem: 'Any browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:940px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Tools', href: 'tools/index.html' }, { name: 'Percentage ↔ Fraction Tool' }], '../')}
          <span class="eyebrow">Converter + Live Quiz</span>
          <h1>Percentage ↔ Fraction Converter &amp; Speed Quiz</h1>
          <p class="lead">Check any ratio as a percent, decimal, or pie-chart sector angle—then drill exam-common pairs until recall feels automatic.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:940px">
          <div class="tool-panel" data-pf-tool>
            <div class="tool-grid">
              <div class="field"><label for="pf-num">Numerator</label><input id="pf-num" type="number" value="3"></div>
              <div class="field"><label for="pf-den">Denominator</label><input id="pf-den" type="number" value="8"></div>
              <div class="field"><label for="pf-pct">Or Type Percentage (%)</label><input id="pf-pct" type="number" step="0.01" value="37.5"></div>
            </div>
            <div class="result-strip">
              <div class="result-box primary"><small>Percentage</small><strong id="pf-out-pct">37.5%</strong></div>
              <div class="result-box"><small>Fraction</small><strong id="pf-out-frac">3 / 8</strong></div>
              <div class="result-box"><small>Decimal</small><strong id="pf-dec">0.375</strong></div>
              <div class="result-box"><small>Pie Sector Angle</small><strong id="pf-pie">135.0°</strong></div>
            </div>
            <div class="quiz-box">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                <span class="card-tag c-logic" style="margin:0">Live Speed Drill</span>
                <strong id="pq-score">Score: 0 / 0</strong>
              </div>
              <div id="pq-prompt" class="quiz-prompt">Loading question…</div>
              <div id="pq-opts" class="quiz-options"></div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:12px;flex-wrap:wrap">
                <span id="pq-feedback" style="font-weight:700;font-size:0.93rem"></span>
                <button id="pq-next" type="button" class="btn btn-primary btn-sm">Next Question →</button>
              </div>
            </div>
          </div>
          <div class="btn-row"><button type="button" class="btn btn-secondary btn-sm" data-print-page>Print Page</button><a class="btn btn-secondary btn-sm" href="../cheat-sheets/squares-cubes-tables.html">Open Squares &amp; Cubes Sheet</a></div>
        </div></section>
        <script src="../assets/js/tools.js" defer></script>
        ${renderCtaBand('../')}
      `
    })
  );

  // Tool 3: Exam Time Budget Calculator
  trackSitemap('tools/exam-time-budget-calculator.html', SITE.updatedDate, 'monthly', '0.9');
  llmsGroups.tools.push(`- [Exam Time Budget Calculator](${absUrl('tools/exam-time-budget-calculator.html')}): Exact seconds per question, bailout threshold, and 3-pass split.`);
  await writePage(
    'tools/exam-time-budget-calculator.html',
    layout({
      relPath: 'tools/exam-time-budget-calculator.html',
      depth: 1,
      activeNav: 'tools',
      title: 'Exam Time Budget Calculator (Sec/Q & 3-Pass Split) | DailyReasoning',
      description: 'Enter exam questions, minutes, and target attempts to get exact seconds per question, bailout trigger, and Pass 1 / Pass 2 / Pass 3 splits.',
      keywords: 'exam time management calculator, seconds per question calculator, 3 pass exam strategy, competitive exam pacing tool',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Tools', url: 'tools/index.html' }, { name: 'Time Budget Calculator', url: 'tools/exam-time-budget-calculator.html' }], '../'),
        { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Exam Time Budget & 3-Pass Split Calculator', applicationCategory: 'EducationalApplication', operatingSystem: 'Any browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:940px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Tools', href: 'tools/index.html' }, { name: 'Time Budget Calculator' }], '../')}
          <span class="eyebrow">Pacing Planner</span>
          <h1>Exam Time Budget &amp; 3-Pass Split Calculator</h1>
          <p class="lead">Stop rushing blind. See how many seconds each target question actually earns and when to bail out on stuck items.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:940px">
          <div class="tool-panel" data-tb-calc>
            <div class="tool-grid">
              <div class="field field-wide">
                <label for="tb-preset">Exam Preset</label>
                <select id="tb-preset">
                  <option value="ssc-cgl">SSC CGL Tier 1 (25 Q / 15 min per section)</option>
                  <option value="ibps-po">IBPS PO Prelims (35 Q / 20 min)</option>
                  <option value="cat">CAT Section (22 Q / 40 min)</option>
                  <option value="tcs-nqt">TCS NQT Foundation (20 Q / 25 min)</option>
                  <option value="rrb-ntpc">RRB NTPC Math + Reasoning (60 Q / 70 min)</option>
                  <option value="cuet-gat">CUET UG GAT (50 Q / 60 min)</option>
                  <option value="upsc-csat">UPSC CSAT Paper II (80 Q / 120 min)</option>
                </select>
              </div>
              <div class="field"><label for="tb-q">Total Questions</label><input id="tb-q" type="number" min="1" value="25"></div>
              <div class="field"><label for="tb-m">Section Minutes</label><input id="tb-m" type="number" min="1" value="15"></div>
              <div class="field"><label for="tb-target">Target Clean Attempts</label><input id="tb-target" type="number" min="1" value="22"></div>
            </div>
            <div class="result-strip">
              <div class="result-box"><small>Pace (All Q)</small><strong id="tb-sec-all">—</strong></div>
              <div class="result-box primary"><small>Pace (Target Q)</small><strong id="tb-sec-target">—</strong></div>
              <div class="result-box"><small>Bailout Trigger</small><strong id="tb-bail">—</strong></div>
              <div class="result-box"><small>Pass 1 · Easy</small><strong id="tb-p1">—</strong></div>
              <div class="result-box"><small>Pass 2 · Medium</small><strong id="tb-p2">—</strong></div>
              <div class="result-box"><small>Pass 3 · Hard</small><strong id="tb-p3">—</strong></div>
            </div>
            <p id="tb-note" class="result-note"></p>
          </div>
          <p class="muted">Want the full exam-hall tactics? Read <a href="../blog/how-to-save-time-in-competitive-exams.html">How to Save Time in Competitive Exams</a> or compare all ${allExams.length} exams on our <a href="../benchmarks/index.html">Benchmarks page</a>.</p>
        </div></section>
        <script src="../assets/js/tools.js" defer></script>
        ${renderCtaBand('../')}
      `
    })
  );

  // Tool 4: Study Plan Generator
  trackSitemap('tools/study-plan-generator.html', SITE.updatedDate, 'monthly', '0.9');
  llmsGroups.tools.push(`- [Study Plan Generator](${absUrl('tools/study-plan-generator.html')}): Generates a printable phased study roadmap for SSC, IBPS, CAT, TCS NQT, or GATE GA.`);
  await writePage(
    'tools/study-plan-generator.html',
    layout({
      relPath: 'tools/study-plan-generator.html',
      depth: 1,
      activeNav: 'tools',
      title: 'Free Study Plan Generator (SSC, IBPS, CAT, TCS NQT, GATE) | DailyReasoning',
      description: 'Pick your target exam, days remaining, and daily study hours to generate a printable phased roadmap linked to formula sheets and strategy guides.',
      keywords: 'study plan generator competitive exams, custom timetable maker SSC IBPS CAT, printable exam roadmap',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Tools', url: 'tools/index.html' }, { name: 'Study Plan Generator', url: 'tools/study-plan-generator.html' }], '../'),
        { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Custom Study Plan Generator', applicationCategory: 'EducationalApplication', operatingSystem: 'Any browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:940px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Tools', href: 'tools/index.html' }, { name: 'Study Plan Generator' }], '../')}
          <span class="eyebrow">Printable Planner</span>
          <h1>Custom Study Plan Generator</h1>
          <p class="lead">Enter how many days and focused hours you realistically have. Get a 4-phase schedule linked straight to the right formula sheets and guides.</p>
        </div></section>
        <section class="section-tight"><div class="container" style="max-width:940px">
          <div class="tool-panel" data-sp-gen>
            <div class="tool-grid">
              <div class="field">
                <label for="sp-exam">Target Exam</label>
                <select id="sp-exam">
                  <option value="ssc-cgl">SSC CGL</option>
                  <option value="ibps-po">IBPS PO / Clerk</option>
                  <option value="cat">CAT (MBA)</option>
                  <option value="tcs-nqt">TCS NQT / Placements</option>
                  <option value="gate-ga">GATE General Aptitude</option>
                </select>
              </div>
              <div class="field"><label for="sp-days">Days Left</label><input id="sp-days" type="number" min="7" max="365" value="45"></div>
              <div class="field"><label for="sp-hours">Focused Hours / Day</label><input id="sp-hours" type="number" min="1" max="12" step="0.5" value="3"></div>
            </div>
            <div class="btn-row">
              <button id="sp-generate" type="button" class="btn btn-primary btn-sm">Build My Plan</button>
              <button type="button" class="btn btn-secondary btn-sm" data-print-page>Print / Save PDF</button>
            </div>
            <div id="sp-output" style="margin-top:18px"></div>
          </div>
        </div></section>
        <script src="../assets/js/tools.js" defer></script>
        ${renderCtaBand('../')}
      `
    })
  );

  // ==========================================================
  // TIER 2A: GLOSSARY (/glossary/) with DefinedTermSet Schema
  // ==========================================================
  const letters = Array.from(new Set(GLOSSARY_TERMS.map((t) => t.term[0].toUpperCase()))).sort();
  trackSitemap('glossary/index.html', SITE.updatedDate, 'monthly', '0.92');
  llmsGroups.hubs.push(`- [Aptitude & Exam Glossary (${GLOSSARY_TERMS.length} Terms)](${absUrl('glossary/index.html')}): Clear definitions for Quant, Logic, Exam Rules, Placements & Study Science.`);
  await writePage(
    'glossary/index.html',
    layout({
      relPath: 'glossary/index.html',
      depth: 1,
      activeNav: '',
      title: `Aptitude & Competitive Exam Glossary (${GLOSSARY_TERMS.length} Terms) | DailyReasoning`,
      description: `Concise definitions of ${GLOSSARY_TERMS.length} essential exam terms: Alligation, Mean Proportional, Vieta's Rule, Equipercentile Normalization, TITA, ATS Parser, STAR Method, Leitner System & more.`,
      keywords: 'aptitude glossary, competitive exam terms defined, alligation meaning, equipercentile normalization definition, TITA meaning CAT, STAR method definition',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Glossary', url: 'glossary/index.html' }], '../'),
        {
          '@context': 'https://schema.org',
          '@type': 'DefinedTermSet',
          name: 'DailyReasoning Aptitude & Exam Terms Glossary',
          url: absUrl('glossary/index.html'),
          hasDefinedTerm: GLOSSARY_TERMS.map((t) => ({
            '@type': 'DefinedTerm',
            name: t.term,
            description: t.def
          }))
        }
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Glossary' }], '../')}
          <span class="eyebrow">${GLOSSARY_TERMS.length} Defined Terms</span>
          <h1>Aptitude, Logic &amp; Competitive Exam Glossary</h1>
          <p class="lead">Short, plain-English definitions of the math identities, exam-rule terms, placement concepts, and study methods that show up most often in Indian tests.</p>
        </div></section>
        <section class="section-tight" data-filter-root><div class="container">
          <div class="letter-bar" aria-label="Jump by letter">
            ${letters.map((l) => `<a href="#letter-${l}">${l}</a>`).join('')}
          </div>
          <div class="filter-bar">
            <div class="chip-row">
              <button type="button" class="chip active" data-filter-chip="all">All (${GLOSSARY_TERMS.length})</button>
              <button type="button" class="chip" data-filter-chip="quant">Quant</button>
              <button type="button" class="chip" data-filter-chip="logic">Logic &amp; Verbal</button>
              <button type="button" class="chip" data-filter-chip="exams">Exam Rules</button>
              <button type="button" class="chip" data-filter-chip="placements">Placements</button>
              <button type="button" class="chip" data-filter-chip="study">Study Science</button>
            </div>
            <input class="search-input" type="search" placeholder="Search term (e.g. TITA, Vieta, ATS)…" aria-label="Search glossary" data-filter-search>
          </div>
          <p class="muted" style="font-size:0.88rem;margin:-10px 0 18px" data-filter-count></p>
          <div class="grid-2">
            ${(() => {
              const seen = new Set();
              return [...GLOSSARY_TERMS]
                .sort((a, b) => a.term.localeCompare(b.term))
                .map((t) => {
                  const L = t.term[0].toUpperCase();
                  const anchor = !seen.has(L) ? ` id="letter-${L}"` : '';
                  seen.add(L);
                  return `<article class="glossary-card"${anchor} data-filter-item data-cat="${t.cat}" data-search="${esc(t.term + ' ' + t.def + ' ' + t.cat)}">
                    <span class="card-tag" style="margin-bottom:8px">${esc(t.cat)}</span>
                    <h3>${esc(t.term)}</h3>
                    <p>${esc(t.def)}</p>
                  </article>`;
                })
                .join('\n            ');
            })()}
          </div>
          <div class="empty-state" data-empty-state>No glossary term matched your search.</div>
        </div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  // ==========================================================
  // TIER 2B: MASTER FAQ HUB (/faq/)
  // ==========================================================
  const faqCats = ['All', ...Array.from(new Set(MASTER_FAQS.map((f) => f.cat)))];
  trackSitemap('faq/index.html', SITE.updatedDate, 'monthly', '0.9');
  llmsGroups.hubs.push(`- [Master Exam & App FAQ (${MASTER_FAQS.length} Answers)](${absUrl('faq/index.html')}): Direct answers across Exam Rules, Prep Strategy, Placements & DailyReasoning.`);
  await writePage(
    'faq/index.html',
    layout({
      relPath: 'faq/index.html',
      depth: 1,
      activeNav: '',
      title: `Master Exam, Aptitude & DailyReasoning FAQ (${MASTER_FAQS.length} Answers) | DailyReasoning`,
      description: `Quick, direct answers to ${MASTER_FAQS.length} frequent questions about SSC CGL, IBPS, SBI, CAT, GATE, CSAT, negative marking, placements, ATS resumes, and the DailyReasoning app.`,
      keywords: 'competitive exam FAQ India, aptitude exam questions answers, campus placement FAQ, DailyReasoning app FAQ',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'FAQ', url: 'faq/index.html' }], '../'),
        faqSchema(MASTER_FAQS)
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container" style="max-width:940px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'FAQ' }], '../')}
          <span class="eyebrow">${MASTER_FAQS.length} Direct Answers</span>
          <h1>Exam Rules, Placements &amp; App FAQ Hub</h1>
          <p class="lead">Straight answers without scrolling through filler paragraphs. Filter by topic or search any keyword.</p>
        </div></section>
        <section class="section-tight" data-filter-root><div class="container" style="max-width:940px">
          <div class="filter-bar">
            <div class="chip-row">
              ${faqCats
                .map((c, i) => `<button type="button" class="chip${i === 0 ? ' active' : ''}" data-filter-chip="${c === 'All' ? 'all' : c.toLowerCase().replace(/\s+/g, '-')}">${esc(c)}</button>`)
                .join('\n              ')}
            </div>
            <input class="search-input" type="search" placeholder="Search FAQ (e.g. TITA, typing, offline)…" aria-label="Search FAQs" data-filter-search>
          </div>
          <p class="muted" style="font-size:0.88rem;margin:-10px 0 18px" data-filter-count></p>
          <div class="faq-list">
            ${MASTER_FAQS.map(
              (f) => `<details class="faq-item" data-filter-item data-cat="${f.cat.toLowerCase().replace(/\s+/g, '-')}" data-search="${esc(f.q + ' ' + f.a + ' ' + f.cat)}">
                <summary><span><span class="card-tag" style="margin:0 8px 0 0;vertical-align:middle">${esc(f.cat)}</span>${esc(f.q)}</span></summary>
                <div class="faq-answer">${esc(f.a)}</div>
              </details>`
            ).join('\n            ')}
          </div>
          <div class="empty-state" data-empty-state>No FAQ matched your search.</div>
        </div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  // ==========================================================
  // TIER 2C: WORKED EXAMPLES / SOLVED MCQs (/questions/)
  // ==========================================================
  const totalMcqs = QUESTION_PACKS.reduce((n, p) => n + p.items.length, 0);
  trackSitemap('questions/index.html', SITE.updatedDate, 'monthly', '0.9');
  llmsGroups.hubs.push(`- [Solved Practice Questions Hub (${totalMcqs} Original MCQs)](${absUrl('questions/index.html')}): Step-by-step solved aptitude and reasoning topic packs.`);
  await writePage(
    'questions/index.html',
    layout({
      relPath: 'questions/index.html',
      depth: 1,
      activeNav: '',
      title: `Free Solved Aptitude & Reasoning Practice Questions (${totalMcqs} MCQs) | DailyReasoning`,
      description: `Practice ${totalMcqs} original solved MCQs across Percentages, Profit & Loss, SI/CI, Mixtures, TSD, Time & Work, Seating, Blood Relations, Syllogisms, DI, Grammar, Coding & Painted Cubes.`,
      keywords: 'solved aptitude questions with tricks, reasoning practice MCQs with answers, free exam practice questions PDF',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Solved Questions', url: 'questions/index.html' }], '../')],
      bodyHtml: `
        <section class="page-hero"><div class="container">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Solved Questions' }], '../')}
          <span class="eyebrow">${totalMcqs} Original Solved MCQs</span>
          <h1>Worked Examples &amp; Solved Question Packs</h1>
          <p class="lead">Try each problem on rough paper first, then tap <strong>Show Answer &amp; Shortcut</strong> to check the fast path and common trap.</p>
        </div></section>
        <section class="section-tight"><div class="container"><div class="grid-2">
          ${QUESTION_PACKS.map(
            (p) => `<a class="card-link" href="./${p.slug}.html"><article class="card c-${p.color}" style="height:100%">
              <span class="card-tag">${p.items.length} solved MCQs</span>
              <h3>${esc(p.shortTitle)}</h3>
              <p class="muted" style="margin:0">${esc(p.description)}</p>
            </article></a>`
          ).join('\n          ')}
        </div></div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  for (const p of QUESTION_PACKS) {
    trackSitemap(`questions/${p.slug}.html`, SITE.updatedDate, 'monthly', '0.88');
    llmsGroups.hubs.push(`- [${p.title}](${absUrl(`questions/${p.slug}.html`)}): ${p.items.length} verified solved MCQs with shortcuts.`);
    await writePage(
      `questions/${p.slug}.html`,
      layout({
        relPath: `questions/${p.slug}.html`,
        depth: 1,
        activeNav: '',
        title: p.seoTitle,
        description: p.description,
        keywords: p.keywords,
        showProgress: true,
        schemas: [
          breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Solved Questions', url: 'questions/index.html' }, { name: p.shortTitle, url: `questions/${p.slug}.html` }], '../'),
          { '@context': 'https://schema.org', '@type': 'LearningResource', name: p.title, isAccessibleForFree: true, url: absUrl(`questions/${p.slug}.html`) }
        ],
        bodyHtml: `
          <section class="page-hero"><div class="container" style="max-width:920px">
            ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Solved Questions', href: 'questions/index.html' }, { name: p.shortTitle }], '../')}
            <span class="card-tag c-${p.color}">${p.items.length} Solved MCQs</span>
            <h1>${esc(p.title)}</h1>
            <p class="lead">${esc(p.description)}</p>
            <div class="btn-row" style="margin-top:16px">
              <button type="button" class="btn btn-secondary btn-sm" data-print-page>Print Practice Pack</button>
              <a class="btn btn-secondary btn-sm" href="./index.html">← All Packs</a>
            </div>
          </div></section>
          <section class="section-tight"><div class="container" style="max-width:920px">
            <aside class="quick-answer"><span class="quick-answer-label">How to Use</span><p>${esc(p.quickAnswer)}</p></aside>
            ${p.items
              .map(
                (it, idx) => `<article class="mcq-card">
                  <div class="mcq-num">Question ${idx + 1} of ${p.items.length}</div>
                  <div class="mcq-q">${esc(it.q)}</div>
                  <ul class="mcq-opts">
                    ${it.opts.map((o, j) => `<li><strong>${String.fromCharCode(65 + j)})</strong> ${esc(o)}</li>`).join('')}
                  </ul>
                  <details class="mcq-sol">
                    <summary>Show Answer &amp; Shortcut ▾</summary>
                    <div class="mcq-sol-body"><strong>Answer: ${esc(it.ans)}</strong><br>${esc(it.sol)}</div>
                  </details>
                </article>`
              )
              .join('\n            ')}
          </div></section>
          ${renderCtaBand('../')}
        `
      })
    );
  }

  // ==========================================================
  // TIER 2D: HEAD-TO-HEAD COMPARISONS (/compare/)
  // ==========================================================
  trackSitemap('compare/index.html', SITE.updatedDate, 'monthly', '0.9');
  llmsGroups.compare.push(`- [Comparisons Hub](${absUrl('compare/index.html')}): 5 head-to-head exam, placement, and study-method comparisons.`);
  await writePage(
    'compare/index.html',
    layout({
      relPath: 'compare/index.html',
      depth: 1,
      activeNav: '',
      title: 'Exam, Placement & Study Method Comparisons | DailyReasoning',
      description: 'Direct side-by-side comparisons: SSC CGL vs CHSL, IBPS PO vs SBI PO, TCS Ninja vs Digital vs Prime, CAT vs XAT vs SNAP, and Active Recall vs Spaced Repetition.',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Comparisons', url: 'compare/index.html' }], '../')],
      bodyHtml: `
        <section class="page-hero"><div class="container">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Comparisons' }], '../')}
          <span class="eyebrow">Head-to-Head Tables</span>
          <h1>Exam, Placement &amp; Study Comparisons</h1>
          <p class="lead">Straight side-by-side breakdowns so you know what actually differs before locking a target.</p>
        </div></section>
        <section class="section-tight"><div class="container"><div class="grid-3">
          ${COMPARISONS.map(
            (c) => `<a class="card-link" href="./${c.slug}.html"><article class="card c-${c.color}" style="height:100%">
              <span class="card-tag">Comparison</span>
              <h3>${esc(c.shortTitle)}</h3>
              <p class="muted" style="margin:0;font-size:0.92rem">${esc(c.description)}</p>
            </article></a>`
          ).join('\n          ')}
        </div></div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  for (const c of COMPARISONS) {
    trackSitemap(`compare/${c.slug}.html`, SITE.updatedDate, 'monthly', '0.9');
    llmsGroups.compare.push(`- [${c.shortTitle}](${absUrl(`compare/${c.slug}.html`)}): ${c.quickAnswer}`);
    await writePage(
      `compare/${c.slug}.html`,
      layout({
        relPath: `compare/${c.slug}.html`,
        depth: 1,
        activeNav: '',
        title: c.seoTitle,
        description: c.description,
        keywords: c.keywords,
        ogType: 'article',
        showProgress: true,
        schemas: [
          breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Comparisons', url: 'compare/index.html' }, { name: c.shortTitle, url: `compare/${c.slug}.html` }], '../'),
          { '@context': 'https://schema.org', '@type': 'Article', headline: c.title, description: c.description, dateModified: SITE.updatedDate, author: { '@type': 'Person', name: SITE.authorName, jobTitle: SITE.authorRole, worksFor: { '@type': 'Organization', name: SITE.developer }, url: absUrl('about.html') } },
          faqSchema(c.faqs)
        ],
        bodyHtml: `
          <section class="page-hero"><div class="container" style="max-width:960px">
            ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Comparisons', href: 'compare/index.html' }, { name: c.shortTitle }], '../')}
            <span class="card-tag c-${c.color}">Side-by-Side Comparison</span>
            <h1>${esc(c.title)}</h1>
            <p class="lead">${esc(c.description)}</p>
          </div></section>
          <section class="section-tight"><div class="container" style="max-width:960px">
            <aside class="quick-answer"><span class="quick-answer-label">Quick Answer</span><p>${esc(c.quickAnswer)}</p></aside>
            <div class="table-wrap"><table>
              <thead><tr>${c.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>${c.rows.map((r) => `<tr>${r.map((cell, i) => `<td>${i === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table></div>
            <h2>Practical Takeaway</h2>
            <ul>${c.verdict.map((v) => `<li style="margin-bottom:8px">${v}</li>`).join('')}</ul>
            <div class="btn-row" style="margin:22px 0">
              ${c.links.map((l) => `<a class="btn btn-secondary btn-sm" href="${l[1]}">${esc(l[0])} →</a>`).join('')}
            </div>
            <h2>FAQs</h2>
            ${renderFaqs(c.faqs)}
          </div></section>
          ${renderCtaBand('../')}
        `
      })
    );
  }

  // ==========================================================
  // TIER 3: PERSONA PAGES + E-E-A-T TRUST PAGES
  // ==========================================================
  for (const p of PERSONA_PAGES) {
    trackSitemap(`${p.slug}.html`, SITE.updatedDate, 'monthly', '0.82');
    llmsGroups.trust.push(`- [${p.title}](${absUrl(`${p.slug}.html`)}): ${p.description}`);
    await writePage(
      `${p.slug}.html`,
      layout({
        relPath: `${p.slug}.html`,
        depth: 0,
        activeNav: '',
        title: p.seoTitle,
        description: p.description,
        keywords: p.keywords,
        schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: p.eyebrow, url: `${p.slug}.html` }], './')],
        bodyHtml: `
          <section class="page-hero"><div class="container" style="max-width:960px">
            ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: p.eyebrow }], './')}
            <span class="card-tag c-${p.color}">${esc(p.eyebrow)}</span>
            <h1>${esc(p.title)}</h1>
            <p class="lead">${esc(p.lead)}</p>
            <div class="btn-row" style="margin-top:20px">
              <a class="btn btn-primary" href="${SITE.playStoreUrl}" target="_blank" rel="noopener">Get DailyReasoning</a>
              <a class="btn btn-secondary" href="./formulas/index.html">Open Formula Sheets</a>
            </div>
          </div></section>
          <section class="section-tight"><div class="container" style="max-width:960px">
            <div class="grid-2">
              ${p.points.map((pt) => `<div class="card"><h3>${esc(pt[0])}</h3><p class="muted" style="margin:0">${esc(pt[1])}</p></div>`).join('\n              ')}
            </div>
            <h2 style="margin-top:38px">Recommended Next Reads</h2>
            <div class="btn-row">${p.recommended.map((r) => `<a class="btn btn-secondary btn-sm" href="${r[1]}">${esc(r[0])} →</a>`).join('')}</div>
          </div></section>
          ${renderCtaBand('./')}
        `
      })
    );
  }

  for (const t of TRUST_PAGES) {
    trackSitemap(`${t.slug}.html`, SITE.updatedDate, 'yearly', '0.6');
    llmsGroups.trust.push(`- [${t.title}](${absUrl(`${t.slug}.html`)}): ${t.description}`);
    await writePage(
      `${t.slug}.html`,
      layout({
        relPath: `${t.slug}.html`,
        depth: 0,
        activeNav: '',
        title: t.seoTitle,
        description: t.description,
        schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: t.title, url: `${t.slug}.html` }], './')],
        bodyHtml: `
          <section class="page-hero"><div class="container" style="max-width:860px">
            ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: t.title }], './')}
            <span class="eyebrow">Transparency &amp; Standards</span>
            <h1>${esc(t.title)}</h1>
            <p class="lead">${esc(t.lead)}</p>
          </div></section>
          <section class="section-tight"><div class="container" style="max-width:860px">
            <div class="card article-body" style="padding:28px">
              ${t.sections.map((s, i) => `<h2${i === 0 ? ' style="margin-top:0"' : ''}>${esc(s.h)}</h2><p>${esc(s.p)}</p>`).join('\n              ')}
              <p class="muted" style="font-size:0.88rem;margin-top:22px">Last reviewed: ${SITE.updatedLabel} · ${esc(SITE.developer)}</p>
            </div>
          </div></section>
        `
      })
    );
  }

  // ==========================================================
  // TIER 4A: CHEAT SHEETS (/cheat-sheets/)
  // ==========================================================
  const squares = Array.from({ length: 30 }, (_, i) => [i + 1, (i + 1) ** 2]);
  const cubes = Array.from({ length: 20 }, (_, i) => [i + 1, (i + 1) ** 3]);
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
  const triples = ['3 – 4 – 5', '5 – 12 – 13', '7 – 24 – 25', '8 – 15 – 17', '9 – 40 – 41', '11 – 60 – 61', '12 – 35 – 37', '20 – 21 – 29'];

  trackSitemap('cheat-sheets/squares-cubes-tables.html', SITE.updatedDate, 'monthly', '0.92');
  llmsGroups.cheatSheets.push(`- [Squares (1–30), Cubes (1–20), Tables (1–20) & Primes](${absUrl('cheat-sheets/squares-cubes-tables.html')}): Printable numeric anchor sheet for speed math.`);
  await writePage(
    'cheat-sheets/squares-cubes-tables.html',
    layout({
      relPath: 'cheat-sheets/squares-cubes-tables.html',
      depth: 1,
      activeNav: 'formulas',
      title: 'Squares 1–30, Cubes 1–20, Primes & Tables Cheat Sheet (Printable PDF) | DailyReasoning',
      description: 'Clean printable reference sheet of squares 1–30, cubes 1–20, multiplication tables 1–20, all 25 primes under 100, and key Pythagorean triples.',
      keywords: 'squares 1 to 30 table, cubes 1 to 20 printable, prime numbers 1 to 100, Pythagorean triples list, speed math sheet PDF',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Formulas', url: 'formulas/index.html' }, { name: 'Squares & Cubes Sheet', url: 'cheat-sheets/squares-cubes-tables.html' }], '../')],
      bodyHtml: `
        <section class="page-hero"><div class="container">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Formula Sheets', href: 'formulas/index.html' }, { name: 'Squares, Cubes & Tables' }], '../')}
          <span class="eyebrow">Print-Ready Cheat Sheet</span>
          <h1>Squares (1–30), Cubes (1–20), Primes &amp; Tables</h1>
          <p class="lead">Keep this sheet on your desk wall during exam prep. Instant recognition cuts 10–15 seconds off number series, mensuration, and compound interest questions.</p>
          <div class="btn-row" style="margin-top:16px">
            <button type="button" class="btn btn-primary btn-sm" data-print-page>Print / Save PDF</button>
            <a class="btn btn-secondary btn-sm" href="./coding-decoding-ejoty.html">Open EJOTY Alphabet Sheet →</a>
          </div>
        </div></section>
        <section class="section-tight"><div class="container">
          <h2>Squares (1² to 30²)</h2>
          <div class="num-grid">${squares.map(([n, s]) => `<div class="num-tile"><strong>${s}</strong><span>${n}²</span></div>`).join('')}</div>
          <h2>Cubes (1³ to 20³)</h2>
          <div class="num-grid">${cubes.map(([n, c]) => `<div class="num-tile"><strong>${c.toLocaleString('en-IN')}</strong><span>${n}³</span></div>`).join('')}</div>
          <div class="grid-2" style="margin-top:16px">
            <div class="card">
              <h2 style="margin-top:0;font-size:1.3rem">All 25 Prime Numbers (1 to 100)</h2>
              <p class="mono" style="font-size:1.05rem;line-height:1.9">${primes.join(' · ')}</p>
              <p class="muted" style="font-size:0.86rem;margin:0">Counts: 15 primes below 50 · 25 primes below 100. 2 is the only even prime.</p>
            </div>
            <div class="card">
              <h2 style="margin-top:0;font-size:1.3rem">Core Pythagorean Triples</h2>
              <div class="chip-row" style="margin-bottom:10px">${triples.map((t) => `<span class="chip" style="cursor:default"><code>${t}</code></span>`).join('')}</div>
              <p class="muted" style="font-size:0.86rem;margin:0">Any integer multiple works too (e.g., 3–4–5 → 6–8–10, 9–12–15, 15–20–25).</p>
            </div>
          </div>
          <h2 style="margin-top:34px">Multiplication Tables (11 to 20 × 1 to 10)</h2>
          <div class="table-wrap"><table>
            <thead><tr><th>Table</th><th>×2</th><th>×3</th><th>×4</th><th>×5</th><th>×6</th><th>×7</th><th>×8</th><th>×9</th><th>×10</th></tr></thead>
            <tbody>
              ${Array.from({ length: 10 }, (_, idx) => {
                const n = idx + 11;
                return `<tr><td><strong>${n}</strong></td>${[2, 3, 4, 5, 6, 7, 8, 9, 10].map((m) => `<td>${n * m}</td>`).join('')}</tr>`;
              }).join('\n              ')}
            </tbody>
          </table></div>
        </div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  // Cheat Sheet 2: Coding-Decoding & EJOTY
  const ejotySet = new Set([5, 10, 15, 20, 25]);
  const alphaRows = Array.from({ length: 26 }, (_, i) => {
    const ch = String.fromCharCode(65 + i);
    const rev = String.fromCharCode(90 - i);
    return { ch, pos: i + 1, revPos: 26 - i, rev, isEjoty: ejotySet.has(i + 1) };
  });
  trackSitemap('cheat-sheets/coding-decoding-ejoty.html', SITE.updatedDate, 'monthly', '0.92');
  llmsGroups.cheatSheets.push(`- [Coding-Decoding, EJOTY & Direction Compass Sheet](${absUrl('cheat-sheets/coding-decoding-ejoty.html')}): A–Z rank table, reverse pairs summing to 27, and shadow rules.`);
  await writePage(
    'cheat-sheets/coding-decoding-ejoty.html',
    layout({
      relPath: 'cheat-sheets/coding-decoding-ejoty.html',
      depth: 1,
      activeNav: 'formulas',
      title: 'Coding-Decoding EJOTY Chart, Opposite Letters & Shadow Rules | DailyReasoning',
      description: 'Printable A–Z alphabet rank chart highlighting EJOTY (5-10-15-20-25), opposite pairs summing to 27 (A↔Z), and quick morning/evening shadow compass rules.',
      keywords: 'EJOTY chart printable, opposite alphabet letters coding decoding, A to Z number position table, shadow direction rules reasoning',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Formulas', url: 'formulas/index.html' }, { name: 'EJOTY & Coding Sheet', url: 'cheat-sheets/coding-decoding-ejoty.html' }], '../')],
      bodyHtml: `
        <section class="page-hero"><div class="container">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Formula Sheets', href: 'formulas/index.html' }, { name: 'EJOTY & Coding Sheet' }], '../')}
          <span class="eyebrow">Reasoning Cheat Sheet</span>
          <h1>A–Z Rank Table (EJOTY), Opposite Pairs &amp; Compass Rules</h1>
          <p class="lead">Highlighted tiles mark the five EJOTY anchors (5, 10, 15, 20, 25). Every letter and its reverse partner always sum to <strong>27</strong>.</p>
          <div class="btn-row" style="margin-top:16px">
            <button type="button" class="btn btn-primary btn-sm" data-print-page>Print / Save PDF</button>
            <a class="btn btn-secondary btn-sm" href="../questions/number-series-and-coding-decoding.html">Practice 12 Coding MCQs →</a>
          </div>
        </div></section>
        <section class="section-tight"><div class="container">
          <h2>Alphabet Ranks (A=1 to Z=26)</h2>
          <div class="alpha-grid">
            ${alphaRows.map((a) => `<div class="alpha-tile${a.isEjoty ? ' ejoty' : ''}"><strong>${a.ch}</strong><small>${a.pos}</small><span>↔ ${a.rev} (${a.revPos})</span></div>`).join('')}
          </div>
          <div class="grid-2">
            <div class="card">
              <h3 style="margin-top:0">13 Opposite Pairs (Sum = 27)</h3>
              <p class="mono" style="line-height:1.9">A↔Z · B↔Y · C↔X · D↔W · E↔V · F↔U · G↔T<br>H↔S · I↔R · J↔Q · K↔P · L↔O · M↔N</p>
            </div>
            <div class="card">
              <h3 style="margin-top:0">Shadow &amp; Facing Direction Rules</h3>
              <ul style="margin:0;padding-left:20px;line-height:1.7">
                <li><strong>Morning (AM, after sunrise):</strong> Sun is East → every shadow points <strong>West</strong>.</li>
                <li><strong>Evening (PM, before sunset):</strong> Sun is West → every shadow points <strong>East</strong>.</li>
                <li><strong>Facing North:</strong> Right = East, Left = West.</li>
                <li><strong>Facing South:</strong> Right = West, Left = East.</li>
              </ul>
            </div>
          </div>
        </div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  // ==========================================================
  // TIER 4B: BENCHMARKS DATA HUB (/benchmarks/)
  // ==========================================================
  trackSitemap('benchmarks/index.html', SITE.updatedDate, 'monthly', '0.94');
  llmsGroups.hubs.push(`- [Exam Benchmarks & Seconds-Per-Question (${allExams.length} Exams)](${absUrl('benchmarks/index.html')}): Original comparison dataset of time budget, negative marking, and break-even accuracy.`);
  await writePage(
    'benchmarks/index.html',
    layout({
      relPath: 'benchmarks/index.html',
      depth: 1,
      activeNav: 'exams',
      title: `Indian Exam Benchmarks: Time Budget & Negative Marking Across ${allExams.length} Exams | DailyReasoning`,
      description: `Original structured reference table comparing ${allExams.length} major Indian competitive and placement exams by duration, marks, negative penalty, and average seconds per question.`,
      keywords: 'Indian competitive exams comparison table, seconds per question SSC IBPS CAT, negative marking comparison India, exam benchmarks data',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Benchmarks', url: 'benchmarks/index.html' }], '../'),
        { '@context': 'https://schema.org', '@type': 'Dataset', name: 'Indian Competitive & Placement Exam Benchmarks', description: `Structured timing, marks, and negative-marking reference covering ${allExams.length} Indian exams.`, url: absUrl('benchmarks/index.html'), isAccessibleForFree: true }
      ],
      bodyHtml: `
        <section class="page-hero"><div class="container">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Benchmarks' }], '../')}
          <span class="eyebrow">Original Data Reference</span>
          <h1>Exam Timing &amp; Negative-Marking Benchmarks (${allExams.length} Exams)</h1>
          <p class="lead">One clean citation-ready dataset comparing duration, total questions/marks, penalty rules, and target seconds per question across every major exam we track.</p>
          <div class="btn-row" style="margin-top:16px">
            <a class="btn btn-primary btn-sm" href="../tools/negative-marking-calculator.html">Open Negative Marking Calculator</a>
            <button type="button" class="btn btn-secondary btn-sm" data-print-page>Print Table</button>
          </div>
        </div></section>
        <section class="section-tight"><div class="container">
          <h2>1. Full ${allExams.length}-Exam Pacing &amp; Marking Matrix</h2>
          <div class="table-wrap"><table>
            <thead><tr><th>Exam</th><th>Category</th><th>Questions / Marks</th><th>Duration</th><th>Negative Marking</th><th>Avg Time / Q</th></tr></thead>
            <tbody>
              ${allExams
                .map(
                  (e) => `<tr>
                    <td><a href="../exams/${e.slug}.html"><strong>${esc(e.name)}</strong></a></td>
                    <td>${esc(e.categoryLabel)}</td>
                    <td>${esc(e.questionsMarks)}</td>
                    <td>${esc(e.duration)}</td>
                    <td>${esc(e.negativeMarking)}</td>
                    <td><strong>${esc(e.avgTime)}</strong></td>
                  </tr>`
                )
                .join('\n              ')}
            </tbody>
          </table></div>

          <h2 style="margin-top:38px">2. Guessing Break-Even Odds Table</h2>
          <div class="table-wrap"><table>
            <thead><tr><th>Marking Scheme</th><th>Exams Using It</th><th>Break-Even Accuracy</th><th>Blind 1-of-4 EV</th><th>50/50 Guess EV</th></tr></thead>
            <tbody>
              <tr><td><strong>+1 / 0</strong></td><td>TCS NQT, NMAT</td><td><strong>0.0%</strong></td><td>+0.25 (Always guess)</td><td>+0.50</td></tr>
              <tr><td><strong>+1 / −0.25</strong></td><td>IBPS/SBI PO &amp; Clerk, SNAP, XAT*</td><td><strong>20.0%</strong></td><td>+0.06 (marginal)</td><td><strong>+0.375</strong></td></tr>
              <tr><td><strong>+2 / −0.50</strong></td><td>SSC CGL &amp; CHSL Tier 1</td><td><strong>20.0%</strong></td><td>+0.125</td><td><strong>+0.75</strong></td></tr>
              <tr><td><strong>+1 / −⅓</strong></td><td>RRB NTPC, Group D, GATE 1M</td><td><strong>25.0%</strong></td><td>0.00 (skip blind)</td><td><strong>+0.33</strong></td></tr>
              <tr><td><strong>+3 / −1</strong></td><td>CAT MCQ, AFCAT</td><td><strong>25.0%</strong></td><td>0.00 (skip blind)</td><td><strong>+1.00</strong></td></tr>
              <tr><td><strong>+5 / −1</strong></td><td>CUET UG GAT (501)</td><td><strong>16.7%</strong></td><td>+0.50</td><td><strong>+2.00</strong></td></tr>
            </tbody>
          </table></div>
          <p class="muted" style="font-size:0.86rem">*XAT Part 1 also applies −0.10 per unattempted question past 8 skips. Note: IBPS/SBI use 5 choices per MCQ (blind 1-of-5 EV is exactly 0.00 on +1/−0.25!). Always verify current official bulletins. See <a href="../methodology.html">Methodology</a>.</p>
        </div></section>
        ${renderCtaBand('../')}
      `
    })
  );

  return llmsGroups;
}
