// Cache only the release allowlist for this game. Leave sibling projects untouched.
const prefix='roky-ddongmagochi-v1-'
const name=prefix+'ec8cf41f42bd38db'
const root=self.registration.scope
const assets=new Set(["engine.js","original.mjs","room.webp","a.webp","b.webp","icon-180.png","icon-192.png","icon-512.png","maskable.png","install.png","index.html","care.html","mark.svg","room.css","main.mjs","strings.mjs","install.mjs","art.mjs","companion.mjs","book.mjs","rules.mjs","store.mjs","app.webmanifest"].map(file=>new URL(file,root).href))
const entry=new URL('index.html',root).href
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(name).then(cache=>cache.addAll(
    Array.from(assets,url=>new Request(url,{cache:'reload',credentials:'omit'}))
  )))
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key)
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET')return
  const url=new URL(req.url)
  if(req.mode==='navigate')url.search=''
  url.hash=''
  const key=url.href===root?entry:url.href
  if(!assets.has(key))return
  event.respondWith(caches.open(name).then(cache=>cache.match(key)).then(file=>file||fetch(req)))
})
