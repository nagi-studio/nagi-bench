import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial, voxelModel, voxelSphere } from "@agentbench/voxel-kit";
import { box, hash3, mulberry32 } from "./util";

/**
 * Props. Small objects are drawn as character grids (voxelModel) or merged
 * voxel geometry so they stay in the block language. A prop built for a hand
 * anchor points its business end along +Z.
 */

const IRON_DARK = 0x3b3733;
const IRON_MID = 0x554e46;
const IRON_LIT = 0x6e6459;
const METAL = 0x2b2f36;
const METAL_LIT = 0x49505b;

/** 2010式 pistol: barrel along +Z, grip along -Y. ~0.24 m long. */
export function makePistol(): THREE.Group {
  const g = voxelModel({
    palette: { "#": METAL, m: METAL_LIT, g: 0x4a3a2c, d: 0x1c1f24 },
    layers: [
      [
        "........mm",
        ".#########",
        "##########",
        "###......."
        , "##........",
        " ##.......",
        " ##.......",
      ],
      [
        "........mm",
        ".#########",
        "##########",
        "####......",
        " ###......",
        "  ##......",
        "  ##......",
      ],
      [
        "........mm",
        ".#########",
        "##########",
        "###.......",
        " ##.......",
        " ##.......",
        " ##.......",
      ],
    ],
    axis: "x",
    voxel: 0.36,
    anchor: "center",
  });
  const group = new THREE.Group();
  const mesh = new THREE.Mesh(g, voxelMaterial({ roughness: 0.55, metalness: 0.55 }));
  // Seat the grip (rear-bottom of the side elevation) in the fist: +Z barrel.
  mesh.position.set(0, 0.03, 0.075);
  group.add(mesh);
  return group;
}

/** Rifle scope adapted with a magnet clamp; tube along +Z. */
export function makeScope(): THREE.Group {
  const group = new THREE.Group();
  const tube = box(0.055, 0.055, 0.19, 0x22262c, { roughness: 0.4, metalness: 0.6 });
  const eye = box(0.062, 0.062, 0.03, 0x14181e, { roughness: 0.4, metalness: 0.6 });
  eye.position.z = -0.1;
  const glass = box(0.045, 0.045, 0.008, 0x7fb2d8, { emissive: 0x2a4a66, emissiveIntensity: 0.7, roughness: 0.1 });
  glass.position.z = 0.098;
  const clamp = box(0.05, 0.03, 0.05, 0x3a4048, { metalness: 0.7, roughness: 0.35 });
  clamp.position.y = -0.042;
  group.add(tube, eye, glass, clamp);
  return group;
}

/** Detachable magazine. */
export function makeMagazine(): THREE.Mesh {
  return box(0.035, 0.09, 0.055, 0x2e323a, { roughness: 0.5, metalness: 0.5 });
}

/** Caseless round: propellant block + dark projectile tip, pointing +Z. */
export function makeCartridge(): THREE.Group {
  const group = new THREE.Group();
  const body = box(0.011, 0.011, 0.03, 0xb9a27a, { roughness: 0.8 });
  const tip = box(0.008, 0.008, 0.012, 0x3b3733, { roughness: 0.4, metalness: 0.5 });
  tip.position.z = 0.021;
  group.add(body, tip);
  return group;
}

/** A raw meteorite: irregular dark rock with metallic flecks. */
export function makeMeteorite(radiusVox: number, seed: number, voxel = 0.02): THREE.Mesh {
  const geo = voxelSphere(radiusVox, (x, y, z, d) => {
    if (d > 0.72 && hash3(x + seed * 17, y, z) > 0.86) return null; // pitted skin
    const r = hash3(x * 3 + seed, y * 5, z * 7);
    if (r > 0.9) return IRON_LIT;
    if (r > 0.55) return IRON_MID;
    return IRON_DARK;
  }, { voxel });
  const mesh = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.5, metalness: 0.6 }));
  mesh.castShadow = true;
  return mesh;
}

