const Views=(()=>{
  'use strict';
  const {tr}=Year;
  const {days,months,range,cats,templates,weekdays,clamp,monday,stats,tally,value,amount,done}=Year;
  const {icon,esc,btn,ib,link,art,vars,box,title,head,empty,indicate,ring,add,weekly}=Kit;
  const routes={home:tr('홈'),goals:tr('나의 목표'),calendar:tr('실천 달력'),growth:tr('성장 기록'),explore:tr('챌린지 찾기')};
  const picker=()=>Object.entries(routes).map(([name,label])=>`<a href="#${name}">${icon(name)}<span>${label}</span></a>`).join('');
  const scene=()=>'<div class="landscape" aria-hidden="true"></div>';
  const featured=n=>[0,1,2,3].map(i=>templates[4*(i+(n%2)*4)+Math.floor(n/2)]);
  function freshHome(s){
    return `<section class="hero">${scene()}
      <div class="intro"><div class="kicker">${icon('flag')} ${tr('2027 새해 목표')}</div>
        <h1><span>${tr('365일')}</span> ${tr('챌린지')}</h1>
        <p>${tr('매일의 작은 실천으로 나만의 한 해를 채워보세요.')}</p>
        <div class="hero-actions">${btn('add',icon('plus')+tr('첫 목표 만들기'),'primary large')}${btn('demo',icon('play')+tr('미리 체험하기'),'try')}</div>
      </div>
    </section>
    ${Routine.launch()}
    <section class="featured">${title(tr('추천 챌린지'),'<div class="more-choices">'+btn('shuffle',icon('reset')+tr('다른 추천'),'link')+link('explore',tr('전체 보기'))+'</div>')}${Library.grid(s,featured(s.deck))}</section>
    ${Library.collections(s)}
    ${Invite.banner(s)}
    <section class="how"><div><small>${tr('하루한칸 사용법')}</small><h2>${tr('한 해를 채우는 세 단계')}</h2></div>
      ${[[0,tr('목표 정하기'),tr('매일 할 일과 실천 요일을 정해요.')],[1,tr('한 칸씩 체크하기'),tr('하루를 마칠 때 실천한 만큼 표시해요.')],[3,tr('변화 돌아보기'),tr('달력과 통계로 나의 변화를 확인해요.')]].map(([i,h,p])=>`<div>${Growth.patch(i)}<h3>${h}</h3><p>${p}</p></div>`).join('')}
    </section>`;
  }
  function filter(goals,goalId){
    return `<select id="goal-filter" aria-label="${tr('목표별 보기')}"><option value="">${tr('모든 목표')}</option>${goals.map(g=>`<option ${g.id===goalId?'selected':''} value="${g.id}">${esc(g.title)}${g.archived!=null?` ${tr('(보관)')}`:''}</option>`).join('')}</select>`;
  }
  const explore=Library.explore;
  function goalForm(g,edit=false){
    const fixed=Object.keys(g.marks).length>0;
    return `<form id="goal-form" autocomplete="off">
      <div class="field label-first"><label for="goal-name">${tr('목표 이름')}</label><input id="goal-name" name="title" required maxlength="42" value="${esc(g.title)}" placeholder="${tr('예) 하루에 책 10쪽 읽기')}"></div>
      <fieldset class="categories"><legend>${tr('분야')}</legend><div>${cats.map(([label],i)=>`<label style="${vars(i)}"><input type="radio" name="cat" value="${i}" ${g.cat===i?'checked':''}><span>${art(i)}${label}</span></label>`).join('')}</div></fieldset>
      <fieldset><legend>${tr('실천 요일')}</legend>
        <div class="segments" id="preset">${[['0123456',tr('매일')],['12345',tr('평일')],['06',tr('주말')]].map(([v,label])=>btn('preset',label,'',v,'aria-pressed="'+(g.week===v)+'"')).join('')}</div>
        <div class="day-picker">${[1,2,3,4,5,6,0].map(i=>`<label><input type="checkbox" name="week" value="${i}" ${g.week.includes(i)?'checked':''}><span>${weekdays[i]}</span></label>`).join('')}</div>
      </fieldset>
      <fieldset><legend>${tr('챌린지 기간')}</legend><div class="segments durations">${[[7,tr('7일')],[30,tr('30일')],[100,tr('100일')],[365,tr('연말까지')]].map(([n,label])=>btn('duration',label,'',n,'aria-pressed="false"')).join('')}</div></fieldset>
      <div class="split short"><div class="field"><label for="start">${tr('시작일')}</label><input id="start" type="date" min="2027-01-01" max="2027-12-31" required name="start" value="${days[g.start].iso}"></div>
        <div class="field"><label for="end">${tr('종료일')}</label><input id="end" type="date" min="2027-01-01" max="2027-12-31" required name="end" value="${days[g.end].iso}"></div></div>
      <div class="split"><div class="field"><label for="amt">${tr('하루 목표량')}</label><input id="amt" name="amount" min="1" max="999999999" type="number" inputmode="numeric" value="${g.amount}" required ${fixed?'readonly':''}></div>
        <div class="field"><label for="unit">${tr('단위')} <small>${tr('선택')}</small></label><input id="unit" name="unit" maxlength="6" placeholder="${tr('분, 쪽, 번 등')}" value="${esc(g.unit)}" ${fixed?'readonly':''}></div></div>
      ${fixed?'':'<div id="target-choices" role="group" aria-label="'+tr('목표량 바로 선택')+'"></div>'}
      <p class="hint">${fixed?tr('실천 기록이 있어 목표량과 단위를 유지합니다.'):tr('체크만 할 목표는 목표량을 1로 두고 단위를 비워 두세요.')}</p>
      <div class="field"><label for="cue">${tr('언제 할까요?')} <small>${tr('선택')}</small></label><input id="cue" name="cue" maxlength="70" value="${esc(g.cue)}" placeholder="${tr('예) 자기 전 휴대폰을 내려놓고')}"></div>
      <div class="field time-field"><label for="goal-time">${tr('실천 시각')} <small>${tr('선택')}</small></label><div><input id="goal-time" name="time" type="time" value="${esc(g.time)}">${btn('clear-time',tr('시각 지우기'),'small')}</div></div>
      <details class="extra" ${g.first||g.why?'open':''}><summary>${tr('나의 첫걸음과 다짐')}${icon('down')}</summary>
        <div class="field"><label for="first">${tr('지금 준비할 일')}</label><input id="first" name="first" maxlength="80" value="${esc(g.first)}" placeholder="${tr('예) 침대 옆에 펼쳐 둔 책 놓기')}"></div>
        <div class="field"><label for="why">${tr('이 목표를 정한 이유')}</label><textarea id="why" rows="2" name="why" maxlength="250" placeholder="${tr('올해 꼭 바꾸고 싶은 점은 무엇인가요?')}">${esc(g.why)}</textarea></div>
      </details>
      <div class="form-end"><p class="error" role="alert"></p><output class="plan-hint" aria-live="polite"></output><button class="primary wide">${edit?tr('변경 사항 저장'):tr('챌린지 시작하기')} ${icon('arrow')}</button></div>
    </form>`;
  }
  function week(s){
    const start=monday(s.day);
    return `<div class="week">${range(7,start).map(i=>{
      if(!days[i])return '<span></span>';
      const d=days[i],a=tally(s.data.goals,i);
      return btn('day',`<small>${weekdays[d.w]}</small><strong>${d.d}</strong><i></i>`,'date'+(a.all?' filled':a.progress?' part':'')+(i===s.now?' today':''),i,
        'aria-label="'+d.name+(a.all?` ${tr('실천 완료')}`:'')+'" aria-pressed="'+(s.day===i)+'"');
    }).join('')}</div>`;
  }
  function tasks(s,i){
    const {list,total,count}=tally(s.data.goals,i),future=i>s.now;
    const portion=Focus.filtered(s,i,list);
    const flag=future?total+tr('개 예정'):count+' / '+total+` ${tr('완료')}`;
    return `<div class="task-title"><h3>${i===s.now?tr('오늘'):Year.dateText(days[i].m,days[i].d)}${tr('의 실천')}</h3><span>${flag}</span></div>`+
      Moves.lines(s,s.data.goals,i)+
    (!list.length?empty('calendar',tr('예정된 목표가 없어요'),tr('이날 실천할 목표를 추가하거나 가볍게 쉬어 가세요.'),btn('add-date',icon('plus')+tr('이날부터 시작'),'secondary',i)) :
      Focus.filters(s,i,list)+(!portion.length?Focus.noTasks():`<div class="tasks">${portion.map(g=>{
        const complete=done(g,i),key=g.id+':'+i;
        return `<div class="task ${complete?'complete':''}" style="${vars(g.cat)}">
          ${box(g.cat)}
          <button class="task-body" data-act="detail" data-v="${g.id}"><strong>${esc(g.title)}</strong><small>${Focus.time(g)}${esc(g.cue)||weekly(g)}</small></button>
          ${Practice.quantity(s,g,i,future)}
          ${future?btn('detail',icon('next'),'icon',g.id,`aria-label="${tr('목표 상세')}"`):
            btn('toggle',icon('check'),'task-check',key,'aria-pressed="'+complete+'" aria-label="'+esc(g.title)+` ${tr('실천 완료')}"`)}
        </div>`;
      }).join('')}</div>`)+
       (future?`<p class="hint">${tr('예정된 실천은 해당 날짜부터 체크할 수 있어요.')}</p>`:''))+
       Practice.dayTools(s,i);
  }
  const dayNav=s=>`<div class="day-nav">${ib('shift','back',tr('이전 주'),-7,monday(s.day)<=0?'disabled':'')}${btn('today',s.now===-1?tr('1월 1일'):s.now>364?tr('12월 31일'):tr('오늘'),'small')}${ib('shift','next',tr('다음 주'),7,monday(s.day)+7>364?'disabled':'')}</div>`;
  const monthLabel=m=>btn('months',`${tr('2027년')} `+Year.monthToken(m)+tr('월')+icon('down'),'pick-month',m,`aria-label="${tr('월 선택, 현재 2027년')} `+Year.monthToken(m)+`${tr('월')}"`);
  function chooseMonth(s){
    const selected=days[s.day].m;
    const byMonth=Growth.monthly(s.page==='calendar'?filtered(s):s.data.goals,s.now);
    return Dates.jump(s,s.page==='calendar'?filtered(s):s.data.goals)+'<div class="month-pick">'+byMonth.map((a,m)=>btn('jump-month','<strong>'+Year.monthToken(m)+`${tr('월')}</strong><small>`+
      (a.total?a.count+'/'+a.total+tr('회 완료'):a.planned?a.planned+tr('회 예정'):tr('일정 없음'))+'</small>','',m,'aria-pressed="'+(m===selected)+'"')).join('')+'</div><p class="date-tip">'+icon('swap')+tr('홈 배너는 하루씩, 날짜 줄은 한 주씩, 달력은 한 달씩 좌우로 밀어 보세요.')+'</p>';
  }
  function dashboard(s){
    const {data,now,day}=s;
    const a=tally(data.goals,day),z=stats(data.goals,now);
    const heading=now<0?tr('새해를 준비하고 있어요'):now>364?tr('나의 2027년'):day!==now?days[day].name:a.all?tr('오늘의 목표를 다 채웠어요!'):tr('오늘의 한 칸');
    const desc=now<0?tr('1월 1일부터 첫 실천을 기록할 수 있어요.'):now>364?tr('지난 한 해의 기록을 돌아보세요.'):a.all?tr('한 칸씩 쌓인 변화를 기록해 보세요.'):day>now?tr('이날의 일정을 미리 확인하세요.'):a.total?(a.total-a.count)+tr('개 남았어요. 하나씩 채워 보세요.'):tr('편안하게 쉬어 가는 하루를 보내세요.');
    return `<section class="hero compact">${scene()}<div class="intro"><div class="daily-summary"><div class="kicker">${icon('flag')} 2027 · ${now<0?tr('시작 전'):now>364?tr('365일'):'DAY '+(day+1)}</div>
      <h1>${heading}</h1><p>${desc}</p>
      ${a.total&&day<=now&&now<365?'<div class="day-progress">'+indicate(a.count,a.total)+'<b>'+a.count+' / '+a.total+'</b></div>':''}</div>${Pocket.tools(s,day)}</div></section>
      <div class="dashboard"><div class="side-stack daily-stack"><section class="panel tracker">
      ${title(monthLabel(days[day].m),dayNav(s))}
      ${week(s)}
      <div id="task-list">${tasks(s,day)}</div>
      <div class="task-add">${Moves.launch(s,data.goals,day)}${btn('add',icon('plus')+tr('목표 추가'),'link')}</div></section>${Practice.weekBoard(s)}</div>
      <aside class="side-stack"><section class="panel brief">${title(tr('나의 기록'),link('growth',tr('자세히')))}
        ${ring(z.count,z.total,'<b>'+z.rate+`<small>%</small></b><span>${tr('누적 실천율')}</span>`)}
        <dl><div><dt>${tr('실천한 날')}</dt><dd>${z.active}${tr('일')}</dd></div><div><dt>${tr('연속 달성')}</dt><dd>${z.streak}${tr('일')}</dd></div><div><dt>${tr('완료한 실천')}</dt><dd>${value(z.count)}${tr('회')}</dd></div></dl>
        ${link('calendar',tr('실천 달력 열기'),'secondary wide')}</section>${Growth.badgePanel(s)}${Practice.weekPanel(s)}</aside></div>`;
  }
  function restart(g,now,style){
    return Year.canResume(g,now)?btn('restore',icon('reset')+tr('다시 시작'),style,g.id):btn('duplicate',icon('copy')+tr('새 기간으로 복제'),style,g.id);
  }
  function goalRow(g,now) {
    const z=stats([g],now);
    return `<div class="panel goal-row" style="${vars(g.cat)}">
      <div class="goal-heading">${box(g.cat)}<div><small>${cats[g.cat][0]} · ${g.archived!=null?tr('보관'):now<g.start?tr('시작 전'):now>g.end?tr('종료'):tr('진행 중')}</small><h3>${esc(g.title)}</h3></div>${ib('detail','next',tr('상세 보기'),g.id)}</div>
      <p>${Focus.time(g)}${weekly(g)} <span>·</span> ${spanOf(g)}</p>
      ${indicate(z.count,z.planned)}<div class="meta"><span>${tr('기간 전체')}</span><b>${z.count} / ${z.planned}${tr('회')}</b></div>
      ${Trail.launch(g,now)}
      <div class="row-buttons">${btn('detail',tr('상세 보기'),'secondary',g.id)}
        ${g.archived!=null?restart(g,now,'secondary'):btn('edit',icon('edit')+tr('수정'),'secondary',g.id)}</div>
    </div>`;
  }
  const spanOf=g=>days[g.start].iso.slice(5).replace('-','.')+' – '+days[g.end].iso.slice(5).replace('-','.');
  function goals(s){
    const open=s.data.goals.filter(g=>g.archived==null);
    const closed=s.data.goals.filter(g=>g.archived!=null);
    const rows=arr=>'<div class="goal-grid">'+arr.map(g=>goalRow(g,s.now)).join('')+'</div>';
    const tools='<div class="tools goal-tools">'+(open.length>1?btn('arrange',icon('list')+tr('순서 변경'),'secondary'):'')+add()+'</div>';
    return head(tr('나의 목표'),tr('올해 실천할 일을 정하고 일정을 조정해 보세요.'),tools)+
      (open.length?rows(open):empty('goals',tr('실천할 목표를 정해 보세요'),tr('추천 챌린지에서 먼저 골라볼 수도 있어요.'),link('explore',tr('추천 챌린지 보기'),'primary')))+
      (closed.length?'<section class="archived">'+title(tr('보관한 목표'))+rows(closed)+'</section>':'')+Invite.banner(s);
  }
  function detail(g,now){
    const z=stats([g],now);
    const items=[[tr('실천 일정'),weekly(g)],[tr('기간'),`${tr('2027년')} `+spanOf(g)],[tr('지금까지 실천'),z.count+`${tr('회 ·')} `+z.rate+'%'],[tr('최장 연속 달성'),z.longest+tr('일')]];
    if(g.unit)items.push([tr('누적 실천량'),value(Object.values(g.marks).reduce((a,b)=>a+b,0))+esc(g.unit)]);
    if(g.time)items.push([tr('실천 시각'),g.time]);
    if(g.cue)items.push([tr('언제'),esc(g.cue)]);
    if(g.first)items.push([tr('첫걸음'),esc(g.first)+(g.ready?` ${tr('· 준비 완료')}`:'')]);
    if(g.why)items.push([tr('나의 다짐'),esc(g.why)]);
    return `<div class="goal-heading">${box(g.cat)}<h3>${esc(g.title)}</h3></div>
      ${Trail.launch(g,now)}
      <dl>${items.map(([l,v])=>`<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <div class="row-buttons">${g.archived!=null?restart(g,now,'primary'):btn('edit',icon('edit')+tr('목표 수정'),'primary',g.id)}
      ${btn('see-calendar',icon('calendar')+tr('달력 보기'),'secondary',g.id)}</div>
      <div class="export-links">${btn('card',icon('share')+tr('공유 카드'),'',g.id)}${btn('print',icon('printer')+tr('인쇄용 플래너'),'',g.id)}${g.archived==null?btn('schedule',icon('calendar')+tr('달력 앱에 추가'),'',g.id):''}</div>
      ${g.archived==null?btn('invite',icon('people')+tr('이 목표에 친구 초대'),'secondary wide',g.id):''}
      <div class="row-buttons compact-tools">${g.archived==null||Year.canResume(g,now)?btn('duplicate',icon('copy')+tr('복제'),'plain',g.id):''}${g.archived==null?btn('archive',icon('box')+tr('보관'),'plain',g.id):''}${btn('delete',icon('trash')+tr('목표 삭제'),'plain danger',g.id)}</div>`;
  }
  function arrange(s){
    const list=s.data.goals.filter(g=>g.archived==null);
    return `<p class="arrange-note">${tr('홈과 달력의 목표가 이 순서로 표시됩니다.')}</p>`+list.map((g,i)=>
      '<div class="sort-goal">'+box(g.cat)+'<strong>'+esc(g.title)+'</strong>'+
      ib('raise','upward',tr('위로 이동'),g.id,i===0?'disabled':'')+
      ib('lower','down',tr('아래로 이동'),g.id,i===list.length-1?'disabled':'')+'</div>').join('')+
      btn('close',tr('완료'),'primary wide');
  }

  function filtered(s){
    return s.data.goals.filter(g=>!s.filter||g.id===s.filter);
  }
  function calendar(s){
    const m=s.month,month=months[m],goals=filtered(s);
    const mode=s.calendarMode==='list'?'list':'grid';
    const z=stats(goals,s.now,month[0].i,month.at(-1).i);
    return head(tr('실천 달력'),tr('날짜를 선택해 실천을 확인하고 놓친 기록을 채워 보세요.'),filter(s.data.goals,s.filter))+
      `<div class="dashboard cal-view"><div class="panel cal">
      ${title(monthLabel(m),'<div class="day-nav">'+ib('month','back',tr('이전 달'),-1,!m?'disabled':'')+btn('today',s.now<0?tr('1월'):s.now>364?tr('12월'):tr('오늘'),'small')+ib('month','next',tr('다음 달'),1,m===11?'disabled':'')+'</div>')}
      ${Agenda.controls(s,mode,goals)}
      ${mode==='list'?Agenda.entries(s,z,goals):`<div class="cal-days">${[...weekdays].map(ch=>'<span>'+ch+'</span>').join('')}
        ${'<i></i>'.repeat(month[0].w)}
        ${z.daily.map(a=>{
          const {i}=a,d=days[i];
          const rest=Agenda.rests(goals,i);
          return btn('calday',`${Moves.marker(goals,i)}<strong>${d.d}</strong>${a.total?'<small>'+(i<=s.now?a.count+'/'+a.total:a.total+tr('개'))+'</small>':rest.length?icon('leaf'):''}${s.data.notes[i]?`<i aria-label="${tr('회고 있음')}"></i>`:''}`,'cal-day '+status(a,s.now)+(i===s.now?' today':'')+(rest.length&&!a.total?' resting':''),i,
            'aria-label="'+d.name+' '+a.total+`${tr('개 중')} `+a.count+tr('개 완료')+(rest.length?` ${tr('· 휴식')} `+rest.length+tr('개'):'')+'" aria-pressed="'+(i===s.day)+'"');
        }).join('')}
      </div>
      <div class="legend"><span><i class="filled"></i>${tr('모두 완료')}</span><span><i class="part"></i>${tr('일부 실천')}</span><span><i class="miss"></i>${tr('미완료')}</span><span><i class="later"></i>${tr('예정')}</span></div>`}</div>
      <section class="panel day-tasks">${Agenda.restLine(s,goals)}${tasks({...s,data:{...s.data,goals}},s.day)}
      ${Moves.launch(s,goals,s.day)}
      ${tally(goals,s.day).total>1?Quick.launch({...s,data:{...s.data,goals}},s.day):''}
      ${indicate(z.count,z.total)}<div class="meta"><span>${tr('이달 누적 실천율')}</span><b>${z.rate}%</b></div></section></div>`;
  }
  function status(a,now){
    return !a.total?'off':a.i>now?'later':a.all?'filled':a.progress?'part':'miss';
  }
  function growth(s){return Growth.render(s,{filtered,filter,status});}
  function help(){
    return `<div class="guide"><h3>${tr('1. 목표를 정해요')}</h3><p>${tr('직접 쓰거나 추천 목표를 선택하세요. 실천할 요일과 기간, 하루 목표량을 정할 수 있어요.')}</p>
      <h3>${tr('2. 하루에 한 칸씩')}</h3><p>${tr('2027년 1월 1일부터 매일 목표 옆 동그라미를 눌러 실천을 표시해요. 다시 누르면 취소됩니다. 달력에서 지난 날짜를 기록할 수 있어요.')}</p>
      <h3>${tr('3. 꾸준함을 확인해요')}</h3><p>${tr('성장 기록에서 실천율과 연속 달성을 확인하세요. 하루를 놓쳐도 이전의 기록은 그대로 남습니다.')}</p>
      <h3>${tr('홈 맞춤 설정')}</h3><p>${tr('홈을 간결하게 바꾸고 왼손으로 체크하거나 남은 실천부터 봐요.')} ${tr('홈 배너는 하루씩, 날짜 줄은 한 주씩, 달력은 한 달씩 좌우로 밀어 보세요.')}</p>
      <h3>${tr('한 번에 더할 양')}</h3><p>${tr('목표 옆 더하기 버튼을 누르면 정해 둔 실천량만큼 쌓여요.')} ${tr('목표 아래 숫자를 누르면 한 번에 더할 양과 그날의 총량을 바꿀 수 있어요.')}</p>
      <h3>${tr('집중 타이머')}</h3><p>${tr('집중 타이머를 큰 화면으로 보고 5분씩 연장해요.')} ${tr('지원 기기에서 화면 켜두기를 누르면 집중하는 동안 화면이 꺼지지 않아요. 일시 정지하거나 창을 닫으면 해제됩니다.')}</p>
      <h3>${tr('이어서 쓰기')}</h3><p>${tr('설정의 임시 회고 이어 쓰기에서 저장하지 않은 글을 찾아요.')} ${tr('임시글은 이 기기에만 남고 백업이나 공유에는 포함되지 않아요.')}</p>
      <h3>${tr('맞춤 루틴 만들기')}</h3><p>${tr('맞춤 루틴에서 분야와 강도를 고르고 실천량을 조정해요.')}</p>
      <h3>${tr('한 번에 기록')}</h3><p>${tr('홈에서 여러 목표를 한 번에 기록하고 함께 되돌릴 수 있어요.')}</p>
      <h3>${tr('일정 옮기기')}</h3><p>${tr('달력에서 하루 일정을 빈날이나 휴식일로 옮겨요.')} ${tr('옮긴 날의 일정 옮기기에서 원래 일정을 선택하면 복구됩니다. 기록한 날과 타이머 사용 중인 일정은 옮길 수 없어요.')}</p>
      <h3>${tr('나의 이정표')}</h3><p>${tr('나의 목표에서 이정표마다 나에게 줄 보상을 정해요.')} ${tr('하루 목표량을 채운 날을 세요. 보상은 나에게 주는 약속으로, 공유 카드나 초대에 담기지 않아요.')}</p>
      <h3>${tr('조금만 실천한 날')}</h3><p>${tr('목표 오른쪽 연필을 눌러 그날의 총량을 입력하세요. 단위를 ‘분’으로 설정하면 실천일의 홈에서 집중 타이머도 쓸 수 있습니다. 시간이 끝나면 기록하기를 눌러 주세요.')}</p>
      <h3>${tr('한 주를 한눈에')}</h3><p>${tr('홈의 주간 실천표에서 날짜별로 실천을 표시하세요. 반만 채운 동그라미는 일부 실천, 점선은 예정일, 가로줄은 쉬는 날입니다. 실수로 표시했다면 바로 되돌릴 수 있어요.')}</p>
      <h3>${tr('날짜와 실천율')}</h3><p>${tr('월 이름을 누르면 다른 달로 이동할 수 있어요. 오늘까지의 예정 횟수에서 완료한 횟수를 나누어 실천율을 표시해요. 쉬는 날은 연속 달성에 영향을 주지 않아요.')}</p>
      <h3>${tr('공유 카드와 달력 앱')}</h3><p>${tr('나의 목표에서 상세 보기를 누르면 실천 일정을 달력 앱으로 내보내거나 목표 카드를 만들 수 있어요. 성장 기록에서 전체 기록 카드도 만들 수 있습니다. 공유하기 전에 미리보기를 확인하세요.')}</p>
      <h3>${tr('기록 합치기')}</h3><p>${tr('설정에서 백업과 내 기록을 비교하고 원하는 내용을 합쳐요.')} ${tr('다음 변경이나 새로고침 전까지 합치기를 취소할 수 있어요.')}</p>
      <h3>${tr('백업과 개인정보')}</h3><p>${tr('같은 브라우저, 같은 주소에서 열어 주세요. 비공개 창이나 사이트 데이터를 지울 경우 기록이 사라질 수 있어요. 설정에서 백업 파일을 저장해 두세요. 파일에는 회고와 개인 메모가 포함되니 본인만 보관해 주세요.')}</p></div>`;
  }
  const render=s=>({home:s.data.goals.length?dashboard:freshHome,goals,calendar,growth,explore})[s.page](s);
  return {routes,picker,render,goalForm,detail,help,filtered,status,chooseMonth,arrange};
})();
