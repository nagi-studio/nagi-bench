import * as THREE from "three";
import { buildVoxelGeometry } from "@agentbench/voxel-kit";
import { Actor } from "../cast/actor";
import { suit, workshirt } from "../cast/skins";
import { copperHead, ironMaterial, pistol, pliers, portrait, propellant, slug, stone } from "../cast/props";
import { Blocks, Cubes, Dust, glow, hash, noise3, rng, shaft, voxel } from "../engine/blocks";

/** After hours in the model shop: one lit machine in a hall of sleeping ones. */
export function workshopSet() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030607);
  scene.fog = new THREE.Fog(0x04090a, 6, 22);
  scene.add(new Blocks().box(0, -0.05, -3, 16, 0.1, 22, 0x4c5a56).mesh("floor"));
  scene.add(new Blocks().box(0, 2.4, -9, 16, 4.8, 0.2, 0x4f5e5b).box(-6, 2.4, -3, 0.2, 4.8, 22, 0x4f5e5b).mesh("concrete"));

  const lathe = new THREE.Group();
  const body = new Blocks();
  const W = 0xc3ccc8, G = 0x2f6f73, K = 0x23292b;
  body.box(0, 0.45, 0, 3.4, 0.9, 1.3, W).box(0, 0.08, 0.02, 3.44, 0.16, 1.34, K);
  body.box(0, 0.8, 0.66, 3.4, 0.07, 0.02, G);
  body.box(-1.45, 1.45, 0, 0.5, 1.1, 1.3, W).box(1.45, 1.45, 0, 0.5, 1.1, 1.3, W);
  body.box(0, 1.92, -0.06, 2.4, 0.2, 1.18, W).box(0, 1.45, -0.6, 2.4, 1.1, 0.1, 0x59635f);
  body.box(0, 0.93, 0, 2.4, 0.06, 1.2, K);
  body.box(1.45, 1.5, 0.67, 0.4, 0.62, 0.04, K);
  lathe.add(body.mesh("panel"));
  const screen = glow(0x57d0b8, 1.3, 0.3, 0.2, 0.02);
  screen.position.set(1.45, 1.62, 0.7);
  lathe.add(screen);
  const keys = new Blocks();
  for (let i = 0; i < 12; i++) keys.box(1.33 + (i % 4) * 0.08, 1.4 - Math.floor(i / 4) * 0.07, 0.7, 0.05, 0.04, 0.02, i === 3 ? 0xc0452f : 0x9aa6a2);
  lathe.add(keys.mesh("plain"));

  // spindle and chuck; axis along X
  const spindle = new THREE.Group();
  const chuck = buildVoxelGeometry({
    size: [10, 26, 26],
    at(x, y, z) {
      const dy = y - 12.5, dz = z - 12.5, d = Math.hypot(dy, dz);
      const jaw = (Math.abs(dy) < 2.6 && dz > -11) || (Math.abs(dy - dz * 1.7) < 5 && dy < 0 && dz < 0);
      if (x < 6) return d < 12.6 ? (d > 11.4 ? 0x5c666c : hash(x, y, z) > 0.5 ? 0x88949b : 0x7d898f) : null;
      return jaw && d < 11 && d > 5.4 ? 0x4b545a : null;
    },
  }, { voxel: 0.028 });
  const steel = voxel();
  const chuckMesh = new THREE.Mesh(chuck, steel);
  spindle.add(chuckMesh);
  const work = new THREE.Mesh(stone("iron", 11, 0.021, 7), ironMaterial());
  work.position.x = 0.32;
  spindle.add(work);
  const core = new THREE.Mesh(slug(0.021, 9, 34).rotateZ(Math.PI / 2), ironMaterial());
  core.position.x = 0.42;
  spindle.add(core);
  spindle.position.set(-0.98, 1.42, 0);
  lathe.add(spindle);

  // tool post
  const tool = new THREE.Group();
  tool.add(new Blocks().box(0.02, 0, 0.36, 0.26, 0.26, 0.34, 0x5a656a).box(-0.02, 0.02, 0.14, 0.08, 0.07, 0.2, 0x8b969c).box(-0.04, 0.02, 0.03, 0.05, 0.05, 0.05, 0xd6b13e).mesh("panel"));
  tool.position.set(-0.4, 1.42, 0.16);
  lathe.add(tool);
  lathe.traverse((o) => {
    if (o instanceof THREE.Mesh) o.castShadow = o.receiveShadow = true;
  });
  screen.castShadow = false;
  scene.add(lathe);

  // sleeping machines under sheets
  const sheets = new Blocks();
  const r = rng(4);
  for (const [x, z] of [[-3.6, -3.2], [0.2, -4.4], [3.9, -3.4], [-2.8, -7], [2.4, -7.4]] as const) {
    const h = 1.3 + r() * 0.5;
    sheets.box(x, h / 2, z, 2.6, h, 1.4, 0x5f6f6d, { ao: 0.4 }).box(x + 0.3, h + 0.15, z, 1.4, 0.3, 1.0, 0x647573);
  }
  scene.add(sheets.mesh("cloth"));

  // overhead tube
  const tube = glow(0xd4fff2, 5, 2.2, 0.05, 0.12);
  tube.position.set(0, 3.0, 0.7);
  scene.add(tube);
  scene.add(new Blocks().box(0, 3.06, 0.7, 2.4, 0.08, 0.26, 0x59635f).box(-0.9, 3.9, 0.7, 0.02, 1.6, 0.02, 0x222222).box(0.9, 3.9, 0.7, 0.02, 1.6, 0.02, 0x222222).mesh("plain", { cast: false }));
  const top = new THREE.SpotLight(0xc4fff0, 26, 10, 1.15, 0.7, 1.5);
  top.position.set(0.1, 3.1, 1.1);
  top.target.position.set(0, 0.6, 0.4);
  top.castShadow = true;
  top.shadow.mapSize.set(1024, 1024);
  top.shadow.bias = -0.002;
  top.shadow.normalBias = 0.02;
  scene.add(top, top.target, new THREE.HemisphereLight(0x3d5a58, 0x101614, 0.9));
  const inside = new THREE.PointLight(0xbfe9e2, 1.6, 3, 1.6);
  inside.position.set(0.1, 1.78, 0.4);
  scene.add(inside);
  const spark = new THREE.PointLight(0xff8a2c, 0, 4.5, 1.6);
  spark.position.set(-0.35, 1.45, 0.35);
  scene.add(spark);
  const sparks = new Cubes(260, new THREE.MeshBasicMaterial());
  scene.add(sparks.mesh);

  const zhang = new Actor("zhang", workshirt(true), 1.8);
  scene.add(zhang.root);
  return {
    scene, zhang, spindle, work, core, tool, spark, screen, tube, top, inside,
    /** Sparks thrown from the tool tip; `heat` scales how hard it is cutting. */
    cut(T: number, heat: number, ox: number, oy: number, oz: number) {
      sparks.begin();
      if (heat > 0) {
        const rate = 210, life = 0.85;
        const last = Math.floor(T * rate);
        for (let i = 0; i < rate * life; i++) {
          const id = last - i;
          const age = T - id / rate;
          if (age < 0 || age > life) continue;
          const a = hash(id, 1), b = hash(id, 2), c = hash(id, 3), d = hash(id, 4);
          if (d > heat) continue;
          const vx = (a - 0.35) * 2.2, vy = 0.6 + b * 2.4, vz = 0.9 + c * 2.4;
          const k = 1 - age / life;
          const y = oy + vy * age - 4.4 * age * age;
          if (y < 0.96 && age > 0.1 && Math.abs(ox + vx * age) < 1.2 && oz + vz * age < 0.6) continue;
          sparks.add(ox + vx * age, y, oz + vz * age, 0.007 + 0.011 * k, k > 0.75 ? 0xffd98a : k > 0.35 ? 0xff9a30 : 0xd2481a, 1.0 + 3.2 * k * k, id, age * 9);
        }
      }
      sparks.end();
      spark.intensity = heat * (1.7 + Math.sin(T * 47) * 0.5 + Math.sin(T * 83) * 0.5);
    },
  };
}

