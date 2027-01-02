---
name: notification-style
description: Change or add DailyReasoning's phone reminders (daily message, streak alert, exam countdown, Sunday summary of the week), in words, timing, topics, icons, channels or the Reminders page in Settings. Also when a notification does not arrive, arrives twice or at the wrong time, or looks wrong.
---

# Notification style

A reminder is a promise kept on someone's lock screen. The promise is written at the top of `dist/notifications.js`. Read it first: a change that breaks a line of it needs the owner's yes, and then the line changes too.

## How one is made

`reminderFacts()` in `dist/app.js` gathers what is true about the learner. `buildNotificationPlan()` in `dist/notifications.js` turns it into a week of messages. `syncNotifications()` hands them to the phone after every session, in place of the old ones, and saves which words they used. A tap goes to `openFromReminder()`. The page in Settings is `remindersPage()` in `dist/settings-ui.js`.

## Words

- **About their own work**: the next lesson, a real question, a mistake that is due, a formula or trap from a lesson they have read, the exam date. If it could be sent to anyone, it is not good enough.
- **Title** under about 40 characters, **body** under about 90. The useful word comes first: a closed message shows one line of each, and the rest opens with a pull. Lesson names run to 38 characters, so a title that holds a name goes through `withName()`.
- **True when it arrives.** The plan is made today and read days later. Count days and dates from the day of arrival: `lessonBody()` does this with `later`.
- **No repeats.** See below.
- **Calm.** No guilt, no "last chance", no emoji, no exclamation mark. A streak is stated, not mourned.
- Each message opens the thing it talks about.

Good: `18 days to your exam and 14 lessons open. This is the next one.`
Weak: `Don't forget to practise today! Your streak misses you!`

## No repeats

Learners notice a line that comes back. So the app remembers on which day each wording was sent, and the one that was sent longest ago speaks next. Topics, and facts to remember, take turns the same way.

- Write versions as a list and take one with `pick('<kind>.title', [...])`. **The length of the list is how long a version stays away**, so write at least 7, and more than 10 for a title that can come every other day. Check each against the rest: two that say the same thing in the same shape count as one.
- Titles and bodies are picked apart, so every body has to make sense under every title. Give the two lists different lengths, or the same pairs keep meeting.
- A version that is not true today becomes `false` in its place: `[!covered && '...', '...']`. Dropping it from the list would shift the others, and they would take over its history.
- New versions go at the end of a list, for the same reason.
- Content that changes by itself beats another wording: a question, a formula, a number from their week.
- Only what has really arrived counts as used. `usedWords()` reads that from the saved plan, kept in `localStorage` as `mindfinity.reminders`.

## Add a kind of message

Done when each of these has it, in this order:

1. `MESSAGES` in `dist/notifications.js`. It returns nothing when there is nothing true to say.
2. If the learner can switch it off: `TOPICS`, the default in `dist/profiles.js`, and a row in `remindersPage()`.
3. If it has its own time: an id in `NOTIFICATION_IDS`. An id missing there can never be taken back.
4. `MESSAGE_ICONS` in `dist/settings-ui.js`, and `android/app/src/main/res/drawable/ic_note_<kind>.xml` with the same shape. Android keeps only the outline and paints it white, so colour in the file is lost.
5. A target in `openFromReminder()`.
6. The list of kinds in `notifications-test.mjs`.
7. Its Hindi in `dist/hi/`, as a pattern for each version, since the numbers and names in it change. `notifications-test.mjs` names every line that is still English. Then read the plan again with `--lang hi`: Hindi can be there and still read badly.

## Traps

- Text that Android can open up has to be in `largeBody`. Without it the message is cut after one line for good. The plan fills it in for every message.
- A streak does not end at midnight while the learner holds a shield. `streakMessage()` gets `covered` for that.
- The release build removes drawables it cannot see being used, and JavaScript is invisible to it. `android/app/src/main/res/raw/keep.xml` keeps `ic_note*`. A debug build does not show this fault.
- A missing icon does not fail. The plain `ic_note` from `capacitor.config.json` is shown in its place, so the fault is easy to miss.
- Android fixes a channel's sound and importance when it is first made (the app can only lower the importance later). To change them, make a channel with a new id.
- `isExactNotification: false` stands on the message itself, beside `id`. Inside `schedule` it does nothing, and Android then opens its alarm settings every time the plan is saved. The app gives up exact alarms on purpose, so a message can be late. `schedule.allowWhileIdle` keeps that short: without it, a sleeping phone shows the message only when it next wakes.

## Check

1. `node notifications-test.mjs`. Add the new rule to it, and see it fail once without your change.
2. Read the whole plan as the learner gets it, for someone with an exam and for someone without:
   `node .agents/skills/ui-live-verify/scripts/look.mjs --open openAccountMenu,setSub:notifications,notifTest --set notifDaily=true,notifStreakSaver=true,notifExam=true --player examDate=<a date three weeks ahead> --phone`
   Without an exam: the same, without `--player`.
3. Only a real phone shows the icon, the sound, and what happens when it is asleep. Say so if that was not done.
