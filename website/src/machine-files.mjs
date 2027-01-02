// Files for search engines, feed readers and AI assistants.
import { SITE } from './site-config.mjs';
import { APP, fill } from './facts.mjs';
import { esc, absUrl, sitemapEntries } from './templates.mjs';
import { EXAMS, FORMULA_GROUPS } from './study-pages.mjs';

const AVAILABLE = SITE.playLive
  ? `The Android app is on Google Play (${SITE.packageId}). The same app also runs in a browser at ${SITE.siteUrl}/app/.`
  : `The app runs in a browser at ${SITE.siteUrl}/app/. It is not on Google Play yet.`;
const FACTS = [
  '{{lessons}} lessons: {{aptitudeLessons}} on aptitude, {{classLessons}} for Classes 1 to 12, and short sets for exam preparation.',
  '{{examLevels}} questions for each of {{examTracks}} exam tracks. {{paperMocks}} full mock papers with the sections, time and marks of the exam.',
  '{{gaQuestions}} general awareness questions on facts that do not change with the news. There is no current affairs section, because the app works offline.',
  '{{puzzles}} puzzles of {{puzzleTypes}} types, {{formulaSheets}} formula sheets, and a daily puzzle.',
  'In Hindi and English. English-language questions and company papers stay in English.',
  `No account. Works offline after the first visit. Progress stays on the device.${APP.hasAdSdk ? '' : ' This release has no advertising SDK and shows no ads.'}`
];
const posts2 = (posts, lang) => posts.filter((p) => (p.lang || 'en') === lang);

export function machineFiles(posts) {
  const pages = sitemapEntries(), line = (rel, name, text) => `- [${name}](${absUrl(rel)}): ${text}`;
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE.siteUrl}/sitemap.xml\n`;
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((e) => `<url><loc>${esc(e.loc)}</loc><lastmod>${e.lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  const feed = [...posts].sort((a, b) => b.published.localeCompare(a.published));
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>DailyReasoning blog</title>
<link>${absUrl('blog/index.html')}</link>
<description>Exam patterns, study methods and worked questions, in English and Hindi.</description>
<language>en-IN</language>
<lastBuildDate>${new Date(SITE.updatedDate + 'T06:00:00Z').toUTCString()}</lastBuildDate>
<atom:link href="${SITE.siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>
${feed.map((p) => `<item><title>${esc(fill(p.title))}</title><link>${absUrl(`blog/${p.slug}.html`)}</link><guid isPermaLink="true">${absUrl(`blog/${p.slug}.html`)}</guid><pubDate>${new Date(p.published + 'T06:00:00Z').toUTCString()}</pubDate><description>${esc(fill(p.description))}</description><category>${esc(p.category)}</category></item>`).join('\n')}
</channel></rss>
`;
  const llms = fill(`# DailyReasoning

> A practice app by ${SITE.developer} for aptitude, reasoning, general awareness and school maths in India. ${AVAILABLE}

${FACTS.map((f) => `- ${f}`).join('\n')}

## Start here
${line('index.html', 'Home', 'what the app does, with a question to try.')}
${line('why-dailyreasoning.html', 'Why this app', 'what it does well and what it does not do.')}
${line('about.html', 'About', 'who makes it and how the questions are made.')}
${line('privacy.html', 'Privacy', 'what stays on the device, and the rules for children under 13.')}
${line('faq/index.html', 'Questions people ask', 'short answers about the app and the exams.')}

## Exam patterns
${EXAMS.map((e) => line(`exams/${e.slug}.html`, e.name, `${e.questionsMarks}. ${e.duration}. Wrong answer: ${e.negativeMarking}.`.replace(/\.\./g, '.'))).join('\n')}

## Formula sheets and tools
${FORMULA_GROUPS.map((g) => line(`formulas/${g.slug}.html`, g.shortTitle, g.description)).join('\n')}
${line('tools/index.html', 'Tools', 'negative marking, time per question, percentage to fraction, study plan.')}
${line('questions/index.html', 'Solved questions', 'sets of worked questions by topic.')}

## Blog
${posts2(posts, 'en').map((p) => line(`blog/${p.slug}.html`, p.title, p.description)).join('\n')}
${posts2(posts, 'hi').length ? `\n## Blog in Hindi\n${posts2(posts, 'hi').map((p) => line(`blog/${p.slug}.html`, p.title, p.description)).join('\n')}\n` : ''}
## More
- [Long version](${SITE.siteUrl}/llms-full.txt): every exam pattern, formula and short answer in one file.
- [Sitemap](${SITE.siteUrl}/sitemap.xml)
- [RSS](${SITE.siteUrl}/rss.xml)
`);
  const full = fill(`# DailyReasoning: long version

Updated ${SITE.updatedDate}. ${AVAILABLE}

${FACTS.map((f) => `- ${f}`).join('\n')}

## Exam patterns
${EXAMS.map((e) => `### ${e.name} (${e.fullName})\n${e.quickAnswer}\n- Time: ${e.duration}\n- Questions and marks: ${e.questionsMarks}\n- Wrong answer: ${e.negativeMarking}\n${e.sections.map((s) => `- ${s.name}: ${s.questions} questions, ${s.marks} marks, ${s.time}`).join('\n')}\n- Official site: ${e.officialUrl}${e.checked ? `\n- Checked: ${e.checked}${e.source ? ` against ${e.source.url}` : ''}` : ''}`).join('\n\n')}

## Formulas
${FORMULA_GROUPS.map((g) => `### ${g.title}\n${g.sheets.map((s) => `**${s.title}**\n${s.entries.map((x) => `- ${x.name}: ${x.expr}`).join('\n')}`).join('\n')}`).join('\n\n')}

## Short answers from the blog
${posts.map((p) => `### ${p.title}\n${absUrl(`blog/${p.slug}.html`)}\n${p.quickAnswer}`).join('\n\n')}
`);
  return { 'robots.txt': robots, 'sitemap.xml': sitemap, 'rss.xml': rss, 'llms.txt': llms, 'llms-full.txt': full };
}
