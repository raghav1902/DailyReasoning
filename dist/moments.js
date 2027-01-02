/* The scenes that mark something finished. Each one draws what was done, in fine lines on a dark sky:
     stars    a level          stars of a constellation light one after another
     year     a daily puzzle   the hand sweeps round the year and the day lights up
     rings    a count that closes: the daily goal, a workout, a set of levels
     climb    an Endless round steps that rise to the one just cleared
     path     a lesson, or the day's plan: the line runs on to what comes next
     score    a quiz           one piece of the ring for each question, in order
     medal    a badge          the medal turns to face you
     card     a plan bought    the lock opens and the member card turns to face you
     join     signing in       what this learner has done so far runs in and joins their account
   They are drawings with CSS timing, so they never hold up a button, and with reduced motion they show their last frame.
   Stars land every 0.12 s from 0.32 s, which is the beat of sound.play('level'). */
import { esc, icon } from './ui.js';

const TAU = Math.PI * 2, f1 = v => v.toFixed(1);
const polar = (x, y, r, turn) => [x + r * Math.sin(turn * TAU), y - r * Math.cos(turn * TAU)];
const ray = (x, y, a, b, turn) => { const p = polar(x, y, a, turn), q = polar(x, y, b, turn); return `M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}`; };
/* Scattered but always the same, so a scene never looks different after a redraw. */
const noise = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const star = (x, y, r) => { const p = Array.from({ length: 10 }, (_, i) => polar(x, y, i % 2 ? r * .47 : r, i / 10)), mid = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  return p.map((c, i) => { const t = i % 2 ? .06 : .24, a = mid(c, p.at(i - 1), t), b = mid(c, p[(i + 1) % 10], t); return (i ? 'L' : 'M') + a.map(f1).join(' ') + 'Q' + c.map(f1).join(' ') + ' ' + b.map(f1).join(' '); }).join('') + 'Z'; };
const arc = (x, y, r, from, to) => { const a = polar(x, y, r, from), b = polar(x, y, r, Math.min(to, from + .9999)); return `M${f1(a[0])} ${f1(a[1])}A${r} ${r} 0 ${to - from > .5 ? 1 : 0} 1 ${f1(b[0])} ${f1(b[1])}`; };
const at = s => `style="--at:${s.toFixed(2)}s"`;

const sky = Array.from({ length: 34 }, (_, i) => `<circle cx="${f1(noise(i) * 320)}" cy="${f1(noise(i + 40) * 210)}" r="${(.5 + noise(i + 80) * .9).toFixed(2)}" ${at(noise(i + 9) * 3)}/>`).join('');
/* Sparks that leave a point and fall a little. */
const sparks = (x, y, when, count = 14, reach = 62) => `<g class="moSparks" transform="translate(${f1(x)} ${f1(y)})">` + Array.from({ length: count }, (_, i) => {
  const turn = (i + noise(i + x) * .7) / count, far = reach * (.5 + noise(i * 3 + y) * .6), [dx, dy] = polar(0, 0, far, turn);
  return `<circle r="${(1 + noise(i + 5) * 1.5).toFixed(1)}" style="--at:${when.toFixed(2)}s;--x:${f1(dx)}px;--y:${f1(dy + 16)}px"/>`;
}).join('') + '</g>';
const wave = (x, y, r, when) => `<circle class="moWave" cx="${f1(x)}" cy="${f1(y)}" r="${r}" ${at(when)}/>`;
const tick = (x, y, s, when) => `<path class="moTick" pathLength="1" d="M${x - s} ${y + s * .05}l${s * .68} ${s * .68} ${s * 1.3} ${-s * 1.36}" ${at(when)}/>`;

