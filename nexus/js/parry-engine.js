'use strict';
// One real-time fight. No rendering or input devices in the rules. The boss
// only takes damage from accepted combat actions.
const parryCore=(()=>{
  const setup=[0,1,5],roundTime=60,hitInterval=.195,hz=240,perfectWindow=.139;
  const drillMoves=['jab','heavy','double','jab','heavy','double'];
  const chargeStart=.42,chargeEnd=.72,chargeFactor=1.70;
  const drillCount=drillMoves.reduce((n,m)=>n+(m==='double'?2:1),0);
  const levels=[
    {name:'일반',hp:5830,hit:17,window:.395,speed:1,open:2.12},
    {name:'정예',hp:7680,hit:23,window:.302,speed:1.09,open:1.76},
    {name:'악몽',hp:9620,hit:28,window:.218,speed:1.2,open:1.46}
  ];
  const abilities=[
    ['선봉',heroCore.weapons[0].name,120,'첫 타로 맞히면 피해 95 추가'],
    ['회복',heroCore.weapons[1].name,114,'적중하면 체력 6 회복'],
    ['시간',heroCore.weapons[2].name,138,'팀에 있으면 막기 타이밍 0.07초 연장'],
    ['반사',heroCore.weapons[3].name,157,'완벽 패링 뒤에 피해 165 추가'],
    ['보호',heroCore.weapons[4].name,133,'적중하면 보호막 7 획득 · 최대 21'],
    ['강타',heroCore.weapons[5].name,154,'세 번째 타격이면 피해 118 추가']
  ];
  const heroes=raidCore.heroes.map(({id,name,color,glyph},i)=>{
    const [tag,skill,power,hint]=abilities[i];
    return {id,name,color,glyph,tag,skill,power,hint};
  });
  const signature={
    haste:[252,'반격 시간 +0.5초'],ward:[235,'보호막 +6'],heal:[244,'체력 +5'],
    burn:[241,'완벽 패링 시 +125'],rapid:[226,'첫 두 타에 +35씩'],blast:[318,'마지막 한 방 강화']
  };
  const links=Object.fromEntries(Object.entries(raidCore.links).map(([key,skill])=>{
    const [damage,bonus]=signature[skill.type];
    return [key,{...skill,damage,bonus}];
  }));
  const valid=raidCore.valid;
  const link=team=>links[team.slice().sort((a,b)=>a-b).join('')];
  // Pin each cue to its own simulation tick even if a display frame spans
  // several impacts. The event clock is presentation data only.
  const send=(s,type,props={})=>s.events.push({type,frame:s.frame,...props});
  const arsenal=heroCore.init({change,send,finish,useSlot,recoverAfterOpening});
  let eclipse;
  function getEclipse(){
    return eclipse??=createEclipseRules({send,random,change,finish,open,judge,drillNext,resetRound,arsenal});
  }
  function create(team=setup,difficulty=0,day=0,practice=false,options={}){
    if(!valid(team)||!Number.isInteger(difficulty)||!levels[difficulty]||!Number.isSafeInteger(day))throw Error('Invalid sparring configuration');
    const base=levels[difficulty],combo=link(team);
    const level=options.hpScale?{...base,hp:Math.round(base.hp*options.hpScale)}:base;
    const perks=options.perks?.slice()||[];
    const s={
      team:team.slice(),combo,difficulty,level,day,featured:((day%6)+6)%6,
      kind:options.kind||'duel',foe:options.foe||null,startTeam:team.slice(),reserve:options.reserve?.slice()||null,
      perks,round:options.round,serial:options.serial,perfectWindow:perfectWindow+(perks.includes(3)?.06:0),
      perfectBonus:perks.includes(5)?68:23,chargeFactor:perks.includes(6)?2.5:chargeFactor,
      practice:practice||!!options.drill,drill:!!options.drill,frame:0,fraction:0,timings:[],
      patterns:[],pattern:options.pattern||null,drillTotal:options.pattern?options.pattern.num*3:drillCount,
      seed:(((day+73)*31337)^8431201)>>>0,phase:1,time:0,outcome:'',hp:options.hp??100,shield:options.shield??0,
      boss:level.hp,flow:'ready',span:.62,left:.62,turn:0,attack:null,lastSide:1,
      held:false,guardTimer:0,guardLock:0,strikeLock:0,buffer:[],slots:[],streak:0,
      critical:false,hitCue:false,wind:null,powerLesson:!!options.powerLesson,events:[],
      arsenal:heroCore.state(!!options.lab&&practice&&options.kind==='eclipse'),
      stats:{parries:0,perfect:0,blocked:0,hits:0,missed:0,punches:0,links:0,charged:0,bestStreak:0,attempts:0,techniques:0,unions:0}
    };
    s.build=options.build||null;
    if(practice&&s.kind==='arcLesson')s.arcLesson=options.arcLesson;
    if(options.memory){
      s.memory={...options.memory};
      s.left=s.span=1.45;
    }
    s.mods=s.build?growthCore.unpack(s.build,[...s.team,...(s.reserve||[])]):null;
    s.gearCue=null;
    if(s.build&&!s.mods)throw Error('Invalid hero setup');
    if(s.kind==='eclipse'||s.kind==='hunt')getEclipse().init(s,options);
    if(s.arsenal.lab){
      s.attack={tech:'parry',side:1,step:1,num:1,kind:'jab',window:.56,duration:1.7};
      s.eclipse.energy=100;
      s.hp=76;s.shield=8;
      open(s);
    }
    return s;
  }
  function random(s){
    s.seed=(Math.imul(1664525,s.seed)+1013904223)>>>0;
    return s.seed/4294967296;
  }
  function change(s,next,span){
    s.flow=next;s.left=s.span=span;
  }
  function finish(s,outcome){
    if(s.outcome)return;
    s.outcome=outcome;s.buffer.length=0;s.held=false;s.wind=null;s.guardTimer=0;
    send(s,'end',{outcome});
  }
  function nextSwing(s,follow=false){
    if(s.eclipse)return eclipse.next(s,follow);
    if(!follow&&s.pattern){
      s.turn++;
      s.attack={...s.pattern};s.lastSide=s.attack.side;s.hitCue=false;
      change(s,'swing',s.attack.duration);send(s,'windup',s.attack);
      return;
    }
    const first=s.turn===0;
    const prev=s.attack;
    const rage=s.phase===2;
    const style=s.foe?.style;
    // Final encounter reprises the motions from the six individual worlds.
    let rhythm=style==='terminal'?['falcon','hourglass','mirror','tide'][s.turn%4]:style;
    let num=1,side,kind,duration,step=1;
    if(follow){
      rhythm=prev.rhythm;
      num=prev.num;step=prev.step+1;side=-prev.side;kind=num===3&&step===3?'heavy':'double';
      duration=(kind==='heavy'?1.53:s.difficulty===0?1.01:.93)/s.level.speed;
    }else{
      const k=random(s);
      side=first?-1:random(s)<.68?-s.lastSide:s.lastSide;
      const double=rage&&(s.turn%3===1||s.turn%3===0&&k<.36);
      kind=first?'jab':double?'double':s.turn===1||k<.35?'heavy':'jab';
      if(double)num=2;
      if(s.drill){
        kind=drillMoves[s.turn];
        num=kind==='double'?2:1;
      }
      if(rhythm==='falcon'){
        num=s.turn%3===2?2:1;
        kind=num===2?'double':'jab';
      }
      if(rhythm==='tide'&&(s.turn%2===1||rage||first)){kind='double';num=3;}
      if(rhythm==='forge'&&!first&&num===1)kind='heavy';
      const length=kind==='heavy'?1.79:kind==='double'?1.30:1.37;
      duration=first?1.77:(length+(random(s)-.5)*.31)*(rage?.91:1)/s.level.speed;
      if(rhythm==='falcon'&&!first)duration*=.81;
      if(rhythm==='mirror')duration+=.26;
      s.turn++;
    }
    let window=s.level.window+(s.team.includes(2)?.07:0);
    if(first&&s.difficulty===0&&!s.drill)window=.56;
    if(s.practice&&!s.drill)window=s.arcLesson===3?s.perfectWindow:.68;
    if(s.perks.includes(3))window+=.08;
    if(s.arsenal.slow>0){s.arsenal.slow--;duration+=.33;window+=.25;}
    const attack=s.attack={side,kind,step,num,duration,window,first,rhythm};
    if(!follow&&rhythm==='hourglass'&&(s.turn%3!==0||style==='terminal'))attack.stall=.47;
    if(!follow&&rhythm==='mirror'&&(s.turn%3!==2||style==='terminal'))attack.fake=true;
    if(!follow)s.patterns.push({...attack});
    s.lastSide=side;s.hitCue=false;
    change(s,'swing',duration);
    send(s,'windup',attack);
  }
  const inWindow=s=>!s.outcome&&s.flow==='swing'&&s.left<=s.attack.window;
  const canGuard=s=>inWindow(s)&&s.attack.tech!=='dodge'&&(!s.hunt||!huntCore.isSpecial(s.attack)||s.attack.tech==='slice')&&
    !s.attack.failed&&!s.attack.guarded&&!s.held&&s.guardLock<=0&&s.strikeLock<=.05;
  function judge(s,result,margin,response='parry'){
    const {side,kind,num,step,window}=s.attack;
    const row={side,kind,num,step,window,result,margin,at:s.time};
    if(s.eclipse)Object.assign(row,{tech:s.attack.tech,response,duration:s.attack.duration,
      reason:s.attack.failed||(result==='miss'&&s.attack.jammed?'jammed':'')});
    if(s.hunt)Object.assign(row,{name:s.attack.name,taps:s.attack.taps,need:s.attack.need});
    s.timings.push(row);
    send(s,'timing',{row});
  }
  function drillNext(s,more){
    if(s.timings.length===s.drillTotal)change(s,'review',.65);
    else if(more)change(s,'rebound',.21);
    else resetRound(s,.74);
  }
  function open(s){
    s.slots=[];s.buffer.length=0;s.strikeLock=0;
    const span=s.level.open+arsenal.opening(s)+(s.critical?.25:0)+(s.combo.type==='haste'?.5:0)+(s.perks.includes(4)?.65:0);
    change(s,'open',span);
    send(s,'opening',{critical:s.critical});
  }
  function resetRound(s,length){
    s.buffer.length=0;s.guardTimer=0;s.wind=null;
    change(s,'recover',length);
  }
  function guard(s,down){
    if(!down){s.held=false;return true;}
    if(s.outcome||s.held||['open','technique','union'].includes(s.flow))return false;
    if(s.eclipse){
      const result=eclipse.guard(s);
      if(result!==null)return result;
      if(s.flow!=='swing')return false;
    }
    const prior=s.timings.at(-1);
    if(prior?.result==='miss'&&s.flow!=='swing'&&s.time-prior.at<.36){
      prior.result='late';prior.margin=prior.at-s.time;
      send(s,'late',{row:prior});
      s.held=true;
      return false;
    }
    s.held=true;
    if(s.guardLock>0||s.strikeLock>.05||s.flow==='swing'&&s.attack.guarded)return false;
    s.stats.attempts++;
    if(inWindow(s)){
      const perfect=s.left<=s.perfectWindow&&(!s.practice||s.drill||s.arcLesson===3);
      judge(s,perfect?'perfect':'parry',s.left);
      s.stats.parries++;s.streak++;
      s.stats.bestStreak=Math.max(s.stats.bestStreak,s.streak);
      if(perfect)s.stats.perfect++;
      if(s.perks.includes(2))s.hp=Math.min(100,s.hp+4);
      s.guardTimer=0;s.guardLock=.187;
      const more=s.attack.step<s.attack.num;
      send(s,'parry',{side:s.attack.side,perfect,more,margin:s.left});
      if(s.memory&&chronicle.goal(s)){finish(s,'win');return true;}
      if(s.eclipse)eclipse.defend(s,'parry',perfect);
      else if(!s.drill)arsenal.defend(s,perfect);
      if(s.outcome)return true;
      if(s.drill)drillNext(s,more);
      else if(more)change(s,'rebound',.21);
      else{s.critical=perfect;open(s);}
    }else{
      // An early press raises a normal guard. Holding it never auto-parries.
      if(s.flow==='swing'&&(!s.practice||s.drill)){
        s.attack.guarded=true;
        // A pause in the wind-up counts towards how early this input was.
        s.attack.earlyAt=s.left+(s.attack.stall||0);
      }
      s.guardTimer=s.attack?.guarded&&s.flow==='swing'?s.left+.03:.46;
      s.guardLock=.53;
      send(s,'raise',{early:s.flow==='swing'});
    }
    return true;
  }
  function impact(s){
    if(s.hunt&&eclipse.hunt.expire(s))return;
    const a=s.attack;
    const guarded=a.tech!=='dodge'&&!a.failed&&(s.held||s.guardTimer>0||a.guarded===true);
    judge(s,guarded?'early':'miss',a.earlyAt??null);
    let amount=s.drill?0:Math.round((s.level.hit+(a.kind==='heavy'?6:0)+(s.phase===2?3:0))*(guarded?.32:1)*(s.perks.includes(8)?1.3:1));
    if(s.eclipse)amount=eclipse.absorb(s,amount);
    const absorbed=Math.min(s.shield,amount),value=amount-absorbed;
    s.shield-=absorbed;
    s.hp=Math.max(0,s.hp-value);
    s.streak=0;
    if(guarded)s.stats.blocked++;else s.stats.hits++;
    send(s,'hurt',{value,guarded,side:a.side,absorbed,more:a.step<a.num});
    if(s.drill){drillNext(s,a.step<a.num);return;}
    if(!s.hp){finish(s,'down');return;}
    regrow(s);
    if(a.step<a.num)change(s,'rebound',.24);
    else resetRound(s,.81);
  }
  function regrow(s){
    if(s.foe?.style!=='roots'||s.boss>=s.level.hp)return;
    const value=Math.min(230,s.level.hp-s.boss);
    s.boss+=value;send(s,'regrow',{value});
  }
  function useSlot(s,slot,charged=false){
    if(s.slots.includes(slot)||s.flow!=='open'||s.outcome)return false;
    const id=s.team[slot],hero=heroes[id];
    s.slots.push(slot);
    const count=s.slots.length;
    const finisher=count===3;
    let power=hero.power;
    if(id===0&&count===1)power+=95;
    if(id===3&&s.critical)power+=165;
    if(id===5&&finisher)power+=118;
    if(s.eclipse)power+=eclipse.punchPower(s,count);
    if(s.combo.type==='rapid'&&!finisher)power+=35;
    if(s.featured===id)power=Math.round(power*1.5);
    if(count===1&&s.perks.includes(7))power+=165;
    if(finisher){
      power+=s.combo.damage;
      if(s.combo.type==='burn'&&s.critical)power+=125;
      if(charged){power*=s.chargeFactor;s.stats.charged++;}
      s.stats.links++;
      if(s.eclipse)eclipse.linked(s,charged);
    }
    const heal=(id===1?6:0)+(finisher&&s.combo.type==='heal'?5:0)+(finisher&&s.perks.includes(4)?5:0);
    const shield=(id===4?7:0)+(finisher&&s.combo.type==='ward'?6:0);
    const restore=Math.min(heal,100-s.hp),barrier=Math.min(shield,21-s.shield);
    s.hp+=restore;s.shield+=barrier;
    // Support fists still contribute to the clock when the team is healthy.
    const overflow=s.eclipse?(heal-restore+shield-barrier)*10:0;
    const armored=s.foe?.style==='forge'&&!charged&&!s.critical;
    const technique=s.arsenal.last?.id===id&&s.arsenal.primed;
    const growth=s.mods?growthCore.strike(s,id,count,charged,technique):0;
    const value=Math.min(s.boss,growth+overflow+arsenal.punch(s,count,charged)+Math.round(power*(s.critical?1+s.perfectBonus/100:armored?.65:1)*(s.perks.includes(8)?1.3:1)));
    if(!s.memory)s.boss-=value;
    s.stats.punches++;s.strikeLock=technique?.10:hitInterval;
    const side=s.stats.punches%2?-1:1;
    send(s,'punch',{value,hero:id,slot,side,count,finisher,charged,critical:s.critical,restore,barrier,armored,overflow,technique});
    if(finisher)send(s,'link',{hero:id,side,charged,team:s.slots.map(i=>s.team[i]),enhanced:s.arsenal.primed,combo:s.combo});
    if(s.memory&&chronicle.goal(s,id,count,charged)){finish(s,'win');return true;}
    if(finisher&&s.arsenal.primed)arsenal.union(s,charged);
    if(s.boss<=0){finish(s,'win');return true;}
    if(finisher&&s.arsenal.primed)return true;
    if(finisher&&s.practice&&!s.school){finish(s,'trained');return true;}
    if(finisher)recoverAfterOpening(s);
    return true;
  }
  function recoverAfterOpening(s){
    if(s.eclipse)return eclipse.after(s);
    if(s.slots.length<3)regrow(s);
    if(s.phase===1&&s.boss<=s.level.hp*.5){
      s.phase=2;
      if(s.reserve){
        s.team=s.reserve.slice();s.combo=link(s.team);s.slots=[];
        send(s,'relay');
      }
      resetRound(s,s.reserve?2.05:1.48);
      send(s,'phase');
    }else resetRound(s,s.arsenal.union?.14:s.slots.length===3?.9:.61);
  }
  // Each tap reserves exactly one unused fighter. A quick triple tap is still
  // three punches. Pending inputs cannot outlive this opening.
  function punch(s,slot=-1,charged=false){
    if(s.flow==='technique'||s.flow==='union'||s.wind||s.outcome||!Number.isInteger(slot)||slot< -1||slot>2)return false;
    if(s.eclipse){
      const result=eclipse.counter(s,slot);
      if(result!==null)return result;
      if(!['swing','open'].includes(s.flow))return false;
    }
    if(s.drill)return false;
    if(s.flow!=='open'){
      if(s.strikeLock>0||s.flow==='rebound'||s.held||s.flow==='recover'&&s.left>.36)return false;
      s.strikeLock=.32;s.stats.missed++;
      send(s,'defended',{side:s.stats.missed%2?-1:1});
      return false;
    }
    const unused=i=>!s.slots.includes(i)&&!s.buffer.includes(i);
    if(slot===-1)slot=[0,1,2].find(unused);
    if(slot===undefined||!unused(slot))return false;
    if(s.strikeLock>0){
      s.buffer.push(slot);
      return true;
    }
    return useSlot(s,slot,charged);
  }
  function chargeLimit(s){
    const id=s.team[s.wind?.slot];
    return (720+(s.mods?.[id]?.items[4]||0))/1000;
  }
  function chargeReady(s){
    if(s.wind?.solar)return s.wind.age>=huntCore.sunTime&&inWindow(s);
    return s.wind!==null&&s.wind.age>=chargeStart&&s.wind.age<=chargeLimit(s);
  }
  function attackDown(s,slot=-1){
    if(s.outcome||s.wind||s.drill&&!s.eclipse)return false;
    if(s.flow==='technique')return arsenal.act(s);
    // Only the third reserved hand waits for release. Fast taps keep working,
    // including a third tap near the end of a closing counter window.
    const last=s.flow==='open'&&s.slots.length+s.buffer.length===2;
    if(!last||s.left<chargeStart+.035)return punch(s,slot);
    const next=[0,1,2].find(i=>!s.slots.includes(i)&&!s.buffer.includes(i));
    if(next===undefined||(slot!==-1&&slot!==next))return false;
    s.wind={slot:next,began:s.frame,age:0};
    send(s,'wind',{slot:next});
    return true;
  }
  function attackUp(s,cancel=false){
    if(s.flow==='technique')return arsenal.lift(s,cancel);
    if(!s.wind)return false;
    if(s.wind.solar)return eclipse.hunt.release(s,cancel);
    const {age,slot}=s.wind,good=chargeReady(s);
    s.wind=null;
    if(cancel||s.outcome||s.flow!=='open')return false;
    if(s.powerLesson&&!good){
      send(s,'tryPower',{early:age<chargeStart});
      return false;
    }
    return punch(s,slot,good);
  }
  function technique(s){
    if(s.flow==='technique')return arsenal.act(s,-1);
    return arsenal.activate(s);
  }
  const dodge=(s,side)=>s.flow==='technique'&&s.arsenal.trial?.id===3?
    arsenal.act(s,side):!!s.eclipse&&eclipse.dodge(s,side);
  function tick(s,dt){
    s.time=++s.frame/hz;
    const a=s.flow==='swing'?s.attack:null;
    if(a?.stall>0&&s.left<=a.window+.31){
      if(!a.frozen)send(s,'freeze');
      a.stall=Math.max(0,a.stall-dt);a.frozen=a.stall>0;
    }else s.left=Math.max(0,s.left-dt);
    if(a?.fake&&s.left<=a.window+.43){
      a.fake=false;a.switched=true;a.side*=-1;s.lastSide=a.side;
      send(s,'feint',{side:a.side});
    }
    s.guardTimer=Math.max(0,s.guardTimer-dt);
    s.guardLock=Math.max(0,s.guardLock-dt);
    s.strikeLock=Math.max(0,s.strikeLock-dt);
    if(s.hunt&&a)eclipse.hunt.tick(s);
    if(s.wind){
      const w=s.wind,last=w.age;
      w.age=(s.frame-w.began)/hz;
      if(s.school&&s.powerLesson)w.age=Math.min(w.age,.56);
      if(!w.solar){
        if(last<chargeStart&&w.age>=chargeStart)send(s,'powerReady');
        if(last<=chargeLimit(s)&&w.age>chargeLimit(s))send(s,'powerLate');
      }
    }
    if(s.practice&&!s.drill){
      if(s.school)firstLesson.hold(s);
      if(s.flow==='swing')s.left=Math.max(s.left,s.arcLesson===3?.1:.18);
      if(s.flow==='open')s.left=Math.max(s.left,1.22);
    }
    if(s.flow==='technique'||s.flow==='union')arsenal.tick(s);
    if(s.flow==='open'&&s.buffer.length&&s.strikeLock<=0)useSlot(s,s.buffer.shift());
    if(s.outcome)return;
    const timed=!s.hunt||!['brace','phantom','snare'].includes(a?.tech);
    if(!s.hitCue&&(timed&&inWindow(s)||s.flow==='smash'&&s.left<=[.64,.53,.43][s.difficulty])){
      if(s.practice&&!s.drill&&s.flow==='swing'&&s.signalFrame==null)s.signalFrame=s.frame;
      s.hitCue=true;send(s,'signal',{side:s.attack.side,tech:s.flow==='smash'?'smash':s.attack.tech});
    }
    if(s.left<=0){
      if(s.flow==='review')finish(s,'coached');
      else if(s.flow==='ready'||s.flow==='recover')nextSwing(s);
      else if(s.flow==='rebound')nextSwing(s,true);
      else if(s.flow==='swing')impact(s);
      else if(s.flow==='open'){send(s,'closed');recoverAfterOpening(s);}
      else if(s.eclipse)eclipse.expired(s);
    }
    if(!s.practice&&s.time>=roundTime&&!s.outcome)finish(s,'timeout');
  }
  function advance(s,seconds){
    if(s.outcome||!(seconds>0)||!Number.isFinite(seconds))return;
    // Retain fractional steps between frames. A timing result depends on the
    // input tick, not on how the browser divided the preceding display frames.
    const total=s.fraction+Math.min(seconds,60)*hz;
    const whole=Math.floor(total+1e-8);
    s.fraction=total-whole;
    for(let i=0;i<whole&&!s.outcome;i++)tick(s,1/hz);
  }
  function rating(s){
    const win=s.outcome==='win',remaining=roundTime-s.time;
    const rank=!win?'—':!s.stats.hits&&!s.stats.blocked&&remaining>=8?'S':s.hp>=55||remaining>=8?'A':'B';
    const points=Math.round((s.level.hp-s.boss)*3+s.stats.perfect*240+s.stats.parries*70+s.stats.links*150+s.stats.charged*225+s.stats.techniques*120+s.stats.unions*160+
      (s.eclipse?eclipse.score(s):0)+(win?5000+Math.max(0,remaining)*156+s.hp*16:0));
    return {rank,points};
  }
  // The preview runs the same strike calculations as a fight, before HP caps.
  function preview(team,day,critical=false,build=null){
    const s=create(team,0,day,false,{build});
    s.critical=critical;
    open(s);
    for(let i=0;i<3;i++)useSlot(s,i);
    return s.level.hp-s.boss;
  }
  function invite(s){
    const prefix=s.hunt?'HX'+(s.hunt.id+1)+['','A','B','C'][s.opener]:s.eclipse?'AX':'PX';
    return `${prefix}-${s.day.toString(36)}-${s.team.join('')}${s.difficulty}-${rating(s).points.toString(36)}`.toUpperCase()+(s.build?'-G'+s.build:'');
  }
  function parseInvite(text,today){
    if(typeof text!=='string')return null;
    const match=text.match(/\b([PA]X|HX[1-5][ABC]?)-([a-z0-9]{1,5}-[0-5]{3}[0-2]-[a-z0-9]{1,4})(?:-G([a-z0-9]+))?\b(?!-G)/i);
    if(!match||text.length>2048)return null;
    const invite=raidCore.parseInvite('NX-'+match[2],today,0);
    if(invite&&match[1].toUpperCase()==='AX')invite.kind='eclipse';
    if(invite&&match[1].length>=3){
      const opener=['','A','B','C'].indexOf(match[1].slice(3).toUpperCase());
      Object.assign(invite,huntCore.config(Number(match[1][2])-1,opener));
    }
    if(match[3]){
      if(!invite||!growthCore.unpack(match[3].toUpperCase(),invite.team))return null;
      invite.build=match[3].toUpperCase();
    }
    return invite;
  }
  return {setup,roundTime,levels,heroes,links,valid,link,create,advance,guard,punch,inWindow,rating,invite,parseInvite,preview,hitInterval,
    canGuard,drillCount,hz,perfectWindow,attackDown,attackUp,technique,dodge,chargeReady,chargeLimit,chargeStart,chargeEnd,chargeFactor};
})();
