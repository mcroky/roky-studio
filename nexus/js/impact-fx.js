'use strict';
// Short-lived contact marks, drawn in stage coordinates. Each one has a
// deterministic spray and a compact silhouette even at 320 CSS pixels.
function createImpactFX({c,settings,glow,circle,line,clamp,smooth,ease,seed}){
  const PI=Math.PI,TAU=2*PI;
  const rgb={guard:'#40f6df',perfect:'#4bffe1',hurt:'#ff5638',blocked:'#ffac42',
    miss:'#aecce7',clash:'#c16bff',mirror:'#cfa7ff',veil:'#56bdff',slam:'#ffb930',upper:'#ffb12c'};
  let hits=[],text=[];
  function reset(){hits=[];text=[];}
  function add(m){
    const {e,kind,side,hit:at}=m;
    const color=m.final?'#ffd268':rgb[kind]||m.tint;
    const spray=m.big?30:kind==='rush'?8:14;
    const index=Math.round(at*240)+side*97;
    const pieces=[];
    if(!settings.reduced){
      // An initial velocity, depth, angular velocity and gravity define
      // the entire path. A missed display frame cannot move the origin.
      for(let i=0;i<spray;i++){
        const n=i*17+index;
        const angle=TAU*seed(n)+.13;
        const v=(.52+seed(n+11)*1.16)*(.32+m.power*.88);
        const vx=Math.cos(angle)*v-side*m.power*.32;
        const vy=Math.sin(angle)*v-(m.lift?.47:.18);
        pieces.push({vx,vy,vz:seed(n+12)*1.49-.34,
          spin:(seed(n+7)-.5)*21,angle,width:.0018+seed(n+3)*.0049,
          length:.034+seed(n+5)*.052,life:(.177+seed(n+8)*.42)*(m.big?1:.66)});
      }
    }
    hits.push({m,at,color,pieces});
    if(hits.length>8)hits.shift();
    if(e.type==='hurt'){
      if(!m.drill)addLabel(at,e.value?'−'+e.value:'방어',color,side,'hurt');
    }else if(e.value){
      const tag=m.final?'':e.tech==='sun'?'반사':e.charged?'강타':kind==='slam'?'마무리':kind==='clash'?'끊기':
        kind==='mirror'?'반사':kind==='spell'?'필살기':'';
      const dir=kind==='spell'?-1:side;
      addLabel(at,e.value.toLocaleString('en-US'),color,dir,
        m.final?'last':kind==='rush'||kind==='relic'?'rush':m.big?'heavy':'light',tag,e.count||e.step||1,e.kind==='union');
      if(e.restore||e.barrier)addLabel(at,'+'+(e.restore||e.barrier),e.restore?'#91ffad':'#86ccff',-side,'boost');
    }
  }
  function addLabel(at,value,color,dir,size,tag='',index=1,union=false){
    const life={last:.55,rush:.316,light:.48,heavy:.705,hurt:.58,boost:.57}[size];
    // A new hit takes priority over an old value in the same lane.
    for(const prior of text){
      if(prior.dir!==dir||prior.size==='boost'||size==='boost')continue;
      prior.until=Math.min(prior.until,at+.07);
    }
    text.push({at,value,color,dir,size,tag,life,index,union,until:at+life});
    if(text.length>10)text.shift();
  }
  function shard(x,y,angle,width,length,fill){
    const ex=Math.cos(angle),ey=Math.sin(angle),l=length;
    c.beginPath();c.moveTo(x+ex*l,y+ey*l);
    c.lineTo(x-ey*width,y+ex*width);
    c.lineTo(x-ex*l*.32,y-ey*l*.32);
    c.lineTo(x+ey*width*.65,y-ex*width*.65);
    c.closePath();c.fillStyle=fill;c.fill();
  }
  function flecks(h,age,z){
    const {m,color,pieces}=h;
    const dt=Math.min(age,m.hold)*.34+Math.max(0,age-m.hold);
    const dim=settings.dim?.48:1;
    let i=0;
    for(const p of pieces){
      i++;
      if(dt>p.life)continue;
      const depth=1/Math.max(.44,1-p.vz*dt);
      const pos=z*depth*(dt+.037);
      const x=pos*p.vx,y=pos*p.vy+z*dt*dt*1.32;
      const alpha=clamp((1-dt/p.life)*1.6);
      c.globalAlpha=alpha*dim;
      const long=p.length*z*depth;
      if(m.big&&i%4===0){
        const r=p.width*z*2.08*depth;
        const a=p.angle+p.spin*dt;
        shard(x,y,a,r,long*.43,'#241636');
        shard(x-r*.32,y-r*.25,a,r*.88,long*.424,i%3?color:'#fffde1');
        shard(x-r*.42,y-r*.35,a,r*.24,long*.37,'#fffce8');
      }else{
        const a=Math.atan2(p.vy+2.64*dt,p.vx);
        shard(x,y,a,p.width*z*depth,long*.84*alpha,color);
        if(i%3)shard(x,y,a,p.width*z*.5,long*.47*alpha,'#fffdec');
      }
    }
    c.globalAlpha=1;
  }
  // Paired circular Bézier crescents, with a thin illuminated lip.
  function crescent(r,start,span,wide,col){
    if(r<=.0001||wide>=r)return;
    c.save();c.rotate(start);
    const a=Math.cos(span*.5),b=Math.sin(span*.5);
    c.beginPath();c.arc(0,0,r,-span*.5,span*.5);
    c.quadraticCurveTo((2-a)*r-wide*2,0,a*r,-b*r);
    c.fillStyle=col;c.fill();c.restore();
  }
  function snap(h,a,z){
    const {m,color}=h;
    const rush=m.kind==='rush'&&!m.final,limit=m.big?.295:rush?.118:.18;
    if(a>=limit)return;
    const u=a/limit;
    const p=settings.reduced?.57:ease(u);
    const flash=settings.dim||settings.reduced?.37:1;
    const opacity=(1-smooth(u))*flash;
    const width=z*(m.final?.39:m.big?.278:rush?.118:.164);
    const radius=width*(.41+.72*p);
    const sweep=m.kind==='guard'||m.kind==='perfect';
    c.save();
    c.globalAlpha=opacity;
    if(!settings.reduced){
      c.rotate((m.lift?-.9:-.36)*-m.side);
      // Inky edges give a hot spark a silhouette against a white coat.
      const n=m.big?14:8;
      for(let k=0;k<n;k++){
        const theta=k*TAU/n+(seed(k+1)-.5)*.35;
        const big=k%4===0;
        const length=radius*(big?1.25:.36+seed(k+9)*.5);
        const thick=width*(big?.105:.047)*(1-u*.76);
        shard(0,0,theta,thick*1.42,length*1.11,'#231433ae');
        shard(0,0,theta,thick,length,color);
        shard(0,0,theta,thick*.53,length*.84,'#fff7d7');
      }
      if(m.big||sweep){
        c.save();c.scale(1.24,.86);
        const spin=m.side*p*.63;
        for(let j=0;j<3;j++){
          crescent(radius,spin+j*TAU/3,1.67,width*.066,color);
          crescent(radius*1.04,spin+j*TAU/3+.14,1.52,width*.016,'#fffbeb');
        }
        c.restore();
      }
      if(m.kind==='clash')lightning(radius,m.side,u);
      if(sweep)shield(m,radius,z,p);
    }
    c.globalAlpha=opacity;
    glow(0,0,width*1.1,color,.83);
    glow(0,0,width*1.53,'#fffadd',.74,.095);
    circle(0,0,width*(.14-u*.09),settings.dim?color:'#ffffff');
    c.restore();
  }
  function shield(m,r,z,p){
    c.save();c.rotate(m.side*.27);c.scale(.86,1);
    const size=r*.93+z*.064;
    for(let j=0;j<2;j++){
      c.beginPath();
      for(let i=0;i<6;i++){
        const a=i*PI/3;
        c.lineTo(Math.cos(a)*size,Math.sin(a)*size);
      }
      c.closePath();c.strokeStyle=j?'#e5fffd':'#34ffdb';c.lineWidth=(j?1.3:3.8)*(1-.57*p);c.stroke();
      if(!j){c.fillStyle='#0fffd923';c.fill();}
      c.scale(.89,.89);
    }
    if(m.kind==='perfect'){
      const span=z*(.38+p*.22);
      shard(0,0,.33,z*.01,span,'#beffea');
      shard(0,0,.33+PI,z*.01,span,'#beffea');
    }
    c.restore();
  }
  function lightning(r,side,u){
    for(let i=0;i<6;i++){
      const a=i*PI/3+.21;
      c.save();c.rotate(a);
      c.beginPath();c.moveTo(r*.11,0);
      for(let k=1;k<9;k++){
        const x=(k*.197+seed(8*i+k)*.14)*r;
        const y=r*(.12*side+(seed(7*i+k)-.5)*.33);
        c.lineTo(x,y);
      }
      c.strokeStyle='#8337db';c.lineWidth=r*.042*(1-u);c.stroke();
      c.strokeStyle='#f3ceff';c.lineWidth=r*.016*(1-u);c.stroke();
      c.restore();
    }
  }
  function strikes(q,t){
    const {w,h}=q,z=Math.min(w,h);
    for(let i=hits.length-1;i>=0;i--){
      const hit=hits[i],{m,at}=hit;
      const a=t-at;
      if(a<0||a>.8){hits.splice(i,1);continue;}
      const parry=m.kind==='guard'||m.kind==='perfect',clash=m.kind==='clash';
      const hurt=m.kind==='hurt'||m.kind==='blocked';
      const x=w*.5+m.side*(clash?Math.min(w*.137,q.u*.105):parry?Math.min(w*.10,q.u*.079):
        hurt?z*.07:m.back?z*(m.lift?.019:.032):0);
      const y=m.e.kind==='union'?h*.434:parry?h*.426:clash?h*.402:hurt?h*.47:q.weak+q.height*(m.lift?.049:.022);
      c.save();c.translate(x,y);
      const impact=m.e.type==='punch'&&!m.final?z*.72:z;
      flecks(hit,a,impact);snap(hit,a,impact);
      c.restore();
    }
  }
  function labels(q,t){
    const {w,h,weak,height}=q;
    const z=Math.min(w,h);
    c.save();c.textAlign='center';c.lineJoin='round';c.textBaseline='middle';
    for(let i=0;i<text.length;){
      const label=text[i],{size,dir,tag,value,color}=label;
      const a=t-label.at;
      if(a<0||t>=label.until){text.splice(i,1);continue;}
      i++;
      const k=a/label.life,lite=size==='light',large=size==='heavy'||size==='last';
      const travel=settings.reduced?.36:ease(k);
      const font=clamp(z*(large?.087:lite?.054:.044),large?32:19,large?90:58);
      const punch=settings.reduced?1:1+.24*Math.sin(PI*clamp(a/.14))-.09*smooth((k-.65)/.35);
      const px=.5*w+dir*(Math.min(w*.237,height*.33)+z*(travel*.087));
      const baseY=weak+height*(size==='hurt'?.185:size==='boost'?.143:size==='rush'?.074*(label.index%4>1):.019);
      const py=label.union?h*.467-z*travel*.039:baseY-z*travel*(large?.117:.093);
      c.save();
      c.font=`900 ${Math.round(font)}px Space,Pretendard,sans-serif`;
      const width=c.measureText(value).width;
      const s=Math.min(punch,w*(large?.383:.29)/(width+font*.3));
      const margin=(width+font*.48)*s*.5+5;
      const top=Math.max(h*.146,Math.min(82,h*.2))+(tag?.81:.54)*font*s;
      c.translate(clamp(px,margin,w-margin),Math.max(top,py));
      c.globalAlpha=clamp((1-k)*3.6)*clamp((label.until-t)/.066);
      c.rotate(-.072);c.transform(s,0,-.145*s,s,0,0);
      const ink='#100c21';
      if(large&&!settings.reduced){
        const r=width*.57;
        shard(-dir*r*.63,font*.38,dir<0?0:PI,font*.044,r*.84,color);
        shard(dir*r*.73,-font*.39,dir>0?0:PI,font*.031,r*.64,color);
      }
      const g=c.createLinearGradient(0,-font*.4,0,font*.3);
      g.addColorStop(0,'#ffffff');g.addColorStop(.29,large?'#fff9e2':'#ffffff');g.addColorStop(.65,color);g.addColorStop(1,color);
      c.lineWidth=font*.148;c.strokeStyle=ink;c.strokeText(value,0,font*.044);
      c.lineWidth=font*.097;c.strokeText(value,0,0);
      c.fillStyle=g;c.fillText(value,0,0);
      if(tag){
        const unit=Math.max(12,font*.31);
        c.font=`900 ${Math.round(unit)}px Pretendard,sans-serif`;
        const ty=-font*.47-unit*.55;
        const tw=c.measureText(tag).width;
        c.fillStyle=ink;c.fillRect(-tw*.59-unit*.34,ty-unit*.76,tw*1.18+unit*.68,unit*1.36);
        c.fillStyle=color;c.fillText(tag,0,ty);
      }
      c.restore();
    }
    c.restore();
  }
  return {reset,add,addLabel,strikes,labels};
}
