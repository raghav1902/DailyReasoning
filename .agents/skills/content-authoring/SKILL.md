---
name: content-authoring
description: Add, edit, or fix DailyReasoning aptitude chapters, L1-L3 tiers, adult exam-track questions, school learning paths, placement packs, company mocks, formula sheets, or explanations.
---

# Content Authoring (Questions, Lessons & Mocks)

Open only the mapped files for the content area you are editing (search inside large banks instead of reading them whole; see `.agents/skills/dailyreasoning-map/SKILL.md` for file sizes).

## Target files by content type

- **Aptitude chapters & tiers (`L1`–`L3`):** `dist/aptitude.js`, `dist/aptitude-quant.js`, `dist/aptitude-other.js`, `dist/original-bank.js`.
- **Adult exam-track questions (1,200/track):** `dist/exam-plans.js`, `dist/exam-generators.js`, `dist/more-generators.js`, `dist/verbal-generators.js`, `dist/original-bank.js`, `dist/world-data.js`.
- **School learning paths & lessons:** `dist/learning-paths.js`, `dist/path-lessons.js`, `dist/extra-lessons.js`, `dist/school-lessons.js`, `dist/class-reasoning.js`, `dist/prep-curriculum.js`.
- **Placement packs & company mocks:** `dist/placement-packs.js`, `dist/placement-questions.js`, `dist/exam-mocks.js`, `dist/mock-patterns.js`.
- **Formulas & word lists:** `dist/formula-sheets.js`, `dist/word-bank.js`.
- **Word cards:** `dist/word-deck.js` (`SCHOOL`, `EXAM`; each word needs its meaning, Hindi and an example).
- **Current affairs:** `dist/news/<year-month>.js`. The steps are in the top comment of `dist/news.js`. Look every item up on an official page first, and check that older items are still true.

## Quality & schema rules

- Every MCQ has 4 distinct `choices`, integer `ans` in `0..3`, a non-empty `q` and `explain`, and zero `NaN`, unexpected `undefined`, `\uFFFD`, or raw backslash LaTeX commands.
- Keep MCQ answer-key distributions balanced across indices `0..3` when adding/editing batches; leave positional or label-referenced options untouched.
- Never reuse worked `examples` verbatim as scored `levels` quiz questions in `dist/aptitude-*.js`, and never duplicate `original-bank.js` prompts inside `dist/placement-questions.js` (`validate-content.mjs` enforces both).
- Keep `ch.levels[1/2/3]` at exactly `5` questions per tier in `dist/aptitude-*.js` (5-question quiz session contract in `validate-content.mjs`). Add extra chapter practice questions to `.bank` (`original-bank.js`), and keep `3` worked `examples` per chapter.
- For procedural grid/graph generators (`dist/expert.js`, `dist/late.js`), use a well-mixed PRNG (`mixRng`) for Fisher-Yates shuffles over small digit sets rather than raw FNV-1a trailing-digit hashing (which causes birthday collisions inside a 366-day year). Ensure graph mechanics like `Single Stroke` generate 50+ distinct valid layouts per difficulty.
- Keep prose natural and consistent — vary `concept` sentence length (`sentence_burstiness >= 0.55`), use multi-paragraph passages in `reading-comp`, write specific referent explanations for `para-jumbles`, and align terms between `concept` and `trap`.
- For exam/placement origin badges, preserve `resolveOriginMeta` / `formatOriginBadge` in `dist/world-data.js` (`Company · Year` only for verified company+year labels; `Ref: ...` otherwise).
- Keep `tcs-nqt-sample` free offline and preserve `PLACEMENT_FREE_PREVIEW_COUNT` for gated mocks unless explicitly changing monetization.
- If adding a new `dist/*.js` module, register it in `dist/sw.js` (`CORE_ASSETS` or `DEFERRED_ASSETS`) and bump `CACHE`.

## Completion checks

- `npm run validate:content` (always)
- `node learner-content-test.mjs` (when touching school paths, exam tracks, or adult world mappings)
- `node controller-test.mjs` (when touching `buildLevelDrill`, `buildPlacementDrill`, or adult world overrides)
- Report updated counts (chapters, questions, or answer-key balance) in your summary.
