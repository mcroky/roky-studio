// Two soft bell notes. Peak gain is bounded even while the two tails overlap.
export function fillChime(samples, rate) {
  const tau = 2*Math.PI;
  for (let i=0; i<samples.length; i++) {
    const t = i/rate;
    const note = (time,hz) => {
      if (time<0 || time>=.85) return 0;
      const attack = Math.min(1,time/.012);
      const decay = Math.exp(-5.4*time)*Math.min(1,(.85-time)/.05);
      const phase = tau*hz*time;
      return attack*decay*(Math.sin(phase)+.18*Math.sin(phase*2.01));
    };
    samples[i] = .28*(note(t,659.26)+note(t-.32,880));
  }
}

export function createChime(Context, report) {
  let context, buffer, current;
  function stop() {
    const old = current;
    current = undefined;
    if (!old) return;
    clearTimeout(old.timeout);
    try { old.source?.stop(); } catch {}
    try { old.source?.disconnect(); } catch {}
  }
  function prepare() {
    try {
      if (!context || context.state==='closed') {
        context = new Context();
        buffer = undefined;
      }
      if (context.state!=='running') context.resume().catch(()=>{});
    } catch { /* play reports unavailability and lets the OS handle the sound */ }
  }
  function play() {
    stop();
    const job = current = {};
    function failed() {
      if (current!==job) return;
      stop();
      report('알림음 재생 실패 · 탭 음소거와 사이트 소리 권한을 확인해 주세요.');
    }
    function start() {
      if (current!==job) return;
      clearTimeout(job.timeout);
      try {
        if (context.state!=='running') return failed();
        if (!buffer) {
          const sound = context.createBuffer(1,Math.ceil(context.sampleRate*1.2),context.sampleRate);
          fillChime(sound.getChannelData(0),context.sampleRate);
          buffer = sound;
        }
        const source = job.source = context.createBufferSource();
        source.buffer = buffer;
        source.connect(context.destination);
        source.onended = () => {
          if (current!==job) return;
          stop();
          report('알림음 재생 완료 · 들리지 않으면 탭과 기기 음량을 확인해 주세요.');
        };
        source.start();
        report('휴식 알림음 재생 중');
      } catch { failed(); }
    }
    try {
      if (!context || context.state==='closed') prepare();
      if (context.state==='running') start();
      else {
        job.timeout = setTimeout(failed,1500);
        context.resume().then(start,failed);
      }
    } catch { failed(); }
    return current===job;
  }
  return {prepare,play,stop};
}
