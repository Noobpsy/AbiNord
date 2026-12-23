const prefix='abinord:'+self.registration.scope+':'
const cacheName=prefix+'beta-0.2.2'
const assets=['./','./index.html','./manifest.webmanifest','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./maskable.png']
const urls=assets.map(path=>new URL(path,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload',redirect:'error'})))
 if(!self.registration.active)await self.skipWaiting()
})()))
self.addEventListener('message',event=>{if(event.data==='activate')event.waitUntil(self.skipWaiting())})
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const u=new URL(event.request.url)
 u.search='';u.hash=''
 if(!urls.includes(u.href))return
 event.respondWith((async()=>{
 const cache=await caches.open(cacheName)
 const existing=await cache.match(u.href)
 if(existing)return existing
 try{
 const res=await fetch(event.request,{cache:'no-cache'})
 if(res.ok&&!res.redirected){
 try{await cache.put(u.href,res.clone())}catch{}
 return res
 }
 return await cache.match(u.href)||res
 }catch{return await cache.match(u.href)||Response.error()}
 })())
})
