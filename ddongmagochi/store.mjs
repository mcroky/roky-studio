import { step,today } from './rules.mjs'

const DATABASE='roky-scholar-01'
function open(){
  return new Promise((resolve,reject)=>{
    let blocked=false
    const request=indexedDB.open(DATABASE,1)
    request.onupgradeneeded=()=>request.result.createObjectStore('room')
    request.onerror=()=>reject(request.error)
    request.onblocked=()=>{blocked=true;reject(new Error('Database in use'))}
    request.onsuccess=()=>{
      if(blocked){request.result.close();return}
      request.result.onversionchange=()=>request.result.close()
      resolve(request.result)
    }
  })
}
function commit(db,op,pet){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('room','readwrite')
    const table=tx.objectStore('room')
    const get=table.get('life')
    let next,problem
    get.onsuccess=()=>{
      try{
        next=step(get.result,op,today(),pet)
        if(next.write) table.put(next.record,'life')
      }catch(error){problem=error;tx.abort()}
    }
    tx.oncomplete=()=>resolve(next)
    tx.onabort=()=>reject(problem||tx.error||new Error('Aborted'))
  })
}

export async function openRoom(pet) {
  let db,memory,channel,tail=Promise.resolve()
  try { db=await open() } catch { db=null }
  if(db) try {channel=new BroadcastChannel('ddongmagochi-room-refresh')} catch {}
  return {
    persistent:!!db,
    listen(fn){ if(channel) channel.onmessage=()=>fn() },
    run(op){
      const work=tail.then(async()=>{
        let result
        if(db) result=await commit(db,op,pet)
        else {
          result=step(memory,op,today(),pet)
          if(result.write) memory=result.record
        }
        if(result.write) try { channel?.postMessage(1) } catch {}
        return result
      })
      tail=work.catch(()=>{})
      return work
    }
  }
}
