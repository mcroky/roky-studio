const Studio=(()=>{
  'use strict';
  const {tr}=Year;
  const {icon,btn,esc}=Kit;
  const web=StudioConfig.channel==='web';
  const outside=(url,text,aria,extra='',rel='')=>`<a href="${url}" target="_blank" rel="${rel}noopener noreferrer" aria-label="${aria}" ${extra}>${text}${icon('up')}</a>`;
  function links(){
    const root=document.querySelector('.studio-links');
    const tag='data-web-only-commerce';
    root.innerHTML=[
      outside('https://mcroky.github.io/roky-studio/#feedback',tr('의견 보내기'),tr('의견 보내기 새 탭에서 열기')),
      btn('updates',tr('업데이트 내역'),'','','aria-haspopup="dialog"'),
      outside('https://x.com/loki60542','X',tr('X 새 탭에서 열기'),'','me '),
      outside('https://www.threads.com/@loki60542','Threads',tr('Threads 새 탭에서 열기'),'','me '),
      web?outside('https://litt.ly/roky.studio',tr('전자책'),tr('전자책 새 탭에서 열기'),tag):'',
      web?btn('support',tr('더 좋은 앱을 위한 후원'),'','',tag+' aria-haspopup="dialog"'):''
    ].join('');
  }
  function support(){
    if(!web)return '';
    return `<div id="studio-support" data-web-only-commerce>
      <p>${tr('생활에 도움이 되는 앱을 만들고 꾸준히 개선하는 데 쓰입니다. 후원은 자율이며 모든 기능은 무료로 이용할 수 있어요.')}</p>
      <div>${outside('https://buymeacoffee.com/roky.studio',tr('Buy Me a Coffee로 후원'),tr('Buy Me a Coffee로 후원 새 탭에서 열기'),'class="primary wide" data-web-only-commerce')}</div>
      <details><summary>${tr('카카오뱅크 계좌번호 보기')}</summary>
        <input readonly id="studio-account" aria-label="${tr('카카오뱅크 계좌번호')}" value="${esc(StudioConfig.account)}">
        <p class="hint">${tr('자동 복사가 안 되면 번호를 길게 눌러 복사해 주세요.')}</p></details>
      ${btn('copy-account',icon('copy')+tr('카카오뱅크 계좌번호 복사'),'secondary wide')}</div>`;
  }
  const release=()=>`<article class="release-panel"><h3>${tr('하루한칸')} v1.2.0</h3><time datetime="2026-12-31">2026.12.31</time>
    <ul><li>${tr('홈을 간결하게 바꾸고 왼손으로 체크하거나 남은 실천부터 봐요.')}</li>
    <li>${tr('날짜를 밀어 옮기고, 월을 눌러 놓친 날을 찾아요.')}</li>
    <li>${tr('목표 옆 더하기 버튼을 누르면 정해 둔 실천량만큼 쌓여요.')}</li>
    <li>${tr('집중 타이머를 큰 화면으로 보고 5분씩 연장해요.')}</li>
    <li>${tr('하루·주간·월간 회고를 임시저장하고 이어 써요.')}</li></ul></article>
    <article class="release-panel"><h3>${tr('하루한칸')} v1.1.0</h3><time datetime="2026-12-31">2026.12.31</time>
    <ul><li>${tr('맞춤 루틴에서 분야와 강도를 고르고 실천량을 조정해요.')}</li>
    <li>${tr('홈에서 여러 목표를 한 번에 기록하고 함께 되돌릴 수 있어요.')}</li>
    <li>${tr('달력에서 하루 일정을 빈날이나 휴식일로 옮겨요.')}</li>
    <li>${tr('나의 목표에서 이정표마다 나에게 줄 보상을 정해요.')}</li>
    <li>${tr('설정에서 백업과 내 기록을 비교하고 원하는 내용을 합쳐요.')}</li></ul></article>
    <article class="release-panel"><h3>${tr('하루한칸 v1.0.0')}</h3><time datetime="2026-12-31">2026.12.31</time>
    <ul><li>${tr('추천 목표 32개와 루틴 묶음으로 새해 계획을 시작해요.')}</li>
    <li>${tr('집중 타이머와 실천 달력으로 오늘의 기록과 쉬는 날을 관리해요.')}</li>
    <li>${tr('월간 리포트와 365일 실천표를 확인하고 친구에게 목표를 공유해요.')}</li>
    <li>${tr('휴대폰 홈 화면에 설치하고 오프라인에서도 기록할 수 있어요.')}</li></ul></article>`;
  async function action(act,modal,toast){
    if(act==='updates')modal(tr('업데이트 내역'),release());
    if(!web)return;
    if(act==='support')modal(tr('더 좋은 앱을 위한 후원'),support());
    if(act==='copy-account'){
      const input=document.getElementById('studio-account');
      if(!input)return;
      try{await navigator.clipboard.writeText(input.value);toast(tr('계좌번호를 복사했어요.'));}
      catch{input.closest('details').open=true;input.focus();input.select();toast(tr('선택한 번호를 직접 복사해 주세요.'));}
    }
  }
  return {links,action};
})();
