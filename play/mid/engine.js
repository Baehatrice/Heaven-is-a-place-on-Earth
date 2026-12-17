var process={env:{}},__dirname='',Buffer={byteLength:s=>new TextEncoder().encode(s).length};
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // shim:http
  var require_http = __commonJS({
    "shim:http"(exports) {
      exports.createServer = (f) => f;
    }
  });

  // shim:fs
  var require_fs = __commonJS({
    "shim:fs"(exports) {
      var f = /* @__PURE__ */ new Map();
      exports.mkdirSync = exports.appendFileSync = () => {
      };
      exports.existsSync = (k) => f.has(k);
      exports.readFileSync = (k) => k.endsWith("mail-game.js") ? `/* Local simulation only: no email is transmitted. Skill graph is data-driven. */\r
(() => {\r
 'use strict';\r
 const SKILLS = [\r
  {id:'addresscopy',name:'\uC774\uBA54\uC77C \uC8FC\uC18C \uBCF5\uC0AC',icon:'\u25A3',branch:0,cost:10,prices:[10],time:0,max:1,desc:'\uBA85\uB2E8\uC5D0 \uC774\uBA54\uC77C \uC8FC\uC18C \uBCF5\uC0AC \uBC84\uD2BC\uC744 \uCD94\uAC00\uD569\uB2C8\uB2E4. \uBA85\uB2E8\uC5D0 \uD45C\uC2DC\uB41C \uC8FC\uC18C\uB97C \uBCF5\uC0AC\uD569\uB2C8\uB2E4.',req:['split']},\r
  {id:'ledger',name:'\uC0DD\uBA85\uCC45 \uC99D\uBCF4',icon:'\u25A4',branch:1,row:4,cost:18,prices:[18, 30, 50],time:0,max:3,desc:'\uC8FC\uC18C\uB85D \uC800\uC7A5 \uD55C\uB3C4 10 \u2192 20 / 40 / 80\uBA85. \uB298\uC5B4\uB09C \uBE48\uC790\uB9AC\uB294 \uC783\uC740 \uC591 \uCC3E\uAE30\uB85C \uCC44\uC6C1\uB2C8\uB2E4.',req:[],anyReq:['transfer','batch']},\r
  {id:'seek',name:'\uBAA9\uC790\uC758 \uBC1C\uAC78\uC74C',icon:'\u2315',branch:2,row:4,cost:15,prices:[15, 25, 45],time:0,max:3,desc:'\uD0D0\uC0C9 \uC18D\uB3C4 \uD5A5\uC0C1: \uAE30\uBCF8 \uB300\uBE44 1.67 / 3.33 / 10\uBC30. \uC678\uADFC \uC900\uBE44\uB3C4 2 \u2192 1.8 / 1.5 / 1.2\uCD08\uB85C \uB2E8\uCD95. \uC794\uC5EC 20% / 10% / 0\uBA85\uC77C \uB54C \uAE34\uAE09 \uC7AC\uBAA8\uC9D1 1 / 2 / 4\uCD08\uB294 \uC720\uC9C0\uB429\uB2C8\uB2E4.',req:['expand']},\r
  {id:'autoseek',name:'\uC21C\uD68C \uC804\uB3C4\uB2E8',icon:'\u2667',branch:3,row:4,cost:110,prices:[110],time:4,max:1,desc:'\uBE48\uC790\uB9AC\uB97C \uD55C \uBA85\uC529 \uC790\uB3D9 \uBCF4\uCDA9\uD569\uB2C8\uB2E4. \uC790\uB3D9 \uD0D0\uC0C9 \uC911\uC5D0\uB294 \uBA54\uC77C \uC5C5\uBB34\uB97C \uACC4\uC18D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.',req:['seek']},\r
  {id:'transfer',name:'\uC120\uD0DD \uC8FC\uC18C \uC5F0\uB3D9',icon:'\u2197',branch:0,row:2,side:1,cost:35,prices:[35],time:0,max:1,desc:'\uBA85\uB2E8\uC5D0\uC11C \uC120\uD0DD\uD55C \uC8FC\uC18C\uB97C \uBA54\uC77C\uD568\uC5D0 \uBC14\uB85C \uC785\uB825\uD569\uB2C8\uB2E4. \uD55C \uBA85\uC529 \uC790\uB3D9 \uC785\uB825\uD569\uB2C8\uB2E4. \uB2E4\uC911 \uC804\uB3C4\uC640 \uD568\uAED8 \uBC30\uC6B8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.',req:['addresscopy']},\r
  {id:'expand',name:'\uB113\uC5B4\uC9C4 \uC2DC\uC57C',icon:'\u25A3',branch:0,row:3,cost:12,prices:[12],time:0,max:1,desc:'\uC544\uB798 \uB300\uB9AC \uCC9C\uC0AC \uACF5\uAC04\uC744 \uB0A8\uAE30\uACE0 \uC5C5\uBB34 \uCC3D\uC744 \uB113\uD600 \uBA85\uB2E8\uC744 \uB354 \uB9CE\uC774 \uBD05\uB2C8\uB2E4. \uC800\uC7A5 \uD55C\uB3C4\uB294 \uC0DD\uBA85\uCC45 \uC99D\uBCF4\uB85C \uB298\uB9BD\uB2C8\uB2E4.',req:[]},\r
  {id:'copy', name:'\uBCF5\uC0AC\uC758 \uC740\uCD1D', icon:'\u25A3', branch:0, row:0, cost:8,prices:[8], time:0, max:1, desc:'\uC624\uB298\uC758 \uC804\uB3C4 \uBB38\uAD6C\uC5D0 \uBCF8\uBB38 \uBCF5\uC0AC \uBC84\uD2BC \uC0DD\uC131. \uBD99\uC5EC\uB123\uAE30\uB294 \uC9C1\uC811.', req:[]},\r
  {id:'split', name:'\uB450 \uAC1C\uC758 \uC2DC\uC120', icon:'\u25EB', branch:0, row:1, cost:12,prices:[12], time:1, max:1, desc:'\uBA85\uB2E8\uACFC \uBA54\uC77C\uC744 \uB3D9\uC2DC\uC5D0 \uC5FD\uB2C8\uB2E4.', req:['copy']},\r
  {id:'template', name:'\uB9D0\uC500 \uC790\uB3D9\uC644\uC131', icon:'\xB6', branch:0, row:1, side:1, cost:12,prices:[12], time:1, max:1, desc:'\uBCF8\uBB38 \uC790\uB3D9 \uC791\uC131. \uC8FC\uC18C \uC785\uB825\uB9CC \uB0A8\uC2B5\uB2C8\uB2E4.', req:['copy']},\r
  {id:'next', name:'\uB2E4\uC74C \uC601\uD63C', icon:'\u21AA', branch:0, row:2, cost:100,prices:[100], time:3, max:1, desc:'\uB450 \uACBD\uB85C \uBAA8\uB450 \uD50C\uB808\uC774\uC5B4\uAC00 \uCD5C\uB300 50\uBA85\uC744 \uC9C1\uC811 \uC120\uD0DD\uD558\uBA74 \uC8FC\uC18C\uAC00 \uC790\uB3D9 \uC785\uB825\uB429\uB2C8\uB2E4. \uB9E4 \uBC1C\uC1A1\uB9C8\uB2E4 \uC218\uC2E0\uC778\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD558\uC138\uC694.', req:['ledger']},\r
  {id:'batch', name:'\uB2E4\uC911 \uC804\uB3C4', icon:'\u2709', branch:1, row:0, cost:18,prices:[18, 45, 100, 200], time:0, max:4, desc:'3 / 8 / 20 / 50\uBA85\uC744 \uC120\uD0DD\uD558\uC5EC \uC8FC\uC18C\uB97C \uD55C\uAEBC\uBC88\uC5D0 \uBCF5\uC0AC\uD569\uB2C8\uB2E4. \uC120\uD0DD \uC8FC\uC18C \uC5F0\uB3D9\uACFC \uD568\uAED8 \uBC30\uC6B8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.', req:['addresscopy']},\r
  {id:'echo', name:'\uBCF5\uC74C\uC758 \uBA54\uC544\uB9AC', icon:'\xBB', branch:1, row:2, cost:300,prices:[300, 1000, 3500], time:4, max:3, desc:'\uC804\uC1A1 1\uAC74\uC774 2 / 4 / 8\uAC74\uC73C\uB85C \uC99D\uD3ED. \uC2E4\uC801\xB7\uBCF4\uC0C1 \uBAA8\uB450 \uC801\uC6A9.', req:['safe','retry']},\r
  {id:'speed', name:'\uAD11\uC18D \uD68C\uC120', icon:'\u03DF', branch:2, row:0, cost:10,prices:[10, 18, 24, 36], time:0, max:4, desc:'\uC804\uC1A1 \uB300\uAE30 3.2\uCD08 \u2192 1.9 / 0.9 / 0.35 / 0.1\uCD08.', req:[]},\r
  {id:'safe', name:'\uCC9C\uC0AC\uC758 \uBC29\uD654\uBCBD', icon:'\u265C', branch:2, row:1, cost:18,prices:[18, 32, 60], time:0, max:3, desc:'\uC131\uACF5\uB960 78% \u2192 88 / 96 / 100%. \uCCAB 3\uD68C\uB294 \uAE30\uBCF8 \uC131\uACF5.', req:['speed']},\r
  {id:'retry', name:'\uB05D\uAE4C\uC9C0 \uAD6C\uC6D0', icon:'\u27F3', branch:2, row:1, side:1, cost:40,prices:[40], time:2, max:1, desc:'\uC2E4\uD328 \uAC74 \uC790\uB3D9 \uC7AC\uC2DC\uB3C4. \uCD94\uAC00 \uB300\uAE30 0.8\uCD08 \uD6C4 \uBAA8\uB450 \uC131\uACF5.', req:['speed']},\r
  {id:'combo', name:'\uC131\uC2E4\uC758 \uBC30\uB2F9', icon:'\u2605', branch:2, row:2, cost:700,prices:[700, 2200, 6500], time:4, max:3, desc:'\uC5F0\uC18D \uC131\uACF5 5\uD68C\uB9C8\uB2E4 \uBCF4\uC0C1 \uBC30\uC728 \uC99D\uAC00. \uCD5C\uB300 \xD72 / \xD73 / \xD74.', req:['echo']},\r
  {id:'auto', name:'\uB300\uB9AC \uCC9C\uC0AC', icon:'\u2667', branch:3, row:1, cost:35,prices:[35, 100, 260], time:3, max:3, desc:'\uC804\uC6A9 \uBA85\uB2E8\uC5D0\uC11C 5 / 2.5 / 1\uCD08\uB9C8\uB2E4 \uC790\uB3D9 \uBC1C\uC1A1. \uB0B4 \uC8FC\uC18C\uB85D\uC744 \uC18C\uBAA8\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.', req:[]},\r
  {id:'rapture', name:'\uC804\uB3C4 \uB300\uAC01\uC131', icon:'\u2726', branch:3, row:2, cost:2200,prices:[2200], time:8, max:1, desc:'\uC790\uB3D9 \uBC1C\uC1A1\uC5D0\uB3C4 \uB2E4\uC911 \uC804\uB3C4\xB7\uBA54\uC544\uB9AC \uC801\uC6A9. \uAE34 \uC218\uB828 \uB3D9\uC548 \uBAA8\uB4E0 \uC5C5\uBB34 \uC815\uC9C0.', req:['auto']}\r
 ];\r
 const BRANCHES=['\uC785\uB825','\uC804\uC1A1','\uC8FC\uC18C\uB85D \xB7 \uD0D0\uC0C9','\uC790\uB3D9\uD654'];\r
 const SKILL_GROUPS=[['copy','split','template','addresscopy','transfer','batch','ledger','next'],['speed','safe','retry','echo','combo'],['expand','seek','autoseek'],['auto','rapture']];\r
 SKILL_GROUPS.forEach((ids,branch)=>ids.forEach(id=>{SKILLS.find(k=>k.id===id).branch=branch;}));\r
 const $ = id => document.getElementById(id);\r
 let fxQueue=[], payout=null, lastFX=0;\r
 let s, timer, last, root, sound=false, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, audio, particles=[], frame=0;\r
 const fmt=n=>Math.floor(n).toLocaleString('ko-KR');\r
 function gameRandom(){s.rngState=(Math.imul(s.rngState,1664525)+1013904223)>>>0;return s.rngState/4294967296;}\r
 const level=id=>s.skills[id]||0;\r
 const mastered=id=>level(id)>=SKILLS.find(k=>k.id===id).max;\r
 const excluded=k=>(k.id==='batch'&&level('transfer'))||(k.id==='transfer'&&level('batch'));\r
 const eligible=k=>!excluded(k)&&k.req.every(mastered)&&(!k.anyReq||k.anyReq.some(mastered));\r
 const cost=k=>k.prices[level(k.id)];\r
 const capacity=()=>level('next')?50:[1,3,8,20,50][level('batch')];\r
 const delay=()=>[3.2,1.9,.9,.35,.1][level('speed')];\r
 const success=()=>[.78,.88,.96,1][level('safe')];\r
 const echo=()=>2**level('echo');\r
 const RECIPIENTS = [['\uB2E8\uAD70', 'dangun'], ['\uC774\uC21C\uC2E0', 'sunshin.lee'], ['\uC138\uC885\uB300\uC655', 'sejong'], ['\uD5C8\uB09C\uC124\uD5CC', 'nanseolheon'], ['\uC7A5\uC601\uC2E4', 'yeongsil.jang'], ['\uC2E0\uC0AC\uC784\uB2F9', 'saimdang'], ['\uC815\uC57D\uC6A9', 'yakyong.jeong'], ['\uAE40\uD64D\uB3C4', 'hongdo.kim'], ['\uACF5\uC790', 'kongzi'], ['\uB178\uC790', 'laozi'], ['\uC7A5\uC790', 'zhuangzi'], ['\uC774\uBC31', 'li.bai'], ['\uB450\uBCF4', 'du.fu'], ['\uC655\uD76C\uC9C0', 'wang.xizhi'], ['\uC190\uC624\uACF5', 'sun.wukong'], ['\uC800\uD314\uACC4', 'zhu.bajie'], ['\uD64D\uAE38\uB3D9', 'gildong.hong'], ['\uC2EC\uCCAD', 'sim.cheong'], ['\uD765\uBD80', 'heungbu'], ['\uCD98\uD5A5', 'chunhyang'], ['\uAE38\uAC00\uBA54\uC2DC', 'gilgamesh'], ['\uC774\uC2DC\uC2A4', 'isis'], ['\uC544\uB204\uBE44\uC2A4', 'anubis'], ['\uC624\uB514\uC138\uC6B0\uC2A4', 'odysseus'], ['\uD398\uB12C\uB85C\uD398', 'penelope'], ['\uC544\uD14C\uB098', 'athena'], ['\uC544\uD0AC\uB808\uC6B0\uC2A4', 'achilles'], ['\uC170\uC5D0\uB77C\uC790\uB4DC', 'scheherazade'], ['\uC54C\uB77C\uB518', 'aladdin'], ['\uC2E0\uB4DC\uBC14\uB4DC', 'sinbad'], ['\uC544\uC11C\uC655', 'king.arthur'], ['\uBA40\uB9B0', 'merlin'], ['\uB85C\uBE48 \uD6C4\uB4DC', 'robin.hood'], ['\uBB34\uB77C\uC0AC\uD0A4 \uC2DC\uD0A4\uBD80', 'murasaki'], ['\uC624\uB178\uB178 \uACE0\uB9C8\uCE58', 'komachi'], ['\uAC00\uAD6C\uC57C \uACF5\uC8FC', 'kaguya'], ['\uBAA8\uBAA8\uD0C0\uB85C', 'momotaro'], ['\uB77C\uB9C8', 'rama'], ['\uC2DC\uD0C0', 'sita'], ['\uD558\uB204\uB9CC', 'hanuman'], ['\uC544\uB09C\uC2DC', 'anansi'], ['\uC21C\uB514\uC544\uD0C0', 'sundiata'], ['\uB9CC\uC0AC \uBB34\uC0AC', 'mansa.musa'], ['\uD074\uB808\uC624\uD30C\uD2B8\uB77C', 'cleopatra'], ['\uC18C\uD06C\uB77C\uD14C\uC2A4', 'socrates'], ['\uD788\uD30C\uD2F0\uC544', 'hypatia'], ['\uC774\uBE10 \uBC14\uD22C\uD0C0', 'ibn.battuta'], ['\uB8E8\uBBF8', 'rumi'], ['\uC18C\uB974 \uD6C4\uC544\uB098', 'sor.juana'], ['\uD30C\uCC28\uCFE0\uD2F0', 'pachacuti']];\r
 const recipient=i=>RECIPIENTS[(i-1)%RECIPIENTS.length];\r
 const longAddress=i=>\`\${recipient(i)[1]}\${i>RECIPIENTS.length?'.'+Math.ceil(i/RECIPIENTS.length):''}@\${i%7===0?'glory-post.example':i%5===0?'mail.glory.example':'glory.example'}\`;\r
 const address=i=>longAddress(i);\r
 const storageLimit=()=>[10,20,40,80][level('ledger')];\r
 const seekTime=()=>[1,.6,.3,.1][level('seek')];\r
 const searchPlan=()=>{\r
  const count=storageLimit()-s.book.length;\r
  const setup=[2,1.8,1.5,1.2][level('seek')],urgent=s.book.length===0?4:s.book.length/storageLimit()<=.1?2:s.book.length/storageLimit()<=.2?1:0;\r
  return {count,setup,urgent,total:count?setup+urgent+count*.5*seekTime():0};\r
 };\r
 const editSessions=new Map();\r
 function flushEdit(id){const entry=editSessions.get(id);if(entry){qa('field_edit',{field:id,seconds:+(s.elapsed-entry.start).toFixed(3),inputs:entry.inputs,pastes:entry.pastes});editSessions.delete(id);}}\r
 const BODY='\uAD50\uC8FC\uB2D8\uC758 \uC601\uAD11\uD68C\uB85C \uC624\uC138\uC694.';\r
 function qa(type,data={}){window.HeavenQA?.event(type,data);}\r
 function qaState(){return {elapsed:Number(s.elapsed.toFixed(3)),points:s.points,earned:s.earned,total:s.total,skills:{...s.skills},roster:s.book.length,capacity:capacity(),storage:storageLimit(),selected:s.selected.length,jobs:s.jobs.length,training:s.training?.id||null,searching:!!s.searching,feverLeft:s.feverLeft,combo:s.combo,started:s.started,finished:s.finished,paused:s.tutorialPaused||!!window.HeavenQA?.paused,bonusLeft:s.bonusLeft,bonusMultiplier:s.bonusLeft?s.bonusMult:1,view:s.tab,affordable:SKILLS.filter(k=>level(k.id)<k.max&&eligible(k)&&s.points>=cost(k)).map(k=>k.id)};}\r
 function start(name,options={}){\r
  if(window.HeavenNet?.active&&!options.remote){window.HeavenNet.join(name);return;}\r
  if(root) return;\r
  sound=true;\r
  s={name,rngSeed:options.seed??crypto.getRandomValues(new Uint32Array(1))[0],rngState:0,deliveries:0,angelCursor:-1,angelResults:{},bonusClock:0,bonusOffer:0,bonusLeft:0,bonusMult:1,bonusRound:0,bonusMotion:null,rushBeat:-1,jobSerial:0,settledJobs:new Set(),points:0,total:0,earned:0,elapsed:0,duration:300,skills:{},selected:[],cursor:11,book:Array.from({length:10},(_,i)=>i+1),searching:null,seekClock:0,tab:null,windows:{list:false,mail:false},jobs:[],training:null,autoClock:0,combo:0,fever:0,feverLeft:0,attempts:0,finished:false,started:false,active:true,tutorialSeen:false,tutorialPaused:false};\r
  s.rngState=s.rngSeed;\r
  window.HeavenQA?.start(qaState,{version:'selection-dvd-qa-10',skills:SKILLS,requireMaxPrerequisites:true,exclusivePairs:[['transfer','batch']],costGrowth:null,priceMode:'per-rank',seed:s.rngSeed,bonusEvery:12,bonusMultiplier:2,baseReward:10,searchSetup:[2,1.8,1.5,1.2],searchPerPerson:.5,independentAngels:true,bonusInterval:35,bonusOfferSeconds:6,bonusDuration:8,bonusMultipliers:[2,2,3],emergencyByRemainingRatio:{empty:4,tenPercent:2,twentyPercent:1}});\r
  document.body.classList.add('mail-mode');\r
  root=document.createElement('main');root.id='mail-game';\r
  root.innerHTML=\`<div id="mg-deliveries" aria-hidden="true"></div><canvas id="mail-fx" popover="manual" aria-hidden="true"></canvas>\r
   <aside class="mg-profile"><div class="profile-heading">GLORY MEMBERS CLUB</div><div class="profile-photo"><img src="Resources/HeavenComponents/icons/dove.png" alt="\uBE44\uB458\uAE30 \uC0AC\uC6D0 \uD504\uB85C\uD544"><span>AUTHORIZED SOUL</span></div><h2 id="mg-worker"></h2><div class="profile-rank">BASIC \uD68C\uC6D0 <small>\uC0AC\uC6D0\uBC88\uD638 0001</small></div><p class="profile-motto">\uC624\uB298\uB3C4 \uC131\uC2E4\uD558\uAC8C,<br>\uC740\uCD1D\uC740 \uCC28\uACE1\uCC28\uACE1.</p><section class="profile-meters" aria-label="\uC0AC\uC6D0 \uB2A5\uB825\uCE58">\r
<div class="profile-meter" id="mg-wallet"><img src="Resources/HeavenComponents/icons/coins.png" alt=""><span><small>\uC0AC\uC6A9 \uAC00\uB2A5\uD55C \uC740\uCD1D</small><strong id="mg-points">0</strong><em id="mg-income"></em></span></div><div class="profile-meter" id="mg-record"><img src="Resources/HeavenComponents/icons/trophy.png" alt=""><span><small>\uB204\uC801 \uC804\uB3C4 \uC2E4\uC801</small><strong id="mg-total">0</strong><em id="mg-earned"></em></span></div><div class="profile-meter" id="mg-strength"><img src="Resources/HeavenComponents/icons/winged-mail.png" alt=""><span><small>\uC804\uB3C4\uB825</small><strong id="mg-power">0</strong><em id="mg-capacity-note"></em></span></div><div class="profile-meter" id="mg-speed-card"><img src="Resources/HeavenComponents/icons/lightning.png" alt=""><span><small>\uC804\uC1A1 \uC18D\uB3C4</small><strong id="mg-speed">0</strong><em id="mg-speed-note"></em></span></div><div class="profile-meter" id="mg-safe-card"><img src="Resources/HeavenComponents/icons/shield.png" alt=""><span><small>\uC131\uACF5\uB960</small><strong id="mg-safety">0</strong><em id="mg-auto-note"></em></span></div><div class="profile-meter" id="mg-clock"><img src="Resources/HeavenComponents/icons/hourglass.png" alt=""><span><small>\uC911\uAC04 \uD3C9\uAC00\uAE4C\uC9C0</small><strong id="mg-time">0</strong><em id="mg-clock-note"></em></span></div>\r
   </section><div class="profile-stamp">WORK / PRAY / REPEAT</div></aside>\r
   <section class="mg-fever" aria-label="\uC740\uCD1D 3\uBC30 \uBCF4\uB108\uC2A4 \uCDA9\uC804"><img class="fever-emblem" src="Resources/HeavenComponents/icons/globe-cross.png" alt=""><span class="fever-slogan"><small>YOUR WORK WILL BE REWARDED!</small><b>\uC740\uCD1D <em>\xD73</em> \uCDA9\uC804\uC18C</b></span><span class="fever-info"><strong id="mg-fever-label"></strong><small>\uC804\uC1A1 \uC131\uACF5\uC73C\uB85C \uCDA9\uC804 \xB7 100% \u2192 12\uCD08\uAC04 \uD68D\uB4DD \uC740\uCD1D 3\uBC30</small></span><div class="fever-meter" role="progressbar" aria-label="\uC740\uCD1D \uBCF4\uB108\uC2A4 \uCDA9\uC804" aria-valuemin="0" aria-valuemax="100"><i id="mg-fever-fill"></i></div><span class="fever-seal">GRACE<br><b>BOOST!</b></span></section>\r
   <div class="mg-layout"><section class="mg-work"><div class="mg-window-title">\u2709 GLORY MAIL 98 </div>\r
    <nav class="mg-tabs mg-desktop-icons" aria-label="\uD589\uC815\uC2E4 \uD504\uB85C\uADF8\uB7A8"><button id="mg-list-tab"><img src="Resources/HeavenComponents/office-icons/address-book.png" alt=""><span>\uC774\uBA54\uC77C \uBAA9\uB85D</span><small>ADDRESS BOOK</small></button><button id="mg-mail-tab"><img src="Resources/HeavenComponents/icons/mailbox.png" alt=""><span>\uBA54\uC77C\uD568</span><small>GLORY MAIL</small></button></nav>\r
    <div id="mg-panes"><div id="mg-desktop-empty"><div class="office-start-arrow" aria-hidden="true"><svg viewBox="0 0 240 180"><path d="M 222 148 L 76 40 L 125 19 L 12 8 L 24 119 L 57 68 L 200 175 Z"/></svg><span>\uC5EC\uAE30\uBD80\uD130!<br>\uC774\uBA54\uC77C \uBAA9\uB85D</span></div><div class="office-ad"><span class="office-ad-new">\uC804\uB3C4<br>\uAE09\uAD6C!</span><img src="Resources/HeavenComponents/icons/computer.png" alt=""><strong>GLORY<span>MAIL.net</span></strong><em>\uD55C \uD1B5 \uB354! \uD55C \uC601\uD63C \uB354!</em><small>\uCC9C\uAD6D \uC9C1\uC601 \xB7 \uC601\uD63C \uBAA8\uC9D1 \xB7 \uC5F0\uC911\uBB34\uD734</small><b>\u2460 \uC774\uBA54\uC77C \uBAA9\uB85D\uBD80\uD130 \uC5F4\uC5B4\uBCF4\uC138\uC694 \u2196</b><i>\uC131\uC2E4\uD55C \uB2F9\uC2E0\uC5D0\uAC8C \uB354 \uB9CE\uC740 \uC5C5\uBB34\uB97C \uB4DC\uB9BD\uB2C8\uB2E4.</i></div></div>\r
     <section id="mg-list-pane" aria-label="\uC774\uBA54\uC77C \uBAA9\uB85D \uCC3D"><div class="mg-app-title"><b>\uBBF8\uC804\uB3C4 \uC601\uD63C \uBA85\uB2E8</b><button data-close="list" aria-label="\uC774\uBA54\uC77C \uBAA9\uB85D \uCC3D \uB2EB\uAE30">\xD7</button></div><div class="mg-roster-toolbar"><strong id="mg-roster-count"></strong><button id="mg-seek">\u2315 \uC783\uC740 \uC591 \uCC3E\uAE30</button><small id="mg-roster-hint"></small></div><div class="mg-pane-head"></div><p id="mg-address-guide" class="mg-muted">\uC8FC\uC18C\uB97C \uC9C1\uC811 \uC785\uB825\uD558\uAC70\uB098 Ctrl+C\uB85C \uBCF5\uC0AC\uD55C \uB4A4 \uBA54\uC77C\uD568\uC5D0\uC11C Ctrl+V\uB85C \uBD99\uC5EC\uB123\uC73C\uC138\uC694.</p><div id="mg-list"></div><div class="mg-script"><small>\uBA54\uC77C \uBCF8\uBB38\uC5D0 \uC544\uB798 \uBB38\uAD6C\uB97C \uADF8\uB300\uB85C \uC785\uB825\uD558\uC138\uC694 \xB7 Ctrl+C\uB85C \uBCF5\uC0AC \uAC00\uB2A5</small><div class="mg-script-line"><p>\${BODY}</p><button id="mg-copy-body" hidden>\uBCF8\uBB38 \uBCF5\uC0AC</button></div></div><button id="mg-to-compose" class="mg-primary" hidden>\uBA54\uC77C\uD568\uC73C\uB85C \u2192</button></section>\r
     <section id="mg-mail-pane" aria-label="\uBA54\uC77C\uD568 \uCC3D" hidden><div class="mg-app-title"><b>\uC0C8\uB85C\uC6B4 \uAD6C\uC6D0\uC758 \uBA54\uC2DC\uC9C0</b><button data-close="mail" aria-label="\uBA54\uC77C\uD568 \uCC3D \uB2EB\uAE30">\xD7</button></div><label for="mg-address">\uBC1B\uB294 \uC0AC\uB78C </label><textarea id="mg-address" rows="2" spellcheck="false" placeholder="\uBA85\uB2E8\uC758 \uC774\uBA54\uC77C \uC8FC\uC18C\uB97C \uC785\uB825\uD558\uC138\uC694"></textarea><label for="mg-body">\uB9D0\uC500</label><textarea id="mg-body" rows="4" placeholder="\uBA85\uB2E8\uC5D0 \uC801\uD78C \uC804\uB3C4 \uBB38\uAD6C\uB97C \uC785\uB825\uD558\uC138\uC694"></textarea><div class="mg-send-meta"><span id="mg-send-info"></span><span id="mg-queue-info"></span></div><div id="mg-delivery-summary" role="status" aria-live="polite" hidden></div><button id="mg-send" class="mg-send">\u2709 \uAD6C\uC6D0\uC758 \uBA54\uC77C \uC804\uC1A1</button><div class="mg-progress"><i id="mg-send-progress"></i></div></section>\r
    </div><div id="mg-bonus-clock" hidden></div><div id="mg-angel-dock" aria-label="\uB300\uB9AC \uCC9C\uC0AC \uC804\uC6A9 \uBC1C\uC1A1\uC2E4"></div><p id="mg-message" role="status"></p></section>\r
    <aside class="mg-side"><div class="mg-window-title">\u2726 \uB2F9\uC2E0\uC758 \uC131\uC7A5 \uACBD\uB85C</div><div class="grace-ad"><div class="grace-ad-top">\uCC9C\uAD6D \uACF5\uC778 <b>NEW!!</b></div><div class="grace-orbit"><img src="Resources/HeavenComponents/icons/angel-wings.png" alt=""><span>LABOR<br>FREE?</span></div><h2>\uC77C\uC740 \uB204\uAC00 \uD558\uACE0<br><em>\uC740\uCD1D\uC740 \uB204\uAC00 \uBC1B\uB098!</em></h2><div class="grace-sticker">\uB2F9\uC2E0\uC758 \uB178\uB3D9\uC744<br><strong>UPGRADE</strong></div><p>\uD3B8\uC758 / \uBB3C\uB7C9 / \uC2E0\uB8B0 / \uC790\uB3D9\uD654<br>\uCD95\uBCF5\uC744 \uACE8\uB77C \uC5C5\uBB34\uC758 \uC6B4\uBA85\uC744 \uBC14\uAFB8\uC138\uC694.</p><button id="mg-tree-open2" class="mg-primary"><div class="skill-callout"><b>\uC740\uCD1D\uC758 \uC2A4\uD0AC \uD2B8\uB9AC</b><span>CLICK HERE! \u2197</span></div></button><small class="grace-fine">\u203B \uAE30\uC801\uC5D0\uB3C4 \uC120\uD589 \uC870\uAC74\uC774 \uC788\uC2B5\uB2C8\uB2E4.</small></div><div id="mg-build"></div><div class="mg-live"><small>\uCC9C\uAD6D \uC6B0\uD3B8\uAD6D \xB7 \uC2E4\uC2DC\uAC04 \uCC98\uB9AC</small><div id="mg-log">\uC544\uC9C1 \uBC1C\uC1A1\uB41C \uBA54\uC77C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.</div></div></aside></div>\r
   <footer class="mg-footer"><div class="mg-tools"><button id="mg-bgm">\u266B \uBC30\uACBD\uC74C\uC545 \uC7AC\uC0DD</button></div><div><b>\u271F JESUS SAVES</b> <b>MAIL 98</b> <b>BEST VIEWED IN HEAVEN</b> <b>NO REAL EMAIL</b></div><p>\uBBFF\uC74C\uC740 \uB9C8\uC74C\uC18D\uC5D0. \uC2E4\uC801\uC740 \uC22B\uC790\uB85C. / MECHANIC PLAYTEST \xB7 1\uC778 \uD14C\uC2A4\uD2B8</p></footer>\r
   <div id="mg-skill-shade" hidden></div><dialog id="mg-first-skill" aria-labelledby="mg-first-skill-title"><div class="blessing-wire">\u2605 HEAVEN SPECIAL REPORT \u2605 <span>\uC5C5\uBB34 \uC77C\uC2DC \uC815\uC9C0</span></div><div class="blessing-chaos"><span class="blessing-new">\uAE34\uAE09!<br>NEW</span><img class="blessing-wings" src="Resources/HeavenComponents/icons/angel-wings.png" alt=""><small class="blessing-transmission">DIRECT FROM HEAVEN / \uC218\uC2E0 \uC644\uB8CC</small><h2 id="mg-first-skill-title">\uCCAB \uBC88\uC9F8 <em>\uCD95\uBCF5!!</em></h2><div class="blessing-reward"><img src="Resources/HeavenComponents/icons/coins.png" alt=""><span>\uB2F9\uC2E0\uC758 \uC131\uC2E4\uD568\uC774<br><b>\uAD6C\uB9E4\uB825\uC73C\uB85C \uB3CC\uC544\uC654\uB2E4!</b></span></div><div class="blessing-stickers" aria-hidden="true"><b>\uB178\uB3D9\uC740 \uACC4\uC18D\uB41C\uB2E4</b><i>SKILL<br>AVAILABLE</i><strong>\uC740\uCD1D \uC0AC\uC6A9\uCC98<br>\uB4DC\uB514\uC5B4 OPEN!</strong></div><div class="blessing-instruction"><span>01</span><p><b>\uC774 \uC548\uB0B4\uB97C \uB2EB\uC73C\uC138\uC694.</b><br>\uBC1D\uAC8C \uD45C\uC2DC\uB41C \uC624\uB978\uCABD <strong>\u2018\uC740\uCD1D\uC758 \uC2A4\uD0AC \uD2B8\uB9AC\u2019</strong>\uB97C \uB204\uB974\uACE0,<br>\uAD6C\uB9E4 \uAC00\uB2A5\uD55C \uC2A4\uD0AC\uC744 \uACE8\uB77C <strong>\u2018\uC2B5\uB4DD\uD558\uAE30\u2019</strong>\uB97C \uB204\uB974\uC138\uC694.</p></div><p class="blessing-clock">\uC2DC\uAC04\uB3C4 \uBA48\uCDC4\uC2B5\uB2C8\uB2E4. <b>\uCCAB \uC2A4\uD0AC\uC744 \uBC30\uC6B0\uBA74 \uC5C5\uBB34\uAC00 \uC7AC\uAC1C\uB429\uB2C8\uB2E4.</b></p><button id="mg-first-skill-ok">\uCD95\uBCF5 \uBC1B\uC73C\uB7EC \uAC00\uAE30 <em>CLICK!! \u2197</em><small>\uC548\uB0B4 \uB2EB\uAE30</small></button><div class="blessing-fine">\uBCF8 \uCD95\uBCF5\uC740 \uD604\uAE08\uC73C\uB85C \uD658\uAE09\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. / GLORY BENEFITS DEPT.</div></div></dialog>\r
   <dialog id="mg-search" aria-labelledby="mg-search-title"><small>LOST SHEEP SEARCH / \uC678\uADFC \uC911</small><h2 id="mg-search-title">\uC783\uC740 \uC591\uC744 \uCC3E\uACE0 \uC788\uC2B5\uB2C8\uB2E4</h2><img src="Resources/HeavenComponents/icons/globe-cross.png" alt=""><strong id="mg-search-count"></strong><div class="mg-progress"><i id="mg-search-progress"></i></div><p>\uC678\uADFC\uB9C8\uB2E4 \uC900\uBE44 \uC2DC\uAC04\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.<br>\uBA85\uB2E8\uC774 20% / 10% / 0\uBA85 \uB0A8\uC73C\uBA74 \uAE34\uAE09 \uC7AC\uBAA8\uC9D1 1 / 2 / 4\uCD08\uAC00 \uCD94\uAC00\uB429\uB2C8\uB2E4.</p></dialog>\r
   <dialog id="mg-tree"><div class="mg-dialog-head"><div><small>THE BOOK OF BLESSINGS</small><h2>\uC740\uCD1D\uC758 \uC2A4\uD0AC \uD2B8\uB9AC</h2></div><div><b id="mg-tree-points"></b><button id="mg-tree-close">\u2190 \uC804\uC0B0\uC2E4</button></div></div><p class="mg-tree-note">\uAC19\uC740 \uC904\uC740 \uAC19\uC740 \uAE30\uB2A5\uC785\uB2C8\uB2E4. \u2018\uD544\uC694\u2019\uC5D0 \uC801\uD78C \uC2A4\uD0AC\uC744 \uBAA8\uB450 \uBC30\uC6B0\uC138\uC694. \uB178\uB780\uC0C9: \uAD6C\uB9E4 \uAC00\uB2A5 \xB7 \uCD08\uB85D\uC0C9: \uC2B5\uB4DD \xB7 \uB354\uBE14\uD074\uB9AD: \uC2B5\uB4DD / \uC218\uB828</p><div class="mg-tree-scroll"><div id="mg-tree-map"></div></div><section id="mg-skill-detail"></section></dialog>\r
   <dialog id="mg-training"><div class="mg-training-rays"></div><div class="mg-training-orbit" aria-hidden="true">\u2709\u3000\u2726\u3000\u2709\u3000\u2726\u3000\u2709\u3000\u2726</div><p>\u2605 HEAVENLY KNOWLEDGE TRANSFER \u2605</p><div class="mg-training-symbol">\u271F</div><h2 id="mg-training-name"></h2><div class="mg-training-reels" aria-hidden="true"><span>\u271F</span><span>\u2709</span><span>\u2726</span></div><div id="mg-training-phase">\uCC9C\uAD6D \uD68C\uC120 \uC5F0\uACB0 \uC911</div><strong id="mg-training-count"></strong><div class="mg-progress"><i id="mg-training-progress"></i></div><p id="mg-training-loss"></p><button id="mg-training-cancel">\uC218\uB828 \uD3EC\uAE30 \xB7 \uC740\uCD1D 50% \uBC18\uD658</button></dialog>\r
   <dialog id="mg-intro" aria-labelledby="mg-welcome-title">\r
    <div class="welcome-chrome"><b>\u271F Welcome to HeavenOffice.net</b><span class="welcome-chrome-blank" aria-hidden="true"></span></div>\r
    <div class="welcome-menu">File\u3000Edit\u3000View\u3000Favorites\u3000Help</div>\r
    <div class="welcome-page">\r
     <div class="welcome-kicker">YOUR SOUL IS NOW CONNECTED <span>ONLINE!</span></div>\r
     <h2 id="mg-welcome-title"><em>Welcome to</em><strong>Heaven<span>Office</span><sup>98</sup></strong></h2>\r
     <p class="welcome-receipt">\uC11C\uC57D\uC774 \uC811\uC218\uB418\uC5C8\uC2B5\uB2C8\uB2E4. <b>\uB2F9\uC2E0\uC740 \uC774\uC81C BASIC \uC2E0\uB3C4\uC785\uB2C8\uB2E4.</b></p>\r
     <div class="welcome-mission"><b>\uB2F9\uC2E0\uC758 \uC784\uBB34\uB294 \uC774\uBA54\uC77C \uC804\uB3C4\uC785\uB2C8\uB2E4.</b><p>\uAD50\uC8FC\uB2D8\uC758 \uC601\uAD11\uD68C \uC2E0\uB3C4\uAC00 \uB41C \uB2F9\uC2E0\uC740 \uB354 \uB9CE\uC740 \uC0AC\uB78C\uC5D0\uAC8C \uC601\uAD11\uD68C\uB97C \uC54C\uB824\uC57C \uD569\uB2C8\uB2E4. \uC804\uC0B0\uC2E4\uC758 \uBBF8\uC804\uB3C4 \uC601\uD63C \uBA85\uB2E8\uC744 \uD655\uC778\uD558\uACE0, \uC774\uBA54\uC77C\uB85C <strong>\u201C\uAD50\uC8FC\uB2D8\uC758 \uC601\uAD11\uD68C\uB85C \uC624\uC138\uC694.\u201D</strong>\uB77C\uB294 \uB9D0\uC500\uC744 \uBCF4\uB0B4\uC138\uC694.</p><p>\uC804\uC1A1\uC5D0 \uC131\uACF5\uD558\uBA74 <strong>\uC804\uB3C4 \uC2E4\uC801\uACFC \uC740\uCD1D</strong>\uC774 \uC313\uC785\uB2C8\uB2E4. \uC740\uCD1D\uC73C\uB85C \uC2A4\uD0AC\uC744 \uBC30\uC6CC \uB354 \uBE60\uB974\uAC8C, \uB354 \uB9CE\uC740 \uC0AC\uB78C\uC5D0\uAC8C \uC804\uB3C4\uD558\uC138\uC694. <b>\uB2F9\uC2E0\uC774 \uD55C \uD1B5 \uB354 \uBCF4\uB0BC \uB54C\uB9C8\uB2E4 \uC6B0\uB9AC\uC758 \uD3B8\uC740 \uB298\uC5B4\uB098\uACE0, \uC601\uAD11\uD68C\uC758 \uC601\uD5A5\uB825\uC740 \uB354 \uCEE4\uC9D1\uB2C8\uB2E4. \uC601\uAD11\uD68C\uC758 \uC131\uC7A5\uC774 \uACE7 \uB2F9\uC2E0\uC758 \uCD95\uBCF5\uC785\uB2C8\uB2E4. \uC624\uB298\uC758 \uD5CC\uC2E0\uC740 \uBC18\uB4DC\uC2DC \uB354 \uD070 \uC601\uAD11\uC73C\uB85C \uB3CC\uC544\uC62C \uAC83\uC785\uB2C8\uB2E4!</b></p></div>\r
     <section class="welcome-programs" aria-label="\uC5C5\uBB34 \uC21C\uC11C">\r
      <div class="welcome-program-title">\u2709 Getting Started \u2014 \uCC9C\uAD6D \uC804\uC0B0\uC2E4 \uC774\uC6A9 \uC548\uB0B4</div>\r
      <ol>\r
       <li><img src="Resources/HeavenComponents/office-icons/address-book.png" alt=""><b>01. \uC774\uBA54\uC77C \uBAA9\uB85D</b><span>\u2018\uC783\uC740 \uC591 \uCC3E\uAE30\u2019\uB85C \uC218\uC2E0\uC778\uC744 \uBAA8\uC73C\uACE0,<br>\uC774\uBA54\uC77C \uC8FC\uC18C\uC640 \uC804\uB3C4 \uBB38\uAD6C\uB97C \uD655\uC778\uD558\uC138\uC694.</span></li>\r
       <li><img src="Resources/HeavenComponents/icons/mailbox.png" alt=""><b>02. \uBA54\uC77C\uD568</b><span>\uBC1B\uB294 \uC0AC\uB78C\uC758 \uC8FC\uC18C\uC640 \uBCF8\uBB38\uC744<br>\uC9C1\uC811 \uC785\uB825\uD558\uAC70\uB098 \uBD99\uC5EC\uB123\uACE0 \uC804\uC1A1\uD558\uC138\uC694.</span></li>\r
       <li><img src="Resources/HeavenComponents/icons/angel-wings.png" alt=""><b>03. \uC740\uCD1D \uD22C\uC790</b><span>\uC804\uC1A1 \uC131\uACF5\uC73C\uB85C \uBAA8\uC740 \uC740\uCD1D\uC744<br>\uC624\uB978\uCABD \uC2A4\uD0AC \uD2B8\uB9AC\uC5D0\uC11C \uC0AC\uC6A9\uD558\uC138\uC694.</span></li>\r
      </ol>\r
      <div class="welcome-status">For New Believers Only <span>\u2726 \uC811\uC218 \uC644\uB8CC / BASIC</span></div>\r
     </section>\r
     <div class="welcome-ads" aria-hidden="true"><div class="welcome-ad-work"><i>NEW!</i><b>Work is Worship.</b><small>\uC131\uC2E4\uD55C \uB2F9\uC2E0\uC5D0\uAC8C, \uB354 \uB9CE\uC740 \uC5C5\uBB34\uB97C!</small></div><div class="welcome-ad-grace"><strong>100%</strong><span>\uC740\uCD1D \uC801\uB9BD<br><b>GRACE INSIDE</b></span></div></div>\r
     <p class="welcome-roster-note">\uC8FC\uC18C\uB85D\uC5D0\uB294 \uCC98\uC74C 10\uBA85\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBC1C\uC1A1\uD558\uBA74 \uBA85\uB2E8\uC5D0\uC11C \uBE60\uC9D1\uB2C8\uB2E4.<br>\u2018\uC783\uC740 \uC591 \uCC3E\uAE30\u2019\uB85C \uBE48\uC790\uB9AC\uB97C \uBCF4\uCDA9\uD558\uC138\uC694. \uD0D0\uC0C9 \uC911\uC5D0\uB294 \uBA54\uC77C \uC5C5\uBB34\uAC00 \uBA48\uCDA5\uB2C8\uB2E4.</p><div class="welcome-entry"><label for="mg-duration">\uC774\uBC88 \uADFC\uBB34 \uC2DC\uAC04</label><select id="mg-duration"><option value="300" selected>5\uBD84 \xB7 \uAE30\uBCF8</option><option value="480">8\uBD84 \xB7 \uAE34 \uD50C\uB808\uC774</option><option value="600">10\uBD84 \xB7 \uC5EC\uC720 \uC788\uB294 \uC218\uB828</option></select><button id="mg-begin" class="mg-primary">\uC5C5\uBB34 \uC2DC\uC791 <span>ENTER \u2192</span></button></div>\r
     <div class="welcome-bottom"><b>\u271F \uCC9C\uAD6D \uBA54\uC77C\uB9C1 \uD589\uC815\uC2E4</b><small>\uC2E4\uC81C \uC774\uBA54\uC77C\uC740 \uBCF4\uB0B4\uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</small><i>Best viewed with eternal devotion.</i></div>\r
    </div>\r
   </dialog>\r
   <dialog id="mg-result"><p class="mg-eyebrow">INTERIM PERFORMANCE REVIEW</p><h2>\uC911\uAC04 \uD3C9\uAC00</h2><div id="mg-result-body"></div><p>\uADFC\uBB34\uAC00 \uB05D\uB0AC\uC2B5\uB2C8\uB2E4. \uAD50\uC8FC\uC758 \uC2EC\uD310\uB300\uC5D0\uC11C \uB2E4\uC74C \uBC30\uCE58\uB97C \uACB0\uC815\uD569\uB2C8\uB2E4.</p><button id="mg-again" class="mg-primary">\uB2E4\uB978 \uBE4C\uB4DC\uB85C \uB2E4\uC2DC \uADFC\uBB34</button></dialog>\r
   <div id="mg-payout" popover="manual" aria-hidden="true"><small>HEAVEN BONUS SYSTEM</small><strong id="mg-payout-title"></strong><div class="mg-payout-count" id="mg-payout-count"></div><em id="mg-payout-note"></em></div><div id="mg-burst" aria-hidden="true"></div>\`;\r
  document.body.append(root);$('mg-worker').textContent=name+' \uC2E0\uB3C4';\r
  $('mg-list-tab').onclick=()=>tab('list');$('mg-mail-tab').onclick=()=>tab('mail');$('mg-to-compose').onclick=()=>{if(!level('transfer'))return;if(s.selected.length){$('mg-address').value=s.selected.map(address).join(', ');window.HeavenNet?.saveMail(true);}tab('mail');};\r
  root.querySelectorAll('[data-close]').forEach(el=>el.onclick=()=>{s.windows[el.dataset.close]=false;render();});\r
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||['mg-sound','mg-send','mg-learn','mg-training-cancel','mg-reset','mg-again'].includes(b.id))return;sfx(b.matches('[data-close],#mg-tree-close')?'close':b.matches('#mg-list-tab,#mg-mail-tab,#mg-to-compose,#mg-tree-open,#mg-tree-open2')?'open':'click');});\r
  root.addEventListener('change',e=>{if(e.target.matches('[data-recipient]'))sfx('select');});\r
  root.addEventListener('focusin',e=>{if(e.target.matches('#mg-address,#mg-body')){editSessions.set(e.target.id,{start:s.elapsed,inputs:0,pastes:0});qa('field_focus',{field:e.target.id});}});\r
  root.addEventListener('focusout',e=>{if(e.target.matches('#mg-address,#mg-body'))flushEdit(e.target.id);});\r
  root.addEventListener('input',e=>{if(e.target.id==='mg-address'&&level('template')&&e.target.value.trim()&&!$('mg-body').value)$('mg-body').value=BODY;if(e.target.matches('textarea'))sfx('type');if(e.target.matches('#mg-address,#mg-body')){if(!editSessions.has(e.target.id))editSessions.set(e.target.id,{start:s.elapsed,inputs:0,pastes:0});const entry=editSessions.get(e.target.id);entry.inputs++;if(e.inputType==='insertFromPaste')entry.pastes++;}});\r
  $('mg-send').onclick=send;\r
  $('mg-seek').onclick=startSearch;\r
  $('mg-search').addEventListener('cancel',e=>e.preventDefault());\r
  $('mg-copy-body').onclick=()=>copy(BODY);\r
  ['mg-tree-open2'].forEach(id=>$(id).onclick=()=>{renderTree();qa('tree_open');$('mg-tree').showModal();});\r
  const dismissFirstSkill=()=>{$('mg-first-skill').close();$('mg-tree-open2').focus();};\r
  $('mg-first-skill-ok').onclick=dismissFirstSkill;\r
  $('mg-first-skill').addEventListener('cancel',e=>{e.preventDefault();dismissFirstSkill();});\r
  $('mg-tree-close').onclick=()=>$('mg-tree').close();\r
  $('mg-tree').addEventListener('close',()=>qa('tree_close'));\r
  $('mg-begin').onclick=()=>{s.duration=Number($('mg-duration').value);s.started=true;sfx('startup');qa('work_start',{duration:s.duration});$('mg-intro').close();last=performance.now();};\r
  $('mg-again').onclick=restart;\r
  const updateBgm=()=>{$('mg-bgm').textContent=window.HeavenMusic?.playing()?'\u266B \uBC30\uACBD\uC74C\uC545 \uC815\uC9C0':'\u266B \uBC30\uACBD\uC74C\uC545 \uC7AC\uC0DD';};\r
  $('mg-bgm').onclick=()=>{window.HeavenMusic?.toggle();updateBgm();};updateBgm();\r
  $('mg-training-cancel').onclick=()=>{if(window.HeavenNet?.active){window.HeavenNet.command({type:'cancelTraining'});return;}const refund=Math.floor(s.training.paid/2);s.points+=refund;qa('training_cancel',{skill:s.training.id,refund});s.training=null;$('mg-training').close();message('\uC218\uB828 \uC911\uB2E8. \uC9C0\uBD88\uD55C \uC740\uCD1D\uC758 50%\uAC00 \uBC18\uD658\uB418\uC5C8\uC2B5\uB2C8\uB2E4.');render();renderTree();};\r
  $('mg-training').addEventListener('cancel',e=>e.preventDefault());$('mg-intro').addEventListener('cancel',e=>e.preventDefault());$('mg-result').addEventListener('cancel',e=>e.preventDefault());\r
  root.classList.toggle('reduced',reduced);renderList();render();$('mg-intro').showModal();last=performance.now();timer=setInterval(tick,50);frame=requestAnimationFrame(draw);\r
 }\r
 function restart(){if(window.HeavenNet?.active)return;if(s)s.finished=true;transmissionSound();fxQueue=[];payout=null;lastFX=0;clearInterval(timer);cancelAnimationFrame(frame);const name=s.name;root.remove();root=null;editSessions.clear();particles=[];start(name,{sound});}\r
 function message(t){\r
  const bar=$('mg-message');if(!bar)return;\r
  bar.textContent=t;bar.classList.remove('mg-message-notice');void bar.offsetWidth;bar.classList.add('mg-message-notice');\r
 }\r
\r
 function tab(t){if(t==='mail'&&level('template')&&$('mg-address').value.trim()&&!$('mg-body').value)$('mg-body').value=BODY;s.tab=t;qa('tab_open',{tab:t});if(!level('split'))s.windows={list:false,mail:false};s.windows[t]=true;render();}\r
 function syncSelectedAddress(){\r
  $('mg-address').value=s.selected.map(address).join(', ');window.HeavenNet?.saveMail(true);tab('mail');\r
  const field=$('mg-address');field.classList.remove('mg-address-flash');void field.offsetWidth;field.classList.add('mg-address-flash');sfx('select');\r
  qa('address_link',{count:s.selected.length});\r
 }\r
 function renderList(){\r
\r
  $('mg-list').innerHTML=s.book.map(i=>{return \`<div data-row="\${i}" class="mg-recipient \${level('transfer')||level('next')?'mg-linked-row':''} \${(level('batch')||level('transfer')||level('next'))&&s.selected.includes(i)?'selected':''}">\${capacity()>1?\`<label><input type="checkbox" name="mg-recipient" data-recipient="\${i}" \${s.selected.includes(i)?'checked':''}><span><b dir="auto">\${recipient(i)[0]}</b></span></label>\`:level('transfer')?\`<button class="mg-person-select" data-person="\${i}" aria-pressed="\${s.selected.includes(i)}" dir="auto">\${recipient(i)[0]}</button>\`:\`<b class="mg-recipient-name" dir="auto">\${recipient(i)[0]}</b>\`}<code class="mg-recipient-address">\${address(i)}</code>\${level('addresscopy')&&!level('transfer')&&!level('next')?\`<button data-copy="\${i}">\${capacity()>1&&s.selected.length?'\uC120\uD0DD\uD55C \uC8FC\uC18C \uBAA8\uB450 \uBCF5\uC0AC':'\uC774\uBA54\uC77C \uC8FC\uC18C \uBCF5\uC0AC'}</button>\`:''}</div>\`;}).join('')||'<p class="mg-empty-roster">\uBA85\uB2E8\uC774 \uBE44\uC5C8\uC2B5\uB2C8\uB2E4. \u2018\uC783\uC740 \uC591 \uCC3E\uAE30\u2019\uB85C \uC0C8 \uC8FC\uC18C\uB97C \uD655\uBCF4\uD558\uC138\uC694.</p>';\r
  if(level('transfer')||level('next'))$('mg-list').querySelectorAll('[data-row]').forEach(row=>row.onclick=e=>{\r
   if(e.target.closest('[data-copy]'))return;\r
   if(capacity()>1){if(e.target.closest('label,input'))return;row.querySelector('input').click();return;}\r
   s.selected=[Number(row.dataset.row)];syncSelectedAddress();renderList();render();\r
  });\r
  $('mg-list').querySelectorAll('[data-recipient]').forEach(el=>el.onchange=()=>{const id=Number(el.dataset.recipient);if(el.checked){if(capacity()===1)s.selected=[];if(s.selected.length>=capacity()){el.checked=false;message(\`\uD55C \uBC88\uC5D0 \${capacity()}\uBA85\uAE4C\uC9C0 \uC120\uD0DD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.\`);return;}s.selected.push(id);}else s.selected=s.selected.filter(i=>i!==id);if(level('transfer')||level('next'))syncSelectedAddress();renderList();render();});\r
  $('mg-list').querySelectorAll('[data-copy]').forEach(el=>el.onclick=()=>copy(capacity()>1&&s.selected.length?s.selected.map(address).join(', '):address(Number(el.dataset.copy))));\r
 }\r
 async function copy(text){try{await navigator.clipboard.writeText(text);qa('copy',{kind:text===BODY?'body':'address',count:text===BODY?0:text.split(',').length});message('\uBCF5\uC0AC \uC644\uB8CC. \uBA54\uC77C \uCC3D\uC5D0 \uBD99\uC5EC\uB123\uC73C\uC138\uC694.',false);}catch{message('\uD074\uB9BD\uBCF4\uB4DC \uC811\uADFC\uC774 \uC81C\uD55C\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uAE00\uC790\uB97C \uC120\uD0DD\uD574 Ctrl+C\uB85C \uBCF5\uC0AC\uD558\uC138\uC694.');}}\r
 function render(){\r
  const affordable=SKILLS.filter(k=>level(k.id)<k.max&&eligible(k)&&s.points>=cost(k));\r
  const skillReady=affordable.length>0&&!s.finished&&!s.training;\r
  const treeButton=$('mg-tree-open2');\r
  treeButton.classList.toggle('mg-skill-ready',skillReady);\r
  treeButton.querySelector('span').textContent=skillReady?\`\u2726 \${affordable.length}\uAC1C \uC2A4\uD0AC \uC2B5\uB4DD \uAC00\uB2A5! \u2197\`:'CLICK HERE! \u2197';\r
  treeButton.setAttribute('aria-label',skillReady?\`\uC740\uCD1D\uC758 \uC2A4\uD0AC \uD2B8\uB9AC \xB7 \${affordable.length}\uAC1C \uC2A4\uD0AC \uC2B5\uB4DD \uAC00\uB2A5\`:'\uC740\uCD1D\uC758 \uC2A4\uD0AC \uD2B8\uB9AC');\r
\r
  $('mg-roster-count').textContent=\`\uC8FC\uC18C\uB85D \${s.book.length} / \${storageLimit()}\uBA85\`;\r
  const vacancies=storageLimit()-s.book.length;\r
  $('mg-seek').disabled=!vacancies||!!s.searching||!!s.training||s.tutorialPaused||s.finished||s.jobs.some(j=>!j.auto);\r
  const plan=searchPlan();\r
  $('mg-seek').textContent=vacancies?\`\${plan.urgent?'\u2691 \uAE34\uAE09 \uC7AC\uBAA8\uC9D1':'\u2315 \uC783\uC740 \uC591 \uCC3E\uAE30'} \xB7 \${vacancies}\uBA85 / \${plan.total.toFixed(1)}\uCD08\`:'\uC8FC\uC18C\uB85D \uAC00\uB4DD \uCC38';\r
  $('mg-seek').title=\`\uC678\uADFC \uC900\uBE44 \${plan.setup}\uCD08 + 1\uBA85\uB2F9 \${(seekTime()*.65).toFixed(2)}\uCD08. \uC794\uC5EC 20% / 10% / \uC18C\uC9C4 \uC2DC \uAE34\uAE09 \uC7AC\uBAA8\uC9D1 1 / 2 / 4\uCD08 \uCD94\uAC00. \uC678\uADFC \uC911\uC5D0\uB3C4 \uC740\uCD1D 3\uBC30 \uC2DC\uAC04\uC740 \uD750\uB985\uB2C8\uB2E4.\`;\r
  $('mg-roster-hint').textContent=level('autoseek')?\`\uC21C\uD68C \uC804\uB3C4\uB2E8 \uAC00\uB3D9 \xB7 \${seekTime()}\uCD08\uB9C8\uB2E4 1\uBA85 \uC790\uB3D9 \uBCF4\uCDA9\`:'';\r
  $('mg-roster-hint').hidden=!level('autoseek');\r
  root.classList.toggle('expanded-office',!!level('expand'));renderAngels();\r
  $('mg-total').textContent=fmt(s.total);$('mg-points').textContent=fmt(s.points);$('mg-power').textContent=\`\${fmt(capacity()*echo())}\uBA85 / \uD68C\`;\r
  $('mg-capacity-note').textContent=\`\${capacity()}\uBA85 \uB3D9\uC2DC \xD7 \uBA54\uC544\uB9AC \${echo()}\uBC30\`;\r
  $('mg-speed').textContent=\`\${delay()}\uCD08\`;\r
  $('mg-speed-note').textContent=\`\uAE30\uBCF8 \uB300\uBE44 \xD7\${(3.2/delay()).toFixed(1)} \uC18D\uB3C4\`;\r
  $('mg-safety').textContent=\`\${Math.round(success()*100)}%\`;\r
  $('mg-auto-note').textContent=level('auto')?\`\uB300\uB9AC \uCC9C\uC0AC \${[0,5,2.5,1][level('auto')]}\uCD08\uB9C8\uB2E4 \uBC1C\uC1A1\`:'\uB300\uB9AC \uCC9C\uC0AC \uBBF8\uACE0\uC6A9';\r
  const rewardMultiplier=(1+Math.min(level('combo'),Math.floor(s.combo/5)*.25))*(s.feverLeft?3:1);\r
  $('mg-income').textContent=\`\uC804\uC6D0 \uC131\uACF5 \uC2DC +\${fmt(Math.round(capacity()*echo()*10*rewardMultiplier))} / \uD68C \xB7 \uBC30\uB2EC \uC131\uACF5 12\uD68C\uB9C8\uB2E4 \uC740\uCD1D \xD72\`;\r
  $('mg-earned').textContent=\`\uB204\uC801 \uD68D\uB4DD \${fmt(s.earned)} \uC740\uCD1D\`;\r
\r
  const sec=Math.max(0,Math.ceil(s.duration-s.elapsed));$('mg-time').textContent=\`\${String(Math.floor(sec/60)).padStart(2,'0')}:\${String(sec%60).padStart(2,'0')}\`;\r
  $('mg-panes').classList.toggle('split',!!level('split'));$('mg-list-pane').hidden=!s.windows.list;$('mg-mail-pane').hidden=!s.windows.mail; $('mg-desktop-empty').hidden=s.windows.list||s.windows.mail;\r
  $('mg-list-tab').classList.toggle('mg-start-here',!s.windows.list&&!s.windows.mail);$('mg-list-tab').classList.toggle('active',s.windows.list);$('mg-mail-tab').classList.toggle('active',s.windows.mail);\r
  $('mg-to-compose').hidden=true;\r
  $('mg-address-guide').textContent=level('transfer')||level('next')?'\uC218\uC2E0\uC778\uC744 \uC120\uD0DD\uD558\uBA74 \uBA54\uC77C\uD568\uC5D0 \uC8FC\uC18C\uAC00 \uBC14\uB85C \uC785\uB825\uB429\uB2C8\uB2E4.':level('batch')?'\uC218\uC2E0\uC778\uC744 \uCCB4\uD06C\uD558\uACE0 \uC120\uD0DD\uD55C \uC8FC\uC18C \uBAA8\uB450 \uBCF5\uC0AC\uB97C \uB204\uB978 \uB4A4 \uBA54\uC77C\uD568\uC5D0 \uBD99\uC5EC\uB123\uC73C\uC138\uC694.':'\uC8FC\uC18C\uB97C \uC9C1\uC811 \uC785\uB825\uD558\uAC70\uB098 \uBCF5\uC0AC\uD55C \uB4A4 \uBA54\uC77C\uD568\uC5D0 \uBD99\uC5EC\uB123\uC73C\uC138\uC694.';\r
  $('mg-copy-body').hidden=!level('copy')||!!level('template');root.querySelector('.mg-script').classList.toggle('body-automated',!!level('template'));\r
  $('mg-send-info').textContent=\`\${delay()}\uCD08 / \uC131\uACF5\uB960 \${Math.round(success()*100)}% / \${s.selected.length}\uBA85 \uC120\uD0DD\`;\r
  $('mg-send').disabled=!!window.HeavenNet?.busy||!s.book.length||!!s.searching||!!s.training||s.finished||s.jobs.some(j=>!j.auto);\r
  $('mg-send').textContent='\u2709 \uAD6C\uC6D0\uC758 \uBA54\uC77C \uC804\uC1A1';\r
  $('mg-queue-info').textContent=s.jobs.length?\`\${s.jobs.length}\uAC74 \uCC98\uB9AC \uC911\`:'';\r
  const job=s.jobs.find(j=>!j.auto);$('mg-send-progress').style.width=job?\`\${100*(1-job.left/job.duration)}%\`:'0%';\r
  $('mg-fever-fill').style.width=\`\${s.feverLeft?s.feverLeft/12*100:s.fever}%\`;\r
  $('mg-fever-label').textContent=s.feverLeft?\`\uC740\uCD1D 3\uBC30 \uC801\uC6A9 \uC911 \xB7 \${Math.ceil(s.feverLeft)}\uCD08 \uB0A8\uC74C\`:\`\uCDA9\uC804 \${Math.floor(s.fever)}% \xB7 \uC5F0\uC18D \uC131\uACF5 \${s.combo}\uD68C\`;\r
  root.classList.toggle('fever',s.feverLeft>0);\r
  const meter=root.querySelector('.fever-meter');\r
  meter.setAttribute('aria-valuenow',String(Math.round(s.feverLeft?s.feverLeft/12*100:s.fever)));\r
  meter.setAttribute('aria-label',s.feverLeft?'\uC740\uCD1D 3\uBC30 \uB0A8\uC740 \uC2DC\uAC04':'\uC740\uCD1D \uBCF4\uB108\uC2A4 \uCDA9\uC804');\r
  $('mg-build').innerHTML=SKILLS.filter(k=>level(k.id)).map(k=>\`<span>\${k.icon} \${k.name} <b>\${level(k.id)}</b></span>\`).join('')||'<p class="mg-muted">\uC544\uC9C1 \uBC1B\uC740 \uCD95\uBCF5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.<br>\uCCAB \uC131\uACF5 1\uD68C\uBA74 \uCCAB \uC2A4\uD0AC\uC744 \uACE0\uB97C \uC218 \uC788\uC2B5\uB2C8\uB2E4.</p>';\r
  if($('mg-tree').open)updateTree();\r
 }\r
 function send(){
  if(level('template')&&$('mg-address').value.trim()&&!$('mg-body').value)$('mg-body').value=BODY;\r
  if(window.HeavenNet?.active){window.HeavenNet.command({type:"send",address:$("mg-address").value,body:$("mg-body").value});return;}\r
  flushEdit('mg-address');flushEdit('mg-body');\r
  if(!s.started||window.HeavenQA?.paused||s.tutorialPaused||s.searching||s.training||s.finished||s.jobs.some(j=>!j.auto))return;\r
  const entered=$('mg-address').value.split(/[,;\\n]+/).map(x=>x.trim().toLowerCase()).filter(Boolean);\r
  const available = s.book;\r
  const recipients = entered.map(email=>available.find(i=>address(i)===email));\r
  if(!entered.length||entered.length>capacity()||new Set(entered).size!==entered.length||new Set(recipients).size!==recipients.length||recipients.some(i=>i===undefined)){inputWarning('\uC774\uBA54\uC77C \uC8FC\uC18C\uB97C \uD655\uC778\uD558\uC138\uC694.',\`\uD604\uC7AC \uBA85\uB2E8\uC758 \uC8FC\uC18C\uB97C \${capacity()}\uBA85\uAE4C\uC9C0 \uC815\uD655\uD558\uAC8C \uC785\uB825\uD558\uC138\uC694. \uC5EC\uB7EC \uC8FC\uC18C\uB294 \uC27C\uD45C\uB85C \uAD6C\uBD84\uD558\uBA70, \uAC19\uC740 \uC8FC\uC18C\uB97C \uC911\uBCF5 \uC785\uB825\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.\`);return;}\r
  const expected=recipients.map(address);\r
  if($('mg-body').value.trim()!==BODY){inputWarning('\uBA54\uC77C \uBCF8\uBB38\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.','\uC624\uB298\uC758 \uC804\uB3C4 \uBB38\uAD6C\uB97C \uBA54\uC77C \uBCF8\uBB38\uC5D0 \uADF8\uB300\uB85C \uC801\uC5B4\uC8FC\uC138\uC694. \uB744\uC5B4\uC4F0\uAE30\uC640 \uB9C8\uCE68\uD45C\uB3C4 \uD655\uC778\uD558\uC138\uC694.');return;}\r
  s.selected=recipients;\r
  sfx('send');\r
  const job={id:++s.jobSerial,recipients:[...recipients],count:expected.length,auto:false,duration:delay(),left:delay()};\r
  qa('send',{jobId:job.id,recipientIds:job.recipients,count:expected.length,automatic:false});\r
  root.querySelector('.mg-failure-toast')?.remove();$('mg-delivery-summary').hidden=false;$('mg-delivery-summary').textContent=\`\${expected.length}\uBA85\uC5D0\uAC8C \uBC1C\uC1A1 \uC911\u2026\`;\r
  s.jobs.push(job);message('\uCC9C\uAD6D \uC6B0\uD3B8\uAD6D\uACFC \uC5F0\uACB0 \uC911\u2026',false);\r
  s.book=s.book.filter(i=>!recipients.includes(i));\r
  s.selected=[];\r
  $('mg-address').value='';$('mg-body').value='';\r
  renderList();render();\r
 }\r
 function finishJob(j){\r
  if(j.settled||(j.id&&s.settledJobs.has(j.id)))return;\r
  j.settled=true;if(j.id)s.settledJobs.add(j.id);if(s.settledJobs.size>1024)s.settledJobs.delete(s.settledJobs.values().next().value);\r
  const beforePoints=s.points;\r
  s.attempts++;\r
  const passedIds=[],failedIds=[];\r
  for(let i=0;i<j.count;i++)(j.retry||s.attempts<=3||gameRandom()<success()?passedIds:failedIds).push(j.recipients?.[i]??null);\r
  const passed=passedIds.length,failed=failedIds.length;\r
  if(failed&&!passed&&!j.auto)showMailFailure(failed,0);\r
  else if(!j.auto)root.querySelector('.mg-failure-toast')?.remove();\r
  if(failed&&level('retry')){const retry={id:++s.jobSerial,recipients:failedIds,count:failed,auto:j.auto,retry:true,left:.8,duration:.8,parentId:j.id,angel:j.angel};s.jobs.push(retry);qa('retry_scheduled',{jobId:retry.id,parentId:j.id,recipientIds:failedIds,count:failed});}\r
  if(passed){\r
   s.combo++;const quantity=passed*(j.auto&&!level('rapture')?1:echo());\r
   const combo=1+Math.min(level('combo'),Math.floor(s.combo/5)*.25);const jackpot=++s.deliveries%12===0;const reward=Math.round(quantity*10*combo*(s.feverLeft?3:1)*(jackpot?2:1)*(s.bonusLeft?s.bonusMult:1));\r
   s.total+=quantity;s.points+=reward;s.earned+=reward;collectGrace(reward);delivery(quantity,reward);sfx('delivered');\r
   if(!s.feverLeft){s.fever=Math.min(100,s.fever+8+Math.min(8,passed));if(s.fever>=100){s.fever=0;s.feverLeft=12;sfx('fever');burst('GLORY FEVER \xD73');}}\r
   emit(Math.min(140,28+quantity*3),jackpot);rewardBlast(quantity,reward,j.auto);if(jackpot)tone(1046);\r
   const label=\`\${jackpot?'\u2605 \uD669\uAE08 \uBD09\uD22C! ':''}+\${fmt(quantity)} \uC804\uB3C4 / +\${fmt(reward)} \uC740\uCD1D\`;\r
   message(label+(failed?\` \xB7 \${failed}\uAC74 \uC2E4\uD328\${level('retry')?' (\uC790\uB3D9 \uC7AC\uC2DC\uB3C4)':''}\`:''),false);\r
   const log=document.createElement('div');log.textContent=label;if(!$('mg-log').children.length)$('mg-log').textContent='';$('mg-log').prepend(log);while($('mg-log').children.length>5)$('mg-log').lastChild.remove();\r
   if(quantity>=3||jackpot)celebrate(jackpot?'GOLDEN MAIL \xD72':'MAIL RUSH!!',quantity,\`+\${fmt(reward)} \uC740\uCD1D \xB7 \${s.combo} COMBO\`,jackpot);\r
  }else{s.combo=0;message(level('retry')?'\uC804\uC1A1 \uC2E4\uD328 \xB7 \uC790\uB3D9\uC73C\uB85C \uB2E4\uC2DC \uC5F0\uACB0\uD569\uB2C8\uB2E4.':'\uC804\uC1A1 \uC2E4\uD328. \uC8FC\uC18C\uB294 \uB2E4\uC74C \uBA85\uB2E8\uC73C\uB85C \uB118\uC5B4\uAC14\uC2B5\uB2C8\uB2E4. \uBC29\uD654\uBCBD\xB7\uC7AC\uC2DC\uB3C4 \uC2A4\uD0AC\uC744 \uACE0\uB824\uD558\uC138\uC694.',false);tone(150);}\r
  if(j.auto)s.angelResults[j.angel||1]=\`\uC131\uACF5 \${passed} / \uC2E4\uD328 \${failed} \xB7 +\${fmt(s.points-beforePoints)} \uC740\uCD1D\`;\r
  if(!j.auto){\r
   const retryPending=failed&&level('retry');\r
   const status=$('mg-delivery-summary');status.hidden=false;status.textContent=\`\${j.retry?'\uC7AC\uC2DC\uB3C4 \uC644\uB8CC \xB7 ':''}\uC131\uACF5 \${passed}\uBA85 / \uC2E4\uD328 \${failed}\uBA85 \xB7 \${retryPending?'\uC2E4\uD328\uD55C \uC218\uC2E0\uC778\uB9CC \uC7AC\uC2DC\uB3C4 \uC911':s.selected.length?\`\uC9C1\uC811 \uC120\uD0DD\uD55C \${s.selected.length}\uBA85 \uC900\uBE44\uB428\`:\`\uBA85\uB2E8 \${s.book.length}\uBA85 \uB0A8\uC74C\`}\`;\r
   renderList();\r
  }\r
  qa('delivery',{jobId:j.id,parentId:j.parentId,recipientIds:j.recipients,passedIds,failedIds,count:j.count,passed,failed,automatic:!!j.auto,retry:!!j.retry,reward:s.points-beforePoints});\r
 }\r
 let selectedSkill='copy',treeSignature='';\r
 function renderTree(){\r
  treeSignature='';\r
  const map=$('mg-tree-map');\r
  const layouts=[{copy:[75,60],split:[245,28],template:[245,92],addresscopy:[425,28],transfer:[585,28],batch:[585,92],ledger:[755,60],next:[925,60]},{speed:[75,60],safe:[245,28],retry:[245,92],echo:[650,60],combo:[925,60]},{expand:[150,60],seek:[500,60],autoseek:[850,60]},{auto:[250,60],rapture:[750,60]}];\r
  map.innerHTML=SKILL_GROUPS.map((ids,index)=>{\r
   const pos=layouts[index],half=index>=2,nodeHalf=half?130:55;\r
   const edges=ids.flatMap(id=>{const k=SKILLS.find(k=>k.id===id),[bx,by]=pos[id];return [...k.req,...(k.anyReq||[])].map(from=>{const [ax,ay]=pos[from],join=k.req.length>1?bx-nodeHalf-35:(ax+bx)/2;return \`<path class="\${k.anyReq?'skill-or-edge':''}" data-edge="\${id}" data-from="\${from}" d="M \${ax+nodeHalf} \${ay} H \${join} V \${by} H \${bx-nodeHalf}" marker-end="url(#skill-arrow-\${index})"/>\`;});}).join('');\r
   const joins=ids.filter(id=>SKILLS.find(k=>k.id===id).req.length>1).map(id=>{const [x,y]=pos[id];return \`<g class="skill-join"><circle cx="\${x-nodeHalf-35}" cy="\${y}" r="4"/></g>\`;}).join('');\r
   return \`<section class="skill-family"><h3>0\${index+1} / \${BRANCHES[index]}</h3><div class="skill-family-cards"><svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="skill-arrow-\${index}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="arrow-tip" d="M0 0 L8 4 L0 8Z"/></marker></defs>\${edges}\${joins}</svg>\${ids.map(id=>{const k=SKILLS.find(k=>k.id===id),[x,y]=pos[id];return \`<button class="mg-node" data-skill="\${id}" style="left:\${x/10}%;top:\${y/1.2}%"><span>\${k.icon}</span><b>\${k.name}</b><small data-level="\${id}"></small></button>\`;}).join('')}</div></section>\`;\r
  }).join('');\r
  map.querySelectorAll('[data-skill]').forEach(el=>{el.onclick=()=>{selectedSkill=el.dataset.skill;updateTree();};el.ondblclick=()=>{selectedSkill=el.dataset.skill;learn(SKILLS.find(k=>k.id===selectedSkill));updateTree();};});updateTree();\r
 }\r
\r
 function updateTree(){\r
  const netBusy=!!window.HeavenNet?.busy;\r
  const signature=JSON.stringify([selectedSkill,s.points,s.skills,s.training,s.searching,s.jobs.some(j=>!j.auto),s.finished,netBusy]);if(signature===treeSignature)return;treeSignature=signature;\r
  $('mg-tree-points').textContent=\`\u2726 \${fmt(s.points)} \uC740\uCD1D\`;\r
  SKILLS.forEach(k=>{const el=$('mg-tree-map').querySelector(\`[data-skill="\${k.id}"]\`);if(!el)return;const unlocked=eligible(k);el.classList.toggle('owned',!!level(k.id));el.classList.toggle('completed',level(k.id)>=k.max);el.disabled=level(k.id)>=k.max;el.classList.toggle('available',unlocked&&s.points>=cost(k)&&level(k.id)<k.max);el.classList.toggle('locked',!unlocked);el.classList.toggle('chosen',selectedSkill===k.id);el.querySelector('small').textContent=\`\${level(k.id)} / \${k.max} \xB7 \${level(k.id)>=k.max?'\uC644\uB8CC':cost(k)+' \uC740\uCD1D'}\`;});\r
  $('mg-tree-map').querySelectorAll('[data-edge]').forEach(el=>{el.classList.toggle('lit',mastered(el.dataset.from));el.classList.toggle('related',el.dataset.edge===selectedSkill||el.dataset.from===selectedSkill);});\r
  const selected=SKILLS.find(k=>k.id===selectedSkill);\r
  $('mg-tree-map').querySelectorAll('[data-skill]').forEach(el=>{el.classList.toggle('prerequisite',selected.req.includes(el.dataset.skill));el.setAttribute('aria-pressed',String(el.dataset.skill===selectedSkill));});\r
  const k=SKILLS.find(k=>k.id===selectedSkill),maxed=level(k.id)>=k.max,missing=[...k.req.filter(id=>!mastered(id)),...((k.anyReq&&!k.anyReq.some(mastered))?k.anyReq:[])];\r
  const unavailable=excluded(k)?'\uB2E4\uB978 \uACBD\uB85C \uC120\uD0DD\uB428':maxed?'\uC2B5\uB4DD \uC644\uB8CC':missing.length?'\uC120\uD589 \uC2A4\uD0AC \uD544\uC694':s.points<cost(k)?\`\uC740\uCD1D \${fmt(cost(k)-s.points)} \uBD80\uC871\`:s.finished?'\uADFC\uBB34 \uC885\uB8CC':s.searching?'\uD0D0\uC0C9 \uC911':s.training?'\uC218\uB828 \uC911':s.jobs.some(j=>!j.auto)?'\uBC1C\uC1A1 \uC911':netBusy?'\uCC98\uB9AC \uD655\uC778 \uC911\u2026':'';\r
  $('mg-skill-detail').innerHTML=\`<div class="mg-detail-icon">\${k.icon}</div><div><h3>\${k.name}</h3><p>\${k.desc}</p><p class="mg-muted">\${missing.length?'\uC120\uD589: '+missing.map(id=>SKILLS.find(x=>x.id===id).name).join(k.anyReq?' \uB610\uB294 ':' + ')+(k.anyReq?' \uC911 \uD558\uB098 \uC644\uB8CC':' \uCD5C\uB300 \uB2E8\uACC4 \uD544\uC694'):(k.req.length?'\uC120\uD589: '+k.req.map(id=>SKILLS.find(x=>x.id===id).name).join(' + ')+' (\uCDA9\uC871)':(k.anyReq?'\uC120\uD589: '+k.anyReq.map(id=>SKILLS.find(x=>k.anyReq&&x.id===id).name).join(' \uB610\uB294 ')+' (\uCDA9\uC871)':'\uC120\uD589 \uC5C6\uC74C \xB7 \uC2DC\uC791 \uC2A4\uD0AC'))} \xB7 \${k.time?\`\uC218\uB828 \${k.time}\uCD08 / \uBAA8\uB4E0 \uC5C5\uBB34 \uC911\uC9C0\`:'\uC989\uC2DC \uC2B5\uB4DD'}</p></div><button id="mg-learn" class="mg-primary" \${excluded(k)||maxed||missing.length||s.points<cost(k)||s.searching||s.training||s.jobs.some(j=>!j.auto)||s.finished||netBusy?'disabled':''}>\${unavailable?\`\${maxed?'':\`\u2726 \${fmt(cost(k))} \uC740\uCD1D<br>\`}\${unavailable}\`:\`\u2726 \${fmt(cost(k))} \uC740\uCD1D<br>\${k.time?'\uC218\uB828 \uC2DC\uC791':'\uC2B5\uB4DD\uD558\uAE30'}\`}</button>\`;\r
  if(s.jobs.some(j=>!j.auto))$('mg-skill-detail').querySelector('.mg-muted').textContent+=' \xB7 \uBC1C\uC1A1 \uC644\uB8CC \uD6C4 \uC2B5\uB4DD \uAC00\uB2A5';\r
  $('mg-learn').onclick=()=>learn(k);\r
 }\r
 function learn(k){\r
  if(window.HeavenNet?.active){window.HeavenNet.command({type:"learn",skill:k.id});updateTree();return;}\r
  if(window.HeavenQA?.paused||s.finished||s.searching||s.training||s.jobs.some(j=>!j.auto)||level(k.id)>=k.max||s.points<cost(k)||!eligible(k))return;\r
  const paid=cost(k);s.points-=paid;qa('skill_purchase',{skill:k.id,paid,trainingSeconds:k.time});\r
  if(k.time){s.training={id:k.id,left:k.time,total:k.time,paid};$('mg-tree').close();$('mg-training-name').textContent=k.name;$('mg-training').dataset.stage='0';$('mg-training-phase').textContent='\uCC9C\uAD6D \uD68C\uC120 \uC5F0\uACB0 \uC911';$('mg-training').showModal();sfx('training-start');raiseFX();emit(70,true);}\r
  else unlock(k);render();updateTree();\r
 }\r
 function unlock(k){sfx('upgrade');if(s.tutorialPaused)finishFirstSkill();s.skills[k.id]=level(k.id)+1;if(k.id==='split'){s.windows={list:true,mail:true};s.tab='mail';}qa('skill_unlocked',{skill:k.id,rank:level(k.id)});if(k.id==='template')$('mg-body').value=BODY;burst(\`\${k.name} \xB7 \uAC01\uC131\`);renderList();render();}\r
 function checkFirstSkill(){\r
  if(s.tutorialSeen||Object.values(s.skills).some(Boolean)||s.jobs.length||!SKILLS.some(k=>!k.req.length&&s.points>=cost(k)))return false;\r
  s.tutorialSeen=true;s.tutorialPaused=true;\r
  root.classList.add('first-skill-tour');$('mg-skill-shade').hidden=false;\r
  root.querySelectorAll('.mg-work,.mg-profile,.mg-fever,.mg-footer').forEach(el=>el.inert=true);\r
  $('mg-tree-open2').scrollIntoView({block:'center',behavior:'instant'});\r
  $('mg-first-skill').showModal();sfx('choir');return true;\r
 }\r
 function finishFirstSkill(){\r
  s.tutorialPaused=false;root.classList.remove('first-skill-tour');$('mg-skill-shade').hidden=true;\r
  root.querySelectorAll('.mg-work,.mg-profile,.mg-fever,.mg-footer').forEach(el=>el.inert=false);\r
  last=performance.now();\r
 }\r
 function startSearch(){\r
  if(window.HeavenNet?.active){window.HeavenNet.command({type:"search"});return;}\r
  const count=storageLimit()-s.book.length;\r
  if(!s.started||window.HeavenQA?.paused||s.finished||s.tutorialPaused||s.training||s.searching||s.jobs.some(j=>!j.auto)||count<=0)return;\r
  const plan=searchPlan();s.searching={...plan,left:plan.total};s.seekClock=0;qa('search_start',{...plan});\r
  $('mg-search-count').textContent=\`\${count}\uBA85 \uCC3E\uAE30 \xB7 \${s.searching.total.toFixed(1)}\uCD08\`;\r
  $('mg-search-progress').style.width='0%';$('mg-search').showModal();sfx('sheep');render();\r
 }\r
 function replenish(count){\r
  const amount=Math.min(count,storageLimit()-s.book.length);\r
  for(let i=0;i<amount;i++)s.book.push(s.cursor++);qa('roster_refill',{count:amount,automatic:!s.searching});\r
  renderList();\r
 }\r
 function tick(){\r
  const now=performance.now(),dt=Math.min(.25,(now-last)/1000);last=now;transmissionSound();\r
  if(window.HeavenNet?.active){if(officeAudioActive&&!s.finished&&!document.hidden&&!s.tutorialPaused&&!window.HeavenQA?.paused){moveBonus(dt);if(s.feverLeft>0){const beat=Math.floor(performance.now()/130);if(beat!==s.rushBeat){s.rushBeat=beat;sfx('rush-note',[784,1047,988,1319,1175,988,1568,1319][beat%8]);}}}return;}\r
  // Active-play clock: hidden tabs pause every system consistently.\r
  if(!s.started||s.finished||document.hidden||window.HeavenQA?.paused||s.tutorialPaused)return;\r
  s.elapsed+=dt;tickRush(dt);window.HeavenQA?.sample();if(s.elapsed>=s.duration){end();return;}\r
  if(s.feverLeft>0)s.feverLeft=Math.max(0,s.feverLeft-dt);\r
  if(s.searching){const done=[];s.jobs.filter(j=>j.auto).forEach(j=>{j.left-=dt;if(j.left<=0)done.push(j);});s.jobs=s.jobs.filter(j=>!done.includes(j));done.forEach(finishJob);tickAngels(dt);const t=s.searching;t.left-=dt;\r
   const spent=t.total-t.left;\r
   const beat=Math.floor(spent/.65);if(t.soundBeat!==beat){t.soundBeat=beat;sfx(beat>0&&beat%8===0?'sheep':'pastoral',[392,440,494,587,523,494,440,392][beat%8]);}\r
   const phase=spent<t.urgent?'\uAE34\uAE09 \uC7AC\uBAA8\uC9D1':spent<t.urgent+t.setup?'\uC678\uADFC \uC900\uBE44':\`\${t.count}\uBA85 \uCC3E\uAE30\`;\r
   $('mg-search-count').textContent=\`\${phase} \xB7 \${Math.max(0,t.left).toFixed(1)}\uCD08 \uB0A8\uC74C\`;\r
   $('mg-search-progress').style.width=\`\${Math.min(100,100*(1-t.left/t.total))}%\`;\r
   if(t.left<=0){replenish(t.count);s.searching=null;qa('search_complete');$('mg-search').close();sfx('delivered');message('\uC783\uC740 \uC591 \uCC3E\uAE30 \uC644\uB8CC. \uC8FC\uC18C\uB85D\uC774 \uBCF4\uCDA9\uB418\uC5C8\uC2B5\uB2C8\uB2E4.');}\r
   render();return;\r
  }\r
  if(s.training){const t=s.training;t.left-=dt;const beat=Math.floor((t.total-t.left)/.8);if(t.soundBeat!==beat){t.soundBeat=beat;sfx('training-step',[262,330,392,523,392,330][beat%6]);}$('mg-training-count').textContent=\`\${Math.ceil(Math.max(0,t.left))}\uCD08\`;$('mg-training-progress').style.width=\`\${100*(1-t.left/t.total)}%\`;$('mg-training-loss').textContent=\`\uD3EC\uAE30\uD55C \uADFC\uBB34 \uC2DC\uAC04 \${Math.floor(t.total-t.left)}\uCD08 \xB7 \uC740\uCD1D \${fmt(t.paid)} \uD22C\uC790\`;trainingFX(t);if(t.left<=0){const k=SKILLS.find(k=>k.id===t.id);s.training=null;$('mg-training').close();unlock(k);}}\r
  else {\r
   const completed=[];s.jobs.forEach(j=>{j.left-=dt;if(j.left<=0)completed.push(j);});s.jobs=s.jobs.filter(j=>j.left>0);completed.forEach(finishJob);\r
   if(checkFirstSkill()){render();return;}\r
   if(level('autoseek')&&s.book.length<storageLimit()){s.seekClock+=dt;if(s.seekClock>=seekTime()){const n=Math.floor(s.seekClock/seekTime());s.seekClock-=n*seekTime();replenish(n);}}else s.seekClock=0;\r
   tickAngels(dt);\r
  }render();\r
 }\r
\r
 function tickAngels(dt){\r
   if(level('auto')){s.autoClock+=dt;if(s.autoClock>=[0,5,2.5,1][level('auto')]){s.autoClock=0;\r
    const targets=Array.from({length:level('rapture')?capacity():1},()=>s.angelCursor--);\r
    if(targets.length){const job={id:++s.jobSerial,angel:(s.jobSerial%level('auto'))+1,recipients:[...targets],count:targets.length,auto:true,left:delay(),duration:delay()};qa('send',{jobId:job.id,recipientIds:job.recipients,count:targets.length,automatic:true});s.jobs.push(job);}\r
   }}\r
 }\r
 function renderAngels(){\r
  const dock=$('mg-angel-dock');if(!dock)return;\r
  if(dock.dataset.rank!==String(level('auto'))){dock.dataset.rank=String(level('auto'));dock.innerHTML=Array.from({length:level('auto')},(_,i)=>\`<section class="angel-terminal"><header>\u2726 ANGEL POST / \${i+1}</header><img src="Resources/HeavenComponents/icons/angel-wings.png" alt=""><b>\uB3C5\uB9BD \uBC1C\uC1A1\uC2E4 \${i+1}</b><small>\uCC9C\uC0AC \uC804\uC6A9 \uBA85\uB2E8 \xB7 \uB0B4 \uBA85\uB2E8 \uC18C\uBAA8 \uC5C6\uC74C</small><p data-angel-state="\${i+1}"></p><div class="angel-meter"><i data-angel-progress="\${i+1}"></i></div></section>\`).join('');}\r
  dock.querySelectorAll('[data-angel-state]').forEach(el=>{const j=s.jobs.find(j=>j.auto&&j.angel===Number(el.dataset.angelState));el.textContent=j?\`\u2709 \${j.count}\uBA85\uC5D0\uAC8C \uBCF4\uB0B4\uB294 \uC911\u2026\`:s.angelResults[el.dataset.angelState]||'\uCC9C\uAD6D \uD68C\uC120 \uB300\uAE30 \uC911\u2026';const bar=dock.querySelector(\`[data-angel-progress="\${el.dataset.angelState}"]\`);bar.style.width=\`\${j?100*(1-j.left/j.duration):s.autoClock/[0,5,2.5,1][level('auto')]*100}%\`;});\r
 }\r
 function rewardBlast(quantity,reward,automatic){\r
  if(automatic&&s.elapsed-(s.lastBlast||0)<.7)return;s.lastBlast=s.elapsed;\r
  const el=document.createElement('div');el.className='reward-blast';el.innerHTML=\`<span>\u2726 \u2727 \u2726</span><b>+\${fmt(quantity)} SOULS!</b><strong>+\${fmt(reward)} \uC740\uCD1D</strong>\`;root.append(el);setTimeout(()=>el.remove(),900);\r
  while(root.querySelectorAll('.reward-blast').length>3)root.querySelector('.reward-blast').remove();\r
 }\r
 function moveBonus(dt){\r
  const el=$('mg-runaway-bonus'),m=s.bonusMotion;if(!el||!m)return;\r
  const maxX=Math.max(0,innerWidth-(el.offsetWidth||175)),maxY=Math.max(0,innerHeight-(el.offsetHeight||120));\r
  if(!reduced){m.x+=m.vx*dt;m.y+=m.vy*dt;let hit=false;\r
   if(m.x<0||m.x>maxX){m.x=m.x<0?-m.x:2*maxX-m.x;m.vx=m.x<maxX/2?Math.abs(m.vx):-Math.abs(m.vx);hit=true;}\r
   if(m.y<0||m.y>maxY){m.y=m.y<0?-m.y:2*maxY-m.y;m.vy=m.y<maxY/2?Math.abs(m.vy):-Math.abs(m.vy);hit=true;}\r
   if(hit)m.bounces++;\r
  }\r
  m.x=Math.max(0,Math.min(maxX,m.x));m.y=Math.max(0,Math.min(maxY,m.y));\r
  el.style.left=m.x+'px';el.style.top=m.y+'px';el.style.setProperty?.('--bonus-bg',['#ffff00','#7cffff','#ff9de9','#aaff60','#ffbf70','#c7b7ff'][m.bounces%6]);el.dataset.bounces=String(m.bounces);\r
 }\r
 function tickRush(dt){\r
  s.bonusLeft=Math.max(0,s.bonusLeft-dt);\r
  if(s.feverLeft>0){const beat=Math.floor(s.elapsed/.13);if(beat!==s.rushBeat){s.rushBeat=beat;sfx('rush-note',[784,1047,988,1319,1175,988,1568,1319,880,1175,1047,1397,1319,1047,1760,1568][beat%16]);}}\r
  if(!s.training&&!s.searching&&!$('mg-tree').open){s.bonusClock+=dt;if(s.bonusClock>=35&&!s.bonusOffer){s.bonusClock=0;s.bonusOffer=6;s.bonusRound++;const el=document.createElement('button');el.id='mg-runaway-bonus';el.className='runaway-bonus';el.innerHTML=\`<small>\uCC9C\uAD6D \uAE34\uAE09 \uD2B9\uD61C!</small><b>\uC740\uCD1D \xD7\${s.bonusRound%3===0?3:2}</b><span>\uC7A1\uC73C\uBA74 8\uCD08! CLICK!!</span>\`;el.onclick=()=>{if(!s.bonusOffer||window.HeavenQA?.paused||s.finished||s.tutorialPaused||s.training||s.searching)return;s.bonusOffer=0;s.bonusLeft=8;s.bonusMult=s.bonusRound%3===0?3:2;qa('bonus_claim',{multiplier:s.bonusMult,seconds:8});el.remove();sfx('fever');emit(120,true);};root.append(el);s.bonusMotion={x:innerWidth*.3,y:innerHeight*.25,vx:Math.max(180,innerWidth*.3),vy:Math.max(140,innerHeight*.3),bounces:0};moveBonus(0);qa('bonus_offer',{seconds:6});}}\r
  if(s.bonusOffer){moveBonus(dt);s.bonusOffer=Math.max(0,s.bonusOffer-dt);if(!s.bonusOffer){$('mg-runaway-bonus')?.remove();qa('bonus_escape');}}\r
  root.classList.toggle('bonus-active',s.bonusLeft>0);\r
  const label=$('mg-bonus-clock');if(label){label.hidden=!s.bonusLeft;label.textContent=\`\u2726 \uC740\uCD1D \xD7\${s.bonusMult} \xB7 \${Math.ceil(s.bonusLeft)}\uCD08\${s.feverLeft?' / RUSH\uC640 \uC911\uCCA9!':''}\`;}\r
 }\r
\r
 function end(){qa('work_end');$('mg-runaway-bonus')?.remove();fxQueue=[];payout=null;if($('mg-payout').matches(':popover-open'))$('mg-payout').hidePopover();s.finished=true;transmissionSound();s.searching=null;s.jobs=[];clearInterval(timer);['mg-tree','mg-training','mg-search'].forEach(id=>$(id).close());$('mg-result-body').innerHTML=\`<strong>\${fmt(s.total)}</strong><p>\uC804\uB3C4 \uC2E4\uC801 \xB7 \uB204\uC801 \uC740\uCD1D \${fmt(s.earned)}</p><p>\${SKILLS.filter(k=>level(k.id)).map(k=>\`\${k.name} \${level(k.id)}\`).join(' \xB7 ')||'\uC624\uC9C1 \uC218\uC791\uC5C5\uC73C\uB85C \uC774\uB8EC \uC131\uACFC'}</p>\${s.training?'<p>\uD3C9\uAC00 \uC2DC\uAC04 \uB3C4\uCC29\uC73C\uB85C \uBBF8\uC644\uB8CC \uC218\uB828\uC740 \uBC18\uC601\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.</p>':''}\`;$('mg-result').showModal();render();if(window.HeavenFlow){$('mg-result').close();window.HeavenFlow.review({id:String(s.rngSeed),name:s.name,score:s.total,earned:s.earned,duration:s.duration});}}\r
 function burst(text){$('mg-burst').textContent=text;$('mg-burst').classList.remove('show');void $('mg-burst').offsetWidth;$('mg-burst').classList.add('show');}\r
 let soundTimes={},noiseBuffer,soundBus,sendVoice,soundMaster,officeAudioActive=true;\r
 function setAudioActive(active){officeAudioActive=!!active;if(!active&&audio){if(soundMaster){soundMaster.gain.cancelScheduledValues(audio.currentTime);soundMaster.gain.setValueAtTime(0,audio.currentTime);}if(sendVoice){try{sendVoice.o.stop();}catch{}sendVoice=null;}}}\r
\r
 function soundOutput(){if(!soundBus){soundBus=audio.createDynamicsCompressor();soundBus.threshold.value=-18;soundBus.ratio.value=6;soundMaster=audio.createGain();soundBus.connect(soundMaster);soundMaster.connect(audio.destination);}return soundBus;}\r
 function transmissionSound(){\r
  if(!audio)return;if(soundMaster)soundMaster.gain.setTargetAtTime(!officeAudioActive||s?.finished||document.hidden||window.HeavenQA?.paused?0:1,audio.currentTime,.015);const job=s?.jobs.find(j=>!j.auto)||s?.jobs[0];const on=officeAudioActive&&job&&s.started&&!s.finished&&!document.hidden&&!window.HeavenQA?.paused&&!s.tutorialPaused&&!s.training;\r
  if(!on){if(sendVoice){sendVoice.g.gain.setTargetAtTime(.0001,audio.currentTime,.025);sendVoice.o.stop(audio.currentTime+.15);sendVoice=null;}return;}\r
  if(!sendVoice){const o=audio.createOscillator(),g=audio.createGain();o.type='triangle';g.gain.value=0;o.connect(g);g.connect(soundOutput());o.start();sendVoice={o,g};}\r
  const progress=Math.max(0,Math.min(1,1-job.left/job.duration));sendVoice.o.frequency.setTargetAtTime(180+progress*progress*1600,audio.currentTime,.04);sendVoice.g.gain.setTargetAtTime(job.auto?.018:.035,audio.currentTime,.025);\r
 }\r
\r
 function sfx(kind,freq=660){\r
  if(!sound||!officeAudioActive||s?.finished||document.hidden||window.HeavenQA?.paused)return;\r
  const now=performance.now();if(now-(soundTimes[kind]||0)<(kind==='type'?38:kind==='delivered'?110:28))return;soundTimes[kind]=now;\r
  try{\r
   audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();\r
   const t=audio.currentTime;\r
   const note=(hz,dur=.08,offset=0,wave='sine',gain=.045,end=hz)=>{const o=audio.createOscillator(),g=audio.createGain();o.type=wave;o.frequency.setValueAtTime(hz,t+offset);o.frequency.exponentialRampToValueAtTime(Math.max(30,end),t+offset+dur);g.gain.setValueAtTime(.001,t+offset);g.gain.linearRampToValueAtTime(gain,t+offset+.004);g.gain.exponentialRampToValueAtTime(.001,t+offset+dur);o.connect(g);g.connect(soundOutput());o.start(t+offset);o.stop(t+offset+dur+.01);};\r
   const tap=(dur=.035,gain=.05,cutoff=1800)=>{if(!noiseBuffer){noiseBuffer=audio.createBuffer(1,audio.sampleRate*.3,audio.sampleRate);const d=noiseBuffer.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}const n=audio.createBufferSource(),g=audio.createGain(),filter=audio.createBiquadFilter();n.buffer=noiseBuffer;filter.type='lowpass';filter.frequency.value=cutoff;g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);n.connect(filter);filter.connect(g);g.connect(soundOutput());n.start(t);n.stop(t+dur);};\r
   if(kind==='rush-note'){note(freq,.105,0,'square',.028);note(freq/2,.1,0,'triangle',.035);tap(.018,.018,2400);}\r
   else if(kind==='choir'){\r
    // Layered vowel formants and a diffuse tail imitate an open 'ah' choir.\r
    const reverb=audio.createConvolver(),length=Math.floor(audio.sampleRate*2.6),impulse=audio.createBuffer(2,length,audio.sampleRate);\r
    for(let c=0;c<2;c++){const data=impulse.getChannelData(c);for(let i=0;i<length;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/length,3)*.24;}\r
    reverb.buffer=impulse;const wet=audio.createGain();wet.gain.value=.55;reverb.connect(wet);wet.connect(soundOutput());\r
    [130.81,196,261.63,329.63,392].forEach((hz,index)=>{\r
     const offset=index*.11,voice=audio.createOscillator(),envelope=audio.createGain(),vibrato=audio.createOscillator(),depth=audio.createGain();\r
     voice.type='sawtooth';voice.frequency.setValueAtTime(hz*.985,t+offset);voice.frequency.exponentialRampToValueAtTime(hz,t+offset+.6);voice.detune.value=(index%2?1:-1)*4;\r
     vibrato.frequency.value=4.5+index*.19;depth.gain.value=5;vibrato.connect(depth);depth.connect(voice.detune);\r
     envelope.gain.setValueAtTime(0,t+offset);envelope.gain.linearRampToValueAtTime(.038,t+offset+.65);envelope.gain.setValueAtTime(.032,t+2.1);envelope.gain.exponentialRampToValueAtTime(.0001,t+3.4);\r
     const filters=[[760,5,1],[1150,7,.55],[2700,9,.14]].map(([frequency,q,volume])=>{const f=audio.createBiquadFilter(),g=audio.createGain();f.type='bandpass';f.frequency.value=frequency;f.Q.value=q;g.gain.value=volume;voice.connect(f);f.connect(g);g.connect(envelope);return [f,g];});\r
     envelope.connect(soundOutput());envelope.connect(reverb);voice.start(t+offset);vibrato.start(t+offset);voice.stop(t+3.5);vibrato.stop(t+3.5);\r
     voice.onended=()=>{voice.disconnect();vibrato.disconnect();depth.disconnect();setTimeout(()=>{envelope.disconnect();filters.flat().forEach(n=>n.disconnect());},2800);};\r
    });setTimeout(()=>{reverb.disconnect();wet.disconnect();},6500);\r
   }\r
   else if(kind==='sheep'){\r
    const o=audio.createOscillator(),filter=audio.createBiquadFilter(),g=audio.createGain(),lfo=audio.createOscillator(),depth=audio.createGain();\r
    o.type='sawtooth';o.frequency.setValueAtTime(330,t);o.frequency.exponentialRampToValueAtTime(175,t+.62);filter.type='bandpass';filter.frequency.value=1250;filter.Q.value=2.5;\r
    lfo.frequency.value=13;depth.gain.value=32;lfo.connect(depth);depth.connect(o.frequency);\r
    g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.11,t+.07);g.gain.exponentialRampToValueAtTime(.001,t+.7);\r
    o.connect(filter);filter.connect(g);g.connect(soundOutput());o.start(t);lfo.start(t);o.stop(t+.75);lfo.stop(t+.75);o.onended=()=>[o,filter,g,lfo,depth].forEach(n=>n.disconnect());\r
   }\r
   else if(kind==='pastoral'){note(freq,.53,0,'sine',.045);note(freq/2,.45,0,'triangle',.025);note(freq*1.5,.37,.08,'sine',.012);}\r
   else if(kind==='training-start'){[262,330,392].forEach((f,i)=>note(f,.6,i*.12,'sine',.04));}\r
   else if(kind==='training-step'){note(freq,.5,0,'triangle',.025);note(freq*2,.35,.08,'sine',.02);}\r
   else if(kind==='type'){tap(.025,.035,1100+Math.random()*1700);note(180+Math.random()*100,.035,0,'triangle',.02,90);}\r
   else if(kind==='select'){tap(.03,.04);note(700,.075,0,'sine',.06,1050);}\r
   else if(kind==='open'){note(420,.07,0,'triangle',.04,630);note(840,.10,.055,'sine',.04);}\r
   else if(kind==='close'){note(520,.08,0,'triangle',.035,230);}\r
   else if(kind==='send'){tap(.19,.06,4500);note(240,.19,0,'sine',.045,1500);note(1100,.09,.15,'triangle',.025);}\r
   else if(kind==='delivered'){tap(.055,.04,4200);[784,988,1175,1568].forEach((f,i)=>{note(f,.27,i*.065,'sine',.065);note(f*2,.19,i*.065,'sine',.018);});note(196,.28,0,'triangle',.05);}\r
   else if(kind==='error'){[660,440,660].forEach((f,i)=>note(f,.12,i*.15,'square',.035));}\r
   else if(kind==='failure'){tap(.14,.07,1300);[330,247,165].forEach((f,i)=>note(f,.2,i*.12,'sawtooth',.035,f*.8));}\r
   else if(kind==='startup'){[523,659,784,1047,1319,1568].forEach((f,i)=>{note(f,.24,i*.075,'triangle',.07);note(f*2,.18,i*.075,'sine',.025);});[262,330,392,523].forEach(f=>note(f,.65,.48,'sine',.035));tap(.12,.07,6000);}\r
   else if(kind==='upgrade'){[523,784,1047,1568,2093].forEach((f,i)=>note(f,.3,i*.065,'triangle',.055));}\r
   else if(kind==='fever'){[784,1047,784,1319,1568].forEach((f,i)=>note(f,.19,i*.1,'square',.035));}\r
   else if(kind==='spark')note(freq,.12,0,'triangle',.025,freq*1.3);\r
   else{tap(.025,.035,1400);note(320,.045,0,'sine',.025,180);}\r
  }catch{}\r
 }\r
 document.addEventListener('visibilitychange',()=>transmissionSound());\r
 function tone(freq){sfx('spark',freq);}\r
 function inputWarning(title, detail){qa('input_error',{reason:title});\r
  root.querySelector('.mg-input-warning')?.remove();\r
  const dialog=document.createElement('dialog');dialog.className='mg-input-warning';dialog.setAttribute('aria-label','\uC804\uC1A1\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4');\r
  dialog.innerHTML='<div class="ad-window-title">Glory Mail \u2014 Message Check</div><div class="ad-input-page"><div class="ad-alert-heading"><i aria-hidden="true">!</i><h2>ACTION<br>REQUIRED</h2><i aria-hidden="true">!</i></div><div class="ad-input-subtitle">\uC7A0\uAE50! \uC544\uC9C1 \uBCF4\uB0BC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.</div><strong class="ad-error-reason"></strong><p class="ad-error-detail"></p><button class="ad-fix-button">\uC9C0\uAE08 \uC218\uC815\uD558\uAE30 <span>CLICK HERE!</span></button><small>\uC785\uB825\uD55C \uB0B4\uC6A9\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4.</small><div class="ad-bottom-slogan">CHECK YOUR MESSAGE!</div></div><div class="ad-window-status">\u2709 \uC804\uC1A1 \uBCF4\uB958 \xB7 GLORY MAIL 98</div>';\r
\r
  dialog.querySelector('strong').textContent=title;dialog.querySelector('p').textContent=detail;\r
  const close=()=>{dialog.close();dialog.remove();};dialog.querySelector('button').onclick=close;dialog.addEventListener('cancel',e=>{e.preventDefault();close();});root.append(dialog);dialog.showModal();sfx('error');\r
 }\r
 function showMailFailure(failed, passed){\r
  root.querySelector('.mg-failure-toast')?.remove();\r
  const toast=document.createElement('section');toast.className='mg-failure-toast';toast.setAttribute('role','alert');\r
  toast.innerHTML=\`<div class="ad-window-title">Heaven Post \u2014 Delivery Alert</div><div class="ad-failure-page"><div class="ad-failure-kicker">\uCC9C\uAD6D \uC6B0\uD3B8\uAD6D \uAE34\uAE09 \uC18D\uBCF4</div><h2>DELIVERY<br><em>FAILED!</em></h2><div class="ad-failure-strip">\${passed?'\uC77C\uBD80 \uBA54\uC77C\uC774 \uB3C4\uCC29\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4!':'\uB2F9\uC2E0\uC758 \uBA54\uC77C\uC774 \uB3C4\uCC29\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4!'}</div><div class="ad-delivery-count"><span class="ad-stop" aria-hidden="true">STOP<br>!</span><strong>\${fmt(failed)}\uAC74 \uC2E4\uD328\${passed?\`<small>\${fmt(passed)}\uAC74\uC740 \uBC30\uB2EC \uC644\uB8CC</small>\`:''}</strong><img src="Resources/HeavenComponents/icons/winged-mail.png" alt=""></div><p>\${level('retry')?'\uC790\uB3D9 \uC7AC\uC2DC\uB3C4 \uC911\uC785\uB2C8\uB2E4.<br>\uCC9C\uC0AC\uAC00 \uB2E4\uC2DC \uBC30\uB2EC\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4!':'\uC774\uBC88 \uC218\uC2E0\uC778\uB4E4\uC740 \uBA85\uB2E8\uC5D0\uC11C \uCC98\uB9AC\uB418\uC5C8\uC2B5\uB2C8\uB2E4.<br>\uC2E4\uD328\uD55C \uBA54\uC77C\uC5D0\uB294 \uBCF4\uC0C1\uC774 \uC9C0\uAE09\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.'}</p><div class="ad-failure-banner">\${level('retry')?'TRY AGAIN! \u21BB':'NO DELIVERY. NO GLORY.'}</div></div><div class="ad-window-status">\${level('retry')?'\uC7AC\uC5F0\uACB0 \uC911\u2026':'\uBC18\uC1A1 \uD1B5\uC9C0 \xB7 \uC7A0\uC2DC \uD6C4 \uC790\uB3D9\uC73C\uB85C \uB2EB\uD799\uB2C8\uB2E4.'}</div><div class="ad-expiry"><i style="animation-duration:\${level('retry')?1800:3600}ms"></i></div>\`;\r
\r
  root.append(toast);sfx('failure');\r
  setTimeout(()=>toast.remove(),level('retry')?1800:3600);\r
 }\r
 function collectGrace(reward){\r
  const wallet=$('mg-wallet'), source=$('mg-send'), r=wallet.getBoundingClientRect();\r
  const origin=source.getBoundingClientRect();\r
  const chip=document.createElement('div');chip.className='grace-pickup';chip.setAttribute('aria-hidden','true');\r
  chip.innerHTML=\`<img src="Resources/HeavenComponents/icons/coins.png" alt=""><b>+\${fmt(reward)}</b>\`;\r
  const x=origin.width&&origin.top>0?Math.min(innerWidth-110,origin.x+origin.width*.55):innerWidth*.55;\r
  const y=origin.width&&origin.top>0?Math.min(innerHeight-80,origin.y):innerHeight*.5;\r
  chip.style.left=x+'px';chip.style.top=y+'px';root.append(chip);\r
  while(root.querySelectorAll('.grace-pickup').length>8)root.querySelector('.grace-pickup').remove();\r
  const destinationX=Math.max(0,Math.min(innerWidth-80,r.x+24));\r
  const destinationY=Math.max(0,Math.min(innerHeight-50,r.y+16));\r
  const animation=chip.animate(reduced?[\r
   {opacity:1},{opacity:0}\r
  ]:[{transform:'translate(0,0) scale(.7)',opacity:0},{transform:'translate(0,-35px) scale(1.15)',opacity:1,offset:.2},{transform:'translate(0,-45px) scale(1)',opacity:1,offset:.48},{transform:\`translate(\${destinationX-x}px,\${destinationY-y}px) scale(.35)\`,opacity:.8}],{duration:reduced?550:1000,easing:'ease-in',fill:'forwards'});\r
  animation.onfinish=()=>{chip.remove();if(!wallet.isConnected)return;wallet.animate([{filter:'brightness(1)',transform:'scale(1)'},{filter:'brightness(1.35)',transform:'scale(1.045)'},{filter:'brightness(1)',transform:'scale(1)'}],{duration:reduced?0:260});};\r
 }\r
 function delivery(count,reward){\r
  // Visual variety must not consume the random sequence used for delivery success.\r
  const serial=s.deliverySerial=(s.deliverySerial||0)+1;\r
  const variants=[['dove','crown','\uBE44\uB458\uAE30 \uBD80\uC7A5\uB2D8 \uB0A9\uC2DC\uC624!','\uD2B9\uAE09 \uC2B9\uC9C4? \uC544\uB2C8, \uD2B9\uAE09 \uBC30\uC1A1!'],['winged-mail','trumpet','\uBD09\uD22C\uAC00 \uB098\uD314\uC744 \uBD84\uB2E4!','\uD55C \uD1B5 \uB354! \uD55C \uC601\uD63C \uB354!'],['trophy','angel-wings','\uC2E4\uC801\uC774 \uB0A0\uC544\uC624\uB978\uB2E4!','\uCD95\uD558\uD569\uB2C8\uB2E4! \uB2E4\uC74C \uC5C5\uBB34\uAC00 \uB3C4\uCC29\uD588\uC2B5\uB2C8\uB2E4.']];\r
  const [actor,hat,title,note]=variants[(serial-1)%variants.length];\r
  const existing=root.querySelectorAll('.mg-mail-parade');\r
  // Keep rapid automatic deliveries readable instead of stacking a wall of effects.\r
  if(existing.length>=2){const newest=existing[existing.length-1];newest.dataset.count=Number(newest.dataset.count)+count;newest.querySelector('.parade-count').textContent=fmt(Number(newest.dataset.count))+'\uD1B5 \uBC30\uB2EC \uC644\uB8CC!';return;}\r
  const parade=document.createElement('div');parade.className='mg-mail-parade parade-'+actor;parade.dataset.count=count;parade.setAttribute('aria-hidden','true');\r
  parade.style.top=(serial%2?48:65)+'%';\r
  parade.innerHTML=\`<div class="parade-trail">\u2726\u3000\u2727\u3000\u2726</div><div class="parade-mascot"><img class="parade-actor" src="Resources/HeavenComponents/icons/\${actor}.png" alt=""><img class="parade-hat" src="Resources/HeavenComponents/icons/\${hat}.png" alt=""></div><div class="parade-shout"><small>\${title}</small><b class="parade-count">\${fmt(count)}\uD1B5 \uBC30\uB2EC \uC644\uB8CC!</b><em>\${note}</em></div><span class="parade-stars">\u2727<br>\u2726</span>\`;\r
  root.append(parade);\r
  const distance=Math.min(innerWidth-30,650);\r
  const animation=parade.animate(reduced?[{opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.8},{opacity:0}]:[\r
   {transform:\`translate(-\${distance}px,25px) rotate(-9deg) scale(.7)\`,opacity:0},\r
   {transform:'translate(-50%,0) rotate(3deg) scale(1.06)',opacity:1,offset:.22},\r
   {transform:'translate(-48%,-12px) rotate(-2deg) scale(1)',opacity:1,offset:.7},\r
   {transform:\`translate(\${innerWidth/2+80}px,-65px) rotate(10deg) scale(.8)\`,opacity:0}\r
  ],{duration:reduced?1300:2700,easing:'ease-in-out',fill:'forwards'});\r
  animation.onfinish=()=>parade.remove();setTimeout(()=>parade.remove(),3000);\r
 }\r
\r
 function raiseFX(){const c=$('mail-fx');if(c.showPopover){if(c.matches(':popover-open'))c.hidePopover();c.showPopover();}}\r
 function celebrate(title,count,note,gold){\r
  const now=performance.now();\r
  if(now-lastFX<180&&!gold)return;\r
  lastFX=now;raiseFX();\r
  payout={start:now,end:now+1500,count,title};\r
  $('mg-payout-title').textContent=title;$('mg-payout-note').textContent=note;\r
  $('mg-payout').classList.toggle('big',!reduced&&(gold||count>=20));\r
  if(!$('mg-payout').matches(':popover-open'))$('mg-payout').showPopover();\r
  const hits=reduced?2:Math.min(16,4+Math.ceil(Math.log2(count+1))*2);\r
  for(let i=0;i<hits&&fxQueue.length<60;i++)fxQueue.push({at:now+i*55,n:reduced?2:10+Math.min(count,18),gold:gold||i%3===0,freq:330+[0,4,7,12,16,19][i%6]*35});\r
  if(!reduced){const w=root.querySelector('.mg-work');w.classList.remove('impact');void w.offsetWidth;w.classList.add('impact');}\r
  burst(title);\r
 }\r
 function trainingFX(t){\r
  const progress=1-t.left/t.total,stage=Math.min(3,Math.floor(progress*4));\r
  $('mg-training').dataset.stage=String(stage);\r
  const words=['CONNECT \xB7 \uCC9C\uAD6D \uD68C\uC120 \uC811\uC18D','DOWNLOAD \xB7 \uC740\uCD1D \uC218\uC2E0 \uC911','REACH!! \xB7 \uAC01\uC131 \uC784\uBC15','SUPER REACH!! \xB7 \uC124\uCE58 \uC644\uB8CC \uC9C1\uC804'];\r
  $('mg-training-phase').textContent=words[stage];\r
  const beat=Math.floor((t.total-t.left)*(reduced?2:5+stage*4));\r
  if(t.beat!==beat){t.beat=beat;const chars=['\u271F','\u2709','7','\u2726','\u2605'];$('mg-training').querySelectorAll('.mg-training-reels span').forEach((el,i)=>el.textContent=t.left<.7?'7':chars[(beat+i*2)%chars.length]);if(!reduced)emit(3+stage*2,stage>1);}\r
  const second=Math.ceil(t.left);if(t.second!==second){t.second=second;tone(330+stage*220);}\r
 }\r
 function emit(n,gold){if(reduced)n=Math.min(n,4);for(let i=0;i<n&&particles.length<420;i++)particles.push({x:innerWidth*(.2+Math.random()*.6),y:innerHeight*(.48+Math.random()*.15),vx:(Math.random()-.5)*1200,vy:-180-Math.random()*800,life:.7+Math.random(),age:0,gold});}\r
 let drawLast=0;\r
 function draw(now){\r
  if(!document.hidden){const ready=fxQueue.filter(e=>e.at<=now);fxQueue=fxQueue.filter(e=>e.at>now);ready.forEach(e=>{emit(e.n,e.gold);tone(e.freq);});}else{fxQueue=[];}\r
  if(payout){$('mg-payout-count').textContent=fmt(payout.count*Math.min(1,(now-payout.start)/550));if(now>=payout.end){$('mg-payout').hidePopover();payout=null;}}\r
  const c=$('mail-fx');if(!c)return;const ctx=c.getContext('2d');const dt=Math.min(.04,(now-drawLast)/1000||.016);drawLast=now;if(c.width!==innerWidth||c.height!==innerHeight){c.width=innerWidth;c.height=innerHeight;}ctx.clearRect(0,0,c.width,c.height);particles=particles.filter(p=>p.age<p.life);for(const p of particles){p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=400*dt;ctx.globalAlpha=1-p.age/p.life;ctx.fillStyle=p.gold?'#ffcb42':'#e9fbff';ctx.shadowColor=p.gold?'#ffad00':'#73aaff';ctx.shadowBlur=12;ctx.font=p.gold?'bold 30px Courier New':'bold 26px Courier New';ctx.fillText(p.gold?'\u2726':'\u2709',p.x,p.y);}ctx.globalAlpha=1;frame=requestAnimationFrame(draw);}\r
\r
 let onlineBook='',onlineSkill='',onlineEvent=0,onlineFirstHint=false;\r
 function applyOnline(snapshot,events){\r
  if(!root){start(snapshot.name,{remote:true,seed:snapshot.rngSeed});$('mg-intro').close();sfx('startup');}\r
  window.HeavenNet?.restoreMail();const previousSkills={...s.skills},windows={...s.windows},tabName=s.tab,selected=s.selected.filter(id=>snapshot.book.includes(id)),motion=s.bonusMotion;\r
  const tourActive=root.classList.contains('first-skill-tour');s={...snapshot,settledJobs:new Set(snapshot.settledJobs),windows,tab:tabName,selected,bonusMotion:motion};s.tutorialPaused=tourActive;\r
  if(s.skills.split&&!previousSkills.split){s.windows={list:true,mail:true};s.tab='mail';}\r
  if(s.skills.template&&!previousSkills.template)$('mg-body').value=BODY;\r
  const bookKey=JSON.stringify([s.book,s.skills,s.selected]);if(bookKey!==onlineBook){onlineBook=bookKey;renderList();}\r
  for(const e of events){if(e.seq<=onlineEvent)continue;onlineEvent=e.seq;\r
   if(e.type==='input_error'){window.HeavenNet?.rejectSend(e);inputWarning(e.reason,e.detail);}\r
   if(e.type==='send'){window.HeavenNet?.sent(e);s.selected=[];renderList();sfx('send');}\r
   if(e.type==='delivery'){if(e.passed){const quantity=e.passed*(e.automatic&&!level('rapture')?1:echo());collectGrace(e.reward);delivery(quantity,e.reward);rewardBlast(quantity,e.reward,e.automatic);emit(65,true);sfx('delivered');message(\`+\${quantity} \uC804\uB3C4 / +\${e.reward} \uC740\uCD1D\`);}else if(!e.automatic)showMailFailure(e.failed,0);if(!e.automatic){$('mg-delivery-summary').hidden=false;$('mg-delivery-summary').textContent=\`\uC131\uACF5 \${e.passed}\uBA85 / \uC2E4\uD328 \${e.failed}\uBA85\`;}}\r
   if(e.type==='skill_unlocked'){sfx('upgrade');if(e.skill==='template')$('mg-body').value=BODY;}\r
   if(e.type==='search_start')sfx('sheep');if(e.type==='bonus_claim'){sfx('fever');emit(120,true);}\r
  }\r
  const hasSkill=Object.values(s.skills).some(Boolean);\r
  if((hasSkill||s.finished)&&root.classList.contains('first-skill-tour')){$('mg-first-skill').close();finishFirstSkill();}\r
  if(!s.finished&&!hasSkill&&!root.classList.contains('first-skill-tour')&&!onlineFirstHint&&!s.training&&!s.searching&&!s.jobs.length&&SKILLS.some(k=>eligible(k)&&s.points>=cost(k))){s.tutorialSeen=false;onlineFirstHint=true;if($('mg-tree').open)$('mg-tree').close();checkFirstSkill();$('mg-first-skill').querySelector('.blessing-wire span').textContent='\uCCAB \uC2A4\uD0AC \uC548\uB0B4';$('mg-first-skill').querySelector('.blessing-clock').innerHTML='\uCCAB \uC2A4\uD0AC\uC744 \uBC30\uC6B0\uBA74 \uC5C5\uBB34\uB97C \uACC4\uC18D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.<br><b>\uBA40\uD2F0\uD50C\uB808\uC774\uC758 \uACF5\uC6A9 \uADFC\uBB34 \uC2DC\uAC04\uC740 \uACC4\uC18D \uD750\uB985\uB2C8\uB2E4.</b>';}\r
  if(s.searching){const t=s.searching;$('mg-search-count').textContent=\`\${t.count}\uBA85 \uCC3E\uAE30 \xB7 \${Math.max(0,t.left).toFixed(1)}\uCD08\`;$('mg-search-progress').style.width=\`\${100*(1-t.left/t.total)}%\`;if(!$('mg-search').open)$('mg-search').showModal();}else $('mg-search').close();\r
  if(s.training){const t=s.training;$('mg-tree').close();$('mg-training-name').textContent=SKILLS.find(k=>k.id===t.id).name;$('mg-training-count').textContent=\`\${Math.ceil(t.left)}\uCD08\`;$('mg-training-progress').style.width=\`\${100*(1-t.left/t.total)}%\`;if(!$('mg-training').open){$('mg-training').showModal();sfx('training-start');}}else $('mg-training').close();\r
  if(s.bonusOffer&&!$('mg-runaway-bonus')){const b=document.createElement('button');b.id='mg-runaway-bonus';b.className='runaway-bonus';b.innerHTML=\`<small>\uCC9C\uAD6D \uAE34\uAE09 \uD2B9\uD61C!</small><b>\uC740\uCD1D \xD7\${s.bonusRound%3===0?3:2}</b><span>\uC7A1\uC73C\uBA74 8\uCD08! CLICK!!</span>\`;b.onclick=()=>window.HeavenNet.command({type:'bonus'});root.append(b);s.bonusMotion={x:innerWidth*.3,y:innerHeight*.25,vx:innerWidth*.3,vy:innerHeight*.3,bounces:0};}else if(!s.bonusOffer)$('mg-runaway-bonus')?.remove();\r
  root.classList.toggle('bonus-active',s.bonusLeft>0);$('mg-bonus-clock').hidden=!s.bonusLeft;$('mg-bonus-clock').textContent=\`\u2726 \uC740\uCD1D \xD7\${s.bonusMult} \xB7 \${Math.ceil(s.bonusLeft)}\uCD08\`;render();\r
 }\r
 window.HeavenMail={start};\r
 if(window.HeavenMail)window.HeavenMail.setAudioActive=setAudioActive;\r
 if(window.HeavenMail)window.HeavenMail.applyOnline=applyOnline;\r
})();\r
\r
\r
` : f.get(k) || "";
      exports.writeFileSync = (k, v) => f.set(k, v);
      exports.renameSync = (k, v) => {
        f.set(v, f.get(k));
        f.delete(k);
      };
    }
  });

  // shim:path
  var require_path = __commonJS({
    "shim:path"(exports) {
      exports.join = (...a) => a.join("/");
      exports.resolve = exports.join;
      exports.extname = () => "";
    }
  });

  // tools/node_modules/@noble/hashes/crypto.js
  var require_crypto = __commonJS({
    "tools/node_modules/@noble/hashes/crypto.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.crypto = void 0;
      exports.crypto = typeof globalThis === "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
    }
  });

  // tools/node_modules/@noble/hashes/utils.js
  var require_utils = __commonJS({
    "tools/node_modules/@noble/hashes/utils.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.wrapXOFConstructorWithOpts = exports.wrapConstructorWithOpts = exports.wrapConstructor = exports.Hash = exports.nextTick = exports.swap32IfBE = exports.byteSwapIfBE = exports.swap8IfBE = exports.isLE = void 0;
      exports.isBytes = isBytes;
      exports.anumber = anumber;
      exports.abytes = abytes;
      exports.ahash = ahash;
      exports.aexists = aexists;
      exports.aoutput = aoutput;
      exports.u8 = u8;
      exports.u32 = u32;
      exports.clean = clean;
      exports.createView = createView;
      exports.rotr = rotr;
      exports.rotl = rotl;
      exports.byteSwap = byteSwap;
      exports.byteSwap32 = byteSwap32;
      exports.bytesToHex = bytesToHex;
      exports.hexToBytes = hexToBytes;
      exports.asyncLoop = asyncLoop;
      exports.utf8ToBytes = utf8ToBytes;
      exports.bytesToUtf8 = bytesToUtf8;
      exports.toBytes = toBytes;
      exports.kdfInputToBytes = kdfInputToBytes;
      exports.concatBytes = concatBytes;
      exports.checkOpts = checkOpts;
      exports.createHasher = createHasher;
      exports.createOptHasher = createOptHasher;
      exports.createXOFer = createXOFer;
      exports.randomBytes = randomBytes;
      var crypto_1 = require_crypto();
      function isBytes(a) {
        return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
      }
      function anumber(n) {
        if (!Number.isSafeInteger(n) || n < 0)
          throw new Error("positive integer expected, got " + n);
      }
      function abytes(b, ...lengths) {
        if (!isBytes(b))
          throw new Error("Uint8Array expected");
        if (lengths.length > 0 && !lengths.includes(b.length))
          throw new Error("Uint8Array expected of length " + lengths + ", got length=" + b.length);
      }
      function ahash(h) {
        if (typeof h !== "function" || typeof h.create !== "function")
          throw new Error("Hash should be wrapped by utils.createHasher");
        anumber(h.outputLen);
        anumber(h.blockLen);
      }
      function aexists(instance, checkFinished = true) {
        if (instance.destroyed)
          throw new Error("Hash instance has been destroyed");
        if (checkFinished && instance.finished)
          throw new Error("Hash#digest() has already been called");
      }
      function aoutput(out, instance) {
        abytes(out);
        const min = instance.outputLen;
        if (out.length < min) {
          throw new Error("digestInto() expects output buffer of length at least " + min);
        }
      }
      function u8(arr) {
        return new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength);
      }
      function u32(arr) {
        return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
      }
      function clean(...arrays) {
        for (let i = 0; i < arrays.length; i++) {
          arrays[i].fill(0);
        }
      }
      function createView(arr) {
        return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
      }
      function rotr(word, shift) {
        return word << 32 - shift | word >>> shift;
      }
      function rotl(word, shift) {
        return word << shift | word >>> 32 - shift >>> 0;
      }
      exports.isLE = (() => new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68)();
      function byteSwap(word) {
        return word << 24 & 4278190080 | word << 8 & 16711680 | word >>> 8 & 65280 | word >>> 24 & 255;
      }
      exports.swap8IfBE = exports.isLE ? (n) => n : (n) => byteSwap(n);
      exports.byteSwapIfBE = exports.swap8IfBE;
      function byteSwap32(arr) {
        for (let i = 0; i < arr.length; i++) {
          arr[i] = byteSwap(arr[i]);
        }
        return arr;
      }
      exports.swap32IfBE = exports.isLE ? (u) => u : byteSwap32;
      var hasHexBuiltin = /* @__PURE__ */ (() => (
        // @ts-ignore
        typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
      ))();
      var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
      function bytesToHex(bytes) {
        abytes(bytes);
        if (hasHexBuiltin)
          return bytes.toHex();
        let hex = "";
        for (let i = 0; i < bytes.length; i++) {
          hex += hexes[bytes[i]];
        }
        return hex;
      }
      var asciis = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
      function asciiToBase16(ch) {
        if (ch >= asciis._0 && ch <= asciis._9)
          return ch - asciis._0;
        if (ch >= asciis.A && ch <= asciis.F)
          return ch - (asciis.A - 10);
        if (ch >= asciis.a && ch <= asciis.f)
          return ch - (asciis.a - 10);
        return;
      }
      function hexToBytes(hex) {
        if (typeof hex !== "string")
          throw new Error("hex string expected, got " + typeof hex);
        if (hasHexBuiltin)
          return Uint8Array.fromHex(hex);
        const hl = hex.length;
        const al = hl / 2;
        if (hl % 2)
          throw new Error("hex string expected, got unpadded hex of length " + hl);
        const array = new Uint8Array(al);
        for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
          const n1 = asciiToBase16(hex.charCodeAt(hi));
          const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
          if (n1 === void 0 || n2 === void 0) {
            const char = hex[hi] + hex[hi + 1];
            throw new Error('hex string expected, got non-hex character "' + char + '" at index ' + hi);
          }
          array[ai] = n1 * 16 + n2;
        }
        return array;
      }
      var nextTick = async () => {
      };
      exports.nextTick = nextTick;
      async function asyncLoop(iters, tick, cb) {
        let ts = Date.now();
        for (let i = 0; i < iters; i++) {
          cb(i);
          const diff = Date.now() - ts;
          if (diff >= 0 && diff < tick)
            continue;
          await (0, exports.nextTick)();
          ts += diff;
        }
      }
      function utf8ToBytes(str) {
        if (typeof str !== "string")
          throw new Error("string expected");
        return new Uint8Array(new TextEncoder().encode(str));
      }
      function bytesToUtf8(bytes) {
        return new TextDecoder().decode(bytes);
      }
      function toBytes(data) {
        if (typeof data === "string")
          data = utf8ToBytes(data);
        abytes(data);
        return data;
      }
      function kdfInputToBytes(data) {
        if (typeof data === "string")
          data = utf8ToBytes(data);
        abytes(data);
        return data;
      }
      function concatBytes(...arrays) {
        let sum = 0;
        for (let i = 0; i < arrays.length; i++) {
          const a = arrays[i];
          abytes(a);
          sum += a.length;
        }
        const res = new Uint8Array(sum);
        for (let i = 0, pad = 0; i < arrays.length; i++) {
          const a = arrays[i];
          res.set(a, pad);
          pad += a.length;
        }
        return res;
      }
      function checkOpts(defaults, opts) {
        if (opts !== void 0 && {}.toString.call(opts) !== "[object Object]")
          throw new Error("options should be object or undefined");
        const merged = Object.assign(defaults, opts);
        return merged;
      }
      var Hash = class {
      };
      exports.Hash = Hash;
      function createHasher(hashCons) {
        const hashC = (msg) => hashCons().update(toBytes(msg)).digest();
        const tmp = hashCons();
        hashC.outputLen = tmp.outputLen;
        hashC.blockLen = tmp.blockLen;
        hashC.create = () => hashCons();
        return hashC;
      }
      function createOptHasher(hashCons) {
        const hashC = (msg, opts) => hashCons(opts).update(toBytes(msg)).digest();
        const tmp = hashCons({});
        hashC.outputLen = tmp.outputLen;
        hashC.blockLen = tmp.blockLen;
        hashC.create = (opts) => hashCons(opts);
        return hashC;
      }
      function createXOFer(hashCons) {
        const hashC = (msg, opts) => hashCons(opts).update(toBytes(msg)).digest();
        const tmp = hashCons({});
        hashC.outputLen = tmp.outputLen;
        hashC.blockLen = tmp.blockLen;
        hashC.create = (opts) => hashCons(opts);
        return hashC;
      }
      exports.wrapConstructor = createHasher;
      exports.wrapConstructorWithOpts = createOptHasher;
      exports.wrapXOFConstructorWithOpts = createXOFer;
      function randomBytes(bytesLength = 32) {
        if (crypto_1.crypto && typeof crypto_1.crypto.getRandomValues === "function") {
          return crypto_1.crypto.getRandomValues(new Uint8Array(bytesLength));
        }
        if (crypto_1.crypto && typeof crypto_1.crypto.randomBytes === "function") {
          return Uint8Array.from(crypto_1.crypto.randomBytes(bytesLength));
        }
        throw new Error("crypto.getRandomValues must be defined");
      }
    }
  });

  // tools/node_modules/@noble/hashes/_md.js
  var require_md = __commonJS({
    "tools/node_modules/@noble/hashes/_md.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.SHA512_IV = exports.SHA384_IV = exports.SHA224_IV = exports.SHA256_IV = exports.HashMD = void 0;
      exports.setBigUint64 = setBigUint64;
      exports.Chi = Chi;
      exports.Maj = Maj;
      var utils_ts_1 = require_utils();
      function setBigUint64(view, byteOffset, value, isLE) {
        if (typeof view.setBigUint64 === "function")
          return view.setBigUint64(byteOffset, value, isLE);
        const _32n = BigInt(32);
        const _u32_max = BigInt(4294967295);
        const wh = Number(value >> _32n & _u32_max);
        const wl = Number(value & _u32_max);
        const h = isLE ? 4 : 0;
        const l = isLE ? 0 : 4;
        view.setUint32(byteOffset + h, wh, isLE);
        view.setUint32(byteOffset + l, wl, isLE);
      }
      function Chi(a, b, c) {
        return a & b ^ ~a & c;
      }
      function Maj(a, b, c) {
        return a & b ^ a & c ^ b & c;
      }
      var HashMD = class extends utils_ts_1.Hash {
        constructor(blockLen, outputLen, padOffset, isLE) {
          super();
          this.finished = false;
          this.length = 0;
          this.pos = 0;
          this.destroyed = false;
          this.blockLen = blockLen;
          this.outputLen = outputLen;
          this.padOffset = padOffset;
          this.isLE = isLE;
          this.buffer = new Uint8Array(blockLen);
          this.view = (0, utils_ts_1.createView)(this.buffer);
        }
        update(data) {
          (0, utils_ts_1.aexists)(this);
          data = (0, utils_ts_1.toBytes)(data);
          (0, utils_ts_1.abytes)(data);
          const { view, buffer, blockLen } = this;
          const len = data.length;
          for (let pos = 0; pos < len; ) {
            const take = Math.min(blockLen - this.pos, len - pos);
            if (take === blockLen) {
              const dataView = (0, utils_ts_1.createView)(data);
              for (; blockLen <= len - pos; pos += blockLen)
                this.process(dataView, pos);
              continue;
            }
            buffer.set(data.subarray(pos, pos + take), this.pos);
            this.pos += take;
            pos += take;
            if (this.pos === blockLen) {
              this.process(view, 0);
              this.pos = 0;
            }
          }
          this.length += data.length;
          this.roundClean();
          return this;
        }
        digestInto(out) {
          (0, utils_ts_1.aexists)(this);
          (0, utils_ts_1.aoutput)(out, this);
          this.finished = true;
          const { buffer, view, blockLen, isLE } = this;
          let { pos } = this;
          buffer[pos++] = 128;
          (0, utils_ts_1.clean)(this.buffer.subarray(pos));
          if (this.padOffset > blockLen - pos) {
            this.process(view, 0);
            pos = 0;
          }
          for (let i = pos; i < blockLen; i++)
            buffer[i] = 0;
          setBigUint64(view, blockLen - 8, BigInt(this.length * 8), isLE);
          this.process(view, 0);
          const oview = (0, utils_ts_1.createView)(out);
          const len = this.outputLen;
          if (len % 4)
            throw new Error("_sha2: outputLen should be aligned to 32bit");
          const outLen = len / 4;
          const state = this.get();
          if (outLen > state.length)
            throw new Error("_sha2: outputLen bigger than state");
          for (let i = 0; i < outLen; i++)
            oview.setUint32(4 * i, state[i], isLE);
        }
        digest() {
          const { buffer, outputLen } = this;
          this.digestInto(buffer);
          const res = buffer.slice(0, outputLen);
          this.destroy();
          return res;
        }
        _cloneInto(to) {
          to || (to = new this.constructor());
          to.set(...this.get());
          const { blockLen, buffer, length, finished, destroyed, pos } = this;
          to.destroyed = destroyed;
          to.finished = finished;
          to.length = length;
          to.pos = pos;
          if (length % blockLen)
            to.buffer.set(buffer);
          return to;
        }
        clone() {
          return this._cloneInto();
        }
      };
      exports.HashMD = HashMD;
      exports.SHA256_IV = Uint32Array.from([
        1779033703,
        3144134277,
        1013904242,
        2773480762,
        1359893119,
        2600822924,
        528734635,
        1541459225
      ]);
      exports.SHA224_IV = Uint32Array.from([
        3238371032,
        914150663,
        812702999,
        4144912697,
        4290775857,
        1750603025,
        1694076839,
        3204075428
      ]);
      exports.SHA384_IV = Uint32Array.from([
        3418070365,
        3238371032,
        1654270250,
        914150663,
        2438529370,
        812702999,
        355462360,
        4144912697,
        1731405415,
        4290775857,
        2394180231,
        1750603025,
        3675008525,
        1694076839,
        1203062813,
        3204075428
      ]);
      exports.SHA512_IV = Uint32Array.from([
        1779033703,
        4089235720,
        3144134277,
        2227873595,
        1013904242,
        4271175723,
        2773480762,
        1595750129,
        1359893119,
        2917565137,
        2600822924,
        725511199,
        528734635,
        4215389547,
        1541459225,
        327033209
      ]);
    }
  });

  // tools/node_modules/@noble/hashes/_u64.js
  var require_u64 = __commonJS({
    "tools/node_modules/@noble/hashes/_u64.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.toBig = exports.shrSL = exports.shrSH = exports.rotrSL = exports.rotrSH = exports.rotrBL = exports.rotrBH = exports.rotr32L = exports.rotr32H = exports.rotlSL = exports.rotlSH = exports.rotlBL = exports.rotlBH = exports.add5L = exports.add5H = exports.add4L = exports.add4H = exports.add3L = exports.add3H = void 0;
      exports.add = add;
      exports.fromBig = fromBig;
      exports.split = split;
      var U32_MASK64 = /* @__PURE__ */ BigInt(2 ** 32 - 1);
      var _32n = /* @__PURE__ */ BigInt(32);
      function fromBig(n, le = false) {
        if (le)
          return { h: Number(n & U32_MASK64), l: Number(n >> _32n & U32_MASK64) };
        return { h: Number(n >> _32n & U32_MASK64) | 0, l: Number(n & U32_MASK64) | 0 };
      }
      function split(lst, le = false) {
        const len = lst.length;
        let Ah = new Uint32Array(len);
        let Al = new Uint32Array(len);
        for (let i = 0; i < len; i++) {
          const { h, l } = fromBig(lst[i], le);
          [Ah[i], Al[i]] = [h, l];
        }
        return [Ah, Al];
      }
      var toBig = (h, l) => BigInt(h >>> 0) << _32n | BigInt(l >>> 0);
      exports.toBig = toBig;
      var shrSH = (h, _l, s) => h >>> s;
      exports.shrSH = shrSH;
      var shrSL = (h, l, s) => h << 32 - s | l >>> s;
      exports.shrSL = shrSL;
      var rotrSH = (h, l, s) => h >>> s | l << 32 - s;
      exports.rotrSH = rotrSH;
      var rotrSL = (h, l, s) => h << 32 - s | l >>> s;
      exports.rotrSL = rotrSL;
      var rotrBH = (h, l, s) => h << 64 - s | l >>> s - 32;
      exports.rotrBH = rotrBH;
      var rotrBL = (h, l, s) => h >>> s - 32 | l << 64 - s;
      exports.rotrBL = rotrBL;
      var rotr32H = (_h, l) => l;
      exports.rotr32H = rotr32H;
      var rotr32L = (h, _l) => h;
      exports.rotr32L = rotr32L;
      var rotlSH = (h, l, s) => h << s | l >>> 32 - s;
      exports.rotlSH = rotlSH;
      var rotlSL = (h, l, s) => l << s | h >>> 32 - s;
      exports.rotlSL = rotlSL;
      var rotlBH = (h, l, s) => l << s - 32 | h >>> 64 - s;
      exports.rotlBH = rotlBH;
      var rotlBL = (h, l, s) => h << s - 32 | l >>> 64 - s;
      exports.rotlBL = rotlBL;
      function add(Ah, Al, Bh, Bl) {
        const l = (Al >>> 0) + (Bl >>> 0);
        return { h: Ah + Bh + (l / 2 ** 32 | 0) | 0, l: l | 0 };
      }
      var add3L = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
      exports.add3L = add3L;
      var add3H = (low, Ah, Bh, Ch) => Ah + Bh + Ch + (low / 2 ** 32 | 0) | 0;
      exports.add3H = add3H;
      var add4L = (Al, Bl, Cl, Dl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0);
      exports.add4L = add4L;
      var add4H = (low, Ah, Bh, Ch, Dh) => Ah + Bh + Ch + Dh + (low / 2 ** 32 | 0) | 0;
      exports.add4H = add4H;
      var add5L = (Al, Bl, Cl, Dl, El) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0) + (El >>> 0);
      exports.add5L = add5L;
      var add5H = (low, Ah, Bh, Ch, Dh, Eh) => Ah + Bh + Ch + Dh + Eh + (low / 2 ** 32 | 0) | 0;
      exports.add5H = add5H;
      var u64 = {
        fromBig,
        split,
        toBig,
        shrSH,
        shrSL,
        rotrSH,
        rotrSL,
        rotrBH,
        rotrBL,
        rotr32H,
        rotr32L,
        rotlSH,
        rotlSL,
        rotlBH,
        rotlBL,
        add,
        add3L,
        add3H,
        add4L,
        add4H,
        add5H,
        add5L
      };
      exports.default = u64;
    }
  });

  // tools/node_modules/@noble/hashes/sha2.js
  var require_sha2 = __commonJS({
    "tools/node_modules/@noble/hashes/sha2.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.sha512_224 = exports.sha512_256 = exports.sha384 = exports.sha512 = exports.sha224 = exports.sha256 = exports.SHA512_256 = exports.SHA512_224 = exports.SHA384 = exports.SHA512 = exports.SHA224 = exports.SHA256 = void 0;
      var _md_ts_1 = require_md();
      var u64 = require_u64();
      var utils_ts_1 = require_utils();
      var SHA256_K = /* @__PURE__ */ Uint32Array.from([
        1116352408,
        1899447441,
        3049323471,
        3921009573,
        961987163,
        1508970993,
        2453635748,
        2870763221,
        3624381080,
        310598401,
        607225278,
        1426881987,
        1925078388,
        2162078206,
        2614888103,
        3248222580,
        3835390401,
        4022224774,
        264347078,
        604807628,
        770255983,
        1249150122,
        1555081692,
        1996064986,
        2554220882,
        2821834349,
        2952996808,
        3210313671,
        3336571891,
        3584528711,
        113926993,
        338241895,
        666307205,
        773529912,
        1294757372,
        1396182291,
        1695183700,
        1986661051,
        2177026350,
        2456956037,
        2730485921,
        2820302411,
        3259730800,
        3345764771,
        3516065817,
        3600352804,
        4094571909,
        275423344,
        430227734,
        506948616,
        659060556,
        883997877,
        958139571,
        1322822218,
        1537002063,
        1747873779,
        1955562222,
        2024104815,
        2227730452,
        2361852424,
        2428436474,
        2756734187,
        3204031479,
        3329325298
      ]);
      var SHA256_W = /* @__PURE__ */ new Uint32Array(64);
      var SHA256 = class extends _md_ts_1.HashMD {
        constructor(outputLen = 32) {
          super(64, outputLen, 8, false);
          this.A = _md_ts_1.SHA256_IV[0] | 0;
          this.B = _md_ts_1.SHA256_IV[1] | 0;
          this.C = _md_ts_1.SHA256_IV[2] | 0;
          this.D = _md_ts_1.SHA256_IV[3] | 0;
          this.E = _md_ts_1.SHA256_IV[4] | 0;
          this.F = _md_ts_1.SHA256_IV[5] | 0;
          this.G = _md_ts_1.SHA256_IV[6] | 0;
          this.H = _md_ts_1.SHA256_IV[7] | 0;
        }
        get() {
          const { A, B, C, D, E, F, G, H } = this;
          return [A, B, C, D, E, F, G, H];
        }
        // prettier-ignore
        set(A, B, C, D, E, F, G, H) {
          this.A = A | 0;
          this.B = B | 0;
          this.C = C | 0;
          this.D = D | 0;
          this.E = E | 0;
          this.F = F | 0;
          this.G = G | 0;
          this.H = H | 0;
        }
        process(view, offset) {
          for (let i = 0; i < 16; i++, offset += 4)
            SHA256_W[i] = view.getUint32(offset, false);
          for (let i = 16; i < 64; i++) {
            const W15 = SHA256_W[i - 15];
            const W2 = SHA256_W[i - 2];
            const s0 = (0, utils_ts_1.rotr)(W15, 7) ^ (0, utils_ts_1.rotr)(W15, 18) ^ W15 >>> 3;
            const s1 = (0, utils_ts_1.rotr)(W2, 17) ^ (0, utils_ts_1.rotr)(W2, 19) ^ W2 >>> 10;
            SHA256_W[i] = s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16] | 0;
          }
          let { A, B, C, D, E, F, G, H } = this;
          for (let i = 0; i < 64; i++) {
            const sigma1 = (0, utils_ts_1.rotr)(E, 6) ^ (0, utils_ts_1.rotr)(E, 11) ^ (0, utils_ts_1.rotr)(E, 25);
            const T1 = H + sigma1 + (0, _md_ts_1.Chi)(E, F, G) + SHA256_K[i] + SHA256_W[i] | 0;
            const sigma0 = (0, utils_ts_1.rotr)(A, 2) ^ (0, utils_ts_1.rotr)(A, 13) ^ (0, utils_ts_1.rotr)(A, 22);
            const T2 = sigma0 + (0, _md_ts_1.Maj)(A, B, C) | 0;
            H = G;
            G = F;
            F = E;
            E = D + T1 | 0;
            D = C;
            C = B;
            B = A;
            A = T1 + T2 | 0;
          }
          A = A + this.A | 0;
          B = B + this.B | 0;
          C = C + this.C | 0;
          D = D + this.D | 0;
          E = E + this.E | 0;
          F = F + this.F | 0;
          G = G + this.G | 0;
          H = H + this.H | 0;
          this.set(A, B, C, D, E, F, G, H);
        }
        roundClean() {
          (0, utils_ts_1.clean)(SHA256_W);
        }
        destroy() {
          this.set(0, 0, 0, 0, 0, 0, 0, 0);
          (0, utils_ts_1.clean)(this.buffer);
        }
      };
      exports.SHA256 = SHA256;
      var SHA224 = class extends SHA256 {
        constructor() {
          super(28);
          this.A = _md_ts_1.SHA224_IV[0] | 0;
          this.B = _md_ts_1.SHA224_IV[1] | 0;
          this.C = _md_ts_1.SHA224_IV[2] | 0;
          this.D = _md_ts_1.SHA224_IV[3] | 0;
          this.E = _md_ts_1.SHA224_IV[4] | 0;
          this.F = _md_ts_1.SHA224_IV[5] | 0;
          this.G = _md_ts_1.SHA224_IV[6] | 0;
          this.H = _md_ts_1.SHA224_IV[7] | 0;
        }
      };
      exports.SHA224 = SHA224;
      var K512 = /* @__PURE__ */ (() => u64.split([
        "0x428a2f98d728ae22",
        "0x7137449123ef65cd",
        "0xb5c0fbcfec4d3b2f",
        "0xe9b5dba58189dbbc",
        "0x3956c25bf348b538",
        "0x59f111f1b605d019",
        "0x923f82a4af194f9b",
        "0xab1c5ed5da6d8118",
        "0xd807aa98a3030242",
        "0x12835b0145706fbe",
        "0x243185be4ee4b28c",
        "0x550c7dc3d5ffb4e2",
        "0x72be5d74f27b896f",
        "0x80deb1fe3b1696b1",
        "0x9bdc06a725c71235",
        "0xc19bf174cf692694",
        "0xe49b69c19ef14ad2",
        "0xefbe4786384f25e3",
        "0x0fc19dc68b8cd5b5",
        "0x240ca1cc77ac9c65",
        "0x2de92c6f592b0275",
        "0x4a7484aa6ea6e483",
        "0x5cb0a9dcbd41fbd4",
        "0x76f988da831153b5",
        "0x983e5152ee66dfab",
        "0xa831c66d2db43210",
        "0xb00327c898fb213f",
        "0xbf597fc7beef0ee4",
        "0xc6e00bf33da88fc2",
        "0xd5a79147930aa725",
        "0x06ca6351e003826f",
        "0x142929670a0e6e70",
        "0x27b70a8546d22ffc",
        "0x2e1b21385c26c926",
        "0x4d2c6dfc5ac42aed",
        "0x53380d139d95b3df",
        "0x650a73548baf63de",
        "0x766a0abb3c77b2a8",
        "0x81c2c92e47edaee6",
        "0x92722c851482353b",
        "0xa2bfe8a14cf10364",
        "0xa81a664bbc423001",
        "0xc24b8b70d0f89791",
        "0xc76c51a30654be30",
        "0xd192e819d6ef5218",
        "0xd69906245565a910",
        "0xf40e35855771202a",
        "0x106aa07032bbd1b8",
        "0x19a4c116b8d2d0c8",
        "0x1e376c085141ab53",
        "0x2748774cdf8eeb99",
        "0x34b0bcb5e19b48a8",
        "0x391c0cb3c5c95a63",
        "0x4ed8aa4ae3418acb",
        "0x5b9cca4f7763e373",
        "0x682e6ff3d6b2b8a3",
        "0x748f82ee5defb2fc",
        "0x78a5636f43172f60",
        "0x84c87814a1f0ab72",
        "0x8cc702081a6439ec",
        "0x90befffa23631e28",
        "0xa4506cebde82bde9",
        "0xbef9a3f7b2c67915",
        "0xc67178f2e372532b",
        "0xca273eceea26619c",
        "0xd186b8c721c0c207",
        "0xeada7dd6cde0eb1e",
        "0xf57d4f7fee6ed178",
        "0x06f067aa72176fba",
        "0x0a637dc5a2c898a6",
        "0x113f9804bef90dae",
        "0x1b710b35131c471b",
        "0x28db77f523047d84",
        "0x32caab7b40c72493",
        "0x3c9ebe0a15c9bebc",
        "0x431d67c49c100d4c",
        "0x4cc5d4becb3e42b6",
        "0x597f299cfc657e2a",
        "0x5fcb6fab3ad6faec",
        "0x6c44198c4a475817"
      ].map((n) => BigInt(n))))();
      var SHA512_Kh = /* @__PURE__ */ (() => K512[0])();
      var SHA512_Kl = /* @__PURE__ */ (() => K512[1])();
      var SHA512_W_H = /* @__PURE__ */ new Uint32Array(80);
      var SHA512_W_L = /* @__PURE__ */ new Uint32Array(80);
      var SHA512 = class extends _md_ts_1.HashMD {
        constructor(outputLen = 64) {
          super(128, outputLen, 16, false);
          this.Ah = _md_ts_1.SHA512_IV[0] | 0;
          this.Al = _md_ts_1.SHA512_IV[1] | 0;
          this.Bh = _md_ts_1.SHA512_IV[2] | 0;
          this.Bl = _md_ts_1.SHA512_IV[3] | 0;
          this.Ch = _md_ts_1.SHA512_IV[4] | 0;
          this.Cl = _md_ts_1.SHA512_IV[5] | 0;
          this.Dh = _md_ts_1.SHA512_IV[6] | 0;
          this.Dl = _md_ts_1.SHA512_IV[7] | 0;
          this.Eh = _md_ts_1.SHA512_IV[8] | 0;
          this.El = _md_ts_1.SHA512_IV[9] | 0;
          this.Fh = _md_ts_1.SHA512_IV[10] | 0;
          this.Fl = _md_ts_1.SHA512_IV[11] | 0;
          this.Gh = _md_ts_1.SHA512_IV[12] | 0;
          this.Gl = _md_ts_1.SHA512_IV[13] | 0;
          this.Hh = _md_ts_1.SHA512_IV[14] | 0;
          this.Hl = _md_ts_1.SHA512_IV[15] | 0;
        }
        // prettier-ignore
        get() {
          const { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
          return [Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl];
        }
        // prettier-ignore
        set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl) {
          this.Ah = Ah | 0;
          this.Al = Al | 0;
          this.Bh = Bh | 0;
          this.Bl = Bl | 0;
          this.Ch = Ch | 0;
          this.Cl = Cl | 0;
          this.Dh = Dh | 0;
          this.Dl = Dl | 0;
          this.Eh = Eh | 0;
          this.El = El | 0;
          this.Fh = Fh | 0;
          this.Fl = Fl | 0;
          this.Gh = Gh | 0;
          this.Gl = Gl | 0;
          this.Hh = Hh | 0;
          this.Hl = Hl | 0;
        }
        process(view, offset) {
          for (let i = 0; i < 16; i++, offset += 4) {
            SHA512_W_H[i] = view.getUint32(offset);
            SHA512_W_L[i] = view.getUint32(offset += 4);
          }
          for (let i = 16; i < 80; i++) {
            const W15h = SHA512_W_H[i - 15] | 0;
            const W15l = SHA512_W_L[i - 15] | 0;
            const s0h = u64.rotrSH(W15h, W15l, 1) ^ u64.rotrSH(W15h, W15l, 8) ^ u64.shrSH(W15h, W15l, 7);
            const s0l = u64.rotrSL(W15h, W15l, 1) ^ u64.rotrSL(W15h, W15l, 8) ^ u64.shrSL(W15h, W15l, 7);
            const W2h = SHA512_W_H[i - 2] | 0;
            const W2l = SHA512_W_L[i - 2] | 0;
            const s1h = u64.rotrSH(W2h, W2l, 19) ^ u64.rotrBH(W2h, W2l, 61) ^ u64.shrSH(W2h, W2l, 6);
            const s1l = u64.rotrSL(W2h, W2l, 19) ^ u64.rotrBL(W2h, W2l, 61) ^ u64.shrSL(W2h, W2l, 6);
            const SUMl = u64.add4L(s0l, s1l, SHA512_W_L[i - 7], SHA512_W_L[i - 16]);
            const SUMh = u64.add4H(SUMl, s0h, s1h, SHA512_W_H[i - 7], SHA512_W_H[i - 16]);
            SHA512_W_H[i] = SUMh | 0;
            SHA512_W_L[i] = SUMl | 0;
          }
          let { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
          for (let i = 0; i < 80; i++) {
            const sigma1h = u64.rotrSH(Eh, El, 14) ^ u64.rotrSH(Eh, El, 18) ^ u64.rotrBH(Eh, El, 41);
            const sigma1l = u64.rotrSL(Eh, El, 14) ^ u64.rotrSL(Eh, El, 18) ^ u64.rotrBL(Eh, El, 41);
            const CHIh = Eh & Fh ^ ~Eh & Gh;
            const CHIl = El & Fl ^ ~El & Gl;
            const T1ll = u64.add5L(Hl, sigma1l, CHIl, SHA512_Kl[i], SHA512_W_L[i]);
            const T1h = u64.add5H(T1ll, Hh, sigma1h, CHIh, SHA512_Kh[i], SHA512_W_H[i]);
            const T1l = T1ll | 0;
            const sigma0h = u64.rotrSH(Ah, Al, 28) ^ u64.rotrBH(Ah, Al, 34) ^ u64.rotrBH(Ah, Al, 39);
            const sigma0l = u64.rotrSL(Ah, Al, 28) ^ u64.rotrBL(Ah, Al, 34) ^ u64.rotrBL(Ah, Al, 39);
            const MAJh = Ah & Bh ^ Ah & Ch ^ Bh & Ch;
            const MAJl = Al & Bl ^ Al & Cl ^ Bl & Cl;
            Hh = Gh | 0;
            Hl = Gl | 0;
            Gh = Fh | 0;
            Gl = Fl | 0;
            Fh = Eh | 0;
            Fl = El | 0;
            ({ h: Eh, l: El } = u64.add(Dh | 0, Dl | 0, T1h | 0, T1l | 0));
            Dh = Ch | 0;
            Dl = Cl | 0;
            Ch = Bh | 0;
            Cl = Bl | 0;
            Bh = Ah | 0;
            Bl = Al | 0;
            const All = u64.add3L(T1l, sigma0l, MAJl);
            Ah = u64.add3H(All, T1h, sigma0h, MAJh);
            Al = All | 0;
          }
          ({ h: Ah, l: Al } = u64.add(this.Ah | 0, this.Al | 0, Ah | 0, Al | 0));
          ({ h: Bh, l: Bl } = u64.add(this.Bh | 0, this.Bl | 0, Bh | 0, Bl | 0));
          ({ h: Ch, l: Cl } = u64.add(this.Ch | 0, this.Cl | 0, Ch | 0, Cl | 0));
          ({ h: Dh, l: Dl } = u64.add(this.Dh | 0, this.Dl | 0, Dh | 0, Dl | 0));
          ({ h: Eh, l: El } = u64.add(this.Eh | 0, this.El | 0, Eh | 0, El | 0));
          ({ h: Fh, l: Fl } = u64.add(this.Fh | 0, this.Fl | 0, Fh | 0, Fl | 0));
          ({ h: Gh, l: Gl } = u64.add(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
          ({ h: Hh, l: Hl } = u64.add(this.Hh | 0, this.Hl | 0, Hh | 0, Hl | 0));
          this.set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl);
        }
        roundClean() {
          (0, utils_ts_1.clean)(SHA512_W_H, SHA512_W_L);
        }
        destroy() {
          (0, utils_ts_1.clean)(this.buffer);
          this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        }
      };
      exports.SHA512 = SHA512;
      var SHA384 = class extends SHA512 {
        constructor() {
          super(48);
          this.Ah = _md_ts_1.SHA384_IV[0] | 0;
          this.Al = _md_ts_1.SHA384_IV[1] | 0;
          this.Bh = _md_ts_1.SHA384_IV[2] | 0;
          this.Bl = _md_ts_1.SHA384_IV[3] | 0;
          this.Ch = _md_ts_1.SHA384_IV[4] | 0;
          this.Cl = _md_ts_1.SHA384_IV[5] | 0;
          this.Dh = _md_ts_1.SHA384_IV[6] | 0;
          this.Dl = _md_ts_1.SHA384_IV[7] | 0;
          this.Eh = _md_ts_1.SHA384_IV[8] | 0;
          this.El = _md_ts_1.SHA384_IV[9] | 0;
          this.Fh = _md_ts_1.SHA384_IV[10] | 0;
          this.Fl = _md_ts_1.SHA384_IV[11] | 0;
          this.Gh = _md_ts_1.SHA384_IV[12] | 0;
          this.Gl = _md_ts_1.SHA384_IV[13] | 0;
          this.Hh = _md_ts_1.SHA384_IV[14] | 0;
          this.Hl = _md_ts_1.SHA384_IV[15] | 0;
        }
      };
      exports.SHA384 = SHA384;
      var T224_IV = /* @__PURE__ */ Uint32Array.from([
        2352822216,
        424955298,
        1944164710,
        2312950998,
        502970286,
        855612546,
        1738396948,
        1479516111,
        258812777,
        2077511080,
        2011393907,
        79989058,
        1067287976,
        1780299464,
        286451373,
        2446758561
      ]);
      var T256_IV = /* @__PURE__ */ Uint32Array.from([
        573645204,
        4230739756,
        2673172387,
        3360449730,
        596883563,
        1867755857,
        2520282905,
        1497426621,
        2519219938,
        2827943907,
        3193839141,
        1401305490,
        721525244,
        746961066,
        246885852,
        2177182882
      ]);
      var SHA512_224 = class extends SHA512 {
        constructor() {
          super(28);
          this.Ah = T224_IV[0] | 0;
          this.Al = T224_IV[1] | 0;
          this.Bh = T224_IV[2] | 0;
          this.Bl = T224_IV[3] | 0;
          this.Ch = T224_IV[4] | 0;
          this.Cl = T224_IV[5] | 0;
          this.Dh = T224_IV[6] | 0;
          this.Dl = T224_IV[7] | 0;
          this.Eh = T224_IV[8] | 0;
          this.El = T224_IV[9] | 0;
          this.Fh = T224_IV[10] | 0;
          this.Fl = T224_IV[11] | 0;
          this.Gh = T224_IV[12] | 0;
          this.Gl = T224_IV[13] | 0;
          this.Hh = T224_IV[14] | 0;
          this.Hl = T224_IV[15] | 0;
        }
      };
      exports.SHA512_224 = SHA512_224;
      var SHA512_256 = class extends SHA512 {
        constructor() {
          super(32);
          this.Ah = T256_IV[0] | 0;
          this.Al = T256_IV[1] | 0;
          this.Bh = T256_IV[2] | 0;
          this.Bl = T256_IV[3] | 0;
          this.Ch = T256_IV[4] | 0;
          this.Cl = T256_IV[5] | 0;
          this.Dh = T256_IV[6] | 0;
          this.Dl = T256_IV[7] | 0;
          this.Eh = T256_IV[8] | 0;
          this.El = T256_IV[9] | 0;
          this.Fh = T256_IV[10] | 0;
          this.Fl = T256_IV[11] | 0;
          this.Gh = T256_IV[12] | 0;
          this.Gl = T256_IV[13] | 0;
          this.Hh = T256_IV[14] | 0;
          this.Hl = T256_IV[15] | 0;
        }
      };
      exports.SHA512_256 = SHA512_256;
      exports.sha256 = (0, utils_ts_1.createHasher)(() => new SHA256());
      exports.sha224 = (0, utils_ts_1.createHasher)(() => new SHA224());
      exports.sha512 = (0, utils_ts_1.createHasher)(() => new SHA512());
      exports.sha384 = (0, utils_ts_1.createHasher)(() => new SHA384());
      exports.sha512_256 = (0, utils_ts_1.createHasher)(() => new SHA512_256());
      exports.sha512_224 = (0, utils_ts_1.createHasher)(() => new SHA512_224());
    }
  });

  // tools/node_modules/@noble/hashes/sha256.js
  var require_sha256 = __commonJS({
    "tools/node_modules/@noble/hashes/sha256.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.sha224 = exports.SHA224 = exports.sha256 = exports.SHA256 = void 0;
      var sha2_ts_1 = require_sha2();
      exports.SHA256 = sha2_ts_1.SHA256;
      exports.sha256 = sha2_ts_1.sha256;
      exports.SHA224 = sha2_ts_1.SHA224;
      exports.sha224 = sha2_ts_1.sha224;
    }
  });

  // shim:crypto
  var require_crypto2 = __commonJS({
    "shim:crypto"(exports) {
      var { sha256 } = require_sha256();
      var hex = (a) => Array.from(a, (x) => x.toString(16).padStart(2, "0")).join("");
      exports.randomUUID = () => crypto.randomUUID();
      exports.randomInt = (a, b) => b ? a + Math.floor(Math.random() * (b - a)) : Math.floor(Math.random() * a);
      exports.randomBytes = (n) => {
        const a = crypto.getRandomValues(new Uint8Array(n));
        return { toString: () => hex(a) };
      };
      exports.createHash = () => ({ update: (x) => ({ digest: () => hex(sha256(String(x))) }) });
    }
  });

  // shim:vm
  var require_vm = __commonJS({
    "shim:vm"(exports) {
      exports.runInNewContext = (s, c = {}) => new Function(...Object.keys(c), s.startsWith("(") ? "return " + s : s)(...Object.values(c));
    }
  });

  // ../server/engine.cjs
  var require_engine = __commonJS({
    "../server/engine.cjs"(exports, module) {
      var fs = require_fs();
      var vm = require_vm();
      var path = require_path();
      var source = fs.readFileSync(path.join(__dirname, "../mail-game.js"), "utf8");
      module.exports = function create(name, seed, duration, restored) {
        let clock = 0;
        const nodes = /* @__PURE__ */ new Map(), events = [];
        const node = () => ({ value: "", open: false, textContent: "", innerHTML: "", style: { setProperty() {
        } }, dataset: {}, classList: { add() {
        }, remove() {
        }, toggle() {
        } }, children: [], querySelector: () => node(), querySelectorAll: () => [], append() {
        }, prepend() {
        }, remove() {
        }, showModal() {
          this.open = true;
        }, close() {
          this.open = false;
        }, matches: () => false, setAttribute() {
        }, getBoundingClientRect: () => ({ width: 180, height: 90 }) });
        const el = (id) => {
          if (!nodes.has(id)) nodes.set(id, node());
          return nodes.get(id);
        };
        const context = { console, performance: { now: () => clock }, matchMedia: () => ({ matches: true }), document: { hidden: false, getElementById: el, createElement: node, addEventListener() {
        } }, window: { HeavenQA: { sample() {
        }, event(type, data) {
          events.push({ type, ...data });
        } } }, clearInterval() {
        }, setTimeout() {
        }, innerWidth: 1280, innerHeight: 720 };
        const init = source.match(/s=\{name,.*?\};/)[0];
        const api = `window.core={init(name,seed,duration,restored){const options={seed};${init}s.rngState=seed;s.duration=duration;s.started=true;s.tutorialSeen=true;root=document.createElement('div');if(restored){Object.assign(s,restored);s.settledJobs=new Set(restored.settledJobs);}render=renderList=updateTree=message=sfx=transmissionSound=emit=celebrate=delivery=collectGrace=burst=trainingFX=raiseFX=showMailFailure=rewardBlast=tone=()=>{};checkFirstSkill=()=>false;inputWarning=(reason,detail)=>{qa('input_error',{reason,detail});};end=()=>{s.finished=true;s.jobs=[];qa('work_end');};last=performance.now();},tick(){tick()},stop(){s.finished=true;s.jobs=[];s.searching=null;s.training=null;},snapshot(){return {...s,settledJobs:[...s.settledJobs]}},command(a){if(s.finished)return;if(a.type==='send'){$('mg-tree').close();$('mg-address').value=String(a.address||'').slice(0,10000);$('mg-body').value=String(a.body||'').slice(0,2000);send();}else if(a.type==='learn'){const k=SKILLS.find(k=>k.id===a.skill);if(k)learn(k);}else if(a.type==='search'){$('mg-tree').close();startSearch();}else if(a.type==='cancelTraining'&&s.training){const refund=Math.floor(s.training.paid/2);s.points+=refund;s.training=null;qa('training_cancel',{refund});}else if(a.type==='bonus'&&s.bonusOffer&&!s.training&&!s.searching){s.bonusOffer=0;s.bonusLeft=8;s.bonusMult=s.bonusRound%3===0?3:2;qa('bonus_claim',{multiplier:s.bonusMult});}else if(a.type==='tree_open'){$('mg-tree').showModal();}else if(a.type==='tree_close'){$('mg-tree').close();}},skills:SKILLS};`;
        vm.runInNewContext(source.replace("window.HeavenMail={start};", api), context, { timeout: 1e3 });
        const core = context.window.core;
        core.init(name, seed, duration, restored);
        return { stop: () => core.stop(), step(dt) {
          clock += dt * 1e3;
          core.tick();
        }, command: (a) => core.command(a), snapshot: () => JSON.parse(JSON.stringify(core.snapshot())), drain: () => events.splice(0) };
      };
    }
  });

  // shim:child_process
  var require_child_process = __commonJS({
    "shim:child_process"(exports, module) {
      module.exports = {};
    }
  });

  // ../planning-schema.js
  var require_planning_schema = __commonJS({
    "../planning-schema.js"(exports, module) {
      (() => {
        const schema = { version: 1, fields: [
          { id: "title", label: "\uC0AC\uC5C5\uBA85", max: 120, min: 5, example: "\uCD08\uAE30 \uC5C5\uBB34 \uC801\uC751 \uC9C0\uC6D0 \uBC0F \uB2E8\uACC4\uBCC4 \uC131\uACFC\uBCF4\uC0C1 \uAC1C\uC120 \uACC4\uD68D" },
          { id: "summary", label: "1. \uCD94\uC9C4 \uBAA9\uC801 \uBC0F \uC694\uC57D", max: 600, min: 40, example: "\uCD08\uBC18 \uC218\uC791\uC5C5\uC73C\uB85C \uC778\uD55C \uC774\uD0C8\uC744 \uC904\uC774\uACE0, \uCCAB \uC2A4\uD0AC \uC2B5\uB4DD\uAE4C\uC9C0\uC758 \uC2DC\uAC04\uC744 \uB2E8\uCD95\uD55C\uB2E4. \uC774\uD6C4 \uBCF4\uC0C1\uC740 \uB2E8\uACC4\uBCC4\uB85C \uC870\uC815\uD558\uC5EC \uD6C4\uBC18 \uC804\uB7B5 \uC120\uD0DD\uC744 \uC720\uC9C0\uD55C\uB2E4." },
          { id: "problem", label: "2. \uD604\uD669 \uBC0F \uBB38\uC81C\uC810", max: 1200, min: 60, example: "\uC9C1\uC811 \uD50C\uB808\uC774\uC5D0\uC11C \uC8FC\uC18C\uC640 \uBCF8\uBB38\uC744 \uBC18\uBCF5 \uC785\uB825\uD558\uB294 \uB370 \uC2DC\uAC04\uC774 \uC18C\uC694\uB418\uC5C8\uB2E4. \uC5B4\uB290 \uC2DC\uC810\uC5D0 \uB9C9\uD614\uB294\uC9C0, \uC0AC\uC6A9\uD55C \uC2A4\uD0AC\uACFC \uAD00\uCC30\uD55C \uC218\uCE58\uB97C \uAE30\uC7AC\uD55C\uB2E4. \uCD94\uCE21\uACFC \uC2E4\uC81C \uAD00\uCC30\uC744 \uAD6C\uBD84\uD55C\uB2E4." },
          { id: "proposal", label: "3. \uC138\uBD80 \uAC1C\uC120 \uB0B4\uC6A9", max: 2400, min: 100, example: "\uC608\uC2DC A: \uCCAB \uC131\uACF5 \uBCF4\uC0C1\uC740 \uB298\uB9AC\uB418 \uBC18\uBCF5 \uC9C0\uAE09\uD558\uC9C0 \uC54A\uB294\uB2E4. \uC608\uC2DC B: \uC8FC\uC18C \uBCF5\uC0AC \uC2A4\uD0AC\uC758 \uAC00\uACA9\uC744 \uB0AE\uCD94\uACE0 \uC0C1\uC704 \uC790\uB3D9\uD654\uB294 \uBE44\uC2F8\uAC8C \uC720\uC9C0\uD55C\uB2E4. \uC608\uC2DC C: \uB0A8\uC740 \uC218\uC2E0\uC778 \uC218\uC5D0 \uB530\uB77C \uC7AC\uBAA8\uC9D1 \uC548\uB0B4\uB97C \uBC14\uAFBC\uB2E4. \uC774 \uC911 \uD558\uB098\uB97C \uACE0\uB974\uACE0 \uC870\uAC74\xB7\uC218\uCE58\xB7\uC608\uC678\uB97C \uAD6C\uCCB4\uD654\uD55C\uB2E4." },
          { id: "execution", label: "4. \uCD94\uC9C4 \uC808\uCC28 \uBC0F \uB2F4\uB2F9", max: 1400, min: 60, example: "1\uB2E8\uACC4: \uAE30\uC874 \uBC29\uC2DD\uC73C\uB85C 5\uBD84 \uD50C\uB808\uC774. 2\uB2E8\uACC4: \uAC1C\uC120\uC548\uC744 \uC801\uC6A9\uD55C 5\uBD84 \uD50C\uB808\uC774. 3\uB2E8\uACC4: \uAC19\uC740 \uC219\uB828\uB3C4\uC758 \uCC38\uAC00\uC790\uB07C\uB9AC \uACB0\uACFC \uBE44\uAD50. \uB204\uAC00 \uC5B4\uB5A4 \uD654\uBA74\uC5D0\uC11C \uBB34\uC5C7\uC744 \uAD6C\uD604\xB7\uD655\uC778\uD560\uC9C0 \uC801\uB294\uB2E4." },
          { id: "resources", label: "5. \uC18C\uC694 \uC790\uC6D0 \uBC0F \uBE44\uC6A9 \uC0B0\uCD9C", max: 600, min: 30, example: "\uCD94\uAC00 \uC740\uCD1D \uC9C0\uAE09\uB7C9, \uBCC0\uACBD\uD560 \uC2A4\uD0AC \uAC00\uACA9, \uAD6C\uD604\uD560 UI, \uAC1C\uBC1C\xB7\uAC80\uC99D \uC791\uC5C5\uC744 \uAD6C\uBD84\uD55C\uB2E4. \uBE44\uC6A9\uC774 \uC5C6\uB2E4\uACE0 \uC8FC\uC7A5\uD560 \uACBD\uC6B0 \uADF8 \uADFC\uAC70\uB97C \uC801\uB294\uB2E4." },
          { id: "expected", label: "6. \uAE30\uB300\uD6A8\uACFC \uBC0F \uC0B0\uCD9C \uADFC\uAC70", max: 1200, min: 60, example: "\uCCAB \uC2A4\uD0AC \uC2B5\uB4DD \uC2DC\uAC04, 5\uBD84\uAC04 \uC804\uB3C4 \uC2E4\uC801, \uC7AC\uBAA8\uC9D1 \uB300\uAE30 \uC2DC\uAC04\uC744 \uC9C0\uD45C\uB85C \uC0BC\uB294\uB2E4. \uC608: \uCCAB \uC2B5\uB4DD \uC2DC\uAC04\uC744 30\uCD08\uC5D0\uC11C 20\uCD08\uB85C \uB2E8\uCD95\uD558\uB294 \uAC83\uC744 \uBAA9\uD45C\uB85C \uD55C\uB2E4. \uC774 \uC218\uCE58\uAC00 \uAD00\uCC30\uAC12\uC778\uC9C0 \uBAA9\uD45C\uAC12\uC778\uC9C0 \uBA85\uC2DC\uD55C\uB2E4." },
          { id: "measurement", label: "7. \uC131\uACFC \uCE21\uC815 \uBC0F \uAC80\uC99D \uACC4\uD68D", max: 1e3, min: 40, example: "\uC2E0\uADDC \uCC38\uAC00\uC790\uC640 \uC219\uB828\uC790\uB97C \uAD6C\uBD84\uD574 \uBE44\uAD50\uD55C\uB2E4. \uD3C9\uADE0\uBFD0 \uC544\uB2C8\uB77C \uD558\uC704 \uCC38\uAC00\uC790\uC758 \uC2E4\uC801\uACFC \uC120\uD0DD\uD55C \uC2A4\uD0AC \uACBD\uB85C\uB3C4 \uD655\uC778\uD55C\uB2E4. \uC131\uACF5 \uAE30\uC900\uACFC \uAE30\uC874 \uBC29\uC2DD\uC73C\uB85C \uB418\uB3CC\uB9B4 \uAE30\uC900\uC744 \uC801\uB294\uB2E4." },
          { id: "risks", label: "8. \uBD80\uC791\uC6A9 \uBC0F \uBCF4\uC644 \uB300\uCC45", max: 1e3, min: 40, example: "\uBCF4\uC0C1\uC774 \uCEE4\uC838 \uD55C \uACBD\uB85C\uB9CC \uC720\uB9AC\uD574\uC9C8 \uC218 \uC788\uB2E4. \uCD08\uBC18 \uC9C0\uC6D0\uC740 1\uD68C\uB85C \uC81C\uD55C\uD558\uACE0, \uC790\uB3D9\uD654\uC640 \uC218\uC791\uC5C5 \uACBD\uB85C\uC758 \uC2E4\uC801 \uACA9\uCC28\uB97C \uD568\uAED8 \uD655\uC778\uD55C\uB2E4. \uCD94\uAC00 \uB178\uB3D9\uC774\uB098 \uD53C\uB85C\uAC00 \uB204\uAD6C\uC5D0\uAC8C \uC0DD\uAE30\uB294\uC9C0\uB3C4 \uC801\uB294\uB2E4." }
        ], maxChars: 12e3, maxBytes: 65536, maxReports: 500, maxStorageBytes: 20971520, rubric: [["feasibility", "\uC2E4\uD589 \uAC00\uB2A5\uC131", 25], ["balance", "\uAC8C\uC784 \uADE0\uD615\uACFC \uC120\uD0DD\uC758 \uB2E4\uC591\uC131", 20], ["evidence", "\uAD00\uCC30 \uADFC\uAC70\uC640 \uB17C\uB9AC", 20], ["motivation", "\uB3D9\uAE30\uBD80\uC5EC \uC124\uACC4", 15], ["measurement", "\uAC80\uC99D \uACC4\uD68D", 10], ["clarity", "\uBB38\uC11C\uC758 \uAD6C\uCCB4\uC131\uACFC \uC77C\uAD00\uC131", 10]] };
        if (typeof module !== "undefined") module.exports = schema;
        else window.PlanningSchema = schema;
      })();
    }
  });

  // ../server/planning.cjs
  var require_planning = __commonJS({
    "../server/planning.cjs"(exports, module) {
      "use strict";
      var fs = require_fs();
      var path = require_path();
      var crypto2 = require_crypto2();
      var { fork } = require_child_process();
      var vm = require_vm();
      var schema = require_planning_schema();
      var DEFAULT_PROMPT = fs.readFileSync(path.join(__dirname, "planning-prompt.txt"), "utf8");
      var source = fs.readFileSync(path.join(__dirname, "../mail-game.js"), "utf8");
      var skills = vm.runInNewContext("(" + source.match(/const SKILLS = (\[[\s\S]*?\n \]);/)[1] + ")");
      var MODEL = "gemini-3.8-flash";
      var uid = () => crypto2.randomUUID();
      module.exports = function planning({ dataDir, getRoom, fetchImpl = fetch, simulateImpl }) {
        const dir = path.join(dataDir, "planning"), reportsDir = path.join(dir, "reports");
        fs.mkdirSync(reportsDir, { recursive: true });
        const storeFile = path.join(dir, "index.json"), settingsFile = path.join(dir, "gemini.json"), keyFile = path.join(dir, "key.bin");
        const read = (file, fallback) => fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : fallback;
        const write = (file, value) => {
          fs.writeFileSync(file + ".tmp", JSON.stringify(value), { mode: 384 });
          fs.renameSync(file + ".tmp", file);
        };
        let store = read(storeFile, { current: null, sessions: [] }), settings = read(settingsFile, { model: MODEL, prompt: DEFAULT_PROMPT }), busy = false, activeAbort = null, sinceSave = 0;
        if (!fs.existsSync(keyFile)) fs.writeFileSync(keyFile, crypto2.randomBytes(32), { mode: 384 });
        const master = fs.readFileSync(keyFile);
        function encrypt(key) {
          const iv = crypto2.randomBytes(12), c = crypto2.createCipheriv("aes-256-gcm", master, iv);
          return { iv: iv.toString("base64"), tag: /* @__PURE__ */ (() => {
            return "";
          })(), data: "", ...(() => {
            const data = Buffer.concat([c.update(key, "utf8"), c.final()]);
            return { tag: c.getAuthTag().toString("base64"), data: data.toString("base64") };
          })() };
        }
        function apiKey() {
          if (!settings.key) return null;
          const d = crypto2.createDecipheriv("aes-256-gcm", master, Buffer.from(settings.key.iv, "base64"));
          d.setAuthTag(Buffer.from(settings.key.tag, "base64"));
          return Buffer.concat([d.update(Buffer.from(settings.key.data, "base64")), d.final()]).toString("utf8");
        }
        const save = () => write(storeFile, store), current = () => store.sessions.find((s) => s.id === store.current), reportPath = (id) => path.join(reportsDir, id + ".json");
        for (const s of store.sessions) if (s.review === "reviewing") {
          s.review = "error";
          s.error = "\uC11C\uBC84\uAC00 \uC7AC\uC2DC\uC791\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uAD00\uB9AC\uC790\uAC00 \uC2EC\uC0AC\uB97C \uB2E4\uC2DC \uC2E4\uD589\uD558\uC138\uC694.";
        }
        save();
        function usage() {
          const list = store.sessions.flatMap((s) => s.reports);
          return { reports: list.length, bytes: list.reduce((a, r) => a + r.bytes, 0), maxReports: schema.maxReports, maxBytes: schema.maxStorageBytes };
        }
        function start(duration) {
          const room = getRoom(), members = room.players.filter((p) => p.scene === "planning");
          if (!members.length) return null;
          if (store.sessions.length >= 500) throw Error("\uC9C0\uB09C \uD68C\uCC28\uB97C \uC815\uB9AC\uD55C \uB4A4 \uC0C8 \uAE30\uD68D\uC744 \uC2DC\uC791\uD558\uC138\uC694.");
          const old = current();
          if (old && old.status === "writing") throw Error("\uC774\uBBF8 \uBCF4\uACE0\uC11C\uB97C \uC791\uC131 \uC911\uC785\uB2C8\uB2E4.");
          duration = Number(duration || room.planningDuration || 420);
          if (![300, 420, 600].includes(duration)) throw Error("\uAE30\uD68D \uC2DC\uAC04\uC740 5\uBD84, 7\uBD84, 10\uBD84 \uC911 \uC120\uD0DD\uD558\uC138\uC694.");
          const u = usage();
          if (u.reports + members.length > schema.maxReports || u.bytes + members.length * schema.maxBytes > schema.maxStorageBytes) throw Error("\uBCF4\uAD00\uD568\uC774 \uAC00\uB4DD \uCC3C\uC2B5\uB2C8\uB2E4. \uC9C0\uB09C \uD68C\uCC28 \uBCF4\uACE0\uC11C\uB97C \uC815\uB9AC\uD558\uC138\uC694.");
          const s = { id: uid(), round: room.round, gameDuration: room.duration, createdAt: (/* @__PURE__ */ new Date()).toISOString(), status: "writing", review: "waiting", duration, elapsed: 0, members: members.map((p) => ({ id: p.id, name: p.name })), drafts: {}, reports: [], result: null, error: null };
          store.sessions.push(s);
          store.current = s.id;
          save();
          return s.id;
        }
        function detach() {
          const s = current();
          if (s) {
            if (s.status === "writing") {
              for (const m of s.members) if (s.drafts[m.id]?.data && !own(s, m)) putReport(s, m, s.drafts[m.id].data, true);
              s.drafts = {};
              s.status = "cancelled";
              s.review = "cancelled";
            } else if (s.review === "reviewing") {
              s.review = "cancelled";
              s.reviewId = null;
            }
          }
          if (activeAbort) {
            activeAbort.abort();
            activeAbort = null;
          }
          busy = false;
          store.current = null;
          save();
        }
        function syncMembers() {
          const s = current();
          if (!s || s.status !== "writing") return;
          const room = getRoom(), activeIds = new Set(room.players.filter((p) => p.scene === "planning").map((p) => p.id));
          let changed = false;
          for (const m of [...s.members]) {
            if (!activeIds.has(m.id)) {
              s.members = s.members.filter((x) => x.id !== m.id);
              delete s.drafts[m.id];
              const idx = s.reports.findIndex((r) => r.playerId === m.id);
              if (idx >= 0) {
                const [removed] = s.reports.splice(idx, 1);
                try {
                  fs.unlinkSync(reportPath(removed.id));
                } catch {
                }
              }
              changed = true;
            }
          }
          for (const p of room.players) {
            if (p.scene === "planning" && !s.members.some((m) => m.id === p.id)) {
              const u = usage();
              if (u.reports + s.members.length + 1 <= schema.maxReports && u.bytes + (s.members.length + 1) * schema.maxBytes <= schema.maxStorageBytes) {
                s.members.push({ id: p.id, name: p.name });
                changed = true;
              }
            }
          }
          if (changed) {
            if (!s.members.length) {
              s.status = "cancelled";
              s.review = "cancelled";
              save();
            } else {
              save();
              closeIfComplete(s);
            }
          }
        }
        function normalize(data) {
          const out = {};
          for (const f of schema.fields) {
            out[f.id] = String(data[f.id] || "").trim();
            if (out[f.id].length > f.max) throw Error(f.label + " \uAE00\uC790 \uC218\uB97C \uC904\uC5EC\uC8FC\uC138\uC694.");
          }
          out.inputMode = data.inputMode === "external" || !data.inputMode && data.external ? "external" : "direct";
          out.external = out.inputMode === "external" ? String(data.external || "").trim() : "";
          if (out.inputMode === "external") {
            for (const f of schema.fields) out[f.id] = "";
            out.title = (out.external.split(/\r?\n/).find((line) => line.trim()) || "\uC678\uBD80 \uC791\uC131 \uBCF4\uACE0\uC11C").replace(/^(사업명|제목)\s*[:：]\s*/, "").trim().slice(0, 120) || "\uC678\uBD80 \uC791\uC131 \uBCF4\uACE0\uC11C";
          }
          if (out.external.length > 1e4) throw Error("\uC678\uBD80 \uC791\uC131\uBCF8\uC740 10,000\uC790 \uC774\uB0B4\uB85C \uC81C\uCD9C\uD558\uC138\uC694.");
          out.simSkill = skills.some((k) => k.id === data.simSkill) ? data.simSkill : "";
          out.simPercent = out.simSkill ? Number(data.simPercent) : 100;
          if (!Number.isInteger(out.simPercent) || out.simPercent < 50 || out.simPercent > 150) {
            out.simSkill = "";
            out.simPercent = 100;
          }
          out.confirmed = !!data.confirmed;
          const all = schema.fields.map((f) => out[f.id]).join("") + out.external;
          if (all.length > schema.maxChars || Buffer.byteLength(JSON.stringify(out)) > schema.maxBytes - 4e3) throw Error("\uBCF4\uACE0\uC11C\uB294 \uCD1D 12,000\uC790, 64KB \uC774\uB0B4\uC785\uB2C8\uB2E4.");
          return out;
        }
        function invalid(data) {
          return data.confirmed ? [] : ["\uC870\uC9C1 \uB0B4 \uC5C5\uBB34 \uC801\uC6A9 \uBC0F \uC7AC\uC0AC\uC6A9 \uB3D9\uC758 \uD56D\uBAA9\uC744 \uCCB4\uD06C\uD574\uC57C \uC81C\uCD9C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."];
        }
        function requireMember(p) {
          const s = current();
          if (!s || !s.members.some((m) => m.id === p.id)) throw Error("\uC774\uBC88 \uAE30\uD68D\uC2E4 \uCC38\uAC00\uC790\uAC00 \uC544\uB2D9\uB2C8\uB2E4.");
          return s;
        }
        function own(s, p) {
          return s.reports.find((r) => r.playerId === p.id);
        }
        function putReport(s, p, data, automatic) {
          const prior = own(s, p);
          if (prior) return prior;
          const problems = invalid(data), r = { id: uid(), sessionId: s.id, round: s.round, playerId: p.id, author: p.name, submittedAt: (/* @__PURE__ */ new Date()).toISOString(), automatic, eligible: !problems.length, problems, data };
          const bytes = Buffer.byteLength(JSON.stringify(r)), u = usage();
          if (bytes > schema.maxBytes || u.reports >= schema.maxReports || u.bytes + bytes > schema.maxStorageBytes) throw Error("\uBCF4\uACE0\uC11C \uBCF4\uAD00 \uC6A9\uB7C9\uC774 \uBD80\uC871\uD569\uB2C8\uB2E4. \uAD00\uB9AC\uC790\uC5D0\uAC8C \uC54C\uB824\uC8FC\uC138\uC694.");
          write(reportPath(r.id), r);
          const meta = { id: r.id, playerId: p.id, author: p.name, title: data.title || "\uC81C\uBAA9 \uBBF8\uAE30\uC7AC", bytes, eligible: r.eligible, automatic, submittedAt: r.submittedAt };
          s.reports.push(meta);
          delete s.drafts[p.id];
          return meta;
        }
        function closeIfComplete(s) {
          if (s.reports.length >= s.members.length) {
            s.status = "closed";
            s.review = s.reports.some((r) => r.eligible) ? "ready" : "empty";
            save();
            kick();
          }
        }
        function draft(p, b) {
          const s = requireMember(p);
          if (s.id !== b.sessionId) throw Error("\uBCF4\uACE0\uC11C \uC791\uC131 \uD68C\uCC28\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
          if (own(s, p)) return { submitted: true };
          if (s.status !== "writing" || p.scene !== "planning" || getRoom().paused) throw Error("\uD604\uC7AC \uBCF4\uACE0\uC11C\uB97C \uC800\uC7A5\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.");
          const old = s.drafts[p.id], data = normalize(b.data || {});
          if (Number(b.revision) !== (old?.revision || 0)) {
            if (old && JSON.stringify(old.data) === JSON.stringify(data)) return { revision: old.revision };
            throw Error("\uCD5C\uC2E0 \uC791\uC131\uBCF8\uC744 \uB2E4\uC2DC \uBD88\uB7EC\uC640 \uC8FC\uC138\uC694. \uB2E4\uB978 \uC800\uC7A5 \uC694\uCCAD\uC774 \uBA3C\uC800 \uCC98\uB9AC\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
          }
          s.drafts[p.id] = { revision: (old?.revision || 0) + 1, data, savedAt: (/* @__PURE__ */ new Date()).toISOString() };
          save();
          return { revision: s.drafts[p.id].revision };
        }
        function submit(p, b) {
          const s = requireMember(p);
          if (s.id !== b.sessionId) throw Error("\uBCF4\uACE0\uC11C \uC791\uC131 \uD68C\uCC28\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
          if (own(s, p)) return { submitted: true, reportId: own(s, p).id };
          if (s.status !== "writing" || p.scene !== "planning" || getRoom().paused) throw Error("\uC81C\uCD9C \uC2DC\uAC04\uC774 \uB05D\uB0AC\uAC70\uB098 \uC77C\uC2DC\uC815\uC9C0 \uC911\uC785\uB2C8\uB2E4.");
          const data = normalize(b.data || {}), errors = invalid(data);
          if (errors.length) throw Error(errors.join("\n"));
          const r = putReport(s, p, data, false);
          save();
          closeIfComplete(s);
          return { submitted: true, reportId: r.id };
        }
        function tick(dt, paused) {
          const s = current();
          if (!s || paused) return;
          if (s.result && !s.result.routed) {
            const winner = s.reports.find((r) => r.id === s.result.winner.reportId);
            if (winner) {
              s.result.winner.playerId = winner.playerId;
              for (const p of getRoom().players) if (s.members.some((m) => m.id === p.id)) p.scene = p.id === winner.playerId ? "planning" : "hell";
              s.result.routed = true;
              save();
              return true;
            }
          }
          if (s.status !== "writing") return;
          s.elapsed = Math.min(s.duration, s.elapsed + dt);
          sinceSave += dt;
          if (sinceSave >= 5) {
            sinceSave = 0;
            save();
          }
        }
        function view(p) {
          const s = current();
          if (!s || !s.members.some((m) => m.id === p.id)) return null;
          const r = own(s, p);
          return { id: s.id, status: s.status, duration: s.duration, elapsed: s.elapsed, submitted: !!r, eligible: r?.eligible, automatic: r?.automatic, submittedCount: s.reports.length, participantCount: s.members.length, review: s.review, result: s.result, error: s.review === "error" ? "\uC2EC\uC0AC\uAC00 \uC644\uB8CC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uAD00\uB9AC\uC790\uC5D0\uAC8C \uC7AC\uC2DC\uB3C4\uB97C \uC694\uCCAD\uD558\uC138\uC694." : null };
        }
        function getDraft(p) {
          const s = requireMember(p), r = own(s, p);
          return { sessionId: s.id, revision: s.drafts[p.id]?.revision || 0, data: r ? read(reportPath(r.id), {}).data : s.drafts[p.id]?.data || normalize({ confirmed: true }), submitted: !!r, skills: skills.map((k) => ({ id: k.id, name: k.name, prices: k.prices })) };
        }
        function adminView() {
          return { current: current() || null, sessions: store.sessions.map(({ drafts, ...s }) => s), usage: usage(), connection: { configured: !!settings.key, model: settings.model, last4: settings.last4 || "", prompt: settings.prompt, connectedAt: settings.connectedAt || null }, rubric: schema.rubric };
        }
        function report(id) {
          const meta = store.sessions.flatMap((s) => s.reports).find((r) => r.id === id);
          if (!meta) throw Error("\uBCF4\uACE0\uC11C\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.");
          return read(reportPath(id), null);
        }
        function clearArchive() {
          const keep = store.current;
          for (const s of store.sessions.filter((s2) => s2.id !== keep)) {
            if (s.review === "reviewing") throw Error("\uC2EC\uC0AC \uC911\uC778 \uD68C\uCC28\uB294 \uC0AD\uC81C\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.");
            for (const r of s.reports) fs.unlinkSync(reportPath(r.id));
          }
          store.sessions = store.sessions.filter((s) => s.id === keep);
          save();
        }
        async function configure(b) {
          if (b.disconnect) {
            delete settings.key;
            delete settings.last4;
            write(settingsFile, settings);
            return;
          }
          const model = String(b.model || settings.model);
          if (!/^gemini-[a-z0-9.-]{1,80}$/.test(model)) throw Error("Gemini \uBAA8\uB378 \uC774\uB984\uC744 \uD655\uC778\uD558\uC138\uC694.");
          const key = String(b.apiKey || "").trim() || apiKey();
          if (!key) throw Error("Gemini API \uD0A4\uB97C \uC785\uB825\uD558\uC138\uC694.");
          if (key.length > 256) throw Error("API \uD0A4\uB97C \uD655\uC778\uD558\uC138\uC694.");
          const response = await fetchImpl("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model), { headers: { "x-goog-api-key": key }, signal: AbortSignal.timeout(15e3) });
          if (!response.ok) throw Error("Gemini \uC5F0\uACB0 \uD655\uC778 \uC2E4\uD328 (" + response.status + "). \uD0A4\xB7\uBAA8\uB378\xB7API \uC0AC\uC6A9 \uAD8C\uD55C\uC744 \uD655\uC778\uD558\uC138\uC694.");
          const info = await response.json();
          if (!info.supportedGenerationMethods?.includes("generateContent")) throw Error("\uC774 \uBAA8\uB378\uC740 \uBCF4\uACE0\uC11C \uC2EC\uC0AC API\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");
          const prompt = String(b.prompt || DEFAULT_PROMPT).trim();
          if (prompt.length < 100 || prompt.length > 12e3) throw Error("\uC2EC\uC0AC \uC9C0\uCE68\uC740 100~12,000\uC790\uB85C \uC791\uC131\uD558\uC138\uC694.");
          settings = { model, prompt, key: encrypt(key), last4: key.slice(-4), connectedAt: (/* @__PURE__ */ new Date()).toISOString() };
          write(settingsFile, settings);
          kick();
        }
        async function simulate(reports) {
          if (!reports.some((r) => r.data.simSkill)) return reports.map((r) => ({ id: r.id, simulation: null }));
          if (simulateImpl) return simulateImpl(reports);
          return new Promise((resolve) => {
            const child = fork(path.join(__dirname, "planning-sim.cjs"), [], { stdio: ["ignore", "ignore", "ignore", "ipc"] });
            const timer = setTimeout(() => {
              child.kill();
              resolve(reports.map((r) => ({ id: r.id, simulation: null, warning: "\uBE44\uAD50 \uACC4\uC0B0 \uC2DC\uAC04 \uCD08\uACFC. \uC815\uC131 \uD3C9\uAC00\uB9CC \uC218\uD589\uD569\uB2C8\uB2E4." })));
            }, 9e4);
            child.once("message", (m) => {
              clearTimeout(timer);
              resolve(m.ok ? m.results : reports.map((r) => ({ id: r.id, simulation: null, warning: "\uBE44\uAD50 \uACC4\uC0B0 \uC2E4\uD328. \uC815\uC131 \uD3C9\uAC00\uB9CC \uC218\uD589\uD569\uB2C8\uB2E4." })));
            });
            child.once("error", () => {
              clearTimeout(timer);
              resolve([]);
            });
            child.once("exit", () => {
              clearTimeout(timer);
              resolve([]);
            });
            child.send(reports.map((r) => ({ id: r.id, simSkill: r.data.simSkill, simPercent: r.data.simPercent })));
          });
        }
        function kick() {
        }
        async function judge() {
          const s = current();
          if (!s || s.status !== "closed") throw Error("\uC804\uC6D0 \uC81C\uCD9C \uB610\uB294 \uC791\uC131 \uB9C8\uAC10 \uD6C4 \uC2EC\uC0AC\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");
          if (busy || s.review === "reviewing") throw Error("\uC774\uBBF8 \uC2EC\uC0AC \uC911\uC785\uB2C8\uB2E4.");
          if (s.result) throw Error("\uC774\uBBF8 \uC2EC\uC0AC \uACB0\uACFC\uAC00 \uBC1C\uD45C\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
          if (!settings.key) throw Error("Gemini \uC5F0\uACB0\uC744 \uBA3C\uC800 \uC800\uC7A5\uD558\uC138\uC694.");
          const list = s.reports.filter((r) => r.eligible).map((r) => report(r.id)).sort((a, b) => a.id.localeCompare(b.id));
          if (!list.length) {
            s.review = "empty";
            save();
            return;
          }
          busy = true;
          const abortCtrl = new AbortController();
          activeAbort = abortCtrl;
          s.review = "reviewing";
          s.error = null;
          const reviewId = s.reviewId = uid(), model = settings.model, prompt = settings.prompt, key = apiKey();
          save();
          try {
            const sims = await simulate(list);
            if (s.reviewId !== reviewId) return;
            const items = list.map((r, i) => ({ reportId: "R" + String(i + 1).padStart(2, "0"), data: r.data, simulation: sims.find((x) => x.id === r.id)?.simulation || null, simulationWarning: sims.find((x) => x.id === r.id)?.warning || null }));
            const properties = Object.fromEntries(schema.rubric.map(([name, , max]) => [name, { type: "integer", minimum: 0, maximum: max }]));
            const payload = { systemInstruction: { parts: [{ text: prompt + "\n\uC5C4\uACA9\uD55C \uC99D\uAC70 \uAE30\uBC18 \uC0C1\uB300\uD3C9\uAC00: \uAC01 \uBCF4\uACE0\uC11C\uC5D0 \uC2E4\uC81C \uC791\uC131\uB41C \uB0B4\uC6A9\uB9CC \uD3C9\uAC00\uD558\uC2ED\uC2DC\uC624. \uBE48\uCE78\xB7\uC81C\uBAA9\uBFD0\uC778 \uBCF4\uACE0\uC11C\xB7\uBB34\uAD00\uD55C \uAE00\xB7\uAC19\uC740 \uBB38\uC7A5\uC758 \uBC18\uBCF5\uC5D0\uB294 \uB192\uC740 \uC810\uC218\uB97C \uC8FC\uC9C0 \uB9C8\uC2ED\uC2DC\uC624. \uC791\uC131 \uC608\uC2DC\uB97C \uCD94\uC815\uD558\uC5EC \uCC44\uC6CC \uD3C9\uAC00\uD558\uC9C0 \uB9C8\uC2ED\uC2DC\uC624. \uAD6C\uCCB4\uC801 \uBB38\uC81C, \uC2E4\uD589 \uBC29\uBC95, \uC790\uC6D0, \uAE30\uB300\uD6A8\uACFC \uADFC\uAC70, \uAC80\uC99D\uACC4\uD68D\uC774 \uC5C6\uC73C\uBA74 \uD574\uB2F9 \uD56D\uBAA9\uC740 0\uC810\uC785\uB2C8\uB2E4. \uC11C\uB85C \uB2E4\uB978 \uB0B4\uC6A9\uC5D0 \uAD00\uD589\uC801\uC73C\uB85C \uAC19\uC740 \uC810\uC218\uB97C \uC8FC\uC9C0 \uB9C8\uC2ED\uC2DC\uC624. \uC2E4\uC81C \uD6A8\uACFC\uAC00 \uAC80\uC99D\uB41C \uAC83\uCC98\uB7FC \uD45C\uD604\uD558\uC9C0 \uB9C8\uC2ED\uC2DC\uC624." }] }, contents: [{ role: "user", parts: [{ text: JSON.stringify({ game: { durationSeconds: s.gameDuration || 300, initialRoster: 10, baseReward: 10, successRate: 0.78, firstThreeGuaranteed: true, sendSeconds: 3.2, search: "\uC900\uBE44 2\uCD08 + \uBE48\uC790\uB9AC\uB2F9 0.5\uCD08; \uC794\uC5EC 20%/10%/0\uBA85\uC77C \uB54C 1/2/4\uCD08 \uCD94\uAC00", rush: "\uC131\uACF5\uC73C\uB85C \uCDA9\uC804; 12\uCD08 \uB3D9\uC548 \uC740\uCD1D 3\uBC30", exclusive: ["transfer", "batch"], skills: skills.map(({ id, name, prices, req, anyReq, desc }) => ({ id, name, prices, req, anyReq, desc })) }, reports: items }) }] }], generationConfig: { temperature: 0.2, maxOutputTokens: 12e3, responseMimeType: "application/json", responseJsonSchema: { type: "object", properties: { evaluations: { type: "array", items: { type: "object", properties: { reportId: { type: "string", enum: items.map((i) => i.reportId) }, scores: { type: "object", properties, required: Object.keys(properties), additionalProperties: false }, reason: { type: "string" } }, required: ["reportId", "scores", "reason"], additionalProperties: false } } }, required: ["evaluations"], additionalProperties: false } } };
            const res = await fetchImpl("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent", { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body: JSON.stringify(payload), signal: AbortSignal.any([abortCtrl.signal, AbortSignal.timeout(9e4)]) });
            if (!res.ok) throw Error("Gemini \uC2EC\uC0AC \uC694\uCCAD \uC2E4\uD328 (" + res.status + "). \uC0AC\uC6A9\uB7C9\xB7\uACB0\uC81C\xB7\uBAA8\uB378 \uC124\uC815\uC744 \uD655\uC778\uD558\uC138\uC694.");
            const response = await res.json(), text = response.candidates?.[0]?.content?.parts?.filter((p) => !p.thought).map((p) => p.text || "").join("");
            let parsed;
            try {
              parsed = JSON.parse(text);
            } catch {
              throw Error("Gemini \uACB0\uACFC \uD615\uC2DD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uB3C4\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.");
            }
            const rows = parsed.evaluations;
            if (!Array.isArray(rows) || rows.length !== list.length || new Set(rows.map((r) => r.reportId)).size !== list.length) throw Error("\uBCF4\uACE0\uC11C\uBCC4 \uC2EC\uC0AC \uACB0\uACFC\uAC00 \uB204\uB77D\uB418\uAC70\uB098 \uC911\uBCF5\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
            const evaluated = rows.map((row) => {
              const i = items.findIndex((x) => x.reportId === row.reportId);
              if (i < 0) throw Error("\uC54C \uC218 \uC5C6\uB294 \uBCF4\uACE0\uC11C \uC2EC\uC0AC \uACB0\uACFC\uC785\uB2C8\uB2E4.");
              let total = 0;
              for (const [key2, , max] of schema.rubric) {
                const n = row.scores?.[key2];
                if (!Number.isInteger(n) || n < 0 || n > max) throw Error("\uC2EC\uC0AC \uC810\uC218\uAC00 \uBC30\uC810 \uBC94\uC704\uB97C \uBC97\uC5B4\uB0AC\uC2B5\uB2C8\uB2E4.");
                total += n;
              }
              if (typeof row.reason !== "string" || !row.reason.trim() || row.reason.length > 600) throw Error("\uC2EC\uC0AC \uC774\uC720 \uD615\uC2DD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");
              const data = list[i].data, body = data.inputMode === "external" ? data.external : schema.fields.filter((f) => f.id !== "title").map((f) => data[f.id] || "").join(" ");
              const unique = [...new Set(body.split(/[。.!?\n]+/).map((x) => x.trim()).filter(Boolean))].join("").replace(/\s/g, "");
              const ceiling = unique.length === 0 ? 0 : unique.length < 80 ? 15 : unique.length < 200 ? 40 : 100;
              const rawTotal = total;
              if (total > ceiling) {
                const factor = ceiling / total;
                row.scores = Object.fromEntries(Object.entries(row.scores).map(([k, v]) => [k, Math.floor(v * factor)]));
                total = Object.values(row.scores).reduce((a, b) => a + b, 0);
                row.reason += " (\uC2E4\uC9C8 \uB0B4\uC6A9 \uBD80\uC871\uC73C\uB85C \uC810\uC218 \uC0C1\uD55C \uC801\uC6A9)";
              }
              return { playerId: list[i].playerId, rawTotal, reportId: list[i].id, code: row.reportId, name: list[i].author, title: list[i].data.title, scores: row.scores, total, reason: row.reason };
            }).sort((a, b) => b.total - a.total || b.scores.feasibility - a.scores.feasibility || b.scores.balance - a.scores.balance || a.code.localeCompare(b.code));
            if (s.reviewId !== reviewId) return;
            s.result = { winner: evaluated[0], evaluations: evaluated, model, reviewedAt: (/* @__PURE__ */ new Date()).toISOString(), method: "Gemini \uD56D\uBAA9\uBCC4 \uD3C9\uAC00 \uD6C4 \uC11C\uBC84 \uD569\uC0B0", simulationScope: "\uC2A4\uD0AC \uAC00\uACA9 \uBCC0\uACBD\uB9CC \uACE0\uC815\uB41C \uAC00\uC0C1 \uD50C\uB808\uC774\uB85C \uBE44\uAD50. \uC2E4\uC81C \uB3D9\uAE30\uBD80\uC5EC \uD6A8\uACFC\uB294 \uBBF8\uAC80\uC99D." };
            s.simulations = sims;
            s.promptUsed = prompt;
            s.review = "done";
            save();
          } catch (e) {
            if (s.reviewId !== reviewId) return;
            s.review = "error";
            s.error = e.name === "TimeoutError" ? "Gemini \uC751\uB2F5 \uC2DC\uAC04\uC774 \uCD08\uACFC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uAD00\uB9AC\uC790\uAC00 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694." : e.message;
            save();
            throw Error(s.error);
          } finally {
            if (activeAbort === abortCtrl) {
              activeAbort = null;
              busy = false;
              kick();
            }
          }
        }
        function requestJudge() {
          const s = current();
          if (!s || !["writing", "closed"].includes(s.status)) throw Error("\uC2EC\uC0AC\uD560 \uAE30\uD68D \uD68C\uCC28\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.");
          if (busy || s.review === "reviewing") throw Error("\uC774\uBBF8 \uC2EC\uC0AC \uC911\uC785\uB2C8\uB2E4.");
          if (s.result) throw Error("\uC774\uBBF8 \uACB0\uACFC\uAC00 \uBC1C\uD45C\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
          if (!settings.key) throw Error("Gemini \uC5F0\uACB0\uC744 \uBA3C\uC800 \uC800\uC7A5\uD558\uC138\uC694.");
          if (!s.reports.some((r) => r.eligible)) throw Error("\uC81C\uCD9C\uB41C \uBCF4\uACE0\uC11C\uAC00 \uD55C \uAC74 \uC774\uC0C1 \uD544\uC694\uD569\uB2C8\uB2E4.");
          if (s.status === "writing") {
            s.status = "closed";
            s.review = "ready";
            save();
          }
          judge().catch(() => {
          });
        }
        return { requestJudge, schema, start, detach, syncMembers, tick, view, getDraft, draft, submit, adminView, report, clearArchive, configure, judge, kick, usage };
      };
    }
  });

  // ../server/server.cjs
  var require_server = __commonJS({
    "../server/server.cjs"() {
      "use strict";
      var http = require_http();
      var fs = require_fs();
      var path = require_path();
      var crypto2 = require_crypto2();
      var createEngine = require_engine();
      var ROOT = path.resolve(__dirname, "..");
      var DATA = process.env.HEAVEN_DATA_DIR || path.join(__dirname, "private", process.env.HEAVEN_LEGACY === "1" ? "." : "final-runtime");
      var FILE = path.join(DATA, "room.json");
      var QAFILE = path.join(DATA, "qa.jsonl");
      fs.mkdirSync(DATA, { recursive: true });
      var hash = (t) => crypto2.createHash("sha256").update(t).digest("hex");
      var id = () => crypto2.randomUUID();
      var secret = () => crypto2.randomBytes(32).toString("hex");
      var room = { round: id(), phase: "lobby", paused: false, duration: 300, topK: 3, elapsed: 0, startAt: 0, players: [], fuel: 0, plans: 0, qa: [], serial: 0 };
      if (fs.existsSync(FILE)) {
        room = JSON.parse(fs.readFileSync(FILE, "utf8"));
        room.paused = true;
        if (room.phase === "countdown") {
          room.phase = "lobby";
          room.startAt = 0;
        }
      }
      if (fs.existsSync(QAFILE)) {
        room.qa = fs.readFileSync(QAFILE, "utf8").trim().split("\n").filter(Boolean).slice(-5e4).flatMap((line) => {
          try {
            return [JSON.parse(line)];
          } catch {
            return [];
          }
        });
      }
      if (room.phase === "lobby") for (const p of room.players) p.ready = true;
      room.qa ??= [];
      room.planningDuration ??= 420;
      var planning = require_planning()({ dataDir: DATA, getRoom: () => room });
      var engines = /* @__PURE__ */ new Map();
      var sessions = /* @__PURE__ */ new Map();
      for (const p of room.players) if (p.game) engines.set(p.id, createEngine(p.name, p.seed, room.duration, p.game));
      var dirty = false;
      function log(type, data = {}) {
        const event = { seq: ++room.serial, at: (/* @__PURE__ */ new Date()).toISOString(), elapsed: room.elapsed, type, ...data };
        try {
          fs.appendFileSync(QAFILE, JSON.stringify(event) + "\n");
        } catch {
        }
        room.qa.push(event);
        if (room.qa.length > 5e4) room.qa.splice(0, 1e3);
      }
      function persist() {
        for (const p of room.players) if (engines.has(p.id)) p.game = engines.get(p.id).snapshot();
        const { qa, ...checkpoint } = room;
        try {
          fs.writeFileSync(FILE + ".tmp", JSON.stringify(checkpoint));
          fs.renameSync(FILE + ".tmp", FILE);
          dirty = false;
        } catch {
          dirty = true;
        }
      }
      function ranking() {
        return [...room.players].sort((a, b) => (b.game?.total || 0) - (a.game?.total || 0) || a.order - b.order).map((p, i) => ({ id: p.id, name: p.name, score: p.game?.total || 0, rank: i + 1, destination: i < room.topK ? "planning" : "hell" }));
      }
      function summary() {
        return { round: room.round, phase: room.phase, paused: room.paused, duration: room.duration, topK: room.topK, planningDuration: room.planningDuration, elapsed: room.elapsed, startAt: room.startAt, now: Date.now(), fuel: room.fuel, plans: room.plans, ranking: ranking(), players: room.players.map((p) => ({ id: p.id, name: p.name, ready: p.ready, instructionsRead: !!p.instructionsRead, scene: p.scene, online: Date.now() - p.seen < 5e3, score: p.game?.total || 0, grace: p.game?.points || 0, skills: p.game?.skills || {} })) };
      }
      function player(req) {
        const token = (req.headers.authorization || "").replace(/^Bearer /, "");
        return room.players.find((p) => p.tokenHash === hash(token));
      }
      function admin(req) {
        return req.local;
      }
      function finish() {
        if (room.phase !== "work_complete") throw Error("\uADFC\uBB34 \uC2DC\uAC04\uC774 \uB05D\uB09C \uD6C4 \uC2EC\uD310\uB300\uB85C \uC774\uB3D9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");
        room.phase = "judgment";
        for (const p of room.players) {
          p.scene = "judgment";
          const e = engines.get(p.id);
          if (e) {
            e.stop();
            p.game = e.snapshot();
          }
        }
        log("round_finished", { ranking: ranking() });
        persist();
      }
      function resetRound() {
        planning.detach();
        room.round = id();
        room.phase = "lobby";
        room.elapsed = 0;
        room.startAt = 0;
        room.paused = false;
        delete room.countdownLeft;
        engines.clear();
        for (const p of room.players) {
          p.game = null;
          p.ready = true;
          p.instructionsRead = false;
          p.scene = "heaven";
          p.events = [];
          p.commands = [];
          p.sulfur = 0;
          p.rave = 0;
          p.guest = null;
          p.guestWait = 0;
          p.donations = 0;
        }
        log("restart");
      }
      function approve() {
        if (room.phase !== "lobby" || !room.players.length) throw Error("\uC785\uC7A5 \uB300\uAE30 \uC911\uC5D0 \uC2B9\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");
        room.phase = "instructions";
        room.paused = false;
        room.elapsed = 0;
        for (const p of room.players) {
          p.instructionsRead = false;
          p.scene = "heaven";
        }
        log("instructions_open");
      }
      function start() {
        if (room.phase !== "instructions" || !room.players.length || room.players.some((p) => !p.instructionsRead || Date.now() - p.seen > 5e3)) throw Error("\uBAA8\uB4E0 \uCC38\uAC00\uC790\uC758 \uC811\uC18D\uACFC \uC900\uBE44 \uC644\uB8CC\uB97C \uD655\uC778\uD558\uC138\uC694.");
        room.elapsed = 0;
        room.paused = false;
        room.phase = "countdown";
        room.startAt = Date.now() + 4e3;
        for (const p of room.players) {
          p.seed = crypto2.randomInt(1, 2 ** 31);
          engines.set(p.id, createEngine(p.name, p.seed, room.duration));
          p.game = engines.get(p.id).snapshot();
          p.events = [];
          p.commands = [];
        }
        log("countdown");
      }
      var last = Date.now();
      var lastSave = Date.now();
      setInterval(() => {
        const now = Date.now(), dt = (now - last) / 1e3;
        last = now;
        try {
          if (dt > 5 && (room.phase === "running" || planning.adminView().current?.status === "writing")) {
            room.paused = true;
            log("server_stall_pause");
          }
          if (!room.paused) {
            if (room.phase === "countdown" && now >= room.startAt) {
              room.phase = "running";
              for (const p of room.players) p.scene = "office";
              log("work_start");
            }
            if (room.phase === "running") {
              let left = Math.min(dt, 1, room.duration - room.elapsed);
              room.elapsed += left;
              while (left > 0) {
                const step = Math.min(0.1, left);
                for (const p of room.players) {
                  const e = engines.get(p.id);
                  if (e) {
                    e.step(step);
                    collect(p, e);
                  }
                }
                left -= step;
              }
              for (const p of room.players) if (engines.has(p.id)) p.game = engines.get(p.id).snapshot();
              if (room.elapsed >= room.duration) {
                room.elapsed = room.duration;
                room.phase = "work_complete";
                for (const p of room.players) {
                  const e = engines.get(p.id);
                  if (e) {
                    e.stop();
                    p.game = e.snapshot();
                  }
                }
                log("work_completed");
                persist();
              }
            }
            for (const p of room.players) {
              const step = Math.min(dt, 1);
              p.rave = Math.max(0, (p.rave || 0) - step);
              if (p.scene === "hell" && !p.rave) {
                if (p.guest) {
                  p.guest.left -= step;
                  if (p.guest.left <= 0) {
                    p.guest = null;
                    p.guestWait = 3 + Math.random() * 15;
                  }
                } else {
                  p.guestWait = (p.guestWait ?? 2 + Math.random() * 8) - step;
                  if (p.guestWait <= 0) p.guest = { id: id(), portrait: ["manson", "nasx", "britney", "gaga", "madonna"][Math.floor(Math.random() * 5)], left: 6 + Math.random() * 9, direction: Math.floor(Math.random() * 4), lane: 15 + Math.random() * 60 };
                }
              }
            }
          }
          if (planning.tick(Math.min(dt, 1), room.paused)) persist();
          if (now - lastSave >= 1e3) {
            if (dirty || room.phase === "running" && !room.paused || room.players.some((p) => p.rave > 0)) persist();
            lastSave = now;
          }
        } catch (e) {
          room.paused = true;
          console.error("Paused:", e.message);
        }
      }, 100);
      function collect(p, e, commandId) {
        for (const event of e.drain()) {
          const entry = { seq: ++room.serial, ...event, commandId };
          p.events.push(entry);
          log(event.type, { playerId: p.id, ...event, state: { elapsed: e.snapshot().elapsed, points: e.snapshot().points, total: e.snapshot().total, skills: e.snapshot().skills } });
        }
        p.events = p.events.slice(-200);
      }
      function json(res, status, value, headers = {}) {
        res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers });
        res.end(JSON.stringify(value));
      }
      async function body(req) {
        let data = "";
        for await (const chunk of req) {
          data += chunk;
          if (Buffer.byteLength(data) > 98304) throw Error("\uC694\uCCAD\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4.");
        }
        return JSON.parse(data || "{}");
      }
      function safeMutation(req) {
        const origin = req.headers.origin;
        if (origin && new URL(origin).host !== req.headers.host) return false;
        return req.headers["sec-fetch-site"] !== "cross-site" && String(req.headers["content-type"]).startsWith("application/json");
      }
      var server = http.createServer(async (req, res) => {
        try {
          const url = new URL(req.url, "http://localhost"), route = url.pathname;
          if (route.startsWith("/api/")) {
            if (req.method === "POST" && !safeMutation(req)) return json(res, 403, { error: "\uD5C8\uC6A9\uB418\uC9C0 \uC54A\uC740 \uC694\uCCAD\uC785\uB2C8\uB2E4." });
            if (route.startsWith("/api/admin/")) {
              if (!admin(req)) return json(res, 401, { error: "\uAD00\uB9AC\uC790 \uB85C\uADF8\uC778\uC774 \uD544\uC694\uD569\uB2C8\uB2E4." });
              if (req.method === "GET" && route === "/api/admin/planning") return json(res, 200, planning.adminView());
              if (req.method === "GET" && route === "/api/admin/planning/report") return json(res, 200, planning.report(url.searchParams.get("id")));
              if (req.method === "GET" && route === "/api/admin/planning/export") return json(res, 200, { ...planning.adminView(), reports: planning.adminView().sessions.flatMap((s) => s.reports.map((r) => planning.report(r.id))) }, { "Content-Disposition": 'attachment; filename="heaven-planning-reports.json"' });
              if (req.method === "POST" && route === "/api/admin/planning/settings") {
                await planning.configure(await body(req));
                return json(res, 200, planning.adminView().connection);
              }
              if (req.method === "POST" && route === "/api/admin/planning/action") {
                const b = await body(req);
                if (b.type === "start") planning.start(b.duration);
                else if (b.type === "judge") planning.requestJudge();
                else if (b.type === "clearArchive") planning.clearArchive();
                else throw Error("\uC54C \uC218 \uC5C6\uB294 \uAE30\uD68D\uC2E4 \uBA85\uB839\uC785\uB2C8\uB2E4.");
                return json(res, 200, planning.adminView());
              }
              if (req.method === "GET" && route === "/api/admin/state") return json(res, 200, summary());
              if (req.method === "GET" && route === "/api/admin/qa") return json(res, 200, { schema: "multiplayer-1", exportedAt: (/* @__PURE__ */ new Date()).toISOString(), room: summary(), events: room.qa }, { "Content-Disposition": 'attachment; filename="heaven-multiplayer-qa.json"' });
              if (req.method === "POST" && route === "/api/admin/action") {
                const b = await body(req);
                if (b.round && b.round !== room.round) return json(res, 409, { error: "\uD68C\uCC28\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uD654\uBA74\uC744 \uD655\uC778\uD558\uC138\uC694." });
                if (b.type === "start") approve();
                else if (b.type === "begin") start();
                else if (b.type === "pause") {
                  if (room.phase === "countdown" && !room.paused) room.countdownLeft = Math.max(500, room.startAt - Date.now());
                  room.paused = true;
                  log("admin_pause");
                } else if (b.type === "resume") {
                  if (room.phase === "countdown" && room.paused) room.startAt = Date.now() + (room.countdownLeft || 4e3);
                  delete room.countdownLeft;
                  room.paused = false;
                  log("admin_resume");
                } else if (b.type === "restart") {
                  resetRound();
                } else if (b.type === "reset") {
                  resetRound();
                  room.players = [];
                  room.qa = [];
                  fs.writeFileSync(QAFILE, "");
                  room.fuel = 0;
                  room.plans = 0;
                  log("full_reset");
                } else if (b.type === "qaReset") {
                  room.qa = [];
                  fs.writeFileSync(QAFILE, "");
                  log("qa_reset");
                } else if (b.type === "note") {
                  log("admin_note", { text: String(b.text || "").slice(0, 2e3) });
                } else if (b.type === "config") {
                  if (room.phase !== "lobby") throw Error("\uB300\uAE30\uC2E4\uC5D0\uC11C \uC124\uC815\uD558\uC138\uC694.");
                  const d = Number(b.duration), k = Number(b.topK);
                  if (!Number.isInteger(d) || d < 60 || d > 3600 || !Number.isInteger(k) || k < 0 || k > 8) throw Error("\uC2DC\uAC04 \uB610\uB294 \uC778\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694.");
                  const pd = Number(b.planningDuration || room.planningDuration);
                  if (![300, 420, 600].includes(pd)) throw Error("\uAE30\uD68D \uC2DC\uAC04\uC744 \uD655\uC778\uD558\uC138\uC694.");
                  room.duration = d;
                  room.topK = k;
                  room.planningDuration = pd;
                } else if (b.type === "finish") {
                  finish();
                } else if (b.type === "judge") {
                  if (room.phase !== "judgment") throw Error("\uC2EC\uD310\uB300\uC5D0\uC11C \uBC30\uC815\uD558\uC138\uC694.");
                  const ranks = ranking();
                  for (const p2 of room.players) p2.scene = ranks.find((r) => r.id === p2.id).destination;
                  room.phase = "results";
                  room.paused = false;
                  try {
                    planning.start(room.planningDuration);
                  } catch (e) {
                    room.phase = "judgment";
                    for (const p2 of room.players) p2.scene = "judgment";
                    throw e;
                  }
                  log("assignments", { ranking: ranks });
                } else if (b.type === "scene") {
                  if (!["heaven", "office", "judgment", "hell", "planning"].includes(b.scene)) throw Error("\uD654\uBA74\uC744 \uD655\uC778\uD558\uC138\uC694.");
                  if (room.phase === "running" && b.scene !== "hell" && b.scene !== "planning") room.paused = true;
                  if (b.scene === "office" && room.phase === "lobby") {
                    room.phase = "running";
                    room.paused = true;
                  } else if (b.scene === "judgment" && (room.phase === "lobby" || room.phase === "running" || room.phase === "work_complete")) {
                    room.phase = "judgment";
                    room.paused = false;
                    for (const p2 of room.players) {
                      const e = engines.get(p2.id);
                      if (e) {
                        e.stop();
                        p2.game = e.snapshot();
                      }
                    }
                  } else if ((b.scene === "hell" || b.scene === "planning") && room.phase !== "running") {
                    room.phase = "results";
                    room.paused = false;
                  }
                  for (const p2 of room.players.filter((p3) => !b.playerId || p3.id === b.playerId)) {
                    p2.scene = b.scene;
                    if (b.scene === "office" && !p2.game) {
                      p2.seed = crypto2.randomInt(1, 2 ** 31);
                      const e = createEngine(p2.name, p2.seed, room.duration);
                      engines.set(p2.id, e);
                      p2.game = e.snapshot();
                    }
                  }
                  if (b.scene === "planning" && (!planning.adminView().current || planning.adminView().current.round !== room.round)) planning.start(room.planningDuration);
                  planning.syncMembers();
                  log("admin_scene", { scene: b.scene, playerId: b.playerId });
                } else if (b.type === "remove") {
                  room.players = room.players.filter((p2) => p2.id !== b.playerId);
                  engines.delete(b.playerId);
                  planning.syncMembers();
                } else if (b.type === "logout") {
                  const sid = String(req.headers.cookie || "").split(";").map((x) => x.trim()).find((x) => x.startsWith("heaven_admin="))?.slice(13);
                  sessions.delete(sid);
                  return json(res, 200, { ok: true }, { "Set-Cookie": "heaven_admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0" });
                } else throw Error("\uC54C \uC218 \uC5C6\uB294 \uBA85\uB839\uC785\uB2C8\uB2E4.");
                persist();
                return json(res, 200, summary());
              }
              return json(res, 404, { error: "\uC5C6\uB294 \uC694\uCCAD\uC785\uB2C8\uB2E4." });
            }
            if (route === "/api/join" && req.method === "POST") {
              const b = await body(req);
              if (room.phase !== "lobby") throw Error("\uC9C4\uD589 \uC911\uC5D0\uB294 \uC0C8\uB85C \uCC38\uAC00\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.");
              if (room.players.length >= 8) return json(res, 409, { error: "\uCC38\uAC00\uC790 8\uBA85\uC774 \uBAA8\uB450 \uC785\uC7A5\uD588\uC2B5\uB2C8\uB2E4." });
              const name = String(b.name || "").trim().slice(0, 24);
              if (!name) throw Error("\uB2C9\uB124\uC784\uC744 \uC785\uB825\uD558\uC138\uC694.");
              if (room.players.some((p3) => p3.name === name)) throw Error("\uC774\uBBF8 \uC0AC\uC6A9 \uC911\uC778 \uB2C9\uB124\uC784\uC785\uB2C8\uB2E4.");
              const token = secret(), p2 = { id: id(), name, tokenHash: hash(token), order: room.serial++, ready: true, scene: "heaven", seen: Date.now(), game: null, events: [], commands: [], sulfur: 0, rave: 0 };
              room.players.push(p2);
              log("join", { playerId: p2.id, name });
              persist();
              return json(res, 200, { id: p2.id, token });
            }
            const p = player(req);
            if (!p) return json(res, 401, { error: "\uCC38\uAC00 \uC815\uBCF4\uAC00 \uC5C6\uAC70\uB098 \uCD08\uAE30\uD654\uB418\uC5C8\uC2B5\uB2C8\uB2E4." });
            if (route === "/api/me" && req.method === "GET") {
              p.seen = Date.now();
              const tree = url.searchParams.get("tree"), e = engines.get(p.id);
              if (e && (tree === "0" || tree === "1")) e.command({ type: tree === "1" ? "tree_open" : "tree_close" });
              return json(res, 200, { room: summary(), player: { id: p.id, name: p.name, scene: p.scene, ready: p.ready, instructionsRead: !!p.instructionsRead, sulfur: p.sulfur, rave: p.rave, guest: p.guest || null, donations: p.donations || 0 }, game: p.game, events: p.events.slice(-25), planning: planning.view(p) });
            }
            if (route === "/api/planning" && req.method === "GET") return json(res, 200, planning.getDraft(p));
            if (route === "/api/planning" && req.method === "POST") {
              const b = await body(req);
              if (b.round !== room.round) throw Error("\uD68C\uCC28\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
              const result = b.type === "draft" ? planning.draft(p, b) : b.type === "submit" ? planning.submit(p, b) : null;
              if (!result) throw Error("\uC54C \uC218 \uC5C6\uB294 \uAE30\uD68D\uC11C \uC694\uCCAD\uC785\uB2C8\uB2E4.");
              return json(res, 200, result);
            }
            if (route === "/api/action" && req.method === "POST") {
              const b = await body(req);
              if (b.round !== room.round) return json(res, 409, { error: "\uC0C8 \uADFC\uBB34\uAC00 \uC2DC\uC791\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD654\uBA74\uC744 \uAC31\uC2E0\uD569\uB2C8\uB2E4." });
              if (typeof b.id !== "string" || b.id.length > 80) throw Error("\uC694\uCCAD \uBC88\uD638\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.");
              if (p.commands.includes(b.id)) return json(res, 200, { ok: true, duplicate: true });
              if (b.expiresAt !== void 0 && (!Number.isFinite(b.expiresAt) || Date.now() > b.expiresAt)) return json(res, 409, { error: "\uC694\uCCAD \uB300\uAE30 \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uC2B5\uB2C8\uB2E4. \uC0C1\uD0DC\uB97C \uD655\uC778\uD55C \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC\uC8FC\uC138\uC694." });
              if (b.type === "telemetry") {
                const kinds = ["field_edit", "copy", "tab_open", "tree_open", "tree_close", "tab_hidden", "tab_visible", "page_leave"];
                if (!kinds.includes(b.kind)) throw Error("\uC54C \uC218 \uC5C6\uB294 \uAE30\uB85D\uC785\uB2C8\uB2E4.");
                const e = engines.get(p.id);
                if (e && (b.kind === "tree_open" || b.kind === "tree_close")) e.command({ type: b.kind });
                log(b.kind, { playerId: p.id, field: String(b.field || "").slice(0, 30), seconds: Math.max(0, Math.min(3600, Number(b.seconds) || 0)), inputs: Math.max(0, Math.min(1e4, Number(b.inputs) || 0)), pastes: Math.max(0, Math.min(1e3, Number(b.pastes) || 0)) });
              } else if (b.type === "instructionsRead") {
                if (room.phase !== "instructions" || room.paused) throw Error("\uC9C0\uAE08\uC740 \uC548\uB0B4 \uD655\uC778\uC744 \uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.");
                p.instructionsRead = true;
                log("instructions_read", { playerId: p.id });
              } else if (b.type === "ready") {
                if (room.phase !== "lobby") throw Error("\uC774\uBBF8 \uC2DC\uC791\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
                p.ready = !!b.ready;
              } else {
                if (room.paused) throw Error("\uAD00\uB9AC\uC790\uAC00 \uC77C\uC2DC\uC815\uC9C0\uD588\uC2B5\uB2C8\uB2E4.");
                if (["send", "learn", "search", "bonus", "cancelTraining"].includes(b.type)) {
                  if (room.phase !== "running" || p.scene !== "office") throw Error("\uADFC\uBB34 \uC911\uC5D0\uB9CC \uAC00\uB2A5\uD569\uB2C8\uB2E4.");
                  const e = engines.get(p.id);
                  if (b.type === "learn" && b.expectedLevel !== void 0 && (e.snapshot().skills[b.skill] || 0) !== b.expectedLevel) return json(res, 409, { error: "\uC2A4\uD0AC \uB2E8\uACC4\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uB2E8\uACC4\uB97C \uD655\uC778\uD558\uC138\uC694." });
                  e.command(b);
                  collect(p, e, b.id);
                  p.game = e.snapshot();
                } else if (b.type === "mine" && p.scene === "hell") {
                  if (Date.now() - (p.lastMine || 0) < 40) throw Error("\uC7A0\uC2DC \uAE30\uB2E4\uB824\uC8FC\uC138\uC694.");
                  p.lastMine = Date.now();
                  p.sulfur++;
                } else if (b.type === "fuel" && p.scene === "hell" && p.sulfur >= 20) {
                  p.sulfur -= 20;
                  room.fuel += 20;
                } else if (b.type === "donate" && p.scene === "hell" && p.guest && p.guest.id === b.guestId && p.guest.left > 0 && p.sulfur >= 5 && !p.rave) {
                  p.sulfur -= 5;
                  p.guest = null;
                  p.guestWait = 3 + Math.random() * 15;
                  p.donations = (p.donations || 0) + 1;
                  if (p.donations >= 3) {
                    p.donations = 0;
                    p.rave = 20;
                  }
                  log("rave_donation", { playerId: p.id, rave: p.rave > 0 });
                } else throw Error("\uD604\uC7AC \uC2E4\uD589\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.");
              }
              p.commands.push(b.id);
              p.commands = p.commands.slice(-1e3);
              if (b.type === "telemetry" || b.type === "mine") dirty = true;
              else persist();
              return json(res, 200, { ok: true });
            }
            return json(res, 404, { error: "\uC5C6\uB294 \uC694\uCCAD\uC785\uB2C8\uB2E4." });
          }
          json(res, 404, {});
        } catch (e) {
          json(res, 400, { error: e.message });
        }
      });
      window.midAPI = (url, method, token, body2, local) => new Promise((resolve) => {
        let status;
        server({ url, method, local, headers: { authorization: "Bearer " + token, "content-type": "application/json" }, async *[Symbol.asyncIterator]() {
          yield body2 || "{}";
        } }, { writeHead(n) {
          status = n;
        }, end(s) {
          resolve([status, s]);
        } });
      });
    }
  });

  // <stdin>
  require_server();
})();
/*! Bundled license information:

@noble/hashes/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