/** Table-top world at ten times scale, for the hand-work. */
function bench(scene: THREE.Scene, color: number, tileName: "wood" | "panel" | "concrete" | "cloth"): void {
  scene.add(new Blocks().box(0, -0.25, 0, 30, 0.5, 20, color, { uv: 0.5 }).mesh(tileName, { cast: false }));
}

/** Six by six, seen from above: the film's first count. */
export function traySet() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020404);
  bench(scene, 0x4b5652, "panel");
  const tray = new Blocks();
  tray.box(0, 0.05, 0, 7.4, 0.1, 7.4, 0x18211f);
  for (const s of [-1, 1]) tray.box(s * 3.75, 0.25, 0, 0.12, 0.5, 7.6, 0x7f8c88).box(0, 0.25, s * 3.75, 7.6, 0.5, 0.12, 0x7f8c88);
  scene.add(tray.mesh("cloth"));
  const geos = [1, 2, 3, 4].map((s) => slug(0.075, s, 11).rotateX(Math.PI / 2));
  const mat = ironMaterial();
  const pieces = Array.from({ length: 36 }, (_, i) => {
    const m = new THREE.Mesh(geos[i % 4]!, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
    return m;
  });
  const chipSeeds = rng(77);
  const chips = new Cubes(300, new THREE.MeshLambertMaterial());
  chips.mesh.castShadow = true;
  scene.add(chips.mesh);
  const seeds = Array.from({ length: 300 }, () => [chipSeeds(), chipSeeds(), chipSeeds(), chipSeeds()] as const);
  const brush = new THREE.Group();
  const bb = new Blocks().box(0, 1.5, 0, 2.6, 0.5, 0.7, 0x7a5230).box(0, 1.9, 0, 0.7, 0.8, 0.5, 0x7a5230);
  for (let i = 0; i < 12; i++) bb.box(-1.15 + i * 0.21, 0.72, (i % 2) * 0.16 - 0.08, 0.13, 1.2, 0.42, i % 2 ? 0x2b2521 : 0x3d342d);
  brush.add(bb.mesh("wood"));
  scene.add(brush);
  const envelope = new Blocks().box(7.2, 0.06, 0, 4.2, 0.12, 5.6, 0xb79f6c).box(6.2, 0.16, 0, 2.2, 0.06, 5.6, 0xc9b27e).mesh("cloth");
  scene.add(envelope);
  const key = new THREE.SpotLight(0xe4fff8, 460, 40, 0.6, 0.6, 1.8);
  key.position.set(-6, 13, -7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.002;
  key.shadow.normalBias = 0.04;
  scene.add(key, key.target, new THREE.HemisphereLight(0x6f8f8a, 0x0a0f0e, 0.55));
  const rim = new THREE.PointLight(0xffa658, 90, 30, 1.8);
  rim.position.set(9, 4, 6);
  scene.add(rim);
  return {
    scene, pieces, brush, envelope,
    slot: (i: number): [number, number, number] => [-2.75 + (i % 6) * 1.1, 0.4, -2.75 + Math.floor(i / 6) * 1.1 * 1.0],
    /** Chips swept to the right as p goes 0..1. */
    sweep(p: number, visible: boolean) {
      chips.begin();
      if (visible) {
        const front = -9 + p * 15;
        seeds.forEach(([a, b, c, d], i) => {
          const x0 = -7 + a * 9;
          const x = Math.max(x0, front + 0.8 + b * 1.4 + noise3(i, p * 6, 0) * 0.3);
          chips.add(Math.min(x, 7.5 + b), 0.08 + (x > x0 ? c * 0.5 : 0.02), (c - 0.5) * 5 * (x > x0 ? 0.8 : 1), 0.08 + d * 0.13, d > 0.7 ? 0xc4ccd2 : d > 0.3 ? 0x5d646c : 0x3a332f, 1, a * 9 + (x > x0 ? p * 8 : 0), b * 9);
        });
      }
      chips.end();
    },
  };
}

/** Pulling the copper, seating the stone. */
export function loadingSet() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030202);
  bench(scene, 0x5b4636, "wood");
  const row = (n: number, make: (i: number) => THREE.Object3D) => Array.from({ length: n }, (_, i) => {
    const o = make(i);
    scene.add(o);
    return o;
  });
  const V = 0.13;
  const prop = propellant(V), cop = copperHead(V);
  const slugs = [1, 2, 3, 4].map((s) => slug(V, s, 12));
  const pm = voxel(), cm = voxel(), im = ironMaterial();
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material) => {
    const o = new THREE.Mesh(g, m);
    o.castShadow = o.receiveShadow = true;
    return o;
  };
  const bodies = row(12, () => mesh(prop, pm));
  const heads = row(12, () => mesh(cop, cm));
  const irons = row(12, (i) => mesh(slugs[i % 4]!, im));
  const plier = mesh(pliers(0.13), voxel());
  scene.add(plier);
  const discard = new Blocks().box(-7.6, 0.5, -1.4, 3.4, 1.0, 3.4, 0x4c4038).mesh("panel");
  scene.add(discard);
  const pile = new Cubes(1, new THREE.MeshBasicMaterial());
  scene.add(pile.mesh);
  const key = new THREE.SpotLight(0xffdcb4, 560, 40, 0.62, 0.5, 1.8);
  key.position.set(5, 12, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.002;
  key.shadow.normalBias = 0.04;
  scene.add(key, key.target, new THREE.HemisphereLight(0x5a4a3c, 0x0c0806, 0.45));
  const rim = new THREE.PointLight(0x7fa0d0, 70, 30, 1.8);
  rim.position.set(-8, 5, -8);
  scene.add(rim);
  return { scene, bodies, heads, irons, plier, key, unit: V };
}

