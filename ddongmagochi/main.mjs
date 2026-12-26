import {habits,items,today,dayCredit} from './rules.mjs'
import {openRoom} from './store.mjs'
import {watchInstall} from './install.mjs'
import {t,title,short,tip,lang,setLanguage,getPref,setPref} from './strings.mjs'
import {companion} from './companion.mjs'
import {icon,scenery} from './art.mjs'
import {notebook} from './book.mjs'

const node=id=>document.getElementById(id)
const pet=window.dunduniPlayer
const media=matchMedia('(prefers-reduced-motion: reduce)')
const phone=matchMedia('(max-width: 700px)')
const compact=matchMedia('(max-width: 900px)')
let book,room,snapshot,editing=false,timer,decoration='',lastVisit=false
let reduced=getPref('reduce')===null?media.matches:getPref('reduce')==='1'
let returnFromGuard=false
try{returnFromGuard=sessionStorage.getItem('ddongmagochi.guard')==='visit'}catch{}
const flow=watchInstall(()=>{book?.installChanged();installLabel()})
// A direct browser installation API can precede beforeinstallprompt. Offer it
// as one single-use event. Only a press of the installation button invokes it.
if(flow.state()==='manual'&&typeof navigator.install==='function'){
  flow.offer({
    preventDefault(){},
    async prompt(){
      await navigator.install()
      flow.finish()
      return {outcome:'accepted'}
    }
  })
}
function installLabel(){
  node('install-label').textContent=t(phone.matches?'toHome':'phoneQR')
}
function finishVisit(){
  lastVisit=returnFromGuard=false
  node('returned').hidden=true
  try{sessionStorage.removeItem('ddongmagochi.guard')}catch{}
}
const actor=companion(pet,()=>run({type:'specs'}))
book=notebook({
  pet,flow,actor,current:()=>snapshot,run,settings:()=>reduced,finishVisit,
  changeMotion:value=>{reduced=value;setPref('reduce',value?'1':'0');actor.reduce(reduced)}
})
phone.addEventListener?.('change',installLabel)
// Put the care controls right after the companion on small screens.
function arrange(){
  const nav=document.querySelector('#game nav')
  if(compact.matches)document.querySelector('aside').insertBefore(nav,document.querySelector('.guard'))
  else document.querySelector('.play').append(nav)
}
compact.addEventListener?.('change',arrange)
arrange()
media.addEventListener?.('change',e=>{if(getPref('reduce')===null){reduced=e.matches;actor.reduce(reduced)}})
function showError(key){
  node('problem').hidden=false
  node('problem').textContent=t(key)
}
function initLanguage(){
  setLanguage(lang)
  document.title=t('title')+' · '+t('sub')+' | Roky Studio'
  node('lang').value=lang
  node('lang-code').textContent=lang.toUpperCase()
  for(const el of document.querySelectorAll('[data-t]'))el.textContent=t(el.dataset.t)
  for(const el of document.querySelectorAll('[data-label]')){
    el.setAttribute('aria-label',t(el.dataset.label))
    el.title=t(el.dataset.label)
  }
  for(const a of document.querySelectorAll('a[target="_blank"]')){
    a.title=t('newtab')
    a.setAttribute('aria-label',a.textContent.trim().replace(/\s+/g,' ')+' · '+t('newtab'))
  }
  if(room&&!room.persistent)showError('temporary')
  installLabel()
}
node('lang').onchange=e=>{
  setLanguage(e.target.value);initLanguage()
  if(snapshot){paint();actor.translate()}
  book.sync()
}
function updateGoals(s){
  const focus=s.record.focus
  const kept=s.checked.has(focus)
  node('promise-title').textContent=t(kept?'kept':habits.indexOf(focus)>=4?'optional':'goal')
  node('promise-name').textContent=short(focus)
  node('promise').classList.toggle('kept',kept)
  node('tip').textContent=kept?t('focusWin'):tip(focus)
  node('promise').title=t('switchGoal')
  node('week-summary').textContent=s.weekDays?t('habitSummary',s.weekDays):t('timeToStart')
  node('marks').innerHTML=s.week.map(d=>'<i class="'+(d.marks.length?'logged':'')+'">'+(d.marks.length?icon('check'):'')+'</i>').join('')
  node('optional-note').textContent=t('optional')
  node('optional-tag').textContent=t('optionalShort')
  node('edit').hidden=s.checked.size===0
  node('edit').textContent=t(editing?'done':'edit')
  node('edit').setAttribute('aria-pressed',String(editing))
  node('instruction').textContent=t(editing?'editing':'instruction')
  const earned=dayCredit(s.checked.size)
  node('limit').textContent=t(earned===4?'full':'limit')
  node('hearts').innerHTML=earned?'<i class="filled">'+icon('heart')+'</i> +'+earned:''
  node('hearts').hidden=earned===0
  node('hearts').setAttribute('aria-label',t('hearts',earned))
  node('care').classList.toggle('editing',editing)
  for(const key of habits){
    const button=node('care-'+key),done=s.checked.has(key)
    button.setAttribute('aria-pressed',String(done))
    button.disabled=editing&&!done
    button.dataset.target=!editing&&focus===key?'yes':'no'
    button.title=tip(key)
    button.querySelector('span').textContent=t(key)
    button.querySelector('b').innerHTML=done?icon(editing?'close':'check'):''
  }
}
function paint(){
  const s=snapshot,r=s.record,l=s.level
  node('lv').textContent='Lv.'+(l.rank+1)
  node('rank').textContent=node('speaker').textContent=title(l.rank)
  node('speaker').dataset.level=node('lv').textContent
  node('total').innerHTML=icon('heart')+s.hearts
  node('total').setAttribute('aria-label',t('hearts',s.hearts))
  node('bar').style.width=l.fraction*100+'%'
  node('remaining').textContent=l.rank===9?t('doctor'):t('next',title(l.rank+1),l.left)
  node('days').textContent=s.days?t('days',s.days):t('meet')
  for(const [id,bits] of [['owned',r.gifts],['found',s.archive]]){
    const n=bits.toString(2).split('1').length-1
    node(id).textContent=id==='found'?String(n):n+'/12'
    node(id).hidden=id==='found'&&n===0
  }
  const scene=r.room+'|'+lang
  if(scene!==decoration){
    decoration=scene
    const {elements,controls}=scenery(r.room)
    node('decor').innerHTML=elements
    node('toys').innerHTML=controls
    node('scene').dataset.window=r.room&32?'night':r.room&4?'sunset':'day'
    node('scene').classList.toggle('lamp-on',!!(r.room&1))
  }
  document.body.dataset.mood=s.state
  node('mood').hidden=s.state==='HAPPY'
  node('mood').textContent=s.state==='HAPPY'?'':t(s.state.toLowerCase())
  node('returned').hidden=!returnFromGuard
  updateGoals(s)
}
function notice(msg,link){
  const tray=node('notice')
  clearTimeout(timer)
  tray.replaceChildren(document.createTextNode(msg))
  if(link){
    const button=document.createElement('button')
    button.dataset.open=link
    button.textContent=t(link)+' ›'
    button.onclick=()=>tray.hidden=true
    tray.append(button)
  }
  tray.hidden=false
  timer=setTimeout(()=>tray.hidden=true,link?5500:2700)
}
function report(s,prev){
  const parts=[]
  let link
  if(s.effect==='STALE'){notice(t('stale'));return}
  if(s.effect==='REPLAY'){notice(t('replay'));return}
  if(s.effect==='REMOVE'){notice(t('removed'));return}
  if(s.effect==='SAVE'){
    parts.push(s.credit?'+1 ♥':t('check'))
    if(prev&&s.level.rank>prev.level.rank)parts.push(t('rankUp',title(s.level.rank)))
  }
  if(s.newGifts){
    const i=31-Math.clz32(s.newGifts)
    parts.push(t('unlocked',t('g'+i)))
    link='dress'
  }
  if(s.added){parts.push(t('newEnd'));link='album'}
  if(parts.length)notice(parts.join('  ·  '),link)
}
async function run(op={type:'read'}){
  if(!room)return
  const request={...op,epoch:snapshot?.record.epoch,day:today()}
  let s
  try{s=await room.run(request)}catch(error){
    node('loading').hidden=true
    showError('issue')
    return
  }
  if(room.persistent)node('problem').hidden=true
  const prev=snapshot
  if(!prev||s.day!==prev.day||s.record.epoch!==prev.record.epoch||!s.checked.size||op.type==='care')editing=false
  if(prev&&s.record.epoch!==prev.record.epoch){book.close();finishVisit();node('notice').hidden=true}
  snapshot=s
  node('game').hidden=false
  node('loading').hidden=true
  paint()
  actor.sync(s,op,prev)
  if(book.view()&&book.view()!=='install'&&(book.view()!=='movie'||s.archive!==prev?.archive))book.sync()
  report(s,prev)
}
node('edit').onclick=()=>{editing=!editing;updateGoals(snapshot)}
node('care').addEventListener('click',e=>{
  const btn=e.target.closest('[data-care]')
  if(!btn||!snapshot)return
  if(editing&&snapshot.day!==today()){editing=false;run();return}
  run({type:'care',key:btn.dataset.care,on:!editing})
})
node('toys').addEventListener('click',e=>{
  const target=e.target.closest('[data-toy]')
  if(!target)return
  const i=+target.dataset.toy
  actor.toy(i)
  if(!reduced){
    const toy=node('decor').querySelector('.item-'+items[i])
    toy.classList.remove('tapped')
    void toy.offsetWidth
    toy.classList.add('tapped')
  }
})
node('guard').onclick=()=>{
  returnFromGuard=true
  lastVisit=true
  node('returned').hidden=false
  try{sessionStorage.setItem('ddongmagochi.guard','visit')}catch{}
}
function visit(){
  const hash=location.hash
  if(hash==='#install'){
    if(flow.state()!=='installed')book.open('install')
    history.replaceState(null,'',location.pathname+location.search)
  }else if(hash==='#break'&&snapshot){
    book.open('returned')
    history.replaceState(null,'',location.pathname+location.search)
  }
}
window.addEventListener('hashchange',visit)
let waking=false
async function wake(){
  if(!snapshot||document.hidden||waking)return
  waking=true
  try{
    await run()
    if(returnFromGuard&&lastVisit&&!book.view()){
      lastVisit=false
      book.open('returned')
    }
  }finally{waking=false}
}
window.addEventListener('focus',wake)
window.addEventListener('pageshow',e=>{if(e.persisted)wake()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()})
setInterval(()=>{if(!document.hidden&&snapshot?.day!==today())wake()},15000)

