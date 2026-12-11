export type Side = 'T' | 'CT'
export type Primary = 'ak' | 'm4' | 'awp'
export type Secondary = 'glock' | 'usp' | 'deagle'
export type Weapon = Primary | Secondary | 'knife'
export type Settings = {
  side: Side
  primary: Primary
  pistol: boolean
  secondary: Secondary
  sensitivity: number
}
export const defaults: Settings = {
  side: 'T',
  primary: 'ak',
  pistol: false,
  secondary: 'glock',
  sensitivity: 1,
}
interface Spec {
  name: string
  damage: number
  interval: number
  kick: number
  spread: number
  capacity: number
  reserve: number
  reload: number
  auto: boolean
}
export const specs: Record<Weapon, Spec> = {
  ak: {
    name: 'AK-47',
    damage: 42,
    interval: 0.1,
    kick: 0.034,
    spread: 0.012,
    capacity: 30,
    reserve: 90,
    reload: 2.25,
    auto: true,
  },
  m4: {
    name: 'M4A4',
    damage: 35,
    interval: 0.082,
    kick: 0.016,
    spread: 0.008,
    capacity: 30,
    reserve: 90,
    reload: 2,
    auto: true,
  },
  awp: {
    name: 'AWP',
    damage: 190,
    interval: 1.48,
    kick: 0.052,
    spread: 0.08,
    capacity: 10,
    reserve: 30,
    reload: 3,
    auto: false,
  },
  glock: {
    name: 'Glock',
    damage: 24,
    interval: 0.15,
    kick: 0.015,
    spread: 0.014,
    capacity: 20,
    reserve: 120,
    reload: 1.6,
    auto: false,
  },
  usp: {
    name: 'USP',
    damage: 28,
    interval: 0.16,
    kick: 0.012,
    spread: 0.009,
    capacity: 12,
    reserve: 60,
    reload: 1.7,
    auto: false,
  },
  deagle: {
    name: 'Desert Eagle',
    damage: 33,
    interval: 0.28,
    kick: 0.042,
    spread: 0.022,
    capacity: 7,
    reserve: 35,
    reload: 2,
    auto: false,
  },
  knife: {
    name: '战术刀',
    damage: 66,
    interval: 0.46,
    kick: 0,
    spread: 0,
    capacity: 0,
    reserve: 0,
    reload: 0,
    auto: true,
  },
}
export function equip(id: Weapon) {
  return { id, ammo: specs[id].capacity, reserve: specs[id].reserve }
}
export type Gun = ReturnType<typeof equip>
export const regions = [
  ['head', 0, 1.535, 0.168, 0.33, 0.17, 2],
  ['chest', 0, 1.115, 0.239, 0.42, 0.18, 1],
  ['belly', 0, 0.81, 0.216, 0.305, 0.17, 1.18],
  ['arm', -0.302, 0.94, 0.084, 0.53, 0.155, 0.78],
  ['arm', 0.302, 0.94, 0.084, 0.53, 0.155, 0.78],
  ['leg', -0.13, 0, 0.12, 0.81, 0.15, 0.72],
  ['leg', 0.13, 0, 0.12, 0.81, 0.15, 0.72],
] as const
