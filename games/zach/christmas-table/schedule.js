// Dec 23–24 use local clock times. Dec 25 uses minutes relative to serving.
const days=[
 [
 ['10:00 AM','Start the ragù',0,'Brown the chuck and build the sauce. Braise at 300°F for 3–4 hours. Set a reminder to turn the beef after 90 minutes.'],
 ['11:00 AM','Make the pappardelle',1,'Mix, knead and rest the dough for 30 minutes. Roll and cut the ribbons. Freeze loose nests on a tray, then bag once firm.'],
 ['2:00 PM','Check the beef',0,'When fork-tender, shred and return to the sauce. Divide into shallow containers and refrigerate promptly. Give tough beef more time.'],
 ['3:00 PM','Roast extra garlic',3,'Oven 1 · 400°F for 35–45 minutes. Roast two heads for burrata plus enough for six Wellington cloves. Separate, cover and refrigerate promptly.'],
 ['3:10 PM','Bake the croutons',4,'Oven 2 · 375°F for 12–16 minutes. Cool completely and store airtight.'],
 ['4:00 PM','Reduce the wine and stock',8,'Strain the sauce base and refrigerate promptly. Save the cold finishing butter for Christmas Day.'],
 ['6:00 PM','Mix the focaccia',2,'Rest 20 minutes. Fold at 6:20, 6:40 and 7:00. Cover and refrigerate after the last fold for a 14-hour cold rise.']
 ],
 [
 ['9:00 AM','Pan the focaccia',2,'Oil the pan. Rest 30 minutes, stretch to the corners and let rise until bubbly, 2–3 hours total.'],
 ['9:15 AM','Make the Wellington filling',5,'Cook the shallots, mushrooms and reserved garlic until dry. Spread thinly and refrigerate. Leave the beef and pastry for tomorrow.'],
 ['10:20 AM','Prep tomorrow’s crostini',7,'Simmer cranberry-orange compote for 10–15 minutes. Whip the cheeses. Refrigerate separately. Leave the baguette whole.'],
 ['11:00 AM','Dimple and bake',2,'Heat to 450°F. When the dough is jiggly, dimple, add rosemary and bake 22–28 minutes. Cool on a rack before wrapping.'],
 ['12:30 PM','Prep the Caesar',4,'Whisk the dressing. Wash and dry the romaine. Refrigerate separately so the leaves stay crisp.'],
 ['1:15 PM','Blanch tomorrow’s beans',9,'Boil 2–3 minutes, plunge into ice water, drain, dry and refrigerate. Toast pine nuts separately and cool before storing.'],
 ['2:15 PM','Before leaving',null,'Turn off both ovens and the stove. Check that the pasta is frozen and the ragù, garlic, filling and salad are refrigerated.'],
 ['2:30–6:30 PM','Leave for church',null,'No kitchen tasks until you get home.'],
 ['6:30 PM','Reheat the ragù',0,'Skim the fat. Add a splash of stock and stir over heat to 165°F. Start a large pot of salted water and heat an oven to 350°F.'],
 ['6:40 PM','Serve the burrata',3,'Warm focaccia for 8 minutes. Spread the garlic, tear the burrata and finish with basil, oil and glaze.'],
 ['6:50 PM','Toss the Caesar',4,'Dress the romaine and add croutons and shaved cheese just before serving.'],
 ['6:55 PM','Finish the pasta',1,'Once the ragù is hot and the water boils, cook the frozen ribbons for 3–5 minutes. Reserve pasta water, toss with ragù and serve.'],
 ['8:00 PM','Assemble the strata',11,'Dry the bread at 300°F while you brown the sausage and soften the onion. Mix the custard and layer in a buttered 9×9-inch metal pan. Reserve one slice of bacon.'],
 ['8:45 PM','Chill overnight',11,'Cover the strata with foil. Refrigerate it and the reserved bacon separately. Advance to Bake covered for tomorrow.']
 ],
 [
 ['6:40 AM','Preheat for breakfast',11,'Heat one oven to 350°F. Leave the strata in the fridge until the oven is ready.'],
 ['6:55 AM','Bake covered',11,'Bake on the center rack for 25 minutes with the foil on.'],
 ['7:20 AM','Add the last slice of bacon',11,'Uncover, scatter the chopped bacon on top and bake 20–30 minutes more.'],
 ['7:40 AM','Check the center',11,'Once it reaches 160°F, rest for 10 minutes. Aim to serve at 8 AM.'],
 [-300,'Prep the pear salad',10,'Candy the pecans and cool on parchment. Whisk the vinaigrette and refrigerate. Save the pears and greens for the last minute.'],
 [-270,'Grate the cheeses',6,'Grate Gruyère and Parmesan. Cover and refrigerate. Butter the gratin dish. Leave the potatoes whole.'],
 [-235,'Sear the filets',5,'Pat dry, season and sear in batches. Brush with Dijon and refrigerate until cold.'],
 [-185,'Roll in prosciutto',5,'Spread the cold filling over prosciutto, roll around each cold filet and chill for 20 minutes.'],
 [-150,'Seal the pastry',5,'Remove all plastic, wrap and seal each parcel. Refrigerate seam down for at least 25 minutes, until ready to bake.'],
 [-120,'Assemble the gratin',6,'Oven 1 · Preheat to 375°F. Slice potatoes, simmer the garlic cream and build three layers.'],
 [-100,'Bake covered',6,'Oven 1 · 375°F. Cover with foil and set a 50-minute timer.'],
 [-80,'Toast the baguette',7,'Oven 1 · Use the second rack for 8–12 minutes at 375°F. Let the slices cool slightly.'],
 [-65,'Serve the crostini',7,'Top the toasts with whipped cheese and compote. Preheat oven 2 to 425°F for the Wellingtons.'],
 [-50,'Uncover the gratin',6,'Oven 1 · Bake uncovered 20–30 minutes more, until golden and knife-tender.'],
 [-48,'Bake the Wellingtons',5,'Oven 2 · Egg-wash, score and vent. Bake at 425°F. Allow 25–40 minutes or longer, plus 8 minutes to rest.'],
 [-28,'Check each filet',5,'Check the centers individually. Move each parcel to a rack when golden and 145°F inside. Rest 8 minutes. Adjust serving time if needed.'],
 [-25,'Check the potatoes',6,'Take out when tender, tent loosely and rest at least 15 minutes.'],
 [-18,'Warm the reduction',8,'Reheat the strained base. Have the cold butter cubed and ready.'],
 [-12,'Finish the beans',9,'Brown the butter and toss the beans for 3–4 minutes. Finish with toasted pine nuts and lemon.'],
 [-8,'Whisk in the butter',8,'While the beef rests, take the sauce off heat. Whisk in cold butter one cube at a time. Keep warm without boiling.'],
 [-4,'Slice the pears and toss',10,'Dress the arugula and pears lightly. Add pomegranate and candied pecans. Leave nuts off the toddler’s plate.'],
 [0,'Dinner is served',5,'After resting, split one Wellington for the kids. Spoon sauce beside the pastry and bring the sides to the table.']
 ]
]
const key='christmas-schedule-1'
const state={time:'17:00',checks:{}}
try{Object.assign(state,JSON.parse(localStorage[key]||'{}'))}catch{}
const save=()=>{try{localStorage[key]=JSON.stringify(state)}catch{}}
function clock(offset){
 if(typeof offset==='string')return offset
 const [h,m]=state.time.split(':').map(Number),minutes=h*60+m+offset
 return (Math.floor(minutes/60)%12||12)+':'+String(minutes%60).padStart(2,'0')+(minutes<720?' AM':' PM')
}
export function schedule({body,show,meals,openRecipe,selectDish}){
 const today=new Date()
 let day=state.day??(today.getMonth()===11?Math.min(2,Math.max(0,today.getDate()-23)):0)
 function render(){
 const list=days[day],keyFor=i=>day===2?(i<4?'breakfast-'+i:'2-'+(i-4)):day+'-'+i

 show('Cooking schedule','<section class="plan"><button id="toIndex">← Recipe index</button><h1>Cooking schedule</h1><div class="switcher">'+['Dec 23','Dec 24','Dec 25'].map((date,i)=>'<button aria-pressed="'+(i===day)+'">'+date+'</button>').join('')+'</div><div class="line"><h3>'+['Make ahead','Christmas Eve','Christmas Day'][day]+'</h3><b id="planCount"></b></div>'+
 (day===2?'<label class="serveAt">Serve dinner at <input type="time" min="05:00" value="'+state.time+'"></label><p>Breakfast at 8 AM · fixed<br>Oven 1 · Gratin and crostini<br>Oven 2 · Wellingtons</p>':'<p>'+['Start the braise first. Make pasta while the beef cooks.','Aim for dinner around 7 PM. Nothing needs tending during church.'][day]+'</p>')+
 list.map(([time,title,id,note],i)=>'<section class="task"><small>'+(day===2?clock(time):time)+'</small><label><input type="checkbox" '+(state.checks[keyFor(i)]?'checked':'')+'><b>'+title+'</b></label><p>'+note+'</p>'+(id==null?'':'<button data-recipe="'+id+'">'+meals[id][2]+' →</button>')+'</section>').join('')+'</section>')
 const count=()=>body.querySelector('#planCount').textContent=list.filter((_,i)=>state.checks[keyFor(i)]).length+' / '+list.length
 count()
 body.querySelector('#toIndex').onclick=()=>document.querySelector('#menu').click()
 body.querySelectorAll('.switcher button').forEach((b,i)=>b.onclick=()=>{state.day=day=i;save();render()})
 body.querySelectorAll('.task input').forEach((b,i)=>b.onchange=()=>{state.checks[keyFor(i)]=b.checked;save();count()})
 body.querySelectorAll('[data-recipe]').forEach(b=>b.onclick=()=>{let i=+b.dataset.recipe;selectDish(i);openRecipe(i)})
 if(day===2){
 const input=body.querySelector('input[type=time]')
 input.onchange=()=>{
 if(!input.value||!input.validity.valid){input.value=state.time;return}
 state.time=input.value;save()
 body.querySelectorAll('.task small').forEach((el,i)=>el.textContent=clock(list[i][0]))
 }
 }
 }
 render()
}
