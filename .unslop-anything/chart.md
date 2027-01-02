# Chart

Stack: Vanilla ES Modules + HTML/CSS (`dist/`), Capacitor 9 (`@capacitor/android`)
Platforms: Android, web
Visits: on

## Top tasks
1. Play daily workout, brain puzzles (6,000 levels in 12 sections), or endless/practice puzzles from the Play hub.
2. Track progress, streaks, and cognitive DNA stats.
3. Configure profiles, themes, notifications, and accessibility settings.

## Users and context
Puzzle arcade players on Android phones/tablets and web browsers, playing one-handed or desktop sessions offline or online.

## Brand
- Look: written at the top of `dist/look.css` (five rules, colours, type sizes). Green is right, red is wrong.
- Art: fine line diagrams, one per topic (`dist/scenes.js`); puzzle tiles on the board.

## Accepted
- `status-dot` (`style.css`, `.tourDots i`): Multi-step tour pagination dots paired with text step counter in `.tourCoach small`, 2026-12-05.
- `buzzword-copy` (`app.js:664`): Game completion feedback (`Achievement unlocked`, `Tricky puzzle type mastered!`), not marketing filler, 2026-12-05.

## Off limits
- Puzzle engine (`engine.js`, `campaign.json`) and game logic: never alter gameplay rules or level determinism.
