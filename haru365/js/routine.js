// Two-step routine planner. Everything stays in the sheet until final confirmation.
const Routine=(()=>{
  'use strict';
  const {tr,days,weekdays,cats,templates,weekNames,value,clamp}=Year;
  const {btn,icon,esc,box,art,vars}=Kit;
  const items=[
    [tr('동네 한 바퀴 걷기'),0,[5,15,30]],
    [tr('책 읽기'),4,[2,10,20]],
    [tr('차곡차곡 저축하기'),8,[500,1000,3000]],
    [tr('감사 일기 쓰기'),12,[1,3,5]],
    [tr('외국어 단어 외우기'),16,[3,5,10]],
    [tr('조용히 차 마시기'),20,[3,10,20]],
    [tr('책상 정리하기'),24,[2,5,10]],
    [tr('악기 연습하기'),29,[5,15,30]]
  ].map(([title,tid,targets],cat)=>({title,cat,tid,targets}));
  const levels=[tr('가볍게'),tr('꾸준히'),tr('도전적으로')];
  const names=[tr('매일'),tr('평일'),tr('주말'),tr('월·수·금')];
  const weeks=['0123456','12345','06','135'];
  const same=(a,b)=>a.trim().normalize('NFC').toLowerCase()===b.trim().normalize('NFC').toLowerCase();
  const pick=(key,val,html,active,cls='',extra='')=>btn('routine-'+key,html,cls,val,'aria-pressed="'+active+'" '+extra);
  function launch(short=false){
    return short?btn('routine',icon('sparkle')+tr('맞춤 루틴'),'secondary'):
      btn('routine',`<span class="routine-mark">${icon('sparkle')}</span><span><strong>${tr('맞춤 루틴 만들기')}</strong><small>${tr('관심사와 요일을 고르면 실천할 양까지 제안해요.')}</small></span>
      <span aria-hidden="true" class="routine-trio">${[0,1,3].map(box).join('')}</span>${icon('next')}`,'routine-launch');
  }
  function draft(s){
    return {cats:s.cat>=0&&s.page==='explore'?[s.cat]:[],level:1,week:weeks[0],span:30,start:clamp(s.now),values:{}};
  }
  function plan(r){
    if(!days[r.start])return {error:tr('2027년 안에서 시작일을 확인해 주세요.')};
    const end=clamp(r.start+r.span-1);
    const dates=days.slice(r.start,end+1).filter(d=>r.week.includes(d.w));
    return {dates,end,error:dates.length?'':tr('이 기간에 선택한 요일이 없어요. 기간이나 요일을 바꿔 보세요.')};
  }
  const number=(r,cat)=>r.values[cat]??items[cat].targets[r.level];
  const unit=cat=>templates[items[cat].tid].unit;
  function setup(r){
    const choices=items.map(({cat})=>pick('cat',cat,art(cat)+'<strong>'+cats[cat][0]+'</strong><small>'+value(number(r,cat))+esc(unit(cat))+'</small><i>'+icon('check')+'</i>',
      r.cats.includes(cat),'routine-pick','style="'+vars(cat)+'"')).join('');
    return `<form id="routine-form" data-step="choose">
      <div class="routine-head"><span>01 / 02</span><h3>${tr('어떤 습관을 만들까요?')}</h3><p>${tr('함께 실천할 분야를 3개까지 골라 보세요.')}</p></div>
      <div class="routine-choices" role="group" aria-label="${tr('분야 선택')}">${choices}</div>
      <fieldset><legend>${tr('하루 목표량')}</legend><div class="segments">${levels.map((v,i)=>pick('level',i,v,i===r.level)).join('')}</div></fieldset>
      <fieldset><legend>${tr('실천 요일')}</legend><div class="routine-weeks">${weeks.map((week,i)=>pick('week',week,names[i],r.week===week)).join('')}</div>
      <div class="routine-days">${[1,2,3,4,5,6,0].map(i=>pick('day',i,weekdays[i],r.week.includes(i))).join('')}</div></fieldset>
      <div class="split"><div class="field"><label for="routine-start">${tr('시작일')}</label><input type="date" id="routine-start" required min="2027-01-01" max="2027-12-31" value="${days[r.start]?.iso||''}"></div>
      <div class="field"><label for="routine-span">${tr('기간')}</label><select id="routine-span">${[7,30,100,365].map(n=>`<option value="${n}" ${r.span===n?'selected':''}>${n===365?tr('연말까지'):n+tr('일')}</option>`).join('')}</select></div></div>
      <div class="form-end"><p class="error" role="alert"></p><output class="plan-hint" aria-live="polite"></output>
      <button class="primary">${tr('계획 미리보기')} ${icon('arrow')}</button></div></form>`;
  }
  function summary(s,r){
    const {dates,end}=plan(r),first=dates[0];
    const date=i=>Year.dateText(days[i].m,days[i].d);
    const rows=r.cats.map(cat=>{
      const {title,tid}=items[cat];
      const duplicate=s.data.goals.some(g=>g.archived==null&&same(title,g.title)&&dates.some(d=>Year.scheduled(g,d.i)));
      return `<div class="routine-row">
        ${box(cat)}<div><label for="portion-${cat}">${title}</label><small>${esc(templates[tid].cue)}</small></div>
        <label class="routine-amount"><input type="number" id="portion-${cat}" data-cat="${cat}" inputmode="numeric" required min="1" max="999999999" value="${esc(number(r,cat))}"><span>${esc(unit(cat))}</span></label>
        <small class="routine-total" id="routine-total-${cat}"></small>
        ${duplicate?`<label class="agree"><input type="checkbox" name="accept" value="${cat}">${tr('같은 이름의 일정과 겹쳐도 추가')}</label>`:''}</div>`;
    }).join('');
    return `<form id="routine-form" data-step="review"><div class="routine-head preview-head"><span>02 / 02</span>
      <h3>${weekNames(r.week)} · ${I18n.format('총 {0}일 실천',dates.length)}</h3><p>${date(r.start)} – ${date(end)}</p></div>
      <div class="routine-dates" aria-label="${tr('첫 7일 일정')}">${days.slice(r.start,Math.min(end+1,r.start+7)).map(d=>`<div class="${r.week.includes(d.w)?'on':''}"><small>${weekdays[d.w]}</small>${d.d}</div>`).join('')}</div>
      <p class="hint">${I18n.format('첫 실천은 {0}이에요. 하루 목표량을 직접 바꿀 수 있어요.',first.name)}</p>
      <div class="routine-rows">${rows}</div>
      <div class="form-end"><p class="error" role="alert"></p>${btn('routine-back',icon('back')+tr('다시 고르기'),'plain')}
        <button class="primary"></button></div></form>`;
  }
  function bind({$,s,modal,addGoals,toast}){
    let r;
    const show=(review=false)=>{
      modal(tr('맞춤 루틴 만들기'),review?summary(s,r):setup(r));
      update();
    };
    function selected(form){
      return r.cats.filter(cat=>!form.querySelector('[name=accept][value="'+cat+'"]:not(:checked)'));
    }
    function update(){
      const form=$('#routine-form');
      const view=form.dataset.step,send=form.querySelector('.primary');
      const {dates,error}=plan(r);
      if(view==='choose'){
        form.querySelector('.error').textContent=error;
        const hint=!r.cats.length?tr('분야를 골라 주세요.'):error?'':I18n.format('목표 {0}개 · 총 {1}회',r.cats.length,r.cats.length*dates.length);
        form.querySelector('output').textContent=hint;
        send.disabled=!!error||!r.cats.length;
        return;
      }
      const list=selected(form);
      for(const cat of r.cats){
        const input=$('#portion-'+cat),active=list.includes(cat);
        input.disabled=!active;
        $('#routine-total-'+cat).textContent=!active?tr('같은 이름의 목표가 있어요'):input.validity.valid?
          I18n.format('기간 합계 {0}',value(+input.value*dates.length)+unit(cat)):'';
      }
      send.disabled=!list.length;
      send.textContent=list.length?I18n.format('{0}개 목표 시작',list.length):tr('목표 시작');
    }
    $('#pane').addEventListener('input',e=>{
      const el=e.target;
      if(el.form?.id!=='routine-form')return;
      if(el.id==='routine-start')r.start=Year.index(el.value);
      if(el.id==='routine-span')r.span=+el.value;
      if(el.dataset.cat!=null)r.values[el.dataset.cat]=el.value;
      update();
    });
    function action(act,v,el){
      if(act==='routine'){r=draft(s);show();return;}
      if(act==='routine-back'){show();return;}
      const step=act.slice(8),n=+v;
      if(step==='cat'){
        if(r.cats.includes(n))r.cats=r.cats.filter(c=>c!==n);
        else if(r.cats.length>=3){toast(tr('분야는 최대 3개까지 고를 수 있어요.'));return;}
        else r.cats.push(n);
        el.setAttribute('aria-pressed',String(r.cats.includes(n)));
      }else if(step==='level'){
        if(r.level!==n)r.values={};
        r.level=n;
        for(const b of document.querySelectorAll('[data-act=routine-level]'))b.setAttribute('aria-pressed',String(+b.dataset.v===n));
        for(const b of document.querySelectorAll('.routine-pick'))b.querySelector('small').textContent=value(number(r,+b.dataset.v))+unit(+b.dataset.v);
      }else{
        r.week=step==='week'?v:r.week.includes(v)?r.week.replace(v,''):[...r.week,v].sort().join('');
        for(const b of document.querySelectorAll('[data-act=routine-week]'))b.setAttribute('aria-pressed',String(r.week===b.dataset.v));
        for(const b of document.querySelectorAll('[data-act=routine-day]'))b.setAttribute('aria-pressed',String(r.week.includes(b.dataset.v)));
      }
      update();
    }
    function submit(form){
      const {error,end}=plan(r);
      if(error)throw Error(error);
      if(!r.cats.length)return;
      if(form.dataset.step==='choose'){show(true);return;}
      const goals=selected(form).map(cat=>{
        const {title,tid}=items[cat];
        const amount=+$('#portion-'+cat).value;
        return {...Year.create({...templates[tid],week:r.week,title,amount},r.start),end};
      });
      addGoals(goals);
    }
    return {action,submit};
  }
  return {launch,bind};
})();
