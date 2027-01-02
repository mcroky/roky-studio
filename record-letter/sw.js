'use strict';
const base=self.registration.scope;
const family='record-letter-static:'+new URL(base).pathname+':';
const release=family+'536e95f2ad15316c';
const allowed=new Set(["assets/fonts/PretendardVariable.woff2","assets/webfonts/PressSans.woff2","assets/fonts/SpaceGrotesk.woff2","assets/fonts/NotoSerifKR.woff2","assets/webfonts/PressSerif.woff2","assets/fonts/Pen.woff2","assets/webfonts/PressPen.woff2","assets/fonts/fraunces.woff2","assets/fonts/dm-serif-display.woff2","assets/fonts/caveat.woff2","assets/fonts/yellowtail.woff2","assets/webfonts/PressJP.woff2","assets/webfonts/PressSC.woff2","assets/thumbs/blossom.webp","assets/thumbs/coast.webp","assets/thumbs/grove.webp","assets/thumbs/headlights.webp","assets/thumbs/snow.webp","assets/thumbs/window.webp","assets/images/blossom.webp","assets/images/coast.webp","assets/images/grove.webp","assets/images/headlights.webp","assets/images/snow.webp","assets/images/window.webp","assets/music/autumn.mp3","assets/music/blush.mp3","assets/music/citrus.mp3","assets/music/cloud.mp3","assets/music/confetti.mp3","assets/music/dawn.mp3","assets/music/ferry.mp3","assets/music/ginger.mp3","assets/music/headlights.mp3","assets/music/hush.mp3","assets/music/kites.mp3","assets/music/lamp.mp3","assets/music/lime.mp3","assets/music/moonjar.mp3","assets/music/orbit.mp3","assets/music/petals.mp3","assets/music/picnic.mp3","assets/music/porch.mp3","assets/music/rocket.mp3","assets/music/rose.mp3","assets/music/sail.mp3","assets/music/satin.mp3","assets/music/snow.mp3","assets/music/subway.mp3","assets/music/sundae.mp3","assets/music/tide.mp3","assets/music/tokyo.mp3","assets/music/velvet.mp3","assets/music/vow.mp3","assets/music/window.mp3","app.js","studio.css","icon-192.png","icon-512.png","manifest.webmanifest","index.html"].map(key=>new URL(key,base).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(release);
  try{
    await cache.addAll([...allowed].map(url=>new Request(url,{cache:'reload',credentials:'omit'})));
    await self.skipWaiting();
  }catch(e){await caches.delete(release);throw e}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const old=(await caches.keys()).filter(k=>k.startsWith(family)&&k!==release);
  await Promise.all(old.map(key=>caches.delete(key)));
  await self.clients.claim();
})()));
async function respond(request,href){
  const entry=await (await caches.open(release)).match(href);
  if(!entry)return fetch(request);
  const range=request.headers.get('Range');
  if(!range||!href.endsWith('.mp3'))return entry;
  const m=range.match(/^bytes=(\d+)-(\d*)$/);
  if(!m)return entry;
  const bytes=await entry.arrayBuffer();
  const a=Number(m[1]),b=Math.min(bytes.byteLength-1,m[2]?Number(m[2]):Infinity);
  if(a>b)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+bytes.byteLength}});
  return new Response(bytes.slice(a,b+1),{status:206,headers:{
    'Content-Type':'audio/mpeg','Content-Length':String(b-a+1),
    'Content-Range':'bytes '+a+'-'+b+'/'+bytes.byteLength,'Accept-Ranges':'bytes'
  }});
}
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  url.hash='';
  if(url.search==='?rl=170'&&['app.js','studio.css'].some(name=>url.href===base+name+url.search))url.search='';
  if(url.href===base+'?gift=2'||url.href===base+'?gift=3'||url.href===base+'?gift=4'||url.href===base+'?start=1')url.search='';
  if(url.href===base)url.pathname+='index.html';
  if(allowed.has(url.href))event.respondWith(respond(req,url.href));
});
