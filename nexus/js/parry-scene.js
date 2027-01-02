'use strict';
// Perspective boxing stage. The mask, shoulders, incoming gauntlets and the
// player's hands occupy different depth planes, each with its own joints.
// Timing comes directly from parryCore. Camera motion is presentation only.
const parryScene=(()=>{
  const PI=Math.PI, TAU=PI*2;
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const lerp=(a,b,k)=>a+(b-a)*k;
  const ease=x=>1-(1-clamp(x))**3;
  const smooth=x=>{const k=clamp(x);return k*k*(3-2*k);};
  const seed=n=>Math.abs(Math.sin(9.813*n+2.714)*7491)%1;
  function project(w,h,lobby){
    const wide=raidScene.project(w,h,lobby).wide;
    const mid=wide&&lobby?w*.673:w*.5;
    const height=lobby?(wide?Math.min(h*.68,w*.62):Math.min(h*.505,w*1.04)):Math.min(h*.89,w*1.48);
    const top=lobby?(wide?h*.056:Math.max(h*.048,33)):Math.max(42,h*.089);
    const eye=top+height*.235,weak=top+height*.279;
    return {wide,mid,top,height,eye,weak,gap:height*.24,feet:h*.76};
  }
  function create(canvas,settings,onContact){
    const c=canvas.getContext('2d',{alpha:false});
    const sprites=new Map(),coats=new WeakMap(),lights=new Map();
    const load=key=>{
      if(sprites.has(key))return sprites.get(key);
      const img=new Image();
      img.onload=()=>{if(img===station)plate=null;};
      sprites.set(key,img);
      img.src=artURL(key);return img;
    };
    let w=0,h=0,f,dpr=1,lobby=true,plate=null,warmPlate=null,shadow=null,shadeFrom=0;
    let station=load('station'),hunt=null,watch=null,watchHands=null;
    const bosses=[load('parry-vern-0'),load('parry-vern-1')];
    const eclipseBoss=load('eclipse-vern');
    const staggered=[load('impact-vern'),load('impact-eclipse')];
    const gloves=['enemy-ready','enemy-strike','hero-ready','hero-strike'].map(id=>load('parry-'+id));
    const driveArm=load('parry-enemy-drive');
    const ready=i=>i.complete?i.naturalWidth:i instanceof HTMLCanvasElement;
    function coat(img,end=1){
      if(!ready(img))return img;
      if(coats.has(img))return coats.get(img);
      const layer=document.createElement('canvas');
      layer.width=img.naturalWidth;layer.height=img.naturalHeight;
      const b=layer.getContext('2d');
      b.drawImage(img,0,0);
      b.globalCompositeOperation='destination-in';
      const edge=b.createLinearGradient(0,layer.height*end*.76,0,layer.height*end*.985);
      edge.addColorStop(0,'#000');edge.addColorStop(1,'#0000');
      b.fillStyle=edge;b.fillRect(0,0,layer.width,layer.height);
      coats.set(img,layer);
      return layer;
    }
    let t=0,simTime=0,fade=0,hot=0,block=0,hit=0,red=0,post=0,lower=0;
    let deflect=null,opening=null,shattered=null;
    let awakened=false,slip=null,collision=null,artBurst=null;
    let circles=[],glass=[];
    const director=impactMotion.create();
    let motion=director.frame(0),pending=[],clockEnded=false;
    const stars=Array.from({length:75},(_,i)=>({x:seed(i),y:seed(i+299),speed:seed(i+552),a:seed(i+78)}));
    let frames=0,elapsed=0,lateFrames=0;
    function surface(maxPixels){
      dpr=Math.min(2,window.devicePixelRatio||1,Math.sqrt(maxPixels/Math.max(1,w*h)));
      canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));
      c.setTransform(dpr,0,0,dpr,0,0);c.imageSmoothingQuality=lobby?'high':'low';
      plate=warmPlate=shadow=null;
      frames=elapsed=lateFrames=0;
    }
    let frameClock=0;
    function budget(dt){
      // Use actual display time, not replay speed or the gap since the last input.
      const stamp=performance.now(),gap=(stamp-frameClock)/1000;
      frameClock=stamp;
      if(lobby||dt<=0||gap<=0||gap>.19)return;
      const pixels=canvas.width*canvas.height;
      const floor=clamp(w*h*.34,443000,700000);
      if(pixels<=floor+4000)return;
      frames++;elapsed+=Math.min(.084,gap);
      if(gap>.036)lateFrames++;
      if(frames<13||elapsed<.53)return;
      // Reduce only sustained stalls. Text, button targets, joint projection
      // and the simulation clock keep their original resolution and precision.
      const mean=elapsed/frames;
      if(mean>.031&&lateFrames>=frames*.2)surface(Math.max(floor,pixels*clamp(.021/mean,.46,.73)));
      frames=elapsed=lateFrames=0;
    }
    function resize(){
      const old=f;
      w=canvas.clientWidth;h=canvas.clientHeight;
      surface(3000000);
      f=project(w,h,lobby);
      if(old?.height&&f.height){
        // Keep the hit, sparks and numbers attached to the mask when rotating.
        const ratio=f.height/old.height;
        for(const item of [...circles,...glass]){
          item.x=f.mid+(item.x-old.mid)*ratio;
          item.y=f.weak+(item.y-old.weak)*ratio;
          if('dx' in item){item.dx*=ratio;item.dy*=ratio;}
          if('size' in item)item.size*=ratio;
        }
      }
    }
    function reset(idle=true,s=null,seek=false){
      awakened=!!s?.eclipse;
      relics.reset();
      if(s)for(const id of [...s.team,...(s.reserve||[])]){
        load('solo-'+id);
        if(awakened)load('world-'+id);
      }
      hunt=s?.hunt||null;
      huntFX.reset(hunt);
      watch=s?.foe?.id<6?s.foe:null;
      theatre.reset(s);
      station=load(hunt?'world-'+hunt.stage:watch?'world-'+watch.id:'station');
      if(watch){
        load(watch.art);
        watchHands=['ready','strike','drive'].map(key=>load('watch-'+key));
      }
      // A seek within one fight only changes actors and time. Retain both
      // station layers, device scale and surface across cuts in a montage.
      if(!seek||lobby!==idle||!f||w!==canvas.clientWidth||h!==canvas.clientHeight){
        lobby=idle;resize();
      }
      director.reset();motion=director.frame(0);
      lower=fade=block=hit=red=post=0;hot=s?.phase===2?1:0;t=simTime=s?.time||0;
      if(s?.outcome==='win')post=1.05; // seek directly to the finished frame
      pending=[];clockEnded=!!s?.outcome;
      deflect=opening=slip=collision=artBurst=shattered=null;
      marks.reset();circles=[];glass=[];
    }
    function circle(x,y,r,color,thick=0,start=0,end=TAU){
      if(r<=0)return;
      c.beginPath();c.arc(x,y,r,start,end);
      if(thick){c.lineWidth=thick;c.strokeStyle=color;c.stroke();}
      else{c.fillStyle=color;c.fill();}
    }
    function line(x,y,a,b,tint,width){
      c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=tint;c.lineWidth=width;c.stroke();
    }
    function glow(x,y,r,tint,intensity=1,stretch=1){
      if(r<=0||intensity<=0)return;
      // Reuse the radial falloff. Its position and footprint can still move
      // every frame without rasterizing a new gradient for each knuckle.
      let light=lights.get(tint);
      if(!light){
        light=document.createElement('canvas');
        light.width=light.height=192;
        const b=light.getContext('2d'),wash=b.createRadialGradient(96,96,0,96,96,96);
        wash.addColorStop(0,tint);wash.addColorStop(.35,tint+'65');wash.addColorStop(1,tint+'00');
        b.fillStyle=wash;b.fillRect(0,0,192,192);
        lights.set(tint,light);
      }
      c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=clamp(intensity);
      c.drawImage(light,x-r,y-r*stretch,2*r,2*r*stretch);c.restore();
    }
    function stageLight(b,tint,r=f.height*.68,y=f.top+f.height*.307,intensity=.7){
      const x=f.mid;
      const wash=b.createRadialGradient(x,y,0,x,y,r);
      wash.addColorStop(0,tint);wash.addColorStop(.35,tint+'65');wash.addColorStop(1,tint+'00');
      b.save();b.globalCompositeOperation='lighter';b.globalAlpha=intensity;
      b.fillStyle=wash;b.fillRect(0,0,w,h);b.restore();
    }
    // Group the minute marks and arcs by ink once per stage size. The dial
    // still rotates independently of the train and tracks the player's lean.
    let dial;
    function makeDial(r){
      const minor=new Path2D(),major=new Path2D(),dots=new Path2D();
      const inside=new Path2D(),outside=new Path2D();
      function arc(path,a,scale,start,end){
        const radius=r*scale;
        path.moveTo(Math.cos(a+start)*radius,Math.sin(a+start)*radius);
        path.arc(0,0,radius,a+start,a+end);
      }
      for(let i=0;i<60;i++){
        const a=i*TAU/60,x=-Math.sin(a)*r,y=Math.cos(a)*r;
        const big=i%5===0,path=big?major:minor,factor=big?.83:.90;
        path.moveTo(x*.95,y*.95);path.lineTo(x*factor,y*factor);
        if(big){
          dots.moveTo(x*1.025+r*.013,y*1.025);
          dots.arc(x*1.025,y*1.025,r*.013,0,TAU);
          arc(inside,a,.74,.02,.46);arc(outside,a,1.083,.07,.46);
        }
      }
      return {r,minor,major,dots,inside,outside};
    }
    function scenery(shift){
      const {height:u,mid,top,weak}=f;
      if(!plate){
        warmPlate=null;
        plate=document.createElement('canvas');plate.width=canvas.width;plate.height=canvas.height;
        const b=plate.getContext('2d',{alpha:false});b.scale(dpr,dpr);
        b.fillStyle='#040918';b.fillRect(0,0,w,h);
        if(ready(station)){
          const zoom=Math.max(w/station.naturalWidth,h/station.naturalHeight)*1.03;
          const bw=station.naturalWidth*zoom,bh=station.naturalHeight*zoom;
          b.drawImage(station,(w-bw)/2,(h-bh)*.49,bw,bh);
        }
        const vignette=b.createRadialGradient(mid,weak,1,mid,weak,Math.max(w*.69,u*.85));
        vignette.addColorStop(0,theatre.active?theatre.tint+'13':hunt?hunt.color+'33':'#254d6f91');
        vignette.addColorStop(.47,theatre.active?'#08142c37':'#08142c89');
        vignette.addColorStop(1,theatre.active?'#03081897':'#030818d4');
        b.fillStyle=vignette;b.fillRect(0,0,w,h);
        if(lobby&&f.wide){
          const fog=b.createLinearGradient(0,0,mid,0);
          fog.addColorStop(0,'#020816ef');fog.addColorStop(.46,'#020819d8');fog.addColorStop(.92,'#02081800');
          b.fillStyle=fog;b.fillRect(0,0,w,h);
        }
        stageLight(b,hunt?.color||watch?.color||'#70c8ff');
        shadow=document.createElement('canvas');shadow.width=2;shadow.height=canvas.height;
        const g=shadow.getContext('2d'),dark=g.createLinearGradient(0,0,0,shadow.height);
        dark.addColorStop(0,'#010512ed');
        dark.addColorStop(lobby?.118:.139,'#03061800');
        const coatEdge=Math.max(.32,(f.top+f.height*.978)/h);
        shadeFrom=Math.min(lobby?.49:.63,coatEdge-.17);
        dark.addColorStop(shadeFrom,'#03061800');
        dark.addColorStop(Math.min(lobby?.73:.91,coatEdge),'#020618ed');dark.addColorStop(1,'#030612');
        g.fillStyle=dark;g.fillRect(0,0,2,shadow.height);
      }
      const offset=shift*w*.037;
      if(hot>.001&&!warmPlate){
        warmPlate=document.createElement('canvas');
        warmPlate.width=canvas.width;warmPlate.height=canvas.height;
        const b=warmPlate.getContext('2d',{alpha:false});
        b.drawImage(plate,0,0);b.scale(dpr,dpr);
        const fire=b.createRadialGradient(mid,weak,u*.12,mid,weak,Math.max(u,h));
        fire.addColorStop(0,theatre.active?theatre.tint+'57':hunt?hunt.rage+'66':awakened?'#9545fe99':'#ff892595');
        fire.addColorStop(.41,theatre.active?theatre.flare+'68':hunt?hunt.rage+'3d':awakened?'#461882aa':'#aa220b96');
        fire.addColorStop(1,theatre.active?'#150d2b91':awakened?'#100728b5':'#4d1016a6');
        b.fillStyle=fire;b.fillRect(0,0,w,h);
        stageLight(b,theatre.active?theatre.flare:hunt?hunt.rage:awakened?'#9845ff':'#fc5620');
        if(awakened)stageLight(b,hunt?.rage||'#9536ff',.48*u,weak,settings.dim?.22:.71);
      }
      const dx=-Math.abs(offset)-offset,dw=w+Math.abs(offset)*2;
      if(hot<1)c.drawImage(plate,dx,0,dw,h);
      if(hot>.001){c.globalAlpha=hot;c.drawImage(warmPlate,dx,0,dw,h);c.globalAlpha=1;}
      if(theatre.active)return;
      const clockColor=hunt?(hot>.45?hunt.rage:hunt.color):hot>.45?awakened?'#d397ff':'#ff9049':watch?.color||'#ffda88';
      c.save();c.translate(mid-shift*u*.062,top+u*.33);
      const r=u*.455;
      circle(0,0,r,'#050c1e91');
      circle(0,0,r*1.13,clockColor+'60',1.4);
      circle(0,0,r,clockColor+'9b',2.6);
      circle(0,0,r*.95,clockColor+'a2',1.3);
      circle(0,0,r*.8,clockColor+'69',1.5);
      c.rotate(settings.reduced?0:simTime*(awakened&&hot>.45?-.23:.042));
      if(dial?.r!==r)dial=makeDial(r);
      c.fillStyle=clockColor;c.fill(dial.dots);
      c.strokeStyle=clockColor;c.lineWidth=3.6;c.stroke(dial.major);
      c.strokeStyle=clockColor+'ab';c.lineWidth=1;c.stroke(dial.minor);
      c.strokeStyle=clockColor+'7d';c.lineWidth=3.2;c.stroke(dial.inside);
      c.strokeStyle=clockColor+'95';c.lineWidth=2.3;c.stroke(dial.outside);
      c.restore();
      if(!settings.reduced){
        for(const p of stars){
          const x=p.x*w+Math.sin(simTime*p.speed+p.x*4)*17,y=(1-(p.y+simTime*(.013+p.speed*.051))%1)*h;
          c.fillStyle=hot>.5&&awakened?'#edd8ff':hot>.5||p.a>.57?'#ffd88e':'#79e0ff';
          c.globalAlpha=p.a*.78;
          c.fillRect(x,y,1+p.speed,1+3*p.speed);c.globalAlpha=1;
        }
      }
    }
    function anchor(img,px,py,size,u,v,sign=1,rotation=0,opacity=1){
      if(opacity<.01||!ready(img))return;
      c.save();c.globalAlpha*=clamp(opacity);
      c.translate(px,py);c.rotate(rotation);c.scale(sign,1);
      const ht=size*(img.naturalHeight||img.height)/(img.naturalWidth||img.width);
      c.drawImage(img,-u*size,-v*ht,size,ht);c.restore();
    }
    // Solve rotation and uniform projected scale from elbow to knuckles.
    function arm(img,handX,handY,elbowX,elbowY,side,uv){
      const [ax,ay,bx,by]=uv;
      const dx=elbowX-handX,dy=elbowY-handY;
      const angle=Math.atan2(dy,dx)-Math.atan2(by-ay,side*(ax-bx));
      const sideLength=Math.hypot(dx,dy)/Math.hypot(bx-ax,by-ay);
      anchor(img,handX,handY,sideLength,ax,ay,-side,angle);
    }
    function exposed(s){
      return ['open','technique','union'].includes(s?.flow)||awakened&&['shatter','smash','barrage','settle','cast','transform'].includes(s?.flow);
    }
    function pose(s,shift){
      const {mid,weak,height:u}=f,still=settings.reduced;
      const breathing=still?0:Math.sin(simTime*2.24)*u*.009;
      const a=s?.attack,active=s?.flow==='swing',open=exposed(s);
      const p=active?1-s.left/s.span:0;
      const launch=active?smooth(1-s.left/(a.window+.14)):0;
      const pull=active?smooth(p*2.6)*(1-launch):0;
      const push=motion.body*(still?.12:1);
      const stagger=s?.flow==='recover'&&s.slots.length===3?Math.sin(PI*(1-s.left/s.span)):0;
      const lean=active?a.side*pull*(a.kind==='heavy'?.095:.058):0;
      const knock=Math.abs(push);
      const rest=still?0:Math.sin(simTime*1.5)*.014;
      const drive=awakened&&(s.flow==='barrage'||s.flow==='smash')?.115:0;
      const scale=1+(still?0:drive+launch*.052-pull*.037+hit*.019-stagger*.044)-.085*knock;
      const x=mid+u*(rest+lean-push*.076-shift*.134);
      const y=weak+breathing+u*((open?.025:0)+pull*.032-(still?0:motion.lift*.052)+Math.abs(shift)*.06);
      const m=motion.dominant;
      const turned=!still&&!hunt&&!watch&&m&&motion.turn>.46&&(m.back||m.final||m.kind==='spell')
        &&(hot<.18||awakened&&hot>.78)&&ready(staggered[hot>.5?1:0]);
      const face=turned?-m.side:0;
      return {x,y,w,h,u:u*scale,roll:still?0:lean*.46-push*(face?.092:.194)+rest+shift*.096,
        launch,pull,p,active,open,a,shift,face};
    }
    function torso(q){
      const {x,y,u,roll}=q;
      if(hunt){huntFX.portrait(q,hot);return;}
      const img0=bosses[0],img1=awakened&&ready(eclipseBoss)?eclipseBoss:bosses[1];
      if(q.face){
        // Hold the knot of the cravat in the same place across both painted
        // poses. Only the head and shoulders carry the follow-through.
        anchor(coat(staggered[hot>.5?1:0]),x,y,u*.753,.643,.281,q.face,roll);
        return;
      }
      if(watch)anchor(coat(load(watch.art)),x,y,u*.835,.5,.278,1,roll);
      else{
        if(hot<1||!ready(img1))anchor(coat(img0),x,y,u*.75,.514,.278,1,roll);
        if(hot>0)anchor(coat(img1),x,y,u*.75,.505,.278,1,roll,hot);
        if(lobby&&ready(eclipseBoss))eclipseFX.preview(q,coat(eclipseBoss));
      }
      const strength=hot>.02?hot*.7:q.active?q.pull*.72:.12;
      for(const side of [-1,1]){
        const ex=x+u*(side*.045+roll*.05),ey=y+u*(-.043+side*.046*roll);
        glow(ex,ey,u*.068,hot>.1?awakened?'#38eaff':'#ff3605':watch?.color||'#ff5724',strength,.29);
      }
    }
    // Local joints on the ready sprites, in source pixels. The shoulder
    // belongs to the coat. Only the cuff and fist pass in front of it.
    const officer={
      sleeve:[695,302,320,650, 225,108,690,685,
        new Path2D('M411 462 Q455 390 502 332 L530 246 L598 115 H900 V786 H282 Q222 690 340 538 Z')],
      cuff:[320,650,410,144, 90,0,510,793,
        new Path2D('M0 0 H594 V174 L508 216 L475 278 L469 341 Q422 391 425 473 L414 491 Q440 670 357 791 L0 793 Z')],
      drive:[290,620,758,190, 75,0,915,793,
        new Path2D('M0 544 Q157 474 307 433 L375 349 Q404 196 512 159 L616 0 H990 V793 H0 Z')]
    };
    const sentry={
      sleeve:[541,316,220,571, 155,110,569,600,
        new Path2D('M310 430 L403 265 L500 130 H720 V692 H171 Z')],
      cuff:[220,571,340,126, 50,0,458,724,
        new Path2D('M0 0 H500 V182 L397 245 L380 269 L344 405 L329 439 Q351 641 212 722 H0 Z')],
      drive:[166,535,543,174, 0,0,724,710,
        new Path2D('M0 473 L140 397 L197 293 L326 138 L376 0 H724 V710 H0 Z')]
    };
    // Each piece has two joints, its atlas bounds and a silhouette. Cache
    // only the cropped textures, shared by both arms of the same costume.
    const pieces=new WeakMap();
    function joint(img,part,from,to,side,alpha){
      if(alpha<.01||!ready(img))return;
      let cache=pieces.get(img);
      if(!cache){cache=new Map();pieces.set(img,cache);}
      let layer=cache.get(part);
      const [ax,ay,bx,by,left,top,width,height,path]=part;
      if(!layer){
        layer=document.createElement('canvas');
        layer.width=width;layer.height=height;
        const b=layer.getContext('2d');
        b.translate(-left,-top);b.clip(path);b.drawImage(img,0,0);
        cache.set(part,layer);
      }
      const dx=to.x-from.x,dy=to.y-from.y;
      const angle=Math.atan2(dy,dx)-Math.atan2(by-ay,side*(ax-bx));
      const scale=Math.hypot(dx,dy)/Math.hypot(bx-ax,by-ay);
      c.save();c.globalAlpha*=alpha;
      c.translate(from.x,from.y);c.rotate(angle);c.scale(-side*scale,scale);
      c.drawImage(layer,left-ax,top-ay);c.restore();
    }
    function guardPose(q,side){
      const {x,y,u,a,launch,pull,roll}=q;
      const attacking=q.active&&side===a.side;
      const age=deflect&&deflect.side===side?t-deflect.at:2;
      const pass=slip?.full&&slip.side===-side?(t-slip.at)/.36:2;
      const cross=collision?.side===side?(t-collision.at)/.28:2;
      const recoil=clamp(1-age/.43)**2;
      const jump=attacking?launch:pass<1?1-smooth((pass-.44)*1.8):cross<1?.88*(1-smooth((cross-.27)*1.39)):smooth(1-age/.152)*.86;
      const wind=attacking?pull:0,other=q.active&&!attacking?pull:0;
      const drift=settings.reduced?0:Math.sin(simTime*2.8+side*.7)*.018;
      const rig=watch?sentry:officer;
      const painted=watch?theatre.finish(watchHands[0]):awakened&&hot>.5||lobby&&side>0?eclipseFX.enchant(gloves[0]):gloves[0];
      const dx=side*(watch?.25:.234),dy=watch?.198:.182;
      const shoulder={x:x+u*(dx*Math.cos(roll)-dy*Math.sin(roll)),y:y+u*(dx*Math.sin(roll)+dy*Math.cos(roll))};
      const tilt=.31+side*.033+wind*.43+lower*.32+recoil*.54-other*.09+drift;
      const bend=.405-side*.012-wind*.19-lower*.84-recoil*.86+other*.05-drift;
      const upper=roll-side*tilt;
      const length=u*(.244-.039*wind),span=u*(.338-side*.012+wind*.016);
      const elbow={x:shoulder.x-length*Math.sin(upper),y:shoulder.y+length*Math.cos(upper)};
      let fore=roll-side*bend;
      // Turn the forearm inward on phones to keep the parry cue on screen
      // without pulling the gauntlet away from the elbow.
      if(attacking){
        const limit=Math.min(w*.28,u*.4),goal=elbow.x+span*Math.sin(fore);
        const reach=clamp(goal,f.mid-limit,f.mid+limit)-elbow.x;
        fore=Math.asin(clamp(reach/span,-.99,.99));
      }
      const hand={x:elbow.x+span*Math.sin(fore),y:elbow.y-span*Math.cos(fore)};
      const drive=smooth((jump-.102)/.098),front=smooth((jump-.52)/.098);
      joint(painted,rig.sleeve,shoulder,elbow,side,1-front);
      const endX=f.mid+side*Math.min(w*.15,u*.113);
      const k=jump*jump*.59+jump*.41;
      const slipAway=pass<1?smooth(pass*1.7)*front:0;
      const px=lerp(hand.x,endX,k)+side*(slipAway*Math.min(w*.6,u*.88)*(1-smooth((pass-.78)/.22)));
      const py=lerp(hand.y,h*.402,k)+slipAway*u*.06;
      return {attacking,wind,jump,drive,front,rig,painted,elbow,tip:{x:px,y:py}};
    }
    function incoming(q,side,pose){
      const {u,a}=q;
      if(hunt)return huntFX.incoming(q,side,t,q.active?eclipseFX.hue(a):hunt.color);
      const {attacking,wind,jump,drive,front,rig,painted,elbow,tip}=pose;
      const {x:px,y:py}=tip;
      const initial=u*(.585+.026*wind);
      const extent=Math.min(u*.426/(1-.585*jump),w*.86);
      const hue=theatre.active?theatre.tint:attacking&&a.tech?eclipseFX.hue(a):'#ff5022';
      if(attacking)glow(px,py,initial*.45,hue,.62+wind*.29);
      joint(painted,rig.cuff,elbow,tip,side,1-drive);
      if(drive>0&&front<1){
        const arm=watch?theatre.finish(watchHands[2]):awakened&&hot>.5?eclipseFX.enchant(driveArm):driveArm;
        joint(arm,rig.drive,elbow,tip,side,drive*(1-front));
      }
      if(front>0){
        anchor(watch?theatre.finish(watchHands[1]):awakened&&hot>.5?eclipseFX.enchant(gloves[1]):gloves[1],px,py,extent,watch?.625:.60,watch?.393:.414,-side,side*(.12-jump*.23),front);
      }
      if(drive>.12&&!settings.reduced){
        for(let j=0;j<7;j++){
          const r=extent*(.21+seed(j)*.099);
          line(px+side*extent*.238,py+r*(j%2?1:-1),px+side*extent*(.6+seed(j)*.38),py+extent*.09+r*(j%2?1:-1),awakened?hue+'cf':'#ffdfb896',1.7);
        }
      }
      return {x:px,y:py,r:Math.min(lerp(initial*.208,extent*.30,drive),w*(.118+.139*drive),h*.212)};
    }
    function players(q,s){
      if(lobby)return;
      const {mid}=f;
      const resting=Math.min(w*.347,h*.605);
      const left=motion.hands[-1],right=motion.hands[1];
      const order=left&&(!right||left.at>right.at)?[1,-1]:[-1,1];
      for(const side of order){
        const m=motion.hands[side];
        const contacting=m?impactMotion.hand(m,t):0;
        const pad=deflect?clamp(1-(t-deflect.at)/.39):0;
        const lift=clamp(block+pad*1.6);
        const sway=settings.reduced?0:Math.sin(simTime*3+side)*.012*h;
        const winding=s.wind&&side===(s.stats.punches%2?1:-1);
        const energy=winding?clamp(s.wind.age/(s.wind.solar?huntCore.sunTime:parryCore.chargeStart)):0;
        const pullback=energy*(settings.reduced?0:1);
        const bracing=q.active&&q.a.tech==='brace';
        const x=mid+side*lerp(resting+pullback*Math.min(h*.039,w*.035),h*(bracing?.17:.094),lift);
        const y=lerp(h*.692+sway+h*.048*pullback,h*(bracing?.575:.422),lift);
        const weapon=m?.e.type==='punch';
        const k=weapon?contacting*(m.e.hero>=4?.52:.64):contacting;
        const high=m?.lift,hook=m?.kind==='hook'||m?.kind==='cross',clash=m?.kind==='clash';
        const receding=m&&t>m.hit+m.hold;
        const swing=clash?.098:m?.kind==='cross'?.013:high?.024:.045;
        const hitX=clash?mid+side*Math.min(w*.13,q.u*.098):
          lerp(mid,q.x,.47)+side*Math.min(w*.073,q.u*swing);
        const hitY=clash?h*.402:lerp(f.weak,q.y,.65)+q.u*(high?.049:hook?-.008:.018);
        const arc=Math.sin(PI*k)*(settings.reduced?0:1);
        const px=lerp(x,hitX,k)+q.shift*h*.044+side*arc*Math.min(w,h)*(hook?.096:high?-.066:.006);
        const py=lerp(y,hitY,k)+arc*h*(receding?.036:high?.12:hook?-.116:-.048)+q.shift*side*h*.085;
        const ex=high?.216:hook?.833:.59;
        const elbowX=mid+side*lerp(Math.min(w*.59,h*.89),Math.min(w*.45,h*.36),lift)*(1-k)+
          side*Math.min(w*ex,h*(high?.355:hook?1.08:.86))*k;
        const elbowY=h*(1.065+k*(high?.125:hook?-.205:0));
        if(contacting>.18){
          const tint=m.tint;
          glow(px,py,q.u*.19,tint,settings.dim?.12:.41);
          if(!settings.reduced)ribbons(m,x,y,px,py,elbowX,elbowY,k);
          // Pin the leading edge of the knuckle plate to the cheek.
          arm(gloves[3],px,py,elbowX,elbowY,side,[.913,.117,.23,.953]);
          if(weapon)relics.wield(m,q,t,px,py);
          else glow(px,py,q.u*.085,tint,settings.dim?.13:.47);
        }else{
          arm(gloves[2],px,py,elbowX,elbowY,side,[.675,.265,.316,.952]);
          if(lift<.48)relics.prepare(s,q,t,side,px,py);
          if(energy>.06){
            const good=parryCore.chargeReady(s),late=!s.wind.solar&&s.wind.age>parryCore.chargeLimit(s);
            const hue=late?'#de7654':good?'#ffd340':'#ffe893';
            const size=Math.min(h*.183,w*.22);
            glow(px,py,size*1.6,hue,(good?.63:.27)*energy);
            if(!settings.reduced){
              for(let j=0;j<14;j++){
                const a=j*2.4+t*.86,k=((t*2.35+seed(j)*3)%1);
                const r=size*(1.64-k*1.42);
                const cos=Math.cos(a),sin=Math.sin(a);
                line(px+cos*r,py+sin*r,px+cos*(r+size*.13),py+sin*(r+size*.13),hue+'ca',1.95);
              }
            }
            if(good)ringAccent(px,py,size*.85,'#fff8d2',settings.reduced?0:t*4);
          }
          if(lift>.08)glow(px,py,h*.225,'#53f4ff',.32*lift);
        }
      }
    }
    function ribbons(m,x,y,px,py,ex,ey,k){
      const a=t-m.hit,fade=m.kind==='rush'?.076:.149;
      const opacity=clamp(1-Math.max(0,a-m.hold*.4)/fade)*k;
      if(opacity<.025)return;
      const z=Math.min(w,h),side=m.side;
      c.save();c.translate(px,py);
      const dx=ex-px,dy=ey-py;
      c.rotate(Math.atan2(dy,dx));
      const reach=Math.hypot(dx,dy);
      c.globalAlpha=opacity*(settings.dim?.31:.86);
      // Two tapered pressure ribbons ride either side of the forearm.
      for(const dir of [-1,1]){
        const edge=dir*reach*.115;
        const len=Math.min(reach,z*(m.big?.85:.58));
        const bend=(m.lift?-.18:m.kind==='cross'?.14:.055)*side;
        const start=dir*reach*.14;
        const curved=edge+len*bend;
        c.beginPath();c.moveTo(0,start);
        c.quadraticCurveTo(len*.43,edge+dir*len*.18,len,curved);
        c.quadraticCurveTo(len*.47,edge+dir*len*.089,0,start);
        c.fillStyle=m.tint+'80';c.fill();
        for(let j=0;j<5;j++){
          const slip=dir*z*(.008+j*.012),p=seed(j+m.side+17);
          c.beginPath();c.moveTo(p*len*.14,start+slip);
          c.quadraticCurveTo(len*.4,edge+dir*len*.155+slip,len*(.74+p*.25),curved+slip*1.9);
          c.strokeStyle=j===1?'#fff8e3c9':m.tint+(j%2?'a6':'70');
          c.lineWidth=(j%2?1.6:3.2)*Math.min(1.6,z/540);c.stroke();
        }
      }
      c.restore();
    }
    function ringAccent(x,y,r,tint,start=0){
      for(let i=0;i<4;i++){
        const a=start+i*PI/2;
        circle(x,y,r,tint,3,a-.36,a+.36);
        const p=Math.cos(a),q=Math.sin(a);
        line(x+p*r*.88,y+q*r*.88,x+p*r*1.09,y+q*r*1.09,tint,2.1);
      }
    }
    function sight(s,q,target){
      if(s.outcome)return;
      const spin=settings.reduced?0:t*.72;
      if(q.active&&target&&!(hunt&&huntFX.sign(s,q,target,t))){
        const {x,y,r:rad}=target;
        const r=Math.max(Math.min(w*.092,h*.096),rad*.83);
        const ready=awakened?parryCore.inWindow(s)&&!q.a.failed&&!q.a.guarded&&s.strikeLock<=0&&!s.held:parryCore.canGuard(s);
        const tint=q.a.guarded?'#ffbb64':awakened?eclipseFX.hue(q.a):ready?'#5affdf':q.a.frozen?'#ffc441':q.a.fake?'#ba8aff':'#ff6737';
        const spread=hunt?Math.min(r*1.18,Math.max(0,Math.min(x,w-x,y,h-y)-r-5)):r*1.18;
        const outer=r+clamp((s.left-q.a.window)/(q.a.duration-q.a.window))*spread;
        circle(x,y,r,'#010918bc',6);
        circle(x,y,r,'#ecffffcc',1.6);
        if(ready){
          glow(x,y,r*1.4,awakened?tint:'#29ffee',.32);
          circle(x,y,r,tint,5);
          circle(x,y,r*1.12,awakened?tint:'#affff2',2);
          ringAccent(x,y,r*1.15,'#fff',spin);
          if(s.left<=s.perfectWindow&&(!s.practice||s.drill)){
            circle(x,y,r*.93,'#ffe595',6);
            ringAccent(x,y,r*.74,'#ffdd64',-spin);
          }
        }else{
          circle(x,y,outer,'#170617bc',6.5);
          circle(x,y,outer,tint,3.7);
          ringAccent(x,y,r,tint,-spin);
          if(q.a.frozen){
            glow(x,y,outer*1.32,tint,.4);
            for(let i=0;i<12;i++){
              const j=i*TAU/12,dx=Math.sin(j)*outer,dy=Math.cos(j)*outer;
              line(x+dx*.9,y+dy*.9,x+dx,y+dy,tint,3);
            }
            for(const d of [-1,1])line(x+d*r*.16,y-r*.32,x+d*r*.16,y+r*.32,'#fff9cb',r*.16);
          }
        }
      }
      if(awakened)eclipseFX.sight(s,q,target,t);
      if(s.flow==='open'&&!q.face){
        const tint='#ffd464',r=Math.min(q.u*.138,w*.17);
        const clear=opening!==null?clamp((t-opening-.088)/.13):1;
        c.save();c.globalAlpha=clear*(1-motion.kick);
        circle(q.x,q.y,r,'#160908ae',6);
        circle(q.x,q.y,r,tint,3,1.5*PI,1.5*PI+TAU*s.left/s.span);
        ringAccent(q.x,q.y,r*.85,'#fff3bc',spin);
        c.restore();
      }
    }
    function flare(x,y,tint,power){
      circles.push({x,y,tint,life:.21+power*.18,age:0,size:Math.min(w,h)*(.1+.37*power)});
    }
    function breakShards(){
      const n=settings.reduced?5:40;
      for(let i=0;i<n;i++){
        const a=seed(i+t)*TAU;
        glass.push({x:f.mid,y:f.weak,dx:Math.cos(a)*f.height*(seed(i+11)+.1)*.74,
          dy:Math.sin(a)*f.height*.62,angle:a,size:seed(i+13)*14+4,age:0});
      }
    }
    function react(s,e){
      const when=(e.frame??s.frame)/parryCore.hz;
      theatre.event(e,when);
      if(hunt)huntFX.event(e,when);
      relics.event(e,when);
      const m=director.push(e,when);
      if(m){
        m.tint=e.tech==='sun'?'#ffaa4d':e.tech==='snare'?'#6fffae':e.charged?'#ffce49':e.finisher?'#ffb442':e.type==='flurry'?e.count%2?'#ffcb54':'#ffefa9':
          e.type==='slam'?'#ffcd54':e.type==='clash'?'#da82ff':parryCore.heroes[e.hero]?.color||'#bcd6ff';
        m.drill=s.drill;m.echo=e.type==='punch'&&s.eclipse?.echo;
        return;
      }
      if(e.type==='end')return;
      if(e.type==='shatter'){
        shattered={at:when,hunt,phase:s.phase===2,side:s.stats.punches%2?-1:1};
      }else if(e.type==='phase'){
        // A third strike can trigger both the end of a combo and a phase.
        // Allow the glove to land before the next effect takes over.
        pending.push({e,at:when+.124});return;
      }
      const {mid,weak,height:u}=f;
      if(e.type==='opening')opening=when;
      if(e.type==='dodge'||e.type==='lean'){
        const full=e.type==='dodge';
        slip={side:e.side,at:when,full,perfect:e.perfect};
        if(full){
          block=0;
          circles.push({x:mid+e.side*w*.24,y:h*.41,tint:'#ffabb2',life:.32,age:0,size:Math.min(w,h)*.16});
          if(e.perfect)flare(mid-e.side*Math.min(w*.3,h*.42),h*.41,'#ffb061',.31);
        }
      }else if(e.type==='art'){
        marks.reset();circles=[];
      }else if(e.type==='regrow'){
        marks.addLabel(when,'+'+e.value,'#9fffa1',1,'heavy');
        circles.push({x:mid,y:weak,tint:'#70fe85',life:.47,age:0,size:Math.min(w,h)*.36});
      }else if(e.type==='feint'){
        circles.push({x:mid-e.side*Math.min(w*.28,u*.3),y:weak,tint:'#ce91ff',life:.36,age:0,size:Math.min(w,h)*.22});
      }
    }
    function land(m,age,silent=false){
      const {e,hit:at}=m;
      marks.add(m);
      if(!silent&&age<.085&&m.kind!=='miss')onContact?.(m);
      if(e.type==='clash'){
        collision={at,side:e.side};
      }else if(e.type==='artHit'||e.type==='reflectHit'||e.type==='veil'){
        const id=e.type==='reflectHit'?3:e.type==='veil'?4:e.hero;
        artBurst={at,hero:id,tint:parryCore.heroes[id].color};
      }else if(e.type==='flurry'||e.type==='slam'||e.type==='punch'){
        hit=m.big?1:.46;
        if(m.echo)circles.push({x:f.mid-e.side*f.height*.085,y:f.weak,tint:'#5df5ff',life:.34,age:0,size:f.height*.215});
      }else if(e.type==='parry'){
        deflect={side:e.side,at};block=1;
      }else if(e.type==='hurt'){
        red=e.guarded?.09:.39;
        deflect={side:e.side,at:at-.125};
      }
    }
    function ageEffects(dt){
      if(circles.length){
        for(const ring of circles)ring.age+=dt;
        circles=circles.filter(p=>p.age<p.life);
      }
      if(glass.length){
        for(const shard of glass){
          shard.age+=dt;shard.x+=shard.dx*dt;shard.y+=shard.dy*dt;
          shard.dy+=h*.91*dt;
        }
        glass=glass.filter(p=>p.age<1);
      }
    }
    function effects(){
      if(!circles.length&&!glass.length)return;
      c.save();c.globalCompositeOperation='lighter';
      for(const ring of circles){
        const life=clamp(ring.age/ring.life);
        c.globalAlpha=1-life;
        circle(ring.x,ring.y,ring.size*ease(life),ring.tint,Math.max(1,5-5*life));
        if(life<.56&&!settings.dim)glow(ring.x,ring.y,ring.size,ring.tint,(1-life)*.53,.21);
      }
      c.restore();
      for(const shard of glass){
        c.save();c.translate(shard.x,shard.y);c.rotate(shard.angle+shard.age*7);
        c.globalAlpha=clamp(1-shard.age);c.fillStyle='#ffe6ad';c.beginPath();
        c.moveTo(0,-shard.size);c.lineTo(shard.size*.41,0);c.lineTo(-shard.size*.33,shard.size*.37);c.fill();c.restore();
      }
    }
    const tools={c,settings,load,ready,coat,glow,circle,line,anchor,ringAccent,clamp,ease,smooth,seed};
    const theatre=worldTheatre.create(tools);
    const huntFX=createHuntFX(tools);
    const relics=createRelicFX(tools);
    const marks=createImpactFX(tools);
    const cinema=createImpactCinema(tools);
    const eclipseFX=createEclipseFX(tools);
    function advanceMotion(s,now,contact){
      const dt=clamp(now-t,0,.19);
      t=now;
      hit=Math.max(0,hit-dt*3.4);red=Math.max(0,red-dt);
      motion=director.frame(t,contact);
      while(pending.length&&pending[0].at<=t){
        const {at}=pending.shift();
        if(t-at<.34){
          flare(f.mid,f.weak,'#ffd15c',.71);
          breakShards();
        }
      }
      const speed=motion.stop&&!settings.reduced?.12:1;
      simTime+=dt*speed;
      ageEffects(dt*speed);
      if(s?.phase===2)hot=awakened?(s.flow==='transform'?smooth((1-s.left/s.span-.272)*10):1):clamp(hot+dt*1.85);
      const defending=s&&s.flow!=='open'&&(s.held||s.guardTimer>0);
      block=lerp(block,defending?1:0,1-Math.exp(-dt*23));
      lower=lerp(lower,exposed(s)?1:0,1-Math.exp(-dt*18));
    }
    function seek(s,events){
      reset(false,s,true);
      if(s.outcome||!s.frame)return;
      // Reconstruct only the last second of moving pieces and the lead-in
      // to the phase change. Never render intermediate frames or emit audio.
      const hz=parryCore.hz,from=Math.max(0,s.frame-1.5*hz);
      let i=events.length;
      while(i>0&&events[i-1].frame>=from)i--;
      const silent=(m,age)=>land(m,age,true);
      t=simTime=from/hz;
      for(let at=from;;at=Math.min(s.frame,at+4)){
        while(i<events.length&&events[i].frame<=at){
          const e=events[i++];
          if(e.type==='phase')hot=0;
          react(s,e);
        }
        advanceMotion(s,at/hz,silent);
        if(at===s.frame)break;
      }
    }
    function draw(s,delta=0){
      if(w<1||h<1)return;
      if(s&&!s.outcome)budget(delta);
      const raw=clamp(delta,0,.25);
      if(s?.outcome&&clockEnded)post+=raw;
      clockEnded=!!s?.outcome;
      // Sample absolute combat time even when input arrives between frames.
      advanceMotion(s,s&&!lobby?s.time+post:t+raw,land);
      const won=s?.outcome==='win',endAge=won?t-(motion.ending?.hit??s.time):0;
      if(won)fade=smooth((endAge-.194)/.433);
      // The opaque station covers the entire viewport, even when shifting.
      c.save();
      const stage={w,h,weak:f.weak,height:f.height};
      cinema.lens(stage,s,endAge);
      if(!settings.reduced&&motion.kick>0&&settings.shake>0){
        const m=motion.primary,age=t-m.hit;
        const a=motion.kick*settings.shake;
        const mag=a*Math.min(h*.018,w*.019,14);
        const dx=mag*(-m.side*.62+Math.sin(age*106)*.6);
        const dy=mag*((m.lift?.86:-.32)+Math.cos(age*81)*.62);
        const scale=1+a*(m.big?.105:.068);
        c.translate(f.mid+dx,f.weak+dy);c.scale(scale,scale);c.translate(-f.mid,-f.weak);
      }
      const slipTime=slip?clamp((t-slip.at)/(slip.full?.5:.29)):1;
      const shift=slipTime<1&&!settings.reduced?slip.side*(slip.full?1:.44)*Math.sin(Math.PI*slipTime**.7)*settings.shake:0;
      scenery(shift);
      const q=pose(s,shift);
      if(theatre.active){
        theatre.lens(q,t);
        theatre.back(q,s,t,hot);
      }else if(hunt)huntFX.back(s,q,t,hot);
      else if(awakened)eclipseFX.back(s,q,t,hot);
      if(won)cinema.finishBack(stage,endAge);
      c.save();
      if(fade>0){
        c.globalAlpha=1-fade;
        if(!settings.reduced)c.translate(0,h*.19*fade*fade);
      }
      const primary=q.active?q.a.side:-1;
      const passive=!hunt&&guardPose(q,-primary),lead=!hunt&&guardPose(q,primary);
      torso(q);
      if(awakened&&!q.face)eclipseFX.mask(s,q,t);
      incoming(q,-primary,passive);
      const target=incoming(q,primary,lead);
      if(theatre.active)theatre.gauntlet(q,target,t,s);
      c.restore();
      // Only the upper and lower edges carry any shadow. Do not blend a
      // full-screen transparent rectangle over the combatants every frame.
      const tail=shadow.height*shadeFrom;
      c.drawImage(shadow,0,0,2,shadow.height*.14,0,0,w,h*.14);
      c.drawImage(shadow,0,tail,2,shadow.height-tail,0,shadeFrom*h,w,(1-shadeFrom)*h);
      if(s&&!lobby){
        players(q,s);sight(s,q,target);
        if(hunt)huntFX.after(q,t);
        if(awakened)eclipseFX.front(s,q,t,{artBurst,slip,slipTime});
        effects();
        stage.u=q.u;
        cinema.burst(stage,shattered,t);
        relics.front(s,q,t);
        marks.strikes(stage,t);
        if(hunt&&!won)huntFX.awaken(s,q);
        else if(awakened&&!won)cinema.wake(s,q);
        if(red>0){
          const g=c.createRadialGradient(f.mid,h*.5,Math.min(w,h)*.16,f.mid,h*.5,Math.max(h,w)*.6);
          g.addColorStop(0,'#e20d0c00');g.addColorStop(1,'#e82d15');
          c.fillStyle=g;c.globalAlpha=Math.min(1,red*3)*(settings.dim?.4:.87);c.fillRect(0,0,w,h);
        }
      }
      c.restore();
      if(s&&!lobby&&(!won||endAge<.246))marks.labels(stage,t);
      if(won){
        const phase=awakened&&hot>.5;
        const img=hunt?load(hunt.art):watch?load(watch.art):phase?eclipseBoss:bosses[hot>.5?1:0];
        cinema.finish(stage,endAge,motion.ending?.side||1,img,phase);
      }
    }
    return {resize,reset,react,draw,seek,get frame(){return f;}};
  }
  return {project,create};
})();
