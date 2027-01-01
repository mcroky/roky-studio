'use strict';
const storyFilm=(()=>{
  const zero=n=>String(n).padStart(2,'0');
  let current;
  const showing=()=>!!current;
  function stop(){
    if(!current)return;
    current.cancel();
    current=null;
  }
  function play({id,part,end=false,viewer=false,reduced=false,pick=0,finish,sound,back}){
    stop();
    const f=duelModes.foes[id],place=storyScript.scripts[id],episode=id===6?8:id;
    const film=document.createElement('dialog');
    film.className='story-film'+(reduced?' still':'');
    film.setAttribute('aria-label',saga.episodes[episode].title+' 컷신');
    film.style.setProperty('--hue',f.color);
    let page=0,choice=pick===1?1:0,answer=viewer||end?choice:undefined;
    let lastFocus=document.activeElement;
    const skip=viewer?'닫기':end?'보상 보기':'즉시 전투';
    const idTag=zero(episode+1);
    film.innerHTML=`<div class="sf-frame">
      <div class="sf-art" aria-hidden="true"></div>
      <canvas class="sf-weather" aria-hidden="true"></canvas>
      <div class="sf-rail">
        <div><b>EP. ${idTag}</b> ${saga.episodes[episode].title}</div>
        <button class="sf-mute" data-cut="mute"></button>
        <button class="sf-skip" data-cut="skip">${skip} ${icon(viewer?'close':'right',17)}</button>
      </div>
      <div class="sf-dialogue"><div class="sf-lines" aria-live="polite" aria-atomic="true"></div>
        <div class="sf-actions"></div></div>
      </div>`;
    const get=sel=>film.querySelector(sel);
    const canvas=get('.sf-weather'),ctx=canvas.getContext('2d');
    const artBox=get('.sf-art'),lines=get('.sf-lines'),actions=get('.sf-actions');
    let raf,last=-100,start=performance.now(),sequence;
    const clip=shot=>id+'.'+shot.key+(['reply','back'].includes(shot.key)?choice:'');
    function soundButton(){
      const b=get('.sf-mute'),mute=nexusMix.muted;
      b.title=mute?'소리 켜기':'소리 끄기';
      b.setAttribute('aria-label',b.title);
      b.innerHTML=icon(mute?'silent':'sound',18);
    }
    function replayControl(shot){
      if(!voiceIndex.has(clip(shot)))return '<small class="sf-caption">자막</small>';
      return `<button class="sf-listen" data-cut="listen" aria-label="대사 다시 듣기">
        <i aria-hidden="true"><b></b><b></b><b></b><b></b></i><em>다시 듣기</em></button>`;
    }
    const cancel=()=>{
      cancelAnimationFrame(raf);
      nexusMix.filmAt(null);
      film.close();film.remove();
      if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
    };
    const close=run=>{
      if(current?.cancel!==cancel)return;
      stop();
      if(run)finish?.(answer);else back?.();
    };
    function paint(time){
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if(!w||!h)return;
      const ratio=Math.min(devicePixelRatio||1,1.6,1500/Math.max(w,h));
      if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
        canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
      }
      ctx.setTransform(ratio,0,0,ratio,0,0);
      ctx.clearRect(0,0,w,h);
      worldTheatre.weather(ctx,id,w,h,reduced?1.2:(time-start)/1000,{cinema:true,still:reduced});
    }
    function tick(now){
      if(!film.open)return;
      if(!document.hidden&&now-last>33){paint(now);last=now;}
      raf=requestAnimationFrame(tick);
    }
    function render(){
      sequence=storyScript.frames(id,part,end,choice);
      const shot=sequence[page],tail=page===sequence.length-1;
      const selecting=shot.options&&!viewer;
      const isHero=shot.type==='hero'||shot.type==='prize';
      const layered=['boss','close'].includes(shot.type);
      const scene=shot.type==='wide',prize=shot.type==='prize';
      const stage=id===6?'0번 승강장':f.world;
      const reward=chronicleUI.title(id,part);
      const objective=id===6?'여섯 영웅이 교대하며 베른 격파':part?f.name+' 격파':chronicle.tales[id].goal+' '+chronicle.tales[id].need+'회';
      film.dataset.shot=shot.type;
      artBox.innerHTML=`<div class="sf-shot sf-${shot.type}">
        <div class="sf-base">${art(layered?storyScript.field(id):shot.image)}</div>
        ${layered?`<div class="sf-subject">${art(shot.image)}</div>`:''}
        ${scene?`<div class="sf-location"><small>${end?'첫 기차가 오는 곳':place.site}</small><strong>${stage}</strong></div>`:''}
        ${shot.type==='boss'?`<div class="sf-title"><small>수문장　 /　${f.tag}</small><strong>${f.name}</strong></div>`:''}
        ${shot.type==='crew'?`<div class="sf-band">${[0,1,2,3,4,5].map((h,i)=>`<div style="--i:${i}">${art('person-'+h*3)}</div>`).join('')}</div>`:''}
        ${prize?`<div class="sf-relic">${chronicleUI.emblem(id)}<div><small>${part?id===6?'합동 스킬':'고유 스킬':'전용 장비'}</small><b>${reward}</b></div></div>`:''}
      </div>`;
      const speaker=scene&&!end?'':shot.speaker;
      const detail=scene&&!end?f.world:(isHero&&id<6?people[id*3].role:place.site);
      lines.innerHTML=`<div class="sf-name"><strong>${speaker||place.site}</strong><span>${detail}</span>
        ${replayControl(shot)}
        <i>${sequence.map((_,n)=>`<b class="${n<=page?'done':''}"></b>`).join('')}</i></div>
        <p>${shot.text}</p>`;
      actions.innerHTML=`${selecting?`<div class="sf-choices" role="group" aria-label="대답 고르기">
        ${shot.options.map((line,n)=>`<button data-cut="choose" data-option="${n}"><i>${zero(n+1)}</i> ${line}</button>`).join('')}</div>`:''}
        <div class="sf-foot"><button data-cut="prev" aria-label="이전 대사" ${page?'':'disabled'}>‹</button>
          <span>${selecting?'대답을 고르세요':tail&&!viewer&&!end?objective:end?'전투 후':id===6?'연합전':part?'수문장 전투':'기억 전투'}</span>
          ${selecting?'':`<button class="sf-next" data-cut="next">${!tail?'다음':viewer?'닫기':end?'보상 확인':'전투 시작'} ${icon(tail&&!end&&!viewer?'swords':'right',17)}</button>`}
        </div>`;
      if(film.open)get(selecting?'[data-cut=choose]':'.sf-next').focus({preventScroll:true});
      if(page&&!nexusMix.muted)sound?.(prize?'gem':shot.type==='boss'?'guardian':'tap',f);
      nexusMix.speak(clip(shot));
      const next=sequence[page+1];
      if(selecting){
        nexusMix.warm(id+'.reply0');nexusMix.warm(id+'.reply1');
      }else if(next)nexusMix.warm(clip(next));
      else if(!viewer&&!end)nexusMix.warm('fight'+id,true);
    }
    function step(cmd,n){
      if(cmd==='listen'){nexusMix.repeat(clip(sequence[page]));soundButton();return;}
      if(cmd==='mute'){
        nexusMix.toggle();soundButton();
        if(!nexusMix.muted)nexusMix.speak(clip(sequence[page]));
        return;
      }
      if(cmd==='skip'){close(true);return;}
      if(cmd==='prev'&&page>0){page--;render();return;}
      if(cmd==='choose'){
        answer=choice=n;page++;render();return;
      }
      if(cmd==='next'&&(viewer||!sequence[page].options)){
        if(page===sequence.length-1){close(true);return;}
        page++;render();
      }
    }
    function pad(press){
      const all=[...film.querySelectorAll('button:enabled')];
      const i=all.indexOf(document.activeElement);
      if(press(1)||press(9))step('skip');
      else if(press(0))all[i]?.click();
      else if(press(12)||press(14))all[(i+all.length-1)%all.length].focus();
      else if(press(13)||press(15))all[(i+1)%all.length].focus();
    }
    film.addEventListener('click',e=>{
      const b=e.target.closest('[data-cut]');
      if(b)step(b.dataset.cut,Number(b.dataset.option));
    });
    film.addEventListener('keydown',e=>{
      e.stopPropagation();
      if(e.altKey||e.ctrlKey||e.metaKey||e.key==='Tab')return;
      if(e.repeat){e.preventDefault();return;}
      if(e.key==='ArrowLeft'){e.preventDefault();step('prev');}
      else if(e.key==='ArrowRight'){e.preventDefault();step('next');}
      else if(['1','2'].includes(e.key))film.querySelectorAll('[data-cut=choose]')[Number(e.key)-1]?.click();
      else if(e.key==='ArrowUp'||e.key==='ArrowDown'){
        e.preventDefault();pad(i=>i===(e.key==='ArrowUp'?12:13));
      }
    });
    film.addEventListener('cancel',e=>{e.preventDefault();close(false);});
    document.body.append(film);
    nexusMix.filmAt(id);soundButton();
    current={cancel,pad};render();film.showModal();
    get('.sf-next').focus({preventScroll:true});
    const resize=()=>paint(performance.now());
    const ro=new ResizeObserver(resize);ro.observe(canvas);
    film.addEventListener('close',()=>ro.disconnect(),{once:true});
    resize();
    if(!reduced)raf=requestAnimationFrame(tick);
  }
  function review(id,part,end){
    const v=chronicleUI.book.read(),h=v.heroes[id];
    if(end&&!(id===6?v.dawn:h?.arc>part))return;
    const pick=id===6?v.finalReply:h?.reply;
    let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    try{reduced=JSON.parse(localStorage.getItem('nexus.parry.v1'))?.reduced??reduced;}catch{}
    play({id,part,end,viewer:true,reduced,pick});
  }
  return {showing,play,stop,review,pad:press=>current?.pad(press)};
})();
