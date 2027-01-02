const CACHE = 'mindfinity-campaign-v1.6.3';
// Everything the first screen needs. The browser takes this list whole or not at all, so a new version never starts with a file missing.
const CORE_ASSETS = [
  './', './index.html', './privacy.html', './manifest.webmanifest', './style.css', './look.css',
  './app.js', './boot.js', './launch.js', './rough-sheet.js', './controller.js', './engine.js', './rules.js', './guide.js', './expert.js', './grid-logic.js', './play-modes.js', './streak.js',
  './ui.js', './scenes.js', './config.js', './ads.js', './analytics.js', './profiles.js', './settings-ui.js', './account-ui.js',
  './notifications.js', './widget.js', './cloud-backup.js', './auth-client.js', './dna.js', './learning-engine.js', './study-log.js', './question-tools.js', './learning-paths.js', './study-plan.js', './plan.js', './sound.js', './glide.js', './motion.js', './moments.js', './badges.js', './lesson.js', './puzzle-levels.js', './puzzle-picks.js', './world-data.js', './level-books.js',
  './placement-packs.js', './exam-mocks.js', './mock-patterns.js', './mock-sections.js', './mock-build.js', './i18n.js', './fact-quiz.js', './fact-banks.js', './store.js', './aptitude.js', './early.js', './late.js',
  './prep-curriculum.js', './gen-tools.js', './more-generators.js', './verbal-generators.js', './school-generators.js', './question-supply.js', './practice-bank.js', './placement-questions.js', './original-bank.js', './formula-sheets.js',
  './formula.js', './path-lessons.js', './class-reasoning.js', './school-lessons.js', './exam-plans.js', './exam-generators.js', './word-bank.js', './extra-lessons.js', './aptitude-quant.js', './aptitude-other.js',
  './pseudo-generators.js',
  './fonts/geist.woff2', './fonts/plus-jakarta-sans-latin.woff2', './fonts/study-math-inter.woff2', './fonts/study-math-symbols.woff2', './icon.svg', './icon-192.png', './icon-512.png'
];
// What is opened later. It is fetched in the background, and a file that fails is kept the first time it is used.
const DEFERRED_ASSETS = [
  './ga-society.js', './ga-science.js', './tech-bank.js', './news.js', './news/2026-07.js', './news/2026-08.js', './news/2026-09.js', './news/2026-10.js', './news/2026-11.js', './news/2026-12.js',
  './current-affairs.js', './speed-maths.js', './word-cards.js', './word-deck.js', './friend-quiz.js', './mock-log.js', './why-wrong.js', './week-report.js', './note-list.js', './read-aloud.js',
  './hi/index.js', './hi/ui.js', './hi/puzzles.js', './hi/questions.js', './hi/lessons.js', './hi/school.js', './hi/made.js', './hi/made-school.js', './hi/extra.js',
  './campaign.json', './art/hero.svg', './art/practice.svg', './art/daily.svg', './art/endless.svg', './art/workout.svg'
];

// Asks the site whether each file changed. Without this the browser's own store can hand over an old file, and two versions are mixed.
const fresh = url => new Request(url, { cache: 'no-cache' });

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE_ASSETS.map(fresh))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => key.startsWith('mindfinity-') && key !== CACHE);
    await Promise.all(old.map(key => caches.delete(key)));
    const cache = await caches.open(CACHE);
    await self.clients.claim();
    await Promise.allSettled(DEFERRED_ASSETS.map(url => cache.add(fresh(url))));
  })());
});

async function serve(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(new URL(location.origin).hostname);
  if (cached && !local) return cached;

  let response;
  try {
    response = await fetch(request, local ? { cache: 'no-store' } : {});
  } catch (error) {
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const home = await cache.match('./index.html');
      if (home) return home;
    }
    throw error;
  }
  if (response.ok && (local ? cached : !cached)) {
    try { await cache.put(request, response.clone()); } catch { /* A full cache can still serve the live file. */ }
  }
  return response;
}

self.addEventListener('fetch', event => {
  if (event.request.method === 'GET' && new URL(event.request.url).origin === location.origin) {
    event.respondWith(serve(event.request));
  }
});










