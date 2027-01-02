## Agent skills

### Pick the skill before you start

The skills in `.agents/skills/` hold what this project has learned, and the result is basic without them. Match the request, in English, Hindi or Hinglish, to the rows below and read that `SKILL.md` before the first edit. If several rows match, read each one. The user does not have to name a skill.

| The request is about | Skill |
| --- | --- |
| Finding the right file | `dailyreasoning-map` |
| How a screen looks, a new screen, "make it better" | `ui-design`, then `ui-live-verify` |
| A new feature, option or setting | `dailyreasoning-map` first, to see whether the app has it already, then the skill for its topic, `ui-design` and `app-writing` |
| Words on the screen, how an error is worded for the learner, Hindi | `app-writing` |
| Reminders and phone notifications | `notification-style` |
| Animation, celebration, badges, sound | `motion-and-sound` |
| Questions, lessons, mocks, formulas | `content-authoring` |
| Levels and puzzle types | `add-levels-and-mechanics` |
| Rivals, exam patterns, what learners want | `app-research` |
| Slow, heavy, stutters | `app-speed` |
| Is it working, tests, checking on a phone | `app-testing`, at the end of every change |
| Something is broken, an error that should not appear, or something fast that became slow | `diagnosing-bugs` |
| Ads, Pro and Exam Pack offers, prices, payments, login, backup, privacy | `monetization-and-privacy` |
| APK, version, release | `release-android-pwa` |
| Play Store page, screenshots, reviews | `play-store-listing` |
| New laptop, changing laptop, saving work | `laptop-switch` |

A skill is written once, in `.agents/skills/`. After adding, renaming or describing one differently, run `npm run skills:sync`, which makes the pointers in `.claude/skills/` for Claude Code. When a skill turns out to be wrong or out of date, correct it in the same turn.

### Issue tracker

Local markdown files under `.scratch/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context (`GLOSSARY.md` + `docs/adr/` at repo root). See `docs/agents/domain.md`.

### Codebase map (avoid full rescans)

Before exploring or listing files, read `.agents/skills/dailyreasoning-map/SKILL.md` for the task-to-file table (levels, mechanics, questions, lessons, mocks, UI, SW/Android, checks). Open only the mapped files for the requested change and search by symbol inside large bundles.

## DailyReasoning UI, Accessibility & Content Rules

- **Brand, tokens & dark mode:** The look is written in one place: the comment and token blocks at the top of `dist/look.css`. Read them before any UI work, and where another document or an old screenshot disagrees, `look.css` is right. Take every colour from its tokens, and subject colours from the `s-<subject>` classes (`--sub`, `--subInk`, `--subSoft`, `--subText`), never from a hex in a component. Green means right and red means wrong, and nothing else uses them that way. `paintPage()` in `dist/app.js` sets the kind of page on `body` (`askMode` questions, `boardMode` puzzles, `paperMode` mocks). Drawings come from `dist/scenes.js`. Standard light/dark/system appearance must always remain free and selectable without coin unlocks.
- **Accessible controls, contrast & zoom:** Every view/subpage needs a single `<h1>`; every icon-only button (`iconBtn`) needs an explicit `aria-label`; repeated row actions (bookmarks, theme purchases) need item-specific labels; truncated headers (`.topTitle`) need `title` attributes. Keep all text (including disabled chips and `theme-midnight` metadata/pills) at `>= 12px` and `>= 4.5:1` contrast, avoid horizontal overflow scrollers on `375px` cards, and keep interactive `.tile` targets `>= 24×24px` even at `200%` zoom (`640×400`).
- **Content uniqueness & prose:** Never reuse worked `examples` verbatim as scored `levels` quiz questions in `dist/aptitude-*.js`. Vary `concept` sentence length (`sentence_burstiness >= 0.55`) and `reading-comp` structure (include multi-paragraph passages), write specific referent explanations for `para-jumbles` instead of repeating one template, and keep terminology consistent between `concept` and `trap`.
- **Live verification (Windows):** Never rely on committed `store-assets/screenshots/` to judge UI state; inspect the live app with `node .agents/skills/ui-live-verify/scripts/look.mjs` (`BypassSandbox: true` for Chrome CDP on Windows) at mobile (`375px`) and desktop (`1280px`) widths, and open the pictures it makes. Exclude `node_modules` when listing files and use `file:///` URLs for absolute Windows ESM imports.
