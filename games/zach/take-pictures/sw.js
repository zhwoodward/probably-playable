// Cache names are shared by every app on this domain, so only ever touch our own prefix.
const prefix='take-pictures-',key=prefix+'v1'
const files=['./','./manifest.webmanifest','./cover.svg','./icon-180.png','./icon-192.png','./icon-512.png'].map(p=>new URL(p,self.location).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url);url.search='';url.hash=''
 if(url.href===files[0]+'index.html')url.href=files[0]
 if(!files.includes(url.href))return
 e.respondWith((async()=>{
  const cache=await caches.open(key),saved=await cache.match(url.href)
  const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await cache.put(url.href,r.clone()).catch(()=>{});return r})
  if(!saved)return net
  // Newest version when online, saved copy when offline or slow.
  return Promise.race([net.catch(()=>saved),new Promise(r=>setTimeout(r,2500,saved))])
 })())
})
