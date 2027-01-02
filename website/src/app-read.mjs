// Reads the app in ../dist: counts, mock papers, real questions and drawings. Returns plain data, so it can be kept as a snapshot.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

export const DIST = fileURLToPath(new URL('../../dist/', import.meta.url));
const load = (file) => import(new URL(`../../dist/${file}`, import.meta.url).href);
const has = (file) => fs.existsSync(DIST + file);
const both = (x) => (Array.isArray(x) ? x : [x, x]);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// The five topics a visitor can try on the home page. Each: app skill, the drawing, and which difficulty.
const TRY = [
  { id: 'percent', name: 'Percentages', skill: 'percent', subject: 'quant', figure: 'pie' },
  { id: 'series', name: 'Number series', skill: 'series', subject: 'logic', figure: 'steps' },
  { id: 'coding', name: 'Coding', skill: 'coding', subject: 'logic', figure: 'letters' },
  { id: 'syllogism', name: 'Syllogism', skill: 'syllogism', subject: 'logic', figure: 'table', most: 6 }
];

function trial(generate, names) {
  const pool = [];
  for (const topic of TRY) {
    const kept = [], seen = new Set();
    for (let seed = 7; kept.length < 14 && seed < 4000; seed += 13) {
      const q = generate(topic.skill, seed, [0.15, 0.45, 0.7][kept.length % 3]);
      // Short questions only: they must fit a phone screen with their four options.
      if (!q || q.table || q.passage || q.q.length > 190 || q.choices.some((c) => String(c).length > 70) || !q.explain || q.explain.length > 420 || seen.has(q.q)) continue;
      // Only a few of one kind, so the next question feels different.
      if (kept.filter((k) => k.kind === q.topic).length >= (topic.most || 3)) continue;
      seen.add(q.q);
      kept.push({ q: q.q, c: q.choices.map(String), a: q.ans, e: q.explain, kind: q.topic });
    }
    pool.push({ id: topic.id, name: topic.name, subject: topic.subject, figure: names.includes(topic.figure) ? topic.figure : names[0], questions: kept.map(({ kind, ...k }) => k) });
  }
  return pool;
}

