'use strict';
const {worlds, people, statuses, endings, encounters}=lore;
const $=selector=>document.querySelector(selector);
const main=$('#main'), reader=$('#reader');
const navItems={map:'세계 탐색',series:'시리즈',daily:'오늘의 사건',people:'인물 도감',timeline:'사건 연표',saved:'보관함'};
const STORE='nexus.atlas.v1';
const recordTypes={w:'세계',p:'인물',e:'사건',c:'외전',s:'시리즈'};
const validKey=k=>typeof k==='string' && /^[wpecs](0|[1-9]\d?)$/.test(k) && Number(k.slice(1))<({p:people,c:encounters,s:saga.episodes}[k[0]]||worlds).length;
const validWorld=i=>Number.isInteger(i)&&Boolean(worlds[i]);
let persistence=true;
function loadProgress(){
  let d={};
  try {d=JSON.parse(localStorage.getItem(STORE)) || {};}catch{persistence=false;}
  const list=(name,valid)=>Array.isArray(d[name])?[...new Set(d[name].filter(valid))]:[];
  return {saved:list('saved',validKey),found:list('found',validWorld),seen:list('seen',id=>id===0||id===1),
    ...serial.readProgress(d,list)};
}
const progress=loadProgress();
let page='map',filter='all',selected=0,statusFilter=null,sound=false;
let stack=[],fromButton=null,toastTimer;
const current=()=>stack.at(-1);
function save(){
  try {localStorage.setItem(STORE,JSON.stringify(progress));persistence=true;}catch{persistence=false;}
}
function notify(message) {
  const el=reader.open?$('.modal-toast'):$('#toast');
  if(!el)return;
  clearTimeout(toastTimer);
  document.querySelectorAll('.show[role=status]').forEach(node=>node.classList.remove('show'));
  el.textContent=message;
  el.classList.add('show');
  toastTimer=setTimeout(()=>el.classList.remove('show'),2350);
}
const found=id=>progress.found.includes(id);
const unlocked=()=>progress.found.length===worlds.length;
const counter=()=>`<span class="mission-count"><b>${progress.found.length}</b> / ${worlds.length}</span>`;
const art=(name,alt='',lazy=false)=>`<img src="${artURL(name)}" alt="${alt}" ${lazy?'loading="lazy"':''} draggable="false">`;
const globe=w=>art('globe-'+w.id);
const portrait=p=>art('person-'+p.id);
const stateLabel=w=>`<span class="state state-${w.status}"><i class="dot"></i>${statuses[w.status]}</span>`;
const code=w=>`<span class="world-code">EARTH-${w.code}</span>`;
const amount=i=>String(i).padStart(2,'0');
const recordName=key=>{
  const id=Number(key.slice(1));
  if(key[0]==='p')return people[id].name;
  if(key[0]==='c')return encounters[id].title;
  if(key[0]==='s')return saga.episodes[id].title;
  return key[0]==='e'?worlds[id].event:worlds[id].name;
};
const iconBtn=(action,key,title,attrs='',size=20)=>`<button class="icon-btn" data-action="${action}" aria-label="${title}" title="${title}" ${attrs}>${icon(key,size)}</button>`;
function bookmark(key,glass=false){
  const on=progress.saved.includes(key);
  const title=recordName(key)+(on?' 북마크 해제':' 북마크 추가');
  return `<button data-action="bookmark" data-key="${key}" class="icon-btn bookmark ${glass?'glass':''}" title="${title}" aria-label="${title}" aria-pressed="${on}">${icon('saved',19).replace('class="icon"','class="icon icon-saved"')}</button>`;
}
function updateBookmark(key){
  const was=progress.saved.includes(key);
  progress.saved=was?progress.saved.filter(k=>k!==key):[key,...progress.saved];
  save();
  const on=!was;
  document.querySelectorAll(`[data-key="${key}"]`).forEach(btn=>{
    const title=recordName(key)+(on?' 북마크 해제':' 북마크 추가');
    btn.setAttribute('aria-pressed',on);
    btn.setAttribute('aria-label',title);
    btn.title=title;
  });
  if(page==='saved') renderSaved();
  notify((was?'보관함에서 삭제했어요':'보관함에 저장했어요')+(persistence?'':' · 현재 창에서만 유지됩니다'));
}
const logo=studioBrand(`<svg class="wordmark" aria-hidden="true" viewBox="0 0 123 21" fill="currentColor">
  <path d="M0 20V1h4L16 13V1h4v19h-4L4 8v12zM27 1h18v4H27zM27 8.5h15v3.8H31v3.8h14V20H27zM49 1h5.7l5.5 6.4L65.8 1h5.5L63 10.4l8.6 9.6h-5.8l-5.7-6.4-5.6 6.4h-5.6l8.5-9.6zM76 1h4.4v12c0 2 1 3 3 3H89c2.1 0 3-1 3-3V1h4.4v12.5c0 4-2.5 6.5-6.5 6.5h-7.4c-4 0-6.5-2.5-6.5-6.5zM121.5 1v4h-13c-1.4 0-2 .6-2 1.8 0 1.1.6 1.7 2 1.7h8c3.8 0 6.1 2.1 6.1 5.7 0 3.7-2.4 5.8-6.1 5.8h-14v-4h13.7c1.3 0 2-.6 2-1.8 0-1.2-.7-1.9-2-1.9h-8c-3.8 0-6.1-2-6.1-5.6 0-3.5 2.3-5.7 6.1-5.7z"/></svg>`);

