// Attach this early, before the two portrait atlases finish loading.
// A captured prompt belongs to this document and is consumed at most once.
export function installFlow(notify=()=>{}) {
  let offered=null, pending=false, installed=false, accepted=false
  const used=new WeakSet()
  function state(){
    if(installed)return 'installed'
    if(pending)return 'busy'
    if(accepted)return 'accepted'
    return offered?'ready':'manual'
  }
  function update(){ notify(state()) }
  function offer(ev){
    ev.preventDefault()
    if(installed||pending||accepted||used.has(ev))return
    offered=ev
    update()
  }
  function finish(){
    installed=true
    offered=null
    pending=false
    accepted=false
    update()
  }
  async function request(){
    if(state()!=='ready') return state()
    const event=offered
    offered=null
    used.add(event)
    pending=true
    update()
    try {
      const result=await event.prompt()
      const answer=result?.outcome ? result : await event.userChoice
      if(!installed && answer?.outcome==='accepted')accepted=true
    } catch {
      // iOS and denied prompts retain visible instructions.
    } finally {
      pending=false
      update()
    }
    return state()
  }
  return {state,offer,finish,request}
}

export function watchInstall(notify){
  const flow=installFlow(notify)
  const standalone=matchMedia('(display-mode: standalone)')
  const detect=()=>{ if(standalone.matches||navigator.standalone===true)flow.finish() }
  window.addEventListener('beforeinstallprompt',flow.offer)
  window.addEventListener('appinstalled',flow.finish)
  standalone.addEventListener?.('change',detect)
  detect()
  return flow
}
