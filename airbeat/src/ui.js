(function(A){
  'use strict';
  const $=id=>document.getElementById(id);
  const all=(s,n=document)=>Array.from(n.querySelectorAll(s));
  const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths={
    heart:'M12 21S2 15 2 8.5C2 3.1 8.5 1 12 6c3.5-5 10-2.9 10 2.5C22 15 12 21 12 21Z',
    disc:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M12 5a7 7 0 0 0-7 7m14 0a7 7 0 0 1-7 7',
    shuffle:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3M18 3l3 3-3 3',
    queue:'M3 5h14M3 10h10M3 15h8M15 13l7 4-7 4Z',
    find:'M16 10a6.7 6.7 0 1 1-13.4 0A6.7 6.7 0 1 1 16 10ZM14.3 15 21 21',
    lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3m-4 5v2',
    bolt:'M14 2 4 14h7l-1 8 10-13h-7Z',
    crown:'M3 7l5 4 4-8 4 8 5-4-2 11H5ZM6 21h12',
    back:'M20 12H4m7-7-7 7 7 7',
    globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20Z',
    sound:'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
    silent:'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6',
    expand:'M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5m-6 0H4a1 1 0 0 1-1-1v-5',
    shrink:'M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6',
    settings:'M9.8 2h4.4l.7 2.45 2.2 1.25 2.45-.58 2.2 3.76-1.75 1.8v2.64l1.75 1.8-2.2 3.76-2.45-.58-2.2 1.25L14.2 22H9.8l-.7-2.45-2.2-1.25-2.45.58-2.2-3.76L4 13.32v-2.64l-1.75-1.8 2.2-3.76 2.45.58 2.2-1.25ZM15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0',
    equal:'M3 10v4m4-8v12m5-16v20m5-15v10m4-7v4',
    play:'M7 4.5 20 12 7 19.5Z',pause:'M6 5h3v14H6zM15 5h3v14h-3z',
    list:'M2 5h13M2 10h10M2 15h6M17 17v-9l5 2m-5 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    camera:'M4 5.5h9A2 2 0 0 1 15 7.5v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM15 10l7-4v12l-7-4',
    pad:'M6 6.5q-2 .4-3 4L1.8 17q0 4 3.2 2l3-3h8l3 3q3.2 2 3.2-2L21 10.5q-1-4-3-4H6ZM8 9.3v4m-2-2h4m5 .9h.1m2.4-2.2h.1',
    fast:'m5 6 6 6-6 6m8-12 6 6-6 6',
    help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9.1 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14m0 3h.01',
    trophy:'M6 3h12v6a6 6 0 1 1-12 0ZM6 5H2q0 7 5.5 7.5M18 5h4q0 7-5.5 7.5M12 15v5M8 21h8',
    shield:'M12 2 3.5 5v6c0 4.7 2.7 8.4 8.5 11 5.8-2.6 8.5-6.3 8.5-11V5ZM8 12l3 3 5-6',
    again:'M3 4v6h6M3 10a9 9 0 1 1 .8 6',
    home:'M3 10 12 2l9 8v11h-6v-7H9v7H3Z',
    close:'M5 5l14 14M19 5 5 19',check:'M4 12l5 5L20 6',
    eye:'M1.5 12q10.5-16 21 0-10.5 16-21 0Zm14 0a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
    off:'M2 2l20 20M4 9 1.5 12Q7 21 15 19M9 5q8-2 13.5 7l-2.4 3.5M10 10a3 3 0 0 0 4 4',
    up:'M5 15l7-7 7 7',down:'M5 9l7 7 7-7',
    next:'M9 5l7 7-7 7',add:'M12 4v16M4 12h16',
    note:'M9 17V5l12-2v12M9 8l12-2M9 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0m12-2a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
    star:'m12 2 3 6.5 7 1-5 5 1 7-6-3.2-6 3.2 1-7-5-5 7-1Z',
    timer:'M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0M10 2h4M12 14l3-4',
    share:'M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5M12 16V3m-5 5 5-5 5 5',
    save:'M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M12 15V3m-5 7 5 5 5-5'
  };
  function svg(name){
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" fill="'+(['play','pause'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(name==='fast'?2.8:2)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
  }
  const icon=name=>'<i aria-hidden="true" data-icon="'+name+'">'+svg(name)+'</i>';
  function initIcons(node=document){for(const i of all('[data-icon]',node))i.innerHTML=svg(i.dataset.icon);}
  const timeText=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');
  const cover=n=>n>=31?'--skinArt:var(--tourCover'+Math.floor((n-31)/25)+');--grid:500% 500%;--col:'+((n-31)%5*25)+'%;--row:'+(Math.floor((n-31)%25/5)*25)+'%':n>=6?'--skinArt:var(--singles);--grid:500% 500%;--col:'+((n-6)%5*25)+'%;--row:'+(Math.floor((n-6)/5)*25)+'%':'--col:'+((n%3)*50)+'%;--row:'+(n>=3?100:0)+'%';
  const scoreText=n=>String(Math.round(n)).padStart(7,'0');
  let toastId;
  function toast(message,ms=3000){
    clearTimeout(toastId);
    $('toast').textContent=message;$('toast').hidden=false;
    toastId=setTimeout(()=>$('toast').hidden=true,ms);
  }
  // Offline 1.x tabs keep their own slots. Preserve their improved scores without reviving XP grants.
  const storageKey='roky.airbeat.v3',priorKey='roky.airbeat.v2',legacyKey='roky.airbeat.v1';
  const defaults=()=>({version:3,ghosts:{},tour:A.tour.restore(),handsFree:false,lang:'ko',level:1,track:'rush',volume:85,fx:68,mute:false,latency:0,
    reach:1,visualMode:0,scenery:'auto',noteGuide:false,autoSync:true,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,hideCam:false,haptics:false,records:{},days:{},plays:0,career:A.career.restore(),favorites:[]});
  const state={notice:null, readOnly:false};
  function parseSave(raw,version=3){
    if(!raw)return null;
    const o=JSON.parse(raw);
    if(o?.version>version){if(version<3)return null;state.readOnly=true;throw Error('version');}
    if(o?.version!==version||!o.records||Array.isArray(o.records)||typeof o.records!=='object')throw Error('shape');
    const d=defaults();
    for(const k of Object.keys(d))if(typeof o[k]===typeof d[k] && !['version','records','days','career','favorites','tour','ghosts'].includes(k))d[k]=o[k];
    if(!['ko','en','ja','zh'].includes(d.lang))d.lang='ko';
    if(![0,1,2].includes(d.level))d.level=1;
    if(![0,1,2].includes(d.reach))d.reach=1;
    if(!/^(auto|shuffle|skin|1[0-9]|2[01])$/.test(d.scenery))d.scenery='auto';
    if(![0,1,2].includes(d.visualMode))d.visualMode=0;
    if(!A.tracks.some(t=>t.id===d.track))d.track='rush';
    for(const k of ['volume','fx'])d[k]=A.clamp(d[k],0,100);
    d.latency=A.clamp(d.latency,-300,300);
    for(const [key,r] of Object.entries(o.records)){
      if(!/^[a-z]+_[012]_(cam|manual)$/.test(key)||!A.tracks.some(s=>s.id===key.split('_')[0]) || !r || !Number.isInteger(r.score) || r.score<0 || r.score>1000000||!['SS','S','A','B','C','D'].includes(r.rating))continue;
      d.records[key]={score:r.score,rating:r.rating,accuracy:A.clamp(+r.accuracy||0,0,100),maxCombo:A.clamp(Math.floor(+r.maxCombo)||0,0,9999),full:!!r.full};
    }
    if(o.days && typeof o.days==='object'){
      for(const [key,day] of Object.entries(o.days)){
        if(!/^\d{5}$/.test(key)||!day||!Number.isInteger(day.mask)||day.mask<0||day.mask>7)continue;
        if(!Number.isInteger(day.score)||day.score<0||day.score>1000000)continue;
        d.days[key]={mask:day.mask,score:day.score};
      }
    }
    d.plays=Number.isSafeInteger(d.plays)?Math.max(0,d.plays):0;
    d.career=A.career.restore(o.career,d.records);
    d.tour=A.tour.restore(o.tour,d.career.xp);
    for(const [key,g] of Object.entries(o.ghosts||{})){
      if(!/^[a-z]+_[012]$/.test(key)||!Number.isSafeInteger(g?.score))continue;
      const [id,diff]=key.split('_'),song=A.tracks.find(s=>s.id===id);
      if(song&&A.moves.ghost(g.data,A.chart(song,+diff),g.score))d.ghosts[key]={data:g.data,score:g.score};
    }
    if(Array.isArray(o.favorites)){
      d.favorites=[...new Set(o.favorites.filter(id=>A.tracks.some(t=>t.id===id)))];
    }
    return d;
  }
  function readSlot(key,version){
    const raw=localStorage.getItem(key);
    try{
      const parsed=parseSave(raw,version);
      if(parsed)return parsed;
    }catch{
      if(state.readOnly)return null;
      state.notice='recovered';
      try{localStorage.setItem(key+'.damaged',raw);}catch{}
    }
    try{return parseSave(localStorage.getItem(key+'.bak'),version);}
    catch{return null;}
  }
  function loadSave(){
    try{
      const current=readSlot(storageKey,3);
      if(state.readOnly){state.notice='noSave';return defaults();}
      const prior=readSlot(priorKey,2),previous=readSlot(legacyKey,1);
      const live=current||prior||previous||defaults();
      if(current&&prior){
        Object.assign(live,A.career.combine(live,prior));
        if(prior.career.xp>live.career.xp)live.career.xp=prior.career.xp;
      }
      if(previous&&live!==previous)Object.assign(live,A.career.combine(live,previous));
      return live;
    }catch{state.notice='noSave';return defaults();}
  }
  const pref=loadSave();
  window.addEventListener('storage',e=>{
    if(!e.newValue||![storageKey,priorKey,legacyKey].includes(e.key))return;
    try{
      const fresh=parseSave(e.newValue,e.key===storageKey?3:e.key===priorKey?2:1);
      if(!fresh)return;
      Object.assign(pref,A.career.combine(pref,fresh));
      if(e.key===priorKey&&fresh.career.xp>pref.career.xp)pref.career.xp=fresh.career.xp;
      if(e.key===storageKey)for(const [key,g] of Object.entries(fresh.ghosts)){
        if(!pref.ghosts[key]||pref.ghosts[key].score<g.score)pref.ghosts[key]=g;
      }
      if(e.key===storageKey)pref.tour=A.tour.merge(fresh.tour,pref.tour,Math.max(pref.career.xp,fresh.career.xp));
      if(e.key===storageKey&&fresh.career.xp>=pref.career.xp){
        pref.career=fresh.career;pref.favorites=fresh.favorites;
        A.profile?.sync();
        if(A.world){A.world.ui.fresh=true;A.world.sync();}
      }
    }catch{
      if(state.readOnly)toast(A.t('noSave'));
    }
  });
  function save(){
    if(state.readOnly)return false;
    try{
      const raw=localStorage.getItem(storageKey);
      if(raw){
        try{if(parseSave(raw))localStorage.setItem(storageKey+'.bak',raw);}
        catch{if(state.readOnly)return false;}
      }
      localStorage.setItem(storageKey,JSON.stringify(pref));
      return true;
    }catch{
      if(state.notice!=='noSave')toast(A.t('noSave'));
      state.notice='noSave';return false;
    }
  }
  function recordKey(track,level,mode){return track.id+'_'+level+'_'+mode;}
  function record(track,level,mode,summary){
    if(track.custom)return false;
    pref.plays++;
    const key=recordKey(track,level,mode);
    const last=pref.records[key];
    const better=!last||summary.score>last.score;
    const best=better?summary:last;
    pref.records[key]={score:best.score,rating:best.rating,accuracy:best.accuracy,
      full:!!(last?.full||summary.full),maxCombo:Math.max(last?.maxCombo||0,summary.maxCombo)};
    save();
    return better&&summary.score>0;
  }
  Object.assign(A,{$,all,safe,svg,icon,initIcons,timeText,cover,scoreText,toast,pref,save,saveState:state,record,recordKey});
})(window.Air);
