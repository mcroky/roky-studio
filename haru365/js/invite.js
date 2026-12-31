// An invitation is a plan, never a backup. Accept only the five public fields below.
const Invite=(()=>{
  'use strict';
  const {tr}=Year;
  const base='https://mcroky.github.io/roky-studio/haru365/';
  const {btn,icon,box,esc,weekly}=Kit;
  const durations=[7,30,100,365];
  const bad=()=>{throw Error(tr('하루한칸 초대 링크가 올바른지 확인해 주세요.'));};
  const spanLabel=n=>n===365?tr('연말까지'):n+tr('일');
  function pack(items,span){
    const raw=JSON.stringify([1,span,items.map(g=>[g.title,g.cat,g.amount,g.unit,g.week])]);
    const code=btoa(String.fromCharCode(...new TextEncoder().encode(raw))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
    const url=base+'#join/'+code;
    parse(url,0);
    return url;
  }
  function parse(input,now){
    try{
      const http=input.startsWith(base)?input.slice(base.length):input;
      if(!/^#join\/[a-zA-Z0-9_-]{1,1400}$/.test(http))bad();
      const raw=atob(http.slice(6).replaceAll('-','+').replaceAll('_','/'));
      const json=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(raw,c=>c.charCodeAt(0))));
      if(!Array.isArray(json)||json.length!==3||json[0]!==1||!durations.includes(json[1]))bad();
      const [_,span,entries]=json;
      if(!Array.isArray(entries)||entries.length<1||entries.length>3)bad();
      const items=entries.map(row=>{
        if(!Array.isArray(row)||row.length!==5)bad();
        const [title,cat,amount,unit,week]=row;
        if(typeof title!=='string'||!title.trim()||title.length>42||!Number.isInteger(cat)||cat<0||cat>7)bad();
        if(typeof unit!=='string'||unit.length>6||/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(title+unit))bad();
        if(typeof week!=='string'||!/^[0-6]{1,7}$/.test(week)||[...new Set(week)].sort().join('')!==week)bad();
        const item={title:title.trim(),cat,amount,unit:unit.trim(),week};
        Year.validateGoal(Year.create(item,0));
        return item;
      });
      return {name:tr('함께하는 새해 목표'),theme:'summer',items,span,start:Year.clamp(now),invite:true};
    }catch{bad();}
  }
  function qr(link){
    const code=qrcode(0,'M');
    code.addData(link,'Byte');code.make();return code;
  }
  function drawCode(ctx,code,x,y,width){
    const cells=code.getModuleCount(),size=Math.floor(width/(cells+8));
    if(!size)throw Error(tr('초대할 목표 수를 줄여 주세요.'));
    const origin=Math.round((width-size*cells)/2);
    ctx.fillStyle='#fff';ctx.fillRect(x,y,width,width);
    ctx.fillStyle='#0a201b';
    for(let r=0;r<cells;r++)for(let c=0;c<cells;c++)if(code.isDark(r,c))ctx.fillRect(x+origin+c*size,y+origin+r*size,size,size);
  }
  async function poster(link,items,span){
    const canvas=document.createElement('canvas');
    canvas.width=1080;canvas.height=1350;
    const c=canvas.getContext('2d'),image=new Image(),install=!items;
    image.src=ART.sunrise;
    await Promise.all([image.decode(),document.fonts.load('720 58px Haru',tr('하루한칸'))]);
    c.fillStyle='#fffaf1';c.fillRect(0,0,1080,1350);
    const height=390,cut=image.width*height/1080;
    c.drawImage(image,0,Math.max(0,(image.height-cut)*.44),image.width,cut,0,0,1080,height);
    c.textAlign='center';
    const line=(txt,y,font,color='#163d32')=>{c.font=font+'px Haru, sans-serif';c.fillStyle=color;c.fillText(txt,540,y,956);};
    line(install?tr('하루한칸 2027'):tr('함께하는 365일 챌린지'),481,'820 63');
    line(install?tr('휴대폰으로 스캔하고 홈 화면에 추가하세요.'):spanLabel(span)+' · '+items.length+tr('개 목표에 초대합니다'),548,'610 38','#9c441d');
    drawCode(c,qr(link),255,575,570);
    if(install){
      line(tr('새해의 작은 실천을 하루에 한 칸씩'),1216,'670 43');
      line('ROKY STUDIO    /    2027',1290,'660 28','#48715e');
    }else{
      items.forEach((g,i)=>line(g.title,1199+(3-items.length)*23+i*48,'680 37'));
    }
    return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error(tr('이미지 저장 공간을 확인해 주세요.'))),'image/png'));
  }
  function banner(s){
    const has=s.data.goals.some(g=>g.archived==null);
    return `<section class="invite-box"><div class="invite-copy">
      <div class="invite-design">${Growth.patch(4)}${Growth.patch(3)}</div>
      <div><h2>${tr('친구와 함께 시작해요')}</h2><p>${tr('목표는 함께 정하고, 기록은 각자 보관해요.')}</p></div></div>
      <div class="invite-actions">${btn('join',icon('link')+tr('초대 링크 열기'),'secondary')}
        ${has?btn('invite',icon('people')+tr('친구 초대'),'primary'):''}</div></section>`;
  }
  function editor(s,ids,span){
    return `<form id="invite-form"><p class="invite-help">${tr('공유할 목표를 최대 3개 골라 주세요.')}</p>
      <div class="pack-choice invite-picks">${s.data.goals.filter(g=>g.archived==null).map(g=>
        `<label>${box(g.cat)}<span><strong>${esc(g.title)}</strong><small>${weekly(g)}</small></span>
        <input type="checkbox" name="include" value="${g.id}" ${ids.includes(g.id)?'checked':''}></label>`).join('')}</div>
      <div class="field"><label for="invite-length">${tr('친구에게 제안할 기간')}</label><select name="span" id="invite-length">
        ${durations.map(n=>'<option value="'+n+'" '+(span===n?'selected':'')+'>'+spanLabel(n)+'</option>').join('')}</select></div>
      <p class="hint">${tr('링크와 QR에는 목표 이름, 분야, 요일, 목표량과 단위, 제안한 기간이 들어갑니다. 실천 기록이나 회고는 들어가지 않아요.')}</p>
      <p class="error" role="alert"></p><button class="primary wide">${icon('link')}${tr('초대장 만들기')}</button></form>`;
  }
  function joinForm(){
    return `<form id="join-form"><div class="field label-first"><label for="join-code">${tr('받은 초대 링크')}</label>
      <textarea id="join-code" name="link" maxlength="1550" rows="4" placeholder="${tr('하루한칸 초대 링크를 붙여 넣어 주세요.')}" required></textarea></div>
      <p class="hint">${tr('내용을 확인하고 원하는 목표만 추가할 수 있습니다.')}</p><p class="error" role="alert"></p>
      <button class="primary wide">${tr('목표 확인하기')}</button></form>`;
  }
  function preview(link,items,span){
    return `<div class="invite-preview"><div class="invite-sunset"><h3>${tr('함께하는 새해 목표')}</h3><p>${spanLabel(span)} · ${items.length}${tr('개 목표')}</p></div>
      <canvas id="join-qr" width="680" height="680" role="img" aria-label="${tr('초대 링크 QR 코드')}"></canvas>
      <div class="shared-goals">${items.map(g=>'<p><b>'+esc(g.title)+'</b><span>'+weekly(g)+'</span></p>').join('')}</div>
      <input class="public-link" aria-label="${tr('초대 링크')}" value="${esc(link)}" readonly>
      <div class="row-buttons">${btn('copy-invite',icon('link')+tr('링크 복사'),'primary')}${btn('png-invite',icon('save')+tr('초대장 저장'),'secondary')}</div>
      <div class="invite-links">${btn('edit-invite',tr('목표 다시 선택'),'plain')}${navigator.share?btn('send-invite',icon('share')+tr('공유'),'plain'):''}</div>
      <p class="error" role="alert"></p></div>`;
  }
  function bind({s,$,modal,toast,error,library}){
    let state=null;
    function receive(link){
      try{library.open(parse(link.trim(),s.now));}
      catch(e){modal(tr('초대 링크 열기'),joinForm());error(e);}
    }
    function submit(f){
      const data=new FormData(f);
      if(f.id==='join-form'){receive(data.get('link'));return;}
      const ids=data.getAll('include'),span=+data.get('span');
      if(ids.length>3||!ids.length)throw Error(tr('한 번에 목표 1~3개를 선택해 주세요.'));
      const items=s.data.goals.filter(g=>ids.includes(g.id));
      const link=pack(items,span);
      state={ids,link,span,items};
      modal(tr('나의 초대장'),preview(link,items,span));
      drawCode($('#join-qr').getContext('2d'),qr(link),0,0,680);
    }
    async function action(act,g){
      try{
        if(act==='join'){modal(tr('초대 링크 열기'),joinForm());return;}
        if(act==='invite'){
          modal(tr('친구 초대'),editor(s,g?[g.id]:[],30));return;
        }
        const {link,ids,items,span}=state;
        if(act==='edit-invite')modal(tr('친구 초대'),editor(s,ids,span));
        if(act==='png-invite')Records.download(await poster(link,items,span),tr('하루한칸-초대장.png'));
        if(act==='send-invite')await navigator.share({title:tr('하루한칸 2027'),url:link});
        if(act==='copy-invite'){
          try{await navigator.clipboard.writeText(link);toast(tr('초대 링크를 복사했어요.'));}
          catch{const input=$('.public-link');if(input){input.focus();input.select();toast(tr('선택한 링크를 복사해 주세요.'));}}
        }
      }catch(e){if(e.name!=='AbortError')error(e);}
    }
    return {action,receive,submit};
  }
  return {base,pack,parse,banner,bind,qr,drawCode,poster};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Invite;
