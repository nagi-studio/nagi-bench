import type { Vec3 } from './math';
import type { Site } from './map';
import type { Body } from './physics';
import type { HitZone, Slot, WeaponId } from './weapons';

export type Team = 'atk' | 'def';
export const other = (t: Team): Team => (t === 'atk' ? 'def' : 'atk');
export const TEAM_NAME: Record<Team, string> = { atk: '锈潮', def: '白闸' };

/** 玩家输入与 AI 决策都产出同一种指令，由模拟层统一执行 */
export interface Command {
  /** 相对视角的前后 / 左右输入，[-1,1] */
  forward: number;
  right: number;
  jump: boolean;
  crouch: boolean;
  walk: boolean;
  fire: boolean;
  /** 右键按下沿 */
  scope: boolean;
  reload: boolean;
  use: boolean;
  slot: Slot | null;
  yaw: number;
  pitch: number;
}

export const emptyCommand = (yaw = 0, pitch = 0): Command => ({
  forward: 0, right: 0, jump: false, crouch: false, walk: false, fire: false,
  scope: false, reload: false, use: false, slot: null, yaw, pitch,
});

export interface WeaponState { id: WeaponId; ammo: number; reserve: number }

export interface Actor extends Body {
  id: number;
  name: string;
  team: Team;
  human: boolean;
  alive: boolean;
  prev: Vec3;
  yaw: number;
  pitch: number;
  hp: number;
  armor: number;
  helmet: boolean;
  weapons: Record<Slot, WeaponState | null>;
  slot: Slot;
  /** 距下次可开火 */
  cooldown: number;
  drawing: number;
  reloading: number;
  triggerHeld: boolean;
  bloom: number;
  punchPitch: number;
  punchYaw: number;
  /** 0=未开镜，1..n 为各档 */
  scope: number;
  crouching: boolean;
  walking: boolean;
  stepDist: number;
  /** 最近一次开火时间，用于动画与 AI 听觉 */
  lastShot: number;
  lastHurt: number;
  /** 安放 / 拆除进度（秒） */
  usingTime: number;
  using: 'plant' | 'defuse' | null;
  deathTime: number;
  deathDir: number;
  kills: number;
  deaths: number;
  /** 被敌方任意存活成员最后看见的时间 */
  spottedAt: number;
}

export type BombStatus = 'carried' | 'dropped' | 'planted' | 'defused' | 'exploded';
export interface Bomb {
  status: BombStatus;
  carrier: number;
  pos: Vec3;
  site: Site | null;
  timer: number;
  nextBeep: number;
  /** 丢出后禁止原持有者立即捡回 */
  blockUntil: number;
  blockId: number;
}

export type Phase = 'freeze' | 'live' | 'planted' | 'over' | 'match';
export type WinReason = 'elimination' | 'explosion' | 'defuse' | 'timeout';
export type MatchMode = 'match' | 'pistol' | 'rifle';
export type Difficulty = 'easy' | 'normal' | 'hard';

export interface MatchConfig {
  mode: MatchMode;
  team: Team;
  difficulty: Difficulty;
  /** 手枪局护甲配置 */
  pistolArmor: 0 | 50;
  /** 无真人参与，全 AI 演示 */
  spectate: boolean;
}

export type SimEvent =
  | { type: 'shot'; actor: number; weapon: WeaponId; from: Vec3; to: Vec3; hitWorld: boolean; normal: Vec3 | null }
  | { type: 'swing'; actor: number; pos: Vec3 }
  | { type: 'hit'; attacker: number; victim: number; zone: HitZone; damage: number; pos: Vec3; armor: boolean }
  | { type: 'kill'; attacker: number; victim: number; weapon: WeaponId | 'c4'; headshot: boolean; time: number }
  | { type: 'reload'; actor: number; weapon: WeaponId; pos: Vec3 }
  | { type: 'dry'; actor: number; pos: Vec3 }
  | { type: 'draw'; actor: number; weapon: WeaponId }
  | { type: 'scope'; actor: number; level: number }
  | { type: 'step'; actor: number; pos: Vec3; surface: 'stone' | 'metal' }
  | { type: 'land'; actor: number; pos: Vec3 }
  | { type: 'plantStart' | 'planted' | 'defuseStart' | 'defused' | 'exploded' | 'beep' | 'bombDrop'; pos: Vec3; actor: number }
  | { type: 'bombPickup'; pos: Vec3; actor: number }
  | { type: 'roundStart'; pistol: boolean; round: number }
  | { type: 'live' }
  | { type: 'roundEnd'; winner: Team; reason: WinReason }
  | { type: 'swapSides' }
  | { type: 'matchEnd'; winner: Team | null };
