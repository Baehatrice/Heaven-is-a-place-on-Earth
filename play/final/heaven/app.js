(()=>{'use strict';
const canvas=document.getElementById('scene'),sceneCtx=canvas.getContext('2d'),M=window.HRModel,state=M.startRevival(M.create()),$=id=>document.getElementById(id);
const otherCanvas=document.createElement('canvas'),otherCtx=otherCanvas.getContext('2d');let ctx=sceneCtx;
let ownScreenBox=null;
let width=0,height=0,yaw=.58,zoom=1,panX=0,panY=0,drawClock=0,last=performance.now(),points=[],pits=[],framing={scale:1,midX:0,midY:0},seen=0,focus=null,audio=null,gesture=null;
let paused=true,selectedRecruit=null,recruitDrag=null,openPlan=null,selectedPlanKey=null,lastPanelAt=-1,poolKey='',visibleProposalId=null;
const tilt=.34; // Fixed elevation: orbit only around the vertical axis.
const pointers=new Map(),fx=[],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,byId=id=>M.get(state,id),noise=(i,k=1)=>{const n=Math.sin(i*127.1+k*311.7)*43758.5453;return n-Math.floor(n);};
const baseColor=n=>n.kind==='crown'?'#ceaf45':n.kind==='ghost'?'#16734a':n.group>0?'#bac1ca':n.kind==='manager'?'#ffda55':n.kind==='office'?'#4163e6':n.kind==='field'?'#10945e':'#ef9965';
// Stable, append-only dendrites: a new worker never reflows existing workers.
const branchCache=new Map();
function branchPoint(group,kind,index){
 const key=group+':'+kind;let list=branchCache.get(key);if(!list){list=[];branchCache.set(key,list);}
 const baseY=kind==='office'?350:65,roots=kind==='office'?3:4,seed=group*317+(kind==='office'?31:97);
 while(list.length<=index){const i=list.length;let best=null,bestScore=-Infinity;
  for(let attempt=0;attempt<32;attempt++){
   const r=noise(seed+i*41,attempt+1),root=i<roots;
   const parentIndex=root?-1:Math.floor(noise(seed+i*17,attempt+57)*list.length),parent=parentIndex<0?{x:0,z:0,angle:i*2.39996+group*.7}:list[parentIndex];
   const angle=root?i*2.39996+group*.7+(r-.5)*.9:parent.angle+(r-.5)*2.7;
   const length=root?75+noise(seed+i,attempt+5)*85:70+noise(seed+i,attempt+19)*55;
   const candidate={x:parent.x+Math.cos(angle)*length,z:parent.z+Math.sin(angle)*length,y:baseY+(noise(seed+i*7,attempt+83)-.5)*170,angle,parentIndex,born:state.time};
   // Keep each organization inside its own outward-facing sector, with gaps.
   candidate.x=Math.max(-180,Math.min(1000,candidate.x));
   const sideLimit=Math.tan(.46)*(900+candidate.x*2.4)/2.4;
   candidate.z=Math.max(-sideLimit,Math.min(sideLimit,candidate.z));
   const gap=list.length?Math.min(...list.map(n=>Math.hypot(candidate.x-n.x,candidate.z-n.z,(candidate.y-n.y)*.7))):100;
   const children=list.filter(n=>n.parentIndex===parentIndex).length;
   const score=Math.min(gap,125)-Math.hypot(candidate.x,candidate.z)*.025-children*10;
   if(score>bestScore){best=candidate;bestScore=score;}
  }list.push(best);
 }return list[index];
}
function geometry(){const result=[],members=new Map();for(const n of state.nodes)if(n.kind==='office'||n.kind==='field'){const key=n.group+':'+n.kind;if(!members.has(key))members.set(key,[]);members.get(key).push(n);}
 const place=(n,kind,index)=>{const a=n.group*Math.PI*2/5+.35,cx=Math.cos(a)*900,cz=Math.sin(a)*900,b=branchPoint(n.group,kind,index),siblings=members.get(n.group+':'+kind)||[];
  let parent=siblings[b.parentIndex]?.occupied?siblings[b.parentIndex].id:'m'+n.group;
  if(kind==='field'&&parent==='m'+n.group){const offices=(members.get(n.group+':office')||[]).filter(v=>v.occupied).slice(0,3);parent=offices.map((v,i)=>({id:v.id,b:branchPoint(n.group,'office',i)})).sort((u,v)=>Math.hypot(u.b.x-b.x,u.b.z-b.z)-Math.hypot(v.b.x-b.x,v.b.z-b.z))[0]?.id??parent;}
  const spread=n.group===0?4.3:2.4;
  return {x:cx+(b.x*Math.cos(a)-b.z*Math.sin(a))*spread,y:b.y,z:cz+(b.x*Math.sin(a)+b.z*Math.cos(a))*spread,parent,branch:true,curve:noise(index+n.group*211,kind==='office'?17:29)};
 };
 for(const n of state.nodes){let p={x:0,y:1510,z:0,parent:null};const a=n.group*Math.PI*2/5+.35;
  if(n.kind==='manager')p={x:Math.cos(a)*900,y:880,z:Math.sin(a)*900,parent:'crown'};
  else if(n.kind==='hell'){const pit=state.deposits.find(p=>p.id===n.pit),siblings=state.nodes.filter(v=>v.kind==='hell'&&v.pit===n.pit&&!state.revival.failed.includes(v.group)),offset=(siblings.findIndex(v=>v.id===n.id)-(siblings.length-1)/2)*30;p={x:pit.x+offset,y:-1660,z:pit.z,parent:'m'+n.group};}
  else if(n.kind==='office'||n.kind==='field')p=place(n,n.kind,members.get(n.group+':'+n.kind).indexOf(n));
  if(n.group>=0&&n.kind!=='hell'){const o=byId('m'+n.group).offset;p.x+=o.x;p.z+=o.z;p.z+=reduced?0:Math.sin(drawClock*.7+n.group)*3;}
  result.push({...n,...p});
 }
 const ghost=M.growth(state,0);if(ghost.available){const p=place(ghost,ghost.type,members.get('0:'+ghost.type).length),o=byId('m0').offset;p.x+=o.x;p.z+=o.z+(reduced?0:Math.sin(drawClock*.7)*3);result.push({...ghost,...p});}
 return result;
}
function fitCamera(nodes){const c=Math.cos(yaw),s=Math.sin(yaw),cy=Math.cos(tilt),sy=Math.sin(tilt),all=[...nodes.filter(n=>n.kind!=='hell'),...state.deposits.map(p=>({x:p.x/M.CONFIG.groundScale,y:-1677,z:p.z/M.CONFIG.groundScale})),...[-720,720].flatMap(x=>[-720,720].map(z=>({x,y:-1677,z})))],xs=all.map(p=>p.x*c-p.z*s),ys=all.map(p=>-(p.y-65)*cy+(p.x*s+p.z*c)*sy),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);framing={scale:Math.max(.03,Math.min((width-55)/(maxX-minX+40),(height-125)/(maxY-minY+40)))*zoom,spread:Math.max(1,Math.min(2.8,((width-90)/(maxX-minX+40))/Math.max(.03,Math.min((width-55)/(maxX-minX+40),(height-125)/(maxY-minY+40))))),midX:(minX+maxX)/2,midY:(minY+maxY)/2};}
function project(p){const c=Math.cos(yaw),s=Math.sin(yaw),rx=p.x*c-p.z*s,rz=p.x*s+p.z*c,cy=Math.cos(tilt),sy=Math.sin(tilt),relativeY=p.y-65,scale=framing.scale;return {x:width*.5+(rx-framing.midX)*scale*(framing.spread||1)+panX,y:height*.52+(-relativeY*cy+rz*sy-framing.midY)*scale+panY,depth:rz*cy+relativeY*sy,scale};}
function shade(color,factor){return '#'+color.slice(1).match(/../g).map(x=>Math.min(255,Math.round(parseInt(x,16)*factor)).toString(16).padStart(2,'0')).join('');}
// Draw at projected centers in screen coordinates so the artwork never orbits with the camera.
const badges={};
for(const [kind,file] of Object.entries({crown:'crown',manager:'angel-wings',office:'documents',field:'mailbox',hell:'sulfur-pixel-v1'})){
 const image=new Image();
 image.onload=()=>{
  const sprite=document.createElement('canvas'),g=sprite.getContext('2d');
  const scale=96/Math.max(image.width,image.height);
  sprite.width=Math.round(image.width*scale);sprite.height=Math.round(image.height*scale);
  g.imageSmoothingQuality='high';g.drawImage(image,0,0,sprite.width,sprite.height);
  const muted=document.createElement('canvas');muted.width=sprite.width;muted.height=sprite.height;
  const gray=muted.getContext('2d');gray.filter='grayscale(1) contrast(.65)';gray.drawImage(sprite,0,0);
  badges[kind]={sprite,muted};
 };
 image.src='/Heaven-is-a-place-on-Earth/play/assets/'+file+'.png';
}
// Use the same palette and rising phrase as GLORY MAIL's fever.
const prism=['#ff39a8','#ffdc50','#4dffb8','#52baff','#8852ff','#ff39a8'];
const bells=[784,1047,988,1319,1175,988,1568,1319,880,1175,1047,1397,1319,1047,1760,1568];
let lastBell=-1;
function star(x,y,r,color){
 ctx.fillStyle=color;ctx.beginPath();
 ctx.moveTo(x,y-r);ctx.lineTo(x+r*.24,y-r*.24);ctx.lineTo(x+r*.8,y);ctx.lineTo(x+r*.24,y+r*.24);
 ctx.lineTo(x,y+r);ctx.lineTo(x-r*.24,y+r*.24);ctx.lineTo(x-r*.8,y);ctx.lineTo(x-r*.24,y-r*.24);ctx.fill();
}
function gloryLight(p,size){
 const {ready,left,r,c}=growthStatus();
 if(!ready&&!left)return;
 const tau=2*Math.PI,t=reduced?0:state.time,beat=Math.sin(t*5);
 const radius=size*(left?1.95:1.46)*(1+beat*.065);
 ctx.save();ctx.translate(p.x,p.y);
 const light=ctx.createRadialGradient(0,0,0,0,0,radius*1.42);
 light.addColorStop(0,'#fff');light.addColorStop(.28,'#fffadb');
 light.addColorStop(.45,left?'#ff71eac9':'#ffda26d9');light.addColorStop(1,'#ffaf0000');
 ctx.fillStyle=light;ctx.fillRect(-radius*2,-radius*2,radius*4,radius*4);
 const age=left?c.seconds+state.time-r.until:0;
 if(left&&!reduced){
  const bell=Math.floor(age/.13);
  if(bell!==lastBell){lastBell=bell;chime([bells[bell%bells.length]]);}
  const extent=Math.hypot(width,height);
  for(let i=0;i<72;i++){
   const u=(age*(.31+(i%7)*.057)+i*.618)%1;
   const a=i*2.39996+age*.17,d=radius*.55+u*u*extent*.82;
   ctx.globalAlpha=Math.sin(u*Math.PI)*.9;
   const x=Math.cos(a)*d,y=Math.sin(a)*d;
   star(x,y,5+13*u,prism[i%5]);star(x,y,3+7*u,'white');
  }
  ctx.globalAlpha=1;
  if(age<1.1){
   ctx.globalAlpha=1-age/1.1;
   ctx.lineWidth=6;
   for(let i=0;i<5;i++){
    ctx.beginPath();ctx.arc(0,0,25+age*extent*.6+i*7,0,tau);ctx.strokeStyle=prism[i];ctx.stroke();
   }
  }
 }
 ctx.rotate(t*.38);
 for(let i=0;i<24;i++){
  ctx.rotate(tau/24);ctx.fillStyle=left?prism[i%5]+'aa':i%2?'#fffde9dd':'#fca400bf';
  ctx.beginPath();ctx.moveTo(-3,size*.46);ctx.lineTo(0,radius*(i%2?.69:1));ctx.lineTo(3,size*.46);ctx.fill();
 }
 ctx.rotate(-t*1.2);
 ctx.lineWidth=2.5;
 for(let i=0;i<10;i++){
  const a=i*tau/10,d=radius*.57;
  ctx.strokeStyle=left?prism[i%5]:'#fffeca';
  ctx.beginPath();ctx.arc(0,0,d,a,a+.53);ctx.stroke();
  const x=Math.cos(a)*d,y=Math.sin(a)*d;
  star(x,y,7+3*Math.sin(t*4+i),'#fff');
 }
 ctx.restore();
}
function clearFever(){document.body.classList.remove('glory-fever','glory-ready');}
window.addEventListener('duo-end',clearFever);
let mineCelebrating=false;
function drawMusicSignal(point){
 ctx.save();ctx.translate(point.x,point.y);
 const phase=matchMedia('(prefers-reduced-motion: reduce)').matches?0:drawClock*12;
 ctx.lineWidth=3;ctx.shadowBlur=6;
 for(let i=0;i<20;i++){
  ctx.rotate(Math.PI/10);
  ctx.strokeStyle=ctx.shadowColor=['#ff0089','#4700dd','#00faff','#fe22ff'][i%4];
  ctx.beginPath();ctx.moveTo(0,-23);ctx.lineTo(0,-30-5*Math.sin(phase+i*1.6));ctx.stroke();
 }
 ctx.translate(22,-22);
 ctx.fillStyle='#290048';ctx.strokeStyle='#ff37b3';ctx.lineWidth=2;
 ctx.beginPath();ctx.arc(0,0,14,0,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.font='bold 20px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('♫',0,0);
 ctx.restore();
}
function drawBadge(n,starving){
 const badge=badges[n.kind==='ghost'?n.type:n.kind];if(!badge)return;
 const remote=n.group>0,img=remote?badge.muted:badge.sprite;
 const size=(remote?(n.kind==='manager'?21:13):n.kind==='crown'?52:n.kind==='manager'?44:n.kind==='hell'?38:30*badgeScale)*Math.min(1.22,Math.max(.85,Math.sqrt(zoom)));
 const k=size/Math.max(img.width,img.height),w=Math.round(img.width*k),h=Math.round(img.height*k);
 if(n.id==='m0')gloryLight(n.p,size);
 if(n.kind==='hell'&&!remote){
  ctx.beginPath();ctx.arc(n.p.x,n.p.y,21,0,Math.PI*2);ctx.fillStyle='#211438';ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ctx.stroke();
 }
 if(remote)ctx.globalAlpha*=.62;
 else if(starving)ctx.globalAlpha*=.46;
 else{ctx.shadowColor='#27235099';ctx.shadowBlur=2;ctx.shadowOffsetY=1;}
 ctx.drawImage(img,Math.round(n.p.x-w/2),Math.round(n.p.y-h/2),w,h);
 if(mineCelebrating&&n.id==='l0')drawMusicSignal(n.p);
}
// Give overlapping worker icons horizontal room without changing their depth or links.
// Manual offsets live in the horizontal world plane, relative to each branch's parent.
// Apply after automatic spacing to keep the subtree rigid and camera framing stable.
const branchOffsets=new Map();
function positionBranches(nodes){
 const inherited=new Map();
 // Parents can be created after children when the model grows.
 const byNode=new Map(nodes.map(n=>[n.id,n]));
 function offset(n){
  if(!n||n.group!==0||n.kind==='hell')return {x:0,z:0};
  if(inherited.has(n.id))return inherited.get(n.id);
  const parent=offset(byNode.get(n.parent)),own=branchOffsets.get(n.id);
  const delta={x:parent.x+(own?.x||0),z:parent.z+(own?.z||0)};
  inherited.set(n.id,delta);
  return delta;
 }
 for(const n of nodes){
  if(n.group!==0||n.kind==='hell')continue;
  const d=offset(n);
  n.x+=d.x;n.z+=d.z;
 }
}
function startBranch(g){
 const root=g.node;
 if(paused||g.pan||!root||!['manager','office','field'].includes(root.kind))return;
 const ids=new Set([root.id]);
 for(const id of ids)for(const n of points)
  if(n.group===0&&n.kind!=='hell'&&n.parent===id)ids.add(n.id);
 const members=points.filter(n=>ids.has(n.id));
 const xs=members.map(n=>n.p.x),ys=members.map(n=>n.p.y);
 g.branch={ids,base:branchOffsets.get(root.id)||{x:0,z:0},scale:framing.scale,spread:framing.spread,
  minX:Math.min(0,26-Math.min(...xs)),maxX:Math.max(0,width-26-Math.max(...xs)),
  minY:Math.min(0,30-Math.min(...ys)),maxY:Math.max(0,height-36-Math.max(...ys))};
}
function moveBranch(g,dx,dy){
 const b=g.branch,c=Math.cos(g.yaw),s=Math.sin(g.yaw);
 const across=Math.max(b.minX,Math.min(b.maxX,dx))/(b.scale*b.spread);
 const depth=Math.max(b.minY,Math.min(b.maxY,dy))/(b.scale*Math.sin(g.tilt));
 branchOffsets.set(g.node.id,{x:b.base.x+across*c+depth*s,z:b.base.z-across*s+depth*c});
 canvas.style.cursor='grabbing';
}

let badgeScale=1;
function spaceTeam(nodes){
 const c=Math.cos(yaw),s=Math.sin(yaw),unit=framing.scale*framing.spread;
 const team=nodes.filter(n=>n.group===0&&['office','field','ghost'].includes(n.kind));
 badgeScale=Math.max(.43,Math.min(1,Math.sqrt(15/team.length)*Math.min(1.9,zoom)));
 const layout=team.map(n=>({n,...project(n)}));
 const manager=nodes.find(n=>n.id==='m0'),anchor=project(manager);
 const margin=width*(1-zoom)/2+panX;
 const left=margin+32,right=margin+width*zoom-32;
 // Leave the manager fixed when an orbit brings a branch in front of it.
 for(const item of layout){
  const offset=Math.max(0,anchor.y+56-item.y);
  item.n.y-=offset/(framing.scale*Math.cos(tilt));item.y+=offset;
 }
 for(let pass=0;pass<16;pass++){
  for(let i=0;i<layout.length;i++)for(let j=i+1;j<layout.length;j++){
   const a=layout[i],b=layout[j],dy=Math.abs(b.y-a.y);
   if(dy>=66*badgeScale)continue;
   const gap=(49+Math.min(12,zoom*6))*badgeScale*Math.sqrt(1-(dy/(66*badgeScale))**2);
   const shift=(gap-Math.abs(b.x-a.x))*.5;
   if(shift<=0)continue;
   const dx=b.x>=a.x?shift:-shift;
   a.x-=dx;b.x+=dx;
  }
  for(const item of layout)item.x=Math.max(left,Math.min(right,item.x));
 }
 for(const {n,x} of layout){
  const dx=(x-project(n).x)/unit;
  n.x+=dx*c;n.z-=dx*s;
 }
}
// Blender voxel remesh from build-clouds.py. Packed int16 positions/normals + triangle indices.
const banks=JSON.parse($('cloud-meshes').textContent);
function cloudDeck(y,radius,index){
 const data=new Int16Array(Uint8Array.from(atob(banks[index]),c=>c.charCodeAt(0)).buffer);
 const vertices=Float32Array.from(data.subarray(1,1+data[0]),v=>v/20000);
 const indices=data.subarray(1+data[0]),surface=document.createElement('canvas');
 surface.width=index?896:384;surface.height=surface.width*.625;
 const g=surface.getContext('2d'),image=g.createImageData(surface.width,surface.height);
 return [{cloud:true,x:0,y,z:0,radius,vertices,indices,components:1,openEdges:0,
  cache:{surface,g,image,depth:new Float32Array(image.data.length/4)}}];
}
const cloudPlanes=cloudDeck(1230,320,0),hellCloudPlanes=cloudDeck(-155,1650,1);
function cloudPuffs(){return cloudPlanes.map(n=>({...n,p:project(n)}));}
// Orthographic depth buffer with interpolated lighting. Panning and zoom reuse the last view.
function shadeBank({vertices:v,indices,cache}){
 const {surface:{width:w,height:h},g,image,depth}=cache;
 const c=Math.cos(yaw),s=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt),r=w/2.2;
 const pts=[],pixels=image.data;
 pixels.fill(0);depth.fill(-Infinity);
 for(let i=0;i<v.length;i+=6){
  const x=v[i]*c-v[i+2]*s,z=v[i]*s+v[i+2]*c,y=v[i+1];
  const nx=v[i+3]*c-v[i+5]*s,ny=v[i+4],nz=v[i+3]*s+v[i+5]*c;
  const light=.84*ny-.38*nx+.33*nz;
  pts.push({x:w/2+x*r,y:h/2+(z*st-y*ct)*r,z:z*ct+y*st,
   shade:Math.min(1,Math.max(0,.65-.58*light-y*.48))});
 }
 for(let i=0;i<indices.length;i+=3){
  const a=pts[indices[i]],b=pts[indices[i+1]],d=pts[indices[i+2]];
  const bx=b.x-a.x,by=b.y-a.y,dx=d.x-a.x,dy=d.y-a.y,det=bx*dy-by*dx;
  if(Math.abs(det)<1e-6)continue;
  const x0=Math.max(0,Math.ceil(Math.min(a.x,b.x,d.x))),x1=Math.min(w-1,Math.max(a.x,b.x,d.x));
  const y0=Math.max(0,Math.ceil(Math.min(a.y,b.y,d.y))),y1=Math.min(h-1,Math.max(a.y,b.y,d.y));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const u=((x-a.x)*dy-(y-a.y)*dx)/det,t=((y-a.y)*bx-(x-a.x)*by)/det,m=1-u-t;
   if(Math.min(u,t,m)<-1e-6)continue;
   const k=y*w+x,z=m*a.z+u*b.z+t*d.z;
   if(depth[k]>=z)continue;
   depth[k]=z;
   const q=m*a.shade+u*b.shade+t*d.shade;
   pixels[k*4]=255-108*q;pixels[k*4+1]=255-80*q;pixels[k*4+2]=255-28*q*q;pixels[k*4+3]=255;
  }
 }
 g.putImageData(image,0,0);cache.angle=yaw;
}
function drawCloud(n){
 if(n.cache.angle!==yaw)shadeBank(n);
 const p=project(n),size=2.2*n.radius*p.scale,w=size*(framing.spread||1),h=size*.625;
 ctx.save();ctx.globalAlpha=1;ctx.imageSmoothingEnabled=true;
 ctx.drawImage(n.cache.surface,p.x-w/2,p.y-h/2,w,h);ctx.restore();
}
function textAt(text,p,color='#384563',size=10){ctx.save();const rgb=color.match(/^#([a-f0-9]{6})$/i);if(rgb){const c=rgb[1].match(/../g).map(v=>parseInt(v,16));if(c[0]*.2126+c[1]*.7152+c[2]*.0722>150)color=shade(color,.52);}ctx.font='500 '+Math.max(10,size)+'px Arial';ctx.lineWidth=3;ctx.lineJoin='round';ctx.strokeStyle='rgba(255,255,255,.92)';ctx.strokeText(text,p.x,p.y);ctx.fillStyle=color;ctx.fillText(text,p.x,p.y);ctx.restore();}

// Fit the mine independently so orbiting the larger floor never shrinks the upper teams.
const mineRadius=2646*M.CONFIG.groundScale,groundExtent=mineRadius*2;
function floorPoint(x,z,y=-1677){
 const c=Math.cos(yaw),s=Math.sin(yaw),unit=zoom/framing.scale;
 const u=(x*c-z*s)*(width-92)*unit/(2*mineRadius*framing.spread);
 const v=(x*s+z*c)*height*.19*unit/(mineRadius*Math.sin(tilt));
 const center=65-(framing.midY+height*.226*unit)/Math.cos(tilt);
 return {x:u*c+v*s,y:center+y+1677,z:v*c-u*s};
}
function drawGround(){
 const extent=Math.ceil(groundExtent/320)*320;
 ctx.save();
 // Keep the horizon behind the lower cloud and away from the PRO labels.
 ctx.beginPath();ctx.rect(0,project(floorPoint(0,0)).y-height*.224*zoom,width,height*.53*zoom);ctx.clip();
 for(let v=-extent;v<=extent;v+=320){ctx.strokeStyle=v%960===0?'#8d809488':'#a7a4b544';ctx.lineWidth=.6;for(const [a,b] of [[floorPoint(v,-extent),floorPoint(v,extent)],[floorPoint(-extent,v),floorPoint(extent,v)]]){const p=project(a),q=project(b);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}ctx.restore();}
// The broad lower deck stays behind the player's interactive nodes.
function drawVeil(){for(const cloud of hellCloudPlanes)drawCloud(cloud);}
function pitSize(p){return (55+p.rate*8)*1.75;}
function pitAt(x,y){return pits.map(p=>({p,d:Math.hypot(p.p.x-x,p.p.y-y)})).filter(v=>v.d<Math.max(20,pitSize(v.p)*framing.scale)).sort((a,b)=>a.d-b.d)[0]?.p;}
function drawDeposits(){pits=state.deposits.map(p=>({...p,...floorPoint(p.x,p.z),p:project(floorPoint(p.x,p.z))}));const dragging=gesture?.moved&&gesture.node?.kind==='hell'&&!gesture.pan,target=dragging?pitAt(gesture.toX,gesture.toY):null;
 for(const [index,pit] of pits.entries()){
  const rich=pit.rate>=6,poor=pit.rate<3,empty=pit.amount<=0,r=pitSize(pit),fill=empty?'#141b1b':rich?'#482996':poor?'#68778c':'#435396',edge=empty?'#34403c':rich?'#ac8cff':poor?'#a8becb':'#81dfff';
  ctx.beginPath();for(let i=0;i<8;i++){const a=i/7*Math.PI*2,rr=r*(.84+noise(index,i%7+1)*.16),p=project({x:pit.x+Math.cos(a)*rr,y:pit.y,z:pit.z+Math.sin(a)*rr*.75});i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);}ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=target?.id===pit.id?'#fff7c8':edge;ctx.lineWidth=target?.id===pit.id?2:rich?1.3:.7;ctx.stroke();
  // More productive seams carry more and taller sulfur crystals, not just a different hue.
  if(!empty){const count=Math.ceil(pit.rate);for(let i=0;i<count;i++){const a=i*2.39996+index,rr=Math.sqrt((i+.5)/count)*r*.66,x=pit.x+Math.cos(a)*rr,z=pit.z+Math.sin(a)*rr*.7,h=12+pit.rate*2.4,verts=[{x:x-9,y:pit.y+1,z},{x,y:pit.y+1+h,z:z+2},{x:x+8,y:pit.y+1,z:z+4}].map(project);ctx.beginPath();verts.forEach((p,j)=>j?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle=rich?'#f7d36d':poor?'#929168':'#cbb570';ctx.fill();}}
  const label=empty?'고갈':'≈'+(pit.rate*M.exchange(state)).toFixed(1)+'/s',labelY=pit.p.y+Math.max(17,r*framing.scale*.6+8);textAt(label,{x:pit.p.x-15,y:labelY},empty?'#696271':rich?'#39168f':poor?'#48566d':'#213982',rich?10:9);ctx.fillStyle='#2d2922';ctx.fillRect(pit.p.x-14,labelY+5,28,2);ctx.fillStyle=edge;ctx.fillRect(pit.p.x-14,labelY+5,28*pit.amount/pit.max,2);
  if(dragging&&target?.id===pit.id){const occupied=state.nodes.filter(n=>n.kind==='hell'&&n.pit===pit.id).length;textAt(Math.ceil(pit.amount)+' 유황 · '+pit.pressure+' atm'+(occupied?' · 공동 채굴':''),{x:pit.p.x+25,y:pit.p.y-8},'#ffe3a5',10);}
 }
}
function along(a,b,t){const bend=Math.sin(t*Math.PI),curve=a.branch?(a.curve-.5)*65:0;return {x:a.x+(b.x-a.x)*t+bend*curve,y:a.y+(b.y-a.y)*t-bend*(a.branch?10:20),z:a.z+(b.z-a.z)*t+bend*curve*.7};}
function line(a,b){ctx.beginPath();for(let i=0;i<=24;i++){const t=i/24,q=along(a,b,t);if(a.stress>60&&!reduced)q.x+=Math.sin(drawClock*30+i)*a.stress*.04;const p=project(q);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);}ctx.stroke();}
function glow(p,color,r=10){ctx.save();const grad=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);grad.addColorStop(0,color);grad.addColorStop(1,color+'00');ctx.fillStyle=grad;ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fill();ctx.restore();}
function beginOrganization(n){ctx=n.group>0?otherCtx:sceneCtx;ctx.save();}
function endOrganization(){ctx.restore();ctx=sceneCtx;}
function fadeBehindPlayer(target,strength=1){
 if(!ownScreenBox)return;const b=ownScreenBox,cx=b.x+b.w/2,cy=b.y+b.h/2,rx=Math.max(80,b.w*.69),ry=Math.max(85,b.h*.69);
 target.save();target.globalCompositeOperation='destination-out';target.globalAlpha=strength;target.translate(cx,cy);target.scale(rx,ry);
 const fade=target.createRadialGradient(0,0,0,0,0,1);fade.addColorStop(0,'rgba(0,0,0,1)');fade.addColorStop(.64,'rgba(0,0,0,1)');fade.addColorStop(.82,'rgba(0,0,0,.5)');fade.addColorStop(1,'rgba(0,0,0,0)');target.fillStyle=fade;target.beginPath();target.arc(0,0,1,0,Math.PI*2);target.fill();target.restore();
}
function nodeSize(n){const base=n.kind==='manager'?16:n.kind==='crown'?21:11;return n.group===0?Math.max(base*1.7,8.5/framing.scale):Math.max(base,3/framing.scale);}
function compositeOtherOrganizations(){fadeBehindPlayer(otherCtx);
 ctx.save();ctx.globalCompositeOperation='destination-over';ctx.globalAlpha=.6;ctx.drawImage(otherCanvas,0,0,width,height);ctx.restore();
}
function drawWorkMeter(n,base,starved){
 const x=Math.round(n.p.x),y=Math.round(n.p.y);
 ctx.save();ctx.translate(x,y);ctx.scale(badgeScale,badgeScale);ctx.translate(-x,-y);ctx.lineCap='round';
 const ring=(width,color,part=1)=>{
  ctx.beginPath();ctx.arc(x,y,19,-Math.PI/2,Math.PI*2*part-Math.PI/2);
  ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();
 };
 ring(6,'#ffffffea');ring(4,starved?'#d61b35':'#a6a9c4');
 if(n.ready){ring(5,'#97024c');ring(3,'#ffe500');}
 else if(n.progress>0)ring(4,starved?'#ff9566':base,n.progress);
 const amount=Math.max(0,Math.min(1,n.energy/M.capacity(n)));
 ctx.fillStyle='#fff';ctx.fillRect(x-23,y+22,46,9);
 ctx.fillStyle=starved?'#8f0b22':'#1b1938';ctx.fillRect(x-22,y+23,44,7);
 ctx.fillStyle=amount<.25?'#ff784e':'#ffe040';ctx.fillRect(x-21,y+24,42*amount,5);
 ctx.restore();
}
let readyFlags=[];
function drawWorkAlerts(){
 readyFlags=[];
 const workers=points.filter(n=>n.group===0&&n.occupied&&['field','office'].includes(n.kind));
 const lastField=state.train&&state.nodes.filter(n=>n.group===0&&n.kind==='field'&&n.occupied).length===1;
 const pulse=reduced?0:(1+Math.sin(drawClock*5))*.5;
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
 for(const n of workers){
  if(n.ready||n.energy>=.0001)continue;
  const x=Math.round(n.p.x+15*badgeScale),y=Math.round(n.p.y-14*badgeScale);ctx.save();ctx.translate(x,y);ctx.scale(badgeScale,badgeScale);ctx.translate(-x,-y);
  ctx.fillStyle='#d80023';ctx.strokeStyle='white';ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(x,y,12+pulse,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.font='bold 14px Arial';ctx.fillStyle='#fff';ctx.fillText(lastField&&n.kind==='field'?'!':Math.max(1,Math.ceil(M.closureDelay(state)-(n.idle||0))),x,y+1);ctx.restore();
 }
 for(const n of workers){
  if(!n.ready)continue;
  const x=Math.round(n.p.x),y=Math.round(n.p.y);ctx.save();ctx.translate(x,y);ctx.scale(badgeScale,badgeScale);ctx.translate(-x,-y);
  if(!reduced){
   const age=(drawClock-n.proposal.createdAt)%1.4;
   ctx.globalAlpha=Math.max(0,1-age/1.4);ctx.strokeStyle='#e00065';ctx.lineWidth=3;
   ctx.beginPath();ctx.arc(x,y,23+age*11,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;
  }
  const cy=Math.round(y-35-pulse*3);
  readyFlags.push({n,x,y:y+(cy-y)*badgeScale});
  ctx.fillStyle='#310144';ctx.fillRect(x-23,cy-10,48,23);
  ctx.fillStyle='#ffeb27';ctx.fillRect(x-23,cy-12,46,22);
  ctx.fillStyle='#aa0054';ctx.fillRect(x-21,cy-10,42,18);
  ctx.beginPath();ctx.moveTo(x-6,cy+9);ctx.lineTo(x,cy+15);ctx.lineTo(x+6,cy+9);ctx.fill();
  ctx.fillStyle='#fff879';ctx.font='900 13px "Malgun Gothic",sans-serif';ctx.fillText('결재',x,cy);ctx.restore();
 }
 ctx.restore();
}
function chime(notes){
 if(!audio)return;
 notes.forEach((hz,i)=>{
  const o=audio.createOscillator(),g=audio.createGain(),at=audio.currentTime+i*.06;
  o.type='triangle';o.frequency.setValueAtTime(hz*.8,at);o.frequency.exponentialRampToValueAtTime(hz,at+.022);
  g.gain.setValueAtTime(.04,at);g.gain.exponentialRampToValueAtTime(.0001,at+.19);
  o.connect(g).connect(audio.destination);o.start(at);o.stop(at+.2);
 });
}
document.addEventListener('pointerdown',e=>{
 if(e.target.closest('button,#recruits')){unlockAudio();chime([610]);}
},true);
function readySound(){
 if(audio?.state!=='running')return;
 for(const [i,freq] of [784,1046.5].entries()){
  const tone=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+i*.095;
  tone.frequency.value=freq;gain.gain.setValueAtTime(.001,t);
  gain.gain.exponentialRampToValueAtTime(.06,t+.01);gain.gain.exponentialRampToValueAtTime(.001,t+.27);
  tone.connect(gain).connect(audio.destination);tone.start(t);tone.stop(t+.28);
 }
}

const shedPieces=[];
function drawDepartures(map){
 if(reduced)return;
 for(const n of points)if(!map.has(n.id)){
  branchOffsets.delete(n.id);if(!n.group)chime([330,220,147]);
  shedPieces.push({n,at:state.time+noise(n.p.x)*.55,vx:(noise(n.p.y)-.5)*190});
 }
 for(let i=shedPieces.length-1;i>=0;i--){
  const b=shedPieces[i],t=Math.max(0,state.time-b.at);
  if(t>1.6){shedPieces.splice(i,1);continue;}
  beginOrganization(b.n);ctx.translate(b.n.p.x+t*b.vx,b.n.p.y+height*.72*t*t);ctx.rotate(t*b.vx*.07);
  ctx.globalAlpha=Math.min(1,1.6-t);
  drawBadge({...b.n,p:{x:0,y:0}},false);
  endOrganization();
 }
}
function draw(){ctx=sceneCtx;ctx.clearRect(0,0,width,height);otherCtx.clearRect(0,0,width,height);const all=geometry(),nodes=all.filter(n=>!state.revival.failed.includes(n.group)),map=new Map(nodes.map(n=>[n.id,n]));fitCamera(all);spaceTeam(nodes);positionBranches(nodes);
 if(!reduced)for(const n of nodes){
  if(n.openedAt==null||state.time-n.openedAt>=.38)continue;
  const parent=map.get(n.parent);if(!parent)continue;
  const k=(1-(state.time-n.openedAt)/.38)**3;
  for(const axis of ['x','y','z'])n[axis]+=(parent[axis]-n[axis])*k;
 }
 for(const n of nodes)if(n.kind==='hell')Object.assign(n,floorPoint(n.x,n.z,n.y));
 const own=nodes.filter(n=>n.group===0&&['manager','office','field','ghost'].includes(n.kind)).map(project);const xs=own.map(p=>p.x),ys=own.map(p=>p.y);ownScreenBox={x:Math.min(...xs)-24,y:Math.min(...ys)-25,w:Math.max(...xs)-Math.min(...xs)+48,h:Math.max(...ys)-Math.min(...ys)+50};drawGround();drawDeposits();fadeBehindPlayer(sceneCtx,gesture?.moved&&gesture.node?.kind==='hell'&&!gesture.pan?0:1);drawVeil();drawDepartures(map);if(gesture?.moved&&gesture.node?.kind==='hell'&&!gesture.pan)drawDeposits();
 for(const n of nodes){const b=map.get(n.parent);if(!b)continue;beginOrganization(n);const worker=n.kind==='field'||n.kind==='office';ctx.strokeStyle=n.group>0?'#68778b':n.group===0&&n.stress>60?'#d16a57':baseColor(n);ctx.globalAlpha=n.group>0?.95:worker?(!n.occupied?.32:n.energy>0||n.ready?.95:.8):.85;ctx.lineWidth=n.group>0?(worker?1.25:1.8):n.kind==='hell'?1.6:1.2;if(worker&&!n.occupied)ctx.setLineDash([4,6]);line(n,b);ctx.setLineDash([]);ctx.globalAlpha=1;
 if(n.kind==='hell'&&n.group===0&&byId('m'+n.group).flow>0){const flow=byId('m'+n.group).flow,count=Math.min(40,Math.ceil(flow*2));for(let i=0;i<count;i++){const t=(drawClock*(.12+flow*.025)+i/count)%1,p=project(along(n,b,t));ctx.globalAlpha=n.group===0?.95:.35;glow(p,'#ffd478',5);ctx.fillStyle='#8f5900';ctx.fillRect(p.x-1.5,p.y-1.5,3,3);ctx.globalAlpha=1;}}endOrganization();}
 points=nodes.map(n=>({...n,p:project(n)}));for(const n of [...points,...cloudPuffs()].sort((a,b)=>a.p.depth-b.p.depth)){if(n.cloud){drawCloud(n);continue;}beginOrganization(n);const worker=n.kind==='office'||n.kind==='field',active=n.occupied&&n.energy>0,empty=worker&&!n.occupied,starving=worker&&n.occupied&&!n.ready&&n.energy<.0001,base=baseColor(n);
 if(n.kind==='crown'||n.group===0&&(n.ready||n.kind==='ghost'||active&&worker)){ctx.globalAlpha=n.group>0?.22:.6+.2*Math.sin(drawClock*4);glow(n.p,n.ready?'#ffe7a5':base,n.kind==='crown'?40:24);ctx.globalAlpha=1;}
 ctx.save();if(empty){ctx.globalAlpha=.65;ctx.setLineDash([3,3]);}if(n.kind==='ghost'){ctx.globalAlpha=.7;ctx.setLineDash([2,3]);ctx.strokeStyle=base;ctx.beginPath();ctx.arc(n.p.x,n.p.y,15,0,Math.PI*2);ctx.stroke();}drawBadge(n,starving);ctx.restore();
 if(worker&&n.group===0&&n.occupied)drawWorkMeter(n,base,starving);
 if(worker&&!n.group&&empty){
  const available=byId('m0').recruits.length>0;
  ctx.save();ctx.translate(n.p.x,n.p.y);
  ctx.shadowColor=available?'#ffac00':'#4152c1';ctx.shadowBlur=available?9:2;
  ctx.fillStyle=available?'#fff643':'white';ctx.strokeStyle='#161264';ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(0,0,19,0,Math.PI*2);ctx.fill();ctx.setLineDash([5,3]);
  ctx.lineDashOffset=reduced?0:-drawClock*12;ctx.stroke();ctx.shadowBlur=0;
  ctx.fillStyle='#141265';ctx.fillRect(-10,4,13,8);ctx.beginPath();ctx.arc(-4,-3,6,0,Math.PI*2);ctx.fill();
  ctx.fillRect(4,-7,12,4);ctx.fillRect(8,-11,4,12);
  ctx.fillStyle=available?'#a00052':'#141265';ctx.fillRect(-19,17,38,16);
  ctx.font='bold 11px Gulim';ctx.textAlign='center';ctx.fillStyle='#fff';
  ctx.fillText(n.kind==='office'?'기획':'전도',0,29);ctx.restore();
 }
 if(worker&&!n.group&&n.openedAt!=null&&state.time-n.openedAt<.85){
  const t=(state.time-n.openedAt)/.85,from=project(map.get(n.parent)),p=n.p;
  ctx.save();ctx.globalAlpha=1-t;ctx.strokeStyle='#ffb400';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(from.x,from.y);ctx.lineTo(p.x,p.y);ctx.stroke();
  ctx.beginPath();ctx.arc(p.x,p.y,18+(reduced?0:32*t),0,Math.PI*2);ctx.stroke();
  textAt('부서 +1',{x:p.x-22,y:p.y-24-24*t},'#9e005b',14);ctx.restore();
 }
 if(n.id==='l0'&&state.time<locateUntil&&state.deposits.some(d=>d.id===n.pit&&d.amount<=0)){
  ctx.strokeStyle='#c30031';ctx.lineWidth=3;ctx.beginPath();
  ctx.arc(n.p.x,n.p.y,28+(reduced?0:Math.sin(drawClock*6)*4),0,Math.PI*2);ctx.stroke();
 }
 if(n.id==='m0'){
  const {left,ready}=growthStatus();
  if(ready||left){ctx.strokeStyle=left?'#c31559':'#dfa000';ctx.lineWidth=2;ctx.beginPath();ctx.arc(n.p.x,n.p.y,26+Math.sin(drawClock*5)*2,0,2*Math.PI);ctx.stroke();}
 }
 if(gesture?.moved&&gesture.branch?.ids.has(n.id)){
  ctx.beginPath();ctx.arc(n.p.x,n.p.y,n.id===gesture.node.id?25:20,0,Math.PI*2);
  ctx.strokeStyle=n.id===gesture.node.id?'#6730dd':'#8380d5';ctx.lineWidth=2;ctx.stroke();
 }
 if(n.id===focus){ctx.strokeStyle='#6223a4';ctx.strokeRect(n.p.x-24,n.p.y-24,48,48);}endOrganization();}
 for(const n of points){beginOrganization(n);if(n.group===0&&['manager','office'].includes(n.kind)){const count=M.supportCount(byId(n.id));if(count)textAt('보조 '+count+'/4',{x:n.p.x-20,y:n.p.y+42},'#384563',10);if((selectedRecruit||recruitDrag)&&M.canStaff(byId(n.id))){ctx.strokeStyle='#6b43bf';ctx.setLineDash([4,3]);ctx.strokeRect(n.p.x-22,n.p.y-22,44,44);ctx.setLineDash([]);}}if(n.kind==='manager'){textAt(n.group===0?'나 · PRO':'PRO '+(n.group+1),{x:n.p.x+(n.group===0?27:13),y:n.p.y-10},n.group===0?'#795000':baseColor(n),10);textAt(n.departments+'곳',{x:n.p.x+(n.group===0?27:13),y:n.p.y+6},n.group===0?'#554200':'#687080',12);}if(n.kind==='crown')textAt('GLORY',{x:n.p.x+31,y:n.p.y-7},'#4e3b7e');if(n.kind==='hell'&&n.group===0)textAt(n.stopped?'LITE · 휴식':'LITE · '+byId('m0').flow.toFixed(1)+'/s',{x:n.p.x+21,y:n.p.y-8},'#9e490a');if(n.kind==='ghost')textAt('+ '+(n.type==='office'?'PLUS':'BASIC'),{x:n.p.x+17,y:n.p.y},n.affordable?'#b8f5d3':'#697b77');endOrganization();}
 
 // One small label per tier, anchored to the player's actual nodes.
 for(const [kind,label] of [['office','PLUS'],['field','BASIC']]){const n=points.filter(n=>n.group===0&&n.kind===kind).sort((a,b)=>a.p.x-b.p.x)[0];if(n)textAt(label,{x:Math.max(4,n.p.x-60),y:n.p.y+3},baseColor(n),10);}
 if(gesture?.moved&&gesture.node?.kind==='hell'&&!gesture.pan){const n=points.find(n=>n.id===gesture.node.id);ctx.strokeStyle='#ffda55';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(n.p.x,n.p.y);ctx.lineTo(gesture.toX,gesture.toY);ctx.stroke();ctx.setLineDash([]);glow({x:gesture.toX,y:gesture.toY},'#ffc77a',13);textAt('매장지에 놓기',{x:gesture.toX+13,y:gesture.toY-10},'#ffda55');}
 for(const f of fx){const n=map.get(f.id),m=n&&map.get('m'+n.group);if(!n||!m||n.group!==0)continue;const t=(state.time-f.time)/1.1;if(t>1)continue;const p=project(f.type==='supply'?along(m,n,t):along(n,m,t));ctx.globalAlpha=1-t;if(f.type==='recruit'||f.type==='approved'){glow(p,'#327449',12);textAt('+'+f.amount,{x:p.x+6,y:p.y-4},'#327449',12);}else if(f.type==='supply')glow(p,'#ffda55',8);else if(f.type==='whip'){const q=project(n);ctx.strokeStyle='#ffb078';ctx.beginPath();ctx.arc(q.x,q.y,8+t*30,0,Math.PI*2);ctx.stroke();}ctx.globalAlpha=1;}
 compositeOtherOrganizations();drawWorkAlerts();
}
function unlockAudio(){try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{});}catch{}}
function whipSound(){if(!audio||audio.state!=='running')return;const b=audio.createBuffer(1,Math.floor(audio.sampleRate*.09),audio.sampleRate),data=b.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/data.length,4);const src=audio.createBufferSource(),gain=audio.createGain();src.buffer=b;gain.gain.value=.12;src.connect(gain).connect(audio.destination);src.start();src.onended=()=>{src.disconnect();gain.disconnect();};}
function say(message){$('status').textContent=message;$('hint').textContent=message;$('hint').style.opacity='1';}
function clickPlacement(){return !!byId('m0').upgrades.basic_seat;}
function activate(n){if(!n||paused)return;unlockAudio();const actual=byId(n.id);if(!actual)return;chime([n.kind==='office'?660:n.kind==='field'?523:392]);
 if(clickPlacement()&&selectedRecruit&&M.canStaff(actual)){if(M.staff(state,n.id,selectedRecruit)){selectedRecruit=null;poolKey='';say('인력 배치 완료');renderPanel();}return;}
 if(n.kind==='manager'){updatePro();$('pro-popup').showModal();return;}
 if(['field','office'].includes(n.kind)){
  if(!actual.occupied){if(!clickPlacement()){say('대기 신도를 빈자리로 끌어 놓으세요.');return;}if(M.staff(state,n.id,byId('m0').recruits[0]?.id)){selectedRecruit=null;poolKey='';say('신도 배치 완료');}else say('대기 신도 없음');renderPanel();return;}
  if(actual.ready){showProposal(actual);return;}if(n.kind==='field'&&$('training-mode').checked){say(M.train(state,n.id)?'교육 완료':'교육 불가 · 유황 12 필요');renderPanel();return;}
  const before=actual.energy;if(M.supply(state,n.id)){say((n.kind==='office'?'PLUS':'BASIC')+' 유황 +'+(actual.energy-before).toFixed(1)+' · '+actual.energy.toFixed(1)+' / '+M.capacity(actual));}else say(actual.energy>=M.capacity(actual)-.001?'보급 가득':'유황 부족');
 }else if(M.click(state,n.id)){if(n.kind==='hell')window.HRPair?.whip();say('채찍질 · 부담 ↑');}renderPanel();
}
function nearest(x,y,touch=false){
 const flag=readyFlags.find(f=>Math.abs(f.x-x)<=23*badgeScale&&Math.abs(f.y-y)<=12*badgeScale);
 if(flag)return flag.n;
 return points.filter(n=>n.group===0).map(n=>({n,d:Math.hypot(n.p.x-x,n.p.y-y)})).filter(v=>v.d<Math.max(touch?30:24,nodeSize(v.n)*framing.scale*1.5)).sort((a,b)=>a.d-b.d||b.n.p.depth-a.n.p.depth)[0]?.n;}
