import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from './site-config.mjs';
import { BLOGS_PART_1 } from './blogs-part1.mjs';
import { BLOGS_PART_2 } from './blogs-part2.mjs';
import { BLOGS_PART_3 } from './blogs-part3.mjs';
import { BLOGS_PART_4 } from './blogs-part4.mjs';
import { BLOGS_PART_5 } from './blogs-part5.mjs';
import { BLOGS_PART_6 } from './blogs-part6.mjs';
import { BLOGS_PART_7 } from './blogs-part7.mjs';
import { BLOG_DEPTH_1 } from './blog-depth-1.mjs';
import { BLOG_DEPTH_2 } from './blog-depth-2.mjs';
import { BLOG_DEPTH_3 } from './blog-depth-3.mjs';
import { BLOG_DEPTH_4 } from './blog-depth-4.mjs';
import { BLOG_DEPTH_EXTRA_A } from './blog-depth-extra-a.mjs';
import { BLOG_DEPTH_EXTRA_B } from './blog-depth-extra-b.mjs';
import { BLOG_DEPTH_TOPUP } from './blog-depth-topup.mjs';
import { BLOG_DEPTH_NEW5 } from './blog-depth-new5.mjs';
import { EXAMS as BASE_EXAMS } from './exams-data.mjs';
import { EXAMS_MORE } from './exams-more.mjs';
import { EXAMS_EXTRA } from './exams-extra.mjs';
import { FORMULA_GROUPS } from './formulas-data.mjs';
import { buildAllExtras } from './build-extras.mjs';
import { buildRankingsAndWhy } from './rankings-pages.mjs';
import { buildMorePages } from './more-pages.mjs';
import { buildFinalPages } from './final-pages.mjs';

const EXAMS = [...BASE_EXAMS, ...EXAMS_MORE, ...EXAMS_EXTRA];

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const DEPTH_MAP = { ...BLOG_DEPTH_1, ...BLOG_DEPTH_2, ...BLOG_DEPTH_3, ...BLOG_DEPTH_4 };
const DEPTH_EXTRA = { ...BLOG_DEPTH_EXTRA_A, ...BLOG_DEPTH_EXTRA_B };
const stripHtml = (s = '') => s.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const wordCount = (s = '') => { const t = stripHtml(s); return t ? t.split(' ').length : 0; };

const BLOGS = [...BLOGS_PART_1, ...BLOGS_PART_2, ...BLOGS_PART_3, ...BLOGS_PART_4, ...BLOGS_PART_5, ...BLOGS_PART_6, ...BLOGS_PART_7].map((b) => {
  const extra = DEPTH_MAP[b.slug];
  const extra2 = DEPTH_EXTRA[b.slug];
  const extra3 = BLOG_DEPTH_TOPUP[b.slug];
  const extra4 = BLOG_DEPTH_NEW5[b.slug];
  const merged = {
    ...b,
    sections: [...b.sections, ...(extra?.sections || []), ...(extra2?.sections || []), ...(extra3?.sections || []), ...(extra4?.sections || [])],
    faqs: [...(b.faqs || []), ...(extra?.faqs || []), ...(extra2?.faqs || []), ...(extra3?.faqs || []), ...(extra4?.faqs || [])]
  };
  const words =
    wordCount(merged.title) +
    wordCount(merged.quickAnswer) +
    (merged.takeaways || []).reduce((n, x) => n + wordCount(x), 0) +
    (merged.sections || []).reduce((n, s) => n + wordCount(s.heading) + wordCount(s.html), 0) +
    (merged.faqs || []).reduce((n, f) => n + wordCount(f.q) + wordCount(f.a), 0);
  return {
    ...merged,
    wordCount: words,
    readTime: `${Math.max(5, Math.ceil(words / 220))} min read`
  };
});
const allSitemapEntries = [];

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function absUrl(relPath) {
  const clean = relPath.replace(/^\.?\//, '').replace(/index\.html$/, '');
  return clean ? `${SITE.siteUrl}/${clean}` : `${SITE.siteUrl}/`;
}

function trackSitemap(relPath, lastmod, changefreq, priority) {
  allSitemapEntries.push({ loc: absUrl(relPath), lastmod: lastmod || SITE.updatedDate, changefreq, priority });
}

async function writePage(relPath, html) {
  const fullPath = path.join(ROOT, relPath);
  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, html, 'utf8');
}

function checkIcon() {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
}

function renderFaqs(faqs = []) {
  if (!faqs.length) return '';
  return `<div class="faq-list">${faqs
    .map(
      (f) => `<details class="faq-item">
        <summary>${esc(f.q)}</summary>
        <div class="faq-answer">${esc(f.a)}</div>
      </details>`
    )
    .join('\n')}</div>`;
}

function faqSchema(faqs = []) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };
}

function breadcrumbSchema(items, prefix) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url ? absUrl(it.url) : undefined
    }))
  };
}

