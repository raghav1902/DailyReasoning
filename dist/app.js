import {MIN_LEARNER_AGE,MAX_LEARNER_AGE,learnerAge,learningPath,learningFields,studyChoices,sanitizeStudySelection,isValidGoalForAge,allowedClassRange} from './learning-paths.js';
import {dnaSkills,ensureDna,analyzeDna,renderDnaRadar,strengthReason,topMistakes,recordAptitudeDrill,skillForWorld} from './dna.js';
import {appConfig,missingReleaseFields,readRuntimeAppInfo} from './config.js';
import {showRewardedAd,shouldTriggerInterstitial,showInterstitialAd,purchasePlacementPro,isRewardedAdAvailable,isBillingAvailable,HINT_AD_REWARD} from './ads.js';
import {chapterPassScore,buildDefaultState,migrateState,syncActiveIntoRegistry,rankTitleFor,ageGroups,profiles,ageFromDob,ageGroupFromAge,effectiveReminderTime,applyProfilePreset,validatePlayerName,recordOfflineMutation,acknowledgeOfflineQueue,mergeProfileStates} from './profiles.js';
import {renderSettingsView,subpageTitles} from './settings-ui.js';
import {aptitudePillars,curriculum,levelTiers,chapterById,recommendedChapterForSkill,levelKey,ensureAptitudeState,isLevelUnlocked,starsForDrill,aptitudeSummary,aptitudeSkillBreakdown,chapterDiagram,buildChapterQuiz,buildLevelDrill,buildChapterDrill,buildMixedAptitudeQuiz,topicLevelStars,topicLevelsForChapter,topicLevelRecord,isTopicLevelUnlocked,topicProgressSummary} from './aptitude.js';
import {isAdultPrepLearner,isAdultExamMode,allowedMechanicsForWorld,mapMechanicForPlayer,worldPrepSummary,getAdultWorldLevelOverride,resolveOriginMeta,formatOriginBadge} from './world-data.js';
import {buildNotificationPlan} from './notifications.js';
import {streakInfo,reconcileStreakShields,canRecoverStreak,MAX_SHIELDS} from './streak.js';
import {ruleText,equalJumpExample} from './rules.js';
import {MAX_MISTAKES,supportsNotes,nextHole,computeElapsed,createGameSession,buildSessionSnapshot,computeHint,applyBoardMove,completeGame,sampleSolution} from './controller.js';
import {worlds,categories,tints,worldIcons,icon} from './ui.js';
import {mechanics,fresh,hash,levelPlan} from './engine.js';
import {dailyPuzzle,workoutPuzzle,endlessSpecial} from './expert.js';
import {track,detectPlatformContext,setDebug as setAnalyticsDebug,getEvents as getAnalyticsEvents,clearEvents as clearAnalyticsEvents,computeActivityBuckets,cohortRetentionDay,computeFunnelConversion,computeFeatureAdoption} from './analytics.js';
import {questionKey,validateRuntimeQuestion,recordTopicAttempt,getWeakTopics,isQuestionBookmarked,toggleQuestionBookmark,listBookmarkedQuestions,enqueueMissedQuestion,resolveReviewedQuestion,listReviewQueue,buildReviewQueueDrill,buildBookmarkDrill,buildWeakTopicDrill,computeSessionDiagnostics} from './learning-engine.js';
import {PLACEMENT_PACKS,placementPackById,hasPackAccess,isQuestionFreePreview,buildPlacementDrill,unlockPackWithAd,unlockPlacementPro} from './placement-packs.js';
import {roughSheetHtml,redrawRoughCanvas,initRoughCanvas} from './rough-sheet.js';
const bootStartMs=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
const $=s=>document.querySelector(s), main=$('#main'),dialog=$('#dialog');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(a,t,i='',c='secondary')=>'<button class="'+c+'" data-act="'+a+'"'+(!t&&i==='back'?' aria-label="Go back"':'')+'>'+(i?icon(i):'')+t+'</button>';
const themes=[{id:'classic'},{id:'midnight'}];
const avatars=['stars','castle','tree','crown','bulb','shapes'];
const dateKey=(date=new Date())=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
const defaultReduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const defaults=buildDefaultState(dateKey(),defaultReduced);
let state=migrateState(null,dateKey(),defaultReduced);
try{
 const rawSaved=localStorage.getItem('mindfinity.v1');
 if(rawSaved){
  const old=JSON.parse(rawSaved);
  state=migrateState(old,dateKey(),defaultReduced);
 }
}catch{
 try{
  const rawCorrupt=localStorage.getItem('mindfinity.v1');
  if(rawCorrupt)localStorage.setItem('mindfinity.v1.corrupt_backup',rawCorrupt.slice(0,20000));
  localStorage.removeItem('mindfinity.v1');
 }catch{}
 track('app_error',{error_type:'storage_error',source:'boot_parse',fatal:false});
}
state.analyticsMeta??={firstOpenAt:0,firstLearningAt:0,onboardStartedAt:0,sessionCount:0,debug:false};
const isColdStart=!state.analyticsMeta.firstOpenAt;
if(!state.analyticsMeta.firstOpenAt)state.analyticsMeta.firstOpenAt=Date.now();
state.analyticsMeta.sessionCount=(state.analyticsMeta.sessionCount||0)+1;
setAnalyticsDebug(Boolean(state.analyticsMeta.debug));
const initialShieldsUsed=reconcileStreakShields(state,dateKey());
if(initialShieldsUsed>0){
 track('streak_updated',{streak_days:streakInfo(state.playedDays,dateKey(),state.shieldedDays).current,status:'shielded'});
 try{localStorage.setItem('mindfinity.v1',JSON.stringify(state))}catch{}
}
let page='home',settingsSub=null,world=0,mapFilter=-1,placementFilter='all',placementExamMode=false,homeTopicId='',drillTimerId=null,applyingHistory=false,lastHistoryKey='',mode='adventure',game=null,returnGame=null,setup={world:0,mechanic:0,difficulty:1,timed:false,guided:true},campaign=[],campaignLoadFailed=false,audioCtx,flashes=0,toastTimeout,storageOK=true,dnaShowBaseline=false,wakeLockRef=null,wrongFlash=false,wrongTimer=null,tourStep=0,tourActive=false,starterWalkthrough=false,onboardStep=0,prevOnboardStep=0,onboardCelebrating=false,celebrateTimer=null,learnTab='chapters',learnPillar='all',activeChapterId=null,drillSession=null,onboardErrors={};
let pendingViewAnim='',lastLearnView={tab:null,pillar:null},chapterAnimDir='in',settingsAnimDir='',justCompletedChapterId=null,drillRenderState={session:null,index:-1,revealed:false,finished:false};
const clampRatio=p=>Math.max(0,Math.min(1,Number(p||0)/100)).toFixed(3);
const progStyle=(pct,fromPct=0,extra='')=>'--prog:'+clampRatio(pct)+';--prog-from:'+clampRatio(fromPct)+';'+extra;
const consumeViewAnim=()=>{const c=pendingViewAnim;pendingViewAnim='';return c};
let runtimeInfoCache={name:appConfig.appName,id:appConfig.packageId,version:appConfig.fallbackVersion,build:appConfig.fallbackBuild,platform:'Web / PWA',dynamic:false},lastWinSummary=null,pendingInterstitial=false,interstitialLoading=false,parentalGate=null;
const asyncLocks=new Set();
const isKidsMode=()=>state.profile==='kids'||state.player?.ageGroup==='kids';
const total=()=>Object.keys(state.stars).length,unlocked=()=>Math.min(1200,total()+1),starCount=()=>Object.values(state.stars).reduce((a,b)=>a+b,0);
const completeIn=w=>Object.keys(state.stars).filter(i=>Math.floor((i-1)/100)===w).length;
function save(mutationKind='state_save'){
 try{
  recordOfflineMutation(state,mutationKind);
  if(typeof navigator==='undefined'||navigator.onLine!==false)acknowledgeOfflineQueue(state);
  syncActiveIntoRegistry(state,dateKey(),defaultReduced);
  localStorage.setItem('mindfinity.v1',JSON.stringify(state));
  storageOK=true;
 }catch{
  storageOK=false;
  track('app_error',{error_type:'storage_error',source:'save',fatal:false});
  toast('Browser storage is full. Export your progress in Settings.');
 }
 style();
}
function markFirstLearningAction(actionType,modeNameStr=''){
 if(!state.analyticsMeta)state.analyticsMeta={firstOpenAt:Date.now(),firstLearningAt:0,onboardStartedAt:0,sessionCount:1,debug:false};
 if(state.analyticsMeta.firstLearningAt)return;
 state.analyticsMeta.firstLearningAt=Date.now();
 track('first_learning_action',{action_type:actionType,mode:String(modeNameStr||actionType).slice(0,32),time_since_open_ms:Math.max(0,Date.now()-(state.analyticsMeta.firstOpenAt||Date.now()))});
}
function toast(t){const el=$('#toast');if(!el)return;el.textContent=t;el.style.display='block';if(el.classList){el.classList.remove('show');void el.offsetWidth;el.classList.add('show')}clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>{el.style.display='none';el.classList?.remove('show')},3000)}
const statusColors={classic:'#fffdf7',midnight:'#141917'};
const capPlugins=()=>typeof window!=='undefined'?window.Capacitor?.Plugins:null;
function effectiveTheme(){
 const app=state.settings.appearance||'light';
 if(app==='dark')return 'midnight';
 if(app==='system'&&matchMedia('(prefers-color-scheme: dark)').matches)return 'midnight';
 return 'classic';
}
async function syncWakeLock(){
 try{
  const want=!!state.settings.keepAwake&&page==='game'&&game&&!game.paused&&!game.finished&&typeof document!=='undefined'&&!document.hidden;
  if(want&&!wakeLockRef&&typeof navigator!=='undefined'&&navigator.wakeLock?.request){
   wakeLockRef=await navigator.wakeLock.request('screen').catch(()=>null);
   wakeLockRef?.addEventListener?.('release',()=>{wakeLockRef=null});
  }else if(!want&&wakeLockRef){
   await wakeLockRef.release().catch(()=>{});wakeLockRef=null;
  }
 }catch{}
}
function buildAppNotifPlan(now=new Date()){
 const focusIdx=Number.isFinite(Number(state.player?.focusWorld))?Number(state.player.focusWorld):0;
 const hardest=topMistakes(state,1)[0];
 return buildNotificationPlan({
  state,
  todaySolved:!!state.playedDays?.[dateKey(now)],
  streakCount:streakInfo(state.playedDays,dateKey(now),state.shieldedDays).current,
  focusName:categories[focusIdx]||categories[0],
  hardestMech:hardest?mechanics[hardest.world]?.[hardest.mechanic]||'':'',
  rank:rankTitleFor(total()),
  now
 });
}
function isQuietHoursNow(s,now=new Date()){
 if(!s?.quietEnabled)return false;
 const toMin=v=>{const [h,m]=String(v||'00:00').split(':').map(Number);return (h||0)*60+(m||0);};
 const cur=now.getHours()*60+now.getMinutes(),qs=toMin(s.quietStart||'22:00'),qe=toMin(s.quietEnd||'07:00');
 return qs<=qe?(cur>=qs&&cur<qe):(cur>=qs||cur<qe);
}
async function syncNotifications(notifyUser=false,{isTest=false}={}){
 const s=state.settings,ln=capPlugins()?.LocalNotifications,plan=buildAppNotifPlan(),inQuietNow=isQuietHoursNow(s);
 if(!ln){
  if(notifyUser){
   if(!plan.previews.length){toast('All reminders are off.');return}
   const p=plan.previews[0];
   if(isTest){
    const showWebNotif=()=>{try{if(typeof Notification!=='undefined'&&Notification.permission==='granted')new Notification(p.title,{body:p.body});}catch{}};
    if(typeof Notification!=='undefined'&&Notification.permission==='default'){
     Notification.requestPermission().then(perm=>{
      track('notification_permission_changed',{permission:perm==='default'?'prompt':perm,channel:'web'});
      if(perm==='granted')showWebNotif();
     }).catch(()=>{});
    }else showWebNotif();
    toast('Test reminder: '+p.title+' — '+p.body+(inQuietNow?' (Quiet Hours active)':''));
   }else{
    toast('Reminders updated'+(plan.shifted?' (Quiet Hours applied: '+plan.effectiveTime+').':' for '+plan.effectiveTime+'.'));
   }
  }
  return;
 }
 try{
  await ln.cancel({notifications:[{id:101},{id:102},{id:103},{id:104},{id:105}]}).catch(()=>{});
  if(!plan.notifications.length&&!isTest){if(notifyUser)toast('All reminders are off.');return}
  const perm=await ln.checkPermissions();
  if(perm.display!=='granted'){
   const req=await ln.requestPermissions();
   track('notification_permission_changed',{permission:req.display==='granted'?'granted':'denied',channel:'android_local'});
   if(req.display!=='granted'){if(notifyUser)toast('Notification permission was declined.');return}
  }
  if(plan.notifications.length)await ln.schedule({notifications:plan.notifications});
  if(isTest&&plan.previews.length){
   const p=plan.previews[0];
   await ln.schedule({notifications:[{id:105,title:p.title,body:p.body,schedule:{at:new Date(Date.now()+1500),isExactNotification:false}}]});
   if(notifyUser)toast('Test reminder sent: '+p.title+(inQuietNow?' (Quiet Hours active)':'.'));
  }else if(notifyUser){
   toast('Scheduled '+plan.notifications.length+' smart reminder'+(plan.notifications.length>1?'s':'')+(plan.shifted?' (Quiet Hours applied).':'.'));
  }
 }catch{}
}
let lastStyleSig='';
function style(){
 const s=state.settings,eff=effectiveTheme();
 const inGameFlag=page==='game'||page==='drill';
 const inOnbFlag=page==='home'&&(needsOnboarding()||onboardCelebrating);
 const scaleVal=String(s.fontScale||(s.largeText?1.15:1));
 const sig=[!!s.reduced,!!s.high,!!s.symbols,!!s.largeText,!!s.largeTargets,s.colorVision||'',inGameFlag,inOnbFlag,scaleVal,eff].join('|');
 if(sig===lastStyleSig){syncWakeLock();return;}
 lastStyleSig=sig;
 document.body.classList.toggle('reduced',!!s.reduced);
 document.body.classList.toggle('high',!!s.high);
 document.body.classList.toggle('symbols',!!s.symbols);
 document.body.classList.toggle('largeText',!!s.largeText);
 document.body.classList.toggle('largeTargets',!!s.largeTargets);
 document.body.classList.toggle('cv-deut',s.colorVision==='deut');
 document.body.classList.toggle('cv-trit',s.colorVision==='trit');
 document.body.classList.toggle('inGame',inGameFlag);
 document.body.classList.toggle('inOnboarding',inOnbFlag);
 document.documentElement?.style?.setProperty?.('--fontScale',scaleVal);
 for(const t of themes)document.body.classList.toggle('theme-'+t.id,eff===t.id);
 $('meta[name="theme-color"]')?.setAttribute?.('content',statusColors[eff]||'#244e3d');
 const st=capPlugins()?.StatusBar;
 if(st){const dark=eff==='midnight';st.setStyle({style:dark?'DARK':'LIGHT'}).catch(()=>{});st.setBackgroundColor({color:statusColors[eff]||'#ffffff'}).catch(()=>{})}
 syncWakeLock();
}
function applyProfile(id){
 if(applyProfilePreset(state,id))save();
}
function speak(text){
 if(!state.settings.tts||typeof window==='undefined'||!('speechSynthesis' in window))return;
 try{window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=Number(state.settings.ttsRate||(state.profile==='elder'?.92:1));window.speechSynthesis.speak(u)}catch{}
}
function vibrate(pattern){if(!state.settings.haptics)return;const hap=capPlugins()?.Haptics;if(hap)hap.impact({style:Array.isArray(pattern)?'MEDIUM':'LIGHT'}).catch(()=>{});if(typeof navigator!=='undefined'&&typeof navigator.vibrate==='function'&&(typeof navigator.userActivation!=='object'||navigator.userActivation.hasBeenActive)){try{navigator.vibrate(pattern)}catch{}}}
const worldRoots=[261.6,293.7,329.6,349.2,392.0,440.0,493.9,523.3,587.3,659.3];
const scaleRatios=[1,9/8,5/4,3/2,5/3,2];
function worldTone(step=0,len=.08,type='sine'){const root=worldRoots[(game?.world??0)%worldRoots.length];tone(root*scaleRatios[Math.abs(step)%scaleRatios.length],len,type)}
let sfxBus=null,tapNoiseBuf=null;
function ensureAudio(){
 if(typeof AudioContext==='undefined')return null;
 audioCtx??=new AudioContext();
 if(!sfxBus){
  const comp=audioCtx.createDynamicsCompressor();
  comp.threshold.value=-14;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=.002;comp.release.value=.06;
  const master=audioCtx.createGain();master.gain.value=.92;
  comp.connect(master).connect(audioCtx.destination);
  sfxBus=comp;
 }
 return audioCtx;
}
function withSfx(fn){
 const s=state.settings;
 if(s.mute||!s.effects||s.effectsVolume<=0)return;
 try{
  const ctx=ensureAudio();if(!ctx)return;
  if(ctx.state==='suspended')ctx.resume().then(()=>fn(ctx,ctx.currentTime+.002)).catch(()=>{});
  else fn(ctx,ctx.currentTime+.001);
 }catch{}
}
function ensureTapNoise(ctx){
 if(tapNoiseBuf&&tapNoiseBuf.sampleRate===ctx.sampleRate)return tapNoiseBuf;
 const len=Math.max(1,Math.floor(ctx.sampleRate*.012));
 tapNoiseBuf=ctx.createBuffer(1,len,ctx.sampleRate);
 const ch=tapNoiseBuf.getChannelData(0),rise=Math.max(1,Math.floor(ctx.sampleRate*.0008));
 for(let i=0;i<len;i++){
  const env=i<rise?.5-.5*Math.cos((Math.PI*i)/rise):Math.exp(-(i-rise)/(len*.2));
  ch[i]=(Math.random()*2-1)*env;
 }
 return tapNoiseBuf;
}
function uiTap(kind='ui'){
 vibrate(kind==='tile'?4:6);
 withSfx((ctx,now)=>{
  const vol=Math.pow(Math.max(0,Math.min(100,state.settings.effectsVolume))/100,1.35);
  const peak=vol*(kind==='tile'?.105:.13);
  if(peak<=.0005)return;
  const jitter=1+(Math.random()-.5)*.05;
  const f0=(kind==='tile'?580:420)*jitter,f1=(kind==='tile'?250:175)*jitter;
  const bodyDur=kind==='tile'?.022:.028;
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=kind==='tile'?2800:2400;lp.connect(sfxBus);
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type='sine';o.frequency.setValueAtTime(f0,now);o.frequency.exponentialRampToValueAtTime(f1,now+(kind==='tile'?.012:.015));
  g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(peak,now+.0014);g.gain.exponentialRampToValueAtTime(.0001,now+bodyDur);
  o.connect(g).connect(lp);o.start(now);o.stop(now+bodyDur+.003);
  const src=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),ng=ctx.createGain();
  src.buffer=ensureTapNoise(ctx);bp.type='bandpass';bp.frequency.value=(kind==='tile'?3000:2300)*jitter;bp.Q.value=1.35;
  ng.gain.setValueAtTime(.0001,now);ng.gain.linearRampToValueAtTime(peak*.26,now+.001);ng.gain.exponentialRampToValueAtTime(.0001,now+.011);
  src.connect(bp).connect(ng).connect(sfxBus);src.start(now);src.stop(now+.013);
 });
}
function tone(f=420,length=.07,type='sine'){
 const s=state.settings;
 if(s.mute||!s.effects)return;
 const v=s.effectsVolume;
 if(v<=0)return;
 try{
  const ctx=ensureAudio();if(!ctx)return;
  const play=(now)=>{
   const vol=Math.pow(Math.max(0,Math.min(100,v))/100,1.35);
   const peak=Math.max(.0002,vol*.13);
   const flt=ctx.createBiquadFilter();flt.type='lowpass';flt.frequency.value=type==='triangle'?560:2200;flt.connect(sfxBus);
   const o=ctx.createOscillator(),g=ctx.createGain();
   o.type=type;o.frequency.setValueAtTime(f*1.008,now);o.frequency.exponentialRampToValueAtTime(Math.max(40,f),now+.018);
   g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(peak,now+.004);g.gain.exponentialRampToValueAtTime(.0001,now+length);
   o.connect(g).connect(flt);o.start(now);o.stop(now+length+.004);
   if(type==='sine'){
    const h=ctx.createOscillator(),hg=ctx.createGain();
    h.type='sine';h.frequency.setValueAtTime(f*2,now);
    hg.gain.setValueAtTime(.0001,now);hg.gain.linearRampToValueAtTime(peak*.14,now+.003);hg.gain.exponentialRampToValueAtTime(.0001,now+length*.55);
    h.connect(hg).connect(flt);h.start(now);h.stop(now+length*.6);
   }
  };
  if(ctx.state==='suspended')ctx.resume().then(()=>play(ctx.currentTime+.002)).catch(()=>{});
  else play(ctx.currentTime+.001);
 }catch{}
}
function errThud(){
 withSfx((ctx,now)=>{
  const vol=Math.pow(Math.max(0,Math.min(100,state.settings.effectsVolume))/100,1.35);
  const peak=Math.max(.0002,vol*.12);
  const flt=ctx.createBiquadFilter();flt.type='lowpass';flt.frequency.value=360;flt.connect(sfxBus);
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type='triangle';o.frequency.setValueAtTime(145,now);o.frequency.exponentialRampToValueAtTime(72,now+.095);
  g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(peak,now+.004);g.gain.exponentialRampToValueAtTime(.0001,now+.11);
  o.connect(g).connect(flt);o.start(now);o.stop(now+.115);
 });
}
function sfxCue(kind,detail=0){
 if(kind==='tap'){uiTap('tile');return;}
 if(kind==='correct'){tone(587,.09);vibrate(10);return;}
 if(kind==='streak'){
  const base=587*Math.min(1.35,1+(Math.max(2,detail)-2)*.06);
  tone(base,.07);setTimeout(()=>tone(base*1.25,.1),65);vibrate([8,18,12]);return;
 }
 if(kind==='wrong'){errThud();vibrate([16,24,16]);return;}
 if(kind==='complete'){
  if(detail){tone(523,.1);setTimeout(()=>tone(659,.12),90);setTimeout(()=>tone(784,.2),180);vibrate([12,24,18]);}
  else{tone(440,.09);setTimeout(()=>tone(523,.14),95);vibrate(12);}
 }
}
const experiences=['Beginner','Intermediate','Pro'],expText=["I'm new to brain puzzles.","I have played puzzle games before.","I love challenging brain puzzles."];
const experienceOptions=(current,includeBlank=false)=>(includeBlank?'<option value="" '+(!current?'selected':'')+'>Select skill level…</option>':'')+experiences.map((x,i)=>'<option value="'+x+'" '+(current===x?'selected':'')+'>'+x+' — '+expText[i].replace(/\.$/,'')+'</option>').join('');
function setExperience(value){state.experience=value;state.settings.tutorial=value!=='Pro'&&value!=='Skip';save()}
const playStreak=()=>{if(reconcileStreakShields(state,dateKey())>0)save();return streakInfo(state.playedDays,dateKey(),state.shieldedDays);};
const badges=[
 ['Three in a Row','Finish a puzzle on three consecutive days.',3,()=>playStreak().best,'calendar'],
 ['Weekly Regular','Finish a puzzle on seven consecutive days.',7,()=>playStreak().best,'calendar'],
 ['Monthly Master','Reach a 30-day play streak.',30,()=>playStreak().best,'crown'],
 ['Daily Devotee','Complete 7 daily challenges.',7,()=>Object.keys(state.days||{}).length,'calendar'],
 ['Aptitude Ace','Clear 10 aptitude levels.',10,()=>aptitudeSummary(state).levelsCleared,'book'],
 ['First Step','Finish your first campaign level.',1,total,'flag'],['Practice Regular','Solve 10 practice puzzles.',10,()=>state.practice,'bulb'],['Perfect Start','Earn 10 three-star ratings.',10,()=>Object.values(state.stars).filter(x=>x===3).length,'stars'],['Numbers Clear','Complete all 100 Numbers levels.',100,()=>completeIn(0),'castle'],['Recall Clear','Complete all 100 Recall levels.',100,()=>completeIn(4),'tree'],['Lexicon Clear','Complete all 100 Lexicon levels.',100,()=>completeIn(10),'book'],['Focus Clear','Complete all 100 Focus levels.',100,()=>completeIn(11),'clock'],['No Help Needed','Solve 10 campaign levels without hints.',10,()=>Object.keys(state.clean).length,'bulb'],['Halfway There','Complete 600 campaign levels.',600,total,'award'],['All Worlds Clear','Finish all 12 worlds.',1200,total,'map'],['Mastermind','Earn every campaign star.',3600,starCount,'crown']];
