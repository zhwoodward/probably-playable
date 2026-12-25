import {schedule} from "./schedule.js?v=24"
import {art as images} from './illustrations.js'
import {chart} from "./timing.js?v=14"
import {Scene,PerspectiveCamera} from './three.js'
import {CSS3DRenderer,CSS3DObject} from './cards.js'
import {meals} from './food.js?v=14'
const q=s=>document.querySelector(s),stage=q('#stage'),dlg=q('dialog'),body=q('#body'),tabs=[...document.querySelectorAll('nav button')],scene=new Scene(),cam=new PerspectiveCamera(),renderer=new CSS3DRenderer(),reduce=matchMedia('(prefers-reduced-motion:reduce)')
stage.append(renderer.domElement)
let day=0,pos=0,target=0,w,h,gap,start,frame,selected=0
const size=()=>day?meals.length-5:5
const mod=n=>(n%size()+size())%size()
const cards=Array.from({length:meals.length-5},(_,i)=>{
const el=document.createElement('article'),obj=new CSS3DObject(el)
scene.add(obj)
el.onclick=()=>{if(moved)return;const d=mod(i-selected+Math.floor(size()/2))-Math.floor(size()/2);if(d)move(d);else openRecipe(day*5+i)}
return obj})
function build(d,index=0){
day=d;target=pos=index
tabs.forEach((t,i)=>t.setAttribute('aria-pressed',i===d))
cards.forEach(({element:e},i)=>{
cards[i].visible=i<size()
if(i>=size()){e.innerHTML="";return}
let [pic,type,title,desc,time]=meals[5*d+i]
e.innerHTML='<div class="line"><small>'+type+'</small><small>'+time+'</small></div><div class="art">'+( '<img draggable=false alt="" src="'+images[pic+'.png']+'">')+'</div><h2>'+title+'</h2><p>'+desc+'</p><button class="solid">View recipe &nbsp; ↗︎</button>'
e.querySelector('button').onclick=ev=>{if(ev.detail===0){moved=false}}
})
sync();resize()
}
function sync(){
selected=mod(target)
q('#dots').innerHTML=cards.slice(0,size()).map((c,i)=>'<i class="'+(selected===i?'on':'')+'"></i>').join('')
cards.slice(0,size()).forEach(({element:e},i)=>{e.setAttribute('aria-hidden',i!==selected);e.style.pointerEvents='auto';e.querySelector('button').tabIndex=i===selected?0:-1})
stage.setAttribute('aria-label',meals[day*5+selected][2])
}
function resize(){
h=stage.clientHeight;w=Math.min(stage.clientWidth*.82,420,h*.78);gap=w*1.055
renderer.setSize(stage.clientWidth,h);cam.position.z=1150;cam.aspect=stage.clientWidth/h;cam.fov=360/Math.PI*Math.atan(h/2300);cam.updateProjectionMatrix()
cards.forEach(c=>Object.assign(c.element.style,{width:w+'px',height:h-40+'px'}));draw()
}
function draw(){
cards.forEach((obj,i)=>{
if(i>=size())return
const x=mod(i-pos+size()/2)-size()/2,k=Math.min(Math.abs(x),1)
obj.position.set(x*gap,-25*k,-115*k)
obj.rotation.set(0,-.23*Math.max(-1,Math.min(x,1)),-.065*x)
obj.element.style.visibility=Math.abs(x)>2.25?'hidden':'visible'
obj.element.querySelector('.art').style.transform='translateX('+(-x*11)+'px)'
})
renderer.render(scene,cam)
}
function animate(){
cancelAnimationFrame(frame)
pos+=reduce.matches?target-pos:(target-pos)*.22
if(Math.abs(target-pos)<.002)pos=target
else frame=requestAnimationFrame(animate)
draw()
}
function move(n){target+=n;sync();animate()}
let moved=false
stage.onpointerdown=e=>{moved=false;start=[e.clientX,e.clientY,pos];cancelAnimationFrame(frame)}
stage.onpointermove=e=>{
if(!start)return
const dx=e.clientX-start[0]
if(Math.abs(dx)>7&&Math.abs(dx)>Math.abs(e.clientY-start[1]))moved=true
if(moved){stage.setPointerCapture(e.pointerId);pos=start[2]-dx/gap;draw()}
}
window.addEventListener('pointerup',()=>{if(!start)return
if(moved){const delta=pos-start[2];target=Math.round(start[2])+(Math.abs(delta)>.15?Math.sign(delta):0);sync()}
start=null;animate()})
stage.onpointercancel=()=>{start=null;animate()}
tabs.forEach((t,i)=>t.onclick=()=>{build(i);if(!reduce.matches){pos=-.65;animate()}})
q('footer button').onclick=()=>move(-1)
q('footer button:last-child').onclick=()=>move(1)
window.onkeydown=e=>{if(!dlg.open&&['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowLeft'?-1:1)}
function show(title,html){
body.className='';q('#kitchen').hidden=false;q('.top small').textContent=title;body.innerHTML=html
if(!dlg.open)dlg.showModal()
dlg.scrollTop=0
}
q('.close').onclick=()=>dlg.close()
q('#menu').onclick=()=>{
show('Recipe index','<h1>The Christmas Table</h1><p>4 adults · 2 kids</p>'+meals.map((m,i)=>(i===11?'<h3>Christmas morning</h3>':(i===0||i===5)?'<h3>Christmas '+(i?'Day':'Eve')+'</h3>':'')+'<button class="row"><b>'+m[2]+'</b>'+m[4]+' ↗︎</button>').join(''))
body.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{selectDish(i);openRecipe(i)})
tableLinks()
const plan=document.createElement("button");plan.className="solid planLink";plan.textContent="Cooking schedule · Dec 23–25 →";plan.onclick=()=>schedule({body,show,meals,openRecipe,selectDish});body.querySelector("h1").after(plan)
}
function selectDish(i){build(Number(i>=5),i>=5?i-5:i)}
let done={}
try{done=JSON.parse(localStorage.christmas26||'{}')}catch{}
function openRecipe(i,full=false){
if(!full)return guide(i)
const [,type,title,desc,time,ingredients,steps]=meals[i]
const rows=(str,prefix)=>str.split('|').map((s,n)=>'<label><input type="checkbox" data-key="'+i+prefix+n+'"><span>'+(prefix==='s'?'<b>'+(n+1)+'. </b>':'')+s+'</span></label>').join('')
show(type+' · '+time,'<h1>'+title+'</h1><div class="line quick"><small>4 adults + 2 kids</small><button class="jump">Checklist ↓</button></div>'+chart(i)+'<h3 id="ingredients">Ingredients</h3>'+rows(ingredients,'i')+'<h3>Method</h3>'+rows(steps,'s')+'<button class="reset">Reset this recipe</button>')
q('.jump').onclick=()=>q('#ingredients').scrollIntoView({block:'start'})
attach(i);const boxes=body.querySelectorAll("label input[type=checkbox]")
boxes.forEach(b=>{b.checked=!!done[b.dataset.key];b.onchange=()=>{done[b.dataset.key]=b.checked;try{localStorage.christmas26=JSON.stringify(done)}catch{}}})
q('.reset').onclick=()=>boxes.forEach(b=>{b.checked=false;b.onchange()})
}
// Resume and timer controls can resize the deck without a window resize.
if (window.ResizeObserver) new ResizeObserver(resize).observe(stage)
else window.addEventListener("resize",resize)
build(0)
import {install} from './cook.js?v=24'
const {guide,attach,tableLinks}=install({show,body,dlg,openRecipe,meals,done,selectDish})
