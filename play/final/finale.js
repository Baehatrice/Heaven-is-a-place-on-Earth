// Orthographic low-poly Earth. Both clients sample the same clock and mesh.
(()=>{
 const pi=Math.PI,tau=2*pi,rad=pi/180;
 const rand=n=>{const r=Math.sin(n*78.233+13.17)*44152.82;return r-Math.floor(r);};
 const clamp=x=>Math.min(1,Math.max(0,x));
 const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
 const sky=new Image();sky.src='/Heaven-is-a-place-on-Earth/play/assets/skill-clouds.png';
 const sprites={};
 for(const [kind,file] of Object.entries({crown:'crown',manager:'angel-wings',field:'mailbox',office:'documents',hell:'sulfur-pixel-v1'})){
  const img=sprites[kind]=new Image();img.src='/Heaven-is-a-place-on-Earth/play/assets/'+file+'.png';
 }
 // Orthographic render from Earth.usdz, Korean peninsula facing the camera.
 const earth=new Image();earth.src='/Heaven-is-a-place-on-Earth/play/assets/earth-korea.png';
 // Audio-only MP4 of the supplied Viral Dirge - Ryan Stasik.mp3.
 const dirge=new Audio();
 dirge.id='finale-music';
 dirge.preload='auto';
 dirge.volume=.65;
 document.getElementById('work-ready')?.addEventListener('click',()=>{
  dirge.src='/Heaven-is-a-place-on-Earth/play/assets/viral-dirge.mp4';
 },{once:true});
 function startDirge(screen,at){
  if(document.getElementById('mute')?.getAttribute('aria-pressed')==='true')return;
  if(!dirge.src)dirge.src='/Heaven-is-a-place-on-Earth/play/assets/viral-dirge.mp4';
  screen.append(dirge);
  async function play(){
   const elapsed=Math.max(0,(Date.now()-at)/1000);
   if(elapsed>=dirge.duration)return;
   if(elapsed>.15)dirge.currentTime=elapsed;
   try{
    await dirge.play();
   }catch(error){
    if(error.name==='NotAllowedError')screen.addEventListener('pointerdown',acquire,{once:true});
    return;
   }
   // A second local window can take over at the same position if this one closes.
   await new Promise(resolve=>{
    dirge.addEventListener('ended',resolve,{once:true});
    dirge.addEventListener('error',resolve,{once:true});
   });
  }
  function acquire(){
   if(navigator.locks)navigator.locks.request('glory-dirge-'+(window.Train?.finaleKey??at),play);
   else play();
  }
  setTimeout(acquire,Math.max(0,at-Date.now()));
 }
 window.showFinale=({nodes,result,at})=>{
  if(document.querySelector('#earthfall'))return;
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  const screen=document.createElement('div');screen.id='earthfall';
  screen.style.cssText='position:fixed;inset:0;background:#020214;z-index:2147483646;overflow:hidden;isolation:isolate';
  screen.innerHTML='<canvas aria-label="조직 붕괴" style="width:100%;height:100%;display:block"></canvas>';
  document.body.append(screen);
  startDirge(screen,at);
  const canvas=screen.firstChild,g=canvas.getContext('2d');
  const end=document.getElementById('aftermath')||document.createElement('dialog');
  end.id='aftermath';
  end.innerHTML='<b>현재 개발은 여기까지입니다.</b><br>다음 장에서는 위계가 사라진 지구에서 사람과 일을 어떻게 다시 조직할지 다룰 예정입니다.';
  end.style.cssText='position:absolute;inset:auto auto 3% 50%;transform:translateX(-50%);margin:0;background:#060723e6;color:#e4efff;border:1px solid #92ccff;box-shadow:0 0 18px #275bc5;padding:10px 20px;width:max-content;max-width:92%;font:15px/1.65 Gulim;text-align:center';
  const serif='"Noto Serif KR","KoPub Batang","AppleMyungjo",Batang,serif';
  const title=document.createElement('div');
  title.textContent='구조 붕괴';
  title.style.cssText=`position:absolute;inset:0;display:grid;place-items:center;color:#fff7dd;font:900 min(8vw,14vh,124px)/1.25 ${serif};letter-spacing:.12em;text-indent:.12em;background:radial-gradient(ellipse 56% 38%,#34000bf5,#410416ac 40%,transparent 100%);text-shadow:0 .035em #890914,0 .08em .12em #200012,0 0 .35em #fd5a27`;
  const cause={
   monopoly:['한 교구가 천국 부서의 절반 이상을 차지하니','그 영광을 거두노라.'],
   race:['한 교구가 홀로 부흥을 서둘러','하늘의 질서를 어지럽혔도다.'],
   deficit:['늘어난 부서를 떠받치기에','그대들이 바친 유황이 모자라도다.'],
   outage:['지옥에서 올리던 유황 봉헌이','모두 끊겼도다.'],
   depleted:['지옥의 마지막 광맥마저 말라','더는 바칠 유황이 없도다.'],
   deadline:['부흥의 때가 끝나고','마지막 유황마저 다하였도다.'],
   test:['영광회의 명에 따라','최후의 심판을 예행하노라.']
  }[result?.reason];
  const leadIn=cause?3.6:0;
  const notice=document.createElement('div');
  if(cause){
   notice.setAttribute('role','status');
   notice.style.cssText=`position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(transparent 12%,#0c113b80 27%,#090d32f2 41%,#090d32f2 59%,#0c113b80 73%,transparent 88%);color:#fffdf2;text-align:center;font:700 min(3.1vw,5vh,54px)/1.48 ${serif};letter-spacing:-.025em;word-break:keep-all;text-shadow:0 2px 5px #02041f`;
   const seal=document.createElement('div');
   seal.style.cssText='display:flex;align-items:center;gap:.85em;margin-bottom:1em;color:#ffdf91;font-size:max(13px,.46em);letter-spacing:.25em';
   seal.innerHTML='<span>영광회</span><img alt="" src="/Heaven-is-a-place-on-Earth/play/assets/angel-wings.png" style="width:2.2em;height:2.2em;image-rendering:pixelated"><span>심판문</span>';
   const rule=document.createElement('div');
   rule.style.cssText='width:min(72vw,20em);height:1px;background:linear-gradient(90deg,transparent,#f5d68c 35% 65%,transparent)';
   notice.append(seal,rule);
   for(const [i,text] of cause.entries()){
    const line=document.createElement('div');
    line.textContent=text;
    line.style.cssText=i?'margin-bottom:.6em;color:#ffebba':'margin-top:.55em';
    notice.append(line);
   }
   notice.append(rule.cloneNode());
   screen.append(notice);
  }
  screen.append(title);
  screen.append(end);
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const bodies=nodes.map(([kind,x,y,parent],i)=>{
   const d=kind==='crown'?0:Math.sqrt((i+.35)/nodes.length)*(.75+.18*rand(i+89)),a=i*2.39996+.12+rand(i+42)*.23;
   const u=Math.cos(a)*d,v=Math.sin(a)*d;
   return {kind,x,y,parent,u,v,z:Math.sqrt(1-d*d),delay:({hell:0,field:.19+(.86-y)*1.08,office:.71+(.54-y)*.97,manager:1.12,crown:1.42})[kind]+rand(i)*.16,
    spin:(rand(18+i)-.5)*11,offset:rand(i+46),size:kind==='crown'?86:kind==='manager'?48:kind==='hell'?38:Math.min(36,260/Math.sqrt(nodes.length))};
  });
  const stars=Array.from({length:1250},(_,i)=>[rand(i)*2800-1400,rand(i+1457)*1000-500,rand(i+3657)]);
  // Sample only opaque crown pixels. All fragments use the shared impact clock.
  const impact=4.14, fadeEnd=impact+1.58;
  let grains;
  function crumble(age,size){
   if(age>=fadeEnd-impact)return;
   if(!grains){
    const tile=document.createElement('canvas'),n=36;
    tile.width=tile.height=n;
    const c=tile.getContext('2d');
    c.drawImage(sprites.crown,0,0,n,n);
    const pixels=c.getImageData(0,0,n,n).data;
    grains=[];
    for(let i=0;i<n*n;i++){
     if(pixels[4*i+3]<100)continue;
     const x=i%n+.5-n/2,y=Math.floor(i/n)+.5-n/2;
     const j=x+Math.round(1.3*Math.sin(y*.7)+.6*Math.sin(y*1.8));
     const part=j<-8?-2:j<-2?-1:j<5?0:j<10?1:2;
     grains.push({x:x/n,y:y/n,part,color:'rgb('+pixels.slice(4*i,4*i+3).join(',')+')',
      delay:.17+.22*rand(i+36)+.12*(.5-y/n),speed:rand(i+21),wind:rand(i+407)*2-1});
    }
   }
   const split=ease(age/.21);
   g.save();
   if(!reduced&&age<.36){
    g.globalAlpha=1-ease(age/.36);g.strokeStyle='#fff8b5';g.lineWidth=2;
    g.beginPath();g.ellipse(0,size*.34,12+age*260,3+age*44,0,0,tau);g.stroke();
   }
   for(const p of grains){
    const d=Math.max(0,age-p.delay),life=d/(.58+.49*p.speed);
    if(life>=1)continue;
    const x=p.x*size+split*p.part*5+d*(p.wind*91+p.part*18)+d*d*55;
    const y=p.y*size+split*(Math.abs(p.part)*4-6)-d*(25+p.speed*117)+d*d*29;
    g.globalAlpha=1-ease((life-.2)/.8);
    g.fillStyle=d===0?p.color:life<.22?'#fffbd1':p.speed>.5?'#ffdb47':'#ffad32';
    const r=(size/36+.35)*(1-life*.68);
    g.fillRect(x-r/2,y-r/2,r,r);
   }
   g.restore();
  }
  function draw(){
   const elapsed=(Date.now()-at)/1000;
   const collapseTime=elapsed-leadIn;
   if(notice.isConnected){
    if(collapseTime>=0)notice.remove();
    else notice.style.opacity=clamp((elapsed-.15)*3)*clamp(-collapseTime*3);
   }
   const hold=3.95;
   const t=collapseTime<hold?0:reduced?fadeEnd+.3:(collapseTime-hold)/1.38;
   if(collapseTime<3.3)title.style.opacity=clamp((collapseTime-.12)*3)*clamp((3.3-collapseTime)*2);
   else if(title.isConnected)title.remove();
   const W=innerWidth,H=innerHeight,dpr=Math.min(devicePixelRatio,1.5);
   if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);}
   const scale=Math.min(H/900,W/1010);
   g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#01020c';g.fillRect(0,0,W,H);
   g.translate(W/2,H/2);g.scale(scale,scale);
   const space=ease((t-1.28)/.62),pull=ease((t-1.6)/1.8);
   g.fillStyle='#d3e3ff';g.globalAlpha=1-space;g.fillRect(-W/scale,-H/scale,2*W/scale,2*H/scale);g.globalAlpha=1;
   if(!space&&sky.naturalWidth){
    g.globalAlpha=.65;g.fillStyle=g.createPattern(sky,'repeat');g.fillRect(-1600,-900,3200,1800);g.globalAlpha=1;
   }
   const glow=(x,y,r,color)=>{
    const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,'transparent');
    g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);
   };
   if(space){
    g.globalAlpha=space;glow(-446,-185,620,'#382064');glow(430,300,600,'#0d3270');
    for(const [x,y,s] of stars){
     const a=s>.96?2.7:1.4;g.globalAlpha=space*(.53+.42*Math.sin(51*s+(reduced?0:t*1.4)));
     g.fillStyle=s>.7?'#9becff':'#fff';g.fillRect(x,y,a,a);
     if(s>.987){g.fillRect(x-5,y+1,13,1);g.fillRect(x+1,y-5,1,13);}
    }
   }
   const R=310+590*(1-pull),Y=295-307*pull+R*(1-pull);
   const rot=0;
   if(t>=1.55){
    g.globalAlpha=1;glow(0,Y,R*1.35,'#28ceff');
    g.save();g.translate(0,Y);g.scale(R,R);g.lineWidth=1/R;
    g.shadowColor='#14a6ff';g.shadowBlur=32;g.fillStyle='#66e7ff';g.beginPath();g.arc(0,0,1.012,0,tau);g.fill();g.shadowBlur=0;
    if(earth.naturalWidth)g.drawImage(earth,-1,-1,2,2);g.restore();
   }
   g.globalAlpha=1;
   const positions=bodies.map(b=>{
    const dt=Math.max(0,t-b.delay),fall=Math.min(1,dt/.84);
    const x=(b.x-.5)*Math.min(1520,W/scale*.94)+Math.sin(b.spin)*dt*80,y=(b.y-.5)*800+820*fall*fall;
    const land=b.kind==='crown'?impact:3.05+b.delay*.7+b.offset*.24,k=clamp((t-1.62)/(land-1.62));
    const u=b.u*Math.cos(rot)+b.z*Math.sin(rot),z=b.z*Math.cos(rot)-b.u*Math.sin(rot);
    const bounce=Math.max(0,t-land),lift=76*Math.abs(Math.sin(bounce*10))*Math.exp(-bounce*4);
    const destX=u*310,destY=-12+b.v*310;
    const startY=(b.y-.5)*660-450;
    const px=x*(1-ease(k))+destX*ease(k),py=t<1.62?y:startY+(destY-startY)*k*k-(b.kind==='crown'?0:lift);
    return {x:px,y:py,angle:b.kind==='crown'?b.spin*dt*(1-ease((k-.58)/.4)):b.spin*Math.min(dt,land-b.delay),size:b.size*(.78+z*.25)*(1+(1-ease(k))*(b.kind==='office'||b.kind==='field'?Math.min(1.22,1.55-0.00085*Math.min(1000,bodies.length))-1:0)),z,dt,k,b};
   });
   for(const p of positions){
    const parent=positions[p.b.parent];if(!parent||p.dt>.17)continue;
    const trunk=p.b.kind==='manager',mine=p.b.kind==='hell';
    g.strokeStyle=p.dt?'#cb142e':trunk?'#5a368c':mine?'#ab551c88':p.b.kind==='office'?'#253fbecc':'#00644ab8';
    g.lineWidth=trunk?3:mine?1.5:1.65;
    g.beginPath();g.moveTo(parent.x,parent.y);
    const dy=p.y-parent.y,bend=(p.b.offset-.5)*Math.min(40,Math.abs(dy)*.33);
    g.bezierCurveTo(parent.x+bend,parent.y+dy*.48,p.x-bend,p.y-dy*.38,p.x,p.y);g.stroke();
   }
   g.imageSmoothingEnabled=false;
   // Draw the crown last so other workers never hide the impact.
   positions.sort((a,b)=>Number(a.b.kind==='crown')-Number(b.b.kind==='crown'));
   for(const {x,y,size,angle,b,k,z} of positions){
    if(b.kind==='crown'&&t>=fadeEnd)continue;
    const img=sprites[b.kind];if(!img?.naturalWidth)continue;
    g.save();g.translate(x,y);g.rotate(angle);g.scale(1,k===1?.55+.45*z:1);
    if(b.kind==='crown'&&t>=impact){
     crumble(t-impact,size);g.restore();continue;
    }
    g.shadowOffsetY=4;g.shadowColor='#000b';g.shadowBlur=4;
    g.drawImage(img,-size/2,-size/2,size,size);g.restore();
   }
   if(t>1.42&&t<1.99){g.fillStyle='rgba(255,255,255,'+Math.max(0,1-Math.abs(t-1.62)*3.7)+')';g.fillRect(-1600,-900,3200,1800);}
   if(t>fadeEnd+.12&&!end.open)end.show();
   if(t<fadeEnd+.2)requestAnimationFrame(draw);else setTimeout(()=>requestAnimationFrame(draw),reduced?450:45);
  }
  draw();
 };
})();