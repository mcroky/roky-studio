'use strict';
// The simulation owns timing. This player follows scenes and never waits on
// a download, a user gesture or a line of dialogue to advance a frame.
const nexusMix=(()=>{
  const STORE='nexus.mix.v1',Context=window.AudioContext||window.webkitAudioContext;
  const native=!Context||(location.protocol==='file:'&&!window.nexusAudio);
  const read=key=>{try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}};
  const p=read(STORE),old=[read('nexus.parry.v1'),read('nexus.duel.v1')].sort((a,b)=>(b.savedAt||0)-(a.savedAt||0))[0];
  const percent=(n,d)=>Number.isFinite(n)?Math.max(0,Math.min(100,n)):d;
  const prefs={muted:p.muted==null?old.sfx===false:!!p.muted,music:percent(p.music,55),voice:percent(p.voice,90)};
  const persist=()=>{try{localStorage.setItem(STORE,JSON.stringify(prefs));}catch{}};
  const cache=new Map(),pending=new Map();
  const music={name:'music'},voice={name:'voice'};
  let ctx,started=false,paused=false,reading=null,film=null,match=null,signal=false,signalTimer;
  const quiet=()=>document.hidden||paused;
  const enabled=part=>!prefs.muted&&prefs[part.name]>0;
  const badged=()=>document.querySelector('.story-film [data-cut="listen"]');
  const src=key=>window.nexusAudio?.[key]||'assets/audio/'+key+'.mp3';
  function load(key,loop){
    if(cache.has(key)){
      const record=cache.get(key);cache.delete(key);cache.set(key,record);
      return Promise.resolve(record.buffer);
    }
    if(pending.has(key))return pending.get(key);
    const request=fetch(src(key)).then(r=>{
      if(!r.ok)throw Error('Audio unavailable');
      return r.arrayBuffer();
    }).then(bytes=>ctx.decodeAudioData(bytes)).then(buffer=>{
      cache.set(key,{buffer,loop});
      const group=[...cache.keys()].filter(k=>cache.get(k).loop===loop);
      if(group.length>(loop?3:10))cache.delete(group[0]);
      return buffer;
    }).finally(()=>pending.delete(key));
    pending.set(key,request);
    return request;
  }
  function warm(key,loop=false){
    if(ctx&&enabled(loop?music:voice)&&(loop||voiceIndex.has(key)))load(key,loop).catch(()=>{});
  }
  function level(part){
    if(!enabled(part))return 0;
    if(part===voice)return .89*prefs.voice/100*(signal?.4:1);
    return .66*prefs.music/100*(match?.89:1)*(signal?.16:voice.player?.26:1);
  }
  function volume(player,value,seconds=.08){
    if(!player)return;
    if(player.audio){player.audio.volume=value;return;}
    const param=player.node.gain,now=ctx.currentTime;
    param.cancelScheduledValues(now);
    param.setTargetAtTime(value,now,Math.max(.004,seconds/3));
  }
  function balance(){
    volume(music.player,level(music),signal?.04:voice.player?.09:.47);
    volume(voice.player,level(voice),signal?.025:.15);
  }
  function retire(part,fade=0){
    const a=part.player;
    part.player=null;part.request=null;
    if(!a)return;
    if(a.audio){a.audio.pause();a.audio.onended=null;a.audio.removeAttribute('src');a.audio.load();}
    else{
      volume(a,0,fade);
      a.source.stop(ctx.currentTime+fade);
    }
    if(part===voice)balance();
  }
  function badge(state){
    const b=badged();
    if(!b)return;
    b.dataset.state=state;
    const title=state==='failed'?'음성 다시 불러오기':!enabled(voice)?'음성 켜고 듣기':'대사 다시 듣기';
    b.title=title;b.setAttribute('aria-label',title);
    b.querySelector('em').textContent=state==='failed'?'재시도':!enabled(voice)?'음성 켜기':'다시 듣기';
  }
  async function play(part){
    const key=part.key,loop=part===music;
    if(!key||part.request||part.player||!started||quiet()||!enabled(part))return;
    const ticket=part.request={};
    if(!loop)badge('loading');
    try{
      // Collapse rapid page turns. Ignore any previous decode still in flight.
      await Promise.resolve();
      if(ticket!==part.request)return;
      const buffer=native?null:await load(key,loop);
      if(ticket!==part.request)return;
      if(quiet()){part.request=null;return;}
      if(!loop&&performance.now()>part.deadline){part.request=part.key=null;return;}
      const a=part.player={key};
      const done=()=>{
        if(a.node){a.source.disconnect();a.node.disconnect();}
        if(part.player!==a)return;
        part.player=part.request=part.key=null;
        if(!loop){balance();badge('idle');}
        if(sample===key)stopSample();
      };
      if(native){
        const audio=a.audio=new Audio(src(key));
        audio.loop=loop;audio.onended=done;
        volume(a,level(part));await audio.play();
        if(ticket!==part.request)return;
      }else{
        const s=a.source=ctx.createBufferSource(),node=a.node=ctx.createGain();
        node.gain.value=loop?0:level(part);
        s.buffer=buffer;s.loop=loop;s.connect(node);node.connect(ctx.destination);s.onended=done;
        s.start();
        if(loop)volume(a,level(part),.55);
      }
      part.request=null;
      if(!loop){balance();badge('playing');}
    }catch{
      if(ticket!==part.request)return;
      retire(part);part.key=null;
      if(sample===key)stopSample();
      if(!loop)badge('failed');
    }
  }
  function choose(part,key,deadline=Infinity){
    if(part===music&&part.key===key)return;
    retire(part,part===music&&enabled(music)?.48:.012);
    part.key=key;part.deadline=deadline;
    if(part===voice)badge('idle');
    play(part);
  }
  function refresh(){
    if(!started)return;
    if(ctx){
      if(quiet()&&ctx.state==='running')ctx.suspend().catch(()=>{});
      else if(!quiet()&&ctx.state!=='running')ctx.resume().catch(()=>{});
    }
    for(const part of [voice,music]){
      if(!enabled(part)){retire(part);continue;}
      const el=part.player?.audio;
      if(el){if(quiet())el.pause();else if(el.paused)el.play().catch(()=>{});}
      play(part);
    }
    balance();
  }
  function unlock(){
    if(quiet()||prefs.muted)return;
    if(started&&(!ctx||ctx.state==='running'))return;
    try{if(!native)ctx??=new Context();started=true;refresh();}catch{}
  }
  function toggle(){
    prefs.muted=!prefs.muted;persist();unlock();refresh();
    if(prefs.muted){badge('idle');stopSample();}
    document.dispatchEvent(new Event('nexusvolume'));
  }
  function change(name,value){
    prefs[name]=percent(value,prefs[name]);persist();unlock();refresh();
    if(!value&&sample&&name===(voiceIndex.has(sample)?'voice':'music'))stopSample();
  }
  function scene(){
    const id=film??reading;
    choose(music,match?'fight'+match.stage:id==null?null:'story'+id);
  }
  function reader(id){
    reading=id;scene();
    if(id!=null)warm(id+'.air');
  }
  function filmAt(id){
    film=id;choose(voice,null);scene();
  }
  function speak(key){
    choose(voice,voiceIndex.has(key)?key:null);
  }
  function repeat(key){
    if(prefs.muted)toggle();
    if(!prefs.voice)change('voice',90);
    unlock();speak(key);
  }
  function rest(on){
    if(paused===on)return;
    paused=on;refresh();
  }
  function line(s,key){
    if(!match)return;
    const phrase=bossLines[key];
    if(phrase){
      const subtitle=document.querySelector('.foe-voice');
      if(subtitle){
        subtitle.textContent='“'+phrase+'”';subtitle.hidden=false;
        match.until=s.time+2.25;
      }
    }
    choose(voice,voiceIndex.has(key)?key:null,performance.now()+850);
  }
  function start(s){
    stopSample();
    clearTimeout(signalTimer);signal=false;rest(false);
    choose(voice,null);match=null;
    if(s&&!s.practice&&!s.school){
      const stage=s.hunt?.stage??s.foe?.id??6;
      const boss=s.hunt?'h'+s.hunt.id:stage===6?'6':null;
      match={stage,boss};
      if(boss&&!s.chapter)line(s,boss+'.entrance');
      if(boss)warm(boss+'.rage');
      else if(!s.memory)warm(stage+'.phase');
      if(s.chapter)warm(stage+'.counter');
    }
    scene();
  }
  function event(s,e){
    if(!match)return;
    if(e.type==='end'){start(null);return;}
    if(e.type==='signal'){
      clearTimeout(signalTimer);signal=true;balance();
      signalTimer=setTimeout(()=>{signal=false;balance();},270);
    }
    if(e.type==='link'&&s.chapter&&s.stats.links===1)line(s,match.stage+'.counter');
    if(e.type==='phase'||e.type==='transform'){
      line(s,match.boss?match.boss+'.rage':match.stage+'.phase');
    }
  }
  function tick(s){
    if(match?.until&&s.time>=match.until){
      const el=document.querySelector('.foe-voice');
      if(el)el.hidden=true;
      match.until=null;
    }
  }
  let sample=null;
  function stopSample(){
    if(!sample)return;
    sample=null;
    choose(voice,null);choose(music,null);
    document.querySelectorAll('[data-listen]').forEach(el=>el.setAttribute('aria-pressed','false'));
  }
  function samples(id){
    const place=id===6?'0번 승강장':duelModes.foes[id].world;
    return [['story'+id,'이야기'],['fight'+id,'전투'],[id+'.counter',id===6?'한서윤':people[id*3].name],
        [id===6?'6.entrance':id+'.threat',id===6?'베른':duelModes.foes[id].name]]
      .map(([key,name],i)=>{
        const disabled=i>1&&!voiceIndex.has(key);
        return `<button type="button" data-listen="${key}" aria-pressed="false" aria-label="${place} ${name} ${disabled?'자막 전용':'미리 듣기'}" ${disabled?'disabled':''}>
          ${disabled?'자막 전용':icon('play',14)+name}</button>`;
      }).join('');
  }
  document.addEventListener('change',e=>{
    if(!e.target.hasAttribute('data-sound-world'))return;
    stopSample();
    document.querySelector('.mix-samples').innerHTML=samples(Number(e.target.value));
  });
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-listen]');
    if(!button||button.disabled)return;
    const key=button.dataset.listen,again=sample===key;
    stopSample();
    if(again)return;
    if(prefs.muted)toggle();
    const part=voiceIndex.has(key)?voice:music;
    if(!enabled(part)){
      change(part.name,part===voice?90:55);
      const input=document.querySelector('[data-mix="'+part.name+'"]');
      input.value=prefs[part.name];input.previousElementSibling.value=input.value+'%';
    }
    sample=key;button.setAttribute('aria-pressed','true');
    choose(part,key);
  });
  function controls(lobby){
    const sliders=[['voice','한국어 음성'],['music','이야기 · 전투 음악']].map(([k,n])=>
      `<label>${n}<span><output>${prefs[k]}%</output>
      <input type="range" min="0" max="100" step="5" data-mix="${k}" value="${prefs[k]}"></span></label>`).join('');
    if(!lobby)return sliders;
    return sliders+`<section class="mix-room">
      <label>미리 듣기<select data-sound-world>${duelModes.foes.map((f,id)=>
        `<option value="${id}">${id===6?'0번 승강장':f.world}</option>`).join('')}</select></label>
      <div class="mix-samples">${samples(0)}</div>
    </section>`;
  }
  document.addEventListener('input',e=>{
    const k=e.target.dataset?.mix;
    if(k!=='voice'&&k!=='music')return;
    change(k,Number(e.target.value));
    e.target.previousElementSibling.value=prefs[k]+'%';
  });
  for(const key of ['pointerdown','keydown','click'])document.addEventListener(key,unlock,true);
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('pagehide',()=>{ctx?.suspend().catch(()=>{});});
  window.addEventListener('pageshow',refresh);
  return {reader,filmAt,speak,repeat,warm,rest,start,event,tick,controls,toggle,stopSample,
    get muted(){return prefs.muted;},get voiceOn(){return enabled(voice);}};
})();
