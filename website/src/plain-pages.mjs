// Why this app, the college rankings, how to choose coaching, terms, disclaimer and what changed.
import { SITE } from './site-config.mjs';
import { APP } from './facts.mjs';
import { esc, renderFaqs, faqSchema, appLinks } from './templates.mjs';
import { page, links, table, article, inShort } from './page.mjs';

/* ---------- Why this app ---------- */
function why() {
  const faqs = [
    { q: 'Is DailyReasoning enough to clear an exam?', a: 'Not alone. It covers maths, reasoning, English and general awareness that does not change. You still need the news for current affairs, old papers from the official website and, for campus drives, a coding site.' },
    { q: 'How is it different from a puzzle app?', a: 'The puzzles are one part. It also has lessons, questions for each exam and class, formula sheets, and full mock papers that take off marks for a wrong answer.' },
    { q: 'How is it different from a test series?', a: 'A test series shows your rank among everyone who took the same paper. This app does not. It is for the weeks before that: learn a topic, solve it, and see your mistakes again until you can do them.' },
    { q: 'Will I lose my progress if I change my phone?', a: 'Yes, unless you copy it. Progress is saved only on the device. Copy the backup from Settings on the old phone and restore it on the new one.' }
  ];
  const facts = [
    ['A wrong answer comes back', 'It waits in Review at once. After each time you get it right, it returns after 3, 10 and 30 days.'],
    ['You see the working, not only the letter', 'After each answer the app shows how the question is solved, step by step, with the numbers of that question.'],
    ['The rough sheet opens over the question', 'Draw a family tree or a seating circle with your finger, next to the question, as you would on paper in the exam hall.'],
    ['The clock is the one from your exam', '{{paperMocks}} full papers with the same sections, minutes and marks. Where the exam locks a section after 15 or 20 minutes, the app does too.'],
    ['No signal is fine', 'Open it once with a connection. After that the lessons, questions, puzzles and papers work on a train, in a village, or when the data pack is over.'],
    ['Hindi, where it helps', 'The screens, the lessons and the maths, reasoning and awareness questions are in Hindi and English. Questions that test English, and the company papers, stay in English.'],
    ['Nothing to sign up for', 'No account, no phone number and no ads in this version. What you do is saved on your own device.']
  ];
  return page('why-dailyreasoning.html', {
    crumbs: [['Why this app']], nav: 'why', wide: true, title: 'Why DailyReasoning: what it does and what it does not', description: 'Seven reasons to practise with DailyReasoning, and an honest list of what it does not have: previous-year papers, current affairs, video classes and ranks.',
    h1: 'It remembers what you got wrong', lead: 'Solving a hundred questions is easy. Meeting the ten you could not do again, at the right time, is the part most of us skip. DailyReasoning does that part for you.',
    under: `<div class="btn-row" style="margin-top:24px">${appLinks({ prefix: './', medium: 'hero', campaign: 'why' })}</div>`, schemas: [faqSchema(faqs)],
    body: `<div class="split"><div class="stick"><figure class="phone"><img src="./assets/images/app-review.webp" alt="The Review screen in the app, with the questions that are due today" width="780" height="1600" decoding="async"></figure></div><div><ul class="plain-facts">${facts.map(([h, t]) => `<li><strong>${h}</strong><span>${t}</span></li>`).join('')}</ul></div></div>
<h2>What is in it, and what is not</h2><p>No single app is enough for an exam. This table shows where ours stops, so that you can plan the rest.</p>
${table(['What you need', 'In the app', 'Not in the app', 'Use this with it'], [
    ['Lessons', '{{lessons}} in all: {{aptitudeLessons}} on aptitude, {{classLessons}} for Classes 1 to 12, and short sets for exam preparation', 'Video lessons and live classes', 'A teacher, a book or a free video course'],
    ['Questions', '{{examLevels}} for each exam track and {{classLevels}} for each class, one at a time and from easy to hard', 'Previous-year papers', 'Old papers from the official website'],
    ['Full papers', '{{paperMocks}}, with the clock and the penalty of the exam', 'An all-India rank or percentile', 'One online test series in the last two months'],
    ['General awareness', '{{gaQuestions}} questions on history, the Constitution, geography, economy and science', 'Current affairs', 'A newspaper or a monthly summary'],
    ['Campus tests', 'The questions with options, in the pattern of six companies', 'Coding, essay, speaking and game rounds', 'A coding site, and a friend to speak with'],
    ['Puzzles', '{{puzzles}} of {{puzzleTypes}} types, and a new one every day', 'An IQ score', 'Nothing else'],
    ['Your progress', 'Saved on your device, with a backup that you can copy', 'An account that moves it for you', 'A note or an email to keep the backup in']
  ])}
<h2>Find your page</h2>${links([['School students', './for-students.html'], ['Campus placements', './for-placement-prep.html'], ['SSC, bank and railway', './for-bank-ssc-aspirants.html'], ['Adults and seniors', './for-seniors-brain-training.html']])}
<h2>Questions people ask</h2>${renderFaqs(faqs)}`
  });
}

