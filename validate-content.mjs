import assert from 'node:assert/strict';
import fs from 'node:fs';
import { quantChapters } from './dist/aptitude-quant.js';
import { otherChapters } from './dist/aptitude-other.js';
import { pathLessons } from './dist/path-lessons.js';
import { prepChapters, trackPrepChapters, examWorldQuestion } from './dist/prep-curriculum.js';
import { fullBank } from './dist/practice-bank.js';
import { askedKey } from './dist/question-supply.js';
import { tracks, learningPath } from './dist/learning-paths.js';
import { aptitudeChapters, buildLevelDrill } from './dist/aptitude.js';
import { PLACEMENT_PACKS, buildPlacementDrill } from './dist/placement-packs.js';
import { PLACEMENT_QUESTIONS } from './dist/placement-questions.js';
import { TOPIC_MAKERS } from './dist/mock-build.js';
import { loadFacts } from './dist/fact-banks.js';
import { originalQuestions, ORIGINAL_BANK_META } from './dist/original-bank.js';
import { FORMULA_SHEETS } from './dist/formula-sheets.js';
import { OFFICIAL_PATTERNS, SUBJECT_MOCKS, CHAPTER_MOCK_LABELS } from './dist/mock-patterns.js';
import { examMocks, buildExamMock } from './dist/exam-mocks.js';
import { planTracks, examPlan, skillOf } from './dist/exam-plans.js';
import { mechanics } from './dist/engine.js';
import { resolveOriginMeta, formatOriginBadge, questionLevel, worldPrepSummary } from './dist/world-data.js';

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
      // The first run is the written set, in order. A second run is new.
      const first = buildLevelDrill(id,tier,0);
      assert.deepEqual(first.map(q=>q.q), lesson.levels[tier].map(q=>q.q), 'First run of '+id+' changed');
      const again = buildLevelDrill(id,tier,1,{asked:first.map(askedKey)});
      assert.equal(again.length,5);
      for (const q of again) { checkQuestion(q,id); assert(!first.some(f=>f.q===q.q), 'Second run repeats for '+id); }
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
    assert(!seen.has(askedKey(q)), `Duplicate prompt in ${name}[${i}]: ${q.q}`);
    seen.add(askedKey(q));
  }
};
const bank = fullBank();
checkBank('practice-bank', bank);

