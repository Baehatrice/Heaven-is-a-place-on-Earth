(()=>{'use strict';const $=id=>document.getElementById(id),M=window.HellModel;let state=M.create(),last=performance.now(),uiAt=0,muted=false,audio,pair=null,epoch=null,pressure=0,keys=new Set(),look=null,oreDrag=null,selected=null,shipping=false,pileKey='',cargoKey='',polling=false,active=true,lastSound=0,miningTarget=null,hitFlashUntil=0;
if(window.Train){
 if(Train.previous)Object.assign(state,Train.previous);
 Train.snapshot=()=>state;
 Train.sync=v=>{if(v.ending?.result?.reason==='depleted')M.deplete(state,DepositCatalog.endgame.fall);};
 window.addEventListener('faith-lost',()=>{keys.clear();look=null;cancelDrag();});
}
state.paused=true;$('work-leaflet').showModal();$('work-leaflet').addEventListener('cancel',e=>e.preventDefault());
let ended=false;
function beginShift(){state.paused=false;last=performance.now();$('work-leaflet').close();keys.clear();}
$('work-ready').onclick=()=>{audio?.resume().catch(()=>{});if(window.Duo)Duo.ready();else beginShift();};
if(window.Duo){
 $('reset').hidden=true;
 window.addEventListener('duo-start',beginShift);
 window.addEventListener('duo-end',()=>{ended=true;state.paused=true;keys.clear();look=null;cancelDrag();});
}
let pileWidth=0;new ResizeObserver(entries=>{const width=entries[0].contentRect.width;if(Math.abs(width-pileWidth)>1){pileWidth=width;pileKey='resize';render();}}).observe($('pile'));
const clientId=sessionStorage.getItem('hell-client')||crypto.randomUUID();sessionStorage.setItem('hell-client',clientId);const scene=HellScene.create($('mine-map'),$('minimap'),()=>state);
// pickaxe.wav: three rock strikes and a heavier break, 500 ms per slot. Whip crack begins at 2s.
let pickaxeBuffer,previousHit=0;
async function primePickaxe(){
 try{
  audio??=new AudioContext();
  const response=await fetch('pickaxe.wav');
  if(response.ok)pickaxeBuffer=await audio.decodeAudioData(await response.arrayBuffer());
 }catch{/* Keep the synthesized strike if decoding is unavailable. */}
}
primePickaxe();
function playPickaxe(broken){
 const source=audio.createBufferSource(),gain=audio.createGain();
 if(!broken)previousHit=(previousHit+1+Math.floor(Math.random()*2))%3;
 source.buffer=pickaxeBuffer;
 source.playbackRate.value=(broken ? 0.94:1)+Math.random()*.06-.03;
 gain.gain.value=broken ? 0.84:.56;
 source.connect(gain).connect(audio.destination);
 source.start(0,(broken?3:previousHit)*.5,.5);
}
function sound(strike=null){if(muted||(!strike&&performance.now()-lastSound<40))return;lastSound=performance.now();try{audio??=new AudioContext();audio.resume();if(strike&&pickaxeBuffer)return playPickaxe(strike.broken);const t=audio.currentTime,base=strike?950+strike.tier*220:620,tail=strike?.broken?.3:.16;[1,1.47,2.13].forEach((ratio,i)=>{const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.setValueAtTime(base*ratio*(.96+Math.random()*.08),t);o.frequency.exponentialRampToValueAtTime(base*ratio*.88,t+tail);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.055/(i+1),t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+tail);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+tail+.02);});}catch{}}
const whipOrders=['빨리 생산해라!','더 깊이 캐라!','유황을 올려라!','쉴 틈이 어딨나!','두 배로 캐라!','당장 봉헌해라!','위층이 기다린다!','손을 멈추지 마라!'];
let whipNoticeUntil=0,nextOrder=0;
function playWhip(){
 if(muted||!audio||!pickaxeBuffer||pickaxeBuffer.duration<=2)return;
 audio.resume().catch(()=>{});
 const src=audio.createBufferSource(),gain=audio.createGain();
 src.buffer=pickaxeBuffer;
 gain.gain.value=.82;
 src.connect(gain).connect(audio.destination);
 src.start(0,2);
}
function receiveWhips(count){
 const boosted=M.whip(state,count);
 if(state.paused)return;
 playWhip();
 if(state.raveLeft)service.whip(true);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const notice=$('whip-notice'),screen=$('whip-screen');
 whipNoticeUntil=performance.now()+(boosted?3000:950);
 notice.hidden=false;
 $('whip-order').textContent=whipOrders[nextOrder];
 nextOrder=(nextOrder+1)%whipOrders.length;
 $('whip-count').textContent='채찍질 '+state.whipCount+'회';
 $('whip-effect').textContent=boosted?'파쇄 ×2 · 3초':'상층 독촉';
 const strike=(el,frames,duration)=>{
  el.getAnimations().forEach(a=>a.cancel());
  el.animate(frames,{duration,easing:'linear'});
 };
 strike(screen,[{opacity:0},{opacity:reduced?.35:1,offset:.14},{opacity:0}],680);
 if(reduced)return;
 strike($('whip-cut'),[
  {transform:'scaleX(0)',opacity:1},{transform:'scaleX(1)',opacity:1,offset:.25},
  {transform:'scaleX(1.1)',opacity:0}
 ],410);
 strike(notice,[
  {transform:'rotate(-11deg) scale(.5)',opacity:0},
  {transform:'rotate(-11deg) scale(1.25)',opacity:1,offset:.1},
  {transform:'rotate(-7deg) scale(1)',offset:.23},
  {transform:'rotate(-7deg) scale(1)',offset:.65},
  {transform:'rotate(-5deg) scale(.68)'}
 ],990);
 strike(document.querySelector('.terminal'),[
  {transform:'translate(0)'},{transform:'translate(-7px,3px)',offset:.3},
  {transform:'translate(4px,-2px)',offset:.55},{transform:'translate(-2px,1px)',offset:.75},
  {transform:'translate(0)'}
 ],250);
}
function applyPair(data){if(epoch!==data.epoch){epoch=data.epoch;state.revision=0;pressure=data.pressure;}pair=data;active=true;$('connection').title='';if(!state.raveLeft&&data.assignment.revision>state.revision){const initial=state.revision===0&&state.time<3&&data.assignment.pit===state.pit;M.assign(state,data.assignment.pit,data.assignment.revision);if(initial)state.transition=0;else{keys.clear();cancelDrag();miningTarget=null;}const issuer=document.createElement('span');
 issuer.textContent=data.assignment.by+' 명령';issuer.title=issuer.textContent;
 $('order').replaceChildren(issuer,document.createTextNode('매장지 '+(data.assignment.pit+1)+' · '+M.sites[data.assignment.pit].name));}
 if(data.pressure>pressure){const count=data.pressure-pressure;pressure=data.pressure;if(Date.now()-(data.lastWhipAt||0)<5000)receiveWhips(count);}
 render();}
async function request(command,data={}){const options={method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role:'lite',clientId,command,pit:state.pit,revision:state.revision,remaining:M.siteRemaining(state),mode:state.raveLeft?'rave':'mining',paused:state.paused,...window.Duo?.fields(),...data})};
 let result;
 if(window.Train){
  try{result=await Faith.send('/api/pair',options);}
  catch(e){
   if(command!=='ship'||e.status)throw e;
   result=await Faith.send('/api/pair',options);
  }
 }else{
  const r=await fetch('/api/pair',options);result=await r.json();
  if(!r.ok)throw Error(result.error||'연결 실패');
 }
 window.Duo?.update(result);if(!result.reload&&!ended)applyPair(result);return result;}
