(function(A){
  'use strict';
  const {pref,clamp}=A;

  // Binary assets can be in the web directory or the portable single-file edition.
  function bytes(key){
    const src=window.AIR_FILES?.[key];
    if(!src)return null;
    const raw=atob(src), data=new Uint8Array(raw.length);
    for(let i=0;i<data.length;i++)data[i]=raw.charCodeAt(i);
    return data;
  }
  const urls=new Map();
  function resource(key,type='text/javascript'){
    if(!window.AIR_FILES)return new URL(key,location.href).href;
    if(!urls.has(key)){
      const buffer=bytes(key);
      if(!buffer)throw Error('Missing resource '+key);
      urls.set(key,URL.createObjectURL(new Blob([buffer],{type})));
    }
    return urls.get(key);
  }

  class AudioDeck{
    constructor(){
      this.ctx=null;this.source=null;this.preview=null;this.cache=new Map();this.serial=0;
      this.timeBase=0;this.startAt=0;this.pausedTime=0;
    }
    async unlock(){
      if(!this.ctx){
        const Context=window.AudioContext||window.webkitAudioContext;
        const ctx=this.ctx=new Context({latencyHint:'interactive'});
        this.master=ctx.createGain();this.master.connect(ctx.destination);
        ctx.addEventListener?.('sinkchange',()=>this.resetClock());
        ctx.addEventListener?.('statechange',()=>this.resetClock());
        this.music=ctx.createGain();this.music.connect(this.master);
        this.effects=ctx.createGain();this.effects.connect(this.master);
        this.analyzer=ctx.createAnalyser();this.analyzer.fftSize=128;this.analyzer.smoothingTimeConstant=.76;
        this.analyzer.connect(this.music);
        this.fft=new Uint8Array(this.analyzer.frequencyBinCount);
        this.update();
        this.buildClicks();
      }
      if(this.ctx.state!=='running')await this.ctx.resume();
    }
    update(){
      if(!this.ctx)return;
      const at=this.ctx.currentTime;
      this.master.gain.setTargetAtTime(pref.mute?0:.9,at,.009);
      this.music.gain.setTargetAtTime((pref.volume/100)**2,at,.016);
      this.effects.gain.setTargetAtTime((pref.fx/100)**2,at,.012);
    }
    async load(track){
      await this.unlock();
      if(track.buffer)return track.buffer;
      const id=track.id;
      if(!this.cache.has(id)){
        // Retain only the current song. Previews and play can share an in-flight decode.
        this.cache.clear();
        const req=(async()=>{
          const path='assets/music/'+id+'.mp3';
          let data=bytes(path)?.buffer;
          if(!data){
            const result=await fetch(path);
            if(!result.ok)throw Error(result.status);
            data=await result.arrayBuffer();
          }
          return this.ctx.decodeAudioData(data);
        })();
        this.cache.set(id,req);
        req.catch(()=>{if(this.cache.get(id)===req)this.cache.delete(id);});
      }
      return this.cache.get(id);
    }
    stopPreview(){
      this.serial++;
      this.pendingId=null;
      if(this.preview){
        const {source,gain}=this.preview;
        const t=this.ctx.currentTime;
        source.onended=null;
        gain.gain.cancelScheduledValues(t);gain.gain.setTargetAtTime(0,t,.018);
        try{source.stop(t+.09);}catch{}
        this.preview=null;
      }
      this.onPreview?.(null);
    }
    async listen(track){
      const same=this.preview?.id===track.id||this.pendingId===track.id;
      this.stopPreview();
      if(same)return;
      const serial=this.serial;
      this.pendingId=track.id;this.onPreview?.(track.id);
      const buffer=await this.load(track);
      if(serial!==this.serial)return;
      this.pendingId=null;
      const ctx=this.ctx, at=ctx.currentTime+.035;
      const from=Math.min(track.preview,Math.max(0,buffer.duration-13));
      const len=Math.min(buffer.duration-from,12);
      const gain=ctx.createGain();gain.connect(this.music);
      gain.gain.setValueAtTime(0,at);
      gain.gain.linearRampToValueAtTime(.86,at+.14);
      gain.gain.setValueAtTime(.86,at+len-.65);
      gain.gain.linearRampToValueAtTime(0,at+len);
      const source=ctx.createBufferSource();source.buffer=buffer;source.connect(gain);
      this.preview={source,gain,id:track.id};
      if(track.check){
        // Route the short preview clicks through the same fade to cancel them immediately.
        for(const tick of track.grid){
          const offset=tick-from;
          if(offset<0||offset>=len-.04)continue;
          const click=ctx.createBufferSource(),volume=ctx.createGain();
          click.buffer=this.sounds.tick;
          click.playbackRate.value=1.18;volume.gain.value=.91;
          click.connect(volume);volume.connect(gain);click.start(at+offset);
        }
      }
      source.onended=()=>{if(serial===this.serial){this.preview=null;this.onPreview?.(null);}};
      source.start(at,from,len);
    }
    startLesson(offset=0,delay=0){
      this.stopPreview();this.stop();
      this.learning=true;
      this.timeBase=this.ctx.currentTime+delay-offset;
      this.pausedTime=offset;
    }
    start(buffer,offset,delay=0,practice=null){
      this.stopPreview();
      this.stop();
      const ctx=this.ctx;
      const source=ctx.createBufferSource();
      source.buffer=buffer;
      source.playbackRate.value=practice?.speed||1;
      this.envelope=ctx.createGain();
      this.envelope.connect(this.analyzer);
      source.connect(this.envelope);
      const begin=ctx.currentTime+delay;
      this.timeBase=begin-offset;
      this.startAt=begin;
      const at=Math.max(begin,this.timeBase);
      this.envelope.gain.setValueAtTime(0,at);
      this.envelope.gain.linearRampToValueAtTime(1,at+.016);
      const rate=practice?.speed||1,from=practice?.start||0;
      const seek=clamp(from+Math.max(0,offset)*rate,0,buffer.duration);
      source.start(at,seek);
      if(practice){
        const end=Math.max(at+.02,this.timeBase+(practice.end-from)/rate);
        this.envelope.gain.setValueAtTime(1,Math.max(at+.016,end-.068));
        this.envelope.gain.linearRampToValueAtTime(0,end);
        source.stop(end);
        if(practice.ticks?.length){
          // Schedule only the next few seconds, then top up. Cancelling one bus silences all queued taps.
          const bus=this.tickBus=ctx.createGain();
          bus.gain.value=.57;bus.connect(this.effects);
          let i=0;
          const queue=()=>{
            const now=ctx.currentTime;
            while(i<practice.ticks.length&&this.timeBase+practice.ticks[i]<now+1.5){
              const time=this.timeBase+practice.ticks[i++];
              if(time<Math.max(now,at)-.002)continue;
              const tick=ctx.createBufferSource();
              tick.buffer=this.sounds.tick;tick.connect(bus);tick.start(time);
            }
            if(i<practice.ticks.length)this.nextTick=setTimeout(queue,500);
          };
          queue();
        }
      }
      this.source=source;
      this.pausedTime=offset;
    }
    // Use the sample being presented to the listener, not the buffer being rendered.
    // Hardware timestamps already include device delay. Never subtract it twice.
    resetClock(){
      this.clockAt=null;this.measuredDelay=null;this.noTimestamp=false;
      this.routeSince=null;this.route=null;
    }
    audibleTime(){
      const ctx=this.ctx,rendered=ctx.currentTime,now=performance.now();
      // The base latency is a fallback, not an additional delay.
      const reported=ctx.outputLatency>0?ctx.outputLatency:ctx.baseLatency||0;
      let current=rendered-clamp(reported,0,.4),measured=false;
      if(ctx.state==='running'&&ctx.getOutputTimestamp&&!this.noTimestamp){
        try{
          const stamp=ctx.getOutputTimestamp();
          const age=(now-stamp.performanceTime)/1000;
          const sample=stamp.contextTime+age;
          if(stamp.contextTime>0&&stamp.performanceTime>0&&age>=-.02&&age<=.12&&
             sample<=rendered+.005&&sample>=rendered-.45){
            current=Math.min(rendered,sample);measured=true;
          }
        }catch{this.noTimestamp=true;}
      }
      if(ctx.state==='running'){
        // Ignore brief holes in output timestamps. Blend small discontinuities
        // over a few frames but re-anchor immediately after a large interruption.
        if(measured){
          this.measuredDelay=rendered-current;this.measuredAt=now;
        }else if(this.measuredDelay!=null&&now-this.measuredAt<240)current=rendered-this.measuredDelay;
        const delay=rendered-current;
        const route=delay>(this.route==='buffered'?.065:.09)?'buffered':'normal';
        if(route===this.route)this.routeSince=null;
        else{
          this.routeSince??=now;
          if(!this.route||now-this.routeSince>=450){
            this.route=route;this.routeSince=null;this.onRoute?.(route);
          }
        }
        if(this.clockAt!=null&&now>this.clockAt&&now-this.clockAt<100){
          const dt=(now-this.clockAt)/1000,predicted=this.lastClock+dt;
          if(Math.abs(current-predicted)<.027){
            current=Math.min(rendered,predicted+(current-predicted)*Math.min(1,dt/.065));
          }
        }
        this.clockAt=now;
      }
      // A route change or a coarse timestamp must not replay a hit.
      this.lastClock=Math.max(this.lastClock??current,current);
      return this.lastClock;
    }
    position(){
      return this.source||this.learning?this.audibleTime()-this.timeBase:this.pausedTime;
    }
    pause(){
      this.pausedTime=Math.max(this.pausedTime,this.position());
      this.stop();
      return this.pausedTime;
    }
    stop(){
      this.learning=false;
      clearTimeout(this.nextTick);this.tickBus?.disconnect();this.tickBus=null;
      if(this.source){
        const t=this.ctx.currentTime;
        this.envelope.gain.cancelScheduledValues(t);
        this.envelope.gain.setTargetAtTime(0,t,.007);
        try{this.source.stop(t+.04);}catch{}
        this.source=null;
      }
    }
    spectrum(){
      this.analyzer.getByteFrequencyData(this.fft);
      return this.fft;
    }
    // Short, non-musical button, rim and drum transients. No timing is driven by FX.
    buildClicks(){
      const ctx=this.ctx;
      this.sounds={};
      const make=(name,length,frequency,bend,noise,decay)=>{
        const buffer=ctx.createBuffer(1,Math.ceil(length*ctx.sampleRate),ctx.sampleRate);
        const y=buffer.getChannelData(0);
        let phase=0,last=0;
        for(let i=0;i<y.length;i++){
          const t=i/ctx.sampleRate;
          phase+=(frequency+bend*Math.exp(-t*115))*Math.PI*2/ctx.sampleRate;
          const n=Math.random()*2-1;
          const tick=(n-last)*noise*Math.exp(-t*125);last=n;
          y[i]=(Math.sin(phase)*.55+tick)*Math.min(1,t*1900)*Math.exp(-t*decay);
        }
        this.sounds[name]=buffer;
      };
      make('hit',.13,184,870,.46,54);
      make('great',.10,225,450,.38,60);
      make('tick',.065,710,290,.26,96);
      make('start',.13,125,700,.24,49);
      make('miss',.1,76,50,.04,55);
    }
    click(name='tick',amplitude=.33){
      if(!this.ctx||pref.mute||pref.fx===0||!this.sounds[name])return;
      const source=this.ctx.createBufferSource(),gain=this.ctx.createGain();
      source.buffer=this.sounds[name];
      source.playbackRate.value=.97+Math.random()*.06;
      gain.gain.value=amplitude;
      source.connect(gain);gain.connect(this.effects);
      source.start();
    }
  }
  // Some embedded browsers expose media playback but no Web Audio at all.
  // Follow the element's playback clock (including buffering) after the count-in.
  class MediaDeck extends AudioDeck{
    async unlock(){
      if(typeof Audio==='undefined')throw Error('No media playback');
    }
    update(){
      const media=this.source?.audio||this.preview?.audio;
      if(!media)return;
      media.muted=pref.mute;
      media.volume=(pref.volume/100)**2;
    }
    async load(track){
      await this.unlock();
      const key=track.id;
      if(!this.cache.has(key)){
        this.cache.clear();
        const request=(async()=>{
          const path='assets/music/'+key+'.mp3';
          const audio=new Audio();
          const uri=window.AIR_FILES?'data:audio/mpeg;base64,'+window.AIR_FILES[path]:resource(path);
          await new Promise((ok,fail)=>{
            const timer=setTimeout(()=>settle(false),25000);
            const settle=success=>{
              clearTimeout(timer);audio.onerror=audio.oncanplay=null;
              success?ok():fail(Error(audio.error?.message||'media'));
            };
            audio.onerror=()=>settle(false);
            audio.oncanplay=()=>settle(true);
            audio.preload='auto';audio.src=uri;audio.load();
          });
          return {audio,duration:track.duration};
        })();
        this.cache.set(key,request);
        request.catch(()=>{if(this.cache.get(key)===request)this.cache.delete(key);});
      }
      return this.cache.get(key);
    }
    stopPreview(){
      this.serial++;this.pendingId=null;
      clearInterval(this.previewTimer);
      this.preview?.audio.pause();this.preview=null;
      this.onPreview?.(null);
    }
    async listen(track){
      const same=this.pendingId===track.id||this.preview?.id===track.id;
      this.stopPreview();if(same)return;
      const serial=this.serial;
      this.pendingId=track.id;this.onPreview?.(track.id);
      const {audio}=await this.load(track);
      if(serial!==this.serial)return;
      this.pendingId=null;this.preview={id:track.id,audio};
      audio.playbackRate=1;audio.currentTime=track.preview;
      this.update();
      try{await audio.play();}catch(e){if(serial===this.serial)throw e;}
      if(serial!==this.serial)return;
      this.previewTimer=setInterval(()=>{
        if(audio.ended||audio.currentTime>=track.preview+12)this.stopPreview();
      },100);
    }
    startLesson(offset=0,delay=0){
      this.stopPreview();this.stop();
      this.learning=true;
      this.timeBase=performance.now()/1000+delay-offset;
      this.pausedTime=offset;
    }
    start(buffer,offset,delay=0,practice=null){
      this.stopPreview();this.stop();
      const {audio}=buffer;
      this.source=buffer;this.pausedTime=offset;
      this.rate=practice?.speed||1;
      this.from=practice?.start||0;
      this.timeBase=performance.now()/1000+delay-offset;
      this.seek=Math.max(0,offset);this.started=false;
      audio.currentTime=this.from+this.seek*this.rate;
      audio.playbackRate=this.rate;
      if('preservesPitch' in audio)audio.preservesPitch=false;
      this.update();
    }
    position(){
      const clock=performance.now()/1000-this.timeBase;
      if(this.learning)return clock;
      if(!this.source)return this.pausedTime;
      const {audio,duration}=this.source;
      if(!this.started){
        if(clock<this.seek)return clock;
        this.started=true;
        const id=this.playId;
        audio.play().catch(()=>{if(this.playId===id)this.onError?.();});
      }
      if(audio.ended)return duration/this.rate+1;
      return (audio.currentTime-this.from)/this.rate;
    }
    stop(){
      this.playId=(this.playId||0)+1;
      this.learning=false;
      this.source?.audio.pause();this.source=null;
    }
    spectrum(){return null;}
    click(){}
  }
  const hasContext=!!(window.AudioContext||window.webkitAudioContext);
  Object.assign(A,{bytes,resource,hasContext,AudioDeck:hasContext?AudioDeck:MediaDeck});
})(window.Air);
