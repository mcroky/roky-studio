'use strict';
const worldBoard=(()=>{
  const R=worldRequests,book=chronicleUI.book,today=puzzle.today;
  const modal=document.querySelector('#world-board'),visible=()=>modal.open;
  const wallet=()=>growthUI.wallet(book.data);
  const now=()=>R.state(book.read(),today());
  const hero=i=>lore.people[i*3].name,place=i=>lore.worlds[i].name;
  const date=d=>puzzle.dayStamp(d).slice(5).replace('-','.');
  const gem=n=>`<span class="rq-gem">${icon('shard',15)} ${n}</span>`;
  let tab=0,index=0,pick=0,receipt=null,stamp,source=null,score=false;
  function entry(area){
    const r=now(),ready=r&&r.day===today()&&(!r.checked||r.pending);
    return `<button class="rq-entry rq-${area} ${ready?'due':''}" data-rq="home" data-area="${area}"
      title="오늘의 의뢰 · 일일 보상" aria-label="오늘의 의뢰 · ${ready?'보상 받기':'미션 '+(r?R.done(r):0)+'개 완료'}">
      ${icon('mail',18)}<span>오늘의 의뢰</span><b>${r?R.done(r):0}/3</b></button>`;
  }
  function signal(id){
    const r=now();
    if(!r||id>5)return '';
    const current=id===today()%6,shield=R.shield(book.data,id);
    if(!shield&&!current)return '';
    const signal=current?`<button class="rq-signal" data-rq="home">${icon('mail',17)}<b>오늘의 의뢰</b>
      <span>${R.episodes[id][r.part][0]}</span>${icon('right',16)}</button>`:'';
    if(!shield)return signal;
    const last=r.latest?.[id];
    const slot=Number.isInteger(last)&&last>=0&&last<4&&(r.cards[id]&(1<<last))?last:31-Math.clz32(r.cards[id]);
    const [title,who,,...routes]=R.episodes[id][slot>>1];
    return `${signal}<section class="rq-letter"><b>${icon('mail',16)} ${title} · ${who}의 답장</b>
      <p>“${routes[slot%2][3]}”</p><button data-rq="archive" data-id="${id}">
        ${icon('guard',16)} 이 세계의 의뢰 · 기억 전투 보호막 +${shield} ${icon('right',14)}</button></section>`;
  }
  function refresh(){
    document.querySelectorAll('.planet .rq-pin').forEach(pin=>pin.hidden=+pin.closest('.planet').dataset.id!==today()%6);
    const go=document.querySelector('.rq-map-go');
    if(go)go.hidden=selected!==today()%6;
    document.querySelectorAll('.rq-entry').forEach(el=>{
      const n=document.createElement('div');n.innerHTML=entry(el.dataset.area);
      const f=document.activeElement===el;
      if(el===source)source=n.firstElementChild;
      const button=n.firstElementChild;
      el.replaceWith(button);if(f)button.focus({preventScroll:true});
    });
    document.querySelectorAll('[data-rq-status]').forEach(el=>el.innerHTML=status());
    document.querySelectorAll('[data-rq-world]').forEach(el=>el.innerHTML=signal(+el.dataset.rqWorld));
  }
  function status(){
    const r=now();
    if(!r||r.day!==today())return '';
    const n=R.done(r);
    const log=n===3&&!r.pending&&r.checked;
    return `<button class="rq-progress" data-rq="${log?'archive':'home'}" data-id="${r.day%6}">${icon('mail',19)}
      <span>오늘의 의뢰 <b>${n} / 3</b></span>
      <strong>${r.pending||!r.checked?'결정 '+(r.pending+(r.checked?0:R.supply))+' 받기':log?'답장 보기':R.episodes[r.day%6][r.part][0]}</strong>
      ${icon('right',16)}</button>`;
  }
  function nudge(lead=false){
    const r=now();
    const episode=r&&R.episodes[today()%6][r.part];
    const call=lead&&r&&!r.cleared?`<div class="rq-call">${art('person-'+3*(today()%6))}
      <span><b>${place(today()%6)} · ${episode[1]}의 무전</b>“${episode[2]}”</span></div>`:'';
    return call+`<div data-rq-status>${status()}</div>`;
  }
  function ticket(r){
    const day=r.day,id=day%6,[title,who,line]=R.episodes[id][r.part];
    const part=r.part?'후편':'전편',ground=lore.worlds[id];
    return `<section class="rq-cover">
      ${art('world-'+id)}<div class="rq-cover-image">${art('solo-'+id)}</div>
      <div class="rq-caption"><small>${icon('pin',14)} ${ground.name}　/　${hero(id)} 외전 · ${part}</small>
        <h3>${title}</h3>
        <span>${who}의 무전</span><p>“${line}”</p></div>
    </section>`;
  }
  function story(r){
    const id=r.day%6,part=r.part,rows=R.episodes[id][part].slice(3);
    const seen=n=>r.cards[id]&(1<<(part*2+n));
    const move=R.moves[rows[pick][1]];
    return `<div class="rq-play">
      <div class="rq-label"><h3>어떻게 도울까요?</h3>
        <span>${r.cleared?'다른 답장도 수집 가능':'의뢰 성공　'+gem('+5')}</span></div>
      <div class="rq-choices">${rows.map(([title,key],i)=>`<button data-rq="pick" data-id="${i}" aria-pressed="${pick===i}">
        <small>${icon(pick===i?'check':'route',14)} ${seen(i)?'답장 보유':i?'선택 B':'선택 A'}</small>
        <b>${title}</b><span>${R.moves[key][0]} ${R.moves[key][1]}회</span>
      </button>`).join('')}</div>
      <p class="rq-tip" role="status">${icon('info',16)}<span>${move[2]}</span></p>
      <button class="rq-launch" data-rq="fight">${icon('swords',19)} ${hero(id)} · ${r.cleared?'다시 출동':'의뢰 전투 시작'}<small>60초</small></button>
      <button class="rq-direct" data-rq="episode" data-id="${id}">${icon('guard',16)}
        ${R.shield(book.data,id)?'시작 보호막 +'+R.shield(book.data,id):'첫 답장 획득 시 보호막 +5'} · ${hero(id)} 개인편 보기 ${icon('right',14)}</button>
    </div>`;
  }
  function supply(r){
    const slot=(r.visits-Number(r.checked))%7,gear=R.item(r);
    const n=r.pending+(r.checked?0:R.supply);
    const prize=receipt?.loot>=0?growthCore.gear[receipt.loot].name:'';
    return `<section class="rq-supply">
      <div class="rq-label"><h3>일일 보급</h3><span>${slot+1}일차 · 쉬어도 누적</span></div>
      <div class="rq-week" aria-label="7회 수령마다 장비 추가 지급">
      ${Array.from({length:7},(_,i)=>{
        const got=slot>i||slot===i&&r.checked;
        return `<div class="${got?'received':slot===i?'active':''}"><small>${i+1}일</small>
          ${got?icon('check',18):i===6?art('gear-'+gear):gem(R.supply)}</div>`;
      }).join('')}</div>
      <p>7일째 보너스 <b>${growthCore.gear[gear].name}</b> · 보유 시 결정 ${growthCore.price(gear,0)}개</p>
      <button class="rq-claim" data-rq="claim" ${n?'':'disabled'}>${n?icon('box',18)+(r.checked?'미션 보상':r.pending?'오늘 보상 한 번에':'일일 보급')+' 받기 '+gem('+'+n):icon('check',17)+' 오늘 보급 수령 완료'}</button>
      ${receipt?`<div class="rq-received" role="status">${icon('sparkle',16)}
        <span>결정 +${receipt.dust}${prize?' · '+prize+(receipt.converted?' 환산':' 획득'):''}</span>
        <button data-rq="forge">장비 강화 ${icon('right',13)}</button></div>`:''}
    </section>`;
  }
  function missions(r){
    const n=R.done(r),[,need,name]=R.target(r.day);
    const tasks=[['swords','오늘의 외전 승리','의뢰 선택에서 출동',+r.cleared,1,'select'],
      ['fist',name,'의뢰 · 개인편 · 실전 합산',r.fought,need,'battle'],
      ['daily','오늘의 사건 해결','가짜 신호를 모두 찾아내기',+r.solved,1,'case']];
    return `<section class="rq-tasks">
      <div class="rq-label"><h3>오늘의 미션 <b>${n}/3</b></h3><span>모두 완료 ${gem('+4')}</span></div>
      ${tasks.map(([symbol,title,hint,num,max,act],i)=>`<button data-rq="${act}" ${num===max?'disabled':''}>
        <i>${icon(num===max?'check':symbol,18)}</i>
        <span><b>${title} ${max>1?num+'/'+max:''}</b><small>${num===max?'완료':hint}</small></span>
        ${gem('+'+R.rewards[i])}${icon('right',15)}</button>`).join('')}
      <p>한국 시간 0시 갱신 · 안 받은 미션 결정은 이월됩니다.</p>
    </section>`;
  }
  function archive(r){
    const count=R.total(r),worlds=R.worldsDone(r);
    return `<div class="rq-log">
      <div class="rq-label"><h3>새벽선 구조 일지</h3><span>답장 ${count} / 24</span></div>
      <div class="rq-tabs">${lore.worlds.map((w,i)=>`<button data-rq="world" data-id="${i}" aria-pressed="${index===i}">
        ${art('person-'+i*3)}<b>${hero(i)}</b><small>${r.cards[i].toString(2).replaceAll('0','').length}/4</small></button>`).join('')}</div>
      <p>답장 한 통마다 해당 세계의 의뢰와 개인편 기억 전투를 보호막 +5로 시작합니다. 최대 +20까지 쌓여요. 전편에서 승리하면 다음 방문 때 후편이 열립니다.</p>
      ${R.episodes[index].map(([title,who,_,...rows],part)=>`<section class="rq-page">
        <h3>${place(index)} · ${title}</h3>
        ${rows.map(([name,,,reply],choice)=>{
          const seen=r.cards[index]&(1<<(part*2+choice));
          return `<div><b>${icon(seen?'mail':'ticket',15)} ${name}</b>${seen?`<p>“${reply}” <em>― ${who}</em></p>`:`<small>이 선택으로 승리하면 답장이 도착합니다.</small>`}</div>`;
        }).join('')}
        ${index===r.day%6&&part===r.part?'<button data-rq="today">오늘의 의뢰로 돌아가기 ›</button>':''}
      </section>`).join('')}
      <button class="rq-launch" data-rq="episode" data-id="${index}">${hero(index)} 개인편 이어 보기 ${icon('book',17)}</button>
      <section class="rq-page"><h3>${icon('ticket',17)} 막차의 일곱 번째 좌석</h3>
        ${worlds===6?'모든 세계에서 답장 수집 · 결정 +6<p>여섯 통을 가방에 넣자 빈 좌석에서 종이 울렸다. 베른이 표를 꺼냈다. “오늘은 우편료를 받지 않습니다.” 좌석 위에 놓인 봉투의 수신인은 내 이름이었다.</p>':'여섯 세계에서 답장 한 통씩 · '+worlds+'/6　'+gem('+6')}
        ${count===24?'<p>봉투에 들어 있던 건 거울 조각이었다. 스물네 번의 내가 서로 다른 문을 열고 있었다. 모든 문 너머에서 같은 목소리가 들렸다. “다녀왔어.”</p>모든 답장 수집 · 결정 +24':'<div>답장 24통을 모으면 마지막 편지가 열립니다. '+gem('+24')+'</div>'}
      </section></div>`;
  }
  function draw(focus,keep=false){
    const r=now(),day=today(),y=modal.scrollTop;
    stamp=day;
    const valid=r&&day===r.day;
    modal.style.setProperty('--rq',lore.worlds[day%6].color);
    modal.innerHTML=`<header><div><small>${date(day)}　/　새벽선</small><h2 id="request-title">오늘의 의뢰</h2></div>
      <button class="rq-wallet" data-rq="forge" aria-label="보유 결정 ${book.data.dust}개 · 장비 강화">${wallet()}${icon('right',14)}</button>
      <button data-rq="close" aria-label="닫기">${icon('close',21)}</button></header>
      ${valid?`<div class="rq-nav"><button data-rq="today" aria-pressed="${!tab}">${icon('swords',16)} 의뢰와 보상</button>
        <button data-rq="log" aria-pressed="${!!tab}">${icon('mail',16)} 답장 보관함 ${R.total(r)}/24</button></div>
        ${tab?archive(r):`<div class="rq-columns"><div>${ticket(r)}${story(r)}</div>
          <div>${supply(r)}${missions(r)}<p class="rq-next">내일의 의뢰　${place((day+1)%6)} · ${hero((day+1)%6)}</p></div></div>`}`:
        `<p class="rq-warning">${r?'기기 날짜가 마지막 기록보다 앞서 있어요. 날짜를 확인해 주세요.':'의뢰 기록을 읽지 못해 기존 기록을 보호하고 있어요.'}</p>`}
      ${book.warning?`<p class="rq-warning">${book.warning}</p>`:''}`;
    modal.scrollTop=keep?y:0;
    const el=modal.querySelector(focus||'[data-rq=close]')||modal.querySelector('[data-rq=close]');
    el.focus({preventScroll:true});
  }
  function show(log=false,from){
    if(dailyGame.won(today())&&!now()?.solved)R.solve(book,today());
    const r=now(),id=today()%6;
    if(!visible())source=document.activeElement;
    tab=+log;index=log&&Number.isInteger(from)?from:id;receipt=null;
    pick=r&&((r.cards[id]>>(r.part*2))&3)===1?1:0;
    if(!visible())modal.showModal();
    draw();
    score=page==='raid';
    if(score)nexusMix.reader(id);
  }
  function close(){
    if(!visible())return;
    if(score)nexusMix.reader(null);
    modal.close();modal.replaceChildren();refresh();
    if(source?.isConnected)source.focus({preventScroll:true});
    source=null;
  }
  function go(hash){
    close();
    if(reader.open){
      closeReader(false);
      if(history.state?.reader)history.replaceState(null,'',location.hash);
    }
    if(location.hash!==hash)location.hash=hash;else renderRoute();
  }
  function button(e){
    const b=e.target.closest('[data-rq]');
    if(!b||b.disabled)return;
    const action=b.dataset.rq,id=Number(b.dataset.id);
    if(action==='home'||action==='archive'){show(action==='archive',id);return;}
    if(!visible())return;
    if(action==='close'){close();return;}
    const r=now(),d=today();
    if(d!==stamp){show();return;}
    if(!r||d!==r.day)return;
    switch(action){
      case 'today':tab=0;draw('[data-rq=today]');break;
      case 'log':tab=1;draw('[data-rq=log]');break;
      case 'pick':pick=id;draw(`[data-rq=pick][data-id="${id}"]`,true);break;
      case 'world':index=id;draw(`[data-rq=world][data-id="${id}"]`,true);break;
      case 'claim':
        receipt=R.claim(book,d);
        refresh();draw(receipt?'[data-rq=forge]':'[data-rq=close]',true);break;
      case 'fight':go(`#raid/request-${d}-${r.part}-${pick}`);break;
      case 'case':go('#daily');break;
      case 'forge':go('#raid/forge-'+(d%6));break;
      case 'episode':go(chronicleUI.href(id));break;
      case 'select':case 'battle':{
        const first=modal.querySelector('[data-rq=pick][aria-pressed=true]');
        first.focus({preventScroll:true});modal.querySelector('.rq-play').scrollIntoView({block:'center'});break;
      }
    }
  }
  function report(s){
    const m=s.memory,[title,name,,...paths]=R.episodes[m.id][m.part],path=paths[m.choice];
    const won=s.outcome==='win',r=s.requestResult;
    return `<section class="rq-result">
      <div>${art('world-'+m.id)}<span>${place(m.id)}　/　${path[0]}</span>
      <h3>${won?title:m.goal+'　'+m.count+' / '+m.need}</h3></div>
      <b>${won?name+'의 답장':'다시 시도하기'}</b><p>${won?'“'+path[3]+'”':m.how}</p>
      ${won?`<button class="rq-kept" data-rq="archive" data-id="${m.id}">${icon('mail',16)} ${r?.card?'새 답장 보관':'답장 보관함'} · ${R.total(now())}/24　${icon('right',15)}</button>`:''}
      ${won?`<p class="rq-guard">${icon('guard',17)} ${place(m.id)} 의뢰 · 기억 전투 보호막 +${R.shield(book.data,m.id)}</p>`:''}
      ${r?.stamp?`<p>특별 편지 해금 · 결정 +${r.stamp}</p>`:''}
      ${r?.full?'<p>오늘의 미션 모두 완료 · 결정 +4</p>':''}
      ${nudge()}
      ${won?`<a class="rq-launch" href="${chronicleUI.href(m.id)}">${hero(m.id)} 개인편 이어 보기 ${icon('book',17)}</a>`:
        `<button class="rq-launch" data-raid="requestRetry">${icon('again',16)} 같은 선택으로 재도전</button>`}
      <button class="secondary wide" data-raid="backLobby">팀 편성으로</button></section>`;
  }
  function pad(press){
    const buttons=[...modal.querySelectorAll('button:enabled')],i=buttons.indexOf(document.activeElement);
    if(press(1)||press(9))close();
    else if(press(0))buttons[i]?.click();
    else if(press(12)||press(14))buttons[(i+buttons.length-1)%buttons.length]?.focus();
    else if(press(13)||press(15))buttons[(i+1)%buttons.length]?.focus();
  }
  document.addEventListener('click',button);
  modal.addEventListener('cancel',e=>{e.preventDefault();close();});
  modal.addEventListener('keydown',e=>e.stopPropagation());
  modal.addEventListener('click',e=>{
    if(e.target!==modal)return;
    const box=modal.getBoundingClientRect();
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)close();
  });
  function rollover(){
    if(stamp===today())return;
    stamp=today();refresh();
    if(visible())show();
  }
  stamp=today();
  setInterval(rollover,15000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)rollover();});
  window.addEventListener('storage',e=>{
    if(e.key!=='nexus.growth.v1')return;
    refresh();if(visible()){receipt=null;draw(null,true);}
  });
  return {show,close,visible,entry,signal,nudge,refresh,report,pad};
})();
