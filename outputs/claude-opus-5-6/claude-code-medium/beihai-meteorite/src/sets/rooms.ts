import * as THREE from "three";
import { Actor, ZHANG, civilian, magazine, pistol } from "../cast";
import { Puffs, glowCard, starfield } from "../fx";
import { Grid, boxMesh, chunked, fbm, glow, glyphMesh, hash, matte, metal, meteorite, mixHex, rod, shade } from "../vox";

const plain = (color: number) => matte({ vertexColors: false, color });

/** Finished meteorite slug: diameter 7 blocks, laid along +Z. */
const slugPaint = (z: number, edge: boolean) => ((z + (edge ? 1 : 0)) % 5 === 0 ? 0xb9b4a8 : z % 7 === 3 ? 0x6b5a50 : 0x8b8780);

/* ------------------------------------------------------------------ workshop */

export class Workshop {
  /** Tight inserts put the body inside the machine wall; only the arm belongs in frame. */
  legs(on: boolean): void {
    for (const l of ["legR", "legL"] as const) this.zhang.fig.parts[l].visible = this.zhang.fig.clothing[l].visible = on;
  }
  readonly scene = new THREE.Scene();
  readonly zhang = new Actor(ZHANG, civilian({ coat: "#2c3440", seam: "#1d232c", shirt: "#8f9698", trousers: "#1c1f25", shoe: "#0e0f12", glove: "#3c4147" }), 1.82);
  readonly chuck = new THREE.Group();
  readonly stone: THREE.Mesh;
  readonly bar: THREE.Mesh;
  readonly tool = new THREE.Group();
  readonly cutter = new THREE.Group();
  readonly sparks: Puffs;
  readonly sparkGlow = glowCard(0xff9440, 0.5);
  readonly pieces: THREE.Mesh[] = [];
  readonly tray = new THREE.Group();
  readonly shavings: Puffs;
  readonly bag: THREE.Mesh;
  readonly door: THREE.Mesh;
  readonly machineLight = new THREE.PointLight(0xbfe8ff, 6, 5, 1.5);
  readonly sparkLight = new THREE.PointLight(0xff8a35, 0, 4, 1.4);
  readonly over = new THREE.SpotLight(0x9fd0d8, 30, 10, 0.7, 0.8, 1.5);
  readonly hemi = new THREE.HemisphereLight(0x36505c, 0x0c0f12, 0.5);
  readonly screen = glow(0x58e0c0, 1);
  readonly lamp = glow(0xffb040, 2);
  readonly loose: THREE.Mesh;
  /** World centre of the work zone inside the machine. */
  readonly W = new THREE.Vector3(-0.35, 1.28, -1.55);
  readonly pieceGeo: THREE.BufferGeometry;

