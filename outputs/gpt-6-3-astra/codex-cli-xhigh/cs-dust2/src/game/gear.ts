export type Gear = {
  name: string
  type: string
  slot: 0 | 1 | 2
  mag: number
  stock: number
  reload: number
  power: number
  interval: number
  lift: number
  bloom: number
  range: number
  hue: string
}
// Fictional arcade loadouts. Distances, cooldowns and damage are game units.
export const arsenal = {
  surge: {
    name: '焰流 47',
    type: '重型步枪',
    slot: 0,
    mag: 30,
    stock: 90,
    reload: 2.15,
    power: 40,
    interval: 0.113,
    lift: 0.028,
    bloom: 0.011,
    range: 85,
    hue: '#ff7838',
  },
  vector: {
    name: '极光 M4',
    type: '突击步枪',
    slot: 0,
    mag: 30,
    stock: 90,
    reload: 1.9,
    power: 33,
    interval: 0.085,
    lift: 0.012,
    bloom: 0.006,
    range: 85,
    hue: '#48e3ec',
  },
  prism: {
    name: '棱镜 A1',
    type: '狙击步枪',
    slot: 0,
    mag: 5,
    stock: 25,
    reload: 2.7,
    power: 210,
    interval: 1.48,
    lift: 0.06,
    bloom: 0.035,
    range: 110,
    hue: '#b1e458',
  },
  spark: {
    name: '火花 G',
    type: '战术手枪',
    slot: 1,
    mag: 18,
    stock: 72,
    reload: 1.38,
    power: 22,
    interval: 0.19,
    lift: 0.014,
    bloom: 0.009,
    range: 60,
    hue: '#ff9439',
  },
  ice: {
    name: '霜星 U',
    type: '战术手枪',
    slot: 1,
    mag: 12,
    stock: 48,
    reload: 1.45,
    power: 25,
    interval: 0.205,
    lift: 0.012,
    bloom: 0.007,
    range: 60,
    hue: '#57def0',
  },
  comet: {
    name: '彗星 D',
    type: '重型手枪',
    slot: 1,
    mag: 7,
    stock: 35,
    reload: 1.85,
    power: 30,
    interval: 0.29,
    lift: 0.038,
    bloom: 0.018,
    range: 65,
    hue: '#ffc33e',
  },
  edge: {
    name: '流光刃',
    type: '近战',
    slot: 2,
    mag: 0,
    stock: 0,
    reload: 0,
    power: 69,
    interval: 0.45,
    lift: 0,
    bloom: 0,
    range: 2.45,
    hue: '#5ef8e4',
  },
} satisfies Record<string, Gear>
export type Weapon = keyof typeof arsenal
export type Primary = 'surge' | 'vector' | 'prism'
export type Secondary = 'spark' | 'ice' | 'comet'
export type Equipment = { id: Weapon; ammo: number; reserve: number }
export function equip(id: Weapon): Equipment {
  const { mag, stock } = arsenal[id]
  return { id, ammo: mag, reserve: stock }
}
export const zones = [
  { name: '头部', x: 0, y: 1.67, w: 0.175, h: 0.2, d: 0.185, factor: 2 },
  { name: '胸部', x: 0, y: 1.29, w: 0.245, h: 0.185, d: 0.175, factor: 1 },
  { name: '腹部', x: 0, y: 0.965, w: 0.22, h: 0.14, d: 0.16, factor: 1.13 },
  ...[-1, 1].map((s) => ({ name: '手臂', x: s * 0.31, y: 1.23, w: 0.092, h: 0.255, d: 0.17, factor: 0.79 })),
  ...[-1, 1].map((s) => ({
    name: '腿部',
    x: s * 0.135,
    y: 0.415,
    w: 0.116,
    h: 0.415,
    d: 0.155,
    factor: 0.69,
  })),
]