function renderBreadcrumbs(items, prefix) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">${items
    .map((it, idx) =>
      idx === items.length - 1
        ? `<span aria-current="page">${esc(it.name)}</span>`
        : `<a href="${prefix}${it.href}">${esc(it.name)}</a><span aria-hidden="true">/</span>`
    )
    .join('')}</nav>`;
}

function fitTitle(raw = '', max = 60) {
  let t = String(raw).replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const noBrand = t.replace(/\s*[|·—-]\s*DailyReasoning\s*$/i, '').trim();
  if (noBrand.length <= max && noBrand.length >= 24) return noBrand;
  const noParen = noBrand.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+([:,;])/g, '$1').replace(/\s+/g, ' ').trim();
  if (noParen.length <= max && noParen.length >= 24) return noParen;
  let cut = noParen.slice(0, max - 1);
  const sep = Math.max(cut.lastIndexOf(' — '), cut.lastIndexOf(' – '), cut.lastIndexOf(': '), cut.lastIndexOf(' | '));
  if (sep >= 28) return cut.slice(0, sep).trim();
  const sp = cut.lastIndexOf(' ');
  if (sp >= 28) cut = cut.slice(0, sp);
  return cut.replace(/[\s,;:|\-—&]+$/, '').replace(/\s+(and|or|to|of|in|for|with|the|a|an|vs|is|on|at)$/i, '').trim();
}

function fitDescription(raw = '', max = 158) {
  const d = String(raw).replace(/\s+/g, ' ').trim();
  if (d.length <= max) return d;
  const head = d.slice(0, max);
  const lastPeriod = head.lastIndexOf('. ');
  if (lastPeriod >= 100) return head.slice(0, lastPeriod + 1).trim();
  const sp = head.slice(0, max - 1).lastIndexOf(' ');
  let out = (sp >= 80 ? head.slice(0, sp) : head.slice(0, max - 1)).replace(/[\s,;:|\-—&]+$/, '');
  out = out.replace(/\s+(and|or|to|of|in|for|with|the|a|an|plus|via)$/i, '').trim();
  return out.endsWith('.') ? out : `${out}.`;
}

function extractHowToSteps(blog) {
  if (blog.howToSteps?.length) return blog.howToSteps;
  const olRegex = /<ol[^>]*>([\s\S]*?)<\/ol>/gi;
  for (const s of blog.sections || []) {
    let m;
    while ((m = olRegex.exec(s.html || '')) !== null) {
      const items = [...m[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((li) => stripHtml(li[1]).trim()).filter((x) => x.length >= 20);
      if (items.length >= 3 && items.length <= 8) {
        return items.map((txt, idx) => {
          const colon = txt.indexOf(':');
          const name = colon > 3 && colon <= 48 ? txt.slice(0, colon).trim() : `Step ${idx + 1}`;
          return { name, text: txt };
        });
      }
    }
  }
  return null;
}

function layout({
  relPath,
  depth = 0,
  activeNav = '',
  title,
  description,
  keywords = '',
  ogType = 'website',
  schemas = [],
  showProgress = false,
  noIndex = false,
  datePublished = '',
  dateModified = '',
  bodyHtml
}) {
  const prefix = depth === 0 ? './' : '../'.repeat(depth);
  const canonical = absUrl(relPath);
  const ogImg = `${SITE.siteUrl}/assets/images/og-banner.png`;
  const cleanTitle = fitTitle(title, 60);
  const cleanDesc = fitDescription(description, 158);
  const hasSpeakable = schemas.some((s) => s && (s.speakable || s['@type'] === 'BlogPosting' || s['@type'] === 'Article'));
  const finalSchemas = [...schemas.filter(Boolean)];
  if (!noIndex && !hasSpeakable) {
    finalSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: cleanTitle,
      url: canonical,
      inLanguage: 'en-IN',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.quick-answer', '.lead'] }
    });
  }
  const schemaTags = finalSchemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n  ');

  const navItems = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'blog', label: 'Blog', href: 'blog/index.html' },
    { id: 'exams', label: 'Exams', href: 'exams/index.html' },
    { id: 'formulas', label: 'Formulas', href: 'formulas/index.html' },
    { id: 'tools', label: 'Tools', href: 'tools/index.html' },
    { id: 'about', label: 'About', href: 'about.html' }
  ];

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${esc(cleanTitle)}</title>
  <meta name="description" content="${esc(cleanDesc)}">
  ${keywords ? `<meta name="keywords" content="${esc(keywords)}">` : ''}
  <meta name="author" content="${esc(SITE.developer)}">
  <meta name="robots" content="${noIndex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large,max-snippet:-1'}">
  <link rel="canonical" href="${esc(canonical)}">
  <meta name="theme-color" content="#2b3bff" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0b1020" media="(prefers-color-scheme: dark)">
  <meta property="og:site_name" content="${esc(SITE.name)}">
  <meta property="og:locale" content="en_IN">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:title" content="${esc(cleanTitle)}">
  <meta property="og:description" content="${esc(cleanDesc)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(ogImg)}">
  <meta property="og:image:width" content="1024">
  <meta property="og:image:height" content="500">
  <meta property="og:image:alt" content="${esc(SITE.name)} — Aptitude, Logic Puzzles & Exam Guides">
  ${ogType === 'article' && datePublished ? `<meta property="article:published_time" content="${esc(datePublished)}">` : ''}
  ${ogType === 'article' && dateModified ? `<meta property="article:modified_time" content="${esc(dateModified)}">` : ''}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(cleanTitle)}">
  <meta name="twitter:description" content="${esc(cleanDesc)}">
  <meta name="twitter:image" content="${esc(ogImg)}">
  <meta name="twitter:image:alt" content="${esc(SITE.name)} — Aptitude, Logic Puzzles & Exam Guides">
  <link rel="icon" type="image/svg+xml" href="${prefix}assets/images/icon.svg">
  <link rel="apple-touch-icon" href="${prefix}assets/images/icon-512.png">
  <link rel="alternate" type="application/rss+xml" title="${esc(SITE.name)} Blog RSS" href="${prefix}rss.xml">
  <link rel="preload" href="${prefix}assets/fonts/rethink-sans.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${prefix}assets/css/style.css">
  ${schemaTags}
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to content</a>
  ${showProgress ? '<div class="read-progress" aria-hidden="true"><div class="read-progress-fill"></div></div>' : ''}
  <header class="site-header">
    <div class="container nav-inner">
      <a class="brand" href="${prefix}index.html">
        <img src="${prefix}assets/images/icon.svg" alt="${esc(SITE.name)} logo" width="36" height="36">
        <span><span class="brand-daily">Daily</span><span class="brand-reasoning">Reasoning</span></span>
      </a>
      <nav aria-label="Primary">
        <ul class="nav-links" data-nav-links>
          ${navItems
            .map((it) => `<li><a href="${prefix}${it.href}"${activeNav === it.id ? ' class="active" aria-current="page"' : ''}>${it.label}</a></li>`)
            .join('\n          ')}
        </ul>
      </nav>
      <div class="nav-actions">
        <button class="icon-btn" type="button" data-theme-toggle aria-label="Toggle dark mode"></button>
        <a class="btn btn-primary btn-sm nav-cta-desktop" href="${SITE.playStoreUrl}" target="_blank" rel="noopener">Get the App</a>
        <button class="icon-btn menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-label="Toggle navigation menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>
  </header>

  <main id="main-content">
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand" href="${prefix}index.html" style="margin-bottom:12px">
            <img src="${prefix}assets/images/icon.svg" alt="${esc(SITE.name)} logo" width="32" height="32">
            <span><span class="brand-daily">Daily</span><span class="brand-reasoning">Reasoning</span></span>
          </a>
          <p class="muted" style="font-size:0.92rem;max-width:34ch">Aptitude, logic puzzles, exam-pattern mocks, and printable formula sheets by <strong>${esc(SITE.developer)}</strong>. ${esc(SITE.tagline)}</p>
        </div>
        <div class="footer-col">
          <h3>Study Guides</h3>
          <ul>
            <li><a href="${prefix}blog/index.html">All ${BLOGS.length} Study Blogs</a></li>
            <li><a href="${prefix}blog/how-to-focus-more-on-exams.html">How to Focus on Exams</a></li>
            <li><a href="${prefix}blog/how-to-save-time-in-competitive-exams.html">How to Save Time in Exams</a></li>
            <li><a href="${prefix}blog/best-websites-for-campus-placements.html">Best Placement Websites</a></li>
            <li><a href="${prefix}blog/best-topics-to-cover-before-exams.html">Top Topics Before Exams</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Exams &amp; Tools</h3>
          <ul>
            <li><a href="${prefix}exams/index.html">All ${EXAMS.length} Exam Guides</a></li>
            <li><a href="${prefix}tools/index.html">Interactive Calculators</a></li>
            <li><a href="${prefix}quiz/index.html">4-Min Timed Mini-Quiz</a></li>
            <li><a href="${prefix}downloads/index.html">Printable Trackers</a></li>
            <li><a href="${prefix}questions/index.html">Solved MCQ Packs (158)</a></li>
            <li><a href="${prefix}compare/index.html">Comparisons Hub</a></li>
            <li><a href="${prefix}glossary/index.html">Aptitude Glossary</a></li>
            <li><a href="${prefix}benchmarks/index.html">Exam Benchmarks</a></li>
            <li><a href="${prefix}rankings/iits-ranking.html">IITs NIRF Ranking</a></li>
            <li><a href="${prefix}rankings/nits-ranking.html">NITs NIRF Ranking</a></li>
            <li><a href="${prefix}rankings/iims-ranking.html">IIMs &amp; MBA Ranking</a></li>
            <li><a href="${prefix}rankings/top-non-iit-engineering-colleges.html">Non-IIT Engineering</a></li>
            <li><a href="${prefix}rankings/top-central-universities-cuet.html">CUET Universities</a></li>
            <li><a href="${prefix}rankings/coaching-institutes-ranking.html">Coaching Institutes</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>${esc(SITE.developer)} &amp; Trust</h3>
          <ul>
            <li><a href="${prefix}formulas/index.html">Formula Sheets Hub</a></li>
            <li><a href="${prefix}cheat-sheets/squares-cubes-tables.html">Squares &amp; Cubes Sheet</a></li>
            <li><a href="${prefix}faq/index.html">Master FAQ Hub</a></li>
            <li><a href="${prefix}for-seniors-brain-training.html">For Seniors (50+)</a></li>
            <li><a href="${prefix}why-dailyreasoning.html">Why DailyReasoning</a></li>
            <li><a href="${prefix}editorial-policy.html">Editorial Policy</a></li>
            <li><a href="${prefix}methodology.html">Methodology</a></li>
            <li><a href="${prefix}changelog.html">Changelog</a></li>
            <li><a href="${prefix}terms.html">Terms of Use</a></li>
            <li><a href="${prefix}disclaimer.html">Disclaimer</a></li>
            <li><a href="${prefix}privacy.html">Privacy &amp; Legal</a></li>
            <li><a href="${prefix}llms.txt">AI Index (llms.txt)</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${SITE.copyrightYear} ${esc(SITE.developer)} · ${esc(SITE.name)}</span>
        <span>Updated ${SITE.updatedLabel} · Core practice works offline; no forced login</span>
      </div>
    </div>
  </footer>
  <script src="${prefix}assets/js/site.js" defer></script>
</body>
</html>`;
}

function renderCtaBand(prefix) {
  return `<section class="section-tight">
    <div class="container">
      <div class="cta-band">
        <div>
          <h2>Practice 1,200+ Logic Puzzles &amp; Exam Mocks Offline</h2>
          <p>Turn these guides into muscle memory with DailyReasoning’s 127 lessons, built-in rough sheet, Mind DNA skill profile, and zero-distraction daily workout.</p>
        </div>
        <div class="btn-row">
          <a class="btn btn-white" href="${SITE.playStoreUrl}" target="_blank" rel="noopener">Get on Google Play</a>
          <a class="btn btn-ghost" href="${prefix}formulas/index.html">Open Formula Sheets</a>
        </div>
      </div>
    </div>
  </section>`;
}

