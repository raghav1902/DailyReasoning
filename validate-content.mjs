import assert from 'node:assert/strict';
import fs from 'node:fs';
import { quantChapters } from './dist/aptitude-quant.js';
import { otherChapters } from './dist/aptitude-other.js';
import { pathLessons } from './dist/path-lessons.js';
import { prepChapters, examWorldQuestion } from './dist/prep-curriculum.js';
import { questions } from './dist/prep-questions.js';
import { trackQuestions } from './dist/track-questions.js';
import { tracks, learningPath } from './dist/learning-paths.js';
import { buildLevelDrill } from './dist/aptitude.js';
import { PLACEMENT_PACKS, buildPlacementDrill } from './dist/placement-packs.js';
import { mechanics } from './dist/engine.js';
import { resolveOriginMeta, formatOriginBadge, getAdultWorldLevelOverride } from './dist/world-data.js';

const allChapters = [...quantChapters, ...otherChapters, ...pathLessons, ...prepChapters];
const chapterMap = new Map();
for (const ch of allChapters) {
  assert(!chapterMap.has(ch.id), `Duplicate chapter ID: ${ch.id}`);
  chapterMap.set(ch.id, ch);
}

for (const [goal, id, label, url, source, list] of tracks) {
  assert(goal && id && label && url && source, `Malformed track: ${id}`);
  for (const chId of list.split(' ')) {
    assert(chapterMap.has(chId), `Broken track reference "${chId}" in track "${id}"`);
  }
}

for (const ch of [...quantChapters, ...otherChapters]) {
  assert(ch.concept?.length >= 2 && ch.keyIdea && ch.trap, `Missing concept/trap in ${ch.id}`);
  assert(ch.formulas?.length >= 1, `Missing formulas in ${ch.id}`);
  assert(ch.examples?.length >= 2, `Missing worked examples in ${ch.id}`);
  if (ch.practiceLink) {
    assert(mechanics[ch.practiceLink.world]?.[ch.practiceLink.mechanic], `Invalid practiceLink in ${ch.id}`);
  }
}

const checkQuestion = (q, label) => {
  assert(typeof q.q === 'string' && q.q.trim().length >= 5, `Malformed prompt in ${label}`);
  assert(Array.isArray(q.choices) && q.choices.length === 4, `Expected 4 choices in ${label}`);
  assert.equal(new Set(q.choices).size, 4, `Duplicate choices in ${label}: ${q.q}`);
  assert(Number.isInteger(q.ans) && q.ans >= 0 && q.ans < 4, `Out-of-range answer index in ${label}`);
  assert(typeof q.explain === 'string' && q.explain.trim().length >= 5, `Missing explanation in ${label}`);
  const fullText = q.q + ' ' + q.choices.join(' ') + ' ' + q.explain;
  assert(!/\bNaN\b|\uFFFD|\\[a-zA-Z]+/.test(fullText), `Formatting/encoding glitch in ${label}: ${q.q}`);
  assert(!/(?<!is |are |becomes |were |be |remains |expression )\bundefined\b/.test(q.q + ' ' + q.explain), `Unexpected "undefined" token in ${label}: ${q.q}`);
};

for (const ch of [...quantChapters, ...otherChapters, ...pathLessons]) {
  const seenPrompts = new Set();
  const examplePrompts = new Set((ch.examples || []).map(e => e.q.trim().toLowerCase()));
  for (const tier of [1, 2, 3]) {
    const qs = ch.levels?.[tier] || [];
    assert.equal(qs.length, 5, `Expected 5 questions in ${ch.id} tier ${tier}`);
    for (const q of qs) {
      checkQuestion(q, `${ch.id}:tier${tier}`);
      const norm = q.q.trim().toLowerCase();
      assert(!examplePrompts.has(norm), `Worked example reused in quiz for ${ch.id}: ${q.q}`);
      assert(!seenPrompts.has(norm), `Duplicate prompt within ${ch.id}: ${q.q}`);
      seenPrompts.add(norm);
    }
  }
}

