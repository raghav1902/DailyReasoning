---
name: app-writing
description: Write or improve the words in DailyReasoning, such as buttons, headings, empty screens, errors, settings, explanations of an answer, offers, and their Hindi. Use it for every new sentence a learner will read.
---

# App writing

The reader is a learner in India, from a school child to an adult preparing for a government exam, often reading English as a second language, on a small screen, in the middle of something else. Write so that it is understood the first time.

## Voice

A good tutor who respects your time: plain, exact, on your side.

- **Short words, short sentences.** One idea in each. If a word would stop a Class 8 reader, find another.
- **Say what is true of this learner**, with the number: `3 of 5 done today`.
- **Say what happens next.** A button names its result: `Start 5 questions`, `Add your exam date`. Not `Submit`, `OK`, `Continue`.
- **Praise the work, not the person**, and only when there was work.
- Capital on the first word only. No exclamation marks, emoji, dashes between clauses, or words such as "unlock your potential", "seamless", "supercharge", "journey".
- One name for one thing, everywhere. The tabs are named in `nav()` in `dist/app.js`. Search the app for a word before you bring in a new one.

| In place of | Write |
| --- | --- |
| Oops! Something went wrong. | The levels could not load. Try again. |
| No data available | Nothing to review yet. Questions you miss come back here. |
| Are you sure? | Delete this profile? Its progress goes with it. |
| Great job!!! You're a star! | 5 of 5. Percentages are ready for the next level. |
| Invalid input | Enter an age from 5 to 99. |

## By kind

- **Error**: what did not work, then what to do. Never a code, and never the learner's fault.
- **Empty screen**: what will be here, and the button that starts it.
- **Something that cannot be undone**: name what is lost. The button says the act (`Delete profile`), not `Yes`.
- **Explanation of an answer**: the step that decides it, first. Then why the tempting wrong option is wrong. Rules for questions and lessons are in `content-authoring`.
- **Paid**: what you get, the price, and what stays free. No countdowns. `dist/plan.js` says what is free: a promise on screen must match it.
- **Reminders**: see `notification-style`.
- **Label for a screen reader**: the action and the item, `Save question 4`, not `Save`.

## Hindi

`dist/i18n.js` looks up each English sentence in a word list when Hindi is chosen. Its opening comment says how. So:

- A changed English sentence loses its Hindi until the list is changed too. Do both in one go.
- Keep a sentence whole in the code. One that is joined from pieces can only be translated as a pattern.
- A text of several sentences is looked up sentence by sentence, so each sentence needs its own line, once. `{0}` takes anything that has Hindi; `{#}` takes only a number, and then the Hindi calls every part by its place: `{0}`, `{1}`.
- An English word inside a Hindi sentence, such as the clue of a word puzzle, goes in “curly quotes”. Without them the whole sentence stays English.
- After changing the words of a puzzle, also run `npm run generate`: the finished levels keep a copy of them.
- Write the Hindi that people speak, with the English words that students use (test, level, practice). Not textbook Hindi.
- Look at it: `look.mjs --lang hi`. Hindi is taller and often longer, so buttons and tabs break first.

## Check

Look at each new line in the app at `small`, because words that fit at 375px can break at 320px. Done when no line is cut off, and nothing on the screen says the same thing twice.
