const frame=document.querySelector('iframe'),statusBox=document.querySelector('#status'),mid=location.pathname.includes('/mid/'),base=new URL('../',location.href).href
let peer,hosting=false,channel,pending=new Map(),connecting,room
function show(msg){statusBox.hidden=!msg;statusBox.textContent=msg}
function load(path){frame.src=base+path;frame.hidden=false;document.querySelector('main').hidden=true}
window.playStage=role=>load('final/'+role+'/')
function openPeer(id){
 return new Promise((ok,no)=>{
  const p=new Peer(id,{secure:true,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}})
  const t=setTimeout(()=>{p.destroy();no(Error('연결 시간 초과. 네트워크를 확인하세요.'))},12000)
  p.on('open',()=>{clearTimeout(t);ok(p)})
  p.on('error',e=>{clearTimeout(t);no(Error('방 연결 실패 · 코드를 확인해 주세요.'));if(p===peer&&e.type==='peer-unavailable')show('방을 찾지 못했습니다. 코드를 확인하세요.')})
  p.on('disconnected',()=>{if(!p.destroyed)p.reconnect()})
 })
}
const prefix='baehatrice-earth-'+(mid?'mid-':'final-')
async function host(code){
 peer=await openPeer(prefix+code)
 hosting=true;room=code
 peer.on('connection',c=>{c.on('error',()=>{});c.on('data',async m=>{
  if(!m||typeof m.id!=='string')return
  const result=await dispatch(m,false)
  if(c.open)c.send({id:m.id,result})
 })})
 window.onbeforeunload=e=>{e.preventDefault();e.returnValue=true}
}
async function connect(code){
 if(channel?.open&&room===code)return channel
 if(connecting)return connecting
 connecting=(async()=>{
 if(!peer||peer.destroyed)peer=await openPeer()
 room=code
 return new Promise((ok,no)=>{
  const c=peer.connect(prefix+code,{reliable:true})
  const t=setTimeout(()=>{c.close();no(Error('방장과 연결할 수 없습니다. 방 코드와 네트워크를 확인하세요.'))},10000)
  c.on('open',()=>{clearTimeout(t);channel=c;show('');ok(c)})
  c.on('error',no)
  c.on('data',m=>pending.get(m.id)?.(m.result))
 })})()
 try{return await connecting}finally{connecting=null}
}
async function dispatch(m,local){
 try{
 const url=new URL(m.url,location.href),path=url.pathname;if(typeof m.body==='string'&&m.body.length>1400000)throw Error('요청이 너무 큽니다.')
 if(!/^\/api\/[a-z/]+$/.test(path)||(!local&&path.startsWith('/api/admin'))||path.includes('/planning/settings')||(!local&&path.endsWith('/create')))throw Error('허용되지 않는 요청입니다.')
 const h=new Headers(m.headers),b=JSON.parse(m.body||'{}'),token=(h.get('authorization')||'').replace(/^Bearer /,'')
 if(mid)return await window.midAPI(path+url.search,m.method,token,m.body,local)
 const code=h.get('x-heaven-room')||room
 let data
 switch(path){
 case '/api/core/create':data=engine.join(b.name);await host(data.code);break
 case '/api/core/join':b.code=String(b.code||'').trim().toUpperCase();if(!b.code||b.code!==room)throw Error('방 코드를 확인하세요.');data=engine.join(b.name,b.code);break
 case '/api/core/state':data=engine.view(code,token,Number(url.searchParams.get('after'))||0);break
 case '/api/core/command':data=engine.command(code,token,b);break
 case '/api/pair':case '/api/portal':data=play.request(b,path.endsWith('portal'));break
 default:throw Error('잘못된 요청입니다.')
 }
 return [200,JSON.stringify(data)]
 }catch(e){return [e.status||400,JSON.stringify({error:e.message})]}
}
window.gameFetch=async(url,o={})=>{
 const m={url,method:o.method||'GET',headers:Object.fromEntries(new Headers(o.headers)),body:o.body,id:crypto.randomUUID()}
 let r
 if(hosting||url==='/api/core/create')r=await dispatch(m,true)
 else {
 const code=mid?room:(JSON.parse(o.body||'{}').code||m.headers['x-heaven-room']||room).trim().toUpperCase()
 const c=await connect(code)
 r=await new Promise((ok,no)=>{
 const t=setTimeout(()=>{pending.delete(m.id);no(Error('방장 응답 지연'))},8500)
 pending.set(m.id,v=>{clearTimeout(t);pending.delete(m.id);ok(v)});c.send(m)
 })
 }
 return new Response(r[1],{status:r[0],headers:{'Content-Type':'application/json'}})
}
const code=new URLSearchParams(location.search).get('code')||''
if(mid){
 sessionStorage.removeItem('heaven-player-session')
 document.querySelector('input').value=code
 document.querySelector('#create').onclick=async()=>{try{
 show('방을 만드는 중…');await host(crypto.randomUUID().slice(0,8).toUpperCase())
 show('');const bar=document.querySelector('header');bar.hidden=false;bar.querySelector('b').textContent=room
 bar.querySelector('button').onclick=async e=>{await navigator.clipboard.writeText(location.href.split('?')[0]+'?code='+room);e.target.textContent='복사 완료'}
 frame.style.height='calc(100dvh - 44px)';load('mid/admin.html')
 }catch(e){show(e.message)}}
 document.querySelector('form').onsubmit=async e=>{e.preventDefault();try{show('연결 중…');await connect(document.querySelector('input').value.trim().toUpperCase());load('mid/player.html')}catch(e){show(e.message)}}
}else{
 sessionStorage.removeItem('heaven-multiplayer-core-v1')
 load('final/entry.html?code='+encodeURIComponent(code))
}
