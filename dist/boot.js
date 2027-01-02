/* Runs before first paint, so the launch screen already has the saved theme, and says something true about this learner:
   their week on the ring, the streak and the days to the exam. It only reads; the page below it is drawn by app.js. */
(function () {
  try {
    var html = document.documentElement, root = html.classList;
    var state = JSON.parse(localStorage.getItem('mindfinity.v1') || '{}') || {};
    var settings = state.settings || {}, player = state.player || {}, look = settings.appearance;
    if (look === 'dark' || (look === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)) root.add('bootDark');
    if (settings.reduced) root.add('bootReduced');
    // The full launch plays once a day. Later opens get the short one.
    if (localStorage.getItem('mindfinity.launchDay') === new Date().toDateString()) root.add('bootQuick');
    if (!player.onboardingDone) return;
    if (state.pro && (state.pro.active === true || state.pro.trialEnds > Date.now())) root.add('bootPro');

    var now = new Date(), day = function (n) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + n);
      return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    };
    var on = function (n) { return !!((state.playedDays || {})[day(n)] || (state.shieldedDays || {})[day(n)]); };
    var css = function (name, value) { html.style.setProperty(name, value); };
    var words = function (text) { return '"' + String(text).replace(/["\\<>\u0000-\u001f]/g, '') + '"'; };
    // The ring is this week, from Monday: a full part is a day that was practised, a half-bright one is today.
    var today = (now.getDay() + 6) % 7;
    for (var i = 0; i < 7; i++) css('--day' + i, on(i - today) ? '1' : i === today ? '.45' : '.16');
    var streak = 0, from = on(0) ? 0 : -1;
    while (streak < 2000 && on(from - streak)) streak++;
    var hindi = localStorage.getItem('mindfinity.lang') === 'hi';
    var hour = now.getHours(), part = hour < 4 || hour >= 17 ? 2 : hour < 12 ? 0 : 1, hello = (hindi ? ['सुप्रभात', 'नमस्ते', 'शुभ संध्या'] : ['Good morning', 'Good afternoon', 'Good evening'])[part];
    var exam = /^\d{4}-\d{2}-\d{2}$/.test(player.examDate || '') ? Math.round((Date.parse(player.examDate + 'T12:00:00Z') - Date.parse(day(0) + 'T12:00:00Z')) / 864e5) : -1;
    var notes = [];
    if (streak > 1) notes.push(hindi ? 'लगातार ' + streak + ' दिन' : streak + ' days in a row');
    if (exam === 0) notes.push(hindi ? 'परीक्षा आज है' : 'Exam today');
    else if (exam > 0) notes.push(hindi ? 'परीक्षा में ' + exam + ' दिन बाक़ी' : exam + (exam === 1 ? ' day' : ' days') + ' to your exam');
    var first = String(player.name || '').trim().split(/\s+/)[0];
    css('--hello', words(first ? hello + ', ' + first : hello));
    if (notes.length) { css('--note', words(notes.join('  ·  '))); root.add('bootNote'); }
    root.add('bootKnown');
  } catch (e) { /* Storage can be blocked; the default launch still works. */ }
})();

/* If app.js cannot start (a file is missing, or the phone's browser is too old for it), nothing else would ever take the
   launch screen away. This says so and offers another try. Written in old-style code, because it must run where app.js does not.
   Its words are here in both languages, because the word lists load with the app. */
(function () {
  var box = null, cause = '', hindi = false;
  try { hindi = localStorage.getItem('mindfinity.lang') === 'hi'; } catch (e) { /* English, then. */ }
  var WORDS = hindi ? {
    failed: 'ऐप खुल नहीं पाया', slow: 'ऐप खुलने में ज़्यादा समय ले रहा है', again: 'फिर से खोलें',
    failedNote: 'आपकी प्रोग्रेस इसी फ़ोन में सुरक्षित है। ऐप को फिर से खोलें।', slowNote: 'थोड़ा इंतज़ार करें, या फिर से खोलें। आपकी प्रोग्रेस सुरक्षित है।',
    oldNote: 'इस फ़ोन का ब्राउज़र पुराना है। Play Store से Chrome और Android System WebView अपडेट करें, फिर ऐप खोलें। आपकी प्रोग्रेस सुरक्षित है।'
  } : {
    failed: 'The app could not open', slow: 'The app is taking long to open', again: 'Open it again',
    failedNote: 'Your progress is safe on this phone. Open the app again.', slowNote: 'Wait a little, or open it again. Your progress is safe.',
    oldNote: 'The browser on this phone is old. Update Chrome and Android System WebView from the Play Store, then open the app. Your progress is safe.'
  };
  var splash = function () { return document.getElementById('appSplash'); };
  var started = function () { var main = document.getElementById('main'); return !!(main && main.children.length); };
  var drawing = function (show) {
    var parts = document.querySelectorAll('#appSplash > .splashInner, #appSplash > .splashMaker');
    for (var i = 0; i < parts.length; i++) parts[i].style.display = show ? '' : 'none';
  };
  function clear() {
    if (!box) return;
    box.parentNode.removeChild(box); box = null; drawing(true);
    if (splash()) splash().setAttribute('aria-hidden', 'true');
  }
  function show(kind) {
    var screen = splash();
    if (!screen || started()) return;
    clear();
    box = document.createElement('div');
    box.setAttribute('role', 'alert'); box.setAttribute('translate', 'no'); box.className = 'bootError';
    box.style.cssText = 'position:relative;display:grid;gap:12px;max-width:340px;text-align:center;cursor:auto';
    var title = document.createElement('h1'), note = document.createElement('p'), button = document.createElement('button');
    title.textContent = WORDS[kind === 'slow' ? 'slow' : 'failed']; title.style.cssText = 'margin:0;font-size:1.5rem;line-height:1.25';
    note.textContent = WORDS[kind + 'Note']; note.style.cssText = 'margin:0;font-size:1rem;line-height:1.5';
    button.type = 'button'; button.className = 'primary'; button.textContent = WORDS.again; button.style.cssText = 'justify-self:center;min-height:48px;margin-top:8px;padding:0 24px';
    button.onclick = again;
    box.appendChild(title); box.appendChild(note); box.appendChild(button);
    drawing(false); screen.removeAttribute('aria-hidden'); screen.appendChild(box);
  }
  /* A half-saved copy of the app can be the cause. It is thrown away only when the site answers, or an offline learner would have no app left. Progress is not in it. */
  function again() {
    var reload = function () { location.reload(); };
    if (!window.fetch || !window.caches) return reload();
    fetch('./manifest.webmanifest?again=' + Date.now(), { cache: 'no-store' }).then(function (answer) {
      if (!answer.ok) return null;
      return caches.keys().then(function (keys) { return Promise.all(keys.map(function (key) { return key.indexOf('mindfinity-') === 0 ? caches.delete(key) : null; })); });
    }).then(reload, reload);
  }
  // The newest things that the app cannot do without. Chrome and WebView have had both since version 98.
  var old = typeof structuredClone !== 'function' || !Array.prototype.findLast;
  // Wait a moment first: an error that the app gets over by itself is not worth a message.
  function failed(why) { cause = cause || (old || /SyntaxError/.test(why) ? 'old' : 'failed'); setTimeout(function () { show(cause); }, 700); }
  window.addEventListener('error', function (e) {
    if (started()) return;
    if (e.target && e.target.tagName === 'SCRIPT') failed('');
    else if (e.target === window) failed(String(e.message) + ' ' + String(e.error && e.error.name));
  }, true);
  window.addEventListener('unhandledrejection', function (e) { if (!started()) failed(String(e.reason && e.reason.name)); });
  // No error, but nothing on the screen either: a very slow network.
  setTimeout(function () { if (!cause) show('slow'); }, 20000);
  // The app may still arrive after the message.
  var look = setInterval(function () { if (started()) { clearInterval(look); clear(); } }, 500);
})();
