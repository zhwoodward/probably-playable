// All trajectories use elapsed time. Seeded variations stay put during replay.
const {sin,cos,PI,abs}=Math
function rand(i){const a=sin(34+i*103.1)*3245;return a-Math.floor(a)}
function times(n,fn){for(let j=0;j<n;j++)fn(j)}
export function sequence(id,t,h){
 const {c,point,ink:I,cream:P,dots:D,oval:o,box:b,curve:q,line:l,local,steam,stream,pot,bubbles,progress:p,ease:e,board,plate}=h
 const fall=(a,d=.56)=>320*(1-p(a,d)**2)
 const poly=(pts,f=P,w=2.6)=>l(pts,w,I,f)
 function dust(x,y,w,h,n,start,duration,size,source=x){
  times(n,j=>{
   const k=rand(j),u=p(start+duration*rand(j+349),.55)
   if(!u)return
   if(n>300&&u===1&&j%10)return
   const r=size*(.35+rand(120+j))
   o(source+(x-source)*u*u+(k-.5)*w*u,y+rand(j+110)*h-280*(1-u*u),r,r,I,0)
  })
 }
 if(id==='knead'){
  const mix=p(3.2,3.3),a=e(.7,.6),rise=e(1.6,.5),f=e(2.9,.6)
  o(242,188,168,39,I)
  q([[71,184],[117,152,137,101,181,97],[224,87,307,86,333,118],[361,137,397,160,409,184],[382,233,117,239,71,184]],D)
  dust(240,214,371,20,75,-2,0,1.4)
  o(240,137,99,37,I)
  const y=129-95*(1-p(.83,.73)**2)
  if(!a){o(240,45,51,33,P);if(t>.4)l([[239,12],[232,26],[245,33],[239,44]])}
  else if(rise<1)for(const s of [-1,1])local(240+s*(74*a),43-118*rise,s*a*.86,()=>{
   c.scale(s,1);q([[0,-33],[70,-41,85,33,0,33],[-5,23],[4,11],[-4,3],[5,-9],[-4,-17],[0,-33]])
   q([[16,26],[37,28,49,12,49,6]],null,2)
  })
  if(t>.83){
   if(t<1.56)q([[235,49],[241,65,226,y,240,y],[253,y,239,58,245,49]],P,1.4)
   o(240,y,22+65*e(1.56,.44),22+9*e(1.56,.4),P)
   const cx=240+mix*35*sin(t*6);o(cx,y-1,19+10*mix,18-7*mix,I);o(cx-7,y-9,6,3,P,0)
  }
  if(f){
   const u=t*6,x=240+47*sin(u),z=130+18*cos(u)-220*(1-f)-220*p(6.4,.55)
   local(240,131,0,()=>{c.scale(1,.36);times(3,j=>local(0,0,u+j*2.094,()=>q([[-63,0],[-58,-37,-19,-53,7,-46]],null,3)))})
   local(x,z,.5,()=>{
    b(-5,-148,10,114,5,D);b(-14,-44,28,15,5)
    times(4,j=>l([[-12+8*j,-32],[-12+8*j,0]],4))
   })
  }
  q([[71,184],[118,180,123,143,146,137],[174,179,307,180,335,137],[372,150,379,179,409,184],[390,234,102,240,71,184]],P,2)
  dust(241,183,223,20,75,-2,0,1.3)
  if(t>6.6)local(240,150,0,()=>{const g=e(6.6,.85);c.scale(g,g);q([[-98,8],[-92,-72,91,-65,98,3],[105,67,-103,74,-98,8]],D);q([[-71,0],[-38,-43,5,3,45,-32]],null,2)})
  return true
 }
 if(id==='fold'){
  const mix=p(5.27,2.53),tilt=1-p(4.75,.52),u=mix*20
  b(77,230,314,20,10,I);b(78,224,310,17,8)
  q([[314,230],[339,172,331,94,332,68],[373,68],[363,131,380,202,388,230],[314,230]],D)
  b(348,91,13,106,6,I)
  q([[90,133],[105,265,301,265,318,133]],D)
  o(204,130,115,49,I);o(204,130,109,44,D)
  // A fixed floor lies behind the near lip. Volume accumulates only
  // after impact. The granular stream meets the rising surface sooner.
  const wet=p(3.38,1.35),fill=p(.58,1.17),peak=165-60*fill,spread=(96+9*wet)*Math.sqrt(fill)
  // The bowl is a spherical cap. Project each horizontal section through
  // the same Three camera as the pan, with its origin at the bowl floor.
  const project=(x,y,z)=>{
   const [sx,sy]=point(x,y,z*.84)
   return [sx-36,sy+31]
  }
  const level=48*wet
  const radius=Math.sqrt(level*(224-level))
  const circle=(x,y,z,r,start=0,end=2*PI)=>Array.from({length:73},(_,i)=>{
   const a=start+(end-start)*i/72
   return project(x+r*cos(a),y,z+r*sin(a))
  })
  if(wet){
   c.save()
   c.beginPath();c.ellipse(204,130,109,44,0,0,2*PI);c.clip()
   const water=circle(0,level,0,radius)
   poly(water,P,1.8)
   c.restore()
  }
  if(fill&&wet<1){
   c.save()
   c.beginPath();c.ellipse(204,130,109,44,0,0,2*PI);c.clip()
   // The near shoreline travels up the mound, leaving its peak dry last.
   if(wet){
    const shoreline=185-42*wet
    c.beginPath();c.rect(0,0,480,shoreline);c.clip()
   }
   local(198,165,0,()=>{
    c.scale(spread/96*(1-wet**3),fill*(1-.63*wet))
    q([[-96,0],[-77,-9,-46,-24,-23,-48],[-9,-62,4,-64,19,-54],[41,-39,51,-20,96,0],[80,27,-76,27,-96,0]],P,2)
    times(94,j=>{
     const x=rand(j)*150-75,y=rand(j+104)*43-34
     if(y>abs(x)*.55-39)o(x,y,rand(j)*1.3+.35,.9,I,0)
    })
   })
   c.restore()
  }
  times(740,j=>{
   const flight=(t-1.17*rand(j+9))/.58
   if(flight<0||flight>1)return
   const y=-14+179*flight**2
   if(y>peak+3)return
   const x=86+112*flight+(rand(j+800)-.5)*(19+9*flight)
   o(x,y,1+rand(j)*1.4,1.8,I,0)
  })
  if(t>.58&&t<1.8)times(36,j=>{
   const v=((t-.58)*3+rand(j))%1
   o(198+(j%2?1:-1)*v*32,peak+18*v-30*v*(1-v),1.4,1.3,I,0)
  })
  if(wet<.67){
  dust(176,120,43,18,67,1.83,.38,1.65,88)
  dust(221,119,49,19,74,2.28,.36,1.35,69)
  }
  const impact=Math.min(133+38*wet,185-level*.877)
  local(400,0,0,()=>{c.scale(-1,1);stream(P,impact,3.04)})
  // Planetary drive. Evaluate the dough and hook in the same coordinates,
  // so the submerged arc stays hidden as the dough folds over it.
  const orbit=u*.49,phase=u+1.1
  const shaftX=54*tilt+13*cos(orbit),shaftZ=13*sin(orbit)
  const strength=e(5.27,.85)
  function surface(x,z){
   const dx=x-shaftX,dz=z-shaftZ
   const r=Math.hypot(dx,dz)
   return level+strength*(14*Math.exp(-((r-41)**2)/540)*(1+.47*cos(Math.atan2(dz,dx)-phase)) - 12*Math.exp(-r*r/390))
  }
  if(mix){
   c.save();c.beginPath();c.ellipse(204,130,109,44,0,0,2*PI);c.clip()
   for(let j=0;j<5;j++){
    const path=Array.from({length:55},(_,k)=>{
     const a=phase+j*1.257+k*.034,r=17+k*.92+4*sin(a*3+u)
     const x=shaftX+r*cos(a),z=shaftZ+r*sin(a)
     return project(x,surface(x,z),z)
    })
    l(path,2*strength)
   }
   c.restore()
  }
  const hook=[]
  for(let i=0;i<=100;i++){
   const f=i/100,bend=Math.max(0,(f-.29)/.71)
   const angle=phase+2.6*bend,r=36*sin(2.9*bend)
   const x=shaftX+r*cos(angle),z=shaftZ+r*sin(angle)
   const y=130+41*tilt-113*f
   if(y<surface(x,z))break
   hook.push(project(x,y,z))
  }
  const [hx,hy]=hook.at(-1)
  if(!tilt)o(hx,hy,14,5,D,1.4)
  l(hook,14);l(hook,8,P)
  if(!tilt)q([[hx-14,hy],[hx-9,hy+7,hx+10,hy+6,hx+14,hy]],P,2)
  local(350+55*tilt,64+20*tilt,tilt*.12,()=>{
   b(-171,-12,54,31,12,I)
   b(-216,-49,253,61,30);b(-214,-27,249,16,7,I)
   b(-224,-38,25,37,9,D);o(-213,-20,7,8,I)
   l([[-73,-19],[-20,-19]],2,P);o(-37,-19,5,5,P,0)
   times(5,j=>l([[-105+j*6,-40],[-108+j*6,-31]],2))
  })
  q([[89,130],[90,195,318,195,319,130],[302,265,108,265,89,130]],P,3)
  q([[110,167],[120,195,139,220,176,221],[135,209,139,181,136,180],[110,167]],I,0)
  q([[89,130],[90,194,318,194,319,130]],null,5)
  return true
 }
 if(id==='garlic'){
  plate()
  for(const s of [-1,1])local(240+s*74,153,s*.14,()=>{
   o(0,41,69,18,I)
   for(const j of [-2,2,-1,1,0])local(j*20,0,-j*.21,()=>{
    q([[0,-50],[4,-25,42,-17,25,24],[19,50,-22,51,-27,22],[-37,-12,-9,-19,0,-50]],j===-2?D:P)
    for(let k=0;k<3;k++)q([[-4,-27],[-17-k*5,-6,-27+k*4,21,-9,37]],null,1)
   })
   const a=e(.5,.7)
   if(a<1)local(15*a,-110*a,.7*a,()=>q([[-47,-30],[-10,-49,-11,-61,-12,-93],[3,-96],[1,-55,16,-55,47,-34],[-47,-30]]))
   if(a){
    o(0,-33,51,24,D)
    const cloves=[[-27,-40,-.5,1],[-7,-46,.1,.9],[15,-46,.4,.82],[34,-36,.9,.94],[-34,-29,-.3,.77],[-16,-22,.35,1.08],[9,-21,-.32,1],[26,-26,-.5,.7],[3,-34,-.2,1.09]]
    for(const [x,y,r,g] of cloves)local(x,y,r,()=>{
     c.scale(g,g*.7)
     q([[-12,4],[-14,-1,-7,-10,9,-11],[16,0,10,12,-4,10],[-9,10,-11,7,-12,4]],P,1.8)
     if(t>3)q([[-8,5],[-4,-5,2,-6,7,-7],[5,3,1,7,-8,5]],I,0)
    })
   }
  })
  for(let j=0;j<2;j++)local(j?75:-75,-31,0,()=>stream(D,147,1.25+j*1.6))
  if(t>4.6)steam(78)
  return true
 }
 // Rotate world coordinates before projecting through the shared Three camera.
 function view(a,offset){
  return (x,y,z)=>{const [u,v]=point(x*cos(a)-z*sin(a),y,z*cos(a)+x*sin(a));return [u,v+offset]}
 }
 if(['proof','focaccia','layer','gratin'].includes(id)){
  const V=view(.35,11),bread=id==='proof'||id==='focaccia',bake=id==='gratin'
  const rect=(y,w=153,d=90)=>[V(-w,y,-d),V(w,y,-d),V(w,y,d),V(-w,y,d)]
  const top=rect(45),base=rect(-8,147,85)
  poly(rect(-11,146,84),I)
  poly(top,D);poly(rect(0,141,79))
  if(bread){
   const r=id==='proof'?p(.2,6):1,y=9+43*r
   poly(rect(y,132+14*r,70+14*r),P)
   const edge=rect(y,132+14*r,70+14*r);poly([edge[2],edge[3],V(-135,1,73),V(135,1,73)],D)
   if(id==='proof')times(39,j=>{
    const x=(j%7-3)*37+19*rand(j)-9,z=(Math.floor(j/7)-2.5)*24+rand(j+45)*15
    const a=(4+rand(60+j)*10)*e(rand(j+80)*4,2)
    const [u,v]=V(x,y,z)
    if(a)o(u,v,a,a*.66,D,1.6)
    if(a>4)o(u-a*.22,v-a*.15,a*.38,a*.14,P,0)
   })
   else{
    // Low ridges in relaxed dough, independent of the proof bubbles.
    const dough=(x,z)=>V(x,y+2*sin(x*.062+z*.05)+1.6*cos(z*.12-x*.02),z)
    const rim=[]
    for(let i=0;i<4;i++)times(40,k=>{
     const a=k/40,b=1-a
     const x=[-140+280*a,143,140-280*a,-143][i]
     const z=[-80,-78+156*a,80,78-156*a][i]
     rim.push(dough(x*(.94+.06*Math.min(1,12*a,12*b)),z))
    })
    poly(rim,P,1.8)
    times(12,j=>{
     const x=rand(j+51)*230-115,z=rand(j+34)*133-66
     const ridge=1-p(.48+Math.min(3,Math.max(0,Math.round((z+54)/36)))*1.14,.25)
     if(!ridge)return
     q([dough(x-10,z),[...dough(x-5,z-5),...dough(x+3,z-5),...dough(x+9,z)]],null,1.25*ridge)
    })
    // Four fingertips share the press and rebound, in a shallow hand arc.
    times(8,g=>{
     const start=.48+g*.57,press=p(start,.22)
     if(!press)return
     const depth=sin(press*PI/2)*(1-.23*e(start+.22,.23))
     const cx=([0,3,4,7].includes(g)?-1:1)*65+rand(g+331)*10-5
     const cz=-54+Math.floor(g/2)*36+rand(g+441)*7-3
     times(4,k=>{
      const j=g*4+k
      const x=cx+(k-1.5)*31+rand(j+80)*5-2
      const z=cz+[4,-5,-3,7][k]+rand(j+28)*6-3
      const [u,v]=dough(x,z)
      local(u,v,.15+(rand(g+21)-.5)*.26+(rand(j+11)-.5)*.25,()=>{
       c.scale((.82+.23*rand(j+2))*(.6+.4*depth),depth*(.86+.34*rand(j+9)))
       const mid=rand(j+250)*4-2
       q([[-13,-2],[-6,-3,-6,5,mid,5],[6,5,6,-2,13,-1]],null,3)
       if(rand(j+38)>.48)q([[-7,1],[-3,-3,4,-3,7,1]],null,2)
      })
     })
    })
    times(58,j=>{
     const [u,v]=V(rand(j)*265-132,y+2+fall(5.15+rand(j+99)*1.96),rand(j+10)*146-73)
     local(u,v,rand(j+129)*PI,()=>l([[-4,0],[3+rand(j)*4,0]],2.2))
    })
   }
  }else{
   times(3,k=>{
    const a=bake?-4:k*2.35,y=8+16*k
    times(36,j=>{
     const [x,z]=V(-123+30.5*(j%9),y+fall(a+j*.016),-54+36*Math.floor(j/9))
     o(x,z,22,12,D,1.7);o(x,z-3,22,12,P,1.6)
    })
    const r=e(a+1.28,.85)
    if(r)poly(rect(y+3,143*r,81*r),bake&&t>2?D:P,1.5)
    if(!bake&&t<a+2.45)stream(P,162-y*.87,a+.97)
    times(90,j=>{
     const [x,z]=V(rand(j+123)*259-129,y+4+fall(a+1.48+rand(j)*.26,.36),rand(j+63)*145-72)
     local(x,z,rand(j+85)*PI,()=>l([[-6,0],[6,0]],2))
    })
   })
   if(bake){
    times(56,j=>{
     const [x,z]=V(rand(j+310)*256-128,47,rand(j+54)*136-68)
     const r=e(rand(j)*5,1)*(3+rand(400+j)*9)
     if(r){o(x,z,r,r*.53,I,0);o(x+1,z-1,r*.64,r*.29,D,0)}
    })
    if(t>3)steam(65)
   }
  }
  for(const j of [1,2]){
   const k=(j+1)%4
   poly([top[j],top[k],base[k],base[j]],j===2?D:I)
  }
  l([...top,top[0]],6);l([...top,top[0]],2,P)
  return true
 }
 if(id==='wrap'||id==='seal'){
  const V=view(.58,23),ham=id==='wrap',u=p(1.75,4.3),turn=2*PI*u*u*(3-2*u),R=43
  const x=R*(turn-PI),end=PI*R
  poly([V(-189,0,-98),V(189,0,-98),V(189,0,98),V(-189,0,98)],P)
  function sheet(rows){
   for(let j=0;j<(ham?2:1);j++){
    const a=ham?-76+j*74:-80,d=ham?a+78:80
    const edge=z=>rows.map(([X,Y,m])=>V(X,Y,z+(ham?2*sin(m*.13+z):0)))
    poly([...edge(a),...edge(d).reverse()],ham?D:P,2)
    if(ham)for(const f of [9,58])l(rows.map(([X,Y,m])=>V(X,Y,a+f+6*sin(m*.05+f))),5,P)
    else for(const f of [a+6,d-6])l(edge(f),1.4)
   }
  }
  const list=fn=>Array.from({length:61},(_,j)=>fn(j/60))
  if(u<1)sheet(list(k=>[x+k*(end-x),0,x+k*(end-x)]))
  const y=R+fall(.55,.85)
  const ring=(z,r)=>list(k=>V(x+r*sin(k*PI*2),y+r*cos(k*PI*2),z))
  const hull=[...ring(-62,R-2),...ring(62,R-2)].sort((a,b)=>a[0]-b[0])
  const half=pts=>{const arr=[];for(const pt of pts){while(arr.length>1){const a=arr.at(-2),b=arr.at(-1);if((b[0]-a[0])*(pt[1]-a[1])>(pt[0]-a[0])*(b[1]-a[1]))break;arr.pop()}arr.push(pt)}return arr}
  poly([...half(hull),...half(hull.reverse())],ham?I:D)
  for(let j=0;j<10;j++){
   const a=j*.628+turn
   if(.48*cos(a)+.48*sin(a)>.2)l(list(k=>V(x+41*sin(a),y+41*cos(a),116*k-58)),2,P)
  }
  poly(ring(62,41),D);poly(ring(62,35),I)
  for(let j=-2;j<=2;j++)l(list(k=>{const a=k*44-22,b=j*10+sin(k*7+j)*2;return V(x+a*cos(turn)+b*sin(turn),y+b*cos(turn)-a*sin(turn),62)}),1.6,P)
  // Only the camera-facing arc lies in front of the filet.
  if(turn){
   const start=Math.PI-Math.atan2(.55,sin(.58)),stop=Math.min(turn,start+PI)
   if(stop>start)sheet(list(k=>{const a=start+(stop-start)*k;return [x-R*sin(a),R-R*cos(a),x-R*a]}))
   l(list(k=>V(x-R*sin(turn*k),R-R*cos(turn*k),76)),3)
   if(!ham&&t>6){
    const a=e(6,.9)
    poly(ring(79,43*a),P)
    for(const j of [0,1,2,3])poly(list(k=>{const v=PI*(j*.5+k*.55),r=43*(1-a*sin(k*PI)*.79);return V(x+r*sin(v),R+r*cos(v),78)}),P,1.7)
   }
  }
  return true
 }
 if(id==='slice'){
  const boardView=view(.49,12),V=(x,y,z)=>boardView(x-24,y,z),R=56,end=33,width=4.6,count=12
  const smooth=u=>u*u*(3-2*u)
  // Broad heel, a slightly uneven shoulder and a narrower nose.
  function radius(x){
   const u=(x+57)/90
   return R*Math.sqrt(Math.max(0,1-u*u))*(.964-.132*u+.032*cos(8*u+2)+.018*sin(13*u))
  }
  const ring=fn=>Array.from({length:56},(_,i)=>fn(cos(i*PI/28),sin(i*PI/28)))
  function hull(pts){
   pts.sort((a,b)=>a[0]-b[0]||a[1]-b[1])
   function side(list){
    const out=[]
    for(const v of list){
     while(out.length>1){
      const a=out.at(-2),b=out.at(-1)
      if((b[0]-a[0])*(v[1]-a[1])>(b[1]-a[1])*(v[0]-a[0]))break
      out.pop()
     }
     out.push(v)
    }
    return out.slice(0,-1)
   }
   return side(pts).concat(side(pts.reverse()))
  }
  // Every cross-section is sampled in the original potato's local coordinates.
  function section(x,r=radius(x)){return ring((a,b)=>V(x,R+r*a,r*b))}
  function face(fn,r){
   poly(fn(r),P,2.6)
   l([...fn(r-5),fn(r-5)[0]],1.1)
  }
  const clock=Math.max(0,(t-.24)/.63),n=Math.min(count,Math.floor(clock)),u=clock-n
  const right=end-n*width,cut=right-width
  const down=smooth(p(.24+n*.63,.265)),depth=118*(1-down)
  const boardTop=[boardView(-189,0,-91),boardView(189,0,-91),boardView(189,0,91),boardView(-189,0,91)]
  poly(boardTop.map(([x,y])=>[x,y+8]),I);poly(boardTop)

  const moving=n<count&&u>=.42,stop=moving?cut:right
  const skin=section(stop)
  for(let x=-147;x<stop;x+=3)skin.push(...section(x))
  poly(hull(skin),D)
  times(17,j=>{
   const x=-132+rand(j)*151,a=rand(j+80)*2.4-.32
   if(x<stop-6) local(...V(x,R+radius(x)*sin(a),radius(x)*cos(a)),.2+rand(j)*.42,()=>{
    o(0,0,3+rand(j)*2,2,P,0)
    q([[-4,1],[-3,-3,2,-3,4,0]],null,1.6)
    o(0,0,1.6,1,I,0)
   })
  })
  if(stop<end)face(r=>section(stop,r),radius(stop))
  // Draw the knife behind the near piece. The emerging kerf follows the blade.
  if(n<count){
   const y=depth+(n===count-1?240:118)*smooth(p(.24+n*.63+.265,.18))
   const blade=(h,z)=>V(cut-(n<count-1?width*smooth((Math.min(1,Math.max(0,(u-.72)/.28)))):0),y+h,z)
   poly([blade(0,47),blade(0,-36),blade(5,-65),blade(17,-86),blade(38,-103),blade(38,47)],D)
   l([blade(5,45),blade(5,-34),blade(10,-64),blade(20,-83)],3,P)
   poly([blade(16,43),blade(38,43),blade(39,116),blade(18,116)],I)
   for(const z of [57,80,103])o(...blade(28,z),2.1,2.1,P,0)
   if(!moving&&depth<114){
    // The near side of the cut occludes the submerged part of the blade.
    const cap=[]
    for(let x=cut;x<=right;x+=2)cap.push(...section(x))
    poly(hull(cap),D,0)

    if(n)face(r=>section(right,r),radius(right))
    const arc=[]
    times(81,j=>{
     const a=-PI/2+j*PI/80
     if(R+radius(cut)*sin(a)>=depth)arc.push(V(cut,R+radius(cut)*sin(a),radius(cut)*cos(a)))
    })
    if(arc.length>1)l(arc,3)
   }
  }
  let support=null
  for(let j=0;j<n+Number(moving);j++){
   const a=end-(j+1)*width,b=a+width
   const v=Math.min(1,Math.max(0,(clock-j-.42)/.56))
   // The heel stays on the board. Find the shallowest tilt clearing
   // the previous slice at both ends of their overlap.
   const dest=185-13*j+5*(rand(j+83)-.5)
   const drift=16*(rand(j+96)-.5)*smooth(v)
   const yaw=.32*(rand(j+28)-.5)*smooth(v)
   const xs=Array.from({length:7},(_,k)=>a+width*k/6)
   const floor=(s,c)=>Math.max(...xs.map(x=>(x-a)*s+radius(x)*c))
   let lean=0
   if(support){
    let lo=0,hi=.55
    for(let k=0;k<14;k++){
     const angle=(lo+hi)/2,s=cos(angle),c=sin(angle)
     const left=support.left,right=Math.min(support.right,dest+radius(b)*s+width*c)
     const clears=[left,right].every(x=>floor(s,c)+(x-dest)*c/s-width/s>=support.y+(x-support.x)*support.slope)
     if(clears)hi=angle
     else lo=angle
    }
    lean=hi
   }
   const span=radius(a)*cos(lean)
   support={x:dest,left:dest-span,right:dest+span,y:floor(cos(lean),sin(lean)),slope:Math.tan(lean)}
   const turn=(PI/2-lean)*v*v,cs=cos(turn),sn=sin(turn)
   const center=a+(dest-a)*smooth(v)
   const height=floor(sn,cs)+(R-floor(0,1))*(1-v*v)
   const disc=(x,r=radius(x))=>ring((m,z)=>{
    const dx=(x-a)*cs+r*m*sn
    return V(center+dx*cos(yaw)-r*z*sin(yaw),height-(x-a)*sn+r*m*cs,drift+dx*sin(yaw)+r*z*cos(yaw))
   })
   poly(hull(xs.flatMap(x=>disc(x))),D,1.5)
   if(turn>Math.atan2(sin(.49),.55))face(r=>disc(a,r),radius(a))
   else if(j>0)face(r=>disc(b,r),radius(b))
  }
  return true
 }
 if(['simmer','wine','mount'].includes(id)){
  const wine=id==='wine',m=id==='mount'
  pot(!m,m?I:wine?P:D,y=>{
   if(m){
    times(3,j=>{
     const start=.15+j*1.77,r=p(start+.56,1.56),x=191+j*49,z=y+10*sin(j*4)
     if(r&&r<1){o(x,z,12+19*r,6+8*r,P,0);o(x,z,16+21*r,8+10*r,null,1.3,P)}
     if(r<1)local(x,z-fall(start),0,()=>{
      const a=22*(1-r),w=15*(1-r*r)
      poly([[-w,-a],[w,-a],[w,1],[0,8],[-w,1]],D,1.6)
      poly([[-w,-a],[0,-a-7],[w,-a],[0,-a+7]],P,1.5)
     })
    })
    if(t>1){
     const x=240+64*sin(t*5)
     times(3,j=>local(x,y+13*cos(t*5)-240*p(5.9,.6),.59,()=>{
      b(-6,-172,12,99,5,D)
      const a=13+j*10
      for(const col of [P,I])q([[0,-73],[-a,-32,-a,5,0,5],[a,5,a,-32,0,-73]],null,col===P?4:2,col)
     }))
     if(t>6)q([[168,125],[187,102,255,101,289,110]],null,3,P)
    }
   }else{
    if(!wine&&t>.44){const r=e(.44,1.35);o(240,y,124*r,43*r,P,1.8)}
    if(wine&&t>.5)o(240,y,89*e(.5,.6),32*e(.5,.6),D)
    times(46,j=>{
     const x=240+87*sin(j*31),z=y+18*cos(j*17)-fall((wine?.75:2)+rand(j)*.67)
     local(x,z,j,()=>b(-4,-4,9,8,2,j%3?P:I,1.5))
    })
    if(!wine)dust(240,y-19,155,35,92,2.7,.8,1.3)
    if(wine&&t>1.8&&t<3.7)times(20,j=>o(240+90*sin(j),y+25*cos(j*23)-12*((t+j*.23)%1),2,2,null,1))
    const r=e(3.64,1.25)
    if(wine&&r)o(240,y,123*r,43*r,I,0)
    stream(wine?I:P,y,wine?3.3:.1)
    if(t>4){
     if(wine){bubbles(y);times(8,j=>o(164+j*21,y+17*sin(j+t),3,1.6,P,0))}
     else times(19,j=>o(240+103*sin(j),y+24*cos(j*32),1+5*((t+j*.39)%1),2,null,1.5))
     steam(74)
    }
   }
  })
  return true
 }
}
