import assert from 'node:assert/strict';
import fs from 'node:fs';
import { quantChapters } from './dist/aptitude-quant.js';
import { otherChapters } from './dist/aptitude-other.js';
import { pathLessons } from './dist/path-lessons.js';
import { prepChapters, examWorldQuestion } from './dist/prep-curriculum.js';
import { questions } from './dist/prep-questions.js';
import { trackQuestions } from './dist/track-questions.js';
import { tracks } from './dist/learning-paths.js';
import { mechanics } from './dist/engine.js';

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

for (let w = 0; w < 12; w++) {
  for (let l = 0; l < 100; l++) {
    const q = examWorldQuestion(w, l);
    assert(q && q.choices[q.ans], `Missing adult exam world question at ${w}:${l}`);
  }
}

const campaign = JSON.parse(fs.readFileSync(new URL('./dist/campaign.json', import.meta.url), 'utf8'));
assert.equal(campaign.length, 1200, 'Expected 1,200 campaign levels');

console.log(JSON.stringify({
  status: 'ok',
  chapters: chapterMap.size,
  tracks: tracks.length,
  prepQuestions: questions.length,
  trackQuestions: trackQuestions.length,
  campaignLevels: campaign.length
}, null, 2));
