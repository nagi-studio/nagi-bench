import * as THREE from "three";
import { Actor } from "../cast/actor";
import { coat, waistcoat } from "../cast/skins";
import { ironMaterial, loupe, radioSet, stone, teacup, teapot, type StoneKind } from "../cast/props";
import { Blocks, Cubes, Dust, glow, hash, noise3, rng, shaft, tile, voxel } from "../engine/blocks";

const WOOD = 0x5a3a26;
const DARKWOOD = 0x38241a;

/** The old house as a private museum: the only warm place in the film. */
export function collectorSet() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05060a);
  const add = <T extends THREE.Object3D>(o: T, x = 0, y = 0, z = 0): T => {
    o.position.set(x, y, z);
    scene.add(o);
    return o;
  };

  // --- shell ---------------------------------------------------------------
  scene.add(new Blocks().box(0, -0.05, 0.2, 8, 0.1, 7, 0x6a5546).mesh("floor"));
  scene.add(
    new Blocks()
      .box(0, 1.6, -2.95, 8, 3.2, 0.1, 0x7d6b58)
      .box(-3.75, 1.6, 0.2, 0.1, 3.2, 7, 0x7d6b58)
      .box(3.75, 0.45, 0.2, 0.1, 0.9, 7, 0x7d6b58)
      .box(3.75, 2.9, 0.2, 0.1, 0.6, 7, 0x7d6b58)
      .box(3.75, 1.6, -1.95, 0.1, 1.5, 2.1, 0x7d6b58)
      .box(3.75, 1.6, 2.55, 0.1, 1.5, 2.3, 0x7d6b58)
      .box(-1.2, 1.6, 3.65, 5.2, 3.2, 0.1, 0x7d6b58)
      .box(3.3, 1.6, 3.65, 1.0, 3.2, 0.1, 0x7d6b58)
      .box(2.1, 2.85, 3.65, 1.5, 0.7, 0.1, 0x7d6b58)
      .mesh("plaster"),
  );
  const timber = new Blocks();
  timber.box(0, 3.25, 0.2, 8, 0.12, 7, 0x2a1b14);
  for (let x = -3; x <= 3; x += 1.5) timber.box(x, 3.08, 0.2, 0.16, 0.22, 7, DARKWOOD);
  timber.box(0, 2.9, 0.4, 8, 0.26, 0.24, DARKWOOD);
  for (const [x, z] of [[-3.6, -2.8], [3.6, -2.8], [-3.6, 3.5], [3.6, 3.5], [1.28, 3.55], [2.92, 3.55]] as const) timber.box(x, 1.6, z, 0.22, 3.2, 0.22, DARKWOOD, { turn: true });
  timber.box(2.1, 2.45, 3.55, 1.5, 0.14, 0.2, DARKWOOD);
  // lattice window, right wall
  for (let i = 0; i <= 8; i++) timber.box(3.68, 1.75, -0.9 + i * 0.29, 0.06, 1.7, 0.045, DARKWOOD);
  for (let i = 0; i <= 5; i++) timber.box(3.68, 0.95 + i * 0.33, 0.26, 0.06, 0.045, 2.4, DARKWOOD);
  scene.add(timber.mesh("wood"));
  add(glow(0x35568c, 0.55, 0.02, 1.7, 2.3), 3.8, 1.75, 0.26);

  // --- door ----------------------------------------------------------------
  const door = new THREE.Group();
  const leaf = new Blocks();
  leaf.box(0.72, 1.18, 0, 1.44, 2.36, 0.07, WOOD, { turn: true });
  for (let i = 0; i < 5; i++) leaf.box(0.22 + i * 0.25, 1.7, 0.04, 0.04, 1.0, 0.05, DARKWOOD);
  door.add(leaf.mesh("wood"));
  const pane = glow(0x2b4a7c, 0.5, 1.16, 0.96, 0.02);
  pane.position.set(0.72, 1.7, 0.05);
  door.add(pane);
  add(door, 1.38, 0, 3.6);
  add(glow(0x24406e, 0.35, 1.6, 2.6, 0.02), 2.1, 1.2, 4.6);

  // --- cabinets ------------------------------------------------------------
  const frame = new Blocks();
  const back = new Blocks();
  const kinds: Array<[StoneKind, number]> = [["iron", 5], ["stony", 5], ["pallasite", 5], ["ash", 4.6], ["mars", 4], ["cut", 6]];
  const pools = kinds.map(([k, r], i) => ({ geo: stone(k, r, 0.017, i + 3), at: [] as THREE.Matrix4[], k }));
  const strips: THREE.Matrix4[] = [];
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const cabinet = (cx: number, cz: number, yaw: number, id: number, clear = -1) => {
    const f = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
    const s = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const at = (u: number, w: number) => [cx + s.x * u + f.x * w, cz + s.z * u + f.z * w] as const;
    const bx = (u: number, y: number, w: number, a: number, h: number, d: number, c: number, target = frame) => {
      const [x, z] = at(u, w);
      const side = Math.abs(f.x) > 0.5;
      target.box(x, y, z, side ? d : a, h, side ? a : d, c);
    };
    bx(0, 0.28, 0, 1.36, 0.56, 0.44, WOOD);
    bx(0, 2.42, 0, 1.4, 0.12, 0.48, DARKWOOD);
    bx(-0.65, 1.46, 0, 0.06, 1.8, 0.44, DARKWOOD);
    bx(0.65, 1.46, 0, 0.06, 1.8, 0.44, DARKWOOD);
    bx(0, 1.46, -0.21, 1.3, 1.8, 0.02, 0x9c8f7c, back);
    for (let i = 0; i < 4; i++) {
      const y = 0.58 + i * 0.45;
      bx(0, y, 0, 1.26, 0.035, 0.42, 0x4a3022);
      const [lx, lz] = at(0, 0.18);
      strips.push(new THREE.Matrix4().compose(new THREE.Vector3(lx, y + 0.42, lz), q.setFromEuler(e.set(0, yaw, 0)).clone(), new THREE.Vector3(1.2, 1, 1)));
      if (i === clear) continue;
      const n = 3 + Math.floor(hash(id, i) * 3);
      for (let j = 0; j < n; j++) {
        const kind = pools[Math.floor(hash(id, i, j) * pools.length)]!;
        const size = 0.7 + hash(id, i, j, 2) * 0.75;
        const [x, z] = at(-0.5 + (j + 0.5) * (1.0 / n) + (hash(j, id, i) - 0.5) * 0.06, 0);
        kind.at.push(new THREE.Matrix4().compose(
          new THREE.Vector3(x, y + 0.018 + 0.062 * size, z),
          q.setFromEuler(e.set(0, yaw + (kind.k === "cut" ? 0 : hash(j, i, id) * 6), 0)).clone(),
          new THREE.Vector3(size, size, size),
        ));
      }
    }
  };
  cabinet(-2.55, -2.62, 0, 1);
  cabinet(-1.1, -2.62, 0, 2);
  cabinet(0.35, -2.62, 0, 3);
  cabinet(1.8, -2.62, 0, 4, 1);
  cabinet(-3.42, -1.2, Math.PI / 2, 6);
  cabinet(-3.42, 0.3, Math.PI / 2, 7);
  cabinet(-3.42, 1.8, Math.PI / 2, 8);
  cabinet(3.42, -1.75, -Math.PI / 2, 9);
  scene.add(frame.mesh("wood"));
  const backing = new THREE.MeshBasicMaterial({ map: tile("plaster"), vertexColors: true, color: 0x8d8a80 });
  scene.add(back.mesh("plaster", { material: backing }));
  for (const p of pools) {
    const mesh = new THREE.InstancedMesh(p.geo, voxel(), p.at.length);
    p.at.forEach((m, i) => mesh.setMatrixAt(i, m));
    scene.add(mesh);
  }
  const strip = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.02, 0.03), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff2d8).multiplyScalar(3.2) }), strips.length);
  strips.forEach((m, i) => strip.setMatrixAt(i, m));
  scene.add(strip);

  // --- the shelf that gives up its three stones ------------------------------
  const shelfY = 0.58 + 0.45 + 0.018;
  const dust = document.createElement("canvas");
  dust.width = 76;
  dust.height = 24;
  const dg = dust.getContext("2d")!;
  for (let y = 0; y < 24; y++) for (let x = 0; x < 76; x++) {
    let v = 0.72 + (hash(x, y) - 0.5) * 0.16;
    for (const cx of [16, 38, 60]) {
      const d = Math.hypot(x - cx, (y - 12) * 1.05) + (noise3(x / 3, y / 3, cx) - 0.5) * 2;
      if (d < 7.4) v = 0.17 + hash(y, x) * 0.05;
      else if (d < 8.4) v = 0.9;
    }
    const c = Math.round(v * 200);
    dg.fillStyle = `rgb(${c},${Math.round(c * 0.92)},${Math.round(c * 0.8)})`;
    dg.fillRect(x, y, 1, 1);
  }
  const dustTex = new THREE.CanvasTexture(dust);
  dustTex.magFilter = THREE.NearestFilter;
  dustTex.colorSpace = THREE.SRGBColorSpace;
  const dustPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 0.4), new THREE.MeshLambertMaterial({ map: dustTex }));
  dustPlane.rotation.x = -Math.PI / 2;
  add(dustPlane, 1.8, shelfY + 0.002, -2.62);

  const irons = [1, 2, 3].map((s) => new THREE.Mesh(stone(s === 2 ? "cut" : "iron", 9, 0.0135, s * 7), ironMaterial()));
  irons.forEach((m) => {
    m.castShadow = true;
    scene.add(m);
  });

  // --- table ---------------------------------------------------------------
  const table = new Blocks();
  table.box(0, 0.75, 0, 2.5, 0.07, 1.0, 0x6d452b);
  table.box(0, 0.67, 0, 2.3, 0.1, 0.86, DARKWOOD);
  for (const x of [-1.12, 1.12]) for (const z of [-0.38, 0.38]) table.box(x, 0.33, z, 0.1, 0.66, 0.1, DARKWOOD, { turn: true });
  table.box(0.35, 0.42, 1.12, 0.46, 0.08, 0.42, WOOD);
  for (const x of [0.17, 0.53]) for (const z of [0.96, 1.28]) table.box(x, 0.2, z, 0.06, 0.4, 0.06, DARKWOOD);
  table.box(-0.2, 0.42, -0.95, 0.46, 0.08, 0.42, WOOD);
  // books, trays, a rolled chart
  table.box(-1.0, 0.81, -0.28, 0.34, 0.05, 0.24, 0x7c3b2c).box(-0.98, 0.86, -0.27, 0.3, 0.05, 0.22, 0x3f5a4c).box(-1.02, 0.9, -0.29, 0.28, 0.035, 0.2, 0xb59a63);
  table.box(0.62, 0.8, -0.3, 0.42, 0.03, 0.26, 0x2f231c);
  scene.add(table.mesh("wood"));
  scene.add(new Blocks().box(-0.12, 0.79, 0.02, 0.62, 0.012, 0.46, 0x243029).mesh("cloth"));

  // lamp
  const lamp = new THREE.Group();
  lamp.add(new Blocks().box(0, 0.02, 0, 0.2, 0.04, 0.16, 0x8a6a34).box(0, 0.24, 0, 0.03, 0.44, 0.03, 0xb08a48).box(0, 0.5, 0.08, 0.44, 0.1, 0.2, 0x1f4a3a).box(0, 0.56, 0.08, 0.32, 0.05, 0.14, 0x1f4a3a).mesh("plain"));
  const bulb = glow(0xffc983, 9, 0.38, 0.02, 0.15);
  bulb.position.set(0, 0.445, 0.08);
  lamp.add(bulb);
  add(lamp, -0.62, 0.785, -0.24);
  const beam = shaft(0.2, 0.62, 0.44, 0xffb765, 0.16);
  add(beam, -0.62, 1.22, -0.16);

  // radio, tea
  const radio = add(new THREE.Mesh(radioSet(0.0165), voxel()), 0.98, 0.92, -0.22);
  radio.rotation.y = -0.35;
  radio.castShadow = true;
  const pot = add(new THREE.Mesh(teapot(0.0125), voxel()), 0.62, 0.895, -0.3);
  pot.castShadow = true;
  const cupGeo = teacup(0.0105);
  const cup = new THREE.Mesh(cupGeo, voxel());
  cup.castShadow = true;
  add(cup, 0.46, 0.83, 0.28);
  const cup2 = add(new THREE.Mesh(cupGeo, voxel()), 0.2, 0.83, -0.32);
  cup2.castShadow = true;
  const steam = new Cubes(24, new THREE.MeshBasicMaterial({ color: 0xfff1dd, transparent: true, opacity: 0.13, depthWrite: false }));
  scene.add(steam.mesh);

  // the specimen under study
  const specimen = add(new THREE.Mesh(stone("cut", 13, 0.0062, 5), ironMaterial()), -0.14, 0.88, 0.04);
  specimen.castShadow = true;
  const glass = new THREE.Group();
  const ring = new THREE.Mesh(loupe(0.0095), voxel());
  ring.position.y = -0.09;
  ring.castShadow = true;
  glass.add(ring);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.112, 8), new THREE.MeshBasicMaterial({ color: 0xbfd6e6, transparent: true, opacity: 0.07, depthWrite: false }));
  glass.add(lens);
  scene.add(glass);

  // clock on the back wall, map of Antarctica on the front wall
  const clock = new THREE.Group();
  clock.add(new Blocks().box(0, 0, 0, 0.34, 0.62, 0.14, 0x4a2e1e).box(0, 0.36, 0, 0.4, 0.08, 0.18, DARKWOOD).box(0, -0.34, 0, 0.4, 0.06, 0.18, DARKWOOD).box(0, 0.13, 0.075, 0.26, 0.26, 0.01, 0xe6dcc0).mesh("wood"));
  const hands = [0.085, 0.115].map((len, i) => {
    const h = new Blocks().box(0, len / 2, 0.09, i ? 0.012 : 0.018, len, 0.008, 0x1a1512).mesh("plain");
    h.position.y = 0.13;
    clock.add(h);
    return h;
  });
  const pendulum = new Blocks().box(0, -0.12, 0.08, 0.012, 0.2, 0.01, 0xb08a48).box(0, -0.23, 0.085, 0.06, 0.06, 0.015, 0xd9b469).mesh("plain");
  pendulum.position.y = -0.02;
  clock.add(pendulum);
  add(clock, 3.0, 1.95, -2.82);

  const map = document.createElement("canvas");
  map.width = 64;
  map.height = 44;
  const mg = map.getContext("2d")!;
  for (let y = 0; y < 44; y++) for (let x = 0; x < 64; x++) {
    const a = Math.atan2(y - 22, x - 32);
    const d = Math.hypot((x - 32) * 0.8, y - 22);
    const coast = 13 + noise3(Math.cos(a) * 2 + 3, Math.sin(a) * 2 + 3, 1, 4) * 8;
    let col = hash(x, y) > 0.5 ? "#5f7f8a" : "#5a7985";
    if (d < coast) col = hash(x, y) > 0.4 ? "#ded5bd" : "#d2c8ae";
    if (d < coast && d > coast - 1.2) col = "#8c7a5a";
    if (x % 12 === 0 || y % 11 === 0) col = d < coast ? "#b9ae92" : "#6f8f99";
    if (x < 2 || y < 2 || x > 61 || y > 41) col = "#3a281c";
    mg.fillStyle = col;
    mg.fillRect(x, y, 1, 1);
  }
  mg.fillStyle = "#a83226";
  for (const [x, y] of [[24, 14], [27, 18], [31, 21], [36, 24], [41, 30]] as const) mg.fillRect(x, y, 2, 1);
  const mapTex = new THREE.CanvasTexture(map);
  mapTex.magFilter = THREE.NearestFilter;
  mapTex.colorSpace = THREE.SRGBColorSpace;
  const mapMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.3), new THREE.MeshLambertMaterial({ map: mapTex }));
  mapMesh.rotation.y = Math.PI;
  add(mapMesh, -0.35, 1.8, 3.58);

  // --- light ---------------------------------------------------------------
  scene.add(new THREE.HemisphereLight(0x6a5a4c, 0x2a1a10, 0.85));
  const key = new THREE.SpotLight(0xffe0bc, 10, 7, 1.25, 0.6, 1.7);
  key.position.set(-0.62, 1.95, 0.25);
  key.target.position.set(-0.1, 0.5, 0.3);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.2;
  key.shadow.bias = -0.0015;
  key.shadow.normalBias = 0.02;
  scene.add(key, key.target);
  const spill = add(new THREE.PointLight(0xffdab2, 1.1, 5, 1.8), -0.35, 1.2, 0.18);
  add(new THREE.PointLight(0xffe2b8, 3.0, 5.5, 1.6), -0.4, 2.0, -2.0);
  add(new THREE.PointLight(0xffe2b8, 2.0, 5, 1.6), -2.75, 1.7, 0.4);
  const moon = new THREE.DirectionalLight(0x5f8ad8, 0.5);
  moon.position.set(6, 3, 1);
  scene.add(moon);

  const motes = new Dust(90, [0, 1.6, 0.2], [4, 2.2, 3], 0.007, 0xffd9a8, 1.1);
  scene.add(motes.cubes.mesh);

  // --- cast ----------------------------------------------------------------
  const zhang = new Actor("zhang", coat(), 1.8, "章北海");
  const collector = new Actor("collector", waistcoat(), 1.7, "收藏者");
  scene.add(zhang.root, collector.root);

  return {
    scene, zhang, collector, backing, steam: steam.mesh, cup, cup2, glass, specimen, irons, door, radio, lamp, key, spill, bulb, beam, strip, pot, shelfY,
    /** World slots of the three irons on the shelf. */
    slot: (i: number): [number, number, number] => [1.8 - 0.36 + i * 0.36, shelfY + 0.115, -2.62],
    ambient(T: number) {
      motes.update(T);
      pendulum.rotation.z = Math.sin(T * Math.PI) * 0.22;
      hands[0]!.rotation.z = -1.9 - T * 0.0008;
      hands[1]!.rotation.z = -0.6 - T * 0.009;
      steam.begin();
      const c = cup.getWorldPosition(new THREE.Vector3());
      for (let i = 0; i < 14; i++) {
        const l = (T * 0.32 + i / 14) % 1;
        steam.add(c.x + Math.sin(l * 6 + i) * 0.018, c.y + 0.05 + l * 0.26, c.z + Math.cos(l * 5 + i * 2) * 0.014, 0.008 + l * 0.02 * (1 - l), 0xffffff, 1, i, T * 0.4 + i);
      }
      steam.end();
    },
  };
}