function location(e){const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
function beginGesture(){const list=[...pointers.values()];if(list.length>=2){const [a,b]=list;gesture={multi:true,distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),x:(a.x+b.x)/2,y:(a.y+b.y)/2,zoom,panX,panY};}}
canvas.addEventListener('pointerdown',e=>{const p=location(e);$('node-info').hidden=true;pointers.set(e.pointerId,p);canvas.setPointerCapture(e.pointerId);unlockAudio();if(pointers.size===1){gesture={x:p.x,y:p.y,yaw,tilt,panX,panY,moved:false,pan:e.shiftKey||e.button===2,node:nearest(p.x,p.y,e.pointerType==='touch')};startBranch(gesture);}else beginGesture();});
canvas.addEventListener('pointermove',e=>{const p=location(e);if(!pointers.has(e.pointerId)){const n=nearest(p.x,p.y);canvas.style.cursor=n?'pointer':'grab';showNodeInfo(n,p);return;}pointers.set(e.pointerId,p);if(!gesture)return;if(gesture.multi&&pointers.size>=2){const [a,b]=[...pointers.values()];zoom=Math.max(.5,Math.min(6,gesture.zoom*Math.hypot(a.x-b.x,a.y-b.y)/gesture.distance));panX=gesture.panX+(a.x+b.x)/2-gesture.x;panY=gesture.panY+(a.y+b.y)/2-gesture.y;return;}const dx=p.x-gesture.x,dy=p.y-gesture.y;if(Math.hypot(dx,dy)>5)gesture.moved=true;gesture.toX=p.x;gesture.toY=p.y;if(gesture.moved){if(gesture.branch){moveBranch(gesture,dx,dy);return;}if(gesture.node?.kind==='hell'&&!gesture.pan){return;}if(gesture.pan){panX=gesture.panX+dx;panY=gesture.panY+dy;}else{yaw=gesture.yaw+dx*.006;}}});
canvas.addEventListener('pointerup',e=>{if(gesture&&!gesture.multi){if(!gesture.moved)activate(gesture.node);
 else if(gesture.branch){const p=location(e);moveBranch(gesture,p.x-gesture.x,p.y-gesture.y);canvas.style.cursor='grab';}
 else if(gesture.node?.kind==='hell'&&!gesture.pan){const p=location(e),pit=pitAt(p.x,p.y);if(!paused&&pit&&M.moveLite(state,gesture.node.id,pit.id)){window.HRPair?.assign(pit.index);$('status').textContent='예상 '+(pit.rate*M.exchange(state)).toFixed(1)+'/초';}}}pointers.delete(e.pointerId);gesture=null;});canvas.addEventListener('pointercancel',e=>{if(gesture?.branch)branchOffsets.set(gesture.node.id,gesture.branch.base);canvas.style.cursor='grab';pointers.delete(e.pointerId);gesture=null;});canvas.addEventListener('contextmenu',e=>e.preventDefault());canvas.addEventListener('pointerleave',()=>{$('node-info').hidden=true;});
