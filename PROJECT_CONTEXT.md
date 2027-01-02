# DailyReasoning

## Active Project & Entry Points
- Active ES modules and Capacitor `webDir` bundle: `dist/` (`dist/app.js`, `dist/placement-packs.js`, `dist/placement-questions.js`, `dist/settings-ui.js`, `dist/notifications.js`, `dist/profiles.js`, `dist/style.css`, `dist/sw.js`).
- School paths and lessons: `dist/learning-paths.js`, `dist/path-lessons.js`, `dist/extra-lessons.js`, `dist/class-reasoning.js`.

## Completed & Verified
- Simplified profile setup and Home guidance. The entry-screen review and verification results are in `.unslop-anything/visits/2026-12-19-2212-entry.md`.
- Removed unused `dist/tide-pool.ogg` (~684.5 KB) and synced `android/app/src/main/assets/public/`.
- Made `campaign.json` loading non-blocking in `dist/app.js` (removed top-level `await campaignReady`).
- Moved Android unit/instrumented tests from `com.getcapacitor.myapp` to `com.mrapps.mindfinity` and fixed `ExampleInstrumentedTest` package assertion.
- Added `docs/graphify-out/` and Capacitor-generated 0-byte `cordova.js` / `cordova_plugins.js` to `.gitignore`, and enforced `dist/` ↔ `android/app/src/main/assets/public/` sync-drift, package test path, and hygiene checks in `release-check.mjs`.
- Updated `window.open` external links in `dist/app.js` to `noopener,noreferrer`.
- Implemented Hybrid Monetization (`dist/placement-packs.js`, `dist/app.js`, `dist/profiles.js`, `dist/config.js`, `dist/analytics.js`, `dist/style.css`): free offline daily/aptitude/sample set (`tcs-nqt-sample`), gated company mocks (`Free` / `Ad` / `Pro` badges on Home/Track/Placement Prep), 2-question free preview with Question 3+ / Full Solutions unlock bar, offline gate notice, and non-intrusive Result upgrade card.
- Replaced generic Placement Prep pool sampling with 70 curated, company-tagged questions across all 5 packs (`dist/placement-questions.js`, `dist/placement-packs.js`, `validate-content.mjs`), polished the Home `Placement Prep` card and company-grouped `placementHub()`, upgraded drill/content-consumption UI (`dist/style.css`), and added unified Web Audio + Capacitor/vibrate `sfxCue` feedback (`dist/app.js`).
- Bumped `CACHE` in `dist/sw.js` to `mindfinity-campaign-v1.1.03` and confirmed all `dist/` assets are precached with relative paths (`./`) ready for static PWA hosting.
- Completed full QA audit & hardening: fixed `profiles.js` strict boolean tamper checks (`=== true`) and added `placementPro`/`placementAdUnlocks` to `PROFILE_KEYS` + `sanitizeBackupPayload()`; replaced dead `25 coins` Daily card badge with `Today` and guarded `navigator.vibrate()` behind `userActivation.hasBeenActive` in `dist/app.js`; rebalanced MCQ answer-key distributions (`placement-questions.js` 70 items → `17/17/18/18`, `prep-questions.js` 2,380 items → `595/595/595/595`, preserving positional/label-referenced questions); gated `confirmPlacementPro` and parental-gate purchase behind a real `purchasePlacementPro()` native billing bridge hook in `dist/ads.js` (no free unlock when bridge is absent); aligned `dist/privacy.html` with `dist/config.js` (`placement_pack_pro`, local storage, support/policy note).
- Redesigned the Puzzles section into **Logic Lab** (`dist/app.js`, `dist/style.css`, `dist/world-data.js`, `validate-content.mjs`): renamed nav/hub/section titles to `Logic Lab` while preserving internal routes/IDs (`worlds`, `level:*`), replaced boxy hub/level tiles with airy surface tints, a compact section switcher, slim progress bar, horizontal `1–20`..`81–100` range strip (`mapPage`), and sleek level pills; redesigned the active puzzle view into a single-canvas flow with compact status pills (`triesPill`, `movesPill`, `comboPill`) and origin trust badges (`resolveOriginMeta` / `formatOriginBadge` for company+year vs `Ref: Placement patterns`).

