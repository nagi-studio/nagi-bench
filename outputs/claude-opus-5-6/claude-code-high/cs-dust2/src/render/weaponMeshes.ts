import * as THREE from 'three';
import type { WeaponId } from '../sim/weapons';
import { Geo } from './geo';

/** 建模约定：-z 为枪口方向，原点在右手握把处，枪管轴线高 y≈0.07。 */
export interface WeaponModel {
  group: THREE.Group;
  body: THREE.Mesh;
  /** 可单独动画的弹匣 / 套筒 */
  mag: THREE.Mesh | null;
  slide: THREE.Mesh | null;
  muzzle: THREE.Vector3;
  /** 左手握点 */
  left: THREE.Vector3;
}

const HALF = Math.PI / 2;
const STEEL = 0x3c4248;
const DARK = 0x22272b;
const POLY = 0x2e3538;
const LIGHT = 0x9aa3a8;

let mat: THREE.MeshStandardMaterial | null = null;
export const weaponMaterial = () =>
  (mat ??= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.46, metalness: 0.42, envMapIntensity: 0.9 }));

type Def = { body: (g: Geo) => void; mag?: (g: Geo) => void; slide?: (g: Geo) => void; muzzle: [number, number, number]; left: [number, number, number] };

const tube = (g: Geo, r: number, len: number, z: number, y: number, c: number, x = 0, seg = 12, r1 = r) =>
  g.cyl(r, r1, len, seg, c, { x, y, z, rx: -HALF });

