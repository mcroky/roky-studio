(function(root){
  'use strict';
  const A=root.Air||(typeof require==='function'?require('./engine.js'):null);
  const {chart,beatTime,clamp}=A;
  function section(song,bar,count){
    const total=Math.ceil((song.last+1)/4);
    bar=count?clamp(bar,0,Math.max(0,total-count)):0;
    const start=bar?Math.max(0,beatTime(song,4*bar)):0;
    const end=(!count||bar+count>=total)?song.duration:Math.min(song.duration,beatTime(song,(bar+count)*4));
    return {start,end,bar,count};
  }
  function cut(notes,range,speed){
    return notes.filter(n=>n.time>=range.start-.001&&n.time<range.end-.12).map(n=>{
      const len=Math.max(0,Math.min(n.len,range.end-.12-n.time));
      return {...n,time:Math.max(0,n.time-range.start)/speed,len:len>.12?len/speed:0};
    });
  }
  function emphasis(song,notes,count,misses=false){
    const bins=Array(Math.ceil((song.last+1)/4)).fill(0);
    for(const n of notes){
      const i=Math.floor(n.beat/4);
      bins[i]+=(misses?[0,.3,.66,1][n.rank]??0:1);
    }
    let peak=0,high=-1;
    for(let i=0;i<=Math.max(0,bins.length-count);i++){
      let sum=0;
      for(let j=0;j<count;j++){
        const weight=1-.2*Math.abs(2*(j+.5)/count-1);
        sum+=(bins[i+j]||0)*weight;
      }
      if(sum>high){high=sum;peak=i;}
    }
    return {bins,peak,high};
  }
  function playback(song,training){
    const {start,end,speed}=training||{start:0,end:song.duration,speed:1};
    // Stage lighting and notes follow the same locally adjusted beat grid, even in a slowed loop.
    const pulseGrid=Array.from({length:Math.floor(song.last)+2},(_,i)=>(beatTime(song,i)-start)/speed);
    return {...song,pulseGrid,offset:(song.offset-start)/speed,duration:(end-start)/speed,bpm:song.bpm*speed};
  }
  function median(samples){
    const a=samples.slice().sort((x,y)=>x-y),mid=a.length>>1;
    return a.length%2?a[mid]:(a[mid-1]+a[mid])/2;
  }
  class Rehearsal {
    prepare(song,level,previous=null){
      this.song=song;this.level=level;
      this.notes=chart(song,level);
      this.bars=Math.ceil((song.last+1)/4);
      this.draft={bar:0,count:this.bars>8?8:0,speed:.85,repeat:false,clicks:false};
      this.previous=previous;
      if(previous){
        const intense=emphasis(song,previous,8,true);
        if(intense.high>0)this.draft.bar=intense.peak;
        else {this.previous=null;this.draft.bar=emphasis(song,this.notes,8).peak;}
      }
      this.density=emphasis(song,this.notes,8).bins;
    }
    get plan(){
      const d=this.draft;
      const region=section(this.song,d.bar,d.count);
      const ticks=[];
      if(d.clicks){
        for(let i=region.bar*4;i<=this.song.last;i++){
          const at=beatTime(this.song,i);
          if(at>region.end-.02)break;
          if(at>=region.start)ticks.push((at-region.start)/d.speed);
        }
      }
      return {...region,speed:d.speed,clicks:d.clicks,ticks,repeat:d.repeat,notes:cut(this.notes,region,d.speed)};
    }
    html(choices){
      const {t,safe,icon,cover,levels}=A;
      const d=this.draft;
      const choicesForBars=[];
      if(this.bars>8)choicesForBars.push([8,t('bars',8)]);
      if(this.bars>16)choicesForBars.push([16,t('bars',16)]);
      choicesForBars.push([0,t('fullTrack')]);
      return '<div class="songRow"><span class="cover" style="'+cover(this.song.art)+'"></span><span class="details"><strong dir="auto">'+safe(this.song.title)+'</strong><small>'+levels[this.level]+' · '+this.song.bpm+' BPM</small></span></div>'+
        '<label class="setting">'+t('speed')+'<output id="drillBpm"></output></label>'+
        choices('rate',[[.65,'65%'],[.85,'85%'],[1,'100%']],d.speed)+
        '<label class="setting" for="startBar">'+t('range')+'<output id="span"></output></label>'+
        choices('bars',choicesForBars,d.count)+
        '<div class="density" aria-hidden="true">'+this.density.map(v=>'<b style="height:'+Math.max(7,100*v/Math.max(...this.density))+'%"></b>').join('')+'</div>'+
        '<input type="range" min="0" max="'+Math.max(0,this.bars-8)+'" step="1" id="startBar" aria-label="'+t('range')+'" value="'+d.bar+'">'+
        '<div class="focusRow"><button id="peak">'+icon('equal')+t(this.previous?'focusClip':'fastClip')+'</button><span id="drillCount"></span></div>'+
        (A.hasContext?'<label class="setting">'+t('tapPractice')+'<input id="withTicks" type="checkbox" '+(d.clicks?'checked':'')+'></label>':'')+
        '<label class="setting">'+t('reps')+'<input id="repeat" type="checkbox" '+(d.repeat?'checked':'')+'></label>'+
        '<p class="note" id="drillNote"></p>'+
        '<button class="btn primary" data-practice="cam">'+icon('camera')+t('camera')+'</button>'+
        '<button class="btn ghost" data-practice="manual">'+icon('pad')+t('manual')+'</button>';
    }
    render(){
      const {$,all,timeText,t}=A;
      const d=this.draft,p=this.plan;
      d.bar=p.bar;
      for(const el of all('[data-bars]'))el.setAttribute('aria-pressed',+el.dataset.bars===d.count);
      for(const el of all('[data-rate]'))el.setAttribute('aria-pressed',+el.dataset.rate===d.speed);
      for(const el of all('[data-practice]'))el.disabled=!p.notes.length;
      $('drillNote').textContent=t(!p.notes.length?'noNotes':'practiceInfo');
      $('drillBpm').textContent=Math.round(this.song.bpm*d.speed*10)/10+' BPM';
      $('drillCount').textContent=t('notes',p.notes.length);
      $('span').textContent=timeText(p.start)+' – '+timeText(p.end);
      $('startBar').max=Math.max(0,this.bars-d.count);
      $('startBar').value=p.bar;
      $('peak').disabled=this.bars<=8;
      $('startBar').hidden=!d.count;
      all('.density b').forEach((b,i)=>b.classList.toggle('current',!d.count||(i>=p.bar&&i<p.bar+d.count)));
    }
    input(el){
      if(el.id==='startBar')this.draft.bar=+el.value;
      else if(el.id==='repeat')this.draft.repeat=el.checked;
      else if(el.id==='withTicks')this.draft.clicks=el.checked;
      else return;
      this.render();
    }
    click(el){
      const d=el.dataset;
      if('rate' in d)this.draft.speed=+d.rate;
      else if('bars' in d)this.draft.count=+d.bars;
      else if(el.id==='peak'){
        if(!this.draft.count)this.draft.count=8;
        this.draft.bar=emphasis(this.song,this.previous||this.notes,this.draft.count,!!this.previous).peak;
      }else return;
      this.render();
    }
  }
  class Calibration{
    constructor(deck){this.deck=deck;this.id=0;this.active=false;}
    html(){
      const {t,icon}=A;
      return '<p>'+t('tapInfo')+'</p><button id="calPad" disabled>0 / 8</button>'+
        '<p id="calInfo" role="status" class="note"></p>'+
        '<div class="duo"><button id="calStart" class="btn ghost">'+icon('timer')+t('tapBegin')+'</button>'+
        '<button id="calApply" disabled class="btn primary">'+t('setOffset')+'</button></div>';
    }
    stop(){
      this.id++;this.active=false;
      clearTimeout(this.timer);cancelAnimationFrame(this.raf);
      this.gain?.disconnect();this.gain=null;
    }
    async start(){
      const {$,pref,t}=A;
      this.stop();const token=this.id;
      $('calApply').disabled=true;
      if(pref.mute){$('calInfo').textContent=t('tapSound');return;}
      try{await this.deck.unlock();}catch{if($('calInfo'))$('calInfo').textContent=t('noAudio');return;}
      if(token!==this.id)return;
      const ctx=this.deck.ctx;
      this.gain=ctx.createGain();this.gain.gain.value=.73;
      this.gain.connect(this.deck.master);
      this.origin=ctx.currentTime+.74;
      this.samples=[];this.last=-99;this.active=true;
      $('calInfo').textContent='100 BPM';$('calStart').textContent=t('againTap');
      $('calPad').disabled=false;$('calPad').textContent='0 / 8';$('calPad').focus();
      for(let i=0;i<18;i++){
        const click=ctx.createBufferSource();click.buffer=this.deck.sounds.tick;
        click.connect(this.gain);click.start(this.origin+i*.6);
      }
      const tick=()=>{
        if(!this.active)return;
        const beats=(ctx.currentTime-this.deck.latency-this.origin)/.6;
        $('calPad').classList.toggle('beat',beats>=0&&beats%1<.17);
        this.raf=requestAnimationFrame(tick);
      };
      tick();
      this.timer=setTimeout(()=>{
        this.stop();
        $('calInfo').textContent=t('waitTap');$('calPad').disabled=true;
        $('calPad').classList.remove('beat');
      },11700);
    }
    tap(){
      if(!this.active)return;
      const {$,t}=A;
      const elapsed=this.deck.ctx.currentTime-this.deck.latency-this.origin;
      const beat=Math.round(elapsed/.6);
      if(beat<0||beat>=18||beat===this.last)return;
      this.last=beat;
      this.samples.push((elapsed-beat*.6)*1000);
      $('calPad').textContent=this.samples.length+' / 8';
      if(this.samples.length===8){
        this.stop();
        const medianMs=median(this.samples);
        this.value=clamp(Math.round(medianMs/5)*5,-300,300);
        $('calInfo').textContent=t('tapResult')+'  '+(this.value>0?'+':'')+this.value+' ms';
        $('calPad').disabled=true;$('calPad').classList.remove('beat');
        $('calApply').disabled=false;$('calApply').focus();
      }
    }
  }
  function timingPlot(run,live){
    const {t}=A;
    const points=run.notes.map(n=>{
      const px=4+392*n.time/live.duration;
      const py=n.rank===3?24:24+19*clamp(n.diff/run.win[2],-1,1);
      const color=['#fff22c','#10e8ed','#8cf395','#ff5f8d'][n.rank];
      return n.rank===3?'<path stroke="'+color+'" stroke-width="2.1" d="M'+px.toFixed(2)+' 20v8"/>':
        '<circle cx="'+px.toFixed(2)+'" cy="'+py.toFixed(2)+'" r="2.4" fill="'+color+'"/>';
    }).join('');
    return '<div><span>'+t('earlyLabel')+'</span><span>'+t('lateLabel')+'</span></div>'+
      '<svg viewBox="0 0 400 48" preserveAspectRatio="none" role="img" aria-label="'+t('timeline')+'">'+
      '<path d="M0 24H400" stroke="#7693a7" stroke-dasharray="4 3"/>'+points+'</svg>';
  }
  const api={cut,section,emphasis,playback,Rehearsal,Calibration,median,timingPlot};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else Object.assign(A,api);
})(globalThis);
