// Relocatable under any subfolder. The packager substitutes the version and asset list.
const root=self.registration.scope;
const prefix='haru-2027/'+encodeURIComponent(root)+'|';
const version=prefix+'f07c92716882c7';
const urls=["index.html", "assets/app-180.png", "assets/app-192.png", "assets/app-512.png", "assets/cover.jpg", "assets/fonts/NotoSerifKR-LICENSE.txt", "assets/fonts/NotoSerifKR.woff2", "assets/fonts/Pretendard-LICENSE.txt", "assets/fonts/PretendardVariable.woff2", "assets/mark.svg", "assets/pictures.js", "assets/qrcode.js", "css/agenda.css", "css/base.css", "css/challenge.css", "css/focus.css", "css/growth.css", "css/interface.css", "css/invite.css", "css/languages.css", "css/library.css", "css/paper.css", "css/phone.css", "css/practice.css", "css/recap.css", "css/tools.css", "js/agenda.js", "js/app.js", "js/cards.js", "js/focus.js", "js/growth.js", "js/i18n.js", "js/invite.js", "js/kit.js", "js/library.js", "js/messages.js", "js/model.js", "js/paper.js", "js/phone.js", "js/practice.js", "js/recap.js", "js/records.js", "js/studio-config.js", "js/studio.js", "js/views.js", "manifest.webmanifest", "install.js"].map(file=>new URL(file,root).href);
const index=new URL('index.html',root).href;
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll(urls.map(u=>new Request(u,{cache:'reload'})))));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys()){
      if(name.startsWith(prefix)&&name!==version)await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  url.search='';url.hash='';
  const key=url.href===root?index:url.href;
  if(!urls.includes(key))return;
  event.respondWith(caches.open(version).then(cache=>cache.match(key)).then(hit=>hit||fetch(event.request)));
});
