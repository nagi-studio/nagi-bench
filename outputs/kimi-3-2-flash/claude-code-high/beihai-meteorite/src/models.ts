import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial, voxelModel, voxelSphere } from "@agentbench/voxel-kit";
import { hash1 } from "./util";

type RectSpec = [number, number, number, number, string]; // [row, col, h, w, char]

function slicesFromRects(count: number, rows: number, cols: number, rects: RectSpec[], perSlice?: Record<number, RectSpec[]>): string[][] {
  const out: string[][] = [];
  for (let s = 0; s < count; s++) {
    const grid: string[][] = Array.from({ length: rows }, () => Array.from({ length: cols }, () => " "));
    const list = [...rects, ...(perSlice?.[s] ?? [])];
    for (const [r0, c0, h, w, ch] of list) {
      for (let r = r0; r < r0 + h; r++) {
        for (let c = c0; c < c0 + w; c++) {
          if (r >= 0 && r < rows && c >= 0 && c < cols) grid[r][c] = ch;
        }
      }
    }
    out.push(grid.map((row) => row.join("")));
  }
  return out;
}

const pxOfRow = (r: number, rows: number, voxel: number): number => ((rows - 1) / 2 - r) * voxel;
const pzOfCol = (c: number, cols: number, voxel: number): number => (c - (cols - 1) / 2) * voxel;

export interface GunParts {
  group: THREE.Group;
  muzzle: THREE.Object3D;
  scopeMountPos: THREE.Vector3; // local pos in group for scope origin
}

export function buildPistol(): GunParts {
  const rows = 12;
  const cols = 20;
  const voxel = 0.22;
  const rects: RectSpec[] = [
    [0, 0, 1, 1, "s"], [0, 17, 1, 1, "s"], // front/rear sights
    [1, 0, 2, 20, "#"], // slide
    [2, 0, 1, 20, "s"],
    [3, 0, 2, 18, "f"], // frame
    [4, 7, 1, 4, "f"], // trigger guard top bar? frame covers
    [6, 7, 1, 3, "#"], // trigger guard bottom
    [5, 10, 1, 1, "#"], // trigger guard front
    [11, 3, 1, 4, "m"], // magazine floor plate
  ];
  // Raked grip added per row
  for (let r = 4; r <= 10; r++) {
    const c0 = 3 + Math.floor((r - 4) * 0.32);
    rects.push([r, c0, 1, 4, "g"]);
  }
  const geom = voxelModel({
    palette: { "#": 0x232830, s: 0x3d4654, f: 0x2e3540, g: 0x463629, m: 0x171a1f },
    layers: slicesFromRects(4, rows, cols, rects),
    axis: "x",
    voxel,
  });
  const inner = new THREE.Mesh(geom, voxelMaterial({ roughness: 0.42, metalness: 0.55 }));
  inner.castShadow = true;
  const group = new THREE.Group();
  group.name = "pistol";
  // Put grip center (row 7.5, col 4.6) at origin
  const oy = pxOfRow(7.5, rows, voxel);
  const oz = pzOfCol(4.6, cols, voxel);
  inner.position.set(0, -oy, -oz);
  group.add(inner);

  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, pxOfRow(2, rows, voxel) - oy, (cols / 2) * voxel - oz);
  group.add(muzzle);

  // Scope sits above slide (row 0 top is y = pxOfRow(0)) with scope center offset
  const scopeMountPos = new THREE.Vector3(0, pxOfRow(0, rows, voxel) - oy + 0.95, pzOfCol(9.5, cols, voxel) - oz);

  // Muzzle flash: blocky star burst, toggled visible per frame by shot logic
  const flashGroup = new THREE.Group();
  flashGroup.name = "muzzleFlash";
  const fMat = new THREE.MeshBasicMaterial({ color: 0xffd27a });
  const fCore = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.9), fMat);
  fCore.position.z = 0.35;
  const fBarH = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.24, 0.35), new THREE.MeshBasicMaterial({ color: 0xff9d3b }));
  fBarH.position.z = 0.25;
  const fBarV = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.25, 0.35), new THREE.MeshBasicMaterial({ color: 0xff9d3b }));
  fBarV.position.z = 0.25;
  const fTip = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.7), new THREE.MeshBasicMaterial({ color: 0xfff6d6 }));
  fTip.position.z = 1.0;
  flashGroup.add(fCore, fBarH, fBarV, fTip);
  flashGroup.visible = false;
  muzzle.add(flashGroup);

  return { group, muzzle, scopeMountPos };
}

