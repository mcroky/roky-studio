const Cards=(()=>{
  const {tr}=Year;
  const {btn,esc,icon}=Kit;
  const {days,stats,weekNames,value}=Year;
  const assets={};
  const paper={sunrise:'#fff9eb',spring:'#fff6f1',summer:'#f4fbf5',autumn:'#fffaed',winter:'#f5f9ff'};
  function load(name){
    if(!assets[name]){
      const img=new Image();
      img.src=ART[name];
      assets[name]=img.decode().then(()=>img);
    }
    return assets[name];
  }
  function editor(s,g){
    const kind=s.page==='growth'&&s.view==='recap'?'month':g?'promise':'progress',choices=[['promise',tr('새해 다짐')],['progress',tr('실천 인증')],['month',Year.monthToken(s.plot)+tr('월 결산')],['badges',tr('배지 모음')]];
    return `<div class="studio">
      <div class="preview"><span>${tr('이미지 준비 중…')}</span><img id="proof" alt="${tr('공유 카드 미리보기')}" hidden></div>
      <div id="controls"><label for="kind">${tr('카드 종류')}</label>
      <select id="kind">${choices.map(([k,n])=>`<option value="${k}" ${kind===k?'selected':''}>${n}</option>`).join('')}</select>
      <label for="headline">${tr('공개할 문구')} <small>${tr('최대 42자')}</small></label>
      <input id="headline" maxlength="42" value="${esc(g?.title||tr('나의 365일 챌린지'))}">
      <label for="palette">${tr('배경 그림')}</label>
      <select id="palette">${Object.entries(Records.themes).map(([key,[name]])=>`<option value="${key}" ${Records.themeOf(s)===key?'selected':''}>${name}</option>`).join('')}</select>
      <label for="shape">${tr('이미지 크기')}</label><select id="shape"><option value="1350">${tr('피드용 4:5 · 1080 × 1350')}</option><option value="1920">${tr('세로형 9:16 · 1080 × 1920')}</option></select>
      <p class="hint" id="card-info"></p>
      <p class="error" role="alert"></p>
      <div class="row-buttons"><button type="button" class="primary" id="get-image" disabled>${icon('save')} ${tr('PNG 저장')}</button>
      <button type="button" class="secondary" id="share-image" disabled hidden>${icon('share')} ${tr('공유')}</button></div>
      <button class="plain wide" id="copy-text" disabled>${icon('copy')}${tr('문구 복사')}</button></div>
    </div>`;
  }
  function publicInfo(s,g,kind){
    if(kind==='badges'){
      const list=Growth.progress(s.data,s.now).filter(b=>b.earned);
      return {list,overline:tr('2027  /  나의 도전 배지'),line:list.length+tr('개의 배지를 모았어요')};
    }
    const goals=g?[g]:s.data.goals;
    const totals=kind==='month'?Growth.monthly(goals,s.now)[s.plot]:stats(goals,s.now);
    if(kind==='promise'){
      const duration=g?days[g.start].iso.replaceAll('-','.')+' — '+days[g.end].iso.replaceAll('-','.'):'2027.01.01 — 2027.12.31';
      const rule=g?weekNames(g.week)+(g.unit?' · '+value(g.amount)+g.unit:''):tr('매일 한 칸씩, 나만의 속도로');
      return {overline:tr('2027  /  새해 다짐'),line:rule,duration,caption:g?`${tr('총')} `+value(totals.planned)+tr('번의 실천을 약속합니다.'):tr('올해의 작은 약속을 시작합니다.')};
    }
    const metrics=[[tr('실천한 날'),totals.active+tr('일')],[tr('최장 연속'),totals.longest+tr('일')],[tr('실천율'),totals.total?totals.rate+'%':'—']];
    return {overline:kind==='month'?'2027  /  '+Year.monthToken(s.plot)+tr('월 결산'):tr('2027  /  실천 기록'),line:metrics.map(([k,v])=>k+' '+v).join(' · '),metrics,caption:`${tr('채운 목표')} `+value(totals.count)+tr('회')};
  }
  function description(s,g,opt){
    const info=publicInfo(s,g,opt.kind);
    return [s.demo?tr('[체험용 예시]'):'',info.overline,opt.headline,info.line,info.duration,info.caption,tr('#하루한칸 #365일챌린지')].filter(Boolean).join('\n');
  }
  function layout(c,text,width){
    const words=text.split(/\s+/),lines=[];
    let line='';
    for(let word of words){
      const next=(line+' '+word).trim();
      if(c.measureText(next).width<=width){line=next;continue;}
      if(line){lines.push(line);line='';}
      for(const char of word){
        if(c.measureText(line+char).width>width){lines.push(line);line='';}
        line+=char;
      }
    }
    if(line)lines.push(line);
    return lines;
  }
  async function paint(s,g,opt){
    const {kind,headline,theme,height:H}=opt;
    const canvas=document.createElement('canvas');
    const W=1080,story=H>1400;
    canvas.width=W;canvas.height=H;
    const c=canvas.getContext('2d');
    const [bg,sheet]=await Promise.all([load(theme),load('patches'),document.fonts.load('700 66px Story',tr('오늘의 기록')),document.fonts.load('600 44px Haru',tr('실천'))]);
    const info=publicInfo(s,g,kind),ink='#143e32',mute='#52665c',accent='#b34a20';
    const cut=story?1000:610,offset=story?435:0;
    c.fillStyle=paper[theme];c.fillRect(0,0,W,H);
    function say(str,x,y,font,col,max=920,align='center'){
      c.fillStyle=col;c.font=font;c.textAlign=align;c.fillText(str,x,y,max);
    }
    const cropW=bg.height*W/cut;
    const cropX=Math.max(0,Math.min(bg.width-cropW,bg.width*.79-cropW*.68));
    c.drawImage(bg,cropX,0,cropW,bg.height,0,0,W,cut);
    const fade=c.createLinearGradient(0,cut*.79,0,cut);
    fade.addColorStop(0,paper[theme]+'00');fade.addColorStop(1,paper[theme]);
    c.fillStyle=fade;c.fillRect(0,0,W,cut+1);
    c.fillStyle=ink;c.fillRect(72,650+offset,54,4);
    say(info.overline,148,662+offset,'700 34px Haru',accent,765,'left');
    if(s.demo)say(tr('체험용'),1008,662+offset,'600 30px Haru',mute,130,'right');
    let size=76,lines;
    do{
      c.font='700 '+size+'px Story';
      lines=layout(c,headline,930);
      if(lines.length<=2||size<=35)break;
      size-=2;
    }while(true);
    const first=offset+813-(lines.length-1)*size*.62;
    lines.forEach((v,i)=>say(v,72,first+i*size*1.32,'700 '+size+'px Story',ink,936,'left'));
    if(kind==='badges'){
      const earned=info.list,visible=earned.slice(-7);
      say(earned.length?`${tr('도전 배지')}  `+earned.length+' / 12':tr('첫 배지를 향해'),72,957+offset,'650 42px Haru',ink,906,'left');
      if(!earned.length)visible.push({i:0});
      const tile=sheet.width/4,r=visible.length>6?59:70;
      visible.forEach((b,j)=>{
        const x=72+r+j*(2*r+14),y=1077+offset;
        c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.clip();
        if(!earned.length)c.globalAlpha=.3;
        c.drawImage(sheet,tile*(b.i%4),tile*Math.floor(b.i/4),tile,tile,x-r*1.04,y-r*1.04,r*2.08,r*2.08);
        c.restore();
      });
    }else if(kind==='promise'){
      say(info.line,72,965+offset,'700 51px Haru',ink,930,'left');
      say(info.duration,72,1049+offset,'540 40px Haru',mute,935,'left');
      say(info.caption,72,1116+offset,'500 37px Haru',mute,935,'left');
    }else{
      info.metrics.forEach(([label,n],i)=>{
        const x=72+315*i;
        say(label,x,954+offset,'550 35px Haru',mute,284,'left');
        say(n,x,1045+offset,'790 72px Haru',ink,286,'left');
      });
      say(info.caption,72,1133+offset,'540 35px Haru',mute,927,'left');
    }
    c.fillStyle='#2147343a';c.fillRect(72,H-147,936,2);
    c.fillStyle='#e96a30';c.beginPath();c.arc(95,H-89,17,0,Math.PI*2);c.fill();
    c.fillStyle=ink;c.beginPath();c.moveTo(66,H-67);c.lineTo(85,H-93);c.lineTo(106,H-67);c.fill();
    say(tr('하루한칸'),133,H-67,'800 43px Haru',ink,280,'left');
    say(tr('365일 챌린지'),1008,H-68,'600 36px Haru',mute,450,'right');
    return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error(tr('이미지 저장 공간을 확인해 주세요.'))),'image/png'));
  }

  function bind(s,g,error,toast){
    const get=k=>document.querySelector('#'+k), preview=get('proof'),fields=get('controls'),
      save=get('get-image'),copy=get('copy-text'),share=get('share-image');
    let timer,revision=0,url,file,caption;
    async function repaint(){
      const seq=++revision;
      const opt={kind:get('kind').value,headline:get('headline').value.trim()||tr('나의 365일 챌린지'),theme:get('palette').value,height:+get('shape').value};
      get('card-info').textContent=(g&&opt.kind!=='badges'?`${tr('선택한 목표 기준입니다.')} `:`${tr('모든 목표를 기준으로 합니다.')} `)+tr('회고와 개인 메모는 제외됩니다.');
      try{
        const blob=await paint(s,g,opt);
        if(seq!==revision||!fields.isConnected)return;
        if(url)URL.revokeObjectURL(url);
        url=URL.createObjectURL(blob);
        preview.src=url;preview.hidden=false;
        preview.previousElementSibling.hidden=true;
        file=new File([blob],tr('하루한칸-2027-')+opt.kind+'.png',{type:'image/png'});
        caption=description(s,g,opt);
        save.disabled=share.disabled=copy.disabled=false;
        share.hidden=!navigator.canShare?.({files:[file]});
      }catch(e){if(seq===revision)error(e);}
    }
    fields.addEventListener('input',()=>{
      revision++;
      save.disabled=share.disabled=copy.disabled=true;
      clearTimeout(timer);timer=setTimeout(repaint,150);
    });
    save.onclick=()=>Records.download(file,file.name);
    share.onclick=async()=>{
      try{await navigator.share({files:[file]});}catch(e){if(e.name!=='AbortError')error(Error(tr('이 기기에서는 공유 대신 PNG 저장을 이용해 주세요.')));}
    };
    copy.onclick=async()=>{
      try{
        await navigator.clipboard.writeText(caption);
        toast(tr('카드 문구를 복사했어요.'));
      }catch{
        const area=document.createElement('textarea');
        area.readOnly=true;area.value=caption;
        fields.append(area);area.select();
        if(document.execCommand('copy')){area.remove();toast(tr('카드 문구를 복사했어요.'));}
        else toast(tr('입력칸의 문구를 선택해 복사해 주세요.'));
      }
    };
    repaint();
    return {clear(){revision++;clearTimeout(timer);if(url)URL.revokeObjectURL(url);}};
  }
  return {editor,bind,paint,description};
})();