await loadFacts();
const placementIds = new Set();
const placementPrompts = new Set();
for (const pack of PLACEMENT_PACKS) {
  assert(pack.id && pack.company && pack.title && pack.difficulty, `Incomplete placement pack metadata: ${pack.id}`);
  assert(Array.isArray(pack.syllabus) && pack.syllabus.length, `Missing syllabus in ${pack.id}`);
  const built = buildPlacementDrill(pack.id);
  assert(built && built.questions.length === pack.questionCount, `Expected ${pack.questionCount} questions in ${pack.id}, got ${built?.questions?.length}`);
  for (let i = 0; i < built.questions.length; i++) {
    const q = built.questions[i];
    checkQuestion(q, `placement:${pack.id}[${i}]`);
    assert(pack.sections || q.id && !placementIds.has(q.id), `Missing or duplicate placement question id "${q.id}" in ${pack.id}`);
    assert(q.company && q.topic, `Missing company/topic in placement:${pack.id}[${i}]`);
    // Two programs share one question line, so the key includes the program, passage or table. Packs draw on shared fact tables, so only repeats inside one paper count.
    const norm = pack.id + askedKey(q);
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

const sampleAdultOverride = questionLevel(1, { profile: 'adult', player: { age: 24, prepGoal: 'placement', learningGoal: 'aptitude' } });
assert(sampleAdultOverride?.puzzle?.origin?.sourceType, 'Missing origin metadata on adult world level override');
const fallbackOrigin = resolveOriginMeta(null);
assert.equal(fallbackOrigin.sourceType, 'reference');
assert.equal(formatOriginBadge(fallbackOrigin), 'Ref: Placement patterns');

// Validate original-bank.js schema, metadata parity, tables/passages, skill mapping, and cross-bank uniqueness
const origIds = new Set();
const origPrompts = new Set();
const origChCounts = {};
const origSubCounts = {};
const origDist = [0, 0, 0, 0];
let origSolverVerified = 0;
for (let i = 0; i < originalQuestions.length; i++) {
  const q = originalQuestions[i];
  checkQuestion(q, `original-bank:${q.id || i}`);
  assert(q.id && !origIds.has(q.id), `Missing or duplicate original id: ${q.id}`);
  origIds.add(q.id);
  const norm = q.q.trim().toLowerCase();
  assert(!origPrompts.has(norm), `Duplicate original prompt: ${q.id}`);
  origPrompts.add(norm);
  assert(q.group && q.subject && q.group === q.subject, `Mismatched group/subject in ${q.id}`);
  assert(chapterMap.has(q.chapter), `Unknown chapter "${q.chapter}" in ${q.id}`);
  assert.equal(chapterMap.get(q.chapter).pillar, q.subject, `Chapter pillar mismatch for ${q.id}`);
  assert(q.rights === 'original-first-party' && q.source === 'DailyReasoning Original', `Bad source/rights in ${q.id}`);
  assert([1, 2, 3].includes(q.difficulty), `Invalid difficulty in ${q.id}`);
  assert(skillOf(q), `original question ${q.id} maps to null skill`);
  if (q.table) {
    assert(Array.isArray(q.table.headers) && Array.isArray(q.table.rows) && q.table.rows.length > 0, `Malformed table in ${q.id}`);
    assert(q.table.rows.every(r => r.length === q.table.headers.length), `Uneven table columns in ${q.id}`);
  }
  if (q.chapter === 'reading-comp') {
    assert(typeof q.passage === 'string' && q.passage.trim().length >= 60, `Missing/short passage in ${q.id}`);
  }
  origChCounts[q.chapter] = (origChCounts[q.chapter] || 0) + 1;
  origSubCounts[q.subject] = (origSubCounts[q.subject] || 0) + 1;
  origDist[q.ans]++;
  if (q.solverVerified) origSolverVerified++;
  assert(!placementPrompts.has(norm), `original-bank duplicates placement prompt: ${q.id}`);
}
assert.equal(originalQuestions.length, ORIGINAL_BANK_META.total, 'ORIGINAL_BANK_META.total mismatch');
assert.equal(origSolverVerified, ORIGINAL_BANK_META.solverVerified, 'ORIGINAL_BANK_META.solverVerified mismatch');
assert.deepEqual(origDist, ORIGINAL_BANK_META.answerDistribution, 'ORIGINAL_BANK_META.answerDistribution mismatch');
assert.deepEqual(origChCounts, ORIGINAL_BANK_META.byChapter, 'ORIGINAL_BANK_META.byChapter mismatch');
assert.deepEqual(origSubCounts, ORIGINAL_BANK_META.bySubject, 'ORIGINAL_BANK_META.bySubject mismatch');

// Validate FORMULA_SHEETS, CHAPTER_MOCK_LABELS, SUBJECT_MOCKS, OFFICIAL_PATTERNS & exam mocks
const fsChapters = new Set();
for (const fsItem of FORMULA_SHEETS) {
  assert(!fsChapters.has(fsItem.chapter), `Duplicate FORMULA_SHEETS chapter: ${fsItem.chapter}`);
  fsChapters.add(fsItem.chapter);
  assert(chapterMap.has(fsItem.chapter), `FORMULA_SHEETS unknown chapter: ${fsItem.chapter}`);
  assert.equal(chapterMap.get(fsItem.chapter).pillar, fsItem.subject, `FORMULA_SHEETS pillar mismatch: ${fsItem.chapter}`);
  assert((origChCounts[fsItem.chapter] || 0) >= 10, `Missing orig-ch mock for FORMULA_SHEETS chapter: ${fsItem.chapter}`);
  assert(Array.isArray(fsItem.entries) && fsItem.entries.length > 0, `Empty entries in FORMULA_SHEETS: ${fsItem.chapter}`);
}
for (const chId of Object.keys(origChCounts)) {
  assert(CHAPTER_MOCK_LABELS[chId], `Missing CHAPTER_MOCK_LABELS entry for ${chId}`);
}
for (const sm of SUBJECT_MOCKS) {
  const pool = sm.subject === 'all' ? originalQuestions : originalQuestions.filter(q => q.subject === sm.subject);
  assert(pool.length >= sm.questionCount, `SUBJECT_MOCK ${sm.id} pool too small (${pool.length}/${sm.questionCount})`);
}
for (const op of OFFICIAL_PATTERNS) {
  assert.equal(op.sections.reduce((s, x) => s + x.count, 0), op.totalQuestions, `OFFICIAL_PATTERNS count mismatch: ${op.id}`);
  // A paper with one shared clock has no minutes on its sections.
  assert.equal(op.sections.reduce((s, x) => s + x.minutes, 0), op.locked ? op.totalMinutes : 0, `OFFICIAL_PATTERNS minutes mismatch: ${op.id}`);
  for (const sec of op.sections) assert.equal(sec.parts.reduce((s, p) => s + p.n, 0), sec.count, `${op.id}: ${sec.name} parts do not add up`);
}
const sampleAdultPlayer = { age: 22, prepGoal: 'placement', prepTrack: 'campus' };
const allAdultMocks = examMocks(sampleAdultPlayer);
for (const m of [...allAdultMocks.official, ...allAdultMocks.original]) {
  const built = buildExamMock(m.id, sampleAdultPlayer);
  assert(built && built.questions.length === m.questionCount, `Mock ${m.id} built ${built?.questions?.length}/${m.questionCount}`);
  assert.equal(new Set(built.questions.map(askedKey)).size, built.questions.length, `Mock ${m.id} has duplicate questions`);
}

// Validate every original question appears in >= 1 examPlan, and every world bankId is a real chapter
const allChapterIds = new Set([...chapterMap.keys(), ...trackPrepChapters.map(ch => ch.id)]);
const mappedOrigIds = new Set();
for (const track of planTracks) {
  const goal = ['campus', 'wipro', 'shared'].includes(track) ? 'placement' : 'competitive';
  const plan = examPlan(track);
  for (let w = 0; w < 12; w++) {
    const summary = worldPrepSummary(w, { profile: 'adult', player: { age: 22, prepGoal: goal, prepTrack: track, learningGoal: 'aptitude' } });
    assert(summary?.bankId && allChapterIds.has(summary.bankId), `Invalid bankId "${summary?.bankId}" at ${track}:${w}`);
    for (const q of plan[w].questions) {
      if (q.rights === 'original-first-party') mappedOrigIds.add(q.id);
    }
  }
}
assert.equal(mappedOrigIds.size, originalQuestions.length, `Unmapped originalQuestions: ${originalQuestions.length - mappedOrigIds.size}`);

// Validate all 870 originalQuestions are also mapped into chapter .bank arrays (25 aptitudeChapters + 3 subject prepChapters)
const mappedBankOrigIds = new Set();
for (const ch of [...aptitudeChapters, ...prepChapters]) {
  for (const q of (ch.bank || [])) {
    if (q.rights === 'original-first-party') mappedBankOrigIds.add(q.id);
  }
}
assert.equal(mappedBankOrigIds.size, originalQuestions.length, `Unmapped originalQuestions in chapter banks: ${originalQuestions.length - mappedBankOrigIds.size}`);

// Guard against severe answer-key skew
const origDistSpread = Math.max(...origDist) - Math.min(...origDist);
assert(origDistSpread <= 40, `original-bank answer key skewed: ${JSON.stringify(origDist)}`);
// The full-length packs draw on the written company questions by topic, so each one must be sound and its topic must lead to a skill.
const companyIds = new Set();
for (const q of Object.values(PLACEMENT_QUESTIONS).flat()) {
  checkQuestion(q, `company:${q.id}`);
  assert(!companyIds.has(q.id), `Duplicate company question id ${q.id}`);
  assert(TOPIC_MAKERS[q.topic]?.length, `No skill for company topic "${q.topic}"`);
  companyIds.add(q.id);
}

const campaign = JSON.parse(fs.readFileSync(new URL('./dist/campaign.json', import.meta.url), 'utf8'));
assert.equal(campaign.length, 1200, 'Expected 1,200 campaign levels');

console.log(JSON.stringify({
  status: 'ok',
  chapters: chapterMap.size,
  schoolLessons: schoolIds.size,
  schoolPracticeQuestions: [...schoolIds].reduce((sum,id)=>sum+Object.values(chapterMap.get(id).levels).flat().length,0),
  tracks: tracks.length,
  numberedBank: bank.length,
  originalQuestions: originalQuestions.length,
  originalMappedToPlans: mappedOrigIds.size,
  formulaSheets: FORMULA_SHEETS.length,
  officialMocks: OFFICIAL_PATTERNS.length,
  campaignLevels: campaign.length
}, null, 2));
