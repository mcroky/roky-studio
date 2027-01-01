/* On-device catalogue. Only a tapped preview or an actual game loads audio. */
(function(A){
  'use strict';
  const {t,$,icon,safe,timeText,pref,cover}=A;
  const tags={
    "rush": "일렉트로 하우스 EDM",
    "drive": "시티팝 레트로 드라이브",
    "pixel": "게임 칩튠 8비트",
    "pulse": "브레이크 비트",
    "red": "록 락 기타",
    "candy": "케이팝 아이돌 댄스 KPOP",
    "trot": "트로트 뽕짝 디스코 가요",
    "moon": "국악 퓨전 가야금 전통 힙합 달토끼",
    "skate": "펑크 팝펑크 락",
    "lofi": "로파이 휴식 감성 공부 카페",
    "phonk": "폰크 드리프트",
    "ocean": "트로피컬 여름 바다 하우스",
    "disco": "디스코 펑크",
    "trance": "트랜스 EDM",
    "boom": "붐뱁 힙합",
    "bossa": "보사노바 라틴 카페",
    "sakura": "일본 애니 제이락 JROCK JPOP 락",
    "jazz": "재즈 스윙 색소폰",
    "trap": "트랩 랩 힙합",
    "arena": "오케스트라 게임 보스 전투 웅장 클래식",
    "funk": "펑크 락 베이스",
    "drum": "드럼앤베이스 디앤비 DNB",
    "velvet": "알앤비 소울 감성",
    "metal": "메탈 헤비 락",
    "future": "퓨처베이스 일렉트로 팝",
    "salsa": "살사 라틴",
    "pulsewave": "테크노 EDM",
    "cocoa": "인디 어쿠스틱 기타 카페 힐링",
    "garage": "유케이 개러지 투스텝",
    "afro": "아프로비츠 아프리카"
  };
  const normalize=s=>String(s).normalize('NFKD').toLowerCase().replace(/[\s\u0300-\u036f&·_-]/g,'');
  const styleName=k=>t('style_'+k);
  const star=id=>pref.favorites.includes(id);
  const sets={
    "easyRide": "lofi bossa drive",
    "kBeat": "moon candy trot",
    "cafe": "velvet cocoa jazz",
    "waves": "afro ocean salsa",
    "party": "funk disco garage",
    "midnight": "boom pulse trap",
    "arcade": "pixel future arena",
    "nightRun": "rush phonk pulsewave",
    "speed": "trance metal drum",
    "festival": "skate red sakura",
    "refresh": "glass soda cherry",
    "heart": "busan idol rookie",
    "heritage": "byeol peach taiko",
    "summerBeat": "mango verde copa",
    "coast": "han vinyl echo",
    "slow": "moss haze sunday",
    "headnod": "velour honey dusk",
    "heavy": "orbit frost junction",
    "journey": "lotus spice desert",
    "floor": "breeze iridium piston",
    "burst": "leap shimmer crush",
    "strings": "linen porch cedar",
    "jam": "hollow comet river",
    "storm": "forge cutlass meteor",
    "pulseCity": "turbo vector prism",
    "cabinet": "pinball bubbles byte",
    "vinylNight": "cassette skates corona",
    "castleRun": "summit castle hunter",
    "spy": "cloak engine hazard",
    "finale": "pride tide crown",
    "bay": "cielo tango isla",
    "street": "guava habana bahia",
    "drums": "ember bamboo fiesta",
    "lastTrain": "drive crosswalk red"
  };
  const menu=['all',...A.career.styles,'favorites'];
  const scores=()=>A.career.bestScores(pref.records);
  class Picker{
    constructor(options,selected,stop,refresh){
      Object.assign(this,{options,selected,stop,refresh});
      this.clear();
    }
    clear(style='all'){
      this.filter=style;this.query='';this.order='defaultOrder';
    }
    entries(){
      const query=normalize(this.query),best=scores();
      const list=this.options().filter(s=>{
        if(this.filter==='favorites'?!star(s.id):this.filter!=='all'&&s.style!==this.filter)return false;
        if(!query)return true;
        const words=[s.title,s.genre,s.bpm,s.custom?t('mySong'):'',tags[s.id]||s.tags||''];
        // A style can contain genres that only some of its tracks represent.
        return words.some(w=>normalize(w).includes(query))||(!s.custom&&normalize(styleName(s.style))===query);
      });
      if(this.order==='slowFirst')list.sort((a,b)=>a.bpm-b.bpm);
      if(this.order==='fastFirst')list.sort((a,b)=>b.bpm-a.bpm);
      if(this.order==='newFirst')list.sort((a,b)=>(best.get(a.id)?.score||0)-(best.get(b.id)?.score||0));
      if(this.order==='shortFirst')list.sort((a,b)=>a.duration-b.duration);
      return list;
    }
    row(song,best){
      const selected=this.selected().id===song.id;
      const title=safe(song.title);
      const r=best.get(song.id);
      const favorite=song.custom?'':'<button class="tool like" data-like="'+song.id+'" aria-pressed="'+star(song.id)+'" aria-label="'+
        t('favorites')+' · '+title+'">'+icon('heart')+'</button>';
      const grade=r?.score?'<b class="bestStamp">'+r.rating+'</b>':'';
      return '<div class="songRow '+(selected?'selected':'')+'">'+
        '<button class="cover playArt" data-listen="'+song.id+'" style="'+cover(song.art)+'" data-title="'+title+'"></button>'+
        '<button class="details" data-song="'+song.id+'" aria-pressed="'+selected+'"><strong dir="auto">'+title+'</strong>'+
        '<small>'+safe(song.custom?t('mySong'):song.genre)+'</small><small>'+song.bpm+' BPM · '+timeText(song.duration)+'</small></button>'+
        grade+favorite+'</div>';
    }
    view(library){
      return '<div class="browseHead"><div class="searchRow"><label class="term">'+icon('find')+
        '<input type="search" id="trackQuery" value="'+safe(this.query)+'" maxlength="60" placeholder="'+t('songSearch')+
        '" aria-label="'+t('songSearch')+'" autocomplete="off" spellcheck="false"></label>'+
        '<select id="order" aria-label="'+t('orderBy')+'">'+['defaultOrder','newFirst','slowFirst','fastFirst','shortFirst'].map(k=>
          '<option value="'+k+'" '+(this.order===k?'selected':'')+'>'+t(k)+'</option>').join('')+'</select></div>'+
        '<div class="genres">'+menu.map(k=>'<button data-filter="'+k+'" aria-pressed="'+(this.filter===k)+'">'+
          (k==='favorites'?icon('heart')+t('favorites'):k==='all'?t('allSongs'):styleName(k))+'</button>').join('')+'</div>'+
        '<div class="sweep"><b id="countMatches" role="status"></b><button id="random">'+icon('shuffle')+t('shuffle')+'</button>'+
          '<button id="mix">'+icon('queue')+t('mix')+'</button></div></div>'+
        '<div class="songList" id="catalogue"></div><div class="ownFiles">'+library.controls()+'</div>';
    }
    draw(keep=false){
      const list=this.entries(),best=scores();
      const grid=$('catalogue');
      if(!grid)return;
      const y=keep?grid.scrollTop:0;
      grid.innerHTML=list.map(song=>this.row(song,best)).join('')||
        '<div class="noSongs">'+icon(this.filter==='favorites'?'heart':'find')+
        '<p>'+t(this.filter==='favorites'&&!pref.favorites.length?'saveFirst':'nothing')+'</p>'+
        '<button class="flat" data-filter="all">'+t('resetFilter')+'</button></div>';
      $('countMatches').textContent=t('totalTracks',list.length);
      $('random').disabled=!list.length;
      const available=list.filter(s=>!s.custom).length;
      $('mix').disabled=available<2;
      $('mix').innerHTML=icon('queue')+t('mix',Math.min(3,Math.max(2,available)));
      $('mix').title=t('mixTip');
      for(const el of A.all('[data-filter]'))el.setAttribute('aria-pressed',this.filter===el.dataset.filter);
      this.refresh();
      grid.scrollTop=y;
    }
    input(el){
      if(el.id==='trackQuery'){this.query=el.value;this.stop();this.draw();}
      if(el.id==='order'){this.order=el.value;this.draw();}
    }
    click(el){
      const {filter,like}=el.dataset;
      if(filter){
        if(filter==='all'&&el.closest('.noSongs')){this.clear();$('trackQuery').value='';$('order').value=this.order;}
        this.filter=filter;this.stop();this.draw();return true;
      }
      if(like){
        const i=pref.favorites.indexOf(like);
        if(i>=0)pref.favorites.splice(i,1);else pref.favorites.push(like);
        A.save();
        if(this.filter==='favorites')this.stop();
        this.draw(true);
        const focus=$('catalogue').querySelector('[data-like="'+like+'"]')||document.querySelector('[data-filter="favorites"]');
        focus.focus({preventScroll:true});return true;
      }
      return false;
    }
    recommend(){
      // Group weights come solely from local favourites and actual plays. Prefer unexplored songs.
      const best=scores(),weight=new Map(A.career.styles.map(id=>[id,0]));
      for(const song of A.tracks){
        const score=best.get(song.id)?.score||0;
        const familiarity=(star(song.id)?4:0)+Math.min(1,score/600000);
        weight.set(song.style,weight.get(song.style)+familiarity);
      }
      const history=new Set(pref.career.history.slice(0,3).map(s=>s.id));
      const previous=new Set(this.personal);
      const ranked=A.tracks.map(s=>{
        const newSong=!best.get(s.id)?.score;
        const n=(weight.get(s.style)||0)*.75+(newSong?3:0)+(star(s.id)?1.5:0)
          -(history.has(s.id)?2:0)-(previous.has(s)?32:0)+Math.random()*2;
        return {s,n};
      }).sort((a,b)=>b.n-a.n);
      const first=ranked[0].s;
      const third=ranked.slice(2).find(x=>x.s.style!==first.style&&x.s.style!==ranked[1].s.style);
      this.personal=[first,ranked[1].s,third.s].sort((a,b)=>a.bpm-b.bpm);
    }
    // Public links can select an existing theme or song, never personal data or a URL.
    fromLink(search){
      const params=new URLSearchParams(search),key=params.get('mix');
      if(Object.prototype.hasOwnProperty.call(sets,key))return this.mixList(key);
      const song=A.tracks.find(item=>item.id===params.get('track'));
      return song?[song]:[];
    }
    mixList(key){
      return key==='personal'?this.personal:sets[key].split(' ').map(id=>A.tracks.find(t=>t.id===id));
    }
    mixes(){
      if(!this.personal)this.recommend();
      const group=key=>{
        const list=this.mixList(key);
        const name=t(key==='personal'?'mineMix':'set_'+key);
        const length=timeText(list.reduce((sum,song)=>sum+song.duration,0));
        const art=list.map(song=>'<button data-listen="'+song.id+'" data-title="'+safe(song.title)+
          '" style="'+cover(song.art)+'" class="cover playArt"></button>').join('');
        return '<div class="setPick"><div class="setCovers">'+art+'</div><button class="setInfo" data-set="'+key+'">'+
          '<span><b>'+name+'</b><small>'+length+' · '+list[0].bpm+'–'+list[2].bpm+' BPM</small></span>'+
          '<span class="setTitles">'+list.map(song=>song.title).join(' · ')+'</span>'+icon('next')+'</button></div>';
      };
      return '<div class="mixIntro"><button class="flat" data-panel="songs">'+icon('back')+t('backSongs')+'</button><span>'+t('setsTip')+'</span></div>'+
        '<div class="customMix">'+group('personal')+'<div class="mixNote">'+t('mineTip')+'<button id="refreshMix">'+icon('again')+t('refresh')+'</button></div></div>'+
        '<div class="mixGrid">'+Object.keys(sets).map(group).join('')+'</div>';
    }
    pick(n){
      let list=this.entries().filter(s=>n===1||!s.custom);
      if(n===1&&list.length>1)list=list.filter(s=>s!==this.selected());
      for(let i=list.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [list[i],list[j]]=[list[j],list[i]];
      }
      return list.slice(0,n);
    }
  }
  A.Picker=Picker;
})(window.Air);
