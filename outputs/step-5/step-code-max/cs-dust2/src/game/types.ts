export type Team = 'CT' | 'T';
export type WeaponId = 'ak47' | 'm4a4' | 'awp' | 'glock' | 'usp' | 'deagle' | 'knife';
export type WeaponSlot = 'primary' | 'secondary' | 'melee';
export type HitZone = 'head' | 'chest' | 'abdomen' | 'arms' | 'legs';
export type RoundPhase = 'buy' | 'live' | 'planted' | 'ended' | 'matchEnd';
export type GameStatus = 'menu' | 'playing';

export interface WeaponSpec {
  id: WeaponId;
  name: string;
  slot: WeaponSlot;
  damage: number;
  rpm: number;
  mag: number;
  reserve: number;
  reload: number;
  spread: number;
  moveSpread: number;
  recoil: number;
  auto: boolean;
  range: number;
  pellets: number;
  scoped?: boolean;
  color: number;
  sound: 'rifle' | 'm4' | 'sniper' | 'pistol' | 'heavyPistol' | 'knife';
}

export interface Vec2 {
  x: number;
  z: number;
}

export interface Collider {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  minY: number;
  maxY: number;
  tag?: string;
  active?: () => boolean;
}

export interface KillEvent {
  id: number;
  killer: string;
  victim: string;
  killerTeam: Team;
  victimTeam: Team;
  weapon: string;
  headshot: boolean;
  at: number;
}

export interface ActorSnapshot {
  id: number;
  name: string;
  team: Team;
  alive: boolean;
  controlled: boolean;
  x: number;
  z: number;
  yaw: number;
  health: number;
  armor: number;
  kills: number;
  deaths: number;
  weapon: WeaponId;
  ammo: number;
  reserve: number;
  hasBomb: boolean;
  visible: boolean;
  reloading: boolean;
  scoped: boolean;
}

export interface BombSnapshot {
  state: 'carried' | 'dropped' | 'planted' | 'defused' | 'exploded';
  x: number;
  z: number;
  timer: number;
  site: 'A' | 'B' | null;
}

export interface GameSnapshot {
  status: GameStatus;
  paused: boolean;
  pointerLocked: boolean;
  phase: RoundPhase;
  round: number;
  maxRounds: number;
  roundTime: number;
  bombTimer: number;
  buyTime: number;
  score: Record<Team, number>;
  actors: ActorSnapshot[];
  controlledId: number;
  killfeed: KillEvent[];
  bomb: BombSnapshot;
  message: string;
  submessage: string;
  interactProgress: number;
  interactLabel: string;
  hitMarker: number;
  damageFlash: number;
  scope: number;
  crosshairSpread: number;
  fps: number;
  spectating: boolean;
  roundResult: string;
  canBuy: boolean;
  buyOpen: boolean;
}

export interface EngineCallbacks {
  onSnapshot: (snapshot: GameSnapshot) => void;
  onPointerLock: (locked: boolean) => void;
}
