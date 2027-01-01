'use strict';
// Shared judgement history for live sparring and the post-fight timing coach.
const parryCoach=(()=>{
  const R=parryCore;
  const names={early:'너무 빠름',miss:'놓침',parry:'성공',perfect:'완벽',late:'늦음'};
  const move=a=>a.name||(a.tech==='dodge'?(a.side===1?'왼쪽 회피':'오른쪽 회피'):a.tech==='clash'?'보라 끊기':a.num>1?`${a.num}연타 ${a.step}타`:
    ({heavy:'느린 주먹',jab:'잽',fake:'속임수',swift:'속공'})[a.kind]||'주먹');
  const ms=seconds=>Math.round(1000*Math.abs(seconds))+'ms';
  function distance(row){
    if(!row)return '';
    if(row.name&&huntHud.describe(row))return huntHud.describe(row);
    if(row.reason==='wrong')return '반대 방향';
    if(row.reason==='jammed')return '너무 빠른 공격';
    if(row.result==='miss')return '입력 없음';
    if(row.result==='late')return ms(row.margin)+' 늦음';
    if(row.result==='early')return row.margin===null?'계속 막음':ms(row.margin-row.window)+' 빠름';
    return '충돌 '+ms(row.margin)+' 전';
  }
  function advice(s){
    if(s.eclipse)return eclipseHud.hint(s);
    const t=s.timings,early=t.filter(r=>r.result==='early'),late=t.filter(r=>r.result==='late'||r.result==='miss');
    if(!t.length)return '청록색으로 바뀌는 순간 막아 보세요.';
    if(early.length&&early.length>=late.length)return '조금 더 기다려 보세요. 원이 청록색으로 바뀐 뒤 한 번만 막으면 됩니다.';
    if(late.length)return '조금 더 일찍 눌러 보세요. 두 원이 닿는 순간부터 막을 수 있어요.';
    if(s.stats.perfect===t.length)return '모든 주먹을 정확히 튕겼어요. 실전에서는 그 순간을 노려 강하게 반격하세요.';
    return `다 막았어요! 청록색 원 안에 금색 테두리가 생기는 마지막 ${s.perfectWindow.toFixed(2)}초를 노려 보세요.`;
  }
  function cells(s,count=s.timings.length){
    return Array.from({length:count},(_,i)=>{
      const r=s.timings[i];
      return `<i data-call="${r?.result||'empty'}" title="${r?names[r.result]+' · '+distance(r):'대기'}">${r?({perfect:'★',parry:'✓',early:'‹',late:'›',miss:'×'})[r.result]:i+1}</i>`;
    }).join('');
  }
  function table(s){
    return `<div class="coach-table">${s.timings.map((row,i)=>`<div data-call="${row.result}">
        <span>${i+1}</span><small>${move(row)}</small><b>${row.tech&&duelReplay.success(row.result)?(row.name?huntHud.response(row):({parry:'막기',dodge:'회피',clash:'끊기'})[row.response])+(row.result==='perfect'?' ★':''):names[row.result]}</b><strong>${distance(row)}</strong>
      </div>`).join('')}</div>`;
  }
  function report(s){
    if(!s.timings.length)return '';
    return `<details class="coach-detail">
      <summary>${icon('time',16)}${s.eclipse?'대응':'패링'} 분석　${s.timings.filter(t=>duelReplay.success(t.result)).length} / ${s.timings.length} ${icon('down',15)}</summary>
      <p>${advice(s)}</p>${table(s)}
    </details>`;
  }
  function summary(s){
    return `${s.hunt?`<p class="raid-lead">${s.hunt.name}의 ‘${s.pattern.name}’ 패턴을 세 번 연습했습니다.</p>`:s.pattern?`<p class="raid-lead">${s.foe?.name||'검표관 베른'}에게 놓쳤던 공격을 세 번 연습했습니다.</p>`:''}
      <div class="coach-score"><strong>${s.timings.filter(t=>duelReplay.success(t.result)).length}<small> / ${s.timings.length}</small></strong>
      <div>${s.level.name} 난이도<b>완벽 ${s.eclipse?'대응':'패링'} ${s.stats.perfect}회</b></div></div>
      <p class="raid-lead">${advice(s)}</p>${table(s)}
      <div class="raid-row"><button class="secondary" data-raid="backLobby">팀 변경</button>
      <button class="primary" data-raid="${s.pattern?'retryLesson':s.eclipse?'eclipseLab':'drill'}">${icon('again',17)} 다시 훈련</button></div>
      <button class="secondary wide drill-next" data-raid="start">${icon('play',18)} 60초 ${s.hunt?s.hunt.short+'전':s.eclipse?'각성전':'실전'} 시작</button>
      ${s.hunt?`<button class="hunt-next" data-raid="hunts" data-id="${s.hunt.id}" data-list>${icon('list',16)} 다른 패턴 연습</button>`:''}`;
  }
  function create(root,s,iconControl,hasPad){
    const sel=a=>root.querySelector(a);
    root.classList.add('sparring');
    sel('.raid-ui').innerHTML=`<div class="raid-hud fist-hud coach-hud" tabindex="-1">
      <div class="arena-hit" data-block aria-hidden="true"></div>
      <div class="enemy-line"><div class="time-box"><b>훈련</b></div>
      <div class="enemy-vital"><div><h1>${s.pattern?'실수 연습':'타이밍 훈련'}</h1><span id="phase-label">${s.level.name}</span><b id="enemy-value"></b></div>
      <div class="coach-steps"></div></div>${iconControl('pause','pause','일시 정지 (Esc)')}</div>
      <div class="fight-signal" role="status"><small></small><strong></strong><span></span></div>
      <div class="fight-tray"><div class="coach-strip"><span>빠름</span><div><i></i></div><span>늦음</span></div>
      <button class="palm guard-key" data-block>${icon('guard',30)}<b>막기</b><kbd>Space</kbd></button>
      <p class="coach-key"></p></div></div>`;
    const wrap=sel('.coach-hud'),msg=sel('.fight-signal'),label=msg.querySelector('small'),text=msg.querySelector('strong'),sub=msg.querySelector('span');
    const padKey=sel('.guard-key kbd'),steps=sel('.coach-steps'),count=sel('#enemy-value'),button=sel('.guard-key');
    const rail=sel('.coach-strip div'),cursor=rail.querySelector('i');
    let stamp='';
    const put=(el,str)=>{if(el.textContent!==str)el.textContent=str;};
    function padState(on){
      put(padKey,on?'LB':'Space');
      put(sel('.coach-key'),on?'LB를 한 번씩 눌러 막으세요':'막기만 연습합니다. 화면 어디든 눌러도 돼요.');
    }
    padState(hasPad);
    function signal(tone,top,title,bottom){
      if(msg.dataset.tone!==tone)msg.dataset.tone=tone;
      put(label,top);put(text,title);put(sub,bottom);
    }
    function update(){
      const last=s.timings.at(-1),a=s.attack,live=s.flow==='swing',ready=R.canGuard(s);
      const stampNext=s.timings.length+'-'+last?.result;
      if(stamp!==stampNext){
        stamp=stampNext;steps.innerHTML=cells(s,s.drillTotal);
        put(count,`${s.timings.length} / ${s.drillTotal}`);
      }
      const window=a?.window||s.level.window;
      const lane=v=>Math.max(0,Math.min(100,72-49*(v/window)));
      rail.style.setProperty('--p-zone',lane(s.perfectWindow)+'%');
      cursor.hidden=!live&&last?.margin==null;
      if(!cursor.hidden)cursor.style.left=lane(live&&!a.guarded?s.left:live?a.earlyAt:last.margin)+'%';
      wrap.classList.toggle('can-parry',ready);
      button.classList.toggle('holding',s.held||s.guardTimer>0);
      if(s.outcome)return signal('gold','훈련 종료',`${s.stats.parries}번 성공!`,'완벽 패링 '+s.stats.perfect+'회');
      if(ready)return signal('mint',move(a),'지금 막기!',s.left<=s.perfectWindow?'완벽 패링 구간':'청록색일 때 한 번!');
      if(live&&a.guarded)return signal('warn','일반 방어','너무 빨랐어요','다음 주먹을 기다리세요');
      if(live&&s.held)return signal('warn','다음 주먹','손을 떼세요','다시 눌러야 튕겨 낼 수 있어요');
      if(live&&a.frozen)return signal('gold','시간 정지','기다리세요','다시 움직인 뒤 막기');
      if(live&&a.fake)return signal('warn','보랏빛 잔상','속임수!','반대쪽 주먹을 보세요');
      if(last&&(!live||s.time-last.at<.75)){
        const color={perfect:'gold',parry:'mint',early:'warn',miss:'danger',late:'danger'}[last.result];
        return signal(color,move(last),color==='mint'?'패링 성공!':color==='gold'?'완벽 패링!':names[last.result],distance(last));
      }
      const initial=s.pattern?'놓친 공격 3회 반복':'연속 8번';
      signal('wait',a?move(a):initial,'원이 겹치면 막기',a?.num>1?`${a.num}연타를 한 번씩 막으세요`:'금색 구간은 완벽 패링');
    }
    return {update,padState,onEvent(){}};
  }
  return {create,distance,report,summary,advice};
})();
