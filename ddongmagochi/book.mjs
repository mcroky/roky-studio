import {lang,t,title,tip,short,ending} from './strings.mjs'
import {habits,looks,items,giftDays,thresholds,costumes} from './rules.mjs'
import {icon,badge} from './art.mjs'

const get=id=>document.getElementById(id)
const btn=(action,txt,css='action')=>'<button class="'+css+'" data-action="'+action+'">'+txt+'</button>'
const opener=(where,txt=t(where))=>'<button class="row-btn" data-open="'+where+'">'+txt+icon('next')+'</button>'
const section=word=>'<h3>'+word+'</h3>'
const note=(str,css='note')=>'<p class="'+css+'">'+str+'</p>'
const installURL='https://mcroky.github.io/roky-studio/ddongmagochi/#install'
const total=n=>n.toString(2).split('1').length-1
const has=(n,i)=>!!(n&(1<<i))
const date=(d,fmt)=>new Intl.DateTimeFormat(lang,{timeZone:'UTC',...fmt}).format(new Date(d*86400000))
const outLink=(uri,body)=>'<a target="_blank" rel="noopener noreferrer" href="'+uri+'" aria-label="'+body+' · '+t('newtab')+'">'+body+' '+icon('external')+'</a>'

function installation(state,offline){
  const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
  const onPhone=apple||/Android|Mobile/.test(navigator.userAgent)||matchMedia('(pointer:coarse) and (max-width:600px)').matches
  const platform=p=>'<div class="guide">'+section(t(p))+'<ol>'+[1,2,3].map(i=>'<li>'+t(p+i)+'</li>').join('')+'</ol></div>'
  const qr='<div class="qr-box"><img src="./install.png" width="245" height="245" alt="'+t('qr')+'">'+note(t('scan'))+'</div>'+
    '<div class="copy-link">'+btn('copyLink',t('copyLink'),'outline')+'<input readonly aria-label="'+t('copyLink')+'" value="'+installURL+'" hidden></div>'
  const prompt=state==='ready'?btn('prompt',icon('arrow')+t('ready')):
    state==='manual'?'':note(t(state),'tip')
  const header='<div class="install-badge"><img alt="" width="56" height="56" src="./icon-192.png"><div><strong>'+t('title')+'</strong>'+note(t('installHint'))+'</div></div>'
  const instructions=onPhone?platform(apple?'apple':'android')+note(t('inApp')):''
  const links='<details><summary>'+t('other')+'</summary>'+(onPhone?platform(apple?'android':'apple')+qr:platform('android')+platform('apple'))+'</details>'
  if(state==='installed')return header+note(t('installed'),'tip')+btn('close',t('start'))+links
  return header+(onPhone?prompt+instructions:qr+prompt)+
    note(t('installDevice'),'smallprint')+
    '<small id="offline">'+t(offline?'offlineReady':'offlineWait')+'</small>'+
    btn('close',t(state==='installed'?'start':'play'),'outline full')+links
}

const emergencySources=()=>'<div class="links health-links">'+
  outLink('https://www.nhs.uk/conditions/piles-haemorrhoids/','NHS')+
  outLink('https://www.niddk.nih.gov/health-information/digestive-diseases/hemorrhoids/symptoms-causes','NIDDK · '+t('guideSource'))+
  outLink('https://www.niddk.nih.gov/health-information/digestive-diseases/hemorrhoids/treatment','NIDDK · '+t('guideCareSource'))+
  outLink('https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/treatment','NIDDK · '+t('guideMoveSource'))+'</div>'

function careGuide(){
  const item=(symbol,key)=>'<li>'+icon(symbol)+'<span>'+t(key)+'</span></li>'
  return section(t('seekCare'))+
    '<section class="urgent"><strong>'+t('urgentTitle')+'</strong>'+note(t('urgentBody'))+'</section>'+
    '<section class="consult"><strong>'+t('callTitle')+'</strong>'+note(t('callBody'))+note(t('persistBody'))+'</section>'+
    note(t('titleNotice'),'note title-info')+
    '<a class="row-btn" id="guide-doctor" href="./care.html">'+icon('guide')+t('doctorCare')+icon('next')+'</a>'+
    '<section class="care-notes">'+section(t('dailyTitle'))+
    '<ul>'+item('EAT','guideFood')+item('WALK','guideMove')+item('EXIT','guideToilet')+item('SIP','guideSkin')+'</ul></section>'+
    note(t('wellness'),'smallprint')+section(t('sources'))+emergencySources()+btn('close',t('done'),'outline full')
}

