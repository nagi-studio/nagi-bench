import * as THREE from "three";
import { Actor, COLLECTOR, ZHANG, civilian } from "../cast";
import { Puffs, glowCard, photoMaterial, starfield } from "../fx";
import { Grid, boxMesh, chunked, fbm, glow, glyphMesh, hash, matte, meteorite, mixHex, shade } from "../vox";

const V = 0.0625;

/** The meteorite collector's old courtyard room: a dark box full of lit stones. */
export class House {
  readonly scene = new THREE.Scene();
  readonly zhang = new Actor(ZHANG, civilian({ coat: "#2c3440", seam: "#1d232c", shirt: "#8f9698", trousers: "#1c1f25", shoe: "#0e0f12" }), 1.82);
  readonly host = new Actor(COLLECTOR, civilian({ coat: "#5f4638", seam: "#3f2e25", shirt: "#d8cbb0", trousers: "#3a3630", shoe: "#17120f", open: true }), 1.7);
  readonly hero: THREE.Mesh;
  readonly sold: THREE.Mesh[] = [];
  readonly table = new THREE.Group();
  readonly cup = new THREE.Group();
  readonly cupB: THREE.Group;
  readonly tea: THREE.Mesh;
  readonly glint: THREE.Mesh;
  readonly paper = new THREE.Group();
  readonly dust: THREE.Points;
  readonly steam: Puffs;
  readonly stripMesh: THREE.Mesh;
  readonly lens = new THREE.Group();
  private readonly front: THREE.Mesh;
  private readonly outside = new THREE.Group();
  private readonly panel = glow(0xffffff);
  private readonly strips = glow(0xffe2b0);
  private readonly key = new THREE.SpotLight(0xffd0a0, 60, 9, 0.85, 0.7, 1.6);
  private readonly caseL = new THREE.PointLight(0xffd9a0, 5, 5, 1.6);
  private readonly caseR = new THREE.PointLight(0xffd9a0, 5, 5, 1.6);
  readonly rim = new THREE.PointLight(0xffc890, 1, 3, 1.5);
  private readonly hemi = new THREE.HemisphereLight(0x5b7596, 0x2a1a10, 0.7);
  private readonly moon = new THREE.DirectionalLight(0x6f9bd8, 0.9);
  private readonly bulb: THREE.Mesh;
  private readonly bulbGlow = glowCard(0xffa850, 1.1);
  private readonly radioLamp = glow(0xffa040);

