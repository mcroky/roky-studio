import {makeCamera} from './camera.mjs';
import {cameraInput} from './camera-input.mjs';
import {frameDriver} from './frames.mjs?v=037';
import {loadDetector} from './vision.mjs';
import {postureTracker,movementLevel} from './posture.mjs';
import {MAX_GAP} from './timer.mjs';
import {messages} from './messages.mjs';
import {initPhone} from './phone-ui.mjs';
import {createAlerts} from './alerts.mjs?v=034';
import {repeatSound} from './repeat.mjs';
import {createChime} from './chime.mjs';
import {trayHost} from './tray.mjs';
import {storage,dayKey} from './storage.mjs';

const $ = id => document.getElementById(id);
const video = document.querySelector('video');
const clock = () => Math.trunc(performance.now());
const pad = n => String(n).padStart(2,'0');
const format = ms => [Math.floor(ms/3600000),Math.floor(ms/60000)%60,Math.floor(ms/1000)%60].map(pad).join(':');
function countdown(ms) {
  const sec = Math.max(0,Math.ceil(ms/1000));
  return Math.floor(sec/60)+'분 '+pad(sec%60)+'초';
}
function put(id,text) {
  if ($(id).textContent !== text) $(id).textContent = text;
}

let auto = true, manual = false, showVideo = false;
let state = 'idle', tracker, lastFrame, lastWall, lastMinute = 0;
let logStart = clock(), savedAt = 0, session, restComplete = false;
let accessing = false, release, pendingClose;
function finishAccess() {
  accessing=false;
  const reply=pendingClose;
  pendingClose=undefined;
  reply?.();
}
const tray = trayHost(window.chrome?.webview,location.origin);
const androidApp = !tray && (navigator.userAgentData?.platform==='Android' || /Android/i.test(navigator.userAgent)) &&
  matchMedia('(display-mode: standalone), (display-mode: minimal-ui)').matches;
let hiddenFrameCount;
if (androidApp) put('backgroundNote','앱을 전환하거나 잠가도 영상이 들어오면 계속 감지해요. 멈추려면 일시정지를 누르세요.');
const autoLaunch = !!tray && window.guardAutoLaunch===true;
let waitingForSeat = false;
let shortRest = false;
if (tray) {
  put('backgroundNote','측정 중 X를 누르면 트레이에서 계속 감지해요. 트레이 아이콘을 우클릭하면 일시정지하거나 종료할 수 있어요.');
  put('backgroundHelp','측정 중 닫기(X)를 누르면 카메라가 켜진 채 트레이에서 계속 동작해요. 트레이 아이콘을 두 번 눌러 창을 열거나 우클릭해서 일시정지 또는 종료하세요. 측정하지 않을 때 X를 누르면 앱이 종료돼요.');
  if (autoLaunch) put('backgroundNote','자동 감지가 켜져 있어요. X를 누르면 트레이에서 계속 감지해요. 트레이를 우클릭하면 일시정지하거나 자동 실행을 끌 수 있어요.');
  put('saveNote','설정과 오늘의 기록은 이 PC의 트레이 앱에만 저장해요.');
  put('pcHelp','Windows 알림 설정에서 이 앱의 알림을 허용하세요.');
}
const store = storage(problem => {
  const note = problem === 'invalid' ? '잘못된 저장값을 제외했어요.' : '브라우저 저장이 제한되어 이 창에서만 적용돼요.';
  put('saveNote',note);
  put('storageWarning',note);
  $('storageWarning').hidden = false;
  if (session) log(note);
},!!tray);
let config = store.config();
session = store.load(Date.now());
const phone = initPhone(log);
const alerts = createAlerts(tray?.api ?? window.Notification,log,message=>{
  put('alertInfo',message);
  const ready = config.pc && alerts.permission()==='granted';
  $('testPC').hidden = !ready;
  put('pcText',ready ? 'PC 알림 켜짐' : config.pc ? 'PC 알림 권한 확인' : 'PC 알림 설정');
});
const chime = tray ? null : createChime(window.AudioContext || window.webkitAudioContext, message=>{
  log(message);
  put('soundInfo',message);
  put('soundFeedback',message);
});
const repeats = repeatSound(
  () => { log('5초 반복 알림음'); chime.play(); },
  () => !!chime && config.sound && due() && (manual==='seat' || (camera.running && state==='sitting')),
  clock, () => Date.now()
);
function sendReminder(sound) {
  const local = !!(sound && chime?.play());
  alerts.send(sound,local);
}
function syncSound() {
  $('sampleSound').hidden = $('listen').hidden = !!tray;
  $('sampleSound').disabled = !$('sound').checked;
  put('listen',config.sound ? '알림음 미리듣기' : '알림음 꺼짐 · 설정');
  if (tray) put('soundHelp','Windows 알림 소리를 사용해요. PC 알림을 켜고 테스트하세요.');
}
function stopSound() {
  chime?.stop();
  put('soundInfo','');
  put('soundFeedback','');
}
$('testPC').onclick = () => sendReminder($('sound').checked);
$('sampleSound').onclick = () => { if ($('sound').checked) chime?.play(); };
$('listen').onclick = () => {
  if (config.sound) chime?.play();
  else $('pcState').click();
};
$('sound').onchange = () => {
  if (!$('sound').checked) stopSound();
  syncSound();
};
syncSound();
const movementNames = ['매우 좁게','좁게','기본','넓게','매우 넓게'];
const movementInput = $('movement');
const restStates = ['standing','away','manualRest'];
const isRunning = () => !!manual || camera.running;
const due = () => session.elapsed >= config.minutes*60000;

