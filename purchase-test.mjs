// Buying Pro and the Exam Pack from start to end, in the real app, against a stand-in for Google Play. Run with: node purchase-test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {install} from './fake-play-store.mjs';

const nodes = new Map(), stored = new Map(), DAY = 864e5, wait = ms => new Promise(r => setTimeout(r, ms));
const $ = s => { if (!nodes.has(s)) nodes.set(s, {innerHTML: '', textContent: '', className: '', style: {}, dataset: {}, open: false, addEventListener() {}, setAttribute() {}, removeAttribute() {}, showModal() { this.open = true; }, close() { this.open = false; }}); return nodes.get(s); };
globalThis.document = {querySelector: $, querySelectorAll: () => [], addEventListener() {}, body: {classList: {toggle() {}, add() {}, remove() {}}}};
globalThis.window = {scrollTo() {}, addEventListener() {}, open(...a) { opened.push(a); }};
const opened = []; globalThis.matchMedia = () => ({matches: true}); globalThis.setInterval = () => 0;
globalThis.localStorage = {getItem: k => stored.get(k) ?? null, setItem: (k, v) => stored.set(k, String(v)), removeItem: k => stored.delete(k)};
globalThis.fetch = async () => ({ok: true, json: async () => JSON.parse(fs.readFileSync(new URL('./dist/campaign.json', import.meta.url)))});
const online = on => Object.defineProperty(globalThis, 'navigator', {value: {onLine: on}, configurable: true});
online(true);
// Each app opened here stays open. Its own first look at the store, after 1.5 seconds, would fall into a later check: the checks look for themselves.
const later = globalThis.setTimeout; globalThis.setTimeout = (fn, ms, ...more) => ms === 1500 ? 0 : later(fn, ms, ...more);
const play = install(window), {appConfig} = await import('./dist/config.js'), {createBackup} = await import('./dist/profiles.js');
Object.assign(appConfig, {proOnSale: true, examPackOnSale: true});

const day = n => { const d = new Date(Date.now() - n * DAY); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };
const learner = (extra = {}, player = {}) => ({schemaVersion: 2, experience: 'Intermediate', profile: 'adult', homeView: 'all', levelBook: '', stars: Object.fromEntries(Array.from({length: 14}, (_, i) => [i + 1, 3])), last: 14, seen: {}, settings: {tutorial: false},
  player: {name: 'Aarav', age: 22, prepGoal: 'placement', prepTrack: 'campus', learningGoal: 'aptitude', ageGroup: 'adult', onboardingDone: true, tourDone: true, joinedAt: day(40)}, ...extra, ...(Object.keys(player).length ? {player: {name: 'Aarav', prepGoal: 'placement', prepTrack: 'campus', learningGoal: 'aptitude', onboardingDone: true, tourDone: true, joinedAt: day(40), ...player}} : {})});
const source = fs.readFileSync(new URL('./dist/app.js', import.meta.url), 'utf8').replace(/from '(.\/[^']+)'/g, (_, p) => `from '${new URL('./dist/' + p, import.meta.url).href}'`);
let copy = 0;
/* Opens the app as if the phone had just been switched on, with what this learner has saved. */
async function open(saved) {
  nodes.clear(); stored.set('mindfinity.v1', JSON.stringify(saved));
  const api = await import('data:text/javascript;base64,' + Buffer.from(source + `\nexport {action,state,dialog,game,page,drillSession,checkStore,checkPro,parentalGate};//${++copy}`).toString('base64'));
  const main = () => $('#main').innerHTML, text = s => $(s).innerHTML.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  return {api, main, page: () => text('#main'), dialog: () => api.dialog.open ? text('#dialog') : '', toast: () => $('#toast').textContent || text('#toast'), async scene() { for (let i = 0; i < 40 && !$('#momentBox').open; i++) await wait(20); return $('#momentBox').open ? text('#momentBox') : ''; },
    saved: () => JSON.parse(stored.get('mindfinity.v1')), plans() { api.action('openPlans'); }, async act(name) { api.action(name); await settled(); }, async store() { await api.checkPro(true); await settled(); }};
}
/* Waits until Google Play has answered everything and the app has had a moment to use the answers. */
const settled = async () => { for (let calm = 0; calm < 4;) { await wait(12); calm = play.open ? 0 : calm + 1; } };
const calls = name => play.log.filter(c => c[0] === name);
const clean = (...owned) => { Object.assign(play, {owned: [], next: 'pay', down: false, silent: false, fixes: false, log: []}); online(true); owned.forEach(o => play.give(...o)); };
const PRO = 'dailyreasoning_pro', PACK = 'placement_pack_pro';
const only = process.argv[2];
async function job(name, run) { if (only && !name.includes(only)) return; clean(); await run(); console.log('ok   ' + name); }

