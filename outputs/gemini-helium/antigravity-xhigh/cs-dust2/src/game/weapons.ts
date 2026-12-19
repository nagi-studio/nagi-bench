import { HitboxZone, Team, WeaponDef, WeaponId, WeaponInstance } from './types';

export const HITBOX_MULTIPLIERS: Record<HitboxZone, number> = {
  head: 2.0, // strictly 2x chest/body damage per specification
  chest: 1.0,
  stomach: 1.2,
  arm: 0.85,
  leg: 0.75,
};

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  ak47: {
    id: 'ak47',
    name: 'AK-47',
    shortName: 'AK-47',
    slot: 1,
    category: 'rifle',
    price: 2700,
    allowedTeam: 'BOTH', // allow players to test freely in buy menu; AI respects team presets
    damage: 52, // head unarmored 104 (1-tap!), armored chest ~40, head vs helmet ~81
    armorPenetration: 0.78,
    headshotMult: 2.0,
    rpm: 580,
    automatic: true,
    magSize: 30,
    reserveAmmo: 90,
    reloadTime: 2.35,
    moveSpeed: 5.95,
    baseSpread: 0.004,
    moveSpread: 0.055,
    airSpread: 0.14,
    crouchMult: 0.62,
    recoilPerShot: 0.014,
    recoilMax: 0.105,
    recoilDecay: 0.14,
    recoilPitchKick: 0.026, // heavy vertical kick!
    recoilYawSpread: 0.016,
    recoilPattern: [
      [0, 0.25],
      [0.05, 0.6],
      [-0.08, 0.95],
      [0.14, 1.3],
      [0.35, 1.45],
      [-0.4, 1.5],
      [-0.7, 1.45],
      [-0.35, 1.55],
      [0.45, 1.6],
      [0.85, 1.55],
    ],
    range: 160,
    killReward: 300,
    penetrationPower: 0.55,
    drawTime: 0.45,
    soundType: 'ak47',
  },
  m4a4: {
    id: 'm4a4',
    name: 'M4A4',
    shortName: 'M4A4',
    slot: 1,
    category: 'rifle',
    price: 3100,
    allowedTeam: 'BOTH',
    damage: 36, // moderate damage, low recoil, fast rate of fire
    armorPenetration: 0.72,
    headshotMult: 2.0,
    rpm: 720,
    automatic: true,
    magSize: 30,
    reserveAmmo: 90,
    reloadTime: 2.15,
    moveSpeed: 6.2,
    baseSpread: 0.003,
    moveSpread: 0.042,
    airSpread: 0.12,
    crouchMult: 0.6,
    recoilPerShot: 0.007,
    recoilMax: 0.055,
    recoilDecay: 0.18,
    recoilPitchKick: 0.011, // noticeably smoother than AK
    recoilYawSpread: 0.008,
    recoilPattern: [
      [0, 0.15],
      [0.02, 0.35],
      [-0.03, 0.55],
      [0.06, 0.72],
      [0.14, 0.85],
      [-0.18, 0.9],
      [-0.28, 0.92],
      [-0.12, 0.95],
      [0.16, 0.96],
      [0.26, 0.94],
    ],
    range: 160,
    killReward: 300,
    penetrationPower: 0.48,
    drawTime: 0.4,
    soundType: 'm4a4',
  },
  awp: {
    id: 'awp',
    name: 'AWP 狙击步枪',
    shortName: 'AWP',
    slot: 1,
    category: 'sniper',
    price: 4750,
    allowedTeam: 'BOTH',
    damage: 118, // 1-shot lethal chest/stomach/head even through armor! leg = 88
    armorPenetration: 0.975,
    headshotMult: 2.0,
    rpm: 42, // ~1.43s between shots
    automatic: false,
    magSize: 5,
    reserveAmmo: 20,
    reloadTime: 3.1,
    moveSpeed: 5.35,
    baseSpread: 0.075, // wild hipfire inaccuracy
    moveSpread: 0.12,
    airSpread: 0.25,
    crouchMult: 0.75,
    recoilPerShot: 0.045,
    recoilMax: 0.09,
    recoilDecay: 0.11,
    recoilPitchKick: 0.055,
    recoilYawSpread: 0.004,
    recoilPattern: [[0, 1.0]],
    range: 220,
    scoped: true,
    scopeFov1: 36,
    scopeFov2: 17,
    scopedSpread: 0.0008,
    killReward: 100,
    penetrationPower: 0.82,
    drawTime: 0.6,
    soundType: 'awp',
  },
  glock: {
    id: 'glock',
    name: 'Glock-18',
    shortName: 'Glock',
    slot: 2,
    category: 'pistol',
    price: 200,
    allowedTeam: 'T',
    damage: 27,
    armorPenetration: 0.48,
    headshotMult: 2.0,
    rpm: 400,
    automatic: false,
    magSize: 20,
    reserveAmmo: 100,
    reloadTime: 2.0,
    moveSpeed: 6.85,
    baseSpread: 0.008,
    moveSpread: 0.028,
    airSpread: 0.09,
    crouchMult: 0.65,
    recoilPerShot: 0.009,
    recoilMax: 0.055,
    recoilDecay: 0.22,
    recoilPitchKick: 0.012,
    recoilYawSpread: 0.008,
    recoilPattern: [[0, 0.2], [0.05, 0.35], [-0.06, 0.5]],
    range: 110,
    killReward: 300,
    penetrationPower: 0.25,
    drawTime: 0.32,
    soundType: 'glock',
  },
  usp: {
    id: 'usp',
    name: 'USP-S 消音',
    shortName: 'USP-S',
    slot: 2,
    category: 'pistol',
    price: 200,
    allowedTeam: 'CT',
    damage: 30,
    armorPenetration: 0.52,
    headshotMult: 2.0,
    rpm: 360,
    automatic: false,
    magSize: 12,
    reserveAmmo: 48,
    reloadTime: 1.95,
    moveSpeed: 6.85,
    baseSpread: 0.004,
    moveSpread: 0.026,
    airSpread: 0.085,
    crouchMult: 0.6,
    recoilPerShot: 0.008,
    recoilMax: 0.048,
    recoilDecay: 0.24,
    recoilPitchKick: 0.01,
    recoilYawSpread: 0.005,
    recoilPattern: [[0, 0.15], [0.02, 0.3], [-0.02, 0.42]],
    range: 120,
    killReward: 300,
    penetrationPower: 0.3,
    drawTime: 0.32,
    soundType: 'usp',
  },
  deagle: {
    id: 'deagle',
    name: '沙漠之鹰',
    shortName: 'Deagle',
    slot: 2,
    category: 'pistol',
    price: 700,
    allowedTeam: 'BOTH',
    damage: 55, // between pistol and rifle; 1-tap headshot!
    armorPenetration: 0.88,
    headshotMult: 2.0,
    rpm: 230,
    automatic: false,
    magSize: 7,
    reserveAmmo: 35,
    reloadTime: 2.15,
    moveSpeed: 6.55,
    baseSpread: 0.005,
    moveSpread: 0.055,
    airSpread: 0.14,
    crouchMult: 0.55,
    recoilPerShot: 0.032,
    recoilMax: 0.11,
    recoilDecay: 0.13,
    recoilPitchKick: 0.042,
    recoilYawSpread: 0.014,
    recoilPattern: [[0, 0.85], [0.1, 1.3], [-0.15, 1.5]],
    range: 140,
    killReward: 300,
    penetrationPower: 0.65,
    drawTime: 0.38,
    soundType: 'deagle',
  },
  knife: {
    id: 'knife',
    name: '战术匕首',
    shortName: '匕首',
    slot: 3,
    category: 'melee',
    price: 0,
    allowedTeam: 'BOTH',
    damage: 55,
    armorPenetration: 0.85,
    headshotMult: 2.0,
    rpm: 140,
    automatic: true,
    magSize: 1,
    reserveAmmo: 0,
    reloadTime: 0,
    moveSpeed: 7.6,
    baseSpread: 0,
    moveSpread: 0,
    airSpread: 0,
    crouchMult: 1,
    recoilPerShot: 0,
    recoilMax: 0,
    recoilDecay: 1,
    recoilPitchKick: 0,
    recoilYawSpread: 0,
    recoilPattern: [],
    range: 2.35,
    killReward: 1500,
    penetrationPower: 0,
    drawTime: 0.28,
    soundType: 'knife',
  },
  c4: {
    id: 'c4',
    name: 'C4 炸药',
    shortName: 'C4',
    slot: 4,
    category: 'bomb',
    price: 0,
    allowedTeam: 'T',
    damage: 0,
    armorPenetration: 0,
    headshotMult: 1,
    rpm: 60,
    automatic: false,
    magSize: 1,
    reserveAmmo: 0,
    reloadTime: 0,
    moveSpeed: 6.9,
    baseSpread: 0,
    moveSpread: 0,
    airSpread: 0,
    crouchMult: 1,
    recoilPerShot: 0,
    recoilMax: 0,
    recoilDecay: 1,
    recoilPitchKick: 0,
    recoilYawSpread: 0,
    recoilPattern: [],
    range: 0,
    killReward: 0,
    penetrationPower: 0,
    drawTime: 0.35,
    soundType: 'c4',
  },
};

