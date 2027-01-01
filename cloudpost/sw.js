/* Site build only. Keep private URL fragments and drafts out of the cache. */
const root = new URL('./', self.location.href);
const namePrefix = 'sky-post-2027:' + root.pathname + ':';
const cacheName = namePrefix + 'e648e1c7d844fb';
const files = ['index.html','inbox.html','post.html','mail.html','dear.html','talk.html','human.html','box.html','manifest.webmanifest','icon-192.png','icon-512.png',"media/5bb44b005dd29764f26e.webp","media/9537791a1e448e3d510a.webp","media/9599f12fd42fc0bce1cd.woff2","media/9baa28deb82918b998b6.webp","media/b15b5c1ed893f6514e18.woff2","media/c0f3397ae1931a6516a6.webp","media/d6a81186a83b2e93356f.webp"];
const urls = files.map(file=>new URL(file,root).href);

self.addEventListener('install', event=>{
  event.waitUntil((async()=>{
    const cache = await caches.open(cacheName);
    await cache.addAll(urls.map((url,i)=>new Request(url,{cache:files[i].startsWith('media/')?'default':'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event=>{
  event.waitUntil((async()=>{
    const old=(await caches.keys()).filter(id=>id.startsWith(namePrefix)&&id!==cacheName);
    await Promise.all(old.map(id=>caches.delete(id)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==root.origin)return;
  let wanted=url.origin+url.pathname;
  if(wanted===root.href)wanted=urls[0];
  if(!urls.includes(wanted))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    if(request.mode==='navigate'&&wanted.endsWith('.html')){
      try{
        const response=await fetch(request,{cache:'no-cache'});
        if(response.ok)return response;
      }catch{}
    }
    return await cache.match(wanted) || fetch(request);
  })());
});
