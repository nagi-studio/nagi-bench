import type { BombSite, C4Status, Team, WeaponInstance } from './types';
import type { CharacterVisual } from './render/CharacterVisual';
import type { BotController } from './ai/BotController';

export interface Vec3Mut {
  x: number;
  y: number;
  z: number;
}

export interface Character {
  id: number;
  name: string;
  team: Team;
  isBot: boolean;
  isOriginalPlayer: boolean;
  pos: Vec3Mut;
  vel: Vec3Mut;
  yaw: number;
  pitch: number;
  onGround: boolean;

  alive: boolean;
  health: number;
  armor: number;
  deathTime: number;

  loadout: WeaponInstance[];
  current: number;
  lastSlot: number;

  equipTimer: number;
  fireCooldown: number;
  reloading: boolean;
  reloadTimer: number;
  reloadTotal: number;
  scoped: boolean;

  shotSpread: number;
  recoilPitch: number;
  recoilYaw: number;
  sinceShot: number;

  stepDistance: number;
  stepPhase: number;
  moveSpeedNorm: number;
  heavyStabQueued?: boolean;
  swingCooldown?: number;

  lastDamageTime: number;
  lastAttackerId: number;
  spottedUntil: number;

  kills: number;
  deaths: number;

  visual: CharacterVisual;
  bot: BotController | null;

  /** Player look angles when this character is player-controlled (engine-level actually) */
  // (player look values live in GameEngine.lookYaw / lookPitch)
}

export interface C4State {
  status: C4Status;
  carrierId: number | null;
  pos: Vec3Mut;
  site: BombSite | null;
  timer: number;
  plantProgress: number;
  plantingId: number | null;
  defuseProgress: number;
  defusingId: number | null;
  dropTime: number;
  beepTimer: number;
  defuseTickTimer: number;
  plantTickTimer: number;
  blastDone: boolean;
}

export type BotRole = 'entry' | 'support' | 'lurker' | 'carrier' | 'anchor' | 'rotator';

export type BotMode = 'freeze' | 'move' | 'hold' | 'engage' | 'plant' | 'defuse' | 'pickup';

export interface RoundPlan {
  roundNumber: number;
  tSite: BombSite;
  lurkerReleaseTime: number;
  ctAlertSite: BombSite | null;
  ctAlertTime: number;
  siteCallout: BombSite | null;
}

export const PLANT_TIME = 3.2;
export const DEFUSE_TIME = 5.0;
export const C4_TIMER = 40.0;
export const ROUND_LIVE_TIME = 115.0;
export const FREEZE_TIME = 5.0;
export const ROUND_END_TIME = 4.6;
export const PLAYER_TAKEOVER_TIME = 1.35;
