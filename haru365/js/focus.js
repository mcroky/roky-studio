const Focus=(()=>{
  'use strict';
  const {tr}=Year;
  const {icon,btn,esc,box}=Kit;
  const {days,amount,done}=Year;
  const time=g=>g.time?'<time class="time-chip">'+icon(g.time<'12:00'?'sun':g.time<'18:00'?'time':'moon')+esc(g.time)+'</time>':'';
  const canFilter=(s,i,list)=>s.page==='home'&&list.length>1&&i<=s.now;
  function filtered(s,i,list){
    if(s.page!=='home')return list;
    const f=canFilter(s,i,list)?s.taskFilter:'all';
    const items=list.filter(g=>f==='done'?done(g,i):f==='left'?!done(g,i):true);
    return s.byTime?items.sort((a,b)=>(a.time||'25:00').localeCompare(b.time||'25:00')):items;
  }
  function filters(s,i,list){
    if(s.page!=='home'||list.length<2)return '';
    const filter=s.taskFilter||'all';
    const group=canFilter(s,i,list)?`<div role="group" aria-label="${tr('실천 상태')}">`+
      [['all',tr('전체')],['left',tr('남은 실천')],['done',tr('완료')]].map(([v,l])=>btn('task-filter',l,'',v,'aria-pressed="'+(v===filter)+'"')).join('')+'</div>':'';
    const order=list.some(g=>g.time)?btn('task-order',icon('time')+tr('시간순'),'',null,'aria-pressed="'+!!s.byTime+'"'):'';
    return group||order?'<div class="task-tools">'+group+order+'</div>':'';
  }
  function noTasks(){
    return `<div class="filter-end"><span>${tr('이 조건에 맞는 실천이 없어요.')}</span>`+btn('task-filter',tr('모두 보기'),'link','all')+'</div>';
  }
  const leftFor=(g,i)=>Math.min(180,Math.max(1,g.amount>amount(g,i)?g.amount-amount(g,i):g.amount));
  function header(g,i){
    return `<div class="focus-scene"><div>${box(g.cat)}<span>${days[i].name}</span></div><h3>${esc(g.title)}</h3>
    <p>${Year.value(amount(g,i))} / ${Year.value(g.amount)}${tr('분 실천')}</p></div>`;
  }
  function timerView(g,t,remaining,clock){
    const left=remaining(t);
    const state=!left?tr('집중 완료'):t.start==null?tr('일시 정지'):tr('집중 중');
    const fraction=(1-left/(t.minutes*60000))*100;
    const canSave=elapsed(t,remaining)>0;
    return `<div class="timer-view">
      ${header(g,t.i)}
      <div class="session-dial"><div class="focus-clock" style="--percent:${fraction}%"><div><small>${state}</small><b data-clock>${clock(t)}</b>
      <span>${t.minutes}${tr('분 타이머')}</span></div></div>
      <p class="session-end">${Session.status(t,left)}</p></div>
      <div class="session-controls">${Session.tools(t,left)}
      <div class="row-buttons">${btn('timer-stop',tr('종료'),'secondary')}
      ${left?btn('timer-pause',t.start==null?icon('play')+tr('계속하기'):icon('pause')+tr('일시 정지'),'primary'):btn('timer-log',icon('check')+t.minutes+tr('분 기록하기'),'primary')}</div>
      ${left?btn('timer-part',`${tr('지금까지')} `+elapsed(t,remaining)+tr('분 기록하고 종료'),'plain','',canSave?'':'hidden'):''}
      <p class="hint">${tr('기록할 때 해당 날짜의 실천량에 더해집니다.')}</p></div></div>`;
  }
  const elapsed=(t,remaining)=>Math.max(0,Math.floor(t.minutes-remaining(t)/60000+1e-8));
  function tick(t,remaining){
    const ring=document.querySelector('.focus-clock');
    if(!ring)return;
    ring.style.setProperty('--percent',(1-remaining(t)/(t.minutes*60000))*100+'%');
    const partial=document.querySelector('[data-act="timer-part"]');
    const minutes=elapsed(t,remaining);
    if(partial){
      partial.hidden=!minutes;
      const label=`${tr('지금까지')} `+minutes+tr('분 기록하고 종료');
      if(partial.textContent!==label)partial.textContent=label;
    }
  }
  return {filtered,filters,time,noTasks,leftFor,header,timerView,tick,elapsed};
})();
