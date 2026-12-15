import { HITBOX_MULTIPLIER } from './physics';
import type {
  ActorLoadout, HitZone, PrimaryPref, SidearmPref, Team, WeaponId, WeaponSlot, WeaponState,
} from './types';

export interface WeaponDef {
  id: WeaponId;
  name: string;
  shortName: string;
  slot: WeaponSlot;
  kind: 'rifle' | 'sniper' | 'pistol' | 'melee';
  damage: number;
  /** 0..1 — portion of armour mitigation ignored (AWP is lethal through kevlar). */
  armorPenetration?: number;
  magazine: number;
  reserve: number;
  fireInterval: number;
  auto: boolean;
  reloadTime: number;
  range: number;
  /** base inaccuracy in degrees while standing still */
  baseSpread: number;
  /** extra degrees at full run speed */
  moveSpread: number;
  bloomPerShot: number;
  maxBloom: number;
  bloomRecovery: number;
  recoilPitch: number;
  recoilYaw: number;
  recoilRecovery: number;
  speedMult: number;
  melee?: boolean;
  scope?: {
    fov: number;
    moveSpeedMult: number;
    scopedSpread: number;
    scopedMoveSpread: number;
  };
  bot: {
    aimSigma: number;
    reactionMin: number;
    reactionMax: number;
    turnRate: number;
    burstMin: number;
    burstMax: number;
    burstPauseMin: number;
    burstPauseMax: number;
    headChance: number;
  };
  view: {
    /** hip position of the first-person model (camera space) */
    x: number; y: number; z: number;
    rotX: number; rotY: number; rotZ: number;
    kickBack: number;
    kickPitch: number;
  };
}

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  ak47: {
    id: 'ak47', name: 'AK-47', shortName: 'AK-47', slot: 'primary', kind: 'rifle',
    damage: 36, magazine: 30, reserve: 90, fireInterval: 0.1, auto: true, reloadTime: 2.4, range: 95,
    baseSpread: 0.26, moveSpread: 2.5, bloomPerShot: 0.22, maxBloom: 3.4, bloomRecovery: 7.2,
    recoilPitch: 1.05, recoilYaw: 0.42, recoilRecovery: 8.4, speedMult: 0.93,
    bot: {
      aimSigma: 1.55, reactionMin: 0.34, reactionMax: 0.6, turnRate: 6.0,
      burstMin: 3, burstMax: 6, burstPauseMin: 0.22, burstPauseMax: 0.55, headChance: 0.2,
    },
    view: { x: 0.17, y: -0.195, z: -0.56, rotX: 0.015, rotY: 0.075, rotZ: 0.0, kickBack: 0.075, kickPitch: 0.085 },
  },
  m4a4: {
    id: 'm4a4', name: 'M4A4', shortName: 'M4A4', slot: 'primary', kind: 'rifle',
    damage: 34, magazine: 30, reserve: 90, fireInterval: 0.088, auto: true, reloadTime: 2.2, range: 95,
    baseSpread: 0.2, moveSpread: 1.9, bloomPerShot: 0.14, maxBloom: 2.6, bloomRecovery: 8.2,
    recoilPitch: 0.5, recoilYaw: 0.22, recoilRecovery: 9.2, speedMult: 0.95,
    bot: {
      aimSigma: 1.38, reactionMin: 0.32, reactionMax: 0.56, turnRate: 6.4,
      burstMin: 4, burstMax: 8, burstPauseMin: 0.2, burstPauseMax: 0.48, headChance: 0.22,
    },
    view: { x: 0.175, y: -0.2, z: -0.56, rotX: 0.012, rotY: 0.07, rotZ: 0.0, kickBack: 0.05, kickPitch: 0.05 },
  },
  awp: {
    id: 'awp', name: 'AWP', shortName: 'AWP', slot: 'primary', kind: 'sniper',
    damage: 115, armorPenetration: 0.8, magazine: 5, reserve: 25, fireInterval: 1.45, auto: false, reloadTime: 3.4, range: 160,
    baseSpread: 6.2, moveSpread: 3.5, bloomPerShot: 1.2, maxBloom: 4.5, bloomRecovery: 4.5,
    recoilPitch: 2.7, recoilYaw: 0.5, recoilRecovery: 5.4, speedMult: 0.86,
    scope: { fov: 22, moveSpeedMult: 0.48, scopedSpread: 0.035, scopedMoveSpread: 1.6 },
    bot: {
      aimSigma: 0.5, reactionMin: 0.55, reactionMax: 0.9, turnRate: 4.6,
      burstMin: 1, burstMax: 1, burstPauseMin: 0.55, burstPauseMax: 0.9, headChance: 0.3,
    },
    view: { x: 0.155, y: -0.18, z: -0.53, rotX: 0.01, rotY: 0.06, rotZ: 0.0, kickBack: 0.13, kickPitch: 0.12 },
  },
  glock: {
    id: 'glock', name: 'Glock-18', shortName: 'Glock-18', slot: 'secondary', kind: 'pistol',
    damage: 18, magazine: 20, reserve: 120, fireInterval: 0.14, auto: false, reloadTime: 1.65, range: 55,
    baseSpread: 0.48, moveSpread: 1.25, bloomPerShot: 0.24, maxBloom: 2.6, bloomRecovery: 7.0,
    recoilPitch: 0.9, recoilYaw: 0.34, recoilRecovery: 10.0, speedMult: 1.04,
    bot: {
      aimSigma: 1.95, reactionMin: 0.36, reactionMax: 0.62, turnRate: 6.6,
      burstMin: 2, burstMax: 4, burstPauseMin: 0.25, burstPauseMax: 0.55, headChance: 0.16,
    },
    view: { x: 0.135, y: -0.165, z: -0.47, rotX: 0.02, rotY: 0.075, rotZ: 0.0, kickBack: 0.07, kickPitch: 0.085 },
  },
  usp: {
    id: 'usp', name: 'USP', shortName: 'USP', slot: 'secondary', kind: 'pistol',
    damage: 24, magazine: 12, reserve: 100, fireInterval: 0.17, auto: false, reloadTime: 1.85, range: 60,
    baseSpread: 0.36, moveSpread: 1.05, bloomPerShot: 0.22, maxBloom: 2.3, bloomRecovery: 7.5,
    recoilPitch: 0.7, recoilYaw: 0.24, recoilRecovery: 10.5, speedMult: 1.04,
    bot: {
      aimSigma: 1.68, reactionMin: 0.34, reactionMax: 0.6, turnRate: 6.8,
      burstMin: 2, burstMax: 3, burstPauseMin: 0.24, burstPauseMax: 0.5, headChance: 0.2,
    },
    view: { x: 0.135, y: -0.165, z: -0.47, rotX: 0.02, rotY: 0.075, rotZ: 0.0, kickBack: 0.06, kickPitch: 0.065 },
  },
  deagle: {
    id: 'deagle', name: '沙漠之鹰', shortName: '沙鹰', slot: 'secondary', kind: 'pistol',
    damage: 30, armorPenetration: 0.25, magazine: 7, reserve: 35, fireInterval: 0.25, auto: false, reloadTime: 2.15, range: 70,
    baseSpread: 0.3, moveSpread: 2.7, bloomPerShot: 0.85, maxBloom: 4.2, bloomRecovery: 6.2,
    recoilPitch: 2.3, recoilYaw: 0.65, recoilRecovery: 7.2, speedMult: 1.0,
    bot: {
      aimSigma: 1.48, reactionMin: 0.4, reactionMax: 0.68, turnRate: 6.0,
      burstMin: 1, burstMax: 2, burstPauseMin: 0.3, burstPauseMax: 0.6, headChance: 0.24,
    },
    view: { x: 0.135, y: -0.165, z: -0.47, rotX: 0.02, rotY: 0.075, rotZ: 0.0, kickBack: 0.12, kickPitch: 0.16 },
  },
  knife: {
    id: 'knife', name: '军刀', shortName: '军刀', slot: 'melee', kind: 'melee',
    damage: 55, armorPenetration: 0.15, magazine: 0, reserve: 0, fireInterval: 0.48, auto: false, reloadTime: 0, range: 2.05,
    baseSpread: 0, moveSpread: 0, bloomPerShot: 0, maxBloom: 0, bloomRecovery: 1,
    recoilPitch: 0.3, recoilYaw: 0.2, recoilRecovery: 12, speedMult: 1.08, melee: true,
    bot: {
      aimSigma: 2, reactionMin: 0.4, reactionMax: 0.6, turnRate: 6, burstMin: 1, burstMax: 1,
      burstPauseMin: 0.4, burstPauseMax: 0.5, headChance: 0,
    },
    view: { x: 0.19, y: -0.19, z: -0.46, rotX: -0.4, rotY: -0.35, rotZ: 0.55, kickBack: 0.02, kickPitch: 0.0 },
  },
};

