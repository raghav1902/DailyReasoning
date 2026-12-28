import {MIN_LEARNER_AGE,MAX_LEARNER_AGE,learnerAge,learningPath,learningFields,studyChoices,sanitizeStudySelection,defaultTrack,isValidGoalForAge,allowedClassRange,tracks} from './learning-paths.js';
import {dnaSkills,ensureDna,analyzeDna,renderDnaRadar,strengthReason,topMistakes,recordAptitudeDrill,skillForWorld} from './dna.js';
import {appConfig,missingReleaseFields,readRuntimeAppInfo} from './config.js';
import {showRewardedAd,shouldTriggerInterstitial,loadInterstitialAd,showInterstitialAd,isInterstitialLoaded,readPackPrice,purchasePlacementPro,restorePlacementPro,isRewardedAdAvailable,HINT_AD_REWARD,INTERSTITIAL_FREQUENCY} from './ads.js';
import {adUnits,packOnSale,isMinor,mockIsOpen,openMockWithAd,useUpAdUnlock,rewardAdsLeft,countRewardAd,dailyHintsFor} from './store.js';
import {chapterPassScore,buildDefaultState,migrateState,syncActiveIntoRegistry,rankTitleFor,ageGroups,profiles,ageFromDob,ageGroupFromAge,effectiveReminderTime,applyProfilePreset,switchLocalProfile,deleteLocalProfile,validatePlayerName,recordOfflineMutation,acknowledgeOfflineQueue,mergeProfileStates,createBackup,readBackup,restoreBackup} from './profiles.js';
import {avatarFace,renderSettingsView,subpageTitles} from './settings-ui.js';
import {aptitudePillars,curriculum,levelTiers,chapterById,allChapters,recommendedChapterForSkill,levelKey,ensureAptitudeState,isLevelUnlocked,starsForDrill,aptitudeSummary,aptitudeSkillBreakdown,chapterDiagram,buildChapterQuiz,buildLevelDrill,topicLevelStars,topicLevelsForChapter,topicLevelRecord,isTopicLevelUnlocked,topicProgressSummary} from './aptitude.js';
import {isAdultPrepLearner,isAdultExamMode,allowedMechanicsForWorld,mapMechanicForPlayer,worldPrepSummary,questionLevel,resolveOriginMeta,formatOriginBadge} from './world-data.js';
import {bookFor,bookOf,ownBook,syncBook,allStars,puzzleStars,PUZZLES} from './level-books.js';
import {buildNotificationPlan} from './notifications.js';
import {streakInfo,reconcileStreakShields,canRecoverStreak,markDayPlayed,daysToShield,MAX_SHIELDS,SHIELD_EVERY} from './streak.js';
import {ruleText,equalJumpExample} from './rules.js';
import {exampleFigure,roundFacts} from './guide.js';
import {MAX_MISTAKES,supportsNotes,nextHole,computeElapsed,createGameSession,buildSessionSnapshot,computeHint,applyBoardMove,completeGame,sampleSolution} from './controller.js';
import {scene,sceneFor,mark} from './scenes.js';
import {worlds,categories,tints,worldIcons,icon} from './ui.js';
import {mechanics,fresh,hash,levelPlan} from './engine.js';
import {dailyPuzzle,workoutPuzzle,endlessSpecial,ENDLESS_WORLDS} from './expert.js';
import {isLogicGrid,usesDigitsOnce,tileRole,tileName,finishedClues} from './grid-logic.js';
import {DAILY_WEEK,LEVEL_NAMES,CALENDAR_MONTHS,LOGIC_EVERY,ROUND_SECONDS,dailyFor,shiftDay,onTimeDays,calendarMonth,untilMidnight,isLogicRound,newRun,runLevel,cleanToNext,pickRound,clearRound,missRound,keepBest,bestKey,shareCode,parseShareCode} from './play-modes.js';
import {track,detectPlatformContext,setDebug as setAnalyticsDebug,getEvents as getAnalyticsEvents,clearEvents as clearAnalyticsEvents,computeActivityBuckets,cohortRetentionDay,computeFunnelConversion,computeFeatureAdoption} from './analytics.js';
import {questionKey,validateRuntimeQuestion,restoreQuestionContext,recordTopicAttempt,getWeakTopics,isQuestionBookmarked,toggleQuestionBookmark,listBookmarkedQuestions,enqueueMissedQuestion,resolveReviewedQuestion,listReviewQueue,upcomingReviews,strengthOf,groupStrength,buildReviewQueueDrill,buildBookmarkDrill,buildWeakTopicDrill,computeSessionDiagnostics,weeklyAccuracy} from './learning-engine.js';
import {PLACEMENT_FREE_PREVIEW_COUNT,placementPacksFor,placementPackById,buildPlacementDrill,unlockPlacementPro,lockPlacementPro} from './placement-packs.js';
import {PLACEMENT_QUESTIONS} from './placement-questions.js';
import {examMocks,examMockById,buildExamMock} from './exam-mocks.js';
import {CHAPTER_MOCK_LABELS} from './mock-patterns.js';
import {FORMULA_SHEETS} from './formula-sheets.js';
import {originalQuestions} from './original-bank.js';
import {DEMO_PLANS} from './account-ui.js';
import {getAuthBaseUrl} from './auth-client.js';
import {playLaunch,carryLogo} from './launch.js';
import {widgetPlugin,widgetData,dailyQuestion,syncWidget} from './widget.js';
import {cloudAvailable,linkFor,writeLink,connectCloud,loadCloud,saveCloud,linkProfile,unlinkCloud,cloudMessage} from './cloud-backup.js';
import {freshLessonSet,freshMix,smartSet,adaptNext,readyTier,markAsked,hasSeen,askedKey,askedCount,dailyPool} from './question-supply.js';
import {roughSheetHtml,redrawRoughCanvas,initRoughCanvas} from './rough-sheet.js';
const bootStartMs=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
const $=s=>document.querySelector(s), main=$('#main'),dialog=$('#dialog');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(a,t,i='',c='secondary')=>'<button class="'+c+'" data-act="'+a+'"'+(!t&&i==='back'?' aria-label="Go back"':'')+'>'+(i&&i!=='right'?icon(i):'')+t+(i==='right'?icon(i):'')+'</button>';
const shortDate=k=>{const d=new Date(k+'T12:00:00Z');return Number.isNaN(d.getTime())?String(k):d.toLocaleDateString('en',{day:'numeric',month:'short',timeZone:'UTC'})};
const clockText=sec=>sec<60?sec+'s':Math.floor(sec/60)+'m '+String(sec%60).padStart(2,'0')+'s';
/* Lessons are shown grouped by unit, so numbering, "next" and the pager follow that same order. */
const studyOrder=chapters=>{const rank=ch=>{const i=aptitudePillars.findIndex(p=>p.id===ch.pillar);return i<0?aptitudePillars.length:i};return chapters.map((ch,i)=>[ch,i]).sort((a,b)=>rank(a[0])-rank(b[0])||a[1]-b[1]).map(([ch])=>ch)};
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
/* Repairs what older versions stored wrongly. Runs whenever a profile is loaded, and does nothing once it is right. */
function repairProgress(){
 if(Object.keys(state.questionBookmarks||{}).length||Object.keys(state.reviewQueue||{}).length){
  restoreQuestionContext(state,[...allChapters().filter(ch=>!ch.questionTotal).flatMap(ch=>Object.values(ch.levels||{}).flat()),...Object.values(PLACEMENT_QUESTIONS).flat(),...originalQuestions]);
 }
 state.seen??={};
 if(!state.seen['fix:exam-mistakes']){
  // Missed exam questions used to be listed as the first puzzle type of their section.
  if(isAdultExamMode(state))for(const key of Object.keys(state.mistakes||{}))if(key.endsWith(':0'))delete state.mistakes[key];
  state.seen['fix:exam-mistakes']=true;
 }
}
repairProgress();
syncBook(state);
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
let page='home',settingsSub=null,world=0,mapFilter=-1,placementExamMode=true,mockPenalty=0,homeTopicId='',drillTimerId=null,applyingHistory=false,lastHistoryKey='',mode='adventure',game=null,returnGame=null,setup={world:0,mechanic:0,difficulty:1,timed:false,guided:true},campaign=[],campaignLoadFailed=false,audioCtx,flashes=0,toastTimeout,storageOK=true,dnaShowBaseline=false,wakeLockRef=null,wrongFlash=false,wrongTimer=null,tourStep=0,tourActive=false,starterWalkthrough=false,onboardStep=0,prevOnboardStep=0,learnTab='chapters',learnPillar='all',activeChapterId=null,drillSession=null,onboardErrors={};
let pendingViewAnim='',lastLearnView={tab:null,pillar:null},chapterAnimDir='in',settingsAnimDir='',justCompletedChapterId=null,drillRenderState={session:null,index:-1,revealed:false,finished:false};
const clampRatio=p=>Math.max(0,Math.min(1,Number(p||0)/100)).toFixed(3);
const progStyle=(pct,fromPct=0,extra='')=>'--prog:'+clampRatio(pct)+';--prog-from:'+clampRatio(fromPct)+';'+extra;
const consumeViewAnim=()=>{const c=pendingViewAnim;pendingViewAnim='';return c};
let runtimeInfoCache={name:appConfig.appName,id:appConfig.packageId,version:appConfig.fallbackVersion,build:appConfig.fallbackBuild,platform:'Web / PWA',dynamic:false},lastWinSummary=null,pendingInterstitial=false,interstitialLoading=false,parentalGate=null;
const asyncLocks=new Set();
const isKidsMode=()=>state.profile==='kids'||state.player?.ageGroup==='kids';
/* Levels come from the open book: the learner's exam or class, or the brain puzzles. Stars are kept for each one (level-books.js). */
const book=()=>bookFor(state);
const perSection=()=>book().size;
const sectionOf=id=>Math.floor((id-1)/perSection());
/* Questions are numbered inside their section; puzzles keep one long count. */
const levelNo=id=>book().type==='puzzles'?id:(id-1)%perSection()+1;
/* Every level finished in any book, for rank and badges. `bookDone` is only the open one. */
const total=()=>allStars(state).length;
const bookDone=()=>Object.keys(state.stars).length;
/* A level opens when the one before it is done. In question books the first set of every stage is open too, so nobody has to finish hundreds of levels to reach Grammar. */
const levelOpen=id=>{const b=book();return id>=1&&id<=b.total&&(id===1||!!state.stars[id]||!!state.stars[id-1]||(b.type!=='puzzles'&&(id-1)%b.size%100<levelsPerPage))};
const sectionOpen=w=>levelOpen(w*perSection()+1);
/* The first level not finished yet. */
const unlocked=()=>{const last=book().total;let id=1;while(id<last&&state.stars[id])id++;return id};
const nextInSection=(w,from=w*perSection())=>{for(let id=from+1;id<=(w+1)*perSection();id++)if(!state.stars[id]&&levelOpen(id))return id;return 0};
/* After a level: the next one in the same section, or the first gap. */
const nextAfter=id=>nextInSection(sectionOf(id),id)||unlocked();
/* Where Home, Aptitude and Continue pick up: the last level opened, or the next one if that is done. */
const nextUp=()=>{const id=levelOpen(state.last)?state.last:unlocked();return state.stars[id]?nextAfter(id):id};
const starCount=()=>allStars(state).reduce((a,b)=>a+b,0);
const completeIn=w=>Object.keys(state.stars).filter(i=>sectionOf(Number(i))===w).length;
const puzzlesDoneIn=w=>Object.keys(puzzleStars(state)).filter(i=>Math.floor((i-1)/100)===w).length;
/* The name of the open book, and of the learner's question book. */
const questionBookName=key=>key.startsWith('class-')?'Class '+key.slice(6):isAdultExamMode(state)?'Exam questions':'Questions';
function save(mutationKind='state_save'){
 syncBook(state);
 try{
  recordOfflineMutation(state,mutationKind);
  if(typeof navigator==='undefined'||navigator.onLine!==false)acknowledgeOfflineQueue(state);
  syncActiveIntoRegistry(state,dateKey(),defaultReduced);
  localStorage.setItem('mindfinity.v1',JSON.stringify(state));
  storageOK=true;
 }catch{
  storageOK=false;
  track('app_error',{error_type:'storage_error',source:'save',fatal:false});
  toast('Device storage is full. New progress may not be saved.');
 }
 style();
 scheduleWidget();
 scheduleCloud();
}
let widgetTimer=0,widgetInfo=null,cloudTimer=0,cloudBusy=false,cloudFound=null;
function scheduleWidget(){if(!widgetPlugin())return;clearTimeout(widgetTimer);widgetTimer=setTimeout(updateWidget,1200)}
function updateWidget(){if(!widgetPlugin()||needsOnboarding())return;clearTimeout(widgetTimer);syncWidget(widgetData(state,dailyQuestions(),dateKey()))}
function readWidgetInfo(){
 widgetPlugin()?.status?.().then(r=>{
  const changed=widgetInfo?.canPin!==r.canPin||widgetInfo?.added!==r.added;
  widgetInfo=r;
  if(changed&&page==='settings'&&settingsSub==='notifications'&&!dialog.open)settings();
 }).catch(()=>{});
}
/* These need the learner to decide something, so saving again on its own would not help. */
const cloudNeedsLearner=['conflict','smaller','permission','not_set_up','refused'];
function scheduleCloud(){if(!cloudAvailable(state)||!linkFor(state))return;clearTimeout(cloudTimer);cloudTimer=setTimeout(flushCloud,45000)}
function flushCloud(){
 clearTimeout(cloudTimer);
 const link=cloudAvailable(state)?linkFor(state):null;
 if(!link||cloudNeedsLearner.includes(link.problem)||globalThis.navigator?.onLine===false)return;
 saveCloud(state,createBackup(state)).then(r=>{if(!r.unchanged)showCloudState()});
}
function showCloudState(){if(page==='settings'&&settingsSub==='backup'&&!dialog.open)settings()}
/* One Google request at a time, with the page showing that it is working. */
async function cloudTask(run){
 if(cloudBusy)return;
 cloudBusy=true;showCloudState();
 try{await run()}finally{cloudBusy=false;showCloudState()}
}
function askAboutCloudCopy(data,version,email){
 const copy=readBackup(data);
 if(!copy){toast('The backup on Google could not be read.');return false}
 cloudFound={copy,version,email};
 cloudBusy=false;showCloudState();
 const b=copy.profile,levels=allStars(b).length,mine=total();
 modal('Which progress do you want to keep?','<p>Google has a backup for <strong>'+esc(b.player.name||'Learner')+'</strong> with '+levels+(levels===1?' level':' levels')+(copy.savedAt?', saved on '+esc(shortDate(copy.savedAt.slice(0,10))):'')+'.</p><p>This phone has <strong>'+esc(state.player?.name||'this profile')+'</strong> with '+mine+(mine===1?' level':' levels')+'. The one you do not choose is replaced.</p>',btn('cloudUseCopy','Use the Google backup','download','primary')+btn('cloudKeepPhone','Keep this phone’s progress','','secondary')+btn('resume','Cancel','','subtle'));
 return true;
}
function markFirstLearningAction(actionType,modeNameStr=''){
 if(!state.analyticsMeta)state.analyticsMeta={firstOpenAt:Date.now(),firstLearningAt:0,onboardStartedAt:0,sessionCount:1,debug:false};
 if(state.analyticsMeta.firstLearningAt)return;
 state.analyticsMeta.firstLearningAt=Date.now();
 track('first_learning_action',{action_type:actionType,mode:String(modeNameStr||actionType).slice(0,32),time_since_open_ms:Math.max(0,Date.now()-(state.analyticsMeta.firstOpenAt||Date.now()))});
}
function toast(t){const el=$('#toast');if(!el)return;el.textContent=t;el.style.display='block';
 // A popover sits above an open dialog; without it the message is hidden behind.
 if(el.showPopover){el.popover='manual';try{el.hidePopover();el.showPopover()}catch{}}
 if(el.classList){el.classList.remove('show');void el.offsetWidth;el.classList.add('show')}clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>{el.style.display='none';el.classList?.remove('show')},3000)}
const statusColors={classic:'#f4f6fb',midnight:'#0f1020'};
/* Each subject owns a colour, set in look.css by an s-<subject> class. */
const SUBJECTS=['quant','logic','verbal','visual','subjects','puzzles'];
const sectionSubject=w=>{const id=worldPrepSummary(w,state)?.bankId;return (id&&chapterById(id)?.pillar)||'puzzles'};
/* The subject of the page, and its layout: a question, a puzzle board or a mock paper. Everything else is a plain page. */
function pageLook(){
 if(page==='chapter')return [chapterById(activeChapterId)?.pillar||'quant',''];
 if(page==='drill'&&drillSession){
  const ds=drillSession,id=ds.chapterId||ds.questions?.[ds.index]?.chapterId;
  if(isPaper(ds))return ['','paperMode'];
  return [(id&&chapterById(id)?.pillar)||'quant',ds.finished?'':'askMode'];
 }
 if(page==='game'&&game){const sub=sectionSubject(game.world);return game.puzzle?.rule==='examQuestion'?[sub==='puzzles'?'quant':sub,'askMode']:['puzzles','boardMode']}
 return ['',''];
}
let lastPaint='';
function paintPage(){
 const [sub,kind]=pageLook(),eff=effectiveTheme(),sig=[sub,kind,eff].join();
 if(sig===lastPaint)return;
 lastPaint=sig;
 for(const id of SUBJECTS)document.body.classList.toggle('s-'+id,id===sub);
 for(const k of ['askMode','boardMode','paperMode'])document.body.classList.toggle(k,k===kind);
 const bar=kind==='paperMode'?'#16172b':statusColors[eff]||statusColors.classic;
 $('meta[name="theme-color"]')?.setAttribute?.('content',bar);
 const st=capPlugins()?.StatusBar;
 if(st){
  const [r,g,b]=[1,3,5].map(i=>parseInt(bar.slice(i,i+2),16));
  st.setStyle({style:r*.3+g*.59+b*.11<130?'DARK':'LIGHT'}).catch(()=>{});st.setBackgroundColor({color:bar}).catch(()=>{});
 }
}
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
    toast('Saved. Reminders only arrive in the Android app.');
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
 const inOnbFlag=page==='home'&&needsOnboarding();
 const scaleVal=String(s.fontScale||(s.largeText?1.15:1));
 const sig=[!!s.reduced,!!s.high,!!s.symbols,!!s.largeText,!!s.largeTargets,s.colorVision||'',inGameFlag,inOnbFlag,scaleVal,eff].join('|');
 paintPage();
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
const experiences=['Beginner','Intermediate','Pro'],expText=["new to puzzles","played before","like hard ones"];
const experienceOptions=(current,includeBlank=false)=>(includeBlank?'<option value="" '+(!current?'selected':'')+'>Select skill level…</option>':'')+experiences.map((x,i)=>'<option value="'+x+'" '+(current===x?'selected':'')+'>'+x+' — '+expText[i]+'</option>').join('');
function setExperience(value){state.experience=value;state.settings.tutorial=value!=='Pro'&&value!=='Skip';save()}
const playStreak=()=>{if(reconcileStreakShields(state,dateKey())>0)save();return streakInfo(state.playedDays,dateKey(),state.shieldedDays);};
const badges=[
 ['Three in a Row','Finish a puzzle on three consecutive days.',3,()=>playStreak().best,'calendar'],
 ['Weekly Regular','Finish a puzzle on seven consecutive days.',7,()=>playStreak().best,'calendar'],
 ['Monthly Master','Reach a 30-day play streak.',30,()=>playStreak().best,'crown'],
 ['Daily Devotee','Complete 7 daily challenges.',7,()=>Object.keys(state.days||{}).length,'calendar'],
 ['Daily Centurion','Complete 100 daily challenges.',100,()=>Object.keys(state.days||{}).length,'award'],
 ['Year-Round Solver','Complete 365 daily challenges.',365,()=>Object.keys(state.days||{}).length,'crown'],
 ['Aptitude Ace','Clear 10 aptitude levels.',10,()=>aptitudeSummary(state).levelsCleared,'book'],
 ['First Step','Finish your first level.',1,total,'flag'],['Practice Regular','Solve 10 practice puzzles.',10,()=>state.practice,'bulb'],['Perfect Start','Earn 10 three-star ratings.',10,()=>allStars(state).filter(x=>x===3).length,'stars'],['Numbers Clear','Complete all 100 Numbers levels.',100,()=>puzzlesDoneIn(0),'castle'],['Recall Clear','Complete all 100 Recall levels.',100,()=>puzzlesDoneIn(4),'tree'],['Lexicon Clear','Complete all 100 Lexicon levels.',100,()=>puzzlesDoneIn(10),'book'],['Focus Clear','Complete all 100 Focus levels.',100,()=>puzzlesDoneIn(11),'clock'],['No Help Needed','Solve 10 levels without hints.',10,()=>Object.keys(state.clean).length,'bulb'],['Halfway There','Complete 600 levels.',600,total,'award'],['All Worlds Clear','Finish all 1,200 brain puzzles.',1200,()=>Object.keys(puzzleStars(state)).length,'map'],['Mastermind','Earn 3,600 stars.',3600,starCount,'crown']];
