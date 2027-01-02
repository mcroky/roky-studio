'use strict';
// Translucent lighting, projected motion trails, the mask surface and hero
// cut-ins. Every moving cue uses the combat state, never a CSS timer.
function createEclipseFX({c,settings,load,ready,glow,circle,line,anchor,ringAccent,clamp,ease,smooth,seed}){
  const PI=Math.PI,TAU=2*PI;
  const hues={dodge:'#ff4b61',clash:'#ca73ff',parry:'#50ffe3'};
  const hue=a=>hues[a.jammed?'parry':a.tech]||huntCore.colors[a.tech];
  const cache=new WeakMap();
  const fist=new Path2D(nexusFistPath);
  function enchant(img){
    if(!ready(img))return img;
    if(cache.has(img))return cache.get(img);
    const layer=document.createElement('canvas');
    layer.width=img.naturalWidth;layer.height=img.naturalHeight;
    const b=layer.getContext('2d');
    b.drawImage(img,0,0);
    // Keep the same bright metal and deep shadows as the split portrait.
    b.globalCompositeOperation='overlay';
    const rim=b.createLinearGradient(0,0,layer.width,layer.height*.73);
    rim.addColorStop(0,'#81b5ffdf');rim.addColorStop(.36,'#4823c2a8');
    rim.addColorStop(.69,'#3b1b917d');rim.addColorStop(1,'#9662ff88');
    b.fillStyle=rim;b.fillRect(0,0,layer.width,layer.height);
    b.globalCompositeOperation='destination-in';b.drawImage(img,0,0);
    cache.set(img,layer);return layer;
  }
  function preview(q,img){
    const {x,y,u,roll}=q;
    c.save();c.translate(x,y);c.rotate(roll);
    // The fracture starts behind the cap and follows the vertical mask seam.
    const seam=[[.12,-.33],[.01,-.197],[.032,-.17],[-.003,-.098],[.003,-.051],[-.005,-.025],[.008,.008],[-.011,.049],[.005,.068],[-.034,.143],[-.019,.162],[-.11,.32],[-.077,.36],[-.244,.67]];
    function trace(){
      c.beginPath();for(const [a,b] of seam)c.lineTo(a*u,b*u);
    }
    c.save();trace();c.lineTo(u,.67*u);c.lineTo(u,-.33*u);c.closePath();c.clip();
    glow(u*.156,0,u*.476,'#8229ec',.68);
    anchor(img,0,0,u*.747,.501,.276);
    glow(.05*u,-.043*u,u*.103,'#34dfff',.7,.23);
    c.restore();trace();c.lineJoin='round';
    const g=c.createLinearGradient(0,-.3*u,0,.59*u);
    g.addColorStop(0,'#dbb3ff00');g.addColorStop(.27,'#e7bfff');g.addColorStop(.42,'#fff');
    g.addColorStop(.75,'#bf61ff9d');g.addColorStop(1,'#bf67ff00');
    c.strokeStyle=g;c.lineWidth=Math.max(1,u*.003);c.stroke();
    c.globalAlpha=.24;c.lineWidth=u*.013;c.stroke();
    c.restore();
  }
  function back(s,q,t,hot){
    if(!hot)return;
    const {x,y,u}=q;
    c.save();c.globalAlpha=hot;
    c.translate(x,y);
    const r=.31*u;
    if(s.flow==='transform'&&!settings.dim)glow(0,0,r*1.55,'#9536ff',.55*(1-hot));
    circle(0,0,r,'#0a0419c9');
    circle(0,0,r,'#bb80ff',u*.005);
    circle(0,0,r*1.025,'#ede0ff',u*.0016);
    c.rotate(settings.reduced?.3:t*.2);
    for(let i=0;i<24;i++){
      c.rotate(TAU/24);
      const length=(.01+seed(i)*.09)*u;
      const k=settings.reduced?.5:.6+.4*Math.sin(t*3+seed(i)*10);
      line(0,-r*1.03,0,-r*1.03-length*k,i%2?'#cb93ffc4':'#60d7fc96',i%2?2:1);
    }
    c.restore();
  }
  function mask(s,q,t){
    const {x,y,u,roll}=q;
    const burst=['shatter','barrage','smash','settle'].includes(s.flow);
    const count=burst?10:Math.floor(s.eclipse.cracks/10);
    if(!count)return;
    const tint=s.phase===2?'#7ff7ff':'#ffbf56';
    c.save();c.translate(x,y);c.rotate(roll);
    for(let i=0;i<count;i++){
      const a=(i*2.39996+.34),dx=Math.sin(a)*.084*u,dy=Math.cos(a)*.085*u;
      const start=seed(i+1)*.48;
      c.beginPath();c.moveTo(dx*start,dy*start);
      for(let j=1;j<=4;j++){
        const k=start+(1-start)*j/4,d=(seed(i*7+j)-.5)*.019*u;
        c.lineTo(dx*k+d,dy*k);
      }
      c.lineJoin='round';c.lineWidth=Math.max(2,.005*u);c.strokeStyle='#16091be0';c.stroke();
      c.lineWidth=Math.max(1,.0019*u);c.strokeStyle=tint;c.stroke();
    }
    glow(0,0,u*.12,tint,count*.026*(settings.dim?.44:1));
    if(burst){
      // Once the outer shell has split the player sees through to the
      // eclipse underneath. Each accepted strike exposes a larger area.
      const split=s.flow==='shatter'?smooth((s.span-s.left-.125)/.196):
        s.flow==='settle'?smooth(s.left/s.span):1;
      const heat=clamp(s.eclipse.chain/14);
      const now=s.flow==='smash'&&s.hitCue;
      if(split>0){
        const size=u*(.044+heat*.022)*split;
        const edge=now?'#ffd74a':s.phase===2?'#70efff':'#b786ff';
        const tear=new Path2D();
        for(let i=0;i<26;i++){
          const a=i*TAU/26,r=size*(i%2?1.1+seed(i)*.34:.71+seed(i)*.19);
          tear.lineTo(Math.cos(a)*r*.76,Math.sin(a)*r);
        }
        tear.closePath();
        c.save();c.clip(tear);
        c.fillStyle='#080516';c.fillRect(-size*2,-size*2,size*4,size*4);
        const spin=settings.reduced?0:t*(1.7+heat);
        c.rotate(spin);
        for(let j=0;j<17;j++){
          const a=j*TAU/17,r=size*(.42+seed(j)*.72);
          line(Math.cos(a)*r,Math.sin(a)*r,0,0,j%3?edge+'9a':'#fff3d8',u*(.0016+.001*seed(j)));
        }
        glow(0,0,size*.84,edge,settings.dim?.34:.9);
        circle(0,0,size*.41,'#10061b');
        circle(0,0,size*.41,edge,u*.0036);
        circle(0,0,size*.397,'#fffbe3',u*.0017);
        c.restore();
        c.strokeStyle='#190c20';c.lineWidth=u*.005;c.stroke(tear);
        c.strokeStyle=tint;c.lineWidth=u*.0018;c.stroke(tear);
        glow(0,0,size*1.6,edge,settings.dim?.11:.29,.13);
      }
    }
    c.restore();
  }
  function sight(s,q,target,t){
    const {x,y,u,w,h}=q;
    if(q.active&&target){
      const a=s.attack,r=target.r*.78;
      if(a.tech==='parry'||a.guarded||a.jammed||s.hunt&&huntCore.isSpecial(a))return;
      const col=hue(a);
      const live=parryCore.inWindow(s),on=live&&(!a.failed&&!s.held);
      c.save();c.translate(target.x,target.y);
      c.lineCap='round';c.lineJoin='round';
      function mark(){
        c.strokeStyle='#090618d9';c.lineWidth=Math.max(6,r*.162);c.stroke();
        c.strokeStyle=on?'#fff':col;c.lineWidth=Math.max(3,r*.097);c.stroke();
      }
      if(a.tech==='dodge'){
        c.scale(-a.side,1);
        for(let i=0;i<2;i++){
          const v=(i*.47-.38)*r;
          c.beginPath();c.moveTo(v-r*.13,-r*.39);c.lineTo(v+r*.24,0);c.lineTo(v-r*.13,r*.39);mark();
        }
      }else{
        c.scale(r*.063,r*.063);c.translate(-12,-12);
        c.fillStyle='#241331ac';c.fill(fist);
        c.strokeStyle='#1d0b2e';c.lineWidth=3.5;c.stroke(fist);
        c.strokeStyle=on?'#fff':'#e7baff';c.lineWidth=1.75;c.stroke(fist);
      }
      c.restore();
    }
    if(s.flow==='smash'||s.flow==='barrage'){
      const aim=s.flow==='smash',r=Math.min(u*.132,w*.19);
      const k=aim?s.left/s.span:0;
      const tint=!aim||s.hitCue?'#ffce54':'#d3edff';
      circle(x,y,r,'#060516c9',8);
      ringAccent(x,y,r,tint,settings.reduced?0:t*(aim?.55:2));
      if(aim){
        const t0=[.64,.53,.43][s.difficulty]/s.span;
        const size=r*(1+clamp((k-t0)/(1-t0))*1.55);
        circle(x,y,size,'#040718e0',7);circle(x,y,size,tint,4);
        if(s.hitCue){
          glow(x,y,r*1.58,'#ffb325',settings.dim?.26:.64);
          ringAccent(x,y,r*.83,'#fff1bc',PI*.25);
        }
      }
      if(!settings.reduced&&!settings.dim&&!aim){
        c.save();c.globalCompositeOperation='lighter';
        for(let i=0;i<32;i++){
          const a=TAU*seed(i+1),b=(.18+seed(i+11)*.39+((t*2.1+i*.364)%1)*.21)*h;
          line(x+Math.sin(a)*b,y+Math.cos(a)*b,x+Math.sin(a)*b*1.4,y+Math.cos(a)*b*1.4,'#ffd78263',i%3===0?2.6:1);
        }
        c.restore();
      }
    }
  }
  const techniques=createHeroCinema({c,settings,load,ready,glow,circle,line,anchor,clamp,ease,smooth,seed});
  function front(s,q,t,{artBurst,slip,slipTime}){
    const {w,h}=q;
    if(s.flow==='cast'&&!s.outcome)techniques.panel(s,q);
    techniques.contact(s,q,t,artBurst);
    if(slipTime<1&&slip.full&&!settings.reduced){
      const side=-slip.side;
      c.save();c.translate(w/2,0);c.scale(side,1);
      c.globalAlpha=(1-slipTime)*(settings.dim?.32:.88);
      for(let i=0;i<17;i++){
        const d=seed(i+1)*.26*w,height=h*(.19+seed(i+75)*.47);
        line(d,height,w*.6,height+h*(.5-i%3*.5)*.2,i%2?'#ff7882':'#ffe7dc',i%4?1:3);
      }
      c.restore();
    }
  }
  return {hue,preview,enchant,back,mask,sight,front};
}