function log(message) {
  const entry = document.createElement('li');
  const time = document.createElement('span');
  time.textContent = format(clock()-logStart);
  const elapsed = document.createElement('span');
  elapsed.textContent = format(session.elapsed);
  const label = document.createElement('strong');
  label.textContent = message;
  entry.append(time,label,elapsed);
  $('events').prepend(entry);
  if ($('events').childElementCount > 100) $('events').lastChild.remove();
  put('count',String($('events').childElementCount));
}

function save() {
  store.saveDay(session.snapshot());
  savedAt = clock();
}

function renderStats() {
  const data = session.snapshot();
  put('longest',format(data.longest));
  put('total',format(data.total));
  put('breaks',String(data.breaks));
  put('today',new Date(data.day).toLocaleDateString('ko-KR',{month:'long',day:'numeric'}));
}

function renderTime() {
  const resting = restStates.includes(state) && session.elapsed > 0;
  const complete = restStates.includes(state) && restComplete;
  const limit = (resting ? config.duration : config.minutes)*60000;
  const progress = $('progress');
  put('elapsed',format(session.elapsed));
  progress.max = limit;
  progress.value = complete ? limit : Math.min(limit,resting ? session.rest : session.elapsed);
  progress.dataset.rest = resting || complete ? 'yes':'no';
  progress.setAttribute('aria-label',resting || complete ? '휴식 진행률':'착석 목표 진행률');
  put('nextLabel',complete ? '다음 측정' : resting ? '초기화까지' : '다음 휴식까지');
  put('remaining',complete ? '착석 대기 중' : resting ? countdown(limit-session.rest)
    : due() ? '휴식할 시간이에요' : countdown(limit-session.elapsed));
  $('reminder').hidden = !(due() && ['sitting','manual'].includes(state));
  $('manualBreak').hidden = !manual || !session.elapsed;
  put('manualBreak',manual === 'rest' ? '착석 재개':'휴식 시작');
  $('reset').hidden = !session.elapsed && !isRunning();
  renderStats();
}

