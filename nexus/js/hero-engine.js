'use strict';
// Hero actions run on the same fixed clock as a parry. Only the extra input
// edge can enter a technique or change the normal branch of an ultimate.
const heroCore=(()=>{
  const weapons=[
    {name:'전광 표창',short:'난사',move:'뇌광 난무',time:1.3,
      how:'공격 세 번 연타',reward:'표창 한 발마다 120 피해',hits:[120,120,120]},
    {name:'가시 덩굴',short:'개화',move:'만개한 올가미',time:1.52,
      how:'꽃이 필 때까지 공격 꾹',reward:'체력 9 회복 · 초과분은 보호막',hits:[145],hold:.46},
    {name:'정오 원반',short:'시계',move:'정오 정지',time:1.18,
      how:'바늘이 금빛에 닿을 때 공격',reward:'다음 공격 감속 · 대응 시간 +0.25초',hits:[240],min:.47,max:.85},
    {name:'거울 월도',short:'쌍월',move:'쌍월 베기',time:1.52,
      how:'빛나는 쪽을 차례로 두 번',reward:'다음 방어 성공 시 180 반사',hits:[68,68]},
    {name:'해류 삼지창',short:'작살',move:'역류 작살',time:1.62,
      how:'공격 꾹, 금빛에 손 떼기',reward:'보호막 +9 · 남으면 추가 피해',hits:[158],min:.32,max:.76},
    {name:'용암 대검',short:'분화',move:'화산 가르기',time:1.54,
      how:'공격 한 번, 금빛에 한 번 더',reward:'두 번째 참격에 190 추가 피해',hits:[114,190],min:.30,max:.72}
  ];
  const variants=[
    {name:'번개 회수',short:'낙뢰',damage:760,desc:'다음 완벽 방어 두 번에 각각 낙뢰 430',cue:'완벽 방어에 낙뢰 ×2'},
    {name:'포식 정원',short:'흡혈',damage:560,desc:'이번 반격 세 타에 각각 체력 5 흡수와 피해 +105',cue:'세 타에 흡혈과 추가 피해'},
    {name:'자정 회귀',short:'재충전',damage:560,desc:'필살기 58% 충전 · 이번 반격 시간 +0.8초',cue:'필살기 58% 즉시 충전'},
    {name:'천 개의 달',short:'분신',damage:660,desc:'이번 세 타를 완벽 반격으로 전환 · 연합기 피해 +320',cue:'완벽 반격과 연합기 증폭'},
    {name:'해구 분쇄',short:'관통',damage:730,desc:'보호막을 모두 소모해 1당 피해 +24 · 균열 +25',cue:'보호막을 피해로 전환'},
    {name:'불사조 강림',short:'점화',damage:680,desc:'이번 세 번째 공격을 강타로 성공하면 740 추가 피해',cue:'강타 성공 시 +740'}
  ];
  // Score is a sequence of real weapon impacts, authored by hero ID. Each
  // occurs at a separate tick. The last impact is heavier and resolves a perk.
  const trios={
    '012':['0120',560,'다음 반격 +0.8초 · 체력 +6','spiral'],
    '013':['3130',465,'다음 방어 두 번에 각각 130 반사','bloom'],
    '014':['41014',475,'체력 12 회복 · 초과분은 보호막','rain'],
    '015':['00155',580,'표창에 불씨 부착 · 다음 첫 타 +150','bolt'],
    '023':['302230',530,'다음 두 공격 감속','clock'],
    '024':['0402040',625,'다음 세 타에 각각 +45','stream'],
    '025':['020525',565,'강타 성공 시 태양 폭발 +235','sun'],
    '034':['34304',450,'보호막 +9 · 다음 방어에 165 반사','mirror'],
    '035':['03530',590,'완벽 반격이면 월식 +210','cross'],
    '045':['4050405',540,'보호막 1당 번개 피해 +11','storm'],
    '123':['13213',430,'다음 세 타에 각각 체력 +5','bloom'],
    '124':['124124',460,'보호막을 21까지 채우고 다음 공격 감속','rain'],
    '125':['5125',570,'잃은 체력 1당 불꽃 피해 +4','sun'],
    '134':['431343',480,'다음 두 타에 흡혈 4 · 피해 +70씩','mirror'],
    '135':['35135',540,'다음 완벽 방어에 불씨 폭발 +300','cross'],
    '145':['41515',525,'체력 8 회복 · 초과분 1당 +23 피해','spiral'],
    '234':['43224',470,'다음 공격 감속 · 방어 성공 시 200 반사','stream'],
    '235':['32355',555,'보스 체력 절반 이하면 처형 +245','clock'],
    '245':['42545',520,'첫 공격 +110 · 다음 반격 +0.65초','storm'],
    '345':['3434545',530,'연속 방어 한 번당 피해 +38 · 최대 266','bolt']
  };
  const unions=Object.fromEntries(Object.entries(trios).map(([key,[order,damage,desc,shape]])=>{
    const beats=Array.from(order,Number);
    return [key,{key,beats,damage,desc,shape,name:raidCore.links[key].name}];
  }));
  const state=lab=>({
    lab,trial:null,used:false,primed:false,union:null,branch:false,
    slow:0,extension:0,first:0,imbue:null,reflect:null,lightning:null,riposte:false,ember:false,art:-1,
    book:{techniques:[],arts:[],unions:[]},last:null
  });
  const next=s=>s.team.findIndex((id,i)=>!s.slots.includes(i)&&!s.buffer.includes(i));
  const available=s=>!s.outcome&&s.flow==='open'&&!s.wind&&!s.buffer.length&&!s.arsenal.used&&
    (!s.practice||s.arsenal.lab||s.school?.step===7)&&next(s)>=0;
  const holding=s=>!!s.wind||s.arsenal.trial?.down!=null&&s.arsenal.trial.id!==5;
  const art=s=>s.arsenal.branch?variants[s.eclipse.cast]:eclipseArts[s.eclipse.cast];
  function clock(s){
    const t=s.arsenal.trial,w=weapons[t.id];
    const age=t.down==null?(t.id===2?s.span-s.left:0):(s.frame-t.down)/parryCore.hz;
    const ready=w.hold?age>=w.hold:age>=w.min&&age<=w.max;
    return {age,ready,late:age>w.max};
  }
  // Record the distance from the nearest valid timing edge, independent
  // of the display refresh rate. A timeout is not a late button press.
  function attempt(s,success){
    const t=s.arsenal.trial,id=t.id,w=weapons[id];
    const result={id,success,until:s.time+.69,step:t.step};
    if(!success){
      const {age}=clock(s);
      if(id===1&&(t.longest||age))result.offset=Math.max(t.longest||0,age)-w.hold;
      else if(s.left>0&&w.min)result.offset=age-(age<w.min?w.min:w.max);
    }
    return result;
  }
  function advice(last){
    const {id,step,offset}=last;
    if(offset!=null){
      const dt=Math.abs(offset),text=dt<.01?'조금':dt.toFixed(2)+'초';
      return text+(id===1?' 더 누르세요':offset<0?' 빨랐어요':' 늦었어요');
    }
    if(id===0||id===3)return (id===0?'연타 ':'교차 베기 ')+step+' / '+weapons[id].hits.length;
    if(id===5&&step)return '두 번째 공격이 필요해요';
    return '시간 초과';
  }
  function init({change,send,finish,useSlot,recoverAfterOpening}){
    function heal(s,n,shield=false){
      const amount=Math.min(100-s.hp,n);
      s.hp+=amount;
      if(shield)s.shield=Math.min(21,s.shield+n-amount);
      return n-amount;
    }
    function slow(s,n){
      const owner=s.eclipse||s.arsenal;
      owner.slow=Math.min(6,owner.slow+n);
    }
    function damage(s,n,type,detail){
      const value=Math.min(s.boss,n);
      if(!s.memory)s.boss-=value;
      send(s,type,{...detail,value});
      if(!s.boss)finish(s,'win');
      return value;
    }
    function opening(s){
      const h=s.arsenal,seconds=h.extension;
      h.used=h.primed=false;h.trial=h.union=h.last=null;
      h.extension=0;
      return seconds;
    }
    function defend(s,perfect){
      const h=s.arsenal;
      if(h.riposte){
        h.riposte=false;
        damage(s,typeof h.reflectedPower==='number'?h.reflectedPower:180,'relicHit',{hero:3,side:s.attack.side,kind:'reflect'});
      }
      if(!s.outcome&&perfect&&h.ember){
        h.ember=false;
        damage(s,300,'relicHit',{hero:5,side:s.attack.side,kind:'ember'});
      }
      for(const k of perfect?['reflect','lightning']:['reflect']){
        const pending=h[k];
        if(!pending||s.outcome)continue;
        if(--pending.left===0)h[k]=null;
        damage(s,pending.value,'relicHit',{hero:pending.id,side:s.attack.side,kind:k});
      }
    }
    function punch(s,count,charged){
      const h=s.arsenal;
      let value=0;
      if(h.imbue){
        const effect=h.imbue;
        heal(s,effect.hp);
        value+=effect.value;
        if(--effect.left===0)h.imbue=null;
      }
      if(count===1){value+=h.first;h.first=0;}
      if(h.art===1){heal(s,5);value+=105;}
      if(h.art===3&&count===3)value+=320;
      if(h.art===5&&count===3&&charged)value+=740;
      return value;
    }
    function activate(s){
      const h=s.arsenal;
      if(s.outcome||s.held)return false;
      if(s.flow==='cast'&&s.eclipse&&!h.branch){
        h.branch=true;
        // Keep the reveal visible even when switching on the final cast tick.
        change(s,'cast',Math.max(.55,s.left+.24));
        send(s,'switchArt',{hero:s.eclipse.cast});
        return true;
      }
      if(!available(s)||s.buffer.length)return false;
      const slot=next(s),id=s.team[slot],w=weapons[id];
      h.used=true;
      h.trial={id,slot,step:0,down:null,side:-s.lastSide,ready:false,until:0,
        left:s.left,span:s.span,value:0};
      change(s,'technique',w.time);
      send(s,'technique',{hero:id,slot});
      return true;
    }
    function resolveArt(s){
      const h=s.arsenal,x=s.eclipse,id=x.cast;
      let value=art(s).damage+(s.mods?.[id].art||0);
      const index=h.branch?id+6:id;
      if(!h.book.arts.includes(index))h.book.arts.push(index);
      if(h.branch){
        h.art=id;
        if(id===0)h.lightning={id:0,left:2,value:430};
        if(id===2){x.energy=58;h.extension+=.8;}
        if(id===3)s.critical=true;
        if(id===4){
          value+=s.shield*24;s.shield=0;
          x.cracks=Math.min(100,x.cracks+25);
        }
      }else{
        if(id===0)x.echo=true;
        if(id===1)heal(s,32,true);
        if(id===2)x.slow=Math.max(x.slow,3);
        if(id===3)x.mirror=2;
        if(id===4){x.veil=true;s.shield=21;}
        if(id===5)x.cracks=Math.min(100,x.cracks+40);
      }
      if(s.mods)x.energy=Math.min(100,x.energy+s.mods[id].refund);
      x.castDamage=damage(s,value,'artHit',{hero:id,side:-1,branch:h.branch});
    }
    // A technique replaces one regular attack. The 60 s clock continues while
    // the boss opening is reserved. Missing still delivers the basic strike.
    function resolve(s,success){
      const h=s.arsenal,t=h.trial,id=t.id;
      h.primed=success;
      const more=s.slots.length<2;
      if(success){
        s.stats.techniques++;
        if(s.eclipse)s.eclipse.energy=Math.min(100,s.eclipse.energy+10);
        if(!h.book.techniques.includes(id))h.book.techniques.push(id);
        const boost=s.mods?.[id].specialty||0;
        if(id===1)heal(s,9+boost,true);
        if(id===2)slow(s,1);
        if(id===3){h.riposte=true;h.reflectedPower=180+boost;}
        if(id===4){
          const spare=Math.max(0,s.shield+9+boost-21);
          s.shield=Math.min(21,s.shield+9+boost);
          t.surplus=spare*12;
        }
      }
      h.last=attempt(s,success);
      send(s,'techResult',{hero:id,success,slot:t.slot});
      if(success)strike(s,weapons[id].hits.at(-1)+(t.surplus||0)+([2,5].includes(id)?s.mods?.[id].specialty||0:0));
      h.trial=null;
      if(s.outcome)return;
      change(s,'open',t.span);
      s.left=Math.max(t.left,more?.9:0);
      useSlot(s,t.slot);
    }
    function strike(s,amount){
      const t=s.arsenal.trial;
      t.value+=damage(s,amount+(t.id===0?s.mods?.[0].specialty||0:0),'relicHit',{hero:t.id,side:t.side,kind:'technique',step:t.step});
      t.side*=-1;
    }
    function act(s,dir=1){
      const t=s.arsenal.trial;
      if(s.flow!=='technique'||!t||s.outcome||dir!==1&&dir!==-1)return false;
      const w=weapons[t.id];
      if(t.id!==3&&dir<0)return false;
      switch(t.id){
        case 0:
          if(++t.step===w.hits.length)resolve(s,true);
          else strike(s,w.hits[t.step-1]);
          break;
        case 1:case 4:
          if(t.down!==null)return false;
          t.down=s.frame;t.ready=false;
          send(s,'relicPull',{hero:t.id});
          break;
        case 2:resolve(s,clock(s).ready);break;
        case 3:
          if(dir!==t.side){
            t.until=s.time+.28;send(s,'wrongSide',{hero:3});return false;
          }
          t.until=0;
          if(++t.step===w.hits.length)resolve(s,true);
          else strike(s,w.hits[t.step-1]);
          break;
        case 5:
          if(t.down===null){
            t.step=1;t.down=s.frame;
            strike(s,w.hits[0]);
          }else resolve(s,clock(s).ready);
          break;
      }
      return true;
    }
    function lift(s,cancel){
      const t=s.arsenal.trial;
      if(s.flow!=='technique'||s.outcome||t?.down==null||t.id!==1&&t.id!==4)return false;
      if(cancel||t.id===1){
        if(!cancel)t.longest=Math.max(t.longest||0,clock(s).age);
        t.down=null;t.ready=false;
        send(s,'relicDrop',{hero:t.id});
        return true;
      }
      resolve(s,clock(s).ready);
      return true;
    }
    function reward(s){
      const h=s.arsenal;
      switch(s.combo.key){
        case '012':h.extension=.8;heal(s,6);break;
        case '013':h.reflect={id:3,value:130,left:2};break;
        case '014':heal(s,12,true);break;
        case '015':h.first=150;break;
        case '023':slow(s,2);break;
        case '024':h.imbue={value:45,hp:0,left:3};break;
        case '025':return h.union.charged?235:0;
        case '034':s.shield=Math.min(21,s.shield+9);h.reflect={id:3,value:165,left:1};break;
        case '035':return s.critical?210:0;
        case '045':return s.shield*11;
        case '123':h.imbue={value:0,hp:5,left:3};break;
        case '124':s.shield=21;slow(s,1);break;
        case '125':return (100-s.hp)*4;
        case '134':h.imbue={value:70,hp:4,left:2};break;
        case '135':h.ember=true;break;
        case '145':return heal(s,8)*23;
        case '234':slow(s,1);h.reflect={id:3,value:200,left:1};break;
        case '235':return s.boss<=s.level.hp*.5?245:0;
        case '245':h.first=110;h.extension=.65;break;
        case '345':return Math.min(266,s.streak*38);
      }
      return 0;
    }
    function union(s,charged){
      const h=s.arsenal,key=s.combo.key;
      s.stats.unions++;
      if(!h.book.unions.includes(key))h.book.unions.push(key);
      h.union={key,step:0,charged,value:0,bonus:0};
      change(s,'union',.86);
      send(s,'union',{key,charged});
    }
    function tick(s){
      const h=s.arsenal;
      if(s.flow==='technique'){
        const t=h.trial,now=clock(s);
        if(now.ready&&!t.ready){
          t.ready=true;
          if(t.id===1){resolve(s,true);return;}
          send(s,'relicReady',{hero:t.id});
        }
        if(s.left<=0)resolve(s,false);
      }else if(s.flow==='union'){
        const chain=h.union,move=unions[chain.key],n=move.beats.length;
        if(chain.step<n&&s.span-s.left>=.14+.50*chain.step/(n-1)){
          const hero=move.beats[chain.step++],last=chain.step===n;
          const unit=Math.floor(move.damage/(n+1));
          if(last)chain.bonus=reward(s);
          const power=last?move.damage-unit*(n-1)+chain.bonus:unit;
          chain.value+=damage(s,power,'relicHit',{hero,step:chain.step,last,kind:'union',key:chain.key,side:chain.step%2?-1:1});
        }
        if(!s.outcome&&s.left<=0){
          send(s,'unionEnd',{key:chain.key,value:chain.value});
          if(s.practice&&!s.school)finish(s,'trained');
          else{
            recoverAfterOpening(s);
            h.union=null;
          }
        }
      }
    }
    return {opening,defend,punch,activate,resolveArt,act,lift,union,tick};
  }
  return {weapons,variants,unions,state,next,available,holding,art,clock,advice,init};
})();
