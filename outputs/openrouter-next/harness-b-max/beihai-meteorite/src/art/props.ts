import * as THREE from "three";
import { buildVoxelGeometry, PX_METRES, voxelMaterial, voxelModel } from "@agentbench/voxel-kit";

/**
 * Props are modelled in "figure px" units (32 px = 1.8 m) so they attach directly
 * to figure.anchors without scaling maths. Use worldScale() when placing a prop
 * in world metre space outside a figure hierarchy.
 */

export const PX = PX_METRES; // 0.05625 m per figure px

export function worldProp<T extends THREE.Object3D>(obj: T, extraScale = 1): T {
  obj.scale.setScalar(PX_METRES * extraScale);
  return obj;
}

export function propMaterial(roughness = 0.6, metalness = 0.25): THREE.MeshStandardMaterial {
  return voxelMaterial({ roughness, metalness });
}

// ---------------- Pistol: 2010 service pistol with moving slide ----------------

const PISTOL_PALETTE = {
  d: 0x23272d, // dark slide steel
  m: 0x3b424b, // lighter steel highlight
  f: 0x1c2026, // polymer frame
  g: 0x3a2f26, // grip panel
  s: 0x555d68, // barrel / sights
};

/** Attach a prop to a figure anchor so its world size is exact metres regardless of rig scale. */
export function attachPropMetres(
  anchor: THREE.Object3D,
  child: THREE.Object3D,
  maxDimMetres: number,
  pos: [number, number, number] = [0, 0, 0],
  rot: [number, number, number] = [0, 0, 0],
): THREE.Object3D {
  child.position.set(0, 0, 0);
  child.rotation.set(0, 0, 0);
  child.scale.set(1, 1, 1);
  child.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(child);
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 1e-6);
  // anchor chain scales by PX_METRES; compensate
  const k = maxDimMetres / maxDim / PX_METRES;
  child.scale.setScalar(k);
  child.position.set(...pos);
  child.rotation.set(...rot);
  anchor.add(child);
  return child;
}

/** Place a prop directly in world metres with an exact largest dimension in metres. */
export function placePropMetres(
  parent: THREE.Object3D,
  child: THREE.Object3D,
  maxDimMetres: number,
  pos: [number, number, number] = [0, 0, 0],
  rot: [number, number, number] = [0, 0, 0],
): THREE.Object3D {
  child.position.set(0, 0, 0);
  child.rotation.set(0, 0, 0);
  child.scale.set(1, 1, 1);
  child.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(child);
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 1e-6);
  child.scale.setScalar(maxDimMetres / maxDim);
  child.position.set(...pos);
  child.rotation.set(...rot);
  parent.add(child);
  return child;
}