/* ---------- College rankings ---------- */
const IIT_LIST = [['IIT Madras', '1', '88.72', 'Chennai, Tamil Nadu', 'IIT'], ['IIT Delhi', '2', '85.74', 'New Delhi', 'IIT'], ['IIT Bombay', '3', '83.65', 'Mumbai, Maharashtra', 'IIT'], ['IIT Kanpur', '4', '81.82', 'Kanpur, Uttar Pradesh', 'IIT'], ['IIT Kharagpur', '5', '78.69', 'Kharagpur, West Bengal', 'IIT'], ['IIT Roorkee', '6', '75.44', 'Roorkee, Uttarakhand', 'IIT'], ['IIT Hyderabad', '7', '72.31', 'Hyderabad, Telangana', 'IIT'], ['IIT Guwahati', '8', '72.24', 'Guwahati, Assam', 'IIT'], ['NIT Tiruchirappalli', '9', '68.14', 'Tiruchirappalli, Tamil Nadu', 'NIT'], ['IIT (BHU) Varanasi', '10', '67.24', 'Varanasi, Uttar Pradesh', 'IIT'], ['BITS Pilani', '11', '67.02', 'Pilani, Rajasthan', 'Private'], ['IIT Indore', '12', '66.65', 'Indore, Madhya Pradesh', 'IIT'], ['NIT Rourkela', '13', '66.62', 'Rourkela, Odisha', 'NIT'], ['SRM Institute of Science and Technology', '14', '65.83', 'Chennai, Tamil Nadu', 'Private'], ['IIT (ISM) Dhanbad', '15', '65.37', 'Dhanbad, Jharkhand', 'IIT']];
const PAPER_COPY = 'https://www.buddy4study.com/article/top-nirf-engineering-colleges-2025';
const source = (list, copy, more = '') => `<p class="checked">Source: India Rankings 2025, ${list}, by NIRF (<a href="https://www.nirfindia.org" target="_blank" rel="noopener nofollow">nirfindia.org</a>), released on 4 September 2025. It is the latest list: NIRF 2026 was not out on 2 January 2027. The NIRF website was closed for maintenance on that day, so we compared published copies of the list, such as <a href="${copy}" target="_blank" rel="noopener">this one</a>.${more}</p>`;
const ranking = (slug, { name, title, description, h1, lead, short, head, list, after, faqs }) => page(`rankings/${slug}.html`, {
  crumbs: [[name]], title, description, h1, lead, ogType: 'article', schemas: [article(h1, description), faqSchema(faqs)],
  body: `${short ? inShort(short) : ''}${table(head, list)}${after}<h2>Questions people ask</h2>${renderFaqs(faqs)}`
});
function rankings() {
  const iit = ranking('iits-ranking', {
    name: 'IIT ranking', title: 'IIT ranking: NIRF 2025 engineering list with scores', description: 'The first 15 engineering institutes in NIRF 2025 with their scores. IIT Madras is first. See where the other IITs stand and what the ranking leaves out.',
    h1: 'IIT ranking in India: NIRF 2025 engineering list', lead: 'The first 15 engineering institutes in NIRF 2025, the latest list from the Ministry of Education, and how to use it when you choose a college.',
    short: 'The first five are all IITs: <strong>Madras</strong> (88.72), <strong>Delhi</strong> (85.74), <strong>Bombay</strong> (83.65), <strong>Kanpur</strong> (81.82) and <strong>Kharagpur</strong> (78.69). Eleven of the first 15 are IITs. The other four are NIT Tiruchirappalli, BITS Pilani, NIT Rourkela and SRM Institute.',
    head: ['Institute', 'Rank', 'Score out of 100', 'Place', 'Type'],
    list: IIT_LIST,
    after: `${source('Engineering', PAPER_COPY, ' The Madras High Court <a href="https://www.deccanherald.com/education/nirf-2026-rankings-likely-to-be-delayed-further-as-madras-high-court-defers-release-in-four-categories-4250665" target="_blank" rel="noopener">put off the 2026 release</a> in four categories, and engineering is one of them.')}
<h2>What NIRF measures, and what it leaves out</h2><p>NIRF adds up five things: teaching and resources, research and professional practice, graduation results, outreach and inclusion, and perception. The score is for the whole institute. It does not tell you about one branch, the hostel or the city.</p>
<ul><li><strong>Research counts for a lot.</strong> An institute that publishes more can stand above another one with similar placements.</li><li><strong>Your branch matters.</strong> Read the placement report of your branch for the last two years. Look at the median, because one very high offer can pull up an average.</li><li><strong>The city matters a little.</strong> Internships during the term are easier when companies are near the campus.</li></ul>
<h2>How to use the list in counselling</h2><p>Use the ranking to make a first list. Then use branch, fees and distance to put it in order. A difference of one or two places means very little. If you are thinking of trying once more for an IIT seat, read <a href="../blog/drop-year-gap-year-jee-neet-cuet-guide.html">our guide to taking a drop year</a>. If you plan to enter an IIT through GATE, start with the 15 marks of <a href="../exams/gate-ga.html">General Aptitude</a>, which are in every paper.</p>
${links([['NIT ranking', './nits-ranking.html'], ['IIITs and BITS', './iiits-and-bits-comparison.html'], ['IIM ranking', './iims-ranking.html'], ['Central universities through CUET', './top-central-universities-cuet.html'], ['Other engineering colleges', './top-non-iit-engineering-colleges.html'], ['How to choose coaching', './coaching-institutes-ranking.html']])}`,
    faqs: [
      { q: 'Which IIT is first in the NIRF 2025 engineering list?', a: 'IIT Madras, with a score of 88.72 out of 100. IIT Delhi is second (85.74) and IIT Bombay is third (83.65).' },
      { q: 'Has the NIRF 2026 ranking come out?', a: 'No, not when we checked on 2 January 2027. The Madras High Court had put off the release in four categories, and engineering is one of them. NIRF 2025, released on 4 September 2025, is the latest list.' },
      { q: 'Should I take a better branch or a higher-ranked IIT?', a: 'The rank is for the whole institute and says nothing about a branch. Compare the placement report and the course list of your exact branch in both institutes. If you are sure about a subject, the branch usually matters more than two or three places in the list.' }
    ]
  });
  const nit = ranking('nits-ranking', {
    name: 'NIT ranking', title: 'NIT ranking: first 5 NITs in NIRF 2025 with scores', description: 'NIT Trichy is 9th in the NIRF 2025 engineering list, and Rourkela is 13th. See the scores of the first five NITs and how home state seats work.',
    h1: 'NIT ranking in India: NIRF 2025', lead: 'Where the first five National Institutes of Technology stand in the NIRF 2025 engineering list. Admission is through JEE Main and JoSAA counselling.',
    short: '<strong>Tiruchirappalli</strong> is 9th among all engineering institutes, <strong>Rourkela</strong> 13th, <strong>Surathkal</strong> 17th, <strong>Calicut</strong> 21st and <strong>Warangal</strong> 28th.',
    head: ['Institute', 'Rank among all', 'Among NITs', 'Score out of 100', 'State'],
    list: [['NIT Tiruchirappalli (Trichy)', '9', '1', '68.14', 'Tamil Nadu'], ['NIT Rourkela', '13', '2', '66.62', 'Odisha'], ['NITK Surathkal', '17', '3', '64.59', 'Karnataka'], ['NIT Calicut', '21', '4', '63.05', 'Kerala'], ['NIT Warangal', '28', '5', '61.05', 'Telangana']],
    after: `${source('Engineering', PAPER_COPY)}<h2>Home state or another state</h2><ul><li>About half the B.Tech seats in an NIT are for <strong>students of its own state</strong>, which means the state where you passed Class 12. So the closing rank for the same branch can be very different in the two lists. Read both.</li><li>Compare the <strong>median placement of your branch</strong>, and not the average of the whole institute.</li></ul>${links([['IIT ranking', './iits-ranking.html'], ['IIITs and BITS', './iiits-and-bits-comparison.html']])}`,
    faqs: [
      { q: 'Which NIT is first in NIRF 2025?', a: 'NIT Tiruchirappalli, also called NIT Trichy. It is 9th among all engineering institutes, with a score of 68.14.' },
      { q: 'How do the home state seats in an NIT work?', a: 'About half the seats are for students who passed Class 12 in the state of that NIT. The other half are for students from other states. Both are filled through JoSAA counselling.' },
      { q: 'Which exam do I need for an NIT?', a: 'JEE Main. JEE Advanced is for the IITs.' }
    ]
  });
  const iim = ranking('iims-ranking', {
    name: 'IIM ranking', title: 'IIM and MBA college ranking: NIRF 2025, first 15', description: 'The first 15 management institutes in NIRF 2025 with scores, and the entrance test each one uses: CAT, XAT or SNAP. IIM Ahmedabad is first.',
    h1: 'IIM and MBA college ranking: NIRF 2025', lead: 'The first 15 management institutes in the NIRF 2025 list, and the entrance test you need for each.',
    short: '<strong>IIM Ahmedabad</strong> (83.29) is first, <strong>IIM Bangalore</strong> (81.56) is second and <strong>IIM Kozhikode</strong> (79.85) is third. You need CAT for all 15 except XLRI, which uses XAT, and SIBM Pune, which uses SNAP.',
    head: ['Institute', 'Rank', 'Score out of 100', 'Entrance test', 'Type'],
    list: [['IIM Ahmedabad', '83.29', 'CAT', 'IIM'], ['IIM Bangalore', '81.56', 'CAT', 'IIM'], ['IIM Kozhikode', '79.85', 'CAT', 'IIM'], ['IIT Delhi (DMS)', '78.94', 'CAT', 'IIT'], ['IIM Lucknow', '77.97', 'CAT', 'IIM'], ['IIM Mumbai (earlier NITIE)', '77.58', 'CAT', 'IIM'], ['IIM Calcutta', '77.34', 'CAT', 'IIM'], ['IIM Indore', '75.68', 'CAT', 'IIM'], ['MDI Gurgaon', '71.96', 'CAT', 'Private'], ['XLRI Jamshedpur', '70.63', 'XAT', 'Private'], ['SIBM Pune', '67.90', 'SNAP', 'Private'], ['IIT Kharagpur (VGSoM)', '66.97', 'CAT', 'IIT'], ['IIT Madras (DoMS)', '66.50', 'CAT', 'IIT'], ['IIT Bombay (SJMSOM)', '65.82', 'CAT', 'IIT'], ['IIM Raipur', '65.03', 'CAT', 'IIM']].map(([n, s, t, k], i) => [n, String(i + 1), s, t, k]),
    after: `${source('Management', 'https://www.mbauniverse.com/nirf-management-ranking', ' The entrance test is for the main two-year MBA course. Check the admission page of each institute.')}${links([['CAT, XAT and SNAP compared', '../compare/cat-vs-xat-vs-snap.html'], ['CAT pattern', '../exams/cat.html'], ['Central universities through CUET', './top-central-universities-cuet.html']])}`,
    faqs: [
      { q: 'Which IIM is first in NIRF 2025?', a: 'IIM Ahmedabad, with a score of 83.29. IIM Bangalore is second (81.56) and IIM Kozhikode is third (79.85).' },
      { q: 'Which exam do I need for XLRI and SIBM Pune?', a: 'XAT for XLRI and SNAP for SIBM Pune. The IIMs and the IIT management schools use CAT for their main MBA course.' },
      { q: 'Why are there no fees on this page?', a: 'Fees change every year, and many lists on the internet are old. Open the admission page of the institute for the fee of your batch, and check if it includes the hostel and food.' }
    ]
  });
  const iiit = ranking('iiits-and-bits-comparison', {
    name: 'IIITs and BITS', title: 'IIIT or BITS Pilani: entrance tests, counselling, ranks', description: 'BITS Pilani uses BITSAT, and the IIITs use JEE Main. Compare the counselling route and NIRF 2025 rank of IIIT Hyderabad, Delhi, Bangalore and Allahabad.',
    h1: 'IIITs and BITS Pilani: entrance tests and ranks', lead: 'Five institutes that many students list along with the IITs and NITs. Each one has its own way in, so check the test and the counselling early.', short: '',
    head: ['Institute', 'Entrance test', 'Counselling', 'NIRF 2025 engineering rank', 'Good to know'],
    list: [['BITS Pilani (Pilani, Goa, Hyderabad)', 'BITSAT', 'Its own website', '11 (score 67.02)', 'One test for all three campuses'], ['IIIT Hyderabad', 'JEE Main, or its own test UGEE', 'Its own website', '38 (score 58.45)', 'UGEE leads to a course that joins a B.Tech with research'], ['IIIT Delhi', 'JEE Main', 'JAC Delhi', '63 (score 51.33)', 'JAC Delhi also covers DTU and NSUT'], ['IIIT Bangalore', 'JEE Main', 'Its own website', '69 (score 50.46)', 'Confirm the test and dates on its website'], ['IIIT Allahabad', 'JEE Main', 'JoSAA and CSAB', '101 to 150 (no score given)', 'A central government institute']],
    after: `${source('Engineering', PAPER_COPY, ' We do not list fees, because they change every year. Use the fee page of each institute.')}${links([['IIT ranking', './iits-ranking.html'], ['NIT ranking', './nits-ranking.html']])}`,
    faqs: [
      { q: 'Does BITS Pilani accept JEE Main scores?', a: 'No. For the B.E. course, BITS Pilani uses its own test, BITSAT, for the Pilani, Goa and Hyderabad campuses. The next cycle is for 2027, so read the rules at admissions.bits-pilani.ac.in.' },
      { q: 'Are all IIITs the same kind of institute?', a: 'No. IIIT Allahabad is a central government institute and fills its seats through JoSAA. IIIT Hyderabad, IIIT Delhi and IIIT Bangalore are run separately, with their own fees and counselling.' }
    ]
  });
  const other = ranking('top-non-iit-engineering-colleges', {
    name: 'Other engineering colleges', title: 'Engineering colleges outside IITs: NIRF 2025 ranks', description: 'Ranks and scores of well-known engineering colleges that are not IITs or NITs, from NIRF 2025: SRM, VIT, Jadavpur, Anna University, DTU, NSUT and COEP.',
    h1: 'Engineering colleges outside the IITs and NITs', lead: 'Nine well-known state and private colleges, with their place in the NIRF 2025 engineering list. This is a selection, and other colleges stand between them.', short: '',
    head: ['Institute', 'Rank', 'Score out of 100', 'Place', 'Type'],
    list: [['SRM Institute of Science and Technology', '14', '65.83', 'Chennai, Tamil Nadu', 'Private'], ['Vellore Institute of Technology (VIT)', '16', '65.25', 'Vellore, Tamil Nadu', 'Private'], ['Jadavpur University', '18', '64.54', 'Kolkata, West Bengal', 'State university'], ['Anna University', '20', '63.51', 'Chennai, Tamil Nadu', 'State university'], ['Delhi Technological University (DTU)', '30', '60.85', 'New Delhi', 'State university'], ['Manipal Institute of Technology (MIT)', '59', '52.55', 'Manipal, Karnataka', 'Private'], ['Netaji Subhas University of Technology (NSUT)', '70', '50.43', 'New Delhi', 'State university'], ['COEP Technological University', '90', '47.31', 'Pune, Maharashtra', 'State university'], ['R.V. College of Engineering (RVCE)', '101 to 150', 'Not given', 'Bengaluru, Karnataka', 'Private']],
    after: `${source('Engineering', PAPER_COPY, ' Before you choose, compare the fee, the number of seats in your branch and the median placement of that branch.')}${links([['IIT ranking', './iits-ranking.html'], ['NIT ranking', './nits-ranking.html'], ['IIITs and BITS', './iiits-and-bits-comparison.html']])}`,
    faqs: [
      { q: 'Which state university is highest in the NIRF 2025 engineering list?', a: 'Jadavpur University in Kolkata, at 18, with a score of 64.54. Anna University in Chennai is at 20 and Delhi Technological University is at 30.' },
      { q: 'What does a group such as 101 to 150 mean?', a: 'NIRF gives exact ranks to the first 100 engineering institutes. After that it gives a group, in alphabetical order, without scores. So you cannot say which college in the group is ahead.' }
    ]
  });
  const cuet = ranking('top-central-universities-cuet', {
    name: 'Universities that use CUET', title: 'Central universities that use CUET: NIRF 2025 ranks', description: 'NIRF 2025 university ranks of six central universities that use CUET: JNU, Jamia, Delhi University, BHU, AMU and Hyderabad, and how admission works.',
    h1: 'Central universities that use CUET', lead: 'Six central universities that take students through CUET, with their place in the NIRF 2025 university list.', short: '',
    head: ['University', 'Rank', 'City', 'Known for'],
    list: [['Jawaharlal Nehru University (JNU)', '2', 'New Delhi', 'Languages and social sciences, mostly at PG level'], ['Jamia Millia Islamia (JMI)', '4', 'New Delhi', 'Mass communication, law, engineering and humanities'], ['University of Delhi (DU)', '5', 'Delhi', 'Economics, commerce, political science and science, in many colleges'], ['Banaras Hindu University (BHU)', '6', 'Varanasi, Uttar Pradesh', 'Science, arts and commerce on a large campus'], ['Aligarh Muslim University (AMU)', '10', 'Aligarh, Uttar Pradesh', 'Many UG and PG courses. Check which ones use CUET'], ['University of Hyderabad (UoH)', '18', 'Hyderabad, Telangana', 'Five-year integrated courses in science and humanities']],
    after: `${source('Universities', 'https://university.careers360.com/articles/nirf-ranking-for-universities-2025', ' Not every course in these universities uses CUET, so check the course page before you apply.')}${links([['CUET UG general test', '../exams/cuet-gat.html'], ['CUET PG pattern', '../exams/cuet-pg.html'], ['IIM ranking', './iims-ranking.html']])}`,
    faqs: [
      { q: 'Is there one all-India rank in CUET?', a: 'No. NTA gives a score for each subject. Each university makes its own merit list for each course, on its own website.' },
      { q: 'What CUET score do I need for Delhi University?', a: 'It depends on the college, the course and your category, and it changes every year. Delhi University publishes the lowest score for each seat after every round, so read last year’s list on its admission website.' }
    ]
  });
  // No source supports a ranking of coaching institutes, so this page is a guide.
  const coaching = ranking('coaching-institutes-ranking', {
    name: 'How to choose coaching', title: 'How to choose a coaching institute: what to ask first', description: 'There is no official ranking of coaching institutes in India. Use these questions on teachers, batch, refund and total cost before you pay any fee.',
    h1: 'How to choose a coaching institute', lead: 'No official body ranks coaching institutes in India. This page gives you the questions to ask, so that you can compare the ones near you.',
    short: 'First decide what you need: teaching, help with doubts, or only a timetable and mock papers. Then sit in two normal classes with the teacher of your own batch, and ask for the refund rule in writing. Add rent, food and travel to the fee before you compare.',
    head: ['Your exam', 'Where a class can help', 'What you can do alone', 'What to ask', 'Free official material'],
    list: [
      ['JEE and NEET', 'Concept teaching over one or two years, and doubts', 'NCERT books, daily problems and old papers', 'Who teaches each subject? Does the timetable fit my school?', 'SATHEE, by IIT Kanpur, and old papers from NTA'],
      ['UPSC civil services', 'Checking your written answers', 'NCERT books, standard books and a daily newspaper', 'Who checks my answers, and how soon do I get them back?', 'Question papers of earlier years on upsc.gov.in'],
      ['CAT and other MBA tests', 'Discussing mock papers, and how to choose questions', 'Arithmetic, reading and one data set a day', 'Are the mock papers part of the fee?', 'The official mock on iimcat.ac.in before the test'],
      ['GATE', 'Subjects that were weak in your college', 'Standard textbooks and old papers', 'Does the course cover my whole syllabus?', 'NPTEL lectures, and old papers on the GATE website'],
      ['SSC, bank and railway', 'Faster methods and a fixed timetable', 'Arithmetic, reasoning sets and a weekly mock', 'Do the mocks follow the latest pattern, with a clock for each section?', 'Notices and syllabus on ssc.gov.in and ibps.in']
    ],
    after: `<p class="checked">We do not list fees or results, because we could not check them for every institute. DailyReasoning has no link with any coaching institute.</p>
<h2>Five checks before you pay</h2><ol><li><strong>Sit in two normal classes.</strong> Ask for the teacher who will teach your batch, and not a special demo class.</li><li><strong>Ask about doubts.</strong> How many students are in the batch, and who answers a question after class?</li><li><strong>Add up the full cost.</strong> Include rent, food, travel and books for the whole course, and compare that total with an online course at home.</li><li><strong>Get the refund rule in writing.</strong> The Ministry of Education’s <a href="https://www.businesstoday.in/india/story/education-ministry-issues-new-rules-for-coaching-centres-orders-no-enrolment-of-students-below-16-414059-2024-01-19" target="_blank" rel="noopener">guidelines of January 2024</a> ask for a refund of the unused fee within 10 days, teachers who are at least graduates, no more than 5 hours of class a day, and no promise of a rank. They also say that students under 16 should not be enrolled.</li><li><strong>Keep time to study alone.</strong> A class explains a topic, and you learn it when you solve questions by yourself. Photos of toppers tell you little, because the same student may have taken only a mock test there.</li></ol>
${links([['Self-study or coaching', '../blog/self-study-vs-coaching-competitive-exams-data.html'], ['Free YouTube channels', '../blog/best-free-youtube-channels-ssc-ibps-cat.html'], ['IIT ranking', './iits-ranking.html']])}`,
    faqs: [
      { q: 'Which is the best coaching institute in India?', a: 'No one can say for sure. The government does not rank coaching institutes, and we found no list with a clear and open method. Compare two or three near you, or online, with the questions on this page.' },
      { q: 'Can I join only a test series?', a: 'Yes. If you can study alone but need to know where you stand, a test series costs less than a full course and gives you timed practice.' },
      { q: 'What if I leave the course in the middle?', a: 'The 2024 guidelines of the Ministry of Education say that the fee for the remaining period should be returned within 10 days. States decide how to apply them, so read the refund rule on your receipt before you pay.' }
    ]
  });
  return [iit, nit, iim, iiit, other, cuet, coaching];
}

