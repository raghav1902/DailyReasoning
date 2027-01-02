import {ageFromDob} from './profiles.js';
import {schoolLessonIds} from './school-lessons.js';

export const MIN_LEARNER_AGE = 5;
export const MAX_LEARNER_AGE = 99;
export const PLACEMENT_MAX_AGE = 35;

const ssc = 'https://ssc.gov.in/api/attachment/uploads/masterData/Syllabus/CGL-syllabus-169635-.pdf';
const tcs = 'https://www.tcsion.com/hub/national-qualifier-test/cognitive-ability/';
export const tracks = [
  ['placement','campus','TCS NQT and mixed campus tests',tcs,'TCS iON cognitive test','percentages ratios averages throughput data-interpretation number-series deduction grammar-spot reading-comp'],
  ['placement','wipro','Wipro, Infosys and Accenture','https://app.joinsuperset.com/company/wipro/nth.html','Wipro assessment overview','ratios averages throughput data-interpretation deduction grammar-spot para-jumbles'],
  ['placement','shared','AMCAT and shared hiring tests','https://www.myamcat.com/help/solution/what-is-the-amcat-test-syllabus/35890','AMCAT syllabus','profit-loss time-work throughput tsd data-sufficiency word-relations grammar-spot reading-comp'],
  ['competitive','government','Government · SSC CGL / CHSL',ssc,'SSC CGL syllabus','percentages hcf-lcm number-system profit-loss interest mixtures tsd time-work mensuration geometry deduction'],
  ['competitive','railways','Railway recruitment aptitude','https://www.rrbcdg.gov.in/uploads/2025/08-ISOL/082025-ISOL_CEN.pdf','RRB recruitment syllabus','number-system hcf-lcm tsd time-work ratios clocks-calendars coding-directions number-series'],
  ['competitive','bank','Banking · IBPS, SBI and RBI','https://www.ibps.in/wp-content/uploads/DetailedNotification_CRP_CSA_XV_Final_for_Website_1.8.2025-1.pdf','IBPS exam structure','percentages ratios averages weighted interest data-interpretation number-series data-sufficiency grammar-spot'],
  ['competitive','csat','Civil services · UPSC CSAT','https://upsc.gov.in/examinations/previous-question-papers','UPSC previous papers','reading-comp deduction data-sufficiency ratios averages data-interpretation tsd'],
  ['competitive','management','Management · CAT / XAT','https://iimcat.ac.in/per/g01/pub/756/ASM/WebPortal/1/PDF/Scoring_and_Equating_Process.pdf','CAT assessment sections','weighted mixtures algebra probability data-interpretation deduction para-jumbles reading-comp'],
  ['competitive','law','Law entrance · CLAT','https://clat2025.consortiumofnlus.ac.in/clat-2025/ug-syllabus.html','CLAT syllabus','reading-comp deduction ratios percentages averages para-jumbles data-interpretation'],
  ['competitive','ailet','Law entrance - AILET','https://2026.nationallawuniversitydelhi.in/ballb/exam-details.html','NLU Delhi exam scheme','reading-comp deduction word-relations grammar-spot para-jumbles data-sufficiency'],
  ['competitive','engineering','Engineering · GATE General Aptitude','https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/GA_2026_Syllabus.pdf','GATE aptitude syllabus','probability ratios spatial-mirror geometry data-interpretation deduction grammar-spot'],
  ['competitive','bitsat','Engineering entrance · BITSAT','https://www.bitsadmission.com/FD/downloads/BITSAT_Syllabus.pdf','BITSAT syllabus','word-relations grammar-spot para-jumbles number-series coding-directions spatial-mirror percentages ratios probability'],
  ['competitive','defence','Defence entrance · AFCAT / CDS','https://upsc.gov.in/examinations/previous-question-papers','UPSC CDS previous papers','tsd percentages profit-loss number-system time-work mensuration geometry ratios grammar-spot reading-comp'],
  ['general','daily-logic','Logic, number & pattern reasoning',tcs,'DailyReasoning curated practice','number-series coding-directions deduction spatial-mirror clocks-calendars averages percentages throughput'],
  ['general','everyday-verbal','Everyday math, data & verbal reasoning',tcs,'DailyReasoning curated practice','word-relations grammar-spot reading-comp para-jumbles data-interpretation weighted ratios percentages']
];

export const goalMeta = {
  placement: { label: 'Placement preparation', short: 'Placements', note: 'Campus hiring', desc: 'TCS, Infosys, Wipro, AMCAT and campus tests' },
  competitive: { label: 'Competitive exams', short: 'Exams', note: 'SSC to CAT', desc: 'SSC, railways, bank, CAT, CLAT, GATE and more' },
  general: { label: 'Daily brain practice', short: 'Puzzles', note: 'No exam', desc: 'Everyday logic, maths and puzzles' }
};

