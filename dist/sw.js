const CACHE = 'mindfinity-campaign-v1.5.0';
const CORE_ASSETS = [
  './', './index.html', './privacy.html', './manifest.webmanifest', './style.css', './look.css',
  './app.js', './boot.js', './launch.js', './rough-sheet.js', './controller.js', './engine.js', './rules.js', './guide.js', './expert.js', './grid-logic.js', './play-modes.js', './streak.js',
  './ui.js', './scenes.js', './config.js', './ads.js', './analytics.js', './profiles.js', './settings-ui.js', './account-ui.js',
  './notifications.js', './widget.js', './cloud-backup.js', './auth-client.js', './dna.js', './learning-engine.js', './learning-paths.js', './world-data.js', './level-books.js',
  './placement-packs.js', './exam-mocks.js', './mock-patterns.js', './store.js', './aptitude.js', './early.js', './late.js',
  './fonts/rethink-sans.woff2', './fonts/plus-jakarta-sans-latin.woff2', './fonts/study-math-inter.woff2', './fonts/study-math-symbols.woff2', './icon.svg', './icon-192.png', './icon-512.png'
];
const DEFERRED_ASSETS = [
  './prep-curriculum.js', './gen-tools.js', './more-generators.js', './verbal-generators.js', './school-generators.js', './question-supply.js', './practice-bank.js', './placement-questions.js', './original-bank.js', './formula-sheets.js',
  './path-lessons.js', './class-reasoning.js', './school-lessons.js', './exam-plans.js', './exam-generators.js', './word-bank.js', './extra-lessons.js', './aptitude-quant.js', './aptitude-other.js',
  './campaign.json', './art/hero.svg', './art/practice.svg', './art/daily.svg', './art/endless.svg', './art/workout.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => key.startsWith('mindfinity-') && key !== CACHE);
    await Promise.all(old.map(key => caches.delete(key)));
    const cache = await caches.open(CACHE);
    await cache.addAll(DEFERRED_ASSETS);
    await self.clients.claim();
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










