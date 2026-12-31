// Wake locks are opt-in, scoped to the visible running timer and never saved.
const Session=(()=>{
  'use strict';
  const {tr}=Year;
  const {btn,icon}=Kit;
  const supported=()=>typeof navigator.wakeLock?.request==='function';
  function tools(t,left){
    const n=Math.min(5,180-t.minutes);
    return `<div class="session-tools">
      ${btn('timer-size',icon('expand')+tr('큰 화면'),'','', 'aria-pressed="false"')}
      ${left&&supported()?btn('timer-wake',icon('sun')+tr('화면 켜두기'),'','','aria-pressed="false"'):''}
      ${n>0?btn('timer-plus',icon('plus')+I18n.format('{0}분 연장',n),''):''}
    </div>
    <div class="session-message" role="status"></div>`;
  }
  function status(t,left){
    if(!left)return tr('집중을 마쳤어요. 기록하면 실천량에 더해져요.');
    if(t.start==null)return tr('잠시 쉬는 중이에요.');
    const end=new Date(Date.now()+left);
    return I18n.format('{0}에 종료 예정',Year.pad(end.getHours())+':'+Year.pad(end.getMinutes()));
  }
  function bind({$,s,dlg}){
    let enlarged=matchMedia('(max-width:820px),(max-height:540px)').matches;
    let requested=false,lock=null,waiting=false,epoch=0,hidden=false;
    let info='';
    const visible=()=>dlg.open&&!!$('.timer-view')&&!!s.data.timer;
    const active=()=>visible()&&!hidden&&!document.hidden&&s.data.timer.start!=null&&Practice.remaining(s.data.timer)>0;
    function paint(){
      const wake=$('[data-act="timer-wake"]'),size=$('[data-act="timer-size"]');
      if(size){
        size.innerHTML=icon(enlarged?'shrink':'expand')+(enlarged?tr('기본 화면'):tr('큰 화면'));
        size.setAttribute('aria-pressed',String(enlarged));
      }
      if(wake){
        wake.setAttribute('aria-pressed',String(!!lock));
        wake.disabled=!active()||waiting;
        wake.innerHTML=icon('sun')+(lock?tr('화면 유지 중'):tr('화면 켜두기'));
      }
      const el=$('.session-message');
      if(el)el.textContent=info;
    }
    function release(){
      epoch++;
      waiting=false;
      const last=lock;
      lock=null;
      last?.release().catch(()=>{});
    }
    async function update(){
      if(!requested||!active()){
        if(lock||waiting)release();
        paint();return;
      }
      if(waiting||lock){paint();return;}
      const id=++epoch;
      waiting=true;paint();
      try{
        const handle=await navigator.wakeLock.request('screen');
        if(id!==epoch||!active()||!requested){await handle.release();return;}
        lock=handle;
        handle.addEventListener('release',()=>{
          if(handle!==lock)return;
          lock=null;
          if(active()){
            requested=false;
            info=tr('기기에서 화면 유지를 해제했어요.');
          }
          paint();
        },{once:true});
      }catch{
        if(id===epoch){requested=false;info=tr('화면을 계속 켤 수 없어요. 절전 모드나 브라우저 설정을 확인해 주세요.');}
      }finally{
        if(id===epoch){waiting=false;paint();}
      }
    }
    function sync(){
      const show=visible();
      dlg.classList.toggle('immersive',show&&enlarged);
      if(!show||!Practice.remaining(s.data.timer)){requested=false;info='';}
      update();
    }
    function toggle(act){
      if(!visible())return;
      if(act==='timer-size'){enlarged=!enlarged;$('#pane').scrollTop=0;}
      if(act==='timer-wake'&&active()&&supported()&&!waiting){
        requested=!requested;info='';
      }
      sync();
    }
    document.addEventListener('visibilitychange',()=>update());
    window.addEventListener('pagehide',()=>{hidden=true;update();});
    window.addEventListener('pageshow',()=>{hidden=false;update();});
    return {sync,toggle};
  }
  return {tools,status,bind};
})();
