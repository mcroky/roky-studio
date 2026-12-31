(() => {
  'use strict';
  const {tr}=Year;
  const $=sel=>document.querySelector(sel);
  const {esc,icon,btn,add}=Kit;
  const {days,clamp,index}=Year;
  const main=$('#main'), dlg=$('#sheet'), pane=$('#pane'), notice=$('#toast');
  const KEY='haru.daily.2027';
  let real=Year.fresh(),lastRaw=null,writeBlock=false,toastTimer,pending=null,editing='',previous;
  const state={data:real,page:'home',demo:false,cat:-1,deck:0,day:0,now:Year.today(),month:0,filter:'',view:'year',plot:0};
  let mergeSnapshot=null;
  let rewardKeys=[],earned=[],prizeTimeout,staged=null,cardHandle=null;
  function trackAwards(silent=false){
    const list=Growth.progress(state.data,state.now).filter(b=>b.earned);
    const gained=list.filter(b=>!earned.includes(b.i));
    const available=Trail.rewards(state.data,state.now);
    const gift=available.find(item=>!rewardKeys.includes(item.key));
    rewardKeys=available.map(item=>item.key);
    if(!silent&&gift){
      $('#prize').innerHTML=Trail.notice(gift);
      $('#prize').hidden=false;
      clearTimeout(prizeTimeout);
      prizeTimeout=setTimeout(()=>$('#prize').hidden=true,5500);
    }else if(!silent&&gained.length){
      const b=gained.at(-1);
      const label=`<span><small>${tr('새 배지를 받았어요')}</small><strong>`+b.name+(gained.length>1?` ${tr('외')} `+(gained.length-1)+tr('개'):'')+'</strong></span>';
      $('#prize').innerHTML=btn('badge',Growth.patch(b.i)+label,'',b.i)+Kit.ib('hide-prize','close',tr('배지 알림 닫기'));
      $('#prize').hidden=false;
      clearTimeout(prizeTimeout);
      prizeTimeout=setTimeout(()=>$('#prize').hidden=true,4100);
    }
    const giftLink=$('#prize [data-act=trail]');
    if(silent||giftLink&&!available.some(item=>item.id===giftLink.dataset.v))$('#prize').hidden=true;
    earned=list.map(b=>b.i);
  }
  function warn(text){
    $('#warning').hidden=!text;
    $('#warning').textContent=text;
  }
  function load(){
    mergeSnapshot=null;
    try{
      lastRaw=localStorage.getItem(KEY);
      real=lastRaw?Records.parse(lastRaw):Year.fresh();
      writeBlock=false;warn('');
    }catch{
      writeBlock=true;
      warn(tr('이 브라우저에서 기록을 읽을 수 없어요. 변경 사항은 현재 창에서만 유지됩니다.'));
    }
    if(!state.demo)state.data=real;
  }
  function save(){
    trackAwards();
    if(state.demo)return;
    mergeSnapshot=null;
    real=state.data;
    real.updated=new Date().toISOString();
    if(writeBlock)return;
    try{
      if(localStorage.getItem(KEY)!==lastRaw){
        writeBlock=true;
        warn(tr('다른 창의 변경 사항이 있어 자동 저장을 중지했어요. 새로고침하면 최근 저장 상태로 돌아갑니다.'));
        return;
      }
      const next=JSON.stringify(real);
      localStorage.setItem(KEY,next);
      lastRaw=next;
    }catch{
      writeBlock=true;
      warn(tr('기기에 저장할 수 없어요. 현재 창을 닫으면 새 기록이 사라집니다.'));
    }
  }
  function toast(text,undo){
    clearTimeout(toastTimer);
    if(dlg.open)dlg.append(notice);else document.body.append(notice);
    notice.textContent=text;
    if(undo){
      const reverse=document.createElement('button');
      reverse.textContent=tr('되돌리기');
      reverse.onclick=()=>{notice.hidden=true;undo();};
      notice.append(reverse);
    }
    notice.hidden=false;
    toastTimer=setTimeout(()=>notice.hidden=true,undo?5500:2500);
  }
  function resetDate(){
    state.now=state.demo?74:Year.today();
    state.day=clamp(state.now);state.monthAnchor=null;
    state.month=days[state.day].m;
    state.plot=state.month;state.view='year';
  }
  function draw(focusSelector){
    Records.applyTheme(state);
    if(!state.data.goals.some(g=>g.id===state.filter))state.filter='';
    document.title=(state.page==='home'?tr('2027 새해 목표와 365일 챌린지'):Views.routes[state.page])+` ${tr('· 하루한칸')}`;
    for(const a of document.querySelectorAll('nav a')){
      if(a.hash==='#'+state.page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    }
    $('#mode').innerHTML=state.demo?`<div>${tr('체험 중 · 2027년 3월 16일')} <span>${tr('실제 기록과 분리돼요')}</span>${btn('exit',`${tr('체험 끝내기')} `+icon('close'),'')}</div>`:'';
    const now=new Date();
    $('#header-context').innerHTML=state.data.goals.length?add():icon('calendar')+
      '<time>'+now.getFullYear()+'. '+Year.pad(now.getMonth()+1)+'. '+Year.pad(now.getDate())+'. '+(Year.lang==='zh'?'星期':'')+Year.weekdays[now.getDay()]+(['en','zh'].includes(Year.lang)?'':tr('요일'))+'</time>';
    Pocket.apply(state,main);
    main.innerHTML=Views.render(state);
    drafts.decorate();
    const selected=$('.agenda-row[aria-pressed=true]');
    if(selected){
      const list=selected.parentElement;
      list.scrollTop=selected.getBoundingClientRect().top-list.getBoundingClientRect().top-list.clientHeight/3;
    }
    $('#focusbar').innerHTML=Practice.timerBar(state);
    if(focusSelector)$(focusSelector)?.focus({preventScroll:true});
  }
  function modal(label,html,wide=false){
    cardHandle?.clear();cardHandle=null;
    notice.hidden=true;
    $('#prize').hidden=true;
    $('#dialog-title').textContent=label;
    pane.innerHTML=html;
    drafts.mount();
    dlg.classList.toggle('broad',wide);
    if(!dlg.open){
      previous=document.activeElement;
      dlg.showModal();
    }
    $('[data-act="close"]').focus({preventScroll:true});
    pane.scrollTop=0;session.sync();
  }
  function close(){
    if(dlg.open){
      cardHandle?.clear();cardHandle=null;staged=null;merge.clear();
      dlg.close();pane.replaceChildren();pending=null;session.sync();
      previous?.focus?.({preventScroll:true});
    }
  }
  function confirm(label,desc,yes,fn,danger=false){
    pending=fn;
    modal(label,`<p class="confirm-text">${esc(desc)}</p><div class="row-buttons">${btn('close',tr('취소'),'secondary')}${btn('confirm',yes,danger?'destructive':'primary')}</div>`);
  }
  function showPage(){
    close();
    const a=location.hash.slice(1);
    const joining=a.startsWith('join/');
    const shortcut=['quick','focus','reflect'].includes(a);
    if(shortcut)setDay(state.now);
    if(joining||shortcut)history.replaceState(null,'',location.pathname+location.search+'#home');
    state.page=Object.hasOwn(Views.routes,a)?a:'home';
    draw();window.scrollTo(0,0);
    if(joining)invites.receive('#'+a);
    if(a==='quick')quick.open(state.day);
    if(a==='reflect'){
      if(state.now>=0&&state.now<365)practice.action('note',String(state.day));
      else if(state.now>=365)practice.action('journal','');
      else toast(tr('1월 1일부터 첫 실천을 기록할 수 있어요.'));
    }
    if(a==='focus'){
      if(state.data.timer||days[state.now]&&Year.on(state.data.goals,state.now).some(g=>Year.isMinute(g.unit)))practice.action('timer','');
      else if(state.now>=365)toast(tr('지난 한 해의 기록을 돌아보세요.'));
      else modal(tr('집중 타이머'),Kit.empty('timer',tr('오늘 실천할 분 단위 목표가 없어요.'),tr('시간을 정하고 싶은 목표는 단위를 ‘분’으로 지정해 주세요.'),btn('add-timed',icon('plus')+tr('분 단위 목표 만들기'),'primary')));
    }
  }
  function go(hash){
    if(location.hash==='#'+hash)showPage();
    else location.hash=hash;
  }
  function setDay(i){state.monthAnchor=null;state.day=clamp(i);state.month=days[state.day].m;state.taskFilter=state.pocket.pending?'left':'all';}
  function form(g,edit=false){
    editing=edit?g.id:'';
    modal(edit?tr('목표 수정'):tr('새 목표 만들기'),Views.goalForm(g,edit));
    planPreview();
    if(!g.title&&innerWidth>670)$('#goal-name').focus({preventScroll:true});
  }
  function updatePreset(){
    const week=new FormData($('#goal-form')).getAll('week').sort().join('');
    pane.querySelectorAll('[data-act="preset"]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.v===week)));
    planPreview();
  }
  function planPreview(){
    const form=$('#goal-form');
    if(!form)return;
    const x=new FormData(form),start=index(x.get('start')),end=index(x.get('end')),week=x.getAll('week').join('');
    Counter.choices(form);
    const duration=end-start+1;
    for(const b of pane.querySelectorAll('[data-act="duration"]')){
      const n=+b.dataset.v;
      b.disabled=n<365&&(start<0||start+n>365);
      b.setAttribute('aria-pressed',String(n===365?end===364:end<364&&duration===n));
    }
    const goal={start,end,week,breaks:editing?find(editing)?.breaks:[],rest:editing?find(editing)?.rest:[],moves:editing?find(editing)?.moves:[]};
    const count=start>=0&&end>=start?days.filter(d=>Year.scheduled(goal,d.i)).length:0;
    const unit=x.get('unit').trim(),total=+x.get('amount')*count;
    $('.plan-hint').textContent=count?
      `${tr('총')} `+count+tr('회 실천')+(unit&&total>0&&Number.isSafeInteger(total)?' · '+Year.value(total)+unit+` ${tr('목표')}`:''):tr('실천할 날짜를 선택해 주세요.');
  }
  const find=id=>state.data.goals.find(g=>g.id===id);
  function sortGoals(g,dir){
    const list=state.data.goals;
    const at=list.indexOf(g);
    let target=at+dir;
    while(list[target]?.archived!=null)target+=dir;
    if(at===-1||!list[target])return;
    [list[target],list[at]]=[list[at],list[target]];
    const y=pane.scrollTop;
    save();draw();modal(tr('목표 순서 변경'),Views.arrange(state));
    pane.scrollTop=y;
    const action=dir>0?'lower':'raise';
    const btn=pane.querySelector('[data-act="'+action+'"][data-v="'+g.id+'"]');
    (btn.disabled?btn.parentElement.querySelector('button:enabled'):btn)?.focus({preventScroll:true});
    btn.scrollIntoView({block:'nearest'});
  }
  function submitGoal(form){
    const fd=new FormData(form),v=Object.fromEntries(fd);
    const g={...(editing?find(editing):Year.create()),start:index(v.start),end:index(v.end),week:fd.getAll('week').sort().join(''),
      amount:+v.amount,cat:+v.cat};
    for(const field of ['cue','title','unit','first','why','time'])g[field]=v[field].trim();
    if(editing&&g.unit!==find(editing).unit)delete g.increment;
    if(editing&&g.moves.some(([,i])=>g.week.includes(days[i].w)!==find(editing).week.includes(days[i].w)))
      throw Error(tr('옮긴 날짜의 요일은 변경할 수 없어요. 달력에서 원래 일정으로 돌린 후 바꿔 주세요.'));
    g.rest=g.rest.filter(i=>Year.plannedDay(g,i));
    Year.validateGoal(g);
    if(editing&&state.data.timer?.id===editing&&(!Year.scheduled(g,state.data.timer.i)||!Year.isMinute(g.unit)))throw Error(tr('진행 중인 타이머를 마친 다음 날짜나 단위를 바꿔 주세요.'));
    if(editing&&g.first!==find(editing).first)g.ready=false;
    const goals=state.data.goals;
    if(editing)goals[goals.findIndex(x=>x.id===g.id)]=g;
    else goals.push(g);
    save();close();
    if(editing){draw();toast(tr('목표를 수정했어요.'));}
    else{
      const next=days.find(d=>d.i>=state.now&&Year.scheduled(g,d.i))||days.find(d=>Year.scheduled(g,d.i));
      state.filter='';
      setDay(next.i);go('home');
      toast(state.now<0?`${tr('첫 실천일은')} `+next.name+tr('이에요.'):tr('새 목표를 등록했어요.'));
    }
  }
  function addGoals(goals){
    if(!goals.length)return;
    goals.forEach(Year.validateGoal);
    state.data.goals.push(...goals);
    const next=days.find(d=>d.i>=state.now&&Year.on(goals,d.i).length)||days.find(d=>Year.on(goals,d.i).length);
    save();close();state.filter='';setDay(next.i);go('home');
    toast(goals.length+tr('개 목표를 추가했어요.'));
  }
  function setMode(demo){
    close();
    notice.hidden=true;
    drafts.leaveDemo();
    state.demo=demo;
    state.data=demo?Year.sample():real;
    if(demo){state.data.theme=real.theme;state.data.appearance=real.appearance;}
    state.filter='';state.cat=-1;state.query='';state.savedOnly=false;Pocket.init(state);
    resetDate();
    trackAwards(true);
    go('home');
  }
  function logAmount(g,i,n,viaButton=false){
    const previous=Year.amount(g,i),collection=state.data;
    const fromWeek=viaButton==='week'||!!(dlg.open&&$('#amount-form')&&$('#amount-form').dataset.fromWeek);
    Year.mark(g,i,n,state.now);
    save();close();
    if(fromWeek)draw('[data-act="week-log"][data-v="'+g.id+':'+i+'"]');
    else if(viaButton==='step')draw('[data-act="count-add"][data-v="'+g.id+':'+i+'"]');
    else if(viaButton)draw('[data-act="toggle"][data-v="'+g.id+':'+i+'"]');
    else draw();
    const complete=Year.done(g,i);
    if(viaButton&&complete)document.activeElement?.classList.add('just');
    const all=Year.tally(state.data.goals,i).all;
    const msg=viaButton==='step'?I18n.format('{0} 추가 · 총 {1}',Year.value(n-previous)+g.unit,Year.value(n)+g.unit):complete?(all?tr('이날의 목표를 모두 채웠어요!'):tr('한 칸 채웠어요!')):n?Year.value(n)+g.unit+` ${tr('기록했어요.')}`:tr('실천 표시를 취소했어요.');
    toast((fromWeek&&i!==state.now?Year.dateText(days[i].m,days[i].d)+' · ':'')+msg,previous===n?null:()=>{
      if(state.data!==collection||find(g.id)!==g||Year.amount(g,i)!==n||i>state.now){
        toast(tr('이후 변경된 기록이 있어 되돌릴 수 없어요.'));return;
      }
      Year.mark(g,i,previous,state.now);save();draw();toast(tr('이전 기록으로 돌렸어요.'));
    });
  }
  function toggle(g,i){
    const complete=!Year.done(g,i);
    logAmount(g,i,complete?g.amount:0,true);
  }
  function settings(){
    staged=null;
    modal(tr('설정과 데이터'),Records.settings(state,writeBlock,!!mergeSnapshot));
  }
  function styleChoice(field,v){
    const pos=pane.scrollTop;
    state.data[field]=v;save();draw();settings();pane.scrollTop=pos;
    const key=field==='theme'?v==='auto'?'#automatic':'[data-act="theme"][data-v="'+v+'"]':'[data-act="appearance"][data-v="'+v+'"]';
    $(key)?.focus({preventScroll:true});
  }
  async function stage(file){
    if(!file||state.demo)return;
    const input=$('#json-file');
    try{
      if(file.size>10*1024*1024)throw Error(tr('10MB 이하의 백업만 불러올 수 있어요.'));
      const next=Records.parse(await file.text());
      if(input!==$('#json-file'))return;
      staged=next;
      if(input.dataset.mode==='merge')previewMerge();
      else modal(tr('백업 복원'),Records.restoreUI(real,next));
    }catch(err){if(input===$('#json-file')){error(err);input.value='';}}
  }
  function previewMerge(){
    if(!staged||state.demo)return;
    if(writeBlock)throw Error(tr('저장할 수 없는 상태예요. 먼저 현재 기록을 백업해 주세요.'));
    merge.open(real,staged);
  }
  function undoMerge(){
    if(!mergeSnapshot||state.demo)return;
    try{replaceData(mergeSnapshot,tr('합치기 전으로 돌렸어요.'));}catch(err){error(err);}
  }
  function replaceData(next,msg,merging=false){
    if(state.demo||!next)return;
    if(localStorage.getItem(KEY)!==lastRaw)throw Error(tr('다른 창에서 데이터가 변경됐어요. 새로고침 후 다시 시도해 주세요.'));
    next.updated=new Date().toISOString();
    const raw=JSON.stringify(next);
    localStorage.setItem(KEY,raw);
    mergeSnapshot=merging?real:null;
    lastRaw=raw;writeBlock=false;warn('');
    state.data=real=next;
    close();state.filter='';resetDate();trackAwards(true);go('home');toast(msg,merging?undoMerge:null);
  }
  function handle(button){
    const {act,v=''}=button.dataset;
    const [id,date]=v.split(':'),g=find(id);
    switch(act){
      case 'close':close();break;
      case 'confirm':{const run=pending;close();run?.();break;}
      case 'settings':settings();break;
      case 'draft-discard':case 'draft-cancel':case 'draft-confirm':drafts.discard(button,act);break;
      case 'pocket':modal(tr('홈 맞춤 설정'),Pocket.editor(state));break;
      case 'timer-wake':case 'timer-size':session.toggle(act);break;
      case 'target-choice':Counter.target($('#goal-form'),v);planPreview();break;
      case 'install':case 'install-now':case 'phone-os':case 'install-file':case 'copy-app-url':phone.action(act,v);break;
      case 'appearance':styleChoice('appearance',v);break;
      case 'theme':styleChoice('theme',v);break;
      case 'backup':Records.backup(real);break;
      case 'restore-file':case 'merge-file':{
        const input=$('#json-file');input.value='';input.dataset.mode=act==='merge-file'?'merge':'replace';
        input.click();break;
      }
      case 'merge-preview':previewMerge();break;
      case 'merge-all':case 'merge-more':merge.action(act,v);break;
      case 'merge-undo':undoMerge();break;
      case 'apply-file':replaceData(staged,tr('백업을 복원했어요.'));break;
      case 'reset-all':
        confirm(tr('모든 기록을 지울까요?'),tr('이 브라우저의 목표, 실천, 타이머, 회고, 임시글과 설정을 모두 삭제합니다. 필요한 경우 먼저 백업을 받아 두세요.'),tr('모두 삭제'),()=>{replaceData(Year.fresh(),tr('모든 기록을 지웠어요.'));Pocket.clear(state);drafts.reset();draw();},true);break;
      case 'csv':Records.download(new Blob([Records.csv(real)],{type:'text/csv;charset=utf-8'}),tr('하루한칸-2027.csv'));break;
      case 'schedule':modal(tr('달력 앱에 추가'),Records.calendarForm(g,state));break;
      case 'print':modal(tr('인쇄용 플래너'),Paper.choose(state,g));break;
      case 'card':
        modal(tr('공유 카드'),Cards.editor(state,g),true);
        cardHandle=Cards.bind(state,g,error,toast);break;
      case 'help':modal(tr('이용 안내'),Views.help());break;
      case 'updates':case 'support':case 'copy-account':Studio.action(act,modal,toast);break;
      case 'demo':setMode(true);break;
      case 'exit':setMode(false);break;
      case 'add-timed':form(Year.create({unit:tr('분'),amount:25},state.now));break;
      case 'add':form(Year.create({},state.now));break;
      case 'add-date':form(Year.create({},+v));break;
      case 'quick':case 'quick-fill':case 'quick-reset':case 'quick-delta':case 'quick-toggle':quick.action(act,v,button);break;
      case 'routine':case 'routine-cat':case 'routine-level':case 'routine-week':case 'routine-day':case 'routine-back':routine.action(act,v,button);break;
      case 'like':case 'only-saved':case 'clear-filters':case 'pack':library.action(act,v,button);break;
      case 'task-filter':state.taskFilter=v;draw('[data-act="task-filter"][data-v="'+v+'"]');break;
      case 'task-order':state.byTime=!state.byTime;Pocket.store(state,{time:state.byTime});draw('[data-act="task-order"]');break;
      case 'clear-time':$('#goal-time').value='';$('#goal-time').focus();break;
      case 'move-open':case 'move-pick':case 'move-month':case 'move-suggest':case 'move-jump':moves.action(act,v);break;
      case 'rest-days':agenda.open(v||state.filter);break;
      case 'agenda-mode':state.calendarMode=v;Pocket.store(state,{list:v==='list'});draw('[data-act="agenda-mode"][data-v="'+v+'"]');break;
      case 'template':form(Year.create(Year.templates[+v],state.now));break;
      case 'shuffle':
        state.deck=(state.deck+1)%8;draw('[data-act="shuffle"]');break;
      case 'duration':
        $('#end').value=days[+v===365?364:clamp(index($('#start').value)+(+v)-1)].iso;planPreview();break;
      case 'edit':form(g,true);break;
      case 'duplicate':form(Year.duplicate(g,state.now));break;
      case 'arrange':modal(tr('목표 순서 변경'),Views.arrange(state));break;
      case 'raise':sortGoals(g,-1);break;
      case 'lower':sortGoals(g,1);break;
      case 'trail':case 'reward-edit':case 'reward-claim':case 'reward-delete':trail.action(act,g,+date||0);break;
      case 'detail':modal(tr('목표 상세'),Views.detail(g,state.now));break;
      case 'preset':
        for(const input of pane.querySelectorAll('[name="week"]'))input.checked=v.includes(input.value);
        updatePreset();break;
      case 'archive':
        confirm(tr('목표를 보관할까요?'),tr('오늘까지의 기록은 남기고 내일부터 실천 목록에서 뺍니다. 나의 목표에서 다시 시작할 수 있어요.'),tr('보관하기'),()=>{
          g.archived=Math.min(364,state.now);save();draw();toast(tr('목표를 보관했어요.'));
        });break;
      case 'restore':
        if(!Year.resume(g,state.now)){form(Year.duplicate(g,state.now));break;}
        save();close();draw();toast(tr('목표를 다시 시작했어요.'));break;
      case 'delete':
        if(state.data.timer?.id===id){toast(tr('먼저 진행 중인 타이머를 종료해 주세요.'));return;}
        confirm(tr('목표를 삭제할까요?'),g.title+` ${tr('목표와 모든 실천 기록이 사라져요. 되돌릴 수 없습니다.')}`,tr('삭제'),()=>{
          state.data.goals=state.data.goals.filter(other=>other.id!==id);
          save();draw();toast(tr('목표를 삭제했어요.'));
        },true);break;
      case 'cat':
        state.cat=+v;draw('[data-act="cat"][data-v="'+v+'"]');break;
      case 'today':setDay(state.now);draw('[data-act="today"]');break;
      case 'months':modal(tr('날짜와 월 선택'),Views.chooseMonth(state));break;
      case 'goto':dates.go(+v);break;
      case 'jump-month':dates.month(+v,'[data-act="months"]');break;
      case 'shift':setDay(state.day+(+v));draw('[data-act="shift"][data-v="'+v+'"]');break;
      case 'day':
      case 'calday':
        setDay(+v);draw('[data-act="'+act+'"][data-v="'+v+'"]');
        if(act==='calday'&&innerWidth<=960&&$('.day-tasks').getBoundingClientRect().top>innerHeight-275)
          $('.day-tasks').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
        break;
      case 'month':dates.month(state.month+(+v),'[data-act="month"][data-v="'+v+'"]');break;
      case 'count-add':
      case 'toggle':
        if(Counter.running(state,g,+date))practice.action('timer','',NaN,button);
        else if(act==='count-add')logAmount(g,+date,Year.amount(g,+date)+Counter.delta(g),'step');
        else toggle(g,+date);
        break;
      case 'week-log':
        if(Counter.running(state,g,+date)){practice.action('timer','',NaN,button);break;}
        if(g.unit){
          practice.action('quantity',id,+date,button);
          $('#amount-form').dataset.fromWeek='true';
        }else logAmount(g,+date,Year.done(g,+date)?0:g.amount,'week');
        break;
      case 'go-month':
        setDay(Year.months[+v][0].i);go('calendar');break;
      case 'growth-tab':
        state.view=v;draw('[data-act="growth-tab"][data-v="'+v+'"]');break;
      case 'achievements':
        state.view='badges';go('growth');break;
      case 'plot':
        state.plot=+v;draw('[data-act="plot"][data-v="'+v+'"]');break;
      case 'recap-month':
        state.plot=+v;draw('[data-act="recap-month"][data-v="'+v+'"]');break;
      case 'recap-note':recap.open(+v);break;
      case 'remove-month':recap.remove(+v);break;
      case 'recap-day':setDay(+v);go('calendar');break;
      case 'invite':case 'join':case 'edit-invite':case 'copy-invite':case 'png-invite':case 'send-invite':invites.action(act,g);break;
      case 'badge':modal(tr('도전 배지'),Growth.detail(state,+v));break;
      case 'hide-prize':$('#prize').hidden=true;break;
      case 'see-calendar':
        state.filter=id;setDay(Math.max(g.start,Math.min(state.now,g.end)));go('calendar');break;
      default:practice.action(act,id,+date,button);
    }
  }
  function error(e){
    const target=dlg.open&&pane.querySelector('.error');
    if(target)target.textContent=e.message;
    else toast(e.message);
  }
  document.addEventListener('click',e=>{
    if(e.target.closest('.skip')){e.preventDefault();main.focus();return;}
    const button=e.target.closest('button[data-act]');
    if(button&&!button.disabled){
      try{handle(button);}catch(err){error(err);}
    }
  });
  main.addEventListener('keydown',e=>{
    const target=e.target.closest('[data-act="calday"],[data-act="day"]');
    if(!target||e.altKey||e.ctrlKey||e.metaKey)return;
    const step={ArrowRight:1,ArrowLeft:-1,ArrowDown:7,ArrowUp:-7}[e.key];
    if(!step)return;
    e.preventDefault();
    if(target.classList.contains('agenda-row')){
      const rows=Array.from(main.querySelectorAll('.agenda-row'));
      const next=rows[rows.indexOf(target)+Math.sign(step)];
      if(!next)return;
      setDay(+next.dataset.v);
    }else setDay(+target.dataset.v+step);
    draw('[data-act="'+target.dataset.act+'"][data-v="'+state.day+'"]');
  });
  pane.addEventListener('input',e=>{
    if(['start','end','unit','amount'].includes(e.target.name))planPreview();
  });
  document.addEventListener('change',e=>{
    if(e.target.name==='week')updatePreset();
    if(e.target.name==='cat'&&e.target.form?.id==='goal-form')Counter.choices(e.target.form);
    if(e.target.id==='goal-filter'){state.filter=e.target.value;draw('#goal-filter');}
    if(e.target.id==='automatic')styleChoice('theme',e.target.checked?'auto':'sunrise');
    if(e.target.id==='json-file')stage(e.target.files[0]);
  });
  pane.addEventListener('submit',e=>{
    e.preventDefault();
    try{
      if(e.target.id==='goal-form')submitGoal(e.target);
      else if(e.target.id==='jump-date')dates.go(index(e.target.elements.date.value));
      else if(e.target.id==='pocket-form'){
        const stored=Pocket.submit(state,e.target);
        close();draw();toast(stored?tr('홈 설정을 적용했어요.'):tr('이 창에서만 설정이 유지돼요.'));
      }
      else if(e.target.id==='quick-form')quick.submit();
      else if(e.target.id==='routine-form')routine.submit(e.target);
      else if(e.target.id==='pack-form')library.submit(e.target);
      else if(e.target.id==='merge-form')merge.submit();
      else if(e.target.id==='reward-form')trail.submit(e.target);
      else if(e.target.id==='move-form')moves.submit();
      else if(e.target.id==='rest-form')agenda.submit(e.target);
      else if(e.target.id==='month-form')recap.submit(e.target);
      else if(e.target.id==='invite-form'||e.target.id==='join-form')invites.submit(e.target);
      else if(e.target.id==='calendar-export'){Records.exportCalendar(e.target,state);close();toast(tr('일정 파일을 달력 앱에서 열어 주세요.'));}
      else if(e.target.id==='print-form')Paper.render(e.target,state,close).catch(error);
      else practice.submit(e.target);
      drafts.finish(e.target);
    }catch(err){error(err);}
  });
  dlg.addEventListener('cancel',e=>{e.preventDefault();close();});
  dlg.addEventListener('click',e=>{
    if(e.target!==dlg||dlg.querySelector('form'))return;
    const r=dlg.getBoundingClientRect();
    if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)close();
  });
  function checkDay(){
    if(!state.demo&&state.now!==Year.today()){
      if(state.day===clamp(state.now))setDay(Year.today());
      state.now=Year.today();draw();
    }
  }
  window.addEventListener('focus',checkDay);
  window.addEventListener('pageshow',checkDay);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkDay();});
  window.addEventListener('beforeprint',()=>{
    if(!$('#paper').children.length)$('#paper').innerHTML=Paper.compose(state,'blank','year');
  });
  window.addEventListener('afterprint',()=>$('#paper').replaceChildren());
  window.addEventListener('hashchange',showPage);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>Records.applyTheme(state));
  window.addEventListener('storage',e=>{
    if((e.key===KEY||e.key===null)&&!writeBlock){
      if(dlg.open)warn(tr('다른 창에서 기록이 바뀌었어요. 저장하기 전에 현재 창을 새로고침해 주세요.'));
      else{load();trackAwards(true);draw();}
    }
  });
  function atMidnight(){
    const next=new Date();
    next.setHours(24,0,0,80);
    setTimeout(()=>{checkDay();atMidnight();},Math.max(100,next.getTime()-Date.now()));
  }
  atMidnight();
  setInterval(checkDay,30000);
  for(const [k,v] of Object.entries(ART))document.documentElement.style.setProperty('--'+k,'url('+v+')');
  $('nav').innerHTML=Views.picker();
  $('[data-act="settings"]').innerHTML=icon('settings');
  $('[data-act="close"]').innerHTML=icon('close');
  const drafts=Drafts.bind({$,s:state,toast,blocked:()=>writeBlock});
  const session=Session.bind({$,s:state,dlg});
  const practice=Practice.bind({$,s:state,drafts,save,draw,modal,toast,close,confirm,find,setDay,logAmount});
  const dates=Dates.bind({main,s:state,dlg,setDay,close,draw});
  const quick=Quick.bind({$,s:state,save,draw,toast,modal,close,find});
  const routine=Routine.bind({$,s:state,modal,addGoals,toast});
  const library=Library.bind({$,s:state,save,draw,modal,toast,addGoals});
  const merge=Merge.bind({$,modal,apply:next=>replaceData(next,tr('기록을 합쳤어요.'),true)});
  const trail=Trail.bind({s:state,find,save,draw,modal,toast,confirm});
  const moves=Moves.bind({$,s:state,save,modal,draw,close,find,toast,setDay});
  const agenda=Agenda.bind({$,s:state,save,draw,modal,toast,close,setDay});
  const recap=Recap.bind({s:state,drafts,save,draw,modal,toast,close,confirm});
  const invites=Invite.bind({$,s:state,modal,library,toast,error});
  const phone=Phone.bind({$,s:state,modal,toast,error});
  Studio.links();
  I18n.choose({icon,toast,blocked:()=>writeBlock,demo:()=>state.demo});
  Pocket.init(state);load();resetDate();trackAwards(true);
  if(I18n.resumeDemo()&&!location.hash.startsWith('#join/')){
    state.demo=true;state.data=Year.sample();state.data.theme=real.theme;state.data.appearance=real.appearance;
    resetDate();trackAwards(true);
  }
  showPage();
})();
