const CACHE='blitz-shell-2.3.1';
const LOCAL=['./','./index.html','./utilities.css?v=2.3.1','./blitz.css','./logo.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js','https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(LOCAL.map(url=>new Request(url,{cache:"reload"})));for(const url of CDN){const r=await fetch(url,{mode:'cors'});if(!r.ok)throw Error('Dependency unavailable');await c.put(url,r);}})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('blitz-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;if(CDN.includes(u.href)){e.respondWith(caches.open(CACHE).then(async c=>(await c.match(u.href))||fetch(e.request)));return;}if(u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(async c=>(await c.match('./index.html'))||fetch(e.request)));return;}if(LOCAL.some(x=>new URL(x,self.registration.scope).href===u.href))e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)));});

self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting();});