/** The room under the ground, where the film shows what the stones are for. */
export function basementSet() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020202);
  scene.add(
    new Blocks()
      .box(0, -0.05, 0, 3.6, 0.1, 6.4, 0x6f6b66).box(0, 2.55, 0, 3.6, 0.1, 6.4, 0x4f4c49)
      .box(-1.85, 1.25, 0, 0.1, 2.5, 6.4, 0x77736d).box(1.85, 1.25, 0, 0.1, 2.5, 6.4, 0x77736d)
      .box(0, 1.25, -3.2, 3.6, 2.5, 0.1, 0x77736d).box(0, 1.25, 3.2, 3.6, 2.5, 0.1, 0x77736d)
      .mesh("concrete"),
  );
  const bits = new Blocks();
  bits.box(-1.6, 2.3, 0, 0.09, 0.09, 6.2, 0x4a3a30).box(-1.45, 2.36, 0, 0.05, 0.05, 6.2, 0x3a4040);
  bits.box(1.55, 0.35, -1.9, 0.5, 0.7, 0.9, 0x5a4632).box(1.5, 0.95, -1.8, 0.4, 0.5, 0.6, 0x4f3d2c);
  bits.box(0, 0.4, -2.75, 0.8, 0.8, 0.6, 0x6b5338).box(0, 0.4, -2.44, 0.84, 0.06, 0.03, 0x3f3021).box(0, 0.68, -2.44, 0.84, 0.06, 0.03, 0x3f3021);
  bits.box(-0.95, 0.74, 1.15, 0.75, 0.06, 1.2, 0x6a4c33);
  for (const x of [-1.26, -0.64]) for (const z of [0.62, 1.68]) bits.box(x, 0.36, z, 0.06, 0.72, 0.06, 0x3c2a1e);
  scene.add(bits.mesh("wood"));

  // swinging bulb
  const swing = new THREE.Group();
  swing.position.set(0, 2.5, 0.2);
  swing.add(new Blocks().box(0, -0.25, 0, 0.015, 0.5, 0.015, 0x151515).box(0, -0.52, 0, 0.05, 0.08, 0.05, 0x2a2a2a).mesh("plain", { cast: false }));
  const bulb = glow(0xffca86, 10, 0.07, 0.09, 0.07);
  bulb.position.y = -0.6;
  swing.add(bulb);
  const key = new THREE.PointLight(0xffd3a2, 8, 9, 1.6);
  key.position.y = -0.62;
  key.castShadow = true;
  key.shadow.mapSize.set(512, 512);
  key.shadow.bias = -0.004;
  key.shadow.normalBias = 0.03;
  swing.add(key);
  scene.add(swing, new THREE.HemisphereLight(0x4a4038, 0x14100d, 0.55));
  const flash = new THREE.PointLight(0xffd9a0, 0, 12, 1.2);
  flash.position.set(0.1, 1.45, 0.4);
  scene.add(flash);

  // the bundle: spacesuit cloth, orange band included
  const bundle = new THREE.Group();
  const cloth = new Blocks();
  cloth.box(0, 0.3, 0, 0.62, 0.6, 0.36, 0xe4e6ea).box(0, 0.62, 0, 0.5, 0.08, 0.3, 0xd4d7dd).box(0, 0.3, 0.002, 0.64, 0.12, 0.37, 0xe0762c);
  cloth.box(-0.18, 0.3, 0.003, 0.03, 0.62, 0.37, 0x8b8272).box(0.2, 0.3, 0.003, 0.03, 0.62, 0.37, 0x8b8272);
  bundle.add(cloth.mesh("cloth"));
  const holes = [[-0.08, 0.42], [0.09, 0.24], [0.03, 0.47], [-0.1, 0.16]].map(([x, y]) => {
    const h = new Blocks().box(x!, y!, 0.188, 0.035, 0.035, 0.012, 0x120d0b).box(x! + 0.03, y! + 0.012, 0.187, 0.02, 0.02, 0.008, 0x4c4238).box(x! - 0.028, y! - 0.014, 0.187, 0.016, 0.02, 0.008, 0x4c4238).mesh("plain", { cast: false });
    bundle.add(h);
    return h;
  });
  bundle.position.set(0, 0.8, -2.72);
  scene.add(bundle);

  const smoke = new Cubes(120, new THREE.MeshBasicMaterial({ color: 0x9a9088, transparent: true, opacity: 0.09, depthWrite: false }));
  scene.add(smoke.mesh);
  const burst = new Cubes(80, new THREE.MeshBasicMaterial());
  scene.add(burst.mesh);
  const dust = new Dust(70, [0, 1.4, -0.2], [3, 2, 5], 0.007, 0xffcf9c, 0.9);
  scene.add(dust.cubes.mesh);
  const cone = shaft(0.05, 1.3, 2.0, 0xffb469, 0.05);
  cone.position.y = -0.6;
  swing.add(cone);

  const zhang = new Actor("zhang", workshirt(false), 1.8);
  scene.add(zhang.root);
  const gun = pistol();
  gun.scope.visible = false;
  zhang.fig.anchors.handR.add(gun.root);

  return {
    scene, zhang, gun, bundle, holes, flash, key, bulb,
    ambient(T: number, shake: number) {
      swing.rotation.z = Math.sin(T * 1.7) * (0.02 + shake * 0.09);
      swing.rotation.x = Math.cos(T * 1.3) * (0.015 + shake * 0.06);
      dust.update(T);
    },
    /** Muzzle burst and hanging smoke from the list of shot times. */
    shots(T: number, times: number[], muzzle: THREE.Vector3) {
      burst.begin();
      smoke.begin();
      let light = 0;
      times.forEach((s, k) => {
        const a = T - s;
        if (a < 0) return;
        if (a < 0.09) {
          light = 14 * (1 - a / 0.09);
          for (let i = 0; i < 16; i++) {
            const d = hash(i, k) * 0.55 * (0.3 + a * 12);
            burst.add(muzzle.x + (hash(i, k, 1) - 0.5) * 0.3 * d * 2, muzzle.y + (hash(i, k, 2) - 0.5) * 0.3 * d * 2, muzzle.z - d, 0.05 * (1 - a * 7) + 0.01, i % 3 ? 0xffb347 : 0xfff0c0, 4.5, i, i);
          }
        }
        if (a < 9) for (let i = 0; i < 24; i++) {
          const l = 0.5 + hash(i, k, 5) * 0.5;
          const g = 1 - Math.exp(-a * 1.6);
          smoke.add(muzzle.x + (hash(i, k, 6) - 0.5) * 1.3 * g + Math.sin(a * 0.7 + i) * 0.05, muzzle.y + (hash(i, k, 7) - 0.4) * 0.5 * g + a * 0.03, muzzle.z - g * (0.2 + hash(i, k, 8) * 1.5), (0.06 + 0.18 * g) * l * (1 - a / 9), 0xffffff, 1, i + a * 0.2, i * 2);
        }
      });
      flash.intensity = light;
      flash.position.copy(muzzle);
      burst.end();
      smoke.end();
      return light;
    },
  };
}

