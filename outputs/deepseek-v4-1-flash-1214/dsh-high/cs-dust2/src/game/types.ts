// ---------------------------------------------------------------------------
// DUST2 // STRIKE PROTOCOL — shared types
// ---------------------------------------------------------------------------

export type Team = 'T' | 'CT';
export type WeaponId = 'ak47' | 'm4a4' | 'awp' | 'glock' | 'usp' | 'deagle' | 'knife';
export type WeaponSlot = 'primary' | 'secondary' | 'melee';
export type HitZone = 'head' | 'chest' | 'abdomen' | 'arms' | 'legs';
export type RoundPhase = 'menu' | 'freeze' | 'live' | 'planted' | 'roundEnd' | 'matchEnd';
export type PrimaryPref = 'default' | 'awp';
export type SidearmPref = 'default' | 'deagle';
export type GameMode = 'pistol' | 'fullbuy';
export type SiteId = 'A' | 'B';
export type BombState = 'none' | 'carried' | 'dropped' | 'planted' | 'defused' | 'exploded';
export type ActionKind = 'none' | 'planting' | 'defusing';
export type FloorStyle = 'sand' | 'site' | 'long' | 'mid' | 'catwalk' | 'tunnel' | 'spawnT' | 'spawnCT' | 'corridor';

export interface Vec2 {
  x: number;
  z: number;
}

export interface Rect {
  x1: number;
  x2: number;
  z1: number;
  z2: number;
}

export interface Collider {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
  kind: 'wall' | 'crate' | 'door';
  tag?: string;
}

export interface MatchConfig {
  team: Team;
  firstRoundPistol: boolean;
  primaryPref: PrimaryPref;
  sidearmPref: SidearmPref;
}

export interface WeaponState {
  id: WeaponId;
  ammo: number;
  reserve: number;
}

export interface ActorLoadout {
  primary: WeaponState | null;
  secondary: WeaponState | null;
  melee: WeaponState | null;
}

export interface Actor {
  id: number;
  name: string;
  team: Team;
  isHumanSlot: boolean;
  /** true while a human is directly controlling this actor */
  controlled: boolean;
  alive: boolean;
  health: number;
  armor: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  yaw: number;
  pitch: number;
  onGround: boolean;
  moveSpeed: number;
  loadout: ActorLoadout;
  currentSlot: WeaponSlot;
  fireCooldown: number;
  reloadTimer: number;
  reloadTotal: number;
  switchTimer: number;
  recoilPitch: number;
  recoilYaw: number;
  bloom: number;
  lastShotAt: number;
  hasBomb: boolean;
  action: ActionKind;
  actionProgress: number;
  /** true when bot controller owns the current action */
  actionByBot: boolean;
  kills: number;
  deaths: number;
  headshots: number;
  damageDealt: number;
  spottedUntil: number;
  revealedUntil: number;
  lastAttackerId: number | null;
  lastAttackedAt: number;
  stepTimer: number;
  ai: BotBrain | null;
  /** extra per-actor view state */
  deathTime: number;
  hitFlash: number;
}

export interface BotBrain {
  seed: number;
  role: 'attack' | 'escort' | 'carrier' | 'guard' | 'defuse' | 'pickup' | 'hold';
  site: SiteId | null;
  /** ordered patrol / hold points for this objective */
  points: Vec2[];
  pointIndex: number;
  via: Vec2 | null;
  viaPassed: boolean;
  path: Vec2[];
  pathIndex: number;
  pathGoal: Vec2 | null;
  repathTimer: number;
  waitTimer: number;
  stuckTimer: number;
  scanTimer: number;
  targetId: number | null;
  targetSince: number;
  lastSeenAt: number;
  reactionLeft: number;
  burstLeft: number;
  burstPause: number;
  strafeDir: number;
  strafeTimer: number;
  atPoint: boolean;
  lookSeed: number;
  alertedAt: number;
  alertedYaw: number;
  arrivedOnce: boolean;
}

