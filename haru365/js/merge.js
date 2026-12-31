// Compare two validated snapshots without touching either input. All counts refer to
// changed records, not to a sum of daily amounts. Conflicts default to this device.
const Merge=(()=>{
  'use strict';
  const {days,tr,scheduled}=Year;
  const {btn,box,icon,esc}=Kit;
  const copy=value=>JSON.parse(JSON.stringify(value));
  function equal(a,b){
    if(a===b)return true;
    if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
    const keys=Object.keys(a);
    return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&equal(a[k],b[k]));
  }
  const sameName=(a,b)=>a.title.trim().normalize('NFC').toLowerCase()===b.title.trim().normalize('NFC').toLowerCase();
  const scheduleKeys=['title','amount','unit','week','cat','time','cue','why','first','ready','start','end','archived','breaks','rest','moves'];
  const recordKeys={notes:['mood','text'],reviews:['good','change','next'],months:['good','next']};
  // Independent fields can be filled without a choice. For two different passages
  // offer concatenation only if it fits, retaining the local mood when both differ.
  function reflect(group,left,right){
    const keep=copy(left),file=copy(right),both=copy(left);
    let textConflict=false,fit=true;
    for(const key of recordKeys[group]){
      const l=left[key],r=right[key];
      if(!l)keep[key]=both[key]=r;
      if(!r)file[key]=l;
      if(!l||!r||l===r||key==='mood')continue;
      if(l.endsWith('\n'+r)||l.startsWith(r+'\n')){file[key]=l;continue;}
      if(r.endsWith('\n'+l)||r.startsWith(l+'\n')){keep[key]=both[key]=r;continue;}
      textConflict=true;
      both[key]=l+'\n'+r;
      if(both[key].length>({notes:800,reviews:500,months:600})[group])fit=false;
    }
    return {keep,file,both:fit&&textConflict?both:null};
  }
  function compare(current,incoming){
    const base=copy(current);
    const plan={base,additions:[],changes:[],kept:[],fileTimer:!!incoming.timer,likes:0};
    const ids=new Set([...current.goals,...incoming.goals].map(g=>g.id));
    const local=new Map(current.goals.map((g,j)=>[g.id,j]));
    const queue=(group,path,prior,keep,file,meta={},both=null)=>{
      if(equal(prior,file)&&equal(keep,file))return;
      plan.changes.push({group,path,prior,keep,file,both,meta,conflict:!equal(keep,file),choice:'keep'});
    };
    for(const g of incoming.goals){
      const j=local.get(g.id),mine=current.goals[j];
      const different=mine&&(mine.amount!==g.amount||mine.unit!==g.unit||Object.keys(g.marks).some(k=>!scheduled(mine,+k)));
      if(!mine||different){
        const added=copy(g);
        if(different){
          const prefix=g.id.slice(0,40)+'-import-';
          if(current.goals.some(x=>x.id.startsWith(prefix)&&equal({...x,id:g.id},g)))continue;
          let serial=1;
          while(ids.has(prefix+serial))serial++;
          added.id=prefix+serial;ids.add(added.id);
        }
        const similar=!!mine||current.goals.some(x=>sameName(g,x));
        plan.additions.push({g:added,include:!similar,similar,different:!!different});
        continue;
      }
      if(scheduleKeys.some(k=>!equal(mine[k],g[k])))plan.kept.push(mine.title);
      for(const [k,n] of Object.entries(g.marks)){
        const old=mine.marks[k];
        const running=current.timer?.id===g.id&&current.timer.i===+k;
        queue('marks',['goals',j,'marks',k],old,old??(running?undefined:n),n,{i:+k,title:mine.title,unit:mine.unit,running});
      }
      for(const r of g.rewards){
        const index=mine.rewards.findIndex(v=>v.at===r.at),old=mine.rewards[index];
        queue('rewards',['goals',j,'rewards',index],old,old??r,r,{title:mine.title,at:r.at});
      }
    }
    for(const group of Object.keys(recordKeys)){
      for(const [k,r] of Object.entries(incoming[group])){
        const old=current[group][k];
        const {keep,file,both}=old?reflect(group,old,r):{keep:r,file:r};
        queue(group,[group,k],old,keep,file,{i:+k},both);
      }
    }
    base.favorites=[...new Set([...base.favorites,...incoming.favorites])];
    plan.likes=base.favorites.length-current.favorites.length;
    plan.conflicts=plan.changes.filter(c=>c.conflict);
    return plan;
  }
  function counts(plan){
    const n={goals:0,marks:0,notes:0,rewards:0,likes:plan.likes};
    for(const a of plan.additions){
      if(!a.include)continue;
      n.goals++;
      n.marks+=Object.keys(a.g.marks).length;n.rewards+=a.g.rewards.length;
    }
    for(const c of plan.changes){
      if(!equal(c[c.choice],c.prior))n[c.group==='marks'?'marks':c.group==='rewards'?'rewards':'notes']++;
    }
    return n;
  }
  function build(plan){
    const target=copy(plan.base);
    for(const a of plan.additions)if(a.include)target.goals.push(copy(a.g));
    for(const c of plan.changes){
      const v=c[c.choice];
      if(equal(v,c.prior))continue;
      const last=c.path.at(-1),dest=c.path.slice(0,-1).reduce((part,key)=>part[key],target);
      if(last===-1)dest.push(copy(v));else dest[last]=copy(v);
    }
    for(const g of target.goals)g.rewards.sort((a,b)=>a.at-b.at);
    return Records.parse(JSON.stringify(target));
  }
  function changeTitle(c){
    const {group,meta:{i,title,at}}=c;
    if(group==='marks')return days[i].name+' · '+title;
    if(group==='rewards')return title+' · '+I18n.format('{0}번째 실천',at);
    if(group==='months')return Year.monthToken(i)+tr('월 · 월간 회고');
    return days[i].name+' · '+(group==='notes'?tr('하루 회고'):tr('주간 회고'));
  }
  function describe(c,v){
    const {group,meta}=c;
    if(group==='marks')return v==null?tr('미기록'):Year.value(v)+(meta.unit||tr('회'));
    if(group==='rewards')return v.text+' · '+(v.claimed?tr('받았어요'):tr('미수령'));
    if(group==='notes')return [v.mood?Practice.moods[v.mood]:'',v.text].filter(Boolean).join('\n');
    return [v.good,v.change,v.next].filter(Boolean).join('\n');
  }
  function conflict(c,j){
    return `<fieldset class="merge-choice"><legend>${esc(changeTitle(c))}</legend>
      <div>${['keep','file',...(c.both?['both']:[])].map((k,idx)=>`<label class="merge-${k}"><span>
        <input type="radio" name="c-${j}" data-choice="${j}" value="${k}" ${c.choice===k?'checked':''}>
        ${[tr('이 기기'),tr('백업 파일'),tr('두 글 이어 쓰기')][idx]}</span>${k==='both'?'':'<small>'+esc(describe(c,c[k]))+'</small>'}</label>`).join('')}</div>
        ${c.meta.running?`<p class="hint">${tr('타이머가 진행 중이에요. 시간은 자동으로 더해지지 않아요.')}</p>`:''}
        ${c.both&&c.group==='notes'&&c.keep.mood!==c.file.mood?`<p class="hint">${tr('두 글을 이어 쓰면 이 기기의 기분을 유지해요.')}</p>`:''}
      </fieldset>`;
  }
  function editor(plan){
    const newRows=plan.additions.map(({g,similar,different,include},k)=>
      `<label class="merge-new">${box(g.cat)}<span><b>${esc(g.title)}</b><small>${Kit.weekly(g)} · ${days[g.start].iso.slice(5)} – ${days[g.end].iso.slice(5)}</small>
        ${similar?'<em>'+(different?tr('목표량이나 일정이 달라 별도 목표로 추가해요.'):tr('이름만 같은 별도 목표예요.'))+'</em>':''}
      </span><input type="checkbox" data-addition="${k}" ${include?'checked':''}></label>`).join('');
    const conflicts=plan.conflicts.length;
    return `<form id="merge-form">
      <div class="merge-guide">${icon('layers')}<div><h3>${tr('이 기기의 기록에 더해요')}</h3>
        <p>${tr('같은 기록은 한 번만 남겨요. 같은 날의 실천량은 더하지 않고 하나를 선택해요.')}</p></div></div>
      <div id="merge-counts" aria-live="polite"></div>
      ${newRows?`<h3>${tr('새로 가져올 목표')}</h3><div class="merge-rows">${newRows}</div>`:''}
      ${conflicts?`<div class="merge-head"><h3>${I18n.format('다른 기록 {0}건',conflicts)}</h3>
        <div class="segments">${btn('merge-all',tr('이 기기 우선'),'','keep')}${btn('merge-all',tr('파일 우선'),'','file')}</div></div>
        <p class="hint">${tr('남길 내용을 골라 주세요. 기본 선택은 이 기기의 기록이에요.')}</p>
        <div id="merge-decisions"></div>
        ${btn('merge-more',tr('다음 기록 더 보기')+icon('down'),'secondary wide')}`:''}
      ${plan.kept.length?`<details class="merge-kept"><summary>${I18n.format('이 기기의 목표 설정 유지 · {0}개',plan.kept.length)} ${icon('down')}</summary>
        <p>${tr('이름과 일정, 다짐 등 목표 설정은 그대로 두고 실천 기록과 보상만 합쳐요.')}</p><ul>${plan.kept.map(name=>'<li>'+esc(name)+'</li>').join('')}</ul></details>`:''}
      <p class="hint">${tr('이 기기의 화면 설정과 타이머를 유지해요. 백업 파일은 바뀌지 않아요.')}</p>
      ${plan.fileTimer?`<p class="hint">${tr('파일의 타이머는 전체 복원에서만 불러올 수 있어요.')}</p>`:''}
      ${btn('backup',icon('save')+tr('현재 기록 먼저 백업'),'plain wide')}
      <div class="form-end"><p class="error" role="alert"></p><output class="plan-hint" aria-live="polite"></output><button class="primary">${icon('layers')} ${tr('합치기')}</button></div>
    </form>`;
  }
  function bind({$,modal,apply}){
    let plan=null,limit=0;
    function update(){
      const n=counts(plan),has=Object.values(n).some(Boolean);
      $('#merge-counts').innerHTML=[['goals',tr('새 목표')],['marks',tr('실천 기록')],['notes',tr('회고')],['rewards',tr('보상')],['likes',tr('찜')]]
        .map(([k,name])=>'<span>'+name+'<b>'+Year.value(n[k])+'</b></span>').join('');
      $('#merge-form .primary').disabled=!has;
      $('#merge-form output').textContent=has?tr('선택한 변경을 저장해요.'):tr('합칠 기록이 없어요.');
      const buttons=document.querySelectorAll('#merge-form [data-act=merge-all]');
      for(const button of buttons)button.setAttribute('aria-pressed',String(plan.conflicts.every(c=>c.choice===button.dataset.v)));
    }
    function decisions(){
      if(!plan.conflicts.length)return;
      $('#merge-decisions').innerHTML=plan.conflicts.slice(0,limit).map(conflict).join('');
      $('#merge-form [data-act=merge-more]').hidden=limit>=plan.conflicts.length;
    }
    function open(current,incoming){
      plan=compare(current,incoming);limit=8;
      modal(tr('기록 합치기'),editor(plan));decisions();update();
    }
    $('#pane').addEventListener('change',e=>{
      const el=e.target;
      if(el.form?.id!=='merge-form'||!plan)return;
      if(el.dataset.addition!=null)plan.additions[+el.dataset.addition].include=el.checked;
      if(el.dataset.choice!=null)plan.conflicts[+el.dataset.choice].choice=el.value;
      update();
    });
    function action(act,v){
      if(act==='merge-more'){
        limit+=12;decisions();
        $('#merge-decisions [name="c-'+(limit-12)+'"]:checked')?.focus({preventScroll:true});
      }else if(act==='merge-all'){
        plan.conflicts.forEach(c=>c.choice=v);
        decisions();update();
      }
    }
    function submit(){
      if(!plan||!Object.values(counts(plan)).some(Boolean))return;
      apply(build(plan));
    }
    return {open,action,submit,clear(){plan=null;}};
  }
  return {compare,counts,build,bind};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Merge;
