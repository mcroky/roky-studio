// Permanent song rankings. Playing and saving a best never contact the server.
(function(A){
  'use strict';
  const {$,pref,levels,icon,t,safe,cover,tracks,recordKey}=A;
  const site='https://mcroky.github.io/roky-studio/airbeat/?mode=leaderboard';
  const offline=location.protocol==='file:';
  const fmt=v=>v.toLocaleString('en-US');
  const stash=(song,level,mode)=>'roky.airbeat.best.v1.'+recordKey(song,level,mode);
  let track=tracks[0],level=1,mode='cam',request,revision=0,play;
  const memory=new Map();
  function validate(song,lv,value){
    if(!value||!Number.isInteger(value.score)||value.score<=0||value.score>1000000)return null;
    const verified=A.moves.ghost(value.data,A.chart(song,lv),value.score);
    if(!verified)return null;
    return {score:value.score,data:value.data,combo:verified.high,
      trace:A.moves.pack(verified.events.map(e=>e.rank))};
  }
  function ahead(left,right){
    return left&&(!right||left.score>right.score||left.score===right.score&&left.combo>right.combo);
  }
  function personal(song,lv,input){
    const k=stash(song,lv,input);
    let best=memory.get(k)||null;
    try{
      const saved=validate(song,lv,JSON.parse(localStorage.getItem(k)));
      if(ahead(saved,best))best=saved;
    }catch{}
    // Older releases saved one replay across both controls. Use it only
    // when the recorded score unambiguously matches this control.
    const legacy=pref.ghosts[song.id+'_'+lv];
    if(legacy&&pref.records[recordKey(song,lv,input)]?.score===legacy.score&&
       pref.records[recordKey(song,lv,input==='cam'?'manual':'cam')]?.score!==legacy.score){
      const old=validate(song,lv,legacy);
      if(ahead(old,best))best=old;
    }
    return best;
  }
  function remember(song,lv,input,data,score){
    if(song.custom||!score||!tracks.includes(song))return;
    const next=validate(song,lv,{score,data});
    if(!next)return;
    // Preserve an eligible 2.3 replay before a higher score with the other
    // control replaces the old shared ghost on the next line of the game flow.
    const other=input==='cam'?'manual':'cam',prior=personal(song,lv,other);
    if(prior&&!memory.has(stash(song,lv,other))){
      const key=stash(song,lv,other);
      memory.set(key,prior);
      try{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({score:prior.score,data:prior.data}));}catch{}
    }
    const k=stash(song,lv,input),old=personal(song,lv,input);
    const best=ahead(old,next)?old:next;
    memory.set(k,best);
    try{localStorage.setItem(k,JSON.stringify({score:best.score,data:best.data}));}catch{}
  }
  function choose(song,lv,input){
    track=tracks.find(o=>o.id===song?.id)||tracks[0];
    level=[0,1,2].includes(lv)?lv:1;
    mode=input==='manual'?'manual':'cam';
  }
  function view(){
    if(offline)return '<p>'+t('rankWeb')+'</p><a class="btn primary" rel="noopener noreferrer" target="_blank" href="'+site+'">'+t('leaderboard')+icon('next')+'</a>';
    return '<div id="chartBoard"><label class="boardSong"><span class="cover" id="boardCover"></span><span class="boardTrack"></span>'+icon('next')+
      '<select id="boardSong" aria-label="'+t('songs')+'">'+tracks.map((o,i)=>'<option value="'+o.id+'" '+(track===o?'selected':'')+'>'+
        String(i+1).padStart(2,'0')+' · '+safe(o.title)+'</option>').join('')+'</select></label>'+
      '<div class="choices" aria-label="'+t('difficulty')+'">'+levels.map((v,i)=>'<button data-chart-level="'+i+'">'+v+'</button>').join('')+'</div>'+
      '<div class="choices">'+['cam','manual'].map((v,i)=>'<button data-chart-mode="'+v+'">'+icon(i?'pad':'camera')+t(v)+'</button>').join('')+'</div>'+
      '<div id="chartPersonal"></div><div class="boardActions"><button id="boardPublish" class="btn primary" hidden>'+icon('globe')+t('leagueSubmit')+'</button>'+
      '<button class="btn ghost" id="boardPlay">'+icon('play')+t('boardPlay')+'</button></div>'+
      '<p id="boardStatus" role="status"></p><p class="note" id="boardNotice"></p>'+
      '<div class="boardListHead"><strong>TOP 50</strong><span id="boardTotal"></span><button class="flat" id="boardRefresh">'+icon('again')+t('leagueLoad')+'</button></div>'+
      '<div id="chartRows"></div><button class="flat" id="boardWithdraw" hidden></button>'+
      '<details class="xpHelp"><summary>'+t('leaguePrivacyTitle')+'</summary><p class="note">'+t('boardPolicy')+'</p></details></div>';
  }
  function render(data,action){
    const mine=data.mine,best=personal(track,level,mode),canPublish=ahead(best,mine);
    const line=(label,value,sub)=>'<span><small>'+label+'</small><b>'+value+'</b><small>'+sub+'</small></span>';
    $('chartPersonal').innerHTML=line(t('boardLocal'),best?fmt(best.score):'—',best?best.combo+' COMBO':t('rankUnplayed'))+
      line(t('boardMine'),mine?'#'+fmt(mine.rank):'—',mine?fmt(mine.score)+' · DJ '+safe(mine.id.slice(0,8)):t('boardNone'));
    $('boardTotal').textContent=t('leaguePeople',fmt(data.count));
    $('boardStatus').textContent=action==='withdraw'?t('leagueRemoved'):action==='publish'&&mine?
      t('boardDone',fmt(mine.rank)):mine&&!canPublish?t('boardKept'):'';
    $('boardNotice').textContent=canPublish?t('boardNotice'):!mine?t('boardFirst'):t('boardTies');
    $('boardPublish').hidden=!canPublish;
    $('boardPublish').disabled=false;
    const remove=$('boardWithdraw');
    remove.hidden=!mine;remove.disabled=false;remove.dataset.confirm='';remove.textContent=t('boardDelete');
    $('chartRows').innerHTML=data.rows.length?data.rows.map((row,i)=>{
      const own=row.id===mine?.id;
      return '<div class="rankLine '+(own?'own':'')+'"><b>'+String(i+1).padStart(2,'0')+'</b><span><strong>DJ '+safe(row.id.slice(0,8))+
        (own?' <em>'+t('boardYou')+'</em>':'')+'</strong><small>'+row.combo+' COMBO</small></span><b>'+fmt(row.score)+'</b></div>';
    }).join(''):'<div class="boardEmpty">'+icon('trophy')+t('leagueEmpty')+'</div>';
  }
  function leave(){revision++;request?.abort();play=null;}
  async function load(action='list'){
    const host=$('chartBoard');
    if(!host)return;
    const generation=++revision;
    request?.abort();
    const cancel=request=new AbortController(),timer=setTimeout(()=>cancel.abort(),12000);
    host.querySelectorAll('[data-chart-mode],[data-chart-level]').forEach(b=>{
      const d=b.dataset;
      b.setAttribute('aria-pressed',d.chartMode?d.chartMode===mode:+d.chartLevel===level);
    });
    $('boardCover').style.cssText=cover(track.art);
    host.querySelector('.boardTrack').innerHTML='<b>'+safe(track.title)+'</b><small>'+safe(track.genre)+' · '+track.bpm+' BPM</small>';
    const submitting=action==='publish'||action==='withdraw';
    for(const id of ['boardRefresh','boardPublish','boardWithdraw'])$(id).disabled=true;
    if(!submitting){
      $('boardPublish').hidden=true;$('boardWithdraw').hidden=true;
      for(const id of ['chartPersonal','boardNotice','boardTotal','chartRows'])$(id).replaceChildren();
    }
    $('boardStatus').textContent=t(submitting?'boardSaving':'boardLoading');
    try{
      const key=A.league.token('songs.'+mode,action==='publish');
      if(submitting&&!key)throw Error('boardStorage');
      const body=key?{action:action==='list'?'mine':action,key}:null;
      if(action==='publish'){
        const entry=personal(track,level,mode);
        if(!entry)throw Error('leagueLocked');
        body.trace=entry.trace;
      }
      const url=A.league.endpoint+'?mode='+mode+'&song='+track.id+'&level='+level;
      const res=await fetch(url,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:cancel.signal,
        ...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
      const data=await res.json();
      if(generation!==revision)return;
      if(!res.ok)throw Error(res.status===429?'leagueLimit':data.error==='notes'?'leagueLocked':'boardError');
      const b=data.board;
      if(b?.kind!=='song'||b.song!==track.id||b.level!==level||data.mode!==mode||
         b.count!==A.chart(track,level).length||!Array.isArray(data.rows))throw Error('boardError');
      render(data,action);
    }catch(e){
      if(generation!==revision)return;
      const msg=['boardStorage','leagueLimit','leagueLocked'].includes(e.message)?e.message:'boardError';
      $('boardStatus').textContent=t(msg);
      $('boardPublish').disabled=false;$('boardWithdraw').disabled=false;
    }finally{
      clearTimeout(timer);
      if(generation===revision)$('boardRefresh').disabled=false;
    }
  }
  function open(start){
    if(offline)return;
    play=start;
    $('boardSong').onchange=e=>{track=tracks.find(s=>s.id===e.target.value)||track;load();};
    load();
  }
  function click(el){
    const d=el.dataset;
    if('chartMode' in d){mode=d.chartMode;load();}
    else if('chartLevel' in d){level=+d.chartLevel;load();}
    else if(el.id==='boardRefresh')load();
    else if(el.id==='boardPlay')play?.(track,level,mode);
    else if(el.id==='boardPublish')load('publish');
    else if(el.id==='boardWithdraw'){
      if(!d.confirm){d.confirm='yes';el.textContent=t('boardConfirm');}
      else load('withdraw');
    }else return false;
    return true;
  }
  A.leaderboard={view,open,choose,leave,click,remember};
})(window.Air);
