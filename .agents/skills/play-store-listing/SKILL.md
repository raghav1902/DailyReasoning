---
name: play-store-listing
description: Write or improve DailyReasoning's Play Store page, such as its title, short and full description, screenshots, feature graphic, icon, release notes and keywords, and reply to reviews.
---

# Play Store listing

Most people decide from the icon, the title, the first two screenshots and the short description. Work on them in that order.

Technical release steps are in `release-android-pwa`. The Data safety form, ads and age groups are in `PLAY_STORE_CHECKLIST.md` and `monetization-and-privacy`.

## Steps

1. **Count what is true today.** Take numbers of questions, exams and levels from the code or `validation-report.json`, not from an older text. Done when each number on the page has a source.
2. **Choose one promise for one reader.** The app serves school, placements and government exams. A page for everybody is chosen by nobody: lead with the reader who pays or stays, and give the others one line each.
3. **Look at the first ten results** for the three searches that this reader would type. `app-research` says how. Done when you can say what all ten claim, because that claim will not make this app stand out.
4. **Write**, within the limits below.
5. **Take new pictures** after any change of the look: `node store-assets/make-screenshots.mjs`. Open all of them. It takes the bare screens: a line of words above each one (6 at most) is extra work, so offer it.
6. Save the text in `store-assets/listing.md`, with the date, and put a pointer to it in section 6 of `PLAY_STORE_CHECKLIST.md` in place of the short description there. Give the user the parts ready to paste. The user publishes.

## Limits

| Part | Limit | Use |
| --- | --- | --- |
| Title | 30 characters | The name, then the strongest search word |
| Short description | 80 characters | The promise. It is read more than anything else |
| Full description | 4,000 characters | First two lines count most. Then short parts with plain headings |
| Screenshots | 2 to 8 for a phone | One idea in each. The first two carry the promise |
| Feature graphic | 1024 x 500 | Nothing important near the edges |
| Release notes | 500 characters | What the learner can do now, not what was repaired in the code |

Google does not allow these in the title, icon or developer name: emoji, repeated symbols, words all in capitals, rankings or awards ("#1", "best", "app of the year"), and prices or offers. Everywhere else, every claim must be true of the app as it is. An exam or company may be named as what the practice is for ("practice for SSC CGL"), never as if it stood behind the app. Read [Google's metadata policy](https://support.google.com/googleplay/android-developer/answer/9898842) again on the day, and count characters with a tool.

## Words

`app-writing` applies. Keywords appear where a person would say them, two or three times in the full text. A bare list of keywords breaks that policy and does not help.

## Reviews

Answer the problem in the first sentence, say what was changed or what to try, and stop. No copied text, no request for more stars, nothing personal. Pass every repeated complaint on as work, in the form `docs/agents/issue-tracker.md` describes.