canvas.addEventListener('wheel',e=>{e.preventDefault();if(gesture?.branch)return;zoom=Math.max(.5,Math.min(6,zoom*Math.exp(-e.deltaY*.001)));},{passive:false});
canvas.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();const list=points.filter(n=>n.group===0),i=list.findIndex(n=>n.id===focus);focus=list[(i+(e.shiftKey?-1:1)+list.length)%list.length]?.id;}else if(e.key==='Enter'||e.key===' '){e.preventDefault();activate(points.find(n=>n.id===focus));}else if(e.key.startsWith('Arrow')){e.preventDefault();if(e.key==='ArrowLeft')yaw-=.1;if(e.key==='ArrowRight')yaw+=.1;}else if(e.key==='0'){yaw=.58;zoom=1;panX=panY=0;}});
new ResizeObserver(()=>{const r=canvas.getBoundingClientRect();width=r.width;height=r.height;const ratio=Math.min(2,devicePixelRatio||1);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);otherCanvas.width=canvas.width;otherCanvas.height=canvas.height;otherCtx.setTransform(ratio,0,0,ratio,0,0);ctx.setTransform(ratio,0,0,ratio,0,0);draw();}).observe(canvas);
const reasons={depleted:'전 매장지 고갈',deadline:'최후의 심판',outage:'지옥 봉헌 중단',deficit:'유황 공급 한계 초과',race:'과속 성장',monopoly:'부서 독점'};
let wreck=null;
function beginFall(){
 clearFever();
 paused=true;gesture=null;selectedRecruit=null;recruitDrag=null;
 for(const d of document.querySelectorAll('dialog[open]'))d.close();
 $('rail').inert=true;$('board').inert=true;$('node-info').hidden=true;
 $('hint').textContent='';$('crisis').hidden=true;
 document.querySelector('.desktop-taskbar').inert=true;$('round-clock').textContent='00:00';
 if(!window.Duo&&state.revival.live)window.HRPair?.breakSupply();
 // Start from the overview so that even a zoomed-in player sees the crown fall.
 zoom=1;panX=panY=0;draw();
 if(window.showFinale){
  const actors=points.filter(n=>n.kind!=='ghost'&&n.occupied!==false);
  const ids=new Map(actors.map((n,i)=>[n.id,i]));
  const nodes=actors.map(n=>[n.kind,+Math.min(1,Math.max(0,n.p.x/width)).toFixed(4),+Math.min(1,Math.max(0,n.p.y/height)).toFixed(4),ids.get(n.parent)??-1]);
  const data={nodes,result:state.revival.collapse};
  wreck={shared:true};
  if(window.Duo)HRPair.collapse(data);
  else showFinale({...data,at:Date.now()},()=>window.location.reload());
  return;
 }
 const delay={hell:0,field:.32,office:.67,manager:1.02,crown:1.45};
 const bodies=points.map((n,i)=>({n,x:n.p.x,y:n.p.y,angle:0,
  r:n.kind==='crown'?22:n.group>0?7:15,delay:(delay[n.kind]||0)+noise(i,43)*.21,
  vx:(noise(i,12)-.5)*210,vy:0,spin:(noise(i,7)-.5)*7}));
 wreck={elapsed:0,bodies,map:new Map(bodies.map(b=>[b.n.id,b]))};
}
function drawFall(dt){
 const w=wreck,floor=height-24;
 if($('aftermath').open)return;
 w.elapsed+=dt;
 const t=w.elapsed;
 // Gravity, angular momentum, inelastic contact with the floor and neighbouring nodes.
 const steps=Math.ceil(dt*120),h=dt/steps;
 for(let k=0;k<steps;k++){
  for(const b of w.bodies){
   if(t<b.delay)continue;
   b.vy+=height*2.6*h;b.x+=b.vx*h;b.y+=b.vy*h;b.angle+=b.spin*h;
   if(b.x<b.r||b.x>width-b.r){b.x=Math.max(b.r,Math.min(width-b.r,b.x));b.vx*=-.45;}
   if(b.y>floor-b.r){b.y=floor-b.r;b.vy=-Math.abs(b.vy)*.24;b.vx*=.86;b.spin*=.8;}
  }
  for(let i=0;i<w.bodies.length;i++){
   const a=w.bodies[i];if(t<a.delay)continue;
   for(let j=0;j<i;j++){
    const b=w.bodies[j];if(t<b.delay)continue;
    const x=a.x-b.x,y=a.y-b.y,r=a.r+b.r;
    if(x*x+y*y>=r*r)continue;
    const d=Math.hypot(x,y)||1,nx=x/d,ny=y/d,push=(r-d)/2;
    a.x+=nx*push;a.y+=ny*push;b.x-=nx*push;b.y-=ny*push;
    const impulse=Math.min(0,(a.vx-b.vx)*nx+(a.vy-b.vy)*ny)*.6;
    a.vx-=nx*impulse;a.vy-=ny*impulse;b.vx+=nx*impulse;b.vy+=ny*impulse;
   }
  }
 }
 ctx=sceneCtx;ctx.clearRect(0,0,width,height);ctx.save();
 if(!reduced)ctx.translate(Math.sin(t*54)*Math.max(0,4-t*1.4),Math.sin(t*31)*2);
 drawGround();ctx.fillStyle='rgba(29,15,49,'+Math.min(.65,t*.24)+')';ctx.fillRect(0,0,width,height);
 for(const b of w.bodies){
  const parent=w.map.get(b.n.parent);
  if(parent&&t<b.delay+.23){
   ctx.strokeStyle=t>b.delay?'#c4212c':'#50629099';ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(parent.x,parent.y);ctx.stroke();
  }
  ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.angle);
  drawBadge({...b.n,p:{x:0,y:0}},false);ctx.restore();
 }
 ctx.restore();
 if(t>3.25||reduced){
  const end=state.revival.collapse;
  $('end-reason').textContent=reasons[end.reason];
  $('end-score').textContent='최대 '+end.peak+'곳 · 최종 '+end.departments+'곳 · 대부흥 '+end.casts+'회';
  $('aftermath').showModal();
 }
}
$('aftermath').oncancel=e=>e.preventDefault();
$('restart-round').onclick=()=>window.location.reload();

