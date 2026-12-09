import { DEG } from '../math';
import type { RoundMode, Slot, Team, WeaponId } from '../types';

/**
 * Weapon data. Everything the simulation needs to know about a weapon lives here, so a
 * new weapon is one entry in `WEAPONS` plus a procedural model in the render layer.
 *
 * Angles are radians, distances metres, speeds m/s.
 */
export type WeaponKind = 'rifle' | 'pistol' | 'sniper' | 'knife';

export interface WeaponDef {
  id: WeaponId;
  name: string;
  slot: Exclude<Slot, 'c4'>;
  kind: WeaponKind;
  /** Team allowed to buy it. */
  team: Team | 'any';
  price: number;
  killReward: number;
  /** Damage to an unarmoured chest at point-blank range. */
  damage: number;
  /** Head damage relative to chest damage. */
  headshotMult: number;
  /** Fraction of the damage that goes through armour. */
  armorPen: number;
  /** Damage multiplier per 12.7 m of travel. */
  rangeMod: number;
  /** 0 = bullets stop at the first wall. Higher values punch through thin wood. */
  penetration: number;
  automatic: boolean;
  /** Rounds per minute. */
  rpm: number;
  magSize: number;
  reserve: number;
  reloadTime: number;
  drawTime: number;
  /** Top run speed while holding the weapon. */
  moveSpeed: number;
  scopedSpeed?: number;
  /** Inaccuracy cone (radians). */
  spread: {
    stand: number;
    crouch: number;
    /** Added at full running speed. */
    move: number;
    /** Added while airborne. */
    jump: number;
    /** Added per shot, decays with `recovery`. */
    fire: number;
    /** Seconds for the accumulated fire inaccuracy to fully decay. */
    recovery: number;
    max: number;
  };
  /** View kick per shot. */
  recoil: {
    /** Upward kick of the first shots. */
    vertical: number;
    /** Number of shots over which the climb eases off into mostly sideways sway. */
    rampShots: number;
    horizontal: number;
    /** Seconds for the view to settle after the last shot. */
    recovery: number;
    maxPitch: number;
  };
  scope?: { levels: number };
  /** Inaccuracy while scoped, per zoom level. */
  scopeSpread?: number[];
  knife?: { slash: number; stab: number; slashBack: number; stabBack: number; range: number; stabRange: number };
  tracer: boolean;
  description: string;
}

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  ak47: {
    id: 'ak47',
    name: 'AK-47',
    slot: 'primary',
    kind: 'rifle',
    team: 't',
    price: 2700,
    killReward: 300,
    damage: 36,
    headshotMult: 2,
    armorPen: 0.775,
    rangeMod: 0.98,
    penetration: 1,
    automatic: true,
    rpm: 600,
    magSize: 30,
    reserve: 90,
    reloadTime: 2.45,
    drawTime: 1.0,
    moveSpeed: 5.46,
    spread: { stand: 0.007, crouch: 0.0048, move: 0.175, jump: 0.12, fire: 0.0078, recovery: 0.38, max: 0.05 },
    recoil: { vertical: 1.15 * DEG, rampShots: 9, horizontal: 0.55 * DEG, recovery: 0.45, maxPitch: 11 * DEG },
    tracer: true,
    description: '高伤害 · 后坐力剧烈 · 射速 600',
  },
  m4a4: {
    id: 'm4a4',
    name: 'M4A4',
    slot: 'primary',
    kind: 'rifle',
    team: 'ct',
    price: 3000,
    killReward: 300,
    damage: 33,
    headshotMult: 2,
    armorPen: 0.7,
    rangeMod: 0.97,
    penetration: 1,
    automatic: true,
    rpm: 666,
    magSize: 30,
    reserve: 90,
    reloadTime: 3.1,
    drawTime: 1.0,
    moveSpeed: 5.72,
    spread: { stand: 0.0054, crouch: 0.004, move: 0.157, jump: 0.11, fire: 0.007, recovery: 0.34, max: 0.045 },
    recoil: { vertical: 0.68 * DEG, rampShots: 8, horizontal: 0.32 * DEG, recovery: 0.4, maxPitch: 8 * DEG },
    tracer: true,
    description: '中等伤害 · 后坐力低 · 射速 666',
  },
  awp: {
    id: 'awp',
    name: 'AWP',
    slot: 'primary',
    kind: 'sniper',
    team: 'any',
    price: 4750,
    killReward: 100,
    damage: 115,
    headshotMult: 2,
    armorPen: 0.975,
    rangeMod: 0.99,
    penetration: 1.5,
    automatic: false,
    rpm: 41,
    magSize: 5,
    reserve: 30,
    reloadTime: 3.65,
    drawTime: 1.25,
    moveSpeed: 5.33,
    scopedSpeed: 2.54,
    spread: { stand: 0.085, crouch: 0.085, move: 0.25, jump: 0.3, fire: 0.05, recovery: 0.6, max: 0.2 },
    recoil: { vertical: 3.2 * DEG, rampShots: 1, horizontal: 0.6 * DEG, recovery: 0.6, maxPitch: 6 * DEG },
    scope: { levels: 2 },
    scopeSpread: [0.0002, 0.0001],
    tracer: true,
    description: '单发致命 · 射速极低 · 右键开镜',
  },
  glock: {
    id: 'glock',
    name: 'Glock-18',
    slot: 'secondary',
    kind: 'pistol',
    team: 't',
    price: 200,
    killReward: 300,
    damage: 26,
    headshotMult: 2,
    armorPen: 0.47,
    rangeMod: 0.85,
    penetration: 0.5,
    automatic: false,
    rpm: 400,
    magSize: 20,
    reserve: 120,
    reloadTime: 2.2,
    drawTime: 0.75,
    moveSpeed: 6.1,
    spread: { stand: 0.0076, crouch: 0.0049, move: 0.06, jump: 0.1, fire: 0.018, recovery: 0.3, max: 0.06 },
    recoil: { vertical: 0.85 * DEG, rampShots: 6, horizontal: 0.35 * DEG, recovery: 0.35, maxPitch: 6 * DEG },
    tracer: true,
    description: 'T 默认手枪 · 弹匣 20',
  },
  usp: {
    id: 'usp',
    name: 'USP-S',
    slot: 'secondary',
    kind: 'pistol',
    team: 'ct',
    price: 200,
    killReward: 300,
    damage: 29,
    headshotMult: 2,
    armorPen: 0.505,
    rangeMod: 0.91,
    penetration: 0.5,
    automatic: false,
    rpm: 352,
    magSize: 12,
    reserve: 24,
    reloadTime: 2.2,
    drawTime: 0.75,
    moveSpeed: 6.1,
    spread: { stand: 0.0079, crouch: 0.0055, move: 0.062, jump: 0.1, fire: 0.0185, recovery: 0.3, max: 0.06 },
    recoil: { vertical: 0.95 * DEG, rampShots: 6, horizontal: 0.35 * DEG, recovery: 0.35, maxPitch: 6 * DEG },
    tracer: true,
    description: 'CT 默认手枪 · 消音 · 弹匣 12',
  },
  deagle: {
    id: 'deagle',
    name: 'Desert Eagle',
    slot: 'secondary',
    kind: 'pistol',
    team: 'any',
    price: 700,
    killReward: 300,
    damage: 31,
    headshotMult: 2,
    armorPen: 0.72,
    rangeMod: 0.81,
    penetration: 1,
    automatic: false,
    rpm: 267,
    magSize: 7,
    reserve: 35,
    reloadTime: 2.2,
    drawTime: 0.75,
    moveSpeed: 5.84,
    spread: { stand: 0.0049, crouch: 0.0035, move: 0.016, jump: 0.1, fire: 0.052, recovery: 0.55, max: 0.08 },
    recoil: { vertical: 3.0 * DEG, rampShots: 1, horizontal: 0.8 * DEG, recovery: 0.6, maxPitch: 8 * DEG },
    tracer: true,
    description: '重型手枪 · 伤害介于步枪与手枪之间 · 弹匣 7',
  },
  knife: {
    id: 'knife',
    name: '匕首',
    slot: 'melee',
    kind: 'knife',
    team: 'any',
    price: 0,
    killReward: 1500,
    damage: 40,
    headshotMult: 1,
    armorPen: 0.85,
    rangeMod: 1,
    penetration: 0,
    automatic: false,
    rpm: 143,
    magSize: 0,
    reserve: 0,
    reloadTime: 0,
    drawTime: 0.5,
    moveSpeed: 6.35,
    spread: { stand: 0, crouch: 0, move: 0, jump: 0, fire: 0, recovery: 1, max: 0 },
    recoil: { vertical: 0, rampShots: 1, horizontal: 0, recovery: 1, maxPitch: 0 },
    knife: { slash: 40, stab: 65, slashBack: 90, stabBack: 180, range: 1.6, stabRange: 1.3 },
    tracer: false,
    description: '左键轻击 · 右键重击 · 背刺致命',
  },
};

