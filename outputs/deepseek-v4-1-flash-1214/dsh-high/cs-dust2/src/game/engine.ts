import * as THREE from 'three';
import { AudioEngine } from './audio';
import { Effects } from './effects';
import { SPAWN_CAVES } from './mapData';
import { inBombsite, zoneAt } from './mapGrid';
import { ActorModel, createC4Model, type C4Model } from './models';
import {
  ACTOR_RADIUS, moveWithCollision, raycastActor, raycastWorld, segmentClear, type ActorHit,
} from './physics';
import {
  WEAPONS, SLOT_ORDER, buildBotLoadout, buildHumanLoadout, computeDamage, defaultPrimaryFor,
  defaultSidearmFor, makeWeaponState, type WeaponDef,
} from './weapons';
import { ViewModel } from './viewmodel';
import { World } from './world';
import {
  botEye, newBotBrain, planBombDropped, planBombPickedUp, planBombPlanted, planRoundStart, updateBot,
} from './bot';
import type {
  ActionKind, Actor, Announcement, BombState, BuyOptions, ControlSnapshot, DeadSpectateInfo, HitMarker,
  HitZone, HudSnapshot, KillFeedEntry, MatchConfig, PlayerSummary, PrimaryPref, RoundPhase, RoundResult,
  SidearmPref, SiteId, Team, Vec2, WeaponId, WeaponSlot, WeaponState,
} from './types';

// ---------------------------------------------------------------------------
// Tunables
// ---------------------------------------------------------------------------
const BASE_FOV = 75;
const MENU_FOV = 50;
const EYE_HEIGHT = 1.62;
const BASE_SPEED = 4.9;
const GRAVITY = 16;
const JUMP_SPEED = 5.6;
const MOUSE_SENS = 0.00215;
const FREEZE_TIME = 5;
const ROUND_TIME = 115;
const BOMB_TIME = 40;
const PLANT_TIME = 3.2;
const DEFUSE_TIME = 7;
const ROUND_END_TIME = 5;
const MATCH_TARGET = 8;
const SWITCH_TIME = 0.35;
const PICKUP_RANGE = 1.9;
const DEFUSE_RANGE = 2.2;
const KILLFEED_TTL = 7;

const CT_BOT_NAMES = ['猎鹰', '夜枭', '磐石', '游骑兵', '冷锋'];
const T_BOT_NAMES = ['沙狐', '赤蝎', '烈焰', '响尾蛇', '孤狼'];

const clamp = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, v));
const approach = (cur: number, target: number, maxDelta: number): number =>
  cur < target ? Math.min(cur + maxDelta, target) : Math.max(cur - maxDelta, target);