/** Cut meteorite cylinder (pencil thick), axis along Y. */
export function makeMeteoriteRod(length = 0.5, r = 0.035): THREE.Mesh {
  const geo = buildVoxelGeometry(
    {
      size: [3, Math.max(2, Math.round(length / 0.03)), 3],
      at(x, y, z) {
        const dx = x - 1, dz = z - 1;
        if (dx * dx + dz * dz > 2.2) return null;
        return hash3(x, y, z) > 0.7 ? IRON_MID : IRON_DARK;
      },
    },
    { voxel: r / 1.5, anchor: "min" },
  );
  const mesh = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.45, metalness: 0.6 }));
  mesh.castShadow = true;
  return mesh;
}

/** Small finished cylinder segment (a bullet core), axis along Z. */
export function makeCore(): THREE.Mesh {
  const m = box(0.012, 0.012, 0.028, 0x453f38, { roughness: 0.4, metalness: 0.65 });
  return m;
}

/** Tea cup: white porcelain with tea surface. */
export function makeTeacup(): THREE.Group {
  const group = new THREE.Group();
  const cup = box(0.075, 0.07, 0.075, 0xe9e4d8, { roughness: 0.35 });
  cup.position.y = 0.035;
  const tea = box(0.058, 0.006, 0.058, 0x6d4c26, { roughness: 0.15 });
  tea.position.y = 0.062;
  group.add(cup, tea);
  return group;
}

/** Teapot. */
export function makeTeapot(): THREE.Group {
  const group = new THREE.Group();
  const body = box(0.13, 0.1, 0.13, 0x7a4a3a, { roughness: 0.5 });
  body.position.y = 0.05;
  const lid = box(0.07, 0.025, 0.07, 0x6b3f31, { roughness: 0.5 });
  lid.position.y = 0.112;
  const spout = box(0.03, 0.03, 0.07, 0x7a4a3a, { roughness: 0.5 });
  spout.position.set(0, 0.07, 0.095);
  const handle = box(0.02, 0.07, 0.03, 0x6b3f31, { roughness: 0.5 });
  handle.position.set(0, 0.06, -0.085);
  group.add(body, lid, spout, handle);
  return group;
}

/** Cloth bundle target; can show closed (hanging) or open (beef exposed). */
export interface BundleRig {
  group: THREE.Group;
  closed: THREE.Group;
  opened: THREE.Group;
}
export function makeBundle(): BundleRig {
  const group = new THREE.Group();
  const clothMat = { roughness: 0.95 };
  const closed = new THREE.Group();
  const wrap = box(0.5, 0.66, 0.3, 0xd8d1c0, clothMat);
  const strap1 = box(0.52, 0.05, 0.32, 0x8a8272, clothMat);
  strap1.position.y = 0.12;
  const strap2 = box(0.52, 0.05, 0.32, 0x8a8272, clothMat);
  strap2.position.y = -0.14;
  closed.add(wrap, strap1, strap2);
  // Entry holes appear after the test shots.
  const holes: THREE.Mesh[] = [];
  const holePos: [number, number][] = [[-0.1, 0.14], [0.06, 0.05], [-0.03, -0.08], [0.12, -0.02], [-0.12, -0.18]];
  for (const [hx, hy] of holePos) {
    const h = box(0.03, 0.03, 0.012, 0x241d16, { roughness: 1 });
    h.name = "hole";
    h.position.set(hx, hy, 0.155);
    h.visible = false;
    holes.push(h);
    closed.add(h);
  }
  const opened = new THREE.Group();
  const beef = box(0.42, 0.5, 0.24, 0xb04038, { roughness: 0.7 });
  const fat = box(0.43, 0.06, 0.25, 0xd8b8a8, { roughness: 0.8 });
  fat.position.y = 0.2;
  const flapL = box(0.16, 0.6, 0.03, 0xd8d1c0, clothMat);
  flapL.position.set(-0.29, 0, 0.12);
  flapL.rotation.y = 1.15;
  const flapR = box(0.16, 0.6, 0.03, 0xd8d1c0, clothMat);
  flapR.position.set(0.29, 0, 0.12);
  flapR.rotation.y = -1.15;
  opened.add(beef, fat, flapL, flapR);
  opened.visible = false;
  group.add(closed, opened);
  return { group, closed, opened };
}

