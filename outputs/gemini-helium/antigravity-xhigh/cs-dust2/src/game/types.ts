export type Team = 'T' | 'CT';

export type WeaponId = 'ak47' | 'm4a4' | 'awp' | 'glock' | 'usp' | 'deagle' | 'knife' | 'c4';

export type WeaponSlot = 1 | 2 | 3 | 4;

export type WeaponCategory = 'rifle' | 'sniper' | 'pistol' | 'melee' | 'bomb';

export type HitboxZone = 'head' | 'chest' | 'stomach' | 'arm' | 'leg';

export type SurfaceMaterial = 'sand' | 'stone' | 'wood' | 'crate' | 'metal' | 'tunnel' | 'site';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface WeaponDef {
  id: WeaponId;
  name: string;
  shortName: string;
  slot: WeaponSlot;
  category: WeaponCategory;
  price: number;
  allowedTeam: Team | 'BOTH';
  damage: number; // base chest damage (unarmored)
  armorPenetration: number; // fraction of damage passing through armor (0..1)
  headshotMult: number; // strictly 2.0 per spec
  rpm: number; // rounds per minute
  automatic: boolean;
  magSize: number;
  reserveAmmo: number;
  reloadTime: number; // seconds
  moveSpeed: number; // m/s while holding
  baseSpread: number; // radians standing accurate spread
  moveSpread: number; // extra radians when moving at full speed
  airSpread: number; // extra radians when airborne
  crouchMult: number; // spread multiplier while crouched
  recoilPerShot: number; // vertical kick in radians per shot
  recoilMax: number; // max accumulated recoil bloom radians
  recoilDecay: number; // decay per second
  recoilPitchKick: number; // camera pitch kick in radians
  recoilYawSpread: number; // horizontal spray range in radians
  recoilPattern: ReadonlyArray<[number, number]>; // [yawOffset, pitchOffset] normalized
  range: number; // max hitscan range in meters
  scoped?: boolean;
  scopeFov1?: number;
  scopeFov2?: number;
  scopedSpread?: number;
  killReward: number;
  penetrationPower: number; // ability to penetrate wood doors
  drawTime: number;
  soundType: 'ak47' | 'm4a4' | 'awp' | 'glock' | 'usp' | 'deagle' | 'knife' | 'c4';
}

export interface WeaponInstance {
  defId: WeaponId;
  ammoInMag: number;
  reserveAmmo: number;
}

export interface FloorSlab {
  id?: string;
  xMin: number;
  xMax: number;
  zMin: number;
  zMax: number;
  y: number; // top walkable surface elevation
  thickness?: number;
  material: SurfaceMaterial;
  label?: string;
}

export interface RampSlab {
  id?: string;
  xMin: number;
  xMax: number;
  zMin: number;
  zMax: number;
  axis: 'x' | 'z';
  yStart: number; // elevation at min of axis
  yEnd: number;   // elevation at max of axis
  material: SurfaceMaterial;
}

export interface SolidBox {
  id?: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  zMin: number;
  zMax: number;
  material: SurfaceMaterial;
  penetrable?: boolean;
  castShadow?: boolean;
  decorative?: boolean; // no collision
}

export interface OrientedBox {
  id?: string;
  cx: number;
  cy: number;
  cz: number;
  halfX: number;
  halfY: number;
  halfZ: number;
  yaw: number; // rotation around Y axis in radians
  material: SurfaceMaterial;
  penetrable?: boolean;
}

export interface BombSiteZone {
  id: 'A' | 'B';
  name: string;
  xMin: number;
  xMax: number;
  zMin: number;
  zMax: number;
  y: number;
}

export interface CalloutRegion {
  id: string;
  name: string;
  xMin: number;
  xMax: number;
  zMin: number;
  zMax: number;
  yHint: number;
  minimapLabel?: string;
}

export interface LightPoint {
  x: number;
  y: number;
  z: number;
  color: number;
  intensity: number;
  distance: number;
}

export interface Hitbox {
  zone: HitboxZone;
  cx: number;
  cy: number;
  cz: number;
  halfX: number;
  halfY: number;
  halfZ: number;
  yaw: number;
}

export type RoundPhase = 'MENU' | 'FREEZE' | 'LIVE' | 'BOMB_PLANTED' | 'ROUND_END';

export type MatchMode = 'pistol' | 'fullbuy';

export type BombState =
  | { status: 'carried'; carrierId: string }
  | { status: 'dropped'; x: number; y: number; z: number }
  | { status: 'planted'; site: 'A' | 'B'; x: number; y: number; z: number; timeLeft: number; totalTime: number }
  | { status: 'defused'; x: number; y: number; z: number }
  | { status: 'exploded'; x: number; y: number; z: number };

