/* Body notes, motion recognition, result-screen gestures and replay data. */
(function(root){
  'use strict';
  const node=typeof module!=='undefined'&&module.exports;
  const A=node?require('./engine.js'):root.Air;
  const {chart,clamp}=A;
  const valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1&&
    (p.visibility??1)>=.48&&(p.presence??1)>=.45;
  function measure(lm,aspect){
    if(![11,12,23,24,25,26].every(i=>valid(lm?.[i])))return null;
    const mean=(i,key)=>(lm[i][key]+lm[i+1][key])*.5;
    const shoulder=mean(11,'y'),hip=mean(23,'y'),knee=mean(25,'y');
    const spine=hip-shoulder,thigh=knee-hip;
    if(spine<.075||thigh<-.09)return null;
    const lean=(mean(11,'x')-mean(23,'x'))*aspect/spine;
    return {hip,shoulder,spine,thigh,lean};
  }
  class DanceSensor{
    constructor(){this.reset();}
    reset(){
      this.base=null;this.frames=[];this.armed=true;this.pending=null;this.since=0;this.previous=-Infinity;
      this.current=-1;
    }
    setup(frame,raised){
      if(!frame||!raised||Math.abs(frame.lean)>.31||frame.thigh<frame.spine*.36){
        this.frames=[];return false;
      }
      this.frames.push(frame);if(this.frames.length>40)this.frames.shift();
      if(this.frames.length>=5){
        this.base={};
        for(const key of ['hip','spine','thigh','shoulder','lean']){
          const a=this.frames.map(f=>f[key]).sort((a,b)=>a-b);
          this.base[key]=a[Math.floor(a.length/2)];
        }
      }
      return true;
    }
    read(frame,now){
      const b=this.base;
      if(!frame||!b||now-this.previous>200){this.since=now;this.pending=null;}
      if(!frame||!b)return null;
      this.previous=now;
      const x=frame.lean-b.lean;
      const down=(frame.hip-b.hip)/b.spine;
      const bend=1-frame.thigh/b.thigh;
      const move=down>.17&&bend>.14&&(frame.shoulder-b.shoulder)/b.spine>.11?6:
        x>.235?4:x<-.235?5:-1;
      if(move!==this.pending){
        this.pending=move;this.since=now;return null;
      }
      if(now-this.since<45)return null;
      this.current=move;
      if(move===-1&&Math.abs(x)<.135&&down<.13){
        this.armed=true;return null;
      }
      if(this.armed&&move>=4){
        this.armed=false;return {lane:move,stamp:this.since};
      }
      return null;
    }
  }
  function danceChart(song,diff){
    const base=chart(song,diff),moves=[];
    const spacing=Math.max(4,Math.ceil([6.6,5.4,4.6][diff]*song.bpm/240)*4);
    const pattern=[4,5,6,5,4,6,4,5,6,4,5,6,5,4,6];
    for(let b=spacing,i=0;b<=song.last-3;b+=spacing,i++){
      const time=A.beatTime(song,b);
      if(song.holes?.some(([a,z])=>b>=a&&b<z)||time>song.duration-2)continue;
      moves.push({time,beat:b,lane:pattern[i%pattern.length],len:0,pair:false,body:true});
    }
    return base.filter(n=>moves.every(m=>n.time+n.len<m.time-1.32||n.time>m.time+1.03))
      .concat(moves).sort((a,b)=>a.time-b.time);
  }

  // An action requires a neutral pose, then a stable hold. Losing the body cancels the hold.
  class Conductor{
    constructor(){this.reset();}
    reset(){this.ready=false;this.started=0;this.key='';this.previous=-Infinity;}
    read(pose,now){
      const fresh=pose?.body&&now-pose.stamp<240&&pose.hands.every(h=>h.visible&&h.stamp===pose.stamp);
      if(!fresh||now-this.previous>260)this.reset();
      this.previous=now;
      if(!fresh)return {ratio:0,key:''};
      const up=pose.hands.map(h=>h.y<-.12&&h.x>.25);
      const down=pose.hands.map(h=>h.y>.08);
      let key=down[0]&&down[1]?'rest':up[0]&&up[1]?'confirm':
        up[0]&&down[1]?'again':down[0]&&up[1]?'next':'';
      if(!this.ready&&key!=='rest')key='';
      if(key!==this.key){this.started=now;this.key=key;}
      const ratio=key?clamp((now-this.started)/(key==='rest'?250:key==='confirm'?950:1150),0,1):0;
      if(key==='rest'){
        if(ratio===1)this.ready=true;
        return {ratio:0,key:''};
      }
      if(ratio===1){this.reset();return {ratio,key,action:key};}
      return {ratio,key};
    }
  }

  // Two bits per note, in chart order. No pose samples or video are encoded.
  const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  function pack(ranks){
    let data='';
    for(let i=0;i<ranks.length;i+=3){
      let v=0;
      for(let j=0;j<3;j++){
        const n=i+j<ranks.length?ranks[i+j]:0;
        if(!Number.isInteger(n)||n<0||n>3)return '';
        v=(v<<2)|n;
      }
      data+=alphabet[v];
    }
    return data;
  }
  function unpack(data,n){
    if(typeof data!=='string'||data.length!==Math.ceil(n/3)||data.length>500)return null;
    const ranks=[];
    for(const c of data){
      const v=alphabet.indexOf(c);
      if(v<0)return null;
      ranks.push(v>>4,(v>>2)&3,v&3);
    }
    if(ranks.slice(n).some(Boolean))return null;
    return ranks.slice(0,n);
  }
  function ghost(data,notes,score){
    const ranks=unpack(data,notes.length);
    if(!ranks||!notes.length)return null;
    let points=0,combo=0,high=0;
    const events=notes.map((n,i)=>({time:n.time+n.len,rank:ranks[i]})).sort((a,b)=>a.time-b.time);
    for(const e of events){
      points+=[100,82,55,0][e.rank];
      combo=e.rank===3?0:combo+1;high=Math.max(high,combo);
      e.combo=combo;e.score=Math.round(10000*points/notes.length);
    }
    if(events.at(-1).score!==score)return null;
    return {events,high,at(time){
      let low=0,hi=events.length;
      while(low<hi){
        const k=(low+hi)>>1;
        if(events[k].time>time)hi=k;else low=k+1;
      }
      return events[low-1]||{score:0,combo:0};
    }};
  }
  const api={measure,DanceSensor,danceChart,Conductor,pack,unpack,ghost};
  if(node)module.exports=api;else A.moves=api;
})(globalThis);