/** Palmful of shattered meteorite grit. */
export function makeGrit(): THREE.Group {
  const group = new THREE.Group();
  const rng = mulberry32(99);
  for (let i = 0; i < 14; i++) {
    const s = 0.006 + rng() * 0.008;
    const g = box(s, s, s, rng() > 0.5 ? IRON_MID : IRON_DARK, { metalness: 0.5, roughness: 0.5 });
    g.position.set((rng() - 0.5) * 0.05, rng() * 0.012, (rng() - 0.5) * 0.05);
    group.add(g);
  }
  return group;
}

/** Magnifier on an articulated bench arm. */
export function makeMagnifier(): THREE.Group {
  const group = new THREE.Group();
  const base = box(0.1, 0.03, 0.1, 0x3a3f45, { metalness: 0.5, roughness: 0.4 });
  const arm1 = box(0.025, 0.34, 0.025, 0x565c64, { metalness: 0.6, roughness: 0.35 });
  arm1.position.set(0, 0.18, 0);
  const arm2 = box(0.025, 0.025, 0.3, 0x565c64, { metalness: 0.6, roughness: 0.35 });
  arm2.position.set(0, 0.35, 0.14);
  const ring = new THREE.Group();
  const rim = box(0.13, 0.13, 0.02, 0x767c84, { metalness: 0.7, roughness: 0.3 });
  const lens = box(0.1, 0.1, 0.012, 0xbcd8e8, { roughness: 0.05 });
  (lens.material as THREE.MeshStandardMaterial).transparent = true;
  (lens.material as THREE.MeshStandardMaterial).opacity = 0.4;
  ring.add(rim, lens);
  ring.position.set(0, 0.33, 0.3);
  ring.rotation.x = -0.9;
  group.add(base, arm1, arm2, ring);
  return group;
}

/** Display cabinet: wooden frame, glass front, lit shelves of stones. */
export function makeCabinet(seed: number): THREE.Group {
  const group = new THREE.Group();
  const W = 1.25, H = 2.1, D = 0.5;
  const wood = 0x4a3423, woodD = 0x3a2818;
  const frame = [
    box(W, 0.06, D, woodD), // top
    box(W, 0.08, D, woodD), // base
    box(0.06, H, D, wood), // left
    box(0.06, H, D, wood), // right
  ];
  frame[0]!.position.y = H / 2;
  frame[1]!.position.y = -H / 2 + 0.04;
  frame[2]!.position.x = -W / 2 + 0.03;
  frame[3]!.position.x = W / 2 - 0.03;
  group.add(...frame);
  const back = box(W - 0.1, H - 0.1, 0.03, 0x2e2117);
  back.position.z = -D / 2 + 0.03;
  group.add(back);
  // Shelves + stones + light strips.
  const shelves = 4;
  for (let s = 0; s < shelves; s++) {
    const y = -H / 2 + 0.35 + s * ((H - 0.55) / (shelves - 1) / 1.35);
    const shelf = box(W - 0.12, 0.035, D - 0.08, wood);
    shelf.position.set(0, y, 0);
    group.add(shelf);
    const strip = box(W - 0.16, 0.018, 0.03, 0xffe8c0, { emissive: 0xffd9a0, emissiveIntensity: 2.2 });
    strip.position.set(0, y + 0.32, D / 2 - 0.08);
    group.add(strip);
    const rng = mulberry32(seed * 31 + s);
    const n = 2 + Math.floor(rng() * 2);
    for (let i = 0; i < n; i++) {
      const rock = makeMeteorite(1.6 + rng() * 1.6, seed * 10 + s * 3 + i, 0.016);
      rock.position.set(-W / 2 + 0.25 + (i + 0.5) * ((W - 0.5) / n), y + 0.075, (rng() - 0.5) * 0.14);
      rock.rotation.y = rng() * Math.PI;
      group.add(rock);
    }
  }
  // Glass front.
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xcfe0ea, transparent: true, opacity: 0.12, roughness: 0.06, metalness: 0.1,
    depthWrite: false,
  });
  const glass = new THREE.Mesh(new THREE.BoxGeometry(W - 0.1, H - 0.12, 0.015), glassMat);
  glass.position.z = D / 2 - 0.02;
  group.add(glass);
  return group;
}

