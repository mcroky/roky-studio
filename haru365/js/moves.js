// A moved session has one original date and one current date. Rest swaps are reversible.
const Moves=(()=>{
  'use strict';
  const {tr,days,months,weekdays,scheduled,inPeriod,amount}=Year;
  const {btn,ib,icon,esc,box}=Kit;
  const stamp=i=>Year.dateText(days[i].m,days[i].d);
  const origin=(g,i)=>g.moves?.find(([,to])=>to===i)?.[0]??i;
  const active=(s,g,i)=>g.archived==null&&scheduled(g,i)&&!amount(g,i)&&!(s.data.timer?.id===g.id&&s.data.timer.i===i);
  function options(s,g,i){
    if(!active(s,g,i))return [];
    const source=origin(g,i);
    const used=new Set(g.moves?.flat());
    return days.filter(({i:d})=>d!==i&&inPeriod(g,d)&&(
      d===source||(d>=s.now&&!used.has(d)&&!scheduled(g,d))
    )).map(day=>day.i);
  }
  function change(s,g,i,to){
    if(!options(s,g,i).includes(to))throw Error(tr('일정이 변경됐어요. 창을 닫고 다시 시도해 주세요.'));
    const source=origin(g,i);
    const moves=g.moves.filter(([a])=>a!==source);
    const rest=new Set(g.rest);
    // A moved session on a regular weekday previously occupied a rest day.
    if(i!==source&&g.week.includes(days[i].w))rest.add(i);
    if(to!==source){
      moves.push([source,to]);
      rest.delete(to);
    }
    const next={...g,moves:moves.sort((a,b)=>a[0]-b[0]),rest:[...rest].sort((a,b)=>a-b)};
    Year.validateGoal(next);
    return next;
  }
  function routes(goals,i){
    const list=[];
    for(const g of goals){
      for(const [from,to] of g.moves||[]){
        if(i!==from&&i!==to)continue;
        if(!inPeriod(g,to)&&!inPeriod(g,from))continue;
        list.push({g,from,to});
      }
    }
    return list;
  }
  const caption=(from,to)=>stamp(from)+' → '+stamp(to);
  function lines(s,goals,i){
    const list=routes(goals,i);
    if(!list.length)return '';
    return '<div class="move-lines">'+list.map(({g,from,to})=>
      btn('move-jump',icon('swap')+'<span>'+esc(g.title)+'<small>'+caption(from,to)+'</small></span>'+icon('next'),'',i===to?from:to,
        'aria-label="'+esc(g.title)+' · '+caption(from,to)+' · '+tr('달력 보기')+'"')
    ).join('')+'</div>';
  }
  function marker(goals,i){
    return routes(goals,i).length?'<span class="move-mark" aria-label="'+tr('옮긴 일정')+'">'+icon('swap')+'</span>':'';
  }
  const entry=({from,to,g})=>'<span class="entry-task moved">'+icon('swap')+esc(g.title)+' · '+caption(from,to)+'</span>';
  function launch(s,goals,i){
    const eligible=goals.filter(g=>active(s,g,i));
    if(!eligible.length)return '';
    return btn('move-open',icon('swap')+tr('일정 옮기기'),'plain move-open',i);
  }
  const nearest=(options,i)=>[...options].sort((a,b)=>(a<i)-(b<i)||Math.abs(i-a)-Math.abs(i-b));
  function editor(goals,i){
    return `<form id="move-form">
      <div class="field label-first"><label for="move-goal">${tr('옮길 목표')}</label>
      <select id="move-goal" name="goal">${goals.map(g=>`<option value="${g.id}">${esc(g.title)}</option>`).join('')}</select></div>
      <div id="move-preview"></div></form>`;
  }
  function chooser(s,d){
    const {g,i,choices,m,to}=d,source=origin(g,i),undo=to===source,swap=g.rest.includes(to);
    const month=months[m],label=Year.monthToken(m)+tr('월');
    const when=to==null?tr('날짜 선택'):days[to].name;
    const closest=nearest(choices.filter(n=>n!==source),i).slice(0,3);
    const board=month.map(day=>{
      const k=day.i,ok=choices.includes(k),other=ok?s.data.goals.filter(h=>h!==g&&scheduled(h,k)).length:0;
      const line=ok?(k===source?tr('원래 일정'):g.rest.includes(k)?tr('휴식'):I18n.format('다른 일정 {0}개',other)):tr('선택 불가');
      return btn('move-pick',day.d+(ok?'<small>'+(k===source?icon('reset'):g.rest.includes(k)?icon('leaf'):other||'·')+'</small>':''),
        'move-date'+(k===s.now?' current':''),k,'aria-label="'+day.name+' · '+line+'" aria-pressed="'+(to===k)+'"'+(ok?'':' disabled'));
    }).join('');
    const info=undo?tr('옮기기 전 날짜로 돌아갑니다.'):swap?tr('이날의 휴식과 자리를 바꿉니다.'):
      to!=null?I18n.format('이날의 다른 일정 {0}개',s.data.goals.filter(h=>h!==g&&scheduled(h,to)).length):tr('색이 있는 날짜를 선택하세요.');
    return `<div class="move-summary" aria-live="polite"><div><small>${tr('현재 일정')}</small><strong>${days[i].name}</strong></div>
      ${icon('arrow')}<div><small>${tr('바꿀 일정')}</small><strong>${when}</strong></div></div>
      ${choices.length?`<div class="move-picks">
      ${choices.includes(source)?btn('move-suggest',icon('reset')+tr('원래 일정'),'small',source,'aria-pressed="'+undo+'"'):''}
      ${closest.map(j=>btn('move-suggest',stamp(j),'small',j,'aria-pressed="'+(to===j)+'"')).join('')}</div>
      <div class="move-month">${ib('move-month','back',tr('이전 달'),-1,m<=days[g.start].m?'disabled':'')}
        <strong>${tr('2027년')} ${label}</strong>${ib('move-month','next',tr('다음 달'),1,m>=days[g.end].m?'disabled':'')}</div>
      <div class="move-board">${weekdays.map(day=>'<span>'+day+'</span>').join('')}
        ${'<i></i>'.repeat(month[0].w)}${board}</div>
      <p class="hint">${tr('숫자는 다른 일정 수, 잎은 휴식일이에요. 실천을 기록한 날과 타이머가 켜진 일정은 유지해요.')}</p>
      <div class="form-end"><p class="error" role="alert"></p><output class="plan-hint" aria-live="polite">${info}</output>
        <button class="primary" ${to==null?'disabled':''}>${undo?tr('원래대로'):tr('이날로 옮기기')}</button></div>`:
        `<div class="move-full">${box(g.cat)}<h3>${tr('옮길 수 있는 날이 없어요')}</h3>
        <p class="hint">${tr('목표 기간 안에서 오늘 이후의 빈날이나 휴식일로 옮길 수 있어요. 매일 실천하는 목표라면 먼저 휴식일을 정해 주세요.')}</p>
        ${btn('rest-days',icon('leaf')+tr('휴식 설정'),'secondary',g.id)}</div>`}`;
  }
  function bind({$,s,save,modal,draw,close,find,toast,setDay}){
    let d;
    function reveal(i){
      setDay(i);draw();
      if(innerWidth<=960){
        const section=s.page==='calendar'?$('.day-tasks'):$('.tracker');
        section?.scrollIntoView({block:'start',behavior:'instant'});
      }
    }
    function update(focus){
      $('#move-preview').innerHTML=chooser(s,d);
      if(focus)$(focus)?.focus({preventScroll:true});
    }
    function select(g,i){
      const choices=options(s,g,i);
      const to=nearest(choices.filter(n=>n!==origin(g,i)),i)[0]??choices[0];
      d={g,i,to,m:days[to??i].m,choices};
      update();
    }
    $('#pane').addEventListener('change',e=>{
      if(e.target.id==='move-goal')select(find(e.target.value),d.i);
    });
    function action(act,v){
      const n=+v;
      if(act==='move-open'){
        const goals=s.data.goals.filter(g=>(s.page!=='calendar'||!s.filter||s.filter===g.id)&&active(s,g,n));
        if(!goals.length)return;
        const preferred=goals.find(g=>options(s,g,n).length)||goals[0];
        modal(tr('일정 옮기기'),editor(goals,n));
        $('#move-goal').value=preferred.id;
        select(preferred,n);return;
      }
      if(act==='move-jump'){reveal(n);return;}
      if(act==='move-month'){
        d.m+=n;
        if(days[d.to]?.m!==d.m)d.to=null;
      }else{
        if(!d.choices.includes(n))return;
        d.to=n;d.m=days[n].m;
      }
      update('[data-act="'+act+'"][data-v="'+v+'"]');
    }
    function submit(){
      const {g,i,to}=d;
      if(to==null||find(g.id)!==g)return;
      const next=change(s,g,i,to);
      const before={rest:g.rest,moves:g.moves},collection=s.data;
      g.moves=next.moves;g.rest=next.rest;
      save();close();reveal(to);
      toast(caption(i,to)+' · '+tr('일정을 옮겼어요.'),()=>{
        if(collection!==s.data||find(g.id)!==g||!active(s,g,to)||g.moves!==next.moves||g.rest!==next.rest){
          toast(tr('이후 변경된 기록이 있어 되돌릴 수 없어요.'));return;
        }
        Object.assign(g,before);
        save();reveal(i);toast(tr('이전 일정으로 돌렸어요.'));
      });
    }
    return {action,submit};
  }
  return {routes,lines,entry,marker,launch,bind,options,change,origin};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Moves;
