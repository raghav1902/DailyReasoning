---
name: ui-design
description: Design or restyle anything seen in DailyReasoning, such as a screen, card, control, dialog, empty state or drawing. Read it before writing HTML or CSS for the app, and when the user says a screen looks plain, basic, crowded or old.
---

# UI design

The owner changes the look often, so the look is written in one place: **the comment and the two token blocks at the top of `dist/look.css`**. Read them every time. Where this file, `AGENTS.md` or an old screenshot disagrees with them, `look.css` is right.

## Steps

1. **See before you design.** Use `ui-live-verify` to picture the screen and the one most like it, in `phone,dark,desktop`. Done when you have opened the pictures, not only read the output.
2. **Name the one job** of the screen: what should the learner do here, now? That gets the single `.primary` button and, if the screen has one, the single smoked card. Everything else is quieter than it.
3. **Borrow.** In `look.css`, find how the sibling screen does the same thing (rows, tiles, chips, heading with a note) and use those classes. A new class is for a thing the app does not have yet.
4. **Draw every state**, not only the full one: nothing yet, one item, very many, a name of 24 letters, locked, offline, just finished. `look.mjs --new` shows the first visit, and `--state <file.json>` any saved progress you write. Done when each has been looked at or cannot happen.
5. **Build**, by the rules below.
6. **Verify** with `ui-live-verify`, and compare with the pictures from step 1. Done when its checks are clean in `--looks all` and the job from step 2 is the first thing you notice in the picture.

## Rules the code does not tell you

- **Page rhythm.** A page's outer wrapper needs `gap:var(--gap)`, best by joining the list that sets it in `look.css`, and a place in `LAYOUT` in `dist/motion.js`. Left out of the second, the page arrives as one block.
- **Choices.** A row of options takes a class from `GROUPS` in `dist/glide.js` (`.seg`, `.pickGrid`, `.textTabs`), and its marker then slides by itself, as long as the chosen one has the class `on` or a checked input.
- **Colour comes from tokens.** A hex value inside a component breaks dark mode, high contrast and reduced transparency at once, because those only swap tokens. Subject colour comes from a class `s-<subject>` on the element or a parent, then `--sub`, `--subText`, `--subSoft`, `--subInk`.
- **Where CSS goes.** `look.css` is not in a layer and `style.css` is, so `look.css` wins without `!important` (only the few `!important` lines in `style.css` beat it). New looks go there, in the section of their screen. `style.css` is for the structure of boards.
- **Icons** come from `icon()` in `dist/ui.js`: 24 x 24, lines of 1.7, round ends. Topic pictures come from `dist/scenes.js` and are true diagrams of the topic.
- **Reading.** A paragraph is at most about 70 characters wide, and numbers that change have `font-variant-numeric:tabular-nums`.
- **Words** on the screen follow `app-writing`.
- **Line ends** differ from file to file and change with a new clone. Use the edit tool. A script must match `\r?\n` and write back what it found.

## From basic to good

When a screen looks plain, the cause is nearly always one of these, in this order:

1. Everything has the same weight. Make one thing larger, and the rest quieter, before adding anything.
2. Boxes do the work of space. Take the box away and set the gap.
3. It describes in place of showing. Show the learner's own number, next topic or a real question.
4. It is the same for everybody. Use what `state` already knows about this learner.
5. It stops dead. After the last item, say what comes next.
