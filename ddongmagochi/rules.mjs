// Web extensions for the shared Kotlin/JS companion. All dates are local civil days.
export const habits = Object.freeze(['SIP','WALK','RISE','EAT','EASE','EXIT'])
export const thresholds = Object.freeze([0,1,3,5,8,12,19,28,40,56])
export const costumes = Object.freeze([0,1,1,2,2,3,3,4,4,5])
export const giftDays = Object.freeze([1,2,3,4,5,7,10,14,21,28,42,56])
export const items = Object.freeze(['lamp','fern','sunset','books','mobile','moon','fish','clock','owl','bunting','orbit','trophy'])
export const looks = Object.freeze(['bow','pillow','shades','winter','faceB'])
export const cap = 4
export const today = (now = new Date()) => Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())/86400000)
const isDay = n => Number.isSafeInteger(n) && Math.abs(n) <= 100000000
const mask = (n,max) => Number.isInteger(n) && n>=0 && n<=max
const requireState = valid => { if(!valid) throw new Error('INVALID_GAME_SAVE') }
const bit = i => 1 << i

export function dayCredit(count) { return Math.min(cap, count) }
export function career(hearts) {
  const rank = thresholds.filter(t=>hearts>=t).length-1
  const base = thresholds[rank]
  const next = thresholds[rank+1] ?? base
  return {rank, costume:costumes[rank], base, next, left:Math.max(0,next-hearts),
    fraction: rank===9 ? 1 : (hearts-base)/(next-base)}
}
export function giftCount(days) { return giftDays.filter(t=>days>=t).length }
export function discoveries(easeDays, exitDays, days) {
  return (easeDays>=3 ? 1 : 0) | (exitDays>=3 ? 2 : 0) | (days>=7 ? 4 : 0) | (days>=28 ? 8 : 0)
}

function fresh(day,epoch=0) {
  return {version:2,epoch,born:day,marks:{},archive:0,extras:0,gifts:0,room:0,focus:'SIP'}
}

// The original single-file game used the same room/life key with no version.
// Migration is additive. Reject unknown versions or damaged data without rewriting them.
export function decode(raw,day) {
  requireState(isDay(day))
  if(raw===undefined) return fresh(day)
  requireSaveShape(raw)
  const r={...fresh(day),...raw}
  requireState(isDay(r.born) && mask(r.archive,255) && mask(r.extras,15) &&
    mask(r.gifts,4095) && mask(r.room,4095) && (r.room & ~r.gifts)===0 &&
    Number.isSafeInteger(r.epoch) && r.epoch>=0 && r.epoch<Number.MAX_SAFE_INTEGER &&
    habits.includes(r.focus) && r.marks && Object.getPrototypeOf(r.marks)===Object.prototype)
  r.marks={}
  for(const [date,marks] of Object.entries(raw.marks)){
    requireState(isDay(+date) && String(+date)===date && Array.isArray(marks) &&
      [...marks].every(key => habits.includes(key)))
    if(marks.length) r.marks[date]=[...new Set(marks)]
  }
  for(const name of looks) requireState(r[name]===undefined || typeof r[name]==='boolean')
  return r
}

export function stats(record,day){
  let hearts=0,days=0,last=null,weekDays=0,weekChecks=0
  const counts=habits.map(()=>0),weekCounts=habits.map(()=>0)
  const week=Array.from({length:7},(_,i)=>({day:day-6+i,marks:[]}))
  for(const [d,marks] of Object.entries(record.marks)){
    if(!marks.length) continue
    hearts+=dayCredit(marks.length)
    days++
    last=Math.max(last??+d,+d)
    const here = +d>=day-6 && +d<=day
    if(here) {
      week[+d-day+6].marks=[...marks]
      weekDays++
      weekChecks+=marks.length
    }
    for(const key of marks){
      counts[habits.indexOf(key)]++
      if(here) weekCounts[habits.indexOf(key)]++
    }
  }
  const checked=new Set(record.marks[day]||[])
  const gap=Math.max(0,day-(last??record.born))
  return {hearts,days,last,weekDays,weekChecks,counts,week,weekCounts,checked,gap,level:career(hearts)}
}

export function equip(room,i){
  // The two window backgrounds are mutually exclusive.
  const on=!(room & bit(i))
  const clear=on && i===2 ? bit(5) : on && i===5 ? bit(2) : 0
  return (room & ~clear) ^ bit(i)
}

// Exactly one transaction calls step on its own current snapshot. No DOM, timers or I/O here.
export function step(raw,op,day,pet) {
  let record=decode(raw,day)
  const stale=op.type!=='read' && op.epoch!==record.epoch
  const previous=record.archive | (record.extras<<8)
  const oldGifts=record.gifts
  let effect=stale ? 'STALE':'IGNORE'
  let credit=0
  if(!stale){
    switch(op.type) {
      case 'reset':
        record=fresh(day,record.epoch+1)
        effect='RESET'
        break
      case 'care': {
        requireState(isDay(op.day) && habits.includes(op.key) && typeof op.on==='boolean')
        const active=new Set(record.marks[op.day]||[])
        const before=dayCredit(active.size)
        effect=pet.care(active.has(op.key),op.on)
        if(effect==='SAVE') active.add(op.key)
        if(effect==='REMOVE') active.delete(op.key)
        if(active.size) record.marks[op.day]=[...active]
        else delete record.marks[op.day]
        credit=dayCredit(active.size)-before
        break
      }
      case 'goal':
        requireState(habits.includes(op.key))
        record.focus=op.key
        effect='GOAL'
        break
      case 'look':
        requireState(looks.includes(op.key) && typeof op.on==='boolean')
        record[op.key]=op.on
        effect='LOOK'
        break
      case 'item': {
        const index=items.indexOf(op.key)
        if(index>=0 && typeof op.on==='boolean' && (record.gifts & bit(index))) {
          if(Boolean(record.room & bit(index))!==op.on) record.room=equip(record.room,index)
          effect='ITEM'
        }
        break
      }
      case 'read': case 'specs': break
      default: throw new Error('INVALID_COMMAND')
    }
  }
  const snapshot=stats(record,day)
  const {days,hearts,counts,checked,gap}=snapshot
  const specs=!stale && op.type==='specs' && gap<7 ? 5 : 0
  const book=pet.story(gap,hearts,...counts.slice(0,4),habits.slice(0,4).every(k=>checked.has(k)),specs,record.archive)
  // A stale tab may refresh but cannot claim or change the new generation.
  if(!stale){
    record.archive=book.archive
    record.extras|=discoveries(counts[4],counts[5],days)
    record.gifts|=(1<<giftCount(days))-1
  }
  const archive=record.archive | (record.extras<<8)
  const newGifts=record.gifts & ~oldGifts
  const added=archive & ~previous
  const write=!stale && (raw?.version!==2 || added!==0 || newGifts!==0 ||
     ['RESET','SAVE','REMOVE','GOAL','LOOK','ITEM'].includes(effect))
  return {...snapshot,day,record,archive,added,newGifts,effect,credit,write,state:book.state}
}

// Supply defaults only to the original unversioned format. A truncated record
// must never be mistaken for a new room or a reset to epoch zero.
function requireSaveShape(raw){
  requireState(raw && Object.getPrototypeOf(raw)===Object.prototype &&
    isDay(raw.born) && raw.marks && mask(raw.archive,255))
  if(raw.version===undefined)return
  requireState(raw.version===2 &&
    ['epoch','extras','gifts','room','focus'].every(k=>Object.hasOwn(raw,k)) &&
    !((raw.room & bit(2)) && (raw.room & bit(5))))
}