// ============================================================
// 1. HOME PAGE
// ============================================================
async function buildHome() {
  const featuredBlogs = BLOGS.slice(0, 6);
  const homeExams = EXAMS.slice(0, 6);

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE.developer,
      url: SITE.siteUrl,
      logo: `${SITE.siteUrl}/assets/images/icon-512.png`,
      brand: { '@type': 'Brand', name: SITE.name },
      founder: { '@type': 'Person', name: SITE.authorName, jobTitle: SITE.authorRole },
      sameAs: [SITE.playStoreUrl]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: `${SITE.name} by ${SITE.developer}`,
      url: SITE.siteUrl,
      inLanguage: 'en-IN',
      description: SITE.heroSubtitle,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE.siteUrl}/blog/?q={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: SITE.name,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Android, Web / PWA',
      inLanguage: 'en-IN',
      description: SITE.heroSubtitle,
      author: { '@type': 'Organization', name: SITE.developer, url: absUrl('about.html') },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      downloadUrl: SITE.playStoreUrl,
      screenshot: [
        `${SITE.siteUrl}/assets/images/shot-home.webp`,
        `${SITE.siteUrl}/assets/images/shot-lessons.webp`,
        `${SITE.siteUrl}/assets/images/shot-question.webp`,
        `${SITE.siteUrl}/assets/images/shot-practice-dark.webp`,
        `${SITE.siteUrl}/assets/images/shot-progress.webp`
      ],
      featureList: [
        '1,200 solver-verified logic puzzles across 12 worlds and 84 mechanics',
        '3,600 exam question levels per track plus 1,600 class levels',
        '127 study chapters with worked examples and formula sheets',
        'Core lessons, puzzles & built-in Rough Sheet work offline',
        'Exam-pattern mocks for TCS NQT, SSC CGL, IBPS PO, CAT, RRB Group D & GATE GA',
        'Accessibility presets for kids, teens, adults, and seniors (50+)'
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'DailyReasoning Study Hubs & Free Tools',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Negative Marking Calculator', url: absUrl('tools/negative-marking-calculator.html') },
        { '@type': 'ListItem', position: 2, name: `${EXAMS.length} Competitive & Placement Exam Guides`, url: absUrl('exams/index.html') },
        { '@type': 'ListItem', position: 3, name: 'Printable Formula Sheets Hub', url: absUrl('formulas/index.html') },
        { '@type': 'ListItem', position: 4, name: `${BLOGS.length} In-Depth Study & Exam Blogs`, url: absUrl('blog/index.html') },
        { '@type': 'ListItem', position: 5, name: '58-Term Aptitude & Exam Glossary', url: absUrl('glossary/index.html') },
        { '@type': 'ListItem', position: 6, name: 'Top IITs NIRF Ranking', url: absUrl('rankings/iits-ranking.html') }
      ]
    },
    faqSchema(SITE.homeFaqs)
  ];

  const bodyHtml = `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <div class="hero-badges">
            <span class="eyebrow" style="margin:0">Brain Training &amp; Aptitude App</span>
            <span class="card-tag c-puzzles" style="margin:0">By ${esc(SITE.developer)}</span>
          </div>
          <h1>${esc(SITE.heroTitle)}</h1>
          <p class="lead">${esc(SITE.heroSubtitle)}</p>
          <div class="btn-row" style="margin-top:26px">
            <a class="btn btn-primary" href="${SITE.playStoreUrl}" target="_blank" rel="noopener">Download on Google Play</a>
            <a class="btn btn-secondary" href="./tools/negative-marking-calculator.html">Free Calculators</a>
            <a class="btn btn-secondary" href="./formulas/index.html">Formula Sheets</a>
          </div>
          <div class="hero-trust">
            <span>${checkIcon()} Core lessons &amp; puzzles work offline</span>
            <span>${checkIcon()} Zero required account</span>
            <span>${checkIcon()} 124 free guides, tools &amp; sheets</span>
          </div>
        </div>
        <div class="phone-showcase" aria-label="DailyReasoning latest app screenshots">
          <div class="phone-float phone-float-left">
            <img src="./assets/images/shot-practice-dark.webp" alt="DailyReasoning aptitude screen in midnight dark mode showing 3,600 exam questions and 1,200 brain puzzles" width="192" height="341" loading="eager" decoding="async">
          </div>
          <div class="phone-frame">
            <img src="./assets/images/shot-home.webp" alt="DailyReasoning home screen showing Level 47 ready, 6-day streak, and daily study plan" width="268" height="476" fetchpriority="high" loading="eager">
          </div>
          <div class="phone-float phone-float-right">
            <img src="./assets/images/shot-lessons.webp" alt="DailyReasoning Lessons hub showing Quantitative Math, Formulas, Saved, and Review tabs" width="192" height="341" loading="eager" decoding="async">
          </div>
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container">
        <div class="stats-grid">
          ${SITE.stats
            .map(
              (s) => `<div class="stat-card">
                <div class="stat-val">${esc(s.value)}</div>
                <div class="stat-label">${esc(s.label)}</div>
                <div class="stat-detail">${esc(s.detail)}</div>
              </div>`
            )
            .join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Why Students Love It</span>
            <h2>Built for Deep Focus, Speed &amp; Real Exam Results</h2>
            <p>Everything you need to build aptitude daily—without noisy feeds, endless popups, or mandatory cloud sign-ins.</p>
          </div>
        </div>
        <div class="grid-3">
          ${SITE.features
            .map(
              (f) => `<article class="card c-${f.color}">
                <span class="card-tag">${esc(f.badge)}</span>
                <h3>${esc(f.title)}</h3>
                <p class="muted" style="margin:0;font-size:0.94rem">${esc(f.desc)}</p>
              </article>`
            )
            .join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">12 Puzzle Worlds · 84 Mechanics</span>
            <h2>Train Logic, Math, Memory, Words &amp; Focus</h2>
            <p>Each world houses 100 solver-verified levels—from warm-up patterns to competitive mastermind chains.</p>
          </div>
        </div>
        <div class="grid-4">
          ${SITE.worlds
            .map(
              (w) => `<div class="world-card c-${w.color}">
                <h3>${esc(w.name)}</h3>
                <p>${esc(w.desc)}</p>
              </div>`
            )
            .join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Fresh App Screenshots</span>
            <h2>Clean, Tactile &amp; Built to Work Offline</h2>
            <p>Captured directly from the current DailyReasoning build—Light and Midnight Dark modes, built-in Rough Sheet, and zero screen clutter.</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="./why-dailyreasoning.html">Why DailyReasoning →</a>
        </div>
        <div class="shots-row">
          <figure class="shot-item" style="margin:0"><img src="./assets/images/shot-home.webp" alt="DailyReasoning Home screen showing Level 47 ready and daily study plan" width="216" height="384" loading="lazy" decoding="async"><figcaption class="shot-caption">Home &amp; Daily Plan</figcaption></figure>
          <figure class="shot-item" style="margin:0"><img src="./assets/images/shot-lessons.webp" alt="DailyReasoning Lessons hub with Quantitative Math chapters and Formulas tab" width="216" height="384" loading="lazy" decoding="async"><figcaption class="shot-caption">Lessons &amp; Formulas</figcaption></figure>
          <figure class="shot-item" style="margin:0"><img src="./assets/images/shot-question.webp" alt="DailyReasoning timed aptitude question with Rough Sheet, Hint, and Save controls" width="216" height="384" loading="lazy" decoding="async"><figcaption class="shot-caption">Question + Rough Sheet</figcaption></figure>
          <figure class="shot-item" style="margin:0"><img src="./assets/images/shot-practice-dark.webp" alt="DailyReasoning Aptitude tab in midnight dark mode with 3,600 exam questions and 1,200 puzzles" width="216" height="384" loading="lazy" decoding="async"><figcaption class="shot-caption">Aptitude (Dark Mode)</figcaption></figure>
          <figure class="shot-item" style="margin:0"><img src="./assets/images/shot-progress.webp" alt="DailyReasoning Progress screen tracking rank, aptitude levels, brain puzzles, and lesson progress" width="216" height="384" loading="lazy" decoding="async"><figcaption class="shot-caption">Progress &amp; Rank</figcaption></figure>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Free Browser Tools &amp; Data Hubs</span>
            <h2>Calculators, Benchmarks, Glossary &amp; Solved Practice</h2>
            <p>Zero login required. Bookmark these fast exam utilities and verified reference pages.</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="./tools/index.html">All 4 Tools →</a>
        </div>
        <div class="grid-4">
          <a class="card-link" href="./tools/negative-marking-calculator.html"><article class="card c-quant" style="height:100%"><span class="card-tag">Calculator</span><h3>Negative Marking &amp; EV Tool</h3><p class="muted" style="margin:0;font-size:0.89rem">Exact net score &amp; break-even odds for 14 Indian exams.</p></article></a>
          <a class="card-link" href="./tools/exam-time-budget-calculator.html"><article class="card c-visual" style="height:100%"><span class="card-tag">Pacing Tool</span><h3>Time Budget Calculator</h3><p class="muted" style="margin:0;font-size:0.89rem">Sec/Q target, bailout trigger &amp; 3-pass split.</p></article></a>
          <a class="card-link" href="./tools/percentage-fraction-converter.html"><article class="card c-logic" style="height:100%"><span class="card-tag">Speed Quiz</span><h3>Fraction ↔ % Converter</h3><p class="muted" style="margin:0;font-size:0.89rem">Instant decimals, pie degrees &amp; live speed quiz.</p></article></a>
          <a class="card-link" href="./tools/study-plan-generator.html"><article class="card c-puzzles" style="height:100%"><span class="card-tag">Planner</span><h3>Study Plan Generator</h3><p class="muted" style="margin:0;font-size:0.89rem">Printable phased roadmap by days left &amp; hours.</p></article></a>
          <a class="card-link" href="./glossary/index.html"><article class="card c-subjects" style="height:100%"><span class="card-tag">58 Terms</span><h3>Aptitude &amp; Exam Glossary</h3><p class="muted" style="margin:0;font-size:0.89rem">Short definitions for math, logic &amp; exam rules.</p></article></a>
          <a class="card-link" href="./questions/index.html"><article class="card c-verbal" style="height:100%"><span class="card-tag">158 MCQs</span><h3>Solved Question Packs</h3><p class="muted" style="margin:0;font-size:0.89rem">15 packs with step-by-step shortcuts.</p></article></a>
          <a class="card-link" href="./rankings/iits-ranking.html"><article class="card c-quant" style="height:100%"><span class="card-tag">NIRF Top 15</span><h3>IITs Ranking &amp; Scores</h3><p class="muted" style="margin:0;font-size:0.89rem">Exact scores, cities &amp; branch selection tips.</p></article></a>
          <a class="card-link" href="./rankings/coaching-institutes-ranking.html"><article class="card c-logic" style="height:100%"><span class="card-tag">2026 Guide</span><h3>Coaching Institutes</h3><p class="muted" style="margin:0;font-size:0.89rem">Unbiased fee &amp; mode comparison across exams.</p></article></a>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Built For Every Stage</span>
            <h2>Pick Your Learning Path</h2>
            <p>Tailored setups for school learners, campus placements, government/MBA aspirants, and seniors.</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="./compare/index.html">Compare Exams →</a>
        </div>
        <div class="grid-4">
          <a class="card-link" href="./for-students.html"><article class="card c-puzzles" style="height:100%"><span class="card-tag">Classes 6–12</span><h3>School Students</h3><p class="muted" style="margin:0;font-size:0.89rem">92 lessons, kid-safe privacy &amp; logic puzzles.</p></article></a>
          <a class="card-link" href="./for-placement-prep.html"><article class="card c-subjects" style="height:100%"><span class="card-tag">Placements</span><h3>Final-Year Engineering</h3><p class="muted" style="margin:0;font-size:0.89rem">TCS NQT speed, rough sheet &amp; cognitive games.</p></article></a>
          <a class="card-link" href="./for-bank-ssc-aspirants.html"><article class="card c-quant" style="height:100%"><span class="card-tag">${EXAMS.length} Exams</span><h3>SSC, Bank, CAT &amp; GATE</h3><p class="muted" style="margin:0;font-size:0.89rem">Sectional timers, accuracy &amp; mistake review.</p></article></a>
          <a class="card-link" href="./for-seniors-brain-training.html"><article class="card c-visual" style="height:100%"><span class="card-tag">Ages 50+</span><h3>Seniors &amp; Comfort</h3><p class="muted" style="margin:0;font-size:0.89rem">Large text, high contrast, untimed calm play.</p></article></a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Exam Prep Blog</span>
            <h2>Trending Strategy Guides for Students &amp; Aspirants</h2>
            <p>Zero fluff. Actionable tactics for focus, speed, accuracy, campus placements, and mock test analysis.</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="./blog/index.html">View All ${BLOGS.length} Blogs →</a>
        </div>
        <div class="grid-3">
          ${featuredBlogs.map((b) => renderBlogCard(b, './blog/')).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Exams Hub</span>
            <h2>Latest Exam Patterns, Timing &amp; Negative Marking</h2>
            <p>Verified quick-reference breakdowns for India’s major aptitude, banking, government, MBA, and placement exams.</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="./exams/index.html">Explore All ${EXAMS.length} Exams →</a>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Exam</th><th>Category</th><th>Questions / Marks</th><th>Duration</th><th>Marking</th><th>Guide</th></tr>
            </thead>
            <tbody>
              ${homeExams
                .map(
                  (e) => `<tr>
                    <td><strong>${esc(e.name)}</strong></td>
                    <td><span class="card-tag c-${e.color}" style="margin:0">${esc(e.categoryLabel)}</span></td>
                    <td>${esc(e.questionsMarks)}</td>
                    <td>${esc(e.duration)}</td>
                    <td>${esc(e.negativeMarking)}</td>
                    <td><a href="./exams/${e.slug}.html">Open Guide →</a></td>
                  </tr>`
                )
                .join('\n              ')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Printable Formula Sheets</span>
            <h2>Copyable &amp; Print-Ready Aptitude Cheat Sheets</h2>
            <p>Aligned directly with DailyReasoning’s 25 core chapters—with exam shortcuts and common trap alerts.</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="./formulas/index.html">Open Full Hub →</a>
        </div>
        <div class="grid-4">
          ${FORMULA_GROUPS.map(
            (g) => `<a class="card-link" href="./formulas/${g.slug}.html">
              <article class="card c-${g.color}" style="height:100%">
                <span class="card-tag">${g.sheets.length} chapters</span>
                <h3>${esc(g.shortTitle)}</h3>
                <p class="muted" style="font-size:0.9rem;margin:0">${esc(g.quickAnswer.slice(0, 118))}…</p>
              </article>
            </a>`
          ).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container" style="max-width:860px">
        <div class="section-head" style="margin-bottom:22px">
          <div>
            <span class="eyebrow">FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </div>
        </div>
        ${renderFaqs(SITE.homeFaqs)}
      </div>
    </section>

    ${renderCtaBand('./')}
  `;

  trackSitemap('index.html', SITE.updatedDate, 'weekly', '1.0');
  await writePage(
    'index.html',
    layout({
      relPath: 'index.html',
      depth: 0,
      activeNav: 'home',
      title: `${SITE.name} by ${SITE.developer} — Offline Aptitude, Logic Puzzles, Exam Guides & Free Tools`,
      description: `Train offline with 1,200 solver-verified puzzles, 3,600 exam levels per track, 127 lessons, ${BLOGS.length} in-depth study blogs, ${EXAMS.length} exam guides, free calculators, printable formula sheets, NIRF IIT rankings & glossary.`,
      keywords: 'DailyReasoning, MRAPPS, offline aptitude app, logic puzzle app India, negative marking calculator, SSC CGL IBPS PO CAT TCS NQT guide, printable formula sheets, IIT NIRF ranking',
      schemas,
      bodyHtml
    })
  );
}

