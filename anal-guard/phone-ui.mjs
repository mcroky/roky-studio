const $ = id => document.getElementById(id);
const labels = {
  accepted:'휴대폰 푸시 서비스 접수 완료', failed:'휴대폰 알림 요청 실패',
  expired:'휴대폰 연결 만료', limited:'5초 후 다시 시도해 주세요.',
  changed:'발송 중 연결 변경', unpaired:'휴대폰 미연결'
};
async function request(action) {
  const response = await fetch('/phone/'+action,{method:'POST',headers:{'X-Guard':'1'}});
  if (!response.ok) throw Error();
  return response.json();
}

export function initPhone(log) {
  if (!document.body.hasAttribute('data-phone')) return;
  const panel = $('phonePanel');
  const open = $('phoneOpen');
  let generation = 0, until, connected, busy = false;
  open.hidden = false;
  function hideCode() {
    until = undefined;
    $('ticket').hidden = true;
    $('qr').removeAttribute('src');
    $('pin').textContent = '';
  }
  async function refresh(action='status') {
    if (busy && action==='status') return;
    const id = ++generation;
    busy = true;
    try {
      const info = await request(action);
      if (id !== generation) return;
      if (!info.available) throw Error();
      if (connected !== info.connected && (connected!=null || info.connected))
        log(info.connected ? '휴대폰 연결 완료':'휴대폰 연결 종료');
      connected = info.connected;
      open.textContent = connected ? '휴대폰 연결됨':'휴대폰 연결';
      $('phoneState').textContent = connected ? '연결됨 · 잠금 화면에서 테스트 알림을 확인해 보세요.' : '휴대폰에서 QR을 스캔하고 알림을 허용하세요.';
      $('testPhone').hidden = $('unlink').hidden = !connected;
      $('issue').hidden = false;
      $('issue').textContent = connected ? '재연결 QR' : '새 QR 만들기';
      if (info.qr && panel.open) {
        until = info.validUntil;
        $('qr').src = 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(info.qr);
        $('pin').textContent = info.code.match(/.{4}/g).join(' ');
        $('ticket').hidden = false;
      }
      if (!until || until !== info.validUntil || until <= Date.now()) hideCode();
      if (until) $('valid').textContent = Math.ceil((until-Date.now())/1000)+'초 동안 유효 · 한 번만 사용';
      if (panel.open && !connected && !until) $('phoneState').textContent = '새 QR을 만들어 휴대폰을 연결하세요.';
    } catch {
      hideCode();
      $('phoneState').textContent = '임시 연결 서버를 확인해 주세요.';
      open.textContent = '휴대폰 연결 확인';
      $('issue').hidden = $('testPhone').hidden = $('unlink').hidden = true;
    } finally { if (id === generation) busy=false; }
  }
  async function notify() {
    let result;
    try { result = (await request('notify')).result; } catch {}
    const message = labels[result] || '휴대폰 연결 서버 응답 없음';
    if (result!=='unpaired' || panel.open) log(message);
    $('pushInfo').textContent = message;
    refresh();
  }
  open.onclick = async()=>{
    panel.showModal();
    $('pushInfo').textContent = '';
    await refresh('status');
    if (panel.open && connected===false && !busy) refresh('invite');
  };
  $('issue').onclick = ()=>refresh('invite');
  $('unlink').onclick = ()=>{ $('pushInfo').textContent=''; refresh('drop'); };
  $('testPhone').onclick = notify;
  panel.onclose = ()=>{
    hideCode();
    refresh('cancel');
  };
  setInterval(()=>{ if (panel.open) refresh(); },2000);
  refresh();
  return {notify};
}
