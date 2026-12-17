// Original, dependency-free presentation math. Positions are in world units.
export const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
export function handPose(i, count, x, time, height, selected = false, reduced = false) {
  if (!Number.isInteger(i) || !Number.isInteger(count) || count < 1 || i < 0 || i >= count) {
    throw new RangeError("card index must be inside a nonempty hand");
  }
  const q = (i - (count - 1) / 2) / count;
  return {
    y: Math.abs(.5 * q) - .2 - (selected ? .2 * height : 0) + (reduced ? 0 : .03 * Math.sin(.666 * time + x)),
    angle: .2 * q + (reduced ? 0 : .02 * Math.sin(2 * time + x))
  };
}
export function trackPose(s, target, realStep, moveStep = realStep, reduced = false) {
  if (reduced) return { ...target, dx: 0, dy: 0, da: 0, ds: 0 };
  if (realStep <= 0 || moveStep <= 0) return { ...s };
  const mix = (previous, desired, rate) => desired + (previous - desired) * Math.exp(-rate * realStep);
  let dx = mix(s.dx || 0, 35 * moveStep * (target.x - s.x), 50);
  let dy = mix(s.dy || 0, 35 * moveStep * (target.y - s.y), 50);
  const cap = 70 * moveStep, distance = Math.hypot(dx, dy);
  if (distance > cap) { dx *= cap / distance; dy *= cap / distance; }
  const da = mix(s.da || 0, target.angle + .015 * dx / moveStep - s.angle, 190);
  const ds = mix(s.ds || 0, target.scale - s.scale, 60);
  const landed = Math.abs(target.x - s.x) < .01 && Math.abs(target.y - s.y) < .01 && Math.abs(dx) < .01 && Math.abs(dy) < .01;
  return { x: landed ? target.x : s.x + dx, y: landed ? target.y : s.y + dy, angle: s.angle + da, scale: s.scale + ds, dx: landed ? 0 : dx, dy: landed ? 0 : dy, da, ds };
}
export function impact(time, amplitude = .4, angleAmplitude = amplitude * .6, reduced = false) {
  if (reduced || time < 0 || time >= .4) return { scale: 0, angle: 0 };
  const left = 1 - time / .4;
  return { scale: amplitude * Math.sin(50.8 * time) * left ** 3, angle: angleAmplitude * Math.sin(40.8 * time) * left ** 2 };
}
export function flip(time, reduced = false) {
  return reduced ? { width: 1, back: false } :
    { width: clamp(Math.abs(1 - 8 * Math.max(0, time)), 0, 1), back: time < .125 };
}
export const glyphReveal = (elapsed, count, index, rate = 3) => clamp(elapsed * count * rate - index, 0, 1) ** 2;
export const glyphPulse = (elapsed, index, amplitude = .2) => amplitude * clamp(1 - Math.abs(40 * elapsed - index) / 2.5, 0, 1);
