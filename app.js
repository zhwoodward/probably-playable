if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.warn)
const player=document.querySelector('#player'), launch=document.querySelector('#play'), home=document.querySelector('main')
launch.addEventListener('click',event=>{
 if(!(navigator.standalone || matchMedia('(display-mode: standalone)').matches) || launch.origin!==location.origin)return
 event.preventDefault()
 if(!navigator.onLine && !launch.href.endsWith('/games/zach/jovi-doodles/')){alert('Connect to the internet to launch this game.');return}
 history.pushState({playing:true},'')
 openGame()
})
function openGame(){
 const frame=document.createElement('iframe')
 frame.title=document.querySelector('h2').textContent

 frame.allow='fullscreen; autoplay'
 frame.src=launch.href
 player.hidden=false
 home.hidden=true
 player.append(frame)
 frame.focus()
}
window.addEventListener('popstate',event=>{
 if(event.state?.playing){if(player.hidden)openGame();return}
 if(player.hidden)return
 player.querySelector('iframe')?.remove()
 player.hidden=true
 home.hidden=false
 launch.focus()
})

