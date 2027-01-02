// The home page. The first thing on it is a real question from the app.
import fs from 'node:fs';
import { SITE } from './site-config.mjs';
import { APP, F } from './facts.mjs';
import { askBlock } from './ask.mjs';
import { esc, figure, appLinks, renderFaqs, faqSchema, appSchema, ORG, paperBar, paperKey, paperFor, renderCtaBand, trackSitemap, layout } from './templates.mjs';

const FAQS = [
  { q: 'Is DailyReasoning free?', a: 'Yes. Nothing is sold in this release, and there are no ads. If that ever changes, we will say so here and in the app before it does.' },
  { q: 'Do I need an account?', a: 'No. Your progress is kept on your own phone or computer. You can copy a backup from Settings and restore it on another device.' },
  { q: 'Does it work without the internet?', a: 'Yes. Open it once with a connection and it saves itself. After that the lessons, questions, puzzles, mock papers and rough sheet work with no signal.' },
  { q: 'Can I use it in Hindi?', a: 'The app can be used in Hindi or English: lessons, maths, reasoning and general awareness questions. English starts first, and you change it in Settings. Questions that test English, and the company papers, stay in English.' },
  { q: 'Are these previous-year questions?', a: 'No. Every question is our own. The mock papers copy the sections, time and marks of the real exam, and not its questions.' },
  { q: 'Does it cover current affairs?', a: 'No. General awareness in the app is settled facts: history, polity, geography, economy and science. The app works offline, and news goes out of date. Use a newspaper or a monthly magazine for current affairs.' }
];
const PICKS = ['SSC CGL', 'SSC CHSL', 'RRB NTPC', 'RRB Group D', 'IBPS PO', 'SBI PO', 'CAT', 'TCS NQT', 'Infosys Systems Engineer', 'Wipro Elite NLTH', 'Accenture technical assessment', 'Cognizant GenC three-part test'];
const KINDS = [
  ['Video course app', 'Learning a chapter from the start, with a teacher', 'Hours of video need a lot of data, and watching can feel like practice when it is not'],
  ['Test-series site', 'Ranks against thousands of others, and previous-year papers', 'Most need a connection and an account, and many papers are paid'],
  ['Brain-game app', 'A light break for five minutes', 'The games are not made from an exam syllabus'],
  ['DailyReasoning', 'Daily practice with the method shown, full mock papers and lessons, offline and without an account', 'No videos, no teachers, no current affairs, no rank against other students', true]
];

// A book has a contents page. So does the app.
const INSIDE = [
  ['Lessons', '{{lessons}}', '{{aptitudeLessons}} on aptitude, {{classLessons}} for Classes 1 to 12, the rest for exam preparation'],
  ['Questions in levels, for your exam', '{{examLevels}}', 'in {{examSections}} sections, for each of {{examTracks}} exam tracks'],
  ['Questions in levels, for your class', '{{classLevels}}', 'for each class from 1 to 12'],
  ['Full mock papers', '{{paperMocks}}', 'government, railway, bank, CAT, GATE and company papers'],
  ['General awareness questions', '{{gaQuestions}}', 'in English and Hindi'],
  ['Puzzles', '{{puzzles}}', '{{puzzleTypes}} types of logic, memory and number puzzles'],
  ['Formula sheets', '{{formulaSheets}}', 'each with a shortcut and a common mistake'],
  ['Daily puzzle', '1', 'a new one every day']
];
// A few hundred bytes for each picture, shown in the phone until the real one has loaded.
const SMALL = JSON.parse(fs.readFileSync(new URL('./app-small.json', import.meta.url), 'utf8'));

// Signal falls to nothing, and the answers keep counting: the idea of the section in one drawing.
const signal = `<svg class="signal" viewBox="0 0 360 190" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Drawing: the phone signal drops to zero on a journey while the number of questions answered keeps rising"><path d="M6 158H354" opacity=".4"/><path d="M6 46C32 43 50 54 72 50S100 62 114 108 130 158 140 158H246C258 158 262 108 278 82S318 56 354 52" opacity=".55" stroke-dasharray="3 6"/><path d="M6 148C46 141 62 134 90 124S146 106 180 88 266 50 354 16" stroke="var(--accent)" stroke-width="2.6"/><circle cx="191" cy="82.500" r="5" fill="var(--accent)" stroke="none"/><path d="M140 158v8M246 158v8" opacity=".5"/><g stroke="none"><text x="6" y="34">Signal</text><text x="193" y="181" text-anchor="middle">No signal</text><text x="150" y="58" text-anchor="middle">Questions</text></g></svg>`;

