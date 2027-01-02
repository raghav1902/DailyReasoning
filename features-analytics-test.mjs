import assert from 'node:assert/strict';
import fs from 'node:fs';

// Minimal DOM & storage shim for testing app.js + new modules
const nodes = new Map();
function element(selector) {
  if (!nodes.has(selector)) {
    nodes.set(selector, {
      innerHTML: '',
      textContent: '',
      style: {},
      dataset: {},
      open: false,
      addEventListener() {},
      showModal() { this.open = true; },
      close() { this.open = false; },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      classList: { toggle() {}, add() {}, remove() {} }
    });
  }
  return nodes.get(selector);
}
globalThis.document = { querySelector: element, addEventListener() {}, body: { classList: { toggle() {} } }, documentElement: { style: { setProperty() {} } } };
globalThis.window = { scrollTo() {}, addEventListener() {} };
globalThis.matchMedia = () => ({ matches: false });
const saved = new Map();
saved.set('mindfinity.v1', '{CORRUPT_JSON_PAYLOAD');
globalThis.localStorage = {
  getItem: k => saved.get(k) ?? null,
  setItem: (k, v) => saved.set(k, v),
  removeItem: k => saved.delete(k)
};
globalThis.setInterval = () => 0;
globalThis.setTimeout = fn => { queueMicrotask(fn); return 0; };
const campaign = JSON.parse(fs.readFileSync(new URL('./dist/campaign.json', import.meta.url)));
globalThis.fetch = async () => ({ ok: true, json: async () => campaign });

// 1. Verify corrupt localStorage recovery + analytics boot events
const source = fs.readFileSync(new URL('./dist/app.js', import.meta.url), 'utf8')
  .replace(/from '(\.\/[^']+)'/g, (_, p) => "from '" + new URL('./dist/' + p, import.meta.url).href + "'");
const api = await import('data:text/javascript;base64,' + Buffer.from(source + '\nexport {state,action,drillSession,game,startGame,home,learnHub,syncNotifications,openFromReminder,buildAppNotifPlan};').toString('base64'));

assert.equal(saved.get('mindfinity.v1.corrupt_backup'), '{CORRUPT_JSON_PAYLOAD', 'Corrupt localStorage must be backed up before reset');
assert.equal(api.state.schemaVersion, 2);

const analytics = await import('./dist/analytics.js');
const events = analytics.getEvents();
assert(events.some(e => e.event === 'app_error' && e.props.error_type === 'storage_error'), 'Boot storage parse error must be tracked');
assert(events.some(e => e.event === 'app_opened' && ['web', 'node'].includes(e.props.platform)), 'app_opened must fire on startup');
assert(events.some(e => e.event === 'perf_timing' && e.props.metric === 'app_startup_ms'), 'app_startup_ms timing must be recorded');

// 2. Verify analytics privacy hygiene & sink adapter interface
const sinkCaptured = [];
assert.equal(analytics.registerSink({ id: 'test_sink', send: e => sinkCaptured.push(e) }), true);
const leaked = analytics.track('question_answered', {
  question_id: 'q1',
  topic: 'Percentages',
  difficulty: 2,
  is_correct: true,
  time_spent_ms: 4200,
  mode: 'chapter',
  playerName: 'Raghav',
  email: 'raghav@example.com',
  rawNote: 'secret note'
});
assert.equal(Object.hasOwn(leaked.props, 'playerName'), false, 'PII keys must be stripped');
assert.equal(Object.hasOwn(leaked.props, 'email'), false, 'Email must be stripped');
assert.equal(Object.hasOwn(leaked.props, 'rawNote'), false, 'Unknown/note keys must be stripped');
assert.equal(analytics.track('BadEventName', {}), null, 'Non-snake_case event names must be rejected');
assert.equal(sinkCaptured.length, 1);
analytics.unregisterSink('test_sink');

// 3. Verify retention & funnel helpers (Layer 5)
const act = analytics.computeActivityBuckets({ '2026-12-13': true, '2026-12-12': true, '2026-11-25': true }, '2026-12-13');
assert.equal(act.dau, true);
assert.equal(act.wau, true);
assert.equal(act.mau, true);
assert.equal(act.activeDaysLast7, 2);
assert.equal(act.activeDaysLast30, 3);

const coh = analytics.cohortRetentionDay('2026-12-01', ['2026-12-02', '2026-12-08'], '2026-12-10');
assert.equal(coh.daysSinceInstall, 9);
assert.equal(coh.d1Eligible, true);
assert.equal(coh.d1Retained, true);
assert.equal(coh.d7Eligible, true);
assert.equal(coh.d7Retained, true);
assert.equal(coh.d30Eligible, false);

