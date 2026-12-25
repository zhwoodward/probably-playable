import {meals} from './food.js?v=14'
import {guides} from './guides.js?v=14'
import {plans} from './timing.js?v=14'
import {art} from './illustrations.js'

const prep=[
 [27,'Sourdough','250 g · 1-inch cubes'],[17,'Eggs','8 large'],[55,'Whole milk','420 g'],
 [64,'Cooked bacon','5 slices · chop and reserve one for topping'],
 [65,'Breakfast sausage','225 g · remove casings'],[66,'Yellow onion','100 g · dice half a large onion'],
 [4,'Garlic','2 cloves · mince'],[39,'Cheddar','120 g · grate'],[11,'Toscano','70 g · grate, or use more cheddar'],
 [10,'Butter','15 g plus extra for the pan'],[31,'Dijon','1 tsp'],[1,'Kosher salt & pepper','¼ tsp salt and ½ tsp black pepper'],
 [56,'Dried thyme','¼ tsp'],[54,'Nutmeg','A pinch'],[59,'Worcestershire','Optional dash']
]
const steps=[
 ['Dry the sourdough','Christmas Eve · 300°F',[
 'Spread **250 g cubed sourdough** on a sheet pan. Dry for **15–20 minutes** without much browning. Skip if already dry.',
 'Butter a **9×9-inch metal baking pan**. Set aside one chopped slice of cooked bacon in the fridge for tomorrow.'],[900,1200],'croutons'],
 ['Brown the sausage','Skillet · medium-high',[
 'Crumble **225 g breakfast sausage** into a hot skillet. Let the pieces brown before stirring. Cook pork sausage to **160°F** or poultry sausage to **165°F**.',
 'Transfer to a plate. Leave about **1 tbsp fat** in the skillet.'],[]],
 ['Soften the onion','Medium-low · 15–20 minutes',[
 'Add **15 g butter** and **100 g diced yellow onion**. Stir occasionally until soft and golden.',
 'Add **2 minced garlic cloves** and **¼ tsp dried thyme** for the last minute. Spread out to cool briefly with the sausage.'],[900,1200]],
 ['Whisk the custard','Mixing bowl · no heat',[
 'Whisk **8 eggs**, **420 g whole milk** and **1 tsp Dijon** until no streaks remain.',
 'Add **¼ tsp kosher salt**, **½ tsp pepper**, a pinch of nutmeg and an optional dash of Worcestershire.'],[]],
 ['Layer and chill','Christmas Eve · refrigerate overnight',[
 'Mix **120 g cheddar** and **70 g Toscano**. Toss three quarters with the bread, sausage, onion and **4 chopped bacon slices** in the pan.',
 'Pour the custard evenly over the bread. Press gently, leaving a few corners exposed. Scatter the remaining cheese over the top.',
 'Cover with foil and refrigerate promptly. Bake within 24 hours. **Advance to the next phase** and resume there tomorrow.'],[]],
 ['Bake covered','Christmas morning · 350°F',[
 'Preheat to **350°F**. Keep the strata refrigerated until the oven is ready.',
 'Bake the foil-covered metal pan on the center rack for **25 minutes**.'],[1500]],
 ['Crisp the top','350°F · uncovered',[
 'Remove the foil and sprinkle on the **reserved bacon**.',
 'Bake **20–30 minutes** more. Check at 20 minutes. The center must reach **160°F**. Tent loosely if the top browns early.'],[1200,600]],
 ['Rest and serve','Off heat · 10 minutes',[
 'Rest on a rack for **10 minutes** so the custard sets. Cut into squares and serve warm.'],[600]]
]
guides[11]=[prep,steps]
meals.push([11,'Breakfast','Sourdough Strata','Bacon, sausage and golden onion under a crisp cheddar and Toscano crust.','Overnight',prep.map(([,a,b])=>a+' · '+b).join('|'),steps.map(([a,,b])=>a+' — '+b.join(' ').replaceAll('**','')).join('|')])
plans.push([
 ['Christmas Eve · butter a 9×9-inch pan',['Cover & chill|overnight',['Layer|reserve 1 slice of bacon',['Dry|300°F · 15–20 min','250 g sourdough'],['Brown|save 1 tbsp fat','225 g sausage'],['Soften|add garlic & thyme last','100 g onion','15 g butter'],'4 slices cooked bacon','190 g cheeses'],['Whisk & pour','8 eggs','420 g milk','Dijon & seasonings']]],
 ['Christmas morning · 350°F',['Rest|10 min',['Uncover|20–30 min to 160°F',['Bake covered|25 min','Chilled strata'],'1 slice chopped bacon']]]
])

