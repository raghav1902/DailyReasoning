/* Every sound in the app, made on the device: no audio files, so it works offline and starts at once.

   One set, one character: a soft wooden mallet for answers, a glass bell for rewards, felt clicks for touch.
   All notes are from one scale (D major pentatonic), so sounds that overlap still agree.
   Everything is scheduled on the audio clock and shares one small room, which is what makes it sound like one place. */
const D = 293.66, SCALE = [0, 2, 4, 7, 9], note = step => D * 2 ** ((Math.floor(step / 5) * 12 + SCALE[((step % 5) + 5) % 5]) / 12);

/* A part is [voice, start in seconds, pitch in Hz (or its range), length, loudness]. */
const SOUNDS = {
  tap: () => [['felt', 0, 340, .035, .5]],
  press: () => [['felt', 0, 230, .05, .8], ['mallet', .004, note(5), .07, .12]],
  select: () => [['felt', 0, 420, .03, .4], ['mallet', .004, note(8), .09, .2]],
  back: () => [['felt', 0, 250, .04, .5]],
  on: () => [['mallet', 0, note(5), .09, .26], ['mallet', .07, note(8), .14, .3]],
  off: () => [['mallet', 0, note(8), .09, .26], ['mallet', .07, note(5), .14, .24]],
  open: () => [['air', 0, [500, 1900], .2, .22]],
  close: () => [['air', 0, [1600, 420], .16, .16]],
  // Each move on a board is the next note up, so a good run turns into a tune.
  place: step => [['felt', 0, 380, .025, .35], ['mallet', .002, note(3 + (Math.abs(step || 0) % 9)), .14, .42]],
  mark: () => [['mallet', 0, note(11), .05, .22]],
  undo: () => [['mallet', 0, note(7), .08, .3], ['mallet', .06, note(5), .11, .26]],
  hint: () => [['bell', 0, note(10), .5, .2], ['bell', .1, note(12), .7, .22]],
  correct: () => [['mallet', 0, note(7), .14, .5], ['mallet', .085, note(10), .3, .55], ['bell', .085, note(15), .5, .1]],
  // The more in a row, the higher it climbs.
  streak: n => { const up = Math.min(8, Math.max(2, n || 2)) - 2; return [['mallet', 0, note(7 + up), .12, .46], ['mallet', .075, note(9 + up), .12, .48], ['mallet', .15, note(10 + up), .32, .55], ['bell', .15, note(15 + up), .7, .14]]; },
  wrong: () => [['thud', 0, [170, 92], .16, .7], ['thud', .09, [140, 76], .2, .5]],
  out: () => [['mallet', 0, note(5), .2, .4], ['mallet', .16, note(3), .22, .36], ['mallet', .32, note(1), .5, .34], ['thud', .32, [110, 60], .3, .4]],
  // A cleared level: the chord, then one bell as each star lands (the page drops a star every 0.12 s).
  level: ({ stars = 3, big = false } = {}) => [
    ...[5, 7, 8, 10].map((s, i) => ['mallet', i * .07, note(s), .3, .46]),
    ...Array.from({ length: stars }, (_, i) => ['bell', .32 + i * .12, note(10 + i * 2), .8, .24]),
    ...(big ? [5, 7, 8, 10, 12].map(s => ['bell', .78, note(s), 1.7, .15]) : [])
  ],
  pass: () => [...[5, 7, 8, 10, 12].map((s, i) => ['mallet', i * .08, note(s), .32, .46]), ...[10, 12, 13].map(s => ['bell', .42, note(s), 1.3, .15])],
  finish: () => [['mallet', 0, note(5), .2, .42], ['mallet', .12, note(7), .4, .42], ['bell', .12, note(10), .7, .1]],
  badge: () => [...[10, 12, 13, 15, 17].map((s, i) => ['bell', i * .07, note(s), .9, .2]), ['mallet', .36, note(10), .5, .34]],
  goal: () => [['mallet', 0, note(3), .25, .4], ['mallet', .1, note(5), .25, .42], ['mallet', .2, note(8), .5, .46], ['bell', .3, note(13), 1.4, .2], ['bell', .42, note(15), 1.4, .18]],
  welcome: () => [...[3, 5, 7, 8, 10].map((s, i) => ['mallet', i * .1, note(s), .45, .4]), ['bell', .5, note(13), 1.6, .18], ['bell', .5, note(10), 1.6, .14]],
  // A plan bought: the lock gives way, then the chord opens as the card turns.
  pro: () => [['felt', .3, 300, .04, .6], ['mallet', .46, note(3), .3, .36], ...[5, 7, 8, 10, 12].map((s, i) => ['mallet', .62 + i * .075, note(s), .4, .42]), ...[10, 13, 15].map((s, i) => ['bell', 1.05 + i * .09, note(s), 1.8, .16])],
  low: () => [['bell', 0, note(8), .5, .22], ['bell', .18, note(8), .7, .22]],
  tick: () => [['felt', 0, 620, .02, .4]]
};
export const soundNames = Object.keys(SOUNDS);
export const soundParts = (name, detail) => SOUNDS[name]?.(detail) || [];

