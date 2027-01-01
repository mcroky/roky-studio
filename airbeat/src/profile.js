(function(A){
  'use strict';
  const {$,t,icon,pref,cover,tracks,levels,career:C}=A;
  const num=value=>value.toLocaleString('en-US');
  const meter=(p,from=p.ratio)=>'<span class="xpRail" role="progressbar" aria-label="XP" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+
    Math.round(100*p.ratio)+'"><span style="--start:'+from+';--share:'+p.ratio+'"></span></span>';
  const subtitle=p=>p.max?t('maxLevel'):num(p.current)+' / '+num(p.cost)+' XP';
  const badge=p=>'<span class="levelBadge tier'+Math.min(5,Math.floor((p.rank+1)/2))+'">'+
    '<b>'+p.level+'</b><small>LV</small></span>';
  const emblem=(skin)=>'<span data-venue="'+C.skins.indexOf(skin)+'" class="emblem '+skin.motif+'" style="--left:'+skin.colors[0]+';--right:'+skin.colors[1]+'"></span>';
  const current=()=>C.status(pref.career.xp);
  function sync(){
    const p=current(),player=$('player');
    document.body.dataset.venue=pref.career.skin;
    const label=t('profile')+' · LV '+p.level+' '+p.title+' · '+subtitle(p);
    player.setAttribute('aria-label',label);player.title=label;
    player.innerHTML=badge(p)+'<span class="handle"><span>'+p.title+'</span>'+meter(p)+'</span>'+icon('next');
  }
  function result(report){
    const node=$('xpResult');
    node.hidden=!report;node.replaceChildren();
    if(!report)return;
    const {before,after:p,gain,up,unlocks,rankUp,active}=report;
    const message=unlocks.map(s=>s.name).concat(rankUp?[p.title]:[]).join(' + ');
    const blurb=p.max?t('maxLevel'):!active?t('xpNone'):t('xpNext',p.remaining);
    const bonus=unlocks.at(-1);
    const stage=bonus?'<span class="newVenue" data-venue="'+C.skins.indexOf(bonus)+'"></span>':'';
    node.innerHTML='<button data-panel="profile" class="receipt'+(up?' leveled':'')+'">'+stage+badge(p)+
      '<span class="growth"><span class="xpLine"><b>'+(up?'LEVEL UP!':p.title)+'</b><strong>'+(gain?'+'+gain+' XP':subtitle(p))+'</strong></span>'+
      meter(p,up?0:before.ratio)+'<small>'+(message?icon('star')+t('xpUnlock')+' · '+message:blurb)+'</small></span>'+icon('next')+'</button>';
    sync();
  }
  function view(report,section){
    const p=current();
    const equipped=C.skins[pref.career.skin];
    const nextSkin=C.skins.find(s=>s.at>p.level);
    let more='';
    if(section==='looks'){
      more='<div class="skinGrid">'+C.skins.map((s,i)=>{
        const open=s.at<=p.level,using=equipped===s;
        return '<button class="stageSkin" data-equip="'+i+'" aria-pressed="'+using+'" '+(open?'':'disabled')+'>'+
          emblem(s)+'<span><strong>'+s.name+'</strong><small>'+(using?icon('check')+t('equipped'):open?t('equip'):icon('lock')+' LV '+s.at)+'</small></span></button>';
      }).join('')+'</div><h3>'+icon('crown')+t('titles')+'</h3><div class="titleGrid">'+C.titles.map((title,i)=>
        '<span class="'+(p.rank===i?'active':p.rank>i?'won':'')+'"><small>LV '+C.titleAt[i]+'</small>'+title+'</span>').join('')+'</div>';
    }else if(section==='journey'){
      more='<p class="note">'+t('collectExplain')+'</p><div class="albumGoals">'+C.collection(pref.records).map(({id,count,songs})=>
        '<button data-style-jump="'+id+'"><span><b>'+t('style_'+id)+'</b><small>'+count+' / '+songs.length+(count===songs.length?' '+icon('check'):'')+'</small></span>'+
        '<span class="tinyAlbums">'+songs.map(song=>'<span class="cover '+((C.bestScores(pref.records).get(song.id)?.score||0)>=600000?'lit':'')+'" style="'+cover(song.art)+'"></span>').join('')+'</span></button>'
      ).join('')+'</div><button class="flat" data-panel="badges">'+icon('trophy')+t('badges')+icon('next')+'</button>';
    }else{
      more='<p class="note">'+t('historyInfo')+'</p><div class="recentList">'+pref.career.history.map(r=>{
        const song=tracks.find(s=>s.id===r.id);
        const event=r.event;
        const name=event==='exercise'?t('exercise')+' · '+t('mins',r.minutes):event?t(event)+' · '+song.title:song.title;
        const extra=event?' data-activity="'+event+'" data-length="'+(r.minutes||0)+'" data-rotation="'+(r.rotation||0)+'"':'';
        return '<button data-recent="'+song.id+'" data-diff="'+r.level+'"'+extra+'><span class="cover" style="'+cover(song.art)+'"></span>'+
          '<span class="playMeta"><b>'+name+'</b><small>'+levels[r.level]+' · '+t(r.mode)+' · '+new Date(r.day*86400000).toISOString().slice(5,10)+'</small></span>'+
          '<span class="scoreMeta"><b>'+num(r.score)+'</b><small>+'+r.gain+' XP</small></span>'+icon('next')+'</button>';
      }).join('')+'</div>'+(pref.career.history.length?'':'<p class="note">'+t('emptyPlays')+'</p>')+
        '<button class="flat" data-panel="records">'+icon('trophy')+t('recordsTab')+icon('next')+'</button>';
    }
    const breakdown=report?.gain?'<div class="xpDetails"><strong>+'+report.gain+' XP</strong>'+
      (p.max?t('maxLevel'):report.details.map(([key,q])=>'<span>'+t(key)+' +'+q+'</span>').join(''))+'</div>':'';
    const next=nextSkin?'LV '+nextSkin.at+' · '+nextSkin.name:t('maxLevel');
    return '<div class="profileBanner">'+badge(p)+'<div class="growth">'+
      '<span class="xpLine"><strong>'+p.title+'</strong><small>'+subtitle(p)+'</small></span>'+meter(p)+
      '<span class="xpLine"><small>'+(nextSkin?t('nextStage'):'AIRBEAT')+'</small><b>'+next+'</b></span></div></div>'+
      breakdown+'<div class="profileExtras"><button data-panel="closet">'+A.world.avatar(pref.tour.hero)+t('closet')+'</button><button data-panel="bosses">'+icon('crown')+t('bosses')+'</button><button data-panel="season">'+icon('star')+t('season')+'</button></div><div class="choices profileNav">'+['looks','journey','recent'].map(v=>
        '<button data-shelf="'+v+'" aria-pressed="'+(v===section)+'">'+t(v)+'</button>').join('')+'</div>'+more+
      '<details class="xpHelp"><summary>'+t('xpRules')+'</summary><p class="note">'+t('xpGuide')+'</p>'+
      (pref.career.legacy?'<p class="note">'+t('legacy',num(pref.career.legacy))+'</p>':'')+'</details><button class="flat transferLink" data-panel="transfer">'+icon('shield')+t('transfer')+icon('next')+'</button>';
  }
  A.profile={sync,result,view};
})(window.Air);
