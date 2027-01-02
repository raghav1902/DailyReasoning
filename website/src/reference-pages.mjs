// Calculators, solved questions, comparisons, word list, common questions, reference sheets, pages for one kind of learner, and how we work.
import { existsSync } from 'node:fs';
import { SITE } from './site-config.mjs';
import { APP } from './facts.mjs';
import { GLOSSARY_TERMS } from './glossary-data.mjs';
import { MASTER_FAQS } from './faq-data.mjs';
import { QUESTION_PACKS as PACKS } from './questions-data.mjs';
import { COMPARISONS } from './compare-data.mjs';
import { PERSONA_PAGES, TRUST_PAGES } from './personas-data.mjs';
import { EXAMS } from './study-pages.mjs';
import { askBlock } from './ask.mjs';
import { esc, absUrl, renderFaqs, faqSchema, appLinks, ORG } from './templates.mjs';
import { PRINT, page, links, rows, article } from './page.mjs';

const count = (p) => p.items.filter((q) => q.q).length;
const id = (s) => s.toLowerCase().replace(/\W+/g, '-');
const freeTool = (name) => ({ '@context': 'https://schema.org', '@type': 'WebApplication', name, applicationCategory: 'EducationalApplication', operatingSystem: 'Any browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, publisher: ORG });

const field = (key, label, attrs, cls = '') => `<div class="field${cls}"><label for="${key}">${label}</label><input id="${key}" type="number" ${attrs}></div>`;
const select = (key, label, options) => `<div class="field field-wide"><label for="${key}">${label}</label><select id="${key}">${options.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>`;
const results = (list) => `<div class="result-strip">${list.map(([key, label, first]) => `<div class="result-box${first ? ' primary' : ''}"><small>${label}</small><strong id="${key}">0</strong></div>`).join('')}</div>`;
const TOOLS_JS = '<script src="../assets/js/tools.js" defer></script>';

/* ---------- Tools ---------- */
function tools() {
  const hub = page('tools/index.html', {
    crumbs: [['Tools']], nav: 'tools', wide: true, title: 'Exam calculators, a quiz and sheets to print', description: 'Work out your score with negative marking, the seconds you have for each question, a percentage as a fraction, or a study plan for the days you have left.',
    h1: 'Small answers before a big paper', lead: 'Each of these answers one question. They work in your browser, and nothing you type is sent anywhere.',
    body: rows([
      ['./negative-marking-calculator.html', 'Should I guess this one?', 'Put in your right and wrong answers. See your score, what the wrong ones cost, and if a guess pays in your exam.', 'Negative marking calculator'],
      ['./exam-time-budget-calculator.html', 'How long can I give one question?', 'Seconds for each question, when to leave one, and how to divide the time into three rounds.', 'Exam time calculator'],
      ['./percentage-fraction-converter.html', 'What is 3/8 as a percentage?', 'Change a fraction to a percentage and back, then test yourself on the pairs that exams use most.', 'Percentage and fraction converter'],
      ['./study-plan-generator.html', 'I have 45 days. What comes first?', 'Choose your exam, your days and your hours. Get a plan in four parts that you can print.', 'Study plan maker'],
      ['../quiz/index.html', 'Can I do five in four minutes?', 'Five questions with a clock, in maths, reasoning or English. The method comes after each answer.', 'Timed quiz'],
      ['../downloads/index.html', 'What can I put on my wall?', 'A table for your mistakes, a 30-day tracker, and a list for the night before the exam.', 'Sheets to print']
    ])
  });
  const marking = page('tools/negative-marking-calculator.html', {
    crumbs: [['Tools', 'tools/index.html'], ['Negative marking']], nav: 'tools', title: 'Negative marking calculator for SSC, IBPS, CAT and RRB', description: 'Find your score after negative marking in SSC CGL, IBPS PO, CAT, RRB NTPC, GATE, CSAT and CUET, and see if a guess is worth it in your exam.',
    h1: 'Negative marking calculator', lead: 'Choose your exam and type how many you got right and wrong. You see your score, what the wrong answers cost you, and if guessing helps.',
    schemas: [freeTool('Negative marking calculator')],
    body: `<div class="tool-panel" data-nm-calc><div class="tool-grid">${select('nm-preset', 'Exam', [['ssc-cgl', 'SSC CGL Tier 1 (+2, −0.50)'], ['ssc-chsl', 'SSC CHSL Tier 1 (+2, −0.50)'], ['rrb-ntpc', 'RRB NTPC and Group D (+1, −⅓)'], ['ibps-po', 'IBPS PO Prelims (+1, −0.25)'], ['sbi-po', 'SBI PO Prelims (+1, −0.25)'], ['cat-mcq', 'CAT, questions with options (+3, −1)'], ['xat', 'XAT Part 1 (+1, −0.25)'], ['gate-1m', 'GATE, 1-mark questions (+1, −⅓)'], ['gate-2m', 'GATE, 2-mark questions (+2, −⅔)'], ['upsc-csat', 'UPSC CSAT (+2.5, −0.83)'], ['cuet-gat', 'CUET UG General Aptitude Test (+5, −1)'], ['afcat', 'AFCAT (+3, −1)'], ['nda-math', 'NDA Maths (+2.5, −0.83)'], ['tcs-nqt', 'TCS NQT (+1, no penalty)'], ['custom', 'Another exam: type the marks yourself']])}
${field('nm-total', 'Questions in the paper', 'min="1" value="100"')}${field('nm-correct', 'Right answers', 'min="0" value="68"')}${field('nm-wrong', 'Wrong answers', 'min="0" value="12"')}${field('nm-pos', 'Marks for a right answer', 'step="0.01" min="0.1" value="2"')}${field('nm-neg', 'Marks lost for a wrong one', 'step="0.001" min="0" value="0.5"')}${field('nm-options', 'Options in each question', 'min="2" max="6" value="4"')}</div>
<p class="muted" id="nm-preset-note"></p>${results([['nm-net', 'Your score', true], ['nm-acc', 'Right, of those you answered'], ['nm-lost', 'Marks lost to wrong answers'], ['nm-skip', 'Left blank'], ['nm-ev-blind', 'A blind guess brings, on average'], ['nm-ev-5050', 'A guess between two brings']])}<div id="nm-verdict" class="result-note" aria-live="polite"></div></div>
<h2>When a guess pays</h2><p>In SSC CGL, a right answer gives 2 marks and a wrong one costs 0.5. Suppose you have removed two options and you choose between the other two. Out of ten such guesses, about five are right: 5 × 2 − 5 × 0.5 = 7.5 marks. That is well worth it.</p><p>Now take a railway paper, where a wrong answer costs one third. If you guess blindly among four options twelve times, about three are right and nine are wrong: 3 − 9 × ⅓ = 0. You gain nothing on average, and you have used up time.</p>
${links([['How the calculator works', '../methodology.html'], ['The same numbers for every exam', '../benchmarks/index.html'], ['How to score high in aptitude exams', '../blog/how-to-score-high-in-aptitude-exams.html']])}${TOOLS_JS}`
  });
  const fractions = page('tools/percentage-fraction-converter.html', {
    crumbs: [['Tools', 'tools/index.html'], ['Percentage and fraction']], nav: 'tools', title: 'Percentage to fraction converter, with a speed test', description: 'Change a fraction to a percentage, a decimal and a pie chart angle, or go back. Then practise the 20 pairs that aptitude papers use again and again.',
    h1: 'Percentage and fraction converter', lead: 'Type a fraction or a percentage. You also get the decimal and the angle on a pie chart. Below it is a test on the 20 pairs worth knowing by heart.',
    schemas: [freeTool('Percentage to fraction converter')],
    body: `<div class="tool-panel" data-pf-tool><div class="tool-grid">${field('pf-num', 'Top of the fraction', 'value="3"')}${field('pf-den', 'Bottom of the fraction', 'value="8"')}${field('pf-pct', 'Or a percentage', 'step="0.01" value="37.5"')}</div>${results([['pf-out-pct', 'Percentage', true], ['pf-out-frac', 'Fraction'], ['pf-dec', 'Decimal'], ['pf-pie', 'Angle on a pie chart']])}</div>
<h2>Do you know them by heart?</h2><div class="tool-panel" data-pf-quiz><div id="pq-prompt" class="quiz-prompt">The first question is loading.</div><div id="pq-opts" class="quiz-options"></div><div class="quiz-foot"><p id="pq-feedback" aria-live="polite"></p><strong id="pq-score"></strong><button id="pq-next" type="button" class="btn btn-sm">Next</button></div></div>
<h2>Why it is worth it</h2><p>“What is 37.5% of 640?” needs long multiplication. “What is three eighths of 640?” does not: 640 ÷ 8 = 80, and 80 × 3 = 240. Most percentage, profit and data questions have such a number in them.</p>
${links([['Squares, cubes and tables', '../cheat-sheets/squares-cubes-tables.html'], ['Percentage questions: percent of what?', '../blog/percentage-questions-what-is-the-base.html']])}${TOOLS_JS}`
  });
  const time = page('tools/exam-time-budget-calculator.html', {
    crumbs: [['Tools', 'tools/index.html'], ['Exam time']], nav: 'tools', title: 'Exam time calculator: seconds for each question', description: 'Type the questions, the minutes and how many you plan to answer. See the seconds for each question, when to leave one, and the time for three rounds.',
    h1: 'How many seconds does each question get?', lead: 'Most people do not need to answer everything. Choose how many you want to answer well, and see how much time that gives you.',
    schemas: [freeTool('Exam time calculator')],
    body: `<div class="tool-panel" data-tb-calc><div class="tool-grid">${select('tb-preset', 'Exam', [['ssc-cgl', 'SSC CGL Tier 1: one section, 25 questions in 15 minutes'], ['ibps-po', 'IBPS PO Prelims: one section, 35 questions in 20 minutes'], ['cat', 'CAT: one section, 22 questions in 40 minutes'], ['tcs-nqt', 'TCS NQT: one section, 20 questions in 25 minutes'], ['rrb-ntpc', 'RRB NTPC: maths and reasoning, 60 questions in 70 minutes'], ['cuet-gat', 'CUET UG General Aptitude Test: 50 questions in 60 minutes'], ['upsc-csat', 'UPSC CSAT: 80 questions in 120 minutes']])}${field('tb-q', 'Questions', 'min="1" value="25"')}${field('tb-m', 'Minutes', 'min="1" value="15"')}${field('tb-target', 'Questions you plan to answer', 'min="1" value="22"')}</div>
${results([['tb-sec-target', 'For each question you plan to answer', true], ['tb-sec-all', 'If you try every question'], ['tb-bail', 'Leave it if you have no idea after'], ['tb-p1', 'First round: easy ones'], ['tb-p2', 'Second round: longer ones'], ['tb-p3', 'Third round: hard ones']])}<p id="tb-note" class="result-note" aria-live="polite"></p></div>
<h2>How to use the three rounds</h2><p>In the first round, answer only what you can start at once, and mark the rest. In the second, take the ones you know but that need working. Keep the hard ones for the time that is left. This way an easy question at the end of the paper is never lost because of a hard one in the middle.</p>
${links([['How to save time in competitive exams', '../blog/how-to-save-time-in-competitive-exams.html'], ['Time per question in every exam', '../benchmarks/index.html']])}${TOOLS_JS}`
  });
  const plan = page('tools/study-plan-generator.html', {
    crumbs: [['Tools', 'tools/index.html'], ['Study plan']], nav: 'tools', title: 'Study plan maker for SSC, IBPS, CAT, TCS NQT and GATE', description: 'Choose your exam, the days you have left and your hours a day. Get a study plan in four parts with topics and links, ready to print.',
    h1: 'Make a study plan for the days you have', lead: 'Be honest about the hours. A plan for two real hours a day is better than one for six hours that you leave after a week.',
    schemas: [freeTool('Study plan maker')],
    body: `<div class="tool-panel" data-sp-gen><div class="tool-grid">${select('sp-exam', 'Exam', [['ssc-cgl', 'SSC CGL'], ['ibps-po', 'IBPS PO or Clerk'], ['cat', 'CAT'], ['tcs-nqt', 'TCS NQT and campus tests'], ['gate-ga', 'GATE General Aptitude']])}${field('sp-days', 'Days left', 'min="7" max="365" value="45"')}${field('sp-hours', 'Hours you can study in a day', 'min="1" max="12" step="0.5" value="3"')}</div><div class="btn-row"><button id="sp-generate" type="button" class="btn btn-sm">Make my plan</button>${PRINT}</div><div id="sp-output" aria-live="polite"></div></div>${TOOLS_JS}`
  });
  return [hub, marking, fractions, time, plan];
}

/* ---------- Solved questions ---------- */
// slug: [heading, title for search, what is different about this set]
const SETS = {
  'percentages-and-profit-loss': ['Percentages, profit and loss', 'Percentage and profit questions, solved', 'Includes the false weight, “buy 3, get 1 free”, and two discounts in a row.'],
  'time-speed-distance-and-work': ['Speed, distance, time and work', 'Speed, trains and time and work questions, solved', 'Trains and platforms, boats, a leaking tank, and workers who join late.'],
  'blood-relations-and-syllogisms': ['Family relations, directions and syllogisms', 'Blood relation and syllogism questions, solved', 'One drawing solves each of these: a family tree, a map or circles.'],
  'number-series-and-coding-decoding': ['Number series, codes and clocks', 'Number series and coding questions, solved', 'Find the rule first. Two of them mix two series in one line.'],
  'simple-and-compound-interest': ['Simple and compound interest', 'Simple and compound interest questions, solved', 'Most of them turn on the small gap between the two kinds of interest.'],
  'mixtures-and-alligation': ['Mixtures and the cross method', 'Mixture and alligation questions, solved', 'Milk and water, tea at two prices, and a vessel that is refilled again and again.'],
  'seating-arrangements': ['Seating and floor puzzles', 'Seating arrangement questions, solved', 'Rows, circles and buildings, with the left and right mix-up explained.'],
  'data-interpretation-tables': ['Tables and pie charts', 'Data interpretation questions, solved', 'Growth, shares and angles, worked out without a calculator.'],
  'grammar-error-spotting': ['Find the grammar mistake', 'Error spotting questions in English, solved', 'The ten rules that SSC and bank papers test most often, one in each question.'],
  'painted-cubes-and-spatial': ['Painted cubes and dice', 'Painted cube and dice questions, solved', 'Learn to count corners, edges and faces once, and every cube question is the same.'],
  'permutations-and-probability': ['Counting and probability', 'Permutation and probability questions, solved', 'Starts with coins and books on a shelf, and ends with choosing a team.'],
  'averages-and-ages': ['Averages and ages', 'Average and age questions, solved', 'A teacher joins the class, a batter’s average goes up, a father is seven times as old.'],
  'geometry-and-mensuration': ['Geometry and mensuration', 'Geometry and mensuration questions, solved', 'Angles, circles, areas and volumes, each with the one fact that opens it.'],
  'para-jumbles-practice': ['Put the sentences in order', 'Para jumble questions, solved', 'Look for the word that points back, such as “this” or “they”. It gives the order away.'],
  'reading-comprehension-passages': ['Short passages to read', 'Reading comprehension questions, solved', 'Three short passages on studying itself, with main idea, tone and “what follows” questions.']
};
function questions() {
  const total = PACKS.reduce((n, p) => n + count(p), 0);
  const hub = page('questions/index.html', {
    crumbs: [['Solved questions']], wide: true, title: `${total} solved aptitude and reasoning questions`, description: `${total} questions on maths, reasoning and English, in ${PACKS.length} sets. Choose an answer, then read how it is solved. Our own questions, free to print.`,
    h1: 'Solve it first. Then open the method.', lead: `${total} of our own questions in ${PACKS.length} sets. Keep paper next to you: the answer is one tap away, and that is the problem with it.`,
    body: rows(PACKS.map((p) => [`./${p.slug}.html`, SETS[p.slug][0], SETS[p.slug][2], `${count(p)} questions`]))
  });
  return [hub, ...PACKS.map((p) => {
    const [name, title, line] = SETS[p.slug], rel = `questions/${p.slug}.html`;
    return page(rel, {
      crumbs: [['Solved questions', 'questions/index.html'], [name]], title, description: `${count(p)} solved questions on ${name[0].toLowerCase()}${name.slice(1)}. ${line} Choose an answer, then read the method.`,
      h1: name, lead: `${count(p)} questions. ${line}`, under: `<div class="btn-row" style="margin-top:20px">${PRINT}</div>`,
      schemas: [{ '@context': 'https://schema.org', '@type': 'LearningResource', name, learningResourceType: 'Practice problems', isAccessibleForFree: true, url: absUrl(rel), publisher: ORG }],
      body: `<ol class="mcqs">${p.items.map((q) => (q.passage ? `<li class="passage"><p>${esc(q.passage)}</p></li>` : `<li class="mcq-card" data-right="${q.right}"><p class="mcq-q">${esc(q.q)}</p><div class="mcq-opts">${q.opts.map((o, i) => `<button type="button" data-pick="${i}"><i aria-hidden="true">${'ABCD'[i]}</i><span>${esc(o)}</span></button>`).join('')}</div><details class="mcq-sol"><summary>Show the answer</summary><div class="mcq-sol-body"><p><strong>${'ABCD'[q.right]}. ${esc(q.opts[q.right])}</strong></p><p>${esc(q.sol)}</p></div></details></li>`)).join('')}</ol>`
    });
  })];
}

/* ---------- Comparisons ---------- */
function comparisons() {
  const hub = page('compare/index.html', {
    crumbs: [['Compare']], title: 'Compare exams, roles and study methods', description: 'SSC CGL or CHSL, IBPS PO or SBI PO, TCS Ninja or Digital, CAT or XAT or SNAP, active recall or spaced repetition: what is really different, in one table each.',
    h1: 'Which one is for you?', lead: 'Two names that sound alike can mean a different degree, a different paper and a different job. Each page has one table and a plain answer.',
    body: rows(COMPARISONS.map((c) => [`./${c.slug}.html`, esc(c.shortTitle), esc(c.description), ''])).replace('rows two', 'rows')
  });
  return [hub, ...COMPARISONS.map((c) => page(`compare/${c.slug}.html`, {
    crumbs: [['Compare', 'compare/index.html'], [c.shortTitle]], title: c.seoTitle, description: c.description, ogType: 'article', h1: esc(c.title), lead: esc(c.description),
    schemas: [article(c.title, c.description), faqSchema(c.faqs)],
    body: `<div class="quick-answer"><span class="quick-answer-label">In short</span><p>${esc(c.quickAnswer)}</p></div>
<div class="table-wrap"><table><thead><tr>${c.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${c.rows.map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<h2>How to decide</h2><ul>${c.verdict.map((v) => `<li>${v}</li>`).join('')}</ul>${links(c.links)}<h2>Questions people ask</h2>${renderFaqs(c.faqs)}`
  }))];
}

/* ---------- Word list and common questions ---------- */
function wordsAndAnswers() {
  const names = { quant: 'Maths', logic: 'Reasoning and English', exams: 'Exam rules', placements: 'Campus tests', study: 'Studying' }, key = (t) => t.term.replace(/^\W+/, ''), terms = [...GLOSSARY_TERMS].sort((a, b) => key(a).localeCompare(key(b))), seen = new Set();
  const chips = (list) => `<div class="chip-row" role="group" aria-label="Topic"><button type="button" class="chip active" data-filter-chip="all" aria-pressed="true">All</button>${list.map(([k, name]) => `<button type="button" class="chip" data-filter-chip="${k}" aria-pressed="false">${esc(name)}</button>`).join('')}</div>`;
  const glossary = page('glossary/index.html', {
    crumbs: [['Word list']], wide: true, title: `${terms.length} exam and aptitude words explained`, description: `What alligation, TITA, normalisation, percentile, syllogism and ${terms.length - 5} other words from Indian exams mean, each in one or two simple sentences.`,
    h1: 'Words that exams do not explain', lead: `${terms.length} words from maths, reasoning, exam notices and campus tests, each in one or two sentences.`,
    schemas: [{ '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: 'Exam and aptitude words', url: absUrl('glossary/index.html'), hasDefinedTerm: terms.map((t) => ({ '@type': 'DefinedTerm', name: t.term, description: t.def })) }],
    body: `<div data-filter-root><div class="filter-bar">${chips(Object.entries(names))}<input class="search-input" type="search" placeholder="Search, for example TITA" aria-label="Search the word list" data-filter-search></div><p class="muted filter-count" data-filter-count aria-live="polite"></p>
<nav class="letter-bar" aria-label="Go to a letter" data-hide-when-filtered>${[...new Set(terms.map((t) => key(t)[0].toUpperCase()))].map((l) => `<a href="#letter-${l}">${l}</a>`).join('')}</nav>
<dl class="word-list">${terms.map((t) => { const l = key(t)[0].toUpperCase(), first = !seen.has(l); seen.add(l); return `<div${first ? ` id="letter-${l}"` : ''} data-filter-item data-cat="${t.cat}" data-search="${esc(`${t.term} ${t.def}`)}"><dt>${esc(t.term)}</dt><dd>${esc(t.def)}</dd></div>`; }).join('')}</dl><p class="empty-state" data-empty-state>That word is not here yet. Try a shorter part of it.</p></div>`
  });
  const cats = [...new Set(MASTER_FAQS.map((f) => f.cat))], say = { 'Exam Rules': 'Exam rules', Preparation: 'Preparing', Placements: 'Campus tests', 'DailyReasoning App': 'The app' };
  const faq = page('faq/index.html', {
    crumbs: [['Questions people ask']], title: 'Questions about exams, campus tests and the app', description: `${MASTER_FAQS.length} short answers on SSC, bank, railway, CAT and campus tests, negative marking, how to prepare, and the DailyReasoning app.`,
    h1: 'Questions people ask', lead: 'Exam rules, preparation, campus tests and the app. Search for a word, or choose a topic.', schemas: [faqSchema(MASTER_FAQS)],
    body: `<div data-filter-root><div class="filter-bar">${chips(cats.map((c) => [id(c), say[c] || c]))}<input class="search-input" type="search" placeholder="Search, for example typing" aria-label="Search the questions" data-filter-search></div><p class="muted filter-count" data-filter-count aria-live="polite"></p>
${cats.map((c) => `<section data-filter-group><h2>${esc(say[c] || c)}</h2><div class="faq-list">${MASTER_FAQS.filter((f) => f.cat === c).map((f) => `<details class="faq-item" data-filter-item data-cat="${id(c)}" data-search="${esc(`${f.q} ${f.a}`)}"><summary>${esc(f.q)}</summary><div class="faq-answer">${esc(f.a)}</div></details>`).join('')}</div></section>`).join('')}<p class="empty-state" data-empty-state>No answer has that word. Try another one, or look in the exam guides.</p></div>`
  });
  return [glossary, faq];
}

/* ---------- One kind of learner, and how we work ---------- */
function people() {
  const look = { 'for-students': ['class', 'The lessons screen of the app for a student of Class 6', ['percent', 'series']], 'for-placement-prep': ['mocks', 'Full mock papers of companies and exams in the app', ['series', 'coding', 'percent']], 'for-bank-ssc-aspirants': ['progress', 'The progress screen, with a skill chart over six areas', ['ga', 'percent', 'syllogism']], 'for-seniors-brain-training': ['puzzle', 'The puzzle sections of the app, with the next puzzle at the top', null] };
  return [
    ...PERSONA_PAGES.map((p, n) => {
      const [shot, alt, topics] = look[p.slug], has = existsSync(new URL(`../assets/images/app-${shot}.webp`, import.meta.url));
      return page(`${p.slug}.html`, {
        crumbs: [[p.eyebrow]], wide: true, title: p.seoTitle, description: p.description, h1: esc(p.title), lead: esc(p.lead),
        under: `<div class="btn-row" style="margin-top:24px">${appLinks({ prefix: './', medium: 'hero', campaign: id(p.slug).replace(/-/g, '_') })}</div>`,
        body: `<div class="split"><div class="stick">${has ? `<figure class="phone"><img src="./assets/images/app-${shot}.webp" alt="${alt}" width="780" height="1600" loading="lazy" decoding="async"></figure>` : ''}</div><div><ul class="plain-facts">${p.points.map(([h, t]) => `<li><strong>${esc(h)}</strong><span>${esc(t)}</span></li>`).join('')}</ul>${topics ? `<h2>Try one now</h2>${askBlock({ prefix: './', topics, start: 7 + n })}` : ''}<h2>Read next</h2>${links(p.recommended)}</div></div>`
      });
    }),
    ...TRUST_PAGES.map((t) => page(`${t.slug}.html`, {
      crumbs: [[t.title]], title: t.seoTitle, description: t.description, h1: esc(t.title), lead: esc(t.lead),
      body: `<div class="prose">${t.sections.map((s) => `<h2>${esc(s.h)}</h2><p>${esc(s.p)}</p>`).join('')}<p class="checked">Last read through on ${SITE.updatedLabel}.</p></div>`
    }))
  ];
}

/* ---------- Reference sheets ---------- */
function sheets() {
  const upTo = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1)), tile = (big, small) => `<div class="num-tile"><strong>${big}</strong><span>${small}</span></div>`, IN = (n) => n.toLocaleString('en-IN');
  const primes = upTo(100, (n) => n).filter((n) => n > 1 && !upTo(n - 1, (k) => k).some((k) => k > 1 && n % k === 0)), triples = [[3, 4, 5], [5, 12, 13], [7, 24, 25], [8, 15, 17], [9, 40, 41], [11, 60, 61], [12, 35, 37], [20, 21, 29]];
  const numbers = page('cheat-sheets/squares-cubes-tables.html', {
    crumbs: [['Formula sheets', 'formulas/index.html'], ['Squares and tables']], nav: 'formulas', wide: true, title: 'Squares 1 to 30, cubes 1 to 20, tables 11 to 20', description: 'Squares to 30, cubes to 20, tables from 11 to 20, the 25 prime numbers under 100 and the right triangles to remember, on one sheet to print.',
    h1: 'Squares, cubes and tables', lead: 'Learn one row a day. When you know that 17² is 289, a long multiplication becomes a look in your memory.', under: `<div class="btn-row" style="margin-top:20px">${PRINT}</div>`,
    body: `<h2>Squares from 1 to 30</h2><div class="num-grid">${upTo(30, (n) => tile(IN(n * n), `${n}²`)).join('')}</div><h2>Cubes from 1 to 20</h2><div class="num-grid">${upTo(20, (n) => tile(IN(n ** 3), `${n}³`)).join('')}</div>
<h2>Tables from 11 to 20</h2><div class="table-wrap"><table><thead><tr><th scope="col">Table</th>${upTo(9, (k) => `<th scope="col">× ${k + 1}</th>`).join('')}</tr></thead><tbody>${upTo(10, (i) => `<tr><th scope="row">${i + 10}</th>${upTo(9, (k) => `<td>${(i + 10) * (k + 1)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<div class="split even"><div><h2>The ${primes.length} prime numbers under 100</h2><p class="big-list">${primes.join(', ')}</p><p class="muted">${primes.filter((p) => p < 50).length} of them are under 50. Only one is even: 2.</p></div><div><h2>Right triangles to remember</h2><p class="big-list">${triples.map((t) => t.join('-')).join(', ')}</p><p class="muted">Their multiples work too. 3-4-5 gives 6-8-10 and 9-12-15.</p></div></div>`
  });
  const letters = upTo(26, (n) => [String.fromCharCode(64 + n), n, String.fromCharCode(91 - n), 27 - n]);
  const coding = page('cheat-sheets/coding-decoding-ejoty.html', {
    crumbs: [['Formula sheets', 'formulas/index.html'], ['Letters and directions']], nav: 'formulas', wide: true, title: 'EJOTY chart: letter numbers and opposite letters', description: 'The place of every letter from A to Z, its opposite letter, the word EJOTY for 5, 10, 15, 20 and 25, and the rules for shadows and directions.',
    h1: 'Letter numbers, opposite letters and directions', lead: 'The marked letters spell EJOTY: 5, 10, 15, 20 and 25. Count from the nearest one. A letter and its opposite always add up to 27.', under: `<div class="btn-row" style="margin-top:20px">${PRINT}</div>`,
    body: `<h2>A to Z</h2><div class="alpha-grid">${letters.map(([a, n, b, m]) => `<div class="alpha-tile${n % 5 === 0 ? ' ejoty' : ''}"><strong>${a}</strong><small>${n}</small><span>opposite ${b}, ${m}</span></div>`).join('')}</div>
<div class="split even"><div><h2>Shadows</h2><ul><li><strong>Morning:</strong> the sun is in the east, so a shadow falls to the west.</li><li><strong>Evening:</strong> the sun is in the west, so a shadow falls to the east.</li></ul></div><div><h2>Left and right</h2><ul><li><strong>Facing north:</strong> east is on your right and west is on your left.</li><li><strong>Facing south:</strong> west is on your right and east is on your left.</li></ul></div></div>
${links([['Coding-decoding: five checks that find the rule', '../blog/coding-decoding-questions-find-the-rule.html'], ['Solved series and coding questions', '../questions/number-series-and-coding-decoding.html']])}`
  });
  // What a guess brings on average: [marks, exams, right, wrong, options].
  const marks = [['+2, −0.50', 'SSC CGL and CHSL, Tier 1', 2, 0.5, 4], ['+1, −⅓', 'RRB NTPC, RRB Group D, GATE 1-mark questions', 1, 1 / 3, 4], ['+1, −0.25', 'IBPS PO and Clerk, SBI PO and Clerk, XAT', 1, 0.25, 5], ['+3, −1', 'CAT, questions with options', 3, 1, 4], ['+5, −1', 'CUET UG', 5, 1, 4], ['+1, 0', 'TCS NQT', 1, 0, 4]];
  const say = (x) => (Math.abs(x) < 0.005 ? '0' : `${x > 0 ? '+' : '−'}${Math.abs(x).toFixed(2)}`);
  const timing = page('benchmarks/index.html', {
    crumbs: [['Exams', 'exams/index.html'], ['Exam timings']], nav: 'exams', wide: true, title: `Time per question in ${EXAMS.length} Indian exams`, description: `One table for ${EXAMS.length} exams: questions, minutes, the penalty for a wrong answer and the seconds you get for each question. Then, when a guess pays.`,
    h1: 'How long you get for one question', lead: `${EXAMS.length} exams in one table. CAT gives you almost two minutes for a question. SSC CGL gives you 36 seconds.`, under: `<div class="btn-row" style="margin-top:20px">${PRINT}</div>`,
    schemas: [{ '@context': 'https://schema.org', '@type': 'Dataset', name: `Questions, time and negative marking in ${EXAMS.length} Indian exams`, description: `Questions, marks, minutes, penalty and seconds per question for ${EXAMS.length} Indian entrance, recruitment and campus tests.`, url: absUrl('benchmarks/index.html'), isAccessibleForFree: true, creator: ORG, dateModified: SITE.updatedDate }],
    body: `<div class="table-wrap"><table><thead><tr><th scope="col">Exam</th><th scope="col">For each question</th><th scope="col">Questions and marks</th><th scope="col">Time</th><th scope="col">Wrong answer</th></tr></thead><tbody>${EXAMS.map((e) => `<tr><td><a href="../exams/${e.slug}.html">${esc(e.name)}</a></td><td>${esc(e.avgTime)}</td><td>${esc(e.questionsMarks)}</td><td>${esc(e.duration)}</td><td>${esc(e.negativeMarking)}</td></tr>`).join('')}</tbody></table></div>
<h2>When a guess pays</h2><p>The third column is what one blind guess brings on average. The last one is a guess between two options, after you have removed the others.</p>
<div class="table-wrap"><table><thead><tr><th scope="col">Marks</th><th scope="col">Exams</th><th scope="col">Blind guess</th><th scope="col">Between two</th></tr></thead><tbody>${marks.map(([m, ex, r, w, n]) => `<tr><td>${m}</td><td>${ex}</td><td>${say(r / n - (w * (n - 1)) / n)}</td><td>${say((r - w) / 2)}</td></tr>`).join('')}</tbody></table></div>
<p class="muted">Bank papers and XAT have five options, and the others here have four. XAT also takes off 0.10 for each blank after the first 12. Patterns change, so check the notice of your year.</p>
${links([['Negative marking calculator', '../tools/negative-marking-calculator.html'], ['How we work these out', '../methodology.html']])}`
  });
  return [numbers, coding, timing];
}

/* ---------- Timed quiz, and sheets to print ---------- */
function quizAndSheets() {
  const quiz = page('quiz/index.html', {
    crumbs: [['Tools', 'tools/index.html'], ['Timed quiz']], nav: 'tools', title: 'Aptitude quiz: 5 questions in 4 minutes', description: 'Answer 5 aptitude questions in 4 minutes. Choose maths, reasoning, English or a mix, and read the method after each answer. No sign-up needed.',
    h1: 'Five questions, four minutes', lead: 'Choose a subject and start the clock. The method comes after each answer, and your score at the end.',
    body: `<div class="tool-panel" data-mini-quiz><div id="mq-start"><div class="field" style="max-width:340px"><label for="mq-cat">Subject</label><select id="mq-cat"><option value="mixed">A mix of all three</option><option value="quant">Maths</option><option value="logic">Reasoning</option><option value="verbal">English</option></select></div><div class="btn-row" style="margin-top:20px"><button id="mq-begin" type="button" class="btn">Start the clock</button></div></div>
<div id="mq-play" hidden><div class="quiz-top"><strong id="mq-prog">Question 1 of 5</strong><span><span class="sr">Time left: </span><span id="mq-timer">04:00</span></span></div><p id="mq-q" class="quiz-prompt" tabindex="-1"></p><div id="mq-opts" class="quiz-options"></div><div aria-live="polite"><p id="mq-exp" class="result-note" hidden></p></div><button id="mq-next" type="button" class="btn btn-sm" hidden>Next question</button></div>
<div id="mq-end" hidden><h2 id="mq-done" tabindex="-1">Done</h2><div class="result-strip"><div class="result-box primary"><small>Right answers</small><strong id="mq-score">0 / 5</strong></div><div class="result-box"><small>Time used</small><strong id="mq-time">00:00</strong></div></div><p id="mq-rec" class="result-note"></p><button id="mq-retry" type="button" class="btn btn-sm">Another five</button></div><noscript><p>The quiz needs JavaScript. The <a href="../questions/index.html">solved questions</a> work without it.</p></noscript></div>
${links([['Solved questions by topic', '../questions/index.html'], ['Formula sheets', '../formulas/index.html']])}<script src="../assets/js/quiz.js" defer></script>`
  });
  const hub = page('downloads/index.html', {
    crumbs: [['Tools', 'tools/index.html'], ['Sheets to print']], nav: 'tools', title: 'Printable study tracker, error log and exam checklist', description: 'Three sheets to print or save as PDF: a table for mock paper mistakes, a 30-day study tracker, and a checklist for the night before the exam.',
    h1: 'Three sheets for your wall', lead: 'Open one and press print. Each fits on A4 paper.',
    body: rows([
      ['./error-log-printable.html', 'A table for your mistakes', 'Write down each question you got wrong in a mock paper, and what to do next time. It has sixteen rows.', 'After each mock paper'],
      ['./30-day-study-tracker.html', 'Thirty days, thirty boxes', 'Tick what you did each day: a topic, questions with a clock, your mistakes, and sleep.', 'Every evening'],
      ['./exam-day-checklist.html', 'The night before the exam', 'What to keep ready, what to do in the morning, and how to use your first five minutes in the hall.', 'Once, and it matters']
    ]).replace('rows two', 'rows')
  });
  const sheet = (slug, name, o) => page(`downloads/${slug}.html`, { crumbs: [['Tools', 'tools/index.html'], ['Sheets to print', 'downloads/index.html'], [name]], nav: 'tools', under: `<div class="btn-row" style="margin-top:20px">${PRINT}</div>`, ...o });
  const upTo = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1)).join(''), ticks = (list) => `<ul class="ticks">${list.map((t) => `<li>${t}</li>`).join('')}</ul>`;
  const log = sheet('error-log-printable', 'Table for mistakes', {
    wide: true, title: 'Printable error log for mock papers (A4)', description: 'A blank A4 table for the questions you got wrong in mock papers: the topic, what went wrong, what to do next time, and if you solved it again.',
    h1: 'A table for your mistakes', lead: 'One row for each question that was wrong, skipped or slow. On Sunday, cover the last two columns and solve them again.',
    body: `<div class="table-wrap slide blank"><table><thead><tr><th scope="col">No.</th><th scope="col">Paper and date</th><th scope="col">Topic</th><th scope="col">Why (N, S, T, G)</th><th scope="col">What went wrong</th><th scope="col">What to do next time</th><th scope="col">Solved again</th></tr></thead><tbody>${upTo(16, (n) => `<tr><td>${n}</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`)}</tbody></table></div>
<p><strong>N</strong>: I did not know it. <strong>S</strong>: a slip, such as a sign, a unit or a word I misread. <strong>T</strong>: it took too long. <strong>G</strong>: I guessed, and it was right.</p>${links([['How to review a mock paper', '../blog/mock-test-analysis-error-log-method.html']])}`
  });
  const tracker = sheet('30-day-study-tracker', '30-day tracker', {
    wide: true, title: 'Printable 30-day study tracker (A4)', description: 'One A4 sheet with thirty boxes. Tick your study, timed questions, review of mistakes and sleep each day, and see how many days you kept the plan.',
    h1: 'Thirty days', lead: 'Write your exam and your first day on top. An empty box is not a failure. Two empty boxes in a row are a reason to make the plan smaller.',
    body: `<p class="write-in"><span>Exam</span><span>First day</span></p><div class="month">${upTo(30, (n) => `<div><strong>Day ${n}</strong>${ticks(['One topic', 'Questions by the clock', 'My mistakes', 'Seven hours of sleep'])}</div>`)}</div>${links([['30-day placement plan', '../blog/30-day-placement-aptitude-study-plan.html'], ['Study plan maker', '../tools/study-plan-generator.html']])}`
  });
  const exam = sheet('exam-day-checklist', 'Night before the exam', {
    title: 'Printable exam-day checklist (A4)', description: 'A one-page list for the night before and the morning of the exam: admit card, ID, pens, travel time, and what to do in your first five minutes.',
    h1: 'The night before the exam', lead: 'Finish the first list by 8 in the evening, so that the morning is easy.',
    body: `<div class="split even"><div><h2>Keep ready</h2>${ticks(['Admit card, two printed copies', 'The original photo ID named on the admit card, and a photocopy', 'Passport photos, if the admit card asks for them', 'Two transparent pens, blue or black, if pens are allowed', 'A clear water bottle without its label', 'Clothes that follow the dress rule: watches and metal are often not allowed'])}</div><div><h2>Evening and morning</h2>${ticks(['Look up the route, and add 45 minutes', 'Read one page of formulas, for 20 minutes and no more', 'Mute the exam groups on your phone', 'Charge the phone away from the bed', 'Eat a light breakfast that you know', 'Do not discuss the paper at the gate'])}</div></div>
<h2>First five minutes in the hall</h2>${ticks(['Test the mouse and the keyboard, and set the chair', 'Fold or divide the rough sheet into numbered boxes', 'Breathe slowly three times: in for four counts, out for six', 'Start with two easy questions', 'Leave a question that takes too long, and check the unit before you press Next'])}<p class="checked">The admit card of your exam is always right. If it says something else, follow it.</p>`
  });
  return [quiz, hub, log, tracker, exam];
}

export const referencePages = () => [...tools(), ...quizAndSheets(), ...questions(), ...comparisons(), ...wordsAndAnswers(), ...people(), ...sheets()];