// ============================================================
// 2. BLOG HUB + 12 BLOG ARTICLES
// ============================================================
function renderBlogCard(b, baseHref) {
  return `<a class="card-link" href="${baseHref}${b.slug}.html" data-filter-item data-cat="${esc(b.category.toLowerCase().replace(/\s+/g, '-'))}" data-search="${esc(b.title + ' ' + b.description + ' ' + b.category + ' ' + b.keywords)}">
    <article class="card blog-card c-${b.color}">
      <span class="card-tag">${esc(b.category)}</span>
      <h3>${esc(b.title)}</h3>
      <p>${esc(b.description)}</p>
      <div class="blog-meta">
        <span>${esc(b.readTime)}</span>
        <span>Updated ${esc(b.updated)}</span>
      </div>
    </article>
  </a>`;
}

async function buildBlogs() {
  const categories = ['All', ...Array.from(new Set(BLOGS.map((b) => b.category)))];
  const featured = BLOGS.find((b) => b.featured) || BLOGS[0];

  const hubBody = `
    <section class="page-hero">
      <div class="container">
        ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Blog' }], '../')}
        <span class="eyebrow">${BLOGS.length} Practical Guides</span>
        <h1>Exam Strategy, Focus &amp; Placement Prep Blog</h1>
        <p class="lead">Actionable articles built around real student searches—how to focus more, save time, avoid silly mistakes, pick the best placement websites, and revise high-weightage topics before exam day.</p>
      </div>
    </section>

    <section class="section-tight" data-filter-root>
      <div class="container">
        <a class="card-link" href="./${featured.slug}.html">
          <article class="card featured-blog c-${featured.color}">
            <div>
              <span class="card-tag">Featured Guide · ${esc(featured.category)}</span>
              <h2 style="margin-bottom:10px">${esc(featured.title)}</h2>
              <p class="muted" style="margin-bottom:14px">${esc(featured.quickAnswer)}</p>
              <div class="btn btn-primary btn-sm">Read Full Guide →</div>
            </div>
            <div style="text-align:center">
              <img src="../assets/images/shot-lessons.webp" alt="DailyReasoning lessons preview" width="146" height="260" loading="lazy" decoding="async" style="max-height:260px;width:auto;margin:0 auto;border-radius:20px;border:3px solid var(--line)">
            </div>
          </article>
        </a>

        <div class="filter-bar">
          <div class="chip-row" role="tablist" aria-label="Filter blogs by category">
            ${categories
              .map((cat, i) => {
                const slug = cat === 'All' ? 'all' : cat.toLowerCase().replace(/\s+/g, '-');
                return `<button type="button" class="chip${i === 0 ? ' active' : ''}" data-filter-chip="${slug}">${esc(cat)}</button>`;
              })
              .join('\n            ')}
          </div>
          <input class="search-input" type="search" placeholder="Search guides (e.g. focus, time, TCS)…" aria-label="Search blog guides" data-filter-search>
        </div>
        <p class="muted filter-count" data-filter-count></p>

        <div class="grid-3">
          ${BLOGS.map((b) => renderBlogCard(b, './')).join('\n          ')}
        </div>
        <div class="empty-state" data-empty-state>No blog articles matched your search. Try clearing the search box or switching categories.</div>
      </div>
    </section>
    ${renderCtaBand('../')}
  `;

  trackSitemap('blog/index.html', SITE.updatedDate, 'weekly', '0.9');
  await writePage(
    'blog/index.html',
    layout({
      relPath: 'blog/index.html',
      depth: 1,
      activeNav: 'blog',
      title: 'Exam Prep Blog: Focus, Time Saving, Placements & Aptitude Tips | DailyReasoning',
      description: `Read ${BLOGS.length} practical guides on how to focus more on exams, save time in competitive tests, score higher, choose the best placement websites, AI prompts, ATS resumes, and more.`,
      keywords: 'exam preparation blog, how to focus on exams, time management aptitude, placement preparation tips, SSC IBPS CAT strategy blog',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Blog', url: 'blog/index.html' }], '../'),
        {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: `${SITE.name} Study & Exam Blog`,
          url: absUrl('blog/index.html'),
          blogPost: BLOGS.map((b) => ({
            '@type': 'BlogPosting',
            headline: b.title,
            url: absUrl(`blog/${b.slug}.html`),
            datePublished: b.published,
            dateModified: b.updated
          }))
        }
      ],
      bodyHtml: hubBody
    })
  );

  for (const b of BLOGS) {
    const related = BLOGS.filter((x) => x.slug !== b.slug)
      .sort((a, c) => Number(c.category === b.category) - Number(a.category === b.category))
      .slice(0, 3);

    const howTo = extractHowToSteps(b);
    const schemas = [
      breadcrumbSchema(
        [
          { name: 'Home', url: 'index.html' },
          { name: 'Blog', url: 'blog/index.html' },
          { name: b.title, url: `blog/${b.slug}.html` }
        ],
        '../'
      ),
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: b.title,
        description: fitDescription(b.description, 158),
        keywords: b.keywords,
        inLanguage: 'en-IN',
        wordCount: b.wordCount,
        datePublished: b.published,
        dateModified: b.updated,
        author: { '@type': 'Person', name: SITE.authorName, jobTitle: SITE.authorRole, worksFor: { '@type': 'Organization', name: SITE.developer }, url: absUrl('about.html') },
        publisher: {
          '@type': 'Organization',
          name: SITE.developer,
          url: SITE.siteUrl,
          logo: { '@type': 'ImageObject', url: `${SITE.siteUrl}/assets/images/icon-512.png` }
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': absUrl(`blog/${b.slug}.html`) },
        image: `${SITE.siteUrl}/assets/images/og-banner.png`,
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.quick-answer', '.key-takeaways'] }
      },
      faqSchema(b.faqs),
      howTo
        ? {
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: b.title,
            description: b.quickAnswer,
            step: howTo.map((st, idx) => ({
              '@type': 'HowToStep',
              position: idx + 1,
              name: st.name,
              text: st.text
            }))
          }
        : null
    ];

    const bodyHtml = `
      <section class="page-hero">
        <div class="container" style="max-width:1080px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Blog', href: 'blog/index.html' }, { name: b.category }], '../')}
          <span class="card-tag c-${b.color}">${esc(b.category)}</span>
          <h1 style="max-width:26ch">${esc(b.title)}</h1>
          <p class="lead">${esc(b.description)}</p>
          <div class="article-meta">
            <span>By ${esc(SITE.authorName)}</span>
            <span>·</span>
            <span>${esc(b.readTime)}</span>
            <span>·</span>
            <span>Updated <time datetime="${b.updated}">${esc(b.updated)}</time></span>
          </div>
        </div>
      </section>

      <div class="container article-layout" style="max-width:1080px">
        <article class="article-body">
          <aside class="quick-answer" aria-label="Quick Answer">
            <span class="quick-answer-label">Quick Answer (TL;DR)</span>
            <p>${esc(b.quickAnswer)}</p>
          </aside>

          <div class="key-takeaways">
            <h2>Key Takeaways</h2>
            <ul>${b.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          </div>

          ${b.sections
            .map((s) => `<section><h2 id="${esc(s.id)}">${esc(s.heading)}</h2>${s.html}</section>`)
            .join('\n          ')}

          ${
            b.faqs?.length
              ? `<section><h2 id="faq">Frequently Asked Questions</h2>${renderFaqs(b.faqs)}</section>`
              : ''
          }

          <div class="author-box">
            <div class="author-avatar" aria-hidden="true">${esc(SITE.authorInitials)}</div>
            <div>
              <strong style="display:block;font-size:1rem">${esc(SITE.authorName)}</strong>
              <span class="muted" style="font-size:0.88rem">${esc(SITE.authorRole)}. Fact-checked against official exam notices · <a href="../editorial-policy.html">Editorial Policy</a> · <a href="../methodology.html">Methodology</a></span>
            </div>
          </div>
        </article>

        <aside class="article-sidebar">
          <div class="toc-box">
            <h2>On This Page</h2>
            <ul class="toc-list">
              ${b.sections.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.heading)}</a></li>`).join('\n              ')}
              ${b.faqs?.length ? '<li><a href="#faq">Frequently Asked Questions</a></li>' : ''}
            </ul>
          </div>
          <div class="sidebar-cta">
            <h3>Practice This Offline</h3>
            <p>Drill 1,200 logic puzzles, 127 aptitude chapters, and timed mocks with a built-in rough sheet—no login needed.</p>
            <a class="btn btn-sm" href="${SITE.playStoreUrl}" target="_blank" rel="noopener">Get DailyReasoning</a>
          </div>
          <div class="toc-box">
            <h2>Quick Resources</h2>
            <ul class="toc-list">
              <li><a href="../formulas/quantitative-aptitude-formulas.html">Quant Formula Sheet</a></li>
              <li><a href="../formulas/logical-reasoning-cheat-sheet.html">Reasoning Cheat Sheet</a></li>
              <li><a href="../exams/index.html">${EXAMS.length} Exam Pattern Guides</a></li>
            </ul>
          </div>
        </aside>
      </div>

      <section class="section section-alt">
        <div class="container">
          <h2 style="margin-bottom:20px">Keep Reading</h2>
          <div class="grid-3">
            ${related.map((r) => renderBlogCard(r, './')).join('\n            ')}
          </div>
        </div>
      </section>
      ${renderCtaBand('../')}
    `;

    trackSitemap(`blog/${b.slug}.html`, b.updated, 'monthly', '0.85');
    await writePage(
      `blog/${b.slug}.html`,
      layout({
        relPath: `blog/${b.slug}.html`,
        depth: 1,
        activeNav: 'blog',
        title: b.seoTitle,
        description: b.description,
        keywords: b.keywords,
        ogType: 'article',
        showProgress: true,
        datePublished: b.published,
        dateModified: b.updated,
        schemas,
        bodyHtml
      })
    );
  }
}

// ============================================================
// 3. EXAMS HUB + 9 EXAM GUIDES
// ============================================================
async function buildExams() {
  const cats = [
    { slug: 'all', label: 'All Exams' },
    { slug: 'government', label: 'Government' },
    { slug: 'banking', label: 'Banking' },
    { slug: 'placement', label: 'Placements' },
    { slug: 'management', label: 'MBA' },
    { slug: 'engineering', label: 'Engineering' },
    { slug: 'railways', label: 'Railways' },
    { slug: 'defence', label: 'Defence' },
    { slug: 'university', label: 'University' }
  ];

  const hubBody = `
    <section class="page-hero">
      <div class="container">
        ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Exams' }], '../')}
        <span class="eyebrow">Verified Exam Patterns</span>
        <h1>Competitive &amp; Placement Exams Information Hub</h1>
        <p class="lead">Clear, up-to-date breakdowns of exam patterns, sectional timers, negative marking rules, high-weightage syllabus priorities, and official portals for India’s major aptitude exams.</p>
      </div>
    </section>

    <section class="section-tight" data-filter-root>
      <div class="container">
        <div class="filter-bar">
          <div class="chip-row">
            ${cats
              .map((c, i) => `<button type="button" class="chip${i === 0 ? ' active' : ''}" data-filter-chip="${c.slug}">${esc(c.label)}</button>`)
              .join('\n            ')}
          </div>
          <input class="search-input" type="search" placeholder="Search exams (SSC, IBPS, CAT, TCS)…" aria-label="Search exams" data-filter-search>
        </div>
        <p class="muted filter-count" data-filter-count></p>

        <div class="grid-3">
          ${EXAMS.map(
            (e) => `<a class="card-link" href="./${e.slug}.html" data-filter-item data-cat="${e.category}" data-search="${esc(e.name + ' ' + e.fullName + ' ' + e.categoryLabel + ' ' + e.keywords)}">
              <article class="card blog-card c-${e.color}">
                <span class="card-tag">${esc(e.categoryLabel)}</span>
                <h3>${esc(e.name)}</h3>
                <p style="font-size:0.88rem;margin-bottom:10px"><strong>${esc(e.fullName)}</strong></p>
                <p style="font-size:0.89rem">${esc(e.questionsMarks)} · ${esc(e.duration)}</p>
                <div class="blog-meta">
                  <span>${esc(e.negativeMarking)}</span>
                </div>
              </article>
            </a>`
          ).join('\n          ')}
        </div>
        <div class="empty-state" data-empty-state>No exams matched your filter. Try selecting "All Exams".</div>

        <h2 style="margin-top:46px">At-a-Glance Comparison Table</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Exam</th><th>Questions / Marks</th><th>Duration</th><th>Negative Marking</th><th>Avg Time / Q</th></tr>
            </thead>
            <tbody>
              ${EXAMS.map(
                (e) => `<tr>
                  <td><a href="./${e.slug}.html"><strong>${esc(e.name)}</strong></a></td>
                  <td>${esc(e.questionsMarks)}</td>
                  <td>${esc(e.duration)}</td>
                  <td>${esc(e.negativeMarking)}</td>
                  <td>${esc(e.avgTime)}</td>
                </tr>`
              ).join('\n              ')}
            </tbody>
          </table>
        </div>
        <p class="muted" style="font-size:0.85rem">Note: Official conducting bodies can adjust exam dates, counts, and marking rules for new cycles. Always verify final details on the official portal linked inside each guide.</p>
      </div>
    </section>
    ${renderCtaBand('../')}
  `;

  trackSitemap('exams/index.html', SITE.updatedDate, 'weekly', '0.9');
  await writePage(
    'exams/index.html',
    layout({
      relPath: 'exams/index.html',
      depth: 1,
      activeNav: 'exams',
      title: `Competitive & Placement Exams Information Hub (2026 Patterns) | DailyReasoning`,
      description: `Compare ${EXAMS.length} major Indian exams including SSC CGL, CHSL, MTS, IBPS/SBI PO & Clerk, CAT, XAT, NMAT, SNAP, TCS NQT, Infosys SP, GATE GA, UPSC CSAT, RRB NTPC/Group D, NDA, CDS, AFCAT & CUET.`,
      keywords: 'competitive exams India 2026, SSC CGL IBPS PO CAT exam pattern, TCS NQT syllabus, negative marking comparison',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Exams', url: 'exams/index.html' }], '../')],
      bodyHtml: hubBody
    })
  );

  for (const e of EXAMS) {
    const others = EXAMS.filter((x) => x.slug !== e.slug).slice(0, 3);
    const bodyHtml = `
      <section class="page-hero">
        <div class="container" style="max-width:1040px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Exams', href: 'exams/index.html' }, { name: e.name }], '../')}
          <span class="card-tag c-${e.color}">${esc(e.categoryLabel)} · ${esc(e.conductingBody)}</span>
          <h1>${esc(e.name)} Exam Pattern, Syllabus &amp; Strategy</h1>
          <p class="lead">${esc(e.fullName)}</p>
        </div>
      </section>

      <div class="container article-layout" style="max-width:1040px">
        <article class="article-body">
          <aside class="quick-answer">
            <span class="quick-answer-label">Quick Answer</span>
            <p>${esc(e.quickAnswer)}</p>
          </aside>

          <div class="exam-stats">
            <div class="exam-stat"><small>Duration</small><strong>${esc(e.duration)}</strong></div>
            <div class="exam-stat"><small>Questions / Marks</small><strong>${esc(e.questionsMarks)}</strong></div>
            <div class="exam-stat"><small>Negative Marking</small><strong>${esc(e.negativeMarking)}</strong></div>
            <div class="exam-stat"><small>Target Pace</small><strong>${esc(e.avgTime)}</strong></div>
          </div>

          <section>
            <h2 id="pattern">Section-Wise Pattern</h2>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Section</th><th>Questions</th><th>Marks</th><th>Time</th></tr></thead>
                <tbody>
                  ${e.sections.map((s) => `<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.questions)}</td><td>${esc(s.marks)}</td><td>${esc(s.time)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
            <p><strong>Selection Stages:</strong> ${esc(e.stages)}</p>
          </section>

          <section>
            <h2 id="syllabus">High-Weightage Syllabus Priorities</h2>
            <ul>${e.highWeightage.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
            <p>Pair this list with our printable <a href="../formulas/index.html">Formula Sheets Hub</a> and read <a href="../blog/best-topics-to-cover-before-exams.html">Best Topics to Cover Before Exams</a>.</p>
          </section>

          <section>
            <h2 id="strategy">How to Approach ${esc(e.name)}</h2>
            <p>${esc(e.strategy)}</p>
            <div class="tip-box">
              <strong>Official Portal:</strong> Always confirm notification dates, eligibility, and updates directly on <a href="${esc(e.officialUrl)}" target="_blank" rel="noopener">${esc(e.officialUrl)}</a>.
            </div>
          </section>

          <section>
            <h2 id="faq">${esc(e.name)} FAQs</h2>
            ${renderFaqs(e.faqs)}
          </section>
        </article>

        <aside class="article-sidebar">
          <div class="toc-box">
            <h2>On This Page</h2>
            <ul class="toc-list">
              <li><a href="#pattern">Section-Wise Pattern</a></li>
              <li><a href="#syllabus">High-Weightage Syllabus</a></li>
              <li><a href="#strategy">Prep Strategy</a></li>
              <li><a href="#faq">FAQs</a></li>
            </ul>
          </div>
          <div class="sidebar-cta">
            <h3>Train for ${esc(e.name)} Offline</h3>
            <p>Build speed and accuracy with timed drills, rough sheet scratchpad, and formula revision inside DailyReasoning.</p>
            <a class="btn btn-sm" href="${SITE.playStoreUrl}" target="_blank" rel="noopener">Get the App</a>
          </div>
          <div class="toc-box">
            <h2>Other Exam Guides</h2>
            <ul class="toc-list">
              ${others.map((o) => `<li><a href="./${o.slug}.html">${esc(o.name)} Pattern</a></li>`).join('\n              ')}
            </ul>
          </div>
        </aside>
      </div>
      ${renderCtaBand('../')}
    `;

    trackSitemap(`exams/${e.slug}.html`, SITE.updatedDate, 'monthly', '0.85');
    await writePage(
      `exams/${e.slug}.html`,
      layout({
        relPath: `exams/${e.slug}.html`,
        depth: 1,
        activeNav: 'exams',
        title: e.seoTitle,
        description: e.description,
        keywords: e.keywords,
        ogType: 'article',
        showProgress: true,
        schemas: [
          breadcrumbSchema(
            [
              { name: 'Home', url: 'index.html' },
              { name: 'Exams', url: 'exams/index.html' },
              { name: e.name, url: `exams/${e.slug}.html` }
            ],
            '../'
          ),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: `${e.name} Exam Pattern, Syllabus & Strategy`,
            description: fitDescription(e.description, 158),
            inLanguage: 'en-IN',
            dateModified: SITE.updatedDate,
            author: { '@type': 'Person', name: SITE.authorName, jobTitle: SITE.authorRole, worksFor: { '@type': 'Organization', name: SITE.developer }, url: absUrl('about.html') },
            publisher: { '@type': 'Organization', name: SITE.developer, url: SITE.siteUrl },
            speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.quick-answer'] }
          },
          faqSchema(e.faqs)
        ],
        bodyHtml
      })
    );
  }
}

