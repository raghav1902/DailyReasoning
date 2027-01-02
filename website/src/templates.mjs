// The parts every page is made of: the page shell, buttons, lists, questions and answers, and mock papers drawn to scale.
import { SITE } from './site-config.mjs';
import { APP, fill } from './facts.mjs';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const plain = (s = '') => String(s).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
export const words = (s) => { const t = plain(s); return t ? t.split(' ').length : 0; };
const tidy = (path) => (SITE.cleanUrls ? path.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '') : path.replace(/(^|\/)index\.html$/, '$1'));
export const absUrl = (rel) => `${SITE.siteUrl}/${tidy(rel.replace(/^\.?\//, ''))}`;
export const figure = (name) => APP.figures[name] || APP.figures.steps;

/* ---------- Where the buttons go ---------- */
// The play listing takes one "referrer" value that holds the campaign, written as an encoded query.
export const playUrl = (medium, campaign) => `https://play.google.com/store/apps/details?id=${SITE.packageId}&referrer=${encodeURIComponent(new URLSearchParams({ utm_source: 'website', utm_medium: medium, utm_campaign: campaign }).toString())}`;
const SAY = {
  en: { open: 'Open the app', play: 'Get it on Google Play', browser: 'Open in browser', soon: 'Coming soon on Google Play' },
  hi: { open: 'ऐप खोलें', play: 'Google Play से लें', browser: 'ब्राउज़र में खोलें', soon: 'Google Play पर जल्द आ रहा है' }
};
export function appLinks({ prefix, medium, campaign, cls = '', lang = 'en', label = '', soon = true }) {
  const t = SAY[lang];
  if (SITE.playLive) return `<a class="btn ${cls}" href="${esc(playUrl(medium, campaign))}" rel="noopener">${t.play}</a><a class="btn btn-secondary ${cls.replace('btn-white', '')}" href="${prefix}app/">${t.browser}</a>`;
  return `<a class="btn ${cls}" href="${prefix}app/">${label || t.open}</a>${soon ? `<span class="soon">${t.soon}</span>` : ''}`;
}
const headerLink = (prefix, campaign) => (SITE.playLive ? `<a class="btn btn-sm" href="${esc(playUrl('header', campaign))}" rel="noopener">Get <span>the </span>app</a>` : `<a class="btn btn-sm" href="${prefix}app/">Open <span>the </span>app</a>`);

/* ---------- Small parts ---------- */
export function renderBreadcrumbs(items, prefix, label = 'Breadcrumb') {
  return `<nav class="breadcrumbs" aria-label="${label}">${items.map((it, i) => (i === items.length - 1 ? `<span aria-current="page">${esc(it.name)}</span>` : `<a href="${prefix}${it.href}">${esc(it.name)}</a><span aria-hidden="true">/</span>`)).join('')}</nav>`;
}
export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, ...(it.url ? { item: absUrl(it.url) } : {}) }))
});
export const renderFaqs = (faqs = []) => (faqs.length ? `<div class="faq-list">${faqs.map((f) => `<details class="faq-item"><summary>${esc(f.q)}</summary><div class="faq-answer">${esc(f.a)}</div></details>`).join('')}</div>` : '');
export const faqSchema = (faqs = []) => (faqs.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) } : null);
export const ORG = { '@type': 'Organization', name: SITE.developer, url: `${SITE.siteUrl}/`, logo: { '@type': 'ImageObject', url: `${SITE.siteUrl}/assets/images/icon-512.png` } };
export const AUTHOR = SITE.authorName ? { '@type': 'Person', name: SITE.authorName, url: absUrl('about.html') } : { '@type': 'Organization', name: SITE.author, url: absUrl('about.html') };
export const appSchema = () => ({
  '@context': 'https://schema.org', '@type': SITE.playLive ? 'MobileApplication' : 'WebApplication',
  name: SITE.name, url: `${SITE.siteUrl}/app/`, applicationCategory: 'EducationalApplication',
  operatingSystem: SITE.playLive ? 'Android' : 'Any device with a web browser', inLanguage: ['en-IN', 'hi-IN'],
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, publisher: ORG,
  screenshot: ['home', 'question', 'mocks', 'hindi'].map((n) => `${SITE.siteUrl}/assets/images/app-${n}.webp`),
  ...(SITE.playLive ? { installUrl: `https://play.google.com/store/apps/details?id=${SITE.packageId}` } : {})
});

