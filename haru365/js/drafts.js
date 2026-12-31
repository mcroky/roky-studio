// A draft lives on this device only. It never becomes a reflection until submitted.
const Drafts=(()=>{
  'use strict';
  const {tr,days,months}=Year;
  const {icon,btn}=Kit;
  const KEY='haru.drafts.2027';
  const kinds={
    note:{max:800,fields:['text'],collection:'notes',act:'note',label:tr('하루 회고')},
    review:{max:500,fields:['good','change','next'],collection:'reviews',act:'review',label:tr('주간 회고')},
    month:{max:600,fields:['good','next'],collection:'months',act:'recap-note',label:tr('월간 회고')}
  };
  function info(key){
    const match=/^(note|review|month)-(0|[1-9][0-9]{0,2})$/.exec(key);
    if(!match)return;
    const [,kind,num]=match,i=Number(num);
    const when=kind==='month'?months[i]?.[0]:days[i];
    if(!when||kind==='review'&&Year.weekOf(i)[0]!==i)return;
    return {...kinds[kind],key,when,kind,i};
  }
  function valid(meta,entry){
    return !!(meta&&entry&&Number.isSafeInteger(entry.at)&&entry.at>0&&entry.at<8640000000000000&&
      meta.fields.every(k=>typeof entry[k]==='string'&&entry[k].length<=meta.max)&&
      (meta.kind!=='note'||Number.isInteger(entry.mood)&&entry.mood>=0&&entry.mood<=5));
  }
  const time=at=>{
    const stamp=new Date(at);
    return Year.pad(stamp.getHours())+':'+Year.pad(stamp.getMinutes());
  };
  function values(f,meta){
    const v=Object.fromEntries(meta.fields.map(k=>[k,f.elements[k].value]));
    if(meta.kind==='note')v.mood=+(f.querySelector('[data-act=mood][aria-pressed=true]')?.dataset.v||0);
    return v;
  }
  function restore(f,meta,entry){
    for(const k of meta.fields)f.elements[k].value=entry[k];
    for(const b of f.querySelectorAll('[data-act=mood]'))b.setAttribute('aria-pressed',String(+b.dataset.v===entry.mood));
  }
  function bind({$,s,toast,blocked}){
    let samples={};
    const forms=new WeakMap();
    function load(){
      if(s.demo)return samples;
      const data=JSON.parse(localStorage.getItem(KEY)||'{}');
      if(!data||typeof data!=='object'||Array.isArray(data))throw Error('draft');
      return data;
    }
    function persist(data){
      if(s.demo){samples=data;return;}
      if(Object.keys(data).length)localStorage.setItem(KEY,JSON.stringify(data));
      else localStorage.removeItem(KEY);
    }
    function list(){
      let all;
      try{all=load();}catch{return [];}
      return Object.keys(all).map(k=>info(k)).filter(m=>m&&m.when.i<=s.now&&valid(m,all[m.key]))
        .map(m=>({...m,at:all[m.key].at})).sort((a,b)=>b.at-a.at);
    }
    function decorate(){
      const records=new Set(list().map(m=>m.act+':'+m.i));
      for(const b of document.querySelectorAll('main :is([data-act=note],[data-act=review],[data-act=recap-note])')){
        const act=b.dataset.act;
        const yes=records.has(act+':'+b.dataset.v);
        b.classList.toggle('has-draft',yes);
        if(yes)b.setAttribute('aria-description',tr('임시글 있음'));
        else b.removeAttribute('aria-description');
      }
    }
    function status(f,label,show,warning=false){
      const header=f.querySelector('.draft-status');
      header.classList.toggle('warning',warning);
      header.querySelector('span').textContent=label;
      header.querySelector('[data-act=draft-discard]').hidden=!show;
      if(!show)header.querySelector('.draft-discard-ask').hidden=true;
    }
    function count(f){
      for(const el of f.querySelectorAll('textarea')){
        const badge=f.querySelector('[data-length="'+el.name+'"]');
        if(badge)badge.textContent=el.value.length+' / '+el.maxLength;
      }
    }
    function hint(){
      return s.demo?tr('체험 중에는 이 창에서만 이어 쓸 수 있어요.'):tr('입력하면 이 기기에 임시저장돼요.');
    }
    function capture(f){
      const a=forms.get(f);
      if(!a)return;
      count(f);
      try{
        const {meta,stored,original}=a,data=load();
        if(JSON.stringify(data[meta.key])!==stored){
          status(f,tr('다른 창에서 임시글을 바꿨어요. 이 창의 입력은 임시저장되지 않아요.'),false,true);return;
        }
        const v=values(f,meta);
        const changed=JSON.stringify(v)!==JSON.stringify(original)&&Object.values(v).some(x=>typeof x==='string'?x.trim():x);
        if(changed){
          const entry={...v,at:Date.now()};
          if(!valid(meta,entry))throw Error('draft');
          data[meta.key]=entry;
        }else delete data[meta.key];
        persist(data);a.stored=JSON.stringify(data[meta.key]);
        status(f,changed?(s.demo?tr('체험 임시글'):tr('임시저장'))+' · '+time(data[meta.key].at):hint(),changed);
        f.querySelector('.draft-discard-ask').hidden=true;
        if(a.present!==changed){a.present=changed;decorate();}
      }catch{status(f,tr('임시저장을 할 수 없어요. 창을 닫기 전에 회고를 저장해 주세요.'),false,true);}
    }
    function clear(key,expected,check=false){
      try{
        const data=load();
        if(check&&JSON.stringify(data[key])!==expected)return false;
        if(Object.hasOwn(data,key)){delete data[key];persist(data);}
        decorate();return true;
      }catch{return false;}
    }
    function finish(f){
      const a=forms.get(f);
      if(!a||!s.demo&&blocked())return;
      if(!clear(a.meta.key,a.stored,true))toast(tr('회고는 저장했어요. 다른 창의 임시글은 유지됩니다.'));
    }
    function removed(kind,i){
      if(s.demo||!blocked())clear(kind+'-'+i);
    }
    function discard(button,act){
      const f=button.form,a=forms.get(f);
      if(!a)return;
      const box=f.querySelector('.draft-discard-ask');
      if(act!=='draft-confirm'){
        box.hidden=act!=='draft-discard';
        if(!box.hidden)box.querySelector('button').focus({preventScroll:true});
        return;
      }
      if(!clear(a.meta.key,a.stored,true)){
        status(f,tr('다른 창에서 임시글을 바꿨어요. 이 창의 입력은 임시저장되지 않아요.'),false,true);
        return;
      }
      restore(f,a.meta,a.original);
      a.stored=undefined;a.present=false;
      count(f);status(f,tr('임시글만 지웠어요.'),false);
    }
    function cards(){
      const entries=list();
      if(!entries.length)return '';
      return `<details class="draft-list" open><summary>${icon('edit')}${tr('이어서 쓰기')}<b>${entries.length}</b>${icon('down')}</summary>
        <p>${tr('임시글은 이 기기에만 남고 백업이나 공유에는 포함되지 않아요.')}</p>
        <div>${entries.map(m=>btn(m.act,'<span>'+m.label+'</span><strong>'+(m.kind==='month'?Year.monthToken(m.i)+tr('월'):Year.dateText(m.when.m,m.when.d))+'</strong>'+icon('next'),'open-draft',m.i)).join('')}</div>
      </details>`;
    }
    function mount(){
      const journal=$('#pane .journal'),settings=$('#pane .settings');
      if(journal)journal.insertAdjacentHTML('afterbegin',cards());
      if(settings&&list().length)settings.querySelector('.pocket-entry').insertAdjacentHTML('afterend',btn('journal',icon('edit')+tr('임시 회고 이어 쓰기')+icon('next'),'secondary wide pocket-entry'));
      const f=$('#note-form,#review-form,#month-form');
      if(!f)return;
      const meta=info(f.id.split('-')[0]+'-'+(f.dataset.day??f.dataset.m));
      if(!meta)return;
      const a={meta,original:values(f,meta),present:false,stored:undefined};
      forms.set(f,a);
      f.classList.add('reflection');
      f.insertAdjacentHTML('afterbegin',`<div class="draft-status">
        <div>${icon('save')}<span role="status"></span>${btn('draft-discard',tr('버리기'),'','','hidden')}</div>
        <div class="draft-discard-ask" hidden><p>${tr('임시글을 지울까요? 저장한 회고는 그대로 남아요.')}</p>
        ${btn('draft-cancel',tr('취소'),'small')}${btn('draft-confirm',tr('임시글 삭제'),'small danger')}</div></div>`);
      for(const el of f.querySelectorAll('textarea')){
        const label=f.querySelector('label[for="'+el.id+'"]');
        label?.insertAdjacentHTML('beforeend','<small data-length="'+el.name+'" aria-hidden="true"></small>');
      }
      try{
        const entry=load()[meta.key];
        a.stored=JSON.stringify(entry);
        if(valid(meta,entry)){
          a.present=true;
          restore(f,meta,entry);
          status(f,tr('임시글을 불러왔어요.')+' · '+time(entry.at),true);
        }else status(f,hint(),false);
      }catch{status(f,tr('임시저장을 할 수 없어요. 창을 닫기 전에 회고를 저장해 주세요.'),false,true);}
      count(f);
    }
    function reset(){
      samples={};
      try{localStorage.removeItem(KEY);}catch{toast(tr('임시글을 지우지 못했어요. 브라우저의 저장 공간을 확인해 주세요.'));}
    }
    $('#pane').addEventListener('input',e=>{
      if(e.target.matches('.reflection textarea'))capture(e.target.form);
      if(e.target.matches('#journal-search,#journal-mood')){
        const section=$('#pane .draft-list');
        if(section)section.hidden=!!$('#journal-search').value.trim()||$('#journal-mood').value!=='all';
      }
    });
    window.addEventListener('storage',e=>{
      if(!s.demo&&(e.key===KEY||e.key===null))decorate();
    });
    return {mount,capture,finish,removed,discard,decorate,reset,leaveDemo:()=>{samples={};}};
  }
  return {bind};
})();
