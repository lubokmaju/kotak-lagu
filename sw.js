// Simpan app dalam peranti supaya jalan tanpa internet. Tukar nombor versi bila index.html dikemas kini.
const V='kotaklagu-3',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'],
EXTRA=['https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(CORE);await Promise.allSettled(EXTRA.map(u=>c.add(new Request(u,{mode:'cors'}))))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith('http'))return;
 e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode=='navigate'}).then(m=>{const n=fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r});if(m){n.catch(()=>{});return m}return n}))});
