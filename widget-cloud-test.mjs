import assert from 'node:assert/strict';
import { buildDefaultState, migrateState, createBackup, readBackup, restoreBackup } from './dist/profiles.js';
import { curriculum } from './dist/aptitude.js';
import { appConfig } from './dist/config.js';
import { dailyQuestion, fitsWidget, widgetData, syncWidget } from './dist/widget.js';
import { cloudAvailable, connectCloud, linkFor, linkProfile, readLink, saveCloud, unlinkCloud, cloudMessage } from './dist/cloud-backup.js';

const store = new Map();
globalThis.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k) };
const today = '2026-12-23';
const learner = (over = {}) => {
  const s = migrateState(buildDefaultState(today), today);
  Object.assign(s.player, { name: 'Asha', age: 22, prepGoal: 'placement', prepTrack: 'campus', onboardingDone: true }, over);
  return s;
};

// Widget: every day in the window has a short question, days differ, and the answer is repeatable.
{
  const s = learner();
  const pool = curriculum(s.player).flatMap(ch => Object.values(ch.levels || {}).flat().map(q => ({ ch, q })));
  const usable = pool.filter(x => fitsWidget(x.q)).length;
  assert(usable > 100, 'too few widget questions: ' + usable);
  s.playedDays = { '2026-12-21': true, '2026-12-22': true };
  s.streakShields = 2;
  const d = widgetData(s, pool, today);
  assert.deepEqual([d.streak, d.lastDay, d.shields, d.questions.length], [2, '2026-12-22', 2, 14]);
  assert.equal(new Set(d.questions.map(q => q.text)).size, 14);
  assert.equal(d.questions[0].day, today);
  assert.equal(d.questions[3].text, dailyQuestion(pool, '2026-12-26').q.q, 'the widget and the app must open the same question');
  s.playedDays[today] = true;
  assert.equal(widgetData(s, pool, today).lastDay, today);
  assert.equal(widgetData(learner(), pool, today).lastDay, '');
  assert.deepEqual(widgetData(s, [], today).questions, []);
  const calls = [];
  const plugin = { sync: async x => { calls.push(x); } };
  assert.equal(await syncWidget(d, plugin), true);
  assert.equal(await syncWidget(d, plugin), false, 'nothing changed, nothing sent');
  assert.equal(calls.length, 1);
}

// Saved state keeps the day's question and drops anything malformed.
assert.deepEqual(migrateState({ ...buildDefaultState(today), dailyQuestion: { day: today, correct: true } }, today).dailyQuestion, { day: today, correct: true });
assert.equal(migrateState({ ...buildDefaultState(today), dailyQuestion: { day: 'x' } }, today).dailyQuestion, null);

// A stand-in for Google Drive with the same rules as CloudBackupPlugin.java.
function drive() {
  const d = { file: null, writes: 0, fail: '' };
  const guard = () => { if (d.fail) throw Object.assign(Error(d.fail), { code: d.fail }); };
  const look = () => d.file ? { found: true, version: d.file.version, data: d.file.data } : { found: false };
  d.connect = async () => { guard(); return { email: 'a@example.com', ...look() }; };
  d.load = async () => { guard(); return look(); };
  d.save = async ({ data, version, force }) => {
    guard();
    if (d.file && !force && d.file.version !== version) return { conflict: true };
    d.file = { data, version: 'v' + ++d.writes };
    return { conflict: false, version: d.file.version };
  };
  d.erase = async () => { guard(); d.file = null; return {}; };
  d.disconnect = async () => { guard(); return {}; };
  return d;
}

// Only adults, and only once the owner has switched it on, are offered Google.
{
  const plugin = drive(), before = appConfig.googleBackupOn;
  appConfig.googleBackupOn = false; assert.equal(cloudAvailable(learner(), plugin), false);
  appConfig.googleBackupOn = true;
  assert.equal(cloudAvailable(learner(), plugin), true);
  assert.equal(cloudAvailable(learner({ age: 15, schoolClass: '10' }), plugin), false);
  assert.equal(cloudAvailable(learner({ age: '' }), plugin), false);
  assert.equal(cloudAvailable(learner(), null), false);
  appConfig.googleBackupOn = before;
}