export const WEAPON_IDS: WeaponId[] = ['ak47', 'm4a4', 'awp', 'glock', 'usp', 'deagle', 'knife'];
export const SLOT_ORDER: WeaponSlot[] = ['primary', 'secondary', 'melee'];
export const ARMOR_DAMAGE_MULTIPLIER = 0.5;

export const defaultPrimaryFor = (team: Team): WeaponId => (team === 'T' ? 'ak47' : 'm4a4');
export const defaultSidearmFor = (team: Team): WeaponId => (team === 'T' ? 'glock' : 'usp');

export function makeWeaponState(id: WeaponId): WeaponState {
  const def = WEAPONS[id];
  return { id, ammo: def.magazine, reserve: def.reserve };
}

export function buildHumanLoadout(
  team: Team, isPistolRound: boolean, primaryPref: PrimaryPref, sidearmPref: SidearmPref,
): ActorLoadout {
  const primaryId: WeaponId = primaryPref === 'awp' ? 'awp' : defaultPrimaryFor(team);
  const secondaryId: WeaponId = sidearmPref === 'deagle' ? 'deagle' : defaultSidearmFor(team);
  return {
    primary: isPistolRound ? null : makeWeaponState(primaryId),
    secondary: makeWeaponState(secondaryId),
    melee: makeWeaponState('knife'),
  };
}

