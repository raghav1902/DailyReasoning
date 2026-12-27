---
name: ui-live-verify
description: Apply or verify DailyReasoning UI, CSS, color tokens, dark mode, responsive board layout, accessibility, zoom, and headless Chrome live DOM checks on Windows.
---

# UI, Theme & Live Verification

## Target files

- `dist/style.css` (`:root` tokens, `.primary`, `theme-midnight`, `.boardViewport.fitView`, responsive breakpoints)
- `dist/ui.js` (`worlds`, `tints`, `worldIcons`, `icon()`)
- `dist/app.js` (search the specific view function instead of reading the whole file)
- `dist/settings-ui.js` (appearance & settings UI)
- `.unslop-anything/chart.md` (brand palette reference)

## Design & layout invariants

- **Palette & themes:** Forest ink (`#244e3d`), cool off-white paper (`#f3f7f5` page, `#ffffff` cards, `#e9f0ed` fills, `#d3ddd8` lines), terracotta accents (`--warm` for streaks/rewards; green for right answers). Avoid cream/beige paper, leftover purple/blue template hexes, and four-point sparkles. Standard light/dark/system appearance stays free without coin unlocks.
- **Puzzle board sizing:** `.boardViewport.fitView` uses container units and depends on `body.inGame` having a definite height. Keep grids/mazes as one ruled sheet, answers in a bottom tray on compact screens, and side-by-side tray at `1000px+` or short landscape.
- **Accessibility & sizing:** One `<h1>` per view/subpage; explicit `aria-label` on every `iconBtn`; item-specific labels on repeated row actions (bookmarks, theme purchases); `title` on truncated `.topTitle`. Keep all text (including disabled chips, `.homeNext p`/`.muted` inside dark forest hero cards, and `theme-midnight` pills/metadata) at `>= 12px` and `>= 4.5:1` contrast. Clamp container-unit board digits/clues (e.g. `.skyline .g-cell>b`, `.skyline .g-clue>b`) with `clamp(12px, ...)` so text stays `>= 12px` even at `200%` zoom (`640×400`). Avoid horizontal overflow scrollers on `375px` cards, and keep interactive `.tile` targets `>= 24×24px` at `200%` zoom (`640×400`).
- **Dark mode probe gotcha:** In `dist/style.css`, `body.theme-classic` is declared after `body.theme-midnight`. When testing dark mode in headless Chrome probes, switch themes via `localStorage` (`theme: 'midnight'`) + reload instead of only calling `classList.add('theme-midnight')`.
- **Skyline `::before` tower contrast note:** `.skyline .g-cell:is(.given,.done)` paints its dark tower behind `<b>` using `::before`, so automated DOM contrast probes checking only `backgroundColor` falsely report `1.00:1`; verify `--tower` color directly in `dist/style.css`.
- **Multi-persona verification:** Test both a school learner (age 10, Class 5), an adult competitive/placement learner (age 23, `government` / `campus` with gated mock Q1–Q2 free + Q3 lock), Account/Plans preview tabs, and Daily Puzzle Rules + Hint flows.

## Live verification (Windows)

- Never rely on committed `store-assets/screenshots/` to judge current UI state.
- Serve live `dist/` (via `node serve.mjs` / `npm start`) and inspect in headless Chrome (`BypassSandbox: true` for Chrome CDP on Windows) with `dom-probe.js` at `375px` mobile and `1280px` desktop widths.
- When changing puzzle boards or interactive tiles, also check `640×400` (`200%` zoom) and confirm zero horizontal page overflow and clipped controls.
- For absolute Windows ESM imports in probe/test scripts, use `file:///` URLs.
- Bump `CACHE` in `dist/sw.js` if cached `style.css` / `app.js` / `ui.js` assets changed and you are shipping a build.
