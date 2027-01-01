'use strict';
const replayView=(()=>{
  const P=parryCore,V=duelReplay;
  const rates=[.5,1,2];
  const points=n=>n.toLocaleString('ko-KR')+'점';
  const label=t=>t.kind==='hunt'?t.opener?huntCore.bosses[t.mission].patterns[t.opener][0]:'보스 도전':
    t.kind==='story'?'세계 원정':t.kind==='rush'?'연전 '+(t.run.round+1)+'전':t.kind==='eclipse'?'각성전':'기본전';
  const caller=t=>t.kind==='hunt'?huntCore.bosses[t.mission]:t.kind==='story'?duelModes.foes[t.mission]:t.kind==='rush'?
    duelModes.foes[duelRush.route(t.day)[t.run.round]]:null;
  const pct=(a,b)=>Math.round(a*10000/b)/100+'%';
  const notice=book=>book.warning?`<p class="raid-note save-warning" role="status">${book.warning}</p>`:'';
  function shortcut(book){
    const n=book.read().recent.length;
    return `<button class="reel-tile" data-raid="replays">${icon('play',19)} 내 전투 다시 보기 <span>${n} / ${V.capacity}</span>${icon('right',16)}</button>`;
  }
  function library(book){
    const entries=book.read().recent;
    return `<p class="raid-lead">연습을 제외한 최근 다섯 전투입니다. 승리한 전투를 열면 명장면만 모아 볼 수 있어요.</p>
    ${entries.length?`<div class="replay-list">${entries.map((t,i)=>{
      const foe=caller(t);
      return `<button data-raid="playReplay" data-id="${i}">
        <span class="replay-face">${art(foe?.art||(t.kind==='eclipse'?'eclipse-vern':'parry-vern-0'))}</span>
        <span><small>${puzzle.dayStamp(t.day)}　·　${label(t)}　·　${P.levels[t.difficulty].name}</small>
        <b>${foe?.name||'검표관 베른'} <em class="${t.outcome}">${t.outcome==='win'?'승리':t.outcome==='timeout'?'시간 종료':'패배'}</em></b>
        <small>${points(t.points)}　/　${(t.frames/P.hz).toFixed(1)}초</small></span>${icon('play',18)}
      </button>`;
    }).join('')}</div>`:'<p class="empty-reel">첫 전투를 마치면 여기에 기록돼요.</p>'}
    <p class="raid-note">누른 버튼과 시점이 이 브라우저에 저장됩니다. 다시 보기에서는 점수와 보상이 바뀌지 않습니다.</p>
    ${notice(book)}<div class="replay-error" role="status"></div>`;
  }
  function report(book,s){
    const miss=s.timings.find(m=>!V.success(m.result));
    return `<div class="reel-actions"><button data-raid="playReplay" data-id="-1">${icon('play',16)} 이 전투 다시 보기</button>
      ${miss?`<button data-raid="playReplay" data-id="-1" data-slow="1">${icon('time',15)} 첫 실수 0.5배속</button>`:''}</div>
      ${miss?`<button class="lesson-link" data-raid="retryLesson">${icon('guard',16)} 놓친 공격 3번 연습하기 ${icon('right',15)}</button>`:''}
      ${notice(book)}<div class="replay-error" role="status"></div>`;
  }
  function launch(root,reel){
    const {player:p}=reel;
    const {marks,tape:t,highlights}=p;
    const mistakes=marks.some(m=>!V.success(m.result));
    const tray=root.querySelector('.fight-tray');
    tray.querySelector('.fight-controls').inert=true;
    const close=root.querySelector('[data-raid="pause"]');
    close.dataset.raid='stopReplay';close.title='다시 보기 닫기 (Esc)';
    close.setAttribute('aria-label',close.title);close.innerHTML=icon('close',22);
    const banner=root.querySelector('.fight-signal');
    banner.removeAttribute('role');
    tray.insertAdjacentHTML('beforeend',`<div class="replay-control">
      <div class="replay-label">${reel.index===-4?`<button data-raid="beatDemo">직접 연습 ${icon('play',14)}</button>`:t===V.example||reel.index===-3?`<button data-raid="beatDemo">바로 도전 ${icon('swords',14)}</button>`:
        mistakes?' <button data-raid="retryLesson">실수 연습 '+icon('right',14)+'</button>':`<b>${icon('play',15)} 다시 보기</b>`}<span class="replay-call"></span>
        <output></output></div>
      <div class="replay-rail">
        <div class="replay-guide">${highlights.map(k=>`<b style="left:${pct(k.from,t.frames)};width:${pct(k.to-k.from,t.frames)}"></b>`).join('')}
          ${marks.map(m=>`<i data-call="${m.result}" style="left:${pct(m.frame,t.frames)}"></i>`).join('')}</div>
        <input type="range" data-trace min="0" max="${t.frames}" step="1" value="0" aria-label="재생 위치">
      </div>
      <div class="replay-tools${highlights.length?' has-cuts':''}">
        <button data-raid="scrub" data-id="-2" aria-label="2초 전">−2초</button>
        <button data-raid="toggleReplay"></button>
        <button data-raid="scrub" data-id="2" aria-label="2초 뒤">+2초</button>
        <button data-raid="speed" title="재생 속도"></button>
        ${highlights.length?`<button class="cut-toggle" data-raid="cutReplay" aria-keyshortcuts="H"></button>`:''}
        <button class="replay-cue" data-raid="jumpReplay" ${marks.length?'':'disabled'}>${icon('center',16)}${mistakes?'실수 찾기':t.kind==='eclipse'||t.kind==='hunt'?'대응 찾기':'패링 찾기'}</button>
      </div>
    </div>`);
    const at=q=>tray.querySelector(q);
    const range=at('[data-trace]'),rail=at('.replay-rail'),call=at('.replay-call');
    const speed=at('[data-raid=speed]'),toggle=at('[data-raid=toggleReplay]'),time=at('output');
    const cuts=at('.cut-toggle');
    const demo=at('[data-raid=beatDemo]'),labelBar=at('.replay-label'),shortcut=demo?.innerHTML;
    let prior='',last='',stamp='',oldCut=null;
    range.addEventListener('pointerdown',()=>{reel.paused=true;reel.update();});
    return ()=>{
      const {s}=p;
      const done=s.outcome&&!reel.tail,clip=highlights[reel.cut];
      const status=done?'처음부터':reel.paused?'재생':'일시 정지';
      if(status!==prior){
        toggle.innerHTML=icon(done?'again':reel.paused?'play':'pause',18);
        toggle.title=status;toggle.setAttribute('aria-label',status);prior=status;
        if(demo&&!!done!==(demo.parentNode===banner)){
          // Keep a single challenge button while moving it into reach after
          // the camera settles. There is no automatic jump into a live run.
          const focused=document.activeElement===demo;
          labelBar.classList.toggle('demo-end',!!done);
          banner.classList.toggle('demo-end',!!done);
          if(done){
            demo.innerHTML=reel.index===-4?icon('play',19)+' 이 팀으로 연습':icon('swords',19)+' '+points(t.points)+' 깨기';
            demo.title=(reel.index===-4?'시범 팀으로 연습':'같은 팀으로 바로 도전')+' · Enter / 패드 Start';
            banner.append(demo);
          }else{
            demo.innerHTML=shortcut;demo.title=reel.index===-4?'시범 팀으로 연습':'같은 팀으로 바로 도전';
            labelBar.prepend(demo);
          }
          if(focused)demo.focus({preventScroll:true});
        }
      }
      if(cuts&&reel.cut!==oldCut){
        oldCut=reel.cut;
        tray.classList.toggle('show-cuts',!!clip);
        cuts.textContent=clip?'전체 보기':'명장면';
        const action=clip?'전투 전체를 처음부터 보기':'명장면 모아 보기';
        cuts.title=action+' · H / 패드 RB';
        cuts.setAttribute('aria-label',action);
        tray.querySelectorAll('.replay-guide b').forEach((b,i)=>b.classList.toggle('now',i===oldCut));
      }
      range.value=s.frame;
      rail.style.setProperty('--at',pct(s.frame,t.frames));
      const display=(s.frame/P.hz).toFixed(1)+' / '+(t.frames/P.hz).toFixed(1)+'초';
      if(display!==stamp){time.textContent=stamp=display;range.setAttribute('aria-valuetext',display);}
      const target=rates[reel.rate]+'×';
      if(speed.textContent!==target){speed.textContent=target;speed.setAttribute('aria-label','재생 속도 '+target);}
      const r=s.timings.at(-1);
      const reaction=s.hunt&&r?huntHud.response(r):{dodge:'회피',clash:'끊기'}[r?.response]||'패링';
      const text=clip?`${reel.cut+1}/${highlights.length} · ${clip.label}`:
        r?({early:'빠름',late:'늦음',miss:'피격',parry:reaction,perfect:'완벽 '+reaction})[r.result]+' · '+parryCoach.distance(r):label(t);
      if(text!==last){
        call.textContent=last=text;
        call.dataset.call=r?.result||'empty';
      }
    };
  }
  return {shortcut,library,report,launch,rates};
})();
