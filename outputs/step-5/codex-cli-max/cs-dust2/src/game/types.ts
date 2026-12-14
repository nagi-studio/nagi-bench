import type * as THREE from 'three';

export type Team = 'CT' | 'T';
export type WeaponId = 'ak47' | 'm4a4' | 'awp' | 'glock' | 'usp' | 'deagle' | 'knife';
export type WeaponSlot = 'primary' | 'secondary' | 'melee';
export type HitZone = 'head' | 'chest' | 'abdomen' | 'arms' | 'legs';
export type MatchMode = 'pistol' | 'full';
export type GamePhase = 'menu' | 'playing' | 'roundOver' | 'matchOver';
export type BombState = 'carried' | 'dropped' | 'planted' | 'defused' | 'exploded';
export type AIState = 'advance' | 'engage' | 'plant' | 'defuse' | 'defend' | 'patrol' | 'dead';

export interface WeaponDefinition {
  id: WeaponId;
  name: string;
  slot: WeaponSlot;
  damage: number;
  headMultiplier: number;
  rpm: number;
  magazine: number;
  reserve: number;
  reloadTime: number;
  spread: number;
  moveSpread: number;
  recoil: number;
  recoilRecovery: number;
  automatic: boolean;
  scoped?: boolean;
  pellets?: number;
  range: number;
  cost: number;
  color: number;
  sound: 'ak' | 'm4' | 'awp' | 'pistol' | 'heavyPistol' | 'knife';
}

export interface AmmoState {
  mag: number;
  reserve: number;
}

export interface Collider {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
  enabled: boolean;
  kind: 'wall' | 'crate' | 'door';
}

export interface Door {
  left: THREE.Mesh;
  right: THREE.Mesh;
  collider: Collider;
  baseLeftX: number;
  baseRightX: number;
  openness: number;
  target: number;
}

export interface ActorAI {
  state: AIState;
  destination: THREE.Vector2;
  path: THREE.Vector2[];
  pathIndex: number;
  replanTimer: number;
  scanTimer: number;
  targetId: string | null;
  lostTargetTimer: number;
  reactionTimer: number;
  burstRemaining: number;
  burstPause: number;
  strafeDirection: number;
  strafeTimer: number;
  objectiveIndex: number;
  channelProgress: number;
  aimJitter: number;
}

export interface Actor {
  id: string;
  name: string;
  team: Team;
  slot: number;
  isPlayerSlot: boolean;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  yaw: number;
  pitch: number;
  viewPitch: number;
  recoilOffset: number;
  health: number;
  armor: number;
  helmet: boolean;
  alive: boolean;
  grounded: boolean;
  weapons: Partial<Record<WeaponSlot, WeaponId>>;
  currentSlot: WeaponSlot;
  ammo: Record<WeaponId, AmmoState>;
  reloading: boolean;
  reloadEndsAt: number;
  nextFireAt: number;
  spread: number;
  scoped: boolean;
  moving: boolean;
  sprinting: boolean;
  stepDistance: number;
  kills: number;
  deaths: number;
  damageFlashUntil: number;
  lastAttackerId: string | null;
  model: THREE.Group;
  hitMeshes: THREE.Mesh[];
  hitZones: Partial<Record<HitZone, THREE.Object3D>>;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  weaponMount: THREE.Group;
  muzzle: THREE.Object3D;
  ai: ActorAI;
}

export interface KillfeedEntry {
  id: number;
  killer: string;
  victim: string;
  killerTeam: Team;
  victimTeam: Team;
  weapon: WeaponId;
  headshot: boolean;
  time: number;
}

export interface Bomb {
  state: BombState;
  carrierId: string | null;
  position: THREE.Vector3;
  timer: number;
  site: 'A' | 'B' | null;
  mesh: THREE.Group;
  light: THREE.PointLight;
  beepTimer: number;
  plantProgress: number;
  defuseProgress: number;
}

export interface RadarActor {
  id: string;
  x: number;
  z: number;
  yaw: number;
  team: Team;
  alive: boolean;
  visible: boolean;
  controlled: boolean;
}

export interface RadarWall {
  x: number;
  z: number;
  width: number;
  depth: number;
}

export interface HUDState {
  phase: GamePhase;
  mode: MatchMode;
  playerTeam: Team;
  round: number;
  roundTime: number;
  bombTimer: number;
  bombState: BombState;
  bombSite: 'A' | 'B' | null;
  scoreCT: number;
  scoreT: number;
  health: number;
  armor: number;
  helmet: boolean;
  alive: boolean;
  ammo: number;
  reserve: number;
  weapon: WeaponId;
  weaponName: string;
  slots: Array<{ slot: WeaponSlot; weapon: WeaponId | null; active: boolean }>;
  reloading: boolean;
  reloadProgress: number;
  spread: number;
  scoped: boolean;
  pointerLocked: boolean;
  buyOpen: boolean;
  scoreboardOpen: boolean;
  credits: number;
  kills: number;
  deaths: number;
  killfeed: KillfeedEntry[];
  radarActors: RadarActor[];
  radarWalls: RadarWall[];
  bombPosition: { x: number; z: number } | null;
  interaction: string | null;
  interactionProgress: number;
  hitMarker: number;
  damageFlash: number;
  roundResult: { winner: Team; reason: string } | null;
  matchWinner: Team | null;
  spectatingName: string | null;
  carrierName: string | null;
  teamRoster: Array<{ id: string; name: string; team: Team; alive: boolean; kills: number; deaths: number; controlled: boolean }>;
  notification: string | null;
}

export interface MapRegion {
  name: string;
  label: string;
  x: number;
  z: number;
  radius: number;
}
