'use strict';
// Hunt results have their own score tables. Training, playback and Vern's
// original AX challenge never pay out or overwrite hunt progress.
const huntPanels=(()=>{
  const H=huntCore,P=parryCore;
  const {int,list}=duelStore;
  const count=bits=>{
    let n=0;
    while(bits){bits&=bits-1;n++;}
    return n;
  };
  const number=n=>n.toLocaleString('ko-KR');
  const empty=()=>({version:1,stamp:0,days:0,rows:H.bosses.map(()=>P.levels.map(()=>({best:0,fastest:0,mask:0,mastered:0,wins:0,plays:0})))});
  function valid(v){
    return int(v.stamp,0,1e6)&&int(v.days,0,1e6)&&list(v.rows,H.bosses.length,row=>
      list(row,P.levels.length,n=>n&&int(n.best,0,1e6)&&int(n.plays,0,1e9)&&int(n.wins,0,n.plays)&&
        (n.mastered===undefined||int(n.mastered,0,255))&&
        int(n.mask,0,7)&&(!n.mask||!!(n.mask&1))&&!!n.mask===!!n.wins&&
        int(n.fastest,0,P.roundTime*P.hz)&&!!n.fastest===!!n.wins));
  }
  const open=storage=>duelStore.open('nexus.hunts.v1',empty,valid,storage);
  // A perfect first response followed by a miss or a KO before the last
  // beat is not a cleared pattern. Multiple clean repetitions count once.
  function completed(s){
    let index=-1,clean=false,mask=0;
    for(const row of s.timings){
      if(row.step===1){index++;clean=true;}
      clean=clean&&duelReplay.success(row.result);
      if(clean&&row.step===row.num)mask|=1<<s.patterns[index].index;
    }
    return mask;
  }
  function record(book,s,day){
    if(!s.hunt||s.practice||!s.outcome)return;
    const points=P.rating(s).points;
    const won=s.outcome==='win';
    const mask=won?1+(s.time<=45?2:0)+(!s.stats.hits&&!s.stats.blocked?4:0):0;
    const daily=won&&s.day===day&&s.hunt.id===H.today(day);
    const moves=completed(s);
    let result;
    book.change(v=>{
      const n=v.rows[s.hunt.id][s.difficulty];
      result={mask,stars:mask&~n.mask,record:points>n.best,daily:daily&&v.stamp<day};
      result.added=count(moves&~n.mastered);
      n.mastered=(n.mastered||0)|moves;
      result.mastered=count(n.mastered);
      result.next=H.nextOpener(s.opener,n.mastered);
      n.plays++;
      n.best=Math.max(n.best,points);
      if(won){
        n.mask|=mask;n.wins++;
        n.fastest=Math.min(n.fastest||Infinity,s.frame);
        if(result.daily){v.stamp=day;v.days++;}
      }
    });
    return result;
  }
  const cleared=v=>v.rows.filter(row=>row.some(r=>r.wins)).length;
  const marks=mask=>['격파','45초 이내','무피격'].map((t,i)=>`<span class="${mask&(1<<i)?'earned':''}">${icon('gem',13)}${t}</span>`).join('');
  const face=(b,dim=false)=>`<span class="hunt-face" style="--rune:${b.color}">${art(b.art)}${dim?icon('check',14):''}</span>`;
  function entry(book,day){
    const v=book.read(),today=H.today(day);
    return `<div class="hunt-entry" role="group" aria-label="보스 도전">
      <button class="hunt-link" data-raid="hunts" data-id="${today}" aria-label="보스 도전 · 오늘의 표적 ${H.bosses[today].short}">
        <b>보스 도전 ${icon('right',14)}</b><small>${cleared(v)} / 5 격파</small></button>
      ${H.bosses.map(b=>`<button data-raid="hunts" data-id="${b.id}" class="hunt-tile${b.id===today?' target':''}" aria-label="${b.name} · ${b.tag}" title="${b.name} · ${b.tag}">${face(b,v.rows[b.id].some(n=>n.wins))}</button>`).join('')}
    </div>`;
  }
  function detail(book,id,level,day,team,profile){
    const b=H.bosses[id],v=book.read(),row=v.rows[id][level],today=H.today(day);
    const disabled=P.valid(team)?'':'disabled';
    const moveList=b.patterns.map(([title,code],i)=>{
      const done=row.mastered&(1<<i);
      return `<button data-raid="huntLab" data-id="${i}" data-mastered="${!!done}" ${disabled}>
        <span>${i<4?'1':'2'}단계</span><b>${title}</b>
        <small>${[...code].map(key=>H.labels[key]).join(' › ')}</small>
        ${done?`<i aria-label="실전 성공" role="img">${icon('check',15)}</i>`:icon('play',15)}</button>`;
    }).join('');
    return `<section class="hunt-dossier" style="--rune:${b.color}">
      <nav class="hunt-tabs" aria-label="상대 선택">
        ${H.bosses.map(f=>`<button data-raid="viewHunt" data-id="${f.id}" aria-pressed="${id===f.id}" style="--rune:${f.color}">
          ${face(f,!!v.rows[f.id][level].wins)}<b>${f.short}</b>${f.id===today?`<em>${v.stamp===day?'완료':'오늘'}</em>`:''}</button>`).join('')}
      </nav>
      <div class="hunt-art">
        ${art('world-'+b.stage)}${art(b.art)}
        <div><small>${b.world}　/　${P.levels[level].name}</small><h3>${b.name}</h3>
          <b>${b.tag}</b><p>${b.intro}</p></div>
      </div>
      <div class="hunt-tips"><b>${icon('guard',17)} ${b.patterns[0][0]}</b>${b.tip}</div>
      <div class="hunt-status"><div>${marks(row.mask)}</div>
        <strong>${row.best?'최고 '+number(row.best)+'점':id===today?'오늘의 표적':'첫 도전'}</strong></div>
      <div class="raid-row hunt-actions">
        <button class="secondary" data-raid="huntLab" data-id="0" ${disabled}>${icon('guard',17)} 고유기 연습</button>
        <button class="primary" data-raid="huntStart" data-id="${id}" ${disabled}>${icon('play',17)} 도전 시작 <span>60초</span></button>
      </div>
      ${profile?growthUI.drop(profile,id,day):''}
      ${disabled?'<p class="raid-note">팀 편성에서 영웅 세 명을 먼저 골라 주세요.</p>':''}
      <div class="hunt-screening">
        <button data-raid="huntDemo" ${disabled}>${icon('play',15)} 시범전 보기</button>
        <span>내 팀으로 고유기와 각성 패턴을 시연해요.</span>
      </div><aside class="replay-error" role="status"></aside>
      <details class="hunt-practice"><summary>${icon('list',16)} 패턴별 연습 <b>실전 성공 ${count(row.mastered)} / 8</b> ${icon('down',16)}</summary>
        <p>${b.twist} 각 패턴을 피해 없이 세 번 연습할 수 있어요. 실전에서 모든 동작에 연속 성공하면 ✓ 표시가 남아요.</p>${moveList}</details>
      <footer>${icon('center',15)}<span>오늘의 표적　<b>${H.bosses[today].short}</b> ${v.stamp===day?'격파 완료':'· 매일 자정 교체'}</span><span>누적 ${v.days}일</span></footer>
      ${book.warning?`<p class="raid-note">${book.warning}</p>`:''}
    </section>`;
  }
  function scores(book){
    const v=book.read();
    return `<details class="hunt-history"><summary>${icon('medal',18)} 보스 도전 <b>${cleared(v)} / 5 격파</b> ${icon('down',16)}</summary>
      ${H.bosses.map(b=>`<div class="hunt-scores">${face(b)}<span><b>${b.name}</b><small>${v.rows[b.id].reduce((a,r)=>a+r.wins,0)}승</small></span>
        ${v.rows[b.id].map((r,i)=>`<div><small>${P.levels[i].name} · ${count(r.mask)}◆</small><b>${r.best?number(r.best):'—'}</b><small>${r.fastest?(r.fastest/P.hz).toFixed(1)+'초':'—'}</small></div>`).join('')}</div>`).join('')}
      <p class="raid-note">난이도별 최고 점수와 최단 기록입니다. 격파, 45초 이내 승리, 무피격 승리를 달성할 때마다 보석이 하나씩 채워집니다.</p>
    </details>`;
  }
  function report(s,warning){
    const r=s.huntResult,patterns=s.hunt.patterns;
    return `<div class="hunt-result" style="--rune:${s.hunt.color}">${face(s.hunt)}
      <div><strong>${s.hunt.tag} ${s.stats.signatures}회${r.daily?' · 오늘의 표적 격파':r.stars?' · 새 보석 '+count(r.stars)+'개':''}</strong>
      <div>${marks(r.mask)}</div>
        <button class="hunt-study" data-raid="hunts" data-id="${s.hunt.id}" data-list>
          패턴 성공 ${r.mastered} / 8${r.added?' · 신규 +'+r.added:''} ${icon('right',13)}</button></div></div>
      ${s.outcome==='win'?`<p class="hunt-ending">${s.hunt.outro}</p>`:''}
      <div class="hunt-choices">
        <button class="hunt-next" data-raid="hunts" data-id="${s.outcome==='win'?(s.hunt.id+1)%H.bosses.length:s.hunt.id}">${icon('swords',16)} 보스 선택</button>
        <button class="hunt-remix" data-raid="swapPattern" data-id="${r.next}">
          <b>${icon('shuffle',15)} 다른 패턴으로 도전</b>
          <small>${patterns[r.next][0]} → ${patterns[r.next+4][0]}</small>
        </button>
      </div>
      ${warning?`<p class="raid-note">${warning}</p>`:''}`;
  }
  return {open,entry,detail,scores,report,record};
})();
