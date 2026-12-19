import { DUST2_MAP } from './mapData';
import { Vec3 } from './types';

const CELL = 0.8; // meters per nav cell -> 0.8m lets 2.6m Mid Doors gap have 3 clear cells!
const X_MIN = -48;
const Z_MIN = -48;
const COLS = Math.floor(96 / CELL); // 120
const ROWS = Math.floor(96 / CELL); // 120

export interface NavGrid {
  cols: number;
  rows: number;
  cell: number;
  walkable: Uint8Array;
  heights: Float32Array;
  wallPenalty: Float32Array;
}

let cachedGrid: NavGrid | null = null;

function isPointInsideWalkableFloorOrRamp(x: number, z: number): number | null {
  let found: number | null = null;
  for (const f of DUST2_MAP.floors) {
    if (x >= f.xMin && x <= f.xMax && z >= f.zMin && z <= f.zMax) {
      if (found === null || f.y > found) found = f.y;
    }
  }
  for (const r of DUST2_MAP.ramps) {
    if (x >= r.xMin && x <= r.xMax && z >= r.zMin && z <= r.zMax) {
      const t =
        r.axis === 'x'
          ? Math.max(0, Math.min(1, (x - r.xMin) / (r.xMax - r.xMin)))
          : Math.max(0, Math.min(1, (z - r.zMin) / (r.zMax - r.zMin)));
      const ry = r.yStart + (r.yEnd - r.yStart) * t;
      if (found === null || ry > found) found = ry;
    }
  }
  return found;
}

function pointBlockedBySolid(x: number, z: number, footY: number, pad: number): boolean {
  for (const b of DUST2_MAP.solids) {
    if (b.decorative) continue;
    // Ignore floors/roofs high overhead or low step crates
    if (b.yMax <= footY + 0.58) continue;
    if (b.yMin >= footY + 1.65) continue;
    if (x >= b.xMin - pad && x <= b.xMax + pad && z >= b.zMin - pad && z <= b.zMax + pad) {
      return true;
    }
  }
  for (const ob of DUST2_MAP.orientedBoxes) {
    const yMin = ob.cy - ob.halfY;
    const yMax = ob.cy + ob.halfY;
    if (yMax <= footY + 0.58) continue;
    if (yMin >= footY + 1.65) continue;
    const cos = Math.cos(ob.yaw);
    const sin = Math.sin(ob.yaw);
    const wx = x - ob.cx;
    const wz = z - ob.cz;
    const lx = wx * cos - wz * sin;
    const lz = wx * sin + wz * cos;
    if (Math.abs(lx) <= ob.halfX + pad && Math.abs(lz) <= ob.halfZ + pad) {
      return true;
    }
  }
  return false;
}

export function getNavGrid(): NavGrid {
  if (cachedGrid) return cachedGrid;

  const size = COLS * ROWS;
  const walkable = new Uint8Array(size);
  const heights = new Float32Array(size);
  const wallPenalty = new Float32Array(size);

  for (let r = 0; r < ROWS; r++) {
    const z = Z_MIN + (r + 0.5) * CELL;
    for (let c = 0; c < COLS; c++) {
      const x = X_MIN + (c + 0.5) * CELL;
      const idx = r * COLS + c;
      const h = isPointInsideWalkableFloorOrRamp(x, z);
      if (h === null) {
        walkable[idx] = 0;
        heights[idx] = -10;
        continue;
      }
      heights[idx] = h;
      if (pointBlockedBySolid(x, z, h, 0.36)) {
        walkable[idx] = 0;
      } else {
        walkable[idx] = 1;
        // Soft bias away from walls so bots naturally center down doorways!
        wallPenalty[idx] = pointBlockedBySolid(x, z, h, 0.85) ? 0.65 : 0;
      }
    }
  }

  cachedGrid = { cols: COLS, rows: ROWS, cell: CELL, walkable, heights, wallPenalty };
  return cachedGrid;
}

