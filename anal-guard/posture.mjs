import {fresh} from './timer.mjs';

const visible = (p, min=.65) => !!p && p.visibility >= min && p.x > 0 && p.x < 1 && p.y > 0 && p.y < 1;
const median = values => values.sort((a,b) => a-b)[Math.floor(values.length/2)];

export function movementLevel(value) {
  return Number.isInteger(value) && value >= 1 && value <= 5 ? value : 3;
}

// Signed rise, size ratio and absolute horizontal displacement in thousandths.
// The slider affects only the seated range. Even at 5, rise 471..499 stays uncertain.
export function classify(rise, scale, offset, reliable, level = 3) {
  if (!reliable) return 'unknown';
  if (rise >= 500 && offset <= 360 && scale >= 700 && scale <= 1300) return 'standing';
  const shift = movementLevel(level) - 3;
  if (offset <= 360 + 60*shift && rise >= -650 - 100*shift && rise <= 380 + 45*shift &&
      scale >= 580 - 50*shift && scale <= 1500 + 100*shift) return 'sitting';
  return 'unknown';
}

function shoulders(points, aspect) {
  const a = points[11], b = points[12];
  if (!visible(a,.42) || !visible(b,.42)) return;
  const width = Math.abs(a.x - b.x) * aspect;
  if (width < .1 || width > 1.5 || Math.abs(a.y-b.y) > width*.55) return;
  const strong = visible(a) && visible(b);
  const face = [0,2,5,7,8].some(i=>visible(points[i],.6));
  if (!strong && !(face && (visible(a) || visible(b)))) return;
  return {x:(a.x+b.x)/2, y:(a.y+b.y)/2, width, strong, face};
}

// The baseline stays fixed until an explicit restart. No images or pose arrays are retained.
export function postureTracker(autoLaunch=false) {
  let base, last, candidate, since, exitAt, confirmed, confirmedAt, unsureSince;
  let samples = [];
  function interrupt() {
    last = candidate = exitAt = confirmed = confirmedAt = unsureSince = undefined;
    samples = [];
  }
  function observe(points, time, wall, aspect, level = 3) {
    if (last && !fresh(time-last.time,wall-last.wall)) interrupt();
    last = {time,wall};
    const body = points && shoulders(points, aspect);
    if (!base) {
      // Without a deliberate seated start, reject high, far or off-centre shoulders.
      const seatedCandidate = body?.strong && body.y>=.38 && body.y<=.9 &&
        body.width>=.18 && Math.abs(body.x-.5)<=.23;
      if (!body?.face || Math.abs(body.x-.5) > .30 || body.y < .20 || (autoLaunch && !seatedCandidate)) {
        samples = [];
        return 'align';
      }
      const first = samples[0];
      if (first && (Math.abs(body.y-first.y) > .085 || Math.abs(body.width/first.width-1) > .3)) samples = [];
      samples.push({...body, time});
      if (time - samples[0].time < 3000 || samples.length < 10) return 'calibrating';
      base = {x:median(samples.map(p=>p.x)), y:median(samples.map(p=>p.y)), width:median(samples.map(p=>p.width))};
      samples = [];
      confirmed = candidate = 'sitting';
      confirmedAt = time;
      since = time - 800;
      return 'sitting';
    }

    let next = 'unknown';
    if (body) {
      // A distant user's small shoulders must not amplify ordinary movements.
      const rise = Math.round(1000 * (base.y - body.y) / Math.max(.32,base.width));
      const scale = body.width / base.width;
      const offset = Math.abs(body.x-base.x);
      const lateral = Math.abs(body.x-.5) > .28 && offset > .18;
      exitAt = lateral && body.strong && scale >= .6 && scale <= 1.4 ? time : undefined;
      next = classify(rise, Math.round(scale*1000), Math.round(offset*1000),
        body.strong || (body.face && rise < 500), level);
    } else if (points === undefined && exitAt != null &&
               (time-exitAt <= 1500 || candidate === 'away')) {
      // Only sustained absence following a visible lateral exit suggests an empty seat.
      next = 'away';
    } else {
      exitAt = undefined;
    }
    if (next !== candidate) { candidate = next; since = time; }
    // Reacquiring the same pose after a brief glitch needs no second dwell.
    // Unconfirmed frames still return unknown, so the timer cannot bridge them.
    const resumed = next === confirmed && next !== 'away' && time-confirmedAt <= 800;
    if (next !== 'unknown' && (resumed || time-since >= (next === 'away' ? 4000 : 800))) {
      confirmed = next;
      confirmedAt = time;
      unsureSince = undefined;
      return next;
    }
    unsureSince ??= time;
    return 'unknown';
  }
  return {observe,interrupt,
    get calibrated() { return !!base; },
    get checking() { return unsureSince != null && last.time-unsureSince < 1500; },
    get progress() { return samples.length ? Math.min(1,(last.time-samples[0].time)/3000) : 0; }
  };
}
