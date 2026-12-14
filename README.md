# DailyReasoning (Mindfinity)

**DailyReasoning** (package `com.hyperbytestudios.mindfinity` in `mindfinity/`) is an offline-first, all-ages brain training, puzzle, and aptitude study app featuring a **1,200-level campaign** across **12 worlds**, **84 puzzle mechanics**, an age- and goal-personalized **Lessons & Aptitude Study Hub** (`64` chapters across school classes 1–12, placement, and exam prep tracks), a personalized 6-axis **Mind DNA** skill profile, **Adaptive Weak-Topic Drills**, **Question Bookmarks & Mistake Review Queue**, **Post-Session Diagnostic Summaries**, an **8-section Android Settings** hub, and a Capacitor Android wrapper.

Designed for **Kids (<13)**, **Teens (13–17)**, **Adults (18–49)**, and **Seniors (50+)**, DailyReasoning runs **100% offline** with **zero remote analytics/tracking SDKs**, **zero accounts**, and **zero required backend dependencies** (optional AdMob IDs in `dist/config.js` remain empty `''` out of the box so local and pre-launch builds run ad-free).

---

## Table of Contents

1. [Core Highlights & Play Modes](#core-highlights--play-modes)
2. [12 Worlds, Brain Skills & 84 Mechanics](#12-worlds-brain-skills--84-mechanics)
3. [Aptitude Study Hub (25 Core Chapters / 75 Levels)](#aptitude-study-hub-25-core-chapters--75-levels)
4. [Mind DNA & Learn From Mistakes](#mind-dna--learn-from-mistakes)
5. [Android Settings Architecture (8 Sections)](#android-settings-architecture-8-sections)
6. [Data Storage, Multi-Profile Schema & Safe Migration](#data-storage-multi-profile-schema--safe-migration)
7. [Permissions, Privacy & Release Config Audit](#permissions-privacy--release-config-audit)
8. [Playing Locally & Running on Network (LAN)](#playing-locally--running-on-network-lan)
9. [Automated Verification & Test Suite](#automated-verification--test-suite)
10. [Android & Google Play Build Guide](#android--google-play-build-guide)
11. [Project Structure](#project-structure)

---

## Core Highlights & Play Modes

- **Adventure Campaign (`1,200` Levels / `3,600 ★`):** 12 themed worlds of 100 levels each, deterministically seeded and solver-verified (`dist/campaign.json`). Filter world levels by mechanic, star rating, or clean no-hint clears.
- **Daily Brain Workout (Five-Minute Mind):** A crisp 3-stage daily routine (**Memory → Words → Logic**) designed for quick 5-minute sessions.
- **Daily Challenge & Monthly Calendar:** One deterministic seeded puzzle per calendar date, streak calculation (`dist/streak.js`), 7-day activity tracker, and interactive calendar history.
- **Practice Mode:** Pick any world category and specific mechanic in **Guided** mode (rule explanations + smart hints) or **Independent** mode. Includes **Learn From Mistakes**, an automated review queue built from mechanics where the player needed extra moves, mistakes, or hints.
- **Endless & Expert Sums:** Mixed or category-focused endless runs (**Relaxed** or **Timed**), plus Expert **Cross Sums** and **Constraint Lineup** generators (`dist/expert.js`).
- **Appearance:** Classic Light, Midnight Dark, and Neon Arcade are available in Settings.
  - Preferences also support **Light**, **Dark**, and **System** (`prefers-color-scheme`) theme switching with native Android Status Bar sync (`@capacitor/status-bar`).
- **Mobile-First Smooth Gameplay, Premium Typography & Rich Board Visuals:**
  - Self-hosted **Outfit** (display) and **Plus Jakarta Sans** (UI) `.woff2` fonts (`dist/fonts/`) with proportional mobile heading spacing so puzzle titles stay crisp on every screen size.
  - Top-aligned non-shifting game stage with docked bottom controls (`Check`, `Notes`, `Undo`, `Hint`, `Restart`) and bottom-sheet modal dialogs on narrow phones.
  - Zero-flicker incremental tile/SVG updates during drag and tap moves (no jarring board flashes or layout shakes).
  - Custom inline SVG analog clocks (`Clock & Time`), layered color tube visuals (`Water Sort` / `Tower Sort`), tactile audio chimes (`AudioContext`), native Capacitor haptics (`@capacitor/haptics`), keyboard shortcuts, and offline challenge links (`#c=...`).
- **Streak Shield, Streak Recovery & Shareable Result Cards (`dist/streak.js`, `dist/app.js`):**
  - **Streak Shield (saved shields):** Automatically protects missed gap days when enough shields are held without wasting shields on unrecoverable gaps.
  - **1-Day Streak Recovery:** Watch a short rewarded ad on Home to recover a streak broken by a single missed day.
  - **Unique Shareable Result Card:** Win modal renders a dark-indigo gradient summary card with Wordle-style blocks, stars, and streak count — supporting 1-tap **Share Result** (text) and **Save Card** (`900×500` PNG download/share).
- **Hints:** Each profile starts with three shared credits. A completed rewarded ad reveals one additional hint. Ad-free and offline builds allow continued play after credits run out.
- **Validated 4-Step Onboarding Wizard:** Enforces valid Display Name, Profession/Stage selection, and Skill Level calibration before advancing.

---

## 12 Worlds, Brain Skills & 84 Mechanics

| World | Category | Mind DNA Pillar | Mechanics (`dist/early.js`, `dist/late.js`) |
| :--- | :--- | :--- | :--- |
| **1. Numbers** | Number logic | Math & Numbers | Missing Numbers, Number Sequences, Target Trail, Number Lattice, Number Arrangement, Arithmetic Logic, Magic Square |
| **2. Patterns** | Pattern recognition | Visual & Patterns | Shape Sequence, Colour Rhythm, Missing Tiles, Quarter Turns, Mirror Garden, Pattern Matrix, Visual Analogies |
| **3. Grids** | Sudoku & grids | Math & Numbers | Pocket Sudoku, Six-Square Sudoku, Classic Sudoku, Binary Garden, Latin Square, Number Placement, Arithmetic Cages |
| **4. Deduction** | Logical reasoning | Logic & Reasoning | Deduction, Object Arrangement, Logic Grid, Rule Filter, Conditional Trail, Ordering Challenge, Constraint Chain |
| **5. Recall** | Memory challenges | Memory & Strategy | Matching Pairs, Sequence Recall, Grid Memory, Position Memory, Colour Memory, Object Recognition |
| **6. Geometry** | Spatial reasoning | Visual & Patterns | Mirror Studio, Quarter Turns, Silhouette Pairs, Mosaic Tiles, Compass Rose, Folded Paper, Shape Workshop, Tangram Atelier |
| **7. Circuits** | Connection puzzles | Memory & Strategy | Domino Trail, Circuit Tracing, Pipe Workshop, Waypoint Network, Signal Chain, One-Way Links, Paired Trails, Flow Circuit, Single Stroke |
| **8. Labyrinths** | Maze & pathfinding | Memory & Strategy | Garden Maze, Move Budget, Portal Crossing, Key Keeper, Ice Passage, Arrow Alley |
| **9. Sequences** | Sorting & sliding | Memory & Strategy | Sliding Mosaic, Number Line, Stack Unwind, Colour Shelves, Tile Exchange, Rack Sort, Water Sort, Tower Sort, Block Escape |
| **10. Mastermind** | Advanced mixed puzzles | Memory & Strategy | Mirror Cipher, Locked Passage, Alternating Signal, Twisted Mosaic, Portal Relay, Compass Cipher |
| **11. Lexicon** | Words & language | Words & Language | Missing Letter, Word Scramble, Opposite Match, Synonym Pairs, Word Chain, Alphabet Order |
| **12. Focus** | Attention & everyday math | Focus & Speed | Odd One Out, Clock & Time, Fraction Match, Stroop Focus, Quick Count, Change Maker |

---

## Aptitude Study Hub (25 Core Chapters / 75 Levels)

Includes `25` core chapters (`75` levels / `225 ★`), alongside `64` total curriculum chapters and `2,749` distinct exam-bank questions across school classes, placements, and competitive exam tracks:

Implemented across `dist/aptitude.js`, `dist/aptitude-quant.js`, and `dist/aptitude-other.js` inside the **Learn** tab (`view === 'learn'`):

- **4 Exam Pillars:**
  - **Quantitative Math (`quant`):** Number System & Divisibility, HCF & LCM, Percentages, Profit Loss & Discount, Simple & Compound Interest, Ratios Mixtures & Partnership, Time & Work, Time Speed & Distance, Averages & Ages, Permutations & Combinations, Probability, Algebra & Equations, Area & Perimeter, Volume & Surface Area.
  - **Logical Reasoning (`logic`):** Number & Letter Series, Clocks & Calendars, Coding & Decoding, Directions & Blood Relations, Seating & Ordering, Syllogisms & Deduction, Data Sufficiency.
  - **Verbal Ability (`verbal`):** Words & Relations, Spot the Error & Grammar, Para-Jumbles, Reading Comprehension (including multi-paragraph passages).
  - **Visual & Data (`visual`):** Spatial Visualization & Data Interpretation (linked from the Learn hub alongside Visual chapters).
- **Interactive Chapter Reader & 3-Tier Practice:**
  - Every chapter pairs an approachable concept explanation, custom inline SVG diagram (`chapterDiagram()`), worked examples, and common exam traps with 3 progressive tiers: **L1 · Basics** (Untimed), **L2 · Exam** (Untimed), and **L3 · Speed** (4-minute target) — `225 ★` total.

---

## Mind DNA & Learn From Mistakes

Implemented in `dist/dna.js` and rendered inside the **Progress** tab (`achievements`):

- **6-Axis Hexagon Radar (`svg`):** Evaluates real gameplay signals across **Math & Numbers**, **Words & Language**, **Focus & Speed**, **Visual & Patterns**, **Logic & Reasoning**, and **Memory & Strategy**.
- **Balanced Scoring Factors:** Combines puzzle solve accuracy, clean solves (zero hints used), star rating earned, difficulty scaling, and completion pacing.
- **Actionable Insights:** Displays **Top Strength**, **Next Focus** (with one-tap Practice launch for that domain), and saved baseline **Compare Trend** snapshots over time.
- **Learn From Mistakes:** Automatically tracks mechanics with hints, resets, or multiple attempts so players can jump straight into a focused practice session on tricky mechanics.
- **Learning Disclaimer:** Mind DNA is strictly a personal reflection and practice guide built from in-game performance—never a medical diagnosis or standardized IQ score.

---

## Android Settings Architecture (8 Sections)

Implemented in `dist/settings-ui.js` and wired into `dist/app.js` and `dist/style.css` using a grouped Android hub with dedicated subpages, bottom navigation hiding inside subpages cleanly, full non-truncated headers, sticky-free comfortable spacing, and native safe-area support:

1. **Player Profile (`sub: 'profile'`)**
   - Edit Display Name, Avatar icon (`6` choices), Date of Birth (editable via **Change date of birth**), Age Group (`Kids (<13)`, `Teen (13–17)`, `Adult (18–49)`, `Senior (50+)`), Skill Level (`Beginner`, `Intermediate`, `Pro`, `Skip`), and Daily Goal (`1 / 3 / 5` puzzles per day). Changing Age Group updates your profile tag cleanly without overwriting your existing comfort/accessibility toggles.
   - Displays earned Brain Rank (from *Curious Beginner* up to *Mindfinity Grandmaster*), campaign level progress, star count, and joining date (`joinedAt`).
   - **On-Device Progress (`dist/profiles.js`):** Saves campaign progress, hint credits, streaks, Mind DNA, and settings locally on the device (`mindfinity.v1`) with schema migration support.
2. **Preferences (`sub: 'preferences'`)**
   - **Theme Mode:** Light, Dark (`theme-midnight`), or System (follows device OS dark/light preference live).
   - **Typography & Motion:** Font Scale (`0.9×` Small, `1.0×` Normal, `1.15×` Large, `1.3×` XL) via CSS `--fontScale`, plus **Reduced animations** (`body.reduced`).
   - **Audio & Haptics:** Master Mute, Sound Effects toggle + `0–100%` volume slider, Background Music toggle + `0–100%` volume slider, and Tactile Haptics (`@capacitor/haptics` + Web Vibration API fallback).
3. **Gameplay (`sub: 'gameplay'`)**
   - **Adaptive difficulty** (automatically tunes endless/practice scaling from Mind DNA & streaks).
   - **Auto-save & resume** (restores interrupted board state via `state.resume`, honoring toggle immediately).
   - **Show timer**, **Smart hints** (free starter hints + explanatory guidance), **Highlight mistakes** (`wrongFlash` pulse feedback), **Auto-clear notes** (removes pencil marks cleanly when placing final digit/letter), **Confirm before restart**, **Keep screen awake** (Web Screen Wake Lock API while playing), and **Relaxed mode** (removes time pressure).
   - Quick button to **Reset tutorials** so guided rule prompts show again cleanly.
4. **Notifications (`sub: 'notifications'`)**
   - Optional **Streak reminder**, **Daily Challenge reminder**, and **Brain Workout reminder** (`dist/notifications.js`), powered natively via `@capacitor/local-notifications` (`schedule`, `cancel`, `requestPermissions`) with zero remote push server.
   - Custom **Reminder time** picker (`<input type="time">`) and **Quiet Hours** window (default `22:00`–`07:00`) that automatically shifts reminders scheduled inside quiet hours to the end of quiet hours (`effectiveReminderTime()`).
   - Includes a live **Send test notification** action.
5. **Accessibility (`sub: 'accessibility'`)**
   - **Large text** (`body.largeText`), **High contrast** (`body.high`), **Larger touch targets** (`body.largeTargets`, `≥50px` controls), and **Colour Vision Support** (`Standard`, `Deuteranopia / Protanopia (Red-Green)` `cv-deut`, `Tritanopia (Blue-Yellow)` `cv-trit`, plus `Symbol coding` `body.symbols` pattern labels).
   - **Text-to-Speech (`SpeechSynthesis`):** Voice read-aloud toggle + adjustable **Reading speed** slider (`0.75×`–`1.35×`).
   - One-tap comfort mode presets: **Kids Mode** (`kids`), **Learner / Standard** (`adult`), and **Senior Comfort Mode** (`elder`).
6. **Privacy & Data (`sub: 'privacy'`)**
   - Live local storage size & offline mutation queue status (`mindfinity.v1` + `mindfinity.analytics.v1`).
   - Opt-in **Developer diagnostics mode** + **Local Analytics Inspector** (`dist/analytics.js`, strictly non-PII on-device ring buffer of up to 200 events).
   - Expandable **Privacy & Terms** accordions covering Privacy Policy (links to standalone `dist/privacy.html`), Terms of Use, and Open Source Licences.
   - Confirmation-guarded **Reset settings to defaults** control (preserves stars, hint credits, Mind DNA, and study progress).
7. **Help & Support (`sub: 'help'`)**
   - **Replay onboarding** launcher, **Gameplay controls & shortcuts** modal, and **Help Centre & FAQ** accordion.
   - **Feedback & Developer Support (`Contact developer`, `Report a bug`, `Report a puzzle`, `Suggest a feature`):** Opens an interactive composer that generates an optional diagnostic report (app version, active board theme, viewport dimensions, and level count—excluding personal names) which is previewed and attached **only** after explicit user opt-in checkbox approval.
8. **About (`sub: 'about'`)**
   - Live Android package metadata via Capacitor `App.getInfo()` (`dist/config.js` `readRuntimeAppInfo()`) with graceful Web/PWA fallback (`v1.0.0`, Build `1`).
   - Developer attribution, copyright year, offline **Privacy Policy** viewer link (`./privacy.html`), and optional `supportEmail`, `websiteUrl`, **Rate DailyReasoning**, and **Share app** actions shown automatically once populated in `dist/config.js`.

---

## Data Storage, Multi-Profile Schema & Safe Migration

- **Primary Local Storage Key:** `mindfinity.v1` in `localStorage` (managed safely in `dist/profiles.js`).
- **v2 Multi-Profile Structure:**
  ```json
  {
    "version": 2,
    "activeId": "p1",
    "order": ["p1", "p2"],
    "list": {
      "p1": { "player": { ... }, "stars": { ... }, "hintBalance": 3, "settings": { ... }, "dna": { ... } }
    }
  }
  ```
- **Safe Legacy Migration (`migrateStore()` & `migrateLoadedData()`):**
  - Existing v1 single-profile saves (`stars`, `coins`, `settings`, `unlockedThemes`, `dna`) are automatically upgraded in-place into `profiles.list.p1` while preserving stars, hint credits, unlocked themes, and streaks. Legacy coin balances are discarded.
  - Restoring an older v1 JSON export into a multi-profile v2 installation imports/restores cleanly into the active profile while validating JSON structure and sanitizing numeric/boolean settings fields.

---

## Permissions, Privacy & Release Config Audit

Mindfinity's manifest (`android/app/src/main/AndroidManifest.xml`), Capacitor plugins (`package.json`), and legal disclosures (`dist/privacy.html`, `dist/config.js`) match 1:1:

| Permission | Source | Purpose & Privacy Behavior |
| :--- | :--- | :--- |
| `INTERNET` | Capacitor WebView default | Present for Capacitor bridge asset loading; Mindfinity initiates **zero** analytics, ads, or remote API calls. |
| `VIBRATE` | Android Manifest + `@capacitor/haptics` | Powers optional tactile haptics on puzzle moves and completions when enabled in Settings. |
| `POST_NOTIFICATIONS` | `@capacitor/local-notifications` | Optional Android 13+ runtime permission requested **only** if the player toggles Daily/Workout reminders on. |
| `RECEIVE_BOOT_COMPLETED` / `WAKE_LOCK` | `@capacitor/local-notifications` | Re-registers local reminders after reboot without exact alarms (`SCHEDULE_EXACT_ALARM` explicitly removed via `tools:node="remove"`). |

- **Android Auto-Backup Note:** `android:allowBackup="false"` is declared in `AndroidManifest.xml` so local game saves and entitlements stay strictly on-device and are not exposed via Android ADB/cloud backups; documented transparently in both **Privacy & Data** and `dist/privacy.html`.
- **Pre-Launch Play Store Placeholders (`dist/config.js`):** `supportEmail`, `websiteUrl`, `playStoreUrl`, and `privacyPolicyUrl` remain intentionally blank (`''`) rather than fabricated. Update `dist/config.js` and host `dist/privacy.html` before public store submission (see [PLAY_STORE_CHECKLIST.md](./PLAY_STORE_CHECKLIST.md)).

---

## Playing Locally & Running on Network (LAN)

Requires **Node.js 20+**. Zero external npm build step is needed for the web bundle (`dist/` serves native ES modules directly with `Cache-Control: no-store`).

### 1. Local Desktop Browser (`127.0.0.1:4173`)

```sh
cd mindfinity
npm start
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173).

### 2. Run on Local Network / Wi-Fi (LAN)

Bind `serve.mjs` to `0.0.0.0` so phones, tablets, or other computers on the same Wi-Fi network can open the app directly:

```sh
cd mindfinity
node serve.mjs 0.0.0.0 4173
```

Or using environment variables:

```powershell
# Windows PowerShell
$env:HOST = "0.0.0.0"; $env:PORT = "4173"; node serve.mjs
```

```sh
# macOS / Linux / Git Bash
HOST=0.0.0.0 PORT=4173 node serve.mjs
```

When started with `0.0.0.0`, `serve.mjs` inspects your active IPv4 network adapters and prints both URLs:

```text
Mindfinity at http://127.0.0.1:4173
Network URL: http://<your-lan-ip>:4173
```

#### Connecting from Another Device
1. Ensure your computer and phone/tablet are on the **same Wi-Fi network**.
2. Open the printed `http://<your-lan-ip>:4173` URL in Chrome, Safari, or Edge on your other device.
3. **Android Emulator:** Use `http://10.0.2.2:4173` inside the emulator's browser to reach the host machine.
4. **Windows Firewall Note:** If the LAN URL times out from your phone, allow Node.js on **Private networks** in Windows Defender Firewall, or open inbound TCP port `4173`:
   ```powershell
   New-NetFirewallRule -DisplayName "Mindfinity LAN Dev" -Direction Inbound -Protocol TCP -LocalPort 4173 -Action Allow -Profile Private
   ```
5. **PWA & Service Worker Note:** Browsers treat `127.0.0.1` / `localhost` as a secure context for full Service Worker offline caching; over plain HTTP LAN IPs (`http://192.168.x.x:4173`), all gameplay, sounds, themes, and `localStorage` profiles still work identically without HTTPS.

---

## Automated Verification & Test Suite

Run the core test suite from `mindfinity/`:

```sh
npm test
```

Runs 5 checks sequentially:
1. `node validate.mjs` — Regenerates all 1,200 seeded puzzles, verifies solver solvability and uniqueness across 84 mechanics, and validates integrity against `dist/campaign.json`.
2. `node validate-content.mjs` — Validates all 64 chapters, 13 study tracks, worked examples vs quiz uniqueness, formatting/encoding sanity, and all 1,200 adult exam world questions.
3. `node controller-test.mjs` — Replays all 1,200 campaign solutions and tests UI controller state flows: Home, Worlds, Daily Challenge, Practice, Daily Workout, Aptitude Learn hub, Progress/Mind DNA, Multi-profile creation/switching/deletion, Legacy v1 backup migration, Settings persistence, Accessibility & Color Vision states, and Quiet Hours calculation.
4. `node offline-test.mjs` — Verifies every file listed in `dist/sw.js` exists and caches cleanly for offline play (`44` precached entries including `./`).
5. `node features-analytics-test.mjs` — Tests corrupt `localStorage` recovery, privacy-safe non-PII analytics sanitization & retention/funnel helpers, offline cross-tab merge, adaptive weak-topic drills, question bookmarks, mistake review queue, post-session diagnostic summaries, ad gating, and Settings diagnostics UI.

### Browser End-to-End & Responsive Checks

With Google Chrome / Chromium installed:

```sh
node browser-test.mjs
node responsive-test.cjs
node cross-browser-test.cjs
```

`browser-test.mjs` exercises headless Chrome against `dist/` across desktop and mobile viewports (`320px`, `375px`, `650px`, `768px`, `1024px`, `1440px`), verifying onboarding setup, quick mode navigation, campaign gameplay, Settings hub & all subpages, notes/accessibility controls, zero console/page errors, and zero horizontal overflow (`scrollWidth <= clientWidth`).

### Regenerating the Campaign Dataset

After editing puzzle generators or mechanics in `dist/early.js` or `dist/late.js`:

```sh
npm run generate
```

---

## Android & Google Play Build Guide

Mindfinity ships with Capacitor `^9.0.0` (`@capacitor/core`, `@capacitor/android`, `@capacitor/app`, `@capacitor/haptics`, `@capacitor/local-notifications`, `@capacitor/status-bar`).

1. **Sync web assets & plugins to Android:**
   ```sh
   npm run cap:sync
   ```
2. **Open in Android Studio** (requires **JDK 17+** and **Android SDK**):
   ```sh
   npm run cap:open
   ```
3. **Complete Release Configuration:** Follow [PLAY_STORE_CHECKLIST.md](./PLAY_STORE_CHECKLIST.md) for running `npm run release:check` (`node release-check.mjs --strict` after filling `dist/config.js`), setting `supportEmail`, `websiteUrl`, `playStoreUrl`, and `privacyPolicyUrl`, hosting `dist/privacy.html`, signing your release `.aab`, and running Google Play closed testing.

---

## Project Structure

```text
mindfinity/
├── dist/                      # Self-contained offline PWA & Capacitor web bundle
│   ├── index.html             # App shell & animated launch splash SVG
│   ├── privacy.html           # Detailed offline privacy, permissions & backup policy
│   ├── manifest.webmanifest   # PWA metadata, theme color & app icons
│   ├── sw.js                  # Service Worker offline precache (44 entries)
│   ├── style.css              # Responsive mobile-first styles, themes & accessibility CSS
│   ├── app.js                 # Core router, state store, audio/haptics & game loop
│   ├── analytics.js           # Privacy-safe local event buffer (zero PII) & funnel helpers
│   ├── learning-engine.js     # Weak-topic drills, question bookmarks, review queue & diagnostics
│   ├── controller.js          # Game/session controller helpers & hint/reward handlers
│   ├── aptitude.js            # Study Hub chapter builder, SVG diagrams & dynamic drills
│   ├── aptitude-quant.js      # Quantitative Math chapters & question banks
│   ├── aptitude-other.js      # Logic, Verbal & Visual chapters & question banks
│   ├── learning-paths.js      # Age & goal-based school/exam track routing
│   ├── path-lessons.js        # School class & study-track lesson modules
│   ├── extra-lessons.js       # Supplementary lesson modules
│   ├── world-data.js          # Adult prep world overrides & mechanic mapping
│   ├── prep-curriculum.js     # Exam prep world curriculum & question routing
│   ├── prep-questions.js      # Exam prep question bank (2,375 questions)
│   ├── track-questions.js     # Track-specific question bank (374 questions)
│   ├── ads.js                 # Optional AdMob / store hook adapter (dormant when IDs blank)
│   ├── notifications.js       # Local daily/streak reminder scheduling & quiet-hours shift
│   ├── config.js              # Central release metadata, FAQs, permission audit & App.getInfo()
│   ├── profiles.js            # Multi-profile storage, v1→v2 migration, offline queue & merge
│   ├── settings-ui.js         # Grouped Android Settings hub & 8 subpages
│   ├── dna.js                 # Mind DNA 6-axis skill scoring, trend snapshots & SVG radar chart
│   ├── ui.js                  # World definitions, warm color tints & crisp SVG icon set
│   ├── engine.js              # Level planner & seeded generator dispatch
│   ├── early.js               # Worlds 1–5 puzzle generators & deterministic solvers
│   ├── late.js                # Worlds 6–12 puzzle generators & deterministic solvers
│   ├── expert.js              # Expert Cross Sums & Constraint Lineup generators
│   ├── rules.js               # Move budgets, star grading & contextual Smart Hints
│   ├── streak.js              # Daily play streak & streak shield calculation
│   ├── campaign.json          # Pre-validated 1,200-level campaign dataset
│   ├── tide-pool.ogg          # Self-hosted ambient background track
│   ├── fonts/                 # Self-hosted Outfit & Plus Jakarta Sans .woff2 fonts
│   └── art/                   # SVG hero & mode illustrations
├── android/                   # Capacitor Android native project (Gradle, Manifest, mipmaps)
├── store-assets/              # 512px icon, 1024×500 feature graphic & Play Store screenshots
├── .unslop-anything/          # Visual/prose quality design contract (chart.md)
├── AGENTS.md                  # Repo engineering & UI design conventions
├── DEVELOPMENT.md             # Developer architecture & workflow notes
├── serve.mjs                  # Zero-dependency local & LAN HTTP static server
├── validate.mjs               # 1,200-level campaign generator & solver validator
├── validate-content.mjs       # Chapter, track, and question-bank content validator
├── release-check.mjs          # Package identity, manifest, build & store-asset readiness audit
├── controller-test.mjs        # Automated controller, Settings & migration test suite
├── offline-test.mjs           # Service Worker cache manifest integrity test
├── features-analytics-test.mjs # Hardening, adaptive learning, bookmarks & analytics tests
├── browser-test.mjs           # Headless Chrome responsive & E2E browser verification
├── responsive-test.cjs        # Multi-viewport responsive layout audit
├── cross-browser-test.cjs     # Cross-viewport interaction checks
├── capacitor.config.json      # Capacitor appId (com.hyperbytestudios.mindfinity) & webDir
├── package.json               # Scripts & Capacitor 9 dependencies
├── PLAY_STORE_CHECKLIST.md    # Release signing, Data Safety & pre-launch tracker
└── README.md                  # Full project, network run & architecture documentation
```
