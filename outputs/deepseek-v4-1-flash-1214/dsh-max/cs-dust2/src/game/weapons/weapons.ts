import type { HitZone, KillWeapon, Team, WeaponDef, WeaponId, WeaponInstance, WeaponSlot } from '../types';

/**
 * Hit-zone multipliers. Chest = 1.0 (the reference "body" hit), head = 2.0 exactly
 * (headshots deal twice chest damage), other zones scale down from there.
 */
export const ZONE_MULTIPLIERS: Record<HitZone, number> = {
  head: 2.0,
  chest: 1.0,
  stomach: 0.85,
  arms: 0.75,
  legs: 0.7,
};

export const ZONE_LABELS: Record<HitZone, string> = {
  head: '头部',
  chest: '胸部',
  stomach: '腹部',
  arms: '手臂',
  legs: '腿部',
};

export interface HitboxPart {
  zone: HitZone;
  /** center offset x from character root, half extents */
  cx: number;
  cz: number;
  hx: number;
  hy: number;
  hz: number;
  yMin: number;
  yMax: number;
}

/** Non-overlapping humanoid hitboxes (world AABBs around a character at feet level). */
export const HITBOX_PARTS: HitboxPart[] = [
  { zone: 'head', cx: 0, cz: 0, hx: 0.14, hy: 0.145, hz: 0.14, yMin: 1.55, yMax: 1.84 },
  { zone: 'chest', cx: 0, cz: 0, hx: 0.24, hy: 0.185, hz: 0.17, yMin: 1.18, yMax: 1.55 },
  { zone: 'stomach', cx: 0, cz: 0, hx: 0.21, hy: 0.125, hz: 0.16, yMin: 0.93, yMax: 1.18 },
  { zone: 'arms', cx: 0.335, cz: 0, hx: 0.085, hy: 0.25, hz: 0.125, yMin: 1.02, yMax: 1.52 },
  { zone: 'arms', cx: -0.335, cz: 0, hx: 0.085, hy: 0.25, hz: 0.125, yMin: 1.02, yMax: 1.52 },
  { zone: 'legs', cx: 0.11, cz: 0, hx: 0.11, hy: 0.465, hz: 0.14, yMin: 0.0, yMax: 0.93 },
  { zone: 'legs', cx: -0.11, cz: 0, hx: 0.11, hy: 0.465, hz: 0.14, yMin: 0.0, yMax: 0.93 },
];

export const EYE_HEIGHT = 1.62;
export const CHARACTER_HEIGHT = 1.84;

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  ak47: {
    id: 'ak47',
    name: 'AK-47',
    shortName: 'AK-47',
    slot: 'primary',
    category: 'rifle',
    damage: 38,
    rpm: 600,
    automatic: true,
    magazine: 30,
    reserve: 90,
    reloadTime: 2.4,
    range: 120,
    armorPenetration: 0.12,
    spread: 0.22,
    moveSpread: 2.0,
    spreadPerShot: 0.34,
    maxSpread: 4.6,
    spreadRecovery: 7.0,
    recoilPitch: 1.55,
    recoilYaw: 0.62,
    recoilRecovery: 7.0,
    moveSpeed: 5.15,
    equipTime: 0.72,
    muzzleZ: 0.78,
    description: '高伤害、强烈后坐力。点射精准，长按连发需要压枪。',
  },
  m4a4: {
    id: 'm4a4',
    name: 'M4A4',
    shortName: 'M4A4',
    slot: 'primary',
    category: 'rifle',
    damage: 34,
    rpm: 666,
    automatic: true,
    magazine: 30,
    reserve: 90,
    reloadTime: 2.15,
    range: 120,
    armorPenetration: 0.16,
    spread: 0.16,
    moveSpread: 1.7,
    spreadPerShot: 0.18,
    maxSpread: 2.5,
    spreadRecovery: 10.0,
    recoilPitch: 0.68,
    recoilYaw: 0.26,
    recoilRecovery: 11.0,
    moveSpeed: 5.3,
    equipTime: 0.65,
    muzzleZ: 0.72,
    description: '射速高、后坐力低、控枪稳定，适合连续压枪与中距离压制。',
  },
  awp: {
    id: 'awp',
    name: 'AWP',
    shortName: 'AWP',
    slot: 'primary',
    category: 'sniper',
    damage: 170,
    rpm: 41,
    automatic: false,
    magazine: 5,
    reserve: 20,
    reloadTime: 2.9,
    range: 180,
    armorPenetration: 0.85,
    spread: 0.06,
    moveSpread: 5.5,
    spreadPerShot: 1.6,
    maxSpread: 4.0,
    spreadRecovery: 6.0,
    recoilPitch: 3.5,
    recoilYaw: 0.5,
    recoilRecovery: 5.5,
    moveSpeed: 4.25,
    equipTime: 0.95,
    canScope: true,
    scopedFov: 22,
    unscopedSpread: 5.0,
    muzzleZ: 1.12,
    description: '单发致命、射速极低。右键开镜获得 3D 视野拉伸与瞄准镜遮罩。',
  },
  glock: {
    id: 'glock',
    name: 'Glock-18',
    shortName: 'Glock',
    slot: 'secondary',
    category: 'pistol',
    damage: 20,
    rpm: 420,
    automatic: false,
    magazine: 20,
    reserve: 120,
    reloadTime: 1.55,
    range: 80,
    armorPenetration: 0.05,
    spread: 0.35,
    moveSpread: 0.9,
    spreadPerShot: 0.38,
    maxSpread: 2.8,
    spreadRecovery: 9.0,
    recoilPitch: 0.95,
    recoilYaw: 0.34,
    recoilRecovery: 10.0,
    moveSpeed: 5.75,
    equipTime: 0.38,
    muzzleZ: 0.27,
    description: 'T 默认手枪。弹匣容量大，伤害偏低，移动灵活。',
  },
  usp: {
    id: 'usp',
    name: 'USP-S',
    shortName: 'USP',
    slot: 'secondary',
    category: 'pistol',
    damage: 24,
    rpm: 360,
    automatic: false,
    magazine: 12,
    reserve: 100,
    reloadTime: 1.8,
    range: 90,
    armorPenetration: 0.12,
    spread: 0.25,
    moveSpread: 0.8,
    spreadPerShot: 0.36,
    maxSpread: 2.6,
    spreadRecovery: 10.0,
    recoilPitch: 0.85,
    recoilYaw: 0.26,
    recoilRecovery: 11.0,
    moveSpeed: 5.75,
    equipTime: 0.38,
    muzzleZ: 0.48,
    description: 'CT 默认手枪。消音设计、精度出色，适合手枪局点射。',
  },
  deagle: {
    id: 'deagle',
    name: 'Desert Eagle',
    shortName: '沙鹰',
    slot: 'secondary',
    category: 'pistol',
    damage: 33,
    rpm: 267,
    automatic: false,
    magazine: 7,
    reserve: 35,
    reloadTime: 2.15,
    range: 100,
    armorPenetration: 0.5,
    spread: 0.25,
    moveSpread: 1.9,
    spreadPerShot: 1.4,
    maxSpread: 4.6,
    spreadRecovery: 8.0,
    recoilPitch: 2.6,
    recoilYaw: 0.8,
    recoilRecovery: 7.5,
    moveSpeed: 5.65,
    equipTime: 0.45,
    muzzleZ: 0.35,
    description: '大口径手枪：伤害介于默认手枪与步枪之间，弹匣仅 7 发，后坐力明显。',
  },
  knife: {
    id: 'knife',
    name: '战术军刀',
    shortName: '军刀',
    slot: 'melee',
    category: 'melee',
    damage: 55,
    altDamage: 95,
    rpm: 110,
    automatic: false,
    magazine: 0,
    reserve: 0,
    reloadTime: 0,
    range: 2.45,
    armorPenetration: 1.0,
    spread: 0,
    moveSpread: 0,
    spreadPerShot: 0,
    maxSpread: 0,
    spreadRecovery: 0,
    recoilPitch: 0,
    recoilYaw: 0,
    recoilRecovery: 0,
    moveSpeed: 6.15,
    equipTime: 0.32,
    muzzleZ: 0.36,
    description: '近战武器。左键快速挥砍，右键重刺伤害更高但间隔更长。',
  },
};

