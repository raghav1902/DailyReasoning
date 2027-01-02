// The blog list and the page of one post.
import { SITE } from './site-config.mjs';
import { esc, figure, renderBreadcrumbs, breadcrumbSchema, renderFaqs, faqSchema, absUrl, trackSitemap, layout, tryBox, renderCtaBand, AUTHOR, ORG } from './templates.mjs';

const date = (iso, lang) => new Date(iso + 'T12:00:00Z').toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC', numberingSystem: 'latn' });
const T = {
  en: { home: 'Home', blog: 'Blog', short: 'In short', keep: 'Keep these', toc: 'On this page', faq: 'Questions people ask', next: 'Read next', min: 'min read', updated: 'Checked on', other: 'इसी विषय पर हिंदी में पढ़ें', by: 'By' },
  hi: { home: 'होम', blog: 'ब्लॉग', short: 'संक्षेप में', keep: 'याद रखें', toc: 'इस लेख में', faq: 'अक्सर पूछे जाने वाले प्रश्न', next: 'आगे पढ़ें', min: 'मिनट', updated: 'जाँच की तारीख', other: 'Read about this in English', by: 'लेखक:' }
};
const row = (p) => `<li><a class="row-post" href="./${p.slug}.html"${p.lang === 'hi' ? ' lang="hi"' : ''}><h3>${esc(p.title)}</h3><span class="meta">${esc(p.label)}, ${p.minutes} ${T[p.lang].min}</span></a></li>`;

// The blog is set out by what the reader needs. In each part, the first posts named here carry their drawing.
const SHELVES = [
  ['Exams', 'Choose an exam, and know its paper', 'Patterns, marks and dates, each with its source.', ['ssc-cgl-30-day-plan-with-dailyreasoning', 'ssc-chsl-rrb-group-d-ibps-sbi-clerk-guide', 'ssc-cgl-vs-ibps-po-vs-cat-aptitude-guide']],
  ['Solving', 'Solve faster, with fewer slips', 'One topic at a time, with questions worked out line by line.', ['percentage-questions-what-is-the-base', 'blood-relation-questions-family-tree-method', 'syllogism-questions-method-with-examples']],
  ['Campus tests', 'Before a campus test', 'What each company asks, and what to do after the test.', ['tcs-nqt-pattern-80-questions-100-minutes', 'pseudocode-questions-campus-tests-solved', '30-day-placement-aptitude-study-plan']],
  ['हिंदी', 'हिंदी में पढ़ें', 'हल किए हुए प्रश्न और तैयारी की योजना, सरल हिंदी में।', ['ssc-cgl-taiyari-hindi-medium', 'samay-aur-karya-bina-fraction', 'reasoning-speed-kaise-badhaye']],
  ['Study habits', 'Build a habit that lasts', 'Focus, sleep, timetables and the days that go wrong.', ['active-recall-spaced-repetition-feynman-guide', 'topper-daily-timetable-sleep-schedule-exams', 'stop-doomscrolling-while-studying']],
  ['Parents', 'For parents', 'What to check before you hand over the phone.', ['choose-learning-app-child-under-13']],
  ['About the app', 'About the app', 'What it does, what it does not do, and what it costs.', ['inside-dailyreasoning-complete-app-tour']]
];
const attrs = (p) => `data-filter-item data-lang="${p.lang}" data-cat="${p.group.toLowerCase().replace(/\W+/g, '-')}" data-search="${esc(p.search)}"`;
const spot = (p, big) => `<li class="spot${big ? ' big' : ''}" ${attrs(p)}><a href="./${p.slug}.html"${p.lang === 'hi' ? ' lang="hi"' : ''}>${big ? `<div class="smoke art">${figure(p.art)}</div>` : ''}<h3>${esc(p.title)}</h3>${big ? `<p>${esc(p.description)}</p>` : ''}<span class="meta">${p.minutes} ${T[p.lang].min}</span></a></li>`;

