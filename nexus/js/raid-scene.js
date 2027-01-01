'use strict';
// Perspective renderer. Geometry, energy effects and camera are presentation only;
// the simulation never depends on frame rate, image size or screen shake.
const raidScene=(()=>{
  const TAU=Math.PI*2;
  const sat=n=>Math.max(0,Math.min(1,n));
  const lerp=(a,b,u)=>a+(b-a)*u;
  function camera(){
    let trauma=0,hold=0,flash=0;
    return {
      kick(amount,stop=0){trauma=Math.min(1,trauma+amount);hold=Math.max(hold,stop);flash=Math.max(flash,amount);},
      tick(dt){
        trauma=Math.max(0,trauma-dt*2.8);
        hold=Math.max(0,hold-dt);
        flash=Math.max(0,flash-dt*3.3);
        return {power:trauma*trauma,speed:hold>0?.09:1,flash};
      },
      reset(){trauma=hold=flash=0;}
    };
  }
  function project(w,h,lobby){
    const wide=(w>=860&&w/h>1.02)||(w>=680&&w/h>1.14)||(w>=500&&h<=574&&w>h);
    const mid=lobby&&wide?w*.661:w*.5;
    let height,top;
    if(lobby){
      height=wide?Math.min(h*.578,w*.437):Math.min(h*.426,w*.9);
      top=wide?h*.068:Math.min(h*.067,64);
    }else{
      top=Math.max(44,Math.min(80,h*.088));
      height=h*.456-top;
    }
    const ground=top+height*.975;
    const feet=h*.766;
    const gap=Math.min(w*.31,h*.275);
    return {mid,ground,feet,gap,top,height,wide,
      eye:top+height*.248,weak:top+height*.305};
  }
  function create(canvas,settings){
    const ctx=canvas.getContext('2d',{alpha:false});
    const images={};
    let w=0,h=0,dpr=1,f,lobby=true,cache=[],time=0,world=0,lastLead=0,age=2;
    let lane=1,changeX=0,phaseMix=0,shake=camera(),flame='#ffce72',wound=0;
    let shots=[],parts=[],rings=[],labels=[],bolts=[],slashes=[],echoes=[],debris=[];
    const colors=raidCore.heroes.map(v=>v.color);
    const int=n=>Math.floor(n);
    const seed=i=>Math.abs(Math.sin(i*7843.219+327.7)*9999)%1;
    const stars=Array.from({length:118},(_,i)=>({x:seed(i),y:seed(i+98),s:seed(i+33),a:seed(i+174)}));
    const load=key=>{
      const im=images[key]=new Image();
      im.onload=()=>{cache=[];};
      if(key==='cosmos'&&window.nexusArt){
        // The portable build keeps a single copy of this large sky in its stylesheet.
        const value=getComputedStyle(document.documentElement).getPropertyValue('--cosmos').trim().slice(4,-1);
        im.src=value.startsWith('"')||value.startsWith("'")?value.slice(1,-1):value;
      }else im.src=artURL(key);
      return im;
    };
    const ready=im=>im?.naturalWidth&&im.complete;
    const bosses=[load('raid-vern-0'),load('raid-vern-1')];
    const riders=colors.map((v,i)=>load('rider-'+i));
    const sky=load('cosmos');
    function resize(){
      w=canvas.clientWidth;h=canvas.clientHeight;
      dpr=Math.min(2,window.devicePixelRatio||1,Math.sqrt(3400000/Math.max(w*h,1)));
      canvas.width=Math.max(1,Math.round(w*dpr));
      canvas.height=Math.max(1,Math.round(h*dpr));
      ctx.setTransform(dpr,0,0,dpr,0,0);
      f=project(w,h,lobby);
      cache=[];
    }
    function reset(idle=true){
      lobby=idle;phaseMix=0;wound=0;lane=1;changeX=0;age=2;shake.reset();
      shots=[];parts=[];rings=[];labels=[];bolts=[];slashes=[];echoes=[];debris=[];
      resize();
    }
    function backdrop(phase){
      if(cache[phase])return cache[phase];
      const plate=document.createElement('canvas');
      plate.width=canvas.width;plate.height=canvas.height;
      const c=plate.getContext('2d',{alpha:false});
      c.scale(dpr,dpr);
      const {mid,ground,top,height,wide}=f;
      c.fillStyle=phase?'#1b080f':'#040d1c';c.fillRect(0,0,w,h);
      if(ready(sky)){
        const ratio=Math.max(w/sky.naturalWidth,h/sky.naturalHeight);
        c.globalAlpha=phase?.20:.48;
        c.drawImage(sky,(w-sky.naturalWidth*ratio)/2,(h-sky.naturalHeight*ratio)/2,sky.naturalWidth*ratio,sky.naturalHeight*ratio);
        c.globalAlpha=1;
      }
      // Distant illuminated towers frame the central painting on landscape screens.
      const heat=c.createRadialGradient(mid,ground,1,mid,ground,Math.max(w*.75,h*.66));
      heat.addColorStop(0,phase?'#ff6f2c':'#74caff');
      heat.addColorStop(.3,phase?'#78212687':'#124c846e');
      heat.addColorStop(1,'#05132a00');
      c.fillStyle=heat;c.fillRect(0,0,w,h);
      for(let i=0;i<115;i++){
        const mx=w*seed(500+i),side=Math.min(1,Math.abs(mid-mx)/w*2);
        const high=h*(.035+seed(i+230)*.38)*(.35+side*.65);
        const width=w*(.009+seed(440+i)*.038),y=ground-high+seed(i+231)*h*.04;
        c.fillStyle=i%3?'#070f1ddb':'#091020e3';
        c.fillRect(mx,y,width,ground+h*.2-y);
        c.fillRect(mx+width*.3,y-high*.11,width*.38,high*.13);
        c.fillRect(mx+width*.48,y-high*.21,1,high*.14);
        c.fillStyle=phase?'#ff6034':'#52ccff';c.fillRect(mx+width*.48,y-high*.21,1.8,1.8);
        c.fillStyle=i%3?'#f3a76987':phase?'#f845238a':'#2193ff96';
        for(let j=0;j<high/7;j++)if(seed(i*40+j)>.41)c.fillRect(mx+3,y+4+j*6,width*seed(i*41+j)*.7,1.4);
      }
      const im=bosses[phase];
      if(ready(im)){
        const bw=height*2.013,x=mid-bw/2;
        const matte=document.createElement('canvas');
        matte.width=Math.ceil(bw*dpr);matte.height=Math.ceil(height*dpr);
        const mc=matte.getContext('2d');mc.scale(dpr,dpr);
        mc.drawImage(im,0,0,bw,height);
        mc.globalCompositeOperation='destination-in';
        const edge=mc.createLinearGradient(0,0,bw,0);
        edge.addColorStop(0,'#0000');edge.addColorStop(.155,'#000');edge.addColorStop(.845,'#000');edge.addColorStop(1,'#0000');
        mc.fillStyle=edge;mc.fillRect(0,0,bw,height);
        const rim=mc.createLinearGradient(0,0,0,height);
        rim.addColorStop(0,'#0000');rim.addColorStop(.072,'#000');rim.addColorStop(.905,'#000');rim.addColorStop(1,'#0000');
        mc.fillStyle=rim;mc.fillRect(0,0,bw,height);
        c.drawImage(matte,x,top,bw,height);
      }
      const base=c.createLinearGradient(0,ground-height*.05,0,h);
      base.addColorStop(0,'#01091b00');base.addColorStop(.08,phase?'#391c28':'#142944');
      base.addColorStop(.38,'#080f21');base.addColorStop(1,'#030917');
      c.fillStyle=base;c.fillRect(0,ground-height*.05,w,h-ground+height*.05);
      const shade=c.createLinearGradient(0,0,0,top+height*.29);
      shade.addColorStop(0,'#010510f2');shade.addColorStop(.57,'#01051032');shade.addColorStop(1,'#01051000');
      c.fillStyle=shade;c.fillRect(0,0,w,top+height*.29);
      if(lobby&&wide){
        const dark=c.createLinearGradient(0,0,w*.68,0);
        dark.addColorStop(0,'#030919d8');dark.addColorStop(.43,'#040818a8');dark.addColorStop(.88,'#04091900');
        c.fillStyle=dark;c.fillRect(0,0,w,h);
      }
      return cache[phase]=plate;
    }
    function stroke(points,color,thick=1){
      ctx.beginPath();
      points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
      ctx.lineWidth=thick;ctx.strokeStyle=color;ctx.stroke();
    }
    function face(points,color){
      ctx.fillStyle=color;ctx.beginPath();
      points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
      ctx.closePath();ctx.fill();
    }
    function circle(x,y,r,color,thick=0){
      if(r<=0)return;
      ctx.beginPath();ctx.arc(x,y,r,0,TAU);
      if(thick){ctx.lineWidth=thick;ctx.strokeStyle=color;ctx.stroke();}
      else{ctx.fillStyle=color;ctx.fill();}
    }
    function glow(x,y,r,c,al=1,ratio=1){
      if(r<=0||al<=0)return;
      ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha*=sat(al);
      ctx.translate(x,y);ctx.scale(1,ratio);
      const g=ctx.createRadialGradient(0,0,0,0,0,r);
      g.addColorStop(0,c);g.addColorStop(.26,c+'77');g.addColorStop(1,c+'00');
      ctx.fillStyle=g;ctx.fillRect(-r,-r,r*2,r*2);ctx.restore();
    }
    function atmosphere(s){
      const {mid,eye,height,ground}=f;
      const hot=phaseMix>.4;
      const tint=hot?'#ff6024':'#5fcfff';
      const pulse=Math.sin(time*2.7)*.13+.7;
      if(!settings.reduced){
        for(const {x,y,s:scale,a} of stars){
          const speed=scale*.075+.01;
          const pos=(y+(1-(time*speed%1)))%1;
          const px=x*w+Math.sin(time*.7+a*13)*28,py=h*pos;
          ctx.globalAlpha=(.28+a*.6)*(1-pos*.3);
          ctx.fillStyle=scale>.61?'#ffce7a':tint;
          const len=scale*2.9+.6;
          ctx.fillRect(px,py,len*.55,len);
          if(scale>.913)glow(px,py,6,tint,.4);
        }
        ctx.globalAlpha=1;
        // Paper tickets in the storm orbit the clock.
        for(let i=0;i<12;i++){
          const side=i%2?-1:1,a=time*(.39+i*.021)+i*4;
          const x=mid+side*(.43+.56*seed(i+12))*height+Math.sin(a)*22;
          const y=eye+height*(.13+.48*Math.cos(a*.8));
          ctx.save();ctx.translate(x,y);ctx.rotate(a);
          const size=4+seed(i+111)*16;
          ctx.scale(size,Math.sin(a*.8)*size);ctx.fillStyle='#ffdfaeaa';ctx.fillRect(-.6,-.225,1.2,.45);
          ctx.fillStyle='#836449';ctx.fillRect(-.32,-.225,.04,.45);ctx.restore();
        }
      }
      for(const dir of [-1,1]){
        const charge=s?.wave?1-s.wave.remaining/s.wave.duration:0;
        glow(mid+dir*height*.65,eye+height*.365,height*(.09+charge*.19),charge>.25?'#ff2826':tint,.4+charge);
        if(hot||charge>.48)glow(mid+dir*height*.08,eye,height*.065,'#ff380f',pulse+charge*.33,.35);
      }
      glow(mid,ground,height*.23,'#ffab52',pulse,.23);
      glow(mid,ground,height*.045,'#ffddb5',.8);
    }
    function pos(track,z){
      const q=z*(.22+.78*z);
      return [f.mid+track*f.gap*q,lerp(f.ground,f.feet,q)];
    }
    function road(s){
      const {mid,gap,ground,feet}=f;
      const gold=phaseMix>.5;
      const rail=gold?'#fe9858':'#60d5ff';
      const ink=gold?'#70292f':'#0d375a';
      const shift=world%1;
      if(lobby){
        for(let i=-4;i<=4;i++){
          stroke([[mid,ground],[mid+i*f.gap*2,h]],i%2?'#ffb668cc':'#72d7ffcc',2);
        }
        return;
      }
      face([[mid,ground],pos(1.66,1.46),pos(-1.66,1.46)],'#050c17');
      for(let k=-1;k<=1;k++){
        face([[mid,ground],pos(k+.476,1.56),pos(k-.476,1.56)],'#111d2e');
        face([[mid,ground],pos(k+.245,1.56),pos(k-.245,1.56)],'#060e1c');
      }
      for(let j=0;j<28;j++){
        const z=(j+shift)/19;
        const y=pos(0,z)[1];
        if(y>h)break;
        stroke([pos(-1.57,z),pos(1.57,z)],j%2?ink:'#34507590',.25+z*z*3.1);
        for(const dir of [-1,1]){
          stroke([pos(1.66*dir,z),pos(6*dir,z)],j%4?'#557dae37':rail+'58',z*z*1.6);
          if(j%3===0){
            const [x]=pos(1.72*dir,z);
            const ht=gap*(z*z+.055)*.36;
            stroke([[x,y],[x,y-ht]],'#486079',3*z+.4);
            stroke([[x,y-ht],[x,y-ht*.85]],rail,3.6*z+.4);
            glow(x,y-ht,17*z,rail,.72);
          }
        }
      }
      for(const id of [-1.58,-1.48,-.52,-.48,.48,.52,1.48,1.58]){
        face([[mid,ground],pos(id-.028,1.55),pos(id+.028,1.55)],'#0a111d');
        face([[mid,ground],pos(id-.008,1.55),pos(id+.008,1.55)],rail+'b8');
      }
      for(let i=0;i<3;i++){
        const k=i-1,threat=s?.wave?.danger.includes(i),treasure=s?.wave?.treasure===i;
        const color=threat?'#ff433f':treasure?'#ffc05d':rail;
        const heat=s?.wave?1-s.wave.remaining/s.wave.duration:0;
        if(threat||treasure){
          const zone=ctx.createLinearGradient(0,ground,0,feet+gap*.23);
          zone.addColorStop(0,color+'19');
          zone.addColorStop(.69,color+(threat?'89':'29'));
          zone.addColorStop(.91,color+(threat?'ae':'57'));
          zone.addColorStop(1,color+'00');
          face([[mid,ground],pos(k+.464,1.29),pos(k-.464,1.29)],zone);
          for(const side of [-.436,.436]){
            stroke([pos(k+side,.24),pos(k+side,1.15)],color,2.1);
          }
          for(let j=0;j<5;j++){
            const z=.28+((j*.16+world*.036)%.8);
            stroke([pos(k-.29,z-.037),pos(k,z),pos(k+.29,z-.037)],color+'a0',Math.max(1,z*z*6));
          }
        }
        const selected=s?.lane===i;
        const [px,py]=pos(k,1);
        ctx.save();ctx.translate(px,py);ctx.scale(1,.235);
        const radius=gap*(selected?.375:.34);
        circle(0,0,radius,color+(threat?'45':'28'));
        circle(0,0,radius,color+(selected||treasure||threat?'f0':'63'),2.5);
        if(threat){
          circle(0,0,radius*(1.45-.45*heat),'#ffb493',4);
        }else if(selected){
          circle(0,0,radius*.8,'#c6f8ff',2);
        }
        ctx.restore();
        if(threat){
          ctx.save();ctx.translate(px,py);
          const r=Math.max(12,Math.min(18,gap*.086));
          face([[0,-r],[r*.96,r*.66],[-r*.96,r*.66]],'#fff5df');
          ctx.fillStyle='#8c080d';ctx.fillRect(-1.8,-r*.48,3.6,r*.57);ctx.fillRect(-1.8,r*.22,3.6,3.4);ctx.restore();
        }else if(!selected){
          const dir=i<s.lane?-1:1;
          stroke([[px-dir*5,py-6],[px+dir*2,py],[px-dir*5,py+6]],treasure?'#fff3bd':'#a1b9d8aa',2.5);
        }
      }
      glow(mid,ground,gap*.76,'#ffb985',.9,.1);
    }
    // The inspector's four projectiles have different silhouettes, even when
    // viewed without colour. All of them land at the actual simulation strike.
    function hazard(style,p,r,side){
      ctx.save();
      ctx.scale(r,r);ctx.lineCap='round';ctx.lineJoin='round';
      if(style==='seal'){
        circle(0,0,1.05,'#490617e0');
        circle(0,0,1.05,'#ff654e',.19);
        circle(0,0,.91,'#ffdc8d',.054);
        ctx.save();
        if(!settings.reduced)ctx.rotate(p*2.1);
        for(let j=0;j<12;j++){
          ctx.rotate(Math.PI/6);
          stroke([[0,-.96],[0,j%3?-.82:-.70]],'#ffe8b9',j%3?.045:.092);
        }
        ctx.restore();
        stroke([[0,-.55],[0,.14]],'#fffbdb',.25);
        circle(0,.51,.14,'#fffbdb');
      }else if(style==='blade'){
        ctx.rotate(settings.reduced?0:side*.57*Math.sin(p*8));
        stroke([[0,-2.75],[0,0]],'#ff742b',.16);
        stroke([[0,-2.75],[0,0]],'#fffbbe',.047);
        ctx.beginPath();ctx.moveTo(-1.36,-.66);
        ctx.quadraticCurveTo(0,.1,1.36,-.66);ctx.quadraticCurveTo(1.08,.37,0,1.03);
        ctx.quadraticCurveTo(-1.08,.37,-1.36,-.66);
        ctx.fillStyle='#ff3418';ctx.fill();ctx.lineWidth=.11;ctx.strokeStyle='#ffd987';ctx.stroke();
        face([[-1.02,-.31],[0,.3],[1.02,-.31],[0,.91]],'#fff2cb');
        circle(0,-.29,.27,'#670818');circle(0,-.29,.235,'#ffde98',.08);
      }else if(style==='scissor'){
        for(const d of [-1,1]){
          ctx.save();ctx.rotate(d*(settings.reduced?.57:.95-.65*p));
          face([[-.21,-.66],[.18,-.65],[.13,.85],[0,1.49],[-.19,.98]],'#ff532e');
          face([[-.18,-.65],[-.025,-.65],[0,1.48],[-.18,.91]],'#fff2b8');
          circle(0,-.94,.31,'#ff994e',.165);
          ctx.restore();
        }
        circle(0,0,.23,'#fffaad');
      }else{
        face([[0,-2.22],[.51,-.33],[0,1.52],[-.51,-.33]],'#ff4e2f');
        face([[0,-1.89],[.18,-.29],[0,1.43],[-.18,-.29]],'#ffffce');
        for(const d of [-1,1])stroke([[d*.82,-.7],[d*.62,.24],[0,1.3]],'#ffb05f',.12);
      }
      ctx.restore();
    }
    function wave(s){
      const wave=s?.wave;
      if(!wave)return;
      const p=1-wave.remaining/wave.duration;
      const z=.10+.9*p;
      const r=Math.min(39,Math.max(23,f.gap*.18))*(.36+z*.67);
      for(const i of wave.danger){
        const [x,y]=pos(i-1,z);
        const from=pos(i-1,Math.max(0,z-.43));
        const side=i===1?(wave.i%2?-1:1):i-1;
        const sy=y-r*.6;
        const length=lerp(25,120,z);
        ctx.save();ctx.translate(x,sy);ctx.rotate(-side*(i===1?.025:.54));
        const g=ctx.createLinearGradient(0,-length,0,r);
        g.addColorStop(0,'#ff250000');g.addColorStop(1,'#ff080b');
        face([[-r*.66,-r*.13],[0,-length],[r*.66,-r*.13],[0,r]],g);
        glow(0,0,r*2.5,'#ff130f',.81);
        hazard(wave.style,p,r,side);
        ctx.restore();
        if(p>.76&&!settings.reduced)stroke([from,[x,sy]],'#ffa592a8',2);
      }
      const [x,gy]=pos(wave.treasure-1,z);
      const y=gy-r*.96,gem=r*.86;
      ctx.save();ctx.translate(x,y);glow(0,0,gem*2.65,'#ffac08',.95);
      const span=gem*(.66+.125*Math.sin(time*6));
      face([[0,-gem],[span,0],[0,gem],[-span,0]],'#f99d13');
      face([[0,-gem],[span,0],[0,gem]],'#ffe55d');
      face([[0,-gem*.63],[span*.65,0],[0,gem*.5],[-span*.65,0]],'#fffbe6');
      stroke([[0,-gem],[span,0],[0,gem],[-span,0],[0,-gem]],'#fffcce',1.8);
      ctx.rotate(time*1.75);
      for(const a of [0,Math.PI]){
        ctx.beginPath();ctx.arc(0,0,gem*1.35,a,a+1.42);
        ctx.strokeStyle='#ffd75e';ctx.lineWidth=2;ctx.stroke();
      }
      ctx.restore();
    }
    function rider(id,x,y,size,opacity=1,roll=0){
      const img=riders[id];
      if(!ready(img))return;
      ctx.save();ctx.globalAlpha*=opacity;
      ctx.translate(x,y);ctx.rotate(roll);
      ctx.drawImage(img,-size*.535,-size*.9,size,size);
      ctx.restore();
    }
    function pilot(s){
      const {gap,feet}=f;
      const x=f.mid+(lane-1)*gap;
      const color=colors[s.lead];
      const size=Math.min(h*.183,gap*1.25);
      const y=feet+(settings.reduced?0:Math.sin(time*5)*size*.018)-size*.05;
      const trail=ctx.createLinearGradient(x,y-size*.22,x,feet+size*.6);
      trail.addColorStop(0,color+'ce');trail.addColorStop(1,color+'00');
      for(const side of [-1,1]){
        face([[x+side*size*.08,y-size*.20],[x+side*size*.065,y-size*.20],[x+side*size*.14,feet+size*.55]],trail);
      }
      glow(x,y-size*.34,size*.83,color,.49);
      glow(x,y,size*.53,color,.96,.135);
      if(s.buffs.mirror||s.shield>0){
        const hue=s.buffs.mirror?'#cc94ff':'#84ffc4';
        ctx.save();ctx.translate(x,y-size*.38);
        const r=size*.575;
        const g=ctx.createRadialGradient(0,0,0,0,0,r);
        g.addColorStop(0,hue+'00');g.addColorStop(.76,hue+'07');g.addColorStop(1,hue+'62');
        circle(0,0,r,g);circle(0,0,r,hue,1.8);
        ctx.rotate(time*.8);
        for(let j=0;j<6;j++){
          ctx.rotate(Math.PI/3);stroke([[r*.88,-r*.12],[r*.88,r*.12]],hue,2);
        }
        ctx.restore();
      }
      for(const e of echoes)rider(e.id,e.x,e.y,size,e.life*.4);
      rider(s.lead,x,y,size*(1+Math.max(0,1-age*3)*.14),1,settings.reduced?0:changeX*.16);
      if(s.buffs.rapid||s.buffs.magnet){
        for(const dir of [-1,1]){
          const off=x+dir*size*.41,y1=y-size*(.29+.12*Math.sin(time*4*dir));
          glow(off,y1,size*.21,color,.72);circle(off,y1,3.4,'#ffffff');
        }
      }
      if(s.wave?.danger.includes(s.lane)&&s.wave.remaining<=.29*(s.buffs.slow?.52:1)){
        // A last instant of gold around the feet marks the counter window.
        ctx.save();ctx.translate(x,feet);ctx.scale(1,.29);
        circle(0,0,gap*.401,'#ffe484',5);circle(0,0,gap*.45,'#fffbe2',2);
        ctx.restore();
      }
    }
    function label(x,y,text,c,large=false,side=0){
      const px=Math.max(14,Math.min(23,f.gap*.117));
      labels.push({x,y,text,c,large,side,px,life:1});
    }
    function sparks(x,y,color,count,power=1){
      const n=settings.reduced?Math.ceil(count*.2):count;
      for(let j=0;j<n&&parts.length<170;j++){
        const angle=Math.random()*TAU;
        const speed=(.4+Math.random())*power*Math.min(w,h)*.33;
        parts.push({x,y,c:color,vx:speed*Math.cos(angle),vy:speed*Math.sin(angle),ttl:.24+Math.random()*.34,life:1});
      }
    }
    function ring(x,y,color,size,period=.52){
      rings.push({x,y,c:color,size,life:1,period});
    }
    function impact(x,y,color,amount){
      flame=color;
      shake.kick(amount,amount>.66?.098:amount>.36?.046:0);
      sparks(x,y,color,amount*35,amount*1.25);
      ring(x,y,color,f.gap*(.26+amount*.82));
    }
    function react(s,event){
      const {mid,weak,feet,gap}=f,x=mid+(s.lane-1)*gap;
      const a=event;
      switch(a.type){
        case 'move':
          if(!settings.reduced)echoes.push({id:s.lead,x:mid+(lane-1)*gap,y:feet-gap*.05,life:1});
          sparks(mid+(lane-1)*gap,feet,colors[s.lead],8,.44);
          break;
        case 'damage':{
          const color=colors[a.hero];
          if(a.kind==='shot'){
            const dir=shots.length%2?-1:1;
            shots.push({x:mid+(lane-1)*gap+dir*gap*.135,y:feet-Math.min(h*.086,gap*.6),target:mid+(Math.random()-.5)*gap*.14,end:weak+(Math.random()-.5)*gap*.22,life:1,c:color,value:a.value,dir});
          }else{
            const loud=a.kind==='link'||a.value>=500;
            const tint=a.kind==='counter'?'#c49bff':a.kind==='gem'?'#ffdc6b':a.kind==='burn'?'#ff8a41':loud?'#ffdc84':color;
            const side=labels.filter(l=>l.life>.74).length%2?-1:1;
            const numX=mid+side*gap*(.54+Math.random()*.35);
            label(numX,weak+Math.min(h*.07,gap*.33)+Math.random()*gap*.16,a.value.toLocaleString('en-US'),tint,loud,side);
            if(a.kind!=='burn')impact(mid,weak,tint,loud?.74:.32);
            else sparks(mid,weak,tint,5,.6);
          }
          break;
        }
        case 'cast':{
          const color=colors[a.hero];
          age=0;
          ring(x,feet-gap*.22,color,gap*.91);
          sparks(x,feet-gap*.26,color,18);
          bolts.push({x,y:feet-gap*.34,c:color,id:a.hero,life:1,link:false});
          if(a.hero===5||a.hero===0)slashes.push({x:mid,y:weak,c:color,dir:a.hero===5?1:-1,life:1});
          break;
        }
        case 'link':
          for(let i=0;i<3;i++){
            bolts.push({x:mid+(i-1)*gap*1.31,y:feet-gap*.44,c:colors[s.team[i]],id:s.team[i],life:1,link:true});
          }
          slashes.push({x:mid,y:weak,c:'#ffda79',life:1,dir:1},{x:mid,y:weak,c:'#fffbd1',life:1,dir:-1});
          break;
        case 'gem':sparks(x,feet-gap*.18,'#ffcb55',13,.62);ring(x,feet-gap*.19,'#ffca5b',gap*.42);break;
        case 'heal':label(x,feet-gap*.5,'+'+(a.value||a.barrier),'#81ffb4',true);break;
        case 'strike':
          for(const i of a.danger){
            const px=mid+(i-1)*gap;
            sparks(px,feet,'#ff4923',16,1.16);
            ring(px,feet,'#ff614e',gap*.53,.29);
          }
          break;
        case 'hurt':
          impact(x,feet-gap*.29,a.value?'#ff4825':'#9effdc',a.value?.60:.29);
          if(a.value)wound=.42;
          label(x,feet-gap*.59,a.value?'−'+a.value:'방어',a.value?'#ff7962':'#a5ffde',true);break;
        case 'reflect':bolts.push({x,y:feet-gap*.3,c:'#dc84ff',life:1,link:false,id:3});break;
        case 'punch':slashes.push({x:mid,y:weak,c:'#ffcf6c',life:1,dir:a.hit===2?-1:1});break;
        case 'phase':case 'end':
          if(a.type==='phase'||a.outcome==='win'){
            impact(mid,weak,'#ffcb65',.96);
            for(let i=0;i<(settings.reduced?5:42);i++){
              const a=Math.random()*TAU;
              debris.push({x:mid,y:weak,vx:Math.cos(a)*gap*2.4,vy:Math.sin(a)*gap*2,life:1,angle:a,r:Math.random()*11+6});
            }
          }
          break;
      }
    }
    function effects(dt){
      const {mid,weak,gap,feet}=f;
      const survivors=(list,period,render)=>list.filter(e=>{
        e.life-=dt/(e.period||period);const a=Math.max(0,e.life);
        ctx.globalAlpha=sat(a*1.8);
        render?.(e,1-a);
        ctx.globalAlpha=1;
        return e.life>0;
      });
      echoes=survivors(echoes,.18);
      ctx.save();ctx.globalCompositeOperation='lighter';
      shots=survivors(shots,.218,(e,u)=>{
        const at=v=>[lerp(e.x,e.target,v)+Math.sin(v*3.14159)*gap*.075*e.dir,lerp(e.y,e.end,v)];
        const [x,y]=at(u);
        const tail=at(Math.max(0,u-.22));
        ctx.globalAlpha=.68;
        stroke([tail,[x,y]],e.c,3.4);stroke([tail,[x,y]],'#d9f8ff',1.35);
        glow(x,y,11,e.c);
        if(u>=1){
          sparks(e.target,e.end,e.c,4,.34);
          if(labels.length<7)label(e.target+gap*.36*e.dir,e.end+gap*.19,String(e.value),'#f1f9ff',false,e.dir);
        }
      });
      bolts=survivors(bolts,.48,(e,u)=>{
        const t=(1-u)*Math.min(w*.44,gap*1.36),size=Math.min(28,gap*.111);
        const a=[e.x,e.y];
        const b=[mid,weak];
        if(e.link)rider(e.id,e.x,e.y,Math.min(gap*.72,h*.12),1-u);
        for(let i=0;i<2;i++){
          ctx.beginPath();ctx.moveTo(...a);
          ctx.quadraticCurveTo(mid+t*(e.id%2?1:-1),weak+(feet-weak)*.52,...b);
          ctx.strokeStyle=i?'#fffde4':e.c;
          ctx.lineWidth=size*(1-u)*(i?.24:1);ctx.stroke();
        }
        glow(mid,weak,size*3,e.c,.67);
      });
      slashes=survivors(slashes,.39,(e,u)=>{
        ctx.save();ctx.translate(e.x,e.y);ctx.rotate(.6*e.dir);
        const d=gap*(.7+u*1.45),n=gap*.085*(1-u);
        face([[-d,0],[0,-n],[d,0],[0,n]],e.c);
        stroke([[-d,0],[d,0]],'#fff6c9',2);ctx.restore();
      });
      rings=survivors(rings,.52,(e,u)=>{
        circle(e.x,e.y,(1-(1-u)**3)*e.size,e.c,(1-u)*3+.5);
      });
      parts=parts.filter(e=>{
        e.life-=dt/e.ttl;
        if(e.life<=0)return false;
        e.x+=e.vx*dt;e.y+=e.vy*dt;e.vy+=dt*215;
        ctx.globalAlpha=e.life;
        stroke([[e.x,e.y],[e.x-e.vx*.044,e.y-e.vy*.044]],e.c,e.life*2+.62);
        return true;
      });
      ctx.restore();
      debris=survivors(debris,.9,(e,u)=>{
        e.x+=e.vx*dt;e.y+=e.vy*dt;e.vy+=dt*620;
        ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e.angle+u*6);
        face([[e.r,0],[-e.r,-e.r*.26],[0,e.r*1.45]],'#f7e3c4');ctx.restore();
      });
      ctx.textAlign='center';ctx.lineJoin='round';
      labels=survivors(labels,.62,(e,u)=>{
        const y=e.y-gap*.47*(1-(1-u)**3);
        const x=Math.max(e.px*1.85,Math.min(w-e.px*1.85,e.x+e.side*gap*.18*u));
        const n=e.px*(e.large?1.74:1.03)*(1+.28*Math.sin(Math.min(1,u*4)*Math.PI));
        ctx.font=`800 ${int(n)}px Space,Pretendard,sans-serif`;
        ctx.lineWidth=4;ctx.strokeStyle='#030512df';ctx.strokeText(e.text,x,y);ctx.fillStyle=e.c;ctx.fillText(e.text,x,y);
      });
    }
    function draw(s,delta){
      if(w<1||h<1)return;
      const dt=Math.min(delta,.12);
      time+=dt;age+=dt;
      const k=shake.tick(dt);
      const pow=settings.reduced?0:k.power*settings.shake*Math.min(h*.012,10);
      world+=dt*(s?.buffs.slow?2.45:5.1)*k.speed;
      if(s){
        if(lastLead!==s.lead){age=0;lastLead=s.lead;}
        lane=lerp(lane,s.lane,1-Math.exp(-dt*32));
        changeX=lerp(changeX,s.lane-lane,1-Math.exp(-dt*13));
      }
      if(s?.phase===2)phaseMix=Math.min(1,phaseMix+dt*1.9);
      ctx.save();
      if(pow>.01){
        ctx.translate(pow*(Math.sin(time*50)+Math.sin(time*67)*.5),pow*Math.sin(time*46));
      }
      if(phaseMix<1)ctx.drawImage(backdrop(0),0,0,w,h);
      if(phaseMix>0){
        ctx.globalAlpha=phaseMix;
        ctx.drawImage(backdrop(1),0,0,w,h);
        ctx.globalAlpha=1;
      }
      road(s);
      atmosphere(s);
      if(!lobby&&s){
        wave(s);
        pilot(s);
        effects(dt*k.speed);
        if(!settings.dim&&!settings.reduced&&k.flash>.03)glow(f.mid,f.weak,f.gap*1.9,flame,k.flash*.19);
        if(wound>0){
          wound=Math.max(0,wound-dt);
          const g=ctx.createRadialGradient(w*.5,h*.5,Math.min(w,h)*.2,w*.5,h*.5,Math.max(h,w)*.62);
          g.addColorStop(0,'#f5252000');g.addColorStop(1,'#ee281b');
          ctx.fillStyle=g;ctx.globalAlpha=wound*(settings.dim?.45:1);ctx.fillRect(0,0,w,h);
        }
      }
      ctx.restore();
    }
    return {reset,draw,resize,react,get frame(){return f;}};
  }
  return {create,project,camera};
})();