/** What the test proves: suit cloth, foam, tubing, meat, and gravel. */
export function autopsySet() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030202);
  bench(scene, 0x4a3a2e, "wood");
  const cloth = new Blocks();
  cloth.box(0, 0.12, 0, 13, 0.24, 9.4, 0xdfe2e7).box(0, 0.13, 2.9, 13.02, 0.25, 1.3, 0xe0762c);
  scene.add(cloth.mesh("cloth"));
  const foam = new Blocks();
  foam.box(0, 0.45, -0.4, 11, 0.42, 7.4, 0xc8b06e, { uv: 2 });
  for (let i = 0; i < 5; i++) foam.box(0, 0.72, -3.4 + i * 1.5, 11, 0.16, 0.2, 0x5f8fa8);
  scene.add(foam.mesh("concrete"));
  const beef = new THREE.Mesh(buildVoxelGeometry({
    size: [54, 16, 36],
    at(x, y, z) {
      const dx = (x - 26.5) / 26, dz = (z - 17.5) / 17, dy = y / 15;
      const edge = Math.pow(Math.abs(dx), 3.2) + Math.pow(Math.abs(dz), 3.2) + Math.pow(dy, 4) * 0.6;
      if (edge > 0.86 + noise3(x / 6, y / 4, z / 6) * 0.25) return null;
      for (const [hx, hz] of HOLES) if (Math.hypot(x - hx, z - hz) < 2.7 && y > 5) return null;
      const fat = noise3(x / 9, y / 3, z / 2.6, 3);
      if (fat > 0.66) return hash(x, y, z) > 0.5 ? 0xe6c9b4 : 0xd9b39c;
      const n = noise3(x / 3, y / 3, z / 3, 8);
      return new THREE.Color(0x6e1216).lerp(new THREE.Color(0xa82a26), n * 0.9 + hash(x, y, z) * 0.1).getHex();
    },
  }, { voxel: 0.16 }), voxel());
  beef.position.set(-0.4, 1.9, -0.5);
  beef.castShadow = beef.receiveShadow = true;
  scene.add(beef);
  const key = new THREE.SpotLight(0xffdcb8, 400, 40, 0.66, 0.5, 1.8);
  key.position.set(-6, 13, 3);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.002;
  key.shadow.normalBias = 0.05;
  scene.add(key, key.target, new THREE.HemisphereLight(0x5a4a3c, 0x0c0806, 0.45));
  const rim = new THREE.PointLight(0x86a4cc, 80, 30, 1.8);
  rim.position.set(9, 6, -7);
  scene.add(rim);

  // open palm: the figure's own block hand, huge under the loupe
  const palm = new THREE.Group();
  palm.add(new Blocks().box(0, 0, 0, 5.2, 1.5, 7.2, 0xc79a74).box(0, 0.05, -5.4, 5.24, 1.62, 3.6, 0x5a6250).box(-3.0, 0.1, 0.6, 0.9, 1.0, 2.2, 0xc79a74)
    .box(-1.3, 0.77, 0.6, 0.1, 0.02, 5.4, 0xa87c5a).box(0, 0.77, 0.9, 0.1, 0.02, 4.9, 0xa87c5a).box(1.3, 0.77, 0.6, 0.1, 0.02, 5.4, 0xa87c5a).mesh("plaster"));
  scene.add(palm);
  const shard = new Cubes(220, new THREE.MeshLambertMaterial());
  shard.mesh.castShadow = true;
  scene.add(shard.mesh);
  const r = rng(31);
  const seeds = Array.from({ length: 220 }, () => [r(), r(), r(), r(), r()] as const);
  return {
    scene, beef, palm, cloth,
    /** p 0: four intact slugs; p 1: a heap of ordinary gravel. */
    crumble(origin: THREE.Vector3, p: number) {
      shard.begin();
      seeds.forEach(([a, b, c, d, e], i) => {
        const s = i % 4;
        const ix = (s - 1.5) * 0.95 + (a - 0.5) * 0.6, iy = 0.95 + (b - 0.5) * 0.6, iz = (c - 0.5) * 1.7;
        const ang = d * 6.28, rad = Math.sqrt(e) * 1.75;
        const px = Math.cos(ang) * rad, pz = Math.sin(ang) * rad * 1.1;
        const py = 0.86 + (1 - rad / 1.8) * 0.75 * b;
        const k = Math.min(1, Math.max(0, p * 1.7 - a * 0.7));
        const hop = Math.sin(k * Math.PI) * 0.12;
        shard.add(origin.x + ix + (px - ix) * k, origin.y + iy + (py - iy) * k + hop, origin.z + iz + (pz - iz) * k, 0.17 + d * 0.16, i % 7 === 0 ? 0xb9c1c8 : i % 3 ? 0x43484f : 0x5c4c40, 1, a * 6 * k, b * 6 * k);
      });
      shard.end();
    },
  };
}
const HOLES: Array<[number, number]> = [[20, 12], [31, 22], [24, 25], [37, 14]];

