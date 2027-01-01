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
    {id:'rush', style:'club', title:'Neon Rush', genre:'Electro House', bpm:128, duration:80.5, art:0, preview:7.47,
     offset:-.028, last:164, order:'0ABCB1DCECF', color:'#12f4ed', accent:'#ffee12'},
    {id:'drive', style:'pop', title:'Sunset Drive', genre:'City Pop', bpm:100, duration:91.65, art:1, preview:28.76,
     offset:-.034, last:148, order:'0BA2CA2BD3', color:'#ff9ee1', accent:'#ffc863',
     bends:[[0,0],[48,0],[64,.022],[94,.026],[111,.058],[152,.073]]},
    {id:'pixel', style:'world', title:'Pixel Pop', genre:'Chiptune', bpm:144, duration:75.6, art:2, preview:13.31,
     offset:-.026, last:178.5, order:'0C2D1C2D3EDF', color:'#64efff', accent:'#fa86ff',
     holes:[[138.5,145]], bends:[[0,0],[141,0],[145,.207],[179,.207]]},
    {id:'pulse', style:'beat', title:'Deep Pulse', genre:'Breakbeat', bpm:116, duration:85.95, art:3, preview:33.07,
     offset:-.028, last:160, order:'012B2BCE1D3', color:'#41faff', accent:'#aaaaff'},
    {id:'red', style:'band', title:'Redline', genre:'Electronic Rock', bpm:168, duration:90.96, art:4, preview:22.82,
     offset:-.036, last:248, order:'0A2DCBCE112DEDF3', color:'#ff7643', accent:'#ff365d'},
    {id:'candy', title:'Candy Signal', genre:'K-Pop', style:'pop', bpm:122, duration:71.56, art:6, preview:15.708,
     offset:-0.03, last:142, order:'0JGK2AGK3', color:'#ff74b6', accent:'#fde546'},
    {id:'trot', title:'Lucky Night', genre:'Disco Trot', style:'world', bpm:132, duration:73.48, art:7, preview:21.787,
     offset:-0.031, last:156, order:'0BLGJMGBLD', color:'#ff5064', accent:'#ffd95e'},
    {id:'moon', title:'Moon Rabbit', genre:'Gugak Fusion', style:'world', bpm:112, duration:59.88, art:8, preview:17.651,
     offset:-0.028, last:104, order:'0HM2CJ3', color:'#ecabff', accent:'#ffe271'},
    {id:'skate', title:'Kickflip', genre:'Pop Punk', style:'band', bpm:164, duration:71.04, art:9, preview:17.53,
     offset:-0.031, last:188, order:'0GDNCHLLGAN3', color:'#bdfa4b', accent:'#e399ff'},
    {id:'lofi', title:'Rain Check', genre:'Lo-Fi', style:'chill', bpm:84, duration:60.68, art:10, preview:11.397,
     offset:-0.032, last:80, order:'0HIJ3F', color:'#65f7e3', accent:'#a3b5ff'},
    {id:'phonk', title:'Night Shift', genre:'Drift Phonk', style:'beat', bpm:136, duration:61.34, art:11, preview:14.086,
     offset:-0.032, last:134, order:'0KMBKNCG3', color:'#d681ff', accent:'#ff4169'},
    {id:'ocean', title:'Coral Bay', genre:'Tropical House', style:'club', bpm:106, duration:57.96, art:12, preview:9.028,
     offset:-0.029, last:96, order:'0IJGID3', color:'#00ffdc', accent:'#ff984a'},
    {id:'disco', title:'Mirrorball', genre:'Nu Disco', style:'pop', bpm:118, duration:56.68, art:13, preview:8.106,
     offset:-0.03, last:106, order:'0JGLMK3', color:'#fefa2b', accent:'#c678ff'},
    {id:'trance', title:'Skybound', genre:'Trance', style:'club', bpm:138, duration:59.24, art:14, preview:34.779,
     offset:-0.004, last:128, order:'0KDKNPEF3', color:'#53deff', accent:'#fd91ff'},
    {id:'boom', title:'Block Party', genre:'Boom Bap', style:'beat', bpm:94, duration:72.26, art:15, preview:20.396,
     offset:-0.03, last:108, order:'0MIJBHG', color:'#ffd552', accent:'#35f7ff'},
    {id:'bossa', title:'Café Sol', genre:'Bossa Nova', style:'chill', bpm:96, duration:70.56, art:16, preview:9.97,
     offset:-0.03, last:108, order:'0HIJGI3', color:'#ffad82', accent:'#65ffc5'},
    {id:'sakura', title:'Petal Chase', genre:'J-Rock', style:'band', bpm:176, duration:59.22, art:17, preview:21.788,
     offset:-0.03, last:166, order:'0AGCNLKDEF3', color:'#ffa9c5', accent:'#8edfff'},
    {id:'jazz', title:'Blue Hour', genre:'Swing Jazz', style:'chill', bpm:132, duration:70.12, art:18, preview:14.513,
     offset:-0.032, last:144, order:'0ILGIMBQ33', color:'#fadd56', accent:'#5fbfff', swing:.155},
    {id:'trap', title:'Ice Blink', genre:'Trap', style:'beat', bpm:148, duration:72.02, art:19, preview:25.912,
     offset:-0.034, last:172, order:'0MHDC1KBC2M', color:'#86deff', accent:'#b8acff', holes:[[145,152]]},
    {id:'arena', title:'Boss Bloom', genre:'Symphonic Game', style:'world', bpm:152, duration:64.95, art:20, preview:18.922,
     offset:-0.025, last:156, order:'0HNGPDCEPF', color:'#ffa222', accent:'#ff5c76'},
    {id:'funk', title:'Limewire', genre:'Funk Rock', style:'band', bpm:110, duration:58.78, art:21, preview:8.699,
     offset:-0.028, last:100, order:'0GJMKL3', color:'#adff48', accent:'#15ffe8'},
    {id:'drum', title:'Afterburn', genre:'Drum & Bass', style:'club', bpm:174, duration:59.12, art:22, preview:16.52,
     offset:-0.032, last:160, order:'0KNBPLDGFN3', color:'#ffa636', accent:'#91eeff'},
    {id:'velvet', title:'Velvet Steps', genre:'R&B', style:'chill', bpm:90, duration:66.26, art:23, preview:21.301,
     offset:-0.032, last:94, order:'0IHIM3', color:'#ff6498', accent:'#d28bff'},
    {id:'metal', title:'Iron Howl', genre:'Metal', style:'band', bpm:156, duration:66.2, art:24, preview:12.275,
     offset:-0.033, last:164, order:'0NPGLKNCDF3', color:'#ff6c5a', accent:'#d7e9ff'},
    {id:'future', title:'Cloud Nine', genre:'Future Bass', style:'pop', bpm:150, duration:70.72, art:25, preview:6.37,
     offset:-0.03, last:168, order:'0CB2JNKCAM3', color:'#ff9ae6', accent:'#67eeff'},
    {id:'salsa', title:'Fuego', genre:'Salsa', style:'world', bpm:168, duration:64.18, art:26, preview:11.4,
     offset:-0.029, last:172, order:'0GLJADLBGN3', color:'#ff724d', accent:'#f9ff52'},
    {id:'pulsewave', title:'Laser Court', genre:'Techno', style:'club', bpm:142, duration:75.06, art:27, preview:20.249,
     offset:-0.033, last:174, order:'0KNGKPLM2H3', color:'#52ff73', accent:'#50f3ff'},
    {id:'cocoa', title:'Sunday Walk', genre:'Acoustic Pop', style:'chill', bpm:102, duration:60.3, art:28, preview:9.381,
     offset:-0.031, last:96, order:'0HIGJQ3', color:'#ffce63', accent:'#72ffcc'},
    {id:'garage', title:'Loopline', genre:'UK Garage', style:'pop', bpm:130, duration:74.45, art:29, preview:14.739,
     offset:-0.03, last:156, order:'0IGLCHKBJ3', holes:[[129,132]], color:'#64fff1', accent:'#fe6b88'},
    {id:'afro', title:'Mango Club', genre:'Afrobeats', style:'beat', bpm:104, duration:61.2, art:30, preview:18.458,
     offset:-0.004, last:96, order:'0JI1LG3', color:'#ffe82d', accent:'#3dffc9'}
  ];
  const extra=typeof module!=='undefined'&&module.exports?require('./disc.js'):root.Air.disc;
  tracks.push(...extra);
  const timing=typeof module!=='undefined'&&module.exports?require('./timing.js'):root.Air.timing;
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
    G:   ['20312031', '203.120.312.01u.', '2.031.2.0.3.1.2.3.10.2.3.0.1.d..'],
    H:   ['0.3.1.20', '0-3.1-2.0.3.1-2.', '0---3.1.2.0.3--.1---2.0.3.1.2--.'],
    I:   ['130.213.', '1.30.2-13.0.21-.', '1.30..2.1.3.0--.2.13..0.3.1.2--.'],
    J:   ['31203.02', '312.031.203.120.', '3.1.2..03.1.2.0.2.0.3..12.0.3.1.'],
    K:   ['0312u.13', '0.3.120.3.12.0d.', '0.3.1.2.031.2.0.3.1.2.0.312.0.3.'],
    L:   ['2031021u', '2.03.12.031.20u.', '2.03..1.2.03..1.0.21..3.0.21..u.'],
    M:   ['1.3.0.12', '1-3.0.2.1.3.0-2.', '1---3.0.2..13.0.1.3.0---2..03.1.'],
    N:   ['0213d.02', '0213.0213.0.2.d.', '0.2.1.3.0.213.0.2.0.3.1.2.031.d.'],
    P:   ['u.03d.12', 'u.0312..d.1203..', 'u...0.3.1.2.03..d...1.2.0.3.12..'],
    Q:   ['120.312.', '1.20.3.12.03.1u.', '1.20..3.1.2.03..2.03..1.2.0.31..'],
    R:   ['1.3.0213', '1-2.0.3.2-1.3.0.', '1--.2.0.3.0.2-..2--.1.3.0.3.1-..'],
    S:   ['2031u.03', '2.0312..1.3.0.u.', '2.0.3.1.20..31..1.3.0.2.u...y...'],
    V:   ['0.3.0213', '0.31.2-.1.20.3-.', '0.3.1.2.0-3..2..1.2.0.3.1-2..3..'],
    F:   ['u.d.0312', 'u.d.0312x.y.0312', 'u...d...0.3.1.2.x...y...0.3.1.2.']
  };
  const chords = {u:[0,2],d:[1,3],x:[0,3],y:[1,2]};
  function authoredTime(t,beat) {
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

  function beatTime(t,beat){
    const base=authoredTime(t,beat);
    const map=!t.custom&&!t.grid&&timing?.[t.id];
    if(!map?.length)return base;
    const whole=Math.floor(beat),phase=beat-whole,split=.5+(t.swing||0);
    const at=clamp(2*whole+(phase<split?phase/split:1+(phase-split)/(1-split)),0,map.length-1);
    const i=Math.floor(at);
    return base+mix(map[i],map[i+1]??map[i],at-i)/1000;
  }
  const pulses=new WeakMap();
  function pulseAt(track,time){
    if(track.pulseSong)return pulseAt(track.pulseSong,track.pulseStart+time*track.pulseSpeed);
    let grid=track.pulseGrid||track.grid;
    const measured=!grid&&track.last&&!track.custom&&timing?.[track.id];
    const split=.5+(track.swing||0);
    if(measured){
      grid=pulses.get(track);
      if(!grid){
        grid=Array.from({length:2*Math.floor(track.last)+5},(_,i)=>beatTime(track,(i>>1)+(i%2?split:0)));
        pulses.set(track,grid);
      }
    }
    if(!grid?.length)return (time-track.offset)*track.bpm/60;
    if(time<grid[0])return (time-grid[0])*track.bpm/60;
    let a=0,b=grid.length-1;
    if(time>=grid[b])return (measured?b/2:b)+(time-grid[b])*track.bpm/60;
    while(b-a>1){
      const m=(a+b)>>1;
      if(grid[m]<=time)a=m;else b=m;
    }
    const f=(time-grid[a])/Math.max(.001,grid[b]-grid[a]);
    if(!measured)return a+f;
    return (a>>1)+(a%2?split+(1-split)*f:split*f);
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
        // Swing the off-beats of the sax chart while keeping each downbeat fixed.
        const position=beat+(t.swing&&beat%1?t.swing:0);
        const when=beatTime(t,position);
        // Keep the authored pattern stable for saved ghosts and league scores.
        const original=authoredTime(t,position);
        if(original<.8 || original>t.duration-.48)continue;
        const lanes=chords[c]||[Number(c)];
        if(lanes.some(lane=>original-gap[lane>>1]<.23))continue;
        let span=0;
        while(pattern[pos+span+1]==='-')span++;
        let len=span ? beatTime(t,beat+span*step)-when : 0;
        const tail=authoredTime(t,beat+span*step);
        if (tail>t.duration-.4 || beat+span*step>end) len=0;
        if(t.holes?.some(([a])=>beat<a&&beat+span*step>=a))len=0;
        for(const lane of lanes){
          out.push({time:when, lane, len, pair:lanes.length===2, beat:position});
          gap[lane>>1]=len?tail:original;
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
      this.lanes=Array.from({length:notes.some(n=>n.body)?7:4},(_,i)=>this.notes.filter(n=>n.lane===i));
      this.cursor=this.lanes.map(()=>0);
      this.level=level;
      this.mode=mode;
      this.win=windows(level,mode);
      this.grace=mode==='cam'?.16:.08;
      this.on=listener;
      this.count=[0,0,0,0];
      this.points=0;
      this.maxCombo=this.combo=this.seen=0;
      this.errors=[];
      this.down=this.lanes.map(()=>false);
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
      const rank=(note.body?[.20,.33,.48]:this.win).findIndex(x=>Math.abs(d)<=x+1e-8);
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
        } else if(time>n.time+(n.body?.48:this.win[2])+1e-8)this.finish(n,3,null);
        else break;
      }
    }
    update(time) {for(let i=0;i<this.lanes.length;i++)this.updateLane(i,time);}
    // A camera gap never creates an input. Preserve every settled judgment and
    // require a fresh stroke for any unfinished hold after the new lead-in.
    recover(pos,latency,step) {
      const pending=this.notes[this.first];
      if(this.mode!=='cam'||this.settled||!pending||pos<0||pending.time+latency>pos+.12)return null;
      for(let lane=0;lane<this.lanes.length;lane++){
        this.down[lane]=false;
        const n=this.next(lane);
        if(n?.state===1){
          n.state=0;delete n.rank;delete n.diff;delete n.off;
        }
      }
      return Math.max(0,Math.min(pos,pending.time+Math.min(0,latency))-clamp(step*2,.86,1.35));
    }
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
