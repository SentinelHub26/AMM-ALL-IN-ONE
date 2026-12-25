// Fonctionnement hors ligne de l'enveloppe « AMM Pilot »
const CACHE='amm-all-in-one-v28',FILES=['./','./index.html','./manifest.json','./i18n.js','./tinos-400.woff2','./tinos-700.woff2','./manifest-dkt.json','./manifest-uni.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./logo-uni.png','./logo-dkt.png','./logo-vet.png','./manifest-vet.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('amm-all-in-one-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(new Request(e.request,{cache:'no-cache'})).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.open(CACHE).then(x=>x.match(e.request,{ignoreSearch:true}).then(r=>r||x.match('./index.html')))))});
