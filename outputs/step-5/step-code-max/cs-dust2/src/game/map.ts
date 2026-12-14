import * as THREE from 'three';
import type { Collider, Team, Vec2 } from './types';
import { mergeRigidMeshes } from './geometry';

interface HeapNode { index: number; score: number }

class MinHeap {
  private data: HeapNode[] = [];
  get size() { return this.data.length; }
  push(node: HeapNode) {
    this.data.push(node);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[p].score <= node.score) break;
      this.data[i] = this.data[p];
      i = p;
    }
    this.data[i] = node;
  }
  pop(): HeapNode | undefined {
    if (!this.data.length) return undefined;
    const root = this.data[0];
    const last = this.data.pop()!;
    if (this.data.length) {
      let i = 0;
      while (true) {
        let child = i * 2 + 1;
        if (child >= this.data.length) break;
        if (child + 1 < this.data.length && this.data[child + 1].score < this.data[child].score) child++;
        if (this.data[child].score >= last.score) break;
        this.data[i] = this.data[child];
        i = child;
      }
      this.data[i] = last;
    }
    return root;
  }
}

export class NavGrid {
  readonly cell = 1.25;
  readonly minX = -43.75;
  readonly minZ = -39.375;
  readonly cols = 70;
  readonly rows = 64;
  readonly blocked: Uint8Array;

  constructor(private colliders: Collider[]) {
    this.blocked = new Uint8Array(this.cols * this.rows);
    for (let z = 0; z < this.rows; z++) {
      for (let x = 0; x < this.cols; x++) {
        const p = this.cellCenter(x, z);
        if (Math.abs(p.x) > 43.2 || Math.abs(p.z) > 38.7 || this.pointBlocked(p.x, p.z, 0.52)) {
          this.blocked[z * this.cols + x] = 1;
        }
      }
    }
  }

  private pointBlocked(x: number, z: number, radius: number) {
    for (const box of this.colliders) {
      if (box.tag === 'door' || box.maxY < 0.45) continue;
      if (x + radius > box.minX && x - radius < box.maxX && z + radius > box.minZ && z - radius < box.maxZ) return true;
    }
    return false;
  }

  cellCenter(x: number, z: number): Vec2 {
    return { x: this.minX + (x + 0.5) * this.cell, z: this.minZ + (z + 0.5) * this.cell };
  }

  worldToCell(p: Vec2) {
    return {
      x: THREE.MathUtils.clamp(Math.floor((p.x - this.minX) / this.cell), 0, this.cols - 1),
      z: THREE.MathUtils.clamp(Math.floor((p.z - this.minZ) / this.cell), 0, this.rows - 1),
    };
  }

  isWalkable(x: number, z: number) {
    if (x < 0 || z < 0 || x >= this.cols || z >= this.rows) return false;
    return this.blocked[z * this.cols + x] === 0;
  }

  nearestWalkable(p: Vec2) {
    const origin = this.worldToCell(p);
    if (this.isWalkable(origin.x, origin.z)) return origin;
    for (let r = 1; r < 12; r++) {
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.abs(dx) !== r && Math.abs(dz) !== r) continue;
          const x = origin.x + dx, z = origin.z + dz;
          if (this.isWalkable(x, z)) return { x, z };
        }
      }
    }
    return origin;
  }

  findPath(from: Vec2, to: Vec2): Vec2[] {
    const start = this.nearestWalkable(from);
    const goal = this.nearestWalkable(to);
    const startIndex = start.z * this.cols + start.x;
    const goalIndex = goal.z * this.cols + goal.x;
    if (startIndex === goalIndex) return [];
    const count = this.cols * this.rows;
    const g = new Float32Array(count); g.fill(Infinity);
    const parent = new Int32Array(count); parent.fill(-1);
    const closed = new Uint8Array(count);
    const open = new MinHeap();
    const heuristic = (i: number) => {
      const x = i % this.cols, z = Math.floor(i / this.cols);
      return Math.hypot(x - goal.x, z - goal.z);
    };
    g[startIndex] = 0;
    open.push({ index: startIndex, score: heuristic(startIndex) });
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    let found = false;
    while (open.size) {
      const current = open.pop()!.index;
      if (closed[current]) continue;
      if (current === goalIndex) { found = true; break; }
      closed[current] = 1;
      const cx = current % this.cols, cz = Math.floor(current / this.cols);
      for (const [dx, dz] of dirs) {
        const nx = cx + dx, nz = cz + dz;
        if (!this.isWalkable(nx, nz)) continue;
        if (dx && dz && (!this.isWalkable(cx + dx, cz) || !this.isWalkable(cx, cz + dz))) continue;
        const ni = nz * this.cols + nx;
        if (closed[ni]) continue;
        const cost = g[current] + (dx && dz ? 1.4142 : 1);
        if (cost < g[ni]) {
          g[ni] = cost;
          parent[ni] = current;
          open.push({ index: ni, score: cost + heuristic(ni) });
        }
      }
    }
    if (!found) return [];
    const path: Vec2[] = [];
    let cursor = goalIndex;
    while (cursor !== startIndex && cursor >= 0) {
      path.push(this.cellCenter(cursor % this.cols, Math.floor(cursor / this.cols)));
      cursor = parent[cursor];
    }
    path.reverse();
    return path.filter((_, i) => i % 2 === 0 || i === path.length - 1);
  }
}

