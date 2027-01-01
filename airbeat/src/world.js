/* Tour views are separate from the game clock. Only the explicit Play buttons start capture. */
(function(A){
  'use strict';
  const {t,$,pref,icon,timeText,cover,tour:T,levels,tracks,career:C,safe}=A;
  const level=()=>C.status(pref.career.xp).level;
  const total=n=>n.toLocaleString('en-US');
  const title=k=>t(k);
  const back=()=>'<button class="flat worldBack" data-panel="tour">'+icon('back')+t('tourReturn')+'</button>';
  const note=text=>'<p class="note">'+text+'</p>';
  const stamp=day=>new Date(day*86400000).toISOString().slice(0,10);
  const bar=(a,b)=>'<div class="worldBar"><b style="width:'+Math.min(100,100*a/b)+'%"></b></div>';
  const avatar=i=>'<span class="face" aria-hidden="true" style="--x:'+(i%4)*100/3+'%;--y:'+Math.floor(i/4)*100/3+'%"></span>';
  const kit=i=>'<span class="kit" aria-hidden="true" style="--x:'+(i%4)*100/3+'%;--y:'+Math.floor(i/4)*25+'%"></span>';
  const sleeve=i=>'<span class="cover" aria-hidden="true" style="'+cover(i)+'"></span>';
  const action=(key,id)=>'<button data-panel="'+key+'" class="flat">'+icon(id)+t(key)+'</button>';
  const badge=(slot,i)=>slot==='hero'?avatar(i):slot==='effect'?
    '<span class="flare f'+i+'" aria-hidden="true">'+['◉','✿','✦','⊚','☄','◆','♛'][i]+'</span>':kit((slot==='gear'?8:0)+i);
  const modeButtons=(action,diff='')=>'<div class="tourModes">'+['cam','manual'].map((m,i)=>
    '<button class="btn '+(i?'ghost':'primary')+'" data-event="'+action+'" data-input="'+m+'" '+diff+'>'+
    icon(i?'pad':'camera')+t(i?'manual':'camera')+'</button>').join('')+'</div>';
  const shade=i=>T.colors[i]||T.colors[0];
  function player(){
    const p=pref.tour;
    return '<div class="lockerHero" style="--theme:'+shade(p.suit)+'">'+avatar(p.hero)+
      '<div><small>LV '+level()+' · '+C.status(pref.career.xp).title+'</small><strong>'+T.players[p.hero]+'</strong><small>'+
      T.costumes[p.suit]+' · '+T.gearNames[p.gear]+'</small></div>'+kit(p.suit)+kit(8+p.gear)+badge('effect',p.effect)+'</div>';
  }
  function weekCard(){
    const p=T.weekly(pref.tour);
    return '<button class="tourWeek" data-panel="season">'+kit(p.costume)+'<span><small>'+t('weekLabel',p.number,p.index+1)+
      '</small><strong>'+T.costumes[p.costume]+' · '+t('seasonLock')+'</strong>'+bar(p.points,6)+'</span><b>★ '+Math.min(6,p.points)+'/6</b>'+icon('next')+'</button>';
  }
  function tour(){
    const p=pref.tour;
    const next=T.bossList.find(s=>!p.defeated.includes(s.index))||T.bossList.at(-1);
    const card=(key,img,meta,style)=>'<button class="tourTile '+style+'" data-panel="'+key+'">'+img+
      '<span><small>'+meta+'</small><strong>'+t(key)+'</strong></span>'+icon('next')+'</button>';
    return '<div class="tourTiles">'+
      card('bosses',avatar(next.index+6),p.defeated.length+' / 10 · '+next.name,'bossTile')+
      card('closet',avatar(p.hero),'LV '+level()+' · '+T.players[p.hero],'wardTile')+
      card('exercise',sleeve(104),'5 · 10 · 20 MIN','workTile')+
      card('dance',sleeve(101),'BODY + HANDS','moveTile')+
      card('ghost',sleeve(83),'VS · REPLAY','ghostTile')+
      card('league',kit(19),'WORLD · TOP 50','rankTile')+'</div>'+
      weekCard()+'<label class="setting freeToggle">'+icon('camera')+t('handsFree')+
      '<input type="checkbox" data-setting="handsFree" '+(pref.handsFree?'checked':'')+'></label>'+
      note(t('handsHint')+' '+t('freeSpecial'));
  }
  function closet(slot){
    const p=pref.tour,xp=pref.career.xp;
    const arrays={hero:T.players,suit:T.costumes,gear:T.gearNames,effect:T.effects};
    const items=arrays[slot];
    return player()+'<div class="choices lockerTabs">'+T.slots.map(key=>'<button data-slot="'+key+'" aria-pressed="'+
      (key===slot)+'">'+t(key+'Tab')+'</button>').join('')+'</div><div class="closetGrid">'+items.map((name,i)=>{
      const active=p[slot]===i,available=T.unlocked(p,xp,slot,i);
      let need='';
      if(!available){
        if(slot==='gear')need=T.bossList[i-1].name;
        else if(slot==='suit'&&i>=4){
          const now=T.weekly(p);
          need=t('seasonLock')+' S'+(now.number+(i-now.costume+4)%4);
        }
        else for(let lv=1;lv<=50;lv++){
          if(T.unlocked(p,C.threshold(lv),slot,i)){need='LV '+lv;break;}
        }
      }
      return '<button '+(available?'data-wear="'+i+'"':slot==='gear'?'data-fight="'+(i-1)+'"':
        slot==='suit'&&i>=4?'data-panel="season"':'disabled')+' class="closetItem '+(available?'own':'locked')+
        '" aria-pressed="'+active+'">'+badge(slot,i)+'<strong>'+name+'</strong><small>'+
        (active?t('wearing'):available?t('youOwn'):need)+'</small></button>';
    }).join('')+'</div>'+note(t('closetTip'))+back();
  }
  function season(){
    const d=T.weekly(pref.tour);
    return '<div class="prizeBanner">'+kit(d.costume)+'<div><small>'+t('weekLabel',d.number,d.index+1)+
      ' · '+stamp(d.end)+'</small><strong>'+T.costumes[d.costume]+' · ★ '+Math.min(6,d.points)+'/6</strong>'+
      bar(d.points,6)+'</div></div>'+note(t('seasonRule'))+'<h3>'+t('weekEnds',stamp(d.weekEnd))+
      '</h3><div class="worldGoals">'+d.goals.map((goal,i)=>'<button data-panel="'+(['songs','sets','songs','bosses'][i])+
      '" class="'+(d.amounts[i]>=goal?'done':'')+'">'+icon(d.amounts[i]>=goal?'check':'star')+
      '<span>'+t('weekly'+i)+bar(d.amounts[i],goal)+'</span><b>'+Math.min(goal,d.amounts[i])+' / '+goal+'</b></button>').join('')+
      '</div>'+note(t('weeklyCount'))+action('closet','crown')+back();
  }
  function bosses(index){
    const selected=T.bossList[index],p=pref.tour;
    const song=T.findSong(selected.id),free=level()>=selected.level;
    const won=p.defeated.includes(selected.index);
    return '<div class="fightPoster" style="--boss:'+selected.color+'">'+avatar(index+6)+
      '<div><small>BOSS '+String(index+1).padStart(2,'0')+' / 10 · LV '+selected.level+'</small><strong>'+selected.name+
      (won?' ✓':'')+'</strong><span>'+song.title+' · '+levels[selected.diff]+'</span><small>'+t('best')+' '+
      total(p.bossBest[index])+'</small></div>'+kit(index+9)+'</div>'+
      '<div class="bossGrid">'+T.bossList.map(x=>'<button data-fight="'+x.index+'" style="--boss:'+x.color+'" aria-pressed="'+
      (index===x.index)+'" aria-label="'+x.name+' · LV '+x.level+'" class="'+(level()<x.level?'sealed':'readyBoss')+'">'+avatar(x.index+6)+
      '<b>'+(p.defeated.includes(x.index)?'✓ ':'')+'LV '+x.level+'</b></button>').join('')+'</div>'+
      note(t('bossTip'))+(free?modeButtons('fight'):index===0?
        '<h3>'+t('tryBoss')+'</h3>'+note(t('bossOpen',5)+' · '+t('bossTrial'))+modeButtons('trial'):
        '<p class="sealedReason">'+t('bossOpen',selected.level)+'</p>'+action('songs','list'))+back();
  }
  function selection(song){
    return '<button class="flat tourSelection" data-swap-track>'+sleeve(song.art)+'<span><small>'+t('tourSong')+'</small><b>'+
      safe(song.title)+' · '+song.bpm+' BPM</b></span>'+icon('next')+'</button>';
  }
  function levelsHTML(){
    return '<div class="choices worldDiff">'+levels.map((l,i)=>'<button data-world-diff="'+i+'" aria-pressed="'+
      (i===pref.level)+'">'+l+'</button>').join('')+'</div>';
  }
  function dance(song){
    const moves=A.moves.danceChart(song,pref.level).filter(n=>n.body);
    const top=pref.tour.dance[song.id+'_'+pref.level]||0;
    return selection(song)+levelsHTML()+'<div class="stepGuide">'+['leanL','dip','leanR'].map((k,i)=>
      '<div><b>'+['↙','↓','↘'][i]+'</b><span>'+t(k)+'</span></div>').join('')+'</div>'+note(t('danceTip')+' '+t('danceFrame'))+
      '<div class="briefScore">'+t('danceSteps',moves.length)+' · '+t('best')+' '+total(top)+'</div>'+modeButtons('dance')+
      note(t('danceManual')+' '+t('bodyTip'))+back();
  }
  function workout(minutes,rotation){
    const list=T.routine(minutes,rotation);
    const recent=Object.entries(pref.tour.workouts).sort(([a],[b])=>b.localeCompare(a));
    const preview=list.map((q,i)=>'<div>'+sleeve(q.song.art)+'<span><small>'+t('training'+q.phase)+'</small><b>'+
      q.song.title+'</b></span><small>'+timeText(Math.round(q.seconds))+'</small></div>').join('');
    const totals=recent.reduce((d,[,q])=>{d[q.mode]+=q.min;return d;},{cam:0,manual:0});
    return '<div class="choices courseMinutes">'+[5,10,20].map(n=>'<button data-minutes="'+n+'" aria-pressed="'+(minutes===n)+'">'+
      t('mins',n)+'</button>').join('')+'</div>'+levelsHTML()+
      '<details class="coursePreview"><summary>'+t('courseCount',list.length)+'<span>'+list[0].song.title+' → '+list.at(-1).song.title+'</span></summary><div class="courseList">'+preview+'</div></details><button class="flat" id="cycleCourse">'+icon('again')+t('routineSwap')+'</button>'+
      note(t('exerciseInfo'))+modeButtons('training')+'<h3>'+t('workoutStats')+'</h3><div class="workTotals">'+
      ['cam','manual'].map(m=>'<div>'+t(m)+' <b>'+t('mins',totals[m])+'</b></div>').join('')+'</div>'+
      '<div class="workHistory">'+recent.slice(0,8).map(([key,v])=>'<div><span>'+stamp(T.day(+key.split('-')[0]))+' · '+t(v.mode)+
      '</span><b>'+t('mins',v.min)+'</b><small>'+t('hitTotal',total(v.hits))+'</small></div>').join('')+'</div>'+note(t('workoutMode'))+back();
  }
  function ghost(song){
    const entry=pref.ghosts[song.id+'_'+pref.level];
    return '<div class="ghostIntro">'+avatar(13)+'<span><small>NOTE BY NOTE</small><strong>GHOST RACE</strong></span></div>'+
      note(t('ghostTip'))+selection(song)+levelsHTML()+(entry?
        '<h3>'+t('ghostMe')+' · '+total(entry.score)+'</h3>'+modeButtons('race'):
        note(t('ghostNone'))+modeButtons('regular'))+back();
  }
  const pages=['tour','bosses','closet','season','exercise','dance','ghost','league'];
  const ui={boss:0,minutes:5,rotation:0,slot:'hero',swap:'',fresh:true};
  function view(name,track){
    if(name==='tour')return tour();
    if(name==='season')return season();
    if(name==='closet')return closet(ui.slot);
    if(name==='bosses')return bosses(ui.boss);
    if(name==='exercise')return workout(ui.minutes,ui.rotation);
    if(name==='league')return A.league.view();
    if(track.custom)return note(t('tourModeOnly'))+'<button class="btn primary" data-swap-track>'+t('tourSong')+'</button>'+back();
    return name==='dance'?dance(track):ghost(track);
  }
  function sync(){
    const p=pref.tour;
    $('homeFace').innerHTML=avatar(p.hero);
    document.body.style.setProperty('--suit',shade(p.suit));
    document.body.style.setProperty('--gear',p.gear?T.bossList[p.gear-1].color:shade(p.suit));
    if(ui.fresh){
      const first=T.bossList.find(b=>b.level<=level()&&!p.defeated.includes(b.index));
      ui.boss=first?.index??clampIndex(Math.floor(level()/5)-1);
    }
  }
  const clampIndex=i=>Math.max(0,Math.min(T.bossList.length-1,i));
  function click(el,panel,show){
    const d=el.dataset;
    if('slot' in d){ui.slot=d.slot;show('closet','[data-slot="'+d.slot+'"]');}
    else if('wear' in d){
      if(T.equip(pref.tour,pref.career.xp,ui.slot,+d.wear)){A.save();sync();show('closet','[data-wear="'+d.wear+'"]');}
    }else if('fight' in d){ui.boss=clampIndex(+d.fight);ui.fresh=false;show('bosses');}
    else if('worldDiff' in d){pref.level=+d.worldDiff;A.save();show(panel,'[data-world-diff="'+d.worldDiff+'"]');}
    else if('minutes' in d){ui.minutes=+d.minutes;show(panel);}
    else if(el.id==='cycleCourse'){ui.rotation=(ui.rotation+1)%12;show(panel);}
    else return false;
    return true;
  }
  function intro({battle,workout,dance,race,league},mode,run){
    const hud=$('tourHud');
    const type=battle?'fight':workout?'training':dance?'dance':race?'ghost':league?'league':'';
    $('stage').dataset.event=type;
    $('stage').dataset.avatar=pref.tour.hero;
    $('hudArt').innerHTML=type?'':avatar(pref.tour.hero);
    hud.classList.remove('warn','behind');hud.hidden=!type;
    $('bodyControls').hidden=!(dance&&mode==='manual');
    if(!type){hud.replaceChildren();return;}
    const art=battle?avatar(battle.spec.index+6):race?avatar(13):dance?icon('bolt'):league?icon('globe'):icon('timer');
    const side=pref.tour;
    hud.innerHTML=art+'<div><small id="worldLabel"></small><strong id="worldValue"></strong>'+
      '<span class="hpLine"><b id="worldBar"></b></span></div><span class="hudMe">'+avatar(side.hero)+kit(side.suit)+kit(side.gear+8)+'</span>';
    hud.style.setProperty('--accent',battle?.spec.color||T.colors[side.suit]);
    if(dance)run.steps=run.notes.filter(n=>n.body);
  }
  function update({battle,workout,dance,race,league},pos,run){
    if($('tourHud').hidden)return;
    let a='',b='',ratio=0;
    if(battle){
      const call=battle.phase(pos);
      a=battle.spec.name+' · '+battle.remaining+'%';
      b=call?t(call):'◆'.repeat(battle.shield)+'◇'.repeat(3-battle.shield);
      ratio=battle.remaining/100;
      $('tourHud').classList.toggle('warn',call==='waveAlert');
    }else if(workout){
      const elapsed=workout.current.offset+Math.max(0,pos);
      a=t('training'+workout.current.phase)+' · '+(workout.index+1)+' / '+workout.items.length;
      b=timeText(Math.max(0,Math.ceil(workout.minutes*60-elapsed)));
      ratio=elapsed/(workout.minutes*60);
    }else if(dance){
      const next=run.steps.find(q=>q.state===0);
      const action=next&&next.time-pos<=1.7;
      const hit=run.steps.filter(n=>n.state===2).length;
      a=t('bodyCount',hit,run.steps.length);ratio=hit/run.steps.length;
      b=action?t(['leanL','leanR','dip'][next.lane-4]):'DANCE';
    }else if(race){
      const other=race.at(pos),delta=run.score-other.score;
      a='GHOST '+total(other.score)+' · '+other.combo+'×';
      b=(delta>=0?'+':'')+total(delta);
      ratio=other.score/1000000;
      $('tourHud').classList.toggle('behind',delta<0);
    }else if(league){
      a=t('league');b=league.country+' · '+levels[league.level];ratio=run.seen/run.notes.length;
    }
    if($('worldLabel').textContent!==a)$('worldLabel').textContent=a;
    if($('worldValue').textContent!==b)$('worldValue').textContent=b;
    $('worldBar').style.transform='scaleX('+Math.min(1,Math.max(0,ratio))+')';
  }
  function levelGifts(report){
    if(!report?.up)return '';
    const {before,after}=report;
    const open=T.bossList.find(b=>b.level>before.level&&b.level<=after.level);
    let html=open?'<button class="eventStrip gift" data-fight="'+open.index+'">'+avatar(open.index+6)+
      '<span><strong>'+t('newRival')+'</strong><small>LV '+open.level+' · '+open.name+'</small></span>'+icon('next')+'</button>':'';
    for(const [slot,items] of [['hero',T.players],['suit',T.costumes],['effect',T.effects]]){
      const i=items.findIndex((_,id)=>T.unlocked(pref.tour,after.xp,slot,id)&&!T.unlocked(pref.tour,before.xp,slot,id));
      if(i<0)continue;
      html+='<button class="eventStrip gift" data-slot="'+slot+'">'+badge(slot,i)+
        '<span><strong>'+t('newStyle')+' · '+t(slot+'Tab')+'</strong><small>'+items[i]+'</small></span>'+icon('next')+'</button>';
    }
    return html;
  }
  function result({battle,workout,dance,race},run,s,info,logged,report){
    let html='';
    if(battle){
      html='<button class="eventStrip" data-panel="bosses">'+avatar(6+battle.spec.index)+'<span><strong>'+
        t(battle.victory?'bossWin':'bossFail')+' · '+battle.spec.name+'</strong><small>'+t('bossLeft',battle.remaining)+
        ' · '+t('shieldLeft',battle.shield)+'</small></span>'+icon('next')+'</button>';
      if(battle.trial)html+=note(t('bossTrial'));
      if(info?.newGear)html+='<button class="eventStrip" data-slot="gear">'+kit(info.newGear+8)+'<span>'+
        t('bossLoot')+' · '+T.gearNames[info.newGear]+'</span>'+icon('next')+'</button>';
    }else if(workout)html='<button class="eventStrip" data-panel="exercise">'+icon('timer')+'<span><strong>'+
      t('workoutEnd')+' · '+t('mins',workout.minutes)+'</strong><small>'+(logged?t('hitTotal',total(workout.totals.hits)):t('workoutLow'))+
      '</small></span>'+icon('next')+'</button>';
    else if(dance)html='<button class="eventStrip" data-panel="dance">'+icon('bolt')+
      t('bodyCount',run.steps.filter(q=>q.state===2).length,run.steps.length)+icon('next')+'</button>';
    else if(race){
      const delta=s.score-race.at(Infinity).score;
      html='<div class="eventStrip">'+avatar(13)+'<span><strong>'+t('ghost')+'</strong><small>'+
        (delta?t('ghostDiff',(delta>0?'+':'')+total(delta)):t('scoreTie'))+'</small></span></div>';
    }
    if(info?.stars||info?.seasonGift)html+='<button class="eventStrip gift" data-panel="season">'+
      (info.seasonGift?kit(info.seasonGift)+t('seasonGift'):icon('star')+t('earnStars',info.stars))+icon('next')+'</button>';
    html+=levelGifts(report);
    $('eventResult').innerHTML=html;$('eventResult').hidden=!html;
  }
  A.world={avatar,kit,back,modeButtons,ui,pages,view,sync,click,intro,update,result,selection};
})(window.Air);
