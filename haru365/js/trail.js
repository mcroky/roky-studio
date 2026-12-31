// Goal milestones are derived from completed sessions, never from elapsed calendar days.
const Trail=(()=>{
  'use strict';
  const {tr,days,scheduled,done}=Year;
  const {btn,icon,box,esc,indicate}=Kit;
  const format=(n)=>I18n.format('{0}번째 실천',n);
  const day=i=>Year.dateText(days[i].m,days[i].d);
  function progress(g,now){
    const logged=[],available=[];
    let total=0;
    for(const {i} of days){
      if(!scheduled(g,i))continue;
      total++;
      if(i<=now&&done(g,i))logged.push(i);
      else if(i>=now)available.push(i);
    }
    const count=logged.length,limit=count+available.length;
    const suggested=total<=60?[1,3,7,14,21,30,50]:[1,7,30,50,100,200,300,365];
    const steps=[...new Set([...suggested.filter(n=>n<=total),total,...(g.rewards||[]).map(r=>r.at)])]
      .filter(Boolean).sort((a,b)=>a-b).map(at=>({
        at,earned:at<=count,date:logged[at-1],possible:available[at-count-1],
        reward:g.rewards?.find(r=>r.at===at)
      }));
    const next=steps.find(r=>!r.earned&&r.possible!=null);
    const ready=steps.filter(r=>r.earned&&r.reward&&!r.reward.claimed);
    return {count,limit,total,steps,next,ready};
  }
  function label({count,next,ready}){
    if(ready.length)return I18n.format('받을 보상 {0}개',ready.length);
    return next?I18n.format('{0}회까지 {1}회 남음',next.at,next.at-count):I18n.format('누적 {0}회 완료',count);
  }
  function launch(g,now){
    const p=progress(g,now);
    return btn('trail',icon(p.ready.length?'gift':'mountain')+'<b>'+tr('이정표')+'</b><span>'+label(p)+'</span>'+icon('next'),
      'trail-open'+(p.ready.length?' prize-ready':''),g.id);
  }
  function rewards(data,now){
    return data.goals.filter(g=>g.rewards?.length).flatMap(g=>progress(g,now).ready.map(r=>({id:g.id,at:r.at,key:g.id+':'+r.at})));
  }
  function notice(unlocked){
    return btn('trail','<i class="gift-icon">'+icon('gift')+'</i><span><small>'+tr('이정표에 도착했어요')+'</small><strong>'+I18n.format('{0}회 달성 · 내 보상 보기',unlocked.at)+'</strong></span>','',unlocked.id)
      +Kit.ib('hide-prize','close',tr('보상 알림 닫기'));
  }
  const nextText=p=>p.next?I18n.format('남은 일정마다 실천하면 {0}에 도착해요.',day(p.next.possible).replace(' ','\u00a0')):
    p.total&&p.count===p.total?tr('모든 예정일을 채웠어요!'):p.limit===p.count?tr('지금까지의 실천을 돌아보세요.'):tr('남은 실천일에 맞춰 나만의 보상을 정해 보세요.');
  function timeline(g,now){
    const p=progress(g,now);
    const heading=p.next?I18n.format('다음 이정표 · {0}회',p.next.at):tr('나의 실천 여정');
    const top=p.next?p.next.at:p.total;
    const cards=p.steps.map(step=>{
      const {at,reward,earned,date,possible}=step;
      const current=p.next===step;
      const status=earned?I18n.format('{0} 도착',day(date)):possible!=null?I18n.format('{0}회 남음',at-p.count):tr('남은 일정 부족');
      const act=reward?tr('보상 수정'):tr('보상 정하기');
      const key=g.id+':'+at;
      return `<li class="trail-step ${earned?'arrived':current?'close-by':''}">
        <i>${icon(earned?'check':current?'flag':'mountain')}</i>
        <div class="trail-info"><b>${format(at)}</b><small>${status}</small></div>
        ${btn('reward-edit',(reward?icon('edit'):icon('plus'))+act,'trail-option',key,'aria-label="'+format(at)+' · '+act+'"')}
        ${reward?`<div class="trail-note">${icon('gift')}<span>${esc(reward.text)}</span>
          ${earned?btn('reward-claim',(reward.claimed?icon('check'):'')+(reward.claimed?tr('받았어요'):tr('보상 받기')),'small',key,'aria-pressed="'+reward.claimed+'"'):''}</div>`:''}
      </li>`;
    }).join('');
    return `<div class="trail">
      <div class="trail-hero"><div>${box(g.cat)}<span>${esc(g.title)}</span></div>
        <h3>${heading}</h3><p>${nextText(p)}</p>
        <div class="trail-bar">${indicate(Math.min(p.count,top),top)}<b>${p.count} / ${top}</b></div>
      </div>
      <div class="trail-tools"><strong>${tr('나에게 주는 보상')}</strong>
        ${p.total?btn('reward-edit',icon('plus')+tr('직접 추가'),'small',g.id):''}</div>
      ${p.steps.length?`<ol class="trail-list">${cards}</ol>`:`<p class="hint">${tr('예정된 실천이 없어요.')}</p>`}
      <p class="hint">${tr('하루 목표량을 채운 날을 세요. 보상은 나에게 주는 약속으로, 공유 카드나 초대에 담기지 않아요.')}</p>
      <div class="row-buttons">${btn('detail',icon('goals')+tr('목표 상세'),'secondary',g.id)}
        ${btn('see-calendar',icon('calendar')+tr('달력 보기'),'secondary',g.id)}</div>
    </div>`;
  }
  function editor(g,now,at){
    const p=progress(g,now),r=g.rewards.find(v=>v.at===at);
    const used=new Set(g.rewards.map(v=>v.at));
    const free=Year.range(p.total,1).filter(n=>!used.has(n));
    const initial=at||p.steps.find(v=>!v.reward&&!v.earned&&v.possible!=null)?.at||
      free.find(n=>n>p.count)||free.at(-1);
    if(!initial)throw Error(tr('모든 횟수에 보상이 있어요. 기존 보상을 수정해 주세요.'));
    return `<form id="reward-form" data-goal="${g.id}" data-at="${r?.at||0}">
      <div class="goal-heading">${box(g.cat)}<div><small>${I18n.format('누적 {0}회 완료',p.count)}</small><h3>${esc(g.title)}</h3></div></div>
      <div class="field"><label for="reward-at">${tr('몇 번 실천하면 받을까요?')}</label>
        <input id="reward-at" name="at" type="number" inputmode="numeric" required min="1" max="${Math.max(p.total,at||0)}" value="${initial}">
        <p class="hint">${I18n.format('전체 일정 {0}회 · 오늘부터 빠짐없이 하면 누적 {1}회',p.total,p.limit)}</p>
      </div>
      <div class="field"><label for="reward-text">${tr('나에게 줄 선물')}</label>
        <input id="reward-text" name="text" required maxlength="80" autocomplete="off" value="${esc(r?.text)}" placeholder="${tr('예) 좋아하는 카페에서 책 읽기')}">
      </div>
      <p class="hint">${tr('보상 내용은 이 기기와 내 백업 파일에만 남습니다.')}</p>
      <div class="row-buttons">${r?btn('reward-delete',tr('삭제'),'secondary danger',g.id+':'+r.at):btn('trail',tr('취소'),'secondary',g.id)}
        <button class="primary">${icon('gift')} ${tr('보상 저장')}</button></div>
      <p class="error" role="alert"></p>
    </form>`;
  }
  function bind({s,find,save,draw,modal,toast,confirm}){
    function open(g,at=0){
      modal(tr('나의 이정표'),timeline(g,s.now));
      const chosen=at||progress(g,s.now).ready[0]?.at;
      const item=chosen&&document.querySelector('.trail-step [data-act=reward-edit][data-v="'+g.id+':'+chosen+'"]');
      if(item)item.closest('li').scrollIntoView({block:'nearest'});
    }
    function finish(g,at,message){
      save();draw();open(g,at);toast(message);
    }
    function action(act,g,at){
      if(act==='trail'){open(g);return;}
      if(act==='reward-edit'){
        modal(tr('나에게 주는 보상'),editor(g,s.now,at));return;
      }
      const reward=g.rewards.find(r=>r.at===at);
      if(!reward)return;
      if(act==='reward-delete'){
        confirm(tr('이 보상을 지울까요?'),tr('실천한 기록은 그대로 남습니다.'),tr('삭제'),()=>{
          g.rewards=g.rewards.filter(r=>r!==reward);finish(g,0,tr('보상을 지웠어요.'));
        },true);
      }else if(act==='reward-claim'&&progress(g,s.now).count>=at){
        reward.claimed=!reward.claimed;
        finish(g,at,reward.claimed?tr('보상을 받았다고 표시했어요.'):tr('보상 받기를 취소했어요.'));
      }
    }
    function submit(form){
      const g=find(form.dataset.goal),v=new FormData(form),at=Number(v.get('at')),text=v.get('text').trim();
      const old=g.rewards.find(r=>r.at===Number(form.dataset.at));
      if(!text||text.length>80)throw Error(tr('보상 내용을 적어 주세요.'));
      if(g.rewards.some(r=>r!==old&&r.at===at))throw Error(tr('이 횟수에는 이미 보상이 있어요. 다른 횟수를 골라 주세요.'));
      if(!Number.isInteger(at)||at<1||at>progress(g,s.now).total&&at!==old?.at)throw Error(tr('전체 실천 횟수 안에서 정해 주세요.'));
      g.rewards=g.rewards.filter(r=>r!==old);
      g.rewards.push({at,text,claimed:old?.at===at&&old.claimed});
      g.rewards.sort((a,b)=>a.at-b.at);
      finish(g,at,tr('보상을 저장했어요.'));
    }
    return {action,submit};
  }
  return {bind,launch,progress,rewards,notice};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Trail;
