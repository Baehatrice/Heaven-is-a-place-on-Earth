/* DOM-free prototype model. One unit of sulfur is one individually loadable lump. */
(function(root){'use strict';
const Catalog=typeof module!=='undefined'?require('../shared/deposits.js'):root.DepositCatalog;
const sites=Catalog.sites,site=s=>sites[typeof s==='number'?s:s.pit];
const rules={cartCapacity:12,storageCapacity:50,raveSeconds:15,portraitCost:5,patronTarget:10,mineReach:9,whipSeconds:3,whipPower:2,tileSize:3};
const patrons=[{id:'gaga',name:'Lady Gaga'},{id:'nasx',name:'Lil Nas X'},{id:'britney',name:'Britney Spears'},{id:'madonna',name:'Madonna'},{id:'manson',name:'Marilyn Manson'}];
const giftDue=s=>patrons.reduce((sum,p)=>sum+Math.max(0,rules.patronTarget-(s.patronGifts[p.id]||0)),0);
const themes=[{name:'황금 충돌 분화구',sky:'#1c102f',fog:'#654032',ground:['#665521','#807133','#9b8540','#514528'],ore:'#f2d43b',mount:'#4c343d'},{name:'적색 굽이 협곡',sky:'#260c13',fog:'#aa432e',ground:['#6c3127','#90422b','#b35831','#50231f'],ore:'#ffe65d',mount:'#592334'},{name:'청록 계단식 광산',sky:'#100b07',fog:'#51432b',ground:['#3d3822','#585333','#746b39','#28281b'],ore:'#d4f046',mount:'#292518'},{name:'흑요석 첨탑 숲',sky:'#140a29',fog:'#664178',ground:['#39294b','#4f3a61','#65506d','#241e36'],ore:'#efbc52',mount:'#362849'},{name:'지하 석주 동굴',sky:'#070a0e',fog:'#27353b',ground:['#333c40','#49514e','#59605a','#252e33'],ore:'#e7ca64',mount:'#172027'},{name:'용암 열곡',sky:'#1c0707',fog:'#742c20',ground:['#482721','#37201e','#673629','#251c1c'],ore:'#ffd864',mount:'#3a1a15'}];
const hash=(x,z,seed)=>{const v=Math.sin(x*127.1+z*311.7+seed*74.7)*43758.5453;return v-Math.floor(v);};
// Shared terrain geometry: renderer, footsteps and mining rays sample the same triangles.
const heightCache=new Map();
function rawHeight(pit,x,z){const family=pit%6,variant=Math.floor(pit/6),angle=variant*.22,c=Math.cos(angle),sn=Math.sin(angle),u=x*c-z*sn,v=x*sn+z*c,r=Math.hypot(u,v),wave=Math.sin(u*.19+variant)*Math.cos(v*.17)*.35;
 if(family===0){const radius=23+variant*2;return -3+Math.min(1,r/radius)**2*5+Math.exp(-(((r-radius-5)/5)**2))*(10+variant*2)+wave;}
 if(family===1){const center=Math.sin(v*.09+variant*.4)*(5+variant),side=Math.abs(u-center);return -.6+Math.sin(v*.12)*.3+Math.min(19,Math.max(0,side-5)*(1.35+variant*.08));}
 if(family===2){const radius=Math.max(Math.abs(u+v*.15),Math.abs(v-u*.15));return -3+Math.floor(radius/(7+variant*.6))*2.6;}
 if(family===3){let y=wave;const pillars=[[-12,13],[9,15],[17,-3],[-15,-15],[1,26],[-25,1],[27,23]];for(let i=0;i<pillars.length;i++){const [a,b]=pillars[i],d=Math.hypot(u-a-Math.sin(i+variant)*2,v-b-Math.cos(i+variant)*2);y+=Math.max(0,1-d/(5+hash(i,variant,22)*3))*(15+hash(i,variant,8)*14);}return y;}
 if(family===4){const side=Math.abs(u);return wave+Math.max(0,side-18)*1.3+Math.max(0,Math.abs(v)-30)*.6;}
 const channel=Math.abs(u-Math.sin(v*.12+variant)*7),bridge=Math.abs(v+4);return wave+(bridge<3.2?0:-6+7*Math.min(1,channel/6));
}
function vertexHeight(s,x,z){const pit=typeof s==='number'?s:s.pit,key=pit+':'+x+':'+z;if(!heightCache.has(key))heightCache.set(key,rawHeight(pit,x,z));return heightCache.get(key);}
function surface(s,x,z){const ix=Math.floor(x/3)*3,iz=Math.floor(z/3)*3,tx=(x-ix)/3,tz=(z-iz)/3,a=vertexHeight(s,ix,iz),b=vertexHeight(s,ix+3,iz),c=vertexHeight(s,ix+3,iz+3),d=vertexHeight(s,ix,iz+3);return tx>=tz?a+(b-a)*tx+(c-b)*tz:a+(c-d)*tx+(d-a)*tz;}
function obstacle(s,x,z){return s.pit%6===4&&[[-10,8],[12,17],[-12,25],[14,-14],[-15,-18]].some(([a,b])=>Math.hypot(x-a,z-b)<2.55);}
function canMine(s,x,z){if(!Number.isInteger(x)||!Number.isInteger(z)||!remaining(s,x,z))return false;const cx=(x+.5)*3,cz=(z+.5)*3,base=surface(s,s.position.x,s.position.z),target=surface(s,cx,cz);if(Math.hypot(cx-s.position.x,cz-s.position.z,target-base)>rules.mineReach)return false;for(let i=1;i<12;i++){const t=i/12,px=s.position.x+(cx-s.position.x)*t,pz=s.position.z+(cz-s.position.z)*t,ray=base+2.6+(target+.3-base-2.6)*t;if(surface(s,px,pz)>ray+.1||obstacle(s,px,pz)&&ray<13)return false;}return true;}
function create(){return {serial:0,miningSeed:Math.floor(Math.random()*1000000),damage:{},lastStrike:null,whipLeft:0,whipCount:0,blockedYield:0,pile:[],cart:[],fuel:0,mined:0,totalDonations:0,donations:0,patronGifts:{},raveLeft:0,raves:0,time:0,paused:false,pit:0,revision:0,transition:0,position:{x:0,z:-5},yaw:0,extracted:{},notice:'광맥 클릭'};}
// Allocate the common reserve across real mineable cells; rewards never exceed storage capacity.
const seamCache=new Map();
function seams(s){const cacheKey=s.pit+':'+s.miningSeed;if(seamCache.has(cacheKey))return seamCache.get(cacheKey);const d=site(s),cells=[],map=new Map();
 for(let z=-8;z<=8;z++)for(let x=-8;x<=8;x++){if(obstacle(s,(x+.5)*3,(z+.5)*3))continue;const corners=[vertexHeight(s,x*3,z*3),vertexHeight(s,(x+1)*3,z*3),vertexHeight(s,x*3,(z+1)*3),vertexHeight(s,(x+1)*3,(z+1)*3)];if(Math.max(...corners)-Math.min(...corners)>3.8)continue;const safe=Math.abs(x)<=1&&z>=-1&&z<=1||s.pit%6===5&&z===-2&&x>=0&&x<=2;if(!safe&&hash(x,z,s.pit+1)>d.density)continue;const roll=hash(x,z,s.miningSeed+s.pit*37),tier=roll<.25?0:roll<.75?1:2;cells.push({x,z,tier,weight:[5,12,25][tier],yield:1});}
 const weights=cells.reduce((sum,c)=>sum+c.weight,0);for(const c of cells)c.yield=Math.min(40,Math.max(1,Math.floor(d.reserve*c.weight/weights)));let delta=d.reserve-cells.reduce((sum,c)=>sum+c.yield,0);while(delta!==0){let moved=false;for(const c of cells){if(delta>0&&c.yield<40){c.yield++;delta--;moved=true;}else if(delta<0&&c.yield>1){c.yield--;delta++;moved=true;}if(!delta)break;}if(!moved)throw Error('Deposit reserve cannot fit cells: '+d.id);}
 for(const c of cells){const jitter=.85+hash(c.x+19,c.z,s.miningSeed+s.pit*37+91)*.3;c.required=Math.max(2,Math.round(c.yield/(3*(1.6/d.pressure)**2)*Catalog.referenceClicksPerSecond*jitter));map.set(c.x+':'+c.z,c);}if(seamCache.size>100)seamCache.clear();seamCache.set(cacheKey,map);return map;}
function deplete(s,elapsed){
 if(!Number.isFinite(elapsed)||elapsed<Catalog.endgame.start)return;
 s.drought=Math.max(elapsed,s.drought||0);
 const limit=Math.floor(rules.storageCapacity*Catalog.capacity(s.drought));
 if(s.cart.length>limit)s.cart.length=limit;
 if(s.pile.length>limit-s.cart.length)s.pile.length=limit-s.cart.length;
 if(s.drought>=Catalog.endgame.dry){
  s.blockedYield=0;s.notice='유황 고갈';
 }
}
function remaining(s,x,z){
 if(s.drought && (s.drought>=Catalog.endgame.dry||hash(x+31,z+29,s.pit+193)>=Catalog.fraction(s.drought)))return 0;
 const c=seams(s).get(x+':'+z);return c?Math.max(0,c.yield-(s.extracted[s.pit+':'+x+':'+z]||0)):0;}
function oreInfo(s,x,z){const key=s.pit+':'+x+':'+z,c=seams(s).get(x+':'+z);return {key,tier:c?.tier||0,label:['무른 광맥','단단한 광맥','초경질 광맥'][c?.tier||0],required:c?.required||2,yield:c?.yield||0,hits:s.damage[key]||0};}
function siteRemaining(s){let total=0;for(const c of seams(s).values())total+=remaining(s,c.x,c.z);return total;}
function assign(s,pit,revision=s.revision+1){if(!Number.isInteger(pit)||pit<0||pit>=sites.length)return false;if(revision<=s.revision)return false;s.pit=pit;s.revision=revision;s.position={x:0,z:-5};s.yaw=pit%6===5?.65:0;s.transition=2.6;s.notice='상층 배치 명령 · 매장지 '+(pit+1)+' · '+sites[pit].name+'로 강제 이동';return true;}
function startRave(s){s.raveLeft=rules.raveSeconds;s.raves++;s.notice='쾌락대각성운동(快樂大覺醒運動) · 노동과 공급 중단';}
function act(s,type,data={}){if(type==='pause'){s.paused=!s.paused;return true;}if(s.paused||s.transition>0)return false;
 if(type==='mine'){if(s.raveLeft)return false;const {x,z}=data;if(!canMine(s,x,z)){s.notice='광맥에 접근';return false;}const info=oreInfo(s,x,z),key=info.key,free=rules.storageCapacity-s.pile.length-s.cart.length;if(free<info.yield){s.blockedYield=info.yield;s.notice='유황 보관 공간 부족';return false;}s.blockedYield=0;const hits=Math.min(info.required,info.hits+(s.whipLeft>0?rules.whipPower:1)),broken=hits>=info.required;s.damage[key]=hits;s.lastStrike={...info,hits,broken,amount:broken?info.yield:0};if(!broken){s.notice=info.label+' · '+hits+' / '+info.required;return true;}s.extracted[key]=info.yield;for(let i=0;i<info.yield;i++)s.pile.push({id:'ore'+(++s.serial),pit:s.pit});s.mined+=info.yield;s.notice='광맥 파쇄 · 유황 +'+info.yield;}
 else if(type==='load'){if(s.raveLeft||s.cart.length>=rules.cartCapacity)return false;const i=s.pile.findIndex(n=>n.id===data.id);if(i<0)return false;s.cart.push(s.pile.splice(i,1)[0]);s.notice='봉헌함 적재 '+s.cart.length+' / '+rules.cartCapacity;}
 else if(type==='unload'){if(s.raveLeft)return false;const i=s.cart.findIndex(n=>n.id===data.id);if(i<0)return false;s.pile.push(s.cart.splice(i,1)[0]);}
 else if(type==='dispatch'){if(s.raveLeft||!s.cart.length)return false;s.fuel+=s.cart.length;s.notice='봉헌 · 유황 '+s.cart.length+' 공급';s.cart=[];}
 else if(type==='capture'){const id=data.starId;if(s.raveLeft||!patrons.some(p=>p.id===id)||s.patronGifts[id]!==undefined||s.pile.length<rules.portraitCost)return false;s.pile.splice(-rules.portraitCost);s.totalDonations+=rules.portraitCost;s.patronGifts[id]=rules.portraitCost;s.donations++;s.notice='초상화 봉안 · '+s.donations+' / '+patrons.length;}
 else if(type==='replay'){
  if(!s.raves||s.raveLeft||!patrons.some(p=>p.id===data.starId))return false;
  startRave(s);
 }
 else if(type==='donate'){const amount=giftDue(s);if(s.raves||s.raveLeft||!patrons.every(p=>s.patronGifts[p.id]!==undefined)||s.pile.length<amount)return false;s.pile.splice(-amount);s.totalDonations+=amount;for(const p of patrons)s.patronGifts[p.id]=rules.patronTarget;startRave(s);}
 else return false;return true;}
function whip(s,count=1){s.whipCount=(s.whipCount||0)+count;if(s.paused||s.raveLeft||s.transition)return false;s.whipLeft=rules.whipSeconds;s.notice='상층 채찍질 · 파쇄 ×2';return true;}
function walk(s,forward,strafe,turn,dt){if(s.paused||s.transition>0||s.raveLeft)return;dt=Math.max(0,Math.min(.1,dt));s.yaw+=turn*dt*1.7;const length=Math.max(1,Math.hypot(forward,strafe)),speed=dt*7/length;const nx=Math.max(-23,Math.min(23,s.position.x+(Math.sin(s.yaw)*forward+Math.cos(s.yaw)*strafe)*speed)),nz=Math.max(-23,Math.min(23,s.position.z+(Math.cos(s.yaw)*forward-Math.sin(s.yaw)*strafe)*speed));if(!obstacle(s,nx,s.position.z)&&Math.abs(surface(s,nx,s.position.z)-surface(s,s.position.x,s.position.z))<=1.5)s.position.x=nx;if(!obstacle(s,s.position.x,nz)&&Math.abs(surface(s,s.position.x,nz)-surface(s,s.position.x,s.position.z))<=1.5)s.position.z=nz;}
function tick(s,dt){if(s.paused)return;dt=Math.max(0,Math.min(.25,dt));s.time+=dt;s.whipLeft=Math.max(0,(s.whipLeft||0)-dt);s.transition=Math.max(0,s.transition-dt);if(s.raveLeft>0){s.raveLeft=Math.max(0,s.raveLeft-dt);if(!s.raveLeft){s.notice='쾌락대각성운동 종료 · 다시 채굴장으로';}}}
const api={deplete,rules,patrons,giftDue,themes,sites,site,siteRemaining,hash,oreInfo,surface,vertexHeight,canMine,create,remaining,assign,act,whip,walk,tick};if(typeof module!=='undefined')module.exports=api;else root.HellModel=api;
})(typeof window==='undefined'?globalThis:window);