export function buildScope(): { group: THREE.Group } {
  const rows = 5;
  const cols = 20;
  const voxel = 0.26;
  const rects: RectSpec[] = [
    [1, 0, 3, 20, "#"],
    [1, 0, 3, 4, "s"], // eyepiece bell
    [0, 15, 5, 5, "s"], // objective bell
    [2, 2, 1, 3, "r"], // scope detail band
  ];
  const geom = voxelModel({
    palette: { "#": 0x1e232b, s: 0x343d4a, r: 0x5a6572 },
    layers: slicesFromRects(4, rows, cols, rects),
    axis: "x",
    voxel,
  });
  const inner = new THREE.Mesh(geom, voxelMaterial({ roughness: 0.35, metalness: 0.6 }));
  inner.castShadow = true;
  const group = new THREE.Group();
  group.name = "scope";
  group.add(inner);

  // Lens glass squares on front (+Z) and eyepiece (-Z)
  const lensMat = new THREE.MeshBasicMaterial({ color: 0x5ea8e6 });
  const frontLens = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.05), lensMat);
  frontLens.position.set(0, 0, (cols / 2) * voxel + 0.02);
  const backLens = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.05), new THREE.MeshBasicMaterial({ color: 0x24466b }));
  backLens.position.set(0, 0, -(cols / 2) * voxel - 0.02);
  group.add(frontLens, backLens);

  // Top elevation turret block
  const turret = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.6), new THREE.MeshStandardMaterial({ color: 0x2b333e, roughness: 0.4, metalness: 0.5 }));
  turret.position.set(0, ((rows - 1) / 2) * voxel + 0.2, -0.3);
  group.add(turret);
  return { group };
}

export function buildMagazine(): THREE.Group {
  const geom = voxelModel({
    palette: { m: 0x262c35, b: 0x454f5c },
    layers: [
      ["mmm", "mmm", "mmm", "mmm", "mmm", "mmm", "mmm", "bbb"],
      ["mmm", "mmm", "mmm", "mmm", "mmm", "mmm", "mmm", "bbb"],
    ],
    axis: "x",
    voxel: 0.2,
  });
  const mesh = new THREE.Mesh(geom, voxelMaterial({ roughness: 0.4, metalness: 0.5 }));
  const g = new THREE.Group();
  g.add(mesh);
  return g;
}

export function buildGloveMesh(): THREE.Group {
  // White outer EVA glove with grey wrist ring, sized around hand anchor
  const geom = voxelModel({
    palette: { w: 0xe8eef4, c: 0x9aa7b4 },
    layers: [
      ["www", "www", "www", "www", "www", "www"],
      ["www", "www", "www", "www", "www", "www"],
      ["www", "www", "www", "www", "www", "www"],
      ["www", "www", "www", "www", "www", "www"],
      ["www", "www", "www", "www", "www", "www"],
      ["www", "www", "www", "www", "www", "www"],
    ],
    axis: "z", // front elevation slices along Z
    voxel: 0.34,
  });
  // Simpler: clean rounded block mitten built with boxes in figure px for crisp silhouette
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xe9eff5, roughness: 0.85 });
  const grey = new THREE.MeshStandardMaterial({ color: 0x9aa7b4, roughness: 0.6, metalness: 0.25 });
  geom.dispose();
  const palm = new THREE.Mesh(new THREE.BoxGeometry(4.9, 4.8, 4.9), white);
  palm.position.set(0, -0.2, 1.2);
  const cuff = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.2, 5.2), grey);
  cuff.position.set(0, -1.6, 0); // ring around wrist axis (Z in anchor frame? anchor +Z is along fingers!)
  // Orient cuff perpendicular to finger direction (+Z): so make cuff a flat square slab along Z
  cuff.geometry.dispose();
  cuff.geometry = new THREE.BoxGeometry(5.3, 5.3, 1.1);
  cuff.position.set(0, -0.2, -1.3);
  const knuckle = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.0, 2.2), white);
  knuckle.position.set(0, 1.2, 2.4);
  g.add(palm, cuff, knuckle);
  g.name = "outerGlove";
  return g;
}

