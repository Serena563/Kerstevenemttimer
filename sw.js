self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
 let d={};try{d=e.data.json()}catch(x){}
 e.waitUntil(self.registration.showNotification(d.title||'Kerstbal timer',{body:d.body||'Wissel nu van pagina',tag:d.tag||'kerst',renotify:true,icon:'icon-192.png'}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>c.length?c[0].focus():self.clients.openWindow('./')));
});
