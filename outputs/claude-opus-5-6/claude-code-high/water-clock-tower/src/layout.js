// 全机尺寸表（单位：米，+x 东 / +y 上 / +z 南=正面）。物理与造型共用同一份数据。
export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;

export const L = {
  // —— 枢轮 ——
  N: 36,                    // 36 只受水壶
  WHEEL: [0, 3.0, -1.9],
  HINGE_R: 1.52,            // 水斗铰点半径
  SCOOP: { x0: 0.03, x1: 0.33, y0: -0.075, y1: 0.085, hz: 0.17, t: 0.012 },
  SPIN_X: 0.34,             // 斗侧铁拨牙（相对铰点）
  PEG_R: 1.62,              // 轮缘止动销半径
  PEG_r: 0.02,
  ZA: -0.235,               // 拨牙所在平面（相对轮面）
  ZB: -0.42,                // 杠杆/天衡所在平面
  // —— 格叉·枢衡（下杠杆） ——
  FORK_PIVOT: [2.95, 3.06],
  FORK_TIP_X: 1.823,
  FORK_TOP_Y: 2.978,
  ROD_X: 2.2,
  // —— 天衡·天关（上杠杆） ——
  BEAM_PIVOT: [1.1, 4.80],
  // —— 齿轮系 ——
  G1: { r: 0.6, n: 20, z: -0.36, pr: 0.04 },    // 枢轴端面齿轮
  G2: { r: 0.36, n: 12, y: 2.4, pr: 0.04 },     // 天柱灯笼轮
  SHAFT_Z: 0,
  SHAFT_Y: 5.6,
  PIN: { r: 0.54, n: 18, y: 1.86, pr: 0.041 },  // 天柱下拨轮
  RING: { r: 0.81, n: 27, pr: 0.041 },          // 昼夜机轮齿圈
  DAY_Z: 1.35,
  LAT: 34.8 * DEG,
  GLOBE: [0, 7.25, -1.2],
  GLOBE_R: 0.76,
  ARM: [0, 10.05, -1.2],
  ARM_R: 0.98,
  BEV: { n1: 10, n2: 15, p: 0.16, pr: 0.035 },
  // —— 报时木人 ——
  HINGE_Y: 1.75,
  STRIKERS: [
    { name: 'bell',  x: 0.72,  zr: 1.24, row: 1.10, tip: 1.045, R: 1.46, lift: 52 },
    { name: 'drum',  x: 0.0,   zr: 1.53, row: 0.95, tip: 0.895, R: 1.60 },
    { name: 'chime', x: -0.72, zr: 1.46, row: 0.80, tip: 0.745, R: 1.82 },
  ],
  ARM_LEN: 0.40,
  MALLET_Z: 0.16,
  BALL_R: 0.033,
  SUMP_Y: 0.62,
};

// 锥齿轮（销齿）几何：节锥顶点在天柱轴线上
export function bevel(center) {
  const s = L.LAT, sin = Math.sin(s), cos = Math.cos(s);
  const t = (center[2] - L.SHAFT_Z) / cos;       // <0：沿极轴南端到天柱
  const apexY = center[1] + t * sin;
  const sum = Math.PI / 2 - s;                   // 两轴夹角
  const { n1, n2, p } = L.BEV;
  const r1 = (n1 * p) / TAU, r2 = (n2 * p) / TAU;
  const d1 = Math.atan2(Math.sin(sum), n2 / n1 + Math.cos(sum));
  const d2 = sum - d1;
  const M = r1 / Math.sin(d1);
  return {
    apexY, r1, r2, d1, d2, M, h1: M * Math.cos(d1), h2: M * Math.cos(d2),
    axis: [0, sin, -cos], e1: [0, cos, sin],
  };
}