/** PLSS backpack attached behind the torso on the back anchor (extends along -Z). */
export function buildBackpack(): { group: THREE.Group; nozzleL: THREE.Object3D; nozzleR: THREE.Object3D } {
  const group = new THREE.Group();
  group.name = "plssPack";
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xdde5ed, roughness: 0.8 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x6d7a88, roughness: 0.55, metalness: 0.3 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xc9543c, roughness: 0.7 });
  const main = new THREE.Mesh(new THREE.BoxGeometry(6.6, 8.6, 2.9), bodyMat);
  main.position.set(0, 0.4, -1.7);
  const top = new THREE.Mesh(new THREE.BoxGeometry(5.8, 1.4, 2.4), darkMat);
  top.position.set(0, 5.2, -1.5);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(6.7, 0.8, 0.3), accentMat);
  stripe.position.set(0, 2.8, -3.15);
  const thr = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.8, 1.2), darkMat);
  thr.position.set(0, -3.6, -1.5);
  group.add(main, top, stripe, thr);

  const nozMat = new THREE.MeshStandardMaterial({ color: 0x3d454f, roughness: 0.4, metalness: 0.6 });
  const nozzleL = new THREE.Object3D();
  const nozzleR = new THREE.Object3D();
  nozzleL.position.set(-2.6, -3.8, -2.2);
  nozzleR.position.set(2.6, -3.8, -2.2);
  for (const n of [nozzleL, nozzleR]) {
    const bell = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.3), nozMat);
    n.add(bell);
    group.add(n);
  }
  return { group, nozzleL, nozzleR };
}

export function buildSidePocket(): THREE.Mesh {
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 4.2, 3.2),
    new THREE.MeshStandardMaterial({ color: 0xc8d2dc, roughness: 0.8 }),
  );
  m.position.set(-0.5, 0.5, 0);
  return m;
}

/** Hollow voxel teacup with amber tea surface inside. */
export function buildTeacup(): THREE.Group {
  const s = 9;
  const h = 8;
  const geom = buildVoxelGeometry(
    {
      size: [s, h, s],
      at(x, y, z) {
        const dx = x - 4;
        const dz = z - 4;
        const d = Math.sqrt(dx * dx + dz * dz);
        if (y === 0 && d <= 3.6) return 0xf0ece2;
        if (d > 4.35 || d < 2.8) return null;
        if (y === 7) return 0xd8cdb8; // rim
        return 0xf4f0e6;
      },
    },
    { voxel: 0.22, anchor: "min" },
  );
  const g = new THREE.Group();
  const porcelain = new THREE.Mesh(geom, voxelMaterial({ roughness: 0.3, metalness: 0.05 }));
  g.add(porcelain);
  // Tea surface block inside (blocky square)
  const tea = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.08, 1.18),
    new THREE.MeshStandardMaterial({ color: 0xb96e24, roughness: 0.18, metalness: 0.05, emissive: 0x3a1a04, emissiveIntensity: 0.4 }),
  );
  tea.position.set(0, 1.22, 0);
  g.add(tea);
  const wrap = new THREE.Group();
  porcelain.position.set(-0.99, 0, -0.99);
  g.position.set(0, -0.88, 0);
  wrap.add(g);
  return wrap;
}

export function buildTeapot(): THREE.Group {
  const geom = voxelSphere(4, (x, y, z, d) => (d > 0.92 ? 0xdfd9cc : 0xeae4d8), { voxel: 0.22 });
  const g = new THREE.Group();
  const body = new THREE.Mesh(geom, voxelMaterial({ roughness: 0.35 }));
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.3, 1.1), new THREE.MeshStandardMaterial({ color: 0xeae4d8, roughness: 0.35 }));
  lid.position.y = 1.15;
  const knob = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.3, 0.35), new THREE.MeshStandardMaterial({ color: 0x8c2f26, roughness: 0.4 }));
  knob.position.y = 1.45;
  const spout = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.9, 0.42), new THREE.MeshStandardMaterial({ color: 0xeae4d8, roughness: 0.35 }));
  spout.position.set(1.1, 0.4, 0);
  spout.rotation.z = -0.5;
  g.add(body, lid, knob, spout);
  return g;
}

