// Daily practice: quantity logs, reflections, and a wall-clock focus timer.
const Practice=(()=>{
  const {tr}=Year;
  const {days,weekOf,stats,value,tally,amount,done,mark,clamp}=Year;
  const {btn,ib,icon,esc,indicate,title,empty,box,ring}=Kit;
  const moods=[tr('선택 안 함'),tr('지침'),tr('아쉬움'),tr('보통'),tr('좋음'),tr('뿌듯함')];
  const questions=[
    tr('오늘 시작을 도와준 것은 무엇이었나요?'),
    tr('예상보다 쉬웠던 일과 어려웠던 일을 적어 보세요.'),
    tr('오늘 작게라도 달라진 한 가지가 있나요?'),
    tr('다음에 다시 해보고 싶은 방법은 무엇인가요?'),
    tr('어느 시간과 장소에서 가장 잘 집중했나요?'),
    tr('목표를 더 가볍게 시작하려면 어떻게 할까요?'),
    tr('오늘 나에게 해주고 싶은 말을 남겨 보세요.')
  ];
  const face=n=>`<svg class="face smile-${n}" aria-hidden="true" viewBox="0 0 36 36"><circle cx="18" cy="18" r="17" fill="var(--face)"/>
     <path fill="none" stroke="#37453d" stroke-width="2.2" stroke-linecap="round" d="${n===5?'M8 15q4-5 7 0m6 0q4-5 7 0':'M12 14v1.6M24 14v1.6'} ${['','M10 25q8-10 16 0','M12 24q6-6 12 0','M12 22h12','M11 21q7 8 14 0','M9 20Q18 34 27 20Z'][n]}"/></svg>`;
  function quantity(s,g,i,future){
    if(!g.unit)return '';
    const current=amount(g,i),label=value(current)+' / '+value(g.amount)+esc(g.unit);
    if(future)return '<span class="qty">'+value(g.amount)+esc(g.unit)+'</span>';
    const adjust=btn('quantity',label+icon('edit'),'qty adjust',g.id+':'+i,'aria-label="'+esc(g.title)+` ${tr('실천량 입력,')} `+label+'"');
    return Counter.controls(s,g,i,adjust);
  }
  function dayTools(s,i){
    const active=tally(s.data.goals,i).list;
    if(i>s.now){
      const first=active.filter(g=>g.first&&g.start>s.now);
      if(!first.length)return '';
      return `<div class="preflight"><h4>${tr('시작 전 준비')}</h4>`+first.map(g=>
        btn('ready',icon('check')+'<span>'+esc(g.first)+'</span>','ready',g.id,'aria-pressed="'+Boolean(g.ready)+'"')).join('')+'</div>';
    }
    const n=s.data.notes[i];
    const hasShortcuts=s.page==='home'&&active.length<=2;
    if(hasShortcuts&&!n)return '';
    const timer=!hasShortcuts&&i===s.now&&active.some(g=>Year.isMinute(g.unit))?btn('timer',icon('timer')+tr('집중 타이머'),'plain'):'';
    return `<div class="day-tools">
      ${n?`<button class="note-link" data-act="note" data-v="${i}">${n.mood?face(n.mood):icon('note')}<span><b>${n.mood?moods[n.mood]:tr('하루 회고')}</b>${esc(n.text)}</span>${icon('edit')}</button>`:''}
      <div>${n?btn('journal',icon('note')+tr('회고 모아보기'),'plain'):btn('note',icon('note')+tr('하루 회고 쓰기'),'plain',i)}${timer}</div>
    </div>`;
  }
  function weekPanel(s){
    if(s.now<0)return `<div class="panel week-info"><h3>${tr('시작이 기다려진다면')}</h3><p>${tr('미리 체험하고 실천할 하루를 그려 보세요. 실제 목표는 그대로 유지됩니다.')}</p>${btn('demo',icon('play')+tr('체험하기'),'secondary wide')}</div>`;
    const w=weekOf(Math.min(clamp(s.now),s.day)),a=stats(s.data.goals,s.now,w[0],w.at(-1));
    return `<div class="panel week-info">${title(tr('한 주 돌아보기'),btn('journal',tr('모아보기')+icon('next'),'link'))}
      <p>${dateSpan(w)} · ${a.count}/${a.planned}${tr('회 실천')}</p>${indicate(a.count,a.planned)}
      ${btn('review',icon('edit')+(s.data.reviews[w[0]]?tr('주간 회고 수정'):tr('주간 회고 쓰기')),'secondary wide',w[0])}</div>`;
  }
  const dateSpan=w=>[w[0],w.at(-1)].map(i=>Year.dateText(days[i].m,days[i].d)).join(' – ');
  function weekBoard(s){
    const week=weekOf(s.day);
    const goals=s.data.goals.filter(g=>week.some(i=>Year.scheduled(g,i)));
    if(!goals.length||week[0]>s.now)return '';
    const columns=Year.range(7,Year.monday(s.day));
    const row=g=>{
      const plan=week.filter(i=>Year.scheduled(g,i));
      const count=plan.filter(i=>done(g,i)).length;
      const cell=i=>{
        if(!days[i])return '<td></td>';
        if(!Year.scheduled(g,i))return `<td><span class="rest" aria-label="${tr('쉬는 날')}">–</span></td>`;
        const later=i>s.now,filled=done(g,i),part=amount(g,i)>0;
        const label=days[i].name+' '+g.title+' '+(later?tr('예정'):filled?tr('완료'):part?tr('일부 실천'):tr('미완료'))+
          (g.unit&&!later?' · '+value(amount(g,i))+' / '+value(g.amount)+g.unit:'');
        const key=g.id+':'+i;
        const attributes='aria-label="'+esc(label)+'" title="'+esc(label)+'"'+(later?' disabled':'');
        const sign=filled?icon('check'):part?'<span></span>':'';
        return '<td>'+btn('week-log','<i>'+sign+'</i>',later?'upcoming':filled?'checked':part?'ongoing':'open',key,attributes)+'</td>';
      };
      return '<tr><th scope="row">'+esc(g.title)+'<small>'+count+' / '+plan.length+`${tr('회')}</small></th>`+columns.map(cell).join('')+'</tr>';
    };
    const dates=columns.map(i=>'<th scope="col" '+(i===s.now?'aria-current="date"':'')+'>'+
      (days[i]?'<span>'+Year.weekdays[days[i].w]+'</span>'+days[i].d:'')+'</th>').join('');
    return '<section class="panel week-board">'+title(tr('주간 실천표'),'<small>'+dateSpan(week)+'</small>')+
      `<table aria-label="${tr('목표별 주간 실천')}"><thead><tr><th scope="col">${tr('목표')}</th>`+dates+'</tr></thead><tbody>'+
      goals.map(row).join('')+`</tbody></table><p class="hint">${tr('칸을 눌러 실천을 기록하세요. 점선은 예정일, 가로줄은 쉬는 날이에요.')}</p></section>`;
  }
  function amountForm(g,i){
    const today=amount(g,i);
    return `<form id="amount-form" data-goal="${g.id}" data-day="${i}">
      <div class="goal-heading">${box(g.cat)}<div><small>${days[i].name}</small><h3>${esc(g.title)}</h3></div></div>
      <div class="number-block"><label for="number">${tr('이날 실천한 총량')}</label>
        <div>${ib('step','minus',tr('하나 빼기'),-1)}
        <input type="number" id="number" name="n" min="0" max="999999999" inputmode="numeric" required value="${today}">
        ${ib('step','plus',tr('하나 더하기'),1)}</div>
        <p id="target-label" data-max="${g.amount}">${tr('하루 목표')} ${value(g.amount)}${esc(g.unit)}</p>
      </div>
      <div class="quick-amounts">${[...new Set([Math.max(1,Math.round(g.amount/4)), Math.max(1,Math.round(g.amount/2))])].map(n=>btn('step','+'+value(n),'small',n)).join('')}${btn('amount-to',tr('목표만큼'),'small',g.amount)}${btn('amount-to',tr('초기화'),'small',0)}</div>
      ${Counter.choice(g)}
      <p class="hint">${tr('목표보다 적게 실천해도 기록할 수 있어요. 목표량을 채우면 완료로 표시됩니다.')}</p>
      <p class="error" role="alert"></p><button class="wide primary">${tr('실천량 저장')}</button></form>`;
  }
  function noteForm(s,i){
    const n=s.data.notes[i]||{text:'',mood:0};
    return `<form id="note-form" data-day="${i}"><p class="when">${days[i].name}</p>
      <fieldset><legend>${tr('어떤 하루였나요?')}</legend><div class="feelings">${moods.slice(1).map((m,j)=>btn('mood',face(j+1)+m,'',j+1,'aria-pressed="'+(j+1===n.mood)+'"')).join('')}</div></fieldset>
      <div class="field"><label for="daily-notes">${tr('남기고 싶은 이야기')}</label><textarea maxlength="800" name="text" id="daily-notes" rows="5" placeholder="${questions[i%7]}">${esc(n.text)}</textarea></div>
      <p class="error" role="alert"></p>
      <div class="row-buttons">${s.data.notes[i]?btn('remove-note',tr('삭제'),'secondary danger',i):''}<button class="primary">${tr('회고 저장')}</button></div>
    </form>`;
  }
  const reviewQs={good:tr('한 주 동안 잘한 일은?'),change:tr('나를 가로막았던 일은?'),next:tr('다음 주에 시도해 볼 작은 변화는?')};
  function reviewForm(s,i){
    const w=weekOf(i),r=s.data.reviews[w[0]]||{},a=stats(s.data.goals,s.now,w[0],w.at(-1));
    return `<form id="review-form" data-day="${w[0]}"><p class="when">${dateSpan(w)} · ${a.count}/${a.planned}${tr('회 실천')}</p>
      ${Object.entries(reviewQs).map(([k,q])=>`<div class="field"><label for="rev-${k}">${q}</label><textarea id="rev-${k}" name="${k}" maxlength="500" rows="2">${esc(r[k])}</textarea></div>`).join('')}
      <p class="error" role="alert"></p><div class="row-buttons">${s.data.reviews[w[0]]?btn('remove-review',tr('삭제'),'secondary danger',w[0]):''}<button class="primary">${tr('주간 회고 저장')}</button></div></form>`;
  }
  const journal=()=>`<div class="journal"><div class="journal-filter"><input type="search" id="journal-search" placeholder="${tr('회고에서 단어 찾기')}" aria-label="${tr('회고 검색')}">
    <select id="journal-mood" aria-label="${tr('회고 종류')}"><option value="all">${tr('모든 회고')}</option><option value="day">${tr('하루 회고')}</option><option value="week">${tr('주간 회고')}</option><option value="month">${tr('월간 회고')}</option>${moods.slice(1).map((m,j)=>'<option value="'+(j+1)+'">'+m+'</option>').join('')}</select></div><div id="journal-list"></div></div>`;
  function query(s,text,filter){
    const entries=[...Object.entries(s.data.months).map(([m,r])=>({i:Year.months[+m][0].i,month:+m,text:[r.good,r.next].filter(Boolean).join('\n')})),
      ...Object.entries(s.data.notes).map(([i,n])=>({i:+i,...n})),...Object.entries(s.data.reviews).map(([i,r])=>({
      i:+i,review:true,text:Object.entries(reviewQs).filter(([k])=>r[k]).map(([k,q])=>q+'\n'+r[k]).join('\n')
    }))].filter(n=>(filter==='all'||(filter==='day'&&!n.review&&n.month==null)||(filter==='month'&&n.month!=null)||(filter==='week'&&n.review)||+filter===n.mood)
      &&(n.text+' '+(moods[n.mood]||'')).toLowerCase().includes(text.trim().toLowerCase())).sort((a,b)=>b.i-a.i);
    return entries.map(n=>n.month!=null?btn('recap-note','<b>'+icon('calendar')+Year.monthToken(n.month)+tr('월 · 월간 회고')+icon('edit')+'</b><p>'+esc(n.text)+'</p>','journal-item',n.month):`<button class="journal-item" data-act="${n.review?'review':'note'}" data-v="${n.i}"><b>
        ${n.mood?face(n.mood):icon('note')}${n.review?dateSpan(weekOf(n.i))+` ${tr('· 주간 회고')}`:days[n.i].name+(n.mood?' · '+moods[n.mood]:'')}${icon('edit')}</b><p>${esc(n.text)}</p></button>`).join('')||empty('note',tr('표시할 회고가 없어요'),tr('날짜를 골라 회고를 남기거나 검색 조건을 바꿔 보세요.'));
  }
  function remaining(t,now=Date.now()){
    return Math.max(0,Math.min(t.left,t.start==null?t.left:t.left-(now-t.start)));
  }
  function clock(t){
    const seconds=Math.ceil(remaining(t)/1000);
    return Year.pad(Math.floor(seconds/60))+':'+Year.pad(seconds%60);
  }
  function timerBar(s){
    const t=s.data.timer;
    if(!t)return '';
    const g=s.data.goals.find(g=>g.id===t.id);
    return g?btn('timer',icon('timer')+'<span>'+esc(g.title)+'</span><b data-clock>'+clock(t)+'</b>'+icon('next'),'clock-bar'):'';
  }
  function timerView(s){
    const t=s.data.timer;
    if(!t){
      const timed=Year.on(s.data.goals,s.now).filter(g=>Year.isMinute(g.unit)).sort((a,b)=>Number(done(a,s.now))-Number(done(b,s.now)));
      return `<form id="timer-form"><div id="focus-preview">${Focus.header(timed[0],s.now)}</div>
        <div class="field label-first"><label for="timer-select">${tr('집중할 목표')}</label><select id="timer-select" name="id">${timed.map(g=>`<option value="${g.id}">${esc(g.title)}</option>`).join('')}</select></div>
        <div class="field"><label for="minutes">${tr('집중 시간 (분)')}</label><input name="minutes" id="minutes" type="number" inputmode="numeric" value="${Focus.leftFor(timed[0],s.now)}" min="1" max="180" required></div>
        <div class="quick-amounts">${[5,10,15,25,50].map(n=>btn('set-time',n+tr('분'),'small',n)).join('')}</div>
        <p class="hint">${tr('창을 닫아도 시간은 흘러갑니다. 끝나면 이곳에서 직접 기록해 주세요.')}</p>
        <p class="error" role="alert"></p><button class="primary wide">${icon('play')} ${tr('집중 시작')}</button>
      </form>`;
    }
    const g=s.data.goals.find(g=>g.id===t.id);
    return Focus.timerView(g,t,remaining,clock);
  }

  function bind({$,s,drafts,save,draw,modal,toast,close,confirm,find,setDay,logAmount}){
    const displayTimer=()=>modal(tr('집중 타이머'),timerView(s));
    function tick(){
      const t=s.data.timer;
      if(!t)return;
      document.querySelectorAll('[data-clock]').forEach(el=>{
        const left=remaining(t),str=left||el.closest('.timer-view')?clock(t):tr('기록하기');
        if(el.textContent!==str)el.textContent=str;
      });
      Focus.tick(t,remaining);
      if(!remaining(t)&&$('[data-act="timer-pause"]'))displayTimer();
    }
    setInterval(tick,500);
    const runSearch=()=>$('#journal-list').innerHTML=query(s,$('#journal-search').value,$('#journal-mood').value);
    $('#pane').addEventListener('input',e=>{
      if(['journal-search','journal-mood'].includes(e.target.id))runSearch();
      if(e.target.id==='increment-value'||e.target.id==='number')Counter.refresh(e.target.form,find(e.target.form.dataset.goal));
      if(e.target.id==='timer-select'){
        const g=find(e.target.value);
        $('#minutes').value=Focus.leftFor(g,s.now);
        $('#focus-preview').innerHTML=Focus.header(g,s.now);
      }
    });
    function commit(msg){save();close();draw();toast(msg);}
    function action(act,id,i,el){
      const n=+id, g=find(id),t=s.data.timer;
      switch(act){
        case 'quantity':modal(tr('실천량 입력'),amountForm(g,i));break;
        case 'count-auto':{
          const field=$('#increment-value');field.value='';Counter.refresh(field.form,find(field.form.dataset.goal));break;
        }
        case 'step':
        case 'amount-to':{
          const input=$('#number');
          input.value=act==='step'?Math.min(999999999,Math.max(0,Number(input.value)+n)):n;
          Counter.refresh(input.form,find(input.form.dataset.goal));break;
        }
        case 'mood':{
          const on=el.getAttribute('aria-pressed')!=='true';
          $('#pane').querySelectorAll('[data-act="mood"]').forEach(b=>b.setAttribute('aria-pressed',String(b===el&&on)));
          drafts.capture(el.form);
          break;
        }
        case 'note':modal(tr('하루 회고'),noteForm(s,n));break;
        case 'review':modal(tr('주간 회고'),reviewForm(s,n));break;
        case 'remove-note':
        case 'remove-review':{
          const collection=act==='remove-note'?s.data.notes:s.data.reviews;
          confirm(tr('이 회고를 삭제할까요?'),tr('실천한 기록은 그대로 남습니다.'),tr('회고 삭제'),()=>{delete collection[n];commit(tr('회고를 삭제했어요.'));drafts.removed(act==='remove-note'?'note':'review',n);},true);
          break;
        }
        case 'journal':modal(tr('회고 모아보기'),journal());runSearch();break;
        case 'ready':g.ready=!g.ready;save();draw();toast(g.ready?tr('첫걸음을 내디뎠어요!'):tr('준비 전으로 되돌렸어요.'));break;
        case 'timer':displayTimer();break;
        case 'set-time':$('#minutes').value=n;break;
        case 'timer-stop':confirm(tr('타이머를 종료할까요?'),tr('이번 집중 시간은 기록에 더해지지 않습니다.'),tr('종료'),()=>{s.data.timer=null;commit(tr('타이머를 종료했어요.'));},true);break;
        case 'timer-plus':{
          if(!t||t.minutes>=180)break;
          const extra=Math.min(5,180-t.minutes),left=remaining(t);
          if(amount(find(t.id),t.i)+t.minutes+extra>999999999)throw Error(tr('지금까지 기록한 양과 합치면 입력 범위를 넘어요.'));
          t.minutes+=extra;t.left=left+extra*60000;
          if(!left||t.start!=null)t.start=Date.now();
          save();draw();displayTimer();break;
        }
        case 'timer-pause':
          t.left=remaining(t);
          t.start=t.start==null?Date.now():null;
          save();draw();displayTimer();break;
        case 'timer-part':
        case 'timer-log':{
          if(!t||act==='timer-log'&&remaining(t)>0)break;
          const minutes=act==='timer-log'?t.minutes:Focus.elapsed(t,remaining);
          if(!minutes)break;
          const target=find(t.id);
          mark(target,t.i,amount(target,t.i)+minutes,s.now);
          s.data.timer=null;
          setDay(t.i);
          commit(minutes+tr('분을 더했어요.'));
          break;
        }
      }
    }
    function submit(form){
      const fd=new FormData(form),i=+form.dataset.day;
      switch(form.getAttribute('id')){
        case 'amount-form':{
          const g=find(form.dataset.goal),n=Number(fd.get('n'));
          if(!g||!Year.scheduled(g,i)||i>s.now)throw Error(tr('실천일이 아닌 날짜에는 기록할 수 없어요.'));
          if(!Number.isSafeInteger(n)||n<0||n>999999999)throw Error(tr('0부터 999,999,999까지 정수로 입력해 주세요.'));
          if(Counter.configure(form,g)&&n===amount(g,i)){commit(tr('버튼으로 더할 양을 바꿨어요.'));break;}
          logAmount(g,i,n);
          break;
        }
        case 'note-form':{
          const mood=+($('#note-form [aria-pressed="true"]')?.dataset.v||0),text=fd.get('text').trim();
          if(!text&&!mood)throw Error(tr('기분을 고르거나 한 줄을 남겨 주세요.'));
          if(i>s.now)throw Error(tr('미래 날짜에는 회고를 쓸 수 없어요.'));
          s.data.notes[i]={text,mood};
          commit(tr('하루 회고를 남겼어요.'));break;
        }
        case 'review-form':{
          const values=Object.fromEntries(Object.keys(reviewQs).map(k=>[k,fd.get(k).trim()]));
          if(!Object.values(values).some(Boolean))throw Error(tr('한 가지 이상 적어 주세요.'));
          if(i>s.now)throw Error(tr('아직 시작하지 않은 주예요.'));
          s.data.reviews[i]=values;commit(tr('주간 회고를 남겼어요.'));break;
        }
        case 'timer-form':{
          const minutes=Number(fd.get('minutes')),id=fd.get('id');
          if(!Year.scheduled(find(id),s.now))throw Error(tr('오늘 일정이 바뀌었어요. 새로 시작해 주세요.'));
          if(amount(find(id),s.now)+minutes>999999999)throw Error(tr('지금까지 기록한 양과 합치면 입력 범위를 넘어요.'));
          s.data.timer={i:s.now,minutes,left:minutes*60000,start:Date.now(),id};
          save();draw();displayTimer();break;
        }
      }
    }
    return {action,submit,tick};
  }
  return {dayTools,weekPanel,weekBoard,quantity,timerBar,bind,remaining,moods,face};
})();