function syncBadges(){
 const earned=[];
 for(const [name,,goal,value] of badges){
  if(value()>=goal&&!state.badges[name]){state.badges[name]=true;earned.push(name)}
 }
 return earned;
}
// One name per place: the tab, its page, Home and Progress all read from here.
const levelsName=()=>isAdultExamMode(state)?'Aptitude':ownBook(state)?'Levels':'Puzzles';
const brandInner='<img src="./icon.svg" alt="" decoding="sync"><span class="brandWordmark"><span class="brandDaily">Daily</span><span class="brandReasoning">Reasoning</span></span>';
// Pages that print their own title only need a way back, so the header names the place it returns to.
const backLink=(act,to)=>'<button class="backLink" data-act="'+act+'" aria-label="Back to '+to+'">'+icon('back')+'<span>'+to+'</span></button>';
const backTitle=(act,title)=>btn(act,'','back','iconBtn')+'<span class="topTitle" title="'+esc(title)+'">'+esc(title)+'</span>';
// Quizzes that belong to Practice. The rest are part of a lesson.
const PRACTICE_KINDS=['mixed','custom','weak_drill','review_queue','bookmark_drill','placement_pack'];
// The main page the learner came from, so Back from a shared page returns there.
let hub='home';
const hubName=()=>({home:'Home',learn:'Lessons',practiceHub:'Practice',worlds:levelsName(),achievements:'Progress'})[hub];
function nav(){
 const tab=page==='drill'?(PRACTICE_KINDS.includes(drillSession?.kind)?'practiceHub':'learn'):['learn','chapter','search'].includes(page)?'learn':['practiceHub','placement','setup'].includes(page)?'practiceHub':['worlds','achievements','settings'].includes(page)?page:'home';
 $('nav').innerHTML=[['home','Home','home'],['learn','Lessons','book'],['practiceHub','Practice','pen'],['worlds',levelsName(),'puzzle'],['achievements','Progress','chart']].map(([a,t,i])=>btn(a,t,i,tab===a?'active':'')).join('');
 $('nav').querySelector?.('.active')?.setAttribute('aria-current','page');
 let left,tools='';
 if(page==='game'&&game){
  left=backTitle('back',game.id?'Level '+levelNo(game.id):game.mechanic==='expert'?'Expert cross sums':game.mode==='workout'?'Workout '+(game.workoutStep+1)+'/3':game.mode==='endless'?'Endless · Round '+(game.round||1):game.mode==='daily'?'Daily · '+shortDate(game.date||dateKey()):modeName(game.mode));
  tools=(game.timed&&state.settings.showTimer?'<span id="timer" class="pill">'+timeText()+'</span>':'')+(state.settings.tts?tool('speak','Read puzzle aloud','sound'):'')+tool('rules','Puzzle rules','book')+tool('pause','Pause game','pause');
 }else if(page==='drill'&&drillSession){
  left=backTitle(drillBackAction(),drillSession.kind==='mixed'?quizName(state.player):drillSession.kind==='weak_drill'?'Weak-topic drill':drillSession.kind==='review_queue'?'Mistake review':drillSession.kind==='bookmark_drill'?'Saved questions':drillSession.kind==='single'?'Search':drillSession.kind==='daily_question'?'Question of the day':['placement_pack','topic_level','practice_set','custom'].includes(drillSession.kind)?drillSession.title:chapterById(drillSession.chapterId).title+(drillSession.kind==='assessment'?' · Quiz':' · L'+drillSession.tier));
 }else if(['chapter','search'].includes(page))left=backLink('learn','Lessons');
 else if(page==='placement')left=backLink('practiceHub','Practice');
 else if(page==='setup')left=backLink(hub,hubName());
 else if(page==='settings'&&settingsSub)left=backLink('settingsBack','Settings');
 else if(page==='home'&&needsOnboarding())left=''; // The setup form carries the logo itself.
 else{
  left='<button class="brand" data-act="home" aria-label="DailyReasoning home">'+brandInner+'</button>'+(page==='home'?'<span class="hiName">Hi, '+esc((state.player?.name||'').trim()||'Explorer')+'</span>':'');
  const pName=(state.player?.name||'').trim()||'Profile';
  tools=(page==='home'?streakPill():stats())+'<button class="iconBtn accountCircleBtn" data-act="openAccountMenu" aria-label="Your profile and settings" title="'+esc(pName)+' · Profile and settings">'+avatarFace(state.player,'accountAvatar')+'</button>';
 }
 const bw=$('.brandWrap');
 if(bw)bw.innerHTML=left;
 $('.tools').innerHTML=tools;
 paintPage();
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
  levelPage:page==='worlds'?levelPage:0,
  fromPlacement:drillSession?.kind==='placement_pack',
  setupMode:page==='setup'?mode:undefined,
  setupStep:page==='home'&&needsOnboarding()?onboardStep:undefined
 };
}
/* Moving between sections or sets stays on one page: update its history entry so Back returns to the same place. */
function refreshHistorySnapshot(){
 if(applyingHistory||page!=='worlds'||typeof history==='undefined'||typeof history.replaceState!=='function')return;
 const snap=currentHistorySnapshot();
 lastHistoryKey=JSON.stringify(snap);
 try{history.replaceState(snap,'')}catch{}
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
function screen(name){const changed=page!==name;if(['home','learn','practiceHub','worlds','achievements'].includes(name))hub=name;if(changed){clearTimeout(toastTimeout);const el=$('#toast');if(el){el.style.display='none';el.classList?.remove('show')}pendingViewAnim='viewEnter'}else pendingViewAnim='';if(name!=='drill'){stopDrillTimer();drillRenderState={session:null,index:-1,revealed:false,finished:false};}if(name!=='learn')lastLearnView={tab:null,pillar:null};page=name;flashes++;if(name!=='game'&&main.dataset)main.dataset.gameSig='';if(name!=='settings'){settingsSub=null;settingsAnimDir=''}style();nav();window.scrollTo(0,0);if(dialog.open)dialog.close();queueMicrotask(syncHistoryView);}
function streakPill(){const n=playStreak().current;return '<button class="streakPill" data-act="achievements" aria-label="'+n+'-day streak. See your progress">'+icon('flame')+n+(n===1?' day':' days')+'</button>'}
function stats(){const n=starCount();return '<button class="stats" data-act="achievements" title="Total stars" aria-label="'+n+(n===1?' star':' stars')+'. See your progress">'+icon('star')+n.toLocaleString('en')+'</button>'}
function todayWorkout(){const k=dateKey();return state.workout?.[k]||{done:0,bonus:false}}
function savedProfiles(){
 const {activeId,order=[],list={}}=state.profiles||{};
 return order.filter(id=>id!==activeId&&list[id]?.player?.name).map(id=>({id,name:list[id].player.name,levels:Object.keys(list[id].stars||{}).length}));
}
function savedProfilesHtml(title){
 const saved=savedProfiles();
 return saved.length?'<section class="savedProfiles" aria-label="Saved profiles"><strong>'+title+'</strong>'+saved.map(p=>'<button class="savedProfileRow" data-act="switchProfile:'+esc(p.id)+'"><span class="avatarBadge initialBadge" aria-hidden="true">'+esc(p.name.trim().charAt(0).toUpperCase())+'</span><span class="grow"><b>'+esc(p.name)+'</b><small>'+p.levels+(p.levels===1?' level':' levels')+' completed</small></span>'+icon('right')+'</button>').join('')+'</section>':'';
}
function resetSessionView(){
 onboardStep=0;prevOnboardStep=0;tourActive=false;onboardErrors={};homeTopicId='';learnTab='chapters';learnPillar='all';
 game=null;returnGame=null;drillSession=null;activeChapterId=null;settingsSub=null;
}
function needsOnboarding(){
 const pl=state.player;
 return !state.experience||(!pl?.onboardingDone&&!pl?.name&&!pl?.dob&&!total());
}
function captureOnboardingInputs(){
 state.player??={...defaults.player};
 const nameEl=$('#playerName');
 if(nameEl&&typeof nameEl.value==='string')state.player.name=nameEl.value.trim().slice(0,24);
 captureStudyFields();
 const profEl=$('#playerProfession');if(profEl&&profEl.value!=null)state.player.profession=profEl.value;
 const favEl=$('#favCategory');if(favEl&&favEl.value!=null)state.player.focusWorld=Number(favEl.value)||0;
}
function markFieldError(sel,msg){
 const el=$(sel);
 if(el){el.classList?.add('inputError');el.setAttribute?.('aria-invalid','true');el.focus?.();}
 toast(msg);
 return false;
}
function captureStudyFields(){
 const pl=state.player, input=$('#learnerAge');
 // Setup asks for age and for class or goal on separate steps, so either may be absent.
 // In Settings a learner already has an age, so a blank or impossible one never replaces it.
 if(typeof input?.value==='string'&&(page!=='settings'||learnerAge({age:input.value})!=null)){
  const oldAge=learnerAge(pl);
  if(String(oldAge??'')!==input.value || !pl.dob) pl.age=input.value;
  if(oldAge!==learnerAge(pl)) pl.dob='';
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
/* The first problem with the study answers as [field, message], or null. Setup shows it in the form, Settings as a toast. */
function ageProblem(){
 return learnerAge(state.player)?null:['#learnerAge',AGE_RANGE_TEXT];
}
function studyProblem(){
 const ageIssue=ageProblem();
 if(ageIssue) return ageIssue;
 const pl=state.player,age=learnerAge(pl);
 if(!learningPath(pl)){
  if(age<18){
   const range=allowedClassRange(age);
   return ['#schoolClass','Choose your class ('+(range.min===range.max?'Class '+range.min:'Classes '+range.min+'–'+range.max)+') for age '+age+'.'];
  }
  if(!isValidGoalForAge(age,pl.prepGoal)) return ['#prepGoal','Choose what you are preparing for.'];
  return ['#prepTrack','Choose your exam or practice set.'];
 }
 return null;
}
function validateStudyFields(){
 const issue=studyProblem();
 return issue?markFieldError(...issue):true;
}
const AGE_RANGE_TEXT='Enter a whole-number age from '+MIN_LEARNER_AGE+' to '+MAX_LEARNER_AGE+'.';
/* The message sits under the age box in Settings. Setup shows its own messages. */
function showAgeError(message=''){
 const input=$('#learnerAge');
 if(!input)return;
 $('#learnerAgeError')?.remove?.();
 input.classList?.toggle?.('inputError',!!message);
 input.setAttribute?.('aria-describedby',message?'learnerAgeError learningHint':'learningHint');
 if(message){
  input.setAttribute?.('aria-invalid','true');
  input.insertAdjacentHTML?.('afterend','<small class="fieldError" id="learnerAgeError" role="alert">'+esc(message)+'</small>');
 }else input.removeAttribute?.('aria-invalid');
}
document.addEventListener('input',ev=>{
 const key=ev.target.name||ev.target.id;
 if(!['learnerAge','prepGoal','prepTrack','schoolClass'].includes(key)) return;
 const previous=learnerAge(state.player),prevGoal=state.player.prepGoal;
 if(key==='learnerAge'){
  // "2" is only the start of "23", so a class or exam is never cleared while someone is typing.
  if(page==='settings'){showAgeError();return}
  captureStudyFields();
  const age=learnerAge(state.player),box=$('#studyChoices');
  if(box&&previous!==age){
   const preview={...state.player};
   sanitizeStudySelection(preview,{autoFillClass:age!=null&&age<18});
   box.innerHTML=studyChoices(preview);
  }
  save();
  return;
 }
 captureStudyFields();
 if(key==='prepGoal' && prevGoal!==state.player.prepGoal) state.player.prepTrack=defaultTrack(state.player.prepGoal);
 sanitizeStudySelection(state.player);
 syncFirstTopicToPath(state.player);
 if(prevGoal!==state.player.prepGoal){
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
 const fail=(errors,sel)=>{onboardErrors=errors;onboardStep=step;home();$(sel)?.focus?.();return false};
 if(step===0){
  const nameCheck=validatePlayerName(pl.name),ageIssue=ageProblem();
  if(!nameCheck.ok||ageIssue)return fail({name:nameCheck.ok?'':nameCheck.error,age:ageIssue?.[1]||''},nameCheck.ok?'#learnerAge':'#playerName');
  pl.name=nameCheck.clean;
  sanitizeStudySelection(pl,{autoFillClass:true});
  return true;
 }
 const issue=studyProblem();
 return issue?fail({study:issue[1]},issue[0]):true;
}
/* A new step starts at its heading, for screen readers and keyboards as well as for the eye. */
function showOnboardStep(step){
 onboardErrors={};
 onboardStep=Math.max(0,Math.min(2,step));
 home();
 $('#onboardWizard h1')?.focus?.({preventScroll:true});
}
/* Back in the form, the phone's Back button and the browser's Back all undo one step. */
function previousOnboardStep(){
 captureOnboardingInputs();
 const entry=typeof history!=='undefined'?history.state:null;
 if(entry?.setupStep>0&&entry.setupStep===onboardStep)history.back();
 else showOnboardStep(onboardStep-1);
}
function applyLearnerAgeGroup(){
 const group=ageGroups.find(g=>g.id===ageGroupFromAge(learnerAge(state.player)));
 if(group && group.id!==state.player.ageGroup){state.player.ageGroup=group.id;applyProfile(group.profile);}
}
document.addEventListener('change',ev=>{
 if(ev.target.id==='learnerAge'){
  if(page==='settings'&&learnerAge({age:ev.target.value})==null){
   const kept=learnerAge(state.player);
   showAgeError(AGE_RANGE_TEXT+(kept!=null?' Your age is still saved as '+kept+'.':''));
   return;
  }
  const hadPlan=!!learningPath(state.player);
  captureStudyFields();
  const age=learnerAge(state.player);
  sanitizeStudySelection(state.player,{autoFillClass:age!=null&&age<18});
  syncFirstTopicToPath(state.player);
  applyLearnerAgeGroup();
  save();
  if(page==='settings'&&settingsSub==='profile'){
   settings('profile');
   if(hadPlan&&!learningPath(state.player))toast(age<18?'Age saved. Now choose your class.':'Age saved. Now choose what you are preparing for.');
  }
 }
});
/* What a new learner gets, and the first thing to open. Exam learners begin with their own exam questions, school learners with a class lesson. */
function onboardingPlan(pl){
 const path=learningPath(pl);
 if(!path) return null;
 const age=learnerAge(pl),school=age<18,placement=pl.prepGoal==='placement';
 const chapters=studyOrder(curriculum(pl)),topic=chapters[0];
 const lessons=['book',chapters.length+' lessons','First: '+topic.title];
 const quiz=['bulb',quizName(pl),'10 new questions whenever you want a quick check'];
 const as={...state,player:pl,levelBook:''},own=ownBook(as),count=own?bookOf(own).total.toLocaleString('en'):'';
 const levels=bookFor(as).type!=='puzzles'?['puzzle',count+(school?' levels for Class '+pl.schoolClass:' exam-style questions'),'First: '+worldPrepSummary(0,as).subjectTitle]:['puzzle','1,200 brain puzzles',count?'And '+count+' reasoning questions':'Logic, number and memory levels'];
 const items=school?[lessons,quiz,levels]:placement?[levels,lessons,['award','Company mocks',[...new Set(placementPacksFor(pl.prepTrack).map(p=>p.company))].slice(0,3).join(', ')]]:[levels,lessons,quiz];
 return {path,school,topic,items,startLabel:school?'Start first lesson':bookFor(as).type!=='puzzles'?'Start first question':'Start first puzzle'};
}
const isSchoolLearner=pl=>!!pl.schoolClass&&learnerAge(pl)<18;
const quizName=pl=>isSchoolLearner(pl)?'Class quiz':pl.prepGoal==='placement'||pl.prepGoal==='competitive'?'Exam quiz':'Mixed quiz';
let firstRun=false; // Leaving the very first question goes to Home, not to the list of sections.
const motionReduced=()=>!!state.settings.reduced||!!matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
function completeOnboarding(openFirst){
 captureOnboardingInputs();
 if(!validateOnboardingStep(0)||!validateOnboardingStep(1))return;
 const pl=state.player,age=learnerAge(pl);
 delete pl.dobRaw;
 sanitizeStudySelection(pl);
 applyLearnerAgeGroup();
 const plan=onboardingPlan(pl);
 pl.firstTopic=plan.topic.id;
 setExperience(state.experience||(age<13||age>=50?'Beginner':'Intermediate'));
 pl.onboardingDone=true;pl.tourDone=false;tourActive=false;tourStep=0;
 const onboardDur=state.analyticsMeta?.onboardStartedAt?Math.max(0,Date.now()-state.analyticsMeta.onboardStartedAt):0;
 track('onboarding_completed',{age_group:pl.ageGroup||'adult',learning_goal:pl.learningGoal||'balanced',daily_goal:pl.dailyGoal||3,duration_ms:onboardDur});
 save('onboarding_completed');syncNotifications();
 tone(523,.1);setTimeout(()=>tone(659,.12),90);setTimeout(()=>tone(784,.22),180);vibrate([12,24,18]);
 const settleLogo=carryLogo($('.wizardBrand img'),{reduced:motionReduced()});
 home();
 settleLogo(!openFirst);
 if(!openFirst)return;
 firstRun=true;
 if(plan.school){starterWalkthrough=true;openChapter(plan.topic.id);}
 else action('level:'+unlocked());
}
 function home(){syncBook(state);firstRun=false;screen('home');game=null;returnGame=null;const id=nextUp(),per=perSection(),sections=book().count,w=sectionOf(id),newbie=needsOnboarding();
  const pl=state.player||defaults.player,todayCount=state.dailySolved?.[dateKey()]||0,goalTarget=pl.dailyGoal||3;
  if(newbie){
   const plan=onboardingPlan(pl),step=Math.max(0,Math.min(plan?2:learnerAge(pl)?1:0,onboardStep)),newStep=prevOnboardStep!==step;
   onboardStep=step;
   if(step===0&&!state.analyticsMeta?.onboardStartedAt){state.analyticsMeta??={};state.analyticsMeta.onboardStartedAt=Date.now();}
   track('onboarding_started',{step:step+1});
   let stepBody='';
   if(step===0){
    const errorText=(id,msg)=>msg?'<small class="fieldError" id="'+id+'" role="alert">'+esc(msg)+'</small>':'';
    const invalid=(msg,errId,hintId)=>(msg?' aria-invalid="true"':'')+' aria-describedby="'+(msg?errId+' ':'')+hintId+'"';
    const nameField='<label class="onboardField"><span class="fieldLabel">Your name</span><input id="playerName" class="appInput'+(onboardErrors.name?' inputError':'')+'" type="text" maxlength="24" autocomplete="given-name" autocapitalize="words" enterkeyhint="next" value="'+esc(pl.name)+'" aria-label="Your name"'+invalid(onboardErrors.name,'playerNameError','playerNameHint')+'>'+errorText('playerNameError',onboardErrors.name)+'<small class="fieldHint" id="playerNameHint">Your name stays on this device.</small></label>';
    const ageField='<label class="onboardField"><span class="fieldLabel">Your age</span><input id="learnerAge" class="appInput'+(onboardErrors.age?' inputError':'')+'" type="number" inputmode="numeric" enterkeyhint="done" min="'+MIN_LEARNER_AGE+'" max="'+MAX_LEARNER_AGE+'" step="1" required value="'+esc(learnerAge(pl)??pl.age??'')+'" aria-label="Your age"'+invalid(onboardErrors.age,'learnerAgeError','learningHint')+'>'+errorText('learnerAgeError',onboardErrors.age)+'<small class="fieldHint" id="learningHint">Used to show the right class or exams.</small></label>';
    stepBody='<h1 tabindex="-1">Let’s set up your practice</h1><p>Two quick questions, then your plan.</p>'+savedProfilesHtml('Continue as')+nameField+ageField;
   }else if(step===1){
    stepBody='<h1 tabindex="-1">'+(learnerAge(pl)<18?'Which class are you in?':'What are you preparing for?')+'</h1><div id="studyChoices">'+studyChoices(pl)+'</div>';
   }else{
    const items='<ul class="planList">'+plan.items.map(([ic,title,note])=>'<li>'+icon(ic)+'<span><strong>'+esc(title)+'</strong><small>'+esc(note)+'</small></span></li>').join('')+'</ul>';
    const goalRow='<div class="onboardField"><span class="fieldLabel">Daily goal</span><div class="goalRow" role="group" aria-label="Daily goal">'+[[1,'1 a day'],[3,'3 a day'],[5,'5 a day']].map(([g,lbl])=>'<button class="segBtn '+(goalTarget===g?'on':'')+'" aria-pressed="'+(goalTarget===g)+'" data-act="goal:'+g+'">'+lbl+'</button>').join('')+'</div></div>';
    stepBody='<h1 tabindex="-1">'+esc(pl.name)+', your plan is ready</h1><p>'+esc(plan.path.label)+'. You can change this later in Settings.</p>'+items+goalRow;
   }
   const footerBtns=step===2?btn('onbFinish',plan.startLabel,'play','primary')+btn('onbPrev','Back','','secondary')+btn('onbGoHome','Go to Home','','secondary')
    :(step?btn('onbPrev','Back','','secondary'):'')+btn('onbNext','Next','right','primary');
   const pct=Math.round(((step+1)/3)*100),prevPct=Math.round(((prevOnboardStep+1)/3)*100);
   prevOnboardStep=step;
   const brand='<div class="wizardBrand"><img src="./icon.svg" alt="" decoding="sync"><span class="wizardBrandName"><span class="brandWordmark"><span class="brandDaily">Daily</span><span class="brandReasoning">Reasoning</span></span><small>by '+esc(appConfig.developerName)+'</small></span></div>';
   const studyErr=onboardErrors.study?'<small class="fieldError" role="alert">'+esc(onboardErrors.study)+'</small>':'';
   main.innerHTML='<section id="onboardWizard" class="wizardCard s-'+['quant','logic','puzzles'][step]+(newStep?'':' sameStep')+'"><div class="wizardTop">'+brand+scene(['blocks','table','trophy'][step])+'</div><div class="wizardSheet"><div class="wizardHead"><small class="meta">Step '+(step+1)+' of 3</small><div class="wizardProgress"><i style="'+progStyle(pct,prevPct)+'"></i></div></div><div class="wizardStepPane" key="'+step+'">'+stepBody+'</div><div class="wizardActions '+['single','','planActions'][step]+'">'+studyErr+footerBtns+'</div></div></section>';
   return;
  }
  const homeViewAnim=consumeViewAnim();
  const homeAnimCls=(!pl.tourDone||tourActive)?(homeViewAnim?' viewFade':''):(homeViewAnim?' '+homeViewAnim:'');
  const activePath=learningPath(pl),activeFocus=pl.learningGoal||'balanced',activeExp=state.experience||'Beginner';
  const tourCard=tourActive?tourMarkup():'';
  const tourInvite=(!pl.tourDone&&!tourActive)
   ?'<section id="tourInvite" class="tourInviteBanner" aria-label="Home tour"><div class="tourInviteCopy"><strong>New here?</strong><span>See where your next level, the daily puzzle and your progress live.</span></div><div class="row">'+btn('startTour','Start 4-step tour','play','secondary compactBtn')+btn('tourFinish','Dismiss','','subtle compactBtn')+'</div></section>'
   :'';
  const school=isSchoolLearner(pl);
  const hv=tourActive?'all':state.homeView||'all'; // The tour points at tiles that only the full view has.
  const homeTop=(title,extra='')=>'<div class="homeTop"><h1>'+title+'</h1>'+extra+'</div>';
  const viewSelect='<label class="homeShow"><span>Show on Home</span><select id="homeViewSelect" class="homeViewSelect">'
   +[['all','Everything'],['topics','Lessons'],['puzzles',levelsName()],['placement','Mock tests']].map(([id,lbl])=>'<option value="'+id+'"'+(hv===id?' selected':'')+'>'+lbl+'</option>').join('')
   +'</select></label>';
  const wDone=completeIn(w),wStarsHome=Object.entries(state.stars).filter(([i])=>sectionOf(Number(i))===w).reduce((s,[,v])=>s+v,0);
  const dailyDone=!!state.days?.[dateKey()];
  const homeChapters=studyOrder(curriculum(state.player)),homeApt=ensureAptitudeState(state);
  const nextStudyCh=homeChapters.find(ch=>ch.id===pl.firstTopic&&!homeApt.completed[ch.id])||homeChapters.find(ch=>!homeApt.completed[ch.id])||homeChapters.find(ch=>chapterNextStep(ch).step!=='done')||homeChapters[0];
  const selectedHomeCh=(homeTopicId&&homeChapters.find(ch=>ch.id===homeTopicId))||nextStudyCh;
  const homeRevCount=listReviewQueue(state).length;
  const currentWorldTitle=worldPrepSummary(w,state)?.subjectTitle||worlds[w],onQuestions=book().type!=='puzzles';
  const playLabel=(state.stars[id]?'Replay':bookDone()?'Continue':'Start')+' Level '+levelNo(id);
  // Daily and Endless show where you are, not only what they are.
  const plan=dailyPlan(),dailyRec=state.days?.[dateKey()],dStreak=streak(),run=state.endless?.run,bestRound=Math.max(state.endless.best.relaxed.round,state.endless.best.timed.round);
  const playCard=(act,ic,eyebrow,title,note,pill,done)=>'<button class="playTile p-'+act+(done?' done':'')+'" data-act="'+act+'"><span class="playTileIco">'+icon(ic)+'</span><span class="homeTileCopy"><small>'+eyebrow+'</small><strong>'+title+'</strong><small>'+note+'</small></span><span class="playPill">'+pill+'</span></button>';
  const levelsSub=sectionSubject(w);
  const playDuo='<section class="playDuo" aria-label="Levels, Daily and Endless">'
   +playCard('continue','flag',levelsName()+' · '+(w+1)+' of '+sections,esc(currentWorldTitle),wDone+' / '+per+' levels',playLabel)
   +playCard('daily',plan.icon,'Daily · '+plan.dayNum+'/'+plan.totalDays,esc(plan.title),dailyDone?'Next in '+untilMidnight():dStreak?daysText(dStreak)+' in a row':'New today',dailyDone?'★'.repeat(dailyRec.stars)+' Solved':LEVEL_NAMES[plan.level],dailyDone)
   +playCard('endless','infinity','Endless',run?'Round '+run.round:'Start a run',run?run.score.toLocaleString('en')+' points so far':bestRound?'Best: round '+bestRound:'Harder as you improve',run?LEVEL_NAMES[runLevel(run)]:'No end')+'</section>';
  const playFolder='<section class="playFolder"><h2 class="homeH2">'+(onQuestions?'Levels and puzzles':'Puzzles')+'</h2>'+playDuo+'</section>';
  const puzzleCard=heroFolder({sub:levelsSub,scn:onQuestions?sceneFor(levelsSub,currentWorldTitle):'mountain',kicker:levelsName()+' · Section '+(w+1)+' of '+sections,title:currentWorldTitle,note:wDone+' / '+per+' levels · ★ '+wStarsHome+' / '+3*per,pct:100*wDone/per,actions:btn('continue',playLabel,'play','primary'),cls:'homeFeature'});
  const lessonStep=selectedHomeCh?chapterNextStep(selectedHomeCh):null,lessonProg=selectedHomeCh?chapterProgress(selectedHomeCh):null;
  const appFooter='<footer class="homeFooter"><div class="footAbout"><strong>'+esc(appConfig.appName)+'</strong><span>'+esc(appConfig.tagline)+'</span></div><div class="footLinks" role="group" aria-label="About this app">'+'<button data-act="settings">Settings</button>'+[['help','Help'],['privacy','Privacy'],['about','About']].map(([k,t])=>'<button data-act="setSub:'+k+'">'+t+'</button>').join('')+'</div>'+viewSelect+'<small>Works offline · Made by '+esc(appConfig.developerName)+'</small></footer>';
  const savedRows=hv==='placement'?savedQuizRows(['quiz']):savedQuizRows();
  const countdown=examCountdown(),saved=savedRows?'<div class="homeRows homeSaved">'+savedRows+'</div>':'';
  // Phones read top to bottom: what to do now, the other folders, then the week. Wide screens put the folders on the right.
  const show=({top,hero='',side='',more=weekCard()})=>{main.innerHTML=tourCard+'<div class="homePage"><div class="homeMain'+homeAnimCls+'">'+top+countdown+tourInvite+saved+hero+'</div>'+(side?'<div class="homeSide">'+side+'</div>':'')+'<div class="homeMore sheet">'+more+packOfferCard()+appFooter+'</div></div>';if(tourActive)positionTour(true)};
  if(hv==='topics'){
   const picker=homeChapters.length>1?'<label class="field homeTopicField">Topic<select id="homeTopicSelect" class="homeTopicSelect">'+homeChapters.map(ch=>'<option value="'+esc(ch.id)+'"'+(selectedHomeCh?.id===ch.id?' selected':'')+'>'+esc(ch.title)+'</option>').join('')+'</select></label>':'<h2 class="homeH2">'+esc(selectedHomeCh?.title||'')+'</h2>';
   const bankCount=topicLevelsForChapter(selectedHomeCh).length-3;
   show({top:homeTop('Your lessons'),hero:selectedHomeCh?'<section class="homeTopics" aria-label="Topic levels">'+picker+levelRowsHtml(selectedHomeCh)+'<div class="row">'+btn('chapter:'+selectedHomeCh.id,'Open lesson','book','secondary compactBtn')+(bankCount>0?btn('chapterPractice:'+selectedHomeCh.id,bankCount+' more levels','right','subtle compactBtn'):'')+'</div></section>':''});
   return;
  }
  if(hv==='puzzles'){
   show({top:homeTop(state.stars[id]?'Every level is done':'Level '+levelNo(id)+' is ready'),hero:puzzleCard,side:playFolder});
   return;
  }
  if(hv==='placement'){
   main.innerHTML=tourCard+'<div class="homePage"><div class="homeMain">'+homeTop('Mock tests')+countdown+saved+'</div><section class="homePlacementWrap">'+placementContentHtml()+'</section><div class="homeMore sheet">'+appFooter+'</div></div>';
   return;
  }
  // Today's plan: what to do, in order, with the first open step ready to start.
  const lessonStarted=lessonProg?.started&&lessonStep.step!=='done';
  const steps={
   lesson:selectedHomeCh&&{cls:'homeFocusSection',kind:'Lesson',head:lessonStarted?'Pick up where you left off':'Your next lesson is ready',sub:selectedHomeCh.pillar,scn:sceneFor(selectedHomeCh.pillar,selectedHomeCh.id+' '+selectedHomeCh.title),kicker:pillarMeta(selectedHomeCh.pillar).short+' lesson',title:selectedHomeCh.title,note:lessonProg.cleared+' of '+lessonProg.total+' levels passed',pct:100*lessonProg.cleared/Math.max(1,lessonProg.total),act:lessonStarted?lessonStep.act:'chapter:'+selectedHomeCh.id,label:lessonStarted?lessonStep.label:'Open lesson'},
   practice:{kind:'Practice',head:'10 new questions are ready',sub:'sun',scn:'cards',kicker:'Practice',title:'Mixed topics',note:'Set to your level, none you have seen',act:'startMixedQuiz',label:'Start'},
   level:{cls:'homeFeature',kind:levelsName(),head:(state.stars[id]?'Play Level ':'Level ')+levelNo(id)+(state.stars[id]?' again':' is ready'),sub:levelsSub,scn:onQuestions?sceneFor(levelsSub,currentWorldTitle):'mountain',kicker:levelsName()+' · Section '+(w+1)+' of '+sections,title:currentWorldTitle,note:wDone+' of '+per+' levels done',pct:100*wDone/per,act:'continue',label:playLabel},
   daily:{kind:'Daily puzzle',head:'Today’s puzzle is ready',sub:'puzzles',scn:'tiles',kicker:'Daily puzzle · '+LEVEL_NAMES[plan.level],title:plan.title,note:'A different one every day',act:'daily',label:'Play today’s puzzle'},
   review:homeRevCount&&{kind:'Review',head:homeRevCount===1?'1 question to fix':homeRevCount+' questions to fix',sub:'plain',scn:'again',kicker:'Review',title:'Questions you missed',note:'Try them again with the method',act:'startReviewDrill',label:'Review now'}
  };
  // Logic puzzles are not class work, so a school learner sees the class lesson first.
  const order=activeFocus==='brain'?['daily','level','practice','lesson','review']:activeFocus==='aptitude'||school?['lesson','practice','level','review','daily']:['level','practice','lesson','review','daily'];
  const finished=new Set([...stepsDone(),...(dailyDone?['daily']:[])]);
  const route=order.filter(k=>steps[k]||(k==='review'&&finished.has(k))).slice(0,Math.max(3,Math.min(5,goalTarget)));
  if(homeRevCount>=3&&!route.includes('review'))route.push('review');
  const nowKey=route.find(k=>!finished.has(k));
  const planItem=(k,i)=>{
   const s=steps[k]||{kind:'Review',act:'practiceHub'},done=finished.has(k),now=k===nowKey;
   return '<li class="planStep'+(done?' done':now?' now':'')+' '+(s.cls||'')+'"><button data-act="'+s.act+'"'+(now?' aria-current="step"':'')+'><span class="planMark" aria-hidden="true">'+(done?icon('check'):i+1)+'</span><span class="planCopy"><strong>'+esc(s.kind)+(done?'<span class="srOnly"> · Done</span>':'')+'</strong>'+(s.title?'<small>'+esc(s.title)+'</small>':'')+'</span>'+(now?'<span class="planGo">Start</span>':icon('right'))+'</button></li>';
  };
  const n=nowKey&&steps[nowKey];
  const hero=heroFolder(n?{...n,actions:btn(n.act,esc(n.label),'play','primary')}:{sub:'puzzles',scn:'trophy',kicker:'Plan complete',title:'Nice work today',note:'Want to keep going?',actions:btn('startMixedQuiz','10 more questions','play','primary')});
  const doneN=route.filter(k=>finished.has(k)).length;
  const planCard='<section class="homePlan" aria-label="Today’s plan"><div class="spread"><h2>Today’s plan</h2><small>'+doneN+' of '+route.length+' done</small></div><ol class="planSteps">'+route.map(planItem).join('')+'</ol></section>';
  show({top:homeTop(n?esc(n.head):'Today’s plan is done'),hero:hero+planCard,side:subjectGrid()+playFolder,more:weekCard(todayCount,goalTarget)});
 }
/* A coloured folder with a drawing, what it holds, and one button. */
function heroFolder({sub,scn,kicker,title,note='',pct=null,actions,cls='',level=2}){
 return '<section class="folder hero s-'+sub+(cls?' '+cls:'')+'">'+scene(scn)+'<div class="folderBody"><span class="folderCopy"><small>'+kicker+'</small><h'+level+'>'+esc(title)+'</h'+level+'>'+(note?'<span>'+note+'</span>':'')+'</span>'+(pct===null?'':'<div class="progress"><i style="'+progStyle(pct)+'"></i></div>')+'<div class="folderActs">'+actions+'</div></div></section>';
}
/* Where each subject stands, and a way straight into practice for it. */
const strengthWord=n=>n===null?'Not started':n<35?'Getting started':n<60?'Building':n<80?'Good':'Strong';
function subjectGrid(){
 const {chs,subjects}=practicePlan();
 return '<section class="subjGrid" aria-label="Subjects"><h2 class="homeH2">Your subjects</h2><div>'+subjects.map(p=>{
  const n=groupStrength(state,chs.filter(c=>c.pillar===p.id));
  return '<button class="subjTile s-'+p.id+'" data-act="practiceSubject:'+p.id+'">'+mark(p.id)+'<strong>'+esc(p.short)+'</strong><small>'+strengthWord(n)+'</small><span class="progress" aria-hidden="true"><i style="'+progStyle(n||0)+'"></i></span></button>';
 }).join('')+'</div></section>';
}
/* ---------- Practice: build a set of new questions ---------- */
const SET_COUNTS=[5,10,20,30],SET_LEVELS=[['mix','Mixed'],['1','Easy'],['2','Medium'],['3','Hard']];
/* The learner's saved choices, limited to what the current study plan has. */
function practicePlan(){
 const saved=state.practiceSet||{},chs=studyOrder(curriculum(state.player)),subjects=aptitudePillars.filter(p=>chs.some(c=>c.pillar===p.id));
 const subject=subjects.some(p=>p.id===saved.subject)?saved.subject:'all',pool=chs.filter(c=>subject==='all'||c.pillar===subject);
 return {chs,subjects,pool,subject,topics:(saved.topics||[]).filter(id=>pool.some(c=>c.id===id)),count:SET_COUNTS.includes(saved.count)?saved.count:10,level:SET_LEVELS.some(l=>l[0]===saved.level)?saved.level:'mix',timed:saved.timed===true};
}
function pickSet(key,value){
 const {subject,topics,count,level,timed}=practicePlan(),next={subject,topics,count,level,timed};
 if(key==='subject'){next.subject=value;next.topics=[]}
 else if(key==='topic')next.topics=value==='all'?[]:topics.includes(value)?topics.filter(t=>t!==value):[...topics,value];
 else if(key==='count')next.count=Number(value);
 else if(key==='level')next.level=value;
 else if(key==='timed')next.timed=value==='1';
 state.practiceSet=next;save('practice_set');
 const open=!!main.querySelector?.('.setTopics')?.open;
 drawPracticeHub(open);
 main.querySelector?.('[data-act="setPick:'+key+':'+value+'"]')?.focus?.({preventScroll:true});
}
function practiceHub(){
 if(!learningPath(state.player))return learnHub();
 screen('practiceHub');game=null;returnGame=null;drillSession=null;
 drawPracticeHub(false,consumeViewAnim());
}
function drawPracticeHub(topicsOpen=false,anim=''){
 const p=practicePlan(),answered=askedCount(state),picked=p.topics.length;
 const pick=(key,value,label,on,cls='')=>'<button class="pickChip'+cls+(on?' on':'')+'" data-act="setPick:'+key+':'+value+'" aria-pressed="'+on+'">'+esc(label)+'</button>';
 const group=(title,cls,body)=>'<div class="setGroup" role="group" aria-label="'+title+'"><span class="setLabel" aria-hidden="true">'+title+'</span><div class="'+cls+'">'+body+'</div></div>';
 const subject=group('Subject','pickRow',pick('subject','all','All',p.subject==='all')+p.subjects.map(s=>pick('subject',s.id,s.short,p.subject===s.id,' s-'+s.id)).join(''));
 const topics=p.pool.length>1?'<details class="setTopics"'+(topicsOpen?' open':'')+'><summary><span>Topics</span><small>'+(picked?picked+' of '+p.pool.length+' chosen':'All '+p.pool.length)+'</small>'+icon('right')+'</summary><div class="pickRow">'+pick('topic','all','All topics',!picked)+p.pool.map(c=>pick('topic',c.id,c.title,p.topics.includes(c.id))).join('')+'</div></details>':'';
 const lengths=group('Questions','pickGrid',SET_COUNTS.map(n=>pick('count',n,String(n),p.count===n)).join(''));
 const levels=group('Difficulty','pickGrid',SET_LEVELS.map(([v,l])=>pick('level',v,l,p.level===v)).join(''));
 const timer=group('Timer','pickGrid two',pick('timed',0,'No timer',!p.timed)+pick('timed',1,p.count+' minutes',p.timed));
 const builder='<section class="setBuilder s-'+(p.subject==='all'?'sun':p.subject)+'" aria-labelledby="setTitle"><div class="folderTop"><h2 id="setTitle">Make a practice set</h2>'+(p.subject==='all'?'':mark(p.subject))+'</div>'+subject+topics+lengths+levels+timer+btn('startSet','Start '+p.count+' new questions','play','primary')+'<p class="setNote">A question you have answered is not asked again. The ones you miss wait in Review.</p></section>';
 const review=listReviewQueue(state).length,saved=listBookmarkedQuestions(state).length,weak=getWeakTopics(state,p.chs,{limit:1,category:'aptitude'})[0];
 const row=(act,ic,title,note,end='')=>'<li><button class="mockRow" data-act="'+act+'">'+icon(ic)+'<span class="homeTileCopy"><strong>'+title+'</strong><small>'+note+'</small></span>'+(end?'<span class="homeAltNote">'+end+'</span>':'')+icon('right')+'</button></li>';
 const lists='<section class="progCard flush"><h2>More for your '+(isSchoolLearner(state.player)?'class':'exam')+'</h2><ul class="mockList">'
  +row('placementHub','award','Mock tests','Timed papers, new questions each time')
  +(review?row('startReviewDrill','restart','Questions you missed','Practise them again with the method',String(review)):'')
  +(weak?row('startWeakDrill','chart','Weak topics','Starts with '+esc(weak.label),weak.accuracyPct+'%'):'')
  +(saved?row('startBookmarkDrill','bookmark','Saved questions','The ones you bookmarked',String(saved)):'')
  +'</ul></section>';
 const tile=(act,ic,title,note)=>'<button class="homeTile" data-act="'+act+'">'+icon(ic)+'<span class="homeTileCopy"><strong>'+title+'</strong><small>'+note+'</small></span></button>';
 const puzzles='<section class="practicePuzzles"><h2 class="homeH2">Brain puzzles</h2><div class="homeTiles">'+tile('practice','puzzle','Pick a type','Any puzzle, any level')+tile('workout','bulb','Daily Workout',todayWorkout().done>=3?'Done today':todayWorkout().done+' of 3 rounds')+tile('endless','infinity','Endless','Round after round')+tile('expert','grid','Expert','Cross sums')+'</div></section>';
 main.innerHTML='<div class="practicePage'+(anim?' '+anim:'')+'"><div class="aptHead"><h1 class="pageTitle">Practice</h1><span class="meta">'+(answered?answered.toLocaleString('en')+' different questions answered':'')+'</span></div>'+(savedQuizRows()?'<div class="homeRows">'+savedQuizRows()+'</div>':'')+'<div class="homeCols"><div class="homeMain">'+builder+'</div><div class="homeSide sheet">'+(state.player?.learningGoal==='brain'?puzzles+lists:lists+puzzles)+'</div></div></div>';
}
function startCustomSet(){
 const p=practicePlan(),chapters=p.topics.length?p.pool.filter(c=>p.topics.includes(c.id)):p.pool;
 const questions=freshMix(state,chapters,{count:p.count,tier:p.level==='mix'?[1,2,3]:Number(p.level),seed:randomSeed()}).filter(q=>validateRuntimeQuestion(q,'custom'));
 if(!questions.length){toast('No questions for these choices. Pick another topic.');return}
 const name=chapters.length===1?chapters[0].title:p.subject==='all'?'Mixed practice':pillarMeta(p.subject).name;
 drillSession={kind:'custom',chapterId:null,tier:p.level==='mix'?2:Number(p.level),title:name,questions,index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:p.timed,parSec:p.timed?questions.length*60:0,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0};
 markFirstLearningAction('drill','custom');
 track('session_started',{mode:'custom',category:p.subject,difficulty:drillSession.tier,question_count:questions.length});
 screen('drill');renderDrill();
}
const tourStops=[
 {selector:'.playTile[data-act="continue"]',title:'Your next level',body:'Pick up where you left off. Every exam, class and puzzle set keeps its own progress.'},
 {selector:'.playTile[data-act="daily"]',title:'Daily puzzle',body:'366 unique levels a year — no repeats all year long.'},
 {selector:'.playTile[data-act="endless"]',title:'Endless',body:'Mixed puzzles that get harder as you solve.'},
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
 if(!ring)return;
 ring.style.display=target?'':'none';
 if(!target){
  card.style.top=Math.max(8,(innerHeight-card.offsetHeight)/2)+'px';
  card.style.left=Math.max(10,(innerWidth-card.offsetWidth)/2)+'px';
  if(reveal)card.querySelector('h3').focus({preventScroll:true});
  return;
 }
 if(reveal && !target.closest('nav'))target.scrollIntoView({block:'center',behavior:'instant'});
 card.style.maxHeight='';
 const r=target.getBoundingClientRect(),h=card.offsetHeight,w=card.offsetWidth;
 const topFloor=Math.max(8,(document.querySelector('header')?.getBoundingClientRect?.().bottom||0)+8);
 const navEl=document.querySelector('nav.tabBar');
 const navTop=navEl&&!target.closest('nav')?navEl.getBoundingClientRect().top:0;
 const botCeil=(navTop>innerHeight/2?navTop:innerHeight)-8; // On wide screens the tabs are in the header.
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

function openWorld(index, focusLevel=0){
 syncBook(state);
 game=null;
 world=Math.max(0,Math.min(book().count-1,index));
 focusLevel||=nextUp();
 mapFilter=-1;
 const per=perSection();
 if(sectionOf(focusLevel)!==world)focusLevel=nextInSection(world)||world*per+1;
 const local=focusLevel-world*per-1;
 levelPage=local>=0&&local<per?Math.floor(local/levelsPerPage):0;
 map();
}

const levelTopic=id=>{const q=questionLevel(id,state);if(q)return q.puzzle.title;const plan=levelPlan(id);return mechanics[plan.world][mapMechanicForPlayer(plan.world,plan.mechanic,state)]};
function levelTile(id,next){
 const name=levelTopic(id),stars=state.stars[id]||0,locked=!levelOpen(id),current=id===next&&!stars;
 const status=locked?'locked':current?'next level':!stars?'open':stars+(stars===1?' star':' stars');
 const mark=locked?icon('lock'):current?icon('play'):'<span class="lvlStars">'+'★'.repeat(stars)+'☆'.repeat(Math.max(0,3-stars))+'</span>';
 return `<button data-act="level:${id}" class="aptLevel ${locked?'locked':current?'current':stars?'done':'open'}" ${locked?'disabled':''} ${current?'aria-current="step"':''} aria-label="Level ${levelNo(id)}, ${esc(name)}, ${status}"><span class="aptLevelTop" aria-hidden="true"><span class="lvlNum">${levelNo(id)}</span>${mark}</span><span class="aptTopic">${esc(name)}</span></button>`;
}
/* What is inside a section, in a few words. */
const sectionTopics=(i,prep)=>prep?prep.topics:allowedMechanicsForWorld(i,state).slice(0,3).map(m=>m.name).join(', ');
const setsPerStage=5;
function sectionDetail(next){
 const bk=book(),per=bk.size,first=world*per,prep=worldPrepSummary(world,state),mechs=allowedMechanicsForWorld(world,state),locked=!sectionOpen(world);
 if(prep||(mapFilter>=0&&!mechs.some(m=>m.index===mapFilter)))mapFilter=-1;
 const filtered=mapFilter>=0,all=Array.from({length:per},(_,i)=>first+i+1);
 const effMech=id=>{const p=levelPlan(id);return mapMechanicForPlayer(p.world,p.mechanic,state)};
 const ids=filtered?all.filter(id=>effMech(id)===mapFilter):all.slice(levelPage*levelsPerPage,(levelPage+1)*levelsPerPage);
 const stars=all.reduce((n,id)=>n+(state.stars[id]||0),0);
 const bankId=prep?.bankId||'';
 const hasBank=bankId&&curriculum(state.player).some(ch=>ch.id===bankId);
 // Levels open in order, so a locked section still needs something useful to do.
 const practise=hasBank?btn('chapter:'+bankId,'Open the lesson','book','secondary compactBtn')
  :!prep?btn('practiceMech:'+world+':'+(filtered?mapFilter:mechs[0].index),'Practise these puzzles','play','secondary compactBtn')
  :locked?btn('learn','Practise in Lessons','book','secondary compactBtn'):'';
 const stage=Math.floor(levelPage/setsPerStage),doneIn=(from,to)=>all.slice(from,to).filter(id=>state.stars[id]).length;
 // A long section is split into stages of 100, from easy to hard.
 const stages=bk.stages.length<2?'':'<div class="seg aptStages" role="group" aria-label="Stage">'+bk.stages.map((name,k)=>'<button class="'+(k===stage?'on':'')+'" data-act="mapStage:'+k+'" aria-pressed="'+(k===stage)+'"><strong>'+name+'</strong><small>'+doneIn(k*100,k*100+100)+' / 100</small></button>').join('')+'</div>';
 const sets=filtered?'':stages+'<div class="aptSets" role="group" aria-label="Level sets">'+Array.from({length:setsPerStage},(_,i)=>{
  const k=stage*setsPerStage+i,from=k*levelsPerPage+1,done=doneIn(from-1,from-1+levelsPerPage);
  return '<button class="aptSet'+(k===levelPage?' on':'')+'" data-act="mapPage:'+k+'" aria-pressed="'+(k===levelPage)+'" aria-label="Set '+(k+1)+', levels '+levelNo(first+from)+' to '+levelNo(first+from+levelsPerPage-1)+', '+done+' of 20 done"><strong>Set '+(k+1)+'</strong><small>'+(done===levelsPerPage?'Done':done+'/20')+'</small></button>';
 }).join('')+'</div>';
 const filter=prep||mechs.length<2?'':'<label class="aptFilter"><span class="srOnly">Puzzle type</span><select id="mapMechanic"><option value="-1">All types</option>'+mechs.map(m=>'<option value="'+m.index+'"'+(m.index===mapFilter?' selected':'')+'>'+esc(m.name)+'</option>').join('')+'</select></label>';
 return '<section class="aptDetail" aria-labelledby="aptDetailTitle"><div class="aptDetailHead"><h2 id="aptDetailTitle">'+esc(prep?.subjectTitle||worlds[world])+'</h2><p class="muted">'+per+(prep?' questions':' puzzles')+' · ★ '+stars+' / '+3*per+'</p></div>'
  +(locked?'<div class="aptLocked">'+icon('lock')+'<p><strong>Opens after Level '+first+'</strong><span>'+(practise?'You can still practise it now.':'')+'</span></p>'+practise+'</div>':'')
  +sets+'<div class="aptRange"><h3 aria-live="polite">'+(filtered?ids.length+(ids.length===1?' level':' levels'):'Levels '+levelNo(ids[0])+'–'+levelNo(ids.at(-1)))+'</h3>'+(!locked&&!filtered&&!levelOpen(ids[0])?'<small>Opens after Level '+levelNo(ids[0]-1)+'</small>':'')+filter+'</div>'
  +'<div class="aptLevels">'+ids.map(id=>levelTile(id,next)).join('')+'</div>'+(!locked&&practise?'<div class="aptMore">'+practise+'</div>':'')+'</section>';
}
/* Questions for this exam or class, or the brain puzzles that everyone gets. */
function bookPicker(bk){
 const own=ownBook(state);
 if(!own)return '';
 const tab=(id,name,n,on)=>'<button class="'+(on?'on':'')+'" data-act="levelBook:'+id+'" aria-pressed="'+on+'"><strong>'+esc(name)+'</strong><small>'+n.toLocaleString('en')+' levels</small></button>';
 return '<div class="seg aptBooks" role="group" aria-label="Kind of levels">'+tab('questions',questionBookName(own),bookOf(own).total,bk.key===own)+tab('puzzles','Brain puzzles',bookOf(PUZZLES).total,bk.key===PUZZLES)+'</div>';
}
function map(){
 syncBook(state);
 if(page!=='worlds')screen('worlds');
 else{if(dialog.open)dialog.close();refreshHistorySnapshot();}
 const bk=book(),onQuestions=bk.type!=='puzzles',mapAnim=consumeViewAnim();
 const next=nextUp(),nextWorld=sectionOf(next),done=bookDone();
 const titleOf=i=>worldPrepSummary(i,state)?.subjectTitle||worlds[i];
 const nextPuzzle=questionLevel(next,state)?.puzzle||campaign[next-1]?.puzzle;
 const playLabel=(state.stars[next]?'Replay':'Play')+' Level '+levelNo(next)+' · '+levelTopic(next);
 const nextSub=sectionSubject(nextWorld);
 const upNext=heroFolder({sub:nextSub,scn:onQuestions?sceneFor(nextSub,titleOf(nextWorld)+' '+levelTopic(next)):'mountain',cls:'aptNext',kicker:(state.stars[next]?'All levels complete':'Up next')+' · Section '+(nextWorld+1)+' of '+bk.count,title:titleOf(nextWorld),note:nextPuzzle?.objective?'<span class="aptPreview">'+esc(nextPuzzle.objective)+'</span>':'',pct:100*completeIn(nextWorld)/bk.size,actions:btn('level:'+next,esc(playLabel),'play','primary')});
 const sections=Array.from({length:bk.count},(_,i)=>{
  const n=completeIn(i),locked=!sectionOpen(i),open=i===world,full=n===bk.size;
  const row='<button class="aptSection s-'+sectionSubject(i)+(open?' on':'')+(locked?' locked':'')+(full?' full':'')+'" data-act="world:'+i+'"'+(open?' aria-current="true"':'')+'><span class="levelMark" aria-hidden="true">'+(full?icon('check'):i+1)+'</span><span class="homeTileCopy"><strong>'+esc(titleOf(i))+'</strong><small>'+esc(sectionTopics(i,worldPrepSummary(i,state)))+'</small></span><span class="aptSectionEnd">'+(locked?icon('lock')+'<span class="srOnly">Locked</span>':n+' / '+bk.size)+'</span></button>';
  return row+(open?sectionDetail(next):'');
 }).join('');
 const whose=onQuestions?'<p class="aptWhose muted">'+esc(learningPath(state.player)?.label||'Placement tests')+'. '+(bk.type==='school'?'Each class':'Each exam')+' keeps its own progress.</p>':'';
 main.innerHTML='<div class="aptPage'+(mapAnim?' '+mapAnim:'')+'"><div class="aptHead"><h1 class="pageTitle">'+levelsName()+'</h1><span class="meta">'+done.toLocaleString('en')+' / '+bk.total.toLocaleString('en')+' levels</span>'+whose+'</div>'+bookPicker(bk)+upNext+'<div class="sheet"><h2 class="homeH2 aptListTitle">All sections</h2><div class="aptLayout">'+sections+'</div></div></div>';
}

document.addEventListener('submit',ev=>{
 if(ev.target?.id==='demoAuthForm'){ev.preventDefault();}
});
document.addEventListener('change',event=>{
 if(event.target.id==='mapMechanic'){
  mapFilter=Number(event.target.value);
  map();
  $('#mapMechanic').focus();
 }
});
const daysUntil=k=>Math.round((new Date(k+'T12:00:00Z')-new Date(dateKey()+'T12:00:00Z'))/86400000);
/* Days left, and this week's share of the lessons still to do. Without a date it is a quiet row in the week card. */
const examDateSet=()=>/^\d{4}-\d{2}-\d{2}$/.test(state.player?.examDate||'');
function examCountdown(){
 if(!learningPath(state.player)||!examDateSet())return '';
 const days=daysUntil(state.player.examDate),left=curriculum(state.player).filter(c=>!ensureAptitudeState(state).completed[c.id]).length,perWeek=Math.ceil(left/Math.max(1,days/7));
 const copy=days<0?['Your exam date has passed','Set the next one']:!days?['Your exam is today','Good luck']:[(days===1?'day':'days')+' to your exam',left?perWeek+(perWeek===1?' lesson':' lessons')+' a week covers all '+left:'All lessons done. Take a mock test'];
 return '<button class="examCount" data-act="examDate">'+(days>0?'<strong>'+days+'</strong>':icon('calendar'))+'<span class="homeTileCopy"><strong>'+copy[0]+'</strong><small>'+copy[1]+'</small></span>'+icon('right')+'</button>';
}
const examLine=()=>examDateSet()?'':'<button class="examLine" data-act="examDate">'+icon('calendar')+'<span><strong>Add your exam date</strong></span>'+icon('right')+'</button>';
/* The last seven days, the streak and the exam date. */
function weekCard(done=state.dailySolved?.[dateKey()]||0,goal=state.player?.dailyGoal||3){
 const {current,best,today,week}=playStreak();
 const shields=Math.max(0,Math.floor(Number(state.streakShields)||0));
 const rec=current===0?canRecoverStreak(state.playedDays,state.shieldedDays,dateKey()):{canRecover:false};
 const recoverBtn=rec.canRecover&&rewardAdReady('streak')?btn('recoverStreakAd','Recover Streak · Watch Ad','play','primary shieldBuyBtn'):'';
 const cells=week.map(({key,played,shielded},i)=>{
   const date=new Date(key+'T12:00:00Z');
   const label=i===6?'Today':date.toLocaleDateString('en',{weekday:'short',timeZone:'UTC'});
   const cls=played?'hit':shielded?'shieldHit':'';
   const mark=played?icon('check'):shielded?icon('shield'):date.getUTCDate();
   return '<li aria-label="'+key+(played?', completed':shielded?', protected by Streak Shield':', no completion')+'"><span>'+label+'</span><b class="'+cls+'">'+mark+'</b></li>';
 }).join('');
 const toShield=daysToShield(state.playedDays,dateKey(),state.shieldedDays);
 const shieldLine=shields>=MAX_SHIELDS?'You hold all '+MAX_SHIELDS+' streak shields. Each one covers a missed day.':'Play '+toShield+(current?' more':'')+(toShield===1?' day':' days')+' in a row to earn a streak shield. It covers a missed day.';
 const streakLine=current?'<strong>'+current+'-day streak'+(best>current?', best '+best:'')+'.</strong> '+(today?'Come back tomorrow to keep it.':'Finish one today to keep it.'):'Finish one puzzle or quiz to start a streak.';
 return '<section class="streakStrip homeToday" aria-label="This week"><div class="spread"><h2>This week</h2><small>Today '+done+' / '+goal+'</small></div><ul>'+cells+'</ul><p>'+streakLine+'</p>'+recoverBtn+'<details class="shieldInfo"><summary>'+icon('shield')+'<span>Streak shields</span><small>'+shields+' of '+MAX_SHIELDS+'</small></summary><p>'+shieldLine+'</p></details>'+(learningPath(state.player)?examLine():'')+'</section>';
}
function formatDuration(sec){if(!sec)return '0m';const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60;return h?h+'h '+m+'m':m?m+'m '+s+'s':s+'s'}
let trendPick=-1;
/* Accuracy by week: one bar each, tap a bar for its numbers. */
function accuracyTrend(){
 const weeks=weeklyAccuracy(state,dateKey()),known=weeks.filter(w=>w.pct!==null);
 if(!known.length)return '<section class="progCard"><h2>Accuracy</h2><p class="muted">Answer a few questions and your accuracy for each week shows here.</p></section>';
 const lastKnown=weeks.findLastIndex(w=>w.pct!==null),pick=weeks[trendPick]?trendPick:lastKnown,w=weeks[pick];
 const name=i=>i===weeks.length-1?'This week':i===weeks.length-2?'Last week':shortDate(weeks[i].from)+' to '+shortDate(weeks[i].to);
 const change=known.length>1?known.at(-1).pct-known[0].pct:0;
 const bars=weeks.map((x,i)=>'<button class="trendBar'+(i===pick?' on':'')+'" data-act="trendWeek:'+i+'" aria-pressed="'+(i===pick)+'" aria-label="'+esc(name(i))+': '+(x.pct===null?'no answers':x.pct+'% right, '+x.right+' of '+x.total)+'"><span class="trendPlot">'+(x.pct===null?'':'<b>'+(i===pick?x.pct+'%':'')+'</b><i style="height:'+Math.max(3,x.pct)+'%"></i>')+'</span><small>'+(i===weeks.length-1?'Now':shortDate(x.from))+'</small></button>').join('');
 return '<section class="progCard"><div class="spread"><h2>Accuracy</h2><span class="meta">'+(change?(change>0?'Up ':'Down ')+Math.abs(change)+' points since '+shortDate(known[0].from):'Last 8 weeks')+'</span></div><div class="trend" role="group" aria-label="Accuracy for each of the last 8 weeks">'+bars+'</div><p class="trendNote" aria-live="polite"><strong>'+esc(name(pick))+':</strong> '+(w.pct===null?'no answers':w.pct+'% right, '+w.right+' of '+w.total+(w.total===1?' question':' questions'))+'</p></section>';
}
/* What to do about it: weak topics first, then the skill with most room. */
function workOnNext(){
 const chapters=curriculum(state.player),weak=getWeakTopics(state,chapters,{limit:3,category:'aptitude'}),review=listReviewQueue(state).length;
 const focus=analyzeDna(state,chapters).focusArea,apt=ensureAptitudeState(state),recCh=recommendedChapterForSkill(focus.id,apt.completed,apt.drills,chapters,apt.levels);
 const row=(act,ic,title,note,end)=>'<li><button class="mockRow" data-act="'+act+'">'+icon(ic)+'<span class="homeTileCopy"><strong>'+title+'</strong><small>'+note+'</small></span>'+(end?'<span class="homeAltNote">'+end+'</span>':'')+icon('right')+'</button></li>';
 const rows=(review?row('startReviewDrill','bulb','Questions you missed','Practise them again with the method',String(review)):'')
  +weak.map(w=>row('startWeakDrill:'+esc(w.key),'play',esc(w.label),w.attempts+(w.attempts===1?' answer':' answers')+' · about '+w.avgSec+'s each',w.accuracyPct+'%')).join('')
  +(recCh?row('chapter:'+recCh.id,'book','Read: '+esc(recCh.title),'Builds '+esc(focus.name.toLowerCase()),''):row('practiceSkill:'+focus.worlds[0],'play','Practice '+esc(focus.short),'Builds '+esc(focus.name.toLowerCase()),''));
 return '<section class="progCard flush"><h2>Work on next</h2><ul class="mockList">'+rows+'</ul></section>';
}
function statsDashboard(){
 const completed=total(),stars3=allStars(state).filter(x=>x===3).length,st=state.stats||defaults.stats,aptSum=aptitudeSummary(state);
 const totalSolved=Math.max(completed+aptSum.levelsCleared+state.practice+Object.keys(state.days).length+(st.endless||0),st.solved||0);
 const cards=[[String(totalSolved),'Puzzles and quizzes done'],[formatDuration(st.totalTime||0),'Time spent'],[String(stars3),'Levels with 3 stars'],[playStreak().best+(playStreak().best===1?' day':' days'),'Best streak']];
 return '<section class="statsDash"><h2>All time</h2><div class="statsGrid">'+cards.map(([val,label])=>'<div class="statCard"><strong>'+val+'</strong><small>'+label+'</small></div>').join('')+'</div></section>';
}
function skillProfile(){
 const dna=analyzeDna(state,curriculum(state.player)),scored=dna.items.filter(s=>s.score);
 const list=[...dna.items].sort((x,y)=>y.score-x.score).map(s=>'<div class="skillRow skill-'+s.id+'"><div class="spread"><strong>'+esc(s.name)+'</strong><small class="skillSub">'+(s.score?s.score+' / 100':'Not started')+'</small></div><div class="progress"><i style="'+progStyle(s.score||0)+'"></i></div></div>').join('');
 const chart=scored.length>2?'<details class="skillChart"><summary>See the shape of your skills</summary><div class="dnaChartWrap">'+renderDnaRadar(dna,dnaShowBaseline)+(dnaShowBaseline&&dna.hasTrend?'<div class="dnaLegend"><span><i class="legCur"></i>Now</span><span><i class="legBase"></i>Start ('+esc(state.dna.baseline.date)+')</span></div>':'')+'</div>'+(dna.hasTrend?btn('dnaCompare',dnaShowBaseline?'Hide where you started':'Compare with where you started','clock','subtle dnaToggle'):'')+'</details>':'';
 return '<section class="progCard"><h2>Skills</h2><div class="skillList">'+list+'</div><p class="dnaNote">From your accuracy, hints and speed.</p>'+chart+'</section>';
}
function rankBanner(){
 syncBook(state);
 const done=total(),st=state.stats||defaults.stats,aptSum=aptitudeSummary(state);
 const totalSolved=Math.max(done+aptSum.levelsCleared+state.practice+Object.keys(state.days).length+(st.endless||0),st.solved||0);
 // The learner's own levels, the puzzles, and any other exam or class they have started.
 const own=ownBook(state),shelf={...state.books,[state.book]:{stars:state.stars}},doneOf=k=>Object.keys(shelf[k]?.stars||{}).length;
 const nameOf=k=>k===PUZZLES?'Brain puzzles':k===own?(k.startsWith('class-')?questionBookName(k)+' levels':levelsName()+' levels'):k.startsWith('class-')?questionBookName(k):tracks.find(t=>t[1]===k)?.[2]||k;
 const bar=(label,n,max)=>'<div class="rankBar"><div class="spread"><span>'+label+'</span><strong>'+n.toLocaleString('en')+' / '+max.toLocaleString('en')+'</strong></div><div class="progress"><i style="'+progStyle(100*n/Math.max(1,max))+'"></i></div></div>';
 const levelBars=[...new Set([own,PUZZLES,...Object.keys(shelf)])].filter(k=>k&&(k===own||k===PUZZLES||doneOf(k))).map(k=>bar(esc(nameOf(k)),doneOf(k),bookOf(k).total)).join('');
 return '<section class="progHero"><span class="folderTop"><span class="folderCopy"><small>Your rank</small><h2>'+rankTitleFor(totalSolved)+'</h2></span>'+icon('award')+'</span>'+levelBars+bar('Lesson levels',aptSum.levelsCleared,aptSum.totalLevels)+'</section>';
}
function achievements(){
 if(syncBadges().length)save();
 screen('achievements');
 const viewAnim=consumeViewAnim();
 const all=badges.map(([title,desc,goal,get,ic])=>({title,desc,goal,progress:Math.min(goal,get()),ic,earned:!!state.badges[title]}));
 const earned=all.filter(b=>b.earned),pending=all.filter(b=>!b.earned).sort((a,b)=>b.progress/b.goal-a.progress/a.goal || a.goal-b.goal);
 const badge=b=>'<li class="badgeItem'+(b.earned?' earned':'')+'"><span class="badgeIco">'+icon(b.earned?'check':b.ic)+'</span><span class="homeTileCopy"><strong>'+esc(b.title)+'</strong><small>'+esc(b.desc)+'</small></span><span class="homeAltNote">'+(b.earned?'Earned':b.progress+' / '+b.goal)+'</span></li>';
 const list=items=>'<ul class="badgeList">'+items.map(badge).join('')+'</ul>',shown=[...pending.slice(0,2),...earned.slice(0,2)],rest=all.filter(b=>!shown.some(s=>s.title===b.title));
 main.innerHTML='<div class="progPage '+viewAnim+'"><div class="aptHead"><h1 class="pageTitle">Progress</h1></div>'+rankBanner()+accuracyTrend()+workOnNext()+skillProfile()+statsDashboard()+'<section class="progCard"><div class="spread"><h2>Badges</h2><span class="meta">'+earned.length+' of '+all.length+'</span></div>'+list(shown)+(rest.length?'<details><summary>All badges</summary>'+list(rest)+'</details>':'')+'</section></div>';
}
/* Redraws Progress after a button on it, keeping the place, the open parts and the focus. */
function redrawProgress(focusAct){
 const y=window.scrollY||0,parts=()=>[...(main.querySelectorAll?.('details')||[])],name=d=>d.querySelector('summary')?.textContent;
 const open=new Set(parts().filter(d=>d.open).map(name));
 achievements();
 for(const d of parts())if(open.has(name(d)))d.open=true;
 window.scrollTo(0,y);
 main.querySelector?.('[data-act="'+focusAct+'"]')?.focus?.({preventScroll:true});
}
function pillarMeta(id){return aptitudePillars.find(p=>p.id===id)||aptitudePillars[0]}
function renderRefTable(tbl){
 if(!tbl)return '';
 return '<div class="refTableWrap"><table class="refTable">'+(tbl.caption?'<caption>'+esc(tbl.caption)+'</caption>':'')+'<thead><tr>'+tbl.headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+tbl.rows.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
const passageHtml=text=>text?'<blockquote class="drillPassage">'+String(text).split(/\n\n+/).map(p=>'<p>'+esc(p)+'</p>').join('')+'</blockquote>':'';
/* In a list of questions the passage or table is one tap away, so the list stays short. */
const questionContext=q=>q.passage||q.table?'<details class="qContext"><summary>'+(q.passage&&q.table?'Show the passage and table':q.passage?'Show the passage':'Show the table')+'</summary>'+passageHtml(q.passage)+renderRefTable(q.table)+'</details>':'';
const plainText=t=>String(t||'').toLowerCase().replace(/[\s.]+/g,'');
const formulaRow=e=>'<div class="formulaRuleRow"><strong>'+esc(e.name)+'</strong><code>'+esc(e.expr)+'</code><small>'+esc(e.tip)+'</small></div>';
/* Inside a lesson the title and opening text are already on the page, so a name or note that repeats them is left out. */
function formulaList(ch,inLesson=false){
 const told=inLesson?plainText(ch.concept.join('')):'';
 return '<div class="formulaRuleList">'+ch.formulas.map(f=>'<div class="formulaRuleRow">'+(inLesson&&plainText(f.name)===plainText(ch.title)?'':'<strong>'+esc(f.name)+'</strong>')+'<code>'+esc(f.expr)+'</code>'+(!f.note||told.includes(plainText(f.note))?'':'<small>'+esc(f.note)+'</small>')+'</div>').join('')+'</div>';
}
/* A step copied from the opening text into several examples adds nothing. One used in a single example says which rule applies, so it stays. */
function exampleSteps(ch,ex){
 const told=plainText(ch.concept.join(''));
 const repeated=s=>told.includes(plainText(s))&&ch.examples.filter(e=>e.steps.some(x=>plainText(x)===plainText(s))).length>1;
 const own=ex.steps.filter(s=>!repeated(s)),steps=own.length?own:ex.steps;
 return steps.length===1?'<p class="exStep">'+esc(steps[0])+'</p>':'<ol class="exSteps">'+steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>';
}
function focusStudySection(id){
 const section=document.getElementById?.(id);
 if(section){if(section.tagName==='DETAILS')section.open=true;section.focus({preventScroll:true});section.scrollIntoView({block:'start'});}
}
document.addEventListener('change',e=>{
 if(e.target.id==='firstTopic' && curriculum(state.player).some(ch=>ch.id===e.target.value)){state.player.firstTopic=e.target.value;save();}
 if(e.target.id==='sheetPicker'&&e.target.value)focusStudySection(e.target.value);
});
/* Units the learner opened or closed by hand this session. */
const unitFolds={};
document.addEventListener('toggle',ev=>{const unit=ev.target?.dataset?.unit;if(unit)unitFolds[unit]=ev.target.open},true);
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
 const aptitudeChapters=studyOrder(curriculum(state.player));
 const pillars=aptitudePillars.filter(p=>aptitudeChapters.some(ch=>ch.pillar===p.id));
 if(!pillars.some(p=>p.id===learnPillar)) learnPillar='all';
 const chaptersForPillar=id=>aptitudeChapters.filter(ch=>id==='all'||ch.pillar===id);
 const apt=ensureAptitudeState(state),sum=aptitudeSummary(state);
 const reviewItems=listReviewQueue(state),savedQuestions=listBookmarkedQuestions(state),weakTopics=getWeakTopics(state,aptitudeChapters,{limit:4,category:'aptitude'});
 const firstTopic=aptitudeChapters.find(ch=>ch.id===state.player.firstTopic&&!apt.completed[ch.id]);
 const nextChapter=firstTopic||aptitudeChapters.find(ch=>!apt.completed[ch.id])||aptitudeChapters[0];
 const chPct=Math.round(100*sum.readCount/Math.max(1,sum.total));
 const lvlPct=Math.round(100*sum.levelsCleared/Math.max(1,sum.totalLevels));
 const tabBtn=(a,t,selected)=>'<button class="'+(selected?'on':'')+'" data-act="'+a+'" role="tab" aria-selected="'+(selected?'true':'false')+'">'+t+'</button>';
 const countTag=n=>n?' ('+n+')':'';
 const modeTabs='<div class="seg fourCol learnModeSeg" role="tablist" aria-label="Study views">'+
  tabBtn('learnTab:chapters','Lessons',learnTab==='chapters')+
  tabBtn('learnTab:formulas','Formulas',learnTab==='formulas')+
  tabBtn('learnTab:saved','Saved'+countTag(sum.bookmarkCount+savedQuestions.length),learnTab==='saved')+
  tabBtn('learnTab:review','Review'+countTag(reviewItems.length),learnTab==='review')+
  '</div>';
 const pillarBar=learnTab!=='formulas'?'':'<div class="filterBar" role="tablist" aria-label="Aptitude topics">'+
  [['all','All'],...pillars.map(p=>[p.id,p.short])].map(([id,lbl])=>tabBtn('learnFilter:'+id,esc(lbl),learnPillar===id)).join('')+
  '</div>';

 let bodyHtml='';
 if(learnTab==='review'){
  const weakListHtml=weakTopics.length
   ?'<div class="reviewSection"><div class="spread"><h2>Weakest topics</h2><small class="meta">Lowest accuracy first</small></div><div class="weakTopicGrid">'+weakTopics.map(w=>'<div class="weakTopicCard"><div class="grow"><strong>'+esc(w.label)+'</strong><small>'+w.accuracyPct+'% accuracy · '+w.avgSec+'s avg · '+w.attempts+' tries</small><div class="progress miniProg"><i style="'+progStyle(Math.max(8,w.accuracyPct))+'"></i></div></div>'+btn('startWeakDrill:'+esc(w.key),'10 questions','play','secondary compactBtn')+'</div>').join('')+'</div></div>'
   :'';
  const queueHtml=reviewItems.length
   ?'<div class="reviewSection"><div class="spread"><h2>Questions you missed ('+reviewItems.length+')</h2>'+btn('startReviewDrill','Practice missed ('+Math.min(10,reviewItems.length)+')','play','primary compactBtn')+'</div><ul class="drillRevList">'+reviewItems.slice(0,25).map(item=>'<li class="drillRevItem bad"><div class="spread"><span class="revTitleRow"><strong>'+esc(item.topic)+'</strong><span class="missedTag">Missed '+item.missedCount+'×</span></span><button class="subtle compactBtn" data-act="dismissReview:'+esc(item.id)+'">Clear</button></div><span>'+esc(item.q)+'</span>'+questionContext(item)+'<small>Correct: '+esc(item.choices[item.ans])+'</small>'+(item.explain?'<div class="drillRevExplain">'+renderMethod(item.explain)+'</div>':'')+'</li>').join('')+'</ul></div>'
   :'<section class="panel emptyStudy"><h2>Nothing to review</h2><p class="muted">Questions you miss come here with the method. Get one right and it returns after 3, 10 and 30 days, so you remember it.</p>'+(weakTopics.length?btn('startWeakDrill','Drill weak topics','play','secondary'):btn('learnTab:chapters','Browse chapters','book','secondary'))+'</section>';
  const later=upcomingReviews(state),laterHtml=later.length?'<p class="reviewLater">'+icon('clock')+'<span><strong>'+later.length+(later.length===1?' question comes':' questions come')+' back later.</strong> You got '+(later.length===1?'it':'them')+' right. The next check is '+shortDate(new Date(later[0].due).toLocaleDateString('en-CA'))+'.</span></p>':'';
  bodyHtml=queueHtml+laterHtml+weakListHtml;
 }else if(learnTab==='saved'||learnTab==='formulas'){
  const list=learnTab==='saved'?aptitudeChapters.filter(c=>apt.bookmarks[c.id]):chaptersForPillar(learnPillar);
  const savedQsHtml=(learnTab==='saved'&&savedQuestions.length)
   ?'<div class="reviewSection"><div class="spread"><h2>Saved questions ('+savedQuestions.length+')</h2>'+btn('startBookmarkDrill','Practice saved ('+Math.min(10,savedQuestions.length)+')','play','primary compactBtn')+'</div><ul class="drillRevList">'+savedQuestions.slice(0,25).map(q=>'<li class="drillRevItem"><div class="spread"><strong>'+esc(q.topic)+'</strong><button class="subtle compactBtn" data-act="unbookmarkQ:'+esc(q.id)+'">Remove</button></div><span>'+esc(q.q)+'</span>'+questionContext(q)+'<small>Answer: '+esc(q.choices[q.ans])+'</small>'+(q.explain?'<div class="drillRevExplain">'+renderMethod(q.explain)+'</div>':'')+'</li>').join('')+'</ul></div>'
   :'';
  bodyHtml=list.length||savedQsHtml
   ?(list.length?'<label class="sheetPicker">Jump to chapter<select id="sheetPicker"><option value="">Choose a chapter</option>'+list.map(c=>'<option value="sheet-'+c.id+'">'+esc(c.title)+'</option>').join('')+'</select></label><div class="formulaSheetList">'+list.map(c=>{
    const pil=pillarMeta(c.pillar),saved=!!apt.bookmarks[c.id];
    return '<section class="sheetGroup" id="sheet-'+c.id+'" tabindex="-1"><div class="spread"><div><span class="eyebrow">'+esc(pil.name)+'</span><h3>'+esc(c.title)+'</h3></div><button class="iconBtn miniIconBtn '+(saved?'savedOn':'')+'" data-act="toggleBookmark:'+c.id+'" aria-pressed="'+(saved?'true':'false')+'" aria-label="'+(saved?'Remove bookmark for ':'Bookmark ')+esc(c.title)+'">'+icon('bookmark')+'</button></div>'+formulaList(c)+renderRefTable(c.refTable)+'<div class="row">'+btn('chapter:'+c.id,'Read lesson','book','secondary compactBtn')+btn('chapterPractice:'+c.id,'Practice levels','play','secondary compactBtn')+'</div></section>';
   }).join('')+'</div>':'')+savedQsHtml
   :'<section class="panel emptyStudy"><p class="muted">Bookmark a chapter or question to keep its formulas and explanations here.</p>'+btn('learnTab:chapters','Browse chapters','book','secondary')+'</section>';
  if(learnTab==='formulas'&&!state.player?.schoolClass){
   const quickSheets=FORMULA_SHEETS.filter(fs=>learnPillar==='all'||fs.subject===learnPillar);
   if(quickSheets.length){
    bodyHtml+='<section class="reviewSection"><div class="spread"><h2>Quick formula sheets</h2><small class="meta">Formulas, shortcuts and traps</small></div><div class="formulaSheetList">'+quickSheets.map(fs=>'<section class="sheetGroup"><span class="eyebrow">'+esc(fs.subject)+'</span><h3>'+esc(fs.title)+'</h3><div class="formulaRuleList">'+fs.entries.map(formulaRow).join('')+'</div>'+(fs.trap?'<p class="fieldHint"><strong>Common trap:</strong> '+esc(fs.trap)+'</p>':'')+(fs.shortcut?'<p class="fieldHint"><strong>Shortcut:</strong> '+esc(fs.shortcut)+'</p>':'')+'<div class="row">'+btn('startPlacement:orig-ch-'+fs.chapter,'Practice '+esc(CHAPTER_MOCK_LABELS[fs.chapter]||fs.title)+' test','play','secondary compactBtn')+'</div></section>').join('')+'</div></section>';
   }
  }
 }else{
  // One unit is open at a time to start with: the chosen one, or the one with the next lesson.
  const openUnit=learnPillar==='all'?nextChapter.pillar:learnPillar;
  bodyHtml='<div class="syllabusTracks unitPathList">'+pillars.map((pil,unitIdx)=>{
   const items=chaptersForPillar(pil.id);
   const doneInPillar=items.filter(c=>apt.completed[c.id]).length;
   const rows=items.map(c=>{
    const idx=aptitudeChapters.findIndex(x=>x.id===c.id)+1;
    const isRead=!!apt.completed[c.id],isSaved=!!apt.bookmarks[c.id];
    const isCurrent=!isRead&&c.id===nextChapter.id,prog=chapterProgress(c),strong=strengthOf(state.topicStats?.['ch:'+c.id]);
    const isJustDone=isRead&&c.id===justCompletedChapterId;
    const meta=[c.readTime+' read',prog.cleared?prog.cleared+' of '+prog.total+' levels':prog.total+' levels'].join(' · ');
    return '<li class="pathStep '+(isRead?'done':isCurrent?'current':'')+(isJustDone?' justDone':'')+'">'
     +'<button class="pathMain" data-act="chapter:'+c.id+'"'+(isCurrent?' aria-current="step"':'')+'>'
     +'<span class="pathDot" style="--p:'+Math.round(100*prog.cleared/Math.max(1,prog.total))+'" aria-hidden="true"><b>'+(isRead?icon('check'):isCurrent?icon('play'):idx)+'</b></span>'
     +'<span class="pathCopy"><strong>'+esc(c.title)+(isRead?'<span class="srOnly"> · Completed</span>':'')+'</strong><small>'+esc(meta)+'</small>'+(strong===null?'':'<span class="strength"><span class="progress" aria-hidden="true"><i style="'+progStyle(strong)+'"></i></span><small>'+strong+'% strong</small></span>')+'</span>'+(isCurrent?'<span class="planGo">'+(prog.started?'Continue':'Start')+'</span>':'')
     +'</button>'
     +'<button class="iconBtn miniIconBtn '+(isSaved?'savedOn':'')+'" data-act="toggleBookmark:'+c.id+'" aria-pressed="'+(isSaved?'true':'false')+'" aria-label="'+(isSaved?'Remove bookmark':'Save formulas')+' for '+esc(c.title)+'" title="Bookmark">'+icon('bookmark')+'</button>'
     +'</li>';
   }).join('');
   return '<details class="unitFold s-'+pil.id+'" data-unit="'+pil.id+'"'+((unitFolds[pil.id]??pil.id===openUnit)?' open':'')+'><summary class="trackHead unitHead"><span class="grow"><h2>'+esc(pil.name)+'</h2><small>'+doneInPillar+' of '+items.length+(items.length===1?' lesson':' lessons')+' done</small><span class="progress" aria-hidden="true"><i style="'+progStyle(100*doneInPillar/Math.max(1,items.length))+'"></i></span></span>'+mark(pil.id)+icon('right')+'</summary><ol class="pathList">'+rows+'</ol></details>';
  }).join('')+'</div>';
 }
 justCompletedChapterId=null;
 main.innerHTML='<div class="learnPage'+(pageAnim?' '+pageAnim:'')+'">'
  +'<div class="learnHead"><div class="aptHead"><h1 class="pageTitle">Lessons</h1><span class="learnHeadActs">'+btn('setSub:profile','Change plan','','subtle compactBtn')+'<button class="iconBtn" data-act="search" aria-label="Search topics, formulas and questions">'+icon('search')+'</button></span></div><p class="learnMetaLine">'+esc(path.label)+'</p><div class="spread"><small>'+sum.readCount+' of '+sum.total+' lessons done</small><small>'+sum.levelsCleared+' / '+sum.totalLevels+' levels</small></div><div class="progress"><i style="'+progStyle(Math.max(chPct,lvlPct))+'"></i></div></div>'
  +modeTabs+pillarBar+'<div class="learnTabBody'+(tabSwitched?' learnTabPane':'')+'">'+bodyHtml+'</div>'+'</div>';
}
/* Levels 1-3 are the chapter; anything after that comes from the question bank. */
const coreLevelsFor=ch=>topicLevelsForChapter(ch).filter(l=>l.levelNum<=3);
const levelPassed=(id,n)=>(topicLevelRecord(state,id,n)?.best||0)>=3;
const levelName=(ch,lvl)=>(ch.id.startsWith('class-')?['Explore','Practice','Challenge']:levelTiers.map(t=>t.name))[lvl.levelNum-1]||lvl.label;
const levelBlurb=['Core rules and direct questions','Apply the method to exam-style problems','Multi-step problems'];
function chapterProgress(ch){
 const core=coreLevelsFor(ch),recs=core.map(l=>topicLevelRecord(state,ch.id,l.levelNum));
 return {total:core.length,cleared:core.filter(l=>levelPassed(ch.id,l.levelNum)).length,stars:recs.reduce((n,r)=>n+(r?.stars||0),0),maxStars:core.length*5,started:recs.some(r=>r&&(r.attempts||r.best))};
}
/* The one thing to do next in a chapter. Home and the chapter page both use it. */
function chapterNextStep(ch){
 const lvl=coreLevelsFor(ch).find(l=>!levelPassed(ch.id,l.levelNum)&&isTopicLevelUnlocked(state,ch.id,l.levelNum));
 if(lvl){
  const tried=topicLevelRecord(state,ch.id,lvl.levelNum);
  return {step:'level',level:lvl.levelNum,act:'startTopicLevel:'+ch.id+':'+lvl.levelNum,label:(tried?'Retry':'Start')+' Level '+lvl.levelNum};
 }
 const apt=ensureAptitudeState(state);
 if(!(apt.quizBest[ch.id]>=chapterPassScore))return {step:'quiz',act:'chapterTest:'+ch.id,label:'Take chapter quiz'};
 return {step:'done',act:'chapter:'+ch.id,label:'Review lesson'};
}
/* One span per star, so earned stars can land one after another. */
const starSpans=(n,max)=>Array.from({length:max},(_,i)=>'<span class="popStar'+(i<n?' on':'')+'" style="--i:'+i+'">'+(i<n?'★':'☆')+'</span>').join('');
const starRow=(st,max=5)=>'<span class="levelStars" role="img" aria-label="'+st+' of '+max+' stars">'+Array.from({length:max},(_,i)=>'<span class="tStar'+(i<st?' on">★':'">☆')+'</span>').join('')+'</span>';
function levelRowsHtml(ch){
 const next=chapterNextStep(ch);
 return '<ol class="levelTierGrid levelRows">'+coreLevelsFor(ch).map(lvl=>{
  const n=lvl.levelNum,open=isTopicLevelUnlocked(state,ch.id,n),rec=topicLevelRecord(state,ch.id,n),passed=levelPassed(ch.id,n),current=next.level===n;
  const kind=passed?'done':!open?'locked':current?'current':'open';
  const meta=passed?'Best '+rec.best+'/5':!open?'Pass Level '+(n-1)+' to unlock':rec?'Best '+(rec.best||0)+'/5 · 3 correct to pass':levelBlurb[n-1];
  const end=passed?starRow(rec.stars||0):current?'<span class="levelGo">'+(rec?'Retry':'Start')+'</span>':'';
  // Repeat runs use shuffled or newly generated questions; Level 3 is also a timed run.
  const timed=n===3&&!state.settings.relaxedMode;
  const again=open&&(rec||timed)?btn('startDrill:'+ch.id+':'+n,timed?'Timed run · 4 min':'Fresh mix',timed?'clock':'restart','subtle compactBtn levelAgain'):'';
  return '<li class="levelRow '+kind+'"><button class="levelRowMain" data-act="startTopicLevel:'+ch.id+':'+n+'"'+(open?'':' disabled')+'><span class="levelMark" aria-hidden="true">'+(passed?icon('check'):open?n:icon('lock'))+'</span><span class="levelCopy"><strong>Level '+n+' · '+esc(levelName(ch,lvl))+'</strong><small>'+esc(meta)+'</small></span>'+end+'</button>'+again+'</li>';
 }).join('')+'</ol>';
}
/* Long chapters carry up to 1,600 bank questions. Keep them folded, in groups of 30, with the current group open. */
function questionBankHtml(ch){
 const lvls=topicLevelsForChapter(ch).filter(l=>l.levelNum>3);
 if(!lvls.length)return '';
 const cleared=lvls.filter(l=>levelPassed(ch.id,l.levelNum)).length;
 const nextNum=lvls.find(l=>!levelPassed(ch.id,l.levelNum))?.levelNum;
 const pill=lvl=>{
  const n=lvl.levelNum,open=isTopicLevelUnlocked(state,ch.id,n),st=topicLevelRecord(state,ch.id,n)?.stars||0;
  return '<button class="topicLevelPill '+(open?(st>0?'cleared':'open'):'locked')+'" data-act="startTopicLevel:'+ch.id+':'+n+'"'+(open?'':' disabled')+' aria-label="Level '+n+', '+esc(lvl.label)+(open?', '+st+' of 5 stars':', locked')+'"><span class="topicPillNum">'+n+'</span>'+(open?'<small>★ '+st+'</small>':icon('lock'))+'</button>';
 };
 const groups=[];
 for(let i=0;i<lvls.length;i+=30){
  const part=lvls.slice(i,i+30),first=part[0].levelNum,last=part[part.length-1].levelNum;
  groups.push('<details class="bankGroup"'+(nextNum>=first&&nextNum<=last?' open':'')+'><summary><span>Levels '+first+'–'+last+'</span><small>'+part.filter(l=>levelPassed(ch.id,l.levelNum)).length+' / '+part.length+'</small></summary><div class="topicLevelGrid">'+part.map(pill).join('')+'</div></details>');
 }
 const picker='<p class="muted" id="prepSetHint">Jump to any set. Sets from levels you have not opened yet are extra practice and do not pass a level.</p><div class="bankPicker"><label class="field">Practice set<select id="prepSet" aria-describedby="prepSetHint">'+Array.from({length:Math.ceil(ch.bank.length/5)},(_,i)=>'<option value="'+i+'">Questions '+(i*5+1)+'–'+Math.min(i*5+5,ch.bank.length)+'</option>').join('')+'</select></label>'+btn('startPrepSet:'+ch.id,'Start set','play','secondary')+'</div>';
 return '<details class="lessonDetail bankDetail"><summary>Question bank · '+lvls.length+' more levels ('+ch.bank.length+' questions)</summary><p class="muted">'+cleared+' of '+lvls.length+' passed. Level 4 opens after Level 3.</p>'+picker+groups.join('')+'</details>';
}
function openChapter(id){
 const aptitudeChapters=studyOrder(curriculum(state.player));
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
 const nextStep=chapterNextStep(ch),prog=chapterProgress(ch);
 const starterBanner=isStarterWalkthrough
  ?'<section class="starterBanner" role="region" aria-label="Starter walkthrough"><strong>Read the idea and Example 1, then try Level 1.</strong>'+btn('home','Go to Home','home','secondary compactBtn')+'</section>'
  :'';
 const stepHead=(n,title)=>'<h2><span class="stepNum" aria-hidden="true">'+n+'</span>'+title+'</h2>';
 const diagramHtml=chapterDiagram(ch.id);
 // Some chapters repeat a formula or the opening text as the key idea; show it once.
 const keyShown=ch.formulas.some(f=>plainText(f.expr)===plainText(ch.keyIdea))||plainText(ch.concept.join('')).includes(plainText(ch.keyIdea));
 const quickSheet=FORMULA_SHEETS.find(fs=>fs.chapter===ch.id);
 const baseExprs=new Set(ch.formulas.map(f=>plainText(f.expr)));
 const extraEntries=quickSheet?quickSheet.entries.filter(e=>!baseExprs.has(plainText(e.expr))):[];
 const quickSheetHtml=extraEntries.length||quickSheet?.shortcut||(quickSheet?.trap&&plainText(quickSheet.trap)!==plainText(ch.trap||''))
  ?'<div class="lessonQuickSheet">'+(extraEntries.length?'<h4>More formulas</h4><div class="formulaRuleList">'+extraEntries.map(formulaRow).join('')+'</div>':'')
   +(quickSheet?.shortcut?'<div class="lessonNote"><strong>Shortcut</strong><p>'+esc(quickSheet.shortcut)+'</p></div>':'')
   +(quickSheet?.trap&&plainText(quickSheet.trap)!==plainText(ch.trap||'')?'<div class="lessonNote warn"><strong>Exam trap</strong><p>'+esc(quickSheet.trap)+'</p></div>':'')+'</div>'
  :'';
 const learnHtml='<section class="lessonSection" id="chapterLearn">'+stepHead(1,'Learn the idea')
  +'<div class="lessonProse">'+ch.concept.map(p=>'<p>'+esc(p)+'</p>').join('')
  +(diagramHtml?'<figure class="lessonDiagram">'+diagramHtml+(ch.id==='data-interpretation'?'<figcaption>Example sales figures</figcaption>':'')+'</figure>':'')+'</div>'
  +'<div class="formulaBlock" id="chapterFormulas" tabindex="-1"><div class="spread"><h3>Formulas &amp; shortcuts</h3><button class="subtle compactBtn'+(isSaved?' on':'')+'" data-act="toggleBookmark:'+ch.id+'" aria-pressed="'+isSaved+'">'+icon('bookmark')+(isSaved?'Saved':'Save formulas')+'</button></div>'
  +formulaList(ch,true)
  +(keyShown?'':'<div class="lessonNote"><strong>'+esc(ch.noteTitle)+'</strong><p>'+esc(ch.keyIdea)+'</p></div>')
  +(ch.trap?'<div class="lessonNote warn"><strong>Common mistake</strong><p>'+esc(ch.trap)+'</p></div>':'')
  +quickSheetHtml
  +renderRefTable(ch.refTable)+'</div></section>';
 const examplesHtml='<section class="lessonSection" id="chapterExamples" tabindex="-1">'+stepHead(2,'Worked examples')+'<div class="exampleAcc">'+ch.examples.map((ex,i)=>'<details class="exampleEntry" '+(i===0?'open':'')+'><summary><span><strong>Example '+(i+1)+':</strong> '+esc(ex.q)+'</span></summary><div class="exampleBody">'+exampleSteps(ch,ex)+'<div class="exAns">Answer: <strong>'+esc(ex.ans)+'</strong></div></div></details>').join('')+'</div></section>';
 const practiceHtml='<section class="lessonSection" id="chapterPractice" tabindex="-1">'+stepHead(3,'Practice this topic')+'<p class="muted">5 questions per level. Get 3 right to open the next one.</p>'+levelRowsHtml(ch)
  +(ch.practiceLink?btn('practiceMech:'+ch.practiceLink.world+':'+ch.practiceLink.mechanic,esc(ch.practiceLink.label),'game','subtle compactBtn lessonGame'):'')+questionBankHtml(ch)+'</section>';
 const quizBest=apt.quizBest[ch.id],quizPassed=quizBest>=chapterPassScore;
 const quizHtml='<section class="lessonSection" id="chapterQuiz" tabindex="-1">'+stepHead(4,'Chapter quiz')+'<p class="muted">10 mixed questions from this chapter. '+chapterPassScore+' correct to pass.'+(quizBest!=null?' <strong>Best: '+quizBest+'/10'+(quizPassed?' · Passed':'')+'</strong>':'')+'</p><div class="practiceBtns">'+btn('chapterTest:'+ch.id,quizBest!=null?'Retake quiz':'Take chapter quiz','play',nextStep.step==='quiz'?'primary':'secondary')+(quizPassed&&!apt.completed[ch.id]?completionButton(ch.id,apt):'')+'</div></section>';
 const noteHtml='<details class="lessonDetail" id="chapterNotes" tabindex="-1"><summary>My notes</summary><textarea id="chapterNote" aria-label="My notes" class="appInput" rows="4" maxlength="4000" aria-describedby="noteHint" placeholder="Write a rule, a shortcut or a question to revisit.">'+esc(apt.notes[ch.id]||'')+'</textarea><small id="noteHint" class="muted">Saved automatically on this device for this profile.</small></details>';
 const pagerHtml='<div class="chapterPager">'+(prev?btn('chapter:'+prev.id,esc(prev.title),'back','secondary'):'<span></span>')+(next?btn('chapter:'+next.id,esc(next.title)+icon('right'),'','secondary'):'<span></span>')+'</div>';
 const metaBits=[esc(ch.readTime)+' read',prog.cleared+' of '+prog.total+' levels passed'];
 if(prog.stars)metaBits.push('★ '+prog.stars+' / '+prog.maxStars);
 // Someone coming back can carry on from the top; a first visit starts by reading.
 const resume=prog.started&&nextStep.step!=='done'?btn(nextStep.act,nextStep.label,'play','primary'):'';
 main.innerHTML='<article class="chapterPage'+(dirCls?' '+dirCls:'')+'"><header class="lessonHeader">'+scene(sceneFor(ch.pillar,ch.id+' '+ch.title))+'<div class="spread"><span class="eyebrow">Chapter '+(idx+1)+' · '+esc(pil.name)+'</span>'+(apt.completed[ch.id]?'<span class="focusBadge'+(justCompletedChapterId===ch.id?' freshCompletion':'')+'">Completed</span>':'')+'</div><h1 class="pageTitle">'+esc(ch.title)+'</h1><p class="lessonMeta">'+metaBits.join(' · ')+'</p><div class="progress" role="progressbar" aria-label="Levels passed" aria-valuemin="0" aria-valuemax="'+prog.total+'" aria-valuenow="'+prog.cleared+'"><i style="'+progStyle(100*prog.cleared/Math.max(1,prog.total))+'"></i></div>'+resume+'</header>'+starterBanner+learnHtml+examplesHtml+practiceHtml+quizHtml+noteHtml+pagerHtml+'</article>';
}
/* The questions of a numbered level. Any that were answered before are swapped for new ones of the same difficulty. */
function levelQuestions(ch,lvl){
 const unseen=lvl.questions.filter(q=>validateRuntimeQuestion(q,ch.id)&&!hasSeen(state,q));
 const more=unseen.length<5?freshLessonSet(state,ch,{tier:lvl.tier||1,count:5-unseen.length,exclude:new Set(unseen.map(askedKey))}):[];
 return [...unseen,...more].map(q=>({...q,chapterId:ch.id,topicTitle:ch.title}));
}
function startTopicLevel(id,levelNum=1){
 if(!curriculum(state.player).some(ch=>ch.id===id))return learnHub();
 const ch=chapterById(id),lvls=topicLevelsForChapter(ch);
 const n=Math.max(1,Math.min(lvls.length,Number(levelNum)||1));
 if(!isTopicLevelUnlocked(state,ch.id,n)){toast('Score at least 3/5 on Level '+String(n-1).padStart(2,'0')+' to unlock.');return;}
 const lvl=lvls[n-1];
 if(!lvl||!lvl.questions.length){toast('Level questions unavailable.');return;}
 activeChapterId=ch.id;
 const questions=levelQuestions(ch,lvl);
 drillSession={kind:'topic_level',chapterId:ch.id,levelNum:n,tier:lvl.tier||1,title:ch.title+' · Level '+String(n).padStart(2,'0'),questions,index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:false,parSec:0,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0};
 markFirstLearningAction('drill','topic_level');
 track('session_started',{mode:'chapter',category:ch.id,difficulty:lvl.tier||1,question_count:questions.length});
 screen('drill');
 renderDrill();
}
/* Any five questions from the bank. An open level is played as that level; a set further ahead is practice and never passes one. */
function startPrepSet(id,set=0){
 if(!curriculum(state.player).some(ch=>ch.id===id))return learnHub();
 const ch=chapterById(id),bank=ch.bank||[],sets=Math.ceil(bank.length/5);
 if(!sets){toast('This lesson has no practice sets.');return;}
 const i=Math.max(0,Math.min(sets-1,Math.floor(Number(set))||0)),from=i*5;
 const lvl=topicLevelsForChapter(ch)[i+3];
 if(lvl&&isTopicLevelUnlocked(state,ch.id,lvl.levelNum))return startTopicLevel(id,lvl.levelNum);
 const questions=levelQuestions(ch,{tier:Math.min(3,1+Math.floor(3*i/sets)),questions:bank.slice(from,from+5)});
 if(!questions.length){toast('These questions could not load.');return;}
 activeChapterId=ch.id;
 drillSession={kind:'practice_set',chapterId:ch.id,setIndex:i,tier:1,title:ch.title+' · Questions '+(from+1)+'–'+Math.min(from+5,bank.length),questions,index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:false,parSec:0,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0};
 markFirstLearningAction('drill','practice_set');
 track('session_started',{mode:'practice_set',category:ch.pillar||ch.id,difficulty:2,question_count:questions.length});
 screen('drill');
 renderDrill();
}
/* Unfinished quizzes are kept in two places, so a short quiz never replaces a half-done mock. */
const SAVED_QUIZ_KEYS=['kind','chapterId','levelNum','setIndex','tier','targetKey','title','packId','questions','index','revealed','score','timed','parSec','examMode','negative','marked','qTimes','combo','hintedIndex','ruledOut','sid'];
const quizSlot=ds=>ds.kind==='placement_pack'?'mock':'quiz';
const answeredCount=ds=>ds.answers.filter(x=>Number.isInteger(x)).length;
function keepQuiz(){
 const ds=drillSession;
 if(!ds||ds.finished||ds.preview||['single','daily_question'].includes(ds.kind)||!answeredCount(ds)||(ds.kind==='placement_pack'&&!mockAccess(ds.packId)))return;
 ds.sid??=Date.now().toString(36)+hash(ds.title+ds.questions[0].q).toString(36);
 const out=Object.fromEntries(SAVED_QUIZ_KEYS.filter(k=>ds[k]!==undefined).map(k=>[k,ds[k]]));
 out.answers=ds.questions.map((_,i)=>Number.isInteger(ds.answers[i])?ds.answers[i]:-1);
 out.elapsed=Math.max(0,Date.now()-(ds.startTime||Date.now()));
 out.savedAt=Date.now();
 state.savedQuiz={...(state.savedQuiz||{}),[quizSlot(ds)]:out};
}
function dropSavedQuiz(slot,sid=null){
 const kept=state.savedQuiz?.[slot];
 if(kept&&(!sid||kept.sid===sid)){state.savedQuiz={...state.savedQuiz};delete state.savedQuiz[slot];}
}
function savedQuizInfo(slot){
 const kept=state.savedQuiz?.[slot];
 if(!kept)return null;
 const usable=Array.isArray(kept.questions)&&kept.questions.length&&kept.questions.every(q=>validateRuntimeQuestion(q,'saved'))&&(!kept.chapterId||curriculum(state.player).some(c=>c.id===kept.chapterId))&&(slot!=='mock'||mockById(kept.packId));
 return usable?{kept,done:kept.answers.filter(x=>x>=0).length,total:kept.questions.length}:null;
}
function resumeQuiz(slot){
 const info=savedQuizInfo(slot);
 if(!info){dropSavedQuiz(slot);save('saved_quiz_removed');toast('That quiz is no longer available.');return home();}
 const {elapsed=0,savedAt,answers,...rest}=structuredClone(info.kept);
 drillSession={...rest,answers:answers.map(x=>x>=0?x:undefined),qTimes:rest.qTimes||[],finished:false,starsEarned:0,totalSec:0,startTime:Date.now()-elapsed,qStart:Date.now()};
 if(!drillSession.examMode)while(drillSession.answers.length&&drillSession.answers.at(-1)===undefined)drillSession.answers.pop();
 if(rest.chapterId)activeChapterId=rest.chapterId;
 screen('drill');renderDrill();
}
/* A row for Home and the mock page. */
function savedQuizRows(slots=['mock','quiz']){
 return slots.map(slot=>{
  const info=savedQuizInfo(slot);
  if(!info)return '';
  return '<div class="savedQuiz"><button class="homeAlt" data-act="resumeQuiz:'+slot+'">'+icon('clock')+'<span class="homeTileCopy"><small>'+(slot==='mock'?'Unfinished mock':'Unfinished quiz')+'</small><strong>'+esc(info.kept.title)+'</strong></span><span class="homeAltNote">'+info.done+' / '+info.total+'</span>'+icon('right')+'</button><button class="iconBtn" data-act="discardQuiz:'+slot+'" aria-label="Remove unfinished '+esc(info.kept.title)+'" title="Remove">'+icon('trash')+'</button></div>';
 }).join('');
}
const drillBackAction=()=>drillSession?.kind==='placement_pack'?'placementHub':drillSession?.kind==='single'?'search':drillSession?.kind==='daily_question'?'home':PRACTICE_KINDS.includes(drillSession?.kind)||!drillSession?.chapterId?hub:'chapter:'+drillSession.chapterId;
/* Leaving mid-quiz keeps the answers, but a stray tap on Back should not end it. */
function confirmLeaveDrill(){
 const ds=drillSession;
 if(page!=='drill'||!ds||ds.finished||['single','daily_question'].includes(ds.kind)||!answeredCount(ds)||dialog.open||main.querySelector?.('.placementUnlockBar'))return false;
 const canKeep=ds.kind!=='placement_pack'||mockAccess(ds.packId);
 modal('Leave this '+(quizSlot(ds)==='mock'?'mock':'quiz')+'?','<p>You have answered '+answeredCount(ds)+' of '+ds.questions.length+'. '+(canKeep?'Come back to it any time from Home.':'This preview is not saved, so leaving clears your answers.')+'</p>',btn('resume','Keep going','','primary')+btn('leaveDrill',canKeep?'Save and leave':'Leave'));
 return true;
}
function startDrill(id,tier=1){
 if(!curriculum(state.player).some(ch=>ch.id===id)) return learnHub();
 const ch=chapterById(id),t=[1,2,3].includes(Number(tier))?Number(tier):1,apt=ensureAptitudeState(state);
 if(!isLevelUnlocked(state,ch.id,t)){toast('Pass Level '+(t-1)+' (at least 3/5) to unlock Level '+t+'.');return;}
 activeChapterId=ch.id;
 const prev=apt.levels[levelKey(ch.id,t)];
 const attempts=prev?.attempts||(t===1?apt.drills[ch.id]?.attempts||0:0);
 const rawQs=buildLevelDrill(ch.id,t,attempts,state);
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
 const questions=buildChapterQuiz(id,randomSeed(),state).filter(q=>validateRuntimeQuestion(q,id));
 if(!questions.length){toast('No quiz questions available for this chapter.');return;}
 drillSession={kind:'assessment',chapterId:id,title:ch.title+' · Chapter quiz',questions,index:0,answers:[],revealed:false,finished:false,score:0,timed:false,startTime:Date.now(),qStart:Date.now(),qTimes:[]};
 markFirstLearningAction('quiz','assessment');
 track('session_started',{mode:'assessment',category:ch.pillar||id,difficulty:2,question_count:questions.length});
 screen('drill');renderDrill();
}
function startMixedQuiz(){
 const questions=smartSet(state,curriculum(state.player),{count:10,seed:randomSeed()}).filter(q=>validateRuntimeQuestion(q,'mixed'));
 if(!questions.length) return learnHub();
 drillSession={kind:'mixed',chapterId:null,tier:2,title:quizName(state.player),questions,index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:false,parSec:0,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0};
 markFirstLearningAction('quiz','mixed');
 track('session_started',{mode:'mixed',category:'all',difficulty:2,question_count:questions.length});
 screen('drill');
 renderDrill();
}
function startWeakDrill(targetKey=null){
 const chapters=curriculum(state.player);
 const weak=getWeakTopics(state,chapters,{limit:5,category:'aptitude'});
 const questions=buildWeakTopicDrill(state,chapters,targetKey||null,randomSeed());
 if(!questions.length){toast('Answer a few questions first, then we can find your weak topics.');return;}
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
 if(!questions.length){toast('Nothing to review right now.');return;}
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
let playPrice='';
const packPrice=()=>esc(playPrice||appConfig.placementPackPrice||'₹99');
const productId=()=>appConfig.placementPackProductId||'placement_pack_pro';
/* A reward ad is offered only when one can really be shown now. */
const rewardAdReady=kind=>isRewardedAdAvailable(adUnits[kind]())&&globalThis.navigator?.onLine!==false&&!state.adsRemoved&&rewardAdsLeft(state,dateKey())>0;
const mockLocked=ds=>ds?.kind==='placement_pack'&&!ds.unlocked&&!mockAccess(ds.packId);
function placementUnlockBarHtml(mock,{isResults=false}={}){
 const ad=rewardAdReady('mock'),buy=packOnSale(),live=!isResults&&drillSession&&!drillSession.finished;
 const title=isResults?'Open the full mock to see every answer':'That was the free preview';
 const note=buy?(ad?'Get every mock with the Exam Pack, or watch one ad to take this mock once.':'Get every mock with the Exam Pack.'):ad?'Watch one ad to take the full mock once.':'The full mock is not open yet. Your score for the preview is ready.';
 const acts=(buy?btn('buyPlacementPro','Get the Exam Pack · '+packPrice(),'award','primary'):'')+(ad?btn('unlockPackAd:'+esc(mock.id),'Watch an ad, take it once','play',buy?'secondary':'primary'):'')+(live?btn('finishPlacementPreview','See preview score','',buy||ad?'subtle':'primary'):'');
 return '<section class="placementUnlockBar" role="region" aria-label="Unlock this mock"><h2>'+title+'</h2><p class="muted">'+note+'</p>'+(acts?'<div class="placementUnlockActions">'+acts+'</div>':'')+'</section>';
}
function examPackOffer(){
 const points=[['award','Every mock test','All exams and all companies, timed, with worked answers'],['bulb',appConfig.examPackHints+' hints a day','Instead of '+appConfig.freeHints],['save','Pay once','Works offline after you buy. No monthly payment']];
 modal('Exam Pack','<ul class="offerList">'+points.map(([ic,t,n])=>'<li>'+icon(ic)+'<span class="homeTileCopy"><strong>'+t+'</strong><small>'+n+'</small></span></li>').join('')+'</ul>',btn('confirmPlacementPro','Buy for '+packPrice(),'','primary')+btn('restorePurchases','Restore purchase')+btn('resume','Not now','','subtle'));
}
const isAdultPlan=()=>!!learningPath(state.player||{})&&!state.player?.schoolClass;
function packUnlocked(message){
 unlockPlacementPro(state);grantDailyHints(true);save('exam_pack_unlocked');
 if(dialog.open)dialog.close();
 toast(message);
 if(page==='home')home();else if(page==='placement')placementHub();else if(page==='drill'&&!isPaper(drillSession))renderDrill();else if(page==='settings')settings();
}
/* Google Play no longer lists the purchase: it was refunded, or this phone now uses another Google account. */
function packRemoved(){
 packOwned=false;
 for(const p of Object.values(state.profiles?.list||{}))lockPlacementPro(p);
 lockPlacementPro(state);save('exam_pack_removed');
 toast('The Exam Pack is not on this Google account any more. If you bought it with another account, switch to that one in Google Play.');
 if(page==='home'&&!dialog.open)home();else if(page==='placement'&&!dialog.open)placementHub();else if(page==='settings'&&!dialog.open)settings();
}
/* Picks up a purchase made on another phone, a payment that finished later or a refund, and the real price. */
let lastStoreCheck=0;
function checkStore(){
 if(!packOnSale()||globalThis.navigator?.onLine===false||Date.now()-lastStoreCheck<600000)return;
 lastStoreCheck=Date.now();
 readPackPrice({productId:productId()}).then(price=>{if(price)playPrice=price;
  if(page==='placement'&&!dialog.open)placementHub();
  // On Home only the card changes, so an open menu or the tour is not disturbed.
  const card=page==='home'&&main.querySelector?.('.homePage>.packOffer');
  if(card)card.outerHTML=packOfferCard();
 });
 if(asyncLocks.has('placementBilling'))return;
 asyncLocks.add('placementBilling');
 restorePlacementPro({productId:productId()}).then(r=>{
  if(r.restored){if(!state.placementPro)packUnlocked('Your Exam Pack is active.');return;}
  // No answer from Google Play is not a refund: a buyer who is offline keeps the pack.
  if(!state.placementPro||r.offline||r.unavailable||r.error)return;
  // Never lock a mock that is being taken; look again when the learner is back.
  if(page==='drill'&&drillSession?.kind==='placement_pack'&&!drillSession.finished){lastStoreCheck=0;return;}
  packRemoved();
 }).finally(()=>asyncLocks.delete('placementBilling'));
}
const mockById=id=>placementPackById(id)||examMockById(id,state.player);
const mockAccess=id=>mockIsOpen(state,id);
function mockRow(m,no){
 const best=state.placementProgress?.[m.id],open=mockAccess(m.id);
 const facts=[m.questionCount+' questions',Math.round(m.parSec/60)+' min',m.difficulty||''].filter(Boolean).join(' · ');
 const end=best?.attempts?'<span class="mockBest">'+best.bestPct+'%<small>best</small></span>':open?'':'<span class="mockLock">'+icon('lock')+'2 free</span>';
 return '<li><button class="mockRow" data-act="startPlacement:'+esc(m.id)+'"><span class="levelMark" aria-hidden="true">'+(best?.attempts?icon('check'):no)+'</span><span class="homeTileCopy"><strong>'+esc(m.title)+'</strong><small>'+esc(facts)+'</small></span>'+end+icon('right')+'</button></li>';
}
const mockList=mocks=>'<ol class="mockList">'+mocks.map((m,i)=>mockRow(m,i+1)).join('')+'</ol>';
function mockSection(title,note,mocks){
 return mocks.length?'<section class="mockGroup"><div><h2 class="homeH2">'+esc(title)+'</h2>'+(note?'<p class="muted">'+esc(note)+'</p>':'')+'</div>'+mockList(mocks)+'</section>':'';
}
/* The offer card on Home and Mock tests. Only adults who can really buy, and have not bought, see it. */
function packOfferCard(){
 if(!isAdultPlan()||!packOnSale()||state.placementPro)return '';
 return '<section class="packOffer" aria-label="Exam Pack"><span class="homeTileCopy"><strong>Exam Pack</strong><small>Every mock test and '+appConfig.examPackHints+' hints a day. Pay once.</small></span><button class="primary" data-act="buyPlacementPro" aria-label="Exam Pack, '+packPrice()+'. See what you get">'+packPrice()+'</button></section>';
}
function placementContentHtml(){
 const {plan,official=[],original=[]}=examMocks(state.player),placement=state.player?.prepGoal==='placement',adult=!state.player?.schoolClass;
 const adReady=isRewardedAdAvailable(adUnits.mock())&&!state.adsRemoved,onSale=packOnSale();
 const seg=(act,on,label)=>'<button class="'+(on?'on':'')+'" data-act="'+act+'" aria-pressed="'+on+'">'+label+'</button>';
 const mode='<section class="mockMode" aria-label="How to take the test"><div class="seg" role="group" aria-label="Test mode">'+seg('setPlacementMode:exam',placementExamMode,'Exam mode')+seg('setPlacementMode:study',!placementExamMode,'Study mode')+'</div><p>'+(placementExamMode?'Timed. Skip, go back, mark questions and change answers. Answers are shown after you submit.':'See the answer and the method after each question.')+'</p>'
  +(placementExamMode?'<div class="mockPenalty"><span id="penaltyLabel">Wrong answers</span><div class="seg" role="group" aria-labelledby="penaltyLabel">'+[['0','No penalty'],['1','−¼ mark'],['2','−⅓ mark']].map(([k,l])=>seg('mockPenalty:'+k,mockPenalty===[0,.25,1/3][k],l)).join('')+'</div></div>':'')+'</section>';
 const locked=placementPacksFor(state.player?.prepTrack).some(p=>!mockAccess(p.id));
 const companyNote='Written by us to match each test’s pattern. These are not official papers. '+(!locked?'':adReady||onSale?'The first 2 questions of each mock are free.':'The TCS sample is complete. The others show 2 questions for now.');
 const companies=adult?mockSection('Company mocks',companyNote,placementPacksFor(state.player?.prepTrack)):'';
 const originalSec=adult?mockSection('Subject and chapter tests','Every attempt brings new questions.',original):'';
 const officialSec=adult?mockSection('Exam patterns','The real section counts, time and marking, with our own questions. A new paper every time.',official):'';
 const unlock=packOfferCard();
 const planNote=adult?'A mix of every topic in your lessons.':'A mix of every topic in your class lessons.';
 return savedQuizRows(['mock'])+mode+unlock+mockSection(state.player?.schoolClass?'Class '+state.player.schoolClass+' practice tests':'Your study plan',planNote,plan)+(placement?companies:'')+officialSec+originalSec+(placement?'':companies);
}
let searchText='',pendingBackup=null;
let accountDemoState={tab:'plans',authMode:'login',demoUser:null};
let searchIndex=null;
/* Everything in the learner's plan: topics, formulas, then questions. Built on first use. */
function searchData(){
 const chapters=studyOrder(curriculum(state.player)),adult=!state.player?.schoolClass,key=(adult?'a:':'s:')+chapters.map(c=>c.id).join();
 if(searchIndex?.key===key)return searchIndex;
 const seen=new Set(),low=(...t)=>t.join(' ').toLowerCase(),chapMap=new Map(chapters.map(c=>[c.id,c]));
 const extraFormulas=adult?FORMULA_SHEETS.map(fs=>{const target=chapMap.get(fs.chapter)||chapterById(fs.chapter);if(!target)return [];return fs.entries.map(e=>({ch:target,f:{name:e.name,expr:e.expr,note:e.tip},text:low(fs.title,e.name,e.expr,e.tip)}));}).flat():[];
 const extraQuestions=adult?originalQuestions.filter(q=>validateRuntimeQuestion(q,q.chapter)&&!seen.has(q.q)&&seen.add(q.q)).map(q=>({ch:chapMap.get(q.chapter)||{id:q.chapter,title:q.topic},q,text:low(q.q,q.topic||'',q.chapter||'')})):[];
 searchIndex={key,
  topics:chapters.map(ch=>({ch,text:low(ch.title,ch.subtitle,ch.keyIdea||'')})),
  formulas:[...chapters.flatMap(ch=>ch.formulas.map(f=>({ch,f,text:low(f.name,f.expr,f.note)}))),...extraFormulas],
  questions:[...extraQuestions,...chapters.flatMap(ch=>[...Object.values(ch.levels||{}).flat(),...(ch.originals||ch.bank||[])].filter(q=>validateRuntimeQuestion(q,ch.id)&&!seen.has(q.q)&&seen.add(q.q)).map(q=>({ch,q,text:low(q.q,q.topic||'')})))]};
 return searchIndex;
}
function searchHits(){
 const terms=searchText.trim().toLowerCase().split(/\s+/).filter(Boolean),data=searchData();
 if(!terms.length||terms.join('').length<2)return null;
 const find=list=>list.filter(x=>terms.every(t=>x.text.includes(t)));
 return {topics:find(data.topics),formulas:find(data.formulas),questions:find(data.questions)};
}
function searchResultsHtml(){
 const hits=searchHits();
 if(!hits){
  const some=searchData().topics.slice(0,8);
  return '<section class="searchGroup"><h2 class="homeH2">Topics in your plan</h2><div class="searchChips">'+some.map(({ch})=>'<button class="secondary compactBtn" data-act="chapter:'+ch.id+'">'+esc(ch.title)+'</button>').join('')+'</div></section>';
 }
 const {topics,formulas,questions}=hits,n=topics.length+formulas.length+questions.length;
 if(!n)return '<section class="searchEmpty"><p><strong>Nothing found for “'+esc(searchText.trim())+'”.</strong></p><p class="muted">Try one word, such as “ratio” or “train”.</p></section>';
 const group=(title,count,shown,html)=>count?'<section class="searchGroup"><div class="spread"><h2 class="homeH2">'+title+'</h2><span class="meta">'+(count>shown?'First '+shown+' of '+count:count)+'</span></div><ul class="mockList">'+html+'</ul></section>':'';
 return '<p class="srOnly" role="status">'+n+' results</p>'
  +group('Topics',topics.length,6,topics.slice(0,6).map(({ch})=>'<li><button class="mockRow" data-act="chapter:'+ch.id+'">'+icon('book')+'<span class="homeTileCopy"><strong>'+esc(ch.title)+'</strong><small>'+esc(ch.subtitle)+'</small></span>'+icon('right')+'</button></li>').join(''))
  +group('Formulas',formulas.length,8,formulas.slice(0,8).map(({ch,f})=>'<li><button class="mockRow searchFormula" data-act="chapter:'+ch.id+'"><span class="homeTileCopy"><strong>'+esc(f.name)+'</strong><code>'+esc(f.expr)+'</code><small>'+esc(ch.title)+'</small></span>'+icon('right')+'</button></li>').join(''))
  +group('Questions',questions.length,20,questions.slice(0,20).map(({ch,q},i)=>'<li><button class="mockRow" data-act="searchTry:'+i+'"><span class="homeTileCopy"><span class="searchQ">'+esc(q.q)+'</span><small>'+esc(ch.title)+'</small></span>'+icon('right')+'</button></li>').join(''));
}
function searchPage(){
 const fresh=page!=='search';
 screen('search');game=null;returnGame=null;drillSession=null;
 main.innerHTML='<div class="learnPage searchPage '+consumeViewAnim()+'"><h1 class="pageTitle">Search</h1><label class="searchBox">'+icon('search')+'<span class="srOnly">Search topics, formulas and questions</span><input id="searchInput" type="search" autocomplete="off" enterkeyhint="search" placeholder="Topic, formula or question" value="'+esc(searchText)+'"></label><div id="searchResults">'+searchResultsHtml()+'</div></div>';
 if(fresh&&!searchText)main.querySelector?.('#searchInput')?.focus();
}
function searchTry(i){
 const hit=searchHits()?.questions[i];
 if(!hit)return;
 drillSession={kind:'single',chapterId:null,tier:1,title:'Practice question',questions:[{...hit.q,chapterId:hit.ch.id,topicTitle:hit.ch.title}],index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:false,parSec:0,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0};
 screen('drill');renderDrill();
}
let searchTimer=0;
document.addEventListener('input',ev=>{
 if(page!=='search'||ev.target.id!=='searchInput')return;
 searchText=ev.target.value.slice(0,80);
 clearTimeout(searchTimer);
 searchTimer=setTimeout(()=>{const box=$('#searchResults');if(page==='search'&&box)box.innerHTML=searchResultsHtml();},120);
});
function placementHub(){
 screen('placement');game=null;returnGame=null;drillSession=null;
 const done=Object.values(state.placementProgress||{}).filter(p=>p.attempts>0).length;
 main.innerHTML='<div class="learnPage mockPage '+consumeViewAnim()+'"><div class="aptHead"><h1 class="pageTitle">Mock tests</h1><span class="meta">'+(done?done+' taken':'Full-length practice')+'</span></div>'+placementContentHtml()+'</div>';
}
function startPlacement(packId){
 const company=!!placementPackById(packId);
 const built=company?buildPlacementDrill(packId,{state}):buildExamMock(packId,state.player,{state,seed:randomSeed()});
 if(!built||!built.questions.length){toast('This mock is not available.');return;}
 const {pack,questions}=built,title=!company&&pack.kind==='plan'?pack.title+' · '+pack.company:pack.title;
 // A two-question preview has nothing to submit, so it always uses study mode.
 const exam=placementExamMode&&mockAccess(pack.id);
 const useOfficialMarking=typeof pack.negativeMarks==='number';
 drillSession={kind:'placement_pack',packId:pack.id,chapterId:null,tier:2,title,questions,index:0,answers:[],marked:[],revealed:false,finished:false,score:0,starsEarned:0,timed:pack.timed,parSec:pack.parSec,examMode:exam,positiveMarks:typeof pack.positiveMarks==='number'?pack.positiveMarks:1,negative:exam?(useOfficialMarking?pack.negativeMarks:mockPenalty):0,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0,showSolutionGate:false};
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
  if(isPaper(ds)&&Date.now()-ds.startTime>=ds.parSec*1000){if(dialog.open)dialog.close();submitPaper(true);}
 };
 drillTimerId=setInterval(update,1000);
}
/* Topic stats and the review list learn from one answered question. */
function recordAnswer(ds,i,elapsedMs){
 const q=ds.questions[i],choiceIdx=ds.answers[i],correct=choiceIdx===q.ans;
 markAsked(state,q);
 const chId=q.chapterId||ds.chapterId;
 const chObj=chId?chapterById(chId):null;
 const topicLabel=q.topicTitle||q.topic||chObj?.title||'General';
 const topicKey=q.topicKey||(chId?'ch:'+chId:'topic:'+topicLabel);
 recordTopicAttempt(state,{topicKey,label:topicLabel,category:'aptitude',isCorrect:correct,timeSpentMs:elapsedMs,tier:q.tier||ds.tier||1});
 if(ds.kind==='review_queue'){
  const res=resolveReviewedQuestion(state,q.reviewKey||q,correct);
  if(res.removed)ds.resolvedCount=(ds.resolvedCount||0)+1;
 }else if(!correct){
  enqueueMissedQuestion(state,q,{chapterId:chId,tier:q.tier||ds.tier||1,sourceType:ds.kind,topic:topicLabel,wrongIdx:choiceIdx});
 }
 track('question_answered',{question_id:questionKey(q),topic:topicLabel,difficulty:ds.tier||1,is_correct:correct,time_spent_ms:elapsedMs,mode:ds.kind});
}
const isPaper=ds=>!!(ds&&ds.examMode&&!ds.finished);
function paperTime(ds){
 const now=Date.now();
 ds.qTimes[ds.index]=(ds.qTimes[ds.index]||0)+Math.max(0,Math.round((now-(ds.qStart||now))/1000));
 ds.qStart=now;
}
function paperGo(i){
 const ds=drillSession;
 if(!isPaper(ds)||!Number.isInteger(i)||i<0||i>=ds.questions.length)return;
 paperTime(ds);
 ds.index=i;ds.listOpen=false;
 keepQuiz();save('paper_move');renderDrill();
 window.scrollTo(0,0);
}
function confirmSubmitPaper(){
 const ds=drillSession;
 if(!isPaper(ds))return;
 const total=ds.questions.length,done=answeredCount(ds),marked=ds.questions.filter((_,i)=>ds.marked?.[i]).length;
 modal('Submit this mock?','<div class="paperTotals"><div><strong>'+done+'</strong><small>Answered</small></div><div><strong>'+(total-done)+'</strong><small>Not answered</small></div><div><strong>'+marked+'</strong><small>Marked</small></div></div><p>'+(done<total?'You can still go back to the questions you left.':'You answered every question.')+' Answers are final once you submit.</p>',btn('paperSubmitDo','Submit','','primary')+btn('resume','Go back'));
}
function submitPaper(timeUp=false){
 const ds=drillSession;
 if(!isPaper(ds))return;
 paperTime(ds);
 ds.questions.forEach((q,i)=>{
  if(!Number.isInteger(ds.answers[i]))return;
  recordAnswer(ds,i,(ds.qTimes[i]||1)*1000);
  if(ds.answers[i]===q.ans)ds.score++;
 });
 const wrong=answeredCount(ds)-ds.score;
 const pos=typeof ds.positiveMarks==='number'?ds.positiveMarks:1;
 if(ds.negative||pos!==1)ds.marks=Math.round((ds.score*pos-wrong*(ds.negative||0))*100)/100;
 finishDrillSession();
 if(timeUp)toast('Time is up. Your answers were submitted.');
}
function answerDrill(choiceIdx){
 const ds=drillSession;
 if(!ds||ds.finished||ds.revealed||!Number.isInteger(choiceIdx)||(ds.hintedIndex===ds.index&&choiceIdx===ds.ruledOut))return;
 const q=ds.questions[ds.index];
 if(!q||choiceIdx<0||choiceIdx>=q.choices.length)return;
 const elapsedMs=Math.max(200,Date.now()-(ds.qStart||Date.now()));
 // In an exam an answer can be changed until the paper is submitted, so nothing is scored yet.
 if(isPaper(ds)){ds.answers[ds.index]=choiceIdx;keepQuiz();save('paper_answer');renderDrill();return;}
 ds.qTimes[ds.index]=Math.max(1,Math.round(elapsedMs/1000));
 ds.answers[ds.index]=choiceIdx;
 recordAnswer(ds,ds.index,elapsedMs);
 const correct=choiceIdx===q.ans;
 if(ds.kind==='daily_question')markDailyQuestion(correct);
 ds.revealed=true;
 if(correct){ds.score++;ds.combo=(ds.combo||0)+1;sfxCue(ds.combo>=2?'streak':'correct',ds.combo);}
 else{ds.combo=0;sfxCue('wrong');}
 keepQuiz();
 save('question_answered');
 renderDrill();
}
let dailyCache=null;
function dailyQuestions(){const list=curriculum(state.player),key=list.map(ch=>ch.id).join();if(dailyCache?.key!==key)dailyCache={key,list:dailyPool(list)};return dailyCache.list}
/* The day's question from the home screen widget. Answering it keeps the streak, once a day. */
function openDailyQuestion(){
 if(needsOnboarding()){home();return}
 const pick=dailyQuestion(dailyQuestions(),dateKey());
 if(!pick){home();return}
 drillSession={kind:'daily_question',chapterId:null,tier:1,title:'Question of the day',questions:[{...pick.q,chapterId:pick.ch.id,topicTitle:pick.ch.title}],index:0,answers:[],revealed:false,finished:false,score:0,starsEarned:0,timed:false,parSec:0,startTime:Date.now(),qStart:Date.now(),qTimes:[],totalSec:0};
 screen('drill');renderDrill();
}
/* Every finished puzzle or quiz comes through here, so each kind counts the same for the streak and the daily goal. */
function countPlayedToday(){
 const today=dateKey(),{shield}=markDayPlayed(state,today);
 state.dailySolved??={};state.dailySolved[today]=(state.dailySolved[today]||0)+1;
 if(shield)shieldToast();
}
/* Steps of the day's plan. The daily puzzle has its own record. */
const stepsDone=()=>state.dayDone?.day===dateKey()?state.dayDone.done:[];
function markStep(kind){state.dayDone={day:dateKey(),done:[...new Set([...stepsDone(),kind])]}}
const shieldToast=()=>toast(SHIELD_EVERY+' days played. You earned a streak shield.');
function markDailyQuestion(correct){
 const today=dateKey();
 if(state.dailyQuestion?.day===today)return;
 state.dailyQuestion={day:today,correct};
 countPlayedToday();
 syncBadges();syncNotifications();
}
function openFromWidget(url){
 const target=String(url||'').match(/:\/\/widget\/(question|home)$/)?.[1];
 if(!target||interstitialLoading||asyncLocks.has('rewardedAd'))return;
 if(dialog.open)dialog.close();
 if(confirmLeaveDrill())return;
 leave();stopDrillTimer();
 if(target==='question')openDailyQuestion();else home();
}
function nextDrillStep(){
 const ds=drillSession;
 if(!ds||!ds.revealed||ds.finished)return;
 if(ds.kind==='single')return searchPage();
 if(ds.kind==='daily_question')return home();
 if(ds.index+1<ds.questions.length){
  ds.index++;
  // Today's set and weak-topic sets follow the learner: easier after two misses, harder after three in a row.
  if(['mixed','weak_drill'].includes(ds.kind))adaptNext(state,ds.questions,ds.index,chapterById);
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
 markStep(ds.kind==='review_queue'?'review':PRACTICE_KINDS.includes(ds.kind)?'practice':'lesson');
 if(ds.sid)dropSavedQuiz(quizSlot(ds),ds.sid);
 ds.totalSec=Math.max(1,Math.round((Date.now()-(ds.startTime||Date.now()))/1000));
 const today=dateKey(),apt=ensureAptitudeState(state);
 const prevPlayedToday=!!state.playedDays?.[today];
 const prevStreakCount=streakInfo(state.playedDays,today,state.shieldedDays).current;
 if(ds.kind==='assessment'){
  const ch=chapterById(ds.chapterId);
  apt.quizBest[ds.chapterId]=Math.max(ds.score,apt.quizBest[ds.chapterId]||0);
  recordAptitudeDrill(state,{skillId:ch.skillId,score:ds.score,total:ds.questions.length,date:today});
  countPlayedToday();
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
  save('assessment_completed');syncNotifications();nav();renderDrill();return;
 }
 ds.starsEarned=ds.kind==='topic_level'?topicLevelStars(ds.score,ds.questions.length):ds.kind==='practice_set'?0:starsForDrill(ds.score,ds.questions.length,ds.tier||1,ds.timed?ds.totalSec:0);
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
 }else if(ds.kind==='practice_set'){
  // Extra practice: it counts for the skill and the streak, not for any level.
  recordAptitudeDrill(state,{skillId:chapterById(ds.chapterId).skillId,score:ds.score,total:ds.questions.length,date:today});
 }else{
  for(let i=0;i<ds.questions.length;i++){
   const q=ds.questions[i];
   if(q.skillId)recordAptitudeDrill(state,{skillId:q.skillId,score:ds.answers[i]===q.ans?1:0,total:1,date:today});
  }
  if(ds.kind==='placement_pack'&&ds.packId){
   ds.unlocked=mockAccess(ds.packId);
   useUpAdUnlock(state,ds.packId);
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
 countPlayedToday();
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
 save('drill_completed');syncNotifications();nav();
 sfxCue('complete',ds.score>=Math.ceil(ds.questions.length*0.6));
 renderDrill();
}
function activeRoughCtx(){
 if(page==='drill'&&drillSession&&!drillSession.finished)return {ctx:drillSession,idx:drillSession.index};
 if(page==='game'&&game&&!game.finished)return {ctx:game,idx:0};
 return null;
}
/* Result: the score, one clear next step, then the answers with the missed ones first in reach. */
function renderResults(){
 const ds=drillSession,qs=ds.questions,totalQ=qs.length,ch=ds.chapterId?chapterById(ds.chapterId):null,mock=ds.kind==='placement_pack',quiz=ds.kind==='assessment';
 const pct=Math.round(100*ds.score/Math.max(1,totalQ)),avgSec=Math.max(1,Math.round((ds.totalSec||totalQ)/Math.max(1,totalQ)));
 const maxStars=ds.kind==='topic_level'?5:3,streakNow=playStreak().current,diag=computeSessionDiagnostics(ds,state,streakNow);
 const passMark=quiz?chapterPassScore:Math.ceil(totalQ*.6),skipped=qs.filter((_,i)=>!Number.isInteger(ds.answers[i])).length,wrong=totalQ-ds.score-skipped;
 const verdict=ds.kind==='topic_level'
  ?(ds.score>=3?'Level passed.':'Get 3 of '+totalQ+' right to open the next level.')
  :ds.kind==='chapter'?(ds.starsEarned?'Level passed.':'Get '+passMark+' of '+totalQ+' right to pass this level.')
  :quiz?(ds.score>=passMark?'Quiz passed.':'You need '+passMark+' of '+totalQ+' to pass this quiz.')
  :ds.kind==='review_queue'?(ds.score===totalQ?'All right. They come back in a few days, to check they stuck.':'The ones you missed stay here. The rest come back in a few days.')
  :ds.preview?'You got '+ds.score+' of the '+totalQ+' preview questions right. The full mock has '+ds.fullCount+'.'
  :ds.score===totalQ?'Every answer right.':mock?(ds.examMode?'Go through what you missed, then take the next mock.':'Go through what you missed below.'):ds.score>=passMark?'Well done. Check anything you missed below.':'Go through what you missed, then try again.';
 const stats=(mock?[['Right',ds.score],['Wrong',wrong],['Skipped',skipped],['Time',clockText(ds.totalSec)]]:[['Total time',clockText(ds.totalSec)],['Per question',clockText(avgSec)],['Missed',totalQ-ds.score]]).map(([l,v])=>'<div><strong>'+v+'</strong><small>'+l+'</small></div>').join('');
 const goal=state.player?.dailyGoal||3,today=state.dailySolved?.[dateKey()]||0;
 const pos=typeof ds.positiveMarks==='number'?ds.positiveMarks:1;
 const negTxt=ds.negative===.25?'¼':Math.abs((ds.negative||0)-1/3)<.01?'⅓':String(ds.negative);
 const marks=ds.negative?'<p class="resMarks"><strong>'+ds.marks+' marks</strong> after −'+negTxt+' for each wrong answer</p>':(pos!==1&&typeof ds.marks==='number'?'<p class="resMarks"><strong>'+ds.marks+' marks</strong> (+'+pos+' per right answer)</p>':'');
 // One main action, one alternative, and a plain way back.
 const topicLvls=ds.kind==='topic_level'&&ch?topicLevelsForChapter(ch):[],n=ds.levelNum||1;
 const nextTopic=ds.kind==='topic_level'&&ch&&n<topicLvls.length&&isTopicLevelUnlocked(state,ch.id,n+1),nextTier=ds.kind==='chapter'&&ch&&ds.tier<3&&isLevelUnlocked(state,ch.id,ds.tier+1);
 const retryAct=quiz?'chapterTest:'+ch.id:ds.kind==='topic_level'?'startTopicLevel:'+ch.id+':'+n:ds.kind==='practice_set'?'startPrepSet:'+ch.id+':'+ds.setIndex:ds.kind==='mixed'?'startMixedQuiz':ds.kind==='custom'?'startSet':ds.kind==='weak_drill'?'startWeakDrill'+(ds.targetKey?':'+ds.targetKey:''):ds.kind==='review_queue'?'startReviewDrill':ds.kind==='bookmark_drill'?'startBookmarkDrill':mock?'startPlacement:'+ds.packId:'startDrill:'+ch.id+':'+ds.tier;
 const apt=ensureAptitudeState(state),canComplete=quiz&&ds.score>=passMark&&!apt.completed[ch.id];
 const missed=totalQ-ds.score,review=diag.reviewCount&&ds.kind!=='review_queue'?['startReviewDrill','Practise what you missed','bulb']:null;
 const again=[retryAct,quiz?'Retake quiz':mock?'Take it again':['mixed','custom'].includes(ds.kind)?'New set':'Try again','restart'];
 const acts=[canComplete?['completeChapter:'+ch.id,'Mark chapter complete','check']:null,nextTopic?['startTopicLevel:'+ch.id+':'+(n+1),'Next: Level '+(n+1),'play']:nextTier?['startDrill:'+ch.id+':'+(ds.tier+1),'Next: Level '+(ds.tier+1),'play']:null,missed?review:null,ds.kind==='review_queue'&&!diag.reviewCount?null:again,review].filter(Boolean);
 const picks=acts.filter((x,i)=>acts.findIndex(y=>y[0]===x[0])===i).slice(0,2);
 const back=ch?btn('chapter:'+ch.id,'Back to chapter','','subtle'):mock?btn('placementHub','All mocks','','subtle'):btn(hub,hubName(),'','subtle');
 const packObj=mock?mockById(ds.packId):null,lockedPack=mockLocked(ds);
 const gate=lockedPack&&ds.showSolutionGate?placementUnlockBarHtml(packObj,{isResults:true}):'';
 const topicRows=[...diag.topicBreakdown].sort((x,y)=>x.accuracyPct-y.accuracyPct);
 const topicList=list=>'<div class="diagTopicList">'+list.map(t=>'<div class="diagTopicRow"><div class="grow"><span>'+esc(t.topic)+'</span><div class="progress miniProg"><i style="'+progStyle(t.accuracyPct)+'"></i></div></div><strong>'+t.correct+' / '+t.total+'</strong></div>').join('')+'</div>';
 const topics=diag.topicBreakdown.length>1||['weak_drill','review_queue'].includes(ds.kind)
  ?'<section class="resBlock"><h2>By topic</h2>'+topicList(topicRows.slice(0,5))+(topicRows.length>5?'<details><summary>All '+topicRows.length+' topics</summary>'+topicList(topicRows.slice(5))+'</details>':'')+'</section>':'';
 const filter=missed&&missed<totalQ?(ds.showAll?'all':'missed'):'all';
 const rows=qs.map((q,i)=>{
  const picked=ds.answers[i],answered=Number.isInteger(picked),ok=picked===q.ans,saved=isQuestionBookmarked(state,q);
  if(filter==='missed'&&ok)return '';
  const body=lockedPack?'<p class="muted">The worked solution opens with the full mock.</p>'+btn('unlockPlacementSolutions','See how to unlock','lock','subtle compactBtn')
   :'<p class="resAnswer">'+(ok?'':'<span>Your answer: '+(answered?esc(q.choices[picked]):'Skipped')+'</span>')+'<strong>Correct: '+esc(q.choices[q.ans])+'</strong></p>'+passageHtml(q.passage)+renderRefTable(q.table)+'<div class="drillRevExplain">'+renderMethod(q.explain)+'</div>'+(q.chapterId&&!ok&&!ch?btn('chapter:'+q.chapterId,'Open lesson: '+esc(q.topicTitle||'this topic'),'book','subtle compactBtn'):'');
  return '<li class="drillRevItem '+(ok?'ok':answered?'bad':'skip')+'"><details'+(missed===1&&!ok?' open':'')+'><summary><span class="resMark" aria-hidden="true">'+(ok?icon('check'):answered?'×':'–')+'</span><span class="resQ"><small>Question '+(i+1)+' · '+(ok?'Right':answered?'Wrong':'Skipped')+(ds.qTimes[i]?' · '+clockText(ds.qTimes[i]):'')+'</small>'+esc(q.q)+'</span></summary><div class="resBody">'+body+'</div></details><button class="iconBtn miniIconBtn '+(saved?'savedOn':'')+'" data-act="bookmarkDrillIdx:'+i+'" aria-pressed="'+saved+'" aria-label="'+(saved?'Remove bookmark for question ':'Bookmark question ')+(i+1)+'">'+icon('bookmark')+'</button></li>';
 }).join('');
 const filterBar=missed&&missed<totalQ?'<div class="seg resFilter" role="group" aria-label="Which answers to show"><button class="'+(filter==='missed'?'on':'')+'" data-act="resFilter:missed" aria-pressed="'+(filter==='missed')+'">Missed ('+missed+')</button><button class="'+(filter==='all'?'on':'')+'" data-act="resFilter:all" aria-pressed="'+(filter==='all')+'">All ('+totalQ+')</button></div>':'';
 drillRenderState={session:ds,index:ds.index,revealed:ds.revealed,finished:true};
 paintPage();
 main.innerHTML='<section class="resPage '+consumeViewAnim()+'"><div class="drillSummaryHero'+(ds.score>=passMark?' good':'')+'"><span class="eyebrow">'+esc(ds.title)+(ds.preview?' · Preview':'')+'</span><div class="scoreRow"><span class="scoreRing" style="--p:'+pct+'" aria-hidden="true"><b>'+pct+'%</b></span><h1 class="pageTitle">'+ds.score+' / '+totalQ+' <small>correct</small></h1></div>'+(ds.preview||quiz||mock||ds.kind==='practice_set'?'':'<div class="drillStars" role="img" aria-label="'+(ds.starsEarned||0)+' out of '+maxStars+' stars">'+starSpans(ds.starsEarned||0,maxStars)+'</div>')+marks+'<p class="lead">'+esc(verdict)+'</p><div class="drillStatsRow">'+stats+'</div><div class="diagStreakPill"><span>'+icon('calendar')+streakNow+'-day streak</span><span>Today '+today+' / '+goal+'</span></div><div class="resActions">'+picks.map(([act,label,ic],i)=>btn(act,label,ic,i?'secondary':'primary')).join('')+'</div>'+back+'</div><div class="sheet">'+gate+topics+'<section class="resBlock drillRevWrap"><div class="spread"><h2>Answers</h2>'+filterBar+'</div><ul class="drillRevList">'+rows+'</ul></section></div></section>';
}
/* Every question at a glance, as in the real computer-based tests. */
function paperListHtml(ds){
 const cells=ds.questions.map((_,i)=>{
  const done=Number.isInteger(ds.answers[i]),flag=!!ds.marked?.[i],here=i===ds.index;
  return '<button class="paperCell'+(done?' done':'')+(flag?' flag':'')+(here?' now':'')+'" data-act="paperGo:'+i+'"'+(here?' aria-current="step"':'')+' aria-label="Question '+(i+1)+', '+(done?'answered':'not answered')+(flag?', marked':'')+'">'+(i+1)+(flag?icon('flag'):'')+'</button>';
 }).join('');
 return '<section class="paperList" aria-label="All questions"><div class="paperCells">'+cells+'</div><p class="paperKey"><span><i class="done"></i>Answered</span><span><i></i>Not answered</span><span>'+icon('flag')+'Marked</span></p>'+btn('paperSubmit','Submit mock','check','secondary')+'</section>';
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
  renderResults();
  return;
 }
 if(ds.kind==='placement_pack'){
  const packObj=mockById(ds.packId);
  if(mockLocked(ds)&&ds.index>=PLACEMENT_FREE_PREVIEW_COUNT){
   main.innerHTML='<section class="learnPage previewEnd viewEnter"><h1 class="pageTitle">'+esc(ds.title)+'</h1><p class="muted">2 of '+totalQ+' questions done</p>'+placementUnlockBarHtml(packObj,{isResults:false})+'</section>';
   return;
  }
 }
 const q=qs[ds.index],picked=ds.answers[ds.index];
 paintPage();
 if(!validateRuntimeQuestion(q,ds.chapterId||ds.kind)){
  if(ds.index+1<totalQ){ds.index++;return renderDrill();}
  return learnHub();
 }
 const qSaved=isQuestionBookmarked(state,q),paper=isPaper(ds),last=ds.index+1>=totalQ;
 const stepCls=(drillRenderState.session===ds&&!drillRenderState.finished&&ds.index!==drillRenderState.index)?' stepNext':'';
 const sameQuestion=drillRenderState.session===ds&&drillRenderState.index===ds.index;
 const focusAct=document.activeElement?.dataset?.act||'';
 const cardAnim=consumeViewAnim();
 drillRenderState={session:ds,index:ds.index,revealed:ds.revealed,finished:false};
 const passage=passageHtml(q.passage);
 const options=optionButtons(q.choices,'drillAns',i=>paper?(i===picked?'picked':''):ds.revealed?(i===q.ans?'correct':i===picked?'wrong':'off'):ds.hintedIndex===ds.index&&i===ds.ruledOut?'out':'');
 const states=qs.map((x,i)=>{const now=i===ds.index?' now':'',a=ds.answers[i];return paper?((Number.isInteger(a)?'done':ds.marked?.[i]?'flag':'')+now).trim():((Number.isInteger(a)?(a===x.ans?'ok':'bad'):'')+now).trim()});
 const clk=ds.timed&&ds.parSec?formatDrillClock(ds):null;
 const timerHtml=clk&&(state.settings.showTimer||paper)?'<span class="drillTimerPill'+(clk.low?' low':'')+'" aria-live="off">'+esc(clk.text)+'</span>':'';
 const right=timerHtml||(ds.combo>=2?'<span class="drillComboPill" role="status">'+ds.combo+' in a row</span>':ds.answers.length?'<span class="qCount">'+ds.score+' right</span>':'');
 const topic=q.topicTitle&&!['topic_level','chapter','practice_set','assessment'].includes(ds.kind)?'<div class="qTags"><span class="qTopic">'+esc(q.topicTitle)+'</span>'+(!paper&&q.tier?'<span class="qLevel">'+['','Easy','Medium','Hard'][q.tier]+'</span>':'')+'</div>':'';
 let note='';
 if(paper)note='';
 else if(ds.revealed)note='<div class="qResult drillExplain '+(picked===q.ans?'ok':'bad')+'" role="status"><div class="qResultHead"><span class="qResultIco" aria-hidden="true">'+(picked===q.ans?icon('check'):'×')+'</span><strong>'+(picked===q.ans?'Correct':'The answer is '+letterOf(q.ans))+'</strong></div>'+(picked===q.ans?'':'<small>Saved in Review. It comes back until you know it.</small>')+'<h2>How to solve it</h2>'+renderMethod(q.explain)+'</div>';
 else if(ds.hintedIndex===ds.index)note='<p class="qNote" role="status"><strong>Hint</strong> '+esc(drillClue(q,ds.ruledOut))+'</p>';
 let foot;
 if(paper){
  const marked=!!ds.marked?.[ds.index],hasAns=Number.isInteger(picked);
  note='<div class="paperTools"><button class="subtle compactBtn'+(marked?' on':'')+'" data-act="paperMark" aria-pressed="'+marked+'">'+icon('flag')+(marked?'Marked':'Mark for later')+'</button>'+(hasAns?btn('paperClear','Clear answer','','subtle compactBtn'):'')+'<button class="subtle compactBtn'+(ds.roughOpen?' on':'')+'" data-act="toggleRoughSheet" aria-pressed="'+!!ds.roughOpen+'" aria-expanded="'+!!ds.roughOpen+'">'+icon('pen')+'Rough</button></div>'+(ds.listOpen?paperListHtml(ds):'');
  foot='<button class="secondary" data-act="paperPrev"'+(ds.index?'':' disabled')+' aria-label="Previous question">'+icon('back')+'</button><button class="secondary'+(ds.listOpen?' on':'')+'" data-act="paperList" aria-expanded="'+!!ds.listOpen+'">'+icon('grid')+'All '+totalQ+'</button>'+(last?btn('paperSubmit','Submit','check','primary'):btn('paperNext',hasAns?'Next':'Skip','right','primary'));
 }else foot=ds.revealed?saveButton('bookmarkCurQ',qSaved)+btn('drillNext',ds.kind==='single'?'Back to search':ds.kind==='daily_question'?'Done':last?'See results':'Next question',ds.kind==='single'?'search':'right','primary')
  :roughButton(ds.roughOpen)+(ds.hintedIndex===ds.index?'':btn('hint',hintButtonLabel(),'bulb'))+saveButton('bookmarkCurQ',qSaved);
 main.innerHTML='<section class="qScreen drillCard'+(ds.revealed?' over':'')+(paper?' paper':'')+(cardAnim?' '+cardAnim:'')+'"><div class="qHead"><div class="spread"><span class="qWhere">'+(ds.kind==='single'?'Practice question':ds.kind==='daily_question'?shortDate(dateKey()):'Question '+(ds.index+1)+' of '+totalQ)+'</span>'+right+'</div>'+stepStrip(states,'Question '+(ds.index+1)+' of '+totalQ)+'</div><div class="qAsk'+stepCls+'">'+topic+passage+renderRefTable(q.table)+'<h1 class="examPrompt drillQ" id="drillPrompt">'+esc(q.q)+'</h1></div><div class="examOptions'+(shortOptions(q.choices)?' short':'')+'" role="group" aria-labelledby="drillPrompt">'+options+'</div><div class="drillRoughSlot">'+roughSheetHtml(ds)+'</div><div class="drillFeedbackSlot">'+note+'</div><div class="qFoot">'+foot+'</div></section>';
 syncDrillTimer(ds);
 initRoughCanvas(main,ds,ds.index);
 if(sameQuestion&&focusAct)main.querySelector?.(ds.revealed?'.qFoot .primary':'[data-act="'+focusAct+'"]')?.focus?.({preventScroll:true});
 if(ds.revealed)main.querySelector?.('.qResult')?.scrollIntoView({block:'nearest'});
}
/* ---------- Daily puzzle and Endless ---------- */
let dailyDate=null,calBack=0,calPick='';
function configure(m,w=0,k=0){
 game=null;mode=m;dailyDate=null;calBack=0;calPick='';
 const effK=w>=0?mapMechanicForPlayer(w,k,state):k;
 setup={world:w,mechanic:effK,difficulty:state.experience==='Pro'?3:state.experience==='Intermediate'?2:1,timed:false,guided:state.settings.tutorial};
 const run=m==='endless'?state.endless?.run:null;
 if(run)setup={...setup,world:run.world,difficulty:run.difficulty,timed:run.timed};
 setupScreen();
}
const modeName=m=>({practice:'Practice',endless:'Endless',daily:'Daily puzzle',adventure:'Adventure',workout:'Daily Workout'}[m]);
/* The daily streak counts puzzles solved on their own day. */
function streak(){return streakInfo(onTimeDays(state.days),dateKey()).current}
const dailyPlan=(date=dateKey())=>dailyFor(date);
const weekday=(date,style='long')=>new Date(date+'T12:00:00Z').toLocaleDateString('en',{weekday:style,timeZone:'UTC'});
const levelsText=n=>n+(n===1?' level':' levels');
const daysText=n=>n+(n===1?' day':' days');
const starText=n=>'<span class="starRow" role="img" aria-label="'+n+' out of 3 stars">'+'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i></span>';
function dailySeed(date){const nonce=state.retryNonce?.['daily:'+date]||0;return nonce?hash(date+'/retry/'+nonce):hash(date)}
/* Building the largest grid takes a moment, so the page and the game share one copy. */
let builtDaily={key:'',puzzle:null};
function dailyBoard(plan){
 const seed=dailySeed(plan.date),key=(plan.dailyKind!=null?'d'+plan.dailyKind:'w'+plan.world+'-'+plan.mechanic+'-'+plan.level)+'/'+seed;
 if(builtDaily.key!==key){
  const puzzle=plan.dailyKind!=null
   ?dailyPuzzle(plan.dailyKind,seed)
   :fresh(plan.world,plan.mechanic,plan.level,seed,campaign,{allowExpert:true});
  builtDaily={key,puzzle};
 }
 return structuredClone(builtDaily.puzzle);
}
function miniBoard(p,plan){
 if(isLogicGrid(p)||p.rule==='lineup'){
  return '<div class="miniBoard '+esc(p.rule)+'" style="--cols:'+p.columns+'" aria-hidden="true">'+p.tiles.map((v,i)=>{
   const role=isLogicGrid(p)?tileRole(p,i):'name';
   return '<span class="'+role+(v===null?' open':'')+'">'+(v===null?'':esc(String(v).replace(/^[Σ×] /,'')))+'</span>';
  }).join('')+'</div>';
 }
 const compactOk=p.kind!=='memory'&&p.kind!=='pairs'&&p.kind!=='path'&&p.kind!=='manipulate'&&!p.gridRule&&!p.binaryRule&&p.columns>=2&&p.columns<=5&&p.tiles.length<=25&&p.tiles.every(v=>v===null||String(v).length<=4);
 if(compactOk){
  return '<div class="miniBoard compact" style="--cols:'+p.columns+'" aria-hidden="true">'+p.tiles.map(v=>'<span class="cell'+(v===null?' open':'')+'">'+(v===null?'?':esc(String(v)))+'</span>').join('')+'</div>';
 }
 const label=plan?'Day '+plan.dayNum:LEVEL_NAMES[1];
 return '<div class="miniBoardBadge" aria-hidden="true">'+icon(plan?.icon||'grid')+'<span>'+esc(label)+'</span></div>';
}
const statTiles=list=>'<ul class="playStats">'+list.map(([value,label,cls=''])=>'<li'+(cls?' class="'+cls+'"':'')+'><strong>'+value+'</strong><small>'+label+'</small></li>').join('')+'</ul>';
function dailyCalendar(){
 const month=calendarMonth(dateKey(),calBack,state.days);
 const heads=[1,2,3,4,5,6,0].map(d=>'<li><b>'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d]+'</b></li>').join('');
 const cells=month.cells.map(c=>{
  const state=c.record?(c.record.late?'solved late':'solved')+', '+c.record.stars+' of 3 stars':c.today?'today':'not solved';
  if(c.future)return '<span class="calDay future">'+c.day+'</span>';
  return '<button class="calDay'+(c.record?c.record.late?' late':' hit':'')+(c.today?' today':'')+(calPick===c.date?' picked':'')+'" data-act="calDay:'+c.date+'" aria-pressed="'+(calPick===c.date)+'" aria-label="'+weekday(c.date)+' '+shortDate(c.date)+', '+state+'">'+c.day+'<span class="calStars" aria-hidden="true">'+(c.record?'★'.repeat(c.record.stars):'')+'</span></button>';
 }).join('');
 let detail='<p class="calHint">Browse the last 12 months and play any past day. Only same-day puzzles build your streak.</p>';
 if(calPick){
  const plan=dailyFor(calPick),rec=state.days[calPick],now=calPick===dateKey();
  detail='<div class="calPick">'+icon(plan.icon)+'<span class="homeTileCopy"><strong>'+esc(plan.title)+'</strong><small>Day '+plan.dayNum+' · '+weekday(calPick,'short')+', '+shortDate(calPick)+' · '+LEVEL_NAMES[plan.level]+'</small>'+(rec?'<small>'+'★'.repeat(rec.stars)+' in '+rec.moves+' moves'+(rec.sec?', '+clockText(rec.sec):'')+(rec.late?' (caught up later)':'')+'</small>':'')+'</span>'+btn('playDay:'+calPick,rec?'Replay':now?'Play':'Catch up','play','primary')+'</div>';
 }
 const step=(act,label,ic,off)=>'<button class="iconBtn" data-act="'+act+'" aria-label="'+label+'"'+(off?' disabled':'')+'>'+icon(ic)+'</button>';
 return '<section class="dailyCalendar" aria-label="Puzzle calendar"><div class="calHead"><div><h2>'+month.title+'</h2><small class="meta">'+month.solved+' of '+month.open+' solved</small></div><div class="calNav">'+step('calMonth:1','Previous month','back',calBack>=CALENDAR_MONTHS)+step('calMonth:-1','Next month','right',!calBack)+'</div></div><ul class="calWeek">'+heads+'</ul><div class="calGrid">'+'<span class="calBlank"></span>'.repeat(month.lead)+cells+'</div><div class="calDetail" aria-live="polite">'+detail+'</div></section>';
}
function redrawCalendar(focusAct){
 const el=main.querySelector?.('.dailyCalendar');
 if(!el){setupScreen();return}
 el.outerHTML=dailyCalendar();
 const target=main.querySelector('[data-act="'+focusAct+'"]');
 (target&&!target.disabled?target:main.querySelector('.calNav button:enabled'))?.focus({preventScroll:true});
}
function dailyScreen(){
 dailyDate=null; // The main button is always today's puzzle, even after an older day was played.
 const today=dateKey(),plan=dailyPlan(),rec=state.days[today],next=dailyFor(shiftDay(today,1)),run=streakInfo(onTimeDays(state.days),today);
 const all=Object.values(state.days),perfect=all.filter(d=>d.stars===3).length;
 const result=rec?'<p class="playResult">'+starText(rec.stars)+'<span>Solved'+(rec.sec?' in '+clockText(rec.sec):'')+'</span></p>':'';
 const hero='<section class="playHero" aria-label="Today’s puzzle"><div class="playHeroMain"><span class="eyebrow">Day '+plan.dayNum+' of '+plan.totalDays+' · '+weekday(today,'short')+', '+shortDate(today)+' · '+LEVEL_NAMES[plan.level]+'</span><h2>'+esc(plan.title)+'</h2><p>'+esc(plan.sub)+'</p>'+result+'</div>'+miniBoard(dailyBoard(plan),plan)+'<div class="playHeroActions">'+btn('begin',rec?'Play again':'Play today’s puzzle','play','primary')+'</div></section>';
 const nextRow='<p class="playNext">'+icon(next.icon)+'<span><strong>'+(rec?'Next puzzle in '+untilMidnight():'Tomorrow')+'</strong><small>Day '+next.dayNum+' · '+esc(next.title)+' · '+LEVEL_NAMES[next.level]+'</small></span></p>';
 const stats=statTiles([[run.current,'day streak','warm'],[run.best,'best streak'],[all.length,'solved'],[perfect,'with 3 stars']]);
 main.innerHTML='<div class="playPage'+viewAnimClass()+'"><div class="playHead"><h1 class="pageTitle">Daily puzzle</h1><p class="lead">366 unique levels across a full year — no repeats all year long.</p></div><div class="playCols"><div class="playCol">'+hero+nextRow+stats+'</div>'+dailyCalendar()+'</div></div>';
}
const viewAnimClass=()=>{const a=consumeViewAnim();return a?' '+a:''};
/* The rounds just behind and ahead, so the next logic round is always in sight. */
function roundTrack(round){
 const start=Math.max(1,round-1);
 const next=round+((LOGIC_EVERY-round%LOGIC_EVERY)%LOGIC_EVERY);
 return '<div class="roundTrack" role="img" aria-label="Round '+round+' is next. '+(next===round?'It is a logic round.':'Round '+next+' is a logic round.')+'">'+Array.from({length:6},(_,i)=>{
  const n=start+i,cls=(n<round?'done':n===round?'now':'')+(isLogicRound(n)?' logic':'');
  return '<i class="'+cls.trim()+'">'+(n<round?icon('check'):isLogicRound(n)?icon('grid'):n)+'</i>';
 }).join('')+'</div>';
}
function endlessScreen(){
 const e=state.endless,run=e.run,relaxedOnly=state.settings.relaxedMode,timed=setup.timed&&!relaxedOnly,best=e.best[bestKey(run?run.timed:timed)];
 const level=run?runLevel(run):setup.difficulty,left=run?cleanToNext(run):0;
 const topicName=w=>w<0?'All topics':worlds[w];
 const hero='<section class="playHero endlessHero" aria-label="'+(run?'Your run':'New run')+'"><div class="playHeroMain"><span class="eyebrow">'+(run?'Your run · '+(run.timed?'Timed':'Relaxed')+' · '+topicName(run.world):'New run · '+(timed?'Timed':'Relaxed')+' · '+topicName(setup.world))+'</span><h2>Round '+(run?.round||1)+'</h2><p>'+(run?'<strong>'+run.score.toLocaleString('en')+' points</strong> · '+LEVEL_NAMES[level]+(left?'. '+left+(left===1?' clean round':' clean rounds')+' to '+LEVEL_NAMES[level+1]+'.':run.steady?' all the way.':', the top level.'):'Starts at '+LEVEL_NAMES[level]+'.')+'</p></div>'+roundTrack(run?.round||1)+'<div class="playHeroActions">'+(run?btn('endlessContinue','Continue','play','primary'):btn('begin','Start run','play','primary'))+'</div></section>';
 const stats=statTiles([[best.round,'best round','warm'],[best.score.toLocaleString('en'),'best score'],[(state.stats?.endless||0).toLocaleString('en'),'rounds solved']]);
 const seg=(act,value,label,on,off)=>'<button class="'+(on?'on':'')+'" data-act="'+act+':'+value+'" aria-pressed="'+on+'"'+(off?' disabled':'')+'>'+label+'</button>';
 const topics='<div class="topicGrid" role="group" aria-label="Topic">'+[-1,...worlds.keys()].map(w=>'<button class="topicBtn'+(setup.world===w?' on':'')+(w<0?' wide':'')+'" data-act="endlessTopic:'+w+'" aria-pressed="'+(setup.world===w)+'">'+icon(w<0?'infinity':worldIcons[w])+'<span>'+topicName(w)+'</span></button>').join('')+'</div>';
 const options='<section class="playCard" aria-label="Run options"><h2>'+(run?'Set up a new run':'Set up your run')+'</h2>'
  +'<div class="field">Pace<div class="seg twoCol">'+seg('timed',0,'Relaxed',!timed)+seg('timed',1,'Timed',timed,relaxedOnly)+'</div><p class="setupModeHint">'+(relaxedOnly?'Timed runs are off because Relaxed mode is on in Settings.':timed?'3 minutes a round. The run ends when time or tries run out.':'No clock. If you run out of tries, the round gives you a new puzzle.')+'</p></div>'
  +'<div class="field">Starting level<div class="seg threeCol">'+[1,2,3].map(n=>seg('difficulty',n,LEVEL_NAMES[n],setup.difficulty===n)).join('')+'</div></div>'
  +'<div class="field">Topic'+topics+'</div>'+(run?btn('endlessNew','Start a new run','play','secondary'):'')+'</section>';
 const how='<section class="playCard"><h2>How a run works</h2><ul class="playRules"><li>'+icon('chart')+'<span>'+(state.settings.adaptiveDifficulty?'<strong>It follows your play</strong>Three clean rounds move you up a level. Mistakes and missed rounds bring you back down.':'<strong>New runs stay at one level</strong>Turn on Adaptive difficulty in Settings to have it follow your play.')+'</span></li><li>'+icon('grid')+'<span><strong>Every third round is a logic round</strong>Skylines, lineups and number grids, worth 100 extra points.</span></li><li>'+icon('award')+'<span><strong>Clean play scores more</strong>Each round is worth 100 to 300 points, plus 50 with no hints or mistakes and more for a clean streak.</span></li></ul></section>';
 main.innerHTML='<div class="playPage'+viewAnimClass()+'"><div class="playHead"><h1 class="pageTitle">Endless</h1><p class="lead">One puzzle after another, at the level you are playing.</p></div><div class="playCols endlessCols"><div class="playCol">'+hero+stats+'</div>'+options+how+'</div></div>';
}
/* Changing an option redraws the page without losing your place on it. */
function redrawSetup(focusAct){
 const y=window.scrollY||0;
 setupScreen();
 window.scrollTo(0,y);
 main.querySelector?.('[data-act="'+focusAct+'"]')?.focus?.({preventScroll:true});
}
function setupScreen(){
 screen('setup');
 if(mode==='daily')return dailyScreen();
 if(mode==='endless')return endlessScreen();
 const setupAnim=consumeViewAnim();
 const head='<div class="setupHead"><div class="setupIco">'+icon('bulb')+'</div><div><h1 class="pageTitle">Practice</h1><p class="lead">Pick any puzzle type and practice at your own pace.</p></div></div>';
 const prMistakes=topMistakes(state,3);
 const reviewStrip=prMistakes.length?'<div class="reviewStrip"><small>Quick review · recent tricky puzzles</small><div class="mistakeChips">'+prMistakes.map(m=>'<button class="mistakeChip" data-act="reviewMistake:'+m.world+':'+m.mechanic+'">'+icon('bulb')+esc(mechanics[m.world][mapMechanicForPlayer(m.world,m.mechanic,state)])+'</button>').join('')+'</div></div>':'';
 const selWorld=Math.max(0,setup.world),allowedSel=allowedMechanicsForWorld(selWorld,state),selMech=mapMechanicForPlayer(selWorld,Math.max(0,Math.min((mechanics[selWorld]?.length||1)-1,setup.mechanic)),state);
 const mechName=mechanics[selWorld]?.[selMech]||'Mixed';
 const catName=categories[selWorld]||'Numbers';
 const mechTip='Practice '+mechName+' ('+catName+') with unlimited tries and step-by-step answers.';
 const preview='<div class="setupPreview"><div class="setupPreviewHead"><strong>'+esc(mechName)+'</strong><span>'+esc(catName)+'</span></div><p>'+esc(mechTip)+'</p></div>';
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
 main.innerHTML='<div class="setup'+(setupAnim?' '+setupAnim:'')+'">'+head+reviewStrip+'<div class="panel setupPanel"><label class="field">Category<select id="category">'+categories.map((n,i)=>'<option value="'+i+'" '+(i===setup.world?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label class="field">Puzzle mechanic<select id="mechanic">'+allowedSel.map(m=>'<option value="'+m.index+'" '+(m.index===selMech?'selected':'')+'>'+esc(m.name)+'</option>').join('')+'</select></label>'+preview+'<div class="field">Difficulty<div class="seg threeCol">'+['Beginner','Intermediate','Advanced'].map((n,i)=>btn('difficulty:'+(i+1),n,'',setup.difficulty===i+1?'on':'')).join('')+'</div></div><div class="field">Learning style<div class="seg twoCol">'+btn('guided:1','Guided practice','',setup.guided?'on':'')+btn('guided:0','Independent','',!setup.guided?'on':'')+'</div><p class="setupModeHint">'+(setup.guided?'Guided shows step-by-step hints as you play.':'Independent lets you solve without automatic hints.')+'</p></div>'+btn('begin','Start practice','play','primary')+(returnGame?btn('returnGame','Resume adventure','flag'):'')+'</div>'+practiceExtraHtml+'</div>';
}

import {pathStep,tangramView,tangramCanPlace} from './late.js';
function modal(title,body,actions){if(dialog.open)dialog.close();dialog.innerHTML='<h2 id="dialogTitle">'+title+'</h2>'+body+'<div class="actions">'+actions+'</div>';dialog.showModal()}
/* The worked picture, the goal and the controls: shown before a new puzzle type and again in the rules. */
function guideBody(g){
 const p=g.puzzle,[goal,controls]=ruleText(g);
 return '<div class="guide">'+(p.rule==='examQuestion'?'':exampleFigure(p))+'<dl class="guideText"><dt>Goal</dt><dd>'+esc(goal)+'</dd>'+(p.kind==='sequence'?'':'<dt>Controls</dt><dd>'+esc(controls)+'</dd>')+'</dl></div>';
}
function introExample(){
 return '<div class="guide"><p>Find the missing number. In this example each step adds 2.</p><div class="miniSequence" aria-label="Example sequence: 2, missing number, 6"><b>2</b><b class="missing">?</b><b>6</b></div><p>Tap the number that fits the question mark.</p><div class="actions">'+[3,4,5].map(n=>btn('example:'+n,String(n),'','choice')).join('')+'</div><p id="demoFeedback" role="status"></p></div>';
}
function openExpert(seed=randomSeed()){
 mode='endless';setup.timed=false;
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
 const run=game.inRun?state.endless.run:null;
 if(run){game.errors=run.errors;game.elapsed=run.elapsed}
 markFirstLearningAction('puzzle',m);
 track('session_started',{mode:m,category:categories[entry.world]||'mixed',difficulty:entry.difficulty||1,question_count:1});
 if(main.dataset)main.dataset.gameSig='';
 screen('game');renderGame();const tutorialKey=entry.puzzle.rule==='crossSums'?'expert-cross-sums':isLogicGrid(entry.puzzle)?'grid-'+entry.puzzle.rule:entry.world+'/'+entry.mechanic;
 if(game.guided||(state.settings.tutorial&&!state.seen[tutorialKey]&&entry.puzzle.rule!=='examQuestion')){pauseClock();state.seen[tutorialKey]=true;save('tutorial_seen');modal('How to play '+esc(entry.puzzle.title),entry.id===1&&entry.puzzle.rule!=='examQuestion'?introExample():guideBody(game),(game.guided||entry.id===1?btn('tutorialStart',game.guided?'Show first step':'Start level','play','primary')+btn('resume','Skip'):btn('resume','Start level','play','primary')))}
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
  syncBook(state);
  const custom=levelOpen(id)&&questionLevel(id,state,{replay:true});
  if(custom){state.last=id;save('select_level');startGame('adventure',custom);return}
  if(!campaign.length&&!campaignLoadFailed){
   if(main&&!game)main.innerHTML='<section class="panel loadingCard"><h2>Loading puzzle…</h2><p class="muted">Preparing offline campaign dataset.</p></section>';
   await campaignReady;
  }
  if(page!==origin&&page!=='home'&&page!=='worlds')return;
  if(!campaign.length){
   if(main)main.innerHTML='<section class="panel emptyStudy"><h2>Campaign levels unavailable</h2><p class="muted">Offline campaign data could not load. Check connection or retry below.</p><div class="actions">'+btn('retryCampaign','Retry loading','restart','primary')+btn('home','Back home','home','secondary')+'</div></section>';
   toast('Levels could not load. Try again.');
   return;
  }
  if(!levelOpen(id))return;
  state.last=id;save('select_level');
  const nonce=state.retryNonce?.[String(id)]||0;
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
/* What the current round of a run is. A type that fails to build is skipped with a new seed. */
function endlessEntry(run){
 const types=worlds.map((_,w)=>allowedMechanicsForWorld(w,state).map(m=>m.index)),focus=analyzeDna(state).focusArea;
 const weakWorlds=focus?.stat?.solved>=3?focus.worlds:[];
 for(let attempt=0;attempt<6;attempt++){
  const pick=pickRound(run,{types,weakWorlds}),base={difficulty:pick.level,seed:run.seed,round:run.round,inRun:true};
  try{
   if(pick.logic)return {...base,world:ENDLESS_WORLDS[pick.logic-1],mechanic:'endless-'+(pick.logic-1),puzzle:endlessSpecial(pick.logic,run.seed)};
   return {...base,world:pick.world,mechanic:pick.mechanic,puzzle:fresh(pick.world,pick.mechanic,pick.level,run.seed,campaign,{allowExpert:true})};
  }catch{run.seed=randomSeed()}
 }
 throw Error('No puzzle for this round');
}
function begin(keepRun=false){
 try{
  if(mode==='daily'){
   const plan=dailyPlan(dailyDate||dateKey());
   startGame(mode,{world:plan.w,mechanic:plan.k,difficulty:plan.d,date:plan.date,seed:dailySeed(plan.date),puzzle:dailyBoard(plan)});
  }else if(mode==='endless'){
   const e=state.endless;
   if(!keepRun||!e.run)e.run=newRun({...setup,timed:setup.timed&&!state.settings.relaxedMode,steady:!state.settings.adaptiveDifficulty},randomSeed());
   const run=e.run,entry=endlessEntry(run);
   setup={...setup,world:run.world,difficulty:run.difficulty,timed:run.timed};
   save('endless_round');
   startGame(mode,entry);
  }else{
   const seed=randomSeed(),w=setup.world<0?seed%12:setup.world,k=mapMechanicForPlayer(w,mode==='practice'?setup.mechanic:hash(seed+'type')%mechanics[w].length,state),d=setup.difficulty;
   startGame(mode,{world:w,mechanic:k,difficulty:d,puzzle:fresh(w,k,d,seed,campaign,{allowExpert:true}),seed});
  }
 }catch{toast('This puzzle could not load. Try another one.')}
}
/* Mistakes and time used stay with the round, so leaving and coming back is not a way out of them. */
function keepRound(){
 const run=state.endless?.run;
 if(!game?.inRun||game.finished||!run||run.round!==game.round)return;
 run.errors=game.errors;
 run.elapsed=run.timed?Math.min(ROUND_SECONDS*1000,Math.round(computeElapsed(game))):0;
}
/* A timed run ends when time or tries run out. */
function endRun(title){
 const e=state.endless,run=e.run,before=e.best[bestKey(run.timed)].round;
 keepBest(e,run);
 const cleared=run.round-1,record=cleared>before&&before>0;
 e.run=null;game.finished=true;game.paused=true;game.hint='';state.session=null;save('endless_over');syncWakeLock();renderGame();
 modal(title,'<div class="win"><p class="runScore"><strong>'+run.score.toLocaleString('en')+'</strong><span>points</span></p><p class="winFacts">'+cleared+(cleared===1?' round':' rounds')+' cleared · best '+e.best.timed.round+'</p>'+(record?'<p class="winNote">Your longest timed run so far.</p>':'')+'<details class="conceptNote"><summary>How to solve this one</summary>'+renderMethod(game.puzzle.explanation)+'</details></div>',btn('begin','New run','play','primary')+btn('quitGame','Done'));
}
function elapsed(){return computeElapsed(game)}
function persist(){keepRound();if(state.session){state.session=null;save()}}
function pauseClock(){if(!game||game.paused||game.finished)return;game.elapsed=elapsed();game.paused=true;flashes++;game.flash=-1;game.busy=false;game.board.open=[];syncWakeLock();persist()}
function resumeClock(){if(game?.paused){game.paused=false;game.start=Date.now();syncWakeLock()}}
function activateBoard(){if(game?.puzzle.kind==='memory'&&!game.board.route.length)demonstrate();else renderGame()}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function demonstrate(){const local=++flashes,g=game;if(!g||g.paused)return;g.busy=true;g.hint='Watch the highlighted tiles.';renderGame();await wait(450);for(const i of g.puzzle.answer.slice(g.board.route.length)){if(local!==flashes||page!=='game')return;g.flash=i;renderGame();await wait(620);if(local!==flashes)return;g.flash=-1;renderGame();await wait(180)}if(local!==flashes)return;g.hint=g.board.route.length?'Continue from step '+(g.board.route.length+1)+'.':'Your turn. Repeat the sequence.';g.busy=false;renderGame()}
/* A purchase belongs to the Google account, so every learner on this phone gets it. */
let packOwned=false;
function sharePurchase(){
 packOwned||=state.placementPro||Object.values(state.profiles?.list||{}).some(p=>p?.placementPro);
 if(packOwned&&!state.placementPro)unlockPlacementPro(state);
}
/* Free hints every day, more with the Exam Pack. Extra hints earned earlier are kept. */
function grantDailyHints(force=false){
 sharePurchase();
 const today=dateKey();
 if(!force&&state.hintDay===today)return;
 state.hintDay=today;
 state.hintBalance=Math.max(dailyHintsFor(state),state.hintBalance||0);
 save('daily_hints');
}
const letters=list=>list.map(letterOf).join(' or ');
/* A hint on a question removes one wrong answer. Two at most, so a choice always remains. */
function ruleOut(q,gone=[]){
 const left=q.choices.map((_,i)=>i).filter(i=>i!==q.ans&&!gone.includes(i));
 return left.length>1?left[hash(q.q+':'+gone.length)%left.length]:-1;
}
function hint(free=false){
 const g=game;
 if(!g||g.busy||g.paused||g.finished)return;
 if(g.puzzle.rule==='examQuestion'&&ruleOut(levelQuestion(g),[...(g.wrongPicks||[]),...(g.ruledOut||[])])<0)return;
 if(!free&&!state.hintBalance)return promptHintRefill();
 const res=computeHint(g,state,free);
 if(!res.valid){
  if(res.needAd){promptHintRefill();return;}
  renderGame();return;
 }
 if(g.puzzle.rule==='examQuestion'){
  const out=ruleOut(levelQuestion(g),[...(g.wrongPicks||[]),...(g.ruledOut||[])]);
  if(out>=0)(g.ruledOut??=[]).push(out);
  g.hint='';
 }
 if(res.changedState)save();
 persist();renderGame();
}
function hintButtonLabel(){
 const credits=state.hintBalance??appConfig.freeHints;
 return credits?'Hint ('+credits+')':'Hint (0)';
}
function promptHintRefill(){
 if(page==='game')pauseClock();
 const ad=rewardAdReady('hint'),sell=packOnSale()&&!state.placementPro&&!isMinor(state);
 modal('No hints left today','<p>You get '+dailyHintsFor(state)+(dailyHintsFor(state)===1?' hint every day. A new one comes tomorrow.':' hints every day. New ones come tomorrow.')+(ad?' You can also watch a short ad for one more now.':'')+(sell?' The Exam Pack gives '+appConfig.examPackHints+' a day.':'')+'</p>',
  (ad?btn('watchHintAd','Watch an ad for a hint','play'):'')+btn('closeHint','Keep solving','','primary'));
}
function drillClue(q,out){return 'Rule out option '+letterOf(out)+'. Compare the ones that are left.'}
function drillHint(){
 const ds=drillSession;
 if(!ds||ds.finished||ds.revealed||ds.examMode||ds.hintedIndex===ds.index)return;
 if(!state.hintBalance)return promptHintRefill();
 state.hintBalance--;
 ds.hintedIndex=ds.index;
 ds.ruledOut=ruleOut(ds.questions[ds.index]);
 save();renderDrill();
}
function runWithParentalGate(nextAct,need=isKidsMode()){
 if(!need)return false;
 const a=12+(randomSeed()%17),b=4+(randomSeed()%9);
 parentalGate={answer:a+b,nextAct};
 modal('Ask a Parent or Guardian','<div class="modalBody"><p>An adult needs to answer this to continue.</p><label class="field">What is <strong>'+a+' + '+b+'</strong>?<input id="parentGateAns" class="appInput" type="number" inputmode="numeric" placeholder="Enter answer"></label></div>',btn('parentalGateVerify','Continue','lock','primary')+btn('resume','Cancel'));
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
const stroopColors={Mint:'#1a7f2e',Coral:'#cf2a1b',Azure:'#1c64d9',Gold:'#7d6500',Lilac:'#7f44c7',Rose:'#c92e75',Teal:'#087477',Amber:'#b35300'};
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
 const silhouette=view.silhouette.map(poly=>'<polygon points="'+points(poly)+'" fill="var(--tangramGhost,#dfdde8)" stroke="var(--accentBorder,#9c9aa5)" stroke-width=".03"/>').join('');
 const pieces=view.pieces.filter(s=>s.placed).map(s=>'<polygon class="'+pigment(s.id)+'" points="'+points(s.points)+'" fill="var(--cell)" stroke="var(--text)" stroke-width=".025"/>').join('');
 const anchors=Array.from({length:p.area},(_,i)=>{const ok=b.selected>=p.area&&tangramCanPlace(p,{cells:b.tiles,selected:b.selected},i);return '<button data-act="tile:'+i+'" aria-label="Anchor row '+(1+Math.floor(i/p.columns))+', column '+(1+i%p.columns)+'" class="'+(mark===i?'mark':'')+(ok?' valid':'')+'"></button>'}).join('');
 const tray=view.pieces.map((s,k)=>{const x=Math.min(...s.points.map(v=>v[0])),y=Math.min(...s.points.map(v=>v[1])),i=p.area+k;return '<button class="piece '+pigment(s.id)+(b.selected===i?' on':'')+(mark===i?' mark':'')+'" data-act="tile:'+i+'" aria-label="Piece '+esc(s.id)+'"><svg viewBox="'+x+' '+y+' 4 4"><polygon points="'+points(s.points)+'" fill="var(--cell)" stroke="var(--text)" stroke-width=".09"/></svg>'+esc(s.id)+'</button>'}).join('');
 return '<div class="tangram"><svg viewBox="0 0 5 5" role="img" aria-label="Tangram silhouette with placed pieces">'+silhouette+pieces+'</svg><div class="anchors">'+anchors+'</div></div><div class="actions">'+tray+'</div>';
} 
/* One look for every question in the app: levels, lessons, reviews and mocks. */
const letterOf=i=>String.fromCharCode(65+i);
/* Two columns only when every answer fits: no long word may break in the middle. */
const shortOptions=texts=>texts.length===4&&texts.every(t=>String(t).length<=20&&String(t).split(/[\s-]+/).every(w=>w.length<=8));
function optionButtons(texts,act,stateOf){
 return texts.map((text,i)=>{
  const st=stateOf(i)||'',note=st==='correct'?'Correct answer':st==='wrong'?'Wrong answer':st==='picked'?'Selected':st==='out'?'Ruled out':'';
  return '<button class="examOption drillChoice'+(st?' '+st:'')+'" data-act="'+act+':'+i+'" aria-keyshortcuts="'+(i+1)+' '+letterOf(i).toLowerCase()+'"'+(st==='picked'?' aria-pressed="true"':'')+(['correct','wrong','off','out'].includes(st)?' disabled':'')+'><span class="examLetter" aria-hidden="true">'+(st==='correct'?icon('check'):st==='wrong'?'×':letterOf(i))+'</span><span class="examText"><span class="srOnly">'+letterOf(i)+'. </span>'+esc(text)+(note?'<span class="srOnly">. '+note+'</span>':'')+'</span></button>';
 }).join('');
}
/* A thin strip with one step per question. */
function stepStrip(states,label){
 return '<div class="qStrip" role="img" aria-label="'+esc(label)+'">'+states.map(s=>'<i'+(s?' class="'+s+'"':'')+'></i>').join('')+'</div>';
}
function triesDots(left){
 return '<span class="qTries'+(left===1?' low':'')+'"><span aria-hidden="true">'+Array.from({length:MAX_MISTAKES},(_,i)=>'<i'+(i<left?' class="on"':'')+'></i>').join('')+'</span>'+left+(left===1?' try left':' tries left')+'</span>';
}
const levelQuestion=g=>({...(g.puzzle.passage?{passage:g.puzzle.passage}:{}),...(g.puzzle.table?{table:g.puzzle.table}:{}),q:g.puzzle.objective,choices:[...g.puzzle.optionText],ans:g.puzzle.choices.indexOf(g.puzzle.answer[0]),explain:g.puzzle.explanation||'',source:g.puzzle.questionSource,sourceLabel:g.puzzle.sourceLabel});
function saveButton(act,saved){return '<button class="secondary'+(saved?' on':'')+'" data-act="'+act+'" aria-pressed="'+saved+'">'+icon('bookmark')+(saved?'Saved':'Save')+'</button>'}
function roughButton(open){return '<button class="secondary'+(open?' on':'')+'" data-act="toggleRoughSheet" aria-pressed="'+!!open+'" aria-expanded="'+!!open+'">'+icon('pen')+'Rough</button>'}
function renderExamLevel(){
 const g=game,p=g.puzzle,right=p.choices.indexOf(p.answer[0]),over=g.finished,won=over&&g.board.filled?.[0]===p.answer[0],wrong=g.wrongPicks||[],ruled=g.ruledOut||[],canHint=ruleOut(levelQuestion(g),[...wrong,...ruled])>=0;
 const left=Math.max(0,MAX_MISTAKES-(g.errors||0)),isLevel=g.mode==='adventure'&&g.id,prep=worldPrepSummary(g.world,state);
 const setStart=isLevel?g.id-((g.id-1)%levelsPerPage):0,pos=isLevel?g.id-setStart+1:0;
 paintPage();
 const strip=isLevel?stepStrip(Array.from({length:levelsPerPage},(_,i)=>{const id=setStart+i;return id===g.id?(won?'ok now':over?'bad now':'now'):state.stars[id]?'ok':''}),'Question '+pos+' of '+levelsPerPage+' in this set'):'';
 const originMeta=p.origin||resolveOriginMeta(p.sourceLabel||null);
 const tags='<div class="qTags"><span class="qTopic">'+esc(p.title)+'</span><span class="originBadge'+(originMeta.sourceType==='company'?' verified':'')+'">'+esc(formatOriginBadge(originMeta))+'</span></div>';
 const options=optionButtons(p.optionText,'choice',i=>over&&i===right?'correct':wrong.includes(i)?'wrong':over?'off':ruled.includes(i)?'out':'');
 let note='';
 if(over){
  const r=g.result||{},head=won?'<strong>Correct</strong>'+(g.mode==='practice'?'':'<span class="qStars" role="img" aria-label="'+r.stars+' out of 3 stars">'+'★'.repeat(r.stars)+'☆'.repeat(3-r.stars)+'</span>'):'<strong>The answer is '+letterOf(right)+'</strong>';
  const facts=won?[clockText(r.sec),g.hints?g.hints+(g.hints===1?' hint':' hints'):'',...(r.notes||[])].filter(Boolean).join(' · '):'It is in your review list, so you will see it again.';
  note='<div class="qResult '+(won?'ok':'bad')+'" role="status"><div class="qResultHead"><span class="qResultIco" aria-hidden="true">'+(won?icon('check'):'×')+'</span>'+head+'</div><small>'+esc(facts)+'</small><h2>How to solve it</h2>'+renderMethod(p.explanation)+'</div>';
 }else if(wrong.length)note='<p class="qNote bad" role="status"><strong>Not '+letterOf(wrong.at(-1))+'.</strong> '+(g.mode==='practice'?'Try another answer.':left===1?'One try left. A hint may help.':'Read it once more and try again.')+'</p>';
 else if(ruled.length)note='<p class="qNote" role="status"><strong>Hint</strong> It is not '+letters(ruled)+'. Compare the ones that are left.</p>';
 const saved=isQuestionBookmarked(state,levelQuestion(g)),where=isLevel?(prep?.subjectTitle||worlds[g.world]):'Practice';
 const next=isLevel?(g.id<book().total?btn('next','Next level','right','primary'):btn('worlds','All sections','map','primary')):btn('another','Next question','right','primary');
 const foot=over?(won?saveButton('bookmarkLevelQ',saved)+(isLevel&&g.result?.stars<3?btn('replay','Retry','restart'):'')+next:saveButton('bookmarkLevelQ',saved)+(isLevel?btn('quitGame','Exit'):'')+btn('retryFresh','Try again','restart','primary'))
  :roughButton(g.roughOpen)+(canHint?btn('hint',hintButtonLabel(),'bulb'):'')+saveButton('bookmarkLevelQ',saved)+(g.mode==='practice'?btn('explain','Answer','book'):'');
 main.innerHTML='<section class="qScreen examGame'+(over?' over':'')+'"><div class="qHead"><div class="spread"><span class="qWhere" title="'+esc(where)+'">'+esc(where)+'</span>'+(over||g.mode==='practice'?(isLevel?'<span class="qCount">'+pos+' of '+levelsPerPage+'</span>':''):triesDots(left))+'</div>'+strip+'</div><div class="qAsk">'+tags+passageHtml(p.passage)+renderRefTable(p.table)+'<h1 class="examPrompt" id="examPrompt">'+esc(p.objective)+'</h1></div><div class="examOptions'+(shortOptions(p.optionText)?' short':'')+'" role="group" aria-labelledby="examPrompt">'+options+'</div><div class="drillRoughSlot">'+(over?'':roughSheetHtml(g))+'</div>'+note+'<div class="qFoot">'+foot+'</div></section>';
 if(over){const tools=$('.tools');if(tools)tools.innerHTML='';}
 else initRoughCanvas(main,g,0);
}
function renderGame(){const g=game;if(!g||page!=='game')return;const p=g.puzzle,b=g.board;const previousFocus=document.activeElement?.dataset?.act;let missing=0;
 if(p.rule==='examQuestion'){
  renderExamLevel();
  const el=main.querySelector?.(g.finished?'.qFoot .primary':'[data-act="'+previousFocus+'"]:enabled');
  if(previousFocus)el?.focus({preventScroll:true});
  if(g.finished)main.querySelector?.('.qResult')?.scrollIntoView({block:'nearest'});
  return;
 }
 const activeHole=p.kind==='fill'?(b.selected>=0?b.selected:nextHole(p,b)):-1;
 const holePositions=p.kind==='fill'?p.tiles.map((t,idx)=>t===null?idx:-1).filter(idx=>idx>=0):[];
 const activeTile=activeHole>=0?holePositions[activeHole]:-1;
 const jump=equalJumpExample(p);
 const showJump=jump && g.hint===jump.clue;
 const blankProgress=activeHole>=0?'Blank '+(activeHole+1)+' of '+holePositions.length:'';
 const grid=isLogicGrid(p),doneClues=grid?finishedClues(p,b.filled):null;
 const single=v=>[...String(v)].length===1;
 /* An open gap stays blank; the one being filled shows a cursor. Its cage or order mark still shows. */
 const gapFace=(cl,i)=>p.kind!=='fill'||!/\b(active|empty)\b/.test(cl)?'':'<i class="gap"></i>'+(i===undefined?'':relBadge(p,i));
 const words=p.tiles.some(v=>typeof v==='string'&&/[A-Za-z]{3}/.test(v)),tokens=['water','stackSort'].includes(p.rule);
 const long=!words&&!tokens&&p.rule!=='tangram'&&!grid&&p.tiles.some(v=>v!=null&&[...String(v)].length>3);
 const partial=(p.tiles.length%p.columns!==0)&&!p.gridRule&&!p.binaryRule&&!['mirror','cipher','halfTurn','crossSums','fit','tangram','escape'].includes(p.rule)&&!['path','slide','rotate','swap'].includes(p.kind);
 /* Grids, tables and mazes are one ruled sheet; tiles that get picked up or tapped in turn stay separate. */
 const sheet=!jump&&!partial&&p.rule!=='equation'&&(p.kind==='fill'||p.kind==='path'||['fit','escape','pairsPath','pipeRoute','stroke'].includes(p.rule));
 const square=!words&&!long&&!tokens&&!jump;
 const rowsN=Math.ceil(p.tiles.length/p.columns),edge=p.rule==='skyline'?1:0,cellCols=grid&&!edge?3:p.columns-edge,cellRows=grid&&!edge?3:rowsN-edge;
 const corner=i=>{const r=Math.floor(i/p.columns),c=i%p.columns,t=r===edge,b=r===cellRows-1,l=c===edge,e=c===cellCols-1;return (t&&l?' tl':'')+(t&&e?' tr':'')+(b&&l?' bl':'')+(b&&e?' br':'')};
 const tilesData=b.tiles.map((v,i)=>{let label=v,cl='',notesHtml='';if(p.kind==='fill'){if(v===null){const noteList=b.notes?.[missing];if(b.filled[missing]!=null){label=b.filled[missing];cl='done'}else{label=noteList?.length?noteList.join(','):'?';if(noteList?.length){cl='hasNotes';notesHtml='<span class="notesGrid" aria-hidden="true">'+noteList.map(n=>'<i>'+esc(n)+'</i>').join('')+'</span>'}cl+=(cl?' ':'')+(missing===activeHole?'active':'empty')}missing++}else cl='given'}
 else if(p.kind==='pairs'){const seen=b.matched.includes(i)||b.open.includes(i);label=seen?v:'face down';cl=b.matched.includes(i)?'done':seen?'active':'back'}
 else if(p.kind==='path'){cl=v==='#'?'wall':b.route.at(-1)===i?'active':b.route.includes(i)?'done':'pathFloor';if(v==='S')cl+=' pathStart';else if(v==='G')cl+=' pathGoal';else if(v==='P')cl+=' pathPortal';label=v==='#'?'':v==='.'?'·':v}
 else if(p.kind==='rotate')label=(p.glyphs||['↑','→','↓','←'])[Number(v)]??v;
 else if(p.kind==='slide'&&v===''){cl='empty';label=''}
 else if(b.route.includes(i))cl='done';
 if(p.kind!=='fill'&&b.selected===i)cl+=' active';if(g.flash===i)cl+=' flash';if(g.mark===i)cl+=' mark';
 if(showJump && (i===jump.start || i===jump.end))cl+=' jumpEndpoint';
 if(showJump && i>=jump.start && i<jump.end)cl+=' jumpFrom';
 if(p.rule==='escape'&&i===2*p.columns+p.columns-1)cl+=' escapeGoal';
 if(p.gridRule?.relations?.some(r=>r.a===i||r.b===i))cl+=' hasRel';
 if(activeTile>=0&&i!==activeTile&&(p.gridRule||p.binaryRule||grid)){
  const r0=Math.floor(activeTile/p.columns),c0=activeTile%p.columns,r1=Math.floor(i/p.columns),c1=i%p.columns;
  const br=p.gridRule?.boxRows,bc=p.gridRule?.boxCols;
  if(r0===r1||c0===c1||(br&&bc&&Math.floor(r0/br)===Math.floor(r1/br)&&Math.floor(c0/bc)===Math.floor(c1/bc)))cl+=' peer';
 }
 const rule=p.gridRule;
 if(rule?.boxRows&&rule.boxCols){
  if((i%p.columns+1)%rule.boxCols===0&&i%p.columns!==p.columns-1)cl+=' boxEnd';
  if((Math.floor(i/p.columns)+1)%rule.boxRows===0&&i<p.tiles.length-p.columns)cl+=' boxFoot';
 }
 if(sheet&&(!grid||tileRole(p,i)==='cell'))cl+=corner(i);
 if(label!=null&&label!==''&&single(label)&&!/^[A-Za-z0-9?]$/.test(label))cl+=' sym';
 else if(square&&[...String(label??'')].length>2)cl+=' tri';
 if(grid){
  const role=tileRole(p,i);
  cl+=' g-'+role+(doneClues.has(i)?' met':'')+(p.rule==='skyline'&&role==='cell'&&/^\d$/.test(label)?' h'+label:'');
  if(role==='clue')cl+=' from-'+(i<p.columns?'top':i>=p.tiles.length-p.columns?'bottom':i%p.columns?'right':'left');
  const [,sign,total]=/^([Σ×]) (\d+)$/.exec(label)||[];
  const face=role==='blank'?'':notesHtml||(/\b(active|empty)\b/.test(cl)?gapFace(cl):total?'<small>'+(sign==='Σ'?'sum':'product')+'</small><b>'+total+'</b>':'<b>'+esc(label)+'</b>');
  return {cl:cl.trim(),aria:tileName(p,i,label==='?'?'':label),disabled:v!==null||g.busy,hidden:role==='blank'||role==='op',face};
 }
 return {cl:cl.trim(),aria:'Position '+(i+1)+', '+(label&&label!=='?'?label:'empty'),disabled:(p.kind==='fill'&&v!==null)||g.busy,face:notesHtml||gapFace(cl,i)||(/\bback\b/.test(cl)?'':tileFace(p,b,i,label))}});
 const digits=p.choices.length>=4&&p.choices.length<=9&&p.choices.every(c=>/^\d$/.test(c));
 const short=p.choices.every(c=>[...String(c)].length<=3);
 const choiceCls='choiceGrid '+(digits?'digitPad n'+p.choices.length+(p.rule==='skyline'?' towerPad':''):short&&p.choices.length<=6?'rowPad'+(p.choices.every(single)?' symPad':''):'wordPad k'+(p.choices.some(c=>[...String(c)].length>9)?2:[5,6].includes(p.choices.length)||p.choices.some(c=>[...String(c)].length>6)?3:4));
 const prompt=p.kind==='fill'?(g.notesMode?'Notes on: tap every number that could fit':g.id===1?'Tap the missing number.':(p.source?.world===0&&[3,5].includes(p.source.mechanic)&&activeTile>=0?'Find '+p.tiles[activeTile-2]+(p.source.mechanic===5?' × ':' + ')+p.tiles[activeTile-1]+' = ?':p.rule==='skyline'?'Pick a tower height':p.choices.every(c=>/^\d+$/.test(c))?'Pick a number':p.choices.every(c=>/^[↑→↓←]$/.test(c))?'Pick an arrow':p.choices.every(single)&&!/[A-Za-z0-9]/.test(p.choices.join(''))?'Pick a shape':'Pick an answer')):p.kind==='memory'&&!g.busy?'Tap the tiles in order':'';
 const step=p.kind==='fill'?blankProgress:p.kind==='memory'&&!g.busy?'Step '+(b.route.length+1)+' of '+p.answer.length:'';
 const filledPart=p.kind==='fill'?holePositions.filter((_,k)=>b.filled[k]!=null).length/holePositions.length:p.kind==='memory'?b.route.length/p.answer.length:-1;
 const keyHead=prompt?'<div class="keyHead"><p class="answerPrompt">'+esc(prompt)+'</p><span class="blankProgress">'+step+'</span></div>':'';
 const fillBar=filledPart>=0?'<div class="fillBar" aria-hidden="true"><i style="--p:'+filledPart.toFixed(3)+'"></i></div>':'';
 const choice=keyHead+(p.kind==='fill'?'<div class="'+choiceCls+'">'+p.choices.map((v,i)=>{const spent=choiceSpent(g,i);return '<button class="choice'+(spent?' usedChoice':'')+(g.notesMode?' noteChoice':'')+'" data-act="choice:'+i+'"'+(spent?' disabled aria-label="'+esc(v)+', used"':'')+'>'+esc(v)+'</button>'}).join('')+'</div>':'');
 const movesText=b.moves+(b.moves===1?' move':' moves')+(p.limit?' · '+Math.max(0,p.limit-(b.route.length-1))+' left':'');
 const triesLeft=Math.max(0,MAX_MISTAKES-(g.errors||0));
 const comboVal=g.combo||0;
 const where=g.mode==='adventure'&&g.id?worlds[g.world]:g.inRun?LEVEL_NAMES[g.difficulty]+(isLogicRound(g.round)?' · Logic':''):g.mode==='endless'?'Expert':g.mode==='daily'?weekday(g.date||dateKey(),'short')+' · '+LEVEL_NAMES[g.difficulty]:g.mode==='workout'?'Daily Workout':'Practice';
 const headInner=(comboVal>=2&&!g.inRun?'<span class="drillComboPill">'+comboVal+' in a row</span>':'')+((b.moves&&!g.inRun&&p.kind!=='fill')||p.limit?'<span class="qCount">'+movesText+'</span>':'')+(g.inRun&&state.endless.run?.score?'<span class="qCount">'+state.endless.run.score.toLocaleString('en')+' points</span>':'')+(g.mode==='practice'?'':triesDots(triesLeft));
 const originMeta=p.origin||resolveOriginMeta(p.sourceLabel||null);
 /* Generated puzzles have no exam source, so only real questions carry a source badge. */
 const originBadge=originMeta.sourceType!=='company'?'':'<span class="originBadge'+(originMeta.sourceType==='company'?' verified':'')+'">'+esc(formatOriginBadge(originMeta))+'</span>';
 const hintLabel=hintButtonLabel();
 const dockInner=fillBar+'<div class="feedbackSlot" role="status">'+(g.hint?'<div class="hintBox">'+esc(g.hint)+'</div>':'')+'</div>'+choice+'<div class="boardTools">'+(supportsNotes(p)?btn('notes',g.notesMode?'Notes · On':'Notes','grid',g.notesMode?'secondary on':'secondary'):'')+btn('hint',hintLabel,'bulb')+(g.mode==='practice'&&p.kind==='memory'?btn('watch','Watch','play'):'')+btn('undo','Undo','undo')+btn('restart','Reset','restart')+(g.mode==='practice'?btn('explain','Answer','book'):'')+'</div>';
 const sig=g.mode+':'+(g.id||0)+':'+p.title+':'+p.tiles.length+':'+(p.rule||'');
 const boardTiles=g.renderedTiles && typeof main.querySelectorAll==='function'&&p.rule!=='tangram'&&main.dataset?.gameSig===sig?main.querySelectorAll('.puzzleBoard .tile'):null;
 const cls='panel boardPanel'+(wrongFlash?' wrongFlash':'');
 if(boardTiles&&boardTiles.length===tilesData.length){
  main.querySelector('.boardPanel')?.classList?.toggle('wrongFlash',!!wrongFlash);
  const head=main.querySelector('.qHeadRow');if(head)head.innerHTML=headInner;
  for(let i=0;i<tilesData.length;i++){
   const d=tilesData[i],el=boardTiles[i],cls='tile'+(d.cl?' '+d.cl:'');
   if(el.className!==cls)el.className=cls;
   if(el.disabled!==d.disabled)el.disabled=d.disabled;
   if(g.renderedTiles[i].aria!==d.aria)el.setAttribute('aria-label',d.aria);
   if(g.renderedTiles[i].face!==d.face)el.innerHTML=d.face;
  }
  const dk=main.querySelector('.gameDock');if(dk&&g.renderedDock!==dockInner)dk.innerHTML=dockInner;
  g.renderedTiles=tilesData;g.renderedDock=dockInner;
  if(previousFocus&&!drawing){const el=main.querySelector('[data-act="'+previousFocus+'"]');(el?.disabled?main.querySelector('.choice:enabled'):el)?.focus({preventScroll:true})}
  return;
 }
 const tileHTML=tilesData.map((d,i)=>'<button class="tile'+(d.cl?' '+d.cl:'')+'" data-act="tile:'+i+'" aria-label="'+esc(d.aria)+'" '+(d.disabled?'disabled':'')+(d.hidden?' aria-hidden="true"':'')+'>'+d.face+'</button>'+(jump && i<p.tiles.length-1?'<span class="jumpArrow" aria-hidden="true">&rarr;</span>':'')).join('');
 const target=['swap','slide','rotate'].includes(p.kind)?'<div class="target"><span>Target</span><div class="goalGrid" style="--cols:'+p.columns+'">'+p.answer.map(x=>'<b'+(x===''?' class="hole"':'')+'>'+(p.kind==='rotate'?(p.glyphs||['↑','→','↓','←'])[+x]:esc(x))+'</b>').join('')+'</div></div>':'';
 const diagrams=p.shapes?'<div class="shapeGuide">'+p.shapes.map(sh=>{const xs=sh.offsets.map(v=>v[0]),ys=sh.offsets.map(v=>v[1]),min=Math.min(...xs),max=Math.max(...xs);return '<span><b>'+esc(sh.id)+'</b><svg viewBox="0 0 '+(max-min+1)+' '+(Math.max(...ys)+1)+'" height="32" width="38" aria-label="Piece '+esc(sh.id)+'">'+sh.offsets.map(([x,y])=>'<rect x="'+(x-min+.03)+'" y="'+(y+.03)+'" width=".94" height=".94" rx=".12" fill="'+(!x&&!y?'#2b3bff':'#9b99a8')+'"/>').join('')+'</svg></span>'}).join('')+'</div>':'';
 const layoutClasses=[grid?'logicBoard '+p.rule:'',sheet?'sheetBoard':'tileBoard',jump?'jumpBoard':'',words||long?'wordBoard':'',words&&['sequence','pairs'].includes(p.kind)?'flexWordBoard':'',partial?'flowBoard':'',p.columns>7?'denseBoard':'',p.kind==='path'||['stroke','pairsPath','escape'].includes(p.rule)?'drawBoard':'',p.kind==='path'?'mazeBoard':'',tokens?'tokenBoard':'',typeof p.rule==='string'&&!grid?'r-'+p.rule:'',p.title==='Mirror Garden'?'r-mirror':''].filter(Boolean).join(' ');
 const boardView=p.rule==='tangram'?tangramBoard(p,b,g.mark):'<div class="boardViewport'+(square?' fitView':'')+'" style="--cols:'+p.columns+';--rows:'+rowsN+'"><div class="puzzleBoard '+layoutClasses+'" role="group" aria-label="Puzzle tiles">'+tileHTML+'</div></div>';
 const formatClue=c=>c.replace(/^If (.+?) is tapped, (.+?) must follow immediately\.$/,'$1 → $2 (immediately after)');
 const clues=p.clues?'<ul class="logicClues">'+p.clues.map(c=>'<li>'+esc(formatClue(c))+'</li>').join('')+'</ul>':'';
 const leadText=p.rule==='skyline'?'Use 1–'+p.choices.length+' once in every row and column. Edge numbers count the towers you can see.':p.title==='Arithmetic Logic'?'Multiply the first two numbers in each row to fill its last square.':jump?'Fill the blanks. Each jump is the same size.':p.rule==='crossSums'?'Use 1–9 once each. Every row and column must reach its total.':p.rule==='productSums'?'Use 1–9 once each. Rows add up to their total, columns multiply to theirs.':p.objective.replace('Restore the missing numbers. Each step is the same size.','Fill the missing numbers. Each step is equal.').replace('Tap every tile in the unique order that satisfies all clues.','Tap the tiles in order using the clues.');
 main.innerHTML='<div class="gamePanel'+(p.kind==='fill'&&p.tiles.length<=p.columns?' singleRowGame':'')+'"><div class="panel boardPanel'+(wrongFlash?' wrongFlash':'')+'"><div class="hud"><div class="hudName"><h1 class="pageTitle">'+esc(p.title)+'</h1><p class="qWhere">'+esc(where)+originBadge+'</p></div><div class="qHeadRow">'+headInner+'</div></div><p class="lead">'+esc(leadText)+'</p><div class="boardStage">'+clues+target+diagrams+boardView+'</div></div><div class="gameDock">'+dockInner+'</div></div>';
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
/* Exam questions are tracked by subject topic, puzzles by type. */
const puzzleTopicKey=g=>g.puzzle?.rule==='examQuestion'?'exam:'+(g.puzzle.title||'Exam'):'mech:'+g.world+':'+g.mechanic;
function error(t,wrongChoiceIdx=null){
 game.errors++;
 game.combo=0;
 keepRound();
 errThud();
 if(game.puzzle?.rule==='examQuestion'&&Array.isArray(game.puzzle.optionText)){
  const ansIdx=game.puzzle.choices?.indexOf(game.puzzle.answer?.[0]);
  if(ansIdx>=0){
   enqueueMissedQuestion(state,levelQuestion(game),{sourceType:'adult_world',topic:game.puzzle.title||'Exam',wrongIdx:wrongChoiceIdx,world:game.world,mechanic:game.mechanic});
   recordTopicAttempt(state,{topicKey:puzzleTopicKey(game),label:game.puzzle.title||'Exam',category:'puzzle',isCorrect:false,timeSpentMs:Math.max(500,computeElapsed(game))});
   save('exam_question_missed');
  }
 }
 const exam=game.puzzle?.rule==='examQuestion';
 if(game.puzzle?.kind==='fill'&&!exam&&wrongChoiceIdx!==null){
  const h=game.board.selected>=0?game.board.selected:nextHole(game.puzzle,game.board);
  ((game.tried??={})[h]??=[]).push(game.puzzle.choices[wrongChoiceIdx]);
 }
 if(exam&&Number.isInteger(wrongChoiceIdx)&&!(game.wrongPicks??=[]).includes(wrongChoiceIdx))game.wrongPicks.push(wrongChoiceIdx);
 if(game.mode!=='practice'&&game.errors>=MAX_MISTAKES){
  if(game.inRun&&state.endless.run?.timed){vibrate([24,40,24]);endRun('Out of tries');return}
  const miss=game.inRun&&state.endless.run?missRound(state.endless.run,randomSeed()):null;
  const rKey=retryKeyFor(game);
  if(rKey){state.retryNonce??={};state.retryNonce[rKey]=(state.retryNonce[rKey]||0)+1}
  if(exam)markAsked(state,levelQuestion(game));
  game.finished=true;game.paused=true;wrongFlash=false;state.session=null;save('out_of_tries');syncWakeLock();
  vibrate([24,40,24]);game.hint='';renderGame();
  // An exam question shows its answer and method in place; a puzzle offers a fresh board.
  if(exam)return;
  modal('Out of tries','<p>You made '+MAX_MISTAKES+' mistakes. A fresh puzzle of this type is ready.'+(miss?miss.nextLevel<miss.level?' It is one level easier.':' Your run carries on.':'')+'</p>',btn('retryFresh',miss?'New puzzle':'Try again','restart','primary')+btn('quitGame','Exit'));
  return;
 }
 if(exam){game.hint='';vibrate([18,28,18]);persist();renderGame();return}
 const left=MAX_MISTAKES-game.errors;
 game.hint=game.mode==='practice'?t:t+' ('+left+(left===1?' try left':' tries left')+')';
 if(state.settings.mistakeHighlight){wrongFlash=true;clearTimeout(wrongTimer);wrongTimer=setTimeout(()=>{wrongFlash=false;if(page==='game'&&game)renderGame()},550)}
 vibrate([18,28,18]);persist();renderGame();
}
/* A digit that is already placed everywhere it can go, or was just tried here, is not worth another try. */
function choiceSpent(g,i){
 const p=g.puzzle,b=g.board;
 if(p.kind!=='fill'||p.rule==='examQuestion')return false;
 const v=p.choices[i],h=b.selected>=0?b.selected:nextHole(p,b);
 if(!g.notesMode&&g.tried?.[h]?.includes(v))return true;
 const cap=isLogicGrid(p)?(usesDigitsOnce(p)?1:p.columns-2):p.gridRule?.size||0;
 if(!cap)return false;
 let hole=0,count=0;
 p.tiles.forEach((t,k)=>{const val=t===null?b.filled[hole++]:t;if(val===v&&(!isLogicGrid(p)||tileRole(p,k)==='cell'))count++});
 return count>=cap;
}
async function move(kind,i){
 const g=game;if(!g||g.paused||g.busy||g.finished||(kind==='choice'&&choiceSpent(g,i))||(kind==='choice'&&(g.wrongPicks?.includes(i)||g.ruledOut?.includes(i))))return;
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
 const modeLabel=g.mode==='daily'?'Daily puzzle, '+shortDate(g.date||dateKey()):g.mode==='adventure'?'Level '+levelNo(g.id):g.mode==='workout'?'Daily Workout':g.mode==='practice'?'Practice':g.inRun?'Endless, round '+g.round:'Expert';
 const tilesEmoji=g.mode==='practice'?'Practice':stars===3&&g.hints===0?'★★★ (Clean)':stars===3?'★★★':stars===2?'★★☆':'★☆☆';
 const code=shareCode({...g,seed:g.seed??g.puzzle.source?.seed??0});
 const isLiveWeb=typeof location!=='undefined'&&location.protocol.startsWith('http')&&!['localhost','127.0.0.1','[::1]'].includes(location.hostname);
 const shareUrl=isLiveWeb&&code?(location.origin+location.pathname+'#c='+code):(appConfig.playStoreUrl||'');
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
 ctx.fillStyle='#0f1020';ctx.beginPath();ctx.roundRect(0,0,900,500,24);ctx.fill();
 ctx.strokeStyle='#3a364c';ctx.lineWidth=3;ctx.stroke();
 ctx.fillStyle='#dfdde8';ctx.font='700 24px system-ui, -apple-system, sans-serif';ctx.fillText('DAILYREASONING · '+d.modeLabel.toUpperCase(),54,78);
 ctx.fillStyle='#ffffff';ctx.font='700 54px system-ui, -apple-system, sans-serif';ctx.fillText(d.puzzleTitle,54,158);
 ctx.fillStyle='#e8b84b';ctx.font='700 44px system-ui, -apple-system, sans-serif';
 ctx.fillText(d.modeLabel==='Practice'?'✓ Practice Clear':'★'.repeat(d.stars)+'☆'.repeat(3-d.stars),54,232);
 const bx0=54,by0=278;
 for(let i=0;i<4;i++){
  ctx.fillStyle=i<d.stars?'#ff9d66':(i===3&&d.stars===3&&d.hints===0?'#e8b84b':'rgba(255,255,255,0.14)');
  ctx.beginPath();ctx.roundRect(bx0+i*58,by0,44,44,8);ctx.fill();
 }
 ctx.fillStyle='rgba(255,255,255,0.08)';ctx.beginPath();ctx.roundRect(54,376,792,72,12);ctx.fill();
 ctx.fillStyle='#ffffff';ctx.font='600 24px system-ui, -apple-system, sans-serif';
 const metaText=d.moves+' moves   ·   '+d.hints+' hints'+(state.settings.showTimer?'   ·   '+d.sec+'s':'')+(d.streak?'   ·   '+d.streak+'-day streak':'');
 ctx.fillText(metaText,82,421);
 return await new Promise(res=>canvas.toBlob(res,'image/png'));
}
function finish(){
 const g=game,p=g.puzzle,b=g.board,today=dateKey();
 syncWakeLock();
 const prevStreakCount=streakInfo(state.playedDays,today,state.shieldedDays).current;
 const {stars,sec,masteredReview,firstToday,shieldEarned,earned}=completeGame(g,state,{today,defaultsStats:defaults.stats,badges,unlockedFn:()=>nextAfter(g.id)});
 if(g.mode==='adventure')markStep('level');
 if(g.inRun&&state.endless.run){
  const e=state.endless,before=e.best[bestKey(e.run.timed)].round;
  g.runResult=clearRound(e.run,{stars,sec,key:Number.isInteger(g.mechanic)?g.world+':'+g.mechanic:'',seed:randomSeed()});
  keepBest(e,e.run);
  g.runResult.record=before>=3&&g.runResult.round>before;
 }
 const topicLabel=p.title||categories[g.world]||'Puzzle';
 const topicKey=puzzleTopicKey(g);
 recordTopicAttempt(state,{topicKey,label:topicLabel,category:'puzzle',isCorrect:g.errors===0,timeSpentMs:sec*1000});
 track('question_answered',{question_id:String(g.id||g.mechanic||topicLabel),topic:topicLabel,difficulty:g.difficulty||1,is_correct:g.errors===0,time_spent_ms:sec*1000,mode:g.mode});
 track('session_completed',{mode:g.mode,category:categories[g.world]||'mixed',score_pct:stars===3?100:stars===2?75:50,stars,duration_ms:sec*1000,questions_total:1,questions_correct:1});
 if(firstToday){
  const nextStreak=streakInfo(state.playedDays,today,state.shieldedDays).current;
  track('streak_updated',{streak_days:nextStreak,status:prevStreakCount>0?'extended':'started'});
 }
 pendingInterstitial=!!(adUnits.levels()&&capPlugins()?.AdMob?.prepareInterstitial)&&shouldTriggerInterstitial(g,state,{isAnswering:false,celebrating:earned.length>0||g.id%perSection()===0,minor:isMinor(state)});
 if(pendingInterstitial)loadInterstitialAd({adUnitId:adUnits.levels()});
 const rKey=retryKeyFor(g);if(rKey&&state.retryNonce?.[rKey])delete state.retryNonce[rKey];
 save('puzzle_completed');syncNotifications();worldTone(0,.15);setTimeout(()=>worldTone(2,.18),110);setTimeout(()=>worldTone(4,.28),230);if(earned.length)setTimeout(()=>worldTone(5,.3),380);vibrate([16,40,24,40,45]);
 lastWinSummary=buildShareData(g,stars,sec);
 if(p.rule==='examQuestion'){
  markAsked(state,levelQuestion(g));save('question_answered');
  g.hint='';
  g.result={stars,sec,notes:[g.id&&g.id%perSection()===0?'Section complete':'',firstToday?playStreak().current+'-day streak':'',earned.length?'New badge: '+earned.join(', '):''].filter(Boolean)};
  renderGame();
  if(shieldEarned)shieldToast();
  return;
 }
 renderGame();
 showWinModal(g,p,b,stars,sec,masteredReview,firstToday,earned);
 if(shieldEarned)shieldToast();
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
 const eqStartRe=new RegExp('^'+term+'(?:\\s*[+\\-−×÷*/·^]\\s*'+term+')*\\s*=');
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
  if(before.endsWith('⇒')||/[=+\-−–×÷*/·:(,≈<>≤≥]\s*$/.test(before))continue;
  if(/\b(?:and|or|if|then|where|with|since|for|let|be|so|that|when|to|of|is|are|in|at|by|from|gives)\s*$/i.test(before))continue;
  if(before.includes('=')&&!/^[=+\-−–×÷*/·(≈]/.test(after)&&!/^(?:and|or|so|then|where|with|since|gives)\b/i.test(after)){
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
 return lines.map(l=>l.replace(/\s*→\s*$/,''));
}
function renderMethod(explanation=''){
 const steps=[];
 for(const line of String(explanation).trim().split(/\r?\n+/)){
  const t=line.trim();
  if(!t)continue;
  for(const sentence of splitBalancedSentences(t)){
   steps.push(...splitInlineMarkers(sentence).map(x=>x.replace(/\s*(?:→|⇒)\s*$/,'')).filter(Boolean));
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
 const winTitle=g.mode==='adventure'&&g.id%perSection()===0?'Section complete!':g.mode==='workout'&&g.workoutStep===2?'Workout complete!':g.inRun?'Round '+g.round+' cleared':g.mode==='daily'?g.date<dateKey()?shortDate(g.date)+' caught up':'Daily puzzle solved':g.id?'Level '+levelNo(g.id)+' complete':'Puzzle complete';
 const curStreak=playStreak().current;
 const todaySolvedN=state.dailySolved?.[dateKey()]||0;
 const goalTarget=state.player?.dailyGoal||3;
 const notes=[masteredReview?'Tricky puzzle cleared':null,firstToday?curStreak+'-day streak updated':null,earned.length?'Badge unlocked: '+earned.join(', '):null].filter(Boolean);
 const facts=[clockText(sec),b.moves+(b.moves===1?' move':' moves'),g.errors?g.errors+(g.errors===1?' mistake':' mistakes'):'No mistakes',g.hints?g.hints+(g.hints===1?' hint':' hints'):''].filter(Boolean).join(' · ');
 const tip=g.mode==='practice'||stars===3?'':g.errors||g.hints?'Solve it with no hints or mistakes for 3 stars.':'Solve it in fewer steps for 3 stars.';
 if(g.inRun&&g.runResult){
  const r=g.runResult,up=r.nextLevel>r.level,down=r.nextLevel<r.level,left=state.endless.run?cleanToNext(state.endless.run):0;
  const levelLine=up?'<strong>Up to '+LEVEL_NAMES[r.nextLevel]+'.</strong> You have earned harder puzzles.':down?'<strong>Back to '+LEVEL_NAMES[r.nextLevel]+'.</strong> A few easier rounds to settle in.':left?'<strong>'+LEVEL_NAMES[r.nextLevel]+'.</strong> '+left+(left===1?' clean round':' clean rounds')+' to '+LEVEL_NAMES[r.nextLevel+1]+'.':'<strong>'+LEVEL_NAMES[r.nextLevel]+'.</strong> '+(state.endless.run?.steady?'This run stays at one level.':'You are at the top level.');
  modal(winTitle,'<div class="win"><div class="winStars" role="img" aria-label="'+stars+' out of 3 stars">'+starSpans(stars,3)+'</div><p class="winFacts">'+facts+'</p><dl class="runParts">'+r.parts.map(([label,n])=>'<div><dt>'+label+'</dt><dd>+'+n+'</dd></div>').join('')+'<div class="total"><dt>Run total</dt><dd>'+r.score.toLocaleString('en')+'</dd></div></dl><p class="runLevel'+(up?' up':'')+'">'+icon('chart')+'<span>'+levelLine+'</span></p>'+(r.record||notes.length?'<p class="winNote">'+esc([r.record?'Your furthest round yet':'',...notes].filter(Boolean).join(' · '))+'</p>':'')+'<details class="conceptNote"><summary>How to solve it</summary>'+renderMethod(p.explanation)+'</details></div>',btn('another','Round '+(g.round+1)+(isLogicRound(g.round+1)?' · Logic':''),'right','primary')+btn('quitGame','Stop here')+btn('share','Share','copy'));
  return;
 }
 const nextDaily=g.mode==='daily'&&g.date===dateKey()?dailyFor(shiftDay(g.date,1)):null;
 const next=woNext||(g.mode==='daily'?btn('quitGame','See calendar','calendar','primary'):g.mode==='adventure'&&g.id<book().total?btn('next','Next level','right','primary'):g.mode==='endless'||g.mode==='practice'?btn('another',g.guided?'Try solo':g.mode==='endless'?'Next round':'Next puzzle','right','primary'):btn('home','Done','check','primary'));
 modal(winTitle,'<div class="win">'+(g.mode==='practice'?'':'<div class="winStars" role="img" aria-label="'+stars+' out of 3 stars">'+starSpans(stars,3)+'</div>')+'<p class="winFacts">'+facts+'</p>'+(tip?'<p class="winTip">'+tip+'</p>':'')+(nextDaily?'<p class="playNext">'+icon(nextDaily.icon)+'<span><strong>Next puzzle in '+untilMidnight()+'</strong><small>'+esc(nextDaily.title)+' · '+LEVEL_NAMES[nextDaily.level]+'</small></span></p>':'')+'<div class="diagStreakPill"><span>'+icon('calendar')+curStreak+'-day streak</span><span>Today '+todaySolvedN+' / '+goalTarget+'</span></div>'+(notes.length?'<p class="winNote">'+esc(notes.join(' · '))+'</p>':'')+'<details class="conceptNote"><summary>How to solve it</summary>'+renderMethod(p.explanation)+'</details></div>',next+btn('replay','Replay','restart')+(g.mode==='adventure'?btn('worlds','All levels','map'):btn('share','Share','copy')));
}
/* Shown in the report preview and sent as is, so the preview always matches. */
const reportDiagnostics=()=>({version:runtimeInfoCache.version,build:runtimeInfoCache.build,platform:runtimeInfoCache.platform,theme:effectiveTheme(),unlocked:unlocked(),viewport:typeof innerWidth!=='undefined'?innerWidth+'x'+innerHeight:'node'});
async function refreshRuntimeCache(){
 try{runtimeInfoCache=await readRuntimeAppInfo();if(page==='settings'&&settingsSub==='about')settings()}catch{}
}
/* The numbers on the profile page. */
function profileFacts(){
 const all=Object.values(state.topicStats||{}),n=all.reduce((x,t)=>x+t.attempts,0),ok=all.reduce((x,t)=>x+t.correct,0),earned=badges.filter(b=>state.badges[b[0]]);
 return {streak:playStreak().current,stars:starCount(),answered:Math.max(n,askedCount(state)),accuracy:n?Math.round(100*ok/n):null,badges:earned.slice(-4).map(b=>[b[0],b[4]]),badgeCount:earned.length,badgeTotal:badges.length,others:savedProfilesHtml('Switch to')};
}
function settings(sub=settingsSub){
 settingsSub=sub;
 screen('settings');
 if(sub==='notifications')readWidgetInfo();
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
  me:settingsSub?null:profileFacts(),
  notifPlan:buildAppNotifPlan(),
  totalDone:total(),
  bookDone:bookDone(),
  bookTotal:book().total,
  starsTotal:starCount(),
  runtimeInfo:runtimeInfoCache,
  storageBytes,
  storageOK,
  isAndroid:runtimeInfoCache.dynamic,
  accountDemo:accountDemoState,
  widget:widgetInfo,
  cloud:cloudAvailable(state)?{link:linkFor(state),busy:cloudBusy,message:cloudMessage}:null,
  examPack:isAdultPlan()&&(packOnSale()||state.placementPro)?{owned:state.placementPro===true,price:packPrice()}:null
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
 }catch{toast('The workout could not start. Try again.')}
}
function restart(){
 if(!game)return;
 const g=game,keepPenalty=!g.finished&&g.mode!=='practice';
 const prevErrors=keepPenalty?(g.errors||0):0,prevHints=keepPenalty?(g.hints||0):0;
 let nextPuzzle=g.puzzle,seed=g.seed;
 if(keepPenalty&&g.puzzle.kind==='memory'&&g.board.moves>0){
  try{
   // The new sequence keeps its own seed, so sharing it opens the same one.
   const next=randomSeed();
   if(g.mode==='workout'){nextPuzzle=workoutPuzzle(g.workoutStep,next,g.difficulty);seed=next}
   else if(Number.isInteger(g.world)&&Number.isInteger(g.mechanic)){nextPuzzle=fresh(g.world,g.mechanic,g.difficulty,next,campaign,{allowExpert:true});seed=next}
  }catch{}
 }
 startGame(g.mode,{id:g.id,world:g.world,mechanic:g.mechanic,difficulty:g.difficulty,puzzle:nextPuzzle,date:g.date,workoutStep:g.workoutStep,seed,round:g.round,inRun:g.inRun});
 if(keepPenalty&&game){game.errors=prevErrors;game.hints=prevHints;renderGame();}
 persist();
}
function leave(){if(page==='game'&&game){pauseClock();keepRound();state.session=null;save()}}
function returnToGame(){if(!returnGame)return;game=returnGame;returnGame=null;mode=game.mode;screen('game');resumeClock();activateBoard()}
function promptPause(){if(game?.finished)return;pauseClock();modal('Paused','<p>'+esc(game.puzzle.title)+(game.id?' · Level '+levelNo(game.id):'')+(game.inRun?'<br><small class="muted">Your run is saved. This round restarts when you come back.</small>':game.board.moves>0?'<br><small class="muted">Leaving resets this puzzle.</small>':'')+'</p>',btn('resume','Resume','play','primary')+btn('restart','Restart','restart')+btn('quitGame','Quit'))}
function exitActiveGame(){keepRound();const m=game?.mode,run=game?.inRun,w=game?.world,id=game?.id;state.session=null;save();game=null;returnGame=null;if(m==='adventure'&&w!=null&&!firstRun)openWorld(w,id);else if(m==='daily'||run)configure(m,run?-1:0);else home()}
const runAction=act=>action(act);
function action(action){if(page==='home' && !state.player?.tourDone && ['continue','daily','expert','practice','achievements'].includes(action) && document.getElementById?.('appTour')){state.player.tourDone=true;save()}const [a,param,param2]=action.split(':'),n=Number(param),n2=Number(param2);
 if(a==='tile'||a==='choice'){move(a,n);return}
 if(['home','learn','practiceHub','worlds','achievements','chapter','placementHub'].includes(a)&&confirmLeaveDrill())return;
 if(['home','learn','practiceHub','placement','chapter','worlds','achievements','settings','practice','daily','endless','world','level','continue','workout'].includes(a))leave();
 switch(a){
 case 'home':home();break;
 case 'back':
  if(page==='game'&&game&&!game.finished&&game.board.moves>0){
   pauseClock();
   modal('Quit puzzle?','<p>'+(game.inRun?'Your run is saved at round '+game.round+'. The moves on this board are not.':'Your moves on this level will be cleared.')+'</p>',btn('resume','Keep playing','','primary')+btn('quitGame','Quit'));
   break;
  }
  exitActiveGame();
  break;
 case 'quitGame':if(dialog.open)dialog.close();exitActiveGame();break;
 case 'worlds':syncBook(state);openWorld(sectionOf(nextUp()));break;
 case 'levelBook':{
  state.levelBook=param==='puzzles'?'puzzles':'questions';returnGame=null;save('level_book');
  openWorld(sectionOf(nextUp()));
  main.querySelector?.('[data-act="levelBook:'+param+'"]')?.focus?.({preventScroll:true});
  break;
 }
 case 'mapStage':{
  // Goes to the first set of that stage with something left to do.
  const per=perSection(),from=Math.max(0,Math.min(per/100-1,n))*100;
  let set=0;while(set<setsPerStage-1&&Array.from({length:levelsPerPage},(_,i)=>world*per+from+set*levelsPerPage+i+1).every(id=>state.stars[id]))set++;
  levelPage=from/levelsPerPage+set;map();
  main.querySelector?.('[data-act="mapStage:'+from/100+'"]')?.focus?.({preventScroll:true});
  break;
 }
 case 'world':{
  openWorld(n);
  const row=main.querySelector?.('[data-act="world:'+world+'"]');
  row?.focus?.({preventScroll:true});
  // On phones the levels open under the tapped row, so bring that row to the top.
  if(row?.scrollIntoView&&matchMedia('(max-width:899px)').matches)row.scrollIntoView({block:'start'});
  break;
 }
 case 'mapPage':{
  levelPage=Math.max(0,Math.min(perSection()/levelsPerPage-1,n));
  map();
  main.querySelector?.('[data-act="mapPage:'+levelPage+'"]')?.focus?.({preventScroll:true});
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
 case 'onbNext':captureOnboardingInputs();if(validateOnboardingStep(onboardStep))showOnboardStep(onboardStep+1);break;
 case 'onbPrev':previousOnboardStep();break;
 case 'onbJump':captureOnboardingInputs();showOnboardStep(n||0);break;
 case 'onbFinish':completeOnboarding(true);break;
 case 'onbGoHome':completeOnboarding(false);break;
 case 'startTour':tourActive=true;tourStep=0;home();break;
 case 'tourNext':changeTour(1);break;
 case 'tourPrev':changeTour(-1);break;
 case 'tourFinish':{const tourSeen=tourActive&&tourStep===tourStops.length-1;tourActive=false;state.player??={...defaults.player};state.player.tourDone=true;save();toast(tourSeen?'That is the tour. Have fun!':'Tour skipped. Replay it from Settings, Help and support.');home();break;}
 case 'replayTour':tourActive=true;state.player??={...defaults.player};state.player.tourDone=false;tourActive=true;tourStep=0;save();home();break;
 case 'goal':state.player??={...defaults.player};state.player.dailyGoal=n||3;save();if(page==='settings')settings();else if(needsOnboarding())for(const b of main.querySelectorAll?.('.goalRow button')||[]){const on=b.dataset.act==='goal:'+state.player.dailyGoal;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))}else home();break;
 case 'workout':returnGame=null;startWorkout(param!==undefined?n:undefined);break;
 case 'speak':if(game)speak(game.puzzle.title+'. '+game.puzzle.objective+(game.puzzle.rule==='examQuestion'?'. '+game.puzzle.clues.join('. '):'')+(game.hint?'. Hint: '+game.hint:''));break;
 case 'notes':if(game&&supportsNotes(game.puzzle)){game.notesMode=!game.notesMode;renderGame()}break;
 case 'level':returnGame=null;level(n);break;
 case 'achievements':achievements();break;
 case 'dnaCompare':dnaShowBaseline=!dnaShowBaseline;redrawProgress(a);break;
 case 'practiceSkill':{returnGame=null;const wIdx=Number.isFinite(n)?n:0;configure('practice',wIdx,mapMechanicForPlayer(wIdx,0,state));break;}
 case 'practiceMech':{returnGame=null;const wIdx=Number.isFinite(n)?n:0;configure('practice',wIdx,mapMechanicForPlayer(wIdx,Number.isFinite(n2)?n2:0,state));break;}
 case 'reviewMistake':{returnGame=null;mode='practice';const wIdx=Number.isFinite(n)?n:0;setup={world:wIdx,mechanic:mapMechanicForPlayer(wIdx,Number.isFinite(n2)?n2:0,state),difficulty:1,timed:false,guided:true};begin();break;}
 case 'openAccountMenu':case 'settings':settingsAnimDir=page!=='settings'?'viewEnter':'';settings(null);refreshRuntimeCache();break;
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
 case 'replayOnboarding':modal('Replay the welcome setup?','<p>You can change your name, age and study choices. Your stars stay.</p>',btn('replayOnboardingDo','Start setup','','primary')+btn('resume','Cancel'));break;
 case 'replayOnboardingDo':dialog.close();state.experience=null;onboardStep=0;tourActive=false;starterWalkthrough=false;if(state.player){state.player.onboardingDone=false;state.player.tourDone=false}tourStep=0;save();home();break;
 case 'gameplayGuide':modal('Controls and shortcuts','<div class="rulesList"><p class="ruleItem"><strong>Number, Word &amp; Logic Grids:</strong> Tap an empty cell, then tap an answer pill. Toggle <em>Notes</em> on Sudoku/Binary boards to jot candidate numbers.</p><p class="ruleItem"><strong>Mazes &amp; Connections:</strong> Drag smoothly with one finger across adjacent squares (or use Arrow keys on desktop).</p><p class="ruleItem"><strong>Swap, Slide &amp; Rotate:</strong> Tap adjacent tiles to slide, tap two tiles to swap, or tap tiles to rotate 90° clockwise.</p><p class="ruleItem ruleShortcut"><strong>Shortcuts:</strong> H = Hint, N = Notes, Z/U = Undo, 1–9 = Answer, Esc = Pause.</p></div>',btn('resume','Got it','check','primary'));break;
 case 'support':{
  const titles={contact:'Contact support',bug:'Report a bug',puzzle:'Report a puzzle',feature:'Suggest a feature'};
  if(!Object.hasOwn(titles,param))break;
  const diagObj=reportDiagnostics();
  const emailInfo=appConfig.supportEmail?'Will open email draft to <strong>'+esc(appConfig.supportEmail)+'</strong>.':'This version has no support email yet, so nothing is sent. You can copy your report and keep it.';
  modal(titles[param]||'Feedback','<div class="modalBody"><label class="field">Your notes<textarea id="fbMsg" class="appInput fbArea" rows="3" maxlength="500" placeholder="Describe what happened or share your idea..."></textarea></label>'+(param==='puzzle'?'<label class="field">Level number or puzzle name<input id="fbLevel" class="appInput" type="text" placeholder="e.g. Level '+(state.last||1)+' or Arrow Alley"></label>':'')+'<label class="setting"><span><strong>Include diagnostic info</strong><small>Only attached if you approve below</small></span><input id="fbDiag" type="checkbox"></label><details class="diagPreview"><summary>Review diagnostic info</summary><pre>'+esc(JSON.stringify(diagObj,null,2))+'</pre></details><small class="muted">'+emailInfo+'</small></div>',btn('sendSupport:'+esc(param),appConfig.supportEmail?'Prepare email':'Copy report','upload','primary')+btn('resume','Cancel'));
  break;
 }
 case 'sendSupport':{
  const msg=($('#fbMsg')?.value||'').trim(),lvl=($('#fbLevel')?.value||'').trim(),inc=$('#fbDiag')?.checked;
  if(msg.length<5){markFieldError('#fbMsg','Please enter at least 5 characters describing your feedback.');break;}
  const diagObj=reportDiagnostics();
  const full=[ 'Category: '+param, lvl&&('Puzzle: '+lvl), 'Message: '+msg, inc?('Diagnostics: '+JSON.stringify(diagObj)):'Diagnostics: Not included' ].filter(Boolean).join('\n');
  if(appConfig.supportEmail&&typeof location!=='undefined'){
   location.href='mailto:'+encodeURIComponent(appConfig.supportEmail)+'?subject='+encodeURIComponent('[DailyReasoning '+param+']')+'&body='+encodeURIComponent(full);
   dialog.close();toast('Opening email client...');break;
  }
  if(navigator.clipboard?.writeText){navigator.clipboard.writeText(full).then(()=>toast('Report copied. It has not been sent.')).catch(()=>toast('The report could not be copied.'))}
  else if(navigator.share){navigator.share({title:'DailyReasoning Feedback',text:full}).catch(()=>{})}
  else{toast('This device cannot copy the report.');break;}
  dialog.close();break;
 }
 case 'viewChangelog':{
  const body=appConfig.changelog.map(c=>'<div class="chgItem"><strong>v'+esc(c.version)+' · '+esc(c.date)+'</strong><ul>'+c.notes.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>').join('');
  modal("What's New",body,btn('resume','Close','','primary'));break;
 }
 case 'checkUpdate':{
  if(runtimeInfoCache.dynamic){toast('Running Android Build '+runtimeInfoCache.version+' ('+runtimeInfoCache.build+'). Updates arrive via Google Play.');break}
  if(navigator.serviceWorker?.getRegistration){
   navigator.serviceWorker.getRegistration().then(reg=>{if(!reg){toast('Offline play will be ready on your next visit.');return}reg.update().then(()=>toast('Checked for updates. Anything new loads next time you open the app.')).catch(()=>toast('You are offline. Connect to check for updates.'))});
  }else toast('You are on version '+runtimeInfoCache.version+'.');
  break;
 }
 case 'rateApp':{
  if(runWithParentalGate('rateApp'))break;
  if(appConfig.playStoreUrl&&typeof window!=='undefined'){window.open?.(appConfig.playStoreUrl,'_blank','noopener,noreferrer');break}
  toast('The Play Store page is not available yet.');break;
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
 case 'resetSettingsConfirm':modal('Reset settings?','<p>Appearance, sound, reminders, accessibility and game options go back to how they started. Your stars and profiles stay.</p>',btn('resetSettingsDo','Reset','','primary')+btn('resume','Cancel'));break;
 case 'resetSettingsDo':{
  const freshDef=buildDefaultState(dateKey(),defaultReduced);
  state.settings=structuredClone(freshDef.settings);state.theme='classic';state.lastLightTheme='classic';state.lastDarkTheme='midnight';
  save();syncNotifications();dialog.close();toast('Settings restored to defaults.');settings();break;
 }
 case 'mute':state.settings.mute=!state.settings.mute;save();nav();if(page==='settings')settings();break;
 case 'continue':{if(!state.experience){const nameEl=$('#playerName');if(nameEl){state.player??={...defaults.player};state.player.name=nameEl.value.trim().slice(0,24);}const dobEl=$('#playerDob');if(dobEl?.value){const dAge=ageFromDob(dobEl.value);if(dAge!=null){state.player.dob=dobEl.value;const agId=ageGroupFromAge(dAge);const agObj=ageGroups.find(x=>x.id===agId);if(agObj){state.player.ageGroup=agObj.id;applyProfile(agObj.profile)}}}const profEl=$('#playerProfession');if(profEl?.value)state.player.profession=profEl.value;const favEl=$('#favCategory');if(favEl)state.player.focusWorld=Number(favEl.value)||0;const streakChk=$('#onboardStreakNotif');if(streakChk){state.settings.notifStreakSaver=!!streakChk.checked;if(streakChk.checked)state.settings.notifDaily=true;syncNotifications()}const choice=$('#experience')?.value||'Beginner';setExperience(state.profile==='kids'||state.profile==='elder'?'Beginner':choice);if(choice==='Skip'&&!state.profile){home();return}if(state.player?.startAt==='category'){const wIdx=Number(state.player.focusWorld)||0;configure('practice',wIdx,0);setup.difficulty=state.experience==='Pro'?3:state.experience==='Intermediate'?2:1;setup.guided=state.experience==='Beginner';begin();return}}level(nextUp());break}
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
 case 'quickEndless':returnGame=null;mode='endless';setup={world:-1,mechanic:0,difficulty:setup.difficulty||2,timed:!!n,guided:false};begin();break;
 case 'difficulty':setup.difficulty=n;redrawSetup(action);break;
 case 'guided':setup.guided=!!n;redrawSetup(action);break;
 case 'timed':setup.timed=!!n;redrawSetup(action);break;
 case 'endlessTopic':setup.world=Math.max(-1,Math.min(worlds.length-1,n));redrawSetup(action);break;
 case 'endlessContinue':mode='endless';begin(true);break;
 case 'endlessNew':{
  const run=state.endless.run;
  if(!run||run.round===1){begin();break}
  modal('Start a new run?','<p>Your current run ends at round '+run.round+' with '+run.score.toLocaleString('en')+' points. Your best results are kept.</p>',btn('begin','Start new run','play','primary')+btn('closeDialog','Keep this run'));
  break;
 }
 case 'closeDialog':dialog.close();break;
 case 'calDay':calPick=calPick===param?'':param;redrawCalendar(action);break;
 case 'calMonth':calBack=Math.max(0,Math.min(CALENDAR_MONTHS,calBack+n));calPick='';redrawCalendar(action);break;
 case 'playDay':if(/^\d{4}-\d{2}-\d{2}$/.test(param)&&param<=dateKey()){mode='daily';dailyDate=param;begin()}break;
 case 'begin':begin();break;
 case 'expert':returnGame=null;openExpert();break;
 case 'example':{const correct=n===4;if(correct){dialog.querySelector('.missing').textContent='4';dialog.querySelectorAll('[data-act^="example:"]').forEach(el=>el.disabled=true)}dialog.querySelector('#demoFeedback').textContent=correct?'Correct. 2 + 2 = 4, and 4 + 2 = 6. Choose Start level to try Level 1.':'Count two more than 2, then tap that number.';break}
 case 'resume':case 'tutorialStart':dialog.close();if(page!=='game'||!game)break;resumeClock();if(a==='tutorialStart'&&game.guided&&game.puzzle.kind!=='memory')hint(true);activateBoard();break;
 case 'rules':pauseClock();modal(esc(game.puzzle.title)+' rules',guideBody(game)+roundFacts(game,{maxTries:MAX_MISTAKES,hints:state.hintBalance??appConfig.freeHints,notes:supportsNotes(game.puzzle)}),btn('resume','Back to puzzle','play','primary'));break;
 case 'pause':promptPause();break;
 case 'hint':if(page==='drill')drillHint();else hint();break;
 case 'closeHint':dialog.close();if(page==='game')resumeClock();break;
 case 'watchHintAd':{
  const inDrill=page==='drill',session=inDrill?drillSession:game;
  if(!session||session.finished||state.hintBalance||asyncLocks.has('rewardedAd'))break;
  if(!rewardAdReady('hint')){promptHintRefill();break}
  const index=session.index,profile=state.profiles.activeId;
  if(inDrill)session.adStartedAt=Date.now();
  asyncLocks.add('rewardedAd');
  modal('Hint','<p role="status">Loading ad…</p>','');
  showRewardedAd({adUnitId:adUnits.hint(),childDirected:isMinor(state),adType:'rewarded_hint',
   placement:inDrill?'drill_hint':'game_hint_refill',rewardAmount:HINT_AD_REWARD}).then(r=>{
   if(profile!==state.profiles.activeId)return;
   const current=inDrill?page==='drill'&&session===drillSession&&session.index===index&&!session.revealed:page==='game'&&session===game;
   if(current){dialog.close();if(!inDrill)resumeClock()}
   if(r.rewarded){
    state.hintBalance+=HINT_AD_REWARD;countRewardAd(state,dateKey());
    save('hint_ad_reward');
    if(current&&!session.finished){if(inDrill)drillHint();else hint()}
   }else toast(r.error||r.unavailable?'Ad unavailable. Try again later.':'Ad closed early. Watch the whole ad to get the hint.');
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
  if(!rewardAdReady('streak')||asyncLocks.has('rewardedAd'))break;
  const rec=canRecoverStreak(state.playedDays,state.shieldedDays,dateKey());
  if(!rec.canRecover)break;
  asyncLocks.add('rewardedAd');
  modal('Recover Your Streak','<p id="adStatusText">Loading ad…</p>','');
  showRewardedAd({
   adUnitId:adUnits.streak(),
   childDirected:isMinor(state),
   adType:'rewarded_streak',
   placement:'home_streak_recovery',
   rewardAmount:1
  }).then(r=>{
   dialog.close();
   if(r.rewarded){
    state.shieldedDays??={};
    state.shieldedDays[rec.missedDay]=true;countRewardAd(state,dateKey());
    track('streak_updated',{streak_days:streakInfo(state.playedDays,dateKey(),state.shieldedDays).current,status:'recovered'});
    save('streak_recovered');nav();home();
    toast('Streak recovered!');
   }else{
    toast(r.unavailable?'No ad is available right now. Try again later.':'Watch the whole ad to recover your streak.');
   }
  }).finally(()=>asyncLocks.delete('rewardedAd'));
  break;
 }
 case 'parentalGateVerify':{
  const val=Number($('#parentGateAns')?.value);
  if(!parentalGate||val!==parentalGate.answer){
   toast('That is not right. Ask a parent or guardian to try again.');
   break;
  }
  const nextAct=parentalGate.nextAct;
  parentalGate=null;
  dialog.close();
  if(nextAct==='rateApp'){
   if(appConfig.playStoreUrl&&typeof window!=='undefined')window.open?.(appConfig.playStoreUrl,'_blank','noopener,noreferrer');
   else toast('The Play Store page is not available yet.');
  }else if(nextAct==='buyPlacementPro'){
   examPackOffer();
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
 case 'undo':if(!game||game.busy||game.finished)return;if(game.history.length){game.board=game.history.pop();game.tried={};game.hintStage=0;game.hint='';game.mark=-1;tone(392,.05);setTimeout(()=>tone(311,.06),55);persist();renderGame()}else toast('There are no moves to undo.');break;
 case 'restart':if(state.settings.confirmRestart&&game&&!game.finished&&game.board.moves>0){pauseClock();modal('Restart puzzle?','<p>Your moves on this board will be cleared.</p>',btn('resume','Keep playing','','primary')+btn('confirmRestart','Restart'))}else restart();break;
 case 'confirmRestart':dialog.close();restart();break;
 case 'replay':if(dialog.open)dialog.close();if(game?.mode==='adventure'&&game.puzzle.rule==='examQuestion'){level(game.id);break}restart();break;
 case 'retryFresh':{
  if(dialog.open)dialog.close();
  if(!game)break;
  const g=game;
  if(g.mode==='adventure'){level(g.id);break}
  if(g.mode==='daily'){mode='daily';dailyDate=g.date;}
  if(g.mode==='workout'){startWorkout(g.workoutStep);break}
  if(g.puzzle.rule==='crossSums'&&g.mechanic==='expert'){openExpert();break}
  begin(true);
  break;
 }
 case 'saveStudyPath':captureStudyFields();sanitizeStudySelection(state.player,{autoFillClass:true});syncFirstTopicToPath(state.player);if(validateStudyFields()){save('study_path');learnHub();}break;
 case 'learn':learnHub();break;
 case 'practiceHub':practiceHub();break;
 case 'practiceSubject':state.practiceSet={...practicePlan(),subject:param,topics:[]};practiceHub();break;
 case 'setPick':pickSet(param,param2);break;
 case 'startSet':startCustomSet();break;
 case 'placementHub':placementHub();break;
 case 'accountTab':accountDemoState.tab=param||'plans';settings('account');break;
 case 'accountAuthMode':accountDemoState.authMode=param||'login';settings('account');break;
 case 'demoGoogleLogin':{
  if(getAuthBaseUrl()){toast('Ready to send Google ID token to live server.');break;}
  modal('Google Sign-In Preview','<p>In production, this opens the official <strong>Google Identity Services</strong> popup and sends the signed ID token to <code>POST /api/auth/google</code>.</p><p class="muted">No Google Client ID is set yet — no real account was connected.</p>',btn('demoGoogleConfirm','Simulate UI login (Demo)','','primary')+btn('resume','Close','','secondary'));
  break;
 }
 case 'demoGoogleConfirm':{
  dialog.close();
  accountDemoState.demoUser={name:'Demo Learner',email:'demo@example.com',provider:'Google (Preview)'};
  accountDemoState.tab='auth';
  toast('Showing signed-in preview state (free tier).');
  settings('account');
  break;
 }
 case 'demoAuthSubmit':{
  const mode=param||accountDemoState.authMode||'login';
  const email=($('#authEmail')?.value||'').trim();
  const name=($('#authName')?.value||'').trim()||email.split('@')[0]||'Demo Learner';
  const pw=$('#authPassword')?.value||'';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){toast('Enter a valid email address to test.');break;}
  if(mode==='reset'){
   modal('Reset Email Preview','<p>Password reset link would be emailed to <strong>'+esc(email)+'</strong> via <code>POST /api/auth/password-reset/request</code>.</p><p class="muted">SMTP is not configured in demo mode, so no email was sent.</p>',btn('resume','Done','','primary'));
   break;
  }
  if(pw.length<8){toast('Use at least 8 characters for password.');break;}
  accountDemoState.demoUser={name,email,provider:'Email (Preview)'};
  toast('Signed-in preview active — no real server call made.');
  settings('account');
  break;
 }
 case 'demoLogout':accountDemoState.demoUser=null;toast('Logged out of demo preview.');settings('account');break;
 case 'demoCheckout':{
  const plan=DEMO_PLANS.find(p=>p.id===param)||DEMO_PLANS[1];
  modal('Checkout Preview · '+plan.name,
   '<div class="demoCheckoutBody"><p><strong>'+esc(plan.price)+' '+esc(plan.period)+'</strong></p><p>When live keys are connected, this opens <strong>Razorpay / Stripe</strong> (Web) or <strong>Google Play Billing</strong> (Android). Premium unlocks only after server-side webhook verification.</p><div class="demoBanner">'+icon('shield')+'<span><strong>Testing Mode:</strong> No money was charged and premium was <strong>not</strong> unlocked.</span></div></div>',
   btn('resume','Got it','','primary'));
  break;
 }
 case 'leaveProfileConfirm':{
  const pName=esc((state.player?.name||'this profile').trim()||'this profile');
  modal('Switch profile?','<p>The next screen lets you choose or add a profile. <strong>'+pName+'</strong> and all progress stay on this device.</p>',btn('leaveProfileDo','Switch profile','','primary')+btn('resume','Cancel','','secondary'));
  break;
 }
 case 'leaveProfileDo':{
  flushCloud();
  syncActiveIntoRegistry(state,dateKey(),defaultReduced);
  const fresh=buildDefaultState(dateKey(),defaultReduced);
  fresh.profiles={
   activeId:'p-'+Date.now().toString(36),
   order:[...state.profiles.order],
   list:state.profiles.list
  };
  fresh.settings={...fresh.settings,appearance:state.settings?.appearance||'light'};
  state=fresh;
  resetSessionView();
  save('profile_left');
  if(dialog.open)dialog.close();
  toast('Choose a profile or add a new one.');
  home();
  break;
 }
 case 'switchProfile':{
  flushCloud();
  const previousId=state.profiles.activeId,unused=needsOnboarding();
  if(!switchLocalProfile(state,param,dateKey(),defaultReduced))break;
  if(unused)deleteLocalProfile(state,previousId,dateKey(),defaultReduced);
  repairProgress();resetSessionView();
  grantDailyHints();save('switch_profile');syncNotifications();
  if(dialog.open)dialog.close();
  home();toast('Welcome back, '+(state.player?.name||'Explorer')+'.');
  break;
 }
 case 'resumeQuiz':if(['mock','quiz'].includes(param))resumeQuiz(param);break;
 case 'discardQuiz':{
  const info=savedQuizInfo(param);
  if(info)modal('Remove this '+(param==='mock'?'mock':'quiz')+'?','<p>Your '+info.done+(info.done===1?' answer':' answers')+' in <strong>'+esc(info.kept.title)+'</strong> will be cleared.</p>',btn('resume','Keep it','','primary')+btn('discardQuizDo:'+param,'Remove'));
  break;
 }
 case 'discardQuizDo':dropSavedQuiz(param);save('saved_quiz_removed');if(dialog.open)dialog.close();if(page==='placement')placementHub();else home();toast('Removed.');break;
 case 'resFilter':if(drillSession?.finished){drillSession.showAll=param==='all';const y=window.scrollY;renderResults();window.scrollTo(0,y||0);main.querySelector?.('[data-act="resFilter:'+param+'"]')?.focus?.({preventScroll:true});}break;
 case 'search':searchPage();break;
 case 'searchTry':searchTry(n);break;
 case 'trendWeek':trendPick=n;redrawProgress(action);break;
 case 'examDate':modal('Your exam date','<p>Home will count down the days and spread your remaining lessons across them.</p><label class="field">Date<input id="examDateInput" class="appInput" type="date" min="'+dateKey()+'" value="'+esc(state.player?.examDate||'')+'"></label>',btn('examDateSave','Save date','','primary')+(state.player?.examDate?btn('examDateClear','Remove date'):btn('resume','Cancel')));break;
 case 'examDateSave':{
  const v=$('#examDateInput')?.value||'';
  if(!/^\d{4}-\d{2}-\d{2}$/.test(v)||daysUntil(v)<0){markFieldError('#examDateInput','Choose today or a later date.');break;}
  state.player.examDate=v;save('exam_date');dialog.close();{const left=daysUntil(v);if(page==='settings')settings();else home();toast(!left?'Your exam is today. Good luck!':daysText(left)+' to go.');}
  break;
 }
 case 'examDateClear':delete state.player.examDate;save('exam_date');dialog.close();if(page==='settings')settings();else home();break;
 case 'backupSave':{
  try{
   const link=document.createElement('a'),url=URL.createObjectURL(new Blob([createBackup(state)],{type:'application/json'}));
   link.href=url;link.download='dailyreasoning-backup-'+dateKey()+'.json';document.body.appendChild(link);link.click();link.remove();
   setTimeout(()=>URL.revokeObjectURL(url),4000);toast('Backup file saved to your downloads.');
  }catch{toast('This device cannot save files here. Use Copy backup text.')}
  break;
 }
 case 'backupCopy':{
  const copied=navigator.clipboard?.writeText?.(createBackup(state));
  if(copied)copied.then(()=>toast('Backup copied. Paste it somewhere safe.')).catch(()=>toast('Could not copy. Check clipboard permission.'));
  else toast('Copying is not available on this device.');
  break;
 }
 case 'backupRestore':modal('Bring back a backup','<label class="field">Backup file<input id="backupFile" class="appInput" type="file" accept="application/json,.json,text/plain"></label><label class="field">Or paste the backup text<textarea id="backupText" class="appInput fbArea" rows="4"></textarea></label>',btn('backupCheck','Check backup','','primary')+btn('resume','Cancel'));break;
 case 'backupCheck':{
  const file=$('#backupFile')?.files?.[0],typed=$('#backupText')?.value||'';
  if(!file&&!typed.trim()){markFieldError('#backupText','Choose a file or paste the text first.');break;}
  Promise.resolve(file?(file.size>5e6?'':file.text()):typed).then(text=>{
   pendingBackup=readBackup(text);
   if(!pendingBackup){markFieldError(file?'#backupFile':'#backupText','This is not a DailyReasoning backup.');return;}
   const b=pendingBackup.profile;
   modal('Replace this profile?','<p>The backup is for <strong>'+esc(b.player.name||'Learner')+'</strong>, with '+levelsText(allStars(b).length)+(pendingBackup.savedAt?', saved on '+esc(shortDate(pendingBackup.savedAt.slice(0,10))):'')+'.</p><p>It replaces <strong>'+esc(state.player?.name||'this profile')+'</strong> on this device, with '+levelsText(total())+'.</p>',btn('backupDo','Replace','','primary')+btn('resume','Cancel'));
  }).catch(()=>toast('Could not read that file.'));
  break;
 }
 case 'cloudConnect':
  if(dialog.open)dialog.close();
  if(!cloudAvailable(state))break;
  if(page!=='settings'||settingsSub!=='backup')settings('backup');
  cloudTask(async()=>{
   const r=await connectCloud();
   if(!r.ok){toast(cloudMessage(r.code));return}
   if(r.found){askAboutCloudCopy(r.data,r.version,r.email);return}
   linkProfile(state,{email:r.email});
   const saved=await saveCloud(state,createBackup(state),{interactive:true});
   toast(saved.ok?'Your progress is saved to Google.':cloudMessage(saved.code));
  });
  break;
 case 'cloudSave':
  cloudTask(async()=>{
   const r=await saveCloud(state,createBackup(state),{interactive:true});
   if(r.ok){toast('Your progress is saved to Google.');return}
   if(r.code==='conflict'||r.code==='smaller'){
    const copy=await loadCloud();
    if(copy.ok&&copy.found)askAboutCloudCopy(copy.data,copy.version,linkFor(state)?.email);
    else toast(cloudMessage(copy.ok?'failed':copy.code));
   }else toast(cloudMessage(r.code));
  });
  break;
 case 'cloudRestore':
  cloudTask(async()=>{
   const r=await loadCloud();
   if(!r.ok)toast(cloudMessage(r.code));
   else if(!r.found)toast('There is no backup on Google yet.');
   else askAboutCloudCopy(r.data,r.version,linkFor(state)?.email);
  });
  break;
 case 'cloudUseCopy':{
  if(!cloudFound)break;
  const {copy,version,email}=cloudFound;cloudFound=null;
  state=restoreBackup(state,copy.profile,dateKey(),defaultReduced);
  repairProgress();resetSessionView();grantDailyHints();
  linkProfile(state,{email,version,text:createBackup(state)});
  save('cloud_restored');syncNotifications();
  if(dialog.open)dialog.close();
  home();toast('Your progress is back.');
  break;
 }
 case 'cloudKeepPhone':{
  if(!cloudFound)break;
  const {email}=cloudFound;cloudFound=null;
  if(dialog.open)dialog.close();
  if(!linkFor(state))linkProfile(state,{email});
  cloudTask(async()=>{
   const r=await saveCloud(state,createBackup(state),{force:true,interactive:true});
   toast(r.ok?'Your progress is saved to Google.':cloudMessage(r.code));
  });
  break;
 }
 case 'cloudUnlinkConfirm':modal('Stop Google backup?','<p>Your progress stays on this phone. You can also delete the backup from your Google Drive.</p>',btn('cloudUnlink','Stop and keep the backup','','primary')+btn('cloudErase','Stop and delete the backup','','danger')+btn('resume','Cancel','','subtle'));break;
 case 'cloudUnlink':case 'cloudErase':
  if(dialog.open)dialog.close();
  clearTimeout(cloudTimer);
  cloudTask(async()=>{
   const r=await unlinkCloud({erase:a==='cloudErase'});
   toast(!r.ok?cloudMessage(r.code):a==='cloudErase'?'Google backup deleted.':'Google backup is off.');
  });
  break;
 case 'widgetAdd':
  updateWidget();
  widgetPlugin()?.pin?.().then(r=>{if(!r.asked)toast('Hold an empty spot on your home screen, then choose Widgets.')}).catch(()=>{});
  break;
 case 'backupDo':{
  if(!pendingBackup)break;
  state=restoreBackup(state,pendingBackup.profile,dateKey(),defaultReduced);
  repairProgress();pendingBackup=null;resetSessionView();grantDailyHints();save('backup_restored');syncNotifications();
  if(dialog.open)dialog.close();
  home();toast('Backup restored.');
  break;
 }
 case 'deleteProfile':{
  const nm=esc(state.player?.name||'this learner');
  modal('Delete '+nm+'’s profile?','<p>This deletes '+(total()?total()+(total()===1?' finished level':' finished levels')+' and all ':'all ')+'stars, notes and settings from this device. You cannot undo it.</p>'+(linkFor(state)?'<p>The backup on Google stays there.</p>':''),btn('resume','Keep profile','','primary')+btn('deleteProfileDo','Delete','','danger'));
  break;
 }
 case 'deleteProfileDo':{
  if(linkFor(state))writeLink(null);
  const kept=deleteLocalProfile(state,state.profiles.activeId,dateKey(),defaultReduced);
  if(!kept)state=buildDefaultState(dateKey(),defaultReduced);
  resetSessionView();grantDailyHints();save('profile_deleted');syncNotifications();
  if(dialog.open)dialog.close();
  home();toast('Profile deleted.'+(kept?' Now using '+(state.player?.name||'the next profile')+'.':''));
  break;
 }
 case 'restorePurchases':{
  if(asyncLocks.has('placementBilling'))break;
  asyncLocks.add('placementBilling');
  restorePlacementPro({productId:productId()}).then(r=>{
   if(r.restored)packUnlocked('Your Exam Pack is active.');
   else toast(r.offline?'Connect to the internet to check your purchases.':r.unavailable||r.error?'Could not reach Google Play. Try again later.':'No Exam Pack found on this Google account.');
  }).finally(()=>asyncLocks.delete('placementBilling'));
  break;
 }
 case 'paperGo':paperGo(n);break;
 case 'paperNext':paperGo((drillSession?.index??0)+1);break;
 case 'paperPrev':paperGo((drillSession?.index??0)-1);break;
 case 'paperMark':{const ds=drillSession;if(!isPaper(ds))break;(ds.marked??=[])[ds.index]=!ds.marked[ds.index];keepQuiz();save('paper_mark');renderDrill();break;}
 case 'paperClear':{const ds=drillSession;if(!isPaper(ds))break;ds.answers[ds.index]=undefined;keepQuiz();save('paper_clear');renderDrill();break;}
 case 'paperList':{const ds=drillSession;if(!isPaper(ds))break;ds.listOpen=!ds.listOpen;renderDrill();if(ds.listOpen)main.querySelector?.('.paperList')?.scrollIntoView({block:'nearest'});break;}
 case 'paperSubmit':confirmSubmitPaper();break;
 case 'paperSubmitDo':if(dialog.open)dialog.close();submitPaper();break;
 case 'leaveDrill':{const back=drillBackAction();keepQuiz();save('quiz_left');drillSession=null;dialog.close();runAction(back);break;}
 case 'mockPenalty':mockPenalty=[0,.25,1/3][n]||0;if(page==='home')home();else placementHub();break;
 case 'setPlacementMode':placementExamMode=(param==='exam');if(page==='home')home();else placementHub();break;
 case 'startPlacement':startPlacement(param);break;
 case 'unlockPlacementSolutions':{
  if(drillSession?.finished){drillSession.showSolutionGate=true;renderResults();main.querySelector?.('.placementUnlockBar')?.scrollIntoView({block:'center'});}
  break;
 }
 case 'finishPlacementPreview':{
  if(drillSession&&!drillSession.finished){
   drillSession.finished=true;
   /* Score only what was offered: a perfect preview is 2/2, not 2/20, and unseen answers stay hidden. */
   drillSession.preview=true;
   drillSession.fullCount=drillSession.questions.length;
   drillSession.questions=drillSession.questions.slice(0,Math.max(1,drillSession.answers.length));
   drillSession.totalSec=Math.max(1,Math.round((Date.now()-(drillSession.startTime||Date.now()))/1000));
   renderDrill();
  }
  break;
 }
 case 'unlockPackAd':{
  const mock=mockById(param);
  if(!mock||asyncLocks.has('rewardedAd'))break;
  if(!rewardAdReady('mock')){toast(globalThis.navigator?.onLine===false?'Connect to the internet to watch an ad.':'No more ads today. Try again tomorrow.');break;}
  asyncLocks.add('rewardedAd');
  const profile=state.profiles.activeId;
  modal(esc(mock.title),'<p role="status">Loading ad…</p>','');
  showRewardedAd({adUnitId:adUnits.mock(),childDirected:isMinor(state),adType:'rewarded_placement',placement:mock.id,rewardAmount:1}).then(r=>{
   if(profile!==state.profiles.activeId)return;
   if(dialog.open)dialog.close();
   if(!r.rewarded){toast(r.error||r.unavailable?'No ad is available right now. Try again later.':'Watch the whole ad to open the mock.');return;}
   openMockWithAd(state,mock.id);countRewardAd(state,dateKey());save('mock_ad_unlocked');
   startPlacement(mock.id);
   toast('The full mock is open for one try.');
  }).finally(()=>asyncLocks.delete('rewardedAd'));
  break;
 }
 case 'buyPlacementPro':
  if(!packOnSale())break;
  if(!runWithParentalGate('buyPlacementPro',isMinor(state)))examPackOffer();
  break;
 case 'confirmPlacementPro':{
  if(asyncLocks.has('placementBilling'))break;
  asyncLocks.add('placementBilling');
  purchasePlacementPro({productId:productId()}).then(r=>{
   if(r.purchased){packUnlocked('Exam Pack unlocked. Every mock is open.');return;}
   if(r.pending&&dialog.open)dialog.close();
   toast(r.offline?'Connect to the internet to buy.':r.pending?'Payment is pending. The pack opens when it goes through.':r.cancelled?'Nothing was charged.':'Google Play could not finish the purchase. Try again.');
  }).finally(()=>asyncLocks.delete('placementBilling'));
  break;
 }
 case 'learnTab':learnTab=['chapters','formulas','saved','review'].includes(param)?param:'chapters';learnHub();break;
 case 'learnFilter':if(param==='saved'){learnTab='saved';}else{if(learnTab==='saved'||learnTab==='review')learnTab='chapters';learnPillar=param||'all';}learnHub();break;
 case 'chapter':{
  if(page==='chapter'&&activeChapterId&&activeChapterId!==param){
   const chs=studyOrder(curriculum(state.player)),oldIdx=chs.findIndex(c=>c.id===activeChapterId),newIdx=chs.findIndex(c=>c.id===param);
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
 case 'bookmarkLevelQ':{
  if(game?.puzzle?.rule!=='examQuestion')break;
  const topic=game.puzzle.title||'Exam',res=toggleQuestionBookmark(state,levelQuestion(game),{sourceType:'adult_world',world:game.world,mechanic:game.mechanic,topic});
  track('question_bookmarked',{question_id:res.key,topic,bookmarked:res.bookmarked,source_mode:'level'});
  save('question_bookmark');
  toast(res.bookmarked?'Saved. Find it in Lessons, under Saved.':'Removed from saved questions.');
  renderGame();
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
 case 'startPrepSet':startPrepSet(param,Number.isFinite(n2)?n2:$('#prepSet')?.value);break;
 case 'startTopicLevel':startTopicLevel(param,Number.isFinite(n2)&&n2>=1?n2:1);break;
 case 'startMixedQuiz':startMixedQuiz();break;
 case 'startWeakDrill':startWeakDrill(param&&param2?param+':'+param2:param||null);break;
 case 'startReviewDrill':startReviewDrill();break;
 case 'startBookmarkDrill':startBookmarkDrill();break;
 case 'retryCampaign':loadCampaignData().then(ok=>{if(ok)level(nextUp());});break;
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
   if(btnEl){btnEl.classList.toggle('on',!!r.ctx.roughOpen);btnEl.setAttribute('aria-pressed',String(!!r.ctx.roughOpen));btnEl.setAttribute('aria-expanded',String(!!r.ctx.roughOpen));}
   slot.scrollIntoView?.({block:'nearest'});
   initRoughCanvas(main,r.ctx,r.idx);
  }else if(page==='drill')renderDrill();else renderGame();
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
 case 'another':if(game.mechanic==='expert'){openExpert();break}if(game.guided)setup.guided=false;begin(true);break;
 case 'next':{
  if(asyncLocks.has('next'))break;
  const nextId=game.id+1;
  if(pendingInterstitial&&!state.adsRemoved){
   pendingInterstitial=false;
   // Not loaded in time: go on without it and try again after the next level.
   if(!isInterstitialLoaded())state.adCounter=INTERSTITIAL_FREQUENCY-1;
   else{
    asyncLocks.add('next');interstitialLoading=true;
    showInterstitialAd().finally(()=>{interstitialLoading=false;asyncLocks.delete('next');if(dialog.open)dialog.close();level(nextId);});
    break;
   }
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
document.addEventListener('input',ev=>{ev.target.classList?.remove('inputError');ev.target.removeAttribute?.('aria-invalid');if(page==='home'&&Object.keys(onboardErrors).length){(ev.target.closest?.('.onboardField')?.querySelector('.fieldError')||$('.wizardActions .fieldError'))?.remove?.()}if(ev.target.id==='playerName'){state.player??={...defaults.player};if(page==='settings')return;state.player.name=ev.target.value.slice(0,24);save()}});
document.addEventListener('change',ev=>{const el=ev.target;if(el.id==='learnerAge')return;el.classList?.remove('inputError');el.removeAttribute?.('aria-invalid');if(el.id==='homeViewSelect'){if(tourActive){tourActive=false;state.player.tourDone=true}state.homeView=['all','topics','puzzles','placement'].includes(el.value)?el.value:'all';save('home_view');home();return}if(el.id==='homeTopicSelect'){homeTopicId=el.value;home();return}if(el.dataset?.actToggle==='toggleAnalyticsDebug'){state.analyticsMeta??={};state.analyticsMeta.debug=Boolean(el.checked);setAnalyticsDebug(state.analyticsMeta.debug);save('toggle_diag');if(page==='settings')settings();toast(el.checked?'Developer diagnostics enabled.':'Developer diagnostics disabled.');return}if(el.id==='category'){setup.world=+el.value;setup.mechanic=0;setupScreen()}if(el.id==='mechanic'){setup.mechanic=+el.value;setupScreen()}if(el.id==='changeExperience'){setExperience(el.value);if(page==='settings')settings('profile');toast('Comfort level updated.');return}if(el.id==='playerName'&&page==='settings'){const nc=validatePlayerName(el.value);if(!nc.ok){markFieldError('#playerName',nc.error);return}state.player.name=nc.clean;save();settings();toast('Display name saved.')}if(el.id==='playerDob'||el.id==='changeDob'){const age=ageFromDob(el.value);if(el.value&&age==null){markFieldError('#'+el.id,'Please enter a valid date of birth (age 5–99).');return}state.player??={...defaults.player};state.player.dob=el.value||'';delete state.player.dobRaw;const agId=ageGroupFromAge(age);if(agId&&page!=='settings'){const ag=ageGroups.find(x=>x.id===agId);if(ag){state.player.ageGroup=ag.id;applyProfile(ag.profile)}}save();if(page==='settings')settings();else home()}if(el.id==='playerProfession'||el.id==='changeProfession'){state.player??={...defaults.player};state.player.profession=el.value;save()}if(el.id==='learningGoal'||el.id==='changeLearningGoal'){state.player??={...defaults.player};state.player.learningGoal=['aptitude','balanced','brain'].includes(el.value)?el.value:'balanced';syncFirstTopicToPath(state.player);save();if(page==='settings')settings('profile');else home();return}if(el.id==='changeFirstTopic'){state.player??={...defaults.player};if(curriculum(state.player).some(ch=>ch.id===el.value)){state.player.firstTopic=el.value;save();toast('Starting topic updated.');}return}if(el.id==='favCategory'||el.id==='changeFocusWorld'){state.player??={...defaults.player};state.player.focusWorld=Number(el.value)||0;save();if(page==='home')home()}if(el.id==='onboardStreakNotif'){state.settings.notifStreakSaver=!!el.checked;if(el.checked)state.settings.notifDaily=true;save();syncNotifications()}if(el.id==='experience'){state.player??={...defaults.player};state.player.pendingExp=el.value;onboardErrors.experience='';save();return}if(el.dataset.setting){uiTap();const key=el.dataset.setting,val=el.type==='time'?el.value:el.type==='checkbox'?el.checked:+el.value;if(el.type==='time'&&!/^\d{2}:\d{2}$/.test(val))return;state.settings[key]=val;if(key==='largeText')state.settings.fontScale=val?Math.max(1.15,state.settings.fontScale||1):1;if(key==='autoSave'&&!val)state.session=null;save();nav();if(['notifDaily','notifWorkout','notifStreakSaver','notifTime','quietEnabled','quietStart','quietEnd'].includes(key))syncNotifications(true);if(page==='settings')settings()}});
/* Escape and the phone's Back button close a message the same way. Only a message over a puzzle also acts on the puzzle. */
function dismissDialog(){
 if(page!=='game'||!game)dialog.close();
 else if(game.finished){dialog.close();exitActiveGame()}
 else action(game.timed&&elapsed()>=180000?'untimed':'resume');
}
dialog.addEventListener('cancel',ev=>{ev.preventDefault();if(!interstitialLoading&&!asyncLocks.has('rewardedAd'))dismissDialog()});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'&&page==='home'&&!dialog.open&&document.getElementById?.('appTour')){ev.preventDefault();action('tourFinish');return}
 if(dialog.open||ev.ctrlKey||ev.metaKey||ev.altKey)return;
 const tag=ev.target?.tagName;
 if(ev.key==='Enter'&&tag==='INPUT'&&ev.target.closest?.('#onboardWizard')){ev.preventDefault();const age=$('#learnerAge');if(ev.target.id==='playerName'&&!age?.value)age?.focus();else action('onbNext');return}
 if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return;
 if(page==='drill'&&drillSession&&!drillSession.finished){
  const ds=drillSession,k=ev.key.toLowerCase();
  const choiceIdx={'1':0,'2':1,'3':2,'4':3,'a':0,'b':1,'c':2,'d':3}[k];
  if(choiceIdx!==undefined&&!ds.revealed&&ds.questions?.[ds.index]?.choices?.[choiceIdx]!==undefined){
   ev.preventDefault();answerDrill(choiceIdx);return;
  }
  if(isPaper(ds)&&(ev.key==='ArrowRight'||ev.key==='ArrowLeft')){ev.preventDefault();paperGo(ds.index+(ev.key==='ArrowRight'?1:-1));return;}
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
 if(p.kind==='fill'&&p.rule!=='examQuestion'&&/^\d$/.test(ev.key)){
  const allSingle=p.choices.every(c=>/^\d$/.test(c));
  if(allSingle){const i=p.choices.indexOf(ev.key);if(i>=0)move('choice',i)}
  else if(ev.key!=='0'){const idx=Number(ev.key)-1;if(idx<p.choices.length)move('choice',idx)}
 }
 if(p.rule==='examQuestion'){
  if(game.finished){if(ev.key==='ArrowRight'){ev.preventDefault();main.querySelector?.('.qFoot .primary')?.click()}return}
  if(k==='r'){ev.preventDefault();action('toggleRoughSheet');return;}
  const idx={'1':0,'2':1,'3':2,'4':3,'a':0,'b':1,'c':2,'d':3}[k];
  if(idx!==undefined&&idx<p.choices.length){ev.preventDefault();move('choice',idx);}
 }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){updateWidget();flushCloud()}else if(page==='settings'&&settingsSub==='notifications')readWidgetInfo();if(document.hidden&&page==='game'&&game&&!game.finished&&!game.paused)promptPause();syncWakeLock()});
window.addEventListener('pagehide',()=>{if(page==='game')persist();else if(page==='drill'&&drillSession&&!drillSession.finished){keepQuiz();save('quiz_kept')}});
setInterval(()=>{if(page==='game'&&game?.timed&&!game.paused&&!game.finished){const node=$('#timer');if(node)node.textContent=timeText();if(elapsed()>=180000&&game.inRun){pauseClock();endRun('Time is up')}else if(elapsed()>=180000){pauseClock();modal('Time is up','<p>Continue this puzzle at your own pace, or start a new timed round.</p>',btn('untimed','Keep playing','play','primary')+btn('another','New round'))}}},300);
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
 grantDailyHints();
 if(page==='home')home();
 if(page==='setup'&&mode==='daily')setupScreen();
}
pruneRetryNonces();
grantDailyHints();
window.addEventListener('focus',refreshDate);
window.addEventListener('focus',checkStore);
setTimeout(checkStore,1500);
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
  if(flushed>0)save('offline_flush');
 });
 window.addEventListener('storage',ev=>{
  if(ev.key!=='mindfinity.v1'||!ev.newValue)return;
  try{
   const incoming=migrateState(JSON.parse(ev.newValue),dateKey(),defaultReduced);
   syncBook(incoming);
   if(incoming.profiles?.activeId===state.profiles?.activeId){
    state=mergeProfileStates(state,incoming);
    syncActiveIntoRegistry(state,dateKey(),defaultReduced);
    if(page==='home')home();else if(page==='learn')learnHub();else if(page==='achievements')achievements();
   }
  }catch{}
 });
}
playLaunch($('#appSplash'),{reduced:motionReduced()});
function openSharedChallenge(){
 const h=typeof location!=='undefined'?location.hash:'';
 if(!h.startsWith('#c='))return;
 const c=parseShareCode(h.slice(3));
 try{
  if(!c)throw Error('Unknown code');
  const {kind,seed,type}=c;
  if(kind==='level'){if(book().type==='puzzles'&&levelOpen(c.id))level(c.id);else if(campaign[c.id-1])startGame('practice',campaign[c.id-1]);}
  else if(kind==='expert')openExpert(seed);
  else if(kind==='daily')startGame('practice',{world:DAILY_WEEK.find(d=>d.kind===type).world,mechanic:'daily-'+type,difficulty:3,seed,puzzle:dailyPuzzle(type,seed)});
  else if(kind==='workout')startGame('practice',{world:[4,10,0][c.step],mechanic:'workout-'+c.step,difficulty:c.difficulty,seed,puzzle:workoutPuzzle(c.step,seed,c.difficulty)});
  else if(kind==='endless')startGame('practice',{world:ENDLESS_WORLDS[type-1],mechanic:'endless-'+(type-1),difficulty:2,seed,puzzle:endlessSpecial(type,seed)});
  // Built with the same options as the game it was shared from, or it would be a different puzzle.
  else startGame('practice',{world:c.world,mechanic:c.mechanic,difficulty:c.difficulty,seed,puzzle:fresh(c.world,c.mechanic,c.difficulty,seed,campaign,{allowExpert:true})});
 }catch{toast('This shared puzzle could not be opened.')}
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
   if((!snap?.page||snap.page==='home')&&needsOnboarding()){captureOnboardingInputs();showOnboardStep(snap?.setupStep||0);}
   else if(!snap||!snap.page||snap.page==='home'){home();if(snap?.setupStep>0)history.go(-snap.setupStep);} // Setup is done: step over its old entries.
   else if(snap.page==='learn'){learnTab=snap.learnTab||'chapters';learnPillar=snap.learnPillar||'all';learnHub();}
   else if(snap.page==='chapter'){if(snap.activeChapterId)openChapter(snap.activeChapterId);else learnHub();}
   else if(snap.page==='search'){searchPage();}
   else if(snap.page==='placement')placementHub();
   else if(snap.page==='practiceHub')practiceHub();
   else if(snap.page==='worlds'){if(Number.isFinite(snap.world))world=snap.world;levelPage=Math.max(0,Math.min(4,Number(snap.levelPage)||0));mapFilter=-1;map();}
   else if(snap.page==='setup'){
    // Practice, Daily and Endless share this page, so go back to the one this entry was for.
    if(snap.setupMode&&snap.setupMode!==mode)configure(snap.setupMode,snap.setupMode==='endless'?-1:snap.setupMode==='practice'?Math.max(0,setup.world):0);
    else setupScreen();
   }
   else if(snap.page==='achievements'){achievements();}
   else if(snap.page==='dna'){achievements();}
   else if(snap.page==='settings'){settings(snap.settingsSub||null);}
   else if(snap.page==='drill'){
    if(drillSession){screen('drill');renderDrill();}
    else if(snap.fromPlacement)placementHub();
    else if(snap.activeChapterId)openChapter(snap.activeChapterId);
    else learnHub();
   }else if(snap.page==='game'){
    if(game){mode=game.mode;screen('game');if(game.finished)renderGame();else{resumeClock();activateBoard();}}
    else if(['daily','endless'].includes(mode))home();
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
 if(dialog.open){dismissDialog();return}
 if(page==='game'){action('back');return}
 if(page==='drill'){action(drillBackAction());return}
 if(page==='search'){learnHub();return}
 if(page==='placement'){practiceHub();return}
 if(page==='setup'){action(hub);return}
 if(page==='chapter'){learnHub();return}
 if(page==='settings'&&settingsSub){settings(null);return}
 if(page!=='home'){home();return}
 if(needsOnboarding()&&onboardStep>0){previousOnboardStep();return}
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
  toast('Levels could not load. Try again.');
  return false;
 }
}
const campaignReady=loadCampaignData();
campaignReady.then(()=>{openSharedChallenge();});
campaignReady.then(()=>{scheduleWidget();capApp?.addListener?.('appUrlOpen',ev=>openFromWidget(ev?.url))});
window.addEventListener('hashchange',()=>campaignReady.then(()=>openSharedChallenge()));
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(()=>{})}




















