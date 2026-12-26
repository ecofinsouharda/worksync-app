// Work Sync service worker: always use the newest page, saved copy only when offline
const CACHE='worksync-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  // Only this site's own files. Database, maps and fonts go straight to the network.
  if(e.request.method!=='GET'||url.origin!==location.origin)return;
  e.respondWith(
    fetch(e.request,{cache:'no-cache'}).then(r=>{
      if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(url.pathname,copy)));}
      return r;
    }).catch(()=>caches.match(url.pathname).then(r=>r||Response.error()))
  );
});