export function buildPistol(): { group: THREE.Group; slide: THREE.Mesh } {
  const group = new THREE.Group();
  group.name = "pistol-2010";
  // Use anchor "min": X in [0, sx*V], Y in [0, sy*V] (row 0 at top = max Y), Z in [0, sz*V] (col 0 back at z=0)
  const V = 0.26;
  const rows = 10, cols = 16, thick = 3;
  // Draw frame: rows 3..4 receiver/dust cover full length, rows 6..9 grip at cols 2..4, trigger guard cols 5..8 row 6
  const bodyRows = [
    "................",
    "................",
    "................",
    "fffffffffffffff.",
    "..ffffffffffff..",
    "..ff........f...",
    "..ggf..ff.......",
    "..ggf...........",
    "..ggg...........",
    "...gg...........",
  ].map(r => r.padEnd(cols, ".").slice(0, cols));
  const layers = [bodyRows, bodyRows, bodyRows].map(() => bodyRows);
  const frameGeo = voxelModel({ palette: PISTOL_PALETTE, layers, axis: "x", voxel: V, anchor: "min" });
  const frame = new THREE.Mesh(frameGeo, propMaterial(0.45, 0.5));

  // Grip centre in geometry coords: col 3 -> z=(3+0.5)*V, row 7.5 -> iy_grid = 9-7.5=1.5 -> y=(1.5+0.5)*V=2*V
  // Place grip centre at group origin (0, 0, 0), centred across thickness X (thickness centre = thick*V/2):
  frame.position.set(-thick * V * 0.5, -2 * V, -3.5 * V);
  group.add(frame);

  // Slide: rows 0..2 (top slab), cols 0..14
  const slideRows = [
    "s............s.",
    "ddddddddddddddd",
    "dddddmdddmddddd",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ].map(r => r.padEnd(cols, ".").slice(0, cols));
  const sLayers = [slideRows, slideRows, slideRows];
  const slideGeo = voxelModel({ palette: PISTOL_PALETTE, layers: sLayers, axis: "x", voxel: V, anchor: "min" });
  const slide = new THREE.Mesh(slideGeo, propMaterial(0.32, 0.65));
  // frame row 3 occupies iy_grid = 9-3 = 6 -> y_geom top of row 3 = (6+1)*V = 7*V. With frame shift y (-2*V), frame top in group = 5*V.
  // slide geometry bottom of row 2 (iy_grid = 7) is y_geom = 7*V. We want slide bottom at group y = 5*V -> slide.position.y = 5*V - 7*V = -2*V
  // z: slide col 0..14; align slide col 0 with frame col 0 (frame col 0 z_geom = 0 -> group z = -3.5*V). Slide col 0 geom z = 0 -> slide.position.z = -3.5*V
  const homeY = -2 * V;
  const homeZ = -3.5 * V;
  slide.position.set(-thick * V * 0.5, homeY, homeZ);
  group.add(slide);

  // rear iron sight on top of slide (local to slide; slide top row 0 top y in slide-local is (9+1)*V - 7*V? compute relative to slide origin:)
  // slide origin (0,0,0) corresponds to geom (0,0,0); top of row 0 (iy_grid=9) is y_geom = 10*V. slide.position.y = -2*V -> sight local y relative to slide = 10*V = 2.6 units
  const sight = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.2, 0.26),
    new THREE.MeshStandardMaterial({ color: 0x111418, roughness: 0.4, metalness: 0.6 }),
  );
  // relative to slide.position, top of slide is at local y = 10*V:
  sight.position.set(thick * V * 0.5, 10 * V + 0.1, 1.2 * V + 1.2);
  slide.add(sight);

  (group as unknown as { slideHomeZ: number }).slideHomeZ = homeZ;
  (group as unknown as { slideHomeY: number }).slideHomeY = homeY;
  return { group, slide };
}

// ---------------- Rifle scope converted with magnetic mount ----------------

export function buildScope(): THREE.Group {
  const group = new THREE.Group();
  group.name = "magnetic-scope";
  // build scope with explicit blocks along +Z (barrel direction)
  const tubeMat = new THREE.MeshStandardMaterial({ color: 0x242a33, roughness: 0.35, metalness: 0.65 });
  const ringMat = new THREE.MeshStandardMaterial({ color: 0x4a5563, roughness: 0.4, metalness: 0.7 });
  // central tube along Z
  group.add(boxLocal(0.62, 0.62, 2.6, tubeMat, 0, 0, 0));
  // objective bell at +Z end (wider)
  group.add(boxLocal(0.88, 0.88, 0.9, tubeMat, 0, 0, 1.45));
  // eyepiece at -Z end
  group.add(boxLocal(0.76, 0.76, 0.7, tubeMat, 0, 0, -1.45));
  // magnet clamp mount underneath (on -Y so it attaches to pistol rail)
  group.add(boxLocal(0.72, 0.34, 1.2, ringMat, 0, -0.44, -0.1));
  // blue glass objective lens
  group.add(boxLocal(0.68, 0.68, 0.06, new THREE.MeshStandardMaterial({ color: 0x3a84b8, roughness: 0.12, metalness: 0.9, emissive: 0x0c2438, emissiveIntensity: 0.7 }), 0, 0, 1.92));
  // dark ocular
  group.add(boxLocal(0.54, 0.54, 0.06, new THREE.MeshStandardMaterial({ color: 0x10161e, roughness: 0.2, metalness: 0.5 }), 0, 0, -1.82));
  return group;
}

function boxLocal(w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z);
  return mesh;
}

// ---------------- Magazine ----------------

export function buildMagazine(): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 2.1, 0.72),
    new THREE.MeshStandardMaterial({ color: 0x262b32, roughness: 0.4, metalness: 0.65 }),
  );
  body.position.y = -0.8;
  g.add(body);
  // 4 round tips visible on top
  for (let i = 0; i < 4; i++) {
    const tip = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.24, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x5c5348, roughness: 0.5, metalness: 0.6 }),
    );
    tip.position.set(0, 0.35, -0.22 + i * 0.15);
    g.add(tip);
  }
  return g;
}

// ---------------- Meteorites (irregular voxel bodies, Widmanstätten pattern) ----------------

