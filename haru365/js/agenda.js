// Rest days are reversible exceptions. Pauses caused by archiving stay separate.
const Agenda=(()=>{
  const {tr}=Year;
  const {days,weekdays,index,scheduled,plannedDay,amount,done}=Year;
  const {icon,btn,esc,empty}=Kit;
  const rests=(goals,i)=>goals.filter(g=>plannedDay(g,i)&&g.rest?.includes(i));
  function controls(s,mode,goals){
    return `<div class="agenda-controls"><div class="segments" role="group" aria-label="${tr('달력 형식')}">
      ${[['grid',tr('달력'),'grid'],['list',tr('목록'),'list']].map(([v,l,k])=>btn('agenda-mode',icon(k)+l,'',v,'aria-pressed="'+(mode===v)+'"')).join('')}</div>
      ${goals.some(g=>g.archived==null)?btn('rest-days',icon('leaf')+tr('휴식 설정'),'small',s.filter):''}</div>`;
  }
  function entries(s,z,goals){
    const layout=z.daily.map(day=>{
      const {i,list,count,total}=day,d=days[i],off=rests(goals,i);
      const moved=Moves.routes(goals,i);
      if(!total&&!off.length&&!s.data.notes[i]&&!moved.length)return '';
      const sorted=[...list].sort((a,b)=>(a.time||'24').localeCompare(b.time||'24'));
      const detail=moved.filter(({from})=>from===i).map(Moves.entry).join('')+sorted.map(g=>`<span class="entry-task ${done(g,i)?'yes':amount(g,i)?'some':''}"><i>${done(g,i)?icon('check'):''}</i>
        ${g.time?'<time>'+g.time+'</time>':''}${esc(g.title)}${Moves.origin(g,i)!==i?icon('swap'):''}</span>`).join('')+
        off.map(g=>'<span class="entry-task day-off">'+icon('leaf')+esc(g.title)+` ${tr('· 휴식')}</span>`).join('');
      const stamp=total?(i>s.now?total+tr('개 예정'):count+' / '+total):off.length?tr('휴식'):moved.length?tr('옮긴 일정'):tr('회고');
      return btn('calday','<span class="entry-date"><strong>'+d.d+'</strong>'+weekdays[d.w]+'</span><span class="entry-stack">'+
        detail+(s.data.notes[i]?'<span class="entry-task">'+icon('note')+`${tr('하루 회고')}</span>`:'')+
        '</span><span class="entry-score">'+stamp+'</span>','agenda-row',i,
        'aria-label="'+d.name+' '+stamp+'" aria-pressed="'+(s.day===i)+'"');
    }).join('');
    return layout?`<div class="agenda-list" tabindex="0" aria-label="${tr('월간 일정 목록')}">`+layout+'</div>':empty('calendar',tr('이번 달에 표시할 일정이 없어요'),tr('날짜를 골라 실천할 목표를 정해 보세요.'),btn('agenda-mode',tr('달력 보기'),'secondary','grid'));
  }
  function restLine(s,goals){
    const off=rests(goals,s.day);
    if(!off.length)return '';
    return `<div class="rest-line">${icon('leaf')}<span><strong>${tr('휴식 중')}</strong>${off.map(g=>esc(g.title)).join(', ')}</span>${off.some(g=>g.archived==null)?btn('rest-days',tr('변경'),'small',s.filter):''}</div>`;
  }
  function plan(data,id,a,b,remove=false){
    if(!days[a]||!days[b]||a>b)throw Error(tr('휴식 시작일과 종료일을 확인해 주세요.'));
    const changes=[],timeline=new Set();
    let kept=0,count=0;
    for(const g of data.goals){
      if(g.archived!=null||id&&id!==g.id)continue;
      const next=new Set(g.rest);
      let updated=false;
      for(let i=a;i<=b;i++){
        if(!plannedDay(g,i))continue;
        if(next.has(i)!==remove)continue;
        if(amount(g,i)||data.timer?.id===g.id&&data.timer.i===i){kept++;continue;}
        if(remove)next.delete(i);else next.add(i);
        count++;timeline.add(i);updated=true;
      }
      if(updated)changes.push({g,before:g.rest,after:[...next].sort((x,y)=>x-y)});
    }
    return {changes,kept,count,totalDays:timeline.size};
  }
  function editor(s,id){
    const candidates=s.data.goals.filter(g=>g.archived==null);
    const hasRest=rests(candidates.filter(g=>!id||g.id===id),s.day).length>0;
    return `<form id="rest-form"><div class="rest-art"><h3>${tr('쉬어 가는 날')}</h3><p>${tr('실천율과 연속 달성 계산에서 빼요.')}</p></div>
      <div class="field"><label for="rest-target">${tr('적용할 목표')}</label><select id="rest-target" name="goal">
        <option value="">${tr('보관하지 않은 모든 목표')}</option>${candidates.map(g=>'<option value="'+g.id+'" '+(g.id===id?'selected':'')+'>'+esc(g.title)+'</option>').join('')}</select></div>
      <fieldset class="rest-radios"><legend>${tr('일정 변경')}</legend>
        <label><input type="radio" value="off" name="action" ${hasRest?'':'checked'}>${tr('휴식 지정')}</label>
        <label><input type="radio" value="on" name="action" ${hasRest?'checked':''}>${tr('휴식 취소')}</label></fieldset>
      <div class="split">${[['start',tr('시작일')],['end',tr('종료일')]].map(([key,label])=>' <div class="field"><label for="rest-'+key+'">'+label+'</label><input type="date" name="'+key+'" id="rest-'+key+'" min="2027-01-01" max="2027-12-31" value="'+days[s.day].iso+'" required></div>').join('')}</div>
      <p class="hint">${tr('실천량이 있거나 타이머를 사용 중인 일정은 유지합니다. 보관으로 생긴 휴식은 그대로 남아요.')}</p>
      <div class="rest-result" aria-live="polite"></div><p class="error" role="alert"></p>
      <button class="primary wide">${tr('변경 적용')}</button></form>`;
  }
  function bind({s,$,draw,save,modal,close,toast,setDay}){
    function read(form){
      const fd=new FormData(form);
      const a=index(fd.get('start')),b=index(fd.get('end')),undo=fd.get('action')==='on';
      return {a,undo,...plan(s.data,fd.get('goal'),a,b,undo)};
    }
    function preview(form){
      const result=form.querySelector('.rest-result'),submit=form.querySelector('.primary');
      try{
        const {totalDays,count,kept,undo}=read(form);
        submit.disabled=!count;
        submit.textContent=undo?tr('휴식 취소하기'):tr('휴식 지정하기');
        result.textContent=(count?totalDays+`${tr('일 ·')} `+count+`${tr('건')} `+(undo?tr('복구'):tr('휴식')):tr('변경할 일정이 없어요.'))+(kept?' · '+kept+tr('건 유지'):'');
        form.querySelector('.error').textContent='';
      }catch(e){result.textContent=e.message;submit.disabled=true;}
    }
    document.addEventListener('input',e=>{
      if(e.target.form?.id!=='rest-form')return;
      if(e.target.id==='rest-start'&&$('#rest-end').value<e.target.value)$('#rest-end').value=e.target.value;
      preview(e.target.form);
    });
    function open(id){
      modal(tr('휴식 설정'),editor(s,id));preview($('#rest-form'));
    }
    function submit(form){
      const {a,changes,undo,count}=read(form);
      if(!count)return;
      const collection=s.data;
      for(const item of changes)item.g.rest=item.after;
      save();close();setDay(a);draw();
      toast(count+`${tr('건')} `+(undo?tr('일정을 복구했어요.'):tr('휴식을 설정했어요.')),()=>{
        if(collection!==s.data||changes.some(c=>!s.data.goals.includes(c.g)||c.g.rest!==c.after||
            c.before.some(i=>amount(c.g,i)||s.data.timer?.id===c.g.id&&s.data.timer.i===i))){
          toast(tr('이후 변경된 기록이 있어 되돌릴 수 없어요.'));return;
        }
        for(const item of changes)item.g.rest=item.before;
        save();draw();toast(tr('이전 일정으로 돌렸어요.'));
      });
    }
    return {open,submit};
  }
  return {controls,rests,entries,restLine,plan,bind};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Agenda;
