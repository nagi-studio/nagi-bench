import * as THREE from "three";
import { voxelMaterial, voxelModel } from "@agentbench/voxel-kit";
import { V, box, canvasTex, glow, noise3, rnd, std, unit, vox, Burst } from "./util";
import { Actor } from "./cast";

const spot = (g: THREE.Object3D, color: number, k: number, from: number[], to: number[], angle = 0.7, pen = 0.6) => {
  const s = new THREE.SpotLight(color, k, 0, angle, pen, 1.6);
  s.position.set(from[0], from[1], from[2]);
  s.target.position.set(to[0], to[1], to[2]);
  s.castShadow = true;
  s.shadow.mapSize.set(1024, 1024);
  s.shadow.bias = -0.0008;
  s.shadow.normalBias = 0.02;
  s.shadow.camera.near = 0.2;
  s.shadow.camera.far = 14;
  g.add(s, s.target);
  return s;
};
const point = (g: THREE.Object3D, color: number, k: number, p: number[], d = 8) => {
  const l = new THREE.PointLight(color, k, d, 1.7);
  l.position.set(p[0], p[1], p[2]);
  g.add(l);
  return l;
};
/** 光穿过孔：一束细长的发光体。 */
const beam = (g: THREE.Object3D, color: number, opacity: number) => {
  const m = new THREE.Mesh(unit, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  g.add(m);
  return m;
};

type Kind = "none" | "stone" | "iron" | "rivet";
/** 航天服外层布料 64×64 像素贴图。hole 决定被什么打穿。glowMap 为孔中透出的光。 */
export function clothTex(kind: Kind) {
  const hit = (x: number, y: number) => {
    const dx = x - 31.5, dy = y - 31.5, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
    if (kind === "rivet") return d < 5.2 ? 2 : d < 6.4 ? 1 : 0;
    if (kind === "iron") { const r = 4 + 12 * Math.pow(Math.abs(Math.cos(a * 2.5 + 0.5)), 7) + rnd(Math.floor(a * 5)) * 2; return d < r ? 2 : d < r + 2 ? 1 : 0; }
    if (kind === "stone") {
      let v = 0;
      for (let i = 0; i < 15; i++) {
        const q = rnd(i) * 6.28, R = 2 + rnd(i + 7) * 20, r = 0.8 + rnd(i + 3) * 3 * (1 - R / 30);
        const e = Math.hypot(dx - Math.cos(q) * R, dy - Math.sin(q) * R) + (rnd(x * 7 + y * 13) - 0.5) * 1.6;
        v = Math.max(v, e < r ? 2 : e < r + 1.4 ? 1 : 0);
      }
      return v;
    }
    return 0;
  };
  const cloth = canvasTex(64, 64, (c) => {
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const h = hit(x, y), w = ((x + y) % 2 ? 10 : 0) + (x % 8 === 0 || y % 8 === 0 ? -16 : 0) + rnd(x * 3 + y * 71) * 12;
      const v = 196 + w - (kind !== "none" ? Math.max(0, 26 - Math.hypot(x - 31.5, y - 31.5)) * 1.6 : 0);
      c.fillStyle = h === 2 ? "#050505" : h === 1 ? "#3a2a1e" : `rgb(${v},${v - 5},${v - 17})`;
      c.fillRect(x, y, 1, 1);
    }
    c.fillStyle = "#4f9a6a"; c.fillRect(0, 54, 64, 4);
  });
  const light = canvasTex(64, 64, (c) => {
    c.fillStyle = "#000"; c.fillRect(0, 0, 64, 64); c.fillStyle = "#fff";
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (hit(x, y) === 2) c.fillRect(x, y, 1, 1);
  });
  return { cloth, light };
}
const clothMat = (k: Kind, color = 0xffe2b4, power = 0) => {
  const t = clothTex(k);
  return new THREE.MeshStandardMaterial({ map: t.cloth, emissiveMap: t.light, emissive: color, emissiveIntensity: power, roughness: 1 });
};

