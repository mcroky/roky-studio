// Register only in the standalone web package, never in a local HTML file.
(()=>{
  const tr=I18n.text;
  function status(message){
    document.documentElement.dataset.offline=message;
    const note=document.querySelector('#offline-note');
    if(note)note.textContent=message;
  }
  if(!window.isSecureContext||!('serviceWorker' in navigator)||location.protocol==='file:'){
    status(tr('이 주소에서는 오프라인 설치를 지원하지 않아요. 인터넷 연결 없이 쓰려면 단일 HTML 파일을 사용하세요.'));
    return;
  }
  status(tr('오프라인 사용을 준비하고 있어요.'));
  window.addEventListener('load',async()=>{
    try{
      const worker=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
      if(worker.installing)worker.installing.addEventListener('statechange',e=>{
        if(e.target.state==='redundant'&&!worker.active)status(tr('오프라인 파일 준비에 실패했어요. 연결 상태를 확인한 뒤 다시 열어 주세요.'));
      });
      await navigator.serviceWorker.ready;
      status(tr('오프라인 준비 완료 · 이 브라우저에서 인터넷 연결 없이 다시 열 수 있습니다.'));
    }catch{
      status(tr('오프라인 파일을 준비하지 못했습니다. 연결된 상태에서는 이용할 수 있어요.'));
    }
  });
})();