  constructor() {
    const s = this.scene;
    s.background = new THREE.Color(0x020405);
    s.fog = new THREE.Fog(0x05090b, 5, 14);
    const V = 0.1;
    const room = new Grid(90, 38, 64);
    room.box(0, 0, 0, 90, 1, 64, (x, _y, z) => shade(z > 30 && z < 32 ? 0xa88a2c : 0x2f3a3d, 0.85 + fbm(x * 0.15, z * 0.15, 2, 2) * 0.35));
    room.box(0, 0, 0, 90, 38, 1, (x, y) => shade(y < 12 ? 0x274247 : 0x55625f, x % 12 === 0 || y % 9 === 0 ? 0.7 : 0.95 + hash(x, y) * 0.08));
    room.box(0, 0, 0, 1, 38, 64, 0x3a4745, 0.06).box(89, 0, 0, 1, 38, 64, 0x3a4745, 0.06);
    for (let x = 6; x < 90; x += 20) room.box(x, 33, 0, 2, 3, 64, 0x20282a);
    for (let y = 16; y < 28; y++) for (let x = 64; x < 86; x++) room.set(x, y, 0, y === 16 || y === 27 || (x - 64) % 7 === 0 ? 0x1a2022 : 0x0d1a2a);
    // racks and stock along the walls
    room.box(4, 0, 2, 12, 22, 6, (x, y, z) => ((y % 7 === 0 || x === 4 || x === 15) ? 0x39474a : hash(x >> 1, y >> 1, z >> 1) > 0.6 ? 0x5b5446 : null));
    room.box(68, 0, 2, 16, 9, 8, 0x2c3a3c).box(68, 9, 2, 16, 1, 8, 0x5b6a66);
    const rm = room.mesh({ voxel: V, ao: 0.5, open: true });
    rm.position.set(0, 1.8, 0);
    rm.castShadow = false;
    s.add(chunked(rm, 1.6));
    // --- the CNC lathe: a pale enclosure with one lit window
    const M = 0.05;
    const c = new Grid(64, 44, 30);
    const paint = (x: number, y: number, z: number) => shade(y < 6 ? 0x2a3338 : y > 38 ? 0x3c7a80 : 0xb9c2bf, 0.94 + hash(x, y, z) * 0.08);
    c.box(0, 0, 0, 64, 44, 30, paint);
    c.box(4, 15, 4, 36, 23, 26, null).box(3, 14, 4, 38, 1, 26, 0x4b585c);
    c.box(3, 15, 29, 1, 24, 1, 0x3c7a80).box(40, 15, 29, 1, 24, 1, 0x3c7a80);
    c.box(46, 20, 29, 14, 16, 1, 0x20282c).box(47, 9, 29, 12, 7, 1, 0x20282c);
    for (let i = 0; i < 8; i++) c.set(48 + (i % 4) * 3, 11 + Math.floor(i / 4) * 3, 29, i === 0 ? 0xc23a2c : i === 1 ? 0x3aa05a : 0x8b9594);
    c.box(4, 15, 4, 36, 23, 1, 0x7f8f90, 0.05);
    for (let x = 6; x < 40; x += 4) c.box(x, 15, 5, 1, 1, 24, 0x2a3338);
    const cm = c.mesh({ voxel: M, ao: 0.5 });
    cm.position.set(0.1, 1.1, -2.0);
    s.add(cm);
    const scr = new THREE.Group();
    scr.add(boxMesh(0.6, 0.66, 0.01, plain(0x0a1a1c)));
    for (let i = 0; i < 6; i++) scr.add(boxMesh(0.16 + hash(i, 3) * 0.3, 0.03, 0.01, this.screen, -0.05 - hash(i, 5) * 0.06, 0.24 - i * 0.09, 0.01));
    scr.position.set(1.15, 1.4, -1.24);
    s.add(scr);
    s.add(boxMesh(0.1, 0.16, 0.1, this.lamp, 1.5, 2.28, -1.6));
    this.door = boxMesh(0.9, 1.12, 0.03, new THREE.MeshLambertMaterial({ color: 0x6fb0b4, transparent: true, opacity: 0.22, depthWrite: false }), -0.9, 1.42, -1.23);
    s.add(this.door);
    // --- chuck: three jaws on a slotted drum, axis +X
    const W = this.W;
    const ck = new Grid(26, 26, 16);
    for (let y = 0; y < 26; y++) for (let x = 0; x < 26; x++) {
      const dx = x - 12.5, dy = y - 12.5, d = Math.hypot(dx, dy);
      for (let z = 0; z < 16; z++) {
        if (z < 9 && d < 12.6) ck.set(x, y, z, shade(z % 4 === 0 ? 0x5f676b : 0x8f999c, 0.9 + hash(x, y, z) * 0.15));
        for (let j = 0; j < 3; j++) {
          const a = (j * Math.PI * 2) / 3, u = dx * Math.cos(a) + dy * Math.sin(a), w = -dx * Math.sin(a) + dy * Math.cos(a);
          if (z >= 9 && u > 6.6 && u < 12 && Math.abs(w) < 2.4) ck.set(x, y, z, 0x3c4448);
          if (z === 8 && u > 0 && d < 12 && Math.abs(w) < 0.9) ck.set(x, y, z, 0x22282b);
        }
      }
    }
    const ckm = ck.mesh({ voxel: 0.015, ao: 0.4, material: metal(0.35, 0.45) });
    this.chuck.add(ckm);
    this.chuck.rotation.order = "YXZ";
    this.chuck.rotation.y = Math.PI / 2;
    this.chuck.position.set(W.x - 0.24, W.y, W.z);
    s.add(this.chuck);
    this.stone = meteorite(33, 14, 0.105);
    this.stone.position.z = 0.17;
    this.chuck.add(this.stone);
    this.bar = new THREE.Mesh(rod(9, 70, 0.0058, (z, e) => slugPaint(z, e)), metal(0.35, 0.4));
    this.chuck.add(this.bar);
    // --- tool post
    const tp = new Grid(16, 12, 14);
    tp.box(3, 0, 3, 13, 12, 11, 0x4b555a, 0.08).box(3, 7, 3, 13, 1, 11, 0x2a3135).box(0, 5, 5, 6, 3, 3, 0x9aa3a6).box(0, 5, 4, 1, 3, 1, 0xd9a441).box(6, 10, 5, 2, 2, 2, 0x20262a).box(11, 10, 5, 2, 2, 2, 0x20262a);
    this.tool.add(tp.mesh({ voxel: 0.013, ao: 0.4, material: metal(0.4, 0.35) }));
    s.add(this.tool);
    const cut = new Grid(3, 30, 16);
    cut.box(0, 0, 0, 3, 30, 16, (x, y, z) => (y < 5 && (x !== 1 || z < 4) ? null : y < 7 ? 0xd9a441 : 0x59646a));
    const cu = cut.mesh({ voxel: 0.01, ao: 0.3, material: metal(0.35, 0.4) });
    cu.position.y = 0.15;
    this.cutter.add(cu);
    s.add(this.cutter);
    this.sparks = new Puffs(260, new THREE.MeshBasicMaterial({ toneMapped: false }));
    this.shavings = new Puffs(90, plain(0xffffff));
    s.add(this.sparks.mesh, this.shavings.mesh, this.sparkGlow);
    // --- 36 slugs on a dark tray
    this.pieceGeo = rod(9, 17, 0.0058, slugPaint);
    const pieceMat = metal(0.35, 0.4);
    const tg = new Grid(62, 3, 62);
    tg.box(0, 0, 0, 62, 1, 62, 0x18211f, 0.1).box(0, 1, 0, 62, 1, 2, 0x2f3d3b).box(0, 1, 60, 62, 1, 2, 0x2f3d3b).box(0, 1, 0, 2, 1, 62, 0x2f3d3b).box(60, 1, 0, 2, 1, 62, 0x2f3d3b);
    const tgm = tg.mesh({ voxel: 0.0112, ao: 0.4 });
    this.tray.add(tgm);
    for (let i = 0; i < 36; i++) {
      const p = new THREE.Mesh(this.pieceGeo, pieceMat);
      p.castShadow = true;
      p.rotation.x = -Math.PI / 2;
      p.position.set(((i % 6) - 2.5) * 0.098, 0.055, (Math.floor(i / 6) - 2.5) * 0.098);
      this.pieces.push(p);
      this.tray.add(p);
    }
    this.tray.position.set(3.0, 1.04, -2.3);
    s.add(this.tray);
    this.bag = new Grid(14, 16, 9).box(1, 0, 1, 12, 13, 7, 0x6c5b3c, 0.12).box(3, 13, 2, 8, 1, 5, 0x3a2f1e).box(1, 14, 1, 12, 2, 7, 0x6c5b3c, 0.12).mesh({ voxel: 0.016, ao: 0.3 });
    s.add(this.bag);
    this.loose = new THREE.Mesh(this.pieceGeo, pieceMat);
    this.zhang.fig.anchors.handR.add(this.loose);
    this.machineLight.position.set(W.x + 0.1, W.y + 0.5, W.z + 0.12);
    this.over.position.set(1.6, 3.4, 0.6);
    this.over.target.position.set(1.4, 1, -1.6);
    this.over.castShadow = true;
    this.over.shadow.mapSize.set(1024, 1024);
    this.over.shadow.bias = -0.002;
    s.add(this.machineLight, this.sparkLight, this.over, this.over.target, this.hemi, this.zhang.fig.root);
  }
  reset(): void {
    this.machineLight.intensity = 5;
    this.sparkLight.intensity = 0;
    this.sparkLight.color.setHex(0xff8a35);
    this.over.intensity = 22;
    this.hemi.intensity = 0.55;
    this.screen.color.setHex(0x58e0c0);
    this.lamp.color.setHex(0x50d070).multiplyScalar(1.6);
    this.stone.visible = true;
    this.stone.scale.setScalar(1);
    this.bar.visible = false;
    this.chuck.visible = true;
    this.chuck.rotation.z = 0;
    this.tool.position.set(this.W.x + 0.45, this.W.y - 0.02, this.W.z + 0.12);
    this.cutter.visible = false;
    this.door.visible = true;
    this.door.position.x = -0.9;
    this.sparkGlow.visible = false;
    this.sparks.begin();
    this.shavings.begin();
    this.bag.visible = false;
    this.loose.visible = false;
    this.legs(true);
    for (const p of this.pieces) p.visible = false;
    this.zhang.hide();
  }
}

