import type { WeaponId, WeaponSpec } from './types';

export const WEAPONS: Record<WeaponId, WeaponSpec> = {
  ak: {
    id: 'ak', name: 'AK-47', shortName: 'AK-47', slot: 'primary', damage: 36,
    headMultiplier: 2, armorPenetration: 0.775, fireInterval: 0.1, magazine: 30,
    reserve: 90, reloadTime: 2.45, spread: 0.006, moveSpread: 0.025,
    recoil: 0.022, range: 120, automatic: true, price: 2700, tracer: '#ffc866',
  },
  m4: {
    id: 'm4', name: 'M4A4', shortName: 'M4A4', slot: 'primary', damage: 30,
    headMultiplier: 2, armorPenetration: 0.7, fireInterval: 0.0857, magazine: 30,
    reserve: 90, reloadTime: 2.1, spread: 0.0035, moveSpread: 0.018,
    recoil: 0.011, range: 120, automatic: true, price: 2900, tracer: '#fff0ae',
  },
  awp: {
    id: 'awp', name: 'AWP', shortName: 'AWP', slot: 'primary', damage: 115,
    headMultiplier: 2, armorPenetration: 0.97, fireInterval: 1.45, magazine: 5,
    reserve: 20, reloadTime: 3.65, spread: 0.0003, moveSpread: 0.065,
    recoil: 0.07, range: 180, automatic: false, price: 4750, tracer: '#d9ffcf',
  },
  glock: {
    id: 'glock', name: 'Glock-18', shortName: 'GLOCK', slot: 'secondary', damage: 25,
    headMultiplier: 2, armorPenetration: 0.47, fireInterval: 0.15, magazine: 20,
    reserve: 120, reloadTime: 2.2, spread: 0.009, moveSpread: 0.018,
    recoil: 0.009, range: 70, automatic: false, price: 200, tracer: '#ffe0a0',
  },
  usp: {
    id: 'usp', name: 'USP-S', shortName: 'USP-S', slot: 'secondary', damage: 29,
    headMultiplier: 2, armorPenetration: 0.5, fireInterval: 0.17, magazine: 12,
    reserve: 60, reloadTime: 2.2, spread: 0.006, moveSpread: 0.015,
    recoil: 0.01, range: 75, automatic: false, price: 200, tracer: '#d8ecff',
  },
  deagle: {
    id: 'deagle', name: 'Desert Eagle', shortName: 'DEAGLE', slot: 'secondary', damage: 53,
    headMultiplier: 2, armorPenetration: 0.93, fireInterval: 0.27, magazine: 7,
    reserve: 35, reloadTime: 2.2, spread: 0.008, moveSpread: 0.035,
    recoil: 0.029, range: 90, automatic: false, price: 700, tracer: '#fff2bd',
  },
  knife: {
    id: 'knife', name: '战术刀', shortName: 'KNIFE', slot: 'melee', damage: 55,
    headMultiplier: 2, armorPenetration: 0.85, fireInterval: 0.55, magazine: 1,
    reserve: 0, reloadTime: 0, spread: 0, moveSpread: 0,
    recoil: 0, range: 2.15, automatic: false, price: 0, tracer: '#ffffff',
  },
};

export const slotFor = (id: WeaponId) => WEAPONS[id].slot;