// Draw the same two-ink pan at card, ingredient and cooking sizes.
const ink='#103d30',paper='#f8f5e9'
function draw(canvas,n,t){
 canvas.width=960;canvas.height=540
 const c=canvas.getContext('2d')
 c.scale(2,2);c.lineJoin=c.lineCap='round'
 const path=(d,f=paper,w=3,s=ink)=>{
  const p=new Path2D(d)
  if(f){c.fillStyle=f;c.fill(p)}
  c.strokeStyle=s;c.lineWidth=w;c.stroke(p)
 }
 const oval=(x,y,a,b,f=paper)=>path('M'+(x-a)+' '+y+'a'+a+' '+b+' 0 1 0 '+2*a+' 0a'+a+' '+b+' 0 1 0 '+(-2*a)+' 0',f)
 const at=(x,y,r,fn)=>{c.save();c.translate(x,y);c.rotate(r);fn();c.restore()}
 const rnd=i=>Math.sin(i*71.23)*.5+.5
 const steam=()=>{for(let i=0;i<3;i++)at(185+i*55,54-15*t,0,()=>path('M0 0q-10 -9 0 -17t0 -15',null,3))}
 oval(241,222,169,12,ink)
 if(n===64||n===65){
  for(let i=0;i<3;i++)at(240,68+i*54,-.13+i*.07,()=>{
   if(n===64){
    path('M-155 0q38 -21 78 -4t78 0t78 0t78 0v37q-39 -16 -78 0t-78 0t-78 0t-78 4Z',ink)
    for(let j of [6,20])path('M-151 '+j+'q37 -18 74 -2t78 0t78 0t72 0',null,5,paper)
   }else{
    path('M-125 -19Q0 8 125 -19C164 -24 164 25 125 29Q0 56 -125 29C-164 25 -164 -24 -125 -19Z')
    path('M-132 15Q0 47 132 15',null,8)
    for(let j=-10;j<=10;j++)path('M'+j*12+' '+(13-j*j*.12)+'l6 9',null,2)
   }
  })
 }else if(n===66){
  for(let i of [0,1])at(163+i*151,132,i?.27:-.23,()=>{
   path('M-8 -82l-9 -28 22 20 18 -16 -11 28C10 -54 92 -60 92 21Q90 92 0 94Q-94 92 -92 21C-92 -60 -10 -54 -8 -82Z')
   for(let j=-3;j<=3;j++)path('M0 -71 C'+j*12+' -28 '+j*51+' 43 0 94',null,3)
  })
 }else if(n===1||n===2||n===3){
  if(n!==3)path('M353 108L449 50Q473 47 464 69L373 142Z',ink)
  path('M68 120Q'+(n===3?'78 235':'79 212')+' 240 225Q401 218 412 120Z',ink)
  oval(240,120,172,65);oval(240,120,159,54,n===3?paper:ink)
  if(n===3){
   for(let i=0;i<4;i++)oval(239,124,118-i*16,36-i*6)
   at(220+45*Math.sin(t*13),131,.64,()=>{
    for(let j=1;j<=3;j++)path('M0 -78C'+j*24+' 23 '+(-j*24)+' 23 0 -78Z',null)
    path('M0 -78V-154',null,14)
   })
  }else for(let i=0;i<66;i++){
   let a=i*2.4,r=Math.sqrt(i/66)
   at(240+137*r*Math.sin(a+t),120+41*r*Math.cos(a+t),a,()=>path(n===1?'M-13 1Q-13 -12 -4 -9Q5 -16 11 -3L7 9L-6 8Z':'M-19 -5Q0 13 19 -5Q0 23 -19 -5Z',paper,1.5))
  }
  if(n!==3)steam()
 }else{
  path('M52 160L91 216Q96 225 113 225H367Q385 225 390 216L428 160Z',ink)
  path('M82 180L102 211H376L399 180',null,3,paper)
  for(let i of [0,1])at(i?406:74,129,i?0:Math.PI,()=>path('M-20 -15H45Q66 0 45 15H-20Z'))
  path('M55 179Q38 179 50 159L115 67Q120 60 137 60H343Q360 60 365 67L430 159Q442 179 425 179Z')
  path('M70 166L132 72H348L410 166Z',ink)
  if(n===5){
   path('M52 171L126 58H354L428 171L422 197L357 191L276 201L153 189L58 198Z')
   path('M55 171L153 167L121 153L244 160L307 111L281 157L420 170M112 124L177 84L156 121L224 96M337 73L368 139L324 117',null,2)
  }else{
   for(let i=0;i<50;i++){
    let j=Math.floor(i/10),x=240+(i%10-4.5)*(23+j*2.8),y=81+j*19+6*rnd(i)
    at(x,y-(n===0||n===4?Math.max(0,1-t*2+rnd(i)*.9)*115:0),rnd(i+9)*.64-.32,()=>{
     path('M-15 -6L-10 -13L10 -12L16 -6L14 8L-10 11L-16 5Z')
     path('M-14 -4L6 -2L14 -7M6 -2L6 8M-8 -8l2 1M0 -6l2 -1',null,2)
     if(n!==0&&i%3)path('M-14 4l6 -4 7 6 -10 5Z',ink)
     if(n>=6)path('M-12 1q10 -10 19 -3t15 -3',null,4,paper)
    })
   }
   if(n>=6)steam()
   if(n===4&&t<.95)at(132+210*t,16,0,()=>path('M-7 -16L-4 97Q-30 110 0 113T6 97L9 -16',paper,2))
  }
 }
}
for(const n of [64,65,66,11]){
 const canvas=document.createElement('canvas')
 draw(canvas,n,1)
 art[(n===11?'11':'ink'+n)+'.png']=canvas.toDataURL()
}
export function breakfast(button,n){
 const canvas=button.querySelector('canvas')
 let frame
 button.onclick=()=>{
  cancelAnimationFrame(frame)
  const start=performance.now()
  function render(){
   if(!button.isConnected)return
   const t=matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.min(1,(performance.now()-start)/2300)
   draw(canvas,n,t)
   if(t<1)frame=requestAnimationFrame(render)
  }
  render()
 }
 button.onclick()
}
