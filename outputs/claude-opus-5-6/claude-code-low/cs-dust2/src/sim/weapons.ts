export type Slot = 'primary' | 'secondary' | 'melee';
export type WeaponId = 'kr7' | 'vx4' | 'lr90' | 'wren' | 'hush' | 'basilisk' | 'fang';

export interface WeaponDef {
  id: WeaponId; name: string; role: string; slot: Slot;
  damage: number; rpm: number; auto: boolean; mag: number; reserve: number; reload: number; draw: number;
  /** 护甲穿透：命中护甲后保留的伤害比例 */
  armorPen: number;
  /** 每 25m 的伤害保留比例 */
  falloff: number;
  /** 弧度：静止散布 / 移动附加 / 每发扩散 / 扩散上限 / 每秒恢复 */
  spread: { base: number; move: number; shot: number; max: number; recover: number };
  /** 弧度：每发上扬 / 水平摆动 */
  recoil: { up: number; side: number };
  speed: number;
  scope?: { fov: number; base: number };
  range?: number;
}

/** 新增武器：在此加一条数据，并在 render/weaponModels.ts 加外形、audio/sfx.ts 加音色 */
export const WEAPONS: Record<WeaponId, WeaponDef> = {
  kr7: {
    id: 'kr7', name: 'KR-7 热风', role: '重型突击步枪', slot: 'primary',
    damage: 38, rpm: 600, auto: true, mag: 30, reserve: 90, reload: 2.5, draw: 0.7, armorPen: 0.78, falloff: 0.97,
    spread: { base: 0.0035, move: 0.05, shot: 0.0062, max: 0.055, recover: 0.09 }, recoil: { up: 0.023, side: 0.013 }, speed: 4.7,
  },
  vx4: {
    id: 'vx4', name: 'VX-4 翠鸟', role: '高射速步枪', slot: 'primary',
    damage: 32, rpm: 750, auto: true, mag: 30, reserve: 90, reload: 2.9, draw: 0.65, armorPen: 0.7, falloff: 0.96,
    spread: { base: 0.003, move: 0.045, shot: 0.0026, max: 0.024, recover: 0.1 }, recoil: { up: 0.0092, side: 0.0045 }, speed: 4.9,
  },
  lr90: {
    id: 'lr90', name: 'LR-90 巨碑', role: '栓动狙击枪', slot: 'primary',
    damage: 140, rpm: 41, auto: false, mag: 5, reserve: 25, reload: 3.6, draw: 1.1, armorPen: 0.975, falloff: 0.99,
    spread: { base: 0.055, move: 0.09, shot: 0.02, max: 0.05, recover: 0.05 }, recoil: { up: 0.06, side: 0.01 }, speed: 4.3,
    scope: { fov: 17, base: 0.0004 },
  },
  wren: {
    id: 'wren', name: 'P9 鹪鹩', role: '攻方默认手枪', slot: 'secondary',
    damage: 22, rpm: 400, auto: false, mag: 20, reserve: 80, reload: 2.1, draw: 0.45, armorPen: 0.5, falloff: 0.88,
    spread: { base: 0.007, move: 0.018, shot: 0.007, max: 0.045, recover: 0.11 }, recoil: { up: 0.008, side: 0.004 }, speed: 5.1,
  },
  hush: {
    id: 'hush', name: 'S45 静默', role: '守方默认手枪', slot: 'secondary',
    damage: 25, rpm: 352, auto: false, mag: 12, reserve: 36, reload: 2.1, draw: 0.45, armorPen: 0.52, falloff: 0.91,
    spread: { base: 0.0045, move: 0.02, shot: 0.0085, max: 0.05, recover: 0.12 }, recoil: { up: 0.01, side: 0.003 }, speed: 5.1,
  },
  basilisk: {
    id: 'basilisk', name: 'H50 蛇怪', role: '大口径手枪', slot: 'secondary',
    damage: 30, rpm: 200, auto: false, mag: 7, reserve: 35, reload: 2.2, draw: 0.6, armorPen: 0.9, falloff: 0.88,
    spread: { base: 0.005, move: 0.05, shot: 0.03, max: 0.08, recover: 0.11 }, recoil: { up: 0.038, side: 0.01 }, speed: 5,
  },
  fang: {
    id: 'fang', name: '弯牙短刃', role: '近战', slot: 'melee',
    damage: 40, rpm: 110, auto: true, mag: 0, reserve: 0, reload: 0, draw: 0.35, armorPen: 0.85, falloff: 1,
    spread: { base: 0, move: 0, shot: 0, max: 0, recover: 1 }, recoil: { up: 0, side: 0 }, speed: 5.5, range: 1.9,
  },
};
export const PRIMARIES: WeaponId[] = ['kr7', 'vx4', 'lr90'];
export const SIDEARMS: WeaponId[] = ['wren', 'hush', 'basilisk'];

export type HitGroup = 'head' | 'chest' | 'belly' | 'arm' | 'leg';
/** 爆头恰为胸部（身体基准）的两倍 */
export const HIT_MULT: Record<HitGroup, number> = { head: 2, chest: 1, belly: 0.9, arm: 0.75, leg: 0.65 };

export interface WeaponState { def: WeaponDef; mag: number; reserve: number }
export const makeWeapon = (id: WeaponId): WeaponState => ({ def: WEAPONS[id], mag: WEAPONS[id].mag, reserve: WEAPONS[id].reserve });
