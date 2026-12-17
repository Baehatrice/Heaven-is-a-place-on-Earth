(()=>{
 const session=JSON.parse(sessionStorage.getItem('heaven-multiplayer-core-v1')||'null');
 if(!session){top.location.reload();return;}
 // HTTP on the exhibition LAN may not expose randomUUID.
 if(!crypto.randomUUID)crypto.randomUUID=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
 window.Train={ticket:{code:session.code,token:session.token}};
 const hell=location.pathname.includes('/hell/');
 const scene=document.createElement('dialog');
 scene.id='arrival';
 scene.setAttribute('aria-label',hell?'지옥으로 하강':'상급천국으로 상승');
 scene.innerHTML='<div class="depth">'+Array.from({length:9},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'</div><div class="rail"></div><strong>'+(hell?'地獄':'上級天國')+'</strong>';
 const css=document.createElement('style');
 css.textContent=`
 #arrival{position:fixed;inset:0;padding:0;width:100vw;height:100vh;max-width:none;max-height:none;border:none;overflow:hidden;background:#000;color:white;perspective:65vh;animation:exitShaft 2.75s both}
 #arrival::backdrop{background:transparent}
 #arrival .depth{position:absolute;inset:-12%;background:linear-gradient(#130108cc,#53040088),url(/Heaven-is-a-place-on-Earth/play/assets/hell-destination-imagegen-v1.png) center/cover;animation:fallIn 2.6s ease-in both}
 #arrival i{position:absolute;inset:0;border:4vh ridge #551e19;box-shadow:inset 0 0 40px #ff4a00,0 0 25px red;border-radius:50%;animation:tunnel 1.45s calc(var(--i)*-.16s) infinite linear}
 #arrival .rail{position:absolute;left:43%;top:-28%;width:14%;height:150%;clip-path:polygon(0 0,100% 0,52% 62%,48% 62%);background:repeating-linear-gradient(#0000 0 135px,#0009 138px,#ffcc99 140px,#0000 143px),linear-gradient(90deg,#300,#ff5c12,#300 28%,#999 42%,white 47%,#644 53%,#180100 66%,#ff7111 97%,black);animation:slideShaft .34s linear infinite}
 #arrival strong{position:absolute;top:68%;width:100%;text-align:center;font:900 9vh serif;letter-spacing:.25em;color:#ffeebb;text-shadow:0 3px #720200,0 0 25px red}
 @keyframes slideShaft{to{background-position:0 -143px,0 0}}
 @keyframes tunnel{from{transform:scale(.015);opacity:0}40%{opacity:.95}to{transform:scale(1.4);opacity:0}}
 @keyframes fallIn{to{transform:scale(1.7) rotate(12deg)}}
 @keyframes exitShaft{0%,78%{opacity:1}100%{opacity:0}}
 `+ (hell?'':`#arrival .depth{background:url(/Heaven-is-a-place-on-Earth/play/assets/heaven-bg.png) center/cover}#arrival .rail{display:none}#arrival i{border-color:#ffffff38;box-shadow:0 0 55px white}#arrival strong{top:44%;text-shadow:0 3px #0940af,0 0 25px #fff}`);
 document.head.append(css);
 addEventListener('load',()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.body.append(scene);scene.showModal();
  setTimeout(()=>{scene.close();scene.remove();css.remove();},2750);
 });
})();