export function buildBotLoadout(team: Team, isPistolRound: boolean, botIndex: number): ActorLoadout {
  if (isPistolRound) {
    return {
      primary: null,
      secondary: makeWeaponState(defaultSidearmFor(team)),
      melee: makeWeaponState('knife'),
    };
  }
  // One dedicated AWPer per side, everyone else carries the faction rifle.
  const primaryId: WeaponId = botIndex === 2 ? 'awp' : defaultPrimaryFor(team);
  return {
    primary: makeWeaponState(primaryId),
    secondary: makeWeaponState(defaultSidearmFor(team)),
    melee: makeWeaponState('knife'),
  };
}

export function fullAmmoLoadout(loadout: ActorLoadout): ActorLoadout {
  const copy = (w: WeaponState | null): WeaponState | null => (w ? { ...w, ammo: WEAPONS[w.id].magazine, reserve: WEAPONS[w.id].reserve } : null);
  return { primary: copy(loadout.primary), secondary: copy(loadout.secondary), melee: copy(loadout.melee) };
}

export interface DamageResult {
  healthDamage: number;
  armorDamage: number;
  raw: number;
  zone: HitZone;
  headshot: boolean;
}

/** Hitbox multiplier × armour reduction (50% while armour lasts). */
export function computeDamage(weapon: WeaponDef, zone: HitZone, armor: number, customRaw?: number): DamageResult {
  const zoneMult = HITBOX_MULTIPLIER[zone];
  const raw = customRaw !== undefined ? customRaw : weapon.damage * zoneMult;
  if (armor > 0) {
    const penetration = weapon.armorPenetration ?? 0;
    const absorb = ARMOR_DAMAGE_MULTIPLIER * (1 - penetration);
    const healthDamage = raw * (1 - absorb);
    const armorDamage = Math.min(armor, raw * absorb);
    return {
      healthDamage: Math.max(1, Math.round(healthDamage)),
      armorDamage: Math.round(armorDamage),
      raw,
      zone,
      headshot: zone === 'head',
    };
  }
  return {
    healthDamage: Math.max(1, Math.round(raw)),
    armorDamage: 0,
    raw,
    zone,
    headshot: zone === 'head',
  };
}

/** Extra muzzle velocity-style falloff is intentionally mild; CS-style duels stay readable. */
export function damageFalloff(_weapon: WeaponDef, _distance: number): number {
  return 1;
}

export function weaponForSlot(loadout: ActorLoadout, slot: WeaponSlot): WeaponState | null {
  return loadout[slot];
}
