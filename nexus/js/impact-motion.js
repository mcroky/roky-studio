'use strict';
// Seconds from the simulation event to glove contact, contact hold, arm
// recovery, body recovery, impulse and shoulder displacement. No game writes.
const impactMotion=(()=>{
  const profiles={
    jab:     [.033,.037,.139,.185,.34,.48],
    cross:   [.042,.049,.171,.235,.48,.73],
    hook:    [.046,.073,.247,.334,.66,1.06],
    upper:   [.055,.098,.285,.393,.87,1.46],
    rush:    [.020,.024,.096,.130,.22,.43],
    slam:    [.050,.122,.321,.456,.97,1.71],
    clash:   [.026,.079,.170,.321,.75,.94],
    guard:   [.000,.038,.000,.195,.38,.27],
    perfect: [.000,.082,.000,.247,.67,.44],
    hurt:    [.000,.058,.000,.312,.61,0],
    blocked: [.000,.018,.000,.178,.21,0],
    miss:    [.030,.008,.148,.134,.08,0],
    spell:   [.000,.072,.000,.344,.72,.85],
    mirror:  [.000,.046,.000,.247,.52,.58],
    relic:   [.000,.016,.000,.145,.19,.32],
    union:   [.000,.064,.000,.336,.68,.94],
    veil:    [.000,.048,.000,.230,.28,0]
  };
  const sat=a=>Math.max(0,Math.min(1,a));
  const smooth=t=>sat(t)**2*(3-2*sat(t));
  function style(e){
    switch(e.type){
      case 'punch':return e.charged?'upper':e.finisher?'hook':e.count===2?'cross':'jab';
      case 'parry':return e.perfect?'perfect':'guard';
      case 'hurt':return e.guarded?'blocked':'hurt';
      case 'defended':return 'miss';
      case 'flurry':return 'rush';
      case 'artHit':return 'spell';
      case 'relicHit':return e.last?'union':'relic';
      case 'reflectHit':return 'mirror';
      case 'clash':case 'slam':case 'veil':return e.type;
      default:return null;
    }
  }
  function action(e,at){
    const kind=style(e);
    if(!kind)return null;
    const [lead,hold,back,life,power,push]=profiles[kind];
    const side=e.side===1?1:-1;
    return {e,kind,side,at,lead,hit:at+lead,hold,back,life,power,push,final:false,fired:false,
      lift:kind==='upper'||kind==='slam',big:power>=.63};
  }
  function hand(m,now){
    const a=now-m.hit;
    if(!m.back||a < -m.lead-1e-6||a>=m.hold+m.back)return 0;
    // Ease into a fast extension, pin the knuckles, pull them back in an arc.
    if(a<0){const u=sat(1+a/m.lead);return u*(1.42-.42*u);}
    return 1-smooth((a-m.hold)/m.back);
  }
  function sample(m,now){
    const a=now-m.hit;
    const rest={stop:false,kick:0,body:0,lift:0,turn:0};
    if(a<0||a>=m.hold+m.life)return rest;
    const stop=a<m.hold,arc=sat((a-m.hold)/m.life);
    // Local compression happens on contact, with lateral follow-through
    // after the hold. The last lobe is a small, damped return to balance.
    const compression=.22*smooth(a/.019)*(1-smooth(arc*3.1));
    const follow=Math.sin(Math.PI*1.24*Math.sqrt(arc))*(1-arc);
    const kick=m.power*(1-sat(a/(m.hold+.176)))**2;
    const body=m.side*m.push*(compression+follow);
    const lift=Math.abs(body)*(m.lift?1.7:.72);
    const turn=m.big&&m.push?smooth(a/.034)*(1-smooth((arc-.20)/.38)):0;
    return {stop,kick,body,lift,turn};
  }
  function create(){
    let history=[],last=null,ending=null;
    function reset(){history=[];last=ending=null;}
    function push(e,at){
      const m=action(e,at);
      if(m){
        history.push(m);
        if(history.length>18)history.shift();
        if(e.value>0&&m.push>0)last=m;
      }
      if(e.type==='end'&&e.outcome==='win'){
        if(last&&Math.abs(at-last.at)<.01){
          last.final=last.big=true;
          last.hold=.14;last.life=.68;last.power=1;last.push=1.72;
          if(last.back)last.back=.33;
        }
        const move=last?.final?last:null;
        ending={at,hit:move?.hit??at,side:move?.side||1,move};
      }
      return m;
    }
    function frame(now,fire){
      let kick=0,body=0,lift=0,stop=false,turn=0,primary=null,dominant=null;
      const hands={};
      for(let i=0;i<history.length;){
        const m=history[i];
        const age=now-m.hit;
        if(age>=0&&!m.fired){
          m.fired=true;
          if(age<.32)fire(m,age);
        }
        if(age>m.hold+Math.max(m.back,m.life)+.04){history.splice(i,1);continue;}
        const v=sample(m,now);
        if(m.back&&now>=m.at&&age<m.hold+m.back)hands[m.side]=m;
        if(v.kick>=kick&&v.kick>0)primary=m;
        if(v.turn>turn){turn=v.turn;dominant=m;}
        stop||=v.stop;
        kick=Math.hypot(kick,v.kick);body+=v.body;lift+=v.lift;
        i++;
      }
      return {kick:Math.min(1,kick),body:Math.max(-1.6,Math.min(1.6,body)),lift:Math.min(1.76,lift),
        stop,hands,primary,dominant,turn,ending};
    }
    return {push,frame,reset,get ending(){return ending;}};
  }
  return {action,style,hand,sample,create,profiles};
})();