// Suggest an unlogged everyday habit without assigning a health score.
// Switching the focus uses the same non-awarding operation as the goal picker.
function weeklyIdea(s){
  const candidates=habits.slice(0,4).filter(key=>key!==s.record.focus&&!s.checked.has(key))
  const key=candidates.sort((a,b)=>s.weekCounts[habits.indexOf(a)]-s.weekCounts[habits.indexOf(b)])[0]
  if(!key||!s.weekDays)return ''
  return '<section class="idea"><b>'+t('habitPick')+'</b><div class="row">'+icon(key)+section(short(key))+'</div>'+
    note(tip(key))+'<button class="outline" data-goal="'+key+'">'+t('nextPlan')+icon('next')+'</button>'+
    note(t('addFocus'),'smallprint')+'</section>'
}
function journal(s,selectedDay){
  const d=s.week.find(d=>d.day===selectedDay)||s.week[6]
  const counts=s.weekCounts
  const daily=counts.slice(0,4)
  const peak=Math.max(...daily)
  const best=daily.indexOf(peak)
  const feedback=!s.weekDays?t('first'):!peak?t('noTask'):
    daily.filter(n=>n===peak).length>1?t('everydayCount',daily.filter(Boolean).length):t('often',short(habits[best]))
  const dates=s.week.map(({day,marks})=>
    '<button data-day="'+day+'" aria-pressed="'+(day===d.day)+'" class="'+(marks.length?'logged':'')+'"><span>'+
      date(day,{weekday:'short'})+'</span><b>'+date(day,{day:'numeric'}).replace(/[日일]/g,'')+'</b>'+
      '<span>'+(marks.length?icon('heart')+Math.min(4,marks.length):'·')+'</span></button>').join('')
  const badges=habits.map((key,i)=>'<div class="habit-stat">'+icon(key)+'<span>'+short(key)+'</span><meter min="0" max="7" value="'+counts[i]+'"></meter><b>'+t('dayN',counts[i])+'</b></div>').join('')
  return '<div class="row journal-line"><strong>'+t('journalSum',s.weekDays,s.weekChecks)+'</strong><small class="right">'+t('habitCount',counts.filter(Boolean).length)+'</small></div>'+
    note(t('eachDay'))+'<div class="week-grid">'+dates+'</div>'+
    '<div class="entries">'+section(date(d.day,{month:'long',day:'numeric',weekday:'short'}))+
    (d.marks.length?d.marks.map(key=>'<span>'+icon(key)+t(key)+'</span>').join(''):note(t('restDay')))+'</div>'+
    section(t('weekMix'))+badges+note(feedback,'tip')+
    note(t('focusHistory',short(s.record.focus),counts[habits.indexOf(s.record.focus)]))+
    weeklyIdea(s)+opener('goal',t('goalPick'))+opener('careGuide')+note(t('breaks'))+note(t('allTime',s.days))
}

function goal(s){
  return note(t('goalNote'))+'<div class="choices">'+habits.map((k,i)=>
    '<button data-goal="'+k+'" aria-pressed="'+(k===s.record.focus)+'"><i>'+icon(k)+'</i><span><b>'+short(k)+'</b><small>'+(i>=4?t('optional')+' · ':'')+tip(k)+'</small></span>'+
    (k===s.record.focus?icon('check'):'')+'</button>').join('')+'</div>'+note(t('noTask'),'tip')+note(t('wellness'))
}

