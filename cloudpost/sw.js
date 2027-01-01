/* Site build only. Keep private URL fragments and drafts out of the cache. */
const root = new URL('./', self.location.href);
const namePrefix = 'sky-post-2027:' + root.pathname + ':';
const cacheName = namePrefix + 'e46df3e643d13d';
const files = ['index.html','award.html','box.html','manifest.webmanifest','icon-192.png','icon-512.png',"media/043d79cea65194043cab.webp","media/0810b1e95fec55b55e6a.mp3","media/0860abe3a490e320d354.webp","media/18fa4aef24b4510100c1.webp","media/1eeee68af9121a216595.mp3","media/2161621d8116ecff7a46.webp","media/2202106e329088551a3a.webp","media/2e0a6372e653fd1ea4c9.webp","media/32e858a08411d78645fe.mp3","media/3ed0fce04858d631c317.webp","media/4673d09c639de10d88b1.webp","media/6b12bcb1bad285a44423.webp","media/6c016f37607ce9c79494.webp","media/879eb81a17c8bc8a8785.mp3","media/947199ce4e4887a0a8b1.webp","media/9537791a1e448e3d510a.webp","media/9599f12fd42fc0bce1cd.woff2","media/9baa28deb82918b998b6.webp","media/ae56a373d0fabed4c881.webp","media/b15b5c1ed893f6514e18.woff2","media/b3ac9f90195a2a98dc89.webp","media/b843712203462d97eaef.webp","media/c0bfe6f6b4a4c8bfd74a.webp","media/c0f3397ae1931a6516a6.webp","media/c817b065beacd68f97fa.webp","media/c8c1ebb209c96d64249a.aac","media/ccf85114931f7e8ae273.webp","media/d314cb2355444bcfd7e7.webp","media/d471696609fa2b44dcf6.webp","media/d6a81186a83b2e93356f.webp","media/dff64461e5a828dc4940.webp","media/e2edf0d638a8a2797f78.webp","media/edffaa20272c7fa5503c.webp","media/ee500b47937cf85cb6e7.webp"];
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
    return await cache.match(wanted) || fetch(request);
  })());
});