/** Simple wooden table. */
export function makeTable(w: number, h: number, d: number, color = 0x5a4028): THREE.Group {
  const group = new THREE.Group();
  const top = box(w, 0.05, d, color);
  top.position.y = h - 0.025;
  group.add(top);
  const legW = 0.07;
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
    const leg = box(legW, h - 0.05, legW, 0x4a3420);
    leg.position.set(sx * (w / 2 - legW), (h - 0.05) / 2, sz * (d / 2 - legW));
    group.add(leg);
  }
  return group;
}

/** Square stool. */
export function makeStool(): THREE.Group {
  const group = new THREE.Group();
  const seat = box(0.42, 0.05, 0.42, 0x54402c);
  seat.position.y = 0.48;
  group.add(seat);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
    const leg = box(0.05, 0.46, 0.05, 0x453322);
    leg.position.set(sx * 0.16, 0.23, sz * 0.16);
    group.add(leg);
  }
  return group;
}

/** Workbench with vice and tools for the collector. */
export function makeWorkbench(): THREE.Group {
  const group = makeTable(2.3, 0.92, 0.85, 0x4f3a24) as THREE.Group;
  const viceBase = box(0.2, 0.1, 0.14, 0x50565e, { metalness: 0.6, roughness: 0.4 });
  viceBase.position.set(-0.8, 0.97, 0.15);
  const viceJaw = box(0.2, 0.08, 0.05, 0x656c75, { metalness: 0.65, roughness: 0.35 });
  viceJaw.position.set(-0.8, 1.06, 0.15);
  group.add(viceBase, viceJaw);
  const rng = mulberry32(7);
  for (let i = 0; i < 4; i++) {
    const tool = box(0.02, 0.02, 0.16 + rng() * 0.1, 0x777d85, { metalness: 0.6, roughness: 0.4 });
    tool.position.set(-0.3 + i * 0.18, 0.955, -0.2 + rng() * 0.15);
    tool.rotation.y = rng() * 0.8;
    group.add(tool);
  }
  const lampArm = box(0.03, 0.5, 0.03, 0x3c424a, { metalness: 0.5 });
  lampArm.position.set(0.85, 1.2, -0.25);
  const lampHead = box(0.16, 0.1, 0.16, 0x2f6e4f, { roughness: 0.5 });
  lampHead.position.set(0.85, 1.47, -0.18);
  const bulb = box(0.1, 0.03, 0.1, 0xfff2d0, { emissive: 0xffe6b8, emissiveIntensity: 3 });
  bulb.position.set(0.85, 1.41, -0.18);
  group.add(lampArm, lampHead, bulb);
  const magnifier = makeMagnifier();
  magnifier.position.set(0.15, 0.92, -0.1);
  group.add(magnifier);
  return group;
}

