/* One check for each bug that was found and fixed, so none of them can come back unnoticed. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildDefaultState,migrateState,sanitizeBackupPayload,mergeProfileStates,switchLocalProfile,syncActiveIntoRegistry,createBackup,readBackup,restoreBackup} from './dist/profiles.js';
import {toggleQuestionBookmark,enqueueMissedQuestion,listBookmarkedQuestions,listReviewQueue,buildReviewQueueDrill,buildBookmarkDrill,restoreQuestionContext} from './dist/learning-engine.js';
import {markDayPlayed,daysToShield,SHIELD_EVERY,MAX_SHIELDS} from './dist/streak.js';
import {shareCode,parseShareCode} from './dist/play-modes.js';
import {allChapters,chapterById,curriculum,topicLevelsForChapter} from './dist/aptitude.js';
import {mechanics,fresh} from './dist/engine.js';
import {pathLessons} from './dist/path-lessons.js';

const today=[new Date().getFullYear(),String(new Date().getMonth()+1).padStart(2,'0'),String(new Date().getDate()).padStart(2,'0')].join('-');
const day=(n,base='2026-03-01')=>new Date(Date.parse(base+'T12:00:00Z')+n*864e5).toISOString().slice(0,10);
const campaign=JSON.parse(fs.readFileSync(new URL('./dist/campaign.json',import.meta.url)));

/* ---------- Saved data ---------- */
{
 // Levels 4 and up survive a restart, a profile switch and a backup.
 const levels={'percentages:1':{stars:4,best:4,attempts:1,bestTime:null,lastDay:'2026-01-02'},'percentages:9':{stars:5,best:5,attempts:3,bestTime:null,lastDay:'2026-01-03'}};
 const a=buildDefaultState(today);a.player.name='A';a.aptitude.topicLevels=structuredClone(levels);
 let s=migrateState(JSON.parse(JSON.stringify(a)),today);
 assert.deepEqual(s.aptitude.topicLevels,levels,'restart keeps topic levels');
 syncActiveIntoRegistry(s,today);
 const first=s.profiles.activeId,other=buildDefaultState(today);other.player.name='B';
 s.profiles.list.other=sanitizeBackupPayload(other);s.profiles.order.push('other');
 assert.ok(switchLocalProfile(s,'other',today));assert.deepEqual(s.aptitude.topicLevels,{},'levels do not leak into another profile');
 assert.ok(switchLocalProfile(s,first,today));assert.deepEqual(s.aptitude.topicLevels,levels,'profile switch keeps topic levels');
 const back=restoreBackup(migrateState(null,today),readBackup(createBackup(s)).profile,today);
 assert.deepEqual(back.aptitude.topicLevels,levels,'backup keeps topic levels');
 const junk=migrateState({player:{name:'J'},aptitude:{levels:'x',drills:{a:3},topicLevels:{'p:4':{stars:99,best:'7',attempts:-2},q:null}}},today);
 assert.deepEqual(junk.aptitude.topicLevels,{'p:4':{stars:5,best:5,attempts:0,bestTime:null,lastDay:''}});
 assert.deepEqual([junk.aptitude.levels,junk.aptitude.drills],[{},{}]);
}
{
 // A saved or missed question keeps its passage and table.
 const all=allChapters().flatMap(c=>[...Object.values(c.levels||{}).flat(),...(c.bank||[])]);
 const withPassage=all.find(q=>q.passage),withTable=all.find(q=>q.table);
 assert.ok(withPassage&&withTable);
 let s=migrateState(null,today);
 for(const q of [withPassage,withTable]){toggleQuestionBookmark(s,q);enqueueMissedQuestion(s,q,{wrongIdx:(q.ans+1)%4});}
 s=migrateState(JSON.parse(JSON.stringify(s)),today);
 for(const list of [listBookmarkedQuestions(s),listReviewQueue(s),[...buildBookmarkDrill(s)].flat(),[...buildReviewQueueDrill(s)].flat()]){
  assert.equal(list.find(q=>q.q===withPassage.q).passage,withPassage.passage);
  assert.deepEqual(list.find(q=>q.q===withTable.q).table.rows,withTable.table.rows.map(r=>r.map(String)));
 }
 // Questions saved before the fix are repaired once.
 for(const map of [s.questionBookmarks,s.reviewQueue])for(const q of Object.values(map)){delete q.passage;delete q.table;}
 assert.equal(restoreQuestionContext(s,all),4);
 assert.equal(listReviewQueue(s).find(q=>q.q===withPassage.q).passage,withPassage.passage);
 assert.equal(restoreQuestionContext(s,all),0);
}
{
 // Two open tabs: the best results survive, a removed bookmark stays removed, the newer place wins.
 const at=(t,fn)=>{const s=buildDefaultState(today);s.offlineMeta.updatedAt=t;fn(s);return s};
 const older=at(100,s=>{s.aptitude.bookmarks={gone:true};s.last=900;s.aptitude.topicLevels={'c:4':{stars:5,best:5,attempts:2,bestTime:null,lastDay:'2026-01-01'}};s.dailySolved={'2026-01-01':4}});
 const newer=at(200,s=>{s.aptitude.bookmarks={};s.last=12;s.aptitude.topicLevels={'c:4':{stars:3,best:3,attempts:3,bestTime:null,lastDay:'2026-01-02'},'c:5':{stars:4,best:4,attempts:1,bestTime:null,lastDay:'2026-01-02'}};s.dailySolved={'2026-01-01':2}});
 for(const merged of [mergeProfileStates(structuredClone(older),structuredClone(newer)),mergeProfileStates(structuredClone(newer),structuredClone(older))]){
  assert.deepEqual(merged.aptitude.bookmarks,{});assert.equal(merged.last,12);
  assert.deepEqual([merged.aptitude.topicLevels['c:4'].stars,merged.aptitude.topicLevels['c:4'].attempts,merged.aptitude.topicLevels['c:5'].stars],[5,3,4]);
  assert.equal(merged.dailySolved['2026-01-01'],4);
 }
}
{
 // Streak shields: one for each seven days played, three at most, and a shielded day is not a played day.
 const s={playedDays:{},shieldedDays:{},streakShields:0};
 for(let i=0;i<6;i++)assert.deepEqual(markDayPlayed(s,day(i)),{first:true,shield:false});
 assert.equal(daysToShield(s.playedDays,day(5),s.shieldedDays),1);
 assert.deepEqual(markDayPlayed(s,day(6)),{first:true,shield:true});
 assert.deepEqual(markDayPlayed(s,day(6)),{first:false,shield:false},'one per day');
 assert.equal(s.streakShields,1);
 markDayPlayed(s,day(8));assert.equal(s.streakShields,0,'the shield covers the missed day');assert.ok(s.shieldedDays[day(7)]);
 for(let i=9;i<14;i++)assert.equal(markDayPlayed(s,day(i)).shield,false);
 assert.equal(markDayPlayed(s,day(14)).shield,true,'counted from days played');
 for(let i=15;i<60;i++)markDayPlayed(s,day(i));
 assert.equal(s.streakShields,MAX_SHIELDS);assert.equal(SHIELD_EVERY,7);
 const broken={playedDays:Object.fromEntries([0,1,2,3,4,5].map(i=>[day(i),true])),shieldedDays:{},streakShields:0};
 assert.equal(markDayPlayed(broken,day(9)).shield,false,'a broken streak starts again');
}

