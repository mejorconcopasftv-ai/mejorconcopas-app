const C='mcc-v4';
const SHELL=['./','index.html','logo.png','manifest.json','icon-192.png','icon-512.png','juego.html','guitarra.png','img/david.png','img/eduardo.png','img/dani.png','img/rafa.png','img/chipiron.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Solo los archivos propios: red primero, copia guardada si no hay conexión. Las fechas (Google) no pasan por aquí.
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