// First phone: sign in, save, skip when unchanged, save again after progress.
const google = drive(), one = learner();
one.stars = { 1: 3, 2: 2 };
assert.equal((await saveCloud(one, createBackup(one), { plugin: google })).code, 'not_linked');
const first = await connectCloud(google);
assert.deepEqual([first.ok, first.found, first.email], [true, false, 'a@example.com']);
linkProfile(one, { email: first.email });
assert.equal((await saveCloud(one, createBackup(one), { plugin: google })).ok, true);
assert.equal((await saveCloud(one, createBackup(one, new Date(0)), { plugin: google })).unchanged, true);
one.stars[3] = 3;
assert.equal((await saveCloud(one, createBackup(one), { plugin: google })).ok, true);
assert.equal(google.writes, 2);

// Two saves at once must not look like another phone's work.
one.stars[4] = 3; const a = saveCloud(one, createBackup(one), { plugin: google });
one.stars[5] = 3; const b = saveCloud(one, createBackup(one), { plugin: google });
assert.deepEqual([(await a).ok, (await b).ok], [true, true]);

// Another profile on the same phone never touches this backup.
const other = learner({ name: 'Ravi' }); other.profiles.activeId = 'p-other';
assert.equal(linkFor(other), null);
assert.equal((await saveCloud(other, createBackup(other), { plugin: google })).code, 'not_linked');

// Second phone brings the progress back.
const copy = readBackup((await connectCloud(google)).data), fresh = learner({ name: 'New' });
assert.deepEqual(Object.keys(restoreBackup(fresh, copy.profile, today).stars), ['1', '2', '3', '4', '5']);

// The other phone saved since: stop and ask. Choosing this phone replaces it.
google.file.version = 'other-phone';
assert.equal((await saveCloud(one, createBackup(one), { plugin: google, interactive: true })).code, 'conflict', 'Save now must look at Google even when this phone has nothing new');
one.stars[6] = 1;
const kept = google.file.data;
assert.equal((await saveCloud(one, createBackup(one), { plugin: google })).code, 'conflict');
assert.equal(google.file.data, kept);
assert.equal(readLink().problem, 'conflict');
assert.equal((await saveCloud(one, createBackup(one), { plugin: google, force: true })).ok, true);
assert.equal(readLink().problem, '');

// Lost progress on this phone never overwrites a fuller backup by itself.
const full = google.file.data, stars = one.stars; one.stars = {};
assert.equal((await saveCloud(one, createBackup(one), { plugin: google })).code, 'smaller');
assert.equal(google.file.data, full);
one.stars = { ...stars, 7: 3 };

// Offline is not a problem to report; the next save goes through.
google.fail = 'offline';
assert.equal((await saveCloud(one, createBackup(one), { plugin: google })).code, 'offline');
assert.notEqual(readLink().problem, 'offline');
google.fail = 'signin_needed';
await saveCloud(one, createBackup(one), { plugin: google });
assert.equal(readLink().problem, 'signin_needed');

// Deleting must not claim success when it failed; stopping always works.
assert.equal((await unlinkCloud({ erase: true, plugin: google })).ok, false);
assert(readLink());
google.fail = '';
assert.equal((await unlinkCloud({ erase: true, plugin: google })).ok, true);
assert.deepEqual([google.file, readLink()], [null, null]);
linkProfile(one, { email: 'a@example.com' }); google.fail = 'offline';
assert.equal((await unlinkCloud({ plugin: google })).ok, true);
assert.equal(readLink(), null);
assert.equal(cloudMessage('something-new'), cloudMessage('failed'));
console.log('Widget data and Google backup rules passed.');
