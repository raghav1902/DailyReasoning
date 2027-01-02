// Exam guides and formula sheets.
import { EXAMS as A } from './exams-data.mjs';
import { EXAMS_MORE } from './exams-more.mjs';
import { EXAMS_EXTRA } from './exams-extra.mjs';
import { FORMULA_GROUPS } from './formulas-data.mjs';
import { SITE } from './site-config.mjs';
import { askBlock } from './ask.mjs';
import { esc, renderBreadcrumbs, breadcrumbSchema, renderFaqs, faqSchema, absUrl, trackSitemap, layout, tryBox, renderCtaBand, AUTHOR, ORG, paperBar, paperKey, paperFor, paperByName } from './templates.mjs';

export const EXAMS = [...A, ...EXAMS_MORE, ...EXAMS_EXTRA];
export { FORMULA_GROUPS };
const CATS = [['government', 'Government'], ['banking', 'Banking'], ['railways', 'Railways'], ['placement', 'Campus tests'], ['management', 'MBA'], ['engineering', 'Engineering'], ['defence', 'Defence'], ['university', 'University']];
const ART = { government: 'mountain', banking: 'coins', railways: 'train', placement: 'computer', management: 'scales', engineering: 'algebra', defence: 'signpost', university: 'book' };
// What a visitor can try on the guide: topics that are really in that exam.
const ASK = { government: ['ga', 'percent', 'series'], railways: ['ga', 'percent', 'series'], banking: ['percent', 'series', 'syllogism'], placement: ['series', 'percent', 'coding'], management: ['percent', 'syllogism', 'series'], engineering: ['series', 'percent', 'syllogism'], defence: ['ga', 'percent', 'coding'], university: ['ga', 'percent', 'coding'] };
// Exams that the same person often prepares for, nearest first.
const NEAR = [['ssc-cgl', 'ssc-chsl', 'rrb-ntpc', 'ssc-mts', 'ssc-gd', 'ibps-clerk'], ['ssc-chsl', 'ssc-cgl', 'ssc-mts', 'rrb-ntpc', 'ssc-gd', 'ibps-clerk'], ['ssc-mts', 'ssc-chsl', 'ssc-gd', 'rrb-group-d', 'ssc-cgl'], ['ssc-gd', 'ssc-mts', 'ssc-chsl', 'rrb-group-d', 'ssc-cgl'], ['rrb-ntpc', 'rrb-group-d', 'ssc-chsl', 'ssc-cgl', 'rrb-alp'], ['rrb-group-d', 'rrb-ntpc', 'rrb-alp', 'ssc-gd', 'ssc-mts'], ['rrb-alp', 'rrb-ntpc', 'rrb-group-d', 'ssc-cgl'], ['ibps-po', 'sbi-po', 'ibps-clerk', 'sbi-clerk', 'lic-aao', 'ssc-cgl'], ['sbi-po', 'ibps-po', 'sbi-clerk', 'ibps-clerk', 'lic-aao'], ['ibps-clerk', 'sbi-clerk', 'ibps-po', 'sbi-po', 'ssc-chsl'], ['sbi-clerk', 'ibps-clerk', 'sbi-po', 'ibps-po', 'ssc-chsl'], ['lic-aao', 'ibps-po', 'sbi-po', 'ssc-cgl'], ['cat', 'xat', 'snap', 'nmat'], ['xat', 'cat', 'snap', 'nmat'], ['nmat', 'snap', 'cat', 'xat'], ['snap', 'nmat', 'cat', 'xat'], ['ipmat', 'cuet-gat', 'clat', 'cat'], ['tcs-nqt', 'infosys-sp', 'gate-cs-vs-da', 'gate-ga'], ['infosys-sp', 'tcs-nqt', 'gate-cs-vs-da'], ['gate-ga', 'gate-cs-vs-da', 'tcs-nqt', 'cat'], ['gate-cs-vs-da', 'gate-ga', 'tcs-nqt', 'infosys-sp'], ['upsc-csat', 'state-pcs-overview', 'cds', 'ssc-cgl'], ['state-pcs-overview', 'upsc-csat', 'ssc-cgl', 'cds'], ['nda', 'cds', 'afcat', 'cuet-gat'], ['cds', 'afcat', 'nda', 'upsc-csat'], ['afcat', 'cds', 'nda', 'ssc-cgl'], ['cuet-gat', 'clat', 'ipmat', 'cuet-pg', 'nda'], ['clat', 'cuet-gat', 'ipmat'], ['cuet-pg', 'cuet-gat', 'cat', 'gate-ga']];
const day = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const chips = (list) => `<div class="chip-row" role="group" aria-label="Filter"><button type="button" class="chip active" data-filter-chip="all" aria-pressed="true">All</button>${list.map(([id, name]) => `<button type="button" class="chip" data-filter-chip="${id}" aria-pressed="false">${name}</button>`).join('')}</div>`;

