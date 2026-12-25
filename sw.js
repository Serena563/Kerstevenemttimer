// De app opent uit het geheugen van je telefoon en kijkt daarna op de achtergrond of er een nieuwe versie is
const C='kersttimer-1',FILES=['./','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).catch(()=>{}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url),basis=self.registration.scope;
 if(q.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(basis))return;
 e.respondWith(caches.match(q.mode==='navigate'?basis:q.url).then(o=>o||fetch(q)));
});
// De pagina vraagt na het openen of er iets nieuws op GitHub staat
self.addEventListener('message',e=>{if(e.data==='kijk')e.waitUntil((async()=>{
 const basis=self.registration.scope,r=await fetch(basis,{cache:'no-cache'});if(!r.ok)return;
 const c=await caches.open(C),o=await c.match(basis),nieuw=await r.clone().text(),was=o?await o.text():'';
 if(nieuw===was)return;
 await c.put(basis,r);if(was)e.source.postMessage('nieuw');
})().catch(()=>{}))});
self.addEventListener('push',e=>{
 let d={};try{d=e.data.json()}catch(x){}
 e.waitUntil(self.registration.showNotification(d.title||'Kerstbal timer',{body:d.body||'Wissel nu van pagina',tag:d.tag||'kerst',renotify:true,icon:'icon-192.png'}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>c.length?c[0].focus():self.clients.openWindow('./')));
});
