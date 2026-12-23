import {spawn} from 'node:child_process';
import {mkdtemp, rm, readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {once} from 'node:events';

const origin = 'http://localhost:4173';
let localServer = null;
try {
  await fetch(origin, {signal: AbortSignal.timeout(800)});
} catch {
  localServer = spawn(process.execPath, [fileURLToPath(new URL('./serve.mjs', import.meta.url))], {
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error('Local server start timed out')), 5000);
    localServer.stdout.on('data', chunk => {
      if (String(chunk).includes('DailyReasoning at')) { clearTimeout(timer); resolve(); }
    });
    localServer.once('exit', code => { clearTimeout(timer); reject(Error('Local server exited: ' + code)); });
  });
}

const profile = await mkdtemp(path.join(tmpdir(), 'mindfinity-qa-'));
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new','--disable-gpu','--disable-background-networking','--no-first-run',
  '--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'
], {windowsHide:true,stdio:['ignore','ignore','pipe']});
const timeout = setTimeout(()=>{chrome.kill();localServer?.kill();process.exit(1)},60000);
let socket, sendRef = null;
try {
  const endpoint = await new Promise((resolve,reject)=>{
    let log='';
    chrome.stderr.on('data',chunk=>{log+=chunk;const m=log.match(/DevTools listening on (ws:\/\/[^\s]+)/);if(m)resolve(new URL(m[1]))});
    chrome.once('exit',code=>reject(Error('Chrome exited: '+code)));chrome.once('error',reject);
  });
  const tabs=await (await fetch('http://'+endpoint.host+'/json/list')).json();
  socket=new WebSocket(tabs.find(tab=>tab.type==='page').webSocketDebuggerUrl);
  await once(socket,'open');
  let serial=0;const pending=new Map(),errors=[];
  socket.addEventListener('message',event=>{
    const msg=JSON.parse(event.data);
    if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.text);
    const req=pending.get(msg.id);if(!req)return;
    pending.delete(msg.id);if(msg.error)req.reject(Error(msg.error.message));else req.resolve(msg.result);
  });
  function send(method,params={}) {
    const id=++serial;return new Promise((resolve,reject)=>{pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}))});
  }
  sendRef = send;
  async function evaluate(expression) {
    const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  }
  async function until(test) {
    for(let i=0;i<100;i++){if(await evaluate(test))return;await new Promise(r=>setTimeout(r,75))}
    throw Error('Timed out waiting for '+test+' — '+await evaluate('document.body.innerText.slice(-900)'));
  }
  async function click(action){await evaluate('document.querySelector('+JSON.stringify('[data-act="'+action+'"]')+').click()')}
  await send('Runtime.enable');await send('Page.enable');await send('Network.enable');
  await send('Page.navigate',{url:origin});await until("document.querySelector('#onboardWizard')!==null");
  await evaluate("navigator.serviceWorker.ready.then(()=>true)");await until('!!navigator.serviceWorker.controller');
  await send('Emulation.setDeviceMetricsOverride',{width:360,height:780,mobile:true,deviceScaleFactor:1});
  assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'));
  assert(await evaluate('getComputedStyle(document.querySelector("nav.tabBar")).display==="none"'));
  await evaluate("(()=>{const el=document.querySelector('#playerName');el.value='Player';el.dispatchEvent(new Event('input',{bubbles:true}));})()");
  async function input(id,value){await evaluate("(()=>{const el=document.getElementById("+JSON.stringify(id)+");el.value="+JSON.stringify(value)+";el.dispatchEvent(new Event('input',{bubbles:true}));})()")}
  await input('learnerAge','10');
  assert.equal(await evaluate("Array.from(document.querySelectorAll('#schoolClass option'),o=>o.value).some(v=>v==='11'||v==='12')"),false,'Age 10 must not allow Class 11 or 12');
  await input('learnerAge','14');await input('schoolClass','8');
  await click('onbNext');await until("document.querySelector('#firstTopic')!==null");
  await input('firstTopic','class-8-practice');
  await click('onbNext');await until("document.querySelector('.reviewGrid')!==null");
  assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'));
  await click('onbFinish');
  await until("document.querySelector('#onboardCelebrate')!==null");
  await click('onbEnterHub');await until("document.querySelector('.chapterPage')!==null");assert.match(await evaluate("document.querySelector('.chapterPage h1').textContent"),/Powers and exponents/);await click('home');
  await until("document.querySelectorAll('.modes .modeCard').length===2");
  assert.equal(await evaluate("document.querySelector('#appTour')"),null,'Home must land cleanly without an unexpected tour popup');
  await until("document.querySelector('#tourInvite')!==null");await click('startTour');
  await until("document.querySelector('#appTour')!==null");
  for(const width of [320,768]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:700,mobile:true,deviceScaleFactor:1});
    for(const [i,selector] of ['.heroCopy [data-act=continue]','.modeCard[data-act=daily]','.modeCard[data-act=endless]','nav [data-act=achievements]'].entries()){
      if(i)await click('tourNext');
      await until("(()=>{const r=document.querySelector('#tourRing').getBoundingClientRect(),t=document.querySelector("+JSON.stringify(selector)+").getBoundingClientRect(),c=document.querySelector('#appTour').getBoundingClientRect();return Math.abs(r.top-t.top+4)<1&&Math.abs(r.left-t.left+4)<1&&c.top>=0&&c.bottom<=innerHeight+1&&(c.bottom<=t.top||c.top>=t.bottom)})()");
    }
    for(let i=0;i<3;i++)await click('tourPrev');
  }
  await click('tourFinish');
  for(const width of [320,375,400,1280]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:800,mobile:false,deviceScaleFactor:1});
    assert(await evaluate(`(()=>{
      const rect=selector=>document.querySelector(selector).getBoundingClientRect();
      const name=rect('.topBar .brandWordmark'),stats=rect('.topBar .stats');
      return name.right+4<=stats.left && stats.right<=innerWidth && document.querySelector('.topBar [data-act=mute]')===null;
    })()`),'Header spacing at '+width);
  }
  if(process.env.DOM_PROBE_PATH)await evaluate(await readFile(process.env.DOM_PROBE_PATH,'utf8'));
  for(const width of [320,375,430,1280]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:800,mobile:false,deviceScaleFactor:1});
    await click('learn');
    if(process.env.DOM_PROBE_PATH){
      const probe=await evaluate('window.unslopProbe({minTarget:40})');
      assert.deepEqual(probe.small,[],'Study hub touch targets at '+width);
      assert.deepEqual(probe.noName,[],'Study hub accessible names at '+width);
    }
    await click('chapter:class-8-applied');
    assert.equal(await evaluate("document.querySelector('.chapterPage h1').textContent"),'Reading a scale drawing');
    assert(await evaluate("document.querySelector('#chapterExamples').innerText.includes('3 m')"));
    assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'));
    await click('home');
  }
  for (const width of [320,375,650,768,1024,1440]) {
    await send('Emulation.setDeviceMetricsOverride',{width,height:800,mobile:false,deviceScaleFactor:1});
    for(const page of ['home','learn','worlds','endless','daily','settings','achievements']){
      if(['endless','daily'].includes(page))await click('home');
      await click(page);
      assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'),page+' overflow at '+width);
      for(const theme of ['theme-midnight']){
        const fits=await evaluate(`(()=>{const body=document.body,original=body.className;body.classList.add('${theme}');const fits=document.documentElement.scrollWidth<=innerWidth;body.className=original;return fits})()`);
        assert(fits,page+' overflow in '+theme+' at '+width);
      }
      if(page==='settings'){
        for(const sub of ['profile','preferences','gameplay','notifications','accessibility','privacy','help','about']){
          await click('setSub:'+sub);
          assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'),'settings:'+sub+' overflow at '+width);
          await click('settingsBack');
        }
      }
    }
    await click('home');
    await click('expert');if(await evaluate('document.querySelector("dialog").open'))await click('resume');
    assert(await evaluate("document.querySelector('.pageTitle').textContent==='Expert cross sums'"));
    assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'),'expert overflow at '+width);
    await click('home');
  }
  await send('Emulation.setDeviceMetricsOverride',{width:360,height:780,mobile:true,deviceScaleFactor:1});
  await send('Emulation.setDeviceMetricsOverride',{width:320,height:700,mobile:true,deviceScaleFactor:1});
  await click('home');
  await evaluate("document.querySelector('[data-act=learn]').click()");
  await click('learn');
  await click('home');
  await click('continue');await until("document.querySelector('dialog[open]')!==null");
  await click('example:3');assert.match(await evaluate('document.querySelector("#demoFeedback").textContent'),/Count/);
  await click('example:4');assert.match(await evaluate('document.querySelector("#demoFeedback").textContent'),/Correct/);
  await click('tutorialStart');
  for(const [width,height] of [[360,800],[412,915],[740,360]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});
    const layout=await evaluate("(()=>{const box=s=>document.querySelector(s).getBoundingClientRect();const stage=box('.boardStage'),title=box('.hud h1'),board=box('.boardViewport'),dock=box('.gameDock');return {top:title.top-stage.top,bottom:stage.bottom-board.bottom,overlap:Math.min(board.bottom-dock.top,board.right-dock.left),overflow:document.documentElement.scrollWidth-innerWidth}})()");
    assert(layout.overflow<=1 && layout.overlap<=1,JSON.stringify(layout));
    if(height>width)assert(layout.top<0 && layout.bottom>0,JSON.stringify(layout));
    console.log('Level 1 '+width+'x'+height,layout);
  }
  await click('rules');assert.match(await evaluate('document.querySelector("dialog").innerText'),/three stars|3\u2605/i);
  await click('resume');await click('hint');assert.match(await evaluate('document.querySelector(".hintBox").innerText'),/change from|equal jumps/);
  const answer=await evaluate("fetch('./campaign.json').then(r=>r.json()).then(c=>c[0].puzzle.answer[0])");
  await evaluate("[...document.querySelectorAll('.choice')].find(el=>el.textContent==="+JSON.stringify(answer)+").click()");
  await until("document.querySelector('dialog[open]')?.textContent.includes('Level 1 complete')");
  assert.equal(await evaluate("JSON.parse(localStorage.getItem('mindfinity.v1')).stars[1]"),2);
  assert.match(await evaluate('document.querySelector("dialog").innerText'),/1-day streak/);
  assert.doesNotMatch(await evaluate('document.querySelector("dialog").innerText'),/coins/i);
  for(const [width,height] of [[320,568],[740,360]]){
    await send('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});
    assert(await evaluate("(()=>{const el=document.querySelector('dialog [data-act=next]'),r=el.getBoundingClientRect();return r.top>=0 && r.bottom<=innerHeight && el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})()"));
  }
  await click('next');await until("document.querySelector('.topTitle')?.textContent.includes('Level 2')");
  await click('worlds');
  await send('Emulation.setDeviceMetricsOverride',{width:320,height:568,mobile:true,deviceScaleFactor:1});
  const mapPlay=await evaluate("document.querySelector('.mapPlay').textContent");
  assert.match(mapPlay,/Play Level 2/);
  assert(await evaluate("document.querySelectorAll('.levels button').length===20 && document.querySelector('.completedCell .lvlStars') && document.querySelector('.levels .current .ico')!==null"));
  assert(await evaluate("getComputedStyle(document.querySelector('.levels')).gridTemplateColumns.split(' ').length===5 && document.documentElement.scrollWidth<=innerWidth"));
  await click('mapNext');
  assert.equal(await evaluate("document.querySelector('.mapPaging h2').textContent"),'Levels 21–40');
  await click('mapPrev');
  async function selectMap(id,value){
    await evaluate(`{const el=document.getElementById('${id}');el.value='${value}';el.dispatchEvent(new Event('change',{bubbles:true}))}`);
  }
  await selectMap('mapMechanic',2);
  assert(await evaluate("[...document.querySelectorAll('.levels button')].every(el=>el.title==='Target Trail') && document.querySelector('.levels button')!==null"));
  assert.equal(await evaluate("document.querySelector('.mapPlay').textContent"),mapPlay);
  await click('browseSections');await click('world:1');
  assert.match(await evaluate("document.querySelector('.mapLock').textContent"),/Complete Level 100/);
  assert(await evaluate("document.querySelectorAll('.levels button:disabled').length===20 && document.querySelector('#mapMechanic').value==='-1'"));
  await evaluate("document.querySelector('.mapPlay').click()");
  await until("document.querySelector('.topTitle')?.textContent==='Level 2'");
  await click('worlds');await click('home');
  assert(await evaluate("document.querySelectorAll('.streakStrip li').length===7 && document.querySelectorAll('.streakStrip .hit').length===1"));
  for (const [title, worldIdx, mechanicIdx] of [['Missing Numbers',0,0],['Target Trail',0,2],['Domino Trail',6,0]]) {
    await click('worlds');
    await click('browseSections');await click('world:'+worldIdx);
    await selectMap('mapMechanic',mechanicIdx);
    await evaluate("document.querySelector('.mapPractice').click()");
    await click('guided:0');await click('begin');
    if(await evaluate('document.querySelector("dialog").open'))await click('resume');
    assert.equal(await evaluate("document.querySelector('.hud h1').textContent"),title);
    for (const [width,height] of [[320,568],[390,844],[412,915]]) {
      await send('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});
      assert(await evaluate(`(() => {
        const board=document.querySelector('.boardPanel').getBoundingClientRect();
        const dock=document.querySelector('.gameDock').getBoundingClientRect();
        const tiles=document.querySelector('.boardViewport').getBoundingClientRect();
        const header=document.querySelector('header').getBoundingClientRect();
        const title=document.querySelector('.hud h1').getBoundingClientRect();
        return title.top-header.bottom<65 && Math.abs((tiles.top+tiles.bottom)/2-innerHeight/2)<innerHeight*.2 &&
          dock.bottom<=innerHeight && innerHeight-dock.bottom<30 && dock.top-board.bottom <= 12 && dock.top>=board.bottom &&
          document.querySelector('.feedbackSlot').getBoundingClientRect().height===0;
      })()`),title+' board-to-controls gap at '+width);
    }
    if(title==='Domino Trail'){
      await click('hint');
      assert.match(await evaluate('document.querySelector("dialog").innerText'),/Rewarded ads are unavailable/);
      await click('closeHint');
      await evaluate(`import('./config.js').then(({appConfig})=>{
        appConfig.admobRewardedHintId='test';
        let attempt=0;
        window.Capacitor={Plugins:{AdMob:{
          prepareRewardVideoAd:async()=>{if(++attempt===2)throw Error('network')},
          showRewardVideoAd:async()=>attempt===3?{amount:1}:undefined
        }}};
      })`);
      await send('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
      await click('hint');
      assert.match(await evaluate('document.querySelector("dialog").innerText'),/offline/);
      await click('closeHint');
      await send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
      for(const message of ['Ad closed','Ad unavailable']){
        await click('hint');await click('watchHintAd');
        await until("!document.querySelector('dialog').open");
        assert((await evaluate("document.querySelector('#toast').textContent")).includes(message));
        assert.equal(await evaluate("document.querySelector('.hintBox')"),null);
      }
      await click('hint');await click('watchHintAd');await until("document.querySelector('.hintBox')!==null");
      assert.equal(await evaluate("JSON.parse(localStorage.getItem('mindfinity.v1')).hintBalance"),0);
    }else await click('hint');
    if(title==='Missing Numbers'){
      assert.equal(await evaluate("document.querySelectorAll('.jumpEndpoint').length"),2);
      assert.match(await evaluate("document.querySelector('.blankProgress').textContent"),/Blank 1 of/);
      assert.equal(await evaluate("document.querySelectorAll('.jumpArrow').length"),await evaluate("document.querySelectorAll('.puzzleBoard .tile').length-1"));
    }
    await send('Emulation.setDeviceMetricsOverride',{width:320,height:568,mobile:true,deviceScaleFactor:1});
    assert(await evaluate(`(() => {
      const hint=document.querySelector('.hintBox'),slot=hint.parentElement;
      return slot.scrollHeight<=slot.clientHeight+1 && hint.getBoundingClientRect().bottom<=document.querySelector('.boardTools').getBoundingClientRect().top;
    })()`),title+' hint clipping');
    await click('home');
  }
  await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  const tap=await evaluate("(()=>{const r=document.querySelector('nav [data-act=achievements]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()");
  await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[tap]});
  await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await until("document.querySelector('h1').textContent==='Progress'");
  const tree=await send('Accessibility.getFullAXTree');
  assert(tree.nodes.some(n=>n.role.value==='progressbar' && n.name.value==='First Step progress'));
  assert.match(await evaluate('document.querySelector("main").innerText'),/Earned/);
  await click('settings');
  await until("document.querySelectorAll('.setRow').length===8");
  await click('setSub:preferences');
  await until("document.querySelectorAll('[data-act^=\"appearance:\"]').length===3");
  await click('appearance:dark');
  await until("document.body.classList.contains('theme-midnight')");
  await click('appearance:light');
  await until("!document.body.classList.contains('theme-midnight')");
  await click('settingsBack');
  await click('setSub:help');
  await click('support:bug');
  await until("document.querySelector('#fbDiag')!==null");
  assert.equal(await evaluate("document.querySelector('#fbDiag').checked"),false);
  await click('resume');
  await click('settingsBack');
  await click('setSub:notifications');
  await until("document.querySelector('[data-setting=\"notifWorkout\"]')!==null");
  assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'));
  await evaluate("(()=>{const el=document.querySelector('[data-setting=\"notifDaily\"]');el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}));})()");
  await until("document.querySelectorAll('.notifPreviewRow').length>=1");
  await evaluate("(()=>{const el=document.querySelector('[data-setting=\"quietEnabled\"]');el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}));})()");
  await until("document.querySelector('[data-setting=\"quietStart\"]')!==null");
  await click('notifTest');
  await until("document.querySelector('#toast')?.textContent.includes('Test reminder:')");
  await click('settingsBack');
  await click('setSub:privacy');
  await evaluate("(()=>{const el=document.querySelector('[data-act-toggle=\"toggleAnalyticsDebug\"]');el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}));})()");
  await until("document.querySelector('[data-act=\"openAnalyticsInspector\"]')!==null");
  await click('openAnalyticsInspector');
  await until("document.querySelector('dialog[open]')!==null");
  await click('resume');
  await click('learn');
  await until("document.querySelectorAll('.learnModeSeg [role=\"tab\"]').length===4");
  assert.equal(await evaluate("document.querySelector('.learnModeSeg [aria-selected=\"true\"]').dataset.act"),'learnTab:chapters');
  await click('learnTab:review');
  assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'));
  await click('learnTab:saved');
  assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'));
  await click('learnTab:chapters');
  await click('startMixedQuiz');
  await until("document.querySelector('h1.drillQ')!==null");
  assert.equal(await evaluate("document.querySelectorAll('h1').length"),1);
  await click('bookmarkCurQ');
  assert.equal(await evaluate("document.querySelector('[data-act=\"bookmarkCurQ\"]').getAttribute('aria-pressed')"),'true');
  await click('home');
  await send('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
  await send('Page.reload');await until("document.querySelector('[data-act=continue]')?.textContent.includes('Continue playing')");
  await click('continue');await until("document.querySelector('.topTitle')?.textContent.includes('Level 2')");
  assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'));
  // Finish a school review at the pass boundary and verify its profile after reload.
  await click('learn');
  const revision='class-8-revision';
  await click('chapter:'+revision);
  assert(await evaluate("!document.querySelector('.chapterPage a[href], .chapterStatusMeta .focusBadge')"));
  const reviewQuestions=await evaluate("import('./aptitude.js').then(m=>m.buildLevelDrill('class-8-revision',1,0))");
  await click('startDrill:'+revision+':1');
  for(const [i,q] of reviewQuestions.entries()){
    assert.equal(await evaluate("document.querySelector('.drillQ').textContent"),q.q);
    await click('drillAns:'+(i<3?q.ans:(q.ans+1)%4));
    await click('drillNext');
  }
  await click('chapter:'+revision);
  assert.equal(await evaluate("document.querySelector('.chapterStatusMeta .focusBadge').textContent"),'Completed');
  await send('Page.reload');await until("document.querySelector('.homeFeature')!==null");
  await click('learn');
  assert.deepEqual(await evaluate("[...document.querySelectorAll('.syllabusMain')].filter(b=>b.innerText.includes('Completed')).map(b=>b.dataset.act)"),['chapter:'+revision]);
  // Check the adult campaign through the same onboarding flow as a new installation.
  await send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
  await evaluate("localStorage.clear()");
  await send('Page.reload');await until("document.querySelector('#onboardWizard')!==null");
  await input('playerName','Exam learner');await input('learnerAge','23');
  await evaluate("document.querySelector('input[name=prepGoal][value=placement]').click()");
  await evaluate("document.querySelector('input[name=prepTrack][value=campus]').click()");
  await click('onbNext');await click('onbNext');await click('onbFinish');await click('onbEnterHub');
  await click('home');await click('tourFinish');await click('settings');await click('setSub:profile');
  await evaluate("document.querySelector('input[name=prepGoal][value=competitive]').click()");
  assert.equal(await evaluate("document.querySelector('#prepTrack').value"),'');
  await input('learnerAge','50');
  assert.equal(await evaluate("document.querySelector('input[name=prepGoal][value=placement]')"),null,'Age 50 must not see Placement preparation');
  await evaluate("document.querySelector('input[name=prepGoal][value=general]').click()");
  await evaluate("document.querySelector('input[name=prepTrack][value=\"daily-logic\"]').click()");
  await input('learnerAge','23');
  await evaluate("document.querySelector('input[name=prepGoal][value=competitive]').click()");
  await input('prepTrack','bank');await click('settingsBack');
  assert.match(await evaluate("document.querySelector('[data-act=\"setSub:profile\"]').textContent"),/Banking/);
  await click('learn');
  assert.match(await evaluate("document.querySelector('.learnTop').textContent"),/Banking/);
  assert(await evaluate("!!document.querySelector('[data-act=\"chapter:prep-accounts\"]')"));
  const lessonId='prep-accounts';
  await click('chapter:'+lessonId);
  for(const [attempt,score] of [2,3].entries()){
    const questions=await evaluate("import('./aptitude.js').then(m=>m.buildLevelDrill('prep-accounts',1,"+attempt+"))");
    await click('startDrill:'+lessonId+':1');
    for(const [i,q] of questions.entries()){
      assert.equal(await evaluate("document.querySelector('.drillQ').textContent"),q.q);
      await click('drillAns:'+(i<score?q.ans:(q.ans+1)%q.choices.length));
      await click('drillNext');
    }
    await click('chapter:'+lessonId);
    assert.equal(await evaluate("!!document.querySelector('.chapterStatusMeta .focusBadge')"),score===3);
  }
  await send('Page.reload');await until("document.querySelector('.homeFeature')!==null");
  await click('learn');
  assert.deepEqual(await evaluate("[...document.querySelectorAll('.syllabusMain')].filter(b=>b.innerText.includes('Completed')).map(b=>b.dataset.act)"),['chapter:'+lessonId]);
  await click('chapter:'+lessonId);
  assert.equal(await evaluate("document.querySelector('.chapterStatusMeta .focusBadge').textContent"),'Completed');
  await click('worlds');
  assert.equal(await evaluate("document.querySelector('.mapSummary h1').textContent"),'Arithmetic and problem solving');
  await click('browseSections');
  assert.equal(await evaluate("new Set([...document.querySelectorAll('.sectionEntry strong')].map(el=>el.textContent)).size"),12);
  await click('world:11');
  assert.equal(await evaluate("document.querySelector('.mapSummary h1').textContent"),'Vocabulary and spoken English');
  await click('browseSections');await click('closeSections');
  await evaluate("document.querySelector('.mapPlay').click()");await until("document.querySelector('.examOptions')!==null");
  if(await evaluate('document.querySelector("dialog").open'))await click('resume');
  const question=await evaluate("import('./prep-curriculum.js').then(m=>m.examWorldQuestion(0,0))");
  assert(await evaluate("!document.querySelector('.questionSourceBadge, .examGame a[href]')"));
  for(const width of [320,375,430,640,1280]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:width===640?400:800,mobile:false,deviceScaleFactor:1});
    assert.deepEqual(await evaluate("Array.from(document.querySelectorAll('.examOption'),b=>b.lastElementChild.textContent)"),question.choices);
    assert(await evaluate("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('.examOption')].every(b=>b.clientHeight>=44 && b.scrollWidth<=b.clientWidth)"));
  }
  await click('choice:'+((question.ans+1)%question.choices.length));
  assert.match(await evaluate("document.querySelector('.hintBox').textContent"),/Try another answer/);
  await click('choice:'+question.ans);await until("document.querySelector('dialog[open]')?.textContent.includes('Level 1 complete')");
  await evaluate("document.querySelector('.conceptNote summary').click()");
  assert(await evaluate("document.querySelectorAll('.methodSteps li').length >= 3"));
  assert.equal(await evaluate("document.querySelector('.methodSteps').textContent"),question.explain);
  for(const width of [320,375,430,1280]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:800,mobile:false,deviceScaleFactor:1});
    assert(await evaluate("Array.from(document.querySelectorAll('dialog[open],.conceptNote,.methodSteps li')).every(el=>el.scrollWidth<=el.clientWidth)"));
  }
  console.log('Adult campaign subject, full answer controls, retry feedback and scoring passed.');
  assert.deepEqual(errors,[]);console.log('Chrome passed onboarding, rules, hint, scoring, mobile-width layout and offline reload into level 2.');
} finally {
  clearTimeout(timeout);
  try {
    if (sendRef && socket?.readyState === WebSocket.OPEN) {
      await Promise.race([sendRef('Browser.close'), new Promise(r => setTimeout(r, 1500))]);
    }
  } catch {}
  try { socket?.close(); } catch {}
  try {
    if (chrome.exitCode === null) {
      await Promise.race([once(chrome, 'exit'), new Promise(r => setTimeout(r, 1000))]);
      if (chrome.exitCode === null) chrome.kill();
    }
  } catch {}
  try { localServer?.kill(); } catch {}
  await rm(profile, {recursive: true, force: true}).catch(() => {});
}