/* ---------- Terms, disclaimer, what changed ---------- */
function legal() {
  const text = (rel, name, title, description, h1, lead, parts) => page(rel, { crumbs: [[name]], title, description, h1, lead, body: `<div class="prose">${parts.map(([h, t]) => `<h2>${h}</h2>${t}`).join('')}</div>` });
  return [
    text('terms.html', 'Terms', `Terms of use of ${SITE.name}`, 'The terms for using the DailyReasoning app and website by MRAPPS: personal study, copying our content, and why no exam result can be promised.', 'Terms of use', `For the app and the website of ${SITE.name}, by ${esc(SITE.developer)}. Updated on ${SITE.updatedLabel}.`, [
      ['For your own study', '<p>You may use the app and this website for your own learning and exam preparation. You may print the formula sheets, tables and checklists for yourself.</p>'],
      ['Our content', `<p>The puzzles, questions, guides, formula sheets, calculators and code belong to ${esc(SITE.developer)}. Please do not copy and publish them elsewhere, or sell them. The fonts Geist, Inter and Noto Sans Math are used under the SIL Open Font License 1.1.</p>`],
      ['Payments and ads', `<p>This version of the app sells nothing and shows no ads. If that changes, these terms and the privacy policy will be updated first.</p>`],
      ['No promise of a result', '<p>The app and the website help you practise. Your result depends on your own preparation and on the body that holds the exam. We do not promise any score, rank, seat or job.</p>'],
      ['Changes', '<p>We may change these terms when the app or the website changes. The date at the top shows the last change. Please read the <a href="./privacy.html">privacy policy</a> and the <a href="./disclaimer.html">disclaimer</a> too.</p>']
    ]),
    text('disclaimer.html', 'Disclaimer', `Disclaimer of ${SITE.name}`, 'DailyReasoning is independent of every exam body and company. Exam rules can change, so check the official notice. What the skill scores do not mean.', 'Disclaimer', 'What you can rely on here, and what you should check for yourself.', [
      ['We are independent', `<p>${esc(SITE.name)} by ${esc(SITE.developer)} is an independent study app and website. It has no link with SSC, IBPS, SBI, the IIMs, the IITs, NTA, UPSC, the Railway Recruitment Boards, LIC, the Consortium of NLUs, TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini or any other body or company named on this site.</p>`],
      ['Exam patterns and dates', '<p>Exam bodies change the number of questions, the time, the marking and the eligibility rules. Company tests can change from one drive to the next, and what we write about them is a reported pattern. Before you apply or sit for an exam, read the official notice.</p>'],
      ['Rankings and other numbers', '<p>Rankings and counts on this site carry a year and a source. They can go out of date. Use them to plan, and check the latest figure at the source before you take a decision or pay a fee.</p>'],
      ['Skill scores in the app', '<p>The app shows a score in six areas, from your own rounds. It helps you choose what to practise next. It is not an IQ score, a psychological test or a medical test.</p>']
    ]),
    text('changelog.html', 'What changed', `What changed in ${SITE.name}`, 'What changed in the DailyReasoning app and website, with dates: corrected exam patterns, latest rankings, new papers and the changes before them.', 'What changed', 'Changes to the website and the app, newest first.', [
      [`Website, ${SITE.updatedLabel}`, '<ul><li>New design, with questions you can answer on the page and real screens of the app.</li><li>The exam guides were checked again, and each one names its source. Corrected: XAT (12 free blanks), SNAP (new pattern with four sections), RRB ALP (no general awareness in the first test, and a new merit rule), AFCAT, and the two different Infosys tests.</li><li>The ranking pages use NIRF 2025. Wrong rows in the IIT list and the management list were corrected.</li><li>Fees, salaries and success rates without a source were removed. The coaching page is now a guide to choosing.</li></ul>'],
      ['Website, 28 December 2026', '<p>The first version of this website.</p>'],
      ['The app today', `<ul><li>{{lessons}} lessons, {{examLevels}} questions for each exam and {{classLevels}} for each class.</li><li>{{paperMocks}} full mock papers with the clock and the penalty of the exam, {{formulaSheets}} formula sheets and a rough sheet.</li><li>{{gaQuestions}} general awareness questions.</li><li>{{puzzles}} puzzles of {{puzzleTypes}} types in {{worlds}} worlds, and a daily puzzle.</li><li>A review list for wrong answers, a skill chart over six areas, and settings for large text, high contrast and reading aloud.</li><li>Screens, lessons and most questions in English and Hindi.${APP.hasAdSdk ? '' : ' No ads and no advertising library.'}</li></ul>`]
    ])
  ];
}
export const plainPages = () => [why(), ...rankings(), ...legal()];