async function start(){
  for(const el of document.querySelectorAll('[data-i]'))el.innerHTML=icon(el.dataset.i)
  const control=k=>'<button class="act '+k+'" id="care-'+k+'" data-care="'+k+'"'+
    (k==='EASE'||k==='EXIT'?' aria-describedby="optional-note"':'')+'>'+icon(k)+'<span></span><b></b></button>'
  node('care').innerHTML=habits.slice(0,4).map(control).join('')+
    '<p class="optional-bar"><strong id="optional-note"></strong><span id="optional-tag"></span></p>'+
    habits.slice(4).map(control).join('')
  initLanguage()
  visit()
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('./worker.js',{scope:'./',updateViaCache:'none'})
      .then(()=>navigator.serviceWorker.ready).then(reg=>{
        if(reg.scope===new URL('./',location.href).href){book.offlineReady()}
      }).catch(()=>{})
  }
  if(typeof pet?.studioActor!=='function')throw Error('Missing studio engine')
  await Promise.all([node('face-a').decode(),node('face-b').decode()])
  actor.reduce(reduced)
  room=await openRoom(pet)
  room.listen(()=>run())
  if(!room.persistent)showError('temporary')
  await run()
  visit()
}
start().catch(()=>{node('loading').hidden=true;showError('startError')})