const schoolIds = new Set();
for (let grade = 1; grade <= 12; grade++) {
  const path = learningPath({age:grade+5, schoolClass:grade});
  assert(path.ids.includes('class-'+grade+'-revision'), 'Missing revision for Class '+grade);
  assert.equal(new Set(path.ids).size, path.ids.length);
  for (const id of path.ids) {
    schoolIds.add(id);
    const lesson = chapterMap.get(id);
    assert(lesson?.examples.length >= 2 && lesson.formulas.length, 'Incomplete lesson '+id);
    for (const example of lesson.examples) {
      assert(example.q && example.steps.length >= 2 && String(example.ans).trim(), 'Incomplete worked example '+id);
    }
    for (const tier of [1,2,3]) {
      const pool = new Map(lesson.levels[tier].map(q => [q.q,q.choices[q.ans]]));
      for (const attempt of [0,1]) {
        const drill = buildLevelDrill(id,tier,attempt);
        assert.equal(drill.length,5);
        for (const q of drill) assert.equal(q.choices[q.ans],pool.get(q.q), 'Practice escaped lesson or changed answer for '+id);
      }
    }
  }
}
for (const [age,schoolClass] of [[10,11],[12,12],[17,1]]) assert.equal(learningPath({age,schoolClass}),null);
for (const age of [50,80,99,100]) assert.equal(learningPath({age,prepGoal:'placement',prepTrack:'campus'}),null);
assert.equal(tracks.filter(([goal])=>goal==='competitive').length,10);

const checkBank = (name, arr) => {
  const seen = new Set();
  for (let i = 0; i < arr.length; i++) {
    const q = arr[i];
    checkQuestion(q, `${name}[${i}]`);
    assert(q.group && q.topic && q.source, `Missing group/topic/source in ${name}[${i}]`);
    assert(!seen.has(q.q), `Duplicate prompt in ${name}[${i}]: ${q.q}`);
    seen.add(q.q);
  }
};
checkBank('prep-questions', questions);
checkBank('track-questions', trackQuestions);

const placementIds = new Set();
const placementPrompts = new Set();
for (const pack of PLACEMENT_PACKS) {
  assert(pack.id && pack.company && pack.title && pack.difficulty, `Incomplete placement pack metadata: ${pack.id}`);
  assert(Array.isArray(pack.syllabus) && pack.syllabus.length >= 2, `Missing syllabus in ${pack.id}`);
  const built = buildPlacementDrill(pack.id);
  assert(built && built.questions.length === pack.questionCount, `Expected ${pack.questionCount} questions in ${pack.id}, got ${built?.questions?.length}`);
  for (let i = 0; i < built.questions.length; i++) {
    const q = built.questions[i];
    checkQuestion(q, `placement:${pack.id}[${i}]`);
    assert(q.id && !placementIds.has(q.id), `Missing or duplicate placement question id "${q.id}" in ${pack.id}`);
    assert(q.company && q.topic, `Missing company/topic in placement:${pack.id}[${i}]`);
    const norm = q.q.trim().toLowerCase();
    assert(!placementPrompts.has(norm), `Duplicate placement prompt in ${pack.id}: ${q.q}`);
    placementIds.add(q.id);
    placementPrompts.add(norm);
  }
}

for (let w = 0; w < 12; w++) {
  for (let l = 0; l < 100; l++) {
    const q = examWorldQuestion(w, l);
    assert(q && q.choices[q.ans], `Missing adult exam world question at ${w}:${l}`);
    const origin = resolveOriginMeta(q.sourceLabel);
    assert(origin.sourceType === 'company' || origin.sourceType === 'reference', `Invalid origin sourceType at ${w}:${l}`);
    if (origin.sourceType === 'company') {
      assert(origin.company && Number.isInteger(origin.year), `Missing company/year in origin at ${w}:${l}`);
    } else {
      assert(Array.isArray(origin.refCompanies) && origin.refCompanies.length >= 1, `Missing refCompanies in origin at ${w}:${l}`);
    }
    const badge = formatOriginBadge(origin);
    assert(badge && badge.length <= 40, `Origin badge too long or empty at ${w}:${l}: ${badge}`);
  }
}

const sampleAdultOverride = getAdultWorldLevelOverride(1, { profile: 'adult', player: { age: 24, prepGoal: 'placement', learningGoal: 'aptitude' } });
assert(sampleAdultOverride?.puzzle?.origin?.sourceType, 'Missing origin metadata on adult world level override');
const fallbackOrigin = resolveOriginMeta(null);
assert.equal(fallbackOrigin.sourceType, 'reference');
assert.equal(formatOriginBadge(fallbackOrigin), 'Ref: Placement patterns');

const campaign = JSON.parse(fs.readFileSync(new URL('./dist/campaign.json', import.meta.url), 'utf8'));
assert.equal(campaign.length, 1200, 'Expected 1,200 campaign levels');

console.log(JSON.stringify({
  status: 'ok',
  chapters: chapterMap.size,
  schoolLessons: schoolIds.size,
  schoolPracticeQuestions: [...schoolIds].reduce((sum,id)=>sum+Object.values(chapterMap.get(id).levels).flat().length,0),
  tracks: tracks.length,
  prepQuestions: questions.length,
  trackQuestions: trackQuestions.length,
  campaignLevels: campaign.length
}, null, 2));
