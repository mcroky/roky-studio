(function(root){
  'use strict';
  const A=root.Air||{};
  const good=(p,q=.48)=>p && Number.isFinite(p.x)&&Number.isFinite(p.y)
    && (p.visibility??1)>=q && (p.presence??1)>.35 && p.x>-.04&&p.x<1.04&&p.y>-.06&&p.y<1.06;
  const bound=(v,a,b)=>Math.min(b,Math.max(a,v));

  // A borderline wrist may keep the display and an existing hold steady
  // briefly. Require the measured point, elbow and two finger landmarks
  // from the same hand. Never invent a wrist position from the old pose.
  function supported(lm,index,aspect,span){
    const wrist=lm?.[index];
    if(!good(wrist,.24)||(wrist.presence??1)<.68||!good(lm[index-2],.55))return false;
    let count=0;
    for(const off of [2,4,6]){
      const pt=lm[index+off];
      if(!good(pt,.54))continue;
      const d=Math.hypot((pt.x-wrist.x)*aspect,pt.y-wrist.y)/span;
      if(d>.025&&d<.56)count++;
    }
    return count>=2;
  }

  // Coordinates are mirrored like the front-facing video and expressed in shoulder spans.
  // A transition is emitted once. Holding still can sustain a tail, never farm fresh hits.
  class Hands{
    constructor(){this.reset();}
    reset(){
      this.body=null;this.lastBody=-Infinity;this.lastAspect=0;
      this.stretch=[.65,.65];this.measurements=[];this.autoReach=null;this.awaitingRoom=false;
      this.hands=[0,1].map(()=>({lane:-1,x:0,y:0,stamp:-Infinity,visible:false,lastFirm:-Infinity,lastHit:-Infinity,peak:0,previous:0}));
      this.raised=false;
    }
    measure(){
      if(!this.raised){this.measurements=[];return;}
      this.measurements.push(this.hands.map(h=>h.x));
      if(this.measurements.length>40)this.measurements.shift();
    }
    calibrate(style=1){
      const measured=[0,1].map(side=>{
        const samples=this.measurements.map(m=>m[side]).sort((a,b)=>a-b);
        const width=samples[Math.floor(samples.length/2)]??.86;
        return bound(bound(width*.78,.57,.92)*[.82,1,1.2][style],.46,1.10);
      });
      this.autoReach=style===1?measured:null;
      this.stretch=measured.slice();this.fitRoom();
      return this.stretch;
    }
    fitRoom(){
      // Narrow one side only when necessary. Keep the original calibration
      // so turning the phone back can restore both arms' previous range.
      this.awaitingRoom=!!this.autoReach&&!this.body?.room;
      if(!this.autoReach||this.awaitingRoom)return;
      this.stretch=this.autoReach.map((reach,i)=>Math.max(.46,Math.min(reach,this.body.room[i]*.74)));
    }
    read(lm,aspect,stamp){
      const edges=[];
      const reframed=!!this.lastAspect&&Math.abs(aspect/this.lastAspect-1)>.12;
      if(reframed){
        this.awaitingRoom=!!this.autoReach;
        this.body=null;this.lastBody=-Infinity;this.measurements=[];
        for(const hand of this.hands){
          hand.stamp=hand.lastFirm=-Infinity;hand.wound=false;
        }
      }
      this.lastAspect=aspect;
      let advice='showBody';
      const shoulders=good(lm?.[11])&&good(lm?.[12]);
      if(shoulders){
        const a=lm[11],b=lm[12],span=Math.hypot((a.x-b.x)*aspect,a.y-b.y);
        if(span<=.105)advice='near';
        if(span>=1.15)advice='shrink';
        if(span>.105&&span<1.15){
          const left=a.x>b.x?11:12;
          const center={x:(a.x+b.x)/2,y:(a.y+b.y)/2,span,left};
          if(this.body && stamp-this.lastBody<400){
            const weight=bound(1-Math.pow(.66,(stamp-this.lastBody)/33),.18,.68);
            for(const k of ['x','y','span'])center[k]=this.body[k]+weight*(center[k]-this.body[k]);
          }
          center.room=[(.955-center.x)*aspect/center.span,(center.x-.045)*aspect/center.span];
          this.body=center;this.lastBody=stamp;
          if(this.awaitingRoom)this.fitRoom();
        }
      }
      const body=stamp-this.lastBody<300?this.body:null;
      for(let side=0;side<2;side++){
        const h=this.hands[side],old=h.lane,prevX=h.x,prevY=h.y,age=stamp-h.stamp;
        let strikeAgain=false;
        const joint=body?(side?23-body.left:body.left)+4:-1;
        const wrist=lm?.[joint];
        const firm=body&&good(wrist,.37);
        const soft=!firm&&body&&this.lastBody===stamp&&stamp-h.lastFirm<=205&&age>0&&age<=165
          &&supported(lm,joint,aspect,body.span)
          &&Math.hypot((body.x-wrist.x)*aspect/body.span*(side?1:-1)-prevX,(wrist.y-body.y)/body.span-prevY)<.32;
        if(firm||soft){
          if(firm)h.lastFirm=stamp;
          const x=(body.x-wrist.x)*aspect/body.span*(side?1:-1);
          const y=(wrist.y-body.y)/body.span;
          // Match the filter to elapsed time so low frame rates still capture a short jab.
          // Suppress small landmark noise at rest, but keep fast strokes responsive.
          const motion=Math.hypot(x-prevX,y-prevY);
          const moving=bound((motion-.018)/.09,0,1);
          const steady=bound(1-Math.exp(-age/105),.14,.72);
          const quick=bound(1-Math.pow(.23,age/33),.70,.97);
          const k=age>160?1:steady+(quick-steady)*moving;
          h.x=(1-k)*h.x+k*x;h.y=(1-k)*h.y+k*y;
          h.stamp=stamp;h.visible=true;
          // Allow a small approach margin only on an observed outward swing.
          // A stationary arm still has to cross the calibrated boundary.
          const swing=age<180?bound((x-prevX-.07)/.16,0,1):0;
          const margin=swing*(.085+.085*bound((age-40)/48,0,1));
          const reach=this.stretch[side]*(old<0?1-margin:.71);
          h.reach=this.stretch[side];
          const top=h.y<((old===side*2)?.17:.045);
          const low=h.y>((old===side*2+1)?.17:.30);
          // A sharp diagonal stroke can peak between frames. Permit a shorter horizontal
          // reach only with a fresh, measured change in both axes and a clear direction.
          const diagonal=old<0&&age>0&&age<205&&stamp-h.lastHit>235&&this.lastBody===stamp&&
            x>=Math.max(.59,h.reach*.735)&&x-prevX>.124&&Math.abs(y-prevY)>.064&&
            (top&&y<-.085&&y<prevY||low&&y>.425&&y>prevY);
          h.lane=h.x<reach&&!diagonal?-1:top?side*2:low?side*2+1:-1;
          // Permit a fresh outward jab or vertical accent without requiring a full return.
          // A small oscillation about a resting position cannot re-arm the strike.
          if(soft&&h.lane!==old)h.lane=-1;
          if(h.lane>=0&&firm){
            const dir=h.lane%2?1:-1;
            const v=h.x*.81+dir*h.y*.59;
            if(old!==h.lane||age>140){h.peak=h.low=v;h.wound=false;}
            else{
              h.peak=Math.max(h.peak,v);
              if(h.peak-v>.19){h.wound=true;h.low=Math.min(h.low,v);}
              if(h.wound && v-h.low>.165 && stamp-h.lastHit>300 &&
                (v-h.previous>.035||dir*(h.y-prevY)>.045)){
                strikeAgain=true;h.peak=h.low=v;h.wound=false;
              }else if(!h.wound)h.low=v;
            }
            h.previous=v;
          }
        }else if(stamp-h.stamp>135){
          h.lane=-1;h.visible=false;
        }
        if(h.lane!==old||strikeAgain){
          if(old>=0)edges.push([old,false]);
          if(h.lane>=0){h.lastHit=stamp;edges.push([h.lane,true]);}
        }
      }
      this.raised=!!body&&this.lastBody===stamp&&this.hands.every(h=>h.visible&&h.lastFirm===stamp&&h.stamp===stamp&&h.y<-.08&&h.x>.29);
      return {body, hands:this.hands, raised:this.raised, edges, stamp, advice, reframed};
    }
  }

  // Visual only. Sampled by the painter, never by Hands, WristGuard or Run.
  class HandCursor{
    constructor(){this.reset();}
    reset(){this.seen=-Infinity;this.alpha=0;this.stamp=-Infinity;this.vx=this.vy=0;}
    target(p,stamp,now,r,locked){
      if(stamp<=this.stamp)return;
      const dt=stamp-this.stamp;
      if(now-this.seen>215||dt>235){
        this.x=p.x;this.y=p.y;this.last=now;
        this.vx=this.vy=0;
      }else if(!locked&&!this.locked&&dt>=12&&dt<150){
        const dx=p.x-this.tx,dy=p.y-this.ty;
        const distance=Math.hypot(dx,dy);
        const speed=distance<r*.075?0:Math.min(.72/dt,r*.30/(38*distance));
        this.vx=dx*speed;this.vy=dy*speed;
      }else this.vx=this.vy=0;
      this.tx=p.x;this.ty=p.y;this.locked=locked;
      this.stamp=stamp;this.seen=now;this.alpha=1;
    }
    paint(now,reduced=false){
      const age=Math.max(0,now-this.seen);
      if(age>=220){this.alpha=0;return false;}
      const dt=bound(now-this.last,0,100);this.last=now;
      // A short lead on a moving, unlocked hand. It fades to zero without
      // another real observation. Lane changes never overshoot a target.
      const lead=reduced?0:Math.min(38,age+12)*bound((110-age)/55,0,1);
      const follow=reduced?1:1-Math.exp(-dt/(this.locked?17:28));
      this.x+=follow*(this.tx+lead*this.vx-this.x);
      this.y+=follow*(this.ty+lead*this.vy-this.y);
      this.alpha=bound((220-age)/85,0,1);
      return true;
    }
  }

  // Accumulate only time supported by fresh samples. A single long gap
  // cannot complete calibration or the raise-to-resume gesture.
  class ReadyGate{
    constructor(){this.reset();}
    reset(){this.elapsed=0;this.last=null;this.frames=0;}
    recent(stamp){return this.last!=null&&stamp>=this.last&&stamp-this.last<=170;}
    update(stamp,raised){
      if(!raised){this.reset();return 0;}
      if(this.last!=null&&(stamp<this.last||stamp-this.last>460))this.reset();
      if(this.last==null||stamp>this.last){
        if(this.last!=null)this.elapsed+=Math.min(175,stamp-this.last);
        this.frames++;this.last=stamp;
      }
      return Math.min(this.frames<7?.96:1,this.elapsed/1050);
    }
  }

  // A visible wrist on the other side cannot vouch for a missing one. The display
  // filter may coast briefly, but only a fresh observation advances a lane clock.
  function frameDelay(age,capture){
    return bound(age+(Number.isFinite(capture)?bound(capture,0,140):32),0,280)/1000;
  }

  class WristGuard{
    constructor(){this.reset(0);}
    reset(now,position=-Infinity){this.last=[now,now,now];this.samples=[position,position,position];}
    mask(pose,age=0){
      if(!pose.body||age>=280)return 0;
      let mask=0;
      for(let i=0;i<2;i++){
        const h=pose.hands[i];
        if(h.visible&&h.stamp===pose.stamp)mask|=1<<i;
      }
      return mask;
    }
    observe(mask,now,pos){
      for(let side=0;side<3;side++)if(mask&(1<<side)){
        this.last[side]=now;this.samples[side]=pos;
      }
    }
    missing(now,limit=300){
      return (now-this.last[0]>=limit?1:0)|(now-this.last[1]>=limit?2:0)|(now-this.last[2]>=limit?4:0);
    }
    needed(run,pos,latency,lead=.12){
      let mask=0;
      for(let lane=0;lane<run.lanes.length;lane++){
        const note=run.next(lane);
        if(note&&note.time+latency<=pos+lead)mask|=lane>=4?4:1<<(lane>>1);
      }
      return mask;
    }
    // A single late callback may already contain a genuine on-time strike.
    // Give only an in-flight observation a bounded chance to arrive. Stale
    // samples never advance the lane, and a missing hold still stops at once.
    waitForFrame(run,now,pos,latency,missing,packet){
      if(!packet||missing&4||packet.age<0||packet.age>150)return false;
      for(let lane=0;lane<4;lane++){
        const side=lane>>1,bit=1<<side;
        if(!(missing&bit))continue;
        const n=run.next(lane);
        if(!n||n.time+latency>pos+.12)continue;
        if(n.state!==0||now-this.last[side]>415)return false;
        const dt=pos-latency-n.time;
        if(packet.pending){
          if(dt>.035||now-this.last[side]>370)return false;
        }else{
          if(!(packet.mask&bit))return false;
          const delta=dt-frameDelay(packet.age,packet.capture);
          if(delta<=-.08&&dt<0)continue;
          if(run.down[lane]||Math.abs(delta)>run.win[1]||!packet.edges?.some(e=>e[0]===lane&&e[1]))return false;
        }
      }
      return true;
    }
    advance(run,time,latency){
      for(let i=0;i<run.lanes.length;i++)run.updateLane(i,Math.min(time-.14,this.samples[i>=4?2:i>>1]-latency));
    }
  }

  function config(){
    return {
      module:A.resource('vendor/vision_bundle.mjs'),
      wasm:{
        wasmLoaderPath:A.resource('vendor/wasm/vision_wasm_internal.js'),
        wasmBinaryPath:A.resource('vendor/wasm/vision_wasm_internal.wasm','application/wasm')
      },
      options:{
        baseOptions:{modelAssetPath:A.resource('vendor/pose_landmarker_lite.task','application/octet-stream'),delegate:'CPU'},
        runningMode:'VIDEO',numPoses:1,minPoseDetectionConfidence:.45,
        minTrackingConfidence:.42,minPosePresenceConfidence:.4,outputSegmentationMasks:false
      }
    };
  }
  function stopStream(s){s?.getTracks().forEach(t=>t.stop());}
  function explain(e){
    if(e.name==='NotAllowedError'||e.name==='SecurityError')return 'denied';
    if(e.name==='NotFoundError'||e.name==='OverconstrainedError')return 'missing';
    if(e.name==='NotReadableError'||e.name==='AbortError')return 'busy';
    return 'broken';
  }
  class Tracker{
    constructor(video,canvas,status,sample){
      this.video=video;this.canvas=canvas;this.status=status;this.sample=sample;
      this.filter=new Hands();this.epoch=0;this.lastStamp=-1;this.live=false;
    }
    async open(){
      this.stop();
      const id=this.epoch;
      if(!window.isSecureContext){this.status('secure',true);return;}
      if(!navigator.mediaDevices?.getUserMedia){this.status('missing',true);return;}
      this.status('permission',false);
      try{
        const compact=A.pref?.visualMode===1||A.pref?.visualMode===0&&A.pace?.low;
        const stream=await navigator.mediaDevices.getUserMedia({
          audio:false,video:{facingMode:{ideal:'user'},width:{ideal:compact?480:640},height:{ideal:compact?360:480},frameRate:{ideal:compact?24:30,max:35}}
        });
        if(id!==this.epoch){stopStream(stream);return;}
        this.stream=stream;
        this.video.parentNode.dataset.active='true';
        stream.getVideoTracks()[0].onended=()=>{if(id===this.epoch)this.fail('busy');};
        this.video.srcObject=stream;
        await this.video.play();
        if(id!==this.epoch)return;
        this.status('model',false);
        const opts=config();
        this.resize();
        let ready=false;
        if(window.Worker&&window.createImageBitmap&&window.OffscreenCanvas){
          try{
            await this.makeWorker(opts,id);
            ready=true;
          }catch{if(id!==this.epoch)return;this.worker?.terminate();this.worker=null;}
        }
        if(id!==this.epoch)return;
        if(!ready)await this.mainThread(opts,id);
        if(id!==this.epoch)return;
        this.live=true;this.cost=32;this.sampleWindow=null;this.rate=null;
        this.inFlight=false;this.lastFresh=this.lastFrame=performance.now();
        this.status('showBody',false);
        this.schedule(id);
      }catch(e){if(id===this.epoch)this.fail(explain(e));}
    }
    resize(){
      const w=this.video.videoWidth||640,h=this.video.videoHeight||480;
      this.width=w;this.height=h;this.aspect=w/h;
      const scale=Math.min(1,(this.preview?320:640)/Math.max(w,h));
      this.canvas.width=Math.round(w*scale);this.canvas.height=Math.round(h*scale);
      this.video.parentNode.style.aspectRatio=w+' / '+h;
      this.video.parentNode.style.setProperty('--camera-ratio',this.aspect);
    }
    makeWorker(opts,id){
      return new Promise((resolve,reject)=>{
        const worker=this.worker=new Worker(A.resource('src/pose-worker.js'));
        let settled=false;
        const timeout=setTimeout(()=>done(false),28000);
        const done=ok=>{
          if(settled)return;
          clearTimeout(timeout);settled=true;
          if(this.worker===worker)this.cancelInit=null;
          if(ok)resolve();else reject(Error('Worker init'));
        };
        this.cancelInit=()=>done(false);
        const problem=()=>{
          if(this.epoch!==id)return;
          if(settled)this.fallback(id);else done(false);
        };
        worker.onerror=e=>{e.preventDefault();problem();};
        worker.onmessage=e=>{
          if(id!==this.epoch||worker!==this.worker)return;
          const m=e.data;
          if(m.type==='ready')done(true);
          else if(m.type==='error'){
            problem();
          }else if(m.type==='frame'&&this.live){
            this.handle(m.landmarks,m.stamp);
            if(id===this.epoch)this.pipe?.ready();
          }
        };
        if(window.AIR_FILES){
          const embedded={module:A.bytes('vendor/vision_bundle.mjs'),loader:A.bytes('vendor/wasm/vision_wasm_internal.js'),
            binary:A.bytes('vendor/wasm/vision_wasm_internal.wasm'),model:A.bytes('vendor/pose_landmarker_lite.task')};
          worker.postMessage({type:'create',...opts,embedded},Object.values(embedded).map(a=>a.buffer));
        }else worker.postMessage({type:'create',...opts});
      });
    }
    async mainThread(opts,id){
      const {PoseLandmarker}=await import(opts.module);
      if(id!==this.epoch)return;
      const detector=await PoseLandmarker.createFromOptions(opts.wasm,opts.options);
      if(id!==this.epoch)detector.close();
      else this.detector=detector;
    }
    async fallback(id){
      if(!this.worker||id!==this.epoch)return;
      this.pipe?.close();this.pipe=null;clearInterval(this.watch);
      this.worker.terminate();this.worker=null;
      this.inFlight=true;this.falling=true;
      try{
        await this.mainThread(config(),id);
        if(id===this.epoch){
          this.inFlight=false;this.falling=false;this.sampleWindow=null;this.rate=null;
          this.lastFresh=this.lastFrame=performance.now();
          if(this.live)this.schedule(id);
        }
      }catch{if(id===this.epoch)this.fail('broken');}
    }
    schedule(id){
      const v=this.video;
      this.pipe?.close();clearInterval(this.watch);
      this.pipe=new A.FramePump(v,this.stream.getVideoTracks()[0],(stamp,capture)=>{
        if(id!==this.epoch||!this.live)return;
        const preview=v.parentNode.parentNode.id==='camMount';
        if(v.videoWidth&&(this.width!==v.videoWidth||this.height!==v.videoHeight||preview!==this.preview)){
          this.preview=preview;this.resize();
        }
        this.inFlight=true;
        this.captureDelay=capture;
        this.lastStamp=Math.max(stamp,this.lastStamp+.01);
        this.dispatch(this.lastStamp,id);
      },()=>{
        const scene=document.body.dataset.scene;
        if(scene==='paused'||scene==='finish')return 75;
        return this.worker?(A.pref?.visualMode===1?41:33):Math.max(52,Math.min(105,(this.cost||32)+14));
      });
      this.pipe.start();
      this.watch=setInterval(()=>{
        if(id!==this.epoch||!this.live||this.falling||document.hidden)return;
        const elapsed=performance.now()-this.lastFrame;
        if(elapsed>6500){this.fail('busy');return;}
        if(performance.now()-this.lastFresh>6500){this.fail('slowCapture');return;}
        if(elapsed>2450&&this.worker&&this.inFlight)this.fallback(id);
      },450);
    }
    source(){
      const v=this.video,w=v.videoWidth,h=v.videoHeight;
      const longest=A.pace?.shedding?384:A.pref?.visualMode===1||!this.worker?480:640;
      if(!w||!h||Math.max(w,h)<=longest*1.1)return v;
      // A phone can ignore ideal constraints. Bound the upload without cropping
      // the body or changing the aspect of a portrait camera.
      const c=this.scaler||(this.scaler=document.createElement('canvas'));
      const scale=longest/Math.max(w,h),width=Math.round(w*scale),height=Math.round(h*scale);
      if(c.width!==width||c.height!==height){c.width=width;c.height=height;}
      c.getContext('2d',{alpha:false}).drawImage(v,0,0,c.width,c.height);
      return c;
    }
    dispatch(stamp,id){
      const worker=this.worker;
      if(!worker){
        try{
          const t=performance.now(),result=this.detector.detectForVideo(this.source(),stamp);
          this.cost=this.cost*.8+(performance.now()-t)*.2;
          this.handle(result.landmarks[0],stamp);
          if(id===this.epoch)this.pipe?.ready();
        }catch{if(id===this.epoch)this.fail('broken');}
        return;
      }
      const send=image=>{
        if(id!==this.epoch||worker!==this.worker){image.close();return;}
        try{worker.postMessage({type:'detect',frame:image,stamp},[image]);}
        catch{image.close();this.fallback(id);}
      };
      try{createImageBitmap(this.source()).then(send).catch(()=>this.fallback(id));}
      catch{this.fallback(id);}
    }
    readout(){return this.rate;}
    handle(lm,stamp){
      this.inFlight=false;this.lastFrame=performance.now();
      const now=this.lastFrame;
      if(!this.sampleWindow)this.sampleWindow={since:now,count:0,delay:0};
      const win=this.sampleWindow;
      win.count++;win.delay+=Math.max(0,now-stamp);
      if(now-win.since>=1500){
        this.rate={hz:Math.round(win.count*1000/(now-win.since)),ms:Math.round(win.delay/win.count)};
        this.sampleWindow={since:now,count:0,delay:0};
      }
      // An old model result must not change the hand filter or arm a gesture.
      if(now-stamp>=280)return;
      this.lastFresh=now;
      const s=this.filter.read(lm,this.aspect,stamp);
      s.capture=this.captureDelay;
      if(this.fullBody)s.lower=A.moves.measure(lm,this.aspect);
      if(!this.video.parentNode.hidden&&(!this.preview||!this.lastOverlay||now-this.lastOverlay>(A.pace?.shedding?95:48))){
        this.draw(lm,s);this.lastOverlay=now;
      }
      this.sample(s);
    }
    draw(lm,s){
      const c=this.canvas.getContext('2d'),w=this.canvas.width,h=this.canvas.height;
      c.clearRect(0,0,w,h);
      if(!lm||!s.body)return;
      if(this.video.parentNode.parentNode.id==='setupMount'){
        const center=w*(1-s.body.x),base=h*s.body.y,span=s.body.span*h;
        const size=bound(span*.20,w*.023,w*.066);
        c.save();
        c.strokeStyle='#ffffff66';c.lineWidth=2;c.setLineDash([6,9]);
        c.beginPath();c.moveTo(center-1.7*span,base);c.lineTo(center+1.7*span,base);c.stroke();
        for(let i=0;i<2;i++){
          const x=bound(center+(i?1:-1)*span*.85,size*1.6,w-1.6*size);
          const y=bound(base-span*.42,size*1.45,h-size*1.45);
          c.strokeStyle=i?'#ff7cba':'#19fefa';c.fillStyle=i?'#ff349653':'#08e8e950';
          const active=s.hands[i].visible&&s.hands[i].stamp===s.stamp&&s.hands[i].y<-.08&&s.hands[i].x>.29;
          c.beginPath();c.setLineDash(active?[]:[8,7]);c.lineWidth=w/185;
          c.arc(x,y,size,0,Math.PI*2);c.fill();c.stroke();c.setLineDash([]);
          c.strokeStyle='#ffffff';c.lineJoin='round';c.lineCap='round';
          c.beginPath();
          if(active){
            c.moveTo(x-size*.46,y);c.lineTo(x-.09*size,y+.36*size);c.lineTo(x+.47*size,y-.36*size);
          }else{
            c.moveTo(x-size*.45,y+size*.19);c.lineTo(x,y-size*.27);c.lineTo(x+size*.45,y+size*.19);
          }
          c.stroke();
        }
        c.restore();
      }
      c.save();c.lineWidth=Math.max(3,w/125);c.lineCap='round';c.lineJoin='round';
      for(let side=0;side<2;side++){
        const a=side?23-s.body.left:s.body.left;
        const color=side?'#ff5aab':'#1efaff';
        c.strokeStyle=color;c.fillStyle=color;c.lineWidth=Math.max(3,w/125);
        const chain=this.fullBody?[a+14,a+12,a,a+2,a+4]:[a,a+2,a+4];
        c.beginPath();
        for(const id of chain){
          const p=lm[id];
          if(good(p,.3))c.lineTo(w*(1-p.x),h*p.y);
        }
        c.stroke();
        for(const id of chain){
          const p=lm[id];if(!good(p,.3))continue;
          c.beginPath();c.arc(w*(1-p.x),h*p.y,w*(id===a+4?.023:.011),0,Math.PI*2);
          c.fill();c.strokeStyle='#fff';c.lineWidth=w/260;c.stroke();
        }
      }
      c.restore();
    }
    fail(reason){this.stop();this.status(reason,true);}
    stop(){
      this.epoch++;this.live=false;this.falling=false;
      this.cancelInit?.();this.cancelInit=null;
      this.pipe?.close();this.pipe=null;clearInterval(this.watch);
      this.preview=false;this.lastOverlay=0;this.scaler=null;this.width=0;this.height=0;this.rate=null;this.sampleWindow=null;
      this.worker?.terminate();this.worker=null;
      this.detector?.close();this.detector=null;
      stopStream(this.stream);this.stream=null;
      this.video.srcObject=null;this.video.parentNode.dataset.active='false';this.filter.reset();
      this.canvas.getContext('2d').clearRect(0,0,this.canvas.width,this.canvas.height);
    }
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={Hands,Tracker,WristGuard,ReadyGate,frameDelay,HandCursor};
  else Object.assign(A,{Hands,Tracker,WristGuard,ReadyGate,frameDelay,HandCursor});
})(globalThis);
