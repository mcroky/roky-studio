(function(A){
  'use strict';
  const {$,t,icon,safe,cover,timeText,clamp,makeGrid}=A;

  function durationOf(file){
    return new Promise(resolve=>{
      const src=URL.createObjectURL(file),tag=new Audio();
      const timer=setTimeout(()=>done(0),4000);
      function done(duration){
        clearTimeout(timer);tag.onloadedmetadata=tag.onerror=null;
        URL.revokeObjectURL(src);tag.removeAttribute('src');tag.load();
        resolve(duration);
      }
      tag.preload='metadata';
      tag.onloadedmetadata=()=>done(Number.isFinite(tag.duration)?tag.duration:0);
      tag.onerror=()=>done(0);tag.src=src;
    });
  }
  function resample(buffer){
    // Downmix into short 12 kHz analysis frames without changing the playback buffer.
    const count=Math.floor(buffer.duration*12000);
    const mono=new Float32Array(count);
    const channels=Array.from({length:Math.min(buffer.numberOfChannels,2)},(_,i)=>buffer.getChannelData(i));
    const scale=buffer.sampleRate/12000;
    let start=0;
    for(let i=0;i<count;i++){
      const end=Math.min(buffer.length,Math.max(start+1,Math.round((i+1)*scale)));
      let sum=0;
      for(let j=start;j<end;j++)sum+=channels.length===1?channels[0][j]:(channels[0][j]+channels[1][j])*.5;
      mono[i]=sum/Math.max(1,end-start);
      start=Math.min(end,buffer.length-1);
    }
    return mono;
  }
  function checkDuration(duration){
    if(duration<7.98||duration>360.05)throw Error('length');
  }
  function beatChart(draft){
    const {analysis,bpm,nudge,title,buffer}=draft;
    const grid=makeGrid(analysis,bpm,nudge);
    return {
      id:'custom',custom:true,art:5,title,genre:t('mySong'),duration:buffer.duration,
      preview:Math.min(Math.max(0,grid.grid[8]||0),Math.max(0,buffer.duration-13)),
      buffer,analysis,nudge,...grid
    };
  }
  class Library{
    constructor({deck,showPanel,closePanel,select,remove}){
      Object.assign(this,{deck,showPanel,closePanel,select,remove});
      this.song=null;this.draft=null;this.serial=0;this.taps=[];this.error='';
      $('musicFile').addEventListener('change',e=>{
        const file=e.currentTarget.files?.[0];
        e.currentTarget.value='';
        if(file)this.choose(file);
      });
    }
    controls(){
      if(!A.hasContext)return '<p class="note">'+t('basicAudio')+'</p>';
      const current=this.song
        ?'<div class="localBar"><button class="flat" data-lib="tune">'+icon('equal')+t('tune')+'</button>'+
        '<button data-lib="file" class="flat">'+t('changeSong')+'</button>'+
        '<button data-lib="remove" class="flat" aria-label="'+t('eject')+'" title="'+t('eject')+'">'+icon('close')+'</button></div>'
        :'<button class="importTrack" data-lib="file"><span class="importIcon">'+icon('add')+'</span><span><strong>'+t('importSong')+'</strong><small>'+t('localSong')+'</small></span>'+icon('next')+'</button>';
      return current+(this.error?'<p class="problem" role="alert">'+t(this.error)+'</p>':'')+'<p class="note">'+t('fileTip')+'</p>';
    }
    dispose(){
      this.serial++;this.cancelTask?.();this.cancelTask=null;
      this.draft=null;this.taps=[];this.error='';
    }
    compute(mono){
      if(!window.Worker)return Promise.resolve(A.analyze(mono));
      return new Promise((resolve,reject)=>{
        let worker;
        try{worker=new Worker(A.resource('src/analyze.js'));}catch{return resolve(A.analyze(mono));}
        const finish=(fn,value)=>{worker.terminate();this.cancelTask=null;fn(value);};
        this.cancelTask=()=>finish(reject,Error('canceled'));
        worker.onmessage=e=>e.data.error?finish(reject,Error(e.data.error)):finish(resolve,e.data);
        worker.onerror=()=>finish(reject,Error('corrupt'));
        worker.postMessage(mono,[mono.buffer]);
      });
    }
    async choose(file){
      this.dispose();this.deck.stopPreview();
      const id=this.serial;
      this.showPanel('analyze');
      try{
        if(file.size>40*1024*1024)throw Error('large');
        if(!file.size)throw Error('corrupt');
        await this.deck.unlock();
        const duration=await durationOf(file);
        if(id!==this.serial)return;
        if(duration>0)checkDuration(duration);
        const bytes=await file.arrayBuffer();
        if(id!==this.serial)return;
        const buffer=await this.deck.ctx.decodeAudioData(bytes);
        if(id!==this.serial)return;
        checkDuration(buffer.duration);
        const analysis=await this.compute(resample(buffer));
        if(id!==this.serial)return;
        const title=Array.from(file.name.replace(/\.[^.]*$/,'').trim()||t('mySong')).slice(0,100).join('');
        this.draft={buffer,analysis,title,bpm:analysis.bpm,nudge:0};
        this.showPanel('tune');
      }catch(e){
        if(id!==this.serial)return;
        this.error=['large','length','silence'].includes(e.message)?e.message:'corrupt';
        this.showPanel('songs');
      }
    }
    page(name){
      if(name==='analyze')return '<div class="loader"></div><p class="note">'+t('fileTip')+'</p>';
      if(!this.draft)return '';
      const d=this.draft;
      return '<div class="songRow"><span class="cover" style="'+cover(5)+'"></span><span class="details"><strong dir="auto">'+safe(d.title)+'</strong><small>'+timeText(d.buffer.duration)+' · '+d.analysis.bpm+' BPM</small></span></div>'+
        (d.analysis.confidence<.34?'<p class="problem">'+t('weak')+'</p>':'')+
        '<div class="tempoControl"><button class="flat" data-lib="half">×½</button>'+
        '<label><input id="bpm" type="number" inputmode="decimal" min="50" max="240" step="0.01" value="'+d.bpm+'" aria-label="BPM"> BPM</label>'+
        '<button class="flat" data-lib="double">×2</button></div>'+
        '<div class="duo"><button data-lib="tap" class="flat">'+icon('timer')+'<span>'+t('tap')+'</span></button><button data-lib="reset" class="flat">'+t('resetBeat')+'</button></div>'+
        '<label for="nudge" class="setting">'+t('adjustPhase')+'<output id="shift">'+d.nudge+' ms</output></label>'+
        '<input id="nudge" type="range" min="-300" max="300" step="5" value="'+d.nudge+'">'+
        '<p class="note">'+t('bpmInfo')+'</p>'+
        '<p class="problem" id="bpmError" role="alert" hidden></p>'+
        '<button data-lib="preview" class="btn ghost">'+icon('play')+t('checkBeat')+'</button>'+
        '<button data-lib="use" class="btn primary">'+icon('check')+t('useSong')+'</button>';
    }
    preview(id){
      const btn=document.querySelector('[data-lib="preview"]');
      if(!btn)return;
      const active=id==='check';
      btn.innerHTML=icon(active?'pause':'play')+t(active?'stop':'checkBeat');
      btn.setAttribute('aria-pressed',active);
    }
    values(){
      if(!$('bpm')||!this.draft)return false;
      const bpm=Number($('bpm').value);
      const ok=bpm>=50&&bpm<=240;
      $('bpmError').textContent=ok?'':t('wrongBpm');$('bpmError').hidden=ok;
      if(!ok)return false;
      this.draft.bpm=Math.round(bpm*100)/100;
      this.draft.nudge=+$('nudge').value;
      $('shift').textContent=this.draft.nudge+' ms';
      return true;
    }
    input(el){
      if(!this.draft||!['nudge','bpm'].includes(el.id))return;
      this.deck.stopPreview();this.values();
    }
    click(action){
      if(action==='file'){
        this.error='';this.deck.stopPreview();$('musicFile').click();return;
      }
      if(action==='tune'){
        this.draft={...this.song};this.taps=[];
        this.showPanel('tune');return;
      }
      if(action==='remove'){
        this.deck.stopPreview();this.song=null;this.remove();this.showPanel('songs');return;
      }
      const d=this.draft;if(!d)return;
      switch(action){
        case 'use':{
          if(!this.values())return;
          const song=beatChart(d);
          if(![0,1,2].every(l=>A.chart(song,l).length)){
            $('bpmError').textContent=t('silence');$('bpmError').hidden=false;return;
          }
          this.song=song;this.select(this.song);this.closePanel();return;
        }
        case 'preview':{
          if(!this.values())return;
          const song=beatChart(d);
          if(A.pref.mute){A.$('volume').click();}
          this.deck.listen({...song,id:'check',check:true}).catch(()=>{
            this.deck.stopPreview();
            if($('bpmError')){$('bpmError').textContent=t('noAudio');$('bpmError').hidden=false;}
          });
          return;
        }
        case 'reset':
          $('bpm').value=d.analysis.bpm;$('nudge').value=0;this.taps=[];break;
        case 'half':case 'double':
          $('bpm').value=clamp(Math.round(d.bpm*(action==='half'?.5:2)*100)/100,50,240);break;
        case 'tap':{
          const now=performance.now();
          if(now-this.taps.at(-1)>1600)this.taps=[];
          this.taps.push(now);
          if(this.taps.length>9)this.taps.shift();
          const n=this.taps.length;
          if(n>1)$('bpm').value=clamp(Math.round(60000*(n-1)/(now-this.taps[0])),50,240);
          const btn=document.querySelector('[data-lib="tap"]');
          btn.querySelector('span').textContent=t('tap')+' · '+n;
          if(n<3)return;
          break;
        }
      }
      if(action!=='tap')this.deck.stopPreview();
      this.values();
    }
  }
  A.Library=Library;
})(window.Air);