function worldToCell(x: number, z: number): [number, number] {
  const c = Math.max(0, Math.min(COLS - 1, Math.floor((x - X_MIN) / CELL)));
  const r = Math.max(0, Math.min(ROWS - 1, Math.floor((z - Z_MIN) / CELL)));
  return [c, r];
}

function cellToWorld(grid: NavGrid, c: number, r: number): Vec3 {
  const idx = r * COLS + c;
  return {
    x: X_MIN + (c + 0.5) * CELL,
    y: grid.heights[idx],
    z: Z_MIN + (r + 0.5) * CELL,
  };
}

function findNearestWalkable(grid: NavGrid, c0: number, r0: number): [number, number] | null {
  if (grid.walkable[r0 * COLS + c0]) return [c0, r0];
  for (let rad = 1; rad <= 8; rad++) {
    let best: [number, number] | null = null;
    let bestD = Infinity;
    for (let dr = -rad; dr <= rad; dr++) {
      for (let dc = -rad; dc <= rad; dc++) {
        const c = c0 + dc;
        const r = r0 + dr;
        if (c < 0 || c >= COLS || r < 0 || r >= ROWS) continue;
        if (!grid.walkable[r * COLS + c]) continue;
        const d = dc * dc + dr * dr;
        if (d < bestD) { bestD = d; best = [c, r]; }
      }
    }
    if (best) return best;
  }
  return null;
}

const MAX_STEP_DELTA = 0.68;

function canStep(grid: NavGrid, c1: number, r1: number, c2: number, r2: number): boolean {
  if (c2 < 0 || c2 >= COLS || r2 < 0 || r2 >= ROWS) return false;
  const i1 = r1 * COLS + c1;
  const i2 = r2 * COLS + c2;
  if (!grid.walkable[i2]) return false;
  if (Math.abs(grid.heights[i2] - grid.heights[i1]) > MAX_STEP_DELTA) return false;
  // Prevent diagonal corner cutting through walls
  if (c1 !== c2 && r1 !== r2) {
    if (!grid.walkable[r1 * COLS + c2] || !grid.walkable[r2 * COLS + c1]) return false;
  }
  return true;
}

/**
 * Simple line-walkability check in nav grid for string-pulling smoothing.
 */
function hasGridLine(grid: NavGrid, a: Vec3, b: Vec3): boolean {
  const dist = Math.hypot(b.x - a.x, b.z - a.z);
  const steps = Math.ceil(dist / 0.45);
  let prevH = a.y;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const x = a.x + (b.x - a.x) * t;
    const z = a.z + (b.z - a.z) * t;
    const [c, r] = worldToCell(x, z);
    const idx = r * COLS + c;
    if (!grid.walkable[idx]) return false;
    if (grid.wallPenalty[idx] > 0.3) return false;
    const h = grid.heights[idx];
    if (Math.abs(h - prevH) > 0.55) return false;
    prevH = h;
  }
  return true;
}

// Reusable typed arrays for zero-GC A* searches
const size = COLS * ROWS;
const gScore = new Float32Array(size);
const fScore = new Float32Array(size);
const cameFrom = new Int32Array(size);
const closedStamp = new Uint32Array(size);
const openStamp = new Uint32Array(size);
let stamp = 0;

// Binary min-heap for fast A*
const heapNode = new Int32Array(size);
const heapF = new Float32Array(size);

