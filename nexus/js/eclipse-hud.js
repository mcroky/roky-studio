'use strict';
// Signals always name the move, side and binding, even with flashes disabled.
const eclipseHud=(()=>{
  const P=parryCore;
  const move={P:'막기',C:'끊기',D:'회피'};
  const response={parry:'패링',dodge:'회피',clash:'끊기'};
  const fmt=n=>n.toLocaleString('ko-KR');
  function guide(train,disabled){
    return `<section class="eclipse-guide"><h3>각성전 <em>검은 태양</em></h3>
      <p>원이 닿고 <b>‘지금’</b>이 뜰 때 대응하세요. 성공하면 <b>공격을 세 번</b> 눌러 반격하세요.</p>
      <div><b>청록 · 막기</b> Space, 우클릭, 패드 LB</div>
      <div><b>빨강 · 회피</b> 화살표 쪽으로 A / D, 방향키, 화면 쓸기 또는 회피 버튼</div>
      <div><b>보라 · 끊기</b> J, 클릭, 패드 A로 연타 차단. 막으면 뒤에 오는 주먹까지 따로 막아야 해요.</div>
      <p><b>필살기 100%</b>　반격 첫 타 전에 초상화 하나를 누르세요. 숫자 1·2·3, 패드 X·Y·B도 됩니다. 공격부터 누르면 다음 기회까지 저장돼요.</p>
      <p><b>가면 균열 100%</b>　연합기, 강타, 완벽 대응으로 채우세요. 가면이 깨지면 공격을 연타하고 마지막 금빛에 막기 버튼으로 한 방!</p>
      <p><b>초과 전환</b>　반격 세 번에서 최대치를 넘긴 회복·보호막 1당 피해 10을 더합니다.</p>
      ${train?`<div class="raid-row"><button class="secondary" data-raid="playReplay" data-id="-2">${icon('play',16)} 시범 32.4초</button>
        <button class="primary" data-raid="eclipseLab" ${disabled?'disabled':''}>${icon('bolt',16)} 대응 훈련</button></div>
        <small>시범전은 자동 입력으로 녹화했습니다. 재생 중에도 바로 도전할 수 있어요.</small>
        <aside class="replay-error" role="status"></aside>`:''}
      </section><h3>기본 조작</h3>`;
  }
  function stats(s){
    const v=s.stats;
    return `<div class="eclipse-stats">${[['회피',v.dodges],['끊기',v.counters],['필살기',v.arts],['최다 난타',v.longest],['마무리',v.smashes+'/'+v.breaks]].map(([key,n])=>`<span>${key}<b>${n}</b></span>`).join('')}</div>`;
  }
  function hint(s){
    const miss=s.timings.find(t=>!duelReplay.success(t.result));
    if(s.hunt)return huntHud.hint(s,miss);
    if(miss?.tech==='dodge')return '빨간 주먹은 막을 수 없어요. ‘지금’이 뜨면 화살표 방향의 회피 버튼을 누르세요.';
    if(miss?.tech==='clash')return '보라색 원이 겹치는 순간 공격을 한 번 누르면 뒤에 오는 연타까지 끊습니다.';
    if(!s.stats.smashes&&s.stats.breaks)return '난타가 끝나면 금빛이 날 때 막기 버튼으로 마무리해 보세요.';
    if(!s.stats.arts&&s.stats.links>=3)return '필살기가 차면 반격 전에 영웅의 얼굴을 누르세요. 필살기 뒤에도 세 번 때릴 수 있어요.';
    if(s.outcome==='timeout')return '세 번째 타격을 길게 눌렀다가 금색에서 떼세요. 가면이 더 빨리 깨집니다.';
    if(s.drill)return miss?'청록 주먹의 두 원이 겹치면 막기를 한 번 누르세요.':'세 가지 대응 성공! 실전에서는 이어서 세 번 반격해 보세요.';
    return '청록은 막기, 빨강은 회피, 보라는 공격! ‘지금’이 뜨면 한 번 누르세요.';
  }
  function create({s,find,live,cards,guard,hit,stage,footer,call,tell,put,playback}){
    live.classList.add('eclipse-hud');
    if(s.hunt)live.classList.add('hunt-hud');
    if(s.drill)live.classList.add('eclipse-lab');
    const slip=(dir,letter,name)=>`<button class="lean" data-lean="${dir}" aria-label="${name} 회피 · ${letter}">
      ${icon('right',20)} <span>${name} 회피</span><kbd>${letter}</kbd></button>`;
    find('.chain-medal span').textContent='연속 대응';
    find('.enemy-vital').insertAdjacentHTML('beforeend',`<div class="crack-gauge"><span>가면 균열</span><div><i></i></div><strong>0%</strong></div>`);
    find('.fight-tray').insertAdjacentHTML('afterbegin',`<div class="eclipse-row">
      ${slip('left','A','왼쪽')}
      <div class="art-meter"><div><span>필살기</span><b>0%</b></div><i><b></b></i></div>
      ${slip('right','D','오른쪽')}</div>`);
    live.insertAdjacentHTML('beforeend','<div class="move-order"></div>');
    const lean=[find('[data-lean=left]'),find('[data-lean=right]')];
    const health=find('.enemy-vital h1'),armor=find('.crack-gauge i'),cracks=find('.crack-gauge strong');
    const energy=find('.art-meter i b'),charge=find('.art-meter div b'),meter=find('.art-meter span');
    const button=hit.querySelector('b'),block=guard.querySelector('b'),order=find('.move-order');
    const icons=cards.map(button=>button.querySelector('small'));
    const touch=()=>matchMedia('(pointer:coarse)').matches||innerWidth<710;
    let oldCode='',oldMode='',feedback='',until=0;
    function event(e){
      if(['flurry','clash','slam'].includes(e.type)){
        const el=e.type==='slam'?guard:hit;
        el.classList.remove('pop-hit');void el.offsetWidth;el.classList.add('pop-hit');
      }
      if(e.type==='hurt'||e.type==='dodge'||e.type==='clash'||e.type==='parry'){
        feedback=e.type==='hurt'?e.guarded?'일반 방어':!e.value?'피해 흡수':'피격 −'+e.value:response[e.type]+' 성공';
        until=s.time+.72;
      }
      if(e.type==='signature'||e.tech&&s.hunt&&['parry','clash'].includes(e.type)){
        feedback=huntHud.reply[e.tech]+' 성공';until=s.time+.72;
      }
    }
    function counterText(){
      const x=s.eclipse;
      if(s.hunt){
        const label=huntHud.counter(s);
        if(label)return label;
      }
      const name=response[x.special]||'반격';
      if(x.cast>=0)return heroCore.art(s).name+' · '+x.castDamage+' 피해';
      if(s.arsenal.lab)return '영웅 연습 · 필살기 100%';
      if(s.critical)return `완벽 ${name} · 피해 +${s.perfectBonus}%`;
      if(x.special==='clash')return '공격 차단 · 320 피해';
      if(x.special==='dodge')return '회피 성공 · 첫 타 +170';
      return '패링 성공 · '+parryCoach.distance(s.timings.at(-1));
    }
    function update(pad,charging,recent,expires){
      const x=s.eclipse,a=s.attack,f=s.flow,wind=f==='swing',ready=P.inWindow(s),open=f==='open';
      const slip=wind&&a.tech==='dodge',cut=wind&&a.tech==='clash'&&!a.jammed&&!a.guarded;
      const special=open&&x.energy===100&&!s.slots.length,rapid=f==='barrage',slam=f==='smash';
      const clock=s.left/s.span,liveMove=ready&&s.strikeLock<=0&&!a.failed&&!s.held;
      const run=wind||f==='rebound';
      const target=slip?(a.side===1?0:1):-1;
      const current=run?a.step-(wind?1:0):0;
      const orderID=run&&a.num>1?a.code+current+(s.hunt?f:''):'';
      if(oldCode!==orderID){
        oldCode=orderID;
        order.innerHTML=orderID?[...a.code].map((code,i)=>{
          const [symbol,label]=s.hunt?huntHud.order(s,code,i,current):[code,move[code]];
          return `<span data-code="${symbol}" class="${i===current?'now':i<current?'over':''}">${label}</span>`;
        }).join(''):'';
      }
      put(health,s.hunt?s.hunt.name:s.drill?'대응 훈련':s.phase===2?'검은 태양 베른':'검표관 베른');
      put(stage,s.drill?`${s.timings.length} / ${s.drillTotal}`:s.phase===2?'각성':'1단계');
      const broken=f==='shatter'||rapid||slam;
      const gauge=broken?100:x.cracks;
      armor.style.transform=`scaleX(${gauge/100})`;put(cracks,gauge+'%');
      put(find('.crack-gauge span'),s.hunt?broken?'방어 파괴':'방어 균열':broken?'가면 파괴':'가면 균열');
      energy.style.transform=`scaleX(${x.energy/100})`;
      put(charge,s.drill?s.timings.length+' / '+s.drillTotal:x.energy===100?'준비':x.energy+'%');
      const boost=x.mirror?'반사 ×'+x.mirror:x.veil?'무적 ×1':x.slow?'감속 ×'+x.slow:x.echo?'잔향':'';
      put(meter,s.drill?'대응 훈련':special?'필살기 선택':boost||'필살기');
      live.classList.toggle('energy-full',x.energy===100);
      live.classList.toggle('cast-ready',special);
      live.classList.toggle('clash-ready',cut&&liveMove);
      live.classList.toggle('rush-ready',rapid);
      live.classList.toggle('aim-ready',slam&&s.hitCue);
      live.classList.toggle('red-threat',slip);
      live.classList.toggle('violet-threat',cut);
      live.classList.toggle('casting',f==='cast'&&!s.outcome);
      live.classList.toggle('awakening',f==='transform');
      if(f==='cast'&&live.dataset.artist!==String(x.cast)){
        live.dataset.artist=x.cast;
        live.style.setProperty('--signature',P.heroes[x.cast].color);
      }
      const huntMove=s.hunt&&wind?a.tech:'';
      if(s.hunt&&live.dataset.threat!==huntMove)live.dataset.threat=huntMove;
      if(!charging&&f!=='technique')put(button,huntMove==='sun'?P.chargeReady(s)?'떼기':'모으기':cut?'끊기':rapid||huntMove==='snare'?'연타':'공격');
      if(!heroCore.available(s)&&!(f==='cast'&&!s.arsenal.branch)&&!(f==='technique'&&s.arsenal.trial?.id===3))put(block,slam?'마무리':huntMove==='brace'?'버티기':'막기');
      const verb=button.textContent,action=verb+' · J 또는 왼쪽 클릭';
      if(f!=='technique'&&hit.getAttribute('aria-label')!==action){
        hit.dataset.verb=verb;
        hit.setAttribute('aria-label',action);
      }
      if(guard.dataset.verb!==block.textContent){
        guard.dataset.verb=block.textContent;
        guard.setAttribute('aria-label',block.textContent+' · 스페이스 또는 오른쪽 클릭');
      }
      if(s.drill)put(footer,s.hunt?s.hunt.tag+' · '+s.pattern.name:'청록 막기 · 빨강 회피 · 보라 끊기');
      lean.forEach((b,i)=>{
        b.classList.toggle('target',target===i);
        b.classList.toggle('now',target===i&&liveMove);
        put(b.querySelector('kbd'),pad?i?'→':'←':i?'D':'A');
      });
      const switchId=f==='cast'&&!s.arsenal.branch&&!s.outcome&&!playback?x.cast:-1;
      const mode=String(special)+switchId+s.team.join('');
      if(mode!==oldMode){
        oldMode=mode;
        cards.forEach((b,i)=>{
          const id=s.team[i],h=P.heroes[id],switchable=switchId===id;
          const art=switchable?heroCore.variants[id]:eclipseArts[id];
          b.classList.toggle('can-switch',switchable);
          put(icons[i],switchable?'전환':special?art.short:h.name);
          b.title=special||switchable?art.name+' · '+art.desc:h.hint;
          b.setAttribute('aria-label',h.name+' '+(switchable?'전환 · '+b.title:special?b.title:'공격')+' '+(i+1)+'번');
        });
      }
      if(s.outcome==='win')return showWin();
      if(charging||s.outcome&&!s.drill)return false;
      const show=(...args)=>{tell(...args);return true;};
      const warning=s.time<x.until?x.notice:'';
      if(s.drill&&s.outcome)return show('gold','훈련 종료',s.timings.filter(r=>duelReplay.success(r.result)).length+'번 성공!');
      if(s.hunt&&huntHud.announce(s,pad,touch(),playback,show,warning))return true;
      if(f==='transform')return show('eclipse','검표관 베른 · 최종 형태','검은 태양','연속 공격의 순서를 보세요',1-clock);
      if(f==='shatter')return show('gold',s.hunt?'방어 균열 100%':'가면 균열 100%',s.hunt?'방어 파괴!':'가면 파괴!','공격 연타 준비');
      if(rapid)return show('gold',(s.hunt?'방어 파괴 · ':'가면 파괴 · ')+fmt(x.damage)+' 피해',x.chain+' HIT',playback?'난타 중':pad?'A 버튼 연타!':touch()?'공격을 연타하세요!':'J 또는 클릭 연타!',clock);
      if(slam){
        const bind=pad?'LB':touch()?'왼쪽 버튼':'Space';
        return show(s.hitCue?'gold':'wait',x.chain+' HIT · 마무리',s.hitCue?playback?'마무리 구간':'지금 한 방!':'금빛을 기다려요',
          warning||(!playback?bind+'로 마무리':'마지막 일격'),clock);
      }
      if(f==='settle')return show(x.finisher?'gold':'warn',x.chain+' HIT · '+fmt(x.damage)+' 피해',x.finisher?'마무리 성공!':'난타 종료');
      if(f==='cast')return false;
      if(special&&!playback&&!s.arsenal.lab)return show('eclipse',counterText(),'필살기 선택!',
        (pad?'X · Y · B':touch()?'초상화 터치':'1 · 2 · 3')+'  /  한 번 더 눌러 전환',clock);
      if(open)return false;
      if(s.drill&&(f==='recover'||f==='review')&&s.time<until)return show(s.timings.at(-1)?.result==='miss'?'danger':'mint','대응 훈련',feedback);
      if(slip){
        const dir=target?'오른쪽':'왼쪽',arrow=target?'→':'←';
        const key=pad?'방향키 '+arrow:touch()?dir+'으로 쓸기':(target?'D':'A')+' 또는 '+arrow;
        if(a.failed)return show('danger','방향이 반대예요',dir+'으로!',key);
        const title=liveMove?playback?dir+' 회피 구간':'지금 '+dir+'!':dir+' 회피 준비';
        return show('slip',warning||(s.hunt?a.name:'방어 불가')+' · '+arrow+' '+arrow+' '+arrow,title,s.held?'막기에서 손을 떼세요':key,ready?s.left/a.window:0);
      }
      if(cut){
        const key=pad?'A 버튼':touch()?'공격 버튼':'J 또는 좌클릭';
        return show('eclipse',s.hunt?a.name:s.drill?'주먹으로 끊기':a.num>a.step?'끊으면 남은 연타 취소':'먼저 때리세요',
          liveMove?playback?'끊기 구간':'지금 끊기!':'끊기 준비',s.held?'막기에서 손을 떼세요':key,ready?s.left/a.window:0);
      }
      if(wind&&a.jammed&&!s.drill&&!a.guarded)return show('mint','끊기 실패 · 막기 가능',P.canGuard(s)?'지금 막기!':'막기 준비',pad?'LB':touch()?'막기 버튼':'Space 또는 우클릭');
      if(wind&&a.jammed&&s.drill)return show('warn','끊기 실패','너무 일러요','다음엔 보라색 원을 기다리세요');
      if(wind&&!a.guarded){
        const key=pad?'LB 버튼':touch()?'막기 버튼':'Space 또는 우클릭';
        return show(P.canGuard(s)?'mint':'wait',s.hunt?a.name:a.num>1?`${a.step} / ${a.num} · 연속 공격`:'두 원이 겹칠 때',
          P.canGuard(s)?playback?'패링 구간':'지금 막기!':s.held?'손을 떼세요':'막기 준비',key,ready?s.left/a.window:0);
      }
      if(f==='rebound'){
        const next=s.hunt?huntHud.order(s,a.code[a.step],a.step,a.step)[1]:move[a.code[a.step]];
        return show('wait',s.time<until?feedback:'연속 공격',next==='?'?'다음을 보세요':'다음은 '+next+'!');
      }
      if(f==='recover'&&recent==='hurt'&&s.time<expires){
        const tip=s.hunt&&huntHud.describe(s.timings.at(-1))||(a?.tech==='dodge'?'화살표 쪽으로 피하세요':a?.tech==='clash'?'보라색에는 공격 버튼':'청록색에 한 번만 막기');
        return show('danger',tip,feedback||'피격');
      }
      return false;
    }
    function showWin(){
      tell('gold','K.O.',s.hunt?s.hunt.short+' 격파!':'검은 태양 격파!');
      return true;
    }
    function sync(){oldMode=feedback='';until=0;}
    return {update,counterText,event,sync};
  }
  return {create,guide,hint,stats};
})();
