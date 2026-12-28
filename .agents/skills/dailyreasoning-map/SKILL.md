---
name: dailyreasoning-map
description: Scoped file map for DailyReasoning (Mindfinity). Load before exploring when adding or updating levels, worlds, puzzle mechanics, rules/guides, exam-track questions, aptitude chapters/tiers, school lessons, placement mocks, formula sheets, UI/theme/layout, profiles/streaks, monetization/config/auth/backup/widget, offline SW/Android sync, or running targeted tests—so only the mapped files are opened instead of rescanning the repo.
---

# DailyReasoning Scoped File Map

## Fast-path workflow

1. Match the user's request in **Task → Files** below and open only those files. Skip repo-wide directory listings, `node_modules/`, and reading unrelated modules.
2. For files in **Large Files — Search, Don't Dump**, run a targeted symbol/pattern search (e.g., `Select-String`) and read only the matching line range.
3. Run the matching command from **Targeted Checks** instead of the full suite during iteration. Run full `npm test` only before releases or after cross-cutting edits.
4. Keep this map current: if you add, move, or rename a file, or change a level/question cap, update the matching row here in the same turn.

## Task → Files

| Task | Files to open |
| --- | --- |
| **Add / change campaign levels (`1–1200`, 12 worlds × 100)** | `dist/engine.js` (`levelPlan`, `fresh`, `mechanics`), `validate.mjs` (writes `dist/campaign.json` & `validation-report.json`), plus the **Adding more levels checklist** below. |
| **Add / fix a puzzle mechanic** | `dist/early.js` (worlds 0–4) or `dist/late.js` (worlds 5–11), `dist/expert.js`, `dist/grid-logic.js`, `dist/rules.js`, `dist/guide.js` (worked visual per mechanic), `dist/world-data.js` (`KID_ONLY_MECHANICS`). |
| **Question levels per exam (12 × 300) and per class (8 × 200), saved stars for each** | `dist/level-books.js` (`bookFor`, `bookQuestion`, `ownBook`, `syncBook`: the open book is in `state.stars/clean/last/book`, the others in `state.books`; `state.levelBook` is the learner's choice of questions or puzzles), `dist/exam-plans.js` (`PLANS`, `planQuestion`; the first 100 of a section must never change), `dist/world-data.js` (`questionLevel`, `worldPrepSummary`), `dist/app.js` (`map`, `sectionDetail`, `bookPicker`). Run `node level-books-test.mjs`. |
| **Question supply: new questions every time, 5,760 numbered bank** | `dist/question-supply.js` (`askedKey`, `markAsked`, `hasSeen`, `freshLessonSet`, `freshMix`, `smartSet`, `adaptNext` and `levelOf`: difficulty follows the learner), `dist/practice-bank.js` (`BANK_TOTAL`), `question-supply-test.mjs`. |
| **Add / fix a question generator** | `dist/exam-generators.js`, `dist/more-generators.js` (quant, logic, data), `dist/verbal-generators.js`, `dist/school-generators.js` (`SCHOOL`, Classes 1–12), `dist/gen-tools.js` (`evenOut` keeps the right number from always sitting at the same size). Run `node question-supply-test.mjs`. |
| **Home plan, Practice page, navigation** | `dist/app.js` (`home`, `heroFolder`, `subjectGrid`, `examCountdown`, `weekCard`, `practiceHub`, `drawPracticeHub`, `pickSet`, `startCustomSet`, `nav`), saved as `dayDone` and `practiceSet` in `dist/profiles.js`. |
| **Add / edit aptitude chapters or `L1`–`L3` tiers** | `dist/aptitude.js` (pillars, tiers, registry), `dist/aptitude-quant.js`, `dist/aptitude-other.js`, `dist/original-bank.js`. |
| **Add / edit school learning paths & lessons** | `dist/learning-paths.js`, `dist/path-lessons.js`, `dist/extra-lessons.js`, `dist/school-lessons.js`, `dist/class-reasoning.js`, `dist/prep-curriculum.js`. |
| **Profiles, streaks, play modes, rough sheet** | `dist/profiles.js`, `dist/streak.js`, `dist/play-modes.js` (`DAILY_WEEK`, `DAILY_POOL` 90 types, `DAILY_YEAR` 366 slots, `CALENDAR_MONTHS = 11`), `dist/rough-sheet.js`, `dist/learning-engine.js` (`strengthOf`, spaced review after 3, 10 and 30 days: `listReviewQueue`, `upcomingReviews`), `profileFacts` and `avatarFace` (profile page), `dist/dna.js`, `dist/store.js`. |
| **Add / edit placement packs & company mocks** | `dist/placement-packs.js` (8 packs, 130 Qs), `dist/placement-questions.js`, `dist/exam-mocks.js`, `dist/mock-patterns.js`. |
| **Add / edit formula sheets or word bank** | `dist/formula-sheets.js`, `dist/word-bank.js`. |
| **UI, theme, dark mode, or board layout** | `dist/look.css` (the current look: colours, buttons with an edge, every main screen; loads after `style.css` and wins), `dist/scenes.js` (topic drawings and subject marks), `paintPage` in `dist/app.js` (kind of page), `dist/style.css` (base layout & `theme-midnight`), `dist/ui.js` (worlds, icons, tints), `dist/app.js` (search the specific view/screen function), `dist/settings-ui.js`, `.unslop-anything/chart.md`. |
| **Monetization, ads, config, auth, backup, widget** | `dist/config.js`, `dist/ads.js`, `dist/analytics.js`, `dist/auth-client.js`, `dist/account-ui.js`, `dist/cloud-backup.js`, `dist/widget.js`, `dist/notifications.js`, `server/`. |
| **Offline PWA cache & Android sync** | `dist/sw.js` (`CACHE`, `CORE_ASSETS`, `DEFERRED_ASSETS`), `capacitor.config.json`, `android/` (synced via `npm run cap:sync`). |

## Adding more levels checklist

Follow `.agents/skills/add-levels-and-mechanics/SKILL.md` for the exact 9-spot `1200` / `100` expansion checklist and mechanic workflow.

## Large Files — Search, Don't Dump

Read targeted line slices only:

- `dist/original-bank.js` (~804 KB)
- `dist/campaign.json` (~706 KB — generated by `npm run generate`; edit the generator, not this JSON)
- `dist/app.js` (~308 KB)
- `dist/style.css` (~196 KB; check `dist/look.css` first)

## Targeted Checks

| Change area | Command |
| --- | --- |
| Campaign levels / generators | `npm run generate` then `node validate.mjs` and `node controller-test.mjs` |
| Questions, chapters, mocks, paths | `npm run validate:content` (and `node learner-content-test.mjs` for tracks/paths) |
| Generators, bank, no repeats | `node question-supply-test.mjs` |
| Layout, contrast, main flows in Chrome | `node browser-test.mjs` (add part of a check's name to run only that one) |
| Service worker / assets | `node offline-test.mjs` |
| Ads / analytics / features | `node features-analytics-test.mjs` |
| Widget / cloud backup | `node widget-cloud-test.mjs` |
| Auth backend | `npm run test:auth` |
| Regression suite | `node regression-test.mjs` |
| Release metadata & `dist/` ↔ Android sync | `npm run release:check` |
| Full suite (releases / cross-cutting only) | `npm test` |

## Outside question collections

`prep-questions.js` and `track-questions.js` came from outside collections. They were taken out of the app and kept in `.scratch/retired/`. Never copy text from `.scratch/` into `dist/`: write a new question or add a generator.
