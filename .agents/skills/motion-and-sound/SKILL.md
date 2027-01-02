---
name: motion-and-sound
description: Add or change movement, celebrations, badges, sound or vibration in DailyReasoning, and make a tap, a right answer or a finished lesson feel better.
---

# Motion and sound

Each module's opening comment holds its rules. Read the one you change:

| For | File |
| --- | --- |
| How a page arrives, numbers that count up, rings that fill | `dist/motion.js` |
| The marker that slides between options | `dist/glide.js` |
| The scene after something is finished | `dist/moments.js` |
| Medals and their steps | `dist/badges.js` |
| Every sound, made on the device | `dist/sound.js` |
| Small movements of one element | `dist/look.css`, beside that element |

## Choose the size of the response

Match it to what the learner did. A response that is too big wears out in a week.

| They | They get |
| --- | --- |
| tapped or chose | that element answers at once and is still in under half a second, with `tap` or `select` |
| answered | the answer changes at once, its sound, nothing covers the explanation |
| finished a set, level or lesson | one scene, with their own numbers in it |
| did something rare (a badge, a long streak, all of a subject) | the medal, then back to work |

When several are due together, they go through `add()` of `createMoments` and are shown in turn. While a question is open, `hold()` keeps them back.

## Rules

- Movement says something: where this came from, what changed, what was earned. If you cannot say what, leave it out.
- Only `transform` and `opacity` move. Height, blur, shadow and colour floods drop frames on a cheap phone. The short blur on a rolling number in `glide.js` is the one exception.
- A tap is never blocked. The next button works while the scene is still moving.
- With reduced motion, show the last frame. Both the setting (`state.settings.reduced`) and the device's own wish count.
- A new sound uses a voice and the scale that `sound.js` already has. The app has no audio files, and stays that way: it works offline and starts at once.
- Sound and movement start together. `moments.js` and `sound.play('level')` share a beat of 0.12 s. Change both or neither.
- A badge is saved by its name. Renaming one takes it away from everyone who has it.

## Check

1. Pictures of the movement: `node .agents/skills/ui-live-verify/scripts/look.mjs --motion --looks phone --open <taps>` takes five, right after the last tap. A scene from `moments.js` starts about a second later: add `--wait 1000`. Then the same without `--motion`, for the still version.
2. `--slow` with `--motion` and the same taps: no freeze after the taps that was not there before.
3. You cannot hear it. Say which sounds changed and ask the user to listen, with sound effects on.