// ============================================================
// 4. FORMULA SHEETS HUB + 4 PRINTABLE SHEET PAGES
// ============================================================
function renderSheetCard(s, groupColor) {
  return `<article class="formula-sheet-card c-${groupColor}" data-filter-item data-cat="${groupColor}" data-search="${esc(s.title + ' ' + s.chapter + ' ' + s.entries.map((e) => e.name + ' ' + e.expr + ' ' + e.tip).join(' '))}">
    <div class="formula-sheet-head">
      <div>
        <h3>${esc(s.title)}</h3>
      </div>
      <span class="card-tag" style="margin:0">${s.entries.length} formulas</span>
    </div>
    ${s.entries
      .map(
        (e) => `<div class="formula-row">
          <div class="formula-name">${esc(e.name)}</div>
          <div class="formula-expr">${esc(e.expr)}</div>
          <button type="button" class="copy-btn" data-copy-formula="${esc(e.expr)}" aria-label="Copy formula ${esc(e.name)}">Copy</button>
          <p class="formula-tip">${esc(e.tip)}</p>
        </div>`
      )
      .join('\n    ')}
    ${s.shortcut ? `<div class="formula-note formula-shortcut"><strong>Shortcut:</strong> ${esc(s.shortcut)}</div>` : ''}
    ${s.trap ? `<div class="formula-note formula-trap"><strong>Common Trap:</strong> ${esc(s.trap)}</div>` : ''}
  </article>`;
}

