import {ageFromDob} from './profiles.js';

const ssc = 'https://ssc.gov.in/api/attachment/uploads/masterData/Syllabus/CGL-syllabus-169635-.pdf';
const tcs = 'https://www.tcsion.com/hub/national-qualifier-test/cognitive-ability/';
export const tracks = [
  ['placement','campus','Mixed aptitude practice',tcs,'TCS iON cognitive test','throughput averages percentages ratios data-interpretation number-series deduction grammar-spot reading-comp'],
  ['placement','wipro','Data and logical reasoning','https://app.joinsuperset.com/company/wipro/nth.html','Wipro assessment overview','throughput ratios averages data-interpretation deduction grammar-spot para-jumbles'],
  ['placement','shared','Word problems and reading skills','https://www.myamcat.com/help/solution/what-is-the-amcat-test-syllabus/35890','AMCAT syllabus','throughput profit-loss tsd time-work data-sufficiency word-relations grammar-spot reading-comp'],
  ['competitive','government','Government · SSC CGL / CHSL',ssc,'SSC CGL syllabus','percentages hcf-lcm number-system profit-loss interest mixtures tsd time-work mensuration geometry deduction'],
  ['competitive','railways','Railway recruitment aptitude','https://www.rrbcdg.gov.in/uploads/2025/08-ISOL/082025-ISOL_CEN.pdf','RRB recruitment syllabus','number-system hcf-lcm tsd time-work ratios clocks-calendars coding-directions number-series'],
  ['competitive','bank','Banking · IBPS, SBI and RBI','https://www.ibps.in/wp-content/uploads/DetailedNotification_CRP_CSA_XV_Final_for_Website_1.8.2025-1.pdf','IBPS exam structure','weighted interest percentages ratios averages data-interpretation number-series data-sufficiency grammar-spot'],
  ['competitive','csat','Civil services · UPSC CSAT','https://upsc.gov.in/examinations/previous-question-papers','UPSC previous papers','reading-comp deduction data-sufficiency ratios averages data-interpretation tsd'],
  ['competitive','management','Management · CAT / XAT','https://iimcat.ac.in/per/g01/pub/756/ASM/WebPortal/1/PDF/Scoring_and_Equating_Process.pdf','CAT assessment sections','weighted mixtures algebra probability data-interpretation deduction para-jumbles reading-comp'],
  ['competitive','law','Law entrance · CLAT','https://clat2025.consortiumofnlus.ac.in/clat-2025/ug-syllabus.html','CLAT syllabus','reading-comp deduction ratios percentages data-interpretation'],
  ['competitive','ailet','Law entrance - AILET','https://2026.nationallawuniversitydelhi.in/ballb/exam-details.html','NLU Delhi exam scheme','reading-comp deduction word-relations grammar-spot'],
  ['competitive','engineering','Engineering · GATE General Aptitude','https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/GA_2026_Syllabus.pdf','GATE aptitude syllabus','probability ratios spatial-mirror geometry data-interpretation deduction grammar-spot'],
  ['competitive','bitsat','Engineering entrance · BITSAT','https://www.bitsadmission.com/FD/downloads/BITSAT_Syllabus.pdf','BITSAT syllabus','word-relations grammar-spot number-series coding-directions spatial-mirror'],
  ['competitive','defence','Defence entrance · AFCAT / CDS','https://upsc.gov.in/examinations/previous-question-papers','UPSC CDS previous papers','tsd percentages mensuration ratios grammar-spot reading-comp']
];
export function learnerAge(player = {}) {
  const age = Number(player.age ?? ageFromDob(player.dob));
  return Number.isInteger(age) && age >= 3 && age <= 115 ? age : null;
}
export function learningPath(player = {}) {
  const age = learnerAge(player);
  if (!age) return null;
  if (age < 18) {
    const grade = Number(player.schoolClass);
    if (!Number.isInteger(grade) || grade < 1 || grade > 12) return null;
    const ids = ['class-'+grade];
    if(grade>=6 && grade<=9) ids.push('class-'+grade+'-practice');
    ids.push('class-'+grade+'-applied');
    if(grade>1) ids.push('class-'+(grade-1));
    return {label:'Class ' + grade, ids, source:'NCERT mathematics textbooks', url:'https://ncert.nic.in/textbook.php'};
  }
  const track = tracks.find(([goal,id])=>goal===player.prepGoal && id===player.prepTrack);
  if (!track) return null;
  const ids = track[5].split(' ');
  if (player.prepGoal === 'placement') ids.push('prep-computing','prep-operations');
  if (player.prepTrack === 'bank') ids.push('prep-accounts','prep-computing');
  if (['government','railways','defence'].includes(player.prepTrack)) ids.push('prep-geography');
  if (player.prepTrack === 'railways') ids.push('prep-computing');
  if (ids.includes('data-interpretation')) ids.push('statistical-centre');
  if (ids.includes('probability')) ids.push('complement-events');
  ids.push('prep-quant','prep-logic','prep-verbal');
  return {label:track[2],url:track[3],source:track[4],ids};
}
export function learningFields(player) {
  const age = learnerAge(player);
  const ageField = '<label class="onboardField"><span class="fieldLabel">Age in years (required)</span><input id="learnerAge" class="appInput" type="number" inputmode="numeric" min="3" max="115" step="1" required placeholder="e.g. 16 or 22" value="'+(age??'')+'" aria-describedby="learningHint"></label><p id="learningHint" class="fieldHint">Your age and study plan determine which lessons and quizzes appear.</p>';
  return ageField+'<div id="studyChoices">'+studyChoices(player)+'</div>';
}
export function studyChoices(player) {
  const age = learnerAge(player);
  if (!age) return '';
  const field = (id,label,value,options) => '<label class="onboardField"><span class="fieldLabel">'+label+'</span><select required id="'+id+'" class="appSelect"><option value="">Choose an option</option>'+options.map(([key,text])=>'<option value="'+key+'" '+(String(value)===String(key)?'selected':'')+'>'+text+'</option>').join('')+'</select></label>';
  if(age<18) return field('schoolClass','Which class are you in?',player.schoolClass,Array.from({length:12},(_,i)=>[i+1,'Class '+(i+1)]));
  const options=tracks.filter(t=>t[0]===player.prepGoal).map(t=>[t[1],t[2]]);
  const cards=(id,label,value,items)=>'<fieldset class="pathChoices" id="'+id+'" tabindex="-1"><legend>'+label+'</legend>'+items.map(([key,text])=>'<label><input type="radio" required name="'+id+'" value="'+key+'" '+(value===key?'checked':'')+'><span>'+text+'</span></label>').join('')+'</fieldset>';
  const goal=cards('prepGoal','Preparation goal',player.prepGoal,[['placement','Placement preparation'],['competitive','Competitive exams']]);
  if(!options.length)return goal;
  return goal+(player.prepGoal==='placement'?cards('prepTrack','Practice focus',player.prepTrack,options):field('prepTrack','Exam track',player.prepTrack,options));
}
