const C='mcc-v5';
const SHELL=['./','index.html','logo.png','manifest.json','icon-192.png','icon-512.png','juego.html','guitarra.png','img/sprites.png','img/p-david.png','img/p-dani.png','img/p-eduardo.png','img/p-rafa.png','img/p-chipiron.png','img/h-david.png','img/h-dani.png','img/h-eduardo.png','img/h-rafa.png','img/h-chipiron.png','img/u-vida.png','img/u-tec.png','img/u-amp.png','img/u-iman.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Solo los archivos propios: red primero, copia guardada si no hay conexión. Las fechas (Google) no pasan por aquí.
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
