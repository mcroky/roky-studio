'use strict';
// The training and ranked fights share the same input bindings and indicators.
const parryHud=(()=>{
  const R=parryCore;
  const {heroes}=R;
  const integer=v=>Math.round(v).toLocaleString('ko-KR');
  const put=(el,text)=>{if(el.textContent!==String(text))el.textContent=text;};
  function guide(){
    return `<p class="raid-lead">베른의 주먹을 받아치고 60초 안에 가면을 부수세요. 공격은 직접 누른 만큼만 나갑니다.</p>
      <div class="playbook">
        <div>${icon('guard',23)}<div><b>원이 겹칠 때 한 번 막기</b><p>주먹 위의 원이 청록색으로 번쩍이면 막으세요. 일찍 누르면 피해만 줄어요. 한 주먹에 한 번만 시도할 수 있습니다.</p><small>막기 버튼 · Space · 마우스 오른쪽 · 패드 LB</small></div></div>
        <div>${icon('fist',23)}<div><b>황금색 가면에 세 번 반격</b><p>열린 틈에 공격을 세 번 누르세요. 영웅이 한 대씩 때리고 세 번째에 연합기가 나갑니다. 영웅의 얼굴을 눌러 타격 순서를 정해도 돼요.</p><small>공격 버튼 · 가면 터치 · J · 클릭 · 패드 A</small></div></div>
        <div>${icon('bolt',23)}<div><b>엇박자와 연속 공격</b><p>무거운 주먹은 늦게 들어옵니다. 2연타가 보이면 주먹 두 개를 따로 막으세요. 닿기 직전에 튕겨 내면 완벽 패링으로 반격이 23% 강해집니다.</p><small>영웅 지정 1 2 3 · 패드 X Y B · 일시 정지 P / Esc</small></div></div>
      </div>
      <p class="raid-lead"><b>마지막 한 방</b>　세 번째 공격은 바로 누르거나 길게 눌러 힘을 모으세요. 금색 구간에서 떼면 마지막 타격 피해가 1.7배입니다.</p>
      <section class="book-guide"><h3>영웅의 힘을 더하는 법</h3>
        <div>${icon('sparkle',23)}<div><b>영웅 기술로 진 연합기 완성</b><p>반격 중 왼쪽 버튼이 다음 영웅의 기술로 바뀝니다. 반격 한 번에 한 명만 선택할 수 있어요. 안내에 맞춰 성공한 뒤 3타를 완성하세요. 실패해도 기본 공격은 나갑니다.</p><small>기술 버튼 · Space · 우클릭 · 패드 LB</small></div></div>
        <div>${icon('shuffle',23)}<div><b>필살기 전환</b><p>각성전과 보스 도전에서 기력이 가득 차면 첫 반격을 하기 전에 초상화를 누르세요. 시전 중 같은 초상화나 왼쪽 전환 버튼을 한 번 더 누르면 다른 필살기를 씁니다.</p><small>초상화 두 번 · 숫자키 두 번 · 필살기 시전 중 Space</small></div></div>
      </section>
      <p class="raid-note">주먹이 닿기 직전 0.14초에 막으면 완벽 패링입니다. 한 대도 맞지 않고 8초 이상 남기면 S등급이에요.</p>`;
  }
  function trainingSummary(){
    return `<div class="pause-crew">${this.team.map(i=>art('person-'+i*3)).join('')}</div>
      <p class="raid-conclusion"><b>${this.combo.name}</b> ${this.stats.charged?'강타':'연합기'} 성공!</p>
      <p class="training-note">실전에서는 시간이 멈추지 않아요. 원이 겹칠 때 한 번 막고, 황금빛이 꺼지기 전에 세 번 때리세요.</p>
      <button class="primary wide" data-raid="start">${icon('play',18)}60초 실전 시작</button>
      <div class="raid-row"><button class="secondary" data-raid="drill">${icon('time',17)} 8번 막기</button>
      <button class="secondary" data-raid="powerLesson">${icon('fist',17)} 강타 연습</button></div>
      <div class="raid-row"><button class="secondary" data-raid="backLobby">팀 변경</button><button class="secondary" data-raid="practice">다시 연습</button></div>`;
  }
  function hint(s){
    if(!s.stats.parries)return '주먹이 다가올 때 기다렸다가 ‘지금 막기’가 뜨면 한 번만 누르세요.';
    if(!s.stats.links)return '튕겨 낸 뒤 공격 버튼을 세 번 눌러야 연합기가 발동해요.';
    if(s.stats.blocked>=3)return '일찍 막으면 피해를 입어요. 청록색 불빛에 맞춰 막으세요.';
    if(s.phase===2)return '2연타는 두 주먹을 따로 막고 마지막에 반격하세요.';
    return '막는 타이밍이 어렵다면 라힘을 팀에 넣어 보세요.';
  }
  function create(root,s,iconControl,hasPad){
    if(s.drill&&!s.eclipse)return parryCoach.create(root,s,iconControl,hasPad);
    const find=name=>root.querySelector(name);
    const playback=root.dataset.mode==='playback';
    find('.raid-ui').innerHTML=`<div class="raid-hud fist-hud" tabindex="-1">
      <div class="enemy-line">
        <div class="time-box" aria-label="${s.quick?'반격 시간':s.practice?'패링 연습':'남은 시간'}">${s.practice?'':icon('time',18)}<b id="duel-clock">${s.quick?'도전':s.practice?'연습':'60'}</b></div>
        <div class="enemy-vital">
          <div><h1>${s.hunt?.name||s.foe?.name||'검표관 베른'}</h1><span id="phase-label">1단계</span><b id="enemy-value"></b></div>
          <div class="enemy-track" role="meter" aria-label="${s.hunt?.name||s.foe?.name||'베른'} 체력" aria-valuemin="0" aria-valuemax="100"><i></i><b></b></div>
          <em class="foe-voice" hidden></em>
        </div>
        ${iconControl('pause','pause','일시 정지 (Esc)')}
      </div>
      ${s.rival?`<div class="rival-line">${icon('swords',14)} 목표 ${integer(s.rival.points)}점</div>`:''}
      <div class="arena-hit" data-punch="-1" aria-hidden="true"></div>
      <div class="chain-medal"><b></b><span>연속 패링</span></div>
      <div class="fight-signal" role="status"><small></small><strong></strong><span></span>
        <aside class="power-track" hidden><b></b></aside><div><i></i></div></div>
      <div class="fight-tray">
        <div class="your-hp"><span>팀 HP</span><i><b></b></i><strong>100</strong><em></em></div>
        <div class="fight-controls">
          <button class="palm guard-key" data-block aria-label="막기 · 스페이스 또는 오른쪽 클릭">
            ${icon('guard',32)}<b>막기</b><kbd>Space</kbd>
          </button>
          <div class="fist-team" role="group" aria-label="영웅별 공격">
            ${s.team.map((id,index)=>{
              const hero=heroes[id];
              return `<button data-punch="${index}" style="--hero:${hero.color}" title="${hero.hint}" aria-label="${hero.name} 공격 ${index+1}번">${art('person-'+id*3)}
               <small>${hero.name}</small><kbd>${index+1}</kbd><i>${icon('check',21)}</i></button>`;
            }).join('')}
          </div>
          <button class="palm strike-key" data-punch="-1" aria-label="공격 · J 또는 왼쪽 클릭">
            ${icon('fist',34)}<b>공격</b><kbd>J</kbd>
          </button>
        </div>
        <div class="fist-help"><span>우클릭으로 막기</span><b>${s.combo.name}</b><span>좌클릭으로 공격</span></div>
      </div>
    </div>`;
    root.classList.toggle('sparring',s.practice);
    const live=find('.fist-hud'),goal=find('.rival-line');
    const clock=find('#duel-clock'),stage=find('#phase-label'),enemy=find('#enemy-value'),meter=find('.enemy-track');
    const bar=meter.querySelector('b'),lag=meter.querySelector('i');
    const call=find('.fight-signal'),small=call.querySelector('small'),main=call.querySelector('strong'),caption=call.querySelector('span'),meterBar=call.querySelector('i');
    const hp=find('.your-hp strong'),health=find('.your-hp i b'),shield=find('.your-hp em');
    const streak=find('.chain-medal'),streakCount=streak.querySelector('b');
    const guard=find('.guard-key'),hit=find('.strike-key'),cards=[...root.querySelectorAll('.fist-team button')];
    const footer=find('.fist-help b');
    const track=find('.power-track'),cursor=track.querySelector('b');
    const variant=s.eclipse?eclipseHud.create({s,find,live,cards,guard,hit,stage,footer,call,tell,put,playback}):null;
    const relics=heroHud.create({s,find,live,call,guard,hit,tell,put,playback,footer});
    track.style.setProperty('--from',R.chargeStart*100+'%');
    track.style.setProperty('--to',R.chargeEnd*100+'%');
    const gearCue=s.mods?growthUI.effect(live,s):null;
    let result='',retryHint='';
    let recent='',until=0,last=0,precision=false,dmg=0,lastHit='',pad=hasPad;
    function padState(on){
      pad=on;
      put(guard.querySelector('kbd'),on?'LB':'Space');put(hit.querySelector('kbd'),on?'A':'J');
      cards.forEach((b,i)=>put(b.querySelector('kbd'),on?['X','Y','B'][i]:i+1));
      put(find('.fist-help span'),on?'LB 버튼으로 막기':'우클릭으로 막기');
      put(find('.fist-help span:last-child'),on?'A 버튼으로 공격':'좌클릭으로 공격');
    }
    padState(hasPad);
    function tell(type,note,title,sub='',progress=0){
      const change=type+'-'+title;
      if(last!==change){call.dataset.tone=type;last=change;}
      put(small,note);put(main,title);put(caption,sub);
      meterBar.style.transform=`scaleX(${Math.min(1,Math.max(0,progress)).toFixed(3)})`;
      call.classList.toggle('bar-on',progress>0);
    }
    function onEvent(e){
      variant?.event(e);
      if(e.type==='hurt'||e.type==='closed'||e.type==='defended'||e.type==='raise'||e.type==='phase'){
        recent=e.type==='hurt'&&e.guarded?'early':e.type;until=s.time+(recent==='phase'?s.reserve?1.91:1.33:e.type==='defended'?.27:.76);
      }
      if(['parry','dodge','clash'].includes(e.type)){precision=e.perfect;dmg=0;recent='';}
      if(e.type==='wind')retryHint='';
      if(e.type==='tryPower')retryHint=e.early?'너무 일러요 · 금색에서 떼세요':'너무 늦었어요 · 조금 더 빨리 떼세요';
      if(e.type==='punch'){
        dmg+=e.value;
        const h=heroes[e.hero];
        lastHit=`${h.name} · ${e.armored?'갑옷 방어':e.overflow?'초과 전환 +'+e.overflow:h.skill}  ${integer(e.value)}`;
        call.style.setProperty('--last-color',h.color);
        hit.classList.remove('pop-hit');
        void hit.offsetWidth;hit.classList.add('pop-hit');
      }
      if(e.type==='link'){recent='link';result=e.charged?'강타 ×'+s.chargeFactor:'3 HIT';until=s.time+.83;}
    }
    function update(){
      gearCue?.();
      if(s.wind&&!s.wind.solar)track.style.setProperty('--to',R.chargeLimit(s)*100+'%');
      const remain=R.roundTime-s.time;
      live.classList.toggle('win-shot',s.outcome==='win');
      if(s.quick&&s.signalFrame!=null)put(clock,Math.min(99.99,(s.frame-s.signalFrame)/R.hz).toFixed(2));
      if(!s.practice){
        put(clock,remain<9.99?remain.toFixed(1):Math.ceil(remain));
        clock.parentNode.classList.toggle('hurry',remain<=10);
      }
      if(s.memory){
        const m=s.memory,t=m.route?m:chronicle.tales[m.id];
        put(find('.enemy-vital h1'),t.goal);put(stage,m.route?'의뢰':'기억 전투');put(enemy,`${m.count} / ${m.need}`);
        if(m.route){
          const echo=find('.foe-voice'),on=m.count>0&&!s.outcome;
          if(on!==!echo.hidden){echo.hidden=!on;put(echo,m.echo);}
        }
        bar.style.transform=lag.style.transform=`scaleX(${m.count/m.need})`;
        meter.setAttribute('aria-valuenow',Math.round(100*m.count/m.need));
        meter.setAttribute('aria-label',t.goal);
      }else{
        const enemyRatio=s.boss/s.level.hp;
        if(bar.dataset.hp!==String(s.boss)){
          put(enemy,integer(s.boss));
          bar.dataset.hp=s.boss;
          bar.style.transform=lag.style.transform=`scaleX(${enemyRatio})`;
          meter.setAttribute('aria-valuenow',Math.ceil(enemyRatio*100));
        }
        if(s.kind==='arcLesson'){
          put(find('.enemy-vital h1'),chronicleUI.title(s.arcLesson,1));
          put(stage,'스킬 연습');
        }else if(!variant)put(stage,s.kind==='rush'?`${s.round+1}/3 연전`:s.phase===2?'폭주':s.foe?.tag||'1단계');
      }
      stage.classList.toggle('rage',s.phase===2);
      put(hp,s.hp);put(shield,s.shield?'+'+s.shield:'');
      health.style.transform=`scaleX(${s.hp/100})`;
      health.parentNode.classList.toggle('low',s.hp<32);
      if(streak.hidden!==(s.streak<2))streak.hidden=s.streak<2;
      put(streakCount,'×'+s.streak);
      const a=s.attack,open=s.flow==='open',can=R.canGuard(s);
      // Keep opponent scores out of the strike, cut-in and damage lanes.
      if(goal){
        const hidden=!!s.outcome||!(s.flow==='ready'||s.flow==='swing'&&s.left>a.window+.31);
        if(goal.hidden!==hidden)goal.hidden=hidden;
      }
      const near=s.flow==='swing'&&a.guarded;
      const used=open||s.flow==='technique'||s.flow==='union'||s.flow==='recover'&&s.slots.length===3;
      const next=s.team.findIndex((_,i)=>!s.slots.includes(i)&&!s.buffer.includes(i));
      live.classList.toggle('vulnerable',open);live.classList.toggle('can-parry',can);
      guard.classList.toggle('holding',s.held||s.guardTimer>0);
      hit.classList.toggle('strike-ready',open);
      cards.forEach((el,i)=>{
        el.classList.toggle('used',used&&s.slots.includes(i));
        el.classList.toggle('next',open&&next===i);
      });
      const charging=!!s.wind&&!s.wind.solar&&s.wind.age>.06,primed=R.chargeReady(s);
      if(track.hidden===charging)track.hidden=!charging;
      hit.classList.toggle('powered',primed);
      call.classList.toggle('primed',primed);
      if(charging)cursor.style.left=Math.min(100,s.wind.age*100)+'%';
      if(!variant&&s.flow!=='technique'||charging)put(hit.querySelector('b'),primed?'떼기':charging?'모으기':'공격');
      call.classList.toggle('last-strike',!s.outcome&&open&&!charging&&s.slots.length>0);
      const summary=open?`${s.slots.length} / 3　·　${s.combo.name}`:`${s.combo.name}　·　${s.stats.links}회`;
      const announced=variant?.update(pad,charging,recent,until);
      if(relics.update(pad,summary)||announced)return;
      if(s.outcome){
        if(s.outcome==='win')tell('gold',s.memory?.route?'오늘의 의뢰':s.memory?'기억 전투':'K.O.',s.memory?'목표 달성!':'가면 파괴!');
        else if(s.kind==='arcLesson'){
          const name=chronicleUI.title(s.arcLesson,1);
          tell('gold',name,s.arcUsed?.has(name)?'스킬 발동!':'다시 도전!');
        }else if(s.outcome==='trained')tell('gold',result,s.stats.charged?'강타 성공!':'연합기 성공!');
        else tell('danger','',s.outcome==='timeout'?'시간 종료':'쓰러졌다');
      }else if(s.memory&&s.flow==='ready'){
        const t=s.memory.route?s.memory:chronicle.tales[s.memory.id];
        tell('wait',t.scene,t.goal+' '+t.need+'회','두 원이 겹치면 막기');
      }else if(charging){
        const late=s.wind.age>R.chargeLimit(s);
        const guide=primed?'강타 · 피해 ×'+s.chargeFactor:late?s.powerLesson?'손을 떼고 다시 모으세요':'지금 떼면 일반 타격':'금색 구간에서 손을 떼세요';
        tell(late?'warn':'gold',s.combo.name,primed?playback?'강타 구간':'지금 떼세요!':late?'금색을 지났어요':'힘 모으는 중',
          playback?`누른 시간 ${Math.round(s.wind.age*1000)}ms`:guide,s.left/s.span);
      }else if(open){
        const remaining=3-s.slots.length-s.buffer.length;
        const title=remaining?'공격 '+remaining+'번!':'연합기!';
        const method=pad?'A 버튼으로 공격':matchMedia('(pointer:coarse)').matches?s.hunt?'보스나 공격 버튼을 누르세요':'가면이나 공격 버튼을 누르세요':'좌클릭 또는 J';
        const note=variant?variant.counterText():precision?`완벽 패링  ·  피해 +${s.perfectBonus}%`:s.practice?'패링 성공':`패링 성공 · ${parryCoach.distance(s.timings.at(-1))}`;
        const power=remaining===1&&s.left>R.chargeStart+.1;
        const lastTitle=power&&(s.powerLesson||s.memory?.id===5&&!s.memory.route)?'공격을 꾹 누르세요':title;
        const hint=power?(retryHint||'길게 눌렀다 떼면 강타'):s.slots.length?lastHit:method;
        if(playback)tell('gold',note,`반격 ${s.slots.length} / 3`,lastHit||s.combo.name,s.left/s.span);
        else if(s.kind==='arcLesson')tell('gold',chronicleUI.tip(s.arcLesson),lastTitle,power&&s.powerLesson?hint:method,s.left/s.span);
        else tell('gold',note,lastTitle,relics.hint(pad,hint,remaining),s.left/s.span);
      }else if(can){
        const method=pad?'LB 버튼으로 막기':matchMedia('(pointer:coarse)').matches?'왼쪽 막기 버튼 터치':'Space 또는 우클릭';
        const timing=playback?`충돌까지 ${Math.round(s.left*1000)}ms`:s.practice||a.first?method:'';
        tell('mint',s.arcLesson===3?'완벽 패링 구간':a.num>1?`${a.step} / ${a.num} 연속 공격`:'두 원이 겹쳤다',playback?'패링 구간':'지금 막기!',timing,s.left/a.window);
      }else if(near||s.time<until&&recent==='early'){
        tell('warn','일반 방어','조금 빨랐어요','다음엔 원이 겹칠 때 막기');
      }else if(s.flow==='rebound'){
        tell('warn',recent==='hurt'?'피격':a.num+'연타',a.num-a.step===2?'두 번 더!':'한 번 더!', '반대쪽 주먹을 기다리세요');
      }else if(s.time<until&&recent==='hurt'){
        tell('danger','피격','주먹을 놓쳤어요','불이 들어올 때 막기');
      }else if(s.time<until&&recent==='phase'){
        if(s.reserve)tell('gold','후발대 합류','영웅 교대',s.team.map(n=>heroes[n].name).join(' · '));
        else if(s.foe?.id<6)tell('danger',heroes[s.foe.id].name+'  ·  2단계',s.foe.name+' 폭주',storyScript.scripts[s.foe.id].phase);
        else tell('danger','2단계',s.foe?s.foe.name+' 폭주':'베른 폭주',s.foe&&s.foe.id<6?s.foe.tag:'2연타는 두 번 막기');
      }else if(s.time<until&&recent==='link'){
        tell('gold',result+'  ·  '+integer(dmg)+' 피해',s.combo.name,
          s.chapter&&s.stats.links===1?storyScript.scripts[s.foe.id].counter:'');
      }else if(s.time<until&&recent==='closed'){
        tell('warn','반격 종료','틈이 닫혔어요');
      }else if(s.time<until&&recent==='defended'){
        tell('warn','방어에 막힘','먼저 튕겨 내세요');
      }else if(s.flow==='swing'&&a.frozen){
        tell('gold','시간 정지','기다리세요','다시 움직인 뒤 막기');
      }else if(s.flow==='swing'&&a.fake){
        tell('warn','보랏빛 잔상','속임수!','반대쪽 주먹을 보세요');
      }else if(s.flow==='swing'&&a.num===3){
        tell('warn',a.step+' / 3 연속 공격',a.step===3?'늦게 와요!':'3연타 준비',s.held?'막기에서 손을 떼세요':'');
      }else if(s.flow==='swing'&&a.num===2){
        tell('warn','두 주먹을 따로 막으세요',a.step===1?'2연타 준비':'두 번째 주먹',s.held?'막기에서 손을 떼세요':'');
      }else if(s.flow==='swing'&&a.kind==='heavy'){
        tell('warn','늦게 오는 주먹','기다리세요',s.held?'막기에서 손을 떼세요':'');
      }else{
        tell('wait',s.quick?'청록색부터 기록 시작':s.practice?'연습  ·  원이 겹치면 시간이 멈춰요':s.turn<2?'주먹의 원을 보세요':'',
          s.held?'손을 떼세요':s.turn<2?'원이 겹칠 때 막기':'준비');
      }
    }
    function sync(){
      variant?.sync();
      result=retryHint=recent=lastHit='';until=last=dmg=0;
      precision=s.critical;
      call.classList.remove('last-strike');
      cards.forEach((el,i)=>{
        const h=heroes[s.team[i]];
        el.style.setProperty('--hero',h.color);
        el.title=h.hint;el.setAttribute('aria-label',h.name+' 공격 '+(i+1)+'번');
        el.querySelector('img').src=artURL('person-'+h.id*3);
        put(el.querySelector('small'),h.name);
      });
      if(s.outcome&&s.outcome==='win')result='K.O.';
    }
    return {update,onEvent,padState,sync};
  }
  return {create,guide,hint,trainingSummary};
})();
