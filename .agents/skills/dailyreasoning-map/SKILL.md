---
name: dailyreasoning-map
description: Scoped file map for DailyReasoning (Mindfinity). Load before exploring when adding or updating levels, worlds, puzzle mechanics, rules/guides, exam-track questions, aptitude chapters/tiers, school lessons, placement mocks, formula sheets, UI/theme/layout, profiles/streaks, monetization/config/auth/backup/widget, offline SW/Android sync, or running targeted tests—so only the mapped files are opened instead of rescanning the repo.
---

# DailyReasoning Scoped File Map

## Fast-path workflow

1. Match the user's request in **Task → Files** below and open only those files. Skip repo-wide directory listings, `node_modules/`, and reading unrelated modules.
2. For files in **Large Files — Search, Don't Dump**, run a targeted symbol/pattern search (e.g., `Select-String`) and read only the matching line range.
3. Run the matching command from **Targeted Checks** while you work. At the end of the change, follow `app-testing`.
4. Keep this map current: if you add, move, or rename a file, or change a level/question cap, update the matching row here in the same turn.

## Task → Files

| Task | Files to open |
| --- | --- |
| **Brain puzzle levels (6,000: 12 sections × 500, five stages)** | `dist/puzzle-levels.js` (builds stages 2 to 5 on the phone), `dist/puzzle-picks.js` and `dist/campaign.json` (written by `npm run generate`), `dist/engine.js` (`levelPlan`, `fresh`, `mechanics`), `validate.mjs`. |
| **Add / fix a puzzle mechanic** | `dist/early.js` (worlds 0–4) or `dist/late.js` (worlds 5–11), `dist/expert.js`, `dist/grid-logic.js`, `dist/rules.js`, `dist/guide.js` (worked visual per mechanic), `dist/world-data.js` (`KID_ONLY_MECHANICS`). |
| **Question levels per exam (12 × 300) and per class (8 × 200), saved stars for each** | `dist/level-books.js` (`bookFor`, `bookQuestion`, `ownBook`, `syncBook`: the open book is in `state.stars/clean/last/book`, the others in `state.books`; `state.levelBook` is the learner's choice of questions or puzzles), `dist/exam-plans.js` (`PLANS`, `planQuestion`; the first 100 of a section must never change), `dist/world-data.js` (`questionLevel`, `worldPrepSummary`), `dist/app.js` (`map`, `sectionDetail`, `bookPicker`). Run `node level-books-test.mjs`. |
| **Question supply: new questions every time, 5,760 numbered bank** | `dist/question-supply.js` (`askedKey`, `markAsked`, `hasSeen`, `freshLessonSet`, `freshMix`, `smartSet`, `adaptNext` and `levelOf`: difficulty follows the learner), `dist/practice-bank.js` (`BANK_TOTAL`), `question-supply-test.mjs`. |
| **Add / fix a question generator** | `dist/exam-generators.js`, `dist/more-generators.js` (quant, logic, data), `dist/verbal-generators.js`, `dist/school-generators.js` (`SCHOOL`, Classes 1–12), `dist/gen-tools.js` (`evenOut` keeps the right number from always sitting at the same size). Run `node question-supply-test.mjs`. |
| **Home plan, Practice page, navigation** | `dist/app.js` (`home`, `heroFolder`, `subjectGrid`, `examCountdown`, `weekCard`, `practiceHub`, `drawPracticeHub`, `pickSet`, `startCustomSet`, `nav`), saved as `dayDone` and `practiceSet` in `dist/profiles.js`. |
| **Add / edit aptitude chapters or `L1`–`L3` tiers** | `dist/aptitude.js` (pillars, tiers, registry; `pillarsFor(player)` gives the subject names to show, simpler ones for a school class), `dist/aptitude-quant.js`, `dist/aptitude-other.js`, `dist/original-bank.js`. |
| **Add / edit school learning paths & lessons** | `dist/learning-paths.js`, `dist/path-lessons.js`, `dist/extra-lessons.js`, `dist/school-lessons.js`, `dist/class-reasoning.js`, `dist/prep-curriculum.js`. |
| **Profiles, streaks, play modes, rough sheet** | `dist/profiles.js`, `dist/streak.js`, `dist/play-modes.js` (`DAILY_WEEK`, `DAILY_POOL` 90 types, `DAILY_YEAR` 366 slots, `CALENDAR_MONTHS = 11`), `dist/rough-sheet.js`, `dist/learning-engine.js` (`strengthOf`, spaced review after 3, 10 and 30 days: `listReviewQueue`, `upcomingReviews`), `profileFacts` and `avatarFace` (profile page), `dist/dna.js`, `dist/store.js`. |
| **Add / edit placement packs & company mocks** | `dist/app.js` (`placementContentHtml`, `mockFoldList`: the page, grouped by company, exam and subject), `dist/placement-packs.js` (11 company papers at real length), `dist/mock-patterns.js` (12 government, bank, CAT and GATE papers, `GA_TESTS`), `dist/exam-mocks.js` (`examMocks`, `buildExamMock`), `dist/mock-build.js` (`fillSections`: fills `{n, skills}` and `{n, facts}` parts), `dist/mock-sections.js` (section clocks, tabs, marks by section), `dist/placement-questions.js`, `dist/pseudo-generators.js` (program questions). Each pattern carries the day it was checked; check again before changing it. Run `node mock-test.mjs` and `node pseudo-test.mjs`. |
| **General awareness and technical facts** | `dist/ga-society.js`, `dist/ga-science.js`, `dist/tech-bank.js` (tables in English and Hindi; the format is at the top of `dist/fact-quiz.js`), `dist/fact-banks.js` (`loadFacts`, read only when a paper needs them). Look each fact up before adding it. |
| **Current affairs (a new month of news)** | `dist/news/<year-month>.js` (the news, with date, source and Hindi), `dist/news.js` (its top comment says how to add a month; `newsProblems` checks it), `dist/current-affairs.js` (the page), `NEWS_ASKED` in `dist/learning-paths.js` (which exams ask it: only their learners see it), the `'Current affairs'` shares and `ga-news` in `dist/mock-patterns.js`, `dist/sw.js` (`DEFERRED_ASSETS`). News comes with an app update, so a new month needs a release. |
| **Study tools: speed maths, word cards, quiz with a friend, mock history, where marks go, weekly report, notes** | `TOOLS`, `openTool`, `toolKit`, `quickRows` and `reportsCard` in `dist/app.js`; one file for each page: `dist/speed-maths.js`, `dist/word-cards.js` with `dist/word-deck.js`, `dist/friend-quiz.js`, `dist/mock-log.js`, `dist/why-wrong.js`, `dist/week-report.js`, `dist/note-list.js`. What they remember, and how it is cleaned and merged: `dist/study-log.js`. "Study tools" in `dist/look.css`. Run `node study-tools-test.mjs`. |
| **Under a question: why it went wrong, note, report, read aloud** | `dist/question-tools.js` (the buttons and forms), `dist/read-aloud.js` (what is read, and how signs are said), `android/app/src/main/java/com/mrapps/mindfinity/SpeechPlugin.java` (the voice of the phone; a browser uses its own). Reports go by email only when `supportEmail` in `dist/config.js` is set. |
| **Hindi** | `dist/i18n.js` (how it works), `dist/hi/extra.js` (written by hand, wins over the rest), `dist/hi/{ui,puzzles,questions,lessons,school,made,made-school}.js`, `dist/boot.js` (launch words), `android/app/src/main/res/values-hi/widget.xml`. English is the default. English-language questions and company papers stay in English. Run `node hindi-test.mjs --show`. |
| **Add / edit formula sheets or word bank** | `dist/formula-sheets.js`, `dist/word-bank.js`. |
| **UI, theme, dark mode, or board layout** | `dist/look.css` (the current look: its opening comment and tokens, then every main screen; loads after `style.css` and wins), `dist/scenes.js` (topic drawings and subject marks), `paintPage` in `dist/app.js` (kind of page), `dist/style.css` (base layout & `theme-midnight`), `dist/ui.js` (worlds, icons, tints), `dist/app.js` (search the specific view/screen function), `dist/settings-ui.js`, `.unslop-anything/chart.md`. |
| **Free and Pro: limits, free days, buying, the plans page** | `dist/plan.js` (rules), `dist/ads.js` (Google Play), `dist/account-ui.js` (plans and sign-in page, member card), `dist/app.js` (`buyPro`, `checkPro`, `restorePurchases`, `limitSheet`), `plan-test.mjs`, `purchase-test.mjs` with `fake-play-store.mjs`. |
| **First setup form (4 steps: name and age, exam or class, pace, plan)** | `dist/app.js` (`goalStepHtml`, `paceStepHtml`, `planStepHtml`, `appHoldings`: what the app has for this exam, counted; `PLAN_STEP`), `studyChoices` and `TRACK_NAMES` in `dist/learning-paths.js` (also in Settings), "First setup" and "Study choices" in `dist/look.css`, `dist/study-plan.js`. |
| **Launch screen** | `dist/boot.js` (what it says, before the app loads), the splash in `dist/index.html`, `dist/launch.js` (when it leaves), "Launch screen" in `dist/look.css`. |
| **Movement, celebrations, badges, sound** | `dist/motion.js` (pages), `dist/glide.js` (a choice that slides), `dist/moments.js` (scenes), `dist/badges.js`, `dist/sound.js`. The skill is `motion-and-sound`. |
| **Lesson steps and written formulas** | `dist/lesson.js`, `dist/formula.js` (`typeset`), `ui-parts-test.mjs`. |
| **Exam date and study plan** | `dist/study-plan.js`, `study-plan-test.mjs`. |
| **Ads, config, auth, backup, widget** | `dist/config.js`, `dist/ads.js`, `dist/analytics.js`, `dist/auth-client.js`, `dist/account-ui.js`, `dist/cloud-backup.js`, `dist/widget.js`, `dist/notifications.js`, `server/`. |
| **Reminders (phone notifications)** | `dist/notifications.js` (`MESSAGES`, `wordsFor`, `streakMessage`, `examMessage`, `buildNotificationPlan`, `usedWords`, `testMessage`), `dist/app.js` (`reminderFacts`, `syncNotifications`, `openFromReminder`), `dist/settings-ui.js` (`remindersPage`, `MESSAGE_ICONS`), `android/app/src/main/res/drawable/ic_note_<kind>.xml` (a new kind needs its own white icon; `res/raw/keep.xml` keeps them in the release build). |
| **Offline PWA cache & Android sync** | `dist/sw.js` (`CACHE`, `CORE_ASSETS`, `DEFERRED_ASSETS`), `capacitor.config.json`, `android/` (synced via `npm run cap:sync`). |

## Adding more levels checklist

Follow `.agents/skills/add-levels-and-mechanics/SKILL.md` for the steps, and for new puzzle types.

## Large Files — Search, Don't Dump

Read targeted line slices only:

- `dist/original-bank.js` (~804 KB)
- `dist/campaign.json` (~706 KB — generated by `npm run generate`; edit the generator, not this JSON)
- `dist/hi/lessons.js` (~700 KB) and the other `dist/hi/` files
- `dist/app.js` (~308 KB)
- `dist/style.css` (~196 KB; check `dist/look.css` first)

## Targeted Checks

| Change area | Command |
| --- | --- |
| Campaign levels / generators | `npm run generate` then `node validate.mjs` and `node controller-test.mjs` |
| Questions, chapters, mocks, paths | `npm run validate:content` (and `node learner-content-test.mjs` for tracks/paths) |
| Generators, bank, no repeats | `node question-supply-test.mjs` |
| Everything at once, all failures listed | `node .agents/skills/app-testing/scripts/run-tests.mjs` (add part of a file's name to run only those) |
| One screen, live pictures and checks | `node .agents/skills/ui-live-verify/scripts/look.mjs --open <taps>` |
| Layout, contrast, main flows in Chrome | `node browser-test.mjs` (add part of a check's name to run only that one) |
| Long papers, section clocks, facts | `node mock-test.mjs` |
| Study tools, current affairs, friend quiz codes | `node study-tools-test.mjs` |
| Hindi | `node hindi-test.mjs` (`--show` lists what is still English; it also makes every kind of puzzle and reads its hints) |
| Service worker / assets | `node offline-test.mjs` |
| Ads / analytics / features | `node features-analytics-test.mjs` |
| Reminders | `node notifications-test.mjs` |
| Widget / cloud backup | `node widget-cloud-test.mjs` |
| Auth backend | `npm run test:auth` |
| App weight, files needed offline, low memory on Android, buttons and names that do not exist | `node launch-guards-test.mjs` |
| Regression suite | `node regression-test.mjs` |
| Release metadata & `dist/` ↔ Android sync | `npm run release:check` |
| Before a release: the same files, one after another, stopping at the first failure | `npm test` |

## Outside question collections

`prep-questions.js` and `track-questions.js` came from outside collections. They were taken out of the app and kept in `.scratch/retired/`. Never copy text from `.scratch/` into `dist/`: write a new question or add a generator.
