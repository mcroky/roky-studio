import {cameraOptions} from './camera.mjs';
import {installer} from './installer.mjs';

const $=id=>document.getElementById(id);
const button=$('installApp'), dialog=$('installDialog'), action=$('installNow');
const mobile=!!cameraOptions(navigator).video.facingMode;
const apple=/iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  navigator.userAgentData?.platform==='iOS' ||
  (/Mac/i.test(navigator.platform) && navigator.maxTouchPoints>1);
const standalone=matchMedia('(display-mode: standalone), (display-mode: minimal-ui)');
const scanner=new URL(location.href).searchParams.get('install')==='1';
const embedded=/KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|; wv\)/i.test(navigator.userAgent);
function showGuide() {
  if (!dialog.open) dialog.showModal();
}
function start() {
  if (standalone.matches || navigator.standalone || location.origin==='https://guard.local') return;
  button.hidden=false;
  if (!mobile) {
    button.onclick=showGuide;
    return;
  }
  $('installLabel').textContent='앱 설치';
  $('installQRIcon').hidden=true;
  $('installDownload').hidden=false;
  $('installDesktop').hidden=true;
  $('installTitle').textContent='홈 화면에 항문 가드 추가';
  $(apple?'installApple':'installAndroid').hidden=false;
  $('installLimit').textContent='Android 설치 앱은 화면이 숨겨져도 영상 수신 중에는 감지를 이어가요. PC와 자동으로 연결되지는 않아요.';
  const flow=installer(state=>{
    const busy=state==='busy';
    button.disabled=action.disabled=busy;
    action.hidden=!flow.ready && !busy;
    if (state==='installed') {
      button.hidden=true;
      dialog.close();
    } else if (state==='guide') showGuide();
  });
  button.onclick=action.onclick=flow.tap;
  window.addEventListener('appinstalled',flow.installed);
  standalone.addEventListener?.('change',()=>{ if (standalone.matches) flow.installed(); });
  if (!apple && !embedded) {
    window.addEventListener('beforeinstallprompt',e=>{
      if (typeof e.prompt!=='function') return;
      e.preventDefault();
      flow.offer(async()=>{
        const choice=await e.prompt();
        return (choice ?? await e.userChoice)?.outcome==='accepted';
      });
    });
    if (typeof navigator.install==='function') flow.offer(async()=>{
      await navigator.install();
      return true;
    });
  }
  if (scanner) showGuide();
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./install-sw.js',{scope:'./'}).catch(()=>{
      $('installOffline').hidden=false;
    });
  }
}
$('installClose').onclick=()=>dialog.close();
start();