/** CNC machine for the workshop scene. */
export interface CncRig {
  group: THREE.Group;
  head: THREE.Group;
  spindle: THREE.Mesh;
  rod: THREE.Mesh;
  sparkOrigin: THREE.Vector3;
}
export function makeCnc(): CncRig {
  const group = new THREE.Group();
  const body = 0x5a6660, bodyD = 0x49534e, panel = 0x39423e;
  const base = box(2.6, 1.0, 1.5, body);
  base.position.y = 0.5;
  const tableTop = box(2.2, 0.1, 1.1, 0x6d7a74, { metalness: 0.4, roughness: 0.5 });
  tableTop.position.y = 1.05;
  const gantryL = box(0.22, 1.0, 0.3, bodyD);
  gantryL.position.set(-0.95, 1.6, 0);
  const gantryR = box(0.22, 1.0, 0.3, bodyD);
  gantryR.position.set(0.95, 1.6, 0);
  const beam = box(2.1, 0.28, 0.34, bodyD);
  beam.position.y = 2.14;
  const head = new THREE.Group();
  const headBox = box(0.4, 0.5, 0.4, panel);
  const spindle = box(0.09, 0.34, 0.09, 0x9aa3ad, { metalness: 0.8, roughness: 0.25 });
  spindle.position.y = -0.4;
  const cutter = box(0.05, 0.12, 0.05, 0xd8c88a, { metalness: 0.9, roughness: 0.2 });
  cutter.position.y = -0.6;
  head.add(headBox, spindle, cutter);
  head.position.set(0.1, 1.95, 0);
  // The meteorite blank clamped on the table.
  const rod = makeMeteoriteRod(0.5, 0.045);
  rod.rotation.z = Math.PI / 2;
  rod.position.set(0.1, 1.16, 0);
  const clampA = box(0.1, 0.14, 0.16, 0x777f88, { metalness: 0.6 });
  clampA.position.set(-0.18, 1.16, 0);
  const clampB = box(0.1, 0.14, 0.16, 0x777f88, { metalness: 0.6 });
  clampB.position.set(0.4, 1.16, 0);
  // Control panel with a glowing screen.
  const panelBox = box(0.5, 0.7, 0.12, panel);
  panelBox.position.set(1.55, 1.5, 0.35);
  panelBox.rotation.y = -0.5;
  const screen = box(0.36, 0.26, 0.02, 0x0d221a, { emissive: 0x2fae7a, emissiveIntensity: 1.6 });
  screen.position.set(1.52, 1.62, 0.41);
  screen.rotation.y = -0.5;
  const btnRow = box(0.3, 0.05, 0.02, 0xc2c9d2, { emissive: 0x8892a0, emissiveIntensity: 0.4 });
  btnRow.position.set(1.58, 1.36, 0.38);
  btnRow.rotation.y = -0.5;
  group.add(base, tableTop, gantryL, gantryR, beam, head, rod, clampA, clampB, panelBox, screen, btnRow);
  const sparkOrigin = new THREE.Vector3(0.18, 1.18, 0.05);
  return { group, head, spindle, rod, sparkOrigin };
}

/** Tray with 36 finished meteorite cores, 6x6. */
export function makeCoreTray(): THREE.Group {
  const group = new THREE.Group();
  const tray = box(0.4, 0.025, 0.4, 0x8a8f96, { metalness: 0.5, roughness: 0.4 });
  group.add(tray);
  for (let ix = 0; ix < 6; ix++) {
    for (let iz = 0; iz < 6; iz++) {
      const core = makeCore();
      core.rotation.x = Math.PI / 2; // lie flat
      core.position.set(-0.15 + ix * 0.06, 0.025, -0.15 + iz * 0.06);
      group.add(core);
    }
  }
  return group;
}

