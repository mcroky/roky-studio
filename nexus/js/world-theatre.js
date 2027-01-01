'use strict';
// Projection-only effects. Attack state, clock and collision windows live in parryCore.
// All moving scenery is sampled from time, including when seeking a combat replay.
const worldTheatre=(()=>{
  const pi=Math.PI,tau=2*pi,{sin,cos}=Math;
  const hues=['#40dcff','#a6f663','#ffd479','#d39aff','#73edff','#ff642e','#ffda86'];
  const flare=['#da437a','#368539','#f58a19','#994ad9','#1673d9','#df2910','#b64d29'];
  const frac=x=>x-Math.floor(x);
  const seeds=Array.from({length:431},(_,n)=>frac(sin(n*39.26+21)*65432));
  const mod=k=>seeds[k%431];
  function poly(c,points,fill,ink,width=1){
    c.beginPath();c.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    c.closePath();
    if(fill){c.fillStyle=fill;c.fill();}
    if(ink){c.strokeStyle=ink;c.lineWidth=width;c.stroke();}
  }
  function leaf(c,x,y,a,size,col){
    const dx=cos(a)*size,dy=sin(a)*size;
    c.fillStyle=col;
    c.beginPath();c.moveTo(x-dx,y-dy);
    c.quadraticCurveTo(x-dy*.82,y+dx*.82,x+dx,y+dy);
    c.quadraticCurveTo(x+dy*.82,y-dx*.82,x-dx,y-dy);c.fill();
  }
  function weather(c,id,w,h,t,{cinema=false,still=false,hot=0,density=1,pulse=0}={}){
    const u=Math.min(w,h),sw=u/500;
    const n=(cinema?62:42)*(.42+.58*density)*(still?.6:1);
    c.save();
    if(id===0){
      for(let j=0;j<3;j++){
        c.beginPath();c.lineWidth=.75+j*.47;c.strokeStyle=['#4ec7ff80','#bbeaff80','#ffbada75'][j];
        for(let i=j;i<n*2;i+=3){
          const d=mod(i),y=frac(mod(i+50)+t*(.7+d*.8))*(h+44),x=frac(mod(i+112)-y*.17/w)*(w+22);
          c.moveTo(x,y);c.lineTo(x+3*d+1,y-20*d-5);
        }
        c.stroke();
      }
    }else if(id===1){
      for(let i=0;i<n*.61;i++){
        const d=mod(i),p=t*(.4+d*.4),x=w*frac(mod(i+77)+p*.061+sin(i+p)*.05);
        const y=h*frac(mod(i+55)-p*.15-.033*cos(p*4+i));
        leaf(c,x,y,cos(i+p*3)+p*1.3,sw*(2+d*7),i%3===0?'#fff18fd1':i%3===1?'#85d658ac':'#d9ff9988');
      }
    }else if(id===2){
      for(let i=0;i<n*2;i++){
        const d=mod(i),y=h*frac(mod(i+108)+t*.12*d),x=w*frac(mod(i+179)+t*(.08+d*.2)+sin(y/h*19)*.11);
        c.fillStyle=i%2?'#ffda86cf':'#fff3cabe';
        c.fillRect(x,y,(1.4+sin(i+t*2.7))*sw*2+1,1.4*sw);
      }
    }else if(id===3){
      for(let i=0;i<n*.48;i++){
        const a=t*.65+mod(i)*60,d=mod(i+42),y=h*frac(mod(i+63)-t*(.02+.12*d));
        const x=w*(mod(i+127)+sin(a)*.05),s=sw*(4+d*9);
        poly(c,[x,y-s,x+s*.5*cos(a),y,x-s*.42*sin(a),y+s*1.3,x-s*.6*cos(a),y+s*.37],'#b795fd61','#f7eaff91',.9);
      }
    }else if(id===4){
      for(let i=0;i<n;i++){
        const d=mod(i),y=h*(1-frac(mod(i+33)+t*(.055+.12*d)));
        const x=w*mod(i+62)+sin(i+t*1.9)*12,size=(.9+6*d*d)*sw;
        c.beginPath();c.arc(x,y,size,0,tau);c.lineWidth=.95;c.strokeStyle='#a8eff871';c.stroke();
        c.beginPath();c.arc(x,y,size*.71,3.83,5.1);c.strokeStyle='#e8feffdf';c.stroke();
      }
    }else if(id===5){
      for(let i=0;i<n*1.2;i++){
        const d=mod(i),p=frac(mod(i+211)+t*(.12+.29*d));
        const y=h*(1-p*p),x=w*mod(i+99)+sin(i*1.91+p*10)*p*35;
        c.fillStyle=i%4?'#ff6937cf':'#ffda7bdf';
        c.fillRect(x,y,1+d*sw*1.6,(1.5+hot+pulse)*sw*(1+d*2.6));
      }
    }else{
      for(let i=0;i<n*.48;i++){
        const k=mod(i+16),p=frac(mod(i)+t*(.056+k*.085)),x=mod(i+40)*w+cos(9*p+i)*.09*w;
        c.save();c.translate(x,h*p);c.rotate(3*p+i);c.fillStyle='#ffd686ba';
        const v=sw*(3+k*5);
        c.fillRect(-v,-v*.55,2*v,v*1.1);
        c.fillStyle='#31180dc9';c.fillRect(.28*v,-v*.4,.15*v,v*.8);c.restore();
      }
    }
    c.restore();
  }
  function create({c,settings,load,anchor,glow,line,circle,clamp,smooth,ready}){
    let id=-1,last=null,phaseAt=-10,freezeAt=-10,parryAt=-10;
    let finishes=new WeakMap();
    const reset=s=>{
      if(id!==s?.foe?.id)finishes=new WeakMap();
      id=s?.foe?.id??-1;last=null;phaseAt=freezeAt=parryAt=-10;
    };
    // Project the same articulated hand in the guardian's local material.
    // Bake the finish only once per pose, with a flat lighting fallback on WebKit.
    function finish(img){
      if(!ready(img)||id===2||id<0||id===6)return img;
      if(finishes.has(img))return finishes.get(img);
      const layer=document.createElement('canvas');
      layer.width=img.naturalWidth;layer.height=img.naturalHeight;
      const b=layer.getContext('2d');
      const filter=['grayscale(.74) hue-rotate(165deg) brightness(1.15)','hue-rotate(37deg) saturate(.84)','none',
        'grayscale(.47) hue-rotate(241deg) brightness(1.18)','grayscale(.44) hue-rotate(130deg)','hue-rotate(-23deg) saturate(1.26)'][id];
      const capable='filter' in b;
      if(capable)b.filter=filter;
      b.drawImage(img,0,0);
      if(capable)b.filter='none';
      b.globalCompositeOperation='source-atop';
      const shade=b.createLinearGradient(0,0,layer.width*.24,layer.height);
      const tone=hues[id];
      shade.addColorStop(0,tone+(capable?'25':'6d'));
      shade.addColorStop(.34,tone+(capable?'06':'21'));
      shade.addColorStop(.64,'#060c2841');shade.addColorStop(1,'#0107176e');
      b.fillStyle=shade;b.fillRect(0,0,layer.width,layer.height);
      finishes.set(img,layer);return layer;
    }
    const event=(e,t)=>{
      if(id<0)return;
      if(e.type==='phase')phaseAt=t;
      if(e.type==='parry')parryAt=t;
      if(e.type==='freeze')freezeAt=t;
      if(e.type==='regrow'||e.type==='feint'||e.type==='link'||e.type==='freeze'||e.type==='relay')last={type:e.type,t};
    };
    function lens(q,time){
      if(settings.reduced||id<0)return;
      const entrance=1-smooth(time/.57),phase=sin(pi*clamp((time-phaseAt-.1)/.95));
      const ease=entrance+.37*phase,u=q.u;
      q.u*=1-[.095,.075,.123,.137,.085,.048,.078][id]+ease*[.12,-.28,-.19,.21,-.25,.15,.18][id];
      q.x+=u*ease*[.45,0,.02,-.29,0,.025,0][id];
      q.y+=u*ease*[-.12,.29,-.16,0,.28,-.27,-.12][id];
      if(id===4)q.y+=sin(time*2.1)*u*.019;
      if(id===5)q.y+=sin(pi*clamp((time-.42)/.26))*u*.044;
      if(id===3&&q.a?.fake&&q.active)q.x-=q.a.side*q.pull*u*.068;
      if(id===0)q.roll-=ease*.16;
    }
    function pulse(t,when,duration){return clamp(1-(t-when)/duration);}
    function back(q,s,t,hot){
      const {w,h,u,x,y,a,active,pull}=q;
      const still=settings.reduced,density=settings.fxLevel??1;
      const frozen=active&&a?.frozen;
      const time=still?1:frozen?freezeAt:t,accent=hues[id];
      const kick=still?0:pulse(t,phaseAt,1.15),echo=still?0:pulse(t,parryAt,.56);
      const strength=active?pull:.02;
      const wave=last?pulse(t,last.t,1):0;
      const half=w*.5;
      c.save();
      c.globalAlpha=settings.dim?.62:1;
      if(id===0){
        // Dispatch lines, scanning glass and passing train lights.
        for(const sign of [-1,1]){
          const edge=half+sign*Math.min(w*.44,u*.66);
          for(let i=0;i<5;i++){
            const py=h*(.12+.113*i),v=frac(time*(.47+.091*i)+i*.43);
            line(edge,py,half,y+.055*u,hot>.5?'#ff609b96':'#4ad7ff83',1.4);
            const cx=edge*(1-v)+half*v,cy=py*(1-v)+(y+.055*u)*v;
            line(cx,cy,cx+(edge-half)*.09,cy+(py-y-.055*u)*.09,i%2?'#ff88b9':'#85f3ff',u*.004);
            glow(cx,cy,u*.035,accent,.75,.54);
          }
          // Suspended lightboxes face the road.
          c.save();c.translate(edge,h*.18);c.transform(1,-sign*.14,0,1,0,0);
          const size=Math.min(w*.105,u*.135);
          c.fillStyle='#001828bf';c.fillRect(-size*.5,0,size,size*1.52);
          c.strokeStyle='#74d8ff99';c.strokeRect(-size*.5,0,size,size*1.52);
          c.textAlign='center';c.fillStyle='#ccfbff';c.font='800 '+size*.38+'px sans-serif';
          c.fillText(sign<0?'102':'804',0,size*.6);
          c.fillStyle=hot>.2?'#ff6f93':'#6eeaff';c.font='700 '+size*.27+'px sans-serif';
          c.fillText(sign<0?'동':'호',0,size*1.04);
          c.fillRect(-size*.38,size*(1.18+.21*frac(time)),size*.76,2);c.restore();
        }
      }else if(id===1){
        // Taper from bark to tendrils. The canopy grows back on a real heal.
        const heal=last?.type==='regrow'?wave:0;
        c.lineCap='round';
        for(const sign of [-1,1])for(let i=0;i<4;i++){
          let px=half+sign*Math.min(.58*w,.81*u),py=h*(.79-i*.12);
          for(let j=1;j<=19;j++){
            const p=j/19,angle=p*9+i*1.9+sin(time+i)*.2;
            const vx=px,vy=py;
            px=half+sign*Math.min(w*.49,u*.75)*(1-p*(.54+heal*.3+hot*.12)+sin(angle)*.091);
            py=h*(.89-i*.14-p*.56)+cos(angle*.8)*u*.057;
            const thick=(1-p)*u*(.038-i*.004)+1;
            line(vx,vy,px,py,'#102519',thick+2);
            line(vx,vy-thick*.18,px,py-thick*.18,'#527337',thick*.6);
            line(vx,vy-thick*.41,px,py-thick*.41,heal?'#dfff71':'#a1b862',thick*.11);
            if(j%3===1)leaf(c,px,py,sign*(j%2?-.6:.85)+sin(time*1.9+i)*.12,u*(.029+heal*.025),j%2?'#699938':'#b8c95b');
          }
          if(heal)glow(px,py,u*.12,accent,heal);
        }
      }else if(id===2){
        // Armillary clock. The hand and the suspended grains stop together.
        const r=Math.min(u*.478,w*.469);
        c.save();c.translate(half,y);
        glow(0,0,r*1.4,'#ffa331',frozen?.84:.42);
        for(let j=0;j<3;j++){
          const d=r*(1-j*.12);
          circle(0,0,d,'#402009cc',u*.013);circle(0,0,d,'#ffcd6a',u*.004);
        }
        c.rotate(time*.17);
        for(let i=0;i<48;i++){
          c.rotate(tau/48);
          line(0,-r,0,-r*(i%4?.94:.84),i%4?'#dd9f40':'#fff0b3',i%4?1.9:u*.011);
          if(i%4===0)poly(c,[-r*.035,-r,0,-r*1.14,r*.035,-r,0,-r*.93],'#f9cb6d','#fff1ac');
        }
        c.rotate(time*1.77);
        poly(c,[0,-r*1.06,-r*.033,-r*.69,0,r*.12,r*.033,-r*.69],'#fffde1','#f3a232');
        if(frozen)for(const sign of [-1,1]){
          const y=-r*.05,x=sign*r*.79,b=r*.075;
          poly(c,[x-b,y-b*1.5,x+b,y-b*1.5,x-b,y+b*1.5,x+b,y+b*1.5],'#fff0bc','#ffd456',2);
        }
        c.restore();
      }else if(id===3){
        const broken=last?.type==='feint'?wave:0;
        for(const sign of [-1,1]){
          const radius=Math.min(w*.48,u*.64),size=radius*(.48+.22*strength);
          const px=half+sign*(radius*.85+sin(time*1.3)*u*.022);
          const py=h*.316+sin(time*1.9+sign)*.028*h;
          c.save();c.translate(px,py);c.rotate(sign*(.14+.24*broken));
          poly(c,[-size*.6,-u*.21,0,-u*.32,size*.59,-u*.15,size*.47,u*.255,0,u*.354,-size*.53,u*.19],
            '#251545a1','#e9c3ffbc',2.2);c.clip();
          anchor(load('watch-3'),0,-u*.047,u*.54,.5,.242,-sign,-q.roll,a?.fake&&active?.88:.46);
          for(let i=0;i<4;i++)line(-size,(-.1+i*.19)*u,size,(-.66+i*.19)*u,'#eebaff4c',i===2?size*.24:2);
          if(broken)for(let i=0;i<8;i++)line(0,0,cos(i*.78)*u*.34,sin(i*.78)*u*.34,'#ffdaffdf',1.5);
          c.restore();
        }
      }else if(id===4){
        for(let j=0;j<9;j++){
          const px=half+(j-4)*u*.158,offset=sin(time*.68+j)*u*.059;
          poly(c,[px,0,px+u*.043,0,px+offset+u*.04,h*.74,px+offset-u*.125,h*.74],'#82faff14');
        }
        for(let i=0;i<3;i++){
          const p=frac(time*.42+i/3);
          const py=h*(.18+.58*p);
          c.beginPath();
          for(let j=0;j<=45;j++){
            const nx=j/45,ny=py+sin(nx*16-time*2.4+i)*u*(.026+hot*.019);
            j?c.lineTo(w*nx,ny):c.moveTo(0,ny);
          }
          c.lineWidth=u*(.002+.005*strength);c.strokeStyle='#9bf4ff84';c.stroke();
        }
        // Swell one pressure front for each beat of the diving bell.
        if(active)for(let n=0;n<a.step;n++){
          c.beginPath();c.ellipse(x,y,u*(.32+.17*q.p+n*.08),u*(.232+.11*q.p+n*.075),0,0,tau);
          c.strokeStyle='#6ce9ffd5';c.lineWidth=n===2?4:2;c.stroke();
        }
      }else if(id===5){
        for(const sign of [-1,1]){
          const px=half+sign*Math.min(w*.43,u*.579);
          c.save();c.translate(px,0);c.rotate(sign*(.28+.045*sin(time*1.48)));
          for(let j=0;j<14;j++){
            c.beginPath();c.ellipse(0,u*(j*.061+frac(time*.61)*.061),u*(j%2?.008:.02),u*.039,0,0,tau);
            c.strokeStyle='#250e0b';c.lineWidth=u*.015;c.stroke();
            c.strokeStyle='#c96938';c.lineWidth=u*.005;c.stroke();
          }
          c.restore();
          for(let i=0;i<12;i++){
            const p=frac(time*.69+i*.227),d=u*.064*(.6+hot+.5*strength+.9*kick);
            const py=h*.685-Math.sin(p*pi)*u*(.19+mod(i)*.24)*(1+hot*.32);
            const center=px+sign*cos(i*3.51)*p*u*.27;
            poly(c,[center-d*.4,h*.75,center,py,center+d*.26,h*.75],i%2?'#ff651a7e':'#ff371658');
          }
          glow(px,h*.59,u*.38,'#ff4c11',.71+strength*.21);
        }
      }else{
        for(let n=0;n<6;n++){
          const sign=n<3?-1:1,bottom=half+sign*u*(.48+.22*(n%3));
          const py=h*.39,top=half+sign*u*.145;
          line(top,py,bottom,h*.81,hues[n]+'bc',3);
          const p=frac(time*(.74+.08*n)+mod(n))**2;
          glow(top*(1-p)+bottom*p,py+(h*.81-py)*p,u*.09,hues[n],.5+hot*.45,.34);
        }
      }
      if(kick||echo)glow(x,y,u*.78,accent,kick*.75+echo*.32);
      if(kick>0){
        // The same point of impact releases a different material in each world.
        const count=12+Math.floor(16*density),p=1-kick;
        for(let i=0;i<count;i++){
          const angle=tau*i/count,dx=cos(angle),dy=sin(angle);
          const r=u*(.21+(1-kick*kick)*(.22+.55*mod(i)));
          const px=x+r*dx,py=y+r*dy+u*p*p*.23,size=u*(.011+.018*mod(i+83))*kick;
          if(id===1)leaf(c,px,py,angle+4*p,size*1.6,'#e5f785');
          else if(id===3)poly(c,[px,py-size*2,px+size,py+size,px-size,py+size*.36],'#c794ff9e','#fff0ff');
          else if(id===4)circle(px,py,size,'#a4f7ffc6',1.8);
          else if(id===6)glow(px,py,size*4,hues[i%6],kick);
          else line(px,py,px-dx*size*3,py-dy*size*3,accent,size*.31);
        }
      }
      weather(c,id,w,h,time,{still,hot,density,pulse:echo});
      c.restore();
    }
    // Attack trails attach to the projected knuckles. No decoration overlaps the
    // small parry target. A counter severs the trail when the swing state exits.
    function gauntlet(q,target,t,s){
      if(id<0||!target||!q.active||s.outcome)return;
      const {x,y,r}=target,{a,u}=q,sign=a.side;
      const time=settings.reduced?1:t;
      const kind=id===6?({falcon:0,hourglass:2,mirror:3,tide:4})[a.rhythm]??6:id;
      const color=hues[kind],charge=q.pull;
      const readyWindow=s.left<=a.window;
      const d=r*1.17;
      c.save();
      c.globalAlpha*=(settings.dim?.66:1)*(readyWindow?.32:.9);
      c.translate(x,y);c.scale(sign,1);
      if(kind===0){
        for(let j=0;j<5;j++){
          const l=d*(1.14+charge*.74-.18*j),ty=d*(-.8+j*.32);
          const x0=d*(.78+sin(j*.87)*.17);
          poly(c,[x0,ty,x0+l,ty-d*(.85-j*.127),x0+d*.33,ty+.03*d],j%2?'#278be995':'#7deffff2','#b5faff80');
        }
      }else if(kind===1){
        for(let i=0;i<3;i++){
          const side=i===1?1:-1;
          c.beginPath();c.moveTo(u*.5,d*.34);
          c.bezierCurveTo(d,side*d*2.6,d*.1,side*d*.5,d*(i-1),side*d*1.12);
          c.strokeStyle='#21390b';c.lineWidth=d*.105;c.stroke();
          c.strokeStyle='#b6cc5c';c.lineWidth=d*.034;c.stroke();
          leaf(c,d*(i-1),side*d*1.1,1.6*time+i,d*.21,'#d7f68a');
        }
      }else if(kind===2){
        const v=a.frozen?1:time;
        for(let i=0;i<25;i++){
          const k=i*.29+v,r=d*(1.1+.36*mod(i));
          const px=cos(k)*r,py=sin(k)*r;
          c.fillStyle=i%2?'#ffef9c':'#fff4d3';c.fillRect(px,py,2.4,2.4);
          if(i%6===0)line(px,py,px*1.19,py*1.19,color,2);
        }
      }else if(kind===3){
        const off=a.fake?1.35:.88;
        for(let i=0;i<6;i++){
          const angle=2.3+i*.49+time*.27;
          const px=-cos(angle)*d*off,py=sin(angle)*d*off;
          poly(c,[px,py,px+d*.72,py-d*.45,px+d*.25,py+d*.08],'#b975ff8c','#f6daffca');
        }
      }else if(kind===4){
        for(let j=0;j<a.step;j++){
          c.beginPath();c.ellipse(d*(.5+.38*j),0,d*.47,d*(1.12-.08*j),-.21,4.71,7.98);
          c.strokeStyle=j===2?'#fff':'#94faffbe';c.lineWidth=2+j;c.stroke();
        }
      }else if(kind===5){
        for(let i=0;i<7;i++){
          const k=i*.41-1.23,dx=cos(k)*d,dy=sin(k)*d;
          const size=d*(.63+mod(i)*.52+.16*sin(time*5+i));
          poly(c,[dx,dy,dx+size,dy-size*.4,dx+d*.22,dy+d*.13],'#ff521daf','#ffce6ba2');
        }
      }
      c.restore();
    }
    return {reset,event,lens,back,gauntlet,finish,get active(){return id>=0;},get tint(){return hues[id];},get flare(){return flare[id];}};
  }
  return {create,weather};
})();