/* ---------- Shared puzzles ---------- */
{
 let checked=0;
 for(const [world,list] of mechanics.entries())for(let mechanic=0;mechanic<list.length;mechanic++)for(const difficulty of [1,2,3]){
  const seed=(world*7919+mechanic*104729+difficulty*31)>>>0,sent=fresh(world,mechanic,difficulty,seed,campaign,{allowExpert:true});
  const c=parseShareCode(shareCode({world,mechanic,difficulty,seed}));
  assert.deepEqual(c,{kind:'puzzle',world,mechanic,difficulty,seed});
  assert.deepEqual(fresh(c.world,c.mechanic,c.difficulty,c.seed,campaign,{allowExpert:true}),sent,'same puzzle for '+[world,mechanic,difficulty]);
  checked++;
 }
 for(const [g,code] of [[{id:42,world:0,mechanic:3,seed:1},'level-42-3-0'],[{mechanic:'expert',seed:9},'exp-9'],[{mechanic:'daily-0',seed:5},'daily-0-5'],[{mechanic:'endless-7',seed:5},'endless-8-5'],[{mechanic:'workout-2',difficulty:3,seed:4294967295},'workout-2-3-4294967295']])
  assert.equal(shareCode(g),code);
 for(const bad of ['','lvl-0','lvl-1201','lvl-1-2','level-1','level-0-1-0','level-6001-1-0','level-1-1','daily-7-1','endless-0-1','endless-9-1','workout-3-1-1','workout-0-4-1','12-0-1-1','0-0-0-1','0-0-1-4294967296','0-0-1','a-b-c-d','undefined-0-1-2'])assert.equal(parseShareCode(bad),null,bad);
 assert.equal(shareCode({world:0,mechanic:undefined,difficulty:1,seed:1}),'');
 console.log(checked+' puzzle types reopen as the same puzzle.');
}

