(function(A){
  'use strict';
  const {t,icon,$}=A;
  const portable=!!window.AIR_FILES;
  const supported=!portable&&window.isSecureContext&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol);
  let state=portable?'portable':supported?'loading':'blocked';
  let progress=0,pending=false,worker=null;
  const statusKey={portable:'offlinePortable',loading:'loading',empty:'offlineInfo',ready:'offlineReady',
    old:'offlineOld',error:'offlineError',busy:'offlineBusy',blocked:'offlineBlocked'};
  function html(){
    return '<div class="storagePanel" id="offline">'+controls()+'</div>';
  }
  function controls(){
    let buttons='';
    if(['empty','error','old'].includes(state))buttons='<button id="saveOffline" class="flat">'+icon('save')+t(state==='old'?'offlineUpdate':'offlineSave')+'</button>';
    if(['ready','old'].includes(state))buttons+='<button id="clearOffline" class="flat">'+t('offlineRemove')+'</button>';
    return '<h3>'+icon('save')+t('offline')+'</h3><p class="note" id="offlineStatus" role="status">'+t(statusKey[state],progress)+'</p>'+
      '<div class="packActions">'+buttons+'</div>';
  }
  function update(next){
    state=next;
    if($('offline'))$('offline').innerHTML=controls();
  }
  function send(action){
    return new Promise((resolve,reject)=>{
      const channel=new MessageChannel();
      let timer;
      const cancel=()=>{clearTimeout(timer);channel.port1.close();};
      const timeout=()=>{clearTimeout(timer);timer=setTimeout(()=>{cancel();reject(Error('timeout'));},60000);};
      timeout();
      channel.port1.onmessage=({data})=>{
        if(data.status){cancel();resolve(data.status);}
        else if(typeof data.progress==='number'){
          timeout();progress=data.progress;
          if($('offlineStatus'))$('offlineStatus').textContent=t('offlineBusy',progress);
        }
      };
      worker.postMessage({airbeat:action},[channel.port2]);
    });
  }
  async function request(action='state'){
    if(pending||!worker)return;
    pending=true;
    progress=0;
    if(action!=='state')update('busy');
    try{
      const result=await send(action);
      update(result);
      if(result==='busy')setTimeout(()=>request(),1400);
    }catch{update(action==='state'?'blocked':'error');}
    finally{pending=false;}
  }
  async function init(){
    if(!supported)return;
    try{
      const scope=new URL('./',location.href).href;
      await navigator.serviceWorker.register('./sw.js',{scope,updateViaCache:'none'});
      const ready=await navigator.serviceWorker.ready;
      if(ready.scope!==scope||!ready.active)throw Error('scope');
      worker=ready.active;
      await request();
    }catch{update('blocked');}
  }
  if(supported){
    navigator.serviceWorker.addEventListener('controllerchange',()=>{
      const control=navigator.serviceWorker.controller;
      if(control?.scriptURL===new URL('./sw.js',location.href).href){worker=control;request();}
    });
    window.addEventListener('load',init,{once:true});
  }
  A.offline={html,request};
})(window.Air);
