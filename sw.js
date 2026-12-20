const CACHE="squadra-2.0.4";
const FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
// salva solo risposte vere dell'app: mai pagine di login o errori
const buona=r=>r&&r.ok&&!r.redirected&&r.type==="basic";
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const nav=e.request.mode==="navigate";
  e.respondWith(fetch(e.request).then(r=>{
    if(buona(r)){const c=r.clone();caches.open(CACHE).then(x=>x.put(nav?"index.html":e.request,c))}
    return r;
  }).catch(()=>caches.match(nav?"index.html":e.request,{ignoreSearch:true})));
});
