'use strict';
const serial=(()=>{
  const {episodes,channels,coda}=saga;
  const readable=id=>Number.isInteger(id)&&Boolean(episodes[id]);
  function readProgress(data,list){
    return {
      read:list('read',readable), last:readable(data.last)?data.last:0, operationDone:data.operationDone===true,
      messages:list('messages',i=>Number.isInteger(i)&&i>=0&&i<channels.length),
      large:data.large===true, choice:data.choice===1 || (data.choice!==0&&data.seen?.at?.(-1)===1)?1:0,
      positions:episodes.map(({id})=>{
        const value=data.positions?.[id];
        return Number.isFinite(value) && value>0 && value<1 ? value:0;
      })
    };
  }
  const label=e=>e.hero!=null?people[e.hero].name+' 개인편':'연합전 '+(e.id-5)+'부';
  const done=id=>progress.read.includes(id);
  const next=()=>!done(progress.last)?progress.last:episodes.find(e=>!done(e.id))?.id??0;
  const track=()=>`<div class="series-track" aria-label="${progress.read.length}화 읽음">
    ${episodes.map(e=>`<i class="${done(e.id)?'finished':''}"></i>`).join('')}</div>`;
  function resumeCard(){
    const e=episodes[next()];
    return `<button class="resume-card" data-action="series">${art('dawnline')}
      <span class="row-text"><small>시리즈 · ${progress.read.length} / 9화</small>
        <strong>${progress.read.length===9?'새벽선 전편 완독':`${e.id+1}화　${e.title}`}</strong>
        ${track()}</span>${icon('right',18)}</button>`;
  }
  function row(id,withBookmark){
    const e=episodes[id];
    return `<div class="result-row">
      <button data-action="episode" data-id="${id}">${art(e.art)}
      <span class="row-text"><strong>${e.title}</strong><small>새벽선 ${id+1}화 · ${label(e)}</small></span>
      ${!withBookmark?icon('right',17):''}</button>${withBookmark?bookmark('s'+id):''}</div>`;
  }
  function link(id){
    const e=episodes[id];
    return `<button class="series-link" data-action="episode" data-id="${id}">
      ${art(e.art,'',true)}<span class="row-text"><small>새벽선 · ${label(e)} · 전투 ${chronicle.rank(chronicleUI.book.data,id)}/2</small><strong>${e.title}</strong></span>${icon('right',18)}</button>`;
  }
  function tile(e){
    const {hero,id,title,art:img,intro}=e;
    const w=hero==null?null:worlds[people[hero].world];
    const pct=Math.round(100*progress.positions[id]);
    return `<article class="episode-card" style="--accent:${w?.color||'#f8c384'}">
      <button class="episode-cover" data-action="episode" data-id="${id}" aria-label="${id+1}화 ${title} 읽기">
        <span class="episode-still">${art(img,'',id>2)}
          <b class="episode-no">EP ${amount(id+1)}</b>
          ${done(id)?`<span class="read-flag">${icon('check',15)}읽음</span>`:pct?`<span class="read-flag">${pct}%</span>`:''}
        </span>
        <span class="episode-meta">${label(e)}${w?`<i></i>${w.name}`:''}</span>
        <strong>${title} ${icon('arrow',20)}</strong><span class="episode-intro">${intro}</span>
      </button>${chronicleUI.tile(id)}${bookmark('s'+id,true)}
    </article>`;
  }
  const badge=()=>`<span class="reading-score">${icon('book',17)} ${progress.read.length} / 9화 읽음</span>`;
  function render(){
    const id=next(),finished=progress.read.length===episodes.length;
    main.innerHTML=`<section class="archive-page series-page" aria-label="새벽선 시리즈">
      <div class="series-banner">
        ${art('dawnline','빗속에서 선로를 지키는 여섯 영웅')}
        <div class="banner-copy">
          <span class="eyebrow">NEXUS ORIGINAL　/　SERIES 02</span>
          <h1>새벽선</h1>
          <p>여섯 세계를 하나로 합치려는 검표관 베른.<br>내일을 지키기 위해 여섯 영웅이 첫차에 오른다.</p>
          <div class="banner-actions">
            <button class="primary" data-action="episode" data-id="${id}">${icon('book',19)}
              ${finished?'처음부터 다시 읽기':`${id+1}화 ${(progress.positions[id]||progress.read.length)?'이어 읽기':'읽기'}`}</button>
            <button class="secondary" data-action="vern">검표관 베른 ${icon('right',16)}</button>
          </div>
        </div>
      </div>
      <div class="series-context">
        <button data-action="mission">${icon('shard',17)} 프롤로그 <strong>사라진 7초</strong>${icon('right',15)}</button>
        <span>${progress.seen.length?`선택한 결말 ‘${endings[progress.choice].title}’에서 이어집니다.`:'개인편부터 읽어도 좋아요. 모든 회차가 열려 있습니다.'}</span>
      </div>
      ${chronicleUI.banner()}
      <div class="series-title"><h2>영웅 개인편 <small>6편</small></h2>${badge()}</div>
      <div class="episodes-grid">${episodes.slice(0,6).map(tile).join('')}</div>
      <div class="series-title"><h2>새벽선 연합전 <small>3편</small></h2><span class="series-note">7화부터 여섯 이야기가 이어집니다</span></div>
      <div class="episodes-grid">${episodes.slice(6).map(tile).join('')}</div>
      <button class="daily-hook" data-action="daily">${icon('daily',28)}
        <span class="row-text"><small>매일 자정 · 3분 추리</small>
        <strong>오늘의 사건에서 가짜 신호를 찾아보세요</strong></span>${icon('arrow',22)}</button>
    </section>`;
  }
  function vern(){
    return `<div class="hero-art">${art('vern','흰 가면과 황동 가위를 든 검표관')}
      <div><span class="eyebrow">VILLAIN　/　NO. 00</span><h2 id="dialog-title">검표관 베른</h2></div></div>
      <div class="reader-body">
        <div class="facts"><span>0번 승강장 · 전직 검표관</span><span>${icon('time',16)} 마지막 목격 04:44</span></div>
        <blockquote>“승객 한 명만 더 찾으면, 그때는 정시에 출발할 수 있습니다.”</blockquote>
        ${storyBlock('검표 가위',[
          '열두 해 전, 한재민이 몰던 마지막 열차에서 표를 검사하던 사람이다. 분실물 신고를 하러 온 아이들의 눈높이에 맞춰 앉느라 제복의 무릎이 늘 하얗게 닳아 있었다.',
          '지금은 황동 가위로 승차권에 구멍을 낸다. 구멍 하나에 작은 물건부터 한 사람의 미래까지 통째로 사라진다. 여섯 노선을 접어 그날 아침 딱 한 번의 선택을 고치려 한다.'
        ])}
        ${storyBlock('가짜 신호',['무전을 엿듣고 목소리를 복제해 가짜 지시를 내린다. 복제한 목소리에는 약점이 하나 있다. 참인 문장은 입 밖에 내지 못한다.'])}
        <div class="reader-actions"><button class="secondary" data-action="daily">오늘의 사건</button>
        <button class="primary" data-action="episode" data-id="6">연합전 읽기 ${icon('arrow',17)}</button></div>
      </div>`;
  }
  function radio(i=null){
    const all=progress.messages.length===6;
    return `<div class="epilogue">
      <div class="eyebrow">AFTER THE RIDE</div><h3>퇴근길 무전 <small>${progress.messages.length} / 6</small></h3>
      <p>${all?'모든 무전을 확인했어요. 마지막 수신 기록이 열렸습니다.':'각 주인공의 무전을 확인하면 쿠키 장면이 열려요.'}</p>
      <div class="channels">${worlds.map(w=>{
        const p=people[w.id*3];
        return `<button data-action="channel" data-id="${w.id}" aria-pressed="${w.id===i}">
          ${portrait(p)}${progress.messages.includes(w.id)?icon('check',16):''}${p.name}</button>`;
      }).join('')}</div>
      <div aria-live="polite">${i!=null?`<blockquote>“${channels[i]}”</blockquote>`:''}</div>
      ${all?`<button class="afterword-link" data-action="coda">${icon('sparkle',22)} <span class="row-text"><small>쿠키 장면</small><strong>야간 근무자 구함</strong></span>${icon('arrow',19)}</button>`:''}
    </div>`;
  }
  // The final chapter has one authored transmission. It uses the same truth
  // rules as daily cases and never affects the player's daily streak.
  let op,opState,opFeedback='';
  function operation(){
    if(!op){
      const base={count:2,claims:[[48,1],[8,0],[48,2],[6,1],[32,0],[1,1]]
        .map(([targets,n])=>({targets,kind:'count',n}))};
      op={...base,...puzzle.analyze(base)};
      opState=puzzle.blank();
    }
    if(progress.operationDone)return `<div class="special-transmission">
      <div class="eyebrow">${icon('check',17)} 신호 복구　/　한재민</div>
      <p>당신이 서윤과 라힘의 가짜 무전을 끊었다. 잡음이 걷히자 운동장의 함성이 들렸다. 기록 시각은 열두 해 전 가을이었다.</p>
      <p>“서윤아, 아빠 왔다! 저기 네가 맨 끝이구나. 저 녀석 달리는 것 좀 봐.”</p>
      <p>한참 웃던 남자가 숨을 골랐다. “혼자서도 바통을 끝까지 잘 들고 왔네. 아빠가 좀 늦었지.”</p>
      <p>서윤은 웃다가 소매로 눈을 꾹 눌렀다. 그날 사진의 맨 끝, 관중석에서 팔을 흔들던 조그만 점 하나가 생각났다.</p>
      <details><summary>어떻게 알아냈나요?</summary>마린이 진짜라면 레나도 진짜고, 마린이 가짜라면 레나도 가짜예요. 둘의 신호는 같으니 한 명만 가짜라고 한 서윤은 가짜입니다. 이제 가짜는 한 명만 남아 마린과 레나가 모두 가짜일 수 없어요. 둘 다 가짜라고 한 라힘이 나머지 한 명이에요.</details>
    </div>`;
    return `<details class="special-transmission" ${current()?.investigating?'open':''}>
      <summary data-action="toggleOperation">${icon('daily',20)}<span>작전에 합류하기<small>가짜 무전 2개를 끊으면 숨은 장면이 열립니다.</small></span>${icon('right',18)}</summary>
      <div class="op-prompt">진짜는 참말만, 가짜는 거짓말만 합니다. 가짜 둘을 골라 주세요.</div>
      <div class="op-grid">${op.claims.map((c,i)=>`<button data-action="opSignal" data-id="${i}"
          aria-pressed="${Boolean(opState.selected&(1<<i))}">${portrait(people[i*3])}
          <span><b>${people[i*3].name}</b> “${dailyGame.say(c)}”</span>${opState.selected&(1<<i)?icon('check',16):''}</button>`).join('')}</div>
      <div class="op-message" role="status">${opFeedback}</div>
      <div class="reader-actions">
        <button class="secondary" data-action="opHint">${icon('light',16)} 힌트</button>
        <button class="primary" data-action="opSubmit" ${puzzle.size[opState.selected]!==2?'disabled':''}>가짜 무전 끊기　${puzzle.size[opState.selected]} / 2</button>
      </div>
    </details>`;
  }
  function opAction(action){
    if(progress.operationDone||!op)return;
    current().investigating=true;
    const before=opState;
    opState=puzzle.move(opState,action,op);
    opFeedback='';
    if(opState.solved){
      progress.operationDone=true;save();
    }else if(action==='hint'){
      opFeedback='마린의 말을 보세요. 마린이 진짜인 경우와 가짜인 경우, 레나는 각각 어느 쪽일까요?';
    }else if(action==='submit'){
      const i=puzzle.bits(puzzle.violations(op.claims,opState.selected))[0];
      opFeedback=`${people[i*3].name}의 무전이 선택한 조합과 맞지 않아요. 다른 조합으로 시도해 보세요.`;
    }else if(before===opState){
      opFeedback='선택한 무전을 다시 눌러 해제할 수 있어요.';
    }
    const area=$('#operation');
    area.innerHTML=operation();
    if(opState.solved)area.scrollIntoView({block:'start'});
    else if(Number.isInteger(action))area.querySelector('[data-id="'+action+'"]').focus({preventScroll:true});
    else area.querySelector('.reader-actions').scrollIntoView({block:'nearest'});
  }
  function episode(id){
    const e=episodes[id],n=episodes[id+1],p=people[e.hero];
    return `<div class="hero-art">${art(e.art)}
      <div><span class="eyebrow">새벽선　/　EP ${amount(id+1)}　·　${label(e)}</span>
      <h2 id="dialog-title">${e.title}</h2></div></div>
      <div class="reader-body">
        <div class="chapter-line">
          ${p?`<button data-action="person" data-id="${p.id}">${portrait(p)}${p.name} · ${p.role} ${icon('right',14)}</button>`:
            `<button data-action="vern">${icon('people',17)} 검표관 베른 ${icon('right',15)}</button>`}
          <button data-action="typeSize" aria-pressed="${progress.large}">${icon('type',16)} 큰 글씨</button>
        </div>
        ${chronicleUI.ribbon(id)}
        <div data-rq-world="${id}">${worldBoard.signal(id)}</div>
        <div class="prose episode-text ${progress.large?'large':''}">${e.scenes.map(scene=>{
          const line=Array.isArray(scene)?scene[progress.choice]:scene;
          if(line==='@operation')return `<div id="operation">${operation()}</div>`;
          if(line.startsWith('@'))return chronicleUI.scene(id,line==='@relicBattle'?0:1);
          return line.startsWith('*')?`<h3>${line.slice(1)}</h3>`:`<p>${line}</p>`;
        }).join('')}</div>
        <div id="episode-end">${icon('sparkle',17)}${n?`${id+1}화 끝`:'새벽선 완결'}</div>
        ${n?'':`<div id="radios">${radio()}</div>`}
        <div class="reader-actions">
          <button class="secondary" data-action="series">${icon('list',18)} 회차 목록</button>
          ${n?`<button class="primary" data-action="episode" data-id="${n.id}">${n.id+1}화　${n.title}${icon('arrow',18)}</button>`:
            `<button class="primary" data-action="daily">오늘의 사건 ${icon('arrow',18)}</button>`}
        </div>
      </div>`;
  }
  function codaReader(){
    return `<div class="reader-body standalone afterword"><span class="eyebrow">POST-CREDITS　/　00:00</span>
      <h2 id="dialog-title">야간 근무자 구함</h2>
      <div class="prose">${coda.map(p=>`<p>${p}</p>`).join('')}</div>
      <button class="primary wide" data-action="daily">오늘의 사건 시작 ${icon('arrow',19)}</button>
    </div>`;
  }
  function updateProgress(){
    if(page==='series'){
      const id=progress.last, pct=Math.round(progress.positions[id]*100);
      const wrap=$('.episode-cover[data-id="'+id+'"] .episode-still');
      wrap.querySelector('.read-flag')?.remove();
      if(done(id)||pct)wrap.insertAdjacentHTML('beforeend',`<span class="read-flag">${done(id)?icon('check',15)+'읽음':pct+'%'}</span>`);
      $('.reading-score').outerHTML=badge();
      const resume=$('.banner-actions .primary'),index=next();
      resume.dataset.id=index;
      resume.innerHTML=icon('book',19)+(progress.read.length===9?'처음부터 다시 읽기':` ${index+1}화 ${(progress.positions[index]||progress.read.length)?'이어 읽기':'읽기'}`);
    }else if(page==='saved'){
      $('.progress-cards .resume-card').outerHTML=resumeCard();
    }
  }
  let timer;
  function savePosition(){
    clearTimeout(timer);
    if(!reader.open||current()?.kind!=='episode')return;
    const id=current().id,scroller=$('.reader-scroll');
    const end=$('#episode-end');
    if(!end)return;
    const limit=Math.max(1,end.offsetTop+end.offsetHeight-scroller.clientHeight);
    const atEnd=scroller.scrollTop>=limit-3;
    progress.last=id;
    const first=atEnd&&!done(id);
    if(first)progress.read.push(id);
    progress.positions[id]=atEnd||scroller.scrollTop<80?0:Math.min(.999,scroller.scrollTop/limit);
    save();
    updateProgress();
  }
  function attach(id,scroller,restore){
    progress.last=id;
    save();
    const end=$('#episode-end');
    if(!restore&&!done(id)&&progress.positions[id]){
      scroller.scrollTop=progress.positions[id]*Math.max(1,end.offsetTop+end.offsetHeight-scroller.clientHeight);
    }
    scroller.addEventListener('scroll',()=>{
      clearTimeout(timer);
      timer=setTimeout(savePosition,250);
    },{passive:true});
  }
  window.addEventListener('pagehide',savePosition);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)savePosition();});
  const actions={
    series:()=>navigate('series'),episode:id=>openReader('episode',id),
    findScene:(_,btn)=>chronicleUI.seek(Number(btn.dataset.part)),
    reviewScene:(id,btn)=>storyFilm.review(id,Number(btn.dataset.part),btn.hasAttribute('data-ending')),
    enterScene:(id,btn)=>navigate('raid','arc-'+id+'-'+btn.dataset.part),
    toggleOperation:(_,btn)=>{current().investigating=!btn.parentElement.open;},
    opSignal:opAction,opHint:()=>opAction('hint'),opSubmit:()=>opAction('submit'),
    vern:()=>openReader('vern'),coda:()=>{if(progress.messages.length===6)openReader('coda');},
    channel:id=>{
      if(!progress.messages.includes(id)){progress.messages.push(id);save();}
      $('#radios').innerHTML=radio(id);
      const tab=$('[data-action=channel][data-id="'+id+'"]');
      tab.focus({preventScroll:true});
      const area=$('.epilogue blockquote');
      if(area.getBoundingClientRect().bottom>$('.reader-scroll').getBoundingClientRect().bottom-10){
        area.scrollIntoView({block:'center'});
      }
    },
    typeSize:(_,btn)=>{
      progress.large=!progress.large;save();
      $('.episode-text').classList.toggle('large',progress.large);
      btn.setAttribute('aria-pressed',progress.large);
    }
  };
  const readers=id=>({episode:()=>episode(id),vern,coda:codaReader});
  return {readProgress,render,label,resumeCard,row,link,readers,savePosition,attach,actions};
})();
