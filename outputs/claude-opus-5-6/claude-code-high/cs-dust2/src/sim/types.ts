import type { V3 } from '../core/math';
import type { MatId, SiteId } from '../map/level';
import type { HitPart, Slot, Team, WeaponId, WeaponState } from './weapons';

export type { Team } from './weapons';

/** 一帧输入。玩家与 AI 产出同一种指令，走同一套移动 / 开火代码。 */
export interface Cmd {
  /** 局部移动：+f 前，+s 右 */
  f: number;
  s: number;
  yaw: number;
  pitch: number;
  jump: boolean;
  crouch: boolean;
  walk: boolean;
  fire: boolean;
  /** 右键（边沿触发由 sim 处理） */
  alt: boolean;
  reload: boolean;
  use: boolean;
  slot: Slot | null;
  dropBomb: boolean;
}
export const emptyCmd = (): Cmd => ({
  f: 0, s: 0, yaw: 0, pitch: 0, jump: false, crouch: false, walk: false,
  fire: false, alt: false, reload: false, use: false, slot: null, dropBomb: false,
});

export interface Actor {
  id: number;
  name: string;
  team: Team;
  variant: number;
  alive: boolean;
  hp: number;
  armor: number;
  helmet: boolean;
  kit: boolean;

  pos: V3;
  prev: V3;
  vel: V3;
  yaw: number;
  pitch: number;
  prevYaw: number;
  prevPitch: number;
  grounded: boolean;
  crouch: number;
  airTime: number;
  stepDist: number;

  inv: Record<Slot, WeaponState | null>;
  slot: Slot;
  lastSlot: Slot;
  nextFire: number;
  reloadEnd: number;
  drawEnd: number;
  bloom: number;
  punch: { p: number; y: number };
  shots: number;
  lastShot: number;
  scope: number;
  rescope: number;
  prevAlt: boolean;
  prevFire: boolean;

  hasBomb: boolean;
  kills: number;
  deaths: number;
  assists: number;
  /** 本回合对该角色造成过伤害的人 → 累计伤害 */
  damagedBy: Map<number, number>;
  diedAt: number;
  deathDir: number;
  /** 敌方可见截止时刻（供小地图 / 情报） */
  spottedUntil: number;
  /** 回合结束生还则保留装备用的首选主武器 */
  prefPrimary: WeaponId | null;
  prefSecondary: WeaponId | null;
}

export type BombMode = 'none' | 'carried' | 'dropped' | 'planted' | 'defused' | 'exploded';
export interface Bomb {
  mode: BombMode;
  carrier: number;
  pos: V3;
  site: SiteId | null;
  explodeAt: number;
  nextBeep: number;
  planter: number;
  plantProgress: number;
  defuser: number;
  defuseProgress: number;
  noPickupBy: number;
  noPickupUntil: number;
}

export type Phase = 'freeze' | 'live' | 'over' | 'matchEnd';
export type WinReason = 'elimination' | 'explosion' | 'defuse' | 'time';
export type MatchMode = 'standard' | 'pistol' | 'rifle';
export type Difficulty = 'easy' | 'normal' | 'hard';

export interface MatchConfig {
  playerTeam: Team;
  mode: MatchMode;
  difficulty: Difficulty;
  /** 手枪局是否配发轻型护甲（无头盔） */
  pistolArmor: boolean;
  roundsToWin: number;
  seed: number;
  /** 无真人（自动化测试 / 观战） */
  spectate?: boolean;
}

export interface Round {
  no: number;
  phase: Phase;
  phaseEnd: number;
  pistol: boolean;
  winner: Team | null;
  reason: WinReason | null;
}

export type SimEvent =
  | { t: 'shot'; id: number; weapon: WeaponId; from: V3; to: V3; surface: MatId | null; n: V3 | null }
  | { t: 'swing'; id: number; hit: boolean; pos: V3 }
  | { t: 'dry'; id: number }
  | { t: 'reload'; id: number; weapon: WeaponId }
  | { t: 'draw'; id: number; weapon: WeaponId }
  | { t: 'scope'; id: number; level: number }
  | { t: 'step'; id: number; pos: V3; hard: boolean }
  | { t: 'jump'; id: number; pos: V3 }
  | { t: 'land'; id: number; pos: V3 }
  | { t: 'hit'; attacker: number; victim: number; part: HitPart; dmg: number; armored: boolean; pos: V3; from: V3 }
  | { t: 'kill'; attacker: number; victim: number; assist: number; weapon: WeaponId | 'c4'; head: boolean }
  | { t: 'bomb'; k: 'pickup' | 'drop' | 'plantStart' | 'plantTick' | 'planted' | 'defuseStart' | 'defuseStop' | 'defused' | 'beep' | 'explode'; pos: V3; id: number }
  | { t: 'round'; k: 'freeze' | 'live' | 'end' | 'match' | 'halftime'; winner: Team | null; reason: WinReason | null }
  | { t: 'takeover'; id: number }
  | { t: 'radio'; team: Team; id: number; text: string };
