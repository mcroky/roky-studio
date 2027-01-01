(function(A){
  'use strict';
  const {clamp,mix,pref,keys}=A, PI=Math.PI, TAU=2*Math.PI;
  let colors=['#1bf6ef','#ff53ad'],light=['#afffff','#ffd6ff'];
  const grades=['PERFECT','GREAT','GOOD','MISS'];
  const inks=['#fff547','#83fffb','#b1ff88','#ff729a'];
  const px=v=>Math.max(1,v);
  class Field{
    constructor(canvas){
      this.canvas=canvas;
      this.ctx=canvas.getContext('2d',{alpha:true});
      this.reset();
      new ResizeObserver(()=>this.resize()).observe(canvas);
    }
    reset(){
      this.pressed=[-20,-20,-20,-20];this.judges=[];this.parts=[];this.danceHit=null;
      this.progress=-1;this.remaining=-1;
      this.last=-1;this.burst=null;this.chain=-20;
      this.trails=[[],[]];this.hands=[new A.HandCursor(),new A.HandCursor()];
    }
    resize(){
      const bounds=this.canvas.getBoundingClientRect();
      if(!bounds.width||!bounds.height)return;
      if(this.w!==bounds.width||this.h!==bounds.height){this.trails=[[],[]];for(const h of this.hands)h.reset();this.parts=[];this.judges=[];}
      const w=this.w=bounds.width,h=this.h=bounds.height;
      const ratio=A.pace.ratio(w,h,devicePixelRatio);
      this.detail=A.pace.grade;this.lean=this.detail===2;this.shed=A.pace.shedding;
      const mode=document.body.dataset.input;
      const key=[w,h,ratio,this.detail,this.shed,mode,pref.reduced,pref.career.skin,this.track?.id,this.lesson].join('/');
      if(key===this.layoutKey)return;
      this.layoutKey=key;this.mode=mode;
      this.skin=A.career.skins[pref.career.skin];
      colors=this.skin.colors;
      light=colors.map(x=>'#'+[1,3,5].map(i=>Math.round(167+parseInt(x.slice(i,i+2),16)*.345).toString(16)).join(''));
      this.canvas.width=Math.round(w*ratio);this.canvas.height=Math.round(h*ratio);
      this.ctx.setTransform(ratio,0,0,ratio,0,0);
      const tall=w/h<.95;
      const narrow=w<741 && h>=600;
      this.x=w/2;
      this.y=h*(narrow?.536:.515);
      this.unit=Math.min(w,h);
      this.r=Math.max(23,Math.min(w*.108,h*.093));
      this.core=Math.min(w*.134,h*.116);
      const offX=Math.min(w*(tall?.32:.342),h*.77);
      const offY=h*(narrow?.194:.226);
      this.pads=keys.map((key,i)=>({
        i,key,x:this.x+offX*(i<2?-1:1),y:this.y+offY*(i%2===0?-1:1),
        c:colors[i>>1],light:light[i>>1]
      }));
      const count=this.shed?24:pref.reduced?40:[80,56,36][this.detail];
      this.bars=Array.from({length:count},(_,i)=>({dx:Math.cos(TAU*i/count)*this.core,
        dy:Math.sin(TAU*i/count)*this.core,bin:Math.floor(Math.abs(i-count/2)*68/count)}));
      this.rings=[false,true].map(bright=>{
        const cg=this.ctx.createLinearGradient(this.x-this.core,this.y,this.x+this.core,this.y);
        cg.addColorStop(0,colors[0]);cg.addColorStop(.52,bright?'#fffb41':'#f2fcff');cg.addColorStop(1,colors[1]);
        return cg;
      });
      this.paintTrack();
    }
    paintTrack(){
      // The lights, guide rails and tick marks do not change between frames.
      const layer=this.layer=A.$('guides');
      layer.width=this.canvas.width;layer.height=this.canvas.height;
      const c=layer.getContext('2d');
      c.setTransform(this.ctx.getTransform());
      if((this.detail>0||pref.reduced)&&this.track&&!this.lesson)this.lighting(c,this.track,.33,{combo:0},null);
      const r=this.r;
      for(const pad of this.pads){
        const {x,y}=pad;
        const d=Math.hypot(x-this.x,y-this.y);
        c.save();c.translate(this.x,this.y);c.rotate(Math.atan2(y-this.y,x-this.x));
        const gradient=c.createLinearGradient(0,0,d,0);
        gradient.addColorStop(0,pad.c+'22');gradient.addColorStop(.7,pad.c+'28');gradient.addColorStop(1,pad.c+'11');
        c.fillStyle=gradient;c.beginPath();c.moveTo(0,-r*.19);c.lineTo(d,-r*.86);c.lineTo(d,r*.86);c.lineTo(0,r*.19);c.fill();
        c.lineWidth=px(r*.023);c.strokeStyle=pad.c+'96';
        for(const j of [-1,1]){
          c.beginPath();c.moveTo(.18*d,.31*r*j);c.lineTo(d-r*.64,.77*r*j);c.stroke();
        }
        c.restore();
        const glow=c.createRadialGradient(x,y,r*.84,x,y,1.72*r);
        glow.addColorStop(0,pad.c+'5a');glow.addColorStop(.5,pad.c+'19');glow.addColorStop(1,pad.c+'00');
        this.disk(c,x,y,1.75*r,glow);
        if(pref.career.skin){
          for(let i=0;i<4;i++){
            const a=PI*.5*(i+.5);
            this.symbol(c,x+Math.cos(a)*r*1.35,y+Math.sin(a)*r*1.35,r*.118,pad.c+'bb');
          }
        }
        for(let j=0;j<36;j++){
          const angle=j*TAU/36;
          const a=r*1.13,b=r*(j%3?1.18:1.24);
          c.strokeStyle=pad.light+(j%3?'55':'d3');c.lineWidth=px(r*.024);
          c.beginPath();c.moveTo(x+Math.cos(angle)*a,y+Math.sin(angle)*a);
          c.lineTo(x+Math.cos(angle)*b,y+Math.sin(angle)*b);c.stroke();
        }
        this.padBase(c,pad,false,0);
      }
    }
    symbol(c,x,y,r,color){
      const shape=this.skin.motif;
      c.save();c.translate(x,y);c.fillStyle=color;
      c.beginPath();
      if(shape==='petal'){
        c.ellipse(0,0,r*.58,r,PI*.27,0,TAU);
      }else if(shape==='bolt'){
        c.moveTo(r*.24,-r);c.lineTo(-r*.8,r*.2);c.lineTo(-r*.04,r*.2);
        c.lineTo(-r*.24,r);c.lineTo(r*.8,-r*.2);c.lineTo(r*.04,-r*.2);
      }else if(shape==='orbit'){
        this.disk(c,0,0,r*.71,color);c.strokeStyle=color;c.lineWidth=px(r*.19);
        c.beginPath();c.ellipse(0,0,r*1.3,r*.31,-.56,0,TAU);c.stroke();c.restore();return;
      }else{
        const steps=shape==='nova'?16:shape==='sun'?24:8;
        for(let j=0;j<steps;j++){
          const len=r*(j%2?(shape==='sun'?.78:.44):1);
          c.lineTo(len*Math.cos(TAU*j/steps),len*Math.sin(TAU*j/steps));
        }
      }
      c.fill();c.restore();
    }
    disk(c,x,y,r,color){
      if(r<=0)return;
      c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
    }
    arc(c,x,y,r,color,width,start=0,end=TAU){
      if(r<=0)return;
      c.strokeStyle=color;c.lineWidth=px(width);
      c.beginPath();c.arc(x,y,r,start,end);c.stroke();
    }
    word(c,text,x,y,size,fill,wide=false,outline=0){
      if(this.lean)size=Math.max(1,Math.round(size));
      c.font=wide?'820 '+size+'px Pretendard, Arial, sans-serif':'italic 800 '+size+'px Race, Impact, sans-serif';
      c.textAlign='center';c.textBaseline='middle';c.fillStyle=fill;
      if(outline){
        c.lineJoin='round';c.lineWidth=outline;c.strokeStyle='#040c23';c.strokeText(text,x,y);
      }
      c.fillText(text,x,y);
    }
    mark(c,x,y,s,up,color){
      c.lineWidth=px(s*.39);c.strokeStyle=color;c.lineJoin='round';c.lineCap='round';
      c.beginPath();c.moveTo(x-s*.82,y+(up?1:-1)*s*.36);c.lineTo(x,y+(up?-1:1)*s*.35);
      c.lineTo(x+s*.82,y+(up?1:-1)*s*.36);c.stroke();
    }
    coreArt(c,time,beat,run,fft){
      const x=this.x,y=this.y,r=this.core;
      const pulse=pref.reduced?0:(1-beat)**3;
      const pop=clamp(1-(time-this.chain)/.22,0,1);
      const high=run.combo>=20;
      c.save();
      this.disk(c,x,y,r*1.14,'#080c21e5');
      const cg=this.rings[+high];
      c.strokeStyle=cg;c.lineCap='round';c.lineWidth=px(r*.035);
      c.beginPath();
      for(const bar of this.bars){
        const value=fft?.[bar.bin]||0;
        const stem=pref.reduced?.08:(.07+.26*(value/255)**2+.08*pulse);
        c.moveTo(x+bar.dx*1.12,y+bar.dy*1.12);
        c.lineTo(x+bar.dx*(1.12+stem),y+bar.dy*(1.12+stem));
      }
      c.stroke();
      this.arc(c,x,y,r*1.01,cg,px(r*.041));
      this.arc(c,x,y,r*.9,'#688ea37c',1.5);
      this.disk(c,x,y,r*.87,high?'#302737':'#0d1c38');
      const a=pref.reduced?0:time*.94;
      for(let i=0;i<4;i++)this.arc(c,x,y,r*1.065,i%2?'#ffffffb8':cg,r*.019,a+i*PI*.5,a+i*PI*.5+.82);
      const size=r*(run.combo>=100?.91:1.04)*(1+(pref.reduced?0:pop*.14));
      if(!A.$('counter').hidden){c.restore();return;}
      this.word(c,String(run.learning?Math.min(run.total,run.step+(run.nextAt?0:1)):run.combo),x-r*.02,y-r*.13,size,high?'#fff72a':'white');
      this.word(c,run.learning?'STEP':'COMBO',x,y+r*.43,r*.225,high?'#fff8ba':'#a3d5ef',true);
      c.restore();
    }
    padBase(c,pad,down,press){
      const {x,y,key,i,c:color}=pad,r=this.r;
      c.save();
      this.disk(c,x,y,r,down?color+'72':'#060f28e8');
      this.arc(c,x,y,r,color,r*(.063+press*.052));
      this.arc(c,x,y,r*.91,pad.light+'92',px(r*.018));
      this.arc(c,x,y,r*.72,color+'42',px(r*.022));
      const angle=PI*.16;
      for(let j=0;j<4;j++){
        const a=j*PI*.5;
        this.arc(c,x,y,r*1.074,down?'white':color,px(r*.035),a-angle,a+angle);
      }
      this.disk(c,x,y,r*.64,color+(down?'85':'18'));
      if(this.mode==='cam'||A.pace.touch)this.mark(c,x,y,r*.45,i%2===0,down?'#fff':pad.light);
      else this.word(c,key,x,y+r*.015,r*.74,down?'white':pad.light,true);
      c.restore();
    }
    pad(c,pad,time,beat,run){
      const {x,y,i,c:color}=pad,r=this.r;
      const down=run.down[i],press=clamp(1-(time-this.pressed[i])/.19,0,1);
      const next=run.next(i),remaining=next?next.time-time:100;
      if(down)this.padBase(c,pad,true,press);
      if(!down&&press===0&&(remaining>.44||remaining<-.16))return;
      c.save();
      if(remaining>0 && remaining<.44 && !pref.reduced){
        // Shrink to the rim on the beat. A white rim once appeared 155 ms early.
        this.arc(c,x,y,r*(1.03+remaining*1.25),color+'ce',px(r*.048));
      }
      if(remaining<=0 && remaining>-.13){
        c.globalAlpha=clamp(1+remaining*6,.28,1);
        this.arc(c,x,y,r*1.03,'#ffffff',px(r*.092));
      }
      if(press>0 && !pref.reduced){
        c.globalAlpha=press;
        this.arc(c,x,y,r*(1.45-.4*press),'#fff',r*.062);
      }
      c.restore();
    }
    note(c,n,time,approach,run){
      if(n.body)return;
      const pad=this.pads[n.lane],r=this.r;
      const t=(n.time-time)/approach;
      if(t>1||n.state>1)return;
      const p=clamp(1-t,0,1);
      const point=q=>({x:mix(this.x,pad.x,q),y:mix(this.y,pad.y,q)});
      const {x,y}=point(p);
      const s=r*(.29+.55*p);
      const d=Math.hypot(pad.x-this.x,pad.y-this.y);
      if(p*d<this.core*.7)return;
      const pair=n.pair;
      const color=pair?'#ffed36':pad.c;
      const dark=pair?'#b26200':this.skin.shadow[n.lane>>1];
      c.save();c.lineJoin='round';c.lineCap='round';
      if(n.len){
        const tail=point(clamp(1-(n.time+n.len-time)/approach,0,1));
        const end=point(Math.max(0,p-.035));
        c.beginPath();c.moveTo(tail.x,tail.y);c.lineTo(end.x,end.y);
        c.lineWidth=s*.79;c.strokeStyle='#030829';c.stroke();
        c.lineWidth=s*.65;c.strokeStyle=color;c.stroke();
        c.lineWidth=s*.31;c.strokeStyle=dark;c.stroke();
        this.disk(c,tail.x,tail.y,s*.27,'white');
      }else if(!pref.reduced&&!this.shed){
        const a=point(Math.max(0,p-.23));
        const tail=c.createLinearGradient(a.x,a.y,x,y);
        tail.addColorStop(0,color+'00');tail.addColorStop(1,color+'ae');
        c.lineWidth=s*.76;c.strokeStyle=tail;
        c.beginPath();c.moveTo(a.x,a.y);c.lineTo(x,y);c.stroke();
      }
      if(t<0&&n.state!==1&&!run.learning)c.globalAlpha=clamp(1+t*3.7,.33,1);
      let b=color;
      if(!this.shed){
        b=c.createLinearGradient(x,y-s,x,y+s);
        b.addColorStop(0,'#fff');b.addColorStop(.22,color);b.addColorStop(.78,color);b.addColorStop(1,dark);
      }
      if(n.wave!==undefined){
        this.arc(c,x,y,s*1.22,'#ffba10',s*.14);
        this.arc(c,x,y,s*1.34,'#fff19d',s*.045);
      }
      this.disk(c,x,y,s*1.055,'#040b23');
      this.disk(c,x,y,s,b);
      this.arc(c,x,y,s,'#ffffff',px(s*.06));
      this.arc(c,x,y,s*.77,'#06102770',px(s*.033));
      if(n.len>0){
        this.disk(c,x,y,s*.45,'#12152f');
        this.disk(c,x,y,s*.23,color);
        if(n.state===1){
          const left=clamp((n.time+n.len-time)/n.len,0,1);
          this.arc(c,x,y,r*1.09,'#fff325',r*.105,-PI*.5,TAU*left-PI*.5);
        }
      }else {
        if(run.mode==='manual'&&!A.pace.touch)this.word(c,pad.key,x,y+s*.01,s*1.01,'#071528',true);
        else this.mark(c,x,y,s*.57,pad.i%2===0,'#071528');
      }
      c.restore();
    }
    press(lane,time){this.pressed[lane]=time;}
    feedback(e,time){
      const lane=e.note.lane;
      if(e.note.body){
        this.danceHit={label:grades[e.rank],color:inks[e.rank],time};
        if(e.rank!==3)this.chain=time;
        return;
      }
      this.judges=this.judges.filter(j=>j.lane!==lane);
      const timing=e.kind==='judge'&&[1,2].includes(e.rank)?A.t(e.diff<0?'earlyLabel':'lateLabel')+' '+Math.abs(Math.round(e.diff*1000))+'ms':'';
      this.judges.push({time,lane,timing,label:e.kind==='hold'?'HOLD':grades[e.rank],color:e.kind==='hold'?'#fff':inks[e.rank]});
      if(e.rank===3)return;
      this.chain=time;
      if(!pref.reduced){
        const count=this.shed?3:e.rank===0?[15,10,6][this.detail]:[9,7,4][this.detail];
        for(let i=0;i<count;i++){
          const variant=pref.tour.effect;
          const angle=TAU*(i+(variant?.5:Math.random()))/count;
          this.parts.push({lane,time,dx:Math.cos(angle),dy:Math.sin(angle),
            length:variant?1.3+(i%3)*.44:1.2+Math.random(),life:.23+Math.random()*.25,
            color:variant?A.tour.colors[(i%2?variant:variant+3)%8]:i%3?colors[lane>>1]:i%2?'#fff':'#ffea35',
            variant,dot:i%4===0});
        }
      }
      if(e.combo>0&&(e.combo===10||e.combo%25===0))this.burst={time,combo:e.combo};
    }
    hand(pose){
      if(!this.pads)return;
      const now=performance.now();
      for(let i=0;i<2;i++){
        const h=pose.hands[i],cursor=this.hands[i];
        if(pose.reframed){cursor.reset();this.trails[i].length=0;}
        if(h.visible&&h.stamp===pose.stamp){
          cursor.target(this.handPos(h,i),pose.stamp,now,this.r,h.lane>=0);
        }
      }
    }
    handPos(h,i){
      const a=this.pads[i*2],b=this.pads[i*2+1];
      const left=i?1:-1;
      let x=mix(this.x,a.x,clamp(.12+h.x/Math.max(.46,h.reach||.65)*.78,.14,1.1));
      let y=mix(a.y,b.y,clamp(.36+h.y*.85,-.13,1.13));
      if(h.lane>=0){
        const target=this.pads[h.lane];x=target.x+left*this.r*.8;y=target.y+this.r*.34;
      }
      return {x,y};
    }
    drawHands(c){
      const now=performance.now();
      for(let i=0;i<2;i++){
        const h=this.hands[i],trail=this.trails[i];
        if(!h.paint(now,pref.reduced)){trail.length=0;continue;}
        const color=pref.tour.gear?A.tour.bossList[pref.tour.gear-1].color:colors[i];
        c.save();
        if(pref.reduced||this.shed)trail.length=0;
        else{
          const limit=this.lean?5:9;
          let spare;
          while(trail.length&&(now-trail[0].time>145||trail.length>=limit))spare=trail.shift();
          const prev=trail[trail.length-1];
          if(!prev||Math.abs(prev.x-h.x)+Math.abs(prev.y-h.y)>1.2){
            const point=spare||{};
            point.time=now;point.x=h.x;point.y=h.y;trail.push(point);
          }
        }
        for(let j=1;j<trail.length;j++){
          const a=trail[j-1],b=trail[j];
          c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);
          c.lineCap='round';c.lineWidth=this.r*.18*j/trail.length;
          c.strokeStyle=color;c.globalAlpha=.76*j/trail.length;c.stroke();
        }
        c.globalAlpha=h.alpha;
        const {x,y}=h;
        this.disk(c,x,y,this.r*.25,color);
        this.arc(c,x,y,this.r*.26,'#fff',2.5);
        if(pref.career.skin)this.symbol(c,x,y,this.r*.16,'#061123');
        else this.disk(c,x,y,this.r*.105,'#061123');
        c.restore();
      }
    }
    drawEffects(c,time){
      this.parts=this.parts.filter(p=>time<p.time+p.life);
      c.save();
      for(const p of this.parts){
        const a=this.pads[p.lane],t=clamp((time-p.time)/p.life,0,1);
        const d=this.r*(.45+p.length*(1-(1-t)**2));
        const s=this.r*(.3-t*.29);
        const x=a.x+p.dx*d,y=a.y+p.dy*d+this.r*.52*t*t;
        c.globalAlpha=1-t*t;
        if(p.variant&&p.dot){
          c.fillStyle=p.color;c.font='900 '+Math.max(8,s*1.6)+'px system-ui';c.textAlign='center';c.textBaseline='middle';
          c.fillText(['','✿','✦','⊚','☄','◆','♛'][p.variant],x,y);
        }else if(p.dot&&pref.career.skin)this.symbol(c,x,y,s*.63,p.color);
        else if(p.dot)this.disk(c,x,y,s*.36,p.color);
        else{
          c.beginPath();c.moveTo(x,y);c.lineTo(x+s*p.dx,y+s*p.dy);
          c.lineWidth=px(s*.27);c.strokeStyle=p.color;c.stroke();
        }
      }
      c.restore();
      this.judges=this.judges.filter(j=>time<j.time+.52);
      for(const j of this.judges){
        const t=clamp((time-j.time)/.52,0,1);
        const pad=this.pads[j.lane];
        const direction=j.lane%2?1:-1;
        const y=pad.y+direction*this.r*(1.44+(pref.reduced?0:t*.35));
        const size=Math.max(20,this.r*.56)*(1+(pref.reduced?0:.26*(1-t)**5));
        c.save();c.globalAlpha=clamp((1-t)*3.5,0,1);
        const cx=clamp(pad.x,size*1.77,this.w-size*1.77);
        const cy=clamp(y,55,this.h-42);
        this.word(c,j.label,cx,cy,size,j.color,false,size*.15);
        if(j.timing){
          this.word(c,j.timing,cx,cy-direction*size*.66,clamp(size*.39,11,19),'#fff',true,3);
        }
        c.restore();
      }
      if(this.burst&&time-this.burst.time<.93){
        const t=clamp((time-this.burst.time)/.93,0,1);
        c.save();c.globalAlpha=clamp((1-t)*3.2,0,1);
        this.word(c,this.burst.combo+' COMBO!',this.x,this.y-this.core*1.82,Math.max(23,this.core*.49),'#fff535',false,6);
        c.restore();
      }
    }
    lighting(c,track,phase,run,fft){
      if(run.learning)return;
      const pulse=pref.reduced?0:(1-(phase-Math.floor(phase)))**3;
      const high=run.combo>=20;
      const palette=pref.career.skin?colors:[track.color||'#58ecff',track.accent||'#d18aff'];
      const low=(fft?.[1]||0)/255;
      const sweep=pref.reduced?0:Math.sin(phase*PI/8)*.055;
      c.save();
      c.globalCompositeOperation='lighter';
      const y=this.h*.593;
      for(let side=0;side<2;side++){
        const direction=side?1:-1;
        const anchor=this.x+direction*this.w*.296;
        const color=palette[side];
        const beam=c.createLinearGradient(anchor,y,anchor,0);
        beam.addColorStop(0,color+'a0');beam.addColorStop(.62,color+'50');beam.addColorStop(1,color+'00');
        c.fillStyle=beam;
        c.globalAlpha=pref.reduced?.12:.095+pulse*.12+low*.065+(high?.085:0);
        for(const k of [-1,1]){
          const x=anchor+(k*.126+sweep)*this.w;
          c.beginPath();
          c.moveTo(anchor-this.w*.004,y);c.lineTo(x-this.w*.054,0);
          c.lineTo(x+this.w*.054,0);c.lineTo(anchor+this.w*.004,y);c.fill();
        }
        const glow=c.createRadialGradient(anchor,y,0,anchor,y,this.unit*.275);
        glow.addColorStop(0,color+'c2');glow.addColorStop(.37,color+'52');glow.addColorStop(1,color+'00');
        this.disk(c,anchor,y,this.unit*.28,glow);
      }
      c.restore();
    }
    bodyCue(c,run,time){
      const hit=this.danceHit;
      const target=run.steps.find(n=>n.state===0);
      const r=this.core,x=this.x,y=this.y;
      if(target&&target.time-time<=1.66){
        const i=target.lane-4;
        const dt=target.time-time;
        const accent=['#50fffa','#ff8fc6','#ffe823'][i];
        const radius=r*(1.04+.47*clamp(dt/1.66,0,1));
        c.save();
        this.disk(c,x,y,r,'#071229');
        this.arc(c,x,y,r,accent,.08*r);
        this.arc(c,x,y,radius,'white',.06*r);
        c.lineWidth=r*.084;c.strokeStyle=accent;c.lineCap='round';c.lineJoin='round';
        // Demonstration is made of an articulated trunk, independent arms and two bending legs.
        const amount=pref.reduced?1:clamp((1.37-dt)/1.05,0,1);
        const side=i===0?-1:i===1?1:0;
        const lean=side*amount;
        const dip=i===2?amount:0;
        const hipY=y+.03*r+.19*r*dip;
        const neckX=x+r*.32*lean,neckY=y-.35*r+.21*r*dip;
        this.disk(c,neckX+.07*r*lean,neckY-.19*r,.115*r,accent);
        const draw=(a,b,d,e,f,g)=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);if(f!==undefined)c.lineTo(f,g);c.stroke();};
        draw(neckX,neckY,x,hipY);
        for(const k of [-1,1]){
          draw(neckX,neckY,neckX+k*.2*r,neckY+.10*r,neckX+k*.3*r,neckY+.26*r);
          draw(x,hipY,x+k*(.12+.17*dip)*r,y+.25*r,x+k*.23*r,y+.46*r);
        }
        this.word(c,A.t(['leanL','leanR','dip'][i]),x,y+.73*r,Math.max(12,r*.22),'white',true,2);
        c.restore();
      }else if(hit&&time>=hit.time&&time-hit.time<.56){
        this.word(c,hit.label,x,y-r*1.46,r*.45,hit.color,false,3);
      }
    }
    render(run,track,time,fft){
      if(!this.w||!this.layer)return;
      const c=this.ctx;c.clearRect(0,0,this.w,this.h);
      const phase=A.pulseAt(track,time),beat=phase-Math.floor(phase);
      if(!this.detail&&!pref.reduced)this.lighting(c,track,phase,run,fft);
      const approach=[1.46,1.14,.92][run.level];
      for(const p of this.pads)this.pad(c,p,time,beat,run);
      let j=run.first;
      while(run.notes[j] && run.notes[j].time<=time+approach)j++;
      for(let i=j-1;i>=run.first;i--)this.note(c,run.notes[i],time,approach,run);
      this.coreArt(c,time,beat,run,fft);
      if(run.steps)this.bodyCue(c,run,time);
      if(run.mode==='cam')this.drawHands(c);
      this.drawEffects(c,time);
    }
  }
  A.Field=Field;
})(window.Air);
