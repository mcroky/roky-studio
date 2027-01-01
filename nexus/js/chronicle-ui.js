'use strict';
const chronicleUI=(()=>{
  // A single pair of stores also keeps progress in memory when storage is blocked.
  const book=growthCore.open(),worlds=duelModes.open(),C=chronicle;
  const hero=i=>parryCore.heroes[i],foe=i=>duelModes.foes[i];
  const tint=i=>i===6?'#ffce76':hero(i).color;
  const style=i=>`style="--arc:${tint(i)}"`;
  const who=i=>i===6?'여섯 영웅':hero(i).name;
  const href=(i,p)=>`#series/episode/${i===6?8:i}${p==null?'':'/'+p}`;
  const paths=[
    '<path d="M5 12h38v25H5zM5 12l19 15 19-15M6 36l12-13m24 13L30 23"/><path fill="currentColor" d="m29 4-11 15 7-1-4 10 12-15h-7z"/>',
    '<path d="m11 39 21-30 4 3-21 30zM25 11C19 7 14 7 12 8l-5 14c10-5 13-6 20-4m3-3c5 1 9 5 10 12l4-10-9-8"/><path d="M25 36c2-7 8-8 14-8-3 8-7 11-14 8zm0 0-5 5"/>',
    '<path d="M10 41h29v-5H10zM15 35c9-13 13-13 9-18l-10 7-5-6L20 6l2-3 3 5 6-4 1 6c7 4 7 16 3 25M20 13h1m8-1q8 9 1 17"/>',
    '<path d="M5 11q9 6 19 4 10 2 19-4c-1 14-3 22-19 31C8 33 6 25 5 11zm6 9 8 3-3 4-5-3zm26 0-8 3 3 4 5-3zM24 16v15m-5 2h10M20 6l4 5 4-5"/>',
    '<rect x="3" y="10" width="42" height="29" rx="5"/><circle cx="15" cy="23" r="6"/><circle cx="33" cy="23" r="6"/><path d="M15 17h18M15 29h18M9 39l4-6h22l4 6M15 21v4m-2-2h4m16-2v4m-2-2h4"/>',
    '<path d="M9 4h23l7 8v30H9zM31 5v8h7M15 13h10m-10 6h15m-15 6h7"/><circle cx="30" cy="31" r="7"/><path d="m26 31 3 3 5-6M15 36h5"/>',
    '<rect x="10" y="5" width="28" height="30" rx="7"/><path d="M10 21h28M24 6v15M17 28h1m12 0h1M8 43l9-8m23 8-9-8m-18 5h22"/>'
  ];
  const emblem=i=>`<span class="arc-emblem" ${style(i)}><svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">${paths[i]}</svg></span>`;
  const image=i=>art(i===6?'dawnline':'solo-'+i);
  const final='첫차 출발',power='전투마다 첫 3타 연합기에 피해 210 추가';
  const title=(i,p)=>i===6?final:p?C.tales[i].skill:C.tales[i].item;
  const effect=(i,p)=>i===6?power:p?C.tales[i].power:C.tales[i].gear;
  const tip=i=>['서윤 첫 타 → 3타 완성','리아가 두 번째로 공격','라힘이 첫 번째로 공격','완벽 패링 후 이안으로 공격',
    '마린이 마지막으로 공격','마지막은 꾹 눌러 금빛에 떼기','세 영웅이 한 번씩 공격'][i];
  const practice=i=>`<button class="arc-practice" data-raid="arcLesson" data-id="${i}">
    ${icon('bolt',18)} ${title(i,1)} 써보기 ${icon('right',16)}</button>`;
  const win=(v,i,p)=>i===6?v.dawn:C.rank(v,i)>p;
  const ready=(v,i,p)=>i===6?p===1&&C.count(v)===6&&duelModes.unlocked(worlds.read(),6):
    !!hero(i)&&(p===0||p===1&&!!v.heroes[i].arc&&(!v.heroes[i].stowed||v.heroes[i].arc===2));
  const next=v=>{
    const n=C.next(v);
    return n<0?6:n;
  };
  const summary=(i,v)=>i===6?v.dawn?'합동 스킬 획득':'최종전 · 검표관 베른':
    ['전용 장비 · '+title(i,0),'고유 스킬 · '+title(i,1),'개인편 전투 완료'][C.rank(v,i)];
  function tile(id){
    if(id>5&&id!==8)return '';
    const v=book.read(),i=id===8?6:id;
    return `<button class="arc-tile" ${style(i)} data-action="episode" data-id="${id}">${emblem(i)}
      <span><b>${i===6?'최종전 · 6인 교대':'전투 '+C.rank(v,i)+'/2'}</b>${i===6?C.count(v)+'/6명 집결':summary(i,v)}</span>${icon('right',16)}</button>`;
  }
  function banner(){
    const v=book.read(),n=C.count(v);
    return `<section class="arc-banner"><div><b>${icon('swords',18)} 이야기 속 전투</b>
      <span>${v.dawn?'첫차 출발 · 모든 영웅이 합동 스킬을 배웠어요.':'개인편마다 전투 두 번으로 전용 장비와 스킬을 얻으세요.'}</span></div>
      <div class="arc-crew">${v.heroes.map((h,i)=>`<button class="${h.arc===2?'lit':''}" data-action="episode" data-id="${i}" aria-label="${who(i)} 개인편 ${C.rank(v,i)}/2">${art('person-'+i*3)}</button>`).join('')}<b>${n}/6</b></div></section>`;
  }
  function ribbon(id){
    const v=book.read();
    if(id===6||id===7)return `<div class="arc-ribbon">${icon('swords',18)} 개인편 전투 ${C.count(v)}/6명 완료
      <button data-action="episode" data-id="${C.count(v)===6?id+1:next(v)}">${C.count(v)===6?id===6?'8화로':'최종전':who(next(v))+' 개인편'} ›</button></div>`;
    const i=id===8?6:id;
    return `<div class="arc-ribbon" ${style(i)}><b>${icon('swords',18)} ${id===8?'최종전':'이야기 속 전투'}</b>
      ${(id===8?[1]:[0,1]).map(p=>`<button data-action="findScene" data-part="${p}" class="${win(v,i,p)?'lit':''}">${win(v,i,p)?'✓ ':''}${id===8?'베른':p?'2. 스킬':'1. 장비'} ↓</button>`).join('')}</div>`;
  }
  function seek(p){
    const el=document.getElementById('arc-scene-'+p);
    if(el){el.scrollIntoView({block:'center',behavior:'instant'});el.focus({preventScroll:true});}
  }
  function scene(id,p){
    const i=id===8?6:id,t=C.tales[i],v=book.read(),done=win(v,i,p),finale=i===6;
    const story=finale?'베른의 가위가 닫히기 전, 선발대가 가면을 깨뜨리면 나머지 세 명이 전투를 이어받습니다.':p?t.threat:t.line;
    let action;
    if(ready(v,i,p)){
      action=`<button class="arc-go" data-action="enterScene" data-id="${i}" data-part="${p}">${icon('swords',19)} ${done?'다시 도전':p?foe(i).name+' 격파하기':'직접 싸우기'} ${icon('right',16)}</button>`;
    }else if(finale){
      const n=next(v);
      action=n===6?'<a class="arc-go" href="#raid/worlds">세계 원정에서 표 조각 모으기</a>':
        `<button class="arc-go" data-action="episode" data-id="${n}">개인편 ${C.count(v)}/6 · ${who(n)} 이야기로</button>`;
    }else action=C.rank(v,i)?`<a class="arc-go" href="#raid/gear-${i}">${t.item} 다시 장착하기</a>`:
      '<button class="arc-go" data-action="findScene" data-part="0">먼저 전용 장비 얻으러 가기 ↑</button>';
    return `<section id="arc-scene-${p}" class="arc-scene" ${style(i)} tabindex="-1">
      <div class="arc-cover">${art(foe(i).art)}<div><small>${finale?'연합전 · 0번 승강장':p?'02　수문장 전투':'01　기억 전투'}</small>
      <strong>${finale?'가위가 벌어진다':p?foe(i).name:t.scene}</strong></div></div>
      <div class="arc-script"><div>${done?(finale?'여섯 갈래의 선로에 첫 기차가 들어왔다. 이번에는 아무도 혼자 남지 않았다.':p?t.answer:t.echo):story}</div>
      <div class="arc-item">${emblem(i)}<div><small>${done?'획득 완료':finale?'합동 스킬':p?'고유 스킬':'전용 장비'}</small><b>${title(i,p)}</b><span>${effect(i,p)}</span></div></div>
      <div class="arc-hint">${p?foe(i).tip:t.how}</div>${action}
      ${(done||ready(v,i,p))?`<div class="sf-rewatch">
        <button data-action="reviewScene" data-id="${i}" data-part="${p}">${icon('play',14)} 전투 전 컷신</button>
        ${done?`<button data-action="reviewScene" data-id="${i}" data-part="${p}" data-ending>${icon('play',14)} 승리 컷신</button>`:''}</div>`:''}
      ${done&&!p?'<button class="arc-skip" data-action="findScene" data-part="1">다음 전투 위치로 ↓</button>':''}</div></section>`;
  }
  function atlas(){
    const v=book.read(),n=next(v);
    return `<div class="arc-atlas"><a class="arc-feature" href="${href(n,n<6&&C.rank(v,n)===1?1:undefined)}" ${style(n)}>${image(n)}
      <span><small>영웅 스토리　·　${C.count(v)}/6명 완료</small><strong>${who(n)} ${n===6?'집결':'개인편'} ›</strong>
      <span>${summary(n,v)}</span></span></a>
      <div class="arc-roster">${v.heroes.map((h,i)=>`<a href="${href(i)}" ${style(i)} aria-label="${who(i)} 개인편">${art('person-'+i*3)}<b>${who(i)}</b><small>${C.rank(v,i)}/2</small></a>`).join('')}</div>
      <a class="arc-library" href="#series">${icon('book',16)} 새벽선 9부작 · 이야기 속 전투 열기 ${icon('right',16)}</a></div>`;
  }
  function profile(v,i){
    const h=v.heroes[i],n=C.rank(v,i);
    return `<div class="arc-profile" ${style(i)}>
      <a class="arc-feature" href="${href(i)}">${image(i)}<span><small>${who(i)} 개인편　${n}/2</small><strong>${saga.episodes[i].title} ›</strong><span>이야기에서 전투하기</span></span></a>
      ${[0,1].map(p=>`<div class="arc-item">${p?icon('bolt',28):emblem(i)}<div>
        <small>${p?'고유 스킬':'전용 장비'}　·　${n<=p?'잠김':p?'자동 발동':h.stowed?'해제됨':'장착 중'}</small>
        <b>${title(i,p)}</b><span>${effect(i,p)}</span></div>
        ${!p&&n?`<button data-raid="arcEquip" data-id="${i}">${h.stowed?'장착':'해제'}</button>`:''}</div>`).join('')}
      ${n===2?practice(i):''}
      <a class="arc-go" href="${href(i,n?1:0)}">${n===2?'수문장 다시 도전':n&&h.stowed?'수문장 전투 살펴보기':n?'장비를 들고 수문장에게 도전':'첫 전투로 이동'} ${icon('right',17)}</a>
      <a class="arc-library" href="${href(6,1)}">${v.dawn?final+' · '+power:'합동 스킬 · 개인편 '+C.count(v)+'/6명 + 최종전'} ›</a></div>`;
  }
  function mission(i){
    const v=book.read(),p=i===6||C.rank(v,i)?1:0;
    const text=i===6?v.dawn?'첫차 출발 · 획득 완료':'합동 스킬 · 개인편 '+C.count(v)+'/6명':
      !p?'개인편에서 '+title(i,0)+' 얻기':v.heroes[i].arc===2?title(i,1)+' · 해금 완료':
      v.heroes[i].stowed?'전용 장비를 다시 장착하세요':'승리하면 '+title(i,1)+' 해금';
    return `<a class="arc-library" href="${href(i,p)}">${icon('book',16)} ${text} ›</a>`;
  }
  function lessonResult(s){
    const i=s.arcLesson,name=title(i,1),success=s.arcUsed?.has(name);
    return `<section class="arc-result" ${style(i)}>
      <div class="arc-feature">${image(i)}<span><small>${who(i)} · ${success?'발동 성공':'다시 연습'}</small><strong>${name}</strong></span></div>
      <p>${success?effect(i,1):tip(i)+' · 막은 뒤 공격 버튼을 순서대로 누르세요.'}</p>
      <a class="arc-go" href="${href(i,1)}">${icon('book',17)} 이 장면부터 이어 읽기 ›</a>
      <div class="raid-row"><button class="secondary" data-raid="arcLesson" data-id="${i}">다시 연습</button>
        ${i===6?'<button data-raid="lessonFight" class="secondary">내 팀으로 출격 ›</button>':
          `<a class="secondary" href="${href(next(book.data))}">${next(book.data)===6?'최종전으로':'다음 개인편'} ›</a>`}</div>
    </section>`;
  }
  function result(s){
    const v=book.data,i=s.foe.id,part=s.memory?0:1,t=C.tales[i],won=s.outcome==='win',earned=s.arcPrize;
    if(!s.chapter&&!earned)return won?mission(i):'';
    const name=title(i,part);
    const after=i===6?'가위가 닫히기 전, 열차가 움직이기 시작했다.':part?t.answer:t.echo;
    const missed=i===6?'세 명의 후발대가 기다리고 있어요.':part?foe(i).tip:t.how;
    return `<section class="arc-result" ${style(i)}>
      <div class="arc-feature">${image(i)}<span><small>${who(i)} · ${s.memory?t.scene:foe(i).name}</small>
      <strong>${won?earned?(i===6?'합동 스킬 해금':part?'고유 스킬 해금':'전용 장비 장착'):'전투 완료':'다시 일어설 시간'}</strong></span></div>
      <p>${won?after:missed}</p>
      ${won&&win(v,i,part)?`<div class="arc-item">${emblem(i)}<div><small>${earned?'신규 획득':'보유 중'}</small><b>${name}</b><span>${effect(i,part)}</span></div></div>`:''}
      ${won&&part&&win(v,i,part)?practice(i):''}
      ${won&&part&&i!==6&&C.count(v)===6?'<a class="arc-library" href="#series/episode/6">여섯 영웅 집결 · 연합전 7화부터 읽기 ›</a>':''}
      ${!won?`<button class="arc-go" data-raid="arcRetry">${icon('again',16)} 다시 도전</button>`:''}
      <a class="${won?'arc-go':'arc-library'}" href="${href(i,part)}">${icon('book',17)} ${won?'이 장면부터 이어 읽기':'이야기로 돌아가기'} ›</a>
      ${won?`<div class="raid-row">${i===6?'<a class="secondary" href="#series">전체 이야기</a>':`<button data-raid="growth" data-id="${i}" data-tab="arc" class="secondary">장비와 스킬</button>`}
        ${i===6?'<button data-raid="lessonFight" class="secondary">내 팀으로 출격 ›</button>':
          `<a class="secondary" href="${part?href(next(v)):href(i,1)}">${part?next(v)===6?'최종전으로':'다음 개인편':'수문장으로'} ›</a>`}</div>`:''}
      ${book.warning?`<p class="g-warning">${book.warning}</p>`:''}</section>`;
  }
  function flash(c){
    return `${emblem(c.id)}<span><strong>${c.name}</strong><small>${c.text}</small></span>`;
  }
  return {book,worlds,tile,banner,ribbon,scene,seek,atlas,mission,profile,result,flash,href,ready,lessonResult,title,tip,emblem};
})();
