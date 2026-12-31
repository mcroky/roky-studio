/* AIRBEAT • deterministic chart and scoring logic. All times are song seconds. */
(function (root) {
  'use strict';
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const mix = (a,b,t) => a + (b-a)*t;
  const levels = ['EASY','NORMAL','HARD'];
  const keys = ['W','S','I','K'];
  const keyLanes = {KeyW:0, KeyS:1, KeyI:2, KeyK:3, KeyD:0, KeyF:1, KeyJ:2, ArrowUp:2, ArrowDown:3};
  // A phrase occupies four bars. Block changes follow each track's arrangement.
  const tracks = [
    {id:'rush', title:'Neon Rush', genre:'Electro House', bpm:128, duration:80.5, art:0, preview:7.47,
     offset:-.028, last:164, order:'0ABCB1DCECF', color:'#12f4ed', accent:'#ffee12'},
    {id:'drive', title:'Sunset Drive', genre:'City Pop', bpm:100, duration:91.65, art:1, preview:28.76,
     offset:-.034, last:148, order:'0BA2CA2BD3', color:'#ff9ee1', accent:'#ffc863',
     bends:[[0,0],[48,0],[64,.022],[94,.026],[111,.058],[152,.073]]},
    {id:'pixel', title:'Pixel Pop', genre:'Chiptune', bpm:144, duration:75.6, art:2, preview:13.31,
     offset:-.026, last:178.5, order:'0C2D1C2D3EDF', color:'#64efff', accent:'#fa86ff',
     holes:[[138.5,145]], bends:[[0,0],[141,0],[145,.207],[179,.207]]},
    {id:'pulse', title:'Deep Pulse', genre:'Breakbeat', bpm:116, duration:85.95, art:3, preview:33.07,
     offset:-.028, last:160, order:'012B2BCE1D3', color:'#41faff', accent:'#aaaaff'},
    {id:'red', title:'Redline', genre:'Electronic Rock', bpm:168, duration:90.96, art:4, preview:22.82,
     offset:-.036, last:248, order:'0A2DCBCE112DEDF3', color:'#ff7643', accent:'#ff365d'}
  ];
  // Patterns are played left to right. 0/1 = upper/lower left, 2/3 = upper/lower right.
  // u, d, x, y are two-hand chords. A dash sustains the preceding note.
  const phrases = {
    //                 EASY (2 beats)       NORMAL (1 beat)        HARD (1/2 beat)
    '0': ['0.2.1.3.', '0.2.1.3.0.2.1.3.', '0...2...1...3...0.2.1.3.0.2.1.3.'],
    '1': ['03120312', '0.3.1-2.0.3.1-2.', '0.3.1--.2.0.3.1.2.0.3--.1.2.u...'],
    '2': ['1.3.0213', '1-3-0.2.1-3-0.2.', '1---3.0.2...1.3.0---2.1.3.1.u...'],
    '3': ['0213021d', '0.2.1.3.u...d...', '0.2.1.3.0.2.1.3.u...d...x...y...'],
    A:   ['02131203', '021.312.031.20d.', '0.2.1.3.0..21.3.1.2.0.3.1.2.u...'],
    B:   ['13020312', '1.30.21.0.31.20.', '1.3.0.2.1.30..2.0.3.1.2.0.31..2.'],
    C:   ['0312130u', '0312.1.30312.0u.', '0.3.12..0.3.y...1.2.03..1.2.x...'],
    D:   ['1203120d', '1.2.031.2.130.d.', '1.2.0.3.120.3...2.1.3.0.213.0...'],
    E:   ['u.1302d.', 'u.13.02.d.20.31.', 'u...1.3.0.2.d...0.21..3.1.2.u...'],
    F:   ['u.d.0312', 'u.d.0312x.y.0312', 'u...d...0.3.1.2.x...y...0.3.1.2.']
  };
  const chords = {u:[0,2],d:[1,3],x:[0,3],y:[1,2]};
  function beatTime(t,beat) {
    if (t.grid?.length) {
      const i = clamp(Math.floor(beat),0,t.grid.length-1);
      return mix(t.grid[i],t.grid[i+1] ?? t.grid[i]+60/t.bpm,beat-i);
    }
    let v = t.offset + beat*60/t.bpm;
    if (t.bends) {
      for(let i=1;i<t.bends.length;i++){
        const [a,x]=t.bends[i-1], [b,y]=t.bends[i];
        if (beat <= b || i===t.bends.length-1) {
          v+=mix(x,y,clamp((beat-a)/(b-a),0,1)); break;
        }
      }
    }
    return v;
  }

  function pulseAt(track,time){
    const grid=track.pulseGrid;
    if(!grid?.length)return (time-track.offset)*track.bpm/60;
    if(time<grid[0])return (time-grid[0])*track.bpm/60;
    let a=0,b=grid.length-1;
    if(time>=grid[b])return b+(time-grid[b])*track.bpm/60;
    while(b-a>1){
      const m=(a+b)>>1;
      if(grid[m]<=time)a=m;else b=m;
    }
    return a+(time-grid[a])/Math.max(.001,grid[b]-grid[a]);
  }
  function chart(t,level) {
    const out=[], step=2**(1-level), end=t.last;
    const sections=Math.ceil((end+1)/16);
    const gap=[-10,-10];
    for (let section=0;section<sections;section++) {
      const motif=t.order[section%t.order.length];
      const pattern=phrases[motif][level];
      for(let pos=0;pos<16/step;pos++){
        const beat=section*16+pos*step, c=pattern[pos];
        if(!c || c==='.'||c==='-'||beat<4||beat>end)continue;
        if(t.holes?.some(([a,b])=>beat>=a&&beat<b))continue;
        const when=beatTime(t,beat);
        if(when<.8 || when>t.duration-.48)continue;
        const lanes=chords[c]||[Number(c)];
        if(lanes.some(lane=>when-gap[lane>>1]<.23))continue;
        let span=0;
        while(pattern[pos+span+1]==='-')span++;
        let len=span ? beatTime(t,beat+span*step)-when : 0;
        if (when+len>t.duration-.4 || beat+span*step>end) len=0;
        if(t.holes?.some(([a])=>beat<a&&beat+span*step>=a))len=0;
        for(const lane of lanes){
          out.push({time:when, lane, len, pair:lanes.length===2, beat});
          gap[lane>>1]=when+len;
        }
      }
    }
    return out;
  }
  function windows(level,mode) {
    const k=[1.15,1,.88][level];
    return (mode==='cam' ? [.115,.185,.252] : [.075,.132,.188]).map(x=>x*k);
  }

  // All inputs feed the same one-shot judge. A landed hold is credited once, on completion.
  class Run {
    constructor(notes,level,mode,listener=()=>{}){
      this.notes=notes.map(n=>({...n,state:0}));
      this.lanes=[0,1,2,3].map(i=>this.notes.filter(n=>n.lane===i));
      this.cursor=[0,0,0,0];
      this.level=level;
      this.mode=mode;
      this.win=windows(level,mode);
      this.grace=mode==='cam'?.16:.08;
      this.on=listener;
      this.count=[0,0,0,0];
      this.points=0;
      this.maxCombo=this.combo=this.seen=0;
      this.errors=[];
      this.down=[false,false,false,false];
      this.first=0;
    }
    get score() {return Math.round(1000000*this.points/Math.max(1,this.notes.length*100));}
    get accuracy() {return this.seen ? this.points/this.seen : 0;}
    get rating(){
      const a=this.accuracy;
      return a>=98?'SS':a>=93?'S':a>=85?'A':a>=75?'B':a>=60?'C':'D';
    }
    get full(){return !!this.seen && this.seen===this.notes.length && !this.count[3];}
    next(i){return this.lanes[i][this.cursor[i]];}
    finish(note,rank,diff) {
      if(note.state>=2)return;
      note.state=rank===3?3:2;
      note.rank=rank;note.diff=diff;
      this.count[rank]++;
      this.seen++;
      this.points+=[100,82,55,0][rank];
      if(rank===3) this.combo=0;
      else {
        this.combo++;
        this.maxCombo=Math.max(this.maxCombo,this.combo);
        this.errors.push(diff);
      }
      this.cursor[note.lane]++;
      while(this.notes[this.first]?.state>=2)this.first++;
      this.on({kind:'judge',note,rank,diff,combo:this.combo,score:this.score,accuracy:this.accuracy});
    }
    press(lane,time) {
      if(this.down[lane])return false;
      this.updateLane(lane,time);
      this.down[lane]=true;
      const note=this.next(lane);
      if(!note)return false;
      if(note.state===1){
        note.off=null;
        return true;
      }
      const d=time-note.time;
      const rank=this.win.findIndex(x=>Math.abs(d)<=x+1e-8);
      if(rank===-1)return false;
      if(note.len>0){
        note.state=1; note.rank=rank; note.diff=d; note.off=null;
        this.on({kind:'hold',note,rank,diff:d});
      } else this.finish(note,rank,d);
      return true;
    }
    release(lane,time) {
      this.down[lane]=false;
      const n=this.next(lane);
      if(n?.state===1 && n.off==null)n.off=time;
      this.updateLane(lane,time);
    }
    updateLane(i,time){
      let n;
      while((n=this.next(i))){
        if(n.state===1){
          const end=n.time+n.len;
          if(n.off!=null && n.off+this.grace<end && time>=n.off+this.grace)this.finish(n,3,null);
          else if(time>=end)this.finish(n,n.rank,n.diff);
          else break;
        } else if(time>n.time+this.win[2]+1e-8)this.finish(n,3,null);
        else break;
      }
    }
    update(time) {for(let i=0;i<4;i++)this.updateLane(i,time);}
    summary(){
      const sorted=this.errors.slice().sort((x,y)=>x-y);
      const median=sorted.length?Math.round(sorted[Math.floor(sorted.length/2)]*1000):null;
      return {score:this.score, maxCombo:this.maxCombo, rating:this.rating, full:this.full,
        accuracy:+this.accuracy.toFixed(2), count:[...this.count], total:this.notes.length, median};
    }
  }
  const engine={clamp,mix,tracks,levels,keys,keyLanes,chart,beatTime,pulseAt,windows,Run};
  if (typeof module!=='undefined' && module.exports) module.exports=engine;
  else Object.assign(root.Air||(root.Air={}),engine);
})(globalThis);
