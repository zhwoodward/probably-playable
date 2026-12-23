const $=s=>document.querySelector(s), filter=$('select'), shelf=$('#shelf')
let current
function show(game){
 current=game.id
 $('#tag').textContent=game.genre+' / By '+game.author
 $('h2').textContent=game.title
 $('#desc').textContent=game.description
 $('#controls').textContent=game.controls
 $('#play').href=game.url
 $('#share').textContent='Copy game link'
 $('#cover').src=game.cover
 $('canvas').hidden=game.id!=='glow-frog-golf'
 $('#cover').hidden=!$('canvas').hidden
 for(const item of shelf.children)item.setAttribute('aria-pressed',item.dataset.id===game.id)
}
// Act on the first touch. iPhones can spend a first tap on hover and wait for a second one to click.
let scrolledAt=-1e9
function onTap(el,fn){
 let start=null
 el.addEventListener('touchstart',e=>{const t=e.touches[0];start=e.touches.length===1?[t.clientX,t.clientY,performance.now()-scrolledAt<120]:null},{passive:true})
 el.addEventListener('touchcancel',()=>start=null)
 el.addEventListener('touchend',e=>{
 const t=e.changedTouches[0],from=start;start=null
 if(!from||!e.cancelable||Math.hypot(t.clientX-from[0],t.clientY-from[1])>12)return
 e.preventDefault() // no second click, which could land on Play behind the shelf
 if(!from[2])fn() // a touch that only stops the scrolling is not a pick
 },{passive:false})
 el.addEventListener('click',fn)
}
function render(){
 shelf.replaceChildren()
 const list=games.filter(g=>!filter.value||g.author===filter.value)
 $('#count').textContent=String(list.length).padStart(2,'0')
 for(const game of list){
 let button=document.createElement('button')
 button.className='cart';button.dataset.id=game.id
 button.innerHTML='<span><img alt=""></span>'
 button.querySelector('img').src=game.cover
 button.firstChild.append(game.title)
 onTap(button,()=>{show(game);history.replaceState(history.state,'','#'+game.id);closeShelf();scrollTo(0,0);$('#play').focus({preventScroll:true})})
 shelf.append(button)
 }
 if(!list.length){shelf.innerHTML='<div id="empty">No cartridges yet. Your move, Wes.</div>';return}
 for(const item of shelf.children)item.setAttribute('aria-pressed',item.dataset.id===current)
}
const showLinked=()=>show(games.find(g=>'#'+g.id===location.hash)||games[0])

// The shelf sheet. Its place is saved because hiding the page during a game resets scrolling.
const sheet=$('#sheet'),pull=$('#pull'),aisle=$('#aisle'),root=document.documentElement
let place=null
const isOpen=()=>root.classList.contains('shelf-open')
function savePlace(){if(isOpen())place=aisle.scrollTop;if(place!==null)try{sessionStorage.setItem('shelf',JSON.stringify([place,filter.value]))}catch{}}
function findPlace(){if(place===null)shelf.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'center'});else aisle.scrollTop=place}
function setOpen(open){
 root.classList.toggle('shelf-open',open)
 pull.setAttribute('aria-expanded',open)
 $('header').inert=$('.row').inert=open
 $('#rack').inert=!open
}
function openShelf(){if(isOpen())return;setOpen(true);findPlace()}
function closeShelf(){savePlace();setOpen(false)}
onTap($('#dim'),closeShelf)
aisle.addEventListener('scroll',()=>scrolledAt=performance.now(),{passive:true})
addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){closeShelf();pull.focus()}})
addEventListener('pagehide',savePlace)