export function buildExamIndex() {
  trackSitemap('exams/index.html');
  return layout({
    relPath: 'exams/index.html', depth: 1, activeNav: 'exams', title: `Exam patterns for ${EXAMS.length} Indian exams`, description: `Questions, marks, minutes and negative marking for ${EXAMS.length} exams, including SSC CGL, RRB, IBPS PO, CAT and TCS NQT. Each guide links its source.`,
    schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Exams', url: 'exams/index.html' }])],
    bodyHtml: `<section class="page-hero"><div class="container">${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Exams' }], '../')}<h1>Know the paper before you practise for it</h1><p class="lead">Questions, marks, minutes and the penalty for a wrong answer, for ${EXAMS.length} exams. Patterns change, so each guide says when it was checked and links the source.</p></div></section>
<section class="section-tight" data-filter-root><div class="container"><div class="filter-bar">${chips(CATS)}<input class="search-input" type="search" placeholder="Search, for example CGL" aria-label="Search exams" data-filter-search></div><p class="muted filter-count" data-filter-count aria-live="polite"></p>
<div class="table-wrap stack"><table><thead><tr><th scope="col">Exam</th><th scope="col">Questions and marks</th><th scope="col">Time</th><th scope="col">Wrong answer</th><th scope="col">Pace</th></tr></thead><tbody>${EXAMS.map((e) => `<tr data-filter-item data-cat="${e.category}" data-search="${esc(`${e.name} ${e.fullName} ${e.categoryLabel} ${e.keywords}`)}"><th scope="row"><a href="./${e.slug}.html">${esc(e.name)}</a></th><td data-l="Paper">${esc(e.questionsMarks)}</td><td data-l="Time">${esc(e.duration)}</td><td data-l="Wrong answer">${esc(e.negativeMarking)}</td><td data-l="Pace">${esc(e.avgTime)}</td></tr>`).join('')}</tbody></table></div>
<p class="empty-state" data-empty-state>No exam matches. Try the short name, such as RRB or CAT.</p></div></section>${renderCtaBand('../', { title: 'Now sit one of them.', text: '{{paperMocks}} full papers are in the app, with the sections, time and marks of the exam.', campaign: 'exams', art: 'clock' })}`
  });
}

