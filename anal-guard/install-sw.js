// No caches, analytics or access to media. Handle only the app's launch URL.
const root = new URL(self.registration.scope);
self.addEventListener('fetch',event=>{
  const {request}=event;
  if (request.mode!=='navigate' || request.method!=='GET') return;
  const url=new URL(request.url);
  if (url.origin!==root.origin || url.pathname!==root.pathname) return;
  event.respondWith(fetch(request).catch(()=>new Response(
    '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>항문 가드</title><main><h1>인터넷 연결을 확인해 주세요</h1><p>다시 연결한 뒤 항문 가드를 열어 주세요.</p><a href="./">다시 열기</a></main></html>',
    {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'},status:503}
  )));
});
