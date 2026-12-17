(()=>{'use strict';const query=location.search;let frame,win;window.HeavenNet={active:true,join:async name=>{sessionStorage.setItem('core-admission-name',name);history.replaceState(null,'','entry.html'+query);showRoom();}};
function showRoom(){document.getElementById('splash-overlay').style.display='none';document.getElementById('window-register').style.display='none';if(win){win.style.display='block';return;}win=document.createElement('div');win.id='core-room-window';win.className='win98-window window-draggable';win.innerHTML='<div class="title-bar handle"><div class="title-bar-text">구원열차_매표소.exe</div><div class="title-bar-controls"><button class="min-btn" aria-label="매표소 최소화"></button></div></div><iframe title="구원열차 탑승" id="core-room-frame"></iframe>';document.body.append(win);
 const footer=document.querySelector('.main-footer');
 if(footer){
  const fit=()=>win.style.setProperty('--rail-footer',Math.max(0,innerHeight-footer.getBoundingClientRect().top)+'px');
  fit();new ResizeObserver(fit).observe(footer);window.addEventListener('resize',fit);
 }
 frame=win.querySelector('iframe');frame.src='room.html'+query;win.querySelector('button').onclick=()=>win.style.display='none';const restore=document.createElement('button');restore.id='core-room-restore';restore.className='win98-btn';restore.textContent='✦ 구원열차';restore.onclick=()=>{win.style.display='block';window.focusWindow?.(win);};document.body.append(restore);window.makeWindowDraggable?.(win);window.focusWindow?.(win);}
addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==frame?.contentWindow||e.data?.type!=='core-phase')return;win.classList.toggle('working',['INTRO','ROLE_ASSIGNMENT','WORK_BRIEFING','MAIN_GAME','CRISIS','TRANSFORMATION','ENDING'].includes(e.data.phase));});
addEventListener('DOMContentLoaded',()=>{document.body.classList.add('network-mode','final-mode');const style=document.createElement('style');style.textContent=`
#core-room-window{position:fixed;left:50%;top:calc((100dvh - var(--rail-footer,48px))/2);transform:translate(-50%,-50%);width:min(920px,94vw);z-index:200;box-shadow:5px 5px #0008}
#core-room-window iframe{display:block;width:100%;height:min(490px,calc(100dvh - var(--rail-footer,48px) - 76px));border:0;background:#c0c0c0}
#core-room-window.working{width:min(1120px,94vw)}
#core-room-window.working iframe{height:min(840px,calc(100dvh - var(--rail-footer,48px) - 76px))}
#core-room-restore{position:fixed;left:8px;bottom:7px;z-index:10000;padding:5px 20px;font:bold 12px Gulim,'굴림',Dotum,'돋움',sans-serif}
`;document.head.append(style);if(location.pathname==='/lobby'||sessionStorage.getItem('heaven-multiplayer-core-v1')){history.replaceState(null,'','entry.html'+query);showRoom();}});})();