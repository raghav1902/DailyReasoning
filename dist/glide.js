/* Choices that move. When another option is picked, its marker slides there from the last one, and a number that
   changed rolls to its new value. Pages are drawn again on every tap, so the old place is remembered here and the
   new marker starts from it. Transforms only, and nothing at all when motion is reduced. */
const GROUPS = '.seg,.pickGrid,.textTabs,.pathChoices.goals';
const KNOB = 20; // How far the knob of a switch travels, as in style.css.
const SLIDE = { duration: 420, easing: 'cubic-bezier(.3,.9,.25,1)' };

const keyOf = (group, i) => (group.getAttribute('aria-label') || group.getAttribute('aria-labelledby') || group.id || '') + '|' + group.className.split(' ')[0] + '|' + i;
const chosen = group => [...group.children].find(el => el.classList.contains('on') || el.querySelector?.('input:checked'));
function place(el, group) {
  const a = el.getBoundingClientRect(), b = group.getBoundingClientRect();
  return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
}
/* The marker stretches over both places first, then lets go of the old one. */
export function slideFrames(from, to) {
  const at = r => ({ transform: `translate(${r.x - to.x}px,${r.y - to.y}px) scale(${r.w / to.w},${r.h / to.h})` });
  const x = Math.min(from.x, to.x), y = Math.min(from.y, to.y);
  const both = { x, y, w: Math.max(from.x + from.w, to.x + to.w) - x, h: Math.max(from.y + from.h, to.y + to.h) - y };
  return [at(from), { ...at(both), offset: .38 }, { transform: 'none' }];
}

export function createGlide(roots, { reduced = () => false } = {}) {
  const places = new Map(), numbers = new Map(), switches = new Map();

  function slide(root) {
    root.querySelectorAll(GROUPS).forEach((group, i) => {
      const on = chosen(group), key = root.id + keyOf(group, i);
      if (!on) return places.delete(key);
      const now = { ...place(on, group), value: on.dataset.act || on.textContent }, was = places.get(key);
      places.set(key, now);
      if (!was || was.value === now.value || !now.w || reduced()) return;
      on.animate(slideFrames(was, now), { ...SLIDE, pseudoElement: group.classList.contains('textTabs') ? '::after' : '::before' });
    });
  }
  /* data-roll="name" on a number: up when it grew, down when it fell. */
  function roll(root) {
    for (const el of root.querySelectorAll('[data-roll]')) {
      const key = el.dataset.roll, now = parseFloat(el.textContent.replace(/[^\d.]/g, '')) || 0, was = numbers.get(key);
      numbers.set(key, now);
      if (was === undefined || was === now || reduced()) continue;
      const from = now > was ? '70%' : '-70%';
      el.animate([{ transform: `translateY(${from})`, opacity: 0, filter: 'blur(3px)' }, { transform: 'none', opacity: 1, filter: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1)' });
    }
  }
  function flip(root) {
    for (const input of root.querySelectorAll('.switch input')) {
      const key = input.dataset.setting || input.id, was = switches.get(key);
      switches.set(key, input.checked);
      if (was === undefined || was === input.checked || reduced()) continue;
      const [from, to] = input.checked ? [0, KNOB] : [KNOB, 0];
      input.nextElementSibling?.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${KNOB / 2}px) scaleX(1.3)`, offset: .45 }, { transform: `translateX(${to}px)` }], { duration: 300, easing: SLIDE.easing, pseudoElement: '::before' });
    }
  }
  const look = root => { slide(root); roll(root); flip(root); };

  for (const root of roots) {
    if (!root?.querySelectorAll || typeof MutationObserver === 'undefined') continue;
    new MutationObserver(() => look(root)).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'aria-pressed'] });
    root.addEventListener('change', () => queueMicrotask(() => look(root)));
  }
  // A turned phone or a resized window moves every group: start again from where things are now.
  globalThis.addEventListener?.('resize', () => places.clear());
}
