import {pasta} from "./pasta.js?v=11"
import {Vector3,OrthographicCamera,Matrix4,Euler,LatheGeometry,Vector2} from './three.js'
const ink='#103d30',paper='#f8f5e9',tau=2*Math.PI
// The body is a surface of revolution. Draw the back, contents and near wall
// separately so the lip clips the food even during its descent.
const profile=[[0,0],[85,0],[94,2],[100,8],[104,18],[110,82],[111,86],[106,87],[100,18],[92,10],[0,10]]
const shell=new LatheGeometry(profile.map(p=>new Vector2(...p)),96)
const cam=new OrthographicCamera(-240,240,150,-150,1,1500)
cam.position.set(0,315,620);cam.lookAt(0,0,0);cam.updateMatrixWorld()
const view=new Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
function project(v){v.applyMatrix4(view);return [240+240*v.x,179-150*v.y]}
const point=(x,y,z)=>project(new Vector3(x,y,z))
const rings=profile.map((p,j)=>Array.from({length:97},(_,i)=>project(new Vector3().fromBufferAttribute(shell.attributes.position,i*profile.length+j))))
const half=(i,front)=>front?rings[i].slice(72,96).concat(rings[i].slice(0,25)):rings[i].slice(24,73)
const clamp=x=>Math.min(1,Math.max(x,0))
export function paint(button,n){
const c=button.querySelector('canvas'),ctx=c.getContext('2d')
c.width=960;c.height=540;ctx.scale(2,2);ctx.lineJoin='round';ctx.lineCap='round'
const stamp=document.createElement('canvas');stamp.width=stamp.height=5
const pen=stamp.getContext('2d');pen.fillStyle=paper;pen.fillRect(0,0,5,5);pen.fillStyle=ink;pen.beginPath();pen.arc(2,2,1,0,tau);pen.fill()
const dots=ctx.createPattern(stamp,'repeat')
function finish(fill,width,color=ink){if(fill){ctx.fillStyle=fill;ctx.fill()}if(width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}}
function path(points,fill=paper,width=2,col=ink){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));if(fill)ctx.closePath();finish(fill,width,col)}
function oval(x,y,w,h,f=paper,b=2,col=ink){ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,tau);finish(f,b,col)}
function arc(i,front=true,b=2,col=ink){path(half(i,front),null,b,col)}
function surface(a,b,f){path([...half(a,true),...half(b,true).reverse()],f,1)}
const food=(n===1?Array.from({length:44},(_,j)=>[Math.sin(j*2.4)*Math.sqrt(j)*12,Math.cos(j*2.4)*Math.sqrt(j)*12,8+j%5]):[[-54,-44,31],[0,-62,34],[52,-39,32],[-23,-12,33],[29,1,36],[-62,13,30],[-20,42,35],[26,54,32],[67,19,29]]).sort((a,b)=>a[1]-b[1])
function chunk(x,y,z,w,spin,j,fall){
const mat=new Matrix4().makeRotationFromEuler(new Euler(fall*1.4,spin,fall*.8)).setPosition(x,y,z)
const pts=[]
for(let k=0;k<8;k++){
const a=(k&1?1:-1),b=(k&2?1:-1),d=(k&4?1:-1)
pts.push(project(new Vector3(a*w*(.48+.05*Math.sin(j+k)),b*w*.46,d*w*.44).applyMatrix4(mat)))}
const faces=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]]
faces.forEach((ids,id)=>{
const p=ids.map(i=>pts[i]),[a,b,d]=p
if((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])<0)return
const tone=id===3?paper:id===1||id===4?dots:ink
path(p,tone,w>15?2.3:1.2)
if(w>15){
const at=(u,v)=>p[0].map((a,i)=>a+(p[1][i]-a)*u+(p[3][i]-a)*v)
for(let m=0;m<3;m++)path([at(.14,.24+m*.18),at(.38,.29+m*.18),at(.65+.15*Math.sin(j+m),.2+m*.18)],null,1.2,tone===ink?paper:ink)
}
})
}
function pour(t,level){
const age=t-.48,duration=2.25,flight=.39
const mouth=310,top=42
const hit=mouth-76,base=level-9
const elapsed=age-flight
if(elapsed>=0&&elapsed<duration+.65){
 ctx.save()
 ctx.beginPath();ctx.ellipse(240,level,100,44,0,0,tau);ctx.clip()
 for(let k=0;k<5;k++){
  const a=(elapsed-k*.14)% .7
  if(a<=0||elapsed-a>duration)continue
  const r=5+90*a
  oval(hit,base,r,r*.37,null,2.3*(1-a),paper)
 }
 ctx.restore()
 if(elapsed<duration)oval(hit,base,10+2*Math.sin(36*t),3.8,paper,1)
 for(let k=0;k<9;k++){
  const h=.27+.09*Math.sin(k*31),a=(elapsed-k*.049)%h
  if(a<=0||elapsed-a>duration)continue
  const u=a/h,x=hit+(k%2?1:-1)*(7+u*(12+k*2)),y=base-4*u*(1-u)*(8+k*2)
  oval(x,y,1.6,2.4,paper,1.1)
 }
}
// Each slice of the stream reflects the flow at its release time.
const a=clamp((age-duration)/flight),b=clamp(age/flight)
if(b>a){
 const left=[],right=[],light=[]
 for(let j=0;j<=42;j++){
  const u=a+(b-a)*j/42,release=age-u*flight
  const flow=Math.max(0,Math.min(1,release*6,(duration-release)*4))
  const x=mouth-76*u+u*1.4*Math.sin(13*release),y=top+u*17+u*u*(base-top-17)
  const w=(2+5*flow+.45*Math.sin(release*23))/Math.sqrt(1+2*u)
  left.push([x-w,y-w*(1-u)]);right.push([x+w,y+w*(1-u)]);light.push([x+w*.48,y+w*.48*(1-u)])
 }
 path(left.concat(right.reverse()),ink,1)
 path(light.slice(2,-2),null,1.25,paper)
}
const travel=1-clamp(t/.45)+clamp((age-duration)/.58)
if(travel<1){
 ctx.save();ctx.translate(mouth+180*travel*travel,top-55*travel);ctx.rotate(-.28+travel*.64)
 ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(54,-11);ctx.bezierCurveTo(82,-12,75,-33,107,-34);ctx.lineTo(230,-34);ctx.lineTo(230,34);ctx.lineTo(107,34);ctx.bezierCurveTo(75,33,82,12,54,11);ctx.lineTo(0,10);ctx.closePath();finish(ink,2)
 path([[9,-5],[55,-6],[69,-9]],null,2,paper)
 path([[89,19],[106,26],[126,26]],null,2,paper)
 path([[126,-33],[183,-33],[183,33],[126,33]],dots,2)
 path([[1,-12],[10,-12],[10,12],[1,12]],ink,2)
 path([[8,-10],[8,10]],null,1.4,paper)
 oval(0,0,4,12,ink,1.6);oval(0,0,2.5,9,ink,1,paper)
 ctx.restore()
}
}