async function poll(){if(polling||(window.Train&&ended))return;polling=true;try{await request('heartbeat');}catch(e){window.Duo?.error(e.message);active=false;$('connection').textContent='연결 끊김';state.notice=e.message;$('connection').title=e.message;}finally{polling=false;}}const preview=location.hash==='#idol';
if(!preview){setInterval(poll,400);poll();}
let cartWarningUntil=0;
function perform(type,data){
 if(type==='load'&&state.cart.length>=M.rules.cartCapacity){
  cartWarningUntil=performance.now()+2000;
  render();
  return false;
 }
 const ok=M.act(state,type,data);if(ok){sound(type==='mine'?state.lastStrike:null);render();}else{if(type==='mine')state.notice=state.transition?'배치 이동 중입니다.':state.raveLeft?'쾌락대각성운동 중에는 노동하지 않습니다.':state.blockedYield> M.rules.storageCapacity-state.pile.length-state.cart.length?state.notice:'광맥에 접근';render();}return ok;}

const starNames=M.patrons.map(p=>[p.id,p.name]);
let starVisit=null,starWait=12+Math.random()*8;
function dismissStar(){if(starVisit)starVisit.button.hidden=true;starVisit=null;starWait=16+Math.random()*18;}
const stars=starNames.map(([id,name])=>{const b=document.createElement('button');b.className='floating-popstar';b.dataset.star=id;b.hidden=true;b.innerHTML=`<img src="/Heaven-is-a-place-on-Earth/play/assets/portrait-${id}.png" alt="${name}">`;b.setAttribute('aria-label',name+' 잡기 · 유황 5개 후원');b.title=name+' · 유황 5개 후원';b.onclick=()=>{if(!starVisit||starVisit.button!==b||shipping||state.paused||state.transition||state.raveLeft)return;if(state.pile.length<5){state.notice='후원에는 보관함의 유황 5개가 필요합니다.';render();return;}if(perform('capture',{starId:id})){dismissStar();state.notice=name+' · 봉안 '+state.donations+'/5';render();}};$('popstars').append(b);return b;});
function updateStars(dt){if(state.paused)return;if(state.transition>0||state.raveLeft>0){if(starVisit)dismissStar();return;}if(!starVisit){starWait-=dt;if(starWait>0)return;const missing=stars.filter(b=>state.patronGifts[b.dataset.star]===undefined);if(!missing.length)return;const button=missing[Math.floor(Math.random()*missing.length)];starVisit={button,left:7,x:.12+Math.random()*.65,y:.18+Math.random()*.45,vx:(Math.random()<.5?-1:1)*.1,vy:(Math.random()<.5?-1:1)*.06};button.hidden=false;}
 const v=starVisit;v.left-=dt;if(v.left<=0){dismissStar();return;}v.x+=v.vx*dt;v.y+=v.vy*dt;if(v.x<.03||v.x>.84){v.x=Math.max(.03,Math.min(.84,v.x));v.vx*=-1;}if(v.y<.12||v.y>.72){v.y=Math.max(.12,Math.min(.72,v.y));v.vy*=-1;}v.button.style.left=v.x*100+'%';v.button.style.top=v.y*100+'%';}
const gallery=M.patrons.map(p=>{const frame=document.createElement('button');
 frame.type='button';frame.disabled=true;frame.className='patron-frame';
 frame.onclick=()=>{
  if(!state.raves){state.offerDeclined=false;renderStars();return;}
  if(!shipping&&perform('replay',{starId:p.id}))service.update();
 };
 frame.innerHTML=`<img src="/Heaven-is-a-place-on-Earth/play/assets/portrait-${p.id}.png" alt="${p.name}"><span></span>`;$('patron-gallery').append(frame);return {frame,id:p.id,name:p.name};});
for(const {frame} of gallery){
 const portrait=frame.querySelector('img').cloneNode();portrait.hidden=false;
 $('offer-stars').append(portrait);
}
$('patron-decline').onclick=()=>{state.offerDeclined=true;renderStars();$('mine-map').focus({preventScroll:true});};
$('patron-donate').onclick=()=>{if(shipping||state.paused||state.offerDeclined||state.raves)return;if(perform('donate'))service.update();};
const patronWall=document.querySelector(".patron-wall");
function renderStars(){
 const collected=Object.keys(state.patronGifts).length,due=M.giftDue(state);
 const replay=state.raves>0,blocked=state.paused||state.transition>0||state.raveLeft>0;
 const reopen=state.offerDeclined&&!replay&&collected===M.patrons.length;
 patronWall.hidden=collected===0;
 patronWall.classList.toggle('encore',replay);
 for(const {frame,id,name} of gallery){
  const caught=state.patronGifts[id]!==undefined;
  frame.classList.toggle('collected',caught);
  frame.disabled=(!replay&&!reopen)||blocked||shipping;
  frame.querySelector('img').hidden=!caught;
  frame.querySelector('span').textContent=replay?'▶ 또 보기':reopen?'기증하기':caught?state.patronGifts[id]+' / '+M.rules.patronTarget:'?';
  frame.title=name+(replay?' · 유황 없이 다시 열기':reopen?' · 기증창 열기':' · 유황 '+(state.patronGifts[id]||0)+' / '+M.rules.patronTarget);
  frame.setAttribute('aria-label',frame.title);
 }
 $('patron-count').textContent=collected+' / '+M.patrons.length;
 $('patron-offer').hidden=!!state.offerDeclined||replay||collected!==M.patrons.length||blocked;
 $('patron-donate').disabled=shipping||state.pile.length<due;$('patron-donate-cost').textContent='유황 '+due+' 기증';$('patron-shortage').textContent=state.pile.length<due?'유황 '+(due-state.pile.length)+' 부족':'';$('popstars').hidden=blocked||!starVisit;stars.forEach(b=>{b.disabled=blocked||shipping;});}