function hash3(x: number, y: number, z: number, seed: number): number {
  let h = (x * 374761393 + y * 668265263 + z * 2147483647 + seed * 1274126177) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function buildMeteorRock(radiusPx: number, seed = 1, martian = false): THREE.Mesh {
  const R = Math.max(1.5, radiusPx);
  const span = Math.ceil(R * 2.4);
  const c = span / 2;
  const geo = buildVoxelGeometry(
    {
      size: [span, span, span],
      at(x, y, z) {
        const dx = (x + 0.5 - c) / R;
        const dy = (y + 0.5 - c) / (R * 0.84);
        const dz = (z + 0.5 - c) / (R * 0.92);
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        // angular regmaglypt faceting + random lumps
        const lump = 0.86 + 0.18 * hash3(Math.floor(x / 2), Math.floor(y / 2), Math.floor(z / 2), seed);
        if (d > lump) return null;
        // colour: iron-nickel dark grey with metallic silver Widmanstätten cross-hatch lines
        const h = hash3(x, y, z, seed + 17);
        if (martian) {
          // Mars achondrite: dark rust-grey breccia
          return h > 0.78 ? 0x8a7c6a : h > 0.35 ? 0x6b5b4c : 0x4e4238;
        }
        const widman = ((x + y + z * 2) % 7 === 0 || (x - y) % 9 === 0) && d > lump * 0.72;
        if (widman) return h > 0.4 ? 0x7d8692 : 0x68707c;
        return h > 0.75 ? 0x4b5059 : h > 0.3 ? 0x363a42 : 0x272a31;
      },
    },
    { voxel: 1, anchor: "center" },
  );
  const mesh = new THREE.Mesh(geo, propMaterial(0.42, 0.58));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Pencil-thick meteor cylinder segment (used in bullets & machining tray). */
export function buildMeteorSegment(sizeScale = 1): THREE.Group {

  // Use a compact blocky cylinder (5x4 voxel octagon footprint) for clear silhouette
  const oct = buildVoxelGeometry(
    {
      size: [5, 4, 5],
      at(x, y, z) {
        const dx = x - 2, dz = z - 2;
        if (dx * dx + dz * dz > 5) return null;
        return ((x + y + z) % 3 === 0) ? 0x8b95a3 : 0x4a505a;
      },
    },
    { voxel: 0.16, anchor: "center" },
  );
  const mesh = new THREE.Mesh(oct, propMaterial(0.4, 0.6));
  const g = new THREE.Group();
  g.add(mesh);
  g.scale.setScalar(sizeScale);
  return g;
}

/** Caseless round: propellant stick + glued bullet head / meteor segment. */
export function buildCartridge(withMeteor = false): { group: THREE.Group; head: THREE.Object3D; charge: THREE.Mesh } {
  const group = new THREE.Group();
  // propellant column (dark khaki-brown)
  const chargeGeo = buildVoxelGeometry(
    {
      size: [3, 6, 3],
      at(x, y, z) {
        if (x === 0 && z === 0 || x === 2 && z === 2) return null;
        return y === 5 ? 0x5c523d : 0x6f6348;
      },
    },
    { voxel: 0.15, anchor: "center" },
  );
  const charge = new THREE.Mesh(chargeGeo, propMaterial(0.75, 0.15));
  charge.position.y = -0.3;
  group.add(charge);

  // head (copper-jacket bullet or meteor segment)
  let head: THREE.Object3D;
  if (withMeteor) {
    head = buildMeteorSegment(0.85);
  } else {
    head = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.48, 0.38),
      new THREE.MeshStandardMaterial({ color: 0x6e4722, roughness: 0.55, metalness: 0.5 }),
    );
  }
  head.position.y = 0.38;
  group.add(head);
  return { group, head, charge };
}

// ---------------- Hand tools ----------------

export function buildPliers(): THREE.Group {
  const g = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: 0x9aa3ad, roughness: 0.3, metalness: 0.8 });
  const grip = new THREE.MeshStandardMaterial({ color: 0x8c2b24, roughness: 0.7 });
  for (const s of [-1, 1]) {
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 1.6), grip);
    handle.position.set(s * 0.3, -0.2, -0.7);
    handle.rotation.y = s * -0.12;
    g.add(handle);
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.32, 1.1), steel);
    jaw.position.set(s * 0.12, 0, 0.6);
    jaw.rotation.y = s * 0.06;
    g.add(jaw);
  }
  const pivot = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.4), steel);
  pivot.position.set(0, 0, 0.15);
  g.add(pivot);
  return g;
}