- Added a home screen widget (streak + question of the day: `StreakWidget.java`, `WidgetDays.java`, `HomeWidgetPlugin.java`, `dist/widget.js`) and optional Google backup to the learner's own Drive app folder (`CloudBackupPlugin.java`, `dist/cloud-backup.js`), hidden until `googleBackupOn` is `true` and offered only from age 18. Rules are covered by `widget-cloud-test.mjs`.
- December 2026 redesign: soft page, white cards, and buttons that press down (`dist/look.css`); Home is a checklist for today, Lessons is a path of steps, Aptitude is a board of levels, and Profile and settings is one page. Topics have drawings (`dist/scenes.js`) and the font is Geist. This replaces the forest green look described below. Saved progress carries over.
- December 2026 levels: each of the 13 exams and 2 everyday tracks has 3,600 question levels (12 sections of 300) and each class has 1,600 (8 sections of 200), next to the 6,000 brain puzzles (12 sections of 500, `dist/puzzle-levels.js`). Stars are kept separately for each one (`dist/level-books.js`). Stars from before the change stay with the exam that was open.
- December 2026 logic: difficulty follows each learner's recent answers per topic, missed questions return after 3, 10 and 30 days, topics have a strength score, and the right number no longer sits at the same size among the options.
- Renamed "Log out" to "Switch profile", and moved the app, icons, splash images and store assets from teal to forest green, cream and terracotta. `--warm` marks streaks and rewards; right answers stay green.
- Replaced the cream paper with a cool off-white (`#f3f7f5` page, `#e9f0ed` fills, `#d3ddd8` lines) in the app, icons, splash images and widget. Store assets still show the cream version.

- Redesigned the puzzle screen, level guide and rules sheet. Boards size themselves to the free space (`.boardViewport.fitView` container units; `body.inGame` needs its definite height for this), grids and mazes are one ruled sheet, answers sit in a bottom tray, and screens 1000px and wider (or short landscape) put the tray beside the board. `dist/guide.js` holds one worked picture per puzzle type for "How to play" and "Rules"; add an entry there with any new mechanic.

## Question supply and redesign (December 2026)
- Questions are written for the app or made by its own generators. The two outside collections (`prep-questions.js`, `track-questions.js`) are out of `dist/` and kept in `.scratch/retired/`.
- An answered question is remembered (`asked`, up to 6,000 per profile) and not asked again. Review and bookmarks are the only ways back.
- Main tabs: Home, Lessons, Practice, Aptitude or Puzzles, Progress. Settings opens from the account button and the Home footer.
- Home shows one plan for the day. Practice builds a set by subject, topic, length, difficulty and timer.

## Study tools, current affairs and iPad (January 2027)
- Current affairs from July 2026 to 30 December 2026 (129 items, each with a source). Who sees it is `NEWS_ASKED` in `dist/learning-paths.js`. Mocks of SSC and the railways have their share of it. Each new month needs a file in `dist/news/` and an app update.
- New pages: speed maths, word cards, quiz with a friend, mock history, where marks go, weekly report, my notes. Records are in `dist/study-log.js`, and no server is used.
- Every question and lesson step has a speaker button. On Android it uses `SpeechPlugin.java`.
- Tablets have their own layout in `dist/look.css` ("A tablet held upright"), and `look.mjs` and `browser-test.mjs` check iPad sizes.

## Remaining / Pending Work
- `SpeechPlugin.java` was written without an Android SDK at hand: build it and listen to a lesson in English and in Hindi on a real phone.
- News of January 2027 and later.
- Google backup needs the owner's Google Cloud setup (`docs/google-backup-setup.md`), then a test on a real phone.
- Store publication still needs owner-provided values in `dist/config.js` (left intentionally blank — no fake URLs/IDs): `supportEmail`, `websiteUrl`, and public HTTPS `privacyPolicyUrl`. Once populated, run `node release-check.mjs --strict`.
- Pre-launch monetization/ad verification: generate `dist/app-ads.txt` only after the owner provides a real AdMob publisher ID (`pub-xxxxxxxxxxxxxxxx`), and configure real AdMob unit IDs (`admobRewardedHintId`, `admobRewardedStreakId`, `admobRewardedPlacementId`, `admobInterstitialId`) plus a native Capacitor Google Play Billing plugin for `placement_pack_pro`.
- `android/app/build.gradle` remains at `versionCode 1` / `versionName "1.0.0"` until the next release candidate bump is requested.
- Optional P2 polish: desktop sidebar `#nav button` height is `40px` (mobile targets are all `>= 44px`).

## Relevant Checks
- `npx cap sync android` — exited 0
- `npm run release:check` — exited 0 (`status: pending_owner_metadata`)
- `npm test` — exited 0 (`validate.mjs`, `validate-content.mjs`, `controller-test.mjs`, `offline-test.mjs`, `features-analytics-test.mjs`)
