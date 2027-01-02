---
name: app-testing
description: Test DailyReasoning, decide what to run after a change, find out why a test fails, write a new test, or check it on a real phone. Use it at the end of every change to the app, and when the user asks "is it working?".
---

# App testing

**Green** means you ran it after your last edit and saw it pass. Anything else is a guess, and is reported as one.

## Steps

1. **Before the first edit, take the baseline**: `node .agents/skills/app-testing/scripts/run-tests.mjs`. It runs every suite at once in about 20 seconds and names every failing file, where `npm test` stops at the first. Inside a file, only the first failure shows and nothing after it runs. So write down the file **and the line**.
2. **Say what could break.** The change, whatever reads the same data, and saved progress from an older version.
3. **Make the test before or with the change**, and see it fail without the change. A test that has never failed proves nothing.
4. **While working**, run only the suites for what you touched: `run-tests.mjs <part of a name>`. Which ones: "Targeted Checks" in `dailyreasoning-map`.
5. **Look at it** with `ui-live-verify` if anything on a screen changed.
6. **At the end**, run everything again with `--browser`. Done when every new rule has a test, no file fails that passed in step 1, and a file that failed then stops at the same line or later. If your change is covered after that line, run that part on its own.
7. **Report** what passed, what fails and why, and what was not tested. Name the failures that were there before.

## Whose failure is it?

Say "this was failing before" only after seeing it. If there is no baseline, copy `dist/`, `android/app/src/main/res/`, `server/`, the `.mjs` files, `package.json`, `capacitor.config.json` and `validation-report.json` to a temporary folder, take your edits out of the copy, and run `run-tests.mjs --in <copy>`.

Two agents often work here at once. If a suite changes its mind and you changed nothing, look at which files are newest. Someone else may be half way through an edit: do not repair it, tell the user.

## Where tests go

- Rules and numbers: a `*-test.mjs` in the top folder that imports the module from `dist/`. Plain `node:assert`, no framework. Add a new file to `test` in `package.json`, or it is forgotten.
- Flows through screens: `browser-test.mjs`, as a new entry in `jobs`. Run one with `node browser-test.mjs "<part of its name>"`.
- Prefer a rule over an example: "no two messages in a plan are the same, for 14 start days" finds more than one sample does.

## What the suites cannot see

- **Being offline for real.** `offline-test.mjs` finds scripts, styles and fonts that are missing from the list in `dist/sw.js`, and files listed twice. It does not see pictures, nor the Hindi files. The browser check `no network` still reaches the server behind the page, so it passes with files missing. For certainty: open the app in Chrome, stop the server, and open it again.
- **The tool that looks.** `look.mjs` reads `day`, `learner` and `audit` from `browser-test.mjs`. After a change to those, run it once with `--looks all`.
- **Old saves.** Run `node .agents/skills/app-testing/scripts/saves.mjs`: it opens the app with damaged and very large saves. Then open it with progress saved before the change. `repairProgress` and `dist/profiles.js` must fill what is missing.
- **Dates.** Midnight, month end, 29 February, and a phone whose clock moved back.
- **Objects from `vm` contexts** (as in `offline-test.mjs`) fail `deepEqual` even when they look the same. Compare them as text.

## On a real phone

Only a phone shows these. Build the test app with `release-android-pwa`, then go through the ones that the change could touch:

- [ ] Opens with no network, after being closed fully
- [ ] The Back button, on a page, in a question, and with a message open
- [ ] A reminder arrives with the app closed, has the right icon, and opens the right thing
- [ ] The widget shows today's streak
- [ ] Sound, vibration, and silent mode
- [ ] Nothing under the camera hole or the gesture bar
- [ ] The phone's largest text size
- [ ] Update over the older version: progress is still there

Tell the user which were not done. "Tested" without this list means tested in Chrome.
