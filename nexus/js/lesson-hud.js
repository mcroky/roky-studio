'use strict';
const lessonHud=(()=>{
  const L=firstLesson,G=growthCore;
  const gem=n=>`<span class="ls-gem">${icon('shard',16)}${n}</span>`;
  const paidText=r=>r.converted?'보유 장비 · 결정으로 교환':r.auto!=null?parryCore.heroes[r.auto].name+' 자동 장착':'장비함에 지급';
  const remaining=v=>L.steps.slice(L.progress(v)).reduce((n,t)=>n+t.dust,0);
  function entry(v){
    const n=L.progress(v);
    return `<p class="ls-lead"><b>${n?'배우던 동작부터 이어 하세요.':'처음이라면 빛나는 버튼을 따라 누르세요.'}</b><br>
      ${n?`${n+1}단계 · ${L.steps[n].name}　남은 결정 ${remaining(v)}개`:`한 단계마다 보상 · <em>결정 ${L.total}개 + 장비 2개</em>`}</p>
      <div class="raid-actions ls-actions">
        <button class="how-to ls-start" data-raid="learn">${icon('play',20)}${n?'이어서 배우기':'전투 배우기'}</button>
        <button class="deploy" data-raid="awaken">바로 실전</button>
        <button class="how-to" data-raid="practice">패링 연습</button>
      </div>`;
  }
  function shortcut(v){
    const n=L.progress(v);
    return `<button class="primary wide ls-again" data-raid="learn">${icon('fist',18)}
      ${n===L.steps.length?'전투 다시 배우기 · 보상 수령 완료':n?'전투 배우기 · '+(n+1)+'단계부터':'직접 따라 하며 배우기 · 결정 '+L.total+'개'}</button>`;
  }
  function instruction(s,pad){
    const c=s.school,i=c.step,active=L.target(s),ready=!!active;
    const touch=!pad&&(matchMedia('(pointer:coarse)').matches||innerWidth<720);
    const press=(name,guard=false)=>pad?(guard?'LB':'A')+' 버튼을 누르세요.':
      touch?`빛나는 ‘${name}’ 버튼을 누르세요.`:`화면의 ‘${name}’ 또는 ${guard?'Space':'J'} 키를 누르세요.`;
    if(s.held&&s.flow==='swing')return ['손을 떼세요','막기 버튼에서 손을 떼면 다음 동작을 할 수 있어요.'];
    const count=s.slots.length+s.buffer.length;
    if(s.outcome)return ['훈련 완료!','배운 동작으로 실전에 도전해 보세요.'];
    if(s.flow==='cast')return ['필살기 발동!','방어와 연합기로 게이지를 채울 수 있어요.'];
    if(s.flow==='union')return ['진 연합기 성공!','영웅 기술에 이어 3타를 완성했어요.'];
    if(s.flow==='shatter')return ['가면이 깨졌어요!','곧 공격 버튼이 빛나면 연타하세요.'];
    if(i===0)return ready?['청록색! 지금 막기!',press('막기',true)]:['청록색을 기다려요','두 원이 겹치면 막기 버튼이 빛나요.'];
    if(i===1)return ['빈틈에 한 대 때려요!',press('공격')];
    if(i===3)return ready?['오른쪽으로 회피!',pad?'방향키 →를 누르세요.':touch?'화살표 방향으로 회피 버튼을 누르세요.':'오른쪽 회피 버튼 또는 D를 누르세요.']:
      ['빨강은 피하세요','막을 수 없어요. 회피 화살표를 기다리세요.'];
    if(i===5)return ready?['먼저 쳐서 끊으세요!',press('끊기')]:
      ['보라색은 먼저 공격','오른쪽 끊기 버튼이 빛날 때까지 기다려요.'];
    if(i===6)return ['게이지 가득! 필살기!',pad?'첫 영웅 버튼 X를 누르세요.':touch?'첫 번째 영웅의 얼굴을 누르세요.':'첫 번째 초상화 또는 숫자 1을 누르세요.'];
    if(i===7)return s.flow==='technique'?[`표창 ${3-s.arsenal.trial.step}번 더!`,press('연타')]:
      ['한서윤의 기술을 써요',press('난사',true)];
    if(i===9)return [`가면을 때려요!　${s.stats.flurry}/5`,press('연타')];
    if(i===10)return ready?['지금 마무리!',press('마무리',true)]:
      ['금빛을 기다려요','마무리 버튼이 빛나면 한 번만 누르세요.'];
    if(s.wind){
      if(i!==4)return ['지금 손을 떼세요!','세 번째 타격은 놓을 때 나가요.'];
      return parryCore.chargeReady(s)?['금빛! 지금 떼세요','누르고 있던 공격 버튼을 놓으세요.']:
        ['계속 누르고 있어요','금빛 구간에서 놓으면 강타가 나가요.'];
    }
    if(count>=3)return ['연합기 발동!','영웅 세 명이 함께 공격합니다.'];
    if(i===4)return count<2?[`공격 ${2-count}번 먼저!`,'세 번째 타격에 힘을 모을 거예요.']:
      ['공격 버튼을 꾹!',pad?'A를 금빛이 될 때까지 누르세요.':touch?'금빛이 될 때까지 누르고 있어요.':'공격 버튼이나 J를 금빛이 될 때까지 누르세요.'];
    return [`공격 ${3-count}번 더!`,i===8?'기술 뒤에 3타를 채우면 진 연합기가 나가요.':'세 영웅이 한 번씩 치면 연합기가 나가요.'];
  }
  function create(root,s,book){
    const find=q=>root.querySelector(q),live=find('.fist-hud');
    live.classList.add('ls-live');
    find('.enemy-line').insertAdjacentHTML('afterbegin',`<div class="ls-top">
      <div><b>전투 배우기</b><strong></strong><span class="ls-bank">${icon('shard',16)}<b></b></span></div>
      <div class="ls-segments">${L.steps.map(()=>'<i></i>').join('')}</div>
      <div class="ls-success" role="status"></div></div>`);
    find('.fight-tray').insertAdjacentHTML('afterbegin',`<section class="ls-help">
      <div class="ls-face">${art('person-0')}<small>한서윤</small></div>
      <div class="ls-instruction" role="status" aria-live="polite">
        <div class="ls-step"></div><strong></strong><span class="ls-hint"></span>
        <div class="ls-aim" hidden><i></i></div>
      </div></section>`);
    const targets={guard:find('.guard-key'),attack:find('.strike-key'),right:find('[data-lean=right]'),portrait:find('.fist-team button')};
    targets.lift=targets.attack;
    const course=find('.ls-top strong'),segments=[...live.querySelectorAll('.ls-segments i')];
    const bank=find('.ls-bank b'),success=find('.ls-success'),action=find('.ls-instruction strong'),hint=find('.ls-hint'),step=find('.ls-step');
    const gauge=find('.ls-aim'),needle=find('.ls-aim i');
    const set=(el,txt)=>{if(el.textContent!==txt)el.textContent=txt;};
    const help=find('.ls-help');
    let previous=-1,prior=null,focus=null,toast=null,until=0;
    return pad=>{
      const c=s.school,i=c.step,t=L.steps[i],active=L.target(s);
      if(previous!==i){
        previous=i;
        set(course,t?`${i+1} / ${L.steps.length}　${t.name}`:'모든 단계 완료');
        segments.forEach((el,k)=>el.className=k<i?'cleared':k===i?'current':'');
        set(bank,String(book.data.dust));
        step.innerHTML=!t?'수료':i<c.known?'복습 · 보상 수령 완료':`다음 보상 ${gem('+'+t.dust)}${t.item!=null?' + '+G.gear[t.item].name:''}`;
        live.style.setProperty('--guide',i===3?'#ff968e':i===5||i===7?'#deb0ff':i===0?'#61ffe4':'#ffdc88');
      }
      const r=c.last;
      if(r!==prior||!success.childNodes.length){
        prior=r;
        success.innerHTML=!r?'피해 없이 연습해요 · 천천히 따라 하세요':
          `${r.item!=null?art('gear-'+r.item):icon('check',18)}${r.name} 성공
          ${r.dust?gem('+'+r.dust):' · 복습'}${r.item==null?'':' · '+G.gear[r.item].name+(r.converted?' 교환':'')}`;
        success.classList.toggle('ls-paid',!!r?.dust);
        if(r?.dust){
          toast?.remove();
          toast=document.createElement('div');toast.className='ls-toast';
          toast.setAttribute('aria-hidden','true');
          const prize=r.item!=null?art('gear-'+r.item)+G.gear[r.item].name+(r.converted?' 교환':r.auto!=null?' 장착':' 획득'):icon('check',18)+r.name+' 성공!';
          toast.innerHTML=prize+gem('+'+r.dust);
          help.append(toast);until=s.time+(r.item!=null?2.3:1.55);
        }
      }
      if(toast&&s.time>=until){toast.remove();toast=null;}
      const marked=targets[active]||null;
      if(marked!==focus){
        focus?.classList.remove('ls-target');focus=marked;focus?.classList.add('ls-target');
        live.classList.toggle('ls-point',!!focus);
      }
      const [title,how]=instruction(s,pad),problem=c.tip&&active===c.tipFor&&c.tipUntil>s.time;
      set(action,title);set(hint,problem?c.tip:how);hint.classList.toggle('ls-error',!!problem);
      const aiming=i===4&&!!s.wind;
      if(gauge.hidden===aiming)gauge.hidden=!aiming;
      if(aiming)needle.style.left=Math.min(100,100*s.wind.age)+'%';
    };
  }
  function report(book,s){
    const c=s.school;
    return `<section class="ls-result">
      <div class="ls-art">${art('solo-0')}<div>${icon('medal',27)} ${L.steps.length} / ${L.steps.length}
        <b>첫 출격 준비 완료!</b><small>한서윤 · 리아 · 레나</small></div></div>
      <div class="ls-pay">${c.earned?'이번 훈련에서 받은 결정':'복습 완료 · 추가 지급 없음'} ${c.earned?gem('+'+c.earned):icon('check',22)}</div>
      ${c.items.map(r=>`<div class="ls-prize">${art('gear-'+r.item)}
        <div><b>${G.gear[r.item].name}</b><small>${paidText(r)}</small></div>
        <button data-raid="growth" data-tab="gear" data-id="${r.auto??L.steps.find(t=>t.item===r.item).wearer}" data-item="${r.item}">장비 보기 ${icon('right',15)}</button></div>`).join('')}
      <p class="raid-note">실전에서는 60초 안에 보스를 쓰러뜨리세요. 청록은 막고, 빨강은 피하고, 보라는 먼저 쳐서 끊으세요. 빈틈엔 공격 세 번!</p>
      <button class="primary wide" data-raid="lessonFight">${icon('play',17)} 내 팀으로 일반 각성전 시작</button>
      <div class="raid-row"><button class="secondary" data-raid="learn">다시 배우기</button>
        <button class="secondary" data-raid="backLobby">팀 편성</button></div>
      ${book.warning?`<p class="g-warning">${book.warning}</p>`:''}</section>`;
  }
  return {entry,shortcut,create,report};
})();
