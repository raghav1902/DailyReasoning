---
name: add-levels-and-mechanics
description: Add or expand DailyReasoning campaign levels past 1200, add worlds, add or modify puzzle mechanics, or update puzzle rules and worked guides without rescanning the repo.
---

# Add Levels & Puzzle Mechanics

Use this workflow instead of scanning the repo when expanding levels, worlds, or puzzle types. For unrelated tasks, check `.agents/skills/dailyreasoning-map/SKILL.md`.

## Add more question levels to an exam or class

These are separate from the campaign. Change `SECTION_SIZE` and `STAGES` in `dist/level-books.js` and, for exams, the `START`/`RANGE` difficulty steps in `dist/exam-plans.js`. Level ids are `section * size + position`, so a new size needs a move of saved ids like the one in `syncBook`, and `MAX_LEVEL` in `dist/profiles.js` must cover the largest book. A new exam only needs an entry in `PLANS` and in `tracks` (`dist/learning-paths.js`). Then run `node level-books-test.mjs`.

## Add more campaign levels (or change 100 levels/world)

Update only these exact spots (search for `1200` inside large files instead of reading them whole):

1. `dist/engine.js` — `levelPlan()` (and `mechanics` if adding puzzle types).
2. `dist/ui.js` — `worlds`, `categories`, `tints`, `worldIcons` (only if adding worlds).
3. `dist/world-data.js` — `KID_ONLY_MECHANICS`, `questionLevel()`, `worldPrepSummary()`.
4. `dist/app.js` — search and update `levelOpen`, `sectionOpen`, `unlocked`, `nextInSection`, `nextAfter`, `completeIn`, and section/map labels that divide by `100` or cap at `1200`.
5. `dist/profiles.js` — `1200` bounds in star, `clean`, and `last` sanitizers and merge logic.
6. `dist/play-modes.js` — `lvl` range check (`at(1, 1, 1200)`).
7. `validate.mjs` — loop upper bound and `existing.length` assertion, then run `npm run generate` to regenerate `dist/campaign.json` and `validation-report.json`. Never hand-edit `dist/campaign.json`.
8. Tests asserting `1200` — `controller-test.mjs`, `learner-content-test.mjs`, `regression-test.mjs`.
9. `dist/sw.js` — bump `CACHE` (and add any new `dist/*.js` files to `CORE_ASSETS` or `DEFERRED_ASSETS`).

## Add or modify a puzzle mechanic

1. Implement generator + `validate()` in `dist/early.js` (worlds 0–4) or `dist/late.js` (worlds 5–11); shared helpers live in `dist/expert.js` and `dist/grid-logic.js`.
2. Add or update rules text in `dist/rules.js`.
3. Add a worked visual entry in `dist/guide.js` for "How to play" and "Rules" so every new mechanic has an example diagram.
4. Classify it in `dist/world-data.js` (`KID_ONLY_MECHANICS`) if it should be hidden from adult prep learners (age 18+).
5. Ensure unique deterministic puzzles and valid solutions via `validate.mjs`.

## Completion checks

- `npm run generate` (only when `dist/campaign.json` changes)
- `node validate.mjs`
- `node controller-test.mjs`
- `node learner-content-test.mjs` (if adult world overrides or exam tracks changed)
- `node regression-test.mjs` (if level cap or home/map progression changed)
- `node offline-test.mjs` (if `dist/sw.js` changed)
