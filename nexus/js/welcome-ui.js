'use strict';
const welcomeUI=(()=>{
  const W=welcomeCore,G=growthCore,P=parryCore;
  const crystal=n=>`<span class="w-dust">${icon('shard',15)}${n}</span>`;
  const seconds=n=>(n/1000).toFixed(3)+'초';
  const picture=i=>art('gear-'+i);
  const labels=['출석 선물','시작 미션','반격 챌린지'];
  function entry(v,day){
    const {w,due,ready,total}=W.status(v,day);
    const gift=!w.days,action=gift?'첫 출격 선물':ready.length?'미션 보상':due?'출석 선물':total===12?'반격 챌린지':'시작 미션';
    const detail=gift?'장비 + 결정 10':ready.length?ready.length+'개 받기':due?(w.days+1)+'일 차 받기':total===12?'내 기록':'진행 '+total+'/12';
    return `<button class="w-entry" data-raid="welcome" aria-label="${action} · ${detail}">
      ${picture(gift?4:ready.length?10:due?7:8)}<b>${action}</b><span>${detail}</span>${icon('right',14)}
      ${due||ready.length?'<i></i>':''}</button>`;
  }
  function view(v,day,tab,target=null){
    const {w,due,ready,total}=W.status(v,day);
    return {tab:tab??(!w.days?0:ready.length?1:due?0:total<12?1:2),
      choice:Math.max(0,w.kit),target,receipt:null};
  }
  function receipt(r){
    if(!r)return '';
    const auto=r.auto!=null?' · '+P.heroes[r.auto].name+' 장착':'';
    return `<div class="w-receipt" role="status">${icon('check',20)}
      <div><strong>결정 +${r.dust}</strong> ${r.items.map(i=>' · '+G.gear[i].name).join('')}${auto}
      ${r.converted.length?'<small>보유 장비를 제작 비용만큼 결정으로 바꿨어요.</small>':''}</div>
      <button data-raid="wGrowth" data-item="${r.items[0]??r.converted[0]??-1}" data-id="${r.auto??-1}">장비 보기 ${icon('right',13)}</button></div>`;
  }
  function attendance(v,u,st,team){
    const {w,due}=st;
    const first=!w.days,idx=w.days;
    const picked=W.kits[u.choice],item=G.gear[picked.item],id=team[picked.seat];
    const auto=v.heroes[id].slots[item.slot]===-1;
    const todayItem=W.dayItems[idx+1];
    const gift=first?`<div class="w-headline"><strong>첫 장비를 골라 보세요</strong>
      <span>장비 1개 + 결정 10개</span></div>
      <div class="w-kits">${W.kits.map(({item:i,tag,seat},k)=>{
        const g=G.gear[i];
        return `<button data-raid="wKit" data-id="${k}" aria-pressed="${u.choice===k}" style="--glow:${g.color}">
          <em>${tag}</em>${picture(i)}<b>${g.name}</b>
          <small>${g.desc} +${g.power}${g.unit}</small>
          <span>${art('person-'+team[seat]*3)}${P.heroes[team[seat]].name} · ${seat+1}타</span>
          ${u.choice===k?icon('check',16):''}</button>`;
      }).join('')}</div>
      <p class="w-note">${auto?P.heroes[id].name+'에게 바로 장착해요.':'기존 장비는 유지해요.'} ${v.gear[item.id]?'보유 장비는 결정 '+item.cost+'개로 바꿔요.':'다른 두 장비도 나중에 제작할 수 있어요.'}</p>`:
      `<div class="w-banner">${art('solo-'+team[0])}<div><small>누적 출석　${w.days} / 7일</small>
      <b>${due?(idx+1)+'일 차 선물이 왔어요':idx===7?'출석 선물 모두 수령':'오늘 선물 수령 완료'}</b>
      <span>${idx===7?'다음 목표는 미션 12개 완료!':(due?'오늘':'다음 출석')+' · 결정 '+W.calendar[idx]+'개'+(todayItem!=null?' + '+G.gear[todayItem].name:'')}</span></div></div>`;
    return `${gift}
      ${due?`<button class="primary wide" data-raid="wAttend" data-id="${idx}">${icon('box',18)}
        ${first?item.name+' + 결정 10개':(idx+1)+'일 차 선물'} 받기</button>`:
        `<div class="raid-row"><button class="secondary" data-raid="wTab" data-id="1">시작 미션 ${st.total}/12</button>
          <button class="primary" data-raid="wRun">${icon('play',16)} ${w.counts[0]?'반격 챌린지':'첫 반격 도전'}</button></div>`}
      <div class="w-week">${W.calendar.map((n,i)=>{
        const gear=W.dayItems[i+1],done=i<idx;
        return `<div class="${done?'taken':i===idx?'next':''}">
          <small>${i+1}일</small>${i===0?picture(W.kits[u.choice].item):gear!=null?picture(gear):icon('shard',24)}
          <b>${done?icon('check',13)+'완료':'+'+n}</b></div>`;
      }).join('')}</div>
      <p class="w-note">3일 차 가시갑주 · 7일 차 불사조 추가 지급<br>한국 시간 자정에 갱신돼요. 하루 쉬어도 이어서 받을 수 있어요.</p>`;
  }
  function missions(st){
    const {w,total,done,ready,dust,items}=st;
    const actions={speed:'반격',basic:'기본전',skills:'스킬',gear:'장비',eclipse:'각성전',lab:'연습',hunt:'보스'};
    return `<div class="w-headline"><strong>시작 미션 ${total}/12</strong><span>${done}개 수령</span></div>
      <div class="w-track">${W.chests.map(c=>`<div class="${total>=c.at?'unlocked':''}">${picture(c.item)}
        <span><small>${done>=c.at?'지급 완료':c.at+'개 달성'}</small>${G.gear[c.item].name}</span></div>`).join('')}</div>
      ${ready.length?`<button class="primary wide" data-raid="wClaim">${icon('box',18)} 모두 받기 · 결정 ${dust}개${items.length?' + 장비 '+items.length+'개':''}</button>`:
      `<p class="w-note">${done===12?'시작 미션 완료! 영웅 성장에서 매일 새 의뢰를 만나세요.':'원하는 미션을 눌러 시작하세요. 앞의 세 가지는 한 번에 끝낼 수 있어요.'}</p>`}
      <div class="w-goals">${W.goals.map(({title,need,dust,id,go,glyph})=>{
        const paid=w.claimed&(1<<id),complete=w.counts[id]>=need;
        return `<button data-raid="wGoal" data-id="${id}" ${complete?'disabled':''} class="${paid?'taken':complete?'unlocked':''}">
          ${icon(paid?'check':glyph,19)}
          <span>${title}<small>${paid?'지급 완료':complete?'수령 가능':actions[go]+' · '+w.counts[id]+' / '+need}</small></span>
          ${paid?'':crystal('+'+dust)}${complete?'':icon('right',14)}</button>`;
      }).join('')}</div>
      <p class="w-note">미션은 순서와 관계없이 한 번씩 달성할 수 있어요. 보유 장비는 결정으로 지급해요.</p>`;
  }
  function speedCard(team,ms,title){
    return `<div class="w-speed-card">
      ${art('solo-'+team[0])}
      <div><small>${title}</small><strong>${ms?seconds(ms):'막고, 세 번!'}</strong>
      <span>${team.map(i=>P.heroes[i].name).join(' × ')}</span></div></div>`;
  }
  function shareRow(ms){
    return `<div class="w-share">
      <button data-raid="wCopy">${icon('copy',15)} ${location.protocol.startsWith('http')?'링크 복사':'초대 코드 복사'}</button>
      ${ms?`<button data-raid="wCard">${icon('saved',16)} 기록 카드 저장</button>`:''}
      ${typeof navigator.share==='function'?`<button data-raid="wSend">${icon('link',14)} 공유</button>`:''}
    </div><div class="w-message" role="status"></div>`;
  }
  function challenge(st,target,team){
    const {w}=st,ms=target?.ms??w.best;
    const crew=target?.team||w.team||team;
    return `${speedCard(crew,ms,target?'친구가 보낸 도전장':ms?'내 최고 기록':'첫 반격 챌린지')}
      <div class="w-steps"><span>${icon('guard',22)}<b>청록색에 막기</b><small>막기 버튼 · Space</small></span>
        ${icon('right',18)}<span>${icon('fist',22)}<b>바로 세 번 공격</b><small>공격 버튼 · J 연타</small></span></div>
      <p class="w-note">‘지금 막기!’부터 세 번째 타격까지 잽니다. 장비와 레벨은 적용되지 않아요.</p>
      <button class="primary wide" data-raid="wRun">${icon('play',17)} ${ms?'기록에 도전':'반격 시작'}</button>
      ${!w.counts[0]?'<p class="w-note">첫 완주 시 결정 5개 · 방어와 3타 미션까지 최대 10개</p>':''}
      ${target?'':shareRow(ms)}
      <p class="w-note">${target?'가입 없이 바로 도전할 수 있어요.':'친구 대결에서 RX 코드를 입력하면 같은 팀으로 겨룰 수 있어요.'} 초대 없이도 보상은 같아요.</p>`;
  }
  function render(book,u,day,team){
    const v=book.data,st=W.status(v,day);
    const counts=[st.due?1:0,st.ready.length,0];
    return `<div class="w-body"><div class="w-tabs">${labels.map((name,i)=>`<button data-raid="wTab" data-id="${i}" aria-pressed="${i===u.tab}">${name}${counts[i]?'<em>'+counts[i]+'</em>':''}</button>`).join('')}</div>
      ${receipt(u.receipt)}
      ${u.tab===0?attendance(v,u,st,team):u.tab===1?missions(st):challenge(st,u.target,team)}
      ${book.warning?`<p class="g-warning">${book.warning}</p>`:''}</div>`;
  }
  function nudge(book,day){
    const {w,ready,items,dust,due}=W.status(book.data,day);
    if(!ready.length&&!due)return '';
    return `<button class="w-nudge" data-raid="welcome" data-tab="${ready.length?1:0}">
      ${picture(items[0]??4)}<span>${ready.length?'시작 미션 '+ready.length+'개 완료':w.days?'오늘의 출석 선물':'첫 출격 선물'}
      <small>${ready.length?'결정 '+dust+'개'+(items.length?' + 장비 '+items.length+'개':''):w.days?(w.days+1)+'일 차 보상':'장비 1개 + 결정 10개'}</small></span>
      받기 ${icon('right',15)}</button>`;
  }
  function speedResult(book,s,day){
    const target=s.quick?.ms,best=W.get(book.data).best;
    const diff=target-s.speed;
    return `<div class="w-finish">${speedCard(s.startTeam,s.speed,s.newSpeed?'개인 최고 기록!':'내 반격 기록')}
      <p class="w-compare">${target?`친구 ${seconds(target)} · ${diff===0?'동점':seconds(Math.abs(diff))+(diff>0?' 빨랐어요!':' 늦었어요')}`:`${s.combo.name} 성공 · 최고 ${seconds(best)}`}</p>
      ${nudge(book,day)}
      <div class="raid-row"><button class="secondary" data-raid="wRetry">${icon('again',16)} 기록 재도전</button>
      <button class="primary" data-raid="wBattle">60초 실전 시작</button></div>
      ${shareRow(s.speed)}
      <p class="w-note">내 기록에 도전할 친구에게 보내 보세요.</p></div>`;
  }
  function invite(team,ms){
    const code=W.code(team,ms);
    const prompt=ms?`내 반격은 ${seconds(ms)}. 내 기록을 깰 수 있을까?`:'네 반격 속도는 몇 초일까?';
    const base=location.protocol==='https:'||location.protocol==='http:'?location.origin+location.pathname:'';
    return {title:'NEXUS · 반격 챌린지',
      text:`${prompt}\n청록색에 막고 세 번 공격! 첫 장비와 결정 10개도 받아 가세요.\nNEXUS → 친구 대결 → ${code}`,
      ...(base?{url:base+'#raid/'+code}:{})};
  }
  async function card(team,ms){
    const canvas=document.createElement('canvas');
    canvas.width=1080;canvas.height=1350;
    const ctx=canvas.getContext('2d');
    const src=artURL('solo-'+team[0]),height=885;
    ctx.fillStyle='#050d20';ctx.fillRect(0,0,1080,1350);
    if(location.protocol==='file:'&&!src.startsWith('data:')){
      // Local file origins cannot export a canvas containing sibling files.
      const sky=ctx.createRadialGradient(540,350,60,540,350,750);
      sky.addColorStop(0,'#314c82');sky.addColorStop(1,'#070d20');
      ctx.fillStyle=sky;ctx.fillRect(0,0,1080,height);
      ctx.save();ctx.translate(540,350);
      for(let n=0;n<160;n++){
        ctx.fillStyle='#a2e6ff';ctx.globalAlpha=.3+(n%5)*.16;
        ctx.fillRect((n*97)%1080-540,n*n*17%775-350,2+n%3,2+n%3);
      }
      ctx.globalAlpha=1;
      for(const [i,id] of team.entries()){
        ctx.beginPath();ctx.strokeStyle=P.heroes[id].color;ctx.shadowColor=ctx.strokeStyle;
        ctx.shadowBlur=23;ctx.lineWidth=i?7:16;
        ctx.ellipse(0,0,i?325:172,i?82:172,(i-1.5)*.78,0,Math.PI*2);ctx.stroke();
      }
      ctx.restore();
    }else{
      const img=new Image();img.src=src;await img.decode();
      const width=height*img.naturalWidth/img.naturalHeight;
      ctx.drawImage(img,(1080-width)*[.86,1,.95,.48,.06,.48][team[0]],0,width,height);
    }
    const fade=ctx.createLinearGradient(0,0,0,height);
    fade.addColorStop(0,'#050d2080');fade.addColorStop(.32,'#050d2000');
    fade.addColorStop(.7,'#050d20d9');fade.addColorStop(1,'#050d20');
    ctx.fillStyle=fade;ctx.fillRect(0,0,1080,height);
    const font=getComputedStyle(document.body).fontFamily;
    function line(label,y,size,color='#fff',weight=750){
      ctx.font=weight+' '+size+'px '+font;ctx.fillStyle=color;ctx.fillText(label,76,y,928);
    }
    ctx.shadowColor='#040a22';ctx.shadowBlur=16;
    line('N E X U S   /   반격 챌린지',102,40);
    line(team.map(i=>P.heroes[i].name).join('   ×   '),650,37,'#d8eaff',600);
    line(seconds(ms),818,158,'#73ffea',900);
    line('내 기록을 깰 수 있을까?',925,72);
    line('청록색에 한 번 막고, 바로 세 번 공격!',1010,39,'#c6dcf6',550);
    ctx.fillStyle='#203750';ctx.fillRect(76,1066,928,3);
    line('NEXUS   /   친구 대결에 입력',1143,32,'#abbed9');
    line(W.code(team,ms),1234,74,'#ffda86');
    line(location.protocol.startsWith('http')?location.host+location.pathname+'#raid/'+W.code(team,ms):'첫 장비와 결정 10개를 받아 가세요.',1300,30,'#abc1df',500);
    const a=document.createElement('a');a.download='NEXUS-'+ms+'.png';a.href=canvas.toDataURL('image/png');
    document.body.append(a);a.click();a.remove();
  }
  async function share(action,team,ms,box){
    const invitation=invite(team,ms);
    const text=[invitation.text,invitation.url].filter(Boolean).join('\n');
    box.textContent='';
    try{
      if(action==='wCard'){
        await card(team,ms);box.textContent='기록 카드 저장을 요청했어요.';return;
      }
      if(action==='wSend'){
        await navigator.share(invitation);return;
      }
      await navigator.clipboard.writeText(text);
      box.textContent=invitation.url?'도전 링크를 복사했어요.':'초대 코드를 복사했어요. 친구에게 게임 파일도 함께 전달하세요.';
    }catch(err){
      if(err.name==='AbortError')return;
      box.textContent=action==='wCard'?'카드를 저장할 수 없어 초대 문구를 준비했어요.':'초대 문구를 직접 복사하세요.';
      const area=document.createElement('textarea');area.value=text;area.readOnly=true;
      area.setAttribute('aria-label','반격 챌린지 초대 문구');box.append(area);area.select();
    }
  }
  return {entry,view,render,nudge,speedResult,seconds,share,invite};
})();