function syncBadges(){
 const earned=[];
 for(const [name,,goal,value] of badges){
  if(value()>=goal&&!state.badges[name]){state.badges[name]=true;earned.push(name)}
 }
 return earned;
}
function nav(){
 const tab=page==='worlds'?'worlds':(page==='learn'||page==='chapter'||page==='drill')?'learn':page==='achievements'?'achievements':page==='settings'?'settings':'home';
 $('nav').innerHTML=[['home','Home','home'],['learn','Lessons','book'],['worlds',isAdultExamMode(state)?'Aptitude':'Logic Lab','map'],['achievements','Progress','award'],['settings','Settings','gear']].map(([a,t,i])=>btn(a,t,i,tab===a?'active':'')).join('');
 $('nav').querySelector?.('.active')?.setAttribute('aria-current','page');
 const bw=$('.brandWrap');
 if(page==='game'&&game){
  const label=game.id?'Level '+game.id:game.mechanic==='expert'?'Expert Cross Sums':game.mode==='workout'?'Workout '+(game.workoutStep+1)+'/3':game.mode==='endless'?'Endless · Round '+endlessRound:game.mode==='daily'?'Daily · '+dateKey().slice(5):modeName(game.mode);
  if(bw)bw.innerHTML=btn('back','','back','iconBtn')+'<span class="topTitle" title="'+esc(label)+'">'+esc(label)+'</span>';
  $('.tools').innerHTML=(game.timed&&state.settings.showTimer?'<span id="timer" class="pill">'+timeText()+'</span>':'')+(state.settings.tts?tool('speak','Read puzzle aloud','sound'):'')+tool('rules','Puzzle rules','book')+tool('pause','Pause game','pause');
 }else if(page==='chapter'){
  const ch=chapterById(activeChapterId);
  if(bw)bw.innerHTML=btn('learn','','back','iconBtn')+'<span class="topTitle" title="'+esc(ch.title)+'">'+esc(ch.title)+'</span>';
  $('.tools').innerHTML=stats();
 }else if(page==='drill'&&drillSession){
  const label=drillSession.kind==='mixed'?'Mixed Quiz':drillSession.kind==='weak_drill'?'Weak-Topic Drill':drillSession.kind==='review_queue'?'Mistake Review':drillSession.kind==='bookmark_drill'?'Saved Questions':(drillSession.kind==='placement_pack'||drillSession.kind==='topic_level')?drillSession.title:chapterById(drillSession.chapterId).title+(drillSession.kind==='assessment'?' · Quiz':' · L'+drillSession.tier);
  const backAct=drillSession.kind==='placement_pack'?'placementHub':['mixed','weak_drill','review_queue','bookmark_drill'].includes(drillSession.kind)?'learn':'chapter:'+drillSession.chapterId;
  if(bw)bw.innerHTML=btn(backAct,'','back','iconBtn')+'<span class="topTitle" title="'+esc(label)+'">'+esc(label)+'</span>';
  $('.tools').innerHTML=(drillSession.timed&&!drillSession.finished&&state.settings.showTimer?'<span id="drillTimer" class="pill">'+drillTimeText()+'</span>':'')+stats();
 }else if(page==='setup'&&mode!=='daily'){
  if(bw)bw.innerHTML=btn('home','','back','iconBtn')+'<span class="topTitle" title="'+esc(modeName(mode))+'">'+esc(modeName(mode))+'</span>';
  $('.tools').innerHTML=stats();
 }else if(page==='settings'&&settingsSub){
  const subLbl=subpageTitles[settingsSub]||'Settings';
  if(bw)bw.innerHTML=btn('settingsBack','','back','iconBtn')+'<span class="topTitle" title="'+esc(subLbl)+'">'+esc(subLbl)+'</span>';
  $('.tools').innerHTML='';
 }else if(page==='home'&&(needsOnboarding()||onboardCelebrating)){
  if(bw)bw.innerHTML='<span class="brand"><img src="./icon.svg" alt=""><span class="brandWordmark"><span class="brandDaily">Daily</span><span class="brandReasoning">Reasoning</span></span></span>';
  $('.tools').innerHTML='';
 }else{
  if(bw)bw.innerHTML='<button class="brand" data-act="home" aria-label="DailyReasoning home"><img src="./icon.svg" alt=""><span class="brandWordmark"><span class="brandDaily">Daily</span><span class="brandReasoning">Reasoning</span></span></button>';
  const pName=(state.player?.name||'').trim()||'Profile';
  const pInit=esc(pName.charAt(0).toUpperCase());
  const acctBtn='<button class="iconBtn accountCircleBtn" data-act="openAccountMenu" aria-label="Profile and account menu" title="'+esc(pName)+' · Profile &amp; Log out"><span class="accountAvatar" aria-hidden="true">'+pInit+'</span></button>';
  $('.tools').innerHTML=stats()+acctBtn;
 }
}
function tool(a,label,i){return '<button class="iconBtn" data-act="'+a+'" title="'+label+'" aria-label="'+label+'">'+icon(i)+'</button>'}
function currentHistorySnapshot(){
 return {
  page,
  settingsSub:page==='settings'?(settingsSub||null):null,
  activeChapterId:page==='chapter'||page==='drill'?(activeChapterId||null):null,
  learnTab:page==='learn'?learnTab:'chapters',
  learnPillar:page==='learn'?learnPillar:'all',
  world,
  placementFilter,
  fromPlacement:drillSession?.kind==='placement_pack'
 };
}
function syncHistoryView(){
 if(applyingHistory||typeof history==='undefined'||typeof history.pushState!=='function')return;
 const snap=currentHistorySnapshot();
 const key=JSON.stringify(snap);
 if(key===lastHistoryKey)return;
 const isInitial=!lastHistoryKey;
 lastHistoryKey=key;
 try{
  if(isInitial)history.replaceState(snap,'');
  else history.pushState(snap,'');
 }catch{}
}
function screen(name){const changed=page!==name;if(changed){clearTimeout(toastTimeout);const el=$('#toast');if(el){el.style.display='none';el.classList?.remove('show')}pendingViewAnim='viewEnter'}else pendingViewAnim='';if(name!=='drill'){stopDrillTimer();drillRenderState={session:null,index:-1,revealed:false,finished:false};}if(name!=='learn')lastLearnView={tab:null,pillar:null};page=name;flashes++;if(name!=='game'&&main.dataset)main.dataset.gameSig='';if(name!=='settings'){settingsSub=null;settingsAnimDir=''}style();nav();window.scrollTo(0,0);if(dialog.open)dialog.close();queueMicrotask(syncHistoryView);}
function stats(){return '<div class="stats"><span class="pill" title="Total stars">'+icon('star')+starCount()+'</span></div>'}
function todayWorkout(){const k=dateKey();return state.workout?.[k]||{done:0,bonus:false}}
function needsOnboarding(){
 const pl=state.player;
 return !state.experience||(!pl?.onboardingDone&&!pl?.name&&!pl?.dob&&!total());
}
function captureOnboardingInputs(){
 state.player??={...defaults.player};
 const nameEl=$('#playerName');
 if(nameEl&&typeof nameEl.value==='string')state.player.name=nameEl.value.trim().slice(0,24);
 if($('#learnerAge')) captureStudyFields();
 const profEl=$('#playerProfession');if(profEl&&profEl.value!=null)state.player.profession=profEl.value;
 const goalEl=$('#learningGoal');if(goalEl&&goalEl.value)state.player.learningGoal=goalEl.value;
 const selectedTopic=$('#firstTopic')?.value;
 if(selectedTopic && curriculum(state.player).some(ch=>ch.id===selectedTopic))state.player.firstTopic=selectedTopic;
 const favEl=$('#favCategory');if(favEl&&favEl.value!=null)state.player.focusWorld=Number(favEl.value)||0;
 const expEl=$('#experience');if(expEl&&expEl.value)state.player.pendingExp=expEl.value;
 const streakChk=$('#onboardStreakNotif');
 if(streakChk&&typeof streakChk.checked==='boolean'){state.settings.notifStreakSaver=streakChk.checked;if(streakChk.checked)state.settings.notifDaily=true}
}
function markFieldError(sel,msg){
 const el=$(sel);
 if(el){el.classList?.add('inputError');el.setAttribute?.('aria-invalid','true');el.focus?.();}
 toast(msg);
 return false;
}
function captureStudyFields(){
 const pl=state.player, input=$('#learnerAge');
 if(typeof input?.value!=='string') return;
 const oldAge=learnerAge(pl);
 if(String(oldAge??'')!==input.value || !pl.dob) pl.age=input.value;
 const age=learnerAge(pl);
 if(oldAge!==age){
  pl.dob='';
 }
 for(const id of ['schoolClass','prepGoal','prepTrack']){
  const control=$('#'+id);
  const field=control?.tagName==='FIELDSET'?control.querySelector('input:checked'):control;
  if(typeof field?.value==='string') pl[id]=field.value;
 }
}
function syncFirstTopicToPath(pl){
 const chapters=curriculum(pl);
 if(!chapters.length){pl.firstTopic='';return}
 if(!chapters.some(ch=>ch.id===pl.firstTopic)) pl.firstTopic=chapters[0].id;
}
function validateStudyFields(){
 const pl=state.player;
 const age=learnerAge(pl);
 if(!age) return markFieldError('#learnerAge','Enter a whole-number age from '+MIN_LEARNER_AGE+' to '+MAX_LEARNER_AGE+'.');
 if(!learningPath(pl)){
  if(age<18){
   const range=allowedClassRange(age);
   return markFieldError('#schoolClass','Choose your class ('+(range.min===range.max?'Class '+range.min:'Classes '+range.min+'–'+range.max)+') for age '+age+'.');
  }
  if(!isValidGoalForAge(age,pl.prepGoal)) return markFieldError('#prepGoal','Choose your preparation or reasoning goal.');
  return markFieldError('#prepTrack','Choose a focus track to personalize learning.');
 }
 return true;
}
document.addEventListener('input',ev=>{
 const key=ev.target.name||ev.target.id;
 if(!['learnerAge','prepGoal','prepTrack','schoolClass'].includes(key)) return;
 const previous=learnerAge(state.player),prevGoal=state.player.prepGoal;
 captureStudyFields();
 const age=learnerAge(state.player);
 if(key==='prepGoal' && prevGoal!==state.player.prepGoal) state.player.prepTrack='';
 sanitizeStudySelection(state.player,{autoFillClass:key==='learnerAge' && age!=null && age<18});
 syncFirstTopicToPath(state.player);
 if(previous!==age || prevGoal!==state.player.prepGoal){
  const box=$('#studyChoices');
  if(box) box.innerHTML=studyChoices(state.player);
  if(key==='prepGoal')$('#prepGoal input:checked')?.focus();
 }
 if(page==='settings'&&settingsSub==='profile'){
  const topicSel=$('#changeFirstTopic');
  if(topicSel){
   const chs=curriculum(state.player);
   topicSel.innerHTML=chs.map(ch=>'<option value="'+esc(ch.id)+'" '+(ch.id===state.player.firstTopic?'selected':'')+'>'+esc(ch.title)+'</option>').join('');
   topicSel.disabled=!chs.length;
  }
 }
 save();
});
function validateOnboardingStep(step){
 onboardErrors={};
 const pl=state.player||defaults.player;
 if(step===0){
  {
   const nameCheck=validatePlayerName(pl.name);
   if(!nameCheck.ok){
    onboardErrors.name=nameCheck.error;
    home();
    return markFieldError('#playerName',nameCheck.error);
   }
   pl.name=nameCheck.clean;
  }
  if(!validateStudyFields()) return false;
 }
 return true;
}
function applyLearnerAgeGroup(){
 const group=ageGroups.find(g=>g.id===ageGroupFromAge(learnerAge(state.player)));
 if(group && group.id!==state.player.ageGroup){state.player.ageGroup=group.id;applyProfile(group.profile);}
}
document.addEventListener('change',ev=>{
 if(ev.target.id==='learnerAge'){
  captureStudyFields();
  const age=learnerAge(state.player);
  sanitizeStudySelection(state.player,{autoFillClass:age!=null&&age<18});
  syncFirstTopicToPath(state.player);
  applyLearnerAgeGroup();
  save();
  if(page==='settings'&&settingsSub==='profile'){settings('profile');}
 }
});
function onboardingPlan(pl){
 const path=learningPath(pl);
 if(!path) return null;
 const age=learnerAge(pl),school=age<18;
 const audience=school?path.label:pl.prepGoal==='placement'?'Placement':pl.prepGoal==='general'?'Daily Reasoning':'Competitive exam';
 const chapters=curriculum(pl);
 const topic=chapters.find(ch=>ch.id===pl.firstTopic)||chapters[0];
 const focusOptions=[
  ['balanced',school?'School lessons + brain puzzles (Balanced)':'Lessons + brain puzzles (Balanced)'],
  ['aptitude',school?'Class topics, formulas & quizzes first':'Exam topics, formulas & quizzes first'],
  ['brain','Daily brain puzzles & reasoning only']
 ];
 const study=pl.learningGoal!=='brain';
 const defaultExp=(age<13||age>=50)?'Beginner':'Intermediate';
 const comfort=pl.pendingExp||state.experience||defaultExp;
 const activities=study?[
  ['lesson','Show me a worked example','See each step and how it leads to the answer.'],
  ['drill','Let me try five questions','Choose an answer, then see the explanation. Take your time.']
 ]:[
  ['numbers','Try a starter puzzle','Look for a pattern, like 2, 4, __, 8.'],
  ['shapes','Complete a shape pattern','Look for what repeats, like circle, square, circle, __.']
 ];
 const start=activities.find(([id])=>id===pl.startAt)||activities[0];
 return {path,school,audience,chapters,topic,study,comfort,focusOptions,start,activities};
}
function wizardSelect(id,label,options,value,hint=''){
 return '<label class="onboardField"><span class="fieldLabel">'+esc(label)+'</span><select id="'+id+'" class="appSelect">'+options.map(([key,text])=>'<option value="'+esc(key)+'" '+(String(key)===String(value)?'selected':'')+'>'+esc(text)+'</option>').join('')+'</select>'+(hint?'<small class="fieldHint">'+esc(hint)+'</small>':'')+'</label>';
}
function completeOnboardingWizard(){
 captureOnboardingInputs();
 const pl=state.player;
 delete pl.dobRaw;
 sanitizeStudySelection(pl);
 applyLearnerAgeGroup();
 const plan=onboardingPlan(pl);
 pl.firstTopic=plan?.topic?.id||'';pl.startAt=plan?.start?.[0]||'lesson';
 const chosen=plan?.comfort||pl.pendingExp||state.experience||'Beginner';
 setExperience(chosen);
 pl.onboardingDone=true;pl.tourDone=false;tourActive=false;tourStep=0;onboardCelebrating=true;
 const onboardDur=state.analyticsMeta?.onboardStartedAt?Math.max(0,Date.now()-state.analyticsMeta.onboardStartedAt):0;
 track('onboarding_completed',{age_group:pl.ageGroup||'adult',learning_goal:pl.learningGoal||'balanced',daily_goal:pl.dailyGoal||3,duration_ms:onboardDur});
 save('onboarding_completed');syncNotifications();
 tone(523,.1);setTimeout(()=>tone(659,.12),90);setTimeout(()=>tone(784,.22),180);vibrate([12,24,18]);
 home();
 clearTimeout(celebrateTimer);
}
 function home(){screen('home');game=null;returnGame=null;const id=Math.min(state.last,unlocked()),w=Math.floor((id-1)/100),newbie=needsOnboarding();
  const pl=state.player||defaults.player,todayCount=state.dailySolved?.[dateKey()]||0,goalTarget=pl.dailyGoal||3;
  const plan=(newbie||onboardCelebrating)?onboardingPlan(pl):null;
  if(onboardCelebrating){
   const summaryChips=[plan.path.label,state.experience||'Beginner',goalTarget+'/day'].map(t=>'<span class="focusBadge">'+esc(t)+'</span>').join('');
   const celebNote=plan.study&&plan.topic
    ?'Your first lesson is '+plan.topic.title+'. Begin with a worked example.'
    :'Start with a reasoning puzzle.';
   main.innerHTML='<section id="onboardCelebrate" class="wizardCelebrate" aria-live="polite"><div class="celebIcon"><img src="./icon.svg" alt=""></div><h1>Ready, '+esc(pl.name||'Explorer')+'</h1><div class="celebChipRow">'+summaryChips+'</div><p class="lead">'+esc(celebNote)+'</p><div class="wizardActions celebActions">'+btn('onbEnterHub',esc(plan.start[1]),'play','primary')+btn('onbGoHome','Go to Home','home','secondary')+'</div></section>';
   return;
  }
  if(newbie){
   const step=Math.max(0,Math.min(2,onboardStep));
   if(step===0&&!state.analyticsMeta?.onboardStartedAt){state.analyticsMeta??={};state.analyticsMeta.onboardStartedAt=Date.now();}
   track('onboarding_started',{step:step+1});
   const derived=learnerAge(pl);
   let stepBody='';
   if(step===0){
    const nameErr=onboardErrors.name?'<small class="fieldError" role="alert">'+esc(onboardErrors.name)+'</small>':'';
    const nameField='<label class="onboardField"><span class="fieldLabel">Your name</span><input id="playerName" class="appInput'+(onboardErrors.name?' inputError':'')+'" type="text" maxlength="24" aria-describedby="playerNameHint" value="'+esc(pl.name)+'" aria-label="Your name"'+(onboardErrors.name?' aria-invalid="true"':'')+'>'+nameErr+'<small class="fieldHint" id="playerNameHint">Use at least 2 letters or numbers. Your name stays on this device.</small></label>';
    stepBody='<h1>Set up your player profile</h1>'+nameField+learningFields(pl);
   }else if(step===1){
    const focus=wizardSelect('learningGoal','Learning focus',plan.focusOptions,pl.learningGoal,'Choose what appears first on Home.');
    const topicField=plan.study&&plan.chapters.length?wizardSelect('firstTopic','First topic',plan.chapters.map(ch=>[ch.id,ch.title]),plan.topic.id,'Your starting lesson appears on Home.'):'';
    const expField='<label class="onboardField"><span class="fieldLabel">Starting difficulty</span><select id="experience" class="appSelect">'+experienceOptions(plan.comfort)+'</select><small class="fieldHint">Sets starting puzzle difficulty and guided step-by-step hints.</small></label>';
    const goalRow='<div class="onboardField"><span class="fieldLabel">Daily puzzle &amp; study goal</span><div class="goalRow" role="group" aria-label="Daily puzzle goal">'+[[1,'1/day · ~3m'],[3,'3/day · ~10m'],[5,'5/day · ~15m']].map(([g,lbl])=>'<button class="segBtn '+(goalTarget===g?'on':'')+'" aria-pressed="'+(goalTarget===g)+'" data-act="goal:'+g+'">'+lbl+'</button>').join('')+'</div><small class="fieldHint">See your daily total on Home.</small></div>';
    stepBody='<h1>'+esc(plan.audience)+' study plan</h1>'+(plan.school?'':'<p>'+esc(plan.path.label)+'</p>')+focus+topicField+expField+goalRow;
   }else{
    const initial=esc((pl.name||'E').trim().charAt(0).toUpperCase());
    const focusLabel=plan.focusOptions.find(([id])=>id===pl.learningGoal)?.[1]||plan.focusOptions[0][1];
    const hero='<div class="reviewHero"><div class="avatarBadge initialBadge">'+initial+'</div><div class="reviewWho"><strong>'+esc(pl.name||'Explorer')+'</strong><span>Age '+derived+' · '+esc(plan.audience)+'</span></div>'+btn('onbJump:0','Edit','','subtle compactBtn')+'</div>';
    const items=[
     ['map',plan.school?'Class':'Study track',plan.path.label,plan.path.source||''],
     ['calendar','Daily pace',goalTarget+' / day',goalTarget===1?'Light daily habit (~3 min)':goalTarget===3?'Steady daily pace (~10 min)':'Intensive practice (~15 min)'],
     ['bulb','Learning focus',focusLabel,'Level: '+plan.comfort],
     ...(plan.study&&plan.topic?[['book','Starting topic',plan.topic.title,plan.topic.subtitle||'']]:[])
    ];
    const cards='<div class="reviewGrid">'+items.map(([ic,lbl,val,sub])=>'<div class="reviewItem"><div class="reviewItemHead">'+icon(ic)+'<span>'+esc(lbl)+'</span></div><strong>'+esc(val)+'</strong>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</div>').join('')+'</div>';
    const streakOpt='<label class="onboardCheck reviewToggle"><input id="onboardStreakNotif" type="checkbox" '+(state.settings.notifStreakSaver?'checked':'')+'><span><strong>'+icon('bell')+' Evening streak reminder</strong><small>Notify before midnight if you haven’t played today</small></span></label>';
    stepBody='<h1>Review your '+esc(plan.audience)+' plan</h1><p>Everything is saved on this device and can be updated anytime in Settings.</p>'+hero+cards+streakOpt;
   }
   const footerBtns=(step>0?btn('onbPrev','Back','','secondary'):'')+(step<2?btn('onbNext','Next','right','primary'):btn('onbFinish','Finish setup','check','primary'));
   const pct=Math.round(((step+1)/3)*100),prevPct=Math.round(((prevOnboardStep+1)/3)*100);
   prevOnboardStep=step;
   main.innerHTML='<section id="onboardWizard" class="wizardCard"><div class="wizardHead"><small class="meta">Step '+(step+1)+' of 3</small><div class="wizardProgress"><i style="'+progStyle(pct,prevPct)+'"></i></div></div><div class="wizardStepPane" key="'+step+'">'+stepBody+'</div><div class="wizardActions '+(step===0?'single':'')+'">'+footerBtns+'</div></section>';
   return;
  }
  const homeViewAnim=consumeViewAnim();
  const homeAnimCls=(!pl.tourDone||tourActive)?(homeViewAnim?' viewFade':''):(homeViewAnim?' '+homeViewAnim:'');
  const activePath=learningPath(pl),activeFocus=pl.learningGoal||'balanced',activeExp=state.experience||'Beginner';
  const greeting='Hi, '+esc(pl.name||'Explorer');
  const goalTxt=todayCount+' / '+goalTarget+' today';
  const tourCard=tourActive?tourMarkup():'';
  const tourInvite=(!pl.tourDone&&!tourActive)
   ?'<section id="tourInvite" class="tourInviteBanner" aria-label="Home tour"><div class="tourInviteCopy"><strong>Quick Home guide</strong><span>Find Campaign, Daily Challenge, Endless Mode and your progress.</span></div><div class="row">'+btn('startTour','Start 4-step tour','play','secondary compactBtn')+btn('tourFinish','Dismiss','','subtle compactBtn')+'</div></section>'
   :'';
  const curStreak=playStreak().current;
  const paceName=goalTarget===1?'Light':goalTarget===5?'Intensive':'Steady';
  const subParts=[activePath?.label,activeExp,paceName+' '+goalTarget+'/day'].filter(Boolean);
  const hv=state.homeView||'all';
  const viewSelect='<select id="homeViewSelect" class="homeViewSelect" aria-label="Switch home mode">'
   +[['all','All modes'],['topics','Topic Levels'],['puzzles','Logic Puzzles'],['placement','Placement Prep']].map(([id,lbl])=>'<option value="'+id+'"'+(hv===id?' selected':'')+'>'+lbl+'</option>').join('')
   +'</select>';
  const homeTop='<div class="homeTop homeGreeting"><div class="homeGreet"><h1>'+greeting+'</h1><span class="homeSubtitle">'+esc(subParts.join(' · '))+'</span></div><div class="homeGoalWrap">'+viewSelect+(curStreak?'<span class="streakMiniPill" title="Current play streak">'+icon('calendar')+curStreak+'d streak</span>':'')+'<div class="goalTrackBox"><div class="homeGoalLabel"><strong>Daily goal</strong><span class="goalMeta">'+goalTxt+(todayCount>=goalTarget?' · Done':'')+'</span></div><progress aria-label="Daily puzzle goal" value="'+Math.min(todayCount,goalTarget)+'" max="'+goalTarget+'"></progress></div></div></div>';
  const wDone=completeIn(w),wStarsHome=Object.entries(state.stars).filter(([i])=>Math.floor((i-1)/100)===w).reduce((s,[,v])=>s+v,0);
  const masteredW=worlds.filter((_,i)=>completeIn(i)===100).length,totalPct=Math.round(100*total()/1200);
  const dailyDone=!!state.days?.[dateKey()];
  const dailySub=dailyDone?'Solved today · replay anytime':'Solve today&rsquo;s puzzle';
  const homeChapters=curriculum(state.player),homeApt=ensureAptitudeState(state);
  const nextStudyCh=homeChapters.find(ch=>ch.id===pl.firstTopic&&!homeApt.completed[ch.id])||homeChapters.find(ch=>!homeApt.completed[ch.id])||homeChapters[0];
  const selectedHomeCh=(homeTopicId&&homeChapters.find(ch=>ch.id===homeTopicId))||nextStudyCh;
  const homeRevCount=listReviewQueue(state).length;
  const quickGrid='<section class="modes"><div class="homeSecHead"><h2>Quick modes</h2></div><div class="gameGrid">'
   +'<button class="modeCard" data-act="daily"><div class="tileThumb"><img src="./art/daily.svg" alt=""></div><div class="tileBody"><div class="spread"><strong>Daily</strong>'+(dailyDone?'<span class="miniStatus ok">Done</span>':'<span class="miniStatus">Today</span>')+'</div><span>'+dailySub+'</span></div></button>'
   +'<button class="modeCard" data-act="endless"><div class="tileThumb"><img src="./art/endless.svg" alt=""></div><div class="tileBody"><div class="spread"><strong>Endless</strong><span class="miniStatus">'+esc(activeExp)+'</span></div><span>Mixed rounds · timed or relaxed</span></div></button>'
   +'</div></section>';
  const currentWorldTitle=worldPrepSummary(w,state)?.subjectTitle||worlds[w];
  const heroEyebrow='Section '+(w+1)+' of 12 · Level '+id;
  const heroCard='<section class="homeFeature'+homeAnimCls+'" style="--tint:'+tints[w]+'"><div class="heroCopy"><div class="heroTop"><span class="eyebrow">'+heroEyebrow+'</span></div><h2>'+esc(currentWorldTitle)+'</h2><div class="heroProg"><div class="spread"><small>'+wDone+' / 100 levels</small><small>★ '+wStarsHome+' / 300</small></div><div class="progress"><i style="'+progStyle(wDone)+'"></i></div></div><div class="heroActions">'+btn('continue',total()||state.session?'Continue playing':'Start Level 1','play','primary heroPrimary')+'</div></div></section>';
  const topicPicker=(hv==='topics'&&homeChapters.length>1)
   ?'<select id="homeTopicSelect" class="homeTopicSelect" aria-label="Choose topic">'+homeChapters.map(ch=>'<option value="'+esc(ch.id)+'"'+(selectedHomeCh?.id===ch.id?' selected':'')+'>'+esc(ch.title)+'</option>').join('')+'</select>'
   :'';
  const homeTopicHtml=selectedHomeCh
   ?'<section class="homeTopicLevels" aria-label="Topic levels on Home"><div class="homeSecHead">'+(topicPicker||'<h2>'+esc(selectedHomeCh.title)+'</h2>')+'<div class="row">'+btn('chapter:'+selectedHomeCh.id,'Open topic','book','subtle compactBtn')+btn('learn','All topics','right','subtle compactBtn')+'</div></div>'+topicLevelGridHtml(selectedHomeCh,{maxVisible:hv==='topics'?0:6})+'</section>'
   :'';
  const aptBanner=(activeFocus!=='brain'&&homeRevCount)
   ?'<section class="homeFocusSection homeQuickLinks" aria-label="Study shortcuts">'
    +btn('startReviewDrill','Review missed ('+homeRevCount+')','bulb','secondary compactBtn')
    +btn('placementHub','Placement Prep','award','subtle compactBtn')
    +btn('expert','Expert cross sums','','subtle compactBtn')
    +'</section>'
   :(activeFocus!=='brain'
    ?'<section class="homeFocusSection homeQuickLinks" aria-label="Study shortcuts">'+btn('placementHub','Placement Prep','award','subtle compactBtn')+btn('expert','Expert cross sums','','subtle compactBtn')+'</section>'
    :'<div class="homeQuickLinks" role="navigation" aria-label="More options">'+btn('placementHub','Placement Prep','award','subtle compactBtn')+btn('expert','Expert cross sums','','subtle compactBtn')+'</div>');
  const appFooter='<footer class="foot homeFooter"><span>DailyReasoning · Offline Aptitude &amp; Logic Lab</span><span>by '+esc(appConfig.developerName)+'</span></footer>';
  if(hv==='topics'){
   main.innerHTML=tourCard+homeTop+homeTopicHtml+streakPanel()+appFooter;
   if(tourActive)positionTour(true);
   return;
  }
  if(hv==='puzzles'){
   main.innerHTML=tourCard+homeTop+heroCard+quickGrid+'<div class="homeQuickLinks" role="navigation" aria-label="Puzzle options">'+btn('expert','Expert cross sums','','subtle compactBtn')+btn('worlds','All 12 sections','map','subtle compactBtn')+'</div>'+streakPanel()+appFooter;
   if(tourActive)positionTour(true);
   return;
  }
  if(hv==='placement'){
   main.innerHTML=tourCard+homeTop+'<section class="homePlacementWrap">'+placementContentHtml()+'</section>'+appFooter;
   if(tourActive)positionTour(true);
   return;
  }
  const blocks=activeFocus==='aptitude'
   ?[aptBanner,homeTopicHtml,heroCard,quickGrid]
   :activeFocus==='brain'
    ?[quickGrid,heroCard,homeTopicHtml,aptBanner]
    :[heroCard,quickGrid,homeTopicHtml,aptBanner];
  main.innerHTML=tourCard+homeTop+tourInvite+blocks.join('')+streakPanel()+appFooter;
  if(tourActive)positionTour(true);
 }
const tourStops=[
 {selector:'.heroCopy [data-act="continue"]',title:'Start Campaign',body:'Play through 1,200 levels across 12 practice sections.'},
 {selector:'.modeCard[data-act="daily"]',title:'Daily Challenge',body:'One daily-only puzzle each day to build your streak.'},
 {selector:'.modeCard[data-act="endless"]',title:'Endless Mode',body:'Play mixed puzzles that ramp up as you solve.'},
 {selector:'nav [data-act="achievements"]',title:'Progress',body:'Check your rank, skill breakdown, and tricky puzzles.'}
];
function tourMarkup(){
 const stop=tourStops[tourStep];
 const dots='<span class="tourStepRow"><span class="tourSteps" aria-hidden="true">'+tourStops.map((_,i)=>'<i class="'+(i===tourStep?'on':'')+'"></i>').join('')+'</span><small class="meta">'+(tourStep+1)+'/4</small></span>';
 return '<aside id="appTour" class="tourCoach" aria-labelledby="tourHeading"><div class="spread">'+dots+btn('tourFinish','Skip','','subtle compactBtn')+'</div><h3 id="tourHeading" tabindex="-1">'+stop.title+'</h3><p>'+stop.body+'</p><div class="actions">'+(tourStep?btn('tourPrev','Back','','secondary compactBtn'):'')+btn(tourStep===3?'tourFinish':'tourNext',tourStep===3?'Done':'Next','','primary compactBtn')+'</div></aside><div id="tourRing" aria-hidden="true"></div>';
}
function positionTour(reveal=false){
 const card=document.getElementById?.('appTour');
 if(!card||!tourActive)return;
 const target=document.querySelector(tourStops[tourStep].selector),ring=document.getElementById('tourRing');
 if(!target||!ring)return;
 if(reveal && !target.closest('nav'))target.scrollIntoView({block:'center',behavior:'instant'});
 card.style.maxHeight='';
 const r=target.getBoundingClientRect(),h=card.offsetHeight,w=card.offsetWidth;
 const topFloor=Math.max(8,(document.querySelector('header')?.getBoundingClientRect?.().bottom||0)+8);
 const navEl=document.querySelector('nav.tabBar');
 const botCeil=Math.min(innerHeight-8,(navEl&&!target.closest('nav')?navEl.getBoundingClientRect().top-8:innerHeight-8));
 const spaceAbove=r.top-topFloor-12,spaceBelow=botCeil-r.bottom-12;
 const preferAbove=spaceAbove>=spaceBelow;
 if(preferAbove){
  const capH=Math.max(120,spaceAbove);
  if(h>capH)card.style.maxHeight=capH+'px';
  const effH=Math.min(h,capH);
  card.style.top=Math.max(topFloor,r.top-effH-12)+'px';
 }else{
  const cardTop=r.bottom+12;
  const capH=Math.max(120,botCeil-cardTop);
  if(h>capH)card.style.maxHeight=capH+'px';
  card.style.top=Math.max(topFloor,cardTop)+'px';
 }
 card.style.left=Math.max(10,Math.min(innerWidth-w-10,r.left+r.width/2-w/2))+'px';
 Object.assign(ring.style,{transform:'translate3d('+(r.left-4)+'px,'+(r.top-4)+'px,0)',width:(r.width+8)+'px',height:(r.height+8)+'px'});
 if(reveal){card.querySelector('h3').focus({preventScroll:true});}
}
function changeTour(delta){
 tourStep=Math.max(0,Math.min(tourStops.length-1,tourStep+delta));
 const card=document.getElementById?.('appTour');
 if(!card){home();return}
 const next=document.createElement('template');next.innerHTML=tourMarkup();
 card.innerHTML=next.content.firstElementChild.innerHTML;
 positionTour(true);
}
window.addEventListener('resize',()=>positionTour());
window.addEventListener('scroll',()=>positionTour(),{passive:true});
const levelsPerPage=20;
let levelPage=0;

function openWorld(index, focusLevel=unlocked()){
 world=index;
 mapFilter=-1;
 const local=focusLevel-world*100-1;
 levelPage=local>=0 && local<100?Math.floor(local/levelsPerPage):0;
 map();
}

function levelTile(id,next){
 const plan=levelPlan(id),effMech=mapMechanicForPlayer(plan.world,plan.mechanic,state),name=getAdultWorldLevelOverride(id,state)?.puzzle.title||mechanics[plan.world][effMech];
 const stars=state.stars[id]||0,locked=id>next,current=id===next&&!stars;
 const status=locked?'locked':current?'next level':stars+(stars===1?' star':' stars');
 const marker=locked?'<span class="lvlLock" aria-hidden="true">'+icon('lock')+'</span>':current?'<span class="lvlPlay" aria-hidden="true">'+icon('play')+'</span>':'<span class="lvlStars" aria-label="'+stars+' stars">'+'★'.repeat(stars)+'</span>';
 return `<button data-act="level:${id}" class="lvlPill ${locked?'lockedCell':current?'current':'completedCell'}" ${locked?'disabled':''} ${current?'aria-current="step"':''} aria-label="Level ${id}, ${esc(name)}, ${status}" title="${esc(name)}"><span class="lvlNum">${id}</span>${marker}</button>`;
}

function browseSections(){
 const available=levelPlan(unlocked()).world;
 const rows=worlds.map((name,i)=>{
  const prep=worldPrepSummary(i,state);
  const title=prep?.subjectTitle||name;
  const range='Levels '+(100*i+1)+'–'+(100*i+100);
  const status=i>available?'Locked':completeIn(i)===100?'Completed':'Available';
  return `<button class="sectionEntry" data-act="world:${i}" ${i===world?'aria-current="true"':''}>
   <span class="sectionOrdinal">${String(i+1).padStart(2,'0')}</span>
   <span><strong>${esc(title)}</strong><small>${range} · ${status}</small></span>
   ${icon(i===world?'check':i>available?'lock':'right')}</button>`;
 }).join('');
 modal(isAdultExamMode(state)?'Aptitude sections':'Logic Lab sections','<div class="sectionDirectory">'+rows+'</div>',btn('closeSections','Close','','secondary'));
}
function map(){
 if(page!=='worlds')screen('worlds');
 else if(dialog.open)dialog.close();
 const mapAnim=consumeViewAnim();
 const next=unlocked(),nextPlan=levelPlan(next),done=completeIn(world);
 const allowedMechs=allowedMechanicsForWorld(world,state);
 if(isAdultExamMode(state)||(mapFilter>=0&&!allowedMechs.some(m=>m.index===mapFilter)))mapFilter=-1;
 const effMechFor=id=>{const p=levelPlan(id);return mapMechanicForPlayer(p.world,p.mechanic,state)};
 const ids=Array.from({length:100},(_,i)=>world*100+i+1).filter(id=>mapFilter<0||effMechFor(id)===mapFilter);
 const start=levelPage*levelsPerPage,visible=ids.slice(start,start+levelsPerPage);
 const filtered=mapFilter>=0;
 const range=filtered?`Matches ${start+1}–${start+visible.length} of ${ids.length}`:`Levels ${visible[0]}–${visible.at(-1)}`;
 const filterOptions=allowedMechs.map(m=>`<option value="${m.index}" ${m.index===mapFilter?'selected':''}>${esc(m.name)}</option>`).join('');
 const nextEffMech=mapMechanicForPlayer(nextPlan.world,nextPlan.mechanic,state);
 const playLabel=(state.stars[next]?'Replay':'Play')+' Level '+next+' · '+(getAdultWorldLevelOverride(next,state)?.puzzle.title||mechanics[nextPlan.world][nextEffMech]);
 const campaignAction=world===nextPlan.world?playLabel:'Return to section '+(nextPlan.world+1)+' · '+playLabel;
 const prepInfo=worldPrepSummary(world,state);
 const sectionTitle=prepInfo?.subjectTitle||worlds[world];
 const prepLine=prepInfo?`<p class="meta">${esc(prepInfo.trackLabel)} · ${prepInfo.hasRealData?'100 exam questions':'Placement &amp; exam puzzle types'}</p>`:'';
 const rangeStrip=!filtered?`<div class="rangeStrip" role="tablist" aria-label="Level ranges">${Array.from({length:5},(_,pIdx)=>{
  const rStart=world*100+pIdx*levelsPerPage+1,rEnd=rStart+levelsPerPage-1;
  return `<button class="rangePill ${pIdx===levelPage?'on':''}" data-act="mapPage:${pIdx}" role="tab" aria-selected="${pIdx===levelPage?'true':'false'}">${rStart}–${rEnd}</button>`;
 }).join('')}</div>`:'';
 main.innerHTML=`<section class="levelPanel levelMap${mapAnim?' '+mapAnim:''}">
   <div class="worldHead mapSummary" style="--tint:${tints[world]}">
     <div class="spread mapSwitcherRow">
       <span class="mapWorldIndex">${isAdultExamMode(state)?'Aptitude':'Logic Lab'} · Section ${world+1} of ${worlds.length} · ${esc(sectionTitle)}</span>
       <button class="sectionPicker" data-act="browseSections" aria-haspopup="dialog">${icon('book')} Browse sections</button>
     </div>
     <h1 class="pageTitle">${esc(sectionTitle)}</h1>
     ${prepLine}
     <div class="mapProgress">
       <div class="spread"><small class="meta"><strong>${done}</strong> of 100 levels complete</small><small class="meta">${done}%</small></div>
       <progress value="${done}" max="100" aria-label="Section completion"></progress>
     </div>
     ${world>nextPlan.world?`<p class="mapLock">${icon('lock')} Complete Level ${world*100} to unlock this section.</p>`:''}
     ${btn('level:'+next,esc(campaignAction),'play','primary mapPlay')}
   </div>
   <div class="mapCollection">
   ${prepInfo?.hasRealData?btn('chapter:prep-'+prepInfo.customSet[0].group,'Subject question bank','book','secondary mapBank'):''}
   ${prepInfo?'':`<div class="mapToolbar"><label class="mapFilter"><span>Topic</span><select id="mapMechanic"><option value="-1">All topics</option>${filterOptions}</select></label></div>`}
   <div class="mapPaging">
     <h2 class="${rangeStrip?'srOnly':''}" aria-live="polite">${range}</h2>
     ${rangeStrip}
     <div class="mapPageArrows">
       <button class="iconBtn" data-act="mapPrev" aria-label="Previous levels" ${start===0?'disabled':''}>${icon('back')}</button>
       <button class="iconBtn" data-act="mapNext" aria-label="Next levels" ${start+visible.length>=ids.length?'disabled':''}>${icon('right')}</button>
     </div>
   </div>
   <div class="levels">${visible.map(id=>levelTile(id,next)).join('')}</div>
   ${filtered?btn('practiceMech:'+world+':'+mapFilter,'Practice '+esc(mechanics[world][mapFilter]),'play','secondary mapPractice'):''}
   </div>
 </section>`;
}

