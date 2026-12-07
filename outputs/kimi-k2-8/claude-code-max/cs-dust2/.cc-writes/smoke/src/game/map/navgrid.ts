// 基于栅格的 A* 寻路 + 路径平滑。纯逻辑，不依赖 three。

import { GRID, MAP, terrainHeight } from './layout.ts';

export interface NavPoint {
  x: number;
  z: number;
}

const W = GRID.w;
const H = GRID.h;

function walkable(i: number, j: number): boolean {
  return i >= 0 && i < W && j >= 0 && j < H && MAP.navWalk[j * W + i] === 1;
}

function toCell(x: number, z: number): [number, number] {
  return [Math.floor((x - GRID.ox) / GRID.cs), Math.floor((z - GRID.oz) / GRID.cs)];
}

function cellCenter(i: number, j: number): NavPoint {
  return { x: GRID.ox + (i + 0.5) * GRID.cs, z: GRID.oz + (j + 0.5) * GRID.cs };
}

/** 两点间（世界坐标）是否可直线通过（考虑可走性与高度突变） */
export function navLineClear(ax: number, az: number, bx: number, bz: number): boolean {
  const dx = bx - ax;
  const dz = bz - az;
  const dist = Math.sqrt(dx * dx + dz * dz);
  const steps = Math.max(1, Math.ceil(dist / 0.4));
  let prevH = terrainHeight(ax, az);
  for (let s = 1; s <= steps; s++) {
    const t = s / steps;
    const x = ax + dx * t;
    const z = az + dz * t;
    const [i, j] = toCell(x, z);
    if (!walkable(i, j)) return false;
    const h = terrainHeight(x, z);
    if (Math.abs(h - prevH) > 0.7) return false;
    prevH = h;
  }
  return true;
}

/** 找最近可走格（目标在障碍里时向外螺旋搜索） */
function nearestWalkable(i: number, j: number): [number, number] | null {
  if (walkable(i, j)) return [i, j];
  for (let r = 1; r <= 6; r++) {
    for (let dj = -r; dj <= r; dj++) {
      for (let di = -r; di <= r; di++) {
        if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
        if (walkable(i + di, j + dj)) return [i + di, j + dj];
      }
    }
  }
  return null;
}

/**
 * A* 寻路。返回世界坐标路径点（已平滑），找不到返回 null。
 */
export function findPath(sx: number, sz: number, tx: number, tz: number): NavPoint[] | null {
  let [si, sj] = toCell(sx, sz);
  let [ti, tj] = toCell(tx, tz);
  const s = nearestWalkable(si, sj);
  const t = nearestWalkable(ti, tj);
  if (!s || !t) return null;
  [si, sj] = s;
  [ti, tj] = t;

  const start = sj * W + si;
  const goal = tj * W + ti;
  if (start === goal) return [cellCenter(ti, tj)];

  const gScore = new Float32Array(W * H).fill(Infinity);
  const cameFrom = new Int32Array(W * H).fill(-1);
  const closed = new Uint8Array(W * H);
  // 简单二叉堆
  const heap: number[] = [];
  const fScore = new Float32Array(W * H).fill(Infinity);
  const push = (idx: number) => {
    heap.push(idx);
    let c = heap.length - 1;
    while (c > 0) {
      const p = (c - 1) >> 1;
      if (fScore[heap[p]] <= fScore[heap[c]]) break;
      const tmp = heap[p]; heap[p] = heap[c]; heap[c] = tmp;
      c = p;
    }
  };
  const pop = (): number => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      let c = 0;
      for (;;) {
        const l = c * 2 + 1;
        const r = l + 1;
        let m = c;
        if (l < heap.length && fScore[heap[l]] < fScore[heap[m]]) m = l;
        if (r < heap.length && fScore[heap[r]] < fScore[heap[m]]) m = r;
        if (m === c) break;
        const tmp = heap[m]; heap[m] = heap[c]; heap[c] = tmp;
        c = m;
      }
    }
    return top;
  };

  const gi = ti;
  const gj = tj;
  const heuristic = (i: number, j: number) => {
    const dx = Math.abs(i - gi);
    const dz = Math.abs(j - gj);
    return Math.max(dx, dz) + 0.4142 * Math.min(dx, dz);
  };

  gScore[start] = 0;
  fScore[start] = heuristic(si, sj);
  push(start);

  const DIRS = [
    [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
    [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142],
  ];

  let found = false;
  let guard = 0;
  while (heap.length > 0 && guard++ < 30000) {
    const cur = pop();
    if (cur === goal) { found = true; break; }
    if (closed[cur]) continue;
    closed[cur] = 1;
    const ci = cur % W;
    const cj = (cur / W) | 0;
    const ch = MAP.height[cur];
    for (const [di, dj, cost] of DIRS) {
      const ni = ci + di;
      const nj = cj + dj;
      if (!walkable(ni, nj)) continue;
      const nIdx = nj * W + ni;
      if (closed[nIdx]) continue;
      // 高度突变不可走（楼梯渐变可以）
      if (Math.abs(MAP.height[nIdx] - ch) > 0.7) continue;
      // 禁止切角：对角移动要求两个正交邻居均可走
      if (di !== 0 && dj !== 0) {
        if (!walkable(ci + di, cj) || !walkable(ci, cj + dj)) continue;
      }
      const g = gScore[cur] + cost;
      if (g < gScore[nIdx]) {
        gScore[nIdx] = g;
        cameFrom[nIdx] = cur;
        fScore[nIdx] = g + heuristic(ni, nj);
        push(nIdx);
      }
    }
  }
  if (!found) return null;

  // 回溯
  const cells: number[] = [];
  let cur = goal;
  while (cur !== -1) {
    cells.push(cur);
    if (cur === start) break;
    cur = cameFrom[cur];
  }
  cells.reverse();

  // 转为世界坐标并平滑（string pulling）
  const pts: NavPoint[] = cells.map((c) => cellCenter(c % W, (c / W) | 0));
  pts[pts.length - 1] = { x: tx, z: tz };
  const smoothed: NavPoint[] = [pts[0]];
  let anchor = 0;
  for (let k = 2; k < pts.length; k++) {
    if (!navLineClear(pts[anchor].x, pts[anchor].z, pts[k].x, pts[k].z)) {
      smoothed.push(pts[k - 1]);
      anchor = k - 1;
    }
  }
  smoothed.push(pts[pts.length - 1]);
  return smoothed;
}