let warnedPit=null,locateUntil=0;
function checkExhaustion(){
 const pit=state.deposits.find(d=>d.id===byId('l0').pit),dialog=$('exhausted');
 if(!pit||pit.amount>0||state.drought>=DepositCatalog.endgame.dry){
  warnedPit=null;if(dialog.open)dialog.close();return;
 }
 if(warnedPit===pit.id)return;
 warnedPit=pit.id;
 $('dry-detail').textContent=state.deposits.some(d=>d.amount>0)?'LITE를 다른 매장지로 드래그하세요.':'모든 매장지의 유황이 고갈되었습니다.';
 $('node-info').hidden=true;
 dialog.showModal();
}
$('locate-lite').onclick=()=>{
 $('exhausted').close();
 for(const id of ['pro-popup','plan-popup'])if($(id).open)$(id).close();
 $('toolbar-center').click();locateUntil=state.time+5;canvas.focus();
};
function frame(now){const dt=Math.max(0,Math.min(2,(now-last)/1000));last=now;if(!document.hidden){
 if(!paused&&!window.Faith?.stalled){
 for(let left=dt;left>1e-8&&!state.revival.collapse;left-=.1)M.tick(state,Math.min(.1,left));
 if(state.train)M.deplete(state,Train.elapsed?.());
 drawClock=state.time;if(!state.revival.collapse)checkExhaustion();}
 if(state.revival.collapse){if(!wreck)beginFall();if(wreck.shared)return;drawFall(Math.min(dt,.1));requestAnimationFrame(frame);return;}for(const e of state.events)if(e.serial>seen){if(e.group===0)fx.push(e);seen=e.serial;if(e.type==='whip'&&e.group===0)whipSound();if(e.type==='ready'&&e.group===0)readySound();
 if(e.type==='staff'&&e.group===0&&byId(e.id)?.openedAt===e.time){
  chime([523,659,784,1047]);
  if(!reduced)$('score').animate([{color:'#ffef00',fontSize:'21px'},{color:'#fff'}],400);
 }}while(fx.length&&state.time-fx[0].time>1.1)fx.shift();if(now-lastPanelAt>160){renderPanel();lastPanelAt=now;}draw();}requestAnimationFrame(frame);}
