import {cameraOptions} from './camera.mjs';
import {installer} from './installer.mjs?v=038';

const $=id=>document.getElementById(id);
const button=$('installApp'), label=$('installLabel'), dialog=$('installDialog');
const status=$('installStatus'), help=$('installHelp');
const standalone=matchMedia('(display-mode: standalone), (display-mode: minimal-ui)');
const apple=/iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  navigator.userAgentData?.platform==='iOS' ||
  (/Mac/i.test(navigator.platform) && navigator.maxTouchPoints>1);
const scan=new URL(location.href).searchParams.get('install')==='1';

function start() {
  if (standalone.matches || navigator.standalone || location.origin==='https://guard.local') return;
  if (!cameraOptions(navigator).video.facingMode) {
    button.hidden=false;
    button.onclick=()=>dialog.showModal();
    $('installClose').onclick=()=>dialog.close();
    return;
  }

  $('installQRIcon').hidden=true;
  $('installDownload').hidden=false;
  $(apple?'installApple':'installAndroid').hidden=false;
  const direct=typeof navigator.install==='function' ? async()=>{
    await navigator.install();
    return true;
  } : undefined;
  const flow=installer(render,direct);

  function render(state) {
    const busy=state==='busy';
    const done=state==='installed';
    const expanded=state==='guide' && help.hidden;
    help.hidden=!expanded;
    button.setAttribute('aria-disabled',String(busy));
    if (!flow.ready && !busy) {
      button.setAttribute('aria-controls',help.id);
      button.setAttribute('aria-expanded',String(expanded));
    } else {
      button.removeAttribute('aria-controls');
      button.removeAttribute('aria-expanded');
    }
    label.textContent=busy?'설치 확인 중':flow.ready?'앱 설치':expanded?'안내 닫기':'설치 방법';
    status.textContent=done?'홈 화면에서 항문 가드를 열어 주세요.':
      state==='dismissed'?'설치를 완료하지 않았어요.':
      scan && state==='ready'?'앱 설치를 누르고 휴대폰에서 확인해 주세요.':
      scan && state==='idle' && !apple?'설치할 수 있으면 ‘앱 설치’ 버튼이 표시돼요.':'';
    if (done && document.activeElement===button) status.focus();
    button.hidden=done;
  }

  button.onclick=flow.tap;
  window.addEventListener('appinstalled',flow.installed);
  standalone.addEventListener?.('change',()=>{if (standalone.matches) flow.installed();});
  window.addEventListener('beforeinstallprompt',event=>{
    if (typeof event.prompt!=='function') return;
    event.preventDefault();
    flow.offer(async()=>{
      const choice=await event.prompt();
      return (choice ?? await event.userChoice)?.outcome==='accepted';
    });
  });
  render(flow.ready?'ready':'idle');

  // Only a positive match for this manifest is evidence of an existing install.
  // An absent prompt can also mean Chrome is still checking eligibility.
  async function checkInstalled() {
    if (flow.done || typeof navigator.getInstalledRelatedApps!=='function') return;
    try {
      const apps=await navigator.getInstalledRelatedApps();
      const manifest=document.querySelector('link[rel="manifest"]').href;
      if (apps.some(app=>app.platform==='webapp' && app.url &&
          new URL(app.url,manifest).href===manifest)) flow.installed();
    } catch { /* Private mode or unsupported platform. Keep the normal prompt path. */ }
  }
  checkInstalled();
  window.addEventListener('pageshow',event=>{if (event.persisted) checkInstalled();});
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./install-sw.js',{scope:'./'}).catch(()=>{
      $('installOffline').hidden=false;
    });
  }
}
start();