// ——————————————————— 证物室 ———————————————————
export function makeArchive(scene: THREE.Scene) {
  const g = new THREE.Group();
  scene.add(g);
  vox(g, [40, 1, 36], 0.25, [0, -0.125, 0], (x, _y, z) => ((x >> 2) + (z >> 2)) % 2 ? 0x3d4446 : 0x363c3e, 0.05);
  vox(g, [40, 14, 1], 0.25, [0, 1.75, -4.1], (_x, y) => (y < 5 ? 0x2c3d3d : 0x58625f), 0.05);
  vox(g, [1, 14, 36], 0.25, [-4.9, 1.75, 0], (_x, y) => (y < 5 ? 0x2c3d3d : 0x58625f), 0.05);
  vox(g, [1, 14, 36], 0.25, [4.9, 1.75, 0], (_x, y, z) => (y < 9 && z > 14 && z < 19 ? 0x7a6d55 : y < 5 ? 0x2c3d3d : 0x58625f), 0.05);
  // 证物架：一格格编号的箱子
  const shelf = std(0x2a2e30);
  for (const x of [-3.4, -1.15, 1.15, 3.4]) {
    for (let y = 0; y < 5; y++) box(g, [2, 0.05, 0.6], [x, 0.15 + y * 0.62, -3.6], shelf);
    for (const s of [-1, 1]) box(g, [0.06, 2.9, 0.6], [x + s, 1.45, -3.6], shelf);
    for (let y = 0; y < 4; y++) for (let k = 0; k < 3; k++) {
      const r = rnd(x * 5 + y * 3 + k * 7);
      if (r < 0.16) continue;
      box(g, [0.52, 0.3 + r * 0.16, 0.44], [x - 0.62 + k * 0.62, 0.33 + y * 0.62 + r * 0.08, -3.55], std([0x7b6a4c, 0x6c5c43, 0x4b5b5b, 0x8a7a5c][Math.floor(r * 4)]));
      box(g, [0.2, 0.1, 0.01], [x - 0.62 + k * 0.62, 0.36 + y * 0.62, -3.32], std(0xcfc8b6), false);
    }
  }
  // 证物台与空的航天服
  const steel = std(0x7d8688, { metalness: 0.4, roughness: 0.45 });
  box(g, [2.7, 0.08, 1.15], [0, 0.86, 0], steel);
  for (const x of [-1.25, 1.25]) for (const z of [-0.48, 0.48]) box(g, [0.08, 0.84, 0.08], [x, 0.42, z], shelf);
  const relic = new Actor(g, "empty", "suitZhou", 1.78);
  // 灯箱：夹着从胸口剪下来的一块布
  const lb = new THREE.Group();
  lb.position.set(0.95, 0.9, 0.26);
  lb.rotation.y = -0.5;
  g.add(lb);
  box(lb, [0.62, 0.66, 0.1], [0, 0.36, -0.07], std(0x23282a));
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), clothMat("rivet", 0xffd9a0, 2.4));
  patch.position.set(0, 0.36, -0.012);
  lb.add(patch);
  const shaft = beam(lb, 0xffd9a0, 0.035);
  shaft.scale.set(0.075, 0.075, 0.9);
  shaft.position.set(0, 0.36, 0.45);
  // 吊灯
  box(g, [1.5, 0.08, 0.3], [0, 2.75, 0], std(0x23282a), false);
  box(g, [1.4, 0.03, 0.22], [0, 2.7, 0], glow(0xd9f2ea, 3), false);
  const hemi = new THREE.HemisphereLight(0x9fc4c0, 0x1a1512, 0.75);
  g.add(hemi);
  const key = spot(g, 0xdff5ee, 13, [0, 2.65, 0.1], [0, 0, 0], 1.05, 0.7);
  const warm = point(g, 0xffe0bd, 0.5, [1.0, 1.3, 0.75], 4), rim = point(g, 0xe8b27c, 9, [-3.4, 2.1, 3], 9);
  const wen = new Actor(g, "wen", "coat", 1.7, "闻溪"), hao = new Actor(g, "hao", "uniform", 1.76, "郝成钧");
  relic.g.position.set(-0.28, 1.0, 0.0);
  relic.g.rotation.set(-Math.PI / 2, Math.PI / 2, 0);
  return { g, relic, lb, patch, shaft, key, warm, rim, wen, hao };
}