const ART = {
  stars({ stars = 3, of = 3, big = false }) {
    const spots = of === 3 ? [[78, 122, 25], [160, 84, 34], [242, 122, 25]] : Array.from({ length: of }, (_, i) => { const u = i / (of - 1); return [46 + 228 * u, 126 - Math.sin(u * Math.PI) * 44, 17 + Math.sin(u * Math.PI) * 9]; });
    const line = spots.map((p, i) => (i ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1])).join('');
    return `<path class="moLine" pathLength="1" d="M8 168L${line.slice(1)}L312 168" ${at(.05)}/>`
      + spots.map(([x, y, r], i) => { const when = .32 + i * .12, on = i < stars; return `<path class="moStar ghost" d="${star(x, y, r)}"/>` + (on ? wave(x, y, r, when + .12) + sparks(x, y, when + .1, i === 1 && of === 3 ? 14 : 9, r * 1.9) + `<path class="moStar" d="${star(x, y, r)}" ${at(when)}/>` : ''); }).join('')
      + (big ? `<g class="moHalo">${Array.from({ length: 48 }, (_, i) => `<path d="${ray(160, 104, 100, i % 4 ? 105 : 112, i / 48)}" ${at(.8 + i * .012)}/>`).join('')}</g>` : '');
  },
  year({ day = 1, days = 366, done = [], label = '', month = '' }) {
    const set = new Set(done), turn = d => (d - 1) / days, line = d => ray(160, 106, 78, 86, turn(d));
    let off = '', on = '';
    for (let d = 1; d <= days; d++) if (d !== day) set.has(d) ? on += line(d) : off += line(d);
    return `<path class="moDim" d="${off}"/><path class="moLit" d="${on}"/><g class="moHand" style="--to:${(turn(day) * 360).toFixed(1)}deg"><path d="M160 106L160 24"/></g>`
      + `<path class="moDay" d="${ray(160, 106, 72, 94, turn(day))}" ${at(1)}/>` + sparks(...polar(160, 106, 84, turn(day)), 1, 12, 40)
      + `<text class="moBig" x="160" y="116">${esc(label)}</text><text class="moSmall" x="160" y="138">${esc(month)}</text>`;
  },
  rings({ parts = 3, sign = '' }) {
    const gap = parts > 1 ? .018 : 0, each = .9 / parts;
    return Array.from({ length: parts }, (_, i) => `<path class="moTrack" d="${arc(160, 104, 70, i / parts + gap, (i + 1) / parts - gap)}"/><path class="moArc" pathLength="1" d="${arc(160, 104, 70, i / parts + gap, (i + 1) / parts - gap)}" style="--at:${(.15 + i * each).toFixed(2)}s;--for:${each.toFixed(2)}s"/>`).join('')
      + wave(160, 104, 70, 1.1) + sparks(160, 104, 1.1, 20, 104) + (sign ? `<text class="moBig" x="160" y="115">${esc(sign)}</text>` : tick(160, 104, 24, 1));
  },
  climb({ round = 1 }) {
    const shown = 6, first = Math.max(1, round - shown + 2), step = i => [40 + i * 42, 168 - i * 20];
    return Array.from({ length: shown }, (_, i) => { const [x, y] = step(i), no = first + i, kind = no < round ? 'past' : no === round ? 'now' : 'ahead'; return `<g class="moStep ${kind}" ${at(.1 + i * .09)}><path d="M${x} ${y}h34"/><text x="${x + 17}" y="${y + 17}">${no}</text></g>`; }).join('')
      + (() => { const [x, y] = step(round - first); return wave(x + 17, y - 13, 9, .85) + sparks(x + 17, y - 13, .85, 12, 46) + `<circle class="moBall" cx="${x + 17}" cy="${y - 11}" r="7" ${at(.5)}/>`; })();
  },
  path({ done = 1, of = 3, signs = [] }) {
    const n = Math.max(2, of), x = i => 44 + 232 * i / (n - 1), y = i => 108 + (i % 2 ? -26 : 20), last = Math.min(done, n - 1);
    const road = to => Array.from({ length: to + 1 }, (_, i) => i ? `C${f1(x(i - 1) + 232 / (n - 1) / 2)} ${y(i - 1)} ${f1(x(i) - 232 / (n - 1) / 2)} ${y(i)} ${f1(x(i))} ${y(i)}` : `M${f1(x(0))} ${y(0)}`).join('');
    return `<path class="moTrack thin" d="${road(n - 1)}"/><path class="moRoad" pathLength="1" d="${road(last)}"/>`
      + Array.from({ length: n }, (_, i) => { const when = .2 + .8 * i / Math.max(1, last), full = i < done; return `<g class="moNode ${full ? 'full' : i === done ? 'open' : ''}" ${at(full || i === done ? when : 0)}><circle cx="${f1(x(i))}" cy="${y(i)}" r="17"/>${full ? tick(x(i), y(i), 7, when + .12) : signs[i] ? icon(signs[i]).replace('<svg class="ico"', `<svg class="moSign" x="${f1(x(i) - 9)}" y="${y(i) - 9}" width="18" height="18"`) : ''}</g>`; }).join('')
      + (done >= n ? wave(x(n - 1), y(n - 1), 17, 1.15) + sparks(x(n - 1), y(n - 1), 1.15, 16, 60) : wave(x(last), y(last), 17, 1.1));
  },
  medal({ art = '' }) {
    return `<g class="moHalo slow">${Array.from({ length: 36 }, (_, i) => `<path d="${ray(160, 104, 84, i % 3 ? 90 : 100, i / 36)}" ${at(.5 + i * .014)}/>`).join('')}</g>` + sparks(160, 104, .62, 22, 110) + `<foreignObject x="90" y="34" width="140" height="140"><div class="moMedal">${art}</div></foreignObject>`;
  },
  card({ art = '' }) {
    return `<g class="moHalo slow">${Array.from({ length: 60 }, (_, i) => `<path d="${ray(160, 104, 134, i % 5 ? 139 : 148, i / 60)}" ${at(.95 + i * .008)}/>`).join('')}</g>`
      + `<g class="moLock"><path class="moShackle" d="M147 98v-12a13 13 0 0 1 26 0v12"/><rect x="138" y="98" width="44" height="34" rx="9"/><path d="M160 110v9"/></g>`
      + wave(160, 104, 46, .72) + sparks(160, 104, .78, 26, 150) + `<foreignObject x="42" y="30" width="236" height="150"><div class="moCard">${art}</div></foreignObject>`;
  },
  join({ letter = '', facts = [] }) {
    const shown = facts.slice(0, 4), spots = [[], [[160, 192]], [[46, 104], [274, 104]], [[46, 58], [274, 58], [160, 192]], [[46, 46], [274, 46], [46, 162], [274, 162]]][shown.length];
    return shown.map(([n, label], i) => { const [x, y] = spots[i], side = Math.sign(160 - x), when = .15 + i * .13, ax = 160 - side * 50, ay = 104 + Math.sign(y - 104) * 16;
      const link = side ? `M${x + side * 34} ${y}C${x + side * 54} ${y} ${ax - side * 20} ${ay} ${ax} ${ay}` : `M${x} ${y - 22}V158`;
      return `<path class="moLink" pathLength="1" d="${link}" ${at(when + .2)}/><g class="moFact" ${at(when)}><text class="moNum" x="${x}" y="${y}">${esc(n)}</text><text class="moSmall" x="${x}" y="${y + 17}">${esc(label)}</text></g>`; }).join('')
      + `<circle class="moFace" cx="160" cy="104" r="38"/><text class="moBig moLetter" x="160" y="117">${esc(letter)}</text>`
      + `<circle class="moTrack thin" cx="160" cy="104" r="52"/><circle class="moArc fine" pathLength="1" cx="160" cy="104" r="52" transform="rotate(-90 160 104)" style="--at:.5s;--for:.7s"/>`
      + wave(160, 104, 52, 1.15) + sparks(160, 104, 1.15, 18, 92) + `<g class="moSeal" ${at(1.15)}><circle cx="191" cy="135" r="13"/>${tick(190.6, 135, 5.4, 1.35)}</g>`;
  }
};
export const momentKinds = Object.keys(ART);

