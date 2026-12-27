const CACHE='parking-pwa-v2';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await caches.delete('parking-pwa-v1');
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||r.mode!=='navigate'||new URL(r.url).origin!==self.location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  try{
   const response=await fetch(r);
   if(response.ok)await c.put(r,response.clone());
   return response;
  }catch{return (await c.match(r))||Response.error();}
 })());
});
