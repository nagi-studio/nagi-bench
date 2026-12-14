import * as THREE from 'three';
import { ProceduralAudio } from './audio';
import {
  createActorModel,
  createC4Model,
  createViewModel,
  disposeObject,
  setActorWeaponModel,
} from './models';
import { DustWorld, MAP_REGIONS } from './world';
import { NavigationGrid } from './navigation';
import { createAmmoState, defaultLoadout, getWeapon, HIT_ZONE_MULTIPLIERS, SLOT_ORDER, WEAPONS } from './weapons';
import type {
  Actor,
  Bomb,
  GamePhase,
  HitZone,
  HUDState,
  KillfeedEntry,
  MatchMode,
  Team,
  WeaponId,
  WeaponSlot,
} from './types';

interface Effect {
  object: THREE.Object3D;
  life: number;
  maxLife: number;
  kind: 'flash' | 'tracer' | 'impact' | 'explosion';
  light?: THREE.PointLight;
}

interface HitscanResult {
  end: THREE.Vector3;
  actor: Actor | null;
  zone: HitZone | null;
}

interface PlayerLoadout {
  primary: WeaponId | null;
  secondary: WeaponId;
  melee: WeaponId;
  armor: number;
  helmet: boolean;
}

const CT_NAMES = ['YOU', 'SIXER', 'VIPER', 'NOVA', 'ECHO'];
const T_NAMES = ['YOU', 'RAVEN', 'VIPER', 'GHOST', 'FALCON'];
const EYE_HEIGHT = 1.67;
const ACTOR_HEIGHT = 1.9;
const PLAYER_RADIUS = 0.42;
const ROUND_DURATION = 115;
const BOMB_DURATION = 40;
const PLANT_DURATION = 3.2;
const DEFUSE_DURATION = 5;
const WIN_SCORE = 5;