export function buildMagnifier(): THREE.Group {
  const g = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 2.8), new THREE.MeshStandardMaterial({ color: 0x2d241d, roughness: 0.7 }));
  handle.position.z = 0.8;
  const brass = new THREE.MeshStandardMaterial({ color: 0xb99243, roughness: 0.35, metalness: 0.7 });
  const ringGeom = buildVoxelGeometry({
    size: [10, 10, 2],
    at(x, y, z) {
      const d = Math.hypot(x - 4.5, y - 4.5);
      return d <= 4.8 && d >= 3.2 ? 0xb99243 : null;
    },
  }, { voxel: 0.35 });
  const ring = new THREE.Mesh(ringGeom, brass);
  ring.rotation.x = Math.PI / 2; // ring flat in XY? orient ring face along Z for viewing
  ring.rotation.x = 0;
  ring.position.set(0, 0, -0.2);
  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 2.1, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xcde8f5, transparent: true, opacity: 0.35, roughness: 0.1 }),
  );
  glass.position.set(0, 0, -0.15);
  g.add(handle, ring, glass);
  return g;
}

export function buildPliers(): THREE.Group {
  const g = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: 0x9aa3ad, roughness: 0.35, metalness: 0.7 });
  const grip = new THREE.MeshStandardMaterial({ color: 0x9d3228, roughness: 0.7 });
  const jawL = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 2.2), steel);
  jawL.position.set(-0.22, 0, 1.1);
  jawL.rotation.y = -0.08;
  const jawR = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 2.2), steel);
  jawR.position.set(0.22, 0, 1.1);
  jawR.rotation.y = 0.08;
  const hL = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.42, 2.8), grip);
  hL.position.set(-0.55, 0, -1.0);
  hL.rotation.y = 0.16;
  const hR = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.42, 2.8), grip);
  hR.position.set(0.55, 0, -1.0);
  hR.rotation.y = -0.16;
  g.add(jawL, jawR, hL, hR);
  return g;
}

export function buildKnife(): THREE.Group {
  const g = new THREE.Group();
  const h = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 2.2), new THREE.MeshStandardMaterial({ color: 0x262320, roughness: 0.8 }));
  h.position.z = -0.6;
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.65, 3.6), new THREE.MeshStandardMaterial({ color: 0xc9d1d8, roughness: 0.25, metalness: 0.85 }));
  blade.position.set(0, 0.16, 2.2);
  g.add(h, blade);
  return g;
}

export function buildGlueBottle(): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.0, 1.4), new THREE.MeshStandardMaterial({ color: 0xe8e4d6, roughness: 0.5 }));
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.1, 0.7), new THREE.MeshStandardMaterial({ color: 0xc94832, roughness: 0.5 }));
  cap.position.y = 2.0;
  g.add(body, cap);
  return g;
}

export function buildPhone(): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.0, 3.9, 0.32), new THREE.MeshStandardMaterial({ color: 0x15181c, roughness: 0.4, metalness: 0.4 }));
  const scr = new THREE.Mesh(new THREE.BoxGeometry(1.7, 3.2, 0.05), new THREE.MeshBasicMaterial({ color: 0xbde4ff }));
  scr.position.z = 0.18;
  g.add(body, scr);
  return g;
}

export function buildCameraProp(): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.4, 2.2), new THREE.MeshStandardMaterial({ color: 0x232830, roughness: 0.5, metalness: 0.4 }));
  const lens = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.8), new THREE.MeshStandardMaterial({ color: 0x3a4552, roughness: 0.3, metalness: 0.6 }));
  lens.position.z = 1.8;
  const glass = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 0.1), new THREE.MeshBasicMaterial({ color: 0x6bb4f0 }));
  glass.position.z = 2.72;
  g.add(body, lens, glass);
  return g;
}

