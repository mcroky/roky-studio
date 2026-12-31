const Paper=(()=>{
  const {tr}=Year;
  const {days,months,stats,tally,weekdays,pad}=Year;
  const {esc,icon,weekly}=Kit;
  const monthNames=[tr('첫걸음'),tr('나만의 속도'),tr('새로운 시도'),tr('작은 변화'),tr('일상의 즐거움'),tr('반년의 발자국'),tr('다시 시작'),tr('꾸준한 여름'),tr('한 걸음 더'),tr('익숙해진 실천'),tr('마지막 고개'),tr('한 해의 결실')];
  const prompts=[
    tr('어떤 행동을 매일의 시작으로 삼고 싶나요?'),
    tr('바쁜 날에도 할 수 있는 가장 작은 실천은 무엇인가요?'),
    tr('이번 달에 새롭게 시도해 본 방법은 무엇인가요?'),
    tr('처음보다 조금 쉬워진 일은 무엇인가요?'),
    tr('어떤 순간에 다음 실천이 기다려졌나요?'),
    tr('올해의 시작과 비교해 달라진 점을 적어 보세요.'),
    tr('잠시 멈췄던 일에 다시 손을 뻗는다면 무엇부터 할까요?'),
    tr('나에게 잘 맞았던 시간과 장소를 떠올려 보세요.'),
    tr('목표에 한 걸음 더 가까워진 순간은 언제였나요?'),
    tr('나도 모르게 자연스러워진 습관이 있나요?'),
    tr('올해가 끝나기 전에 꼭 해보고 싶은 일은 무엇인가요?'),
    tr('올해의 나에게 가장 고마운 점은 무엇인가요?')
  ];
  function choose(s,g){
    return `<form id="print-form"><div class="field label-first">
      <label for="scope">${tr('인쇄할 기록')}</label><select id="scope" name="scope">
      <option value="blank">${tr('손으로 채우는 빈 플래너')}</option>
      ${s.data.goals.length?'<option value="all" '+(!g?'selected':'')+`>${tr('전체 목표 달성 현황')}</option>`:''}
      ${s.data.goals.map(goal=>'<option value="g-'+goal.id+'" '+(g===goal?'selected':'')+'>'+esc(goal.title)+'</option>').join('')}
      </select></div>
      <div class="field"><label for="pages">${tr('인쇄 범위')}</label><select name="pages" id="pages">
      <option value="year">${tr('365일 한눈에 보기 · 1장')}</option><option value="full">${tr('연간표와 월간표 · 13장')}</option>
      ${months.map((_,i)=>'<option value="'+i+'">'+Year.monthToken(i)+`${tr('월 · 1장')}</option>`).join('')}</select></div>
      <p class="hint">${tr('회고와 개인 메모는 인쇄하지 않아요. 인쇄 창에서 A4 세로와 ‘PDF로 저장’을 선택할 수 있어요.')}</p>
      <p class="error" role="alert"></p><button class="primary wide">${icon('printer')}${tr('인쇄 창 열기')}</button></form>`;
  }
  function top(kicker,heading,scope,theme){
    return `<div class="paper-head"><img src="${ART[theme]}" alt=""><div><b>${kicker}</b><h1>${heading}</h1></div></div>
    <div class="paper-goal">${scope.blank?`<b>${tr('나의 목표')}</b><span class="write"></span>`:'<b>'+esc(scope.label)+'</b><span>'+scope.rule+'</span>'}</div>`;
  }
  const foot=n=>`<div class="paper-foot"><b>${tr('하루한칸')}</b><span>${tr('2027 &nbsp; · &nbsp; 365일 챌린지')}</span><strong>${pad(n)}</strong></div>`;
  function weekRow(){return '<div class="paper-week">'+[...weekdays].map(name=>'<b>'+name+'</b>').join('')+'</div>';}
  function cells(scope,m,small){
    const first=months[m][0].w,blank=scope.blank;
    return weekRow()+'<div class="paper-grid">'+Year.range(42).map(j=>{
      const d=months[m][j-first];
      if(!d)return '<div class="other"></div>';
      const a=scope.z.daily[d.i];
      let cls=blank?'free':!a.total?'none':a.all?'finished':a.progress?'some':'planned';
      return `<div class="${cls}"><b>${d.d}</b>${!small&&cls!=='none'?'<i></i>':''}${!small&&a.total&&a.progress?'<span>'+a.count+' / '+a.total+'</span>':''}</div>`;
    }).join('')+'</div>';
  }
  function key(scope){
    return scope.blank?`<span>${tr('실천한 날에 동그라미를 그려 보세요.')}</span>`:`<span><i class="finished"></i>${tr('모두 완료')}</span><span><i class="some"></i>${tr('일부 실천')}</span><span><i class="planned"></i>${tr('예정 또는 미완료')}</span><span><i class="none"></i>${tr('쉬는 날')}</span>`;
  }
  function yearPaper(scope){
    return `<section class="paper-page a-year">${top(tr('2027  /  새해 목표'),tr('365일 챌린지'),scope,'sunrise')}
      <div class="paper-legend">${key(scope)}</div>
      <div class="paper-year">${months.map((m,i)=>`<div class="paper-month"><h2>${Year.monthToken(i)}${tr('월')}</h2>${cells(scope,i,true)}</div>`).join('')}</div>
      <div class="paper-target"><b>${tr('올해 꼭 기억하고 싶은 한마디')}</b><div class="write"></div></div>${foot(1)}
    </section>`;
  }
  function monthPaper(scope,i){
    const theme=['sunrise','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter'][i];
    return `<section class="paper-page a-month">${top('2027  /  '+monthNames[i],Year.monthToken(i)+tr('월의 실천'),scope,theme)}
      <div class="paper-legend">${key(scope)}</div>
      ${cells(scope,i,false)}
      <div class="paper-review"><b>${tr('이달의 회고')}</b><h2>${prompts[i]}</h2><div class="write"></div><div class="write"></div>
        <h2>${i===11?tr('새해에도 이어 갈 목표'):tr('다음 달을 위한 작은 약속')}</h2><div class="write"></div></div>${foot(i+2)}
      </section>`;
  }
  function compose(s,key='blank',pages='full'){
    const blank=key==='blank',all=key==='all';
    const goals=blank?[]:all?s.data.goals:s.data.goals.filter(g=>'g-'+g.id===key);
    const z=stats(goals,s.now);
    const scope={blank,z,label:blank?'':all?tr('모든 목표'):goals[0].title,
      rule:all?`${tr('실천한 날')} `+z.active+`${tr('일 ·')} `+z.count+tr('회 완료'):blank?'':weekly(goals[0])};
    return (pages==='year'||pages==='full'?yearPaper(scope):'')+
      months.map((_,i)=>pages==='full'||pages===String(i)?monthPaper(scope,i):'').join('');
  }
  async function render(form,s,close){
    const v=Object.fromEntries(new FormData(form));
    const paper=document.querySelector('#paper');
    paper.innerHTML=compose(s,v.scope,v.pages);
    await Promise.all([document.fonts.load('700 28px Story',tr('챌린지')),...Array.from(paper.querySelectorAll('img'),el=>el.decode())]);
    if(!form.isConnected){paper.replaceChildren();return;}
    close();
    window.print();
  }
  return {choose,compose,render};
})();