/* ------------------------------------------------------------------ basement */

export class Basement {
  readonly scene = new THREE.Scene();
  readonly zhang = new Actor(ZHANG, civilian({ coat: "#33383a", seam: "#25292b", shirt: "#25292b", trousers: "#1c1f25", shoe: "#0e0f12", glove: "#2a2622" }), 1.82);
  readonly lampRig = new THREE.Group();
  readonly bulbMat = glow(0xffe0a8, 3);
  readonly halo = glowCard(0xffc070, 0.9);
  readonly key = new THREE.SpotLight(0xffd9a0, 30, 9, 1.05, 0.55, 1.5);
  readonly hemi = new THREE.HemisphereLight(0x3d4d4a, 0x15100c, 0.35);
  readonly flash = new THREE.PointLight(0xffb050, 0, 9, 1.1);
  readonly flashCard = glowCard(0xffc070, 1.3, 9);
  readonly fill = new THREE.PointLight(0xffd8a8, 1.4, 6, 1.2);
  readonly wash = new THREE.PointLight(0xffc890, 2.4, 7, 1.1);
  readonly block: THREE.Mesh;
  readonly rounds: { root: THREE.Group; copper: THREE.Mesh; slug: THREE.Mesh }[] = [];
  readonly hero: { root: THREE.Group; copper: THREE.Mesh; slug: THREE.Mesh; propellant: THREE.Mesh };
  readonly pliers: THREE.Group;
  readonly glue: THREE.Mesh;
  readonly gun: THREE.Group;
  readonly mag: THREE.Mesh;
  readonly magRounds: THREE.Group[] = [];
  readonly bundle = new THREE.Group();
  readonly bundleShut: THREE.Mesh;
  readonly holes: THREE.Mesh[] = [];
  readonly opened = new THREE.Group();
  readonly smoke: Puffs;
  readonly cloth = new THREE.Group();
  readonly holeGlow: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[] = [];
  readonly crumbs = new THREE.Group();
  readonly dust: THREE.Points;
  readonly tableTop = 0.86;