function oreButton(n,i,loaded=false){const b=document.createElement('button');b.className='ore';b.dataset.ore=n.id;b.setAttribute('aria-label','유황 '+n.id+(loaded?' · 적재됨':' · 봉헌함으로 옮기기'));const cols=loaded?6:Math.max(3,Math.floor(($('pile').clientWidth-20)/29));if(loaded){b.style.left=i%cols*22+'px';b.style.bottom=Math.floor(i/cols)*20+'px';}if(!loaded){b.onpointerdown=e=>{if(state.paused||state.raveLeft||state.transition||shipping)return;e.preventDefault();selected=n.id;oreDrag={id:n.id,x:e.clientX,y:e.clientY};$('drag-ore').hidden=false;moveDrag(e);b.setPointerCapture(e.pointerId);};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(perform('load',{id:n.id}))selected=null;}};}else{b.onclick=()=>{if(!shipping)perform('unload',{id:n.id});};b.title='클릭하면 더미로 내리기';}return b;}
function moveDrag(e){if(!oreDrag)return;$('drag-ore').style.left=e.clientX-17+'px';$('drag-ore').style.top=e.clientY-16+'px';const r=$('cart').getBoundingClientRect();$('cart').classList.toggle('over',e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom);}
function cancelDrag(){oreDrag=null;$('drag-ore').hidden=true;$('cart').classList.remove('over');}
window.addEventListener('pointermove',moveDrag);window.addEventListener('pointerup',e=>{if(!oreDrag)return;const id=oreDrag.id,r=$('cart').getBoundingClientRect(),inside=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;cancelDrag();if(inside){perform('load',{id});}else state.notice='유황을 봉헌함 안에 놓으세요.';render();});window.addEventListener('pointercancel',cancelDrag);
function miningHud(){const hud=$('mining-hud');if(!miningTarget){hud.hidden=true;return;}hud.hidden=false;const {x,z}=miningTarget,info=M.oreInfo(state,x,z),left=M.remaining(state,x,z),hit=state.lastStrike,flash=performance.now()<hitFlashUntil&&hit?.key===info.key;const hits=flash?hit.hits:info.hits,required=flash?hit.required:info.required;hud.classList.toggle('broken',!!flash&&hit.broken);$('ore-kind').textContent=left?info.label:'광맥 고갈';$('hit-count').textContent=flash&&hit.broken?'+'+hit.amount:left?hits+' / '+required:'0';$('fracture-fill').style.width=(left||flash?100*hits/required:0)+'%';$('ore-left').textContent=left?'완전 파쇄 시 유황 +'+info.yield:'채굴 완료';}
function render(){miningHud();$('whip-notice').hidden=state.whipLeft<=0&&performance.now()>whipNoticeUntil;if(state.whipLeft>0)$('whip-effect').textContent='파쇄 ×2 · '+Math.ceil(state.whipLeft)+'초';const held=state.pile.length+state.cart.length,free=M.rules.storageCapacity-held,blocked=held>=M.rules.storageCapacity||state.blockedYield>free;$('storage-count').textContent=held+' / '+M.rules.storageCapacity;$('storage-fill').style.width=held/M.rules.storageCapacity*100+'%';
 if(state.cart.length<M.rules.cartCapacity)cartWarningUntil=0;
 const cartBlocked=performance.now()<cartWarningUntil;
 const title=$('storage-warning-title'),warning=cartBlocked?'봉헌함이 가득 찼습니다':'유황 보관 공간 부족';
 if(title.textContent!==warning)title.textContent=warning;
 $('storage-warning').hidden=!(cartBlocked||blocked);
 $('storage-meter').classList.toggle('full',blocked);$('transfer-progress').style.width=(1-state.transition/2.6)*100+'%';$('transfer-countdown').textContent=Math.ceil(state.transition)+'초';const theme=M.site(state);$('location').textContent='매장지 '+String(state.pit+1).padStart(2,'0');$('terrain-name').textContent=theme.name;$('terrain-name').title=theme.condition+' · '+theme.pressure+' atm · 기준 2회/초 타격 (이동·봉헌 제외)';$('pit-rate').textContent='예상 '+theme.rate.toFixed(1)+'/s · '+theme.pressure+' atm';
 $('pit-stock').textContent='잔량 '+M.siteRemaining(state)+' / '+theme.reserve;
 const standing=pair?.liteStanding;
 $('lite-rank').textContent=standing?standing.rank+'위 / '+standing.count:window.Train?'—':'1위 / 1';
 $('lite-total').textContent=pair?.total??state.fuel;$('coordinates').textContent=`X ${state.position.x.toFixed(1)} / Z ${state.position.z.toFixed(1)}`;$('mined').textContent='TOTAL '+String(state.mined).padStart(4,'0');$('pile-count').textContent=state.pile.length;$('cart-count').textContent=state.cart.length+' / '+M.rules.cartCapacity;$('delivered').textContent=state.fuel;$('feedback').textContent=state.notice;$('manager').textContent=pair?.npc?'NPC PRO · '+pair.npc.departments+'곳':pair?.proOnline?(pair.partner||'PRO 01')+' · 접속 중':'NPC PRO';$('connection').textContent=active?(pair?.npc?'NPC PRO ↔ LITE 01':pair?.proOnline?(pair.partner||'PRO 01')+' ↔ LITE 연결':'NPC PRO ↔ LITE 01'):'공급 연결 대기';renderStars();$('dispatch').disabled=!active||shipping||state.paused||state.raveLeft>0||state.transition>0||!state.cart.length||!!pair?.broken;$('delivery-status').textContent=pair?.broken?'공급선 단절 · PRO의 복구가 필요합니다.':pair?.proOnline?'PRO 공급':'NPC 공급';$('transfer').hidden=state.transition<=0;$('transfer-destination').textContent='매장지 '+(state.pit+1)+' / '+theme.name;$('rave').hidden=state.raveLeft<=0;
 const pk=state.pile.map(n=>n.id).join(',');if(pk!==pileKey&&!oreDrag){pileKey=pk;const contents=state.pile.map((n,i)=>oreButton(n,i));if(!contents.length){const empty=document.createElement('span');empty.className='empty-pile';empty.textContent='유황 없음';contents.push(empty);}const stack=document.createElement('div');stack.className='pile-stack';stack.append(...contents);$('pile').replaceChildren(stack);}
 const ck=state.cart.map(n=>n.id).join(',');if(ck!==cargoKey){cargoKey=ck;$('cargo').replaceChildren(...state.cart.map((n,i)=>oreButton(n,i,true)));}}