/* ---------- A mock paper, drawn to scale ---------- */
const SUBJECTS = [['subjects', /aware|knowledge|science|general studies|\bGK\b/i], ['visual', /technical|pseudo|office|network|literacy|program|code|computer/i], ['verbal', /english|verbal|reading|hindi|language/i], ['logic', /reason|logic|mental|puzzle|abstract|deduct|intelligence/i], ['quant', /quant|math|numer|arith|ability/i]];
// A session that mixes two subjects is named in full, so its colour is the neutral one.
const subjectOf = (name) => (/maths? and|awareness and english|mark each|marks each/i.test(name) ? 'puzzles' : SUBJECTS.find(([, re]) => re.test(name))?.[0] || 'puzzles');
export const SUBJECT_KEY = [['quant', 'Maths'], ['logic', 'Reasoning'], ['verbal', 'English'], ['subjects', 'General awareness and science'], ['visual', 'Technical']];
export function paperBar(paper, longest = 120) {
  const clocks = paper.sections.length > 1 && paper.sections.every((s) => s.minutes);
  return `<ol class="bar${clocks ? ' locked' : ''}"${longest ? ` style="width:${Math.round((paper.minutes / longest) * 1000) / 10}%"` : ''}>${paper.sections.map((s) => `<li class="seg-${subjectOf(s.name)}" style="flex:${clocks ? s.minutes : s.count}" title="${esc(s.name)}: ${s.count} questions${s.minutes ? `, ${s.minutes} minutes` : ''}"><span class="sr">${esc(s.name)}: </span>${s.count}<span class="sr"> questions${s.minutes ? `, ${s.minutes} minutes` : ''}</span></li>`).join('')}</ol>`;
}
export const paperKey = (papers) => { const used = new Set(papers.flatMap((p) => p.sections.map((s) => subjectOf(s.name)))); return `<ul class="key">${[...SUBJECT_KEY, ['puzzles', 'Mixed']].filter(([id]) => used.has(id)).map(([id, name]) => `<li class="seg-${id}">${name}</li>`).join('')}</ul>`; };
export const paperFor = { 'ssc-cgl': 'SSC CGL', 'ssc-chsl': 'SSC CHSL', 'ssc-mts': 'SSC MTS', 'ssc-gd': 'SSC GD', 'rrb-ntpc': 'RRB NTPC', 'rrb-group-d': 'RRB Group D', 'rrb-alp': 'RRB ALP', 'ibps-po': 'IBPS PO', 'ibps-clerk': 'IBPS Clerk', 'sbi-po': 'SBI PO', cat: 'CAT', 'gate-ga': 'GATE', 'tcs-nqt': 'TCS NQT', 'infosys-sp': 'Infosys Systems Engineer' };
export const paperByName = (name) => APP.papers.find((p) => p.name === name);

/* ---------- The prompt inside an article, and the last call on a page ---------- */
export function tryBox({ prefix, campaign, title, text, art = 'steps', lang = 'en' }) {
  return `<aside class="try smoke" aria-label="${lang === 'hi' ? 'ऐप में अभ्यास' : 'Practise this in the app'}"><div><p><strong>${esc(title)}</strong>${esc(text)}</p><div class="btn-row" style="margin-top:18px">${appLinks({ prefix, medium: 'article', campaign, cls: 'btn-white btn-sm', lang })}</div></div>${figure(art)}</aside>`;
}
export function renderCtaBand(prefix, { title = 'Your next question is ready.', text = 'Ten minutes is enough for ten questions. You do not need an account, and after the first visit you do not need the internet.', campaign = 'page', art = 'blocks', lang = 'en' } = {}) {
  return `<section class="last"><div class="container"><div class="smoke"><div><h2>${esc(title)}</h2><p>${esc(text)}</p><div class="btn-row">${appLinks({ prefix, medium: 'page_end', campaign, cls: 'btn-white', lang })}</div></div>${figure(art)}</div></div></section>`;
}

/* ---------- The page shell ---------- */
const NAV = [['exams', 'Exams', 'exams/index.html'], ['blog', 'Blog', 'blog/index.html'], ['formulas', 'Formula sheets', 'formulas/index.html'], ['tools', 'Tools', 'tools/index.html'], ['why', 'Why this app', 'why-dailyreasoning.html']];
const FOOT = [
  ['Prepare', [['Exam guides', 'exams/index.html'], ['Formula sheets', 'formulas/index.html'], ['Solved questions', 'questions/index.html'], ['5-question quiz', 'quiz/index.html'], ['Compare exams', 'compare/index.html'], ['Exam timings', 'benchmarks/index.html'], ['College rankings', 'rankings/iits-ranking.html']]],
  ['Read', [['All posts', 'blog/index.html'], ['हिंदी में लेख', 'blog/index.html?lang=hi'], ['Questions people ask', 'faq/index.html'], ['Word list', 'glossary/index.html'], ['Squares and tables', 'cheat-sheets/squares-cubes-tables.html'], ['Print a study tracker', 'downloads/index.html']]],
  ['For you', [['School students', 'for-students.html'], ['Campus placements', 'for-placement-prep.html'], ['SSC, bank and railways', 'for-bank-ssc-aspirants.html'], ['Seniors', 'for-seniors-brain-training.html'], ['Parents', 'blog/choose-learning-app-child-under-13.html']]],
  ['DailyReasoning', [['About', 'about.html'], ['Contact', 'contact.html'], ['Privacy', 'privacy.html'], ['Terms', 'terms.html'], ['Disclaimer', 'disclaimer.html'], ['How we check facts', 'editorial-policy.html'], ['How scores work', 'methodology.html'], ['What changed', 'changelog.html']]]
];
export const THEME_SCRIPT = "try{var t=localStorage.getItem('dr.site.theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}";
const MOON = '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';

