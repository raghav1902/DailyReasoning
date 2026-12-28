# Chart

Stack: Vanilla ES Modules + HTML/CSS (`dist/`), Capacitor 9 (`@capacitor/android`)
Platforms: Android, web
Visits: on

## Top tasks
1. Play daily workout, adventure levels (1,200 levels across 12 worlds), or endless/practice puzzles from the Play hub.
2. Track progress, streaks, and cognitive DNA stats.
3. Configure profiles, themes, notifications, and accessibility settings.

## Users and context
Puzzle arcade players on Android phones/tablets and web browsers, playing one-handed or desktop sessions offline or online.

## Brand
- Color: soft page #f4f6fb with white cards and blue #2b3bff buttons that have a thick lower edge and press down. One colour per subject for its icon, progress and lesson card (quant #2b3bff, logic #ff8a3d, verbal #ff9cc4, visual #45cdb8, class subjects #6cc0fb, puzzles #c3e639, practice #ffd24a). Green is right, red is wrong. Tokens in `dist/look.css`.
- Type: Rethink Sans throughout, heavy headings; Plus Jakarta Sans fills in missing symbols.
- Art: flat scenes on a ground line, one per topic (`dist/scenes.js`); puzzle tiles on the board.

## Accepted
- `status-dot` (`style.css`, `.tourDots i`): Multi-step tour pagination dots paired with text step counter in `.tourCoach small`, 2026-12-05.
- `buzzword-copy` (`app.js:664`): Game completion feedback (`Achievement unlocked`, `Tricky puzzle type mastered!`), not marketing filler, 2026-12-05.

## Off limits
- Puzzle engine (`engine.js`, `campaign.json`) and game logic: never alter gameplay rules or level determinism.
