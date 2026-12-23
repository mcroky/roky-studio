// Adapt the shared camera's synchronous, one-tick-at-a-time API to an
// event-driven stream. A decoded frame is borrowed only for a single tick.
export function frameDriver(video, onStall, Processor=globalThis.MediaStreamTrackProcessor) {
  let active, image;
  const source = {
    get srcObject(){return video.srcObject;},
    set srcObject(stream){video.srcObject=stream;},
    play:()=>video.play(),
    get readyState(){return image ? 2 : video.readyState;},
    get currentTime(){return image ? image.timestamp/1e6 : video.currentTime;}
  };
  function release(job) {
    const reader=job.reader;
    job.reader=undefined;
    if (reader) reader.cancel().catch(()=>{});
  }
  function cancel(job) {
    if (job!==active) return;
    active=undefined;
    clearTimeout(job.timer);
    job.track.removeEventListener('mute',job.mute);
    release(job);
  }
  function start(direct) {
    const track=video.srcObject.getVideoTracks()[0];
    const job=active={track,last:-Infinity,stamp:-Infinity};
    job.mute=()=>{ if (active===job) onStall(); };
    track.addEventListener('mute',job.mute);
    if (direct && Processor) {
      try {
        job.reader=new Processor({track,maxBufferSize:1}).readable.getReader();
      } catch { /* Use the video element when this track is unsupported. */ }
    }
    return !!job.reader;
  }
  function schedule(tick) {
    const job=active;
    if (job.reader) read(job,tick);
    else job.timer=setTimeout(()=>{ if (active===job) tick(performance.now()); },160);
    return job;
  }
  async function read(job,tick) {
    while (active===job) {
      let frame;
      try {
        const result=await job.reader.read();
        if (result.done) throw Error();
        frame=result.value;
      } catch {
        if (active===job) {
          release(job);
          onStall();
          schedule(tick);
        }
        return;
      }
      try {
        if (active!==job) return;
        const time=performance.now();
        if (job.track.muted || job.track.readyState==='ended' ||
            time-job.last<160 || frame.timestamp<=job.stamp) continue;
        job.last=time;
        job.stamp=frame.timestamp;
        image=frame;
        tick(time);
        return;
      } finally {
        image=undefined;
        frame.close();
      }
    }
  }
  function wrap(detector) {
    return {
      detectForVideo:(_,time)=>detector.detectForVideo(image || video,time),
      close:()=>detector.close()
    };
  }
  return {source,wrap,start,schedule,cancel,get decoded(){return !!image;}};
}