// Tap the handle to toggle, or drag it either way.
let drag=null,dragged=false,handledAt=-1e9
const toggle=()=>isOpen()?closeShelf():openShelf()
pull.addEventListener('pointerdown',e=>{
 if(e.button)return
 dragged=false
 drag={y:e.clientY,from:new DOMMatrix(getComputedStyle(sheet).transform).m42,max:sheet.offsetHeight-pull.offsetHeight-parseFloat(getComputedStyle(document.body).paddingBottom),last:e.clientY,time:e.timeStamp,speed:0}
 pull.setPointerCapture(e.pointerId)
})
pull.addEventListener('pointermove',e=>{
 if(!drag)return
 const move=e.clientY-drag.y
 if(!dragged&&Math.abs(move)<7)return
 if(!dragged){dragged=true;sheet.classList.add('drag');if(!isOpen())findPlace()}
 drag.speed=(e.clientY-drag.last)/Math.max(1,e.timeStamp-drag.time);drag.last=e.clientY;drag.time=e.timeStamp
 drag.at=Math.min(drag.max,Math.max(0,drag.from+move))
 sheet.style.transform=`translateY(${drag.at}px)`
})
function drop(e){
 if(!drag)return
 const d=drag;drag=null
 sheet.classList.remove('drag');sheet.style.transform=''
 // A press that barely moved is a tap, even if the finger wobbled.
 if(e.type==='pointerup'&&Math.abs(e.clientY-d.y)<16){handledAt=performance.now();toggle();return}
 if(!dragged)return
 handledAt=performance.now()
 const open=e.type==='pointercancel'?isOpen():Math.abs(d.speed)>.4?d.speed<0:d.at<d.max/2
 open?openShelf():closeShelf()
}
pull.addEventListener('pointerup',drop)
pull.addEventListener('pointercancel',drop)
pull.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false})
pull.onclick=()=>{if(performance.now()-handledAt>700)toggle()} // keyboard and VoiceOver

filter.onchange=()=>{render();aisle.scrollTop=place=0}
window.onhashchange=showLinked
$('#share').onclick=async()=>{
 const url=$('#play').href
 try{await navigator.clipboard.writeText(url);$('#share').textContent='Link copied!'}catch{prompt('Copy game link',url)}
}
try{const saved=JSON.parse(sessionStorage.getItem('shelf'));if(saved){place=saved[0];filter.value=saved[1]}}catch{}
render()
showLinked()
setOpen(false)
const ctx=$('canvas').getContext('2d')
function title(){
const c=ctx,box=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.floor(x),Math.floor(y),w,h)},dot=(x,y,r,k)=>{c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
let seed=56,rand=()=> (seed=seed*16807%2147483647)/2147483647
let bg=c.createLinearGradient(0,0,0,180)
;['#110c38','#442288','#ff6488','#431876','#140d37'].forEach((k,i)=>bg.addColorStop(i/4,k))
box(0,0,288,180,bg)
for(let i=0;i<104;i++)box(rand()*288,rand()*83,1,1,'#fffbe4')
dot(239,36,15,'#ffdf92');dot(233,31,14,'#48247f')
for(let x=0;x<288;x++)box(x,91+Math.sin(x/19)*7+Math.sin(x/7)*3+rand()*3,1,25,'#311550')
box(0,105,288,75,'#202065')
for(let i=0;i<260;i++)box(rand()*288,105+rand()*75,rand()*17+2,1,['#413db3','#6651bf','#26bec2','#f576be'][i%4])
for(let [x,y,h] of [[16,128,79],[268,123,56],[52,112,29],[244,112,23]]){
let k='#110c2e'
for(let i=0;i<h;i++)box(x+Math.sin(i/h*3)*6,y-i,3+h*.045,2,k)
for(let a=0;a<9;a++)for(let i=0;i<h*.55;i++)box(x+i*Math.cos(a*.7),y-h+i*Math.sin(a*.7)*.6+i*i/h,3,2+i*.14,k)
}
for(let i=0;i<3;i++){c.fillStyle=['#100e35','#158579','#5ff79d'][i];c.beginPath();c.ellipse(142,158-i*3,68,12,0,0,7);c.fill()}
box(198,95,2,57,'#fff6bb')
for(let i=0;i<20;i++)box(200+i,95+i*.4,1,17-i*.8,'#ff3971')
dot(199,152,4,'#17113a')
let ink='#141231',lime='#bdff3a'
for(let d of [-1,1]){dot(138+d*25,144,12,ink);dot(138+d*25,144,9,'#64d83b')}
dot(138,130,29,ink);dot(138,130,26,lime)
for(let d of [-1,1]){
let x=138+d*17
dot(x,111,13,ink);dot(x,111,10,lime);dot(x,111,6,ink);dot(x+2,109,2,'white');dot(x,132,4,'#ff5c88')
}
c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(138,128,10,.25,2.9);c.stroke()
c.save();c.translate(144,45);c.rotate(-.055);c.textAlign='center';c.lineJoin='round'
for(let [word,y,k,size] of [['GLOW FROG',4,lime,36],['GOLF',40,'#ffda54',47]]){
c.font='italic 1000 '+size+'px Arial,sans-serif'
c.lineWidth=7;c.strokeStyle='#160b39';c.strokeText(word,0,y+3);c.strokeText(word,0,y)
c.fillStyle='#d5506f';c.fillText(word,0,y+3);c.fillStyle=k;c.fillText(word,0,y)
}
c.restore()
}
title()
