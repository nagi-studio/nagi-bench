import type { HitZone, WeaponId, WeaponSpec } from './types';

export const WEAPONS: Record<WeaponId, WeaponSpec> = {
  ak47: {
    id: 'ak47', name: 'AK-47', slot: 'primary', damage: 36, rpm: 600, mag: 30, reserve: 90,
    reload: 2.45, spread: 0.006, moveSpread: 0.032, recoil: 0.031, auto: true, range: 90,
    pellets: 1, color: 0x8a4b2b, sound: 'rifle',
  },
  m4a4: {
    id: 'm4a4', name: 'M4A4', slot: 'primary', damage: 30, rpm: 900, mag: 30, reserve: 90,
    reload: 2.15, spread: 0.0045, moveSpread: 0.025, recoil: 0.017, auto: true, range: 85,
    pellets: 1, color: 0x3b4144, sound: 'm4',
  },
  awp: {
    id: 'awp', name: 'AWP', slot: 'primary', damage: 115, rpm: 41, mag: 5, reserve: 20,
    reload: 3.1, spread: 0.075, moveSpread: 0.09, recoil: 0.065, auto: false, range: 150,
    pellets: 1, scoped: true, color: 0x4d5b3c, sound: 'sniper',
  },
  glock: {
    id: 'glock', name: 'Glock-18', slot: 'secondary', damage: 28, rpm: 400, mag: 20, reserve: 80,
    reload: 1.85, spread: 0.008, moveSpread: 0.025, recoil: 0.016, auto: false, range: 55,
    pellets: 1, color: 0x303438, sound: 'pistol',
  },
  usp: {
    id: 'usp', name: 'USP-S', slot: 'secondary', damage: 26, rpm: 350, mag: 12, reserve: 60,
    reload: 1.75, spread: 0.006, moveSpread: 0.022, recoil: 0.013, auto: false, range: 60,
    pellets: 1, color: 0x34393a, sound: 'pistol',
  },
  deagle: {
    id: 'deagle', name: 'Desert Eagle', slot: 'secondary', damage: 35, rpm: 267, mag: 7, reserve: 35,
    reload: 2.1, spread: 0.009, moveSpread: 0.032, recoil: 0.036, auto: false, range: 70,
    pellets: 1, color: 0x9a9c96, sound: 'heavyPistol',
  },
  knife: {
    id: 'knife', name: 'Combat Knife', slot: 'melee', damage: 55, rpm: 150, mag: 1, reserve: 0,
    reload: 0, spread: 0, moveSpread: 0, recoil: 0.012, auto: false, range: 2.2,
    pellets: 1, color: 0xb7bdc0, sound: 'knife',
  },
};

export const ZONE_MULTIPLIER: Record<HitZone, number> = {
  head: 2,
  chest: 1,
  abdomen: 0.9,
  arms: 0.72,
  legs: 0.76,
};

export const TEAM_DEFAULT_PISTOL = { CT: 'usp' as const, T: 'glock' as const };
export const PRIMARY_BY_TEAM = { CT: 'm4a4' as const, T: 'ak47' as const };
