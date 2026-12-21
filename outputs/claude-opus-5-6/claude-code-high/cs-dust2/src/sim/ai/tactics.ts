import type { Rng } from '../../core/math';
import type { SiteId, Spot } from '../../map/level';
import type { Actor } from '../types';

export interface Waypoint {
  x: number;
  z: number;
  /** 集结点：等队友到齐或超时再继续 */
  stage?: boolean;
}

const w = (x: number, z: number, stage = false): Waypoint => ({ x, z, stage });
const s = (x: number, z: number, lx: number, lz: number): Spot => ({ x, z, lx, lz });

export const ROUTES = {
  longA: [w(11, 26), w(19, 21), w(28, 14, true), w(44, 12), w(57, 11), w(68, 12), w(77, 11.5)],
  catA: [w(26, 41), w(36, 37, true), w(35.5, 30), w(47, 30), w(60, 31), w(67.5, 24), w(75, 23)],
  midB: [w(26, 41), w(41, 40, true), w(47, 40), w(55, 39), w(66.5, 49), w(66.5, 58)],
  tunnelB: [w(11, 56), w(20, 62.5), w(33, 63, true), w(50, 65), w(60.5, 65), w(68, 66)],
  midCT: [w(26, 41), w(41, 40, true), w(47, 40), w(60, 39), w(73, 41), w(84, 34), w(85, 26)],
} satisfies Record<string, Waypoint[]>;
export type RouteId = keyof typeof ROUTES;

export interface TPlan {
  name: string;
  site: SiteId;
  routes: RouteId[];
}
/** 每个方案 5 人的路线分配；第 0 位给持包者 */
export const T_PLANS: TPlan[] = [
  { name: 'A 大推进', site: 'A', routes: ['longA', 'longA', 'longA', 'longA', 'catA'] },
  { name: 'A 区夹击', site: 'A', routes: ['longA', 'longA', 'catA', 'catA', 'longA'] },
  { name: '猫道突破', site: 'A', routes: ['catA', 'catA', 'catA', 'longA', 'midCT'] },
  { name: 'B 洞强攻', site: 'B', routes: ['tunnelB', 'tunnelB', 'tunnelB', 'tunnelB', 'tunnelB'] },
  { name: 'B 区夹击', site: 'B', routes: ['tunnelB', 'tunnelB', 'midB', 'midB', 'tunnelB'] },
];

export const HOLD: Record<'A' | 'B' | 'mid', Spot[]> = {
  A: [s(90.5, 18, 72, 13), s(79, 25, 72, 22), s(92.5, 13.5, 72, 12), s(83.5, 25, 70, 23), s(82.8, 10.2, 70, 12)],
  B: [s(84, 72.5, 62, 65), s(78, 58.2, 62, 65), s(71, 72, 62, 65), s(79.5, 69.5, 66.5, 56), s(87, 62, 66, 57)],
  mid: [s(75, 41.5, 48, 40), s(68, 23, 66, 31), s(79, 42.5, 48, 40)],
};
/** T 下包后的守包点 */
export const POSTPLANT: Record<SiteId, Spot[]> = {
  A: [s(74.5, 13, 86, 30), s(74.5, 24.5, 86, 30), s(83, 21.5, 86, 32), s(90.5, 12.5, 86, 30), s(69, 12, 82, 22)],
  B: [s(65, 71, 88, 60.5), s(70, 58.5, 88, 60.5), s(78.5, 73.3, 88, 60.5), s(66, 58, 66.5, 50), s(63.5, 65, 80, 66)],
};
/** 回防 CT 的掩护点 */
export const RETAKE: Record<SiteId, Spot[]> = {
  A: [s(86, 25, 78, 14), s(73.5, 22.5, 82, 13), s(90.5, 18, 76, 14), s(83, 26, 74, 12)],
  B: [s(86.5, 61, 70, 68), s(67, 58.5, 74, 71), s(80, 61, 68, 72), s(84, 65.5, 68, 72)],
};
export const PLANT_SPOTS: Record<SiteId, { x: number; z: number }[]> = {
  A: [{ x: 78.3, z: 21.5 }, { x: 83.3, z: 15.5 }, { x: 87.4, z: 21.5 }],
  B: [{ x: 72, z: 63 }, { x: 79.3, z: 70 }, { x: 72.5, z: 70 }],
};

export interface CTAssign {
  area: 'A' | 'B' | 'mid';
  spot: number;
}

/** 一回合的团队黑板：T 的进攻方案、CT 的站位，以及集结进度 */
export class TeamPlan {
  t: TPlan = T_PLANS[0];
  tRoute = new Map<number, RouteId>();
  plantSpot = 0;
  ct = new Map<number, CTAssign>();
  /** 到达集结点的 bot */
  staged = new Set<number>();
  rotatedAt = -99;

  roll(actors: Actor[], carrier: number, rng: Rng) {
    this.t = rng.pick(T_PLANS);
    this.plantSpot = rng.int(3);
    this.staged.clear();
    this.tRoute.clear();
    this.ct.clear();
    this.rotatedAt = -99;
    const ts = rng.shuffle(actors.filter((a) => a.team === 'T' && a.id !== carrier).map((a) => a.id));
    if (carrier >= 0) this.tRoute.set(carrier, this.t.routes[0]);
    ts.forEach((id, i) => this.tRoute.set(id, this.t.routes[(i + 1) % 5]));
    const cts = rng.shuffle(actors.filter((a) => a.team === 'CT').map((a) => a.id));
    const layout: CTAssign['area'][] = rng.pick([
      ['A', 'A', 'B', 'B', 'mid'],
      ['A', 'A', 'B', 'mid', 'B'],
      ['A', 'B', 'mid', 'mid', 'B'],
      ['A', 'A', 'A', 'B', 'B'],
    ] as const).slice();
    const used = { A: rng.int(5), B: rng.int(5), mid: rng.int(3) };
    cts.forEach((id, i) => {
      const area = layout[i % 5];
      this.ct.set(id, { area, spot: used[area]++ % HOLD[area].length });
    });
  }

  /** 真人持包去了另一个点时，全队改打那个点 */
  switchSite(site: SiteId) {
    const alt = T_PLANS.find((p) => p.site === site)!;
    this.t = { ...alt, name: `转点 ${site}` };
  }
}