/** Tray with 36 caseless cartridges, 6x6. */
export function makeCartridgeTray(): THREE.Group {
  const group = new THREE.Group();
  const mat = box(0.44, 0.012, 0.44, 0x3f464e, { roughness: 0.8 });
  group.add(mat);
  const rounds: THREE.Group[] = [];
  for (let ix = 0; ix < 6; ix++) {
    for (let iz = 0; iz < 6; iz++) {
      const c = makeCartridge();
      c.rotation.x = -Math.PI / 2; // standing, tip up
      c.position.set(-0.165 + ix * 0.066, 0.028, -0.165 + iz * 0.066);
      group.add(c);
      rounds.push(c);
    }
  }
  group.userData.rounds = rounds;
  return group;
}

/** Wrapped bundle of the three stones (cloth sack). */
export function makeClothBundle(): THREE.Group {
  const group = new THREE.Group();
  const cloth = box(0.24, 0.14, 0.18, 0x6a5a44, { roughness: 0.95 });
  cloth.position.y = 0.07;
  const knot = box(0.07, 0.05, 0.07, 0x7a6a52, { roughness: 0.95 });
  knot.position.y = 0.16;
  group.add(cloth, knot);
  return group;
}

/** Phone (dark slab, glowing face). */
export function makePhone(): THREE.Group {
  const group = new THREE.Group();
  const body = box(0.045, 0.008, 0.09, 0x14161a, { roughness: 0.3 });
  const face = box(0.038, 0.002, 0.08, 0x9fc4e8, { emissive: 0x6d9cc8, emissiveIntensity: 1.4 });
  face.position.y = 0.005;
  group.add(body, face);
  return group;
}

/** Pliers. */
export function makePliers(): THREE.Group {
  const group = new THREE.Group();
  const a = box(0.018, 0.015, 0.11, 0xb03a30, { roughness: 0.6 });
  a.rotation.y = 0.16;
  const b = box(0.018, 0.015, 0.11, 0xb03a30, { roughness: 0.6 });
  b.rotation.y = -0.16;
  const jaw = box(0.03, 0.018, 0.045, 0x8a919a, { metalness: 0.7, roughness: 0.3 });
  jaw.position.z = 0.07;
  group.add(a, b, jaw);
  return group;
}

/** Glue bottle. */
export function makeGlue(): THREE.Group {
  const group = new THREE.Group();
  const body = box(0.045, 0.09, 0.045, 0xd8d2c4, { roughness: 0.6 });
  body.position.y = 0.045;
  const nozzle = box(0.012, 0.04, 0.012, 0xc2542e, { roughness: 0.5 });
  nozzle.position.y = 0.11;
  group.add(body, nozzle);
  return group;
}

/** Hanging bulb on a cord. */
export function makeHangingBulb(cordLen = 0.7): { group: THREE.Group; bulb: THREE.Mesh } {
  const group = new THREE.Group();
  const cord = box(0.012, cordLen, 0.012, 0x1c1c1e);
  cord.position.y = -cordLen / 2;
  const socket = box(0.05, 0.05, 0.05, 0x3a3a3e);
  socket.position.y = -cordLen - 0.02;
  const bulb = box(0.075, 0.09, 0.075, 0xffe9c0, { emissive: 0xffd9a0, emissiveIntensity: 4 });
  bulb.position.y = -cordLen - 0.1;
  group.add(cord, socket, bulb);
  return { group, bulb };
}

/** Long newel-post lamp for the gate. */
export function makeLantern(): { group: THREE.Group; light: THREE.PointLight } {
  const group = new THREE.Group();
  const pole = box(0.07, 2.4, 0.07, 0x2c2320);
  pole.position.y = 1.2;
  const cap = box(0.34, 0.08, 0.34, 0x1f1815);
  cap.position.y = 2.46;
  const bodyL = box(0.26, 0.34, 0.26, 0xc23b2e, { emissive: 0xff5a3a, emissiveIntensity: 1.6 });
  bodyL.position.y = 2.24;
  const light = new THREE.PointLight(0xff7a50, 9, 9, 2);
  light.position.y = 2.2;
  group.add(pole, cap, bodyL, light);
  return { group, light };
}
