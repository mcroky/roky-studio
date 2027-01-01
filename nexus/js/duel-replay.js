'use strict';
// Record input edges on the combat clock. No screen, microphone, dates of
// individual keypresses, or idle time outside a fight are captured.
const duelReplay=(()=>{
  const P=parryCore,M=duelModes,G=duelRush;
  const {int}=duelStore;
  const maxInputs=4096,capacity=5,frames=P.hz*P.roundTime;
  // Scripted demonstration used by the video. The viewer validates and plays
  // the input edges just like a local replay. Never copied into the archive.
  const example={
    day:20818,difficulty:0,kind:'eclipse',team:[0,1,5],mission:-1,run:null,
    frames:7776,points:58971,outcome:'win',log:[
      [544,0],[544,1],[640,2],[712,2],[776,2],[912,6],[1464,9],[1560,2],[1632,2],
      [1696,2],[1696,6],[2296,2],[2472,3],[2760,2],[2832,2],[2896,2],[3032,6],[3224,2],
      [3264,2],[3312,2],[3352,2],[3392,2],[3432,2],[3472,2],[3512,2],[3552,2],[3592,2],
      [3632,2],[3672,2],[3712,2],[3976,0],[3976,1],[4912,8],[5208,0],[5208,1],[5496,2],
      [5592,2],[5664,2],[5728,2],[5864,6],[6400,2],[6576,5],[6864,2],[6936,2],[7000,2],
      [7136,6],[7328,2],[7368,2],[7416,2],[7456,2],[7496,2],[7536,2],[7576,2],[7616,2],
      [7656,2],[7696,2],[7736,2],[7776,2]
    ]
  };
  const input={guard:0,release:1,lift:6,cancel:7,left:8,right:9,technique:10};
  function apply(s,op){
    if(op===10)return P.technique(s);
    if(op===8||op===9)return P.dodge(s,op===8?-1:1);
    if(op<2)return P.guard(s,op===0);
    if(op<6)return P.attackDown(s,op-3);
    return P.attackUp(s,op===7);
  }
  function capture(s,run){
    const {day,difficulty,kind}=s;
    return {day,difficulty,kind,team:s.startTeam.slice(),mission:s.hunt?s.hunt.id:kind==='story'?s.foe.id:-1,
      ...(s.hunt&&s.opener?{opener:s.opener}:{}),
      ...(s.build?{build:s.build}:{}),
      run:kind==='rush'?JSON.parse(JSON.stringify(run)):null,log:[]};
  }
  function act(s,tape,action,slot=-1){
    if(action==='attack'&&!int(slot,-1,2))return false;
    const op=action==='attack'?slot+3:input[action];
    if(op!==10&&!int(op,0,s.eclipse?9:7))return false;
    if(tape&&!tape.full&&!s.outcome&&!(op===1&&!s.held)&&!((op===6||op===7)&&!heroCore.holding(s))){
      if(op===10)tape.arsenal=1;
      if(tape.log.length>=maxInputs)tape.full=true;
      else tape.log.push([s.frame,op]);
    }
    return apply(s,op);
  }
  function valid(t){
    if(!t||!int(t.day,0,1e6)||!int(t.difficulty,0,2)||!P.valid(t.team)||
      !int(t.frames,1,frames)||!int(t.points,0,1e6)||!['win','down','timeout'].includes(t.outcome)||
      !Array.isArray(t.log)||t.log.length>maxInputs)return false;
    if(t.kind==='hunt'){
      if(!huntCore.valid(t.mission)||t.run!==null)return false;
      if(t.opener!==undefined&&!int(t.opener,0,3))return false;
    }else if(t.kind==='story'){
      if(!int(t.mission,0,6)||t.mission!==6&&!t.team.includes(t.mission)||t.run!==null)return false;
    }else if(t.kind==='rush'){
      const r=t.run;
      if(t.mission!==-1||!G.validRun(r)||r.wait||t.team.join('')!==r.team.join('')||
        r.day!==t.day||r.difficulty!==t.difficulty)return false;
    }else if(!['duel','eclipse'].includes(t.kind)||t.mission!==-1||t.run!==null)return false;
    if(t.arsenal!==undefined&&t.arsenal!==1)return false;
    if(t.build!==undefined){
      const reserve=t.kind==='story'&&t.mission===6?M.makeStage(6,t.team,t.difficulty,t.day).reserve:[];
      if(!growthCore.unpack(t.build,[...t.team,...reserve]))return false;
    }
    let before=0;
    for(const edge of t.log){
      if(!Array.isArray(edge)||edge.length!==2||!int(edge[0],before,t.frames)||!(t.arsenal===1&&edge[1]===10)&&!int(edge[1],0,t.kind==='eclipse'||t.kind==='hunt'?9:7))return false;
      before=edge[0];
    }
    return true;
  }
  const open=storage=>duelStore.open('nexus.replays.v1',()=>({version:1,recent:[]}),
    v=>Array.isArray(v.recent)&&v.recent.length<=capacity&&v.recent.every(valid),storage);
  function save(book,s,tape){
    if(!tape||tape.full||s.practice||!s.outcome)return false;
    Object.assign(tape,{frames:s.frame,points:P.rating(s).points,outcome:s.outcome});
    if(!valid(tape))return false;
    return book.change(v=>{v.recent.unshift(tape);v.recent.length=Math.min(capacity,v.recent.length);});
  }
  function reset(player){
    const {tape:t}=player;
    const config=t.kind==='story'?M.makeStage(t.mission,t.team,t.difficulty,t.day):
      t.kind==='rush'?G.config(t.run):t.kind==='hunt'?huntCore.config(t.mission,t.opener):{kind:t.kind};
    const fresh=P.create(t.team,t.difficulty,t.day,false,{...config,build:t.build});
    if(player.s)Object.assign(player.s,fresh);
    else player.s=fresh;
    player.index=0;
  }
  function advanceTo(player,tick){
    const {tape:t}=player;
    const target=Math.min(t.frames,Math.max(0,Math.floor(tick+1e-8)));
    if(!player.s||target<player.s.frame)reset(player);
    const {s}=player;
    while(player.index<t.log.length){
      const [when,op]=t.log[player.index];
      if(when>target)break;
      player.index++;
      P.advance(s,(when-s.frame)/P.hz);
      if(s.outcome)break;
      apply(s,op);
    }
    P.advance(s,(target-s.frame)/P.hz);
    return s;
  }
  // Use the events already produced by the full validation pass. Store no
  // extra replay data and never infer a hit from an attempted button press.
  function highlights(s){
    if(s.outcome!=='win')return [];
    const frames=seconds=>Math.round(seconds*P.hz);
    const clips=[{from:Math.max(0,s.frame-frames(1.25)),to:s.frame,label:'결정타'}];
    const choices=[];
    function offer(e,group,label,score,before,after){
      choices.push({group,label,score,from:Math.max(0,e.frame-frames(before)),to:e.frame+frames(after)});
    }
    for(const e of s.events){
      switch(e.type){
        case 'parry':case 'clash':case 'dodge':{
          const move={parry:'패링',clash:'끊기',dodge:'회피'}[e.type];
          offer(e,'counter',(e.perfect?'완벽 ':'')+move,e.perfect?9:4,.57,.82);break;
        }
        case 'artHit':offer(e,'art',e.branch?heroCore.variants[e.hero].name:P.heroes[e.hero].name+' 필살기',e.branch?13:10,e.branch?1.57:.97,.47);break;
        case 'techResult':if(e.success)offer(e,'technique',heroCore.weapons[e.hero].move,11,1.6,.4);break;
        case 'union':offer(e,'union','진 · '+heroCore.unions[e.key].name,15,.47,1.08);break;
        case 'signature':offer(e,'signature',s.hunt.tag,12,e.tech==='sun'?1.27:1.02,.67);break;
        case 'transform':offer(e,'phase',s.hunt?.form||'검은 태양',10,.055,1.71);break;
        case 'phase':offer(e,'phase',s.reserve?'팀 교대':'폭주',6,.64,.91);break;
        case 'shatter':offer(e,'rush',s.hunt?'방어 파괴':'가면 파괴',10,.69,.91);break;
        case 'slam':offer(e,'slam',e.count+' HIT 마무리',8+Math.min(1,e.count*.045),.65,.62);break;
        case 'reflectHit':offer(e,'reflect','반사',7,.58,.71);break;
        case 'punch':
          if(e.finisher)offer(e,'combo',e.charged?'강타':'연합기',e.charged?7:5,1.19,.54);
          break;
      }
    }
    const used=new Set();
    for(const c of choices.sort((a,b)=>b.score-a.score||a.from-b.from)){
      if(clips.length>=5)break;
      if(used.has(c.group)||clips.some(k=>c.to+16>=k.from&&k.to+16>=c.from))continue;
      used.add(c.group);clips.push({from:c.from,to:c.to,label:c.label});
    }
    return clips.sort((a,b)=>a.from-b.from);
  }
  function player(tape){
    if(!valid(tape))return null;
    const p={tape};
    // Check a full run before presenting the recording. Refuse an incompatible
    // one instead of showing a different ending after the rules change.
    const s=advanceTo(p,tape.frames);
    if(s.frame!==tape.frames||s.outcome!==tape.outcome||P.rating(s).points!==tape.points)return null;
    p.marks=s.timings.map(a=>({frame:Math.round(a.at*P.hz),result:a.result}));
    p.lesson=lesson(s);
    p.highlights=highlights(s);
    // reset() gives the playback state a fresh queue. This read-only history
    // stays local to this viewer and never becomes part of the saved tape.
    p.timeline=s.events;
    reset(p);
    return p;
  }
  const success=result=>['parry','perfect'].includes(result);
  function lesson(s){
    let index=-1;
    for(const row of s.timings){
      if(row.step===1)index++;
      if(!success(row.result)){
        if(s.hunt)return {...huntCore.config(s.hunt.id,s.opener),team:s.startTeam.slice(),day:s.day,difficulty:s.difficulty,
          drill:true,pattern:s.patterns[index]};
        if(s.eclipse){
          const code={parry:'P',dodge:'D',clash:'C'}[row.tech];
          return {kind:'eclipse',team:s.startTeam.slice(),day:s.day,difficulty:s.difficulty,drill:true,
            pattern:{code,num:1,side:row.side,duration:row.duration,window:row.window}};
        }
        return {team:s.startTeam.slice(),day:s.day,difficulty:s.difficulty,foe:s.foe,
          perks:s.perks.slice(),pattern:s.patterns[index],drill:true};
      }
    }
    return null;
  }
  function cue(p,from){
    const mistakes=p.marks.filter(m=>!success(m.result));
    const candidates=mistakes.length?mistakes:p.marks;
    const chosen=candidates.find(m=>m.frame>from+P.hz*1.05)||candidates[0];
    return chosen?Math.max(0,chosen.frame-P.hz*.95):0;
  }
  function demonstrateSkill(s,input){
    const t=s.arsenal.trial,elapsed=s.span-s.left;
    if(elapsed<.235)return;
    if(t.id===0&&elapsed>.235+t.step*.21)input('attack');
    if(t.id===1&&t.down===null)input('attack');
    if(t.id===2&&elapsed>=.61)input('attack');
    if(t.id===3&&elapsed>.24+t.step*.32)input(t.side<0?'technique':'attack');
    if(t.id===4){
      if(t.down===null)input('attack');
      else if(heroCore.clock(s).age>.48)input('lift');
    }
    if(t.id===5&&(t.down===null||heroCore.clock(s).age>.41))input('attack');
  }
  function heroCuts(demo){
    const all=demo.timeline,clips=[],frames=demo.tape.frames;
    for(const type of ['technique','art']){
      const start=all.find(e=>e.type===type);
      if(!start)continue;
      const end=all.find(e=>e.type==='unionEnd'&&e.frame>start.frame);
      if(!end)continue;
      const label=type==='technique'?heroCore.weapons[start.hero].move:heroCore.variants[start.hero].name;
      clips.push({from:Math.max(clips.at(-1)?.to||0,start.frame-(type==='art'?78:202)),to:end.frame+6,label});
    }
    if(clips.length&&frames-clips.at(-1).to>400)clips.push({from:frames-335,to:frames,label:'결정타'});
    else if(clips.length)clips.at(-1).to=frames;
    demo.highlights=clips;
    return demo;
  }
  // A private sparring state produces an ordinary input tape for the
  // selected trio, difficulty and day. It never touches a live game.
  function demonstration(id,team,difficulty,day,build=null){
    const heroes=id===null;
    const s=P.create(team,difficulty,day,false,{...(heroes?{kind:'eclipse'}:huntCore.config(id)),build}),t=capture(s);
    const input=(what,slot)=>act(s,t,what,slot);
    const parry=()=>{input('guard');input('release');};
    const slot=heroes?0:[5,3,0,4,1,2].map(i=>team.indexOf(i)).find(i=>i>=0);
    let tapAt=0;
    while(!s.outcome){
      const a=s.attack,elapsed=s.span-s.left;
      if(s.held&&!(s.flow==='swing'&&a.tech==='brace'))input('release');
      if(s.flow==='swing'){
        if(a.tech==='brace'){
          if(elapsed>=.33&&!s.held)input('guard');
        }else if(a.tech==='snare'){
          if(elapsed>.35&&s.time>=tapAt){input('attack');tapAt=s.time+.18;}
        }else if(a.tech==='sun'){
          if(!s.wind&&elapsed>=.33)input('attack');
          else if(s.left<=.12)input('lift');
        }else if(s.left<=.12){
          if(a.tech==='dodge')input(a.side===1?'left':'right');
          else if(a.tech==='clash')input('attack');
          else if(a.tech!=='phantom')parry();
        }
      }else if(s.flow==='technique')demonstrateSkill(s,input);
      else if(heroes&&s.flow==='cast'&&elapsed>=.35&&!s.arsenal.branch)input('technique');
      else if(s.flow==='open'&&elapsed>=.23&&s.strikeLock<=0){
        if(s.wind){if(s.wind.age>=.5)input('lift');}
        else if(s.eclipse.energy===100&&!s.slots.length)input('attack',slot);
        else if(heroes&&heroCore.available(s))input('technique');
        else input('attack');
      }else if(s.flow==='barrage'&&s.time>=tapAt){
        input('attack');tapAt=s.time+.127;
      }else if(s.flow==='smash'&&s.left<=.27)parry();
      P.advance(s,1/30);s.events.length=0;
    }
    Object.assign(t,{frames:s.frame,points:P.rating(s).points,outcome:s.outcome});
    const demo=player(t);
    if(!demo)return null;
    if(heroes)return heroCuts(demo);
    // Include both full strings, down to their first successful counter.
    const phase=demo.timeline.find(e=>e.type==='transform');
    const scenes=[];
    const pattern=(from,label)=>{
      const link=demo.timeline.find(e=>e.type==='link'&&e.frame>from);
      scenes.push({from,to:Math.min(t.frames,link?link.frame+96:t.frames),label});
    };
    pattern(0,s.hunt.tag);
    if(phase&&phase.frame>scenes[0].to){
      pattern(phase.frame,s.hunt.form);
      // Seek silently, then play the transformation cue on its actual tick.
      scenes[1].from=Math.max(scenes[0].to+1,phase.frame-12);
    }
    if(t.frames-scenes.at(-1).to>1.6*P.hz)scenes.push({from:t.frames-300,to:t.frames,label:s.outcome==='win'?'결정타':'최종 대응'});
    else scenes.at(-1).to=t.frames;
    demo.highlights=scenes;
    return demo;
  }
  return {demonstration,open,capture,act,save,valid,player,advanceTo,success,cue,lesson,capacity,example};
})();
