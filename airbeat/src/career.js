/* Persistent player progress. No camera, file or profile data is used in the save. */
(function(root){
  'use strict';
  const A=root.Air||(typeof require==='function'?require('./engine.js'):null);
  const {tracks,clamp}=A;
  const MAX=50;
  // Costs are 100, 110, ... 580. Use total XP as the single source of truth.
  const threshold=level=>(level-1)*(100+5*(level-2));
  const cap=threshold(MAX);
  const int=(v,max=1e8)=>Number.isSafeInteger(v)?clamp(v,0,max):0;
  const skins=[
    // unlock level, stage, left pad, right pad, left shadow, right shadow, motif
    [1,'Airbeat','#1bf6ef','#ff53ad','#007d9d','#c41979','pulse'],
    [2,'Sunrise','#ff8b58','#61e9ff','#c33c00','#176fda','sun'],
    [4,'Mint Drop','#77ff96','#cf94ff','#009869','#824cde','prism'],
    [7,'Sakura','#ff87b9','#7df3fc','#ce4b86','#0d94d3','petal'],
    [11,'Overdrive','#6caeff','#ff6d6d','#2e44b6','#cb2b3b','bolt'],
    [16,'Moonlight','#b4a1ff','#67ffc9','#7a53d7','#16937e','orbit'],
    [22,'Voltage','#a9ff3c','#ff7dea','#568a0a','#c837b1','bolt'],
    [29,'Supernova','#ff915d','#b3a4ff','#ba411d','#624cd5','orbit'],
    [38,'Stardust','#84efff','#ff9080','#2869cb','#d63865','prism'],
    [50,'Aurora X','#63ffb6','#ed92ff','#0886a5','#b53ad8','nova']
  ].map(([at,name,l,r,ld,rd,motif])=>({at,name,colors:[l,r],shadow:[ld,rd],motif}));
  const titles=['Rookie','Groover','Beat Rider','Freestyler','Headliner','Virtuoso','Superstar','Icon','Maestro','Legend','Air Master'];
  const titleAt=[1,3,6,10,14,19,24,30,36,43,50];
  const styles=['pop','club','beat','band','chill','world','kr','retro','score','latin'];
  function status(xp){
    xp=int(xp,cap);
    let level=1;
    while(level<MAX&&xp>=threshold(level+1))level++;
    const max=level===MAX;
    const current=xp-threshold(level);
    const cost=max?0:threshold(level+1)-threshold(level);
    const rank=titleAt.filter(at=>at<=level).length-1;
    return {level,max,current,cost,xp,remaining:cost-current,ratio:max?1:current/cost,rank,title:titles[rank]};
  }
  // Across devices or editions, carry over each best score, longest combo and all daily stars.
  function combine(p,b){
    const records={...p.records},days={...p.days};
    for(const [key,r] of Object.entries(b.records)){
      const old=records[key];
      const winner=old&&old.score>=r.score?old:r;
      records[key]={...winner,maxCombo:Math.max(r.maxCombo,old?.maxCombo||0),full:r.full||!!old?.full};
    }
    for(const [key,d] of Object.entries(b.days)){
      const old=days[key];
      days[key]={mask:(old?.mask||0)|d.mask,score:Math.max(old?.score||0,d.score)};
    }
    return {records,days,plays:Math.max(p.plays,b.plays)};
  }
  function bestScores(records){
    const scores=new Map();
    for(const [id,row] of Object.entries(records)){
      const song=id.split('_')[0];
      if(!scores.has(song)||row.score>scores.get(song).score)scores.set(song,row);
    }
    return scores;
  }
  function collection(records){
    const best=bestScores(records),cleared=t=>(best.get(t.id)?.score||0)>=600000;
    return styles.map(id=>{
      const songs=tracks.filter(t=>t.style===id);
      return {id,songs,count:songs.filter(cleared).length,next:songs.find(t=>!cleared(t))};
    });
  }
  function restore(data,records={}){
    // v1.0 records can only prove the best play of each chart, not every past run.
    let xp=int(data?.xp,cap),legacy=int(data?.legacy,xp);
    if(data==null){
      const known=new Set(tracks.map(t=>t.id));
      for(const [key,row] of Object.entries(records)){
        if(!known.has(key.split('_')[0])||row.score<100000)continue;
        xp+=Math.round(row.score/10000)+20+(row.full?20:0);
      }
      legacy=xp=Math.min(xp,cap);
    }
    const p=status(xp);
    const index=int(data?.skin,skins.length-1);
    const skin=skins[index].at<=p.level?index:0;
    const history=(Array.isArray(data?.history)?data.history:[]).filter(q=>
      q&&tracks.some(t=>t.id===q.id)&&['manual','cam'].includes(q.mode)&&[0,1,2].includes(q.level)
    ).slice(0,12).map(q=>({
      id:q.id,level:q.level,mode:q.mode,score:int(q.score,1000000),gain:int(q.gain,2000),
      combo:int(q.combo,9999),day:int(q.day,99999),
      ...(['bosses','dance'].includes(q.event)?{event:q.event}:{}),
      ...(q.event==='exercise'&&[5,10,20].includes(q.minutes)?
        {event:'exercise',minutes:q.minutes,rotation:int(q.rotation,11)}:{})
    }));
    return {xp,legacy,skin,history};
  }
  function reward(pref,song,level,mode,summary,day,newStars=0,special=false){
    // Call just before changing the high score. No local filenames or practice attempts in history.
    if(song.custom||!tracks.includes(song))return null;
    const career=pref.career;
    const before=status(career.xp);
    const {score,maxCombo,count,total,full}=summary;
    const details=[];
    const credit=(key,n)=>{if(n>0)details.push([key,n]);};
    const hits=total-count[3];
    const active=hits>=Math.max(4,Math.ceil(.1*total));
    if(active&&!before.max){
      const accuracy=clamp(score/1000000,0,1);
      credit('xpPlay',Math.round((25+70*accuracy)*[.9,1,1.25][level]));
      credit('xpChain',full?30:Math.min(20,Math.floor(maxCombo/10)*4));
      const prev=pref.records[song.id+'_'+level+'_'+mode];
      const first=!special&&score>=600000&&(bestScores(pref.records).get(song.id)?.score||0)<600000;
      if(first){
        credit('xpFirst',40);
        const count=collection(pref.records).find(g=>g.id===song.style)?.count;
        credit('xpStyle',count===0?25:count===2?65:count===4?120:count===7?130:count===9?180:0);
      }else if(!special&&prev&&score>prev.score)credit('xpBest',15);
      credit('xpDaily',int(newStars,3)*35);
    }
    const gain=Math.min(cap-before.xp,details.reduce((n,item)=>n+item[1],0));
    career.xp=before.xp+gain;
    const after=status(career.xp);
    const unlocks=skins.filter(s=>s.at>before.level&&s.at<=after.level);
    if(active){
      career.history.unshift({id:song.id,level,mode,score,gain,combo:maxCombo,day});
      career.history.length=Math.min(12,career.history.length);
    }
    return {gain,before,after,details,unlocks,active,up:after.level>before.level,rankUp:before.rank!==after.rank};
  }
  const api={MAX,styles,skins,titles,titleAt,status,threshold,cap,restore,reward,collection,bestScores,combine};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else A.career=api;
})(globalThis);