// A post that goes further than the guide.
const MORE = {
  'ssc-cgl': 'For a plan by day, read <a href="../blog/ssc-cgl-30-day-plan-with-dailyreasoning.html">SSC CGL Tier 1 in 30 days</a>, or the one <a href="../blog/ssc-cgl-taiyari-hindi-medium.html" lang="hi">हिंदी माध्यम के लिए</a>.',
  'tcs-nqt': 'For the time on each question, read <a href="../blog/tcs-nqt-pattern-80-questions-100-minutes.html">80 questions, 100 minutes</a>.',
  'infosys-sp': 'Not sure which test you have? Read <a href="../blog/infosys-systems-engineer-vs-specialist-programmer.html">Systems Engineer or Specialist Programmer</a>.'
};
export function buildExam(e) {
  const rel = `exams/${e.slug}.html`, paper = paperByName(paperFor[e.slug]), others = (NEAR.find((f) => f[0] === e.slug) || []).filter((s) => s !== e.slug).slice(0, 5).map((s) => EXAMS.find((x) => x.slug === s)).filter(Boolean);
  const head = `${e.name} exam pattern, syllabus and how to prepare`, campaign = `exam_${e.slug.replace(/-/g, '_')}`, clocks = paper && paper.sections.length > 1 && paper.sections.every((s) => s.minutes);
  const prompt = paper
    ? tryBox({ prefix: '../', campaign, title: `Sit the ${paper.name} paper`, text: `${paper.questions} questions in ${paper.minutes} minutes, with the marks of the exam${clocks ? ' and a clock for each section' : ''}.${paper.sections.length > 1 ? ' You get a result by section at the end.' : ''}`, art: 'clock' })
    : tryBox({ prefix: '../', campaign, title: 'Practise the aptitude part', text: 'The app does not have a full paper for this exam. It has lessons and questions for the maths, reasoning and English in it.', art: ART[e.category] });
  trackSitemap(rel, e.checked);
  return layout({
    relPath: rel, depth: 1, activeNav: 'exams', title: e.seoTitle, description: e.description, ogType: 'article', datePublished: '2026-12-28', dateModified: e.checked || SITE.updatedDate,
    schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Exams', url: 'exams/index.html' }, { name: e.name, url: rel }]), { '@context': 'https://schema.org', '@type': 'Article', headline: head, description: e.description, inLanguage: 'en-IN', datePublished: '2026-12-28', dateModified: e.checked || SITE.updatedDate, author: AUTHOR, publisher: ORG, mainEntityOfPage: absUrl(rel), image: `${SITE.siteUrl}/assets/images/og.png` }, faqSchema(e.faqs)],
    bodyHtml: `<section class="page-hero"><div class="container">${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Exams', href: 'exams/index.html' }, { name: e.name }], '../')}<h1>${esc(head)}</h1><p class="lead">${esc(e.fullName)}</p></div></section>
<div class="container article-layout"><article class="prose">
<div class="quick-answer"><span class="quick-answer-label">In short</span><p>${esc(e.quickAnswer)}</p></div>
${paper ? `<figure class="scale"><figcaption class="checked">${esc(paper.name)}: ${paper.questions} questions in ${paper.minutes} minutes, drawn to scale</figcaption>${paperBar(paper, 0)}${paperKey([paper])}</figure>` : ''}
<dl class="exam-facts"><div><dt>Time</dt><dd>${esc(e.duration)}</dd></div><div><dt>Questions and marks</dt><dd>${esc(e.questionsMarks)}</dd></div><div><dt>Wrong answer</dt><dd>${esc(e.negativeMarking)}</dd></div><div><dt>Pace</dt><dd>${esc(e.avgTime)}</dd></div></dl>
<section><h2 id="pattern">Pattern by section</h2><div class="table-wrap stack"><table><thead><tr><th scope="col">Section</th><th scope="col">Questions</th><th scope="col">Marks</th><th scope="col">Time</th></tr></thead><tbody>${e.sections.map((s) => `<tr><th scope="row">${esc(s.name)}</th><td data-l="Questions">${esc(s.questions)}</td><td data-l="Marks">${esc(s.marks)}</td><td data-l="Time">${esc(s.time)}</td></tr>`).join('')}</tbody></table></div><p><strong>Stages:</strong> ${esc(e.stages)}</p>
<p class="checked">${e.checked ? `Checked on ${day(e.checked)} against ` : 'Source: '}${e.source ? `<a href="${esc(e.source.url)}" target="_blank" rel="noopener">${esc(e.source.name)}</a>. ` : ''}Dates and rules can change. Confirm on <a href="${esc(e.officialUrl)}" target="_blank" rel="noopener">${esc(new URL(e.officialUrl).hostname.replace(/^www\./, ''))}</a> before you apply.</p></section>
<section><h2 id="syllabus">What to study first</h2><ul>${e.highWeightage.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></section>
<section><h2 id="try">Try a question of this kind</h2><p>These are our own questions on topics in this exam. They are not from a previous paper.</p>${askBlock({ prefix: '../', topics: ASK[e.category], start: EXAMS.indexOf(e) + 1 })}</section>
<section><h2 id="strategy">How to prepare</h2><p>${esc(e.strategy)}</p><p>Keep the <a href="../formulas/index.html">formula sheets</a> open for the first month, and read <a href="../blog/best-topics-to-cover-before-exams.html">which topics to cover first</a>.${MORE[e.slug] ? ` ${MORE[e.slug]}` : ''}</p></section>
${prompt}
<section><h2 id="faq">Questions people ask</h2>${renderFaqs(e.faqs)}</section>
</article><aside class="side"><nav class="toc main" aria-label="On this page"><h2>On this page</h2><ul><li><a href="#pattern">Pattern by section</a></li><li><a href="#syllabus">What to study first</a></li><li><a href="#try">Try a question</a></li><li><a href="#strategy">How to prepare</a></li><li><a href="#faq">Questions people ask</a></li></ul></nav><nav class="toc" aria-label="Other exams"><h2>Other exams</h2><ul>${others.map((o) => `<li><a href="./${o.slug}.html">${esc(o.name)}</a></li>`).join('')}</ul></nav></aside></div>`
  });
}

