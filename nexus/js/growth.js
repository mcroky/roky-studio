'use strict';
// Persistent hero progression. Combat receives a frozen, compact description
// of the participants only, so later rescues, refunds and upgrades don't alter a replay.
const growthCore=(()=>{
  const thresholds=[0,90,240,440,690,1000,1370,1800,2320,3000];
  const cap=thresholds.at(-1),level=xp=>thresholds.filter(n=>xp>=n).length;
  const sum=xs=>xs.reduce((a,b)=>a+b,0);
  const points=h=>level(h.xp)-1-sum(h.skills);
  const slots=['건틀릿','목걸이','문장'];
  const gear=[
    ['뇌전의 주먹','첫 타 피해',60,15,6,'#54daff'],
    ['용암 파쇄자','강타 피해',110,25,12,'#ff9253'],
    ['가시갑주','영웅 기술 성공 시 피해',65,20,8,'#95ed69'],
    ['월식의 발톱','완벽 반격 피해',48,14,12,'#ba9aff'],
    ['황금 모래시계','강타 금빛 구간',80,40,7,'#ffce71','ms'],
    ['인어의 진주','적중 시 보호막',2,1,10,'#6dcaff'],
    ['핏빛 서약','체력 절반 이하일 때 적중 시 회복',3,1,7,'#ff6883'],
    ['별의 심장','적중 시 필살기 충전',4,1,12,'#ff96df','%'],
    ['설원 매','두 번째 타격 피해',50,15,8,'#9fc9ff'],
    ['황금 사자','연속 방어 3회 이상일 때 피해',32,9,10,'#ffd07d'],
    ['비취 연꽃','영웅 기술 성공 시 회복',5,2,8,'#72f0c5'],
    ['불사조','보스 체력 절반 이하일 때 피해',42,12,14,'#ff854e']
  ].map(([name,desc,power,step,cost,color,unit=''],id)=>({id,name,desc,power,step,cost,color,unit,slot:Math.floor(id/4)}));
  const power=(id,star)=>star?gear[id].power+(star-1)*gear[id].step:0;
  const price=(id,star)=>star===0?gear[id].cost:star===1?10:star===2?18:0;
  const drops=[3,9,5,7,11];
  const tasks=[{name:'방어 성공',need:5,reward:2},{name:'진 연합기',need:2,reward:3},{name:'오늘의 표적',need:1,reward:5}];
  const bounty=day=>day%drops.length;
  const specialty=[
    ['표창 한 발마다 피해',16],['개화 시 회복량',3],['정오 정지 피해',55],
    ['쌍월 이후 반사 피해',85],['역류 작살 보호막',3],['내려찍기 피해',65]
  ];
  const training=(id,i,rank)=>{
    const [text,n]=specialty[id];
    return ['일반 타격 피해 +'+12*rank,text+' +'+n*rank,'필살기 피해 +'+65*rank+' · 사용 후 충전 +'+3*rank+'%',
      '3타 완성 시 피해 +'+rank*22+' · 진 연합기 추가 +'+rank*22][i];
  };
  const fresh=()=>({version:1,dust:0,wins:0,day:0,daily:[0,0,0],gear:Array(12).fill(0),
    heroes:Array.from({length:6},()=>({xp:0,slots:[-1,-1,-1],skills:[0,0,0,0]}))});
  const num=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
  const arr=(a,n,valid)=>Array.isArray(a)&&a.length===n&&a.every(valid);
  function valid(v){
    return !!v&&v.version===1&&welcomeCore.valid(v.welcome)&&num(v.dust,0,1e9)&&num(v.wins,0,1e9)&&num(v.day,0,1e6)&&
      (v.lesson===undefined||num(v.lesson,0,11))&&
      (v.dawn===undefined||v.dawn===true)&&
      (v.finalReply===undefined||v.dawn&&num(v.finalReply,0,1))&&
      arr(v.daily,3,(x,i)=>num(x,0,tasks[i].need))&&arr(v.gear,12,x=>num(x,0,3))&&
      arr(v.heroes,6,h=>h&&num(h.xp,0,cap)&&arr(h.skills,4,x=>num(x,0,3))&&points(h)>=0&&
        (h.arc===undefined||num(h.arc,0,2))&&(h.stowed===undefined||typeof h.stowed==='boolean')&&(!v.dawn||h.arc===2)&&
        (h.reply===undefined||h.arc&&num(h.reply,0,1))&&
        arr(h.slots,3,(x,i)=>x===-1||num(x,0,11)&&gear[x].slot===i&&v.gear[x]>0));
  }
  const open=storage=>duelStore.open('nexus.growth.v1',fresh,valid,storage);
  function train(book,id,which){
    if(!num(id,0,5)||!num(which,-1,3))return false;
    return book.change(v=>{
      const h=v.heroes[id];
      if(which<0){
        if(!sum(h.skills))return false;
        h.skills.fill(0);
      }else{
        if(points(h)<=0||h.skills[which]>=3)return false;
        h.skills[which]++;
          welcomeCore.init(v).counts[5]=1;
      }
    });
  }
  function equip(book,id,item,remove=false){
    if(!num(id,0,5)||!num(item,0,11))return false;
    return book.change(v=>{
      const h=v.heroes[id],slot=gear[item].slot;
      if(!v.gear[item]||remove!==(h.slots[slot]===item))return false;
      h.slots[slot]=remove?-1:item;
    });
  }
  function forge(book,item,expected){
    if(!num(item,0,11)||!num(expected,0,2))return false;
    return book.change(v=>{
      const cost=price(item,expected);
      if(v.gear[item]!==expected||v.dust<cost)return false;
      v.dust-=cost;v.gear[item]++;
      welcomeCore.init(v).counts[6]=1;
    });
  }
  function progress(v,day){return v.day===day?v.daily:[0,0,0];}
  function settle(book,s,day){
    if(s.practice||s.rival||s.gains||!['win','timeout','down'].includes(s.outcome))return false;
    const won=s.outcome==='win',lossRatio=1-s.boss/s.level.hp;
    if(!won&&(!s.stats.punches||lossRatio<.05))return false;
    const xp=won?100+s.difficulty*15:Math.min(65,20+Math.floor(lossRatio*50));
    const ids=[...s.startTeam,...(s.phase===2&&s.reserve||[])];
    const result={xp,dust:won?3+s.difficulty:1,items:[],heroes:[],tasks:[],day};
    const advanced=book.change(v=>{
      for(const id of ids){
        const h=v.heroes[id],before=h.xp;
        h.xp=Math.min(cap,h.xp+xp);
        result.heroes.push({id,before,after:h.xp});
      }
      if(won){
        if(v.wins===0&&!v.gear[0]){
          v.gear[0]=1;
          result.items.push(0);
          if(v.heroes[ids[0]].slots[0]===-1){
            v.heroes[ids[0]].slots[0]=0;result.auto=ids[0];
          }
        }
        v.wins=Math.min(1e9,v.wins+1);
        if(s.hunt&&!v.gear[drops[s.hunt.id]]){
          const id=drops[s.hunt.id];
          v.gear[id]=1;result.items.push(id);
        }
      }
      if(v.day<day){v.day=day;v.daily=[0,0,0];}
      if(v.day===day){
        const gains=[s.timings.filter(t=>['perfect','parry'].includes(t.result)).length,
          s.stats.unions,won&&s.hunt?.id===bounty(day)?1:0];
        tasks.forEach(({need,reward},i)=>{
          if(v.daily[i]===need)return;
          v.daily[i]=Math.min(need,v.daily[i]+gains[i]);
          if(v.daily[i]===need){result.dust+=reward;result.tasks.push(i);}
        });
      }
      v.dust=Math.min(1e9,v.dust+result.dust);
    });
    if(advanced)s.gains=result;
    return advanced;
  }
  // One level, four skill ranks and three equipment codes per participant.
  // A zero denotes an empty slot, items 1..4 repeat for each of the three tiers.
  const digits='0123456789ABC';
  function pack(v,team){
    if(!valid(v))throw Error('Invalid hero profile');
    const rows=team.map(id=>{
      const h=v.heroes[id];
      return [level(h.xp),...h.skills,...h.slots.map(n=>n<0?0:1+n%4+4*(v.gear[n]-1))];
    });
    // Old builds keep the original eight-character row. A tagged extension
    // freezes story gear, unlocked talents and the six-hero finale in replays.
    const arcs=team.map(id=>{
      const h=v.heroes[id];
      return (h.arc&&!h.stowed?1:0)+(h.arc===2?2:0);
    });
    const extra=arcs.some(Boolean)?'R'+arcs.join('')+(v.dawn?'D':''):'';
    if(!extra&&rows.every(a=>sum(a)===1))return null;
    return rows.flat().map(n=>digits[n]).join('')+extra;
  }
  function unpack(code,team){
    if(typeof code!=='string')return null;
    const size=team.length*8,extra=code.slice(size);
    if(extra&&(!(new RegExp('^R[0-3]{'+team.length+'}D?$')).test(extra)||!/[1-3]/.test(extra)))return null;
    code=code.slice(0,size);
    if(code.length!==size||!/^[0-9A-C]+$/.test(code))return null;
    const mods=[],stars=[];
    if(extra.endsWith('D')){
      if(/[01]/.test(extra))return null;
      mods.dawn=true;
    }
    for(let i=0;i<team.length;i++){
      const id=team[i],row=Array.from(code.slice(i*8,i*8+8),c=>digits.indexOf(c));
      const lvl=row[0],skills=row.slice(1,5);
      if(!num(lvl,1,10)||skills.some(n=>n>3)||sum(skills)>=lvl)return null;
      const items=[],gearIds=[];
      row.slice(5).forEach((n,j)=>{
        if(!n)return;
        const item=j*4+(n-1)%4,star=Math.ceil(n/4);
        if(stars[item]&&stars[item]!==star)stars[item]=-1;
        else stars[item]=star;
        items[item]=power(item,star);
        gearIds.push(item);
      });
      if(stars.includes(-1))return null;
      mods[id]={lvl,skills,items,gearIds,basic:(lvl-1)*3+skills[0]*12,
        specialty:specialty[id][1]*skills[1],art:65*skills[2],refund:3*skills[2],link:22*skills[3]};
      if(extra)mods[id].arc=Number(extra[i+1]);
    }
    return mods;
  }
  function strike(s,id,count,charged,skill){
    const m=s.mods[id],items=m.items,active=[];
    let bonus=m.basic;
    for(const n of m.gearIds){
      const value=items[n];
      switch(n){
        case 0:if(count!==1)continue;break;
        case 1:if(!charged)continue;break;
        case 2:if(!skill)continue;break;
        case 3:if(!s.critical)continue;break;
        case 4:if(!charged)continue;break;
        case 5:if(s.shield>=21)continue;s.shield=Math.min(21,s.shield+value);break;
        case 6:if(s.hp>50)continue;s.hp+=value;break;
        case 7:if(!s.eclipse||s.eclipse.energy>=100)continue;s.eclipse.energy=Math.min(100,s.eclipse.energy+value);break;
        case 8:if(count!==2)continue;break;
        case 9:if(s.streak<3)continue;break;
        case 10:if(!skill||s.hp>=100)continue;s.hp=Math.min(100,s.hp+value);break;
        case 11:if(s.boss>s.level.hp/2)continue;break;
      }
      if(n<4||n===8||n===9||n===11)bonus+=value;
      active.push(n);
    }
    if(count===3)bonus+=s.team.reduce((n,i)=>n+s.mods[i].link,0)*(skill||s.arsenal.primed?2:1);
    if(active.length)s.gearCue={id,active,until:s.time+.72};
    if(m.arc||s.express||s.mods.dawn)bonus+=chronicle.strike(s,id,count,charged);
    return bonus;
  }
  return {gear,slots,power,price,drops,level,points,training,thresholds,tasks,bounty,progress,
    fresh,valid,open,train,equip,forge,settle,pack,unpack,strike};
})();
