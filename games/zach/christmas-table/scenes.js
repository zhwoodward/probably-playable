import {sequence} from './sequences.js?v=19'
import {Vector3,OrthographicCamera} from './three.js'
import {pasta} from './pasta.js?v=11'
const ink='#103d30',cream='#f8f5e9',pi=Math.PI,cl=x=>Math.min(1,Math.max(0,x))
const cam=new OrthographicCamera(-240,240,135,-135,1,1500)
cam.position.set(0,340,620);cam.lookAt(0,0,0);cam.updateMatrixWorld()
function point(x,y,z){
 const p=new Vector3(x,y,z).project(cam)
 return [240+p.x*240,154-p.y*135]
}
export function scene(button,id){
 const canvas=button.querySelector('canvas'),c=canvas.getContext('2d')
 canvas.width=960;canvas.height=540;c.scale(2,2);c.lineJoin=c.lineCap='round'
 const stamp=document.createElement('canvas');stamp.width=stamp.height=5
 const p=stamp.getContext('2d');p.fillStyle=cream;p.fillRect(0,0,5,5);p.fillStyle=ink;p.fillRect(0,0,2,2)
 const dots=c.createPattern(stamp,'repeat')
 function finish(f,b=2.5,col=ink){if(f){c.fillStyle=f;c.fill()}if(b){c.lineWidth=b;c.strokeStyle=col;c.stroke()}}
 function oval(x,y,w,h,f=cream,b=2.5,col=ink){c.beginPath();c.ellipse(x,y,w,h,0,0,2*pi);finish(f,b,col)}
 function box(x,y,w,h,r=6,f=cream,b=2.5){c.beginPath();c.roundRect(x,y,w,h,r);finish(f,b)}
 function line(a,b=2,col=ink,f=null){c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(f)c.closePath();finish(f,b,col)}
 function local(x,y,angle,fn){c.save();c.translate(x,y);c.rotate(angle);fn();c.restore()}
 function curve(d,f=cream,b=2.5,col=ink){c.beginPath();c.moveTo(...d[0]);d.slice(1).forEach(a=>a.length===2?c.lineTo(...a):c.bezierCurveTo(...a));finish(f,b,col)}
 function sprig(x,y,r){local(x,y,r,()=>{line([[-18,0],[18,0]]);for(let j=-12;j<16;j+=8)for(const k of [-1,1])line([[j,0],[j+8,k*7]],3)})}
 function leaf(x,y,r,l=1){local(x,y,r,()=>{c.scale(l,l);curve([[-24,0],[-4,-22,10,-13,24,0],[4,18,-12,14,-24,0]],ink);line([[-19,0],[17,0]],1.6,cream);for(let j=-11;j<10;j+=8)line([[j,0],[j+5,-6]],1,cream)})}
 function cube(x,y,s,f=dots){line([[x-s,y],[x,y-s*.45],[x+s,y],[x,y+s*.45],[x-s,y]],1.6,ink,cream);line([[x-s,y],[x,y+s*.45],[x+s,y],[x+s,y+s],[x,y+s*1.45],[x-s,y+s],[x-s,y]],1.7,ink,f);line([[x,y+s*.45],[x,y+s*1.45]],1.6)}
 const ribbons=id==='boil'?pasta(c,point,ink,cream,dots):null
 function draw(t){
 c.clearRect(0,0,480,270)
 const progress=(a=0,d=1)=>cl((t-a)/d),ease=(a,d)=>1-(1-progress(a,d))**3
 const drop=(j,delay=.04)=>{const u=(t-.1-j*delay)/.59;return u<0?300:u<1?260*(1-u*u):u<1.22?9*Math.sin((u-1)*pi/.22):0}
 const steam=(y)=>{for(let j=0;j<3;j++){const x=190+j*48,h=y+5*Math.sin(t*3+j);curve([[x,h],[x-16,h-16,x+17,h-25,x,h-44]],null,2)}}
 const plate=()=>{oval(240,174,169,66,ink);oval(240,166,173,67);oval(240,165,148,53,dots);oval(240,165,138,48)}
 const board=()=>{box(58,68,364,174,22,ink);box(58,60,364,174,22);for(let j=0;j<6;j++)line([[82,82+j*25],[104+j%2*9,82+j*25]],1)}
 const tray=()=>{box(55,71,370,168,23,ink);box(55,59,370,167,22,dots);box(65,67,350,150,15)}
 const bubbles=(y)=>{for(let j=0;j<14;j++){const u=(t*.95+j*.39)%1;oval(240+92*Math.sin(j*14),y+20*Math.cos(j*19),1+u*6,1+u*2,null,1.6,cream)}}
 const stream=(color=ink,h=115,start=.05)=>{const u=progress(start,1.7);if(!u||u>=1)return
 const x=221+19*Math.sin(u*pi)
 c.save();c.beginPath();c.rect(0,Math.max(0,(u-.78)*h*5),480,h*Math.min(1,u*5));c.clip()
 curve([[346,-20],[287,-14,x+9,30,x,h+2]],null,11,ink);curve([[346,-20],[287,-14,x+9,30,x,h+2]],null,7,color);curve([[344,-20],[285,-14,x+7,30,x-2,h+2]],null,1.8,cream)
 c.restore();if(u>.2)for(let j=0;j<3;j++){const r=(u*4+j/3)%1;oval(x,h,5+r*32,2+r*11,null,1.7,color===ink?cream:ink)}}
 const stir=(y)=>{const u=Math.min(t,2.9)*5,x=240+53*Math.sin(u),z=y+16*Math.cos(u),off=220*progress(2.45,.45)
 local(x,z-off,.53,()=>{box(-6,-136,12,138,6,dots);oval(0,-4,18,26);oval(0,-4,10,18,dots,1.4)})}
 function pot(hot,fill,inside,deep=false){
 const y=deep?97:124,b=deep?223:207
 if(hot){
 oval(240,b+5,138,40,ink);oval(240,b+4,131,36,cream);oval(240,b+3,121,33,ink)
 for(let j=-5;j<=5;j++){
 const x=240+j*19,k=b+32-j*j*.67,h=18+4*Math.sin(t*8+j)
 curve([[x,k],[x-11,k-6,x-2,k-h*.6,x,k-h],[x+3,k-h*.5,x+10,k-5,x,k]],cream,1)
 }}else oval(240,b,109,17,dots,0)
 if(hot||id==='mount')for(const s of [-1,1]){oval(240+s*142,y+4,32,13,dots);oval(240+s*142,y+4,22,7)}
 oval(240,y,141,58,ink);oval(240,y,135,54,dots);oval(240,y+7,127,46,fill)
 inside(y+7)
 curve([[99,y],[99,y+76,381,y+76,381,y],[370,b-58,345,b,240,b],[135,b,110,b-58,99,y]],dots,3)
 curve([[99,y],[99,y+75,381,y+75,381,y]],null,4)
 curve([[159,b-24],[194,b-2,286,b-2,321,b-24]],null,2)
 }
 function scatter(count,drawItem,delay=.024,base=130){
 const pts=Array.from({length:count},(_,j)=>[Math.sin(j*2.4)*Math.sqrt((j+.5)/count)*104,Math.cos(j*2.4)*Math.sqrt((j+.5)/count)*73,j])
 pts.sort((a,b)=>a[1]-b[1]).forEach(([x,z,j])=>{
 const dy=drop(j,delay),[u,v]=point(x,dy,z)
 if(v>-60)drawItem(u,v+base-154,j,dy)
 })
 }
 if(sequence(id,t,{c,point,ink,cream,dots,oval,box,curve,line,local,steam,stream,pot,bubbles,progress,ease,board,plate}))return
 if(id==='boil'){pot(true,ink,y=>{bubbles(y);c.save();c.translate(0,-23);ribbons(t);c.restore()},true);if(t>3)steam(66);return}
 if(['roll','cut'].includes(id)){
 board()
 if(id==='roll'){
 const u=ease(0,2.5)
 box(99,85,282,65+60*u,25,dots)
 local(240,151-58*Math.cos(7*Math.min(t,2.7)),0,()=>{box(-180,-8,360,16,8);box(-129,-26,258,52,18,dots);line([[-112,-12],[111,-12]],4,cream)})
 }else if(id==='cut'){
 for(let j=0;j<10;j++){const k=ease(.18*j,.28),x=107+27*j+(j-4.5)*3*k
 curve([[x,87],[x+10,110,x-12,165,x-3*k,206],[x+21,206],[x+13,161,x+31,120,x+25,87],[x,87]],j%2?cream:dots,1.8)}
 const x=108+27*Math.floor(progress(0,1.8)*10)
 if(t<1.8)box(x-3,54-22*Math.abs(Math.sin(t*17)),6,162,3,ink)
 }return}
 if(id==='croutons'){
 tray()
 for(let j=0;j<24;j++)cube(104+j%6*53+8*Math.sin(j),85+Math.floor(j/6)*31-drop(j),15)
 return}
 if(['welly','burrata','toast'].includes(id)){
 plate()
 if(id==='toast'){
 for(let j=0;j<3;j++)local(146+j*96,158+(j%2)*16,-.22,()=>{oval(0,9,46,36,ink);oval(0,0,46,36,dots);oval(0,-4,39*ease(0,.8),26*ease(0,.8));for(let k=0;k<6;k++)oval(17*Math.sin(k*5),-9+10*Math.cos(k)-drop(k,.1)-Math.max(0,1-t)*250,10,8,ink)})
 }else if(id==='burrata'){
 for(let j=0;j<7;j++)oval(164+j*25,173,26,12,dots)
 oval(240,137,79,53);curve([[179,106],[220,70,210,79,208,53],[235,75,251,39,272,56],[252,83,294,94,304,112]],cream)
 for(let j=0;j<4;j++)leaf(140+j*69,164+14*Math.sin(j)-drop(j,.12),j*.8)
 curve([[140,164],[270,115,175,210,342,142]],null,5*ease(1,.8))
 }else{
 const k=ease(0,1.8)
 box(126,90,228,105,49,dots,3);box(132,78,216,100,49)
 c.save();c.beginPath();c.roundRect(132,78,216,100,49);c.clip()
 for(let j=0;j<12;j++)for(const sign of [1,-1])line([[73+j*30,75],[73+j*30+sign*78*k,75+110*k]],2.4)
 c.restore();if(t>1.8)steam(76)
 }return}
 const hot=['filet','duxelles','wine','reduce','cranberry','blanch','pine','beans','pecans'].includes(id)
 const dark=['wine','reduce','mount','cranberry','blanch'].includes(id)
 pot(hot,dark?ink:cream,y=>{
 switch(id){
 case 'filet':
 for(let j=0;j<2;j++){
 const x=187+j*105,h=y-drop(j,.47)
 box(x-44,h-27,88,51,20,ink);oval(x,h-23,44,24,dots)
 for(let a=-2;a<3;a++)line([[x+a*11-7,h-34],[x+a*11+5,h-10]],3)
 }break
 case 'duxelles':
 scatter(87,(x,z,j)=>cube(x,z,6,j%3?dots:ink),.014);if(t>1.65)stir(y);break
 case 'reduce':case 'vinaigrette':
 if(hot)bubbles(y)
 if(id!=='vinaigrette')stream(dots,y)
 if(id==="vinaigrette"){oval(240,y,92,30,dots);for(let k=0;k<4;k++)oval(240,y,77-k*16,25-k*5,null,1.8);stream(dots,y);if(t>1.7)stir(y)}
 break
 case 'caesar':case 'whip':
 for(let j=0;j<5;j++)oval(240,y,105-j*18,40-j*7,j%2?cream:dots)
 stir(y);break
 case 'cranberry':
 scatter(54,(x,z,j)=>{oval(x,z,11,10,ink,1.2,cream);oval(x-3,z-4,2,2,cream,0)})
 if(t>2)bubbles(y);break
 case 'blanch':case 'beans':
 if(id==='blanch')bubbles(y)
 scatter(18,(x,z,j,d)=>local(240+(x-240)*.39,z,.37*Math.sin(j*7+d*.009),()=>{
 curve([[-64,0],[-31,-16,12,13,64,0]],null,10,ink)
 curve([[-64,0],[-31,-16,12,13,64,0]],null,5,cream)
 }),.055)
 if(id==='beans')scatter(14,(x,z,j)=>oval(x,z-drop(j,.025)-Math.max(0,1.3-t)*280,8,3.5,cream))
 break
 case 'pine':case 'pecans':
 scatter(36,(x,z,j)=>local(x,z,j,()=>{
 if(id==="pine")curve([[-10,0],[-6,-5,9,-7,10,0],[8,6,-6,5,-10,0]])
 else oval(0,0,15,8,dots)
 if(id==='pecans')line([[-11,0],[-4,-3],[2,1],[10,0]],2)
 }))
 break
 case 'pear':case 'romaine':
 scatter(36,(x,z,j,d)=>leaf(x,z,j*.72+d*.008,.95))
 scatter(10,(x,z,j)=>{
 const h=z-260*(1-clampDrop(t-1-j*.047))
 if(id==='pear')local(x,h,j,()=>{curve([[-29,0],[2,-7,17,-18,28,0],[21,18,2,9,-29,0]]);oval(11,0,2,3,ink)})
 else cube(x,h,12)
 },0)
 if(t>1.6)scatter(24,(x,z,j)=>{if(id==='pear')oval(x,z,5,5,ink,1.5,cream);else local(x,z,j,()=>box(-12,-3,24,6,2,cream,1))})
 break
 default: throw Error('Missing scene '+id)
 }
 })
 if(hot&&t>1.4)steam(83)
 }
 const clampDrop=t=>cl(t/.44)**2
 let frame,origin,last
 function play(now){
 if(!button.isConnected||!button.closest('dialog')?.open)return
 const t=(now-origin)/1000
 if(now-last>=40){draw(t);last=now}
 if(t<8)frame=requestAnimationFrame(play)
 }
 button.onclick=()=>{cancelAnimationFrame(frame);last=-100;origin=performance.now();if(matchMedia('(prefers-reduced-motion: reduce)').matches)draw(8);else play(origin)}
 button.onclick()
}
