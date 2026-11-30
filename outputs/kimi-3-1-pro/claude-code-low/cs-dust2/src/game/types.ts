export type Team = 'T' | 'CT';
export type WeaponSlot = 'primary' | 'secondary' | 'melee';
export type WeaponId = 'ak' | 'm4' | 'awp' | 'glock' | 'usp' | 'deagle' | 'knife';
export type HitZone = 'head' | 'chest' | 'abdomen' | 'arms' | 'legs';
export type RoundPhase = 'freeze' | 'live' | 'ended';
export type AIState = 'idle' | 'advance' | 'engage' | 'plant' | 'defuse' | 'retrieve' | 'guard';
export type Vec3 = { x: number; y: number; z: number };

export interface WeaponSpec {
  id: WeaponId;
  name: string;
  shortName: string;
  slot: WeaponSlot;
  damage: number;
  headMultiplier: 2;
  armorPenetration: number;
  fireInterval: number;
  magazine: number;
  reserve: number;
  reloadTime: number;
  spread: number;
  moveSpread: number;
  recoil: number;
  range: number;
  automatic: boolean;
  price: number;
  tracer: string;
}

export interface AmmoState {
  mag: number;
  reserve: number;
}

export interface Actor {
  id: number;
  name: string;
  team: Team;
  isPlayer: boolean;
  position: Vec3;
  velocity: Vec3;
  yaw: number;
  pitch: number;
  radius: number;
  height: number;
  health: number;
  armor: number;
  alive: boolean;
  grounded: boolean;
  money: number;
  kills: number;
  deaths: number;
  inventory: Partial<Record<WeaponSlot, WeaponId>>;
  ammo: Partial<Record<WeaponId, AmmoState>>;
  equipped: WeaponSlot;
  nextShot: number;
  reloadEnd: number;
  reloading: boolean;
  recoil: number;
  footstepClock: number;
  deathTime: number;
  ai: {
    state: AIState;
    path: Vec3[];
    pathIndex: number;
    nextThink: number;
    nextPath: number;
    targetId: number | null;
    reactionAt: number;
    route: Vec3[];
    routeIndex: number;
    strafe: number;
    stuckTime: number;
    lastPosition: Vec3;
    plantBias: number;
  };
}

export interface BombState {
  carrierId: number | null;
  position: Vec3;
  dropped: boolean;
  planted: boolean;
  site: 'A' | 'B' | null;
  plantStart: number;
  explodeAt: number;
  defuseProgress: number;
  defuserId: number | null;
  nextBeep: number;
}

export interface PlantAction {
  actorId: number;
  kind: 'plant' | 'defuse';
  progress: number;
  duration: number;
}

export interface KillfeedItem {
  id: number;
  killer: string;
  killerTeam: Team;
  victim: string;
  victimTeam: Team;
  weapon: string;
  headshot: boolean;
  time: number;
}

export interface ActorSnapshot {
  id: number;
  name: string;
  team: Team;
  isPlayer: boolean;
  alive: boolean;
  health: number;
  armor: number;
  kills: number;
  deaths: number;
  money: number;
  weapon: WeaponId | null;
  mag: number;
  reserve: number;
  reloading: boolean;
  aiState: AIState;
  hasBomb: boolean;
  x: number;
  z: number;
  yaw: number;
  visible: boolean;
}

export interface GameSnapshot {
  phase: RoundPhase;
  round: number;
  roundTime: number;
  freezeTime: number;
  team: Team;
  controlledId: number;
  spectatedId: number;
  scoreT: number;
  scoreCT: number;
  actors: ActorSnapshot[];
  killfeed: KillfeedItem[];
  bomb: BombState;
  winner: Team | null;
  endReason: string;
  paused: boolean;
  scoped: boolean;
  crosshair: number;
  interaction: string;
  interactionProgress: number;
  buyOpen: boolean;
  canBuy: boolean;
  message: string;
}

export interface GameEvent {
  type: 'shot' | 'reload' | 'hit' | 'kill' | 'step' | 'scope' | 'plant' | 'defuse' | 'beep' | 'explosion' | 'impact' | 'round';
  actorId?: number;
  position?: Vec3;
  weapon?: WeaponId;
  headshot?: boolean;
  color?: string;
}

export interface InputState {
  forward: boolean;
  back: boolean;
  left: boolean;
  right: boolean;
  jump: boolean;
  fire: boolean;
  altFire: boolean;
  interact: boolean;
  walk: boolean;
}