// ——————————————————— 机加工车间 ———————————————————
export function makeShop(scene: THREE.Scene) {
  const g = new THREE.Group();
  scene.add(g);
  vox(g, [44, 1, 32], 0.25, [0, -0.125, 0], () => 0x2f2b28, 0.12);
  vox(g, [44, 14, 1], 0.25, [0, 1.75, -2.6], (x, y) => (y > 6 && y < 12 && (x % 12) > 2 && x > 22 ? null : y < 4 ? 0x3a4a3f : 0x4f5148), 0.06);
  for (let i = 0; i < 2; i++) box(g, [2.4, 1.5, 0.05], [1.6 + i * 3, 2.3, -2.8], glow(0x24405f, 0.7), false);
  // 工具墙
  for (let i = 0; i < 11; i++) box(g, [0.06 + rnd(i) * 0.1, 0.25 + rnd(i + 4) * 0.4, 0.05], [-3.8 + i * 0.36, 2.0 + rnd(i + 8) * 0.12, -2.44], std(i % 3 ? 0x8b9094 : 0xa9562c, { metalness: 0.3 }));
  box(g, [4.2, 0.06, 0.1], [-2.1, 2.42, -2.44], std(0x2a2622));
  // 车床
  const grn = std(0x4d6b5a, { roughness: 0.6 }), iron = std(0x8d9296, { metalness: 0.55, roughness: 0.35 }), blk = std(0x1f2224);
  box(g, [2.9, 0.62, 0.62], [0, 0.36, -0.6], grn);
  box(g, [2.7, 0.16, 0.44], [0.1, 0.78, -0.6], iron);
  box(g, [0.82, 0.62, 0.6], [-1.02, 1.12, -0.6], grn);
  box(g, [0.4, 0.4, 0.4], [1.2, 1.06, -0.6], grn);
  box(g, [0.34, 0.1, 0.1], [0.92, 1.18, -0.6], iron);
  for (let i = 0; i < 3; i++) box(g, [0.09, 0.09, 0.04], [-1.25 + i * 0.2, 1.24, -0.28], i === 1 ? glow(0xff5a36, 2) : blk, false);
  const chuck = new THREE.Group();
  chuck.position.set(-0.52, 1.18, -0.6);
  g.add(chuck);
  box(chuck, [0.2, 0.34, 0.34], [0, 0, 0], iron);
  for (let i = 0; i < 4; i++) { const j = box(chuck, [0.12, 0.1, 0.07], [0.13, Math.cos(i * 1.5708) * 0.12, Math.sin(i * 1.5708) * 0.12], blk); j.rotation.x = i * 1.5708; }
  const noisy = (a: number, b: number) => (x: number, y: number, z: number) => (noise3(x * 0.5, y * 0.5, z * 0.5) > 0.5 ? a : b);
  const rod = (s: number) => (x: number, y: number, z: number, f: (x: number, y: number, z: number) => number) => (Math.hypot(y - s, z - s) > s + 0.4 ? null : f(x, y, z));
  const mk = (f: (x: number, y: number, z: number) => number, o = {}) => {
    const r = rod(4);
    const m = vox(chuck, [44, 9, 9], 0.018, [0.56, 0, 0], (x, y, z) => r(x, y, z, f), 0.1, o);
    return m;
  };
  const stoneF = noisy(0x8b7f6d, 0x5f574c), ironF = noisy(0x6d6a70, 0x3c3940), steelF = () => 0xb9b4aa;
  const blanks = [mk(stoneF), mk(ironF, { metalness: 0.5, roughness: 0.4 }), mk(steelF, { metalness: 0.6, roughness: 0.3 })];
  const post = new THREE.Group();
  g.add(post);
  box(post, [0.3, 0.12, 0.4], [0, 0.92, -0.3], iron);
  box(post, [0.16, 0.2, 0.16], [0, 1.07, -0.24], blk);
  box(post, [0.045, 0.045, 0.24], [0, 1.18, -0.4], std(0xd0b25a, { metalness: 0.6, roughness: 0.3 }));
  // 三枚试样
  const bench = new THREE.Group();
  bench.position.set(2.6, 0, 0.9);
  g.add(bench);
  box(bench, [1.8, 0.08, 0.9], [0, 0.9, 0], std(0x5b4632));
  box(bench, [1.6, 0.8, 0.7], [0, 0.45, 0], std(0x33291f));
  vox(bench, [30, 1, 18], 0.02, [0, 0.95, 0], (x, _y, z) => (x % 6 < 1 || z % 6 < 1 ? 0x40524f : 0x2e3d3b), 0.06);
  const slugs = [stoneF, ironF, steelF].map((f, i) => {
    const m = vox(bench, [9, 16, 9], 0.0085, [-0.14 + i * 0.14, 1.028, 0], (x, y, z) => (Math.hypot(x - 4, z - 4) > (y > 12 ? 4.4 - (y - 12) * 0.7 : 4.4) ? null : f(x, y, z)), 0.09, i ? { metalness: 0.5, roughness: 0.32 } : {});
    return m;
  });
  const sparks = new Burst(g, glow(0xffa040, 8), { n: 700, size: 0.005, life: 0.5, speed: 2.4, spread: 0.4, g: 5, emit: 6, stretch: 7, seed: 2 });
  const hemi = new THREE.HemisphereLight(0x6f8ca8, 0x1c130c, 0.6);
  g.add(hemi);
  const lamp = spot(g, 0xffc27a, 22, [0.4, 2.7, 0.9], [-0.1, 0.9, -0.5], 0.75, 0.8), spark = point(g, 0xff8a30, 0, [0, 1.2, -0.3], 4), moon = point(g, 0x6f9ddb, 7, [3.4, 2.6, -1.8], 9), benchL = point(g, 0xffc98a, 0, [3.0, 1.5, 1.4], 3);
  const wen = new Actor(g, "wen", "coatG", 1.7, "闻溪");
  return { g, chuck, blanks, post, bench, slugs, sparks, lamp, spark, moon, benchL, wen };
}

