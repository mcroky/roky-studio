// The browser decides whether to offer installation. Manual steps always remain available.
const Phone=(()=>{
  'use strict';
  const {tr}=Year;
  const {btn,esc,icon}=Kit;
  const standalone=matchMedia('(display-mode: standalone)');
  const isStandalone=()=>standalone.matches||navigator.standalone===true;
  const apple=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const android=/Android/i.test(navigator.userAgent);
  const mobile=apple||android;
  const embedded=/KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(|Line\/|; wv\)/i.test(navigator.userAgent);
  const local=location.protocol==='file:';
  const store=()=>document.documentElement.dataset.offline;
  function bind({$,modal,toast,error}){
    let request=null,installed=isStandalone(),os=apple?'apple':'android';
    const top=$('#phone-button');
    top.innerHTML=icon('phone')+tr('앱 설치');
    function refresh(){
      top.hidden=installed;
      const native=$('#native-install');
      if(native)native.hidden=!request||installed;
      const ready=$('#install-done');
      if(ready)ready.hidden=!installed;
      const manual=$('#install-device');
      if(manual)manual.hidden=installed;
    }
    refresh();
    window.addEventListener('beforeinstallprompt',e=>{
      e.preventDefault();request=e;refresh();
    });
    window.addEventListener('appinstalled',()=>{
      installed=true;request=null;refresh();toast(tr('설치가 완료됐어요. 홈 화면에서 하루한칸을 열어 보세요.'));
    });
    standalone.addEventListener('change',()=>{installed=isStandalone();refresh();});
    function how(){
      return os==='apple'?`<li><span>${tr('이 페이지를')} <b>Safari</b>${tr('에서 열어요.')}</span></li>
          <li><span>${tr('메뉴에서')} <b>${icon('upload')} ${tr('공유')}</b>${tr('를 눌러요.')}</span></li>
          <li><span><b>${tr('홈 화면에 추가')}</b>${tr('를 선택하고')} <b>${tr('웹 앱으로 열기')}</b>${tr('를 켠 뒤')} <b>${tr('추가')}</b>${tr('를 눌러요.')}</span></li>`:
        `<li><span>${tr('이 페이지를')} <b>Chrome</b>${tr('에서 열어요.')}</span></li>
          <li><span>${tr('오른쪽 위')} <b>${icon('more')} ${tr('더보기')}</b>${tr('를 눌러요.')}</span></li>
          <li><span><b>${tr('홈 화면에 추가')}</b> ${tr('또는')} <b>${tr('설치 및 바로가기 만들기')}</b>${tr('를 선택하고')} <b>${tr('설치')}</b>${tr('를 눌러요.')}</span></li>`;
    }
    function instructions(){
      return `<div class="install-tabs" role="group" aria-label="${tr('휴대폰 종류')}">
        ${btn('phone-os','Android','','android','aria-pressed="'+(os==='android')+'"')}
        ${btn('phone-os','iPhone · iPad','','apple','aria-pressed="'+(os==='apple')+'"')}</div>
        <ol class="phone-steps">${how()}</ol>
        ${os==='apple'?`<details class="ios-more"><summary>${tr('설치 메뉴가 없을 때')}</summary><p class="hint">${tr('홈 화면에 추가가 보이지 않으면 공유 목록 맨 아래에서 동작 편집을 눌러 추가해 주세요.')}</p></details>`:''}`;
    }
    function panel(){
      return `<div id="install-panel">
        <div class="invite-sunset install-identity"><img src="${$('.brand img').src}" alt=""><div><h3>${tr('하루한칸')}</h3><p>${tr('2027 · 나의 365일 실천 기록')}</p></div></div>
        <p id="install-done" class="phone-tip" hidden>${icon('check')}${tr('이 기기에 설치된 앱입니다.')}</p>
        <button type="button" data-act="install-now" id="native-install" class="primary wide" hidden>${icon('save')}${tr('이 기기에 설치하기')}</button>
        ${local?`<a class="secondary wide open-haru" href="${Invite.base}" rel="noopener noreferrer" target="_blank" aria-label="${tr('하루한칸 설치 페이지 새 탭에서 열기')}">${tr('설치 페이지 열기')} ${icon('up')}</a>`:''}
        ${embedded?`<div class="phone-tip"><div><b>${tr('외부 브라우저에서 열기')}</b><p>${tr('메신저 안에서는 설치 메뉴가 보이지 않을 수 있어요. 아래 주소를 복사해 Safari나 Chrome에서 열어 주세요.')}</p></div></div>`:''}
        <details class="install-qr" ${mobile&&!local?'':'open'}>
          <summary>${tr('휴대폰으로 QR 코드 스캔')}</summary>
          <div class="scan-card"><canvas width="512" height="512" id="install-canvas" role="img" aria-label="${tr('하루한칸 설치 QR 코드')}"></canvas>
            <div><p>${tr('휴대폰 카메라로 스캔해 설치 페이지를 여세요.')}</p>${btn('install-file',icon('save')+tr('QR 이미지 저장'),'plain')}</div></div>
        </details>
        <section id="install-device">${instructions()}</section>
        <div class="phone-link"><input aria-label="${tr('하루한칸 주소')}" readonly value="${Invite.base}">${btn('copy-app-url',icon('copy')+tr('주소 복사'),'secondary')}</div>
        <p class="hint">${tr('앱에서 기록을 시작하세요. 기기나 브라우저를 바꿀 때는 설정에서 백업 파일을 옮겨 주세요.')}</p>
        ${store()?'<p id="offline-note" class="hint" role="status">'+esc(store())+'</p>':''}
        <p class="error" role="alert"></p></div>`;
    }
    async function action(act,value){
      try{
        if(act==='install'){
          modal(tr('홈 화면에 설치'),panel());
          Invite.drawCode($('#install-canvas').getContext('2d'),Invite.qr(Invite.base),0,0,512);
          refresh();
        }else if(act==='phone-os'){
          os=value;
          $('#install-device').innerHTML=instructions();
          $('[data-act="phone-os"][aria-pressed=true]').focus({preventScroll:true});
        }else if(act==='install-now'&&request){
          const prompt=request;
          request=null;refresh();
          await prompt.prompt();
          const result=await prompt.userChoice;
          if(result?.outcome==='dismissed')toast(tr('나중에 브라우저 메뉴에서 설치할 수 있어요.'));
        }else if(act==='install-file'){
          Records.download(await Invite.poster(Invite.base),tr('하루한칸-설치.png'));
        }else if(act==='copy-app-url'){
          try{await navigator.clipboard.writeText(Invite.base);toast(tr('설치 주소를 복사했어요.'));}
          catch{const input=$('.phone-link input');if(input){input.focus();input.select();toast(tr('선택한 주소를 복사해 주세요.'));}}
        }
      }catch(e){if(e.name!=='AbortError')error(Error(tr('브라우저 메뉴에서 홈 화면에 추가해 주세요.')));}
    }
    return {action};
  }
  return {bind};
})();
