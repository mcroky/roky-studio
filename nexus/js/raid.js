'use strict';
function createRaidGame(fist){
  const R=fist?parryCore:raidCore;
  const T=raidTickets;
  const {heroes,levels}=R;
  const STORE=fist?'nexus.parry.v1':'nexus.duel.v1';
  const number=n=>Math.round(n).toLocaleString('ko-KR');
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  const day=()=>puzzle.today();
  const featured=()=>((day()%6)+6)%6;
  function titleFor(s){
    if(s.kind==='arcLesson')return '개인편 스킬 연습';
    if(s.memory)return s.outcome==='win'?'기억을 되찾았습니다':'기억 전투 · 미완료';
    if(s.school)return '전투 훈련 완료';
    if(s.quick)return '반격 챌린지';
    if(s.arsenal?.lab)return '영웅 연습 결과';
    if(s.hunt&&s.drill)return s.hunt.short+' 패턴 연습';
    if(s.drill)return s.eclipse?'각성전 훈련 결과':'타이밍 훈련 결과';
    if(s.outcome==='trained')return '연습 성공';
    if(s.outcome==='timeout')return '시간 종료';
    if(s.outcome!=='win')return '작전 실패';
    if(s.kind==='rush')return s.round===2?'연전 완주':(s.round+1)+'전 승리';
    if(s.kind==='story')return s.foe.id===6?'세계 원정 완주':'수문장 격파';
    if(s.hunt)return s.hunt.short+' 격파';
    if(s.eclipse)return '검은 태양 격파';
    return '가면 파괴';
  }
  const validCount=n=>Number.isSafeInteger(n)&&n>=0?n:0;
  function read(){
    let v={},other={};
    try{
      v=JSON.parse(localStorage.getItem(STORE))||{};
      other=JSON.parse(localStorage.getItem(fist?'nexus.duel.v1':'nexus.parry.v1'))||{};
    }catch{}
    const shared=other.savedAt>v.savedAt||!v.savedAt?other:v;
    const options={...other,...v,...shared};
    const scores=a=>levels.map((_,i)=>validCount(a?.[i]));
    return {
      team:R.valid(v.team)?v.team:R.valid(other.team)?other.team:R.setup.slice(),
      mode:Number.isInteger(v.mode)&&levels[v.mode]?v.mode:0,
      cleared:Object.keys(R.links).filter(k=>[v,other].some(save=>Array.isArray(save.cleared)&&save.cleared.includes(k))),
      best:scores(v.best),daily:scores(v.daily),day:validCount(v.day),plays:validCount(v.plays),wins:validCount(v.wins),
      eclipse:{best:scores(v.eclipse?.best),daily:scores(v.eclipse?.daily),plays:validCount(v.eclipse?.plays),wins:validCount(v.eclipse?.wins),
        fastest:Number.isFinite(v.eclipse?.fastest)&&v.eclipse.fastest>0&&v.eclipse.fastest<=60?v.eclipse.fastest:null},
      todayScore:validCount(v.todayScore),
      fastest:Number.isFinite(v.fastest)&&v.fastest>0&&v.fastest<=60?v.fastest:null,
      sfx:options.sfx!==false,shake:Number.isFinite(options.shake)?clamp(options.shake,0,1):.6,
      fxLevel:Number.isFinite(options.fxLevel)?clamp(options.fxLevel,0,1):1,
      rumble:options.rumble===true,
      reduced:options.reduced??matchMedia('(prefers-reduced-motion: reduce)').matches,
      dim:options.dim??matchMedia('(prefers-reduced-motion: reduce)').matches
    };
  }
  const prefs=read();
  const campaign=fist?chronicleUI.worlds:null;
  const runs=fist?duelRush.open():null;
  const archive=fist?duelReplay.open():null;
  const hunts=fist?huntPanels.open():null;
  const collection=fist?heroBook.open():null;
  const growth=fist?chronicleUI.book:null;
  let growthView;
  let welcomeView,viaWelcome=false;
  const crew=()=>R.valid(selected)?selected:R.setup;
  function refreshEntry(){
    if(!fist||mode!=='lobby')return;
    const prev=sel('.w-entry');
    if(!prev)return;
    const returnHere=oldFocus===prev,focused=document.activeElement===prev;
    prev.outerHTML=welcomeUI.entry(growth.data,day());
    if(returnHere)oldFocus=sel('.w-entry');
    if(focused)sel('.w-entry').focus({preventScroll:true});
  }
  function welcome(tab,target=null){
    welcomeView=welcomeUI.view(growth.read(),day(),tab,target);
    show('welcome');
  }
  function speedRun(target=null){
    const quick=target||{team:crew(),ms:0};
    start(null,true,{team:quick.team,difficulty:0,quick});
  }
  function welcomeAction(action,id,b){
    if(!fist)return;
    if(action==='welcome')return welcome(b.dataset.tab==null?undefined:Number(b.dataset.tab));
    if(action==='wRetry')return speedRun(game.quick);
    if(action==='wBattle')return start(null,false,{team:crew()});
    if(['wCopy','wCard','wSend'].includes(action)){
      const result=panel==='report',w=welcomeCore.get(growth.data);
      const team=result?game.startTeam:w.team||crew();
      return welcomeUI.share(action,team,result?game.speed:w.best,dialog.querySelector('.w-message'));
    }
    if(panel!=='welcome')return;
    const u=welcomeView,scroll=dialog.scrollTop;
    u.receipt=null;
    if(action==='wRun'){
      const w=welcomeCore.get(growth.data);
      return speedRun(u.target||(u.tab===2&&w.team?{team:w.team,ms:0}:null));
    }
    if(action==='wGoal'||action==='wGrowth'){
      const go=action==='wGrowth'?'gear':welcomeCore.goals[id].go;
      if(go==='speed')return speedRun(u.target);
      if(go==='basic')return start(null,false,{team:crew()});
      if(go==='eclipse')return start(null,false,{team:crew(),kind:'eclipse'});
      if(go==='lab')return start(null,true,{team:crew(),kind:'eclipse',lab:true});
      if(go==='hunt'){
        huntLevel=prefs.mode;
        const mask=welcomeCore.get(growth.data).bosses;
        huntId=huntCore.bosses.find(b=>!(mask&(1<<b.id)))?.id??0;
        viaWelcome=true;show('hunts');return;
      }
      const who=go==='skills'?growth.data.heroes.findIndex(h=>growthCore.points(h)>0):action==='wGrowth'?id:-1;
      growthView=growthUI.view(growth.read(),who<0?crew()[0]:who,go==='skills'?'skill':'gear');
      if(action==='wGrowth'&&growthCore.gear[b.dataset.item])growthView.item=Number(b.dataset.item);
      viaWelcome=true;show('growth');return;
    }
    if(action==='wTab')u.tab=id;
    if(action==='wKit')u.choice=id;
    if(action==='wClaim')u.receipt=welcomeCore.claim(growth);
    if(action==='wAttend')u.receipt=welcomeCore.checkIn(growth,day(),id,u.choice,crew());
    refreshEntry();
    show('welcome');
    if(action==='wKit')dialog.scrollTop=scroll;
    if(action==='wTab'||action==='wKit')dialog.querySelector(`[data-raid="${action}"][data-id="${id}"]`)?.focus({preventScroll:true});
  }
  const teamDamage=(crit=false)=>R.preview(selected,day(),crit,growthCore.pack(growth.data,selected));
  let heroView;
  let huntId=0,huntLevel=0;
  const rematch=()=>{
    if(!game?.hunt)return game?.eclipse?{kind:'eclipse'}:{};
    return {...huntCore.config(game.hunt.id,game.opener),difficulty:game.difficulty,
      team:game.startTeam,day:game.day};
  };
  const finishTime=1.04;
  let reel=null,tape=null;
  let missionId=0,leaving=0;
  const stage=id=>duelModes.makeStage(id,selected,prefs.mode,day());
  let selected=prefs.team.slice(),pending=-1,mode='lobby',panel='',scene,root,dialog,hud,game=null;
  let frame=0,previous=0,controller,resizeObserver,deadTime=0,newRecord=false,oldFocus=null;
  let pad,hasPad=false,padTime=0,lastButtons=[],pointer=null,wasSound=false,storageOK=true;
  let activeTicket=null,newTicket=false,bookScroll=0,bookFocus='';
  let powerSource=null;
  let swipe=null;
  const sel=s=>root.querySelector(s);
  const skillKey=i=>hasPad?['X','Y','B'][i]:String(i+1);
  function persist(){
    if(R.valid(selected))prefs.team=selected.slice();
    prefs.savedAt=Date.now();
    try{localStorage.setItem(STORE,JSON.stringify(prefs));storageOK=true;}catch{storageOK=false;}
  }
  function record(s){
    const {points}=R.rating(s);
    const i=s.difficulty;
    // A challenge from an earlier date must not wipe the current day's scores.
    if(s.hunt){
      s.huntResult=huntPanels.record(hunts,s,day());
      newRecord=s.huntResult.record;
      newTicket=s.outcome==='win'&&!prefs.cleared.includes(s.combo.key);
      if(newTicket){prefs.cleared.push(s.combo.key);persist();}
      return;
    }
    if(prefs.day!==day()){prefs.day=day();prefs.daily=[0,0,0];prefs.eclipse.daily=[0,0,0];prefs.todayScore=0;}
    const scores=s.eclipse?prefs.eclipse:prefs;
    newRecord=points>scores.best[i];
    scores.best[i]=Math.max(scores.best[i],points);
    if(prefs.day===s.day)scores.daily[i]=Math.max(scores.daily[i],points);
    scores.plays++;
    newTicket=false;
    if(s.outcome==='win'){
      scores.wins++;
      if(!s.eclipse&&prefs.day===s.day&&T.daily(s.day)===s.combo.key)prefs.todayScore=Math.max(points,prefs.todayScore);
      if(!prefs.cleared.includes(s.combo.key)){newTicket=true;prefs.cleared.push(s.combo.key);}
      scores.fastest=Math.min(scores.fastest||60,s.time);
    }
    persist();
  }
  // Short non-musical impact, wind and charge sounds, synthesized on user input.
  // A single gain node means mute also cuts off tails already in flight.
  let engine,master,noise,impacts;
  const AudioOutput=window.AudioContext||window.webkitAudioContext;
  const coarsePointer=matchMedia('(pointer:coarse)');
  const mix=()=>prefs.sfx&&!nexusMix.muted?.31*prefs.fxLevel**2:0;
  let motor=null;
  function stopMotor(){
    if(!motor)return;
    try{
      if(motor===navigator)navigator.vibrate(0);
      else motor.reset?.()?.catch?.(()=>{});
    }catch{}
    motor=null;
  }
  // Physical feedback is opt-in, fires on contact, and is never replayed.
  function rumble(m){
    if(!prefs.rumble||reel||panel||document.hidden||!['battle','ending'].includes(mode))return;
    const actuator=pad?.vibrationActuator;
    const duration=m.final?119:m.kind==='rush'?16:m.big?76:34;
    const low=m.kind==='perfect'?.22:m.kind==='rush'?.07:m.power**1.55;
    const high=m.kind==='perfect'?.94:m.lift?.39:m.power*.8;
    try{
      if(actuator?.playEffect){
        motor=actuator;
        actuator.playEffect('dual-rumble',{duration,startDelay:0,strongMagnitude:low,weakMagnitude:high})?.catch?.(()=>{});
      }else if(navigator.vibrate&&(navigator.maxTouchPoints>0||coarsePointer.matches)){
        navigator.vibrate(Math.round(duration*.59));motor=navigator;
      }
    }catch{}
  }
  function unlock(){
    if(!prefs.sfx||!AudioOutput)return;
    try{
      if(!engine){
        engine=new AudioOutput();
        master=engine.createGain();master.gain.value=mix();master.connect(engine.destination);
        if(fist){impacts=parrySound.create(engine,master);impacts.prepare();}
        noise=engine.createBuffer(1,engine.sampleRate,engine.sampleRate);
        const data=noise.getChannelData(0);
        for(let n=0;n<data.length;n++)data[n]=Math.random()*2-1;
      }
      if(engine.state==='suspended')engine.resume().catch(()=>{});
      master.gain.value=mix();
    }catch{}
  }
  function fx(type,event={}){
    if(!prefs.sfx||!engine||!master||engine.state!=='running')return;
    if(impacts?.play(type,event))return;
    const t=engine.currentTime;
    function sweep(a,b,seconds,gain,hiss=false,delay=0){
      const start=t+delay;
      const osc=hiss?engine.createBufferSource():engine.createOscillator();
      const vol=engine.createGain();
      const f=hiss?engine.createBiquadFilter():osc;
      if(hiss){osc.buffer=noise;f.type='bandpass';f.Q.value=.78;osc.connect(f);}
      else osc.type='sine';
      f.frequency.setValueAtTime(a,start);f.frequency.exponentialRampToValueAtTime(b,start+seconds);
      vol.gain.setValueAtTime(.0001,start);
      vol.gain.exponentialRampToValueAtTime(gain,start+.008);
      vol.gain.exponentialRampToValueAtTime(.0001,start+seconds);
      f.connect(vol);vol.connect(master);osc.start(start);osc.stop(start+seconds+.01);
    }
    if(type==='guardian'){
      // Foley on the entrance and phase change, away from the parry cue.
      switch(event.id){
        case 0: // two wings spread
          sweep(330,3100,.25,.19,true);sweep(2200,260,.38,.18,true,.18);break;
        case 1: // roots split the floor
          sweep(220,47,.64,.25,true);
          for(let i=0;i<5;i++)sweep(820-i*60,93,.061,.21,true,i*.067);break;
        case 2: // escapement
          for(const dt of [0,.26]){sweep(3300,1100,.055,.17,true,dt);sweep(650,210,.04,.1,false,dt);}
          break;
        case 3: // fractured reflections
          sweep(5000,1330,.49,.123,true);
          for(let i=0;i<4;i++)sweep(2800+i*390,2010+i*347,.14,.028,false,i*.047);
          break;
        case 4: // pressure inside the bell
          sweep(370,70,.51,.21,true);sweep(121,89,.56,.22);
          sweep(380,417,.54,.033,false,.04);break;
        case 5: // chains slam down
          sweep(155,34,.52,.5);sweep(1700,80,.32,.28,true);sweep(4300,1100,.17,.12,true,.12);break;
        case 6: // ticket punch
          sweep(4100,270,.086,.3,true);sweep(1300,160,.14,.18,true,.11);break;
      }
      return;
    }
    if(type==='tap')sweep(790,410,.079,.23);
    if(type==='move')sweep(480,3100,.19,.24,true);
    if(type==='windup')sweep(210,880,.39,.16,true);
    if(type==='feint')sweep(3800,880,.20,.24,true);
    if(type==='regrow')sweep(168,586,.34,.19);
    if(type==='signal'){sweep(520,1600,.087,.28);sweep(1600,4700,.071,.3,true);}
    if(type==='raise')sweep(780,140,.16,.46,true);
    if(type==='powerLate')sweep(441,85,.22,.18);
    if(type==='shot')sweep(940,290,.089,.063);
    if(type==='gem'||type==='burst')sweep(810,2020,type==='burst'?.4:.23,.19);
    if(type==='warning')sweep(265,128,.22,.18);
    if(type==='strike')sweep(1600,170,.26,.38,true);
    if(type==='hurt'){sweep(130,33,.28,1.07);sweep(920,340,.26,.54,true);}
    if(type==='cast'||type==='punch'){sweep(290,42,.32,.8);sweep(3400,210,.35,.67,true);}
    if(type==='reflect')sweep(172,960,.31,.42);
    if(['win','phase','link','start','fail'].includes(type)){
      sweep(148,30,.8,.91);sweep(2100,122,.86,.86,true);
      sweep(type==='fail'?300:130,type==='fail'?53:940,.65,.32,false,.078);
    }
  }
  const iconControl=(task,key,label)=>`<button class="raid-icon" data-raid="${task}" aria-label="${label}" title="${label}">${icon(key,20)}</button>`;
  const volumeButton=()=>iconControl('volume',nexusMix.muted?'silent':'sound',nexusMix.muted?'소리 켜기':'소리 끄기');
  const skillIcon=(id,size=16)=>icon(heroes[id].glyph,size);
  function pickBadge(id){
    const order=selected.indexOf(id);
    if(order===-1)return icon(pending===id?'shuffle':'plus',14);
    return fist?`<b>${order+1}</b>`:icon('check',15);
  }
  function pickLabel(id){
    const h=heroes[id],index=selected.indexOf(id);
    return `${h.name} ${h.tag} ${h.hint}${fist&&index!==-1?', '+(index+1)+'번째 공격':''}`;
  }
  function teamButton(id){
    const h=heroes[id],index=selected.indexOf(id),on=index!==-1;
    return `<button class="hero-pick ${pending===id?'candidate':''}" data-raid="pick" data-id="${id}" aria-pressed="${on}"
      style="--hero:${h.color}" title="${h.name} · ${h.hint}" aria-label="${pickLabel(id)}">
      ${art('person-'+id*3)}
      <span class="pick-boost" title="오늘의 주역 · ${fist?'타격 피해':'스킬 첫 피해'} +50%" ${id===featured()?'':'hidden'}>${icon('sparkle',13)}+50%</span>
      <span class="hero-mark">${pickBadge(id)}</span>${fist?growthUI.badge(growth.data,id):''}
      <span class="hero-caption"><b>${h.name}</b><small>${skillIcon(id,13)}${h.tag}</small></span>
    </button>`;
  }
  function teamInfo(){
    if(pending>=0)return `<span class="swap-note">${icon('shuffle',16)} ${heroes[pending].name} 영입 · 교체할 팀원을 고르세요</span>`;
    if(selected.length<3)return `<span class="swap-note">영웅 ${3-selected.length}명을 더 골라 주세요</span>`;
    const move=R.link(selected);
    return `<span class="team-finisher">${icon('link',17)} 연합기 <b>${move.name}</b><span class="finish-note"><i></i>${move.bonus}</span></span>`;
  }
  function dailyBadge(){
    const id=featured(),done=prefs.day===day()&&prefs.todayScore;
    return `<button class="bonus-today" data-raid="today" style="--hero:${heroes[id].color}" aria-label="오늘의 팀 도전 · ${heroes[id].name}의 ${fist?'타격 피해':'스킬 첫 피해'} +50%" title="오늘의 팀 도전">
      ${icon(done?'check':'ticket',17)}<span>오늘의 팀</span><strong>${heroes[id].name}</strong><em>${fist?'타격':'첫 타격'} +50%</em>${icon('right',14)}</button>`;
  }
  function lobby(){
    nexusMix.start(null);
    stopMotor();
    tape=reel=null;
    mode='lobby';game=null;hud=null;pending=-1;pointer=null;root.classList.remove('sparring');
    if(!R.valid(selected))selected=prefs.team.slice();
    if(fist)growth.read();
    scene.reset(true);
    root.dataset.mode=mode;
    currentDay=day();
    sel('.raid-ui').innerHTML=`<div class="raid-bar">
      <div class="raid-brand">${logo}${fist?welcomeUI.entry(growth.data,currentDay)+worldBoard.entry('lobby'):'<span>보스전</span>'}</div>
      <div class="bar-controls">
        <a href="#map" class="lobby-link">${icon('map',19)}세계관<span> 탐색</span></a>
        <button class="lobby-link" data-raid="versus" title="친구 대결" aria-label="친구 대결">${icon('swords',18)}<span>친구 대결</span></button>
        <button class="lobby-link" data-raid="records" aria-label="전투 기록">${icon('trophy',18)}<span>전투 기록</span></button>
        <i></i>${fist?iconControl('guide','info','조작법'):''}${volumeButton()}${iconControl('settings','sliders','전투 설정')}
      </div>
    </div>
    ${fist?huntPanels.entry(hunts,currentDay):''}
    <div class="raid-title">
      ${fist?`<div class="raid-overline"><i></i> 1인칭 패링 액션 <span>/</span> 검표관 베른
        <button class="reel-preview" data-raid="showcase" title="자동 입력 시범전 명장면 보기">${icon('play',13)}전투 미리보기</button></div>
      <h1>막고, 때려라</h1>
      ${firstLesson.progress(growth.data)<firstLesson.steps.length?lessonHud.entry(growth.data):`<p><b>청록은 막고</b> <strong>빨강은 피하고.</strong><br class="desk-br"> <em>보라는 먼저 쳐서</em> <b>반격 세 번!</b></p>
      <div class="raid-actions">
        <button class="deploy" data-raid="awaken">${icon('play',22)}각성전 시작<span>01:00</span></button>
        <button class="how-to" data-raid="practice">${icon('guard',19)}패링 연습</button>
      </div>`}${duelPanels.paths(campaign.read(),runs.read().active)}`:`<div class="raid-overline"><i></i> BOSS RAID <span>/</span> 0번 승강장</div>
      <h1>검표관 베른</h1>
      <p>여섯 세계가 하나로 접히기까지 <b>60초.</b><br class="desk-br"> 영웅 셋을 지휘해 베른의 가면을 부숴라.</p>
      <div class="raid-actions">
        <button class="deploy" data-raid="start">${icon('play',22)}전투 시작<span>01:00</span></button>
        <button class="how-to" data-raid="guide">${icon('info',18)}조작법</button>
      </div>`}
    </div>
    <div class="team-bay">
      <div class="team-top">
        <h2>팀 편성 <span><b id="picked">3</b> / 3</span></h2>
        ${iconControl('random','shuffle','무작위 팀 편성')}
        ${dailyBadge()}
        <div class="difficulty" aria-label="난이도" role="group">${levels.map((v,i)=>`<button data-raid="level" data-id="${i}" aria-pressed="${i===prefs.mode}">${v.name}</button>`).join('')}</div>
      </div>
      <div class="hero-line">${heroes.map(h=>teamButton(h.id)).join('')}</div>
      <div class="team-notes">
        <span class="combo-title" aria-live="polite">${teamInfo()}</span>
        ${fist?growthUI.entry(growth.data):''}
        <button class="skill-book" data-raid="skills">${fist?icon('sparkle',15)+'영웅 도감':'영웅 스킬'} ${icon('right',15)}</button>
      </div>
    </div>`;
    onResize();scene.draw(null,0);
    if(hasPad)(sel('.ls-start')||sel('.deploy')).focus({preventScroll:true});
  }
  function updateTeam(){
    heroButtons().forEach((b,id)=>{
      b.classList.toggle('candidate',pending===id);
      const on=selected.includes(id);
      b.setAttribute('aria-pressed',on);
      b.setAttribute('aria-label',pickLabel(id));
      b.querySelector('.hero-mark').innerHTML=pickBadge(id);
    });
    sel('.combo-title').innerHTML=teamInfo();
    sel('#picked').textContent=selected.length;
    sel('.deploy').disabled=selected.length!==3||pending!==-1;
    if(fist)root.querySelectorAll('[data-raid="practice"],.duel-paths button,.hunt-entry button').forEach(b=>b.disabled=sel('.deploy').disabled);
    persist();
  }
  const heroButtons=()=>root.querySelectorAll('.hero-pick');
  function pick(id){
    if(mode!=='lobby')return;
    const idx=selected.indexOf(id);
    if(pending!==-1){
      if(idx!==-1)selected[idx]=pending;
      pending=(idx!==-1||pending===id)?-1:id;
    }else if(idx!==-1)selected.splice(idx,1);
    else if(selected.length<3)selected.push(id);
    else pending=id;
    updateTeam();
  }
  function shuffle(){
    const before=R.link(selected);
    const options=Object.values(R.links).filter(l=>l!==before);
    selected=options[Math.floor(Math.random()*options.length)].key.split('').map(Number);
    pending=-1;updateTeam();
  }
  function battleHud(){
    const s=game;
    if(fist){
      hud=parryHud.create(root,s,iconControl,hasPad);
      if(s.school){
        const lesson=lessonHud.create(root,s,growth),update=hud.update;
        hud.update=()=>{update();lesson(hasPad);};
      }
      onResize();return;
    }
    sel('.raid-ui').innerHTML=`<div class="raid-hud">
      <div class="enemy-line">
        <div class="time-box" aria-label="남은 시간">${icon('time',18)}<b id="duel-clock">60</b></div>
        <div class="enemy-vital">
          <div><h1>검표관 베른</h1><span id="phase-label">1 단계</span><b id="enemy-value"></b></div>
          <div class="enemy-track" role="meter" aria-label="베른 체력" aria-valuemin="0" aria-valuemax="100"><i></i><b></b></div>
        </div>
        ${iconControl('pause','pause','일시 정지 (Esc)')}
      </div>
      ${s.rival?`<div class="rival-line">${icon('swords',14)} 목표 ${number(s.rival.points)}점</div>`:''}
      <div class="threat-label"></div>
      <div class="raid-message" aria-live="polite"></div>
      <div class="touch-lanes" role="group" aria-label="선로를 눌러 이동">${['왼쪽','가운데','오른쪽'].map((label,i)=>`<button data-raid="lane" data-id="${i}" aria-label="${label} 선로로 이동"></button>`).join('')}</div>
      <button class="mask-lock" data-raid="punch" hidden aria-label="가면 약점 공격 (스페이스)">
        <span class="weak-target">${icon('center',46)}</span><b>가면을 <em>3</em>번 타격!</b><small>클릭 · Space</small><i></i>
      </button>
      <div class="cast-call" aria-hidden="true"></div>
      <div class="player-bar">
        <div class="pilot-line">
          <span class="pilot-vital"><strong>HP</strong><span class="hp-slot"><i></i></span><b class="hp-left"></b><em class="extra-hp"></em></span>
          <span class="battle-state"></span>
          <span class="gem-slot" title="보석 4개를 모으면 가면의 약점 노출" aria-label="모은 보석">
            <span>약점</span>${[0,1,2,3].map(()=>icon('gem',17)).join('')}</span>
        </div>
        <div class="skill-row">${s.team.map((id,i)=>{
          const hero=heroes[id];
          return `<button class="skill-launch" style="--hero:${hero.color}" data-raid="skill" data-id="${i}" aria-label="${hero.name} ${hero.skill}, ${hero.hint}, ${i+1}번">
            ${art('person-'+id*3)}<span class="skill-label"><small>${hero.name}</small><b>${hero.skill}</b></span>
            <kbd>${skillKey(i)}</kbd><i class="cd-shade"></i><span class="cd-text"></span><i class="link-tick">${icon('check',14)}</i>
          </button>`;
        }).join('')}</div>
        <div class="chain-line"><div><i></i></div><span></span></div>
      </div>
    </div>`;
    hud={clock:sel('#duel-clock'),hp:sel('.hp-left'),shield:sel('.extra-hp'),hpBar:sel('.hp-slot i'),
      label:sel('#phase-label'),enemy:sel('#enemy-value'),meter:sel('.enemy-track'),
      bar:sel('.enemy-track b'),delay:sel('.enemy-track i'),buff:sel('.battle-state'),
      chain:sel('.chain-line span'),progress:sel('.chain-line i'),gems:sel('.gem-slot'),
      danger:sel('.threat-label'),lock:sel('.mask-lock'),hint:sel('.raid-message'),call:sel('.cast-call'),
      skills:[...root.querySelectorAll('.skill-launch')].map(el=>({el,cd:el.querySelector('.cd-text'),fill:el.querySelector('.cd-shade')})),
      laneBtns:[...root.querySelectorAll('[data-raid=lane]')],messageUntil:0,callUntil:0,threatUntil:0};
    onResize();
  }
  const setText=(el,v)=>{if(el.textContent!==String(v))el.textContent=v;};
  const setScale=(el,v)=>{
    const k=`scaleX(${Math.round(v*1000)/1000})`;
    if(el.style.transform!==k)el.style.transform=k;
  };
  function cue(text,duration=1,type=''){
    setText(hud.hint,text);hud.hint.className='raid-message visible '+type;
    hud.messageUntil=game.time+duration;
  }
  function callout(text,color,hero,duration=1.06){
    hud.call.innerHTML=`${hero!=null?art('person-'+hero*3):game.team.map(i=>art('person-'+i*3)).join('')}<span><small>${hero!=null?heroes[hero].name:'연합기 발동'}</small>${text}</span>`;
    hud.call.style.setProperty('--tone',color);
    hud.call.className='cast-call show-call'+(hero==null?' united':'');
    hud.callUntil=game.time+duration;
  }
  function onEvent(e){
    const s=game;
    scene.react(s,e);
    if(!reel)nexusMix.event(s,e);
    if(fist){
      if(e.type==='relay')hud.sync();
      if(e.type==='phase'&&s.foe)fx('guardian',s.foe);
      hud.onEvent(e);fx(e.charged&&e.type==='punch'?'smash':e.type,e);
      if(s.school&&firstLesson.onEvent(s,e,growth))fx('gem');
      if(e.type==='end'){
        if(reel){fx(e.outcome==='win'?'win':'fail',e);return;}
        mode='ending';root.dataset.mode=mode;
        fx(['win','trained','coached'].includes(e.outcome)?'win':'fail',e);
        if(s.kind==='arcLesson'){deadTime=1.15;return;}
        worldRequests.settle(growth,s,day());
        if(s.memory){
          if(s.kind!=='request')s.arcPrize=chronicle.award(growth,s);
          deadTime=s.outcome==='win'?finishTime:.84;
          return;
        }
        if(s.kind==='story')duelModes.record(campaign,s);
        else if(s.kind==='rush')s.runResult=duelRush.settle(runs,s);
        else if(!s.practice)record(s);
        if(!s.practice){
          growthCore.settle(growth,s,day());
          if(s.kind==='story')s.arcPrize=chronicle.award(growth,s);
          heroBook.record(collection,s);
        }
        if(!s.school)welcomeCore.record(growth,s);
        if(!s.practice&&!duelReplay.save(archive,s,tape))tape=null;
        deadTime=s.outcome==='win'?finishTime:.84;
      }
      return;
    }
    if(e.type==='damage'){
      if(e.kind==='shot')fx('shot');
      const pct=s.boss/s.level.hp;
      setScale(hud.bar,pct);setScale(hud.delay,pct);
      hud.meter.setAttribute('aria-valuenow',Math.ceil(pct*100));
      setText(hud.enemy,number(s.boss));
      return;
    }
    fx(e.type);
    switch(e.type){
      case 'cast':
        callout(heroes[e.hero].skill,heroes[e.hero].color,e.hero,.79);
        break;
      case 'link':callout(s.combo.name,'#ffd067',null,1.32);break;
      case 'phase':cue(R.armored(s)?'가면 방어!  보석 4개로 약점 공격':'2단계  ·  가면 폭주',1.75,'alert');break;
      case 'burst':hud.hint.className='raid-message';hud.call.className='cast-call';break;
      case 'punch':if(e.hit===3)cue(s.stats.breaks===1?'가면 방어 해제!':'가면 강타!',.78,'gold');break;
      case 'missBurst':cue('약점이 닫혔습니다',.9);break;
      case 'reflect':cue('반사 성공',.85,'violet');break;
      case 'hurt':cue(e.value?'피격  −'+e.value:'보호막 방어',.72,e.value?'alert':'');break;
      case 'gem':if(s.stats.pickups===1&&!s.burst)cue('보석 획득  ·  스킬 대기 −1초',1.16,'gold');break;
      case 'evade':
        if(e.perfect)cue('완벽 회피  ·  반격!',.91,'gold');
        else if(s.stats.evades===1)cue('회피 성공!',.73);
        break;
      case 'warning':{
        if(s.wave?.i===0)hud.messageUntil=0;
        const text=s.wave?.i===0?'붉은 선로를 피하세요':({scissor:'두 갈래 참격',spear:'고속 관통',blade:'시계추 참격',seal:'낙인'})[e.style];
        setText(hud.danger,text);
        break;
      }
      case 'end':
        mode='ending';root.dataset.mode=mode;
        fx(e.outcome==='win'?'win':'fail');record(s);deadTime=.75;
        if(e.outcome==='win')cue('가면 파괴',2,'gold');
        break;
    }
  }
  function flush(){
    const s=game;
    for(const e of s.events)onEvent(e);
    s.events.length=0;
  }
  function hudUpdate(force=false){
    nexusMix.tick(game);
    if(fist){hud.update();return;}
    const s=game,u=hud;
    if(!force&&Math.floor(s.time*30)===u.frame)return;
    u.frame=Math.floor(s.time*30);
    const t=R.roundTime-s.time;
    setText(u.clock,t<10?t.toFixed(1):Math.ceil(t));u.clock.parentNode.classList.toggle('hurry',t<=10);
    setText(u.label,s.phase===1?'1단계':R.armored(s)?'방어 50%':'폭주');
    u.label.classList.toggle('rage',s.phase===2);
    if(force){
      setText(u.enemy,number(s.boss));setScale(u.bar,s.boss/s.level.hp);setScale(u.delay,s.boss/s.level.hp);
      u.meter.setAttribute('aria-valuenow',Math.ceil(s.boss/s.level.hp*100));
    }
    setText(u.hp,s.hp);setScale(u.hpBar,s.hp/100);
    u.hpBar.parentNode.classList.toggle('low',s.hp<=35);
    setText(u.shield,s.shield?`+${s.shield}`:'');
    const buffs={rapid:'속사',slow:'감속',mirror:'반사',magnet:'흡수',expose:'피해 증가'};
    const status=Object.keys(buffs).filter(k=>s.buffs[k]>0).map(k=>buffs[k]);
    setText(u.buff,status.length?status.join(' · '):s.streak>1?`${s.streak}연속 회피`:'');
    if(u.count!==s.gems){
      u.count=s.gems;
      u.gems.querySelectorAll('.icon').forEach((el,i)=>el.classList.toggle('full',i<s.gems));
      u.gems.setAttribute('aria-label',`보석 ${s.gems}개 / 4개`);
    }
    if(u.lane!==s.lane){
      u.lane=s.lane;
      u.laneBtns.forEach((b,i)=>b.setAttribute('aria-pressed',s.lane===i));
    }
    u.skills.forEach(({el,cd,fill},i)=>{
      const sec=s.cd[i];
      if(el.disabled!==!!sec)el.disabled=!!sec;
      setText(cd,sec?(sec>=1?Math.ceil(sec):sec.toFixed(1)):'');
      if(sec)fill.style.transform=`scaleY(${Math.round(sec*100/R.cooldown)/100})`;
      el.classList.toggle('linked',s.chain.includes(i));
    });
    const ready=s.cd.every(t=>!t);
    setText(u.chain,s.chain.length?`연합기　${s.chain.length} / 3　·　${s.chainLeft.toFixed(1)}초`:
      ready?`6초 안에 세 스킬 사용　›　${s.combo.name}`:`${s.combo.name}　·　연합기 ${s.stats.links}회`);
    setScale(u.progress,s.chain.length?s.chainLeft/R.chainWindow:ready?1:0);
    u.danger.classList.toggle('visible',!!s.wave);
    u.lock.hidden=!s.burst;
    if(s.burst){
      setText(u.lock.querySelector('em'),3-s.burst.hits);
      setScale(u.lock.querySelector('i'),s.burst.left/3.2);
    }
    if(s.time>=u.messageUntil)u.hint.classList.remove('visible');
    if(s.time>=u.callUntil)u.call.classList.remove('show-call');
  }
  function chapter(id,part,retry=false,reply){
    const v=growth.read();
    if(!chronicleUI.ready(v,id,part)){show('worlds');return;}
    const begin=answer=>{
      const config=chronicle.config(id,part,crew(),prefs.mode,day());
      start(null,false,{...config,chapter:true});
      if(answer!=null)game.storyReply=answer;
    };
    if(retry||(id===6?v.dawn:chronicle.rank(v,id)>part)){begin(reply);return;}
    unlock();
    storyFilm.play({id,part,reduced:prefs.reduced,sound:fx,finish:begin,
      back:()=>{location.hash=chronicleUI.href(id,part);}});
  }
  function dispatch(dayId,part,route){
    const v=worldRequests.state(growth.read(),day());
    if(!v||v.day!==dayId||dayId!==day()||v.part!==part){
      worldBoard.show();return;
    }
    start(null,false,worldRequests.config(dayId,part,route,crew()));
  }
  function start(rival=null,practice=false,options={}){
    if(!rival&&!options.team&&(!R.valid(selected)||pending!==-1))return;
    unlock();fx('start');
    if(fist&&!rival&&(!practice||options.lab)){
      const crew=[...(options.team||selected),...(options.reserve||[])];
      options={...options,build:growthCore.pack(growth.read(),crew)};
    }
    if(fist&&options.memory&&['request','memory'].includes(options.kind)){
      options={...options,shield:worldRequests.shield(growth.read(),options.memory.id)};
    }
    closePanel();game=rival?R.create(rival.team,rival.difficulty,rival.day,false,{kind:rival.kind,hunt:rival.hunt,opener:rival.opener,build:rival.build}):R.create(options.team||selected,options.difficulty??prefs.mode,options.day??day(),practice,options);
    if(options.quick)game.quick=options.quick;
    if(options.school)firstLesson.begin(game,growth.read());
    if(options.chapter)game.chapter=true;
    if(fist&&game.foe)fx('guardian',game.foe);
    game.rival=rival;mode='battle';swipe=pointer=powerSource=null;
    if(options.pattern||game.hunt&&game.drill)game.lesson=options;
    tape=fist&&!game.practice&&!game.memory?duelReplay.capture(game,runs.data.active):null;
    root.dataset.mode=mode;
    scene.reset(false,game);
    battleHud();
    nexusMix.start(game);
    if(!fist){
      if(wantsTouch())setText(hud.lock.querySelector('small'),'가면 터치');
      setText(hud.hint,wantsTouch()?'움직일 선로를 터치!':'← → 이동　·　1 2 3 스킬');
      cue(hud.hint.textContent,2.85);
    }
    previous=performance.now();hudUpdate(true);
    sel('.raid-hud').setAttribute('tabindex','-1');
    sel('.raid-hud').focus({preventScroll:true});
  }
  const wantsTouch=()=>matchMedia('(pointer:coarse)').matches||innerWidth<800;
  function combat(what,arg){
    if(fist||mode!=='battle'||panel)return;
    if(what==='lane')R.change(game,arg);
    if(what==='skill')R.cast(game,arg);
    if(what==='punch')R.breakMask(game);
    flush();hudUpdate(true);
  }
  function boxing(action,slot=-1,source=''){
    if(!fist||mode!=='battle'||panel)return;
    // Sample the simulation at input time, even on a slower display.
    const now=performance.now(),dt=(now-previous)/1000;
    if(dt>0&&dt<.25){
      R.advance(game,dt);previous=now;flush();
      if(game.outcome){hud.update();return;}
    }
    if(game.school&&!firstLesson.allow(game,action,slot)){hud.update();return;}
    // Record the intent rather than reinterpreting guard or portrait taps in
    // archived matches. Holding a parry through an opening never starts a skill.
    if(!game.eclipse&&game.arsenal.trial?.id===3){
      if(action==='left')action='technique';
      if(action==='right')action='attack';
    }
    if(action==='guard'&&(heroCore.available(game)||game.flow==='cast'||game.flow==='technique')||
        action==='attack'&&game.flow==='cast'&&game.team[slot]===game.eclipse.cast)action='technique';
    if(action==='attack'){
      if(duelReplay.act(game,tape,action,slot)&&heroCore.holding(game))powerSource=source;
    }else if(action==='lift'||action==='cancel'){
      if(source===powerSource){duelReplay.act(game,tape,action);powerSource=null;}
    }else duelReplay.act(game,tape,action);
    flush();hud.update();
  }
  function guide(){
    if(game?.hunt)return huntHud.guide(game.hunt)+parryHud.guide();
    if(fist)return (mode==='lobby'?lessonHud.shortcut(growth.data):'')+(game&&!game.eclipse?'':eclipseHud.guide(mode==='lobby',!R.valid(selected)||pending!==-1))+parryHud.guide()+(mode==='lobby'?`<div class="raid-row">
      <button class="secondary" data-raid="drill" ${!R.valid(selected)||pending!==-1?'disabled':''}>${icon('time',17)} 8번 막기</button>
      <button class="primary" data-raid="powerLesson" ${!R.valid(selected)||pending!==-1?'disabled':''}>${icon('fist',17)} 강타 연습</button></div>`:'');
    return `<p class="raid-lead">영웅은 자동으로 공격해요. 60초 안에 베른의 체력을 모두 깎으세요.</p>
      <div class="playbook">
        <div>${icon('route',23)}<div><b>선로 이동</b><p>붉은 표적을 피해서 금빛 보석 쪽으로 움직이세요. 공격 직전 피하면 반격합니다.</p><small>선로 터치 · 좌우 스와이프 · ← → · A D</small></div></div>
        <div>${icon('bolt',23)}<div><b>영웅 교대와 연합기</b><p>카드를 눌러 스킬을 써 보세요. 첫 스킬부터 6초 안에 셋을 모두 쓰면 조합 전용 연합기가 발동합니다.</p><small>영웅 카드 · 숫자 1 2 3 · Q W E</small></div></div>
        <div>${icon('gem',23)}<div><b>가면에 세 번 강타</b><p>보석 하나마다 스킬 대기가 1초 줄어요. 4개를 모으면 가면의 표적을 빠르게 세 번 누르세요. 한 번이라도 성공하면 폭주 때 베른의 방어력 50%가 사라져요.</p><small>가면 터치 · 스페이스바</small></div></div>
      </div>
      <p class="raid-note">Esc 또는 P로 일시 정지 · 패드 방향키로 이동, X Y B로 스킬, A로 약점을 타격합니다.</p>`;
  }
  function orderPanel(){
    if(!fist||!R.valid(selected)||pending!==-1)return '';
    return `<div class="order-controls">
      ${selected.map((id,i)=>`<div style="--hero:${heroes[id].color}">${art('person-'+id*3)}
      <b>${i+1}타 · ${heroes[id].name}</b></div>${i<2?
        `<button data-raid="swapOrder" data-id="${i}" aria-label="${heroes[id].name}, ${heroes[selected[i+1]].name} 순서 바꾸기" title="두 영웅의 순서 바꾸기">${icon('shuffle',18)}</button>`:''}`).join('')}
      </div><p class="order-damage" aria-live="polite">3타 피해 <b>${number(teamDamage())}</b>
      <span>완벽 패링 시 <b>${number(teamDamage(true))}</b></span></p>
      <p class="raid-note">기본전 기준 · 오늘의 주역 ${heroes[featured()].name} 타격 +50%. 각성전에서는 남는 회복량과 보호막 1당 피해 10을 더해요.</p>`;
  }
  function skillList(){
    if(fist)return heroBook.render(collection,heroView,selected,orderPanel(),day());
    return `<div class="raid-skill-list">${heroes.map(h=>`<div style="--hero:${h.color}">${art('person-'+h.id*3)}
      <span><b>${h.name} <em>${h.skill}</em></b><small>${h.hint}</small></span></div>`).join('')}</div>
      <p class="raid-lead">오늘은 ${heroes[featured()].name}의 ${fist?'타격 피해':'스킬 첫 피해'}가 50% 더 강력합니다. 주역과 전투 패턴은 한국 시간 자정에 바뀝니다.</p>
      <a class="secondary wide" href="#series">영웅들의 이야기 ${icon('book',18)}</a>`;
  }
  function scoreGrid(items){
    return `<div class="score-grid">${items.map(([key,val])=>`<div><small>${key}</small><b>${val}</b></div>`).join('')}</div>`;
  }
  function ticketFace(t){
    return `<div class="ticket-face">${art(t.art)}<span>DAWNLINE　 /　 № ${t.number}</span><b>${t.title}</b>
      <small>${R.links[t.key].name}　·　${t.crew.map(i=>heroes[i].name).join(' × ')}</small></div>`;
  }
  function ticket(){
    const t=activeTicket;
    return `${ticketFace(t)}
      <div class="ticket-lines">${t.crew.map((id,i)=>`<div>${art('person-'+id*3)}<div>
        <strong style="color:${heroes[id].color}">${heroes[id].name}</strong><p>${t.lines[i]}</p></div></div>`).join('')}</div>
      ${mode==='lobby'?`<button class="primary wide" data-raid="loadTeam" data-id="${t.key}">이 팀 편성하기 ${icon('swords',17)}</button>`:
        `<a class="secondary wide" href="#series">영웅들의 이야기 ${icon('book',17)}</a>`}`;
  }
  function today(){
    const t=T.all[T.daily(day())],lead=heroes[featured()],done=prefs.day===day()&&prefs.todayScore;
    return `${ticketFace(t)}
      <div class="today-crew">${t.crew.map(i=>`<div style="--hero:${heroes[i].color}">${art('person-'+i*3)}
      <b>${heroes[i].name}</b><small>${heroes[i].skill}</small></div>`).join('')}</div>
      <p class="raid-lead">${done?`오늘의 팀으로 승리했어요. 최고 기록은 <b>${number(done)}점</b>입니다.`:
      `이 셋으로 승리하면 <b>〈${t.title}〉</b> 승차권이 열리고 오늘의 팀 점수가 기록돼요.`}
      오늘은 <b style="color:${lead.color}">${lead.name}</b>의 ${fist?'타격':'스킬 첫 타격'}이 50% 강해요.</p>
      <button class="primary wide" data-raid="startDay" data-id="${t.key}">${icon('play',17)}${levels[prefs.mode].name} · 이 팀으로 출전</button>
      <p class="raid-note">한국 시간 자정에 추천 팀, 주역, 공격 패턴이 바뀝니다. 모든 승차권은 원하는 날에 따로 모을 수 있어요.</p>`;
  }
  function prize(s){
    const t=T.all[s.combo.key];
    const subtitle=newTicket?'새 승차권 획득':'승차권 다시 보기';
    return `<button class="ticket-prize" data-raid="ticket" data-id="${t.key}">${icon('ticket',26)}
      <span><small>${subtitle}　·　${prefs.cleared.length} / 20</small>${t.title}</span>
      ${icon('right',18)}</button>`;
  }
  // Reproducible run in dist/NEXUS-play.mp4 (KST 2026-12-31, 21.3 s).
  const demoCode='PX-G2A-0150-P8T';
  function tryDemo(){
    if(reel?.index===-4){
      const team=reel.player.tape.team.slice();
      impacts?.cancelPull();reel=null;
      start(null,true,{team,kind:'eclipse',lab:true});
      return;
    }
    const {day,team,difficulty,points,kind,mission}=reel?.index===-3?reel.player.tape:duelReplay.example;
    impacts?.cancelPull();
    reel=null;
    start({team,day,difficulty,points,kind,hunt:kind==='hunt'?mission:undefined,demo:true});
  }
  function versus(){
    const sample=fist&&R.parseInvite(demoCode,day());
    return `<p class="raid-lead">친구가 보낸 도전장을 붙여 넣으세요. 같은 팀과 난이도, 그날의 주역과 공격 패턴으로 점수를 겨룹니다.</p>
      <label class="invite-field">도전 코드
        <textarea rows="2" maxlength="2048" placeholder="${fist?'RX / HX1 / AX / PX':'NX'}-… 코드 또는 도전장 전체" spellcheck="false" autocapitalize="characters" data-invite></textarea>
      </label>
      <div class="invite-preview" aria-live="polite"></div>
      <button class="primary wide" data-raid="fightRival" disabled>${icon('swords',18)} 도전 시작</button>
      ${fist?'<button class="w-launch" data-raid="welcome" data-tab="2">'+icon('time',18)+' 반격 챌린지 · 막고 세 번 공격 '+icon('right',16)+'</button>':''}
      ${fist?`<section class="try-eclipse">
        ${art('eclipse-vern')}
        <strong>각성전 · ${number(duelReplay.example.points)}점</strong>
        <small>자동 입력 시범 32.4초 · 일반</small>
        <div><button class="secondary" data-raid="playReplay" data-id="-2">${icon('play',16)} 시범 보기</button>
        <button class="primary" data-raid="beatDemo">${icon('swords',16)} 기록 깨기</button></div>
        <aside class="replay-error" role="status"></aside>
      </section>`:''}
      ${sample?`<button class="video-challenge" data-raid="demoChallenge">
        <span>${icon('trophy',22)}</span>
        <span><small>시범 기록 깨기 · 일반</small><strong>${number(sample.points)}점　·　21.3초</strong>
        <small>${sample.team.map(id=>heroes[id].name).join(' × ')}</small></span>${icon('right',18)}
      </button>`:''}
      <p class="raid-note">내 도전장은 전투 결과에서 ‘도전장 복사’로 만들 수 있어요. 친구가 공유한 점수와 겨루는 1인 플레이입니다.</p>`;
  }
  function previewInvite(){
    const raw=sel('[data-invite]').value.trim(),invite=R.parseInvite(raw,day());
    const quick=fist&&welcomeCore.parse(raw);
    sel('[data-raid="fightRival"]').disabled=!invite&&!quick;
    const box=sel('.invite-preview');
    if(quick){
      box.innerHTML=`<div class="pause-crew">${quick.team.map(i=>art('person-'+i*3)).join('')}</div>
        <b>반격 챌린지 ${quick.ms?'· '+welcomeUI.seconds(quick.ms):''}</b><small>청록색에 막고 공격 세 번 · 장비와 레벨 제외</small>`;
      return;
    }
    if(!invite){setText(box,raw?'도전 코드를 확인해 주세요. 미래 날짜의 도전은 아직 열리지 않습니다.':'');return;}
    const {day:d,team,difficulty,points}=invite;
    const next=invite.opener?huntCore.bosses[invite.hunt].patterns:null;
    box.innerHTML=`<div class="pause-crew">${team.map(id=>art('person-'+id*3)).join('')}</div>
      <b>${invite.kind==='hunt'?huntCore.bosses[invite.hunt].name+' · ':invite.kind==='eclipse'?'각성전 · ':''}${R.link(team).name} · ${levels[difficulty].name} · ${number(points)}점</b>
      <small>${team.map(id=>heroes[id].name).join(' × ')}<br>${puzzle.dayStamp(d)}　·　${heroes[d%6].name} ${fist?'타격':'스킬 첫 타격'} +50%${next?'<br>첫 공격　'+next[invite.opener][0]+' → '+next[invite.opener+4][0]:''}${fist?'<br>'+(invite.build?'친구의 레벨·장비·스킬 적용':'기본 능력치로 대결')+' · 성장 보상 없음':''}</small>`;
  }
  function comparison(s){
    const margin=R.rating(s).points-s.rival.points;
    return `<p class="rival-result">${s.rival.demo?'시범 기록':'친구'} ${number(s.rival.points)}점　·　<b>${margin===0?'동점':number(Math.abs(margin))+'점 '+(margin>0?'앞섰어요':'모자라요')}</b></p>`;
  }
  function recordGrid(stats){
    const daily=prefs.day===day()?stats.daily:[0,0,0];
    return `${scoreGrid([['도전',stats.plays+'회'],['승리',stats.wins+'회'],['최단 기록',stats.fastest?stats.fastest.toFixed(1)+'초':'—']])}
      <div class="scores-table"><div><span>난이도</span><span>오늘 최고</span><span>역대 최고</span></div>${levels.map(({name},i)=>`<div>
        <b>${name}</b><span>${daily[i]?number(daily[i]):'—'}</span><span>${stats.best[i]?number(stats.best[i]):'—'}</span></div>`).join('')}</div>`;
  }
  function records(){
    return `${fist&&prefs.eclipse.plays?`<h3>각성전</h3>${recordGrid(prefs.eclipse)}<h3>기본전</h3>`:''}${recordGrid(prefs)}
      ${fist?replayView.shortcut(archive)+huntPanels.scores(hunts):''}
      <h3>조합별 승차권 <em>${prefs.cleared.length} / 20</em></h3>
      <p class="raid-note">팀을 눌러 편성하세요. 승리한 팀을 누르면 세 사람의 뒷이야기가 열려요.</p>
      <div class="link-catalog">${T.ordered.map(t=>{
        const owned=prefs.cleared.includes(t.key);
        return `<button data-raid="${owned?'ticket':'loadTeam'}" data-id="${t.key}" class="${owned?'cleared':''}"
          aria-label="${R.links[t.key].name} · ${owned?t.title+' 승차권 읽기':'편성하기'}">
        <span>${t.crew.map(n=>art('person-'+n*3)).join('')}</span>${R.links[t.key].name} ${icon(owned?'ticket':'right',15)}</button>`;}).join('')}</div>`;
  }
  function report(){
    if(game.kind==='arcLesson')return chronicleUI.lessonResult(game);
    if(game.school)return lessonHud.report(growth,game);
    if(game.kind==='request')return worldBoard.report(game);
    if(game.memory)return chronicleUI.result(game)+worldBoard.nudge(!!game.requestResult);
    if(game.quick&&game.speed)return welcomeUI.speedResult(growth,game,day());
    if(game.arsenal?.lab)return heroBook.labResult(game)+(game.stats.techniques?welcomeUI.nudge(growth,day()):'');
    if(game.drill)return parryCoach.summary(game);
    if(game.practice)return (game.speed?welcomeUI.nudge(growth,day()):'')+parryHud.trainingSummary.call(game);
    const clip=tape?replayView.report(archive,game):'';
    return matchResult()+(fist?heroBook.report(game):'')+clip;
  }
  function matchResult(){
    const rewards=fist?growthUI.report(growth,game)+(game.rival?'':welcomeUI.nudge(growth,day())+worldBoard.nudge(!!game.requestResult)):'';
    if(game.kind==='story')return chronicleUI.result(game)+rewards+duelPanels.storyResult(campaign,game);
    if(game.kind==='rush')return rewards+duelPanels.rushResult(runs,game);
    const s=game,r=R.rating(s),won=s.outcome==='win';
    return `<div class="verdict-stamp ${won?'winner':''}">${won?`<span>${r.rank}</span>`:art(s.hunt?s.hunt.art:s.eclipse&&s.phase===2?'eclipse-vern':'raid-vern-'+(s.phase-1))}</div>
      <p class="raid-conclusion">${s.hunt?s.hunt.name+' · ':s.eclipse?'각성전 · ':''}${won?`${s.combo.name}　·　${!s.eclipse&&s.day===day()&&T.daily(s.day)===s.combo.key?'오늘의 팀 승리':s.level.name+' 승리'}`:`${s.hunt?'':'베른의 '}남은 체력 ${number(s.boss)} · ${Math.ceil(s.boss*100/s.level.hp)}%`}</p>
      <div class="score-big">${number(r.points)} <small>점</small>${newRecord?'<em>최고 기록</em>':''}</div>
      ${s.rival?comparison(s):''}
      ${scoreGrid([['전투 시간',s.time.toFixed(1)+'초'],['연합기',s.stats.links+'회'],[s.eclipse?'완벽 대응':fist?'완벽 패링':'완벽 회피',s.stats.perfect+'회']])}
      ${rewards}
      ${s.eclipse?eclipseHud.stats(s):''}
      ${s.hunt?huntPanels.report(s,hunts.warning):''}
      ${won?prize(s):`<p class="battle-tip">${
      s.eclipse?eclipseHud.hint(s):fist?parryHud.hint(s):!s.stats.links?'세 스킬을 6초 안에 누르면 연합기가 나갑니다.':
      s.stats.hits>4?'금빛 보석이 있는 선로는 항상 안전합니다.':
      '금빛 보석 4개를 모은 뒤 가면을 세 번 타격해 보세요.'}</p>`}
      <div class="raid-row"><button class="secondary" data-raid="backLobby">팀 변경</button>
        <button class="primary" data-raid="start">${icon('again',17)} 다시 도전</button></div>
      <div class="post-match">
        <button data-raid="share">${icon('copy',15)} 도전장 복사</button>
        ${won&&s.difficulty<2&&!s.rival?`<button data-raid="nextLevel">${levels[s.difficulty+1].name} 도전 ${icon('right',14)}</button>`:
        s.hunt&&!won?`<button data-raid="hunts" data-id="${s.hunt.id}" data-list>패턴별 연습 ${icon('guard',15)}</button>`:
        fist&&!won&&!s.rival?`<button data-raid="${s.eclipse?'eclipseLab':'practice'}">${s.eclipse?'각성전 훈련':'패링 연습'} ${icon('guard',15)}</button>`:
        `<a href="#series">새벽선 이야기 ${icon('right',14)}</a>`}
      </div><div class="copy-area" role="status"></div>
      ${fist?parryCoach.report(s):''}`;
  }
  function settings(){
    return `${!AudioOutput?'<p class="raid-note sound-unavailable">이 브라우저에서는 전투 효과음을 재생할 수 없습니다. 소리 설정은 저장됩니다.</p>':''}
      <div class="switch-list">
      <label>게임 소리<input type="checkbox" data-mix-master ${nexusMix.muted?'':'checked'}></label>
      ${nexusMix.controls(mode==='lobby')}
      <label>전투 효과음<input type="checkbox" data-pref="sfx" ${nexusMix.muted?'disabled':prefs.sfx?'checked':''}></label>
      <label>효과음 크기 <span><output>${Math.round(prefs.fxLevel*100)}%</output>
        <input type="range" min="0" max="100" step="5" data-pref="fxLevel" value="${Math.round(prefs.fxLevel*100)}"></span></label>
      <label>화면 흔들림 <span><output>${Math.round(prefs.shake*100)}%</output>
        <input type="range" min="0" max="100" step="5" data-pref="shake" value="${Math.round(prefs.shake*100)}"></span></label>
      <label>화면 움직임 줄이기<input type="checkbox" data-pref="reduced" ${prefs.reduced?'checked':''}></label>
      <label>섬광 줄이기<input type="checkbox" data-pref="dim" ${prefs.dim?'checked':''}></label>
      ${fist?`<label>타격 진동 <input type="checkbox" data-pref="rumble" ${prefs.rumble?'checked':''}></label>
        <p class="raid-note">진동은 지원하는 패드와 휴대폰에서 전투와 훈련 중에만 울립니다.</p>`:''}
      </div>
      <p class="raid-note">${storageOK?'전투 기록과 설정은 이 브라우저에 저장됩니다.':'브라우저 저장소를 사용할 수 없어 이 창에서만 기록됩니다.'}</p>
      ${mode==='lobby'?`<a class="secondary wide change-battle" href="#${fist?'rail':'raid'}">${fist?'선로 회피 모드':'1인칭 패링 모드'}로 전환 ${icon('right',17)}</a>`:''}`;
  }
  function closePanel(){
    if(!dialog?.open)return;
    nexusMix.stopSample();nexusMix.rest(false);
    const close=panel;panel='';dialog.close();dialog.innerHTML='';
    viaWelcome=false;
    previous=performance.now();
    if(['report','growth','welcome','hunts'].includes(close)&&mode==='result')lobby();
    else if(oldFocus?.isConnected)oldFocus.focus({preventScroll:true});
    if(fist&&mode==='lobby'&&['rush','leaveRun'].includes(close)){
      const row=sel('.duel-paths'),focused=row.contains(document.activeElement);
      row.outerHTML=duelPanels.paths(campaign.data,runs.read().active);
      if(focused)sel('[data-raid="rush"]').focus({preventScroll:true});
    }
    oldFocus=null;
  }
  let panelDown=null;
  function show(key){
    if(!root||!game&&['pause','report'].includes(key))return;
    if(!dialog.open)oldFocus=document.activeElement;
    panelDown=null;
    if(!['growth','hunts'].includes(key))viaWelcome=false;
    nexusMix.stopSample();
    if(mode==='battle')nexusMix.rest(true);
    panel=key;
    const label={welcome:'출격 보상',growth:'영웅 성장',hunts:'보스 도전',worlds:'영웅 스토리 · 세계 원정',mission:fist?duelModes.foes[missionId].name:'',rush:'오늘의 연전',leaveRun:'연전 포기',guide:'조작법',records:'전투 기록',replays:'내 전투 다시 보기',skills:fist?'영웅 도감':'영웅 스킬',settings:'전투 설정',pause:'일시 정지',report:game?.kind==='request'?'오늘의 의뢰':game?titleFor(game):'',today:'오늘의 팀',ticket:'새벽선 승차권',versus:'친구 대결'}[key];
    const content={
      guide,records,skills:skillList,settings,report,today,ticket,versus,
      growth:()=>growthUI.render(growth,growthView,day(),selected),
      welcome:()=>welcomeUI.render(growth,welcomeView,day(),crew()),
      hunts:()=>huntPanels.detail(hunts,huntId,huntLevel,day(),pending===-1?selected:[],growth.read()),
      replays:()=>replayView.library(archive),
      worlds:()=>duelPanels.atlas(campaign),mission:()=>duelPanels.mission(campaign,stage(missionId)),
      rush:()=>duelPanels.rush(runs,selected,prefs.mode,day()),leaveRun:()=>duelPanels.confirmLeave(leaving),
      pause:()=>`<div class="pause-crew">${game.team.map(i=>art('person-'+i*3)).join('')}</div>
        <p class="raid-conclusion">${game.school?'전투 배우기 · '+(game.school.step+1)+'단계':game.arsenal?.lab?'영웅 연습 중':game.hunt?game.hunt.name+' · '+(game.practice?'패턴 연습':game.level.name):game.practice?'패링 연습 중':`남은 시간 ${(R.roundTime-game.time).toFixed(1)}초　·　${game.level.name}`}</p>
        ${game.kind==='rush'?duelPanels.equipped(game.perks)+'<p class="rush-how">나가면 이번 전투 시작 시점부터 이어 할 수 있어요.</p>':''}
        ${game.kind==='request'?`<p class="raid-note">${game.memory.scene} · ${game.memory.how}</p>`:''}
        <button class="primary wide" data-raid="continue">${icon('play',19)} 계속하기</button>
        <div class="raid-row"><button class="secondary" data-raid="guide">조작법</button><button class="secondary" data-raid="settings">설정</button></div>
        ${game.school&&growth.warning?`<p class="g-warning">${growth.warning}</p>`:''}
        ${game.chapter?`<a class="arc-library" href="${chronicleUI.href(game.foe.id,game.memory?0:1)}">전투를 끝내고 이야기로 돌아가기</a>`:''}
        <button class="exit-run" data-raid="backLobby">${game.school?game.school.known===firstLesson.steps.length||growth.warning?'훈련 나가기':'진행 저장 후 나가기':'전투를 끝내고 팀 편성으로'}</button>`
    };
    dialog.className='raid-panel panel-'+key;
    if(key==='report'&&game.hunt&&!game.drill)dialog.classList.add('hunt-report');
    if(key==='skills'&&fist)dialog.classList.add('hero-skills');
    dialog.innerHTML=`<div class="panel-content">
      <div class="panel-head"><h2 id="raid-panel-title">${label}</h2>
      ${(key==='growth'||key==='welcome')?growthUI.wallet(growth.data):''}
      ${key==='report'&&tape&&game.outcome==='win'?`<button data-raid="highlights" class="reel-preview" data-id="-1">${icon('play',14)}명장면</button>`:''}
      ${iconControl('dismiss','close','닫기')}</div>${content[key]()}
      ${!['pause','report','leaveRun','hunts','growth','welcome'].includes(key)?`<button class="secondary wide panel-return" data-raid="dismiss">${mode==='battle'?'일시 정지로 돌아가기':key==='mission'?'세계 원정으로':key==='replays'?'전투 기록으로':key==='ticket'?mode==='result'?'전투 결과로':'승차권 목록으로':'닫기'}</button>`:''}</div>`;
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
    const focusTarget=dialog.querySelector('[data-raid="growHero"][aria-pressed=true],.book-tabs button[aria-pressed=true],[data-invite],.primary:enabled')||dialog.querySelector('.w-tabs button[aria-pressed=true],.w-goals button:enabled')||dialog.querySelector('button');
    focusTarget?.focus({preventScroll:true});
  }
  function dismiss(){
    if(viaWelcome){show('welcome');return;}
    if((panel==='growth'||panel==='welcome')&&mode==='result'){show('report');return;}
    if(panel==='replays'){show('records');sel('[data-raid="replays"]').focus();return;}
    if(panel==='leaveRun'){show('rush');return;}
    if(panel==='mission'){
      show('worlds');sel(`[data-raid="mission"][data-id="${missionId}"]`)?.focus();return;
    }
    if(panel==='ticket'){
      show(mode==='result'?'report':'records');
      dialog.scrollTop=bookScroll;
      dialog.querySelector(`[data-raid="ticket"][data-id="${bookFocus}"]`)?.focus({preventScroll:true});
      return;
    }
    if(mode==='battle'&&panel!=='pause')show('pause');else closePanel();
  }
  function pause(){
    stopMotor();
    impacts?.cancelPull();
    if(reel){reel.paused=true;reel.update();return;}
    if(mode==='battle'&&!panel){
      swipe=pointer=powerSource=null;
      if(fist){duelReplay.act(game,tape,'release');duelReplay.act(game,tape,'cancel');}
      show('pause');
    }
  }
  function startReplay(id,slow,cuts=false){
    const player=id===-4?duelReplay.demonstration(null,heroBook.roster(selected,heroView),0,day()):
      id===-3?duelReplay.demonstration(huntId,selected,huntLevel,day()):
      duelReplay.player(id===-2?duelReplay.example:id===-1?tape:archive.data.recent[id]);
    if(!player){
      if(!panel)show('guide');
      sel('.replay-error').textContent='현재 버전과 맞지 않는 기록이라 재생할 수 없어요.';
      return;
    }
    const first=cuts&&player.highlights[0];
    reel={player,origin:panel,ended:game,index:id,viaCuts:!!first,paused:false,rate:slow?0:1,position:0,cut:-1,tail:0};
    mode='playback';
    closePanel();
    root.dataset.mode=mode;game=player.s;
    scene.reset(false,game);battleHud();
    reel.update=replayView.launch(root,reel);
    seekReplay(first?first.from:slow?duelReplay.cue(player,-R.hz):0,first?0:-1);
    sel('.raid-hud').focus({preventScroll:true});
  }
  function seekReplay(target,cut=-1){
    impacts?.cancelPull();
    reel.cut=cut;reel.tail=0;
    reel.position=clamp(target,0,reel.player.tape.frames);
    duelReplay.advanceTo(reel.player,reel.position);
    game.events.length=0;
    if(game.outcome)reel.paused=true;
    scene.seek(game,reel.player.timeline);
    hud.sync();hud.update();scene.draw(game,0);reel.update();
    previous=performance.now();
  }
  function advanceReplay(dt){
    if(reel.paused||dt<=0)return;
    const step=Math.min(dt,.25)*replayView.rates[reel.rate];
    // After a win the combat clock is final. Keep sampling presentation time
    // for the glove, recoil and title, including after pause and speed changes.
    if(reel.tail>0){
      const draw=Math.min(step,.25,reel.tail);
      scene.draw(game,draw);
      reel.tail-=draw;
      if(reel.tail<=0){reel.paused=true;reel.update();}
      return;
    }
    const clips=reel.player.highlights,clip=clips[reel.cut];
    const end=clip?.to??reel.player.tape.frames;
    reel.position=Math.min(end,reel.position+R.hz*step);
    duelReplay.advanceTo(reel.player,reel.position);
    flush();hud.update();scene.draw(game,step);
    if(game.outcome==='win')reel.tail=finishTime;
    else if(game.outcome||reel.position>=reel.player.tape.frames)reel.paused=true;
    else if(clip&&reel.position>=end&&clips[reel.cut+1]){
      seekReplay(clips[reel.cut+1].from,reel.cut+1);
      return;
    }
    reel.update();
  }
  function playback(action,value=0){
    if(!reel)return;
    if(action==='stopReplay'){
      const {origin,ended,index,viaCuts}=reel;
      impacts?.cancelPull();
      reel=null;game=ended;
      if(origin==='report'){
        mode='result';root.dataset.mode='ending';
        scene.reset(false,game);battleHud();hud.update();
      }else lobby();
      if(origin)show(origin);
      const from=origin==='skills'?'[data-raid="heroDemo"]':origin==='hunts'?'[data-raid="huntDemo"]':origin?`[data-raid="${viaCuts?'highlights':'playReplay'}"][data-id="${index}"]`:'[data-raid="showcase"]';
      sel(from)?.focus();
      return;
    }
    if(action==='cutReplay'||action==='toggleReplay'&&game.outcome&&!reel.tail){
      const cuts=action==='cutReplay'?reel.cut<0:reel.cut>=0;
      const first=cuts&&reel.player.highlights[0];
      seekReplay(first?first.from:0,first?0:-1);
      reel.paused=false;
    }else if(action==='toggleReplay')reel.paused=!reel.paused;
    if(action==='speed')reel.rate=(reel.rate+1)%replayView.rates.length;
    if(action==='scrub')seekReplay(game.frame+R.hz*value);
    if(action==='jumpReplay'){
      seekReplay(duelReplay.cue(reel.player,game.frame));
      reel.paused=false;reel.rate=0;
    }
    previous=performance.now();reel.update();
  }
  async function copyResult(){
    const s=game;
    const code=R.invite(s);
    const lines=[`NEXUS ${s.hunt?.name||'검표관 베른'} ${s.hunt?'· 보스 도전':s.eclipse?'· 각성전':fist?'· 패링':'· 선로'} · ${s.level.name} · ${titleFor(s)}`,
      `${s.team.map(id=>heroes[id].name).join(' × ')}　/　${s.combo.name}`,
      `${number(R.rating(s).points)}점 · ${s.time.toFixed(1)}초 · 완벽 ${s.eclipse?'대응':fist?'패링':'회피'} ${s.stats.perfect}회`,
      '같은 셋으로 내 기록을 깰 수 있을까?',`친구 대결에 입력　${code}`];
    if(location.protocol==='https:'&&!['localhost','127.0.0.1','[::1]'].includes(location.hostname)){
      lines.push(location.origin+location.pathname+'#raid/'+code);
    }
    const text=lines.join('\n');
    const box=sel('.copy-area');
    try{await navigator.clipboard.writeText(text);box.textContent='도전장을 복사했어요. '+code;}
    catch{
      box.innerHTML='<textarea readonly aria-label="복사용 전투 결과"></textarea>';
      const area=box.querySelector('textarea');area.value=text;area.select();
    }
  }

  function refreshSettings(){
    root.classList.toggle('reduce-motion',!!prefs.reduced);
    root.classList.toggle('dim-flash',!!prefs.dim);
    if(master)master.gain.value=mix();
    if(!prefs.rumble)stopMotor();
    const volume=sel('[data-raid="volume"]');
    if(volume){
      const title=nexusMix.muted?'소리 켜기':'소리 끄기';
      volume.setAttribute('aria-label',title);volume.title=title;
      volume.innerHTML=icon(nexusMix.muted?'silent':'sound',20);
    }
    const check=sel('[data-mix-master]');
    if(check)check.checked=!nexusMix.muted;
    const effects=sel('[data-pref=sfx]');
    if(effects){
      effects.checked=prefs.sfx&&!nexusMix.muted;
      effects.disabled=nexusMix.muted;
    }
  }
  function preference(e){
    if(e.target.hasAttribute('data-invite')){previewInvite();return;}
    const input=e.target,option=input.dataset.pref;
    if(input.hasAttribute('data-mix-master')){nexusMix.toggle();return;}
    if(!['sfx','reduced','dim','shake','fxLevel','rumble'].includes(option))return;
    if(option==='shake'||option==='fxLevel'){
      prefs[option]=clamp(Number(input.value)/100,0,1);
      input.previousElementSibling.value=input.value+'%';
    }else prefs[option]=input.checked;
    refreshSettings();persist();
    if(option==='sfx'&&prefs.sfx){unlock();fx('tap');}
  }
  function previewVolume(e){
    if(e.target.dataset?.pref==='fxLevel'&&prefs.sfx&&prefs.fxLevel){
      unlock();fx(fist?'punch':'tap',{count:1});
    }
  }
  function click(e){
    // A touch can synthesize a zero-detail click, especially just after mouse
    // input. Only genuine keyboard / assistive activation uses this fallback.
    if(fist&&e.detail===0&&!e.pointerType&&!e.sourceCapabilities?.firesTouchEvents&&mode==='battle'&&!panel){
      const key=e.target.closest('[data-block],[data-punch],[data-lean]');
      if(key?.dataset.lean){boxing(key.dataset.lean);return;}
      if(key?.hasAttribute('data-block')){boxing('guard');boxing('release');return;}
      if(key){boxing('attack',Number(key.dataset.punch));boxing('lift');return;}
    }
    const b=e.target.closest('[data-raid]');
    if(!b||b.disabled||panel&&!dialog.contains(b))return;
    const action=b.dataset.raid,id=Number(b.dataset.id);
    if(['lane','punch','skill'].includes(action)){
      if(action==='lane'&&e.detail>0&&skipClick)return;
      combat(action,id);return;
    }
    if(action==='volume'){
      nexusMix.toggle();
    }
    unlock();
    if(!['start','awaken','huntStart','huntLab','swapPattern','nextLevel'].includes(action))fx('tap');
    if(action==='welcome'||/^w[A-Z]/.test(action)){welcomeAction(action,id,b);return;}
    switch(action){
      case 'guide':case 'records':case 'settings':case 'today':case 'versus':case 'replays':show(action);break;
      case 'arcLesson':{
        if(!fist)break;
        const options=chronicle.lesson(growth.read(),id,crew());
        if(options)start(null,true,options);
        break;
      }
      case 'requestRetry':
        if(fist&&mode==='result'&&game.kind==='request')dispatch(game.day,game.memory.part,game.memory.choice);
        break;
      case 'arcRetry':
        if(fist&&mode==='result'&&game.chapter)chapter(game.foe.id,game.memory?0:1,true,game.storyReply);
        break;
      case 'growth':{
        if(!fist)break;
        const v=growth.read();
        growthView=growthUI.view(v,heroes[id]?id:selected[0]??0,b.dataset.tab);
        if(growthCore.gear[b.dataset.item])growthView.item=Number(b.dataset.item);
        show('growth');break;
      }
      case 'arcEquip':case 'growHero':case 'growTab':case 'growSlot':case 'growItem':
      case 'growForge':case 'growEquip':case 'growSkill':{
        if(!fist||panel!=='growth')break;
        const scroll=dialog.scrollTop;
        const changed=growthUI.act(growth,growthView,action,id,b.dataset);
        if(changed&&mode==='lobby'){
          refreshEntry();
          sel('.team-notes [data-raid="growth"]').outerHTML=growthUI.entry(growth.data);
          if(!viaWelcome)oldFocus=sel('.team-notes [data-raid="growth"]');
        }
        show('growth');
        dialog.scrollTop=scroll;
        const next=dialog.querySelector(`[data-raid="${action}"][data-id="${id}"]`);
        if(next&&!next.disabled)next.focus({preventScroll:true});
        break;
      }
      case 'growLab':
        if(fist&&panel==='growth')start(null,true,{team:heroBook.front(selected,growthView.id),kind:'eclipse',lab:true});
        break;
      case 'skills':{
        if(fist){
          const crew=mode==='result'?game.team:R.valid(selected)?selected:R.setup;
          const tab=game?.arsenal?.lab&&heroView?.tab==='union'?'union':'hero';
          heroView={tab,id:crew[0],key:R.link(crew).key};
          if(mode==='result')closePanel();
        }
        show('skills');break;
      }
      case 'heroPage':case 'unionPage':case 'viewHero':case 'viewUnion':{
        if(!fist||panel!=='skills')break;
        if(action==='heroPage'||action==='unionPage')heroView.tab=action==='heroPage'?'hero':'union';
        if(action==='viewHero'&&heroes[id])heroView.id=id;
        if(action==='viewUnion'&&heroBook.keys.includes(b.dataset.id))heroView.key=b.dataset.id;
        show('skills');
        const target=action.startsWith('view')?`[data-raid="${action}"][data-id="${b.dataset.id}"]`:`[data-raid="${action}"]`;
        dialog.querySelector(target)?.focus({preventScroll:true});
        break;
      }
      case 'heroDemo':if(fist&&panel==='skills')startReplay(-4,false,true);break;
      case 'heroLab':case 'heroEquip':{
        if(!fist||panel!=='skills')break;
        const team=heroBook.roster(selected,heroView);
        if(action==='heroLab')start(null,true,{team,kind:'eclipse',lab:true});
        else{selected=team;pending=-1;closePanel();updateTeam();sel('.deploy').focus({preventScroll:true});}
        break;
      }
      case 'repeatHero':case 'nextHero':case 'deployHero':{
        if(!game?.arsenal?.lab||panel!=='report')break;
        const team=game.team.slice();
        if(action==='deployHero'){
          selected=team;pending=-1;persist();start(null,false,{team,kind:'eclipse'});
        }else{
          const next=action==='nextHero'?heroBook.front(team,(team[0]+1)%6):team;
          start(null,true,{team:next,kind:'eclipse',lab:true});
        }
        break;
      }
      case 'hunts':case 'viewHunt':
        if(!fist||!huntCore.valid(id))break;
        if(action==='hunts')huntLevel=mode==='result'&&game?.hunt?game.difficulty:prefs.mode;
        if(mode==='result')closePanel();
        huntId=id;show('hunts');
        if(action==='viewHunt')sel(`[data-raid="viewHunt"][data-id="${id}"]`).focus({preventScroll:true});
        if(b.hasAttribute('data-list')){
          const list=sel('.hunt-practice');
          list.open=true;
          list.querySelector('summary').focus({preventScroll:true});
          list.scrollIntoView({block:'start'});
        }
        break;
      case 'huntDemo':if(fist&&panel==='hunts')startReplay(-3,false,true);break;
      case 'swapPattern':
        if(game?.hunt&&panel==='report'&&game.huntResult?.next===id)start(null,false,{...rematch(),opener:id});
        break;
      case 'huntStart':if(fist&&panel==='hunts')start(null,false,{...huntCore.config(huntId),difficulty:huntLevel});break;
      case 'huntLab':if(fist&&panel==='hunts')start(null,true,{...huntCore.training(huntId,id),difficulty:huntLevel});break;
      case 'playReplay':startReplay(id,b.dataset.slow==='1');break;
      case 'showcase':startReplay(-2,false,true);break;
      case 'highlights':startReplay(id,false,true);break;
      case 'retryLesson':{
        const lesson=reel?.player.lesson||game.lesson||duelReplay.lesson(game);
        if(lesson){reel=null;start(null,true,lesson);}
        break;
      }
      case 'scrub':case 'speed':case 'toggleReplay':case 'jumpReplay':case 'stopReplay':case 'cutReplay':
        playback(action,id);break;
      case 'worlds':
        if(mode==='result')closePanel();
        show('worlds');break;
      case 'mission':
        if(duelModes.unlocked(campaign.read(),id)){
          if(mode==='result')closePanel();
          missionId=id;show('mission');
        }
        break;
      case 'sortie':
        if(duelModes.unlocked(campaign.read(),id))start(null,false,stage(id));
        break;
      case 'rush':
        if(mode==='result')closePanel();
        show('rush');break;
      case 'leaveRun':leaving=id;show('leaveRun');break;
      case 'abandon':duelRush.abandon(runs,id);show('rush');break;
      case 'benefit':
        duelRush.select(runs,Number(b.dataset.run),Number(b.dataset.stop),id);
        if(mode==='result')closePanel();
        show('rush');break;
      case 'runFight':{
        if(!id&&(day()!==Number(b.dataset.day)||!duelRush.prepare(runs,day(),selected,prefs.mode))){show('rush');break;}
        const run=runs.read().active;
        if(run&&!run.wait&&(!id||run.serial===id))start(null,false,duelRush.config(run));
        else show('rush');
        break;
      }
      case 'fightRival':{
        const quick=fist&&welcomeCore.parse(sel('[data-invite]').value);
        if(quick){speedRun(quick);break;}
        const rival=R.parseInvite(sel('[data-invite]').value,day());
        if(rival)start(rival);else previewInvite();
        break;
      }
      case 'demoChallenge':{
        const rival=fist&&R.parseInvite(demoCode,day());
        if(rival)start({...rival,demo:true});
        break;
      }
      case 'startDay':
        if(b.dataset.id!==T.daily(day())){show('today');return;}
        selected=T.all[b.dataset.id].crew.slice();pending=-1;persist();start();break;
      case 'ticket':
        activeTicket=T.all[b.dataset.id];bookFocus=b.dataset.id;bookScroll=dialog.scrollTop;
        show('ticket');break;
      case 'random':shuffle();break;
      case 'swapOrder':{
        if(!fist||!R.valid(selected)||![0,1].includes(id))break;
        const order=sel('.order-controls');
        [selected[id],selected[id+1]]=[selected[id+1],selected[id]];
        updateTeam();
        const cards=order.querySelectorAll('div');
        order.insertBefore(cards[id+1],cards[id]);
        order.insertBefore(b,cards[id]);
        order.querySelectorAll('div').forEach((card,i)=>card.querySelector('b').textContent=`${i+1}타 · ${heroes[selected[i]].name}`);
        order.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-label',`${heroes[selected[i]].name}, ${heroes[selected[i+1]].name} 순서 바꾸기`));
        const damage=sel('.order-damage').querySelectorAll('b');
        damage[0].textContent=number(teamDamage());
        damage[1].textContent=number(teamDamage(true));
        const note=sel('.book-explain');
        note.textContent=heroBook.roster(selected,heroView).map(i=>heroes[i].name).join(' · ')+' 순서로 연습해요. 선두로 편성하면 이 순서로 팀을 저장합니다.';
        b.focus({preventScroll:true});break;
      }
      case 'pick':pick(id);break;
      case 'level':
        prefs.mode=id;persist();
        root.querySelectorAll('[data-raid="level"]').forEach((el,i)=>el.setAttribute('aria-pressed',i===id));
        break;
      case 'learn':
        if(fist)start(null,true,{kind:'eclipse',team:R.setup,difficulty:0,school:true});
        break;
      case 'lessonFight':
        if(fist)start(null,false,{kind:'eclipse',team:crew(),difficulty:0});
        break;
      case 'practice':if(fist)start(null,true);break;
      case 'drill':if(fist)start(null,true,{drill:true});break;
      case 'powerLesson':if(fist)start(null,true,{powerLesson:true});break;
      case 'eclipseLab':if(fist)start(null,true,{kind:'eclipse',drill:true});break;
      case 'awaken':if(fist)start(null,false,{kind:'eclipse'});break;
      case 'beatDemo':if(fist)tryDemo();break;
      case 'start':start(game?.rival,false,rematch());break;
      case 'nextLevel':
        prefs.mode=Math.min(levels.length-1,(game?.difficulty??prefs.mode)+1);persist();start(null,false,{...rematch(),difficulty:prefs.mode});
        break;
      case 'dismiss':dismiss();break;
      case 'continue':closePanel();break;
      case 'backLobby':closePanel();if(mode!=='lobby')lobby();break;
      case 'pause':pause();break;
      case 'share':copyResult();break;
      case 'loadTeam':
        selected=b.dataset.id.split('').map(Number);
        pending=-1;closePanel();updateTeam();sel('.deploy').focus({preventScroll:true});break;
    }
  }
  let skipClick=false;
  function pointerStart(e){
    if(fist){
      if(mode!=='battle'||panel||![0,2].includes(e.button))return;
      const target=e.target.closest('[data-block],[data-punch],[data-lean]');
      if(!target)return;
      e.preventDefault();
      if(e.button===2||target.hasAttribute('data-block')){
        if(pointer!==null)return;
        pointer=e.pointerId;
        target.setPointerCapture?.(pointer);
        boxing('guard');
      }else if(target.dataset.lean){
        boxing(target.dataset.lean);
      }else if(game.eclipse&&e.pointerType!=='mouse'&&target.classList.contains('arena-hit')&&game.flow==='swing'&&game.attack.tech==='dodge'){
        if(swipe)return;
        swipe={x:e.clientX,y:e.clientY,id:e.pointerId};
        target.setPointerCapture?.(swipe.id);
      }else{
        target.setPointerCapture?.(e.pointerId);
        boxing('attack',Number(target.dataset.punch),'ptr'+e.pointerId);
      }
      return;
    }
    if(e.button!==0||mode!=='battle'||panel||!e.target.closest('[data-raid="lane"]'))return;
    if(pointer)return;
    skipClick=false;
    pointer={x:e.clientX,y:e.clientY,id:e.pointerId,button:e.target};
    e.target.setPointerCapture?.(e.pointerId);
  }
  function pointerMove(e){
    if(fist&&swipe?.id===e.pointerId&&!panel){
      const dx=e.clientX-swipe.x;
      if(Math.abs(dx)>25&&Math.abs(dx)>Math.abs(e.clientY-swipe.y)){
        swipe=null;
        if(game.flow==='swing'&&game.attack.tech==='dodge')boxing(dx>0?'right':'left');
      }
      return;
    }
    if(fist||!pointer||pointer.id!==e.pointerId||!game||panel)return;
    const dx=e.clientX-pointer.x;
    const limit=clamp(scene.frame.gap*.26,25,55);
    if(Math.abs(dx)>=limit&&Math.abs(dx)>Math.abs(e.clientY-pointer.y)){
      combat('lane',game.lane+Math.sign(dx));
      pointer.x=e.clientX;pointer.y=e.clientY;skipClick=true;
    }
  }
  function pointerEnd(e){
    if(fist){
      if(swipe?.id===e.pointerId){if(e.type==='pointerup')pointerMove(e);swipe=null;}
      if(pointer===e.pointerId){pointer=null;boxing('release');}
      if(powerSource==='ptr'+e.pointerId)boxing(e.type==='pointerup'?'lift':'cancel',-1,powerSource);
      return;
    }
    if(!pointer||pointer.id!==e.pointerId)return;
    if(e.type!=='pointercancel'){
      pointerMove(e);
      if(!skipClick)combat('lane',Number(pointer.button.dataset.id));
    }
    pointer=null;skipClick=true;
  }
  function keyup(e){
    if(fist&&powerSource===e.code&&mode==='battle'&&!panel){
      e.preventDefault();boxing('lift',-1,e.code);
    }
    if(fist&&['Space','KeyK'].includes(e.code)&&mode==='battle'&&!panel){
      e.preventDefault();boxing('release');
    }
  }
  function keydown(e){
    if(storyFilm.showing())return;
    if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
    if(panel){
      if(panel==='pause'&&e.code==='KeyP'&&!e.repeat){e.preventDefault();closePanel();}
      return;
    }
    if(reel){
      if(e.code==='Escape'){e.preventDefault();playback('stopReplay');return;}
      if(e.code==='KeyH'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&reel.player.highlights.length){
        e.preventDefault();playback('cutReplay');return;
      }
      if(e.code==='Enter'&&!e.repeat&&!e.target.closest?.('button,input')&&game.outcome&&!reel.tail&&(reel.index===-4||reel.index===-3||reel.player.tape===duelReplay.example)){
        e.preventDefault();tryDemo();return;
      }
      if(e.code==='ArrowLeft'||e.code==='ArrowRight'){
        e.preventDefault();playback('scrub',e.code==='ArrowLeft'?-2:2);
      }
      if(e.code==='KeyP'||e.code==='Space'&&!e.target?.matches?.('button:focus-visible')){
        e.preventDefault();if(!e.repeat)playback('toggleReplay');
      }
      return;
    }
    if(mode==='lobby'){
      if(e.key==='Escape'&&pending!==-1){pending=-1;updateTeam();}
      if(e.key==='Enter'&&!e.repeat&&!e.target.closest?.('button, a, input'))(sel('.ls-start')||sel('.deploy')).click();
      return;
    }
    if(mode!=='battle')return;
    const key=e.code;
    const castKeys={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2,KeyQ:0,KeyW:1,KeyE:2};
    if(fist){
      if((game.eclipse||game.arsenal.trial?.id===3)&&['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(key)){
        e.preventDefault();
        if(!e.repeat)boxing(key==='KeyA'||key==='ArrowLeft'?'left':'right');
        return;
      }
      if(!['Space','KeyK','KeyJ','KeyF','Enter','KeyP','Escape'].includes(key)&&!(key in castKeys))return;
      if((key==='Enter'||key==='Space')&&e.target?.matches?.('button:focus-visible'))return;
      e.preventDefault();
      if(e.repeat)return;
      if(key==='Escape'||key==='KeyP')pause();
      else if(key==='Space'||key==='KeyK')boxing('guard');
      else boxing('attack',castKeys[key]??-1,key);
      return;
    }
    if(!['ArrowLeft','ArrowRight','KeyA','KeyD','Space','KeyP','Escape'].includes(key)&&!(key in castKeys))return;
    e.preventDefault();
    if(e.repeat)return;
    if(key==='Escape'||key==='KeyP'){pause();return;}
    if(key==='Space')combat('punch');
    else if(key in castKeys)combat('skill',castKeys[key]);
    else combat('lane',game.lane+(['ArrowLeft','KeyA'].includes(key)?-1:1));
  }
  // Poll edges, never repeat a cast when the player holds a button down.
  function pollPad(now){
    if(!navigator.getGamepads||document.hidden||(!hasPad&&now-padTime<450))return;
    padTime=now;
    try{pad=Array.from(navigator.getGamepads()).find(p=>p?.connected&&p.mapping==='standard');}catch{return;}
    if(hasPad!==!!pad){
      hasPad=!!pad;lastButtons=[];
      if(hasPad&&mode==='lobby'&&!panel&&!root.contains(document.activeElement))sel('.ls-start')?.focus({preventScroll:true});
      if(fist&&hud&&game){
        hud.padState(hasPad);
        if(!hasPad){boxing('release');if(powerSource?.startsWith('pad'))boxing('cancel',-1,powerSource);}
      }else if(hud&&game)hud.skills.forEach(({el},i)=>setText(el.querySelector('kbd'),skillKey(i)));
    }
    if(!pad)return;
    const buttons=pad.buttons.map(b=>b.pressed);
    buttons[14]||=pad.axes[0]<-.5;buttons[15]||=pad.axes[0]>.5;
    buttons[12]||=pad.axes[1]<-.5;buttons[13]||=pad.axes[1]>.5;
    const press=i=>buttons[i]&&!lastButtons[i];
    if(worldBoard.visible())worldBoard.pad(press);
    else if(storyFilm.showing())storyFilm.pad(press);
    else if(reel){
      if(press(1))playback('stopReplay');
      else if(press(9)&&game.outcome&&!reel.tail&&(reel.index===-4||reel.index===-3||reel.player.tape===duelReplay.example))tryDemo();
      else if(press(0)||press(9))playback('toggleReplay');
      else if(press(14)||press(15))playback('scrub',press(14)?-2:2);
      else if(press(2))playback('speed');
      else if(press(3))playback('jumpReplay');
      else if(press(5)&&reel.player.highlights.length)playback('cutReplay');
    }else if(fist&&mode==='battle'&&!panel){
      if((game.eclipse||game.arsenal.trial?.id===3)&&(press(14)||press(15)))boxing(press(14)?'left':'right');
      if(press(4))boxing('guard');
      if(!buttons[4]&&lastButtons[4])boxing('release');
      [0,2,3,1].forEach((btn,index)=>{
        if(press(btn))boxing('attack',index-1,'pad'+btn);
        if(lastButtons[btn]&&!buttons[btn])boxing('lift',-1,'pad'+btn);
      });
      if(press(9))pause();
    }else if(mode==='battle'&&!panel){
      if(press(14))combat('lane',game.lane-1);
      if(press(15))combat('lane',game.lane+1);
      [2,3,1].forEach((btn,i)=>{if(press(btn))combat('skill',i);});
      if(press(0))combat('punch');
      if(press(9))pause();
    }else if(panel||mode==='lobby'){
      const buttonsList=[...(panel?dialog:sel('.raid-ui')).querySelectorAll('button:enabled, a, input, summary')].filter(b=>b.offsetWidth);
      const index=buttonsList.indexOf(document.activeElement);
      const focus=buttonsList[index];
      const adjust=focus?.type==='range'&&(press(14)||press(15));
      const step=press(12)||press(14)?-1:press(13)||press(15)?1:0;
      if(adjust){
        press(14)?focus.stepDown():focus.stepUp();
        focus.dispatchEvent(new Event('input',{bubbles:true}));
        focus.dispatchEvent(new Event('change',{bubbles:true}));
      }else if(step&&buttonsList.length)buttonsList[(index+step+buttonsList.length)%buttonsList.length].focus();
      if(press(0)&&index>=0)buttonsList[index].click();
      else if(panel&&(press(1)||press(9)))dismiss();
      else if(!panel&&press(9))start(null,false,fist?{kind:'eclipse'}:{});
    }
    lastButtons=buttons;
  }
  function onResize(){
    if(!root)return;
    scene.resize();
    root.dataset.wide=String(scene.frame.wide);
    root.style.setProperty('--weak',scene.frame.weak+'px');
    root.style.setProperty('--gaplane',scene.frame.gap+'px');
    if(hud&&game?.eclipse)hud.update();
    scene.draw(game,0);
  }
  let currentDay=day();
  function tick(now){
    if(!root)return;
    frame=requestAnimationFrame(tick);
    pollPad(now);
    if(document.hidden||worldBoard.visible()||panel||storyFilm.showing()){previous=now;return;}
    const dt=Math.max(0,(now-previous)/1000);
    if(mode==='lobby'){
      if(dt<(prefs.reduced?.18:.031))return;
      if(currentDay!==day()){
        currentDay=day();
        sel('.bonus-today').outerHTML=dailyBadge();
        root.querySelectorAll('.pick-boost').forEach((b,id)=>b.hidden=id!==featured());
        if(fist){
          refreshEntry();
          sel('.hunt-entry').outerHTML=huntPanels.entry(hunts,currentDay);
          root.querySelectorAll('.hunt-entry button').forEach(b=>b.disabled=sel('.deploy').disabled);
        }
      }
    }
    previous=Math.max(previous,now);
    if(reel){advanceReplay(dt);return;}
    if(mode==='battle'){
      if(dt>.85&&!game.practice){pause();return;}
      R.advance(game,game.practice?Math.min(dt,.25):dt);flush();hudUpdate();
    }else if(mode==='ending'){
      deadTime-=dt;
      if(deadTime<=0){
        mode='result';show('report');
        if(game.chapter&&game.arcPrize)storyFilm.play({id:game.foe.id,part:game.memory?0:1,
          end:true,pick:game.storyReply,reduced:prefs.reduced,sound:fx});
        return;
      }
    }
    scene.draw(game,dt);
  }
  function mount(){
    if(storageOK)Object.assign(prefs,read());
    if(!R.valid(selected))selected=prefs.team.slice();
    const ambient=$('#ambience');
    wasSound=!ambient.paused;if(wasSound)ambient.pause();
    main.innerHTML=`<section class="raid-root" aria-label="60초 보스전">
      <canvas class="raid-canvas" aria-hidden="true"></canvas>
      <div class="raid-ui"></div>
      <dialog class="raid-panel" aria-labelledby="raid-panel-title"></dialog>
    </section>`;
    root=main.querySelector('.raid-root');dialog=sel('.raid-panel');
    root.classList.toggle('parry-mode',fist);
    controller=new AbortController();
    const opt={signal:controller.signal};
    document.addEventListener('nexusvolume',refreshSettings,opt);
    root.addEventListener('click',click,opt);
    root.addEventListener('input',preference,opt);
    root.addEventListener('change',previewVolume,opt);
    root.addEventListener('pointerdown',pointerStart,opt);
    root.addEventListener('pointermove',pointerMove,opt);
    root.addEventListener('pointerup',pointerEnd,opt);
    root.addEventListener('pointercancel',pointerEnd,opt);
    if(fist){
      root.addEventListener('input',e=>{if(reel&&e.target.matches('[data-trace]'))seekReplay(e.target.valueAsNumber);},opt);
      root.addEventListener('lostpointercapture',pointerEnd,opt);
      root.addEventListener('contextmenu',e=>{if(mode==='battle'&&!panel)e.preventDefault();},opt);
      document.addEventListener('keyup',keyup,opt);
    }
    dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss();},opt);
    // A touch held when the dialog opens can send its final click to
    // the new backdrop. Only accept clicks that began in this panel.
    dialog.addEventListener('pointerdown',e=>{panelDown=e.target;},opt);
    dialog.addEventListener('click',e=>{
      const down=panelDown;panelDown=null;
      // Chromium can dispatch a touch click with detail 0 after a long hold.
      if((e.pointerType||e.detail)&&!down){e.preventDefault();e.stopPropagation();return;}
      if(e.target===dialog&&down===dialog)dismiss();
    },opt);
    document.addEventListener('keydown',keydown,opt);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();previous=performance.now();},opt);
    window.addEventListener('blur',pause,opt);
    window.addEventListener('pagehide',pause,opt);
    scene=(fist?parryScene:raidScene).create(sel('.raid-canvas'),prefs,rumble);
    currentDay=day();lobby();refreshSettings();
    const hashCode=location.hash.split('/')[1];
    const quick=fist&&welcomeCore.parse(hashCode);
    const arc=fist&&/^arc-([0-6])-([01])$/.exec(hashCode),equipment=fist&&/^gear-([0-5])$/.exec(hashCode);
    const request=fist&&/^request-([0-9]{1,7})-([01])-([01])$/.exec(hashCode);
    const forge=fist&&/^forge-([0-5])$/.exec(hashCode);
    if(fist&&(hashCode==='requests'||request||forge)){
      history.replaceState(null,'','#raid');
      if(request)dispatch(Number(request[1]),Number(request[2]),Number(request[3]));
      else if(forge){growthView=growthUI.view(growth.read(),Number(forge[1]),'gear');show('growth');}
      else worldBoard.show();
    }else if(arc||equipment||fist&&hashCode==='worlds'){
      history.replaceState(null,'','#raid');
      if(arc)chapter(Number(arc[1]),Number(arc[2]));
      else if(equipment){growthView=growthUI.view(growth.read(),Number(equipment[1]),'arc');show('growth');}
      else show('worlds');
    }else if(quick)welcome(2,quick);
    else if(R.parseInvite(hashCode,day())){
      show('versus');sel('[data-invite]').value=hashCode;previewInvite();
      sel('[data-raid="fightRival"]').focus({preventScroll:true});
    }
    resizeObserver=new ResizeObserver(onResize);resizeObserver.observe(root);
    previous=performance.now();frame=requestAnimationFrame(tick);
  }
  function unmount(){
    if(!root)return;
    nexusMix.start(null);
    stopMotor();
    controller.abort();resizeObserver.disconnect();
    cancelAnimationFrame(frame);
    if(dialog.open)dialog.close();
    if(master)master.gain.value=0;
    if(wasSound)$('#ambience').play().catch(()=>{sound=false;if(page!=='raid')renderHeader();});
    root=dialog=hud=game=scene=pointer=oldFocus=null;
    reel=tape=null;
    panel='';hasPad=false;lastButtons=[];skipClick=false;
  }
  return {mount,unmount};
}
const raidGame=(()=>{
  const modes=new Map();
  let active;
  return {
    mount(rail=false){
      if(!modes.has(rail))modes.set(rail,createRaidGame(!rail));
      active=modes.get(rail);active.mount();
    },
    unmount(){active?.unmount();active=null;}
  };
})();
