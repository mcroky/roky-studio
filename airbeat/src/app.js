(function(A){
  'use strict';
  const {$,all,safe,icon,t,pref,save,record,recordKey,tracks,levels,clamp,timeText,scoreText,cover,toast}=A;
  const deck=new A.AudioDeck(), field=new A.Field($('field'));
  const tracker=new A.Tracker($('video'),$('bones'),trackingState,readPose);
  const version=document.querySelector('[name=version]').content;
  let track=tracks.find(o=>o.id===pref.track)||tracks[0];
  let scene='home',mode='manual',run=null,buffer=null,frameId=0,session=0,readySince=0,lastSeen=0;
  let recovery=null,lastSample=-Infinity,interruptions=[];
  let counter='',resumeAt=null,freeze=0,previewId=null,panelName='',recordMode='cam',recordLevel=pref.level;
  let cameraStatus='',cameraFault=false,preparing=false;
  let previousPanelFocus=null,reconnecting=false,pauseArmed=false;
  const resumeHolds=new Map();
  const rehearsal=new A.Rehearsal(), calibration=new A.Calibration(deck);
  let practice=null, learning=false, liveTrack=track, repeatScores=[];
  const social=A.social;
  const invite=social.invitation(location.search);
  let challenge=null, today=null, cardId=0, imageURL=null;
  const activeInputs=new Map();
  const device=new A.Device(()=>{
    if($('panel').open){closePanel();return scene!=='home';}
    if(scene==='play'){pauseGame();return true;}
    if(scene!=='home')home();
    return false;
  });
  const library=new A.Library({deck,showPanel,closePanel:()=>scene==='finish'?home():closePanel(),select,remove:()=>{if(track.custom)select(tracks.find(o=>o.id===pref.track)||tracks[0]);}});
  const options=()=>library.song?[...tracks,library.song]:tracks;
  let report=null,shelf='looks',mix=null;
  const transfer=new A.Transfer(showPanel);
  const picker=new A.Picker(options,()=>track,()=>deck.stopPreview(),()=>syncPreview(previewId));
  const versionDate='2027-01-01';

  function label(id,key){
    const el=$(id);el.dataset.label=key;el.setAttribute('aria-label',t(key));el.title=t(key);
  }
  function buttonIcon(id,key,svg){
    label(id,key);$(id).innerHTML=icon(svg);
  }
  function syncSound(){deck.update();buttonIcon('volume',pref.mute?'unmute':'mute',pref.mute?'silent':'sound');}
  function syncFull(){
    const full=!!(document.fullscreenElement||document.webkitFullscreenElement);
    buttonIcon('fullscreen',full?'exitFull':'fullscreen',full?'shrink':'expand');
    $('fullscreen').hidden=!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
  }
  async function fullscreen(){
    try{
      const target=document.documentElement;
      if(document.fullscreenElement||document.webkitFullscreenElement)
        await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
      else await (target.requestFullscreen||target.webkitRequestFullscreen).call(target);
    }catch{toast(t('noFull'));}
    syncFull();
  }
  function mute(){
    pref.mute=!pref.mute;
    if(!pref.mute)deck.unlock().then(()=>deck.click()).catch(()=>toast(t('noAudio')));
    syncSound();save();
  }
  function syncPreview(id){
    previewId=id;
    library.preview(id);
    const playing=track.id===previewId;
    $('listen').setAttribute('aria-pressed',playing);
    label('listen',playing?'stop':'listen');
    $('previewIcon').innerHTML=icon(playing?'pause':'play');
    for(const btn of all('[data-listen]')){
      const on=btn.dataset.listen===id;
      btn.innerHTML=icon(on?'pause':'play');
      btn.setAttribute('aria-pressed',on);
      btn.setAttribute('aria-label',t(on?'stop':'listen')+' · '+btn.dataset.title);
    }
  }
  deck.onPreview=syncPreview;
  deck.onError=()=>pauseGame(t('noAudio'));
  function preview(song){
    if(pref.mute){pref.mute=false;syncSound();save();}
    deck.listen(song).catch(()=>{deck.stopPreview();toast(t('noAudio'));});
  }
  function displayTrack(){
    A.profile.sync();
    $('trackNumber').textContent=mix?mixNumber():track.custom?'MY TRACK':'TRACK '+String(tracks.indexOf(track)+1).padStart(2,'0');
    $('songTotal').textContent=t('totalTracks',tracks.length);
    $('exitMix').hidden=!mix;
    $('openSongs').hidden=!!mix;
    if(mix){
      $('exitMix').innerHTML=icon('close')+'<span>'+t('mixOff')+'</span>';
      $('exitMix').setAttribute('aria-label',t('exitMix',mix.list.length));
    }
    $('trackName').textContent=track.title;
    $('genre').textContent=track.custom?t('mySong'):track.genre;
    $('duration').textContent=timeText(track.duration);
    $('tempo').textContent=track.bpm+' BPM';
    $('listen').style.cssText=cover(track.art);
    for(const b of all('[data-level]'))b.setAttribute('aria-pressed',+b.dataset.level===pref.level);
    $('pick').setAttribute('aria-label',t('songs')+' · '+track.title+' · '+track.bpm+' BPM');
    syncPreview(previewId);
  }
  function select(song,inMix=false){
    if(!song)return;
    if(!inMix)mix=null;
    track=song;
    if(!song.custom)pref.track=song.id;
    save();displayTrack();
  }
  function translate(){
    A.localize();syncFull();syncSound();displayTrack();
    document.body.classList.toggle('reduced',pref.reduced);
    if(cameraStatus && scene==='setup')$('signal').textContent=t(cameraStatus);
  }
  function art(song){return '<span class="cover" style="'+cover(song.art)+'" aria-hidden="true"></span>';}
  function mixNumber(){return 'MIX '+(mix.index+1)+' / '+mix.list.length;}
  function setMix(list){
    mix={list,index:0,scores:[]};
    select(list[0],true);
  }
  function finishMix(score){
    const box=$('encore');
    box.hidden=!mix;
    box.replaceChildren();
    if(!mix)return;
    mix.scores[mix.index]=Math.max(mix.scores[mix.index]||0,score);
    const next=mix.list[mix.index+1];
    const sum=mix.scores.reduce((x,y)=>x+y,0).toLocaleString('en-US');
    box.innerHTML=next?
      '<button class="flat" id="nextMix">'+art(next)+'<span><small>'+t('upNext')+' · '+(mix.index+2)+' / '+mix.list.length+'</small><b>'+next.title+'</b></span>'+icon('fast')+'</button>':
      '<div class="mixScore">'+icon('trophy')+'<span>'+t('mixTotal',mix.list.length)+'</span><b>'+sum+'</b></div>';
  }
  const range=(key,min,max,step,unit='%')=>'<label class="setting" for="opt-'+key+'">'+t(key)+'<output for="opt-'+key+'">'+pref[key]+unit+'</output></label>'+
    '<input type="range" id="opt-'+key+'" data-setting="'+key+'" data-unit="'+unit+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+pref[key]+'">';
  const toggle=key=>'<label class="setting">'+t(key)+'<input type="checkbox" data-setting="'+key+'" '+(pref[key]?'checked':'')+'></label>';
  function settingsHTML(){
    return range('volume',0,100,1)+(A.hasContext?range('fx',0,100,1):'')+range('latency',-300,300,5,' ms')+
      '<p class="note">'+t('latencyInfo')+'</p>'+(A.hasContext?'<button class="flat" data-panel="offsetTest">'+icon('timer')+t('offsetTest')+'</button>':
      '<p class="note">'+t('basicAudio')+'</p>')+toggle('reduced')+(navigator.vibrate?toggle('haptics'):'')+
      (scene==='home'?'<button class="flat transferLink" data-panel="transfer">'+icon('shield')+t('transfer')+icon('next')+'</button>':'')+
      A.offline.html()+'<p class="note story">'+t('cameraPrivacy')+' '+t('storage')+'</p>';
  }
  function choice(key,items,current){
    return '<div class="choices">'+items.map(([id,name])=>'<button data-'+key+'="'+id+'" aria-pressed="'+(id===current)+'">'+name+'</button>').join('')+'</div>';
  }
  function recordHTML(){
    const awards=social.earned(pref.records,pref.days),earned=awards.filter(Boolean).length;
    let body='<button class="flat awardRow" data-panel="badges">'+icon('star')+t('badges')+
      '<b>'+earned+' / '+awards.length+'</b>'+icon('next')+'</button>';
    body+=choice('mode',[['cam',t('cam')],['manual',t('manual')]],recordMode);
    body+=choice('rank',levels.map((v,i)=>[i,v]),recordLevel);
    body+='<div class="songList">';
    // Show existing scores first, then unplayed tracks in the original order.
    const scored=s=>pref.records[recordKey(s,recordLevel,recordMode)]?.score||0;
    for(const song of tracks.slice().sort((a,b)=>scored(b)-scored(a))){
      const r=pref.records[recordKey(song,recordLevel,recordMode)];
      body+='<button class="songRow '+(r?'scored':'')+'" data-song="'+song.id+'">'+art(song)+
      '<span class="details"><strong>'+song.title+'</strong><small>'+(r?r.accuracy+'% · '+r.maxCombo+' COMBO':t('noRecord'))+
      '</small></span>'+(r?'<b class="mark">'+r.rating+' · '+r.score.toLocaleString()+'</b>':icon('next'))+'</button>';
    }
    return body+'</div><p class="note">'+t('storage')+'</p>';
  }
  function shareHTML(){
    const link=social.invite(track,pref.level,run.score);
    return '<div class="cardFrame"><img id="scoreCard" alt="'+t('share')+'" hidden><div role="status" id="cardStatus">'+t('loading')+'</div></div>'+
      '<div class="cardActions"><a class="btn primary" id="saveCard" download="AIRBEAT-'+track.id+'-'+run.score+'.png" hidden>'+
      icon('save')+t('saveImage')+'</a>'+(track.custom?'':'<button id="copyCard" class="btn ghost">'+icon('share')+t('copyInvite')+'</button>')+'</div>'+
      '<p class="note" id="copyFeedback" role="status">'+(track.custom?'':t('shareTip')+' ')+t('sharePrivate')+'</p>'+
      '<input id="scoreLink" aria-label="'+t('copyInvite')+'" readonly value="'+safe(link)+'" hidden>';
  }
  function discardCard(){
    cardId++;
    if(imageURL)URL.revokeObjectURL(imageURL);
    imageURL=null;
  }
  async function prepareCard(){
    const id=cardId;
    try{
      const blob=await social.card(track,pref.level,mode,run.summary());
      if(id!==cardId||panelName!=='share')return;
      imageURL=URL.createObjectURL(blob);
      $('scoreCard').src=imageURL;$('scoreCard').hidden=false;
      $('saveCard').href=imageURL;$('saveCard').hidden=false;
      $('cardStatus').hidden=true;
    }catch{if(id===cardId)$('cardStatus').textContent=t('shareError');}
  }
  async function copyChallenge(){
    const id=cardId,link=$('scoreLink');
    try{
      await navigator.clipboard.writeText(link.value);
      if(id===cardId)$('copyFeedback').textContent=t('copied');
    }catch{
      if(id!==cardId)return;
      $('copyFeedback').textContent=t('copyTip');
      link.hidden=false;link.focus();link.select();
    }
  }
  function panelHTML(name){
    switch(name){
      case 'transfer':return transfer.view();
      case 'language':return '<div class="songList">'+A.langs.map((l,i)=>'<button class="flat" lang="'+l+'" aria-pressed="'+(l===pref.lang)+'" data-lang="'+l+'">'+A.names[i]+(l===pref.lang?icon('check'):'')+'</button>').join('')+'</div>';
      case 'settings':return settingsHTML();
      case 'daily':today=social.today();return social.challengeHTML(today);
      case 'versus':return social.challengeHTML(invite);
      case 'badges':return social.badgesHTML()+'<button class="flat" data-panel="records">'+icon('back')+t('recordsTab')+'</button>';
      case 'share':return shareHTML();
      case 'practice':return rehearsal.html(choice);
      case 'offsetTest':return calibration.html();
      case 'analyze':case 'tune':return library.page(name);
      case 'songs':return picker.view(library);
      case 'sets':return picker.mixes();
      case 'profile':return A.profile.view(scene==='finish'?report:null,shelf);
      case 'records':return recordHTML();
      case 'lesson':return '<p>'+t('learnInfo')+'</p><p class="note">'+t('how2')+'</p>'+
        '<button class="btn primary" data-learn="cam">'+icon('camera')+t('camera')+'</button>'+
        '<button class="btn ghost" data-learn="manual">'+icon('pad')+t('manual')+'</button>';
      case 'help':return '<p>'+t('how1')+'</p><button data-panel="lesson" class="btn primary">'+icon('play')+t('learnPlay')+'</button><div class="typeGuide">'+
        ['tapType','pairType','holdType'].map((key,i)=>'<div><div class="sampleBeat s'+i+'"><b></b>'+(i===1?'<b></b>':'')+'</div><strong>'+t(key)+'</strong></div>').join('')+
        '</div><p class="note">'+t('typeTip')+'</p><h3>'+icon('camera')+t('cam')+'</h3><p>'+t('how2')+'</p>'+
        '<h3>'+icon('pad')+t('manual')+'</h3><p>'+t('how3')+'</p>'+
        '<div class="keys">'+[['W','topLeft'],['I','topRight'],['S','bottomLeft'],['K','bottomRight']].map(([k,v])=>'<span><kbd>'+k+'</kbd>'+t(v)+'</span>').join('')+
        '</div><p class="note story">'+t('space')+'</p>';
      case 'about':return '<div class="eyebrow">AIRBEAT · ROKY STUDIO</div><h3>v'+version+' · '+versionDate+'</h3><p>'+t('patchRelease')+'</p><details class="pastRelease"><summary>v1.1.0 · 2027-01-01</summary><p class="note">'+t('release')+'</p></details><details class="pastRelease"><summary>v1.0.0 · 2026-12-31</summary><p class="note">'+t('firstRelease')+'</p></details>'+
        '<p class="note story">'+t('cameraPrivacy')+' '+t('storage')+'</p><p class="note">MediaPipe Pose Landmarker · Pretendard · Barlow Condensed · QR Code Generator</p>';
      default:return '';
    }
  }
  function showPanel(name,focus=null){
    if(scene==='play')pauseGame();
    if(panelName!=='transfer'||name!=='transfer')transfer.reset();
    if(panelName==='share')discardCard();
    if(panelName!==name)deck.stopPreview();
    if(['tune','analyze'].includes(panelName)&&!['analyze','tune','songs'].includes(name))library.dispose();
    if(name==='practice'&&panelName!=='practice'){
      const previous=scene==='finish'&&!practice?run?.notes:null;
      rehearsal.prepare(track,pref.level,previous);
      if(scene==='finish'&&practice){
        const {bar,count,speed,repeat,clicks}=practice;
        Object.assign(rehearsal.draft,{bar,count,speed,repeat,clicks});
      }
    }
    if(panelName==='offsetTest')calibration.stop();
    if(name==='records'&&panelName!=='records')recordLevel=pref.level;
    if(name==='songs'&&panelName!=='profile'&&!['sets','tune','analyze','songs'].includes(panelName)){
      picker.clear();
    }
    if(name==='profile'&&panelName!=='profile')shelf='looks';
    if(name==='sets'&&panelName!=='sets')picker.personal=null;
    panelName=name;
    $('panel').dataset.page=name;
    $('showSets').hidden=name!=='songs';
    const panel=$('panel');
    $('panelTitle').textContent=t(name);
    $('content').innerHTML=panelHTML(name);
    if(!panel.open){
      previousPanelFocus=document.activeElement;
      panel.showModal();
    }
    if(name==='settings')A.offline.request();
    if(name==='songs')picker.draw();
    if(name==='sets')syncPreview(previewId);
    if(name==='share')prepareCard();
    if(name==='practice')rehearsal.render();
    if(focus)panel.querySelector(focus)?.focus({preventScroll:true});
    else {$('close').focus({preventScroll:true});panel.scrollTop=0;}
  }
  function closePanel(){
    if(panelName==='share')discardCard();
    if($('panel').open)$('panel').close();
    transfer.reset();panelName='';deck.stopPreview();library.dispose();calibration.stop();
    previousPanelFocus?.focus({preventScroll:true});previousPanelFocus=null;
  }
  $('panel').addEventListener('cancel',e=>{e.preventDefault();closePanel();});
  $('panel').addEventListener('click',e=>{
    if(e.target!==$('panel'))return;
    const r=$('panel').getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel();
  });
  $('content').addEventListener('input',e=>{
    const el=e.target,key=el.dataset.setting;
    library.input(el);
    if(panelName==='songs')picker.input(el);
    if(panelName==="practice")rehearsal.input(el);
    if(!key)return;
    pref[key]=el.type==='checkbox'?el.checked:+el.value;
    if(el.type==='range')el.previousElementSibling.querySelector('output').textContent=el.value+el.dataset.unit;
    if(key==='fx'||key==='volume'){pref.mute=false;syncSound();}
    document.body.classList.toggle('reduced',pref.reduced);save();
  });
  $('content').addEventListener('change',e=>{
    if(e.target.dataset.setting==='fx')deck.unlock().then(()=>deck.click('hit')).catch(()=>{});
  });

  function screen(next){
    scene=next;document.body.dataset.scene=next;
    device.scene(next);
    for(const id of ['home','loading','setup','stage','paused','finish']){
      const el=$(id);
      el.hidden=id==='stage'?next!=='play'&&next!=='paused':id!==next;
      el.inert=id==='stage'&&next==='paused';
    }
    if(['setup','finish','paused'].includes(next))$(next).scrollTop=0;
    $('pause').hidden=next!=='play';
    $('language').hidden=['play','paused','finish','loading'].includes(next);
    $('settings').hidden=next==='play'||next==='loading';
    $('lens').hidden=!(next==='setup'||(next==='play'&&mode==='cam'&&!pref.hideCam));
    $('viewCam').hidden=next!=='play'||mode!=='cam';
    if(next==='setup')$('setupMount').appendChild($('lens'));
    if(next==='play'&&mode==='cam')$('camMount').appendChild($('lens'));
    if(next!=='home')$('toast').hidden=true;
    if(next==='play'){
      $('stage').focus({preventScroll:true});
      field.resize();
    }else{
      const target={home:mode==='cam'?'cameraStart':'manualStart',paused:'resume',finish:learning?'goSong':'again',setup:'switch'}[next];
      if(target)$(target).focus({preventScroll:true});
    }
  }
  function dispose(){
    session++;cancelAnimationFrame(frameId);tracker.stop();deck.stop();deck.stopPreview();
    recovery=null;interruptions=[];lastSample=-Infinity;
    activeInputs.clear();field.reset();run=null;buffer=null;resumeAt=null;
    readySince=0;cameraStatus='';cameraFault=false;preparing=false;
    reconnecting=false;pauseArmed=false;resumeHolds.clear();
  }
  function home(){
    if($('panel').open)closePanel();
    dispose();practice=null;learning=false;challenge=null;repeatScores=[];screen('home');displayTrack();
  }
  function showReach(){
    for(const el of all('[data-reach]'))el.setAttribute('aria-pressed',+el.dataset.reach===pref.reach);
  }
  function reframe(){
    if(!run||!buffer){start('cam',practice,challenge,learning);return;}
    reconnecting=true;readySince=0;pauseArmed=false;
    screen('setup');showReach();$('handsReady').hidden=true;
    $('readyMeter').style.width='0%';$('retry').hidden=true;
    tracker.open();
  }
  function trackingState(key,error){
    cameraStatus=key;cameraFault=error;
    $('setup').classList.toggle('problem',!!error);
    if(error){$('handsReady').hidden=true;device.wake(false);}
    if(error&&scene==='play')pauseGame(t(key));
    if(error&&scene==='paused'){
      $('handResume').hidden=true;$('pauseInfo').textContent=t('reconnectResume');
    }
    $('signal').textContent=t(key);$('retry').hidden=!error;
    if(error){readySince=0;$('readyMeter').style.width='0%';$('setup').scrollTop=0;}
  }
  // Check both render frames and arriving poses. Either callback can run first after a stall.
  function protectPlay(now,pos){
    if(recovery||learning||resumeAt!==null||now-lastSeen<300)return;
    const checkpoint=run.recover(pos,pref.latency/1000,60/liveTrack.bpm);
    if(checkpoint===null)return;
    deck.pause();freeze=checkpoint;deck.pausedTime=freeze;
    field.reset();activeInputs.clear();resumeHolds.clear();setCounter('');
    interruptions=interruptions.filter(at=>now-at<15000);interruptions.push(now);
    recovery={start:now,previous:0,samples:0};
    $('status').hidden=false;$('status').textContent=t('recovering');
  }
  function reacquire(now,visible){
    if(!visible||now-recovery.previous>230)recovery.samples=0;
    if(!visible||interruptions.length>3)return;
    recovery.previous=now;lastSeen=now;
    if(++recovery.samples<3)return;
    recovery=null;lastSample=freeze;resumeAt=freeze;
    $('status').hidden=true;
    deck.start(buffer,freeze,1.05,practice);
  }
  function readPose(pose){
    const now=performance.now();
    const seen=pose.body&&pose.hands.some(h=>h.visible);
    if(scene==='play'&&mode==='cam'&&!learning&&run){
      const pos=deck.position(),age=now-pose.stamp;
      protectPlay(now,pos);
      if(recovery){reacquire(now,seen&&age<280);return;}
      if(!seen||age>=280)return;
      lastSample=pos-clamp(age/1000,0,.13)-.032;
    }
    if(seen)lastSeen=now;
    if(scene==='paused' && mode==='cam' && !$('panel').open && !document.hidden){
      if(pose.body&&pose.hands.every(h=>h.visible&&h.y>.03))pauseArmed=true;
      if(pose.raised&&pauseArmed){
        if(!readySince)readySince=pose.stamp;
        if(pose.stamp-readySince>1050){
          pauseArmed=false;readySince=0;resume();
        }
      }else readySince=0;
    }else if(scene==='setup'){
      $('handsReady').hidden=false;
      pose.hands.forEach((h,i)=>{
        const el=$('handsReady').children[i];
        const ok=h.visible&&h.y<-.08&&h.x>.29;
        if(el.dataset.in!==String(ok))el.dataset.in=ok;
      });
      tracker.filter.measure();
      if($('panel').open||document.hidden||!buffer||!pose.raised)readySince=0;
      else if(!readySince)readySince=pose.stamp;
      const elapsed=readySince?(pose.stamp-readySince)/1050:0;
      $('readyMeter').style.width=clamp(elapsed,0,1)*100+'%';
      const key=!pose.body?pose.advice:!pose.raised?'raise':!buffer?'loading':'ready';
      if(key!==cameraStatus)trackingState(key,false);
      if(elapsed>=1){
        tracker.filter.calibrate(pref.reach);
        readySince=0;
        if(reconnecting){
          reconnecting=false;screen('paused');resume();
        }else begin();
      }
    }else if(scene==='play'&&run){
      const time=deck.position();
      field.hand(pose,time);
      const adjusted=time-clamp((performance.now()-pose.stamp)/1000,0,.13)-.032-pref.latency/1000;
      // Reconcile a release that occurred during a short occlusion. Only an
      // observed outward edge can start a new strike.
      for(const [id,lane] of activeInputs){
        if(id==='c'+lane&&!pose.hands.some(h=>h.visible&&h.lane===lane))trigger(id,lane,false,adjusted);
      }
      for(const [lane,down] of pose.edges)trigger('c'+lane,lane,down,adjusted);
    }
  }
  async function start(input,plan=null,contest=null,learn=false){
    dispose();practice=plan;challenge=contest;learning=learn;
    if(plan||contest||learn)mix=null;
    report=null;
    liveTrack=learning?{offset:0,bpm:100}:A.playback(track,practice);
    repeatScores=[];
    $('stage').classList.toggle('lesson',learning);
    $('summary').hidden=learning;
    $('graduated').hidden=!learning;
    $('finish').setAttribute('aria-labelledby',learning?'graduationTitle':'resultTitle');
    const id=session;
    mode=input;document.body.dataset.input=mode;
    if(input==='cam'){
      screen('setup');showReach();$('handsReady').hidden=true;
      $('readyMeter').style.width='0%';$('retry').hidden=true;
      tracker.open();
    }else screen('loading');
    try{
      const audio=learning?await deck.unlock().then(()=>true):await deck.load(track);
      if(id!==session)return;
      buffer=audio;
      if(input==='manual')begin();
    }catch{
      if(id===session){home();toast(t('noAudio'));}
    }
  }
  function updateLesson(time){
    const num=Math.min(run.total,run.step+(run.nextAt?0:1));
    let hint=run.message;
    if(time<.68&&mode==='cam')hint='returnHands';
    const message=run.step<4&&!run.nextAt&&hint!=='returnHands'
      ? mode==='cam'?t('learnCam',t(hint).toLowerCase()):t('learnKey',A.keys[run.step],t(hint).toLowerCase())
      :t(hint);
    if($('guide').textContent!==message)$('guide').textContent=message;
    const score=num+' / '+run.total;
    if($('score').textContent!==score)$('score').textContent=score;
    $('elapsed').style.transform='scaleX('+run.step/run.total+')';
    if(run.done){
      tracker.stop();deck.stop();activeInputs.clear();
      $('lessonTrack').textContent=track.title+' · '+levels[pref.level];
      screen('finish');
    }
  }
  function updateHud(){
    if(learning)return;
    $('score').textContent=scoreText(run.score);
    $('accuracy').textContent=(run.seen?run.accuracy:100).toFixed(1)+'%';
  }
  function feedback(e){
    field.feedback(e,deck.position());
    device.haptic(e);
    if(e.kind==='hold'){deck.click('great',.25);return;}
    deck.click(['hit','great','tick','miss'][e.rank],[.44,.33,.3,.19][e.rank]);
    updateHud();
  }
  function previewCamera(){
    $('lens').hidden=pref.hideCam;
    buttonIcon('viewCam',pref.hideCam?'show':'hide',pref.hideCam?'off':'eye');
  }
  function begin(){
    if(!buffer||preparing)return;
    preparing=true;
    run=learning?new A.Lesson(mode,feedback):new A.Run(practice?.notes||A.chart(track,pref.level),pref.level,mode,feedback);
    field.reset();activeInputs.clear();resumeAt=null;
    $('hudTitle').textContent=learning?t('lesson'):(mix?mixNumber()+' · ':'')+track.title;
    $('hudDetail').textContent=learning?t(mode):practice
      ? levels[pref.level]+' · '+Math.round(practice.speed*100)+'% · '+(practice.repeat?t('round',repeatScores.length+1):t('practice'))
      : levels[pref.level]+' · '+(challenge?.type==='versus'?t('target')+' '+challenge.target.toLocaleString('en-US'):challenge?t('daily'):track.bpm+' BPM');
    $('hudArt').style.cssText=cover(track.art);
    $('guide').textContent=t(mode==='cam'?'returnHands':'guideKeys');
    $('status').hidden=true;
    if(mode==='cam')previewCamera();
    $('stage').dataset.track=track.id;
    updateHud();screen('play');
    const step=60/liveTrack.bpm;
    setCounter('');lastSeen=performance.now();
    recovery=null;lastSample=-Infinity;interruptions=[];
    if(learning)deck.startLesson();
    else deck.start(buffer,-Math.min(3.6,4*step),0,practice);
    preparing=false;frame();
  }
  function trigger(id,lane,down,stamp=deck.position()-pref.latency/1000){
    if(scene!=='play'||!run||recovery)return;
    if(resumeAt!==null){
      if(down)resumeHolds.set(id,lane);else resumeHolds.delete(id);
      return;
    }
    if(down){
      if(activeInputs.has(id))return;
      if([...activeInputs.values()].includes(lane)){activeInputs.set(id,lane);return;}
      activeInputs.set(id,lane);
      field.press(lane,deck.position());
      run.press(lane,stamp);
    }else if(activeInputs.has(id)){
      activeInputs.delete(id);
      if(![...activeInputs.values()].includes(lane))run.release(lane,stamp);
    }
  }
  function setCounter(value){
    if(counter===value)return;
    counter=value;
    $('counter').hidden=!value;
    $('counter').textContent=value;
    if(!value)return;
    $('counter').classList.remove('pop');
    void $('counter').offsetWidth;
    $('counter').classList.add('pop');
    deck.click(value==='GO!'?'start':'tick',.45);
  }
  function frame(){
    if(scene!=='play'||!run)return;
    const pos=deck.position(),step=60/liveTrack.bpm;
    const now=performance.now();
    if(mode==='cam'){
      protectPlay(now,pos);
      if(recovery){
        if(interruptions.length>3){pauseGame(t('repeatedLag'));return;}
        if(now-lastSeen>2800||now-recovery.start>2800){pauseGame(t('lost'));return;}
        field.render(run,liveTrack,freeze,null);
        frameId=requestAnimationFrame(frame);return;
      }
    }
    // A completed chart can exit normally even if the camera dropped during the outro.
    if(!learning&&resumeAt===null&&pos>=liveTrack.duration+.04){complete();return;}
    if(mode==='cam'){
      if(now-lastSeen>2800){pauseGame(t('lost'));return;}
      $('status').hidden=now-lastSeen<1000;
      if(!$('status').hidden)$('status').textContent=t('lost');
    }
    if(resumeAt!==null){
      const delay=resumeAt-pos;
      if(delay>0){
        setCounter(String(Math.min(3,Math.ceil(delay/.55))));
        field.render(run,liveTrack,freeze,deck.spectrum());
        frameId=requestAnimationFrame(frame);return;
      }
      resumeAt=null;setCounter('');
      if(mode==='cam'){
        for(const hand of tracker.filter.hands){
          if(hand.visible&&hand.lane>=0)resumeHolds.set('c'+hand.lane,hand.lane);
        }
      }
      for(const [id,lane] of resumeHolds){
        if(run.next(lane)?.state===1)trigger(id,lane,true,freeze-pref.latency/1000);
      }
      resumeHolds.clear();
    }
    if(learning){
      setCounter('');
      run.update(pos);
      updateLesson(pos);
      if(!run.done){
        field.render(run,liveTrack,pos,null);
        frameId=requestAnimationFrame(frame);
      }
      return;
    }
    const time=pos-pref.latency/1000;
    setCounter(pos<0?String(Math.min(4,Math.ceil(-pos/step))):pos<step*.9?'GO!':'');
    if(pos>1.05){if($('guide').textContent)$('guide').textContent='';}
    else if(mode==='cam'&&pos>-.7&&$('guide').textContent!==t('guideCam'))$('guide').textContent=t('guideCam');
    // Do not expire a note while waiting for the corresponding camera frame.
    run.update(mode==='cam'?Math.min(time-.14,lastSample-pref.latency/1000):time);
    field.render(run,liveTrack,pos,deck.spectrum());
    $('elapsed').style.transform='scaleX('+clamp(pos/liveTrack.duration,0,1)+')';
    const remaining=timeText(Math.ceil(Math.max(0,liveTrack.duration-Math.max(0,pos))));
    if($('remain').textContent!==remaining)$('remain').textContent=remaining;
    frameId=requestAnimationFrame(frame);
  }
  function pauseGame(reason=''){
    if(scene!=='play')return;
    cancelAnimationFrame(frameId);
    recovery=null;
    if(resumeAt===null)freeze=deck.pause();
    else deck.stop();
    resumeAt=null;resumeHolds.clear();pauseArmed=false;readySince=0;
    $('calibrateAgain').hidden=mode!=='cam';
    $('handResume').hidden=mode!=='cam'||!tracker.live;
    $('handResume').textContent=t('raiseResume');
    for(const [k,lane] of activeInputs)trigger(k,lane,false,freeze-pref.latency/1000);
    activeInputs.clear();$('pauseInfo').textContent=reason||(learning?t('lesson'):track.title+' · '+levels[pref.level]);
    screen('paused');
  }
  async function resume(){
    if(scene!=='paused'||$('panel').open)return;
    if(mode==='cam'&&(!tracker.live||cameraFault)){reframe();return;}
    const id=session;
    try{await deck.unlock();}catch{toast(t('noAudio'));return;}
    if(scene!=='paused'||id!==session)return;
    lastSeen=performance.now();
    recovery=null;lastSample=freeze;interruptions=[];
    resumeAt=freeze;
    if(learning)deck.startLesson(freeze,1.61);
    else deck.start(buffer,freeze,1.61,practice);
    screen('play');frame();
  }
  function complete(){
    if(scene!=='play'||run.settled)return;
    run.settled=true;
    run.update(Infinity);deck.stop();activeInputs.clear();
    const s=run.summary();
    if(practice){
      repeatScores.push(s);
      if(practice.repeat&&repeatScores.length<3){begin();return;}
    }
    tracker.stop();
    const old=social.earned(pref.records,pref.days);
    let info='',newStars=0;
    if(challenge?.type==='daily'){
      const oldMask=pref.days[challenge.key]?.mask||0;
      const daily=social.updateDay(pref.days,challenge,s);
      newStars=social.stars(daily.mask&~oldMask);
      info=social.starRow(daily.mask);
    }else if(challenge){
      const left=challenge.target-s.score;
      info='<b>'+ (left>0?t('toGo',left.toLocaleString('en-US')):t('beat'))+'</b>';
    }
    report=practice?null:A.career.reward(pref,track,pref.level,mode,s,social.dayKey(),newStars);
    const best=!practice&&record(track,pref.level,mode,s);
    A.profile.result(report);
    finishMix(s.score);
    const badges=social.earned(pref.records,pref.days).map((v,i)=>v&&!old[i]?t('badge'+i):'').filter(Boolean);
    if(badges.length)info+='<button data-panel="badges">'+icon('trophy')+t('unlocked')+' · '+badges.join(' + ')+'</button>';
    $('extraResult').hidden=!info;
    $('extraResult').innerHTML=info;
    $('share').hidden=!!practice;
    $('resultTag').textContent=practice?t('practiceComplete'):challenge?t(challenge.type):mix?mixNumber():'TRACK COMPLETE';
    $('coach').querySelector('span').textContent=t(practice?'practice':s.full?'fastClip':'coach');
    recordMode=mode;
    $('resultTitle').textContent=track.title;
    $('resultSub').textContent=t(mode)+' · '+levels[pref.level]+' · '+t('notes',s.total);
    $('rating').textContent=s.rating;
    $('resultScore').textContent=s.score.toLocaleString('en-US');
    $('resultBadge').textContent=s.full?'FULL COMBO':best?'NEW BEST':'SCORE';
    $('resultAcc').textContent=s.accuracy.toFixed(1)+'%';
    $('resultCombo').textContent=s.maxCombo;
    $('counts').innerHTML=['PERFECT','GREAT','GOOD','MISS'].map((name,i)=>'<div class="stat"><span>'+name+'</span><b>'+s.count[i]+'</b></div>').join('');
    $('plot').innerHTML=A.timingPlot(run,liveTrack);
    $('timing').textContent=s.median==null||s.count[3]>s.total*.65?t('empty'):Math.abs(s.median)<35?t('onTime'):t(s.median>0?'slow':'fast',Math.abs(s.median));
    if(repeatScores.length>1)$('timing').textContent=repeatScores.map(o=>o.accuracy.toFixed(1)+'%').join('  →  ');
    screen('finish');
  }

  function onPress(e){
    const el=e.target.closest('[data-lane]');
    if(!el||mode!=='manual'||scene!=='play'||e.button>0)return;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    trigger('p'+e.pointerId,+el.dataset.lane,true);
  }
  function onRelease(e){
    const id='p'+e.pointerId;
    if(activeInputs.has(id)||resumeHolds.has(id))trigger(id,activeInputs.get(id)??resumeHolds.get(id),false);
  }
  $('zones').addEventListener('pointerdown',onPress);
  for(const event of ['pointerup','pointercancel','lostpointercapture'])$('zones').addEventListener(event,onRelease);
  $('zones').addEventListener('contextmenu',e=>e.preventDefault());
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
    if(panelName==='offsetTest'&&e.code==='Space'&&calibration.active){e.preventDefault();calibration.tap();return;}
    if($('panel').open)return;
    const lane=A.keyLanes[e.code];
    if(e.code==='Escape'||(e.code==='Space'&&scene==='play')){
      if(scene==='play'){e.preventDefault();pauseGame();}
      else if(scene==='paused'){e.preventDefault();resume();}
      else if(scene!=='home'){e.preventDefault();home();}
      return;
    }
    if(scene==='play'&&mode==='manual'&&lane!==undefined){
      e.preventDefault();trigger(e.code,lane,true);return;
    }
    if(scene==='home'&&['ArrowLeft','ArrowRight'].includes(e.code)){
      e.preventDefault();
      const di=e.code==='ArrowLeft'?-1:1;
      deck.stopPreview();select(options()[(options().indexOf(track)+di+options().length)%options().length]);
    }
  });
  document.addEventListener('keyup',e=>{
    if(activeInputs.has(e.code)||resumeHolds.has(e.code))trigger(e.code,activeInputs.get(e.code)??resumeHolds.get(e.code),false);
  });
  document.addEventListener('pointerdown',e=>{if(e.target.id==='calPad'){e.preventDefault();calibration.tap();}});
  document.addEventListener('click',e=>{
    const el=e.target.closest('button');if(!el||el.disabled)return;
    const d=el.dataset;
    if(scene!=='play'&&!calibration.active&&el.id!=='calPad')deck.click('tick',.17);
    if(d.learn){closePanel();start(d.learn,null,null,true);return;}
    if(d.contest){
      const task=panelName==='daily'?today:invite;
      closePanel();pref.level=task.level;select(task.song);
      start(d.contest,null,task);return;
    }
    if(d.practice){
      const plan=rehearsal.plan;
      closePanel();start(d.practice,plan);return;
    }
    if(panelName==='practice')rehearsal.click(el);
    if(panelName==='transfer')transfer.click(el.id);
    if(panelName==='songs'&&picker.click(el))return;
    if(d.set){
      setMix(picker.mixList(d.set));
      if(scene==='finish')home();else closePanel();
      return;
    }
    if(el.id==='refreshMix'){
      deck.stopPreview();picker.recommend();showPanel('sets','#refreshMix');return;
    }
    if(d.shelf){shelf=d.shelf;showPanel('profile','[data-shelf="'+shelf+'"]');return;}
    if('equip' in d){
      const skin=A.career.skins[+d.equip];
      if(skin&&A.career.status(pref.career.xp).level>=skin.at){
        pref.career.skin=+d.equip;save();A.profile.sync();
        showPanel('profile','[data-equip="'+d.equip+'"]');
      }
      return;
    }
    if(d.styleJump){picker.clear(d.styleJump);showPanel('songs');return;}
    if(d.recent){
      pref.level=+d.diff;select(tracks.find(t=>t.id===d.recent));
      if(scene==='finish')home();else closePanel();
      return;
    }
    if(d.panel){showPanel(d.panel);return;}
    if('home' in d||el.id==='learnHome'){home();return;}
    if('reach' in d){pref.reach=+d.reach;readySince=0;showReach();save();return;}
    if('level' in d){pref.level=+d.level;save();displayTrack();return;}
    if(d.lang){pref.lang=d.lang;save();closePanel();translate();return;}
    if(d.lib){library.click(d.lib);return;}
    if(d.listen){preview(options().find(s=>s.id===d.listen));return;}
    if(d.song){
      if(panelName==='records')pref.level=recordLevel;
      select(options().find(s=>s.id===d.song));
      if(scene==='finish')home();else closePanel();
      return;
    }
    if(d.mode){recordMode=d.mode;showPanel('records','[data-mode="'+recordMode+'"]');return;}
    if('rank' in d){recordLevel=+d.rank;showPanel('records','[data-rank="'+recordLevel+'"]');return;}
    switch(el.id){
      case 'random':case 'mix':{
        const selected=picker.pick(el.id==='mix'?3:1);
        if(!selected.length)break;
        if(selected.length>1)setMix(selected);else select(selected[0]);
        if(scene==='finish')home();else closePanel();
        break;
      }
      case 'exitMix':mix=null;displayTrack();break;
      case 'nextMix':
        if(mix&&mix.index+1<mix.list.length&&scene==='finish'){
          select(mix.list[++mix.index],true);start(mode);
        }
        break;
      case 'volume':mute();break;
      case 'saveOffline':A.offline.request('save');break;
      case 'clearOffline':A.offline.request('remove');break;
      case 'fullscreen':fullscreen();break;
      case 'close':closePanel();break;
      case 'listen':preview(track);break;
      case 'cameraStart':start('cam');break;
      case 'calibrateAgain':case 'retry':reframe();break;
      case 'manualStart':start('manual');break;
      case 'switch':start('manual',practice,challenge,learning);break;
      case 'goSong':start(mode);break;
      case 'pause':pauseGame();break;
      case 'resume':resume();break;
      case 'restart':case 'again':case 'learnBack':start(mode,practice,challenge,learning);break;
      case 'copyCard':copyChallenge();break;
      case 'coach':showPanel('practice');break;
      case 'calStart':calibration.start();break;
      case 'calPad':if(!e.detail)calibration.tap();break;
      case 'calApply':pref.latency=calibration.value;save();showPanel('settings');break;
      case 'viewCam':pref.hideCam=!pref.hideCam;save();previewCamera();break;
    }
  });
  document.addEventListener('fullscreenchange',syncFull);
  document.addEventListener('webkitfullscreenchange',syncFull);
  function suspend(){
    if(calibration.active){calibration.stop();showPanel('offsetTest');}
    if(scene==='play')pauseGame();
    device.wake(false);deck.stopPreview();
    if(mode==='cam' && ['setup','paused'].includes(scene)){
      tracker.stop();trackingState(scene==='setup'?'busy':'permission',true);
    }
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();});
  window.addEventListener('pagehide',suspend);
  window.addEventListener('blur',()=>{if(scene==='play')pauseGame();});
  A.initIcons();
  const initial=invite?[]:picker.fromLink(location.search);
  if(initial.length){
    if(initial.length>1)mix={list:initial,index:0,scores:[]};
    track=initial[0];
  }
  translate();
  for(let i=0;i<22;i++){
    const p=document.createElement('b');
    p.style.cssText='left:'+(24+(i*17)%72)+'%;top:'+(i*37%100)+'%;--w:'+(i%3*6+3)+'px;--c:'+(i%2?'#19fff4':'#fff126')+';--t:-'+(i*1.61%5)+'s;--d:'+(3.4+i%5*.72)+'s';
    document.querySelector('.motes').appendChild(p);
  }
  if(invite)showPanel('versus');
  if(A.saveState.notice)toast(t(A.saveState.notice));
})(window.Air);