export const BUY_CATALOG: Array<{
  id: WeaponId | 'kevlar' | 'helmet';
  name: string;
  desc: string;
  price: number;
  category: 'primary' | 'secondary' | 'gear';
}> = [
  { id: 'ak47', name: 'AK-47', desc: '高伤害 · 强后坐力 · 破甲凶猛', price: 2700, category: 'primary' },
  { id: 'm4a4', name: 'M4A4', desc: '高射速 · 低后坐力 · 稳定压枪', price: 3100, category: 'primary' },
  { id: 'awp', name: 'AWP', desc: '单发致命 · 右键双倍开镜', price: 4750, category: 'primary' },
  { id: 'deagle', name: '沙漠之鹰', desc: '高威力大口径手枪 · 7发弹匣', price: 700, category: 'secondary' },
  { id: 'glock', name: 'Glock-18', desc: 'T 默认手枪 · 20发高容', price: 200, category: 'secondary' },
  { id: 'usp', name: 'USP-S', desc: 'CT 默认消音手枪 · 精准点射', price: 200, category: 'secondary' },
  { id: 'kevlar', name: '防弹衣 (Kevlar)', desc: '护甲 +100 (减免躯干/手臂伤害)', price: 650, category: 'gear' },
  { id: 'helmet', name: '防弹衣 + 头盔', desc: '护甲 +100 且保护头部爆头减伤', price: 1000, category: 'gear' },
];

