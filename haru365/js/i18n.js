// Only fixed source labels use this translator. Goal titles, notes and backups are never translated.
const I18n=(()=>{
  'use strict';
  const choices={ko:'한국어',en:'English',ja:'日本語',zh:'简体中文'};
  const key='haru.language';
  let lang='ko';
  try{
    const pref=localStorage.getItem(key);
    if(Object.hasOwn(choices,pref))lang=pref;
  }catch{}
  const ix=['en','ja','zh'].indexOf(lang);
  const text=k=>ix<0?k:(HaruMessages[k]?.[ix]??k);
  const format=(key,...args)=>text(key).replace(/\{(\d+)\}/g,(_,n)=>String(args[+n]));
  const root=document.documentElement;
  root.lang=lang==='zh'?'zh-CN':lang;
  if(lang!=='ko'){
    // Runs before the app mounts. This scope contains only the HTML shell, never any user content.
    for(const node of document.querySelectorAll('header *,footer *,.skip,dialog button,head title,head meta[content]')){
      for(const attr of ['aria-label','title','content']){
        if(node.hasAttribute(attr))node.setAttribute(attr,text(node.getAttribute(attr)));
      }
      for(const child of node.childNodes){
        if(child.nodeType===3&&child.nodeValue.trim())child.nodeValue=text(child.nodeValue);
      }
    }
  }
  function choose({icon,blocked,toast,demo}){
    const target=document.getElementById('language');
    target.innerHTML=icon('globe')+`<select aria-label="${text('언어 선택')}" id="language-choice">${Object.entries(choices).map(([code,name])=>`<option lang="${code}" value="${code}" ${code===lang?'selected':''}>${name}</option>`).join('')}</select>`+icon('down');
    const select=target.querySelector('select');
    select.onchange=()=>{
      if(!Object.hasOwn(choices,select.value)||select.value===lang)return;
      if(blocked()){select.value=lang;toast(text('기록을 먼저 백업한 뒤 다시 열어 주세요.'));return;}
      try{
        localStorage.setItem(key,select.value);
        if(demo())sessionStorage.setItem('haru.preview','1');
        location.reload();
      }catch{select.value=lang;toast(text('이 브라우저에서는 언어 설정을 저장할 수 없어요.'));}
    };
  }
  function resumeDemo(){
    try{
      const resume=sessionStorage.getItem('haru.preview');
      sessionStorage.removeItem('haru.preview');return resume==='1';
    }catch{return false;}
  }
  return {text,format,lang,choose,resumeDemo};
})();
