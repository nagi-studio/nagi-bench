import type { Box, CustomShape, Mat } from './physics';
import { v3, type Vec3 } from './math';

/**
 * 原创地图「盐港」。x 向东、z 向南，单位米。
 * 做法：在实心体块上“挖”出可通行矩形，剩余体块贪心合并成墙体盒子，因此不会漏缝。
 */
export const MAP_W = 104;
export const MAP_D = 84;

export interface Rect { x0: number; z0: number; x1: number; z1: number }
export type ZoneId = 'atkSpawn' | 'defSpawn' | 'long' | 'siteA' | 'mid' | 'gantry' | 'tunnel' | 'siteB' | 'link';
export interface Zone extends Rect { id: ZoneId; name: string }
export type Site = 'A' | 'B';

const Z = (id: ZoneId, name: string, x0: number, z0: number, x1: number, z1: number): Zone =>
  ({ id, name, x0, z0, x1, z1 });

export const ZONES: Zone[] = [
  Z('atkSpawn', '卸盐码头', 4, 32, 20, 56),
  Z('long', '长堤 · 坡口', 8, 16, 16, 32),
  Z('long', '长堤 · 晒盐场', 6, 6, 30, 18),
  Z('long', 'A 长堤', 30, 6, 74, 15),
  Z('siteA', 'A 点 · 盐仓', 74, 6, 100, 30),
  Z('gantry', '高架栈桥', 36, 28, 80, 34),
  Z('gantry', '栈桥阶梯', 36, 34, 44, 36),
  Z('gantry', '栈桥瞭望口', 52, 34, 62, 36),
  Z('mid', '中闸前廊', 20, 38, 30, 46),
  Z('mid', '中闸', 30, 36, 70, 50),
  Z('link', '泵站前廊', 70, 40, 78, 46),
  Z('defSpawn', '泵站', 78, 36, 102, 54),
  Z('link', '北通道', 88, 30, 96, 36),
  Z('link', '南通道', 86, 54, 94, 58),
  Z('link', '阀廊', 64, 50, 70, 58),
  Z('tunnel', '管廊坡口', 8, 56, 16, 64),
  Z('tunnel', '管廊前厅', 6, 64, 26, 78),
  Z('tunnel', 'B 管廊', 26, 68, 62, 75),
  Z('tunnel', '岔管', 44, 60, 50, 68),
  Z('tunnel', '岔管出口', 44, 60, 62, 64),
  Z('link', '竖井', 34, 50, 40, 68),
  Z('siteB', 'B 点 · 锅炉房', 62, 58, 96, 80),
];

export const PLANT: Record<Site, Rect> = {
  A: { x0: 84, z0: 9, x1: 96, z1: 20 },
  B: { x0: 74, z0: 67, x1: 88, z1: 78 },
};

export const inRect = (p: Vec3, r: Rect) => p.x >= r.x0 && p.x <= r.x1 && p.z >= r.z0 && p.z <= r.z1;
export const zoneAt = (p: Vec3): Zone | undefined => ZONES.find((z) => inRect(p, z));
export const plantSiteAt = (p: Vec3): Site | null => (inRect(p, PLANT.A) ? 'A' : inRect(p, PLANT.B) ? 'B' : null);
export const siteCenter = (s: Site): Vec3 =>
  v3((PLANT[s].x0 + PLANT[s].x1) / 2, s === 'A' ? 1 : 0, (PLANT[s].z0 + PLANT[s].z1) / 2);

export const SPAWNS = {
  atk: [v3(9, 0, 42), v3(9, 0, 46), v3(12.5, 0, 40), v3(12.5, 0, 44), v3(12.5, 0, 48)],
  def: [v3(92, 0, 44), v3(92, 0, 48), v3(88, 0, 43), v3(88, 0, 46), v3(88, 0, 49)],
  atkYaw: -Math.PI / 2,
  defYaw: Math.PI / 2,
};