export interface CombatantState {
  id: string;
  name: string;
  team: Team;
  isPlayer: boolean;
  isAlive: boolean;
  pos: Vec3;
  vel: Vec3;
  yaw: number; // 0 faces -Z (North), +yaw rotates left (CCW looking from above)
  pitch: number; // radians, +up -down
  grounded: boolean;
  crouching: boolean;
  crouchAmount: number; // 0..1 smoothed
  hp: number;
  maxHp: number;
  armor: number;
  hasHelmet: boolean;
  cash: number;
  kills: number;
  deaths: number;
  assists: number;
  damageDealt: number;
  slots: Partial<Record<WeaponSlot, WeaponInstance>>;
  activeSlot: WeaponSlot;
  lastSlot: WeaponSlot;
  fireCooldown: number;
  reloading: boolean;
  reloadTimer: number;
  reloadTotal: number;
  drawTimer: number;
  recoilBloom: number;
  recoilShotIndex: number;
  lastShotTime: number;
  scopeLevel: 0 | 1 | 2;
  walkPhase: number;
  strideAccum: number;
  muzzleFlashTimer: number;
  hitFlashTimer: number;
  deathTimer: number;
  deathDir: number;
  plantingProgress: number; // 0..1
  defusingProgress: number; // 0..1
  spottedUntil: number; // simulation time until enemy remains visible on minimap
  lastSeenPos: Vec3 | null;
  callout: string;
}

export interface KillfeedItem {
  id: number;
  killerName: string;
  killerTeam: Team;
  victimName: string;
  victimTeam: Team;
  weaponId: WeaponId | 'c4_blast';
  weaponName: string;
  headshot: boolean;
  wallbang: boolean;
  timestamp: number;
}

export interface DamageArc {
  id: number;
  angleRad: number; // angle relative to player facing (0 = front, PI = behind)
  alpha: number;
}

export interface SoundPing {
  x: number;
  z: number;
  team: Team;
  time: number;
}

export interface MinimapActor {
  id: string;
  x: number;
  z: number;
  yaw: number;
  team: Team;
  isPlayer: boolean;
  isAlive: boolean;
  hasBomb: boolean;
  alpha: number;
}

export interface HudSnapshot {
  phase: RoundPhase;
  roundNumber: number;
  isPistolRound: boolean;
  roundMode: MatchMode;
  roundTimeLeft: number;
  tScore: number;
  ctScore: number;
  tAlive: number;
  ctAlive: number;
  roundWinner: Team | null;
  roundEndReason: string;
  playerTeam: Team;
  controllingId: string;
  controllingName: string;
  isSpectating: boolean;
  canTakeOver: boolean;
  spectateTargetAlive: boolean;
  hp: number;
  armor: number;
  hasHelmet: boolean;
  cash: number;
  activeSlot: WeaponSlot;
  activeWeapon: WeaponId;
  activeWeaponName: string;
  ammoInMag: number;
  reserveAmmo: number;
  reloading: boolean;
  reloadProgress: number;
  scopeLevel: 0 | 1 | 2;
  crosshairSpreadPx: number;
  hitMarkerAlpha: number;
  hitMarkerHeadshot: boolean;
  killFlashAlpha: number;
  damageFlashAlpha: number;
  damageArcs: DamageArc[];
  hasC4: boolean;
  inBombSite: 'A' | 'B' | null;
  canPlant: boolean;
  canDefuse: boolean;
  actionProgress: number;
  actionLabel: string;
  callout: string;
  bomb: BombState;
  slots: Array<{ slot: WeaponSlot; id: WeaponId; name: string; ammo: number; reserve: number }>;
  killfeed: KillfeedItem[];
  scoreboard: Array<{
    id: string;
    name: string;
    team: Team;
    isPlayer: boolean;
    isAlive: boolean;
    hp: number;
    kills: number;
    deaths: number;
    assists: number;
    cash: number;
    weapon: string;
    hasBomb: boolean;
  }>;
  minimapActors: MinimapActor[];
  soundPings: SoundPing[];
  pointerLocked: boolean;
  paused: boolean;
  buyMenuOpen: boolean;
  scoreboardOpen: boolean;
  muted: boolean;
  inBuyZone: boolean;
  aliveBanner: string;
}

export interface InputState {
  forward: boolean;
  back: boolean;
  left: boolean;
  right: boolean;
  jump: boolean;
  crouch: boolean;
  walk: boolean;
  fire: boolean;
  fireJustPressed: boolean;
  altFireJustPressed: boolean;
  reload: boolean;
  use: boolean;
}
