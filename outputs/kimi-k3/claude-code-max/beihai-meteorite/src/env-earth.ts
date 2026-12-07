import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial, voxelModel } from "@agentbench/voxel-kit";
import { meteorite, meteoriteBullet, meteoriteCylinder, clothBundle, holeDot } from "./assets";

function box(w: number, h: number, d: number, color: number, opts: THREE.MeshStandardMaterialParameters = {}): THREE.Mesh {
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.95, ...opts }));
}

function emissiveBox(w: number, h: number, d: number, color: number, intensity = 1.4): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color: 0x111111, emissive: color, emissiveIntensity: intensity }),
  );
}

/** Deterministic particle emitter driven purely by absolute time. */
export class Particles {
  readonly points: THREE.Points;
  private readonly seeds: Float32Array;
  private readonly count: number;

  constructor(
    count: number,
    private readonly origin: THREE.Vector3,
    private readonly spread: THREE.Vector3,
    private readonly rise: number,
    private readonly period: number,
    color: number,
    size: number,
    seed = 1,
  ) {
    this.count = count;
    this.seeds = new Float32Array(count);
    let s = seed;
    for (let i = 0; i < count; i++) {
      s = (s * 1664525 + 1013904223) >>> 0;
      this.seeds[i] = (s & 0xffff) / 0xffff;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    const mat = new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.9 });
    this.points = new THREE.Points(geo, mat);
  }

  /** positions = f(t): each particle cycles with its own phase offset. */
  update(t: number): void {
    const pos = this.points.geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < this.count; i++) {
      const sd = this.seeds[i]!;
      const phase = ((t / this.period + sd) % 1 + 1) % 1;
      const x = this.origin.x + (sd - 0.5) * this.spread.x + Math.sin(sd * 12 + phase * 6) * this.spread.x * 0.2;
      const y = this.origin.y + phase * this.rise + Math.sin(sd * 40) * this.spread.y;
      const z = this.origin.z + ((sd * 7) % 1 - 0.5) * this.spread.z + Math.cos(sd * 9 + phase * 5) * this.spread.z * 0.2;
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
  }
}

/** One-shot burst: particles live only inside [start, start+life). */
export class Burst {
  readonly points: THREE.Points;
  private readonly seeds: Float32Array;
  private readonly count: number;

  constructor(
    count: number,
    private readonly center: THREE.Vector3,
    private readonly speed: number,
    private readonly life: number,
    color: number,
    size: number,
    seed = 3,
  ) {
    this.count = count;
    this.seeds = new Float32Array(count * 3);
    let s = seed;
    for (let i = 0; i < count * 3; i++) {
      s = (s * 1664525 + 1013904223) >>> 0;
      this.seeds[i] = (s & 0xffff) / 0x8000 - 1;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    this.points = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0 }),
    );
  }

  update(t: number, start: number): void {
    const age = t - start;
    const m = this.points.material as THREE.PointsMaterial;
    if (age < 0 || age > this.life) { m.opacity = 0; return; }
    const k = age / this.life;
    m.opacity = 0.95 * (1 - k);
    const pos = this.points.geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < this.count; i++) {
      const dx = this.seeds[i * 3]!, dy = this.seeds[i * 3 + 1]!, dz = this.seeds[i * 3 + 2]!;
      const d = Math.hypot(dx, dy, dz) || 1;
      const r = this.speed * age * (0.6 + ((i * 37) % 10) / 18);
      pos.setXYZ(i, this.center.x + (dx / d) * r, this.center.y + (dy / d) * r, this.center.z + (dz / d) * r);
    }
    pos.needsUpdate = true;
  }
}

/* ------------------------------------------------------------------ hutong */

