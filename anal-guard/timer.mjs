// All durations and clock readings are integer milliseconds.
export const MAX_GAP = 1500;
export function fresh(dt, wall) {
  return dt > 0 && dt <= MAX_GAP && wall >= 0 && wall <= MAX_GAP;
}

export function advance(total, before, now, dt, wall, goal) {
  const elapsed = before && now && fresh(dt, wall) ? total + dt : total;
  return [elapsed, Math.max(0, goal - elapsed)];
}

// Never bridge a pause, an uncertain sample or a suspended system clock.
export function createTimer() {
  let total = 0;
  let previous;
  return {
    get elapsed() { return total; },
    interrupt() { previous = undefined; },
    reset() { previous = undefined; total = 0; },
    sample(count, time, wall, goal) {
      const dt = time - previous?.time;
      const dw = wall - previous?.wall;
      const gap = previous !== undefined && !fresh(dt, dw);
      const [elapsed, remaining] = advance(total, previous?.count, count, dt, dw, goal);
      total = elapsed;
      previous = {time, wall, count};
      return {elapsed, remaining, gap};
    }
  };
}
