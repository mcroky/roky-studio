// Discovery and batch creation use the same templates as the individual goal editor.
const Library=(()=>{
  'use strict';
  const {tr}=Year;
  const {templates,days,cats,clamp,index,create,scheduled,validateGoal}=Year;
  const {icon,btn,esc,head,empty,weekly,vars,box,art,title,add}=Kit;
  const packs=[
    {name:tr('가벼운 아침'),theme:'spring',span:7,items:[1,16,24],sub:tr('몸을 풀고 단어 다섯 개, 책상까지 가볍게')},
    {name:tr('느긋한 저녁'),theme:'summer',span:30,items:[0,4,12],sub:tr('산책과 독서, 감사 일기로 하루를 닫아요')},
    {name:tr('나를 위한 주말'),theme:'autumn',span:100,items:[2,21,30],sub:tr('가까운 산을 걷고 안부를 전하고 요리해요')}
  ];
  const clean=s=>String(s||'').normalize('NFC').toLowerCase().replace(/\s/g,'');
  function list(s){
    const q=clean(s.query);
    return templates.filter(t=>
      (s.cat===-1||t.cat===s.cat)&&(!s.savedOnly||s.data.favorites.includes(t.tid))&&
      (!q||[t.title,cats[t.cat][0],weekly(t),t.cue,t.first].some(v=>clean(v).includes(q)))
    ).sort((a,b)=>a.tid%4-b.tid%4);
  }
  function grid(s,items){
    return '<div class="templates">'+items.map(t=>{
      const picked=s.data.favorites.includes(t.tid);
      return `<article class="pick-card"><button class="template" data-act="template" data-v="${t.tid}" style="${vars(t.cat)}">
        <span class="sample-type">${cats[t.cat][0]}</span>
        <strong>${t.title}</strong><span class="sample-rule">${weekly(t)}</span>
        ${art(t.cat)}<span class="round-plus">${icon('plus')}</span>
        </button>${btn('like',icon('bookmark'),'save-pick',t.tid,'aria-pressed="'+picked+'" aria-label="'+t.title+` ${tr('찜')}" title="`+(picked?tr('찜 해제'):tr('찜하기'))+'"')}</article>`;
    }).join('')+'</div>';
  }
  function collections(s){
    return `<section class="collections">${title(tr('함께 시작하는 루틴'))}
      <div class="collection-grid">${packs.map((p,i)=>`<button type="button" class="collection" data-act="pack" data-v="${i}" style="--picture:var(--${p.theme})">
      <span class="collect-scene"></span><span class="collect-info"><small>${I18n.format('{0}일 · 목표 {1}개',p.span,p.items.length)}</small><strong>${p.name}</strong>
      <span>${p.sub}</span></span><span class="collect-bundle">${p.items.map(id=>box(templates[id].cat)).join('')}</span></button>`).join('')}</div>
      </section>`;
  }
  const likes=s=>icon('bookmark')+`${tr('찜한 목표')} <b>`+s.data.favorites.length+'</b>';
  function results(s){
    const items=list(s);
    const summary=btn('clear-filters',tr('필터 초기화'),'link');
    const filter=!!s.query||s.cat!==-1||s.savedOnly;
    const action=s.savedOnly&&items.length?btn('pack',icon('layers')+tr('이 목표로 시작'),'small','mine'):'';
    return `<div class="found"><strong aria-live="polite">${s.savedOnly?tr('찜한 목표'):filter?tr('찾은 챌린지'):tr('전체 챌린지')} <b>${items.length}</b></strong>
      <div>${filter?summary:''}${action}</div></div>`+(items.length?grid(s,items):
        empty(s.savedOnly?'bookmark':'search',s.savedOnly&&!s.data.favorites.length?tr('아직 찜한 목표가 없어요'):tr('조건에 맞는 챌린지가 없어요'),
         s.savedOnly&&!s.data.favorites.length?tr('마음에 드는 카드 위의 책갈피를 눌러 보세요.'):tr('검색어를 짧게 입력하거나 다른 분야를 선택해 보세요.'),btn('clear-filters',tr('전체 챌린지 보기'),'secondary')));
  }
  function explore(s){
    return head(tr('챌린지 찾기'),tr('관심 있는 목표를 골라 나만의 실천 계획을 세워 보세요.'),'<div class="routine-links">'+Routine.launch(true)+add(tr('직접 만들기'))+'</div>')+
      `<div class="catalog-tools"><label class="library-search">${icon('search')}<input id="library-q" type="search" maxlength="60" aria-label="${tr('챌린지 검색')}" placeholder="${tr('걷기, 독서, 5분 등으로 검색')}" value="${esc(s.query||'')}"></label>
      ${btn('only-saved',likes(s),'secondary','', 'aria-pressed="'+!!s.savedOnly+'"')}</div>
      <div class="filters" role="group" aria-label="${tr('분야 선택')}">${[tr('전체'),...cats.map(c=>c[0])].map((t,i)=>btn('cat',t,'chip',i-1,'aria-pressed="'+(s.cat===i-1)+'"')).join('')}</div>
      <div id="library-results">${results(s)}</div>`+collections(s);
  }
  function fromTemplates(s,key){
    const p=packs[+key];
    const items=key==='mine'?list(s):p.items.map(i=>templates[i]);
    return {name:p?.name||tr('찜한 목표'),theme:p?.theme||'spring',items,span:p?.span||30,start:clamp(s.now)};
  }
  function prepare(bundle){
    const {items,start,span}=bundle;
    if(!Number.isInteger(start)||!days[start]||![7,30,100,365].includes(span))throw Error(tr('2027년 안에서 시작일을 확인해 주세요.'));
    return items.map(item=>{
      const g=create(item,start);
      g.end=clamp(start+span-1);
      validateGoal(g);
      return g;
    });
  }
  const cleaned=t=>clean(t.title);
  function selector(s,bundle){
    const existing=new Set(s.data.goals.filter(g=>g.archived==null).map(cleaned));
    return `<form id="pack-form">
      <div class="pack-scene" style="--picture:var(--${bundle.theme})"><small>${bundle.invite?tr('함께하는 챌린지'):tr('나의 새 루틴')}</small><h3>${esc(bundle.name)}</h3></div>
      <div class="pack-choice">${bundle.items.map((t,k)=>{
        const seen=existing.has(cleaned(t));
        return `<label>${box(t.cat)}<span><strong>${esc(t.title)}</strong><small>${weekly(t)}${t.time?' · '+esc(t.time):''}</small>
        ${seen?`<em>${tr('같은 이름의 목표가 있어요')}</em>`:''}</span><input type="checkbox" name="item" value="${k}" ${seen?'':'checked'}></label>`;
      }).join('')}</div>
      <div class="split"><div class="field"><label for="pack-start">${tr('시작일')}</label>
      <input id="pack-start" type="date" name="start" min="2027-01-01" max="2027-12-31" required value="${days[bundle.start].iso}"></div>
      <div class="field"><label for="pack-span">${tr('기간')}</label><select id="pack-span" name="span">${[7,30,100,365].map(n=>'<option value="'+n+'" '+(n===bundle.span?'selected':'')+'>'+(n===365?tr('연말까지'):n+tr('일'))+'</option>').join('')}</select></div></div>
      <p class="hint">${tr('선택한 목표만 추가합니다. 종료일은 2027년 12월 31일까지입니다.')}</p>
      <div class="form-end"><p class="error" role="alert"></p><output id="pack-total" class="plan-hint" aria-live="polite"></output>
      <button class="primary wide">${tr('선택한 목표 시작')}</button></div>
    </form>`;
  }
  function bind({s,$,draw,save,toast,modal,addGoals}){
    let current;
    function read(form){
      const v=new FormData(form),items=v.getAll('item').map(i=>current.items[+i]);
      if(!items.length)throw Error(tr('함께 시작할 목표를 골라 주세요.'));
      return prepare({items,start:index(v.get('start')),span:Number(v.get('span'))});
    }
    function preview(){
      const f=$('#pack-form');
      if(!f)return;
      const total=$('#pack-total'),submit=f.querySelector('.primary');
      try{
        const goals=read(f),count=Year.stats(goals,364).planned;
        const d=days[goals[0].end];
        total.textContent=I18n.format('{0}까지 · 총 {1}회',Year.dateText(d.m,d.d),count);
        f.querySelector('.error').textContent='';
        submit.textContent=I18n.format('{0}개 목표 시작',goals.length);submit.disabled=false;
      }catch(e){
        total.textContent='';f.querySelector('.error').textContent=e.message;
        submit.disabled=true;submit.textContent=tr('목표 시작');
      }
    }
    function open(bundle){
      current=bundle;
      modal(bundle.invite?tr('초대받은 챌린지'):tr('루틴 만들기'),selector(s,bundle));
      preview();
    }
    document.addEventListener('input',e=>{
      if(e.target.id==='library-q'){
        s.query=e.target.value;
        $('#library-results').innerHTML=results(s);
      }
      if(e.target.form?.id==='pack-form')preview();
    });
    function action(act,v,el){
      if(act==='like'){
        const favorites=s.data.favorites,n=Number(v),on=!favorites.includes(n);
        s.data.favorites=on?[...favorites,n]:favorites.filter(i=>i!==n);
        save();
        if(s.page==='explore'&&s.savedOnly)draw('[data-act="only-saved"]');
        else{
          el.setAttribute('aria-pressed',String(on));el.title=on?tr('찜 해제'):tr('찜하기');
          const filter=$('[data-act="only-saved"]');if(filter)filter.innerHTML=likes(s);
        }
        toast(on?tr('찜한 목표에 담았어요.'):tr('찜한 목표에서 뺐어요.'));
      }else if(act==='only-saved'){
        s.savedOnly=!s.savedOnly;s.cat=-1;s.query='';draw('[data-act="only-saved"]');
      }else if(act==='clear-filters'){
        s.savedOnly=false;s.cat=-1;s.query='';draw('#library-q');
      }else if(act==='pack')open(fromTemplates(s,v));
    }
    return {action,open,submit:form=>addGoals(read(form))};
  }
  return {grid,explore,collections,bind,packs,prepare,list};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Library;