function dress(s){
  const gear=['faceA','faceB',...looks.slice(0,4)].map(k=>{
    const worn=k==='faceA'?!s.record.faceB:!!s.record[k]
    return '<button data-look="'+k+'" aria-pressed="'+worn+'">'+(worn?icon('check'):'')+t(k)+'</button>'
  }).join('')
  const shelf=items.map((key,i)=>{
    const unlocked=has(s.record.gifts,i),placed=has(s.record.room,i)
    return '<button data-item="'+key+'" aria-pressed="'+placed+'" '+(unlocked?'':'disabled')+'>'+
      badge(i)+'<b>'+t('g'+i)+'</b><small>'+(unlocked?t(placed?'inUse':'place'):icon('lock')+t('dayN',giftDays[i]))+'</small></button>'
  }).join('')
  const next=giftDays[total(s.record.gifts)]
  return '<div class="fitting"><canvas width="340" height="308" id="fit-view" aria-hidden="true"></canvas>'+
    '<div>'+section(t('wear'))+'<div class="gear">'+gear+'</div></div></div>'+
    '<div class="row journal-line"><strong>'+t('room')+' '+total(s.record.gifts)+'/12</strong><small class="right">'+
      (next?t('nextGift',next-s.days):t('giftAll'))+'</small></div>'+note(t('giftDesc'))+
    '<div class="shelf">'+shelf+'</div>'+btn('close',t('start'),'outline full')
}
function growth(s){
  return note(t('titleNotice'),'note title-info')+note(t('noScore'))+note(t('unlockGuide'))+'<div class="steps">'+thresholds.map((n,i)=>
    '<article class="'+(s.level.rank===i?'current':s.level.rank<i?'future':'earned')+'">'+
    '<span class="level-num">Lv.'+(i+1)+'</span><canvas width="340" height="310" data-rank="'+i+'" data-costume="'+costumes[i]+'" aria-hidden="true"></canvas><strong>'+title(i)+
    '</strong><small>'+icon('heart')+n+(s.level.rank===i?' · '+t('current'):s.level.rank>i?icon('check'):'')+'</small></article>').join('')+'</div>'+opener('album')
}
// The journal owns discovery. Album, playback and navigation only read its mask.
function album(s,pet){
  const films=[]
  for(let i=0;i<12;i++){
    if(!pet.canReplay(s.archive,i,12))continue
    films.push('<button data-film="'+i+'" class="found"><span>'+icon('film')+'</span>'+
      '<strong>'+ending(i,'title')+'</strong><small>'+t('revisit')+icon('next')+'</small></button>')
  }
  if(!films.length)return '<section class="sealed">'+
    '<div class="pocket" aria-hidden="true"><i>'+icon('lock')+'</i></div>'+
    section(t('sealed'))+note(t('secret'),'aside-joke')+note(t('hiddenInfo'))+btn('close',t('start'),'outline full')+'</section>'
  return '<div class="row album-caption">'+section(t('earned',films.length))+'</div>'+
    note(t('albumInfo'))+'<div class="gallery">'+films.join('')+'</div>'
}
function movie(s,i,pet){
  const another=pet.nextReplay(s.archive,i,12)>=0
  return '<div class="film-art art-'+i+'">'+
    '<canvas width="900" height="600" id="movie-canvas" aria-hidden="true"></canvas></div>'+
    '<div class="row movie-heading"><h3>'+ending(i,'title')+'</h3><small class="right">'+t('revisit')+'</small></div>'+
    note(ending(i,'joke'),'punchline')+note(ending(i,'punch'),'punchline')+
    (i===7?note(t('fiction'),'tip'):note(ending(i,'rule'),'tip'))+
    '<div class="row end-actions">'+btn('back',t('album'),'outline')+
    (another?btn('next',t('following')+icon('next')):'')+'</div>'
}
function info(k,s,reduced){
  switch(k){
    case 'careGuide':return careGuide()
    case 'options':
      return '<button class="row-btn" data-action="motion" aria-pressed="'+reduced+'">'+t('reduce')+'<i class="switch"></i></button>'+
        ['careGuide','help','install','privacy','updates','reset'].map(key=>opener(key)).join('')+note(t('wellness'))
    case 'help':
      return opener('careGuide')+[1,2,3,4].map(n=>note(t('help'+n),'help-line')).join('')+note(t('noTask'),'tip')+
        note(t('wellness'))+section(t('sources'))+'<div class="links">'+
        outLink('https://www.nhs.uk/conditions/piles-haemorrhoids/','NHS')+
        outLink('https://www.niddk.nih.gov/health-information/digestive-diseases/hemorrhoids/treatment','NIDDK')+'</div>'
    case 'privacy':return note(t('local'),'help-line')+note(t('private'),'help-line')+opener('reset')
    case 'updates':return section('v1.1.1 · 2026.12.26')+note(t('release111'),'help-line')+
      section('v1.1.0 · 2026.12.26')+note(t('release11'),'help-line')+section('v1.0.0 · 2026.12.26')+note(t('release'),'help-line')+opener('install')
    case 'reset':return note(t('sure'),'tip')+btn('cancel',t('cancel'),'outline full')+btn('reset',t('erase'),'outline danger full')
    case 'returned':
      return note(t('guardNote'),'help-line')+
        (s.checked.has('RISE')?note(t('already'),'tip'):btn('break',icon('RISE')+t('RISE')))+btn('skip',t('skip'),'outline full')
  }
}
export function notebook({pet,flow,actor,current,run,settings,changeMotion,finishVisit}){
  const sheet=get('sheet'),content=get('content')
  const history=[]
  let view='',selectedDay=null,filmIndex=-1,animation=0,offline=false,openerNode
  function render(keep=false){
    if(!view)return
    cancelAnimationFrame(animation)
    const s=current(),reduced=settings()
    if(view==='movie'&&(!s||!pet.canReplay(s.archive,filmIndex,12))){close();return}
    const scrolled=keep?sheet.scrollTop:0
    const focused=document.activeElement
    const findFocus=keep&&focused?.dataset?Object.keys(focused.dataset).find(x=>['day','look','item','action','film'].includes(x)):null
    const wasOpen=sheet.open
    get('heading').textContent=view==='install'?t('toHome'):view==='week'?t('journal7'):t(view)
    get('back').hidden=!history.length
    sheet.dataset.view=view
    const page={
      install:()=>installation(flow.state(),offline),
      goal:()=>goal(s),week:()=>journal(s,selectedDay),growth:()=>growth(s),dress:()=>dress(s),album:()=>album(s,pet),movie:()=>movie(s,filmIndex,pet)
    }[view]
    content.innerHTML=page?page():info(view,s,reduced)
    if(!wasOpen){
      openerNode=document.activeElement
      actor.pause(true)
      sheet.showModal()
      document.documentElement.classList.add('modal')
    }
    sheet.scrollTop=scrolled
    if(findFocus){
      const next=Array.from(content.querySelectorAll('[data-'+findFocus+']')).find(el=>el.dataset[findFocus]===focused.dataset[findFocus])
      next?.focus({preventScroll:true})
    }else if(!keep)get('close').focus({preventScroll:true})
    if(view==='growth'){
      for(const card of content.querySelectorAll('[data-costume]')){
        const g=card.getContext('2d')
        g.setTransform(.323,0,0,.323,170-714*.323,13)
        g.lineCap=g.lineJoin='round'
        pet.studioActor(card,+card.dataset.costume,'IDLE',true,[2,4,6,8].includes(+card.dataset.rank))(0,!!s.record.faceB,false,false,false,false)
      }
    }else if(view==='dress'){
      const c=get('fit-view'),r=s.record,g=c.getContext('2d')
      const draw=pet.studioActor(c,s.level.costume,'IDLE',true,[2,4,6,8].includes(s.level.rank))
      g.setTransform(.313,0,0,.313,170-714*.313,-2)
      g.lineCap=g.lineJoin='round'
      draw(0,!!r.faceB,!!r.bow,!!r.pillow,!!r.shades,!!r.winter)
    }else if(view==='movie'){
      const c=get('movie-canvas'),i=filmIndex,faceB=!!s.record.faceB
      const play=i<8?originalFilm(pet,c,s,i,reduced,faceB):episode(pet,c,i,reduced,faceB)
      let last=0
      const frame=time=>{
        if(view!=='movie'||!sheet.open||!c.isConnected)return
        play(last?Math.min(.084,(time-last)/1000):0)
        last=time
        if(!reduced)animation=requestAnimationFrame(frame)
      }
      frame(performance.now())
    }
  }
  function close(){
    cancelAnimationFrame(animation)
    if(view==='returned')finishVisit()
    filmIndex=-1
    history.length=0
    view=''
    if(sheet.open)sheet.close()
    document.documentElement.classList.remove('modal')
    content.replaceChildren()
    actor.pause(false)
    if(openerNode?.isConnected)openerNode.focus({preventScroll:true})
    openerNode=null
  }
  function open(where,film=-1){
    if(view===where)return
    if(where==='movie'){
      if(view!=='album'||!Number.isInteger(film)||!pet.canReplay(current().archive,film,12))return
      filmIndex=film
    }
    if(view)history.push(view)
    if(where==='week')selectedDay=null
    view=where
    render()
  }
  function back(){
    if(!history.length){close();return}
    const lastFilm=view==='movie'?filmIndex:-1
    view=history.pop()
    render()
    if(lastFilm>=0&&view==='album')content.querySelector('[data-film="'+lastFilm+'"]')?.focus()
  }
  get('close').onclick=close
  get('back').onclick=back
  sheet.oncancel=e=>{e.preventDefault();back()}
  sheet.addEventListener('click',e=>{
    const rect=sheet.getBoundingClientRect()
    if(e.target===sheet&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))close()
  })
  document.addEventListener('click',e=>{
    const el=e.target.closest('button')
    if(!el||el.disabled)return
    const d=el.dataset
    if(d.open&&(current()||d.open==='install')){open(d.open);return}
    if(!sheet.open||!content.contains(el))return
    const s=current()
    if(d.day){selectedDay=+d.day;render(true);return}
    if(d.goal){close();run({type:'goal',key:d.goal});return}
    if(d.look){
      const key=d.look==='faceA'?'faceB':d.look
      run({type:'look',key,on:key==='faceB'?d.look==='faceB':!s.record[key]})
      return
    }
    if(d.item){run({type:'item',key:d.item,on:!has(s.record.room,items.indexOf(d.item))});return}
    if(d.film!==undefined){
      if(/^(?:[0-9]|1[01])$/.test(d.film))open('movie',Number(d.film))
      return
    }
    switch(d.action){
      case 'motion':changeMotion(!settings());render(true);break
      case 'back':case 'cancel':back();break
      case 'close':case 'skip':close();break
      case 'break':close();run({type:'care',key:'RISE',on:true});break
      case 'reset':close();run({type:'reset'});break
      case 'next':{
        if(view!=='movie')return
        const next=pet.nextReplay(s.archive,filmIndex,12)
        if(next<0)return
        filmIndex=next
        render()
        break
      }
      case 'prompt':flow.request();break
      case 'copyLink':
        Promise.resolve().then(()=>navigator.clipboard.writeText(installURL)).then(()=>{el.textContent=t('copied')}).catch(()=>{
          const input=el.nextElementSibling;input.hidden=false;input.focus();input.select()
        })
        break
    }
  })
  return {
    open,close,view:()=>view,
    sync:()=>{if(view)render(true)},
    installChanged(){if(view==='install')render(true)},
    offlineReady(){offline=true;if(get('offline'))get('offline').textContent=t('offlineReady')}
  }
}
function originalFilm(pet,c,s,i,reduced,faceB){
  if(!pet.startFilm(c,i,s.level.costume,reduced,s.archive&255))throw Error('Invalid film selection')
  return dt=>pet.film(c,dt,faceB)
}

