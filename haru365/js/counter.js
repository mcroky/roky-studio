// Optional per-goal increments travel with the goal in JSON, never in invitations.
const Counter=(()=>{
  'use strict';
  const {tr,amount,value}=Year;
  const {btn,icon,esc}=Kit;
  const max=999999999;
  const running=(s,g,i)=>s.data.timer?.id===g.id&&s.data.timer.i===i;
  function suggested(g){
    const n=g.amount;
    if(n<10)return 1;
    if(Year.isMinute(g.unit))return n<20?1:n<60?5:n<120?10:15;
    const scale=Math.pow(10,Math.floor(Math.log10(n))-1);
    return scale*(n>=scale*50?5:n>=scale*20?2:1);
  }
  const delta=g=>g.increment||suggested(g);
  function controls(s,g,i,adjust){
    const k=g.id+':'+i,n=amount(g,i),step=delta(g);
    if(running(s,g,i)){
      return btn('timer',icon('timer')+tr('타이머 보기'),'counter-timer',k);
    }
    const label=I18n.format('{0}에 {1} 더하기',g.title,value(step)+g.unit);
    return `<div class="counter" style="--qty-pct:${Math.min(100,n*100/g.amount)}%">
      ${adjust}
      ${btn('count-add','+'+value(step)+esc(g.unit),'count-add',k,'aria-label="'+esc(label)+'" '+(n>max-step?'disabled':''))}
    </div>`;
  }
  function choice(g){
    return `<details class="increment">
      <summary>${icon('filter')}<span>${tr('한 번에 더할 양')}</span><b id="step-preview">+${value(delta(g))}${esc(g.unit)}</b>${icon('down')}</summary>
      <label for="increment-value">${tr('홈과 달력의 더하기 버튼에 적용돼요.')}</label>
      <div><input id="increment-value" name="increment" inputmode="numeric" type="number" min="1" max="${max}" value="${g.increment||''}" placeholder="${suggested(g)}">
      <span>${esc(g.unit)}</span>${btn('count-auto',tr('자동'),'small')}</div>
    </details>`;
  }
  function refresh(form,g){
    const field=form.elements.increment;
    const n=Number(field.value)||suggested(g);
    form.querySelector('#step-preview').textContent='+'+value(n)+g.unit;
    const unchanged=+form.elements.n.value===amount(g,+form.dataset.day);
    const edited=+field.value!==(g.increment||0);
    form.querySelector('.primary').textContent=unchanged&&edited?tr('한 번에 더할 양 저장'):tr('실천량 저장');
  }
  function configure(form,g){
    const input=form.elements.increment;
    const n=input.value?Number(input.value):0;
    if(!input.validity.valid||!Number.isSafeInteger(n)||n<0||n>max)throw Error(tr('한 번에 더할 양은 1부터 999,999,999까지의 정수로 적어 주세요.'));
    if((g.increment||0)===n)return false;
    if(!n)delete g.increment;
    else g.increment=n;
    return true;
  }
  function target(form,key){
    const preset=key==='check'?{amount:1,unit:''}:Year.templates[Number(key)];
    if(!preset||form.elements.amount.readOnly)return;
    form.elements.amount.value=preset.amount;
    form.elements.unit.value=preset.unit;
  }
  function choices(form){
    const group=form.querySelector('#target-choices');
    if(!group)return;
    const {amount,unit,cat}=form.elements;
    if(group.dataset.cat!==cat.value){
      const examples=Year.templates.filter(t=>t.cat===Number(cat.value)&&t.unit).slice(0,3);
      group.innerHTML=btn('target-choice',tr('체크만'),'small','check')+examples.map(t=>
        btn('target-choice',value(t.amount)+esc(t.unit),'small',t.tid)).join('');
      group.dataset.cat=cat.value;
    }
    for(const b of group.querySelectorAll('button')){
      const example=Year.templates[b.dataset.v];
      b.setAttribute('aria-pressed',String(+amount.value===(example?.amount||1)&&unit.value===(example?.unit||'')));
    }
  }
  return {running,controls,choice,refresh,configure,delta,target,choices};
})();
