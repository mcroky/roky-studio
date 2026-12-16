// One object per request. A late camera grant or model belongs only to its request.
export function makeCamera({ video, acquire, load, status, sample, schedule, cancel }) {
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
      const stream = await acquire();
      if (current !== session) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      session.stream = stream;
      const track = stream.getVideoTracks()[0];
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
      else if (error.name === 'NotFoundError') stop('missing');
      else stop('device');
    }
  }

  return { start, stop, get running() { return !!current; } };
}