canvas.addEventListener('pointerleave',()=>{$('node-info').hidden=true;});
function showNodeInfo(n,p){const box=$('node-info');if(!n){const pit=pitAt(p.x,p.y);if(!pit){box.hidden=true;return;}box.textContent='봉헌 ×'+M.exchange(state)+' → 예상 '+(pit.rate*M.exchange(state))+'/초 · 매장량 '+Math.ceil(pit.amount)+' / '+pit.max+'\n기준 2회/초 타격 · 이동/봉헌 제외';box.style.left=Math.max(8,Math.min(width-252,p.x+18))+'px';box.style.top=Math.max(8,Math.min(height-125,p.y-90))+'px';box.hidden=false;return;}const live=byId(n.id);
 if(!live||live.occupied||!['office','field'].includes(n.kind)){box.hidden=true;return;}
 const message=(n.kind==='office'?'PLUS':'BASIC')+' 빈자리\n'+(clickPlacement()?'클릭 → 신도 1명 배치':'대기 신도 드래그 → 배치');
 box.textContent=message;box.style.left=Math.max(8,Math.min(width-252,p.x+18))+'px';box.style.top=Math.max(8,Math.min(height-125,p.y-90))+'px';box.hidden=false;
}
function drawStock(amount){const c=$('stock-art').getContext('2d'),w=236,h=78,unit=Math.max(1,Math.ceil(amount/60)),count=Math.min(60,Math.floor(amount/unit));c.clearRect(0,0,w,h);for(let i=0;i<count;i++){const row=Math.floor(i/12),col=i%12,x=10+col*19+(row%2)*3,y=h-8-row*13;c.beginPath();c.moveTo(x-5,y);c.lineTo(x-2,y-10);c.lineTo(x+4,y-12);c.lineTo(x+7,y-2);c.closePath();c.fillStyle=['#dcb750','#f2d178','#ac8936'][i%3];c.fill();}if(amount>0&&count===0){c.fillStyle='#f2d178';c.fillRect(8,h-8,4,4);}$('stock-scale').textContent='◆ = '+unit+'';}
function growthStatus(){
 const m=byId('m0'),r=state.revival,c=M.REVIVAL;
 const left=Math.max(0,Math.ceil(r.until-state.time));
 const wait=M.revivalWait(state);
 const ready=!wait&&m.energy>=c.cost&&m.recruits.length>=c.people;
 return {m,r,c,left,ready,wait};
}
function updatePro(){
 const {m,r,c,left,ready,wait}=growthStatus(),stats=M.stats(state);
 const amount=(label,value,goal)=>'<div class="rev-cost">'+label+' <meter min="0" max="'+goal+'" value="'+value+'"></meter><b>'+Math.floor(value)+' / '+goal+'</b></div>';
 $('pro-summary').innerHTML='<div class="rev-head"><img src="/Heaven-is-a-place-on-Earth/play/assets/angel-wings.png" alt="">부서 '+m.departments+'곳</div>'+
  amount('신도',m.recruits.length,c.people)+amount('유황',m.energy,c.cost)+
  '<p>보좌 '+M.supportCount(m)+'/4 · BASIC +'+M.packetSize(state,'field')+' · PLUS +'+M.packetSize(state,'office')+' · 기획 '+M.duration(state,state.nodes.find(n=>n.group===0&&n.kind==="office")||{kind:"office",group:0}).toFixed(1)+'초</p>'+
  '<p>빈자리 '+stats.empty+'곳 · 최고 '+r.peak+'곳 · 폐쇄 '+r.losses+'곳</p>'+
  '<p>초당 공급 '+stats.supply.toFixed(1)+' · 필요 '+stats.demand.toFixed(1)+' · 관리비 '+(r.management||0).toFixed(1)+'/초 · 45초 성장차 '+(r.lead>0?'+':'')+r.lead.toFixed(1)+'</p>';
 $('pro-supply').disabled=paused||!ready;
 $('pro-supply').textContent=left?'대부흥 진행 중 · '+left+'초':wait?'대부흥 재사용까지 '+wait+'초':'✦ 대부흥  ·  부서 +6';
}
$('pro-close').onclick=()=>$('pro-popup').close();
$('pro-supply').onclick=()=>{
 if(paused||!M.revive(state))return;
 unlockAudio();lastBell=-1;chime([523,659,784,1047,1568]);
 $('pro-popup').close();say('대부흥 · BASIC +4 · PLUS +2');renderPanel();
};
function revivalHud(){
 const {m,r,c,left,ready,wait}=growthStatus(),alert=r.warning;
 const seconds=Math.max(0,Math.ceil(M.REVIVAL.duration-(window.Train?.elapsed?.()??state.time))),late=!!alert;
 const mmss=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
 $('round-clock').textContent=mmss;
 $('round-clock').classList.toggle('decline',late);
 const risks={race:'과속 성장',monopoly:'부서 독점',deficit:'유황 적자',outage:'봉헌 중단'};
 const warning=alert?(risks[alert.key]||'')+' '+alert.seconds+'초':'';
 const notice=state.drought>=DepositCatalog.endgame.dry?'전 매장지 고갈':r.notice?.until>state.time?r.notice.text:'';
 $('crisis').hidden=!notice;
 $('crisis').textContent=notice;$('round-clock').title=warning;$('round-risk').textContent=warning;
 $('pro-danger').textContent=warning;
 document.body.classList.toggle('glory-ready',ready&&!paused);
 document.body.classList.toggle('glory-fever',!!left&&!paused);
 $('rev-indicator').classList.toggle('charged',ready||!!left);
 $('rev-indicator').textContent=left?'✦ 대부흥 '+left+'초':wait?'대부흥 대기 '+wait+'초':ready?'✦ 대부흥 가능':'대부흥 '+Math.floor(100*Math.min(1,m.energy/c.cost,m.recruits.length/c.people))+'%';
}
$('rev-indicator').onclick=()=>activate(points.find(n=>n.id==='m0'));
function renderPanel(){revivalHud();if($('pro-popup').open)updatePro();const l=byId('l0'),threshold=M.CONFIG.liteThreshold;$('strain-fill').style.height=Math.min(100,l.stress/threshold*100)+'%';$('strain-track').setAttribute('aria-valuenow',Math.round(l.stress));$('strain-track').classList.toggle('overloaded',l.stopped>0);$('strain-value').textContent=l.stopped>0?'휴식 '+Math.ceil(l.stopped)+'초':Math.round(l.stress)+' / '+threshold;const m=byId('m0'),stats=M.stats(state),pending=state.nodes.filter(n=>n.group===0&&n.ready);$('energy').textContent=Math.floor(m.energy);$('score').textContent=m.departments+'곳';$('rank').textContent=(1+state.nodes.filter(n=>n.kind==='manager'&&n.departments>m.departments).length)+'/5';$('supply-rate').textContent=stats.supply.toFixed(1)+'/s';$('demand-rate').textContent=stats.demand.toFixed(1)+'/s';$('balance').textContent='보급 '+stats.stored.toFixed(0)+' · '+(stats.starved?'부족 '+stats.starved+'명':stats.demand>stats.supply?'소비 > 공급':'공급 양호');$('balance').classList.toggle('danger',stats.starved>0||stats.demand>stats.supply);drawStock(m.energy);
 $('mail-rate').textContent='메일 '+M.REVIVAL.fieldSeconds+'초 · 영입 '+Math.round(M.chance(state,{group:0})*100)+'%';const counter=$('soul-digits'),digits=String(m.recruitedTotal||0).padStart(6,'0');
 if(counter.textContent!==digits){
  counter.textContent=digits;
  if(!reduced)counter.animate([{color:'white',background:'#bc0075'},{}],{duration:520});
 }
 $('recruit-count').textContent=m.recruits.length;$('people-note').textContent='영입 '+m.recruitedTotal+'명 · 빈자리 '+stats.empty+'개';
 const key=m.recruits.slice(0,36).map(r=>r.id).join(',')+'|'+selectedRecruit+'|'+m.recruits.length;if(key!==poolKey&&!recruitDrag){poolKey=key;$('recruits').replaceChildren();if(!m.recruits.length){const p=document.createElement('span');p.className='empty-note';p.textContent='—';$('recruits').append(p);}else for(const person of m.recruits.slice(0,36)){const button=document.createElement('button');button.type='button';button.className='recruit';button.dataset.person=person.id;button.setAttribute('aria-label',person.name+' 배치');button.setAttribute('aria-pressed',String(selectedRecruit===person.id));button.title=person.name+' · 빈자리 / PRO / PLUS로 드래그';const icon=document.createElement('i');icon.className='person-icon';button.append(icon);button.onpointerdown=e=>startRecruitDrag(e,person.id);button.onclick=()=>{if(!clickPlacement()){say('신도를 끌어 놓으세요.');return;}if(byId('m0').recruits.some(r=>r.id===person.id)){selectedRecruit=person.id;say('빈자리 또는 내 PRO·PLUS를 클릭해 배치하세요.');poolKey='';}};$('recruits').append(button);}if(m.recruits.length>36){const more=document.createElement('span');more.className='micro';more.textContent='외 '+(m.recruits.length-36)+'명';$('recruits').append(more);}}
 const held=m.deferredPlans||[];$('pending-count').textContent=held.length;$('fresh-count').textContent=pending.length?'결재 '+pending.length+'건':'';const menu=$('deferred-list');
 menu.hidden=!held.length;
 const queueKey=held.map(n=>n.proposal.id).join('|');
 if(menu.dataset.key!==queueKey){
  menu.dataset.key=queueKey;
  menu.replaceChildren(new Option('결재보류 '+held.length+'건',''),...held.map(n=>new Option(M.PLANS[n.proposal.choices[0]].title,n.proposal.id)));
 }
 menu.value=held.some(n=>n.proposal.id===openPlan?.id)?openPlan.id:'';
 $('review').disabled=false;$('review').classList.toggle('has-plans',pending.length+held.length>0);$('review').setAttribute('aria-label','결재보류 '+held.length+'건 · 신규 '+pending.length+'건');$('fuel-led').classList.toggle('warning',stats.starved>0||stats.demand>stats.supply);$('fuel-led').title=stats.starved?'유황 부족 '+stats.starved+'명':stats.demand>stats.supply?'소비 > 공급':'공급 양호';$('vacancy-badge').textContent=stats.empty;$('vacancy-badge').title='빈자리 '+stats.empty+'개';
 $('skill-meter').value=Object.values(m.upgrades).filter(Boolean).length;$('skill-meter').title='취득 '+$('skill-meter').value+' / 25';$('skills').textContent='취득 '+Object.values(m.upgrades).filter(Boolean).length+' / '+Object.keys(M.PLANS).length;
 $('gear').hidden=!(m.upgrades.specialist||m.upgrades.scheduled||m.upgrades.academy);
 $('planning-settings').hidden=!m.upgrades.specialist;$('supply-settings').hidden=!m.upgrades.scheduled;$('training-setting').hidden=!m.upgrades.academy;
 if($('plan-popup').open)updateProposal();
}
function buildTree(){const categories=[...new Set(Object.values(M.PLANS).map(p=>p.category))];$('plan-options').innerHTML=categories.map(category=>{const keys=Object.keys(M.PLANS).filter(k=>M.PLANS[k].category===category);return `<section class="tree-family"><h3>${category}</h3><div class="tree-lane"><svg class="tree-branches" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="M 220 50 H 310 V 24 H 400 M 310 50 V 76 H 400 M 600 24 H 780 M 600 76 H 780"/><path class="branch-tip" d="M 400 24 l -7 -5 v 10 Z M 400 76 l -7 -5 v 10 Z M 780 24 l -7 -5 v 10 Z M 780 76 l -7 -5 v 10 Z"/></svg>${keys.map((key,i)=>`<div class="tree-node tree-slot-${i}" data-plan="${key}"><i class="tree-icon">?</i><strong>?</strong><small class="tree-state">미공개</small><span></span></div>`).join('')}</div></section>`;}).join('');}
function pendingPlans(){return M.queuedPlans(state,0).sort((a,b)=>Number(!!a.deferred)-Number(!!b.deferred)||a.proposal.createdAt-b.proposal.createdAt);}
function sourceFor(key){return pendingPlans().find(n=>n.proposal.choices[0]===key);}
function showProposal(n){openPlan=n?.ready?{workerId:n.id,id:n.proposal.id}:null;buildTree();if(!$('plan-popup').open)$('plan-popup').show();updateProposal();}
function updateProposal(){const m=byId('m0'),wait=Math.max(0,Math.ceil(m.approvalUntil-state.time-1e-8)),pending=pendingPlans(),source=pending.find(n=>n.id===openPlan?.workerId&&n.proposal.id===openPlan?.id)||pending[0];openPlan=source?{workerId:source.id,id:source.proposal.id}:null;selectedPlanKey=source?.proposal.choices[0]||null;const icons={'조직':'♟','기획':'▤','설득':'✉','보급':'✚','채굴':'ϟ'};$('tree-pending').textContent='기획 '+pending.length+'건 · 유황 '+Math.floor(m.energy);
 for(const b of $('plan-options').querySelectorAll('[data-plan]')){const key=b.dataset.plan,p=M.planInfo(state,0,key),offered=pending.some(n=>n.proposal.choices[0]===key),known=p.level>0||(m.revealedPlans||[]).includes(key)||offered,on=key===selectedPlanKey,payable=on&&!wait&&p.available&&m.energy>=p.cost;b.classList.toggle('deferred',pending.some(n=>n.deferred&&n.proposal.choices[0]===key));b.classList.toggle('owned',p.level>0);b.classList.toggle('locked',p.locked);b.classList.toggle('unrevealed',!known);b.classList.toggle('available',payable);b.classList.toggle('selected',on);b.querySelector('.tree-icon').textContent=known?icons[p.category]:'?';b.querySelector('strong').textContent=known?p.title:'?';b.querySelector('.tree-state').textContent=!known?'미공개':p.level?'✓ 승인됨':on?(wait?'승인 대기':payable?'결재 대기':'유황 부족')+' · '+p.cost:offered?(pending.some(n=>n.deferred&&n.proposal.choices[0]===key)?'결재보류':'상신 대기'):'미취득';b.querySelector('span').textContent=known?p.description+' · '+p.risk:'';b.title=known?p.title+' · '+p.description+' · '+p.risk:'미공개';}
 const p=selectedPlanKey&&M.planInfo(state,0,selectedPlanKey);$('plan-hold').disabled=!source||paused||!!source.deferred;$('plan-reject').disabled=!source||paused;$('plan-accept').disabled=paused||wait>0||!p||!p.available||m.energy<p.cost;$('plan-accept').textContent=wait?'승인 '+wait+'초':p?'승인 · '+p.cost:'승인';$('plan-reject').textContent='반려';$('plan-source').textContent='';$('plan-detail-title').textContent=p?p.title:'상신된 기획안 없음';$('plan-detail-effect').textContent=p?p.description:'';$('plan-detail-risk').textContent=p?p.risk:'';$('plan-detail-cost').textContent=p?'승인 비용\n유황 '+p.cost+'개':'';$('plan-detail-delay').textContent=p?'다음 승인\n'+M.CONFIG.approvalSeconds+'초 후':'';$('plan-error').textContent=p&&m.energy<p.cost?'유황 부족':'';if(source&&visibleProposalId!==source.proposal.id){visibleProposalId=source.proposal.id;$('plan-options').querySelector('.tree-node.selected')?.scrollIntoView({block:'nearest',inline:'nearest'});}}
