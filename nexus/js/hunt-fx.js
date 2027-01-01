'use strict';
// Each weapon is projected independently. The returned impact point feeds
// both the moving target and the HUD cue on the exact same combat tick.
function createHuntFX({c,settings,load,ready,coat,glow,circle,line,anchor,ringAccent,clamp,ease,smooth,seed}){
  const PI=Math.PI,TAU=PI*2,mix=(a,b,t)=>a+(b-a)*t;
  const shield=new Path2D('M0 -68 L56 -46 V-5 Q54 38 0 68 Q-54 38 -56 -5V-46 Z');
  const sidePoint=(focus,w,x)=>focus?clamp(x,w*.25,w*.75):x;
  const fist=new Path2D(nexusFistPath);
  // width in stage units, eye height relative to the source sheet, opaque
  // height, horizontal distance from the center line to each eye.
  const rigs={
    byak:[1.04,.164,.836,.052],bron:[1.06,.202,.87,.062],
    mora:[1.014,.222,.862,.059],mira:[.925,.24,.935,.042],karon:[.904,.259,.984,.056]
  };
  let boss,body,prop,hit=null,lastTap=null,burst=null;
  function reset(b){
    boss=b;hit=lastTap=burst=null;
    if(!b)return;
    body=load(b.art);prop=load(b.weapon);
  }
  function event(e,at){
    if(!boss)return;
    if(e.type==='flurry'&&e.tech==='snare')lastTap={at,side:e.side};
    if(e.type==='signature')burst={at,tech:e.tech,side:e.side};
    if(e.type==='parry'||e.type==='hurt'||e.type==='clash'||e.type==='dodge'){
      hit={at,side:e.type==='dodge'?-e.side:e.side,dodged:e.type==='dodge'};
    }
  }
  function portrait(q,hot){
    const {x,y,u,roll}=q;
    const [scale,eye,end,spacing]=rigs[boss.key];
    const width=u*scale,height=width*1024/896;
    const offset=eye+.043*u/height;
    anchor(coat(body,end),x,y,width,.5,offset,1,roll);
    for(const side of [-1,1]){
      const ex=x+u*(side*spacing+roll*.043),ey=y+u*(-.043+side*spacing*roll);
      glow(ex,ey,u*.059,hot>.5?boss.rage:boss.color,(.14+.44*q.pull+hot*.61)*(settings.dim?.44:1),.29);
    }
  }
  // The second phase has a different silhouette for each arena. Use the
  // original prop as a physical element in the crown, fins or swarm.
  function back(s,q,t,hot){
    const {x,y,w,h,u}=q,still=settings.reduced;
    const time=still?0:t,night=settings.dim?.39:1;
    const col=hot>.3?boss.rage:boss.color;
    if(hot>.001){
      const r=u*.338;
      c.save();c.translate(x,y);
      c.globalAlpha*=hot;
      glow(0,0,r*1.63,col,.35*night);
      if(boss.key==='mora'){
        for(const sign of [-1,1])for(let j=0;j<2;j++){
          const a=Math.sin(time*1.7+sign+j)*.13;
          anchor(prop,sign*u*(.21+j*.06),u*(.43-j*.076),u*(.38-j*.08),.5,.96,sign,sign*(.21+.63*j+a));
        }
      }else if(boss.key==='bron'){
        for(let i=0;i<4;i++){
          const phase=(i*.25+time*.42)%1,radius=r*(.88+.77*phase);
          circle(0,0,radius,col+['ed','bb','88','66'][Math.floor(phase*4)],u*.008*(1-phase)+1);
        }
      }else if(boss.key==='mira'){
        for(const side of [-1,1]){
          const theta=side*(.43+.07*Math.cos(time*3));
          anchor(prop,r*.86*side,-r*.21,r*1.55,.5,.5,side,theta,.84);
          anchor(prop,r*1.12*side,r*.48,r*1.12,.5,.5,side,-theta,.71);
        }
      }else if(boss.key==='byak'){
        for(const side of [-1,1])for(let j=0;j<4;j++){
          const theta=side*(.53+j*.345+.037*Math.cos(time*3));
          anchor(prop,r*side*.36,r*.2,r*(.95-j*.084),.5,.85,side,theta,.84);
        }
      }else{
        const r1=r*1.02;
        circle(0,0,r1,'#391018');
        circle(0,0,r1,col,u*.012);circle(0,0,r1*1.045,'#ffe98d',2);
        c.rotate(time*.16);
        for(let j=0;j<36;j++){
          c.rotate(TAU/36);
          const p=seed(j)*.49;
          c.beginPath();c.moveTo(-r*.04,-r1);
          c.quadraticCurveTo(-r*.1,-r1*1.09,r*(.09+p*.37),-r1*(1.15+p));
          c.lineTo(.043*r,-r1);c.closePath();c.fillStyle=j%2?'#ff5924be':'#ffc15cdd';c.fill();
        }
      }
      c.restore();
    }
    if(still)return;
    c.save();c.globalAlpha=night;
    const z=Math.min(u,w*.84);
    for(let i=0;i<(hot?30:17);i++){
      const a=(t*(.12+.15*seed(i+614))+seed(i+31))%1;
      const px=w*seed(i+21)+Math.sin(t*1.8+i)*z*.039,py=h*(1-a),size=(.004+.006*seed(i))*z;
      if(boss.key==='mira'){
        if(i%3===0)anchor(prop,px,py,size*5,.5,.5,1,i+t*.62,.58);
      }else if(boss.key==='mora'){
        circle(px,py,size,col+'85',1.3);
        circle(px-size*.34,py-size*.36,size*.25,'#dbfaff9a');
      }else if(boss.key==='byak')line(px,py,px+size,py-size*2.6,col+'7a',1.5);
      else line(px,py,px-size*.4,py+size*1.9,col+'a8',1.9);
    }
    c.restore();
  }
  function blade(p){
    const {side,focus,x,y,u,w,h,reach,wind,throwing,other,drift,open}=p;
    const delayed=focus&&p.a.delay;
    const reverse=focus&&p.a.tech==='dodge';
    const height=Math.min(u*.63,h*.64);
    const size=height*.533*(1+throwing*.56);
    const turn=reverse?1.46:1.12;
    const angle=side*((.12+drift*2)+wind*.59-throwing*turn+open*.85+reach*.62);
    const tx=mix(sidePoint(focus,w,x+side*Math.min(w*.289,u*(.325+wind*.044+open*.137+drift))),w*.5+side*Math.min(w*.13,u*.088),throwing);
    const ty=mix(y+u*(.018+.114*other+.21*open-.085*wind+.081*reach+drift),h*.369,throwing);
    const r=Math.min(w*.114,u*.103)*(1+throwing*.56);
    const col=delayed&&throwing<.1?'#ffd984':p.hue;
    if(focus)glow(tx,ty,r*1.6,col,.49);
    if(throwing>.11&&!settings.reduced){
      c.save();c.globalCompositeOperation='lighter';c.translate(tx,ty);c.rotate(angle);
      c.globalAlpha=throwing*(settings.dim?.27:.65);
      for(let j=0;j<4;j++){
        const d=side*r*(.14+.31*j);
        c.beginPath();c.moveTo(0,-1.84*r);
        c.quadraticCurveTo(d*2.9,-r,d*1.1,r*3.1);
        c.quadraticCurveTo(d*.71,r*.7,0,-1.84*r);c.fillStyle=col+(j?'33':'83');c.fill();
      }
      c.restore();
    }
    anchor(prop,tx,ty,size,.57,.32,side,angle);
    if(delayed&&throwing<.12)glow(tx,ty,r*.93,'#ffbd4b',.51);
    return {x:tx,y:ty,r};
  }
  function hammer(p){
    const {side,focus,x,y,u,w,h,reach,wind,throwing,other,drift,open}=p;
    const slam=focus&&p.a.tech==='brace';
    const tx=mix(sidePoint(focus,w,x+side*Math.min(w*.321,u*(.333+open*.129+reach*.17+drift))),w*.5+side*Math.min(w*.09,u*.082),throwing);
    const ty=mix(y+u*(.061+.118*other+.205*open+drift-wind*(slam?.204:.106)-reach*.118),h*.402,throwing);
    const size=Math.min(u*.25,w*.383)*(1+.89*throwing-.21*other-.17*open);
    const angle=side*(.23+wind*(slam?-.57:.31)+reach*.91+open*.77-throwing*1.31);
    const r=size*.384;
    if(focus){
      glow(tx,ty,size*.86,p.hue,.65);
      if(slam){
        c.save();c.translate(tx,ty);c.scale(1,.34);
        const k=settings.reduced?.3:(p.t*1.8)%1;
        circle(0,0,r*(.99+k*.76),boss.color,2.7);
        circle(0,0,r*(1.25+k*.92),boss.color+'7e',1.4);
        c.restore();
      }
    }
    anchor(prop,tx,ty,size,.5,.189,side,angle);
    return {x:tx,y:ty,r};
  }
  function tentacle(p){
    const {side,focus,x,y,u,w,h,reach,wind,throwing,other,drift,open,a}=p;
    const trapped=p.active&&a.tech==='snare';
    const yank=lastTap?clamp(1-(p.t-lastTap.at)/.22)**2:0;
    const wrap=trapped?smooth(p.progress*4):0;
    const extend=trapped?0:throwing;
    const tx=mix(sidePoint(p.active&&!trapped,w,x+side*Math.min(w*(.309-.079*wrap),u*(.295+drift*2+open*.14+reach*.15+wind*.04-.092*wrap))),w*.5+side*Math.min(w*.134,u*.106),extend)+side*yank*u*.064;
    const ty=mix(y+u*(.047+other*.06+open*.15+drift*1.8-wind*.078+wrap*.097-reach*.144),h*.395,extend);
    const size=Math.min(u*.415,w*.57)*(1+.8*extend+.34*wrap-.25*open);
    const angle=side*(-.22+drift*4+reach*.93+open*.72+wind*.29-extend*.96-.5*wrap);
    if(focus)glow(tx,ty,size*.56,p.hue,.41);
    if(trapped){
      // Each accepted punch uncoils a strand. The rings still give the
      // exact count if the lower coils leave the phone's field of view.
      for(let i=side===1?0:1;i<a.need-a.taps;i+=2){
        const root=w*.5+side*(w*.46);
        const len=Math.min(u*.36,w*.6)*wrap;
        anchor(prop,root,h*(.93-i*.044),len,.5,.91,side,side*(-.55-.21*i),.94);
      }
    }
    anchor(prop,tx,ty,size,.405,.186,side,angle);
    return {x:tx,y:ty,r:Math.min(u*.126,w*.155)*(1+.49*extend)};
  }
  function familiar(p){
    const {side,focus,x,y,u,w,h,reach,wind,throwing,other,drift,open,a,t}=p;
    const fake=p.active&&a.tech==='phantom';
    const fly=fake?smooth(p.progress):throwing;
    const wander=settings.reduced?0:Math.sin(5.12*t+side);
    const tx=mix(sidePoint(p.active&&!fake,w,x+side*Math.min(w*.314,u*(.331+drift*3+reach*.17+open*.143))),w*.5+side*Math.min(w*.139,u*(fake?.152:.096)),fly);
    const ty=mix(y+u*(.073+other*.083-wind*.106+open*.19+drift*1.5),h*.378,fly)+wander*.028*u;
    const size=Math.min(u*.241,w*.362)*(1+.74*fly-.29*open);
    const angle=side*(.16+wander*.13+reach*.91);
    if(focus||fake)glow(tx,ty,size*.9,p.hue,.48);
    const alpha=fake?.78:1;
    if(ready(prop)){
      // Rotate each wing about the thorax. The outer tips travel a longer
      // path than the rigid body at the center of the sprite.
      const flap=settings.reduced?0:.62*Math.sin(t*11+side);
      c.save();c.translate(tx,ty);c.rotate(angle);c.globalAlpha*=alpha;
      const width=prop.naturalWidth,half=size*.5;
      for(const dir of [-1,1]){
        c.save();c.scale(Math.cos(flap),1);
        c.transform(1,.08*dir*Math.sin(flap),0,1,0,0);
        const start=dir===1?0:-half;
        c.drawImage(prop,dir===1?width/2:0,0,width/2,prop.naturalHeight,
          start,-size*.86,half,size*prop.naturalHeight/width);
        c.restore();
      }
      c.restore();
    }
    if(fake&&!settings.reduced){
      for(let i=0;i<3;i++){
        const angle=t*1.71+i*2.09;
        anchor(prop,tx+size*.58*Math.sin(angle),ty+size*.44*Math.cos(angle),size*.23,.5,.5,side,angle,.75);
      }
    }
    return {x:tx,y:ty,r:size*.44};
  }
  function star(p){
    const {side,focus,x,y,u,w,h,reach,wind,throwing,other,drift,open,t,a}=p;
    const firing=focus&&a.tech==='sun';
    const tx=mix(sidePoint(focus,w,x+side*Math.min(w*.296,u*(.317+drift*3+reach*.18+open*.17))),w*.5+side*Math.min(w*.121,u*.085),throwing);
    const ty=mix(y+u*(.064+other*.064-wind*.087+open*.2+drift*2.7),h*.382,throwing);
    const size=Math.min(u*.188,w*.29)*(1+1.09*throwing+.68*wind-.47*other-.4*open);
    const angle=settings.reduced?.4:side*t*(firing?2.55:1.11);
    const r=size*.47;
    if(firing||focus){
      glow(tx,ty,size,p.hue,.55);
      c.save();c.translate(tx,ty);c.rotate(-angle);
      for(let i=0;i<6;i++){
        const angle=i*PI/3;
        circle(0,0,size*.57,p.hue,2,angle+.16,angle+.96);
        if(!settings.reduced)circle(0,0,size*.65,'#ffcd8988',2,angle+.11,angle+.37);
      }
      c.restore();
    }
    anchor(prop,tx,ty,size,.5,.5,side,angle);
    return {x:tx,y:ty,r};
  }
  const arms={byak:blade,bron:hammer,mora:tentacle,mira:familiar,karon:star};
  function incoming(q,side,t,hue){
    const {a,active,w,h}=q;
    const focus=active&&a.side===side;
    const after=hit&&hit.side===side?(t-hit.at)/.4:2;
    const reach=clamp(1-after)**2;
    const flight=focus?q.launch:after<1?1-smooth(after*(hit.dodged?1.27:2.4)):0;
    const drift=settings.reduced?0:.009*Math.sin(t*2.66+side);
    const target=arms[boss.key]({...q,t,side,hue,drift,reach,focus,progress:q.p,other:Number(active&&!focus),
      open:Number(q.open),wind:focus?q.pull:0,throwing:flight});
    // A narrow portrait display must still show the entire timing ring.
    target.r=Math.min(target.r,w*.178,h*.178);
    return target;
  }
  function sign(s,q,target,t){
    const a=s.attack;
    if(!q.active||!target||!['snare','brace','phantom'].includes(a.tech))return false;
    const {w,h,u}=q;
    const x=w/2,y=h*(a.tech==='brace'?.423:.404);
    const r=Math.min(w*.109,h*.083,u*.134);
    const col=a.failed?'#ff6968':huntCore.colors[a.tech];
    const p=a.tech==='brace'?clamp(huntCore.hold(s)/huntCore.braceTime):1;
    c.save();c.translate(x,y);
    c.lineCap='round';c.lineJoin='round';
    circle(0,0,r,'#060c20be');
    circle(0,0,r,'#051024ed',7);
    circle(0,0,r,col,2);
    circle(0,0,r*1.08,'#031628ed',6);
    circle(0,0,r*1.08,col,4,-PI/2,-PI/2+TAU*s.left/s.span);
    if(a.tech==='brace'){
      const bright=p===1?'#ffffff':col;
      c.save();c.scale(r/100,r/100);
      c.strokeStyle=bright;c.lineWidth=6;c.stroke(shield);c.clip(shield);
      c.fillStyle=p===1?'#3ae4cd':'#58adff';
      c.fillRect(-64,68-136*p,128,136*p);
      if(p===1){line(-27,0,-6,21,'#0b3450',10);line(-6,21,31,-24,'#0b3450',10);}
      c.restore();
      if(p===1)ringAccent(0,0,r*.95,'#bafff4',0);
    }else if(a.tech==='snare'){
      c.save();c.scale(r*.042,r*.042);c.translate(-12,-12);
      c.fillStyle='#093932';c.fill(fist);c.strokeStyle='#e2fff4';c.lineWidth=1.84;c.stroke(fist);c.restore();
      for(let i=0;i<a.need;i++){
        const angle=-PI/2+i*TAU/a.need;
        const cx=r*1.09*Math.cos(angle),cy=r*1.09*Math.sin(angle);
        circle(cx,cy,r*.194,'#08241e');circle(cx,cy,r*.147,i<a.taps?'#2f6764':'#91ffd1');
        if(i<a.taps)line(cx-r*.055,cy,cx+r*.055,cy,'#001c16',2);
      }
    }else{
      const d=r*.405;
      for(const dir of [-1,1]){
        line(-d,-d*dir,d,d*dir,'#350926',r*.265);
        line(-d,-d*dir,d,d*dir,col,r*.162);
      }
    }
    c.restore();return true;
  }
  function after(q,t){
    if(!burst)return;
    const {x,y,u,w,h}=q;
    const {tech,side}=burst;
    const p=clamp((t-burst.at)/(tech==='sun'?.44:.36));
    if(p>=1||settings.reduced)return;
    const k=ease(p),col=huntCore.colors[tech];
    const z=Math.min(h,w);
    c.save();c.globalAlpha=(1-p*p)*(settings.dim?.37:.88);
    if(tech==='sun'){
      const tx=mix(w*.5+side*z*.11,x,smooth(p*1.6)),ty=mix(h*.39,y,smooth(p*1.6));
      const r=z*(.034+.13*(1-k));
      glow(tx,ty,2*r,'#ff8533',.85);anchor(prop,tx,ty,r*2,.5,.5,side,-side*t*6);
      if(p>.4)circle(x,y,z*.254*(p-.4),'#ffdc85',4);
    }else if(tech==='phantom'){
      for(let i=0;i<10;i++){
        const a=i*2.4+side*.22*k;
        const d=z*(.13+.27*k)*(.72+seed(i)*.5);
        anchor(prop,x+d*Math.cos(a),y+d*Math.sin(a),z*.063,.5,.5,1,a+t,.69);
      }
    }else if(tech==='brace'){
      c.translate(w*.5,h*.417);c.scale(1,.33);
      for(let j=0;j<3;j++)circle(0,0,z*(.13+.37*k+j*.044),col,3);
    }else{
      const tx=w*.5+side*Math.min(w*.1,u*.079),ty=h*.42;
      for(let i=0;i<12;i++){
        const a=seed(i+81)*TAU;
        const d=z*(.026+(.098+seed(i)*.202)*k);
        const dx=Math.cos(a)*d,dy=Math.sin(a)*d;
        line(tx+dx*.71,ty+dy*.71,tx+dx,ty+dy,col,z*.0032);
      }
    }
    c.restore();
  }
  // Apertures open on the same tick as the new form. Their geometry echoes
  // the incoming move, but disappears before the first actionable warning.
  function awaken(s,q){
    if(s.flow!=='transform')return;
    const {x,y,w,h,u,roll}=q,p=1-s.left/s.span;
    const {key,color,rage}=boss,eye=rigs[key][3]*u;
    const peak=smooth(p/.28)*(1-smooth((p-.38)/.44));
    const night=settings.dim?.44:1;
    if(peak<=0)return;
    const z=Math.min(w,h),start=smooth((p-.035)/.235),open=smooth((p-.346)/.369);
    const closed=start*(1-open),col=p>.341?rage:color;
    c.save();c.translate(x+.043*u*roll,y-.043*u);c.rotate(roll);
    if(!settings.reduced&&closed>0){
      const r=Math.max(z*.14,eye*1.94)+Math.hypot(w,h)*.71*(1-closed);
      const opening=new Path2D();
      if(key==='byak'){
        // Two opposed cuts run through the eyes.
        for(let i=0;i<12;i++){
          const a=TAU*i/12;
          const dx=Math.cos(a),dy=Math.sin(a);
          const reach=i%6===1||i%6===5?7:1;
          opening.lineTo(dx*r*1.81*reach,dy*r*.58*reach);
        }
        opening.closePath();
      }else if(key==='mira'){
        // Mirror both wings and keep the bridge over the two eyes clear.
        opening.moveTo(0,-r*.51);
        opening.bezierCurveTo(r*2.4,-r*2.02,r*2.75,-r*.82,r*1.39,0);
        opening.bezierCurveTo(r*2.03,r*.89,r*1.08,r*1.22,0,r*.51);
        opening.bezierCurveTo(-r*1.08,r*1.22,-r*2.03,r*.89,-r*1.39,0);
        opening.bezierCurveTo(-r*2.75,-r*.82,-r*2.4,-r*2.02,0,-r*.51);
        opening.closePath();
      }else if(key==='mora'){
        for(let i=0;i<96;i++){
          const a=TAU*i/96,swirl=r*(1.035+.127*Math.sin(6*a-p*14));
          opening.lineTo(swirl*1.62*Math.cos(a),swirl*.94*Math.sin(a));
        }
        opening.closePath();
      }else opening.arc(0,0,r,0,TAU);
      const shade=new Path2D(opening);
      shade.rect(-w*2,-h*2,w*4,h*4);
      c.save();c.globalAlpha=peak;
      c.fillStyle='#020916e8';c.fill(shade,'evenodd');
      c.strokeStyle=col+'63';c.lineWidth=z*.016;c.stroke(opening);
      c.strokeStyle=color;c.lineWidth=z*.0048;c.stroke(opening);
      c.strokeStyle='#fffee6';c.lineWidth=z*.0018;c.stroke(opening);
      if(key==='byak'){
        const slope=.185,span=w*1.25;
        for(const d of [-1,1]){
          c.save();c.rotate(d*slope);
          const yy=r*(d*.88-.24);
          line(-span,yy,span,yy,col+'46',z*.007);
          line(-span,yy+d*z*.025,span,yy+d*z*.025,color,z*.002);
          c.restore();
        }
      }else if(key==='bron'){
        for(let i=0;i<5;i++){
          const a=(p*2.7+i*.2)%1;
          const rr=r+z*(.02+a*.41);
          c.globalAlpha=peak*(1-a);
          circle(0,0,rr,col,z*(.014-.011*a));
          circle(0,0,rr+z*.013,'#fff4b8',z*.002);
        }
      }else if(key==='karon'){
        c.rotate(p*.96);
        for(let i=0;i<40;i++){
          c.rotate(TAU/40);
          const length=z*(.056+seed(i)*.19)*(.82+.18*Math.sin(i+p*10));
          c.beginPath();c.moveTo(-r*.06,-r);c.quadraticCurveTo(0,-r-length*.77,r*.38,-r-length);
          c.lineTo(r*.048,-r);c.closePath();
          c.fillStyle=i%3?'#ca3a0bdd':'#ff9823ed';c.fill();
          line(0,-r,r*.103,-r-length*.58,'#ffed80',z*.002);
        }
        circle(0,0,r,'#ffdf87',z*.006);
      }else for(let i=0;i<32;i++){
        const a=TAU*seed(i+86)+p*1.55;
        const d=r*(1.4+seed(i+142)*2.13);
        const px=Math.cos(a)*d*1.41,py=Math.sin(a)*d;
        if(key==='mira')anchor(prop,px,py,z*(.035+seed(i)*.126),.5,.5,1,a-.8);
        else{
          circle(px,py,z*(.01+seed(i)*.034),col+'cb',z*.003);
          circle(px-z*.005,py-z*.005,z*.005,'#e3fff9');
        }
      }
      c.restore();
    }
    for(const d of [-1,1]){
      const light=night*peak*(settings.reduced?.28:smooth((p-.245)/.103));
      glow(eye*d,0,z*.346,color,light*.8,.038);
      glow(eye*d,0,z*.095,col,light*.93,.43);
    }
    c.restore();
  }
  return {reset,event,portrait,back,incoming,sign,after,awaken};
}
