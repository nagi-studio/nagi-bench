// 全片共用的几何布局(单位:米;枢轮直径、台高取接近《新仪象法要》的量级)
// 坐标:x 向右(枢轮轴方向),y 向上,z 朝观众。枢轮在 y-z 平面内转动。
export const D2R = Math.PI / 180;
export const XW = -2.3;            // 枢轮所在平面
export const YW = 2.35;            // 枢轮轴高
export const N_SCOOP = 36;         // 三十六只受水壶
export const STEP = (2 * Math.PI) / N_SCOOP;

export const R_HINGE = 1.55;       // 受水壶铰点半径
export const PHI_FILL = 25 * D2R;  // 受水位置(自 +z 起向上量)
export const PHI_LEVEL = 12 * D2R; // 壶口水平时的位置
export const SAG = 15 * D2R;       // 壶身可下沉的角度
export const SCOOP_HALF_W = 0.2;
// 受水壶截面(壶局部坐标:[向外 z, 向上 y]),逆时针
export const SCOOP_POLY = [[0.03, -0.16], [0.24, -0.16], [0.31, 0.03], [0.0, 0.06]];
export const LIP = { z: 0.33, y: 0.02, hz: 0.035, hy: 0.008 };

export const XE = XW - 0.36;       // 擒纵机构(天衡、格叉)所在平面
export const R_PIN = 1.6;          // 轮侧止销半径
export const PIN_R = 0.02;

export const rotZY = (z, y, th) => {
  // 绕 +x 转 th:z→z cos + y sin ; y→y cos − z sin
  const c = Math.cos(th), s = Math.sin(th);
  return [z * c + y * s, y * c - z * s];
};
export const polar = (r, phi) => [r * Math.cos(phi), r * Math.sin(phi)];

// 受水位置上,壶唇下缘的位置(轮心坐标)
const hz = polar(R_HINGE, PHI_FILL);
const lip = rotZY(LIP.z + 0.026, LIP.y - LIP.hy - 0.026, PHI_LEVEL - PHI_FILL + 0.02);
export const FORK_TIP = [hz[0] + lip[0], hz[1] + lip[1]];
export const FORK_L = 0.62;
export const FORK_A = 35 * D2R;
export const FORK_P = [FORK_TIP[0] + FORK_L * Math.cos(FORK_A), FORK_TIP[1] + FORK_L * Math.sin(FORK_A)];
export const FORK_ROPE = [-0.5, -0.1]; // 天条挂点,相对格叉支点
export const FORK_W = [0.4, 0.0];      // 枢权(配重)相对支点

export const BEAM_Q = [1.05, 2.08];     // 天衡支点
export const STOP_C = polar(R_PIN, 89 * D2R); // 天关挡住止销时,止销的位置
export const BEAM_ROPE = [0.84, 0.02];  // 天条上端,相对天衡支点
export const STREAM_Z = hz[0] + 0.243;  // 水柱落点
export const STREAM_Y = 1.42;           // 出水口高(相对轮轴)

// 齿轮
export const XG = -1.45;                // 地毂(立轮)平面
export const G1 = { r: 0.45, n: 16, pin: 0.036 };
export const X2 = XG + 0.62;            // 天柱
export const G2 = { r: 0.325, n: 14, bar: 0.03 };
export const G3 = { r: 1.3, n: 56, peg: 0.03 };
export const MESH_A = 25 * D2R;
export const XJ = X2 + (G2.r + G3.r) * Math.cos(MESH_A); // 机轮轴
export const ZJ = (G2.r + G3.r) * Math.sin(MESH_A);
export const Y_G1 = YW - G1.r;
export const Y_G2 = 4.95;

// 浑象(天球)
export const GLOBE = { r: 0.72, ring: 0.9, n: 56, tilt: 35 * D2R };
export const GP = { r: 0.225, n: 14 };
export const Y_GP = 6.25;

// 木阁第一层:报时木人
export const Y_DECK = 0.62;
export const Y_SH = Y_DECK + 0.56;  // 肩高
export const JACKS = [
  { key: 'ling', psi: -42 * D2R, track: 0.74, tail: 0.085, bite: 0.018 },  // 时初 摇铃 绯衣
  { key: 'gu', psi: 0, track: 0.94, tail: 0.06, bite: 0.0115 },            // 每刻 击鼓 绿衣
  { key: 'zhong', psi: 42 * D2R, track: 0.84, tail: 0.085, bite: 0.018 },  // 时正 扣钟 紫衣
];
export const R_JACK = 1.12;
export const PEG_PHASE = 7.5;       // 第一枚拨牙与木人的夹角(度)
export const PEG_R = 0.008;