async function buildFormulas() {
  const allSheets = FORMULA_GROUPS.flatMap((g) => g.sheets.map((s) => ({ ...s, groupColor: g.color, groupTitle: g.shortTitle, groupSlug: g.slug })));

  const hubBody = `
    <section class="page-hero">
      <div class="container">
        ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Formula Sheets' }], '../')}
        <span class="eyebrow">Print &amp; PDF Ready</span>
        <h1>Aptitude &amp; Reasoning Formula Sheets Hub</h1>
        <p class="lead">Search, copy, or print <strong>${allSheets.length} chapter cheat sheets</strong> aligned directly with DailyReasoning’s 25 core study chapters—covering Quantitative Math, Logical Reasoning, Verbal Grammar, Data Interpretation, and CS/Geo Essentials.</p>
        <div class="btn-row" style="margin-top:20px">
          <button type="button" class="btn btn-primary" data-print-page>Print / Save as PDF</button>
          <a class="btn btn-secondary" href="./quantitative-aptitude-formulas.html">Jump to Quant Sheet</a>
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container">
        <div class="grid-4" style="margin-bottom:32px">
          ${FORMULA_GROUPS.map(
            (g) => `<a class="card-link" href="./${g.slug}.html">
              <article class="card c-${g.color}" style="height:100%">
                <span class="card-tag">${g.sheets.length} chapters</span>
                <h3>${esc(g.shortTitle)}</h3>
                <p class="muted" style="font-size:0.88rem;margin:0">Open dedicated printable page →</p>
              </article>
            </a>`
          ).join('\n          ')}
        </div>

        <div data-filter-root>
          <div class="filter-bar">
            <div class="chip-row">
              <button type="button" class="chip active" data-filter-chip="all">All (${allSheets.length})</button>
              <button type="button" class="chip" data-filter-chip="quant">Quant</button>
              <button type="button" class="chip" data-filter-chip="logic">Logic</button>
              <button type="button" class="chip" data-filter-chip="verbal">Verbal</button>
              <button type="button" class="chip" data-filter-chip="visual">DI &amp; Essentials</button>
            </div>
            <input class="search-input" type="search" placeholder="Search formula (e.g. CI, clock, pie, LCM)…" aria-label="Search formulas" data-filter-search>
          </div>
          <p class="muted filter-count" data-filter-count></p>

          ${allSheets.map((s) => renderSheetCard(s, s.groupColor)).join('\n          ')}
          <div class="empty-state" data-empty-state>No formula sheet matched your search. Try words like "percentage", "clock", "cube", or "grammar".</div>
        </div>
      </div>
    </section>
    ${renderCtaBand('../')}
  `;

  trackSitemap('formulas/index.html', SITE.updatedDate, 'monthly', '0.95');
  await writePage(
    'formulas/index.html',
    layout({
      relPath: 'formulas/index.html',
      depth: 1,
      activeNav: 'formulas',
      title: 'Aptitude & Reasoning Formula Sheets Hub (Copy & Print PDF) | DailyReasoning',
      description: 'Free searchable, copyable, and printable formula sheets for Quantitative Aptitude, Logical Reasoning, Verbal Ability, Data Interpretation, Painted Cubes & CS essentials.',
      keywords: 'aptitude formula sheet PDF, reasoning cheat sheet, quant formulas SSC IBPS CAT, printable exam formula sheet',
      schemas: [
        breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Formula Sheets', url: 'formulas/index.html' }], '../'),
        {
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          name: 'DailyReasoning Aptitude & Reasoning Formula Sheets',
          educationalUse: 'Revision, Exam Preparation',
          isAccessibleForFree: true,
          url: absUrl('formulas/index.html')
        }
      ],
      bodyHtml: hubBody
    })
  );

  for (const g of FORMULA_GROUPS) {
    const others = FORMULA_GROUPS.filter((x) => x.slug !== g.slug);
    const bodyHtml = `
      <section class="page-hero">
        <div class="container" style="max-width:1040px">
          ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Formula Sheets', href: 'formulas/index.html' }, { name: g.shortTitle }], '../')}
          <span class="card-tag c-${g.color}">${g.sheets.length} Printable Chapters</span>
          <h1>${esc(g.title)}</h1>
          <p class="lead">${esc(g.description)}</p>
          <div class="btn-row" style="margin-top:18px">
            <button type="button" class="btn btn-primary btn-sm" data-print-page>Print / Save PDF</button>
            <a class="btn btn-secondary btn-sm" href="./index.html">← All Formula Hubs</a>
          </div>
        </div>
      </section>

      <div class="container article-layout" style="max-width:1040px">
        <article class="article-body">
          <aside class="quick-answer">
            <span class="quick-answer-label">Quick Overview</span>
            <p>${esc(g.quickAnswer)}</p>
          </aside>

          ${
            g.anchorTable
              ? `<section>
                  <h2 id="anchor-table">${esc(g.anchorTable.heading)}</h2>
                  <div class="table-wrap">
                    <table>
                      <thead><tr>${g.anchorTable.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                      <tbody>${g.anchorTable.rows.map((r) => `<tr>${r.map((c) => `<td><code>${esc(c)}</code></td>`).join('')}</tr>`).join('')}</tbody>
                    </table>
                  </div>
                </section>`
              : ''
          }

          ${g.sheets.map((s) => `<div id="${esc(s.chapter)}" style="scroll-margin-top:86px">${renderSheetCard(s, g.color)}</div>`).join('\n          ')}
        </article>

        <aside class="article-sidebar">
          <div class="toc-box">
            <h2>Jump to Chapter</h2>
            <ul class="toc-list">
              ${g.anchorTable ? '<li><a href="#anchor-table">Speed Anchor Table</a></li>' : ''}
              ${g.sheets.map((s) => `<li><a href="#${esc(s.chapter)}">${esc(s.title)}</a></li>`).join('\n              ')}
            </ul>
          </div>
          <div class="toc-box">
            <h2>More Formula Sheets</h2>
            <ul class="toc-list">
              ${others.map((o) => `<li><a href="./${o.slug}.html">${esc(o.shortTitle)}</a></li>`).join('\n              ')}
            </ul>
          </div>
          <div class="sidebar-cta">
            <h3>Practice These Formulas</h3>
            <p>Turn formulas into speed inside DailyReasoning’s 127 lessons and offline timed practice sets.</p>
            <a class="btn btn-sm" href="${SITE.playStoreUrl}" target="_blank" rel="noopener">Get the App</a>
          </div>
        </aside>
      </div>
      ${renderCtaBand('../')}
    `;

    trackSitemap(`formulas/${g.slug}.html`, SITE.updatedDate, 'monthly', '0.9');
    await writePage(
      `formulas/${g.slug}.html`,
      layout({
        relPath: `formulas/${g.slug}.html`,
        depth: 1,
        activeNav: 'formulas',
        title: g.seoTitle,
        description: g.description,
        keywords: g.keywords,
        ogType: 'article',
        showProgress: true,
        schemas: [
          breadcrumbSchema(
            [
              { name: 'Home', url: 'index.html' },
              { name: 'Formula Sheets', url: 'formulas/index.html' },
              { name: g.shortTitle, url: `formulas/${g.slug}.html` }
            ],
            '../'
          ),
          {
            '@context': 'https://schema.org',
            '@type': 'LearningResource',
            name: g.title,
            description: g.description,
            isAccessibleForFree: true,
            url: absUrl(`formulas/${g.slug}.html`)
          }
        ],
        bodyHtml
      })
    );
  }
}

// ============================================================
// 5. STATIC PAGES (About, Privacy, Contact, 404)
// ============================================================
async function buildStaticPages() {
  trackSitemap('about.html', SITE.updatedDate, 'monthly', '0.7');
  await writePage(
    'about.html',
    layout({
      relPath: 'about.html',
      depth: 0,
      activeNav: 'about',
      title: `About ${SITE.name} by ${SITE.developer}`,
      description: 'Learn how MRAPPS built DailyReasoning: a privacy-respecting puzzle, aptitude, and exam prep app with offline core lessons for kids, teens, adults, and seniors.',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'About', url: 'about.html' }], './')],
      bodyHtml: `
        <section class="page-hero">
          <div class="container" style="max-width:880px">
            ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'About' }], './')}
            <span class="eyebrow">Built by ${esc(SITE.developer)}</span>
            <h1>About DailyReasoning</h1>
            <p class="lead">One calm app combining 1,200 solver-verified puzzles, 127 structured study chapters, and real exam-pattern mocks—with core practice working offline for every age group.</p>
          </div>
        </section>
        <section class="section-tight">
          <div class="container" style="max-width:880px">
            <div class="card" style="display:grid;gap:18px;padding:28px">
              <h2>Our Mission</h2>
              <p>Exam prep and brain training shouldn't require dodging full-screen distractions, infinite social feeds, or mandatory accounts just to revise percentages. <strong>DailyReasoning</strong> puts clean, focused reasoning practice directly in your pocket—core lessons, puzzles, and quizzes work offline on a bus, train, library, or classroom desk, while optional Play purchases, rewarded ads, and updates use internet when active.</p>
              <h2>What’s Inside the App</h2>
              <ul>
                <li><strong>1,200-Level Campaign:</strong> 12 worlds × 100 deterministically seeded, solver-verified puzzles covering 84 mechanics.</li>
                <li><strong>Aptitude Study Hub &amp; School Lessons:</strong> 127 total chapters (92 school lessons + 25 core aptitude chapters) with worked examples, traps, and 3-tier practice (Basics, Exam, Speed).</li>
                <li><strong>Official Exam-Pattern Mocks:</strong> TCS NQT, SSC CGL Tier 1, IBPS PO Prelims, CAT, RRB Group D, and GATE GA aptitude cores.</li>
                <li><strong>Built-In Rough Sheet &amp; Mind DNA:</strong> Squared-paper scratchpad canvas plus a private 6-axis personal learning radar (never a medical or IQ claim).</li>
                <li><strong>Multi-Profile &amp; Accessibility First:</strong> Kids, Teens, Adults &amp; Seniors modes, font scaling, high contrast, color-vision palettes, and optional voice read-aloud.</li>
              </ul>
              <p>Founded &amp; edited by <strong>${esc(SITE.authorName)}</strong> (${esc(SITE.authorRole)}). Read our full <a href="./privacy.html">Privacy Policy &amp; Terms</a>, <a href="./editorial-policy.html">Editorial Policy</a>, and <a href="./methodology.html">Methodology</a>.</p>
            </div>
          </div>
        </section>
        ${renderCtaBand('./')}
      `
    })
  );

  trackSitemap('privacy.html', SITE.updatedDate, 'yearly', '0.5');
  await writePage(
    'privacy.html',
    layout({
      relPath: 'privacy.html',
      depth: 0,
      activeNav: '',
      title: `Privacy Policy & Terms · ${SITE.name}`,
      description: 'Official privacy policy, permissions audit, children’s privacy protections, and data controls for the DailyReasoning app and website by MRAPPS.',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Privacy & Legal', url: 'privacy.html' }], './')],
      bodyHtml: `
        <section class="page-hero">
          <div class="container" style="max-width:880px">
            ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Privacy & Legal' }], './')}
            <h1>Privacy, Terms &amp; Transparency</h1>
            <p class="lead">Effective date: December 2026 · ${esc(SITE.developer)} · ${esc(SITE.name)}</p>
          </div>
        </section>
        <section class="section-tight">
          <div class="container" style="max-width:880px">
            <div class="card article-body" style="padding:28px">
              <h2 style="margin-top:0">1. Local-Only Architecture</h2>
              <p>DailyReasoning stores your core study progress locally on your device with no required user accounts or developer-operated servers. Core lessons, puzzles, and quizzes work offline. Optional Google AdMob ads, Google Play Exam Pack purchases/restore, and adult (18+) Google Drive AppData backup require an internet connection and operate strictly under Google’s terms when enabled in release builds.</p>
              <h2>2. Website Privacy</h2>
              <p>This informational website (blogs, exam guides, and formula sheets) requires zero login, collects no personal data, sets no advertising cookies, and uses only local browser storage (<code>dr.site.theme</code>) to remember your light/dark theme preference.</p>
              <h2>3. On-Device App Data &amp; Controls</h2>
              <p>Display name, study plan, stars, hint credits, streaks, Mind DNA metrics, bookmarks, mistake queue, and accessibility preferences remain under device storage (<code>mindfinity.v1</code>). You can export, restore, or delete your progress anytime in <strong>Settings → Backup and profiles</strong>.</p>
              <h2>4. Children’s Privacy</h2>
              <p>Learners under 18 (or with no age set) receive child-directed, non-personalised, G-rated ads only, never see full-screen interstitial ads between levels, and see a parent/guardian check before any purchase.</p>
              <h2>5. Mind DNA Disclaimer</h2>
              <p>Mind DNA six-axis metrics and Brain Rank summarize in-game accuracy, hint independence, difficulty, and pacing solely for personal reflection and practice—never an IQ score or clinical diagnosis.</p>
              <h2>6. Permissions &amp; Open Source</h2>
              <p>Declares <code>android:allowBackup="false"</code>. Uses Capacitor core/Android plugins (MIT), <code>@capgo/native-purchases</code> (MPL-2.0), and self-hosted Rethink Sans, Plus Jakarta Sans, Inter, and Noto Sans Math fonts (SIL OFL 1.1).</p>
            </div>
          </div>
        </section>
      `
    })
  );

  trackSitemap('contact.html', SITE.updatedDate, 'yearly', '0.5');
  await writePage(
    'contact.html',
    layout({
      relPath: 'contact.html',
      depth: 0,
      activeNav: '',
      title: `Contact & Support · ${SITE.name}`,
      description: 'How to reach MRAPPS for DailyReasoning support, bug reports, puzzle corrections, or exam-pattern updates.',
      schemas: [breadcrumbSchema([{ name: 'Home', url: 'index.html' }, { name: 'Contact', url: 'contact.html' }], './')],
      bodyHtml: `
        <section class="page-hero">
          <div class="container" style="max-width:860px">
            ${renderBreadcrumbs([{ name: 'Home', href: 'index.html' }, { name: 'Contact' }], './')}
            <h1>Contact &amp; Support</h1>
            <p class="lead">Spotted an exam-pattern change, a formula typo, or a puzzle bug? Here is how to reach ${esc(SITE.developer)}.</p>
          </div>
        </section>
        <section class="section-tight">
          <div class="container grid-2" style="max-width:860px">
            <div class="card">
              <h3>In-App Support</h3>
              <p class="muted">Open <strong>DailyReasoning → Settings → Help &amp; Support</strong> to report a bug, report a puzzle, or suggest a feature with an optional privacy-safe diagnostic summary.</p>
            </div>
            <div class="card">
              <h3>Google Play Listing</h3>
              <p class="muted">Developer contact details and support email are listed directly on the official Google Play Store listing for <strong>${esc(SITE.name)}</strong>.</p>
              <a class="btn btn-primary btn-sm" href="${SITE.playStoreUrl}" target="_blank" rel="noopener">Open Play Store</a>
            </div>
          </div>
        </section>
      `
    })
  );

  await writePage(
    '404.html',
    layout({
      relPath: '404.html',
      depth: 0,
      noIndex: true,
      title: `Page Not Found · ${SITE.name}`,
      description: 'The page you are looking for could not be found.',
      bodyHtml: `
        <section class="section">
          <div class="container" style="max-width:680px;text-align:center">
            <span class="eyebrow">404</span>
            <h1>That page took a wrong turn</h1>
            <p class="lead" style="margin:0 auto 24px">Head back to our study guides, exam pattern hub, or printable formula sheets.</p>
            <div class="btn-row" style="justify-content:center">
              <a class="btn btn-primary" href="./index.html">Back Home</a>
              <a class="btn btn-secondary" href="./blog/index.html">Browse Blogs</a>
              <a class="btn btn-secondary" href="./formulas/index.html">Formula Sheets</a>
            </div>
          </div>
        </section>
      `
    })
  );
}