export function buildWrench(): THREE.Group {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color: 0xa8b2bc, roughness: 0.3, metalness: 0.85 });
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 2.6), m);
  bar.position.z = -0.6;
  g.add(bar);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.26, 0.8), m);
  head.position.z = 0.9;
  g.add(head);
  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.5), new THREE.MeshStandardMaterial({ color: 0x2a2e33 }));
  jaw.position.set(0.18, 0.02, 1.0);
  g.add(jaw);
  return g;
}

export function buildGlueGun(): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x2f5b8a, roughness: 0.5, metalness: 0.2 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.8, 1.8), bodyMat);
  body.position.set(0, 0.25, -0.2);
  g.add(body);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.1, 0.5), bodyMat);
  grip.position.set(0, -0.5, -0.65);
  grip.rotation.x = 0.2;
  g.add(grip);
  const nozzle = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.9), new THREE.MeshStandardMaterial({ color: 0xb8c0c8, metalness: 0.85, roughness: 0.25 }));
  nozzle.position.set(0, 0.25, 1.05);
  g.add(nozzle);
  const stick = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 1.0), new THREE.MeshStandardMaterial({ color: 0xeae2c8, roughness: 0.5 }));
  stick.position.set(0, 0.25, -1.45);
  g.add(stick);
  return g;
}

export function buildMagnifier(): THREE.Group {
  const g = new THREE.Group();
  // voxel ring for rim (octagon of blocks)
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x3c3326, roughness: 0.5, metalness: 0.3 });
  const r = 0.85;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.24), rimMat);
    b.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
    g.add(b);
  }
  // lens glass (flat thin translucent box — voxel plane)
  const lens = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 1.4, 0.05),
    new THREE.MeshStandardMaterial({ color: 0xbfe0ea, transparent: true, opacity: 0.25, roughness: 0.1, metalness: 0.1 }),
  );
  g.add(lens);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 1.8), new THREE.MeshStandardMaterial({ color: 0x4a2e18, roughness: 0.6 }));
  handle.position.set(0, 0, -1.7);
  g.add(handle);
  // orient lens upright facing forward +Z: currently ring lies in XY plane (faces ±Z) — rotate 90 deg so lens faces forward +Z
  // Keep handle along -Y below hand:
  g.rotation.x = Math.PI / 2;
  return g;
}

export function buildPhone(): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 1.85), new THREE.MeshStandardMaterial({ color: 0x14171c, roughness: 0.3, metalness: 0.6 }));
  g.add(body);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.03, 1.62), new THREE.MeshBasicMaterial({ color: 0x9fd0e8 }));
  screen.position.y = 0.09;
  g.add(screen);
  return g;
}

export function buildKnife(): THREE.Group {
  const g = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.32, 1.3), new THREE.MeshStandardMaterial({ color: 0x3c2a1e, roughness: 0.7 }));
  handle.position.z = -0.4;
  g.add(handle);
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.38, 1.8), new THREE.MeshStandardMaterial({ color: 0xd2dae2, metalness: 0.9, roughness: 0.18 }));
  blade.position.set(0, -0.05, 1.1);
  g.add(blade);
  return g;
}

export function buildTweezers(): THREE.Group {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color: 0xb8c4cf, metalness: 0.85, roughness: 0.25 });
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 1.8), m);
    leg.position.set(s * 0.14, 0, 0);
    leg.rotation.y = -s * 0.05;
    g.add(leg);
  }
  return g;
}

export function buildBrush(): THREE.Group {
  const g = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 2.0), new THREE.MeshStandardMaterial({ color: 0x7a5230, roughness: 0.7 }));
  handle.position.z = -0.6;
  g.add(handle);
  const ferrule = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.4, 0.4), new THREE.MeshStandardMaterial({ color: 0xaab4be, metalness: 0.8, roughness: 0.3 }));
  ferrule.position.z = 0.6;
  g.add(ferrule);
  const bristles = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.36, 1.2), new THREE.MeshStandardMaterial({ color: 0xcab68a, roughness: 0.95 }));
  bristles.position.z = 1.4;
  g.add(bristles);
  return g;
}

// ---------------- Porcelain teacup & teapot ----------------