/* ---------- Formula sheets ---------- */
const sheet = (s, cat) => `<article class="formula-sheet-card" id="${esc(s.chapter)}" data-filter-item data-cat="${cat}" data-search="${esc(`${s.title} ${s.chapter} ${s.entries.map((x) => `${x.name} ${x.expr} ${x.tip}`).join(' ')}`)}"><h2>${esc(s.title)}</h2>${s.entries.map((x) => `<div class="formula-row"><div class="formula-name">${esc(x.name)}</div><div class="formula-expr">${esc(x.expr)}</div><button type="button" class="copy-btn" data-copy-formula="${esc(x.expr)}" aria-label="Copy ${esc(x.name)}">Copy</button><p class="formula-tip">${esc(x.tip)}</p></div>`).join('')}${s.shortcut ? `<p class="formula-note"><strong>Shortcut:</strong> ${esc(s.shortcut)}</p>` : ''}${s.trap ? `<p class="formula-note"><strong>Common mistake:</strong> ${esc(s.trap)}</p>` : ''}</article>`;
const LR = (name, url, text) => ({ '@context': 'https://schema.org', '@type': 'LearningResource', name, description: text, isAccessibleForFree: true, url: absUrl(url) });
const LAST = { title: 'A formula stays when you use it.', text: 'Each of these chapters has a lesson in the app, with worked examples and new questions every time.', campaign: 'formulas', art: 'algebra' };

export function buildFormulaIndex() {
  const all = FORMULA_GROUPS.flatMap((g) => g.sheets.map((s) => [s, g.color])), text = `${all.length} formula sheets for maths, reasoning, English grammar and data questions. Search a formula, copy it, or print the page for your wall.`;
  trackSitemap('formulas/index.html');
  return layout({
    relPath: 'formulas/index.html', depth: 1, activeNav: 'formulas', title: 'Aptitude and reasoning formula sheets to print', description: text,
    schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Formula sheets', url: 'formulas/index.html' }]), LR('Aptitude and reasoning formula sheets', 'formulas/index.html', text)],
    bodyHtml: `<section class="page-hero"><div class="container">${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Formula sheets' }], '../')}<h1>Every formula on one page</h1><p class="lead">${all.length} chapters. Search for a formula, copy it, or print the page.</p><p style="margin:18px 0 0">${FORMULA_GROUPS.map((g) => `<a class="more" style="margin-right:26px" href="./${g.slug}.html">${esc(g.shortTitle)}</a>`).join('')}</p></div></section>
<section class="section-tight" data-filter-root><div class="container"><div class="filter-bar">${chips([['quant', 'Maths'], ['logic', 'Reasoning'], ['verbal', 'English'], ['visual', 'Data and shapes']])}<input class="search-input" type="search" placeholder="Search, for example interest" aria-label="Search formulas" data-filter-search></div><p class="muted filter-count" data-filter-count aria-live="polite"></p>${all.map(([s, c]) => sheet(s, c)).join('')}<p class="empty-state" data-empty-state>No formula matches. Try percentage, clock or cube.</p></div></section>${renderCtaBand('../', LAST)}`
  });
}
export function buildFormulaGroup(g, i) {
  const rel = `formulas/${g.slug}.html`, topics = { quant: ['percent'], logic: ['series', 'coding', 'syllogism'] }[g.color];
  trackSitemap(rel);
  return layout({
    relPath: rel, depth: 1, activeNav: 'formulas', title: g.seoTitle, description: g.description,
    schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Formula sheets', url: 'formulas/index.html' }, { name: g.shortTitle, url: rel }]), LR(g.title, rel, g.description)],
    bodyHtml: `<section class="page-hero"><div class="container">${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Formula sheets', href: 'formulas/index.html' }, { name: g.shortTitle }], '../')}<h1>${esc(g.title)}</h1><p class="lead">${esc(g.description)}</p><button type="button" class="btn btn-sm" data-print-page>Print or save as PDF</button></div></section>
<div class="container article-layout"><div>${g.anchorTable ? `<section><h2 id="anchor-table">${esc(g.anchorTable.heading)}</h2><div class="table-wrap tight"><table><thead><tr>${g.anchorTable.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${g.anchorTable.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>` : ''}${g.sheets.map((s) => sheet(s, g.color)).join('')}${topics ? `<section style="margin-top:40px"><h2 style="margin-bottom:18px">Use one now</h2>${askBlock({ prefix: '../', topics, start: 5 + i })}</section>` : ''}</div>
<aside class="side"><nav class="toc main" aria-label="Chapters"><h2>Chapters</h2><ul>${g.sheets.map((s) => `<li><a href="#${esc(s.chapter)}">${esc(s.title)}</a></li>`).join('')}</ul></nav></aside></div>`
  });
}