const noodles=n===5?pasta(ctx,point,ink,paper,dots):null
function render(t){
ctx.clearRect(0,0,480,270)
const hot=n!==3
if(hot){
oval(240,216,123,45,ink,0);oval(240,214,114,41,paper,1);oval(240,214,104,37,ink,0)
// Only the near jets are visible. Project them in depth order.
const jets=Array.from({length:11},(_,j)=>({x:17*j-85,j})).sort((a,b)=>Math.abs(b.x)-Math.abs(a.x))
for(const {x:offset,j} of jets){
const x=240+offset,y=212+33*Math.sqrt(1-(offset/94)**2)
const h=(n===0?25:19)+3*Math.sin(j*7+t*10),lean=2*Math.sin(t*6+j)
ctx.beginPath();ctx.moveTo(x,y)
ctx.bezierCurveTo(x-11,y-6,x-3,y-h*.64,x+lean,y-h)
ctx.bezierCurveTo(x+3,y-h*.64,x+11,y-6,x,y)
finish(paper,1.2)
path([[x,y-3],[x-2.5,y-7],[x+lean*.4,y-h*.54],[x+2.5,y-7]],ink,0)
}
}else oval(240,193,125,38,dots,0)
for(const sign of [-1,1]){
const x=240+sign*121
oval(x,117,32,15,ink);oval(x,113,32,14,paper);oval(x,114,22,8,ink);oval(x,116,18,5,paper,0)
}
path(rings[6],ink,3);path(rings[7],dots,2)
path([...half(7,false),...half(9,false).reverse()],dots,1)
path(rings[9],paper,2)
if(n>=2){
const fill=n===2?clamp((t-.87)/2.25):1
const y=point(0,19+36*fill,0)[1]
if(n===2){
 oval(240,y,94+8*fill,42+4*fill,dots)
 for(let j=0;j<55;j++){
 const x=240+Math.sin(j*2.4)*Math.sqrt(j)*11,z=y+Math.cos(j*2.4)*Math.sqrt(j)*5
 path([[x-5,z],[x-3,z-5],[x+5,z-3],[x+4,z+3]],j%3?paper:ink,1.5)
 }
}
ctx.save()
if(n===2){
 const r=130*Math.sqrt(clamp((t-.87)/1.05))
 ctx.beginPath();ctx.ellipse(234,y-9,r,r*.51,0,0,tau);ctx.clip()
}
oval(240,y,94+8*fill,42+4*fill,ink)
for(let j=0;j<35;j++){
const x=240+Math.sin(j*24)*Math.sqrt(j)*16,z=y+Math.cos(j*24)*Math.sqrt(j)*7
oval(x,z,2+j%5,1+j%3,ink,1.6,paper)
}
ctx.restore()
}
if(n===2)pour(t,point(0,19+36*clamp((t-.87)/2.25),0)[1])
if(n>=4){
const y=point(0,55,0)[1]
ctx.save();ctx.beginPath();ctx.ellipse(240,y,101,45,0,0,tau);ctx.clip()
for(let j=0;j<(n===5?55:96);j++){
const x=240+Math.sin(j*2.4)*Math.sqrt(j)*10,z=y+Math.cos(j*2.4)*Math.sqrt(j)*4.6
ctx.save();ctx.translate(x,z);ctx.rotate(Math.sin(4*j)*.81)
path([[-16,0],[-5,-5],[15,-3],[5,3],[-9,4]],j%2?dots:ink,1.4,paper)
path([[-8,0],[8,-2]],null,1,paper)
ctx.restore()
}
ctx.restore()
}
if(noodles)noodles(t)
const start=n===2?3.55:0
for(let j=0;n<4&&j<food.length;j++){
const [x,z,w]=food[j],local=n===3?3:t-start-(n===1?j*.037:j*.16)
if(local<0)continue
const dt=local-.49,fall=1-clamp(local/.49)
const bounce=dt>0&&dt<.23?10*4*(dt/.23)*(1-dt/.23):0
const y=(n>=2?42:10)+w*.46+218*(1-Math.pow(1-fall,2))+bounce
chunk(x+fall*22,y,z,w,j*1.73+fall*2,j,fall)
}
// A single opaque silhouette masks the burner and clips the engraved shading.
ctx.save()
ctx.beginPath()
half(6,true).forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
ctx.lineTo(343,167)
ctx.bezierCurveTo(339,197,295,219,240,219)
ctx.bezierCurveTo(185,219,141,197,137,167)
ctx.closePath()
ctx.fillStyle=dots;ctx.fill()
ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.stroke()
ctx.clip()
ctx.beginPath()
ctx.moveTo(125,154)
ctx.bezierCurveTo(150,229,330,229,355,154)
ctx.lineTo(355,235);ctx.lineTo(125,235);ctx.closePath()
finish(ink,0)
arc(5,true,2,ink)
ctx.restore()
if(n===3){
const dy=-125*(1-clamp(t/.85))**2
oval(240,102+dy,114,53,ink);oval(240,96+dy,111,51,paper);oval(240,93+dy,103,47,dots);oval(240,86+dy,88,40,paper);oval(240,83+dy,77,34,paper)
oval(240,82+dy,24,10,ink);oval(240,72+dy,13,12,ink);oval(240,62+dy,24,11,ink);oval(240,58+dy,21,9,paper);oval(240,58+dy,15,6,dots,1)
}
if(t>(n===5?3.2:n===2?3.2:n===3?.85:1.65)||n===4)for(let j=0;j<3;j++){
const x=192+j*46,y=(n===3?(j===1?43:54):71)+7*Math.sin(t*3+j)
ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x-17,y-16,x+16,y-22,x+4,y-39);finish(null,2)
}
}
let id,last=-100,origin
function run(now){
if(!button.isConnected||!button.closest('dialog')?.open)return
if(now-last>48){render((now-origin)/1000);last=now}
id=requestAnimationFrame(run)
}
function replay(){cancelAnimationFrame(id);origin=performance.now();last=-100;if(matchMedia('(prefers-reduced-motion:reduce)').matches)render(6);else run(origin)}
button.onclick=replay;replay()
}