function renderHeader(){
  const full=Boolean(document.fullscreenElement);
  $('#header').innerHTML=`<div class="home-group">${logo}<a class="return-raid" href="#raid" aria-label="보스전으로 이동">${icon('swords',16)}<span>보스전</span></a></div><nav aria-label="주요 메뉴">
    ${Object.entries(navItems).map(([key,name])=>`<a class="nav-link" href="#${key}" aria-label="${name}" ${page===key?'aria-current="page"':''}>${icon(key)}<span>${name}</span><small>${({map:'지도',daily:'오늘의 사건',people:'인물',timeline:'연표'}[key]||name)}</small>${key==='daily'?dailyGame.indicator():''}</a>`).join('')}
  </nav><div class="utilities">
    ${worldBoard.entry('map')}
    ${iconBtn('search','search','통합 검색 (Ctrl+K)','',22)}
    <span class="divider"></span>
    ${iconBtn('sound',sound?'sound':'silent',sound?'배경음 끄기':'배경음 켜기',`aria-pressed="${sound}"`,21)}
    ${document.fullscreenEnabled?iconBtn('fullscreen',full?'shrink':'full',full?'전체 화면 종료':'전체 화면') : iconBtn('guide','info','탐사 안내')}
  </div>`;
  futurePost.refresh();
}
function cast(w){
  return `<div class="cast-section"><div class="cast-head"><h3 class="section-title">주요 인물</h3>
    <button class="inline-link arc-map" data-action="episode" data-id="${w.id}" aria-label="${people[w.people[0]].name} 개인편 전투">${icon('swords',16)} 개인편 전투 ${chronicle.rank(chronicleUI.book.data,w.id)}/2</button>
    <button class="inline-link" data-action="cast" data-id="${w.id}">전체 보기 ${icon('right',14)}</button></div>
    <div class="cast">${w.people.map(id=>`<button class="cast-item" data-action="person" data-id="${id}">${portrait(people[id])}<span>${people[id].name}</span></button>`).join('')}</div></div>`;
}
function renderPreview(){
  const w=worlds[selected];
  $('.preview').innerHTML=`<article class="world-card">
    <div class="scene"><button class="scene-image" data-action="enlarge" data-id="${w.id}" aria-label="${w.name} 풍경 크게 보기">${art('world-'+w.id,w.place)}</button>${bookmark('w'+w.id,true)}</div>
    <button class="rq-map-go" data-rq="home" ${w.id===puzzle.today()%6?'':'hidden'}>${icon('mail',16)} 오늘의 의뢰 ${icon('right',14)}</button>
    <div class="card-body">
      ${code(w)}<div class="card-heading"><h2>${w.name}</h2>${stateLabel(w)}</div>
      <p class="card-intro">${w.intro}</p>
      ${cast(w)}
      <button data-action="world" data-id="${w.id}" class="primary">세계 탐험하기 ${icon('arrow',22)}</button>
    </div>
  </article>`;
}
function updateMap(id,center=false) {
  selected=id;
  starChart.select(id,center);
  starChart.filter(statusFilter);
  document.querySelectorAll('[data-action=status]').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===statusFilter));
  renderPreview();
  $('.world-card').classList.add('appear');
}
function missionButton(){
  return `<button class="mission-button ${unlocked()?'ready':''}" data-action="mission" aria-label="사라진 7초, 단서 ${progress.found.length}개 수집. 탐사 기록 보기">${icon('shard',22)} <strong>사라진 7초</strong>${counter()}${icon('right',15)}</button>`;
}
function renderMap(){
  main.innerHTML=`<section class="atlas" aria-label="멀티버스">
    <div class="chart"><div class="chart-head">
      <div class="chart-title"><h1 class="page-title">멀티버스 지도</h1>${iconBtn('guide','info','탐사 안내','',19)}</div>
      <div class="legend" role="group" aria-label="세계 상태 강조">
        ${statuses.map((s,i)=>`<button data-action="status" data-id="${i}" aria-pressed="false" title="${s} 세계 강조"><i class="dot state-${i}"></i>${s}</button>`).join('')}
      </div>
    </div>
    ${starChart.chartMarkup()}
    ${dailyGame.mapButton()}
    <div class="chart-foot">
      <div class="zoom-tools"><div class="zoom-bar">
        ${iconBtn('minus','minus','지도 축소','',18)}
        <button id="zoom-value" data-action="reset" aria-label="기본 배율로 돌아가기" title="기본 배율로 돌아가기">100%</button>
        ${iconBtn('plus','plus','지도 확대','',18)}
      </div>${iconBtn('reset','center','지도 중앙 정렬','',21)}</div>
      ${missionButton()}
    </div></div>
    <aside class="preview" aria-live="polite" aria-label="선택한 세계"></aside>
  </section>`;
  starChart.mount();
  starChart.markVisited(progress.found);
  updateMap(selected);
}

