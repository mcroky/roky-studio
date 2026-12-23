import {MAX_GAP} from './timer.mjs';

// Only a first reminder arms this loop. Another interval can never replay
// a notification, and a missed tick never queues catch-up sounds.
export function repeatSound(play, enabled, now, wall, timers=globalThis) {
  let job, last;
  function stop() {
    if (job) timers.clearTimeout(job.timer);
    job = last = undefined;
  }
  function interrupt() {
    last = undefined;
  }
  function observe(kind, time, stamp, gap, remind) {
    if (kind==='rest') return stop();
    last = kind==='seat' && !gap ? {time,stamp} : undefined;
    if (!remind || !last || job) return;
    const active = job = {};
    function repeat() {
      if (job!==active) return;
      if (last && enabled()) {
        const dt=now()-last.time, dw=wall()-last.stamp;
        if (dt>=0 && dt<=MAX_GAP && dw>=0 && dw<=MAX_GAP) play();
      }
      if (job===active) active.timer=timers.setTimeout(repeat,5000);
    }
    active.timer=timers.setTimeout(repeat,5000);
  }
  return {observe, interrupt, stop, get active(){return !!job;}};
}
