self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
 let data={};
 try{data=event.data?.json()||{};}catch(_){}
 const title='ÉCH0S';
 const body=typeof data.body==='string'?data.body:'Vos souvenirs de demain vous attendent.';
 event.waitUntil(Promise.all([
  self.registration.showNotification(title,{
   body,tag:typeof data.tag==='string'?data.tag:'echos',
   icon:'/echos-pages/icon-192.png',badge:'/echos-pages/icon-192.png',
   data:{url:'/echos-pages/'}
  }),
  self.clients.matchAll({type:'window',includeUncontrolled:true}).then(clients=>clients.forEach(client=>client.postMessage({type:'echos-refresh'})))
 ]));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(clients=>{
  const client=clients.find(client=>new URL(client.url).pathname.startsWith('/echos-pages/'));
  return client?client.focus():self.clients.openWindow('/echos-pages/');
 }));
});
