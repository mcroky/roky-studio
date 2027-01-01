'use strict';
// Projected relics share the camera with the two articulated arms. Their
// physical contacts, trails and union volleys are sampled from simulation time.
function createRelicFX({c,settings,load,ready,glow,circle,line,anchor,clamp,ease,smooth,seed}){
  const pi=Math.PI,tau=pi*2,cos=Math.cos,sin=Math.sin;
  const images=heroCore.weapons.map((v,i)=>load('relic-'+i));
  const tint=i=>parryCore.heroes[i].color;
  const radius=q=>Math.min(q.h,q.w*1.15);
  const eyes=[[.642,.222],[.729,.225],[.672,.181],[.503,.218],[.315,.338],[.485,.178]];
  let chain=null,events=[];
  function reset(){chain=null;events=[];}
  function event(e,at){
    if(e.type==='link')chain={at,plan:heroCore.unions[e.combo.key],team:e.team,full:e.enhanced,charged:e.charged};
    if(e.type==='relicHit'&&e.kind!=='union'||e.type==='artHit'&&e.branch){
      events.push({e,at});
      if(events.length>10)events.shift();
    }
  }
  function item(id,x,y,size,rot=0,sign=1,amount=1){
    if(amount<=.004||size<1)return;
    const a=clamp(amount);
    glow(x,y,size*.84,tint(id),a*(settings.dim?.17:.4));
    anchor(images[id],x,y,size,id===0?.557:.5,.5,sign,rot,a);
  }
  function slash(x,y,r,angle,spread,hue,thick){
    c.save();c.translate(x,y);c.rotate(angle);
    c.beginPath();c.arc(0,0,r,-spread,spread);
    c.quadraticCurveTo(r*(2-cos(spread))-thick*1.5,0,r*cos(spread),-r*sin(spread));
    c.closePath();c.fillStyle=hue+'92';c.fill();
    circle(0,0,r,hue,thick*.21,-spread,spread);
    circle(0,0,r,'#fffbe4',Math.max(1,thick*.075),-spread*.86,spread*.78);c.restore();
  }
  function electric(x,y,u,v,z,n){
    let a=x,b=y;
    for(let i=1;i<=8;i++){
      const amt=sin(pi*i/8)*z*.026;
      const dx=x+(u-x)*i/8+amt*(seed(i+n)-.5),dy=y+(v-y)*i/8+amt*(seed(i+n+19)-.5);
      line(a,b,dx,dy,'#0595fc99',z*.011);line(a,b,dx,dy,'#d5ffff',z*.003);
      a=dx;b=dy;
    }
  }
  function stem(x,y,a,b,u,v,z,k){
    const curve=t=>[(1-t)**2*x+2*(1-t)*t*a+t*t*u,(1-t)**2*y+2*(1-t)*t*b+t*t*v];
    const [fx,fy]=curve(k);
    c.save();c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(a-x)*k,y+(b-y)*k,fx,fy);
    for(const [weight,col] of [[.019,'#132d23'],[.013,'#60ab3e'],[.004,'#cdf98e']]){
      c.strokeStyle=col;c.lineWidth=z*weight;c.stroke();
    }
    for(let i=1;i<9;i++){
      const t=i*.102;
      if(t>k)break;
      const [mx,my]=curve(t),[ex,ey]=curve(t+.02);
      const l=z*(.027+.022*seed(i))*clamp((k-t)*9);
      c.save();c.translate(mx,my);c.rotate(Math.atan2(ey-my,ex-mx)+(i%2?1:-1)*.89);
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.4,-l*.5,l,0);c.quadraticCurveTo(l*.37,l*.62,0,0);
      c.fillStyle=i%2?'#41ce81':'#baee6b';c.fill();line(0,0,l,0,'#ecffac',1);c.restore();
    }
    c.restore();
  }
  function clockFace(x,y,r,angle,sector=false){
    const col='#ffce67';
    c.save();c.translate(x,y);
    circle(0,0,r,col+'ae',r*.023);circle(0,0,r*.82,col+'79',1.7);
    for(let i=0;i<48;i++){
      const a=tau*i/48,d=i%4?.925:.83;
      line(r*d*cos(a),r*d*sin(a),r*cos(a),r*sin(a),i%4?col:'#ffefcf',i%4?1.1:r*.035);
    }
    if(sector){
      const w=heroCore.weapons[2];
      circle(0,0,r,'#ffcc40',r*.108,tau*w.min/w.time-pi/2,tau*w.max/w.time-pi/2);
      line(0,0,r*cos(angle),r*sin(angle),'#472909',r*.078);
      line(0,0,r*cos(angle),r*sin(angle),'#fffbea',r*.041);
      circle(r*cos(angle),r*sin(angle),r*.075,'#fff8d7');
    }else circle(0,0,r*1.09,col,r*.031,angle,angle+pi*.77);
    c.restore();
  }
  // Shorter glove extension for thrown weapons. A held weapon uses the hand
  // for its grip pivot and solves the tip direction in screen space.
  function wield(m,q,t,x,y){
    const id=m.e.hero,side=m.side,z=radius(q),d=m.hit-t,hue=tint(id);
    const arc=settings.reduced?0:smooth((t-m.at)/(m.hold+m.lead+m.back*.76));
    const k=impactMotion.hand(m,t),amount=clamp(k*1.8);
    const bx=q.x+side*z*.022,by=q.y+z*.01;
    const l=(m.big?1.11:1)*(m.e.technique?1.08:1);
    c.save();c.globalAlpha*=amount;
    if(id===4||id===5){
      const trident=id===4;
      const rot=(trident?.075:(.53-arc*1.31))*side;
      const ang=Math.atan2(by-y,bx-x)-Math.atan2(-1,-side)+rot;
      const size=clamp(Math.hypot(bx-x,by-y)*.98,z*.29,z*.66);
      if(trident){
        c.save();c.translate(bx,by);c.rotate(side*.32);c.scale(1,.47);
        for(let i=0;i<3;i++)circle(0,0,z*(.082+arc*.113+i*.043),i?'#79d5ff85':'#c0fbff',z*(i?.006:.014));
        c.restore();
      }else{
        slash(x,y,size*1.04,Math.atan2(by-y,bx-x)+rot+.42*side,.62,'#ff712f',size*.11);
        glow(bx,by,z*.19,'#ff6627',.6);
      }
      anchor(images[id],x,y,size,.11,.88,-side,ang);
    }else{
      const mx=x+(bx-x)*k,my=y+(by-y)*k;
      if(id===0){
        const spin=side*(settings.reduced?.43:(t-m.at)*22);
        electric(x,y,mx,my,z,6+Math.round(d*36));
        if(!settings.reduced)for(let i=1;i<3;i++)item(0,mx+side*i*.058*z,my+i*.038*z,z*.15*l,spin-i*.6,1,.44/i);
        item(0,mx,my,z*.214*l,spin);
      }
      if(id===1){
        stem(x,y,x+side*z*.08,by-z*.33,bx,by,z,k);
        stem(x,y,bx-side*z*.36,y+z*.113,bx,by,z*.79,k);
        item(1,mx,my,z*.311*l,side*(.63-arc*1.94),side);
      }
      if(id===2){
        clockFace(mx,my,z*.168*l,arc*tau);
        item(2,mx,my,z*.235*l,side*(arc*4.6-.4));
      }
      if(id===3){
        for(const j of [-1,1]){
          const offset=.045+.22*(1-k);
          slash(bx+j*z*.265,by,z*.256,j<0?.52:-pi+.52,.85,hue,z*.04);
          item(3,bx+j*z*offset,by-j*z*.027,z*.246*l,j*(arc-.51),-j);
        }
      }
    }
    c.restore();
  }
  function prepare(s,q,t,side,x,y){
    if(s.flow!=='open'||s.outcome)return;
    const slot=s.wind?.slot??heroCore.next(s);
    if(slot<0||side!==(s.stats.punches%2?1:-1))return;
    const id=s.team[slot],z=radius(q),power=s.wind?clamp(s.wind.age/.42):0;
    const a=settings.reduced?0:t;
    const size=z*(.153+power*.071),u=x-side*z*.043,v=y-z*(.104+power*.036+.008*cos(a*4));
    item(id,u,v,size,id===0||id===2?a*2.4:sin(a*3)*.11,id===1?side:-side,.93);
    if(power>.1)circle(u,v,size*.55,'#ffe28d',1.7,a*4,a*4+pi*1.6);
  }
  function trial(s,q,t){
    const state=s.arsenal.trial,{id,side,step,down}=state;
    const z=radius(q),x=q.x,y=q.y,hue=tint(id),w=heroCore.weapons[id],timing=heroCore.clock(s);
    const p=1-s.left/s.span,k=settings.reduced?1:ease(p/.13);
    const spin=settings.reduced?0:t;
    c.save();c.globalAlpha*=k;
    if(id===0){
      for(let i=step;i<3;i++){
        const a=(i-1)*1.24-pi/2+sin(3*spin)*.13,r=z*.172;
        const u=x+r*cos(a),v=y+r*sin(a);
        electric(u,v,x,y,z,i+Math.floor(spin*17));
        item(0,u,v,z*.141,spin*8+i);
      }
    }else if(id===1){
      const bloom=down==null?.23:clamp(.22+timing.age/w.hold*.78);
      for(const j of [-1,1]){
        const u=x+z*j*.271;
        stem(u,y+z*.29,x+j*z*.4,y-z*.18,x,y,z,bloom);
        item(1,x+j*z*(.22-.153*bloom),y+z*(.08-.12*bloom),z*(.22+.12*bloom),j*(1-bloom),-j);
      }
    }else if(id===2){
      item(2,x,y,z*.263,spin*1.1);
      clockFace(x,y,z*.17,p*tau-pi/2,true);
    }else if(id===3){
      for(const j of [-1,1]){
        const lit=j===side,u=x+j*z*.215;
        const l=z*(lit?.268:.171);
        if(lit){
          circle(u,y,l*.608,'#130c26bb');
          circle(u,y,l*.608,hue,l*.024);
          glow(u,y,l,hue,.36);
        }
        item(3,u,y,l,sin(spin*4)*.09,-j,lit?1:.34);
      }
    }else if(id===4){
      const pull=ease(timing.age/.78);
      const u=x+z*(.22-pull*.124),v=y+z*(.17-pull*.12);
      for(let i=0;i<14;i++){
        const m=i/14;
        c.save();c.translate(u+z*(.31*m+.092),v+z*(.22*m+.09));c.rotate(.69);
        c.beginPath();c.ellipse(0,0,z*.018,z*(i%2?.003:.009),0,0,tau);c.strokeStyle='#aee9ff';c.lineWidth=z*.005;c.stroke();c.restore();
      }
      item(4,u,v,z*.349,-.13,-1);
      c.save();c.translate(x,y);c.scale(1,.43);circle(0,0,z*(.25-.12*pull),'#88f3ff',z*.007);c.restore();
    }else{
      const lift=down===null?0:ease(timing.age/.37);
      const u=x-z*(.21-.164*lift),v=y+z*(.09-.17*lift);
      item(5,u,v,z*.355,-lift*.82);
      if(step)slash(u,v+z*.171,z*.254,-pi/2,.74,hue,z*.044);
    }
    if(timing.ready)glow(x,y,z*.33,'#ffc551',.5,.32);
    c.restore();
  }
  // Three moving portrait mattes. Each hero's eyes use a distinct source
  // anchor. The battlefield stays visible just below the cut-in.
  function panels(q,ids,p,a){
    const {w,h}=q,z=radius(q);
    const gap=Math.max(3,z*.008);
    const width=Math.min(w*1.035,z*1.51),ww=width/3;
    const hh=Math.min(h*.252,ww*.98);
    const cy=Math.max(h*.246,hh*.5+Math.max(h*.104,55));
    const k=settings.reduced?a:smooth(p*7)*smooth((1-p)*6);
    if(k<=.004)return;
    c.save();c.globalAlpha*=k;
    c.fillStyle='#01051489';c.fillRect(0,0,w,h);
    for(let i=0;i<3;i++){
      const id=ids[i],tone=tint(id),img=load('solo-'+id);
      const start=clamp((p-i*.047)*8),slide=settings.reduced?1:ease(start);
      if(slide<=0||!ready(img))continue;
      const tx=w/2+(i-1)*ww,ty=cy+(i%2?-1:1)*(1-slide)*h*.16;
      c.save();c.globalAlpha*=slide;c.translate(tx,ty);
      const half=ww*.503,top=hh*.5,skew=hh*.174,dip=hh*.047;
      c.beginPath();c.moveTo(-half+skew,-top+dip);c.lineTo(half+skew,-top-dip);
      c.lineTo(half-skew,top-dip);c.lineTo(-half-skew,top+dip);c.closePath();
      c.save();c.clip();
      c.fillStyle='#081026';c.fillRect(-ww,-hh,ww*2,hh*2);
      const size=Math.max(ww*2.04,hh*2.53)*(settings.reduced?1:1+p*.12);
      const u=clamp(eyes[id][0],(half+skew)/size,1-(half+skew)/size);
      const v=Math.max(eyes[id][1],(top+dip)/(size*.56));
      anchor(img,0,0,size,u,v);
      const g=c.createLinearGradient(-half,0,half,0);
      g.addColorStop(0,tone+'af');g.addColorStop(.4,tone+'00');g.addColorStop(.68,tone+'00');g.addColorStop(1,tone+'70');
      c.fillStyle=g;c.fillRect(-ww,-hh,ww*2,hh*2);c.restore();
      c.strokeStyle='#05091a';c.lineWidth=gap*2;c.stroke();
      c.strokeStyle=tone;c.lineWidth=gap*.67;c.stroke();
      c.strokeStyle='#fffaf0';c.lineWidth=1;c.stroke();
      glow(0,top,ww*.48,tone,.56,.14);
      c.restore();
    }
    c.restore();
  }
  function volley(q,id,i,n,shape,p,size,x,y){
    if(p<=0||p>=1)return;
    const z=radius(q),a=i*tau/n,sign=i%2?1:-1;
    const f=settings.reduced?.55:p;
    let angle=a,drift=.26,turn=0;
    switch(shape){
      case 'spiral':angle+=f*2.8;break;
      case 'bloom':angle=-pi/2+sin(a)*1.46;turn=sin(pi*f)*.81;break;
      case 'rain':angle=-pi/2+cos(a)*.54;drift=.33;break;
      case 'bolt':angle=(sign<0?pi:0)+.06+cos(a)*.36;drift=.42;break;
      case 'clock':angle-=pi/2+f*.71;drift=.2;break;
      case 'stream':angle=a+sin(pi*f)*sign;drift=.34;break;
      case 'sun':angle=a+f*1.5;drift=.29;break;
      case 'mirror':angle=sign*(pi*.5+a*.48);turn=-f;break;
      case 'cross':angle=i%4*pi/2-.78;drift=.28;break;
      case 'storm':angle=-pi/2+sign*(f*.63+.18*i);drift=.34;break;
    }
    const r=z*drift*(1-f*1.26);
    const u=x+r*cos(angle),v=y+r*sin(angle)*.58;
    const hue=tint(id);
    const rot=id===0||id===2?f*5.56:id===3?angle-pi:angle+(id===1?.25:-.75)*pi+turn;
    c.save();c.globalAlpha*=Math.min(1,Math.min(p,1-p)*5);
    if(!settings.reduced){
      const ex=u+cos(angle)*z*.156,ey=v+sin(angle)*z*.092;
      if(id===0)electric(u,v,ex,ey,z,i);
      else if(id===1)stem(ex,ey,u,v-z*.1,u,v,z*.52,1);
      else{
        line(u,v,ex,ey,hue+'67',z*.024);
        line(u,v,ex,ey,hue+'de',z*.006);
      }
    }
    item(id,u,v,z*size*(1.18-.31*f),rot);
    c.restore();
  }
  function front(s,q,t){
    const z=radius(q),x=q.x,y=q.y;
    if(s.flow==='technique'&&!s.outcome)trial(s,q,t);
    if(chain){
      const {plan,full,charged}=chain;
      const p=(t-chain.at)/(full?.86:charged?.535:.423);
      if(p>=1||s.outcome==='win'&&t-s.time>.18)chain=null;
      else if(p>=0){
        const ids=full?plan.beats:chain.team;
        const n=ids.length;
        if(full)panels(q,chain.team,p,1);
        const cy=full?q.h*.422:y;
        const k=Math.min(1,Math.min(p,1-p)*6);
        c.save();c.globalAlpha*=k;
        if(full&&plan.shape==='clock')clockFace(x,cy,z*.153,p*tau);
        if(full&&plan.shape==='sun')glow(x,cy,z*.41,'#ff943b',.62);
        if(full&&plan.shape==='cross')for(const d of [1,-1])line(x-z*.36,cy+d*z*.086,x+z*.36,cy-d*z*.086,'#ffd8a1',z*.006);
        if(!settings.reduced)for(let j=0;j<3;j++){
          const ar=tau*j/3+p*(plan.shape==='clock'?-2:2);
          circle(x,cy,z*(full?.121:.102)*(1+sin(pi*p)*.34),tint(chain.team[j]),Math.max(1.8,z*.005),ar,ar+1.72);
        }
        for(let i=0;i<n;i++){
          const beat=full?.14+.5*i/(n-1):.096+.159*i/(n-1);
          const time=t-chain.at;
          volley(q,ids[i],i,n,plan.shape,(time-beat+.17)/.28,full?.198:charged?.161:.135,x,cy);
        }
        c.restore();
      }
    }
    for(let i=events.length-1;i>=0;i--){
      const {e,at}=events[i],large=e.type==='artHit',p=(t-at)/(large?.44:.24);
      if(p>1||p<0){events.splice(i,1);continue;}
      const id=e.hero,shapes=['storm','bloom','clock','mirror','rain','sun'];
      if(large){
        const n=[4,4,3,6,3,5][id];
        for(let j=0;j<n;j++)volley(q,id,j,n,shapes[id],p*1.11-.035*j,.229,x,y);
      }else{
        volley(q,id,e.side<0?0:1,2,id===4?'stream':'bolt',p,.208,x,y);
        if(id===0&&p<.66&&!settings.reduced)electric(x,y,x+z*.35*e.side,y-z*.24,z,Math.floor(p*12));
      }
    }
  }
  return {wield,prepare,reset,event,front};
}
