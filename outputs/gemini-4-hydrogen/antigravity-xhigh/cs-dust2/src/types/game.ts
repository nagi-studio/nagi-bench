export type Team = 'T' | 'CT';

export type WeaponId =
  | 'ak47'
  | 'm4a4'
  | 'awp'
  | 'glock'
  | 'usp'
  | 'deagle'
  | 'knife';

export type WeaponSlot = 'primary' | 'secondary' | 'melee' | 'c4';

export type HitboxZone = 'head' | 'chest' | 'stomach' | 'arm' | 'leg';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface WeaponSpec {
  id: WeaponId;
  name: string;
  shortName: string;
  slot: Exclude<WeaponSlot, 'c4'>;
  teamRestriction?: Team;
  price: number;
  baseDamage: number;
  armorPenetration: number;
  fireRateRPM: number;
  isAutomatic: boolean;
  magSize: number;
  reserveMax: number;
  reloadTime: number;
  recoilPitch: number;
  recoilYaw: number;
  baseSpread: number;
  moveSpread: number;
  crouchSpreadFactor: number;
  scopeFovs?: number[];
  range: number;
  moveSpeedMult: number;
  killReward: number;
  soundProfile: WeaponId;
  isMelee?: boolean;
}

export interface WeaponRuntimeState {
  weaponId: WeaponId;
  ammoInMag: number;
  ammoReserve: number;
}

export type BotIntent =
  | 'HOLD'
  | 'PUSH_SITE'
  | 'PATROL'
  | 'ENGAGE'
  | 'PICKUP_C4'
  | 'PLANT_C4'
  | 'GUARD_C4'
  | 'ROTATE_DEFUSE'
  | 'DEFUSE_C4';

export interface BotBrainState {
  intent: BotIntent;
  targetSite: 'A' | 'B';
  assignedNodeId: string;
  path: string[];
  pathIndex: number;
  targetEnemyId: string | null;
  lastEnemySeenPos: Vec3 | null;
  lastEnemySeenAt: number;
  reactionReadyAt: number;
  burstCounter: number;
  burstCooldownUntil: number;
  strafeDir: number;
  strafeTimer: number;
  stuckTimer: number;
  lastProgressPos: Vec3;
  repathAt: number;
  noiseOffset: number;
}

export interface ActorState {
  id: string;
  name: string;
  team: Team;
  isHuman: boolean;
  alive: boolean;
  hp: number;
  maxHp: number;
  armor: number;
  hasHelmet: boolean;
  money: number;
  kills: number;
  deaths: number;
  position: Vec3;
  velocity: Vec3;
  yaw: number;
  pitch: number;
  grounded: boolean;
  crouching: boolean;
  walking: boolean;
  activeSlot: WeaponSlot;
  lastWeaponSlot: Exclude<WeaponSlot, 'c4'>;
  inventory: {
    primary: WeaponRuntimeState | null;
    secondary: WeaponRuntimeState | null;
    melee: WeaponRuntimeState;
  };
  hasC4: boolean;
  reloadingUntil: number;
  reloadDuration: number;
  nextFireTime: number;
  equipReadyTime: number;
  recoilPitch: number;
  recoilYaw: number;
  spreadBloom: number;
  scopeLevel: number;
  stepAccum: number;
  animWalkPhase: number;
  muzzleFlashUntil: number;
  hurtFlashUntil: number;
  lastHitZone: HitboxZone | null;
  spottedByEnemyUntil: number;
  bot: BotBrainState;
}

export type MapMaterialType =
  | 'sandstone'
  | 'sand_floor'
  | 'brick_trim'
  | 'dark_stone'
  | 'crate_wood'
  | 'crate_metal'
  | 'door_wood'
  | 'door_metal'
  | 'plant_zone_a'
  | 'plant_zone_b'
  | 'pit_floor'
  | 'concrete';

export interface MapBox {
  id: string;
  minX: number;
  minY: number;
  minZ: number;
  maxX: number;
  maxY: number;
  maxZ: number;
  yaw?: number;
  material: MapMaterialType;
  blocksMovement?: boolean;
  blocksSight?: boolean;
  blocksBullets?: boolean;
  detailGroup?: string;
}

