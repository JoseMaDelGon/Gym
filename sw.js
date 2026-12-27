// Guarda una copia de la app para abrirla sin internet.
const C='migym-v1';
const F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
// Primero intenta la red (para recibir cambios); si no hay, usa la copia.
self.addEventListener('fetch',e=>{
 if(e.request.method!='GET')return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{
  if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}
  return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