  private round(k: number, mat: THREE.Material) {
    const root = new THREE.Group();
    const pro = new THREE.Mesh(rod(9, 15, 0.0034 * k, (z, e) => (z < 2 ? 0x7c6a34 : e && z % 5 === 0 ? 0x6b5630 : 0xa08850)), matte());
    const copper = new THREE.Mesh(rod(7, 12, 0.0034 * k, (z, e) => (z > 9 && e ? null : 0xc77a42)), mat);
    const slug = new THREE.Mesh(rod(7, 13, 0.0034 * k, slugPaint), mat);
    copper.position.z = slug.position.z = 0.0034 * k * 13.8;
    pro.castShadow = copper.castShadow = slug.castShadow = true;
    root.add(pro, copper, slug);
    return { root, copper, slug, propellant: pro };
  }

  constructor() {
    const s = this.scene;
    s.background = new THREE.Color(0x010202);
    const V = 0.08;
    const room = new Grid(64, 33, 56);
    const conc = (x: number, y: number, z: number) => {
      const damp = fbm(x * 0.09, y * 0.11, z * 0.09, 3);
      const seam = y % 11 === 0 && y > 0;
      return shade(mixHex(0x6a6c66, 0x3a453e, Math.max(0, damp * 2.2 - 0.7)), (seam ? 0.7 : 0.88) + hash(x, y, z) * 0.12);
    };
    room.box(0, 0, 0, 64, 33, 56, conc).box(2, 2, 2, 60, 29, 52, null);
    room.box(2, 25, 4, 60, 2, 2, 0x5b3a2c, 0.12).box(10, 2, 3, 2, 29, 2, 0x4a5552, 0.1);
    room.box(2, 2, 40, 6, 20, 12, (x, y, z) => (y % 6 === 2 || z === 40 || z === 51 ? 0x33291f : hash(x, y >> 1, z >> 1) > 0.5 ? 0x4b4334 : null));
    const rm = room.mesh({ voxel: V, ao: 0.6, open: true });
    rm.position.y = 1.16;
    rm.castShadow = false;
    s.add(chunked(rm, 1.6));
    // --- table
    const tb = new Grid(48, 28, 24);
    tb.box(0, 26, 0, 48, 2, 24, (x, _y, z) => shade(z % 6 === 0 ? 0x33261b : 0x5b4630, 0.85 + hash(x >> 2, z) * 0.25));
    for (const x of [1, 44]) for (const z of [1, 20]) tb.box(x, 0, z, 3, 26, 3, 0x3b2c1e);
    const tm = tb.mesh({ voxel: 0.0307, ao: 0.45 });
    tm.position.set(0, 0.43, 0);
    s.add(tm);
    // --- lamp
    this.lampRig.add(boxMesh(0.015, 0.7, 0.015, plain(0x111111), 0, 0.42, 0), boxMesh(0.07, 0.08, 0.07, plain(0x1b1b1b), 0, 0.05, 0), boxMesh(0.075, 0.085, 0.075, this.bulbMat, 0, -0.03, 0), this.halo);
    this.lampRig.position.set(0.1, 1.86, 0.05);
    s.add(this.lampRig);
    // --- 36 rounds in rows
    const bright = metal(0.32, 0.45);
    for (let i = 0; i < 36; i++) {
      const r = this.round(0.62, bright);
      r.root.rotation.x = -Math.PI / 2;
      r.root.position.set(-0.6 + (i % 9) * 0.056, this.tableTop + 0.017, -0.16 + Math.floor(i / 9) * 0.075);
      this.rounds.push(r);
      s.add(r.root);
    }
    this.hero = this.round(1.25, bright);
    s.add(this.hero.root);
    const pg = new Grid(9, 3, 30);
    for (let z = 0; z < 30; z++) { const o = z < 14 ? 3.4 - z * 0.16 : z < 18 ? 0.6 : 1.4; pg.box(Math.round(4 - o - 0.5), 0, z, 1 + (z > 17 ? 1 : 0), 3, 1, z < 13 ? 0x8f2b22 : 0x8b9398).box(Math.round(4 + o), 0, z, 1 + (z > 17 ? 1 : 0), 3, 1, z < 13 ? 0x8f2b22 : 0x8b9398); }
    pg.box(3, 0, 14, 4, 3, 4, 0x6a7276);
    this.pliers = new THREE.Group();
    const pm = pg.mesh({ voxel: 0.17, ao: 0.2, material: metal(0.45, 0.25) });
    pm.position.z = 2;
    this.pliers.add(pm);
    this.zhang.fig.anchors.handR.add(this.pliers);
    this.glue = new Grid(7, 14, 7).box(0, 0, 0, 7, 9, 7, 0xb9bdb8).box(0, 3, 0, 7, 3, 7, 0x2f5f8a).box(2, 9, 2, 3, 3, 3, 0xd9d9d2).box(3, 12, 3, 1, 2, 1, 0xc25a2c).mesh({ voxel: 0.012, ao: 0.2 });
    this.glue.position.set(0.5, this.tableTop + 0.084, -0.12);
    s.add(this.glue);
    this.block = new Grid(14, 9, 14).box(0, 0, 0, 14, 9, 14, (x, y, z) => shade(y === 8 ? 0x7a6242 : 0x594530, (x === 0 || x === 13 || z === 0 || z === 13 ? 0.75 : 0.95) + hash(x, y, z) * 0.12)).mesh({ voxel: 0.0095, ao: 0.3 });
    this.block.position.set(0.1, this.tableTop + 0.043, 0.14);
    s.add(this.block);
    this.gun = pistol(false);
    this.zhang.fig.anchors.handR.add(this.gun);
    this.mag = magazine();
    s.add(this.mag);
    // --- the bundle in the corner: spacesuit cloth round something soft
    const bg = new Grid(24, 20, 16);
    for (let x = 0; x < 24; x++) for (let y = 0; y < 20; y++) for (let z = 0; z < 16; z++) {
      const dx = (x - 11.5) / 12.2, dy = (y - 9.5) / 10.2, dz = (z - 7.5) / 8.2;
      if (Math.pow(Math.abs(dx), 3.2) + Math.pow(Math.abs(dy), 3.2) + Math.pow(Math.abs(dz), 3.2) > 1) continue;
      const rope = Math.abs(x - 7) < 1 || Math.abs(x - 16) < 1 || Math.abs(y - 10) < 1;
      bg.set(x, y, z, rope ? 0x7a6440 : y > 12 && y < 15 ? 0x3b5e8c : shade(0xd9dcdc, 0.9 + hash(x >> 1, y >> 1, z >> 1) * 0.12));
    }
    this.bundleShut = bg.mesh({ voxel: 0.028, ao: 0.35 });
    this.bundle.add(this.bundleShut);
    const spots = [[-0.03, 0.11], [0.06, 0.1], [0.015, 0.175], [-0.07, 0.19]] as const;
    for (const [x, y] of spots) {
      const h = new THREE.Group() as unknown as THREE.Mesh;
      h.add(boxMesh(0.05, 0.05, 0.004, plain(0x6b655c)), boxMesh(0.03, 0.03, 0.006, plain(0x050403)));
      h.position.set(x, y, 0.226);
      this.holes.push(h);
      this.bundle.add(h);
    }
    const crate = new Grid(20, 12, 14).box(0, 0, 0, 20, 12, 14, (x, y, z) => shade(0x5b4630, y % 4 === 0 || x === 0 || x === 19 ? 0.65 : 0.9 + hash(x, y, z) * 0.12)).mesh({ voxel: 0.05, ao: 0.3 });
    crate.position.y = -0.57;
    this.bundle.add(crate);
    this.bundle.position.set(1.75, 1.03, -1.55);
    this.bundle.rotation.y = -0.62;
    s.add(this.bundle);
    // --- opened: cloth flaps and the raw meat within, seen briefly
    const meat = new Grid(18, 7, 12);
    for (let x = 0; x < 18; x++) for (let y = 0; y < 7; y++) for (let z = 0; z < 12; z++)
      if (Math.hypot((x - 8.5) / 9.4, (z - 5.5) / 6.4) < 1 - (y > 5 ? 0.12 : 0)) meat.set(x, y, z, fbm(x * 0.35, y * 0.7, z * 0.35, 2) > 0.62 ? 0xc9a08c : shade(0x4c1c1a, 0.85 + hash(x, y, z) * 0.3));
    const mm = meat.mesh({ voxel: 0.026, ao: 0.35 });
    mm.position.y = 0.1;
    const flap = new Grid(40, 1, 28).box(0, 0, 0, 40, 1, 28, (x, _y, z) => (z > 20 && z < 24 ? 0x3b5e8c : shade(0xd2d5d4, 0.88 + hash(x >> 1, z >> 1) * 0.14))).mesh({ voxel: 0.022, ao: 0 });
    this.opened.add(mm, flap);
    this.opened.position.set(-0.05, this.tableTop + 0.012, 0.02);
    s.add(this.opened);
    // --- cloth held to the bulb, four holes of light
    const cg = new Grid(56, 40, 2);
    const cut = [[24, 21], [31, 19], [28, 25], [21, 27]] as const;
    cg.box(0, 0, 0, 56, 40, 2, (x, y, z) => {
      for (const [hx, hy] of cut) { const d = Math.max(Math.abs(x - hx), Math.abs(y - hy)); if (d < 1) return null; if (d < 2 && z === 1) return 0x4a443c; }
      const fold = Math.sin(x * 0.33) * 0.07;
      return shade(y > 30 && y < 35 ? 0x3b5e8c : x % 14 === 0 || y % 13 === 0 ? 0xa9adad : 0xc9cccb, 0.86 + fold + hash(x, y) * 0.08);
    });
    const ccm = cg.mesh({ voxel: 0.0125, ao: 0.2 });
    this.cloth.add(ccm);
    cut.forEach(([hx, hy], i) => {
      const card = glowCard(i === 1 ? 0xffe0b0 : 0xffc988, i === 1 ? 0.17 : 0.12, 11);
      card.position.set((hx + 0.5 - 28) * 0.0125, (hy + 0.5 - 20) * 0.0125, 0.02);
      const dot = boxMesh(0.0125, 0.0125, 0.004, glow(0xfff0d0, 2.4), card.position.x, card.position.y, 0.004);
      this.holeGlow.push(card);
      this.cloth.add(dot, card);
    });
    s.add(this.cloth);
    // --- what is left of four slugs, on an open hand
    for (let i = 0; i < 60; i++) {
      const k = 0.12 + hash(i, 2) * 0.3;
      const b = boxMesh(k, k * 0.8, k * 0.9, plain([0x8b8780, 0x5e5650, 0xb9b4a8, 0x6d4a36][i % 4]!), (hash(i, 3) - 0.5) * 2.9, 0, (hash(i, 4) - 0.5) * 2.9);
      const d = Math.hypot(b.position.x, b.position.z);
      b.position.y = k * 0.4 + Math.max(0, 0.75 - d * 0.55) * hash(i, 6);
      b.rotation.y = hash(i, 5) * 3;
      b.castShadow = true;
      this.crumbs.add(b);
    }
    s.add(this.crumbs);
    this.smoke = new Puffs(160, new THREE.MeshLambertMaterial({ color: 0xb8b2a6, transparent: true, opacity: 0.16, depthWrite: false }));
    s.add(this.smoke.mesh, this.flashCard);
    this.dust = starfield(160, 1, 4, 1.5);
    const dp = this.dust.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < dp.count; i++) dp.setXYZ(i, (hash(i, 1, 7) - 0.5) * 2.4, 0.9 + hash(i, 2, 7) * 1.1, (hash(i, 3, 7) - 0.5) * 2);
    s.add(this.dust);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(1024, 1024);
    this.key.shadow.bias = -0.002;
    this.key.shadow.normalBias = 0.01;
    this.key.shadow.camera.near = 0.15;
    s.add(this.key, this.key.target, this.hemi, this.flash, this.fill, this.wash, this.zhang.fig.root);
    (this.dust.material as THREE.PointsMaterial).color.setScalar(0.22);
  }
  reset(t: number): void {
    const sway = Math.sin(t * 1.15) * 0.045;
    this.lampRig.rotation.z = sway;
    this.lampRig.visible = true;
    this.key.position.set(0.1 + sway * 0.6, 1.92, 0.05);
    this.key.target.position.set(0.1 - sway * 3, 0, 0.0);
    this.key.intensity = 17;
    this.hemi.intensity = 0.8;
    this.fill.position.set(0.5, 1.55, 1.3);
    this.fill.intensity = 0.9;
    this.wash.position.set(0.1 + sway * 0.6, 1.8, 0.05);
    this.wash.intensity = 1.3;
    this.block.visible = false;
    this.bulbMat.color.setHex(0xffe0a8).multiplyScalar(2.4);
    this.halo.material.uniforms.k!.value = 0.7;
    this.flash.intensity = 0;
    this.flashCard.visible = false;
    this.rounds.forEach((r) => { r.root.visible = true; r.copper.visible = true; r.slug.visible = false; });
    this.hero.root.visible = false;
    this.hero.slug.visible = false;
    this.hero.copper.visible = true;
    this.hero.slug.position.z = this.hero.copper.position.z = 0.0034 * 1.25 * 13.8;
    this.hero.copper.position.x = this.hero.copper.position.y = this.hero.slug.position.x = this.hero.slug.position.y = 0;
    this.hero.copper.rotation.set(0, 0, 0);
    this.pliers.visible = false;
    this.gun.visible = false;
    this.mag.visible = false;
    this.glue.visible = true;
    this.bundle.visible = true;
    this.holes.forEach((h) => (h.visible = false));
    this.opened.visible = false;
    this.cloth.visible = false;
    this.crumbs.visible = false;
    this.smoke.begin();
    this.zhang.hide();
    this.dust.position.set(Math.sin(t * 0.2) * 0.05, Math.sin(t * 0.13) * 0.05, 0);
  }
}