  constructor(photo: THREE.Texture) {
    const s = this.scene;
    s.background = new THREE.Color(0x020304);
    // --- room shell
    const room = new Grid(100, 48, 80);
    room.box(0, 0, 0, 100, 2, 80, (x, _y, z) => {
      const e = x % 8 === 0 || z % 8 === 0;
      return shade(e ? 0x2b2e30 : 0x4d5253, 0.82 + hash(x >> 3, z >> 3) * 0.3 + hash(x, z) * 0.08);
    });
    const plaster = (x: number, y: number, z: number) => {
      if (y < 14) return shade(0x463128, (z + x) % 7 === 0 ? 0.6 : 0.9 + hash(x, y, z) * 0.12);
      if (y === 14 || y === 15) return 0x3a2115;
      return shade(0x8c7a5c, 0.78 + fbm(x * 0.12, y * 0.12, z * 0.12, 2) * 0.35);
    };
    room.box(0, 0, 0, 100, 48, 2, plaster).box(0, 0, 0, 2, 48, 80, plaster).box(98, 0, 0, 2, 48, 80, plaster);
    room.box(0, 46, 0, 100, 2, 80, 0x352720, 0.1);
    for (let x = 8; x < 100; x += 21) room.box(x, 42, 0, 4, 4, 80, 0x4c3026, 0.1);
    room.box(0, 41, 24, 100, 5, 5, 0x523328, 0.08);
    // lattice window, left wall
    room.box(0, 18, 30, 2, 20, 26, null);
    for (let z = 30; z < 56; z++) for (let y = 18; y < 38; y++)
      if ((z - 30) % 5 === 0 || (y - 18) % 5 === 0 || z > 54 || y > 36) room.set(1, y, z, 0x4d2416);
    const shell = room.mesh({ voxel: V, ao: 0.55, open: true });
    shell.position.y = 1.5;
    shell.castShadow = false;
    s.add(chunked(shell, 1.5));
    const pane = boxMesh(0.02, 1.3, 1.7, glow(0x31507c, 1.1), -3.16, 1.75, 0.2);
    s.add(pane);
    // --- front wall with the open doorway
    const fw = new Grid(100, 48, 3);
    fw.box(0, 0, 0, 100, 48, 3, plaster).box(57, 2, 0, 24, 36, 3, null).box(55, 2, 0, 2, 38, 3, 0x57281a).box(81, 2, 0, 2, 38, 3, 0x57281a).box(55, 38, 0, 28, 3, 3, 0x57281a);
    this.front = fw.mesh({ voxel: V, ao: 0.5 });
    this.front.position.set(0, 1.5, 2.5);
    this.front.castShadow = false;
    s.add(this.front);
    const yard = new Grid(80, 60, 14);
    yard.box(0, 0, 0, 80, 60, 1, (_x, y) => mixHex(0xc98a5c, 0x2c4468, Math.min(1, y / 44)));
    yard.box(0, 0, 2, 80, 20, 4, 0x2a3038, 0.1);
    for (let x = 0; x < 80; x++) yard.box(x, 20, 1, 1, 3 + (x % 4 < 2 ? 1 : 0), 6, 0x1a1e24, 0.1);
    yard.box(24, 0, 9, 3, 34, 3, 0x17130f);
    for (let i = 0; i < 90; i++) yard.box(12 + Math.floor(hash(i, 1) * 28), 30 + Math.floor(hash(i, 2) * 18), 8 + Math.floor(hash(i, 3) * 5), 2, 1, 1, 0x1a1712);
    const ym = yard.mesh({ voxel: 0.11, ao: 0, material: new THREE.MeshBasicMaterial({ vertexColors: true }) });
    ym.rotation.y = Math.PI;
    ym.position.set(1.2, 3, 7);
    this.outside.add(ym);
    s.add(this.outside);
    // --- cabinets
    const cab = new Grid(90, 38, 8), back = new Grid(90, 38, 1), strip = new Grid(90, 38, 8);
    const wood = 0x40302a;
    cab.box(0, 0, 0, 90, 10, 8, (x, y, z) => shade(wood, (x % 22 < 2 || y % 9 === 0 ? 0.6 : 0.95) + hash(x, y, z) * 0.1));
    for (const y of [10, 18, 26, 34]) cab.box(0, y, 0, 90, 1, 8, wood, 0.1);
    cab.box(0, 35, 0, 90, 3, 8, 0x31241d, 0.1);
    for (const x of [0, 22, 44, 66, 88]) cab.box(x, 10, 0, 2, 25, 8, wood, 0.1);
    for (let b = 0; b < 4; b++) {
      cab.box(11 + b * 22, 6, 7, 2, 1, 1, 0xb08a4a);
      for (const y of [11, 19, 27]) {
        back.box(2 + b * 22, y, 0, 20, 7, 1, (x, yy) => {
          const u = (x - 2 - b * 22 - 9.5) / 10, vv = (yy - y) / 7;
          return shade(0xc9b48c, 0.12 + 0.5 * vv * (1 - u * u * 0.7) + hash(x, yy) * 0.02);
        });
        strip.box(4 + b * 22, y + 6, 6, 16, 1, 1, 0xffffff);
      }
    }
    this.panel.vertexColors = true;
    const cm = cab.mesh({ voxel: V, ao: 0.45 });
    const bm = back.mesh({ voxel: V, ao: 0, material: this.panel });
    const sm = strip.mesh({ voxel: V, ao: 0, material: this.strips });
    cm.position.set(0, 1.1875, -2.12);
    bm.position.set(0, 1.1875, -2.33);
    sm.position.set(0, 1.1875, -2.12);
    this.stripMesh = sm;
    cm.castShadow = bm.castShadow = sm.castShadow = false;
    s.add(chunked(cm, 1.4), chunked(bm, 1.4), sm);
    // --- collection
    const kinds = [3, 5, 8, 13].map((k) => meteorite(k, 6, 0.09));
    const mount = matte({ vertexColors: false, color: 0x1a1512 });
    for (let b = 0; b < 4; b++) for (let r = 0; r < 3; r++) {
      const n = 3;
      for (let i = 0; i < n; i++) {
        if (r === 1 && (b === 1 || b === 2)) continue;
        const m = kinds[Math.floor(hash(b, r, i) * 4)]!.clone();
        const k = 0.7 + hash(b, r, i + 9) * 0.8;
        m.scale.setScalar(k);
        m.rotation.y = hash(b, r, i + 4) * 6;
        m.position.set((12 + b * 22 - 45) * V + (i - 1) * 0.38, 0.69 + r * 0.5 + 0.07 * k + 0.03, -2.1);
        m.castShadow = false;
        s.add(m, boxMesh(0.17, 0.04, 0.17, mount, m.position.x, 0.71 + r * 0.5, -2.1));
      }
    }
    this.hero = meteorite(21, 17, 0.105);
    this.hero.position.set(-0.6875, 1.31, -2.1);
    s.add(this.hero, boxMesh(0.17, 0.035, 0.17, mount, -0.6875, 1.206, -2.1));
    for (let i = 0; i < 3; i++) {
      const m = meteorite(31 + i * 4, 13, 0.115);
      this.sold.push(m);
      s.add(m);
      const x = 0.6875 + (i - 1) * 0.36;
      const pad = new Grid(12, 1, 12);
      // A clean square in the dust where the stone used to stand.
      pad.box(0, 0, 0, 12, 1, 12, (a, _b, c) => (a > 2 && a < 9 && c > 2 && c < 9 ? 0x2a1c14 : shade(0x9a8b72, 0.75 + hash(a, c, i) * 0.4)));
      const pm = pad.mesh({ voxel: 0.022, ao: 0 });
      pm.position.set(x, 1.2, -2.1);
      s.add(pm);
      const tag = glyphMesh("iron", 0.0032, matte({ color: 0x33241a }));
      tag.position.set(x, 1.222, -1.905);
      const card = boxMesh(0.17, 0.06, 0.008, matte({ vertexColors: false, color: 0xcdbd98 }), x, 1.222, -1.912);
      s.add(tag, card);
    }
    // --- table
    const tb = new Grid(56, 24, 26);
    tb.box(0, 22, 0, 56, 2, 26, (x, y, z) => shade(0x5a4030, 0.85 + (hash(x >> 3, z) - 0.5) * 0.25 + hash(x, y, z) * 0.06));
    for (const x of [2, 51]) for (const z of [2, 21]) tb.box(x, 0, z, 3, 22, 3, 0x3a291e, 0.1);
    tb.box(4, 18, 3, 48, 4, 1, 0x432e22, 0.1).box(4, 18, 22, 48, 4, 1, 0x432e22, 0.1);
    const tm = tb.mesh({ voxel: 0.032, ao: 0.45 });
    tm.position.y = 0.384;
    this.table.add(tm);
    const cloth = new Grid(26, 1, 18);
    cloth.box(0, 0, 0, 26, 1, 18, (x, _y, z) => (x === 1 || x === 24 || z === 1 || z === 16 ? 0xa88a4a : shade(0x33413a, 0.9 + hash(x, z) * 0.2)));
    const clm = cloth.mesh({ voxel: 0.026, ao: 0 });
    clm.position.set(0, 0.78, 0.02);
    this.table.add(clm);
    s.add(this.table);
    // --- pendant lamp over the table
    const shadeG = new Grid(14, 6, 14);
    for (let y = 0; y < 6; y++) { const r = 7 - y * 0.9; for (let x = 0; x < 14; x++) for (let z = 0; z < 14; z++) { const d = Math.max(Math.abs(x + 0.5 - 7), Math.abs(z + 0.5 - 7)); if (d < r && d > r - 1.2) shadeG.set(x, y, z, 0x2b4a3c); } }
    const lampShade = shadeG.mesh({ voxel: 0.035, ao: 0.2 });
    lampShade.position.set(0, 2.05, 0.05);
    lampShade.castShadow = false;
    s.add(lampShade, boxMesh(0.02, 0.8, 0.02, mount, 0, 2.55, 0.05));
    this.bulb = boxMesh(0.09, 0.09, 0.09, glow(0xffd08a, 2.5), 0, 1.98, 0.05);
    this.bulbGlow.position.set(0, 1.98, 0.05);
    s.add(this.bulb, this.bulbGlow);
    // --- cups
    this.cupB = this.makeCup().group;
    const main = this.makeCup();
    this.cup.add(main.group);
    this.tea = main.tea;
    this.glint = main.glint;
    s.add(this.cup, this.cupB);
    // --- magnifier
    const lg = new Grid(11, 11, 2);
    for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) { const d = Math.hypot(x - 5, y - 5); if (d < 5.6 && d > 4) lg.box(x, y, 0, 1, 1, 2, 0xb08a4a); }
    const lm = lg.mesh({ voxel: 0.3, ao: 0 });
    lm.position.set(0, 0, 4.2);
    lm.rotation.x = 0;
    const stick = boxMesh(0.5, 0.5, 3.4, matte({ vertexColors: false, color: 0x3a2114 }), 0, 0, 1);
    lm.rotation.set(Math.PI / 2, 0, 0);
    this.lens.add(lm, stick);
    this.host.fig.anchors.handR.add(this.lens);
    // --- radio and newspaper, for the epilogue
    const rg = new Grid(20, 12, 8);
    rg.box(0, 0, 0, 20, 12, 8, 0x5b3522, 0.08).box(1, 1, 7, 11, 10, 1, (x, y) => (y % 2 ? 0x2a1a12 : 0x8a6d45)).box(13, 6, 7, 6, 4, 1, 0x1a1512).box(14, 2, 7, 2, 2, 1, 0xc9b48c).box(17, 2, 7, 2, 2, 1, 0xc9b48c);
    const rm = rg.mesh({ voxel: 0.021, ao: 0.3 });
    const dial = boxMesh(0.105, 0.055, 0.004, this.radioLamp, 0.126, 0.042, 0.085);
    const antenna = boxMesh(0.008, 0.32, 0.008, matte({ vertexColors: false, color: 0x9a9a98 }), -0.17, 0.26, 0);
    antenna.rotation.z = -0.4;
    const radio = new THREE.Group();
    radio.add(rm, dial, antenna);
    radio.position.set(-0.45, 0.905, -0.12);
    radio.rotation.y = 0.35;
    const sheet = new Grid(60, 1, 42);
    sheet.box(0, 0, 0, 60, 1, 42, (x, _y, z) => (z > 30 && z % 2 && x % 15 > 1 && x > 2 && x < 57 && hash(x >> 1, z) > 0.12 ? 0x6b665c : shade(0xb9b09a, 0.94 + hash(x, z) * 0.08)));
    const shm = sheet.mesh({ voxel: 0.0105, ao: 0 });
    shm.castShadow = false;
    const print = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.236), photoMaterial(photo, 0.85));
    print.rotation.x = -Math.PI / 2;
    print.position.set(0, 0.008, -0.005);
    const head = glyphMesh("news", 0.0036, matte({ vertexColors: false, color: 0x17130f }));
    head.rotation.x = -Math.PI / 2;
    head.position.set(0, 0.007, -0.172);
    this.paper.add(shm, print, head, radio);
    radio.position.set(-0.5, 0.125, -0.2);
    this.paper.position.set(0, 0.79, 0.05);
    s.add(this.paper);
    // --- air
    this.dust = starfield(420, 1, 9, 2);
    const dp = this.dust.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < dp.count; i++) dp.setXYZ(i, (hash(i, 1, 77) - 0.5) * 6, hash(i, 2, 77) * 2.6 + 0.2, (hash(i, 3, 77) - 0.5) * 4.4);
    s.add(this.dust);
    this.steam = new Puffs(60, new THREE.MeshBasicMaterial({ color: 0xcdbfa8, transparent: true, opacity: 0.045, depthWrite: false }));
    s.add(this.steam.mesh);
    // --- lights
    this.key.position.set(0, 2.55, 0.05);
    this.key.target.position.set(0, 0, 0.05);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(1024, 1024);
    this.key.shadow.bias = -0.002;
    this.key.shadow.normalBias = 0.02;
    this.key.shadow.camera.near = 0.6;
    this.caseL.position.set(-1.3, 1.45, -1.55);
    this.caseR.position.set(1.3, 1.45, -1.55);
    this.moon.position.set(-4, 2.4, 1.6);
    this.moon.target.position.set(0, 0.8, 0);
    s.add(this.key, this.key.target, this.caseL, this.caseR, this.rim, this.hemi, this.moon, this.moon.target);
    s.add(this.zhang.fig.root, this.host.fig.root);
  }

  private makeCup() {
    const n = 21, group = new THREE.Group();
    const g = new Grid(n, 15, n), tea = new Grid(n, 1, n), glint = new Grid(n, 1, n);
    const c = n / 2;
    for (let x = 0; x < n; x++) for (let z = 0; z < n; z++) {
      const dx = x + 0.5 - c, dz = z + 0.5 - c, d = Math.hypot(dx, dz);
      for (let y = 0; y < 15; y++) {
        const r = 6.5 + Math.min(4, y * 0.42);
        if (d < r && (d > r - 1.7 || y < 2)) g.set(x, y, z, y === 12 || y === 3 ? 0x3d5f86 : shade(0xd9d6cc, 0.95 + hash(x, y, z) * 0.08));
      }
      if (d < 8.9) {
        tea.set(x, 0, z, shade(mixHex(0x23130a, 0x46280f, d / 9), 0.9 + fbm(x * 0.3, z * 0.3, 1, 2) * 0.3));
        // The lamp reflects as a thin crescent on the right rim: next frame, it is a planet.
        if (d > 6.9 && dx > 0 && Math.abs(dz) < dx * 1.5 + 1) glint.set(x, 0, z, 0xffffff);
      }
    }
    const vx = 0.0068;
    const body = g.mesh({ voxel: vx, ao: 0.3 });
    body.position.y = 7.5 * vx;
    const tm = tea.mesh({ voxel: vx, ao: 0, material: matte({ emissive: 0x140a04, emissiveIntensity: 0.5 }) });
    tm.position.y = 10.5 * vx;
    const gm = glint.mesh({ voxel: vx, ao: 0, material: glow(0xffc27a, 1.5) });
    gm.position.y = 10.7 * vx;
    tm.castShadow = gm.castShadow = false;
    group.add(body, tm, gm);
    return { group, tea: tm, glint: gm };
  }

  /** Restore the resting state for a given moment; shots then override. */
  reset(t: number): void {
    this.power(1);
    this.rim.intensity = 0;
    this.front.visible = false;
    this.outside.visible = false;
    this.lens.visible = false;
    this.stripMesh.visible = true;
    this.paper.visible = false;
    this.hero.visible = true;
    this.hero.rotation.set(0.1, 0.6, 0);
    this.sold.forEach((m, i) => {
      m.visible = true;
      m.scale.setScalar(1);
      m.position.set(0.6875 + (i - 1) * 0.36, 1.31, -2.1);
      m.rotation.set(0, i * 1.3, 0);
    });
    this.cup.position.set(0.52, 0.77, 0.2);
    this.cup.rotation.set(0, 0, 0);
    this.cup.visible = true;
    this.cup.scale.setScalar(1.15);
    this.cupB.position.set(-0.56, 0.77, 0.24);
    this.cupB.scale.setScalar(1.15);
    this.glint.visible = false;
    this.dust.visible = true;
    this.dust.position.set(Math.sin(t * 0.09) * 0.12, Math.sin(t * 0.13) * 0.06, Math.cos(t * 0.07) * 0.1);
    this.steam.begin();
    this.zhang.hide();
    this.host.hide();
  }
  showDoor(): void {
    this.front.visible = true;
    this.outside.visible = true;
  }
  /** House lights, 0..1. */
  power(k: number): void {
    this.key.intensity = 34 * k;
    this.caseL.intensity = this.caseR.intensity = 3.4 * k;
    this.hemi.intensity = 0.03 + 0.9 * k;
    this.moon.intensity = 0.04 + 0.8 * k;
    this.panel.color.setScalar(0.004 + k);
    this.strips.color.setHex(0xffc98a).multiplyScalar(0.004 + k * 0.95);
    (this.dust.material as THREE.PointsMaterial).color.setScalar(1 - 0.72 * k);
    (this.bulb.material as THREE.MeshBasicMaterial).color.setHex(0xffd08a).multiplyScalar(0.02 + k * 2.4);
    this.bulbGlow.material.uniforms.k!.value = 0.5 * k;
  }
  /** Lamp pool only: the case lights stay as they are set. */
  lamp(k: number): void {
    this.key.intensity = 34 * k;
    this.bulbGlow.material.uniforms.k!.value = 0.5 * k;
  }
  steamAt(t: number, p: THREE.Vector3, k = 1): void {
    // A looping plume, addressed by integer birth index so seeking is exact.
    const first = Math.floor((t - 2.4) / 0.12);
    for (let i = first; i < first + 21; i++)
      this.steam.emit({ from: p, dir: new THREE.Vector3(Math.sin(i) * 0.25, 1, Math.cos(i * 1.7) * 0.2), start: i * 0.12, stop: i * 0.12 + 0.01, count: 1, life: 2.4, speed: 0.09 * k, spread: 0.1, size: 0.022 * k, grow: 1.3, seed: i }, t);
  }
}
