import type { Slot } from './types.ts';

export interface WeaponDef {
  id: string;
  name: string;
  slot: Slot;
  auto: boolean;
  /** 基础伤害（胸部、无甲、近距离） */
  damage: number;
  /** 射速（发/分钟） */
  rpm: number;
  mag: number;
  reserve: number;
  reloadTime: number;
  /** 基础扩散（度） */
  spreadHip: number;
  /** 开镜扩散（度），仅狙击 */
  spreadScoped: number;
  /** 连射最大附加扩散（度） */
  bloomMax: number;
  /** 每发增加 bloom (0..1) */
  bloomPerShot: number;
  /** bloom 衰减速度 /s */
  bloomDecay: number;
  /** 移动附加扩散（度） */
  moveSpread: number;
  /** 空中附加扩散（度） */
  airSpread: number;
  /** 每发视角上扬（弧度） */
  recoilPitch: number;
  /** 每发视角随机偏航（弧度） */
  recoilYaw: number;
  /** 开镜时间（秒），>0 表示可开镜 */
  scopeTime: number;
  /** 开镜视野 */
  zoomFov: number;
  /** 移速系数 */
  moveSpeed: number;
  /** 射程伤害衰减 */
  falloffStart: number;
  falloffEnd: number;
  falloffMin: number;
  /** 近战攻击距离（>0 表示近战武器） */
  meleeRange: number;
  price: number;
}

export const WEAPONS: Record<string, WeaponDef> = {
  ak47: {
    id: 'ak47', name: 'AK-47', slot: 'primary', auto: true,
    damage: 33, rpm: 600, mag: 30, reserve: 90, reloadTime: 2.4,
    spreadHip: 0.75, spreadScoped: 0, bloomMax: 4.2, bloomPerShot: 0.16, bloomDecay: 2.6,
    moveSpread: 2.4, airSpread: 6, recoilPitch: 0.0125, recoilYaw: 0.007,
    scopeTime: 0, zoomFov: 0, moveSpeed: 0.92,
    falloffStart: 18, falloffEnd: 48, falloffMin: 0.72, meleeRange: 0, price: 2700,
  },
  m4a4: {
    id: 'm4a4', name: 'M4A4', slot: 'primary', auto: true,
    damage: 31, rpm: 666, mag: 30, reserve: 90, reloadTime: 2.3,
    spreadHip: 0.55, spreadScoped: 0, bloomMax: 2.4, bloomPerShot: 0.1, bloomDecay: 3.2,
    moveSpread: 2.0, airSpread: 5, recoilPitch: 0.0072, recoilYaw: 0.0038,
    scopeTime: 0, zoomFov: 0, moveSpeed: 0.94,
    falloffStart: 20, falloffEnd: 50, falloffMin: 0.75, meleeRange: 0, price: 2900,
  },
  awp: {
    id: 'awp', name: 'AWP', slot: 'primary', auto: false,
    damage: 115, rpm: 41, mag: 10, reserve: 30, reloadTime: 3.2,
    spreadHip: 5.5, spreadScoped: 0.04, bloomMax: 0, bloomPerShot: 0, bloomDecay: 3,
    moveSpread: 3.0, airSpread: 8, recoilPitch: 0.055, recoilYaw: 0.02,
    scopeTime: 0.4, zoomFov: 16, moveSpeed: 0.87,
    falloffStart: 40, falloffEnd: 90, falloffMin: 0.85, meleeRange: 0, price: 4750,
  },
  glock: {
    id: 'glock', name: 'Glock-18', slot: 'secondary', auto: true,
    damage: 26, rpm: 400, mag: 20, reserve: 120, reloadTime: 2.2,
    spreadHip: 0.95, spreadScoped: 0, bloomMax: 2.2, bloomPerShot: 0.12, bloomDecay: 3.4,
    moveSpread: 1.4, airSpread: 4, recoilPitch: 0.008, recoilYaw: 0.005,
    scopeTime: 0, zoomFov: 0, moveSpeed: 1.0,
    falloffStart: 12, falloffEnd: 34, falloffMin: 0.6, meleeRange: 0, price: 400,
  },
  usp: {
    id: 'usp', name: 'USP-S', slot: 'secondary', auto: false,
    damage: 34, rpm: 352, mag: 12, reserve: 48, reloadTime: 2.2,
    spreadHip: 0.7, spreadScoped: 0, bloomMax: 2.0, bloomPerShot: 0.14, bloomDecay: 3.4,
    moveSpread: 1.4, airSpread: 4, recoilPitch: 0.009, recoilYaw: 0.004,
    scopeTime: 0, zoomFov: 0, moveSpeed: 1.0,
    falloffStart: 14, falloffEnd: 38, falloffMin: 0.62, meleeRange: 0, price: 500,
  },
  deagle: {
    id: 'deagle', name: 'Desert Eagle', slot: 'secondary', auto: false,
    damage: 53, rpm: 270, mag: 7, reserve: 35, reloadTime: 2.2,
    spreadHip: 0.85, spreadScoped: 0, bloomMax: 3.2, bloomPerShot: 0.3, bloomDecay: 2.8,
    moveSpread: 2.2, airSpread: 5, recoilPitch: 0.022, recoilYaw: 0.01,
    scopeTime: 0, zoomFov: 0, moveSpeed: 0.98,
    falloffStart: 16, falloffEnd: 42, falloffMin: 0.65, meleeRange: 0, price: 700,
  },
  knife: {
    id: 'knife', name: 'Knife', slot: 'melee', auto: true,
    damage: 40, rpm: 90, mag: Infinity, reserve: Infinity, reloadTime: 0,
    spreadHip: 0, spreadScoped: 0, bloomMax: 0, bloomPerShot: 0, bloomDecay: 1,
    moveSpread: 0, airSpread: 0, recoilPitch: 0, recoilYaw: 0,
    scopeTime: 0, zoomFov: 0, moveSpeed: 1.08,
    falloffStart: 999, falloffEnd: 1000, falloffMin: 1, meleeRange: 2.2, price: 0,
  },
};

export function makeWeaponInstance(id: string) {
  const def = WEAPONS[id];
  return {
    def,
    mag: def.mag,
    reserve: def.reserve,
    /** 开火冷却剩余秒数 */
    cooldown: 0,
    /** 换弹剩余秒数，<=0 表示未在换弹 */
    reloading: 0,
    /** 连射 bloom 0..1 */
    bloom: 0,
  };
}

export type WeaponInstance = ReturnType<typeof makeWeaponInstance>;

export function fireInterval(def: WeaponDef): number {
  return 60 / def.rpm;
}

/** 距离伤害衰减系数 */
export function falloffMult(def: WeaponDef, dist: number): number {
  if (dist <= def.falloffStart) return 1;
  if (dist >= def.falloffEnd) return def.falloffMin;
  const t = (dist - def.falloffStart) / (def.falloffEnd - def.falloffStart);
  return 1 - t * (1 - def.falloffMin);
}
