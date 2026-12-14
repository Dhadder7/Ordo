/* Academy-only offline shell; never caches other ORDO routes, external sites or user records. */
const CACHE='ordo-academy-shell-guided-courses-20261214';
const SCOPE=new URL(self.registration.scope);
const INDEX=new URL('index.html',SCOPE).href;
const ASSETS=['index.html','guided-courses.js?v=1','manifest.webmanifest','academy.svg','academy-192.png','academy-512.png'].map(p=>new URL(p,SCOPE).href);
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ordo-academy-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 const request=event.request,u=new URL(request.url);
 if(request.method!=='GET'||u.origin!==SCOPE.origin||!u.pathname.startsWith(SCOPE.pathname))return;
 if(request.mode==='navigate'&&(u.pathname===SCOPE.pathname||u.pathname===new URL(INDEX).pathname)){
  event.respondWith(fetch(request,{cache:'no-store'}).then(response=>{if(response.ok&&response.type==='basic'&&!response.redirected){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(INDEX,copy)).catch(()=>{}))}return response}).catch(()=>caches.open(CACHE).then(cache=>cache.match(INDEX)).then(r=>r||Response.error())));return;
 }
 if(!ASSETS.includes(u.href))return;
 event.respondWith(caches.open(CACHE).then(cache=>cache.match(request)).then(cached=>cached||fetch(request)));
});