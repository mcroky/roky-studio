'use strict';
// The rail battle is independent of DOM, art, clocks and storage. Time is in seconds.
// Lane, input and damage decisions live here. The renderer consumes events only.
const raidCore=(()=>{
  const heroes=[
    {id:0,name:'한서윤',skill:'잔향 속사',tag:'속사',hint:'5초간 연사 속도 2배',color:'#61dcff',glyph:'bolt',power:245},
    {id:1,name:'리아',skill:'생명의 뿌리',tag:'회복',hint:'체력 25 회복 · 남는 양은 보호막',color:'#78f0ac',glyph:'leaf',power:120},
    {id:2,name:'라힘',skill:'시간 굴절',tag:'감속',hint:'5초간 적 공격 감속 · 전원 대기 2초 단축',color:'#ffca69',glyph:'time',power:270},
    {id:3,name:'이안',skill:'거울 반격',tag:'반사',hint:'5초간 회피 시 240 반격 · 맞으면 540 반사 후 종료',color:'#c7a1ff',glyph:'moon',power:160},
    {id:4,name:'마린',skill:'심해 인력',tag:'흡수',hint:'보석 1개 획득 · 5초간 모든 보석 흡수',color:'#7eafff',glyph:'wave',power:200},
    {id:5,name:'레나',skill:'용광로 일격',tag:'폭딜',hint:'강력한 일격 · 4초간 모든 피해 33% 증가',color:'#ff8464',glyph:'fire',power:535}
  ];
  const levels=[
    {name:'일반',hp:17900,hit:17,speed:1},
    {name:'정예',hp:23000,hit:22,speed:1.15},
    {name:'악몽',hp:28200,hit:27,speed:1.3}
  ];
  // One signature move per unordered trio. Order still determines the lead
  // and which active power can amplify later hits.
  const combinations=[
    ['012','사계의 심장','haste'],['013','달빛 온실','ward'],['014','푸른 정원','heal'],
    ['015','불꽃 우편','burn'],['023','잔향의 모래시계','haste'],['024','해류 가속','rapid'],
    ['025','태양 폭주','blast'],['034','거울 바다','ward'],['035','월식 섬광','blast'],
    ['045','폭풍 전선','rapid'],['123','영원의 숲','heal',1350],['124','태초의 비','ward',995],
    ['125','잿빛 개화','burn'],['134','심해의 달','rapid'],['135','초승달 불씨','burn'],
    ['145','생명의 불꽃','blast'],['234','무중력 해일','haste'],['235','일식의 칼날','blast'],
    ['245','증기 폭발','burn'],['345','붉은 만조','rapid']
  ];
  const finishers={
    haste:[700,'전원 대기 시간 3초 단축'],ward:[795,'보호막 18 획득'],
    heal:[800,'체력 16 회복'],burn:[830,'4초간 추가 화상 피해'],
    rapid:[735,'4초간 초고속 연사'],blast:[1170,'방어를 꿰뚫는 집중 타격']
  };
  const links=Object.fromEntries(combinations.map(([key,name,type,power])=>{
    const [base,bonus]=finishers[type];
    const damage=power??base;
    return [key,{key,name,type,damage,bonus}];
  }));
  const link=team=>links[team.slice().sort((a,b)=>a-b).join('')];
  const valid=team=>Array.isArray(team)&&team.length===3&&team.every(i=>Number.isInteger(i)&&!!heroes[i])&&!!link(team);
  const setup=[0,1,5], lanes=[0,1,2];
  const cooldown=14, chainWindow=6, roundTime=60, gemGoal=4;
  function create(team=setup,difficulty=0,day=0){
    if(!valid(team)||!Number.isInteger(difficulty)||!levels[difficulty])throw Error('Invalid battle configuration');
    const level=levels[difficulty];
    return {
      team:[...team],combo:link(team),level,difficulty,day,featured:((day%6)+6)%6,
      seed:((day+91)*13799+419)>>>0,time:0,outcome:'',phase:1,
      hp:100,shield:0,boss:level.hp,lane:1,lead:team[0],cd:[0,0,0],
      buffs:{rapid:0,slow:0,mirror:0,magnet:0,expose:0},
      chain:[],chainLeft:0,burst:null,gems:0,burn:0,burnNext:0,streak:0,
      nextWave:1.15,wave:null,waveIndex:0,shot:0.22,escapeAt:-100,stats:{
        casts:0,links:0,evades:0,perfect:0,reflect:0,hits:0,pickups:0,weakHits:0,breaks:0,bestStreak:0
      },events:[]
    };
  }
  function random(s,n){
    s.seed=(Math.imul(1664525,s.seed)+1013904223)>>>0;
    return Math.floor(s.seed*n/4294967296);
  }
  function emit(s,type,detail={}){s.events.push({type,...detail});}
  function finish(s,outcome){
    if(s.outcome)return;
    s.outcome=outcome;
    emit(s,'end',{outcome});
  }
  const armored=s=>s.phase===2&&s.stats.breaks===0;
  function damage(s,base,kind,hero=s.lead){
    if(s.outcome)return;
    // Cracking the mask even before the phase change prevents its resistance.
    const value=Math.round(base*(s.buffs.expose>0?1.33:1)*(armored(s)&&kind!=='punch'?.5:1));
    s.boss=Math.max(0,s.boss-value);
    emit(s,'damage',{kind,value,hero});
    if(s.boss===0){finish(s,'win');return;}
    if(s.phase===1 && s.boss<=s.level.hp*.5){
      s.phase=2;emit(s,'phase');
    }
  }
  function heal(s,n){
    const added=Math.min(n,100-s.hp);
    const shield=Math.min(35-s.shield,n-added);
    s.hp+=added;s.shield+=shield;
    if(added||shield)emit(s,'heal',{value:added,barrier:shield});
  }
  function hasten(s,n){
    for(let i=0;i<3;i++)s.cd[i]=Math.max(0,s.cd[i]-n);
  }
  function getGem(s,fromSkill=false){
    s.gems=Math.min(gemGoal,s.gems+1);
    s.stats.pickups++;
    hasten(s,1);
    emit(s,'gem',{fromSkill});
    damage(s,85,'gem');
  }
  function startBurst(s){
    if(s.gems<gemGoal||s.wave||s.burst||s.outcome)return;
    s.gems=0;
    s.burst={left:3.2,hits:0};
    emit(s,'burst');
  }
  function breakMask(s){
    if(!s.burst||s.outcome)return false;
    const hit=++s.burst.hits;
    s.stats.weakHits++;
    if(hit===3){
      s.stats.breaks++;
      s.burst=null;
      s.nextWave=.65;
    }
    emit(s,'punch',{hit});
    damage(s,hit===3?680:300,'punch');
    return true;
  }
  function change(s,lane){
    if(s.outcome||!lanes.includes(lane)||lane===s.lane)return false;
    const old=s.lane;
    if(s.wave?.danger.includes(old)&&!s.wave.danger.includes(lane))s.escapeAt=s.time;
    s.lane=lane;
    emit(s,'move',{old,lane});
    return true;
  }
  function unite(s){
    const {damage:value,type}=s.combo;
    s.chain=[];s.chainLeft=0;
    s.stats.links++;
    emit(s,'link',{combo:s.combo});
    if(type==='heal')heal(s,16);
    if(type==='ward')s.shield=Math.min(35,s.shield+18);
    if(type==='rapid')s.buffs.rapid+=4;
    if(type==='haste')hasten(s,3);
    if(type==='burn'){s.burn=8;s.burnNext=.5;}
    damage(s,value,'link');
  }
  function cast(s,slot){
    if(s.outcome||!lanes.includes(slot)||s.cd[slot]>0)return false;
    const id=s.team[slot],hero=heroes[id];
    s.lead=id;
    s.cd[slot]=cooldown;
    s.stats.casts++;
    if(!s.chain.length||s.chain.includes(slot)){
      s.chain=[];s.chainLeft=chainWindow;
    }
    s.chain.push(slot);
    emit(s,'cast',{hero:id,slot});
    damage(s,hero.power*(id===s.featured?1.5:1),'skill',id);
    if(s.outcome)return true;
    switch(id){
      case 0:s.buffs.rapid+=5;s.shot=0;break;
      case 1:heal(s,25);break;
      case 2:s.buffs.slow=5;hasten(s,2);break;
      case 3:s.buffs.mirror=5;break;
      case 4:s.buffs.magnet=5;getGem(s,true);break;
      case 5:s.buffs.expose=4;break;
    }
    if(s.chain.length===3&&!s.outcome)unite(s);
    startBurst(s);
    return true;
  }
  function startWave(s){
    const i=s.waveIndex++;
    const intense=s.phase===2;
    const double=intense && i%3!==1;
    const quick=intense&&i%3===1;
    const style=double?'scissor':quick?'spear':i%2?'blade':'seal';
    const target=i===0?1:random(s,5)===0?random(s,3):s.lane;
    const open=lanes.filter(l=>l!==target);
    const treasure=open[random(s,2)];
    const danger=double?lanes.filter(l=>l!==treasure):[target];
    const duration=(i===0?2.2:quick?1.13:double?1.55:1.65)/s.level.speed;
    s.wave={i,danger,treasure,style,duration,remaining:duration};
    s.escapeAt=-100;
    emit(s,'warning',{style});
  }
  function strike(s){
    const {danger,treasure,style}=s.wave;
    s.wave=null;
    s.nextWave=(style==='spear'?.40:.69)/s.level.speed;
    const unsafe=danger.includes(s.lane);
    emit(s,'strike',{danger,style});
    if(unsafe && s.buffs.mirror>0){
      s.buffs.mirror=0;
      s.stats.reflect++;s.streak++;
      emit(s,'reflect');damage(s,540,'counter',3);
    }else if(unsafe){
      const value=s.level.hit+(s.phase===2?3:0);
      const absorbed=Math.min(s.shield,value);
      s.shield-=absorbed;
      s.hp=Math.max(0,s.hp-value+absorbed);
      if(value>absorbed){s.streak=0;s.stats.hits++;}
      emit(s,'hurt',{value:value-absorbed,absorbed});
      if(!s.hp){finish(s,'down');return;}
    }else{
      s.stats.evades++;s.streak++;
      if(s.buffs.mirror>0)damage(s,240,'counter',3);
      const perfect=s.time-s.escapeAt<=.29;
      if(perfect){s.stats.perfect++;damage(s,200,'counter');}
      emit(s,'evade',{perfect});
    }
    s.stats.bestStreak=Math.max(s.stats.bestStreak,s.streak);
    if(!s.outcome&&(s.lane===treasure||s.buffs.magnet>0))getGem(s);
    startBurst(s);
  }
  function tick(s,dt){
    s.time=Math.min(roundTime,s.time+dt);
    hasten(s,dt);
    if(s.chainLeft>0){
      s.chainLeft=Math.max(0,s.chainLeft-dt);
      if(!s.chainLeft)s.chain=[];
    }
    for(const name in s.buffs)s.buffs[name]=Math.max(0,s.buffs[name]-dt);
    s.shot-=dt;
    if(s.shot<=0){
      s.shot+=s.buffs.rapid>0?.145:.29;
      damage(s,24+Math.min(8,s.streak),'shot');
      if(s.outcome)return;
    }
    if(s.burn>0&&(s.burnNext-=dt)<=0){
      s.burnNext+=.5;s.burn--;
      damage(s,55,'burn');
      if(s.outcome)return;
    }
    const speed=s.buffs.slow>0?.52:1;
    if(s.burst){
      s.burst.left-=dt;
      if(s.burst.left<=0){
        s.burst=null;s.nextWave=.4;emit(s,'missBurst');
      }
    }else if(s.wave){
      s.wave.remaining-=dt*speed;
      if(s.wave.remaining<=0)strike(s);
    }else{
      s.nextWave-=dt*speed;
      if(s.nextWave<=0)startWave(s);
    }
    if(s.time>=roundTime&&!s.outcome)finish(s,'timeout');
  }
  function advance(s,seconds){
    if(!Number.isFinite(seconds))return;
    const stop=Math.min(roundTime,s.time+seconds);
    while(!s.outcome&&s.time<stop)tick(s,Math.min(1/120,stop-s.time));
  }
  function rating(s){
    const win=s.outcome==='win';
    const remaining=Math.max(0,roundTime-s.time);
    const rank=!win?'—':s.stats.hits===0&&remaining>=9?'S':s.hp>=60||remaining>=8?'A':'B';
    const points=Math.round((s.level.hp-s.boss)+s.stats.pickups*80+s.stats.perfect*170+s.stats.links*270+
      (win?5000+remaining*175+s.hp*18:0));
    return {rank,points};
  }
  // Friendly local challenges are plain match settings and a self-reported score.
  function invite(s){
    return `NX-${s.day.toString(36)}-${s.team.join('')}${s.difficulty}-${rating(s).points.toString(36)}`.toUpperCase();
  }
  function parseInvite(text,today,minPoints=1){
    if(typeof text!=='string'||text.length>2048)return null;
    const match=text.toUpperCase().match(/\bNX-([A-Z0-9]{1,5})-([0-5]{3})([0-2])-([A-Z0-9]{1,4})\b/);
    if(!match)return null;
    const day=parseInt(match[1],36),team=match[2].split('').map(Number),difficulty=Number(match[3]),points=parseInt(match[4],36);
    if(!valid(team)||day<1||day>today||points<minPoints||points>150000)return null;
    return {team,difficulty,day,points};
  }
  return {create,change,cast,advance,breakMask,armored,rating,invite,parseInvite,heroes,levels,links,link,valid,setup,chainWindow,cooldown,gemGoal,roundTime};
})();
