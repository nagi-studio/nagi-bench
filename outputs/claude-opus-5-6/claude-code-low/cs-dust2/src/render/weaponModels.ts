import * as THREE from 'three';
import type { WeaponId } from '../sim/weapons';
import { Geo, gunMat, meshOf } from './geo';

/** 原创武器外形。约定：枪口朝 -Z，原点为右手握把，单位米 */
export interface WeaponModel {
  root: THREE.Group;
  /** 换弹时单独位移的弹匣 */
  mag: THREE.Object3D | null;
  muzzle: THREE.Vector3;
  right: THREE.Vector3;
  left: THREE.Vector3;
  twoHand: boolean;
}

const STEEL = 0x5d6773, DARK = 0x3a414b, BRASS = 0xc89a4a, RUST = 0xa8492c, TEAL = 0x1f7f78, BONE = 0xe6dcc4, SLATE = 0x7a8796;

function kr7(): [Geo, Geo] {
  const g = new Geo(), m = new Geo();
  g.color(STEEL).at(0, 0.075, -0.06).box(0.052, 0.075, 0.34, 0.2);       // 机匣
  g.color(DARK).at(0, 0.122, -0.05).box(0.034, 0.024, 0.27, 0.25);        // 顶盖
  g.color(RUST).at(0, 0.078, -0.34).box(0.058, 0.062, 0.24, 0.28);        // 护木
  for (let i = 0; i < 4; i++) g.color(DARK).at(0, 0.078, -0.26 - i * 0.052).box(0.062, 0.03, 0.014);
  g.color(DARK).tube(0, 0.083, -0.45, -0.64, 0.0115);
  g.color(BRASS).tube(0, 0.083, -0.6, -0.68, 0.019, 0.024);               // 喇叭口制退器
  g.color(DARK).at(0, 0.122, -0.55).box(0.008, 0.06, 0.012);              // 准星
  g.color(RUST).at(0, 0.052, 0.2, 0.12, 0, 0).box(0.042, 0.09, 0.2, 0.2); // 枪托
  g.color(DARK).at(0, 0.036, 0.305, 0.12, 0, 0).box(0.045, 0.125, 0.022, 0.2);
  g.color(RUST).at(0, -0.015, 0.03, -0.32, 0, 0).box(0.038, 0.12, 0.048, 0.25);
  g.color(BRASS).at(0.03, 0.09, -0.04).box(0.02, 0.014, 0.05);            // 拉机柄
  m.color(BRASS).at(0, -0.02, 0, 0.18, 0, 0).box(0.034, 0.1, 0.068, 0.15);
  m.color(DARK).at(0, -0.1, -0.024, 0.45, 0, 0).box(0.034, 0.1, 0.066, 0.15);
  return [g, m];
}
function vx4(): [Geo, Geo] {
  const g = new Geo(), m = new Geo();
  g.color(SLATE).at(0, 0.075, -0.05).box(0.05, 0.08, 0.28, 0.25);
  g.color(TEAL).at(0, 0.08, -0.31).box(0.06, 0.066, 0.25, 0.3);
  g.color(DARK).at(0, 0.122, -0.18).box(0.022, 0.012, 0.46);              // 导轨
  g.color(DARK).tube(0, 0.082, -0.43, -0.6, 0.011);
  g.color(STEEL).tube(0, 0.082, -0.56, -0.63, 0.018);
  g.color(DARK).at(0, 0.155, -0.06).box(0.044, 0.05, 0.08, 0.25);         // 反射瞄具
  g.color(0x58e0c8).at(0, 0.158, -0.102).box(0.028, 0.03, 0.004);
  g.color(DARK).tube(0, 0.078, 0.2, 0.08, 0.015);
  g.color(SLATE).at(0, 0.055, 0.2).box(0.04, 0.115, 0.1, 0.25);
  g.color(DARK).at(0, -0.02, 0.025, -0.28, 0, 0).box(0.036, 0.115, 0.046, 0.25);
  g.color(TEAL).at(0, 0.02, -0.37).box(0.03, 0.06, 0.035, 0.25);
  m.color(BONE).at(0, -0.05, 0, 0.12, 0, 0).box(0.03, 0.16, 0.06, 0.15);
  m.color(DARK).at(0, -0.13, -0.01, 0.12, 0, 0).box(0.034, 0.02, 0.066, 0.15);
  return [g, m];
}
function lr90(): [Geo, Geo] {
  const g = new Geo(), m = new Geo();
  g.color(0x6b5a86).at(0, 0.05, -0.02).box(0.056, 0.085, 0.52, 0.28);     // 整体枪托
  g.color(STEEL).at(0, 0.103, -0.1).box(0.044, 0.045, 0.34, 0.28);
  g.color(DARK).tube(0, 0.105, -0.27, -0.9, 0.0165, 0.0125);
  g.color(BRASS).at(0, 0.105, -0.93).box(0.052, 0.036, 0.075, 0.25);
  g.color(DARK).tube(0, 0.178, 0.05, -0.23, 0.021);                       // 瞄准镜
  g.color(DARK).tube(0, 0.178, -0.2, -0.3, 0.023, 0.034);
  g.color(DARK).tube(0, 0.178, 0.12, 0.03, 0.028, 0.022);
  g.color(0x7fd6ff).tube(0, 0.178, -0.3, -0.302, 0.03);
  g.color(STEEL).at(0, 0.142, -0.02).box(0.02, 0.04, 0.03); g.at(0, 0.142, -0.18).box(0.02, 0.04, 0.03);
  g.color(0x6b5a86).at(0, 0.05, 0.31).box(0.05, 0.115, 0.18, 0.25);
  g.color(DARK).at(0, 0.045, 0.41).box(0.054, 0.13, 0.024, 0.2);
  g.color(BONE).at(0, 0.118, 0.28).box(0.044, 0.026, 0.13, 0.25);
  g.color(0x6b5a86).at(0, -0.02, 0.05, -0.35, 0, 0).box(0.04, 0.12, 0.05, 0.25);
  g.color(STEEL).at(0.045, 0.1, 0.02, 0, 0, -0.5).box(0.05, 0.012, 0.012); g.at(0.068, 0.085, 0.02).box(0.02, 0.02, 0.02, 0.25);
  m.color(DARK).at(0, -0.02, 0).box(0.036, 0.075, 0.085, 0.15);
  return [g, m];
}
function pistol(slide: number, frame: number, grip: number, len: number, h: number, extra: (g: Geo) => void): [Geo, Geo] {
  const g = new Geo(), m = new Geo();
  g.color(slide).at(0, 0.062, -len / 2 + 0.035).box(0.03, h, len, 0.18);
  g.color(frame).at(0, 0.034, -len / 2 + 0.03).box(0.028, 0.026, len * 0.92, 0.15);
  g.color(grip).at(0, -0.022, 0.012, -0.2, 0, 0).box(0.031, 0.105, 0.048, 0.25);
  g.color(DARK).at(0, 0.008, -0.05).box(0.01, 0.006, 0.05); g.at(0, 0.02, -0.075).box(0.01, 0.028, 0.006);
  g.color(BONE).at(0, 0.066 + h / 2, -len + 0.05).box(0.005, 0.01, 0.006); g.at(0, 0.066 + h / 2, 0.02).box(0.018, 0.01, 0.006);
  extra(g);
  m.color(DARK).at(0, -0.02, 0, -0.2, 0, 0).box(0.024, 0.1, 0.036, 0.1);
  m.color(slide).at(0, -0.074, 0.011, -0.2, 0, 0).box(0.032, 0.012, 0.05, 0.2);
  return [g, m];
}
function fang(): Geo {
  const g = new Geo();
  g.color(RUST).at(0, 0, 0.02).box(0.026, 0.034, 0.11, 0.3);
  for (let i = 0; i < 3; i++) g.color(BRASS).at(0, 0, -0.012 + i * 0.032).box(0.028, 0.036, 0.007, 0.3);
  g.color(BRASS).at(0, 0, -0.042).box(0.03, 0.07, 0.012, 0.25);
  // 弯刃：分段上弯并收窄
  for (let i = 0; i < 6; i++) g.color(i % 2 ? 0xd4dde2 : 0xc2ccd2).at(0, 0.002 + i * i * 0.0022, -0.065 - i * 0.034, 0.05 + i * 0.09, 0, 0).box(0.0075 - i * 0.0007, 0.036 - i * 0.0046, 0.038);
  return g;
}

