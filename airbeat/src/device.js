(function(A){
  'use strict';
  // Keep the display awake only while tracking or playing. Unsupported devices fall back to the OS.
  class Device{
    constructor(onBack){
      this.onBack=onBack;
      this.awake=false;
      this.token=0;this.sentinel=null;this.armed=false;
      this.session='airbeat-'+Date.now()+'-'+Math.random();
      window.addEventListener('popstate',()=>{
        if(!this.armed||history.state?.airbeat===this.session)return;
        this.armed=false;
        if(this.onBack())this.arm();
      });
      window.addEventListener('pagehide',()=>this.wake(false));
    }
    arm(){
      if(this.armed||location.protocol==='file:')return;
      try{
        if(history.state?.airbeat!==this.session)history.pushState({airbeat:this.session},'',location.href);
        this.armed=true;
      }catch{}
    }
    clear(){
      const armed=this.armed;
      this.armed=false;
      if(armed&&history.state?.airbeat===this.session){
        try{history.back();}catch{}
      }
    }
    async wake(active){
      if(this.awake===active)return;
      this.awake=active;
      const token=++this.token;
      try{
        if(!active){
          const lock=this.sentinel;this.sentinel=null;
          await lock?.release();return;
        }
        if(document.hidden||!navigator.wakeLock)return;
        const lock=await navigator.wakeLock.request('screen');
        if(token!==this.token){await lock.release();return;}
        this.sentinel=lock;
        lock.addEventListener('release',()=>{
          if(lock!==this.sentinel)return;
          this.sentinel=null;this.awake=false;
        });
      }catch{if(token===this.token)this.awake=false;}
    }
    scene(name){
      this.wake(name==='play'||name==='setup');
      if(name==='home')this.clear();
      else this.arm();
    }
    haptic(event){
      if(!A.pref.haptics||!navigator.vibrate||event.rank===3)return;
      const time=performance.now();
      if(time-this.lastBuzz<75)return;
      this.lastBuzz=time;
      try{navigator.vibrate(event.kind==='hold'?18:event.rank===0?12:7);}catch{}
    }
  }
  A.Device=Device;
})(window.Air);