// Titles and descriptions are cut at a word when they are too long for a search result.
const fit = (raw, max) => { const t = raw.replace(/\s+/g, ' ').trim(); if (t.length <= max) return t; const cut = t.slice(0, max - 1); return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:|&–-]+$/, '').replace(/\s+(and|or|to|of|in|for|with|the|a)$/i, ''); };
const sitemap = [], seen = { title: new Map(), description: new Map() };
export const trackSitemap = (rel, lastmod) => sitemap.push({ rel, loc: absUrl(rel), lastmod: lastmod || SITE.updatedDate });
export const sitemapEntries = () => sitemap;
export const problems = [];

export function layout({ relPath, depth = 0, activeNav = '', title, description, ogType = 'website', schemas = [], noIndex = false, datePublished = '', dateModified = '', lang = 'en', alternates = [], bodyClass = '', home = false, bodyHtml }) {
  const prefix = depth === 0 ? './' : '../'.repeat(depth), campaign = relPath.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\W+/g, '_') || 'home';
  const bare = fill(title).replace(/\s*[|·]\s*DailyReasoning\s*$/i, ''), cleanTitle = bare.length <= 44 && !/DailyReasoning/.test(bare) ? `${bare} | DailyReasoning` : fit(bare, 64), cleanDesc = fit(fill(description), 158);
  for (const [kind, value] of [['title', cleanTitle], ['description', cleanDesc]]) { if (seen[kind].has(value)) problems.push(`${relPath} has the same ${kind} as ${seen[kind].get(value)}`); seen[kind].set(value, relPath); }
  const canonical = absUrl(relPath), image = `${SITE.siteUrl}/assets/images/og.png`;
  const html = `<!doctype html>
<html lang="${lang === 'hi' ? 'hi' : 'en-IN'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${relPath === '404.html' ? `<base href="${esc(new URL(SITE.siteUrl).pathname.replace(/\/?$/, '/'))}">\n` : ''}<title>${esc(cleanTitle)}</title>
<meta name="description" content="${esc(cleanDesc)}">
<meta name="robots" content="${noIndex ? 'noindex' : 'index,follow,max-image-preview:large'}">
${noIndex ? '' : `<link rel="canonical" href="${esc(canonical)}">\n${alternates.map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${esc(absUrl(a.rel))}">`).join('\n')}`}
<meta name="theme-color" content="#eceff5" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0b0c11" media="(prefers-color-scheme: dark)">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="${lang === 'hi' ? 'hi_IN' : 'en_IN'}">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(cleanTitle)}">
<meta property="og:description" content="${esc(cleanDesc)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="DailyReasoning: a question with its answer and the method">
${datePublished ? `<meta property="article:published_time" content="${datePublished}">\n<meta property="article:modified_time" content="${dateModified || datePublished}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="${prefix}assets/images/icon.svg">
<link rel="apple-touch-icon" href="${prefix}assets/images/icon-512.png">
<link rel="alternate" type="application/rss+xml" title="DailyReasoning blog" href="${prefix}rss.xml">
<link rel="preload" href="${prefix}assets/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<script>${THEME_SCRIPT}</script>
<link rel="stylesheet" href="${prefix}assets/css/style.css">
${schemas.filter(Boolean).map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
<a class="skip-link" href="#main">${lang === 'hi' ? 'मुख्य सामग्री पर जाएँ' : 'Skip to content'}</a>
<header class="site-header"><div class="container nav-inner">
<a class="brand" href="${prefix}index.html"><img src="${prefix}assets/images/icon.svg" alt="" width="32" height="32"><span>Daily<b>Reasoning</b></span></a>
<nav class="site-nav" id="site-nav" aria-label="Main"><ul>${NAV.map(([id, label, href]) => `<li><a href="${prefix}${href}"${activeNav === id ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}<li class="nav-extra"><a href="${prefix}app/">Open the app</a></li><li class="nav-extra"><button type="button" data-theme-toggle>${MOON}Light or dark</button></li></ul></nav>
${headerLink(prefix, campaign)}
<button class="icon-btn theme-btn" type="button" data-theme-toggle aria-label="Change between light and dark">${MOON}</button>
<button class="icon-btn menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg></button>
</div></header>
<main id="main"${lang === 'hi' ? ' lang="hi"' : ''}>${bodyHtml}</main>
<footer class="site-footer"><div class="container">
<div class="footer-grid"><div><a class="brand" href="${prefix}index.html"><img src="${prefix}assets/images/icon.svg" alt="" width="32" height="32" loading="lazy"><span>Daily<b>Reasoning</b></span></a><p class="footer-about">Aptitude, reasoning and general awareness practice by ${SITE.developer}, in English and Hindi.${SITE.supportEmail ? ` <a href="mailto:${esc(SITE.supportEmail)}">${esc(SITE.supportEmail)}</a>` : ''}</p></div>
${FOOT.map(([name, links]) => `<nav aria-label="${name}"><h2>${name}</h2><ul>${links.map(([label, href]) => `<li><a href="${prefix}${href}"${/[\u0900-\u097f]/.test(label) ? ' lang="hi"' : ''}>${label}</a></li>`).join('')}</ul></nav>`).join('\n')}</div>
<div class="footer-end"><span>© ${SITE.copyrightYear} ${SITE.developer}</span><span>Not connected to SSC, RRB, IBPS, TCS or any other exam body or company.</span></div>
</div></footer>
<script src="${prefix}assets/js/site.js" defer></script>
</body>
</html>
`;
  return finish(html, home);
}

// A table with long cells is stacked on a phone: the first cell names the row and the other cells carry their column name.
// A table of numbers keeps its columns and can be moved sideways.
function phoneTable(table) {
  const cells = (row) => [...row.matchAll(/<(t[dh])\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => plain(m[2]));
  const heads = cells(table.match(/<thead[\s\S]*?<\/thead>/)?.[0] || ''), rows = [...(table.match(/<tbody[\s\S]*<\/tbody>/)?.[0] || '').matchAll(/<tr\b[\s\S]*?<\/tr>/g)].map((m) => m[0]);
  const wide = heads.reduce((n, h, i) => n + Math.min(15, Math.max(h.length, ...rows.map((r) => (cells(r)[i] || '').length))) + 2, 0);
  const even = !/(colspan|rowspan)=/.test(table) && rows.every((r) => cells(r).length === heads.length);
  if (!heads.length || !even || heads.length > 7 || wide <= 40) return `<div class="table-wrap${wide > 40 || !even ? ' slide' : ''}" tabindex="0" role="region" aria-label="Table">${table}`;
  const body = table.replace(/<tbody[\s\S]*<\/tbody>/, (b) => b.replace(/<tr\b[\s\S]*?<\/tr>/g, (r) => { let i = -1; const lone = heads.length > 3 && cells(r).slice(1).filter(Boolean).length === 1; return r.replace(/<(t[dh])\b([^>]*)>([\s\S]*?)<\/\1>/g, (_, tag, attr, html) => { i++; return i === 0 ? `<th scope="row"${attr.replace(/\s*scope="[^"]*"/, '')}>${html}</th>` : plain(html) && !lone ? `<${tag}${attr.replace(/\s*data-l="[^"]*"/, '')} data-l="${esc(heads[i])}">${html}</${tag}>` : `<${tag}${attr}>${plain(html) ? html : ''}</${tag}>`; }); }));
  return `<div class="table-wrap stack">${body}`;
}

/* Older page templates carry labels above headings, fixed widths and .html links. They are cleaned here in one place. */
function finish(html, home) {
  let out = fill(html)
    .replace(/<span class="eyebrow"[^>]*>[\s\S]*?<\/span>/g, '')
    .replace(/(<section class="page-hero"[\s\S]*?<\/section>)/, (hero) => hero.replace(/<span class="card-tag[^"]*"[^>]*>[\s\S]*?<\/span>/g, ''))
    .replace(/class="container" style="max-width:\s*\d+px;?"/g, 'class="container narrow"')
    .replace(/<p class="muted" style="font-size:0\.\d+rem[^"]*"/g, '<p class="muted"')
    .replace(/\n{2,}/g, '\n');
  if (!home) out = out.replace(/<div class="table-wrap">(\s*<table[\s\S]*?<\/table>)/g, (_, table) => phoneTable(table));
  if (SITE.cleanUrls) out = out.replace(/(<a\b[^>]*?\shref=")(\.{1,2}\/[^"#?]*?)(?:(index)|([^"/#?]+))\.html((?:[?#][^"]*)?")/g, (_, a, dir, index, page, end) => a + dir + (index ? '' : page) + end);
  return out;
}
