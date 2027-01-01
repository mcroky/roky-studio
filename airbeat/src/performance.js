(function(root){
  'use strict';
  // The music clock, input and judgment always run independently of the paint budget.
  class Pace{
    constructor(mobile,low){
      this.mobile=mobile;this.touch=mobile;this.low=low;this.start(0);
    }
    start(option,main=false){
      this.option=option;this.main=main;this.shedding=false;
      this.grade=option===1?2:option===2?0:this.low||main?2:this.mobile?1:0;
      this.lastRender=-Infinity;this.nextRender=0;this.touchGrace=0;
      this.begin=null;this.previous=null;this.frames=0;this.delayed=0;this.hitches=0;
    }
    ratio(w,h,dpr){
      const max=this.shedding?1:[2,1.5,1.15][this.grade];
      const pixels=this.shedding?370000:[2400000,900000,480000][this.grade];
      return Math.min(dpr||1,max,Math.sqrt(pixels/(w*h)));
    }
    // Downshift only after sustained pressure. Keep the choice until the next
    // session to avoid resizing during every brief camera occlusion.
    observe(now){
      this.touchGrace=0;
      if(this.previous==null){this.previous=this.begin=now;return false;}
      const dt=now-this.previous;this.previous=now;
      if(dt<1||dt>1000)return false;
      // A queued finger event may be dispatched immediately after a late frame.
      // Give it one turn. Run.press still judges the original timestamp.
      if(this.touch&&dt>35)this.touchGrace=Math.min(90,dt)*.001;
      this.frames++;if(dt>36)this.delayed++;if(dt>145)this.hitches++;
      const elapsed=now-this.begin;
      if(elapsed<1350)return false;
      const cost=elapsed/this.frames;
      const late=cost>25||this.delayed/this.frames>.14||this.hitches>=2;
      const strained=cost>44||this.hitches>=4;
      this.begin=now;this.frames=0;this.delayed=0;this.hitches=0;
      if(!late||this.option===2)return false;
      if(this.grade!==2){this.grade=strained?2:this.grade+1;return true;}
      if(strained&&!this.shedding){this.shedding=true;return true;}
      return false;
    }
    draw(now){
      const gap=this.grade===2?1000/30:1000/60;
      if(now+2.4<this.nextRender||now-this.lastRender<gap*.58)return false;
      this.nextRender=this.nextRender<now-gap*.6?now+gap:this.nextRender+gap;
      this.lastRender=now;return true;
    }
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={Pace};
  else{
    const touch=matchMedia('(pointer:coarse)').matches;
    const mobile=touch||navigator.maxTouchPoints>1;
    const low=mobile&&(navigator.hardwareConcurrency<=4||navigator.deviceMemory<=3);
    root.Air.pace=new Pace(mobile,low);
    root.Air.pace.touch=touch;
  }
})(globalThis);