const deg2rad = (d: number): number => (d * Math.PI) / 180;
function randn(): number {
  const u = 1 - Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
const dist2D = (ax: number, az: number, bx: number, bz: number): number => Math.hypot(ax - bx, az - bz);

function detectSoftwareRenderer(): boolean {
  try {
    const c = document.createElement('canvas');
    const gl = (c.getContext('webgl2') || c.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) return false;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
    const soft = /swiftshader|llvmpipe|software|basic render/i.test(name);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return soft;
  } catch {
    return false;
  }
}

function makeEmptyActor(id: number, team: Team): Actor {
  return {
    id, name: '', team, isHumanSlot: false, controlled: false, alive: false, health: 100, armor: 0,
    x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, yaw: 0, pitch: 0, onGround: true, moveSpeed: 0,
    loadout: { primary: null, secondary: makeWeaponState(defaultSidearmFor(team)), melee: makeWeaponState('knife') },
    currentSlot: 'secondary', fireCooldown: 0, reloadTimer: 0, reloadTotal: 0, switchTimer: 0,
    recoilPitch: 0, recoilYaw: 0, bloom: 0, lastShotAt: -10, hasBomb: false,
    action: 'none', actionProgress: 0, actionByBot: false,
    kills: 0, deaths: 0, headshots: 0, damageDealt: 0,
    spottedUntil: 0, revealedUntil: 0, lastAttackerId: null, lastAttackedAt: -99, stepTimer: 0,
    ai: null, deathTime: 0, hitFlash: 0,
  };
}

interface ShotResult {
  end: [number, number, number];
  actor: Actor | null;
  zone: HitZone | null;
  t: number;
}

// ===========================================================================
// GameEngine — owns simulation, rendering, input, round flow and HUD snapshots.
// ===========================================================================
export class GameEngine {
  // ---- publicly readable simulation state (also used by bot.ts) -----------
  readonly actors: Actor[] = [];
  readonly scene = new THREE.Scene();
  phase: RoundPhase = 'menu';
  started = false;
  paused = false;
  modal: 'none' | 'buy' = 'none';
  pointerLocked = false;
  now = 0;
  tSite: SiteId = 'A';
  bombState: BombState = 'none';
  bombPos: Vec2 = { x: 0, z: 0 };
  bombSite: SiteId | null = null;
  ctDefuserId: number | null = null;
  bombChaserId: number | null = null;

  readonly world: World;
  readonly audio = new AudioEngine();

  // ---- UI / config ---------------------------------------------------------
  config: MatchConfig = { team: 'CT', firstRoundPistol: true, primaryPref: 'default', sidearmPref: 'default' };
  humanId = 0;
  controlledId = 0;
  scoreT = 0;
  scoreCT = 0;
  targetScore = MATCH_TARGET;
  roundNumber = 0;
  isPistolRound = true;
  freezeTimer = 0;
  roundTimer = 0;
  bombTimer = BOMB_TIME;
  roundEndTimer = 0;
  roundWinner: Team | null = null;
  roundReason = '';
  roundDetail = '';
  matchWinner: Team | null = null;
  lastRound: RoundResult = { winner: null, reason: '', detail: '', scoreT: 0, scoreCT: 0, roundNumber: 0, matchWinner: null };

  // ---- private -------------------------------------------------------------
  private readonly container: HTMLElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly canvas: HTMLCanvasElement;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly viewModel: ViewModel;
  private readonly effects: Effects;
  private readonly c4: C4Model;
  private readonly models: (ActorModel | null)[] = [];
  private modelTeam: Team | null = null;

  private readonly keys = new Set<string>();
  private mouseDown = false;
  private firePressed = false;

  private readonly listeners = new Set<() => void>();
  private snapshot: HudSnapshot;
  private seq = 0;
  private lastPublish = -999;

  private killfeed: KillFeedEntry[] = [];
  private nextKillId = 1;
  private announcement: Announcement | null = null;
  private nextAnnounceId = 1;
  private hitMarker: HitMarker = null;
  private hitMarkerUntil = 0;
  private hitMarkerSeq = 0;

  private bombCarrierId: number | null = null;
  private bombDroppedAt = 0;
  private scoped = false;
  private scopeAmount = 0;
  private spectatingId: number | null = null;
  private deadTakeoverTimer = 0;
  private resumePending = false;
  private spottedTimer = 0;
  private actionSoundTimer = 0;
  private bombBeepTimer = 0;
  private explosionFlashUntil = 0;
  private damageFlashUntil = 0;
  private shake = 0;

  private raf = 0;
  private readonly clock = new THREE.Clock();
  private destroyed = false;
  private lowFx = false;
  private autoPlay = false;
  private noRender = false;
  private resizeObserver: ResizeObserver | null = null;

  constructor(container: HTMLElement) {
    this.container = container;
    const width = Math.max(2, container.clientWidth || window.innerWidth);
    const height = Math.max(2, container.clientHeight || window.innerHeight);

    const params = new URLSearchParams(window.location.search);
    const fxParam = params.get('fx');
    this.autoPlay = params.get('autoplay') === '1';
    this.noRender = params.get('norender') === '1';
    const softwareGL = fxParam === 'low' ? true : fxParam === 'high' ? false : detectSoftwareRenderer();
    this.lowFx = softwareGL;
    document.documentElement.classList.toggle('low-fx', softwareGL);
    const renderer = new THREE.WebGLRenderer({
      antialias: !softwareGL, alpha: true, powerPreference: softwareGL ? 'default' : 'high-performance',
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(softwareGL ? Math.min(window.devicePixelRatio || 1, 0.68) : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.autoClear = false;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.domElement.className = 'game-canvas-el';
    container.appendChild(renderer.domElement);
    this.renderer = renderer;
    this.canvas = renderer.domElement;

    this.camera = new THREE.PerspectiveCamera(BASE_FOV, width / height, 0.05, 420);
    this.camera.rotation.order = 'YXZ';
    this.world = new World(this.scene);
    this.effects = new Effects(this.scene);
    this.viewModel = new ViewModel(width / height);
    this.viewModel.setWeapon('ak47');
    this.c4 = createC4Model();
    this.c4.group.visible = false;
    this.scene.add(this.c4.group);

    for (let i = 0; i < 5; i++) this.actors.push(makeEmptyActor(i, 'CT'));
    for (let i = 0; i < 5; i++) this.actors.push(makeEmptyActor(5 + i, 'T'));
    this.assignRoster();

    this.bindEvents();
    this.updateCamera(0);
    this.snapshot = this.buildSnapshot();
    (window as unknown as { __DUST2_ENGINE__?: GameEngine }).__DUST2_ENGINE__ = this;
    this.raf = requestAnimationFrame(this.frame);
  }

  // =========================================================================
  // Public React-facing API
  // =========================================================================
  /** Test hook: advance the simulation without waiting for wall-clock frames. */
  debugSimulate(seconds: number, dt = 1 / 60): void {
    const n = Math.min(240000, Math.max(1, Math.round(seconds / dt)));
    for (let i = 0; i < n; i++) this.step(dt);
    this.updateCamera(0);
    this.publish(true);
  }

  debugInfo(): Record<string, unknown> {
    const info = this.renderer.info;
    return {
      lowFx: this.lowFx,
      pixelRatio: this.renderer.getPixelRatio(),
      canvasW: this.canvas.width,
      canvasH: this.canvas.height,
      calls: info.render.calls,
      triangles: info.render.triangles,
      points: info.render.points,
      lines: info.render.lines,
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      programs: info.programs ? info.programs.length : 0,
      phase: this.phase,
    };
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };

  getSnapshot = (): HudSnapshot => this.snapshot;

  getConfig = (): MatchConfig => ({ ...this.config });

  startMatch(config: MatchConfig): void {
    if (this.destroyed) return;
    this.audio.init();
    this.config = { ...config };
    this.scoreT = 0;
    this.scoreCT = 0;
    this.targetScore = MATCH_TARGET;
    this.roundNumber = 0;
    this.matchWinner = null;
    this.killfeed = [];
    this.hitMarker = null;
    this.hitMarkerUntil = 0;
    this.announcement = null;
    this.lastRound = { winner: null, reason: '', detail: '', scoreT: 0, scoreCT: 0, roundNumber: 0, matchWinner: null };
    for (const a of this.actors) {
      a.kills = 0; a.deaths = 0; a.headshots = 0; a.damageDealt = 0;
    }
    this.assignRoster();
    this.ensureModels();
    this.started = true;
    this.modal = 'none';
    this.paused = true;
    this.resumePending = true;
    this.scoped = false;
    this.scopeAmount = 0;
    this.spectatingId = null;
    this.deadTakeoverTimer = 0;
    this.keys.clear();
    this.mouseDown = false;
    this.firePressed = false;
    this.camera.fov = BASE_FOV;
    this.camera.updateProjectionMatrix();
    this.startRound();
    this.lockPointer();
    this.publish(true);
  }

  resume(): void {
    if (!this.started || this.modal !== 'none') return;
    this.audio.init();
    if (this.pointerLocked) {
      this.paused = false;
      this.resumePending = false;
      this.publish(true);
      return;
    }
    this.paused = true;
    this.resumePending = true;
    this.lockPointer();
    this.publish(true);
  }

  returnToMenu(): void {
    this.started = false;
    this.phase = 'menu';
    this.paused = false;
    this.modal = 'none';
    this.resumePending = false;
    this.spectatingId = null;
    this.scoped = false;
    this.scopeAmount = 0;
    this.killfeed = [];
    this.announcement = null;
    this.hitMarker = null;
    this.keys.clear();
    this.mouseDown = false;
    this.effects.clear();
    for (const m of this.models) if (m) m.root.visible = false;
    if (this.pointerLocked) document.exitPointerLock();
    this.publish(true);
  }

  applyBuy(primary: PrimaryPref, sidearm: SidearmPref): void {
    if (this.isPistolRound) return;
    this.config.primaryPref = primary;
    this.config.sidearmPref = sidearm;
    if (this.phase === 'freeze') {
      const ctrl = this.controlledActor();
      if (ctrl && ctrl.alive) {
        const team = ctrl.team;
        const primaryId: WeaponId = primary === 'awp' ? 'awp' : defaultPrimaryFor(team);
        const secondaryId: WeaponId = sidearm === 'deagle' ? 'deagle' : defaultSidearmFor(team);
        ctrl.loadout = {
          primary: makeWeaponState(primaryId),
          secondary: makeWeaponState(secondaryId),
          melee: ctrl.loadout.melee ?? makeWeaponState('knife'),
        };
        ctrl.currentSlot = 'primary';
        ctrl.switchTimer = SWITCH_TIME;
        ctrl.reloadTimer = 0;
        ctrl.reloadTotal = 0;
        this.scoped = false;
      }
    }
    this.publish(true);
  }

  openBuyMenu(): void {
    if (!this.started || this.phase !== 'freeze' || this.modal !== 'none') return;
    const ctrl = this.controlledActor();
    if (!ctrl || !ctrl.alive) return;
    if (!this.pointerLocked || this.paused) return;
    if (this.isPistolRound) {
      this.announce('手枪局', 'warn', '本回合固定使用默认手枪，无法调整装备', 2.4);
      return;
    }
    this.modal = 'buy';
    this.paused = true;
    this.resumePending = false;
    this.mouseDown = false;
    this.firePressed = false;
    this.keys.clear();
    this.audio.buyOpen();
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
    this.publish(true);
  }

  closeBuyAndResume(): void {
    if (this.modal !== 'buy') return;
    this.modal = 'none';
    this.audio.choose();
    this.paused = true;
    this.resumePending = true;
    this.lockPointer();
    this.publish(true);
  }

  cycleSpectate(): void {
    const ctrl = this.controlledActor();
    if (!this.started || !ctrl || ctrl.alive) return;
    if (this.phase !== 'live' && this.phase !== 'planted') return;
    const cands = this.getSpectateCandidates();
    if (cands.length === 0) return;
    const cur = cands.findIndex((a) => a.id === this.spectatingId);
    const next = cands[(cur + 1 + cands.length) % cands.length];
    this.spectatingId = next.id;
    this.deadTakeoverTimer = 2.8;
    this.audio.choose();
    this.publish(true);
  }

  takeoverSpectated(): void {
    const ctrl = this.controlledActor();
    if (!this.started || !ctrl || ctrl.alive) return;
    const cands = this.getSpectateCandidates();
    if (cands.length === 0) return;
    let target = this.spectatingId !== null ? this.getActor(this.spectatingId) : null;
    if (!target || !target.alive) {
      target = cands[0];
      this.spectatingId = target.id;
    }
    this.takeoverActor(target.id);
  }

  // =========================================================================
  // Roster / models
  // =========================================================================
  private assignRoster(): void {
    this.humanId = this.config.team === 'CT' ? 0 : 5;
    for (const team of ['CT', 'T'] as Team[]) {
      const list = this.actors.filter((a) => a.team === team).sort((a, b) => a.id - b.id);
      list.forEach((a, idxInTeam) => {
        if (a.id === this.humanId) {
          a.isHumanSlot = true;
          a.name = '指挥官';
        } else {
          a.isHumanSlot = false;
          const nameIdx = this.config.team === team ? idxInTeam - 1 : idxInTeam;
          const names = team === 'CT' ? CT_BOT_NAMES : T_BOT_NAMES;
          a.name = names[Math.max(0, Math.min(names.length - 1, nameIdx))];
        }
      });
    }
  }

  private botIndexOf(actor: Actor): number {
    const others = this.actors.filter((a) => a.team === actor.team && !a.isHumanSlot).sort((a, b) => a.id - b.id);
    return Math.max(0, others.indexOf(actor));
  }

  private displayName(actor: Actor): string {
    return actor.isHumanSlot ? '你' : actor.name;
  }

  private ensureModels(): void {
    if (this.modelTeam === this.config.team && this.models.length === 10) return;
    for (const m of this.models) {
      if (m) this.scene.remove(m.root);
    }
    this.models.length = 0;
    for (const a of this.actors) {
      const model = new ActorModel(a.team, a.name);
      model.root.visible = false;
      this.scene.add(model.root);
      this.models[a.id] = model;
    }
    this.modelTeam = this.config.team;
  }

  // =========================================================================
  // Pointer lock / pause
  // =========================================================================
  private lockPointer(): void {
    try {
      const c = this.canvas;
      const maybe = c.requestPointerLock() as unknown as Promise<void> | undefined;
      if (maybe && typeof maybe.catch === 'function') {
        maybe.catch(() => this.onPointerLockError());
      }
    } catch {
      this.onPointerLockError();
    }
  }

  private onPointerLockChange = (): void => {
    const locked = document.pointerLockElement === this.canvas;
    this.pointerLocked = locked;
    this.mouseDown = false;
    this.firePressed = false;
    this.keys.clear();
    if (locked) {
      if (this.modal === 'none' && this.phase !== 'menu' && this.phase !== 'matchEnd') this.paused = false;
      this.resumePending = false;
    } else {
      if (this.started && this.modal === 'none' && this.phase !== 'menu' && this.phase !== 'matchEnd') {
        this.paused = true;
        this.resumePending = false;
      }
    }
    // make sure a running match can never continue with a stale pause flag
    if (this.phase === 'menu') this.paused = false;
    this.publish(true);
  };

  private onPointerLockError = (): void => {
    this.pointerLocked = false;
    this.resumePending = false;
    if (this.started && this.phase !== 'menu' && this.phase !== 'matchEnd' && this.modal === 'none') {
      this.paused = true;
    }
    this.publish(true);
  };

  private pauseMenuNow(): boolean {
    return this.started && this.phase !== 'menu' && this.phase !== 'matchEnd' && this.modal === 'none'
      && !this.pointerLocked && !this.resumePending;
  }

  // =========================================================================
  // Event bindings
  // =========================================================================
  private bindEvents(): void {
    document.addEventListener('pointerlockchange', this.onPointerLockChange);
    document.addEventListener('pointerlockerror', this.onPointerLockError);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    window.addEventListener('resize', this.onWindowResize);
    document.addEventListener('mousedown', this.onMouseDown);
    document.addEventListener('mouseup', this.onMouseUp);
    document.addEventListener('mousemove', this.onMouseMove);
    document.addEventListener('contextmenu', this.onContextMenu);
    window.addEventListener('wheel', this.onWheel, { passive: false });
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.container);
    }
  }

  private unbindEvents(): void {
    document.removeEventListener('pointerlockchange', this.onPointerLockChange);
    document.removeEventListener('pointerlockerror', this.onPointerLockError);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
    window.removeEventListener('resize', this.onWindowResize);
    document.removeEventListener('mousedown', this.onMouseDown);
    document.removeEventListener('mouseup', this.onMouseUp);
    document.removeEventListener('mousemove', this.onMouseMove);
    document.removeEventListener('contextmenu', this.onContextMenu);
    window.removeEventListener('wheel', this.onWheel);
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
  }

  private onBlur = (): void => {
    this.keys.clear();
    this.mouseDown = false;
    this.firePressed = false;
  };

  private onWindowResize = (): void => this.resize();

  private resize(): void {
    const w = Math.max(2, this.container.clientWidth || window.innerWidth);
    const h = Math.max(2, this.container.clientHeight || window.innerHeight);
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.viewModel.resize(w / h);
  }

  private onContextMenu = (e: MouseEvent): void => {
    e.preventDefault();
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    if (!this.started || this.modal !== 'none' || !this.pointerLocked || this.paused) return;
    if (this.phase === 'menu' || this.phase === 'matchEnd') return;
    const code = e.code;
    const ctrl = this.controlledActor();
    const deadSpectating = !!ctrl && !ctrl.alive && (this.phase === 'live' || this.phase === 'planted');
    if (deadSpectating) {
      if (code === 'Space') {
        e.preventDefault();
        if (!e.repeat) this.cycleSpectate();
      } else if (code === 'KeyE') {
        e.preventDefault();
        if (!e.repeat) this.takeoverSpectated();
      }
      return;
    }
    if (code === 'Space' || code === 'Tab' || code === 'ArrowUp' || code === 'ArrowDown') e.preventDefault();
    this.keys.add(code);
    if (e.repeat) return;
    if (code === 'KeyB') {
      this.openBuyMenu();
      return;
    }
    if (code === 'KeyR') {
      if (ctrl && ctrl.alive) this.startReload(ctrl);
      return;
    }
    if (code === 'Digit1' || code === 'Digit2' || code === 'Digit3') {
      if (ctrl && ctrl.alive) {
        const slot = SLOT_ORDER[Number(code.slice(-1)) - 1];
        this.trySwitchSlot(ctrl, slot);
      }
      return;
    }
    if (code === 'KeyM') {
      this.audio.setMuted(!this.audio.isMuted());
      this.announce(this.audio.isMuted() ? '音效已静音' : '音效已开启', 'info', '', 1.4);
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private onMouseDown = (e: MouseEvent): void => {
    if (!this.started || !this.pointerLocked || this.modal !== 'none' || this.paused) return;
    if (e.button === 0) {
      this.mouseDown = true;
      this.firePressed = true;
    } else if (e.button === 2) {
      e.preventDefault();
      this.toggleScope();
    }
  };

  private onMouseUp = (e: MouseEvent): void => {
    if (e.button === 0) this.mouseDown = false;
  };

  private onMouseMove = (e: MouseEvent): void => {
    if (!this.started || !this.pointerLocked || this.modal !== 'none' || this.paused) return;
    if (this.phase !== 'freeze' && this.phase !== 'live' && this.phase !== 'planted') return;
    const ctrl = this.controlledActor();
    if (!ctrl || !ctrl.alive) return;
    const mx = clamp(e.movementX || 0, -220, 220);
    const my = clamp(e.movementY || 0, -220, 220);
    const zoomScale = this.scoped ? clamp(this.camera.fov / BASE_FOV, 0.28, 1) : 1;
    const sens = MOUSE_SENS * zoomScale;
    ctrl.yaw -= mx * sens;
    ctrl.pitch = clamp(ctrl.pitch - my * sens, -1.45, 1.45);
    this.viewModel.addSway(mx, my);
  };

  private onWheel = (e: WheelEvent): void => {
    if (!this.started || !this.pointerLocked || this.modal !== 'none' || this.paused) return;
    if (this.phase !== 'freeze' && this.phase !== 'live' && this.phase !== 'planted') return;
    const ctrl = this.controlledActor();
    if (!ctrl || !ctrl.alive) return;
    e.preventDefault();
    if (Math.abs(e.deltaY) < 1) return;
    const dir = e.deltaY > 0 ? 1 : -1;
    const idx = SLOT_ORDER.indexOf(ctrl.currentSlot);
    for (let step = 1; step <= 3; step++) {
      const slot = SLOT_ORDER[(idx + dir * step + 3 * 2) % 3];
      if (ctrl.loadout[slot]) {
        this.trySwitchSlot(ctrl, slot);
        break;
      }
    }
  };

  // =========================================================================
  // Weapons / actions helpers
  // =========================================================================
  getActor(id: number | null | undefined): Actor | null {
    if (id === null || id === undefined) return null;
    return this.actors[id] ?? null;
  }

  private controlledActor(): Actor {
    return this.actors[this.controlledId] ?? this.actors[0];
  }

  private currentWeaponState(actor: Actor): WeaponState | null {
    return actor.loadout[actor.currentSlot] ?? null;
  }

  private currentWeaponDef(actor: Actor): WeaponDef | null {
    const ws = this.currentWeaponState(actor);
    return ws ? WEAPONS[ws.id] : null;
  }

  private currentWeaponId(actor: Actor): WeaponId {
    return this.currentWeaponState(actor)?.id ?? 'knife';
  }

  private toggleScope(): void {
    const ctrl = this.controlledActor();
    if (!ctrl || !ctrl.alive) return;
    if (this.phase !== 'freeze' && this.phase !== 'live' && this.phase !== 'planted') return;
    if (ctrl.action !== 'none' || ctrl.reloadTimer > 0 || ctrl.switchTimer > 0) return;
    const def = this.currentWeaponDef(ctrl);
    if (!def?.scope) return;
    this.scoped = !this.scoped;
    this.audio.scope(this.scoped);
  }

  private trySwitchSlot(actor: Actor, slot: WeaponSlot): void {
    if (!actor.alive || slot === actor.currentSlot) return;
    const target = actor.loadout[slot];
    if (!target) return;
    if (actor.action !== 'none') return;
    if (actor.controlled && !(this.phase === 'freeze' || this.phase === 'live' || this.phase === 'planted')) return;
    actor.currentSlot = slot;
    actor.reloadTimer = 0;
    actor.reloadTotal = 0;
    actor.switchTimer = SWITCH_TIME;
    if (actor.controlled) {
      this.scoped = false;
      this.audio.weaponSwitch();
    }
  }

  startReload(actor: Actor): void {
    if (!actor.alive) return;
    const def = this.currentWeaponDef(actor);
    const ws = this.currentWeaponState(actor);
    if (!def || !ws || def.melee) return;
    if (actor.controlled && !(this.phase === 'live' || this.phase === 'planted')) return;
    if (actor.reloadTimer > 0 || ws.ammo >= def.magazine || ws.reserve <= 0) return;
    actor.reloadTimer = def.reloadTime;
    actor.reloadTotal = def.reloadTime;
    if (actor.controlled) {
      this.scoped = false;
      this.audio.reload(def.id);
    }
  }

  private getSpreadDeg(actor: Actor, def: WeaponDef): number {
    const mv = clamp(actor.moveSpeed / (BASE_SPEED * Math.max(0.6, def.speedMult)), 0, 1);
    if (def.scope && actor.controlled && this.scoped) {
      const sm = clamp(actor.moveSpeed / 2.4, 0, 1);
      return def.scope.scopedSpread + def.scope.scopedMoveSpread * sm + actor.bloom * 0.08
        + (actor.onGround ? 0 : 2.2);
    }
    return def.baseSpread + actor.bloom + def.moveSpread * mv + (actor.onGround ? 0 : def.moveSpread * 0.85);
  }

  private spreadDirection(yaw: number, pitch: number, spreadDeg: number): [number, number, number] {
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const sy = Math.sin(yaw);
    const cy = Math.cos(yaw);
    const fx = -sy * cp;
    const fy = sp;
    const fz = -cy * cp;
    const rx = cy;
    const rz = -sy;
    const ux = sy * sp;
    const uy = cp;
    const uz = cy * sp;
    const rad = Math.tan(deg2rad(Math.max(0, spreadDeg))) * Math.sqrt(Math.random());
    const th = Math.random() * Math.PI * 2;
    const ox = Math.cos(th) * rad;
    const oy = Math.sin(th) * rad;
    let dx = fx + rx * ox + ux * oy;
    let dy = fy + uy * oy;
    let dz = fz + rz * ox + uz * oy;
    const len = Math.hypot(dx, dy, dz) || 1;
    dx /= len; dy /= len; dz /= len;
    return [dx, dy, dz];
  }

  private traceShot(shooter: Actor, ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxDist: number): ShotResult {
    const cols = this.world.colliders;
    const wh = raycastWorld(ox, oy, oz, dx, dy, dz, cols, maxDist);
    let bestT = wh ? wh.t : maxDist;
    let bestActor: Actor | null = null;
    let bestHit: ActorHit | null = null;
    for (const a of this.actors) {
      if (!a.alive || a.id === shooter.id || a.team === shooter.team) continue;
      // broad-phase distance rejection
      const cx = a.x - ox;
      const cz = a.z - oz;
      const along = cx * dx + cz * dz;
      if (along < -2 || along > bestT + 2) continue;
      if (Math.hypot(cx, cz) > bestT + 2.2) continue;
      const h = raycastActor(a, ox, oy, oz, dx, dy, dz, bestT);
      if (h && (!bestHit || h.t < bestHit.t)) {
        bestHit = h;
        bestActor = a;
      }
    }
    if (bestActor && bestHit) {
      if (bestHit.t < bestT) {
        return { end: [bestHit.x, bestHit.y, bestHit.z], actor: bestActor, zone: bestHit.zone, t: bestHit.t };
      }
    }
    if (wh) return { end: [wh.x, wh.y, wh.z], actor: null, zone: null, t: wh.t };
    return { end: [ox + dx * maxDist, oy + dy * maxDist, oz + dz * maxDist], actor: null, zone: null, t: maxDist };
  }

  private fireHumanWeapon(actor: Actor, ws: WeaponState, def: WeaponDef): void {
    ws.ammo = Math.max(0, ws.ammo - 1);
    actor.fireCooldown = def.fireInterval;
    actor.lastShotAt = this.now;
    const yaw = actor.yaw + actor.recoilYaw;
    const pitch = clamp(actor.pitch + actor.recoilPitch, -1.5, 1.5);
    const spread = this.getSpreadDeg(actor, def);
    const [dx, dy, dz] = this.spreadDirection(yaw, pitch, spread);
    const ox = actor.x;
    const oy = actor.y + EYE_HEIGHT;
    const oz = actor.z;
    const res = this.traceShot(actor, ox, oy, oz, dx, dy, dz, def.range);

    // tracer starts at the muzzle-ish point in front of the camera
    const fwdX = -Math.sin(yaw) * Math.cos(pitch);
    const fwdZ = -Math.cos(yaw) * Math.cos(pitch);
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const sx = ox + fwdX * 0.85 + rightX * 0.17;
    const sy = oy + Math.sin(pitch) * 0.85 - 0.11;
    const sz = oz + fwdZ * 0.85 + rightZ * 0.17;
    const sniper = def.kind === 'sniper';
    this.effects.tracer(sx, sy, sz, res.end[0], res.end[1], res.end[2], sniper ? 0x9fe4ff : 0xffd27a, this.now, sniper ? 0.14 : 0.08);

    this.audio.gunshot(def.id, sniper ? 0.86 : 0.64, 0, 0);
    this.viewModel.onFire();

    if (res.actor && res.zone) {
      this.applyDamage(res.actor, actor, def, res.zone, undefined, res.end[0], res.end[1], res.end[2]);
    } else if (!res.actor) {
      this.effects.impact(res.end[0], res.end[1], res.end[2], this.now, 0xe5c17a, 0.085, 0.16);
    }

    const recScale = def.scope && this.scoped ? 0.78 : 1;
    actor.recoilPitch += def.recoilPitch * recScale;
    actor.recoilYaw += (Math.random() * 2 - 1) * def.recoilYaw;
    actor.bloom = Math.min(def.maxBloom, actor.bloom + def.bloomPerShot);
    if (actor.controlled) this.scoped = this.scoped && !!def.scope && (ws.ammo > 0 || ws.reserve > 0);
  }

  private fireKnife(actor: Actor, def: WeaponDef): void {
    actor.fireCooldown = def.fireInterval;
    actor.lastShotAt = this.now;
    const yaw = actor.yaw + actor.recoilYaw;
    const pitch = clamp(actor.pitch + actor.recoilPitch, -1.5, 1.5);
    const [dx, dy, dz] = this.spreadDirection(yaw, pitch, 0);
    const ox = actor.x;
    const oy = actor.y + EYE_HEIGHT;
    const oz = actor.z;
    const res = this.traceShot(actor, ox, oy, oz, dx, dy, dz, def.range);
    this.audio.gunshot('knife', 0.75, 0, 0);
    this.viewModel.onFire();
    if (res.actor && res.zone && res.t <= def.range) {
      this.applyDamage(res.actor, actor, def, res.zone, undefined, res.end[0], res.end[1], res.end[2]);
    }
    actor.recoilPitch += def.recoilPitch;
    actor.recoilYaw += (Math.random() * 2 - 1) * def.recoilYaw;
  }

  /** Bot trigger pull. Returns true when a shot actually left the barrel. */
  botShoot(actor: Actor): boolean {
    if (!actor.alive) return false;
    const ai = actor.ai;
    if (!ai) return false;
    const ws = this.currentWeaponState(actor);
    if (!ws) return false;
    const def = WEAPONS[ws.id];
    if (actor.fireCooldown > 0 || actor.reloadTimer > 0 || actor.switchTimer > 0) return false;
    if (!def.melee && ws.ammo <= 0) return false;

    const eye = botEye(actor);
    const fx = -Math.sin(actor.yaw);
    const fz = -Math.cos(actor.yaw);
    const rx = Math.cos(actor.yaw);
    const rz = -Math.sin(actor.yaw);

    if (def.melee) {
      actor.fireCooldown = def.fireInterval;
      actor.lastShotAt = this.now;
      const res = this.traceShot(actor, eye[0], eye[1], eye[2], fx, 0, fz, def.range);
      const snd = this.spatialAudio(actor.x, actor.z);
      this.audio.knifeSwing(snd.volume, snd.pan);
      if (res.actor && res.zone) this.applyDamage(res.actor, actor, def, res.zone, undefined, res.end[0], res.end[1], res.end[2]);
      return true;
    }

    ws.ammo = Math.max(0, ws.ammo - 1);
    actor.fireCooldown = def.fireInterval * (0.98 + Math.random() * 0.06);
    actor.lastShotAt = this.now;

    const target = this.getActor(ai.targetId);
    let dx: number;
    let dy: number;
    let dz: number;
    if (target && target.alive) {
      const dist = Math.hypot(target.x - eye[0], target.y + 1.3 - eye[1], target.z - eye[2]);
      const movingPenalty = (actor.moveSpeed > 1.0 ? 1.16 : 1) * (target.moveSpeed > 1.5 ? 1.12 : 1);
      const teamAim = actor.team === 'CT' ? 0.93 : 1.0;
      const amp = Math.tan(deg2rad(def.bot.aimSigma * teamAim)) * Math.max(2, dist) * movingPenalty;
      const aimY = target.y + (Math.random() < def.bot.headChance ? 1.69 : 1.27 + Math.random() * 0.2);
      // For AWP bots pause almost all spread if they are standing still
      const tx = target.x + randn() * amp;
      const ty = aimY + randn() * amp * 0.6;
      const tz = target.z + randn() * amp;
      dx = tx - eye[0];
      dy = ty - eye[1];
      dz = tz - eye[2];
    } else {
      dx = fx;
      dy = 0;
      dz = fz;
    }
    const len = Math.hypot(dx, dy, dz) || 1;
    dx /= len; dy /= len; dz /= len;
    const res = this.traceShot(actor, eye[0], eye[1], eye[2], dx, dy, dz, def.range);
    const sx = eye[0] + fx * 0.42 + rx * 0.12;
    const sy = eye[1] - 0.12;
    const sz = eye[2] + fz * 0.42 + rz * 0.12;
    this.effects.tracer(sx, sy, sz, res.end[0], res.end[1], res.end[2], def.kind === 'sniper' ? 0x9fe4ff : 0xffb347, this.now, 0.075);
    const snd = this.spatialAudio(actor.x, actor.z);
    this.audio.gunshot(def.id, snd.volume * 0.8, snd.pan, 0.012);
    this.models[actor.id]?.setRecoil(1);
    if (res.actor && res.zone) {
      this.applyDamage(res.actor, actor, def, res.zone, undefined, res.end[0], res.end[1], res.end[2]);
    } else if (!res.actor) {
      this.effects.impact(res.end[0], res.end[1], res.end[2], this.now, 0xe5c17a, 0.08, 0.15);
    }
    return true;
  }

  private spatialAudio(sx: number, sz: number): { volume: number; pan: number } {
    const ctrl = this.controlledActor();
    let lx = ctrl?.x ?? 0;
    let lz = ctrl?.z ?? 0;
    let lyaw = ctrl?.yaw ?? 0;
    if (this.spectatingId !== null) {
      const s = this.getActor(this.spectatingId);
      if (s && s.alive) { lx = s.x; lz = s.z; lyaw = s.yaw; }
    }
    const dx = sx - lx;
    const dz = sz - lz;
    const d = Math.hypot(dx, dz);
    const rightX = Math.cos(lyaw);
    const rightZ = -Math.sin(lyaw);
    const pan = clamp(((dx * rightX + dz * rightZ) / Math.max(5, d)) * 0.85, -0.85, 0.85);
    const volume = clamp(1.05 / (1 + d * 0.085), 0.06, 1);
    return { volume, pan };
  }

  private applyDamage(
    target: Actor, attacker: Actor | null, def: WeaponDef, zone: HitZone, baseRaw: number | undefined,
    hx: number, hy: number, hz: number,
  ): void {
    if (!target.alive) return;
    const res = computeDamage(def, zone, target.armor, baseRaw);
    target.armor = Math.max(0, target.armor - res.armorDamage);
    target.health = Math.max(0, target.health - res.healthDamage);
    target.hitFlash = 1;
    target.lastAttackerId = attacker ? attacker.id : null;
    target.lastAttackedAt = this.now;
    if (attacker) attacker.damageDealt += res.healthDamage;
    if (target.ai && attacker) {
      target.ai.alertedAt = this.now;
      target.ai.alertedYaw = Math.atan2(-(attacker.x - target.x), -(attacker.z - target.z));
    }
    const killed = target.health <= 0;
    if (attacker && attacker.controlled) {
      this.setHitMarker(zone, killed);
    }
    if (target.controlled) this.damageFlashUntil = this.now + 0.38;
    this.effects.impact(hx, hy, hz, this.now, killed ? 0xff4a36 : 0xffb060, 0.12, 0.18);
    if (killed) this.killActor(target, attacker, def, zone);
  }

  private setHitMarker(zone: HitZone, kill: boolean): void {
    this.hitMarkerSeq++;
    this.hitMarker = { id: this.hitMarkerSeq, headshot: zone === 'head', kill, zone };
    this.hitMarkerUntil = this.now + 0.34;
    this.audio.hit(zone === 'head');
    if (kill) this.audio.killConfirm();
  }

  // =========================================================================
  // Death, C4 and spectating
  // =========================================================================
  private killActor(victim: Actor, killer: Actor | null, def: WeaponDef, zone: HitZone): void {
    if (!victim.alive) return;
    victim.alive = false;
    victim.health = 0;
    victim.deaths++;
    victim.deathTime = 0;
    victim.reloadTimer = 0;
    victim.reloadTotal = 0;
    victim.switchTimer = 0;
    victim.spottedUntil = 0;
    victim.revealedUntil = 0;
    victim.action = 'none';
    victim.actionProgress = 0;
    victim.actionByBot = false;
    if (killer) {
      killer.kills++;
      if (zone === 'head') killer.headshots++;
    }
    const kTeam: Team = killer ? killer.team : (victim.team === 'T' ? 'CT' : 'T');
    const entry: KillFeedEntry = {
      id: this.nextKillId++,
      killerName: killer ? this.displayName(killer) : '环境',
      killerTeam: kTeam,
      victimName: this.displayName(victim),
      victimTeam: victim.team,
      weaponName: def.shortName,
      headshot: zone === 'head',
      createdAt: this.now,
      expiresAt: this.now + KILLFEED_TTL,
    };
    this.killfeed.push(entry);
    if (this.killfeed.length > 6) this.killfeed.shift();

    const hadBomb = victim.hasBomb;
    const wasControlled = victim.controlled;
    const wasSpectated = this.spectatingId === victim.id;
    if (hadBomb) {
      victim.hasBomb = false;
      this.dropBomb(victim.x, victim.z);
    }
    if (wasControlled) {
      this.onControlledDeath(victim);
    } else if (wasSpectated) {
      this.reassignSpectateAfterDeath();
    }
    // Counter-Terrorist defuser died: hand the defuse to the next closest bot.
    if (victim.team === 'CT' && this.phase === 'planted' && this.ctDefuserId === victim.id) {
      planBombPlanted(this);
    }
    if (victim.team === 'T' && this.bombState === 'dropped' && this.bombChaserId === victim.id) {
      planBombDropped(this);
    }
    this.publish(true);
  }

  private getSpectateCandidates(): Actor[] {
    const ctrl = this.controlledActor();
    if (!ctrl) return [];
    return this.actors
      .filter((a) => a.team === ctrl.team && a.alive && !a.controlled && a.id !== ctrl.id)
      .sort((a, b) => a.id - b.id);
  }

  private onControlledDeath(victim: Actor): void {
    this.scoped = false;
    this.mouseDown = false;
    this.firePressed = false;
    this.keys.clear();
    const cands = this.getSpectateCandidates();
    this.spectatingId = cands.length ? cands[0].id : null;
    this.deadTakeoverTimer = cands.length ? 2.8 : 0;
    if (!victim.isHumanSlot && victim.ai) {
      victim.ai.targetId = null;
    }
  }

  private reassignSpectateAfterDeath(): void {
    const cands = this.getSpectateCandidates();
    if (cands.length === 0) {
      this.spectatingId = null;
      this.deadTakeoverTimer = 0;
      return;
    }
    this.spectatingId = cands[0].id;
    this.deadTakeoverTimer = 1.8;
  }

  private takeoverActor(id: number): void {
    const old = this.controlledActor();
    const target = this.getActor(id);
    if (!target || !target.alive || !old || target.team !== old.team) return;
    if (target.controlled) return;
    old.controlled = false;
    target.controlled = true;
    this.controlledId = target.id;
    this.spectatingId = null;
    this.deadTakeoverTimer = 0;
    this.scoped = false;
    this.mouseDown = false;
    this.firePressed = false;
    this.keys.clear();
    target.switchTimer = Math.max(target.switchTimer, 0.25);
    target.recoilPitch = 0;
    target.recoilYaw = 0;
    target.fireCooldown = Math.max(target.fireCooldown, 0.12);
    // NOTE: an in-progress bot plant/defuse is preserved (actionByBot = true)
    // so taking over a defusing teammate does not throw away the defuse.
    if (target.ai) target.ai.targetId = null;
    this.announce(`已接管 ${target.name}`, 'info', `生命 ${Math.ceil(target.health)} · 护甲 ${Math.ceil(target.armor)}`, 2.2);
    this.publish(true);
  }

  private dropBomb(x: number, z: number): void {
    this.bombState = 'dropped';
    this.bombPos = { x, z };
    this.bombCarrierId = null;
    this.bombDroppedAt = this.now;
    for (const a of this.actors) a.hasBomb = false;
    planBombDropped(this);
    this.announce('C4 掉落', 'warn', '进攻方必须重新拾取', 2.6);
  }

  private pickupBomb(actor: Actor): void {
    if (this.bombState !== 'dropped' || !actor.alive || actor.team !== 'T') return;
    for (const a of this.actors) a.hasBomb = false;
    actor.hasBomb = true;
    this.bombState = 'carried';
    this.bombCarrierId = actor.id;
    this.bombPos = { x: actor.x, z: actor.z };
    const isPlayer = actor.controlled;
    this.audio.choose();
    this.audio.c4Beep(false);
    this.announce(
      isPlayer ? '已拾取 C4' : `${this.displayName(actor)} 拾取了 C4`,
      isPlayer ? 'good' : 'warn',
      isPlayer ? '前往 A点 或 B点，按住 E 安放' : '',
      2.2,
    );
    planBombPickedUp(this, actor);
    this.publish(true);
  }

  // ---- bot-accessed actions ------------------------------------------------
  startBotPlant(actor: Actor): void {
    if (!actor.alive || !actor.hasBomb || this.phase !== 'live') return;
    if (!inBombsite(actor.x, actor.z)) return;
    actor.action = 'planting';
    actor.actionProgress = 0;
    actor.actionByBot = true;
    this.actionSoundTimer = 0;
    this.publish(true);
  }

  startBotDefuse(actor: Actor): void {
    if (!actor.alive || actor.team !== 'CT' || this.phase !== 'planted' || this.bombState !== 'planted') return;
    actor.action = 'defusing';
    actor.actionProgress = 0;
    actor.actionByBot = true;
    this.actionSoundTimer = 0;
    this.publish(true);
  }

  cancelBotAction(actor: Actor): void {
    if (actor.action === 'none') return;
    actor.action = 'none';
    actor.actionProgress = 0;
    actor.actionByBot = false;
  }

  inBombsite(x: number, z: number): SiteId | null {
    return inBombsite(x, z);
  }

  /** Collision-aware bot step. Returns whether a wall/crate blocked the slide. */
  botMove(actor: Actor, dirX: number, dirZ: number, distance: number): { moved: number; hit: boolean } {
    const l = Math.hypot(dirX, dirZ);
    if (l < 1e-6 || distance <= 0) return { moved: 0, hit: false };
    const dx = (dirX / l) * distance;
    const dz = (dirZ / l) * distance;
    const ox = actor.x;
    const oz = actor.z;
    const res = moveWithCollision(actor, dx, dz, this.world.colliders, ACTOR_RADIUS);
    const moved = Math.hypot(actor.x - ox, actor.z - oz);
    return { moved, hit: res.hitX || res.hitZ };
  }

  private completePlant(actor: Actor): void {
    const site: SiteId = inBombsite(actor.x, actor.z) ?? this.tSite;
    actor.hasBomb = false;
    actor.action = 'none';
    actor.actionProgress = 0;
    actor.actionByBot = false;
    this.bombState = 'planted';
    this.bombSite = site;
    this.bombPos = { x: actor.x, z: actor.z };
    this.bombCarrierId = null;
    this.bombTimer = BOMB_TIME;
    this.bombBeepTimer = 0.12;
    this.phase = 'planted';
    this.audio.c4Planted();
    planBombPlanted(this);
    this.announce('C4 已安放', 'bomb', `${site} 点 · 距离引爆 ${BOMB_TIME} 秒`, 3.2);
    this.publish(true);
  }

  private completeDefuse(actor: Actor): void {
    actor.action = 'none';
    actor.actionProgress = 0;
    actor.actionByBot = false;
    this.bombState = 'defused';
    this.audio.c4Defused();
    this.endRound('CT', 'defused');
  }

  private explodeBomb(): void {
    this.bombState = 'exploded';
    this.bombTimer = 0;
    this.effects.explosion(this.bombPos.x, 0.05, this.bombPos.z, this.now);
    this.audio.explosion();
    this.explosionFlashUntil = this.now + 1.35;
    const ctrl = this.controlledActor();
    const d = ctrl ? dist2D(ctrl.x, ctrl.z, this.bombPos.x, this.bombPos.z) : 99;
    this.shake = clamp(1.5 - d * 0.022, 0.28, 1.5);
    this.endRound('T', 'exploded');
  }

  // =========================================================================
  // Round flow
  // =========================================================================
  private startRound(): void {
    this.roundNumber++;
    this.isPistolRound = this.roundNumber === 1 && this.config.firstRoundPistol;
    this.phase = 'freeze';
    this.freezeTimer = FREEZE_TIME;
    this.roundTimer = ROUND_TIME;
    this.bombTimer = BOMB_TIME;
    this.roundEndTimer = 0;
    this.roundWinner = null;
    this.roundReason = '';
    this.roundDetail = '';
    this.matchWinner = null;
    this.hitMarker = null;
    this.hitMarkerUntil = 0;
    this.announcement = null;
    this.actionSoundTimer = 0;
    this.bombBeepTimer = 0;
    this.explosionFlashUntil = 0;
    this.damageFlashUntil = 0;
    this.shake = 0;
    this.scoped = false;
    this.scopeAmount = 0;
    this.spectatingId = null;
    this.deadTakeoverTimer = 0;
    this.spottedTimer = 0;
    this.mouseDown = false;
    this.firePressed = false;
    this.keys.clear();
    this.bombState = 'none';
    this.bombSite = null;
    this.bombCarrierId = null;
    this.bombDroppedAt = 0;
    this.ctDefuserId = null;
    this.bombChaserId = null;
    this.effects.clear();

    this.tSite = Math.random() < 0.5 ? 'A' : 'B';
    this.humanId = this.config.team === 'CT' ? 0 : 5;

    for (const actor of this.actors) {
      const teamIdx = actor.id % 5;
      const sp = SPAWN_CAVES[actor.team][teamIdx];
      actor.isHumanSlot = actor.id === this.humanId;
      const humanHere = actor.isHumanSlot && !this.autoPlay;
      actor.controlled = humanHere;
      actor.ai = humanHere ? null : newBotBrain(actor.id * 1.37 + 0.61);
      actor.alive = true;
      actor.health = 100;
      actor.armor = this.isPistolRound ? 0 : 100;
      actor.x = sp.x;
      actor.y = 0;
      actor.z = sp.z;
      actor.vx = 0; actor.vy = 0; actor.vz = 0;
      actor.yaw = sp.yaw;
      actor.pitch = 0;
      actor.onGround = true;
      actor.moveSpeed = 0;
      actor.loadout = humanHere
        ? buildHumanLoadout(actor.team, this.isPistolRound, this.config.primaryPref, this.config.sidearmPref)
        : buildBotLoadout(actor.team, this.isPistolRound, this.botIndexOf(actor));
      actor.currentSlot = actor.loadout.primary ? 'primary' : actor.loadout.secondary ? 'secondary' : 'melee';
      actor.fireCooldown = 0;
      actor.reloadTimer = 0;
      actor.reloadTotal = 0;
      actor.switchTimer = 0.3;
      actor.recoilPitch = 0;
      actor.recoilYaw = 0;
      actor.bloom = 0;
      actor.lastShotAt = -10;
      actor.hasBomb = false;
      actor.action = 'none';
      actor.actionProgress = 0;
      actor.actionByBot = false;
      actor.spottedUntil = 0;
      actor.revealedUntil = 0;
      actor.lastAttackerId = null;
      actor.lastAttackedAt = -99;
      actor.stepTimer = 0;
      actor.deathTime = 0;
      actor.hitFlash = 0;
    }
    this.controlledId = this.humanId;

    // C4 goes to a random Terrorist — with a bias toward the human player on T.
    const ts = this.actors.filter((a) => a.team === 'T');
    let carrier: Actor;
    if (this.config.team === 'T' && Math.random() < 0.34) {
      carrier = ts.find((a) => a.isHumanSlot) ?? ts[0];
    } else {
      const bots = ts.filter((a) => !a.isHumanSlot);
      carrier = bots[Math.floor(Math.random() * bots.length)] ?? ts[0];
    }
    carrier.hasBomb = true;
    this.bombState = 'carried';
    this.bombCarrierId = carrier.id;
    this.bombPos = { x: carrier.x, z: carrier.z };

    // reset model poses & weapon meshes
    for (const actor of this.actors) {
      const m = this.models[actor.id];
      if (m) {
        m.setWeapon(this.currentWeaponId(actor), actor.controlled);
        m.update(actor, 0, false);
        m.root.visible = this.started;
      }
    }

    planRoundStart(this);
    this.announce(
      this.isPistolRound ? '手枪局' : `第 ${this.roundNumber} 回合`,
      'info',
      this.isPistolRound ? '默认手枪 · 无主武器 · 无护甲' : '全装局 · 购买阶段按 B 调整装备',
      FREEZE_TIME + 0.15,
    );
    this.publish(true);
  }

  private endRound(winner: Team, reason: string): void {
    if (this.phase === 'roundEnd' || this.phase === 'matchEnd') return;
    this.phase = 'roundEnd';
    this.roundEndTimer = ROUND_END_TIME;
    this.roundWinner = winner;
    this.roundReason = reason;
    switch (reason) {
      case 'elimination':
        this.roundDetail = winner === 'T' ? '反恐精英全员阵亡' : '恐怖分子全员阵亡';
        break;
      case 'exploded':
        this.roundDetail = 'C4 成功引爆';
        break;
      case 'defused':
        this.roundDetail = 'C4 已被成功拆除';
        break;
      case 'time':
        this.roundDetail = '回合时间耗尽，C4 未能安放';
        break;
      default:
        this.roundDetail = reason;
    }
    if (winner === 'T') this.scoreT++;
    else this.scoreCT++;
    let mw: Team | null = null;
    if (this.scoreT >= this.targetScore) mw = 'T';
    else if (this.scoreCT >= this.targetScore) mw = 'CT';
    this.matchWinner = mw;
    this.lastRound = {
      winner, reason, detail: this.roundDetail, scoreT: this.scoreT, scoreCT: this.scoreCT,
      roundNumber: this.roundNumber, matchWinner: mw,
    };
    this.mouseDown = false;
    this.firePressed = false;
    this.keys.clear();
    this.scoped = false;
    for (const a of this.actors) {
      if (a.action !== 'none') {
        a.action = 'none';
        a.actionProgress = 0;
        a.actionByBot = false;
      }
      a.reloadTimer = 0;
      a.reloadTotal = 0;
      a.fireCooldown = 0;
    }
    this.audio.roundEnd(winner === this.config.team);
    this.publish(true);
  }

  private enterMatchEnd(): void {
    this.phase = 'matchEnd';
    this.paused = true;
    this.resumePending = false;
    this.keys.clear();
    this.mouseDown = false;
    for (const a of this.actors) {
      if (a.action !== 'none') {
        a.action = 'none';
        a.actionProgress = 0;
        a.actionByBot = false;
      }
    }
    this.scoped = false;
    if (this.pointerLocked) document.exitPointerLock();
    this.publish(true);
  }

  // =========================================================================
  // Per-frame simulation
  // =========================================================================
  private frame = (): void => {
    if (this.destroyed) return;
    this.raf = requestAnimationFrame(this.frame);
    const raw = Math.min(this.clock.getDelta(), 0.05);

    if (!this.started || this.phase === 'menu' || this.phase === 'matchEnd') {
      this.world.update(raw, this.now);
      this.updateCamera(raw);
      this.updateModels(raw);
      this.render();
      return;
    }

    if (!this.paused && this.modal === 'none') {
      this.step(raw);
      this.updateCamera(raw);
      this.updateModels(raw);
      this.updateViewModel(raw);
      this.updateBombModel();
      this.world.update(raw, this.now);
      this.publish(false);
    } else {
      // paused or in the buy modal: simulation and timers are frozen
      this.updateCamera(0);
      this.updateModels(0);
      this.updateBombModel();
      this.world.update(raw, this.now);
    }
    this.render();
  };

  private handlePhaseTimers(dt: number): boolean {
    if (this.phase === 'freeze') {
      this.freezeTimer = Math.max(0, this.freezeTimer - dt);
      if (this.freezeTimer <= 0) {
        this.freezeTimer = 0;
        this.phase = 'live';
        this.roundTimer = ROUND_TIME;
        this.audio.roundStart();
        this.announce('行动开始', 'good', this.isPistolRound ? '手枪局 · 抢占包点' : `第 ${this.roundNumber} 回合`, 2.0);
      }
      return true;
    }
    if (this.phase === 'live') {
      this.roundTimer = Math.max(0, this.roundTimer - dt);
      if (this.roundTimer <= 0) {
        this.endRound('CT', 'time');
        return false;
      }
      return true;
    }
    if (this.phase === 'planted') {
      this.bombTimer = Math.max(0, this.bombTimer - dt);
      this.bombBeepTimer -= dt;
      if (this.bombBeepTimer <= 0) {
        this.bombBeepTimer = this.bombTimer < 10 ? 0.3 : 1.0;
        this.audio.c4Beep(this.bombTimer < 10);
      }
      if (this.bombTimer <= 0) {
        this.explodeBomb();
        return false;
      }
      return true;
    }
    if (this.phase === 'roundEnd') {
      this.roundEndTimer = Math.max(0, this.roundEndTimer - dt);
      if (this.roundEndTimer <= 0) {
        if (this.matchWinner) this.enterMatchEnd();
        else this.startRound();
      }
      return false;
    }
    return false;
  }

  private step(dt: number): void {
    this.now += dt;
    this.actionSoundTimer -= dt;

    const cont = this.handlePhaseTimers(dt);
    if (!cont) {
      this.effects.update(this.now);
      return;
    }

    // Auto-takeover timer while waiting as a spectator
    const ctrl = this.controlledActor();
    if (!this.autoPlay && ctrl && !ctrl.alive && this.spectatingId !== null) {
      this.deadTakeoverTimer -= dt;
      if (this.deadTakeoverTimer <= 0) {
        const target = this.getActor(this.spectatingId);
        if (target && target.alive && target.team === ctrl.team) {
          this.takeoverActor(target.id);
        } else {
          this.reassignSpectateAfterDeath();
        }
      }
    }

    const prev = this.actors.map((a) => ({ x: a.x, z: a.z }));

    this.updateHuman(dt);
    for (const a of this.actors) {
      if (this.autoPlay || !a.controlled) updateBot(a, this, dt);
    }
    this.updateActorTimers(dt);
    this.updateActions(dt);
    this.updateBombPickup();
    this.updateSpotted(dt);
    this.checkRoundEnd();

    for (const a of this.actors) {
      a.moveSpeed = dt > 0 && a.alive ? Math.hypot(a.x - prev[a.id].x, a.z - prev[a.id].z) / dt : 0;
      if (!a.alive) a.deathTime += dt;
    }
    this.effects.update(this.now);
  }

  private updateHuman(dt: number): void {
    if (this.autoPlay) return;
    const actor = this.controlledActor();
    if (!actor || !actor.alive) return;
    if (this.phase !== 'freeze' && this.phase !== 'live' && this.phase !== 'planted') return;

    if (this.phase === 'live' || this.phase === 'planted') this.tryHumanActions(actor);
    this.updateHumanMovement(actor, dt);
    const def = this.currentWeaponDef(actor);
    const ws = this.currentWeaponState(actor);
    if (def && ws && actor.action === 'none' && (this.phase === 'live' || this.phase === 'planted')) {
      this.updateHumanCombat(actor, def, ws);
    }
    this.firePressed = false;
  }

  private tryHumanActions(actor: Actor): void {
    if (actor.action !== 'none' || !this.keys.has('KeyE')) return;
    if (actor.reloadTimer > 0 || actor.switchTimer > 0) return;
    if (this.phase === 'live' && actor.hasBomb && inBombsite(actor.x, actor.z)) {
      actor.action = 'planting';
      actor.actionProgress = 0;
      actor.actionByBot = false;
      this.actionSoundTimer = 0;
      this.audio.c4PlantLoop(0);
      return;
    }
    if (this.phase === 'planted' && actor.team === 'CT' && this.bombState === 'planted'
      && dist2D(actor.x, actor.z, this.bombPos.x, this.bombPos.z) <= DEFUSE_RANGE) {
      actor.action = 'defusing';
      actor.actionProgress = 0;
      actor.actionByBot = false;
      this.actionSoundTimer = 0;
      this.audio.c4DefuseLoop(0);
    }
  }

  private updateHumanMovement(actor: Actor, dt: number): void {
    const def = this.currentWeaponDef(actor);
    let speedMult = def ? def.speedMult : 1;
    if (def?.scope && this.scoped) speedMult *= def.scope.moveSpeedMult;
    const canMove = (this.phase === 'live' || this.phase === 'planted') && actor.action === 'none';

    let wishX = 0;
    let wishZ = 0;
    if (canMove) {
      const f = (this.keys.has('KeyW') ? 1 : 0) - (this.keys.has('KeyS') ? 1 : 0);
      const s = (this.keys.has('KeyD') ? 1 : 0) - (this.keys.has('KeyA') ? 1 : 0);
      if (f !== 0 || s !== 0) {
        const sy = Math.sin(actor.yaw);
        const cy = Math.cos(actor.yaw);
        // forward = (-sin yaw, -cos yaw), right = (cos yaw, -sin yaw)
        let dx = -sy * f + cy * s;
        let dz = -cy * f - sy * s;
        const l = Math.hypot(dx, dz) || 1;
        dx /= l; dz /= l;
        const reloadMul = actor.reloadTimer > 0 ? 0.94 : 1;
        const sp = BASE_SPEED * speedMult * reloadMul;
        wishX = dx * sp;
        wishZ = dz * sp;
      }
    }

    const accel = actor.onGround ? 44 : 9;
    actor.vx = approach(actor.vx, wishX, accel * dt);
    actor.vz = approach(actor.vz, wishZ, accel * dt);
    if (actor.onGround && wishX === 0 && wishZ === 0) {
      actor.vx = approach(actor.vx, 0, 40 * dt);
      actor.vz = approach(actor.vz, 0, 40 * dt);
    }

    if (canMove && actor.onGround && this.keys.has('Space')) {
      actor.vy = JUMP_SPEED;
      actor.onGround = false;
      this.audio.jump();
      actor.stepTimer = 0;
    }

    if (!actor.onGround || actor.y > 0 || actor.vy !== 0) {
      actor.vy -= GRAVITY * dt;
      actor.y += actor.vy * dt;
      if (actor.y <= 0) {
        if (!actor.onGround && actor.vy < -4) this.audio.land();
        actor.y = 0;
        actor.vy = 0;
        actor.onGround = true;
      }
    }

    const dx = actor.vx * dt;
    const dz = actor.vz * dt;
    if (Math.abs(dx) > 1e-6 || Math.abs(dz) > 1e-6) {
      const res = moveWithCollision(actor, dx, dz, this.world.colliders, ACTOR_RADIUS);
      if (res.hitX) actor.vx = 0;
      if (res.hitZ) actor.vz = 0;
    }

    const hs = Math.hypot(actor.vx, actor.vz);
    if (actor.onGround && hs > 1.2 && canMove) {
      actor.stepTimer -= dt;
      if (actor.stepTimer <= 0) {
        const variant = Math.abs(Math.floor(this.now * 7)) % 3;
        actor.stepTimer = clamp(0.46 - hs * 0.045, 0.27, 0.42) * (this.scoped ? 1.25 : 1);
        this.audio.footstep(0.38, 0, variant);
      }
    } else {
      actor.stepTimer = Math.min(actor.stepTimer, 0.06);
    }
  }

  private updateHumanCombat(actor: Actor, def: WeaponDef, ws: WeaponState): void {
    const wantFire = def.auto ? (this.mouseDown || this.firePressed) : this.firePressed;
    if (!wantFire) return;
    if (actor.switchTimer > 0 || actor.reloadTimer > 0 || actor.fireCooldown > 0) return;
    if (def.melee) {
      this.fireKnife(actor, def);
      return;
    }
    if (ws.ammo > 0) {
      this.fireHumanWeapon(actor, ws, def);
    } else if (ws.reserve > 0) {
      this.startReload(actor);
    } else {
      this.audio.dryFire();
      actor.fireCooldown = 0.25;
    }
  }

  private updateActorTimers(dt: number): void {
    for (const actor of this.actors) {
      actor.fireCooldown = Math.max(0, actor.fireCooldown - dt);
      if (actor.switchTimer > 0) actor.switchTimer = Math.max(0, actor.switchTimer - dt);
      if (!actor.alive) {
        actor.reloadTimer = 0;
        continue;
      }
      if (actor.reloadTimer > 0) {
        actor.reloadTimer -= dt;
        if (actor.reloadTimer <= 0) {
          actor.reloadTimer = 0;
          actor.reloadTotal = 0;
          const def = this.currentWeaponDef(actor);
          const ws = this.currentWeaponState(actor);
          if (def && ws && !def.melee) {
            const need = def.magazine - ws.ammo;
            const take = Math.min(need, ws.reserve);
            ws.ammo += take;
            ws.reserve -= take;
          }
          if (actor.controlled) this.audio.reloadDone();
        }
      }
      const def = this.currentWeaponDef(actor);
      if (def) {
        const delay = Math.min(0.12, def.fireInterval * 0.9);
        if (this.now - actor.lastShotAt > delay) {
          const r = def.recoilRecovery * dt;
          actor.recoilPitch = actor.recoilPitch > 0 ? Math.max(0, actor.recoilPitch - r) : Math.min(0, actor.recoilPitch + r);
          actor.recoilYaw = actor.recoilYaw > 0 ? Math.max(0, actor.recoilYaw - r * 0.8) : Math.min(0, actor.recoilYaw + r * 0.8);
          actor.bloom = Math.max(0, actor.bloom - def.bloomRecovery * dt);
        }
      }
      actor.hitFlash = Math.max(0, actor.hitFlash - dt * 3.5);
    }
  }

  private updateActions(dt: number): void {
    for (const actor of this.actors) {
      if (!actor.alive || actor.action === 'none') continue;
      const humanControlled = actor.controlled;
      if (actor.action === 'planting') {
        let valid = this.phase === 'live' && actor.hasBomb && inBombsite(actor.x, actor.z) !== null;
        if (humanControlled && !actor.actionByBot) valid = valid && this.keys.has('KeyE');
        if (!valid) {
          actor.action = 'none';
          actor.actionProgress = 0;
          actor.actionByBot = false;
          continue;
        }
        actor.actionProgress += dt / PLANT_TIME;
        if (this.actionSoundTimer <= 0) {
          this.actionSoundTimer = 0.3;
          this.audio.c4PlantLoop(clamp(actor.actionProgress, 0, 1));
        }
        if (actor.actionProgress >= 1) {
          actor.actionProgress = 1;
          this.completePlant(actor);
          if (this.phase !== 'live' && this.phase !== 'planted') return;
        }
      } else if (actor.action === 'defusing') {
        let valid = this.phase === 'planted' && this.bombState === 'planted' && actor.team === 'CT'
          && dist2D(actor.x, actor.z, this.bombPos.x, this.bombPos.z) <= DEFUSE_RANGE;
        if (humanControlled && !actor.actionByBot) valid = valid && this.keys.has('KeyE');
        if (!valid) {
          actor.action = 'none';
          actor.actionProgress = 0;
          actor.actionByBot = false;
          continue;
        }
        actor.actionProgress += dt / DEFUSE_TIME;
        if (this.actionSoundTimer <= 0) {
          this.actionSoundTimer = 0.28;
          this.audio.c4DefuseLoop(clamp(actor.actionProgress, 0, 1));
        }
        if (actor.actionProgress >= 1) {
          actor.actionProgress = 1;
          this.completeDefuse(actor);
          return;
        }
      }
    }
  }

  private updateBombPickup(): void {
    if (this.bombState !== 'dropped') return;
    for (const a of this.actors) {
      if (!a.alive || a.team !== 'T') continue;
      if (dist2D(a.x, a.z, this.bombPos.x, this.bombPos.z) <= PICKUP_RANGE) {
        this.pickupBomb(a);
        break;
      }
    }
  }

  private checkRoundEnd(): void {
    const aliveT = this.actors.filter((a) => a.alive && a.team === 'T').length;
    const aliveCT = this.actors.filter((a) => a.alive && a.team === 'CT').length;
    if (this.phase === 'live') {
      if (aliveCT === 0) this.endRound('T', 'elimination');
      else if (aliveT === 0) this.endRound('CT', 'elimination');
    } else if (this.phase === 'planted') {
      if (aliveCT === 0) this.endRound('T', 'elimination');
    }
  }

  private updateSpotted(dt: number): void {
    this.spottedTimer -= dt;
    if (this.spottedTimer > 0) return;
    this.spottedTimer = 0.1;
    if (this.phase !== 'live' && this.phase !== 'planted') return;
    const team = this.config.team;
    const cols = this.world.colliders;
    for (const enemy of this.actors) {
      if (!enemy.alive || enemy.team === team) continue;
      let seen = false;
      for (const viewer of this.actors) {
        if (!viewer.alive || viewer.team !== team) continue;
        const dx = enemy.x - viewer.x;
        const dz = enemy.z - viewer.z;
        const d = Math.hypot(dx, dz);
        if (d > 78) continue;
        const isHumanView = viewer.controlled;
        const half = isHumanView ? (this.scoped ? 0.3 : 0.98) : 1.38;
        if (d > 4.2) {
          const fx = -Math.sin(viewer.yaw);
          const fz = -Math.cos(viewer.yaw);
          const dot = (dx * fx + dz * fz) / d;
          if (dot < Math.cos(half)) continue;
        }
        const ex = viewer.x;
        const ey = viewer.y + EYE_HEIGHT;
        const ez = viewer.z;
        const chestClear = segmentClear(ex, ey, ez, enemy.x, enemy.y + 1.3, enemy.z, cols);
        const headClear = !chestClear && segmentClear(ex, ey, ez, enemy.x, enemy.y + 1.72, enemy.z, cols);
        if (chestClear || headClear) {
          seen = true;
          break;
        }
      }
      if (seen) enemy.spottedUntil = this.now + 0.38;
    }
  }

  // =========================================================================
  // Rendering helpers
  // =========================================================================
  private updateCamera(dt: number): void {
    const cam = this.camera;
    if (!this.started || this.phase === 'menu' || this.phase === 'matchEnd') {
      const t = performance.now() * 0.00004;
      const angle = 2.05 + t;
      cam.position.set(4 + Math.cos(angle) * 76, 48, 1 + Math.sin(angle) * 64);
      cam.lookAt(4, 0, -2);
      if (Math.abs(cam.fov - MENU_FOV) > 0.01) {
        cam.fov = MENU_FOV;
        cam.updateProjectionMatrix();
      }
      this.scopeAmount = 0;
      return;
    }

    const ctrl = this.controlledActor();
    if (!ctrl) return;
    let viewActor: Actor = ctrl;
    let spectating = false;
    if (!ctrl.alive && this.spectatingId !== null) {
      const s = this.getActor(this.spectatingId);
      if (s && s.alive) {
        viewActor = s;
        spectating = true;
      }
    }

    if (spectating) {
      cam.position.set(viewActor.x, viewActor.y + EYE_HEIGHT - 0.02, viewActor.z);
      if (dt > 0) {
        // smooth the camera yaw slightly when hopping between spectated teammates
        let d = viewActor.yaw - cam.rotation.y;
        while (d > Math.PI) d -= Math.PI * 2;
        while (d < -Math.PI) d += Math.PI * 2;
        const y = cam.rotation.y + d * (1 - Math.exp(-dt * 12));
        cam.rotation.set(-0.025, y, 0);
      } else {
        cam.rotation.set(-0.025, viewActor.yaw, 0);
      }
      cam.fov = BASE_FOV;
      cam.updateProjectionMatrix();
      this.scopeAmount = 0;
    } else if (viewActor.alive) {
      const yaw = viewActor.yaw + viewActor.recoilYaw;
      const pitch = clamp(viewActor.pitch + viewActor.recoilPitch, -1.5, 1.5);
      cam.position.set(viewActor.x, viewActor.y + EYE_HEIGHT, viewActor.z);
      cam.rotation.set(pitch, yaw, -viewActor.recoilYaw * 0.18);
      const def = this.currentWeaponDef(viewActor);
      const zoomable = !spectating && this.scoped && !!def?.scope
        && (this.phase === 'freeze' || this.phase === 'live' || this.phase === 'planted');
      const targetFov = zoomable && def?.scope ? def.scope.fov : BASE_FOV;
      if (dt > 0) {
        const k = 1 - Math.exp(-dt * 14);
        cam.fov += (targetFov - cam.fov) * k;
        if (Math.abs(cam.fov - targetFov) < 0.04) cam.fov = targetFov;
        cam.updateProjectionMatrix();
      } else if (!zoomable) {
        cam.fov = BASE_FOV;
        cam.updateProjectionMatrix();
      }
      this.scopeAmount = clamp((BASE_FOV - cam.fov) / (BASE_FOV - 22), 0, 1);
    } else {
      cam.position.set(ctrl.x, 0.9, ctrl.z);
      cam.rotation.set(0.06, ctrl.yaw, 0);
      cam.fov = BASE_FOV;
      cam.updateProjectionMatrix();
      this.scopeAmount = 0;
    }

    if (dt > 0 && this.shake > 0) {
      const s = this.shake;
      cam.position.x += (Math.random() - 0.5) * s * 0.3;
      cam.position.y += (Math.random() - 0.5) * s * 0.26;
      cam.rotation.z += (Math.random() - 0.5) * s * 0.06;
      this.shake = Math.max(0, this.shake - dt * 2.2);
    }
  }

  private updateModels(dt: number): void {
    if (!this.started) {
      for (const m of this.models) if (m) m.root.visible = false;
      return;
    }
    const ctrl = this.controlledActor();
    for (const actor of this.actors) {
      const m = this.models[actor.id];
      if (!m) continue;
      if (this.phase === 'matchEnd') {
        m.root.visible = false;
        continue;
      }
      m.setWeapon(this.currentWeaponId(actor), actor.controlled);
      let visible = true;
      if (actor.alive && (actor.controlled || actor.id === this.spectatingId)) visible = false;
      m.root.visible = visible;
      const showName = actor.team === this.config.team && actor.alive && !actor.controlled
        && actor.id !== this.spectatingId;
      m.update(actor, dt, showName);
    }
    // keep the ctrl reference used for future extensions (no-op)
    void ctrl;
  }

  private updateViewModel(dt: number): void {
    const ctrl = this.controlledActor();
    if (!ctrl || !ctrl.alive) return;
    if (!(this.phase === 'freeze' || this.phase === 'live' || this.phase === 'planted' || this.phase === 'roundEnd')) return;
    const ws = this.currentWeaponState(ctrl);
    if (!ws) return;
    this.viewModel.setTeam(ctrl.team);
    this.viewModel.setWeapon(ws.id);
    this.viewModel.update(dt, {
      speed: ctrl.moveSpeed,
      onGround: ctrl.onGround,
      scoped: this.scoped,
      action: ctrl.action,
      reloadProgress: ctrl.reloadTimer > 0 && ctrl.reloadTotal > 0 ? 1 - ctrl.reloadTimer / ctrl.reloadTotal : -1,
      drawProgress: ctrl.switchTimer > 0 ? clamp(ctrl.switchTimer / SWITCH_TIME, 0, 1) : 0,
    });
  }

  private updateBombModel(): void {
    const c = this.c4;
    if (!this.started || this.bombState === 'none' || this.bombState === 'carried' || this.bombState === 'exploded') {
      c.group.visible = false;
      c.beep.intensity = 0;
      return;
    }
    c.group.visible = true;
    c.group.position.set(this.bombPos.x, 0.015, this.bombPos.z);
    if (this.bombState === 'planted') {
      c.group.rotation.y = 0.35;
    } else {
      c.group.rotation.y = 0.25 + Math.sin(this.now * 0.8) * 0.08;
    }
    let on = true;
    let color = 0xff2a1a;
    let light = 0;
    if (this.bombState === 'dropped') {
      const ph = (this.now * 1.5) % 1;
      on = ph < 0.5;
      color = 0xff6a22;
      light = on ? 2.4 : 0;
    } else if (this.bombState === 'planted') {
      const urgent = this.bombTimer < 10;
      const rate = urgent ? 7.5 : 2.2;
      const ph = (this.now * rate) % 1;
      on = ph < 0.5;
      color = 0xff1e12;
      light = on ? (urgent ? 7.5 : 4.5) : 0;
    } else if (this.bombState === 'defused') {
      on = true;
      color = 0x38ff7c;
      light = 0;
    }
    c.led.visible = on;
    c.ledMat.color.setHex(color);
    c.beep.intensity = light;
    c.beep.color.setHex(color);
  }

  private render(): void {
    if (this.noRender) return;
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);

    if (!this.started) return;
    if (this.phase === 'menu' || this.phase === 'matchEnd' || this.phase === 'roundEnd') return;
    if (this.modal === 'buy') return;
    const ctrl = this.controlledActor();
    if (!ctrl || !ctrl.alive) return;
    if (this.spectatingId !== null) return;
    if (this.phase !== 'freeze' && this.phase !== 'live' && this.phase !== 'planted') return;
    if (this.scoped || this.scopeAmount > 0.35) return;
    this.renderer.clearDepth();
    this.renderer.render(this.viewModel.scene, this.viewModel.camera);
  }

  // =========================================================================
  // Snapshot publishing
  // =========================================================================
  private announce(text: string, tone: Announcement['tone'], sub = '', ttl = 2.6): void {
    this.announcement = { id: this.nextAnnounceId++, text, sub, tone, until: this.now + ttl };
    this.publish(true);
  }

  private publish(force: boolean): void {
    if (this.destroyed) return;
    if (!force && this.now - this.lastPublish < 0.05) return;
    this.lastPublish = this.now;
    this.snapshot = this.buildSnapshot();
    for (const l of this.listeners) l();
  }

  private buildControl(active: Actor, ctrl: Actor, spectating: boolean): ControlSnapshot {
    const def = this.currentWeaponDef(active);
    const ws = this.currentWeaponState(active);
    const isActiveControlled = active.id === ctrl.id;
    const scopedNow = this.scoped && ctrl.alive && isActiveControlled;
    const inSite = inBombsite(active.x, active.z);
    const zone = zoneAt(active.x, active.z);
    let spread = 0;
    if (def && active.alive) spread = this.getSpreadDeg(active, def);
    const gap = clamp(5 + spread * 8.5, 5, 48);
    const crosshairHidden = !active.alive || spectating || scopedNow || !def || this.phase === 'roundEnd';
    const canPlant = isActiveControlled && ctrl.alive && this.phase === 'live' && ctrl.hasBomb && inSite !== null;
    const canDefuse = isActiveControlled && ctrl.alive && this.phase === 'planted' && ctrl.team === 'CT'
      && dist2D(ctrl.x, ctrl.z, this.bombPos.x, this.bombPos.z) <= DEFUSE_RANGE;
    const nearDroppedBomb = ctrl.alive && ctrl.team === 'T' && this.bombState === 'dropped'
      && dist2D(ctrl.x, ctrl.z, this.bombPos.x, this.bombPos.z) <= 5.0;
    return {
      ammoMag: ws && def && !def.melee ? ws.ammo : 0,
      ammoReserve: ws && def && !def.melee ? ws.reserve : 0,
      weaponId: ws ? ws.id : 'knife',
      weaponName: def ? def.name : '—',
      weaponSlot: active.currentSlot,
      reloading: active.reloadTimer > 0,
      reloadProgress: active.reloadTimer > 0 && active.reloadTotal > 0 ? clamp(1 - active.reloadTimer / active.reloadTotal, 0, 1) : 0,
      melee: def ? !!def.melee : true,
      scoped: scopedNow,
      scopeAmount: this.scopeAmount,
      crosshairGap: gap,
      crosshairHidden,
      hasBomb: active.hasBomb,
      action: active.action,
      actionProgress: active.actionProgress,
      canPlant,
      canDefuse,
      nearDroppedBomb,
      inSite,
      zoneName: zone.name,
      health: Math.max(0, Math.ceil(active.health)),
      armor: Math.max(0, Math.ceil(active.armor)),
      alive: active.alive,
      speed: active.moveSpeed,
    };
  }

  private buildPrompt(ctrl: Actor, active: Actor, spectating: boolean): string {
    if (!ctrl.alive) return '';
    if (this.phase === 'freeze') {
      return this.isPistolRound ? '手枪局 · 默认手枪配置 · 等待回合开始' : '按 B 调整装备 · 等待回合开始';
    }
    if (spectating || active.id !== ctrl.id) return '';
    if (this.phase === 'live') {
      if (ctrl.hasBomb) {
        const site = inBombsite(ctrl.x, ctrl.z);
        if (site) return ctrl.action === 'planting' ? '正在安放 C4 · 不要松开 E' : '按住 E 安放 C4';
        return '携带 C4 · 前往 A点 或 B点 安放（按住 E）';
      }
      if (ctrl.team === 'T' && this.bombState === 'dropped'
        && dist2D(ctrl.x, ctrl.z, this.bombPos.x, this.bombPos.z) <= 5.0) {
        return '靠近掉落的 C4 以拾取';
      }
    }
    if (this.phase === 'planted' && ctrl.team === 'CT') {
      const d = dist2D(ctrl.x, ctrl.z, this.bombPos.x, this.bombPos.z);
      if (d <= DEFUSE_RANGE) return ctrl.action === 'defusing' ? '正在拆除 C4 · 不要松开 E' : '按住 E 拆除 C4';
      if (d <= 8) return '已接近 C4 · 靠近后按住 E 拆除';
    }
    return '';
  }

  private buildSpectateInfo(ctrl: Actor): DeadSpectateInfo | null {
    if (!this.started || !ctrl || ctrl.alive) return null;
    if (this.phase !== 'live' && this.phase !== 'planted') return null;
    const cands = this.getSpectateCandidates();
    const spec = this.spectatingId !== null ? this.getActor(this.spectatingId) : null;
    const idx = Math.max(0, cands.findIndex((c) => c.id === this.spectatingId));
    return {
      active: true,
      spectatingName: spec ? spec.name : '',
      candidateIndex: idx,
      candidateCount: cands.length,
      takeoverIn: Math.max(0, this.deadTakeoverTimer),
      autoTakeover: cands.length > 0,
    };
  }

  private buildBuyOptions(): BuyOptions {
    const team = this.config.team;
    const pId: WeaponId = this.config.primaryPref === 'awp' ? 'awp' : defaultPrimaryFor(team);
    const sId: WeaponId = this.config.sidearmPref === 'deagle' ? 'deagle' : defaultSidearmFor(team);
    return {
      team,
      isPistolRound: this.isPistolRound,
      primary: this.config.primaryPref,
      sidearm: this.config.sidearmPref,
      primaryName: WEAPONS[pId].name,
      sidearmName: WEAPONS[sId].name,
    };
  }

  private buildSnapshot(): HudSnapshot {
    const ctrl = this.controlledActor();
    let active: Actor = ctrl;
    const aliveSpec = !ctrl.alive && this.spectatingId !== null ? this.getActor(this.spectatingId) : null;
    if (aliveSpec && aliveSpec.alive) active = aliveSpec;
    const spectating = active.id !== ctrl.id;
    const control = this.buildControl(active, ctrl, spectating);
    const ws = this.currentWeaponState(active);

    const carrier = this.bombState === 'carried' ? this.getActor(this.bombCarrierId) : null;
    let bombX = this.bombPos.x;
    let bombZ = this.bombPos.z;
    if (carrier) {
      bombX = carrier.x;
      bombZ = carrier.z;
    }
    const bombSiteNow = this.bombState === 'planted' || this.bombState === 'defused'
      ? (this.bombSite ?? inBombsite(this.bombPos.x, this.bombPos.z))
      : inBombsite(bombX, bombZ);

    const players: PlayerSummary[] = this.actors.map((a) => {
      const d = this.currentWeaponDef(a);
      const w = this.currentWeaponState(a);
      return {
        id: a.id, name: a.name, team: a.team, alive: a.alive,
        health: Math.max(0, Math.ceil(a.health)), armor: Math.max(0, Math.ceil(a.armor)),
        x: a.x, z: a.z, yaw: a.yaw,
        isHumanSlot: a.isHumanSlot, controlled: a.controlled,
        kills: a.kills, deaths: a.deaths, headshots: a.headshots, damage: a.damageDealt,
        weaponName: d && w ? d.shortName : '—',
        hasBomb: a.hasBomb,
        spotted: a.team !== this.config.team && a.alive && a.spottedUntil > this.now,
        attacking: false,
      };
    });

    const kf = this.killfeed.filter((k) => k.expiresAt > this.now);
    const announcement = this.announcement && this.announcement.until > this.now ? { ...this.announcement } : null;
    const hitMarker = this.hitMarker && this.now <= this.hitMarkerUntil ? { ...this.hitMarker } : null;

    const aliveT = this.actors.filter((a) => a.team === 'T' && a.alive).length;
    const aliveCT = this.actors.filter((a) => a.team === 'CT' && a.alive).length;

    return {
      seq: ++this.seq,
      now: this.now,
      started: this.started,
      phase: this.phase,
      modal: this.modal,
      paused: this.paused,
      pointerLocked: this.pointerLocked,
      pauseMenu: this.pauseMenuNow(),
      roundNumber: this.roundNumber,
      scoreT: this.scoreT,
      scoreCT: this.scoreCT,
      targetScore: this.targetScore,
      roundTimeLeft: this.roundTimer,
      freezeTimeLeft: this.freezeTimer,
      bombTimeLeft: this.bombTimer,
      roundEndTimeLeft: this.roundEndTimer,
      roundWinner: this.roundWinner,
      roundReason: this.roundReason,
      roundDetail: this.roundDetail,
      matchWinner: this.matchWinner,
      lastRound: { ...this.lastRound },
      team: this.config.team,
      isPistolRound: this.isPistolRound,
      config: { ...this.config },
      activeActorId: active.id,
      controlledActorId: this.controlledId,
      humanActorId: this.humanId,
      isSpectating: spectating,
      spectateInfo: this.buildSpectateInfo(ctrl),
      control,
      weapons: {
        primary: active.loadout.primary ? { ...active.loadout.primary } : null,
        secondary: active.loadout.secondary ? { ...active.loadout.secondary } : null,
        melee: active.loadout.melee ? { ...active.loadout.melee } : null,
        slot: active.currentSlot,
      },
      bomb: {
        state: this.bombState,
        x: bombX,
        z: bombZ,
        timeLeft: this.bombState === 'planted' ? this.bombTimer : 0,
        carrierId: this.bombCarrierId,
        carrierName: carrier ? this.displayName(carrier) : '',
        site: bombSiteNow,
        droppedAt: this.bombDroppedAt,
      },
      killfeed: kf,
      hitMarker,
      announcement,
      prompt: this.buildPrompt(ctrl, active, spectating),
      buy: this.buildBuyOptions(),
      players,
      aliveT,
      aliveCT,
      explosionFlashUntil: this.explosionFlashUntil,
      damageFlashUntil: this.damageFlashUntil,
      scopeAmount: this.scopeAmount,
    };
  }

  // =========================================================================
  // Teardown
  // =========================================================================
  destroy(): void {
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
    this.unbindEvents();
    if (document.pointerLockElement === this.canvas) {
      try { document.exitPointerLock(); } catch { /* ignore */ }
    }
    this.audio.destroy();
    this.effects.clear();
    this.renderer.dispose();
    if (this.canvas.parentElement === this.container) this.container.removeChild(this.canvas);
    this.listeners.clear();
    document.documentElement.classList.remove('low-fx');
    const w = window as unknown as { __DUST2_ENGINE__?: GameEngine };
    if (w.__DUST2_ENGINE__ === this) delete w.__DUST2_ENGINE__;
  }
}
