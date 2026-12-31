// Frakoblet bruk: hent fra nett når det går (maks 3 s), ellers fra lageret. Værdata lagres ikke.
const C="kulebane-1",FILES=["./","index.html","manifest.webmanifest","ikon-180.png","ikon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const q=e.request;
 if(q.method!="GET"||!q.url.startsWith(self.registration.scope))return;
 const net=fetch(q,{cache:"no-cache"}).then(async r=>{if(r.ok)await(await caches.open(C)).put(q,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const hit=await caches.match(q,{ignoreSearch:true});if(!hit)return net;
  return Promise.race([net.then(r=>r.ok?r:hit,()=>hit),new Promise(f=>setTimeout(f,3000,hit))])})())});
