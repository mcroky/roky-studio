(function(root){
  'use strict';
  // Follow camera deliveries independently of the scene. One token denotes
  // the newest available video frame. Never accumulate image bitmaps in a queue.
  class FramePump{
    constructor(video,track,submit,interval){
      this.v=video;this.track=track;this.submit=submit;this.interval=interval;
      this.closed=false;this.busy=false;this.pending=null;
      this.sent=-Infinity;this.latest=-Infinity;this.media=-1;
      this.accepted=0;this.dropped=0;
      let fps=0;
      try{fps=track?.getSettings?.().frameRate;}catch{}
      this.period=fps>=10&&fps<=120?1000/fps:33;
    }
    start(){
      this.lastInput=performance.now();this.kind='video';
      this.monitor=setInterval(()=>this.check(),220);
      const v=this.v;
      if(typeof v.requestVideoFrameCallback!=='function'){this.poll();return;}
      const frame=(now,meta)=>{
        if(this.closed||this.kind!=='video')return;
        try{this.callback=v.requestVideoFrameCallback(frame);}catch{this.poll();return;}
        if(v.readyState<2)return;
        const duplicate=meta.presentedFrames>0?this.presented===meta.presentedFrames:this.media===meta.mediaTime;
        if(duplicate)return;
        this.presented=meta.presentedFrames;this.media=meta.mediaTime;
        this.lastInput=performance.now();
        // captureTime, when available, shares the window time origin. It
        // describes acquisition, not decoder delivery, so keep it separate
        // from the freshness deadline used by the inference queue.
        this.offer(Math.min(now,this.lastInput),meta.captureTime);
      };
      try{this.callback=v.requestVideoFrameCallback(frame);}catch{this.poll();}
    }
    count(){
      // A stream's playback clock may keep running on a frozen picture.
      // Prefer decoded frames wherever the engine exposes them for live video.
      try{return this.v.getVideoPlaybackQuality?.().totalVideoFrames||this.v.webkitDecodedFrameCount||0;}
      catch{return 0;}
    }
    poll(){
      if(this.closed||this.kind==='poll')return;
      this.kind='poll';
      if(this.callback!=null)this.v.cancelVideoFrameCallback?.(this.callback);
      this.callback=null;
      const tick=()=>{
        if(this.closed)return;
        const v=this.v,decoded=this.count();
        if(v.readyState>=2&&!v.paused&&(decoded?decoded!==this.decoded:v.currentTime!==this.media)){
          this.decoded=decoded;this.media=v.currentTime;this.lastInput=performance.now();this.offer(this.lastInput);
        }
        this.poller=setTimeout(tick,Math.min(36,Math.max(16,this.interval()*.54)));
      };
      tick();
    }
    check(){
      if(this.closed||document.hidden)return;
      const silent=performance.now()-this.lastInput;
      if(this.v.paused&&this.track.readyState==='live'&&silent>450)this.v.play().catch(()=>{});
      // Switch only if decoding has actually continued. In particular Firefox
      // reports a moving currentTime and zero decoded frames on a stalled stream.
      if(this.kind==='video'){
        const count=this.count();
        if(silent>360&&count>0&&this.lastCount!=null&&count!==this.lastCount)this.poll();
        this.lastCount=count;
      }
    }
    offer(stamp,capture){
      if(this.closed||stamp<=this.latest||document.hidden||this.track.muted||!this.track.enabled)return;
      const elapsed=stamp-this.latest;
      if(elapsed>=14&&elapsed<=100)this.period+=.12*(Math.min(elapsed,this.period*1.5)-this.period);
      const age=stamp-capture;
      this.pendingDelay=Number.isFinite(capture)&&capture>0&&age>=0&&age<=140
        ?age:Math.min(50,Math.max(14,this.period*.82));
      this.latest=stamp;
      if(this.pending!=null)this.dropped++;
      this.pending=stamp;this.flush();
    }
    flush(){
      if(this.closed||this.busy||this.pending==null||this.timer!=null)return;
      const now=performance.now(),delay=this.interval()-(now-this.sent);
      if(delay>1){
        this.timer=setTimeout(()=>{this.timer=null;this.flush();},delay);
        return;
      }
      const stamp=this.pending;this.pending=null;
      if(now-stamp>62||document.hidden||this.track.muted||!this.track.enabled){this.dropped++;return;}
      this.busy=true;this.sent=now;this.accepted++;
      this.submit(stamp,this.pendingDelay);
    }
    ready(){
      this.busy=false;
      if(this.pending!=null){
        const now=performance.now(),cost=now-this.sent;
        // When inference is near the 280 ms deadline, reserve 28 ms for
        // delivery jitter. Only a queued frame can be skipped here. A new
        // camera event still starts immediately when the detector is free.
        const slack=Math.max(5,252-cost);
        if(cost>190&&now-this.pending>slack){this.pending=null;this.dropped++;}
      }
      this.flush();
    }
    close(){
      if(this.closed)return;
      this.closed=true;this.pending=null;
      clearInterval(this.monitor);clearTimeout(this.timer);clearTimeout(this.poller);
      if(this.callback!=null)this.v.cancelVideoFrameCallback?.(this.callback);
    }
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={FramePump};
  else root.Air.FramePump=FramePump;
})(globalThis);