// Independent Kotlin poses. All props and stage lighting are drawn at show time.
function episode(pet,c,index,reduced,faceB){
  const g=c.getContext('2d')
  const draw=pet.studioActor(c,[3,2,1,5][index-8],['STRETCH','WALK','HIGH_FIVE','WAVE'][index-8],reduced,false)
  const ink='#573822'
  const layer=(x,y,rot,fn)=>{
    g.save();g.translate(x,y);g.rotate(rot);fn();g.restore()
  }
  const paint=(color,line=ink,width=4)=>{
    if(color){g.fillStyle=color;g.fill()}
    if(line){g.lineWidth=width;g.strokeStyle=line;g.stroke()}
  }
  function oval(x,y,w,h,col,border=ink,weight=4){
    g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);paint(col,border,weight)
  }
  function rect(x,y,w,h,col,n=12){
    g.beginPath();g.roundRect(x,y,w,h,n);paint(col)
  }
  const line=(x,y,x2,y2,col=ink,w=5)=>{
    g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);paint(null,col,w)
  }
  function star(x,y,r){
    g.beginPath()
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5,d=r*(i%2?.46:1)
      g.lineTo(x+d*Math.sin(a),y-d*Math.cos(a))
    }
    g.closePath();paint('#ffdf72','#ffbbe1',1)
  }
  let elapsed=0
  return dt=>{
    elapsed+=dt
    const time=reduced?0:elapsed, wobble=Math.sin(time*2),sway=Math.cos(time*2.8)
    g.setTransform(1,0,0,1,0,0)
    g.clearRect(0,0,c.width,c.height)
    g.lineJoin=g.lineCap='round'
    const actor=(x,y,scale,angle,bow=false,shade=false)=>layer(x,y,angle,()=>{
      g.scale(scale,scale);g.translate(-714,-850)
      draw(dt,faceB,bow,false,shade,false)
    })
    if(index===8){
      for(let i=0;i<34;i++)star((i*367+time*6)%930-10,17+(i*277)%563,4+Math.sin(i+time)*2)
      layer(730,125,-.32,()=>{
        oval(0,0,71,71,'#e69784','#fbdbb6')
        oval(0,0,116,21,null,'#ffdc91',9)
        oval(-22,-35,21,14,'#ffd4bb',null)
      })
      oval(95,700,344,249,'#92a0c9','#cfcaed',9)
      oval(174,501,41,13,'#5f70aa',null)
      oval(44,545,66,22,'#5f70aa',null)
      const x=442+wobble*51, y=464+sway*39
      oval(x+2,y-217,158,158,'#cbeaff41','#dafcff',5)
      actor(x,y,.46,wobble*.12)
      oval(x-96,y-304,18,9,'#fff9',null)
      layer(719,426,time*1.2,()=>{rect(-30,-37,60,74,'#fff2cd');line(-18,-22,18,-22);line(-18,-4,6,-4)})
    }else if(index===9){
      rect(613,48,211,477,'#c6894f')
      rect(646,76,156,442,'#785543')
      oval(770,294,15,15,'#ffdf72')
      line(0,524,900,524)
      for(let i=0;i<7;i++){
        const x=360-(i*103+time*320)%410
        line(x-90,230+35*i,x,230+35*i,'#e99752',8)
      }
      const x=422+86*Math.sin(time*1.85)
      actor(x,514,.54,.12,false,true)
      layer(155,145,wobble*.07,()=>{
        oval(0,0,104,104,'#fd9676');oval(0,0,89,89,'#fffbea')
        for(let i=0;i<12;i++){const a=i*Math.PI/6;line(Math.sin(a)*72,Math.cos(a)*72,Math.sin(a)*80,Math.cos(a)*80)}
        const a=time*4
        line(0,0,Math.sin(a)*65,-Math.cos(a)*65,'#bd5148',6)
        line(0,0,Math.sin(a/12+3)*53,-Math.cos(a/12+3)*53,ink,9)
        oval(0,0,8,8,'#ffe98d')
      })
    }else if(index===10){
      rect(43,56,814,322,'#e1faf2')
      for(let i=0;i<10;i++)rect(65+i*77,242+(i%4)*21,67,113-(i%4)*21,'#98cdcc',4)
      line(450,58,450,377);line(44,193,856,193)
      rect(480,125,220,316,'#597666',47)
      actor(266,502,.39,-.06,true)
      layer(592,299,0,()=>{
        rect(-151,-98+wobble*3,302,188,'#ffc16b',76)
        rect(-131,-80,262,148,'#ffe3a2',64)
        for(const side of [-1,1])oval(49*side,-13,8,8,'#572a21')
        line(-12,20,0,28);line(0,28,12,20)
        for(let i=-1;i<=1;i++)star(i*31,-106-Math.abs(wobble)*10,14)
      })
      rect(76,410,747,167,'#cf895b')
      rect(52,391,794,45,'#ffc583')
      rect(481,369,226,72,'#ffe996')
      g.fillStyle=ink;g.font='900 40px system-ui';g.fillText('C E O',542,421)
    }else{
      rect(45,43,810,347,'#c5925e')
      rect(68,66,764,301,'#305e52')
      for(let i=0;i<3;i++){
        const y=134+73*i
        line(112,y,294-i*19,y,'#bfdbb7',6)
        line(115,y+20,187,y+20,'#bfdbb7',5)
      }
      actor(696,553,.47,.04)
      layer(372,340+wobble*12,.065*sway,()=>{
        for(const side of [-1,1]){
          oval(side*112,0,100,93,'#c7ffffc4',ink,14)
          oval(side*116,1,14,18,'#472d29');oval(side*116-4,-5,5,6,'white',null)
          line(side*212,0,side*252,-51)
          line(side*104,93,side*100,156)
        }
        line(-13,-17,13,-17,ink,12)
        line(-19,33,0,41);line(0,41,19,33)
        layer(-43,-127,-.14,()=>{
          rect(-77,-39,154,74,'#243958')
          g.beginPath();g.moveTo(-137,-39);g.lineTo(0,-87);g.lineTo(137,-39);g.lineTo(0,7);g.closePath();paint('#345074')
          line(114,-33,120,33,'#ffd450',8)
        })
      })
      rect(103,496,475,100,'#ba774c')
      rect(75,468,531,44,'#efb27a')
    }
  }
}