export function buildWeapon(id: WeaponId): WeaponModel {
  const root = new THREE.Group();
  let mag: THREE.Object3D | null = null;
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const add = ([g, m]: [Geo, Geo], y: number, z: number) => {
    root.add(meshOf(g, gunMat));
    mag = new THREE.Group(); mag.position.set(0, y, z); mag.userData.y = y; mag.add(meshOf(m, gunMat)); root.add(mag);
  };
  const base = { root, right: v(0, -0.02, 0.02), twoHand: true };
  switch (id) {
    case 'kr7': add(kr7(), 0.03, -0.13); return { ...base, mag, muzzle: v(0, 0.083, -0.7), left: v(0, 0.05, -0.33) };
    case 'vx4': add(vx4(), 0.03, -0.11); return { ...base, mag, muzzle: v(0, 0.082, -0.65), left: v(0, 0.045, -0.3) };
    case 'lr90': add(lr90(), 0.01, -0.12); return { ...base, mag, muzzle: v(0, 0.105, -0.98), left: v(0, 0.01, -0.24) };
    case 'wren':
      add(pistol(0x8d6a3e, 0x4a3c2c, 0x33291f, 0.18, 0.032, () => undefined), 0, 0.01);
      return { ...base, mag, muzzle: v(0, 0.065, -0.16), left: v(-0.012, -0.035, 0.015) };
    case 'hush':
      add(pistol(SLATE, DARK, TEAL, 0.19, 0.034, g => { g.color(DARK).tube(0, 0.062, -0.155, -0.31, 0.017); g.color(TEAL).tube(0, 0.062, -0.17, -0.18, 0.0185); }), 0, 0.01);
      return { ...base, mag, muzzle: v(0, 0.062, -0.33), left: v(-0.012, -0.035, 0.015) };
    case 'basilisk':
      add(pistol(BRASS, STEEL, 0x3b2350, 0.25, 0.046, g => {
        g.color(DARK).at(0, 0.035, -0.17).box(0.032, 0.03, 0.09, 0.2);
        for (let i = 0; i < 5; i++) g.color(DARK).at(0, 0.09, -0.02 - i * 0.034).box(0.012, 0.012, 0.014);
      }), 0, 0.01);
      return { ...base, mag, muzzle: v(0, 0.064, -0.235), left: v(-0.012, -0.035, 0.015) };
    case 'fang':
      root.add(meshOf(fang(), gunMat));
      return { ...base, mag, right: v(0, 0, 0.02), muzzle: v(0, 0, -0.25), left: v(0, 0, 0), twoHand: false };
  }
}

/** C4：铜壳炸药箱 + 指示灯 */
export function buildBomb() {
  const root = new THREE.Group(), g = new Geo();
  g.color(0x3b3f36).at(0, 0.06, 0).box(0.34, 0.12, 0.22, 0.12);
  for (let i = 0; i < 3; i++) g.color(0xd8a24a).at(-0.1 + i * 0.1, 0.075, 0).box(0.07, 0.11, 0.235, 0.2);
  g.color(DARK).at(0, 0.135, 0).box(0.2, 0.03, 0.13, 0.15);
  g.color(0xb93a26).at(0.13, 0.13, 0.06, 0, 0, 0.6).box(0.012, 0.1, 0.012); g.color(TEAL).at(-0.13, 0.13, 0.05, 0, 0, -0.6).box(0.012, 0.1, 0.012);
  root.add(meshOf(g, gunMat));
  const led = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.03), new THREE.MeshBasicMaterial({ color: 0xff3322 }));
  led.position.set(0.06, 0.155, 0); root.add(led);
  return { root, led };
}
