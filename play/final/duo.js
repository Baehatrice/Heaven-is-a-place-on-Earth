(()=>{
 const train=window.Train;
 const npc=!train&&new URLSearchParams(location.search).has('npc')?crypto.randomUUID():null;
 const role=location.pathname.includes('/heaven/')?'pro':'lite';
 let ready=false,round='',started=false,ending=false;
 const button=document.getElementById('work-ready');
 const wrapper=document.querySelector('.solo-ready-status');
 if(wrapper)wrapper.textContent=npc?'지옥 · NPC':'PRO + LITE';
 const portal=npc&&role==='lite'?null:createPortal(role,()=>({round,train:train?.ticket}));
 const test=document.createElement('button');
 test.textContent='붕괴 테스트';test.hidden=true;
 test.style.cssText='position:fixed;bottom:5px;right:8px;z-index:9998;padding:4px 10px;background:#ccc;color:navy;border:2px outset #eee;font:bold 12px Gulim;cursor:pointer';
 if((role==='pro'||npc)&&new URLSearchParams(location.search).has('debug'))document.body.append(test);
 if(role==='lite'&&npc)test.onclick=async()=>{
  const resp=await fetch('/api/pair',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({round,npc,role,clientId:sessionStorage.getItem('hell-client'),command:'collapse'})});
  if(resp.ok)update(await resp.json());
 };
 async function update(v){
  if(v.reload){location.reload();return;}
  if(!v.epoch)return;
  if(round&&round!==v.epoch)return;
  round=v.epoch;portal?.(v);
  if(train){
   if(v.startAt&&!train.start){
    train.start=Date.now()+v.startAt-v.now;
    train.elapsed=()=>Math.max(0,(Date.now()-train.start)/1000);
   }
   train.sync?.(v);
   if(wrapper)wrapper.textContent=v.partner+' · '+v.readyCount+' / '+v.humans+' 준비';
   if(v.bot&&role==='lite')document.getElementById('pair-portal')?.remove();
   if(v.ending){
    train.finaleKey=v.ending.at;
    v.ending.at=Date.now()+v.ending.at-v.now;
   }
  }
  if(v.ending&&!ending){
   ending=true;test.hidden=true;
   if(train){
    sessionStorage.removeItem('heaven-multiplayer-core-v1');
    history.replaceState(null,'','/');
   }
   window.dispatchEvent(new Event('duo-end'));
   if(!train&&!npc&&sessionStorage.getItem('finished-'+role)===round){
    sessionStorage.removeItem('finished-'+role);
    const response=await fetch('/api/pair',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role,npc,command:'restart',round,clientId:sessionStorage.getItem(role==='pro'?'hr-pair-client':'hell-client')})});
    if(response.ok)location.reload();
    return;
   }
   if(!train&&!npc)sessionStorage.setItem('finished-'+role,round);
   window.showFinale(v.ending);
  }
  if(!ready||started||ending)return;
  if(v.startAt){
   started=true;button.textContent='근무 시작';
   setTimeout(()=>{if(!ending){test.hidden=!!train;window.dispatchEvent(new Event('duo-start'));}},Math.max(0,v.startAt-(v.now||Date.now())));
  }else button.textContent=train?'근무 대기 · '+v.readyCount+' / '+v.humans:npc?'NPC 준비 중':(role==='pro'?'지옥':'천국')+' 준비 대기 · 1 / 2';
 }
 window.Duo={npc,update,fields:()=>({round,ready,npc,watchMine:role==='pro'&&!!document.querySelector('#pair-view[open]'),train:train?.ticket,report:train?.report?.()}),ready(){
  button.disabled=true;ready=true;button.textContent='연결 중…';
 },error(msg){if(ready&&!started)button.textContent=msg;},test};
})();
// Only the two game canvases are relayed, never the desktop.
function createPortal(role,fields){
 const heaven=role==='pro',name=heaven?'지옥':'천국',button=document.createElement('button');
 const label=heaven?'지옥 엿보기':'천국 우러러보기';
 button.id='pair-portal';button.hidden=true;button.title=label;button.setAttribute('aria-label',button.title);
 const rim=heaven?'#fff5a8':'#cbecff',mid=heaven?'#d98713':'#647fb3';
 const trim=heaven?'<path fill="url(#rim)" d="M25 29Q13 24 2 9Q0 29 16 32L6 32Q8 43 21 43L12 46L28 52ZM55 29Q67 24 78 9Q80 29 64 32L74 32Q72 43 59 43L68 46L52 52Z"/><ellipse cx="40" cy="8" rx="15" ry="4" fill="none" stroke="#ffea61" stroke-width="3"/>':'<path fill="url(#rim)" d="M31 18L9 2Q4 27 19 37L6 30L18 56L30 62ZM49 18L71 2Q76 27 61 37L74 30L62 56L50 62Z"/>';
 
 button.innerHTML=`<svg viewBox="0 0 80 82" width="100%" height="100%" aria-hidden="true">
 <defs><linearGradient id="rim" x2="0" y2="1"><stop stop-color="white"/><stop offset=".22" stop-color="${mid}"/><stop offset=".42" stop-color="${rim}"/><stop offset=".6" stop-color="#392142"/><stop offset=".8" stop-color="${rim}"/><stop offset="1" stop-color="${mid}"/></linearGradient>
 <radialGradient id="gate"><stop stop-color="#fff"/><stop offset=".33" stop-color="${heaven?'#ffcb20':'#74ffff'}"/><stop offset=".75" stop-color="${heaven?'#e12500':'#2044ef'}"/><stop offset="1" stop-color="#140319"/></radialGradient></defs>
 <g stroke="#200d39" stroke-width="1.5">${trim}<ellipse cx="40" cy="38" rx="24" ry="29" fill="url(#rim)"/><ellipse cx="40" cy="38" rx="18" ry="23" fill="url(#gate)"/></g>
 <path class="portal-spark" fill="white" d="M40 17L43 34L56 38L43 41L40 57L37 41L24 38L37 34Z"/>
 </svg><span style="color:${rim};border-color:${rim}">${label}</span>`;
 button.style.cssText='position:fixed;z-index:600;right:1%;bottom:5%;--gate-size:clamp(64px,6vw,94px);width:max-content;height:auto;border:0;padding:0;background:none;box-shadow:none;cursor:pointer;filter:drop-shadow(1px 2px 2px #100727)';
 if(!heaven){button.style.left='1%';button.style.right='auto'}
 const view=document.createElement('dialog');view.id='pair-view';
 view.style.cssText='position:fixed;inset:0;width:96vw;height:94vh;margin:auto;padding:0;background:#060618;color:white;border:3px ridge '+rim+';box-shadow:0 0 38px #000a';
 view.innerHTML='<div style="height:44px;background:linear-gradient(90deg,'+(heaven?'#771707':'#14359a')+',#130c28);display:flex;align-items:center;justify-content:space-between;padding:0 15px;font:bold 16px Gulim"><b>'+name+' · '+(heaven?'LITE':'PRO')+'</b><span></span><button style="padding:4px 14px;background:#d2d2de;color:#120d29;border:3px outset white;cursor:pointer">닫기 ×</button></div><img alt="연결 중…" style="display:block;width:100%;height:calc(100% - 44px);object-fit:contain">';
 // The same labour is framed differently on either side of the hierarchy.
 const bulletin=document.createElement('div');
 bulletin.className='glory-broadcast';
 view.dataset.feed=heaven?'mine':'office';
 const lines=heaven
  ?['아래층은 시키는 대로 캐기만 하면 됩니다.','곡괭이만 들면 누구나 할 수 있는 일입니다.','판단은 상부가, 채굴은 아래층이 맡습니다.']
  :['선택받은 인재들이 천국의 내일을 설계합니다.','한 번의 결재로 수많은 신도를 이끄는 자리입니다.','위대한 부흥은 이들의 손끝에서 시작됩니다.'];
 let edition=0;
 bulletin.innerHTML=heaven?'<b>단순 노역</b><strong></strong>':'<b>특별 사역</b><strong></strong>';
 view.append(bulletin);
 document.body.append(button,view);
 const img=view.querySelector('img'),info=view.querySelector('span');
 let wanted=0,pending=false,stopped=false;
 let miner=null,scene=null,live=null,loading=false,previousStrike='';
 const projection=document.createElement('canvas');
 projection.width=800;projection.height=500;
 projection.style.cssText='width:100%;height:100%;object-fit:contain;min-height:0;image-rendering:pixelated';
 projection.hidden=true;view.insertBefore(projection,bulletin);
 if(heaven){
  button.style.cssText+=';bottom:48px;right:16px;--gate-size:clamp(82px,6.5vw,106px);z-index:2600';
  const shortcut=document.createElement('button');
  shortcut.id='portal-task';shortcut.textContent='✦ '+label;shortcut.hidden=true;
  shortcut.onclick=()=>button.click();
  window.addEventListener('hr-pair-status',({detail})=>{
   const live=!!detail.connected&&detail.mode==='rave';
   if(button.classList.contains('music-live')===live)return;
   button.classList.toggle('music-live',live);
   button.title=live?label+' · 쾌락대각성운동':label;
   button.setAttribute('aria-label',button.title);
   shortcut.textContent=(live?'♫ ':'✦ ')+label;
  });
  document.querySelector('.desktop-taskbar')?.append(shortcut);
  window.addEventListener('duo-start',()=>{shortcut.hidden=false;});
  window.addEventListener('duo-end',()=>shortcut.remove());
 }
 async function mineView(){
  if(!view.open||!miner)return;
  const pit=miner.assignment.pit,site=window.DepositCatalog.sites[pit],reading=miner.status?.mine;
  const left=reading?.revision===miner.assignment.revision?' · 잔여 '+reading.remaining:'';
  info.textContent='NPC · '+site.name+left+' · 누적 봉헌 '+miner.total;
  if(!miner.mineView){
   img.src='/Heaven-is-a-place-on-Earth/play/assets/hell-destination-imagegen-v1.png';img.alt=site.name;
   projection.hidden=true;img.hidden=false;return;
  }
  if(!scene){
   if(loading)return;
   loading=true;
   try{
    await import('/hell/model.js');await import('/hell/scene.js');
    scene=HellScene.create(projection,document.createElement('canvas'),()=>live);
   }catch{info.textContent='광산 연결 대기';return;}finally{loading=false;}
   if(!view.open||!miner?.mineView)return;
  }
  live=miner.mineView;
  img.hidden=true;projection.hidden=false;
  const target=live.target;
  if(target){
   live.yaw=Math.atan2((target.x+.5)*3-live.position.x,(target.z+.5)*3-live.position.z);
  }
  if(live.lastStrike){
   const strike=live.lastStrike,key=strike.key+'/'+strike.hits;
   if(key!==previousStrike){
    previousStrike=key;
    const [,x,z]=strike.key.split(':').map(Number);
    scene.strike({x,z},strike);
   }
  }
  scene.draw(.09);
 }
 function post(body){return fetch('/api/portal',{signal:AbortSignal.timeout(4500),method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...fields(),role,clientId:sessionStorage.getItem(heaven?'hr-pair-client':'hell-client'),...body})})}
 button.onclick=()=>{
  bulletin.querySelector('strong').textContent=lines[edition++%lines.length];
  view.showModal();pump();
 };
 view.querySelector('button').onclick=()=>view.close();
 view.onclose=()=>{img.removeAttribute('src');info.textContent='';};
 window.addEventListener('keydown',e=>{if(view.open){e.stopImmediatePropagation();if(e.key==='Escape')view.close()}},true);
 const frame=document.createElement('canvas'),sky=new Image();
 if(heaven)sky.src='/Heaven-is-a-place-on-Earth/play/assets/heaven-bg.png';
 async function pump(){
  if(stopped||pending||(!view.open&&Date.now()>wanted))return;
  if(miner){if(view.open)await mineView();return;}
  pending=true;
  try{
   const payload={watch:view.open};
   if(Date.now()<wanted){
    const el=id=>document.getElementById(id),source=heaven?el('scene'):el('rave').hidden?el('mine-map'):el('ritual');
    if(source?.width&&source.height){
     frame.width=Math.min(window.Faith?.slow?400:1100,source.width);frame.height=Math.round(source.height*frame.width/source.width);
     const g=frame.getContext('2d'),w=frame.width,h=frame.height;
     if(heaven){
      g.fillStyle='#eef2ff';g.fillRect(0,0,w,h);
      if(sky.naturalWidth){
       const scale=Math.max(w/sky.naturalWidth,h/sky.naturalHeight);
       const sw=sky.naturalWidth*scale,sh=sky.naturalHeight*scale;
       g.drawImage(sky,(w-sw)/2,(h-sh)/2,sw,sh);
      }
      const bg=g.createLinearGradient(0,0,0,h);
      bg.addColorStop(0,'#f8fafff5');bg.addColorStop(.65,'#e8edf9f5');bg.addColorStop(1,'#d8d9e6f5');
      g.fillStyle=bg;g.fillRect(0,0,w,h);
     }
     if(!heaven&&source===el('ritual'))g.filter=getComputedStyle(source).filter;
     g.drawImage(source,0,0,w,h);
     payload.image=frame.toDataURL('image/jpeg',window.Faith?.slow?.45:.74);
     payload.label=heaven?'부서 '+el('score').textContent+'　유황 '+el('energy').textContent:'유황 '+el('pile-count').textContent+'　봉헌함 '+el('cart-count').textContent;
    }
   }
   const res=await post(payload);if(!res.ok)throw Error();
   const data=await res.json();
   if(view.open&&!miner){
    if(data.image){img.src=data.image;info.textContent=data.label}
    else{img.removeAttribute('src');info.textContent='연결 중…'}
   }
  }catch{if(view.open)info.textContent='연결 대기'}finally{pending=false}
 }
 const timer=setInterval(pump,150);
 const style=document.createElement('style');
 style.textContent='body.in-service #pair-portal{display:none}#pair-portal:hover{transform:scale(1.08)}';
 style.textContent+=`
 #pair-portal svg{overflow:visible;display:block;width:var(--gate-size);height:auto;margin:0 auto}
 #pair-portal>span{position:relative;display:block;width:max-content;margin:calc(var(--gate-size) * -.24) auto 0;
  padding:3px 8px;border:2px ridge;background:linear-gradient(#45345f,#100d28 55%,#211438);
  white-space:nowrap;font:bold 13px/16px Gulim,'Malgun Gothic',sans-serif;letter-spacing:0;text-shadow:1px 1px #000}
 #pair-portal:is(:hover,:focus-visible) svg{filter:drop-shadow(0 0 5px ${rim})}
 @media(prefers-reduced-motion:no-preference){
  #pair-portal svg{animation:portal-pulse 7s ease-in-out 1.8s infinite}
  #pair-portal .portal-spark{transform-origin:40px 38px;animation:portal-turn 7s ease-in-out 1.8s infinite}
  @keyframes portal-pulse{
   0%,20%,100%{filter:none}
   6%,14%{filter:brightness(1.35) drop-shadow(0 0 3px white) drop-shadow(0 0 8px ${heaven?'#ff6700':'#46eaff'})}
   10%{filter:drop-shadow(0 0 4px ${rim})}
  }
  @keyframes portal-turn{
   0%{transform:rotate(0)}
   9%{transform:rotate(195deg) scale(1.36)}
   20%,100%{transform:rotate(360deg)}
  }
 }
 #pair-view [hidden]{display:none!important}
 #pair-portal.music-live svg{filter:drop-shadow(0 0 6px #ff00bd) drop-shadow(0 0 11px #4100da);animation:none}
 #pair-portal.music-live::before{content:'♫ 쾌락대각성운동';position:absolute;right:0;bottom:100%;white-space:nowrap;
  background:linear-gradient(#740094,#190038 55%,#510062);border:2px outset #ff74e7;padding:4px 7px;
  font:bold 13px Gulim;color:#fffb8c;text-shadow:1px 1px #53003c;box-shadow:0 0 8px #e400c4}
 body:has(#plan-popup[open]) #pair-portal.music-live::before{display:none}
 #portal-task{color:navy;font-weight:bold;white-space:nowrap;width:max-content;flex-shrink:0}
 body:has(#plan-popup[open]) #pair-portal>span{display:none}
 body:has(#plan-popup[open]) #pair-portal{--gate-size:28px!important;width:28px!important;bottom:3px!important;right:5px!important}
 body:has(#plan-popup[open]) .desktop-taskbar{padding-right:40px}
 #pair-view[open]{display:grid;grid-template-rows:44px minmax(0,1fr) 64px;overflow:hidden}
 #pair-view>img{height:100%!important}
 #pair-view[data-feed=mine]>img{filter:sepia(.46) saturate(.6) contrast(1.15)}
 #pair-view[data-feed=office]>img{filter:saturate(1.4) brightness(1.045)}
 #pair-view .glory-broadcast{display:flex;align-items:center;justify-content:center;gap:1em;font:900 clamp(17px,2vw,30px) Batang,serif;letter-spacing:.03em;text-shadow:2px 2px #250000;color:#ffe4a3;border-block:3px ridge #c49661;
 background:repeating-linear-gradient(0deg,#0002 0 1px,transparent 1px 4px),linear-gradient(90deg,#180407,#941d0b,#180407)}
 #pair-view .glory-broadcast b{font:bold .62em Gulim;letter-spacing:.12em;padding:.35em .6em;color:#460600;background:#ffd478;border:2px outset #fff1b4;text-shadow:none}
 #pair-view[data-feed=office] .glory-broadcast{background:linear-gradient(90deg,#082366c9,#2049aaeb,#082366c9),url('/Heaven-is-a-place-on-Earth/play/assets/heaven-bg.png') center/cover;border-color:#ffec9a;color:#fffacf;text-shadow:0 0 12px #a5ebff,2px 2px #100361}
 #pair-view[data-feed=office] .glory-broadcast b{background:linear-gradient(#ffffdb,#ecbd4e,#fffed3);color:#232164}
 `;
 document.head.append(style);
 window.addEventListener('duo-start',()=>{button.hidden=false});
 window.addEventListener('duo-end',()=>{stopped=true;clearInterval(timer);button.remove();view.close()});
 return v=>{
  if(v.watching)wanted=Date.now()+1000;
  const wasBot=!!miner;
  miner=heaven&&(v.bot||v.substitute||v.npc)?v:null;
  if(wasBot&&!miner){projection.hidden=true;img.hidden=false;img.removeAttribute('src');info.textContent='연결 중…';}
 };
}
