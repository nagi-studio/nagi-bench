import { markState, type Mark } from "../stage/acting";

/**
 * The moments a walking actor's feet land, read off the blocking marks.
 * The walk cycle in acting.ts turns a half stride per step, so the distance
 * travelled along the path is all that is needed to find them.
 */
export function stepTimes(marks: Mark[], t0: number, t1: number, stride = 1.35): number[] {
  const out: number[] = [];
  const dt = 0.02;
  let travelled = 0;
  let next = stride / 2;
  let prev = markState(marks, t0);
  for (let t = t0 + dt; t <= t1; t += dt) {
    const s = markState(marks, t);
    travelled += Math.hypot(s.x - prev.x, s.y - prev.y, s.z - prev.z);
    prev = s;
    if (travelled >= next) {
      out.push(Math.round(t * 100) / 100);
      next += stride / 2;
    }
  }
  return out;
}
