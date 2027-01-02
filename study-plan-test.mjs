/* The study plan: node study-plan-test.mjs */
import assert from 'node:assert/strict';
import {buildStudyPlan, PACES, START_LEVELS, addDays, daysBetween, isDay, revisionDays} from './dist/study-plan.js';

const today = '2027-01-02', lessons = n => Array.from({length: n}, (_, i) => ({id: 'l' + i, title: 'Lesson ' + (i + 1), sittings: 4}));
const plan = o => buildStudyPlan({lessons: lessons(12), goal: 3, level: 2, today, ...o});

// Dates survive month ends, leap days and nonsense
assert.equal(addDays('2028-02-28', 1), '2028-02-29');
assert.equal(daysBetween('2027-12-31', '2028-01-01'), 1);
for (const bad of ['', null, '2027-13-40', 'soon']) assert.equal(isDay(bad), false);

// 12 lessons x 5 sittings = 60. Two a day is 30 lesson days, which is 34 calendar days with the test days between.
const base = plan();
assert.deepEqual([base.lessons, base.length, base.finish, base.exam, base.better], [12, 34, '2027-02-04', null, null]);

// More time a day, or a stronger start, never makes the plan longer
for (const level of START_LEVELS) for (let i = 1; i < PACES.length; i++) assert(plan({goal: PACES[i].goal, level: level.id}).length < plan({goal: PACES[i - 1].goal, level: level.id}).length);
for (const pace of PACES) for (let l = 2; l <= 3; l++) assert(plan({goal: pace.goal, level: l}).length <= plan({goal: pace.goal, level: l - 1}).length);

// Far exam: everything fits, with revision kept free
const far = plan({examDate: '2027-07-01'});
assert.equal(far.exam.fits, true); assert.equal(far.exam.revision, 14); assert.equal(far.better, null); assert(far.exam.spare > 14);

// Near exam: says how much fits, and offers the gentlest pace that covers it all
const near = plan({goal: 1, examDate: addDays(today, 50)});
assert.equal(near.exam.fits, false); assert(near.exam.covered < 12); assert.deepEqual([near.better.goal, near.better.fits], [3, true]);

// Too near for any pace: offers the fastest, and never claims that it fits
const tight = plan({goal: 1, examDate: addDays(today, 12)});
assert.equal(tight.better.goal, 5); assert.equal(tight.better.fits, false); assert(tight.better.covered > tight.exam.covered);
assert.equal(plan({goal: 5, examDate: addDays(today, 12)}).better, null, 'Nothing is faster than the fastest pace');

// A past or missing exam date is no exam. Finished lessons leave the plan.
for (const examDate of ['2026-12-01', today, 'x']) assert.equal(plan({examDate}).exam, null);
assert.equal(buildStudyPlan({lessons: [], today}).length, 0);
assert.equal(buildStudyPlan({lessons: [{id: 'a', title: 'A', sittings: 0}, ...lessons(2)], today}).lessons, 2);

// The first week is six lesson days and a test day, in order and without gaps
for (const goal of [1, 3, 5]) for (const level of [1, 2, 3]) {
  const {firstWeek, testDay} = plan({goal, level});
  assert.equal(firstWeek[0].from, 1); assert.equal(testDay, 7);
  firstWeek.forEach((r, i) => { assert(r.from <= r.to && r.to <= 6); if (i) assert(r.from >= firstWeek[i - 1].to && r.from <= firstWeek[i - 1].to + 1); });
}
assert.equal(revisionDays(3), 0);
console.log('Study plan: dates, pace, exam fit, offers and the first week all hold.');