function display(next) {
  let [label,hint,tone] = messages[next];
  const access = !tray && auto && ['idle','asking','denied','device','ended'].includes(next);
  $('permissionNote').hidden = !access;
  if (access) {
    const blocked = next==='denied';
    const failed = next==='device' || next==='ended';
    put('permissionTitle',failed ? '이미 권한을 허용했다면' : blocked ? '카메라 권한을 확인해 주세요' : '착석 감지에 카메라를 사용해요');
    put('permissionDetail',failed
      ? '다른 탭이나 앱에서 진행 중인 카메라 측정을 먼저 멈춰 주세요. 화상회의와 트레이 앱도 확인하세요.'
      : blocked || next==='asking'
        ? '요청창이 뜨면 허용을 눌러 주세요. 창이 없으면 주소창 왼쪽의 사이트 설정에서 카메라를 허용하고 새로고침하세요.'
        : '관리 시작을 누른 뒤 브라우저에서 카메라 사용을 허용해 주세요. 이미 허용했다면 바로 연결돼요.');
  }
  const retry = ['device','ended','missing'].includes(next);
  if (next==='device') {
    const problem = input.problem();
    hint = problem.hint;
    label += ' · ' + problem.code;
  }
  $('cameraRetry').hidden = !retry || camera.frontOnly;
  if (waitingForSeat && (next==='align' || next==='ready')) {
    label='착석 대기 중';
    hint='의자에 앉아 얼굴과 양쪽 어깨가 보이면 자동으로 측정을 시작해요.';
  }
  if (shortRest && ['sitting','manual'].includes(next))
    hint = '휴식이 '+config.duration+'분보다 짧아 이전 착석 시간에서 이어가요.';
  if (restStates.includes(next)) {
    if (restComplete) {
      label = '휴식 완료';
      hint = '다시 앉으면 0초부터 자동으로 측정해요.';
      tone = 'active';
    } else if (!session.elapsed) {
      hint = '앉으면 자동으로 측정을 시작해요.';
    } else {
      hint = config.duration+'분간 쉬면 착석 시간이 초기화돼요.';
    }
  }
  if (state !== next) log(next==='device' || (waitingForSeat && next==='align') ? label : messages[next][0]);
  state = next;
  put('state',label);
  $('state').dataset.tone = tone || 'quiet';
  put('hint',next === 'calibrating' ? hint+' '+Math.round(tracker.progress*100)+'%' : hint);
  const live = !!video.srcObject;
  $('backgroundNote').hidden = !tray && (!auto || (camera.frontOnly && !androidApp));
  tray?.sync(manual ? 'manual' : !camera.running ? 'idle' :
    ['asking','loading'].includes(state) ? 'pending' : state==='stalled' ? 'stalled':waitingForSeat ? 'waiting':'camera');
  if (autoLaunch && document.hidden && ['busy','lockError','unsupported','ended','model','device','denied','missing'].includes(next))
    tray.showError();
  video.hidden = !(live && showVideo);
  $('mascot').hidden = !video.hidden;
  $('camera').classList.toggle('live',live);
  put('cameraLabel',!auto ? '카메라 미사용' : live ? '카메라 켜짐' :
    camera.running ? '권한 확인 중' : '카메라 꺼짐');
  $('start').querySelector('use').setAttribute('href','icons.svg#'+(isRunning() ? 'pause':'play'));
  $('start').querySelector('span').textContent = isRunning() ? (['asking','loading'].includes(state) ? '시작 취소':'일시정지')
    : retry ? '카메라 다시 시도' : session.elapsed ? '이어서 시작' : auto ? '관리 시작' : '타이머 시작';
  renderTime();
}

function interrupt(reason) {
  repeats.interrupt();
  if (session.rest) log('휴식 중단 · 착석 시간 유지');
  session.interrupt();
  tracker?.interrupt();
  alerts.close();
  display(reason);
}

function takeSample(kind,shown,time,wall) {
  const result = session.observe(kind,time,wall,config.minutes*60000,config.duration*60000);
  if (chime) repeats.observe(kind,time,wall,result.gap,result.remind);
  if (result.firstOfDay) log('새 날짜 · 오늘 통계 시작');
  if (result.gap) log('시간 간격 이상 · 구간 제외');
  if (result.cancelled) log('휴식 중단 · 착석 시간 유지');
  if (kind === 'seat') restComplete = false;
  if (kind === 'rest') {
    if (!restStates.includes(state)) stopSound();
    alerts.close();
    shortRest = session.elapsed > 0;
  }
  if (result.completed) {
    restComplete = true;
    shortRest = false;
    log('휴식 완료 · 착석 시간 자동 초기화');
  }
  if (result.remind) {
    log('휴식 시점 도달 · 화면 표시');
    sendReminder(config.sound);
    phone?.notify();
  }
  const minute = Math.floor(session.elapsed/60000);
  if (minute && minute !== lastMinute) log('착석 시간 확인');
  lastMinute = minute;
  if (result.completed || result.remind || result.firstOfDay || time-savedAt >= 1000) save();
  if (result.completed && manual) return pause('manualDone');
  if (result.gap && manual) return pause('sleep');
  if (state !== shown || shown === 'calibrating' || result.completed) display(shown);
  else renderTime();
}

function presentedFrames() {
  const quality=video.getVideoPlaybackQuality?.();
  return quality?.totalVideoFrames-(quality?.droppedVideoFrames??0);
}

