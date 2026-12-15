import * as THREE from 'three';
import { Dust2Map, rayAABB, type AABB } from './map/Dust2Map';
import { PLANT_ZONES, SPAWNS, ZONE_INFO } from './map/dust2Data';
import { buildWorld } from './render/MapRenderer';
import { CharacterVisual } from './render/CharacterVisual';
import { ViewModel } from './render/ViewModel';
import { Effects } from './render/Effects';
import { SoundEngine } from './audio/SoundEngine';
import { BotController } from './ai/BotController';
import {
  ZONE_MULTIPLIERS,
  WEAPONS,
  TEAM_DEFAULT_PISTOL,
  TEAM_DEFAULT_RIFLE,
  TEAM_PRIMARY_CHOICES,
  createLoadout,
  computeDamageRaw,
  findSlotIndex,
  weaponLabel,
  EYE_HEIGHT,
  HITBOX_PARTS,
} from './weapons/weapons';
import {
  C4_TIMER,
  DEFUSE_TIME,
  FREEZE_TIME,
  PLANT_TIME,
  PLAYER_TAKEOVER_TIME,
  ROUND_END_TIME,
  ROUND_LIVE_TIME,
  type BotMode,
  type BotRole,
  type C4State,
  type Character,
  type RoundPlan,
} from './models';
import type {
  BannerInfo,
  BombSite,
  Difficulty,
  GamePhase,
  HitZone,
  HudSnapshot,
  KillFeedEntry,
  KillWeapon,
  LoadoutChoice,
  MatchConfig,
  MatchResultHud,
  PlayerHud,
  PromptHud,
  RoundResultHud,
  ScreenState,
  Settings,
  SlotHud,
  StartMatchOptions,
  Team,
  UserStats,
  WeaponDef,
  WeaponId,
  WeaponSlot,
} from './types';
import {
  DEG,
  angleDiff,
  approachValue,
  clamp,
  damp,
  dirFromYawPitch,
  dist2D,
  forwardX,
  forwardZ,
  randRange,
  relativeAngleTo,
  rightX,
  rightZ,
  yawTo,
} from './math';

const RADIUS = 0.42;
const JUMP_SPEED = 6.45;
const GRAVITY = 19.5;
const BASE_FOV = 75;
const SIM_STEP = 1 / 60;
const HUD_INTERVAL = 0.05;

interface BotSpec {
  role: BotRole;
  spotIndex: number;
  homeSite: BombSite | null;
}

interface KillFeedInternal {
  entry: KillFeedEntry;
  expires: number;
}

interface BannerInternal extends BannerInfo {
  expires: number;
}

/** Detect CPU-only WebGL backends (SwiftShader / llvmpipe) so we can fall back to a lighter renderer. */
function detectSoftwareRenderer(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = (probe.getContext('webgl2') || probe.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) ?? '') : '';
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return /swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i.test(name);
  } catch {
    return false;
  }
}

function makeDefaultC4(): C4State {
  return {
    status: 'carried',
    carrierId: null,
    pos: { x: 0, y: 0, z: 0 },
    site: null,
    timer: 0,
    plantProgress: 0,
    plantingId: null,
    defuseProgress: 0,
    defusingId: null,
    dropTime: 0,
    beepTimer: 0,
    defuseTickTimer: 0,
    plantTickTimer: 0,
    blastDone: false,
  };
}

export class GameEngine {
  // -------------------------------------------------------------------------
  // Public simulation fields (also consumed by BotController)
  // -------------------------------------------------------------------------
  readonly map = new Dust2Map();
  chars: Character[] = [];
  tChars: Character[] = [];
  ctChars: Character[] = [];
  time = 0;
  phase: GamePhase = 'menu';
  c4: C4State = makeDefaultC4();
  roundPlan: RoundPlan = {
    roundNumber: 0,
    tSite: 'A',
    lurkerReleaseTime: 0,
    ctAlertSite: null,
    ctAlertTime: 0,
    siteCallout: 'A',
  };
  matchConfig: MatchConfig = { team: 'T', startMode: 'pistol', winRounds: 8, difficulty: 'normal' };
  controlledId = 0;

  // -------------------------------------------------------------------------
  // Renderer / scenes
  // -------------------------------------------------------------------------
  private readonly container: HTMLElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly canvas: HTMLCanvasElement;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly viewModel: ViewModel;
  private readonly effects: Effects;
  private readonly sound = new SoundEngine();
  private readonly bombMesh: THREE.Group;
  private readonly bombLedMat: THREE.MeshStandardMaterial;

  private width = 1280;
  private height = 720;
  private readonly lowFx: boolean;
  private renderEnabled = true;
  private raf = 0;
  private lastFrame = 0;
  private accumulator = 0;
  private hudAccum = 0;
  private menuTime = 0;
  private resizeObserver: ResizeObserver | null = null;

  // -------------------------------------------------------------------------
  // Match / round state
  // -------------------------------------------------------------------------
  private round = 0;
  private scoreT = 0;
  private scoreCT = 0;
  private winsNeeded = 8;
  private currentRoundPistol = true;
  private roundTime = ROUND_LIVE_TIME;
  private phaseTimer = 0;
  private roundResult: RoundResultHud | null = null;
  private matchResult: MatchResultHud | null = null;
  private userStats: UserStats = { kills: 0, deaths: 0, headshots: 0, roundsWon: 0 };
  private settings: Settings = { sensitivity: 1.0, volume: 0.8, muted: false, difficulty: 'normal' };
  private killfeed: KillFeedInternal[] = [];
  private killfeedSeq = 1;
  private banner: BannerInternal | null = null;
  private bannerSeq = 0;
  private hitMarker = { seq: 0, kind: 'hit' as 'hit' | 'head' | 'kill' };
  private hurt = { seq: 0, angle: 0, amount: 0 };
  private spotTimer = 0;
  private interactLockUntil = 0;
  private deathTakeoverTimer = 0;
  private spectating = false;
  private explosionTimer = 0;

  // -------------------------------------------------------------------------
  // Player state
  // -------------------------------------------------------------------------
  private lookYaw = 0;
  private lookPitch = 0;
  private jumpPressed = false;
  private firePressed = false;
  private fireHeld = false;
  private altPressed = false;
  private reloadQueued = false;
  private pendingSlot: WeaponSlot | 'last' | null = null;
  private pendingCycle = 0;
  private keys = new Set<string>();
  private camBobPhase = 0;
  private cameraShake = 0;
  private dryFireCooldown = 0;

  // -------------------------------------------------------------------------
  // UI / pointer lock state
  // -------------------------------------------------------------------------
  private paused = false;
  private loadoutOpen = false;
  private awaitingLock = false;
  private pointerLocked = false;
  private suppressUnlock = false;
  private snapshot!: HudSnapshot;
  private readonly listeners = new Set<() => void>();
  private uiDirty = false;

  // Reusable temp vectors (avoid per-shot allocations in hot paths)
  private readonly tempVecA = new THREE.Vector3();
  private readonly tempVecB = new THREE.Vector3();

