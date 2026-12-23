// Only our local Windows host exposes this bridge. No frames or timer values cross it.
export function trayHost(host, origin) {
  if (origin!=='https://guard.local' || !host?.postMessage) return;
  let previous;
  const send = value=>host.postMessage(value);
  class TrayNotification {
    static permission='granted';
    static async requestPermission(){return 'granted';}
    constructor(_,options) { send(options.silent ? 'remind-quiet':'remind'); }
    close(){ send('dismiss'); }
  }
  return {
    api:TrayNotification,
    showError(){send('show-error');},
    sync(mode) {
      if (previous===mode) return;
      send(mode);
      previous=mode;
    },
    bind(pause,log,afterStart=fn=>fn()) {
      host.addEventListener('message',event=>{
        // The reply follows all earlier mode changes on the same FIFO channel.
        if (event.data==='close-check') afterStart(()=>send('close-ready'));
        if (event.data==='pause') pause();
        if (event.data==='failed') log('Windows 알림 요청 실패');
        if (event.data==='hidden') log('시스템 트레이에서 측정 유지');
        if (event.data==='shown') log('Windows 알림 표시 확인');
      });
    }
  };
}