export interface MapRamp {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  yMin: number;
  yMax: number;
  axis: 'x' | 'z';
  highAtMax: boolean;
  material: MapMaterialType;
}

export interface PlantZone {
  site: 'A' | 'B';
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  y: number;
  center: Vec3;
}

export interface NavNode {
  id: string;
  area: string;
  x: number;
  y: number;
  z: number;
  neighbors: string[];
  tags?: string[];
}

export interface AreaLabel {
  name: string;
  cnName: string;
  x: number;
  z: number;
}

export type C4State =
  | 'carried'
  | 'dropped'
  | 'planting'
  | 'planted'
  | 'defused'
  | 'exploded';

export interface C4Data {
  state: C4State;
  carrierId: string | null;
  planterId: string | null;
  defuserId: string | null;
  position: Vec3;
  site: 'A' | 'B' | null;
  plantProgress: number;
  defuseProgress: number;
  bombTimer: number;
  bombDuration: number;
}

export type RoundPhase = 'freeze' | 'live' | 'round_end';

export interface KillFeedItem {
  id: string;
  killerName: string;
  killerTeam: Team;
  victimName: string;
  victimTeam: Team;
  weaponShort: string;
  headshot: boolean;
  timestamp: number;
}

export interface MinimapActorMarker {
  id: string;
  team: Team;
  x: number;
  z: number;
  yaw: number;
  alive: boolean;
  isViewed: boolean;
  spotted: boolean;
  hasC4: boolean;
}

export interface ScoreboardRow {
  id: string;
  name: string;
  team: Team;
  isHuman: boolean;
  alive: boolean;
  kills: number;
  deaths: number;
  money: number;
  hasC4: boolean;
  weaponName: string;
}

export interface HitMarkerInfo {
  until: number;
  headshot: boolean;
  kill: boolean;
}

export interface DamageDirectionIndicator {
  id: number;
  fromAngle: number;
  until: number;
}

export interface HudSnapshot {
  matchStarted: boolean;
  pointerLocked: boolean;
  buyMenuOpen: boolean;
  scoreboardOpen: boolean;
  pauseMenuOpen: boolean;
  playerTeam: Team;
  roundNumber: number;
  isPistolRound: boolean;
  phase: RoundPhase;
  phaseTimer: number;
  ctScore: number;
  tScore: number;
  roundWinner: Team | null;
  roundWinReason: string;
  matchWinner: Team | null;

  controlledId: string;
  viewedId: string;
  viewedName: string;
  viewedTeam: Team;
  isDead: boolean;
  isSpectating: boolean;
  canTakeOverBot: boolean;
  humanAlive: boolean;

  hp: number;
  armor: number;
  hasHelmet: boolean;
  money: number;
  activeSlot: WeaponSlot;
  weaponId: WeaponId | 'c4';
  weaponName: string;
  ammoInMag: number;
  ammoReserve: number;
  reloading: boolean;
  reloadProgress: number;
  hasPrimary: boolean;
  primaryName: string | null;
  secondaryName: string | null;
  hasC4: boolean;
  scopeLevel: number;
  crosshairSpread: number;

  canPlantC4: boolean;
  plantSiteLabel: 'A' | 'B' | null;
  canDefuseC4: boolean;
  inBuyZone: boolean;
  currentAreaName: string;

  c4: {
    state: C4State;
    site: 'A' | 'B' | null;
    bombTimer: number;
    bombDuration: number;
    plantProgress: number;
    defuseProgress: number;
    x: number;
    z: number;
    visibleOnRadar: boolean;
  };

  ctAlive: number;
  tAlive: number;
  ctPlayersAlive: boolean[];
  tPlayersAlive: boolean[];

  killfeed: KillFeedItem[];
  minimapActors: MinimapActorMarker[];
  scoreboard: ScoreboardRow[];
  hitmarker: HitMarkerInfo | null;
  damageIndicators: DamageDirectionIndicator[];
  sensitivity: number;
  announcement: string | null;
}
