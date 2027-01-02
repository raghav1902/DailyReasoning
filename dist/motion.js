/* How pages move. One place decides it, so every screen feels the same:
   - Going deeper, the parts of a page come in from the right; going back, from the left. Between tabs they follow the tabs.
   - Parts arrive one after another, top first. What is below the fold does not move.
   - Numbers marked data-count climb to their value, and rings and bars fill (CSS, while the page has .arriving).
   Only transform and opacity move, for under half a second, and a tap is never blocked. Reduced motion turns it all off. */
const EASE = 'cubic-bezier(.2,.85,.25,1)', FROM = { next: [30, 0], back: [-30, 0], up: [0, 16] };
/* Wrappers that only lay things out. Their children are the parts. */
const LAYOUT = '.toolPage,.toolCols,.toolMain,.toolSide,.homePage,.homeMain,.homeSide,.homeCols,.playPage,.playCols,.practicePage,.progPage,.aptPage,.learnPage,.chapterPage,.settings,.setGroups,.setup,.resPage,.resBody,.badgePage,.qScreen,.playSide,.playMain,.learnTabBody,.gamePanel,.boardPanel,.examOptions,.puzzleSetup';

export function partsOf(root, skip = '', limit = 9) {
  const out = [];
  const walk = el => { for (const child of el.children) { if (out.length >= limit) return; if (skip && child.matches(skip)) continue; if (child.matches(LAYOUT)) walk(child); else if (child.getClientRects().length) out.push(child); } };
  walk(root);
  return out;
}

export function createMotion(root, { reduced = () => false } = {}) {
  let timer = 0, waiting = '', stay = '';
  const still = () => reduced() || typeof root?.animate !== 'function';

  /* Call it before or after the page is drawn: it runs when the drawing is done and before anything is shown.
     `skip` is what stays still, such as the progress strip between two questions. */
  function arrive(way = 'up', skip = '') {
    if (still()) return;
    const first = !waiting;
    waiting = way; stay = skip;
    if (first) queueMicrotask(() => {
      const [x, y] = FROM[waiting] || FROM.up, high = innerHeight;
      waiting = '';
      let i = 0;
      for (const part of partsOf(root, stay)) {
        if (part.getBoundingClientRect().top > high) continue;
        part.animate([{ opacity: 0, transform: `translate3d(${x}px,${y}px,0)` }, { opacity: 1, transform: 'none' }], { duration: 400, delay: Math.min(i++, 7) * 36, easing: EASE, fill: 'backwards' });
      }
      root.classList.add('arriving');
      clearTimeout(timer);
      timer = setTimeout(() => root.classList.remove('arriving'), 1500);
      countUp(root);
    });
  }

  function countUp(host) {
    if (still()) return;
    for (const el of host.querySelectorAll('[data-count]')) {
      const end = Number(el.dataset.count), text = el.textContent, start = performance.now(), after = el.dataset.after || '';
      if (!(end > 1)) continue;
      const step = now => {
        if (!el.isConnected) return;
        const t = Math.min(1, (now - start) / 850), at = Math.round(end * (1 - (1 - t) ** 4));
        el.textContent = t === 1 ? text : at.toLocaleString('en') + after;
        if (t < 1) requestAnimationFrame(step);
      };
      el.textContent = '0' + after;
      requestAnimationFrame(step);
    }
  }
  /* A puzzle board puts itself together, from the middle outwards. `scale` leaves each tile's own transform alone. */
  function assemble(board) {
    if (still() || !board?.children.length) return;
    const tiles = [...board.querySelectorAll('.tile')], box = board.getBoundingClientRect();
    const far = Math.hypot(box.width, box.height) / 2 || 1;
    for (const tile of tiles) {
      const r = tile.getBoundingClientRect();
      const away = Math.hypot(r.left + r.width / 2 - box.left - box.width / 2, r.top + r.height / 2 - box.top - box.height / 2) / far;
      tile.animate([{ opacity: 0, scale: .55 }, { opacity: 1, scale: 1.03, offset: .7 }, { opacity: 1, scale: 1 }], { duration: 380, delay: 90 + away * 260, easing: EASE, fill: 'backwards' });
    }
  }
  return { arrive, countUp, assemble };
}

/* Which way a page lies from the one before it. Tabs are level with each other; everything else is a step in. */
export function wayTo(from, to, tabs) {
  const a = tabs.indexOf(from), b = tabs.indexOf(to);
  if (a >= 0 && b >= 0) return b > a ? 'next' : 'back';
  return b >= 0 ? 'back' : 'next';
}
