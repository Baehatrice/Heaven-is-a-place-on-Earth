
window.addEventListener('DOMContentLoaded',()=>{
 const hell=new URLSearchParams(location.search).get('play')==='hell'
 document.title=(hell?'지옥 유황 채굴':'이메일 전도')+' · 1인 플레이'
 document.getElementById('splash-overlay').style.display='none'
 stopMusic()
 if(hell){HeavenFlow.open('hell');return}
 window.HeavenFlow=undefined
 HeavenMail.start('전도 사원',{sound:true})
})
