'use strict';
// Unlocked by real fights, browsable and playable in any order from day one.
const heroBook=(()=>{
  const H=heroCore,P=parryCore,heroes=P.heroes;
  const keys=Object.keys(H.unions).sort();
  const fresh=()=>({version:1,techniques:[],arts:[],unions:[]});
  const unique=(a,n,test)=>Array.isArray(a)&&a.length<=n&&a.every(test)&&new Set(a).size===a.length;
  const valid=v=>unique(v.techniques,6,id=>duelStore.int(id,0,5))&&unique(v.arts,12,id=>duelStore.int(id,0,11))&&
    unique(v.unions,20,k=>keys.includes(k));
  const open=storage=>duelStore.open('nexus.heroes.v1',fresh,valid,storage);
  function record(book,s){
    if(!s.outcome||s.practice)return;
    const seen=s.arsenal.book,acquired=[];
    if(!seen.techniques.length&&!seen.arts.length&&!seen.unions.length)return;
    book.change(v=>{
      for(const group of ['techniques','arts','unions']){
        for(const id of seen[group]){
          if(v[group].includes(id))continue;
          v[group].push(id);
          acquired.push(group==='unions'?'진 · '+H.unions[id].name:group==='arts'?
            (id>5?H.variants[id-6]:eclipseArts[id]).name:H.weapons[id].move);
        }
      }
      return !!acquired.length;
    });
    s.discoveries=acquired;
  }
  function front(team,id){
    const roster=P.valid(team)?team:P.setup;
    return [id,...roster.filter(k=>k!==id).slice(0,2)];
  }
  function roster(team,view){
    if(view.tab==='hero')return front(team,view.id);
    if(P.valid(team)&&P.link(team).key===view.key)return team.slice();
    return Array.from(view.key,Number);
  }
  function tick(unlocked){
    return unlocked?`<i class="book-tick" title="실전 사용 완료" aria-label="실전 사용 완료">${icon('check',14)}</i>`:'';
  }
  function portrait(id){
    return art('person-'+id*3);
  }
  const names=team=>team.map(id=>heroes[id].name).join(' · ');
  const touch=()=>matchMedia('(pointer:coarse)').matches||innerWidth<740;
  function heroPage(v,id,team){
    const h=heroes[id],m=H.weapons[id],alt=H.variants[id],base=eclipseArts[id];
    return `<div class="raid-skill-list relic-picks" role="group" aria-label="영웅 선택">${heroes.map(hero=>`
      <button data-raid="viewHero" style="--hero:${hero.color}" data-id="${hero.id}" aria-pressed="${hero.id===id}">
        ${portrait(hero.id)}<b>${hero.name}</b>${tick(v.techniques.includes(hero.id))}</button>`).join('')}</div>
      <section class="hero-preview" style="--hero:${h.color};--focus:${[71,83,77,50,22,48][id]}%">
        <div class="hero-paint">${art('solo-'+id)}<strong>${h.name}<small>${m.name}</small></strong>${art('relic-'+id)}</div>
        <div class="hero-moves">
          <span>기본 공격 · ${h.power} 피해</span>
          <p>${h.hint}</p>
          <b>${icon(h.glyph,18)} ${m.move} <small>+${m.hits.reduce((a,b)=>a+b,0)}</small> ${tick(v.techniques.includes(id))}</b>
          <strong>${m.short} 버튼 → ${m.how}</strong><p>${m.reward}</p>
        </div>
      </section>
      <div class="art-pair">
        ${[base,alt].map((move,i)=>`<div><span>${i?'초상화 두 번 · 전환':'초상화 한 번 · 필살기'}</span>
          <b>${move.name} ${tick(v.arts.includes(i*6+id))}</b>
          <p><em>${move.damage}</em> 피해 · ${move.desc}</p></div>`).join('')}
      </div>
      <div class="raid-row hero-cta">
        <button class="primary" data-raid="heroLab">${icon('play',17)}${h.name} 연습</button>
        <button class="secondary" data-raid="heroDemo">시범 보기</button>
        <button class="secondary" data-raid="heroEquip">${icon('shuffle',16)}선두로 편성</button>
      </div>
      <p class="book-explain">${names(team)} 순서로 연습해요. 선두로 편성하면 이 순서로 팀을 저장합니다.</p>`;
  }
  function unionHeader(team,v,key){
    const u=H.unions[key];
    const steps=u.beats.map(i=>`<i style="--hero:${heroes[i].color}">${art('relic-'+i)}</i>`).join('');
    return `<section class="union-preview">
      <div class="union-faces">${team.map(i=>`<div style="--hero:${heroes[i].color}">${portrait(i)}<span>${heroes[i].name}</span></div>`).join('')}</div>
      <div><span>진 연합기 · ${u.beats.length}연격 · 추가 피해 ${u.damage}</span>
      <strong>${u.name} ${tick(v.unions.includes(key))}</strong><p>${u.desc}</p>
      <div class="union-order" aria-label="공격 순서 ${names(u.beats)}">${steps}</div></div>
    </section>
    <div class="raid-row hero-cta">
      <button class="primary" data-raid="heroLab">${icon('play',17)}이 조합 연습</button>
      <button class="secondary" data-raid="heroDemo">시범 보기</button>
      <button class="secondary" data-raid="heroEquip">${icon('shuffle',16)}이 팀으로 편성</button>
    </div>
    <p class="book-explain">첫 타에 ${H.weapons[team[0]].short} 버튼${touch()?'':' 또는 Space'} → ${H.weapons[team[0]].how} → 남은 두 번 공격</p>`;
  }
  function unionPage(v,key,team,day){
    const today=raidTickets.daily(day);
    return `<div class="union-choice">${unionHeader(team,v,key)}</div>
      <div class="union-grid" role="group" aria-label="조합 선택">
      ${keys.map(k=>`<button data-raid="viewUnion" data-id="${k}" aria-pressed="${k===key}">
        <i>${Array.from(k,c=>art('relic-'+c)).join('')}</i>
        <span>${k===today?'오늘 · ':''}${H.unions[k].name}</span>${tick(v.unions.includes(k))}
      </button>`).join('')}</div>`;
  }
  function render(book,view,selected,order,day){
    const v=book.read(),team=roster(selected,view),active=view.tab==='hero';
    return `<div class="book-tabs">
      <button data-raid="heroPage" aria-pressed="${active}">영웅 기술 <em>${v.techniques.length}/6</em></button>
      <button data-raid="unionPage" aria-pressed="${!active}">진 연합기 <em>${v.unions.length}/20</em></button>
    </div>
    <div class="book-note">${active?touch()?'반격 중 왼쪽 버튼으로 기술 시작':'반격 중 왼쪽 버튼이나 Space로 기술 시작':'영웅 기술에 성공한 뒤 세 번째 타격까지 완성'}
      <small>${active?'필살기 '+v.arts.length+'/12':'실전 사용 기록'}</small></div>
    ${active?heroPage(v,view.id,team):unionPage(v,view.key,team,day)}
    ${active&&order?`<section class="book-formation"><h3>현재 팀 공격 순서</h3>${order}</section>`:''}
    <p class="raid-note">${icon('check',14)} 실전에서 사용한 기술만 기록됩니다. 연습은 필살기 100%로 시작합니다. 기술 성공 시 120점, 진 연합기 발동 시 160점. 각성전과 보스 도전에서는 기술 성공 시 필살기가 10% 더 찹니다. ${book.warning}</p>
    ${active?`<a class="secondary wide" href="#series">영웅들의 이야기 ${icon('book',18)}</a>`:''}`;
  }
  function report(s){
    const v=s.arsenal.book,discovered=s.discoveries;
    if(!v.techniques.length&&!v.arts.length&&!v.unions.length)return '';
    return `<div class="hero-result">
      <b>${icon('sparkle',16)} 영웅 기술 ${s.stats.techniques}회 · 진 연합기 ${s.stats.unions}회</b>
      ${discovered?.length?`<p>도감에 추가　${discovered.join(' · ')}</p>`:''}
      <button data-raid="skills">도감 보기 ${icon('right',14)}</button></div>`;
  }
  function labHint(s,weapon){
    const {last,union}=s.arsenal;
    if(!union)return (last?H.advice(last)+'. ':'')+'반격 때 '+weapon.short+' 버튼을 누르고 '+weapon.how+'. 성공한 뒤 3타를 완성해 보세요.';
    const plan=H.unions[union.key];
    if(union.bonus)return '기본 '+plan.damage+' + 조건 보너스 '+union.bonus+' 피해 · '+plan.desc;
    if(union.key==='025')return '마지막 공격을 약 0.5초 누른 뒤 금빛에서 떼면 태양 폭발 피해 235가 더해집니다.';
    if(union.key==='035')return '이안의 초상화를 두 번 눌러 천 개의 달을 먼저 쓰면 월식 피해 210을 더할 수 있어요.';
    if(union.key==='145')return '리아의 회복 필살기로 미리 체력을 채워 보세요. 넘친 회복량 1마다 피해가 23씩 늘어요.';
    return plan.desc;
  }
  function labResult(s){
    const h=s.arsenal,t=h.last,a=h.book.arts[0];
    const training=t?H.weapons[t.id]:H.weapons[s.team[0]];
    const artName=a==null?'사용 안 함':a>=6?H.variants[a-6].name:eclipseArts[a].name;
    return `<div class="pause-crew">${s.team.map(portrait).join('')}</div>
      <p class="raid-conclusion">${h.union?'진 · ':''}${s.combo.name} ${h.union?'성공!':'완성'}</p>
      <div class="score-big">${(s.level.hp-s.boss).toLocaleString('ko-KR')} <small>피해</small></div>
      <div class="lab-recap"><div>필살기<b>${artName}</b></div>
      <div>영웅 기술<b>${t?training.move+(t.success?' 성공':' 실패'):'사용 안 함'}</b></div>
      <div>진 연합기<b>${h.union?'추가 피해 '+h.union.value:'미발동'}</b></div></div>
      <p class="raid-lead">${labHint(s,training)}</p>
      <div class="raid-row"><button class="primary" data-raid="repeatHero">${icon('again',16)} 다시 연습</button>
      <button class="secondary" data-raid="nextHero">다음 영웅 ${icon('right',15)}</button></div>
      <div class="raid-row"><button class="secondary" data-raid="skills">영웅 도감</button>
      <button class="secondary" data-raid="deployHero">이 팀으로 출전</button></div>`;
  }
  return {open,record,front,roster,render,labResult,report,keys};
})();
