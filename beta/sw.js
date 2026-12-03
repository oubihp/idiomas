// Beta 0.3: scope limited to /idiomas/beta/. No offline cache or timers.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
 let p={};try{p=event.data?.json()||{};}catch{}
 const lang=['en','ja','zh'].includes(p.language)?p.language:null;
 event.waitUntil(self.registration.showNotification(typeof p.title==='string'?p.title:'Idiomas',{body:typeof p.body==='string'?p.body:'Es hora de practicar.',icon:'./icon-192.png',tag:typeof p.tag==='string'?p.tag:'idiomas',data:{lang}}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();const lang=event.notification.data?.lang;
 const url=new URL('./',self.registration.scope);if(['en','ja','zh'].includes(lang))url.searchParams.set('lang',lang);
 event.waitUntil((async()=>{
  const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const existing=clients.find(c=>c.url.startsWith(self.registration.scope));
  if(existing){await existing.navigate(url.href);return existing.focus();}
  return self.clients.openWindow(url.href);
 })());
});
