/* Only files inside this game's directory are eligible. No automatic bulk downloads.
   package.py stamps this list with the exact release assets and a content identifier. */
'use strict';
const edition='4e6e76f8658f845717';
const files=["index.html", "src/disc.js", "src/timing.js", "src/engine.js", "src/locale.js", "src/tour-text.js", "src/career.js", "src/tour.js", "src/moves.js", "src/ui.js", "src/auto-sync.js", "src/audio.js", "src/analyze.js", "src/library.js", "src/performance.js", "src/frame-pump.js", "src/motion.js", "src/field.js", "src/practice.js", "src/lesson.js", "vendor/qrcode.js", "src/social.js", "src/offline.js", "src/device.js", "src/transfer.js", "src/profile.js", "src/picker.js", "src/world.js", "src/league.js", "src/leaderboard.js", "src/scenes.js", "src/app.js", "style.css", "stage.css", "extras.css", "career.css", "tour.css", "leaderboard.css", "icon.svg", "manifest.webmanifest", "src/pose-worker.js", "assets/art/covers.webp", "assets/art/epic.webp", "assets/art/fresh.webp", "assets/art/gear.webp", "assets/art/hero.webp", "assets/art/icon-192.png", "assets/art/icon-512.png", "assets/art/roots.webp", "assets/art/roster.webp", "assets/art/scene-10.webp", "assets/art/scene-11.webp", "assets/art/scene-12.webp", "assets/art/scene-13.webp", "assets/art/scene-14.webp", "assets/art/scene-15.webp", "assets/art/scene-16.webp", "assets/art/scene-17.webp", "assets/art/scene-18.webp", "assets/art/scene-19.webp", "assets/art/scene-20.webp", "assets/art/scene-21.webp", "assets/art/singles.webp", "assets/art/stage.webp", "assets/art/venues-1.webp", "assets/art/venues-2.webp", "assets/art/venues-3.webp", "assets/fonts/Barlow-LICENSE.txt", "assets/fonts/BarlowCondensed-ExtraBoldItalic.woff2", "assets/fonts/Pretendard-LICENSE.txt", "assets/fonts/PretendardVariable.woff2", "assets/music/afro.mp3", "assets/music/arena.mp3", "assets/music/bahia.mp3", "assets/music/bamboo.mp3", "assets/music/boom.mp3", "assets/music/bossa.mp3", "assets/music/breeze.mp3", "assets/music/bubbles.mp3", "assets/music/busan.mp3", "assets/music/byeol.mp3", "assets/music/byte.mp3", "assets/music/candy.mp3", "assets/music/cassette.mp3", "assets/music/castle.mp3", "assets/music/cedar.mp3", "assets/music/cherry.mp3", "assets/music/cielo.mp3", "assets/music/cloak.mp3", "assets/music/cocoa.mp3", "assets/music/comet.mp3", "assets/music/copa.mp3", "assets/music/corona.mp3", "assets/music/crosswalk.mp3", "assets/music/crown.mp3", "assets/music/crush.mp3", "assets/music/cutlass.mp3", "assets/music/desert.mp3", "assets/music/disco.mp3", "assets/music/drive.mp3", "assets/music/drum.mp3", "assets/music/dusk.mp3", "assets/music/echo.mp3", "assets/music/ember.mp3", "assets/music/engine.mp3", "assets/music/fiesta.mp3", "assets/music/forge.mp3", "assets/music/frost.mp3", "assets/music/funk.mp3", "assets/music/future.mp3", "assets/music/garage.mp3", "assets/music/glass.mp3", "assets/music/guava.mp3", "assets/music/habana.mp3", "assets/music/han.mp3", "assets/music/hazard.mp3", "assets/music/haze.mp3", "assets/music/hollow.mp3", "assets/music/honey.mp3", "assets/music/hunter.mp3", "assets/music/idol.mp3", "assets/music/iridium.mp3", "assets/music/isla.mp3", "assets/music/jazz.mp3", "assets/music/junction.mp3", "assets/music/leap.mp3", "assets/music/linen.mp3", "assets/music/lofi.mp3", "assets/music/lotus.mp3", "assets/music/mango.mp3", "assets/music/metal.mp3", "assets/music/meteor.mp3", "assets/music/moon.mp3", "assets/music/moss.mp3", "assets/music/ocean.mp3", "assets/music/orbit.mp3", "assets/music/peach.mp3", "assets/music/phonk.mp3", "assets/music/pinball.mp3", "assets/music/piston.mp3", "assets/music/pixel.mp3", "assets/music/porch.mp3", "assets/music/pride.mp3", "assets/music/prism.mp3", "assets/music/pulse.mp3", "assets/music/pulsewave.mp3", "assets/music/red.mp3", "assets/music/river.mp3", "assets/music/rookie.mp3", "assets/music/rush.mp3", "assets/music/sakura.mp3", "assets/music/salsa.mp3", "assets/music/shimmer.mp3", "assets/music/skate.mp3", "assets/music/skates.mp3", "assets/music/soda.mp3", "assets/music/spice.mp3", "assets/music/summit.mp3", "assets/music/sunday.mp3", "assets/music/taiko.mp3", "assets/music/tango.mp3", "assets/music/tide.mp3", "assets/music/trance.mp3", "assets/music/trap.mp3", "assets/music/trot.mp3", "assets/music/turbo.mp3", "assets/music/vector.mp3", "assets/music/velour.mp3", "assets/music/velvet.mp3", "assets/music/verde.mp3", "assets/music/vinyl.mp3", "vendor/LICENSE-qrcode.txt", "vendor/LICENSE.txt", "vendor/NOTICE", "vendor/pose_landmarker_lite.task", "vendor/vision_bundle.mjs", "vendor/wasm/vision_wasm_internal.js", "vendor/wasm/vision_wasm_internal.wasm"];
// End of package manifest
const root=self.registration.scope;
const prefix='roky.airbeat@'+root+'#';
const name=prefix+edition;
const flag=root+'__airbeat_ready__';
// A connection may return between a cached navigation and its script requests.
// Pin versioned JS / CSS to the HTML that named them to avoid mixing releases.
let manifestKey='',manifest;
function cachedReferences(key){
  if(manifestKey!==key){
    manifestKey=key;
    manifest=caches.match(root+'index.html',{cacheName:key}).then(async response=>{
      if(!response)return new Set();
      const html=await response.text();
      return new Set(Array.from(html.matchAll(/(?:src|href)="([^"]+\?v=[0-9a-f]+)"/g),m=>m[1]));
    }).catch(()=>new Set());
  }
  return manifest;
}
const allowed=new Set(files);
const packs=async()=>(await caches.keys()).filter(k=>k.startsWith(prefix));
let selection=null,processing=false;
async function current(){
  const list=await packs();
  for(const key of [name,...list.filter(k=>k!==name)]){
    if(list.includes(key)&&await caches.match(flag,{cacheName:key}))return key;
  }
  return '';
}
const stored=()=>selection||(selection=current().catch(()=>{selection=null;return '';}));
async function status(){
  const pack=await stored();
  return processing?'busy':pack===name?'ready':pack?'old':'empty';
}
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
async function savePack(send){
  if(await stored()===name)return;
  const cache=await caches.open(name);
  let complete=0,failed=false;
  const queue=files.slice();
  async function fill(){
    while(!failed&&queue.length){
      const path=queue.shift(),url=new URL(path,root);
      if(!url.href.startsWith(root))throw Error('path');
      try{
        const response=await fetch(url,{cache:'reload',credentials:'omit',redirect:'error'});
        if(!response.ok||response.status!==200)throw Error('missing file');
        const type=response.headers.get('content-type')||'';
        if(path!=='index.html'&&type.includes('text/html'))throw Error('invalid file');
        await cache.put(url,response);
        send({progress:Math.round(++complete*100/files.length)});
      }catch{failed=true;}
    }
  }
  await Promise.all([fill(),fill(),fill()]);
  if(failed||complete!==files.length){
    await caches.delete(name);selection=null;throw Error('incomplete');
  }
  await cache.put(flag,new Response(edition));
  selection=Promise.resolve(name);
  for(const k of await packs())if(k!==name)await caches.delete(k);
}
self.addEventListener('message',event=>{
  const port=event.ports[0],action=event.data?.airbeat;
  if(!port||!event.source?.url?.startsWith(root)||!['state','save','remove'].includes(action))return;
  const send=value=>{try{port.postMessage(value);}catch{}};
  event.waitUntil((async()=>{
    if(action==='state'||processing){send({status:await status()});return;}
    processing=true;
    try{
      if(action==='save')await savePack(send);
      else {
        for(const key of await packs())await caches.delete(key);
        selection=null;
      }
      processing=false;
      send({status:await status()});
    }catch{processing=false;selection=null;send({status:'error'});}
  })());
});
// Native media players may request only the bytes around the playback head.
async function mediaRange(response,range){
  if(!response||!range)return response;
  const parts=/^bytes=(\d*)-(\d*)$/.exec(range);
  if(!parts||(!parts[1]&&!parts[2]))return response;
  const body=await response.blob(),size=body.size;
  const from=parts[1]?+parts[1]:Math.max(0,size-Number(parts[2]));
  const to=parts[1]&&parts[2]?Math.min(size-1,Number(parts[2])):size-1;
  if(from>to||from>=size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  return new Response(body.slice(from,to+1),{status:206,headers:{
    'Content-Type':body.type||'audio/mpeg','Content-Length':String(to-from+1),'Accept-Ranges':'bytes',
    'Content-Range':'bytes '+from+'-'+to+'/'+size
  }});
}
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||!request.url.startsWith(root))return;
  const url=new URL(request.url);
  const path=url.pathname.slice(new URL(root).pathname.length)||'index.html';
  if(!allowed.has(path))return;
  event.respondWith((async()=>{
    const key=await stored();
    if(!key)return fetch(request);
    const read=()=>caches.match(root+path,{cacheName:key}).then(res=>mediaRange(res,request.headers.get('range'))).catch(()=>null);
    if(url.searchParams.has('v')){
      const refs=await cachedReferences(key);
      if(refs.size&&!refs.has(path+'?v='+url.searchParams.get('v')))return fetch(request);
      const saved=await read();
      if(saved)return saved;
    }
    if(key===name){
      const cached=await read();
      if(cached)return cached;
      selection=null;
    }
    // A previous pack remains usable offline until the player chooses to update it.
    try{return await fetch(request);}
    catch(e){const saved=await read();if(saved)return saved;throw e;}
  })());
});