  constructor(container: HTMLElement) {
    this.container = container;
    this.width = Math.max(320, container.clientWidth || window.innerWidth);
    this.height = Math.max(240, container.clientHeight || window.innerHeight);
    let audioMode: string | null = null;
    let qualityMode: string | null = null;
    let explicitLowFx = false;
    const softwareGl = detectSoftwareRenderer();
    try {
      const params = new URLSearchParams(window.location.search);
      qualityMode = params.get('quality');
      explicitLowFx = params.get('lowfx') === '1' || qualityMode === 'low';
      // Auto-fallback for CPU-only WebGL environments (VMs, headless browsers) so the game stays
      // interactive; real GPUs keep full resolution + shadows. `?quality=high` forces full quality.
      this.lowFx = qualityMode === 'high' ? false : explicitLowFx || softwareGl;
      audioMode = params.get('audio');
    } catch {
      this.lowFx = softwareGl;
    }
    // Web Audio remains ON for real players (even in the automatic software-GL fallback). It is
    // skipped only for explicit `?lowfx=1` test mode or for automated browsers driving a software
    // rasterizer, where the missing audio device can stall the headless render loop.
    // `?audio=0` disables audio, `?audio=1` forces it on.
    const automatedSoftware = this.lowFx && softwareGl && typeof navigator !== 'undefined' && navigator.webdriver === true;
    if (audioMode === '0' || (audioMode !== '1' && (explicitLowFx || automatedSoftware))) {
      this.sound.setEnabled(false);
    }
    if (this.lowFx) {
      // Drop expensive backdrop blur / overlay effects in low-fx mode (helps software compositors).
      try {
        document.documentElement.classList.add('low-fx');
      } catch {
        // ignore
      }
    }

    this.renderer = new THREE.WebGLRenderer({ antialias: !this.lowFx, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(this.lowFx ? 0.5 : Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(this.width, this.height, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = !this.lowFx;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.autoClear = false;
    this.canvas = this.renderer.domElement;
    this.canvas.className = 'game-canvas';
    this.canvas.tabIndex = 0;
    container.appendChild(this.canvas);

    buildWorld(this.scene, this.map, this.lowFx);

    this.camera = new THREE.PerspectiveCamera(BASE_FOV, this.width / this.height, 0.055, 620);
    this.camera.rotation.order = 'YXZ';
    this.camera.position.set(20, 11, -20);
    this.scene.add(this.camera);

    this.viewModel = new ViewModel(this.width / this.height);
    this.effects = new Effects(this.scene);

    // C4 world model (shown when dropped or planted)
    this.bombMesh = new THREE.Group();
    const bombBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.14, 0.25),
      new THREE.MeshStandardMaterial({ color: 0xb59a6a, roughness: 0.82 }),
    );
    bombBody.position.y = 0.07;
    bombBody.castShadow = true;
    this.bombMesh.add(bombBody);
    const bombPanel = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.045, 0.11),
      new THREE.MeshStandardMaterial({ color: 0x1c1e21, roughness: 0.55 }),
    );
    bombPanel.position.set(0.05, 0.155, 0.01);
    this.bombMesh.add(bombPanel);
    this.bombLedMat = new THREE.MeshStandardMaterial({ color: 0xff3b2f, emissive: 0xff2014, emissiveIntensity: 1.4, roughness: 0.4 });
    const bombLed = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.03, 0.045), this.bombLedMat);
    bombLed.position.set(-0.09, 0.155, 0.03);
    this.bombMesh.add(bombLed);
    const bombStrap = new THREE.Mesh(
      new THREE.BoxGeometry(0.39, 0.05, 0.05),
      new THREE.MeshStandardMaterial({ color: 0x41372b, roughness: 0.9 }),
    );
    bombStrap.position.y = 0.08;
    this.bombMesh.add(bombStrap);
    // a few wires for detail
    const wireMat = new THREE.MeshStandardMaterial({ color: 0xb23a2b, roughness: 0.8 });
    for (let i = 0; i < 3; i++) {
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 5), wireMat);
      wire.rotation.z = Math.PI / 2;
      wire.rotation.y = (i - 1) * 0.22;
      wire.position.set(-0.02 + i * 0.04, 0.17, -0.04 - i * 0.02);
      this.bombMesh.add(wire);
    }
    this.bombMesh.visible = false;
    this.scene.add(this.bombMesh);

    this.bindEvents();
    this.render();
    this.pushSnapshot();
    this.lastFrame = performance.now();
    this.raf = requestAnimationFrame(this.frame);

    // Debug / testing handle. Handy in the console as well.
    (window as unknown as { __dust2?: GameEngine }).__dust2 = this;
  }

  // =========================================================================
  // Snapshot subscription (React useSyncExternalStore)
  // =========================================================================
  subscribe = (cb: () => void): (() => void) => {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  };

  getSnapshot = (): HudSnapshot => this.snapshot;

  private emit(): void {
    for (const cb of this.listeners) cb();
  }

  // =========================================================================
  // Roster creation
  // =========================================================================
  private disposeRoster(): void {
    for (const ch of this.chars) {
      this.scene.remove(ch.visual.root);
      ch.visual.root.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
      });
    }
    this.chars = [];
    this.tChars = [];
    this.ctChars = [];
  }

  private createRoster(playerTeam: Team): void {
    this.disposeRoster();
    const tNamesAll = ['Rex', 'Viper', 'Ghost', 'Blaze', 'Kobra'];
    const ctNamesAll = ['Falcon', 'Aegis', 'Rook', 'Nova', 'Titan'];
    const tBotNames = playerTeam === 'T' ? ['Rex', 'Viper', 'Ghost', 'Blaze'] : tNamesAll;
    const ctBotNames = playerTeam === 'CT' ? ['Falcon', 'Aegis', 'Rook', 'Nova'] : ctNamesAll;

    const tBotSpecs: BotSpec[] =
      playerTeam === 'T'
        ? [
            { role: 'entry', spotIndex: 0, homeSite: null },
            { role: 'support', spotIndex: 1, homeSite: null },
            { role: 'lurker', spotIndex: 2, homeSite: null },
            { role: 'support', spotIndex: 3, homeSite: null },
          ]
        : [
            { role: 'carrier', spotIndex: 4, homeSite: null },
            { role: 'entry', spotIndex: 0, homeSite: null },
            { role: 'support', spotIndex: 1, homeSite: null },
            { role: 'lurker', spotIndex: 2, homeSite: null },
            { role: 'support', spotIndex: 3, homeSite: null },
          ];
    const ctBotSpecs: BotSpec[] =
      playerTeam === 'CT'
        ? [
            // With a human on CT, the four bots anchor A and B in pairs; the player is the rotator.
            { role: 'anchor', spotIndex: 0, homeSite: 'A' },
            { role: 'anchor', spotIndex: 1, homeSite: 'A' },
            { role: 'anchor', spotIndex: 0, homeSite: 'B' },
            { role: 'anchor', spotIndex: 1, homeSite: 'B' },
          ]
        : [
            { role: 'anchor', spotIndex: 0, homeSite: 'A' },
            { role: 'rotator', spotIndex: 2, homeSite: null },
            { role: 'anchor', spotIndex: 1, homeSite: 'A' },
            { role: 'anchor', spotIndex: 0, homeSite: 'B' },
            { role: 'anchor', spotIndex: 1, homeSite: 'B' },
          ];

    // T side: IDs 0..4
    {
      let botIdx = 0;
      for (let pos = 0; pos < 5; pos++) {
        const isPlayer = playerTeam === 'T' && pos === 0;
        const name = isPlayer ? '你' : tBotNames[botIdx];
        const spec = isPlayer ? null : tBotSpecs[botIdx];
        if (!isPlayer) botIdx++;
        const spawn = SPAWNS.T[pos];
        const ch = this.makeCharacter(pos, name, 'T', !isPlayer, isPlayer, spawn);
        if (spec) ch.bot = new BotController(ch, spec.role, spec.spotIndex, spec.homeSite);
        this.chars.push(ch);
        this.tChars.push(ch);
      }
    }
    // CT side: IDs 5..9
    {
      let botIdx = 0;
      for (let pos = 0; pos < 5; pos++) {
        const isPlayer = playerTeam === 'CT' && pos === 0;
        const name = isPlayer ? '你' : ctBotNames[botIdx];
        const spec = isPlayer ? null : ctBotSpecs[botIdx];
        if (!isPlayer) botIdx++;
        const spawn = SPAWNS.CT[pos];
        const ch = this.makeCharacter(5 + pos, name, 'CT', !isPlayer, isPlayer, spawn);
        if (spec) ch.bot = new BotController(ch, spec.role, spec.spotIndex, spec.homeSite);
        this.chars.push(ch);
        this.ctChars.push(ch);
      }
    }
    for (const ch of this.chars) {
      ch.visual.root.visible = false;
    }
  }

  private makeCharacter(
    id: number,
    name: string,
    team: Team,
    isBot: boolean,
    isOriginalPlayer: boolean,
    spawn: { x: number; z: number; yaw: number },
  ): Character {
    const visual = new CharacterVisual(this.scene, team);
    visual.root.visible = false;
    visual.setPose(spawn.x, 0, spawn.z, spawn.yaw, 0);
    const loadout = createLoadout(null, TEAM_DEFAULT_PISTOL[team]);
    return {
      id,
      name,
      team,
      isBot,
      isOriginalPlayer,
      pos: { x: spawn.x, y: 0, z: spawn.z },
      vel: { x: 0, y: 0, z: 0 },
      yaw: spawn.yaw,
      pitch: 0,
      onGround: true,
      alive: true,
      health: 100,
      armor: 0,
      deathTime: 0,
      loadout,
      current: 0,
      lastSlot: 0,
      equipTimer: 0,
      fireCooldown: 0,
      reloading: false,
      reloadTimer: 0,
      reloadTotal: 0,
      scoped: false,
      shotSpread: 0,
      recoilPitch: 0,
      recoilYaw: 0,
      sinceShot: 0,
      stepDistance: 0,
      stepPhase: 0,
      moveSpeedNorm: 0,
      lastDamageTime: -100,
      lastAttackerId: -1,
      spottedUntil: 0,
      kills: 0,
      deaths: 0,
      visual,
      bot: null,
    };
  }

  // =========================================================================
  // Match / round lifecycle
  // =========================================================================
  startMatch = (opts: StartMatchOptions): void => {
    this.sound.init();
    this.sound.setVolume(this.settings.volume);
    this.sound.setMuted(this.settings.muted);
    const difficulty: Difficulty = opts.difficulty ?? this.settings.difficulty;
    this.settings.difficulty = difficulty;
    this.matchConfig = {
      team: opts.team,
      startMode: opts.startMode,
      winRounds: opts.winRounds ?? 8,
      difficulty,
    };
    this.winsNeeded = this.matchConfig.winRounds;
    this.scoreT = 0;
    this.scoreCT = 0;
    this.round = 0;
    this.userStats = { kills: 0, deaths: 0, headshots: 0, roundsWon: 0 };
    this.matchResult = null;
    this.roundResult = null;
    this.killfeed = [];
    this.banner = null;
    this.paused = false;
    this.loadoutOpen = false;
    this.awaitingLock = false;
    this.spectating = false;
    this.createRoster(this.matchConfig.team);
    this.round = 1;
    this.beginRound();
    this.clearInputs();
    this.sound.startAmbient();
    this.camera.fov = BASE_FOV;
    this.camera.updateProjectionMatrix();
    this.requestLock();
    this.pushSnapshot();
  };

  restartMatch = (): void => {
    this.sound.init();
    const cfg = this.matchConfig;
    this.startMatch({ team: cfg.team, startMode: cfg.startMode, winRounds: cfg.winRounds, difficulty: cfg.difficulty });
  };

  returnToMenu = (): void => {
    this.releaseLock();
    this.phase = 'menu';
    this.phaseTimer = 0;
    this.paused = false;
    this.loadoutOpen = false;
    this.awaitingLock = false;
    this.matchResult = null;
    this.roundResult = null;
    this.banner = null;
    this.clearInputs();
    this.clearEdges();
    for (const ch of this.chars) ch.visual.root.visible = false;
    this.bombMesh.visible = false;
    this.effects.clearTransient();
    this.viewModel.hide();
    this.sound.stopAmbient();
    this.camera.fov = 55;
    this.camera.updateProjectionMatrix();
    this.menuTime = 0;
    this.updateMenuCamera();
    this.pushSnapshot();
  };

  private beginRound(): void {
    this.phase = 'freeze';
    this.phaseTimer = FREEZE_TIME;
    this.roundTime = ROUND_LIVE_TIME;
    this.roundResult = null;
    this.killfeed = [];
    this.banner = null;
    this.spotTimer = 0;
    this.interactLockUntil = 0;
    this.deathTakeoverTimer = 0;
    this.spectating = false;
    this.cameraShake = 0;
    this.explosionTimer = 0;
    this.dryFireCooldown = 0;
    this.effects.clearTransient();
    this.clearInputs();
    this.clearEdges();
    this.currentRoundPistol = this.round === 1 && this.matchConfig.startMode === 'pistol';
    const pistol = this.currentRoundPistol;
    const planSite: BombSite = this.round % 2 === 1 ? 'A' : 'B';
    this.roundPlan = {
      roundNumber: this.round,
      tSite: planSite,
      lurkerReleaseTime: 0,
      ctAlertSite: null,
      ctAlertTime: 0,
      siteCallout: planSite,
    };

    // --- Reset & equip T side ------------------------------------------------
    let tAwpAssigned = false;
    for (let pos = 0; pos < 5; pos++) {
      const ch = this.tChars[pos];
      const spawn = SPAWNS.T[pos];
      let primary: WeaponId | null = null;
      if (!pistol) {
        if (ch.isOriginalPlayer) primary = TEAM_DEFAULT_RIFLE.T;
        else if (ch.bot && ch.bot.role === 'support' && !tAwpAssigned) {
          primary = 'awp';
          tAwpAssigned = true;
        } else primary = 'ak47';
      }
      this.resetCharacterForRound(ch, spawn, pistol, primary, TEAM_DEFAULT_PISTOL.T);
    }
    // --- Reset & equip CT side ----------------------------------------------
    let ctAwpAssigned = false;
    for (let pos = 0; pos < 5; pos++) {
      const ch = this.ctChars[pos];
      const spawn = SPAWNS.CT[pos];
      let primary: WeaponId | null = null;
      if (!pistol) {
        if (ch.isOriginalPlayer) primary = TEAM_DEFAULT_RIFLE.CT;
        else if (ch.bot && ch.bot.role === 'anchor' && ch.bot.spotIndex === 1 && !ctAwpAssigned) {
          primary = 'awp';
          ctAwpAssigned = true;
        } else primary = 'm4a4';
      }
      this.resetCharacterForRound(ch, spawn, pistol, primary, TEAM_DEFAULT_PISTOL.CT);
    }

    // --- C4 assignment: player if T, otherwise the designated T bot carrier --
    const original = this.chars.find((c) => c.isOriginalPlayer)!;
    this.controlledId = original.id;
    this.lookYaw = original.yaw;
    this.lookPitch = 0;
    let carrier: Character;
    if (this.matchConfig.team === 'T') {
      carrier = original;
    } else {
      carrier = this.tChars.find((c) => c.bot?.role === 'carrier') ?? this.tChars[0];
    }
    this.c4 = makeDefaultC4();
    this.c4.status = 'carried';
    this.c4.carrierId = carrier.id;
    this.c4.pos.x = carrier.pos.x;
    this.c4.pos.z = carrier.pos.z;

    for (const ch of this.chars) {
      ch.visual.setBombVisible(ch.id === carrier.id);
      ch.visual.root.visible = true;
    }
    this.bombMesh.visible = false;

    this.camera.fov = BASE_FOV;
    this.camera.updateProjectionMatrix();
    this.sound.setListener(original.pos.x, original.pos.z, this.lookYaw);
    this.viewModel.syncWeapon(original.loadout[original.current].defId, original.team);
    this.viewModel.cancelSwing();

    let subtitle: string;
    if (pistol) {
      subtitle = '手枪局 · 全员仅配备默认手枪，无主武器 / 无护甲';
    } else {
      subtitle = '全装回合 · 主武器、默认手枪与护甲已配发';
    }
    if (this.matchConfig.team === 'T') {
      subtitle += carrier.isOriginalPlayer ? ' · 你携带 C4，前往 A 点或 B 点下包' : ' · 掩护携带 C4 的队友推进包点';
    } else {
      subtitle += ' · 防守 A / B 包点，阻止 T 安放 C4';
    }
    this.showBanner('round', `第 ${this.round} 回合 · ${pistol ? '手枪局' : '全装局'}`, subtitle, this.matchConfig.team === 'T' ? 't' : 'ct', 3.8);
    this.uiDirty = true;
  }

  private resetCharacterForRound(
    ch: Character,
    spawn: { x: number; z: number; yaw: number },
    pistol: boolean,
    primary: WeaponId | null,
    secondary: WeaponId,
  ): void {
    ch.pos.x = spawn.x;
    ch.pos.y = 0;
    ch.pos.z = spawn.z;
    ch.vel.x = 0;
    ch.vel.y = 0;
    ch.vel.z = 0;
    ch.yaw = spawn.yaw;
    ch.pitch = 0;
    ch.onGround = true;
    ch.alive = true;
    ch.health = 100;
    ch.armor = pistol ? 0 : 100;
    ch.deathTime = 0;
    ch.loadout = createLoadout(primary, secondary);
    ch.current = 0;
    ch.lastSlot = 0;
    ch.equipTimer = 0;
    ch.fireCooldown = 0;
    ch.reloading = false;
    ch.reloadTimer = 0;
    ch.reloadTotal = 0;
    ch.scoped = false;
    ch.shotSpread = 0;
    ch.recoilPitch = 0;
    ch.recoilYaw = 0;
    ch.sinceShot = 0;
    ch.stepDistance = 0;
    ch.stepPhase = 0;
    ch.moveSpeedNorm = 0;
    ch.lastDamageTime = -100;
    ch.lastAttackerId = -1;
    ch.spottedUntil = 0;
    ch.visual.root.visible = true;
    ch.visual.resetForRound();
    ch.visual.setWeapon(ch.loadout[0].defId);
    ch.visual.setPose(spawn.x, 0, spawn.z, spawn.yaw, 0);
    ch.visual.setBombVisible(false);
    if (ch.bot) ch.bot.prepareRound(this);
  }

  private beginLive(): void {
    this.phase = 'live';
    this.phaseTimer = 0;
    this.roundTime = ROUND_LIVE_TIME;
    this.roundPlan.lurkerReleaseTime = this.time + 6.5;
    this.clearEdges();
    this.sound.playRoundStart();
    this.uiDirty = true;
  }

  private endRound(winner: Team, reason: string): void {
    if (this.phase !== 'live') return;
    this.phase = 'roundEnd';
    this.phaseTimer = ROUND_END_TIME;
    if (winner === 'T') this.scoreT++;
    else this.scoreCT++;
    const playerWon = winner === this.matchConfig.team;
    if (playerWon) this.userStats.roundsWon++;
    this.roundResult = { winner, reason, playerWon, scoreT: this.scoreT, scoreCT: this.scoreCT };
    this.c4.defusingId = null;
    this.c4.plantingId = null;
    for (const ch of this.chars) {
      ch.vel.x = 0;
      ch.vel.z = 0;
      ch.moveSpeedNorm = 0;
      ch.scoped = false;
      ch.reloading = false;
      ch.reloadTimer = 0;
      if (ch.bot) {
        ch.bot.attemptingPlant = false;
        ch.bot.attemptingDefuse = false;
        ch.bot.mode = 'freeze';
      }
    }
    this.clearInputs();
    this.clearEdges();
    this.sound.playRoundEnd(playerWon);
    this.uiDirty = true;
    this.pushSnapshot();
  }

  private finishMatch(): void {
    const winner: Team = this.scoreT > this.scoreCT ? 'T' : 'CT';
    this.phase = 'matchEnd';
    this.phaseTimer = 0;
    this.matchResult = {
      winner,
      playerWon: winner === this.matchConfig.team,
      scoreT: this.scoreT,
      scoreCT: this.scoreCT,
    };
    this.paused = false;
    this.loadoutOpen = false;
    this.awaitingLock = false;
    this.clearInputs();
    this.releaseLock();
    this.viewModel.hide();
    this.pushSnapshot();
  }

  // =========================================================================
  // Main loop
  // =========================================================================
  private frame = (nowMs: number): void => {
    this.raf = requestAnimationFrame(this.frame);
    const elapsed = Math.max(0, (nowMs - this.lastFrame) / 1000);
    this.lastFrame = nowMs;
    // Visual animation step (clamped so effects never jump after a stall).
    const rawDt = Math.min(0.08, elapsed);
    // Simulation budget may catch up to half a second after a slow frame; at 60fps this is
    // identical to rawDt, while software-GL / low-FPS sessions still advance in real time.
    const simBudget = Math.min(0.5, elapsed);

    if (this.phase === 'menu') {
      this.menuTime += rawDt;
      this.updateMenuCamera();
      this.render();
      return;
    }
    if (this.phase === 'matchEnd') {
      this.render();
      return;
    }
    if (this.paused) {
      this.render();
      return;
    }

    this.accumulator += simBudget;
    let steps = 0;
    while (this.accumulator >= SIM_STEP && steps < 30) {
      this.step(SIM_STEP);
      this.accumulator -= SIM_STEP;
      steps++;
    }
    if (steps >= 30) this.accumulator = 0;

    this.effects.update(rawDt);
    this.updateVisuals(rawDt);
    this.updateCamera(rawDt);
    this.updateBombVisual();
    this.updateViewModel(rawDt);
    this.render();

    this.hudAccum += rawDt;
    if (this.hudAccum >= HUD_INTERVAL) {
      this.hudAccum = 0;
      this.pushSnapshot();
    }
    if (this.uiDirty) {
      this.uiDirty = false;
      this.pushSnapshot();
      this.hudAccum = 0;
    }
  };

  private render(): void {
    if (!this.renderEnabled) return;
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
    this.renderer.clearDepth();
    if (this.phase !== 'menu' && this.phase !== 'matchEnd') {
      this.renderer.render(this.viewModel.scene, this.viewModel.camera);
    }
  }

  private step(dt: number): void {
    this.time += dt;
    this.updateAllTimers(dt);
    if (this.phase === 'freeze') {
      this.phaseTimer = Math.max(0, this.phaseTimer - dt);
      const ctrl = this.chars[this.controlledId];
      if (ctrl && ctrl.alive) {
        ctrl.yaw = this.lookYaw;
        ctrl.pitch = this.lookPitch;
        this.processControlledInputs(ctrl, dt, false);
      } else {
        this.clearEdges();
      }
      if (this.phaseTimer <= 0) this.beginLive();
      return;
    }
    if (this.phase === 'roundEnd') {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        if (this.scoreT >= this.winsNeeded || this.scoreCT >= this.winsNeeded) {
          this.finishMatch();
        } else {
          this.round++;
          this.beginRound();
        }
      }
      return;
    }
    if (this.phase !== 'live') return;

    if (this.c4.status !== 'planted') {
      this.roundTime = Math.max(0, this.roundTime - dt);
    }

    // Player-controlled character first
    const ctrl = this.chars[this.controlledId];
    if (ctrl) this.updateControlledPlayer(dt);
    else this.clearEdges();

    // AI bots (skip whichever character the player currently controls)
    for (const ch of this.chars) {
      if (!ch.alive || !ch.isBot) continue;
      if (ch.id === this.controlledId) continue;
      if (ch.bot) ch.bot.update(this, dt);
    }

    this.separateBots();
    this.updatePlayerLifecycle(dt);
    this.updateBombState(dt);
    if (this.phase !== 'live') return;

    this.spotTimer -= dt;
    if (this.spotTimer <= 0) {
      this.spotTimer = 0.12;
      this.updateSpotting();
    }

    if (this.roundTime <= 0 && this.c4.status !== 'planted') {
      this.endRound('CT', '回合时间耗尽');
      return;
    }
    this.evaluateRoundEnd();
  }

  // =========================================================================
  // Character timers / weapon state
  // =========================================================================
  /** Softly push overlapping AI characters apart so squads do not stack on the same hold spot. */
  private separateBots(): void {
    const ctrl = this.chars[this.controlledId];
    const bots: Character[] = [];
    for (const ch of this.chars) {
      if (ch.alive && ch.isBot && ch.id !== this.controlledId) bots.push(ch);
    }
    const minDist = 0.72;
    // Push bots away from the player-controlled body (player is never displaced by bots).
    if (ctrl && ctrl.alive) {
      for (const b of bots) {
        const dx = b.pos.x - ctrl.pos.x;
        const dz = b.pos.z - ctrl.pos.z;
        const d = Math.hypot(dx, dz);
        if (d > 1e-4 && d < 0.7) {
          const push = (0.7 - d) * 0.6;
          const nx = b.pos.x + (dx / d) * push;
          const nz = b.pos.z + (dz / d) * push;
          if (this.map.isFree(nx, nz, 0.4)) {
            b.pos.x = nx;
            b.pos.z = nz;
          }
        }
      }
    }
    for (let i = 0; i < bots.length; i++) {
      for (let j = i + 1; j < bots.length; j++) {
        const a = bots[i];
        const b = bots[j];
        const dx = b.pos.x - a.pos.x;
        const dz = b.pos.z - a.pos.z;
        const d = Math.hypot(dx, dz);
        if (d >= minDist) continue;
        let nx: number;
        let nz: number;
        if (d < 1e-4) {
          nx = (i % 2 === 0 ? 1 : -1) * 0.5;
          nz = (j % 2 === 0 ? 1 : -1) * 0.5;
        } else {
          nx = dx / d;
          nz = dz / d;
        }
        const push = (minDist - Math.min(d, 0.2)) * 0.5;
        const ax = a.pos.x - nx * push;
        const az = a.pos.z - nz * push;
        const bx = b.pos.x + nx * push;
        const bz = b.pos.z + nz * push;
        if (this.map.isFree(ax, az, 0.4)) {
          a.pos.x = ax;
          a.pos.z = az;
        }
        if (this.map.isFree(bx, bz, 0.4)) {
          b.pos.x = bx;
          b.pos.z = bz;
        }
      }
    }
  }

  private updateAllTimers(dt: number): void {
    for (const ch of this.chars) {
      if (!ch.alive) continue;
      ch.equipTimer = Math.max(0, ch.equipTimer - dt);
      ch.fireCooldown = Math.max(0, ch.fireCooldown - dt);
      const inst = ch.loadout[ch.current];
      const def = WEAPONS[inst.defId];
      if (ch.reloading) {
        ch.reloadTimer -= dt;
        if (ch.reloadTimer <= 0) this.finishReload(ch);
      }
      ch.sinceShot += dt;
      // Crosshair bloom only recovers once the trigger has been released briefly; sustained
      // spraying keeps accumulating spread (AK blooms much harder than M4).
      if (ch.shotSpread > 0 && ch.sinceShot > 0.115) {
        ch.shotSpread = Math.max(0, ch.shotSpread - def.spreadRecovery * dt);
      }
      if (ch.sinceShot > 0.11) {
        const step = def.recoilRecovery * DEG * dt;
        ch.recoilPitch = approachValue(ch.recoilPitch, 0, step);
        ch.recoilYaw = approachValue(ch.recoilYaw, 0, step * 1.15);
      }
      if (ch.recoilPitch < 0) ch.recoilPitch = 0;
      ch.moveSpeedNorm = damp(ch.moveSpeedNorm, 0, 10, dt);
    }
    this.dryFireCooldown = Math.max(0, this.dryFireCooldown - dt);
  }

  startReload(ch: Character): boolean {
    if (!ch.alive) return false;
    const inst = ch.loadout[ch.current];
    const def = WEAPONS[inst.defId];
    if (ch.reloading || ch.equipTimer > 0) return false;
    if (def.category === 'melee' || inst.mag >= def.magazine || inst.reserve <= 0) return false;
    ch.reloading = true;
    ch.reloadTimer = def.reloadTime;
    ch.reloadTotal = def.reloadTime;
    if (ch.scoped) {
      ch.scoped = false;
      if (ch.id === this.controlledId) this.sound.playScope(false);
    }
    if (ch.id === this.controlledId) {
      this.uiDirty = true;
      this.viewModel.onReload(def.reloadTime);
    }
    return true;
  }

  private finishReload(ch: Character): void {
    const inst = ch.loadout[ch.current];
    const def = WEAPONS[inst.defId];
    const need = def.magazine - inst.mag;
    const take = Math.min(need, inst.reserve);
    inst.mag += take;
    inst.reserve -= take;
    ch.reloading = false;
    ch.reloadTimer = 0;
    ch.reloadTotal = 0;
    ch.fireCooldown = Math.max(ch.fireCooldown, 0.06);
    if (ch.id === this.controlledId) this.uiDirty = true;
  }

  switchWeapon(ch: Character, idx: number): boolean {
    if (!ch.alive) return false;
    if (idx < 0 || idx >= ch.loadout.length || idx === ch.current) return false;
    ch.lastSlot = ch.current;
    ch.current = idx;
    ch.reloading = false;
    ch.reloadTimer = 0;
    ch.reloadTotal = 0;
    ch.scoped = false;
    const def = WEAPONS[ch.loadout[idx].defId];
    ch.equipTimer = def.equipTime;
    ch.fireCooldown = Math.max(ch.fireCooldown, 0.08);
    ch.shotSpread = 0;
    ch.recoilPitch = 0;
    ch.recoilYaw = 0;
    ch.sinceShot = 1;
    return true;
  }

  applyLoadout(choice: LoadoutChoice): void {
    if (!this.loadoutOpen) return;
    if (this.currentRoundPistol) return;
    const ctrl = this.chars[this.controlledId];
    if (!ctrl || !ctrl.alive) return;
    const team = ctrl.team;
    const existingPrimary = ctrl.loadout.find((w) => WEAPONS[w.defId].slot === 'primary')?.defId ?? null;
    const existingSecondary = ctrl.loadout.find((w) => WEAPONS[w.defId].slot === 'secondary')?.defId ?? TEAM_DEFAULT_PISTOL[team];
    let primary: WeaponId | null = existingPrimary;
    if (choice.primary !== undefined) {
      primary = choice.primary;
      if (primary !== null && !TEAM_PRIMARY_CHOICES[team].includes(primary)) {
        primary = existingPrimary;
      }
    }
    let secondary: WeaponId = existingSecondary;
    if (choice.secondary !== undefined) {
      const allowed = [TEAM_DEFAULT_PISTOL[team], 'deagle'] as WeaponId[];
      if (allowed.includes(choice.secondary)) secondary = choice.secondary;
    }
    ctrl.loadout = createLoadout(primary, secondary);
    ctrl.current = 0;
    ctrl.lastSlot = 0;
    ctrl.equipTimer = 0;
    ctrl.fireCooldown = 0;
    ctrl.reloading = false;
    ctrl.reloadTimer = 0;
    ctrl.reloadTotal = 0;
    ctrl.scoped = false;
    ctrl.shotSpread = 0;
    ctrl.recoilPitch = 0;
    ctrl.recoilYaw = 0;
    if (choice.armor !== undefined) {
      ctrl.armor = choice.armor ? 100 : ctrl.armor;
    }
    ctrl.visual.setWeapon(ctrl.loadout[0].defId);
    this.viewModel.syncWeapon(ctrl.loadout[0].defId, ctrl.team);
    this.sound.playEquip();
    this.uiDirty = true;
    this.pushSnapshot();
  }

  // =========================================================================
  // Player control
  // =========================================================================
  private clearEdges(): void {
    this.firePressed = false;
    this.altPressed = false;
    this.reloadQueued = false;
    this.jumpPressed = false;
    this.pendingSlot = null;
    this.pendingCycle = 0;
  }

  private clearInputs(): void {
    this.keys.clear();
    this.fireHeld = false;
    this.clearEdges();
  }

  private updateControlledPlayer(dt: number): void {
    const ctrl = this.chars[this.controlledId];
    if (!ctrl || !ctrl.alive) {
      this.clearEdges();
      return;
    }
    ctrl.yaw = this.lookYaw;
    ctrl.pitch = this.lookPitch;
    const def = WEAPONS[ctrl.loadout[ctrl.current].defId];
    let f = 0;
    let s = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) f += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) f -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) s += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) s -= 1;
    const len = Math.hypot(f, s);
    if (len > 0) {
      f /= len;
      s /= len;
    }
    const fx = forwardX(this.lookYaw);
    const fz = forwardZ(this.lookYaw);
    const rx = rightX(this.lookYaw);
    const rz = rightZ(this.lookYaw);
    const wishX = fx * f + rx * s;
    const wishZ = fz * f + rz * s;
    const walking = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    let speed = def.moveSpeed * (walking ? 0.52 : 1);
    if (ctrl.scoped && def.canScope) speed *= 0.72;
    this.moveCharacter(ctrl, wishX, wishZ, speed, dt, this.jumpPressed, walking);
    this.jumpPressed = false;
    this.processControlledInputs(ctrl, dt, true);
  }

  private processControlledInputs(ctrl: Character, dt: number, canCombat: boolean): void {
    void dt;
    // --- Weapon slot switching (also allowed during freeze) ------------------
    if (this.pendingSlot !== null) {
      let idx = -1;
      if (this.pendingSlot === 'last') idx = ctrl.lastSlot;
      else idx = findSlotIndex(ctrl.loadout, this.pendingSlot);
      // 'last' is always a valid index; direct slot may not exist
      if (this.pendingSlot !== 'last' && idx < 0) idx = -1;
      if (idx >= 0 && idx !== ctrl.current) {
        const prevScoped = ctrl.scoped;
        if (this.switchWeapon(ctrl, idx)) {
          const nd = WEAPONS[ctrl.loadout[ctrl.current].defId];
          this.viewModel.onEquip(nd.id, ctrl.team);
          this.sound.playEquip();
          if (prevScoped) this.sound.playScope(false);
          this.uiDirty = true;
        }
      }
      this.pendingSlot = null;
    }
    if (this.pendingCycle !== 0) {
      const n = ctrl.loadout.length;
      const dir = this.pendingCycle > 0 ? 1 : -1;
      this.pendingCycle = 0;
      if (n > 1) {
        let idx = ctrl.current;
        for (let k = 0; k < n; k++) {
          idx = (idx + dir + n) % n;
          if (idx !== ctrl.current) {
            if (this.switchWeapon(ctrl, idx)) {
              const nd = WEAPONS[ctrl.loadout[ctrl.current].defId];
              this.viewModel.onEquip(nd.id, ctrl.team);
              this.sound.playEquip();
              this.uiDirty = true;
            }
            break;
          }
        }
      }
    }

    const inst = ctrl.loadout[ctrl.current];
    const def = WEAPONS[inst.defId];

    if (!canCombat) {
      // Freeze phase: clear any queued combat input
      this.firePressed = false;
      this.altPressed = false;
      this.reloadQueued = false;
      return;
    }

    // --- Alt fire: AWP scope toggle / knife heavy stab -----------------------
    if (this.altPressed) {
      this.altPressed = false;
      if (def.canScope) {
        if (!ctrl.reloading && ctrl.equipTimer <= 0) {
          ctrl.scoped = !ctrl.scoped;
          this.sound.playScope(ctrl.scoped);
          this.uiDirty = true;
          this.pushSnapshotSoon();
        }
      } else if (def.category === 'melee') {
        this.knifeAttack(ctrl, true);
      }
    }

    // --- Reload ---------------------------------------------------------------
    if (this.reloadQueued) {
      this.reloadQueued = false;
      if (this.startReload(ctrl)) {
        this.sound.playReload(def.id, def.reloadTime);
        this.uiDirty = true;
      }
    }

    // --- Fire -----------------------------------------------------------------
    const wantFire = def.automatic ? this.fireHeld || this.firePressed : this.firePressed;
    if (wantFire) {
      if (ctrl.fireCooldown <= 0 && ctrl.equipTimer <= 0 && !ctrl.reloading) {
        if (def.category === 'melee') {
          this.knifeAttack(ctrl, false);
        } else if (inst.mag > 0) {
          this.playerShoot(ctrl);
        } else if (inst.reserve > 0) {
          if (this.startReload(ctrl)) {
            this.sound.playReload(def.id, def.reloadTime);
            this.uiDirty = true;
          }
        } else if (this.dryFireCooldown <= 0) {
          this.sound.playDryFire();
          ctrl.fireCooldown = 0.2;
          this.dryFireCooldown = 0.25;
          this.uiDirty = true;
        }
      }
    }
    this.firePressed = false;
  }

  private pushSnapshotSoon(): void {
    // Called for discrete visual changes; the next frame loop emits immediately.
    this.uiDirty = true;
  }

  moveCharacter(
    ch: Character,
    wishX: number,
    wishZ: number,
    speed: number,
    dt: number,
    wantJump = false,
    quiet = false,
  ): number {
    const wlen = Math.hypot(wishX, wishZ);
    if (wlen > 1e-4) {
      wishX /= wlen;
      wishZ /= wlen;
    } else {
      wishX = 0;
      wishZ = 0;
    }
    const tvx = wishX * speed;
    const tvz = wishZ * speed;
    const accel = ch.onGround ? 16 : 4.2;
    const k = 1 - Math.exp(-accel * dt);
    ch.vel.x += (tvx - ch.vel.x) * k;
    ch.vel.z += (tvz - ch.vel.z) * k;
    if (wlen < 1e-4 && ch.onGround && !wantJump) {
      const fr = Math.exp(-16 * dt);
      ch.vel.x *= fr;
      ch.vel.z *= fr;
    }

    let landed = false;
    let landImpact = 0;
    if (wantJump && ch.onGround) {
      ch.vel.y = JUMP_SPEED;
      ch.onGround = false;
    }
    if (!ch.onGround) {
      ch.vel.y -= GRAVITY * dt;
      ch.pos.y += ch.vel.y * dt;
      if (ch.pos.y <= 0) {
        landImpact = -ch.vel.y;
        ch.pos.y = 0;
        ch.vel.y = 0;
        landed = true;
        ch.onGround = true;
      }
    } else {
      ch.pos.y = 0;
      ch.vel.y = 0;
    }

    const startX = ch.pos.x;
    const startZ = ch.pos.z;
    const nx = ch.pos.x + ch.vel.x * dt;
    if (!this.map.collidesCircle(nx, ch.pos.z, RADIUS)) {
      ch.pos.x = nx;
    } else {
      ch.vel.x = 0;
    }
    const nz = ch.pos.z + ch.vel.z * dt;
    if (!this.map.collidesCircle(ch.pos.x, nz, RADIUS)) {
      ch.pos.z = nz;
    } else {
      ch.vel.z = 0;
    }

    const moved = Math.hypot(ch.pos.x - startX, ch.pos.z - startZ);
    const horizSpeed = Math.hypot(ch.vel.x, ch.vel.z);
    const def = WEAPONS[ch.loadout[ch.current].defId];

    if (landed && ch.id === this.controlledId) {
      this.viewModel.onLand(landImpact);
      this.cameraShake = Math.max(this.cameraShake, Math.min(0.035, landImpact * 0.004));
      if (landImpact > 3.0) this.sound.playFootstep(undefined, true, false);
    }

    if (ch.onGround && moved > 0.0004) {
      ch.stepDistance += moved;
      ch.moveSpeedNorm = clamp(horizSpeed / Math.max(0.1, def.moveSpeed), 0, 1.3);
      const stride = quiet ? 2.95 : 2.15;
      if (ch.stepDistance >= stride) {
        ch.stepDistance -= stride;
        if (ch.id === this.controlledId) this.sound.playFootstep(undefined, true, quiet);
        else this.sound.playFootstep({ x: ch.pos.x, z: ch.pos.z }, false, quiet);
      }
    } else {
      ch.moveSpeedNorm = damp(ch.moveSpeedNorm, 0, 10, dt);
    }
    return moved;
  }

  // =========================================================================
  // Shooting & damage
  // =========================================================================
  effectiveSpreadDeg(ch: Character, def: WeaponDef, scoped: boolean): number {
    if (def.category === 'melee') return 0;
    const moveNorm = clamp(ch.moveSpeedNorm, 0, 1.25);
    let spread: number;
    if (def.canScope) {
      if (scoped) spread = def.spread * 0.35 + moveNorm * def.moveSpread * 1.05 + ch.shotSpread * 0.55;
      else spread = (def.unscopedSpread ?? def.spread) + moveNorm * def.moveSpread + ch.shotSpread;
    } else {
      spread = def.spread + moveNorm * def.moveSpread + ch.shotSpread;
    }
    return Math.max(0, spread);
  }

  /** Random cone direction around a base yaw/pitch. spreadDeg is the maximum cone half-angle. */
  private applySpread(yaw: number, pitch: number, spreadDeg: number): { x: number; y: number; z: number } {
    const f = dirFromYawPitch(yaw, pitch);
    if (spreadDeg <= 1e-5) return f;
    const rx = Math.cos(yaw);
    const rz = -Math.sin(yaw);
    // up = right x forward
    const ux = Math.sin(yaw) * Math.sin(pitch);
    const uy = Math.cos(pitch);
    const uz = Math.cos(yaw) * Math.sin(pitch);
    const rad = Math.sqrt(Math.random()) * spreadDeg * DEG;
    const ang = Math.random() * Math.PI * 2;
    const sr = Math.sin(rad);
    const cr = Math.cos(rad);
    const ca = Math.cos(ang) * sr;
    const sa = Math.sin(ang) * sr;
    let dx = f.x * cr + rx * ca + ux * sa;
    let dy = f.y * cr + uy * sa;
    let dz = f.z * cr + rz * ca + uz * sa;
    const len = Math.hypot(dx, dy, dz) || 1;
    dx /= len;
    dy /= len;
    dz /= len;
    return { x: dx, y: dy, z: dz };
  }

  private playerShoot(ctrl: Character): void {
    const inst = ctrl.loadout[ctrl.current];
    const def = WEAPONS[inst.defId];
    if (def.category === 'melee' || inst.mag <= 0) return;
    inst.mag--;
    ctrl.fireCooldown = 60 / def.rpm;
    ctrl.sinceShot = 0;
    const scoped = ctrl.scoped && !!def.canScope;
    const spread = this.effectiveSpreadDeg(ctrl, def, scoped);
    const eye = { x: ctrl.pos.x, y: ctrl.pos.y + EYE_HEIGHT, z: ctrl.pos.z };
    const effYaw = this.lookYaw + ctrl.recoilYaw;
    const effPitch = clamp(this.lookPitch + ctrl.recoilPitch, -1.5, 1.5);
    const dir = this.applySpread(effYaw, effPitch, spread);
    this.resolveShot(ctrl, def, eye.x, eye.y, eye.z, dir.x, dir.y, dir.z, scoped, 1.0);
    this.sound.playGunshot(def.id);
    this.viewModel.onFire(def);

    // Recoil: strong visible camera kick + crosshair bloom (AK is deliberately fierce)
    const pitchKick = def.recoilPitch * randRange(0.86, 1.14) * (scoped ? 0.82 : 1) * DEG;
    const yawKick = def.recoilYaw * randRange(-1, 1) * DEG + (ctrl.sinceShot === 0 ? (Math.random() - 0.5) * def.recoilYaw * 0.4 * DEG : 0);
    ctrl.recoilPitch = Math.min(ctrl.recoilPitch + pitchKick, 15 * DEG);
    ctrl.recoilYaw = clamp(ctrl.recoilYaw + yawKick, -8 * DEG, 8 * DEG);
    ctrl.shotSpread = Math.min(def.maxSpread, ctrl.shotSpread + def.spreadPerShot);
    this.cameraShake = Math.max(this.cameraShake, Math.min(0.045, 0.004 + def.recoilPitch * 0.005));
    this.uiDirty = true;
  }

  fireBotWeapon(bot: Character, extraSpreadDeg: number): void {
    if (!bot.alive || this.phase !== 'live') return;
    const inst = bot.loadout[bot.current];
    const def = WEAPONS[inst.defId];
    if (bot.fireCooldown > 0 || bot.equipTimer > 0 || bot.reloading) return;
    if (def.category === 'melee') {
      if (inst.mag <= 0) {
        bot.fireCooldown = 0.7;
        this.knifeAttackBot(bot);
      }
      return;
    }
    if (inst.mag <= 0) return;
    inst.mag--;
    bot.fireCooldown = 60 / def.rpm;
    bot.sinceShot = 0;
    const spread = this.effectiveSpreadDeg(bot, def, !!def.canScope) + extraSpreadDeg;
    const eye = { x: bot.pos.x, y: bot.pos.y + EYE_HEIGHT, z: bot.pos.z };
    const dir = this.applySpread(bot.yaw, bot.pitch, spread);
    bot.shotSpread = Math.min(def.maxSpread * 0.6, bot.shotSpread + def.spreadPerShot * 0.3);
    const rp = def.recoilPitch * DEG * 0.55;
    bot.recoilPitch = Math.min(12 * DEG, bot.recoilPitch + rp * (0.8 + Math.random() * 0.4));
    bot.recoilYaw = clamp(bot.recoilYaw + def.recoilYaw * DEG * 0.5 * randRange(-1, 1), -5 * DEG, 5 * DEG);

    // Keep visuals & muzzle position in sync before spawning effects.
    bot.visual.setPose(bot.pos.x, bot.pos.y, bot.pos.z, bot.yaw, clamp(bot.pitch + bot.recoilPitch * 0.4, -1.4, 1.4));
    bot.visual.root.updateMatrixWorld(true);
    const muzzle = bot.visual.getMuzzleWorld(this.tempVecA);
    this.effects.spawnMuzzleFlash(muzzle, def.category === 'sniper' ? 0.95 : def.category === 'pistol' ? 0.42 : 0.62);
    this.sound.playGunshot(def.id, { x: bot.pos.x, z: bot.pos.z }, false);
    this.resolveShot(bot, def, eye.x, eye.y, eye.z, dir.x, dir.y, dir.z, false, 0.85);
  }

  private knifeAttack(ctrl: Character, heavy: boolean): void {
    const def = WEAPONS.knife;
    if (ctrl.fireCooldown > 0 || ctrl.equipTimer > 0 || ctrl.reloading) return;
    ctrl.fireCooldown = heavy ? 1.05 : 0.56;
    ctrl.sinceShot = 0;
    this.sound.playKnifeSwing(heavy);
    this.viewModel.onKnifeSwing(heavy);
    const eye = { x: ctrl.pos.x, y: ctrl.pos.y + EYE_HEIGHT, z: ctrl.pos.z };
    const effYaw = this.lookYaw + ctrl.recoilYaw;
    const effPitch = clamp(this.lookPitch + ctrl.recoilPitch, -1.5, 1.5);
    const dir = this.applySpread(effYaw, effPitch, heavy ? 0.7 : 1.3);
    const damage = heavy ? def.altDamage ?? 95 : def.damage;
    this.resolveMelee(ctrl, def, damage, eye.x, eye.y, eye.z, dir.x, dir.y, dir.z, heavy);
    this.uiDirty = true;
  }

  private knifeAttackBot(bot: Character): void {
    const def = WEAPONS.knife;
    bot.fireCooldown = 0.75;
    const eye = { x: bot.pos.x, y: bot.pos.y + EYE_HEIGHT, z: bot.pos.z };
    const dir = dirFromYawPitch(bot.yaw, bot.pitch);
    this.resolveMelee(bot, def, def.damage, eye.x, eye.y, eye.z, dir.x, dir.y, dir.z, false, true);
  }

  private resolveMelee(
    shooter: Character,
    def: WeaponDef,
    baseDamage: number,
    ox: number,
    oy: number,
    oz: number,
    dx: number,
    dy: number,
    dz: number,
    heavy: boolean,
    isBot = false,
  ): void {
    const maxDist = def.range;
    const worldHit = this.map.raycastWorld(ox, oy, oz, dx, dy, dz, maxDist, true, true);
    const worldT = worldHit ? worldHit.t : maxDist;
    const charHit = this.raycastEnemyCharacters(shooter, ox, oy, oz, dx, dy, dz, worldT);
    const local = shooter.id === this.controlledId;
    if (charHit) {
      const px = ox + dx * charHit.t;
      const py = oy + dy * charHit.t;
      const pz = oz + dz * charHit.t;
      this.effects.spawnImpact(px, py, pz, -dx, -dy, -dz, 'flesh');
      this.sound.playKnifeHit(heavy, { x: px, z: pz }, local);
      this.applyDamage(charHit.char, shooter, 'knife', charHit.zone, baseDamage, { armorPenetration: 1 });
    } else if (!isBot) {
      // whoosh only
    } else {
      this.sound.playKnifeSwing(false);
    }
  }

  private resolveShot(
    shooter: Character,
    def: WeaponDef,
    ox: number,
    oy: number,
    oz: number,
    dx: number,
    dy: number,
    dz: number,
    scoped: boolean,
    falloffScale: number,
  ): void {
    void scoped;
    const maxDist = def.range;
    const worldHit = this.map.raycastWorld(ox, oy, oz, dx, dy, dz, maxDist, true, true);
    const worldT = worldHit ? worldHit.t : maxDist;
    const charHit = this.raycastEnemyCharacters(shooter, ox, oy, oz, dx, dy, dz, worldT);
    const localShooter = shooter.id === this.controlledId;
    let endX: number;
    let endY: number;
    let endZ: number;
    const tracerStart = this.tempVecA;
    if (localShooter) {
      tracerStart.set(ox, oy, oz).addScaledVector(this.tempVecB.set(dx, dy, dz), 0.55);
      tracerStart.y -= 0.1;
    } else {
      shooter.visual.root.updateMatrixWorld(true);
      shooter.visual.getMuzzleWorld(tracerStart);
    }

    if (charHit) {
      const hitChar = charHit.char;
      const t = charHit.t;
      endX = ox + dx * t;
      endY = oy + dy * t;
      endZ = oz + dz * t;
      this.effects.spawnImpact(endX, endY, endZ, -dx, -dy, -dz, 'flesh');
      this.sound.playImpact({ x: endX, z: endZ }, false, true);
      this.applyDamage(hitChar, shooter, def.id, charHit.zone, def.damage * falloffScale);
    } else if (worldHit) {
      endX = worldHit.x;
      endY = worldHit.y;
      endZ = worldHit.z;
      this.effects.spawnImpact(endX, endY, endZ, worldHit.nx, worldHit.ny, worldHit.nz, 'world');
      if (localShooter) this.sound.playImpact({ x: endX, z: endZ }, false, false);
    } else {
      endX = ox + dx * Math.min(maxDist, 110);
      endY = oy + dy * Math.min(maxDist, 110);
      endZ = oz + dz * Math.min(maxDist, 110);
    }
    this.effects.spawnTracer(tracerStart, this.tempVecB.set(endX, endY, endZ));
  }

  private raycastEnemyCharacters(
    shooter: Character,
    ox: number,
    oy: number,
    oz: number,
    dx: number,
    dy: number,
    dz: number,
    maxDist: number,
  ): { char: Character; zone: HitZone; t: number } | null {
    let best: { char: Character; zone: HitZone; t: number } | null = null;
    let bestT = maxDist;
    const box: AABB = { minX: 0, maxX: 0, minY: 0, maxY: 0, minZ: 0, maxZ: 0, kind: 'prop' };
    for (let ci = 0; ci < this.chars.length; ci++) {
      const c = this.chars[ci];
      if (!c.alive || c.team === shooter.team || c.id === shooter.id) continue;
      // cheap broadphase: skip enemies far from ray via bounding sphere around torso
      const bcx = c.pos.x - ox;
      const bcy = c.pos.y + 0.95 - oy;
      const bcz = c.pos.z - oz;
      const proj = bcx * dx + bcy * dy + bcz * dz;
      if (proj < -1.6 || proj > bestT + 1.6) continue;
      const perpSq = bcx * bcx + bcy * bcy + bcz * bcz - proj * proj;
      if (perpSq > 1.4 * 1.4) continue;

      for (let pi = 0; pi < HITBOX_PARTS.length; pi++) {
        const part = HITBOX_PARTS[pi];
        box.minX = c.pos.x + part.cx - part.hx;
        box.maxX = c.pos.x + part.cx + part.hx;
        box.minY = c.pos.y + part.yMin;
        box.maxY = c.pos.y + part.yMax;
        box.minZ = c.pos.z + part.cz - part.hz;
        box.maxZ = c.pos.z + part.cz + part.hz;
        const hit = rayAABB(ox, oy, oz, dx, dy, dz, box, bestT);
        if (hit && hit.t < bestT - 1e-5) {
          bestT = hit.t;
          best = { char: c, zone: part.zone, t: hit.t };
        }
      }
    }
    return best;
  }

  private applyDamage(
    target: Character,
    attacker: Character | null,
    weapon: KillWeapon,
    zone: HitZone,
    baseDamage: number,
    opts: { armorPenetration?: number } = {},
  ): void {
    if (!target.alive) return;
    const def = weapon === 'c4' ? null : WEAPONS[weapon];
    const armorPen = weapon === 'c4' ? 1 : opts.armorPenetration ?? def?.armorPenetration ?? 0;
    const zoneMult = weapon === 'c4' ? 1 : ZONE_MULTIPLIERS[zone];
    const dmg = computeDamageRaw(baseDamage * zoneMult, 'chest', armorPen, target.armor) as { healthDamage: number; armorDamage: number };
    // computeDamageRaw applies chest multiplier (1.0), so zone mult was applied above with c4 special casing.
    const healthDamage = dmg.healthDamage;
    const armorDamage = dmg.armorDamage;
    target.armor = Math.max(0, target.armor - armorDamage);
    target.health = Math.max(0, target.health - healthDamage);
    target.lastDamageTime = this.time;
    if (attacker) target.lastAttackerId = attacker.id;
    const willKill = target.health <= 0;
    const headshot = zone === 'head' && weapon !== 'c4';
    const byControlled = !!attacker && attacker.id === this.controlledId;
    const targetIsControlled = target.id === this.controlledId;

    if (byControlled) {
      this.hitMarker = { seq: this.hitMarker.seq + 1, kind: willKill ? 'kill' : zone === 'head' ? 'head' : 'hit' };
      this.sound.playHitMarker(willKill ? 'kill' : zone === 'head' ? 'head' : 'hit');
    }
    if (targetIsControlled) {
      const ax = attacker ? attacker.pos.x : target.pos.x;
      const az = attacker ? attacker.pos.z : target.pos.z + 1;
      const angle = relativeAngleTo(this.lookYaw, ax - target.pos.x, az - target.pos.z);
      this.hurt = { seq: this.hurt.seq + 1, angle, amount: clamp(healthDamage / 55, 0.25, 1) };
      this.sound.playHurt(clamp(healthDamage / 55, 0.25, 1));
      this.cameraShake = Math.max(this.cameraShake, 0.02 + clamp(healthDamage / 120, 0, 0.05));
    }
    if (!willKill && target.bot && target.id !== this.controlledId) {
      target.bot.alertTo(this, attacker ? { x: attacker.pos.x, z: attacker.pos.z } : null);
    }
    this.uiDirty = true;

    if (willKill) {
      target.alive = false;
      target.health = 0;
      target.deathTime = this.time;
      target.deaths++;
      target.reloading = false;
      target.scoped = false;
      target.reloadTimer = 0;
      if (attacker) attacker.kills++;
      if (byControlled) {
        this.userStats.kills++;
        if (headshot) this.userStats.headshots++;
      }
      if (targetIsControlled) {
        this.userStats.deaths++;
        this.deathTakeoverTimer = 0;
        this.spectating = false;
        this.clearInputs();
        this.viewModel.cancelSwing();
      }
      if (this.c4.carrierId === target.id) {
        this.dropBomb(target);
      }
      if (this.c4.plantingId === target.id) {
        this.c4.plantingId = null;
        this.c4.plantProgress = 0;
      }
      if (this.c4.defusingId === target.id) {
        this.c4.defusingId = null;
        this.c4.defuseProgress = 0;
      }
      if (target.bot) {
        target.bot.attemptingPlant = false;
        target.bot.attemptingDefuse = false;
      }
      const killerName = attacker ? attacker.name : weapon === 'c4' ? 'C4' : '世界';
      const killerTeam: Team | null = attacker ? attacker.team : null;
      const playerIsKiller = byControlled;
      const playerInvolved = byControlled || targetIsControlled;
      this.addKillFeed({
        id: this.killfeedSeq++,
        killerName,
        killerTeam,
        victimName: target.name,
        victimTeam: target.team,
        weapon,
        weaponLabel: weaponLabel(weapon),
        headshot,
        playerInvolved,
        playerIsKiller,
      });
    }
  }

  private addKillFeed(entry: KillFeedEntry): void {
    this.killfeed.push({ entry, expires: this.time + 6.0 });
    if (this.killfeed.length > 6) this.killfeed.shift();
    this.uiDirty = true;
  }

  // =========================================================================
  // C4 logic
  // =========================================================================
  private dropBomb(from: Character): void {
    if (this.c4.status !== 'carried') return;
    this.c4.status = 'dropped';
    this.c4.carrierId = null;
    this.c4.pos.x = from.pos.x;
    this.c4.pos.y = 0;
    this.c4.pos.z = from.pos.z;
    this.c4.dropTime = this.time;
    this.c4.plantProgress = 0;
    this.c4.plantingId = null;
    from.visual.setBombVisible(false);
    this.showBanner('bomb', 'C4 已掉落', `位置：${this.map.calloutAt(from.pos.x, from.pos.z)} · T 需要重新拾取`, 'neutral', 2.4);
    this.uiDirty = true;
  }

  pickupBomb(ch: Character, byBot: boolean): boolean {
    if (this.c4.status !== 'dropped' || !ch.alive || ch.team !== 'T') return false;
    const d = dist2D(ch.pos.x, ch.pos.z, this.c4.pos.x, this.c4.pos.z);
    if (d > (byBot ? 2.45 : 2.4)) return false;
    this.c4.status = 'carried';
    this.c4.carrierId = ch.id;
    this.c4.plantProgress = 0;
    this.c4.plantingId = null;
    this.c4.pos.x = ch.pos.x;
    this.c4.pos.z = ch.pos.z;
    ch.visual.setBombVisible(true);
    this.interactLockUntil = this.time + 0.4;
    if (ch.bot) {
      ch.bot.attemptingPlant = false;
      ch.bot.thinkTimer = 0;
    }
    this.sound.playC4Pickup();
    if (ch.id === this.controlledId) {
      this.showBanner('info', '已拾取 C4', '前往 A 点或 B 点，在包点内按住 E 安放', 't', 2.0);
    }
    this.uiDirty = true;
    return true;
  }

  private plantBomb(carrier: Character): void {
    const site = this.map.plantSiteAt(carrier.pos.x, carrier.pos.z) ?? this.roundPlan.tSite;
    this.c4.status = 'planted';
    this.c4.carrierId = null;
    this.c4.site = site;
    this.c4.pos.x = carrier.pos.x;
    this.c4.pos.y = 0.02;
    this.c4.pos.z = carrier.pos.z;
    this.c4.timer = C4_TIMER;
    this.c4.plantProgress = PLANT_TIME;
    this.c4.plantingId = null;
    this.c4.defuseProgress = 0;
    this.c4.defusingId = null;
    this.c4.beepTimer = 0.15;
    this.c4.defuseTickTimer = 0;
    carrier.visual.setBombVisible(false);
    if (carrier.bot) carrier.bot.attemptingPlant = false;
    this.roundPlan.ctAlertSite = site;
    this.roundPlan.ctAlertTime = this.time;
    this.roundPlan.siteCallout = site;
    for (const ch of this.chars) if (ch.bot) ch.bot.thinkTimer = Math.min(ch.bot.thinkTimer, 0.02);
    this.sound.playC4Planted({ x: this.c4.pos.x, z: this.c4.pos.z }, carrier.id === this.controlledId);
    this.showBanner('bomb', `C4 已安放 · ${site} 点`, `倒计时 ${C4_TIMER.toFixed(0)} 秒 · 防守方必须尽快拆除`, 'neutral', 2.8);
    this.uiDirty = true;
  }

  private defuseBomb(actorId: number | null): void {
    if (this.c4.status !== 'planted') return;
    this.c4.status = 'defused';
    this.c4.defusingId = null;
    this.c4.defuseProgress = DEFUSE_TIME;
    this.c4.plantingId = null;
    const actor = actorId !== null ? this.chars[actorId] : null;
    this.sound.playC4Defused({ x: this.c4.pos.x, z: this.c4.pos.z }, actor?.id === this.controlledId);
    this.effects.spawnMuzzleFlash(new THREE.Vector3(this.c4.pos.x, 0.5, this.c4.pos.z), 0.6);
    this.endRound('CT', 'C4 已被成功拆除');
  }

  private explodeBomb(): void {
    if (this.c4.status !== 'planted') return;
    this.c4.status = 'exploded';
    this.c4.timer = 0;
    this.c4.defusingId = null;
    this.c4.plantingId = null;
    this.c4.blastDone = true;
    const bx = this.c4.pos.x;
    const bz = this.c4.pos.z;
    this.effects.spawnExplosion(bx, 0.2, bz);
    this.sound.playC4Explosion({ x: bx, z: bz }, false);
    this.cameraShake = Math.max(this.cameraShake, 0.16);
    // Blast damage to everyone nearby
    for (const ch of this.chars) {
      if (!ch.alive) continue;
      const d = dist2D(ch.pos.x, ch.pos.z, bx, bz);
      if (d < 14.5) {
        const falloff = clamp(1 - d / 14.5, 0, 1);
        const raw = 420 * falloff;
        if (raw > 8) this.applyDamage(ch, null, 'c4', 'chest', raw, { armorPenetration: 1 });
      }
    }
    this.endRound('T', 'C4 炸弹爆炸');
  }

  private updateBombState(dt: number): void {
    const c4 = this.c4;
    if (c4.status === 'carried') {
      const carrier = c4.carrierId !== null ? this.chars[c4.carrierId] : null;
      if (!carrier || !carrier.alive) {
        if (carrier) this.dropBomb(carrier);
        return;
      }
      c4.pos.x = carrier.pos.x;
      c4.pos.z = carrier.pos.z;
      c4.pos.y = 0;
      let wants = false;
      if (this.phase === 'live') {
        if (carrier.id === this.controlledId) {
          const site = this.map.plantSiteAt(carrier.pos.x, carrier.pos.z);
          if (site && this.keys.has('KeyE') && carrier.onGround && this.time >= this.interactLockUntil) wants = true;
        } else if (carrier.bot) {
          wants = carrier.bot.attemptingPlant && !!this.map.plantSiteAt(carrier.pos.x, carrier.pos.z);
        }
      }
      if (wants) {
        if (c4.plantingId !== carrier.id) {
          c4.plantingId = carrier.id;
          c4.plantProgress = 0;
          c4.plantTickTimer = 0;
        }
        c4.plantProgress += dt;
        c4.plantTickTimer -= dt;
        if (c4.plantTickTimer <= 0) {
          c4.plantTickTimer = 0.42;
          this.sound.playC4PlantTick({ x: c4.pos.x, z: c4.pos.z }, carrier.id === this.controlledId, c4.plantProgress / PLANT_TIME);
        }
        if (c4.plantProgress >= PLANT_TIME) {
          this.plantBomb(carrier);
        }
      } else if (c4.plantingId !== null) {
        c4.plantingId = null;
        c4.plantProgress = 0;
      }
      return;
    }

    if (c4.status === 'dropped') {
      const ctrl = this.chars[this.controlledId];
      if (
        this.phase === 'live' &&
        ctrl &&
        ctrl.alive &&
        ctrl.team === 'T' &&
        this.keys.has('KeyE') &&
        dist2D(ctrl.pos.x, ctrl.pos.z, c4.pos.x, c4.pos.z) < 2.4
      ) {
        this.pickupBomb(ctrl, false);
      }
      return;
    }

    if (c4.status === 'planted') {
      if (this.phase !== 'live') return;
      c4.timer -= dt;
      c4.beepTimer -= dt;
      const interval = clamp(0.15 + c4.timer * 0.02, 0.15, 1.0);
      if (c4.beepTimer <= 0) {
        c4.beepTimer = interval;
        this.sound.playC4Beep({ x: c4.pos.x, z: c4.pos.z }, false, c4.timer < 10);
      }

      // Defuse attempt: player holding E or the designated bot actively defusing.
      const ctrl = this.chars[this.controlledId];
      let playerDefusing = false;
      if (
        ctrl &&
        ctrl.alive &&
        ctrl.team === 'CT' &&
        this.keys.has('KeyE') &&
        dist2D(ctrl.pos.x, ctrl.pos.z, c4.pos.x, c4.pos.z) < 2.45
      ) {
        playerDefusing = true;
      }
      let botDefusing = false;
      let defuserId: number | null = null;
      const candidate = this.getDefuserId();
      if (candidate !== null) {
        const b = this.chars[candidate];
        if (b && b.alive && b.bot && b.bot.attemptingDefuse && dist2D(b.pos.x, b.pos.z, c4.pos.x, c4.pos.z) < 2.55) {
          botDefusing = true;
          defuserId = b.id;
        }
      }
      const desired = playerDefusing ? this.controlledId : botDefusing ? defuserId : null;
      if (desired !== c4.defusingId) {
        c4.defusingId = desired;
        c4.defuseProgress = 0;
        c4.defuseTickTimer = 0;
      }
      if (c4.defusingId !== null) {
        c4.defuseProgress += dt;
        c4.defuseTickTimer -= dt;
        if (c4.defuseTickTimer <= 0) {
          c4.defuseTickTimer = 0.32;
          this.sound.playC4DefuseTick({ x: c4.pos.x, z: c4.pos.z }, c4.defusingId === this.controlledId, c4.defuseProgress / DEFUSE_TIME);
        }
        if (c4.defuseProgress >= DEFUSE_TIME) {
          this.defuseBomb(c4.defusingId);
          return;
        }
      }
      if (c4.status === 'planted' && c4.timer <= 0) {
        this.explodeBomb();
      }
    }
  }

  // ---- AI query helpers ------------------------------------------------------
  getBombPickerId(): number | null {
    if (this.c4.status !== 'dropped') return null;
    let bestId: number | null = null;
    let bestD = Infinity;
    for (const ch of this.tChars) {
      if (!ch.alive || !ch.isBot || ch.id === this.controlledId) continue;
      const d = dist2D(ch.pos.x, ch.pos.z, this.c4.pos.x, this.c4.pos.z);
      if (d < bestD) {
        bestD = d;
        bestId = ch.id;
      }
    }
    return bestId;
  }

  getDefuserId(): number | null {
    if (this.c4.status !== 'planted') return null;
    let bestId: number | null = null;
    let bestD = Infinity;
    for (const ch of this.ctChars) {
      if (!ch.alive || !ch.isBot || ch.id === this.controlledId) continue;
      const d = dist2D(ch.pos.x, ch.pos.z, this.c4.pos.x, this.c4.pos.z);
      if (d < bestD) {
        bestD = d;
        bestId = ch.id;
      }
    }
    return bestId;
  }

  reportCtAlert(site: BombSite, _time: number): void {
    if (this.phase !== 'live') return;
    if (this.roundPlan.ctAlertSite !== site) {
      this.roundPlan.ctAlertSite = site;
      this.roundPlan.ctAlertTime = this.time;
      this.roundPlan.siteCallout = site;
      // Wake up the rotator promptly
      for (const ch of this.ctChars) {
        if (ch.alive && ch.bot) ch.bot.thinkTimer = Math.min(ch.bot.thinkTimer, 0.03);
      }
    } else {
      this.roundPlan.ctAlertTime = this.time;
    }
  }

  // =========================================================================
  // Round evaluation & player death / takeover
  // =========================================================================
  private evaluateRoundEnd(): void {
    if (this.phase !== 'live') return;
    let aliveT = 0;
    let aliveCT = 0;
    for (const ch of this.tChars) if (ch.alive) aliveT++;
    for (const ch of this.ctChars) if (ch.alive) aliveCT++;
    if (this.c4.status === 'exploded') {
      this.endRound('T', 'C4 炸弹爆炸');
      return;
    }
    if (this.c4.status === 'defused') {
      this.endRound('CT', 'C4 已被成功拆除');
      return;
    }
    if (aliveCT === 0) {
      this.endRound('T', '反恐精英全员阵亡');
      return;
    }
    if (aliveT === 0 && this.c4.status !== 'planted') {
      this.endRound('CT', '恐怖分子全员阵亡');
    }
  }

  private updatePlayerLifecycle(dt: number): void {
    const ctrl = this.chars[this.controlledId];
    if (ctrl && ctrl.alive) {
      this.deathTakeoverTimer = 0;
      this.spectating = false;
      return;
    }
    this.deathTakeoverTimer += dt;
    if (this.phase !== 'live') return;
    if (this.deathTakeoverTimer >= PLAYER_TAKEOVER_TIME) {
      const next = this.findTakeoverTarget(ctrl);
      if (next) {
        this.takeOverCharacter(next);
      } else {
        if (!this.spectating) {
          this.spectating = true;
          this.showBanner('death', '观战中', '队友已全部阵亡 · 正在等待回合结算', 'neutral', 2.4);
        }
      }
    }
  }

  private findTakeoverTarget(deadCtrl: Character | undefined): Character | null {
    const team = this.matchConfig.team;
    const teamChars = team === 'T' ? this.tChars : this.ctChars;
    const candidates = teamChars.filter((c) => c.alive && c.isBot && c.id !== this.controlledId);
    if (candidates.length === 0) return null;
    if (team === 'T' && this.c4.status === 'carried') {
      const carrier = candidates.find((c) => c.id === this.c4.carrierId);
      if (carrier) return carrier;
    }
    const fx = deadCtrl ? deadCtrl.pos.x : 0;
    const fz = deadCtrl ? deadCtrl.pos.z : 0;
    candidates.sort((a, b) => dist2D(a.pos.x, a.pos.z, fx, fz) - dist2D(b.pos.x, b.pos.z, fx, fz));
    return candidates[0];
  }

  private takeOverCharacter(next: Character): void {
    this.controlledId = next.id;
    if (next.bot) {
      next.bot.attemptingPlant = false;
      next.bot.attemptingDefuse = false;
      next.bot.thinkTimer = 0;
      next.bot.path = [];
      next.bot.pathIndex = 0;
    }
    this.lookYaw = next.yaw;
    this.lookPitch = clamp(next.pitch, -1.2, 1.2);
    next.pitch = this.lookPitch;
    this.deathTakeoverTimer = 0;
    this.spectating = false;
    this.clearInputs();
    const inst = next.loadout[next.current];
    const def = WEAPONS[inst.defId];
    this.viewModel.onEquip(def.id, next.team);
    this.sound.playEquip();
    this.showBanner(
      'takeover',
      `已接管队友：${next.name}`,
      `生命 ${Math.ceil(next.health)} · 护甲 ${Math.ceil(next.armor)} · ${def.name}`,
      next.team === 'T' ? 't' : 'ct',
      2.5,
    );
    this.hudAccum = 1; // force HUD refresh next frame
    this.uiDirty = true;
  }

  private updateSpotting(): void {
    const team = this.matchConfig.team;
    const mates = team === 'T' ? this.tChars : this.ctChars;
    const enemies = team === 'T' ? this.ctChars : this.tChars;
    for (const e of enemies) {
      if (!e.alive) continue;
      for (const mate of mates) {
        if (!mate.alive) continue;
        const dx = e.pos.x - mate.pos.x;
        const dz = e.pos.z - mate.pos.z;
        const d = Math.hypot(dx, dz);
        if (d > 55) continue;
        if (d > 2.5) {
          // Allies use a broad forward arc; the controlled player spots by line of sight regardless of radar facing
          if (mate.id !== this.controlledId) {
            const alive = e.alive;
            void alive;
          }
        }
        if (this.map.hasLOS(mate.pos.x, mate.pos.y + EYE_HEIGHT, mate.pos.z, e.pos.x, e.pos.y + 1.35, e.pos.z)) {
          e.spottedUntil = this.time + 0.9;
          break;
        }
      }
    }
  }

  // =========================================================================
  // Visual updates
  // =========================================================================
  private showBanner(kind: BannerInfo['kind'], title: string, subtitle: string | undefined, tone: BannerInfo['tone'], duration: number): void {
    this.bannerSeq++;
    this.banner = {
      id: this.bannerSeq,
      title,
      subtitle,
      kind,
      tone,
      duration,
      expires: this.time + duration,
    };
    this.uiDirty = true;
  }

  private updateVisuals(dt: number): void {
    for (const ch of this.chars) {
      if (ch.id === this.controlledId && ch.alive) {
        ch.yaw = this.lookYaw;
        ch.pitch = this.lookPitch;
      }
      // First-person camera sits inside our own head — hide our living body so it never
      // occludes the view. Other characters (and our own corpse while spectating) stay visible.
      const hideSelf = ch.id === this.controlledId && ch.alive;
      ch.visual.root.visible = !hideSelf;
      const inst = ch.loadout[ch.current];
      ch.visual.setWeapon(inst.defId);
      ch.visual.setBombVisible(this.c4.status === 'carried' && this.c4.carrierId === ch.id);
      const visPitch =
        ch.id === this.controlledId ? clamp(ch.pitch, -1.45, 1.45) : clamp(ch.pitch + ch.recoilPitch * 0.45, -1.4, 1.4);
      ch.visual.setPose(ch.pos.x, ch.pos.y, ch.pos.z, ch.yaw, visPitch);
      ch.visual.update(dt, ch.moveSpeedNorm, ch.alive);
    }
  }

  private updateViewModel(dt: number): void {
    if (this.phase === 'menu' || this.phase === 'matchEnd') {
      this.viewModel.hide();
      return;
    }
    const ctrl = this.chars[this.controlledId];
    if (!ctrl) {
      this.viewModel.hide();
      return;
    }
    const inst = ctrl.loadout[ctrl.current];
    const def = WEAPONS[inst.defId];
    this.viewModel.syncWeapon(def.id, ctrl.team);
    const visible = ctrl.alive;
    const scoped = ctrl.scoped && !!def.canScope;
    this.viewModel.update(dt, {
      speedNorm: ctrl.moveSpeedNorm,
      onGround: ctrl.onGround,
      scoped,
      visible,
    });
  }

  private updateBombVisual(): void {
    const c4 = this.c4;
    if (c4.status === 'dropped' || c4.status === 'planted') {
      this.bombMesh.visible = true;
      this.bombMesh.position.set(c4.pos.x, c4.status === 'dropped' ? 0.02 : 0.01, c4.pos.z);
      this.bombMesh.rotation.y = c4.status === 'dropped' ? 0.5 : 0;
      const blinkRate = c4.status === 'planted' ? (c4.timer < 10 ? 14 : c4.timer < 22 ? 7 : 3.5) : 2.5;
      const on = Math.sin(this.time * blinkRate * Math.PI * 2) > 0;
      this.bombLedMat.emissiveIntensity = on ? 2.4 : 0.15;
      if (c4.status === 'planted') this.bombMesh.rotation.y = 0.2;
    } else {
      this.bombMesh.visible = false;
    }
  }

  private updateCamera(dt: number): void {
    const ctrl = this.chars[this.controlledId];
    if (!ctrl) return;
    this.cameraShake = damp(this.cameraShake, 0, 7.5, dt);
    const shake = this.cameraShake;
    const shPitch = Math.sin(this.time * 91.0) * shake * 0.55;
    const shYaw = Math.sin(this.time * 77.0 + 1.3) * shake * 0.5;
    const shRoll = Math.sin(this.time * 63.0 + 2.1) * shake * 0.35;

    if (ctrl.alive) {
      const inst = ctrl.loadout[ctrl.current];
      const def = WEAPONS[inst.defId];
      const scoped = ctrl.scoped && !!def.canScope;
      const speed = ctrl.onGround ? clamp(ctrl.moveSpeedNorm, 0, 1.2) : 0;
      this.camBobPhase += dt * (6.0 + speed * 6.5) * (speed > 0.04 ? 1 : 0.35);
      const bobX = Math.cos(this.camBobPhase) * 0.016 * speed;
      const bobY = Math.abs(Math.sin(this.camBobPhase)) * 0.022 * speed;
      const rx = rightX(this.lookYaw);
      const rz = rightZ(this.lookYaw);
      this.camera.position.set(ctrl.pos.x + rx * bobX, ctrl.pos.y + EYE_HEIGHT + bobY, ctrl.pos.z + rz * bobX);
      const pitch = clamp(this.lookPitch + ctrl.recoilPitch, -1.52, 1.52);
      const yaw = this.lookYaw + ctrl.recoilYaw;
      this.camera.rotation.set(pitch + shPitch, yaw + shYaw, shRoll);
      const targetFov = scoped ? def.scopedFov ?? 24 : BASE_FOV;
      const nf = damp(this.camera.fov, targetFov, 15, dt);
      if (Math.abs(nf - this.camera.fov) > 0.001) {
        this.camera.fov = nf;
        this.camera.updateProjectionMatrix();
      }
      this.sound.setListener(ctrl.pos.x, ctrl.pos.z, this.lookYaw);
    } else {
      // Spectator / death camera orbiting the action
      let focusX = ctrl.pos.x;
      let focusZ = ctrl.pos.z;
      if (this.c4.status === 'planted' || this.c4.status === 'exploded' || this.c4.status === 'defused') {
        focusX = this.c4.pos.x;
        focusZ = this.c4.pos.z;
      }
      const angle = this.time * 0.24 + 0.9;
      let radius = 5.2;
      let cx = focusX + Math.cos(angle) * radius;
      let cz = focusZ + Math.sin(angle) * radius;
      let ok = false;
      for (let i = 0; i < 4; i++) {
        if (this.map.isFree(cx, cz, 0.5)) {
          ok = true;
          break;
        }
        radius *= 0.72;
        cx = focusX + Math.cos(angle) * radius;
        cz = focusZ + Math.sin(angle) * radius;
      }
      if (!ok) {
        cx = focusX;
        cz = focusZ;
      }
      this.camera.position.set(cx, 3.5 + Math.sin(angle * 0.7) * 0.25, cz);
      this.camera.lookAt(focusX, 0.85, focusZ);
      const nf = damp(this.camera.fov, 66, 7, dt);
      if (Math.abs(nf - this.camera.fov) > 0.001) {
        this.camera.fov = nf;
        this.camera.updateProjectionMatrix();
      }
      this.sound.setListener(focusX, focusZ, 0);
    }
  }

  private updateMenuCamera(): void {
    const t = this.menuTime;
    const cx = 18 + Math.sin(t * 0.085) * 8.5;
    const cz = -25 + Math.cos(t * 0.07) * 6.5;
    const cy = 11.2 + Math.sin(t * 0.12) * 1.1;
    this.camera.position.set(cx, cy, cz);
    this.camera.lookAt(31.5 + Math.sin(t * 0.1) * 2.2, 1.6, 15.5);
    this.camera.fov = 55;
    this.camera.updateProjectionMatrix();
  }

  // =========================================================================
  // Snapshot building (engine -> React)
  // =========================================================================
  private getScreen(): ScreenState {
    if (this.phase === 'menu') return 'menu';
    if (this.phase === 'matchEnd') return 'matchEnd';
    if (this.loadoutOpen) return 'loadout';
    if (this.paused && !this.awaitingLock) return 'paused';
    return 'playing';
  }

  private buildSnapshot(): HudSnapshot {
    const screen = this.getScreen();
    const ctrl = this.chars[this.controlledId];
    const team = this.matchConfig.team;
    const tChars = this.tChars;
    const ctChars = this.ctChars;
    const aliveT = tChars.reduce((n, c) => n + (c.alive ? 1 : 0), 0);
    const aliveCT = ctChars.reduce((n, c) => n + (c.alive ? 1 : 0), 0);

    let isPistol = this.currentRoundPistol;
    if (!ctrl) isPistol = this.round === 0 ? true : this.currentRoundPistol;

    // ----- Player / controlled character HUD -----
    let playerHud: PlayerHud;
    let prompt: PromptHud | null = null;
    let callout = '炙热沙城';
    let objective = '';

    if (!ctrl) {
      // Menu / pre-roster fallback (not normally shown)
      playerHud = {
        alive: false,
        spectating: true,
        isTakeover: false,
        name: '—',
        team,
        health: 0,
        armor: 0,
        weaponId: 'glock',
        weaponName: '—',
        weaponShort: '—',
        weaponCategory: 'pistol',
        slot: 'secondary',
        mag: 0,
        magSize: 0,
        reserve: 0,
        reloading: false,
        reloadProgress: 0,
        equipping: false,
        scoped: false,
        hasBomb: false,
        spreadPx: 0,
        slots: [],
        prompt: null,
        objective: '',
        isC4Carrier: false,
      };
    } else {
      const alive = ctrl.alive;
      const inst = ctrl.loadout[ctrl.current];
      const def = WEAPONS[inst.defId];
      const slots: SlotHud[] = ctrl.loadout.map((w, i) => {
        const wd = WEAPONS[w.defId];
        return {
          slot: wd.slot,
          id: w.defId,
          name: wd.name,
          shortName: wd.shortName,
          active: i === ctrl.current,
          mag: w.mag,
          magSize: wd.magazine,
          reserve: w.reserve,
          hasWeapon: true,
        };
      });
      let spreadPx = 0;
      if (alive && def.category !== 'melee' && !ctrl.scoped) {
        const sp = this.effectiveSpreadDeg(ctrl, def, false);
        const halfH = this.height * 0.5;
        spreadPx = clamp((Math.tan(sp * DEG) / Math.tan((this.camera.fov * DEG) / 2)) * halfH + 3, 3, 54);
      }
      const hasBomb = this.c4.status === 'carried' && this.c4.carrierId === ctrl.id;
      const nearBomb = dist2D(ctrl.pos.x, ctrl.pos.z, this.c4.pos.x, this.c4.pos.z);

      if (this.phase === 'live' && alive) {
        const site = this.map.plantSiteAt(ctrl.pos.x, ctrl.pos.z);
        if (ctrl.team === 'T' && this.c4.status === 'carried' && this.c4.carrierId === ctrl.id && site) {
          const isPlanting = this.c4.plantingId === ctrl.id;
          prompt = {
            type: 'plant',
            text: `按住 E 安放 C4 · ${site} 点`,
            showProgress: isPlanting && this.c4.plantProgress > 0,
            progress: isPlanting ? clamp(this.c4.plantProgress / PLANT_TIME, 0, 1) : 0,
          };
        } else if (ctrl.team === 'T' && this.c4.status === 'dropped' && nearBomb < 2.4) {
          prompt = { type: 'pickup', text: '按 E 拾取 C4', showProgress: false, progress: 0 };
        } else if (ctrl.team === 'CT' && this.c4.status === 'planted' && nearBomb < 2.6) {
          const isDef = this.c4.defusingId === ctrl.id;
          prompt = {
            type: 'defuse',
            text: '按住 E 拆除 C4',
            showProgress: isDef,
            progress: isDef ? clamp(this.c4.defuseProgress / DEFUSE_TIME, 0, 1) : 0,
          };
        }
      }

      // Objective line
      if (ctrl.team === 'T') {
        if (this.c4.status === 'planted') objective = '守住炸弹，直到倒计时结束';
        else if (this.c4.status === 'carried' && this.c4.carrierId === ctrl.id) objective = '携带 C4：前往 A 点或 B 点，按住 E 安放';
        else if (this.c4.status === 'carried') objective = '掩护携带 C4 的队友，向包点推进';
        else objective = '夺回掉落的 C4，并前往 A 点或 B 点安放';
      } else {
        objective =
          this.c4.status === 'planted'
            ? `拆除 C4（${this.c4.site ?? ''} 点）或消灭所有敌人`
            : '防守 A / B 包点，阻止 T 安放 C4';
      }
      callout = alive ? this.map.calloutAt(ctrl.pos.x, ctrl.pos.z) : '观战视角';

      playerHud = {
        alive,
        spectating: !alive && this.spectating,
        isTakeover: !ctrl.isOriginalPlayer,
        name: ctrl.name,
        team: ctrl.team,
        health: Math.max(0, Math.ceil(ctrl.health)),
        armor: Math.max(0, Math.ceil(ctrl.armor)),
        weaponId: def.id,
        weaponName: def.name,
        weaponShort: def.shortName,
        weaponCategory: def.category,
        slot: def.slot,
        mag: def.category === 'melee' ? 0 : inst.mag,
        magSize: def.magazine,
        reserve: def.category === 'melee' ? 0 : inst.reserve,
        reloading: ctrl.reloading,
        reloadProgress: ctrl.reloading && ctrl.reloadTotal > 0 ? clamp(1 - ctrl.reloadTimer / ctrl.reloadTotal, 0, 1) : 0,
        equipping: ctrl.equipTimer > 0,
        scoped: ctrl.scoped && alive && !!def.canScope,
        hasBomb,
        spreadPx,
        slots,
        prompt,
        objective,
        isC4Carrier: hasBomb,
      };
    }

    // ----- Radar data -----
    const matesTeam = team === 'T' ? tChars : ctChars;
    const enemiesTeam = team === 'T' ? ctChars : tChars;
    const radarMates = matesTeam
      .filter((c) => c.alive && c.id !== this.controlledId)
      .map((c) => ({
        id: c.id,
        x: c.pos.x,
        z: c.pos.z,
        hasBomb: this.c4.status === 'carried' && this.c4.carrierId === c.id,
        alive: c.alive,
      }));
    const radarEnemies = enemiesTeam
      .filter((e) => e.alive && e.spottedUntil > this.time)
      .map((e) => ({ id: e.id, x: e.pos.x, z: e.pos.z }));
    let c4x = this.c4.pos.x;
    let c4z = this.c4.pos.z;
    let carriedByMate = false;
    if (this.c4.status === 'carried' && this.c4.carrierId !== null) {
      const carrier = this.chars[this.c4.carrierId];
      if (carrier) {
        c4x = carrier.pos.x;
        c4z = carrier.pos.z;
        carriedByMate = carrier.team === team && carrier.id !== this.controlledId;
      }
    }

    // ----- Killfeed / banner -----
    const feed: KillFeedEntry[] = [];
    for (let i = this.killfeed.length - 1; i >= 0; i--) {
      const k = this.killfeed[i];
      if (k.expires > this.time) feed.push({ ...k.entry });
    }

    let banner: BannerInfo | null = null;
    if (this.banner && this.banner.expires > this.time) {
      banner = {
        id: this.banner.id,
        title: this.banner.title,
        subtitle: this.banner.subtitle,
        kind: this.banner.kind,
        tone: this.banner.tone,
        duration: this.banner.duration,
      };
    }

    const phaseTime =
      this.phase === 'freeze'
        ? Math.max(0, this.phaseTimer)
        : this.phase === 'live'
          ? this.c4.status === 'planted'
            ? Math.max(0, this.c4.timer)
            : Math.max(0, this.roundTime)
          : this.phase === 'roundEnd'
            ? Math.max(0, this.phaseTimer)
            : 0;

    const c4Timer = this.c4.status === 'planted' ? Math.max(0, this.c4.timer) : 0;
    const defusing = this.c4.status === 'planted' && this.c4.defusingId !== null;
    const defuserId = this.c4.defusingId;
    const defusingByMate =
      defusing && defuserId !== null && defuserId !== this.controlledId && this.chars[defuserId]?.team === team;

    let finalObjective = '';
    if (ctrl) finalObjective = this.phase === 'live' ? objective : this.phase === 'freeze' ? objective : '回合结算中';

    return {
      screen,
      phase: this.phase,
      round: this.round,
      scoreT: this.scoreT,
      scoreCT: this.scoreCT,
      winsNeeded: this.winsNeeded,
      phaseTime,
      roundIsPistol: isPistol,
      aliveT,
      aliveCT,
      c4Status: this.c4.status,
      c4Site: this.c4.site,
      c4Timer,
      plantProgress: clamp(this.c4.plantProgress / PLANT_TIME, 0, 1),
      defuseProgress: clamp(this.c4.defuseProgress / DEFUSE_TIME, 0, 1),
      defusing,
      defusingByMate,
      player: playerHud,
      radar: {
        self: ctrl
          ? { x: ctrl.pos.x, z: ctrl.pos.z, yaw: this.lookYaw, alive: ctrl.alive }
          : { x: 0, z: 0, yaw: 0, alive: false },
        mates: radarMates,
        enemies: radarEnemies,
        c4: {
          x: c4x,
          z: c4z,
          planted: this.c4.status === 'planted',
          dropped: this.c4.status === 'dropped',
          carried: this.c4.status === 'carried',
          carriedByMate,
          status: this.c4.status,
        },
      },
      killfeed: feed,
      hitMarker: { ...this.hitMarker },
      hurt: { ...this.hurt },
      banner,
      roundResult: this.roundResult ? { ...this.roundResult } : null,
      matchResult: this.matchResult ? { ...this.matchResult } : null,
      callout,
      objective: finalObjective,
      stats: { ...this.userStats },
      settings: { ...this.settings },
      config: { ...this.matchConfig },
      pointerLocked: this.pointerLocked,
      showPointerHint: screen === 'playing' && !this.pointerLocked && (this.phase === 'freeze' || this.phase === 'live'),
      deathTimer: ctrl && !ctrl.alive ? this.deathTakeoverTimer : 0,
    };
  }

  private pushSnapshot(): void {
    this.snapshot = this.buildSnapshot();
    this.emit();
  }

  // =========================================================================
  // Input & pointer lock
  // =========================================================================
  private requestLock(): void {
    this.awaitingLock = true;
    const fail = () => {
      if (!this.awaitingLock) return;
      this.awaitingLock = false;
      if (this.loadoutOpen) return;
      if (this.phase !== 'menu' && this.phase !== 'matchEnd') this.paused = false;
      this.pushSnapshot();
    };
    try {
      const maybePromise = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      if (maybePromise && typeof maybePromise.then === 'function') {
        maybePromise.then(() => undefined).catch(() => fail());
      }
    } catch {
      window.setTimeout(fail, 0);
      return;
    }
    window.setTimeout(() => {
      if (this.awaitingLock) fail();
    }, 850);
  }

  private releaseLock(): void {
    if (document.pointerLockElement === this.canvas) {
      this.suppressUnlock = true;
      try {
        document.exitPointerLock();
      } catch {
        this.suppressUnlock = false;
      }
    } else {
      this.pointerLocked = false;
    }
  }

  private onPointerLockChange = (): void => {
    const locked = document.pointerLockElement === this.canvas;
    this.pointerLocked = locked;
    if (locked) {
      this.awaitingLock = false;
      if (this.phase !== 'menu' && this.phase !== 'matchEnd' && !this.loadoutOpen) {
        this.paused = false;
      }
      this.pushSnapshot();
      return;
    }
    // Unlocked
    if (this.suppressUnlock) {
      this.suppressUnlock = false;
      this.pushSnapshot();
      return;
    }
    if (this.awaitingLock) {
      return;
    }
    if (this.phase === 'menu' || this.phase === 'matchEnd' || this.loadoutOpen) {
      this.pushSnapshot();
      return;
    }
    if (!this.paused) {
      this.paused = true;
      this.clearInputs();
      this.pushSnapshot();
    }
  };

  private onPointerLockError = (): void => {
    if (!this.awaitingLock) return;
    this.awaitingLock = false;
    if (this.loadoutOpen) return;
    if (this.phase !== 'menu' && this.phase !== 'matchEnd') this.paused = false;
    this.pushSnapshot();
  };

  private onMouseMove = (e: MouseEvent): void => {
    if (document.pointerLockElement !== this.canvas) return;
    if (this.paused || this.loadoutOpen) return;
    if (this.phase !== 'live' && this.phase !== 'freeze') return;
    const ctrl = this.chars[this.controlledId];
    if (!ctrl || !ctrl.alive) return;
    const def = WEAPONS[ctrl.loadout[ctrl.current].defId];
    const mx = clamp(e.movementX, -180, 180);
    const my = clamp(e.movementY, -180, 180);
    const sens = 0.00215 * this.settings.sensitivity * (ctrl.scoped && def.canScope ? 0.42 : 1);
    this.lookYaw -= mx * sens;
    this.lookPitch = clamp(this.lookPitch - my * sens, -1.48, 1.48);
    ctrl.yaw = this.lookYaw;
    ctrl.pitch = this.lookPitch;
    this.viewModel.addSway(mx, my);
  };

  private onMouseDown = (e: MouseEvent): void => {
    if (this.phase === 'menu' || this.phase === 'matchEnd' || this.paused || this.loadoutOpen) return;
    if (this.phase !== 'live' && this.phase !== 'freeze') return;
    // Only accept gameplay clicks when pointer-locked, or when clicking directly on the canvas (fallback)
    if (!this.pointerLocked && e.target !== this.canvas) return;
    if (e.button === 0) {
      this.firePressed = true;
      this.fireHeld = true;
    } else if (e.button === 2) {
      this.altPressed = true;
    }
  };

  private onMouseUp = (e: MouseEvent): void => {
    if (e.button === 0) this.fireHeld = false;
  };

  private onWheel = (e: WheelEvent): void => {
    if (!this.pointerLocked) return;
    if (this.phase !== 'live' && this.phase !== 'freeze') return;
    if (this.paused || this.loadoutOpen) return;
    e.preventDefault();
    this.pendingCycle += e.deltaY > 0 ? 1 : -1;
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    if (this.loadoutOpen) {
      if (e.code === 'KeyB' || e.code === 'Escape') {
        e.preventDefault();
        this.closeLoadout();
      }
      return;
    }
    if (e.code === 'KeyM' && !e.repeat) {
      this.toggleMute();
      return;
    }
    if (this.phase === 'menu' || this.phase === 'matchEnd' || this.paused) return;
    if (e.code === 'KeyB') {
      if (this.phase === 'freeze') {
        e.preventDefault();
        this.openLoadout();
      }
      return;
    }
    if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
    }
    this.keys.add(e.code);
    if (e.repeat) return;
    if (this.phase === 'freeze' || this.phase === 'live') {
      if (e.code === 'Space') this.jumpPressed = true;
      if (e.code === 'Digit1' || e.code === 'Numpad1') this.pendingSlot = 'primary';
      if (e.code === 'Digit2' || e.code === 'Numpad2') this.pendingSlot = 'secondary';
      if (e.code === 'Digit3' || e.code === 'Numpad3') this.pendingSlot = 'melee';
      if (e.code === 'KeyQ') this.pendingSlot = 'last';
      if (e.code === 'KeyR') this.reloadQueued = true;
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private onBlur = (): void => {
    this.clearInputs();
  };

  private onContextMenu = (e: Event): void => {
    e.preventDefault();
  };

  private onCanvasClick = (): void => {
    if (this.phase === 'menu' || this.phase === 'matchEnd' || this.paused || this.loadoutOpen) return;
    if (!this.pointerLocked && !this.awaitingLock) {
      this.requestLock();
    }
  };

  private bindEvents(): void {
    document.addEventListener('pointerlockchange', this.onPointerLockChange);
    document.addEventListener('pointerlockerror', this.onPointerLockError);
    document.addEventListener('mousemove', this.onMouseMove);
    document.addEventListener('mousedown', this.onMouseDown);
    document.addEventListener('mouseup', this.onMouseUp);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    window.addEventListener('wheel', this.onWheel, { passive: false });
    this.canvas.addEventListener('click', this.onCanvasClick);
    this.container.addEventListener('contextmenu', this.onContextMenu);
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.container);
    }
    window.addEventListener('resize', this.onWindowResize);
  }

  private onWindowResize = (): void => {
    this.resize();
  };

  private resize(): void {
    const w = Math.max(320, this.container.clientWidth || window.innerWidth);
    const h = Math.max(240, this.container.clientHeight || window.innerHeight);
    if (w === this.width && h === this.height) return;
    this.width = w;
    this.height = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.viewModel.resize(w / h);
  }

  // =========================================================================
  // Pause / loadout / settings actions (called from React UI)
  // =========================================================================
  resumeFromPause = (): void => {
    if (this.phase === 'menu' || this.phase === 'matchEnd') return;
    if (this.loadoutOpen) {
      this.closeLoadout();
      return;
    }
    if (!this.paused) return;
    this.awaitingLock = true;
    this.requestLock();
    this.pushSnapshot();
  };

  openLoadout = (): void => {
    if (this.loadoutOpen || this.phase !== 'freeze' || this.paused) return;
    const screen = this.getScreen();
    if (screen !== 'playing') return;
    this.loadoutOpen = true;
    this.paused = true;
    this.clearInputs();
    this.releaseLock();
    this.pushSnapshot();
  };

  closeLoadout = (): void => {
    if (!this.loadoutOpen) return;
    this.loadoutOpen = false;
    this.awaitingLock = true;
    this.paused = true;
    this.clearInputs();
    this.requestLock();
    this.pushSnapshot();
  };

  setSensitivity = (v: number): void => {
    this.settings.sensitivity = clamp(v, 0.2, 3.0);
    this.pushSnapshot();
  };

  setVolume = (v: number): void => {
    this.settings.volume = clamp(v, 0, 1);
    this.sound.setVolume(this.settings.volume);
    this.pushSnapshot();
  };

  toggleMute = (): void => {
    this.settings.muted = !this.settings.muted;
    this.sound.init();
    this.sound.setMuted(this.settings.muted);
    this.pushSnapshot();
  };

  setDifficulty = (d: Difficulty): void => {
    this.settings.difficulty = d;
    this.matchConfig.difficulty = d;
    this.pushSnapshot();
  };

  // =========================================================================
  // Debug helpers (for automated testing / console tinkering)
  // =========================================================================
  debugSetLook = (yaw: number, pitch: number): void => {
    this.lookYaw = yaw;
    this.lookPitch = clamp(pitch, -1.48, 1.48);
  };

  debugTeleportControlled = (x: number, z: number, yaw = this.lookYaw): void => {
    const ctrl = this.chars[this.controlledId];
    if (!ctrl) return;
    ctrl.pos.x = x;
    ctrl.pos.z = z;
    this.lookYaw = yaw;
    ctrl.yaw = yaw;
  };

  debugSkipFreeze = (): void => {
    if (this.phase === 'freeze') this.phaseTimer = 0.02;
  };

  /** Testing helper: disable/resume WebGL drawing while keeping simulation & HUD alive. */
  debugSetRendering = (enabled: boolean): void => {
    this.renderEnabled = enabled;
  };

  /** Testing helper: advance the simulation synchronously without waiting for animation frames. */
  debugAdvance = (seconds: number): void => {
    const steps = Math.floor(seconds / SIM_STEP);
    for (let i = 0; i < steps; i++) {
      if (this.phase === 'menu' || this.phase === 'matchEnd') break;
      this.step(SIM_STEP);
    }
    this.pushSnapshot();
  };

  debugForcePistolPhaseState = (): string => JSON.stringify(this.buildDebugState());

  private buildDebugState() {
    return {
      phase: this.phase,
      round: this.round,
      scoreT: this.scoreT,
      scoreCT: this.scoreCT,
      time: this.time,
      roundTime: this.roundTime,
      controlledId: this.controlledId,
      lookYaw: this.lookYaw,
      lookPitch: this.lookPitch,
      c4: {
        status: this.c4.status,
        carrierId: this.c4.carrierId,
        site: this.c4.site,
        timer: this.c4.timer,
        plantProgress: this.c4.plantProgress,
        defuseProgress: this.c4.defuseProgress,
        x: this.c4.pos.x,
        z: this.c4.pos.z,
      },
      chars: this.chars.map((c) => ({
        id: c.id,
        name: c.name,
        team: c.team,
        bot: c.isBot,
        alive: c.alive,
        hp: Math.round(c.health),
        armor: Math.round(c.armor),
        x: +c.pos.x.toFixed(2),
        z: +c.pos.z.toFixed(2),
        weapon: c.loadout[c.current]?.defId,
        mag: c.loadout[c.current]?.mag,
        mode: c.bot?.mode,
        target: c.bot?.targetId ?? null,
        kills: c.kills,
        deaths: c.deaths,
      })),
      paused: this.paused,
      loadoutOpen: this.loadoutOpen,
      pointerLocked: this.pointerLocked,
      screen: this.getScreen(),
    };
  }

  debugState = (): ReturnType<GameEngine['buildDebugState']> => this.buildDebugState();

  // =========================================================================
  // Teardown
  // =========================================================================
  dispose(): void {
    cancelAnimationFrame(this.raf);
    document.removeEventListener('pointerlockchange', this.onPointerLockChange);
    document.removeEventListener('pointerlockerror', this.onPointerLockError);
    document.removeEventListener('mousemove', this.onMouseMove);
    document.removeEventListener('mousedown', this.onMouseDown);
    document.removeEventListener('mouseup', this.onMouseUp);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
    window.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('resize', this.onWindowResize);
    this.canvas.removeEventListener('click', this.onCanvasClick);
    this.container.removeEventListener('contextmenu', this.onContextMenu);
    if (this.resizeObserver) this.resizeObserver.disconnect();
    this.sound.stopAmbient();
    try {
      document.documentElement.classList.remove('low-fx');
    } catch {
      // ignore
    }
    this.disposeRoster();
    this.effects.clearTransient();
    this.renderer.dispose();
    if (this.canvas.parentElement === this.container) this.container.removeChild(this.canvas);
    if ((window as unknown as { __dust2?: GameEngine }).__dust2 === this) {
      delete (window as unknown as { __dust2?: GameEngine }).__dust2;
    }
  }
}