/** Octagonal blocky rod along Y (for cartridge sticks & meteorite cylinders). */
export function makeRod(radiusVox: number, lenVox: number, voxel: number, colors: number[]): THREE.BufferGeometry {
  const s = radiusVox * 2 + 1;
  const r = radiusVox + 0.35;
  return buildVoxelGeometry({
    size: [s, lenVox, s],
    at(x, y, z) {
      const dx = x - radiusVox;
      const dz = z - radiusVox;
      if (dx * dx + dz * dz > r * r) return null;
      return colors[Math.floor(hash1(x * 17 + z * 31 + y * 7) * colors.length) % colors.length];
    },
  }, { voxel });
}

/** Lumpy voxel meteorite rock with regmaglypt dimples, cached geometry. */
const rockGeoCache = new Map<string, THREE.BufferGeometry>();

export function meteoriteGeometry(
  radiusVox: number,
  seed: number,
  voxel: number,
  palette: number[],
  metallicPits = false,
): THREE.BufferGeometry {
  const key = `${radiusVox}-${seed}-${voxel}-${palette[0]}-${metallicPits}`;
  const hit = rockGeoCache.get(key);
  if (hit) return hit;
  const span = radiusVox * 2 + 2;
  const c = (span - 1) / 2;
  // Pit centers on surface
  const pits: Array<[number, number, number, number]> = [];
  for (let i = 0; i < 9; i++) {
    const a = hash1(seed * 13 + i * 7) * Math.PI * 2;
    const b = Math.acos(2 * hash1(seed * 29 + i * 11) - 1);
    const px = Math.sin(b) * Math.cos(a) * radiusVox * 0.88;
    const py = Math.cos(b) * radiusVox * 0.88;
    const pz = Math.sin(b) * Math.sin(a) * radiusVox * 0.88;
    pits.push([px, py, pz, radiusVox * (0.32 + hash1(i + seed) * 0.25)]);
  }
  const geom = buildVoxelGeometry({
    size: [span, span, span],
    at(x, y, z) {
      const dx = x - c;
      const dy = y - c;
      const dz = z - c;
      let d = Math.sqrt(dx * dx + dy * dy * 1.12 + dz * dz * 0.94);
      const lump = (hash1(x * 31 + y * 17 + z * 13 + seed * 7) - 0.5) * 0.65;
      let pitDepth = 0;
      for (const [px, py, pz, pr] of pits) {
        const pd = Math.hypot(dx - px, dy - py, dz - pz);
        if (pd < pr) pitDepth = Math.max(pitDepth, (1 - pd / pr) * radiusVox * 0.32);
      }
      d += lump + pitDepth;
      if (d > radiusVox) return null;
      const h = hash1(x * 97 + y * 53 + z * 19 + seed);
      if (metallicPits && pitDepth > 0.15 && h > 0.4) return palette[2] ?? palette[0];
      return palette[Math.floor(h * palette.length) % palette.length];
    },
  }, { voxel });
  rockGeoCache.set(key, geom);
  return geom;
}

export function makeMeteoriteMesh(
  radiusVox: number,
  seed: number,
  voxel: number,
  palette: number[],
  metalness = 0.2,
): THREE.Mesh {
  const geom = meteoriteGeometry(radiusVox, seed, voxel, palette, metalness > 0.25);
  return new THREE.Mesh(geom, voxelMaterial({ roughness: metalness > 0.25 ? 0.45 : 0.78, metalness }));
}

/** Bullet cartridge for basement table: propellant stick + removable tip (metres). */
export function buildCaselessRound(): { group: THREE.Group; tip: THREE.Mesh; stick: THREE.Mesh } {
  const group = new THREE.Group();
  const stick = new THREE.Mesh(
    makeRod(2, 32, 0.0022, [0x4a5236, 0x565f3e]),
    voxelMaterial({ roughness: 0.85 }),
  );
  stick.position.y = 0.0352;
  const tip = new THREE.Mesh(
    new THREE.BoxGeometry(0.0095, 0.015, 0.0095),
    new THREE.MeshStandardMaterial({ color: 0xb67342, roughness: 0.35, metalness: 0.65 }),
  );
  tip.position.y = 0.076;
  group.add(stick, tip);
  return { group, tip, stick };
}