const funnel = analytics.computeFunnelConversion([
  { event: 'app_opened' },
  { event: 'onboarding_started' },
  { event: 'onboarding_completed' },
  { event: 'first_learning_action' },
  { event: 'session_completed' }
]);
assert.equal(funnel.overallConversionPct, 100);

// 4. Verify streak.js & profiles.js corruption hardening + conflict merge
const { streakInfo } = await import('./dist/streak.js');
assert.deepEqual(streakInfo('corrupt', 'invalid-date', null), { current: 0, best: 0, today: false, week: [] });

const { migrateState, mergeProfileStates } = await import('./dist/profiles.js');
const badMigrated = migrateState([1, 2, 3], '2026-12-13');
assert.equal(badMigrated.schemaVersion, 2);
const outOfRange = migrateState({ stars: { 1: 99, 9999: 3, bad: 2 }, coins: -50, last: 9999, playedDays: 'bad' }, '2026-12-13');
assert.deepEqual(outOfRange.stars, {});
assert.equal(outOfRange.coins, undefined);
assert.equal(outOfRange.last, 6000);
assert.deepEqual(outOfRange.playedDays, {});

const localSnap = migrateState({
  stars: { 1: 2, 2: 3 },
  coins: 50,
  playedDays: { '2026-12-12': true },
  questionBookmarks: { 'q:a': { id: 'q:a', q: 'What is 2+2?', choices: ['3', '4', '5', '6'], ans: 1, explain: '4', savedAt: 100 } },
  offlineMeta: { updatedAt: 100, mutationSeq: 2, pendingQueue: [] }
}, '2026-12-13');
const incomingSnap = migrateState({
  stars: { 1: 3, 3: 1 },
  coins: 80,
  playedDays: { '2026-12-13': true },
  questionBookmarks: { 'q:b': { id: 'q:b', q: 'What is 3+3?', choices: ['5', '6', '7', '8'], ans: 1, explain: '6', savedAt: 200 } },
  offlineMeta: { updatedAt: 200, mutationSeq: 3, pendingQueue: [] }
}, '2026-12-13');
const merged = mergeProfileStates(localSnap, incomingSnap);
assert.equal(merged.stars['1'], 3);
assert.equal(merged.stars['2'], 3);
assert.equal(merged.stars['3'], 1);
assert.equal(merged.coins, undefined);
assert.equal(merged.playedDays['2026-12-12'], true);
assert.equal(merged.playedDays['2026-12-13'], true);
assert(merged.questionBookmarks['q:a'] && merged.questionBookmarks['q:b'], 'Bookmarks from both offline/tab edits must be preserved');

// 5. Verify Adaptive Weak-Topic Practice, Question Bookmarks, Mistake Review Queue & Diagnostic Summary
Object.assign(api.state.player, { age: 20, prepGoal: 'placement', prepTrack: 'campus', name: 'Test', onboardingDone: true });
api.state.experience = 'Beginner';
api.action('startDrill:percentages:1');
const q0 = api.drillSession.questions[0];
const wrongIdx = (q0.ans + 1) % q0.choices.length;

// Bookmark current question
api.action('bookmarkCurQ');
const { listBookmarkedQuestions, listReviewQueue, getWeakTopics } = await import('./dist/learning-engine.js');
assert.equal(listBookmarkedQuestions(api.state).length, 1, 'Question bookmark must be saved');

// Answer Q1 wrong (auto-enqueues into reviewQueue), answer Q2..Q5 right
api.action('drillAns:' + wrongIdx);
api.action('drillNext');
for (let i = 1; i < api.drillSession.questions.length; i++) {
  api.action('drillAns:' + api.drillSession.questions[i].ans);
  api.action('drillNext');
}
assert.equal(listReviewQueue(api.state).length, 1, 'Missed question must auto-queue for review');
assert.match(element('#main').innerHTML, /class="resNotes"[^]*?saved in Review/, 'The result says what it changed: the missed question is in Review');

// Start Review Queue drill and solve it cleanly -> clears queue
api.action('startReviewDrill');
assert.equal(api.drillSession.kind, 'review_queue');
api.action('drillAns:' + api.drillSession.questions[0].ans);
api.action('drillNext');
assert.equal(listReviewQueue(api.state).length, 0, 'Correctly reviewing missed question must clear it from queue');
assert(analytics.getEvents().some(e => e.event === 'review_queue_completed'), 'review_queue_completed event must fire');

// Weak-topic drill
const weak = getWeakTopics(api.state, [], { limit: 3 });
assert(weak.length >= 1 && weak[0].accuracyPct < 100);
api.action('startWeakDrill');
assert.equal(api.drillSession.kind, 'weak_drill');
assert(analytics.getEvents().some(e => e.event === 'weak_topic_drill_started'), 'weak_topic_drill_started event must fire');

