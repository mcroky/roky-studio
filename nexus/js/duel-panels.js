'use strict';
// Shared battle UI for the atlas, episode results and consecutive fights.
const duelPanels=(()=>{
  const {heroes,levels,hz}=parryCore;
  const M=duelModes;
  const name=id=>heroes[id]?.name||'전원 집결';
  const color=f=>`style="--land:${f.color}"`;
  const num=n=>Math.round(n).toLocaleString('ko-KR');
  const warning=book=>book.warning?`<p class="raid-note save-warning" role="status">${book.warning}</p>`:'';
  const rank=mask=>`<span class="stage-stars" aria-label="별 ${M.count(mask)}개">${[1,2,4].map(n=>`<i class="${n&mask?'lit':''}">★</i>`).join('')}</span>`;
  const crew=ids=>`<span class="duel-crew">${ids.map(id=>`<span>${art('person-'+id*3)}${name(id)}</span>`).join('')}</span>`;
  const bg=f=>`<span class="duel-land">${art(f.id===6?'station':'world-'+f.id)}</span>${art(f.art)}`;
  const card=(f,label,action)=>`<button class="stage-tile" ${color(f)} data-raid="${action}" data-id="${f.id}">
    ${bg(f)}<span class="stage-caption"><small>${label}</small><b>${f.name}</b></span></button>`;
  function paths(v,run){
    const completed=chronicle.progress(chronicleUI.book.data);
    return `<div class="duel-paths">
      <button data-raid="worlds" aria-label="영웅 스토리와 세계 원정">${icon('globe',18)}스토리 <small>${completed}/13</small></button>
      <button data-raid="rush">${icon('flame',18)}오늘의 연전 <small>${run?run.wait?'보상':(run.round+1)+'/3':'3전'}</small></button>
      <button class="classic-go" data-raid="start" title="기존 패링과 3연타">${icon('guard',17)}기본전</button>
    </div>`;
  }
  function atlas(book){
    const v=book.read(),last=M.foes[6],can=M.unlocked(v,6);
    const wins=v.stages.slice(0,6).filter(s=>s.mask).length;
    return `${chronicleUI.atlas()}<div class="atlas-label"><p>세계 원정 · 수문장 ${wins}/6</p><b>★ ${M.stars(v)} / 21</b></div>
      <div class="stage-grid">${M.foes.slice(0,6).map(f=>`<div>
        ${card(f,`${f.world} · ${name(f.id)}`,'mission')}
        ${rank(v.stages[f.id].mask)}
      </div>`).join('')}</div>
      <button class="final-stage" ${color(last)} data-raid="mission" data-id="6" ${can?'':'disabled'}>
        ${bg(last)}<span><small>${can?'최종전 · 여섯 영웅의 합동 작전':'수문장 '+wins+' / 6 격파'}</small>
        <b>종점에서 만나요</b></span>${can?rank(v.stages[6].mask)+icon('right',18):'도전 잠김'}
      </button>${warning(book)}`;
  }
  function banner(f,label,text){
    return `<div class="foe-banner" ${color(f)}>${bg(f)}<div>
      <small>${label}</small><h3>${f.title}</h3><p>${text}</p>
    </div></div>`;
  }
  function tasks(f,mask){
    return `<ul class="stage-tasks">${['60초 안에 승리',...f.goals].map((title,i)=>`<li class="${mask&(1<<i)?'lit':''}"><span>★</span>${title}</li>`).join('')}</ul>`;
  }
  const storyline=f=>`<a class="story-jump" href="#series/episode/${f.id}">${icon('book',15)} ${f.id<6?name(f.id)+' 개인편':'새벽선 연합편'} 읽기 ${icon('right',14)}</a>`;
  function mission(book,config){
    const {foe:f,team,difficulty:d,reserve}=config,v=book.data.stages[f.id],best=v.best[d];
    return `${banner(f,`${f.world}　/　${name(f.id)}`,f.intro)}
      <div class="trait-note" ${color(f)}><b>${icon('guard',17)}${f.tag}</b><p>${f.tip}</p></div>
      <div class="stage-line"><b>출전 팀</b>${crew(team)}</div>
      ${reserve?`<div class="stage-line"><b>후발대</b>${crew(reserve)}</div>`:''}
      <div class="stage-line"><b>${levels[d].name} · 최고 기록</b><span>${best?(best/hz).toFixed(2)+'초':'기록 없음'}</span></div>
      ${tasks(f,v.mask)}
      ${chronicleUI.mission(f.id)}
      <button class="primary wide" data-raid="sortie" data-id="${f.id}">${icon('play',18)} ${f.name} 도전</button>
      ${v.mask?`<details class="coach-detail"><summary>${icon('ticket',17)} 승리 후 이야기 ${icon('down',14)}</summary><p>${f.outro}</p></details>`:''}
      ${storyline(f)}`;
  }
  function storyResult(book,s){
    const f=s.foe,won=s.outcome==='win',v=book.data;
    const next=v.stages.findIndex(n=>!n.mask);
    const goNext=won&&next>=0&&next!==f.id&&M.unlocked(v,next);
    return `${banner(f,f.world+' · '+(won?f.id===6?'전원 귀환':'표 조각 획득':'남은 체력 '+num(s.boss)),won?f.outro:f.tip)}
      <div class="stage-line"><b>${s.level.name} · ${s.time.toFixed(2)}초</b><span>${num(parryCore.rating(s).points)}점</span></div>
      <div class="stage-line"><b>이번 전투</b>${rank(M.earned(s))}</div>
      ${tasks(f,M.earned(s))}
      ${won&&f.id<6&&M.unlocked(v,6)&&!v.stages[6].mask?'<p class="terminal-ready">여섯 조각이 모였습니다. 최종전이 열렸어요!</p>':''}
      <div class="raid-row">
        <button class="secondary" data-raid="worlds">세계 원정</button>
        <button class="primary" data-raid="${goNext?'mission':'sortie'}" data-id="${goNext?next:f.id}">${goNext?next===6?'최종전으로':'다음 세계':'다시 도전'} ${icon('right',16)}</button>
      </div>${goNext?`<div class="post-match"><button data-raid="sortie" data-id="${f.id}">${icon('again',15)} 다시 도전</button>${storyline(f)}</div>`:storyline(f)}
      ${warning(book)}${parryCoach.report(s)}`;
  }
  const G=duelRush;
  const band=(id,done,now,i)=>{
    const f=M.foes[id];
    return `<div ${color(f)} class="rush-stop ${done?'cleared':now?'current':''}">
      ${bg(f)}<i>${done?icon('check',16):'0'+(i+1)}</i><b>${f.name}</b></div>`;
  };
  const route=(day,round)=>`<div class="rush-road">${G.route(day).map((id,i)=>band(id,i<round,i===round,i)).join('')}</div>`;
  function equipped(ids){
    if(!ids.length)return '';
    return `<div class="equipped">${ids.map(id=>{
      const item=G.rewards[id];
      return `<div style="--land:${item.color}">${icon(item.glyph,18)}<b>${item.name}</b><span>${item.tip}</span></div>`;
    }).join('')}</div>`;
  }
  function tapes(v){
    const unlocked=i=>!!(v.tapes&(1<<i));
    return `<details class="coach-detail radio-shelf"><summary>${icon('sound',17)} 심야 방송　${G.broadcasts.filter((_,i)=>unlocked(i)).length} / 7 ${icon('down',15)}</summary>
      <p>연전을 완주하면 그날의 방송 대본을 얻습니다. 일주일마다 순서가 돌아와요.</p>
      ${G.broadcasts.map(([a,b],i)=>`<article><b>0${i+1}　${unlocked(i)?a:'미수신'}</b>${unlocked(i)?`<p>${b}</p>`:''}</article>`).join('')}</details>`;
  }
  function choices(r){
    return `<div class="reward-choices">${G.offers(r.day,r.round).map(id=>{
      const item=G.rewards[id];
      return `<button data-raid="benefit" data-id="${id}" data-run="${r.serial}" data-stop="${r.round}" style="--land:${item.color}">
        <i>${icon(item.glyph,22)}</i><span><b>${item.name}</b><small>${item.tip}</small></span>${icon('right',16)}
      </button>`;
    }).join('')}</div>`;
  }
  function runSummary(r){
    return `<div class="stage-line"><b>남은 체력 ${r.hp}${r.perks.includes(1)||r.shield?'　보호막 '+(r.perks.includes(1)?21:r.shield):''}</b><span>누적 ${num(G.total(r))}점</span></div>`;
  }
  const currentFoe=(day,idx)=>{
    const f=M.foes[G.route(day)[idx]];
    return `<div class="trait-note" ${color(f)}><b>${icon('fist',17)}${idx+1}전　${f.name}</b><p>${f.id===6?'정지, 속임수, 삼연타가 차례로 나와요. 지금 팀으로 끝까지 버티세요.':f.tip}</p></div>`;
  };
  function rush(book,team,level,today){
    const v=book.read(),r=v.active,d=r?.difficulty??level,at=r?.day??today,idx=r?.round||0;
    const best=v.day===at?v.daily[d]:0;
    return `<div class="atlas-label"><p>${puzzle.dayStamp(at)} · ${levels[d].name}</p><b>${r?'이어서 도전':'보스당 60초'}</b></div>
      ${route(at,idx)}
      ${r?runSummary(r):'<p class="rush-how">체력 하나로 세 보스를 꺾으세요. 한 판 이길 때마다 보상 하나를 고릅니다. 쓰러지면 첫 전투부터 다시 시작해요.</p>'}
      ${r?.wait?`<h3>보상을 하나 고르세요</h3>${choices(r)}`:`
        <div class="stage-line"><b>출전 팀</b>${crew(r?.team||team)}</div>
        ${equipped(r?.perks||[])}${currentFoe(at,idx)}
        <button class="primary wide rush-go" data-raid="runFight" data-id="${r?.serial||0}" data-day="${at}">${icon('play',17)}${r?idx+1+'전 시작':'연전 시작'}</button>`}
      ${r?`<p class="raid-note">이 전투를 시작하는 시점부터 이어 할 수 있습니다. 날짜가 바뀌어도 진행 중인 코스는 유지돼요.</p>
        <button class="exit-run" data-raid="leaveRun" data-id="${r.serial}">진행 중인 연전 포기</button>`:
        `<p class="raid-note">매일 밤 12시(한국 시간)에 상대와 보상 후보가 바뀝니다. 완주하면 오늘의 심야 방송 ‘${G.broadcasts[at%7][0]}’을 받아요.</p>`}
      <div class="stage-line"><b>${r&&at!==today?'해당 날짜':'오늘'} 최고　${best?num(best)+'점':'—'}</b><span>역대 최고　${v.best[d]?num(v.best[d])+'점':'—'}</span></div>
      <div class="stage-line"><b>누적 완주　${v.wins}회</b><span>${v.lastWin>=today-1?v.streak:0}일 연속 완주</span></div>
      ${tapes(v)}${warning(book)}`;
  }
  function confirmLeave(serial){
    return `<p class="raid-lead">지금 연전에서 얻은 보상과 점수를 포기할까요? 완주 기록과 모은 방송은 그대로 남습니다.</p>
      <div class="raid-row"><button class="secondary" data-raid="abandon" data-id="${serial}">포기하기</button>
      <button class="primary" data-raid="rush">계속 도전</button></div>`;
  }
  function rushResult(book,s){
    const result=s.runResult,v=book.data,r=v.active;
    if(!result)return `<p class="raid-lead">다른 창에서 연전 진행 상황이 바뀌었어요. 최신 저장 지점을 확인하세요.</p><button class="primary wide" data-raid="rush">연전으로</button>`;
    if(result.won&&!result.finished&&r?.wait&&s.serial===r.serial&&r.round===s.round+1){
      return `<div class="atlas-label"><p>${s.foe.name} 격파 · +${num(result.points)}점</p><b>다음　${M.foes[G.route(s.day)[r.round]].name}</b></div>
        ${runSummary(r)}<h3>보상 하나 선택</h3>${choices(r)}
        <button class="secondary wide" data-raid="backLobby">저장하고 나가기</button>
        ${warning(book)}${parryCoach.report(s)}`;
    }
    const [title,story]=G.broadcasts[s.day%7];
    return `${route(s.day,s.round+Number(result.won))}
      <p class="raid-conclusion">${result.finished?`${s.level.name} · ${v.streak}일 연속 완주`:`${s.round+1}전 · ${s.foe.name} 체력 ${num(s.boss)} 남음`}</p>
      <div class="score-big">${num(result.score)} <small>점</small>${result.record?'<em>최고 기록</em>':''}</div>
      ${result.finished?`<div class="radio-script"><b>${icon('sound',17)} 심야 방송　${title}</b><p>${story}</p></div>`:
        `<p class="battle-tip">${s.foe.tip}</p>`}
      <div class="raid-row"><button class="secondary" data-raid="backLobby">팀 변경</button><button class="primary" data-raid="rush">오늘의 연전 ${icon('right',16)}</button></div>
      ${warning(book)}${parryCoach.report(s)}`;
  }
  return {paths,atlas,mission,storyResult,rush,confirmLeave,rushResult,equipped};
})();
