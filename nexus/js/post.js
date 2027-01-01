'use strict';
// One local letter per Korean calendar day. No server, push notification or clipboard use.
const futurePost=(()=>{
  const key='nexus.post.v1';
  const {today,dayStamp}=puzzle;
  const prompts=[
    '오늘 하루를 유리관 하나에 담아 보낸다면, 어떤 소리를 남길래요?',
    '작아도 좋아요. 오늘 처음 싹이 난 일이 하나 있나요?',
    '내일 딱 십 분을 돌려받는다면 어디에 쓰고 싶어?',
    '다른 세계에 사는 너도 오늘 똑같이 좋아했을 순간이 있었어?',
    '오늘 가장 숨이 편해졌던 곳은 어디였어?',
    '내일도 지키고 싶은 약속 하나만 골라 봐.',
    '오늘 보내지 못한 말이 있나요? 여기서는 주소가 없어도 괜찮아요.',
    '내일의 내가 잘 키웠으면 하는 습관은 뭔가요?',
    '오늘 시간을 내 준 사람에게 무슨 말을 해 주고 싶어?',
    '내일 아침 거울에 한 줄만 남길 수 있다면 뭐라고 쓸래?',
    '오늘의 항로에 이름을 붙이면 뭐가 좋을까?',
    '지금 내려놓아도 괜찮은 짐이 하나 있다면?',
    '내일 다시 읽으면 웃음이 날 오늘의 실수를 하나만 적어 볼까요?',
    '정말 오랜만에 꺼내 본 기억이 있었나요?',
    '내일 미루지 않고 끝내고 싶은 가장 작은 일은?',
    '누가 보지 않아도 오늘 네가 스스로 잘했다고 생각하는 건 뭐야?',
    '내일 누구한테 먼저 안부를 묻고 싶어?',
    '오늘 용기가 필요했던 순간을 기억하나?',
    '오늘 가장 고마웠던 사람의 이름과 그 이유를 부쳐 주세요.',
    '오늘 하루, 누가 당신에게 그늘을 내어 주었나요?',
    '오늘 조금 일찍 멈췄더라면 좋았을 일은 뭐야?',
    '오늘 꾼 꿈을 내일의 네가 기억할 수 있게 한 문장만 남겨 줄래?',
    '긴 항해 끝에 무엇을 먹고 싶어? 내일 한 끼를 미리 골라 보자.',
    '다시 오지 않을 오늘을 위해 뭘 했는지 적어 두자.'
  ];
  let draft='',available=true;
  const date=d=>dayStamp(d).replaceAll('-','.');
  const index=d=>((d%prompts.length)+prompts.length)%prompts.length;
  function load(){
    const result={};
    try{
      const entries=JSON.parse(localStorage.getItem(key))||{};
      for(const [d,item] of Object.entries(entries)){
        if(!/^[1-9]\d{0,5}$/.test(d)||typeof item?.text!=='string'||!item.text.trim())continue;
        result[d]={text:item.text.slice(0,180),read:item.read===true};
      }
      available=true;
    }catch{available=false;}
    return result;
  }
  let letters=load();
  const arrivals=()=>Object.keys(letters).map(Number).filter(d=>d<today()).sort((a,b)=>b-a);
  const unread=()=>arrivals().filter(d=>!letters[d].read);
  function persist(next){
    try{
      localStorage.setItem(key,JSON.stringify(next));
      letters=next;available=true;
      refresh();
      return true;
    }catch{
      notify('브라우저에 편지를 저장하지 못했어요. 저장 공간이나 권한을 확인해 주세요.');
      return false;
    }
  }
  function title(){
    if(unread().length)return `편지 ${unread().length}통 도착`;
    return letters[today()]?'내일 도착할 편지':'내일의 나에게';
  }
  function card(){
    const d=today(),newMail=unread().length;
    const caption=newMail?'새벽 우체국 · 받은 편지':letters[d]?'한국 시간 내일 0시에 열려요':'한 줄을 남기면 내일 열려요';
    return `<button class="post-card ${newMail?'arrived':''}" data-action="mailbox">
      <span class="mail-icon">${icon('mail',21)}</span><span class="row-text"><strong>${title()}</strong><small>${caption}</small></span>${icon('right',17)}</button>`;
  }
  function refresh(){
    document.querySelectorAll('.post-card').forEach(c=>c.outerHTML=card());
    const bar=$('nav a[href="#saved"]');
    if(!bar)return;
    bar.querySelector('.signal-dot')?.remove();
    if(unread().length)bar.insertAdjacentHTML('beforeend','<i class="signal-dot" aria-hidden="true"></i>');
  }
  function stamp(d){
    const i=index(d),p=people[(i%6)*3];
    return `<div class="stamp" style="--accent:${worlds[p.world].color}">${portrait(p)}
      <span class="row-text"><small>${worlds[p.world].name} · ${p.name}</small><strong>${prompts[i]}</strong></span></div>`;
  }
  function list(){
    const mail=arrivals();
    if(!mail.length)return '';
    return `<div class="inbox">
      <h3 class="section-title">받은 편지 <em>${mail.length}</em></h3>
      ${mail.map(d=>`<button data-action="openMail" data-id="${d}">
        ${icon('mail',18)}<span>${date(d+1)} 도착</span>
        <small>${letters[d].read?'읽음':'새 편지'}</small>${icon('right',15)}</button>`).join('')}
    </div>`;
  }
  function mailbox(){
    const d=today();
    const sent=letters[d];
    return `<div class="reader-body standalone post-body">
      <div class="eyebrow">NEXUS POST　/　${date(d)}</div>
      <h2 id="dialog-title">내일의 나에게</h2>
      ${unread().length?list():''}
      ${sent?`<div class="sealed">${icon('mail',35)}
        <strong>오늘의 편지를 맡겼어요</strong>
        <p>${date(d+1)} 0시부터 이 브라우저에서 열 수 있어요.</p>
        <button data-action="deleteMail" data-id="${d}" class="inline-link">편지 취소하기</button></div>`:
        `<p class="intro">오늘의 질문에 답하거나, 내일 기억하고 싶은 말을 적어 보세요.</p>
        ${stamp(d)}
        <label class="stationery"><textarea id="mail-text" rows="4" maxlength="180" autocomplete="off" aria-label="내일의 나에게 쓸 편지" placeholder="내일의 나에게 남기는 한마디"></textarea><span id="mail-length">0 / 180</span></label>
        <button class="primary wide" data-action="sealMail" disabled>내일 0시에 열기 ${icon('mail',18)}</button>`}
      <p class="post-notice">한국 시간 기준으로 하루 한 통. 이 브라우저에만 일반 텍스트로 저장되며 기기 밖으로 보내지 않습니다. 다른 사람이 함께 쓰는 기기에서는 민감한 내용을 적지 마세요.</p>
      ${unread().length?'':list()}
      ${available?'':'<p class="feedback">편지를 보관하려면 이 브라우저에서 로컬 저장을 허용해 주세요.</p>'}
    </div>`;
  }
  function readMail(d){
    if(!letters[d]||d>=today())return mailbox();
    return `<div class="reader-body standalone post-body">
      <div class="eyebrow">NEXUS POST　/　${date(d+1)} 도착</div>
      <h2 id="dialog-title">${date(d)}에 쓴 편지</h2>
      ${stamp(d)}
      <p class="personal-letter" dir="auto"></p>
      <div class="reader-actions"><button class="secondary" data-action="deleteMail" data-id="${d}">편지 삭제</button>
        <button class="primary" data-action="previous">우체국으로 ${icon('right',16)}</button></div>
    </div>`;
  }
  function attach(kind,id){
    const field=$('#mail-text');
    if(kind==='openMail'&&$('.personal-letter')){
      // Never interpolate a stored message into HTML or a share payload.
      $('.personal-letter').textContent=letters[id].text;
    }
    if(!field)return;
    field.value=draft;
    const update=()=>{
      draft=field.value;
      $('#mail-length').textContent=`${draft.length} / 180`;
      $('[data-action=sealMail]').disabled=!draft.trim();
    };
    update();
    field.addEventListener('input',update);
  }
  function sync(){
    letters=load();refresh();
  }
  function seal(){
    const text=$('#mail-text')?.value.trim();
    if(!text)return;
    const d=today();
    const latest=load();
    if(latest[d]){notify('오늘 이미 맡긴 편지가 있어요.');return;}
    if(!available){notify('로컬 저장을 사용할 수 없어요.');return;}
    if(!persist({...latest,[d]:{text,read:false}}))return;
    draft='';
    showReader();
    notify('편지를 맡겼어요. 내일 이 브라우저에서 확인하세요.');
  }
  function openMail(d){
    if(!letters[d]||d>=today())return;
    if(!letters[d].read)persist({...letters,[d]:{...letters[d],read:true}});
    openReader('openMail',d);
  }
  function remove(d,btn){
    if(!letters[d])return;
    if(btn.dataset.confirm!=='yes'){
      btn.dataset.confirm='yes';
      btn.textContent='다시 눌러 영구 삭제';
      setTimeout(()=>{if(btn.isConnected){btn.dataset.confirm='';btn.textContent=d===today()?'편지 취소하기':'편지 삭제';}},4500);
      return;
    }
    const latest=load();
    delete latest[d];
    if(!persist(latest))return;
    if(current().kind==='openMail')previous();
    else showReader();
    notify('편지를 삭제했어요.');
  }
  window.addEventListener('storage',ev=>{if(ev.key===key)sync();});
  return {card,refresh,attach,unread,readers:id=>({mailbox,openMail:()=>readMail(id)}),
    actions:{mailbox:()=>openReader('mailbox'),sealMail:seal,openMail,deleteMail:remove}};
})();
