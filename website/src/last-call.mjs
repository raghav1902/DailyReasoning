// The last thing on the older pages. It belongs to what the page is about; a page with nothing to add has none.
import { renderCtaBand } from './templates.mjs';
const CALLS = [
  [/^tools\/negative/, 'Now protect those marks.', 'Sit a full paper in the app. It takes off marks for a wrong answer in the same way as the exam.', 'scales'],
  [/^tools\/exam-time/, 'See if you can keep that pace.', 'The mock papers in the app run on the clock of the exam, with a timer for each section where the exam has one.', 'clock'],
  [/^tools\/percentage/, 'Use the fractions in a real question.', 'The percentage lesson in the app starts with these fractions and then gives you new sums.', 'pie'],
  [/^tools\/study/, 'Let the app keep the plan.', 'Choose your exam and your date. The app gives you one thing to do each day.', 'signpost'],
  [/^tools\/index/, 'The numbers are ready. Now practise.', 'The app has questions on every topic of your exam, and each answer shows its method.', 'bars'],
  [/^quiz\//, 'Want five new ones tomorrow?', 'The app gives you new questions, and it brings back the ones you missed.', 'blocks'],
  [/^questions\/index/, 'Solved every set?', 'The app makes new questions of each kind, so you can test the method and not your memory.', 'steps'],
  [/^questions\//, 'Try the same kind with new numbers.', 'You have seen these answers now. In the app, the next question of this kind will be new.', 'steps'],
  [/^cheat-sheets\/coding/, 'Read a coded word without writing it down.', 'The app has questions on coding and decoding, from one shift to mixed rules.', 'letters'],
  [/^cheat-sheets\//, 'Test what you remember.', 'The app has quick calculation questions that use these squares, cubes and tables.', 'cube'],
  [/^for-students/, 'Start with your own class.', 'Choose Class 1 to 12 in the app, and it shows the lessons for that class.', 'book'],
  [/^for-placement/, 'Sit a company paper today.', 'The app has practice papers in the pattern of TCS, Infosys, Wipro, Accenture, Cognizant and Capgemini.', 'computer'],
  [/^for-bank/, 'Sit one section today.', 'Do one reasoning section with its own timer, and see which topics took the longest.', 'train'],
  [/^for-seniors/, 'One puzzle with your morning tea.', 'The daily puzzle takes a few minutes. You can make the text larger in Settings.', 'tiles'],
  [/^(why|compare\/|benchmarks)/, 'Try ten questions and decide.', 'It takes about ten minutes, and you do not need an account.', 'mountain']
];
export function lastCall(rel) {
  const hit = CALLS.find(([re]) => re.test(rel));
  return hit ? renderCtaBand('../'.repeat(rel.split('/').length - 1) || './', { title: hit[1], text: hit[2], art: hit[3], campaign: rel.replace(/\.html$/, '').replace(/\W+/g, '_') }) : '';
}