export function buildHutong(): THREE.Group {
  const g = new THREE.Group();
  const brick = 0x4a4642, brickD = 0x3a3835, roof = 0x2e3438;
  const ground = box(30, 0.4, 26, 0x3e3c3a);
  ground.position.set(0, -0.2, 0);
  g.add(ground);

  // flanking grey brick walls of the alley
  for (const side of [-1, 1]) {
    const wall = box(1.2, 4.2, 24, brick);
    wall.position.set(side * 5.6, 2.1, -2);
    g.add(wall);
    const cap = box(1.5, 0.3, 24, brickD);
    cap.position.set(side * 5.6, 4.35, -2);
    g.add(cap);
  }
  // courtyard gate at the deep end of the hutong
  const gateWall = box(11, 4.6, 1.2, brick);
  gateWall.position.set(0, 2.3, -8);
  g.add(gateWall);
  const doorL = box(1.3, 2.8, 0.18, 0x5a2e22);
  const doorR = box(1.3, 2.8, 0.18, 0x5a2e22);
  doorL.position.set(-0.65, 1.4, -7.35);
  doorR.position.set(0.65, 1.4, -7.35);
  g.add(doorL, doorR);
  const lintel = box(3.4, 0.5, 0.3, 0x3a2a24);
  lintel.position.set(0, 3.1, -7.4);
  g.add(lintel);
  const roofSlab = box(12, 0.5, 2.4, roof);
  roofSlab.position.set(0, 4.8, -8);
  roofSlab.rotation.x = 0.18;
  g.add(roofSlab);
  const ridge = box(12, 0.3, 0.5, 0x23282c);
  ridge.position.set(0, 5.2, -8.4);
  g.add(ridge);
  // warm window glowing inside the courtyard
  const win = emissiveBox(1.4, 1.2, 0.1, 0xffb46a, 2.2);
  win.position.set(3.2, 2.4, -7.3);
  g.add(win);
  // bare winter tree over the wall
  const trunk = box(0.3, 3.4, 0.3, 0x2c2620);
  trunk.position.set(-3.4, 3.2, -8.6);
  g.add(trunk);
  for (let i = 0; i < 4; i++) {
    const br = box(0.12, 1.6, 0.12, 0x2c2620);
    br.position.set(-3.4 + (i - 1.5) * 0.5, 4.9 + (i % 2) * 0.3, -8.6);
    br.rotation.z = (i - 1.5) * 0.5;
    g.add(br);
  }
  // distant courtyard roofs, silhouetted
  for (let i = 0; i < 5; i++) {
    const h = box(6, 2 + (i % 3), 4, 0x232629);
    h.position.set(-16 + i * 8, 1 + (i % 3) / 2, -16 - (i % 2) * 4);
    g.add(h);
  }
  // the warm light of the window
  const wl = new THREE.PointLight(0xffb46a, 6, 12, 2);
  wl.position.set(3.2, 2.4, -6.8);
  g.add(wl);
  return g;
}

/* ----------------------------------------------------------------- parlour */

export interface Parlour {
  group: THREE.Group;
  safeDoor: THREE.Mesh;
  marsStone: THREE.Mesh;
  bench: THREE.Mesh;
  teaTable: THREE.Object3D;
  cups: THREE.Mesh[];
  stones: THREE.Mesh[];
}