export function learnerAge(player = {}) {
  const raw = player.age;
  if (raw === '' || raw === null || raw === undefined) {
    const dobAge = ageFromDob(player.dob);
    return Number.isInteger(dobAge) && dobAge >= MIN_LEARNER_AGE && dobAge <= MAX_LEARNER_AGE ? dobAge : null;
  }
  const age = Number(raw);
  return Number.isInteger(age) && age >= MIN_LEARNER_AGE && age <= MAX_LEARNER_AGE ? age : null;
}

export function allowedClassRange(age) {
  if (!Number.isInteger(age) || age < MIN_LEARNER_AGE || age >= 18) return null;
  const min = Math.max(1, age - 7);
  const max = Math.min(12, age - 4);
  const recommended = Math.max(min, Math.min(max, age - 5));
  return { min, max, recommended };
}

export function isValidClassForAge(age, grade) {
  const range = allowedClassRange(age);
  const g = Number(grade);
  return Boolean(range && Number.isInteger(g) && g >= range.min && g <= range.max);
}

export function allowedGoalsForAge(age) {
  if (!Number.isInteger(age) || age < 18 || age > MAX_LEARNER_AGE) return [];
  return age <= PLACEMENT_MAX_AGE
    ? ['placement', 'competitive', 'general']
    : ['competitive', 'general'];
}

export function isValidGoalForAge(age, goal) {
  return allowedGoalsForAge(age).includes(goal);
}

// Placement and daily practice have a sensible first choice; an exam must be picked.
export const defaultTrack = goal => goal === 'competitive' ? '' : tracks.find(t => t[0] === goal)?.[1] || '';

export function sanitizeStudySelection(player, { autoFillClass = false } = {}) {
  if (!player || typeof player !== 'object') return;
  const age = learnerAge(player);
  if (!age) return;
  if (age < 18) {
    player.prepGoal = '';
    player.prepTrack = '';
    const range = allowedClassRange(age);
    if (!isValidClassForAge(age, player.schoolClass)) {
      player.schoolClass = autoFillClass && range ? String(range.recommended) : '';
    }
    return;
  }
  player.schoolClass = '';
  if (!isValidGoalForAge(age, player.prepGoal)) {
    player.prepGoal = '';
    player.prepTrack = '';
    return;
  }
  if (!tracks.some(([g, id]) => g === player.prepGoal && id === player.prepTrack)) {
    player.prepTrack = '';
  }
}

function classBandSuffix(grade) {
  if (grade <= 3) return 'primary';
  if (grade <= 5) return 'upper';
  if (grade <= 8) return 'middle';
  return 'senior';
}

export function learningPath(player = {}) {
  const age = learnerAge(player);
  if (!age) return null;
  if (age < 18) {
    const grade = Number(player.schoolClass);
    if (!isValidClassForAge(age, grade)) return null;
    const band = classBandSuffix(grade);
    const ids = [
      'class-' + grade,
      'class-' + grade + '-practice',
      'class-' + grade + '-applied',
      ...schoolLessonIds(grade),
      'class-logic-' + band,
      'class-verbal-' + band
    ];
    ids.push('class-' + grade + '-revision');
    return { label: 'Class ' + grade, ids, source: 'NCERT & school reasoning curriculum', url: 'https://ncert.nic.in/textbook.php' };
  }
  if (!isValidGoalForAge(age, player.prepGoal)) return null;
  const track = tracks.find(([goal, id]) => goal === player.prepGoal && id === player.prepTrack);
  if (!track) return null;
  const ids = track[5].split(' ');
  if (player.prepGoal === 'placement') ids.push('prep-computing');
  if (player.prepTrack === 'bank') ids.push('prep-accounts', 'prep-computing');
  if (['government', 'railways', 'defence'].includes(player.prepTrack)) ids.push('prep-geography');
  if (player.prepTrack === 'railways') ids.push('prep-computing');
  if (ids.includes('data-interpretation')) ids.push('statistical-centre');
  if (ids.includes('probability')) ids.push('complement-events');
  // Each track has its own question sets; everyday learners use the general aptitude mix.
  const bank = player.prepGoal === 'general' ? 'campus' : player.prepTrack;
  ids.push(...['quant', 'logic', 'verbal'].filter(s => s !== 'quant' || bank !== 'ailet').map(s => 'prep-' + s + '-' + bank));
  return { label: track[2], url: track[3], source: track[4], ids };
}