export function makeWeaponInstance(id: WeaponId): WeaponInstance {
  const def = WEAPONS[id];
  return {
    defId: id,
    ammoInMag: def.magSize,
    reserveAmmo: def.reserveAmmo,
  };
}

export function defaultPistolForTeam(team: Team): WeaponId {
  return team === 'T' ? 'glock' : 'usp';
}

export interface DamageResult {
  totalDamage: number;
  hpDamage: number;
  armorDamage: number;
  absorbedByArmor: boolean;
}

export function computeWeaponDamage(
  weapon: WeaponDef,
  zone: HitboxZone,
  armor: number,
  hasHelmet: boolean,
  penetrationFactor = 1.0,
  overrideBaseDamage?: number
): DamageResult {
  const base = (overrideBaseDamage ?? weapon.damage) * penetrationFactor;
  const zoneMult = zone === 'head' ? weapon.headshotMult : HITBOX_MULTIPLIERS[zone];
  const raw = base * zoneMult;

  const zoneProtected = zone === 'chest' || zone === 'stomach' || zone === 'arm' || (zone === 'head' && hasHelmet);

  if (armor <= 0 || !zoneProtected) {
    const hp = Math.round(raw);
    return { totalDamage: hp, hpDamage: hp, armorDamage: 0, absorbedByArmor: false };
  }

  const penetrated = raw * weapon.armorPenetration;
  const reduced = raw - penetrated;
  const neededArmor = Math.max(1, reduced * 0.55);

  if (armor >= neededArmor) {
    const hp = Math.round(penetrated);
    const arm = Math.round(neededArmor);
    return { totalDamage: hp, hpDamage: hp, armorDamage: arm, absorbedByArmor: true };
  }

  // Partial armor break
  const ratio = armor / neededArmor;
  const hp = Math.round(raw - reduced * ratio);
  return { totalDamage: hp, hpDamage: hp, armorDamage: armor, absorbedByArmor: true };
}
