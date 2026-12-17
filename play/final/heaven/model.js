/* Standalone revival economy. Slots, recruited people and approved plans are separate. */
(function(root){'use strict';
const Catalog=typeof module!=='undefined'?require('../shared/deposits.js'):root.DepositCatalog;
const CONFIG=Object.freeze({groundScale:3,approvalSeconds:10,initialSulfur:50,miningRate:3,depositReserve:1200,basicSeconds:2,basicChance:.08,basicFuel:1,basicCapacity:6,plusSeconds:30,plusFuel:3,plusCapacity:8,supplyPacket:3,whipStress:6,liteThreshold:90,liteCooldownRecovery:24,whipSeconds:3,whipMultiplier:2.5,liteRecovery:9,liteStopSeconds:4,automationSeconds:2,automationOverhead:.2});
const PLANS=Object.freeze({"basic_seat": {"title": "전도팀 증설", "label": "전도팀 증설", "category": "조직", "description": "BASIC 자리 +2 · 빈자리 클릭으로 신도 배치가 가능해집니다.", "risk": "신도를 배치하면 유황을 소비합니다.", "base": 8, "step": 0, "max": 1}, "large_team": {"title": "대형 전도팀", "label": "대형 전도팀", "category": "조직", "description": "신도를 배치할 BASIC 자리가 4개 늘어납니다.", "risk": "신도를 배치하면 유황을 소비합니다.", "base": 22, "step": 0, "max": 1, "requires": "basic_seat"}, "elite_team": {"title": "정예 전도팀", "label": "정예 전도팀", "category": "조직", "description": "BASIC이 보낸 메일로 신도를 영입할 확률이 10%p 오릅니다.", "risk": "메일당 유황 +15%", "base": 22, "step": 0, "max": 1, "requires": "basic_seat"}, "branch": {"title": "지부 설립", "label": "지부 설립", "category": "조직", "description": "신도를 배치할 BASIC 자리가 8개 늘어납니다.", "risk": "신도를 배치하면 유황을 소비합니다.", "base": 55, "step": 0, "max": 1, "requires": "large_team"}, "academy": {"title": "전도 교육원", "label": "전도 교육원", "category": "조직", "description": "BASIC 개별 교육 · 영입 +15%p", "risk": "교육 1명당 유황 12", "base": 38, "step": 0, "max": 1, "requires": "elite_team"}, "plus_seat": {"title": "기획실 신설", "label": "기획실 신설", "category": "기획", "description": "기획안을 작성할 PLUS 자리가 1개 늘어납니다.", "risk": "신도를 배치하면 유황을 소비합니다.", "base": 12, "step": 0, "max": 1}, "joint": {"title": "공동 기획", "label": "공동 기획", "category": "기획", "description": "PLUS들이 한 기획안 공동 작성", "risk": "참여자별 유황 소비", "base": 24, "step": 0, "max": 1, "requires": "plus_seat"}, "specialist": {"title": "전문 기획실", "label": "전문 기획실", "category": "기획", "description": "기획 계열 지정", "risk": "해당 계열 후보 소진 시 전체 기획", "base": 24, "step": 0, "max": 1, "requires": "plus_seat"}, "major": {"title": "대형 사업", "label": "대형 사업", "category": "기획", "description": "BASIC +4 · PLUS +2 자리", "risk": "신도를 배치하면 유황을 소비합니다.", "base": 65, "step": 0, "max": 1, "requires": "joint"}, "choice": {"title": "후속 기획", "label": "후속 기획", "category": "기획", "description": "해금된 후속 스킬을 우선 기획", "risk": "작성 유황 3 → 4", "base": 40, "step": 0, "max": 1, "requires": "specialist"}, "persuasion": {"title": "설득력 강화", "label": "설득력 강화", "category": "설득", "description": "BASIC이 보낸 메일로 신도를 영입할 확률이 10%p 오릅니다.", "risk": "추가 소비 없음", "base": 10, "step": 0, "max": 1}, "mass": {"title": "대중 설교", "label": "대중 설교", "category": "설득", "description": "영입 성공 시 30% 확률로 3명", "risk": "메일당 유황 +25%", "base": 24, "step": 0, "max": 1, "requires": "persuasion"}, "personal": {"title": "맞춤 설교", "label": "맞춤 설교", "category": "설득", "description": "BASIC이 보낸 메일로 신도를 영입할 확률이 20%p 오릅니다.", "risk": "메일당 유황 +25%", "base": 24, "step": 0, "max": 1, "requires": "persuasion"}, "conversion": {"title": "집단 입교", "label": "집단 입교", "category": "설득", "description": "영입 성공 시 10% 확률로 8명", "risk": "메일당 유황 +25%", "base": 48, "step": 0, "max": 1, "requires": "mass"}, "followup": {"title": "후속 상담", "label": "후속 상담", "category": "설득", "description": "실패 시 자동 재시도 1회", "risk": "재시도 유황 1", "base": 38, "step": 0, "max": 1, "requires": "personal"}, "auto_supply": {"title": "자동 보급망", "label": "자동 보급망", "category": "보급", "description": "유황이 부족한 BASIC·PLUS 1명에게 자동 보급", "risk": "운송 비용 +20%", "base": 16, "step": 0, "max": 1}, "wide": {"title": "광역 보급", "label": "광역 보급", "category": "보급", "description": "유황이 부족한 BASIC·PLUS 최대 3명에게 자동 보급", "risk": "운송 비용 +30%", "base": 30, "step": 0, "max": 1, "requires": "auto_supply"}, "precise": {"title": "정밀 보급", "label": "정밀 보급", "category": "보급", "description": "BASIC·PLUS가 다음 업무에 쓸 유황 중 모자란 만큼만 보냅니다.", "risk": "자동 보급 시 유황 추가 소모가 5%로 줄어듭니다.", "base": 30, "step": 0, "max": 1, "requires": "auto_supply"}, "central": {"title": "중앙 배급소", "label": "중앙 배급소", "category": "보급", "description": "유황이 부족한 모든 BASIC·PLUS에게 자동 보급", "risk": "운송 비용 +40%", "base": 60, "step": 0, "max": 1, "requires": "wide"}, "scheduled": {"title": "예약 보급", "label": "예약 보급", "category": "보급", "description": "BASIC과 PLUS 중 먼저 유황을 받을 팀과 한 번에 보낼 양을 정합니다.", "risk": "창고 부족 시 후순위 대기", "base": 45, "step": 0, "max": 1, "requires": "precise"}, "mining": {"title": "채굴 장비 개선", "label": "채굴 장비 개선", "category": "채굴", "description": "LITE가 캐는 유황이 25% 늘어납니다.", "risk": "클릭 부담 +1", "base": 12, "step": 0, "max": 1}, "output": {"title": "고출력 장비", "label": "고출력 장비", "category": "채굴", "description": "채굴량 추가 +50%", "risk": "클릭 부담 +3", "base": 28, "step": 0, "max": 1, "requires": "mining"}, "cooling": {"title": "냉각 장비", "label": "냉각 장비", "category": "채굴", "description": "LITE의 부담 게이지가 60% 더 빨리 내려갑니다.", "risk": "추가 소비 없음", "base": 28, "step": 0, "max": 1, "requires": "mining"}, "overdrive": {"title": "한계 가동", "label": "한계 가동", "category": "채굴", "description": "클릭 가속 2.5배 → 4배", "risk": "클릭 부담 +5", "base": 48, "step": 0, "max": 1, "requires": "output"}, "cutoff": {"title": "안전 차단", "label": "안전 차단", "category": "채굴", "description": "임계점 직전 가속 차단", "risk": "부담 45 이하에서 가속 재개", "base": 42, "step": 0, "max": 1, "requires": "cooling"}});
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),get=(s,id)=>s.nodes.find(n=>n.id===id),manager=(s,g)=>get(s,'m'+g);
function random(s){s.seed=(1664525*s.seed+1013904223)>>>0;return s.seed/4294967296;}
function emit(s,type,n,extra={}){s.events.push({serial:++s.eventSerial,time:s.time,type,id:n.id,group:n.group,...extra});if(s.events.length>180)s.events.shift();}
function capacity(n){return n.kind==='field'?CONFIG.basicCapacity:CONFIG.plusCapacity;}
function worker(s,g,kind,occupied=true){const n={id:'w'+s.serial++,kind,group:g,occupied,person:occupied?{id:'initial-'+s.serial,name:'신도 '+s.serial}:null,energy:0,trained:false,progress:0,ready:false,proposal:null};s.nodes.push(n);return n;}
function create(seed=613){const s={time:0,seed,serial:0,personSerial:0,proposalSerial:0,eventSerial:0,events:[],bots:true,nodes:[{id:'crown',kind:'crown',group:-1}],deposits:Catalog.sites.map(site=>{const i=site.index,a=i<5?i*Math.PI*2/5+.35:(i-5)*2.399963+.9,r=i<5?1080:1728+((i*185)%918);return {...site,x:Math.cos(a)*r*CONFIG.groundScale,z:Math.sin(a)*r*CONFIG.groundScale,amount:site.reserve,max:site.reserve};})};
 for(let g=0;g<5;g++){const m={id:'m'+g,kind:'manager',group:g,score:0,energy:CONFIG.initialSulfur,flow:0,recruits:[],recruitedTotal:0,mails:0,approved:0,approvalUntil:0,upgrades:Object.fromEntries(Object.keys(PLANS).map(k=>[k,0])),revealedPlans:[],lastReturned:null,deferredPlans:[],planningCategory:"all",supplyPriority:"field",supplyAmount:3,nextProposalAt:0,nextBot:1+g*.2,nextAuto:0,nextRelocate:15+g*5,offset:{x:0,z:0}};s.nodes.push(m);for(const [kind,count,fuel]of[['office',3,3],['field',6,2]])for(let i=0;i<count;i++){const n=worker(s,g,kind);n.energy=fuel;m.energy-=fuel;}s.nodes.push({id:'l'+g,kind:'hell',group:g,pit:'pit'+g,stress:0,boost:0,stopped:0});}return s;
}
function planInfo(s,g,key){
 const def=PLANS[key],m=manager(s,g);if(!def||!m)return null;
 const level=m.upgrades[key],locked=!!def.requires&&!m.upgrades[def.requires];
 let description=def.description,risk=def.risk;
 if(['auto_supply','wide','central'].includes(key)){
  const a=packetSize(s,'field',g),b=packetSize(s,'office',g);
  const amount=a===b?'한 명당 최대 '+a+'개':'BASIC 최대 '+a+'개 · PLUS 최대 '+b+'개';
  const who=key==='central'?'모두':key==='wide'?'최대 3명':'1명';
  const order=m.upgrades.scheduled?(m.supplyPriority==='office'?'PLUS':'BASIC')+' 우선':'잔량 비율이 낮은 순';
  description=CONFIG.automationSeconds+'초마다 내 BASIC·PLUS 중 '+(key==='auto_supply'&&!m.upgrades.scheduled?'유황이 가장 부족한 1명':who)+'에게 내 유황을 보냅니다.';
  if(key!=='auto_supply'||m.upgrades.scheduled)description+=' ('+order+')';
  risk=(m.upgrades.precise?'다음 업무에 필요한 만큼만':amount)+' · 자동 보급 시 유황 '+(m.upgrades.precise?5:key==='central'?40:key==='wide'?30:20)+'% 추가 소모';
 }
 return {...def,description,risk,key,level,locked,cost:def.base+level*def.step,available:!locked&&level<def.max};
}
function queuedPlans(s,g){return [...s.nodes.filter(n=>n.group===g&&n.ready&&n.proposal),...(manager(s,g).deferredPlans||[])];}
function proposalSource(s,g,id,proposalId){return queuedPlans(s,g).find(n=>n.id===id&&n.proposal.id===proposalId);}
function finishProposal(s,g,n){const m=manager(s,g);if(n.deferred)m.deferredPlans=m.deferredPlans.filter(v=>v.proposal.id!==n.proposal.id);else{n.ready=false;n.proposal=null;n.progress=0;}}
function hold(s,id,proposalId,group=0){const n=proposalSource(s,group,id,proposalId),m=manager(s,group);if(!n||n.deferred)return false;m.deferredPlans??=[];m.deferredPlans.push({id:n.id,group,kind:'office',ready:true,deferred:true,proposal:{...n.proposal,choices:[...n.proposal.choices],heldAt:s.time}});emit(s,'deferred',n);finishProposal(s,group,n);return true;}
function makeProposal(s,n){const m=manager(s,n.group);let all=Object.keys(PLANS).filter(k=>planInfo(s,n.group,k).available&&!queuedPlans(s,n.group).some(v=>v.proposal.choices.includes(k)));if(m.upgrades.specialist&&m.planningCategory!=='all'){const filtered=all.filter(k=>PLANS[k].category===m.planningCategory);if(filtered.length)all=filtered;}for(let i=all.length-1;i>0;i--){const j=Math.floor(random(s)*(i+1));[all[i],all[j]]=[all[j],all[i]];}if(m.upgrades.choice)all.sort((a,b)=>Number(!!PLANS[b].requires)-Number(!!PLANS[a].requires));if(!m.approved&&!(m.revealedPlans||[]).includes('basic_seat')&&all.includes('basic_seat')){const i=all.indexOf('basic_seat');[all[0],all[i]]=[all[i],all[0]];}if(!all.length)return false;
 // Prefer a different proposal once, without banning any branch.
 if(all.length>1&&all[0]===m.lastReturned)all.push(all.shift());
 m.lastReturned=null;n.ready=true;n.proposal={id:'plan'+ ++s.proposalSerial,choices:all.slice(0,1),createdAt:s.time};m.revealedPlans??=[];if(!m.revealedPlans.includes(all[0]))m.revealedPlans.push(all[0]);m.nextProposalAt=s.time+(s.revival?3:10);emit(s,'ready',n);return true;}
function chance(s,n){const u=manager(s,n.group).upgrades;return Math.min(.95,(s.revival?REVIVAL.chance:CONFIG.basicChance)+u.persuasion*.1+u.elite_team*.1+u.personal*.2+(n.trained?.15:0));}
function train(s,id,group=0){const n=get(s,id),m=manager(s,group);if(!n||n.group!==group||n.kind!=='field'||!n.occupied||n.trained||!m.upgrades.academy||m.energy<12)return false;m.energy-=12;n.trained=true;emit(s,'trained',n);return true;}
function configure(s,key,value,group=0){const m=manager(s,group);if(key==='planningCategory'&&m.upgrades.specialist&&['all','조직','기획','설득','보급','채굴'].includes(value)){m[key]=value;return true;}if(m.upgrades.scheduled&&((key==='supplyPriority'&&['field','office'].includes(value))||(key==='supplyAmount'&&[1,2,3].includes(value)))){m[key]=value;return true;}return false;}
function packetSize(s,kind,group=0){
 return (s.revival&&kind==='office'?REVIVAL.officePacket:CONFIG.supplyPacket)+supportCount(manager(s,group));
}
function supply(s,id,group=0,automatic=false){const n=get(s,id),m=manager(s,group);if(!n||n.group!==group||!n.occupied||!['office','field'].includes(n.kind))return false;const u=m.upgrades,multiplier=automatic?(u.precise?1.05:u.central?1.4:u.wide?1.3:1.2):1,target=automatic&&u.precise?Math.min(capacity(n),fuelCost(s,n)*(1-n.progress)):capacity(n),packet=automatic&&u.scheduled?m.supplyAmount:packetSize(s,n.kind,group),amount=Math.min(packet,Math.max(0,target-n.energy),m.energy/multiplier);if(amount<1e-6)return false;n.energy+=amount;n.idle=0;m.energy=Math.max(0,m.energy-amount*multiplier);emit(s,'supply',n,{amount,automatic});return true;}
function supportCount(n){return n.assistants?.length||0;}
function canStaff(n,group=0){return !!n&&n.group===group&&((['field','office'].includes(n.kind)&&!n.occupied)||(['manager','office'].includes(n.kind)&&supportCount(n)<4));}
function bulkSupply(s,group=0){let count=0;const targets=s.nodes.filter(n=>n.group===group&&n.occupied&&!n.ready&&['office','field'].includes(n.kind)).sort((a,b)=>a.energy/capacity(a)-b.energy/capacity(b));for(const n of targets)if(supply(s,n.id,group))count++;return count;}
function staff(s,id,personId,group=0){const n=get(s,id),m=manager(s,group);if(!canStaff(n,group))return false;const i=m.recruits.findIndex(r=>r.id===personId);if(i<0)return false;const person=m.recruits.splice(i,1)[0];if(n.kind==='manager'||n.occupied){n.assistants??=[];n.assistants.push(person);}else{n.person=person;n.occupied=true;n.progress=0;
 if(s.revival){
  n.openedAt=s.time;
  supply(s,id,group);
  measureGrowth(s);
  if(!group)s.revival.notice={text:(n.kind==='office'?'기획실':'전도실')+' 개설 · 부서 +1',until:s.time+1.5};
 }
}emit(s,'staff',n);return true;}

function decide(s,id,proposalId,key,group=0){const m=manager(s,group),n=proposalSource(s,group,id,proposalId);if(!n)return false;
 if(key!==null){if(m.approvalUntil>s.time+1e-8)return false;if(!n.proposal.choices.includes(key))return false;const plan=planInfo(s,group,key);if(!plan.available||m.energy+1e-8<plan.cost)return false;m.energy=Math.max(0,m.energy-plan.cost);m.upgrades[key]++;m.approved++;m.approvalUntil=s.time+CONFIG.approvalSeconds;m.score+=5;
  const seats={basic_seat:[2,0],large_team:[4,0],branch:[8,0],plus_seat:[0,1],major:[4,2]}[key];if(seats){for(let i=0;i<seats[0];i++)worker(s,group,'field',false);for(let i=0;i<seats[1];i++)worker(s,group,'office',false);}emit(s,'approved',n,{key,amount:5});
  }else{
  m.lastReturned=n.proposal.choices[0];
  emit(s,'rejected',n);
 }
 finishProposal(s,group,n);return true;
}
function reactToWhip(s,n){const u=manager(s,n.group).upgrades,load=CONFIG.whipStress+u.mining+u.output*3+u.overdrive*5;if(u.cutoff&&(n.safetyLock||n.stress+load>=CONFIG.liteThreshold)){n.safetyLock=true;n.boost=0;emit(s,'safety',n);return;}n.stress=clamp(n.stress+load,0,100);n.boost=CONFIG.whipSeconds;if(n.stress>=CONFIG.liteThreshold){n.stopped=CONFIG.liteStopSeconds;n.boost=0;emit(s,'stop',n);}}
function click(s,id,group=0){const n=get(s,id);if(!n||n.group!==group)return false;if(n.kind==='hell'){if(n.stopped)return false;emit(s,'whip',n);reactToWhip(s,n);return true;}return supply(s,id,group);}
function moveLite(s,id,pitId,group=0){const n=get(s,id),pit=s.deposits.find(p=>p.id===pitId);if(!n||n.kind!=='hell'||n.group!==group||!pit||pit.amount<=0||n.pit===pitId)return false;n.pit=pitId;emit(s,'relocate',n,{pitId});return true;}
function duration(s,n){const c=s.revival?REVIVAL:null;
 const seconds=n.kind==='field'?(c?c.fieldSeconds:CONFIG.basicSeconds):(s.train?7:c?c.officeSeconds:CONFIG.plusSeconds)/(1+supportCount(n)*.2);
 return seconds/(n.group===0&&s.revival?.until>s.time?2:1);}
function fuelCost(s,n){const u=manager(s,n.group).upgrades;return n.kind==='field'?(s.revival?REVIVAL.fieldFuel:CONFIG.basicFuel)*(1+u.elite_team*.15+(u.mass+u.personal+u.conversion)*.25):((s.revival?REVIVAL.officeFuel:CONFIG.plusFuel)+u.choice)*(1+supportCount(n)*.15);}
function stats(s,group=0){const m=manager(s,group),workers=s.nodes.filter(n=>n.group===group&&['field','office'].includes(n.kind));return {supply:m.flow,demand:(s.train&&!group?s.revival.management||0:0)+workers.filter(n=>n.occupied).reduce((v,n)=>v+fuelCost(s,n)/duration(s,n),0),stored:workers.reduce((v,n)=>v+n.energy,0),empty:workers.filter(n=>!n.occupied).length,starved:workers.filter(n=>n.occupied&&!n.ready&&n.energy<.0001).length,pending:workers.filter(n=>n.ready).length};}
// The live HR round uses a faster economy than the original simulation fixtures.
const REVIVAL=Object.freeze({duration:480,grace:16,exchange:4,openingInterval:7,people:6,cost:36,seconds:10,cooldown:25,fieldSeconds:1,officeSeconds:9,
 chance:.055,fieldFuel:.3,officeFuel:6,officePacket:4,window:45,lead:12,limits:{outage:40,deficit:14,race:8}});
function startRevival(s){
 const r=s.revival={until:0,casts:0,history:[],phase:"growth",peak:9,failed:[],losses:0,notice:null,clock:{outage:0,deficit:0,race:0},
  live:false,epoch:null,total:0,deliveries:[],lastDelivery:0,lead:0,warning:null,collapse:null};
 for(let i=0;i<5;i++)Object.assign(manager(s,i),{opened:0,nextBranch:REVIVAL.openingInterval});
 for(const n of s.nodes)if(n.occupied){
  const m=manager(s,n.group),extra=n.kind==='office'?3:1;
  if(m.energy>=extra){m.energy-=extra;n.energy+=extra;}
 }
 for(let g=0;g<5;g++){
  worker(s,g,'office',false);worker(s,g,'field',false);
  const m=manager(s,g);
  for(let i=1;i<=2;i++)m.recruits.push({id:'start-'+g+'-'+i,name:'신입 '+i});
 }
 measureGrowth(s);return s;
}
// Remote branches are a view of the other four seats, not four local economies.
function exchange(s){return s.train?8:REVIVAL.exchange;}
function network(s){
 s.train=true;
 manager(s,0).energy+=54;
 return s;
}
function mirror(s,teams){
 for(const [index,team] of teams.entries()){
  const g=index+1;
  if(!team||g>4)continue;
  const lite=get(s,'l'+g);
  if(s.deposits[team.pit])lite.pit=s.deposits[team.pit].id;
  for(const kind of ['office','field']){
   const current=s.nodes.filter(n=>n.group===g&&n.kind===kind);
   if(current.length===team[kind]&&current.every(n=>n.occupied))continue;
   const remove=new Set(current.slice(team[kind]));
   s.nodes=s.nodes.filter(n=>!remove.has(n));
   for(const n of current)n.occupied=true;
   for(let j=current.length;j<team[kind];j++)worker(s,g,kind);
  }
 }
 measureGrowth(s);
}
function measureGrowth(s){
 const r=s.revival,counts=[0,0,0,0,0];
 for(const n of s.nodes)if(n.occupied&&(n.kind==='office'||n.kind==='field'))counts[n.group]++;
 for(let i=0;i<5;i++){
  const m=manager(s,i);m.departments=counts[i];
 }
 r.peak=Math.max(r.peak,counts[0]);
 const last=r.history.at(-1);
 if(!last||counts.some((v,i)=>v!==last.counts[i]))r.history.push({time:s.time,counts});
 while(r.history.length>1&&r.history[1].time<=s.time-REVIVAL.window)r.history.shift();
 const gains=counts.map((v,i)=>Math.max(0,v-r.history[0].counts[i]));
 r.lead=gains[0]-gains.slice(1).reduce((a,b)=>a+b,0)/4;
}
function revivalWait(s){
 const r=s.revival;
 return r?.casts?Math.max(0,Math.ceil(r.until+REVIVAL.cooldown-s.time)):0;
}
function revive(s){
 const r=s.revival,m=manager(s,0);
 if(!r||r.collapse||revivalWait(s)||m.recruits.length<REVIVAL.people||m.energy<REVIVAL.cost)return false;
 m.energy-=REVIVAL.cost;
 for(let i=0;i<REVIVAL.people;i++){
  const n=worker(s,0,i<4?'field':'office',false);n.occupied=true;
  n.person=m.recruits.shift();n.energy=5;n.openedAt=s.time;
  emit(s,'staff',n);
 }
 r.until=s.time+REVIVAL.seconds;r.casts++;r.refill=s.time;
 measureGrowth(s);emit(s,'revival',m);return true;
}
// The first new shipment takes over from the solo miner. Heartbeats carry a cumulative total.
function receiveShipment(s,{epoch,total,connected,mine,assignment}){
 const r=s.revival;
 if(!r||r.collapse||!epoch||!Number.isFinite(total))return;
 if(r.epoch!==epoch){r.epoch=epoch;r.total=total;}
 const pit=s.deposits[mine?.pit];
 if(connected&&pit&&mine.pit===assignment?.pit&&mine.revision===assignment.revision&&pit.id===get(s,'l0').pit){
  // Before the first delivery the solo miner still runs. Never replenish it on heartbeat.
  if(r.live||total>r.total||mine.remaining===0)pit.amount=mine.remaining;
 }
 if(s.drought>=Catalog.endgame.empty){r.total=total;return;}
 const amount=(total-r.total)*exchange(s);
 if(amount<=0)return;
 r.total=total;r.live=true;r.lastDelivery=s.time;
 r.deliveries.push({amount,time:s.time});manager(s,0).energy+=amount;
}
// A vacancy is an invitation to spend one recruit. Only filled posts count.
function deplete(s,elapsed){
 const {start,dry,empty}=Catalog.endgame;
 if(!Number.isFinite(elapsed)||elapsed<start)return;
 const prev=s.drought??start;
 s.drought=Math.max(prev,elapsed);
 const left=Catalog.fraction(s.drought),capacityLeft=Catalog.capacity(s.drought);
 // Apply the ratio only once per elapsed interval, including skipped frames.
 const keep=prev>=empty?0:Math.pow(Math.max(0,empty-s.drought)/(empty-prev),2);
 for(const pit of s.deposits)pit.amount=Math.min(pit.amount,Math.ceil(pit.reserve*left));
 for(const n of s.nodes){
  if(n.kind==='manager')n.energy=Math.min(n.energy*keep,capacityLeft*(s.drought>=dry?180:Infinity));
  else if(n.occupied)n.energy=Math.min(n.energy,capacity(n)*capacityLeft);
 }
}
function closureDelay(s){return s.train?23:REVIVAL.grace;}
function maintainDepartments(s,dt){
 const r=s.revival,removed=new Set(),empty=[0,0,0,0,0];
 for(const n of s.nodes){
  if(s.train&&n.group)continue;
  if(n.kind!=='office'&&n.kind!=='field')continue;
  if(!n.occupied){empty[n.group]++;continue;}
  // Finished plans can be reviewed before the worker needs another packet.
  if(n.ready&&s.time-n.proposal.createdAt>=12&&n.energy<.0001)hold(s,n.id,n.proposal.id,n.group);
  n.idle=n.energy<.0001&&!n.ready?(n.idle||0)+dt:0;
  if(n.idle+1e-7<closureDelay(s))continue;
  if(s.train&&!n.group&&n.kind==='field'&&!s.nodes.some(v=>v!==n&&!v.group&&v.kind==='field'&&v.occupied&&!removed.has(v)))continue;
  removed.add(n);
  if(!n.group){
   r.losses++;
   r.notice={text:(n.kind==='office'?'기획실':'전도실')+' 폐쇄 · 부서 −1',until:s.time+2};
  }
 }
 if(removed.size)s.nodes=s.nodes.filter(n=>!removed.has(n));
 for(let g=0;g<5;g++){
  const m=manager(s,g);
  if(s.train&&g)continue;
  if(empty[g]>=2||s.time<m.nextBranch)continue;
  const missing=kind=>!s.nodes.some(n=>n.group===g&&n.kind===kind);
  m.opened++;
  const kind=missing('field')?'field':missing('office')?'office':m.opened%3?'field':'office';
  worker(s,g,kind,false);
  m.nextBranch=s.time+(s.train?4.5:REVIVAL.openingInterval);
 }
}
// Multiplayer compares occupied branches, not empty slots or lifetime hires.
const balance=Object.freeze({growthStart:180,earlyLead:24,lateLead:16,leadAt:300,leadSeconds:12,dominanceMin:60,dominanceSeconds:18,shortageSeconds:24,overheadAt:100,overheadRate:.00095});
function upkeep(count){return balance.overheadRate*Math.max(0,count-balance.overheadAt)**2}
function monitorNetwork(s,m,r,dt){
 const b=balance,clock=r.clock;
 const fee=upkeep(m.departments);
 m.energy=Math.max(0,m.energy-fee*dt);
 r.management=fee;
 // Keep one cumulative sample per second, independent of render frame rate.
 const ledger=r.ledger??=[];
 // Minimum service budget per occupied department, with a small network floor.
 r.required=(r.required||0)+(Math.max(.55,m.departments*.083)+fee)*dt;
 const sec=Math.floor(s.time+1e-7);
 if(!ledger.length||ledger.at(-1).sec!==sec){
  ledger.push({sec,reserve:m.energy,required:r.required,received:r.total*exchange(s)});
  while(ledger.length>46)ledger.shift();
 }
 const old=ledger[0];
 // Reserve drawdown is actual net spending. An unfunded office still has a minimum budget.
 const received=r.total*exchange(s)-old.received;
 // A burst of legitimate spending and the scripted drought aren't operating losses.
 const spent=s.drought?0:old.reserve+received-m.energy;
 const minimum=r.required-old.required;
 r.gap=Math.max(minimum,Math.min(spent,minimum*1.2))-received;
 const short=s.time>=90&&ledger.length===46&&r.total>0&&r.gap>m.energy+12;
 clock.deficit=short?clock.deficit+dt:0;
 const total=r.history.at(-1).counts.reduce((a,v)=>a+v,0);
 const established=s.time>=b.growthStart;
 const dominant=established&&m.departments>=b.dominanceMin&&m.departments*2>=total;
 clock.monopoly=dominant?(clock.monopoly||0)+dt:0;
 clock.race=established&&r.lead>=(s.time<b.leadAt?b.earlyLead:b.lateLead)?clock.race+dt:0;
}
function checkStructure(s,dt){
 const r=s.revival,m=manager(s,0),c=REVIVAL;
 if(s.time<r.until&&s.time>=r.refill){bulkSupply(s);r.refill=s.time+.5;}
 maintainDepartments(s,dt);
 measureGrowth(s);
 const demand=s.train?0:stats(s).demand;
 r.clock.outage=r.live?s.time-r.lastDelivery:m.flow<.0001?r.clock.outage+dt:0;
 if(s.train)monitorNetwork(s,m,r,dt);
 else{
 r.clock.deficit=m.departments>9&&m.energy<3&&demand>m.flow&&m.flow>0?r.clock.deficit+dt:0;
 r.clock.race=r.lead>=c.lead?r.clock.race+dt:0;
 }
 r.warning=null;
 let reason=null;
 for(const [key,limit] of Object.entries(s.train?{monopoly:balance.dominanceSeconds,race:balance.leadSeconds,outage:r.total?65:95,deficit:balance.shortageSeconds}:c.limits)){
  const exposure=r.clock[key]/limit;
  if(exposure>=1-1e-7){reason=key;break;}
  if(exposure>=.35&&(!r.warning||exposure>r.warning.exposure))r.warning={key,exposure,seconds:Math.ceil(limit-r.clock[key])};
 }
 if(!s.drought&&s.deposits.every(p=>p.amount<=0))reason='depleted';
 if(!reason&&(!m.departments||(!m.recruits.length&&!s.nodes.some(n=>!n.group&&n.kind==='field'&&n.occupied))))reason='deficit';
 if(s.time+1e-7>=c.duration){s.time=c.duration;reason??='deadline';}
 if(s.train){
  r.risk=reason==='deficit'&&r.clock.deficit+1e-7<balance.shortageSeconds?null:reason;
  return;
 }
 if(reason){
  r.collapse={reason,time:s.time,departments:m.departments,peak:r.peak,casts:r.casts};
  emit(s,'collapse',m,{reason});
 }
}
function tick(s,dt){if(s.revival?.collapse)return;if(!Number.isFinite(dt)||dt<=0)return;dt=Math.min(dt,.1);s.time+=dt;const c=CONFIG;
 for(const n of s.nodes){if(s.train&&n.group)continue;if(n.kind==='hell'){const m=manager(s,n.group),u=m.upgrades;if(m.closed)continue;n.stress=Math.max(0,n.stress-(n.stopped?c.liteCooldownRecovery:c.liteRecovery)*(1+u.cooling*.6)*dt);if(n.stress<=45)n.safetyLock=false;n.stopped=Math.max(0,n.stopped-dt);n.boost=Math.max(0,n.boost-dt);if(n.group===0&&s.revival?.live){
  const r=s.revival;
  r.deliveries=r.deliveries.filter(d=>d.time>s.time-15);
  m.flow=r.deliveries.reduce((v,d)=>v+d.amount,0)/15;
  continue;
 }const pit=s.deposits.find(p=>p.id===n.pit),miners=s.nodes.filter(v=>v.kind==='hell'&&v.pit===n.pit&&!v.stopped&&!s.revival?.failed.includes(v.group)).length,wanted=n.stopped?0:pit.rate/Math.max(1,miners)*(1+u.mining*.25+u.output*.5)*(n.boost?(u.overdrive?4:c.whipMultiplier):1)*dt,amount=Math.min(pit.amount,wanted);pit.amount=Math.max(0,pit.amount-amount);const credit=amount*(s.revival?REVIVAL.exchange:1);m.flow=credit/dt;m.energy+=credit;}
 else if(n.occupied&&n.kind==='field'&&n.energy>0){const fuel=fuelCost(s,n),step=Math.min(1-n.progress,dt/duration(s,n),n.energy/fuel);n.progress+=step;n.energy=Math.max(0,n.energy-step*fuel);if(n.progress>=1-1e-8){const m=manager(s,n.group),u=m.upgrades;m.mails++;let success=random(s)<chance(s,n);if(!success&&u.followup&&n.energy>=1){n.energy-=1;success=random(s)<chance(s,n);emit(s,'retry',n);}if(success&&(!s.revival||m.recruits.length<12)){const count=Math.min(s.revival?12-m.recruits.length:Infinity,u.conversion&&random(s)<.1?8:u.mass&&random(s)<.3?3:1);for(let i=0;i<count;i++){const person={id:'r'+ ++s.personSerial,name:'신도 '+s.personSerial};m.recruits.push(person);m.recruitedTotal++;m.score++;}emit(s,'recruit',n,{amount:count});}else emit(s,'mail',n);n.progress=0;}}}
 for(let g=0;g<(s.train?1:5);g++){const m=manager(s,g),u=m.upgrades;if(m.closed)continue;const offices=s.nodes.filter(n=>n.group===g&&n.kind==='office'&&n.occupied&&!n.ready),hasPlans=Object.keys(PLANS).some(k=>planInfo(s,g,k).available&&!queuedPlans(s,g).some(v=>v.proposal.choices.includes(k)));if(hasPlans){if(u.joint){const target=offices.slice().sort((a,b)=>b.progress-a.progress)[0];if(target)for(const n of offices){const step=Math.min(1-target.progress,dt/duration(s,n),n.energy/fuelCost(s,n));target.progress+=step;n.energy=Math.max(0,n.energy-step*fuelCost(s,n));}}else for(const n of offices){const step=Math.min(1-n.progress,dt/duration(s,n),n.energy/fuelCost(s,n));n.progress+=step;n.energy=Math.max(0,n.energy-step*fuelCost(s,n));}const ready=offices.find(n=>n.progress>=1-1e-8);if(ready&&s.time>=m.nextProposalAt)makeProposal(s,ready);}
 if(u.auto_supply&&s.time>=m.nextAuto){m.nextAuto=s.time+c.automationSeconds;const candidates=s.nodes.filter(n=>n.group===g&&n.occupied&&!n.ready&&['field','office'].includes(n.kind)&&n.energy<capacity(n)).sort((a,b)=>{const priority=u.scheduled?Number(b.kind===m.supplyPriority)-Number(a.kind===m.supplyPriority):0;return priority||a.energy/capacity(a)-b.energy/capacity(b);});let supplied=0;for(const n of candidates){if(supply(s,n.id,g,true))supplied++;if(supplied>=(u.central?Infinity:u.wide?3:1))break;}}}
 if(s.bots)for(let g=s.managePlayer?0:1;g<(s.train?1:5);g++){const m=manager(s,g);if(m.closed||s.time<m.nextBot)continue;m.nextBot=s.time+.45+g*.08;const workers=s.nodes.filter(n=>n.group===g&&['field','office'].includes(n.kind)),vacant=workers.find(n=>!n.occupied),ready=workers.find(n=>n.ready),low=workers.filter(n=>n.occupied&&!n.ready&&n.energy<2).sort((a,b)=>a.energy-b.energy)[0];const lite=get(s,'l'+g);if(m.energy<12&&s.time>=m.nextRelocate){m.nextRelocate=s.time+20+g*4;const current=s.deposits.find(p=>p.id===lite.pit),estimate=p=>p.rate/(s.nodes.filter(n=>n.kind==='hell'&&n.pit===p.id&&n.id!==lite.id).length+1),next=s.deposits.filter(p=>p.amount>50).sort((a,b)=>estimate(b)-estimate(a))[0];if(next&&estimate(next)>estimate(current)*1.15)moveLite(s,lite.id,next.id,g);}if(vacant&&m.recruits.length)staff(s,vacant.id,m.recruits[0].id,g);else if(ready&&s.time>=m.approvalUntil){
  const reserve=g===0?1:8;
  const choice=ready.proposal.choices.find(k=>{const p=planInfo(s,g,k);return p.available&&m.energy>=p.cost+reserve;});
  // Let the paired manager wait for a shipment before returning the proposal.
  if(choice||g!==0||s.time-ready.proposal.createdAt>=6)decide(s,ready.id,ready.proposal.id,choice||null,g);
 }else if(low)supply(s,low.id,g);else{const lite=get(s,'l'+g),pit=s.deposits.find(p=>p.id===lite.pit);if(pit.amount<10){const next=s.deposits.filter(p=>p.amount>10).sort((a,b)=>b.rate-a.rate)[0];if(next)moveLite(s,lite.id,next.id,g);}else if(lite.stress<45&&random(s)<.2)click(s,lite.id,g);}}
 if(s.revival)checkStructure(s,dt);
}
 const api={balance,deplete,closureDelay,exchange,network,mirror,packetSize,REVIVAL,startRevival,revivalWait,revive,receiveShipment,CONFIG,PLANS,canStaff,supportCount,bulkSupply,chance,train,configure,create,get,click,supply,staff,decide,hold,queuedPlans,moveLite,tick,capacity,planInfo,duration,fuelCost,stats,reactToWhip,growth:()=>({available:false})};if(typeof module!=='undefined')module.exports=api;root.HRModel=api;
})(typeof window==='undefined'?globalThis:window);
