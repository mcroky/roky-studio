// One deferred browser prompt per offer. Only a user click may spend it.
export function installer(render, direct) {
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
    // Chrome's event is single-use. The Web Install API can be retried on a new tap.
    const run=pending ?? direct;
    if (!run) return render('guide');
    pending=undefined;
    busy=true;
    render('busy');
    let accepted=false;
    try { accepted=await run(); } catch { /* canceled or unavailable */ }
    if (done) return;
    busy=false;
    if (accepted) installed();
    else render('dismissed');
  }
  return {tap,offer,installed,get ready(){return !done && !busy && !!(pending ?? direct);},get done(){return done;}};
}
