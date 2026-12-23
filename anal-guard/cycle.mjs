import {advance, fresh} from './timer.mjs';

// The caller supplies mutually exclusive, confirmed durations in integer ms.
// A zero interval invalidates an incomplete break. Completing a break disarms
// further completions until the next measured sitting interval.
export function stepCycle(elapsed, rest, alerted, sitMs, restMs, goal, required) {
  const next = elapsed + sitMs;
  const held = elapsed > 0 && restMs > 0 && sitMs === 0 ? rest + restMs : 0;
  if (held > 0 && held >= required) return [0, 0, false, true, false];
  const remind = sitMs > 0 && next >= goal && !alerted;
  return [next, held, alerted || remind, false, remind];
}

export function localMidnight(wall) {
  const date = new Date(wall);
  return new Date(date.getFullYear(),date.getMonth(),date.getDate()).getTime();
}

function empty(day) {
  return {day, total:0, longest:0, streak:0, breaks:0, elapsed:0, alerted:false};
}

export function restoreDay(record, wall) {
  const day = localMidnight(wall);
  if (record == null) return empty(day);
  const {total,longest,streak,breaks,elapsed,alerted} = record;
  if (![total,longest,streak,breaks,elapsed,record.day].every(Number.isSafeInteger) ||
      typeof alerted !== 'boolean' || streak < 0 || streak > longest || longest > total ||
      total > 26*3600000 || elapsed < streak || elapsed > 365*86400000 ||
      breaks < 0 || breaks > 10000 || (elapsed === 0 && alerted)) {
    throw new Error('invalid daily record');
  }
  if (record.day !== day) return empty(day);
  return {day,total,longest,streak,breaks,elapsed,alerted};
}

export function createSession(wall, record) {
  let data = restoreDay(record,wall);
  let previous, rest = 0;
  function interrupt() {
    previous = undefined;
    rest = 0;
  }
  function reset() {
    interrupt();
    data.elapsed = data.streak = 0;
    data.alerted = false;
  }
  function rollover(now) {
    const day = localMidnight(now);
    if (day === data.day) return false;
    // Only the daily buckets roll over. Midnight does not qualify as a break.
    data = {...empty(day), elapsed:data.elapsed, alerted:data.alerted};
    return true;
  }
  function observe(kind, time, now, goal, required) {
    const firstOfDay = rollover(now);
    const dt = time - previous?.time;
    const dw = now - previous?.wall;
    const gap = !!previous && !fresh(dt,dw);
    const [sitMs] = advance(0, previous?.kind === 'seat', kind === 'seat', dt, dw, goal);
    const restMs = previous?.kind === 'rest' && kind === 'rest' && !gap ? dt : 0;
    const dailyMs = previous && previous.wall < data.day ? Math.min(sitMs,now-data.day) : sitMs;
    previous = {kind,time,wall:now};
    data.total += dailyMs;
    data.streak += dailyMs;
    data.longest = Math.max(data.longest,data.streak);
    const oldRest = rest;
    let completed, remind;
    [data.elapsed,rest,data.alerted,completed,remind] =
      stepCycle(data.elapsed,rest,data.alerted,sitMs,restMs,goal,required);
    if (completed) {
      data.breaks++;
      data.streak = 0;
    }
    return {gap, firstOfDay, completed, remind, cancelled:oldRest > 0 && !rest && !completed};
  }
  return {interrupt,reset,observe,rollover,
    snapshot: () => ({...data}),
    get elapsed(){ return data.elapsed; },
    get rest(){ return rest; }
  };
}
