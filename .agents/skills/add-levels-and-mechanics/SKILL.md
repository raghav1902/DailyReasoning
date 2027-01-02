---
name: add-levels-and-mechanics
description: Add or expand DailyReasoning campaign levels (6,000 today), add worlds, add or modify puzzle mechanics, or update puzzle rules and worked guides without rescanning the repo.
---

# Add Levels & Puzzle Mechanics

Use this workflow instead of scanning the repo when expanding levels, worlds, or puzzle types. For unrelated tasks, check `.agents/skills/dailyreasoning-map/SKILL.md`.

## Add more question levels to an exam or class

These are separate from the campaign. Change `SECTION_SIZE` and `STAGES` in `dist/level-books.js` and, for exams, the `START`/`RANGE` difficulty steps in `dist/exam-plans.js`. Level ids are `section * size + position`, so a new size needs a move of saved ids like the one in `syncBook`, and `MAX_LEVEL` in `dist/profiles.js` must cover the largest book. A new exam only needs an entry in `PLANS` and in `tracks` (`dist/learning-paths.js`). Then run `node level-books-test.mjs`.

## Add more brain puzzle levels

There are 6,000: 12 sections of 500 in five stages. The first stage of each section is stored in `dist/campaign.json`. `dist/puzzle-levels.js` builds the others on the phone, with the seeds in `dist/puzzle-picks.js`, so that no puzzle appears twice.

1. `dist/puzzle-levels.js`: `PUZZLE_SECTION`, `PUZZLE_STAGES`, and `SMALL_TYPES` for types with too few different puzzles.
2. `npm run generate` writes `campaign.json`, `puzzle-picks.js` and `validation-report.json`. Never edit those by hand.
3. `dist/profiles.js`: `MAX_LEVEL` must cover the largest book. Level ids are `section * size + position`, so a new size needs a move of saved ids like the one in `syncBook` (`dist/level-books.js`).
4. Only for a new section: `worlds`, `categories`, `tints` and `worldIcons` in `dist/ui.js`, and `KID_ONLY_MECHANICS` in `dist/world-data.js`.
5. `dist/sw.js`: raise `CACHE`, and list any new file.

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
