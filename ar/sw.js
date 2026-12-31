/* Keeps Toffee Island working without internet. Change the number in the version name in every update. Only this copy's own caches are cleared, as other copies share the website. */
const V='toffee-new-ar-10',FILES=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V&&(n.startsWith('toffee-new-ar-')||n.startsWith('bear-island-ar-'))).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
/* try the internet first so updates arrive, and fall back to the saved copy when offline */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
