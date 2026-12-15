const C='sc-v8',F=['./','index.html','manifest.json','icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
// Keep the Whisper model cache; carry the cached speech library into the new version
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const n=await caches.open(C);
 for(const k of await caches.keys()){if(!k.startsWith('sc-')||k===C)continue;const o=await caches.open(k);
  for(const q of await o.keys())if(q.url.startsWith('https://cdn.jsdelivr.net/'))await n.put(q,await o.match(q));
  await caches.delete(k)}
 await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
  if(res.ok&&e.request.url.startsWith('https://cdn.jsdelivr.net/')){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}
  return res})))});
