'use strict';
// Each gate has its own world panorama, painted hero and projected technique.
// All effects run on combat time so a pause holds a composed frame.
function createHeroCinema({c,settings,load,ready,glow,circle,line,anchor,clamp,ease,smooth,seed}){
  const PI=Math.PI,TAU=PI*2;
  const eyes=[[.642,.222],[.729,.225],[.672,.181],[.503,.218],[.315,.338],[.485,.178]];
  const echo=load('parry-hero-strike');
  let memory;
  function bars(w,half,skew){
    c.beginPath();c.moveTo(-w,-half+skew);
    c.lineTo(w,-half-skew);c.lineTo(w,half-skew);c.lineTo(-w,half+skew);c.closePath();
  }
  function panel(s,q){
    const id=s.eclipse.cast,{w,h}=q,z=Math.min(w,h);
    const still=settings.reduced,tint=parryCore.heroes[id].color;
    const img=load('solo-'+id),world=load('world-'+id);
    const t=1-s.left/s.span,branch=s.arsenal.branch;
    const p=still?1:(branch?1:ease(t/.19))*(1-smooth((t-.78)/.22));
    if(p<=.002)return;
    const side=id===4||id===5?1:-1;
    const wide=w>h*1.07;
    const cy=h*(wide?.31:.304),skew=z*.036;
    const size=Math.max(w*1.085,h*.824);
    const extent=Math.min(h*.351,size*.389)*p;
    const edge=extent/2;
    c.save();
    c.globalAlpha=p;
    c.fillStyle='#050919c8';c.fillRect(0,0,w,h);
    c.translate(w*.5,cy);
    // A sliver of the hero's world opens on the opposite side of the face.
    bars(w*.5,edge,skew);c.save();c.clip();
    c.fillStyle='#070a19';c.fillRect(-w*.5,-h*.5,w,h);
    const pan=still?0:(.5-t)*size*.041+side*size*.106*(1-ease(t/.24));
    const scale=size*(still?1:1+.043*smooth(t));
    const extra=w*.5/scale+.023;
    const focus=clamp(eyes[id][0]+side*(wide?.086:0),extra,1-extra);
    const v0=(edge+skew+2)/(scale*.56);
    const ey=clamp(eyes[id][1],v0,1-v0);
    if(ready(img))anchor(img,pan,0,scale,focus,ey);
    const wash=c.createLinearGradient(-w*.5,0,w*.5,0);
    wash.addColorStop(0,tint+'85');wash.addColorStop(.25,tint+'00');
    wash.addColorStop(.72,tint+'00');wash.addColorStop(1,tint+'75');
    c.fillStyle=wash;c.fillRect(-w*.5,-h*.5,w,h);
    if(wide&&ready(world)){
      const cut=w*(.329+.061*(1-p));
      c.save();c.scale(side,1);
      c.beginPath();c.moveTo(cut+z*.059,-h*.3);c.lineTo(cut-z*.059,h*.3);
      c.lineTo(w*.58,h*.3);c.lineTo(w*.58,-h*.3);c.closePath();
      c.save();c.clip();
      anchor(world,w*.43,0,h*.69,.51,.5,side);
      c.fillStyle='#02061a84';c.fillRect(0,-h*.5,w,h);c.restore();
      c.strokeStyle='#091125';c.lineWidth=15;c.stroke();c.strokeStyle=tint;c.lineWidth=4;c.stroke();
      c.restore();
    }
    if(branch){
      const x=side*(wide?.357:.315)*w,swing=still?0:(1-t)*side;
      glow(x,0,z*.36,tint,.89);
      anchor(load('relic-'+id),x,0,z*(wide?.298:.32),.5,.5,side,
        swing*(id===0||id===2?3.3:.37));
    }
    // Light strips recede toward the trailing edge, away from the eyes.
    if(!still){
      for(let i=0;i<26;i++){
        const x=((seed(76+i)+side*.92*t+1)%1-.5)*w;
        const y=(seed(i+33)-.5)*extent*1.33;
        if(Math.abs(x)<size*.225&&Math.abs(y)<extent*.374)continue;
        line(x,y,x+side*.16*w,y-h*.035,tint+'cb',.74+i%3);
      }
    }
    c.restore();
    for(const sign of [-1,1]){
      const r=sign*edge;
      line(-w*.5,r+skew,w*.5,r-skew,'#03081c',z*.016);
      line(-w*.5,r+skew,w*.5,r-skew,tint,z*.007);
      line(-w*.5,r+skew,w*.5,r-skew,'#fffcec',1);
      const d=sign*(wide?.28:.34)*w;
      c.save();c.translate(d,r-skew*d*2/w);c.rotate(-Math.atan(skew*2/w));
      glow(0,0,z*.33,tint,settings.dim?.2:.77,.076);
      for(let j=0;j<6;j++){
        const x=sign*j*z*.019;
        line(x,sign*z*.009,x-z*.012,sign*z*.027,j===0?'#fffaf1':tint,Math.max(2,z*.007));
      }
      c.restore();
    }
    c.restore();
    if(!still&&t>.63){
      const k=(t-.63)/.37;
      c.save();c.globalAlpha=smooth(k)*(settings.dim?.44:1);
      // Coordinate the pull-in at the end of the portrait with the impact.
      c.translate(w*.5,q.y);
      for(let i=0;i<18;i++){
        const a=seed(i+52)*TAU,dx=Math.cos(a),dy=Math.sin(a);
        const r=z*(.024+(1-k)*(.33+seed(i)*.39));
        line(dx*r,dy*r,dx*(r+z*.16),dy*(r+z*.16),i%3?tint:'#fffbd5',1+i%3);
      }
      glow(0,0,z*.21,tint,k);
      c.restore();
    }
  }
  function fists(r,p,z){
    if(!ready(echo))return;
    if(!memory){
      memory=document.createElement('canvas');memory.width=memory.height=400;
      const b=memory.getContext('2d');
      b.drawImage(echo,0,0,400,400);
      b.globalCompositeOperation='source-atop';b.fillStyle='#2fcef49e';b.fillRect(0,0,400,400);
    }
    for(let i=0;i<3;i++){
      const k=clamp((p-i*.117)/.41),side=i%2?-1:1;
      if(k<=0||k===1)continue;
      const advance=ease(k),x=side*z*(.52-advance*.48);
      const y=z*(.51-advance*.54+(i-1)*.066);
      c.save();c.globalAlpha*=Math.sin(PI*k)*.9;
      for(let q=0;q<6;q++){
        const offset=(q-2)*r*.095;
        line(x+offset,y+offset,x+side*z*.42+offset,y+z*.43+offset,q%2?'#2be4ff':'#cbfaff',q%2?5:2);
      }
      anchor(memory,x,y,z*.65,.915,.144,-side,(i-1)*.27);
      glow(x,y,z*.19,'#22dfff',.97);
      c.restore();
    }
  }
  function leaf(x,y,a,size,tone){
    c.save();c.translate(x,y);c.rotate(a);
    c.beginPath();c.moveTo(0,0);
    c.quadraticCurveTo(size*.22,size*.69,size,0);
    c.quadraticCurveTo(size*.76,-size*.43,0,0);
    c.fillStyle=tone;c.fill();
    line(0,0,size*.92,0,'#f5ffcabb',Math.max(.8,size*.052));c.restore();
  }
  function grove(r,p,z){
    for(const side of [-1,1]){
      c.save();c.scale(side,1);
      for(let i=0;i<3;i++){
        c.beginPath();c.moveTo(z*.44,z*.38);
        c.bezierCurveTo(z*.24,z*.24,-r*.13,-r*.62,r,-r*(.27+i*.13));
        c.lineWidth=z*(.009-i*.002);c.strokeStyle=i?'#93f79c':'#11cd84';c.stroke();
      }
      c.restore();
    }
    for(let j=0;j<18;j++){
      const a=TAU*j/18+p*.66;
      const len=r*(.32+seed(j+74)*.92);
      leaf(Math.cos(a)*len,Math.sin(a)*len,a+p*1.46,z*(.052+seed(j)*.063),
        ['#9ffabf','#2dd688','#ffe594'][j%3]);
    }
  }
  function dial(r,p,z){
    for(const scale of [.86,.94,1,1.24]){
      circle(0,0,r*scale,scale===.86?'#ffe489':'#ffbc55ca',scale===1?4:1.3);
    }
    c.save();c.rotate(-p*1.1);
    for(let i=0;i<60;i++){
      const long=i%5===0;
      c.rotate(TAU/60);line(0,r*.94,0,r*(long?.78:.881),long?'#fffff1':'#ffd468',long?3.6:1.1);
    }
    for(let j=0;j<2;j++){
      c.rotate(-TAU*ease(p)*(j?.48:.88));
      const len=r*(j?.65:1.04);
      c.beginPath();c.moveTo(0,-len*.19);c.lineTo(-z*.013,0);c.lineTo(0,len);
      c.lineTo(z*.013,0);c.closePath();c.fillStyle='#ffaf32';c.fill();
      line(0,0,0,len,'#fffcdd',2.5);
    }
    c.restore();
  }
  function prism(r,p,z,img){
    // Reflect the real mask, including its current form, inside each pane.
    const depth=r*.31;
    for(let i=0;i<8;i++){
      const a=i*PI/4+p*.48;
      c.save();c.rotate(a);c.translate(0,r*.80);c.rotate(-a+.28*(i-3));
      const pane=new Path2D();pane.moveTo(0,-depth*1.59);pane.lineTo(depth*.72,-depth*.17);
      pane.lineTo(-depth*.63,depth*1.72);pane.lineTo(-depth*.79,depth*.36);pane.closePath();
      c.save();c.clip(pane);
      if(ready(img))anchor(img,0,0,z*.72,.5+Math.cos(a)*.093,.26+Math.sin(a)*.026,-1,a*.137);
      c.fillStyle='#8464e960';c.fillRect(-depth,-depth*2,depth*2,depth*4);
      line(-depth,depth*.45,depth,-depth*.59,'#dcc6ffac',depth*.21);c.restore();
      c.strokeStyle='#9460ff';c.lineWidth=5;c.stroke(pane);c.strokeStyle='#f2dfff';c.lineWidth=1.6;c.stroke(pane);
      c.restore();
    }
  }
  function tide(r,p,z){
    for(let j=0;j<3;j++){
      c.save();c.rotate(j*TAU/3+p*4);
      const colors=['#1556bf9c','#278dfbca','#97faffce','#e6fcff'];
      for(let i=0;i<4;i++){
        const u=r*(1+i*.047);
        c.beginPath();c.moveTo(u*.92,u*.28);
        c.bezierCurveTo(u*1.22,u*1.12,-u*.52,u*1.4,-u*.61,-u*.22);
        c.bezierCurveTo(-u*.19,u*.68,u*.56,u*.61,u*.53,u*.22);
        c.quadraticCurveTo(u*.8,-u*.13,u*.92,u*.28);
        c.strokeStyle=colors[i];c.lineWidth=u*(.026-i*.007);c.stroke();
        if(!i){c.fillStyle=colors[0];c.fill();}
      }
      c.restore();
    }
    for(let j=0;j<26;j++){
      const a=seed(j+14)*TAU,dist=r*(seed(j)*1.12+.58);
      const dx=dist*Math.cos(a),dy=dist*Math.sin(a)-z*.273*p*p;
      const size=z*(.003+seed(j+11)*.016);
      circle(dx,dy,size,'#53cfff94',1.6);
      circle(dx-size*.21,dy-size*.41,size*.27,'#bffbff');
    }
  }
  function nova(r,p,z){
    const core=r*(.74-.46*ease(p));
    const grad=c.createRadialGradient(0,0,0,0,0,core);
    grad.addColorStop(0,'#44031494');grad.addColorStop(.69,'#971809bf');
    grad.addColorStop(.91,'#ff7713');grad.addColorStop(1,'#ffffd4');
    circle(0,0,core,grad);
    c.save();c.globalCompositeOperation='lighter';
    for(let j=0;j<42;j++){
      c.rotate(TAU/42);
      const reach=r*(.69+seed(j)*1.14);
      c.beginPath();c.moveTo(0,core);
      c.quadraticCurveTo(z*.028,(reach+core)*.53,z*.116,reach);
      c.quadraticCurveTo(z*.072,reach*.58,z*.022,core);
      c.fillStyle=j%3?'#f638046e':'#ffae44db';c.fill();
      if(j%3)line(0,core,z*.014,reach*.81,j%2?'#eb5207':'#ffb64c',.85+seed(j+3)*3.2);
    }
    glow(0,0,r*1.24,'#ff641b',.84,.3);
    c.restore();
  }
  const draw=[fists,grove,dial,prism,tide,nova];
  function contact(s,q,t,event){
    if(!event)return;
    const age=t-event.at;
    if(age<0||age>=.62)return;
    const {hero:id,tint}=event;
    const {w,h,x,y}=q;
    const z=Math.min(w,h),p=settings.reduced?.31:age/.62;
    const r=z*(.086+.227*ease(p/.71));
    const retreat=s.flow==='open'&&s.slots.length?.53:1;
    c.save();c.translate(x,y);
    c.globalAlpha=retreat*(1-smooth((age-.134)/.486))*(settings.dim?.48:.92);
    const target=id===3&&load(s.hunt?s.hunt.art:s.phase===2?'eclipse-vern':'parry-vern-0');
    draw[id](r,p,z,target);
    glow(0,0,r*1.23,tint,.36);
    c.restore();
  }
  return {panel,contact};
}
