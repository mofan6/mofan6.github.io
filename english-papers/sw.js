// Retire the legacy worker. Current entrances and papers use ordinary network requests.
self.addEventListener('install',()=>{void self.skipWaiting();});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 try{await caches.delete('paper-studio-encrypted-entry-v1');}catch{}
 await self.clients.claim();
 await self.registration.unregister();
})()));