export function buildParlour(): Parlour {
  const group = new THREE.Group();
  const wall = 0x5a4a3c, floor = 0x4a3a2c, wood = 0x3a2c22;
  const fl = box(14, 0.3, 12, floor);
  fl.position.set(0, -0.15, 0);
  group.add(fl);
  const back = box(14, 5, 0.4, wall);
  back.position.set(0, 2.5, -6);
  group.add(back);
  const left = box(0.4, 5, 12, wall);
  left.position.set(-7, 2.5, 0);
  group.add(left);
  const right = box(0.4, 5, 12, wall);
  right.position.set(7, 2.5, 0);
  group.add(right);
  const ceil = box(14, 0.3, 12, 0x3c342c);
  ceil.position.set(0, 5.05, 0);
  group.add(ceil);

  const stones: THREE.Mesh[] = [];
  // glass cabinets along back and side walls, strip-lit like a geology museum
  const cabinet = (x: number, z: number, rotY: number) => {
    const cab = new THREE.Group();
    const frame = box(2.6, 4, 0.9, wood);
    frame.position.y = 2;
    cab.add(frame);
    const glass = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 3.4, 0.06),
      new THREE.MeshStandardMaterial({ color: 0xcfe4ee, transparent: true, opacity: 0.14, roughness: 0.2 }),
    );
    glass.position.set(0, 2, 0.46);
    cab.add(glass);
    for (let s = 0; s < 3; s++) {
      const shelf = box(2.3, 0.08, 0.7, wood);
      shelf.position.set(0, 0.8 + s * 1.1, 0);
      cab.add(shelf);
      for (let st = 0; st < 3; st++) {
        const stone = meteorite(1.4, 0.07, 11 + s * 7 + st);
        stone.scale.setScalar(0.9 + ((st + s) % 3) * 0.25);
        stone.position.set(-0.8 + st * 0.8, 0.98 + s * 1.1, 0.1);
        cab.add(stone);
        stones.push(stone);
      }
    }
    const strip = emissiveBox(2.3, 0.1, 0.5, 0xffd9a0, 2.4);
    strip.position.set(0, 3.85, 0);
    cab.add(strip);
    const lamp = new THREE.PointLight(0xffd9a0, 2.5, 3.5, 2);
    lamp.position.set(0, 3.4, 0.5);
    cab.add(lamp);
    cab.position.set(x, 0, z);
    cab.rotation.y = rotY;
    group.add(cab);
  };
  cabinet(-3.5, -5.2, 0);
  cabinet(0, -5.2, 0);
  cabinet(3.5, -5.2, 0);
  cabinet(-6.4, -1, Math.PI / 2);
  cabinet(-6.4, 2.4, Math.PI / 2);

  // workbench with the collector's lamp and magnifier
  const bench = box(3.4, 1, 1.4, wood);
  bench.position.set(3.4, 0.5, -1.6);
  group.add(bench);
  const lampStem = box(0.08, 0.7, 0.08, 0x222826);
  lampStem.position.set(2.4, 1.4, -1.6);
  group.add(lampStem);
  const shade = emissiveBox(0.5, 0.25, 0.5, 0xffc878, 2.6);
  shade.position.set(2.4, 1.8, -1.6);
  group.add(shade);
  const benchLight = new THREE.PointLight(0xffc878, 3, 5, 2);
  benchLight.position.set(2.4, 1.6, -1.3);
  group.add(benchLight);

  // safe, door swung open, the tiny Mars stone on dark velvet
  const safe = box(1.2, 1.4, 1.1, 0x2c3236);
  safe.position.set(6.2, 0.7, -4.4);
  group.add(safe);
  const safeDoor = box(1.1, 1.3, 0.12, 0x39424a);
  safeDoor.position.set(5.55, 0.75, -3.95);
  safeDoor.rotation.y = -0.9;
  group.add(safeDoor);
  const velvet = box(0.9, 0.1, 0.8, 0x30161a);
  velvet.position.set(6.2, 0.75, -4.4);
  group.add(velvet);
  const marsStone = new THREE.Mesh(
    buildVoxelGeometry({ size: [2, 2, 2], at: () => 0x8a3a28 }, { voxel: 0.04 }),
    voxelMaterial({ roughness: 0.8 }),
  );
  marsStone.position.set(6.2, 0.85, -4.4);
  group.add(marsStone);

  // tea table and cups
  const teaTable = new THREE.Group();
  const top = box(1.8, 0.1, 1.2, wood);
  top.position.y = 0.85;
  teaTable.add(top);
  const leg = box(0.3, 0.85, 0.3, wood);
  leg.position.y = 0.42;
  teaTable.add(leg);
  teaTable.position.set(-2, 0, -0.6);
  group.add(teaTable);
  const cups: THREE.Mesh[] = [];
  for (let i = 0; i < 2; i++) {
    const cup = new THREE.Mesh(
      buildVoxelGeometry({ size: [2, 2, 2], at: (x, y) => (y === 1 ? 0xcaa46a : 0xe8e4da) }, { voxel: 0.05 }),
      voxelMaterial(),
    );
    cup.position.set(-2.4 + i * 0.8, 0.95, -0.6);
    group.add(cup);
    cups.push(cup);
  }

  const amb = new THREE.AmbientLight(0x5a4632, 0.7);
  group.add(amb);
  return { group, safeDoor, marsStone, bench, teaTable, cups, stones };
}

/* -------------------------------------------------------------------- shop */

export interface Shop {
  group: THREE.Group;
  spindle: THREE.Mesh;
  chuckStone: THREE.Mesh;
  trayCylinders: THREE.Mesh[];
  debris: THREE.Mesh;
  sparks: Particles;
  screen: THREE.Mesh;
  keyLight: THREE.SpotLight;
}

