// A daily draft is committed as a unit. The actual records are untouched while editing.
const Quick=(()=>{
  'use strict';
  const {tr,days,tally,amount,value,scheduled}=Year;
  const {btn,icon,ib,box,esc,indicate}=Kit;
  const locked=(s,g,i)=>s.data.timer?.id===g.id&&s.data.timer.i===i;
  const launch=(s,i)=>i<=s.now&&Year.on(s.data.goals,i).length?
      btn('quick',icon('list')+tr('한 번에 기록')+icon('next'),'quick-open',i):'';
  function row(s,g,i,k){
    const n=amount(g,i),fixed=locked(s,g,i),title=esc(g.title),done=n>=g.amount;
    const label=I18n.format('{0} 실천량',title);
    const field=g.unit?`<div class="q-number">
        ${ib('quick-delta','minus',I18n.format('{0} 하나 빼기',title),-1)}
        <input type="number" data-quantity="${k}" aria-label="${label}" inputmode="numeric" required value="${n}" min="0" max="999999999">
        ${ib('quick-delta','plus',I18n.format('{0} 하나 더하기',title),1)}
        <span>/ ${value(g.amount)}${esc(g.unit)}</span>
      </div>`:`<input type="hidden" data-quantity="${k}" value="${n}">`;
    return `<div class="quick-row" data-index="${k}">
       ${box(g.cat)}
       <div class="q-title"><strong>${title}</strong>${g.time?'<time>'+g.time+'</time>':''}</div>
       ${fixed?'':btn('quick-toggle',icon('check'),'task-check',k,'aria-label="'+title+' '+tr('실천 완료')+'" aria-pressed="'+done+'"')}
       ${fixed?`<small class="q-busy">${icon('timer')}${tr('타이머 사용 중 · 현재 기록 유지')}</small>`:field}
       <small class="q-change"></small>
    </div>`;
  }
  function editor(s,i,list){
    return `<form id="quick-form">
      <div class="quick-summary"><div>${icon('calendar')}<h3>${days[i].name}</h3><b id="q-score" aria-live="polite"></b></div>
      ${indicate(0,list.length)}</div>
      <div class="quick-actions">${btn('quick-fill',icon('check')+tr('남은 목표 채우기'),'small')}${btn('quick-reset',icon('reset')+tr('입력 취소'),'plain')}</div>
      <p class="hint">${tr('하루 총량을 적거나 동그라미를 눌러 보세요. 저장 전까지는 기록이 바뀌지 않아요.')}</p>
      <div class="quick-items">${list.map((g,k)=>row(s,g,i,k)).join('')}</div>
      <div class="form-end"><p class="error" role="alert"></p><output class="plan-hint" aria-live="polite"></output>
        <button class="primary">${icon('save')} ${tr('한 번에 저장')}</button></div>
    </form>`;
  }
  function bind({$,s,save,draw,toast,modal,close,find}){
    let draft;
    function open(i){
      const goals=s.data.goals.filter(g=>s.page!=='calendar'||!s.filter||s.filter===g.id);
      const {list}=tally(goals,i);
      if(!list.length||i>s.now){toast(tr('해당 날짜에 실천할 목표를 먼저 정해 주세요.'));return;}
      const sorted=Focus.filtered({...s,taskFilter:'all'},i,list);
      draft={i,collection:s.data,items:sorted.map(g=>({g,prior:amount(g,i),fixed:locked(s,g,i)}))};
      modal(tr('한 번에 기록'),editor(s,i,sorted));
      refresh();
    }
    function refresh(){
      const {items}=draft;
      const form=$('#quick-form'),changes=[];
      let count=0,remaining=0,valid=true;
      const rows=form.querySelectorAll('.quick-row');
      for(const [k,{g,prior,fixed}] of items.entries()){
        const el=rows[k],input=el.querySelector('input');
        const ok=fixed||input.validity.valid;
        const current=fixed?prior:+input.value;
        const done=ok&&current>=g.amount;
        if(!ok)valid=false;
        if(done)count++;else if(!fixed)remaining++;
        const edited=!fixed&&(!ok||current!==prior);
        if(edited)changes.push({g,prior,n:current});
        el.dataset.changed=String(edited);
        el.querySelector('.q-change').textContent=edited&&ok?
          (g.unit?value(prior)+g.unit+' → '+value(current)+g.unit:done?tr('완료로 변경'):tr('완료 취소')):'';
        if(fixed)continue;
        el.querySelector('[data-act=quick-toggle]').setAttribute('aria-pressed',String(done));
        const steps=el.querySelectorAll('[data-act=quick-delta]');
        if(steps.length){
          steps[0].disabled=!ok||!current;steps[1].disabled=!ok||current>=999999999;
        }
      }
      $('#q-score').textContent=count+' / '+items.length+' '+tr('완료');
      const percent=100*count/items.length;
      const bar=form.querySelector('.bar');
      bar.setAttribute('aria-valuenow',Math.round(percent));
      bar.firstElementChild.style.width=percent+'%';
      form.querySelector('[data-act=quick-reset]').disabled=!changes.length;
      form.querySelector('[data-act=quick-fill]').disabled=!remaining||!valid;
      form.querySelector('.primary').disabled=!changes.length||!valid;
      form.querySelector('output').textContent=changes.length?I18n.format('변경 {0}건',changes.length):tr('변경 없음');
      form.querySelector('.error').textContent=valid?'':tr('0부터 999,999,999까지 정수로 입력해 주세요.');
      return valid?changes:[];
    }
    $('#pane').addEventListener('input',e=>{if(e.target.hasAttribute('data-quantity'))refresh();});
    function action(act,v,el){
      if(act==='quick'){open(+v);return;}
      const {items}=draft;
      const row=el.closest('.quick-row');
      if(row){
        const {g,prior}=items[+row.dataset.index];
        const input=row.querySelector('input');
        const n=+input.value;
        if(act==='quick-delta')input.value=Math.min(999999999,Math.max(0,n+Number(v)));
        else input.value=n>=g.amount?(prior<g.amount?prior:0):Math.max(prior,g.amount);
      }else{
        for(const input of document.querySelectorAll('#quick-form input')){
          const {g,prior}=items[+input.dataset.quantity];
          input.value=act==='quick-reset'?prior:Math.max(+input.value,g.amount);
        }
      }
      refresh();
    }
    function submit(){
      const {i,collection}=draft,changes=refresh();
      if(!changes.length)return;
      const stale=key=>collection!==s.data||i>s.now||changes.some(c=>find(c.g.id)!==c.g||
        !scheduled(c.g,i)||locked(s,c.g,i)||amount(c.g,i)!==c[key]);
      if(stale('prior'))throw Error(tr('일정이 변경됐어요. 창을 닫고 다시 시도해 주세요.'));
      for(const c of changes)Year.mark(c.g,i,c.n,s.now);
      save();close();draw();
      toast(I18n.format('{0}건을 기록했어요.',changes.length),()=>{
        if(stale('n')){toast(tr('이후 변경된 기록이 있어 되돌릴 수 없어요.'));return;}
        for(const c of changes)Year.mark(c.g,i,c.prior,s.now);
        save();draw();toast(tr('이전 기록으로 돌렸어요.'));
      });
    }
    return {action,open,submit};
  }
  return {launch,bind};
})();