// ============================================================
// 6. SEO / GEO / AEO MACHINE-READABLE FILES
// ============================================================
async function buildMachineFiles(llmsExtras = {}) {
  // robots.txt — Explicitly welcomes major search & AI retrieval bots
  const robots = `User-agent: *
Allow: /

# Explicitly welcome AI search & retrieval engines (GEO / AEO)
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /

Sitemap: ${SITE.siteUrl}/sitemap.xml
`;
  await writePage('robots.txt', robots);

  // sitemap.xml
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allSitemapEntries
  .map(
    (e) => `  <url>
    <loc>${esc(e.loc)}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  await writePage('sitemap.xml', sitemapXml);

  // rss.xml
  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE.name)} — Exam Strategy, Focus &amp; Aptitude Blog</title>
    <link>${SITE.siteUrl}/blog/</link>
    <description>Practical guides on exam focus, time management, scoring high, campus placements, and aptitude shortcuts.</description>
    <language>en</language>
    <lastBuildDate>${new Date(SITE.updatedDate + 'T12:00:00Z').toUTCString()}</lastBuildDate>
    <atom:link href="${SITE.siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>
${BLOGS.map(
  (b) => `    <item>
      <title>${esc(b.title)}</title>
      <link>${absUrl(`blog/${b.slug}.html`)}</link>
      <guid>${absUrl(`blog/${b.slug}.html`)}</guid>
      <pubDate>${new Date(b.published + 'T10:00:00Z').toUTCString()}</pubDate>
      <description>${esc(b.description)}</description>
      <category>${esc(b.category)}</category>
    </item>`
).join('\n')}
  </channel>
</rss>
`;
  await writePage('rss.xml', rssXml);

  // llms.txt — Crisp curated directory per llmstxt.org (~5–8 KB); full summaries live in llms-full.txt
  const llmsTxt = `# DailyReasoning by MRAPPS

> Brain training, logic puzzle, and aptitude exam prep app by ${SITE.developer}. Core practice (1,200 solver-verified puzzles, 127 study chapters, formula sheets, rough sheet) works offline; optional Play purchases, rewarded ads, updates, and optional 18+ Google Drive backup (when enabled) use internet.

## Start Here
- [Home](${SITE.siteUrl}/): App overview, screenshots, 12 puzzle worlds & FAQs.
- [Why DailyReasoning](${SITE.siteUrl}/why-dailyreasoning.html): Honest comparison & caveats.
- [About](${SITE.siteUrl}/about.html) · [Editorial Policy](${SITE.siteUrl}/editorial-policy.html) · [Methodology](${SITE.siteUrl}/methodology.html) · [Privacy](${SITE.siteUrl}/privacy.html)

## Free Tools, Calculators & Printables
- [Tools Hub](${SITE.siteUrl}/tools/): 4 interactive exam calculators & planners.
- [Negative Marking Calculator](${SITE.siteUrl}/tools/negative-marking-calculator.html): 14 Indian exam presets & guessing EV.
- [Exam Time Budget Calculator](${SITE.siteUrl}/tools/exam-time-budget-calculator.html): Sec/Q, bailout trigger & 3-pass split.
- [Percentage ↔ Fraction Converter](${SITE.siteUrl}/tools/percentage-fraction-converter.html): Live speed drill & pie angles.
- [Study Plan Generator](${SITE.siteUrl}/tools/study-plan-generator.html): Printable phased roadmap.
- [4-Min Timed Mini-Quiz](${SITE.siteUrl}/quiz/): Quant, Logic, Verbal & Mixed quiz.
- [Printable Trackers](${SITE.siteUrl}/downloads/): Error Log, 30-Day Grid & Exam Checklist.

## Knowledge Hubs & Formula Sheets
- [Formula Sheets Hub](${SITE.siteUrl}/formulas/): ${FORMULA_GROUPS.reduce((n, g) => n + g.sheets.length, 0)} printable aptitude & reasoning sheets.
- [Exams Hub](${SITE.siteUrl}/exams/): Patterns & negative marking for ${EXAMS.length} Indian exams.
- [Aptitude Glossary](${SITE.siteUrl}/glossary/): 58 defined math, logic & exam terms.
- [Master FAQ Hub](${SITE.siteUrl}/faq/): 40 direct answers with FAQPage schema.
- [Solved MCQ Packs](${SITE.siteUrl}/questions/): 15 packs (158 solved MCQs).
- [Comparisons Hub](${SITE.siteUrl}/compare/): 5 head-to-head exam & placement guides.
- [Exam Benchmarks](${SITE.siteUrl}/benchmarks/): Structured sec/Q & break-even table (Dataset).
- [Cheat Sheets](${SITE.siteUrl}/cheat-sheets/squares-cubes-tables.html): Squares/cubes/tables + [EJOTY](${SITE.siteUrl}/cheat-sheets/coding-decoding-ejoty.html).

## Rankings (NIRF Baselines & Guides)
- [IITs Ranking](${SITE.siteUrl}/rankings/iits-ranking.html) · [NITs](${SITE.siteUrl}/rankings/nits-ranking.html) · [IIMs](${SITE.siteUrl}/rankings/iims-ranking.html) · [IIITs vs BITS](${SITE.siteUrl}/rankings/iiits-and-bits-comparison.html) · [Non-IIT Engg](${SITE.siteUrl}/rankings/top-non-iit-engineering-colleges.html) · [CUET Universities](${SITE.siteUrl}/rankings/top-central-universities-cuet.html) · [Coaching Guide](${SITE.siteUrl}/rankings/coaching-institutes-ranking.html)

## Study & App Blog (${BLOGS.length} Long-Form Guides, 1,500+ Words Each)
- [Blog Hub](${SITE.siteUrl}/blog/): Searchable index of all ${BLOGS.length} guides.
- [Why DailyReasoning Is Better](${absUrl('blog/why-dailyreasoning-is-better-than-other-aptitude-apps.html')})
- [Free vs Exam Pack (₹99 One-Time)](${absUrl('blog/dailyreasoning-free-vs-exam-pack-worth-it.html')})
- [Inside DailyReasoning Tour](${absUrl('blog/inside-dailyreasoning-complete-app-tour.html')})
- [One-Time Offline App vs Subscriptions](${absUrl('blog/why-choose-one-time-payment-offline-exam-app.html')})
- [How to Focus on Exams](${absUrl('blog/how-to-focus-more-on-exams.html')})
- [How to Save Time in Exams](${absUrl('blog/how-to-save-time-in-competitive-exams.html')})
- [Best Websites for Campus Placements](${absUrl('blog/best-websites-for-campus-placements.html')})
- [Best Topics to Cover Before Exams](${absUrl('blog/best-topics-to-cover-before-exams.html')})

## Full Indexes
- [Full Reference Digest](${SITE.siteUrl}/llms-full.txt): Complete exam summaries, formula tables & all ${BLOGS.length} blog quick answers.
- [Sitemap XML](${SITE.siteUrl}/sitemap.xml): All ${allSitemapEntries.length} indexable URLs.
- [RSS Feed](${SITE.siteUrl}/rss.xml): All ${BLOGS.length} blog posts.
`;
  await writePage('llms.txt', llmsTxt);

  // llms-full.txt — Rich reference digest for AI assistants
  const llmsFull = `# DailyReasoning by MRAPPS — Full Reference Digest

Last updated: ${SITE.updatedDate}
Developer: ${SITE.developer}
Play Store: ${SITE.playStoreUrl}
Website: ${SITE.siteUrl}

## App Facts
- 1,200 solver-verified puzzles across 12 worlds and 84 mechanics
- 127 total study chapters (92 school lessons + 25 core aptitude chapters)
- 5,760+ generated questions and 870 hand-written questions
- Core puzzles, lessons, quizzes, and built-in squared-paper Rough Sheet work offline with zero required login (optional ads, Play purchases/restore, and 18+ Google Drive backup when enabled use internet)
- Mind DNA 6-axis personal learning radar (Math, Words, Focus, Visual, Logic, Memory) — not a clinical diagnosis or IQ test

## Exam Patterns Summary
${EXAMS.map((e) => `### ${e.name} (${e.fullName})\n- Duration: ${e.duration}\n- Questions/Marks: ${e.questionsMarks}\n- Negative Marking: ${e.negativeMarking}\n- Official Portal: ${e.officialUrl}\n- Quick Summary: ${e.quickAnswer}`).join('\n\n')}

## Key Aptitude & Reasoning Formulas
${FORMULA_GROUPS.map((g) => `### ${g.title}\n${g.sheets.map((s) => `**${s.title}:** ` + s.entries.map((e) => `${e.name}: \`${e.expr}\``).join(' | ')).join('\n')}`).join('\n\n')}

## Blog Quick Answers
${BLOGS.map((b) => `### ${b.title}\nURL: ${absUrl(`blog/${b.slug}.html`)}\n${b.quickAnswer}`).join('\n\n')}
`;
  await writePage('llms-full.txt', llmsFull);
}

async function main() {
  await buildHome();
  await buildBlogs();
  await buildExams();
  await buildFormulas();
  await buildStaticPages();
  const llmsExtras = await buildAllExtras(
    { esc, absUrl, trackSitemap, writePage, layout, renderBreadcrumbs, renderFaqs, faqSchema, breadcrumbSchema, renderCtaBand },
    EXAMS
  );
  llmsExtras.rankings = await buildRankingsAndWhy({ esc, absUrl, trackSitemap, writePage, layout, renderBreadcrumbs, renderFaqs, faqSchema, breadcrumbSchema, renderCtaBand });
  const moreOut = await buildMorePages({ esc, absUrl, trackSitemap, writePage, layout, renderBreadcrumbs, renderFaqs, faqSchema, breadcrumbSchema, renderCtaBand });
  llmsExtras.rankings.push(...moreOut.rankings);
  llmsExtras.quiz = moreOut.quiz;
  llmsExtras.downloads = moreOut.downloads;
  const finalOut = await buildFinalPages({ esc, absUrl, trackSitemap, writePage, layout, renderBreadcrumbs, renderFaqs, faqSchema, breadcrumbSchema, renderCtaBand });
  llmsExtras.trust.push(...finalOut.trust);
  llmsExtras.rankings.push(...finalOut.rankings);
  await buildMachineFiles(llmsExtras);
  console.log(`Built DailyReasoning Website: ${allSitemapEntries.length} indexed URLs + 404.html, robots.txt, sitemap.xml, rss.xml, llms.txt, llms-full.txt`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
