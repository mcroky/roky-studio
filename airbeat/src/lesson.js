(function(root){
  'use strict';
  const sequence=[[0],[1],[2],[3],[0,2],[1]];
  // Guided targets wait for the player. This never writes to a scored run.
  class Lesson{
    constructor(mode,feedback=()=>{}){
      this.mode=mode;this.on=feedback;
      this.learning=true;
      this.level=0;this.first=0;this.total=sequence.length;
      this.down=[false,false,false,false];
      this.step=this.combo=0;
      this.ready=0;this.done=false;
      this.prepare(0);
    }
    prepare(time){
      const lanes=sequence[this.step];
      this.notes=lanes.map(lane=>({
        lane,time:time+1.54,len:this.step===sequence.length-1?1:0,pair:lanes.length===2,state:0
      }));
      this.latched=new Set();
      this.nextAt=0;
      this.strikeAt=time+1.54;
      this.reachTime=null;
    }
    get complete(){return this.step===this.total;}
    next(lane){return this.notes.find(n=>n.lane===lane&&n.state<2);}
    press(lane,time){
      if(!this.down[lane]&&!this.nextAt&&this.next(lane))this.latched.add(lane);
      this.down[lane]=true;
      this.update(time);
    }
    release(lane,time){
      this.update(time);
      this.down[lane]=false;
      this.latched.delete(lane);
      const n=this.next(lane);
      if(n?.state===1){
        n.state=0;
        this.strikeAt=n.time=time+.52;
        this.reachTime=null;
      }
    }
    update(time){
      if(this.done)return;
      if(this.nextAt){
        if(time<this.nextAt)return;
        if(this.complete){this.done=true;return;}
        this.prepare(time);
      }
      const first=this.notes[0];
      if(time<this.strikeAt-.17)return;
      if(!this.notes.every(n=>this.latched.has(n.lane))){
        // A missed cue rests in its ring. Keep the whole hold tail visible.
        if(first.len&&first.state===0)first.time=Math.max(this.strikeAt,time);
        return;
      }
      if(first.len){
        if(first.state===0){
          first.state=1;
          this.reachTime=first.time=time;
          this.on({kind:'hold',note:first,rank:0});
        }
        if(time-this.reachTime<first.len)return;
      }
      this.step++;this.combo=this.step;
      this.nextAt=time+.63;
      for(const note of this.notes){
        note.state=2;
        this.on({kind:'judge',rank:0,diff:0,note,combo:this.step});
      }
    }
    get message(){
      if(this.nextAt)return this.complete?'learnDone':'nice';
      if(this.notes[0].state===1)return 'steady';
      if(this.step===4)return 'learnPair';
      if(this.step===5)return 'learnHold';
      return ['topLeft','bottomLeft','topRight','bottomRight'][this.step];
    }
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={Lesson};
  else root.Air.Lesson=Lesson;
})(globalThis);