// Saved Questions practice
api.action('startBookmarkDrill');
assert.equal(api.drillSession.kind, 'bookmark_drill');

api.state.hintBalance=1;
api.action('hint');
assert.equal(api.drillSession.hintedIndex,api.drillSession.index);
assert.match(element('#main').innerHTML,/Rule out option/);
api.action('hint');
assert.equal(api.state.hintBalance,0);

// 6. Verify Respectful Ad Gating
const { shouldTriggerInterstitial } = await import('./dist/ads.js');
assert.equal(shouldTriggerInterstitial({ mode: 'adventure', id: 10 }, { adsRemoved: false, adCounter: 2 }, { isAnswering: true }), false);
assert.equal(shouldTriggerInterstitial({ mode: 'adventure', id: 10 }, { adsRemoved: false, adCounter: 2 }, { celebrating: true }), false);

// 7. Verify Settings Notification & Diagnostics UI
api.state.settings.notifDaily = true;
api.action('setSub:notifications');
assert(element('#main').innerHTML.includes('notifWorkout'), 'Notifications settings must include Brain Workout toggle');
assert(element('#main').innerHTML.includes('notifTest'), 'Notifications settings must include Send test reminder action');

api.action('setSub:privacy');
assert.doesNotMatch(element('#main').innerHTML, /diagnostic|telemetry|Local save size|data-act-toggle/i, 'Privacy shows learners nothing made for developers');
assert(element('#main').innerHTML.includes('setSub:backup'), 'Privacy leads to backup and delete');
assert.doesNotMatch(element('#main').innerHTML, /resetConfirm|deleteAllConfirm|clearCacheConfirm|Restore backup/);

console.log('All Phase 1-4 feature, hardening, offline-merge, ad-gating & analytics tests passed!');

const {showRewardedAd}=await import('./dist/ads.js');
for(const [outcome,expected] of [
  ['reward',['ad_requested','ad_shown','ad_rewarded']],
  ['dismiss',['ad_requested','ad_shown','ad_dismissed']],
  ['error',['ad_requested','ad_error']]
]){
  window.Capacitor={Plugins:{AdMob:{
    prepareRewardVideoAd:async()=>{if(outcome==='error')throw Error('load_failed')},
    showRewardVideoAd:async()=>outcome==='reward'?{amount:1}:undefined
  }}};
  const result=await showRewardedAd({adUnitId:'test-unit',placement:outcome});
  assert.equal(result.rewarded,outcome==='reward');
  assert.deepEqual(analytics.getEvents().filter(e=>e.props.placement===outcome).map(e=>e.event),expected);
}

// Reminders on a phone: the words that were sent are kept, the ones that were taken back are not, and a tapped fact opens its lesson.
{
  const sent=[],was=window.Capacitor,settings={...api.state.settings},words=()=>JSON.parse(saved.get('mindfinity.reminders'));
  window.Capacitor={Plugins:{LocalNotifications:{cancel:async()=>{},checkPermissions:async()=>({display:'granted'}),createChannel:async()=>{},schedule:async({notifications})=>{sent.push(notifications)}}}};
  Object.assign(api.state.settings,{notifDaily:true,notifStreakSaver:true,notifTime:'09:00'});
  await api.syncNotifications();await api.syncNotifications();
  assert.equal(sent.length,2);assert.deepEqual(sent[1].map(n=>n.title+n.body),sent[0].map(n=>n.title+n.body),'Planning again must not change the words');
  assert(sent[0].every(n=>n.largeBody&&n.isExactNotification===false&&n.iconColor));
  assert.deepEqual(words().used,{});assert.equal(words().ahead.length,sent[0].length);
  // Two days later two of them have arrived, and their words stand at the back of the queue
  const first=words().ahead.slice(0,2),later=new Date(first[1].at+1),plan=api.buildAppNotifPlan(later);
  assert.deepEqual(Object.keys(plan.words.used).sort(),[...new Set(first.flatMap(x=>x.keys))].sort());
  const titles=plan.previews.map(x=>x.title);assert(!titles.includes(sent[0][0].title)&&!titles.includes(sent[0][1].title));
  Object.assign(api.state.settings,{notifDaily:false,notifStreakSaver:false,notifExam:false});await api.syncNotifications();
  assert.equal(sent.length,2);assert.deepEqual(words().ahead,[]);
  api.openFromReminder('chapter:percentages');assert.match(element('#main').innerHTML,/<h1[^>]*>[^<]*Percentages/);
  api.openFromReminder('chapter:gone');api.openFromReminder('nothing');
  Object.assign(api.state.settings,settings);window.Capacitor=was;
}