export interface KillFeedEntry {
  id: number;
  killerName: string;
  killerTeam: Team;
  victimName: string;
  victimTeam: Team;
  weaponName: string;
  headshot: boolean;
  createdAt: number;
  expiresAt: number;
}

export interface Announcement {
  id: number;
  text: string;
  sub: string;
  tone: 'info' | 'warn' | 'good' | 'bad' | 'bomb';
  until: number;
}

export type HitMarker = {
  id: number;
  headshot: boolean;
  kill: boolean;
  zone: HitZone;
} | null;

export interface PlayerSummary {
  id: number;
  name: string;
  team: Team;
  alive: boolean;
  health: number;
  armor: number;
  x: number;
  z: number;
  yaw: number;
  isHumanSlot: boolean;
  controlled: boolean;
  kills: number;
  deaths: number;
  headshots: number;
  damage: number;
  weaponName: string;
  hasBomb: boolean;
  spotted: boolean;
  attacking: boolean;
}

export interface BuyOptions {
  team: Team;
  isPistolRound: boolean;
  primary: PrimaryPref;
  sidearm: SidearmPref;
  primaryName: string;
  sidearmName: string;
}

export interface ControlSnapshot {
  ammoMag: number;
  ammoReserve: number;
  weaponId: WeaponId;
  weaponName: string;
  weaponSlot: WeaponSlot;
  reloading: boolean;
  reloadProgress: number;
  melee: boolean;
  scoped: boolean;
  scopeAmount: number;
  crosshairGap: number;
  crosshairHidden: boolean;
  hasBomb: boolean;
  action: ActionKind;
  actionProgress: number;
  canPlant: boolean;
  canDefuse: boolean;
  nearDroppedBomb: boolean;
  inSite: SiteId | null;
  zoneName: string;
  health: number;
  armor: number;
  alive: boolean;
  speed: number;
}

export interface DeadSpectateInfo {
  active: boolean;
  spectatingName: string;
  candidateIndex: number;
  candidateCount: number;
  takeoverIn: number;
  autoTakeover: boolean;
}

export interface RoundResult {
  winner: Team | null;
  reason: string;
  detail: string;
  scoreT: number;
  scoreCT: number;
  roundNumber: number;
  matchWinner: Team | null;
}

export interface HudSnapshot {
  seq: number;
  now: number;
  started: boolean;
  phase: RoundPhase;
  modal: 'none' | 'buy';
  paused: boolean;
  pointerLocked: boolean;
  pauseMenu: boolean;
  roundNumber: number;
  scoreT: number;
  scoreCT: number;
  targetScore: number;
  roundTimeLeft: number;
  freezeTimeLeft: number;
  bombTimeLeft: number;
  roundEndTimeLeft: number;
  roundWinner: Team | null;
  roundReason: string;
  roundDetail: string;
  matchWinner: Team | null;
  lastRound: RoundResult;
  team: Team;
  isPistolRound: boolean;
  config: MatchConfig;
  activeActorId: number;
  controlledActorId: number;
  humanActorId: number;
  isSpectating: boolean;
  spectateInfo: DeadSpectateInfo | null;
  control: ControlSnapshot;
  weapons: {
    primary: WeaponState | null;
    secondary: WeaponState | null;
    melee: WeaponState | null;
    slot: WeaponSlot;
  };
  bomb: {
    state: BombState;
    x: number;
    z: number;
    timeLeft: number;
    carrierId: number | null;
    carrierName: string;
    site: SiteId | null;
    droppedAt: number;
  };
  killfeed: KillFeedEntry[];
  hitMarker: HitMarker;
  announcement: Announcement | null;
  prompt: string;
  buy: BuyOptions;
  players: PlayerSummary[];
  aliveT: number;
  aliveCT: number;
  explosionFlashUntil: number;
  damageFlashUntil: number;
  scopeAmount: number;
}

export interface GameEvents {
  phase?: RoundPhase;
  modal?: 'none' | 'buy';
  paused?: boolean;
  kill?: KillFeedEntry;
  roundResult?: RoundResult;
}