export function buildShop(): Shop {
  const group = new THREE.Group();
  const wall = 0x2e3134, floor = 0x26282a;
  const fl = box(16, 0.3, 14, floor);
  fl.position.set(0, -0.15, 0);
  group.add(fl);
  const back = box(16, 5.5, 0.4, wall);
  back.position.set(0, 2.75, -7);
  group.add(back);
  const left = box(0.4, 5.5, 14, wall);
  left.position.set(-8, 2.75, 0);
  group.add(left);
  const right = box(0.4, 5.5, 14, wall);
  right.position.set(8, 2.75, 0);
  group.add(right);
  const ceil = box(16, 0.3, 14, 0x222526);
  ceil.position.set(0, 5.35, 0);
  group.add(ceil);
  // night window
  const win = box(2.4, 1.6, 0.1, 0x0c1018);
  win.position.set(-4, 3.4, -6.85);
  group.add(win);
  const moon = emissiveBox(0.5, 0.5, 0.05, 0x9fb4d8, 1.5);
  moon.position.set(-4.6, 3.6, -6.8);
  group.add(moon);

  // CNC lathe, voxel-styled
  const cnc = new THREE.Group();
  const base = box(3.2, 1.1, 2.2, 0x8a929a);
  base.position.y = 0.55;
  cnc.add(base);
  const body = box(3.4, 1.8, 2.4, 0xb8c0c4);
  body.position.y = 2;
  cnc.add(body);
  const winGlass = new THREE.Mesh(
    new THREE.BoxGeometry(2, 1.2, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x14181c, roughness: 0.15, metalness: 0.4 }),
  );
  winGlass.position.set(-0.4, 2, 1.22);
  cnc.add(winGlass);
  const spindle = box(0.5, 0.5, 0.9, 0x39424a);
  spindle.position.set(-0.8, 1.6, 0.6);
  cnc.add(spindle);
  const chuck = box(0.4, 0.4, 0.4, 0x22262a);
  chuck.position.set(-0.8, 1.6, 1.15);
  cnc.add(chuck);
  const chuckStone = meteorite(1.1, 0.05, 4);
  chuckStone.position.set(-0.8, 1.6, 1.5);
  cnc.add(chuckStone);
  const panel = box(0.7, 1, 0.15, 0x2c3236);
  panel.position.set(1.3, 1.8, 1.2);
  panel.rotation.y = -0.3;
  cnc.add(panel);
  const screen = emissiveBox(0.5, 0.7, 0.05, 0x54e88a, 1.8);
  screen.position.set(1.3, 1.85, 1.3);
  screen.rotation.y = -0.3;
  cnc.add(screen);
  cnc.position.set(0.5, 0, -1);
  group.add(cnc);

  // tray of finished cylinders beside the machine
  const trayTable = box(2.2, 0.9, 1.4, 0x3a3f45);
  trayTable.position.set(3.6, 0.45, 0.6);
  group.add(trayTable);
  const tray = box(1.8, 0.08, 1.1, 0x22262a);
  tray.position.set(3.6, 0.95, 0.6);
  group.add(tray);
  const trayCylinders: THREE.Mesh[] = [];
  for (let i = 0; i < 36; i++) {
    const cyl = meteoriteCylinder();
    cyl.rotation.z = Math.PI / 2;
    cyl.position.set(2.98 + (i % 12) * 0.145, 1.05, 0.3 + Math.floor(i / 12) * 0.3);
    group.add(cyl);
    trayCylinders.push(cyl);
  }
  const debris = box(0.5, 0.06, 0.4, 0x38322e);
  debris.position.set(-0.3, 1.13, 0.6);
  group.add(debris);

  // cold overhead light
  const fixture = emissiveBox(1.6, 0.12, 0.5, 0xd8e8f8, 2.4);
  fixture.position.set(0.5, 5.2, -1);
  group.add(fixture);
  const keyLight = new THREE.SpotLight(0xd8e8f8, 30, 14, 0.7, 0.4, 1.6);
  keyLight.position.set(0.5, 5.2, -1);
  keyLight.target.position.set(0.5, 0, -1);
  group.add(keyLight, keyLight.target);
  group.add(new THREE.AmbientLight(0x2c3540, 0.8));

  const sparks = new Particles(70, new THREE.Vector3(-0.3, 1.6, 0.1), new THREE.Vector3(0.5, 0.3, 0.4), 1.6, 0.7, 0xffb45a, 0.05, 17);
  group.add(sparks.points);

  return { group, spindle, chuckStone, trayCylinders, debris, sparks, screen, keyLight };
}

/* ---------------------------------------------------------------- basement */

export interface Basement {
  group: THREE.Group;
  table: THREE.Mesh;
  cartridges: THREE.Mesh[];
  bullets: THREE.Mesh[];
  bundle: THREE.Group;
  holes: THREE.Mesh[];
  bulb: THREE.PointLight;
  bulbMesh: THREE.Mesh;
  smoke: Particles;
}