document.addEventListener('change',event=>{
 if(event.target.id==='mapMechanic'){
  mapFilter=Number(event.target.value);
  const local=unlocked()-world*100-1;
  levelPage=mapFilter<0 && local>=0 && local<100?Math.floor(local/levelsPerPage):0;
  map();
  $('#mapMechanic').focus();
 }
});
function streakPanel(){
 const {current,best,today,week}=playStreak();
 const shields=Math.max(0,Math.floor(Number(state.streakShields)||0));
 const rec=current===0?canRecoverStreak(state.playedDays,state.shieldedDays,dateKey()):{canRecover:false};
 const recoverBtn=rec.canRecover&&!adUnavailable(appConfig.admobRewardedStreakId)?btn('recoverStreakAd','Recover Streak · Watch Ad','play','primary shieldBuyBtn'):'';
 const cells=week.map(({key,played,shielded},i)=>{
   const date=new Date(key+'T12:00:00Z');
   const label=i===6?'Today':date.toLocaleDateString('en',{weekday:'short',timeZone:'UTC'});
   const cls=played?'hit':shielded?'shieldHit':'';
   const mark=played?icon('check'):shielded?icon('shield'):date.getUTCDate();
   return '<li aria-label="'+key+(played?', completed':shielded?', protected by Streak Shield':', no completion')+'"><span>'+label+'</span><b class="'+cls+'">'+mark+'</b></li>';
 }).join('');
 return '<section class="streakStrip" aria-label="Daily play streak"><div class="streakCopy"><h2>'+current+'-day streak</h2><p>'+(today?'Today’s puzzle is done. Come back tomorrow to keep your streak.':'Finish one puzzle today to '+(current?'extend':'start')+' your streak.')+'</p><div class="streakMetaRow"><small>Best · '+best+' days</small><small>'+shields+'/'+MAX_SHIELDS+' shields</small>'+recoverBtn+'</div></div><ul>'+cells+'</ul></section>';
}
function formatDuration(sec){if(!sec)return '0m';const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60;return h?h+'h '+m+'m':m?m+'m '+s+'s':s+'s'}
function statsDashboard(){
 const completed=total(),stars3=Object.values(state.stars).filter(x=>x===3).length;
 const rate=completed?Math.round(100*stars3/completed):0;
 const st=state.stats||defaults.stats,aptSum=aptitudeSummary(state);
 const totalSolved=Math.max(completed+aptSum.levelsCleared+state.practice+Object.keys(state.days).length+(st.endless||0),st.solved||0);
 const cards=[
  ['Puzzles solved',String(totalSolved),'All modes combined','flag'],
  ['3-star mastery',rate+'%',stars3+' of '+completed+' levels','star'],
  ['No-hint solves',String(Object.keys(state.clean).length),'Pure logic wins','bulb'],
  ['Fastest 3★',st.bestTime!=null?st.bestTime+'s':'—','Personal speed record','clock'],
  ['Total play time',formatDuration(st.totalTime||0),'Across solved boards & drills','game'],
  ['Best streak',playStreak().best+' days','Daily consistency','calendar']
 ];
 return '<section class="statsDash"><h2>Stats</h2><div class="statsGrid">'+cards.map(([label,val,sub])=>'<div class="statCard"><small>'+label+'</small><strong>'+val+'</strong><span>'+sub+'</span></div>').join('')+'</div></section>';
}
function skillProfile(){
 const chapters=curriculum(state.player);
 const dna=analyzeDna(state,chapters);
 const aptBySkill=aptitudeSkillBreakdown(state,chapters);
 return '<section class="skillsCard"><h2>Skills</h2><div class="skillList">'+dna.items.map(s=>{
  const campWorlds=Array.from({length:12},(_,w)=>w).filter(w=>skillForWorld(w,state).id===s.id);
  const campMax=campWorlds.length*300;
  const campStars=campWorlds.reduce((sum,w)=>sum+Object.entries(state.stars).filter(([i])=>Math.floor((i-1)/100)===w).reduce((a,[,v])=>a+v,0),0);
  const aptStat=aptBySkill[s.id]||{starsEarned:0,maxStars:0};
  const maxStars=campMax+aptStat.maxStars;
  const earnedStars=campStars+aptStat.starsEarned;
  const starPct=maxStars?Math.round(100*earnedStars/maxStars):0;
  const pct=Math.max(0,Math.min(100,s.score>0?Math.max(s.score,starPct):starPct));
  const dnaTxt=s.score?'DNA '+s.score+' · ':'';
  return '<div class="skillRow"><div class="spread"><strong>'+s.name+'</strong><small class="skillSub">'+dnaTxt+'★ '+earnedStars+' / '+maxStars+'</small></div><div class="progress"><i style="'+progStyle(pct,0,'background:'+s.color)+'"></i></div></div>';
 }).join('')+'</div></section>';
}
function mindDnaCard(){
 const chapters=curriculum(state.player);
 const dna=analyzeDna(state,chapters),top=dna.top,focus=dna.focusArea;
 const calLabel=dna.calibrated?('Index '+dna.avg):(dna.activeCount+' / 6 skills');
 const trendToggle=dna.hasTrend?btn('dnaCompare',dnaShowBaseline?'Hide baseline':'Compare trend','clock','subtle dnaToggle'):'';
 const legend=dnaShowBaseline&&dna.hasTrend?'<div class="dnaLegend"><span><i class="legCur"></i>Now</span><span><i class="legBase"></i>Baseline ('+esc(state.dna.baseline.date)+')</span></div>':'';
 const deltaText=dna.deltas.length
  ?dna.deltas.slice(0,3).map(d=>'<span class="dnaDelta '+(d.delta>0?'up':'down')+'">'+(d.delta>0?'▲ +':'▼ ')+d.delta+' '+d.short+'</span>').join('')
  :'<span class="muted">'+(dna.calibrated?'Keep solving daily & practice rounds to track your trend over time.':'Solve puzzles across more categories to sharpen your 6-axis Mind DNA.')+'</span>';
 const topHtml='<div class="dnaBox good"><small>Strongest</small><strong>'+(top?top.name:'Keep playing')+'</strong><span>'+(top?top.score+'/100 · '+strengthReason(top):'Solve a puzzle to see strengths')+'</span></div>';
 const apt=ensureAptitudeState(state);
 const recCh=recommendedChapterForSkill(focus.id,apt.completed,apt.drills,chapters,apt.levels);
 const focusHtml='<div class="dnaBox focus"><small>'+(focus.score?'Focus next':'Unplayed')+'</small><strong>'+focus.name+'</strong><span>'+(focus.score?focus.score+'/100 · Room to improve':'Not played yet')+'</span><div class="dnaCtaStack">'+btn('practiceSkill:'+focus.worlds[0],'Practice '+focus.short,'play','secondary dnaCta')+(recCh?btn('chapter:'+recCh.id,'Read: '+esc(recCh.title),'book','secondary dnaCta'):btn('learn','Choose learning path','book','secondary dnaCta'))+'</div></div>';
 const mistakes=topMistakes(state,3);
 const weakTopics=getWeakTopics(state,chapters,{limit:3,category:'aptitude'});
 const reviewQCount=listReviewQueue(state).length;
 const reviewHtml=(mistakes.length||weakTopics.length||reviewQCount)?'<div class="dnaReview"><div class="spread"><small>Targeted practice</small>'+(weakTopics.length?btn('startWeakDrill','Drill weak topics','bulb','secondary dnaCta'):mistakes.length?btn('reviewMistake:'+mistakes[0].world+':'+mistakes[0].mechanic,'Practice ('+mistakes.length+')','bulb','secondary dnaCta'):'')+'</div><div class="mistakeChips">'+mistakes.map(m=>'<button class="mistakeChip" data-act="reviewMistake:'+m.world+':'+m.mechanic+'">'+esc(mechanics[m.world][mapMechanicForPlayer(m.world,m.mechanic,state)])+'</button>').join('')+weakTopics.map(w=>'<button class="mistakeChip" data-act="startWeakDrill:'+esc(w.key)+'">'+esc(w.label)+' ('+w.accuracyPct+'%)</button>').join('')+(reviewQCount?'<button class="mistakeChip" data-act="startReviewDrill">Review missed ('+reviewQCount+')</button>':'')+'</div></div>':'';
 return '<section class="dnaCard"><div class="spread"><div><h2>Skill Breakdown</h2></div><div class="row"><small class="meta">'+calLabel+'</small>'+trendToggle+'</div></div><div class="dnaChartWrap">'+renderDnaRadar(dna,dnaShowBaseline)+legend+'</div><div class="dnaInsights">'+topHtml+focusHtml+'</div>'+reviewHtml+'<div class="dnaTrend"><small>Recent change</small><div class="dnaDeltaRow">'+deltaText+'</div></div><p class="dnaNote">Based on your recent accuracy, hints, and pace.</p></section>';
}
function rankBanner(earnedCount,badgeTotal){
 const done=total(),stars=starCount();
 const stars3=Object.values(state.stars).filter(x=>x===3).length;
 const rate=done?Math.round(100*stars3/done):0;
 const st=state.stats||defaults.stats,aptSum=aptitudeSummary(state);
 const totalSolved=Math.max(done+aptSum.levelsCleared+state.practice+Object.keys(state.days).length+(st.endless||0),st.solved||0);
 const pct=Math.min(100,Math.round(100*(done+aptSum.levelsCleared)/Math.max(1,1200+aptSum.totalLevels)));
 const rank=rankTitleFor(totalSolved);
 const metrics=[
  [done,'/ 1,200 levels'],
  [stars,'/ 3,600 ★'],
  [aptSum.levelsCleared+' / '+aptSum.totalLevels,'Aptitude levels'],
  [aptSum.starsEarned+' / '+aptSum.maxStars,'Aptitude ★']
 ];
 return '<section class="rankHero"><div class="rankTop"><div class="grow"><h2>'+rank+'</h2></div><small class="meta">'+earnedCount+' / '+badgeTotal+' badges</small></div><div class="progress"><i style="'+progStyle(pct)+'"></i></div><div class="summaryStats">'+metrics.map(([v,l])=>'<div><strong>'+v+'</strong><small>'+l+'</small></div>').join('')+'</div></section>';
}
function achievements(){
 if(syncBadges().length)save();
 screen('achievements');
 const viewAnim=consumeViewAnim();
 const all=badges.map(([title,desc,goal,get,ic])=>({title,desc,goal,progress:Math.min(goal,get()),ic,earned:!!state.badges[title]}));
 const earned=all.filter(b=>b.earned),pending=all.filter(b=>!b.earned).sort((a,b)=>b.progress/b.goal-a.progress/a.goal || a.goal-b.goal);
 function card(b){
   const pct=Math.min(100,Math.round(100*b.progress/Math.max(1,b.goal)));
   return '<article class="panel achCard"><div class="spread"><strong>'+b.title+'</strong><span class="reward">'+(b.earned?icon('check')+' Earned':'In progress')+'</span></div><p>'+b.desc+'</p><div class="spread"><small>'+b.progress+' / '+b.goal+'</small><small>'+(b.earned?'Done':b.progress>=b.goal?'Ready':'In progress')+'</small></div><div class="progress" role="progressbar" aria-label="'+esc(b.title)+' progress" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><i style="'+progStyle(pct)+'"></i></div></article>';
 }
 const group=(name,items)=>items.length?'<section><h2>'+name+'</h2><div class="achGrid">'+items.map(card).join('')+'</div></section>':'';
 main.innerHTML='<div class="'+(viewAnim||'').trim()+'"><div class="sectionHead"><h1 class="pageTitle">Progress</h1><span class="meta">'+earned.length+' / '+all.length+' badges</span></div>'+rankBanner(earned.length,all.length)+btn('learn','Continue learning','book','primary')+group('Next milestone',pending.slice(0,1))+mindDnaCard()+skillProfile()+statsDashboard()+group('Earned badges',earned)+group('More milestones',pending.slice(1))+'</div>';
}
function pillarMeta(id){return aptitudePillars.find(p=>p.id===id)||aptitudePillars[0]}
function renderRefTable(tbl){
 if(!tbl)return '';
 return '<div class="refTableWrap"><table class="refTable">'+(tbl.caption?'<caption>'+esc(tbl.caption)+'</caption>':'')+'<thead><tr>'+tbl.headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+tbl.rows.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function formulaList(ch){
 return '<div class="formulaRuleList">'+ch.formulas.map(f=>'<div class="formulaRuleRow"><strong>'+esc(f.name)+'</strong><code>'+esc(f.expr)+'</code><small>'+esc(f.note)+'</small></div>').join('')+'</div>';
}
function focusStudySection(id){
 const section=document.getElementById?.(id);
 if(section){if(section.tagName==='DETAILS')section.open=true;section.focus({preventScroll:true});section.scrollIntoView({block:'start'});}
}
document.addEventListener('change',e=>{
 if(e.target.id==='firstTopic' && curriculum(state.player).some(ch=>ch.id===e.target.value)){state.player.firstTopic=e.target.value;save();}
 if(e.target.name==='firstActivity'){action('startAt:'+e.target.value);return;}
 if(e.target.id==='sheetPicker'&&e.target.value)focusStudySection(e.target.value);
});
function learnHub(){
 screen('learn');game=null;returnGame=null;drillSession=null;
 const pageAnim=consumeViewAnim();
 const tabSwitched=!pageAnim&&(lastLearnView.tab!==null&&(lastLearnView.tab!==learnTab||lastLearnView.pillar!==learnPillar));
 lastLearnView={tab:learnTab,pillar:learnPillar};
 const path=learningPath(state.player);
 if(!path){
  main.innerHTML='<section class="wizardCard"><h1>Choose your study plan</h1>'+learningFields(state.player)+btn('saveStudyPath','Open my lessons','book','primary')+'</section>';
  return;
 }
 const aptitudeChapters=curriculum(state.player);
 const pillars=aptitudePillars.filter(p=>aptitudeChapters.some(ch=>ch.pillar===p.id));
 if(!pillars.some(p=>p.id===learnPillar)) learnPillar='all';
 const chaptersForPillar=id=>aptitudeChapters.filter(ch=>id==='all'||ch.pillar===id);
 const apt=ensureAptitudeState(state),sum=aptitudeSummary(state);
 const reviewItems=listReviewQueue(state),savedQuestions=listBookmarkedQuestions(state),weakTopics=getWeakTopics(state,aptitudeChapters,{limit:4,category:'aptitude'});
 const firstTopic=aptitudeChapters.find(ch=>ch.id===state.player.firstTopic&&!apt.completed[ch.id]);
 const nextChapter=firstTopic||aptitudeChapters.find(ch=>!apt.completed[ch.id])||aptitudeChapters[0];
 const chPct=Math.round(100*sum.readCount/Math.max(1,sum.total));
 const lvlPct=Math.round(100*sum.levelsCleared/Math.max(1,sum.totalLevels));
 const studyBanner='<section class="studyBanner"><div class="studyCopy"><span class="focusBadge">Recommended next</span><strong>'+esc(nextChapter.title)+'</strong><small>'+esc(nextChapter.subtitle)+' · '+esc(nextChapter.readTime)+' read</small></div>'+btn('chapter:'+nextChapter.id,'Open lesson','book','primary compactBtn')+'</section>';
 const adaptiveBanner=(weakTopics.length||reviewItems.length)?'<section class="studyBanner adaptiveBanner"><div class="studyCopy"><span class="focusBadge warn">'+(reviewItems.length?'Review ready':'Needs focus')+'</span><strong>'+(reviewItems.length?reviewItems.length+' missed question'+(reviewItems.length===1?'':'s')+' waiting':'Weakest topic: '+esc(weakTopics[0].label))+'</strong><small>'+(weakTopics.length?esc(weakTopics[0].label)+' · '+weakTopics[0].accuracyPct+'% accuracy · '+weakTopics[0].avgSec+'s avg':'Practice missed questions with step-by-step explanations')+'</small></div><div class="row">'+(reviewItems.length?btn('startReviewDrill','Review ('+reviewItems.length+')','bulb','primary compactBtn'):'')+(weakTopics.length?btn('startWeakDrill','Drill weak topics','play','secondary compactBtn'):'')+'</div></section>':'';
 const spotlightGrid=(sum.readCount<sum.total&&learnTab==='chapters'&&learnPillar==='all')||((weakTopics.length||reviewItems.length)&&learnTab==='chapters')
  ?'<div class="studyActionGrid">'+(sum.readCount<sum.total&&learnPillar==='all'?studyBanner:'')+adaptiveBanner+'</div>'
  :'';
 const tabBtn=(a,t,selected)=>'<button class="'+(selected?'on':'')+'" data-act="'+a+'" role="tab" aria-selected="'+(selected?'true':'false')+'">'+t+'</button>';
 const modeTabs='<div class="seg fourCol learnModeSeg" role="tablist" aria-label="Study views">'+
  tabBtn('learnTab:chapters','Chapters ('+sum.total+')',learnTab==='chapters')+
  tabBtn('learnTab:formulas','Formula Sheet',learnTab==='formulas')+
  tabBtn('learnTab:saved','Saved ('+(sum.bookmarkCount+savedQuestions.length)+')',learnTab==='saved')+
  tabBtn('learnTab:review','Review ('+reviewItems.length+')',learnTab==='review')+
  '</div>';
 const pillarBar=(learnTab==='saved'||learnTab==='review')?'':'<div class="filterBar" role="tablist" aria-label="Aptitude topics">'+
  [['all','All'],...pillars.map(p=>[p.id,p.short])].map(([id,lbl])=>tabBtn('learnFilter:'+id,esc(lbl),learnPillar===id)).join('')+
  '</div>';

 let bodyHtml='';
 if(learnTab==='review'){
  const weakListHtml=weakTopics.length
   ?'<div class="reviewSection"><div class="spread"><h2>Weakest Topics</h2><small class="meta">Ordered by accuracy &amp; pace</small></div><div class="weakTopicGrid">'+weakTopics.map(w=>'<div class="weakTopicCard"><div class="grow"><strong>'+esc(w.label)+'</strong><small>'+w.accuracyPct+'% accuracy · '+w.avgSec+'s avg · '+w.attempts+' tries</small><div class="progress miniProg"><i style="'+progStyle(Math.max(8,w.accuracyPct))+'"></i></div></div>'+btn('startWeakDrill:'+esc(w.key),'Drill 5 Qs','play','secondary compactBtn')+'</div>').join('')+'</div></div>'
   :'';
  const queueHtml=reviewItems.length
   ?'<div class="reviewSection"><div class="spread"><h2>Mistake Review Queue ('+reviewItems.length+')</h2>'+btn('startReviewDrill','Practice missed ('+Math.min(10,reviewItems.length)+')','play','primary compactBtn')+'</div><ul class="drillRevList">'+reviewItems.slice(0,25).map(item=>'<li class="drillRevItem bad"><div class="spread"><span class="revTitleRow"><strong>'+esc(item.topic)+'</strong><span class="missedTag">Missed '+item.missedCount+'×</span></span><button class="subtle compactBtn" data-act="dismissReview:'+esc(item.id)+'">Clear</button></div><span>'+esc(item.q)+'</span><small>Correct: '+esc(item.choices[item.ans])+'</small>'+(item.explain?'<div class="drillRevExplain">'+renderMethod(item.explain)+'</div>':'')+'</li>').join('')+'</ul></div>'
   :'<section class="panel emptyStudy"><h2>Review queue is clear</h2><p class="muted">Missed questions from drills and quizzes automatically land here with their explanations so you can master them.</p>'+(weakTopics.length?btn('startWeakDrill','Drill weak topics','play','secondary'):btn('learnTab:chapters','Browse chapters','book','secondary'))+'</section>';
  bodyHtml=weakListHtml+queueHtml;
 }else if(learnTab==='saved'||learnTab==='formulas'){
  const list=learnTab==='saved'?aptitudeChapters.filter(c=>apt.bookmarks[c.id]):chaptersForPillar(learnPillar);
  const savedQsHtml=(learnTab==='saved'&&savedQuestions.length)
   ?'<div class="reviewSection"><div class="spread"><h2>Saved Questions ('+savedQuestions.length+')</h2>'+btn('startBookmarkDrill','Practice saved ('+Math.min(10,savedQuestions.length)+')','play','primary compactBtn')+'</div><ul class="drillRevList">'+savedQuestions.slice(0,25).map(q=>'<li class="drillRevItem"><div class="spread"><strong>'+esc(q.topic)+'</strong><button class="subtle compactBtn" data-act="unbookmarkQ:'+esc(q.id)+'">Remove</button></div><span>'+esc(q.q)+'</span><small>Answer: '+esc(q.choices[q.ans])+'</small>'+(q.explain?'<div class="drillRevExplain">'+renderMethod(q.explain)+'</div>':'')+'</li>').join('')+'</ul></div>'
   :'';
  bodyHtml=list.length||savedQsHtml
   ?(list.length?'<label class="sheetPicker">Jump to chapter<select id="sheetPicker"><option value="">Choose a chapter</option>'+list.map(c=>'<option value="sheet-'+c.id+'">'+esc(c.title)+'</option>').join('')+'</select></label><div class="formulaSheetList">'+list.map(c=>{
    const pil=pillarMeta(c.pillar),saved=!!apt.bookmarks[c.id];
    return '<section class="sheetGroup" id="sheet-'+c.id+'" tabindex="-1"><div class="spread"><div><span class="eyebrow">'+esc(pil.name)+'</span><h3>'+esc(c.title)+'</h3></div><button class="iconBtn miniIconBtn '+(saved?'savedOn':'')+'" data-act="toggleBookmark:'+c.id+'" aria-pressed="'+(saved?'true':'false')+'" aria-label="'+(saved?'Remove bookmark for ':'Bookmark ')+esc(c.title)+'">'+icon('bookmark')+'</button></div>'+formulaList(c)+renderRefTable(c.refTable)+'<div class="row">'+btn('chapter:'+c.id,'Read lesson','book','secondary compactBtn')+btn('chapterPractice:'+c.id,'Practice levels','play','secondary compactBtn')+'</div></section>';
   }).join('')+'</div>':'')+savedQsHtml
   :'<section class="panel emptyStudy"><p class="muted">Bookmark a chapter or question to keep its formulas and explanations here.</p>'+btn('learnTab:chapters','Browse chapters','book','secondary')+'</section>';
 }else{
  const activePillars=learnPillar==='all'?pillars:pillars.filter(p=>p.id===learnPillar);
  bodyHtml='<div class="syllabusTracks unitPathList">'+activePillars.map((pil,unitIdx)=>{
   const items=chaptersForPillar(pil.id);
   const doneInPillar=items.filter(c=>apt.completed[c.id]).length;
   const unitPct=Math.round(100*doneInPillar/Math.max(1,items.length));
   const rows=items.map(c=>{
    const idx=aptitudeChapters.findIndex(x=>x.id===c.id)+1;
    const numTxt=String(idx).padStart(2,'0');
    const isRead=!!apt.completed[c.id],isSaved=!!apt.bookmarks[c.id];
    const isCurrent=!isRead&&c.id===nextChapter.id;
    const nodeCls=isRead?'done':isCurrent?'current':'upcoming';
    const lvlChips=[1,2,3].map(t=>{
     const rec=apt.levels[levelKey(c.id,t)];
     const st=rec?(rec.stars||0):(t===1&&(apt.drills[c.id]?.best||0)>=3?(apt.drills[c.id].best>=5?3:apt.drills[c.id].best>=4?2:1):0);
     const open=isLevelUnlocked(state,c.id,t);
     return '<span class="lvlChip '+(st?'cleared':open?'open':'locked')+'">L'+t+(st?' ★'+st:'')+'</span>';
    }).join('');
    const metaBits=[c.readTime,c.formulas.length+(c.formulas.length===1?' formula':' formulas')].join(' · ');
    const isStarter=c.id===state.player?.firstTopic&&!isRead;
    const isJustDone=isRead&&c.id===justCompletedChapterId;
    const stateTag=isRead?'<span class="focusBadge">Completed</span>':isCurrent?'<span class="unitStartPill">Start</span>':isStarter?'<span class="focusBadge">Starter</span>':'';
    return '<div class="syllabusRow unitNode '+nodeCls+(isJustDone?' justDone':'')+'">'
     +'<button class="syllabusMain" data-act="chapter:'+c.id+'">'
     +'<span class="sylNum unitStepMarker '+(isRead?'read':isCurrent?'active':'')+'">'+(isRead?icon('check'):isCurrent?icon('play'):numTxt)+'</span>'
     +'<span class="sylCopy"><strong>'+esc(c.title)+'</strong><small>'+esc(c.subtitle)+'</small><span class="sylMetaRow"><span class="sylMeta">'+esc(metaBits)+'</span>'+stateTag+'<span class="lvlChipRow">'+lvlChips+'</span></span></span>'
     +'</button>'
     +'<button class="iconBtn miniIconBtn '+(isSaved?'savedOn':'')+'" data-act="toggleBookmark:'+c.id+'" aria-pressed="'+(isSaved?'true':'false')+'" aria-label="'+(isSaved?'Remove bookmark':'Save formulas')+' for '+esc(c.title)+'" title="Bookmark">'+icon('bookmark')+'</button>'
     +'</div>';
   }).join('');
   return '<section class="trackSection unitSection"><div class="trackHead unitHead"><div class="grow"><span class="eyebrow">Unit '+(unitIdx+1)+'</span><h2>'+esc(pil.name)+'</h2><div class="progress unitProg"><i style="'+progStyle(unitPct)+'"></i></div></div><span class="trackCountPill">'+doneInPillar+'/'+items.length+' done</span></div><div class="syllabusList unitPath">'+rows+'</div></section>';
  }).join('')+'</div>';
 }
 justCompletedChapterId=null;
 main.innerHTML='<div class="learnPage'+(pageAnim?' '+pageAnim:'')+'">'
  +'<div class="learnTop"><div class="spread"><div class="grow"><div class="learnTitleRow"><h1 class="pageTitle">Lessons</h1><span class="focusBadge">'+esc(path.label)+'</span><span class="meta">'+esc(state.experience||'Beginner')+'</span>'+btn('setSub:profile','Adjust plan','','subtle compactBtn')+'</div><div class="learnProgBarWrap"><div class="spread"><small class="learnMetaLine">'+sum.readCount+' / '+sum.total+' chapters · '+sum.levelsCleared+' / '+sum.totalLevels+' tiers ('+sum.starsEarned+' ★)</small><small class="meta">'+lvlPct+'%</small></div><div class="progress"><i style="'+progStyle(Math.max(chPct,lvlPct))+'"></i></div></div></div><div class="row">'+btn('placementHub','Placement Prep','award','secondary compactBtn')+btn('startMixedQuiz','Mixed quiz · 5 questions','play','primary compactBtn')+'</div></div></div>'
  +spotlightGrid+modeTabs+pillarBar+'<div class="learnTabBody'+(tabSwitched?' learnTabPane':'')+'">'+bodyHtml+'</div></div>';
}
function topicLevelGridHtml(ch,{maxVisible=0}={}){
 if(!ch)return '';
 const tp=topicProgressSummary(state,ch);
 const topicLvls=topicLevelsForChapter(ch);
 const visibleLvls=maxVisible>0?topicLvls.slice(0,maxVisible):topicLvls;
 const ringCircumference=175.9;
 const ringOffset=(ringCircumference*(1-tp.pct/100)).toFixed(1);
 const topicRingHtml='<div class="topicRingHero" aria-label="Topic mastery"><div class="topicRingWrap"><svg viewBox="0 0 68 68" class="topicRingSvg" aria-hidden="true"><circle cx="34" cy="34" r="28" class="topicRingBg"/><circle cx="34" cy="34" r="28" class="topicRingFill" stroke-dasharray="'+ringCircumference+'" stroke-dashoffset="'+ringOffset+'"/></svg><span class="topicRingPct">'+tp.pct+'%</span></div><div class="topicRingCopy"><strong>'+tp.clearedLevels+' / '+tp.totalLevels+' Levels Cleared</strong><small>★ '+tp.starsEarned+' / '+tp.maxStars+' stars · 5 Qs per level · Pass 3/5 to unlock</small></div></div>';
 const topicPillsHtml=visibleLvls.map(lvl=>{
  const open=isTopicLevelUnlocked(state,ch.id,lvl.levelNum);
  const rec=topicLevelRecord(state,ch.id,lvl.levelNum);
  const st=rec?(rec.stars||0):0;
  const numStr=String(lvl.levelNum).padStart(2,'0');
  const starsHtml=open
   ?'<span class="topicPillStars" aria-label="'+st+' of 5 stars">'+Array.from({length:5},(_,i)=>'<span class="tStar'+(i<st?' on':'')+'">★</span>').join('')+'</span>'
   :'<span class="topicPillLock" aria-label="Locked">'+icon('lock')+'</span>';
  return '<button class="topicLevelPill '+(open?(st>0?'cleared':'open'):'locked')+'" data-act="startTopicLevel:'+ch.id+':'+lvl.levelNum+'" '+(open?'':'disabled')+' title="Level '+numStr+' · '+esc(lvl.label)+'"><span class="topicPillTop"><span class="topicPillNum">'+numStr+'</span>'+starsHtml+'</span><small class="topicPillDiff">'+esc(lvl.label)+'</small></button>';
 }).join('');
 const moreLink=(maxVisible>0&&topicLvls.length>maxVisible)?'<div class="topicMoreRow">'+btn('chapter:'+ch.id,'See all '+topicLvls.length+' levels','right','subtle compactBtn')+'</div>':'';
 return '<div class="topicLevelsSection">'+topicRingHtml+'<div class="topicLevelGrid">'+topicPillsHtml+'</div>'+moreLink+'</div>';
}
function openChapter(id){
 const aptitudeChapters=curriculum(state.player);
 if(!aptitudeChapters.some(ch=>ch.id===id)) return learnHub();
 const ch=chapterById(id);
 activeChapterId=ch.id;
 drillSession=null;
 const isStarterWalkthrough=starterWalkthrough;
 starterWalkthrough=false;
 const apt=ensureAptitudeState(state);
 screen('chapter');
 const viewAnim=consumeViewAnim();
 const dirCls=chapterAnimDir==='next'?'stepNext':chapterAnimDir==='prev'?'stepPrev':chapterAnimDir===''?'':(viewAnim||'viewEnter');
 chapterAnimDir='in';
 const pil=pillarMeta(ch.pillar),isSaved=!!apt.bookmarks[ch.id];
 const idx=aptitudeChapters.findIndex(c=>c.id===ch.id);
 const prev=idx>0?aptitudeChapters[idx-1]:null,next=idx>=0&&idx<aptitudeChapters.length-1?aptitudeChapters[idx+1]:null;
 const starterBanner=isStarterWalkthrough
  ?'<section class="studyBanner starterBanner" role="region" aria-label="Starter walkthrough"><div class="studyCopy"><span class="focusBadge">Starter walkthrough</span><strong>Step through Example 1 below, then try 5 questions or return Home.</strong></div><div class="row">'+btn('startDrill:'+ch.id+':1','Practice 5 Qs','play','primary compactBtn')+btn('home','Go to Home','home','secondary compactBtn')+'</div></section>'
  :'';
 const diagramHtml=chapterDiagram(ch.id);
 const topicGridHtml=topicLevelGridHtml(ch);
 const conceptBite='<section class="conceptBiteCard" aria-label="Quick concept bite"><div class="spread"><span class="focusBadge">Quick Concept</span><span class="meta">'+esc(ch.readTime)+'</span></div><p class="conceptBiteLead">'+esc(ch.keyIdea||ch.concept[0]||'')+'</p>'+formulaList({...ch,formulas:ch.formulas.slice(0,1)})+'<div class="conceptBiteActions">'+btn('startDrill:'+ch.id+':1','Practice 5 Questions','play','primary')+(ch.practiceLink?btn('practiceMech:'+ch.practiceLink.world+':'+ch.practiceLink.mechanic,esc(ch.practiceLink.label),'game','secondary'):'')+'</div></section>';
 const conceptHtml='<details class="lessonDetail" '+(isStarterWalkthrough?'open':'')+'><summary>Full concept &amp; visual guide</summary><section class="lessonProse">'+ch.concept.map(p=>'<p>'+esc(p)+'</p>').join('')
  +(diagramHtml?'<figure class="lessonDiagram">'+diagramHtml+(ch.id==='data-interpretation'?'<figcaption>Example sales figures</figcaption>':'')+'</figure>':'')
  +'</section></details>';
 const formulasHtml='<details class="lessonDetail" id="chapterFormulas" tabindex="-1"><summary>Formulas &amp; Shortcuts</summary><strong>'+esc(ch.noteTitle)+'</strong><p>'+esc(ch.keyIdea)+'</p>'
  +formulaList({...ch,formulas:ch.formulas})+renderRefTable(ch.refTable)+(ch.trap?'<p>'+esc(ch.trap)+'</p>':'')
  +'<button class="secondary compactBtn'+(isSaved?' on':'')+'" data-act="toggleBookmark:'+ch.id+'" aria-pressed="'+isSaved+'">'+icon('bookmark')+(isSaved?'Saved':'Save formulas')+'</button></details>';
 const examplesHtml='<section class="lessonSection" id="chapterExamples" tabindex="-1"><h2>Worked Examples</h2><div class="exampleAcc">'+ch.examples.map((ex,i)=>'<details class="exampleEntry" '+(i===0?'open':'')+'><summary><span><strong>Example '+(i+1)+':</strong> '+esc(ex.q)+'</span></summary><div class="exampleBody"><ol class="exSteps">'+ex.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><div class="exAns">Answer: <strong>'+esc(ex.ans)+'</strong></div></div></details>').join('')+'</div></section>';
 const tierCards=levelTiers.map(lt=>{
  const unlockedLvl=isLevelUnlocked(state,ch.id,lt.tier);
  const rec=apt.levels[levelKey(ch.id,lt.tier)];
  const legacyPass=lt.tier===1&&!rec&&(apt.drills[ch.id]?.best||0)>=3;
  const stars=rec?(rec.stars||0):(legacyPass?starsForDrill(apt.drills[ch.id].best,5,1,0):0);
  const best=rec?rec.best:(legacyPass?apt.drills[ch.id].best:0);
  const tierDescription=ch.id.startsWith('class-') && lt.tier===2?'Apply the rule to five practice questions':lt.desc;
  const meta=stars>0
   ?('★'.repeat(stars)+'☆'.repeat(3-stars)+' · Best '+best+'/5'+(rec?.bestTime?' · '+rec.bestTime+'s':''))
   :unlockedLvl?((lt.timed&&state.settings.relaxedMode?'Multi-step problems · Untimed in relaxed mode':tierDescription)):'Pass Level '+(lt.tier-1)+' (3/5) to unlock';
  const btnCls=unlockedLvl?(stars>0?'tierCard done':'tierCard ready'):'tierCard locked';
  return '<button class="'+btnCls+'" data-act="startDrill:'+ch.id+':'+lt.tier+'" '+(unlockedLvl?'':'disabled')+'>'
   +'<div class="spread"><strong>Level '+lt.tier+' · '+esc(ch.id.startsWith('class-')?['Explore','Practice','Challenge'][lt.tier-1]:lt.name)+'</strong><span class="tierBadge">'+(unlockedLvl?(stars>0?'★'.repeat(stars):'Play'):icon('lock'))+'</span></div>'
   +'<small>'+esc(meta)+'</small></button>';
 }).join('');
 const setPicker=ch.bank?'<label class="field">Practice set<select id="prepSet" aria-label="Practice set"><option value="">Next set for this level</option>'+Array.from({length:Math.ceil(ch.bank.length/5)},(_,i)=>'<option value="'+i+'">Questions '+(i*5+1)+'–'+Math.min(i*5+5,ch.bank.length)+'</option>').join('')+'</select></label>':'';
 const practiceHtml='<details class="lessonDetail" id="chapterPractice" tabindex="-1"><summary>Practice This Topic by level (L1–L3)</summary>'+setPicker+'<div class="levelTierGrid">'+tierCards+'</div><p class="muted">Score 60% to complete each level.</p></details>';
 const noteHtml='<details class="lessonDetail" id="chapterNotes" tabindex="-1"><summary>My notes</summary><textarea id="chapterNote" aria-label="My notes" class="appInput" rows="4" maxlength="4000" aria-describedby="noteHint" placeholder="Write a rule, a shortcut or a question to revisit.">'+esc(apt.notes[ch.id]||'')+'</textarea><small id="noteHint" class="muted">Saved automatically on this device for this profile.</small></details>';
 const quizHtml='<details class="lessonDetail" id="chapterQuiz" tabindex="-1"><summary>Chapter quiz (10 Qs)</summary><p>Answer 10 questions from this chapter. Score '+chapterPassScore+'/10 to unlock completion.</p>'+(apt.quizBest[ch.id]!=null?'<p>Best score: '+apt.quizBest[ch.id]+'/10</p>':'')+'<div class="practiceBtns">'+btn('chapterTest:'+ch.id,apt.quizBest[ch.id]!=null?'Retake quiz':'Take chapter quiz','play','secondary')+completionButton(ch.id,apt)+'</div></details>';
 const pagerHtml='<div class="chapterPager">'+(prev?btn('chapter:'+prev.id,esc(prev.title),'back','secondary'):'<span></span>')+(next?btn('chapter:'+next.id,esc(next.title)+icon('right'),'','secondary'):'<span></span>')+'</div>';
 main.innerHTML='<article class="chapterPage'+(dirCls?' '+dirCls:'')+'"><header class="lessonHeader"><div class="spread"><span class="eyebrow" style="color:'+pil.color+'">Chapter '+(idx+1)+' · '+esc(pil.name)+'</span><span class="chapterStatusMeta">'+(apt.completed[ch.id]?'<span class="focusBadge'+(justCompletedChapterId===ch.id?' freshCompletion':'')+'">Completed</span>':'')+'<span class="meta">'+esc(ch.readTime)+' read</span></span></div><h1 class="pageTitle">'+esc(ch.title)+'</h1></header>'+starterBanner+topicGridHtml+conceptBite+conceptHtml+formulasHtml+examplesHtml+practiceHtml+quizHtml+noteHtml+pagerHtml+'</article>';
}
function startTopicLevel(id,levelNum=1){
 if(!curriculum(state.player).some(ch=>ch.id===id))return learnHub();
 const ch=chapterById(id),lvls=topicLevelsForChapter(ch);
 const n=Math.max(1,Math.min(lvls.length,Number(levelNum)||1));
 if(!isTopicLevelUnlocked(state,ch.id,n)){toast('Score at least 3/5 on Level '+String(n-1).padStart(2,'0')+' to unlock.');return;}
 const lvl=lvls[n-1];
 if(!lvl||!lvl.questions.length){toast('Level questions unavailable.');return;}
 activeChapterId=ch.id;
 const questions=lvl.questions.map(q=>({...q,chapterId:ch.id,topicTitle:ch.title}));
 drillSession={kind:'topic_level',chapterId:ch.id,levelNum:n,tier:lvl.tier||1,title:ch.title+' · Level '+String(n).padStart(2,'0'),questions,index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:false,parSec:0,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0};
 markFirstLearningAction('drill','topic_level');
 track('session_started',{mode:'chapter',category:ch.id,difficulty:lvl.tier||1,question_count:questions.length});
 screen('drill');
 renderDrill();
}
function drillTimeText(){
 if(!drillSession)return '4:00';
 const elapsed=Math.floor(((drillSession.adStartedAt??Date.now())-drillSession.startTime)/1000);
 const left=Math.max(0,(drillSession.parSec||240)-elapsed);
 return Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
}
function startDrill(id,tier=1){
 if(!curriculum(state.player).some(ch=>ch.id===id)) return learnHub();
 const ch=chapterById(id),t=[1,2,3].includes(Number(tier))?Number(tier):1,apt=ensureAptitudeState(state);
 if(!isLevelUnlocked(state,ch.id,t)){toast('Pass Level '+(t-1)+' (at least 3/5) to unlock Level '+t+'.');return;}
 activeChapterId=ch.id;
 const prev=apt.levels[levelKey(ch.id,t)];
 const attempts=prev?.attempts||(t===1?apt.drills[ch.id]?.attempts||0:0);
 const selected=ch.bank?$('#prepSet')?.value:null;
 const offset=Number(selected)*5;
 const rawQs=(selected&&ch.bank.length)?ch.bank.slice(offset,offset+5):buildLevelDrill(ch.id,t,attempts);
 const questions=[];
 const seen=new Set();
 function addQuestions(pool){
  for(const q of pool){
   if(questions.length===5)break;
   if(!validateRuntimeQuestion(q,ch.id)||seen.has(q.q))continue;
   seen.add(q.q);
   questions.push({...q,chapterId:ch.id,topicTitle:ch.title});
  }
 }
 addQuestions(rawQs);
 if(questions.length<5)addQuestions(ch.bank||[]);
 if(questions.length<5)addQuestions(Object.values(ch.levels||{}).flat());
 if(!questions.length){toast('Could not load drill questions for this chapter.');return;}
 const tierMeta=levelTiers[t-1];
 drillSession={kind:'chapter',chapterId:ch.id,tier:t,title:ch.title+' · Level '+t+' ('+(ch.id.startsWith('class-')?['Explore','Practice','Challenge'][t-1]:tierMeta.name)+')',questions,index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:tierMeta.timed&&!state.settings.relaxedMode,parSec:tierMeta.parSec||240,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0};
 markFirstLearningAction('drill','chapter');
 track('session_started',{mode:'chapter',category:ch.pillar||ch.id,difficulty:t,question_count:questions.length});
 screen('drill');
 renderDrill();
}
function completionButton(id,apt){
 const done=!!apt.completed[id],enabled=!done && apt.quizBest[id]>=chapterPassScore;
 return '<button class="secondary" data-act="completeChapter:'+id+'" '+(enabled?'':'disabled')+'>'+ (done?'Chapter completed':'Mark chapter complete')+'</button>';
}
document.addEventListener('input',ev=>{
 if(page!=='chapter'||ev.target.id!=='chapterNote')return;
 const notes=ensureAptitudeState(state).notes;
 if(ev.target.value)notes[activeChapterId]=ev.target.value.slice(0,4000);
 else delete notes[activeChapterId];
 save('chapter_note');
});
function startChapterQuiz(id){
 if(!curriculum(state.player).some(ch=>ch.id===id))return learnHub();
 activeChapterId=id;
 const ch=chapterById(id);
 const questions=buildChapterQuiz(id).filter(q=>validateRuntimeQuestion(q,id));
 if(!questions.length){toast('No quiz questions available for this chapter.');return;}
 drillSession={kind:'assessment',chapterId:id,title:ch.title+' · Chapter quiz',questions,index:0,answers:[],revealed:false,finished:false,score:0,timed:false,startTime:Date.now(),qStart:Date.now(),qTimes:[]};
 markFirstLearningAction('quiz','assessment');
 track('session_started',{mode:'assessment',category:ch.pillar||id,difficulty:2,question_count:questions.length});
 screen('drill');renderDrill();
}
function startMixedQuiz(){
 const seed=(Date.now()^(state.stats?.solved||0)*131)>>>0;
 const questions=buildMixedAptitudeQuiz(seed,curriculum(state.player)).filter(q=>validateRuntimeQuestion(q,'mixed'));
 if(!questions.length) return learnHub();
 drillSession={kind:'mixed',chapterId:null,tier:2,title:'Mixed Aptitude Quiz',questions,index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:false,parSec:0,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0};
 markFirstLearningAction('quiz','mixed');
 track('session_started',{mode:'mixed',category:'all',difficulty:2,question_count:questions.length});
 screen('drill');
 renderDrill();
}
function startWeakDrill(targetKey=null){
 const chapters=curriculum(state.player);
 const weak=getWeakTopics(state,chapters,{limit:5,category:'aptitude'});
 const questions=buildWeakTopicDrill(state,chapters,targetKey||null,Date.now());
 if(!questions.length){toast('Solve a few drills first or pick a chapter to build your weak-topic queue.');return;}
 const targetInfo=targetKey?weak.find(w=>w.key===targetKey):weak[0];
 drillSession={kind:'weak_drill',chapterId:null,tier:2,targetKey:targetKey||null,title:targetInfo?('Weak-Topic Drill · '+targetInfo.label):'Adaptive Weak-Topic Drill',questions,index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:false,parSec:0,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0};
 markFirstLearningAction('drill','weak_drill');
 track('weak_topic_drill_started',{topic:targetInfo?.label||'mixed_weak',question_count:questions.length,avg_accuracy_pct:targetInfo?.accuracyPct??0});
 track('session_started',{mode:'weak_drill',category:targetInfo?.label||'adaptive',difficulty:2,question_count:questions.length});
 screen('drill');
 renderDrill();
}
function startReviewDrill(){
 const questions=buildReviewQueueDrill(state,10);
 if(!questions.length){toast('Your mistake review queue is empty!');return;}
 drillSession={kind:'review_queue',chapterId:null,tier:2,title:'Mistake Review Queue',questions,index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:false,parSec:0,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0,resolvedCount:0};
 markFirstLearningAction('review','review_queue');
 track('session_started',{mode:'review_queue',category:'mistakes',difficulty:2,question_count:questions.length});
 screen('drill');
 renderDrill();
}
function startBookmarkDrill(){
 const questions=buildBookmarkDrill(state,10);
 if(!questions.length){toast('No saved questions yet. Tap the bookmark icon on any question.');return;}
 drillSession={kind:'bookmark_drill',chapterId:null,tier:2,title:'Saved Questions Practice',questions,index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:false,parSec:0,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0};
 markFirstLearningAction('drill','bookmark_drill');
 track('session_started',{mode:'bookmark_drill',category:'bookmarks',difficulty:2,question_count:questions.length});
 screen('drill');
 renderDrill();
}
const placementAdUnitId=()=>appConfig.admobRewardedPlacementId||appConfig.admobRewardedHintId||'';
function placementUnlockBarHtml(pack,{isResults=false}={}){
 const isOnline=typeof globalThis.navigator==='undefined'||globalThis.navigator.onLine!==false;
 const adReady=isRewardedAdAvailable(placementAdUnitId());
 const billingReady=isBillingAvailable();
 const price=esc(appConfig.placementPackPrice||'₹99');
 const title=isResults?'Unlock Full Step-by-Step Solutions':'Unlock Remaining Questions ('+pack.questionCount+' total)';
 const finishBtn=(!isResults&&drillSession&&!drillSession.finished)?btn('finishPlacementPreview','See preview score','','primary'):'';
 if(!adReady&&!billingReady){
  return '<section class="placementUnlockBar" role="region" aria-label="Placement pack preview"><div class="spread"><div><span class="packBadge free">Preview Complete</span><h3>'+title+'</h3></div><span class="meta">Google Play app</span></div><p class="muted">Full timed mocks and step-by-step solutions unlock in the Google Play Android build. You can review your 2-question preview score below.</p>'+(finishBtn?'<div class="placementUnlockActions">'+finishBtn+'</div>':'')+'</section>';
 }
 const adBtn=adReady
  ?(isOnline?btn('unlockPackAd:'+esc(pack.id),'Watch Ad · Unlock this test','play','secondary'):'<p class="offlineGateMsg" role="status">Connect briefly to unlock this pack with an ad'+(billingReady?', or unlock offline forever with the Placement Pack.':'')+'</p>')
  :'';
 const proBtn=billingReady?btn('buyPlacementPro','Unlock offline forever ('+price+')','lock','primary'):'';
 const finishSecondary=(!isResults&&drillSession&&!drillSession.finished)?btn('finishPlacementPreview','See preview score','','subtle'):'';
 return '<section class="placementUnlockBar" role="region" aria-label="Unlock placement pack"><div class="spread"><div><span class="packBadge pro">Placement Pack</span><h3>'+title+'</h3></div>'+(billingReady?'<span class="meta">'+price+' one-time</span>':'')+'</div><p class="muted">First 2 questions are free to preview. Unlock this full timed mock + detailed solutions'+(adReady?' with a short ad':'')+(adReady&&billingReady?' or go ad-free offline forever.':'.')+'</p><div class="placementUnlockActions">'+adBtn+proBtn+finishSecondary+'</div></section>';
}
function placementUpgradeCardHtml(){
 if(state.placementPro||!isBillingAvailable())return '';
 const price=esc(appConfig.placementPackPrice||'₹99');
 return '<section class="placementUpgradeCard" aria-label="Placement Pack upgrade"><div class="spread"><div class="grow"><span class="packBadge pro">Pro · Offline Forever</span><h3>Placement Pack ('+price+')</h3><p>Unlock all company mocks (TCS, Infosys, Wipro, Accenture), timed tests, and full step-by-step solutions ad-free offline forever.</p></div>'+btn('buyPlacementPro','Unlock '+price,'award','primary compactBtn')+'</div></section>';
}
function placementDiffSlug(diff){
 return String(diff||'moderate').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}
function placementMatchesFilter(pack,filter){
 if(!filter||filter==='all')return true;
 if(filter==='free')return Boolean(pack.freeSample);
 const slug=placementDiffSlug(pack.difficulty);
 if(filter==='moderate')return slug==='moderate'||slug==='moderate-hard';
 return slug===filter;
}
function placementContentHtml(){
 const isOnline=typeof globalThis.navigator==='undefined'||globalThis.navigator.onLine!==false;
 const adReady=isRewardedAdAvailable(placementAdUnitId());
 const billingReady=isBillingAvailable();
 const price=esc(appConfig.placementPackPrice||'₹99');
 const proBanner=state.placementPro
  ?'<section class="studyBanner"><div class="studyCopy"><span class="packBadge ok">Pro Active</span><strong>All Placement Packs Unlocked Offline</strong><small>Ad-free timed mocks &amp; full step-by-step solutions are available anytime offline.</small></div></section>'
  :billingReady
  ?'<section class="studyBanner"><div class="studyCopy"><span class="packBadge pro">One-Time Pass · '+price+'</span><strong>Placement Pack — Ad-Free Offline Forever</strong><small>Daily puzzles, basic drills, streaks &amp; 1 sample set stay free forever. Upgrade for all full company mocks &amp; solutions.</small></div>'+btn('buyPlacementPro','Unlock '+price,'award','primary compactBtn')+'</section>'
  :'<section class="studyBanner"><div class="studyCopy"><span class="packBadge free">Free Previews Active</span><strong>Try TCS NQT Sample &amp; 2-Question Mock Previews</strong><small>Full company mock unlocks and Play Billing ('+price+') activate in the Google Play Android build.</small></div></section>';
 const progressMap=state.placementProgress||{};
 const filterTabs=[['all','All ('+PLACEMENT_PACKS.length+')'],['free','Free'],['foundational','Foundational'],['moderate','Moderate'],['advanced','Advanced'],['hard','Hard']];
 const modeToggle='<div class="placementModeBar" role="group" aria-label="Mock test mode"><span class="placementModeLabel">Mock mode:</span><button class="placementFilterChip'+(!placementExamMode?' on':'')+'" data-act="setPlacementMode:study" aria-pressed="'+(!placementExamMode?'true':'false')+'">Study (instant feedback)</button><button class="placementFilterChip'+(placementExamMode?' on':'')+'" data-act="setPlacementMode:exam" aria-pressed="'+(placementExamMode?'true':'false')+'">Exam (review at end)</button></div>';
 const filterBar='<div class="placementFilterRow" role="group" aria-label="Filter placement packs">'+filterTabs.map(([id,label])=>'<button class="placementFilterChip'+(placementFilter===id?' on':'')+'" data-act="placementFilter:'+id+'" aria-pressed="'+(placementFilter===id?'true':'false')+'">'+esc(label)+'</button>').join('')+'</div>';
 const filteredPacks=PLACEMENT_PACKS.filter(p=>placementMatchesFilter(p,placementFilter));
 const companies=[];
 const byCompany=new Map();
 for(const pack of filteredPacks){
  if(!byCompany.has(pack.company)){byCompany.set(pack.company,[]);companies.push(pack.company);}
  byCompany.get(pack.company).push(pack);
 }
 const sectionsHtml=companies.length?companies.map(company=>{
  const packs=byCompany.get(company);
  const cards=packs.map(pack=>{
   const unlockedPack=hasPackAccess(state,pack.id);
   const prog=progressMap[pack.id];
   const statusLabel=pack.freeSample?'Free Sample':state.placementPro?'Pro Unlocked':unlockedPack?'Ad Unlocked':'Pro · Ad';
   const statusCls=pack.freeSample||unlockedPack?'ok':'pro';
   const badgeHtml='<span class="packBadge '+statusCls+'">'+statusLabel+'</span>';
   const diffCls='diffTag diff-'+placementDiffSlug(pack.difficulty);
   const scoreChip=prog&&prog.attempts>0?'<span class="placementMetaChip placementScoreChip">Best: '+prog.bestScore+'/'+prog.total+' ('+prog.bestPct+'%)</span>':'';
   const metaRow='<div class="placementMetaRow"><span class="placementMetaChip">'+pack.questionCount+' Qs</span><span class="placementMetaChip">'+Math.round(pack.parSec/60)+' min</span><span class="'+diffCls+'">'+esc(pack.difficulty||'Moderate')+'</span>'+scoreChip+'</div>';
   const syllabusHtml=pack.syllabus.map(s=>'<span class="focusBadge">'+esc(s)+'</span>').join('');
   const offlineNote=(!unlockedPack&&adReady&&!isOnline)?'<p class="offlineGateMsg inlinePackOffline">Connect briefly to unlock this pack with an ad'+(billingReady?', or unlock offline forever with the Placement Pack.':'.')+'</p>':'';
   const ctaLabel=unlockedPack?(prog?.attempts>0?'Practice again':pack.freeSample?'Start free sample':'Start full mock'):'Preview 2 free Qs';
   return '<article class="panel placementPackCard"><div class="spread"><div class="grow"><span class="eyebrow">'+esc(pack.company)+'</span><h3>'+esc(pack.title)+'</h3></div>'+badgeHtml+'</div>'+metaRow+'<p class="muted">'+esc(pack.description)+'</p><div class="placementSyllabus"><span class="placementSylLabel">Syllabus preview</span><div class="celebChipRow placementSylChips">'+syllabusHtml+'</div></div>'+offlineNote+'<div class="row placementCardActions">'+btn('startPlacement:'+esc(pack.id),ctaLabel,'play',unlockedPack?'primary compactBtn':'secondary compactBtn')+(!unlockedPack&&adReady&&isOnline?btn('unlockPackAd:'+esc(pack.id),'Watch Ad to unlock','play','subtle compactBtn'):'')+'</div></article>';
  }).join('');
  return '<section class="placementCompanyGroup"><div class="placementCompanyHead"><h2>'+esc(company)+'</h2><span class="trackCountPill">'+packs.length+(packs.length===1?' mock':' mocks')+'</span></div><div class="placementGrid">'+cards+'</div></section>';
 }).join(''):'<section class="panel placementEmpty"><p class="muted">No packs match this filter.</p>'+btn('placementFilter:all','Show all packs','','secondary compactBtn')+'</section>';
 return proBanner+modeToggle+filterBar+sectionsHtml;
}
function placementHub(){
 screen('placement');game=null;returnGame=null;drillSession=null;
 const progressMap=state.placementProgress||{};
 const attemptedCount=PLACEMENT_PACKS.filter(p=>(progressMap[p.id]?.attempts||0)>0).length;
 const progressSub=attemptedCount>0?' · '+attemptedCount+' of '+PLACEMENT_PACKS.length+' packs attempted':'';
 main.innerHTML='<div class="learnPage viewEnter"><div class="spread"><div class="grow"><h1 class="pageTitle">Placement Prep</h1><p class="lead">Company-tagged mock sets · Try 2 questions free in any pack'+progressSub+'.</p></div>'+btn('home','Home','home','secondary compactBtn')+'</div>'+placementContentHtml()+'</div>';
}
function startPlacement(packId){
 const attempts=state.placementProgress?.[packId]?.attempts||0;
 const built=buildPlacementDrill(packId,{shuffle:attempts>0,seedOffset:attempts});
 if(!built||!built.questions.length){toast('Placement pack unavailable.');return;}
 const {pack,questions}=built;
 drillSession={kind:'placement_pack',packId:pack.id,chapterId:null,tier:2,title:pack.title,questions,index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:pack.timed,parSec:pack.parSec,examMode:Boolean(placementExamMode),startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0,showSolutionGate:false};
 markFirstLearningAction('drill','placement_pack');
 track('session_started',{mode:'placement_pack',category:pack.company,difficulty:2,question_count:questions.length});
 screen('drill');
 renderDrill();
}
function formatDrillClock(ds){
 if(!ds||!ds.timed||!ds.parSec)return {text:'',low:false};
 const elapsed=Math.max(0,Math.floor((Date.now()-(ds.startTime||Date.now()))/1000));
 const rem=ds.parSec-elapsed;
 const abs=Math.abs(rem);
 const mm=String(Math.floor(abs/60)).padStart(2,'0');
 const ss=String(abs%60).padStart(2,'0');
 return {text:(rem>=0?mm+':'+ss+' left':'+'+mm+':'+ss+' over'),low:rem<60};
}
function stopDrillTimer(){
 if(drillTimerId){clearInterval(drillTimerId);drillTimerId=null;}
}
function syncDrillTimer(ds){
 stopDrillTimer();
 if(!ds||ds.finished||!ds.timed||!ds.parSec||page!=='drill')return;
 const update=()=>{
  if(page!=='drill'||drillSession!==ds||ds.finished){stopDrillTimer();return;}
  const el=main.querySelector?.('.drillTimerPill');
  if(!el)return;
  const clk=formatDrillClock(ds);
  el.textContent=clk.text;
  el.classList.toggle('low',clk.low);
 };
 drillTimerId=setInterval(update,1000);
}
function answerDrill(choiceIdx){
 const ds=drillSession;
 if(!ds||ds.finished||ds.revealed||!Number.isInteger(choiceIdx))return;
 const q=ds.questions[ds.index];
 if(!q||choiceIdx<0||choiceIdx>=q.choices.length)return;
 const elapsedMs=Math.max(200,Date.now()-(ds.qStart||Date.now()));
 ds.qTimes[ds.index]=Math.max(1,Math.round(elapsedMs/1000));
 ds.answers[ds.index]=choiceIdx;
 const correct=choiceIdx===q.ans;
 const chId=q.chapterId||ds.chapterId;
 const chObj=chId?chapterById(chId):null;
 const topicLabel=q.topicTitle||q.topic||chObj?.title||'General';
 const topicKey=q.topicKey||(chId?'ch:'+chId:'topic:'+topicLabel);
 recordTopicAttempt(state,{topicKey,label:topicLabel,category:'aptitude',isCorrect:correct,timeSpentMs:elapsedMs});
 if(ds.kind==='review_queue'){
  const res=resolveReviewedQuestion(state,q.reviewKey||q,correct);
  if(res.removed)ds.resolvedCount=(ds.resolvedCount||0)+1;
 }else if(!correct){
  enqueueMissedQuestion(state,q,{chapterId:chId,tier:ds.tier||1,sourceType:ds.kind,topic:topicLabel,wrongIdx:choiceIdx});
 }
 track('question_answered',{question_id:questionKey(q),topic:topicLabel,difficulty:ds.tier||1,is_correct:correct,time_spent_ms:elapsedMs,mode:ds.kind});
 if(ds.examMode){
  if(correct)ds.score++;
  ds.combo=0;
  save('question_answered');
  if(ds.index+1<ds.questions.length){
   ds.index++;
   ds.qStart=Date.now();
   renderDrill();
  }else{
   finishDrillSession();
  }
  return;
 }
 ds.revealed=true;
 if(correct){ds.score++;ds.combo=(ds.combo||0)+1;sfxCue(ds.combo>=2?'streak':'correct',ds.combo);}
 else{ds.combo=0;sfxCue('wrong');}
 save('question_answered');
 renderDrill();
}
function nextDrillStep(){
 const ds=drillSession;
 if(!ds||!ds.revealed||ds.finished)return;
 if(ds.index+1<ds.questions.length){
  ds.index++;
  ds.revealed=false;
  ds.qStart=Date.now();
  renderDrill();
  return;
 }
 finishDrillSession();
}
function finishDrillSession(){
 const ds=drillSession;
 if(!ds||ds.finished)return;
 stopDrillTimer();
 ds.finished=true;
 ds.totalSec=Math.max(1,Math.round((Date.now()-(ds.startTime||Date.now()))/1000));
 const today=dateKey(),apt=ensureAptitudeState(state);
 const prevPlayedToday=!!state.playedDays?.[today];
 const prevStreakCount=streakInfo(state.playedDays,today,state.shieldedDays).current;
 if(ds.kind==='assessment'){
  const ch=chapterById(ds.chapterId);
  apt.quizBest[ds.chapterId]=Math.max(ds.score,apt.quizBest[ds.chapterId]||0);
  recordAptitudeDrill(state,{skillId:ch.skillId,score:ds.score,total:ds.questions.length,date:today});
  state.playedDays??={};state.playedDays[today]=true;
  state.dailySolved??={};state.dailySolved[today]=(state.dailySolved[today]||0)+1;
  state.stats??={...defaults.stats};
  state.stats.solved=(state.stats.solved||0)+1;
  state.stats.totalTime=(state.stats.totalTime||0)+ds.totalSec;
  syncBadges();
  track('session_completed',{mode:'assessment',category:ch.pillar||ch.id,score_pct:Math.round((ds.score/Math.max(1,ds.questions.length))*100),stars:ds.score>=chapterPassScore?3:0,duration_ms:ds.totalSec*1000,questions_total:ds.questions.length,questions_correct:ds.score});
  if(ds.score>=chapterPassScore)track('lesson_completed',{chapter_id:ch.id,pillar:ch.pillar||'quant',quiz_score:ds.score});
  if(!prevPlayedToday){
   const nextStreak=streakInfo(state.playedDays,today,state.shieldedDays).current;
   track('streak_updated',{streak_days:nextStreak,status:prevStreakCount>0?'extended':'started'});
  }
  save('assessment_completed');nav();renderDrill();return;
 }
 ds.starsEarned=ds.kind==='topic_level'?topicLevelStars(ds.score,ds.questions.length):starsForDrill(ds.score,ds.questions.length,ds.tier||1,ds.timed?ds.totalSec:0);
 if(ds.kind==='topic_level'){
  const ch=chapterById(ds.chapterId),n=ds.levelNum||1,lk=levelKey(ch.id,n);
  if(ds.score>=3&&!apt.completed[ch.id]){
   apt.completed[ch.id]=true;
   justCompletedChapterId=ch.id;
   track('lesson_completed',{chapter_id:ch.id,pillar:ch.pillar||'quant',quiz_score:ds.score});
  }
  const prev=apt.topicLevels?.[lk]||{stars:0,best:0,attempts:0,lastDay:''};
  apt.topicLevels??={};
  apt.topicLevels[lk]={stars:Math.max(prev.stars||0,ds.starsEarned),best:Math.max(prev.best||0,ds.score),attempts:(prev.attempts||0)+1,lastDay:today};
  if(n<=3){
   const tStars=starsForDrill(ds.score,ds.questions.length,n,0);
   const lPrev=apt.levels[lk]||{stars:0,best:0,attempts:0,bestTime:null,lastDay:''};
   apt.levels[lk]={stars:Math.max(lPrev.stars||0,tStars),best:Math.max(lPrev.best||0,ds.score),attempts:(lPrev.attempts||0)+1,bestTime:lPrev.bestTime,lastDay:today};
   if(n===1){
    const dPrev=apt.drills[ch.id]||{best:0,attempts:0,lastDay:''};
    apt.drills[ch.id]={best:Math.max(dPrev.best||0,ds.score),attempts:(dPrev.attempts||0)+1,lastDay:today};
   }
  }
  recordAptitudeDrill(state,{skillId:ch.skillId,score:ds.score,total:ds.questions.length,date:today});
 }else if(ds.kind==='chapter'){
  const ch=chapterById(ds.chapterId),t=ds.tier||1,lk=levelKey(ch.id,t),tierMeta=levelTiers[t-1];
  if(ds.starsEarned>0&&!apt.completed[ch.id]){
   apt.completed[ch.id]=true;
   justCompletedChapterId=ch.id;
   track('lesson_completed',{chapter_id:ch.id,pillar:ch.pillar||'quant',quiz_score:ds.score});
  }
  const legacy=t===1?apt.drills[ch.id]:null;
  const prev=apt.levels[lk]||{stars:starsForDrill(legacy?.best||0),best:legacy?.best||0,attempts:legacy?.attempts||0,bestTime:null,lastDay:''};
  const nextBestTime=ds.starsEarned>0?(prev.bestTime==null?ds.totalSec:Math.min(prev.bestTime,ds.totalSec)):prev.bestTime;
  apt.levels[lk]={stars:Math.max(prev.stars,ds.starsEarned),best:Math.max(prev.best,ds.score),attempts:prev.attempts+1,bestTime:nextBestTime,lastDay:today};
  if(t===1){
   const dPrev=apt.drills[ch.id]||{best:0,attempts:0,lastDay:''};
   apt.drills[ch.id]={best:Math.max(dPrev.best,ds.score),attempts:dPrev.attempts+1,lastDay:today};
  }
  recordAptitudeDrill(state,{skillId:ch.skillId,score:ds.score,total:ds.questions.length,date:today});
 }else{
  for(let i=0;i<ds.questions.length;i++){
   const q=ds.questions[i];
   if(q.skillId)recordAptitudeDrill(state,{skillId:q.skillId,score:ds.answers[i]===q.ans?1:0,total:1,date:today});
  }
  if(ds.kind==='placement_pack'&&ds.packId){
   state.placementProgress??={};
   const totalQ=ds.questions.length;
   const pct=Math.round((ds.score/Math.max(1,totalQ))*100);
   const prev=state.placementProgress[ds.packId]||{bestScore:0,total:totalQ,bestPct:0,attempts:0,lastDay:''};
   state.placementProgress[ds.packId]={
    bestScore:Math.max(prev.bestScore||0,ds.score),
    total:totalQ,
    bestPct:Math.max(prev.bestPct||0,pct),
    attempts:(prev.attempts||0)+1,
    lastDay:today
   };
  }
 }
 state.playedDays??={};state.playedDays[today]=true;
 state.dailySolved??={};state.dailySolved[today]=(state.dailySolved[today]||0)+1;
 state.stats??={...defaults.stats};
 state.stats.solved=(state.stats.solved||0)+1;
 state.stats.totalTime=(state.stats.totalTime||0)+ds.totalSec;
 syncBadges();
 track('session_completed',{mode:ds.kind,category:ds.chapterId||ds.packId||'mixed',score_pct:Math.round((ds.score/Math.max(1,ds.questions.length))*100),stars:ds.starsEarned||0,duration_ms:ds.totalSec*1000,questions_total:ds.questions.length,questions_correct:ds.score});
 if(ds.kind==='review_queue'){
  track('review_queue_completed',{reviewed_count:ds.questions.length,correct_count:ds.score,remaining_count:listReviewQueue(state).length,duration_ms:ds.totalSec*1000});
 }
 if(!prevPlayedToday){
  const nextStreak=streakInfo(state.playedDays,today,state.shieldedDays).current;
  track('streak_updated',{streak_days:nextStreak,status:prevStreakCount>0?'extended':'started'});
 }
 save('drill_completed');nav();
 sfxCue('complete',ds.score>=Math.ceil(ds.questions.length*0.6));
 renderDrill();
}
function activeRoughCtx(){
 if(page==='drill'&&drillSession&&!drillSession.finished)return {ctx:drillSession,idx:drillSession.index};
 if(page==='game'&&game&&!game.finished)return {ctx:game,idx:0};
 return null;
}
function renderDrill(){
 const ds=drillSession;
 if(!ds||!ds.questions?.length)return;
 const qs=ds.questions,totalQ=qs.length,ch=ds.chapterId?chapterById(ds.chapterId):null;
 const canDomUpdate=typeof main.querySelector==='function';
 if(ds.finished){
  if(canDomUpdate&&drillRenderState.session===ds&&drillRenderState.finished){
   qs.forEach((q,i)=>{
    const btnEl=main.querySelector('[data-act="bookmarkDrillIdx:'+i+'"]');
    if(btnEl){const bk=isQuestionBookmarked(state,q);btnEl.classList.toggle('savedOn',bk);btnEl.setAttribute('aria-pressed',bk?'true':'false');btnEl.setAttribute('aria-label',(bk?'Remove bookmark for question ':'Bookmark question ')+(i+1));}
   });
   return;
  }
  const pct=Math.round(100*ds.score/Math.max(1,totalQ));
  const avgSec=Math.max(1,Math.round((ds.totalSec||totalQ)/Math.max(1,totalQ)));
  const maxStarCount=ds.kind==='topic_level'?5:3;
  const starStr=ds.starsEarned>0?'★'.repeat(ds.starsEarned)+'☆'.repeat(Math.max(0,maxStarCount-ds.starsEarned)):'☆'.repeat(maxStarCount);
  const streakNow=playStreak().current;
  const diag=computeSessionDiagnostics(ds,state,streakNow);
  const todaySolvedN=state.dailySolved?.[dateKey()]||0;
  const goalTarget=state.player?.dailyGoal||3;
  const verdict=ds.kind==='topic_level'
   ?(ds.score>=3?'Level passed! '+ds.score+' of '+totalQ+' stars earned.':'Score 3/5 or higher to unlock the next level.')
   :ds.kind==='chapter'
   ?(ds.starsEarned?'Lesson completed.':'Get '+Math.ceil(totalQ*0.6)+' of '+totalQ+' correct to complete this lesson.')
   :ds.kind==='review_queue'
   ?(ds.score===totalQ?'All reviewed questions answered cleanly!':'Missed items stay in your review queue until solved cleanly.')
   :ds.score===totalQ?(ds.timed&&ds.totalSec>240?'5/5 solved! Beat 4:00 next time for 3★.':'Perfect score!'):ds.score>=3?(ch&&ds.tier<3?'Passed. The next level is available.':ch?'Passed the final level.':'Session complete.'):'Score 3/5 or higher to pass. Review the formulas and retry.';
  const topicRowsHtml=diag.topicBreakdown.length>1||ds.kind==='weak_drill'||ds.kind==='review_queue'
   ?'<div class="diagTopics"><h3>Topic Breakdown</h3><div class="diagTopicList">'+diag.topicBreakdown.map(t=>'<div class="diagTopicRow"><div class="grow"><span>'+esc(t.topic)+'</span><div class="progress miniProg"><i style="'+progStyle(Math.max(8,t.accuracyPct))+'"></i></div></div><strong>'+t.correct+'/'+t.total+' ('+t.accuracyPct+'%) · '+t.avgSec+'s</strong></div>').join('')+'</div></div>'
   :'';
  const streakDiagHtml='<div class="diagStreakPill"><span>'+icon('calendar')+' '+streakNow+'-day streak</span><span>Today: '+todaySolvedN+'/'+goalTarget+' goal</span>'+(diag.reviewCount?'<span>'+diag.reviewCount+' in review queue</span>':'')+'</div>';
  const reviewRows=qs.map((q,i)=>{
   const picked=ds.answers[i],ok=picked===q.ans,qt=ds.qTimes[i],bookmarked=isQuestionBookmarked(state,q);
   const isPlacementLocked=ds.kind==='placement_pack'&&!hasPackAccess(state,ds.packId);
   const explainHtml=isPlacementLocked
    ?'<div class="drillRevExplain muted">Step-by-step solution locked in preview. '+btn('unlockPlacementSolutions','Full Solutions','lock','subtle compactBtn')+'</div>'
    :'<div class="drillRevExplain">'+renderMethod(q.explain)+'</div>';
   return '<li class="drillRevItem '+(ok?'ok':'bad')+'"><div class="spread"><strong>Q'+(i+1)+'. '+esc(q.q)+'</strong><button class="iconBtn miniIconBtn '+(bookmarked?'savedOn':'')+'" data-act="bookmarkDrillIdx:'+i+'" aria-pressed="'+(bookmarked?'true':'false')+'" aria-label="'+(bookmarked?'Remove bookmark for question ':'Bookmark question ')+(i+1)+'">'+icon('bookmark')+'</button></div><span>Your answer: '+esc(q.choices[picked]??'—')+(ok?' · Correct':' · Correct: '+esc(q.choices[q.ans]))+(qt?' · '+qt+'s':'')+'</span>'+explainHtml+(q.chapterId&&!ok&&!isPlacementLocked?btn('chapter:'+q.chapterId,'Review '+esc(q.topicTitle||'lesson'),'book','subtle compactBtn'):'')+'</li>';
  }).join('');
  drillRenderState={session:ds,index:ds.index,revealed:ds.revealed,finished:true};
  if(ds.kind==='assessment'){
   const apt=ensureAptitudeState(state);
   const quizVerdict=ds.score>=chapterPassScore?'Quiz passed.':('You need '+chapterPassScore+'/10 to pass. Review your answers and try again.');
   main.innerHTML='<section class="drillCard drillDone viewEnter"><div class="drillSummaryHero"><span class="eyebrow">'+esc(ds.title)+'</span><h1 class="pageTitle">'+ds.score+' / '+totalQ+' ('+pct+'%)</h1><p class="lead">'+quizVerdict+'</p><div class="drillStatsRow"><div><strong>'+ds.totalSec+'s</strong><small>Total time</small></div><div><strong>'+avgSec+'s</strong><small>Avg / Q</small></div><div><strong>'+streakNow+'d</strong><small>Streak</small></div></div>'+streakDiagHtml+'</div><div class="practiceBtns">'+completionButton(ch.id,apt)+btn('chapterTest:'+ch.id,'Retake quiz','restart','secondary')+btn('chapter:'+ch.id,'Back to chapter','book','secondary')+(diag.reviewCount?btn('startReviewDrill','Review missed ('+diag.reviewCount+')','bulb','secondary'):'')+'</div><div class="drillRevWrap"><h2>Question Review</h2><ul class="drillRevList">'+reviewRows+'</ul></div></section>';
   return;
  }
  const topicLvls=ds.kind==='topic_level'&&ch?topicLevelsForChapter(ch):[];
  const canNextTopic=ds.kind==='topic_level'&&ch&&(ds.levelNum||1)<topicLvls.length&&isTopicLevelUnlocked(state,ch.id,(ds.levelNum||1)+1);
  const canNext=canNextTopic||(ds.kind==='chapter'&&ch&&ds.tier<3&&isLevelUnlocked(state,ch.id,ds.tier+1));
  const nextAct=canNextTopic?'startTopicLevel:'+ch.id+':'+((ds.levelNum||1)+1):(canNext?'startDrill:'+ch.id+':'+(ds.tier+1):'');
  const nextLabel=canNextTopic?'Next: Level '+String((ds.levelNum||1)+1).padStart(2,'0'):'Next: Level '+(ds.tier+1);
  const retryAct=ds.kind==='topic_level'?'startTopicLevel:'+ch.id+':'+(ds.levelNum||1):ds.kind==='mixed'?'startMixedQuiz':ds.kind==='weak_drill'?'startWeakDrill'+(ds.targetKey?':'+ds.targetKey:''):ds.kind==='review_queue'?'startReviewDrill':ds.kind==='bookmark_drill'?'startBookmarkDrill':ds.kind==='placement_pack'?'startPlacement:'+ds.packId:'startDrill:'+ch.id+':'+ds.tier;
  const smartNextCta=diag.reviewCount&&ds.kind!=='review_queue'
   ?btn('startReviewDrill','Review missed ('+diag.reviewCount+')','bulb','secondary')
   :(diag.weakestTopic?.chapterId&&ds.kind!=='weak_drill'?btn('startWeakDrill:ch:'+diag.weakestTopic.chapterId,'Drill '+esc(diag.weakestTopic.topic),'play','secondary'):'');
  const placementPackObj=ds.kind==='placement_pack'?placementPackById(ds.packId):null;
  const solutionGateHtml=(placementPackObj&&ds.showSolutionGate&&!hasPackAccess(state,placementPackObj.id))?placementUnlockBarHtml(placementPackObj,{isResults:true}):'';
  const upgradeCardHtml=placementUpgradeCardHtml();
  main.innerHTML='<section class="drillCard drillDone viewEnter"><div class="drillSummaryHero"><span class="eyebrow">'+esc(ds.title)+' · Complete</span><div class="drillStars" aria-label="'+ds.starsEarned+' out of '+maxStarCount+' stars">'+starStr+'</div><h1 class="pageTitle">'+ds.score+' / '+totalQ+' ('+pct+'%)</h1><p class="lead">'+esc(verdict)+'</p><div class="drillStatsRow"><div><strong>'+ds.totalSec+'s</strong><small>Total time</small></div><div><strong>'+avgSec+'s</strong><small>Avg / Q</small></div><div><strong>'+streakNow+'d</strong><small>Streak</small></div></div>'+streakDiagHtml+topicRowsHtml+'</div>'+solutionGateHtml+'<div class="practiceBtns">'+(canNext?btn(nextAct,nextLabel,'play','primary'):'')+btn(retryAct,'Practice again','restart',canNext?'secondary':'primary')+smartNextCta+(ch?btn('chapter:'+ch.id,'Back to chapter','book','secondary'):'')+(ds.kind==='placement_pack'?btn('placementHub','All placement packs','award','secondary'):'')+(ch?.practiceLink?btn('practiceMech:'+ch.practiceLink.world+':'+ch.practiceLink.mechanic,esc(ch.practiceLink.label),'game','secondary'):'')+btn('learnTab:chapters','All chapters','','subtle')+'</div>'+upgradeCardHtml+'<div class="drillRevWrap"><h2>Answer Breakdown</h2><ul class="drillRevList">'+reviewRows+'</ul></div></section>';
  return;
 }
 if(ds.kind==='placement_pack'){
  const packObj=placementPackById(ds.packId);
  if(packObj&&!hasPackAccess(state,packObj.id)&&!isQuestionFreePreview(packObj,ds.index)){
   main.innerHTML='<section class="drillCard viewEnter"><div class="spread drillHeaderRow"><span class="eyebrow">'+esc(packObj.company)+' · Question '+(ds.index+1)+' of '+totalQ+'</span>'+btn('placementHub','All packs','back','subtle compactBtn')+'</div>'+placementUnlockBarHtml(packObj,{isResults:false})+'</section>';
   return;
  }
 }
 const q=qs[ds.index],picked=ds.answers[ds.index],pct=Math.round(100*(ds.index+(ds.revealed?1:0))/totalQ);
 if(!validateRuntimeQuestion(q,ds.chapterId||ds.kind)){
  if(ds.index+1<totalQ){ds.index++;return renderDrill();}
  return learnHub();
 }
 const qSaved=isQuestionBookmarked(state,q);
 const feedbackHtml=ds.examMode
  ?'<p class="muted drillExamHint">Exam Mode: answers are scored and explained at the end.</p>'
  :(ds.revealed
   ?'<div class="drillExplain '+(picked===q.ans?'ok':'bad')+'" role="status"><strong>'+(picked===q.ans?'Correct':'Not quite')+'</strong>'+renderMethod(q.explain)+'</div>'+btn('drillNext',ds.index+1<totalQ?'Next question':'See results','right','primary')
   :(ds.hintedIndex===ds.index?'<p class="drillExplain" role="status">'+esc(drillClue(q))+'</p>':btn('hint',hintButtonLabel(),'bulb','secondary')));
 if(canDomUpdate&&drillRenderState.session===ds&&!drillRenderState.finished&&drillRenderState.index===ds.index){
  const card=main.querySelector('.drillCard');
  if(card){
   const bar=card.querySelector('.progress i');
   if(bar)bar.style.setProperty('--prog',clampRatio(pct));
   const scoreEl=card.querySelector('.drillMeta .meta');
   if(scoreEl)scoreEl.textContent='Score: '+ds.score;
   const comboEl=card.querySelector('.drillComboPill');
   if(ds.combo>=2){
    if(comboEl){comboEl.textContent=ds.combo+'× streak';}
    else if(scoreEl){scoreEl.insertAdjacentHTML('beforebegin','<span class="drillComboPill" role="status">'+ds.combo+'× streak</span>');}
   }else if(comboEl){comboEl.remove();}
   const bkBtn=card.querySelector('[data-act="bookmarkCurQ"]');
   if(bkBtn){bkBtn.classList.toggle('savedOn',qSaved);bkBtn.setAttribute('aria-pressed',qSaved?'true':'false');bkBtn.setAttribute('aria-label',qSaved?'Remove question bookmark':'Bookmark this question');}
   if(ds.revealed&&!drillRenderState.revealed){
    card.querySelectorAll('.drillChoice').forEach((b,i)=>{
     b.disabled=true;
     if(i===q.ans)b.classList.add('correct');
     else if(i===picked)b.classList.add('wrong');
    });
    const slot=card.querySelector('.drillFeedbackSlot');
    if(slot)slot.innerHTML=feedbackHtml;
   }else if(!ds.revealed&&ds.hintedIndex===ds.index){
    const slot=card.querySelector('.drillFeedbackSlot');
    if(slot)slot.innerHTML=feedbackHtml;
   }
   drillRenderState.revealed=ds.revealed;
   ds._prevPct=pct;
   return;
  }
 }
 const prevPct=ds._prevPct??Math.round(100*ds.index/totalQ);
 const stepCls=(drillRenderState.session===ds&&!drillRenderState.finished&&ds.index>drillRenderState.index)?' stepNext':'';
 const cardAnim=consumeViewAnim();
 drillRenderState={session:ds,index:ds.index,revealed:ds.revealed,finished:false};
 ds._prevPct=pct;
 const passageHtml=q.passage?'<blockquote class="drillPassage">'+String(q.passage).split(/\n\n+/).map(p=>'<p>'+esc(p)+'</p>').join('')+'</blockquote>':'';
 const choicesHtml=q.choices.map((c,i)=>{
  let cls='drillChoice';
  if(ds.revealed){
   if(i===q.ans)cls+=' correct';
   else if(i===picked)cls+=' wrong';
  }
  return '<button class="'+cls+'" data-act="drillAns:'+i+'" aria-keyshortcuts="'+(i+1)+' '+String.fromCharCode(97+i)+'" '+(ds.revealed?'disabled':'')+'><b>'+String.fromCharCode(65+i)+'.</b> '+esc(c)+'</button>';
 }).join('');
 const clk=ds.timed&&ds.parSec?formatDrillClock(ds):null;
 const timerHtml=clk?'<span class="drillTimerPill'+(clk.low?' low':'')+'" aria-live="off">'+esc(clk.text)+'</span>':'';
 const metaRight=ds.examMode
  ?timerHtml+'<span class="drillExamBadge">Exam Mode</span>'
  :timerHtml+(ds.combo>=2?'<span class="drillComboPill" role="status">'+ds.combo+'× streak</span>':'')+'<small class="meta">Score: '+ds.score+'</small>';
 const roughBtn='<button class="iconBtn miniIconBtn '+(ds.roughOpen?'savedOn':'')+'" data-act="toggleRoughSheet" aria-pressed="'+(ds.roughOpen?'true':'false')+'" aria-expanded="'+(ds.roughOpen?'true':'false')+'" aria-label="Toggle rough sheet" title="Rough sheet (R)">'+icon('pen')+'</button>';
 main.innerHTML='<section class="drillCard'+(cardAnim?' '+cardAnim:'')+'"><div class="spread drillHeaderRow"><span class="eyebrow">'+(q.topicTitle?esc(q.topicTitle)+' · ':(ds.kind==='assessment'?'Chapter quiz · ':'Level '+(ds.tier||1)+' · '))+'Question '+(ds.index+1)+' of '+totalQ+'</span><div class="row drillMeta">'+metaRight+roughBtn+'<button class="iconBtn miniIconBtn '+(qSaved?'savedOn':'')+'" data-act="bookmarkCurQ" aria-pressed="'+(qSaved?'true':'false')+'" aria-label="'+(qSaved?'Remove question bookmark':'Bookmark this question')+'" title="Bookmark question">'+icon('bookmark')+'</button></div></div><div class="progress"><i style="'+progStyle(pct,prevPct)+'"></i></div><div class="drillStage'+stepCls+'">'+passageHtml+renderRefTable(q.table)+'<h1 class="drillQ">'+esc(q.q)+'</h1><div class="drillChoices">'+choicesHtml+'</div></div><div class="drillRoughSlot">'+roughSheetHtml(ds)+'</div><div class="drillFeedbackSlot">'+feedbackHtml+'</div></section>';
 syncDrillTimer(ds);
 initRoughCanvas(main,ds,ds.index);
}
let endlessRound=1;
function configure(m,w=0,k=0){mode=m;if(m==='endless')endlessRound=1;const effK=w>=0?mapMechanicForPlayer(w,k,state):k;setup={world:w,mechanic:effK,difficulty:state.experience==='Pro'?3:state.experience==='Intermediate'?2:1,timed:false,guided:state.settings.tutorial};setupScreen()}
const modeName=m=>({practice:'Practice',endless:'Endless',daily:'Daily Challenge',adventure:'Adventure',workout:'Brain Workout'}[m]);
function streak(){return streakInfo(state.days,dateKey()).current}
function dailyPlan(){
 const date=dateKey(),dailyKind=hash(date+'/kind')%3;
 const meta=[
  {w:0,title:'Daily Cross Sums',sub:'3×3 sum grid · 1–9 once each'},
  {w:3,title:'Daily Lineup',sub:'6-tile deduction lineup'},
  {w:0,title:'Daily Product Grid',sub:'Row sums & column products'}
 ][dailyKind];
 return {date,w:meta.w,k:'daily-'+dailyKind,d:3,dailyKind,...meta};
}
function dailyCalendar(){
 const now=new Date(),y=now.getFullYear(),m=now.getMonth(),todayNum=now.getDate();
 const firstDay=new Date(y,m,1).getDay(),daysInMonth=new Date(y,m+1,0).getDate();
 const monthTitle=now.toLocaleDateString('en',{month:'long',year:'numeric'});
 const monthPrefix=y+'-'+String(m+1).padStart(2,'0')+'-';
 let solvedMonth=0;
 const cells=[];
 for(let i=0;i<firstDay;i++)cells.push('<span class="calBlank"></span>');
 for(let day=1;day<=daysInMonth;day++){
  const k=monthPrefix+String(day).padStart(2,'0'),hit=!!state.days[k],isToday=day===todayNum,future=day>todayNum;
  if(hit)solvedMonth++;
  cells.push('<span class="calDay '+(hit?'hit':'')+(isToday?' today':'')+(future?' future':'')+'" aria-label="'+k+(hit?', completed':isToday?', today':'')+'">'+(hit?icon('check'):day)+'</span>');
 }
 const heads=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(w=>'<i>'+w+'</i>').join('');
 return '<section class="dailyCalendar"><div class="spread"><div><span class="eyebrow">Monthly Tracker</span><h2>'+monthTitle+'</h2></div><small class="meta">'+solvedMonth+' / '+daysInMonth+' solved</small></div><div class="calWeek">'+heads+'</div><div class="calGrid">'+cells.join('')+'</div></section>';
}
function setupScreen(){screen('setup');const setupAnim=consumeViewAnim(),daily=mode==='daily',pr=mode==='practice',d=dailyPlan(),diffLabel=['','Beginner','Intermediate','Advanced'][d.d];
 const modeHead=!daily?'<div class="setupHead"><div class="setupIco">'+icon(pr?'bulb':'infinity')+'</div><div><h1 class="pageTitle">'+(pr?'Practice':'Endless')+'</h1><p class="lead">'+(pr?'Pick any puzzle type and practice at your own pace.':'Mixed puzzles that ramp up as you go.')+'</p></div></div>':'';
 const prMistakes=pr?topMistakes(state,3):[];
 const reviewStrip=prMistakes.length?'<div class="reviewStrip"><small>Quick review · recent tricky puzzles</small><div class="mistakeChips">'+prMistakes.map(m=>'<button class="mistakeChip" data-act="reviewMistake:'+m.world+':'+m.mechanic+'">'+icon('bulb')+esc(mechanics[m.world][mapMechanicForPlayer(m.world,m.mechanic,state)])+'</button>').join('')+'</div></div>':'';
 const selWorld=Math.max(0,setup.world),allowedSel=allowedMechanicsForWorld(selWorld,state),selMech=mapMechanicForPlayer(selWorld,Math.max(0,Math.min((mechanics[selWorld]?.length||1)-1,setup.mechanic)),state);
 const mechName=mechanics[selWorld]?.[selMech]||'Mixed';
 const catName=categories[selWorld]||'Numbers';
 const mechTip=pr?('Practice '+mechName+' ('+catName+') with unlimited tries and step-by-step answers.'):(setup.world<0?'Draws from all 12 brain categories with special challenge rounds.':'Focuses on '+catName+' puzzles with escalating difficulty.');
 const previewCard=!daily?'<div class="setupPreview"><div class="setupPreviewHead"><strong>'+(pr?esc(mechName):setup.world<0?'All 12 Categories':esc(catName))+'</strong><span>'+(pr?esc(catName):['','Beginner','Intermediate','Advanced'][setup.difficulty])+'</span></div><p>'+esc(mechTip)+'</p></div>':'';
 const modeHint=pr?(setup.guided?'Guided shows step-by-step hints as you play.':'Independent lets you solve without automatic hints.'):(setup.timed?'Timed mode challenges your speed for bonus focus.':'Relaxed mode has no clock — take your time.');
 const dailySolved=!!state.days[d.date];
 const dailyTipText=d.dailyKind===0?'Place digits 1–9 once each so every row and column hits its target sum.':d.dailyKind===1?'Read every clue carefully and tap all six tiles in their exact order.':'Fill the 3×3 grid so each row adds up and each column multiplies to its target.';
 const dailyHeroHtml='<div class="spread"><span class="eyebrow">'+d.date+' · Daily Exclusive</span><small class="meta">'+streak()+'-day streak</small></div><div class="dailyFeature"><div class="grow"><h2>'+esc(d.title)+'</h2><p class="dailyMeta">'+esc(d.sub)+'</p><div class="dailyMetaRow"><span class="dailyBadge">'+esc(diffLabel)+'</span><span class="dailyBadge">'+(dailySolved?'✓ Solved today':'Ready')+'</span></div><p class="dailyTip">'+esc(dailyTipText)+'</p></div></div>';
 const baseQuickPicks=[
  [0,0,'Missing Numbers','Number patterns'],
  [3,0,'Logic Grid','Clue deduction'],
  [4,0,'Memory Sequence','Recall & order'],
  [5,0,'Mirror & Shape','Spatial match']
 ];
 const coursePicks=curriculum(state.player).filter(c=>c.practiceLink).map(c=>[c.practiceLink.world,c.practiceLink.mechanic,c.title,categories[c.practiceLink.world]||'Plan match']);
 const practiceQuickPicks=[];
 for(const item of [...coursePicks,...baseQuickPicks]){
  if(!practiceQuickPicks.some(p=>p[0]===item[0]&&p[1]===item[1]))practiceQuickPicks.push(item);
  if(practiceQuickPicks.length===4)break;
 }
 const practiceExtraHtml='<section class="setupExtraCard"><h2>Quick Start Drills</h2><div class="quickPickGrid">'+practiceQuickPicks.map(([w,k,t,sub])=>'<button class="quickPickBtn" data-act="reviewMistake:'+w+':'+k+'"><strong>'+esc(t)+'</strong><small>'+esc(sub)+'</small></button>').join('')+'</div></section>';
 const endlessSolved=state.stats?.solved||0,endlessBest=playStreak().best;
 const endlessExtraHtml='<section class="setupExtraCard"><h2>How Endless Works</h2><div class="setupStatsGrid"><div class="setupStatBox"><strong>'+endlessSolved+'</strong><small>Puzzles solved</small></div><div class="setupStatBox"><strong>'+endlessBest+'d</strong><small>Best streak</small></div><div class="setupStatBox"><strong>Every 3</strong><small>Difficulty up</small></div></div><ul class="setupGuideList"><li>Difficulty steps up automatically every 3 rounds.</li><li>Special bonus rounds (Cross Sums &amp; Logic) appear as you advance.</li></ul><div class="quickPickGrid"><button class="quickPickBtn" data-act="quickEndless:1"><strong>Quick Timed Mix</strong><small>All categories · Timed</small></button><button class="quickPickBtn" data-act="expert"><strong>Expert Cross Sums</strong><small>3×3 sum grid</small></button></div></section>';
 main.innerHTML='<div class="setup'+(setupAnim?' '+setupAnim:'')+'">'+(daily?'<h1 class="pageTitle">Daily Challenge</h1><p class="lead">One fresh, exclusive puzzle every day.</p>':modeHead)+reviewStrip+'<div class="panel '+(daily?'dailyHero':'setupPanel')+'"'+(daily?' style="--tint:'+tints[d.w]+'"':'')+'>'+(daily?dailyHeroHtml:'<label class="field">Category<select id="category">'+(!pr?'<option value="-1" '+(setup.world===-1?'selected':'')+'>Mixed puzzles</option>':'')+categories.map((n,i)=>'<option value="'+i+'" '+(i===setup.world?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+(pr?'<label class="field">Puzzle mechanic<select id="mechanic">'+allowedSel.map(m=>'<option value="'+m.index+'" '+(m.index===selMech?'selected':'')+'>'+esc(m.name)+'</option>').join('')+'</select></label>':'')+previewCard+'<div class="field">Difficulty<div class="seg threeCol">'+['Beginner','Intermediate','Advanced'].map((n,i)=>btn('difficulty:'+(i+1),n,'',setup.difficulty===i+1?'on':'')).join('')+'</div></div><div class="field">'+(pr?'Learning style':'Session')+'<div class="seg twoCol">'+(pr?btn('guided:1','Guided practice','',setup.guided?'on':'')+btn('guided:0','Independent','',!setup.guided?'on':''):btn('timed:0','Relaxed','',!setup.timed?'on':'')+btn('timed:1','Timed','',setup.timed?'on':''))+'</div><p class="setupModeHint">'+esc(modeHint)+'</p></div>')+btn('begin',daily?(dailySolved?'Replay today’s challenge':'Play today’s challenge'):pr?'Start practice':'Start endless','play','primary')+(returnGame?btn('returnGame','Resume adventure','flag'):'')+'</div>'+(daily?dailyCalendar()+'<h2>Challenge history</h2><div class="history">'+(Object.keys(state.days).length?Object.keys(state.days).sort().reverse().map(k=>'<span class="tag">'+icon('check')+k+'</span>').join(''):'<p class="muted">Your completed daily challenges will appear here.</p>')+'</div>':pr?practiceExtraHtml:endlessExtraHtml)+'</div>'}

import {pathStep,tangramView,tangramCanPlace} from './late.js';
function modal(title,body,actions){if(dialog.open)dialog.close();dialog.innerHTML='<h2 id="dialogTitle">'+title+'</h2>'+body+'<div class="actions">'+actions+'</div>';dialog.showModal()}
function introExample(){
 return '<p>Find the missing number. In this example each step adds 2.</p><div class="miniSequence" aria-label="Example sequence: 2, missing number, 6"><b>2</b><b class="missing">?</b><b>6</b></div><p>Tap the number that fits the question mark.</p><div class="actions">'+[3,4,5].map(n=>btn('example:'+n,String(n),'','choice')).join('')+'</div><p id="demoFeedback" role="status"></p>';
}
function openExpert(seed=randomSeed()){
 mode='endless';endlessRound=1;setup.timed=false;
 startGame(mode,{world:0,mechanic:'expert',difficulty:3,seed,puzzle:fresh(0,'expert',3,seed)});
}
function startGame(m,entry){
 mode=m;
 if(entry?.puzzle && !entry.puzzle.origin){
  entry.puzzle.origin=resolveOriginMeta(entry.puzzle.sourceLabel||null);
 }
 const res=createGameSession(m,entry,{setup,state});
 game=res.game;
 game.combo=0;
 markFirstLearningAction('puzzle',m);
 track('session_started',{mode:m,category:categories[entry.world]||'mixed',difficulty:entry.difficulty||1,question_count:1});
 if(main.dataset)main.dataset.gameSig='';
 screen('game');renderGame();const tutorialKey=entry.puzzle.rule==='crossSums'?'expert-cross-sums':entry.world+'/'+entry.mechanic;
 if(game.guided||(state.settings.tutorial&&!state.seen[tutorialKey])){pauseClock();state.seen[tutorialKey]=true;save('tutorial_seen');modal('Level guide',entry.id===1&&entry.puzzle.rule!=='examQuestion'?introExample():'<div class="modalBody"><div class="modalChip">'+icon(worldIcons[entry.world])+esc(entry.puzzle.title)+'</div><p class="modalLead">'+esc(entry.puzzle.objective)+'</p>'+(entry.puzzle.kind==='sequence'?'':'<p class="modalTip">'+esc(ruleText(game)[1])+'</p>')+'</div>',(game.guided||entry.id===1?btn('tutorialStart',game.guided?'Show first step':'Start level','play','primary')+btn('resume','Skip'):btn('resume','Start level','play','primary')))}
 else activateBoard();
}
function puzzleForEntry(entry,nonce){
 if(!nonce||entry.puzzle?.rule==='examQuestion')return entry.puzzle;
 try{return fresh(entry.world,entry.mechanic,entry.difficulty,hash('retry/'+entry.id+'/'+nonce),campaign)}catch{return entry.puzzle}
}
async function level(id){
 if(asyncLocks.has('level'))return;
 asyncLocks.add('level');
 try{
  const origin=page;
  if(!campaign.length&&!campaignLoadFailed){
   if(main&&!game)main.innerHTML='<section class="panel loadingCard"><h2>Loading puzzle…</h2><p class="muted">Preparing offline campaign dataset.</p></section>';
   await campaignReady;
  }
  if(page!==origin&&page!=='home'&&page!=='worlds')return;
  if(!campaign.length){
   if(main)main.innerHTML='<section class="panel emptyStudy"><h2>Campaign levels unavailable</h2><p class="muted">Offline campaign data could not load. Check connection or retry below.</p><div class="actions">'+btn('retryCampaign','Retry loading','restart','primary')+btn('home','Back home','home','secondary')+'</div></section>';
   toast('Campaign data is unavailable. Retry to load levels.');
   return;
  }
  if(id>unlocked()||id<1||id>1200)return;
  state.last=id;save('select_level');
  const nonce=state.retryNonce?.[String(id)]||0;
  const custom=getAdultWorldLevelOverride(id,state);
  if(custom){startGame('adventure',custom);return}
  const base=campaign[id-1],effMech=mapMechanicForPlayer(base.world,base.mechanic,state);
  if(effMech!==base.mechanic){
   try{
    const puzzle=fresh(base.world,effMech,base.difficulty,hash((nonce?'retry/':'prep/')+id+'/'+nonce),campaign);
    startGame('adventure',{...base,mechanic:effMech,puzzle});
    return;
   }catch{}
  }
  startGame('adventure',{...base,puzzle:puzzleForEntry(base,nonce)});
 }finally{
  asyncLocks.delete('level');
 }
}
let randomSeed=()=>crypto.getRandomValues(new Uint32Array(1))[0];
function adaptiveDifficultyFor(w,k,baseD){
 if(!state.settings.adaptiveDifficulty)return baseD;
 const hasMistake=!!state.mistakes?.[w+':'+k];
 if(hasMistake||state.profile==='kids'||state.profile==='elder')return Math.max(1,baseD-1);
 const skill=analyzeDna(state).items.find(s=>s.worlds.includes(w));
 if(skill&&skill.stat.solved>=4){
  if(skill.score<52)return Math.max(1,baseD-1);
  if(skill.score>=86&&baseD<3)return Math.min(3,baseD+1);
 }
 return baseD;
}
function begin(){
 let w,k,d,seed,date,puzzle;
 try{
  if(mode==='daily'){
   const plan=dailyPlan();({w,k,d,date}=plan);
   const nonce=state.retryNonce?.['daily:'+date]||0;
   seed=nonce?hash(date+'/retry/'+nonce):hash(date);
   puzzle=dailyPuzzle(plan.dailyKind,seed);
  }else if(mode==='endless'){
   seed=randomSeed();
   const effD=Math.min(3,Math.max(setup.difficulty,setup.difficulty+Math.floor((endlessRound-1)/3)));
   const useSpecial=effD>=2&&((setup.world<0&&endlessRound%2===1)||(setup.world>=0&&endlessRound%3===0));
   if(useSpecial){
    w=[0,3,0,10][(endlessRound-1)%4];k='endless-'+((endlessRound-1)%4);d=effD;
    puzzle=endlessSpecial(endlessRound,seed);
   }else{
    w=setup.world<0?seed%12:setup.world;k=mapMechanicForPlayer(w,hash(seed+'type')%mechanics[w].length,state);d=effD;
    puzzle=fresh(w,k,d,seed,campaign,{allowExpert:true});
   }
  }else{
   seed=randomSeed();w=setup.world<0?seed%12:setup.world;k=mapMechanicForPlayer(w,mode==='practice'?setup.mechanic:hash(seed+'type')%mechanics[w].length,state);d=setup.difficulty;
   puzzle=fresh(w,k,d,seed,campaign,{allowExpert:true});
  }
  startGame(mode,{world:w,mechanic:k,difficulty:d,puzzle,date,seed});
 }catch{toast('This puzzle could not be loaded. Please try another mechanic.')}
}
function elapsed(){return computeElapsed(game)}
function persist(){if(state.session){state.session=null;save()}}
function pauseClock(){if(!game||game.paused||game.finished)return;game.elapsed=elapsed();game.paused=true;flashes++;game.flash=-1;game.busy=false;game.board.open=[];syncWakeLock();persist()}
function resumeClock(){if(game?.paused){game.paused=false;game.start=Date.now();syncWakeLock()}}
function activateBoard(){if(game?.puzzle.kind==='memory'&&!game.board.route.length)demonstrate();else renderGame()}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function demonstrate(){const local=++flashes,g=game;if(!g||g.paused)return;g.busy=true;g.hint='Watch the highlighted tiles.';renderGame();await wait(450);for(const i of g.puzzle.answer.slice(g.board.route.length)){if(local!==flashes||page!=='game')return;g.flash=i;renderGame();await wait(620);if(local!==flashes)return;g.flash=-1;renderGame();await wait(180)}if(local!==flashes)return;g.hint=g.board.route.length?'Continue from step '+(g.board.route.length+1)+'.':'Your turn. Repeat the sequence.';g.busy=false;renderGame()}
function hint(free=false){
 const g=game;
 if(!g||g.busy||g.paused||g.finished)return;
 if(!free&&!state.hintBalance)return promptHintRefill();
 const res=computeHint(g,state,free);
 if(!res.valid){
  if(res.needAd){promptHintRefill();return;}
  renderGame();return;
 }
 if(res.changedState)save();
 persist();renderGame();
}
function hintButtonLabel(){
 const credits=state.hintBalance??3;
 return credits?'Hint ('+credits+')':'Hint (0)';
}
function adUnavailable(unit){
 if(globalThis.navigator?.onLine===false)return 'You’re offline. Reconnect to watch a hint ad.';
 if(state.adsRemoved||!unit||!capPlugins()?.AdMob?.prepareRewardVideoAd)return 'Rewarded ads are unavailable in this build.';
 return '';
}
function promptHintRefill(){
 if(page==='game')pauseClock();
 const reason=adUnavailable(appConfig.admobRewardedHintId);
 modal('Out of hints','<p>'+(reason||'Watch a short ad to reveal a hint for this question.')+'</p>',
  (reason?'':btn('watchHintAd','Watch Ad for Hint','play','primary'))+btn('closeHint','Keep solving','back'));
}
function drillClue(q){
 const wrong=(q.ans+1+hash(q.q)%(q.choices.length-1))%q.choices.length;
 return 'Rule out option '+String.fromCharCode(65+wrong)+' ('+q.choices[wrong]+'). Compare the remaining choices.';
}
function drillHint(){
 const ds=drillSession;
 if(!ds||ds.finished||ds.revealed||ds.hintedIndex===ds.index)return;
 if(!state.hintBalance)return promptHintRefill();
 state.hintBalance--;
 ds.hintedIndex=ds.index;
 save();renderDrill();
}
function runWithParentalGate(nextAct){
 if(!isKidsMode())return false;
 const a=12+(randomSeed()%17),b=4+(randomSeed()%9);
 parentalGate={answer:a+b,nextAct};
 modal('Ask a Parent or Guardian','<div class="modalBody"><p>Kids Mode protection: an adult must solve this quick check to continue.</p><label class="field">What is <strong>'+a+' + '+b+'</strong>?<input id="parentGateAns" class="appInput" type="number" inputmode="numeric" placeholder="Enter answer"></label></div>',btn('parentalGateVerify','Continue','lock','primary')+btn('resume','Cancel'));
 return true;
}
const swatches={Mint:'#a0dfbb',Lilac:'#bc9cdb',Coral:'#f48270',Gold:'#efc440',Azure:'#579fe4',Rose:'#e788b0',Lime:'#b1d851',Peach:'#ffbf99',Teal:'#47a6a1',Amber:'#e99a28'};
function pigment(value){return 'ink'+(hash(value)%8)}
function relBadge(p,i){
 const rels=p.gridRule?.relations;if(!rels?.length)return '';
 const rel=rels.find(r=>r.a===i||r.b===i);if(!rel)return '';
 if(rel.sum!==undefined)return Math.min(rel.a,rel.b)===i?'<i class="relTag">Σ'+rel.sum+'</i>':'<i class="relTag relPair">↔</i>';
 return Math.min(rel.a,rel.b)===i?'<i class="relTag relCmp">'+(rel.a<rel.b?'&lt;':'&gt;')+'</i>':'';
}
function clockSvg(hhmm){
 const [hh,mm]=hhmm.split(':').map(Number),hDeg=(hh%12)*30+mm*.5,mDeg=mm*6;
 return '<span class="clockFace"><svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="11.5"/><line x1="14" y1="14" x2="'+(14+5.8*Math.sin(hDeg*Math.PI/180)).toFixed(1)+'" y2="'+(14-5.8*Math.cos(hDeg*Math.PI/180)).toFixed(1)+'" class="clkH"/><line x1="14" y1="14" x2="'+(14+8.8*Math.sin(mDeg*Math.PI/180)).toFixed(1)+'" y2="'+(14-8.8*Math.cos(mDeg*Math.PI/180)).toFixed(1)+'" class="clkM"/><circle cx="14" cy="14" r="1.4" class="clkDot"/></svg><b>'+esc(hhmm)+'</b></span>';
}
const stroopColors={Mint:'#168a52',Coral:'#d93829',Azure:'#1c64d9',Gold:'#b57b00',Lilac:'#7f44c7',Rose:'#c92e75',Teal:'#0d7a78',Amber:'#cc6000'};
function tileFace(p,b,i,label){
 const value=String(b.tiles[i]??'');
 if(p.rule==='clockMath'&&/^\d{2}:\d{2}$/.test(String(label)))return clockSvg(String(label));
 if(p.rule==='stroop'&&p.inks?.[i])return '<span class="stroopText" style="color:'+(stroopColors[p.inks[i]]||'#333')+'">'+esc(label)+'</span>';
 if(p.rule==='water'||p.rule==='stackSort')return '<span class="tokens">'+(value==='◇'?'◇':[...value].map(x=>'<i class="'+pigment(x)+'">'+esc(x)+'</i>').join(''))+'</span>';
 if(p.rule==='pairsPath'&&/^[A-Z]/.test(value)){const id=value[0],order=Number(value.split(':')[1]);let links='';for(const [dx,dy,side] of [[1,0,'east'],[-1,0,'west'],[0,1,'south'],[0,-1,'north']]){const x=i%p.columns+dx,j=i+dx+dy*p.columns;if(x<0||x>=p.columns)continue;const [letter,seq]=String(b.tiles[j]).split(':');if(letter===id&&Math.abs(Number(seq)-order)===1)links+='<i class="linkLine '+side+'"></i>'}return '<span class="linked '+pigment(id)+'">'+links+'<b>'+esc(id)+'</b></span>'}
 if((p.rule==='fit'||p.rule==='escape')&&/[A-Z]/.test(value))return '<span class="blockFace '+(p.rule==='escape'&&value==='A'?'heroBlock':pigment(value.slice(-1)))+'">'+esc(label)+'</span>';
 if(p.rule==='escape'&&i===2*p.columns+p.columns-1&&label==='·')return '<span class="exitDot" aria-hidden="true">→</span>';
 if(p.kind==='path'&&(value==='·'||value==='.'))return '<span class="mazeStep" aria-hidden="true"></span>';
 if(Object.hasOwn(swatches,label))return '<span class="swatch" style="--cell:'+swatches[label]+';--text:#565060"></span>'+esc(label);
 return esc(label)+relBadge(p,i)
}
function tangramBoard(p,b,mark){
 const view=tangramView(p,{cells:b.tiles,selected:b.selected});
 const points=poly=>poly.map(([x,y])=>x+','+y).join(' ');
 const silhouette=view.silhouette.map(poly=>'<polygon points="'+points(poly)+'" fill="var(--tangramGhost,#d6cfdf)" stroke="var(--accentBorder,#a996cf)" stroke-width=".03"/>').join('');
 const pieces=view.pieces.filter(s=>s.placed).map(s=>'<polygon class="'+pigment(s.id)+'" points="'+points(s.points)+'" fill="var(--cell)" stroke="var(--text)" stroke-width=".025"/>').join('');
 const anchors=Array.from({length:p.area},(_,i)=>{const ok=b.selected>=p.area&&tangramCanPlace(p,{cells:b.tiles,selected:b.selected},i);return '<button data-act="tile:'+i+'" aria-label="Anchor row '+(1+Math.floor(i/p.columns))+', column '+(1+i%p.columns)+'" class="'+(mark===i?'mark':'')+(ok?' valid':'')+'"></button>'}).join('');
 const tray=view.pieces.map((s,k)=>{const x=Math.min(...s.points.map(v=>v[0])),y=Math.min(...s.points.map(v=>v[1])),i=p.area+k;return '<button class="piece '+pigment(s.id)+(b.selected===i?' on':'')+(mark===i?' mark':'')+'" data-act="tile:'+i+'" aria-label="Piece '+esc(s.id)+'"><svg viewBox="'+x+' '+y+' 4 4"><polygon points="'+points(s.points)+'" fill="var(--cell)" stroke="var(--text)" stroke-width=".09"/></svg>'+esc(s.id)+'</button>'}).join('');
 return '<div class="tangram"><svg viewBox="0 0 5 5" role="img" aria-label="Tangram silhouette with placed pieces">'+silhouette+pieces+'</svg><div class="anchors">'+anchors+'</div></div><div class="actions">'+tray+'</div>';
} 
function renderGame(){const g=game;if(!g||page!=='game')return;const p=g.puzzle,b=g.board;const previousFocus=document.activeElement?.dataset?.act;let missing=0;
 const activeHole=p.kind==='fill'?(b.selected>=0?b.selected:nextHole(p,b)):-1;
 const holePositions=p.kind==='fill'?p.tiles.map((t,idx)=>t===null?idx:-1).filter(idx=>idx>=0):[];
 const activeTile=activeHole>=0?holePositions[activeHole]:-1;
 const jump=equalJumpExample(p);
 const showJump=jump && g.hint===jump.clue;
 const blankProgress=activeHole>=0?'Blank '+(activeHole+1)+' of '+holePositions.length:'';
 const counts=new Map();
 if(p.kind==='fill'&&(p.gridRule||p.rule==='crossSums'||p.rule==='productSums')){let k=0;for(const v of p.tiles){const val=v===null?b.filled[k++]:v;if(val!=null)counts.set(val,(counts.get(val)||0)+1)}}
 const tilesData=b.tiles.map((v,i)=>{let label=v,cl='',notesHtml='';if(p.kind==='fill'){if(v===null){const noteList=b.notes?.[missing];if(b.filled[missing]!=null){label=b.filled[missing];cl='done'}else{label=noteList?.length?noteList.join(','):'?';if(noteList?.length){cl='hasNotes';notesHtml='<span class="notesGrid" aria-hidden="true">'+noteList.map(n=>'<i>'+esc(n)+'</i>').join('')+'</span>'}cl+=(cl?' ':'')+(missing===activeHole?'active':'empty')}missing++}else cl='given'}
 else if(p.kind==='pairs'){const seen=b.matched.includes(i)||b.open.includes(i);label=seen?v:'?';cl=b.matched.includes(i)?'done':seen?'active':''}
 else if(p.kind==='path'){cl=v==='#'?'wall':b.route.at(-1)===i?'active':b.route.includes(i)?'done':'pathFloor';if(v==='S')cl+=' pathStart';else if(v==='G')cl+=' pathGoal';else if(v==='P')cl+=' pathPortal';label=v==='#'?'':v==='.'?'·':v}
 else if(p.kind==='rotate')label=(p.glyphs||['↑','→','↓','←'])[Number(v)]??v;
 else if(p.kind==='slide'&&v===''){cl='empty';label=''}
 else if(b.route.includes(i))cl='done';
 if(p.kind!=='fill'&&b.selected===i)cl+=' active';if(g.flash===i)cl+=' flash';if(g.mark===i)cl+=' mark';
 if(showJump && (i===jump.start || i===jump.end))cl+=' jumpEndpoint';
 if(showJump && i>=jump.start && i<jump.end)cl+=' jumpFrom';
 if(p.rule==='escape'&&i===2*p.columns+p.columns-1)cl+=' escapeGoal';
 if(p.gridRule?.relations?.some(r=>r.a===i||r.b===i))cl+=' hasRel';
 if(activeTile>=0&&i!==activeTile&&(p.gridRule||p.binaryRule||p.rule==='crossSums'||p.rule==='productSums')){
  const r0=Math.floor(activeTile/p.columns),c0=activeTile%p.columns,r1=Math.floor(i/p.columns),c1=i%p.columns;
  const br=p.gridRule?.boxRows,bc=p.gridRule?.boxCols;
  if(r0===r1||c0===c1||(br&&bc&&Math.floor(r0/br)===Math.floor(r1/br)&&Math.floor(c0/bc)===Math.floor(c1/bc)))cl+=' peer';
 }
 const rule=p.gridRule,sub=rule?.boxRows&&rule?.boxCols?' style="'+((i%p.columns+1)%rule.boxCols===0&&i%p.columns!==p.columns-1?'border-right:3px solid var(--accentBorder);':'')+((Math.floor(i/p.columns)+1)%rule.boxRows===0?'border-bottom:3px solid var(--accentBorder);':'')+'"':'';
 return {cl:cl.trim(),sub,aria:'Position '+(i+1)+', '+(label||'empty'),disabled:(p.kind==='fill'&&v!==null)||g.busy,face:notesHtml||tileFace(p,b,i,label)}});
 const cap=p.gridRule?p.gridRule.size:(p.rule==='crossSums'||p.rule==='productSums')?1:0;
 const choiceCls='actions choiceGrid'+(p.choices.length>=7?' compactChoices':'');
 const exam=p.rule==='examQuestion';
 const choice=exam?'':p.kind==='fill'?'<p class="answerPrompt">'+(g.notesMode?'Notes mode · tap candidates':g.id===1&&p.rule!=='examQuestion'?'Tap the missing number.':(p.source?.world===0&&[3,5].includes(p.source.mechanic)&&activeTile>=0?'Find '+p.tiles[activeTile-2]+(p.source.mechanic===5?' × ':' + ')+p.tiles[activeTile-1]+' = ?':'Choose an answer'))+'</p><div class="'+choiceCls+'">'+p.choices.map((v,i)=>btn('choice:'+i,esc(v),'','choice'+(cap&&counts.get(v)>=cap?' usedChoice':'')+(g.notesMode?' noteChoice':''))).join('')+'</div>':(p.kind==='memory'&&!g.busy?'<p class="answerPrompt">Tap step <span class="stepPill">'+(b.route.length+1)+' / '+p.answer.length+'</span></p>':'');
 const bestBadge=g.mode==='adventure'&&state.stars[g.id]?'★'.repeat(state.stars[g.id])+' · ':'';
 const movesText=bestBadge+b.moves+(b.moves===1?' move':' moves')+(p.limit?' · '+Math.max(0,p.limit-(b.route.length-1))+' left':'');
 const triesLeft=Math.max(0,MAX_MISTAKES-(g.errors||0));
 const triesBadge=g.mode==='practice'?'':'<span class="triesPill'+(triesLeft===1?' low':'')+'">'+triesLeft+(triesLeft===1?' try left':' tries left')+'</span>';
 const comboVal=g.combo||0;
 const comboBadge='<span class="comboPill'+(comboVal>=2?' hot':'')+'">'+(comboVal>=2?'Combo ×'+comboVal:'Combo '+comboVal)+'</span>';
 const hudPills='<div class="hudPills">'+triesBadge+'<span class="movesPill">'+movesText+'</span>'+comboBadge+'</div>';
 const originMeta=p.origin||resolveOriginMeta(p.sourceLabel||null);
 const originBadge='<span class="originBadge'+(originMeta.sourceType==='company'?' verified':'')+'">'+esc(formatOriginBadge(originMeta))+'</span>';
 const hintLabel=hintButtonLabel();
 const dockInner='<div class="feedbackSlot" role="status">'+(g.hint?'<div class="hintBox">'+esc(g.hint)+'</div>':'')+'</div>'+choice+'<div class="boardTools">'+(supportsNotes(p)?btn('notes',g.notesMode?'Notes · On':'Notes','grid',g.notesMode?'secondary on':'secondary'):'')+(exam?btn('toggleRoughSheet',g.roughOpen?'Rough · On':'Rough','pen',g.roughOpen?'secondary on':'secondary'):'')+btn('hint',hintLabel,'bulb')+(g.mode==='practice'&&p.kind==='memory'?btn('watch','Watch','play'):'')+(exam?'':btn('undo','Undo','undo'))+btn('restart','Reset','restart')+(g.mode==='practice'?btn('explain','Answer','book'):'')+'</div>';
 if(exam){
  const answers=p.optionText.map((text,i)=>btn('choice:'+i,'<span class="examLetter">'+esc(p.choices[i])+'</span><span>'+esc(text)+'</span>','','examOption')).join('');
  main.innerHTML='<section class="gamePanel examGame"><div class="panel boardPanel'+(wrongFlash?' wrongFlash':'')+'"><div class="gameMetaRow">'+originBadge+hudPills+'</div><div class="hud"><h1 class="pageTitle">'+esc(p.title)+'</h1></div><p class="examPrompt" id="examPrompt">'+esc(p.objective)+'</p><div class="examOptions" role="group" aria-labelledby="examPrompt">'+answers+'</div><div class="drillRoughSlot">'+roughSheetHtml(g)+'</div></div><div class="gameDock">'+dockInner+'</div></section>';
  initRoughCanvas(main,g,0);
  if(previousFocus)main.querySelector?.('[data-act="'+previousFocus+'"]')?.focus({preventScroll:true});
  return;
 }
 const sig=g.mode+':'+(g.id||0)+':'+p.title+':'+p.tiles.length+':'+(p.rule||'');
 const boardTiles=g.renderedTiles && typeof main.querySelectorAll==='function'&&p.rule!=='tangram'&&main.dataset?.gameSig===sig?main.querySelectorAll('.puzzleBoard .tile'):null;
 const cls='panel boardPanel'+(wrongFlash?' wrongFlash':'');
 if(boardTiles&&boardTiles.length===tilesData.length){
  main.querySelector('.boardPanel')?.classList?.toggle('wrongFlash',!!wrongFlash);
  const mp=main.querySelector('.movesPill');if(mp)mp.textContent=movesText;
  const tp=main.querySelector('.triesPill');if(tp){tp.textContent=triesLeft+(triesLeft===1?' try left':' tries left');tp.classList.toggle('low',triesLeft===1)}
  const cp=main.querySelector('.comboPill');if(cp){cp.textContent=comboVal>=2?'Combo ×'+comboVal:'Combo '+comboVal;cp.classList.toggle('hot',comboVal>=2)}
  const progress=main.querySelector('.blankProgress');if(progress)progress.textContent=blankProgress;
  for(let i=0;i<tilesData.length;i++){
   const d=tilesData[i],el=boardTiles[i],cls='tile'+(d.cl?' '+d.cl:'');
   if(el.className!==cls)el.className=cls;
   if(el.disabled!==d.disabled)el.disabled=d.disabled;
   if(g.renderedTiles[i].aria!==d.aria)el.setAttribute('aria-label',d.aria);
   if(g.renderedTiles[i].face!==d.face)el.innerHTML=d.face;
  }
  const dk=main.querySelector('.gameDock');if(dk&&g.renderedDock!==dockInner)dk.innerHTML=dockInner;
  g.renderedTiles=tilesData;g.renderedDock=dockInner;
  if(previousFocus&&!drawing)main.querySelector('[data-act="'+previousFocus+'"]')?.focus({preventScroll:true});
  return;
 }
 const tileHTML=tilesData.map((d,i)=>'<button class="tile'+(d.cl?' '+d.cl:'')+'" data-act="tile:'+i+'" '+d.sub+' aria-label="'+esc(d.aria)+'" '+(d.disabled?'disabled':'')+'>'+d.face+'</button>'+(jump && i<p.tiles.length-1?'<span class="jumpArrow" aria-hidden="true">&rarr;</span>':'')).join('');
 const target=['swap','slide','rotate'].includes(p.kind)?'<div class="target">Target layout<br><b>'+Array.from({length:Math.ceil(p.answer.length/p.columns)},(_,r)=>p.answer.slice(r*p.columns,(r+1)*p.columns).map(x=>p.kind==='rotate'?(p.glyphs||['↑','→','↓','←'])[+x]:esc(x||'□')).join(' · ')).join('<br>')+'</b></div>':'';
 const diagrams=p.shapes?'<div class="shapeGuide">'+p.shapes.map(sh=>{const xs=sh.offsets.map(v=>v[0]),ys=sh.offsets.map(v=>v[1]),min=Math.min(...xs),max=Math.max(...xs);return '<span><b>'+esc(sh.id)+'</b><svg viewBox="0 0 '+(max-min+1)+' '+(Math.max(...ys)+1)+'" height="32" width="38" aria-label="Piece '+esc(sh.id)+'">'+sh.offsets.map(([x,y])=>'<rect x="'+(x-min+.03)+'" y="'+(y+.03)+'" width=".94" height=".94" rx=".12" fill="'+(!x&&!y?'#244e3d':'#8fb29d')+'"/>').join('')+'</svg></span>'}).join('')+'</div>':'';
 const words=p.tiles.some(v=>typeof v==='string'&&/[A-Za-z]{3}/.test(v));
 const partial=(p.tiles.length%p.columns!==0)&&!p.gridRule&&!p.binaryRule&&!['mirror','cipher','halfTurn','crossSums','fit','tangram','escape'].includes(p.rule)&&!['path','slide','rotate','swap'].includes(p.kind);
 const layoutClasses=[jump?'jumpBoard':'',words?'wordBoard':'',words&&['sequence','pairs'].includes(p.kind)?'flexWordBoard':'',partial?'flowBoard':'',p.columns>7?'denseBoard':'',p.kind==='path'||['stroke','pairsPath','escape'].includes(p.rule)?'drawBoard':'',['water','stackSort'].includes(p.rule)?'tokenBoard':''].filter(Boolean).join(' ');
 const boardView=p.rule==='tangram'?tangramBoard(p,b,g.mark):'<div class="boardViewport"><div class="puzzleBoard '+layoutClasses+'" role="group" aria-label="Puzzle tiles" style="--cols:'+p.columns+'">'+tileHTML+'</div></div>';
 const formatClue=c=>c.replace(/^If (.+?) is tapped, (.+?) must follow immediately\.$/,'$1 → $2 (immediately after)');
 const clues=p.clues?'<ul class="logicClues">'+p.clues.map(c=>'<li>'+esc(formatClue(c))+'</li>').join('')+'</ul>':'';
 const leadText=p.title==='Arithmetic Logic'?'Multiply the first two numbers in each row to fill its last square.':jump?'Fill the blanks. Each jump is the same size.':p.objective.replace('Restore the missing numbers. Each step is the same size.','Fill the missing numbers. Each step is equal.').replace('Tap every tile in the unique order that satisfies all clues.','Tap the tiles in order using the clues.');
 main.innerHTML='<div class="gamePanel'+(p.kind==='fill'&&p.tiles.length<=p.columns?' singleRowGame':'')+'"><div class="panel boardPanel'+(wrongFlash?' wrongFlash':'')+'"><div class="gameMetaRow">'+originBadge+hudPills+'</div><div class="hud"><h1 class="pageTitle">'+esc(p.title)+'</h1>'+(blankProgress?'<span class="stepPill blankProgress">'+blankProgress+'</span>':'')+'</div><p class="lead">'+esc(leadText)+'</p><div class="boardStage">'+clues+target+diagrams+boardView+'</div></div><div class="gameDock">'+dockInner+'</div></div>';
 g.renderedTiles=tilesData;g.renderedDock=dockInner;
 if(main.dataset)main.dataset.gameSig=sig;
 if(previousFocus&&!drawing)main.querySelector?.('[data-act="'+previousFocus+'"]')?.focus({preventScroll:true});
}
let drawing=null;
document.addEventListener('pointerdown',ev=>{
 const tile=ev.target.closest('.tile');if(!tile||!game||game.paused||game.busy)return;
 const p=game.puzzle;
 if(p.kind!=='path'&&!['pairsPath','stroke','escape'].includes(p.rule))return;
 const index=Number(tile.dataset.act.split(':')[1]);
 if(p.rule==='escape'&&!/^[A-Z]$/.test(game.board.tiles[index]))return;
 drawing={index,drag:false,x:ev.clientX,y:ev.clientY,startedSelected:game.board.selected===index,escapeId:p.rule==='escape'?game.board.tiles[index]:null};
});
document.addEventListener('pointermove',ev=>{
 if(!drawing||page!=='game'||!game)return;const tile=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.tile');
 if(!tile||Math.hypot(ev.clientX-drawing.x,ev.clientY-drawing.y)<7)return;
 const index=Number(tile.dataset.act.split(':')[1]);if(drawing.index===index)return;
 const p=game.puzzle;
 if(p.rule==='escape'&&drawing.escapeId){
  const axis=p.axes[drawing.escapeId],diff=index-drawing.index;
  if(Math.abs(diff)===axis){
   const b=game.board,first=b.tiles.indexOf(drawing.escapeId),last=b.tiles.lastIndexOf(drawing.escapeId);
   const target=diff>0?last+axis:first-axis;
   if(target>=0&&target<b.tiles.length&&b.tiles[target]==='·'){
    drawing.drag=true;drawing.index=index;
    if(b.tiles[b.selected]!==drawing.escapeId)move('tile',first);
    move('tile',target);
   }
  }
  return;
 }
 if(p.rule==='stroke'&&p.tiles[index]!=='○')return;
 if(!drawing.drag&&p.kind!=='path'&&!drawing.startedSelected)move('tile',drawing.index);
 drawing.drag=true;drawing.index=index;move('tile',index);
});
document.addEventListener('pointerup',()=>{if(drawing?.drag){const stop=e=>{e.stopImmediatePropagation();e.preventDefault()};document.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>document.removeEventListener('click',stop,true),100)}drawing=null});
document.addEventListener('pointercancel',()=>drawing=null);
function timeText(){const sec=Math.max(0,Math.ceil((180000-elapsed())/1000));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
function retryKeyFor(g){
 if(!g)return null;
 if(g.mode==='adventure')return String(g.id);
 if(g.mode==='daily')return state.days?.[g.date]?null:'daily:'+g.date;
 if(g.mode==='workout')return 'workout:'+dateKey()+':'+g.workoutStep;
 return null;
}
function error(t,wrongChoiceIdx=null){
 game.errors++;
 game.combo=0;
 errThud();
 if(game.puzzle?.rule==='examQuestion'&&Array.isArray(game.puzzle.optionText)){
  const ansIdx=game.puzzle.choices?.indexOf(game.puzzle.answer?.[0]);
  if(ansIdx>=0){
   enqueueMissedQuestion(state,{
    q:game.puzzle.objective, source:game.puzzle.questionSource, sourceLabel:game.puzzle.sourceLabel,
    choices:game.puzzle.optionText,
    ans:ansIdx,
    explain:game.puzzle.explanation||''
   },{sourceType:'adult_world',topic:game.puzzle.title||'Exam',wrongIdx:wrongChoiceIdx,world:game.world,mechanic:game.mechanic});
   recordTopicAttempt(state,{topicKey:'mech:'+game.world+':'+game.mechanic,label:game.puzzle.title||'Exam',category:'puzzle',isCorrect:false,timeSpentMs:Math.max(500,computeElapsed(game))});
   save('exam_question_missed');
  }
 }
 if(game.mode!=='practice'&&game.errors>=MAX_MISTAKES){
  const rKey=retryKeyFor(game);
  if(rKey){state.retryNonce??={};state.retryNonce[rKey]=(state.retryNonce[rKey]||0)+1}
  game.finished=true;game.paused=true;wrongFlash=false;state.session=null;save('out_of_tries');syncWakeLock();
  vibrate([24,40,24]);renderGame();
  modal('Out of tries','<p>You made '+MAX_MISTAKES+' mistakes. '+(game.puzzle.rule==='examQuestion'?'Try this question again when you are ready.':'A fresh puzzle of this type is ready.')+'</p>',btn('retryFresh','Try again','restart','primary')+btn('quitGame','Exit'));
  return;
 }
 const left=MAX_MISTAKES-game.errors;
 game.hint=game.mode==='practice'?t:t+' ('+left+(left===1?' try left':' tries left')+')';
 if(state.settings.mistakeHighlight){wrongFlash=true;clearTimeout(wrongTimer);wrongTimer=setTimeout(()=>{wrongFlash=false;if(page==='game'&&game)renderGame()},550)}
 vibrate([18,28,18]);persist();renderGame();
}
async function move(kind,i){
 const g=game;if(!g||g.paused||g.busy||g.finished)return;
 const res=applyBoardMove(g,state,kind,i);
 if(!res.handled)return;
 if(res.error)return error(res.error,kind==='choice'?i:null);
 if(res.noteUpdated){tone(740,.035);vibrate(8);persist();renderGame();return}
 if(res.renderOnly){uiTap('tile');renderGame();return}
 g.combo=(g.combo||0)+1;
 if(res.waitPairs){
  g.busy=true;renderGame();const token=flashes;await wait(720);if(token!==flashes||game!==g)return;g.busy=false;g.board.open=[];
 }
 if(res.won)return finish();
 worldTone(g.board.moves,.08);vibrate(10);persist();if(g.guided&&!g.busy)hint(true);else renderGame();
}
function buildShareData(g,stars,sec){
 const b=g.board,streakNow=playStreak().current;
 const modeLabel=g.mode==='daily'?'Daily Challenge':g.mode==='adventure'?'Level '+g.id:g.mode==='workout'?'Daily Workout':g.mode==='practice'?'Practice':'Endless';
 const tilesEmoji=g.mode==='practice'?'Practice':stars===3&&g.hints===0?'★★★ (Clean)':stars===3?'★★★':stars===2?'★★☆':'★☆☆';
 const seedVal=g.seed??g.puzzle.source?.seed??0;
 const code=g.mode==='adventure'&&g.id?'lvl-'+g.id
  :g.mechanic==='expert'?'exp-'+seedVal
  :g.mode==='daily'?'daily-'+String(g.mechanic).replace('daily-','')+'-'+seedVal
  :g.mode==='workout'?'workout-'+g.workoutStep+'-'+(g.difficulty||2)+'-'+seedVal
  :String(g.mechanic).startsWith('endless-')?'endless-'+(Number(String(g.mechanic).split('-')[1]||0)+1)+'-'+seedVal
  :[g.world,g.mechanic,g.difficulty,seedVal].join('-');
 const isLiveWeb=typeof location!=='undefined'&&location.protocol.startsWith('http')&&!['localhost','127.0.0.1','[::1]'].includes(location.hostname);
 const shareUrl=isLiveWeb?(location.origin+location.pathname+'#c='+code):(appConfig.playStoreUrl||'');
 const starText=g.mode==='practice'?'Practice Clear':'★'.repeat(stars)+'☆'.repeat(3-stars);
 const lines=[
  'DailyReasoning · '+modeLabel,
  g.puzzle.title+' · '+starText,
  b.moves+(b.moves===1?' move':' moves')+' · '+g.hints+(g.hints===1?' hint':' hints')+(state.settings.showTimer?' · '+sec+'s':'')+(streakNow?' · '+streakNow+'d streak':'')
 ];
 if(shareUrl)lines.push(shareUrl);
 return {modeLabel,puzzleTitle:g.puzzle.title,stars,moves:b.moves,hints:g.hints,sec,streak:streakNow,tilesEmoji,shareUrl,text:lines.join('\n')};
}
function renderShareCardHtml(d){
 const cells=d.modeLabel==='Practice'?['on','on','spark']:[1,2,3].map(i=>i<=d.stars?'on':'off').concat(d.stars===3&&d.hints===0?['spark']:[]);
 const blocks=cells.map(c=>'<i class="scBlock '+c+'"></i>').join('');
 return '<div class="shareCard" aria-label="Shareable result card"><div class="scTop"><span class="scBrand">DailyReasoning</span><span class="scMode">'+esc(d.modeLabel)+'</span></div><div class="scTitle">'+esc(d.puzzleTitle)+'</div><div class="scRow"><span class="scStars">'+(d.modeLabel==='Practice'?'Practice Clear':'★'.repeat(d.stars)+'☆'.repeat(3-d.stars))+'</span><span class="scBlocks">'+blocks+'</span></div><div class="scMeta"><span>'+d.moves+' moves</span><span>'+d.hints+' hints</span>'+(state.settings.showTimer?'<span>'+d.sec+'s</span>':'')+(d.streak?'<span class="scStreak">'+d.streak+'d streak</span>':'')+'</div></div>';
}
async function exportShareCardPng(d){
 const canvas=document.createElement('canvas');canvas.width=900;canvas.height=500;
 const ctx=canvas.getContext('2d');if(!ctx)return null;
 ctx.fillStyle='#1c1a17';ctx.beginPath();ctx.roundRect(0,0,900,500,24);ctx.fill();
 ctx.strokeStyle='#332f29';ctx.lineWidth=3;ctx.stroke();
 ctx.fillStyle='#d4cfc5';ctx.font='700 24px system-ui, -apple-system, sans-serif';ctx.fillText('DAILYREASONING · '+d.modeLabel.toUpperCase(),54,78);
 ctx.fillStyle='#f6f3ec';ctx.font='700 54px system-ui, -apple-system, sans-serif';ctx.fillText(d.puzzleTitle,54,158);
 ctx.fillStyle='#e8b84b';ctx.font='700 44px system-ui, -apple-system, sans-serif';
 ctx.fillText(d.modeLabel==='Practice'?'✓ Practice Clear':'★'.repeat(d.stars)+'☆'.repeat(3-d.stars),54,232);
 const bx0=54,by0=278;
 for(let i=0;i<4;i++){
  ctx.fillStyle=i<d.stars?'#6b8cff':(i===3&&d.stars===3&&d.hints===0?'#e8b84b':'rgba(255,255,255,0.14)');
  ctx.beginPath();ctx.roundRect(bx0+i*58,by0,44,44,8);ctx.fill();
 }
 ctx.fillStyle='rgba(255,255,255,0.08)';ctx.beginPath();ctx.roundRect(54,376,792,72,12);ctx.fill();
 ctx.fillStyle='#f6f3ec';ctx.font='600 24px system-ui, -apple-system, sans-serif';
 const metaText=d.moves+' moves   ·   '+d.hints+' hints'+(state.settings.showTimer?'   ·   '+d.sec+'s':'')+(d.streak?'   ·   '+d.streak+'-day streak':'');
 ctx.fillText(metaText,82,421);
 return await new Promise(res=>canvas.toBlob(res,'image/png'));
}
function finish(){
 const g=game,p=g.puzzle,b=g.board,today=dateKey();
 syncWakeLock();
 const prevStreakCount=streakInfo(state.playedDays,today,state.shieldedDays).current;
 const {stars,sec,masteredReview,firstToday,earned}=completeGame(g,state,{today,defaultsStats:defaults.stats,badges,unlockedFn:unlocked});
 const topicLabel=p.title||categories[g.world]||'Puzzle';
 const topicKey='mech:'+g.world+':'+g.mechanic;
 recordTopicAttempt(state,{topicKey,label:topicLabel,category:'puzzle',isCorrect:g.errors===0,timeSpentMs:sec*1000});
 track('question_answered',{question_id:String(g.id||g.mechanic||topicLabel),topic:topicLabel,difficulty:g.difficulty||1,is_correct:g.errors===0,time_spent_ms:sec*1000,mode:g.mode});
 track('session_completed',{mode:g.mode,category:categories[g.world]||'mixed',score_pct:stars===3?100:stars===2?75:50,stars,duration_ms:sec*1000,questions_total:1,questions_correct:1});
 if(firstToday){
  const nextStreak=streakInfo(state.playedDays,today,state.shieldedDays).current;
  track('streak_updated',{streak_days:nextStreak,status:prevStreakCount>0?'extended':'started'});
 }
 pendingInterstitial=!!(appConfig.admobInterstitialId&&capPlugins()?.AdMob?.prepareInterstitial)&&shouldTriggerInterstitial(g,state,{isAnswering:false,celebrating:earned.length>0||g.id%100===0});
 const rKey=retryKeyFor(g);if(rKey&&state.retryNonce?.[rKey])delete state.retryNonce[rKey];
 save('puzzle_completed');syncNotifications();worldTone(0,.15);setTimeout(()=>worldTone(2,.18),110);setTimeout(()=>worldTone(4,.28),230);if(earned.length)setTimeout(()=>worldTone(5,.3),380);vibrate([16,40,24,40,45]);renderGame();
 lastWinSummary=buildShareData(g,stars,sec);
 showWinModal(g,p,b,stars,sec,masteredReview,firstToday,earned);
}
function splitBalancedSentences(text){
 const out=[];
 let start=0,depth=0,inDouble=false;
 const abbr=/\b(?:e\.g|i\.e|etc|vs|sq|approx|Rs|Mr|Mrs|Ms|Dr|Prof|No|nos|Fig|Eq|St|hr|km|cm|mm|kg|mg|ml)\.\s*$/i;
 for(let i=0;i<text.length;i++){
  const ch=text[i];
  if(ch==='('||ch==='[')depth++;
  else if((ch===')'||ch===']')&&depth>0)depth--;
  else if(ch==='"'&&text[i-1]!=='\\')inDouble=!inDouble;
  if(depth===0&&!inDouble&&(ch==='.'||ch==='!'||ch==='?'||ch===';')){
   let j=i+1;
   if(j<text.length&&/\s/.test(text[j])){
    while(j<text.length&&/\s/.test(text[j]))j++;
    if(j<text.length){
     const prevSlice=text.slice(start,i+1);
     if(ch==='.'&&(abbr.test(prevSlice)||(/\d\.$/.test(prevSlice)&&/^\d/.test(text.slice(j)))))continue;
     if(ch==='.'&&/(?:^|[.!?:;]\s+)\d{1,2}\.$/.test(prevSlice))continue;
     if(ch===';'||/^[A-Z0-9'"“‘(\[]|^-/.test(text.slice(j))){
      out.push(text.slice(start,i+1).trim());
      start=j;
      i=j-1;
     }
    }
   }
  }
 }
 const rest=text.slice(start).trim();
 if(rest)out.push(rest);
 return out;
}
function splitInlineMarkers(segment){
 const breaks=[];
 let depth=0;
 for(let i=0;i<segment.length;i++){
  const ch=segment[i];
  if(ch==='('||ch==='[')depth++;
  else if((ch===')'||ch===']')&&depth>0)depth--;
  if(depth!==0||!/\s/.test(ch))continue;
  if(i>0&&/\s/.test(segment[i-1]))continue;
  let j=i;
  while(j<segment.length&&/\s/.test(segment[j]))j++;
  const after=segment.slice(j),before=segment.slice(0,i);
  const isBullet=/^-\s+(?:['"“‘]|[A-Z][a-z]|[A-Z]{2,}:)/.test(after);
  const isNumList=/^\d{1,2}[.)]\s+(?:[A-Za-z'"“‘])/.test(after)&&/[.!?:;]\s*$/.test(before);
  const isOpt=/^(?:Option\s+[A-D](?::|\b)|[A-D]\)\s+)/.test(after);
  const isLabel=/^(?:(?:First|Second|Third|Fourth|Last|Final|Next|Now|Then|Divide|Multiply|Add(?:ition)?|Subtract(?:ion)?|Numerator|Denominator|Left Hand Side|Right Hand Side|Original|After|Following|Using|Applying|Substituting|Substitute|Combining|Equating|Comparing|Simplifying|Calculating|Solving|Checking|Step|Case|Part|Row|Col(?:umn)?|Month|Day|Sum|Total|For|Check|Hence|Thus|Therefore|Result|Answer|Logic|Pattern|Numbers|Letters?)\b[^.!?;:\n]{0,44}:)(?:\s|$)/.test(after);
  const isPostValSentence=/(?:=|\])\s*[^\s]+$|→\s*[+\-]?\d+(?:,\s*[+\-]?\d+)*$/.test(before)&&/^(?:The |Thus,|Therefore,|Hence,|Combining |Adding |Subtracting |Multiplying |Dividing |Taking |Substitute |Equating |Now,|Next,|So,|Total |Average |Check |Options? [A-D])/.test(after);
  if(isBullet||isNumList||isOpt||isLabel||isPostValSentence)breaks.push([i,j]);
 }
 if(!breaks.length)return [segment];
 const res=[];
 let pos=0;
 for(const [bStart,bEnd] of breaks){
  const part=segment.slice(pos,bStart);
  if(part)res.push(part);
  pos=bEnd;
 }
 const tail=segment.slice(pos);
 if(tail)res.push(tail);
 return res;
}
function formatStepLines(step){
 const breaks=[];
 let depth=0;
 const term='(?:[A-Za-z](?:_[0-9]+|\\^[A-Za-z0-9()]+)?|\\d+(?:\\.\\d+)?(?:%|[A-Za-z]+)?|\\([^)]+\\)(?:\\^\\([^)]+\\)|/[\\w()]+)*)';
 const eqStartRe=new RegExp('^'+term+'(?:\\s*[+\\-×÷*/·^]\\s*'+term+')*\\s*=');
 for(let i=0;i<step.length;i++){
  const ch=step[i];
  if(ch==='('||ch==='[')depth++;
  else if((ch===')'||ch===']')&&depth>0)depth--;
  if(depth!==0||!/\s/.test(ch))continue;
  if(i>0&&/\s/.test(step[i-1]))continue;
  let j=i;
  while(j<step.length&&/\s/.test(step[j]))j++;
  const before=step.slice(0,i),after=step.slice(j);
  if(after.startsWith('⇒')){breaks.push([i,j]);continue;}
  if(before.endsWith('⇒')||/[=+\-×÷*/·(,]\s*$/.test(before))continue;
  if(/\b(?:and|or|if|then|where|with|since|for|let|be|so|that|when|to|of|is|are|in|at|by|from|gives)\s*$/i.test(before))continue;
  if(before.includes('=')&&!/^[=+\-×÷*/·(]/.test(after)&&!/^(?:and|or|so|then|where|with|since|gives)\b/i.test(after)){
   const lastEq=before.lastIndexOf('='),rhs=before.slice(lastEq+1).trim();
   if(rhs&&!rhs.includes(',')&&!rhs.endsWith('⇒')&&eqStartRe.test(after))breaks.push([i,j]);
  }else if(before.includes('=')&&/^\([^)]+\)\/\([^)]+\)\s*=/.test(after)&&before.trim().endsWith(')')){
   breaks.push([i,j]);
  }
 }
 if(!breaks.length)return [step];
 const lines=[];
 let pos=0;
 for(const [bS,bE] of breaks){lines.push(step.slice(pos,bS));pos=bE;}
 lines.push(step.slice(pos));
 return lines;
}
function renderMethod(explanation=''){
 const steps=[];
 for(const line of String(explanation).trim().split(/\r?\n+/)){
  const t=line.trim();
  if(!t)continue;
  for(const sentence of splitBalancedSentences(t)){
   steps.push(...splitInlineMarkers(sentence));
  }
 }
 const formatStep=step=>formatStepLines(step).map(esc).join(' <br>');
 if(steps.length<2){
  const lines=formatStepLines(steps[0]||'');
  if(lines.length>=2)return '<ol class="methodSteps">'+lines.map(l=>'<li>'+esc(l)+'</li>').join(' ')+'</ol>';
  return '<p class="methodText">'+esc(lines[0]||'')+'</p>';
 }
 return '<ol class="methodSteps">'+steps.map(step=>'<li>'+formatStep(step)+'</li>').join(' ')+'</ol>';
}
function showWinModal(g,p,b,stars,sec,masteredReview,firstToday,earned){
 const woNext=g.mode==='workout'&&g.workoutStep<2?btn('workout:'+(g.workoutStep+1),'Next workout ('+(g.workoutStep+2)+'/3)','play','primary'):'';
 const winTitle=g.mode==='adventure'&&g.id%100===0?(isAdultExamMode(state)?'Section complete!':'World complete!'):g.mode==='workout'&&g.workoutStep===2?'Workout complete!':g.mode==='endless'?'Round '+endlessRound+' cleared!':g.mode==='daily'?'Daily complete!':g.id?'Level '+g.id+' complete':'Puzzle complete';
 const curStreak=playStreak().current;
 const todaySolvedN=state.dailySolved?.[dateKey()]||0;
 const goalTarget=state.player?.dailyGoal||3;
 const notes=[masteredReview?'Tricky puzzle cleared':null,firstToday?curStreak+'-day streak updated':null,earned.length?'Badge unlocked: '+earned.join(', '):null].filter(Boolean);
 const statsRow='<div class="winStats"><div><strong>'+b.moves+'</strong><small>'+(b.moves===1?'Move':'Moves')+'</small></div><div><strong>'+g.errors+'</strong><small>'+(g.errors===1?'Mistake':'Mistakes')+'</small></div><div><strong>'+sec+'s</strong><small>Time</small></div><div><strong>'+g.hints+'</strong><small>Hints used</small></div></div>';
 const streakRow='<div class="diagStreakPill"><span>'+icon('calendar')+' '+curStreak+'-day streak</span><span>Today: '+todaySolvedN+'/'+goalTarget+' goal</span></div>';
 modal(winTitle,'<div class="win">'+(g.mode==='practice'?'':'<div class="winStars">'+'★'.repeat(stars)+'☆'.repeat(3-stars)+'</div>')+statsRow+streakRow+(notes.length?'<p class="winNote">'+esc(notes.join(' · '))+'</p>':'')+'<details class="conceptNote"><summary>Solution breakdown</summary>'+renderMethod(p.explanation)+'</details></div>',(woNext||(g.mode==='adventure'&&g.id<1200?btn('next','Next level','play','primary'):g.mode==='endless'||g.mode==='practice'?btn('another',g.guided?'Try solo':g.mode==='endless'?'Next round':'Next drill','play','primary'):btn('learn','Continue learning','book','primary')))+btn('replay','Replay','restart')+btn('share','Share','copy')+btn(g.mode==='adventure'?'worlds':'home',g.mode==='adventure'?(isAdultExamMode(state)?'All sections':'Logic Lab'):'Done'));
}
async function refreshRuntimeCache(){
 try{runtimeInfoCache=await readRuntimeAppInfo();if(page==='settings'&&settingsSub==='about')settings()}catch{}
}
function settings(sub=settingsSub){
 settingsSub=sub;
 screen('settings');
 const viewAnim=consumeViewAnim();
 const animCls=settingsAnimDir||viewAnim;
 settingsAnimDir='';
 let storageBytes=null;
 try{if(typeof localStorage!=='undefined')storageBytes=(localStorage.getItem('mindfinity.v1')||'').length*2;}catch{}
 main.innerHTML=renderSettingsView({
  state,
  sub:settingsSub,
  profiles,
  ageGroups,
  avatars,
  experiences,
  experienceOptions,
  themes,
  displayTheme:effectiveTheme(),
  categories,
  derivedAge:learnerAge(state.player),
  notifPlan:buildAppNotifPlan(),
  totalDone:total(),
  starsTotal:starCount(),
  runtimeInfo:runtimeInfoCache,
  storageBytes,
  isAndroid:runtimeInfoCache.dynamic
 });
 if(animCls)main.firstElementChild?.classList?.add(animCls);
}
function startWorkout(step=0){
 const wo=todayWorkout();
 const idx=Number.isInteger(step)&&step>=0&&step<3?step:(wo.done<3?wo.done:0);
 const w=[4,10,0][idx];
 const d=state.profile==='kids'||state.profile==='elder'?1:state.experience==='Pro'?3:2;
 const nonce=state.retryNonce?.['workout:'+dateKey()+':'+idx]||0;
 try{
  const woSeed=hash(dateKey()+'/workout/'+idx+(nonce?'/r/'+nonce:''));
  const puzzle=workoutPuzzle(idx,woSeed,d);
  startGame('workout',{world:w,mechanic:'workout-'+idx,difficulty:d,puzzle,workoutStep:idx,seed:woSeed});
 }catch{toast('Could not start workout puzzle.')}
}
function restart(){
 if(!game)return;
 const g=game,keepPenalty=!g.finished&&g.mode!=='practice';
 const prevErrors=keepPenalty?(g.errors||0):0,prevHints=keepPenalty?(g.hints||0):0;
 let nextPuzzle=g.puzzle;
 if(keepPenalty&&g.puzzle.kind==='memory'&&g.board.moves>0){
  try{
   if(g.mode==='workout')nextPuzzle=workoutPuzzle(g.workoutStep,randomSeed(),g.difficulty);
   else if(Number.isInteger(g.world)&&Number.isInteger(g.mechanic))nextPuzzle=fresh(g.world,g.mechanic,g.difficulty,randomSeed(),campaign);
  }catch{}
 }
 startGame(g.mode,{id:g.id,world:g.world,mechanic:g.mechanic,difficulty:g.difficulty,puzzle:nextPuzzle,date:g.date,workoutStep:g.workoutStep});
 if(keepPenalty&&game){game.errors=prevErrors;game.hints=prevHints;renderGame();}
 persist();
}
function leave(){if(page==='game'&&game){pauseClock();state.session=null;save()}}
function returnToGame(){if(!returnGame)return;game=returnGame;returnGame=null;mode=game.mode;screen('game');resumeClock();activateBoard()}
function promptPause(){pauseClock();modal('Paused','<p>'+esc(game.puzzle.title)+(game.id?' · Level '+game.id:'')+(game.board.moves>0?'<br><small class="muted">Leaving resets this puzzle.</small>':'')+'</p>',btn('resume','Resume','play','primary')+btn('restart','Restart','restart')+btn('quitGame','Quit'))}
function exitActiveGame(){const m=game?.mode,w=game?.world,id=game?.id;state.session=null;save();game=null;returnGame=null;if(m==='adventure'&&w!=null)openWorld(w,id);else home()}
function action(action){if(page==='home' && !state.player?.tourDone && ['continue','daily','expert','practice','achievements'].includes(action) && document.getElementById?.('appTour')){state.player.tourDone=true;save()}const [a,param,param2]=action.split(':'),n=Number(param),n2=Number(param2);
 if(a==='tile'||a==='choice'){move(a,n);return}
 if(['home','learn','placement','chapter','worlds','achievements','settings','practice','daily','endless','world','level','continue','workout'].includes(a))leave();
 switch(a){
 case 'home':home();break;
 case 'back':
  if(page==='game'&&game&&!game.finished&&game.board.moves>0){
   pauseClock();
   modal('Quit puzzle?','<p>Your moves on this level will be reset.</p>',btn('resume','Keep playing','play','primary')+btn('quitGame','Quit'));
   break;
  }
  exitActiveGame();
  break;
 case 'quitGame':if(dialog.open)dialog.close();exitActiveGame();break;
 case 'worlds':openWorld(levelPlan(unlocked()).world);break;
 case 'browseSections':browseSections();break;
 case 'closeSections':dialog.close();break;
 case 'world':openWorld(n);main.querySelector?.('.sectionPicker')?.focus?.({preventScroll:true});break;
 case 'mapPage':{
  levelPage=Math.max(0,Math.min(4,n));
  map();
  main.querySelector?.('[data-act="mapPage:'+levelPage+'"]')?.focus?.({preventScroll:true});
  break;
 }
 case 'mapNext':case 'mapPrev':{
  const button=main.querySelector('[data-act="'+a+'"]');
  if(!button||button.disabled)break;
  levelPage+=a==='mapNext'?1:-1;
  map();
  const nextButton=main.querySelector('[data-act="'+a+'"]');
  (nextButton.disabled?main.querySelector('.mapPaging button:enabled'):nextButton)?.focus({preventScroll:true});
  break;
 }
 case 'profile':applyProfile(param);toast(profiles[param].label+' selected.');if(page==='settings')settings();else home();break;
 case 'avatar':if(!avatars.includes(param))break;state.player??={...defaults.player};state.player.avatar=param;save();if(page==='settings')settings();else home();break;
 case 'age':{
  const ag=ageGroups.find(x=>x.id===param);if(!ag)break;
  state.player??={...defaults.player};
  state.player.ageGroup=ag.id;
  if(page!=='settings')applyProfile(ag.profile);
  else save();
  if(page==='settings')settings();else home();
  toast(ag.label+' selected.');break;
 }
 case 'onbNext':captureOnboardingInputs();if(!validateOnboardingStep(onboardStep))break;onboardStep=Math.min(2,onboardStep+1);home();break;
 case 'onbPrev':captureOnboardingInputs();onboardStep=Math.max(0,onboardStep-1);home();break;
 case 'onbJump':captureOnboardingInputs();onboardStep=Math.max(0,Math.min(2,n||0));home();break;
 case 'onbFinish':captureOnboardingInputs();if(!validateOnboardingStep(0)||!validateOnboardingStep(1))break;completeOnboardingWizard();break;
 case 'onbEnterHub':{
  clearTimeout(celebrateTimer);onboardCelebrating=false;
  const plan=onboardingPlan(state.player);
  if(state.player?.startAt==='lesson'&&plan?.topic){starterWalkthrough=true;openChapter(plan.topic.id);break;}
  if(state.player?.startAt==='drill'&&plan?.topic){startDrill(plan.topic.id,1);break;}
  if(['numbers','shapes'].includes(state.player?.startAt)){
   configure('practice',state.player.startAt==='numbers'?0:1,0);
   begin();
   break;
  }
  home();
  break;
 }
 case 'onbGoHome':clearTimeout(celebrateTimer);onboardCelebrating=false;starterWalkthrough=false;tourActive=false;home();break;
 case 'startAt':{
  state.player??={...defaults.player};
  if(onboardingPlan(state.player)?.activities.some(([id])=>id===param)){state.player.startAt=param;save();}
  break;
 }
 case 'startTour':tourActive=true;tourStep=0;home();break;
 case 'tourNext':changeTour(1);break;
 case 'tourPrev':changeTour(-1);break;
 case 'tourFinish':tourActive=false;state.player??={...defaults.player};state.player.tourDone=true;tourActive=false;save();toast('Tour complete — enjoy DailyReasoning!');home();break;
 case 'replayTour':tourActive=true;state.player??={...defaults.player};state.player.tourDone=false;tourActive=true;tourStep=0;save();home();break;
 case 'goal':state.player??={...defaults.player};state.player.dailyGoal=n||3;save();if(page==='settings')settings();else home();break;
 case 'workout':returnGame=null;startWorkout(param!==undefined?n:undefined);break;
 case 'speak':if(game)speak(game.puzzle.title+'. '+game.puzzle.objective+(game.puzzle.rule==='examQuestion'?'. '+game.puzzle.clues.join('. '):'')+(game.hint?'. Hint: '+game.hint:''));break;
 case 'notes':if(game&&supportsNotes(game.puzzle)){game.notesMode=!game.notesMode;renderGame()}break;
 case 'level':returnGame=null;level(n);break;
 case 'achievements':achievements();break;
 case 'dnaCompare':dnaShowBaseline=!dnaShowBaseline;achievements();break;
 case 'practiceSkill':{returnGame=null;const wIdx=Number.isFinite(n)?n:0;configure('practice',wIdx,mapMechanicForPlayer(wIdx,0,state));break;}
 case 'practiceMech':{returnGame=null;const wIdx=Number.isFinite(n)?n:0;configure('practice',wIdx,mapMechanicForPlayer(wIdx,Number.isFinite(n2)?n2:0,state));break;}
 case 'reviewMistake':{returnGame=null;mode='practice';const wIdx=Number.isFinite(n)?n:0;setup={world:wIdx,mechanic:mapMechanicForPlayer(wIdx,Number.isFinite(n2)?n2:0,state),difficulty:1,timed:false,guided:true};begin();break;}
 case 'settings':settingsAnimDir=page!=='settings'?'viewEnter':'';settings(null);refreshRuntimeCache();break;
 case 'setSub':settingsAnimDir=settingsSub!==(param||null)?'stepNext':'';settings(param||null);refreshRuntimeCache();break;
 case 'settingsBack':settingsAnimDir='stepPrev';settings(null);break;
 case 'appearance':{
  state.settings.appearance=['light','dark','system'].includes(param)?param:'light';
  state.theme=effectiveTheme();
  save();settings();break;
 }
 case 'fontScale':{const sc=Number(param)||1;state.settings.fontScale=sc;state.settings.largeText=sc>=1.15;save();settings();break}
 case 'colorVision':state.settings.colorVision=param||'none';if(param&&param!=='none')state.settings.symbols=true;save();settings();break;
 case 'notifTest':{
  if(!(state.settings.notifDaily||state.settings.notifWorkout||state.settings.notifStreakSaver)){
   state.settings.notifStreakSaver=true;save();
  }
  syncNotifications(true,{isTest:true});
  if(page==='settings')settings();
  break;
 }
 case 'testTts':{
  const was=state.settings.tts;state.settings.tts=true;speak('DailyReasoning voice speed test. Ready for today’s puzzle.');if(!was)state.settings.tts=false;toast('Playing sample voice.');break;
 }
 case 'resetTutorials':state.seen={};save();toast('All puzzle tutorial tips reset.');break;
 case 'clearSession':state.session=null;save();toast('Saved mid-puzzle session cleared.');settings();break;
 case 'replayOnboarding':modal('Replay Onboarding','<p>Revisit the initial welcome and skill-comfort setup without erasing your stars?</p>',btn('replayOnboardingDo','Start welcome setup','play','primary')+btn('resume','Cancel'));break;
 case 'replayOnboardingDo':dialog.close();state.experience=null;onboardStep=0;onboardCelebrating=false;tourActive=false;starterWalkthrough=false;clearTimeout(celebrateTimer);if(state.player){state.player.onboardingDone=false;state.player.tourDone=false}tourStep=0;save();home();break;
 case 'gameplayGuide':modal('Gameplay Controls Guide','<div class="rulesList"><p class="ruleItem"><strong>Number, Word &amp; Logic Grids:</strong> Tap an empty cell, then tap an answer pill. Toggle <em>Notes</em> on Sudoku/Binary boards to jot candidate numbers.</p><p class="ruleItem"><strong>Mazes &amp; Connections:</strong> Drag smoothly with one finger across adjacent squares (or use Arrow keys on desktop).</p><p class="ruleItem"><strong>Swap, Slide &amp; Rotate:</strong> Tap adjacent tiles to slide, tap two tiles to swap, or tap tiles to rotate 90° clockwise.</p><p class="ruleItem ruleShortcut"><strong>Shortcuts:</strong> H = Hint, N = Notes, Z/U = Undo, 1–9 = Answer, Esc = Pause.</p></div>',btn('resume','Got it','check','primary'));break;
 case 'support':{
  const titles={contact:'Contact support',bug:'Report a Bug',puzzle:'Report a Puzzle',feature:'Suggest a Feature'};
  if(!Object.hasOwn(titles,param))break;
  const diagObj={version:runtimeInfoCache.version,build:runtimeInfoCache.build,platform:runtimeInfoCache.platform,theme:effectiveTheme(),unlocked:unlocked(),activeMode:mode,viewport:(typeof innerWidth!=='undefined'?innerWidth+'x'+innerHeight:'node')};
  const emailInfo=appConfig.supportEmail?'Will open email draft to <strong>'+esc(appConfig.supportEmail)+'</strong>.':'<em>You can copy or share your report.</em>';
  modal(titles[param]||'Feedback','<div class="modalBody"><label class="field">Your notes<textarea id="fbMsg" class="appInput fbArea" rows="3" maxlength="500" placeholder="Describe what happened or share your idea..."></textarea></label>'+(param==='puzzle'?'<label class="field">Level # or Mechanic<input id="fbLevel" class="appInput" type="text" placeholder="e.g. Level '+(state.last||1)+' or Arrow Alley"></label>':'')+'<label class="setting"><span><strong>Include diagnostic info</strong><small>Only attached if you approve below</small></span><input id="fbDiag" type="checkbox"></label><details class="diagPreview"><summary>Review diagnostic info</summary><pre>'+esc(JSON.stringify(diagObj,null,2))+'</pre></details><small class="muted">'+emailInfo+'</small></div>',btn('sendSupport:'+esc(param),appConfig.supportEmail?'Prepare email':'Copy / Share report','upload','primary')+btn('resume','Cancel'));
  break;
 }
 case 'sendSupport':{
  const msg=($('#fbMsg')?.value||'').trim(),lvl=($('#fbLevel')?.value||'').trim(),inc=$('#fbDiag')?.checked;
  if(msg.length<5){markFieldError('#fbMsg','Please enter at least 5 characters describing your feedback.');break;}
  const diagObj={version:runtimeInfoCache.version,build:runtimeInfoCache.build,platform:runtimeInfoCache.platform,theme:effectiveTheme(),unlocked:unlocked()};
  const full=[ 'Category: '+param, lvl&&('Puzzle: '+lvl), 'Message: '+msg, inc?('Diagnostics: '+JSON.stringify(diagObj)):'Diagnostics: Not included' ].filter(Boolean).join('\n');
  if(appConfig.supportEmail&&typeof location!=='undefined'){
   location.href='mailto:'+encodeURIComponent(appConfig.supportEmail)+'?subject='+encodeURIComponent('[DailyReasoning '+param+']')+'&body='+encodeURIComponent(full);
   dialog.close();toast('Opening email client...');break;
  }
  if(navigator.clipboard?.writeText){navigator.clipboard.writeText(full).then(()=>toast('Feedback draft copied to clipboard!')).catch(()=>toast('Feedback ready.'))}
  else if(navigator.share){navigator.share({title:'DailyReasoning Feedback',text:full}).catch(()=>{})}
  else toast('Feedback formatted (no email configured in config.js).');
  dialog.close();break;
 }
 case 'viewChangelog':{
  const body=appConfig.changelog.map(c=>'<div class="chgItem"><strong>v'+esc(c.version)+' · '+esc(c.date)+'</strong><ul>'+c.notes.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>').join('');
  modal("What's New",body,btn('resume','Close','','primary'));break;
 }
 case 'checkUpdate':{
  if(runtimeInfoCache.dynamic){toast('Running Android Build '+runtimeInfoCache.version+' ('+runtimeInfoCache.build+'). Updates arrive via Google Play.');break}
  if(navigator.serviceWorker?.getRegistration){
   navigator.serviceWorker.getRegistration().then(reg=>{if(!reg){toast('Offline worker active on next visit.');return}reg.update().then(()=>toast('Checked offline bundle — up to date!')).catch(()=>toast('Offline right now; check again online.'))});
  }else toast('Running bundle v'+runtimeInfoCache.version+'.');
  break;
 }
 case 'rateApp':{
  if(runWithParentalGate('rateApp'))break;
  if(appConfig.playStoreUrl&&typeof window!=='undefined'){window.open?.(appConfig.playStoreUrl,'_blank','noopener,noreferrer');break}
  toast('Play Store link not configured yet in dist/config.js.');break;
 }
 case 'shareApp':{
  if(runWithParentalGate('shareApp'))break;
  const url=appConfig.playStoreUrl||(typeof location!=='undefined'&&location.protocol.startsWith('http')?location.origin+location.pathname:'');
  const txt='DailyReasoning — 1,200 offline logic, math, word, and memory puzzles. '+(url||'');
  if(navigator.share)navigator.share({title:'DailyReasoning',text:txt,url:url||undefined}).catch(()=>{});
  else if(navigator.clipboard?.writeText)navigator.clipboard.writeText(txt.trim()).then(()=>toast('App invite copied!'));
  else toast(txt);
  break;
 }
 case 'resetSettingsConfirm':modal('Reset settings to defaults?','<p>Resets appearance, audio, accessibility, notification, and gameplay preferences. All stars, Mind DNA, and profiles stay untouched.</p>',btn('resetSettingsDo','Reset settings','sliders','primary')+btn('resume','Cancel'));break;
 case 'resetSettingsDo':{
  const freshDef=buildDefaultState(dateKey(),defaultReduced);
  state.settings=structuredClone(freshDef.settings);state.theme='classic';state.lastLightTheme='classic';state.lastDarkTheme='midnight';
  save();syncNotifications();dialog.close();toast('Settings restored to defaults.');settings();break;
 }
 case 'mute':state.settings.mute=!state.settings.mute;save();nav();if(page==='settings')settings();break;
 case 'continue':{if(!state.experience){const nameEl=$('#playerName');if(nameEl){state.player??={...defaults.player};state.player.name=nameEl.value.trim().slice(0,24);}const dobEl=$('#playerDob');if(dobEl?.value){const dAge=ageFromDob(dobEl.value);if(dAge!=null){state.player.dob=dobEl.value;const agId=ageGroupFromAge(dAge);const agObj=ageGroups.find(x=>x.id===agId);if(agObj){state.player.ageGroup=agObj.id;applyProfile(agObj.profile)}}}const profEl=$('#playerProfession');if(profEl?.value)state.player.profession=profEl.value;const favEl=$('#favCategory');if(favEl)state.player.focusWorld=Number(favEl.value)||0;const streakChk=$('#onboardStreakNotif');if(streakChk){state.settings.notifStreakSaver=!!streakChk.checked;if(streakChk.checked)state.settings.notifDaily=true;syncNotifications()}const choice=$('#experience')?.value||'Beginner';setExperience(state.profile==='kids'||state.profile==='elder'?'Beginner':choice);if(choice==='Skip'&&!state.profile){home();return}if(state.player?.startAt==='category'){const wIdx=Number(state.player.focusWorld)||0;configure('practice',wIdx,0);setup.difficulty=state.experience==='Pro'?3:state.experience==='Intermediate'?2:1;setup.guided=state.experience==='Beginner';begin();return}}level(Math.min(state.last,unlocked()));break}
 case 'practice':{
  returnGame=null;
  const course=curriculum(state.player);
  const startCh=course.find(c=>c.id===state.player?.firstTopic)||course[0];
  const wIdx=startCh?.practiceLink?.world??(Number(state.player?.focusWorld)||0);
  const kIdx=startCh?.practiceLink?.mechanic??0;
  configure('practice',wIdx,kIdx);
  break;
 }
 case 'daily':case 'endless':returnGame=null;configure(a,a==='endless'?-1:0);break;
 case 'quickEndless':returnGame=null;mode='endless';endlessRound=1;setup={world:-1,mechanic:0,difficulty:setup.difficulty||2,timed:!!n,guided:false};begin();break;
 case 'difficulty':setup.difficulty=n;setupScreen();break;
 case 'guided':setup.guided=!!n;setupScreen();break;
 case 'timed':setup.timed=!!n;setupScreen();break;
 case 'begin':begin();break;
 case 'expert':returnGame=null;openExpert();break;
 case 'example':{const correct=n===4;if(correct){dialog.querySelector('.missing').textContent='4';dialog.querySelectorAll('[data-act^="example:"]').forEach(el=>el.disabled=true)}dialog.querySelector('#demoFeedback').textContent=correct?'Correct. 2 + 2 = 4, and 4 + 2 = 6. Choose Start level to try Level 1.':'Count two more than 2, then tap that number.';break}
 case 'resume':case 'tutorialStart':dialog.close();resumeClock();if(a==='tutorialStart'&&game.guided&&game.puzzle.kind!=='memory')hint(true);activateBoard();break;
 case 'rules':pauseClock();modal('Puzzle rules','<div class="rulesList">'+ruleText(game).map(t=>'<p class="'+(t.startsWith('Keyboard shortcuts:')?'ruleItem ruleShortcut':'ruleItem')+'">'+esc(t)+'</p>').join('')+'</div>',btn('resume','Back to puzzle','play','primary'));break;
 case 'pause':promptPause();break;
 case 'hint':if(page==='drill')drillHint();else hint();break;
 case 'closeHint':dialog.close();if(page==='game')resumeClock();break;
 case 'watchHintAd':{
  const inDrill=page==='drill',session=inDrill?drillSession:game;
  if(!session||session.finished||state.hintBalance||asyncLocks.has('rewardedAd'))break;
  if(adUnavailable(appConfig.admobRewardedHintId)){promptHintRefill();break}
  const index=session.index,profile=state.profiles.activeId;
  if(inDrill)session.adStartedAt=Date.now();
  asyncLocks.add('rewardedAd');
  modal('Hint','<p role="status">Loading ad…</p>','');
  showRewardedAd({adUnitId:appConfig.admobRewardedHintId,childDirected:isKidsMode(),adType:'rewarded_hint',
   placement:inDrill?'drill_hint':'game_hint_refill',rewardAmount:HINT_AD_REWARD}).then(r=>{
   if(profile!==state.profiles.activeId)return;
   const current=inDrill?page==='drill'&&session===drillSession&&session.index===index&&!session.revealed:page==='game'&&session===game;
   if(current){dialog.close();if(!inDrill)resumeClock()}
   if(r.rewarded){
    state.hintBalance+=HINT_AD_REWARD;
    save('hint_ad_reward');
    if(current&&!session.finished){if(inDrill)drillHint();else hint()}
   }else toast(r.error||r.unavailable?'Ad unavailable. Try again later.':'Ad closed before the hint was earned.');
  }).finally(()=>{
   if(inDrill){
    const adDuration=Date.now()-session.adStartedAt;
    session.startTime+=adDuration;
    session.qStart+=adDuration;
    delete session.adStartedAt;
   }
   asyncLocks.delete('rewardedAd');
  });
  break;
 }
 case 'recoverStreakAd':{
  if(adUnavailable(appConfig.admobRewardedStreakId)||asyncLocks.has('rewardedAd'))break;
  const rec=canRecoverStreak(state.playedDays,state.shieldedDays,dateKey());
  if(!rec.canRecover)break;
  asyncLocks.add('rewardedAd');
  modal('Recover Your Streak','<p id="adStatusText">Loading ad…</p>','');
  showRewardedAd({
   adUnitId:appConfig.admobRewardedStreakId||'',
   childDirected:isKidsMode(),
   adType:'rewarded_streak',
   placement:'home_streak_recovery',
   rewardAmount:1
  }).then(r=>{
   dialog.close();
   if(r.rewarded){
    state.shieldedDays??={};
    state.shieldedDays[rec.missedDay]=true;
    track('streak_updated',{streak_days:streakInfo(state.playedDays,dateKey(),state.shieldedDays).current,status:'recovered'});
    save('streak_recovered');nav();home();
    toast('Streak recovered!');
   }else{
    toast(r.unavailable?'Rewarded ads are not configured in this build yet.':'Ad closed early — streak not recovered.');
   }
  }).finally(()=>asyncLocks.delete('rewardedAd'));
  break;
 }
 case 'parentalGateVerify':{
  const val=Number($('#parentGateAns')?.value);
  if(!parentalGate||val!==parentalGate.answer){
   toast('Incorrect answer — ask a parent or guardian to try again.');
   break;
  }
  const nextAct=parentalGate.nextAct;
  parentalGate=null;
  dialog.close();
  if(nextAct==='rateApp'){
   if(appConfig.playStoreUrl&&typeof window!=='undefined')window.open?.(appConfig.playStoreUrl,'_blank','noopener,noreferrer');
   else toast('Play Store link not configured yet in dist/config.js.');
  }else if(nextAct==='buyPlacementPro'){
   const price=esc(appConfig.placementPackPrice||'₹99');
   modal('Placement Pack ('+price+')','<p>Unlock all company-tagged placement mocks (TCS, Infosys, Wipro, Accenture), timed tests, and full step-by-step solutions ad-free offline forever.</p>',btn('confirmPlacementPro','Unlock offline forever ('+price+')','award','primary')+btn('resume','Not now'));
  }else if(nextAct==='shareApp'){
   const url=appConfig.playStoreUrl||(typeof location!=='undefined'&&location.protocol.startsWith('http')?location.origin+location.pathname:'');
   const txt='DailyReasoning — 1,200 offline logic, math, word, and memory puzzles. '+(url||'');
   if(navigator.share)navigator.share({title:'DailyReasoning',text:txt,url:url||undefined}).catch(()=>{});
   else if(navigator.clipboard?.writeText)navigator.clipboard.writeText(txt.trim()).then(()=>toast('App invite copied!'));
   else toast(txt);
  }
  break;
 }
 case 'explain':pauseClock();modal('Solution explained','<div class="conceptNote explainModalBody">'+renderMethod(game.puzzle.explanation)+'</div><p class="explainSample">'+esc(sampleSolution(game.puzzle))+'</p>',btn('resume','Back to puzzle','play','primary'));break;
 case 'watch':if(game?.mode==='practice' && game.puzzle.kind==='memory' && !game.busy && !game.paused && !game.finished)demonstrate();break;
 case 'undo':if(game.busy||game.finished)return;if(game.history.length){game.board=game.history.pop();game.hintStage=0;game.hint='';game.mark=-1;tone(392,.05);setTimeout(()=>tone(311,.06),55);persist();renderGame()}else toast('There are no moves to undo.');break;
 case 'restart':if(state.settings.confirmRestart&&game&&!game.finished&&game.board.moves>0){pauseClock();modal('Restart puzzle?','<p>Your current moves on this board will be cleared.</p>',btn('resume','Keep playing','play','primary')+btn('confirmRestart','Restart puzzle','restart'))}else restart();break;
 case 'confirmRestart':dialog.close();restart();break;
 case 'replay':if(dialog.open)dialog.close();restart();break;
 case 'retryFresh':{
  if(dialog.open)dialog.close();
  if(!game)break;
  const g=game;
  if(g.mode==='adventure'){level(g.id);break}
  if(g.mode==='workout'){startWorkout(g.workoutStep);break}
  if(g.puzzle.rule==='crossSums'&&g.mechanic==='expert'){openExpert();break}
  begin();
  break;
 }
 case 'saveStudyPath':captureStudyFields();if(validateStudyFields()){save('study_path');learnHub();}break;
 case 'learn':learnHub();break;
 case 'placementHub':placementHub();break;
 case 'openAccountMenu':{
  const pName=(state.player?.name||'Explorer').trim()||'Explorer';
  const pInit=esc(pName.charAt(0).toUpperCase());
  const pPath=learningPath(state.player||{})?.label||'General';
  const body='<div class="accountMenuBody"><div class="reviewHero"><div class="avatarBadge initialBadge">'+pInit+'</div><div class="reviewWho"><strong>'+esc(pName)+'</strong><span>'+esc(pPath)+' · '+esc(state.experience||'Beginner')+'</span></div></div></div>';
  modal('Account & Profile',body,btn('setSub:profile','My Profile','users','primary')+btn('logoutConfirm','Log out','back','secondary')+btn('resume','Close','','subtle'));
  break;
 }
 case 'logoutConfirm':{
  const pName=esc((state.player?.name||'this profile').trim()||'this profile');
  modal('Log out?','<p>Sign out of <strong>'+pName+'</strong>? Your saved profile stays on this device, and you can set up a fresh profile now.</p>',btn('logoutDo','Log out','back','primary')+btn('resume','Cancel','','secondary'));
  break;
 }
 case 'logoutDo':{
  syncActiveIntoRegistry(state);
  const fresh=buildDefaultState(dateKey(),defaultReduced);
  fresh.profiles={
   activeId:'p-'+Date.now().toString(36),
   items:{...(state.profiles?.items||{})}
  };
  fresh.settings={...fresh.settings,appearance:state.settings?.appearance||'light'};
  state=fresh;
  onboardStep=0;prevOnboardStep=0;onboardCelebrating=false;tourActive=false;
  game=null;returnGame=null;drillSession=null;activeChapterId=null;settingsSub=null;
  save('logout');
  if(dialog.open)dialog.close();
  toast('Logged out.');
  home();
  break;
 }
 case 'placementFilter':placementFilter=param||'all';if(page==='home')home();else placementHub();break;
 case 'setPlacementMode':placementExamMode=(param==='exam');if(page==='home')home();else placementHub();break;
 case 'startPlacement':startPlacement(param);break;
 case 'unlockPlacementSolutions':{
  if(drillSession){drillSession.showSolutionGate=true;renderDrill();}
  break;
 }
 case 'finishPlacementPreview':{
  if(drillSession&&!drillSession.finished){
   drillSession.finished=true;
   drillSession.totalSec=Math.max(1,Math.round((Date.now()-(drillSession.startTime||Date.now()))/1000));
   renderDrill();
  }
  break;
 }
 case 'unlockPackAd':{
  const pack=placementPackById(param);
  if(!pack)break;
  if(globalThis.navigator?.onLine===false){
   toast('Connect briefly to unlock this pack with an ad, or unlock offline forever with the Placement Pack.');
   if(page==='placement')placementHub();else if(page==='drill')renderDrill();
   break;
  }
  if(asyncLocks.has('rewardedAd'))break;
  asyncLocks.add('rewardedAd');
  modal('Unlock '+esc(pack.title),'<p id="adStatusText">Loading rewarded ad…</p>','');
  showRewardedAd({
   adUnitId:appConfig.admobRewardedPlacementId||appConfig.admobRewardedHintId||'',
   childDirected:isKidsMode(),
   adType:'rewarded_placement',
   placement:pack.id,
   rewardAmount:1
  }).then(r=>{
   dialog.close();
   if(r.rewarded){
    unlockPackWithAd(state,pack.id);
    save('placement_ad_unlocked');
    toast(pack.title+' unlocked for this test!');
    if(page==='placement')placementHub();else if(page==='drill')renderDrill();
   }else{
    toast(r.unavailable?'Rewarded ads are available in the Play Store build — or unlock offline forever with the Placement Pack.':'Ad closed early — pack remains locked.');
   }
  }).finally(()=>asyncLocks.delete('rewardedAd'));
  break;
 }
 case 'buyPlacementPro':{
  if(runWithParentalGate('buyPlacementPro'))break;
  const price=esc(appConfig.placementPackPrice||'₹99');
  modal('Placement Pack ('+price+')','<p>Unlock all company-tagged placement mocks (TCS, Infosys, Wipro, Accenture), timed tests, and full step-by-step solutions ad-free offline forever.</p>',btn('confirmPlacementPro','Unlock offline forever ('+price+')','award','primary')+btn('resume','Not now'));
  break;
 }
 case 'confirmPlacementPro':{
  if(asyncLocks.has('placementBilling'))break;
  asyncLocks.add('placementBilling');
  if(dialog.open)dialog.close();
  purchasePlacementPro({productId:appConfig.placementPackProductId||'placement_pack_pro'}).then(r=>{
   if(r.purchased){
    unlockPlacementPro(state);
    save('placement_pro_unlocked');
    toast('Placement Pack unlocked offline forever!');
    if(page==='placement')placementHub();else if(page==='drill')renderDrill();
   }else if(r.offline){
    toast('Connect to the internet to complete a Google Play purchase.');
   }else if(r.unavailable){
    toast('In-app purchases are available in the Google Play build once billing is connected.');
   }else{
    toast('Purchase cancelled — pack remains locked.');
   }
  }).finally(()=>asyncLocks.delete('placementBilling'));
  break;
 }
 case 'learnTab':learnTab=['chapters','formulas','saved','review'].includes(param)?param:'chapters';learnHub();break;
 case 'learnFilter':if(param==='saved'){learnTab='saved';}else{if(learnTab==='saved'||learnTab==='review')learnTab='chapters';learnPillar=param||'all';}learnHub();break;
 case 'chapter':{
  if(page==='chapter'&&activeChapterId&&activeChapterId!==param){
   const chs=curriculum(state.player),oldIdx=chs.findIndex(c=>c.id===activeChapterId),newIdx=chs.findIndex(c=>c.id===param);
   chapterAnimDir=(oldIdx>=0&&newIdx>=0)?(newIdx>oldIdx?'next':'prev'):'in';
  }else chapterAnimDir='in';
  openChapter(param);break;
 }
 case 'chapterPractice':chapterAnimDir='in';openChapter(param);focusStudySection('chapterPractice');break;
 case 'studyJump':focusStudySection(param);break;
 case 'toggleBookmark':{
  const apt=ensureAptitudeState(state);
  if(apt.bookmarks[param])delete apt.bookmarks[param];else apt.bookmarks[param]=true;
  save('chapter_bookmark');
  toast(apt.bookmarks[param]?'Saved to bookmarked formulas.':'Removed from bookmarks.');
  const position=window.scrollY;
  chapterAnimDir='';
  if(page==='chapter')openChapter(param);else learnHub();
  window.scrollTo(0,position||0);
  main.querySelector?.('[data-act="toggleBookmark:'+param+'"]')?.focus?.({preventScroll:true});
  break;
 }
 case 'bookmarkCurQ':case 'bookmarkDrillIdx':{
  if(!drillSession?.questions?.length)break;
  const qIdx=a==='bookmarkCurQ'?drillSession.index:n;
  const q=drillSession.questions[qIdx];
  if(!q)break;
  const res=toggleQuestionBookmark(state,q,{sourceType:drillSession.kind,chapterId:q.chapterId||drillSession.chapterId,tier:drillSession.tier||1,topic:q.topicTitle||q.topic});
  track('question_bookmarked',{question_id:res.key,topic:q.topicTitle||q.topic||'General',bookmarked:res.bookmarked,source_mode:drillSession.kind});
  save('question_bookmark');
  toast(res.bookmarked?'Question saved to Saved tab.':'Removed from saved questions.');
  const pos=typeof window!=='undefined'?window.scrollY:0;
  renderDrill();
  if(typeof window!=='undefined')window.scrollTo(0,pos||0);
  main.querySelector?.('[data-act="'+(a==='bookmarkCurQ'?'bookmarkCurQ':'bookmarkDrillIdx:'+n)+'"]')?.focus?.({preventScroll:true});
  break;
 }
 case 'unbookmarkQ':{
  if(state.questionBookmarks?.[param]){delete state.questionBookmarks[param];save('question_unbookmark');toast('Removed from saved questions.');}
  if(page==='learn')learnHub();
  break;
 }
 case 'dismissReview':{
  if(state.reviewQueue?.[param]){delete state.reviewQueue[param];save('dismiss_review');toast('Cleared from review queue.');}
  if(page==='learn')learnHub();
  break;
 }
 case 'chapterTest':startChapterQuiz(param);break;
 case 'completeChapter':{
  const apt=ensureAptitudeState(state);
  const chObj=curriculum(state.player).find(ch=>ch.id===param);
  if(apt.quizBest[param]>=chapterPassScore && chObj){
   if(!apt.completed[param])justCompletedChapterId=chObj.id;
   apt.completed[param]=true;syncBadges();
   track('lesson_completed',{chapter_id:chObj.id,pillar:chObj.pillar||'quant',quiz_score:apt.quizBest[param]||0});
   save('lesson_completed');learnHub();toast('Chapter marked complete.');
  }
  break;
 }
 case 'startDrill':startDrill(param,Number.isFinite(n2)&&n2>=1?n2:1);break;
 case 'startTopicLevel':startTopicLevel(param,Number.isFinite(n2)&&n2>=1?n2:1);break;
 case 'startMixedQuiz':startMixedQuiz();break;
 case 'startWeakDrill':startWeakDrill(param&&param2?param+':'+param2:param||null);break;
 case 'startReviewDrill':startReviewDrill();break;
 case 'startBookmarkDrill':startBookmarkDrill();break;
 case 'retryCampaign':loadCampaignData().then(ok=>{if(ok)level(Math.min(state.last,unlocked()));});break;
 case 'openAnalyticsInspector':{
  const evs=getAnalyticsEvents();
  const funnel=computeFunnelConversion(evs);
  const act=computeActivityBuckets(state.playedDays,dateKey());
  const coh=cohortRetentionDay(state.player?.joinedAt||dateKey(),state.playedDays,dateKey());
  const adopt=computeFeatureAdoption(evs);
  const summary='<div class="modalBody"><div class="kvRow"><span>Activity</span><strong>DAU:'+act.dau+' · 7d:'+act.activeDaysLast7+' · 30d:'+act.activeDaysLast30+'</strong></div><div class="kvRow"><span>Cohort</span><strong>Day '+coh.daysSinceInstall+' (D1:'+(coh.d1Eligible?(coh.d1Retained?'yes':'no'):'—')+', D7:'+(coh.d7Eligible?(coh.d7Retained?'yes':'no'):'—')+')</strong></div><div class="kvRow"><span>Funnel</span><strong>'+funnel.steps.map(s=>s.step.replace('_',' ')+':'+s.count).join(' → ')+'</strong></div><div class="kvRow"><span>Features</span><strong>Drills:'+adopt.counts.weak_topic_drill_started+' · Bookmarks:'+adopt.counts.question_bookmarked+' · Reviews:'+adopt.counts.review_queue_completed+'</strong></div><details class="diagPreview" open><summary>Recent Events ('+evs.length+')</summary><pre>'+esc(JSON.stringify(evs.slice(-15).reverse(),null,2))+'</pre></details></div>';
  modal('Analytics Inspector (Local)',summary,btn('clearAnalyticsEvents','Clear log','trash','secondary')+btn('resume','Close','check','primary'));
  break;
 }
 case 'clearAnalyticsEvents':clearAnalyticsEvents();toast('Local analytics log cleared.');dialog.close();break;
 case 'drillAns':answerDrill(n);break;
 case 'drillNext':nextDrillStep();break;
 case 'toggleRoughSheet':{
  const r=activeRoughCtx();
  if(!r)break;
  r.ctx.roughOpen=!r.ctx.roughOpen;
  const slot=main.querySelector?.('.drillRoughSlot');
  const btnEl=main.querySelector?.('[data-act="toggleRoughSheet"]');
  if(slot){
   slot.innerHTML=roughSheetHtml(r.ctx);
   if(btnEl){
    btnEl.classList.toggle('savedOn',page==='drill'&&r.ctx.roughOpen);
    btnEl.classList.toggle('on',page==='game'&&r.ctx.roughOpen);
    btnEl.setAttribute('aria-pressed',r.ctx.roughOpen?'true':'false');
    if(page==='drill')btnEl.setAttribute('aria-expanded',r.ctx.roughOpen?'true':'false');
    if(page==='game'){
     const txt=r.ctx.roughOpen?'Rough · On':'Rough';
     btnEl.innerHTML=icon('pen')+txt;
    }
   }
   initRoughCanvas(main,r.ctx,r.idx);
  }else if(page==='drill')renderDrill();else render();
  break;
 }
 case 'roughTool':{
  const r=activeRoughCtx();
  if(!r)break;
  r.ctx.roughEraser=(param==='erase');
  const wrap=main.querySelector?.('.roughSheetWrap');
  if(wrap){
   wrap.querySelectorAll('[data-act^="roughTool:"]').forEach(b=>{
    const on=(b.dataset.act==='roughTool:'+(r.ctx.roughEraser?'erase':'pen'));
    b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');
   });
  }
  break;
 }
 case 'roughUndo':{
  const r=activeRoughCtx();
  if(!r?.ctx.roughNotes?.[r.idx]?.length)break;
  r.ctx.roughNotes[r.idx].pop();
  redrawRoughCanvas(main.querySelector?.('.roughCanvas'),r.ctx,r.idx);
  break;
 }
 case 'roughClear':{
  const r=activeRoughCtx();
  if(!r)break;
  if(r.ctx.roughNotes)r.ctx.roughNotes[r.idx]=[];
  redrawRoughCanvas(main.querySelector?.('.roughCanvas'),r.ctx,r.idx);
  break;
 }
 case 'returnGame':returnToGame();break;
 case 'another':if(game.mechanic==='expert'){openExpert();break}if(game.mode==='endless'&&game.finished)endlessRound++;if(game.guided)setup.guided=false;begin();break;
 case 'next':{
  if(asyncLocks.has('next'))break;
  const nextId=game.id+1;
  if(pendingInterstitial&&!state.adsRemoved){
   asyncLocks.add('next');
   pendingInterstitial=false;
   save('interstitial_next');
   interstitialLoading=true;
   modal('Loading ad','<p>The next level opens when the ad closes.</p>','');
   showInterstitialAd({
    adUnitId:appConfig.admobInterstitialId||'',
    childDirected:isKidsMode(),
    placement:'campaign_next'
   }).then(()=>{
    interstitialLoading=false;
    if(dialog.open)dialog.close();
    level(nextId);
   }).finally(()=>asyncLocks.delete('next'));
   break;
  }
  level(nextId);
  break;
 }
 case 'untimed':dialog.close();game.timed=false;nav();resumeClock();activateBoard();break;
 case 'share':{
  if(!game&&!lastWinSummary)break;
  const d=lastWinSummary||buildShareData(game,3,0);
  if(navigator.share){
   const payload={title:'DailyReasoning · '+d.modeLabel,text:d.text};
   if(d.shareUrl)payload.url=d.shareUrl;
   navigator.share(payload).catch(()=>{});
  }else if(navigator.clipboard?.writeText){
   navigator.clipboard.writeText(d.text).then(()=>toast('Result card copied!')).catch(()=>toast(d.text));
  }else toast(d.text);
  break;
 }
 case 'saveCard':{
  if(!lastWinSummary)break;
  exportShareCardPng(lastWinSummary).then(blob=>{
   if(!blob){toast('Could not generate card image.');return}
   const file=typeof File!=='undefined'?new File([blob],'dailyreasoning-result.png',{type:'image/png'}):null;
   if(file&&navigator.canShare?.({files:[file]})&&navigator.share){
    navigator.share({title:'DailyReasoning Result',files:[file]}).catch(()=>{});
   }else{
    const url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download='dailyreasoning-result.png';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    toast('Result card image saved!');
   }
  }).catch(()=>toast('Could not export result card.'));
  break;
 }
 case 'privacy':settings('privacy');break;
 case 'fullscreen':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>toast('Fullscreen is unavailable in this window.'));break;
 }}

document.addEventListener('pointerdown',()=>{const s=state.settings;if(!s.mute&&s.effects&&s.effectsVolume>0)try{ensureAudio()?.resume?.().catch(()=>{})}catch{}},{once:true,passive:true});
document.addEventListener('click',ev=>{const el=ev.target.closest('[data-act]');if(el&&!el.disabled){const act=el.dataset.act;if(!act.startsWith('tile:')&&!act.startsWith('choice:')&&!act.startsWith('drillAns:'))uiTap('ui');action(act)}});
document.addEventListener('input',ev=>{ev.target.classList?.remove('inputError');ev.target.removeAttribute?.('aria-invalid');if(ev.target.id==='playerName'){state.player??={...defaults.player};if(page==='settings')return;state.player.name=ev.target.value.slice(0,24);save()}});
document.addEventListener('change',ev=>{const el=ev.target;el.classList?.remove('inputError');el.removeAttribute?.('aria-invalid');if(el.id==='homeViewSelect'){state.homeView=['all','topics','puzzles','placement'].includes(el.value)?el.value:'all';save('home_view');home();return}if(el.id==='homeTopicSelect'){homeTopicId=el.value;home();return}if(el.dataset?.actToggle==='toggleAnalyticsDebug'){state.analyticsMeta??={};state.analyticsMeta.debug=Boolean(el.checked);setAnalyticsDebug(state.analyticsMeta.debug);save('toggle_diag');if(page==='settings')settings();toast(el.checked?'Developer diagnostics enabled.':'Developer diagnostics disabled.');return}if(el.id==='category'){setup.world=+el.value;setup.mechanic=0;setupScreen()}if(el.id==='mechanic'){setup.mechanic=+el.value;setupScreen()}if(el.id==='changeExperience'){setExperience(el.value);if(page==='settings')settings('profile');toast('Comfort level updated.');return}if(el.id==='playerName'&&page==='settings'){const nc=validatePlayerName(el.value);if(!nc.ok){markFieldError('#playerName',nc.error);return}state.player.name=nc.clean;save();settings();toast('Display name saved.')}if(el.id==='playerDob'||el.id==='changeDob'){const age=ageFromDob(el.value);if(el.value&&age==null){markFieldError('#'+el.id,'Please enter a valid date of birth (age 5–99).');return}state.player??={...defaults.player};state.player.dob=el.value||'';delete state.player.dobRaw;const agId=ageGroupFromAge(age);if(agId&&page!=='settings'){const ag=ageGroups.find(x=>x.id===agId);if(ag){state.player.ageGroup=ag.id;applyProfile(ag.profile)}}save();if(page==='settings')settings();else home()}if(el.id==='playerProfession'||el.id==='changeProfession'){state.player??={...defaults.player};state.player.profession=el.value;save()}if(el.id==='learningGoal'||el.id==='changeLearningGoal'){state.player??={...defaults.player};state.player.learningGoal=['aptitude','balanced','brain'].includes(el.value)?el.value:'balanced';syncFirstTopicToPath(state.player);save();if(page==='settings')settings('profile');else home();return}if(el.id==='changeFirstTopic'){state.player??={...defaults.player};if(curriculum(state.player).some(ch=>ch.id===el.value)){state.player.firstTopic=el.value;save();toast('Starting topic updated.');}return}if(el.id==='favCategory'||el.id==='changeFocusWorld'){state.player??={...defaults.player};state.player.focusWorld=Number(el.value)||0;save();if(page==='home')home()}if(el.id==='onboardStreakNotif'){state.settings.notifStreakSaver=!!el.checked;if(el.checked)state.settings.notifDaily=true;save();syncNotifications()}if(el.id==='experience'){state.player??={...defaults.player};state.player.pendingExp=el.value;onboardErrors.experience='';save();return}if(el.dataset.setting){uiTap();const key=el.dataset.setting,val=el.type==='time'?el.value:el.type==='checkbox'?el.checked:+el.value;if(el.type==='time'&&!/^\d{2}:\d{2}$/.test(val))return;state.settings[key]=val;if(key==='largeText')state.settings.fontScale=val?Math.max(1.15,state.settings.fontScale||1):1;if(key==='autoSave'&&!val)state.session=null;save();nav();if(['notifDaily','notifWorkout','notifStreakSaver','notifTime','quietEnabled','quietStart','quietEnd'].includes(key))syncNotifications(true);if(page==='settings')settings()}});
dialog.addEventListener('cancel',ev=>{if(interstitialLoading||asyncLocks.has('rewardedAd')){ev.preventDefault();return}if(game&&page==='game'){ev.preventDefault();if(game.finished){if(dialog.open)dialog.close();exitActiveGame();}else if(game.timed&&elapsed()>=180000)action('untimed');else action('resume')}});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'&&page==='home'&&!dialog.open&&document.getElementById?.('appTour')){ev.preventDefault();action('tourFinish');return}
 if(dialog.open||ev.ctrlKey||ev.metaKey||ev.altKey)return;
 const tag=ev.target?.tagName;
 if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return;
 if(page==='drill'&&drillSession&&!drillSession.finished){
  const ds=drillSession,k=ev.key.toLowerCase();
  const choiceIdx={'1':0,'2':1,'3':2,'4':3,'a':0,'b':1,'c':2,'d':3}[k];
  if(choiceIdx!==undefined&&!ds.revealed&&ds.questions?.[ds.index]?.choices?.[choiceIdx]!==undefined){
   ev.preventDefault();answerDrill(choiceIdx);return;
  }
  if(ds.revealed&&(ev.key==='ArrowRight'||(ev.key==='Enter'&&tag!=='BUTTON'&&tag!=='A'))){
   ev.preventDefault();nextDrillStep();return;
  }
  if(k==='h'&&!ds.revealed&&!ds.examMode){ev.preventDefault();action('hint');return}
  if(k==='k'||(k==='b'&&ds.revealed)){ev.preventDefault();action('bookmarkCurQ');return}
  if(k==='r'){ev.preventDefault();action('toggleRoughSheet');return}
  return;
 }
 if(page!=='game'||!game)return;const p=game.puzzle,b=game.board;if(ev.key==='Escape'){ev.preventDefault();action('pause');return}
 const k=ev.key.toLowerCase();
 if(k==='h'){ev.preventDefault();action('hint');return}
 if(k==='n'&&supportsNotes(p)){ev.preventDefault();action('notes');return}
 if(k==='z'||k==='u'){ev.preventDefault();action('undo');return}
 const delta={ArrowUp:-p.columns,ArrowDown:p.columns,ArrowLeft:-1,ArrowRight:1}[ev.key];
 if(delta!=null&&p.rule!=='examQuestion'){
  ev.preventDefault();
  if(p.kind==='path'){
   const cur=b.route.at(-1),col=cur%p.columns,row=Math.floor(cur/p.columns),rows=Math.ceil(p.tiles.length/p.columns);
   if((ev.key==='ArrowLeft'&&col>0)||(ev.key==='ArrowRight'&&col<p.columns-1)||(ev.key==='ArrowUp'&&row>0)||(ev.key==='ArrowDown'&&row<rows-1))move('tile',cur+delta);
  }else{
   const cur=document.activeElement?.dataset?.act?.startsWith('tile:')?+document.activeElement.dataset.act.split(':')[1]:0;
   main.querySelector?.('[data-act="tile:'+Math.max(0,Math.min(p.tiles.length-1,cur+delta))+'"]')?.focus();
  }
 }
 if(p.kind==='fill'&&/^\d$/.test(ev.key)){
  const allSingle=p.choices.every(c=>/^\d$/.test(c));
  if(allSingle){const i=p.choices.indexOf(ev.key);if(i>=0)move('choice',i)}
  else if(ev.key!=='0'){const idx=Number(ev.key)-1;if(idx<p.choices.length)move('choice',idx)}
 }else if(p.rule==='examQuestion'){
  if(k==='r'){ev.preventDefault();action('toggleRoughSheet');return;}
  const idx={'1':0,'2':1,'3':2,'4':3,'a':0,'b':1,'c':2,'d':3}[k];
  if(idx!==undefined&&idx<p.choices.length){ev.preventDefault();move('choice',idx);}
 }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&page==='game'&&game&&!game.finished&&!game.paused)promptPause();syncWakeLock()});
window.addEventListener('pagehide',()=>{if(page==='game')persist()});
setInterval(()=>{if(page==='game'&&game?.timed&&!game.paused&&!game.finished){const node=$('#timer');if(node)node.textContent=timeText();if(elapsed()>=180000){pauseClock();modal('Time is up','<p>Continue this puzzle at your own pace, or start a new timed round.</p>',btn('untimed','Keep playing','play','primary')+btn('another','New round'))}}else if(page==='drill'&&drillSession?.timed&&!drillSession.finished){const node=$('#drillTimer');if(node)node.textContent=drillTimeText();}},300);
let displayedDate=dateKey();
function pruneRetryNonces(){
 if(!state.retryNonce)return;
 const today=dateKey();
 for(const k of Object.keys(state.retryNonce)){
  if((k.startsWith('daily:')&&k!=='daily:'+today)||(k.startsWith('workout:')&&!k.startsWith('workout:'+today+':')))delete state.retryNonce[k];
 }
}
function refreshDate(){
 const now=dateKey();
 if(now===displayedDate)return;
 displayedDate=now;
 pruneRetryNonces();
 if(reconcileStreakShields(state,now)>0)save();
 if(page==='home')home();
 if(page==='setup'&&mode==='daily')setupScreen();
}
pruneRetryNonces();
window.addEventListener('focus',refreshDate);
setInterval(refreshDate,60000);
style();home();
const bootEndMs=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
track('app_opened',{platform:detectPlatformContext(),start_type:isColdStart?'cold':'warm',offline:typeof navigator!=='undefined'?navigator.onLine===false:false,theme:effectiveTheme()});
track('perf_timing',{metric:'app_startup_ms',duration_ms:Math.max(0,Math.round(bootEndMs-bootStartMs)),page});
if(typeof window!=='undefined'){
 window.addEventListener('error',ev=>{
  track('app_error',{error_type:'uncaught',source:String(ev?.filename||'app').split('/').pop()||'app',fatal:false});
  if(main&&!main.innerHTML.trim()){
   main.innerHTML='<section class="panel emptyStudy"><h1>Something went wrong</h1><p class="muted">We recovered safely. Your local progress is intact.</p>'+btn('home','Return home','home','primary')+'</section>';
  }
 });
 window.addEventListener('unhandledrejection',()=>{
  track('app_error',{error_type:'unhandled_rejection',source:'promise',fatal:false});
 });
 window.addEventListener('online',()=>{
  const flushed=acknowledgeOfflineQueue(state);
  if(flushed>0){save('offline_flush');toast('Synced '+flushed+' offline update'+(flushed===1?'':'s')+'.');}
 });
 window.addEventListener('storage',ev=>{
  if(ev.key!=='mindfinity.v1'||!ev.newValue)return;
  try{
   const incoming=migrateState(JSON.parse(ev.newValue),dateKey(),defaultReduced);
   if(incoming.profiles?.activeId===state.profiles?.activeId){
    state=mergeProfileStates(state,incoming);
    syncActiveIntoRegistry(state,dateKey(),defaultReduced);
    if(page==='home')home();else if(page==='learn')learnHub();else if(page==='achievements')achievements();
   }
  }catch{}
 });
}
{
 const splashEl=$('#appSplash');
 const skipMotion=state.settings.reduced||matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
 const hideSplash=()=>{splashEl?.classList?.add('hide');clearTimeout(splashTimer);};
 const splashTimer=setTimeout(hideSplash,skipMotion?0:2150);
 splashEl?.addEventListener?.('click',hideSplash,{once:true});
}
function openSharedChallenge(){
 const h=typeof location!=='undefined'?location.hash:'';
 const m=h.match(/^#c=((?:lvl-\d{1,4}|exp-\d{1,10}|daily-[0-2]-\d{1,10}|workout-[0-2]-[123]-\d{1,10}|endless-[1-4]-\d{1,10}|\d{1,2}-\d{1,2}-[123]-\d{1,10}))$/);if(!m)return;
 const parts=m[1].split('-');
 if(parts[0]==='lvl'){const id=Number(parts[1]);if(id>=1&&id<=1200){if(id<=unlocked())level(id);else if(campaign[id-1])startGame('practice',getAdultWorldLevelOverride(id,state)||campaign[id-1]);}}
 else if(parts[0]==='exp'){const seed=Number(parts[1])>>>0;openExpert(seed);}
 else if(parts[0]==='daily'){const k=Number(parts[1]),seed=Number(parts[2])>>>0;startGame('practice',{world:k===1?3:0,mechanic:'daily-'+k,difficulty:3,seed,puzzle:dailyPuzzle(k,seed)});}
 else if(parts[0]==='workout'){const s=Number(parts[1]),d=Number(parts[2]),seed=Number(parts[3])>>>0;startGame('practice',{world:[4,10,0][s]||0,mechanic:'workout-'+s,difficulty:d,seed,puzzle:workoutPuzzle(s,seed,d)});}
 else if(parts[0]==='endless'){const r=Number(parts[1]),seed=Number(parts[2])>>>0;startGame('practice',{world:[0,3,0,10][(r-1)%4]||0,mechanic:'endless-'+(r-1),difficulty:2,seed,puzzle:endlessSpecial(r,seed)});}
 else if(parts.length===4){const [w,k,d,seed]=parts.map(Number);if(mechanics[w]?.[k])try{startGame('practice',{world:w,mechanic:k,difficulty:Math.max(1,Math.min(3,d||1)),puzzle:fresh(w,k,Math.max(1,Math.min(3,d||1)),seed>>>0,campaign)})}catch{}}
}
const capApp=typeof window!=='undefined'?window.Capacitor?.Plugins?.App:null;
if(typeof window!=='undefined'&&typeof window.addEventListener==='function'){
 window.addEventListener('popstate',ev=>{
  const snap=ev?.state;
  if(dialog.open){
   if(game&&page==='game'&&!game.finished)resumeClock();
   dialog.close();
  }
  if(page==='game'&&game){pauseClock();persist();}
  stopDrillTimer();
  applyingHistory=true;
  try{
   if(!snap||!snap.page||snap.page==='home'){home();}
   else if(snap.page==='learn'){learnTab=snap.learnTab||'chapters';learnPillar=snap.learnPillar||'all';learnHub();}
   else if(snap.page==='chapter'){if(snap.activeChapterId)openChapter(snap.activeChapterId);else learnHub();}
   else if(snap.page==='placement'){if(snap.placementFilter)placementFilter=snap.placementFilter;placementHub();}
   else if(snap.page==='worlds'){if(Number.isFinite(snap.world))world=snap.world;map();}
   else if(snap.page==='setup'){setupScreen();}
   else if(snap.page==='achievements'){achievements();}
   else if(snap.page==='dna'){dnaPage();}
   else if(snap.page==='settings'){settings(snap.settingsSub||null);}
   else if(snap.page==='drill'){
    if(drillSession){screen('drill');renderDrill();}
    else if(snap.fromPlacement)placementHub();
    else if(snap.activeChapterId)openChapter(snap.activeChapterId);
    else learnHub();
   }else if(snap.page==='game'){
    if(game){screen('game');render();if(game.timed&&!game.finished)resumeClock();}
    else map();
   }else{home();}
   lastHistoryKey=JSON.stringify(currentHistorySnapshot());
  }finally{
   applyingHistory=false;
  }
 });
}
capApp?.addListener?.('backButton',()=>{
 if(interstitialLoading)return;
 if(asyncLocks.has('rewardedAd'))return;
 if(dialog.open){if(page==='drill'){dialog.close();return}if(game?.finished){dialog.close();exitActiveGame();}else action('resume');return}
 if(page==='game'){action('back');return}
 if(page==='drill'){if(drillSession?.kind==='placement_pack'){placementHub();return}if(['mixed','weak_drill','review_queue','bookmark_drill'].includes(drillSession?.kind)||!activeChapterId)learnHub();else openChapter(activeChapterId);return}
 if(page==='placement'){home();return}
 if(page==='chapter'){learnHub();return}
 if(page==='settings'&&settingsSub){settings(null);return}
 if(page!=='home'){home();return}
 if(document.getElementById?.('appTour')){action('tourFinish');return}
 capApp.exitApp?.();
});
const capLn=typeof window!=='undefined'?window.Capacitor?.Plugins?.LocalNotifications:null;
capLn?.addListener?.('localNotificationActionPerformed',ev=>{
 const nid=Number(ev?.notification?.id)||0;
 const rType=nid===101?'daily':nid===102?'workout':nid===103?'streak':'comeback';
 track('notification_opened',{notification_id:nid,reminder_type:rType});
});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(state.settings.appearance==='system'){style();if(page==='settings')settings()}});
if(typeof requestIdleCallback==='function')requestIdleCallback(()=>refreshRuntimeCache());else setTimeout(refreshRuntimeCache,120);
async function loadCampaignData(){
 const t0=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
 try{
  campaignLoadFailed=false;
  const response=await fetch('./campaign.json');
  if(!response.ok)throw Error('HTTP_'+response.status);
  const parsed=await response.json();
  if(!Array.isArray(parsed)||!parsed.length)throw Error('EMPTY_CAMPAIGN');
  campaign=parsed;
  const t1=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
  track('perf_timing',{metric:'campaign_load_ms',duration_ms:Math.max(0,Math.round(t1-t0)),page});
  return true;
 }catch{
  campaignLoadFailed=true;
  track('app_error',{error_type:'network_error',source:'campaign_json',fatal:false});
  toast('Campaign data could not load. Retry when ready.');
  return false;
 }
}
const campaignReady=loadCampaignData();
campaignReady.then(()=>{openSharedChallenge();});
window.addEventListener('hashchange',()=>campaignReady.then(()=>openSharedChallenge()));
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(()=>{})}




















