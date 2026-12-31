const Growth=(()=>{
  'use strict';
  const {tr}=Year;
  const {stats,days,months,range,cats,weekdays,value,clamp,done,scheduled}=Year;
  const {icon,btn,ib,esc,box,vars,indicate,empty,ring,title,head,link}=Kit;
  function progress(data,now) {
    const z=stats(data.goals,now);
    let gap=false,earlier=false,returns=0;
    for(const a of z.daily){
      if(!a.total||a.i>now)continue;
      if(a.count){
        if(earlier&&gap)returns++;
        gap=false;earlier=true;
      }else if(!a.progress)gap=true;
    }
    const noted=Object.keys(data.notes).length;
    const finishedMonths=months.filter(m=>m.some(d=>z.daily[d.i].count>0&&d.i<=now)).length;
    const completeWeeks=Object.keys(data.reviews).length;
    const gainedGoals=data.goals.filter(g=>Object.keys(g.marks).some(k=>done(g,k)&&+k<=now));
    const totalCats=new Set(gainedGoals.map(g=>g.cat)).size;
    // Recomputed from actual records. Clearing a check also updates its badge.
    return [
      [tr('첫 깃발'),tr('첫 목표 만들기'),data.goals.length,1,tr('무엇을 할지 정했어요. 이제 첫 실천을 기록할 차례예요.')],
      [tr('첫걸음'),tr('실천 1회 완료'),z.count,1,tr('머릿속의 계획이 오늘의 행동이 됐어요.')],
      [tr('일주일의 여유'),tr('누적 7일 실천'),z.active,7,tr('일주일치 실천이 모였어요. 매일 돌아오게 만든 일을 떠올려 보세요.')],
      [tr('숲길 탐험가'),tr('누적 30일 실천'),z.active,30,tr('서른 번의 하루를 채웠어요. 가장 쉬웠던 한 가지를 다음 달에도 이어가 보세요.')],
      [tr('가득 찬 배낭'),tr('3개 분야 실천'),totalCats,3,tr('서로 다른 관심사를 세 가지나 행동으로 옮겼어요.')],
      [tr('일주일의 불꽃'),tr('예정일 7일 연속 달성'),z.longest,7,tr('예정된 날마다 모든 실천을 일곱 번 이어갔어요.')],
      [tr('길을 밝힌 등불'),tr('쉬었다 다시 실천 또는 14일 연속 달성'),returns?14:z.longest,14,returns?tr('비어 있던 한 칸 다음에 새로운 기록을 남겼어요.'):tr('열네 번의 실천으로 내일의 길에 불을 켰어요.')],
      [tr('기록 수집가'),tr('하루 회고 10개 쓰기'),noted,10,tr('기억하고 싶은 날들을 열 편이나 모았어요. 다시 읽으면 그때의 내가 보여요.')],
      [tr('일상의 다리'),tr('주간 회고 4개 쓰기'),completeWeeks,4,tr('네 번의 회고가 다음 계획으로 이어졌어요.')],
      [tr('백 번째 밤'),tr('누적 100일 실천'),z.active,100,tr('일 년 중 백 일을 채웠어요. 처음 정한 목표와 지금을 비교해 보세요.')],
      [tr('사계절 산행'),tr('12개월 모두 실천'),finishedMonths,12,tr('한 달도 빠짐없이, 열두 달마다 나만의 흔적을 남겼어요.')],
      [tr('365일 정상'),tr('누적 365일 실천'),z.active,365,tr('새해 첫날부터 마지막 날까지 매일 한 가지 이상 실천했어요.')]
    ].map(([name,why,n,max,msg],i)=>({i,name,why,n,max,msg,earned:n>=max}));
  }
  function patch(i,lock=false){
    return `<span aria-hidden="true" class="patch ${lock?'locked':''}" style="--px:${i%4*100/3}%;--py:${Math.floor(i/4)*50}%"></span>`;
  }
  const shelf=(badges,limit=12)=>badges.slice(0,limit).map(b=>
    btn('badge',patch(b.i,!b.earned)+'<strong>'+b.name+'</strong><small>'+(b.earned?tr('획득 완료'):b.why)+'</small>',
      'badge'+(b.earned?' earned':''),b.i)).join('');
  function badgePanel(s) {
    const badges=progress(s.data,s.now),unlocked=badges.filter(b=>b.earned);
    return `<section class="panel ribbon">${title(tr('도전 배지'),btn('achievements',unlocked.length+' / 12 '+icon('next'),'link'))}
      <div class="badge-row">${[...unlocked,...badges.filter(b=>!b.earned)].slice(0,4).map(b=>btn('badge',patch(b.i,!b.earned),'',b.i,'aria-label="'+b.name+` ${tr('배지')}"`)).join('')}</div></section>`;
  }
  function detail(s,i){
    const b=progress(s.data,s.now)[i];
    return `<div class="merit ${b.earned?'earned':''}">${patch(i,!b.earned)}
      <span>${b.earned?tr('획득 완료'):tr('도전 중')}</span>
      <h3>${b.name}</h3>
      <p>${b.earned?b.msg:b.why}</p>
      ${indicate(b.n,b.max)}<small>${b.why} · ${Math.min(b.n,b.max)} / ${b.max}</small>
      ${btn('achievements',tr('배지 모아보기')+icon('next'),'secondary wide')}</div>`;
  }
  function showcase(s){
    const list=progress(s.data,s.now);
    const count=list.filter(b=>b.earned).length;
    const next=list.filter(b=>!b.earned).sort((a,b)=>b.n/b.max-a.n/a.max)[0];
    return `<section class="badge-case panel"><div class="case-top"><div><p class="cap">${tr('2027 · 도전 배지')}</p>
      <h2>${tr('모은 배지')} <strong>${count}</strong> <span>/ 12</span></h2>
      <p>${next?I18n.format('다음 도전은 ‘{0}’',next.name)+'  ·  '+next.why:tr('모든 배지를 모았어요!')}</p></div>
      <div class="fan">${[0,3,4].map(i=>patch(i)).join('')}</div></div>
      <div class="badge-wall">${shelf(list)}</div>
      <p class="hint">${tr('배지를 눌러 조건과 진척도를 확인하세요. 배지는 현재 남아 있는 모든 목표와 회고 기록으로 계산됩니다.')}</p></section>`;
  }
  function monthly(goals,now){
    return months.map(month=>stats(goals,now,month[0].i,month.at(-1).i));
  }
  function describeRate(a){return a.total?a.rate+'%':'—';}
  function barPlot(rows,labels,mode,chosen){
    return '<div class="plot">'+rows.map((a,i)=>{
      const caption=labels[i]+' '+(a.total?a.total+`${tr('회 중')} `+a.count+tr('회 완료'):tr('아직 기록 없음'));
      const core='<span>'+describeRate(a)+'</span><i><b style="height:'+a.rate+'%"></b></i><strong>'+labels[i]+'</strong>';
      return mode==='month'?btn('plot',core,'column',i,'aria-pressed="'+(i===chosen)+'" aria-label="'+caption+'"'):
        `<div class="column" aria-label="${caption}">${core}</div>`;
    }).join('')+'</div>';
  }
  function weekRate(goals,now){
    const rows=range(7).map(()=>({total:0,count:0,rate:0}));
    for(const d of days){
      if(d.i>now)break;
      const a=rows[(d.w+6)%7],t=Year.tally(goals,d.i);
      a.total+=t.total;a.count+=t.count;
    }
    rows.forEach(a=>a.rate=a.total?Math.round(100*a.count/a.total):0);
    return rows;
  }
  function differences(a,b){
    if(!a.total)return tr('이달에는 오늘까지 예정된 실천이 없어요.');
    if(!b?.total)return tr('해당 월의 예정 횟수 중 완료한 비율입니다.');
    const delta=a.rate-b.rate;
    return delta===0?tr('지난달과 같은 실천율이에요.'):`${tr('지난달보다')} `+Math.abs(delta)+'%p '+(delta>0?tr('높아요.'):tr('낮아요.'));
  }
  function trends(s,goals){
    const m=s.plot,z=monthly(goals,s.now),a=z[m],w=weekRate(goals,s.now);
    const best=w.reduce((b,r,i)=>(r.total&&(b===-1||r.rate>w[b].rate))?i:b,-1);
    const list=goals.map(g=>{
      const b=stats([g],s.now,months[m][0].i,months[m].at(-1).i);
      const sum=b.daily.reduce((n,d)=>n+(d.i<=s.now?Year.amount(g,d.i):0),0);
      return {...b,g,sum};
    }).filter(b=>b.planned);
    return `<section class="panel trend">
      ${title(tr('월별 실천율'),btn('go-month',Year.monthToken(m)+tr('월 달력')+icon('next'),'link',m))}
      ${barPlot(z,range(12).map(i=>Year.monthToken(i)+tr('월')),'month',m)}
      <div class="month-caption"><strong>${Year.monthToken(m)}${tr('월')}</strong><span>${a.count} / ${a.total}${tr('회 완료 ·')} ${a.active}${tr('일 실천')}</span><span>${differences(a,z[m-1])}</span></div>
    </section>
    <div class="analysis"><section class="panel">
      ${title(tr('요일별 실천율'))}<p>${tr('연간 누적 ·')} ${best>=0?`${tr('가장 높은 요일은')} `+weekdays[(best+1)%7]+tr('요일이에요.'):tr('예정된 실천부터 기록해 보세요.')}</p>
      ${barPlot(w,[...weekdays.slice(1),weekdays[0]],'week')}</section>
      <section class="panel">
      ${title(Year.monthToken(m)+tr('월의 실천량'))}
      ${list.length?list.map(({g,sum,count,total})=>`<div class="sum-row">${box(g.cat)}<div><b>${esc(g.title)}</b><p>${count}/${total}${tr('회 완료')}</p></div><strong>${value(sum)}${esc(g.unit)||tr('회')}</strong></div>`).join(''):`<p>${tr('예정된 실천이 없어요.')}</p>`}
      <p class="hint">${tr('실천량에는 조금만 채운 날도 포함합니다.')}</p>
      </section></div>`;
  }
  function tabs(s){
    return `<div class="grow-switch" role="group" aria-label="${tr('성장 기록 구분')}">
       ${[['year',tr('연간 기록'),'calendar'],['trends',tr('상세 분석'),'growth'],['recap',tr('월간 결산'),'note'],['badges',tr('도전 배지'),'medal']].map(([k,label,ic])=>
       btn('growth-tab',icon(ic)+label,'',k,'aria-pressed="'+(s.view===k)+'"')).join('')}</div>`;
  }
  function metrics(s,goals,z){
    return '<div class="metrics">'+[
      ['goals',tr('실천율'),describeRate(z),'#17694d','#e4f1e9'],
      ['calendar',tr('실천한 날'),z.active+tr('일'),'#307699','#e2f0fa'],
      ['fire',tr('연속 달성'),z.streak+tr('일'),'#d05524','#ffecdf'],
      ['medal',tr('최장 기록'),z.longest+tr('일'),'#a16a0b','#fff3c7']
    ].map(([ic,label,v,color,wash],idx)=>{
      const trend=range(14,s.now-13).map(i=>{
        const d=z.daily[i];return d&&d.total?Math.round(100*d.count/d.total):0;
      });
      const extra=idx===0?ring(z.count,z.total,icon('check')):idx===1?
        '<div class="spark" aria-hidden="true">'+trend.map(n=>'<i style="height:'+Math.max(9,n)+'%;opacity:'+(n?1:.2)+'"></i>').join('')+'</div>':
        patch(idx===2?5:0);
      return `<div class="panel" style="--color:${color};--wash:${wash}"><div>${icon(ic)}<span>${label}</span><b>${v}</b></div>${extra}</div>`;
    }).join('')+'</div>';
  }
  function breakdown(goals,now){
    return `<div class="panel breakdown">${title(tr('목표별 실천율'))}
      ${goals.map(g=>{const a=stats([g],now);
        return `<button data-act="detail" data-v="${g.id}" style="${vars(g.cat)}">${box(g.cat)}<div><div class="meta"><strong>${esc(g.title)}</strong><span>${a.count}/${a.total}${tr('회 ·')} ${describeRate(a)}</span></div>${indicate(a.count,a.total)}</div></button>`;
      }).join('')||empty('growth',tr('첫 실천이 기다리고 있어요'),tr('목표를 만들고 실천한 날을 표시해 보세요.'),Kit.add())}
      <p class="hint">${tr('실천율은 오늘까지 예정된 횟수 중 목표량을 채운 비율입니다. 하나 이상 완료한 날은 실천한 날로, 예정된 목표를 모두 채운 날은 연속 달성으로 계산해요. 쉬는 날은 건너뜁니다.')}</p></div>`;
  }
  function yearGrid(s,z,status){
    return `<div class="panel yearly">${title(tr('한눈에 보는 365일'),link('calendar',tr('달력 보기')))}
      <div class="yearly-grid">${months.map((month,m)=>{
        const n=month.filter(d=>d.i<=s.now&&z.daily[d.i].count).length;
        return `<button class="month-cell" data-act="go-month" data-v="${m}" aria-label="${Year.monthToken(m)}${tr('월 실천한 날')} ${n}${tr('일, 달력 열기')}"><b>${Year.monthToken(m)}${tr('월')}<small>${n}${tr('일')}</small></b><span>${'<i></i>'.repeat(month[0].w)}${month.map(d=>`<i title="${d.name}" class="${status(z.daily[d.i],s.now)}"></i>`).join('')}</span></button>`;
      }).join('')}</div>
      <div class="legend"><span><i class="filled"></i>${tr('모두 완료')}</span><span><i class="part"></i>${tr('일부 실천')}</span><span><i class="miss"></i>${tr('미완료')}</span><span><i class="later"></i>${tr('예정')}</span></div></div>`;
  }
  function render(s,{filtered,filter,status}){
    const goals=filtered(s),z=stats(goals,s.now),badges=s.view==='badges';
    const tools='<div class="tools grow-tools">'+(badges?'':filter(s.data.goals,s.filter))+ib('print','printer',tr('인쇄용 플래너'),s.filter)+btn('card',icon('share')+tr('공유 카드'),'primary',badges?'':s.filter)+'</div>';
    return head(tr('성장 기록'),badges?tr('목표를 실천하며 모은 나만의 배지입니다.'):tr('2027년에 한 칸씩 쌓아 온 기록이에요.'),tools)+
      tabs(s)+(badges?showcase(s):s.view==='recap'?Recap.render(s,goals):metrics(s,goals,z)+(s.view==='trends'?trends(s,goals):yearGrid(s,z,status)+breakdown(goals,s.now)))+
      '<div class="panel journal-shortcut">'+title(tr('나의 회고'),btn('journal',tr('전체 보기')+icon('next'),'link'))+
      `<p>${tr('하루 회고')} `+Object.keys(s.data.notes).length+`${tr('개 · 주간 회고')} `+Object.keys(s.data.reviews).length+`${tr('개 · 월간 회고')} `+Object.keys(s.data.months).length+`${tr('개')}</p></div>`;
  }
  return {progress,detail,patch,badgePanel,render,monthly,weekRate};
})();
if(typeof module!=='undefined' && module.exports)module.exports=Growth;
