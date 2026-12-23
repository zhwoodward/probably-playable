import {Vector3 as V} from './three.js'
// Fixed-step Verlet strands. Units match the Dutch oven profile in stove.js.
const clampRise=y=>Math.min(1,Math.max(0,(y-73)/35))
const count=24, spacing=8, dt=1/60
export function pasta(ctx,project,ink,paper,dots){
let tick=0,chains=[],nodes=[],faces
const delta=new V(),velocity=new V()
function drop(k){
 const chain=[],angle=k*2.4,dx=Math.cos(angle),dz=Math.sin(angle)
 for(let i=0;i<count;i++){
  const s=i/(count-1),u=42*Math.sin(s*3.8-1.7),v=30+13*Math.sin(6*s+k)
  const p=new V(dx*u-dz*v,245+s*143+10*Math.sin(s*6+k),dz*u+dx*v)
  const old=p.clone().add(new V(-dx*.8,1.1,-dz*.8))
  const node={p,old,i,k}
  chain.push(node);nodes.push(node)
 }
 chains.push(chain)
}
function distance(a,b,len,stiff){
 delta.subVectors(b,a)
 const d=delta.length()
 if(d<.0001)return
 delta.multiplyScalar(.5*stiff*(d-len)/d)
 a.add(delta);b.sub(delta)
}
function constrain(p){
 const radius=Math.sqrt(p.x*p.x+p.z*p.z)
 // Keep a half-width plus a safety margin inside the enamel.
 const limit=88+Math.min(3,Math.max(0,p.y-55)*.09)
 if(radius>limit){p.x*=limit/radius;p.z*=limit/radius}
 p.y=Math.max(p.y,57+1.8*Math.sin(p.x*.071)*Math.cos(p.z*.085))
}
function advance(){
 if(tick===0)for(let k=0;k<7;k++)drop(k)
 for(const {p,old} of nodes){
  velocity.subVectors(p,old).multiplyScalar(p.y<61?.65:.985)
  old.copy(p);p.add(velocity);p.y-=1210*dt*dt
 }
 // Broad phase for contacts between strands and nonadjacent folds.
 const pairs=[]
 for(let i=0;i<nodes.length;i++){
  const a=nodes[i]
  for(let j=0;j<i;j++){
   const b=nodes[j]
   if(a.k===b.k&&a.i-b.i<4)continue
   if(a.p.distanceToSquared(b.p)<225)pairs.push(a.p,b.p)
  }
 }
 for(let r=0;r<6;r++){
  for(const chain of chains){
   for(let i=2;i<count;i++)distance(chain[i-2].p,chain[i].p,15.8,.22)
   for(let i=1;i<count;i++)distance(chain[i-1].p,chain[i].p,spacing,1)
  }
  for(let j=0;j<pairs.length;j+=2){
   const a=pairs[j],b=pairs[j+1]
   if(a.distanceToSquared(b)<81)distance(a,b,9,.7)
  }
  for(const node of nodes)constrain(node.p)
 }
 tick++
}
function mesh(){
 const list=[]
 chains.forEach((chain,k)=>{
  const curve=[]
  for(let i=0;i<count-1;i++){
   const a=chain[i].p,b=chain[i+1].p
   curve.push(a.clone().lerp(b,.25),a.clone().lerp(b,.75))
  }
  let prev,side=new V(Math.cos(k),0,Math.sin(k))
  curve.forEach((p,i)=>{
   const dir=new V().subVectors(curve[Math.min(curve.length-1,i+1)],curve[Math.max(i-1,0)]).normalize()
   side.addScaledVector(dir,-dir.dot(side)).normalize()
   const flat=new V(-dir.z,0,dir.x)
   if(flat.dot(side)<0)flat.negate()
   if(flat.lengthSq()>.03)side.lerp(flat.normalize(),p.y<85?.32:.08).normalize()
   const facing=new V(1,0,0).addScaledVector(dir,-dir.x).normalize()
   if(facing.dot(side)<0)facing.negate()
   const width=side.clone().lerp(facing,clampRise(p.y)*.85).normalize().applyAxisAngle(dir,.64*Math.sin(i*.22+k*2)+.12*Math.sin(i*.5)).multiplyScalar(8.6)
   const left=p.clone().sub(width),right=p.clone().add(width)
   const norm=new V().crossVectors(dir,width).normalize()
   const shade=p.y>100?.86:Math.abs(norm.y*.8+norm.z*.43-norm.x*.38)
   const edge={l:project(left.x,left.y,left.z),r:project(right.x,right.y,right.z),depth:p.z+.51*p.y}
   if(prev)list.push({a:prev,b:edge,z:(edge.depth+prev.depth)/2,shade,end:i===1||i===curve.length-1})
   prev=edge
  })
 })
 return list.sort((a,b)=>a.z-b.z)
}
return t=>{
 const target=Math.min(240,Math.floor(t*.76/dt))
 if(target<tick){tick=0;nodes=[];chains=[];faces=null}
 if(target!==tick||!faces){while(tick<target)advance();faces=mesh()}
 ctx.save()
 ctx.lineJoin='round';ctx.lineCap='round'
 for(const {a,b,shade,end} of faces){
  ctx.beginPath();ctx.moveTo(...a.l);ctx.lineTo(...a.r);ctx.lineTo(...b.r);ctx.lineTo(...b.l);ctx.closePath()
  ctx.fillStyle=shade<.19?ink:shade<.49?dots:paper
  ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=1.25;ctx.fill();ctx.stroke()
  ctx.beginPath();ctx.moveTo(...a.l);ctx.lineTo(...b.l);ctx.moveTo(...a.r);ctx.lineTo(...b.r)
  if(end){ctx.moveTo(...a.l);ctx.lineTo(...a.r)}
  ctx.strokeStyle=ink;ctx.lineWidth=1.8;ctx.stroke()
 }
 ctx.restore()
}
}
