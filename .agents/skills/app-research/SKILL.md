---
name: app-research
description: Research that decides something for DailyReasoning, such as rival apps, exam patterns and syllabus, what learners complain about in reviews, pricing, or how people learn. Also use it before building on an unchecked claim about an exam or a rival.
---

# App research

The result is a **decision** with its sources, written in `docs/research/`, that someone on another laptop can act on. For questions about a library or an API, use the `research` skill.

## Steps

1. **Write the decision first**, in one sentence: "We will do A or B, depending on C." If the request is open ("research the market"), choose the decision that would change the app most, and say that you chose it.
2. **Find out what the app does today.** Look in `docs/research/` for an earlier answer, then use `dailyreasoning-map` to find the code. Done when you can name the files that the decision would change.
3. **Collect from the owner of each fact** (table below). Done when every part of the decision has a source or is marked Unknown.
4. **Grade every finding**: *Confirmed* (the owner says so), *Likely* (two sources that do not copy each other), *Unknown*. Unknown stays in the report, because it is the next thing to find out.
5. **Write the report** in the shape below.
6. **Say it to the user in five lines**: the decision, the two strongest reasons, what is still unknown, the first change to make, and the file's path.

## Who owns the fact

| Question | Owner | Take care |
| --- | --- | --- |
| Exam pattern, marks, negative marking, syllabus, dates | The exam body's own notice: SSC, IBPS, SBI, RRB, UPSC, NTA, the IIM that runs CAT this year. For a placement test, the company's hiring page or the test maker | Coaching sites are only a way to find the notice. Write down the year of the notice: patterns change between cycles |
| What a rival does | Its Play Store page, its own site, its screens in use | A listing is a claim. Write "says", not "has", until you have seen it |
| What hurts learners | One to three star reviews of the last twelve months, and forum threads | Count how many say the same thing. One angry review is not a pattern. Leave names out |
| Price | The rival's purchase screen or Play Store "in-app purchases" line, in rupees | Note the date and whether it was an offer |
| Play Store rules | Google's own help pages | Read them on the day. They change |
| How people learn | The study, or a review of several | Size of the effect, and on whom, not only "it works" |

The app's own exam facts are in `dist/mock-patterns.js`, `dist/exam-mocks.js` and `dist/exam-plans.js`. When a notice disagrees with them, that is a bug: put it at the top of the report.

## Report

`docs/research/YYYY-MM-DD-<topic>.md`:

```markdown
# <The question>
Decision: <what to do, in one sentence>
Checked on: <date>. Look again: <date, or what would change it>

## What we found
- <finding> (Confirmed | Likely) [source](url), <date of the source>

## Still unknown
- <what, and how to find out>

## What to change in the app
1. <change>, in <files>. Small | Medium | Large. Done when <check>
```

## Limits

- Take facts, patterns and ideas. Write every question, explanation and sentence new: text from books, rival apps and past papers belongs to someone, and `.scratch/` holds such material for reference only.
- Search words never contain the user's name, email, or plans that are not public.
