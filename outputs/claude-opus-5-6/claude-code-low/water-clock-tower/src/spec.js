// 机构尺寸表：物理与画面共用同一份数据，保证“看到的形状 = 参与碰撞的形状”。
// 单位：米 / 千克 / 秒。+z 为正南（报时木阁一侧），-z 为北（观看水轮的一侧）。
export const DT = 1 / 240;
export const G = 9.81;
const D = Math.PI / 180;

export const WHEEL = {
  y: 2.4, n: 36, pitch: 10 * D,
  hingeR: 1.55, // 受水壶铰接处半径
  tipIn: 1.3, tipOut: 2.045, tipRad: 0.022, tipZ: -0.32, // 辐梢（被天关挡住的位置）
};
export const SCOOP = {
  // 受水壶截面（局部坐标，x 朝轮外，y 朝上），外唇较高，转下去时才倒水
  poly: [[0.03, -0.08], [0.2, -0.13], [0.335, -0.12], [0.35, 0.095], [0.03, 0.05]],
  lipOut: [0.35, 0.095], lipIn: [0.03, 0.05],
  halfZ: 0.16, armX: 0.4, pinRad: 0.018, pinZ: 0.215, pinHalf: 0.035,
  mass: 1, droop: 13.2 * D, rise: 12 * D, density: 1000,
};
export const FORK = { // 枢衡 + 格叉 + 枢权
  px: 2.45, py: 2.4 - 0.036, len: 0.51, halfT: 0.018, prongZ: 0.215,
  cwX: 0.26, cwY: 0.06, cwM: 7.5, chainX: -0.3, chainZ: -0.4, max: 0.75, slack: 0.01,
};
export const BEAM = { px: 1.3, py: 5.02, left: 1.3, right: 0.85, z: -0.4 }; // 天衡
export const HOOK = { px: 0.34, py: 0, z: -0.32, r: 0.02, bite: 0.026, e: 0.006, I: 0.07 }; // 天关
export const PAWL = { ang: 120 * D, len: 0.34 }; // 天锁
export const TANK = { nozzle: [2.03, 2.54, 0], v: [-1.9, 0], flow: 8.6, drop: 0.1 };
export const BASIN_Y = 0.42;
export const CROWN = { n: 18, r: 0.6, z0: 1.12, z1: 1.37, rad: 0.043 }; // 地毂（枢轮轴端）
export const SHAFT = { z: 1.64, lanternN: 9, r: 0.3, barRad: 0.043, pinRad: 0.036, y0: 2.84, y1: 3.16, py0: 3.55, py1: 3.85 }; // 天柱
export const JACK = { // 昼夜机轮
  z: 3.14, n: 36, r: 1.2, y: 3.7, in: 1.0, out: 1.26, rad: 0.036,
  pegY0: 4.02, pegY1: 4.16, pegRad: 0.018, drumR: 1.12, drumN: 18, hourR: 1.3, hourN: 12, hourPhase: 10 * D, plaquePhase: Math.PI - 2.07,
};
export const ARM = { y: 4.55, frontZ: 4.92, len: 0.42, head: 0.5, bob: 2.4, bobY: -0.36 };
export const ARMS = [
  { key: 'ring', x: -1.0, z: JACK.z + 0.91, hz: 0.18, tail: 0.43, damp: 5, rest: 18 * D },
  { key: 'drum', x: -0.22, z: JACK.z + 1.11, hz: 0.06, tail: 0.42, damp: 1.2, rest: 4 * D },
  { key: 'bell', x: 0.58, z: JACK.z + 1.09, hz: 0.13, tail: 0.43, damp: 1.6, rest: 40 * D },
];
// 圆锥齿轮：两轴交于 apex，齿为沿锥面母线的圆柱
const S = 55 * D, ratio = 0.5;
const a1 = Math.atan(Math.sin(S) / (1 / ratio + Math.cos(S)));
export const BEVEL = { a1, a2: S - a1, n1: 8, n2: 16, d0: 0.45, d1: 0.7, rad: 0.021 };
export const LAT = 35 * D; // 开封纬度约 34.8°
const c = Math.cos(LAT), s = Math.sin(LAT);
export const GLOBE = { apex: [0, 9.55, SHAFT.z], dir: [0, -s, c], shaftDir: -1, dist: 1.5, r: 0.72 };
export const ARMIL = { apex: [0, 11.35, SHAFT.z], dir: [0, s, -c], shaftDir: 1, dist: 1.75, r: 0.95 };
