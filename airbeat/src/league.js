/* No automatic score uploads. A region is chosen, never inferred from location. */
(function(A){
  'use strict';
  const {$,t,icon,safe,cover,pref,world:W}=A;
  const endpoint='https://roky-studio-visits.cokyroky.workers.dev/airbeat/v1';
  const live='https://mcroky.github.io/roky-studio/airbeat/?mode=league';
  const regions='XX AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
  const offlineCopy=location.protocol==='file:';
  const fmt=n=>n.toLocaleString('en-US');
  const keyName=m=>'roky.airbeat.league.'+m;
  const validId=k=>typeof k==='string'&&/^[a-f0-9]{48}$/.test(k);
  const region=k=>regions.includes(k)?k:'XX';
  let country='XX',mode='cam',tab='world',current=null,ticket=null,cycle=0,launch=null,published=null,abort=null;
  function token(m,create=false){
    try{
      const name=keyName(m);
      let key=localStorage.getItem(name);
      if(!validId(key)&&create){
        key=Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>x.toString(16).padStart(2,'0')).join('');
        localStorage.setItem(name,key);
        if(localStorage.getItem(name)!==key)return '';
      }
      return validId(key)?key:'';
    }catch{return '';}
  }
  function names(){
    let local;
    try{local=new Intl.DisplayNames([pref.lang],{type:'region'});}catch{}
    return k=>k==='XX'?t('zoneUnset'):local?.of(region(k))||region(k);
  }
  function view(){
    if(offlineCopy)return '<p>'+t('leagueNoFile')+'</p><a class="btn primary" rel="noopener noreferrer" target="_blank" href="'+live+'">'+t('league')+icon('next')+'</a>'+W.back();
    const title=names();
    const options=['XX','KR','JP','US','CN','TW',...regions.filter(k=>!['XX','KR','JP','US','CN','TW'].includes(k))
      .sort((a,b)=>title(a).localeCompare(title(b),pref.lang))];
    return '<div id="leagueBox"><div class="choices" id="leagueInput">'+['cam','manual'].map((m,i)=>
      '<button data-board-input="'+m+'" aria-pressed="'+(mode===m)+'">'+icon(i?'pad':'camera')+t(m)+'</button>').join('')+
      '</div><div id="leagueSong"></div><label class="leagueCountry">'+t('zone')+'<select id="country">'+
      options.map(k=>'<option value="'+k+'" '+(k===country?'selected':'')+'>'+safe(title(k))+'</option>').join('')+
      '</select></label><p class="note">'+t('leagueStartHint')+'</p><button class="btn primary" id="enterLeague" disabled>'+
      icon('play')+t('leagueJoin')+'</button><div class="choices leagueTabs">'+['world','region','teams'].map((key,i)=>
      '<button data-board-tab="'+key+'" aria-pressed="'+(key===tab)+'">'+t(['leagueWorld','leagueRegion','leagueTeams'][i])+'</button>').join('')+
      '</div><p id="leagueStatus" role="status"></p><div id="rankRows"></div><div class="rankTools"><button id="refreshRanks" class="flat">'+
      icon('again')+t('leagueLoad')+'</button><button id="deleteRank" class="flat" hidden>'+t('leagueDelete')+'</button></div><p class="note">'+
      t('leagueInfo')+' '+t('leagueBest')+'</p><details class="xpHelp"><summary>'+t('leaguePrivacyTitle')+'</summary><p class="note">'+
      t('leaguePrivacy')+' '+t('leagueSave')+'</p></details>'+W.back()+'</div>';
  }
  async function call(input,scope,body,signal){
    const timer=new AbortController();
    const cancel=()=>timer.abort();
    signal?.addEventListener('abort',cancel,{once:true});
    const timeout=setTimeout(cancel,12000);
    try{
      const url=endpoint+'?mode='+input+'&scope='+scope;
      const response=await fetch(url,{method:body?'POST':'GET',signal:timer.signal,cache:'no-store',referrerPolicy:'no-referrer',
        credentials:'omit',...(body?{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
      const data=await response.json();
      if(!response.ok)throw Error(data.error==='week'||data.error==='expired'?'leagueOld':data.error==='limit'?'leagueLimit':'leagueNotReady');
      const chart=data.board,song=A.tour.findSong(chart?.song);
      if(!song||chart.level!==1||A.chart(song,1).length!==chart.count||!Number.isInteger(chart.week)||data.mode!==input)throw Error('leagueOld');
      return data;
    }finally{clearTimeout(timeout);signal?.removeEventListener('abort',cancel);}
  }
  function message(e){
    return t(['leagueOld','leagueLimit','leagueKey'].includes(e?.message)?e.message:'leagueNotReady');
  }
  function scope(){return tab==='region'?country:'ALL';}
  function render(data){
    const song=A.tour.findSong(data.board.song);
    const until=new Date(data.board.reset-1+32400000).toISOString().slice(0,10);
    $('leagueSong').innerHTML='<span class="cover" style="'+cover(song.art)+'"></span><span><small>'+t('weekEnds',until)+'</small><strong>'+
      song.title+'</strong><small>NORMAL · '+song.bpm+' BPM · '+A.timeText(Math.round(song.duration))+'</small></span>';
    const teams=tab==='teams',list=teams?data.countries:data.rows,label=names();
    $('leagueStatus').textContent=teams?t('leagueTeamHint'):data.mine?
      t('leagueRank',data.mine.rank)+' · DJ '+data.mine.id.slice(0,8)+' · '+fmt(data.mine.score):t('leaguePeople',data.count);
    $('rankRows').innerHTML=list.length?list.map((r,i)=>{
      const self=!teams&&r.id===data.mine?.id;
      return '<div class="rankLine '+(self?'own':'')+'"><b>'+String(i+1).padStart(2,'0')+'</b><span><strong>'+
        (teams?safe(label(r.country)):'DJ '+safe(r.id.slice(0,8)))+'</strong><small>'+
        (teams?t('leaguePeople',r.players):safe(label(r.country))+' · '+r.combo+'×')+'</small></span><b>'+fmt(teams?r.points:r.score)+'</b></div>';
    }).join(''):'<p class="noEntrants">'+t('leagueEmpty')+'</p>';
    $('deleteRank').hidden=!data.mine;
    $('deleteRank').textContent=t('leagueDelete');$('deleteRank').dataset.confirm='';
    $('enterLeague').disabled=false;
    current=data.board;
  }
  function leave(){
    abort?.abort();cycle++;launch=null;current=null;
  }
  async function load(){
    if(!$('leagueBox'))return;
    const id=++cycle;
    abort?.abort();abort=new AbortController();
    current=null;
    $('leagueStatus').textContent=t('leagueLoading');$('rankRows').replaceChildren();
    $('enterLeague').disabled=true;$('deleteRank').hidden=true;
    $('leagueBox').querySelectorAll('[data-board-input],[data-board-tab]').forEach(b=>{
      b.setAttribute('aria-pressed',b.dataset.boardInput?b.dataset.boardInput===mode:b.dataset.boardTab===tab);
    });
    try{
      const data=await call(mode,scope(),null,abort.signal);
      if(id!==cycle)return;
      const key=token(mode);
      if(!key){render(data);return;}
      const mine=await call(mode,scope(),{action:'mine',key,week:data.board.week},abort.signal);
      if(id===cycle)render(mine);
    }catch(e){if(id===cycle)$('leagueStatus').textContent=message(e);}
  }
  function open(begin){
    if(offlineCopy)return;
    launch=begin;load();
  }
  async function enter(){
    if(!launch||!current||$('enterLeague').disabled)return;
    const id=++cycle;
    $('enterLeague').disabled=true;
    try{
      const key=token(mode,true);if(!key)throw Error('leagueKey');
      // Unlock audio in the initiating gesture, even on mobile browsers.
      await A.league.unlock?.();
      if(id!==cycle)return;
      const data=await call(mode,scope(),{action:'start',week:current.week,key,country},abort.signal);
      if(id!==cycle)return;
      ticket={...data.board,id:data.id,country,mode,ticket:data.ticket};
      published=null;
      launch(mode,{type:'league',ticket});
    }catch(e){if(id===cycle){$('leagueStatus').textContent=message(e);$('enterLeague').disabled=false;}}
  }
  async function withdraw(){
    const el=$('deleteRank');
    if(!current||el.hidden)return;
    if(!el.dataset.confirm){
      el.dataset.confirm='yes';el.textContent=t('leagueConfirm');return;
    }
    const id=++cycle;el.disabled=true;
    try{
      const data=await call(mode,scope(),{action:'withdraw',key:token(mode),week:current.week},abort.signal);
      if(id!==cycle)return;
      render(data);published=null;ticket=null;
      localStorage.removeItem(keyName(mode));
      $('leagueStatus').textContent=t('leagueRemoved');
    }catch(e){if(id===cycle)$('leagueStatus').textContent=message(e);}
    finally{el.disabled=false;}
  }
  function finished(entry,trace,s){
    const box=$('eventResult');box.hidden=false;
    ticket={...entry,trace};published=null;
    box.insertAdjacentHTML('afterbegin','<div class="sendRank"><strong id="leagueReply" role="status"></strong>'+
      '<button id="publishRank" class="flat">'+icon('globe')+t('leagueSubmit')+'</button></div>');
    $('leagueReply').textContent=s.score?t('leaguePending'):t('leagueLocked');
    $('publishRank').disabled=!s.score;
  }
  async function submit(el){
    if(!ticket?.trace||published||el.disabled)return;
    const entry=ticket;
    el.disabled=true;
    try{
      const key=token(entry.mode);if(!key)throw Error('leagueKey');
      const data=await call(entry.mode,'ALL',{action:'finish',week:entry.week,key,ticket:entry.ticket,trace:entry.trace});
      if(ticket!==entry||!el.isConnected)return;
      published=data.mine;
      $('leagueReply').textContent=t('leaguePublished')+' · '+t('leagueRank',published.rank)+' · '+fmt(published.score);
      el.outerHTML='<button class="flat" data-panel="league">'+icon('globe')+t('league')+'</button>';
    }catch(e){
      if(el.isConnected&&ticket===entry){$('leagueReply').textContent=message(e);el.disabled=e.message==='leagueOld';}
    }
  }
  document.addEventListener('change',e=>{
    if(e.target.id==='country'){country=region(e.target.value);if(tab==='region'||!current||$('enterLeague')?.disabled)load();}
  });
  document.addEventListener('click',e=>{
    const el=e.target.closest('button');if(!el||el.disabled)return;
    const d=el.dataset;
    if(d.boardInput){mode=d.boardInput;load();}
    if(d.boardTab){tab=d.boardTab;load();}
    if(el.id==='refreshRanks')load();
    if(el.id==='enterLeague')enter();
    if(el.id==='publishRank')submit(el);
    if(el.id==='deleteRank')withdraw();
  });
  A.league={view,open,leave,finished,endpoint,token};
})(window.Air);