function pageHeading(english,title,lead,tools=missionButton()){
  return `<div class="page-heading">
    <div><div class="eyebrow">${english}</div><h1 class="page-title">${title}</h1><p>${lead}</p></div>
    ${tools}</div>`;
}
function chips(items) {
  return `<div class="filters" role="group" aria-label="목록 필터">${items.map(([id,label])=>
    `<button class="chip" data-action="filter" data-filter="${id}" aria-pressed="${String(id)===filter}">${label}</button>`
  ).join('')}</div>`;
}
function renderPeople(personId=0){
  const network=filter==='network';
  const switcher=`<div class="view-toggle">
    <a href="#people" ${!network?'aria-current="page"':''}>${icon('grid',17)} 인물 목록</a>
    <a href="#people/network" ${network?'aria-current="page"':''}>${icon('network',18)} 관계도</a>
  </div>`;
  if(network){
    main.innerHTML=`<section class="archive-page network-page">
      ${pageHeading('CHARACTER NETWORK','인물 관계도','인물을 선택하면 그 인물과 연결된 사람들, 그리고 세계를 넘나드는 외전이 나타납니다.',switcher)}
      ${networkView()}
    </section>`;
    focusPerson(personId);
    return;
  }
  const showing=people.filter(p=>filter==='all'||String(p.world)===filter);
  main.innerHTML=`<section class="archive-page">
    ${pageHeading('CHARACTER ARCHIVE','인물 도감','여섯 세계를 잇는 18명의 인물과 그들의 관계를 만나보세요.',switcher)}
    ${chips([['all','전체 18'],...worlds.map(w=>[w.id,globe(w)+w.name])])}
    <div class="people-grid">${showing.map(p=>`<article class="person-tile">
      <button data-action="person" data-id="${p.id}" aria-label="${p.name} 인물 기록">
        ${art('person-'+p.id,'',true)}
        <span class="tile-caption"><small>${worlds[p.world].name}</small><strong>${p.name}</strong><span>${p.role}</span></span>
      </button>${bookmark('p'+p.id,true)}</article>`).join('')}
    </div></section>`;
}
function renderTimeline(){
  main.innerHTML=`<section class="archive-page time-page">
    ${pageHeading('EVENT TIMELINE','사건 연표','2149년 12월 31일, 자정 직전의 7초를 네오 서울의 시간으로 재구성했습니다.')}
    <div class="events">
      ${worlds.map(w=>`<article class="event" style="--accent:${w.color}">
        <div class="timestamp">23:59:<b>${w.second}</b></div>
        <div class="event-row">
          <button data-action="event" data-id="${w.id}">${art('world-'+w.id)}
            <span><small>${w.name} ${found(w.id)?icon('check',15)+' 단서 수집':''}</small><strong>${w.event}</strong>
            <span>${w.synopsis}</span></span>
          </button>${bookmark('e'+w.id)}
        </div>
      </article>`).join('')}
      <article class="event finale" style="--accent:var(--mint)"><div class="timestamp">23:59:<b>59</b></div>
        <button class="finale-card" data-action="${unlocked()?'finale':'mission'}">
          ${icon(unlocked()?'sparkle':'lock',26)}<span><strong>0번 승강장</strong>
          <span>${unlocked()?'마지막 1초가 열렸습니다.':`단서 ${6-progress.found.length}개를 더 찾아 마지막 1초를 복원하세요.`}</span></span>${icon('right')}
        </button>
      </article>
    </div></section>`;
}
function entry(key,withBookmark=false) {
  const id=Number(key.slice(1)),kind=key[0],p=people[id];
  if(kind==='c'){
    const e=encounters[id];
    return `<div class="result-row">
      <button data-action="encounter" data-id="${id}">
        <span class="duet">${portrait(people[e.a])}${portrait(people[e.b])}</span>
        <span class="row-text"><strong>${e.title}</strong><small>${people[e.a].name} · ${people[e.b].name}</small></span>
        ${!withBookmark?icon('right',17):''}</button>${withBookmark?bookmark(key):''}</div>`;
  }
  if(kind==='s')return serial.row(id,withBookmark);
  const w=kind==='p'?worlds[p.world]:worlds[id];
  const detail={w:'EARTH-'+w.code+' · '+w.genre,p:w.name+' · '+p?.role,e:w.name+' · 23:59:'+w.second};
  return `<div class="result-row">
    <button data-action="${{p:'person',w:'world',e:'event'}[kind]}" data-id="${id}">
    ${kind==='p'?portrait(p):kind==='w'?globe(w):art('world-'+id)}
    <span class="row-text"><strong>${recordName(key)}</strong><small>${detail[kind]}</small></span>
    ${!withBookmark?icon('right',17):''}</button>
    ${withBookmark?bookmark(key):''}
  </div>`;
}
function renderSaved(){
  const records=progress.saved.filter(key=>filter==='all'||key[0]===filter);
  main.innerHTML=`<section class="archive-page">
    ${pageHeading('PERSONAL ARCHIVE','보관함','북마크와 독서 진도, 사건 해결 기록을 이 브라우저에 모아 둡니다.')}
    <div class="progress-cards">${serial.resumeCard()}${dailyGame.resumeCard()}</div>
    ${futurePost.card()}
    ${chips([['all','전체 '+progress.saved.length], ...Object.entries(recordTypes).map(([key,name])=>[key,name+' '+progress.saved.filter(k=>k[0]===key).length])])}
    ${records.length?`<div class="saved-grid">${records.map(k=>entry(k,true)).join('')}</div>`:
      `<div class="empty">${icon('saved',34)}<h2>${progress.saved.length?'이 분류에는 북마크가 없어요':'아직 북마크가 없어요'}</h2>
      <p>다시 보고 싶은 기록에서 북마크 아이콘을 눌러 보세요.</p>
      <a class="secondary" href="#map">세계 탐색하기 ${icon('arrow',17)}</a></div>`}
    <div class="history-title"><h2>탐사 기록</h2>${counter()}</div>
    ${clueList()}
    ${unlocked()?endingLinks():''}
  </section>`;
}
function renderRoute(){
  worldBoard.close();
  storyFilm.stop();
  closeReader();
  starChart.unmount();
  raidGame.unmount();
  const [key,value,id]=location.hash.slice(1).split('/');
  page=!key||key==='raid'||key==='rail'?'raid':Object.hasOwn(navItems,key)?key:'map';
  document.body.classList.toggle('in-raid',page==='raid');
  if(page==='raid'){
    document.body.classList.remove('archive');
    const rail=key==='rail'||/^NX-/i.test(value||'');
    document.title=rail?'NEXUS — 선로 보스전':'NEXUS — 1인칭 패링 액션';
    $('#header').innerHTML='';
    raidGame.mount(rail);window.scrollTo(0,0);
    return;
  }
  filter='all';
  if(page==='people'&&/^[0-5]$/.test(value))filter=value;
  if(page==='people'&&value==='network')filter=value;
  if(page==='saved'&&Object.hasOwn(recordTypes,value))filter=value;
  document.body.classList.toggle('archive',page!=='map');
  document.title='NEXUS — '+(page==='map'?'멀티버스 지도':navItems[page]);
  renderHeader();
  ({map:renderMap,series:serial.render,daily:dailyGame.render,people:renderPeople,timeline:renderTimeline,saved:renderSaved})[page](/^(?:[0-9]|1[0-7])$/.test(id)?Number(id):0);
  const chips=$('.filters'), active=$('.filters [aria-pressed="true"]');
  if(chips && active)chips.scrollLeft=active.offsetLeft-chips.clientWidth/2;
  window.scrollTo(0,0);
  if(page==='series'&&value==='episode'&&/^[0-8]$/.test(id)){
    const part=location.hash.split('/')[3];
    history.replaceState(null,'','#series');
    openReader('episode',Number(id));
    if(/^[01]$/.test(part))chronicleUI.seek(Number(part));
  }
}
function navigate(key,category='all'){
  const hash='#'+key+(category==='all'?'':'/'+category);
  if(reader.open && history.state?.reader){
    closeReader(false);
    history.replaceState(null,'',hash);
    renderRoute();
    return;
  }
  if(location.hash!==hash) location.hash=hash;
  else renderRoute();
}

