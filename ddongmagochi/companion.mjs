import {t,title,lang} from './strings.mjs'
import {habits} from './rules.mjs'
import {toyJokes} from './art.mjs'

const node=id=>document.getElementById(id)
const hints=['머리를 쓱쓱! 논문에 윤기가 나.', '여기 손! 공동 연구 할 사람?', '나랑 안경 중 누가 본체일까? 톡!', '볼 세 번에 웃음 한 사발!', '내 발도 출근했어. 톡 해 볼래?', '창가에 연구비를 숨겼나…', '런닝을 톡! 점프 논문 발표할게.']
const words={IDLE:'petIdle',WAVE:'pet_arrive',STRETCH:'pet_rise',GLASSES:'pet_leaf',HIGH_FIVE:'pet_five',NAP:'pet_sleep',QUIET:'pet_sleep'}
const ranks={2:'조교 됐어. 출석부에 나밖에 없어.',4:'황금변 수사관 출동! 용의자는 카레야.',6:'방석 연구소장 취임! 직원은 나랑 솜뭉치 둘.',8:'박사과정 입학! 논문 초록은 초록색으로 썼어.'}

export function companion(pet,unlockGlasses){
  const canvas=node('dunduni'),line=node('bubble')
  const turns=new Map()
  let ghostTurn=0, glasses=0, status='HAPPY',current, ready=false,paused=false, follow=null
  let reduced=false,bow=false,pillow=false,faceB=false,shades=false,winter=false
  function joke(action){
    const i=status==='GHOST'?ghostTurn++:(turns.get(action)??0)
    turns.set(action,i+1)
    if(lang!=='ko') return t(status==='GHOST'?'pet_ghost':status==='SULK'&&i%2===0?'pet_grump':words[action]||'pet_'+action.toLowerCase())
    if(status==='HAPPY' && action==='IDLE' && current && i%4===2){
      if(current.checked.has('EXIT'))return '오늘 변기랑 헤어지고 나니 자유 시간이 생겼어.'
      if(current.checked.has('EASE'))return '아까 힘 뺀 김에 넥타이도 풀었어. 아, 없지.'
      if(current.checked.has(current.record.focus))return '약속 지킨 거 기억해. 나도 방석에 도장 쾅!'
      if(current.weekDays>=2)return '일지에 도장 '+current.weekDays+'개. 내 발도장 아닌 거 맞지?'
    }
    return pet.quip(action,i,shades,winter,...habits.slice(0,4).map(k=>!!current?.checked.has(k)))
  }
  function touch(action){
    speak(joke(action))
    if(action==='GLASSES' && current && current.hearts>0 && glasses<5 && status!=='GHOST'){
      glasses++
      if(glasses===5)unlockGlasses()
    }
    if(action==='HIGH_FIVE'||action==='TICKLE')sparkle('✦')
  }
  function sparkle(symbol){
    if(reduced)return
    const effect=document.createElement('span')
    effect.textContent=symbol
    node('delight').replaceChildren(effect)
    setTimeout(()=>effect.remove(),1900)
  }
  let pointer=null, held=false, lastX=0, lastY=0, from=0
  let lastFrame=0, hiddenAt=0, next=0, prev='', hint=0, keepUntil=0
  const speak=(s,ms=2900)=>{ if (s && line.textContent!==s) line.textContent=s;keepUntil=performance.now()+ms }
  const hintText=()=>hints[hint++%hints.length]
  function request(){ if(ready&&!next&&!document.hidden&&!paused) next=requestAnimationFrame(draw) }
  function render(seconds){
    const merit=[2,4,6,8].includes(current.level.rank)
    return pet.renderStudio(seconds,bow,pillow,faceB,shades,winter,merit,!!(current.record.room&32))
  }
  function draw(t){
    next=0
    if (!inView || document.hidden || paused) {lastFrame=0;return}
    const action=render(lastFrame===0?0:Math.min(.1,(t-lastFrame)/1000))
    lastFrame=t
    if(follow && t>=follow.after){const nextMove=follow.move;follow=null;pet.show(nextMove)}
    if(action!==prev){
      if(['YAWN','NAP','WAKE'].includes(action)||action==='PET'&&held) speak(joke(action),2400)
      else if(['LOOK','WAVE','STRETCH','KICK'].includes(action)&&t>keepUntil) speak(joke(action),2400)
      prev=action
      canvas.dataset.action=action
    }
    if(t>keepUntil && !held && action==='IDLE'){speak(joke('IDLE'),7400)}
    if((!reduced||held||follow||action!=='IDLE') && inView)request()
    else lastFrame=0
  }
  function cancel(){
    follow=null
    const id=pointer
    pointer=null
    held=false
    if(id!==null && canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id)
    pet.cancel()
    request()
  }
  function configure(){
    cancel()
    document.body.classList.toggle('still',reduced)
    pet.configure(reduced)
    request()
  }
  function play(kind) { cancel();touch(pet.show(kind));request() }
  const coords=e=>{
    const r=canvas.getBoundingClientRect()
    return [(e.clientX-r.left)*1536/r.width,(e.clientY-r.top)*1024/r.height]
  }
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0 || !e.isPrimary || pointer!==null) return
    const [x,y]=coords(e)
    follow=null
    pointer=e.pointerId
    from=e.clientY
    lastX=x;lastY=y
    canvas.setPointerCapture(pointer)
    held=pet.inside(x,y)
    if(held) touch(pet.down(x,y))
    request()
  })
  canvas.addEventListener('pointermove',e=>{
    const [x,y]=coords(e)
    if(e.pointerId!==pointer){
      if(pointer===null && e.pointerType==='mouse'){
        pet.glance(x,y)
        canvas.dataset.here=pet.inside(x,y)?'yes':'no'
      }
      return
    }
    if(held){
      if(x < -90||x>1626||y < -100||y>1124){cancel();return}
      pet.stroke(x,y)
      request()
    } else if(Math.abs(e.clientY-from)>6){
      window.scrollBy(0,from-e.clientY)
      from=e.clientY;lastX=-1
    }
  })
  canvas.addEventListener('pointerup',e=>{
    if(e.pointerId!==pointer) return
    if(!held&&lastX>=0) touch(pet.down(lastX,lastY))
    pet.up()
    held=false;pointer=null;request()
  })
  for(const type of ['pointercancel','lostpointercapture']) canvas.addEventListener(type,e=>{
    if(e.pointerId===pointer) cancel()
  })
  canvas.addEventListener('contextmenu',e=>e.preventDefault())
  const keys={'1':'GLASSES','2':'CHEEK','3':'JUMP','4':'HIGH_FIVE','5':'KICK','6':'TICKLE'}
  canvas.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
    if(keys[e.key]){e.preventDefault();play(keys[e.key])}
    else if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();cancel();pet.down(e.key==='ArrowLeft'?105:1340,375);pet.up();speak(joke('LOOK'));request()
    } else if(e.key===' '||e.key==='Enter'){e.preventDefault();play('PET')}
  })
  canvas.addEventListener('click',e=>{if(!e.detail && !e.pointerType)play('PET')})
  node('talk').onclick=()=>{play('WAVE');if(status==='HAPPY')speak(lang==='ko'?hintText():t('petIdle'),5100)}
  let inView=true
  new IntersectionObserver(entries=>{
    inView=entries[0].isIntersecting
    if(!inView){cancelAnimationFrame(next);next=0;lastFrame=0}
    else request()
  }).observe(canvas)
  window.addEventListener('blur',cancel)
  const fit=()=>{
    const w=Math.min(1900,Math.max(480,Math.round(canvas.clientWidth*devicePixelRatio*1.15)))
    if(w!==canvas.width){canvas.width=w;canvas.height=Math.round(w*2/3);if(ready)render(0);request()}
  }
  new ResizeObserver(fit).observe(canvas)


  function rankJoke(){
    const rank=current.level.rank
    if(lang!=='ko')return rank===0?t('pet_arrive'):t('rankUp',title(rank))
    return ranks[rank]||pet.levelTalk[current.level.costume]
  }
  function sync(snapshot,op,prev){
    current=snapshot
    const r=current.record
    status=current.state
    pet.applyStory(status)
    bow=!!r.bow;pillow=!!r.pillow;faceB=!!r.faceB;shades=!!r.shades;winter=!!r.winter
    pet.progress(current.hearts)
    if(!current.hearts)glasses=0
    ready=true
    if(!prev||r.epoch!==prev.record.epoch){
      turns.clear();ghostTurn=glasses=0
      cancel();pet.show('ARRIVE')
      speak(status!=='HAPPY'||current.hearts?joke('ARRIVE'):rankJoke(),5400)
    }else if(current.effect==='SAVE'||current.effect==='REPLAY'){
      const up=current.level.rank>prev.level.rank
      const name=op.key
      cancel()
      const action=pet.show(name==='EXIT'?'RISE':name==='EASE'?'REST':name)
      if(name==='EXIT'&&!reduced)follow={move:'WALK',after:performance.now()+1270}
      if(name==='EASE'||name==='EXIT')sparkle(name==='EASE'?'〰':'➜')
      const words=name==='EXIT'?t('quip5'):name==='EASE'?t('quip4'):joke(action)
      speak(prev.state==='GHOST'?t('revived'):words,4000)
      if(current.credit>0)pet.reward(up)
      if(up&&prev.state!=='GHOST'){
        const before=keepUntil
        setTimeout(()=>{if(keepUntil===before&&!paused&&r.epoch===current.record.epoch&&current.level.rank===snapshot.level.rank)speak(rankJoke(),3800)},3150)
      }
    }else if(current.state!==prev.state||prev.day!==current.day){
      play('WAVE')
    }else if(['LOOK','ITEM'].includes(current.effect))play('GIFT')
    if(!prev || paused){fit();render(0)}
    request()
  }
  return {
    sync,
    reduce(value){reduced=value;configure()},
    pause(value){
      if(value){paused=true;cancel();cancelAnimationFrame(next);next=0;lastFrame=0}
      else {paused=false;if(ready)render(0);request()}
    },
    translate(){if(ready)speak(joke('ARRIVE'))},
    toy(index){
      play('GIFT')
      if(status==='HAPPY'&&lang==='ko')speak(toyJokes[index],4800)
      sparkle('✦')
    }
  }
}