function sample(points) {
  const time = clock(), wall = Date.now();
  const track = video.srcObject?.getVideoTracks()[0];
  if (document.hidden && androidApp && !frames.decoded) {
    // currentTime alone can advance without new images.
    const count=presentedFrames();
    const fresh=Number.isFinite(count) && count>hiddenFrameCount;
    hiddenFrameCount=count;
    if (!fresh) {
      if (time-lastFrame>MAX_GAP && state!=='stalled') interrupt('stalled');
      return;
    }
  }
  if (!track || track.muted || track.readyState==='ended' || (document.hidden && camera.frontOnly && !androidApp)) {
    if (state !== 'stalled') interrupt('stalled');
    return;
  }
  const next = tracker.observe(points,time,wall,video.videoWidth/video.videoHeight,config.movement);
  if (tracker.calibrated) waitingForSeat=false;
  lastFrame = time;
  lastWall = wall;
  const shown = next === 'unknown' && tracker.checking ? 'checking' : next;
  const kind = next === 'sitting' ? 'seat' : restStates.includes(next) ? 'rest' : 'unknown';
  takeSample(kind,shown,time,wall);
}

function finishRun(reason) {
  repeats.stop();
  shortRest=false;
  stopSound();
  waitingForSeat=false;
  interrupt(reason);
  save();
  release?.();
  release = undefined;
}

const frames = frameDriver(video,()=>{
  if (camera.running && state!=='stalled') interrupt('stalled');
});
const input = cameraInput(navigator.mediaDevices, $('cameraSelect'), $('cameraHelp'));
$('refreshCameras').onclick = input.list;
const camera = makeCamera({
  device:navigator, video:frames.source,
  acquire:input.acquire,
  load:async()=>frames.wrap(await loadDetector()),
  schedule:frames.schedule,
  cancel:frames.cancel,
  status:status => {
    if (status === 'active') {
      hiddenFrameCount=undefined;
      const direct = frames.start(!camera.frontOnly || androidApp);
      log(direct ? '카메라 프레임 직접 감지' : '비디오 재생 기반 감지');
      lastFrame = clock();
      lastWall = Date.now();
      display('ready');
    } else if (camera.running) interrupt(status);
    else {
      finishRun(status);
      if (!$('cameraRetry').hidden) input.list();
    }
  },
  sample
});

function pause(reason) {
  if (camera.running) camera.stop(reason);
  else if (manual) {
    manual = false;
    finishRun(reason);
  } else display(reason);
}
tray?.bind(()=>{
  if (isRunning()) pause(manual ? 'manualPause':'paused');
},log,reply=>{
  if (accessing) pendingClose=reply;
  else reply();
});

// A second tab can view today's counters without starting a second reminder stream.
async function exclusive(action, allowHidden=false) {
  if (accessing) return;
  if (isRunning()) return action();
  accessing = true;
  const run = () => {
    if (document.hidden && !allowHidden) return;
    session = store.load(Date.now(),session);
    lastMinute = Math.floor(session.elapsed/60000);
    action();
  };
  try {
    if (!navigator.locks?.request) return run();
    await navigator.locks.request('anal-guard.measure.v1',{ifAvailable:true}, lock=>{
      if (!lock) return display('busy');
      const done = new Promise(resolve=>{ release = resolve; });
      run();
      if (!isRunning()) release = undefined;
      else {
        finishAccess();
        return done;
      }
    });
  } catch {
    pause('lockError');
  } finally {
    finishAccess();
  }
}

function manualTick() {
  takeSample(manual,manual === 'rest' ? 'manualRest':'manual',clock(),Date.now());
}
function startMeasurement(onLaunch=false) {
  if (isRunning() || accessing || (onLaunch && (!autoLaunch || !auto))) return;
  exclusive(()=>{
    restComplete = false;
    session.interrupt();
    if (!auto) {
      manual = 'seat';
      return manualTick();
    }
    if (!navigator.mediaDevices?.getUserMedia) return display('unsupported');
    waitingForSeat=onLaunch;
    tracker = postureTracker(onLaunch);
    if (onLaunch) log('Windows 자동 감지 시작');
    camera.start();
  },onLaunch);
}
$('start').onclick = () => {
  if (isRunning()) return pause(auto ? 'paused':'manualPause');
  if (config.sound) chime?.prepare();
  startMeasurement();
};
$('manualBreak').onclick = () => {
  if (!manual || !session.elapsed) return;
  manual = manual === 'seat' ? 'rest':'seat';
  manualTick();
};
for (const mode of ['auto','manual']) {
  $(mode).onclick = () => {
    if (accessing || auto === (mode === 'auto')) return;
    auto = !auto;
    $('auto').setAttribute('aria-pressed',String(auto));
    $('manual').setAttribute('aria-pressed',String(!auto));
    pause(auto ? 'idle':'manualIdle');
  };
}