/** His berth at Base One: an alibi with a green light, and a photograph. */
export function cabinSet() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020305);
  const s = new Blocks();
  s.box(0, 1.2, -1.3, 3.2, 2.6, 0.1, 0xb5bcc6).box(-1.6, 1.2, 0, 0.1, 2.6, 2.8, 0xa6aeb9).box(0, -0.1, 0, 3.2, 0.1, 2.8, 0x7d8590).box(0, 2.5, 0, 3.2, 0.1, 2.8, 0x8a929d);
  s.box(1.6, 0.35, 0, 0.1, 0.9, 2.8, 0xa6aeb9).box(1.6, 2.2, 0, 0.1, 0.6, 2.8, 0xa6aeb9).box(1.6, 1.35, -1.0, 0.1, 1.2, 0.8, 0xa6aeb9).box(1.6, 1.35, 1.0, 0.1, 1.2, 0.8, 0xa6aeb9);
  s.box(-0.2, 1.0, -1.08, 1.5, 0.06, 0.36, 0x8a929d).box(-0.2, 0.55, -1.12, 1.5, 0.8, 0.26, 0x99a1ac);
  scene.add(s.mesh("panel"));
  const straps = new Blocks();
  straps.box(-1.2, 1.35, -1.12, 0.6, 1.9, 0.22, 0x46566b).box(-1.2, 1.0, -1.0, 0.64, 0.06, 0.06, 0x2c333d).box(-1.2, 1.7, -1.0, 0.64, 0.06, 0.06, 0x2c333d);
  scene.add(straps.mesh("cloth"));
  const frame = new Blocks().box(0, 0, 0, 0.44, 0.52, 0.04, 0x4a3324).mesh("wood");
  frame.position.set(-0.32, 1.4, -1.2);
  scene.add(frame);
  const photo = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.432), new THREE.MeshLambertMaterial({ map: portrait() }));
  photo.position.set(-0.32, 1.4, -1.178);
  scene.add(photo);

  const unit = new THREE.Group();
  unit.add(new Blocks().box(0, 0, 0, 0.2, 0.13, 0.07, 0x2c333d).box(0, 0, 0.035, 0.17, 0.1, 0.01, 0x59616f).box(-0.07, 0.1, 0, 0.014, 0.1, 0.014, 0x8d96a5).box(0.03, -0.025, 0.043, 0.08, 0.02, 0.006, 0xe0762c).mesh("plain"));
  const led = glow(0x39ff8a, 6, 0.028, 0.028, 0.012);
  led.position.set(0.055, 0.025, 0.044);
  unit.add(led);
  scene.add(unit);
  const ledLight = new THREE.PointLight(0x39ff8a, 0.3, 1.6, 1.8);
  scene.add(ledLight);
  const window = glow(0x3f7fd0, 1.2, 0.02, 1.2, 1.2);
  window.position.set(1.72, 1.35, 0);
  scene.add(window);
  const earth = new THREE.SpotLight(0x8fbcff, 13, 8, 0.8, 0.6, 1.4);
  earth.position.set(2.6, 1.8, 0.7);
  earth.target.position.set(-0.6, 1.2, -1);
  earth.castShadow = true;
  earth.shadow.mapSize.set(512, 512);
  earth.shadow.bias = -0.003;
  scene.add(earth, earth.target, new THREE.HemisphereLight(0x54657c, 0x0e1116, 0.6));
  const lampLight = new THREE.PointLight(0xffc68c, 1.0, 2.4, 1.7);
  lampLight.position.set(-0.1, 1.95, -0.85);
  scene.add(lampLight);

  const zhang = new Actor("zhang", suit({ shell: "#c9cfd6", shade: "#98a1ad", stripe: "#3d6db0", visor: "clear" }), 1.8, "");
  scene.add(zhang.root);
  return { scene, zhang, unit, led, ledLight };
}