// Two rows of three clusters. Members of a world share a border color.
// The same graph supplies the lines, the focus list, and the story links.
function networkView(){
  const positions=[
    [42,11],[59,21],[42,37], [10,36],[10,10],[26,21], [90,10],[90,36],[74,22],
    [57,58],[58,83],[41,73], [10,61],[24,83],[25,55], [90,83],[75,64],[91,56]
  ];
  const paths=lore.bonds.map(([a,b])=>{
    const [x1,y1]=positions[a], [x2,y2]=positions[b];
    const bridge=people[a].world!==people[b].world;
    const mx=(x1+x2)/2, my=(y1+y2)/2;
    const offset=bridge?5:0;
    const cx=(a===17&&b===6)?72:mx+(y2-y1)*offset/40;
    const d=`M ${x1} ${y1} Q ${cx} ${my-(x2-x1)*offset/40} ${x2} ${y2}`;
    return `<path class="${bridge?'bridge':''}" data-source="${a}" data-target="${b}" d="${d}"/>`;
  }).join('');
  return `<div class="network-layout">
    <div class="relation-chart" role="group" aria-label="인물 18명의 연결 관계">
      <svg class="edges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${paths}</svg>
      ${people.map((p,i)=>`<button class="vertex" style="left:${positions[i][0]}%;top:${positions[i][1]}%;--hue:${worlds[p.world].color}" data-action="focus" data-id="${i}" aria-label="${p.name}, ${worlds[p.world].name}">
        ${portrait(p)}<span>${p.name}</span></button>`).join('')}
      <div class="key-lines"><span>같은 세계</span><span>다른 세계</span></div>
    </div>
    <aside id="relations" aria-live="polite"></aside>
  </div>
  <div class="history-title"><h2>세계 너머의 이야기</h2><span>외전 9편</span></div>
  <div class="saved-grid encounter-grid">${encounters.map(e=>entry('c'+e.id,true)).join('')}</div>`;
}