function closeProposal(){ $('plan-popup').close();openPlan=null;selectedPlanKey=null;canvas.focus({preventScroll:true});}
$('plan-later').onclick=closeProposal;
$('plan-popup').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeProposal();}});
$('plan-accept').onclick=()=>{if(paused||!selectedPlanKey)return;const key=selectedPlanKey,n=pendingPlans().find(n=>n.id===openPlan?.workerId&&n.proposal.id===openPlan?.id);if(n&&M.decide(state,n.id,n.proposal.id,key)){say('승인 · '+M.PLANS[key].title);renderPanel();updateProposal();}else $('plan-error').textContent='조건 미충족';};
$('plan-reject').onclick=()=>{if(!paused&&openPlan&&M.decide(state,openPlan.workerId,openPlan.id,null)){say('이번 기획안 반려');updateProposal();renderPanel();}};
$('plan-hold').onclick=()=>{if(!paused&&openPlan&&M.hold(state,openPlan.workerId,openPlan.id)){say('결재보류');closeProposal();renderPanel();}};
$('review').onclick=()=>showProposal(byId('m0').deferredPlans[0]||pendingPlans()[0]);
$('deferred-list').onchange=e=>{
 const plan=byId('m0').deferredPlans.find(n=>n.proposal.id===e.target.value);
 if(plan)showProposal(plan);
};
$('planning-category').onchange=e=>M.configure(state,'planningCategory',e.target.value);
$('supply-priority').onchange=e=>M.configure(state,'supplyPriority',e.target.value);
$('supply-amount').onchange=e=>M.configure(state,'supplyAmount',Number(e.target.value));
$('toolbar-tree').onclick=()=>$('review').click();$('toolbar-center').onclick=()=>{yaw=.58;zoom=1;panX=panY=0;draw();};
$('rail-center').onclick=e=>{if(e.shiftKey)branchOffsets.clear();$('toolbar-center').click();};$('rail-zoom-in').onclick=()=>{zoom=Math.min(3,zoom*1.2);draw();};$('rail-zoom-out').onclick=()=>{zoom=Math.max(.45,zoom/1.2);draw();};
for(const [role,kind] of Object.entries({plus:'office',basic:'field',lite:'hell'})){
 $('rail-'+role).onclick=()=>{zoom=1.6;panX=panY=0;draw();const own=points.filter(n=>n.group===0&&n.kind===kind);if(own.length){panX=width*.5-own.reduce((v,n)=>v+n.p.x,0)/own.length;panY=height*.5-own.reduce((v,n)=>v+n.p.y,0)/own.length;draw();}};
}
function startRecruitDrag(e,id){if(paused||e.button!==0)return;e.preventDefault();selectedRecruit=null;recruitDrag={id,startX:e.clientX,startY:e.clientY,moved:false};$('node-info').hidden=true;}
document.addEventListener('pointermove',e=>{if(!recruitDrag)return;if(Math.hypot(e.clientX-recruitDrag.startX,e.clientY-recruitDrag.startY)>5)recruitDrag.moved=true;if(recruitDrag.moved){$('drag-person').hidden=false;$('drag-person').style.left=e.clientX-15+'px';$('drag-person').style.top=e.clientY-17+'px';}});
document.addEventListener('pointerup',e=>{if(!recruitDrag)return;const drag=recruitDrag;recruitDrag=null;$('drag-person').hidden=true;if(drag.moved&&!paused){const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;const target=points.filter(n=>M.canStaff(byId(n.id))).map(n=>({n,d:Math.hypot(n.p.x-x,n.p.y-y)})).filter(v=>v.d<24).sort((a,b)=>a.d-b.d)[0]?.n;if(target&&M.staff(state,target.id,drag.id)){selectedRecruit=null;say('신도 배치 완료');}else say('빈자리 또는 PRO·PLUS → 배치 (증원 최대 4명)');}else if(!paused&&clickPlacement()){
 selectedRecruit=drag.id;say('빈자리 또는 PRO·PLUS 클릭 → 배치');
 }else if(!paused)say('신도를 빈자리 또는 PRO·PLUS로 끌어 놓으세요.');
 poolKey='';renderPanel();});
