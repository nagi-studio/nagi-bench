export type Team = 'T' | 'CT';
export type WeaponSlot = 'primary' | 'secondary' | 'melee';
export type WeaponCategory = 'rifle' | 'sniper' | 'pistol' | 'melee';
export type WeaponId = 'ak47' | 'm4a4' | 'awp' | 'glock' | 'usp' | 'deagle' | 'knife';
export type KillWeapon = WeaponId | 'c4';
export type HitZone = 'head' | 'chest' | 'stomach' | 'arms' | 'legs';
export type GamePhase = 'menu' | 'freeze' | 'live' | 'roundEnd' | 'matchEnd';
export type ScreenState = 'menu' | 'playing' | 'paused' | 'loadout' | 'matchEnd';
export type Difficulty = 'easy' | 'normal' | 'hard';
export type StartMode = 'pistol' | 'full';
export type C4Status = 'carried' | 'dropped' | 'planted' | 'defused' | 'exploded';
export type BombSite = 'A' | 'B';

export interface WeaponDef {
  id: WeaponId;
  name: string;
  shortName: string;
  slot: WeaponSlot;
  category: WeaponCategory;
  /** Base chest damage before hit-zone multipliers. */
  damage: number;
  /** Optional secondary-attack damage (knife heavy stab). */
  altDamage?: number;
  /** Rounds per minute. */
  rpm: number;
  automatic: boolean;
  magazine: number;
  reserve: number;
  reloadTime: number;
  /** Max hitscan distance in meters. */
  range: number;
  /** 0 = armor halves incoming damage, 1 = completely ignores armor. */
  armorPenetration: number;
  /** Base cone spread (degrees) while standing still. */
  spread: number;
  /** Additional spread at full run speed (degrees). */
  moveSpread: number;
  /** Spread added per shot while spraying (degrees). */
  spreadPerShot: number;
  /** Cap for accumulated spray spread (degrees). */
  maxSpread: number;
  /** Spray spread recovery (degrees / second). */
  spreadRecovery: number;
  /** Upward camera kick per shot (degrees). */
  recoilPitch: number;
  /** Random horizontal kick per shot (degrees). */
  recoilYaw: number;
  /** Recoil recovery (degrees / second). */
  recoilRecovery: number;
  moveSpeed: number;
  equipTime: number;
  canScope?: boolean;
  scopedFov?: number;
  unscopedSpread?: number;
  /** Distance from weapon origin to muzzle along -Z (used for flashes/tracers). */
  muzzleZ?: number;
  description: string;
}

export interface WeaponInstance {
  defId: WeaponId;
  mag: number;
  reserve: number;
}

export interface Settings {
  sensitivity: number;
  volume: number;
  muted: boolean;
  difficulty: Difficulty;
}

export interface MatchConfig {
  team: Team;
  startMode: StartMode;
  winRounds: number;
  difficulty: Difficulty;
}

export interface KillFeedEntry {
  id: number;
  killerName: string;
  killerTeam: Team | null;
  victimName: string;
  victimTeam: Team;
  weapon: KillWeapon;
  weaponLabel: string;
  headshot: boolean;
  playerInvolved: boolean;
  playerIsKiller: boolean;
}

export interface SlotHud {
  slot: WeaponSlot;
  id: WeaponId | null;
  name: string;
  shortName: string;
  active: boolean;
  mag: number;
  magSize: number;
  reserve: number;
  hasWeapon: boolean;
}

export interface PromptHud {
  type: 'plant' | 'defuse' | 'pickup';
  text: string;
  showProgress: boolean;
  progress: number;
}

export interface RadarMate {
  id: number;
  x: number;
  z: number;
  hasBomb: boolean;
  alive: boolean;
}

export interface RadarEnemy {
  id: number;
  x: number;
  z: number;
}

export interface RadarC4 {
  x: number;
  z: number;
  planted: boolean;
  dropped: boolean;
  carried: boolean;
  carriedByMate: boolean;
  status: C4Status;
}

export interface PlayerHud {
  alive: boolean;
  spectating: boolean;
  isTakeover: boolean;
  name: string;
  team: Team;
  health: number;
  armor: number;
  weaponId: WeaponId;
  weaponName: string;
  weaponShort: string;
  weaponCategory: WeaponCategory;
  slot: WeaponSlot;
  mag: number;
  magSize: number;
  reserve: number;
  reloading: boolean;
  reloadProgress: number;
  equipping: boolean;
  scoped: boolean;
  hasBomb: boolean;
  spreadPx: number;
  slots: SlotHud[];
  prompt: PromptHud | null;
  objective: string;
  isC4Carrier: boolean;
}

export interface BannerInfo {
  id: number;
  title: string;
  subtitle?: string;
  kind: 'round' | 'takeover' | 'death' | 'info' | 'bomb';
  tone: 't' | 'ct' | 'neutral';
  /** Lifetime in seconds (drives the CSS exit animation). */
  duration: number;
}

export interface RoundResultHud {
  winner: Team;
  reason: string;
  playerWon: boolean;
  scoreT: number;
  scoreCT: number;
}

export interface MatchResultHud {
  winner: Team;
  playerWon: boolean;
  scoreT: number;
  scoreCT: number;
}

export interface UserStats {
  kills: number;
  deaths: number;
  headshots: number;
  roundsWon: number;
}

export interface HudSnapshot {
  screen: ScreenState;
  phase: GamePhase;
  round: number;
  scoreT: number;
  scoreCT: number;
  winsNeeded: number;
  phaseTime: number;
  roundIsPistol: boolean;
  aliveT: number;
  aliveCT: number;
  c4Status: C4Status;
  c4Site: BombSite | null;
  c4Timer: number;
  plantProgress: number;
  defuseProgress: number;
  defusing: boolean;
  defusingByMate: boolean;
  player: PlayerHud;
  radar: {
    self: { x: number; z: number; yaw: number; alive: boolean };
    mates: RadarMate[];
    enemies: RadarEnemy[];
    c4: RadarC4;
  };
  killfeed: KillFeedEntry[];
  hitMarker: { seq: number; kind: 'hit' | 'head' | 'kill' };
  hurt: { seq: number; angle: number; amount: number };
  banner: BannerInfo | null;
  roundResult: RoundResultHud | null;
  matchResult: MatchResultHud | null;
  callout: string;
  objective: string;
  stats: UserStats;
  settings: Settings;
  config: MatchConfig;
  pointerLocked: boolean;
  showPointerHint: boolean;
  deathTimer: number;
}

export interface LoadoutChoice {
  primary?: WeaponId | null;
  secondary?: WeaponId;
  armor?: boolean;
}

export interface StartMatchOptions {
  team: Team;
  startMode: StartMode;
  winRounds?: number;
  difficulty?: Difficulty;
}

export const TEAM_LABEL: Record<Team, string> = { T: '恐怖分子', CT: '反恐精英' };
export const TEAM_SHORT: Record<Team, string> = { T: 'T', CT: 'CT' };
export const SLOT_LABEL: Record<WeaponSlot, string> = { primary: '主武器', secondary: '副武器', melee: '近战' };
