export const reminder = '잠깐 일어날 시간입니다';

export function createAlerts(api, log, update) {
  let enabled = false, current, generation = 0;
  function permission() {
    if (!api?.requestPermission) return 'unsupported';
    try { return api.permission; } catch { return 'unsupported'; }
  }
  function close() {
    const old = current;
    current = undefined;
    try { old?.close(); } catch { log('PC 알림 닫기 실패'); }
  }
  function report(message) {
    log(message);
    update(message);
  }
  function configure(wanted, ask=false) {
    const request = ++generation;
    enabled = wanted;
    if (!wanted) {
      close();
      update('PC 알림 꺼짐 · 앱 화면의 알림은 유지돼요.');
      return;
    }
    function result(status) {
      if (generation !== request) return;
      if (status === 'granted') report('PC 알림 사용 중');
      else if (status === 'denied') report('PC 알림 차단됨 · 브라우저 권한을 확인해 주세요.');
      else if (status === 'unsupported') report('PC 알림 미지원 · 앱 화면에서 확인해 주세요.');
      else report('PC 알림 미허용 · 앱 화면에서 확인해 주세요.');
    }
    if (ask && permission() === 'default') {
      update('PC 알림 권한 확인 중');
      try {
        Promise.resolve(api.requestPermission()).then(result,()=>result('default'));
      } catch { result('default'); }
    } else result(permission());
  }
  function send(sound=true, localSound=false) {
    if (!enabled) return log('PC 알림 꺼짐');
    if (permission() !== 'granted') return report('PC 알림 권한 없음');
    close();
    try {
      const notice = new api(reminder,{tag:'break-reminder',silent:!sound || localSound});
      current = notice;
      report(!sound ? 'PC 알림 표시 요청 · 무음' : localSound ? 'PC 알림 표시 요청 · 웹 알림음' : 'PC 알림 표시 요청 · 시스템 소리');
      notice.onshow = () => {
        if (current === notice) report('브라우저에서 PC 알림 표시 확인');
      };
      notice.onerror = () => {
        if (current !== notice) return;
        current = undefined;
        report('PC 알림 실패 · 브라우저 권한을 확인하세요.');
      };
      notice.onclose = () => { if (current === notice) current = undefined; };
    } catch {
      report('PC 알림 실패 · 브라우저 권한을 확인하세요.');
    }
  }
  return {configure,send,close,permission};
}
