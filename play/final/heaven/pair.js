(()=>{
'use strict';
const duo=window.Duo,port=Number(new URLSearchParams(location.search).get('pairPort'));
const endpoint=duo?'/api/pair':'http://localhost:'+((Number.isInteger(port)&&port>=1024&&port<=65535)?port:3200)+'/api/pair';
const clientId=sessionStorage.getItem('hr-pair-client')||crypto.randomUUID();
sessionStorage.setItem('hr-pair-client',clientId);
let finished=false;
window.addEventListener("duo-end",()=>{if(window.Train)finished=true;});
let broken=false,started=false,queue=Promise.resolve(),status={connected:false,total:0},heartbeatBusy=false,desiredPit=null,ending=null;
function publish(value){status=value;window.dispatchEvent(new CustomEvent('hr-pair-status',{detail:status}));}
async function send(command,data={}){
 const driver=duo?.npc?window.HRLab?.minerStatus():null;
 const payload={...driver,role:'pro',broken,clientId,command,...duo?.fields(),...data};
 for(let attempt=0;attempt<2;attempt++){
  try{
   const options={method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)};
   let v;
   if(window.Train)v=await Faith.send(endpoint,options);
   else{
    const r=await fetch(endpoint,{...options,signal:AbortSignal.timeout(1800)});
    v=await r.json();
    if(!r.ok)throw Object.assign(Error(v.error||'연결 대기'),{status:r.status});
   }
   if(v.ending)ending=null;
   duo?.update(v);
   if(v.reload)return null;
   publish({substitute:v.substitute,connected:v.liteOnline,mode:v.status?.mode,npc:v.npc,total:v.total,pressure:v.pressure,epoch:v.epoch,assignment:v.assignment,mine:v.status?.mine});
   return v;
  }catch(e){
   if(e.status||attempt===1||window.Train&&command==="heartbeat"){duo?.error(e.message);publish({...status,connected:false,error:e.message});return null;}
  }
 }
}
async function syncAssignment(){
 const v=await send(ending?'collapse':'heartbeat',ending||{});
 if(v&&!v.ending&&(!duo||v.startAt)&&desiredPit!==null&&v.assignment.pit!==desiredPit)await send('assign',{pit:desiredPit});
}
function start(pit=0){
 if(desiredPit===null)desiredPit=pit;
 if(started)return;
 started=true;queue=queue.then(syncAssignment);
 setInterval(async()=>{
  if(finished||heartbeatBusy)return;
  heartbeatBusy=true;
  try{queue=queue.then(syncAssignment);await queue;}finally{heartbeatBusy=false;}
 },duo?300:2000);
}
window.HRPair={
 start,
 breakSupply(){broken=true;queue=queue.then(syncAssignment);},
 collapse(data){broken=true;ending=data;queue=queue.then(syncAssignment);},
 assign(pit){if(!Number.isInteger(pit)||!window.DepositCatalog?.sites[pit])return Promise.resolve(null);desiredPit=pit;start(pit);queue=queue.then(()=>send('assign',{pit}));return queue;},
 whip(){start();const whipId=crypto.randomUUID();queue=queue.then(()=>send('whip',{whipId}));return queue;},
 status:()=>({...status})
};
})();