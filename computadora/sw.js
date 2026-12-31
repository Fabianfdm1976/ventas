/* Abre sin señal: todo sale de lo guardado en el equipo; la versión nueva se baja completa por detrás. */
const P='ventas-com-',V=P+'v4',A=['./','jspdf.js','archivo.woff2','manifest.json','icono-192.png','icono-512.png','apple-touch-icon.png','lista-clientes.xlsx'];
const trae=(c,a)=>fetch(new Request(a,{cache:'reload'})).then(r=>{if(!r.ok)throw Error(a);return c.put(a,r)});
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(A.map(a=>trae(c,a)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='llena')e.waitUntil(caches.open(V).then(c=>Promise.all(A.map(async a=>{if(!await c.match(a))await trae(c,a).catch(()=>{})}))))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(V).then(async c=>await c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})||fetch(r)))});
