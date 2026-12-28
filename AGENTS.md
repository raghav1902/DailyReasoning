## Agent skills

### Issue tracker

Local markdown files under `.scratch/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context (`GLOSSARY.md` + `docs/adr/` at repo root). See `docs/agents/domain.md`.

### Codebase map (avoid full rescans)

Before exploring or listing files, read `.agents/skills/dailyreasoning-map/SKILL.md` for the task-to-file table (levels, mechanics, questions, lessons, mocks, UI, SW/Android, checks). Open only the mapped files for the requested change and search by symbol inside large bundles.

## DailyReasoning UI, Accessibility & Content Rules

- **Brand, tokens & dark mode:** The page is soft blue-grey (`#f4f6fb`; dark `#0f1020`) with white cards (dark `#1a1c32`). Cards and controls have a 2px border and a thick lower edge; buttons sink onto it when pressed. The main button is blue (`--btn` `#2b3bff`, edge `--btnEdge`), the second button is a card with an edge. Each subject owns one colour, used only for its icon, its progress and its lesson card, never for a whole page: quant `#2b3bff`, logic `#ff8a3d`, verbal `#ff9cc4`, visual `#45cdb8`, class subjects `#6cc0fb`, puzzles `#c3e639`, mixed practice `#ffd24a`. Green means right and red means wrong, and nothing else uses them that way. Type is Rethink Sans, with Plus Jakarta Sans for missing symbols. Take subject colours from the `s-<subject>` classes in `dist/look.css` (`--sub`, `--subInk`, `--subEdge`, `--subSoft`, `--subText`), never from a hex in a component. `paintPage()` in `dist/app.js` sets the kind of page on `body` (`askMode` questions, `boardMode` puzzles, `paperMode` mocks). Drawings come from `dist/scenes.js`. No page-wide colour floods, black pill buttons, gradients, four-point sparkles, or cream and terracotta. Standard light/dark/system appearance must always remain free and selectable without coin unlocks.
- **Accessible controls, contrast & zoom:** Every view/subpage needs a single `<h1>`; every icon-only button (`iconBtn`) needs an explicit `aria-label`; repeated row actions (bookmarks, theme purchases) need item-specific labels; truncated headers (`.topTitle`) need `title` attributes. Keep all text (including disabled chips and `theme-midnight` metadata/pills) at `>= 12px` and `>= 4.5:1` contrast, avoid horizontal overflow scrollers on `375px` cards, and keep interactive `.tile` targets `>= 24×24px` even at `200%` zoom (`640×400`).
- **Content uniqueness & prose:** Never reuse worked `examples` verbatim as scored `levels` quiz questions in `dist/aptitude-*.js`. Vary `concept` sentence length (`sentence_burstiness >= 0.55`) and `reading-comp` structure (include multi-paragraph passages), write specific referent explanations for `para-jumbles` instead of repeating one template, and keep terminology consistent between `concept` and `trap`.
- **Live verification (Windows):** Never rely on committed `store-assets/screenshots/` to judge UI state; inspect the live `dist/` server in headless Chrome (`BypassSandbox: true` for Chrome CDP on Windows) with `dom-probe.js` at mobile (`375px`) and desktop (`1280px`) widths. Exclude `node_modules` when listing files and use `file:///` URLs for absolute Windows ESM imports.