const DIRS: ReadonlyArray<[number, number, number]> = [
  [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
  [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142],
];

export function findNavPath(from: Vec3, to: Vec3): Vec3[] {
  const grid = getNavGrid();
  const sRaw = worldToCell(from.x, from.z);
  const gRaw = worldToCell(to.x, to.z);
  const startCell = findNearestWalkable(grid, sRaw[0], sRaw[1]);
  const goalCell = findNearestWalkable(grid, gRaw[0], gRaw[1]);
  if (!startCell || !goalCell) return [];

  const startIdx = startCell[1] * COLS + startCell[0];
  const goalIdx = goalCell[1] * COLS + goalCell[0];
  if (startIdx === goalIdx) return [cellToWorld(grid, goalCell[0], goalCell[1])];

  stamp++;
  if (stamp > 0xffffff00) {
    closedStamp.fill(0);
    openStamp.fill(0);
    stamp = 1;
  }

  let heapLen = 0;
  const heapPush = (node: number, f: number) => {
    let i = heapLen++;
    heapNode[i] = node;
    heapF[i] = f;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heapF[p] <= heapF[i]) break;
      const tn = heapNode[p]; heapNode[p] = heapNode[i]; heapNode[i] = tn;
      const tf = heapF[p]; heapF[p] = heapF[i]; heapF[i] = tf;
      i = p;
    }
  };
  const heapPop = (): number => {
    const out = heapNode[0];
    heapLen--;
    if (heapLen > 0) {
      heapNode[0] = heapNode[heapLen];
      heapF[0] = heapF[heapLen];
      let i = 0;
      while (true) {
        const l = i * 2 + 1;
        const r = l + 1;
        let sm = i;
        if (l < heapLen && heapF[l] < heapF[sm]) sm = l;
        if (r < heapLen && heapF[r] < heapF[sm]) sm = r;
        if (sm === i) break;
        const tn = heapNode[sm]; heapNode[sm] = heapNode[i]; heapNode[i] = tn;
        const tf = heapF[sm]; heapF[sm] = heapF[i]; heapF[i] = tf;
        i = sm;
      }
    }
    return out;
  };

  gScore[startIdx] = 0;
  const h0 = Math.hypot(goalCell[0] - startCell[0], goalCell[1] - startCell[1]);
  fScore[startIdx] = h0;
  cameFrom[startIdx] = -1;
  openStamp[startIdx] = stamp;
  heapPush(startIdx, h0);

  let found = false;
  let iterations = 0;
  while (heapLen > 0 && iterations++ < 14000) {
    const curr = heapPop();
    if (closedStamp[curr] === stamp) continue;
    closedStamp[curr] = stamp;

    if (curr === goalIdx) {
      found = true;
      break;
    }

    const cc = curr % COLS;
    const cr = (curr / COLS) | 0;
    const cg = gScore[curr];

    for (let d = 0; d < 8; d++) {
      const nc = cc + DIRS[d][0];
      const nr = cr + DIRS[d][1];
      if (!canStep(grid, cc, cr, nc, nr)) continue;
      const nIdx = nr * COLS + nc;
      if (closedStamp[nIdx] === stamp) continue;

      const tentative = cg + DIRS[d][2] + grid.wallPenalty[nIdx];
      if (openStamp[nIdx] !== stamp || tentative < gScore[nIdx]) {
        cameFrom[nIdx] = curr;
        gScore[nIdx] = tentative;
        const f = tentative + Math.hypot(goalCell[0] - nc, goalCell[1] - nr);
        fScore[nIdx] = f;
        openStamp[nIdx] = stamp;
        heapPush(nIdx, f);
      }
    }
  }

  if (!found) return [];

  // Reconstruct raw path
  const raw: Vec3[] = [];
  let cur = goalIdx;
  while (cur !== -1) {
    const cc = cur % COLS;
    const cr = (cur / COLS) | 0;
    raw.push(cellToWorld(grid, cc, cr));
    cur = cameFrom[cur];
  }
  raw.reverse();

  // String-pull smoothing so bots walk crisp diagonal paths
  if (raw.length <= 2) return raw;
  const smooth: Vec3[] = [raw[0]];
  let anchor = 0;
  while (anchor < raw.length - 1) {
    let farthest = anchor + 1;
    for (let probe = raw.length - 1; probe > anchor + 1; probe--) {
      if (hasGridLine(grid, raw[anchor], raw[probe])) {
        farthest = probe;
        break;
      }
    }
    smooth.push(raw[farthest]);
    anchor = farthest;
  }

  // Drop the starting cell so bot immediately moves toward the next waypoint
  return smooth.length > 1 ? smooth.slice(1) : smooth;
}
