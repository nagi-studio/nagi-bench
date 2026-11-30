import type { Vec3 } from './types';
import { canOccupy, walkLineClear } from './physics';

interface Node { x: number; z: number; }

const CELL = 1.15;
const MIN_X = -36;
const MIN_Z = -39;
const COLS = Math.floor(72 / CELL) + 1;
const ROWS = Math.floor(78 / CELL) + 1;

function key(x: number, z: number) { return z * COLS + x; }
function world(n: Node): Vec3 { return { x: MIN_X + n.x * CELL, y: 0, z: MIN_Z + n.z * CELL }; }
function valid(x: number, z: number) {
  return x >= 0 && z >= 0 && x < COLS && z < ROWS && canOccupy(world({ x, z }), 0.4);
}
function nearestNode(p: Vec3): Node | null {
  const cx = Math.round((p.x - MIN_X) / CELL);
  const cz = Math.round((p.z - MIN_Z) / CELL);
  let best: Node | null = null;
  let bestDistance = Infinity;
  for (let radius = 0; radius <= 5; radius++) {
    for (let dz = -radius; dz <= radius; dz++) {
      for (let dx = -radius; dx <= radius; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== radius) continue;
        const x = cx + dx;
        const z = cz + dz;
        if (!valid(x, z)) continue;
        const w = world({ x, z });
        const d = Math.hypot(w.x - p.x, w.z - p.z);
        if (d < bestDistance) { bestDistance = d; best = { x, z }; }
      }
    }
    if (best) return best;
  }
  return null;
}

class MinHeap {
  private items: { k: number; score: number }[] = [];
  get size() { return this.items.length; }
  push(k: number, score: number) {
    const item = { k, score };
    this.items.push(item);
    let i = this.items.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.items[p].score <= score) break;
      this.items[i] = this.items[p]; i = p;
    }
    this.items[i] = item;
  }
  pop(): number {
    const root = this.items[0].k;
    const last = this.items.pop()!;
    if (this.items.length) {
      let i = 0;
      while (true) {
        const l = i * 2 + 1;
        const r = l + 1;
        if (l >= this.items.length) break;
        let c = l;
        if (r < this.items.length && this.items[r].score < this.items[l].score) c = r;
        if (this.items[c].score >= last.score) break;
        this.items[i] = this.items[c]; i = c;
      }
      this.items[i] = last;
    }
    return root;
  }
}

export function findPath(startPos: Vec3, endPos: Vec3): Vec3[] {
  if (walkLineClear(startPos, endPos)) return [{ ...endPos }];
  const start = nearestNode(startPos);
  const end = nearestNode(endPos);
  if (!start || !end) return [];
  const startKey = key(start.x, start.z);
  const endKey = key(end.x, end.z);
  if (startKey === endKey) return [{ ...endPos }];
  const open = new MinHeap();
  const came = new Map<number, number>();
  const g = new Map<number, number>([[startKey, 0]]);
  const closed = new Set<number>();
  open.push(startKey, 0);
  const directions = [
    [-1, 0, 1], [1, 0, 1], [0, -1, 1], [0, 1, 1],
    [-1, -1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [1, 1, Math.SQRT2],
  ] as const;
  let iterations = 0;
  while (open.size && iterations++ < 7000) {
    const current = open.pop();
    if (closed.has(current)) continue;
    if (current === endKey) {
      const reverse: Vec3[] = [];
      let cursor = current;
      while (cursor !== startKey) {
        reverse.push(world({ x: cursor % COLS, z: Math.floor(cursor / COLS) }));
        const parent = came.get(cursor);
        if (parent === undefined) break;
        cursor = parent;
      }
      reverse.reverse();
      reverse.push({ ...endPos });
      // Greedy string pulling removes grid-like motion without clipping corners.
      const smooth: Vec3[] = [];
      let anchor = startPos;
      let i = 0;
      while (i < reverse.length) {
        let furthest = i;
        for (let j = i; j < reverse.length; j++) {
          if (walkLineClear(anchor, reverse[j])) furthest = j;
          else break;
        }
        smooth.push(reverse[furthest]);
        anchor = reverse[furthest];
        i = furthest + 1;
      }
      return smooth;
    }
    closed.add(current);
    const cx = current % COLS;
    const cz = Math.floor(current / COLS);
    for (const [dx, dz, cost] of directions) {
      const nx = cx + dx;
      const nz = cz + dz;
      if (!valid(nx, nz)) continue;
      if (dx && dz && (!valid(cx + dx, cz) || !valid(cx, cz + dz))) continue;
      const nk = key(nx, nz);
      if (closed.has(nk)) continue;
      const nextG = (g.get(current) ?? Infinity) + cost;
      if (nextG >= (g.get(nk) ?? Infinity)) continue;
      came.set(nk, current);
      g.set(nk, nextG);
      const h = Math.hypot(end.x - nx, end.z - nz);
      open.push(nk, nextG + h);
    }
  }
  return [];
}