function byPerson(id) {
  return encounters.filter(e=>e.a===id||e.b===id);
}
function sideStories(id){
  const stories=byPerson(id);
  if(!stories.length)return '';
  return `<section class="side-stories"><h3 class="section-title">관련 외전</h3>
    ${stories.map(e=>entry('c'+e.id)).join('')}</section>`;
}
function focusPerson(id,scroll=false){
  const p=people[id];
  const related=p.links.map(([i])=>i);
  document.querySelectorAll('.vertex').forEach((btn,i)=>{
    btn.setAttribute('aria-pressed',i===id);
    btn.classList.toggle('connected',related.includes(i));
  });
  document.querySelectorAll('.edges path').forEach(edge=>{
    edge.classList.toggle('highlight',[edge.dataset.source,edge.dataset.target].includes(String(id)));
  });
  const aside=$('#relations');
  aside.innerHTML=`<div class="network-profile appear">
    <button class="who" data-action="person" data-id="${id}">
      ${portrait(p)}<span class="row-text"><small>${worlds[p.world].name}</small><strong>${p.name}</strong><span>${p.role}</span></span>
      <span class="inline-link">상세 보기 ${icon('right',15)}</span>
    </button>
    <h3 class="section-title">연결된 인물 <em>${p.links.length}</em></h3>
    <div class="links">${p.links.map(([i,why])=>`<button data-action="focus" data-id="${i}">
      ${portrait(people[i])}<span class="row-text"><strong>${people[i].name}<em>${worlds[people[i].world].name}</em></strong><small>${why}</small></span>${icon('network',16)}</button>`).join('')}
    </div>${sideStories(id)}
  </div>`;
  if(scroll && window.innerWidth<=880 && aside.getBoundingClientRect().top>window.innerHeight-170){
    window.scrollBy({top:aside.getBoundingClientRect().top-window.innerHeight+200,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  }
  history.replaceState(null,'','#people/network/'+id);
}
function encounterReader(e){
  return `<div class="reader-body standalone encounter">
    <span class="eyebrow">CROSSOVER / ${amount(e.id+1)}</span><h2 id="dialog-title">${e.title}</h2>
    <div class="pair">
      ${[people[e.a],people[e.b]].map(p=>`<button data-action="person" data-id="${p.id}">
        ${portrait(p)}<strong>${p.name}</strong><small>${worlds[p.world].name}</small>
      </button>`).join(icon('link',20))}
    </div>
    <div class="prose">${e.paragraphs.map(line=>`<p>${line}</p>`).join('')}</div>
    <div class="text-actions"><button data-action="network" data-id="${e.a}" class="inline-link">${icon('network',18)} 관계도 보기</button>
      <button class="inline-link" data-action="encounter" data-id="${(e.id+1)%encounters.length}">${e.id+1===encounters.length?'첫 외전':'다음 외전'} ${icon('right',15)}</button>
    </div>
  </div>`;
}
function originReader(w){
  const [material,origin,now]=lore.origins[w.id];
  return `<details class="origin"><summary>${icon('globe',18)} 세계의 기원 <small>${material}의 지구</small>${icon('right',16)}</summary>
    <div class="prose"><h3>${w.rule}</h3><p>${lore.prologue}</p><p>${origin}</p><p>${now}</p></div>
  </details>`;
}

// The reader keeps a history of chapters, cast profiles, search and clues.
// Returning to a chapter restores the same paragraph and keyboard focus.
function storyBlock(title,lines){
  return `<div class="prose"><h3>${title}</h3>${lines.map(text=>`<p>${text}</p>`).join('')}</div>`;
}
function cluePanel(w) {
  return `<div class="clue-box" id="clue">
    <div class="clue-tag">${icon('shard',18)} 시간의 단서 <span>23:59:${w.second}</span></div>
    <h3>${w.item}</h3>
    ${found(w.id)?`<p>${w.clue}</p><div class="acquired">${icon('check',17)} 단서 수집 완료 ${counter()}</div>`:
      `<button class="primary" data-action="collect" data-id="${w.id}">단서 수집하기 ${icon('plus',18)}</button>`}
  </div>`;
}
function nextLinks(w) {
  if(!found(w.id))return '';
  const next=worlds.slice(w.next).concat(worlds.slice(0,w.next)).find(n=>!found(n.id));
  return `<div class="reader-actions">
    <button class="secondary" data-action="mission">탐사 기록</button>
    ${next?`<button class="primary" data-action="world" data-id="${next.id}">${next.name} 탐험 ${icon('arrow',19)}</button>`:
      `<button class="primary" data-action="finale">마지막 1초 열기 ${icon('arrow',19)}</button>`}
  </div>`;
}
function worldReader(w){
  return `<div class="hero-art">${art('world-'+w.id,w.place)}
    <div>${code(w)}<h2 id="dialog-title">${w.name}</h2></div></div>
    <div class="reader-body">
      <div class="facts">${stateLabel(w)} <span>${icon('pin',16)}${w.place}</span><span>${icon('book',16)}${w.genre}</span></div>
      <div data-rq-world="${w.id}">${worldBoard.signal(w.id)}</div>
      ${storyBlock(w.title,w.paragraphs)}
      <div id="discovery">${cluePanel(w)}${nextLinks(w)}</div>
      ${originReader(w)}
      ${serial.link(w.id)}
      ${cast(w)}
      <div class="text-actions"><button class="inline-link" data-action="locate" data-id="${w.id}">${icon('map',17)} 지도에서 보기</button>
        <button class="inline-link" data-action="event" data-id="${w.id}">관련 사건 ${icon('right',15)}</button></div>
    </div>`;
}
function personReader(p){
  const w=worlds[p.world];
  return `<div class="profile" style="--hue:${w.color}">
    <div class="profile-head">
      ${portrait(p)}
      <div>${code(w)}<h2 id="dialog-title">${p.name}</h2><p>${p.role}</p>
        <button class="inline-link" data-action="world" data-id="${w.id}">${globe(w)} ${w.name} ${icon('right',14)}</button>
      </div>
    </div>
    <div class="reader-body">
      <blockquote>“${p.quote}”</blockquote>
      <div class="prose"><h3>${icon('sparkle',18)} ${p.power}</h3><p>${p.bio}</p></div>
      <div class="cast-head"><h3 class="section-title">연결된 인물</h3><button class="inline-link" data-action="network" data-id="${p.id}">${icon('network',16)} 관계도 보기</button></div>
      <div class="links">${p.links.map(([id,why])=>`<button data-action="person" data-id="${id}">
        ${portrait(people[id])}<span class="row-text"><strong>${people[id].name} <em>${worlds[people[id].world].name}</em></strong><small>${why}</small></span>${icon('right',17)}
      </button>`).join('')}</div>
      ${sideStories(p.id)}
      ${serial.link(w.id)}
      <button class="secondary wide" data-action="event" data-id="${w.id}">${icon('timeline',18)} 관련 사건 보기</button>
    </div></div>`;
}
function eventReader(w){
  const [witness,text]=lore.witnesses[w.id];
  const p=people[witness];
  return `<div class="hero-art event-art">${art('world-'+w.id)}
    <div><span class="eyebrow">2149.12.31 &nbsp; 23:59:${w.second}</span><h2 id="dialog-title">${w.event}</h2></div></div>
    <div class="reader-body">
      <button data-action="world" data-id="${w.id}" class="event-place">${globe(w)}${w.name} · ${w.place}${icon('right',16)}</button>
      <div class="prose"><p>${w.synopsis}</p></div>
      <div class="witness" style="--hue:${w.color}">
        <span class="eyebrow">목격자 증언</span>
        <p>“${text}”</p>
        <button data-action="person" data-id="${p.id}">${portrait(p)}<strong>${p.name}</strong>${p.role} ${icon('right',15)}</button>
      </div>
      ${found(w.id)?cluePanel(w):''}
      <button class="primary wide" data-action="world" data-id="${w.id}">${found(w.id)?'세계 이야기 다시 읽기':'세계에서 단서 찾기'} ${icon('arrow',18)}</button>
      <div class="text-actions">
        ${w.id>0?`<button data-action="event" data-id="${w.id-1}" class="inline-link">${icon('left',15)} 이전 사건</button>`:'<span></span>'}
        ${w.id<5?`<button data-action="event" data-id="${w.id+1}" class="inline-link">다음 사건 ${icon('right',15)}</button>`:`<button data-action="${unlocked()?'finale':'mission'}" class="inline-link">마지막 1초 ${icon('right',15)}</button>`}
      </div>
    </div>`;
}
function clueList(){
  return `<div class="clues">${worlds.map(w=>`<button class="clue-row ${found(w.id)?'known':''}" data-action="world" data-id="${w.id}">
    ${globe(w)}
    <span class="row-text"><small>23:59:${w.second} · ${w.name}</small><strong>${found(w.id)?w.item:'단서 찾기'}</strong></span>
    ${icon(found(w.id)?'check':'right',17)}</button>`).join('')}</div>`;
}
function endingLinks(){
  return `<div class="unlocked"><button class="primary wide" data-action="finale">${progress.seen.length?'마지막 선택 다시 하기':'마지막 1초 열기'} ${icon('arrow',18)}</button>
    ${progress.seen.length?`<h3 class="section-title">발견한 결말 · ${progress.seen.length} / 2</h3>`:''}
    ${progress.seen.map(id=>`<button class="ending-link" data-action="ending" data-id="${id}">${art(endings[id].art)}${endings[id].title} ${icon('right',16)}</button>`).join('')}
    ${afterwordLink()}
  </div>`;
}
function afterwordLink(){
  if(!progress.seen.length)return '';
  if(progress.seen.length===1)return `<div class="locked">${icon('lock',16)} 두 결말을 모두 읽으면 쿠키 장면이 열립니다.</div>`;
  return `<button class="afterword-link" data-action="afterword">
    ${icon('sparkle',23)} <span class="row-text"><small>쿠키 장면</small><strong>${lore.afterword.title}</strong></span>${icon('arrow',19)}
  </button>`;
}
function afterwordReader(){
  return `<div class="reader-body standalone afterword">
    <span class="eyebrow">POST-CREDITS &nbsp; / &nbsp; 04:00:00</span>
    <h2 id="dialog-title">${lore.afterword.title}</h2>
    <div class="prose">${lore.afterword.lines.map(line=>`<p>${line}</p>`).join('')}</div>
    ${serial.link(0)}
    <button class="primary wide" data-action="series">새벽선 시리즈 보기 ${icon('arrow',18)}</button>
    <h3 class="section-title">이어지는 외전</h3>${entry('c1')}
    <button class="secondary wide" data-action="locate" data-id="0">${icon('map',18)} 네오 서울로 돌아가기</button>
  </div>`;
}
function missionReader(){
  return `<div class="reader-body standalone">
    <div class="eyebrow">${icon('shard')} STORY 01</div><h2 id="dialog-title">사라진 7초</h2>
    <p class="intro">한 해의 마지막 밤, 여섯 지구에서 동시에 7초가 사라졌습니다. 세계마다 남아 있는 단서를 모아 마지막 1초에 무슨 일이 있었는지 밝혀내세요.</p>
    <div class="history-title"><h3 class="section-title">수집한 단서</h3>${counter()}</div>
    ${clueList()}
    ${unlocked()?endingLinks():`<div class="locked">${icon('lock',19)} 단서 ${6-progress.found.length}개를 더 모으면 0번 승강장이 열립니다.</div>`}
  </div>`;
}
function finaleReader(){
  return `<div class="hero-art">${art('station','별들 사이에 멈춰 선 열차')}<div><span class="eyebrow">23:59:59 &nbsp; / &nbsp; THE LAST SECOND</span><h2 id="dialog-title">0번 승강장</h2></div></div>
  <div class="reader-body">
    ${storyBlock('일곱 번째 초',[
      '여섯 개의 단서가 포개지자 편지의 봉인이 풀렸다. 종이에는 두 줄이 적혀 있었다. “내가 또 잊을까 봐 남겨 둬. 아빠는 우릴 두고 떠난 게 아니야.”',
      '열두 해 전, 여섯 지구가 한 자리에 겹치려 했다. 막차를 몰던 아버지는 선로를 틀어 그 사이에 역을 세웠다. 1초마다 세계 하나씩을 먼저 흘려보내고, 마지막 1초에 혼자 남았다.',
      '그날부터 매년 자정 직전 7초 동안만 두 사람은 만날 수 있었다. 집으로 돌아오면 기억이 사라졌다. 작년의 서윤은 올해의 자신에게 편지를 부치고, 친구들에게는 잃어버릴 여섯 순간을 맡겼다.',
      '“늦었다, 서윤아. 막차 끊기겠네.” 그가 열두 해 만에 처음으로 모자를 벗었다. 이제 세계들은 스스로 궤도를 지킬 수 있다. 서윤의 손에는 두 갈래 열쇠가 있다.'
    ])}
    <div class="choices">${endings.map((e,id)=>`<button data-action="choose" data-id="${id}">
      <span class="row-text"><small>선택 ${id+1} ${progress.seen.includes(id)?' · 읽음':''}</small><strong>${e.action}</strong><span>${e.cost}</span></span>${icon('arrow')}
    </button>`).join('')}</div>
    <small class="hint">선택한 뒤에도 탐사 기록에서 다른 결말을 읽을 수 있어요.</small>
  </div>`;
}
function endingReader(id){
  const e=endings[id];
  return `<div class="hero-art">${art(e.art)}
    <div><span class="eyebrow">ENDING 0${id+1} &nbsp; / &nbsp; 00:00:00</span><h2 id="dialog-title">${e.title}</h2></div></div>
    <div class="reader-body">
    ${storyBlock(e.action,e.paragraphs)}
    <div class="fin">${icon('sparkle',24)}<strong>사라진 7초</strong>발견한 결말 ${progress.seen.length} / 2</div>
    ${afterwordLink()}
    <div class="reader-actions"><button class="secondary" data-action="finale">다시 선택하기</button>
    <button class="primary" data-action="archive">기록 보기 ${icon('arrow',18)}</button></div>
    </div>`;
}
function guideReader(){
  return `<div class="reader-body standalone">
    <div class="eyebrow">NEXUS / FIELD GUIDE</div><h2 id="dialog-title">탐사 안내</h2>
    <p class="intro">${lore.prologue}</p>
    <ol class="guide-list">
      <li>${icon('map')}<div><strong>행성을 골라 보세요</strong><p>이름이나 행성을 누르면 세계 정보가 바뀝니다. 지도를 확대하고 드래그하거나 방향키로 세계를 옮겨 다니세요.</p></div></li>
      <li>${icon('series')}<div><strong>새벽선에 탑승하세요</strong><p>여섯 영웅의 개인편에서 직접 전투에 뛰어드세요. 전용 장비와 스킬을 얻고 9화에서 검표관 베른에게 도전할 수 있어요.</p></div></li>
      <li>${icon('daily')}<div><strong>오늘의 사건을 푸세요</strong><p>매일 자정에 새로운 추리 문제가 도착합니다. 가짜 신호를 찾으면 유실물에 담긴 이야기도 열려요.</p></div></li>
      <li>${icon('people')}<div><strong>인물의 인연을 따라가세요</strong><p>초상화를 누르면 그 인물의 능력과 다른 세계로 이어지는 관계가 나타납니다.</p></div></li>
      <li>${icon('shard')}<div><strong>사라진 7초를 복원하세요</strong><p>각 세계의 이야기를 읽고 단서를 수집하면 마지막 선택이 열립니다. 보관함에서 두 결말을 모두 다시 읽을 수 있어요.</p></div></li>
      <li>${icon('saved')}<div><strong>이 브라우저에 저장됩니다</strong><p>북마크와 발견 기록은 이 기기의 브라우저에 남습니다. 사이트 데이터를 삭제하면 함께 사라집니다.</p></div></li>
    </ol><button class="primary wide" data-action="mission">사라진 7초 ${icon('arrow',18)}</button>
  </div>`;
}
function searchReader(){
  return `<div class="reader-body search">
    <h2 id="dialog-title">통합 검색</h2>
    <label class="search-box">${icon('search',21)}
      <input type="search" autocomplete="off" maxlength="90" spellcheck="false" placeholder="세계, 인물, 사건, 외전, 시리즈 검색" aria-label="세계, 인물, 사건, 외전, 시리즈 검색" id="query">
      <kbd>ESC</kbd>
    </label><div id="matches" aria-live="polite"></div>
  </div>`;
}
function searchFor(q){
  const normalize=text=>text.toLocaleLowerCase().replace(/[\s-]/g,'');
  const contains=text=>normalize(text).includes(normalize(q));
  current().query=q;
  const groups=[
    ['w',worlds.filter(w=>contains(`${w.name} ${w.en} earth-${w.code} 지구${w.code} ${w.genre} ${w.place} ${statuses[w.status]}`))],
    ['p',q?people.filter(p=>contains(`${p.name} ${p.role} ${p.power} ${worlds[p.world].name}`)):[]],
    ['e',q?worlds.filter(w=>contains(`${w.event} ${w.name} ${w.title} ${w.item} 23:59:${w.second}`)):[]],
    ['c',q?encounters.filter(e=>contains(`${e.title} ${people[e.a].name} ${people[e.b].name}`)):[]],
    ['s',q?saga.episodes.filter(e=>contains(`새벽선 ${e.title} ${serial.label(e)} ${e.intro}`)):[]]
  ];
  const mission= q && contains('사라진 7초 단서 0번 승강장 결말');
  const html=groups.map(([kind,items])=>items.length?`<h3>${recordTypes[kind]} <span>${items.length}</span></h3>${items.map(o=>entry(kind+o.id)).join('')}`:'').join('');
  const quick=[
    [mission,'mission','shard','사라진 7초'],
    [q&&contains('새벽선 시리즈 개인편 연합전'),'series','series','새벽선 시리즈'],
    [q&&contains('검표관 베른 빌런'),'vern','people','검표관 베른'],
    [q&&contains('오늘의 사건 추리 퍼즐 가짜 신호 게임'),'daily','daily','오늘의 사건'],
    [q&&contains('새벽 우체국 내일의 나에게 편지'),'mailbox','mail','내일의 나에게'],
    [q&&contains('유실물 수첩 수집'),'album','box','유실물 수첩']
  ].filter(([show])=>show).map(([,action,key,title])=>`<button class="search-mission" data-action="${action}">${icon(key)} ${title} ${icon('right',16)}</button>`).join('');
  $('#matches').innerHTML=(quick+html)||'<div class="empty">검색 결과가 없어요.<br>다른 이름이나 키워드로 검색해 보세요.</div>';
}

function storyVolume(){
  return iconBtn('storySound',nexusMix.muted?'silent':'sound',nexusMix.muted?'게임 소리 켜기':'게임 소리 끄기');
}
function readerScore(id){
  const ambience=$('#ambience');
  if(id!=null)ambience.pause();
  else if(sound&&ambience.paused&&page!=='raid'){
    ambience.play().catch(()=>{sound=false;renderHeader();});
  }
  nexusMix.reader(id);
}
function showReader(restore=false) {
  const {kind,id,scroll,focus,query,matchScroll,originOpen}=current(), w=worlds[id];
  readerScore(kind==='episode'?Math.min(6,id):null);
  const types={
    world:()=>worldReader(w), person:()=>personReader(people[id]),event:()=>eventReader(w),encounter:()=>encounterReader(encounters[id]),
    mission:missionReader,finale:finaleReader,ending:()=>endingReader(id),afterword:afterwordReader,
    search:searchReader,guide:guideReader,
    ...serial.readers(id),...dailyGame.readers(id),...futurePost.readers(id),
    enlarge:()=>`<figure>${art('world-'+w.id,w.place)}<figcaption id="dialog-title">${w.name} · ${w.place}</figcaption></figure>`
  };
  const key={world:'w',person:'p',event:'e',encounter:'c',episode:'s'}[kind];
  reader.className='modal-'+kind;
  reader.innerHTML=`<div class="reader-scroll"><article class="reader-sheet">
    <div class="reader-tools">
      ${stack.length>1?iconBtn('previous','back','이전 기록'):''}<span></span>
      ${kind==='episode'?storyVolume():''}
      ${key?bookmark(key+id,true):''}${iconBtn('close','close','닫기')}
    </div>${types[kind]()}
  </article></div><div class="modal-toast" role="status"></div>`;
  const scrollView=$('.reader-scroll'),toolbar=$('.reader-tools');
  const caption=toolbar.querySelector('span');
  caption.setAttribute('aria-hidden','true');
  caption.textContent=$('#dialog-title').textContent;
  scrollView.addEventListener('scroll',()=>{
    toolbar.classList.toggle('reading',scrollView.scrollTop>65);
  },{passive:true});
  if(!reader.open)reader.showModal();
  if(kind==='search'){
    $('#query').value=query||'';
    searchFor(query||'');
    $('#matches').scrollTop=matchScroll||0;
    $('#query').addEventListener('input',ev=>searchFor(ev.target.value));
  }
  if(originOpen && $('.origin'))$('.origin').open=true;
  const restoreTo=restore && focus!=null?[...reader.querySelectorAll('button,input')][focus]:null;
  const target=restoreTo||$('#query')||reader.querySelector('[data-action="close"]');
  target.focus({preventScroll:true});
  $('.reader-scroll').scrollTop=restore?(scroll||0):0;
  if(kind==='episode')serial.attach(id,scrollView,restore);
  if(kind==='mailbox'||kind==='openMail')futurePost.attach(kind,id);
}
function openReader(kind,id){
  if(kind==='souvenir'&&!dailyGame.owns(id))return;
  if((kind==='ending'||kind==='finale')&&!unlocked())return;
  if(kind==='afterword'&&(!unlocked()||progress.seen.length<2))return;
  if(kind==='ending'&&!progress.seen.includes(id))return;
  if(reader.open){
    serial.savePosition();
    current().scroll=$('.reader-scroll').scrollTop;
    current().matchScroll=$('#matches')?.scrollTop;
    current().originOpen=$('.origin')?.open;
    current().focus=[...reader.querySelectorAll('button,input')].indexOf(document.activeElement);
  }else{
    fromButton=document.activeElement;
    $('#toast').classList.remove('show');
    if(!history.state?.reader)history.pushState({reader:true},'');
  }
  stack.push({kind,id});
  showReader();
}
function previous(){
  if(stack.length<=1){closeReader();return;}
  serial.savePosition();
  stack.pop();showReader(true);
}
function closeReader(moveBack=true){
  if(!reader.open)return;
  serial.savePosition();
  reader.close();
  reader.innerHTML='';
  readerScore(null);
  stack=[];
  if(fromButton?.isConnected)fromButton.focus({preventScroll:true});
  fromButton=null;
  if(moveBack && history.state?.reader)history.back();
}
function refreshProgress(){
  if(page==='map')starChart.markVisited(progress.found);
  if(page==='timeline')renderTimeline();
  if(page==='saved')renderSaved();
  document.querySelectorAll('#main .mission-button').forEach(btn=>btn.outerHTML=missionButton());
}
function collect(id){
  if(!found(id))progress.found.push(id);
  save();
  refreshProgress();
  const w=worlds[id];
  $('#discovery').innerHTML=cluePanel(w)+nextLinks(w);
  const first=$('#discovery .primary');
  first.focus({preventScroll:true});
  $('#discovery').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  if(!persistence)notify('이 브라우저에서는 현재 창에만 기록이 남습니다.');
}
function setFilter(value){
  filter=value;
  if(page==='people'||page==='saved'){
    history.replaceState(null,'','#'+page+(value==='all'?'':'/'+value));
    const position=$('.filters').scrollLeft;
    page==='people'?renderPeople():renderSaved();
    $('.filters').scrollLeft=position;
    $('.filters [aria-pressed=true]').focus({preventScroll:true});
  }
}
async function toggleAudio(){
  const audio=$('#ambience');
  if(audio.paused){
    audio.volume=.25;
    try{await audio.play();sound=true;}catch{notify('배경음을 재생할 수 없어요.');}
  }else{audio.pause();sound=false;}
  renderHeader();
  $('[data-action=sound]').focus({preventScroll:true});
}
async function fullscreen(){
  try{
    if(document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{notify('이 환경에서는 전체 화면을 사용할 수 없어요.');}
}
function selectWorld(id) {
  if(statusFilter!==worlds[id].status)statusFilter=null;
  updateMap(id,true);
  if(window.innerWidth<=880){
    const cta=$('.card-body>.primary').getBoundingClientRect();
    const nav=$('#header nav').getBoundingClientRect();
    if(cta.bottom>nav.top)window.scrollBy({top:cta.bottom-nav.top+25,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  }
}
function changeStatus(id){
  statusFilter=statusFilter===id?null:id;
  const next=(statusFilter===null||worlds[selected].status===statusFilter)?selected:worlds.find(w=>w.status===id).id;
  updateMap(next,true);
}
function choose(id){
  if(!unlocked())return;
  progress.choice=id;
  if(!progress.seen.includes(id))progress.seen.push(id);
  save();
  refreshProgress();
  openReader('ending',id);
}
const actions={
  ...serial.actions,...dailyGame.actions,...futurePost.actions,
  select:selectWorld,status:changeStatus,
  plus:()=>starChart.adjust(.25), minus:()=>starChart.adjust(-.25),reset:()=>starChart.adjust(0),
  bookmark:(_,btn)=>updateBookmark(btn.dataset.key),
  filter:(_,btn)=>setFilter(btn.dataset.filter),
  search:()=>openReader('search'),sound:toggleAudio,fullscreen,
  storySound:()=>nexusMix.toggle(),
  world:id=>openReader('world',id),person:id=>openReader('person',id),event:id=>openReader('event',id),
  encounter:id=>openReader('encounter',id),focus:id=>focusPerson(id,true),
  network:id=>navigate('people','network/'+id),
  enlarge:id=>openReader('enlarge',id),mission:()=>openReader('mission'),guide:()=>openReader('guide'),
  locate:id=>{selected=id;statusFilter=null;navigate('map');},
  cast:id=>navigate('people',String(id)),archive:()=>navigate('saved'),
  collect,finale:()=>openReader('finale'),choose,ending:id=>openReader('ending',id),
  afterword:()=>openReader('afterword'),
  close:()=>closeReader(),previous
};
document.addEventListener('nexusvolume',()=>{
  const b=reader.querySelector('[data-action=storySound]');
  if(b){
    const focus=b===document.activeElement;
    b.outerHTML=storyVolume();
    if(focus)reader.querySelector('[data-action=storySound]').focus({preventScroll:true});
  }
});
document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-action]');
  if(btn && !btn.disabled)actions[btn.dataset.action]?.(Number(btn.dataset.id),btn);
  const link=e.target.closest('a');
  if(link?.classList.contains('skip-link')){
    e.preventDefault();main.focus();
  }else if(link?.hash===location.hash && link.hash){
    e.preventDefault();
    if(link.hash==='#daily')dailyGame.render();
    window.scrollTo(0,0);
  }
});
reader.addEventListener('click',e=>{
  if(e.target===reader)closeReader();
});
reader.addEventListener('cancel',e=>{e.preventDefault();closeReader();});
document.addEventListener('keydown',e=>{
  if(page==='raid')return;
  if(e.isComposing || e.altKey)return;
  if(e.target.tagName==='TEXTAREA')return;
  if((e.key.toLowerCase()==='k' && (e.ctrlKey||e.metaKey))||(e.key==='/' && e.target.tagName!=='INPUT')){
    e.preventDefault();
    if(current()?.kind!=='search')openReader('search');
    $('#query').focus();
    return;
  }
  if(e.ctrlKey||e.metaKey)return;
  if(reader.open){
    if(current().kind==='search' && e.target.id==='query' && ['Enter','ArrowDown'].includes(e.key)){
      e.preventDefault();
      const first=$('#matches button');
      if(e.key==='Enter')first?.click();else first?.focus();
    }
    if(e.key==='Backspace' && e.target.tagName!=='INPUT'){e.preventDefault();previous();}
    return;
  }
  if(page!=='map')return;
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault();
    const order=worlds.filter(w=>statusFilter===null||w.status===statusFilter).map(w=>w.id);
    const delta=e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1;
    selectWorld(order[(order.indexOf(selected)+delta+order.length)%order.length]);
    $('.planet.active').focus({preventScroll:true});
  }else if(e.key==='+'||e.key==='=')starChart.adjust(.25);
  else if(e.key==='-')starChart.adjust(-.25);
  else if(e.key==='0')starChart.adjust(0);
  else if(e.key==='Enter' && (e.target.matches('body,main,.planet.active'))){
    e.preventDefault();openReader('world',selected);
  }else if(e.key==='Escape'){
    statusFilter=null;updateMap(selected);starChart.adjust(0);
  }
});
window.addEventListener('hashchange',renderRoute);
window.addEventListener('popstate',()=>{
  worldBoard.close();
  storyFilm.stop();
  if(reader.open)closeReader(false);
});
if(history.state?.reader)history.replaceState(null,'');
document.addEventListener('fullscreenchange',()=>{if(page!=='raid')renderHeader();});
renderRoute();
