/** 武器数据表：新增武器只需在 WEAPONS 加一条，并在 render/weaponModels.ts 注册外形。 */
export type WeaponId = 'harrow' | 'lancet' | 'longcall' | 'minnow' | 'hush' | 'anvil' | 'knife';
export type Slot = 'primary' | 'secondary' | 'melee';
export type SoundProfile =
  | 'rifleHeavy' | 'rifleLight' | 'sniper' | 'pistolSnap' | 'pistolQuiet' | 'pistolHeavy' | 'knife';

export interface WeaponDef {
  id: WeaponId;
  name: string;
  /** 玩法定位说明 */
  role: string;
  slot: Slot;
  damage: number;
  /** 有护甲时保留的伤害比例 */
  armorPen: number;
  rpm: number;
  auto: boolean;
  mag: number;
  reserve: number;
  reloadTime: number;
  drawTime: number;
  /** 移动速度倍率 */
  mobility: number;
  range: number;
  /** 每 10 米的伤害衰减倍率 */
  falloff: number;
  /** 散布，单位弧度 */
  spread: {
    base: number;
    perShot: number;
    max: number;
    /** 全速移动附加 */
    move: number;
    /** 空中附加 */
    air: number;
    /** 未开镜附加（仅狙击） */
    unscoped: number;
    /** 每秒恢复量 */
    recover: number;
  };
  recoil: {
    /** 每发上扬（弧度） */
    pitch: number;
    /** 每发水平抖动 */
    yaw: number;
    max: number;
    /** 指数回复速度 */
    recover: number;
  };
  /** 右键开镜各档 FOV；空数组表示没有瞄准镜 */
  scopeFov: number[];
  sound: SoundProfile;
}

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  harrow: {
    id: 'harrow', name: 'VK-7 耙', role: '高伤害 · 强后坐力步枪', slot: 'primary',
    damage: 40, armorPen: 0.78, rpm: 600, auto: true, mag: 30, reserve: 90, reloadTime: 2.5, drawTime: 0.9,
    mobility: 0.88, range: 120, falloff: 0.985,
    spread: { base: 0.0035, perShot: 0.0068, max: 0.062, move: 0.07, air: 0.13, unscoped: 0, recover: 0.095 },
    recoil: { pitch: 0.0215, yaw: 0.0105, max: 0.2, recover: 5.2 },
    scopeFov: [], sound: 'rifleHeavy',
  },
  lancet: {
    id: 'lancet', name: 'MR-4 柳叶', role: '低后坐 · 高射速步枪', slot: 'primary',
    damage: 32, armorPen: 0.72, rpm: 750, auto: true, mag: 30, reserve: 90, reloadTime: 2.9, drawTime: 0.9,
    mobility: 0.91, range: 120, falloff: 0.98,
    spread: { base: 0.003, perShot: 0.0031, max: 0.034, move: 0.058, air: 0.12, unscoped: 0, recover: 0.095 },
    recoil: { pitch: 0.0088, yaw: 0.0042, max: 0.1, recover: 6.5 },
    scopeFov: [], sound: 'rifleLight',
  },
  longcall: {
    id: 'longcall', name: 'LR-90 远唤', role: '单发致命 · 栓动狙击', slot: 'primary',
    damage: 146, armorPen: 0.97, rpm: 40, auto: false, mag: 5, reserve: 25, reloadTime: 3.4, drawTime: 1.2,
    mobility: 0.78, range: 200, falloff: 0.995,
    spread: { base: 0.0006, perShot: 0.02, max: 0.05, move: 0.09, air: 0.16, unscoped: 0.075, recover: 0.05 },
    recoil: { pitch: 0.055, yaw: 0.012, max: 0.12, recover: 4 },
    scopeFov: [26, 10], sound: 'sniper',
  },
  minnow: {
    id: 'minnow', name: 'P9 鲦鱼', role: '攻方默认手枪 · 大弹匣', slot: 'secondary',
    damage: 22, armorPen: 0.5, rpm: 400, auto: false, mag: 20, reserve: 80, reloadTime: 2.1, drawTime: 0.6,
    mobility: 1, range: 80, falloff: 0.94,
    spread: { base: 0.0075, perShot: 0.009, max: 0.05, move: 0.022, air: 0.09, unscoped: 0, recover: 0.09 },
    recoil: { pitch: 0.011, yaw: 0.005, max: 0.08, recover: 7 },
    scopeFov: [], sound: 'pistolSnap',
  },
  hush: {
    id: 'hush', name: 'C45 噤声', role: '守方默认手枪 · 消音精准', slot: 'secondary',
    damage: 26, armorPen: 0.52, rpm: 340, auto: false, mag: 12, reserve: 36, reloadTime: 2.1, drawTime: 0.6,
    mobility: 1, range: 80, falloff: 0.95,
    spread: { base: 0.0045, perShot: 0.0095, max: 0.045, move: 0.026, air: 0.09, unscoped: 0, recover: 0.085 },
    recoil: { pitch: 0.013, yaw: 0.004, max: 0.08, recover: 7 },
    scopeFov: [], sound: 'pistolQuiet',
  },
  anvil: {
    id: 'anvil', name: 'HC-50 铁砧', role: '重型手枪 · 仅 7 发', slot: 'secondary',
    damage: 30, armorPen: 0.9, rpm: 200, auto: false, mag: 7, reserve: 35, reloadTime: 2.3, drawTime: 0.8,
    mobility: 0.95, range: 90, falloff: 0.965,
    spread: { base: 0.005, perShot: 0.032, max: 0.08, move: 0.05, air: 0.13, unscoped: 0, recover: 0.08 },
    recoil: { pitch: 0.042, yaw: 0.012, max: 0.13, recover: 5 },
    scopeFov: [], sound: 'pistolHeavy',
  },
  knife: {
    id: 'knife', name: '盐铲刀', role: '近战 · 背刺双倍', slot: 'melee',
    damage: 45, armorPen: 0.85, rpm: 110, auto: true, mag: 0, reserve: 0, reloadTime: 0, drawTime: 0.4,
    mobility: 1.08, range: 1.9, falloff: 1,
    spread: { base: 0, perShot: 0, max: 0, move: 0, air: 0, unscoped: 0, recover: 1 },
    recoil: { pitch: 0, yaw: 0, max: 0, recover: 8 },
    scopeFov: [], sound: 'knife',
  },
};

export type HitZone = 'head' | 'chest' | 'stomach' | 'arm' | 'leg';
/** 胸部为身体基准 1.0，爆头恰为其两倍 */
export const ZONE_MULT: Record<HitZone, number> = { head: 2, chest: 1, stomach: 0.9, arm: 0.75, leg: 0.6 };

export interface DamageResult { hp: number; armor: number }

export function computeDamage(
  w: WeaponDef, zone: HitZone, distance: number, armor: number, helmet: boolean, scale = 1,
): DamageResult {
  const raw = w.damage * scale * ZONE_MULT[zone] * Math.pow(w.falloff, distance / 10);
  // 腿部不受护甲保护；头部需要头盔
  const covered = armor > 0 && zone !== 'leg' && (zone !== 'head' || helmet);
  if (!covered) return { hp: Math.round(raw), armor: 0 };
  const hp = raw * w.armorPen;
  return { hp: Math.round(hp), armor: Math.min(armor, Math.max(1, Math.round((raw - hp) * 0.5 + raw * 0.1))) };
}
