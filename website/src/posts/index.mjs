// Every file in this folder is one post. The drawing and the one reason to open the app are kept here, next to each other.
import fs from 'node:fs';
import { words, plain } from '../templates.mjs';

const LABEL = { Exams: 'Exams', Placements: 'Campus tests', Reasoning: 'Solving', Shortcuts: 'Solving', 'Exam Strategy': 'Solving', Focus: 'Study habits', 'Study Science': 'Study habits', 'Time Management': 'Study habits', Revision: 'Study habits', 'App Guide': 'About the app', Parents: 'Parents' };
const HINDI = { Exams: 'परीक्षा', Solving: 'हल करने का तरीका' };

// slug: [drawing, heading, sentence]
const TRY = {
  'how-to-focus-more-on-exams': ['clock', 'Start with ten questions', 'Put the phone on flight mode first: the app works without a signal, so nothing else can reach you.'],
  'how-to-save-time-in-competitive-exams': ['clock', 'Practise skipping under a real clock', 'Mock papers run with the section clocks of your exam, and the result shows the time you spent on each section.'],
  'how-to-score-high-in-aptitude-exams': ['bars', 'See your marks by section', 'Take one full mock. The result splits right, wrong and left questions by section, so you know where the marks went.'],
  'best-websites-for-campus-placements': ['computer', 'Aptitude practice with no sign-up', 'Use the app for the aptitude part of your plan, and a coding site for the rest.'],
  'best-topics-to-cover-before-exams': ['signpost', 'Lessons in the order that helps', 'Choose your exam in the app. Its lessons start with the topics that other topics need.'],
  'how-to-stop-making-silly-mistakes-in-exams': ['again', 'Let your mistakes come back', 'A question you missed stays in Review. Once you get it right, it returns after 3, 10 and 30 days, so you find out if the slip is really gone.'],
  '30-day-placement-aptitude-study-plan': ['steps', 'Follow the 30 days in the app', 'Set your test date, and the app spreads the lessons over the days you have.'],
  'ssc-cgl-vs-ibps-po-vs-cat-aptitude-guide': ['scales', 'Try one paper of each', 'SSC CGL, IBPS PO and CAT mocks are all in the app. One evening with each will tell you more than any table.'],
  'mental-math-shortcuts-for-competitive-exams': ['algebra', 'Use the shortcuts on new numbers', 'The app makes fresh percentage, ratio and simplification questions each time, so you practise the method and not the answer.'],
  'how-to-solve-logical-reasoning-puzzles-faster': ['table', 'Draw it on the rough sheet', 'Seating and ranking questions in the app open with a rough sheet beside them. Try the short forms there.'],
  'mock-test-analysis-error-log-method': ['bars', 'Half the error log fills itself', 'After a mock, the app keeps the questions you missed in a review list. You only add the reason.'],
  'beat-exam-anxiety-and-stay-calm': ['mountain', 'Make the real clock feel ordinary', 'Sit one timed mock a week at the same hour as your exam. Familiar things are less frightening.'],
  'use-ai-chatgpt-gemini-for-exam-prep': ['computer', 'Check yourself without a chatbot', 'Close the chat and answer ten questions on the same topic in the app. That shows if you really learnt it.'],
  'best-free-youtube-channels-ssc-ibps-cat': ['book', 'After the video, ten questions', 'Watch the chapter, then open the same topic in the app before you forget it.'],
  'ats-fresher-resume-mistakes-placements': ['letters', 'The resume gets you to the test', 'The test comes next. Try the full mock of the company you are applying to.'],
  'infosys-wipro-accenture-capgemini-exam-patterns': ['computer', 'Take the paper of your company', 'The multiple-choice part of each of these tests is in the app at full length, with its own section clocks.'],
  'active-recall-spaced-repetition-feynman-guide': ['again', 'The 3, 10 and 30 day review is built in', 'A missed question waits in Review, and after each right answer it comes back later. You do not have to keep the boxes yourself.'],
  'stop-doomscrolling-while-studying': ['cards', 'Put something short in its place', 'A daily puzzle takes a few minutes and then it ends. There is no feed to fall into.'],
  'hr-interview-questions-freshers-star-method': ['letters', 'First, clear the written round', 'Most drives start with aptitude. Practise that part offline while you prepare your stories.'],
  'prepare-competitive-exams-with-college-or-job': ['train', 'Use the bus and the lunch break', 'The app works without a signal, so ten free minutes anywhere are enough for ten questions.'],
  'india-competitive-exam-competition-ratio-data': ['bars', 'Work on the part you control', 'Choose your exam and take its full mock. Your own score tells you more than the number of applicants.'],
  'how-normalization-works-ssc-rrb-ibps': ['scales', 'Practise with the real marking', 'SSC and railway mocks in the app use the marks and the penalty of the real paper.'],
  'self-study-vs-coaching-competitive-exams-data': ['signpost', 'Try a week on your own first', 'Open the plan for your exam and follow it for seven days. Then decide if you need a class.'],
  'drop-year-gap-year-jee-neet-cuet-guide': ['signpost', 'Keep a second option warm', 'Aptitude questions for CUET, BITSAT and CLAT take twenty minutes a day beside your main subjects.'],
  'topper-daily-timetable-sleep-schedule-exams': ['clock', 'Give practice a fixed hour', 'The app plans three small jobs for each day. Put them in the same slot every day.'],
  'ssc-chsl-rrb-group-d-ibps-sbi-clerk-guide': ['bars', 'Feel the difference in one evening', 'CHSL, Group D and IBPS Clerk mocks are in the app at full length, each with its own rules.'],
  'why-dailyreasoning-is-better-than-other-aptitude-apps': ['cards', 'See if this kind suits you', 'Answer ten questions. You will know in five minutes, and there is no account to delete later.'],
  'dailyreasoning-free-vs-exam-pack-worth-it': ['coins', 'Everything is open now', 'Every lesson, level and mock paper can be used in this release.'],
  'inside-dailyreasoning-complete-app-tour': ['tiles', 'Open it beside this page', 'It runs in the browser, so you can follow the tour as you read.'],
  'why-choose-one-time-payment-offline-exam-app': ['coins', 'Try before you pay anyone', 'This app asks for no card and no phone number. Use it while you compare the others.'],
  'tcs-nqt-pattern-80-questions-100-minutes': ['computer', 'Sit the 80 questions once', 'The TCS NQT mock in the app has the four sections with 25 minutes each, and a finished section stays closed, as in the test.'],
  'accenture-cognizant-capgemini-tests-changed': ['computer', 'Try the new papers, and the old ones', 'Accenture, Cognizant and Capgemini each have two papers in the app: the newer pattern and the longer one.'],
  'infosys-systems-engineer-vs-specialist-programmer': ['blocks', 'Practise the Systems Engineer paper', 'All five sections are in the app with their own clocks, pseudocode and puzzles included.'],
  'ssc-cgl-general-awareness-what-stays-the-same': ['mountain', 'Ask yourself 20 questions on one subject', 'The app has separate tests for history, polity, geography, economy and science. Missed facts come back on their own.'],
  'rrb-group-d-science-chapters-that-matter': ['tiles', 'Test the three sciences together', 'The General Science test has 25 questions in 15 minutes, from physics, chemistry and biology.'],
  'syllogism-questions-method-with-examples': ['table', 'Ten new syllogisms, each with the reason', 'The app makes new ones each time. After you answer, it says which conclusion holds in every drawing and which can be false.'],
  'blood-relation-questions-family-tree-method': ['signpost', 'Draw the next family on the rough sheet', 'Practise family relations in the app. The rough sheet opens on the same screen, so you can draw the tree with your finger.'],
  'coding-decoding-questions-find-the-rule': ['letters', 'Run the five checks on new words', 'The app codes different words each time, so you have to find the rule and cannot remember the answer.'],
  'time-and-work-unit-method-solved': ['coins', 'Same method, new numbers', 'Open the lesson Time, Work & Pipes, then practise it with numbers you have not seen.'],
  'percentage-questions-what-is-the-base': ['pie', 'Name the base ten times', 'Practise percentages in the app. Say what the 100% is before you calculate, then compare with the method under the answer.'],
  'pseudocode-questions-campus-tests-solved': ['computer', 'Trace a new program every time', 'The Infosys, Accenture and Capgemini papers in the app all have pseudocode, and each answer explains the steps.'],
  'samay-aur-karya-bina-fraction': ['coins', 'यही तरीका नए प्रश्नों पर आज़माएँ', 'ऐप में समय और कार्य का पाठ खोलें। हर बार नई संख्याएँ आती हैं, और हर प्रश्न का हल साथ में मिलता है।'],
  'ssc-cgl-30-day-plan-with-dailyreasoning': ['steps', 'Day 1 is waiting', 'Choose Government, then SSC CGL / CHSL, and set your exam date. The first lesson is percentages.'],
  'studying-with-little-mobile-data': ['train', 'Load it once on Wi-Fi', 'Open the app where the internet is free. After that it needs no data for practice.'],
  'choose-learning-app-child-under-13': ['shapes', 'Look at it before your child does', 'Open it on your own phone, choose a class, and answer a few questions. No account is needed to check it.'],
  'ssc-cgl-taiyari-hindi-medium': ['book', 'आज का पहला पाठ शुरू करें', 'सेटिंग्स में भाषा हिंदी चुनें। पाठ, गणित, रीज़निंग और सामान्य ज्ञान के प्रश्न हिंदी में खुलेंगे।'],
  'rrb-group-d-samanya-vigyan-adhyay': ['tiles', 'विज्ञान के 25 प्रश्न, 15 मिनट', 'अध्याय पढ़ने के बाद ऐप में सामान्य विज्ञान का टेस्ट दें। ग़लत प्रश्न 3, 10 और 30 दिन बाद फिर आएँगे।'],
  'reasoning-speed-kaise-badhaye': ['table', 'यही तरीका दस नए प्रश्नों पर आज़माएँ', 'ऐप में शृंखला, कोडिंग और बैठक व्यवस्था के प्रश्न हर बार नए बनते हैं, और हर प्रश्न का हल साथ में मिलता है।']
};
// The same subject in two languages.
const PAIRS = { 'samay-aur-karya-bina-fraction': 'time-and-work-unit-method-solved', 'ssc-cgl-taiyari-hindi-medium': 'ssc-cgl-30-day-plan-with-dailyreasoning', 'rrb-group-d-samanya-vigyan-adhyay': 'rrb-group-d-science-chapters-that-matter' };