export function buildBlogIndex(posts) {
  const groups = [...new Set(posts.map((p) => p.group))], shelfOf = (p) => (p.lang === 'hi' ? 'हिंदी' : p.group);
  for (const p of posts) if (!SHELVES.some(([id]) => id === shelfOf(p))) throw new Error(`The blog page has no part for ${p.group}.`);
  let n = 0;
  const shelves = SHELVES.map(([id, name, text, first]) => {
    const mine = posts.filter((p) => shelfOf(p) === id);
    if (!mine.length) return '';
    const top = first.map((slug) => mine.find((p) => p.slug === slug)).filter(Boolean), list = [...new Set([...top, ...mine])];
    // The parts take turns: one large drawing with the list beside it, then two drawings side by side. A short part is one row.
    const kind = list.length < 3 ? 'short' : n++ % 2 ? 'two' : 'one', big = kind === 'two' ? 2 : 1;
    // No post is left alone on the last line.
    const fit = kind === 'one' && list.length === 6 ? ' five' : kind === 'two' && (list.length - 2) % 4 && (list.length - 2) % 3 === 0 ? ' three' : '';
    return `<section class="shelf ${kind}${fit}" data-filter-group${id === 'हिंदी' ? ' lang="hi"' : ''}><header><h2>${name}</h2><p>${text}</p></header><ul>${list.map((p, i) => spot(p, i < big)).join('')}</ul></section>`;
  }).join('\n');
  trackSitemap('blog/index.html');
  return layout({
    relPath: 'blog/index.html', depth: 1, activeNav: 'blog',
    title: 'Blog: exam patterns, methods and study habits', description: `${posts.length} posts in English and Hindi on SSC, railway, bank, CAT and campus tests: patterns checked with sources, worked examples, and study habits that last.`,
    schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Blog', url: 'blog/index.html' }]), { '@context': 'https://schema.org', '@type': 'Blog', name: 'DailyReasoning blog', url: absUrl('blog/index.html'), blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: absUrl(`blog/${p.slug}.html`), datePublished: p.published, inLanguage: p.lang === 'hi' ? 'hi-IN' : 'en-IN' })) }],
    bodyHtml: `<section class="page-hero"><div class="container"><h1>Patterns that are checked. Methods that are worked out.</h1><p class="lead">For students preparing for SSC, railway, bank, CAT and campus tests, and for parents. Facts that can change carry a source and a date.</p></div></section>
<div class="container shelves" data-filter-root>
<div class="filter-bar"><div class="chip-row" role="group" aria-label="Topic"><button type="button" class="chip active" data-filter-chip="all" aria-pressed="true">All</button>${groups.map((g) => `<button type="button" class="chip" data-filter-chip="${g.toLowerCase().replace(/\W+/g, '-')}" aria-pressed="false">${esc(g)}</button>`).join('')}</div>
<div class="seg" role="group" aria-label="Language"><button type="button" data-filter-lang="all" aria-pressed="true">Both</button><button type="button" data-filter-lang="en" aria-pressed="false">English</button><button type="button" data-filter-lang="hi" aria-pressed="false" lang="hi">हिंदी</button></div>
<input class="search-input" type="search" placeholder="Search ${posts.length} posts" aria-label="Search the posts" data-filter-search></div>
<p class="muted filter-count" data-filter-count aria-live="polite"></p>
${shelves}
<p class="empty-state" data-empty-state>No post matches. Try one word, such as SSC, TCS or focus.</p>
</div>${renderCtaBand('../', { title: 'Read one post. Then answer ten questions.', text: 'Reading shows you the method. Only practice makes it yours, and the app has new questions every time.', campaign: 'blog', art: 'book' })}`
  });
}

export function buildPost(p, posts) {
  const t = T[p.lang], hi = p.lang === 'hi', rel = `blog/${p.slug}.html`, twin = posts.find((x) => x.slug === p.twin);
  const related = posts.filter((x) => x !== p && x !== twin).map((x) => [Number(x.lang === p.lang) * 3 + Number(x.group === p.group) * 2 + Number(x.color === p.color), x]).sort((a, b) => b[0] - a[0]).slice(0, 4).map((x) => x[1]);
  const prompt = tryBox({ prefix: '../', campaign: p.slug.replace(/-/g, '_'), title: p.tryTitle, text: p.tryText, art: p.art, lang: p.lang });
  const at = Math.min(Math.max(1, Math.ceil(p.sections.length / 2)), p.sections.length);
  const toc = `<ul>${p.sections.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.heading)}</a></li>`).join('')}${p.faqs?.length ? `<li><a href="#faq">${t.faq}</a></li>` : ''}</ul>`;
  trackSitemap(rel, p.updated);
  return layout({
    relPath: rel, depth: 1, activeNav: 'blog', lang: p.lang, title: p.seoTitle || p.title, description: p.description, ogType: 'article', datePublished: p.published, dateModified: p.updated,
    alternates: twin ? [{ lang: p.lang === 'hi' ? 'hi' : 'en-IN', rel }, { lang: twin.lang === 'hi' ? 'hi' : 'en-IN', rel: `blog/${twin.slug}.html` }] : [],
    schemas: [
      breadcrumbSchema([{ name: t.home, url: 'index.html' }, { name: t.blog, url: 'blog/index.html' }, { name: p.title, url: rel }]),
      { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description, inLanguage: hi ? 'hi-IN' : 'en-IN', wordCount: p.words, datePublished: p.published, dateModified: p.updated, author: AUTHOR, publisher: ORG, mainEntityOfPage: absUrl(rel), image: `${SITE.siteUrl}/assets/images/og.png` },
      faqSchema(p.faqs)
    ],
    bodyHtml: `<section class="page-hero with-art"><div class="container"><div>${renderBreadcrumbs([{ name: t.home, href: 'index.html' }, { name: t.blog, href: 'blog/index.html' }, { name: p.label }], '../')}<h1>${esc(p.title)}</h1><p class="byline">${t.by} ${hi && !SITE.authorName ? 'DailyReasoning टीम' : esc(SITE.author)} · ${p.minutes} ${t.min} · ${t.updated} <time datetime="${p.updated}">${date(p.updated, p.lang)}</time>${twin ? ` · <a href="./${twin.slug}.html" lang="${twin.lang}">${t.other}</a>` : ''}</p></div>${figure(p.art)}</div></section>
<div class="container article-layout"><article class="prose">
<div class="quick-answer"><span class="quick-answer-label">${t.short}</span><p>${esc(p.quickAnswer)}</p></div>
<details class="toc"><summary>${t.toc}</summary>${toc}</details>
${p.sections.map((s, i) => `<section><h2 id="${esc(s.id)}">${esc(s.heading)}</h2>${s.html}</section>${i === at - 1 ? prompt : ''}`).join('\n')}
${p.takeaways?.length ? `<section class="key-takeaways tip-box"><h2>${t.keep}</h2><ul>${p.takeaways.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
${p.faqs?.length ? `<section><h2 id="faq">${t.faq}</h2>${renderFaqs(p.faqs)}</section>` : ''}
</article><aside class="side"><nav class="toc main" aria-label="${t.toc}"><h2>${t.toc}</h2>${toc}</nav></aside></div>
<section class="container related"><h2>${t.next}</h2><ul class="rows">${related.map(row).join('')}</ul></section>`
  });
}
