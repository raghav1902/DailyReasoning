---
name: ui-live-verify
description: See and check DailyReasoning screens as they are now, with live pictures and checks for contrast, tap size, zoom, dark mode and sideways scroll in headless Chrome. Use it after every change to HTML or CSS, and whenever you need to know what a screen looks like.
---

# Live verification of screens

Judge a screen from the running app. Pictures in `store-assets/screenshots/` and old reports show earlier designs.

## Look

```
node .agents/skills/ui-live-verify/scripts/look.mjs --open openAccountMenu,setSub:notifications --looks phone,dark,desktop
```

It starts its own server on a free port, goes to the screen, saves a picture of the whole page for each look, and prints what the checks found. `--open` takes the `data-act` values to tap, in order: add `--acts` to list those on a screen, or look for the screen in `PAGES` in `browser-test.mjs`, where an entry may need the taps of the entries before it. `--help` lists the rest: a child (`--child`), a first visit (`--new`), settings (`--set`), Hindi (`--lang hi`), movement, speed and reminders.

**Open every picture it names.** The checks find small text and low contrast. They do not see that a screen is ugly, empty or confusing.

In a sandbox that blocks Chrome's debugging port (Antigravity on Windows), run the command with `BypassSandbox: true`.

## What to look at

| You changed | Looks |
| --- | --- |
| Words or one element | `phone,small,dark` |
| A screen | `all`, which has iPads too: `ipad` (upright), `ipad-wide` (sideways), `ipad-mini`, `ipad-dark` |
| A board or tiles to tap | `all`, and open `zoom` (640 x 400 is 200% zoom) with care: nothing cut off, nothing scrolls sideways |
| Colours or a shared class | `all`, on Home, a lesson (`learn,chapter:percentages`), a question (`startMixedQuiz`), the mocks (`practiceHub,placementHub`) and a puzzle (`daily`) |

Check with both people: the adult (without an option) and `--child`. They get different screens, not only different words.

## Done when

- No `PROBLEM` and no `SCRIPT ERROR` in any look that you needed, or each one was there before and you said so.
- The rules on headings, labels and titles in `AGENTS.md` hold.
- `node browser-test.mjs "reads well"` passes, when a shared class changed.

## Traps

- **Dark mode** is the setting `appearance: 'dark'`, applied when the app opens. Adding the class `theme-midnight` by hand gives a mix that no learner sees.
- **Boards** (`.boardViewport.fitView`) size themselves to the space they get, and need `body.inGame` to have a definite height. A board that vanishes has lost that height.
- **Towers** in the Skyline puzzle are painted with `::before`, so a contrast check on them reports 1.00. Judge those from the picture.
- **Glass and gradients**: a check cannot work out the colour behind text on a gradient, so it skips it. Look at that text yourself, in light and dark.

What the look should be is in `ui-design`. What to run besides this is in `app-testing`.
