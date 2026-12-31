/* Only files inside this game's directory are eligible. No automatic bulk downloads.
   package.py stamps this list with the exact release assets and a content identifier. */
'use strict';
const edition='8508e89ca50c24c5f8';
const files=["index.html", "src/engine.js", "src/locale.js", "src/ui.js", "src/audio.js", "src/analyze.js", "src/library.js", "src/motion.js", "src/field.js", "src/practice.js", "src/lesson.js", "vendor/qrcode.js", "src/social.js", "src/offline.js", "src/device.js", "src/app.js", "style.css", "stage.css", "extras.css", "icon.svg", "manifest.webmanifest", "src/pose-worker.js", "assets/art/covers.webp", "assets/art/hero.webp", "assets/art/icon-192.png", "assets/art/icon-512.png", "assets/art/stage.webp", "assets/fonts/Barlow-LICENSE.txt", "assets/fonts/BarlowCondensed-ExtraBoldItalic.woff2", "assets/fonts/Pretendard-LICENSE.txt", "assets/fonts/PretendardVariable.woff2", "assets/music/drive.mp3", "assets/music/pixel.mp3", "assets/music/pulse.mp3", "assets/music/red.mp3", "assets/music/rush.mp3", "vendor/LICENSE-qrcode.txt", "vendor/LICENSE.txt", "vendor/NOTICE", "vendor/pose_landmarker_lite.task", "vendor/vision_bundle.mjs", "vendor/wasm/vision_wasm_internal.js", "vendor/wasm/vision_wasm_internal.wasm"];
// End of package manifest
const root=self.registration.scope;
const prefix='roky.airbeat@'+root+'#';
const name=prefix+edition;
const flag=root+'__airbeat_ready__';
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
  const path=new URL(request.url).pathname.slice(new URL(root).pathname.length)||'index.html';
  if(!allowed.has(path))return;
  event.respondWith((async()=>{
    const key=await stored();
    if(!key)return fetch(request);
    const read=()=>caches.match(root+path,{cacheName:key}).then(res=>mediaRange(res,request.headers.get('range'))).catch(()=>null);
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