/** The lane outside, under a sky that already has a road to orbit in it. */
export function hutongSet() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1122);
  scene.fog = new THREE.Fog(0x0d1526, 10, 46);
  const walls = new Blocks();
  walls.box(-2.6, 1.5, 0, 0.8, 3.0, 40, 0x7f838a, { ao: 0.35 });
  walls.box(2.6, 1.5, 9.4, 0.8, 3.0, 21, 0x7f838a, { ao: 0.35 });
  walls.box(2.6, 1.5, -12.4, 0.8, 3.0, 17, 0x7f838a, { ao: 0.35 });
  walls.box(2.5, 1.6, -1.35, 0.95, 3.2, 0.55, 0x8b8f96).box(2.5, 1.6, -3.65, 0.95, 3.2, 0.55, 0x8b8f96);
  walls.box(2.7, 3.0, -2.5, 0.95, 0.6, 2.0, 0x8b8f96);
  scene.add(walls.mesh("brick"));
  const roof = new Blocks();
  const r = rng(9);
  for (const side of [-1, 1]) {
    for (let z = -20; z < 20; z += 0.32) {
      if (side === 1 && z < -1.0 && z > -4.0) continue;
      const g = 0x33373f + (r() > 0.5 ? 0x050505 : 0);
      roof.box(side * 2.45, 3.08, z, 1.3, 0.1, 0.26, g).box(side * 2.6, 3.2, z, 0.9, 0.12, 0.3, g).box(side * 2.72, 3.33, z, 0.5, 0.12, 0.26, g);
      if (r() > 0.35) roof.box(side * (2.55 + r() * 0.3), 3.42, z, 0.5 + r() * 0.4, 0.05, 0.3, 0xb9c6dc);
    }
  }
  for (let z = -4.1; z < -0.9; z += 0.3) roof.box(2.35, 3.42, z, 1.7, 0.1, 0.24, 0x30343c).box(2.5, 3.56, z, 1.2, 0.12, 0.28, 0x30343c).box(2.62, 3.72, z, 0.7, 0.14, 0.24, 0x3a3e47).box(2.6, 3.82, z, 0.75, 0.05, 0.28, 0xb9c6dc);
  // paving with old snow along the wall feet
  const ground = new Blocks();
  ground.box(0, -0.05, 0, 6, 0.1, 40, 0x565b64);
  const snow = new Blocks();
  for (let z = -20; z < 20; z += 0.25) for (const s of [-1, 1]) {
    const w = 0.25 + noise3(z * 0.6, s * 4, 0) * 0.7;
    if (s === 1 && z < -1.3 && z > -3.7) continue;
    snow.box(s * (2.2 - w / 2), 0.03, z, w, 0.06 + r() * 0.05, 0.25, 0xa9b8d2);
  }
  // bare tree over the wall
  const tree = new Blocks();
  tree.box(-3.4, 2.6, -6, 0.3, 5.2, 0.3, 0x2a221e);
  const branch = (x: number, y: number, z: number, dx: number, dy: number, dz: number, n: number, w: number) => {
    for (let i = 0; i < n; i++) {
      tree.box(x, y, z, w, w * 1.6, w, 0x2a221e);
      x += dx * 0.16;
      y += dy * 0.16;
      z += dz * 0.16;
      if (i > 2 && w > 0.05 && r() > 0.72) branch(x, y, z, dx + (r() - 0.5) * 1.6, dy, dz + (r() - 0.5) * 1.6, Math.floor(n * 0.6), w * 0.65);
    }
  };
  for (let i = 0; i < 6; i++) branch(-3.4, 3.4 + i * 0.35, -6, (r() - 0.35) * 1.7, 0.7 + r() * 0.5, (r() - 0.5) * 1.8, 16, 0.12);
  scene.add(roof.mesh("plain"), ground.mesh("floor"), snow.mesh("plaster"), tree.mesh("plain"));
  // gate
  const gate = new Blocks();
  gate.box(2.75, 1.3, -2.02, 0.12, 2.6, 0.72, 0x5b2f22, { turn: true });
  gate.box(2.95, 1.3, -3.3, 0.72, 2.6, 0.1, 0x5b2f22, { turn: true });
  gate.box(2.6, 0.08, -2.5, 0.7, 0.16, 1.9, 0x747a82);
  scene.add(gate.mesh("wood"));
  const inner = glow(0xffa550, 1.5, 0.05, 2.5, 1.7);
  inner.position.set(3.6, 1.35, -2.6);
  scene.add(inner);
  const lantern = glow(0xffb560, 5, 0.22, 0.26, 0.22);
  lantern.position.set(2.0, 2.7, -2.5);
  scene.add(lantern);
  const warm = new THREE.PointLight(0xff9a48, 16, 11, 1.7);
  warm.position.set(1.5, 2.4, -2.5);
  scene.add(warm);
  const moon = new THREE.DirectionalLight(0x7fa4e8, 1.5);
  moon.position.set(-5, 9, 6);
  moon.castShadow = true;
  moon.shadow.mapSize.set(1024, 1024);
  Object.assign(moon.shadow.camera, { left: -9, right: 9, top: 12, bottom: -12, near: 1, far: 30 });
  moon.shadow.bias = -0.002;
  scene.add(moon, new THREE.HemisphereLight(0x33507f, 0x1a1c24, 1.0));

  // stars and the elevator: a lit thread that never bends
  const starPos: number[] = [];
  for (let i = 0; i < 260; i++) {
    const a = r() * Math.PI * 2, y = 0.12 + r() * 0.9;
    starPos.push(Math.cos(a) * 60, y * 50, Math.sin(a) * 60);
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute("position", new THREE.Float32BufferAttribute(starPos, 3));
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xaec4ea, size: 2, sizeAttenuation: false, fog: false })));
  const thread = glow(0x9cc4ff, 1.1, 0.05, 80, 0.05);
  thread.material.fog = false;
  thread.position.set(-1.4, 40, -40);
  scene.add(thread);
  const cars = [0, 1, 2, 3].map(() => {
    const c = glow(0xeaf4ff, 5, 0.22, 0.4, 0.22);
    c.material.fog = false;
    scene.add(c);
    return c;
  });
  const flakes = new Cubes(110, new THREE.MeshBasicMaterial({ color: 0x9fb4d8, transparent: true, opacity: 0.75 }));
  scene.add(flakes.mesh);
  const seeds = Array.from({ length: 110 }, () => [r(), r(), r(), r()] as const);

  const zhang = new Actor("zhang", coat(), 1.8);
  scene.add(zhang.root);
  return {
    scene, zhang, lantern,
    ambient(T: number) {
      cars.forEach((c, i) => c.position.set(-1.4, 7 + ((T * 0.42 + i * 9) % 34), -40));
      flakes.begin();
      for (const [a, b, c, d] of seeds) {
        const y = 5.4 - ((T * (0.35 + d * 0.3) + b * 5.4) % 5.4);
        flakes.add((a - 0.5) * 6 + Math.sin(T * 0.8 + c * 9) * 0.2, y, (c - 0.6) * 16, 0.018 + d * 0.022, 0xffffff, 1, T + a * 6, T * 0.7);
      }
      flakes.end();
    },
  };
}
