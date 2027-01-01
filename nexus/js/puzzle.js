'use strict';
// A bit set in a candidate means the corresponding signal is forged.
// Keep version 1 stable. Date keys, answer histories and shared cases all rely on it.
const puzzle = (() => {
  const dayMs = 86400000;
  const today = (time=Date.now()) => Math.floor((time+9*3600000)/dayMs);
  const dayStamp = day => new Date(day*dayMs).toISOString().slice(0,10);
  const levels = ['입문','보통','도전'];
  const ids = [0,1,2,3,4,5];
  const bits = mask => ids.filter(i=>mask & (1<<i));
  const size = Array.from({length:64},(_,m)=>bits(m).length);
  const masks = size.map((_,m)=>m).sort((a,b)=>size[a]-size[b]);
  const choices = count => masks.filter(m=>size[m]===count);
  function randomStream(seed) {
    let x=seed>>>0;
    return n=>{
      x=(x+0x6D2B79F5)|0;
      let z=Math.imul(x^(x>>>15),1|x);
      z^=z+Math.imul(z^(z>>>7),61|z);
      return Math.floor((((z^(z>>>14))>>>0)/4294967296)*n);
    };
  }
  function shuffle(list,rand) {
    const a=list.slice();
    for(let i=a.length-1;i>0;i--){
      const j=rand(i+1);
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function truth({kind,targets,n},m) {
    const total=size[m & targets];
    return kind==='same' ? total!==1 : total===n;
  }
  function consistent(claim,m,i) {
    return truth(claim,m)===!(m & (1<<i));
  }
  function violations(claims,m) {
    return claims.reduce((bad,c,i)=>consistent(c,m,i)?bad:bad|(1<<i),0);
  }
  function candidates({count,claims},use=63) {
    return choices(count).filter(m=>!(violations(claims,m)&use));
  }
  // Proofs name the smallest group of testimonies sufficient for each conclusion.
  // An explanation never relies on the generator's initially chosen answer.
  function analyze({claims,count}) {
    const rows=choices(count).map(m=>({m,bad:violations(claims,m)}));
    const valid=rows.filter(row=>!row.bad);
    if(valid.length!==1)return null;
    const answer=valid[0].m;
    const wrong=rows.filter(row=>row.bad);
    let proofSize=6, steps=[], known=0;
    for(const use of masks){
      if(!use)continue;
      const left=wrong.filter(row=>!(row.bad&use));
      const varies=left.reduce((v,row)=>v|(row.m^answer),0);
      const fixed=(63^varies)&~known;
      if(fixed)steps.push({use,fixed,remaining:left.length+1});
      known|=fixed;
      if(!left.length){
        proofSize=size[use];
        break;
      }
    }
    return {answer,proofSize,steps};
  }
  function generate(seed,level=1) {
    if(![0,1,2].includes(level))throw new RangeError('Unknown case level');
    const rand=randomStream(seed+level*65537);
    const count=level===2?3:2;
    const pool=choices(count);
    for(let attempt=0;attempt<400;attempt++){
      const wanted=pool[rand(pool.length)];
      // Width is how many other people each speaker talks about.
      const width=shuffle([[1,1,1,1,1,2],[1,1,1,2,2,2],[1,2,2,2,3,3]][level],rand);
      const claims=ids.map(i=>{
        const targets=shuffle(ids.filter(j=>j!==i),rand).slice(0,width[i]).reduce((m,j)=>m|(1<<j),0);
        const needed=!(wanted&(1<<i));
        const actual=size[targets&wanted];
        if(width[i]===2 && needed===(actual!==1) && rand(2)){
          return {targets,kind:'same',n:0};
        }
        const options=Array.from({length:width[i]+1},(_,n)=>n).filter(n=>(n===actual)===needed);
        return {targets,kind:'count',n:options[rand(options.length)]};
      });
      if(size[claims.reduce((m,c)=>m|c.targets,0)]<5)continue;
      if(new Set(claims.map(c=>c.targets)).size!==6)continue;
      const verified=analyze({claims,count});
      if(!verified || verified.proofSize<(level>0?4:3))continue;
      if(level===0 && size[verified.steps[0].use]>2)continue;
      return {seed,level,count,claims,...verified};
    }
    // Fixed, solver-tested reserves bound generation even for unlucky seeds.
    const reserve=[
      [[4,1],[16,0],[32,1],[2,1],[1,0],[20,1]],
      [[16,1],[5,1],[34,1],[32,1],[36,1],[1,0]],
      [[18,1],[28,2],[9,1],[3,2],[1,1],[14,0]]
    ][level].map(([targets,n])=>({targets,kind:'count',n}));
    const proof=analyze({claims:reserve,count});
    if(!proof)throw Error('Invalid reserve');
    return {seed,level,count,claims:reserve,...proof,reserve:true};
  }
  // Thursday–Wednesday (the epoch starts on a Thursday), on Korean time.
  const daily = day => generate(day*117+91,[1,1,2,0,0,1,0][((day%7)+7)%7]);
  const blank = () => ({selected:0,history:[],attempts:0,hints:0,solved:false});
  function move(state,action,game) {
    if(state.solved)return state;
    let selected=state.selected;
    if(action==='undo'){
      if(!state.history.length)return state;
      return {...state,selected:state.history.at(-1),history:state.history.slice(0,-1)};
    }
    if(action==='hint')return state.hints>=game.steps.length?state:{...state,hints:state.hints+1};
    if(action==='submit'){
      if(size[selected]!==game.count)return state;
      return {...state,attempts:state.attempts+1,solved:selected===game.answer};
    }
    if(action==='clear')selected=0;
    else if(ids.includes(action))selected^=1<<action;
    if(selected===state.selected || size[selected]>game.count)return state;
    return {...state,selected,history:[...state.history.slice(-59),state.selected]};
  }
  return {today,dayStamp,levels,ids,bits,size,truth,consistent,violations,candidates,analyze,generate,daily,blank,move};
})();
