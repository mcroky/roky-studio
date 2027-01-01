'use strict';
const dailyGame=(()=>{
  const {entries,order,letter}=lostProperty;
  const {today,dayStamp,levels,ids,bits,size,daily,generate,move,blank}=puzzle;
  const KEY='nexus.cases.v1';
  const ARCHIVE=30;
  const owner=i=>lore.people[i*3];
  const name=i=>owner(i).name;
  const particle=(i,afterFinal,afterVowel)=>(name(i).at(-1).charCodeAt(0)-44032)%28?afterFinal:afterVowel;
  const subject=i=>name(i)+particle(i,'은','는');
  const and=i=>name(i)+particle(i,'과','와');
  const names=mask=>bits(mask).map(name).join(' · ');
  const status=(m,i)=>m&(1<<i)?'가짜':'진짜';
  const dateLabel=d=>dayStamp(d).replaceAll('-','.');
  const shortDay=d=>['목','금','토','일','월','화','수'][((d%7)+7)%7];
  const validMask=n=>Number.isInteger(n)&&n>=0&&n<64;
  const validDay=n=>Number.isInteger(n)&&n>=0&&n<1000000;
  let day=today(),active=day,practice=null,game,state,feedback='',highlight=-1;
  let local=true;
  function load(){
    let d={};
    try{d=JSON.parse(localStorage.getItem(KEY))||{};}catch{local=false;}
    const cases=d.cases&&typeof d.cases==='object'&&!Array.isArray(d.cases)?d.cases:{};
    const wins=Array.isArray(d.wins)?[...new Set(d.wins.filter(n=>validDay(n)&&cases[n]?.solved===true))]:[];
    const returned=Array.isArray(d.returned)?[...new Set(d.returned.filter(i=>order.slice(0,wins.length).includes(i)))]:[];
    return {cases,wins,returned};
  }
  let data=load();
  const won=d=>data.wins.includes(d);
  const owns=id=>order.slice(0,data.wins.length).includes(id);
  const prize=d=>order[data.wins.indexOf(d)];
  const returned=id=>data.returned.includes(id);
  const allReturned=()=>data.returned.length===order.length;
  function saveData(){
    try{localStorage.setItem(KEY,JSON.stringify(data));local=true;}
    catch{local=false;notify('현재 창에만 저장됩니다. 브라우저의 저장 공간을 확인해 주세요.');}
  }
  function restore(d,g){
    const s=data.cases[d];
    if(!s||typeof s!=='object')return blank();
    const valid=n=>validMask(n)&&size[n]<=g.count;
    const solved=won(d);
    return {
      selected:solved?g.answer:valid(s.selected)?s.selected:0,
      attempts:Number.isSafeInteger(s.attempts)?Math.max(solved?1:0,s.attempts):Number(solved),
      history:Array.isArray(s.history)&&!solved?s.history.filter(valid).slice(-60):[],
      hints:Number.isInteger(s.hints)?Math.min(g.steps.length,Math.max(0,s.hints)):0,
      solved
    };
  }
  function commit(){
    if(practice){practice.state=state;return;}
    if(state.solved&&!won(active))data.wins.push(active);
    data.cases[active]={...state,history:state.solved?[]:state.history};
    saveData();
  }
  function stats(){
    const solved=new Set(data.wins);
    let cursor=day-(won(day)?0:1),streak=0;
    while(solved.has(cursor--))streak++;
    const perfect=data.wins.filter(d=>data.cases[d].attempts===1&&!data.cases[d].hints).length;
    return {streak,perfect};
  }
  function say({kind,targets,n}){
    const [a,b,c]=bits(targets);
    if(b===undefined)return `${subject(a)} ${n?'가짜':'진짜'}야.`;
    if(c===undefined){
      const pair=`${and(a)} ${name(b)}`;
      if(kind==='same')return `${pair}, 둘 다 진짜거나 둘 다 가짜야.`;
      if(n===1)return `${pair} 중 한 명만 가짜야.`;
      return `${pair} 둘 다 ${n?'가짜':'진짜'}야.`;
    }
    const trio=[a,b,c].map(name).join(', ');
    if(n===0||n===3)return `${trio} 모두 ${n?'가짜':'진짜'}야.`;
    return `${trio} 중 정확히 ${n===1?'한':'두'} 명이 가짜야.`;
  }
  function indicator(){
    return won(today())?'':'<i class="signal-dot" aria-hidden="true"></i>';
  }
  function mapButton(){
    const solved=won(today());
    return `<button class="map-game ${solved?'solved':''}" data-action="daily">
      ${icon(solved?'check':'daily',19)} ${solved?'오늘의 사건 해결':'오늘의 3분 추리'} ${icon('right',14)}
    </button>`;
  }
  function markHeader(){
    const link=$('nav [href="#daily"]');
    if(!link)return;
    link.querySelector('.signal-dot')?.remove();
    link.insertAdjacentHTML('beforeend',indicator());
    if($('.map-game'))$('.map-game').outerHTML=mapButton();
  }
  function resumeCard(){
    const amount=Math.min(order.length,data.wins.length);
    return `<button class="resume-card" data-action="album">${art('lost-'+(order[amount-1]??0))}
      <span class="row-text"><small>유실물 수첩 · ${amount} / ${order.length}</small>
      <strong>사건 ${data.wins.length}건 해결</strong><small>유실물 ${data.returned.length}개 반환</small></span>${icon('right',18)}</button>`;
  }
  const levelBadge=l=>`<span class="level level-${l}"><i></i>${levels[l]}</span>`;
  function header(){
    const title=practice?'연습 사건':active===day?'오늘의 사건':'지난 사건';
    const label=practice?'PRACTICE':`DAILY CASE　/　${dateLabel(active)} (${shortDay(active)})`;
    return `<div class="case-heading">
      <div>
        <div class="eyebrow">${label}</div>
        <div class="case-title"><h1 class="page-title">${title}</h1>${levelBadge(game.level)}${iconBtn('caseRules','info','추리 규칙과 예시','',19)}</div>
      </div>
      <div class="case-tools">
        ${practice||active!==day?`<button class="secondary" data-action="liveCase">${icon('daily',18)} 오늘의 사건</button>`:''}
        <button class="secondary" data-action="practiceMenu">${icon('again',17)} ${practice?'난이도 변경':'자유 연습'}</button>
      </div>
    </div>`;
  }
  function cards(){
    return game.claims.map((claim,i)=>{
      const marked=Boolean(state.selected&(1<<i)),p=owner(i),checked=state.solved;
      return `<button class="signal-card ${checked?'resolved':''} ${highlight===i?'conflict':''}"
        data-action="signal" data-id="${i}" style="--accent:${worlds[i].color}"
        aria-pressed="${marked}" ${checked?'aria-disabled="true"':''}>
        <span class="signal-photo">${portrait(p)}</span>
        <span class="signal-text">
          <span class="signal-name"><strong>${p.name}</strong><small>${worlds[i].name}</small>
          ${checked?`<em>${marked?'가짜':'진짜'}</em>`:`<i>${marked?icon('check',15):''}</i>`}</span>
          <span class="claim">“${say(claim)}”</span>
        </span>
      </button>`;
    }).join('');
  }
  function hintText(){
    if(!state.hints||state.solved)return '';
    const {use,fixed,remaining}=game.steps[state.hints-1];
    const certain=bits(fixed).map(i=>`${name(i)} · ${status(game.answer,i)}`).join('　');
    return `<div class="hint-strip">
      <div><strong>${icon('light',16)} 힌트 ${state.hints}</strong>
        <span>${names(use)}의 증언만 따져 보세요. 가짜가 ${game.count}명인 조합 중 ${remaining}개가 남아요.</span></div>
      <details><summary>남은 조합 확인</summary>
        <ul>${puzzle.candidates(game,use).map(m=>`<li>${names(m)}</li>`).join('')}</ul>
        <b>이 조합에서 확실한 것</b><br>${certain}</details>
    </div>`;
  }
  function verdict(){
    if(state.solved)return `<div class="verdict cleared">
      <div><strong>${icon('check',19)} 사건 해결</strong><span>${state.attempts}회 시도 · 힌트 ${state.hints}개</span></div>
      <div class="verdict-actions">
        <button class="secondary" data-action="proof">해설 보기</button>
        <button class="primary" data-action="result">${practice?'결과 보기':'결과와 보상'} ${icon('right',16)}</button>
      </div></div>`;
    const n=size[state.selected];
    const max=game.steps.length;
    return `<div class="verdict">
      <div class="case-helpers">
        ${iconBtn('undoSignal','undo','선택 되돌리기',state.history.length?'':'disabled',18)}
        <button class="hint-button" data-action="caseHint" ${state.hints>=max?'disabled':''}>${icon('light',18)}
          ${state.hints?(state.hints===max?'힌트 끝':'다음 힌트'):'힌트'}</button>
      </div>
      <button class="primary verify" data-action="verify" ${n!==game.count?'disabled':''}>
        <span>정답 확인</span><b>${n} / ${game.count}</b>${icon('arrow',18)}</button>
    </div>`;
  }
  function playArea(){
    return `<div class="signal-grid" role="group" aria-label="가짜 신호 ${game.count}개 선택">${cards()}</div>
      <div class="feedback" role="status">${feedback}</div>
      ${hintText()}${verdict()}
      ${!state.solved&&state.attempts?`<p class="retry-note">${state.attempts}회 시도 · 다시 선택해도 괜찮아요.</p>`:''}`;
  }
  function dates(){
    const days=Array.from({length:7},(_,i)=>day-6+i);
    return `<div class="case-week">${days.map(d=>`<button data-action="playDate" data-id="${d}"
      aria-label="${dateLabel(d)} ${won(d)?'해결 완료':'풀기'}" ${active===d&&!practice?'aria-current="date"':''} class="${won(d)?'won':''}">
        <small>${d===day?'오늘':shortDay(d)}</small><span>${won(d)?icon('check',17):Number(dayStamp(d).slice(8))}</span></button>`).join('')}</div>`;
  }
  function journal(){
    const {streak,perfect}=stats();
    const found=Math.min(data.wins.length,order.length);
    const last=order[found-1]??order[0];
    return `<div class="journal">
      <div class="journal-head"><h2>수사 기록</h2>
      <button class="inline-link" data-action="caseLog">지난 사건 ${icon('right',15)}</button></div>
      <dl class="case-stats">
        <div><dt>연속 해결</dt><dd>${streak}<small>일</small></dd></div>
        <div><dt>누적 해결</dt><dd>${data.wins.length}<small>건</small></dd></div>
        <div title="힌트 없이 한 번에 해결한 사건"><dt>완벽 해결</dt><dd>${perfect}<small>건</small></dd></div>
      </dl>
      ${dates()}
      <p class="journal-caption">한국 시간 0시에 새 사건이 도착해요.</p>
    </div>
    <button class="dispatch" data-action="album">
      ${art('lost-'+last)}
      <span class="row-text"><small>${found===0?'첫 보상 · 주황 리본 유리관':`반환 ${data.returned.length}개 · 수집 ${found} / 18`}</small>
        <strong>유실물 수첩</strong>
        <span class="collection-gauge"><i style="width:${100*found/order.length}%"></i></span></span>${icon('right',18)}</button>
    ${futurePost.unread().length||won(today())?futurePost.card():`<button class="case-villain" data-action="vern">
      ${art('vern')}<span><small>새벽선 · 검표관 베른</small><strong>누가 신호를 위조했을까?</strong></span>${icon('right',19)}
    </button>`}`;
  }
  function screen(){
    const extra=practice?'연습은 수사 기록과 유실물 수집에 포함되지 않아요.':
      active!==day?'지난 사건을 해결해도 유실물을 받을 수 있어요.':'';
    main.innerHTML=`<section class="archive-page daily-page">
      ${header()}
      <div class="case-layout">
        <div class="case-primary">
          <p class="briefing"><strong>가짜 신호 ${game.count}개</strong>를 고르세요. <span>진짜는 참말만, 가짜는 거짓말만 합니다.</span></p>
          <div id="case-play">${playArea()}</div>
          ${extra?`<p class="practice-note">${extra}</p>`:''}
          ${practice?`<button class="inline-link practice-next" data-action="freshPractice">${icon('again',16)} 같은 난이도로 새 문제</button>`:''}
          ${local?'':'<p class="practice-note">기록은 현재 창에서만 유지됩니다.</p>'}
        </div>
        <aside class="case-aside">${journal()}</aside>
      </div>
    </section>`;
  }
  function start(d){
    day=today();
    active=validDay(d)&&d<=day&&d>day-ARCHIVE?d:day;
    practice=null;game=daily(active);state=restore(active,game);
    feedback='';highlight=-1;
    screen();
  }
  function render(){
    const key=location.hash.split('/')[1];
    const d=/^\d{4}-\d{2}-\d{2}$/.test(key)?Date.parse(key+'T00:00:00Z')/86400000:today();
    start(d);
  }
  function rules(){
    return `<div class="reader-body standalone">
      <div class="eyebrow">FIELD MANUAL　/　01</div>
      <h2 id="dialog-title">가짜 신호 찾기</h2>
      <p class="intro">검표관 베른이 무전에 가짜 목소리를 섞었어요. 몸은 무사한데 목소리만 복제된 영웅을 찾아주세요.</p>
      <ol class="guide-list">
        <li>${icon('daily')}<div><strong>진짜는 항상 참, 가짜는 항상 거짓</strong><p>선택한 카드가 가짜라면 그 카드의 문장 전체가 거짓이어야 해요. 나머지 문장은 전부 참이어야 합니다.</p></div></li>
        <li>${icon('people')}<div><strong>예를 들어, 리아가 “레나는 가짜야”라고 했다면</strong><p>리아가 진짜라면 레나는 가짜입니다. 리아가 가짜라면 레나는 진짜고요. 둘 중 한 명만 가짜라는 뜻이에요.</p></div></li>
        <li>${icon('light')}<div><strong>“둘 다 진짜야”가 거짓이라면</strong><p>둘 중 적어도 한 명이 가짜예요. 한 명 또는 두 명 모두 가짜일 수 있습니다. “둘 다 진짜거나 둘 다 가짜”는 두 신호의 종류가 같다는 뜻이에요.</p></div></li>
        <li>${icon('check')}<div><strong>정해진 수만큼 고른 뒤 정답 확인</strong><p>다시 누르면 선택이 해제돼요. 틀리면 어디에서 모순이 생겼는지 알려드려요. 시도 횟수에 제한은 없습니다.</p></div></li>
      </ol>
      <details class="case-faq"><summary>기록과 보상은 어떻게 계산하나요?</summary>
        <p>매일 자정(한국 시간)에 새 사건이 열립니다. 최근 30일의 사건은 날짜마다 한 번씩 기록돼요. 힌트 없이 첫 시도에 성공하면 완벽 해결로 집계합니다. 연속 해결은 오늘 또는 어제부터 이어지는 해결 날짜 수이며 놓친 날을 다시 풀어 채울 수 있어요.</p>
        <p>처음 해결한 날짜마다 유실물을 한 점씩, 총 18점까지 받습니다. 주인에게 돌려주면 답장이 와요. 자유 연습은 기록과 보상에 포함되지 않습니다. 기록은 이 브라우저에 저장됩니다.</p>
      </details>
      <button class="primary wide" data-action="previous">알겠어요 ${icon('check',17)}</button>
    </div>`;
  }
  function practiceMenu(){
    const features=['짧은 증언 위주 · 가짜 2명','두 사람을 비교하는 증언 · 가짜 2명','세 사람을 비교하는 증언 · 가짜 3명'];
    return `<div class="reader-body standalone">
      <div class="eyebrow">PRACTICE</div><h2 id="dialog-title">자유 연습</h2>
      <p class="intro">원하는 난이도로 계속 도전하세요. 오늘의 사건은 그대로 저장되고 연습 결과는 기록에 반영되지 않아요.</p>
      <div class="mode-list">${levels.map((l,i)=>`<button data-action="practice" data-id="${i}">${levelBadge(i)}
        <span>${features[i]}</span>${icon('right',17)}</button>`).join('')}</div>
    </div>`;
  }
  function log(){
    return `<div class="reader-body standalone">
      <div class="eyebrow">DAILY CASES　/　30 DAYS</div>
      <h2 id="dialog-title">지난 사건</h2>
      <p class="intro">최근 30일의 사건을 다시 열 수 있어요. 놓친 날짜도 해결하면 연속 기록에 반영됩니다.</p>
      <div class="case-log">${Array.from({length:ARCHIVE},(_,i)=>{
        const d=today()-i,g=daily(d),s=restore(d,g);
        return `<button data-action="playDate" data-id="${d}">
          <span class="row-text"><strong>${dateLabel(d)} ${i===0?'· 오늘':`(${shortDay(d)})`}</strong>
            <small>${levels[g.level]} · 가짜 ${g.count}명</small></span>
          <span class="log-status ${s.solved?'complete':''}">${s.solved?icon('check',15)+' 해결':s.attempts||s.selected||s.hints?'이어서 풀기':'시작하기'}</span>${icon('right',15)}</button>`;
      }).join('')}</div></div>`;
  }
  function album(){
    const found=Math.min(data.wins.length,order.length);
    return `<div class="reader-body standalone">
      <div class="eyebrow">LOST &amp; FOUND　/　${amount(found)} OF 18</div>
      <h2 id="dialog-title">유실물 수첩</h2>
      <p class="intro">날짜가 다른 사건을 해결할 때마다 유실물을 한 점씩 찾습니다. 주인에게 돌려주면 답장이 도착해요.</p>
      <div class="album-summary"><span>수집 <b>${found}</b> / 18</span><span>반환 <b>${data.returned.length}</b> / 18</span></div>
      <div class="album-grid">${order.map((id,pos)=>{
        const known=owns(id);
        const first=pos===found;
        return `<button data-action="souvenir" data-id="${id}" class="${known?'obtained':first?'upcoming':''}" ${known?'':'disabled'}>
          <span class="album-art">
            ${known?art('lost-'+id,'',true):first?art('lost-'+id,'',true)+icon('lock',19):icon('lock',23)}
            <small>${amount(pos+1)}</small>
            ${returned(id)?icon('check',19):''}
          </span>
          <strong>${known?entries[id][0]:first?'다음 유실물':'미발견'}</strong>
          <span>${known?(returned(id)?people[id].name+' · 답장':'주인 찾기'):`${pos+1}건 해결`}</span>
        </button>`;
      }).join('')}</div>
      ${allReturned()?`<button class="afterword-link" data-action="letter">${icon('sparkle',22)}<span class="row-text"><small>새벽선 야간조</small><strong>당신에게 도착한 편지</strong></span>${icon('right',17)}</button>`:
        `<div class="locked">${icon('lock',17)} 18개를 모두 돌려주면 당신 앞으로 온 편지가 열립니다.</div>`}
      <div class="reader-actions"><button class="secondary" data-action="caseLog">지난 사건</button><button class="primary" data-action="daily">오늘의 사건 ${icon('right',17)}</button></div>
    </div>`;
  }
  function reply(id){
    return `<div class="reply-block" aria-live="polite"><span class="eyebrow">${people[id].name}의 답장</span>
      <p>“${entries[id][2]}”</p></div>
      ${allReturned()?`<button class="afterword-link" data-action="letter">${icon('sparkle',20)} 당신에게 도착한 편지 ${icon('right',18)}</button>`:''}
      <div class="reader-actions">
        <button class="secondary" data-action="person" data-id="${id}">인물 기록</button>
        <button class="primary" data-action="album">유실물 수첩 ${icon('box',18)}</button>
      </div>`;
  }
  function souvenir(id){
    const [title,story]=entries[id],i=order.indexOf(id),p=people[id];
    return `<div class="reader-body lost-detail">
      <div class="item-portrait">${art('lost-'+id,title)}</div>
      <div class="eyebrow">NO. ${amount(i+1)}　/　${dateLabel(data.wins[i])} 발견</div>
      <h2 id="dialog-title">${title}</h2>
      <p class="intro">${story}</p>
      <button class="item-owner" data-action="person" data-id="${id}">${portrait(p)}<span class="row-text"><small>${worlds[p.world].name}</small><strong>${p.name}</strong></span>${icon('right',17)}</button>
      <div id="handover">${returned(id)?reply(id):`<button class="primary wide" data-action="returnItem" data-id="${id}">주인에게 돌려주기 ${icon('arrow',17)}</button>`}</div>
    </div>`;
  }
  function letterReader(){
    return `<div class="hero-art">${art('dawnline')}<div><span class="eyebrow">TO YOU　/　18 OF 18</span>
      <h2 id="dialog-title">당신의 저녁 한때</h2></div></div>
      <div class="reader-body">${storyBlock('열아홉 번째 유실물',letter)}
        <button class="primary wide" data-action="series">새벽선으로 돌아가기 ${icon('arrow',17)}</button>
      </div>`;
  }
  function result(){
    const perfect=state.hints===0&&state.attempts===1;
    const reward=practice?undefined:prize(active);
    return `<div class="reader-body standalone result-body">
      <span class="eyebrow">${practice?'PRACTICE':dateLabel(active)}　/　${levels[game.level]}</span>
      <h2 id="dialog-title">${perfect?'완벽 해결!':'사건 해결!'}</h2>
      <div class="culprits">${bits(game.answer).map(i=>`<span>${portrait(owner(i))}<b>${name(i)}</b></span>`).join('')}</div>
      <p>가짜 신호 ${game.count}개를 모두 찾았어요.</p>
      <div class="result-stats">시도 ${state.attempts}회<i></i>힌트 ${state.hints}개${practice?'':`<i></i>연속 해결 ${stats().streak}일`}</div>
      ${!practice&&active===today()?worldBoard.nudge(true):''}
      ${reward!==undefined?`<button class="reward" data-action="souvenir" data-id="${reward}">
        ${art('lost-'+reward)}<span class="row-text"><small>${returned(reward)?people[reward].name+'의 답장':'오늘 찾은 유실물 · 주인 찾기'}</small>
        <strong>${entries[reward][0]}</strong></span>${icon('right',18)}</button>`:
        practice?'':`<button class="reward" data-action="album">${icon('medal',24)}유실물 18점 수집 완료 ${icon('right',18)}</button>`}
      <div class="reader-actions">
        <button class="secondary" data-action="proof">해설 보기</button>
        ${practice?`<button class="primary" data-action="freshPractice">새 문제 풀기 ${icon('again',18)}</button>`:
          `<button class="primary" data-action="shareCase">${icon('copy',17)} 결과 복사</button>`}
      </div>
      <div id="share-fallback"></div>
      <div class="result-follow">
        ${practice?`<button class="inline-link" data-action="liveCase">오늘의 사건으로 ${icon('right',15)}</button>`:
          `<p>정답을 숨긴 채 기록만 공유해요.</p>
          <button class="inline-link" data-action="mailbox">${icon('mail',15)} 내일의 나에게</button>
          <button class="inline-link" data-action="caseLog">지난 사건 ${icon('right',15)}</button>
          <button class="inline-link" data-action="practiceMenu">자유 연습 ${icon('right',15)}</button>`}
      </div>
    </div>`;
  }
  function reasoning(i,m){
    const c=game.claims[i],actual=size[c.targets&m],total=size[c.targets];
    const fact=total===1?`${subject(bits(c.targets)[0])} ${actual?'가짜':'진짜'}라서`:
      `언급된 ${total}명 중 가짜가 ${actual}명이므로`;
    return `${fact} 이 말은 ${puzzle.truth(c,m)?'참':'거짓'}입니다.`;
  }
  function proof(){
    // Find a shortest proof and show how each testimony narrows the field.
    const start=puzzle.candidates(game,0);
    let use=0;
    for(let m=1;m<64;m++){
      if(size[m]===game.proofSize&&puzzle.candidates(game,m).length===1){use=m;break;}
    }
    const path=[];
    let pool=start;
    while(use){
      const options=bits(use).map(i=>({i,left:pool.filter(m=>puzzle.consistent(game.claims[i],m,i))}));
      const step=options.sort((a,b)=>a.left.length-b.left.length)[0];
      path.push({...step,before:pool.length});
      use^=1<<step.i;pool=step.left;
    }
    return `<div class="reader-body standalone">
      <div class="eyebrow">DEBRIEF　/　${levels[game.level]}</div><h2 id="dialog-title">사건 해설</h2>
      <p class="intro">가짜 ${game.count}명을 고르는 방법은 ${start.length}가지예요. 진짜가 거짓을 말하거나 가짜가 참을 말하는 조합을 하나씩 제외합니다.</p>
      <div class="deductions">${path.map(({i,left,before},index)=>`<details>
        <summary><span><b>${index+1}. ${name(i)}</b>의 증언 적용</span><span>${before} → ${left.length}가지 ${icon('right',14)}</span></summary>
        <p>“${say(game.claims[i])}”</p>
        <p>${subject(i)} 진짜이고 이 말이 참인 경우, 또는 가짜이고 이 말이 거짓인 경우만 남겨요.</p>
        <ul>${left.map(m=>`<li>${names(m)}</li>`).join('')}</ul>
      </details>`).join('')}</div>
      <h3 class="section-title">남은 조합　${names(game.answer)}</h3>
      <div class="evidence">${game.claims.map((c,i)=>`<div>
        ${portrait(owner(i))}<span class="row-text"><strong>${name(i)} · ${status(game.answer,i)}</strong>
          <span>“${say(c)}”</span><small>${reasoning(i,game.answer)}</small></span></div>`).join('')}</div>
      <button class="primary wide" data-action="previous">돌아가기 ${icon('check',17)}</button></div>`;
  }
  function shareText(){
    const lines=[`NEXUS · 오늘의 사건 ${dateLabel(active)}`,
      `${levels[game.level]} 난이도 · 가짜 신호 ${game.count}개 탐지 완료`,
      `${state.attempts}회 도전 · 힌트 ${state.hints}개`,
      state.attempts===1&&!state.hints?'🏅 한 번에 완벽 해결!':'🔎 사건 해결!',
      '여섯 명 중 누가 거짓말을 하고 있을까?'];
    if(/^https?:$/.test(location.protocol)&&!['localhost','127.0.0.1','[::1]'].includes(location.hostname)){
      lines.push(location.origin+location.pathname+'#daily/'+dayStamp(active));
    }
    return lines.join('\n');
  }
  async function share(){
    if(practice||!state.solved)return;
    const text=shareText();
    try{
      await navigator.clipboard.writeText(text);
      notify('정답이 빠진 도전 기록을 복사했어요.');
    }catch{
      const wrap=$('#share-fallback');
      if(!wrap)return;
      wrap.innerHTML='<label>아래 내용을 선택해 복사하세요.<textarea readonly rows="5"></textarea></label>';
      const field=wrap.querySelector('textarea');
      field.value=text;field.select();
    }
  }
  function refresh(focus){
    const area=$('#case-play');
    area.innerHTML=playArea();
    const target=focus&&area.querySelector(focus);
    if(target)target.focus({preventScroll:true});
  }
  function change(action){
    if(state.solved)return;
    const next=move(state,action,game);
    if(next===state){
      if(ids.includes(action))notify('다른 신호를 고르려면 선택한 카드를 한 번 더 누르세요.');
      return;
    }
    highlight=-1;feedback='';
    state=next;commit();
    if(state.solved){
      if(!practice&&active===today()){worldRequests.solve(chronicleUI.book,active);worldBoard.refresh();}
      screen();markHeader();openReader('result');return;
    }
    if(action==='submit'){
      highlight=bits(puzzle.violations(game.claims,state.selected))[0];
      const i=highlight;
      feedback=`<strong>${name(i)}의 증언과 모순돼요.</strong> 선택대로라면 ${subject(i)} ${status(state.selected,i)}인데, ${reasoning(i,state.selected)}`;
    }
    const target=ids.includes(action)?`[data-action=signal][data-id="${action}"]`:
      action==='submit'?'[data-action=verify]':action==='undo'?'[data-action=undoSignal]':'[data-action=caseHint]';
    refresh(target);
    if(action==='hint'||action==='submit'){
      const nav=$('#header nav').getBoundingClientRect();
      const edge=(nav.top>innerHeight/2?nav.top:innerHeight)-12;
      const gap=$('.verdict').getBoundingClientRect().bottom-edge;
      if(gap>0)window.scrollBy(0,gap);
    }
  }
  function practiceAt(level){
    if(!levels[level])return;
    if(reader.open)closeReader();
    let next;
    const seed=Math.floor(Math.random()*0x7fffffff);
    for(let i=0;i<5;i++){
      next=generate(seed+i,level);
      if(JSON.stringify(next.claims)!==JSON.stringify(game.claims)&&next.answer!==game.answer)break;
    }
    game=next;state=blank();practice={level,state};
    feedback='';highlight=-1;screen();window.scrollTo(0,0);
  }
  function goDate(d){
    const isToday=d===today();
    if(reader.open||page!=='daily'||location.hash!==(isToday?'#daily':'#daily/'+dayStamp(d))){
      navigate('daily',isToday?'all':dayStamp(d));
    }else{
      start(d);window.scrollTo(0,0);
    }
  }
  function returnItem(id){
    if(!owns(id)||returned(id))return;
    data.returned.push(id);
    saveData();
    $('#handover').innerHTML=reply(id);
    $('#handover').scrollIntoView({block:'nearest'});
    if(page==='daily')$('.case-aside').innerHTML=journal();
    if(page==='saved')$('.progress-cards .resume-card:last-child').outerHTML=resumeCard();
  }
  function checkClock(){
    const now=today();
    if(day===now||reader.open)return;
    const wasToday=active===day;
    day=now;markHeader();futurePost.refresh();
    if(page!=='daily')return;
    if(!practice&&wasToday&&(!state.selected&&!state.hints&&!state.attempts||state.solved)){
      if(location.hash!=='#daily')history.replaceState(null,'','#daily');
      start(day);
      notify('오늘의 새 사건이 도착했어요.');
    }else{
      screen();notify('새 사건이 도착했어요. 풀던 문제를 마저 풀 수 있어요.');
    }
  }
  window.addEventListener('pageshow',checkClock);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkClock();});
  window.addEventListener('storage',event=>{
    if(event.key!==KEY)return;
    data=load();markHeader();
    if(page==='daily'&&!practice&&!reader.open)start(active);
    if(page==='saved'&&!reader.open)renderSaved();
  });
  setInterval(checkClock,15000);
  const readers=id=>({
    caseRules:rules,practiceMenu,caseLog:log,album,souvenir:()=>souvenir(id),letter:letterReader,
    result,proof
  });
  const actions={
    daily:()=>goDate(today()),liveCase:()=>goDate(today()),playDate:goDate,
    caseRules:()=>openReader('caseRules'),caseLog:()=>openReader('caseLog'),
    practiceMenu:()=>openReader('practiceMenu'),practice:practiceAt,
    freshPractice:()=>practiceAt(game.level),
    signal:change,caseHint:()=>change('hint'),undoSignal:()=>change('undo'),verify:()=>change('submit'),
    result:()=>{if(state.solved)openReader('result');},
    proof:()=>{if(state.solved)openReader('proof');},
    album:()=>openReader('album'),souvenir:id=>openReader('souvenir',id),
    returnItem,letter:()=>{if(allReturned())openReader('letter');},shareCase:share
  };
  return {indicator,mapButton,resumeCard,render,readers,actions,owns,say,won};
})();