document.addEventListener('pointercancel',()=>{recruitDrag=null;selectedRecruit=null;$('drag-person').hidden=true;});

window.addEventListener('hr-pair-status',e=>{
 mineCelebrating=e.detail.connected&&e.detail.mode==='rave';
 const prev=state.revival.total;
 if(!paused)M.receiveShipment(state,e.detail);
 if(state.revival.total>prev){
  say('봉헌 '+(state.revival.total-prev)+' ×'+M.exchange(state)+' · 유황 +'+(state.revival.total-prev)*M.exchange(state));
  $('energy').animate([{color:'#fff',textShadow:'0 0 18px #fe0'},{}],{duration:800});
 }
 if(e.detail.npc||e.detail.substitute){
  $('pair-status').textContent='NPC 봉헌 '+e.detail.total+' ×'+M.exchange(state)+' → 유황 '+e.detail.total*M.exchange(state);
  return;
 }
 $('pair-status').textContent=state.revival.live?(e.detail.connected?'지옥 봉헌 ×'+M.exchange(state):'지옥 연결 끊김'):e.detail.connected?'첫 봉헌 대기':'지옥 · 모의 채굴';
});
$('work-leaflet').showModal();$('work-leaflet').addEventListener('cancel',e=>e.preventDefault());
if(window.Train){
 M.network(state);
 if(Train.previous)Object.assign(state,Train.previous);
 Train.snapshot=()=>state;
 window.addEventListener('faith-lost',()=>{gesture=null;recruitDrag=null;selectedRecruit=null;$('drag-person').hidden=true;});
 let lastTree='',sentAt=-Infinity;
 Train.report=()=>{
  const own=state.nodes.filter(n=>!n.group&&n.occupied);
  const branches=points.filter(n=>n.group===0&&n.occupied&&['office','field'].includes(n.kind))
   .sort((a,b)=>Number(a.kind==='field')-Number(b.kind==='field')||Number(a.id.slice(1))-Number(b.id.slice(1)));
  const ids=new Map(branches.map((n,j)=>[n.id,j]));
  const layout=branches.map(n=>[ids.get(n.parent)??-1,Math.round(n.x*.55+n.z)]);
  const key=JSON.stringify(layout);
  let tree;
  if(!paused&&(key!==lastTree||state.time-sentAt>4)){
   lastTree=key;sentAt=state.time;tree=layout;
  }
  return {tree,office:own.filter(n=>n.kind==='office').length,field:own.filter(n=>n.kind==='field').length,
   risk:state.revival.risk,energy:byId('m0').energy,...HRLab.minerStatus()};
 };
 Train.sync=v=>{if(v.ending?.result?.reason==='depleted')M.deplete(state,DepositCatalog.endgame.fall);if(v.teams)M.mirror(state,v.teams);};
 HRPair.start(Number(byId('l0').pit.slice(3)));
}
function beginShift(){
 if(window.Duo){
  const v=HRPair.status(),r=state.revival;
  r.live=true;r.epoch=v.epoch;r.total=window.Train?(Train.previous?.revival?.total||0):v.total;r.lastDelivery=state.time;
  M.receiveShipment(state,v);
 }
 paused=false;last=performance.now();$('work-leaflet').close();say('근무 시작');canvas.focus();
}
$('work-ready').onclick=()=>{
 window.Duo?.ready();HRPair.start(Number(byId('l0').pit.slice(3)));
 if(!window.Duo)beginShift();
};
if(window.Duo){
 document.querySelector('#pair-status').title='봉헌 1개 → 유황 4개';
 window.addEventListener('duo-start',beginShift);
 window.addEventListener('duo-end',()=>{paused=true;});
 Duo.test.onclick=()=>{
  if(state.revival.collapse||paused)return;
  state.revival.collapse={reason:'test',time:state.time,departments:byId('m0').departments,peak:state.revival.peak,casts:state.revival.casts};
 };
}
window.HRLab={minerStatus:()=>{
 const u=byId('m0').upgrades;
 return {stopped:byId('l0').stopped,speed:1+u.mining*.25+u.output*.5};
},snapshot:()=>JSON.parse(JSON.stringify(state)),projectedPits:()=>pits.map(p=>({id:p.id,rate:p.rate,x:p.p.x,y:p.p.y})),projectedNodes:()=>points.map(n=>({id:n.id,kind:n.kind,group:n.group,x:n.p.x,y:n.p.y})),worldNodes:()=>points.map(n=>({id:n.id,kind:n.kind,group:n.group,parent:n.parent,x:n.x,y:n.y,z:n.z})),camera:()=>({yaw,tilt,zoom,panX,panY}),visualStats:()=>({departments:points.filter(n=>n.occupied).length,ownScreenBox,occlusionStyle:'soft-ellipse',groundOcclusion:true,ownNodeScale:1.7,territoryHalfAngle:.46,nodes:state.nodes.length,effectGroups:[...new Set(fx.map(e=>e.group))],sulfurParticleGroups:byId('m0').flow>0?[0]:[],cloudPuffs:0,cloudPlanes:0,cloudStyle:'smooth-remesh',cloudComponents:cloudPlanes[0].components+hellCloudPlanes[0].components,cloudOpenEdges:cloudPlanes[0].openEdges+hellCloudPlanes[0].openEdges,cloudTriangles:cloudPlanes[0].indices.length/3+hellCloudPlanes[0].indices.length/3,cloudOpacity:1,upperCloudRadius:320,hellCloudRadius:1650,groundGrid:true,groundExtent,boundaryLayers:1,deposits:state.deposits.length})};renderPanel();requestAnimationFrame(frame);
})();