/* What the hand feels with it, in milliseconds. */
const TOUCH = {
  tap: 5, press: 9, select: 6, back: 5, on: 8, off: 6, place: 8, mark: 6, undo: 6, correct: 12, streak: [8, 20, 14], wrong: [18, 30, 18], out: [26, 44, 26],
  level: [14, 40, 20, 40, 40], pass: [14, 30, 20, 30, 36], finish: 14, badge: [10, 24, 10, 24, 30], goal: [14, 30, 30], welcome: [12, 24, 18], pro: [10, 50, 16, 40, 34], low: [20, 60, 20]
};
const TAPS = new Set(['tap', 'press', 'select', 'back', 'tick']);

/* settings(): the saved switches. vibrate(pattern): the phone's own way to do it. */
export function createSound({ settings, vibrate = () => {} }) {
  let ctx = null, dry = null, room = null, noise = null;
  const volume = () => { const s = settings(); return s.mute || !s.effects ? 0 : Math.pow(Math.max(0, Math.min(100, s.effectsVolume)) / 100, 1.35); };

  function start() {
    if (ctx || typeof AudioContext === 'undefined') return ctx;
    ctx = new AudioContext();
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -12; limiter.ratio.value = 5; limiter.attack.value = .002; limiter.release.value = .12;
    limiter.connect(ctx.destination);
    dry = ctx.createGain(); dry.connect(limiter);
    noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * .4), ctx.sampleRate);
    const grain = noise.getChannelData(0);
    for (let i = 0; i < grain.length; i++) grain[i] = Math.random() * 2 - 1;
    // The room: half a second of fading noise, dark at the end, mixed in low.
    const size = Math.ceil(ctx.sampleRate * .55), tail = ctx.createBuffer(2, size, ctx.sampleRate);
    for (let side = 0; side < 2; side++) { const data = tail.getChannelData(side); let last = 0; for (let i = 0; i < size; i++) { last += ((Math.random() * 2 - 1) - last) * (.55 - .4 * i / size); data[i] = last * (1 - i / size) ** 3; } }
    const reverb = ctx.createConvolver(); reverb.buffer = tail;
    room = ctx.createGain(); room.gain.value = .35; room.connect(reverb).connect(limiter);
    return ctx;
  }

  function envelope(at, length, peak, attack) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(peak, at + attack); g.gain.exponentialRampToValueAtTime(.0001, at + length);
    g.connect(dry);
    return g;
  }
  function osc(type, from, to, at, length, out) {
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(from, at);
    if (to !== from) o.frequency.exponentialRampToValueAtTime(to, at + length * .7);
    o.connect(out); o.start(at); o.stop(at + length + .02);
  }
  function air(at, length, out, [from, to], q) {
    const src = ctx.createBufferSource(), band = ctx.createBiquadFilter();
    src.buffer = noise; src.loop = true; band.type = 'bandpass'; band.Q.value = q;
    band.frequency.setValueAtTime(from, at); band.frequency.exponentialRampToValueAtTime(to, at + length);
    src.connect(band).connect(out); src.start(at, Math.random() * .2); src.stop(at + length + .02);
  }
  const VOICES = {
    mallet(at, hz, length, peak) { const g = envelope(at, length + .08, peak, .003); g.connect(room); osc('sine', hz, hz, at, length + .08, g); const knock = envelope(at, .035, peak * .32, .001); osc('sine', hz * 3.9, hz * 3.9, at, .035, knock); },
    bell(at, hz, length, peak) { [[1, 1], [2.76, .34], [5.4, .12]].forEach(([ratio, level]) => { const g = envelope(at, length / Math.sqrt(ratio), peak * level, .002); g.connect(room); osc('sine', hz * ratio, hz * ratio, at, length / Math.sqrt(ratio), g); }); },
    felt(at, hz, length, peak) { osc('sine', hz * 1.5, hz * .7, at, length, envelope(at, length, peak * .55, .0015)); air(at, .012, envelope(at, .012, peak * .3, .001), [2600, 2000], 1.2); },
    thud(at, [from, to], length, peak) { osc('triangle', from, to, at, length, envelope(at, length, peak * .6, .004)); },
    air(at, range, length, peak) { air(at, length, envelope(at, length, peak * .5, length * .35), range, .9); }
  };

  return {
    /* Browsers keep audio locked until the first touch. */
    unlock() { if (volume() > 0) try { start()?.resume?.().catch(() => {}); } catch { /* No audio on this device. */ } },
    play(name, detail) {
      if (TOUCH[name]) vibrate(TOUCH[name]);
      const loud = volume();
      if (!loud || (TAPS.has(name) && settings().tapSounds === false)) return;
      try {
        if (!start()) return;
        const run = () => { const now = ctx.currentTime + .004; for (const [voice, at, hz, length, peak] of soundParts(name, detail)) VOICES[voice](now + at, hz, length, Math.max(.0002, peak * loud * .5)); };
        if (ctx.state === 'suspended') ctx.resume().then(run).catch(() => {}); else run();
      } catch { /* A sound is never worth an error. */ }
    }
  };
}
