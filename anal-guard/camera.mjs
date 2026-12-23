// One object per request. A late camera grant or model belongs only to its request.
export function makeCamera({ device, video, acquire, load, status, sample, schedule, cancel }) {
  const constraints = cameraOptions(device);
  const frontOnly = constraints.video.facingMode?.exact === 'user';
  let current = null;

  function stop(reason = 'off') {
    const session = current;
    current = null;
    if (session) {
      if (session.frame != null) cancel(session.frame);
      session.stream?.getTracks().forEach(track => track.stop());
      video.srcObject = null;
      session.detector?.close();
    }
    status(reason);
  }

  async function start() {
    if (current) return;
    const session = {};
    current = session;
    status('asking');
    let stage = 'device';
    try {
      const stream = await acquire(constraints);
      if (current !== session) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      session.stream = stream;
      const track = stream.getVideoTracks()[0];
      // Some browsers accept unknown constraints. Never display a reported rear feed.
      if (frontOnly && !acceptsFront(track.getSettings?.()?.facingMode)) {
        return stop('frontMissing');
      }
      track.addEventListener('ended', () => {
        if (current === session) stop('ended');
      }, { once: true });
      if (track.readyState === 'ended') return stop('ended');
      video.srcObject = stream;
      await video.play();
      if (current !== session) return;
      stage = 'model';
      status('loading');
      const detector = await load();
      if (current !== session) {
        detector.close();
        return;
      }
      session.detector = detector;
      status('active');
      let lastFrame = -1;
      let lastTime = -Infinity;
      function tick(time) {
        if (current !== session) return;
        try {
          if (video.readyState >= 2 && video.currentTime !== lastFrame && time - lastTime >= 80) {
            lastFrame = video.currentTime;
            lastTime = time;
            sample(detector.detectForVideo(video, time).landmarks[0]);
          }
          if (current === session) session.frame = schedule(tick);
        } catch {
          stop('model');
        }
      }
      session.frame = schedule(tick);
    } catch (error) {
      if (current !== session) return;
      if (stage === 'model') stop('model');
      else if (error.name === 'NotAllowedError') stop('denied');
      else if (frontOnly && ['OverconstrainedError', 'NotFoundError'].includes(error.name)) stop('frontMissing');
      else if (error.name === 'NotFoundError') stop('missing');
      else stop('device');
    }
  }

  return { start, stop, frontOnly, get running() { return !!current; } };
}

// A narrow window or a touch screen alone does not make a PC a phone.
export function cameraOptions({ userAgentData, userAgent = '', platform, maxTouchPoints = 0 } = {}) {
  const mobileHint = userAgentData?.mobile === true;
  const mobileOS = /^(Android|iOS)$/i.test(userAgentData?.platform ?? '');
  const handheld = /Android|iPhone|iPad|iPod|Mobi/i.test(userAgent);
  const touchMac = (platform === 'MacIntel' || /Macintosh/i.test(userAgent)) && maxTouchPoints > 1;
  const video = { width: {ideal:640}, height: {ideal:480} };
  if (mobileHint || mobileOS || handheld || touchMac) video.facingMode = {exact:'user'};
  return { video, audio:false };
}

// Missing facing metadata is common. The browser still received an exact constraint.
export function acceptsFront(facing) {
  return !facing || facing === 'user';
}