// First, because the app listens to Google Play once, from the first time it is opened.
await job('a UPI payment that takes a while starts Pro by itself', async () => {
  const a = await open(learner()); a.api.checkStore(); await settled(); a.plans(); play.next = 'pending'; await a.act('planCheckout:monthly');
  assert.equal(a.api.state.pro?.active === true, false, 'nothing is given before the money is there'); assert.match(a.page(), /Your payment is on its way/); assert.doesNotMatch(a.main(), /data-act="planCheckout/, 'there is nothing to pay a second time');
  await a.act('restorePurchases'); assert.match(a.toast(), /still on its way/);
  play.settle(); await settled(); assert.equal(a.saved().pro.active, true); assert.match(await a.scene(), /Monthly · since/); assert.equal(play.owned[0].isAcknowledged, true);
});
await job('the first look at the store gets every answer, one after the other', async () => {
  clean([PRO, 'subs'], [PACK, 'inapp']);
  const a = await open(learner()); a.api.checkStore(); await settled();
  assert.equal(a.api.state.pro?.active, true); assert.equal(a.api.state.placementPro, true);
  assert(play.owned.every(p => p.isAcknowledged), 'a purchase that is not acknowledged is given back by Google after three days');
  a.plans(); assert.match(a.page(), /Pro is on/); assert.match(a.page(), /Your Exam Pack is active/);
});
await job('the price is the one Google Play charges, and the terms are next to the button', async () => {
  const a = await open(learner()); await a.store(); a.plans();
  assert.match(a.page(), /₹499\.00 a year/); assert.match(a.page(), /About ₹42 a month\. You save ₹569 a year/); assert.match(a.page(), /Auto pay by UPI or card ₹499\.00 every year through Google Play, until you stop it\. Stop any time, and Pro stays for the days you have paid for\./); assert.match(a.page(), /The app works without Pro/);
  await a.act('planPeriod:monthly'); assert.match(a.page(), /₹89\.00 a month/); assert.match(a.page(), /₹89\.00 every month/); assert.match(a.main(), /data-act="restorePurchases"/);
});
await job('buying a plan opens everything, once, and leads back to what was wanted', async () => {
  const a = await open(learner({planUse: {day: day(0), levels: 6, questions: 30, full: []}})); await a.store();
  await a.act('level:15'); assert.match(a.dialog(), /today’s 6 new levels/); await a.act('openPlans');
  a.api.action('planCheckout:yearly'); a.api.action('planCheckout:yearly'); await settled();
  assert.equal(calls('purchaseProduct').length, 1, 'two quick taps are one payment'); assert.equal(calls('purchaseProduct')[0][1].planIdentifier, 'yearly');
  assert.deepEqual([a.saved().pro.active, a.saved().pro.plan], [true, 'yearly']); assert.match(await a.scene(), /Everything is open/); assert.match(await a.scene(), /Yearly · since/); assert.equal(a.api.state.hintBalance, appConfig.examPackHints);
  await a.act('momentNext'); assert.match(a.page(), /Auto pay is on ₹499\.00 every year through Google Play, until you stop it\./); assert.match(a.main(), /data-act="managePlan">Change or stop auto pay</); assert.doesNotMatch(a.main(), /data-act="planCheckout/);
  assert.match(a.main(), /data-act="level:15">Open level 15</); await a.act('level:15'); assert.equal(a.api.game?.id, 15);
  await a.act('home'); assert.doesNotMatch(a.main(), /class="packOffer"/, 'nobody who pays for Pro is sold the Exam Pack'); await a.act('openPlans'); assert.doesNotMatch(a.main(), /Open level/);
  await a.act('managePlan'); assert.equal(calls('manageSubscriptions').length, 1);
});
await job('a payment that is stopped, or a phone without Google Play, changes nothing', async () => {
  const a = await open(learner()); await a.store(); a.plans();
  for (const [next, says] of [['cancel', /Nothing was charged/], ['unavailable', /Open the Play Store, sign in/]]) { play.next = next; await a.act('planCheckout:monthly'); assert.match(a.toast(), says); assert.equal(a.api.state.pro?.active === true, false); assert.equal($('#momentBox').open, false); }
  online(false); await a.act('planCheckout:monthly'); assert.match(a.toast(), /Connect to the internet/); assert.equal(calls('purchaseProduct').length, 2);
});
await job('a connection that breaks after the payment does not lose it', async () => {
  const a = await open(learner()); await a.store(); a.plans(); play.next = 'broken'; await a.act('planCheckout:monthly');
  assert.equal(a.saved().pro.active, true); assert.equal(play.owned[0].isAcknowledged, true);
});
await job('the app was closed during the payment: Pro is on at the next start', async () => {
  clean([PRO, 'subs', {purchaseDate: new Date(Date.now() - 70 * DAY).toISOString()}]);
  const a = await open(learner()); await a.store();
  assert.equal(a.saved().pro.active, true); assert(Math.abs(a.saved().pro.since - (Date.now() - 70 * DAY)) < 2000, 'the card shows the day it was bought'); a.plans(); assert.match(a.page(), /Member · since/); assert.match(a.page(), /Your plan runs until you stop it/);
});
await job('no answer is not a no: Pro stays on offline and when Google Play is down', async () => {
  const a = await open(learner({pro: {active: true, plan: 'yearly', since: Date.now() - 9 * DAY}}));
  play.down = true; await a.store(); assert.equal(a.api.state.pro.active, true); await a.act('restorePurchases'); assert.match(a.toast(), /Could not reach Google Play/);
  play.down = false; online(false); await a.store(); assert.equal(a.api.state.pro.active, true);
});
await job('a plan that ran out ends after the test, says so once, and keeps the progress', async () => {
  const a = await open(learner({pro: {active: true, plan: 'monthly', since: Date.now() - 40 * DAY}, planUse: {day: day(0), levels: 25, questions: 90, full: []}}));
  await a.act('level:15'); await a.store(); assert.equal(a.api.state.pro.active, true, 'nothing is taken away in the middle of a level');
  await a.act('home'); if (a.api.dialog.open) await a.act('quitGame'); await a.act('home'); await a.store();
  assert.equal(a.api.state.pro.active, false); assert.match(a.dialog(), /Your Pro plan has ended/); assert.equal(Object.keys(a.api.state.stars).length, 14); assert.deepEqual([a.api.state.planUse.levels, a.api.state.planUse.questions], [0, 0], 'the day starts again');
  await a.act('resume'); await a.act('home'); assert.equal(a.dialog(), ''); a.plans(); assert.doesNotMatch(a.main(), /data-act="startTrial"/, 'the free days are for people who have not paid before'); assert.match(a.main(), /data-act="planCheckout:yearly"/);
  const b = await open(a.saved()); assert.equal(b.dialog(), '');
});
await job('auto pay is stopped in Google Play: Pro stays for the paid days, and the page says so', async () => {
  const a = await open(learner()); await a.store(); a.plans(); await a.act('planCheckout:yearly'); await a.scene(); await a.act('momentNext'); assert.equal(a.saved().pro.autoPay, 'on');
  await a.act('managePlan'); play.owned[0].renews = false; a.api.checkStore(); await settled();
  assert.deepEqual([a.saved().pro.active, a.saved().pro.autoPay], [true, 'off'], 'coming back from Google Play is enough, without a wait'); assert.match(a.page(), /Auto pay is off Pro stays on for the days you have paid for/); assert.match(a.main(), /data-act="managePlan">Turn auto pay on</);
  await a.act('setSub'); assert.match(a.main(), /class="mePlan"[^]*Auto pay is off/);
  a.plans(); await a.act('managePlan'); play.owned[0].renews = true; a.api.checkStore(); await settled(); assert.match(a.page(), /Auto pay is on/);
});
await job('the next payment fails: Pro waits, can be fixed, is never sold twice, and comes back by itself', async () => {
  clean([PRO, 'subs', {onHold: true}]);
  const a = await open(learner({pro: {active: true, plan: 'monthly', since: Date.now() - 40 * DAY}})); await a.store();
  assert.deepEqual([a.saved().pro.active, a.saved().pro.onHold], [false, true]); assert.match(a.dialog(), /Your last payment did not go through/); assert.doesNotMatch(a.dialog(), /Your Pro plan has ended/); assert.equal(calls('remind').length, 1, 'Google Play shows its own message too');
  await a.act('managePlan'); assert.equal(a.api.dialog.open, false); assert.equal(calls('manageSubscriptions').length, 1);
  a.plans(); assert.match(a.page(), /Fix the payment/); assert.doesNotMatch(a.main(), /data-act="planCheckout/); assert.doesNotMatch(a.main(), /data-act="startTrial"/); await a.act('restorePurchases'); assert.match(a.toast(), /did not go through\. Fix it in Google Play/);
  const b = await open(a.saved()); assert.equal(b.dialog(), '', 'it is said once'); b.plans(); assert.match(b.page(), /Fix the payment/, 'and the page remembers it');
  play.owned[0].onHold = false; await b.store(); assert.deepEqual([b.api.state.pro.active, b.api.state.pro.onHold, b.api.state.pro.plan], [true, false, 'monthly']); assert.match(await b.scene(), /Everything is open/);
  const c = await open(b.saved()); await c.act('home'); clean([PRO, 'subs', {onHold: true}]); play.fixes = true; await c.store(); await settled(); assert.equal(c.saved().pro.active, true, 'fixed inside Google’s own message');
});
await job('a build that cannot ask about auto pay claims nothing', async () => {
  const kept = window.Capacitor.Plugins.AutoPay; delete window.Capacitor.Plugins.AutoPay;
  try { clean([PRO, 'subs']); const a = await open(learner()); await a.store(); a.plans(); assert.equal(a.saved().pro.active, true); assert.equal(a.saved().pro.autoPay, ''); assert.doesNotMatch(a.page(), /Auto pay is o/); assert.match(a.page(), /until you stop it in Google Play/); }
  finally { window.Capacitor.Plugins.AutoPay = kept; }
});
await job('a new phone: Restore purchase finds the plan, or says where to look', async () => {
  const a = await open(learner()); await a.store(); a.plans(); await a.act('restorePurchases'); assert.match(a.toast(), /No purchase found\. Check in the Play Store which Google account/);
  play.give(PRO, 'subs'); await a.act('restorePurchases'); assert.equal(a.saved().pro.active, true); assert.match(await a.scene(), /Everything is open/);
});
await job('monthly to yearly replaces the plan and is never paid twice', async () => {
  const a = await open(learner()); await a.store(); a.plans(); await a.act('planPeriod:monthly'); await a.act('planCheckout:monthly'); await a.scene(); await a.act('momentNext');
  const old = play.owned[0].purchaseToken; assert.match(a.page(), /Pay yearly and save ₹569/); await a.act('planCheckout:yearly');
  const args = calls('purchaseProduct').at(-1)[1]; assert.deepEqual([args.oldPurchaseToken, args.oldProductIdentifier, args.replacementMode, args.planIdentifier], [old, PRO, 'CHARGE_FULL_PRICE', 'yearly']);
  assert.equal(play.owned.length, 1); assert.equal(a.saved().pro.plan, 'yearly'); assert.match(await a.scene(), /You pay yearly now/);
});
await job('under 18, a parent answers first and then the payment opens', async () => {
  const a = await open(learner({}, {age: 16, ageGroup: 'teen'})); await a.store(); a.plans(); await a.act('planCheckout:yearly');
  assert.match(a.dialog(), /Ask a Parent or Guardian/); assert.equal(calls('purchaseProduct').length, 0); $('#parentGateAns').value = '1'; await a.act('parentalGateVerify'); assert.equal(calls('purchaseProduct').length, 0);
  $('#parentGateAns').value = String(a.api.parentalGate.answer); await a.act('parentalGateVerify'); assert.equal(a.saved().pro.active, true);
});
await job('a plan belongs to the phone’s Google account, not to one learner or one file', async () => {
  const a = await open(learner()); await a.store(); a.plans(); await a.act('planCheckout:yearly');
  assert.doesNotMatch(createBackup(a.api.state), /"pro":/); assert(!Object.values(a.saved().profiles.list).some(p => p.pro), 'it is kept once, not in every profile');
  await a.act('deleteProfileDo'); assert.equal(a.api.state.pro?.active, true, 'deleting the progress does not delete what was paid for');
});
await job('a silent Google Play does not block the Buy button for ever', async () => {
  const {findPro} = await import('./dist/ads.js'), real = globalThis.setTimeout; play.silent = true;
  globalThis.setTimeout = (fn, ms, ...r) => real(fn, ms === 20000 ? 30 : ms, ...r);
  try { assert.deepEqual(await findPro({productId: PRO}), {active: false, since: 0, error: true, code: 'NO_ANSWER'}, 'no answer says nothing about a failed payment'); } finally { globalThis.setTimeout = real; }
  play.silent = false; play.give(PRO, 'subs'); assert.equal((await findPro({productId: PRO})).active, true);
});
await job('the Exam Pack: bought, shown in the scene, and taken back after a refund', async () => {
  const a = await open(learner()); a.api.checkStore(); await settled(); await a.act('home'); assert.match(a.page(), /₹79\.00/);
  await a.act('buyPlacementPro'); await a.act('confirmPlacementPro'); assert.equal(a.api.state.placementPro, true); assert.match(await a.scene(), /Every mock is open/);
  play.owned = []; const b = await open(a.saved()); b.api.checkStore(); await settled(); assert.equal(b.api.state.placementPro, false); assert.match(b.toast(), /not on this Google account any more/);
});
console.log('Every way to buy, restore, change and end a plan passed.'); process.exit(0);