export function buildBasement(): Basement {
  const group = new THREE.Group();
  const brick = 0x3a2c28, floor = 0x2c2a28;
  const fl = box(10, 0.3, 8, floor);
  fl.position.set(0, -0.15, 0);
  group.add(fl);
  const back = box(10, 3.4, 0.4, brick);
  back.position.set(0, 1.7, -4);
  group.add(back);
  const left = box(0.4, 3.4, 8, brick);
  left.position.set(-5, 1.7, 0);
  group.add(left);
  const right = box(0.4, 3.4, 8, brick);
  right.position.set(5, 1.7, 0);
  group.add(right);
  const ceil = box(10, 0.3, 8, 0x2a2422);
  ceil.position.set(0, 3.35, 0);
  group.add(ceil);
  // shelves with junk
  const shelf = box(2.4, 0.1, 0.6, 0x4a3a30);
  shelf.position.set(-3.8, 1.6, -3.6);
  group.add(shelf);
  for (let i = 0; i < 3; i++) {
    const junk = box(0.4 + i * 0.15, 0.4, 0.4, 0x554a3c);
    junk.position.set(-4.4 + i * 0.8, 1.85, -3.6);
    group.add(junk);
  }

  // work table: cartridges on the left, finished meteorite rounds on the right
  const table = box(3.4, 0.9, 1.6, 0x4a382a);
  table.position.set(0.4, 0.45, -0.6);
  group.add(table);
  const cartridges: THREE.Mesh[] = [];
  const bullets: THREE.Mesh[] = [];
  for (let i = 0; i < 36; i++) {
    const cart = new THREE.Mesh(
      buildVoxelGeometry({ size: [1, 3, 1], at: () => 0xc8a44a }, { voxel: 0.035 }),
      voxelMaterial({ metalness: 0.5, roughness: 0.4 }),
    );
    cart.position.set(-0.6 + (i % 12) * 0.14, 0.95, -0.9 + Math.floor(i / 12) * 0.24);
    group.add(cart);
    cartridges.push(cart);
    const b = meteoriteBullet();
    b.scale.setScalar(0.0667);          // prop models are authored in figure px; shrink to world metres
    b.position.set(0.9 + (i % 12) * 0.14, 0.95, -0.9 + Math.floor(i / 12) * 0.24);
    group.add(b);
    bullets.push(b);
  }

  // the cloth-wrapped beef target in the corner
  const stand = box(0.2, 1.1, 0.2, 0x303436);
  stand.position.set(-3.2, 0.55, -2.8);
  group.add(stand);
  const bundle = clothBundle();
  bundle.position.set(-3.2, 1.1, -2.8);
  group.add(bundle);
  const holes: THREE.Mesh[] = [];
  const holePos: Array<[number, number, number]> = [
    [0.14, 0.32, 0.24], [-0.1, 0.45, 0.25], [0.05, 0.5, 0.26], [-0.16, 0.28, 0.23], [0.18, 0.44, 0.24],
  ];
  for (const [hx, hy, hz] of holePos) {
    const h = holeDot();
    h.position.set(-3.2 + hx, 1.1 + hy, -2.8 + hz);
    h.visible = false;
    group.add(h);
    holes.push(h);
  }

  // single hanging bulb
  const wire = box(0.03, 0.5, 0.03, 0x1c1c1c);
  wire.position.set(0.4, 3.1, -0.6);
  group.add(wire);
  const bulbMesh = emissiveBox(0.14, 0.14, 0.14, 0xffd9a0, 3);
  bulbMesh.position.set(0.4, 2.82, -0.6);
  group.add(bulbMesh);
  const bulb = new THREE.PointLight(0xffc890, 7, 12, 1.8);
  bulb.position.set(0.4, 2.75, -0.6);
  group.add(bulb);
  group.add(new THREE.AmbientLight(0x2c2018, 0.9));

  const smoke = new Particles(60, new THREE.Vector3(-2.4, 1.4, -2.4), new THREE.Vector3(0.8, 0.5, 0.8), 1.1, 4.5, 0x8a8a8a, 0.07, 29);
  (smoke.points.material as THREE.PointsMaterial).opacity = 0;
  group.add(smoke.points);

  return { group, table, cartridges, bullets, bundle, holes, bulb, bulbMesh, smoke };
}
