const Recap=(()=>{
  const {tr}=Year;
  const {months,days,stats,amount,range,value}=Year;
  const {esc,icon,btn,box,title,indicate,empty}=Kit;
  function analyze(s,goals,m){
    const first=months[m][0].i,last=months[m].at(-1).i;
    const summary=stats(goals,s.now,first,last);
    const before=m>0?stats(goals,s.now,months[m-1][0].i,first-1):null;
    const entries=months[m].filter(d=>d.i<=s.now&&s.data.notes[d.i]).map(d=>({day:d,...s.data.notes[d.i]}));
    const feelings=range(5,1).map(i=>({i,list:entries.filter(n=>n.mood===i)}));
    const ranking=goals.map(g=>{
      const z=stats([g],s.now,first,last);
      const sum=months[m].reduce((n,d)=>d.i>s.now?n:n+amount(g,d.i),0);
      return {g,z,sum};
    }).filter(row=>row.z.planned).sort((a,b)=>b.z.rate-a.z.rate||b.z.count-a.z.count);
    return {first,last,summary,before,entries,feelings,ranking};
  }
  function pickMonth(s){
    return `<div class="recap-months" role="group" aria-label="${tr('결산 월 선택')}">`+months.map((_,i)=>
      btn('recap-month',Year.monthToken(i)+tr('월')+(s.data.months[i]?icon('note'):''),'',i,'aria-pressed="'+(s.plot===i)+'"')).join('')+'</div>';
  }
  function hero(s,m,z,prev,first){
    const art=Records.themeOf({data:{theme:'auto'},now:first});
    const season=Records.themes[art][1];
    const delta=prev?.total&&z.total?z.rate-prev.rate:null;
    const detail=delta==null?(z.total?`${tr('예정된 실천')} `+z.total+`${tr('회 중')} `+z.count+tr('회 완료'):s.now<first?tr('아직 시작하지 않은 달이에요.'):tr('이달에 예정된 실천이 없어요.')):
      delta===0?tr('지난달과 실천율이 같아요.'):`${tr('지난달보다 실천율이')} `+Math.abs(delta)+'%p '+(delta>0?tr('높아요.'):tr('낮아요.'));
    return `<div class="recap-art" style="--recap:var(--${art});--recap-sky:${season}">
        <div><small>${tr('2027 · 월간 결산')}</small><h2>${Year.monthToken(m)}${tr('월의 발자국')}</h2>
        <p>${detail}</p></div><div class="recap-figures">
        ${[[tr('실천한 날'),z.active+tr('일')],[tr('완료 횟수'),value(z.count)+tr('회')],[tr('모두 완료'),z.perfect+tr('일')],[tr('실천율'),z.total?z.rate+'%':'—']].map(([k,v])=>'<div><span>'+k+'</span><b>'+v+'</b></div>').join('')}</div></div>`;
  }
  function plan(s,m,first){
    const review=s.data.months[m];
    const action=s.now>=first?btn('recap-note',icon('edit')+(review?tr('회고 수정'):tr('회고 쓰기')),'small',m):'';
    const answer=review?[[tr('기억할 순간'),review.good],[tr('다음 약속'),review.next]].filter(([,x])=>x).map(([l,v])=>
      '<div class="journal-answer"><b>'+l+'</b><p>'+esc(v)+'</p></div>').join(''):
      '<p class="hint">'+(first>s.now?tr('해당 월이 되면 회고를 남길 수 있어요.'):tr('기억하고 싶은 순간과 다음에 시도할 작은 변화를 적어 보세요.'))+'</p>';
    return '<section class="panel month-note">'+title(tr('이달의 회고'),action)+answer+'</section>';
  }
  function render(s,goals){
    const m=s.plot;
    const {summary:z,before,entries,feelings,ranking,first}=analyze(s,goals,m);
    const top=ranking[0];
    const highlights=top?.z.count?'<div class="recap-best">'+box(top.g.cat)+`<div><small>${tr('실천율이 가장 높은 목표')}</small><strong>`+esc(top.g.title)+'</strong></div><b>'+top.z.rate+'%</b></div>':'';
    const details=ranking.map(({g,z,sum})=>`<button data-act="detail" data-v="${g.id}" class="recap-goal"><span>${esc(g.title)}</span><b>${value(sum)}${esc(g.unit)||tr('회')}</b>
      ${indicate(z.count,z.total)}<small>${z.count} / ${z.total}${tr('회 완료')}</small></button>`).join('');
    const reflections=entries.slice().reverse().map(({day,mood,text})=>
      btn('note','<b>'+day.d+(Year.lang==='en'?'':tr('일'))+'</b>'+(mood?Practice.face(mood):icon('note'))+'<span>'+esc(text||Practice.moods[mood])+'</span>','recap-entry',day.i)).join('');
    const faces=feelings.map(({i,list})=>'<div title="'+Practice.moods[i]+'">'+Practice.face(i)+'<small>'+Practice.moods[i]+'</small><b>'+list.length+`${tr('일')}</b></div>`).join('');
    return `<section class="recap">
      ${pickMonth(s)}${hero(s,m,z,before,first)}
      <div class="recap-columns"><div class="side-stack">
        <section class="panel">${title(tr('목표별 결산'),btn('go-month',icon('calendar')+tr('달력 보기'),'small',m))}
          ${highlights}${details||empty('calendar',tr('이달의 목표가 없어요'),tr('달력에서 실천 계획을 추가해 보세요.'))}</section>
        ${plan(s,m,first)}</div>
        <section class="panel">${title(tr('마음의 기록'),'<small>'+entries.length+`${tr('일 기록')}</small>`)}
          <div class="mood-chart">${faces}</div>
          <p class="hint">${tr('모든 목표에 공통인 하루 회고를 모았어요.')}</p>
          <div class="recap-notes">${reflections||`<p class="hint">${tr('달력에서 그날의 기분이나 한 줄을 남겨 보세요.')}</p>`}</div></section>
      </div></section>`;
  }
  function form(s,m){
    const answer=s.data.months[m];
    return `<form id="month-form" data-m="${m}">
      <div class="field label-first"><label for="remember">${tr('이달에 기억하고 싶은 순간')}</label>
      <textarea rows="4" id="remember" name="good" maxlength="600" placeholder="${tr('달라진 것이 있다면 적어 보세요.')}">${esc(answer?.good)}</textarea></div>
      <div class="field"><label for="resolution">${tr('이어 가고 싶은 작은 약속')}</label>
      <textarea rows="4" id="resolution" name="next" maxlength="600" placeholder="${tr('언제, 어디에서, 무엇을 할까요?')}">${esc(answer?.next)}</textarea></div>
      <p class="hint">${tr('월간 회고는 이 브라우저에 저장됩니다. 공유 카드와 인쇄물에서는 제외됩니다.')}</p>
      <p class="error" role="alert"></p><div class="row-buttons">${answer?btn('remove-month',tr('삭제'),'secondary danger',m):''}<button class="primary">${tr('회고 저장')}</button></div></form>`;
  }
  function bind({s,drafts,modal,close,save,draw,toast,confirm}){
    function open(m){modal(Year.monthToken(m)+tr('월의 회고'),form(s,m));}
    function submit(f){
      const m=+f.dataset.m,d=new FormData(f);
      if(months[m][0].i>s.now)throw Error(tr('아직 시작하지 않은 달이에요.'));
      const good=d.get('good').trim(),next=d.get('next').trim();
      if(!good&&!next)throw Error(tr('한 가지 이상 적어 주세요.'));
      s.data.months[m]={good,next};
      save();close();draw();toast(tr('이달의 회고를 저장했어요.'));
    }
    function remove(m){
      confirm(tr('이달의 회고를 지울까요?'),tr('하루 회고와 실천 내역은 유지합니다.'),tr('회고 삭제'),()=>{
        delete s.data.months[m];save();drafts.removed('month',m);draw();toast(tr('회고를 삭제했어요.'));
      },true);
    }
    return {open,submit,remove};
  }
  return {analyze,render,bind};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Recap;