/** 进攻路线（路径点会吸附到导航网格） */
export const ROUTES: Record<Site, Vec3[][]> = {
  A: [
    [v3(12, 0, 24), v3(17, 0, 13.5), v3(35, 0, 11), v3(60, 0, 11.5), v3(78, 0, 12)],
    [v3(28, 0, 39.5), v3(40, 0, 41.5), v3(40, 2.4, 32), v3(67, 2.4, 30), v3(79, 0, 32)],
  ],
  B: [
    [v3(12, 0, 60), v3(17, 0, 71), v3(32, 0, 71), v3(57, 0, 72), v3(67, 0, 71)],
    [v3(12, 0, 60), v3(17, 0, 71), v3(41, 0, 71), v3(47, 0, 64), v3(58, 0, 62), v3(67, 0, 64)],
    [v3(28, 0, 39.5), v3(44, 0, 42.5), v3(53, 0, 43), v3(67, 0, 48), v3(67, 0, 57)],
  ],
};

export interface HoldSpot { at: Vec3; look: Vec3 }
const H = (x: number, y: number, z: number, lx: number, ly: number, lz: number): HoldSpot =>
  ({ at: v3(x, y, z), look: v3(lx, ly, lz) });
/** 防守架枪点 */
export const HOLDS: Record<'A' | 'B' | 'mid', HoldSpot[]> = {
  A: [
    H(94, 1, 13, 72, 1.5, 11), H(86, 0, 25, 77, 1.5, 32), H(98, 0, 23, 76, 1.5, 12),
    H(89, 1, 17, 74, 1.5, 11), H(80, 0, 8, 45, 1.5, 11),
  ],
  mid: [H(68, 0, 48, 49, 1.5, 42.5), H(57, 2.4, 33, 42, 3.5, 31), H(66, 0, 41, 49, 1.5, 42.5)],
  B: [
    H(92, 0, 66, 62, 1.5, 71), H(72, 0, 60, 62, 1.5, 62), H(86, 0, 78.5, 62, 1.5, 71.5),
    H(82, 0, 62, 63, 1.5, 65), H(68, 0, 78.5, 60, 1.5, 71),
  ],
};