export function buildHome(posts) {
  const pair = APP.pairs.find((p) => p.topic === 'Polity') || APP.pairs[0];
  const papers = PICKS.map((name) => APP.papers.find((p) => p.name === name)).filter(Boolean);
  const guide = Object.fromEntries(Object.entries(paperFor).map(([slug, name]) => [name, slug]));
  const side = (t, lang) => `<div${lang === 'hi' ? ' lang="hi"' : ''}><p class="pq">${esc(t.q)}</p><ol>${t.c.map((c, i) => `<li${i === pair.a ? ' class="yes"' : ''}>${esc(c)}</li>`).join('')}</ol></div>`;
  const pick = ['percentage-questions-what-is-the-base', 'tcs-nqt-pattern-80-questions-100-minutes', 'samay-aur-karya-bina-fraction', 'ssc-cgl-30-day-plan-with-dailyreasoning', 'pseudocode-questions-campus-tests-solved', 'how-to-stop-making-silly-mistakes-in-exams', 'ssc-chsl-rrb-group-d-ibps-sbi-clerk-guide'].map((s) => posts.find((p) => p.slug === s)).filter(Boolean);
  const [lead, ...rest] = pick.length > 2 ? pick : posts.slice(0, 5);
  const shot = (name, alt, eager) => `<figure class="phone"><img${SMALL[name] ? ` style="background-image:url(${SMALL[name]})"` : ''} src="./assets/images/app-${name}.webp" alt="${esc(alt)}" width="780" height="1600"${eager ? '' : ' loading="lazy" decoding="async"'}></figure>`;

  const bodyHtml = `
<div class="home">
<section class="container hero">
  <div class="hero-copy"><h1>Try one question. See how it is solved.</h1>
    <p class="lead">That is how DailyReasoning works, every day. Aptitude, reasoning and general awareness for SSC, railway, bank, CAT and campus tests, and lessons for Classes 1 to 12.</p>
    <div class="btn-row">${appLinks({ prefix: './', medium: 'hero', campaign: 'home' })}</div>
    <ul class="hero-facts"><li>English and Hindi</li><li>Works offline</li><li>No ads, no account</li></ul></div>
  ${askBlock({ prefix: './' })}
</section>

<section class="band container" aria-labelledby="day">
  <h2 id="day">A day in the app is three small jobs</h2>
  <ol class="day">
    <li>${shot('home', 'The home screen of the app. Today’s plan lists a lesson, aptitude and practice')}<b class="n">1</b><h3>Open today’s plan</h3><p>The app has already chosen what comes next: a short lesson, your next question, and some mixed practice. You only press Start.</p></li>
    <li>${shot('question', 'A question about cutting ribbon, answered correctly, with the steps shown under “How to solve it”')}<b class="n">2</b><h3>Answer, then read the method</h3><p>Every question shows how it is solved, right or wrong. There is a rough sheet for the working and one hint a day.</p></li>
    <li>${shot('review', 'The review screen. It counts the questions to fix now and the ones that come back after 3, 10 and 30 days')}<b class="n">3</b><h3>Meet your mistakes again</h3><p>A question you missed waits in Review. Get it right, and it comes back after 3, 10 and 30 days, until you really know it.</p></li>
  </ol>
</section>

<section class="night band" aria-labelledby="papers"><div class="container">
  <h2 id="papers">The whole paper, on the real clock</h2>
  <p class="lead" style="margin-top:16px">{{paperMocks}} full papers with the sections, minutes and marks of each exam, filled with our own questions. Each bar is as long as its paper. A gap means that section closes when its time is over.</p>
  <ul class="papers two">${papers.map((p) => `<li><div class="paper-head">${guide[p.name] ? `<a href="./exams/${guide[p.name]}.html">${esc(p.name)}</a>` : `<b>${esc(p.name)}</b>`}<span>${p.questions} questions, ${p.minutes} min</span></div>${paperBar(p)}</li>`).join('')}</ul>
  ${paperKey(papers)}
  <p class="muted" style="max-width:68ch">SSC and railway papers include general awareness, with settled facts and no current affairs. Companies do not publish full patterns, so those papers follow what test takers and prep sites report. They hold the multiple-choice part only, not coding or speaking.</p>
  <div class="btn-row"><a class="btn btn-white" href="./app/">Take a mock paper</a><a class="more" href="./exams/index.html">Read the exam guides</a></div>
</div></section>

${pair ? `<section class="band container" aria-labelledby="hindi">
  <h2 id="hindi">Think in the language you think in. <span lang="hi">हिंदी में भी।</span></h2>
  <p class="lead" style="margin-top:16px">Lessons, maths, reasoning and awareness questions are in English and Hindi. You can change the language at any time and keep your progress.</p>
  <div class="pair">${side(pair.en, 'en')}${side(pair.hi, 'hi')}</div>
  <p style="margin:18px 0 0"><a class="more" href="./blog/index.html?lang=hi" lang="hi">हिंदी में लेख पढ़ें</a></p>
</section>` : ''}

<section class="band container" aria-labelledby="offline"><div class="split even">
  <div><h2 id="offline">No signal is not a day off</h2><p class="lead" style="margin-top:16px">Open the app once with a connection and it saves itself on your device. On the train, in the village, or when the data pack is over, it works the same.</p>${signal}</div>
  <div class="two-lists"><div><h3>Works with no internet</h3><ul><li>{{lessons}} lessons and {{formulaSheets}} formula sheets</li><li>Every question and mock paper</li><li>{{puzzles}} puzzles and the daily puzzle</li><li>Rough sheet, review list and progress</li></ul></div><div><h3>Needs internet</h3><ul><li>Opening it the first time</li><li>Getting a new version</li><li>Reading this website</li></ul></div></div>
</div></section>

<section class="band container" aria-labelledby="inside"><div class="split">
  <div class="stick"><h2 id="inside">The contents page</h2><p class="lead" style="margin-top:16px">At ten questions a day, the levels of one exam last a whole year.</p></div>
  <dl class="contents">${INSIDE.map(([name, n, note]) => `<div><dt>${name}<small>${note}</small></dt><dd>${n}</dd></div>`).join('')}</dl>
</div></section>

<section class="band container" aria-labelledby="parents"><div class="split">
  <div class="stick"><h2 id="parents">If the phone is going to a child</h2><p class="lead" style="margin:16px 0 20px">The same app has lessons for Classes 1 to 12. Here is what a parent usually wants to know first.</p><a class="more" href="./blog/choose-learning-app-child-under-13.html">How to choose an app for a child under 13</a></div>
  <ul class="plain-facts"><li><strong>${APP.hasAdSdk ? 'No ads in this release' : 'No ads, and no ad software inside'}</strong><span>Nothing to tap by mistake between two sums.</span></li><li><strong>No account and no phone number</strong><span>The name and age typed at the start stay on the device.</span></li><li><strong>No chat and no strangers</strong><span>There is no feed, no comments and nobody to talk to.</span></li><li><strong>Nothing to buy in this release</strong><span>If that changes, a parent check comes before any payment.</span></li></ul>
</div></section>

<section class="band container" aria-labelledby="compare">
  <h2 id="compare">Which kind of app do you need?</h2>
  <p class="lead" style="margin-top:16px">Often more than one. Here is where each kind is the better choice, and that includes ours.</p>
  <div class="table-wrap stack"><table><thead><tr><th scope="col">Kind of app</th><th scope="col">Choose it for</th><th scope="col">Know before you start</th></tr></thead><tbody>${KINDS.map(([a, b, c, ours]) => `<tr${ours ? ' class="ours"' : ''}><th scope="row">${a}</th><td data-l="Good for">${b}</td><td data-l="Know first">${c}</td></tr>`).join('')}</tbody></table></div>
  <a class="more" href="./blog/why-dailyreasoning-is-better-than-other-aptitude-apps.html">Read the full comparison</a>
</section>

<section class="band container" aria-labelledby="posts">
  <h2 id="posts" style="margin-bottom:34px">Read before you practise</h2>
  <div class="split even"><a class="lead-post" href="./blog/${lead.slug}.html"><div class="smoke art">${figure(lead.art)}</div><div><h3>${esc(lead.title)}</h3><p>${esc(lead.description)}</p></div></a>
  <div><ul class="rows">${rest.slice(0, 4).map((p) => `<li><a class="row-post" href="./blog/${p.slug}.html"${p.lang === 'hi' ? ' lang="hi"' : ''}><h3>${esc(p.title)}</h3><span class="meta">${esc(p.label)}, ${p.minutes} ${p.lang === 'hi' ? 'मिनट' : 'min'}</span></a></li>`).join('')}</ul><p style="margin:14px 0 0"><a class="more" href="./blog/index.html">All ${posts.length} posts</a></p></div></div>
</section>

<section class="band container" aria-labelledby="faq"><div class="split"><div class="stick"><h2 id="faq">Before you start</h2></div>${renderFaqs(FAQS)}</div></section>
</div>
${renderCtaBand('./', { campaign: 'home' })}`;

  trackSitemap('index.html');
  return layout({
    relPath: 'index.html', home: true,
    title: 'DailyReasoning: aptitude practice for SSC, RRB, bank and CAT',
    description: `Try a real question now and see how it is solved. ${F.paperMocks} full mock papers, ${F.lessons} lessons and ${F.puzzles} puzzles in English and Hindi. Works offline, no account.`,
    schemas: [{ '@context': 'https://schema.org', ...ORG }, { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: `${SITE.siteUrl}/`, inLanguage: ['en-IN', 'hi-IN'] }, appSchema(), faqSchema(FAQS)],
    bodyHtml
  });
}