export interface DustMap {
  group: THREE.Group;
  colliders: Collider[];
  nav: NavGrid;
  sites: Record<'A' | 'B', Vec2>;
  spawns: Record<Team, Vec2[]>;
  update: (dt: number, players: Vec2[]) => void;
}

function canvasTexture(kind: 'sand' | 'wall' | 'wood' | 'metal') {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const colors = { sand: '#b99a67', wall: '#c6ad7e', wood: '#79512f', metal: '#555b58' };
  ctx.fillStyle = colors[kind]; ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6500; i++) {
    const shade = Math.random() > 0.5 ? 255 : 20;
    ctx.fillStyle = `rgba(${shade},${shade},${shade},${Math.random() * 0.075})`;
    const s = Math.random() * 2 + 0.4;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, s, s);
  }
  if (kind === 'sand') {
    ctx.strokeStyle = 'rgba(72,55,33,.13)'; ctx.lineWidth = 2;
    for (let i = 0; i <= 256; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
    }
  }
  if (kind === 'wall') {
    ctx.fillStyle = 'rgba(72,50,26,.12)';
    for (let y = 0; y < 256; y += 48) ctx.fillRect(0, y, 256, 3);
  }
  if (kind === 'wood') {
    for (let y = 0; y < 256; y += 42) {
      ctx.fillStyle = 'rgba(30,15,5,.32)'; ctx.fillRect(0, y, 256, 4);
      ctx.fillStyle = 'rgba(255,220,160,.08)'; ctx.fillRect(0, y + 4, 256, 2);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function groundLabel(text: string, color: string, width = 5, depth = 2.2) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 192;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 192);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '900 132px Arial'; ctx.fillStyle = color;
  ctx.globalAlpha = 0.42; ctx.fillText(text, 256, 100);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.018;
  return mesh;
}

