import {breakfast} from './strata.js?v=24'
import {art as images} from './illustrations.js'
import {setting} from './table.js?v=21'
import {guides} from './guides.js?v=14'
import {scene} from './scenes.js?v=19'
import {prep,steps} from './steps.js?v=7'
import {paint} from './stove.js?v=11'
export function install({show,body,dlg,openRecipe,meals,done,selectDish=()=>{}}){
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],key='table-kitchen-1'
let s={n:0,ready:{},timers:{},active:false},lock,want=false
try{Object.assign(s,JSON.parse(localStorage[key]||'{}'))}catch{}

const books=meals.map(([id])=>id===0?[prep.map(([a,b],j)=>[j,a,b]),steps]:guides[id])
s.dishes??={}
function record(i){
 const id=meals[i][0]
 return id===0?s:(s.dishes[id]??={ready:{},n:0,active:false})
}
function latest(){return meals.map((_,i)=>i).filter(i=>record(i).active).sort((a,b)=>(record(b).stamp||0)-(record(a).stamp||0))[0]}
function save(){try{localStorage[key]=JSON.stringify(s)}catch{}tick()}
const pic=i=>'<img alt="" src="'+images[(i==='plate'?'0':i===10.5?'10':'ink'+i)+'.png']+'">'
const title=i=>i===0?'Ragù':meals[i][2]
function clock(t){
const a=Math.ceil((t.end-Date.now())/1000)
if(a<=0)return 'Time’s up'
return (a>=3600?Math.floor(a/3600)+':':'')+String(Math.floor(a/60)%60).padStart(2,'0')+':'+String(a%60).padStart(2,'0')
}
function tick(){
const timers=Object.entries(s.timers).sort((a,b)=>a[1].end-b[1].end)
const live=q('#live')
const last=latest();live.hidden=!timers.length&&last===undefined
live.textContent=timers.length?title(+timers[0][0])+' · '+clock(timers[0][1])+(timers.length>1?' +'+(timers.length-1):''):last===undefined?'Kitchen':'Resume '+title(last)+' · '+(record(last).n+1)+' / '+books[last][1].length
q('#kitchen').textContent=timers.length?'Kitchen '+clock(timers[0][1]):'Kitchen'
all('[data-clock]').forEach(b=>{const t=s.timers[b.dataset.clock];if(t)b.textContent=clock(t)})
for(const [,t] of timers)if(!t.sent&&Date.now()>=t.end&&document.visibilityState==='visible'){
t.sent=true;try{localStorage[key]=JSON.stringify(s)}catch{}
q('#alarm').textContent=t.name+' · Time’s up'
q('#alarm').hidden=false
}
}
const alarm=document.createElement('button');alarm.id='alarm';alarm.hidden=true;alarm.onclick=()=>{alarm.hidden=true;kitchen()}
function mount(){(dlg.open?dlg:document.body).append(alarm)}
mount();dlg.addEventListener('close',mount)
function timer(i,sec,name){
const t=s.timers[i]
if(t)return '<div class="running"><b>'+t.name+' · <span data-clock="'+i+'">'+clock(t)+'</span></b><button data-stop="'+i+'">Clear</button></div>'
return sec?'<button class="timer" data-time="'+sec+'" data-id="'+i+'" data-name="'+name+'">Start '+(sec<60?sec+' sec':sec/60+' min')+'</button>':''
}
function wire(refresh){
mount()
all('[data-stop]').forEach(b=>b.onclick=()=>{delete s.timers[b.dataset.stop];alarm.hidden=true;save();refresh()})
all('[data-time]').forEach(b=>b.onclick=()=>{const d=b.dataset;s.timers[d.id]={name:d.name,end:Date.now()+1000*Number(d.time)};save();refresh()})
tick()
}
if(!s.gratinSimmer){if(s.dishes[5]?.n>0)s.dishes[5].n++;if(s.dishes[8]?.ready)delete s.dishes[8].ready[1];delete done['9i1'];s.gratinSimmer=true;try{localStorage.christmas26=JSON.stringify(done)}catch{}save()}
if(!s.phases){s.n=[0,0,0,1,1,1,2,2,2,2,3,3,3,4,4,5,5,5,5][s.n]??0;s.phases=true;save()}
function dinner(day){return meals.map((_,i)=>i).filter(i=>i!==11&&Number(i>=5)===day)}
function ready(i){
 return record(i).finished||(!record(i).active&&meals[i][6].split('|').every((_,k)=>done[i+'s'+k]))
}
function table(day,focus){
 const ids=dinner(day),served=ids.filter(ready),full=served.length===ids.length
 const label=day?'Christmas Day':'Christmas Eve'
 const fresh=focus!==undefined
 focus??=served.sort((a,b)=>(record(b).stamp||0)-(record(a).stamp||0))[0]??ids[0]
 const next=ids.filter(i=>!ready(i)).sort((a,b)=>Number(record(b).active)-Number(record(a).active)||(record(b).stamp||0)-(record(a).stamp||0))[0]
 const heading=full?'Dinner is served':fresh?meals[focus][2]:label
 const sub=full?'Merry Christmas!':fresh?'Ready for the table.':'Tap a plate to open a recipe.'
 show(full?label:fresh?'Dish complete':'The Christmas Table',
 '<section class="feast"><h1>'+heading+'</h1><p>'+sub+'</p>'+setting(ids,focus,ready,meals,full)+
 '<div class="line"><small>'+label+'</small> · <b>'+served.length+' of '+ids.length+' dishes complete</b></div>'+
 (full?'':'<div class="resumeName">'+(record(next).active?'Resume':'Up next')+' · <b>'+meals[next][2]+'</b></div><button class="solid" id="continue">Continue cooking →</button>')+
 '<button id="finish" '+(full?'class="solid"':'')+'>Back to recipes</button></section>')
 all('[data-plate]').forEach(b=>b.onclick=()=>openRecipe(+b.dataset.plate,!!ready(+b.dataset.plate)))
 if(!full)q('#continue').onclick=()=>openRecipe(next)
 q('#finish').onclick=()=>{selectDish(focus);dlg.close()}
 mount();tick()
}
function tableLinks(){
 const el=document.createElement('div');el.className='tableLinks'
 for(const day of [0,1]){
  const ids=dinner(day),b=document.createElement('button')
  b.textContent=(day?'Day':'Eve')+' table · '+ids.filter(ready).length+'/'+ids.length
  b.className='tableLink';b.onclick=()=>table(day);el.append(b)
 }
 body.querySelector('h1').after(el)
}
function guide(id,view){
const state=record(id),[prep,steps]=books[id]
view??=state.active?'cook':'prep'
let n=state.n,[name,heat,actions,times]=steps[n]
const ready=Object.values(state.ready).filter(Boolean).length
let html='<div class="switcher">'+['Prep','Cook','Recipe'].map((t,k)=>'<button aria-pressed="'+(view===t.toLowerCase())+'">'+t+'</button>').join('')+'</div>'
if(view==='prep'){
html+='<div class="line"><h1>Mise en place</h1><b id="count">'+ready+' / '+prep.length+'</b></div><p>Tap each ingredient as you prep it.</p><div class="counter">'+prep.map(([art,a,b],i)=>'<button aria-pressed="'+!!state.ready[i]+'">'+(typeof art==='string'?'<img alt="" src="'+(images[art]||art)+'">':pic(art))+'<b>'+a+'</b><span>'+b+'</span></button>').join('')+'</div><div class="dock"><button class="solid" id="go">'+(state.active?'Resume cooking':'Start cooking')+' →</button></div>'
}else{
html+='<div class="line"><small>Phase '+(n+1)+' of '+steps.length+'</small><button id="jump">All phases ↓</button></div><h1>'+name+'</h1><button class="pan" aria-label="Replay cooking animation"><canvas></canvas><span>Replay</span></button><strong class="heat">'+heat+'</strong><ul class="actions">'+actions.map(x=>'<li>'+x.split('**').map((t,k)=>k%2?'<b>'+t+'</b>':t).join('')+'</li>').join('')+'</ul><div class="presets">'+(s.timers[id]?timer(id):times.map(sec=>timer(id,sec,name)).join(''))+'</div><div class="dock"><div class="next"><small>Next</small> '+(steps[n+1]?.[0]||'Ready to finish')+'</div><div class="line"><button id="back">← Back</button><button class="solid" id="go">'+(n===steps.length-1?'Finish':'Done & continue →')+'</button></div></div>'
}
show(title(id),html);body.className='guide'
all('.switcher button').forEach((b,k)=>b.onclick=()=>k===2?openRecipe(id,true):k?start():guide(id,'prep'))
function start(){state.finished=false;state.stamp=Date.now();state.active=true;save();guide(id,'cook')}
all('.counter button').forEach((b,i)=>b.onclick=()=>{state.ready[i]=!state.ready[i];b.setAttribute('aria-pressed',state.ready[i]);q('#count').textContent=Object.values(state.ready).filter(Boolean).length+' / '+prep.length;save()})
q('#go').onclick=()=>{
if(view==='prep')return start()
if(state.n===steps.length-1){state.finished=true;state.active=false;state.n=0;state.ready={};state.stamp=Date.now();save();if(id===11){
 show('Dish complete','<section class="feast"><h1>Breakfast is served</h1><img style="width:100%" alt="Sourdough strata" src="'+images['11.png']+'"><button class="solid" id="finish">Back to recipes</button></section>')
 q('#finish').onclick=()=>{selectDish(id);dlg.close()}
 }else table(Number(id>=5),id);return}
state.n++;start()
}
if(view==='cook'){
q('#back').onclick=()=>{if(!state.n)return guide(id,'prep');state.n--;start()}
q('#jump').onclick=()=>{show(title(id),'<h1>Choose a phase</h1>'+steps.map((a,i)=>'<button class="row" aria-current="'+(i===n)+'">'+(i+1)+'. '+a[0]+(i===n?' · current':'')+'</button>').join(''));all('#body .row').forEach((b,i)=>b.onclick=()=>{state.n=i;start()})}
}
wire(()=>guide(id,view));if(view==='cook')(id===11?breakfast(q('.pan'),n):id===0?paint(q('.pan'),n):scene(q('.pan'),steps[n][4]))
}
function attach(i){
const el=document.createElement('div')
body.prepend(el)
function render(){
el.innerHTML='<div class="switcher"><button id="toPrep">Prep</button><button id="guided">Cook</button><button aria-pressed="true">Recipe</button></div>'+(s.timers[i]?timer(i):'<details><summary>Set a timer</summary><form><input type="number" required min="1" max="1440" value="10" aria-label="Minutes"> min <button class="solid">Start timer</button></form></details>')
q('#toPrep').onclick=()=>guide(i,'prep');q('#guided').onclick=()=>{record(i).active=true;record(i).stamp=Date.now();save();guide(i,'cook')}
if(el.querySelector('form'))el.querySelector('form').onsubmit=e=>{e.preventDefault();s.timers[i]={name:title(i),end:Date.now()+60000*el.querySelector('input').value};save();render()}
wire(render)
}
render()
}
async function wake(){
if(!want||document.hidden||lock)return
try{lock=await navigator.wakeLock.request('screen');lock.onrelease=()=>{lock=null;if(q('#wake'))q('#wake').textContent='Keep screen awake'}}catch{want=false;if(q('#wake'))q('#wake').textContent='Screen lock unavailable'}
}
document.addEventListener('visibilitychange',()=>{wake();tick()})
function kitchen(){
show('Kitchen','<h1>On the stove</h1><p>Timers count down across recipes. Keep this page visible for alerts.</p><button id="wake">'+(lock?'Screen awake · turn off':'Keep screen awake')+'</button>'+meals.map((m,i)=>{
let a=m[6].split('|'),n=a.findIndex((_,k)=>!done[i+'s'+k])
return '<button class="row dish"><b>'+m[2]+'</b><span>'+(record(i).active?books[i][1][record(i).n][0]:record(i).finished||n<0?'Complete':n===0?'Open recipe':'Step '+(n+1)+' / '+a.length)+'</span></button>'+timer(i)
}).join(''))
q('#kitchen').hidden=true
q('#wake').onclick=async()=>{want=!want;if(!want){await lock?.release();lock=null}else await wake();if(want&&q('#wake'))q('#wake').textContent='Screen awake · turn off'}
all('.dish').forEach((b,i)=>b.onclick=()=>openRecipe(i))
tableLinks();wire(kitchen)
}
q('#kitchen').onclick=kitchen
q('#live').onclick=()=>Object.keys(s.timers).length?kitchen():guide(latest()??0)
setInterval(tick,1000);tick()
if(meals.every((_,i)=>ready(i)))table(1)
return {guide,attach,tableLinks}
}