function clampAngle(angle: number): number {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

function randomRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export class GameEngine {
  private readonly container: HTMLElement;
  private readonly onSnapshot: (state: HUDState) => void;
  private readonly lowQuality: boolean;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(75, 1, 0.045, 260);
  private readonly world: DustWorld;
  private readonly navigation: NavigationGrid;
  private readonly audio = new ProceduralAudio();
  private readonly clock = new THREE.Clock();
  private readonly keys = new Set<string>();
  private readonly raycaster = new THREE.Raycaster();
  private readonly resizeObserver: ResizeObserver;
  private readonly actorById = new Map<string, Actor>();
  private readonly effects: Effect[] = [];

  private actors: Actor[] = [];
  private phase: GamePhase = 'menu';
  private mode: MatchMode = 'pistol';
  private playerTeam: Team = 'CT';
  private playerActorId = 'ct-0';
  private spectatedId: string | null = null;
  private scoreCT = 0;
  private scoreT = 0;
  private round = 1;
  private roundTime = ROUND_DURATION;
  private roundResult: { winner: Team; reason: string } | null = null;
  private roundEndTimer = 0;
  private matchWinner: Team | null = null;
  private credits = 800;
  private playerLoadout: PlayerLoadout = { ...defaultLoadout('CT'), armor: 100, helmet: true };
  private strategySite: 'A' | 'B' = 'A';
  private killfeed: KillfeedEntry[] = [];
  private nextKillfeedId = 1;
  private gameTime = 0;
  private previewTime = 0;
  private accumulator = 0;
  private snapshotTimer = 0;
  private animationFrame = 0;
  private disposed = false;
  private pointerLocked = false;
  private buyOpen = false;
  private scoreboardOpen = false;
  private mouseFire = false;
  private firePressed = false;
  private scopeHeld = false;
  private jumpQueued = false;
  private hitMarkerUntil = 0;
  private damageFlashUntil = 0;
  private notification: string | null = null;
  private notificationUntil = 0;
  private interactionText: string | null = null;
  private interactionProgress = 0;
  private plantActive = false;
  private defuseActive = false;
  private viewModel: THREE.Group | null = null;
  private viewModelWeapon: WeaponId | null = null;
  private viewKick = 0;
  private lastDoorOpen = false;
  private lastScopeState = false;
  private bomb!: Bomb;

  private readonly handleResize = (): void => {
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  };

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    if (['Space', 'Tab', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(event.code)) event.preventDefault();
    this.keys.add(event.code);
    if (event.repeat) return;

    if (event.code === 'KeyB') {
      this.toggleBuyMenu();
      return;
    }
    if (event.code === 'Escape' && this.buyOpen) {
      this.closeBuyMenu();
      return;
    }
    if (this.phase === 'menu' || this.phase === 'matchOver') return;
    if (event.code === 'Digit1') this.switchSlot('primary');
    if (event.code === 'Digit2') this.switchSlot('secondary');
    if (event.code === 'Digit3') this.switchSlot('melee');
    if (event.code === 'KeyR') this.reload(this.getPlayerActor());
    if (event.code === 'KeyQ') this.cycleSpectator();
    if (event.code === 'Space' && !this.getPlayerActor().alive) this.takeoverSpectated();
    if (event.code === 'Tab') this.scoreboardOpen = true;
  };

  private readonly handleKeyUp = (event: KeyboardEvent): void => {
    this.keys.delete(event.code);
    if (event.code === 'Tab') this.scoreboardOpen = false;
  };

  private readonly handleMouseMove = (event: MouseEvent): void => {
    if (!this.pointerLocked || this.phase !== 'playing' || this.buyOpen) return;
    const actor = this.getPlayerActor();
    if (!actor.alive) return;
    const sensitivity = actor.scoped ? 0.00135 : 0.0021;
    actor.yaw -= event.movementX * sensitivity;
    actor.viewPitch = THREE.MathUtils.clamp(actor.viewPitch - event.movementY * sensitivity, -1.45, 1.45);
  };

  private readonly handleMouseDown = (event: MouseEvent): void => {
    if (event.target !== this.renderer.domElement || this.phase !== 'playing') return;
    event.preventDefault();
    if (!this.pointerLocked) {
      this.requestPointerLock();
      return;
    }
    if (this.buyOpen) return;
    if (event.button === 0) {
      this.mouseFire = true;
      this.firePressed = true;
    }
    if (event.button === 2) this.scopeHeld = true;
  };

  private readonly handleMouseUp = (event: MouseEvent): void => {
    if (event.button === 0) {
      this.mouseFire = false;
    }
    if (event.button === 2) this.scopeHeld = false;
  };

  private readonly handlePointerLockChange = (): void => {
    this.pointerLocked = document.pointerLockElement === this.renderer.domElement;
    if (!this.pointerLocked) {
      this.mouseFire = false;
      this.scopeHeld = false;
      this.keys.clear();
    }
    this.emitSnapshot();
  };

  private readonly handleContextMenu = (event: Event): void => event.preventDefault();

  private readonly handleBlur = (): void => {
    this.keys.clear();
    this.mouseFire = false;
    this.scopeHeld = false;
    this.firePressed = false;
  };

  constructor(container: HTMLElement, onSnapshot: (state: HUDState) => void) {
    this.container = container;
    this.onSnapshot = onSnapshot;
    this.lowQuality = new URLSearchParams(window.location.search).get('quality') === 'low';
    this.renderer = new THREE.WebGLRenderer({ antialias: !this.lowQuality, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(this.lowQuality ? 0.65 : Math.min(window.devicePixelRatio, 1.75));
    this.renderer.shadowMap.enabled = !this.lowQuality;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.domElement.className = 'game-canvas';
    this.renderer.domElement.tabIndex = 0;
    container.appendChild(this.renderer.domElement);

    this.scene.background = new THREE.Color(0xa9c9d8);
    this.scene.fog = new THREE.Fog(0xc8b68f, 72, 165);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);

    const hemisphere = new THREE.HemisphereLight(0xd9edff, 0x746044, 2.05);
    this.scene.add(hemisphere);
    const sun = new THREE.DirectionalLight(0xffe2ae, 3.15);
    sun.position.set(-36, 62, 28);
    sun.castShadow = !this.lowQuality;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -65;
    sun.shadow.camera.right = 65;
    sun.shadow.camera.top = 65;
    sun.shadow.camera.bottom = -65;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 150;
    sun.shadow.bias = -0.00025;
    this.scene.add(sun);

    this.world = new DustWorld(this.scene);
    this.navigation = new NavigationGrid(this.world.colliders);
    this.createBomb();
    this.createActors();
    this.setupInput();
    this.resizeObserver = new ResizeObserver(this.handleResize);
    this.resizeObserver.observe(container);
    this.handleResize();
    this.emitSnapshot();
    this.animationFrame = requestAnimationFrame(this.frame);
  }

  private setupInput(): void {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('mousemove', this.handleMouseMove);
    window.addEventListener('mousedown', this.handleMouseDown);
    window.addEventListener('mouseup', this.handleMouseUp);
    window.addEventListener('blur', this.handleBlur);
    document.addEventListener('pointerlockchange', this.handlePointerLockChange);
    this.renderer.domElement.addEventListener('contextmenu', this.handleContextMenu);
  }

  startMatch(team: Team, mode: MatchMode): void {
    void this.audio.unlock();
    this.playerTeam = team;
    this.mode = mode;
    this.scoreCT = 0;
    this.scoreT = 0;
    this.round = 1;
    this.matchWinner = null;
    this.killfeed = [];
    this.credits = mode === 'full' ? 8000 : 800;
    this.playerLoadout = {
      ...defaultLoadout(team),
      primary: mode === 'full' ? (team === 'CT' ? 'm4a4' : 'ak47') : null,
      armor: 100,
      helmet: true,
    };
    this.createActors();
    this.startRound();
    this.requestPointerLock();
  }

  returnToMenu(): void {
    this.phase = 'menu';
    this.buyOpen = false;
    this.matchWinner = null;
    this.roundResult = null;
    if (document.pointerLockElement) document.exitPointerLock();
    this.createActors();
    this.emitSnapshot();
  }

  restartMatch(): void {
    this.startMatch(this.playerTeam, this.mode);
  }

  requestPointerLock(): void {
    if (this.phase === 'playing' && !this.buyOpen && document.pointerLockElement !== this.renderer.domElement) {
      void this.renderer.domElement.requestPointerLock();
    }
  }

  toggleBuyMenu(): void {
    if (this.phase !== 'playing' && this.phase !== 'roundOver') return;
    this.buyOpen = !this.buyOpen;
    if (this.buyOpen) {
      if (document.pointerLockElement) document.exitPointerLock();
    } else {
      this.requestPointerLock();
    }
    this.emitSnapshot();
  }

  closeBuyMenu(): void {
    if (!this.buyOpen) return;
    this.buyOpen = false;
    this.requestPointerLock();
    this.emitSnapshot();
  }

  buyWeapon(weaponId: WeaponId): void {
    const weapon = WEAPONS[weaponId];
    if (weapon.slot === 'melee') return;
    if (this.mode === 'pistol' && this.round === 1) {
      this.notify('手枪局：本回合只能使用默认手枪与匕首');
      return;
    }
    if (this.credits < weapon.cost) {
      this.notify('余额不足');
      return;
    }
    this.credits -= weapon.cost;
    if (weapon.slot === 'primary') this.playerLoadout.primary = weaponId;
    if (weapon.slot === 'secondary') this.playerLoadout.secondary = weaponId;
    const actor = this.getPlayerActor();
    if (actor.alive) {
      actor.weapons[weapon.slot] = weaponId;
      actor.ammo[weaponId] = { mag: weapon.magazine, reserve: weapon.reserve };
      actor.currentSlot = weapon.slot;
      actor.reloading = false;
      actor.scoped = false;
      setActorWeaponModel(actor, weaponId);
      this.refreshViewModel();
    }
    this.audio.reload();
    this.notify(`已购买 ${weapon.name}`);
    this.emitSnapshot();
  }

  buyArmor(): void {
    if (this.mode === 'pistol' && this.round === 1) {
      this.notify('手枪局已配备护甲');
      return;
    }
    if (this.credits < 1000) {
      this.notify('余额不足');
      return;
    }
    this.credits -= 1000;
    this.playerLoadout.armor = 100;
    this.playerLoadout.helmet = true;
    const actor = this.getPlayerActor();
    if (actor.alive) {
      actor.armor = 100;
      actor.helmet = true;
    }
    this.notify('已购买护甲 + 头盔');
    this.emitSnapshot();
  }

  setMuted(muted: boolean): void {
    this.audio.setMuted(muted);
  }

  private createActors(): void {
    for (const actor of this.actors) {
      this.scene.remove(actor.model);
      disposeObject(actor.model);
    }
    this.actors = [];
    this.actorById.clear();

    for (const team of ['CT', 'T'] as Team[]) {
      for (let slot = 0; slot < 5; slot += 1) {
        const id = `${team.toLowerCase()}-${slot}`;
        const actor = this.createActor(id, team, slot);
        this.actors.push(actor);
        this.actorById.set(id, actor);
        this.scene.add(actor.model);
      }
    }
    this.playerActorId = `${this.playerTeam.toLowerCase()}-0`;
    this.spectatedId = null;
    this.resetActorsForRound();
    this.assignBombCarrier();
  }

  private createActor(id: string, team: Team, slot: number): Actor {
    const model = createActorModel(team, slot);
    const spawnZ = team === 'CT' ? -44 : 44;
    const position = new THREE.Vector3((slot - 2) * 2.15, 0, spawnZ + (slot % 2 === 0 ? 1.4 : -1.4));
    const actor: Actor = {
      id,
      name: (team === 'CT' ? CT_NAMES : T_NAMES)[slot],
      team,
      slot,
      isPlayerSlot: slot === 0,
      position,
      velocity: new THREE.Vector3(),
      yaw: team === 'CT' ? Math.PI : 0,
      pitch: 0,
      viewPitch: 0,
      recoilOffset: 0,
      health: 100,
      armor: 100,
      helmet: true,
      alive: true,
      grounded: true,
      weapons: { melee: 'knife' },
      currentSlot: 'secondary',
      ammo: createAmmoState(),
      reloading: false,
      reloadEndsAt: 0,
      nextFireAt: 0,
      spread: 0,
      scoped: false,
      moving: false,
      sprinting: false,
      stepDistance: 0,
      kills: 0,
      deaths: 0,
      damageFlashUntil: 0,
      lastAttackerId: null,
      model: model.root,
      hitMeshes: model.hitMeshes,
      hitZones: model.hitZones,
      leftLeg: model.leftLeg,
      rightLeg: model.rightLeg,
      leftArm: model.leftArm,
      rightArm: model.rightArm,
      weaponMount: model.weaponMount,
      muzzle: new THREE.Object3D(),
      ai: {
        state: 'advance',
        destination: new THREE.Vector2(position.x, position.z),
        path: [],
        pathIndex: 0,
        replanTimer: 0,
        scanTimer: Math.random() * 0.12,
        targetId: null,
        lostTargetTimer: 0,
        reactionTimer: 0,
        burstRemaining: 0,
        burstPause: 0,
        strafeDirection: Math.random() > 0.5 ? 1 : -1,
        strafeTimer: randomRange(0.8, 1.8),
        objectiveIndex: slot,
        channelProgress: 0,
        aimJitter: randomRange(-1, 1),
      },
    };
    model.root.position.copy(position);
    model.root.rotation.y = actor.yaw;
    for (const hitMesh of model.hitMeshes) hitMesh.userData.actorId = id;
    return actor;
  }

  private resetActorsForRound(): void {
    for (const actor of this.actors) {
      actor.position.set((actor.slot - 2) * 2.15, 0, (actor.team === 'CT' ? -44 : 44) + (actor.slot % 2 === 0 ? 1.4 : -1.4));
      actor.velocity.set(0, 0, 0);
      actor.yaw = actor.team === 'CT' ? Math.PI : 0;
      actor.pitch = 0;
      actor.viewPitch = 0;
      actor.recoilOffset = 0;
      actor.health = 100;
      actor.armor = 100;
      actor.helmet = true;
      actor.alive = true;
      actor.grounded = true;
      actor.weapons = { melee: 'knife' };
      actor.currentSlot = 'secondary';
      actor.ammo = createAmmoState();
      actor.reloading = false;
      actor.reloadEndsAt = 0;
      actor.nextFireAt = 0;
      actor.spread = 0;
      actor.scoped = false;
      actor.moving = false;
      actor.sprinting = false;
      actor.stepDistance = 0;
      actor.damageFlashUntil = 0;
      actor.lastAttackerId = null;
      actor.ai.state = 'advance';
      actor.ai.path = [];
      actor.ai.pathIndex = 0;
      actor.ai.replanTimer = 0;
      actor.ai.scanTimer = Math.random() * 0.12;
      actor.ai.targetId = null;
      actor.ai.lostTargetTimer = 0;
      actor.ai.reactionTimer = 0;
      actor.ai.burstRemaining = 0;
      actor.ai.burstPause = 0;
      actor.ai.channelProgress = 0;
      actor.model.visible = true;
      actor.model.rotation.set(0, actor.yaw, 0);
      actor.model.position.copy(actor.position);

      if (actor.id === this.playerActorId) {
        this.applyLoadout(actor, this.playerLoadout);
      } else {
        const loadout = this.botLoadout(actor);
        this.applyLoadout(actor, loadout);
      }
      setActorWeaponModel(actor, actor.weapons[actor.currentSlot] ?? 'knife');
    }
    this.spectatedId = null;
    this.refreshViewModel();
  }

  private botLoadout(actor: Actor): PlayerLoadout {
    if (this.mode === 'pistol' && this.round === 1) {
      return { ...defaultLoadout(actor.team), armor: 100, helmet: true };
    }
    let primary: WeaponId;
    if (actor.team === 'T') primary = actor.slot === 4 && this.round % 3 === 0 ? 'awp' : 'ak47';
    else primary = actor.slot === 1 && this.round % 2 === 0 ? 'awp' : 'm4a4';
    return {
      primary,
      secondary: actor.team === 'CT' ? 'usp' : 'glock',
      melee: 'knife',
      armor: 100,
      helmet: true,
    };
  }

  private applyLoadout(actor: Actor, loadout: PlayerLoadout): void {
    actor.weapons = { melee: loadout.melee };
    if (loadout.primary) actor.weapons.primary = loadout.primary;
    actor.weapons.secondary = loadout.secondary;
    actor.currentSlot = loadout.primary ? 'primary' : 'secondary';
    actor.armor = loadout.armor;
    actor.helmet = loadout.helmet;
  }

  private startRound(): void {
    if (this.mode !== 'pistol' && this.round > 1 && !this.playerLoadout.primary) {
      this.playerLoadout.primary = this.playerTeam === 'CT' ? 'm4a4' : 'ak47';
    }
    this.phase = 'playing';
    this.buyOpen = false;
    this.roundTime = ROUND_DURATION;
    this.roundResult = null;
    this.roundEndTimer = 0;
    this.strategySite = this.round % 2 === 0 ? 'B' : 'A';
    this.plantActive = false;
    this.defuseActive = false;
    this.interactionText = null;
    this.interactionProgress = 0;
    this.resetActorsForRound();
    this.resetBomb();
    this.assignBombCarrier();
    this.notify(this.round === 1 && this.mode === 'pistol' ? '手枪局开始 · 默认手枪 + 护甲' : `第 ${this.round} 回合开始`);
    this.emitSnapshot();
  }

  private createBomb(): void {
    const model = createC4Model();
    this.bomb = {
      state: 'carried',
      carrierId: null,
      position: new THREE.Vector3(),
      timer: BOMB_DURATION,
      site: null,
      mesh: model.group,
      light: model.light,
      beepTimer: 0,
      plantProgress: 0,
      defuseProgress: 0,
    };
    model.group.userData.led = model.led;
    model.group.visible = false;
    this.scene.add(model.group);
  }

  private resetBomb(): void {
    this.bomb.state = 'carried';
    this.bomb.carrierId = null;
    this.bomb.timer = BOMB_DURATION;
    this.bomb.site = null;
    this.bomb.plantProgress = 0;
    this.bomb.defuseProgress = 0;
    this.bomb.beepTimer = 0;
    this.bomb.mesh.visible = false;
    this.bomb.light.intensity = 0;
  }

  private assignBombCarrier(): void {
    const terrorists = this.actors.filter((actor) => actor.team === 'T');
    const carrier = this.playerTeam === 'T' ? terrorists[0] : terrorists[Math.floor(Math.random() * terrorists.length)];
    this.bomb.state = 'carried';
    this.bomb.carrierId = carrier.id;
    this.bomb.mesh.visible = false;
  }

  private getPlayerActor(): Actor {
    return this.actorById.get(this.playerActorId) ?? this.actors[0];
  }

  private getCameraActor(): Actor | null {
    const player = this.getPlayerActor();
    if (player.alive) return player;
    if (this.spectatedId) return this.actorById.get(this.spectatedId) ?? null;
    return null;
  }

  private frame = (): void => {
    if (this.disposed) return;
    this.animationFrame = requestAnimationFrame(this.frame);
    const delta = Math.min(this.clock.getDelta(), 0.1);
    this.previewTime += delta;

    if (this.phase === 'playing') {
      this.accumulator += delta;
      const fixedStep = 1 / 60;
      let steps = 0;
      while (this.accumulator >= fixedStep && steps < 7) {
        this.update(fixedStep);
        this.accumulator -= fixedStep;
        steps += 1;
      }
    } else if (this.phase === 'roundOver') {
      this.roundEndTimer -= delta;
      this.updateEffects(delta);
      this.world.updateDoors(this.actors, delta);
      if (this.roundEndTimer <= 0) {
        if (this.matchWinner) {
          this.phase = 'matchOver';
          this.emitSnapshot();
        } else {
          this.round += 1;
          this.startRound();
        }
      }
    } else if (this.phase === 'menu') {
      this.world.updateDoors(this.actors, delta);
    }

    if (this.phase !== 'playing') this.updateEffects(delta);
    this.updateActorVisuals(delta);
    this.updateCamera(delta);
    this.renderer.render(this.scene, this.camera);

    this.snapshotTimer -= delta;
    if (this.snapshotTimer <= 0) {
      this.snapshotTimer = 0.08;
      this.emitSnapshot();
    }
  };

  private update(delta: number): void {
    this.gameTime += delta;
    this.roundTime = Math.max(0, this.roundTime - delta);
    this.world.updateDoors(this.actors, delta);
    const doorOpen = this.world.doors.some((door) => door.openness > 0.5);
    if (doorOpen !== this.lastDoorOpen) {
      this.lastDoorOpen = doorOpen;
      const cameraActor = this.getCameraActor();
      if (cameraActor && cameraActor.position.distanceTo(new THREE.Vector3(0, 0, -27)) < 22) this.audio.door();
    }

    this.plantActive = false;
    this.defuseActive = false;
    this.interactionText = null;
    this.interactionProgress = 0;

    const player = this.getPlayerActor();
    if (player.alive) {
      this.updatePlayer(player, delta);
    } else {
      this.updateSpectatorSelection();
    }

    for (const actor of this.actors) {
      if (!actor.alive || actor.id === this.playerActorId) continue;
      this.updateAI(actor, delta);
    }

    this.updateBomb(delta);
    this.updateEffects(delta);
    this.checkRoundEnd();
    this.firePressed = false;
  }

  private updatePlayer(actor: Actor, delta: number): void {
    if (this.buyOpen || this.phase !== 'playing') return;
    let forward = 0;
    let strafe = 0;
    if (this.keys.has('KeyW')) forward += 1;
    if (this.keys.has('KeyS')) forward -= 1;
    if (this.keys.has('KeyD')) strafe += 1;
    if (this.keys.has('KeyA')) strafe -= 1;
    const wish = new THREE.Vector2(strafe, forward);
    if (wish.lengthSq() > 1) wish.normalize();
    const sprinting = this.keys.has('ShiftLeft') && forward > 0 && !actor.scoped;
    this.moveActor(actor, wish, delta, sprinting, this.jumpQueued);
    this.jumpQueued = false;

    const weapon = getWeapon(actor.weapons[actor.currentSlot] ?? 'knife');
    const wantsScope = Boolean(weapon.scoped && this.scopeHeld && !actor.reloading);
    if (wantsScope !== this.lastScopeState) this.audio.scope();
    this.lastScopeState = wantsScope;
    actor.scoped = wantsScope;

    if (actor.reloading && this.gameTime >= actor.reloadEndsAt) this.finishReload(actor);
    if (this.mouseFire && (weapon.automatic || this.firePressed)) this.fireWeapon(actor);
    if (!this.mouseFire) this.firePressed = false;

    if (actor.ammo[weapon.id].mag === 0 && weapon.slot !== 'melee' && !actor.reloading && actor.ammo[weapon.id].reserve > 0) {
      this.reload(actor);
    }

    this.updatePlayerInteraction(actor, delta, wish.lengthSq() > 0.01);
  }

  private updatePlayerInteraction(actor: Actor, delta: number, moving: boolean): void {
    if (this.buyOpen) return;
    if (actor.team === 'T' && this.bomb.state === 'carried' && this.bomb.carrierId === actor.id) {
      const site = this.siteAt(actor.position);
      if (site) {
        this.interactionText = '按住 E 安放 C4';
        if (this.keys.has('KeyE') && !moving && !actor.reloading) {
          this.plantActive = true;
          actor.ai.state = 'plant';
          actor.ai.channelProgress += delta;
          this.interactionProgress = actor.ai.channelProgress / PLANT_DURATION;
          if (actor.ai.channelProgress >= PLANT_DURATION) this.plantBomb(actor, site);
        } else {
          actor.ai.channelProgress = 0;
          actor.ai.state = 'advance';
        }
      } else {
        actor.ai.channelProgress = 0;
      }
    } else if (actor.team === 'CT' && this.bomb.state === 'planted') {
      const distance = this.horizontalDistance(actor.position, this.bomb.position);
      if (distance < 2.6) {
        this.interactionText = '按住 E 拆除 C4';
        if (this.keys.has('KeyE') && !moving && !actor.reloading) {
          this.defuseActive = true;
          actor.ai.state = 'defuse';
          this.bomb.defuseProgress += delta;
          this.interactionProgress = this.bomb.defuseProgress / DEFUSE_DURATION;
          if (this.bomb.defuseProgress >= DEFUSE_DURATION) this.defuseBomb();
        }
      }
    } else if (actor.team === 'T' && this.bomb.state === 'dropped') {
      if (this.horizontalDistance(actor.position, this.bomb.position) < 2.2) {
        this.interactionText = '靠近 C4 自动拾取';
      }
    }
  }

  private moveActor(actor: Actor, wish: THREE.Vector2, delta: number, sprinting: boolean, jump: boolean): void {
    if (!actor.alive) return;
    const length = wish.length();
    if (length > 1) wish.normalize();
    const speed = actor.scoped ? 2.35 : sprinting ? 7.1 : 5.15;
    const sin = Math.sin(actor.yaw);
    const cos = Math.cos(actor.yaw);
    const targetX = (wish.x * cos - wish.y * sin) * speed;
    const targetZ = (-wish.x * sin - wish.y * cos) * speed;
    const acceleration = actor.grounded ? 15 : 4.5;
    actor.velocity.x = THREE.MathUtils.damp(actor.velocity.x, targetX, acceleration, delta);
    actor.velocity.z = THREE.MathUtils.damp(actor.velocity.z, targetZ, acceleration, delta);
    actor.moving = Math.hypot(actor.velocity.x, actor.velocity.z) > 0.35;
    actor.sprinting = sprinting && actor.moving;

    if (jump && actor.grounded) {
      actor.velocity.y = 7.1;
      actor.grounded = false;
    }
    actor.velocity.y -= 20 * delta;
    actor.recoilOffset = THREE.MathUtils.damp(actor.recoilOffset, 0, getWeapon(actor.weapons[actor.currentSlot] ?? 'knife').recoilRecovery, delta);
    actor.spread = THREE.MathUtils.damp(actor.spread, 0, 5.5, delta);
    actor.pitch = THREE.MathUtils.clamp(actor.viewPitch + actor.recoilOffset, -1.48, 1.48);

    actor.position.x += actor.velocity.x * delta;
    this.resolveHorizontal(actor, 'x');
    actor.position.z += actor.velocity.z * delta;
    this.resolveHorizontal(actor, 'z');

    const previousY = actor.position.y;
    actor.position.y += actor.velocity.y * delta;
    actor.grounded = false;
    if (actor.position.y <= 0) {
      actor.position.y = 0;
      actor.velocity.y = 0;
      actor.grounded = true;
    }

    for (const collider of this.world.colliders) {
      if (!collider.enabled) continue;
      if (!this.circleIntersectsBox(actor.position.x, actor.position.z, PLAYER_RADIUS, collider)) continue;
      if (actor.velocity.y <= 0 && previousY >= collider.maxY - 0.06 && actor.position.y <= collider.maxY) {
        actor.position.y = collider.maxY;
        actor.velocity.y = 0;
        actor.grounded = true;
      } else if (
        actor.velocity.y > 0 &&
        previousY + ACTOR_HEIGHT <= collider.minY + 0.06 &&
        actor.position.y + ACTOR_HEIGHT >= collider.minY
      ) {
        actor.position.y = collider.minY - ACTOR_HEIGHT;
        actor.velocity.y = 0;
      }
    }

    if (actor.grounded && actor.moving) {
      actor.stepDistance += Math.hypot(actor.velocity.x, actor.velocity.z) * delta;
      const stride = sprinting ? 2.75 : 2.15;
      if (actor.stepDistance >= stride) {
        actor.stepDistance = 0;
        const listener = this.getCameraActor();
        const distance = listener ? listener.position.distanceTo(actor.position) : 100;
        if (distance < 24) this.audio.footstep(sprinting);
      }
    }
  }

  private resolveHorizontal(actor: Actor, axis: 'x' | 'z'): void {
    const radius = PLAYER_RADIUS;
    for (const collider of this.world.colliders) {
      if (!collider.enabled) continue;
      if (actor.position.y >= collider.maxY - 0.06 || actor.position.y + ACTOR_HEIGHT <= collider.minY + 0.02) continue;
      if (!this.circleIntersectsBox(actor.position.x, actor.position.z, radius, collider)) continue;
      if (axis === 'x') {
        if (actor.velocity.x > 0) actor.position.x = collider.minX - radius;
        else if (actor.velocity.x < 0) actor.position.x = collider.maxX + radius;
        else {
          const left = Math.abs(actor.position.x - (collider.minX - radius));
          const right = Math.abs(actor.position.x - (collider.maxX + radius));
          actor.position.x += left < right ? -left : right;
        }
        actor.velocity.x = 0;
      } else {
        if (actor.velocity.z > 0) actor.position.z = collider.minZ - radius;
        else if (actor.velocity.z < 0) actor.position.z = collider.maxZ + radius;
        else {
          const near = Math.abs(actor.position.z - (collider.minZ - radius));
          const far = Math.abs(actor.position.z - (collider.maxZ + radius));
          actor.position.z += near < far ? -near : far;
        }
        actor.velocity.z = 0;
      }
    }
  }

  private circleIntersectsBox(x: number, z: number, radius: number, box: { minX: number; maxX: number; minZ: number; maxZ: number }): boolean {
    const nearestX = THREE.MathUtils.clamp(x, box.minX, box.maxX);
    const nearestZ = THREE.MathUtils.clamp(z, box.minZ, box.maxZ);
    return (x - nearestX) ** 2 + (z - nearestZ) ** 2 < radius ** 2;
  }

  private switchSlot(slot: WeaponSlot): void {
    const actor = this.getPlayerActor();
    if (!actor.alive || !actor.weapons[slot] || actor.currentSlot === slot) return;
    actor.currentSlot = slot;
    actor.reloading = false;
    actor.scoped = false;
    actor.nextFireAt = this.gameTime + 0.18;
    const weaponId = actor.weapons[slot]!;
    setActorWeaponModel(actor, weaponId);
    this.refreshViewModel();
    this.audio.scope();
    this.emitSnapshot();
  }

  private reload(actor: Actor): void {
    if (!actor.alive || actor.reloading) return;
    const weaponId = actor.weapons[actor.currentSlot];
    if (!weaponId) return;
    const weapon = getWeapon(weaponId);
    const ammo = actor.ammo[weaponId];
    if (weapon.slot === 'melee' || ammo.mag >= weapon.magazine || ammo.reserve <= 0) return;
    actor.reloading = true;
    actor.reloadEndsAt = this.gameTime + weapon.reloadTime;
    actor.scoped = false;
    if (actor.id === this.playerActorId) this.audio.reload();
  }

  private finishReload(actor: Actor): void {
    const weaponId = actor.weapons[actor.currentSlot];
    if (!weaponId) return;
    const weapon = getWeapon(weaponId);
    const ammo = actor.ammo[weaponId];
    const needed = weapon.magazine - ammo.mag;
    const transferred = Math.min(needed, ammo.reserve);
    ammo.mag += transferred;
    ammo.reserve -= transferred;
    actor.reloading = false;
  }

  private fireWeapon(actor: Actor, overrideDirection?: THREE.Vector3): void {
    if (!actor.alive || actor.reloading || this.gameTime < actor.nextFireAt) return;
    const weaponId = actor.weapons[actor.currentSlot] ?? 'knife';
    const weapon = getWeapon(weaponId);
    const ammo = actor.ammo[weaponId];
    if (weapon.slot !== 'melee' && ammo.mag <= 0) {
      if (actor.id === this.playerActorId) this.audio.empty();
      actor.nextFireAt = this.gameTime + 0.25;
      this.reload(actor);
      return;
    }

    actor.nextFireAt = this.gameTime + 60 / weapon.rpm;
    if (weapon.slot !== 'melee') ammo.mag -= 1;

    const origin = actor.position.clone().add(new THREE.Vector3(0, EYE_HEIGHT, 0));
    let direction = overrideDirection?.clone();
    if (!direction) {
      const cosPitch = Math.cos(actor.pitch);
      direction = new THREE.Vector3(
        -Math.sin(actor.yaw) * cosPitch,
        Math.sin(actor.pitch),
        -Math.cos(actor.yaw) * cosPitch,
      ).normalize();
    }

    const movementPenalty = actor.moving ? weapon.moveSpread : 0;
    const botAccuracy = overrideDirection ? 0.38 : 1;
    const spread =
      Math.max(0, weapon.spread + movementPenalty + actor.spread) *
      (actor.scoped ? 0.22 : 1) *
      botAccuracy;
    if (spread > 0) {
      const right = new THREE.Vector3().crossVectors(direction, new THREE.Vector3(0, 1, 0)).normalize();
      const up = new THREE.Vector3().crossVectors(right, direction).normalize();
      direction
        .addScaledVector(right, randomRange(-spread, spread))
        .addScaledVector(up, randomRange(-spread, spread))
        .normalize();
    }

    const result = this.performHitscan(actor, origin, direction, weapon.range);
    const muzzlePosition = new THREE.Vector3();
    actor.muzzle.getWorldPosition(muzzlePosition);
    this.spawnTracer(muzzlePosition, result.end, weaponId);
    this.spawnMuzzleFlash(muzzlePosition, weaponId);

    const recoilScale = actor.scoped ? 0.58 : 1;
    actor.recoilOffset = Math.min(0.18, actor.recoilOffset + weapon.recoil * recoilScale * randomRange(0.82, 1.18));
    actor.spread = Math.min(0.075, actor.spread + weapon.recoil * 0.48);
    if (actor.id === this.playerActorId) this.viewKick = Math.min(0.16, this.viewKick + weapon.recoil * 2.2);

    const listener = this.getCameraActor();
    const distance = listener ? listener.position.distanceTo(actor.position) : 0;
    this.audio.shot(weaponId, distance);

    if (result.actor && result.zone) {
      this.damageActor(result.actor, actor, weapon, result.zone);
      if (actor.id === this.playerActorId || actor.id === this.spectatedId) {
        this.hitMarkerUntil = this.gameTime + (result.zone === 'head' ? 0.24 : 0.15);
        this.audio.hit(result.zone === 'head');
      }
    }
  }

  private performHitscan(actor: Actor, origin: THREE.Vector3, direction: THREE.Vector3, range: number): HitscanResult {
    this.scene.updateMatrixWorld(true);
    this.raycaster.set(origin, direction);
    this.raycaster.near = 0.02;
    this.raycaster.far = range;
    const targets: THREE.Object3D[] = [...this.world.shootables];
    for (const candidate of this.actors) {
      if (!candidate.alive || candidate.team === actor.team) continue;
      targets.push(...candidate.hitMeshes);
    }
    const intersections = this.raycaster.intersectObjects(targets, true);
    for (const intersection of intersections) {
      if (intersection.object.userData.worldSolid) {
        this.spawnImpact(intersection.point);
        return { end: intersection.point.clone(), actor: null, zone: null };
      }
      const targetId = intersection.object.userData.actorId as string | undefined;
      const zone = intersection.object.userData.hitZone as HitZone | undefined;
      if (targetId && zone) {
        const target = this.actorById.get(targetId);
        if (target?.alive) return { end: intersection.point.clone(), actor: target, zone };
      }
    }
    return { end: origin.clone().addScaledVector(direction, range), actor: null, zone: null };
  }

  private damageActor(victim: Actor, attacker: Actor, weapon: (typeof WEAPONS)[WeaponId], zone: HitZone): void {
    if (!victim.alive || victim.team === attacker.team) return;
    const zoneMultiplier = zone === 'head' ? 2 : HIT_ZONE_MULTIPLIERS[zone];
    const rawDamage = weapon.damage * zoneMultiplier;
    const armorAbsorbed = victim.armor > 0 && zone !== 'legs' ? Math.min(victim.armor, rawDamage * 0.12) : 0;
    const damage = rawDamage - armorAbsorbed * 0.88;
    victim.armor = Math.max(0, victim.armor - armorAbsorbed);
    victim.health = Math.max(0, victim.health - damage);
    victim.damageFlashUntil = this.gameTime + 0.18;
    victim.lastAttackerId = attacker.id;
    if (victim.ai.state === 'plant' || victim.ai.state === 'defuse') victim.ai.channelProgress = 0;
    if (victim.id === this.playerActorId) {
      this.damageFlashUntil = this.gameTime + 0.32;
      this.defuseActive = false;
      this.bomb.defuseProgress = Math.max(0, this.bomb.defuseProgress - 0.8);
    }
    if (victim.health <= 0) this.killActor(victim, attacker, weapon.id, zone === 'head');
  }

  private killActor(victim: Actor, attacker: Actor, weapon: WeaponId, headshot: boolean): void {
    if (!victim.alive) return;
    victim.alive = false;
    victim.health = 0;
    victim.deaths += 1;
    victim.velocity.set(0, 0, 0);
    victim.scoped = false;
    victim.reloading = false;
    victim.ai.state = 'dead';
    victim.ai.targetId = null;
    attacker.kills += 1;
    this.killfeed.unshift({
      id: this.nextKillfeedId++,
      killer: attacker.name,
      victim: victim.name,
      killerTeam: attacker.team,
      victimTeam: victim.team,
      weapon,
      headshot,
      time: this.gameTime,
    });
    this.killfeed = this.killfeed.slice(0, 6);

    if (this.bomb.state === 'carried' && this.bomb.carrierId === victim.id) {
      this.bomb.state = 'dropped';
      this.bomb.carrierId = null;
      this.bomb.position.copy(victim.position);
      this.bomb.position.y = 0;
      this.bomb.mesh.position.copy(this.bomb.position);
      this.bomb.mesh.visible = true;
      this.notify('C4 已掉落');
    }

    if (attacker.id === this.playerActorId || attacker.id === this.spectatedId) this.audio.kill();
    if (victim.id === this.playerActorId) {
      this.mouseFire = false;
      this.scopeHeld = false;
      this.spectatedId = this.actors.find((actor) => actor.team === victim.team && actor.alive)?.id ?? null;
      this.notify('你已阵亡 · Q 切换队友 · 空格接管');
    }
  }

  private spawnMuzzleFlash(position: THREE.Vector3, weaponId: WeaponId): void {
    const heavy = weaponId === 'awp' || weaponId === 'ak47' || weaponId === 'deagle';
    const flash = new THREE.Mesh(
      new THREE.SphereGeometry(heavy ? 0.11 : 0.07, 6, 5),
      new THREE.MeshBasicMaterial({ color: 0xffcf70, transparent: true, opacity: 0.95, depthWrite: false }),
    );
    flash.position.copy(position);
    flash.scale.set(1, 1, heavy ? 2.8 : 1.8);
    this.scene.add(flash);
    this.effects.push({ object: flash, life: 0.055, maxLife: 0.055, kind: 'flash' });
  }

  private spawnTracer(start: THREE.Vector3, end: THREE.Vector3, weaponId: WeaponId): void {
    const geometry = new THREE.BufferGeometry().setFromPoints([start, end]);
    const line = new THREE.Line(
      geometry,
      new THREE.LineBasicMaterial({
        color: weaponId === 'awp' ? 0xfff1c4 : 0xffc56d,
        transparent: true,
        opacity: weaponId === 'awp' ? 0.9 : 0.55,
        depthWrite: false,
      }),
    );
    this.scene.add(line);
    this.effects.push({ object: line, life: weaponId === 'awp' ? 0.13 : 0.075, maxLife: weaponId === 'awp' ? 0.13 : 0.075, kind: 'tracer' });
  }

  private spawnImpact(position: THREE.Vector3): void {
    const impact = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 5, 4),
      new THREE.MeshBasicMaterial({ color: 0xe5c68d, transparent: true, opacity: 0.75, depthWrite: false }),
    );
    impact.position.copy(position);
    this.scene.add(impact);
    this.effects.push({ object: impact, life: 0.18, maxLife: 0.18, kind: 'impact' });
  }

  private updateEffects(delta: number): void {
    for (let index = this.effects.length - 1; index >= 0; index -= 1) {
      const effect = this.effects[index];
      effect.life -= delta;
      const alpha = Math.max(0, effect.life / effect.maxLife);
      if (effect.object instanceof THREE.Mesh || effect.object instanceof THREE.Line) {
        const materials = Array.isArray(effect.object.material) ? effect.object.material : [effect.object.material];
        for (const effectMaterial of materials) {
          (effectMaterial as THREE.MeshBasicMaterial).opacity = alpha;
        }
      }
      if (effect.kind === 'explosion') {
        const scale = 1 + (1 - alpha) * 11;
        effect.object.scale.setScalar(scale);
        if (effect.light) effect.light.intensity = alpha * 18;
      }
      if (effect.life <= 0) {
        this.scene.remove(effect.object);
        if (effect.object instanceof THREE.Mesh || effect.object instanceof THREE.Line) {
          effect.object.geometry.dispose();
          const materials = Array.isArray(effect.object.material) ? effect.object.material : [effect.object.material];
          materials.forEach((effectMaterial) => effectMaterial.dispose());
        }
        this.effects.splice(index, 1);
      }
    }
  }

  private refreshViewModel(): void {
    const actor = this.getPlayerActor();
    const weaponId = actor.weapons[actor.currentSlot] ?? 'knife';
    if (this.viewModelWeapon === weaponId && this.viewModel) return;
    if (this.viewModel) {
      this.camera.remove(this.viewModel);
      disposeObject(this.viewModel);
    }
    this.viewModel = createViewModel(weaponId);
    this.viewModelWeapon = weaponId;
    this.camera.add(this.viewModel);
  }

  private updateActorVisuals(delta: number): void {
    for (const actor of this.actors) {
      actor.model.position.copy(actor.position);
      actor.model.rotation.y = actor.yaw;
      if (actor.alive) {
        actor.model.rotation.z = THREE.MathUtils.damp(actor.model.rotation.z, 0, 10, delta);
        const swing = actor.moving && actor.grounded ? Math.sin(this.gameTime * 10 + actor.slot) * 0.55 : 0;
        actor.leftLeg.rotation.x = THREE.MathUtils.damp(actor.leftLeg.rotation.x, swing, 14, delta);
        actor.rightLeg.rotation.x = THREE.MathUtils.damp(actor.rightLeg.rotation.x, -swing, 14, delta);
        actor.leftArm.rotation.x = 1.3 + Math.sin(this.gameTime * 2 + actor.slot) * 0.018;
        actor.rightArm.rotation.x = 1.48;
        actor.weaponMount.rotation.x = THREE.MathUtils.damp(actor.weaponMount.rotation.x, actor.pitch * 0.55, 12, delta);
      } else {
        actor.model.rotation.z = THREE.MathUtils.damp(actor.model.rotation.z, actor.slot % 2 === 0 ? Math.PI / 2 : -Math.PI / 2, 5, delta);
        actor.model.position.y = Math.max(0.12, actor.model.position.y - delta * 0.4);
      }
      const hidden = actor.id === this.playerActorId && actor.alive;
      actor.model.visible = !hidden;
    }
  }

  private updateCamera(delta: number): void {
    if (this.phase === 'menu') {
      const angle = this.previewTime * 0.045;
      this.camera.position.set(Math.cos(angle) * 62, 31 + Math.sin(this.previewTime * 0.12) * 2, Math.sin(angle) * 62);
      this.camera.lookAt(0, 0, 0);
      this.camera.fov = THREE.MathUtils.damp(this.camera.fov, 54, 4, delta);
      this.camera.updateProjectionMatrix();
      if (this.viewModel) this.viewModel.visible = false;
      return;
    }

    const cameraActor = this.getCameraActor();
    if (!cameraActor) {
      const player = this.getPlayerActor();
      this.camera.position.copy(player.position).add(new THREE.Vector3(0, 2.4, 0));
      this.camera.rotation.set(-0.35, player.yaw, 0, 'YXZ');
      if (this.viewModel) this.viewModel.visible = false;
      return;
    }

    const isFirstPerson = cameraActor.id === this.playerActorId;
    const speed = Math.hypot(cameraActor.velocity.x, cameraActor.velocity.z);
    const bob = cameraActor.alive && cameraActor.grounded && speed > 0.4 ? Math.sin(cameraActor.stepDistance * 5.2) * 0.032 : 0;
    this.camera.position.copy(cameraActor.position).add(new THREE.Vector3(0, EYE_HEIGHT + bob, 0));
    this.camera.rotation.set(cameraActor.pitch, cameraActor.yaw, 0, 'YXZ');
    const targetFov = isFirstPerson && cameraActor.scoped ? 24 : 75;
    this.camera.fov = THREE.MathUtils.damp(this.camera.fov, targetFov, cameraActor.scoped ? 16 : 10, delta);
    this.camera.updateProjectionMatrix();

    if (this.viewModel) {
      this.viewModel.visible = isFirstPerson && cameraActor.alive && !cameraActor.scoped && !this.buyOpen;
      this.viewKick = THREE.MathUtils.damp(this.viewKick, 0, 13, delta);
      const gun = this.viewModel.userData.gun as THREE.Group;
      gun.position.z = -0.5 + this.viewKick;
      gun.position.y = -0.25 + this.viewKick * 0.28;
      gun.rotation.x = 0.015 + this.viewKick * 1.8;
      this.viewModel.position.y = bob * 0.55;
      this.viewModel.position.x = cameraActor.moving ? Math.sin(this.gameTime * 5) * 0.006 : 0;
    }
  }

  private updateSpectatorSelection(): void {
    if (this.spectatedId && this.actorById.get(this.spectatedId)?.alive) return;
    this.spectatedId = this.actors.find((actor) => actor.team === this.playerTeam && actor.alive)?.id ?? null;
  }

  private cycleSpectator(): void {
    const player = this.getPlayerActor();
    if (player.alive) return;
    const teammates = this.actors.filter((actor) => actor.team === this.playerTeam && actor.alive);
    if (teammates.length === 0) return;
    const current = teammates.findIndex((actor) => actor.id === this.spectatedId);
    this.spectatedId = teammates[(current + 1) % teammates.length].id;
    this.emitSnapshot();
  }

  private takeoverSpectated(): void {
    if (!this.spectatedId) return;
    const target = this.actorById.get(this.spectatedId);
    if (!target?.alive) return;
    this.playerActorId = target.id;
    this.spectatedId = null;
    target.viewPitch = target.pitch - target.recoilOffset;
    this.keys.clear();
    this.mouseFire = false;
    this.firePressed = false;
    this.refreshViewModel();
    this.notify(`已接管 ${target.name}`);
    this.emitSnapshot();
  }

  private hasLineOfSight(observer: Actor, target: Actor): boolean {
    if (!observer.alive || !target.alive) return false;
    const origin = observer.position.clone().add(new THREE.Vector3(0, EYE_HEIGHT, 0));
    const targetPoint = target.position.clone().add(new THREE.Vector3(0, 1.25, 0));
    return !this.world.segmentBlocked(origin, targetPoint);
  }

  private findAITarget(actor: Actor, delta: number): Actor | null {
    actor.ai.scanTimer -= delta;
    if (actor.ai.scanTimer > 0) {
      const current = actor.ai.targetId ? this.actorById.get(actor.ai.targetId) : null;
      if (current?.alive && this.hasLineOfSight(actor, current)) return current;
      actor.ai.targetId = null;
      return null;
    }
    actor.ai.scanTimer = randomRange(0.1, 0.16);

    const forward = new THREE.Vector2(-Math.sin(actor.yaw), -Math.cos(actor.yaw));
    let best: Actor | null = null;
    let bestScore = Number.POSITIVE_INFINITY;
    for (const candidate of this.actors) {
      if (!candidate.alive || candidate.team === actor.team) continue;
      const dx = candidate.position.x - actor.position.x;
      const dz = candidate.position.z - actor.position.z;
      const distance = Math.hypot(dx, dz);
      if (distance > 58) continue;
      const dot = distance > 0.01 ? (dx / distance) * forward.x + (dz / distance) * forward.y : 1;
      if (dot < 0.08 && distance > 3.5 && candidate.id !== actor.ai.targetId) continue;
      if (!this.hasLineOfSight(actor, candidate)) continue;
      const score = distance - (candidate.id === actor.ai.targetId ? 9 : 0);
      if (score < bestScore) {
        best = candidate;
        bestScore = score;
      }
    }

    if (best) {
      if (actor.ai.targetId !== best.id) {
        actor.ai.targetId = best.id;
        actor.ai.reactionTimer = randomRange(0.2, 0.48);
        actor.ai.burstRemaining = 0;
        actor.ai.burstPause = randomRange(0.05, 0.2);
      }
      actor.ai.lostTargetTimer = 1.1;
      return best;
    }

    actor.ai.lostTargetTimer -= 0.13;
    if (actor.ai.lostTargetTimer <= 0) actor.ai.targetId = null;
    return null;
  }

  private updateAI(actor: Actor, delta: number): void {
    const target = this.findAITarget(actor, delta);
    const weaponId = actor.weapons[actor.currentSlot] ?? 'knife';
    const weapon = getWeapon(weaponId);

    if (actor.reloading && this.gameTime >= actor.reloadEndsAt) this.finishReload(actor);
    if (weapon.slot !== 'melee' && actor.ammo[weaponId].mag === 0 && actor.ammo[weaponId].reserve > 0 && !actor.reloading) {
      this.reload(actor);
    }

    let wish = new THREE.Vector2();
    if (target) {
      actor.ai.state = 'engage';
      actor.ai.channelProgress = 0;
      const dx = target.position.x - actor.position.x;
      const dz = target.position.z - actor.position.z;
      const distance = Math.max(0.01, Math.hypot(dx, dz));
      const desiredYaw = Math.atan2(-dx, -dz);
      const yawDifference = clampAngle(desiredYaw - actor.yaw);
      actor.yaw += THREE.MathUtils.clamp(yawDifference, -7.5 * delta, 7.5 * delta);
      const targetHeight = distance > 22 ? 1.35 : 1.2;
      const desiredPitch = Math.atan2(target.position.y + targetHeight - (actor.position.y + EYE_HEIGHT), distance);
      actor.viewPitch = THREE.MathUtils.damp(actor.viewPitch, desiredPitch, 9, delta);
      actor.scoped = Boolean(weapon.scoped && distance > 14 && !actor.reloading);
      actor.ai.reactionTimer -= delta;

      actor.ai.strafeTimer -= delta;
      if (actor.ai.strafeTimer <= 0) {
        actor.ai.strafeTimer = randomRange(0.7, 1.7);
        actor.ai.strafeDirection *= -1;
      }

      const toward = distance > (weapon.id === 'awp' ? 28 : 15) ? 0.75 : distance < 7 ? -0.65 : 0;
      const strafe = weapon.id === 'awp' ? 0 : actor.ai.strafeDirection * 0.62;
      const worldX = (dx / distance) * toward + (-dz / distance) * strafe;
      const worldZ = (dz / distance) * toward + (dx / distance) * strafe;
      wish.set(worldX * Math.cos(actor.yaw) - worldZ * Math.sin(actor.yaw), -worldX * Math.sin(actor.yaw) - worldZ * Math.cos(actor.yaw));

      actor.ai.burstPause -= delta;
      if (actor.ai.burstPause <= 0 && actor.ai.burstRemaining <= 0) {
        actor.ai.burstRemaining =
          weapon.id === 'awp'
            ? 1
            : weapon.slot === 'secondary'
              ? weapon.id === 'deagle'
                ? 1
                : 2
              : Math.floor(randomRange(4, 8));
      }
      if (
        actor.ai.reactionTimer <= 0 &&
        actor.ai.burstPause <= 0 &&
        actor.ai.burstRemaining > 0 &&
        Math.abs(yawDifference) < 0.16 &&
        !actor.reloading
      ) {
        const headshot = Math.random() < (weapon.id === 'awp' ? 0.24 : 0.09);
        const aimPoint = target.position.clone().add(
          new THREE.Vector3(
            Math.sin(this.gameTime * 2.1 + actor.slot) * 0.08,
            headshot ? 1.9 : 1.32 + Math.cos(this.gameTime * 2.7 + actor.slot) * 0.08,
            0,
          ),
        );
        const aimDirection = aimPoint.sub(actor.position.clone().add(new THREE.Vector3(0, EYE_HEIGHT, 0))).normalize();
        this.fireWeapon(actor, aimDirection);
        actor.ai.burstRemaining -= 1;
        if (actor.ai.burstRemaining <= 0) {
          actor.ai.burstPause = randomRange(
            weapon.id === 'awp' ? 1.0 : weapon.slot === 'secondary' ? 0.18 : 0.22,
            weapon.id === 'awp' ? 1.5 : weapon.slot === 'secondary' ? 0.38 : 0.48,
          );
        }
      }
      this.moveActor(actor, wish, delta, false, false);
      return;
    }

    actor.scoped = false;
    const objective = this.getAIObjective(actor);
    actor.ai.state = objective.state;

    if (objective.state === 'plant') {
      actor.ai.channelProgress += delta;
      this.plantActive = true;
      actor.viewPitch = THREE.MathUtils.damp(actor.viewPitch, 0.45, 5, delta);
      if (actor.ai.channelProgress >= PLANT_DURATION) this.plantBomb(actor, objective.site!);
      this.moveActor(actor, new THREE.Vector2(), delta, false, false);
      return;
    }

    if (objective.state === 'defuse') {
      actor.ai.channelProgress += delta;
      this.defuseActive = true;
      this.bomb.defuseProgress = Math.max(this.bomb.defuseProgress, actor.ai.channelProgress);
      actor.viewPitch = THREE.MathUtils.damp(actor.viewPitch, 0.5, 5, delta);
      if (this.bomb.defuseProgress >= DEFUSE_DURATION) this.defuseBomb();
      this.moveActor(actor, new THREE.Vector2(), delta, false, false);
      return;
    }

    actor.ai.channelProgress = 0;
    wish = this.navigateAI(actor, objective.point, delta, objective.state === 'advance');
    this.moveActor(actor, wish, delta, objective.state === 'advance' && wish.length() > 0.8, false);
  }

  private getAIObjective(actor: Actor): { point: THREE.Vector2; state: Actor['ai']['state']; site?: 'A' | 'B' } {
    if (actor.team === 'T') {
      if (this.bomb.state === 'planted') {
        const angle = (actor.slot / 5) * Math.PI * 2;
        const point = this.navigation.randomWalkableNear(
          new THREE.Vector2(this.bomb.position.x + Math.cos(angle) * 5.2, this.bomb.position.z + Math.sin(angle) * 5.2),
          2.5,
          Math.random,
        );
        return { point, state: 'defend' };
      }
      const site = this.strategySite;
      const center = site === 'A' ? MAP_REGIONS.aSite : MAP_REGIONS.bSite;
      if (this.bomb.state === 'carried' && this.bomb.carrierId === actor.id) {
        if (this.horizontalDistance(actor.position, center) < 4.7) {
          return { point: new THREE.Vector2(center.x, center.z), state: 'plant', site };
        }
        return { point: new THREE.Vector2(center.x, center.z), state: 'advance', site };
      }
      const offset = new THREE.Vector2(Math.cos(actor.slot * 1.7) * 3.5, Math.sin(actor.slot * 1.7) * 3.5);
      return {
        point: this.navigation.randomWalkableNear(new THREE.Vector2(center.x + offset.x, center.z + offset.y), 2, Math.random),
        state: 'advance',
        site,
      };
    }

    if (this.bomb.state === 'planted') {
      const distance = this.horizontalDistance(actor.position, this.bomb.position);
      if (distance < 2.45) {
        return { point: new THREE.Vector2(this.bomb.position.x, this.bomb.position.z), state: 'defuse' };
      }
      const angle = (actor.slot / 5) * Math.PI * 2;
      return {
        point: this.navigation.randomWalkableNear(
          new THREE.Vector2(this.bomb.position.x + Math.cos(angle) * 1.4, this.bomb.position.z + Math.sin(angle) * 1.4),
          1.2,
          Math.random,
        ),
        state: 'advance',
      };
    }

    const patrols = [
      new THREE.Vector2(MAP_REGIONS.aSite.x, MAP_REGIONS.aSite.z),
      new THREE.Vector2(0, -27),
      new THREE.Vector2(MAP_REGIONS.bSite.x, MAP_REGIONS.bSite.z),
      new THREE.Vector2(MAP_REGIONS.aLong.x, 2),
      new THREE.Vector2(MAP_REGIONS.bTunnels.x, 10),
    ];
    const point = patrols[actor.slot % patrols.length].clone();
    return { point, state: 'patrol' };
  }

  private navigateAI(actor: Actor, destination: THREE.Vector2, delta: number, sprint: boolean): THREE.Vector2 {
    actor.ai.replanTimer -= delta;
    const destinationDistance = Math.hypot(destination.x - actor.position.x, destination.y - actor.position.z);
    if (destinationDistance < 1.05) {
      actor.ai.path = [];
      return new THREE.Vector2();
    }

    if (actor.ai.replanTimer <= 0 || actor.ai.path.length === 0) {
      actor.ai.path = this.navigation.findPath(actor.position, destination);
      actor.ai.pathIndex = 0;
      actor.ai.replanTimer = randomRange(0.85, 1.35);
    }

    let waypoint = destination;
    if (actor.ai.path.length > 0) {
      waypoint = actor.ai.path[Math.min(actor.ai.pathIndex, actor.ai.path.length - 1)];
      const distance = Math.hypot(waypoint.x - actor.position.x, waypoint.y - actor.position.z);
      if (distance < 0.62) {
        actor.ai.pathIndex += 1;
        if (actor.ai.pathIndex >= actor.ai.path.length) {
          actor.ai.path = [];
          return new THREE.Vector2();
        }
        waypoint = actor.ai.path[actor.ai.pathIndex];
      }
    }

    const dx = waypoint.x - actor.position.x;
    const dz = waypoint.y - actor.position.z;
    const length = Math.max(0.001, Math.hypot(dx, dz));
    const worldX = dx / length;
    const worldZ = dz / length;
    const local = new THREE.Vector2(
      worldX * Math.cos(actor.yaw) - worldZ * Math.sin(actor.yaw),
      -worldX * Math.sin(actor.yaw) - worldZ * Math.cos(actor.yaw),
    );
    if (local.lengthSq() > 0.01) {
      const desiredYaw = Math.atan2(-worldX, -worldZ);
      actor.yaw += clampAngle(desiredYaw - actor.yaw) * Math.min(1, delta * (sprint ? 8 : 10));
    }
    return local.lengthSq() > 1 ? local.normalize() : local;
  }

  private plantBomb(actor: Actor, site: 'A' | 'B'): void {
    if (this.bomb.state !== 'carried' || this.bomb.carrierId !== actor.id) return;
    this.bomb.state = 'planted';
    this.bomb.carrierId = null;
    this.bomb.site = site;
    this.bomb.timer = BOMB_DURATION;
    this.bomb.plantProgress = PLANT_DURATION;
    this.bomb.defuseProgress = 0;
    this.bomb.position.copy(actor.position);
    this.bomb.position.y = 0;
    this.bomb.mesh.position.copy(this.bomb.position);
    this.bomb.mesh.visible = true;
    actor.ai.channelProgress = 0;
    actor.ai.state = 'defend';
    this.audio.plant();
    this.notify(`C4 已安放在 ${site} 点 · 引信 ${BOMB_DURATION} 秒`);
    this.emitSnapshot();
  }

  private defuseBomb(): void {
    if (this.bomb.state !== 'planted') return;
    this.bomb.state = 'defused';
    this.bomb.defuseProgress = DEFUSE_DURATION;
    this.bomb.light.intensity = 0;
    this.audio.defused();
    this.finishRound('CT', 'C4 已成功拆除');
  }

  private explodeBomb(): void {
    if (this.bomb.state !== 'planted') return;
    this.bomb.state = 'exploded';
    this.bomb.timer = 0;
    this.audio.explosion();
    this.spawnExplosion(this.bomb.position);
    this.finishRound('T', 'C4 爆炸');
  }

  private spawnExplosion(position: THREE.Vector3): void {
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 20, 14),
      new THREE.MeshBasicMaterial({ color: 0xff7a24, transparent: true, opacity: 0.82, depthWrite: false }),
    );
    sphere.position.copy(position).add(new THREE.Vector3(0, 1.2, 0));
    const light = new THREE.PointLight(0xff6a1a, 18, 38, 2);
    light.position.copy(sphere.position);
    this.scene.add(sphere, light);
    this.effects.push({ object: sphere, light, life: 1.05, maxLife: 1.05, kind: 'explosion' });
    const cameraActor = this.getCameraActor();
    if (cameraActor && cameraActor.position.distanceTo(position) < 28) {
      this.damageFlashUntil = this.gameTime + 0.8;
    }
  }

  private updateBomb(delta: number): void {
    if (this.bomb.state === 'carried') {
      const carrier = this.bomb.carrierId ? this.actorById.get(this.bomb.carrierId) : null;
      if (carrier) this.bomb.position.copy(carrier.position);
      this.bomb.mesh.visible = false;
      return;
    }

    if (this.bomb.state === 'dropped') {
      this.bomb.mesh.visible = true;
      this.bomb.mesh.position.copy(this.bomb.position);
      let nearest: Actor | null = null;
      let nearestDistance = 1.85;
      for (const actor of this.actors) {
        if (!actor.alive || actor.team !== 'T') continue;
        const distance = this.horizontalDistance(actor.position, this.bomb.position);
        if (distance < nearestDistance) {
          nearest = actor;
          nearestDistance = distance;
        }
      }
      if (nearest) {
        this.bomb.state = 'carried';
        this.bomb.carrierId = nearest.id;
        this.bomb.mesh.visible = false;
        if (nearest.id === this.playerActorId) this.notify('已拾取 C4');
      }
      return;
    }

    if (this.bomb.state !== 'planted') return;
    this.bomb.timer = Math.max(0, this.bomb.timer - delta);
    this.bomb.mesh.position.copy(this.bomb.position);
    this.bomb.mesh.visible = true;
    if (!this.defuseActive) this.bomb.defuseProgress = Math.max(0, this.bomb.defuseProgress - delta * 1.4);

    this.bomb.beepTimer -= delta;
    if (this.bomb.beepTimer <= 0) {
      const urgent = this.bomb.timer < 10;
      this.bomb.beepTimer = urgent ? 0.22 : this.bomb.timer < 20 ? 0.46 : 0.92;
      const listener = this.getCameraActor();
      const distance = listener ? listener.position.distanceTo(this.bomb.position) : 100;
      if (distance < 42) this.audio.bombBeep(urgent);
    }
    const pulse = 0.5 + 0.5 * Math.sin(this.gameTime * (this.bomb.timer < 10 ? 28 : 9));
    this.bomb.light.intensity = 0.7 + pulse * 2.6;
    const led = this.bomb.mesh.userData.led as THREE.Mesh | undefined;
    if (led) {
      const ledMaterial = led.material as THREE.MeshStandardMaterial;
      ledMaterial.emissiveIntensity = 1.2 + pulse * 4;
    }
    if (this.bomb.timer <= 0) this.explodeBomb();
  }

  private checkRoundEnd(): void {
    if (this.phase !== 'playing') return;
    const aliveCT = this.actors.filter((actor) => actor.team === 'CT' && actor.alive).length;
    const aliveT = this.actors.filter((actor) => actor.team === 'T' && actor.alive).length;
    if (aliveCT === 0) {
      this.finishRound('T', 'CT 小队已全灭');
    } else if (aliveT === 0 && this.bomb.state !== 'planted') {
      this.finishRound('CT', 'T 小队已全灭，C4 未安放');
    } else if (this.roundTime <= 0 && this.bomb.state !== 'planted') {
      this.finishRound('CT', '回合时间耗尽');
    }
  }

  private finishRound(winner: Team, reason: string): void {
    if (this.phase !== 'playing') return;
    this.phase = 'roundOver';
    this.roundResult = { winner, reason };
    this.roundEndTimer = 5.5;
    if (winner === 'CT') this.scoreCT += 1;
    else this.scoreT += 1;
    this.matchWinner = this.scoreCT >= WIN_SCORE ? 'CT' : this.scoreT >= WIN_SCORE ? 'T' : null;
    this.credits = Math.min(16000, this.credits + (winner === this.playerTeam ? 3250 : 1900));
    this.mouseFire = false;
    this.scopeHeld = false;
    this.audio.roundEnd(winner === this.playerTeam);
    if (document.pointerLockElement) document.exitPointerLock();
    this.emitSnapshot();
  }

  debugStep(seconds: number): void {
    if (this.phase !== 'playing') return;
    const steps = Math.min(60 * 120, Math.ceil(seconds * 60));
    for (let step = 0; step < steps && this.phase === 'playing'; step += 1) this.update(1 / 60);
    this.updateActorVisuals(1 / 60);
    this.updateCamera(1 / 60);
    this.emitSnapshot();
  }

  debugTeleportPlayer(x: number, z: number): void {
    const player = this.getPlayerActor();
    if (!player.alive) return;
    player.position.set(x, 0, z);
    player.velocity.set(0, 0, 0);
    this.emitSnapshot();
  }

  debugState(): {
    phase: GamePhase;
    gameTime: number;
    roundTime: number;
    bomb: { state: Bomb['state']; timer: number; site: Bomb['site']; carrierId: string | null };
    actors: Array<{
      id: string;
      team: Team;
      alive: boolean;
      health: number;
      x: number;
      z: number;
      state: Actor['ai']['state'];
      targetId: string | null;
      pathLength: number;
    }>;
    killfeed: KillfeedEntry[];
  } {
    return {
      phase: this.phase,
      gameTime: this.gameTime,
      roundTime: this.roundTime,
      bomb: {
        state: this.bomb.state,
        timer: this.bomb.timer,
        site: this.bomb.site,
        carrierId: this.bomb.carrierId,
      },
      actors: this.actors.map((actor) => ({
        id: actor.id,
        team: actor.team,
        alive: actor.alive,
        health: actor.health,
        x: actor.position.x,
        z: actor.position.z,
        state: actor.ai.state,
        targetId: actor.ai.targetId,
        pathLength: actor.ai.path.length,
      })),
      killfeed: this.killfeed,
    };
  }

  private notify(message: string): void {
    this.notification = message;
    this.notificationUntil = this.gameTime + 2.8;
  }

  private siteAt(position: THREE.Vector3): 'A' | 'B' | null {
    if (this.horizontalDistance(position, MAP_REGIONS.aSite) <= MAP_REGIONS.aSite.radius) return 'A';
    if (this.horizontalDistance(position, MAP_REGIONS.bSite) <= MAP_REGIONS.bSite.radius) return 'B';
    return null;
  }

  private horizontalDistance(a: THREE.Vector3, b: THREE.Vector3 | { x: number; z: number }): number {
    return Math.hypot(a.x - b.x, a.z - b.z);
  }

  private emitSnapshot(): void {
    if (this.disposed || this.actors.length === 0) return;
    const player = this.getPlayerActor();
    const cameraActor = this.getCameraActor();
    const weaponId = player.weapons[player.currentSlot] ?? 'knife';
    const weapon = getWeapon(weaponId);
    const ammo = player.ammo[weaponId];
    const reloadDuration = weapon.reloadTime;
    const reloadProgress = player.reloading
      ? THREE.MathUtils.clamp(1 - (player.reloadEndsAt - this.gameTime) / reloadDuration, 0, 1)
      : 0;
    const radarActors = this.actors.map((actor) => {
      const visible =
        actor.team === this.playerTeam ||
        Boolean(cameraActor && actor.alive && this.hasLineOfSight(cameraActor, actor));
      return {
        id: actor.id,
        x: actor.position.x,
        z: actor.position.z,
        yaw: actor.yaw,
        team: actor.team,
        alive: actor.alive,
        visible,
        controlled: actor.id === this.playerActorId,
      };
    });

    this.onSnapshot({
      phase: this.phase,
      mode: this.mode,
      playerTeam: this.playerTeam,
      round: this.round,
      roundTime: this.roundTime,
      bombTimer: this.bomb.timer,
      bombState: this.bomb.state,
      bombSite: this.bomb.site,
      scoreCT: this.scoreCT,
      scoreT: this.scoreT,
      health: Math.ceil(player.health),
      armor: Math.ceil(player.armor),
      helmet: player.helmet,
      alive: player.alive,
      ammo: ammo.mag,
      reserve: ammo.reserve,
      weapon: weaponId,
      weaponName: weapon.name,
      slots: SLOT_ORDER.map((slot) => ({
        slot,
        weapon: player.weapons[slot] ?? null,
        active: player.currentSlot === slot,
      })),
      reloading: player.reloading,
      reloadProgress,
      spread: Math.min(1, weapon.spread + (player.moving ? weapon.moveSpread : 0) + player.spread),
      scoped: player.scoped,
      pointerLocked: this.pointerLocked,
      buyOpen: this.buyOpen,
      scoreboardOpen: this.scoreboardOpen,
      credits: this.credits,
      kills: player.kills,
      deaths: player.deaths,
      killfeed: [...this.killfeed],
      radarActors,
      radarWalls: this.world.radarWalls,
      bombPosition:
        this.bomb.state === 'dropped' || this.bomb.state === 'planted'
          ? { x: this.bomb.position.x, z: this.bomb.position.z }
          : null,
      interaction: this.interactionText,
      interactionProgress: this.interactionProgress,
      hitMarker: Math.max(0, this.hitMarkerUntil - this.gameTime),
      damageFlash: Math.max(0, this.damageFlashUntil - this.gameTime),
      roundResult: this.roundResult,
      matchWinner: this.matchWinner,
      spectatingName: this.spectatedId ? this.actorById.get(this.spectatedId)?.name ?? null : null,
      carrierName: this.bomb.carrierId ? this.actorById.get(this.bomb.carrierId)?.name ?? null : null,
      teamRoster: this.actors.map((actor) => ({
        id: actor.id,
        name: actor.name,
        team: actor.team,
        alive: actor.alive,
        kills: actor.kills,
        deaths: actor.deaths,
        controlled: actor.id === this.playerActorId,
      })),
      notification: this.gameTime < this.notificationUntil ? this.notification : null,
    });
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.animationFrame);
    this.resizeObserver.disconnect();
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('mousedown', this.handleMouseDown);
    window.removeEventListener('mouseup', this.handleMouseUp);
    window.removeEventListener('blur', this.handleBlur);
    document.removeEventListener('pointerlockchange', this.handlePointerLockChange);
    this.renderer.domElement.removeEventListener('contextmenu', this.handleContextMenu);
    if (document.pointerLockElement === this.renderer.domElement) document.exitPointerLock();
    this.audio.dispose();
    for (const actor of this.actors) disposeObject(actor.model);
    if (this.viewModel) disposeObject(this.viewModel);
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