$('mine-map').addEventListener('contextmenu',e=>e.preventDefault());$('mine-map').addEventListener('pointerdown',e=>{if(state.raveLeft)return;if(e.button===2){look={x:e.clientX,yaw:state.yaw};e.currentTarget.setPointerCapture(e.pointerId);}else if(e.button===0){e.currentTarget.focus({preventScroll:true});const tile=scene.pick(e.clientX,e.clientY);if(tile&&perform('mine',tile)){miningTarget=tile;hitFlashUntil=performance.now()+650;scene.strike(tile,state.lastStrike);miningHud();}else if(!tile){state.notice='광맥에 접근';render();}}});$('mine-map').addEventListener('pointermove',e=>{if(look&&!state.raveLeft&&!state.paused&&!state.transition)state.yaw=look.yaw+(e.clientX-look.x)*.005;scene.point(e.clientX,e.clientY);const t=scene.pick(e.clientX,e.clientY);if(t){miningTarget=t;miningHud();}$('target-label').textContent=t?(M.remaining(state,t.x,t.z)?`${M.oreInfo(state,t.x,t.z).label} · 잔여 ${M.remaining(state,t.x,t.z)}`:'고갈된 지면 / 광맥 없음'):'광맥 근처로 이동하세요';});$('mine-map').addEventListener('pointerup',()=>look=null);$('mine-map').addEventListener('pointercancel',()=>look=null);$('mine-map').addEventListener('pointerleave',()=>scene.leave());
window.addEventListener('keydown',e=>{if(['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;const k=e.key.toLowerCase();if('wasdqe'.includes(k)&&k.length===1){e.preventDefault();keys.add(k);}});window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>{keys.clear();look=null;cancelDrag();});document.addEventListener('visibilitychange',()=>{if(document.hidden){keys.clear();look=null;cancelDrag();}});for(const b of document.querySelectorAll('[data-key]')){b.onpointerdown=e=>{e.preventDefault();keys.add(b.dataset.key);b.setPointerCapture(e.pointerId);};b.onpointerup=b.onpointercancel=()=>keys.delete(b.dataset.key);}
$('dispatch').onclick=async()=>{if(shipping||$('dispatch').disabled)return;shipping=true;render();const amount=state.cart.length,shipmentId=state.cart.map(n=>n.id).join('-');try{await request('ship',{amount,shipmentId});const wasTransition=state.transition,wasPaused=state.paused;state.transition=0;state.paused=false;M.act(state,'dispatch');state.transition=wasTransition;state.paused=wasPaused;document.body.classList.add('shipping');setTimeout(()=>document.body.classList.remove('shipping'),700);}catch(e){state.notice=e.message+' · 적재물은 그대로 보관됩니다.';}finally{shipping=false;render();}};
$('mute').onclick=()=>{muted=!muted;$('mute').textContent=muted?'♪':'♫';$('mute').title=muted?'소리 켜기':'소리 끄기';$('mute').setAttribute('aria-pressed',String(muted));};$('reset').onclick=()=>{if(preview||shipping||state.raveLeft)return;state=M.create();nextCall=7;callIndex=0;dismissStar();state.paused=true;$('work-leaflet').showModal();miningTarget=null;state.serial=Date.now();pileKey=cargoKey='reset';cancelDrag();if(pair){M.assign(state,pair.assignment.pit,pair.assignment.revision);state.transition=0;}render();};
function createService(){
 const stage=$('rave'),canvas=$('ritual'),g=canvas.getContext('2d'),tau=2*Math.PI,beat=60/128;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const neon=['#ff25be','#18faff','#bcff00','#974cff','#ffc134'];
 function sprite(name){
  const image=new Image();image.src='/Heaven-is-a-place-on-Earth/play/assets/hell-'+name+'.png';return image;
 }
 const idol=sprite('idol-gilt'),rig=sprite('rig'),speaker=sprite('speaker');
 let live=false,t=0,w,h,L,R,mid,prev,drag,stock,ash,drop,swayUntil,cheer,slash,nextBeat,highY,lastUp,particles=[];
 const ore=new Image();ore.src='/Heaven-is-a-place-on-Earth/play/assets/sulfur-pixel-v1.png';
 function tone(start,end,duration,gain,type='sine',delay=0){
  if(muted||!audio)return;
  const o=audio.createOscillator(),v=audio.createGain(),at=audio.currentTime+delay;
  o.type=type;o.frequency.setValueAtTime(start,at);o.frequency.exponentialRampToValueAtTime(end,at+duration);
  v.gain.setValueAtTime(.0001,at);v.gain.linearRampToValueAtTime(gain,at+.006);v.gain.exponentialRampToValueAtTime(.0001,at+duration);
  o.connect(v).connect(audio.destination);o.start(at);o.stop(at+duration);
 }
 function noise(freq,len,vol){
  if(!audio||muted)return;
  const n=audio.createBuffer(1,Math.ceil(audio.sampleRate*len),audio.sampleRate),data=n.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length)**2;
  const source=audio.createBufferSource(),band=audio.createBiquadFilter(),gain=audio.createGain();
  source.buffer=n;band.type='bandpass';band.frequency.value=freq;gain.gain.value=vol;
  source.connect(band).connect(gain).connect(audio.destination);source.start();
 }
 function burst(x,y,num,color,rain=false){
  for(let i=0;i<num;i++)particles.push({x:rain?Math.random()*w:x,y:rain?0:y,vx:(Math.random()-.5)*550,vy:rain?Math.random()*220:-Math.random()*510,col:color||neon[i%5],life:1+Math.random()*.6});
  if(particles.length>600)particles.splice(0,particles.length-600);
 }
 function hit(name){
  stage.dataset.action=name;
 }
 // Encore mixer. Pads latch between performances, gestures last for one show.
 const pads=new Set(),held=new Set(),turn=[0,0];
 let orbit=0,arcAngle=null,ecstasy=0;
 const kit=[
  ['번개 · 스네어','M19 1L5 18H14L10 31L27 12H17Z'],
  ['황금 고리 · 종','M16 3L20 10L28 14V21L20 29H12L4 21V14L12 10Z M16 12L10 18L16 24L22 18Z'],
  ['별 터널 · 아르페지오','M16 1L20 12L31 16L20 20L16 31L12 20L1 16L12 12Z'],
  ['관중 · 박수','M3 3H7L12 15H20L25 3H29L26 17L21 22V31H11V22L6 17Z M11 8a5 5 0 1 0 10 0a5 5 0 1 0-10 0'],
  ['거울 분신 · 화음','M2 8L12 3V29L2 24Z M30 8L20 3V29L30 24Z M15 1H17V31H15Z'],
  ['레이저 · 전자음','M3 2L30 14L2 9Z M3 12L30 16L3 20Z M3 23L30 18L3 30Z'],
  ['행성 · 저음','M6 16a10 10 0 1 0 20 0a10 10 0 1 0-20 0 M1 25L30 5L31 9L2 29Z'],
  ['미러볼 · 하이햇','M15 1H17V6H15Z M4 18a12 12 0 1 0 24 0a12 12 0 1 0-24 0 M8 12H13V17H8Z M16 18H21V23H16Z M13 8H18V12H13Z']
 ];
 function sample(i,n){
  const base=220*2**(turn[0]/360);
  switch(i){
   case 0:noise(3800,.19,.17);tone(200,60,.12,.08);break;
   case 1:tone(base*4,base*4,.6,.046);tone(base*6,base*6,.42,.025);break;
   case 2:{const f=base*[1,1.5,2,3][n%4];tone(f,f,.16,.055,'triangle');break}
   case 3:noise(1400,.12,.26);break;
   case 4:for(const k of [1,1.25,1.5])tone(base*k,base*k,.75,.032,'triangle');break;
   case 5:tone(base*8,70,.24,.05,'sawtooth');break;
   case 6:tone(base/2,base/5,.38,.13);break;
   case 7:noise(9800,.09,.16);break;
  }
 }
 function mixerBeat(n){
  for(const i of pads)if(n%[4,8,1,4,8,4,2,2][i]===[2,0,0,2,0,3,0,1][i])sample(i,n);
  if(held.has(0)){burst(mid,0,38,'#ffe646',true);tone(660+n%4*110,1320,.2,.045)}
  if(held.has(1)){burst(L,460,44,'#ff6424');burst(R,460,44,'#ffdb00');noise(580,.32,.28)}
 }
 for(let side=0;side<2;side++){
  const rack=document.createElement('div');
  rack.className='mix-rack '+(side?'prism':'scratch');
  const make=(label,cls,html)=>{
   const b=document.createElement('button');b.type='button';b.className=cls;
   b.title=label;b.setAttribute('aria-label',label);b.innerHTML=html;rack.append(b);return b;
  };
  const disc=make((side?'조명':'음정')+' · 드래그로 돌리기','mix-disc','<i></i><b>↻</b>');
  let angle=null,lastSound=-1;
  const bearing=e=>{const r=disc.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
  function spin(delta){
   turn[side]=(turn[side]+delta+360)%360;
   disc.style.setProperty('--angle',turn[side]+'deg');
   if(side)document.body.style.setProperty('--mix-hue',turn[1]+'deg');
   if(t-lastSound>.065||t<lastSound){
    lastSound=t;tone(150+turn[side]*2,delta>0?1100:80,.12,.065,'triangle');
    burst(side?R:L,345,18,neon[side]);
   }
  }
  disc.onpointerdown=e=>{if(e.button)return;disc.setPointerCapture(e.pointerId);angle=bearing(e);spin(36)};
  disc.onpointermove=e=>{if(angle===null)return;const a=bearing(e);spin((a-angle)*180/Math.PI);angle=a};
  disc.onlostpointercapture=()=>angle=null;
  disc.onclick=e=>{if(!e.detail)spin(36)};

  for(let i=side*4;i<side*4+4;i++){
   const [name,path]=kit[i];
   const b=make(name,'mix-pad','<svg viewBox="0 0 32 32" aria-hidden="true"><path fill-rule="evenodd" d="'+path+'"/></svg>');
   b.style.setProperty('--ink',neon[(i+1)%5]);b.setAttribute('aria-pressed','false');
   b.onclick=()=>{
    if(!live)return;
    if(pads.has(i))pads.delete(i);else pads.add(i);
    b.setAttribute('aria-pressed',String(pads.has(i)));sample(i,0);
    burst(side?R:L,320,40,neon[(i+1)%5]);hit('MIX '+i);
   };
  }
  const hold=make((side?'화염':'황금비')+' · 길게 누르기','mix-hold',side?'♨':'◆');
  const press=()=>{held.add(side);hold.classList.add('pushed');burst(side?R:L,390,48);tone(side?150:440,side?40:1320,.35,.12)};
  const release=()=>{held.delete(side);hold.classList.remove('pushed')};
  hold.onpointerdown=e=>{if(!e.button){hold.setPointerCapture(e.pointerId);press()}};
  hold.onlostpointercapture=hold.onpointerup=hold.onpointercancel=release;
  hold.onclick=e=>{if(!e.detail){press();release()}};
  $('awakening').append(rack);
 }
 function mixLights(pulse){
  const clock=reduced?0:t,peak=t<ecstasy;
  g.save();g.lineWidth=2;
  if(pads.has(2)||peak){
   for(let i=0;i<88;i++){
    const a=i*2.4+clock*.36,r=80+((i*67+clock*(peak?520:150))%620);
    g.strokeStyle=neon[i%5];g.beginPath();g.moveTo(mid+r*Math.cos(a),265+r*Math.sin(a));
    g.lineTo(mid+(r+r*.08)*Math.cos(a),265+(r+r*.08)*Math.sin(a));g.stroke();
   }
  }
  if(pads.has(5)||peak){
   g.globalAlpha=.6;
   for(const x of [0,w])for(let j=0;j<10;j++){
    g.strokeStyle=neon[j%5];g.beginPath();g.moveTo(x,455);g.lineTo(mid+w*.42*Math.sin(clock*1.9+j*.13+x),0);g.stroke();
   }
   g.globalAlpha=1;
  }
  if(pads.has(0)&& (reduced||t%beat<.22)){
   for(const x of [L,R]){
    g.beginPath();g.moveTo(x,360);
    for(let k=1;k<14;k++)g.lineTo(x+Math.sin(k*24+Math.floor(clock/beat))*44,360-k*29);
    g.lineWidth=7;g.strokeStyle='#8734ff';g.stroke();g.lineWidth=2;g.strokeStyle='white';g.stroke();
   }
  }
  if(pads.has(1)||peak){
   for(let j=0;j<7;j++){
    g.beginPath();g.strokeStyle=peak?neon[j%5]:'#ffdf59';g.ellipse(mid,244,148+j*14,54+j*8,clock*1.4+j*.43,0,tau);g.stroke();
   }
  }
  if(pads.has(4)&&idol.naturalWidth){
   g.globalAlpha=.55;g.globalCompositeOperation='lighter';
   for(const d of [-1,1]){
    g.save();g.translate(mid+d*188,94);g.rotate(Math.sin(clock*4)*d*.28);
    g.drawImage(idol,-51,0,102,255);g.restore();
   }
   g.globalAlpha=1;g.globalCompositeOperation='source-over';
  }
  if(pads.has(6))for(let i=0;i<6;i++){
   const a=i*tau/6+clock*1.6;gem(mid+Math.cos(a)*w*.37,242+Math.sin(a)*165,15+8*Math.sin(a),neon[i%5]);
  }
  if(pads.has(7))for(const x of [L,R]){
   g.fillStyle='#b0edff';g.fillRect(x,0,2,89);
   circle(x,94,44,'#17043c');
   for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)if(i*i+j*j<20){
    g.fillStyle=(i+j+Math.floor(clock*5))%5?neon[(i+10)%5]:'white';g.fillRect(x+i*9-4,90+j*9,7,7);
   }
  }
  g.restore();
 }
 const divers=[];
 function crowdAt(x,y){return (pads.has(3)||cheer>t)&&y>516&&Math.abs(x-mid)>120}
 function toss(x,y){
  let d=divers.find(v=>Math.hypot(v.x-x,v.y-y)<42);
  if(!d){
   if(!crowdAt(x,y))return false;
   if(divers.length>=10)divers.shift();
   d={x,y:540,jumps:0};divers.push(d);
  }
  d.vx=(x<mid?1:-1)*(175+Math.random()*110);d.vy=-Math.min(770,580+d.jumps*55);
  d.jumps++;d.bounce=1;cheer=t+1.5;
  tone(250+70*d.jumps,1200,.32,.06,'triangle');burst(x,y,44);hit('STAGE DIVE');return true;
 }
 function mixFront(dt){
  const clock=reduced?0:t;
  g.save();
  if(pads.has(3)||cheer>t){
   for(let j=0;j<w/22;j++){
    const x=j*22;if(Math.abs(x-mid)<120)continue;
    const y=554+Math.sin(clock*13+j*2)*11;
    g.strokeStyle=neon[j%5];g.lineWidth=5;circle(x,y,7,'#21023a');
    g.fillStyle='#21023a';g.fillRect(x-8,y+8,16,66);g.beginPath();
    g.moveTo(x-10,y-14);g.lineTo(x-5,y+10);g.lineTo(x+5,y+10);g.lineTo(x+10,y-14);g.stroke();
   }
  }
  for(let i=divers.length-1;i>=0;i--){
   const d=divers[i];
   d.x+=dt*d.vx;d.y+=dt*d.vy;d.vy+=700*dt;
   if(d.x<22||d.x>w-22){d.vx*=-1;d.x=Math.max(22,Math.min(w-22,d.x))}
   if(d.y>540&&d.vy>0){
    if(d.bounce--&&crowdAt(d.x,550)){d.vy=-410;d.y=540;burst(d.x,550,20)}
    else{divers.splice(i,1);continue}
   }
   g.save();g.translate(d.x,d.y);g.rotate(reduced?0:clock*5);
   g.shadowColor='#ff159e';g.shadowBlur=7;
   g.fillStyle='#fff218';
   for(const [x,y,a,b] of [[-8,-21,16,15],[-7,-4,14,18],[-14,-5,6,9],[8,-5,6,9],[-19,-12,6,9],[13,-12,6,9],[-10,14,7,12],[3,14,7,12]])g.fillRect(x,y,a,b);
   g.shadowBlur=0;g.fillStyle='#22064d';g.fillRect(-6,-17,4,5);g.fillRect(2,-17,4,5);
   g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.ellipse(0,-26,12,3,0,0,tau);g.stroke();g.restore();
  }
  if(held.has(1))for(const x of [L,R])for(let j=-6;j<=6;j++){
   const h=120+85*Math.sin(clock*17+j*2);
   const fire=g.createLinearGradient(x,470,x,470-h);
   fire.addColorStop(0,'#fff690');fire.addColorStop(.45,'#ff5900ae');fire.addColorStop(1,'#ff103600');
   g.fillStyle=fire;g.fillRect(x+j*9,470-h,10,h);
  }
  if(orbit&&t>=ecstasy){
   g.strokeStyle='#ffee54';g.lineWidth=5;g.beginPath();g.arc(mid,254,138,-Math.PI/2,Math.abs(orbit)-Math.PI/2);g.stroke();
  }
  g.restore();
 }
 const choir=$('choir'),voices=new Set();
 function sing(i){
  const note=[220,277.18,329.63,415.3,493.88][i];
  tone(note,note,.35,.072,'triangle');tone(note*2,note*2.01,.21,.03,'sine');
 }
 const faces=gallery.map(({frame,name},i)=>{
  const b=document.createElement('button');
  b.type='button';b.setAttribute('aria-label',name);b.setAttribute('aria-pressed','false');
  b.style.setProperty('--aura',neon[i]);b.append(frame.querySelector('img').cloneNode());choir.append(b);
  b.onclick=()=>{
   if(!live)return;
   if(voices.has(i))voices.delete(i);else voices.add(i);
   b.setAttribute('aria-pressed',String(voices.has(i)));
   flashPortrait(i);sing(i);hit('CHOIR '+i);burst(mid+(i-2)*78,590,90,neon[i]);
  };
  return b;
 });
 // Portrait silhouettes in a 160 × 200 reference frame, keyed by the donated portrait.
 const cuts={
  gaga:[80,58,64,'M62 45 Q58 34 69 31 Q79 22 89 34 Q101 36 97 54 L100 62 95 72 Q90 87 81 87 L68 82 Q61 86 60 73 Q56 58 62 45Z'],
  nasx:[83,56,66,'M67 47 Q61 41 66 35 L65 28 72 30 76 23 81 27 85 21 90 26 96 26 96 34 Q104 34 100 50 L98 69 Q95 86 85 87 Q72 88 68 70 L63 59Z'],
  britney:[81,65,64,'M61 54 Q60 43 72 36 Q87 29 96 43 L100 62 96 82 Q91 95 83 95 Q76 96 69 86 L64 92 60 80 Q56 65 61 54Z'],
  madonna:[82,57,68,'M63 49 Q61 35 73 33 Q85 17 97 29 L101 43 98 60 101 72 92 83 83 89 70 81 62 85 58 67Z'],
  manson:[81,62,95,'M55 44 Q54 25 68 23 Q79 9 91 20 Q106 20 108 47 L110 73 103 88 98 81 Q93 105 80 105 Q66 104 62 82 L57 86 53 65Z']
 };
 const portraits=[],flashes=[];
 let serial=0;
 function portrait(i){
  if(portraits[i])return portraits[i];
  const img=faces[i].firstElementChild;
  if(!img.naturalWidth)return null;
  const [cx,cy,span,path]=cuts[M.patrons[i].id];
  const c=document.createElement('canvas');c.width=400;c.height=500;
  const q=c.getContext('2d'),outline=new Path2D(path);
  q.translate(200,250);q.scale(400/span,500/span);q.translate(-cx,-cy);
  q.clip(outline);q.drawImage(img,0,0,160,200);
  q.strokeStyle=neon[i];q.lineWidth=span*.026;q.stroke(outline);
  return portraits[i]=c;
 }
 function flashPortrait(i){
  const side=++serial%2?1:-1;
  if(reduced)flashes.length=0;
  flashes.push({i,side,at:t});
  if(flashes.length>5)flashes.shift();
  for(const d of [-1,1])burst(mid+d*Math.min(295,w*.38),315,48,neon[i]);
 }
 function paintPortraits(){
  while(flashes.length&&t-flashes[0].at>1.12)flashes.shift();
  for(const [index,{i,at,side}] of flashes.entries()){
   const image=portrait(i);if(!image)continue;
   const age=t-at,exit=Math.max(0,(age-.45)/.67),older=flashes.length-index-1;
   const pop=1-Math.pow(1-Math.min(1,age/.17),3);
   const zoom=reduced ? .78:.22+pop*.78+.13*Math.sin(Math.min(1,age/.32)*Math.PI)+.45*exit;
   const size=zoom*Math.min(610,w*.88);
   g.save();
   g.translate(mid+(reduced?0:side*(Math.min(.3*w,260)*exit+Math.min(older,2)*w*.13)),285+(reduced?0:90*(1-pop)-90*exit));
   if(!reduced)g.rotate(side*(.29*(1-pop)-.085+exit*.29));
   const opacity=Math.max(0,1-exit*exit);
   if(!older&&!reduced){
    g.save();g.rotate(side*age*1.4);
    g.globalCompositeOperation='lighter';g.globalAlpha=.54*opacity;
    for(let j=0;j<36;j++){
     g.rotate(tau/36);
     g.fillStyle=j%2?neon[i]:'#fff3ba';
     g.beginPath();g.moveTo(-6,size*.23);g.lineTo(6,size*.23);g.lineTo(0,size*(.6+.32*(j%3)));g.fill();
    }
    g.restore();
   }
   g.imageSmoothingEnabled=true;
   for(let echo=reduced||older?0:2;echo>=0;echo--){
    g.globalAlpha=opacity*(echo ? .27:1);
    g.globalCompositeOperation=echo?'screen':'source-over';
    const height=size*(1-echo*.09),x=echo?Math.cos(echo*Math.PI)*size*.23:0;
    g.drawImage(image,x-height*.5,-height*.5,height,height);
   }
   g.restore();
  }
 }
 const dome=new Image();dome.src='/Heaven-is-a-place-on-Earth/play/assets/hell-eclipse.jpg';
 const speakerWidth=()=>Math.min(w*.16,128);
 const accents=new Map();
 function whip(fromPro=false,repeat=false){
  if(!repeat)accents.set(Math.round(t/beat)%4,t);
  slash=t+.24;if(!fromPro){noise(4200,.13,.6);tone(1700,120,.11,.09,'triangle');}if(!repeat)hit(fromPro?'PRO × WHIP':'WHIP THE BEAT');
 }
 function point(e){
  const box=canvas.getBoundingClientRect();return {x:(e.clientX-box.left)*w/box.width,y:(e.clientY-box.top)*600/box.height};
 }
 function target(x,y){
  if(y>=455&&y<552&&Math.abs(x-mid)<91)return 'pile';
  if(y>=395&&y<455&&Math.abs(x-mid)<99)return 'tip';
  if(y>=45&&y<395&&Math.abs(x-mid)<94)return 'idol';
  if(Math.min(Math.abs(x-L),Math.abs(x-R))<speakerWidth()*.55&&y>458-speakerWidth()*1.5&&y<465)return 'bass';
  return '';
 }
 function offer(zone){
  if(stock){stock--;ash++;}
  if(zone==='bass'){
   if(!reduced)document.querySelector('.terminal').animate(
    [0,7,-6,4,-3,2,-1,0].map(y=>({translate:'0 '+y+'px'})),{duration:390});
   drop=t+.85;tone(140,28,.85,.42);burst(L,350,68);burst(R,350,68);hit('BASS DROP');
  }else if(zone==='tip'){
   swayUntil=t+1.65;burst(mid,393,90);hit('TIP THE IDOL');
   [330,494,660,988].forEach((f,i)=>tone(f,f*1.02,.36,.06,'triangle',i*.07));
  }else{
   burst(mid,110,70,'#ffe13e',true);tone(1300,3400,.23,.04);hit('MAKE IT RAIN');
  }
 }
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.onpointerdown=e=>{
  if(!live||e.button)return;
  const {x,y}=point(e),zone=target(x,y);
  if(toss(x,y))return;
  burst(x,y,26);
  const onBeat=Math.abs(t/beat-Math.round(t/beat))<.23;
  if(onBeat)whip();
  if(!zone||zone==='pile'){
   const pitch=[220,277,330,415,494,660][Math.min(5,Math.floor(x*6/w))]||330;
   tone(pitch,pitch*2,.19,.085,'triangle');
   if(!zone&&!onBeat){cheer=t+.55;hit('SPARK');}
  }
  if(zone==='pile'){
   canvas.setPointerCapture(e.pointerId);drag={x,y,sx:x,sy:y};
  }else if(zone)offer(zone);
 };
 // Accumulate mouse travel in stage coordinates, independent of event frequency.
 let origin=null,lastStep=-1,stepDir=-1;
 const directions=[[ -1,0 ],[0,-1],[0,1],[1,0]];
 const arrow=new Path2D('M-20 0 L-2 -17 L-2 -8 L17 -8 L17 8 L-2 8 L-2 17 Z');
 function dancePad(pulse){
  g.save();g.translate(mid,562);
  for(let i=0;i<4;i++){
   const active=i===stepDir&&t-lastStep<.32;
   const cue=t-lastStep>.55&&[0,3,1,2][Math.floor(t/beat)%4]===i;
   g.save();g.translate((i-1.5)*57,0);g.rotate([0,Math.PI/2,-Math.PI/2,Math.PI][i]);
   const k=reduced?1:active?1.22:cue?1+.21*pulse:.9;g.scale(k,k);
   const tint=['#ff45bb','#3bfaff','#bbff38','#ffb400'][i];
   g.shadowBlur=active?24:cue?14:5;g.shadowColor=tint;
   g.strokeStyle='#150528';g.lineWidth=7;g.stroke(arrow);
   g.fillStyle=active?'white':cue?tint:'#240732';g.fill(arrow);
   g.strokeStyle=active||cue?'white':tint;g.lineWidth=2.5;g.stroke(arrow);
   g.restore();
  }
  g.restore();
 }
 canvas.onpointerleave=()=>{origin=null;arcAngle=null;orbit=0};
 canvas.onpointermove=e=>{
  if(!live)return;
  const {x,y}=point(e);
  canvas.style.cursor=drag?'grabbing':crowdAt(x,y)||divers.some(v=>Math.hypot(v.x-x,v.y-y)<42)?'pointer':target(x,y)==='pile'?'grab':target(x,y)?'pointer':'crosshair';
  if(drag){origin=null;Object.assign(drag,{x,y});return;}
  const radius=Math.hypot(x-mid,y-254);
  if(radius>58&&radius<310){
   const a=Math.atan2(y-254,x-mid);
   if(arcAngle!==null){
    const d=Math.atan2(Math.sin(a-arcAngle),Math.cos(a-arcAngle));
    if(Math.abs(d)<1)orbit+=d;
    if(Math.abs(orbit)>tau-.2){
     orbit=0;ecstasy=t+2.6;cheer=ecstasy;swayUntil=t+1.5;
     burst(mid,250,145);hit('ORBIT');
     [330,495,660,990].forEach((f,i)=>tone(f,f*2,.45,.06,'triangle',i*.09));
    }
   }
   arcAngle=a;
  }else{arcAngle=null;orbit=0}
  if(!origin)origin={x,y};
  const dx=x-origin.x,dy=y-origin.y;
  if(Math.hypot(dx,dy)>38&&t-lastStep>.115){
   stepDir=Math.abs(dx)>Math.abs(dy)?(dx>0?3:0):(dy>0?2:1);
   lastStep=t;origin={x,y};swayUntil=Math.max(swayUntil,t+.64);
   const note=[220,440,277,330][stepDir];
   tone(note,note*1.5,.14,.052,'triangle');
   burst(mid+(stepDir-1.5)*57,558,12);
   hit('DANCE');
  }
  highY=Math.max(highY,y);
  if(highY-y>65&&t-lastUp>.22){
   highY=y;lastUp=t;cheer=t+1.25;noise(1100,.7,.28);
   for(let i=0;i<7;i++)tone(300+i*48,750+i*65,.61,.019,'triangle',i*.02);
   burst(mid,570,75);hit('HANDS UP');
  }
 };
 canvas.onpointercancel=()=>drag=null;
 canvas.onpointerup=e=>{
  if(!drag)return;
  const {x,y}=point(e),zone=target(x,y);
  if(Math.hypot(x-drag.sx,y-drag.sy)<12){
   if(ash||stock){
    const amount=ash||Math.min(stock,5);
    if(!ash)stock-=amount;
    ash=0;burst(mid,485,120+amount*5,'#ff8920');noise(540,.8,.6);tone(120,580,.52,.12,'sawtooth');hit('BURN × '+amount);
   }
  }else if(zone&&zone!=='pile')offer(zone);
  drag=null;
 };
 function circle(x,y,r,fill){
  g.fillStyle=fill;g.beginPath();g.arc(x,y,r,0,tau);g.fill();
 }
 function gem(x,y,r,col){
  const a=g.createRadialGradient(x-r*.36,y-r*.47,0,x,y,r);
  ['white',col,'#160a43','#010010',col].forEach((v,i)=>a.addColorStop([0,.24,.66,.89,1][i],v));circle(x,y,r,a);
 }

 // Bake the current mine into the stage so portal viewers get the same backdrop.
 const mine=$('mine-map');
 let backdropDirty=true;
 new ResizeObserver(()=>{backdropDirty=true}).observe(mine);
 function paint(dt){
  const width=Math.round(600*canvas.clientWidth/Math.max(1,canvas.clientHeight));
  if(w!==width){canvas.width=w=width;canvas.height=h=600;mid=w/2;L=mid-Math.min(268,w*.31);R=w-L;}
  g.clearRect(0,0,w,h);g.save();g.imageSmoothingEnabled=false;
  const phase=t/beat,pulse=(1-phase%1)**3,boom=Math.max(0,drop-t),dance=Math.max(0,swayUntil-t);
  if(backdropDirty){scene.leave();scene.draw(0);backdropDirty=false;}
  if(mine.width&&mine.height)g.drawImage(mine,0,0,w,h);
  const wash=g.createLinearGradient(0,0,0,h);
  wash.addColorStop(0,'#3b006477');wash.addColorStop(.52,'#27005418');wash.addColorStop(1,'#07002150');
  g.fillStyle=wash;g.fillRect(0,0,w,h);
  if(!reduced&&boom)g.translate(Math.sin(t*84)*boom*12,Math.cos(t*57)*boom*10);
  for(let i=0;i<112;i++){
   const x=i*171.7%w,y=i*i*17.357%590,s=1+Math.sin(t*3+i)*.85;
   g.fillStyle=i%3?neon[i%5]:'#fff';g.fillRect(x-s*2,y,4*s,1);g.fillRect(x,y-s*2,1,4*s);
  }
  g.globalCompositeOperation='lighter';
  for(let i=0;i<10;i++){
   const x=i%2?L:R,y=390,dx=mid+Math.sin(t*1.24+i*9)*w*.69;
   const col=neon[i%5],lit=voices.has(i%5);
   const grad=g.createLinearGradient(x,y,dx,0);
   grad.addColorStop(0,col+(lit?'ce':'68'));grad.addColorStop(1,col+(lit?'55':'09'));
   g.fillStyle=grad;g.beginPath();g.moveTo(x,y);g.lineTo(dx-12-28*pulse,0);g.lineTo(dx+26,0);g.fill();
   if(lit||cheer>t){
    g.strokeStyle=col;g.lineWidth=1.4;g.beginPath();g.moveTo(x,y);g.lineTo(dx,0);g.stroke();
   }
  }
  g.globalCompositeOperation='source-over';
  mixLights(pulse);
  // The rope pivots at the knot on the crossbar. Never rotate the camera.
  const swing=reduced?0:Math.sin(2.2*t)*.045+Math.sin(5*dance)*dance*.104;
  const shade=g.createRadialGradient(mid,236,25,mid,236,210);
  shade.addColorStop(0,'#04000bde');shade.addColorStop(1,'#08011600');
  g.fillStyle=shade;g.fillRect(mid-215,0,430,470);
  g.save();
  g.translate(mid,reduced?0:-470*Math.max(0,1-t*2)**3);
  if(dance){
   g.save();g.translate(0,272);g.rotate(t*1.8);
   g.globalCompositeOperation='lighter';
   for(let i=0;i<36;i++){
    g.rotate(tau/36);g.fillStyle=i%2?'#ff5e0077':'#fff58586';
    g.beginPath();g.moveTo(-4,56);g.lineTo(4,56);g.lineTo(0,85+102*dance);g.fill();
   }
   g.restore();
  }
  g.imageSmoothingEnabled=true;
  if(rig.naturalWidth)g.drawImage(rig,-157,16,314,471);
  const [side,vertical]=directions[stepDir]||[0,0];
  const kick=reduced?0:Math.max(0,1-(t-lastStep)/.42)**2;
  g.save();g.translate(0,58);g.rotate(swing-side*kick*.19);
  g.translate(0,vertical*kick*16);
  g.shadowColor='#ffb314';g.shadowBlur=4+pulse*7+dance*12;
  if(idol.naturalWidth)g.drawImage(idol,-85.6,-4,160,400);
  g.restore();g.restore();
  for(const x of [L,R]){
   const size=speakerWidth()*(1+.04*pulse+boom*.13);
   const y=458-size*1.5;
   g.save();g.translate(x,y);if(x===R)g.scale(-1,1);
   g.shadowColor=boom?'#b6ff00':'#ff0133';g.shadowBlur=5+8*pulse+boom*21;
   if(speaker.naturalWidth)g.drawImage(speaker,-size/2,0,size,size*1.5);
   g.globalCompositeOperation='lighter';
   for(const [cy,radius] of [[.494,.056],[1.01,.10]]){
    const radiusPx=radius*size*(1+pulse+boom*3);
    const light=g.createRadialGradient(0,cy*size,0,0,cy*size,radiusPx);
    light.addColorStop(0,'#caff76');light.addColorStop(1,'#9dff0000');
    circle(0,cy*size,radiusPx,light);
   }
   g.restore();
  }
  g.imageSmoothingEnabled=false;
  for(let i=0;i<Math.min(50,stock+ash);i++){
   const row=Math.floor(i/10),x=mid+(i%10-4.5)*15+row%2*6,y=526-row*11;
   if(ore.naturalWidth)g.drawImage(ore,x-14,y-14,28,28);else gem(x,y,8,'gold');
  }

  mixFront(dt);dancePad(pulse);
  if(drag)gem(drag.x,drag.y,16,'#ffda00');
  paintPortraits();
  if(t<slash){
   const f=1-(slash-t)/.24;
   g.save();g.translate(w,0);g.scale(-1,1);
   const arc=new Path2D();
   arc.moveTo(0,490);arc.bezierCurveTo(w*.32,110-150*f,w*.39,560*f,w*.7,95+325*f);
   g.globalAlpha=Math.min(1,(1-f)*3);
   g.shadowBlur=14;g.shadowColor='#fd1fd5';g.lineCap='round';
   for(const [width,col] of [[9,'#f525ad'],[7,'#110622'],[2,'#fffac5']]){
    g.strokeStyle=col;g.lineWidth=width;if(width===2)g.setLineDash([3,7]);g.stroke(arc);
   }
   g.restore();
  }
  for(const p of particles){
   p.life-=dt;p.x+=dt*p.vx;p.y+=dt*p.vy;p.vy+=750*dt;g.fillStyle=p.col;g.fillRect(p.x,p.y,4,7);
  }
  particles=particles.filter(p=>p.life>0&&p.y<600);
  g.restore();



 }
 function update(){
  if(!state.raveLeft){
   if(live){live=false;held.clear();document.querySelectorAll('.mix-hold').forEach(b=>b.classList.remove('pushed'));if(preview)preparePreview();
    keys.clear();look=null;stage.hidden=true;drag=null;document.body.classList.remove('in-service');render();}
   return;
  }
  if(!live){
   divers.length=0;orbit=ecstasy=0;arcAngle=null;origin=null;lastStep=stepDir=-1;backdropDirty=true;live=true;flashes.length=0;accents.clear();voices.clear();for(const b of faces)b.setAttribute("aria-pressed","false");stage.hidden=false;document.body.classList.add('in-service');
   keys.clear();look=null;cancelDrag();miningTarget=null;particles=[];drag=null;
   prev=nextBeat=ash=swayUntil=drop=cheer=slash=highY=0;lastUp=-1;
   stock=Object.values(state.patronGifts).reduce((sum,x)=>sum+x,0);
   tone(340,32,.6,.23);
  }
  t=M.rules.raveSeconds-state.raveLeft;
  if(t>=nextBeat*beat/2){
   const n=Math.floor(t*2/beat);nextBeat=n+1;mixerBeat(n);
   for(const i of voices)if(n%8===[0,2,3,5,7][i])sing(i);
   if(n%2===0){
    tone(170,42,.23,.23);
    if(t-accents.get(n/2%4)>beat*3)whip(false,true);
   }
   if(n%4===2)noise(2300,.14,.24);
   noise(8400,.055,.12);
   const f=[55,55,82.41,110,55,65.41,98,82.41][n%8]*2**(turn[0]/360);
   tone(f,f,.2,.09,'sawtooth');tone(f*(n%3?8:12),f*8,.16,.036,'square');
  }
  paint(t-prev);prev=t;
 }
 return {update,whip};
}
const service=createService();
// Isolated rehearsal. Never connect to the live pair or credit the inventory.
function preparePreview(){
 state.paused=true;active=false;
 const dialog=$('work-leaflet'),button=$('work-ready');
 dialog.replaceChildren(button);
 button.textContent='쾌락대각성운동 快樂大覺醒運動  ▶';
 button.onclick=()=>{
  dialog.close();state.paused=false;last=performance.now();
  state.patronGifts=Object.fromEntries(M.patrons.map(p=>[p.id,M.rules.patronTarget]));
  state.raveLeft=M.rules.raveSeconds;sound();render();service.update();
 };
 if(!dialog.open)dialog.showModal();
}
if(preview)preparePreview();

const exhortation=document.createElement('div');
exhortation.id='pit-exhortation';
exhortation.hidden=true;
$('mine-map').parentElement.append(exhortation);
const slogans=['이곳을 벗어나라!','더 캐라! 더 높이 올라가라!','봉헌하라! 승진하라!','다음 승진자는 바로 너다!','지옥을 벗어나려면 더 일하라!','한 번 더 캐라! 천국이 가까워진다!'];
let nextCall=7,callIndex=0,callMotion;
function rally(){
 const blocked=state.paused||state.raveLeft||state.transition||document.querySelector('#pair-view[open]');
 if(blocked||state.time>=nextCall+4.5){
  if(!exhortation.hidden){callMotion?.cancel();exhortation.hidden=true}
  if(blocked&&state.time>nextCall-2)nextCall=state.time+3;
  else if(!blocked)nextCall=state.time+14+Math.random()*10;
  return;
 }
 if(state.time<nextCall||!exhortation.hidden)return;
 exhortation.textContent=slogans[callIndex++%slogans.length];
 exhortation.hidden=false;
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const dx=still?0:Math.max(0,exhortation.parentElement.clientWidth*.77-exhortation.offsetWidth);
 callMotion=exhortation.animate([
  {opacity:0,transform:'translate(0,0)'},{opacity:1,offset:.12},
  {opacity:1,offset:.78},{opacity:0,transform:'translate('+dx+'px,'+(still?0:-30)+'px)'}
 ],{duration:4500,fill:'forwards'});
}
function frame(now){if(ended)return;if(window.Train)M.deplete(state,Train.elapsed?.());const dt=Math.min(.1,(now-last)/1000);last=now;if(!document.hidden&&!window.Faith?.stalled){M.tick(state,dt);service.update();updateStars(dt);rally();M.walk(state,(keys.has('w')?1:0)-(keys.has('s')?1:0),(keys.has('d')?1:0)-(keys.has('a')?1:0),(keys.has('e')?1:0)-(keys.has('q')?1:0),dt);if(!state.raveLeft)scene.draw(dt);}if(now-uiAt>100){render();uiAt=now;}requestAnimationFrame(frame);}
window.HellLab={snapshot:()=>JSON.parse(JSON.stringify(state)),pair:()=>pair,targets:scene.targets,visualStats:scene.visualStats};state.serial=Date.now();render();requestAnimationFrame(frame);
})();