// ——————————————————— 地下室 ———————————————————
const SIDE = [
  "..kkkkkkkkkkkkkk.",
  ".kkkkkkkkkkkkkkkk",
  ".kkkkkkdddkkkkkkk",
  ".gggg.dddddd.....",
  "gggg..d..d.......",
  "gggg..ddd........",
  "gggg.............",
  "gggg.............",
];
const MID = SIDE.map((r, i) => (i === 1 ? ".kkkkkkkkkkkkkkk." : r.replace(/d/g, (c, k: number) => (i > 2 && k > 7 ? "." : c))));
export const pistolGeo = voxelModel({ palette: { k: 0x2b2f36, d: 0x454b54, g: 0x4a3626 }, layers: [SIDE, MID, SIDE], voxel: 0.27 });

export function makeBasement(scene: THREE.Scene) {
  const g = new THREE.Group();
  scene.add(g);
  const conc = (x: number, y: number, z: number) => (noise3(x * 0.16, y * 0.16, z * 0.16) > 0.56 ? 0x57544e : 0x6a665f);
  vox(g, [20, 1, 48], 0.25, [0, -0.125, 0], conc, 0.07);
  vox(g, [20, 1, 48], 0.25, [0, 2.75, 0], conc, 0.07);
  for (const s of [-1, 1]) vox(g, [1, 11, 48], 0.25, [s * 2.6, 1.3, 0], (x, y, z) => conc(x, y, z + s * 40), 0.07);
  for (const s of [-1, 1]) vox(g, [20, 11, 1], 0.25, [0, 1.3, s * 6], (x, y) => conc(x, y, s * 90), 0.07);
  const pipe = std(0x7a4b33, { metalness: 0.3, roughness: 0.6 });
  for (const y of [2.4, 2.2]) box(g, [0.1, 0.1, 11.6], [-2.35, y, 0], pipe);
  box(g, [0.12, 2.5, 0.12], [2.35, 1.3, 2.2], pipe);
  // 靶架：三块夹层航天服布
  const wood = std(0x5b4632);
  box(g, [3.3, 0.1, 0.1], [0, 2.0, 4.6], wood);
  box(g, [3.3, 0.1, 0.1], [0, 1.02, 4.6], wood);
  for (const x of [-1.6, -0.54, 0.54, 1.6]) box(g, [0.1, 2.05, 0.1], [x, 1.02, 4.62], wood);
  const kinds: Kind[] = ["stone", "iron", "rivet"];
  const fresh = clothMat("none");
  const targets = kinds.map((k, i) => {
    const t = new THREE.Group();
    t.position.set(1.06 - i * 1.06, 1.5, 4.5); // 站在射击位看去，从左到右
    t.rotation.y = Math.PI;
    g.add(t);
    box(t, [0.86, 0.86, 0.05], [0, 0, -0.03], std(0xb7b2a6));
    box(t, [0.82, 0.82, 0.07], [0, 0, -0.09], std(0xc58d3c));
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.86), fresh);
    p.receiveShadow = true;
    p.position.z = 0.001;
    t.add(p);
    const b = beam(t, 0xffd9a0, 0.03);
    b.scale.set(k === "rivet" ? 0.12 : 0.16, k === "rivet" ? 0.12 : 0.16, 3.2);
    b.position.z = 1.62;
    b.visible = false;
    return { t, p, hit: clothMat(k, 0xffd9a0, 2.4), b };
  });
  // 工作台
  box(g, [1.2, 0.07, 0.6], [1.7, 0.92, -2.2], wood);
  box(g, [1.1, 0.86, 0.5], [1.7, 0.45, -2.2], std(0x33291f));
  box(g, [0.4, 0.26, 0.26], [1.95, 1.08, -2.2], std(0x4b5b5b));
  // 吊灯
  const bulb = new THREE.Group();
  bulb.position.set(0, 2.62, 0.2);
  g.add(bulb);
  box(bulb, [0.02, 0.6, 0.02], [0, -0.3, 0], std(0x111111), false);
  box(bulb, [0.3, 0.08, 0.3], [0, -0.62, 0], std(0x2f4a40), false);
  box(bulb, [0.11, 0.12, 0.11], [0, -0.71, 0], glow(0xffd9a0, 7), false);
  const lamp = new THREE.PointLight(0xffdcb4, 10, 14, 1.7);
  lamp.position.y = -0.84;
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(512, 512);
  lamp.shadow.bias = -0.003;
  lamp.shadow.normalBias = 0.03;
  lamp.shadow.camera.near = 0.1;
  lamp.shadow.camera.far = 12;
  bulb.add(lamp);
  g.add(new THREE.HemisphereLight(0x7d8b94, 0x2a1d12, 0.42));
  const muzzle = point(g, 0xffb45a, 0, [0, 1.4, 0], 12), fill = point(g, 0x7aa0c0, 1.5, [-1.6, 1.8, -4], 8);
  const wen = new Actor(g, "wen", "coatG", 1.7, "闻溪");
  const gun = new THREE.Mesh(pistolGeo, voxelMaterial({ roughness: 0.45, metalness: 0.4 }));
  gun.castShadow = true;
  gun.position.set(0.4, 0.8, 1.6);
  wen.fig.anchors.handR.add(gun);
  const flash = new THREE.Group();
  flash.position.set(0, 0.7, 3.4);
  gun.add(flash);
  for (const [w, l] of [[1.5, 3.4], [2.9, 1.5], [0.8, 5.4]]) box(flash, [w, w, l], [0, 0, l / 2], glow(0xffc060, 9), false);
  const smoke = new Burst(g, new THREE.MeshBasicMaterial({ color: 0xb9b2a6, transparent: true, opacity: 0.16, depthWrite: false }), { n: 34, size: 0.06, life: 3.4, speed: 0.6, spread: 0.3, drag: 1.7, grow: 1.1, g: -0.05, seed: 5 });
  const debris = new Burst(g, std(0xcac4b6), { n: 60, size: 0.018, life: 1.3, speed: 3, spread: 0.7, g: 6, seed: 12 });
  const shell = box(g, [0.022, 0.022, 0.05], [0, -5, 0], glow(0xd9a440, 1.4), false);
  return { g, targets, fresh, bulb, lamp, muzzle, fill, wen, gun, flash, smoke, debris, shell };
}

