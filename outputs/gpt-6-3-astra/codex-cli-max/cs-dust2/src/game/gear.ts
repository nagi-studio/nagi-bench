export type Team = 'CT' | 'T'
export type Primary = 'ak' | 'm4' | 'awp'
export type Pistol = 'usp' | 'glock' | 'eagle'
export type Weapon = Primary | Pistol | 'knife'
export type Slot = 0 | 1 | 2
export interface Spec {
  name: string
  damage: number
  rate: number
  kick: number
  dispersion: number
  bloom: number
  capacity: number
  stock: number
  reload: number
  automatic: boolean
  stride: number
}
export const gear: Record<Weapon, Spec> = {
  ak: {
    name: 'AK-47',
    damage: 39,
    rate: 0.11,
    kick: 0.026,
    dispersion: 0.0028,
    bloom: 0.009,
    capacity: 30,
    stock: 90,
    reload: 2.2,
    automatic: true,
    stride: 5.5
  },
  m4: {
    name: 'M4A4',
    damage: 33,
    rate: 0.085,
    kick: 0.012,
    dispersion: 0.002,
    bloom: 0.005,
    capacity: 30,
    stock: 90,
    reload: 2,
    automatic: true,
    stride: 5.65
  },
  awp: {
    name: 'AWP',
    damage: 175,
    rate: 1.54,
    kick: 0.069,
    dispersion: 0.059,
    bloom: 0.027,
    capacity: 5,
    stock: 25,
    reload: 3.15,
    automatic: false,
    stride: 4.83
  },
  glock: {
    name: 'Glock',
    damage: 23,
    rate: 0.151,
    kick: 0.013,
    dispersion: 0.006,
    bloom: 0.007,
    capacity: 20,
    stock: 120,
    reload: 1.61,
    automatic: false,
    stride: 6.15
  },
  usp: {
    name: 'USP',
    damage: 25,
    rate: 0.172,
    kick: 0.014,
    dispersion: 0.004,
    bloom: 0.006,
    capacity: 12,
    stock: 48,
    reload: 1.63,
    automatic: false,
    stride: 6.15
  },
  eagle: {
    name: '沙鹰',
    damage: 31,
    rate: 0.283,
    kick: 0.041,
    dispersion: 0.003,
    bloom: 0.019,
    capacity: 7,
    stock: 35,
    reload: 2,
    automatic: false,
    stride: 5.95
  },
  knife: {
    name: '战术刀',
    damage: 62,
    rate: 0.48,
    kick: 0,
    dispersion: 0,
    bloom: 0,
    capacity: 0,
    stock: 0,
    reload: 0,
    automatic: false,
    stride: 6.85
  }
}
export interface Item {
  key: Weapon
  rounds: number
  stock: number
}
export function item(key: Weapon): Item {
  return { key, rounds: gear[key].capacity, stock: gear[key].stock }
}
export interface Settings {
  team: Team
  primary: Primary
  secondary: Pistol
  pistolRound: boolean
  carry: boolean
  sensitivity: number
  volume: number
}
export const defaults: Settings = {
  team: 'T',
  primary: 'ak',
  secondary: 'glock',
  pistolRound: false,
  carry: false,
  sensitivity: 1,
  volume: 0.58
}
export const starter = (t: Team): Pistol => (t === 'T' ? 'glock' : 'usp')
export const rifle = (t: Team): Primary => (t === 'T' ? 'ak' : 'm4')
export type Zone = 'head' | 'chest' | 'abdomen' | 'arm' | 'leg'
export const multiplier: Record<Zone, number> = { head: 2, chest: 1, abdomen: 1.19, arm: 0.78, leg: 0.73 }
export const damageFor = (weapon: Weapon, zone: Zone, armor: number) => {
  const raw = gear[weapon].damage * multiplier[zone]
  const absorb = zone === 'leg' || weapon === 'knife' ? 0 : Math.min(armor, raw * 0.21)
  const hp = zone === 'head' ? 2 * Math.round((raw - absorb) * 0.5) : Math.round(raw - absorb)
  return { hp, armor: Math.ceil(absorb) }
}
