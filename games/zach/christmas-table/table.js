import {art as images} from './illustrations.js'
// The newest plate is always in the foreground. Empty plates open their recipes.
export function setting(ids,focus,ready,meals,celebrate){
 const order=[focus,...ids.filter(i=>i!==focus)]
 // Each slot reserves the full image. Only vacant settings need a plate.
 const places=[[210,214,126],[100,133,86],[320,133,86],[91,203,80],[329,203,80],[210,132,82]]
 if(ids.length===5)places[0]=[210,191,136]
 const ink='#103d30',paper='#f8f5e9'
 const candles=[[-28,49],[0,68],[28,42]].map(([x,h])=>`<g transform="translate(${210+x} 88)">
 <ellipse rx="12" ry="4" fill="${ink}"/><path d="M-5 0v-${h}h10V0Z" fill="${paper}"/>
 <path d="M-4 -${h-3}q4 6 8 0M2 -${h-5}v8"/>
 <path class="flame" transform="translate(0 -${h+3})" d="M0 0Q-8 -2 1 -14Q8 -2 0 0" fill="${ink}"/></g>`).join('')
 const stars=[[48,55],[107,22],[307,29],[368,61],[144,48],[272,53],[64,31],[354,19],[131,12],[294,8]]
 const svg=`<svg viewBox="0 0 420 326" aria-hidden="true" fill="none" stroke="${ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
 <defs>
 <pattern id="linen" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="${ink}" stroke="none"/></pattern>
 </defs>
 <path d="M8 172V198C8 350 412 350 412 198V172Z" fill="url(#linen)"/>
 <path d="M9 191C9 342 411 342 411 191" stroke-width="3"/>
 <path d="M8 172C8 20 412 20 412 172C412 324 8 324 8 172Z" fill="${paper}" stroke-width="3"/>
 <path d="M16 172C16 31 404 31 404 172C404 313 16 313 16 172Z" stroke-dasharray="3 5" stroke-width="1.3"/>
 ${candles}
 ${[-1,1].map(s=>`<g transform="translate(210 88) scale(${s} 1)"><path d="M0 0Q31 4 63 -14"/>${Array.from({length:8},(_,j)=>`<path transform="translate(${j*7} ${-j*j*.2})" d="M0 0l6 -10M0 0l12 3" stroke-width="3"/>`).join('')}<circle cx="16" cy="-5" r="4" fill="${paper}"/></g>`).join('')}
 ${stars.slice(0,celebrate?10:4).map(([x,y],j)=>`<g transform="translate(${x} ${y})"><path class="glint" style="animation-delay:${j*.09}s" d="M0 -7Q0 0 6 0Q0 0 0 7Q0 0 -6 0Q0 0 0 -7" fill="${ink}"/></g>`).join('')}
 ${order.map((i,k)=>{
 const [x,y,w]=places[k]
 if(ready(i))return `<g transform="translate(${x} ${y})"><image class="${k===0?'arrive':''}" href="${images[meals[i][0]+'.png']}" x="${-w/2}" y="${-w*.34}" width="${w}" height="${w*.68}" preserveAspectRatio="xMidYMid meet"/></g>`
 return `<g transform="translate(${x} ${y})">
 <ellipse cy="3" rx="${w*.51}" ry="${w*.21}" fill="${ink}"/>
 <ellipse rx="${w*.51}" ry="${w*.21}" fill="${paper}"/>
 <ellipse rx="${w*.43}" ry="${w*.16}" stroke-width="1.2"/>
 <path d="M-5 0H5M0 -5V5"/>
 </g>`
 }).join('')}</svg>`
 return '<div class="setting">'+svg+order.map((i,k)=>{
 const [x,y,w]=places[k]
 return `<button data-plate="${i}" aria-label="${meals[i][2]}, ${ready(i)?'complete':'open recipe'}" style="left:${x/4.2}%;top:${y/3.26}%;width:${w/4.2}%;height:${w*.68/3.26}%"></button>`
 }).join('')+'</div>'
}