const DEFS: Record<WeaponId | 'c4', Def> = {
  ak47: {
    body(g) {
      const WOOD = 0x7d4526;
      const WOOD_D = 0x66361d;
      g.box(0.044, 0.062, 0.27, STEEL, { y: 0.045, z: -0.05, bevel: 0.006 });
      g.box(0.04, 0.03, 0.25, 0x474e54, { y: 0.088, z: -0.045, bevel: 0.012, taper: [0.7, 1] });
      for (let i = 0; i < 4; i++) g.box(0.0405, 0.004, 0.006, DARK, { y: 0.1, z: 0.03 - i * 0.05, bevel: 0 });
      g.box(0.05, 0.05, 0.17, WOOD, { y: 0.045, z: -0.275, bevel: 0.014 });
      g.box(0.04, 0.03, 0.15, WOOD_D, { y: 0.09, z: -0.27, bevel: 0.012 });
      g.box(0.052, 0.058, 0.018, STEEL, { y: 0.055, z: -0.185, bevel: 0.004 });
      g.box(0.048, 0.054, 0.016, STEEL, { y: 0.055, z: -0.367, bevel: 0.004 });
      tube(g, 0.0095, 0.36, -0.5, 0.055, DARK);
      tube(g, 0.012, 0.1, -0.41, 0.09, STEEL);
      g.box(0.02, 0.05, 0.03, STEEL, { y: 0.075, z: -0.46, bevel: 0.004 });
      g.box(0.022, 0.03, 0.03, STEEL, { y: 0.07, z: -0.6, bevel: 0.004 });
      g.box(0.006, 0.035, 0.008, DARK, { y: 0.1, z: -0.6, bevel: 0.001 });
      g.cyl(0.014, 0.012, 0.05, 10, DARK, { y: 0.055, z: -0.69, rx: -HALF });
      g.box(0.024, 0.016, 0.05, STEEL, { y: 0.108, z: -0.165, rx: 0.12, bevel: 0.003 });
      g.box(0.036, 0.1, 0.045, WOOD_D, { y: -0.035, z: 0.035, rx: -0.28, bevel: 0.01 });
      g.slab([[0.08, 0.075], [0.34, 0.052], [0.345, -0.075], [0.31, -0.07], [0.08, 0.02]], 0.038, WOOD);
      g.box(0.04, 0.13, 0.012, STEEL, { y: -0.012, z: 0.347, bevel: 0.003, rx: -0.03 });
      g.box(0.008, 0.006, 0.07, DARK, { y: -0.016, z: -0.02, bevel: 0.001 });
      g.box(0.008, 0.03, 0.006, DARK, { y: 0, z: -0.055, bevel: 0.001 });
      g.box(0.03, 0.01, 0.02, LIGHT, { x: 0.03, y: 0.07, z: -0.02, bevel: 0.003 });
      g.box(0.004, 0.012, 0.1, 0x555c61, { x: 0.024, y: 0.055, z: 0.0, rx: 0.1, bevel: 0.001 });
    },
    mag(g) {
      const c = 0x7b3f22;
      g.box(0.03, 0.075, 0.066, c, { y: -0.02, z: -0.105, rx: 0.12, bevel: 0.005 });
      g.box(0.03, 0.075, 0.064, c, { y: -0.083, z: -0.122, rx: 0.36, bevel: 0.005 });
      g.box(0.03, 0.07, 0.062, c, { y: -0.14, z: -0.152, rx: 0.6, bevel: 0.005 });
      g.box(0.034, 0.012, 0.068, STEEL, { y: -0.172, z: -0.173, rx: 0.62, bevel: 0.003 });
    },
    muzzle: [0, 0.055, -0.73],
    left: [0, 0.02, -0.27],
  },
  m4a4: {
    body(g) {
      g.box(0.04, 0.058, 0.2, POLY, { y: 0.042, z: -0.04, bevel: 0.007 });
      g.box(0.038, 0.036, 0.23, STEEL, { y: 0.088, z: -0.05, bevel: 0.006 });
      g.box(0.024, 0.012, 0.42, DARK, { y: 0.113, z: -0.15, bevel: 0.002 });
      for (let i = 0; i < 17; i++) g.box(0.026, 0.007, 0.01, 0x12161a, { y: 0.121, z: 0.045 - i * 0.024, bevel: 0.001 });
      g.box(0.05, 0.05, 0.21, POLY, { y: 0.08, z: -0.27, bevel: 0.01 });
      for (const s of [-1, 1]) for (let i = 0; i < 6; i++) g.box(0.006, 0.018, 0.018, DARK, { x: s * 0.026, y: 0.08, z: -0.19 - i * 0.032, bevel: 0.002 });
      g.box(0.026, 0.08, 0.032, POLY, { y: 0.015, z: -0.3, bevel: 0.007 });
      tube(g, 0.0095, 0.24, -0.48, 0.08, DARK);
      tube(g, 0.013, 0.055, -0.61, 0.08, DARK);
      g.box(0.012, 0.055, 0.02, STEEL, { y: 0.115, z: -0.39, bevel: 0.003, taper: [0.6, 0.4] });
      // 反射式瞄具
      g.box(0.034, 0.012, 0.055, DARK, { y: 0.131, z: -0.03, bevel: 0.002 });
      for (const s of [-1, 1]) g.box(0.004, 0.036, 0.03, DARK, { x: s * 0.018, y: 0.15, z: -0.035, bevel: 0.001 });
      g.box(0.04, 0.004, 0.03, DARK, { y: 0.169, z: -0.035, bevel: 0.001 });
      g.box(0.032, 0.03, 0.002, 0x3aa7a7, { y: 0.152, z: -0.04, bevel: 0 });
      g.box(0.034, 0.1, 0.042, POLY, { y: -0.035, z: 0.032, rx: -0.3, bevel: 0.01 });
      tube(g, 0.015, 0.17, 0.14, 0.082, DARK);
      g.slab([[0.15, 0.1], [0.3, 0.1], [0.3, -0.045], [0.275, -0.045], [0.24, 0.04], [0.15, 0.05]], 0.036, POLY);
      g.box(0.04, 0.15, 0.01, DARK, { y: 0.027, z: 0.303, bevel: 0.003 });
      g.box(0.007, 0.005, 0.06, DARK, { y: -0.018, z: -0.025, bevel: 0.001 });
      g.box(0.007, 0.026, 0.005, DARK, { y: -0.004, z: -0.02, bevel: 0.001 });
      g.box(0.003, 0.02, 0.05, LIGHT, { x: 0.021, y: 0.09, z: -0.04, bevel: 0.001 });
    },
    mag(g) {
      g.box(0.027, 0.09, 0.06, 0x454d50, { y: -0.03, z: -0.1, rx: 0.06, bevel: 0.005 });
      g.box(0.027, 0.075, 0.058, 0x454d50, { y: -0.105, z: -0.11, rx: 0.2, bevel: 0.005 });
      g.box(0.031, 0.012, 0.062, DARK, { y: -0.143, z: -0.118, rx: 0.2, bevel: 0.003 });
    },
    muzzle: [0, 0.08, -0.65],
    left: [0, 0.03, -0.27],
  },
  awp: {
    body(g) {
      const GREEN = 0x5d6b4a;
      const GREEN_D = 0x4a563b;
      g.box(0.052, 0.07, 0.36, GREEN, { y: 0.03, z: -0.16, bevel: 0.012 });
      g.box(0.046, 0.05, 0.14, GREEN_D, { y: 0.03, z: -0.4, bevel: 0.012, taper: [0.9, 1] });
      g.slab([[0.02, 0.06], [0.36, 0.065], [0.37, -0.07], [0.3, -0.075], [0.21, -0.02], [0.02, 0]], 0.044, GREEN);
      g.box(0.04, 0.03, 0.14, GREEN_D, { y: 0.082, z: 0.22, bevel: 0.01 });
      g.box(0.046, 0.14, 0.022, DARK, { y: -0.003, z: 0.38, bevel: 0.006 });
      g.box(0.038, 0.1, 0.05, GREEN_D, { y: -0.035, z: 0.03, rx: -0.25, bevel: 0.012 });
      g.box(0.036, 0.04, 0.26, STEEL, { y: 0.08, z: -0.12, bevel: 0.01 });
      tube(g, 0.016, 0.2, -0.35, 0.08, STEEL);
      tube(g, 0.0125, 0.36, -0.62, 0.08, DARK);
      g.box(0.036, 0.03, 0.075, DARK, { y: 0.08, z: -0.83, bevel: 0.006 });
      for (let i = 0; i < 2; i++) g.box(0.038, 0.014, 0.012, 0x0b0d0f, { y: 0.08, z: -0.815 - i * 0.03, bevel: 0 });
      // 瞄准镜
      tube(g, 0.017, 0.2, -0.09, 0.155, DARK);
      g.cyl(0.018, 0.029, 0.05, 16, DARK, { y: 0.155, z: -0.21, rx: -HALF });
      tube(g, 0.029, 0.07, -0.265, 0.155, DARK, 0, 16);
      tube(g, 0.024, 0.06, 0.035, 0.155, DARK, 0, 16);
      tube(g, 0.025, 0.003, -0.301, 0.155, 0x2b6f86, 0, 16);
      tube(g, 0.021, 0.003, 0.066, 0.155, 0x17323d, 0, 16);
      g.cyl(0.011, 0.011, 0.024, 10, STEEL, { y: 0.18, z: -0.09 });
      g.cyl(0.011, 0.011, 0.024, 10, STEEL, { x: 0.024, y: 0.155, z: -0.09, rz: HALF });
      for (const z of [-0.15, -0.02]) g.box(0.026, 0.045, 0.022, STEEL, { y: 0.12, z, bevel: 0.004 });
      g.box(0.012, 0.012, 0.012, LIGHT, { x: 0.026, y: 0.085, z: 0.0, bevel: 0.002 });
      g.cyl(0.005, 0.005, 0.05, 8, LIGHT, { x: 0.045, y: 0.07, z: 0.0, rz: 1.1 });
      g.ball(0.011, 0.011, 0.011, DARK, { x: 0.068, y: 0.058, z: 0 }, 8);
      for (const s of [-1, 1]) g.cyl(0.006, 0.005, 0.2, 8, STEEL, { x: s * 0.022, y: 0.0, z: -0.42, rx: -HALF + 0.05 });
    },
    mag(g) {
      g.box(0.032, 0.07, 0.085, DARK, { y: -0.03, z: -0.13, bevel: 0.006 });
    },
    muzzle: [0, 0.08, -0.88],
    left: [0, 0.0, -0.3],
  },
  glock: {
    body(g) {
      g.box(0.027, 0.026, 0.165, POLY, { y: 0.03, z: -0.055, bevel: 0.004 });
      g.box(0.029, 0.11, 0.046, POLY, { y: -0.03, z: 0.012, rx: -0.2, bevel: 0.008 });
      for (let i = 0; i < 4; i++) g.box(0.031, 0.004, 0.036, DARK, { y: -0.01 - i * 0.018, z: 0.008 + i * 0.004, rx: -0.2, bevel: 0.001 });
      g.box(0.007, 0.005, 0.05, POLY, { y: -0.012, z: -0.05, bevel: 0.001 });
      g.box(0.007, 0.04, 0.006, POLY, { y: 0.004, z: -0.077, rx: 0.15, bevel: 0.001 });
      g.box(0.005, 0.022, 0.006, DARK, { y: 0.004, z: -0.04, rx: 0.2, bevel: 0.001 });
    },
    slide(g) {
      g.box(0.027, 0.034, 0.18, 0x30363b, { y: 0.062, z: -0.057, bevel: 0.004 });
      for (let i = 0; i < 5; i++) g.box(0.028, 0.024, 0.003, 0x15181b, { y: 0.062, z: 0.022 - i * 0.008, bevel: 0 });
      g.box(0.005, 0.008, 0.005, 0xf2f2f2, { y: 0.083, z: -0.138, bevel: 0.001 });
      g.box(0.018, 0.008, 0.006, DARK, { y: 0.083, z: 0.022, bevel: 0.001 });
      tube(g, 0.007, 0.01, -0.149, 0.06, 0x0c0e10);
    },
    mag(g) {
      g.box(0.022, 0.08, 0.034, DARK, { y: -0.045, z: 0.016, rx: -0.2, bevel: 0.003 });
      g.box(0.029, 0.012, 0.05, DARK, { y: -0.088, z: 0.024, rx: -0.2, bevel: 0.003 });
    },
    muzzle: [0, 0.06, -0.16],
    left: [-0.018, -0.03, -0.01],
  },
  usp: {
    body(g) {
      g.box(0.028, 0.026, 0.17, 0x353c40, { y: 0.03, z: -0.055, bevel: 0.004 });
      g.box(0.03, 0.112, 0.046, 0x353c40, { y: -0.03, z: 0.012, rx: -0.16, bevel: 0.007 });
      g.box(0.007, 0.005, 0.055, 0x353c40, { y: -0.014, z: -0.052, bevel: 0.001 });
      g.box(0.007, 0.042, 0.006, 0x353c40, { y: 0.003, z: -0.08, bevel: 0.001 });
      g.box(0.005, 0.022, 0.006, DARK, { y: 0.004, z: -0.04, rx: 0.2, bevel: 0.001 });
      // 抑制器
      tube(g, 0.0165, 0.17, -0.235, 0.062, 0x1b1f22, 0, 16);
      tube(g, 0.0175, 0.012, -0.156, 0.062, STEEL, 0, 16);
      tube(g, 0.006, 0.003, -0.321, 0.062, 0x050607);
    },
    slide(g) {
      g.box(0.029, 0.036, 0.185, 0x4a5257, { y: 0.062, z: -0.057, bevel: 0.007 });
      for (let i = 0; i < 5; i++) g.box(0.03, 0.022, 0.003, 0x23282b, { y: 0.06, z: 0.024 - i * 0.008, bevel: 0 });
      g.box(0.005, 0.009, 0.005, 0x7fe0c0, { y: 0.084, z: -0.138, bevel: 0.001 });
      g.box(0.018, 0.009, 0.006, DARK, { y: 0.084, z: 0.022, bevel: 0.001 });
    },
    mag(g) {
      g.box(0.022, 0.08, 0.034, DARK, { y: -0.045, z: 0.014, rx: -0.16, bevel: 0.003 });
      g.box(0.031, 0.01, 0.052, DARK, { y: -0.09, z: 0.021, rx: -0.16, bevel: 0.003 });
    },
    muzzle: [0, 0.062, -0.33],
    left: [-0.018, -0.03, -0.01],
  },
  deagle: {
    body(g) {
      const S = 0x8b9398;
      g.box(0.034, 0.032, 0.2, S, { y: 0.03, z: -0.07, bevel: 0.004 });
      g.box(0.034, 0.12, 0.052, 0x2a2523, { y: -0.034, z: 0.016, rx: -0.2, bevel: 0.009 });
      g.box(0.009, 0.006, 0.062, S, { y: -0.018, z: -0.055, bevel: 0.001 });
      g.box(0.009, 0.046, 0.007, S, { y: 0.0, z: -0.086, bevel: 0.001 });
      g.box(0.007, 0.026, 0.008, 0xd9a441, { y: 0.004, z: -0.042, rx: 0.2, bevel: 0.001 });
      // 三角截面枪管
      g.box(0.036, 0.046, 0.14, S, { y: 0.074, z: -0.12, bevel: 0.003, taper: [0.55, 1] });
      tube(g, 0.009, 0.004, -0.191, 0.066, 0x08090a);
    },
    slide(g) {
      const S = 0x9aa2a6;
      g.box(0.038, 0.048, 0.1, S, { y: 0.07, z: 0.0, bevel: 0.005, taper: [0.7, 1] });
      for (let i = 0; i < 5; i++) g.box(0.039, 0.028, 0.003, 0x7c8488, { y: 0.064, z: 0.036 - i * 0.009, bevel: 0 });
      g.box(0.006, 0.01, 0.007, 0x22272b, { y: 0.1, z: -0.17, bevel: 0.001 });
      g.box(0.02, 0.01, 0.007, 0x22272b, { y: 0.098, z: 0.034, bevel: 0.001 });
    },
    mag(g) {
      g.box(0.026, 0.09, 0.04, STEEL, { y: -0.05, z: 0.02, rx: -0.2, bevel: 0.003 });
      g.box(0.034, 0.012, 0.056, STEEL, { y: -0.099, z: 0.029, rx: -0.2, bevel: 0.003 });
    },
    muzzle: [0, 0.066, -0.2],
    left: [-0.02, -0.035, -0.01],
  },
  knife: {
    body(g) {
      // 宽头弯背的刮盐刀
      g.box(0.026, 0.034, 0.115, 0x8a5a38, { z: 0.02, bevel: 0.01 });
      for (const z of [-0.01, 0.045]) g.cyl(0.005, 0.005, 0.028, 8, 0xd9b45b, { z, rz: HALF });
      g.box(0.032, 0.046, 0.012, 0xd9b45b, { z: -0.043, bevel: 0.004 });
      g.slab([[-0.05, 0.018], [-0.16, 0.024], [-0.225, 0.046], [-0.25, 0.034], [-0.235, 0.0], [-0.17, -0.026], [-0.05, -0.016]], 0.0055, 0xd6dde0);
      g.slab([[-0.06, -0.012], [-0.17, -0.021], [-0.23, 0.003], [-0.236, -0.003], [-0.17, -0.03], [-0.06, -0.019]], 0.0025, 0xffffff);
    },
    muzzle: [0, 0, -0.25],
    left: [-0.2, -0.2, 0.1],
  },
  c4: {
    body(g) {
      g.box(0.24, 0.09, 0.32, 0xd9a43a, { y: 0.045, bevel: 0.015 });
      for (const z of [-0.11, 0.11]) g.box(0.25, 0.1, 0.03, 0x2a2f33, { y: 0.045, z, bevel: 0.006 });
      g.box(0.13, 0.03, 0.13, 0x2a2f33, { y: 0.1, z: 0, bevel: 0.006 });
      g.box(0.1, 0.01, 0.035, 0x0f3a2f, { y: 0.117, z: -0.035, bevel: 0.002 });
      for (let i = 0; i < 9; i++) g.box(0.016, 0.01, 0.012, 0xcfd6d8, { x: -0.03 + (i % 3) * 0.03, y: 0.117, z: 0.005 + Math.floor(i / 3) * 0.018, bevel: 0.002 });
      const wires = [0xe2583e, 0x2f8f92, 0xf0e6d2];
      wires.forEach((c, i) => g.cyl(0.005, 0.005, 0.12, 6, c, { x: 0.075 + i * 0.012, y: 0.1, z: 0.02 - i * 0.02, rx: HALF, ry: 0.3 }));
      g.cyl(0.004, 0.002, 0.16, 6, 0x1a1d20, { x: -0.095, y: 0.17, z: -0.12 });
    },
    muzzle: [0, 0.12, 0],
    left: [-0.1, 0, 0],
  },
};

const cache = new Map<string, { body: THREE.BufferGeometry; mag?: THREE.BufferGeometry; slide?: THREE.BufferGeometry }>();

export function makeWeapon(id: WeaponId | 'c4'): WeaponModel {
  const d = DEFS[id];
  let g = cache.get(id);
  if (!g) {
    const run = (f?: (g: Geo) => void) => {
      if (!f) return undefined;
      const b = new Geo();
      f(b);
      return b.build();
    };
    g = { body: run(d.body)!, mag: run(d.mag), slide: run(d.slide) };
    cache.set(id, g);
  }
  const m = weaponMaterial();
  const group = new THREE.Group();
  const body = new THREE.Mesh(g.body, m);
  const mag = g.mag ? new THREE.Mesh(g.mag, m) : null;
  const slide = g.slide ? new THREE.Mesh(g.slide, m) : null;
  group.add(body);
  if (mag) group.add(mag);
  if (slide) group.add(slide);
  return { group, body, mag, slide, muzzle: new THREE.Vector3(...d.muzzle), left: new THREE.Vector3(...d.left) };
}
