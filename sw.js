const key='probably-playable-shell-v1'
const files=['./','./games/zach/jovi-doodles/','./games/zach/jovi-doodles/cover.svg','./arcade.js','./games.js','./app.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','/Sandbox/glow-frog-golf/icon-192.png'].map(p=>new URL(p,self.location).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 await cache.addAll(files.slice(0,-1))
 await cache.add(files.at(-1)).catch(()=>{})
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET')return
 if(url.href.startsWith(self.registration.scope)&&e.request.mode==='navigate'&&['','index.html'].includes(url.pathname.slice(new URL(self.registration.scope).pathname.length)))url.href=files[0]
 if(!files.includes(url.href))return
 e.respondWith((async()=>{
 const cache=await caches.open(key)
 try{
 const res=await fetch(e.request,{cache:'no-cache'})
 if(res.ok)await cache.put(url.href,res.clone()).catch(()=>{})
 return res
 }catch{return await cache.match(url.href)||Response.error()}
 })())
})

