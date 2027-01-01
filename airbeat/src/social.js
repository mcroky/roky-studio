(function(root){
  'use strict';
  const A=root.Air||(typeof require==='function'?require('./engine.js'):null);
  const {tracks,levels,chart,clamp}=A;
  const moves=typeof module!=='undefined'&&module.exports?require('./moves.js'):A.moves;
  const base='https://mcroky.github.io/roky-studio/airbeat/';
  const dayKey=(timestamp=Date.now())=>Math.floor((timestamp+9*3600000)/86400000);
  const formatDay=key=>new Date(key*86400000).toISOString().slice(0,10);
  const stars=bits=>[1,2,4].filter(bit=>bits&bit).length;
  const commas=num=>num.toLocaleString('en-US');
  function today(key=dayKey()){
    // Rotate every song once before repeating. Seven is coprime to the 100-track library.
    const epoch=dayKey(Date.UTC(2027,0,1));
    const slot=key-epoch;
    const song=slot<0?tracks[(key*3+2)%5]:tracks[(slot*7+5)%tracks.length];
    const level=slot<0?[1,0,1,2,0,1,1][key%7]:[1,0,2][((slot%tracks.length)+Math.floor(slot/tracks.length))%3];
    const n=chart(song,level).length;
    return {type:'daily',key,song,level,targets:[600000,Math.min(40,Math.ceil(n*.21)),Math.ceil(n*.64)]};
  }
  function updateDay(days,challenge,s){
    const [score,combo,perfect]=challenge.targets;
    const mask=(s.score>=score?1:0)|(s.maxCombo>=combo?2:0)|(s.count[0]>=perfect?4:0);
    const old=days[challenge.key]||{mask:0,score:0};
    const entry=days[challenge.key]={mask:old.mask|mask,score:Math.max(old.score,s.score)};
    return entry;
  }
  function progress(days,now=dayKey()){
    const clear=key=>days[key]?.mask>0;
    const total=Object.keys(days).filter(clear).length;
    let streak=0,i=clear(now)?now:now-1;
    while(clear(i--))streak++;
    return {total,streak};
  }
  function milestones(records,days){
    const list=Object.entries(records),rows=list.map(([,r])=>r);
    const scores=(id,i)=>Math.max(records[id+'_'+i+'_manual']?.score||0,records[id+'_'+i+'_cam']?.score||0);
    const clears=tracks.filter(t=>levels.some((_,i)=>scores(t.id,i)>=600000));
    const camera=list.filter(([k])=>k.endsWith('_cam')).map(([,r])=>r);
    const styles=new Set(clears.map(t=>t.style));
    const classic=tracks.slice(0,5).filter(t=>list.some(([k,s])=>k.startsWith(t.id+'_')&&s.accuracy>=75));
    const combos=rows=>Math.max(0,...rows.map(s=>s.maxCombo||0));
    return [
      [Number(clears.length>0),1],
      [combos(camera),20],
      [combos(rows),50],
      [classic.length,5],
      [Number(rows.some(r=>r.full)),1],
      [progress(days).total,3],
      [styles.size,6],
      [Math.max(...tracks.map(t=>levels.filter((_,i)=>scores(t.id,i)>=600000).length)),3],
      [Number(camera.some(r=>r.full)),1],
      [Object.values(days).filter(d=>d.mask===7).length,7],
      [tracks.filter(t=>scores(t.id,2)>=930000).length,5],
      [clears.length,30],
      [styles.size,10],
      [clears.length,tracks.length]
    ];
  }
  function earned(records,days){return milestones(records,days).map(([n,goal])=>n>=goal);}
  function invite(song,level,points,replay=null){
    if(!tracks.includes(song))return base;
    const trace=replay&&moves.ghost(replay,chart(song,level),points)?'&g='+replay:'';
    return base+'?t='+song.id+'&l='+level+'&s='+points+trace;
  }
  function invitation(search){
    const q=new URLSearchParams(search);
    const song=tracks.find(s=>s.id===q.get('t'));
    if(!song||!q.has('s')||!q.has('l')||!/^[0-2]$/.test(q.get('l'))||!/^\d{1,7}$/.test(q.get('s')))return null;
    const target=Number(q.get('s'));
    if(target>1000000)return null;
    const result={type:'versus',song,level:+q.get('l'),target};
    const ghost=q.has('g')&&moves.ghost(q.get('g'),chart(song,result.level),target);
    if(ghost)result.ghost=ghost;
    return result;
  }
  function starRow(mask){
    return '<span class="stars" aria-label="'+A.t('stars',stars(mask))+'">'+[0,1,2].map(i=>
      '<span class="'+(mask&(1<<i)?'lit':'')+'">'+A.icon('star')+'</span>').join('')+'</span>';
  }
  function challengeHTML(c){
    const {t,pref,icon,cover}=A;
    const daily=c.type==='daily';
    const entry=pref.days[c.key]||{mask:0,score:0};
    const {streak,total}=progress(pref.days);
    return '<div class="todayRow"><div class="cover" style="'+cover(c.song.art)+'"></div>'+
      '<div><small>'+(daily?formatDay(c.key)+' · KST':'AIRBEAT · VS')+'</small><h3>'+c.song.title+
      '</h3><strong>'+levels[c.level]+' · '+c.song.bpm+' BPM</strong></div></div>'+
      (daily?'<div class="goalList">'+c.targets.map((goal,i)=>
        '<div class="'+(entry.mask&(1<<i)?'lit':'')+'">'+icon('star')+t(['goalScore','goalCombo','goalPerfect'][i],commas(goal))+
        (entry.mask&(1<<i)?icon('check'):'')+'</div>').join('')+'</div>'+
        '<div class="miniStats"><span>'+t('streak',streak)+'</span><span>'+t('totalDays',total)+'</span>'+
          (entry.score?'<span>'+t('best')+' '+commas(entry.score)+'</span>':'')+'</div>'
        :'<h3 class="target">'+t('beatScore',commas(c.target))+'</h3>')+
      '<p class="note">'+t(daily?'dailyTime':c.ghost?'ghostIn':'vsInfo')+'</p>'+
      '<button class="btn primary" data-contest="cam">'+icon('camera')+t('camera')+'</button>'+
      '<button class="btn ghost" data-contest="manual">'+icon('pad')+t('manual')+'</button>';
  }
  function badgesHTML(){
    const {t,icon,pref}=A;
    const badges=milestones(pref.records,pref.days);
    const symbols=['star','camera','equal','list','trophy','check','globe','queue','shield','timer','bolt','crown','disc','star'];
    return '<div class="badgeGrid">'+badges.map(([n,goal],i)=>{
      const v=n>=goal;
      const progress=goal===1?'':'<small class="medalProgress"><span><i style="width:'+Math.min(100,100*n/goal)+'%"></i></span>'+
        Math.min(n,goal)+' / '+goal+'</small>';
      return '<div class="badge '+(v?'lit':'')+'">'+icon(symbols[i])+'<strong>'+t('badge'+i)+'</strong><span>'+t('rule'+i)+'</span>'+
        progress+(v?'<b aria-label="'+t('unlocked')+'">'+icon('check')+'</b>':'')+'</div>';
    }).join('')+'</div>';
  }

  async function imageFrom(url){
    const img=new Image();
    await new Promise((ok,err)=>{img.onload=ok;img.onerror=err;img.src=url;});
    return img;
  }
  function drawCode(c,url,x,y,size){
    const qr=root.qrcode(0,'M');
    qr.addData(url,'Byte');qr.make();
    const count=qr.getModuleCount();
    const scale=Math.floor(size/(count+8));
    const pad=Math.floor((size-scale*count)/2);
    c.fillStyle='#fff';c.fillRect(x,y,size,size);
    c.fillStyle='#031019';
    for(let i=0;i<count;i++)for(let j=0;j<count;j++){
      if(qr.isDark(i,j))c.fillRect(x+pad+scale*j,y+pad+scale*i,scale,scale);
    }
  }
  async function card(song,level,mode,result){
    const url=invite(song,level,result.score,result.replay);
    const {t}=A;
    const sheet=document.createElement('canvas');
    sheet.width=1080;sheet.height=1350;
    const c=sheet.getContext('2d');
    const hero=getComputedStyle(document.querySelector('.keyart')).backgroundImage;
    const src=hero.match(/url\(["']?(.+?)["']?\)/)?.[1];
    const img=await imageFrom(src);
    await document.fonts.load('italic 800 100px Race');
    const ink='#081526',aqua='#16f6ec',yellow='#fff323';
    const write=(txt,x,y,size,color,style='race',align='left',max=950)=>{
      c.font=style==='race'?'italic 800 '+size+'px Race,Impact,sans-serif':style+' '+size+'px Pretendard,Arial,sans-serif';
      c.fillStyle=color;c.textAlign=align;c.textBaseline='alphabetic';c.fillText(txt,x,y,max);
    };
    c.fillStyle=ink;c.fillRect(0,0,1080,1350);
    c.drawImage(img,0,0,1080,1080*img.height/img.width);
    const tint=c.createLinearGradient(0,0,690,0);
    tint.addColorStop(0,'#041329ee');tint.addColorStop(.72,'#04132928');tint.addColorStop(1,'#04132900');
    c.fillStyle=tint;c.fillRect(0,0,1080,620);
    const slash=(color,offset)=>{
      c.beginPath();c.moveTo(0,524+offset);c.lineTo(1080,454+offset);
      c.lineTo(1080,1350);c.lineTo(0,1350);c.fillStyle=color;c.closePath();c.fill();
    };
    slash(aqua,-17);slash(ink,0);
    c.save();c.translate(43,156);c.rotate(-.049);
    write('AIR',-3,4,130,aqua);
    write('AIR',0,0,130,'#fff');
    const left=c.measureText('AIR').width;
    write('BEAT',left-2,0,130,yellow);c.restore();
    write('ROKY STUDIO',60,218,29,'#cfe0ed','850');
    const player=A.career.status(A.pref.career.xp);
    write('LV '+player.level+'   /   '+player.title.toUpperCase(),60,263,28,yellow,'850','left',440);
    write(song.custom?'MY TRACK':song.title,60,645,112,'#fff','race','left',700);
    write(levels[level]+'   /   '+(mode==='cam'?'CAMERA':'KEY · TOUCH')+'   /   '+song.bpm+' BPM',65,702,31,aqua,'840','left',700);
    write(result.rating,990,728,237,'#08717b','race','right',223);
    write(result.rating,996,719,237,yellow,'race','right',223);
    c.fillStyle='#34455d';c.fillRect(62,766,956,2);
    write(commas(result.score),50,970,218,'white','race','left',856);
    write(result.full?'FULL COMBO':'SCORE',1016,866,29,yellow,'880','right',201);
    write('ACCURACY',66,1066,29,'#a3bad4','800');
    write('MAX COMBO',412,1066,29,'#a3bad4','800');
    write(result.accuracy.toFixed(1)+'%',61,1154,90,'#fff');
    write(String(result.maxCombo),410,1154,90,'#fff');
    write('PERFECT   '+result.count[0]+'    /    GREAT   '+result.count[1],66,1226,29,aqua,'800');
    write(song.custom?'AIRBEAT · ROKY STUDIO':t('beatScore',commas(result.score)),66,1300,36,yellow,'850','left',673);
    drawCode(c,url,774,1032,244);
    return new Promise((ok,err)=>sheet.toBlob(blob=>blob?ok(blob):err(Error('PNG')),'image/png'));
  }
  const api={base,dayKey,stars,today,updateDay,progress,milestones,earned,invite,invitation,challengeHTML,badgesHTML,starRow,card};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else A.social=api;
})(globalThis);
