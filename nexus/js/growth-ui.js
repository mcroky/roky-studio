'use strict';
const growthUI=(()=>{
  const G=growthCore,{heroes}=parryCore;
  const tabs=['장비','스킬 강화','오늘의 의뢰','개인편'];
  const gem=n=>`${icon('shard',15)}${n}`;
  const stars=n=>`<span class="g-stars" aria-label="${n}성">${'★'.repeat(n)}</span>`;
  const bonus=(item,n)=>`+${G.power(item.id,n)}${item.unit}`;
  function entry(v){
    const n=v.heroes.reduce((total,h)=>total+G.points(h),0);
    return `<button class="skill-book grow-entry" data-raid="growth">${icon('gem',16)} 영웅 성장${n?`<b aria-label="남은 포인트 ${n}">${n}</b>`:icon('right',15)}</button>`;
  }
  function badge(v,id){
    const h=v.heroes[id];
    return h.xp?`<span class="g-level">Lv.${G.level(h.xp)}</span>`:'';
  }
  function wallet(v){
    return `<span class="g-wallet">${icon('shard',17)} 결정 <b>${v.dust.toLocaleString('ko-KR')}</b></span>`;
  }
  function view(v,id,tab){
    return {id,tab:tab==='skill'?1:tab==='arc'?3:0,item:Math.max(0,v.heroes[id].slots[0]),message:''};
  }
  function act(book,u,action,id,data){
    const slot=G.gear[u.item].slot;
    u.message='';
    function choose(i){
      const current=book.data.heroes[u.id].slots[i];
      const owned=G.gear.find(g=>g.slot===i&&book.data.gear[g.id]);
      u.item=current>=0?current:owned?.id??i*4;
    }
    switch(action){
      case 'growHero':if(heroes[id]){u.id=id;choose(slot);}return false;
      case 'growTab':if(tabs[id])u.tab=id;return false;
      case 'growSlot':if(G.slots[id])choose(id);return false;
      case 'growItem':if(G.gear[id])u.item=id;return false;
      case 'arcEquip':
        if(id===u.id&&chronicle.toggle(book,id)){
          u.message=book.data.heroes[id].stowed?'전용 장비 해제':'전용 장비 장착';return true;
        }
        break;
      case 'growSkill':
        if(G.train(book,u.id,id)){
          u.message=id<0?'포인트를 모두 돌려받았습니다.':`${skillNames(u.id)[id]} ${book.data.heroes[u.id].skills[id]}단계 달성`;
          return true;
        }
        break;
      case 'growEquip':{
        const remove=data.remove==='1';
        if(G.equip(book,u.id,id,remove)){
          u.message=G.gear[id].name+(remove?' 해제':' 장착 완료');
          return true;
        }
        break;
      }
      case 'growForge':{
        const tier=Number(data.tier);
        if(G.forge(book,id,tier)){
          u.message=G.gear[id].name+' '+(tier?`${tier+1}성 강화 완료`:'제작 완료');
          if(!tier&&book.data.heroes[u.id].slots[slot]<0&&G.equip(book,u.id,id))u.message+=' · 자동 장착';
          return true;
        }
        break;
      }
    }
    u.message='보유량이나 장착 상태를 다시 확인해 주세요.';
    return false;
  }
  function meter(xp){
    const n=G.level(xp),low=G.thresholds[n-1],high=G.thresholds[n];
    const percent=high?(xp-low)*100/(high-low):100;
    return `<span class="g-meter"><i style="width:${percent}%"></i></span>`;
  }
  function profile(v,id,team){
    const h=v.heroes[id],hero=heroes[id],n=G.level(h.xp),goal=G.thresholds[n],pos=team.indexOf(id);
    return `<div class="g-profile" style="--eye:${[6,11,0,11,24,2][id]}%">
      <div class="g-paint">${art('solo-'+id)}</div>
      <div class="g-name"><span>Lv.${n}</span> ${hero.name} <small>${pos>=0?(pos+1)+'타':'대기'} · ${hero.tag}</small></div>
      <div class="g-xp">${meter(h.xp)} <b>${goal?`다음까지 ${goal-h.xp} XP`:'최고 레벨'}</b></div>
      <div class="g-total">기본 타격 <b>${hero.power+(n-1)*3+h.skills[0]*12}</b> <i></i> 스킬 포인트 <b>${G.points(h)}</b></div>
      <button data-raid="growLab">${icon('fist',16)} 연습</button>
    </div>`;
  }
  function equipment(v,u,team){
    const h=v.heroes[u.id],id=u.item,item=G.gear[id],tier=v.gear[id],cost=G.price(id,tier);
    const preferred=[0,2,-1,-1,2,-1,-1,-1,1,-1,-1,-1][id];
    const suggest=preferred>=0&&team[preferred]!==u.id?`기본 편성 ${preferred+1}타 영웅에게 추천`:id===7?'각성전 · 보스 도전에서 발동':'';
    const using=h.slots[item.slot]===id,boss=G.drops.indexOf(id);
    return `<div class="g-slots">${G.slots.map((label,i)=>{
      const worn=h.slots[i];
      return `<button data-raid="growSlot" data-id="${i}" aria-pressed="${i===item.slot}">
        ${worn<0?icon(['fist','gem','medal'][i],22):art('gear-'+worn)}
        <span><small>${label} ${worn<0?'':stars(v.gear[worn])}</small>${worn<0?'미장착':G.gear[worn].name}</span></button>`;
    }).join('')}</div>
    <div class="g-gear">${G.gear.filter(g=>g.slot===item.slot).map(g=>{
      const star=v.gear[g.id];
      return `<button data-raid="growItem" data-id="${g.id}" aria-pressed="${g.id===id}" style="--item:${g.color}">
        ${art('gear-'+g.id)}<b>${g.name}</b>
        <small>${star?stars(star):v.dust>=g.cost?'제작 가능':gem(g.cost)}</small>
        ${h.slots[g.slot]===g.id?`<i aria-label="장착 중">${icon('check',14)}</i>`:''}</button>`;
    }).join('')}</div>
    <div class="g-detail" style="--item:${item.color}">
      <div><b>${item.name} ${tier?stars(tier):''}</b>
        <div>${item.desc} <strong>${bonus(item,tier||1)}</strong>${tier>0&&tier<3?` → ${bonus(item,tier+1)}`:''}</div>
        ${suggest?`<small class="g-suggest">${suggest}</small>`:''}
        ${!tier&&boss>=0?`<button class="g-drop" data-raid="hunts" data-id="${boss}">또는 ${huntCore.bosses[boss].name} 처치로 획득 ${icon('right',14)}</button>`:''}
      </div>
      <div class="g-cta">
        ${tier?`<button class="${using?'secondary':'primary'}" data-raid="growEquip" data-id="${id}" data-remove="${+using}">${using?'해제':h.slots[item.slot]===-1?'장착':'교체'}</button>`:''}
        ${tier<3?`<button class="${tier&&!using?'secondary':'primary'}" data-raid="growForge" data-id="${id}" data-tier="${tier}" ${cost>v.dust?'disabled':''}>${tier?'강화':'제작'} ${gem(cost)}</button>`:'<span class="g-max">최대 강화</span>'}
      </div>
    </div>
    <div class="g-foot"><span>${!v.wins?'첫 승 시 뇌전의 주먹 지급 · 빈 선두 슬롯에 자동 장착':'제작과 강화는 모든 영웅이 공유합니다. 장착은 영웅별로 설정하세요.'}</span>
      <b>수집 ${v.gear.filter(Boolean).length} / 12</b></div>`;
  }
  const skillNames=id=>['기본기',heroCore.weapons[id].move,'필살기','연합기'];
  function skills(v,id){
    const h=v.heroes[id],pts=G.points(h);
    return `<div class="g-skills">${skillNames(id).map((name,i)=>{
      const n=h.skills[i];
      const next=G.training(id,i,Math.min(3,n+1)).match(/\+\d+%?/g);
      const effect=G.training(id,i,n).replace(/\+\d+%?/g,val=>n===3?val:n?`${val} → ${next.shift()}`:next.shift());
      return `<div class="g-training">
        <div class="g-token">${i===1?art('relic-'+id):icon(['fist','','bolt','link'][i],23)}</div>
        <div><b>${name}</b> <span class="g-rank" aria-label="${n}단계">${[1,2,3].map(j=>`<i class="${n>=j?'on':''}"></i>`).join('')}</span>
        <small>${n?'':'습득 시 '}${effect}</small></div>
        <button data-raid="growSkill" data-id="${i}" aria-label="${name} ${n<3?(n+1)+'단계 강화':'최대 강화'}" ${!pts||n===3?'disabled':''}>${n===3?'최대':icon('plus',15)+' 1 P'}</button>
      </div>`;
    }).join('')}</div>
    <div class="g-foot"><span>레벨마다 타격 +3 · 1 P 획득<br>스킬별 최대 3단계 · 10레벨까지 총 9 P</span>
      <button data-raid="growSkill" data-id="-1" ${h.skills.some(Boolean)?'':'disabled'}>${icon('undo',16)} 무료 초기화</button></div>`;
  }
  function daily(v,day){
    const progress=G.progress(v,day),id=G.bounty(day),boss=huntCore.bosses[id],item=G.drops[id];
    const tips=['타격 직전에 막기 또는 지정된 동작으로 방어','영웅 기술 성공 후 3타까지 연결',boss.name+' 격파'];
    return `<div class="g-skills">${G.tasks.map(({name,need,reward},i)=>{
      const n=progress[i],done=n>=need;
      return `<div class="g-training">
        <div class="g-token">${i===2?art(boss.art):icon(i?'link':'guard',22)}</div>
        <div><b>${name}</b>　<strong>${n} / ${need}</strong><small>${tips[i]}</small></div>
        <span class="g-bounty">${done?icon('check',17)+' 지급됨':gem('+'+reward)}</span>
      </div>`;
    }).join('')}</div>
    <div class="g-target">${art('gear-'+item)}<span>${G.gear[item].name}<small>${v.gear[item]?'보유 중':'표적 격파 보상'}</small></span>
      <button class="primary" data-raid="hunts" data-id="${id}">${boss.short} 도전 ${icon('right',16)}</button></div>
    <div class="g-foot">한국 시간 자정 갱신 · 달성 즉시 지급 · 연습과 친구 대결은 제외됩니다.</div>`;
  }
  function render(book,u,day,team){
    const v=book.data,id=u.id,h=v.heroes[id];
    return `<div class="g-body" data-hero="${id}" style="--accent:${heroes[id].color};--crop:${[71,83,77,50,22,48][id]}%">
      <div class="g-roster">${heroes.map(({id:i,color,name})=>{
        const hero=v.heroes[i],n=G.points(hero);
        return `<button style="--tone:${color}" data-raid="growHero" data-id="${i}" aria-pressed="${id===i}" aria-label="${name} 레벨 ${G.level(hero.xp)}, ${n} 포인트">
          ${art('person-'+i*3)}<span>${name}<small>Lv.${G.level(hero.xp)}</small></span>${n?'<i></i>':''}</button>`;
      }).join('')}</div>
      ${profile(v,id,team)}
      <div class="g-tabs">${tabs.map((name,i)=>`<button data-raid="growTab" data-id="${i}" aria-pressed="${u.tab===i}">${icon(['gem','bolt','daily','book'][i],16)}${name}${i===1&&G.points(h)?'<b>'+G.points(h)+'</b>':''}</button>`).join('')}</div>
      ${u.tab===0?equipment(v,u,team):u.tab===1?skills(v,id):u.tab===2?daily(v,day):chronicleUI.profile(v,id)}
      ${book.warning?`<p class="g-warning">${book.warning}</p>`:''}
      <div class="g-status" role="status">${u.message?icon('check',15)+u.message:'실전 승리 시 100~130 XP · 결정 3~5개'}</div>
    </div>`;
  }
  function report(book,s){
    const r=s.gains;
    if(!r)return s.rival?'':`<p class="raid-note">직접 타격하고 보스 체력을 5% 이상 깎으면 경험치와 결정을 얻습니다.</p>`;
    const ups=r.heroes.filter(p=>G.level(p.before)<G.level(p.after));
    const first=r.heroes.find(p=>G.points(book.data.heroes[p.id]))?.id;
    return `<section class="g-result">
      <div class="g-summary"><strong>${ups.length?'레벨 업 × '+ups.length:'전투 보상'}</strong>
        ${r.heroes.some(p=>p.before<p.after)?'+'+r.xp+' XP':'최고 레벨'} <span>${gem('+'+r.dust)}</span></div>
      <div class="g-team">${r.heroes.map(({id,before,after})=>`<button style="--accent:${heroes[id].color}" data-raid="growth" data-id="${id}" data-tab="skill">
        ${art('person-'+id*3)}<span>${heroes[id].name} <b>Lv.${G.level(after)}${G.level(before)<G.level(after)?' ↑':''}</b>${meter(after)}</span></button>`).join('')}</div>
      ${s.arcUsed?.size?`<div class="arc-procs">${icon('bolt',16)}<span>이번에 발동한 스킬<b>${[...s.arcUsed].join(' · ')}</b></span></div>`:''}
      ${r.items.map(id=>`<button class="g-earned" data-raid="growth" data-id="${r.heroes[0].id}" data-item="${id}">${art('gear-'+id)}
        <b>${G.gear[id].name}</b> ${id===0&&r.auto!=null?heroes[r.auto].name+' 자동 장착':'획득'}${icon('right',15)}</button>`).join('')}
      ${r.tasks.length?`<small>오늘의 의뢰 완료 · ${r.tasks.map(i=>G.tasks[i].name).join(' · ')}</small>`:''}
      <button class="g-open" data-raid="growth" data-id="${first??r.heroes[0].id}" data-tab="${first==null?'gear':'skill'}">
        ${icon('gem',15)} ${first==null?'장비와 성장 확인':'스킬 포인트 사용하기'} ${icon('right',16)}</button>
      ${book.warning?`<p class="g-warning">${book.warning}</p>`:''}
    </section>`;
  }
  function drop(v,id,day){
    const item=G.gear[G.drops[id]],star=v.gear[item.id],quest=G.bounty(day)===id&&!G.progress(v,day)[2];
    return `<div class="g-loot">${art('gear-'+item.id)}
      <span><b>${item.name}</b> · ${star?'보유 중':'격파 시 획득'}<small>${item.desc} ${bonus(item,star||1)}</small></span>
      ${quest?'<strong>오늘 결정 +5</strong>':''}</div>`;
  }
  function effect(live,s){
    const el=document.createElement('div');
    el.className='g-proc';el.hidden=true;live.append(el);
    let previous;
    return ()=>{
      const cue=s.arcCue?.until>s.time?s.arcCue:s.gearCue;
      const hidden=!cue||s.outcome||s.time>=cue.until||!cue.special&&(s.flow==='union'||s.flow==='cast');
      if(el.hidden!==!!hidden)el.hidden=!!hidden;
      if(hidden||cue===previous)return;
      previous=cue;
      el.classList.toggle('arc-flash',!!cue.name);
      if(cue.name){el.innerHTML=chronicleUI.flash(cue);return;}
      const gear=G.gear[cue.active[0]];
      el.style.setProperty('--item',gear.color);
      el.innerHTML=cue.active.map(id=>art('gear-'+id)).join('')+'<b>'+gear.name+'</b>';
    };
  }
  return {entry,badge,wallet,view,act,render,report,drop,effect};
})();
