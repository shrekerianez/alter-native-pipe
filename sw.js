const CACHE='alternative-pipe-v0510';const FILES=['./','./index.html','./cad/cross775.js?v=510','./manifest.webmanifest','./cad/valtec-catalog.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('alternative-pipe-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(e.request.method!=='GET'||url.origin!==location.origin)return;
if(url.searchParams.has('update')&&url.pathname.endsWith('/index.html')&&e.request.mode!=='navigate'){e.respondWith(fetch(e.request,{cache:'no-store'}));return;}
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-store'}).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put('./index.html',r.clone()).catch(()=>{});}return r}).catch(()=>caches.match('./index.html').then(r=>r||Response.error())));return;}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
