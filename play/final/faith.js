(()=>{
 const key='heaven-multiplayer-core-v1',playing=!!window.Train;
 let last=Date.now(),slow=0,good=0,finished=false,stalled=false;
 const notice=document.createElement('aside');
 notice.id='faith-alert';notice.setAttribute('role','status');
 notice.setAttribute('popover','manual');
 notice.style.cssText='position:fixed;inset:7vh 0 auto;margin:auto;width:300px;max-width:92vw;background:#c5c4c9;color:#150f21;border:3px outset white;padding:3px;box-shadow:5px 6px #0007;font:bold 14px Gulim,sans-serif;text-align:center;pointer-events:none;z-index:2147483647';
 notice.innerHTML='<div style="background:linear-gradient(90deg,#080474,#286bc4);color:white;padding:5px;text-align:left">✦ 영광회 통신국　·　접속 경고</div><div style="padding:13px 4px 7px"><b style="color:#ae0013;font-size:19px">⚠</b>　지금 네 믿음이 부족하다!</div><div style="padding:2px 0 12px;font-size:12px;color:#382f63"></div>';
 document.body.append(notice);
 function check(){
  const gap=Date.now()-last,active=!finished&&sessionStorage.getItem(key);
  const blocked=!!active&&playing&&gap>5500;
  if(stalled!==blocked){
   stalled=blocked;
   if(stalled)window.dispatchEvent(new Event('faith-lost'));
  }
  const show=active&&(slow>=2||gap>3000||!navigator.onLine);
  if(show){
   notice.lastChild.textContent=blocked?'연결 복구 중 · 근무 일시 정지':gap>3000||!navigator.onLine?'다시 연결하는 중…':'통신이 느립니다.';
   if(!notice.matches(':popover-open'))notice.showPopover();
  }else if(notice.matches(':popover-open'))notice.hidePopover();
 }
 for(const event of ['pointerdown','mousedown','click','keydown','wheel','drop'])addEventListener(event,e=>{
  if(stalled){e.preventDefault();e.stopImmediatePropagation();}
 },{capture:true,passive:false});
 const timer=setInterval(check,450);
 addEventListener('duo-end',()=>{finished=true;clearInterval(timer);check();notice.remove()});
 window.Faith={
  get stalled(){return stalled},
  get slow(){return slow>=2||Date.now()-last>2000},
  async send(url,opts){
   const start=Date.now();
   try{
    const res=await fetch(url,{...opts,signal:AbortSignal.timeout(5800)});
    const value=await res.json();
    if(!res.ok)throw Object.assign(Error(value.error||'통신 오류'),{status:res.status});
    last=Date.now();
    if(last-start>1100){slow++;good=0;}else if(++good>=2)slow=0;
    check();return value;
   }catch(e){
    if(!e.status||e.status>=500){slow++;good=0;check();}
    throw e;
   }
  }
 };
 if(!playing)return;
 const saveKey='shift-'+Train.ticket.code+'-'+location.pathname;
 try{Train.previous=JSON.parse(sessionStorage.getItem(saveKey));}catch{}
 let working=false;
 function save(){
  if(!working||finished||!Train.snapshot)return;
  try{sessionStorage.setItem(saveKey,JSON.stringify(Train.snapshot()));}catch{}
 }
 addEventListener('duo-start',()=>{working=true;});
 addEventListener('pagehide',save);
 const snapshotTimer=setInterval(save,2500);
 addEventListener('duo-end',()=>{clearInterval(snapshotTimer);sessionStorage.removeItem(saveKey)});
})();