export function learningFields(player) {
  const age = learnerAge(player);
  const ageField = '<label class="onboardField"><span class="fieldLabel">Age in years (required)</span><input id="learnerAge" class="appInput" type="number" inputmode="numeric" min="' + MIN_LEARNER_AGE + '" max="' + MAX_LEARNER_AGE + '" step="1" required placeholder="e.g. 14, 23 or 55" value="' + (age ?? '') + '" aria-describedby="learningHint"></label><p id="learningHint" class="fieldHint">Ages ' + MIN_LEARNER_AGE + '–' + MAX_LEARNER_AGE + '. Your age decides which classes or exams you can choose.</p>';
  return ageField + '<div id="studyChoices">' + studyChoices(player) + '</div>';
}

/* Exam names as learners say them, with the field they belong to. Names not listed here are used as they are. */
const TRACK_NAMES = {
  campus: ['TCS NQT', 'With Cognizant and Capgemini'], wipro: ['Wipro, Infosys, Accenture', 'Company online tests'], shared: ['AMCAT', 'One test for many companies'],
  government: ['SSC CGL, CHSL', 'Government'], railways: ['RRB', 'Railways'], bank: ['IBPS, SBI, RBI', 'Banking'], csat: ['UPSC CSAT', 'Civil services'],
  management: ['CAT, XAT', 'Management'], law: ['CLAT', 'Law'], ailet: ['AILET', 'Law, NLU Delhi'], engineering: ['GATE', 'General aptitude'], bitsat: ['BITSAT', 'Engineering'],
  defence: ['AFCAT, CDS', 'Defence'], 'daily-logic': ['Logic and patterns', 'Numbers, codes, shapes'], 'everyday-verbal': ['Everyday maths', 'Data and words']
};
export const trackName = id => TRACK_NAMES[id]?.[0] || tracks.find(t => t[1] === id)?.[2] || '';

/* Exams that ask current affairs, and where in the exam. Checked in January 2027. An exam that is not here does not ask them, so its learners do not see that part of the app. */
const NEWS_ASKED = {
  government: 'SSC papers have a few questions on current affairs in general awareness.',
  railways: 'In RRB NTPC about 7 to 11 questions are current affairs. In recent Group D papers it was most of general awareness.',
  bank: 'Bank exams ask current affairs in the Mains, not in the Prelims.',
  defence: 'AFCAT asks current affairs in general awareness.',
  law: 'CLAT has a section on current affairs and general knowledge.',
  ailet: 'AILET has a section on current affairs and general knowledge.',
  csat: 'UPSC asks current affairs in General Studies Paper 1, not in CSAT.',
  management: 'XAT asks general knowledge with current affairs. CAT does not.'
};
export const newsAsked = player => player && !player.schoolClass && player.prepGoal === 'competitive' ? NEWS_ASKED[player.prepTrack] || '' : '';

/* The study questions, as real radio buttons so the keyboard and screen readers work. kind sets how they are drawn:
   goals (three across), exams (one list, a row each) or classes (numbers in a row). */
export function studyChoices(player) {
  const age = learnerAge(player);
  if (!age) return '';
  const cards = (id, kind, label, value, items, hint = '') =>
    '<fieldset class="pathChoices ' + kind + '" id="' + id + '" tabindex="-1"><legend>' + label + '</legend>' +
    items.map(([key, text, sub]) =>
      '<label><input type="radio" required name="' + id + '" value="' + key + '" ' + (String(value) === String(key) ? 'checked' : '') + '><span><strong>' + text + '</strong>' + (sub ? '<small class="choiceSub">' + sub + '</small>' : '') + '</span></label>'
    ).join('') +
    (hint ? '<small class="fieldHint">' + hint + '</small>' : '') +
    '</fieldset>';

  if (age < 18) {
    const range = allowedClassRange(age);
    const opts = Array.from({ length: range.max - range.min + 1 }, (_, i) => {
      const g = range.min + i;
      return [g, '<span class="srOnly">Class </span>' + g];
    });
    return cards('schoolClass', 'classes', 'Class', player.schoolClass, opts, 'Most learners aged ' + age + ' are in Class ' + range.recommended + '. Not listed? Check the age you entered.');
  }

  const allowedGoals = allowedGoalsForAge(age);
  const activeGoal = isValidGoalForAge(age, player.prepGoal) ? player.prepGoal : '';
  const options = tracks.filter(t => t[0] === activeGoal).map(t => [t[1], ...(TRACK_NAMES[t[1]] || [t[2]])]);
  const goalItems = allowedGoals.map(g => [g, goalMeta[g].short, goalMeta[g].note]);
  const goalHint = age > PLACEMENT_MAX_AGE ? 'Placement practice is for ages 18–' + PLACEMENT_MAX_AGE + '.' : '';
  const goal = cards('prepGoal', 'goals', 'Goal', activeGoal, goalItems, goalHint);
  if (!options.length) return goal;
  const label = {placement: 'Company or test', competitive: 'Exam', general: 'What to practise'}[activeGoal];
  return goal + cards('prepTrack', 'exams', label, player.prepTrack, options);
}
