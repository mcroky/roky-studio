/* AIRBEAT World Tour. Simulation and persistence use only plain, bounded records. */
(function(root){
  'use strict';
  const node=typeof module!=='undefined'&&module.exports;
  const A=node?require('./engine.js'):root.Air;
  const C=node?require('./career.js'):A.career;
  const {tracks,chart,clamp}=A;
  const num=(v,cap=1e8)=>Number.isSafeInteger(v)?clamp(v,0,cap):0;
  const pick=(arr,n)=>Array.from({length:n},(_,i)=>num(arr?.[i],1000000));
  const unique=(arr,predicate,n=100)=>Array.from(new Set(Array.isArray(arr)?arr.filter(predicate):[])).slice(0,n);
  const ids=new Set(tracks.map(t=>t.id));
  const findSong=id=>tracks.find(t=>t.id===id);
  const players=['Rin','Jett','Pia','Noel','Lumi','Rio'];
  const gearNames=['Standard','Bass Paw','Flare','Tidal','Spirit','Obsidian','Thunder','Wing','Echo','Inferno','Nova'];
  const effects=['Pulse','Bloom','Spark','Orbit','Comet','Prism','Crown'];
  const costumes=['Circuit','Marine','Candy','Voltage','Eclipse','Aurora','Solar','Cosmos'];
  const colors=['#ffea25','#08f0ee','#ff639d','#a9ff32','#b29cff','#51ffe2','#ff9349','#d9c8ff'];
  const bossList=[
    // Name, song, chart, shield to break as % of available damage, volley length, accent
    ['Bit Cat',    'pixel',0,54,2,'#94fb3a'],
    ['Kongo',      'funk',0,60,2,'#ff8b24'],
    ['Tsunami',    'ocean',1,60,3,'#38dbff'],
    ['Kitsune',    'moon',1,64,3,'#ff7aab'],
    ['Onyx',       'phonk',1,68,3,'#ffde41'],
    ['Tempest',    'trance',1,72,3,'#e38eff'],
    ['Corvid',     'red',1,75,4,'#ff626c'],
    ['Sub Zero',   'pulsewave',2,70,4,'#42e9fc'],
    ['Pyra',       'metal',2,75,4,'#ff6934'],
    ['Astral',     'crown',2,80,4,'#fff17f']
  ].map(([name,id,diff,hp,volley,color],i)=>({name,id,diff,hp,volley,color,index:i,level:(i+1)*5}));
  const day=(stamp=Date.now())=>Math.floor((stamp+32400000)/86400000);
  const epoch=day(Date.UTC(2026,11,28));
  const week=d=>Math.max(0,Math.floor((d-epoch)/7));
  const season=d=>Math.floor(week(d)/4);
  const seasonInfo=d=>{
    const w=week(d),s=season(d);
    return {id:s,number:s+1,index:w%4,week:w,first:epoch+28*s,end:epoch+28*(s+1)-1,
      weekEnd:epoch+7*(w+1)-1,costume:4+s%4};
  };
  const goals=[3,4,140,1];
  function weekly(data,d=day()){
    const info=seasonInfo(d),list=data.weeks[info.week]||freshWeek();
    const amounts=[list.plays,list.ids.length,list.perfect,list.special?1:0];
    const points=Array.from({length:4},(_,i)=>data.weeks[info.id*4+i]?.stars||0).reduce((a,b)=>a+b,0);
    return {...info,amounts,goals,points,stars:list.stars};
  }
  const freshWeek=()=>({plays:0,ids:[],perfect:0,special:0,stars:0});
  function normalizeWeek(w){
    const q={plays:num(w?.plays,999),ids:unique(w?.ids,v=>ids.has(v)),perfect:num(w?.perfect,1e6),special:num(w?.special,1)};
    q.stars=[q.plays,q.ids.length,q.perfect,q.special].filter((n,i)=>n>=goals[i]).length;
    return q;
  }
  const maxList=(a,b)=>a.map((v,i)=>Math.max(v,b[i]));
  const slots=['hero','suit','gear','effect'];
  function unlocked(p,xp,slot,index){
    const level=C.status(xp).level;
    if(!Number.isInteger(index)||index<0)return false;
    switch(slot){
      case 'hero': return level>=[1,3,9,18,31,41][index];
      case 'suit': return index<4?level>=[1,6,21,39][index]:index<=7&&p.costumes.includes(index);
      case 'gear': return !index||p.defeated.includes(index-1);
      case 'effect': return level>=[1,4,14,26,36,43,47][index];
      default:return false;
    }
  }
  function equip(p,xp,slot,i){
    if(!unlocked(p,xp,slot,i))return false;
    p[slot]=i;return true;
  }
  function restore(raw,xp=0){
    const b=raw||{},data={
      hero:0,suit:0,gear:0,effect:0,
      defeated:unique(b.defeated,v=>Number.isInteger(v)&&v>=0&&v<10,10),
      costumes:unique(b.costumes,v=>Number.isInteger(v)&&v>=4&&v<8,4),
      bossBest:pick(b.bossBest,10),weeks:{},dance:{},workouts:{}
    };
    for(const key of Object.keys(b.weeks||{}).filter(k=>/^\d{1,5}$/.test(k)).sort((a,b)=>b-a).slice(0,12)){
      data.weeks[key]=normalizeWeek(b.weeks[key]);
    }
    for(const [k,v] of Object.entries(b.dance||{})){
      if(/^[a-z]+_[012]$/.test(k)&&ids.has(k.split('_')[0]))data.dance[k]=num(v,1e6);
    }
    // Each completed workout is an immutable entry. Importing a duplicate doesn't add time.
    const sessions=Object.entries(b.workouts||{}).filter(([key,v])=>/^\d{12,14}-[a-z0-9]{4,8}$/.test(key)&&[5,10,20].includes(v?.min))
      .sort(([a],[b])=>b.localeCompare(a)).slice(0,180);
    for(const [key,v] of sessions)data.workouts[key]={min:v.min,hits:num(v.hits,10000),total:num(v.total,10000),mode:v.mode==='cam'?'cam':'manual'};
    for(const k of slots)equip(data,xp,k,num(b[k]));
    return data;
  }
  function merge(a,b,xp){
    const p=restore(a,xp),q=restore(b,xp);
    p.defeated=unique([...p.defeated,...q.defeated],()=>true);
    p.costumes=unique([...p.costumes,...q.costumes],()=>true);
    p.bossBest=maxList(p.bossBest,q.bossBest);
    for(const [key,value] of Object.entries(q.dance))p.dance[key]=Math.max(p.dance[key]||0,value);
    Object.assign(p.workouts,q.workouts);
    for(const [k,w] of Object.entries(q.weeks)){
      const old=p.weeks[k]||freshWeek();
      p.weeks[k]=normalizeWeek({plays:Math.max(w.plays,old.plays),perfect:Math.max(w.perfect,old.perfect),
        special:Math.max(w.special,old.special),ids:[...old.ids,...w.ids]});
    }
    return restore(p,xp);
  }
  // The first five levels are available using the regular catalogue without a boss win.
  // A one-off first victory earns XP. Equipment never modifies a note's grade.
  function progress(pref,song,diff,mode,s,context={},d=day()){
    if(!ids.has(song.id)||s.total<4||s.total-s.count[3]<Math.max(4,Math.ceil(.1*s.total)))return null;
    const data=pref.tour,prior=weekly(data,d),w=data.weeks[prior.week]||freshWeek();
    const start=C.status(pref.career.xp);
    const info={bonus:0,cleared:false,newGear:0,seasonGift:0,stars:0};
    const fight=context.battle;
    if(fight){
      const i=fight.spec.index;
      if(start.level<fight.spec.level||fight.trial)return null;
      data.bossBest[i]=Math.max(data.bossBest[i],s.score);
      if(fight.victory&&!data.defeated.includes(i)){
        data.defeated.push(i);info.newGear=i+1;info.bonus+=100+i*10;
      }
      info.cleared=fight.victory;
    }
    if(context.dance){
      const key=song.id+'_'+diff;
      data.dance[key]=Math.max(data.dance[key]||0,s.score);
    }
    w.plays++;w.perfect+=s.count[0];
    if(context.workout){
      context.workout.results.forEach((q,i)=>{
        if(q.total-q.count[3]>=Math.max(4,Math.ceil(q.total*.1)))w.ids.push(context.workout.items[i].id);
      });
    }else w.ids.push(song.id);
    if(context.dance||fight||context.workout)w.special=1;
    data.weeks[prior.week]=normalizeWeek(w);
    const current=weekly(data,d);
    info.stars=Math.max(0,current.stars-prior.stars);info.bonus+=info.stars*45;
    if(current.points>=6&&!data.costumes.includes(current.costume)){
      data.costumes.push(current.costume);info.seasonGift=current.costume;
    }
    info.bonus=Math.min(C.cap-start.xp,info.bonus);
    pref.career.xp+=info.bonus;
    for(const k of Object.keys(data.weeks))if(+k<prior.week-11)delete data.weeks[k];
    return info;
  }
  function augment(report,info,pref){
    if(!report||!info?.bonus)return;
    report.gain+=info.bonus;
    report.details.push(['xpTour',info.bonus]);
    report.after=C.status(pref.career.xp);
    report.up=report.before.level<report.after.level;
    report.rankUp=report.before.rank<report.after.rank;
    report.unlocks=C.skins.filter(s=>s.at>report.before.level&&s.at<=report.after.level);
    if(report.active&&pref.career.history.length)pref.career.history[0].gain=report.gain;
  }
  // A boss telegraphs volleys throughout the chart. Marked notes do double damage.
  // Missing most of a volley costs one shield, irrespective of the device.
  class Battle{
    constructor(spec,notes,trial=false){
      this.spec=spec;this.trial=trial;
      this.waves=[];this.shield=3;this.damage=0;this.hitAt=-9;this.lastEvent='';
      const length=spec.volley;
      for(const fraction of [.17,.36,.54,.70,.86]){
        let i=Math.round(fraction*notes.length);
        while(i>0&&notes[i].time===notes[i-1].time)i--;
        let end=Math.min(notes.length,i+length);
        while(end<notes.length&&notes[end].time===notes[end-1].time)end++;
        const wave={time:notes[i].time,total:end-i,seen:0,hits:0};
        for(let j=i;j<end;j++)notes[j].wave=this.waves.length;
        this.waves.push(wave);
      }
      const possible=notes.reduce((a,n)=>a+(n.wave===undefined?1:2),0)*100;
      this.hp=Math.ceil(possible*spec.hp/100);
    }
    hit(note,rank,time){
      const wave=this.waves[note.wave];
      this.damage+=[100,82,55,0][rank]*(wave?2:1);
      if(rank!==3)this.hitAt=time;
      if(!wave)return;
      wave.seen++;
      if(rank!==3)wave.hits++;
      if(wave.seen===wave.total){
        const defended=wave.hits>=Math.ceil(wave.total*.6);
        if(!defended)this.shield=Math.max(0,this.shield-1);
        this.lastEvent=defended?'blockedWave':'lostShield';this.eventAt=time;
      }
    }
    phase(pos){
      const wave=this.waves.find(w=>w.seen<w.total);
      return (pos>=this.eventAt&&pos<this.eventAt+.85)?this.lastEvent:
        wave&&pos>=wave.time-1.5?'waveAlert':'';
    }
    get remaining(){return Math.max(0,Math.ceil(100*(1-this.damage/this.hp)));}
    get victory(){return this.remaining===0&&this.shield>0;}
  }

  // Fit actual seconds of music, not wall time. Leave at least 24 seconds for the cooldown.
  function routine(minutes,rotation=0){
    if(![5,10,20].includes(minutes))throw Error('Duration');
    const library=tracks.filter(t=>t.duration>=40);
    const playlist=[],used=new Set();
    const themes=[['chill','pop','world','latin'],['beat','retro','kr','club'],['band','score','club','retro']];
    let left=minutes*60;
    while(left>.0001){
      const warm=!playlist.length,cool=left<=90;
      const phase=warm?0:cool?3:Math.floor(playlist.length/2)%2?2:1;
      const bpm=[93,119,145,94][phase];
      const pool=library.filter(t=>!used.has(t.id)&&(!cool||left<=t.duration||left-t.duration>=24));
      if(!pool.length)throw Error('Insufficient catalogue');
      const rank=t=>Math.abs(t.bpm-bpm)+(themes[phase%3].includes(t.style)?0:9)+(cool&&t.duration<left?19:0);
      pool.sort((a,b)=>rank(a)-rank(b)||a.id.localeCompare(b.id));
      const size=Math.min(phase===0?6:phase===3?5:9,pool.length);
      const take=pool[(rotation+(1+Math.floor(rotation/6))*playlist.length)%size];
      let seconds=Math.min(take.duration,left);
      if(left>seconds&&left-seconds<24)seconds=left-24;
      if(seconds<23.99)throw Error('Segment');
      const item={id:take.id,song:take,phase,seconds:+seconds.toFixed(3),offset:minutes*60-left};
      used.add(take.id);playlist.push(item);
      left=+(left-seconds).toFixed(3);
    }
    playlist.at(-1).phase=3;
    return playlist;
  }
  function trainingNotes(item,level){
    const stop=item.seconds-.55;
    return chart(item.song,level).filter(n=>n.time<stop).map(n=>n.time+n.len>stop?{...n,len:0}:n);
  }
  class Workout{
    constructor(min,level,rotation=0){
      this.minutes=min;this.level=level;this.items=routine(min,rotation);this.index=0;
      this.results=[];this.started=Date.now();this.id=this.started+'-'+Math.random().toString(36).slice(2,8).padEnd(6,'0');
    }
    get current(){return this.items[this.index];}
    get last(){return this.index===this.items.length-1;}
    get totals(){
      const count=[0,0,0,0];let maxCombo=0;
      for(const s of this.results){s.count.forEach((n,i)=>count[i]+=n);maxCombo=Math.max(maxCombo,s.maxCombo);}
      const total=count.reduce((a,b)=>a+b,0);
      const points=count[0]*100+count[1]*82+count[2]*55;
      const accuracy=points/Math.max(1,total);
      const score=Math.round(accuracy*10000);
      return {count,total,maxCombo,score,hits:total-count[3],accuracy,full:total>0&&!count[3],
        median:null,rating:['SS','S','A','B','C','D'][[98,93,85,75,60,0].findIndex(n=>accuracy>=n)]};
    }
    advance(s){
      if(this.results.length!==this.index)throw Error('Duplicate segment');
      this.results.push(s);
      if(this.last)return false;
      this.index++;return true;
    }
    record(data,mode){
      const {total,hits}=this.totals;
      if(this.results.length!==this.items.length||hits<Math.ceil(total*.1)||data.workouts[this.id])return false;
      data.workouts[this.id]={min:this.minutes,hits,total,mode};
      const keys=Object.keys(data.workouts).sort();
      while(keys.length>180)delete data.workouts[keys.shift()];
      return true;
    }
  }
  const api={slots,players,costumes,effects,gearNames,colors,bossList,day,week,season,weekly,unlocked,equip,
    restore,merge,progress,augment,Battle,routine,trainingNotes,Workout,findSong};
  if(node)module.exports=api;else A.tour=api;
})(globalThis);
