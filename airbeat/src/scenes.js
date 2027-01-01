(function(A){
  'use strict';
  const {t,pref}=A;
  const places=Array.from({length:12},(_,i)=>String(10+i));
  // Mood pairings are keyed by song ID so sorting a setlist never changes the stage.
  const assignments={
    10:'ocean breeze haze echo bubbles guava',
    11:'jazz cocoa porch cedar peach crosswalk tango',
    12:'candy future soda honey moss spice rookie verde',
    13:'trance drum iridium junction comet turbo engine tide',
    14:'pulse skate boom trap garage dusk frost cutlass cassette hazard bahia',
    15:'pixel arena crush leap pinball byte castle meteor',
    16:'lofi velvet velour sunday han vinyl cloak habana',
    17:'moon lotus byeol bamboo taiko',
    18:'bossa afro cherry linen desert ember summit cielo isla',
    19:'drive sakura glass river busan prism mango',
    20:'red phonk metal piston hollow forge vector hunter crown',
    21:'rush trot disco funk salsa pulsewave shimmer orbit idol corona skates pride copa fiesta'
  };
  const bySong=new Map();
  for(const [id,group] of Object.entries(assignments))for(const key of group.split(' '))bySong.set(key,id);
  let last='',song;
  function choose(track){
    if(pref.scenery==='skin')return '';
    if(pref.scenery==='shuffle'){
      const pool=places.filter(id=>id!==last);
      return pool[Math.floor(Math.random()*pool.length)];
    }
    if(places.includes(pref.scenery))return pref.scenery;
    if(!track.custom&&bySong.has(track.id))return bySong.get(track.id);
    let hash=0;
    for(const c of track.title||'')hash=(hash*31+c.codePointAt(0))>>>0;
    return places[hash%places.length];
  }
  function apply(track){
    song=track;
    last=choose(track);
    if(last)document.body.dataset.place=last;
    else delete document.body.dataset.place;
  }
  function name(track){
    if(pref.scenery==='skin')return A.career.skins[pref.career.skin].name;
    if(pref.scenery==='shuffle')return t('shufflePlace');
    return t('place'+choose(track));
  }
  function html(track){
    const modes=[['auto','autoPlace'],['shuffle','shufflePlace'],['skin','skinPlace']];
    const button=(key,label,art='')=>'<button data-placepick="'+key+'" aria-pressed="'+(key===pref.scenery)+'">'+art+t(label)+'</button>';
    return '<fieldset class="visualPrefs scenery"><legend>'+t('stageView')+'</legend>'+
      '<div class="choices">'+modes.map(([id,label])=>button(id,label)).join('')+'</div>'+
      '<details><summary>'+t('viewPlaces')+'<b id="placeName" aria-live="polite">'+name(track)+'</b></summary>'+
      '<div class="placeGrid">'+places.map(id=>button(id,'place'+id,'<span data-place="'+id+'"></span>')).join('')+'</div></details></fieldset>';
  }
  function select(key,track){
    pref.scenery=key;
    for(const b of A.all('[data-placepick]'))b.setAttribute('aria-pressed',b.dataset.placepick===key);
    A.$('placeName').textContent=name(track);
    if(song&&document.body.dataset.scene!=='home')apply(track);
    A.save();
  }
  A.scenes={apply,select,html,bySong};
})(window.Air);
