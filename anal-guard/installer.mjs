// One deferred browser prompt per offer. Only a user click may spend it.
export function installer(render) {
  let pending, busy=false, done=false;
  function installed() {
    if (done) return;
    done=true;
    busy=false;
    pending=undefined;
    render('installed');
  }
  function offer(prompt) {
    if (done) return;
    pending=prompt;
    if (!busy) render('ready');
  }
  async function tap() {
    if (done || busy) return;
    if (!pending) return render('guide');
    const run=pending;
    pending=undefined;
    busy=true;
    render('busy');
    let accepted=false;
    try { accepted=await run(); } catch { /* show browser menu instructions */ }
    if (done) return;
    busy=false;
    if (accepted) installed();
    else render('guide');
  }
  return {tap,offer,installed,get ready(){return !!pending && !busy;},get done(){return done;}};
}