/* --------------------------------------------------------------------- cabin */

/** Zhang's berth on Base One: the locator is home, he is not. */
export class Cabin {
  readonly scene = new THREE.Scene();
  readonly led = glow(0x50ff90, 2);
  readonly unit = new THREE.Group();
  readonly ledGlow = glowCard(0x40ff80, 0.34);
  readonly tether: THREE.Mesh;
  private readonly lamp = new THREE.PointLight(0x9fc4e8, 2.2, 4, 1.4);
  private readonly green = new THREE.PointLight(0x50ff90, 0, 1.4, 1.6);
  constructor() {
    const s = this.scene;
    s.background = new THREE.Color(0x010203);
    const g = new Grid(56, 44, 40);
    g.box(0, 0, 0, 56, 44, 40, (x, y, z) => shade(0x7f8b93, (x % 14 === 0 || y % 11 === 0 || z % 13 === 0 ? 0.66 : 0.92) + hash(x, y, z) * 0.06)).box(2, 2, 2, 52, 40, 38, null);
    g.box(34, 8, 2, 14, 32, 3, 0x39434b, 0.05).box(35, 9, 4, 12, 30, 1, 0x4b5862, 0.05); // locker
    g.box(4, 8, 2, 20, 30, 3, 0x2c343b); // berth frame
    for (let y = 10; y < 36; y++) for (let x = 6; x < 22; x++) { const b = Math.hypot((x - 13.5) / 8.5, (y - 23) / 13.5); if (b < 1) g.box(x, y, 4, 1, 1, 2 + Math.round((1 - b) * 3), shade(y % 6 === 0 ? 0x2b3b52 : 0x41597a, 0.95 + hash(x, y) * 0.1)); }
    g.box(12, 12, 7, 2, 22, 3, 0x9aa3a8, 0.04);
    g.box(4, 13, 9, 20, 2, 1, 0xb07a34).box(4, 30, 9, 20, 2, 1, 0xb07a34);
    const m = g.mesh({ voxel: 0.05, ao: 0.5, open: true });
    m.position.y = 1.1;
    s.add(m);
    const u = new Grid(26, 18, 7).box(0, 0, 0, 26, 18, 7, 0xc9cfd2, 0.04).box(1, 1, 6, 24, 16, 1, 0x59626a).box(2, 4, 6, 18, 12, 1, 0x0a1812).box(2, 1, 6, 18, 2, 1, 0x39424a).box(21, 5, 6, 3, 3, 1, 0x2a3036).box(21, 11, 6, 3, 3, 1, 0x2a3036);
    u.box(0, 0, 0, 1, 18, 7, 0xd9772c).box(25, 0, 0, 1, 18, 7, 0xd9772c);
    const um = u.mesh({ voxel: 0.014, ao: 0.3 });
    const t1 = glyphMesh("name", 0.0042, glow(0x60ffa0, 0.9)), t2 = glyphMesh("aboard", 0.0042, glow(0x60ffa0, 1.4));
    t1.position.set(-0.03, 0.055, 0.053);
    t2.position.set(-0.03, -0.02, 0.053);
    const led = boxMesh(0.03, 0.03, 0.01, this.led, 0.126, 0.056, 0.053);
    this.ledGlow.position.set(0.126, 0.056, 0.07);
    this.unit.add(um, t1, t2, led, this.ledGlow);
    s.add(this.unit);
    this.tether = boxMesh(0.012, 0.012, 0.42, plain(0xb07a34));
    s.add(this.tether);
    this.lamp.position.set(0.9, 1.9, 0.6);
    s.add(this.lamp, this.green, new THREE.HemisphereLight(0x49627a, 0x10151a, 0.5));
  }
  reset(t: number): void {
    // Weightless on its strap in front of an empty sleeping bag.
    this.unit.position.set(-0.36 + Math.sin(t * 0.5) * 0.02, 1.18 + Math.sin(t * 0.71) * 0.025, -0.2);
    this.unit.rotation.set(Math.sin(t * 0.43) * 0.08, 0.16 + Math.sin(t * 0.37) * 0.16, Math.sin(t * 0.6) * 0.06);
    this.tether.position.set(-0.36, 1.12, -0.42);
    this.tether.rotation.x = -0.2;
    const on = (t * 1.0) % 1 < 0.32 ? 1 : 0.12;
    this.led.color.setHex(0x50ff90).multiplyScalar(on * 2.2);
    this.ledGlow.material.uniforms.k!.value = on * 0.9;
    this.green.position.copy(this.unit.position).add(new THREE.Vector3(0.12, 0.05, 0.15));
    this.green.intensity = on * 0.5;
  }
}