/* ---------- Lessons ---------- */
for(let grade=1;grade<=12;grade++){
 const player={age:String(grade+5),schoolClass:String(grade)},seen=new Map();
 for(const ch of curriculum(player))for(const q of new Set([...Object.values(ch.levels||{}).flat(),...(ch.bank||[])].map(q=>q.q))){
  assert.ok(!seen.has(q),'Class '+grade+' repeats “'+q+'” in '+seen.get(q)+' and '+ch.id);
  seen.set(q,ch.id);
 }
 assert.ok(pathLessons.some(l=>l.id==='class-'+grade+'-revision'));
}

/* ---------- The app itself, on a small stand-in page ---------- */
const nodes=new Map(),on={};
const listen=(type,fn)=>{(on[type]??=[]).push(fn)};
const fire=(type,ev={})=>{const e={preventDefault(){this.stopped=true},...ev};for(const fn of on[type]||[])fn(e);return e};
function element(selector){if(!nodes.has(selector))nodes.set(selector,{innerHTML:'',style:{},dataset:{},open:false,addEventListener:(type,fn)=>listen(selector+' '+type,fn),showModal(){this.open=true},close(){this.open=false}});return nodes.get(selector)}
globalThis.document={querySelector:element,addEventListener:listen,body:{classList:{toggle(){}}}};
let backButton;
globalThis.window={scrollTo(){},addEventListener:listen,Capacitor:{Plugins:{App:{addListener:(name,fn)=>{if(name==='backButton')backButton=fn},exitApp(){}}}}};
globalThis.matchMedia=()=>({matches:false});
const saved=new Map();globalThis.localStorage={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)};
globalThis.setInterval=()=>0;const realTimeout=globalThis.setTimeout;globalThis.setTimeout=fn=>{queueMicrotask(fn);return 0};
globalThis.fetch=async()=>({ok:true,json:async()=>campaign});
globalThis.location={hash:'',protocol:'http:',hostname:'localhost'};
const exam=buildDefaultState(today);
Object.assign(exam,{experience:'Beginner',profile:'learner'});Object.assign(exam.player,{name:'Asha',age:'22',prepGoal:'placement',prepTrack:'campus',onboardingDone:true,tourDone:true});
exam.settings.tutorial=false;
exam.mistakes={'3:0':{world:3,mechanic:0,count:2,lastDay:''},'3:2':{world:3,mechanic:2,count:1,lastDay:''}};
saved.set('mindfinity.v1',JSON.stringify(exam));
const source=fs.readFileSync(new URL('./dist/app.js',import.meta.url),'utf8').replace(/from '(.\/[^']+)'/g,(_,path)=>"from '"+new URL('./dist/'+path,import.meta.url).href+"'");
const api=await import('data:text/javascript;base64,'+Buffer.from(source+'\nexport {startGame,move,game,state,mode,page,action,home,configure,dialog,drillSession,dailyDate,currentHistorySnapshot,openSharedChallenge,campaignReady,lastWinSummary};').toString('base64'));
await api.campaignReady;await new Promise(r=>realTimeout(r,20));
const main=()=>element('#main').innerHTML,toastText=()=>element('#toast').textContent;
const shows=re=>assert.ok(re.test(main()),'the page should show '+re),hides=re=>assert.ok(!re.test(main()),'the page should not show '+re);
const closeDialog=()=>{if(api.dialog.open)api.dialog.close()};
{
 // Old exam mistakes listed as a puzzle type are cleared once; real ones stay.
 assert.deepEqual(Object.keys(api.state.mistakes),['3:2']);
 api.action('level:1');await new Promise(r=>realTimeout(r,20));
 assert.equal(api.game.puzzle.rule,'examQuestion');
 const right=api.game.puzzle.choices.indexOf(api.game.puzzle.answer[0]);
 await api.move('choice',(right+1)%4);
 assert.equal(Object.keys(api.state.reviewQueue).length,1);
 await api.move('choice',right);
 assert.ok(api.game.finished);
 assert.deepEqual(Object.keys(api.state.mistakes),['3:2'],'a missed exam question is not a puzzle mistake');
 assert.ok(!Object.keys(api.state.topicStats).some(k=>k.startsWith('mech:')));
}
{
 // Home shows the level that comes next.
 const pill=n=>new RegExp('data-act="continue"[^]*?class="playPill">Level '+n+'<');
 api.action('home');shows(pill(2));
 const stars=api.state.stars;
 api.state.stars={};api.state.last=1;api.action('home');shows(pill(1));
 api.state.stars=Object.fromEntries(Array.from({length:3600},(_,i)=>[i+1,3]));api.action('home');shows(pill('\\d+'));api.action('worlds');shows(/Replay Level \d+/);
 api.state.stars=stars;
 // The tour always has its targets, whatever Home was set to show.
 api.state.homeView='placement';api.action('replayTour');
 for(const act of ['continue','daily','endless'])shows(new RegExp('data-act="'+act+'"'));
 fire('change',{target:{id:'homeViewSelect',value:'topics'}});hides(/id="appTour"/);
 assert.equal(api.state.homeView,'topics');api.state.homeView='all';
}
{
 // Bank sets: locked ones are practice only, open ones are the real level.
 const id='prep-quant-campus',bank=chapterById(id).bank;
 const before=JSON.stringify([api.state.aptitude.levels,api.state.aptitude.topicLevels,api.state.aptitude.drills,api.state.aptitude.completed]);
 api.action('startPrepSet:'+id+':3');
 assert.equal(api.drillSession.kind,'practice_set');assert.equal(api.drillSession.questions[0].q,bank[15].q);
 while(!api.drillSession.finished){api.action('drillAns:'+api.drillSession.questions[api.drillSession.index].ans);api.action('drillNext')}
 assert.equal(api.drillSession.score,5);
 assert.equal(JSON.stringify([api.state.aptitude.levels,api.state.aptitude.topicLevels,api.state.aptitude.drills,api.state.aptitude.completed]),before,'practice passes no level');
 shows(new RegExp('data-act="startPrepSet:'+id+':3"'));hides(/class="drillStars"/);
 api.state.aptitude.topicLevels[id+':3']={stars:4,best:4,attempts:1,bestTime:null,lastDay:today};
 api.action('startPrepSet:'+id+':0');
 assert.deepEqual([api.drillSession.kind,api.drillSession.levelNum],['topic_level',4]);
 assert.equal(topicLevelsForChapter(chapterById(id))[3].questions[0].q,bank[0].q);
 const last=Math.ceil(bank.length/5)-1;
 api.action('startPrepSet:'+id+':'+last);assert.equal(api.drillSession.kind,'practice_set');assert.equal(api.drillSession.questions.length,bank.length-last*5);
}
{
 // Settings: a wrong age changes nothing, typing changes nothing, a valid age is saved.
 api.action('setSub:profile');
 const age=element('#learnerAge'),type=v=>{age.value=v;fire('input',{target:Object.assign(age,{id:'learnerAge'})})},commit=()=>fire('change',{target:age});
 let error='';age.insertAdjacentHTML=(_,h)=>{error=h};
 for(const bad of ['200','','2','12.5']){type(bad);commit();assert.equal(String(api.state.player.age),'22',bad);assert.equal(api.state.player.prepTrack,'campus');assert.match(error,/role="alert"/);assert.match(error,/still saved as 22/);error='';}
 type('4');type('45');assert.equal(String(api.state.player.age),'22');
 type('2');type('24');commit();assert.equal(String(api.state.player.age),'24');assert.equal(api.state.player.prepTrack,'campus');
 type('14');commit();assert.deepEqual([String(api.state.player.age),api.state.player.schoolClass,api.state.player.prepGoal],['14','9','']);
 type('24');commit();assert.match(toastText(),/choose what you are preparing for/);
 Object.assign(api.state.player,{prepGoal:'placement',prepTrack:'campus'});nodes.delete('#learnerAge');
}
{
 // The message after an exam date is saved.
 for(const [n,text] of [[0,/today/],[1,/^1 day to go/],[2,/^2 days to go/]]){
  const d=new Date();d.setDate(d.getDate()+n);
  api.action('examDate');element('#examDateInput').value=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  api.action('examDateSave');assert.match(toastText(),text);
 }
}
{
 // The phone's Back button on a message away from a puzzle only closes the message.
 api.startGame('practice',{world:0,mechanic:0,difficulty:1,seed:7,puzzle:fresh(0,0,1,7,campaign)});
 api.game.finished=true;
 element('#momentBox').close(); // A badge won above is on the screen; Back closes that first.
 api.action('achievements');api.action('backupRestore');assert.ok(api.dialog.open);
 backButton();assert.ok(!api.dialog.open);assert.equal(api.page,'achievements');
 api.action('backupRestore');fire('#dialog cancel');assert.ok(!api.dialog.open);assert.equal(api.page,'achievements');
 // Over a puzzle it carries on with the puzzle.
 api.startGame('practice',{world:0,mechanic:0,difficulty:1,seed:7,puzzle:fresh(0,0,1,7,campaign)});
 api.action('pause');assert.ok(api.game.paused);backButton();assert.ok(!api.dialog.open);assert.ok(!api.game.paused);assert.equal(api.page,'game');
}
{
 // Back and Forward: the right setup page returns, and a puzzle can still be played.
 api.action('daily');const daily=api.currentHistorySnapshot();assert.equal(daily.setupMode,'daily');
 api.action('endless');assert.equal(api.mode,'endless');
 fire('popstate',{state:daily});assert.equal(api.mode,'daily');shows(/Today’s puzzle|Play today’s puzzle/);
 api.startGame('practice',{world:0,mechanic:0,difficulty:1,seed:7,puzzle:fresh(0,0,1,7,campaign)});
 const g=api.game,snap=api.currentHistorySnapshot();
 fire('popstate',{state:{page:'worlds',world:0}});assert.equal(api.page,'worlds');
 fire('popstate',{state:snap});
 assert.equal(api.page,'game');assert.equal(api.game,g);assert.equal(g.paused,false,'moves are accepted again');
 api.action('toggleRoughSheet');api.action('toggleRoughSheet');
 // An older day played from the calendar does not become today's puzzle.
 api.action('daily');api.action('playDay:'+day(0,'2026-02-02'));assert.equal(api.game.date,'2026-02-02');
 fire('popstate',{state:daily});api.action('begin');assert.equal(api.game.date,today);
}
{
 // Singular and plural in the restore message.
 api.state.stars={1:3};
 element('#backupFile').files=[];element('#backupText').value=createBackup(api.state);
 api.action('backupCheck');await new Promise(r=>realTimeout(r,20));
 assert.match(api.dialog.innerHTML,/with 1 level[,.]/);assert.doesNotMatch(api.dialog.innerHTML,/1 levels/);closeDialog();
}
{
 // A shared code opens the exact puzzle, and one that is not ours says so.
 const seed=12345,sent=fresh(3,1,3,seed,campaign,{allowExpert:true});
 location.hash='#c='+shareCode({world:3,mechanic:1,difficulty:3,seed});api.openSharedChallenge();
 assert.deepEqual(api.game.puzzle.tiles,sent.tiles);assert.deepEqual(api.game.puzzle.answer,sent.answer);
 assert.equal(shareCode(api.game),location.hash.slice(3),'and it can be shared on');
 api.action('home');location.hash='#c=9-99-3-1';api.openSharedChallenge();assert.match(toastText(),/could not be opened/);assert.equal(api.page,'home');
}
console.log('All regression checks passed.');