export const WEAPON_LIST: WeaponDef[] = Object.values(WEAPONS);

export function makeWeapon(id: WeaponId): { def: WeaponDef; ammo: number; reserve: number } {
  const def = WEAPONS[id];
  return { def, ammo: def.magSize, reserve: def.reserve };
}

/** What everybody carries in the first round of a match. */
export const PISTOL_ROUND_LOADOUT: Record<Team, { secondary: WeaponId; armor: number; helmet: boolean }> = {
  t: { secondary: 'glock', armor: 100, helmet: false },
  ct: { secondary: 'usp', armor: 100, helmet: false },
};

/** Weapons a team can pick in a rifle round. */
export function buyOptions(team: Team): WeaponDef[] {
  return WEAPON_LIST.filter((w) => w.kind !== 'knife' && (w.team === team || w.team === 'any'));
}

export interface Loadout {
  primary: WeaponId | null;
  secondary: WeaponId;
  armor: number;
  helmet: boolean;
}

/** Loadout for a bot. `rng` is a function returning [0, 1). */
export function rollLoadout(team: Team, mode: RoundMode, rng: () => number): Loadout {
  if (mode === 'pistol') {
    const p = PISTOL_ROUND_LOADOUT[team];
    return { primary: null, secondary: p.secondary, armor: p.armor, helmet: p.helmet };
  }
  const r = rng();
  const primary: WeaponId = r < 0.16 ? 'awp' : team === 't' ? 'ak47' : 'm4a4';
  const secondary: WeaponId = rng() < 0.18 ? 'deagle' : team === 't' ? 'glock' : 'usp';
  return { primary, secondary, armor: 100, helmet: true };
}

export function defaultPlayerLoadout(team: Team, mode: RoundMode): Loadout {
  if (mode === 'pistol') {
    const p = PISTOL_ROUND_LOADOUT[team];
    return { primary: null, secondary: p.secondary, armor: p.armor, helmet: p.helmet };
  }
  return { primary: team === 't' ? 'ak47' : 'm4a4', secondary: team === 't' ? 'glock' : 'usp', armor: 100, helmet: true };
}
