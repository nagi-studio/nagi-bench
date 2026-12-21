/**
 * 数据驱动的武器表。新增武器只需：在这里加一条 + 在 render/weaponMeshes.ts 加一个造型。
 */
export type WeaponId = 'ak47' | 'm4a4' | 'awp' | 'glock' | 'usp' | 'deagle' | 'knife';
export type Slot = 'primary' | 'secondary' | 'melee';
export type HitPart = 'head' | 'chest' | 'stomach' | 'arm' | 'leg';
export type Team = 'T' | 'CT';

export interface WeaponDef {
  id: WeaponId;
  name: string;
  slot: Slot;
  /** 胸部基准伤害 */
  damage: number;
  rpm: number;
  auto: boolean;
  mag: number;
  reserve: number;
  reload: number;
  draw: number;
  /** 命中有甲部位时穿透到生命值的比例 */
  armorPen: number;
  /** 每 12.7m 的伤害保留率 */
  falloff: number;
  range: number;
  moveSpeed: number;
  spread: {
    base: number;
    move: number;
    air: number;
    crouchMul: number;
    /** 每发增加的扩散、上限、恢复速度(1/s) */
    shot: number;
    max: number;
    recover: number;
  };
  recoil: {
    /** 每发上扬 / 横摆 (rad) */
    up: number;
    side: number;
    /** 后坐力回正速度 (1/s) */
    recover: number;
    /** 手持模型后座位移 */
    kick: number;
  };
  scope?: { fov: number[]; spread: number; moveSpeed: number };
}

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  ak47: {
    id: 'ak47', name: 'AK-47', slot: 'primary', damage: 38, rpm: 600, auto: true, mag: 30, reserve: 90,
    reload: 2.45, draw: 0.8, armorPen: 0.78, falloff: 0.98, range: 200, moveSpeed: 5.0,
    spread: { base: 0.0022, move: 0.05, air: 0.12, crouchMul: 0.75, shot: 0.0062, max: 0.05, recover: 4.2 },
    recoil: { up: 0.03, side: 0.0135, recover: 3.6, kick: 0.055 },
  },
  m4a4: {
    id: 'm4a4', name: 'M4A4', slot: 'primary', damage: 31, rpm: 800, auto: true, mag: 30, reserve: 90,
    reload: 2.9, draw: 0.8, armorPen: 0.72, falloff: 0.97, range: 200, moveSpeed: 5.2,
    spread: { base: 0.002, move: 0.042, air: 0.11, crouchMul: 0.75, shot: 0.0026, max: 0.026, recover: 6 },
    recoil: { up: 0.0105, side: 0.0042, recover: 5.2, kick: 0.03 },
  },
  awp: {
    id: 'awp', name: 'AWP', slot: 'primary', damage: 185, rpm: 41, auto: false, mag: 5, reserve: 30,
    reload: 3.5, draw: 1.1, armorPen: 0.975, falloff: 0.995, range: 300, moveSpeed: 4.6,
    spread: { base: 0.055, move: 0.09, air: 0.16, crouchMul: 0.85, shot: 0.03, max: 0.09, recover: 3 },
    recoil: { up: 0.05, side: 0.006, recover: 4, kick: 0.13 },
    scope: { fov: [32, 12], spread: 0.0004, moveSpeed: 2.6 },
  },
  glock: {
    id: 'glock', name: 'Glock-18', slot: 'secondary', damage: 21, rpm: 400, auto: false, mag: 20, reserve: 120,
    reload: 2.0, draw: 0.5, armorPen: 0.5, falloff: 0.9, range: 120, moveSpeed: 5.6,
    spread: { base: 0.006, move: 0.017, air: 0.07, crouchMul: 0.8, shot: 0.0085, max: 0.05, recover: 7 },
    recoil: { up: 0.011, side: 0.004, recover: 7, kick: 0.035 },
  },
  usp: {
    id: 'usp', name: 'USP', slot: 'secondary', damage: 25, rpm: 330, auto: false, mag: 12, reserve: 48,
    reload: 2.1, draw: 0.5, armorPen: 0.55, falloff: 0.93, range: 120, moveSpeed: 5.6,
    spread: { base: 0.0042, move: 0.02, air: 0.075, crouchMul: 0.8, shot: 0.009, max: 0.05, recover: 7 },
    recoil: { up: 0.012, side: 0.003, recover: 7, kick: 0.032 },
  },
  deagle: {
    id: 'deagle', name: 'Desert Eagle', slot: 'secondary', damage: 29, rpm: 225, auto: false, mag: 7, reserve: 35,
    reload: 2.2, draw: 0.6, armorPen: 0.7, falloff: 0.95, range: 150, moveSpeed: 5.4,
    spread: { base: 0.0038, move: 0.05, air: 0.12, crouchMul: 0.8, shot: 0.03, max: 0.07, recover: 4.5 },
    recoil: { up: 0.042, side: 0.008, recover: 5, kick: 0.09 },
  },
  knife: {
    id: 'knife', name: '盐工刀', slot: 'melee', damage: 40, rpm: 130, auto: true, mag: 0, reserve: 0,
    reload: 0, draw: 0.35, armorPen: 0.85, falloff: 1, range: 1.9, moveSpeed: 5.9,
    spread: { base: 0, move: 0, air: 0, crouchMul: 1, shot: 0, max: 0, recover: 1 },
    recoil: { up: 0, side: 0, recover: 8, kick: 0 },
  },
};

/** 分区倍率：头部恰为身体（胸部）的两倍 */
export const PART_MUL: Record<HitPart, number> = { head: 2, chest: 1, stomach: 0.9, arm: 0.75, leg: 0.6 };
export const PART_LABEL: Record<HitPart, string> = { head: '头部', chest: '胸部', stomach: '腹部', arm: '手臂', leg: '腿部' };

export const DEFAULT_PISTOL: Record<Team, WeaponId> = { T: 'glock', CT: 'usp' };
export const DEFAULT_RIFLE: Record<Team, WeaponId> = { T: 'ak47', CT: 'm4a4' };

export interface DamageResult {
  hp: number;
  armor: number;
}

/** 头部需要头盔、腿部不受甲保护；其余部位吃护甲减伤 */
export function computeDamage(
  def: WeaponDef, part: HitPart, distance: number, armor: number, helmet: boolean,
): DamageResult {
  const raw = def.damage * PART_MUL[part] * Math.pow(def.falloff, distance / 12.7);
  const covered = armor > 0 && (part === 'head' ? helmet : part !== 'leg');
  if (!covered) return { hp: Math.max(1, Math.round(raw)), armor: 0 };
  const through = raw * def.armorPen;
  let absorbed = (raw - through) * 0.5;
  let hp = through;
  if (absorbed > armor) {
    hp += (absorbed - armor) * 2;
    absorbed = armor;
  }
  return { hp: Math.max(1, Math.round(hp)), armor: Math.ceil(absorbed) };
}

export interface WeaponState {
  id: WeaponId;
  ammo: number;
  reserve: number;
}
export const newWeapon = (id: WeaponId): WeaponState => ({ id, ammo: WEAPONS[id].mag, reserve: WEAPONS[id].reserve });
