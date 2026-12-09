// Guarda el juego en el teléfono para que funcione sin internet.
const C='una-oportunidad-v435',F=["./", "index.html", "three.min.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "fonts/barlow-latin-400-normal.woff2", "fonts/barlow-latin-600-normal.woff2", "fonts/barlow-condensed-latin-500-normal.woff2", "fonts/barlow-condensed-latin-700-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
// el juego (index.html) se busca primero en internet para que siempre tengas la versión nueva; sin señal, usa la guardada
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(q.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){e.respondWith(fetch(q).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put('index.html',k));return r;}).catch(()=>caches.match('index.html')));return;}
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)));});
