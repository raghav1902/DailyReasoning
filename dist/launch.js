/* Launch screen hand-off: the splash logo travels to its place in the header (or the setup form) while the page rises in. */
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const centre = box => [box.left + box.width / 2, box.top + box.height / 2];

function raisePage() {
  const page = document.querySelector('#main .homePage') || document.querySelector('#main');
  [...(page?.children || [])].slice(0, 7).forEach((el, i) => el.animate(
    [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }],
    { duration: 420, delay: 120 + i * 55, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }
  ));
}

/* Setup is done: its logo travels to the header of the page that replaces it, the same move the launch screen makes. */
export function carryLogo(logo, { reduced = false } = {}) {
  if (reduced || !logo?.animate || !logo.getBoundingClientRect) return () => {};
  const from = logo.getBoundingClientRect(), flying = logo.cloneNode();
  // Call this once the new page is drawn. Only a page that keeps the header logo gets the flight.
  return toHeader => {
    const home = toHeader && document.querySelector('.topBar .brand img');
    if (!home || !from.width || from.bottom < 0) return;
    const to = home.getBoundingClientRect(), [x0, y0] = centre(from), [x1, y1] = centre(to);
    flying.className = 'flyingLogo';
    Object.assign(flying.style, { left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', height: from.height + 'px' });
    document.body.append(flying);
    home.style.visibility = 'hidden';
    raisePage();
    const land = () => { home.style.visibility = ''; flying.remove(); };
    flying.animate(
      [{ transform: 'none' }, { transform: `translate(${x1 - x0}px,${y1 - y0}px) scale(${to.width / from.width})` }],
      { duration: 420, easing: 'cubic-bezier(.6,0,.1,1)', fill: 'forwards' }
    ).finished.then(land, land);
  };
}

export function playLaunch(splash, { reduced = false } = {}) {
  if (!splash?.classList?.add) return;
  const quick = !!document.documentElement?.classList?.contains?.('bootQuick');
  try { localStorage.setItem('mindfinity.launchDay', new Date().toDateString()); } catch { /* Full launch next time. */ }

  let left = false;
  const leave = () => {
    if (left) return;
    left = true;
    if (reduced || !splash.animate) { splash.classList.add('hide'); return; }
    raisePage();
    const badge = splash.querySelector('.splashBadge');
    const logo = document.querySelector('.wizardBrand img') || document.querySelector('.topBar .brand img');
    // A shared-puzzle link opens on a page without the header logo, so just fade there.
    if (!badge || !logo) { splash.classList.add('hide'); return; }
    const target = logo.getBoundingClientRect();
    const [x0, y0] = centre(badge.getBoundingClientRect()), [x1, y1] = centre(target);
    splash.classList.add('leaving');
    logo.style.visibility = 'hidden';
    const land = () => { logo.style.visibility = ''; splash.classList.add('hide'); };
    badge.animate(
      [{ transform: 'none' }, { transform: `translate(${x1 - x0}px,${y1 - y0}px) scale(${target.width / badge.offsetWidth})` }],
      { duration: 480, easing: 'cubic-bezier(.6,0,.1,1)', fill: 'forwards' }
    ).finished.then(land, land);
  };

  if (reduced) { leave(); return; }
  splash.addEventListener('click', leave, { once: true });
  // The page is ready by now, so nothing is waited for but the drawing itself, and then just long enough to read the line.
  const running = splash.getAnimations?.({ subtree: true }) || [];
  Promise.race([Promise.allSettled(running.map(a => a.finished)), wait(2000)])
    .then(() => wait(quick ? 60 : 420)).then(leave);
}
