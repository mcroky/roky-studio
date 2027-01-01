'use strict';
// Staging for the break, second form and the winning hit. Overscan is
// provided by the lens. No transforms are ever applied to input or DOM HUD.
function createImpactCinema({c,settings,load,ready,glow,circle,line,clamp,ease,smooth,seed}){
  const PI=Math.PI,TAU=2*PI;
  const pieces=new WeakMap();
  function fragments(img,phase){
    if(!ready(img))return [];
    if(pieces.has(img))return pieces.get(img);
    const set=[];
    const n=15;
    // Shards keep the porcelain, gold seam and light of the actual face.
    // Cache each triangular slice once instead of clipping a full actor on
    // every frame. The pivot is its center of mass in the source mask.
    const size=img.naturalHeight*.188;
    const x=img.naturalWidth*(phase?.505:.514);
    const y=img.naturalHeight*.273;
    for(let i=0;i<n;i++){
      const a=(i-.5)*TAU/n,b=(i+.5)*TAU/n;
      const e=[Math.cos(a),Math.sin(a)],f=[Math.cos(b),Math.sin(b)];
      const ox=(e[0]+f[0])/3,oy=(e[1]+f[1])/3;
      const tex=document.createElement('canvas');tex.width=tex.height=112;
      const g=tex.getContext('2d');
      const path=new Path2D();
      path.moveTo(56,56);
      path.lineTo(56+e[0]*34-f[1]*3,56+e[1]*34+f[0]*3);
      path.lineTo(56+e[0]*52,56+e[1]*52);
      path.lineTo(56+f[0]*53,56+f[1]*53);
      path.lineTo(56+f[0]*34-e[1]*3,56+f[1]*34+e[0]*3);
      path.closePath();
      g.save();g.clip(path);
      g.drawImage(img,x-size*.5,y-size*.5,size,size,0,0,112,112);
      g.restore();g.strokeStyle=phase?'#6532aa':'#734f29';g.lineWidth=3;g.stroke(path);
      g.strokeStyle=phase?'#e2c6ff':'#fff7d8';g.lineWidth=1.4;g.stroke(path);
      set.push({tex,ox,oy,angle:i*TAU/n,speed:.57+seed(i+82)*1.36,
        spin:(seed(i+911)-.5)*17,depth:.18+seed(i+167)*.84});
    }
    pieces.set(img,set);return set;
  }
  function scatter(img,phase,x,y,z,age,side,gain=1){
    if(settings.reduced||age<0||age>.84)return;
    const set=fragments(img,phase);
    const fade=(1-smooth((age-.28)/.56))*(settings.dim?.65:1);
    for(const p of set){
      const dt=age*.95,depth=1/Math.max(.4,1-p.depth*dt);
      const speed=z*dt*p.speed*depth*gain;
      const px=x+Math.cos(p.angle)*speed-side*z*.178*age;
      const py=y+Math.sin(p.angle)*speed*.76+z*(1.09*dt*dt-.36*dt);
      const size=z*.19*depth;
      c.save();c.globalAlpha=fade;
      c.translate(px,py);
      c.rotate(p.spin*age);
      c.scale(Math.cos(dt*(p.spin+4.14)),1);
      c.drawImage(p.tex,-size*(.5+p.ox*.28),-size*(.5+p.oy*.28),size,size);
      c.restore();
    }
  }
  function burst(q,event,t){
    if(!event)return;
    const {w,h,weak,height}=q;
    const age=t-event.at-.125;
    if(age<0||age>.84)return;
    const z=Math.min(w,h),k=clamp(age/.413);
    const x=w*.5-event.side*height*.068,y=weak-height*.035;
    const tint=event.hunt?.color||(event.phase?'#cc9bff':'#ffb544');
    scatter(load(event.hunt?event.hunt.art:event.phase?'eclipse-vern':'parry-vern-0'),event.phase,x,y,z,age,event.side);
    if(k<1){
      c.save();c.globalAlpha=(1-smooth(k))*(settings.dim?.29:.69);
      glow(x,y,z*.43,tint,.75,.095);
      if(!settings.reduced){
        c.translate(x,y);
        c.scale(1.12,.85);
        const radius=z*(.13+.48*ease(k));
        for(let i=0;i<9;i++){
          c.rotate(TAU/9);
          circle(0,0,radius*(1-.08*seed(i)),i%2?tint:'#fffcd9',.004*z,.11,.64);
          circle(0,0,radius*1.096,tint,.002*z,.03,.6);
        }
      }
      c.restore();
    }
  }
  function focus(kind,p){
    if(kind==='transform')return smooth(p/.305)*(1-smooth((p-.417)/.39));
    if(kind==='shatter')return smooth((p-.16)/.26)*(1-smooth((p-.51)/.49));
    if(kind==='smash')return smooth(p*1.45);
    return 0;
  }
  function lens(q,s,endAge){
    if(settings.reduced||settings.shake<=0||!s)return;
    const f=s.flow,p=1-s.left/s.span;
    const a=s.outcome==='win'?.17*smooth(endAge/.13)*(1-smooth((endAge-.17)/.36)):
      s.outcome||!s.eclipse?0:f==='barrage'?.011*Math.min(13,s.eclipse.chain):
      focus(f,p)*(f==='transform'?Math.min(.94,q.w/q.h):f==='shatter'?.21:.135);
    if(!a)return;
    const x=q.w*.5,y=q.weak-q.height*.022;
    const mag=1+a*settings.shake;
    c.translate(x,y);c.scale(mag,mag);c.translate(-x,-y);
  }
  function wake(s,q){
    if(s.flow!=='transform')return;
    const {w,h,x,y,u}=q,z=Math.min(w,h);
    const p=1-s.left/s.span,charge=focus('transform',p);
    const reveal=clamp((p-.325)/.59);
    const still=settings.reduced;
    const eye=y-u*.043;
    // Close the two ink panels on the eyes, then break the slit open.
    if(!still&&p<.72){
      const closing=smooth((p-.025)/.25)*(1-ease((p-.384)/.29));
      const slope=z*.062*closing;
      const gap=(1-closing)*h*.86+.052*z;
      c.save();c.fillStyle='#040516ec';
      for(const side of [-1,1]){
        const ty=eye+gap*side;
        c.beginPath();c.moveTo(-w,ty+slope*3);
        c.lineTo(w*2,ty-slope*3);c.lineTo(w*2,ty+h*1.5*side);
        c.lineTo(-w,ty+h*1.5*side);c.closePath();c.fill();
        line(-w,ty+slope*3,w*2,ty-slope*3,'#9964d9',z*.0045);
        line(-w,ty+slope*3+side*4,w*2,ty-slope*3+side*4,'#ffeaff87',1);
      }
      c.restore();
    }
    const power=(still?.34:charge)*smooth((p-.291)/.082);
    if(power>0){
      for(const dir of [-1,1]){
        const ax=x+u*.046*dir,ay=eye+dir*.046*q.roll*u;
        glow(ax,ay,z*.42,'#22dffa',power*(settings.dim?.27:.86),.049);
        glow(ax,ay,z*.111,'#45fcff',power*(settings.dim?.21:.84),.35);
      }
    }
    if(still||!reveal||reveal>=1)return;
    c.save();c.translate(x,eye);
    c.globalAlpha=(1-smooth(reveal))*(settings.dim?.38:.92);
    const r=z*(.095+.66*ease(reveal));
    for(let i=0;i<32;i++){
      const a=i*TAU/32;
      const d=seed(i+77);
      const len=z*(.08+d*.34);
      const dx=Math.cos(a),dy=Math.sin(a),r0=r*(.56+.62*d);
      line(r0*dx,r0*dy,(r0+len)*dx,(r0+len)*dy,i%4?'#ad58efae':'#78fbff',i%3?2:4);
      if(!(i%5)){
        c.beginPath();c.moveTo(dx*r0,dy*r0);
        for(let j=1;j<10;j++){
          const b=a+seed(i*6+j)*.154;
          const distance=r0+j*z*.04;
          c.lineTo(Math.cos(b)*distance,Math.sin(b)*distance);
        }
        c.lineWidth=z*.009;c.strokeStyle='#9837e3a4';c.stroke();
        c.lineWidth=z*.0018;c.strokeStyle='#e2cfff';c.stroke();
      }
    }
    c.restore();
  }
  // The finishing title uses a single cut-metal silhouette at any resolution.
  // Keep both counters and full stops in the path, independent of the OS font.
  const foil=new Path2D(
    'M-151 -54H-118V-16L-80 -54H-37L-92 -1L-51 54H-94L-118 17V54H-151Z'+
    'M-45 25H-16V54H-45Z'+
    'M-4 -31L20 -54H85L108 -31V31L85 54H20L-4 31Z'+
    'M30 -18V18L39 26H66L74 18V-18L66 -26H39Z'+
    'M121 25H150V54H121Z');
  function finishBack(q,age){
    if(age<0)return;
    const {w,h,weak}=q,z=Math.min(w,h);
    const power=smooth(age/.17),still=settings.reduced;
    c.save();
    c.globalAlpha=power*.57;c.fillStyle='#08031b';c.fillRect(0,0,w,h);
    if(!still&&age<.84){
      c.translate(w*.5,weak);
      const flight=ease((age-.134)/.53),light=1-smooth((age-.33)/.51);
      c.globalAlpha=light*(settings.dim?.23:.74);
      for(let i=0;i<58;i++){
        const a=i*TAU/58,d=seed(i+2),len=z*(.97+d*.68);
        const near=z*(.09+.34*d+flight*.57),slope=.004+seed(i)*.042;
        c.beginPath();c.moveTo(near*Math.cos(a),near*Math.sin(a));
        c.lineTo(len*Math.cos(a+slope),len*Math.sin(a+slope));
        c.lineTo(len*Math.cos(a-slope),len*Math.sin(a-slope));
        c.fillStyle=i%5?'#f89c4247':'#ffdb8aa1';c.fill();
      }
      glow(0,0,z*.63,'#ff9735',.69,.64);
    }
    c.restore();
  }
  function finish(q,age,side,img,phase){
    if(age<.148)return;
    const {w,h,weak}=q,z=Math.min(w,h),still=settings.reduced;
    const x=w*.5,y=weak-.024*q.height,unit=Math.min(w*.00213,h*.00155);
    scatter(img,phase,x-side*z*.058,y,z,age-.148,side,1.33);
    if(age<.246)return;
    const a=age-.246,pop=still?1:ease(a/.122);
    const impact=still?0:Math.sin(PI*clamp((a-.09)/.142));
    const flare=(still||settings.dim?.24:.64)*(1-smooth((a-.09)/.36));
    c.save();c.translate(x,Math.max(h*.327,y));c.rotate(-.072);
    c.globalAlpha=still?smooth(a/.161):clamp(a/.046);
    glow(0,0,z*.63,'#ff730b',.45+flare,.34);
    const reach=(still?1:ease(a/.171))*w;
    for(const d of [-1,1]){
      for(let i=0;i<13;i++){
        const r=(seed(i+4)-.5)*unit*145;
        const far=d*(unit*79+reach*(.095+seed(i+78)*.38));
        c.fillStyle=i%2?'#ffbd4abb':'#fff2b2bd';c.beginPath();
        c.moveTo(0,r-unit*(3+seed(i+47)*8));
        c.lineTo(far,r*.74);c.lineTo(0,r);c.fill();
      }
    }
    const scale=unit*(1+(1-pop)*.51-impact*.063);
    c.transform(scale,0,-.196*scale,scale,0,0);
    c.lineJoin='round';
    c.save();c.translate(2,7);c.strokeStyle='#160a16';c.lineWidth=19;c.stroke(foil);
    c.fillStyle='#883622';c.fill(foil,'evenodd');c.restore();
    c.strokeStyle='#130d1a';c.lineWidth=15;c.stroke(foil);
    c.strokeStyle='#ffeca8';c.lineWidth=4;c.stroke(foil);
    const gold=c.createLinearGradient(0,-54,0,54);
    gold.addColorStop(0,'#fffdf2');gold.addColorStop(.36,'#ffdf68');
    gold.addColorStop(.52,'#ffb129');gold.addColorStop(.53,'#ff8b16');
    gold.addColorStop(.91,'#ffcb4b');gold.addColorStop(1,'#fff1a3');
    c.fillStyle=gold;c.fill(foil,'evenodd');
    if(!still&&a<.53){
      const px=-224+clamp((a-.09)/.44)*470;
      c.clip(foil,'evenodd');
      line(px+9,-59,px-24,59,settings.dim?'#fff9d541':'#fffef7b6',31);
      line(px+35,-59,px+2,59,'#fff7ca8a',5);
    }
    c.restore();
  }
  return {burst,lens,wake,finishBack,finish};
}