// ——————————————————— 总控室 ———————————————————
export function makeControl(scene: THREE.Scene) {
  const g = new THREE.Group();
  g.position.set(-2, 15, -37); // 正好俯瞰船坞，窗外就是同一条船
  scene.add(g);
  vox(g, [40, 1, 24], 0.25, [0, -0.125, -1], (x) => (x % 6 ? 0x2c3239 : 0x20252b), 0.05);
  vox(g, [40, 1, 24], 0.25, [0, 3.25, -1], () => 0x2a2f36, 0.05);
  vox(g, [40, 14, 1], 0.25, [0, 1.6, -4], (x, y) => (x % 8 === 0 ? 0x23282f : y > 5 && y < 8 ? 0x3b5470 : 0x434b55), 0.05);
  for (const s of [-1, 1]) vox(g, [1, 14, 24], 0.25, [s * 5, 1.6, -1], () => 0x3d454f, 0.05);
  const fr = std(0x1d2126);
  box(g, [10, 0.95, 0.3], [0, 0.45, 2], fr);
  box(g, [10, 0.4, 0.3], [0, 3.05, 2], fr);
  for (const x of [-4.8, -1.75, 1.75, 4.8]) box(g, [0.16, 3, 0.26], [x, 1.6, 2], fr);
  // 控制台
  const con = std(0x343b44, { roughness: 0.6 });
  box(g, [6.4, 0.9, 0.7], [0, 0.45, 1.35], con);
  box(g, [6.6, 0.08, 0.86], [0, 0.93, 1.3], std(0x20242a));
  const keys = new THREE.InstancedMesh(unit, new THREE.MeshBasicMaterial(), 120), c = new THREE.Color();
  const mm = new THREE.Matrix4();
  for (let i = 0; i < 120; i++) {
    const r = rnd(i * 3.1);
    keys.setMatrixAt(i, mm.makeScale(0.06, 0.03, 0.05).setPosition(-2.9 + (i % 40) * 0.149, 0.985, 1.05 + Math.floor(i / 40) * 0.1));
    keys.setColorAt(i, c.setHex(r > 0.93 ? 0xff7038 : r > 0.86 ? 0x5ad1b0 : 0x3b444e).multiplyScalar(r > 0.86 ? 1.6 : 0.35));
  }
  g.add(keys);
  // 报告屏幕
  const screen = canvasTex(256, 144, () => {}, false);
  const mon = new THREE.Group();
  mon.position.set(0.95, 0.97, 1.42);
  mon.rotation.y = Math.PI + 0.35;
  g.add(mon);
  box(mon, [1.0, 0.62, 0.07], [0, 0.4, -0.045], std(0x15181c));
  box(mon, [0.1, 0.12, 0.1], [0, 0.05, -0.04], std(0x15181c));
  const scrMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 0.53), new THREE.MeshBasicMaterial({ map: screen }));
  scrMesh.position.set(0, 0.41, 0.002);
  mon.add(scrMesh);
  // 墙上挂着的旧航天服
  const old = new Actor(g, "empty", "suitHao", 1.76);
  box(g, [0.9, 2.15, 0.16], [-2.6, 1.2, -3.82], std(0x262b31));
  box(g, [0.7, 0.05, 0.1], [-2.6, 2.32, -3.62], glow(0xffe0b0, 2.6), false);
  const hemi = new THREE.HemisphereLight(0x8aa4c4, 0x1a1512, 0.35);
  g.add(hemi);
  const face = point(g, 0xffd2a0, 0, [-0.2, 2, 1.8], 6), room = point(g, 0x7fb0d8, 5, [1.5, 2.8, -1.8], 9), suitL = point(g, 0xffdcae, 2.4, [-2.6, 2.2, -2.9], 3.5), red = point(g, 0xff2a18, 0, [0, 2.8, -0.5], 12);
  const hao = new Actor(g, "hao", "uniform", 1.76, "郝成钧"), wen = new Actor(g, "wen", "coat", 1.7, "闻溪");
  let last = "";
  /** 报告：typed 为已键入字数，erase 为已删字数。 */
  const drawScreen = (mode: "report" | "tape", a: number, b: number, t: number) => {
    const k = mode + a + "|" + b + "|" + (mode === "tape" ? Math.floor(t * 15) : Math.floor(t * 2) % 2);
    if (k === last) return;
    last = k;
    const x = screen.ctx;
    x.fillStyle = "#0b1518"; x.fillRect(0, 0, 256, 144);
    x.textBaseline = "alphabetic";
    if (mode === "tape") {
      x.fillStyle = "#e0a35a"; x.font = "bold 13px sans-serif"; x.fillText("焊工 周屿  最后通话", 16, 26);
      for (let i = 0; i < 56; i++) {
        const w = Math.abs(Math.sin(i * 0.7 + Math.floor(t * 15) * 0.9) * Math.sin(i * 0.23 + t * 2.2)) * (a ? 34 : 2) + 1;
        x.fillRect(16 + i * 4, 80 - w, 2.6, w * 2);
      }
    } else {
      x.fillStyle = "#7fb6ad"; x.font = "bold 13px sans-serif"; x.fillText("事故报告  周屿", 16, 25);
      x.fillStyle = "#2b4a49"; x.fillRect(16, 34, 224, 1.5);
      x.fillStyle = "#7fb6ad"; x.font = "12px sans-serif"; x.fillText("事故原因", 16, 56);
      x.fillStyle = "#f3e3c4"; x.font = "bold 23px sans-serif";
      const s3 = "我早就知道".slice(0, Math.max(0, b - 7));
      const line = a < 6 ? "微流星体撞击".slice(0, 6 - a) : "铆钉4117号".slice(0, b);
      x.fillText(line, 16, 87); x.fillText(s3, 16, 120);
      const last2 = s3 || line, w = x.measureText(last2).width;
      if (Math.floor(t * 2) % 2) x.fillRect(20 + w, s3 ? 101 : 68, 11, 22);
    }
    screen.needsUpdate = true;
  };
  return { g, hao, wen, old, mon, face, room, suitL, red, hemi, drawScreen, origin: V(-2, 15, -37) };
}