export function buildMap(): Box[] {
  const boxes: Box[] = [];
  const add = (
    x0: number, z0: number, x1: number, z1: number, y0: number, y1: number, mat: Mat, custom?: CustomShape,
  ) => boxes.push({ x0, z0, x1, z1, y0, y1, mat, custom });

  // ---------- 实心体块雕刻 + 贪心合并 ----------
  const solid = new Uint8Array(MAP_W * MAP_D).fill(1);
  for (const z of ZONES) {
    for (let j = z.z0; j < z.z1; j++) for (let i = z.x0; i < z.x1; i++) solid[j * MAP_W + i] = 0;
  }
  const heights = [6.2, 7, 5.6, 7.8, 6.6];
  let n = 0;
  for (let j = 0; j < MAP_D; j++) {
    for (let i = 0; i < MAP_W; i++) {
      if (!solid[j * MAP_W + i]) continue;
      let w = 1;
      while (i + w < MAP_W && w < 26 && solid[j * MAP_W + i + w]) w++;
      let h = 1;
      grow: while (j + h < MAP_D && h < 26) {
        for (let k = 0; k < w; k++) if (!solid[(j + h) * MAP_W + i + k]) break grow;
        h++;
      }
      for (let b = 0; b < h; b++) for (let k = 0; k < w; k++) solid[(j + b) * MAP_W + i + k] = 0;
      add(i, j, i + w, j + h, -1, heights[n % heights.length], n % 3 === 1 ? 'brick' : 'wall');
      n++;
    }
  }
  add(0, 0, MAP_W, MAP_D, -1, 0, 'ground');

  const crate = (x: number, z: number, s = 1.4, y = 0, h = s) => add(x, z, x + s, z + s, y, y + h, 'crate');
  const barrel = (x: number, z: number, y = 0) => add(x, z, x + 0.8, z + 0.8, y, y + 1.15, 'metal', 'barrel');

  // ---------- 卸盐码头 ----------
  add(4, 39, 6.6, 49, 0, 2.4, 'metal', 'boat');
  crate(16.5, 33, 1.8); crate(18.4, 33, 1.4); barrel(17, 53); barrel(18, 53.6);
  add(24, 41, 26, 44, 0, 2.5, 'metal'); // 遮断两方出生点的直视线

  // ---------- 长堤 ----------
  crate(8, 22, 1.6); barrel(14.8, 27);
  add(19.5, 7.5, 24, 12, 0, 1.7, 'salt', 'heap');
  crate(9, 7, 1.5); crate(26, 15.5, 1.6);
  add(29, 6, 30.5, 9, 0, 5, 'concrete');
  add(40, 6, 46, 8.5, 0, 2.6, 'metal');
  crate(54, 12.9, 1.8); crate(55.9, 13.4, 1.4);
  add(61.5, 6, 62.3, 9.6, 0, 1.15, 'concrete');
  add(68.5, 12.8, 70.5, 15, 0, 2.2, 'metal');

  // ---------- A 点 ----------
  add(84, 9, 96, 20, 0, 1, 'concrete');
  add(83, 11.5, 84, 17.5, 0, 0.5, 'concrete');
  add(87, 20, 93, 21, 0, 0.5, 'concrete');
  add(96, 11, 97, 16, 0, 0.5, 'concrete');
  crate(90.5, 10, 1.8, 1); crate(86, 17, 1.4, 1); crate(92.8, 16.4, 1.3, 1);
  add(75.5, 20, 78, 25.5, 0, 2.6, 'metal');
  crate(95.5, 26, 1.8); barrel(97.5, 26.4); barrel(75, 7);

  // ---------- 高架栈桥（2.4m） ----------
  add(36, 28, 70, 34, 0, 2.4, 'metal');
  add(36, 34, 37, 36, 0, 2.4, 'concrete');
  add(43, 34, 44, 36, 0, 2.4, 'concrete');
  for (let i = 0; i < 7; i++) {
    add(37, 40 - (i + 1) * (6 / 7), 43, 40 - i * (6 / 7), 0, (i + 1) * 0.3, 'concrete');
    add(70 + i * (6 / 7), 28, 70 + (i + 1) * (6 / 7), 34, 0, 2.4 - (i + 1) * 0.3, 'concrete');
  }
  add(52, 34, 62, 36, 0, 2.4, 'metal');
  add(52, 35.75, 62, 36, 2.4, 3.35, 'door');
  crate(48, 28, 1.4, 2.4, 1.2); crate(63.5, 32.6, 1.4, 2.4, 1.1);

  // ---------- 中闸：可穿过的双扇闸门 ----------
  add(47, 36, 49, 41, 0, 6, 'concrete');
  add(47, 45, 49, 50, 0, 6, 'concrete');
  add(47, 41, 49, 45, 3.2, 6, 'concrete');
  add(49, 41, 51, 41.16, 0, 3.1, 'door'); // 全开的门扇
  add(47.92, 43.9, 48.08, 45, 0, 3.1, 'door'); // 半掩的门扇
  crate(31, 47.4, 1.8); barrel(33, 48.6); crate(43.5, 46.8, 1.6);
  crate(57, 45, 1.8); crate(65.8, 37, 1.8); barrel(60.5, 37);
  add(73, 42, 75, 44, 0, 2.4, 'metal');

  // ---------- 泵站 / 通道 ----------
  add(95, 37.5, 99.5, 42, 0, 3, 'machine', 'pump');
  crate(80, 51, 1.8); crate(81.9, 51.6, 1.4); crate(88, 31, 1.4); crate(64, 53, 1.3);

  // ---------- B 点 ----------
  add(75.5, 61.5, 79.5, 65.5, 0, 4.2, 'machine', 'boiler');
  crate(69.5, 74.5, 1.8); crate(71.4, 75, 1.3); crate(82, 72, 1.8);
  add(85, 69.4, 91, 70, 0, 1.15, 'concrete');
  add(89.8, 61, 95, 63.4, 0, 2.6, 'metal');
  crate(63, 77.4, 2.2); barrel(94.6, 78.6); barrel(76, 78.8);

  // ---------- 管廊 ----------
  crate(22.5, 64.5, 1.8); barrel(7, 76.8); barrel(7.9, 76.4);
  crate(36, 73.4, 1.6); crate(52, 68, 1.4);
  add(25, 67, 62, 76, 3.8, 4.4, 'roof');
  add(43, 59, 62, 67, 3.8, 4.4, 'roof');
  add(33, 58, 41, 67, 3.8, 4.4, 'roof');
  return boxes;
}
