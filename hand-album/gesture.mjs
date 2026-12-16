// U = above, D = below, ? = obscured or within the shoulder band.
// Bit 0 is the left wrist, bit 1 is the right wrist.
export const initialGate = Object.freeze({ locked: 0, pending: 0, lowering: false });

export function step(state, left, right) {
  const up = (left === 'U' ? 1 : 0) | (right === 'U' ? 2 : 0);
  const down = (left === 'D' ? 1 : 0) | (right === 'D' ? 2 : 0);
  if (state.locked) {
    // Keep track of every raised hand, even if a joint disappears.
    const locked = state.locked | up;
    const lowering = (locked & down) === locked;
    const released = lowering && state.lowering;
    return { state: released ? initialGate : { locked, pending: 0, lowering }, flip: false };
  }
  const flip = (state.pending & up) !== 0;
  return {
    state: { locked: flip ? up : 0, pending: flip ? 0 : up, lowering: false },
    flip,
  };
}

export function visible(point) {
  return point && point.visibility >= 0.55 &&
    Number.isFinite(point.x) && Number.isFinite(point.y) &&
    point.x >= 0 && point.x <= 1 && point.y >= 0 && point.y <= 1;
}

export function classify(shoulder, wrist) {
  if (!visible(shoulder) || !visible(wrist)) return '?';
  // y increases downwards. A small neutral band filters jitter.
  if (wrist.y < shoulder.y - 0.035) return 'U';
  if (wrist.y > shoulder.y + 0.035) return 'D';
  return '?';
}

export function observe(points = []) {
  return [classify(points[11], points[15]), classify(points[12], points[16])];
}
