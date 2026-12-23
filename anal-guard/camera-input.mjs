// Never store device labels, IDs, or free-form driver errors in settings or logs.
const reasons = new Map([
  ['NotReadableError', '카메라에서 영상을 받을 수 없어요. 카메라 덮개를 열고 다른 앱의 카메라 사용을 중지해 주세요.'],
  ['TrackStartError', '카메라를 시작하지 못했어요. 다른 앱에서 사용 중인지 확인하세요.'],
  ['AbortError', '카메라 시작이 중단됐어요. 잠시 후 다시 시도해 주세요.'],
  ['OverconstrainedError', '선택한 카메라나 해상도를 사용할 수 없어요. 기본 카메라로 다시 시도해 주세요.'],
  ['InvalidStateError', '이 탭을 화면에 띄운 뒤 다시 시도해 주세요.'],
  ['SecurityError', '브라우저와 운영체제에서 카메라 사용을 허용했는지 확인해 주세요.']
]);

export function cameraInput(media, select, note) {
  let attempt, listing, ids = [], compatible = false;
  async function acquire(constraints) {
    const current = attempt = {};
    listing = undefined;
    const id = ids[select.selectedIndex - 1];
    const exactFront = constraints.video?.facingMode?.exact === 'user';
    const options = compatible && !exactFront
      ? {audio:false, video:id ? {deviceId:{exact:id}} : true}
      : constraints;
    try {
      return await media.getUserMedia(options);
    } catch (error) {
      current.code = reasons.has(error?.name) ? error.name : 'OpenError';
      throw error;
    }
  }
  function problem() {
    // A generic device error after acquisition is a stream setup / playback failure.
    const code = attempt?.code || 'PlaybackError';
    const hint = reasons.get(code) || (code === 'PlaybackError'
      ? '카메라는 열렸지만 영상 재생에 실패했어요. 이 탭에서 다시 시도해 주세요.'
      : '웹캠 연결과 브라우저의 카메라 설정을 확인한 뒤 다시 시도해 주세요.');
    return {code,hint};
  }
  async function list() {
    compatible = true;
    const request = listing = {};
    note.textContent = '사용할 수 있는 카메라를 확인하고 있어요.';
    let devices;
    try {
      devices = (await media.enumerateDevices()).filter(d=>d.kind==='videoinput' && d.deviceId);
    } catch { devices = []; }
    if (listing !== request) return;
    const previous = ids[select.selectedIndex - 1];
    ids = devices.map(d=>d.deviceId);
    select.options.length = 1;
    devices.forEach((d,i)=>select.add(new Option(d.label || '카메라 '+(i+1), String(i+1))));
    select.selectedIndex = ids.indexOf(previous)+1;
    note.textContent = devices.length
      ? '일반 웹캠을 선택해 보세요. IR·적외선 카메라는 피해 주세요.'
      : '목록이 없으면 브라우저 설정에서 카메라를 확인하세요. 기본 장치로 다시 시도할 수 있어요.';
  }
  return {acquire, problem, list};
}
