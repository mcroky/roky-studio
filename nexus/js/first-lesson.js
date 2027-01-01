'use strict';
// Eleven checkpoints in an ordinary Eclipse simulation. A restart restores only
// the setup for the next input. The learner still has to perform that input.
const firstLesson=(()=>{
  const steps=[
    ['막기','parry',5],['첫 공격','punch',5],['3타 연합기','link',5,5,0],
    ['회피','dodge',5],['강타','link',8],['공격 끊기','clash',5],
    ['필살기','artHit',7],['영웅 기술','techResult',8],['진 연합기','union',8],
    ['가면 파괴 · 난타','flurry',6],['마무리','slam',8,1,5]
  ].map(([name,event,dust,item,wearer])=>({name,event,dust,item,wearer}));
  const total=steps.reduce((sum,t)=>sum+t.dust,0);
  const progress=v=>v.lesson||0;
  function begin(s,v){
    const saved=progress(v),step=saved===steps.length?0:saved;
    s.school={step,earned:0,items:[],last:null,tip:'',tipUntil:0,known:saved};
    s.powerLesson=step===4;
    if(!step)return;
    const x=s.eclipse;
    // Recreate the openings and meters of the three scripted attacks.
    s.turn=step<=3?1:step<=5?2:3;
    x.cracks=[0,0,0,26,31,73,78,78,78,0,0][step];
    x.energy=[0,18,18,27,53,68,100,0,10,19,19][step];
    if(step===3||step===5)return;
    const tech=s.turn===1?'parry':s.turn===2?'dodge':'clash';
    s.attack={tech,side:-1,num:1,step:1,kind:'jab',window:.59,duration:1.74};
    s.lastSide=-1;
    if(step>=9){
      s.flow=step===9?'shatter':'smash';s.left=s.span=step===9?.62:1.24;
      if(step===10)x.chain=5;
      return;
    }
    s.flow='open';s.left=s.span=s.level.open;
    if(step===2||step===8)s.slots=[0];
    if(step===8)s.arsenal.used=s.arsenal.primed=true;
  }
  function hold(s){
    // Pause deadlines only. Hit animations, charge meter, sound and controls
    // keep working even when the player takes time to read the instruction.
    if(s.flow==='swing')s.left=Math.max(s.left,s.attack.window*.60);
    if(s.flow==='technique')s.left=Math.max(s.left,.7);
    if(s.flow==='barrage'&&s.stats.flurry<5)s.left=Math.max(s.left,.9);
    if(s.flow==='smash')s.left=Math.max(s.left,.42);
  }
  function target(s){
    const {step}=s.school,f=s.flow;
    if(s.outcome||s.held&&f==='swing')return '';
    if(f==='swing'&&s.hitCue)return step===0?'guard':step===3?'right':'attack';
    if(f==='smash'&&s.hitCue)return 'guard';
    if(f==='technique'||f==='barrage'&&step===9)return 'attack';
    if(f!=='open')return '';
    if(step===6)return 'portrait';
    if(step===7)return 'guard';
    if(s.wind)return 'lift';
    return s.slots.length+s.buffer.length<3?'attack':'';
  }
  function tip(s,message){
    s.school.tipFor=target(s);s.school.tip=message;s.school.tipUntil=s.time+1.6;
  }
  function allow(s,action,slot){
    if(['release','lift','cancel'].includes(action))return true;
    const expected=target(s);
    const ok=expected==='portrait'?action==='attack'&&slot===0:
      expected===action&&(action!=='attack'||slot===-1);
    if(ok){s.school.tip='';return true;}
    const hint={
      guard:s.flow==='open'?'지금은 ‘난사’ 버튼을 눌러요.':'화면 왼쪽에 빛나는 버튼을 눌러요.',
      attack:s.flow==='swing'?'보라색 공격은 먼저 쳐서 끊어요.':'화면 오른쪽에 빛나는 버튼을 눌러요.',
      right:'막을 수 없어요. 오른쪽으로 피하세요.',
      portrait:'첫 번째 영웅의 얼굴을 눌러 보세요.',
      lift:'누른 버튼에서 손을 떼세요.'
    };
    if(s.held&&s.flow==='swing')return false;
    tip(s,hint[expected]||'아직 일러요. 버튼이 빛날 때 누르세요.');
    return false;
  }
  function onEvent(s,e,book){
    const c=s.school,i=c.step,t=steps[i];
    if(e.type==='tryPower')tip(s,'조금 빨랐어요. 금빛이 될 때까지 꾹 눌러요.');
    if(!t||t.event!==e.type||i===4&&!e.charged||i===7&&!e.success||i===9&&e.count!==5)return;
    c.step++;c.tip='';
    s.powerLesson=c.step===4;
    if(i===5)s.eclipse.energy=100;
    if(i===9)s.left=.12;
    const reward={name:t.name,dust:0,auto:null};
    const paid=book.change(v=>{
      // Store the checkpoint, currency and equipment in the same save.
      if(progress(v)!==i)return false;
      v.lesson=i+1;
      reward.dust=t.dust;
      if(t.item!=null){
        const gear=growthCore.gear[t.item];
        reward.item=t.item;
        if(v.gear[t.item]){
          reward.converted=gear.cost;reward.dust+=gear.cost;
        }else{
          v.gear[t.item]=1;
          const slots=v.heroes[t.wearer].slots;
          if(slots[gear.slot]===-1){
            slots[gear.slot]=t.item;reward.auto=t.wearer;
          }
        }
      }
      v.dust=Math.min(1e9,v.dust+reward.dust);
    });
    c.known=progress(book.data);
    if(paid){
      c.earned+=reward.dust;
      if(reward.item!=null)c.items.push(reward);
    }
    c.last=reward;
    return !!reward.dust;
  }
  return {steps,total,progress,begin,hold,target,allow,onEvent};
})();
