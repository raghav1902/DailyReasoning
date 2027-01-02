---
name: app-speed
description: Make DailyReasoning open faster, scroll and tap without stutter, or take less space, and check that a change did not slow it down. Use it for "slow", "lag", "hang", "app size", and before adding a library, font, picture or large data file.
---

# App speed

The phone to please is a cheap Android with little memory, not this computer. **Measure, change one thing, measure again.** A change without two numbers is not an improvement yet.

## Measure

`node .agents/skills/ui-live-verify/scripts/look.mjs --slow --looks phone`

It slows the processor six times, opens the app three times, and gives the middle time to the first screen and the longest freeze. Run it with nothing else heavy going on. Compare only numbers from the same computer on the same day.

Other programs, or a second agent, can double these times. To compare a change with a copy from before it, use `node .agents/skills/app-speed/scripts/cpu.mjs <before> <after>`: it counts only the app's own work and names the functions that take it.

Aim for a first screen under 2.5 s and no freeze over 0.5 s at this speed. When the app is far from that, report the gap and the largest cause before you take a small win.

For a slow screen, add `--open <taps>`: it then also gives the longest freeze after the taps. The learner waits for the launch screen too (`dist/launch.js`), which these numbers leave out. To find the cause, record it in Chrome's Performance panel, or time the suspect with `performance.now()`.

## Usual causes, most likely first

1. **Too much read before the first screen.** `dist/app.js` imports nearly everything when it starts, and the question banks are the largest files. What Home does not need can come after it: with `import()` when it is opened, or in the background, as `loadCampaignData()` does for `campaign.json`.
2. **Work done on every draw.** Pages are drawn again on every tap. A search through a bank, a plan for the week or a sort belongs in a saved result that is made again only when its facts change.
   `toLocaleString()` makes a new formatter on every call. In a loop, use the shared one in `dist/gen-tools.js`.
3. **Long lists drawn whole.** Draw what fits, then more on scroll, or use `content-visibility:auto`.
4. **Expensive paint.** `backdrop-filter` on anything that content does not scroll under, large shadows that move, or movement that breaks the rules in `motion-and-sound`.
5. **Saving too often.** `save()` writes the whole profile each time.

## Rules

- A file that loads later is still needed offline: list it in `DEFERRED_ASSETS` in `dist/sw.js`.
- Something that arrives late must not move what is already on the screen. Keep its space.
- No new library for what 30 lines can do. Every dependency is read before the first screen, on every start.
- `launch-guards-test.mjs` fails when the app reads too much before the first screen. Move something to `import()` before you raise its limit.
- Speed never costs correctness: no fewer checks on a saved profile, no answer shown before it is known.

## Done when

The time is better than before by more than the three runs differ from each other, `app-testing` is green, and the report gives both numbers.