export const WEAPON_IDS = Object.keys(WEAPONS) as WeaponId[];

export const TEAM_DEFAULT_PISTOL: Record<Team, WeaponId> = { T: 'glock', CT: 'usp' };
export const TEAM_DEFAULT_RIFLE: Record<Team, WeaponId> = { T: 'ak47', CT: 'm4a4' };
export const TEAM_PRIMARY_CHOICES: Record<Team, WeaponId[]> = {
  T: ['ak47', 'awp'],
  CT: ['m4a4', 'awp'],
};
export const PRIMARY_CHOICES_ALL: WeaponId[] = ['ak47', 'm4a4', 'awp'];

export function createWeaponInstance(id: WeaponId): WeaponInstance {
  const def = WEAPONS[id];
  return { defId: id, mag: def.magazine, reserve: def.reserve };
}

/** Ordered slots: [primary?], secondary, melee. */
export function createLoadout(primary: WeaponId | null, secondary: WeaponId): WeaponInstance[] {
  const list: WeaponInstance[] = [];
  if (primary) list.push(createWeaponInstance(primary));
  list.push(createWeaponInstance(secondary));
  list.push(createWeaponInstance('knife'));
  return list;
}

export function findSlotIndex(loadout: WeaponInstance[], slot: WeaponSlot): number {
  return loadout.findIndex((w) => WEAPONS[w.defId].slot === slot);
}

export function weaponLabel(weapon: KillWeapon): string {
  if (weapon === 'c4') return 'C4 炸弹';
  return WEAPONS[weapon].shortName;
}

export interface DamageResult {
  raw: number;
  healthDamage: number;
  armorDamage: number;
  zoneMult: number;
}

/** Apply hit-zone multiplier and armor mitigation. */
export function computeDamage(def: WeaponDef, zone: HitZone, armorBefore: number): DamageResult {
  return computeDamageRaw(def.damage, zone, def.armorPenetration, armorBefore);
}

/** Generic damage pipeline: zone multiplier first, then armor mitigation. */
export function computeDamageRaw(baseDamage: number, zone: HitZone, armorPenetration: number, armorBefore: number): DamageResult {
  const zoneMult = ZONE_MULTIPLIERS[zone];
  const raw = baseDamage * zoneMult;
  if (armorBefore <= 0 || armorPenetration >= 1) {
    return { raw, healthDamage: raw, armorDamage: 0, zoneMult };
  }
  const armorFactor = 1 - 0.5 * (1 - Math.min(1, Math.max(0, armorPenetration)));
  const healthDamage = raw * armorFactor;
  const absorbed = raw - healthDamage;
  const armorDamage = Math.min(armorBefore, absorbed * 0.75);
  return { raw, healthDamage, armorDamage, zoneMult };
}

export function isPrimaryWeapon(id: WeaponId): boolean {
  return WEAPONS[id].slot === 'primary';
}

export function canEquipInSlot(id: WeaponId, slot: WeaponSlot): boolean {
  return WEAPONS[id].slot === slot;
}