export async function readApp() {
  const [aptitude, engine, puzzleLevels, books, plans, sheets, patterns, packs, bank, original, daily, streak, config, ui, prep, i18n, generators, scenes, quiz, paths] = await Promise.all(
    ['aptitude.js', 'engine.js', 'puzzle-levels.js', 'level-books.js', 'exam-plans.js', 'formula-sheets.js', 'mock-patterns.js', 'placement-packs.js', 'practice-bank.js', 'original-bank.js', 'play-modes.js', 'streak.js', 'config.js', 'ui.js', 'prep-curriculum.js', 'i18n.js', 'exam-generators.js', 'scenes.js', 'fact-quiz.js', 'learning-paths.js'].map(load)
  );

  // The three prep lessons of each exam track are versions of the same lessons, so they are not counted again.
  const versions = new Set(prep.trackPrepChapters.map((c) => c.id));
  const lessons = aptitude.allChapters().filter((c) => !versions.has(c.id));
  const perClass = Array.from({ length: 12 }, (_, i) => books.bookOf(`class-${i + 1}`).total);

  // General awareness: read table by table, so one file that is still being written does not stop the build.
  const ga = [];
  for (const file of fs.readdirSync(DIST).filter((f) => /^ga-.*\.js$/.test(f))) {
    for (const value of Object.values(await load(file))) if (Array.isArray(value)) ga.push(...value.filter((s) => s && s.topic && (s.rows || s.q)));
  }
  const gaIndex = ga.length ? quiz.factIndex(ga) : [];
  const gaQuestions = [];
  const pairs = [];
  if (ga.length) {
    for (const q of quiz.factSet(ga, 14, { seed: 20270102, level: 0 })) {
      if (q.q.length <= 170) gaQuestions.push({ q: q.q, c: q.choices, a: q.ans, e: q.explain });
    }
    // The same question in both languages, straight from the app's table.
    for (const set of ga.filter((s) => s.rows && s.ask)) {
      const row = set.rows[1], given = both(row[1]), others = [set.rows[0], set.rows[2], set.rows[3]].filter(Boolean);
      if (!row || others.length < 3) continue;
      const options = [others[0], row, others[1], others[2]].map((r) => both(r[0]));
      pairs.push({ topic: set.topic, en: { q: cap(set.ask[0].replace('{x}', given[0])), c: options.map((o) => o[0]) }, hi: { q: set.ask[1].replace('{x}', given[1]), c: options.map((o) => o[1]) }, a: 1 });
    }
  }

  const tries = trial(generators.generateQuestion, scenes.sceneNames);
  if (gaQuestions.length > 5) tries.push({ id: 'ga', name: 'General awareness', subject: 'subjects', figure: scenes.sceneNames.includes('globe') ? 'globe' : 'book', questions: gaQuestions });

  const all = [
    ...patterns.OFFICIAL_PATTERNS.map((p) => ({ id: p.id, name: p.company, kind: p.category, minutes: p.totalMinutes, questions: p.totalQuestions, marking: p.markingLabel, locked: Boolean(p.locked), sections: p.sections.map((s) => ({ name: s.name, count: s.count, minutes: s.minutes || 0 })) })),
    ...packs.PLACEMENT_PACKS.filter((p) => p.sections).map((p) => ({ id: p.id, name: p.title.replace(/ full mock$/i, ''), kind: 'placement', minutes: Math.round(p.parSec / 60), questions: p.questionCount, marking: p.markingLabel, locked: Boolean(p.locked), sections: p.sections.map((s) => ({ name: s.name, count: s.count, minutes: s.minutes || 0 })) }))
  ];

  // A company that has both a pattern and a full mock is listed once, with the mock.
  const papers = all.filter((p, i) => all.findLastIndex((x) => x.name === p.name) === i);

  // What the Android build really includes. package.json can still name a library that the app no longer builds in.
  const gradle = ['capacitor.settings.gradle', 'app/capacitor.build.gradle', 'app/build.gradle'].map((f) => fs.readFileSync(new URL(`../../android/${f}`, import.meta.url), 'utf8')).join('\n');
  const n = (x) => Number(x).toLocaleString('en-IN');
  return {
    counts: {
      puzzles: n(puzzleLevels.PUZZLE_TOTAL),
      puzzleTypes: n(engine.mechanics.flat().length),
      worlds: n(ui.worlds.length),
      puzzlesPerWorld: n(puzzleLevels.PUZZLE_SECTION),
      lessons: n(lessons.length),
      aptitudeLessons: n(aptitude.aptitudeChapters.length),
      classLessons: n(lessons.filter((c) => /^class-/.test(c.id)).length),
      examLevels: n(plans.examPlan('campus').length * books.SECTION_SIZE.exam),
      examSections: n(plans.examPlan('campus').length),
      levelsPerSection: n(books.SECTION_SIZE.exam),
      examTracks: n(plans.planTracks.length),
      classLevels: n(Math.min(...perClass)),
      formulaSheets: n(sheets.FORMULA_SHEETS.length),
      paperMocks: n(papers.length),
      bank: n(bank.BANK_TOTAL),
      handWritten: n(original.originalQuestions.length),
      gaQuestions: n(gaIndex.length),
      dailyTypes: n(daily.DAILY_POOL.length),
      streakShields: n(streak.MAX_SHIELDS),
      freeHints: n(config.appConfig.freeHints),
      minAge: n(paths.MIN_LEARNER_AGE)
    },
    worlds: ui.worlds.map((name, i) => ({ name, kind: ui.categories[i] })),
    gaTopics: [...new Set(ga.map((s) => s.topic))],
    hasHindi: i18n.LANGUAGES.some(([code]) => code === 'hi'),
    hasAdSdk: /admob|play-services-ads/i.test(gradle),
    onSale: Boolean(config.appConfig.examPackOnSale || config.appConfig.proOnSale),
    googleBackup: Boolean(config.appConfig.googleBackupOn),
    papers,
    tries,
    pairs,
    figures: Object.fromEntries(scenes.sceneNames.map((name) => [name, scenes.scene(name)])),
    marks: Object.fromEntries(['quant', 'logic', 'verbal', 'visual', 'subjects', 'puzzles'].map((id) => [id, scenes.mark(id)]))
  };
}
