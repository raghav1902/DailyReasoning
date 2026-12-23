/* Runs before first paint, so the launch screen already matches the saved theme and motion settings. */
(function () {
  try {
    var root = document.documentElement.classList;
    var settings = (JSON.parse(localStorage.getItem('mindfinity.v1') || '{}') || {}).settings || {};
    var look = settings.appearance;
    if (look === 'dark' || (look === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)) root.add('bootDark');
    if (settings.reduced) root.add('bootReduced');
    // The full launch plays once a day. Later opens get the short one.
    if (localStorage.getItem('mindfinity.launchDay') === new Date().toDateString()) root.add('bootQuick');
  } catch (e) { /* Storage can be blocked; the default launch still works. */ }
})();
