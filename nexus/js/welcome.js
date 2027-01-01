'use strict';
// Rewards share the growth transaction with the inventory they change.
// Old saves materialize this optional block on their first qualifying action.
const welcomeCore=(()=>{
  const kits=[{item:8,seat:1,tag:'공격'},{item:6,seat:0,tag:'생존'},{item:4,seat:2,tag:'강타'}];
  const calendar=[10,6,8,6,8,10,15];
  const dayItems={3:2,7:11};
  const goals=[
    ['연습 또는 반격 챌린지 완주',1,5,'speed','time'],
    ['공격 한 번 막기',1,2,'speed','guard'],
    ['반격 3타 완성',1,3,'speed','fist'],
    ['한 번 이상 때리고 실전 완주',1,3,'basic','swords'],
    ['실전 첫 승리',1,4,'basic','trophy'],
    ['스킬 포인트 사용',1,3,'skills','bolt'],
    ['장비 제작 또는 강화',1,3,'gear','gem'],
    ['타격 후 실전 3회 완주',3,4,'basic','flame'],
    ['완벽 방어 누적 3회',3,4,'basic','guard'],
    ['필살기 발동',1,4,'eclipse','sparkle'],
    ['영웅 고유 기술 성공',1,4,'lab','fist'],
    ['서로 다른 도전 보스 2명 격파',2,6,'hunt','medal']
  ].map(([title,need,dust,go,glyph],id)=>({title,need,dust,go,glyph,id}));
  const chests=[{at:3,item:10},{at:7,item:1},{at:12,item:7}];
  const count=mask=>mask.toString(2).replaceAll('0','').length;
  const fresh=()=>({stamp:0,days:0,kit:-1,counts:goals.map(()=>0),bosses:0,claimed:0,best:0,team:null});
  const get=v=>v.welcome||fresh();
  const init=v=>v.welcome??=fresh();
  const int=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
  const validTime=n=>int(n,999999)&&(n===0||n>=390);
  function valid(w){
    return w===undefined||!!w&&int(w.days,7)&&int(w.stamp,1e6)&&
      (w.days?int(w.kit,2):w.kit===-1&&w.stamp===0)&&int(w.bosses,31)&&
      int(w.claimed,(1<<goals.length)-1)&&Array.isArray(w.counts)&&w.counts.length===goals.length&&
      goals.every(({id,need})=>int(w.counts[id],need)&&(!(w.claimed&(1<<id))||w.counts[id]===need))&&
      validTime(w.best)&&(w.best?parryCore.valid(w.team):w.team===null);
  }
  function status(v,day){
    const w=get(v),ready=goals.filter(t=>w.counts[t.id]>=t.need&&!(w.claimed&(1<<t.id)));
    const done=count(w.claimed),total=done+ready.length;
    const due=w.days<calendar.length&&(!w.days||day>w.stamp);
    const items=chests.filter(c=>c.at>done&&c.at<=total).map(c=>c.item);
    return {w,ready,done,total,due,items,dust:ready.reduce((n,t)=>n+t.dust,0)};
  }
  function award(v,items,base){
    const received=[],converted=[];
    let dust=base;
    for(const id of items){
      if(v.gear[id]){dust+=growthCore.price(id,0);converted.push(id);}
      else{v.gear[id]=1;received.push(id);}
    }
    v.dust=Math.min(1e9,v.dust+dust);
    return {items:received,dust,converted};
  }
  function checkIn(book,day,expected,choice,crew){
    if(!int(day,1e6)||!int(expected,6)||!parryCore.valid(crew)||!expected&&!int(choice,2))return null;
    let receipt=null;
    book.change(v=>{
      const {w,due}=status(v,day);
      if(!due||w.days!==expected)return false;
      v.welcome=w;w.days++;w.stamp=day;
      const item=w.days===1?kits[choice].item:dayItems[w.days];
      receipt=award(v,item==null?[]:[item],calendar[expected]);
      if(w.days===1){
        w.kit=choice;
        const id=crew[kits[choice].seat],slot=growthCore.gear[item].slot;
        if(v.heroes[id].slots[slot]===-1){
          v.heroes[id].slots[slot]=item;
          receipt.auto=id;
        }
      }
    });
    return receipt;
  }
  function claim(book){
    let receipt=null;
    book.change(v=>{
      const {w,ready,items,dust}=status(v,0);
      if(!ready.length)return false;
      for(const {id} of ready)w.claimed|=1<<id;
      receipt=award(v,items,dust);
    });
    return receipt;
  }
  const plain=s=>s.practice&&!s.drill&&!s.powerLesson&&!s.arsenal?.lab&&!s.eclipse;
  function record(book,s){
    if(s.rival||s.welcomeChecked||!['trained','win','timeout','down'].includes(s.outcome))return;
    s.welcomeChecked=true;
    const quick=plain(s)&&s.outcome==='trained',live=!s.practice;
    const lab=s.arsenal?.lab;
    if(!quick&&!live&&!lab)return;
    if(quick&&s.signalFrame!=null){
      const ms=Math.round((s.frame-s.signalFrame)*1000/parryCore.hz);
      if(ms&&validTime(ms))s.speed=ms;
    }
    book.change(v=>{
      const w=init(v);
      let changed=false;
      function add(id,n=1){
        if(!n||w.counts[id]>=goals[id].need)return;
        w.counts[id]=Math.min(goals[id].need,w.counts[id]+n);changed=true;
      }
      if(quick){
        add(0);
        if(s.speed&&(!w.best||s.speed<w.best)){
          w.best=s.speed;w.team=s.startTeam.slice();changed=s.newSpeed=true;
        }
      }
      if(quick||live){
        if(s.timings.some(t=>['parry','perfect'].includes(t.result)))add(1);
        if(s.stats.links)add(2);
      }
      if(live){
        if(s.stats.punches){add(3);add(7);}
        if(s.outcome==='win'){
          add(4);
          if(s.hunt&&w.counts[11]<2&&!(w.bosses&(1<<s.hunt.id))){
            w.bosses|=1<<s.hunt.id;add(11);
          }
        }
        add(8,s.stats.perfect||0);
        if(s.stats.arts)add(9);
      }
      if((live||lab)&&s.stats.techniques)add(10);
      return changed;
    });
  }
  const code=(team,ms)=>'RX-'+team.join('')+'-'+ms;
  function parse(raw){
    if(typeof raw!=='string'||raw.length>2048)return null;
    const m=raw.match(/\bRX-([0-5]{3})-(0|[1-9]\d{2,5})\b(?!-)/i);
    if(!m)return null;
    const team=Array.from(m[1],Number),ms=Number(m[2]);
    return parryCore.valid(team)&&validTime(ms)?{team,ms}:null;
  }
  return {kits,calendar,dayItems,goals,chests,get,init,valid,status,checkIn,claim,record,code,parse};
})();
