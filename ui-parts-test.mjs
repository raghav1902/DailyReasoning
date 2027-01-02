// The small parts that screens are built from: written formulas, lesson steps, badges, scenes, sounds, movement and the launch screen. Run with: node ui-parts-test.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const plain = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const {typeset} = await import('./dist/formula.js'), {allChapters, curriculum} = await import('./dist/aptitude.js');
const chapters = (typeof allChapters === 'function' ? allChapters() : curriculum({age: 22, prepGoal: 'placement', prepTrack: 'campus'}));

// Formulas: a fraction is written as one, powers go up, words stay words, and nothing typed in can become markup.
{
  const html = typeset('Percentage change = (Increase / Original) × 100');
  assert.match(html, /class="fx"><span>Increase<\/span><span>Original<\/span>/); assert.match(plain(html), /^Percentage change = .*× 100$/);
  assert.match(typeset('a^2 + b^2'), /<sup>2<\/sup>/); assert.equal((typeset('Area = πr^2 | Perimeter = 2πr').match(/fxLine/g) || []).length, 2);
  assert.doesNotMatch(typeset('either / or', false), /class="fx"/); assert.doesNotMatch(typeset('(a / b'), /class="fx"/, 'an open bracket is left as it was typed');
  assert.doesNotMatch(typeset('<img src=x onerror=1> / 2'), /<img/);
  // Every formula of every lesson comes out whole: the same letters and numbers as before, in tags that close.
  const signs = t => plain(t).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&#39;|&quot;/g, '"').replace(/[\s/÷^()[\]{}|'",⌊⌋]/g, '');
  for (const ch of chapters) for (const f of ch.formulas) {
    const out = typeset(f.expr, ch.pillar !== 'verbal');
    assert.equal(signs(out), signs(f.expr.replace(/</g, '&lt;')), ch.id + ': ' + f.expr); assert.equal((out.match(/<(?!\/)/g) || []).length, (out.match(/<\//g) || []).length, f.expr);
  }
}
// Lessons: every one opens with the idea, ends with questions of its own, and has a text for each step.
{
  const {lessonSteps, lessonMinutes, stepHtml, exampleTaps, LESSON_CHECKS} = await import('./dist/lesson.js');
  for (const ch of chapters) {
    const steps = lessonSteps(ch); assert.equal(steps[0].kind, 'idea'); assert.deepEqual(steps.slice(-LESSON_CHECKS).map(s => s.kind), Array(LESSON_CHECKS).fill('check'));
    assert(lessonMinutes(ch) >= 3 && lessonMinutes(ch) < 30, ch.id);
    for (const s of steps.filter(s => s.kind !== 'check')) { const open = s.kind === 'example' ? exampleTaps(ch, s) : 0, html = stepHtml(ch, s, {open}); assert(plain(html).length > 8, ch.id + ' ' + s.name); assert.doesNotMatch(html, />undefined<|NaN|\[object/, ch.id + ' ' + s.name); }
  }
}
// Drawings: a lesson shows them 320 units wide in about 270 px on the smallest phone, so 14.5 units is the 12 px that every text keeps. Long sentences stand under the drawing, and colours are tokens.
{
  const {chapterDiagram} = await import('./dist/aptitude.js'); let drawn = 0;
  for (const ch of chapters) {
    const html = chapterDiagram(ch.id); if (!html) continue; drawn++;
    assert.match(html, /viewBox="0 0 320 \d+"/, ch.id); assert.doesNotMatch(html, /#[0-9a-f]{3,8}\b|undefined|NaN/i, ch.id);
    for (const [, tag, text] of html.matchAll(/<text([^>]*)>(.*?)<\/text>/g)) { const size = Number(tag.match(/font-size="([\d.]+)"/)?.[1]); assert(size >= 14.5, ch.id + ': "' + plain(text) + '" is ' + size + ' units'); }
  }
  assert(drawn >= 25, 'only ' + drawn + ' drawings');
}
// Names of lessons and chapter mocks are written one way: a capital at the start, "and" in full.
{
  const {CHAPTER_MOCK_LABELS} = await import('./dist/mock-patterns.js'), proper = /^(HCF|LCM|Venn|[^A-Za-z]*\d.*)$/;
  for (const name of [...chapters.map(c => c.title), ...Object.values(CHAPTER_MOCK_LABELS)]) { assert.doesNotMatch(name, /&/); for (const w of name.split(' ').slice(1)) assert(proper.test(w) || !/^\W*[A-Z]/.test(w), name); }
}
// Badges: no two share a name, every medal can be drawn, and the next one shown is really the nearest.
{
  const {FAMILIES, METALS, badgeList, closest, dayFacts, familyState, medal} = await import('./dist/badges.js');
  const facts = Object.fromEntries(FAMILIES.map(f => [f.id, 0])), list = badgeList(() => facts);
  assert.equal(new Set(list.map(b => b[0])).size, list.length); assert(list.length >= 140);
  for (const f of FAMILIES) { const goals = f.steps.map(s => s[0]); assert.deepEqual(goals, [...goals].sort((a, b) => a - b), f.id); assert.equal(new Set(goals).size, goals.length, f.id); }
  // The number in a medal is 12 px at every size that the app draws it.
  for (const size of [46, 56, 58, 74, 76, 140]) for (const earned of [true, false]) { const px = Number(medal(list[0], {size, earned, only: size < 52 ? 'number' : ''}).match(/font-size:([\d.]+)px/)[1]) * size / 96; assert(px >= 12, size + ' px medal: ' + px); }
  assert.doesNotMatch(medal(list[0], {size: 44, only: 'sign'}), /<text/);
  for (const b of list) { assert(METALS[b.metal], b[0]); assert.match(medal(b), /^<svg|<span/); assert.doesNotMatch(medal(b, {earned: false, part: .4}), /undefined|NaN/); assert(b[1].length > 5 && !/undefined/.test(b[1]), b[0]); }
  assert.deepEqual(closest(list, {}), [], 'nothing is near before it is started');
  const [a, b] = FAMILIES.filter(f => f.steps[0][0] > 1); facts[a.id] = a.steps[0][0] - 1; facts[b.id] = 1;
  const near = closest(list, {}); assert.equal(near[0].family.id === a.id || near[0][3]() / near[0][2] >= (a.steps[0][0] - 1) / a.steps[0][0], true); assert.equal(new Set(near.map(x => x.family.id)).size, near.length);
  const s = familyState(a, list, {}); assert.equal(s.best, null); assert.equal(s.next[2], a.steps[0][0]); assert(s.part > 0 && s.part < 1);
  assert.deepEqual(dayFacts({'2026-12-05': 1, '2026-12-06': 1, '2026-12-20': 1}), {weekends: 1, returns: 1}); assert.deepEqual(dayFacts(), {weekends: 0, returns: 0});
}
// Scenes and sounds: each name that the app asks for exists, and every scene says something next to its drawing.
{
  const {momentKinds, momentArt, createMoments} = await import('./dist/moments.js'), {soundNames, soundParts} = await import('./dist/sound.js'), app = readFileSync(new URL('./dist/app.js', import.meta.url), 'utf8');
  for (const kind of momentKinds) { const art = momentArt(kind, {}); assert.match(art, /aria-hidden="true"/); assert.doesNotMatch(art, /undefined|NaN/, kind); }
  for (const [, name] of app.matchAll(/sound\.play\('(\w+)'/g)) assert(soundNames.includes(name), 'no sound called ' + name);
  for (const [, name] of app.matchAll(/\bsound:'(\w+)'/g)) assert(soundNames.includes(name), 'no sound called ' + name);
  for (const name of soundNames) { const parts = soundParts(name, 1); assert(Array.isArray(parts) && parts.length, name); }
  // One after the other, never on top of each other, and text from a learner is text.
  const box = {open: false, html: '', set innerHTML(v) { this.html = v; }, get innerHTML() { return this.html; }, addEventListener() {}, showModal() { this.open = true; }, close() { this.open = false; }, querySelector: () => null};
  const m = createMoments(box, {reduced: () => true}); m.add([{kind: momentKinds[0], title: '<b>One</b>', note: 'n'}, {kind: momentKinds[1], title: 'Two'}]); await new Promise(r => setTimeout(r, 340));
  assert.match(box.html, /&lt;b&gt;One/); m.done(); assert.match(box.html, /Two/); m.done(); assert.equal(box.open, false);
}
// The member card shows what is known and nothing else.
{
  const {memberCard, memberLine} = await import('./dist/account-ui.js'), since = Date.parse('2026-11-20T10:00:00Z');
  assert.equal(memberLine({plan: 'yearly', since}), 'Yearly · since November 2026'); assert.equal(memberLine({plan: '', since: 0}), 'Member'); assert.equal(memberLine({trialLeft: 1}), 'Free for 1 day');
  assert.doesNotMatch(memberCard({name: '<script>x</script>', line: '"'}), /<script>/);
  // The plan on the profile card: silent while nothing is sold, and never "Pro" for a plan that waits for a payment.
  const {planRow} = await import('./dist/account-ui.js'), row = a => planRow(a).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  assert.equal(row(null), ''); assert.equal(row({}), ''); assert.match(row({limits: true}), /^Free .* a day See Pro$/); assert.match(row({pro: true, plan: 'yearly', since}), /^Pro Yearly · since November 2026$/);
  assert.match(row({trialLeft: 2, limits: true}), /^Pro Free for 2 days$/); assert.match(row({pro: true, autoPay: 'off'}), /^Pro Auto pay is off$/); assert.match(row({limits: true, onHold: true}), /^Free Your last payment did not go through Fix it$/); assert.match(memberCard({name: '  ', line: ''}), />Learner</);
}
// Pages move the way the learner went, and a choice slides from the old place to the new one.
{
  const {wayTo} = await import('./dist/motion.js'), {slideFrames} = await import('./dist/glide.js'), tabs = ['home', 'learn', 'practice'];
  assert.deepEqual([wayTo('home', 'learn', tabs), wayTo('practice', 'home', tabs), wayTo('home', 'level', tabs), wayTo('level', 'home', tabs)], ['next', 'back', 'next', 'back']);
  const box = (x, w) => ({x, y: 0, w, h: 40}), frames = slideFrames(box(0, 60), box(120, 90));
  assert(frames.length >= 2); assert.doesNotMatch(JSON.stringify(frames), /NaN|null|Infinity/);
}
// The launch screen: true for this learner, safe with any name, and silent about a learner it does not know.
{
  const code = readFileSync(new URL('./dist/boot.js', import.meta.url), 'utf8');
  const boot = (state, at = new Date(2027, 0, 6, 9), {lang = '', dark = false} = {}) => {
    const css = {}, classes = new Set(), saved = {'mindfinity.v1': state === undefined ? null : typeof state === 'string' ? state : JSON.stringify(state), 'mindfinity.lang': lang};
    class Now extends Date { constructor(...a) { super(...(a.length ? a : [at])); } }
    const root = {classList: {add: c => classes.add(c), contains: c => classes.has(c), remove: c => classes.delete(c)}, style: {setProperty: (k, v) => { css[k] = v; }}};
    vm.runInNewContext(code, {document: {documentElement: root, querySelector: () => null, getElementById: () => null, addEventListener() {}}, localStorage: {getItem: k => saved[k] ?? null}, matchMedia: () => ({matches: dark}), Date: Now, addEventListener() {}, removeEventListener() {}, setTimeout() {}, clearTimeout() {}, setInterval() {}, clearInterval() {}, window: {addEventListener() {}}, console});
    return {css, classes};
  };
  const learner = (more = {}) => ({player: {name: 'Asha Rao', onboardingDone: true, examDate: '2027-01-09', ...more}, playedDays: {'2027-01-04': 1, '2027-01-05': 1, '2027-01-06': 1}});
  const a = boot(learner()); assert.equal(a.css['--hello'], '"Good morning, Asha"'); assert.match(a.css['--note'], /3 days in a row.*3 days to your exam/); assert.deepEqual(['--day0', '--day1', '--day2', '--day3'].map(k => a.css[k]), ['1', '1', '1', '.16']);
  assert.match(boot(learner(), new Date(2027, 0, 6, 19)).css['--hello'], /Good evening/); assert.match(boot(learner({examDate: '2027-01-06'})).css['--note'], /Exam today/); assert.doesNotMatch(boot(learner({examDate: '2026-12-01'})).css['--note'], /exam/);
  const odd = boot(learner({name: '"};\\</style><b>'})).css['--hello']; assert.doesNotMatch(odd.slice(1, -1), /["\\<>]/);
  for (const nobody of [undefined, '{broken', {}, {player: {name: 'Asha'}}]) assert.equal(boot(nobody).css['--hello'], undefined);
  const gold = pro => boot({...learner(), pro}).classes.has('bootPro'); assert.deepEqual([gold(null), gold({active: true}), gold({trialEnds: Date.now() + 1e9}), gold({trialEnds: 5}), gold({active: false, onHold: true})], [false, true, true, false, false]);
  assert(boot({settings: {appearance: 'dark'}}).classes.has('bootDark')); assert(boot({settings: {appearance: 'system'}}, undefined, {dark: true}).classes.has('bootDark')); assert(!boot({}, undefined, {dark: true}).classes.has('bootDark'));
}
console.log('Formulas, lessons, badges, scenes, sounds, movement and the launch screen passed.');
