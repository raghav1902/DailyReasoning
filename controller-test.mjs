import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathStep,slideHint} from './dist/late.js';
// Exercise the game controller without requiring a browser or an external DOM package.
const nodes=new Map();
function element(selector){if(!nodes.has(selector))nodes.set(selector,{innerHTML:'',style:{},dataset:{},open:false,addEventListener(){},showModal(){this.open=true},close(){this.open=false}});return nodes.get(selector)}
globalThis.document={querySelector:element,addEventListener(){},body:{classList:{toggle(){}}}};
globalThis.window={scrollTo(){},addEventListener(){}};
globalThis.matchMedia=()=>({matches:false});
const saved=new Map();globalThis.localStorage={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)};
globalThis.setInterval=()=>0;globalThis.setTimeout=fn=>{queueMicrotask(fn);return 0};
const campaign=JSON.parse(fs.readFileSync(new URL('./dist/campaign.json',import.meta.url)));
globalThis.fetch=async()=>({ok:true,json:async()=>campaign});
const source=fs.readFileSync(new URL('./dist/app.js',import.meta.url),'utf8').replace(/from '(.\/[^']+)'/g,(_,path)=>"from '"+new URL('./dist/'+path,import.meta.url).href+"'");
const api=await import('data:text/javascript;base64,'+Buffer.from(source+'\nexport {startGame,move,game,state,mode,action,begin,home,configure,setupScreen,setup,dailyPlan,persist,dialog,sampleSolution,drillSession};').toString('base64'));
api.state.settings.tutorial=false;
assert.match(element('#main').innerHTML,/id="onboardWizard"/);
// The setup form carries the logo, app name and maker
assert.match(element('#main').innerHTML,/class="wizardBrand"><img src="\.\/icon\.svg"/);
assert.match(element('#main').innerHTML,/by MRAPPS/);
assert.doesNotMatch(element('#main').innerHTML,/avatarRow/);
// Empty name must block advancing from Step 1
api.action('onbNext');assert.match(element('#main').innerHTML,/Step 1 of 4/);
api.state.player.name='Raghav';
api.action('onbNext');assert.match(element('#main').innerHTML,/Step 1 of 4/);
api.state.player.age=18;
api.action('onbNext');assert.match(element('#main').innerHTML,/Step 2 of 4/);
assert.match(element('#main').innerHTML,/What are you preparing for/);
assert.doesNotMatch(element('#main').innerHTML,/schoolClass|firstTopic|learningGoal/);
// A goal must be chosen before the plan
api.action('onbNext');assert.match(element('#main').innerHTML,/Step 2 of 4/);
Object.assign(api.state.player,{prepGoal:'placement',prepTrack:'campus'});
api.action('onbNext');assert.match(element('#main').innerHTML,/Step 3 of 4/);
// The pace step has every answer that changes the plan, and says what they come to
for(const act of ['startLevel:2','goal:5','planExam:90','planFirst:logic'])assert.match(element('#main').innerHTML,new RegExp('data-act="'+act+'"'));
assert.match(element('#main').innerHTML,/class="paceNote" role="status">.*lessons, done by/);assert.doesNotMatch(element('#main').innerHTML,/planList|onbFinish/);
api.action('onbNext');assert.match(element('#main').innerHTML,/Step 4 of 4/);
// What the plan says is in the app is counted from the app: a book of 12 x 300, and the mocks of these companies only
assert.match(element('#main').innerHTML,/<small>3,600<\/small><span><strong>Question levels/);assert.match(element('#main').innerHTML,/<small>6<\/small><span><strong>Company mocks/);
assert.match(element('#main').innerHTML,/class="planList"/);
assert.match(element('#main').innerHTML,/Company mocks/);
// The plan starts with a lesson, so its button opens that lesson
assert.match(element('#main').innerHTML,/data-act="onbFinish"/);
api.action('onbFinish');assert.match(element('#main').innerHTML,/lessonScreen/);assert.match(element('#main').innerHTML,/Step 1 of \d/);
api.action('home');assert.match(element('#main').innerHTML,/id="tourInvite"/);api.action('startTour');assert.match(element('#main').innerHTML,/id="appTour"/);
api.action('tourFinish');
api.state.settings.tutorial=false;
const settle=async()=>{while(api.game.busy)await Promise.resolve()};
async function click(kind,i){await api.move(kind,i);await settle()}
async function solve(){const g=api.game,p=g.puzzle;await settle();
 if(p.kind==='fill')for(const a of p.answer)await click('choice',p.choices.indexOf(a));
 if(['sequence','memory','manipulate'].includes(p.kind))for(const i of p.answer)await click('tile',i);
 if(p.kind==='path')for(const dest of p.answer.slice(1)){const i=p.tiles.findIndex((_,j)=>pathStep(p,g.board.route,j)?.at(-1)===dest);assert(i>=0);await click('tile',i)}
 if(p.kind==='pairs')for(const v of new Set(p.tiles)){for(const [i,x] of p.tiles.entries())if(x===v)await click('tile',i)}
 if(p.kind==='swap')for(const [i,v] of p.answer.entries()){if(g.board.tiles[i]===v)continue;const j=g.board.tiles.findIndex((x,k)=>k>i&&x===v);assert(j>=0);await click('tile',j);await click('tile',i)}
 if(p.kind==='rotate')for(const [i,v] of p.answer.entries())while(g.board.tiles[i]!==v)await click('tile',i);
 if(p.kind==='slide'){let steps=0;while(!g.finished){assert(++steps<200);const i=slideHint(p,g.board.tiles);assert(Number.isInteger(i));await click('tile',i)}}
 assert(g.finished,'Failed to complete '+p.title);
 // Exam questions show the result and method on the page; puzzles use the win dialog.
 if(p.rule==='examQuestion')assert.match(element('#main').innerHTML,/qResult ok/);else assert(api.dialog.open);
}
// The list of sections leads to the next level, and its section opens on the right set of 20 (under-18 game worlds; 18+ prep leaves out kid-only mechanics).
const savedPlayer=structuredClone(api.state.player);
api.state.player={...savedPlayer,age:14,schoolClass:'8',prepGoal:'',prepTrack:''};
api.state.levelBook='puzzles';api.action('worlds');
const initialStars=api.state.stars;
const {puzzleLevelFor}=await import('./dist/world-data.js');
for(const [completed,range,next] of [[0,'1–20',1],[20,'21–40',21],[46,'41–60',47],[99,'81–100',100],[100,'101–120',101],[500,'1–20',501],[5999,'481–500',6000],[6000,'481–500',6000]]){
 api.state.stars=Object.fromEntries(Array.from({length:completed},(_,i)=>[i+1,2]));
 api.action('worlds');
 const list=element('#main').innerHTML,play=new RegExp((completed===6000?'Replay':'Play')+' Level '+((next-1)%500+1)+'(?!\\d)'),topic=puzzleLevelFor(next,api.state,campaign).puzzle.title;
 assert.match(list,play);assert(list.includes(topic));assert.equal((list.match(/class="sectionRow/g)||[]).length,12);
 api.action('world:'+Math.floor((next-1)/500));
 const section=element('#main').innerHTML;
 assert(section.includes('Levels '+range));assert.match(section,play);assert(section.includes(topic));
 assert.equal((section.match(/class="stopDot"/g)||[]).length,20);
}
api.state.player={...savedPlayer,age:20,prepGoal:'placement',prepTrack:'campus'};api.state.levelBook='';
api.action('world:10');
const adultLexiconHtml=element('#main').innerHTML;
assert.doesNotMatch(adultLexiconHtml,/Opposite Match|Alphabet Order|Missing Letter/);
assert.match(adultLexiconHtml,/0 of 300 questions/);
api.action('worlds');const adultList=element('#main').innerHTML;
assert.match(adultList,/0 \/ 3,600 levels/);assert.match(adultList,/Exam questions/);assert.match(adultList,/Brain puzzles/);
api.action('world:11');
assert.doesNotMatch(element('#main').innerHTML,/Odd One Out|Change Maker/);
api.action('level:1');
await Promise.resolve();
await Promise.resolve();
assert.equal(api.game.puzzle.rule,'examQuestion');
await solve();
api.state.levelBook='puzzles';api.action('worlds'); // The campaign below is the puzzle book.
assert.match(element('#main').innerHTML,/6,000 levels/);
api.state.player=savedPlayer;
api.state.stars=initialStars;
const visited=new Set();
for(const item of campaign){const key=item.world+'/'+item.mechanic;visited.add(key);api.startGame('adventure',item);await solve();assert(api.state.stars[item.id]>0)}
const before=Object.keys(api.state.stars).length;
api.configure('practice',0,0);assert.match(element('#main').innerHTML,/Puzzle practice/);assert.match(element('#main').innerHTML,/With help/);api.setup.guided=false;api.begin();await solve();assert.equal(api.state.practice,1);assert.equal(Object.keys(api.state.stars).length,before);
api.configure('endless',-1);assert.match(element('#main').innerHTML,/Relaxed/);api.begin();await solve();
api.configure('daily');api.begin();const first=api.game.puzzle;await solve();const firstRecord=structuredClone(api.state.days);
api.configure('daily');api.begin();assert.deepEqual(api.game.puzzle,first);await solve();assert.deepEqual(api.state.days,firstRecord);assert.equal(Object.keys(api.state.days).length,1);
const item=campaign.find(x=>x.puzzle.kind==='fill'&&x.puzzle.answer.length>1);
api.startGame('adventure',item);await click('choice',item.puzzle.choices.indexOf(item.puzzle.answer[0]));assert.equal(api.game.board.filled.length,1);api.action('undo');assert.equal(api.game.board.filled.length,0);
await click('choice',item.puzzle.choices.indexOf(item.puzzle.answer[0]));api.action('quitGame');api.startGame('adventure',item);assert.equal(api.game.board.filled.length,0);
const fourChoice=campaign.find(x=>x.puzzle.kind==='fill'&&x.puzzle.choices.length>=4&&x.puzzle.answer.length===1);
api.startGame('adventure',fourChoice);
const wrongChoices=fourChoice.puzzle.choices.map((v,idx)=>v!==fourChoice.puzzle.answer[0]?idx:-1).filter(idx=>idx>=0);
await click('choice',wrongChoices[0]);await click('choice',wrongChoices[1]);
api.action('confirmRestart');assert.equal(api.game.errors,2,'Mid-puzzle restart must preserve mistake count');
await click('choice',wrongChoices[2]);
assert.equal(api.game.finished,true);assert.equal(api.game.errors,3);assert.match(api.dialog.innerHTML,/Out of tries/);
console.log('Passed playable move sequences for all '+campaign.length+' campaign levels across '+visited.size+' mechanics, mode isolation, daily determinism and reward limits, no-resume quit, mistake limit and undo.');

const memory=campaign.find(item=>item.puzzle.kind==='memory');
api.setup.guided=false;
api.startGame('practice',memory);
await settle();
await click('tile',memory.puzzle.answer[0]);
const progress=structuredClone(api.game.board);
api.action('watch');await settle();
assert.deepEqual(api.game.board,progress);
assert.match(api.game.hint,/step 2/);
assert.equal(api.game.hints,0);
console.log('Memory practice replay preserved progress and hint count.');
const {countSolutions}=await import('./dist/early.js');
const {moveLimit,starsFor,boardClue}=await import('./dist/rules.js');
assert.equal(countSolutions(['wrong','2','2','1'],2),0);
assert.equal(countSolutions(['0','2','2','1'],2),0);
assert.equal(countSolutions([null,'2','2','1'],2),1);
assert.equal(moveLimit({kind:'rotate',answer:['0','1'],tiles:['3','3']}),4);
const sample=campaign.find(entry=>entry.puzzle.kind==='fill'&&entry.puzzle.answer.length>1);
api.state.hintBalance=3; // Both hint steps cost one each; a free day gives only one.
api.startGame('adventure',sample);
api.action('hint');api.action('hint');
assert.equal(api.game.hintStage,2);assert(api.game.mark>=0);
await click('choice',sample.puzzle.choices.indexOf(sample.puzzle.answer[0]));
api.action('hint');assert.equal(api.game.hintStage,1);assert.equal(api.game.mark,-1);
const sudoku=campaign.find(entry=>entry.puzzle.gridRule?.boxRows).puzzle;
assert.match(boardClue(sudoku,{filled:[]},sudoku.tiles.indexOf(null)),/row \d+, column \d+/);
const pairs=campaign.find(entry=>entry.puzzle.kind==='pairs');
api.startGame('adventure',pairs);await click('tile',0);await click('tile',pairs.puzzle.tiles.findIndex(v=>v!==pairs.puzzle.tiles[0]));
assert.equal(api.game.errors,0);
assert.equal(starsFor(api.game),3);
api.startGame('adventure',campaign[0]);await solve();assert.equal(api.state.last,1201);
api.startGame('practice',sample);await solve();assert(!api.dialog.innerHTML.includes('winStars'));
console.log('Rules, per-step hints, exploration scoring, replay progression and grid validation passed.');

for (const {puzzle:p} of campaign.filter(({puzzle})=>puzzle.kind==='path')) {
  let route=[p.tiles.indexOf('S')];
  for(const [,row,col] of api.sampleSolution(p).matchAll(/R(\d+)C(\d+)/g)){
    route=pathStep(p,route,(Number(row)-1)*p.columns+Number(col)-1);
    assert(route,'Invalid player input in '+p.title+' walkthrough');
  }
  assert.equal(p.tiles[route.at(-1)],'G');
}
console.log('Every campaign maze walkthrough reached its goal using the displayed input squares.');
const {expertCrossSums,countCrossSums,dailyPuzzle,workoutPuzzle,endlessSpecial}=await import('./dist/expert.js');
for(let k=0;k<3;k++){const dp=dailyPuzzle(k,42+k);api.startGame('daily',{world:0,mechanic:'daily-'+k,difficulty:3,puzzle:dp,date:'2026-12-06'});await solve();}
for(let s=0;s<3;s++){const wp=workoutPuzzle(s,77+s,2);api.startGame('practice',{world:0,mechanic:'workout-'+s,difficulty:2,puzzle:wp});await solve();}
for(let r=1;r<=4;r++){const ep=endlessSpecial(r,99+r);api.startGame('endless',{world:0,mechanic:'endless-'+r,difficulty:2,puzzle:ep});await solve();}
for(let seed=0;seed<100;seed++){
  const p=expertCrossSums(seed),grid=[],totals=[],filled=[];
  let hole=0;
  for(let row=0;row<3;row++){
    for(let col=0;col<3;col++){
      const v=p.tiles[4*row+col];grid.push(Number(v));filled.push(Number(v??p.answer[hole++]));
    }
    totals.push(Number(p.tiles[4*row+3].slice(2)));
  }
  totals.push(...p.tiles.slice(12,15).map(s=>Number(s.slice(2))));
  assert.equal(countCrossSums(grid,totals),1);
  assert.equal(new Set(filled).size,9);
  for(let i=0;i<3;i++){
    assert.equal(filled.slice(i*3,i*3+3).reduce((s,n)=>s+n,0),totals[i]);
    assert.equal(filled[i]+filled[i+3]+filled[i+6],totals[i+3]);
  }
}
api.action('expert');await solve();api.action('another');assert.equal(api.game.puzzle.rule,'crossSums');
console.log('Expert cross sums passed 100 unique-solution checks and the Endless replay flow.');
api.configure('practice',3,1);api.setup.difficulty=3;api.setup.guided=false;api.begin();
assert.equal(api.game.puzzle.rule,'lineup');assert.match(element('#main').innerHTML,/logicClues/);await solve();
console.log('Advanced ordering clues rendered and the six-tile solution was accepted.');
const {streakInfo}=await import('./dist/streak.js');
const history={'2024-02-28':true,'2024-02-29':true,'2024-03-01':true};
assert.equal(streakInfo(history,'2024-03-02').current,3);
assert.equal(streakInfo(history,'2024-03-03').current,0);
assert.equal(streakInfo(history,'2024-03-03').best,3);
assert.equal(streakInfo({'2025-12-31':true,'2026-01-01':true},'2026-01-01').current,2);
function localLabel(offset){const d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
api.state.playedDays=Object.fromEntries([-2,-1].map(offset=>[localLabel(offset),true]));
api.startGame('practice',sample);await solve();
assert.equal('coins' in api.state,false);assert(api.state.badges['Three in a Row']);
api.startGame('practice',sample);await solve();assert.equal('coins' in api.state,false);
assert.equal(Object.keys(api.state.playedDays).length,3);
assert.equal(JSON.parse(saved.get('mindfinity.v1')).playedDays[localLabel(0)],true);
console.log('Leap day, year boundary, missed day, best streak, same-day replay and milestone badge passed.');
const {reconcileStreakShields}=await import('./dist/streak.js');
const shieldState={streakShields:1,playedDays:{'2026-12-01':true,'2026-12-02':true},shieldedDays:{}};
assert.equal(shieldState.streakShields,1);
assert.equal(reconcileStreakShields(shieldState,'2026-12-04'),1);
assert.equal(shieldState.shieldedDays['2026-12-03'],true);
assert.equal(shieldState.streakShields,0);
assert.equal(streakInfo(shieldState.playedDays,'2026-12-04',shieldState.shieldedDays).current,3);
// Do not waste 1 shield on a 3-day gap where streak cannot be saved
const gapState={streakShields:1,playedDays:{'2026-12-01':true},shieldedDays:{}};
assert.equal(reconcileStreakShields(gapState,'2026-12-05'),0);
assert.equal(gapState.streakShields,1);
const {dailyHintsFor}=await import('./dist/store.js');
assert.equal(dailyHintsFor({}),1);
assert.equal(dailyHintsFor({placementPro:true}),5);
// Verify combined 3-hint pool across levels and Watch-Ad gate when empty
const {computeHint:checkHint}=await import('./dist/controller.js');
api.state.hintBalance=3;
api.startGame('adventure',sample);
assert.equal(checkHint(api.game,api.state,false).valid,true);
assert.equal(api.state.hintBalance,2);
api.startGame('adventure',sample);
assert.equal(checkHint(api.game,api.state,false).valid,true);
assert.equal(checkHint(api.game,api.state,false).valid,true);
assert.equal(api.state.hintBalance,0);
const blockedHint=checkHint(api.game,api.state,false);
assert.equal(blockedHint.valid,false);
assert.equal(blockedHint.needAd,true);
api.state.hintBalance=3;
console.log('Combined 3-hint pool and Watch-Ad gate passed.');
const {canRecoverStreak}=await import('./dist/streak.js');
assert.equal(canRecoverStreak({'2026-12-03':true},{},'2026-12-05').canRecover,true);
assert.equal(canRecoverStreak({'2026-12-03':true},{},'2026-12-05').missedDay,'2026-12-04');
assert.equal(canRecoverStreak({'2026-12-02':true},{},'2026-12-05').canRecover,false);
const {shouldTriggerInterstitial}=await import('./dist/ads.js');
const adState={adsRemoved:false,adCounter:0,hintBalance:0,streakShields:0};
assert.equal(shouldTriggerInterstitial({mode:'daily',id:0},adState),false);
assert.equal(shouldTriggerInterstitial({mode:'adventure',id:5},adState),false);
assert.equal(shouldTriggerInterstitial({mode:'adventure',id:6},adState),false);
assert.equal(shouldTriggerInterstitial({mode:'adventure',id:7},adState),false);
assert.equal(shouldTriggerInterstitial({mode:'adventure',id:8},adState),false);
assert.equal(shouldTriggerInterstitial({mode:'adventure',id:9},adState),false);
assert.equal(shouldTriggerInterstitial({mode:'adventure',id:10},{...adState},{minor:true}),false);
assert.equal(shouldTriggerInterstitial({mode:'adventure',id:10},{...adState,player:{joinedAt:new Date().toISOString().slice(0,10)}}),false);
assert.equal(shouldTriggerInterstitial({mode:'adventure',id:10},adState),true);
assert.equal(adState.adCounter,0);
adState.adsRemoved=true;
assert.equal(shouldTriggerInterstitial({mode:'adventure',id:12},adState),false);

// Verify Settings subpages, legacy migration, multi-profile switching/deletion, quiet hours & central config
const {migrateState,createLocalProfile,switchLocalProfile,deleteLocalProfile}=await import('./dist/profiles.js');
const {effectiveReminderTime}=await import('./dist/settings-ui.js');
const {missingReleaseFields}=await import('./dist/config.js');
const legacy={experience:'Pro',stars:{1:3,2:2},coins:75,days:{'2026-12-01':{stars:3,moves:4}},settings:{largeText:true}};
const migrated=migrateState(legacy,'2026-12-05',false);
assert.equal(migrated.schemaVersion,2);
assert.equal(migrated.stars[1],3);
assert.equal(migrated.coins,undefined);
assert.equal(migrated.playedDays['2026-12-01'],true);
assert.equal(migrated.player.joinedAt,'2026-12-05');
assert.equal(migrated.settings.fontScale,1.15);
const emptyExpSave=migrateState({experience:'Beginner',stars:{}},'2026-12-05',false);
assert.equal(emptyExpSave.player.onboardingDone,false);
const p2=createLocalProfile(migrated,{name:'Kid Two',ageGroup:'kids',avatar:'tree',profilePreset:'kids'},'2026-12-05',false);
assert.equal(Object.keys(migrated.stars).length,0);
assert.equal(migrated.settings.relaxedMode,true);
assert(switchLocalProfile(migrated,'p1','2026-12-05',false));
assert.equal(migrated.stars[1],3);
assert(deleteLocalProfile(migrated,p2,'2026-12-05',false));
assert.equal(deleteLocalProfile(migrated,'p1','2026-12-05',false),false);

for(const sub of [null,'profile','preferences','gameplay','notifications','accessibility','privacy','help','about']){
 api.action(sub?'setSub:'+sub:'settings');
 assert(element('#main').innerHTML.length>100,'Empty settings view: '+sub);
}
assert.equal(effectiveReminderTime({quietEnabled:true,quietStart:'22:00',quietEnd:'07:00',notifTime:'23:15'}).time,'07:00');
assert.equal(effectiveReminderTime({quietEnabled:true,quietStart:'22:00',quietEnd:'07:00',notifTime:'10:30'}).shifted,false);
api.state.stars[50]=3;const keepStar=api.state.stars[50];
api.state.settings.relaxedMode=true;api.state.settings.smartHints=false;
api.action('resetSettingsDo');
assert.equal(api.state.settings.relaxedMode,false);
assert.equal(api.state.stars[50],keepStar);
assert(missingReleaseFields().includes('Developer supportEmail'));
api.action('setSub:privacy');
assert.doesNotMatch(element('#main').innerHTML,/resetConfirm|deleteAllConfirm|clearCacheConfirm|Restore backup/);
api.action('resetProgress');
assert.equal(api.state.stars[50],keepStar);

// Verify DOB age derivation, editable age and name, interactive tour & smart streak notifications
const {sanitizeBackupPayload}=await import('./dist/profiles.js');
const poisoned=JSON.parse('{"stars":{"1":3},"coins":-50,"__proto__":{"polluted":true},"settings":{"fontScale":99,"effectsVolume":-10}}');
const cleaned=sanitizeBackupPayload(poisoned);
assert.equal(cleaned.coins,undefined);
assert.equal(Object.hasOwn(cleaned,'__proto__'),false);
assert.equal(({}).polluted,undefined);
assert.equal(cleaned.settings.fontScale,1.5);
assert.equal(cleaned.settings.effectsVolume,0);
assert.equal(sanitizeBackupPayload({stars:[1,2]}),null);

const {ageFromDob,ageGroupFromAge,buildNotificationPlan}=await import('./dist/notifications.js');
assert.equal(ageFromDob('2016-05-01',new Date('2026-12-05')),10);
assert.equal(ageGroupFromAge(10),'kids');
assert.equal(ageGroupFromAge(15),'teen');
assert.equal(ageGroupFromAge(30),'adult');
assert.equal(ageGroupFromAge(65),'senior');
assert.equal(ageFromDob('2026-01-01',new Date('2026-12-05')),null);

api.state.experience='Beginner';
api.state.player.name='Raghav';api.state.player.nameLocked=true;api.state.player.ageGroup='adult';api.state.player.ageGroupChanged=false;api.state.player.tourDone=false;
api.home();assert.match(element('#main').innerHTML,/id="tourInvite"/);api.action('startTour');assert.match(element('#main').innerHTML,/id="appTour"/);
api.action('tourNext');assert.match(element('#main').innerHTML,/2 of 4/);
api.action('tourFinish');assert.equal(api.state.player.tourDone,true);
api.action('replayTour');assert.equal(api.state.player.tourDone,false);
api.action('setSub:profile');
assert.doesNotMatch(element('#main').innerHTML,/id="playerName"[^>]*readonly/);
api.action('age:senior');

assert.equal(api.state.player.ageGroup,'senior');

api.action('age:kids');
assert.equal(api.state.player.ageGroup,'kids');

// The words change from day to day, so the last message names the puzzle that beat them on some days, not on all.
const pendingOn=day=>buildNotificationPlan({
 state:{player:{name:'Raghav'},settings:{notifDaily:true,notifStreakSaver:true,notifTime:'23:10',quietEnabled:true,quietStart:'22:00',quietEnd:'07:00'}},
 todaySolved:false,streakCount:5,focusName:'Number logic',hardestMech:'Arrow Alley',rank:'Puzzle Explorer',now:new Date('2026-12-'+day+'T10:00:00')
}),planPending=pendingOn('05');
assert.equal(planPending.effectiveTime,'07:00');
assert(planPending.notifications.some(n=>n.id===103 && /\b[56]\b/.test(n.title)));
assert(['05','06','07'].some(day=>pendingOn(day).notifications.some(n=>n.id===104 && /Arrow Alley/.test(n.body))));
// One message a day at most, and nothing after the last one on day 8.
{const daily=planPending.notifications.filter(n=>n.id!==103).map(n=>n.schedule.at.toDateString());assert.equal(new Set(daily).size,daily.length)}
assert(Math.max(...planPending.notifications.map(n=>+n.schedule.at))<=+new Date('2026-12-12T23:59:00'));
const planSolved=buildNotificationPlan({
 state:{player:{name:'Raghav'},settings:{notifStreakSaver:true,notifTime:'09:00',quietEnabled:false}},
 todaySolved:true,streakCount:6,focusName:'Number logic',now:new Date('2026-12-05T10:00:00')
});
// Played today: the streak alert moves to tomorrow evening instead of disappearing.
assert.equal(+planSolved.notifications.find(n=>n.id===103).schedule.at,+new Date('2026-12-06T20:00:00'));
assert.equal(+planSolved.notifications.find(n=>n.id===104).schedule.at,+new Date('2026-12-07T09:00:00'));
// The comeback alert waits for the learner's own time of day (36h from 14:00 would be 02:00).
const planQuiet=buildNotificationPlan({
 state:{player:{name:'Raghav'},settings:{notifStreakSaver:true,quietEnabled:true,quietStart:'22:00',quietEnd:'07:00'}},
 todaySolved:false,streakCount:0,now:new Date('2026-12-05T14:00:00')
});
assert.equal(+planQuiet.notifications.find(n=>n.id===104).schedule.at,+new Date('2026-12-07T09:00:00'));

// Security & economy loophole regressions
api.state.settings.tutorial=false;
api.action('workout:0');await solve();
const workoutProgress=structuredClone(api.state.workout);
api.action('workout:0');await solve();
assert.deepEqual(api.state.workout,workoutProgress);

delete api.state.unlockedThemes.midnight;
api.state.settings.appearance='light';
api.action('appearance:dark');
assert.equal(api.state.theme,'midnight');
assert.equal(api.state.settings.appearance,'dark','Dark appearance is available to new players');

api.configure('practice',0,0);api.setup.difficulty=3;api.setup.guided=false;api.begin();
assert.equal(api.game.difficulty,3,'Practice must strictly respect explicit Advanced difficulty');
api.configure('endless',-1);api.setup.difficulty=1;api.begin();
assert.equal(api.game.difficulty,1,'Beginner Endless Round 1 must start at Beginner difficulty');
api.configure('endless',-1);api.setup.difficulty=2;api.begin();assert.equal(api.game.round,1);assert.equal(api.game.difficulty,2);await solve();
api.action('another');assert.notEqual(api.game.mechanic,'expert','Endless mixed Round 2 must advance instead of locking into Expert Cross Sums');
// A run is saved round by round: every third round is a logic round, and score and level carry on.
assert.equal(api.game.round,2);await solve();
api.action('another');assert.equal(api.game.round,3);assert.match(api.game.mechanic,/^endless-/,'Round 3 must be a logic round');await solve();
assert.equal(api.state.endless.run.round,4);assert.equal(api.state.endless.best.relaxed.round,3);assert(api.state.endless.run.score>=700);
api.action('quitGame');assert.match(element('#main').innerHTML,/data-act="endlessContinue"/);
api.action('endlessContinue');assert.equal(api.game.round,4);assert.equal(api.game.difficulty,3,'Three clean rounds must raise the level');
// Mistakes stay with the round after leaving, and a relaxed run survives running out of tries.
const relaxedRun=api.state.endless.run,scoreBefore=relaxedRun.score;
relaxedRun.errors=2;api.action('quitGame');
const {missRound,newRun,clearRound,runLevel,pickRound,sanitizeEndless,mergeEndless,dailyFor,calendarMonth,onTimeDays,DAILY_WEEK}=await import('./dist/play-modes.js');
missRound(relaxedRun,9);assert.equal(relaxedRun.errors,0);assert.equal(relaxedRun.score,scoreBefore);assert.equal(relaxedRun.round,4);
// A timed run ends when tries run out, and its best is kept.
api.configure('endless',-1);api.setup.timed=true;api.begin();assert.equal(api.game.timed,true);await solve();
api.state.endless.run.world=0;api.state.endless.run.round=3;api.state.endless.run.difficulty=1;api.state.endless.run.heat=0;
api.action('endlessContinue');assert.equal(api.game.puzzle.rule,'crossSums');
const firstAnswer=api.game.puzzle.answer[0],usedDigits=api.game.puzzle.tiles.filter(v=>/^\d$/.test(v||'')),wrongDigits=api.game.puzzle.choices.map((v,i)=>[v,i]).filter(([v])=>v!==firstAnswer&&!usedDigits.includes(v)).map(([,i])=>i);
await click('choice',api.game.puzzle.choices.indexOf(usedDigits[0]));assert.equal(api.game.errors,0,'A digit already on the board must not cost a try');
await click('choice',wrongDigits[0]);await click('choice',wrongDigits[0]);assert.equal(api.game.errors,1,'Repeating the same wrong digit must not cost another try');
await click('choice',wrongDigits[1]);await click('choice',wrongDigits[2]);
assert.match(api.dialog.innerHTML,/Out of tries/);assert.equal(api.state.endless.run,null);assert.equal(api.state.endless.best.timed.round,2);
// Runs never repeat a topic within four rounds and stay inside levels 1 to 3.
{const types=Array.from({length:12},()=>[0,1,2,3]),run=newRun({difficulty:1},7),seen=[];
 for(let i=0;i<60;i++){const pick=pickRound(run,{types,weakWorlds:[4]});assert(pick.level>=1&&pick.level<=3);if(!pick.logic){assert(!seen.slice(-4).includes(pick.world));seen.push(pick.world)}clearRound(run,{stars:3,sec:20,key:pick.logic?'':pick.world+':'+pick.mechanic,seed:i*7919+3})}
 assert.equal(runLevel(run),3);for(let i=0;i<9;i++)missRound(run,i);assert.equal(runLevel(run),1);
 const steady=newRun({difficulty:2,steady:true},7);for(let i=0;i<5;i++)clearRound(steady,{stars:3,sec:20,key:'',seed:i});assert.equal(runLevel(steady),2,'With Adaptive difficulty off, the level must not move');}
assert.deepEqual(sanitizeEndless({run:{round:'x'},best:{timed:{round:-4,score:'9'}}}),{run:null,best:{relaxed:{round:0,score:0},timed:{round:0,score:9}}});
assert.equal(mergeEndless({best:{timed:{round:8,score:10}}},{best:{timed:{round:5,score:90}}}).best.timed.round,8);
// Daily: a week covers seven kinds, each with one answer. A late solve fills the calendar but not the streak.
assert.deepEqual([...new Set(DAILY_WEEK.map(d=>d.kind))].sort(),[0,1,2,3,4,5,6]);
assert.equal(dailyFor('2026-12-21').level,1);assert.equal(dailyFor('2026-12-27').kind,6);
assert.deepEqual(onTimeDays({a:{stars:3},b:{stars:3,late:true}}),{a:{stars:3}});
assert.equal(calendarMonth('2026-12-23').lead,1);assert.equal(calendarMonth('2026-01-05',1).title,'December 2025');
// Full-year daily lineup: 366 unique daily puzzles with zero duplicates across an entire year and 12-month calendar history.
{const {CALENDAR_MONTHS,DAILY_YEAR,DAILY_YEAR_DAYS,DAILY_POOL,shiftDay}=await import('./dist/play-modes.js');
 const {dailyPuzzle}=await import('./dist/expert.js');
 const {fresh,engine,hash}=await import('./dist/engine.js');
 assert(CALENDAR_MONTHS>=11,'Daily calendar must span at least 12 months');
 assert.equal(DAILY_YEAR_DAYS,366);
 assert.equal(DAILY_YEAR.length,366);
 assert(DAILY_POOL.length>=70,'Daily pool should cover diverse puzzle types across worlds');
 const seen=new Set();
 for(let i=0;i<366;i++){
  const d=shiftDay('2028-01-01',i),plan=dailyFor(d),seed=hash(d);
  assert.equal(plan.dayNum,i+1);
  if(i>0)assert.notEqual(dailyFor(shiftDay('2028-01-01',i-1)).world,plan.world,'Adjacent daily puzzles must vary world on '+d);
  const p=plan.dailyKind!=null?dailyPuzzle(plan.dailyKind,seed):fresh(plan.world,plan.mechanic,plan.level,seed);
  if(plan.dailyKind==null)assert(engine(plan.world).validate(p),'Invalid daily puzzle on '+d+' ('+plan.title+')');
  const fp=JSON.stringify([p.kind,p.rule,p.columns,p.tiles,p.objective,p.answer]);
  assert(!seen.has(fp),'Duplicate daily puzzle on '+d+' ('+plan.title+')');
  seen.add(fp);
 }
 assert.equal(seen.size,366);}
api.configure('daily');api.action('playDay:2026-01-05');assert.equal(api.game.date,'2026-01-05');await solve();assert.equal(api.state.days['2026-01-05'].late,true);
api.action('playDay:2999-01-01');assert.equal(api.game.date,'2026-01-05','A future puzzle must stay closed');delete api.state.days['2026-01-05'];
{const {countGridSolutions,solvableByLogic,isLogicGrid}=await import('./dist/grid-logic.js');
 const {dailyPuzzle,endlessSpecial}=await import('./dist/expert.js');
 for(let seed=1;seed<=25;seed++)for(let k=0;k<8;k++)for(const p of k<7?[dailyPuzzle(k,seed*7717),endlessSpecial(k+1,seed*7717)]:[endlessSpecial(8,seed*7717)]){
  if(!isLogicGrid(p))continue;
  assert.equal(countGridSolutions(p),1,p.title+' must have one answer');
  assert.equal(p.answer.length,p.tiles.filter(v=>v===null).length);
  if(/^(Skyline|Cross Sums)/.test(p.title))assert(solvableByLogic(p),p.title+' must not need guessing');
  api.startGame('practice',{world:0,mechanic:0,difficulty:3,puzzle:p});if(seed<3)await solve();
 }}
console.log('Saved Endless runs, adaptive levels, daily calendar and one-answer number grids passed.');
api.action('setSub:gameplay');assert.doesNotMatch(element('#main').innerHTML,/Auto-save &amp; resume/);

const {showRewardedAd}=await import('./dist/ads.js');
const adRes=await showRewardedAd({adUnitId:''});
assert.equal(adRes.rewarded,false);
assert.equal(adRes.unavailable,true);

api.state.profile='kids';
api.action('rateApp');
assert.match(api.dialog.innerHTML,/Ask a Parent or Guardian/);
api.state.profile='learner';

// Verify Aptitude Study Hub, 25 chapters, 75 levels (3 tiers/chapter), SVG diagrams, dynamic drills, mixed quiz, Mind DNA links & validation
const {aptitudeChapters,aptitudePillars,levelTiers,aptitudeSummary,chapterDiagram,isLevelUnlocked,starsForDrill,buildLevelDrill,buildMixedAptitudeQuiz}=await import('./dist/aptitude.js');
const {validatePlayerName}=await import('./dist/profiles.js');
const {mechanics}=await import('./dist/engine.js');
assert.equal(aptitudePillars.length,5);
assert.equal(levelTiers.length,3);
assert.equal(aptitudeChapters.length,25);
for(const ch of aptitudeChapters){
 assert(ch.concept.length>=2 && ch.keyIdea && ch.trap,'Concept/trap missing for '+ch.id);
 assert(chapterDiagram(ch.id).includes('<svg'),'Missing SVG diagram for '+ch.id);
 assert(ch.formulas.length>=1,'Formulas missing for '+ch.id);
 assert(ch.examples.length>=2,'Examples missing for '+ch.id);
 for(const tier of [1,2,3]){
  assert.equal(ch.levels[tier].length,5,'Expected 5 drills at tier '+tier+' for '+ch.id);
  for(const attempt of [0,1,2]){
   const set=buildLevelDrill(ch.id,tier,attempt);
   assert.equal(set.length,5);
   for(const q of set){
    assert.equal(q.choices.length,4);
    assert(q.ans>=0 && q.ans<4);
    assert(q.explain.length>10);
   }
  }
 }
 if(ch.practiceLink){
  assert(mechanics[ch.practiceLink.world]?.[ch.practiceLink.mechanic],'Invalid practiceLink in '+ch.id);
 }
}
assert.equal(isLevelUnlocked({},'percentages',1),true);
assert.equal(isLevelUnlocked({},'percentages',2),false);
assert.equal(isLevelUnlocked({},'percentages',3),false);
assert.equal(isLevelUnlocked({aptitude:{levels:{'percentages:1':{best:4,stars:2}}}},'percentages',2),true);
assert.equal(isLevelUnlocked({aptitude:{levels:{'percentages:1':{best:4,stars:2}}}},'percentages',3),false);
assert.equal(isLevelUnlocked({aptitude:{levels:{'percentages:1':{best:4,stars:2},'percentages:2':{best:3,stars:1}}}},'percentages',3),true);
assert.equal(starsForDrill(5),3);
assert.equal(starsForDrill(4),2);
assert.equal(starsForDrill(3),1);
assert.equal(starsForDrill(2),0);

for(const ch of aptitudeChapters){
 for(const tier of [1,2,3]){
  // The first run is the written set; twelve retries with a memory of what was answered never repeat one.
  const {askedKey}=await import('./dist/question-supply.js'),seenState={asked:[]};
  for(let attempt=0;attempt<=12;attempt++){
   const run=buildLevelDrill(ch.id,tier,attempt,seenState);
   assert.equal(run.length,5);
   if(!attempt)assert.deepEqual(run.map(q=>q.q),ch.levels[tier].map(q=>q.q));
   for(const q of run){
    assert.equal(new Set(q.choices).size,4);
    assert(!seenState.asked.includes(askedKey(q)),'Retry of '+ch.id+' brings back '+q.q);
    seenState.asked.push(askedKey(q));
   }
  }
 }
}
const mixed=buildMixedAptitudeQuiz(123);
assert.equal(new Set(mixed.map(q=>q.chapterId)).size,5);
assert.equal(mixed.length,5);
assert(mixed.every(q=>q.choices.length===4 && q.ans>=0 && q.ans<4 && q.topicTitle));

assert.equal(validatePlayerName('!').ok,false);
assert.equal(validatePlayerName('a').ok,false);
assert.equal(validatePlayerName('  Asha  ').clean,'Asha');

// Verify invalid DOB & invalid name validation during onboarding
api.action('replayOnboardingDo');
api.state.player.nameLocked=false;
api.state.player.name='!!';
api.action('onbNext');
assert.match(element('#main').innerHTML,/Step 1 of 4/);
assert.match(element('#main').innerHTML,/class="fieldError"/);
api.state.player.name='Asha';
api.state.player.age=14;
api.action('onbNext');
assert.match(element('#main').innerHTML,/Which class are you in/);
api.state.player.schoolClass='';
api.action('onbNext');
assert.match(element('#main').innerHTML,/Step 2 of 4/);
assert.match(element('#main').innerHTML,/class="fieldError" role="alert">Choose your class/);
api.state.player.schoolClass='9';
api.action('onbNext');
assert.match(element('#main').innerHTML,/Step 3 of 4/);
api.action('onbNext');
assert.match(element('#main').innerHTML,/Step 4 of 4/);
assert.match(element('#main').innerHTML,/<small>1,600<\/small>/);
assert.match(element('#main').innerHTML,/Class 9/);
assert.doesNotMatch(element('#main').innerHTML,/Company mocks|exam-style/);
api.action('onbGoHome');
{const h=element('#main').innerHTML;assert(h.includes('homeFocusSection')&&h.indexOf('homeFocusSection')<h.indexOf('class="playDuo"'),'A school learner sees the class lesson first')}
assert.match(element('#main').innerHTML,/data-act="startMixedQuiz"/);api.action('practiceHub');assert.match(element('#main').innerHTML,/Angles of a triangle/,'practice offers the topics of this class');api.action('home');
Object.assign(api.state.player,{age:19,schoolClass:'',prepGoal:'placement',prepTrack:'campus',firstTopic:'throughput',learningGoal:'aptitude'});
api.action('chapter:throughput');
assert.match(element('#main').innerHTML,/Worked examples/);
api.action('learn');

// Verify Syllabus, Formula Sheet, Saved tabs, Chapter Reader (SVG + Callouts + Examples + 3-tier levels)
api.action('learnTab:formulas');
assert.match(element('#main').innerHTML,/formulaRuleRow/);
assert.match(element('#main').innerHTML,/refTable/);
api.action('learnFilter:quant');
assert.match(element('#main').innerHTML,/Percentages/);
api.action('toggleBookmark:percentages');
api.action('learnFilter:saved');
assert.match(element('#main').innerHTML,/Percentages/);
api.action('chapter:percentages');
assert.match(element('#main').innerHTML,/lessonSvg/);
assert.match(element('#main').innerHTML,/Changing the base/);
assert.match(element('#main').innerHTML,/Formulas and notes/);
assert.match(element('#main').innerHTML,/Worked examples/);
assert.match(element('#main').innerHTML,/Start lesson/);assert.match(element('#main').innerHTML,/0 of 5 steps done/);
assert.match(element('#main').innerHTML,/Level 1/);
assert.match(element('#main').innerHTML,/Level 2/);
assert.match(element('#main').innerHTML,/Level 3/);
assert.match(element('#main').innerHTML,/More practice/);
// Opening and reading a lesson never completes it. Passing its quiz does, with 6 of 10.
api.state.aptitude.read.percentages=true;
api.action('chapter:percentages');
assert.equal(aptitudeSummary(api.state).readCount,0);
for(const score of [5,6]){
 api.action('chapterTest:percentages');
 const questions=api.drillSession.questions;
 assert.equal(questions.length,10);
 assert.equal(new Set(questions.map(q=>q.q)).size,10);
 questions.forEach((q,i)=>{
  api.action('drillAns:'+(i<score?q.ans:(q.ans+1)%q.choices.length));
  api.action('drillNext');
 });
 assert.equal(api.state.aptitude.quizBest.percentages,score);
 assert.equal(aptitudeSummary(api.state).readCount,score===6?1:0);
}
api.action('chapter:percentages');
assert.equal(aptitudeSummary(api.state).totalLevels,42);
assert.equal(aptitudeSummary(api.state).maxStars,126);

// Someone who passed the quiz first still goes from Level 1 to Level 2, not to another lesson
{const kept=structuredClone(api.state.aptitude);
 api.action('startTopicLevel:percentages:1');
 while(!api.drillSession.finished){api.action('drillAns:'+api.drillSession.questions[api.drillSession.index].ans);api.action('drillNext')}
 assert.match(element('#main').innerHTML,/data-act="startTopicLevel:percentages:2"/);
 api.state.aptitude=kept;}
// Pass Level 1 (3 stars) -> unlocks Level 2
api.action('startDrill:percentages:1');
for(const q of api.drillSession.questions){
 api.action('drillAns:'+q.ans);
 api.action('drillNext');
}
assert.match(element('#main').innerHTML,/All 5 right/);assert.match(element('#main').innerHTML,/class="resFacts"/);
assert.equal(Object.hasOwn(api.state,'coins'),false);
assert.equal(aptitudeSummary(api.state).levelsCleared,1);
assert.equal(aptitudeSummary(api.state).starsEarned,3);

api.action('startDrill:percentages:1');
for(const q of api.drillSession.questions){
 api.action('drillAns:'+q.ans);
 api.action('drillNext');
}
assert.equal(Object.hasOwn(api.state,'coins'),false);

// Pass Level 2 (3 stars) -> unlocks Level 3
api.action('startDrill:percentages:2');
for(const q of api.drillSession.questions){
 api.action('drillAns:'+q.ans);
 api.action('drillNext');
}
assert.equal(Object.hasOwn(api.state,'coins'),false);
assert.equal(aptitudeSummary(api.state).levelsCleared,2);

// Start Level 3 (timed 4-minute speed drill when relaxedMode is off)
api.state.settings.relaxedMode=false;
api.action('startDrill:percentages:3');
assert.equal(api.drillSession.timed,true,'Level 3 drill must enable timer');
assert.equal(api.drillSession.parSec,240,'Level 3 drill must use 240s par timer');
for(const q of api.drillSession.questions){
 api.action('drillAns:'+q.ans);
 api.action('drillNext');
}
assert.equal(Object.hasOwn(api.state,'coins'),false);
assert.equal(aptitudeSummary(api.state).levelsCleared,3);
assert.equal(aptitudeSummary(api.state).starsEarned,9);

// Mixed 5-Q Quiz works across pillars
api.action('startMixedQuiz');
for(const q of api.drillSession.questions){
 api.action('drillAns:'+q.ans);
 api.action('drillNext');
}
assert.match(element('#main').innerHTML,/(Mixed|Exam|Class) quiz/);

// Mind DNA progress view includes Read CTA alongside Practice CTA, Aptitude stats, and synced Stats dashboard
const todayKey=[new Date().getFullYear(),String(new Date().getMonth()+1).padStart(2,'0'),String(new Date().getDate()).padStart(2,'0')].join('-');
assert((api.state.dailySolved[todayKey]||0)>=5,'Aptitude quizzes and drills must sync dailySolved');
assert((api.state.stats.totalTime||0)>0,'Aptitude quizzes and drills must sync totalTime');
assert((api.state.dna.skills.math?.solved||0)>=5,'Chapter quizzes and drills must sync Mind DNA');
api.action('achievements');
assert.match(element('#main').innerHTML,/Read: /);
assert.match(element('#main').innerHTML,/Aptitude levels/);
assert.match(element('#main').innerHTML,/class="statsDash"/);

// Home hides Workout and Practice cards while keeping Daily and Endless linked
api.action('home');
const homeHtml=element('#main').innerHTML;
assert.doesNotMatch(homeHtml,/class="studyBanner"|data-act="workout"|data-act="practice"/);
assert.match(homeHtml,/data-act="daily"/);
assert.match(homeHtml,/data-act="endless"/);
assert.match(homeHtml,/<h1>/);

// Backup sanitization validates aptitude levels & learningGoal
const aptBackup=sanitizeBackupPayload({stars:{1:3},player:{learningGoal:'invalid'},aptitude:{read:{percentages:1},bookmarks:{ratios:true},drills:{percentages:{best:99,attempts:2}},levels:{'percentages:1':{best:99,stars:9,attempts:3,bestSec:120}}}});
assert.equal(aptBackup.player.learningGoal,'balanced');
assert.equal(aptBackup.aptitude.read.percentages,true);
assert.equal(aptBackup.aptitude.drills.percentages.best,5);
assert.equal(aptBackup.aptitude.levels['percentages:1'].best,5);
assert.equal(aptBackup.aptitude.levels['percentages:1'].stars,3);

console.log('Settings subpages, legacy save migration, multi-profile isolation, quiet hours, editable profiles, app tour & streak alerts passed.');
console.log('Aptitude curriculum (25 chapters, 75 levels, 225 stars), SVG diagrams, dynamic drills, mixed quiz, form validation & Mind DNA study links passed.');

const {curriculum}=await import('./dist/aptitude.js');
const {tracks,learningPath,studyChoices,sanitizeStudySelection,allowedGoalsForAge}=await import('./dist/learning-paths.js');
assert.equal(learningPath({age:14,prepGoal:'competitive',prepTrack:'bank'}),null);
assert.equal(learningPath({age:18,schoolClass:10}),null);
assert.equal(learningPath({age:10,schoolClass:11}),null);
assert.equal(learningPath({age:12,schoolClass:12}),null);
assert.equal(learningPath({age:50,prepGoal:'placement',prepTrack:'campus'}),null);
assert.equal(learningPath({age:100,prepGoal:'general',prepTrack:'daily-logic'}),null);
assert.notEqual(learningPath({age:50,prepGoal:'general',prepTrack:'daily-logic'}),null);
assert.notEqual(learningPath({age:99,prepGoal:'competitive',prepTrack:'bank'}),null);
assert.equal(allowedGoalsForAge(50).includes('placement'),false);
assert.doesNotMatch(studyChoices({age:50}),/Placement preparation/);
assert.doesNotMatch(studyChoices({age:10}),/Class 11|Class 12/);
const staleChild={age:10,schoolClass:'12'};
sanitizeStudySelection(staleChild,{autoFillClass:true});
assert.equal(staleChild.schoolClass,'5');
const staleAdult={age:50,prepGoal:'placement',prepTrack:'campus'};
sanitizeStudySelection(staleAdult);
assert.equal(staleAdult.prepGoal,'');
assert.equal(staleAdult.prepTrack,'');
const learners=[
  ...Array.from({length:12},(_,i)=>({age:i+6,schoolClass:i+1})),
  ...tracks.map(([prepGoal,prepTrack])=>({age:19,prepGoal,prepTrack}))
];
for(const player of learners){
  const course=curriculum(player);
  const path=learningPath(player);
  assert.deepEqual(course.map(ch=>ch.id),path.ids);
  assert(course.every(ch=>ch.id.startsWith('class-')===(player.age<18)));
  for(const seed of [1,13,55]){
    const quiz=buildMixedAptitudeQuiz(seed,course);
    assert.equal(quiz.length,5);
    assert.equal(new Set(quiz.map(q=>q.q)).size,5);
    assert(quiz.every(q=>path.ids.includes(q.chapterId)));
  }
}
console.log('All classes and prep tracks passed curriculum and mixed-quiz isolation checks.');

const {prepChapters}=await import('./dist/prep-curriculum.js');
const {questionLevel}=await import('./dist/world-data.js');
assert.equal(questionLevel(1,{player:{age:55,prepGoal:'general',prepTrack:'daily-logic'}}),null);
api.state.player={...api.state.player,age:24,prepGoal:'placement',prepTrack:'campus',learningGoal:'aptitude',onboardingDone:true,tourDone:true};
api.home();
const aptHome=element('#main').innerHTML;
assert(aptHome.indexOf('homeFocusSection')<aptHome.indexOf('homeFeature'),'Aptitude goal must surface study section before campaign hero');
api.state.player.learningGoal='brain';
api.home();
const brainHome=element('#main').innerHTML;
assert(brainHome.includes('class="playDuo"')&&brainHome.indexOf('data-act="daily"')<brainHome.indexOf('homeFeature'),'Brain goal must put the daily puzzle first');
assert.doesNotMatch(brainHome,/studyFocusCard/);
api.state.player={...savedPlayer,age:14,schoolClass:'8',prepGoal:'',prepTrack:'',learningGoal:'balanced',onboardingDone:true,tourDone:true};
const bank=prepChapters.flatMap(ch=>ch.bank);
assert(bank.length>1500);
assert(new Set(bank.map(q=>q.q+(q.passage||''))).size>5000);
for(const q of bank){
  assert(q.choices[q.ans] && q.source && q.explain);
  assert.equal(new Set(q.choices).size,q.choices.length);
}
const worldPrompts=new Set();
for(let id=1;id<=1200;id++){
  for(const age of [17,null]){
    assert.equal(questionLevel(id,{player:{age,prepGoal:'placement'}}),null);
  }
  const p=questionLevel(id,{player:{age:18}}).puzzle;
  assert(p.choices.includes(p.answer[0]));
  worldPrompts.add(p.objective+(p.passage||'')+JSON.stringify(p.table||''));
}
assert.equal(worldPrompts.size,1200);
console.log(bank.length+' distinct chapter questions and all 1200 adult World answer keys passed.');

// Level opening: any section and any stage can be started; inside a stage the sets open one after another.
{
 const keep=structuredClone({player:api.state.player,stars:api.state.stars,last:api.state.last,profile:api.state.profile,book:api.state.book,books:api.state.books,levelBook:api.state.levelBook});
 Object.assign(api.state.player,{age:24,dob:'',schoolClass:'',prepGoal:'placement',prepTrack:'campus',learningGoal:'balanced'});
 api.state.profile='learner';api.state.levelBook='';api.action('home');assert.equal(api.state.book,'campus');api.state.stars={1:3,2:2};api.state.last=1;
 api.action('home');assert.match(element('#main').innerHTML,/data-act="continue"[^]*?class="playPill">Level 3</,'A finished level is never offered as the one to continue');
 const openLevel=async id=>{api.action('home');api.action('level:'+id);await new Promise(r=>setTimeout(r,0));return api.mode==='adventure'&&api.game?.id===id};
 assert.equal(await openLevel(1801),true,'Grammar opens without finishing 1,800 levels');
 assert.equal(await openLevel(1820),true);
 assert.equal(await openLevel(1821),false,'Set 2 waits for the level before it');
 api.state.stars[1820]=1;assert.equal(await openLevel(1821),true);
 assert.equal(await openLevel(1901),true,'Every stage opens on its first set');assert.equal(await openLevel(1921),false);assert.equal(await openLevel(3601),false);
 api.state.player.prepGoal='general';api.action('home');assert.equal(api.state.book,'puzzles');api.state.stars={1:3,2:2};api.state.last=1;
 assert.equal(await openLevel(501),true,'Brain puzzles open section by section too');assert.equal(await openLevel(601),true);assert.equal(await openLevel(621),false);assert.equal(await openLevel(6001),false);
 assert.equal(await openLevel(20),true,'The 20 levels of a set are open together');assert.equal(await openLevel(21),false);
 api.action('home');Object.assign(api.state,keep);
}
// Mocks: all open until the Exam Pack is on sale, then locked, then open again for buyers, and locked after a refund.
{
 const {mockIsOpen,packOnSale}=await import('./dist/store.js'),{appConfig}=await import('./dist/config.js');
 const {PLACEMENT_PACKS,lockPlacementPro,unlockPlacementPro}=await import('./dist/placement-packs.js');
 const buyer={};
 assert.equal(packOnSale(),false);
 assert(PLACEMENT_PACKS.every(p=>mockIsOpen(buyer,p.id)),'No mock may be locked while there is no way to open it');
 const had=globalThis.window,old=had?.Capacitor;globalThis.window??={};
 window.Capacitor={Plugins:{NativePurchases:{purchaseProduct(){}}}};appConfig.examPackOnSale=true;
 assert.equal(mockIsOpen(buyer,'infosys-sp-mock-1'),false);assert.equal(mockIsOpen(buyer,'plan-campus-1'),true);assert.equal(mockIsOpen(buyer,'plan-campus-2'),false);
 unlockPlacementPro(buyer);assert.equal(mockIsOpen(buyer,'infosys-sp-mock-1'),true);
 lockPlacementPro(buyer);assert.equal(mockIsOpen(buyer,'infosys-sp-mock-1'),false);assert.equal(buyer.adsRemoved,false);
 // The Home card: adults who can buy see it in every Home view; buyers, children and unreleased builds do not.
 const keep=structuredClone({player:api.state.player,profile:api.state.profile,homeView:api.state.homeView});
 const onHome=()=>{api.action('home');return /class="packOffer"/.test(element('#main').innerHTML)};
 Object.assign(api.state.player,{age:24,dob:'',schoolClass:'',prepGoal:'placement',prepTrack:'campus'});api.state.profile='learner';
 for(const view of ['all','topics','puzzles','placement']){api.state.homeView=view;assert.equal(onHome(),true,'Exam Pack card on Home view '+view)}
 api.state.homeView='all';api.state.placementPro=true;assert.equal(onHome(),false,'Buyers are not sold the pack again');
 api.state.placementPro=false;appConfig.examPackOnSale=false;assert.equal(onHome(),false,'No card before the sale opens');appConfig.examPackOnSale=true;
 Object.assign(api.state.player,{age:13,schoolClass:'8',prepGoal:'',prepTrack:''});assert.equal(onHome(),false,'No card for school learners');
 Object.assign(api.state,keep);
 appConfig.examPackOnSale=false;if(had)window.Capacitor=old;else delete globalThis.window;
}
console.log('Section unlocking, free mocks before sale and refund locking passed.');