export function buildTeacup(withTea = true): THREE.Group {
  const g = new THREE.Group();
  const geo = buildVoxelGeometry(
    {
      size: [6, 6, 6],
      at(x, y, z) {
        const edge = x === 0 || x === 5 || z === 0 || z === 5 || y === 0;
        // rounded corners cut
        const corner = (x === 0 || x === 5) && (z === 0 || z === 5);
        if (corner) return null;
        return edge ? 0xf0ece2 : null;
      },
    },
    { voxel: 0.2, anchor: "center" },
  );
  const cup = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.05 }));
  g.add(cup);
  if (withTea) {
    const tea = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.06, 0.8), new THREE.MeshStandardMaterial({ color: 0x9c5f24, roughness: 0.15, metalness: 0.05 }));
    tea.position.y = 0.28;
    g.add(tea);
  }
  return g;
}

export function buildTeapot(): THREE.Group {
  const g = new THREE.Group();
  const geo = buildVoxelGeometry(
    {
      size: [10, 9, 10],
      at(x, y, z) {
        const dx = x - 4.5, dy = (y - 4) * 1.1, dz = z - 4.5;
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (y >= 7 && (dx * dx + dz * dz) < 5) return null;
        return d < 4.4 && y > 0 ? 0x6b3424 : null;
      },
    },
    { voxel: 0.2, anchor: "center" },
  );
  const body = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }));
  g.add(body);
  // spout & lid knob & handle
  const spout = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 1.0), new THREE.MeshStandardMaterial({ color: 0x6b3424 }));
  spout.position.set(0, 0.25, 1.2); spout.rotation.x = -0.45;
  g.add(spout);
  const knob = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.25, 0.3), new THREE.MeshStandardMaterial({ color: 0x4a2218 }));
  knob.position.y = 0.92;
  g.add(knob);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.9, 0.3), new THREE.MeshStandardMaterial({ color: 0x5a2b1d }));
  handle.position.set(0, 0.1, -1.25);
  g.add(handle);
  return g;
}

// ---------------- Helmet tracker & life-support backpack ----------------

export function buildTrackerUnit(): { group: THREE.Group; led: THREE.Mesh } {
  const group = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.36, 1.5), new THREE.MeshStandardMaterial({ color: 0xd2d9e0, roughness: 0.4, metalness: 0.3 }));
  group.add(box);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.38, 0.3), new THREE.MeshStandardMaterial({ color: 0x2a4e7c }));
  stripe.position.z = -0.3;
  group.add(stripe);
  const led = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.26), new THREE.MeshBasicMaterial({ color: 0x3dff7c }));
  led.position.set(0.28, 0.2, 0.4);
  group.add(led);
  return { group, led };
}

export function buildBackpack(accent = 0x2d5480): THREE.Group {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xdce2e8, roughness: 0.6, metalness: 0.2 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x4b5664, roughness: 0.5, metalness: 0.5 });
  const acc = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.6 });

  // 'back' anchor at (0, 6, -2) on hips, +Z forward -> backpack should extend toward -Z behind the torso
  const main = new THREE.Mesh(new THREE.BoxGeometry(6.4, 11.5, 3.4), white);
  main.position.set(0, 4.8, -1.8);
  g.add(main);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(5.2, 7.5, 0.6), dark);
  panel.position.set(0, 5.2, -3.6);
  g.add(panel);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(6.45, 1.2, 3.45), acc);
  stripe.position.set(0, 8.4, -1.8);
  g.add(stripe);
  // two vertical thruster nozzle blocks (bottom corners) & top attitude nozzles
  for (const sx of [-2.3, 2.3]) {
    const n = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.8, 1.3), dark);
    n.position.set(sx, -1.4, -2.2);
    g.add(n);
    const nozzle = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.4, 1.5), new THREE.MeshStandardMaterial({ color: 0x2a313b, metalness: 0.8, roughness: 0.3 }));
    nozzle.position.set(sx, -2.4, -2.2);
    g.add(nozzle);
  }
  // small status light on pack
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.2), new THREE.MeshBasicMaterial({ color: 0x44ff99 }));
  lamp.position.set(1.8, 8.2, -3.95);
  g.add(lamp);
  return g;
}

/** Camera prop for the photographer in the spacewalk lineup. */
export function buildVoxelCamera(): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.8, 1.8), new THREE.MeshStandardMaterial({ color: 0x20242b, roughness: 0.4, metalness: 0.5 }));
  g.add(body);
  const lens = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), new THREE.MeshStandardMaterial({ color: 0x3a424e, metalness: 0.7, roughness: 0.3 }));
  lens.position.z = 1.3;
  g.add(lens);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.1), new THREE.MeshBasicMaterial({ color: 0x5aa0d8 }));
  glass.position.z = 1.95;
  g.add(glass);
  return g;
}
