'use strict';
// 각성전. Separate patterns, meter and scoring keep classic fights and their
// input recordings deterministic. All times below are on the 240 Hz clock.
const eclipseArts=[
  {name:'잔향 연타',short:'연타',damage:470,desc:'이번 반격 세 번에 잔향이 따라붙어 한 대마다 210 추가 피해'},
  {name:'다시 피는 봄',short:'회복',damage:530,desc:'체력 32 회복, 남은 회복량은 보호막으로 전환'},
  {name:'멈춘 정오',short:'감속',damage:690,desc:'다음 주먹 세 번은 느려지고 대응 시간이 0.25초 늘어남'},
  {name:'거울 감옥',short:'반사',damage:400,desc:'다음 두 번의 방어 성공마다 500 반사 피해'},
  {name:'해구의 벽',short:'무적',damage:600,desc:'보호막을 21까지 채우고 피격 한 번을 무효화'},
  {name:'적색 초신성',short:'파쇄',damage:980,desc:'가면 균열 40 추가'}
];
function createEclipseRules({send,random,change,finish,open,judge,drillNext,resetRound,arsenal}){
  const health=[14600,18300,21200];
  const moveNames={P:'parry',D:'dodge',C:'clash'};
  const skills=['P','D','C','D','P','C'];
  const combos=['PP','D','CPP','P','DP','CPP','D'];
  const lastStand=['DPC','PCP','CDP','PDP','DC','PDC','CPD','DPD'];
  let hunt;
  function init(s,options){
    s.level={...s.level,hp:health[s.difficulty]};
    s.boss=s.level.hp;
    s.eclipse={energy:0,cracks:0,second:0,echo:false,slow:0,mirror:0,veil:false,
      cast:-1,chain:0,extra:0,special:'',finisher:false,damage:0,notice:'',until:0};
    Object.assign(s.stats,{dodges:0,counters:0,arts:0,breaks:0,flurry:0,longest:0,smashes:0});
    if(s.drill&&!s.pattern)s.drillTotal=skills.length;
    if(s.kind==='hunt'){
      hunt??=huntCore.create({change,random,open,judge,drillNext,send,defend,damage,notice});
      hunt.init(s,options);
    }
  }
  function next(s,follow){
    if(s.hunt)return hunt.next(s,follow);
    const x=s.eclipse,prev=s.attack,first=!s.turn,phase=s.phase===2;
    const step=follow?prev.step+1:1;
    let code;
    if(follow)code=prev.code;
    else if(s.pattern)code=s.pattern.code;
    else if(s.drill)code=skills[s.turn];
    else if(phase){
      const offset=x.second++===0?0:1+Math.floor(random(s)*(lastStand.length-1));
      code=lastStand[offset];
      if(prev?.code===code)code=lastStand[(offset+1)%lastStand.length];
    }else if(s.turn<4)code=['P','D','CPP','D'][s.turn];
    else code=combos[(s.turn+Math.floor(random(s)*3))%combos.length];
    const tech=moveNames[code[step-1]];
    const intro=!phase&&!follow&&!s.drill&&s.turn<3;
    const side=s.pattern?s.pattern.side:first||s.turn===1&&!follow?-1:s.turn===3&&!follow?1:follow||random(s)<.68?-s.lastSide:s.lastSide;
    const kind=tech==='dodge'?'heavy':code.length>1?'double':'jab';
    let duration=intro?(first?1.74:1.84):follow?(tech==='parry'?1.04:1.20):1.46+random(s)*.21;
    duration/=s.level.speed;
    let window=s.level.window+(tech==='dodge'?.15:tech==='clash'?.11:0)+(s.team.includes(2)?.07:0);
    if(intro&&s.difficulty===0)window=first?.59:.78;
    if(x.slow>0){
      duration+=.33;window+=.25;x.slow--;
    }
    if(s.pattern){duration=s.pattern.duration;window=s.pattern.window;}
    const attack=s.attack={code,tech,side,kind,step,num:code.length,duration,window,first};
    if(!follow){s.turn++;s.patterns.push({...attack});}
    s.lastSide=side;s.hitCue=false;
    change(s,'swing',duration);send(s,'windup',attack);
  }
  function notice(s,msg){
    s.eclipse.notice=msg;s.eclipse.until=s.time+.41;
  }
  function damage(s,amount,type,props={}){
    const value=Math.min(s.boss,amount);
    s.boss-=value;
    send(s,type,{value,...props});
    if(!s.boss)finish(s,'win');
    return value;
  }
  function gain(s,energy=0,cracks=0){
    const x=s.eclipse;
    x.energy=Math.min(100,x.energy+energy);
    x.cracks=Math.min(100,x.cracks+cracks);
  }
  function defend(s,type,perfect){
    if(s.hunt&&s.attack.tech==='slice'){
      s.stats.signatures++;
      send(s,'signature',{tech:'slice',side:s.attack.side,perfect,more:s.attack.step<s.attack.num});
      type='slice';
    }
    if(s.drill)return;
    const x=s.eclipse;
    x.special=type;x.extra=type==='dodge'?170:type==='slice'?155:type==='brace'?245:0;
    const basic=type==='parry'||type==='slice'||type==='phantom';
    gain(s,18+(perfect?9:0)+(basic?0:8),(perfect?6:0)+(basic?0:5));
    if(x.mirror){
      x.mirror--;
      damage(s,500,'reflectHit',{side:s.attack.side});
    }
    if(!s.outcome)arsenal.defend(s,perfect);
  }
  // Purple cancels the entire announced sequence. A guard still works, but
  // the player then has to read each of the following hands separately.
  function respond(s,type){
    const a=s.attack,perfect=s.left<=s.perfectWindow;
    const more=type!=='clash'&&a.step<a.num;
    judge(s,perfect?'perfect':'parry',s.left,type);
    s.stats[type==='dodge'?'dodges':'counters']++;
    if(perfect)s.stats.perfect++;
    s.stats.bestStreak=Math.max(s.stats.bestStreak,++s.streak);
    s.strikeLock=0;s.guardTimer=0;
    if(type==='dodge')send(s,'dodge',{side:-a.side,perfect,more});
    else damage(s,s.drill?0:perfect?560:320,'clash',{side:a.side,perfect,more,cut:a.num-a.step});
    if(s.outcome)return;
    if(s.drill){drillNext(s,!!s.hunt&&more);return;}
    defend(s,type,perfect);
    if(s.outcome)return;
    if(more)change(s,'rebound',.29);
    else{s.critical=perfect;open(s);}
  }
  function dodge(s,dir){
    if(s.outcome||s.flow!=='swing'||(dir!==-1&&dir!==1))return false;
    const a=s.attack;
    if(s.hunt&&hunt.act(s,'dodge')===false)return false;
    if(a.guarded||a.failed||s.strikeLock>0||s.guardLock>0||s.held)return false;
    if(s.drill&&a.tech!=='dodge')return false;
    s.stats.attempts++;
    if(s.left>a.window){
      s.strikeLock=.33;
      notice(s,'아직 일러요');
      send(s,'lean',{side:dir});
    }else if(dir===a.side){
      a.failed='wrong';notice(s,'반대쪽이에요');
      send(s,'lean',{side:dir});
    }else respond(s,'dodge');
    return true;
  }
  function useArt(s,slot){
    const x=s.eclipse;
    if(s.flow!=='open'||x.energy<100||s.slots.length||s.wind||s.drill||s.outcome||!Number.isInteger(slot)||slot<0||slot>2)return false;
    const id=s.team[slot];
    x.energy=0;x.cast=id;s.stats.arts++;
    s.arsenal.branch=false;
    change(s,'cast',.82);
    send(s,'art',{hero:id});
    return true;
  }
  function counter(s,slot){
    const x=s.eclipse,a=s.attack;
    if(s.hunt){
      const taken=hunt.act(s,'attack');
      if(taken!==null)return taken;
    }
    if(s.flow==='open'&&slot!==-1&&useArt(s,slot))return true;
    if(s.flow==='barrage'){
      if(s.strikeLock>0)return false;
      const side=++x.chain%2?-1:1;
      s.stats.flurry++;s.stats.longest=Math.max(s.stats.longest,x.chain);
      s.strikeLock=.108;
      x.damage+=damage(s,50+Math.min(x.chain,10)*5,'flurry',{side,count:x.chain});
      return true;
    }
    if(s.flow==='swing'&&a.tech==='clash'){
      if(a.jammed||s.strikeLock>0||a.guarded||a.failed||s.held)return false;
      s.stats.attempts++;
      if(s.left>a.window){
        a.jammed=true;s.strikeLock=.29;s.stats.missed++;
        notice(s,'너무 일러요');
        send(s,'defended',{side:a.side});
      }else respond(s,'clash');
      return true;
    }
    return null;
  }
  function absorb(s,amount){
    if(!s.eclipse.veil||amount<=0)return amount;
    s.eclipse.veil=false;send(s,'veil');
    return 0;
  }
  function punchPower(s,count){
    const x=s.eclipse;
    return (count===1?x.extra+(x.dream||0):0)+(x.echo?210:0);
  }
  function linked(s,charged){
    gain(s,charged?15:9,charged?42:26);
  }
  function after(s){
    const x=s.eclipse;
    x.extra=0;x.echo=false;x.cast=-1;x.special='';
    s.arsenal.branch=false;s.arsenal.art=-1;
    s.wind=null;s.buffer.length=0;s.guardTimer=0;
    if(x.cracks===100){
      x.cracks=0;x.damage=x.chain=0;x.finisher=false;
      s.stats.breaks++;s.strikeLock=0;
      change(s,'shatter',.62);send(s,'shatter');
    }else if(s.phase===1&&s.boss<=s.level.hp*.55){
      s.phase=2;
      change(s,'transform',1.74);send(s,'transform',s.hunt?{tech:s.hunt.signature}:{});
    }else resetRound(s,s.arsenal.union?.13:s.slots.length===3?.77:.54);
  }
  function guard(s){
    if(s.hunt){
      const taken=hunt.act(s,'guard');
      if(taken!==null)return taken;
    }
    if(s.flow==='smash'){
      if(s.held||s.guardLock>0)return false;
      s.held=true;
      if(!s.hitCue){s.guardLock=.34;notice(s,'황금빛을 기다려요');return false;}
      const x=s.eclipse;
      x.finisher=true;s.stats.smashes++;
      x.damage+=damage(s,380+48*x.chain,'slam',{count:x.chain,side:1});
      if(s.school)finish(s,'trained');
      else if(!s.outcome)change(s,'settle',.71);
      return true;
    }
    if(s.flow==='swing'&&(s.attack.tech==='dodge'||s.attack.failed||s.drill&&s.attack.tech==='clash')){
      notice(s,s.attack.tech==='dodge'?'막을 수 없어요':'주먹으로 끊으세요');
      return false;
    }
    return null;
  }
  function expired(s){
    const x=s.eclipse;
    switch(s.flow){
      case 'cast':
        arsenal.resolveArt(s);
        if(!s.outcome)open(s);
        break;
      case 'shatter':
        change(s,'barrage',2.32);send(s,'barrage');break;
      case 'barrage':
        s.hitCue=false;
        change(s,'smash',1.24);send(s,'aim');break;
      case 'smash':
        change(s,'settle',.54);send(s,'escape');break;
      case 'settle':after(s);break;
      case 'transform':next(s,false);break;
    }
  }
  function score(s){
    const v=s.stats;
    return (v.dodges+v.counters)*115+v.flurry*18+v.smashes*250+v.arts*120+(v.signatures||0)*85;
  }
  return {init,next,defend,dodge,counter,absorb,punchPower,linked,after,guard,expired,score,get hunt(){return hunt;}};
}