export function createDustMap(scene: THREE.Scene): DustMap {
  const group = new THREE.Group();
  group.name = 'Dust II procedural map';
  scene.add(group);
  const colliders: Collider[] = [];
  const sand = canvasTexture('sand'); sand.repeat.set(22, 20);
  const wallTexture = canvasTexture('wall'); wallTexture.repeat.set(2, 1);
  const woodTexture = canvasTexture('wood');
  const materials = {
    floor: new THREE.MeshStandardMaterial({ map: sand, roughness: 0.96, color: 0xd8bf8c }),
    wall: new THREE.MeshStandardMaterial({ map: wallTexture, roughness: 0.92, color: 0xd4bd8b }),
    wallDark: new THREE.MeshStandardMaterial({ map: wallTexture, roughness: 0.95, color: 0xa68d63 }),
    trim: new THREE.MeshStandardMaterial({ color: 0x8f7147, roughness: 0.9 }),
    wood: new THREE.MeshStandardMaterial({ map: woodTexture, roughness: 0.88, color: 0xa87946 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x4e5754, roughness: 0.55, metalness: 0.65 }),
    siteA: new THREE.MeshBasicMaterial({ color: 0xc35d32, transparent: true, opacity: 0.13, depthWrite: false }),
    siteB: new THREE.MeshBasicMaterial({ color: 0x4b7b9f, transparent: true, opacity: 0.13, depthWrite: false }),
  };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(88, 80), materials.floor);
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; group.add(floor);

  let wallId = 0;
  const box = (
    x: number, z: number, w: number, d: number, h: number,
    material: THREE.Material = materials.wall, solid = true, y = 0, tag?: string,
  ) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y + h / 2, z); mesh.castShadow = true; mesh.receiveShadow = true; group.add(mesh);
    if (solid) colliders.push({
      id: `${tag ?? 'wall'}-${wallId++}`, minX: x - w / 2, maxX: x + w / 2,
      minZ: z - d / 2, maxZ: z + d / 2, minY: y, maxY: y + h, tag,
    });
    return mesh;
  };
  const wall = (x: number, z: number, w: number, d: number, h = 4.2, dark = false) => {
    const mesh = box(x, z, w, d, h, dark ? materials.wallDark : materials.wall);
    if (w > d) box(x, z, w + 0.08, d + 0.08, 0.18, materials.trim, false, h);
    else box(x, z, w + 0.08, d + 0.08, 0.18, materials.trim, false, h);
    return mesh;
  };
  const crate = (x: number, z: number, size = 1.8, height = size) => {
    const mesh = box(x, z, size, size, height, materials.wood);
    const battens = 0.09;
    for (const side of [-1, 1]) {
      box(x + side * (size / 2 - 0.08), z, 0.1, size + 0.05, height + 0.04, materials.trim, false);
      box(x, z + side * (size / 2 - 0.08), size + 0.05, 0.1, height + 0.04, materials.trim, false);
      box(x, z + side * (size / 2 + 0.01), size, 0.06, battens, materials.trim, false, height * 0.25);
    }
    return mesh;
  };

  // Outer boundary.
  wall(0, -40, 88, 1, 5); wall(0, 40, 88, 1, 5);
  wall(-44, 0, 1, 80, 5); wall(44, 0, 1, 80, 5);

  // T spawn and its two main exits.
  wall(-12, 15, 1, 14); wall(-12, 34, 1, 12, 4.2, true);
  wall(12, 15, 1, 14); wall(12, 34, 1, 12, 4.2, true);
  wall(-21, 35, 18, 1, 3.8, true); wall(24, 35, 24, 1, 3.8, true);

  // Mid corridor: double doors are dynamic colliders and slide open on approach.
  wall(-5, 13.5, 1, 17); wall(5, 13.5, 1, 17);
  wall(-5, -0.5, 1, 7); wall(5, -0.5, 1, 7);
  wall(-5, -18, 1, 12); wall(5, -18, 1, 12);
  wall(-5, -24, 1, 6); wall(5, -24, 1, 6);
  const doorOpen = [0, 0];
  const doorLeaves: THREE.Mesh[] = [];
  const doorColliders: Collider[] = [];
  for (const side of [-1, 1]) {
    const leaf = box(side * 2.05, 4.2, 4.05, 0.32, 3.45, materials.wood, false, 0, 'doorVisual');
    leaf.position.y = 1.725; leaf.userData.dynamic = true; doorLeaves.push(leaf);
    const collider: Collider = {
      id: `mid-door-${side}`, minX: side < 0 ? -4.1 : 0, maxX: side < 0 ? 0 : 4.1,
      minZ: 4.02, maxZ: 4.38, minY: 0, maxY: 3.45, tag: 'door',
      active: () => doorOpen[side < 0 ? 0 : 1] < 0.72,
    };
    doorColliders.push(collider); colliders.push(collider);
  }
  const doorBattens: THREE.Mesh[] = [];
  for (const side of [-1, 1]) {
    for (const y of [1.15, 2.45]) {
      const batten = box(side * 2.05, 4.2, 3.7, 0.42, 0.13, materials.trim, false, y);
      batten.userData.dynamic = true; doorBattens.push(batten);
    }
  }

  // Catwalk from mid to A.
  wall(18, -10.2, 26, 1); wall(18, -2.8, 26, 1);
  // A entrance corridor and site.
  wall(21, -15.5, 8, 1); wall(31.5, -15.5, 1, 1); wall(42.5, -15.5, 3, 1);
  wall(15, -31.8, 6, 1, 4.8); wall(34.5, -31.8, 19, 1, 4.8);
  wall(17, -22.5, 1, 18, 4.8); // CT-to-A wall, opening is north
  wall(11, -34, 12, 1, 4.2);

  // B corridor from mid and B site.
  wall(-14, -22.2, 18, 1); wall(-14, -12.2, 18, 1);
  wall(-33, -9, 22, 1); wall(-42, -16.5, 1, 15);
  wall(-22, -24, 1, 6); wall(-22, -11.5, 1, 3);
  wall(-37, -27, 14, 1); wall(-21, -27, 2, 1);

  // B tunnels: T spawn -> upper tunnels -> B site.
  wall(-27, 5.5, 1, 27); wall(-27, 31, 1, 10);
  wall(-40.5, 5.5, 1, 31); wall(-38.5, 21, 5, 1); wall(-29, 21, 4, 1);
  wall(-34, 28, 13, 1); wall(-20, 24.5, 16, 1);
  wall(-40, -13.5, 8, 1); wall(-27, -13.5, 1, 5);

  // Long A: T spawn -> long -> A site.
  wall(31, 3, 1, 26); wall(31, 31, 1, 10);
  wall(40.5, 5, 1, 32);
  wall(23, 28, 18, 1);

  // CT spawn and connectors.
  wall(-5, -34.5, 1, 7); wall(-5, -26.5, 1, 3);
  wall(5, -34.5, 1, 7); wall(5, -26.5, 1, 3);
  wall(0, -37.5, 10, 1, 4.5, true);
  wall(10, -31, 10, 1); wall(-10, -31, 10, 1);
  wall(-27, -31, 10, 1); wall(27, -31, 10, 1);

  // Cover and silhouette details.
  const crates: Array<[number, number, number, number?]> = [
    [-7, 29, 2.1], [7, 29, 2.1], [-8, 19, 1.8], [8, 18, 1.8],
    [-2.8, 15, 1.6], [2.8, 11, 1.6], [-2.8, -3, 1.7], [2.8, -15, 1.7],
    [14, -6.2, 1.7], [20, -6.2, 1.8], [29, -20, 2.2], [37, -25, 2.2],
    [24, -28, 1.8], [34, -17, 1.6], [-34, -18, 2.1], [-26, -13, 1.7],
    [-35, 14, 1.9], [-35, 4, 1.8], [-34, -4, 1.7], [-18, -17, 1.6],
    [36, 12, 2], [36, 2, 1.8], [0, -30, 1.8], [-8, -34, 1.8], [8, -34, 1.8],
  ];
  for (const [x, z, size, h] of crates) crate(x, z, size, h);
  // Low site cover can be jumped onto.
  box(25, -18.5, 3.2, 1.2, 1.05, materials.wallDark);
  box(-29, -22.5, 3.2, 1.2, 1.05, materials.wallDark);

  // Site paint and overhead-style map labels.
  for (const [site, x, z, w, d, material] of [
    ['A', 30, -23, 21, 15, materials.siteA],
    ['B', -33, -18, 19, 14, materials.siteB],
  ] as const) {
    const paint = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
    paint.rotation.x = -Math.PI / 2; paint.position.set(x, 0.012, z); group.add(paint);
    const label = groundLabel(site, site === 'A' ? '#8e2f18' : '#234d70', 5, 2.8);
    label.position.set(x, 0.025, z); group.add(label);
  }
  const labels: Array<[string, number, number, number, number, string]> = [
    ['T SPAWN', 0, 31, 8, 2.4, '#604424'], ['CT SPAWN', 0, -34, 8, 2.4, '#365367'],
    ['MID', 0, -1, 4, 2, '#6c5838'], ['CAT', 16, -6.5, 4, 1.8, '#6c5838'],
    ['LONG', 36, 9, 5, 1.8, '#6c5838'], ['TUNNELS', -34, 10, 7, 2, '#6c5838'],
  ];
  for (const [text, x, z, w, d, color] of labels) {
    const label = groundLabel(text, color, w, d); label.position.set(x, 0.022, z); group.add(label);
  }

  // Procedural skyline/arch silhouettes outside the playable boundary.
  for (let i = 0; i < 14; i++) {
    const angle = (i / 14) * Math.PI * 2;
    const radius = 58 + (i % 3) * 4;
    const h = 7 + (i % 4) * 2.5;
    box(Math.cos(angle) * radius, Math.sin(angle) * radius, 8 + (i % 3) * 2, 7, h, materials.wallDark, false);
  }

  mergeRigidMeshes(group);
  const nav = new NavGrid(colliders);
  const update = (_dt: number, players: Vec2[]) => {
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      let nearest = Infinity;
      for (const p of players) nearest = Math.min(nearest, Math.hypot(p.x - side * 2.05, p.z - 4.2));
      const target = nearest < 4.6 ? 1 : 0;
      doorOpen[i] = THREE.MathUtils.damp(doorOpen[i], target, 7, _dt);
      const offset = doorOpen[i] * 4.1 * side;
      doorLeaves[i].position.x = side * 2.05 + offset;
      doorBattens[i * 2].position.x = doorLeaves[i].position.x;
      doorBattens[i * 2 + 1].position.x = doorLeaves[i].position.x;
    }
  };
  return {
    group, colliders, nav, update,
    sites: { A: { x: 30, z: -23 }, B: { x: -33, z: -18 } },
    spawns: {
      T: [{ x: -3, z: 31 }, { x: 0, z: 31 }, { x: 3, z: 31 }, { x: -6, z: 28 }, { x: 6, z: 28 }],
      CT: [{ x: -3, z: -34 }, { x: 0, z: -34 }, { x: 3, z: -34 }, { x: -6, z: -32 }, { x: 6, z: -32 }],
    },
  };
}
