import { V3, clamp, v3 } from './math';
import { HitGroup, Slot, WeaponState, makeWeapon } from './weapons';
import type { BotBrain } from './ai';

export type Team = 'T' | 'CT';
export const other = (t: Team): Team => (t === 'T' ? 'CT' : 'T');

export const RADIUS = 0.34;
export const STAND_H = 1.8;
export const CROUCH_DROP = 0.46;

/** 每帧意图：玩家键鼠与 AI 写同一个结构，后续逻辑完全共用 */
export interface Intent {
  fwd: number; side: number; jump: boolean; crouch: boolean; walk: boolean;
  fire: boolean; alt: boolean; use: boolean; reload: boolean;
}
export const emptyIntent = (): Intent => ({ fwd: 0, side: 0, jump: false, crouch: false, walk: false, fire: false, alt: false, use: false, reload: false });

export class Actor {
  pos = v3(); prev = v3(); vel = v3();
  yaw = 0; pitch = 0;
  onGround = true;
  crouch = 0;
  /** 台阶平滑偏移（仅影响视觉/眼睛） */
  stepOffset = 0;
  hp = 100; armor = 0; helmet = false; alive = true;
  slots: Record<Slot, WeaponState | null> = { primary: null, secondary: makeWeapon('wren'), melee: makeWeapon('fang') };
  slot: Slot = 'secondary';
  lastSlot: Slot = 'melee';
  readyAt = 0; nextFire = 0;
  reloadStart = 0; reloadEnd = 0;
  bloom = 0; punchP = 0; punchY = 0; shots = 0; lastShot = -9;
  scoped = false; rescope = false;
  fireLatch = false; altLatch = false;
  intent = emptyIntent();
  hasBomb = false;
  /** 正在下包/拆包 */
  action: 'plant' | 'defuse' | null = null;
  actionT = 0;
  stepDist = 0;
  kills = 0; deaths = 0;
  lastSeenByEnemy = -9;
  hurtAt = -9; diedAt = -9;
  deathDir = v3();
  brain!: BotBrain;

  constructor(public readonly id: number, public name: string, public team: Team) {}

  get weapon(): WeaponState { return this.slots[this.slot] ?? this.slots.melee!; }
  get height() { return STAND_H - this.crouch * CROUCH_DROP; }
  get speed2D() { return Math.hypot(this.vel.x, this.vel.z); }
  get reloading() { return this.reloadEnd > 0; }
  eye(): V3 { return { x: this.pos.x, y: this.pos.y + 1.62 - this.crouch * CROUCH_DROP, z: this.pos.z }; }
  chest(): V3 { return { x: this.pos.x, y: this.pos.y + 1.3 - this.crouch * CROUCH_DROP, z: this.pos.z }; }
  head(): V3 { return { x: this.pos.x, y: this.pos.y + 1.66 - this.crouch * CROUCH_DROP, z: this.pos.z }; }

  /** 当前散布（弧度），准星直接显示这个值 */
  spread(): number {
    const d = this.weapon.def;
    if (d.slot === 'melee') return 0.004;
    const base = this.scoped && d.scope ? d.scope.base : d.spread.base;
    const move = clamp(this.speed2D / 5 - 0.12, 0, 1) * d.spread.move;
    const s = base + move + this.bloom + (this.onGround ? 0 : 0.07);
    return s * (1 - 0.25 * this.crouch);
  }
}

/** 局部坐标命中盒：-Z 为正前方。站立尺寸，下蹲时腿部压缩、上身下移 */
interface HitPart { group: HitGroup; c: V3; h: V3 }
export const HITBOXES: HitPart[] = [
  { group: 'head', c: v3(0, 1.665, -0.02), h: v3(0.12, 0.14, 0.135) },
  { group: 'chest', c: v3(0, 1.36, 0), h: v3(0.21, 0.165, 0.145) },
  { group: 'belly', c: v3(0, 1.06, 0), h: v3(0.18, 0.135, 0.13) },
  { group: 'arm', c: v3(0.28, 1.28, -0.14), h: v3(0.07, 0.19, 0.25) },
  { group: 'arm', c: v3(-0.28, 1.28, -0.14), h: v3(0.07, 0.19, 0.25) },
  { group: 'leg', c: v3(0.11, 0.46, 0), h: v3(0.1, 0.46, 0.14) },
  { group: 'leg', c: v3(-0.11, 0.46, 0), h: v3(0.1, 0.46, 0.14) },
];

/** 射线 vs 角色命中盒，返回最近命中 */
export function rayActor(a: Actor, o: V3, d: V3, max: number): { t: number; group: HitGroup } | null {
  const rx = o.x - a.pos.x, rz = o.z - a.pos.z;
  const along = -(rx * d.x + rz * d.z), flat = d.x * d.x + d.z * d.z;
  const tc = flat > 1e-6 ? along / flat : 0;
  if ((rx + d.x * tc) ** 2 + (rz + d.z * tc) ** 2 > 0.6 || along < -1.2) return null;
  const c = Math.cos(a.yaw), s = Math.sin(a.yaw);
  // 世界 → 局部（绕 Y 旋转 -yaw）
  const lo = v3(rx * c - rz * s, o.y - a.pos.y, rx * s + rz * c);
  const ld = v3(d.x * c - d.z * s, d.y, d.x * s + d.z * c);
  const drop = a.crouch * CROUCH_DROP;
  let best: { t: number; group: HitGroup } | null = null;
  for (const p of HITBOXES) {
    const leg = p.group === 'leg';
    const hy = leg ? p.h.y - drop / 2 : p.h.y;
    const cy = leg ? hy : p.c.y - drop;
    let t0 = 0, t1 = best ? best.t : max, ok = true;
    for (const [oo, dd, cc, hh] of [[lo.x, ld.x, p.c.x, p.h.x], [lo.y, ld.y, cy, hy], [lo.z, ld.z, p.c.z, p.h.z]]) {
      if (Math.abs(dd) < 1e-9) { if (Math.abs(oo - cc) > hh) { ok = false; break; } continue; }
      let n = (cc - hh - oo) / dd, f = (cc + hh - oo) / dd;
      if (n > f) { const q = n; n = f; f = q; }
      t0 = Math.max(t0, n); t1 = Math.min(t1, f);
      if (t0 > t1) { ok = false; break; }
    }
    if (ok) best = { t: t0, group: p.group };
  }
  return best;
}
