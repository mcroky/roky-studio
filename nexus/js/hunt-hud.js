'use strict';
// Names, symbols and timing are available without sound or color perception.
const huntHud=(()=>{
  const H=huntCore;
  const reply={slice:'검 패링',brace:'버티기',snare:'탈출',phantom:'간파',sun:'반사'};
  const mistakes={lure:'환영에 반응',bound:'연타 부족',short:'충전 부족',dropped:'방패 풀림',
    lateRelease:'늦게 뗌',unarmed:'충전 안 함'};
  const response=row=>reply[row.tech]||({parry:'막기',dodge:'회피',clash:'끊기'})[row.response];
  function guide(b){
    return `<section class="eclipse-guide"><h3>${b.name} <em>${b.tag}</em></h3>
      <p>${b.tip} ${b.twist}</p><div><b>막기</b>Space · 우클릭 · 패드 LB</div>
      <div><b>빨강 · 회피</b>화살표 방향으로 A / D · 화면 쓸기 · 방향키</div>
      <div><b>공격</b>J · 좌클릭 · 패드 A. 보라색은 먼저 쳐서 끊기</div>
      <p>마지막 공격에 대응하면 세 번 반격하세요. 필살기가 100%일 때 첫 반격 전에 초상화를 눌러 발동할 수 있어요. 방어가 깨지면 연타하고 금빛에 막기로 마무리하세요.</p></section>`;
  }
  function describe(row){
    if(row.tech==='snare')return row.taps+' / '+row.need+'타';
    if(mistakes[row.reason])return row.tech==='brace'&&row.reason==='short'?'유지 시간 부족':mistakes[row.reason];
    if(row.tech==='brace')return row.margin.toFixed(2)+'초 유지';
    if(row.tech==='phantom')return '흘리기 성공';
    return '';
  }
  function hint(s,miss){
    if(miss)return (miss.name?'「'+miss.name+'」 ':'')+(miss.tech==='dodge'?'빨간 화살표가 가리키는 방향으로 피하세요.':
      miss.tech==='clash'?'보라색 원이 겹치면 공격을 한 번 눌러 끊으세요.':
      miss.tech==='parry'?'청록색 원이 겹칠 때 막기를 한 번 누르세요.':s.hunt.tip);
    if(s.drill)return '세 번 모두 성공! 실전에서는 마지막 공격을 넘긴 뒤 세 번 반격하세요.';
    if(s.outcome==='timeout')return '세 번째 공격을 길게 모았다가 금빛에 떼세요. 필살기도 반격 첫 타 전에 쓸 수 있어요.';
    return s.hunt.twist;
  }
  function counter(s){
    const x=s.eclipse;
    if(x.cast>=0)return '';
    const bonus=x.dream+x.extra;
    if(x.dream)return '환영 간파 · 첫 타 +'+bonus;
    if(!reply[x.special])return '';
    if(s.critical)return '완벽 '+reply[x.special]+' · 피해 +'+s.perfectBonus+'%';
    return reply[x.special]+' 성공'+(bonus?' · 첫 타 +'+bonus:'');
  }
  function announce(s,pad,touch,playback,show,warning){
    const b=s.hunt,a=s.attack,f=s.flow,clock=s.left/s.span;
    const attack=pad?'A 버튼':touch?'공격':'J',guard=pad?'LB':touch?'막기':'Space';
    if(f==='ready')return show('gold',b.world+' · '+b.name,s.drill?s.pattern.name:s.opener?b.patterns[s.opener][0]:b.tag,
      s.drill?'피해 없이 세 번 반복':s.opener?'첫 공격 · '+H.labels[b.patterns[s.opener][1][0]]:'60초 보스 도전');
    if(f==='transform')return show('eclipse',b.name+' · 각성',b.form,b.patterns[s.opener+4][0]+' 준비',1-clock);
    if(f==='rebound'&&a.tech==='phantom'&&!a.failed)return show('mint','환영 간파','다음을 보세요',s.drill?'':`첫 타 +${s.eclipse.dream}`);
    if(f!=='swing')return false;
    const active=parryCore.inWindow(s);
    const name=a.name+(a.num>1?' · '+a.step+' / '+a.num:'');
    const header=warning||name;
    switch(a.tech){
      case 'slice':{
        if(a.guarded)return show('warn',name,'너무 일러요','다음 검을 기다리세요');
        const now=parryCore.canGuard(s);
        const prepare=a.delay?'한 박자 늦게':a.step>1?'다시 막기 준비':'쌍검 준비';
        return show(now?'mint':a.delay?'gold':'wait',header,now?playback?'검 패링 구간':'지금 막기!':s.held?'막기에서 손 떼기':prepare,
          now?guard+' 한 번':guard+' · 검마다 한 번씩',active?s.left/a.window:0);
      }
      case 'brace':{
        const charge=H.hold(s)/H.braceTime;
        const done=charge>=1;
        return show(done?'mint':'brace',name,s.held?done?'그대로 버티기!':'방패 올리는 중':playback?'방패 준비':'막기 꾹!',
          s.held?'망치가 닿을 때까지 유지':warning||guard+' · 0.5초 이상 유지',s.held?charge:clock);
      }
      case 'snare':
        return show('snare',name,playback?'포박 '+a.taps+' / '+a.need:'공격 '+(a.need-a.taps)+'번!',
          warning||attack+' 연타 · 촉수 끊기',clock);
      case 'phantom':
        if(a.failed)return show('danger',name,'환영에 걸림','×에는 아무것도 누르지 마세요',clock);
        return show('phantom',name,s.held?'막기에서 손 떼기':'누르지 마세요','× 환영 · 진짜 공격을 기다려요',clock);
      case 'sun':{
        const charged=s.wind?.age>=H.sunTime;
        if(a.failed)return show('warn',name,'충전 부족','다음에는 더 일찍 모으세요');
        if(!s.wind)return show('gold',header,playback?'태양탄 준비':'공격 꾹!',attack+' 유지 · 금빛에 떼기',clock);
        if(active&&charged)return show('gold',name,playback?'반사 구간':'지금 떼세요!',attack+' 놓고 태양탄 반사',s.left/a.window);
        return show('sun',name,charged?'계속 누르세요':'모으는 중',attack+' 유지 · 금빛에 떼기',s.wind.age/H.sunTime);
      }
    }
    return false;
  }
  function order(s,code,i,pos){
    const hidden=s.hunt.signature==='phantom'&&i>=pos&&
      (s.attack.code.slice(pos,i).includes('F')||s.flow==='rebound'&&s.attack.tech==='phantom');
    return hidden?['?', '?']:[code,H.labels[code]];
  }
  return {guide,describe,hint,announce,reply,response,counter,order};
})();