const files = fs.readdirSync(new URL('.', import.meta.url)).filter((f) => f.endsWith('.mjs') && f !== 'index.mjs');
const loaded = (await Promise.all(files.map((f) => import(new URL(f, import.meta.url).href)))).map((m) => m.default);
// A post without a line in TRY is left out, and the build names it, so a half-finished post never stops the site.
export const LEFT_OUT = loaded.filter((p) => !TRY[p.slug]).map((p) => p.slug);
export const POSTS = loaded.filter((p) => TRY[p.slug]).map((p) => {
  const [art, tryTitle, tryText] = TRY[p.slug], lang = p.lang || 'en', group = LABEL[p.category];
  if (!group) throw new Error(`${p.slug}: unknown category ${p.category}`);
  const count = words(p.quickAnswer) + p.sections.reduce((n, s) => n + words(s.heading) + words(s.html), 0) + (p.faqs || []).reduce((n, f) => n + words(f.q) + words(f.a), 0);
  return { ...p, lang, group, label: lang === 'hi' ? HINDI[group] || group : group, art, tryTitle, tryText, words: count, minutes: Math.max(2, Math.round(count / 200)), twin: PAIRS[p.slug] || Object.keys(PAIRS).find((k) => PAIRS[k] === p.slug), search: plain(`${p.title} ${p.description} ${p.keywords || ''} ${group}`) };
}).sort((a, b) => b.published.localeCompare(a.published) || (b.order || 0) - (a.order || 0) || a.slug.localeCompare(b.slug));