setInterval(() => {
  if (manual) return manualTick();
  if (session.rollover(Date.now())) {
    log('새 날짜 · 오늘 통계 시작');
    if (camera.running) save();
    renderStats();
  }
  if (camera.running && !['asking','loading','stalled'].includes(state)) {
    const wallGap = Date.now()-lastWall;
    if (clock()-lastFrame > MAX_GAP || wallGap > MAX_GAP || wallGap < 0) interrupt('stalled');
  }
},250);

document.addEventListener('visibilitychange', () => {
  if (!isRunning()) return;
  if (document.hidden && camera.running && camera.frontOnly &&
      (!androidApp || ['asking','loading'].includes(state))) return pause('hidden');
  if (androidApp && camera.running) {
    hiddenFrameCount=presentedFrames();
    if (!document.hidden && video.srcObject && video.paused) video.play().catch(()=>{});
  }
  if (document.hidden) save();
  log(document.hidden ? '백그라운드 전환 · 영상 수신 확인' : '작업 창 복귀');
});
function suspend() {
  stopSound();
  if (isRunning()) pause('sleep');
}
document.addEventListener('freeze',()=>{
  if (camera.running && (!camera.frontOnly || androidApp) && !['asking','loading'].includes(state)) {
    interrupt('stalled');
    save();
  } else suspend();
});
window.addEventListener('pagehide',suspend);
window.addEventListener('storage',event=>{
  if (event.key === dayKey && !isRunning()) {
    session = store.load(Date.now(),session);
    renderTime();
  }
});

function describeMovement() {
  const level = movementLevel(movementInput.valueAsNumber);
  const description = level+'단계 · '+movementNames[level-1];
  $('movementValue').value = description;
  movementInput.setAttribute('aria-valuetext',description);
}
movementInput.oninput = describeMovement;
for (const button of document.querySelectorAll('[data-open]')) {
  button.onclick = () => {
    $('minutes').value = config.minutes;
    $('duration').value = config.duration;
    $('preview').checked = showVideo;
    $('pc').checked = config.pc;
    $('sound').checked = config.sound;
    syncSound();
    movementInput.value = config.movement;
    describeMovement();
    $(button.dataset.open).showModal();
  };
}
for (const button of document.querySelectorAll('[data-close]')) {
  button.onclick = () => button.closest('dialog').close();
}
$('pcState').onclick = () => document.querySelector('[data-open=settings]').click();
$('config').onsubmit = event => {
  event.preventDefault();
  config = {minutes:$('minutes').valueAsNumber,duration:$('duration').valueAsNumber,
    movement:movementLevel(movementInput.valueAsNumber),pc:$('pc').checked,sound:$('sound').checked};
  showVideo = $('preview').checked;
  if (!due()) repeats.stop();
  if (config.sound && isRunning()) chime?.prepare();
  if (!config.sound) stopSound();
  syncSound();
  store.saveConfig(config);
  alerts.configure(config.pc,true);
  $('settings').close();
  log('설정 적용 · 감지 폭 '+config.movement+'단계 · 착석 '+config.minutes+'분 · 휴식 '+config.duration+'분');
  display(state);
};
$('reset').onclick = () => $('confirmReset').showModal();
$('confirm').onclick = () => {
  $('confirmReset').close();
  exclusive(()=>{
    pause(auto ? 'idle':'manualIdle');
    session.reset();
    repeats.stop();
    shortRest = false;
    stopSound();
    lastMinute = 0;
    restComplete = false;
    save();
    display(state);
    log('타이머 초기화');
  });
};
$('clear').onclick = () => {
  logStart = clock();
  $('events').replaceChildren();
  put('count','0');
};
alerts.configure(config.pc);
display(session.elapsed ? 'paused':'idle');
if (autoLaunch) startMeasurement(true);
