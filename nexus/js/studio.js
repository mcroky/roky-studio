'use strict';
// Keep the offline logo linked to the world map. On the web the same mark
// opens the studio menu from both the lobby and the story header.
function studioBrand(wordmark){
  const planet='<img src="assets/nexus.svg" alt="">';
  if(location.protocol==='file:')return `<a href="#map" class="brand" aria-label="세계관 지도">${planet}${wordmark}</a>`;
  const home='https://mcroky.github.io/roky-studio/';
  const copy={
    ko:['로키 스튜디오 메뉴','닫기','← 로키 스튜디오로 돌아가기','세계관 지도','의견 보내기','업데이트','전자책','새 탭에서 열기',
      '스토리에서 여섯 영웅의 전용 장비와 스킬을 찾아보세요. 처음에는 전투 배우기 11단계로 결정 70개와 장비 2개를 받을 수 있어요.',
      '진도와 장비는 이 브라우저에 저장됩니다. 사이트 데이터를 지우면 기록도 사라집니다.'],
    en:['Roky Studio menu','Close','← Back to Roky Studio','World map','Feedback','Updates','E-books','Opens in a new tab',
      'Fight through six hero stories to unlock exclusive gear and skills. The 11 introductory lessons award 70 crystals and two items.',
      'Progress and equipment are saved in this browser. Clearing site data erases your progress. The game is in Korean.'],
    ja:['Roky Studio メニュー','閉じる','← Roky Studio に戻る','世界地図','ご意見','更新履歴','電子書籍','新しいタブで開く',
      '6人の物語で戦い、専用装備とスキルを手に入れましょう。全11ステップの練習で結晶70個と装備2点を獲得できます。',
      '進捗と装備はこのブラウザに保存されます。サイトデータを消すと記録も失われます。ゲーム本編は韓国語です。'],
    zh:['Roky Studio 菜单','关闭','← 返回 Roky Studio','世界地图','意见反馈','更新日志','电子书','在新标签页中打开',
      '在六位英雄的故事中战斗，解锁专属装备和技能。完成 11 步新手训练可获得 70 颗水晶和两件装备。',
      '进度与装备保存在此浏览器中。清除网站数据会删除记录。游戏正文为韩语。']
  };
  let lang='ko';
  try{
    const saved=localStorage.getItem('nexus.studio.lang');
    if(Object.hasOwn(copy,saved))lang=saved;
  }catch{}
  const sheet=document.createElement('dialog');
  sheet.id='rk-menu';
  sheet.setAttribute('aria-labelledby','rk-title');
  document.body.append(sheet);
  function render(){
    const [title,close,back,map,feedback,updates,ebook,external,about,save]=copy[lang];
    const link=(href,label,profile=false)=>`<a href="${href}" target="_blank" rel="${profile?'me ':''}noopener noreferrer"
      aria-label="${label} · ${external}"${label===ebook?' data-web-only-commerce':''}>${label} ↗</a>`;
    sheet.lang=lang;
    sheet.innerHTML=`<div class="rk-head"><b id="rk-title">${title}</b>
      <button type="button" aria-label="${close}" autofocus>×</button></div>
      <div class="rk-lang">${['한국어','English','日本語','简体中文'].map((label,i)=>{
        const k=Object.keys(copy)[i];
        return `<button type="button" data-language="${k}" lang="${k}" aria-pressed="${lang===k}">${label}</button>`;
      }).join('')}</div>
      <a class="rk-home" href="${home}">${back}</a>
      <div class="rk-about"><b>NEXUS　v1.1.0　·　2027.01.01</b><p>${about}</p></div>
      <nav><a href="#map">${map}</a>${link(home+'#feedback',feedback)}${link(home+'#nexus-release',updates)}
      ${link('https://litt.ly/roky.studio',ebook)}${link('https://x.com/loki60542','X',true)}
      ${link('https://www.threads.com/@loki60542','Threads',true)}</nav>
      <p class="rk-info">${save}</p>`;
  }
  document.addEventListener('click',e=>{
    if(!e.target.closest('.rk-launch')||sheet.open)return;
    render();sheet.showModal();
  });
  sheet.addEventListener('click',e=>{
    const key=e.target.dataset.language;
    if(key){
      lang=key;
      try{localStorage.setItem('nexus.studio.lang',lang);}catch{}
      render();
      sheet.querySelector('[aria-pressed=true]').focus();
    }else if(e.target===sheet||e.target.closest('button,a[href="#map"]'))sheet.close();
  });
  sheet.addEventListener('keydown',e=>e.stopPropagation());
  window.addEventListener('hashchange',()=>{if(sheet.open)sheet.close();});
  return `<button type="button" class="brand rk-launch" aria-haspopup="dialog" aria-controls="rk-menu" aria-label="NEXUS · Roky Studio 메뉴">
    ${planet}<span>${wordmark}<small>Roky Studio ⌄</small></span></button>`;
}