/* The picture on its own, for the top of a dialog. `tone` is a subject, for its colour. */
export const momentArt = (kind, data = {}, tone = '') => `<div class="moment${tone ? ' s-' + tone : ''}" aria-hidden="true"><svg viewBox="0 0 320 210"><g class="moSky">${sky}</g>${ART[kind](data)}</svg></div>`;

/* One piece of the ring for each question, in the order they were asked. */
export function scoreRing(marks, middle, label) {
  const n = marks.length, gap = n > 1 ? Math.min(.012, .22 / n) : 0;
  return `<div class="scoreArt" role="img" aria-label="${esc(label)}"><svg viewBox="0 0 200 200">${marks.map((m, i) => `<path class="${m}" pathLength="1" d="${arc(100, 100, 86, i / n + gap, (i + 1) / n - gap)}" style="--at:${(.15 + i * Math.min(.11, 1.1 / n)).toFixed(2)}s"/>`).join('')}</svg><div class="scoreMid">${middle}</div></div>`;
}

/* Full-screen scenes that wait their turn: one badge after another, then the goal. */
export function createMoments(box, { sound = () => {}, reduced = () => false } = {}) {
  const queue = [];
  let timer = 0;
  function next() {
    const m = queue.shift();
    if (!m) return;
    if (typeof box?.showModal !== 'function') return next();
    box.className = 'momentBox' + (m.tone ? ' s-' + m.tone : '');
    box.innerHTML = `${momentArt(m.kind, m.data)}<div class="momentCopy"><small>${esc(m.over || '')}</small><h2 id="momentTitle">${esc(m.title)}</h2>${m.note ? `<p>${esc(m.note)}</p>` : ''}</div><button class="primary" data-act="momentNext">${queue.length ? 'Next' : 'Continue'}</button>`;
    if (!box.open) box.showModal();
    sound(m.sound || 'goal');
  }
  box?.addEventListener?.('cancel', ev => { ev.preventDefault(); done(); });
  function done() { if (queue.length) next(); else if (box?.open) box.close(); }
  return {
    /* Waits until what caused it has been seen. */
    add(list, wait = 1300) { queue.push(...list); if (!queue.length || box?.open) return; clearTimeout(timer); timer = setTimeout(next, reduced() ? 300 : wait); },
    // While the next question is being answered, nothing may cover it. What is waiting is shown afterwards.
    hold() { clearTimeout(timer); },
    done,
    clear() { queue.length = 0; clearTimeout(timer); if (box?.open) box.close(); }
  };
}
