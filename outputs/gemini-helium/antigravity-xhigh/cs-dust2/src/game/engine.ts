import * as THREE from 'three';
import { BotMemory, createBotMemory, pickInitialEntryPos, pickInitialHoldPos, updateBotAI } from './ai';
import { ProceduralAudio } from './audio';
import { createHumanoidRig, HumanoidRig, updateHumanoidRig } from './characterMesh';
import { DUST2_MAP, getBombSiteAt, getCalloutAt, getSurfaceAt } from './mapData';
import {
  EYE_HEIGHT_CROUCH,
  EYE_HEIGHT_STAND,
  getCharacterHitboxes,
  GRAVITY,
  JUMP_VELOCITY,
  PLAYER_HEIGHT_CROUCH,
  PLAYER_HEIGHT_STAND,
  PLAYER_RADIUS,
  raycastHitbox,
  raycastMap,
  resolveWorldCollision,
  sampleCeilingHeight,
  sampleSupportHeight,
} from './physics';
import {
  cloneRepeatMaterial,
  createBombSiteMarkTexture,
  createSiteWallSignTexture,
  getMaterialBank,
} from './textures';
import {
  BombState,
  CombatantState,
  DamageArc,
  HitboxZone,
  HudSnapshot,
  InputState,
  KillfeedItem,
  MatchMode,
  RoundPhase,
  SoundPing,
  Team,
  Vec3,
  WeaponId,
  WeaponSlot,
} from './types';
import { FirstPersonViewmodel } from './viewmodel';
import { BUY_CATALOG, computeWeaponDamage, defaultPistolForTeam, makeWeaponInstance, WEAPONS } from './weapons';

const FIXED_DT = 1 / 60;
const ROUND_TIME_LIVE = 115;
const FREEZE_DURATION = 2.6;
const BOMB_DURATION = 40;
const PLANT_DURATION = 3.2;
const DEFUSE_DURATION = 5.0;
const ROUND_END_DURATION = 4.2;

const T_NAMES = ['Viper', 'Kobra', 'Nomad', 'Reaper', 'Jackal'];
const CT_NAMES = ['Alpha', 'Bravo', 'Ghost', 'Falcon', 'Echo'];

interface TracerFx {
  line: THREE.Line;
  life: number;
  maxLife: number;
}

interface ParticleFx {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  gravity: number;
}

export class Dust2Engine {
  private readonly container: HTMLElement;
  private readonly onHudUpdate: (snap: HudSnapshot) => void;

  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly viewmodel: FirstPersonViewmodel;
  private readonly audio: ProceduralAudio;

  private readonly rigs = new Map<string, HumanoidRig>();
  private readonly botMemories = new Map<string, BotMemory>();
  private readonly tracers: TracerFx[] = [];
  private readonly particles: ParticleFx[] = [];
  private readonly decals: THREE.Mesh[] = [];
  private readonly decalGeo = new THREE.PlaneGeometry(0.11, 0.11);
  private readonly decalMat = new THREE.MeshBasicMaterial({
    color: 0x1a1510,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });

  // C4 world prop
  private readonly bombWorldGroup: THREE.Group;
  private readonly bombWorldLed: THREE.Mesh;
  private readonly bombWorldRing: THREE.Mesh;
  private readonly bombExplosionSphere: THREE.Mesh;
  private readonly bombExplosionLight: THREE.PointLight;
  private explosionAnim = 0;

  // Game state
  private actors: CombatantState[] = [];
  private playerTeam: Team = 'T';
  private playerId = 'p0';
  private controllingId = 'p0';
  private spectateId: string | null = null;
  private deathCamTimer = 0;

  private phase: RoundPhase = 'MENU';
  private roundMode: MatchMode = 'pistol';
  private roundNumber = 1;
  private tScore = 0;
  private ctScore = 0;
  private phaseTimer = 0;
  private roundWinner: Team | null = null;
  private roundEndReason = '';
  private roundTargetSite: 'A' | 'B' = 'A';
  private bomb: BombState = { status: 'carried', carrierId: 'p0' };
  private bombBeepTimer = 0;
  private plantAudioTimer = 0;

  private killfeed: KillfeedItem[] = [];
  private nextKillId = 1;
  private damageArcs: DamageArc[] = [];
  private nextArcId = 1;
  private soundPings: SoundPing[] = [];

  private hitMarkerAlpha = 0;
  private hitMarkerHeadshot = false;
  private killFlashAlpha = 0;
  private damageFlashAlpha = 0;
  private cameraShake = 0;
  private recoilCameraOffset = 0;

  private input: InputState = {
    forward: false,
    back: false,
    left: false,
    right: false,
    jump: false,
    crouch: false,
    walk: false,
    fire: false,
    fireJustPressed: false,
    altFireJustPressed: false,
    reload: false,
    use: false,
  };

  private pointerLocked = false;
  private paused = false;
  private buyMenuOpen = false;
  private scoreboardOpen = false;
  private mouseSensitivity = 0.0021;

  private rafId = 0;
  private lastTimeMs = 0;
  private accumulator = 0;
  private simTime = 0;
  private hudEmitTimer = 0;
  private disposed = false;

  // Event handler refs for clean teardown
  private readonly boundResize: () => void;
  private readonly boundKeyDown: (e: KeyboardEvent) => void;
  private readonly boundKeyUp: (e: KeyboardEvent) => void;
  private readonly boundMouseMove: (e: MouseEvent) => void;
  private readonly boundMouseDown: (e: MouseEvent) => void;
  private readonly boundMouseUp: (e: MouseEvent) => void;
  private readonly boundWheel: (e: WheelEvent) => void;
  private readonly boundContextMenu: (e: MouseEvent) => void;
  private readonly boundPointerLockChange: () => void;

  constructor(container: HTMLElement, onHudUpdate: (snap: HudSnapshot) => void) {
    this.container = container;
    this.onHudUpdate = onHudUpdate;
    this.audio = new ProceduralAudio();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.autoClear = false;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xc8dcf0);
    this.scene.fog = new THREE.FogExp2(0xe2cca4, 0.0046);

    this.camera = new THREE.PerspectiveCamera(75, width / height, 0.08, 280);
    this.viewmodel = new FirstPersonViewmodel(width / height);

    this.buildSkyAndLighting();
    this.buildDust2Geometry();

    // Build 3D Bomb world prop + explosion FX
    this.bombWorldGroup = new THREE.Group();
    const c4Body = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.14, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x6f694b, roughness: 0.78 })
    );
    c4Body.position.y = 0.07;
    c4Body.castShadow = true;
    this.bombWorldGroup.add(c4Body);
    const c4Tape = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.04, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x35312a, roughness: 0.8 })
    );
    c4Tape.position.y = 0.09;
    this.bombWorldGroup.add(c4Tape);
    this.bombWorldLed = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xff2626 })
    );
    this.bombWorldLed.position.set(0.09, 0.155, 0.04);
    this.bombWorldGroup.add(this.bombWorldLed);

    const ringGeo = new THREE.RingGeometry(0.36, 0.44, 24);
    ringGeo.rotateX(-Math.PI / 2);
    this.bombWorldRing = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: 0xffaa22, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
    );
    this.bombWorldRing.position.y = 0.03;
    this.bombWorldGroup.add(this.bombWorldRing);
    this.bombWorldGroup.visible = false;
    this.scene.add(this.bombWorldGroup);

    this.bombExplosionSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 20, 14),
      new THREE.MeshBasicMaterial({ color: 0xff9b38, transparent: true, opacity: 0.0 })
    );
    this.bombExplosionSphere.visible = false;
    this.scene.add(this.bombExplosionSphere);
    this.bombExplosionLight = new THREE.PointLight(0xff8c2b, 0, 60);
    this.scene.add(this.bombExplosionLight);

    // Initialize default actors so background menu shows live Dust2 scene!
    this.spawnMatchActors('T', 'pistol');

    // Bind events
    this.boundResize = this.handleResize.bind(this);
    this.boundKeyDown = this.handleKeyDown.bind(this);
    this.boundKeyUp = this.handleKeyUp.bind(this);
    this.boundMouseMove = this.handleMouseMove.bind(this);
    this.boundMouseDown = this.handleMouseDown.bind(this);
    this.boundMouseUp = this.handleMouseUp.bind(this);
    this.boundWheel = this.handleWheel.bind(this);
    this.boundContextMenu = (e: MouseEvent) => e.preventDefault();
    this.boundPointerLockChange = this.handlePointerLockChange.bind(this);

    window.addEventListener('resize', this.boundResize);
    window.addEventListener('keydown', this.boundKeyDown);
    window.addEventListener('keyup', this.boundKeyUp);
    window.addEventListener('mousemove', this.boundMouseMove);
    this.renderer.domElement.addEventListener('mousedown', this.boundMouseDown);
    window.addEventListener('mouseup', this.boundMouseUp);
    window.addEventListener('wheel', this.boundWheel, { passive: true });
    this.renderer.domElement.addEventListener('contextmenu', this.boundContextMenu);
    document.addEventListener('pointerlockchange', this.boundPointerLockChange);

    // Debug/inspection handle for automated verification & tuning
    (window as unknown as Record<string, unknown>).__DUST2__ = {
      getState: () => ({
        phase: this.phase,
        roundNumber: this.roundNumber,
        tScore: this.tScore,
        ctScore: this.ctScore,
        bomb: this.bomb,
        playerPos: this.getControlledActor()?.pos,
        playerYaw: this.getControlledActor()?.yaw,
        actors: this.actors.map((a) => ({ id: a.id, name: a.name, team: a.team, hp: a.hp, alive: a.isAlive, pos: a.pos, callout: a.callout })),
      }),
      teleportPlayer: (x: number, y: number, z: number, yaw = 0, pitch = 0) => {
        const a = this.getControlledActor();
        if (a) {
          a.pos.x = x; a.pos.y = y; a.pos.z = z;
          a.yaw = yaw; a.pitch = pitch;
          a.vel.x = a.vel.y = a.vel.z = 0;
        }
      },
      equipWeapon: (wid: WeaponId) => {
        const a = this.getControlledActor();
        if (!a) return;
        const w = WEAPONS[wid];
        a.slots[w.slot] = makeWeaponInstance(wid);
        a.activeSlot = w.slot;
        a.drawTimer = 0;
        a.reloading = false;
        this.emitHud();
      },
      toggleScope: () => {
        const a = this.getControlledActor();
        if (!a) return;
        const inst = a.slots[a.activeSlot];
        if (inst && WEAPONS[inst.defId].scoped) {
          a.scopeLevel = ((a.scopeLevel + 1) % 3) as 0 | 1 | 2;
          this.audio.playScope();
          this.emitHud();
        }
      },
      plantNow: (site: 'A' | 'B') => {
        const wp = site === 'A' ? DUST2_MAP.waypoints.a_plant : DUST2_MAP.waypoints.b_plant;
        this.bomb = { status: 'planted', site, x: wp.x, y: wp.y, z: wp.z, timeLeft: BOMB_DURATION, totalTime: BOMB_DURATION };
        this.phase = 'BOMB_PLANTED';
        this.phaseTimer = BOMB_DURATION;
        this.emitHud();
      },
      forceMode: (mode: MatchMode) => {
        this.roundMode = mode;
        this.startNewRound(mode === 'pistol');
      },
      openBuyMenu: (open: boolean) => {
        this.buyMenuOpen = open;
        this.emitHud();
      },
      openScoreboard: (open: boolean) => {
        this.scoreboardOpen = open;
        this.emitHud();
      },
      killSelf: () => {
        const p = this.actors.find((a) => a.id === this.playerId);
        if (p && p.isAlive) {
          this.applyDamage(p, this.actors.find((a) => a.team !== p.team) || p, 999, 'ak47', 'head', false);
        }
      },
      takeOver: () => this.tryTakeOverSpectatedBot(),
    };

    this.lastTimeMs = performance.now();
    this.emitHud();
    this.rafId = requestAnimationFrame(this.loop);
  }

  private buildSkyAndLighting(): void {
    // Procedural warm desert sky dome (no external skybox textures!)
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 4;
    skyCanvas.height = 256;
    const ctx = skyCanvas.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#4d82ba');
    grad.addColorStop(0.38, '#8ab4dc');
    grad.addColorStop(0.56, '#e2d2b8');
    grad.addColorStop(0.68, '#ebd4a7');
    grad.addColorStop(1.0, '#c29f6d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 4, 256);
    const skyTex = new THREE.CanvasTexture(skyCanvas);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(210, 20, 12),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    this.scene.add(skyDome);

    // Subtle sunlit disc
    const sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(8, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xfff5d4, fog: false })
    );
    sunDisc.position.set(110, 118, 70);
    this.scene.add(sunDisc);

    // Crisp Dust2 golden-afternoon sunlight + cool sky bounce!
    const hemi = new THREE.HemisphereLight(0xd9e8f8, 0xb59160, 0.85);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff0cc, 2.05);
    sun.position.set(52, 68, 36);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 10;
    sun.shadow.camera.far = 175;
    sun.shadow.camera.left = -62;
    sun.shadow.camera.right = 62;
    sun.shadow.camera.top = 62;
    sun.shadow.camera.bottom = -62;
    sun.shadow.bias = -0.0005;
    this.scene.add(sun);

    // Soft cool fill so shadow sides remain tactical and readable
    const fill = new THREE.DirectionalLight(0xa7c4e4, 0.48);
    fill.position.set(-48, 30, -40);
    this.scene.add(fill);
  }

  private buildDust2Geometry(): void {
    const bank = getMaterialBank();
    const mapGroup = new THREE.Group();

    // Base outer desert plane so edges never reveal void
    const desertFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(260, 260),
      cloneRepeatMaterial(bank.floor.sand, 42, 42)
    );
    desertFloor.rotation.x = -Math.PI / 2;
    desertFloor.position.y = -1.2;
    desertFloor.receiveShadow = true;
    mapGroup.add(desertFloor);

    // Walkable Floor Slabs
    for (const f of DUST2_MAP.floors) {
      const w = f.xMax - f.xMin;
      const d = f.zMax - f.zMin;
      const thick = f.thickness ?? 1.4;
      const geo = new THREE.BoxGeometry(w, thick, d);
      const mat = cloneRepeatMaterial(bank.floor[f.material], w / 4, d / 4);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set((f.xMin + f.xMax) / 2, f.y - thick / 2, (f.zMin + f.zMax) / 2);
      mesh.receiveShadow = true;
      mapGroup.add(mesh);
    }

    // Walkable Ramps (custom BufferGeometry prism with accurate top slope + side fill!)
    for (const r of DUST2_MAP.ramps) {
      const w = r.xMax - r.xMin;
      const d = r.zMax - r.zMin;
      const bottom = -1.4;
      const yMinXMinZ = r.axis === 'x' ? r.yStart : r.yStart;
      const yMaxXMinZ = r.axis === 'x' ? r.yEnd : r.yStart;
      const yMinXMaxZ = r.axis === 'x' ? r.yStart : r.yEnd;
      const yMaxXMaxZ = r.axis === 'x' ? r.yEnd : r.yEnd;

      const x0 = r.xMin, x1 = r.xMax, z0 = r.zMin, z1 = r.zMax;
      const positions = new Float32Array([
        // Top sloped face (2 tris, CCW facing +Y)
        x0, yMinXMinZ, z0,  x0, yMinXMaxZ, z1,  x1, yMaxXMaxZ, z1,
        x0, yMinXMinZ, z0,  x1, yMaxXMaxZ, z1,  x1, yMaxXMinZ, z0,
        // Side Z=z0
        x0, bottom, z0,     x0, yMinXMinZ, z0,  x1, yMaxXMinZ, z0,
        x0, bottom, z0,     x1, yMaxXMinZ, z0,  x1, bottom, z0,
        // Side Z=z1
        x1, bottom, z1,     x1, yMaxXMaxZ, z1,  x0, yMinXMaxZ, z1,
        x1, bottom, z1,     x0, yMinXMaxZ, z1,  x0, bottom, z1,
        // Side X=x0
        x0, bottom, z1,     x0, yMinXMaxZ, z1,  x0, yMinXMinZ, z0,
        x0, bottom, z1,     x0, yMinXMinZ, z0,  x0, bottom, z0,
        // Side X=x1
        x1, bottom, z0,     x1, yMaxXMinZ, z0,  x1, yMaxXMaxZ, z1,
        x1, bottom, z0,     x1, yMaxXMaxZ, z1,  x1, bottom, z1,
      ]);
      const uvs = new Float32Array([
        0, 0,  0, d / 4,  w / 4, d / 4,
        0, 0,  w / 4, d / 4,  w / 4, 0,
        0, 0, 0, 1, 1, 1,  0, 0, 1, 1, 1, 0,
        0, 0, 0, 1, 1, 1,  0, 0, 1, 1, 1, 0,
        0, 0, 0, 1, 1, 1,  0, 0, 1, 1, 1, 0,
        0, 0, 0, 1, 1, 1,  0, 0, 1, 1, 1, 0,
      ]);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, bank.floor[r.material]);
      mesh.receiveShadow = true;
      mesh.castShadow = true;
      mapGroup.add(mesh);

      // Decorative subtle stair tread lines along ramps
      const steps = Math.max(4, Math.floor((r.axis === 'x' ? w : d) / 0.7));
      const treadMat = new THREE.MeshStandardMaterial({ color: 0x8b7e6b, roughness: 0.92 });
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const y = r.yStart + (r.yEnd - r.yStart) * t;
        const tread =
          r.axis === 'x'
            ? new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, d - 0.1), treadMat)
            : new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, 0.04, 0.14), treadMat);
        tread.position.set(
          r.axis === 'x' ? x0 + w * t : (x0 + x1) / 2,
          y + 0.005,
          r.axis === 'z' ? z0 + d * t : (z0 + z1) / 2
        );
        tread.receiveShadow = true;
        mapGroup.add(tread);
      }
    }

    // Solid Walls, Arches, Roofs & Tactical Crates
    for (const b of DUST2_MAP.solids) {
      const w = b.xMax - b.xMin;
      const h = b.yMax - b.yMin;
      const d = b.zMax - b.zMin;
      const geo = new THREE.BoxGeometry(w, h, d);
      const isCrateLike = b.material === 'crate' || b.material === 'wood' || b.material === 'metal';
      const mat = isCrateLike
        ? bank.wall[b.material]
        : cloneRepeatMaterial(bank.wall[b.material], Math.max(w, d) / 6, h / 6);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set((b.xMin + b.xMax) / 2, (b.yMin + b.yMax) / 2, (b.zMin + b.zMax) / 2);
      mesh.castShadow = b.castShadow !== false;
      mesh.receiveShadow = true;
      mapGroup.add(mesh);

      // Subtle architectural rooftop sandstone trim on major walls for Dust2 authenticity
      if (!b.decorative && b.material === 'sand' && h >= 5.5 && Math.max(w, d) >= 4) {
        const cap = new THREE.Mesh(
          new THREE.BoxGeometry(w + 0.25, 0.28, d + 0.25),
          bank.wall.stone
        );
        cap.position.set((b.xMin + b.xMax) / 2, b.yMax + 0.12, (b.zMin + b.zMax) / 2);
        cap.castShadow = true;
        cap.receiveShadow = true;
        mapGroup.add(cap);
      }
    }

    // Angled Wooden Doors (Mid Doors, Long Doors, B Doors!)
    for (const ob of DUST2_MAP.orientedBoxes) {
      const geo = new THREE.BoxGeometry(ob.halfX * 2, ob.halfY * 2, ob.halfZ * 2);
      const mesh = new THREE.Mesh(geo, bank.wall[ob.material]);
      mesh.position.set(ob.cx, ob.cy, ob.cz);
      mesh.rotation.y = ob.yaw;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mapGroup.add(mesh);
    }

    // Painted Bombsite Ground Decals ('A' and 'B')
    const decalA = new THREE.Mesh(
      new THREE.PlaneGeometry(11.5, 11.5),
      new THREE.MeshBasicMaterial({ map: createBombSiteMarkTexture('A'), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })
    );
    decalA.rotation.x = -Math.PI / 2;
    decalA.position.set(32.5, 2.02, -28.5);
    mapGroup.add(decalA);

    const decalB = new THREE.Mesh(
      new THREE.PlaneGeometry(10.5, 10.5),
      new THREE.MeshBasicMaterial({ map: createBombSiteMarkTexture('B'), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })
    );
    decalB.rotation.x = -Math.PI / 2;
    decalB.position.set(-32.5, 0.02, -22.5);
    mapGroup.add(decalB);

    // Wall signs for instant spatial orientation
    const signA = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.2),
      new THREE.MeshStandardMaterial({ map: createSiteWallSignTexture('A', 'SITE'), roughness: 0.9 })
    );
    signA.position.set(32.5, 5.2, -37.9);
    mapGroup.add(signA);

    const signGoose = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 2.6),
      new THREE.MeshStandardMaterial({ map: createSiteWallSignTexture('G', 'GOOSE'), roughness: 0.9 })
    );
    signGoose.position.set(43.9, 5.1, -34.5);
    signGoose.rotation.y = -Math.PI / 2;
    mapGroup.add(signGoose);

    const signB = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.2),
      new THREE.MeshStandardMaterial({ map: createSiteWallSignTexture('B', 'SITE'), roughness: 0.9 })
    );
    signB.position.set(-33.0, 4.2, -37.9);
    mapGroup.add(signB);

    const signMid = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 2.4),
      new THREE.MeshStandardMaterial({ map: createSiteWallSignTexture('←B', 'A→'), roughness: 0.9 })
    );
    signMid.position.set(0, 6.2, -5.95);
    mapGroup.add(signMid);

    // Hanging warm tunnel lanterns + point lights
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xffe4aa });
    const cordMat = new THREE.MeshStandardMaterial({ color: 0x2b2926 });
    for (const lp of DUST2_MAP.lights) {
      const pl = new THREE.PointLight(lp.color, lp.intensity, lp.distance, 1.5);
      pl.position.set(lp.x, lp.y, lp.z);
      mapGroup.add(pl);

      const cord = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.75, 0.05), cordMat);
      cord.position.set(lp.x, lp.y + 0.45, lp.z);
      mapGroup.add(cord);

      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.32), lampMat);
      bulb.position.set(lp.x, lp.y + 0.04, lp.z);
      mapGroup.add(bulb);
    }

    this.scene.add(mapGroup);
  }

  // ==================== PUBLIC CONTROLS FOR REACT ====================
  public startMatch(team: Team, mode: MatchMode): void {
    this.audio.unlock();
    this.playerTeam = team;
    this.roundMode = mode;
    this.tScore = 0;
    this.ctScore = 0;
    this.roundNumber = 1;
    this.killfeed = [];
    this.paused = false;
    this.buyMenuOpen = false;
    this.scoreboardOpen = false;

    this.spawnMatchActors(team, mode);
    this.startNewRound(mode === 'pistol');
    this.requestPointerLock();
  }

  public resumeGame(): void {
    this.audio.unlock();
    this.paused = false;
    this.buyMenuOpen = false;
    this.requestPointerLock();
    this.emitHud();
  }

  public returnToMenu(): void {
    this.phase = 'MENU';
    this.paused = false;
    this.buyMenuOpen = false;
    this.scoreboardOpen = false;
    if (document.pointerLockElement) document.exitPointerLock();
    this.emitHud();
  }

  public toggleBuyMenu(): void {
    if (this.phase === 'MENU' || this.phase === 'ROUND_END') return;
    this.buyMenuOpen = !this.buyMenuOpen;
    if (this.buyMenuOpen) {
      if (document.pointerLockElement) document.exitPointerLock();
    } else if (!this.paused) {
      this.requestPointerLock();
    }
    this.emitHud();
  }

  public switchRoundMode(mode: MatchMode): void {
    this.roundMode = mode;
    this.buyMenuOpen = false;
    this.startNewRound(mode === 'pistol');
    if (!this.paused) this.requestPointerLock();
    this.emitHud();
  }

  public toggleMute(): void {
    this.audio.setMuted(!this.audio.muted);
    this.emitHud();
  }

  public buyItem(itemId: WeaponId | 'kevlar' | 'helmet'): void {
    const actor = this.getControlledActor();
    if (!actor || !actor.isAlive) return;
    const item = BUY_CATALOG.find((x) => x.id === itemId);
    if (!item) return;

    const isFreeBuy = this.roundMode === 'fullbuy';
    const cost = isFreeBuy ? Math.min(item.price, actor.cash) : item.price;
    if (!isFreeBuy && actor.cash < item.price) return;

    if (itemId === 'kevlar') {
      actor.armor = 100;
      actor.cash = Math.max(0, actor.cash - cost);
    } else if (itemId === 'helmet') {
      actor.armor = 100;
      actor.hasHelmet = true;
      actor.cash = Math.max(0, actor.cash - cost);
    } else {
      const def = WEAPONS[itemId];
      actor.slots[def.slot] = makeWeaponInstance(itemId);
      actor.activeSlot = def.slot;
      actor.reloading = false;
      actor.scopeLevel = 0;
      actor.drawTimer = def.drawTime;
      actor.cash = Math.max(0, actor.cash - cost);
    }
    this.audio.playPickup();
    this.emitHud();
  }

  public requestPointerLock(): void {
    if (this.disposed || this.phase === 'MENU') return;
    const canvas = this.renderer.domElement;
    if (document.pointerLockElement !== canvas && canvas.requestPointerLock) {
      try {
        const res = canvas.requestPointerLock() as unknown as Promise<void> | undefined;
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch {
        // Ignore browser sandbox rejection gracefully
      }
    }
  }

  // ==================== ACTOR & ROUND MANAGEMENT ====================
  private clearRigs(): void {
    for (const r of this.rigs.values()) {
      this.scene.remove(r.root);
    }
    this.rigs.clear();
    this.botMemories.clear();
  }

  private spawnMatchActors(team: Team, mode: MatchMode): void {
    this.clearRigs();
    this.actors = [];
    this.viewmodel.setTeamGloves(team);

    const makeActor = (id: string, name: string, aTeam: Team, isPlayer: boolean, idx: number): CombatantState => {
      const spawns = aTeam === 'T' ? DUST2_MAP.tSpawns : DUST2_MAP.ctSpawns;
      const sp = spawns[idx % spawns.length];
      const pistol = defaultPistolForTeam(aTeam);
      return {
        id,
        name,
        team: aTeam,
        isPlayer,
        isAlive: true,
        pos: { x: sp.x, y: sp.y, z: sp.z },
        vel: { x: 0, y: 0, z: 0 },
        yaw: aTeam === 'T' ? 0 : Math.PI, // T faces North (-Z), CT faces South (+Z)
        pitch: 0,
        grounded: true,
        crouching: false,
        crouchAmount: 0,
        hp: 100,
        maxHp: 100,
        armor: 100,
        hasHelmet: mode === 'fullbuy',
        cash: mode === 'pistol' ? 800 : 8000,
        kills: 0,
        deaths: 0,
        assists: 0,
        damageDealt: 0,
        slots: {
          2: makeWeaponInstance(pistol),
          3: makeWeaponInstance('knife'),
        },
        activeSlot: 2,
        lastSlot: 3,
        fireCooldown: 0,
        reloading: false,
        reloadTimer: 0,
        reloadTotal: 0,
        drawTimer: 0,
        recoilBloom: 0,
        recoilShotIndex: 0,
        lastShotTime: -10,
        scopeLevel: 0,
        walkPhase: 0,
        strideAccum: 0,
        muzzleFlashTimer: 0,
        hitFlashTimer: 0,
        deathTimer: 0,
        deathDir: 1,
        plantingProgress: 0,
        defusingProgress: 0,
        spottedUntil: 0,
        lastSeenPos: null,
        callout: getCalloutAt(sp.x, sp.y, sp.z),
      };
    };

    const tPlayers = 5;
    const ctPlayers = 5;
    let pCounter = 0;

    for (let i = 0; i < tPlayers; i++) {
      const isP = team === 'T' && i === 0;
      const id = isP ? 'p0' : `t_${i}`;
      const name = isP ? '你 (Player)' : T_NAMES[i];
      const actor = makeActor(id, name, 'T', isP, i);
      this.actors.push(actor);
      const rig = createHumanoidRig('T', team === 'T' && !isP);
      this.rigs.set(id, rig);
      this.scene.add(rig.root);
      this.botMemories.set(id, createBotMemory(i, 'A'));
      if (isP) {
        this.playerId = id;
        this.controllingId = id;
      }
      pCounter++;
    }

    for (let i = 0; i < ctPlayers; i++) {
      const isP = team === 'CT' && i === 0;
      const id = isP ? 'p0' : `ct_${i}`;
      const name = isP ? '你 (Player)' : CT_NAMES[i];
      const actor = makeActor(id, name, 'CT', isP, i);
      this.actors.push(actor);
      const rig = createHumanoidRig('CT', team === 'CT' && !isP);
      this.rigs.set(id, rig);
      this.scene.add(rig.root);
      this.botMemories.set(id, createBotMemory(i, 'A'));
      if (isP) {
        this.playerId = id;
        this.controllingId = id;
      }
      pCounter++;
    }
    void pCounter;
  }

  private startNewRound(pistolRound: boolean): void {
    this.roundTargetSite = Math.random() < 0.52 ? 'A' : 'B';
    this.phase = 'FREEZE';
    this.phaseTimer = FREEZE_DURATION;
    this.roundWinner = null;
    this.roundEndReason = '';
    this.controllingId = this.playerId;
    this.spectateId = null;
    this.deathCamTimer = 0;
    this.damageArcs = [];
    this.soundPings = [];
    this.bombWorldGroup.visible = false;
    this.explosionAnim = 0;
    this.bombExplosionSphere.visible = false;
    this.bombExplosionLight.intensity = 0;
    this.recoilCameraOffset = 0;

    // Clear decals
    for (const d of this.decals) this.scene.remove(d);
    this.decals.length = 0;

    let tIdx = 0;
    let ctIdx = 0;
    const tList: CombatantState[] = [];

    for (const a of this.actors) {
      const isT = a.team === 'T';
      const idx = isT ? tIdx++ : ctIdx++;
      const spawns = isT ? DUST2_MAP.tSpawns : DUST2_MAP.ctSpawns;
      const sp = spawns[idx % spawns.length];

      a.isAlive = true;
      a.pos = { x: sp.x, y: sp.y, z: sp.z };
      a.vel = { x: 0, y: 0, z: 0 };
      a.yaw = isT ? 0 : Math.PI;
      a.pitch = 0;
      a.grounded = true;
      a.crouching = false;
      a.crouchAmount = 0;
      a.hp = 100;
      a.fireCooldown = 0;
      a.reloading = false;
      a.reloadTimer = 0;
      a.drawTimer = 0;
      a.recoilBloom = 0;
      a.recoilShotIndex = 0;
      a.scopeLevel = 0;
      a.muzzleFlashTimer = 0;
      a.hitFlashTimer = 0;
      a.deathTimer = 0;
      a.plantingProgress = 0;
      a.defusingProgress = 0;
      a.spottedUntil = 0;
      a.lastSeenPos = null;
      a.callout = getCalloutAt(sp.x, sp.y, sp.z);

      // Loadout rules: Pistol Round vs Full Buy Round
      const pistol = defaultPistolForTeam(a.team);
      if (pistolRound) {
        // Strict CS Round 1 Pistol Round: default pistol ONLY, NO primary, kevlar only (no helmet)
        a.armor = 100;
        a.hasHelmet = false;
        a.cash = 800;
        a.slots = {
          2: makeWeaponInstance(pistol),
          3: makeWeaponInstance('knife'),
        };
        a.activeSlot = 2;
        a.lastSlot = 3;
      } else {
        a.armor = 100;
        a.hasHelmet = true;
        if (a.cash < 4200) a.cash = 4800;

        // Assign distinct iconic CS loadouts so players & bots showcase AK/M4/AWP/Deagle!
        let primary: WeaponId;
        let secondary: WeaponId = pistol;
        if (a.isPlayer) {
          primary = isT ? 'ak47' : 'm4a4';
          secondary = 'deagle';
        } else {
          if (idx === 2) {
            primary = 'awp'; // Dedicated Mid/Long sniper!
            secondary = 'deagle';
          } else {
            primary = isT ? 'ak47' : 'm4a4';
            secondary = idx === 1 ? 'deagle' : pistol;
          }
        }
        a.slots = {
          1: makeWeaponInstance(primary),
          2: makeWeaponInstance(secondary),
          3: makeWeaponInstance('knife'),
        };
        a.activeSlot = 1;
        a.lastSlot = 2;
      }

      // Reset AI tactical memory
      const mem = createBotMemory(idx, this.roundTargetSite);
      mem.holdPos = pickInitialHoldPos(a.team, idx, this.roundTargetSite);
      mem.entryPos = pickInitialEntryPos(a.team, idx, this.roundTargetSite);
      this.botMemories.set(a.id, mem);

      if (isT) tList.push(a);
    }

    // Assign C4 to a T! (Give to player on odd T rounds so player gets to plant directly!)
    const playerIsT = this.playerTeam === 'T';
    const carrier =
      playerIsT && this.roundNumber % 2 === 1
        ? tList[0]
        : tList[Math.floor(Math.random() * tList.length)];
    carrier.slots[4] = makeWeaponInstance('c4');
    this.bomb = { status: 'carried', carrierId: carrier.id };

    this.emitHud();
  }

  private getControlledActor(): CombatantState | undefined {
    return this.actors.find((a) => a.id === this.controllingId);
  }

  private getCameraActor(): CombatantState | undefined {
    const ctrl = this.getControlledActor();
    if (ctrl && ctrl.isAlive) return ctrl;
    if (this.spectateId) {
      const target = this.actors.find((a) => a.id === this.spectateId && a.isAlive);
      if (target) return target;
    }
    return ctrl;
  }

  private isCurrentRoundPistol(): boolean {
    return this.roundMode === 'pistol' && this.roundNumber === 1;
  }

  // ==================== INPUT EVENTS ====================
  private handleResize(): void {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.viewmodel.setAspect(w / h);
  }

  private handlePointerLockChange(): void {
    this.pointerLocked = document.pointerLockElement === this.renderer.domElement;
    if (!this.pointerLocked && this.phase !== 'MENU' && !this.buyMenuOpen) {
      this.paused = true;
    } else if (this.pointerLocked) {
      this.paused = false;
    }
    this.emitHud();
  }

  private handleKeyDown(e: KeyboardEvent): void {
    const code = e.code;
    if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
      e.preventDefault();
    }
    if (this.phase === 'MENU') return;

    if (code === 'KeyW') this.input.forward = true;
    if (code === 'KeyS') this.input.back = true;
    if (code === 'KeyA') this.input.left = true;
    if (code === 'KeyD') this.input.right = true;
    if (code === 'Space') {
      if (this.isSpectating()) {
        this.cycleSpectate(1);
      } else {
        this.input.jump = true;
      }
    }
    if (code === 'ShiftLeft' || code === 'ShiftRight') this.input.walk = true;
    if (code === 'ControlLeft' || code === 'KeyC') this.input.crouch = true;
    if (code === 'KeyR') this.input.reload = true;
    if (code === 'KeyE') {
      if (this.isSpectating()) {
        this.tryTakeOverSpectatedBot();
      } else {
        this.input.use = true;
      }
    }
    if (code === 'KeyB') {
      this.toggleBuyMenu();
    }
    if (code === 'Tab') {
      this.scoreboardOpen = true;
      this.emitHud();
    }
    if (code === 'KeyM') {
      this.toggleMute();
    }
    if (code === 'Digit1') this.switchSlot(1);
    if (code === 'Digit2') this.switchSlot(2);
    if (code === 'Digit3') this.switchSlot(3);
    if (code === 'Digit4') this.switchSlot(4);
    if (code === 'KeyQ') {
      const a = this.getControlledActor();
      if (a && a.isAlive && a.slots[a.lastSlot]) this.switchSlot(a.lastSlot);
    }
  }

  private handleKeyUp(e: KeyboardEvent): void {
    const code = e.code;
    if (code === 'KeyW') this.input.forward = false;
    if (code === 'KeyS') this.input.back = false;
    if (code === 'KeyA') this.input.left = false;
    if (code === 'KeyD') this.input.right = false;
    if (code === 'Space') this.input.jump = false;
    if (code === 'ShiftLeft' || code === 'ShiftRight') this.input.walk = false;
    if (code === 'ControlLeft' || code === 'KeyC') this.input.crouch = false;
    if (code === 'KeyR') this.input.reload = false;
    if (code === 'KeyE') this.input.use = false;
    if (code === 'Tab') {
      this.scoreboardOpen = false;
      this.emitHud();
    }
  }

  private handleMouseMove(e: MouseEvent): void {
    if (!this.pointerLocked || this.paused || this.buyMenuOpen || this.phase === 'MENU') return;
    const actor = this.getControlledActor();
    if (!actor || !actor.isAlive) return;

    const sensScale = actor.scopeLevel === 2 ? 0.28 : actor.scopeLevel === 1 ? 0.52 : 1.0;
    actor.yaw -= e.movementX * this.mouseSensitivity * sensScale;
    actor.pitch -= e.movementY * this.mouseSensitivity * sensScale;
    actor.pitch = Math.max(-1.42, Math.min(1.42, actor.pitch));
    this.viewmodel.addLookSway(e.movementX, e.movementY);
  }

  private handleMouseDown(e: MouseEvent): void {
    this.audio.unlock();
    if (this.phase === 'MENU' || this.buyMenuOpen) return;
    if (!this.pointerLocked) {
      this.requestPointerLock();
      return;
    }

    if (this.isSpectating()) {
      if (e.button === 0) this.cycleSpectate(1);
      if (e.button === 2) this.cycleSpectate(-1);
      return;
    }

    if (e.button === 0) {
      this.input.fire = true;
      this.input.fireJustPressed = true;
    } else if (e.button === 2) {
      this.input.altFireJustPressed = true;
    }
  }

  private handleMouseUp(e: MouseEvent): void {
    if (e.button === 0) this.input.fire = false;
  }

  private handleWheel(e: WheelEvent): void {
    if (!this.pointerLocked || this.buyMenuOpen || this.phase === 'MENU') return;
    const a = this.getControlledActor();
    if (!a || !a.isAlive) return;
    const avail: WeaponSlot[] = ([1, 2, 3, 4] as WeaponSlot[]).filter((s) => Boolean(a.slots[s]));
    if (avail.length <= 1) return;
    const idx = avail.indexOf(a.activeSlot);
    const next = avail[(idx + (e.deltaY > 0 ? 1 : -1) + avail.length) % avail.length];
    this.switchSlot(next);
  }

  private switchSlot(slot: WeaponSlot): void {
    const a = this.getControlledActor();
    if (!a || !a.isAlive || !a.slots[slot] || a.activeSlot === slot) return;
    a.lastSlot = a.activeSlot;
    a.activeSlot = slot;
    a.reloading = false;
    a.scopeLevel = 0;
    const wid = a.slots[slot]!.defId;
    a.drawTimer = WEAPONS[wid].drawTime;
    this.emitHud();
  }

  private isSpectating(): boolean {
    const ctrl = this.getControlledActor();
    return Boolean(this.phase !== 'MENU' && ctrl && !ctrl.isAlive);
  }

  private cycleSpectate(dir: 1 | -1): void {
    const aliveAllies = this.actors.filter((a) => a.team === this.playerTeam && a.isAlive);
    if (aliveAllies.length === 0) return;
    const idx = aliveAllies.findIndex((a) => a.id === this.spectateId);
    const nextIdx = idx === -1 ? 0 : (idx + dir + aliveAllies.length) % aliveAllies.length;
    this.spectateId = aliveAllies[nextIdx].id;
    this.emitHud();
  }

  private tryTakeOverSpectatedBot(): void {
    if (!this.isSpectating() || !this.spectateId) return;
    const target = this.actors.find((a) => a.id === this.spectateId && a.isAlive && a.team === this.playerTeam);
    if (!target) return;
    this.controllingId = target.id;
    this.spectateId = null;
    this.audio.playPickup();
    this.emitHud();
  }

  // ==================== MAIN SIMULATION LOOP ====================
  private readonly loop = (nowMs: number): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);

    const rawDt = (nowMs - this.lastTimeMs) / 1000;
    this.lastTimeMs = nowMs;
    const dt = Math.min(0.05, Math.max(0.001, rawDt));

    this.accumulator += dt;
    while (this.accumulator >= FIXED_DT) {
      this.stepSimulation(FIXED_DT);
      this.accumulator -= FIXED_DT;
    }

    this.renderFrame(dt);

    this.hudEmitTimer += dt;
    if (this.hudEmitTimer >= 0.05) {
      this.hudEmitTimer = 0;
      this.emitHud();
    }
  };

  private stepSimulation(dt: number): void {
    this.simTime += dt;

    // Decay HUD feedbacks
    this.hitMarkerAlpha = Math.max(0, this.hitMarkerAlpha - dt * 4.2);
    this.killFlashAlpha = Math.max(0, this.killFlashAlpha - dt * 2.8);
    this.damageFlashAlpha = Math.max(0, this.damageFlashAlpha - dt * 2.4);
    this.cameraShake *= Math.exp(-dt * 12);
    this.recoilCameraOffset *= Math.exp(-dt * 8.5);
    for (let i = this.damageArcs.length - 1; i >= 0; i--) {
      this.damageArcs[i].alpha -= dt * 1.1;
      if (this.damageArcs[i].alpha <= 0) this.damageArcs.splice(i, 1);
    }
    this.soundPings = this.soundPings.filter((p) => this.simTime - p.time < 1.3);

    // Update FX
    this.updateEffects(dt);

    if (this.phase === 'MENU') {
      // Gentle alive idle animations on menu backdrop
      for (const a of this.actors) {
        const rig = this.rigs.get(a.id);
        if (rig) updateHumanoidRig(rig, a, false, this.simTime, false);
      }
      return;
    }

    // Round phase timer
    if (this.phase === 'FREEZE') {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.phase = 'LIVE';
        this.phaseTimer = ROUND_TIME_LIVE;
      }
    } else if (this.phase === 'LIVE') {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.endRound('CT', '时间耗尽 — CT 防守成功');
      }
    } else if (this.phase === 'BOMB_PLANTED' && this.bomb.status === 'planted') {
      this.bomb.timeLeft -= dt;
      this.phaseTimer = Math.max(0, this.bomb.timeLeft);

      // Escalating C4 countdown beep!
      const urgency = 1 - Math.max(0, this.bomb.timeLeft / this.bomb.totalTime);
      const interval = Math.max(0.095, 1.05 - urgency * 0.96);
      this.bombBeepTimer -= dt;
      if (this.bombBeepTimer <= 0) {
        this.bombBeepTimer = interval;
        const listener = this.getCameraActor();
        if (listener) {
          this.audio.playBombBeep(
            urgency,
            { x: listener.pos.x, y: listener.pos.y + EYE_HEIGHT_STAND, z: listener.pos.z },
            listener.yaw,
            { x: this.bomb.x, y: this.bomb.y, z: this.bomb.z }
          );
        }
      }

      if (this.bomb.timeLeft <= 0) {
        this.detonateBomb();
      }
    } else if (this.phase === 'ROUND_END') {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.roundNumber++;
        this.startNewRound(false); // Round 2+ Full Buy!
      }
    }

    // Find closest alive CT to planted bomb (coordinates who defuses vs who guards!)
    let closestCTId: string | null = null;
    if (this.bomb.status === 'planted') {
      let bestD = Infinity;
      for (const a of this.actors) {
        if (!a.isAlive || a.team !== 'CT' || a.id === this.controllingId) continue;
        const d = Math.hypot(a.pos.x - this.bomb.x, a.pos.z - this.bomb.z);
        if (d < bestD) { bestD = d; closestCTId = a.id; }
      }
    }

    // Step every combatant
    for (const a of this.actors) {
      if (!a.isAlive) {
        a.deathTimer += dt;
        continue;
      }

      a.fireCooldown = Math.max(0, a.fireCooldown - dt);
      a.drawTimer = Math.max(0, a.drawTimer - dt);
      a.muzzleFlashTimer = Math.max(0, a.muzzleFlashTimer - dt);
      a.hitFlashTimer = Math.max(0, a.hitFlashTimer - dt);

      const inst = a.slots[a.activeSlot];
      const def = inst ? WEAPONS[inst.defId] : WEAPONS.knife;

      // Decay weapon recoil bloom
      a.recoilBloom = Math.max(0, a.recoilBloom - def.recoilDecay * dt);
      if (this.simTime - a.lastShotTime > 0.36) {
        a.recoilShotIndex = 0;
      }

      // Reload timer
      if (a.reloading && inst) {
        a.reloadTimer -= dt;
        if (a.reloadTimer <= 0) {
          const needed = def.magSize - inst.ammoInMag;
          const take = Math.min(needed, inst.reserveAmmo);
          inst.ammoInMag += take;
          inst.reserveAmmo -= take;
          a.reloading = false;
          if (a.id === this.controllingId) this.audio.playReload('end', def.id);
        }
      }

      const isControlled = a.id === this.controllingId;
      const frozen = this.phase === 'FREEZE';

      if (isControlled) {
        this.stepPlayerActor(a, dt, frozen);
      } else if (!frozen && this.phase !== 'ROUND_END') {
        this.stepBotActor(a, dt, closestCTId === a.id);
      } else {
        a.vel.x = 0;
        a.vel.z = 0;
      }

      // Update world physics & collisions
      this.integrateActorPhysics(a, dt);

      // Dropped C4 auto-pickup for alive T
      if (this.bomb.status === 'dropped' && a.team === 'T') {
        const d = Math.hypot(a.pos.x - this.bomb.x, a.pos.z - this.bomb.z);
        if (d < 1.65 && Math.abs(a.pos.y - this.bomb.y) < 1.4) {
          a.slots[4] = makeWeaponInstance('c4');
          this.bomb = { status: 'carried', carrierId: a.id };
          if (a.id === this.controllingId) this.audio.playPickup();
        }
      }

      // Player spots enemies inside direct crosshair/camera cone for minimap!
      if (isControlled) {
        this.updatePlayerVisionSpotting(a);
      }

      a.callout = getCalloutAt(a.pos.x, a.pos.y, a.pos.z);
    }

    // Clear one-frame input edges
    this.input.fireJustPressed = false;
    this.input.altFireJustPressed = false;

    // Spectate fallback if controlling player is dead
    if (this.isSpectating()) {
      this.deathCamTimer += dt;
      if (!this.spectateId || !this.actors.some((a) => a.id === this.spectateId && a.isAlive && a.team === this.playerTeam)) {
        const firstAlive = this.actors.find((a) => a.team === this.playerTeam && a.isAlive);
        this.spectateId = firstAlive ? firstAlive.id : null;
      }
    }

    // Check round win conditions (live or bomb planted)
    if (this.phase === 'LIVE' || this.phase === 'BOMB_PLANTED') {
      const tAlive = this.actors.filter((a) => a.team === 'T' && a.isAlive).length;
      const ctAlive = this.actors.filter((a) => a.team === 'CT' && a.isAlive).length;
      if (ctAlive === 0) {
        this.endRound('T', 'CT 阵营全员阵亡 — T 阵营获胜');
      } else if (tAlive === 0 && this.phase === 'LIVE') {
        this.endRound('CT', 'T 阵营全员阵亡 — CT 阵营获胜');
      }
    }

    // Sync 3D character rigs
    const camActor = this.getCameraActor();
    for (const a of this.actors) {
      const rig = this.rigs.get(a.id);
      if (!rig) continue;
      const isHiddenFirstPerson = camActor?.id === a.id && a.isAlive;
      rig.root.visible = !isHiddenFirstPerson;
      const hasBomb = this.bomb.status === 'carried' && this.bomb.carrierId === a.id;
      const showPip = a.team === this.playerTeam && a.id !== this.controllingId;
      updateHumanoidRig(rig, a, hasBomb, this.simTime, showPip);
    }

    // Sync 3D dropped/planted bomb prop
    if (this.bomb.status === 'dropped' || this.bomb.status === 'planted') {
      this.bombWorldGroup.visible = true;
      this.bombWorldGroup.position.set(this.bomb.x, this.bomb.y, this.bomb.z);
      const isPlanted = this.bomb.status === 'planted';
      const blinkRate =
        this.bomb.status === 'planted'
          ? 6 + (1 - Math.max(0, this.bomb.timeLeft / this.bomb.totalTime)) * 28
          : 3.5;
      this.bombWorldLed.visible = Math.sin(this.simTime * blinkRate) > 0;
      const ringMat = this.bombWorldRing.material as THREE.MeshBasicMaterial;
      ringMat.color.setHex(isPlanted ? 0xff3232 : 0xffbe22);
      const pulse = 1 + Math.sin(this.simTime * 5) * 0.16;
      this.bombWorldRing.scale.setScalar(pulse);
    } else {
      this.bombWorldGroup.visible = false;
    }

    // Explosion fireball animation
    if (this.explosionAnim > 0) {
      this.explosionAnim = Math.max(0, this.explosionAnim - dt);
      const p = 1 - this.explosionAnim / 1.4;
      this.bombExplosionSphere.visible = true;
      const radius = 2 + p * 22;
      this.bombExplosionSphere.scale.setScalar(radius);
      (this.bombExplosionSphere.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (1 - p) * 0.85);
      this.bombExplosionLight.intensity = Math.max(0, (1 - p) * 120);
    } else {
      this.bombExplosionSphere.visible = false;
      this.bombExplosionLight.intensity = 0;
    }
  }

  private stepPlayerActor(a: CombatantState, dt: number, frozen: boolean): void {
    const inst = a.slots[a.activeSlot];
    const def = inst ? WEAPONS[inst.defId] : WEAPONS.knife;

    if (this.paused || this.buyMenuOpen) {
      a.vel.x *= 0.8;
      a.vel.z *= 0.8;
      return;
    }

    // Handle planting / defusing with E (or firing C4 on site!)
    const isPlantingKey =
      (this.input.use || (def.id === 'c4' && this.input.fire)) &&
      this.bomb.status === 'carried' &&
      this.bomb.carrierId === a.id &&
      this.phase === 'LIVE';
    const isDefusingKey = this.input.use && this.bomb.status === 'planted' && a.team === 'CT';

    if (!frozen && isPlantingKey && getBombSiteAt(a.pos.x, a.pos.y, a.pos.z)) {
      a.plantingProgress += dt / PLANT_DURATION;
      a.vel.x = 0; a.vel.z = 0;
      this.plantAudioTimer -= dt;
      if (this.plantAudioTimer <= 0) {
        this.plantAudioTimer = 0.42;
        this.audio.playPlantKeypad();
      }
      if (a.plantingProgress >= 1) {
        this.completeBombPlant(a);
      }
      return;
    } else {
      a.plantingProgress = 0;
    }

    if (!frozen && isDefusingKey && this.bomb.status === 'planted') {
      const dist = Math.hypot(a.pos.x - this.bomb.x, a.pos.z - this.bomb.z);
      if (dist <= 2.35) {
        if (a.defusingProgress === 0) this.audio.playDefuseStart();
        a.defusingProgress += dt / DEFUSE_DURATION;
        a.vel.x = 0; a.vel.z = 0;
        if (a.defusingProgress >= 1) {
          this.completeBombDefuse();
        }
        return;
      }
    }
    a.defusingProgress = 0;

    // Movement input
    a.crouching = this.input.crouch;
    if (!frozen) {
      let fwd = 0;
      let right = 0;
      if (this.input.forward) fwd += 1;
      if (this.input.back) fwd -= 1;
      if (this.input.right) right += 1;
      if (this.input.left) right -= 1;

      const sin = Math.sin(a.yaw);
      const cos = Math.cos(a.yaw);
      let wx = -sin * fwd + cos * right;
      let wz = -cos * fwd - sin * right;
      const len = Math.hypot(wx, wz);
      if (len > 1) { wx /= len; wz /= len; }

      let speed = def.moveSpeed;
      if (a.scopeLevel > 0) speed *= 0.56;
      if (a.crouching) speed *= 0.52;
      else if (this.input.walk) speed *= 0.56;

      const accel = a.grounded ? 14 : 3.2;
      a.vel.x += (wx * speed - a.vel.x) * Math.min(1, accel * dt);
      a.vel.z += (wz * speed - a.vel.z) * Math.min(1, accel * dt);

      if (this.input.jump && a.grounded) {
        a.vel.y = JUMP_VELOCITY;
        a.grounded = false;
      }
    } else {
      a.vel.x = 0;
      a.vel.z = 0;
    }

    // Secondary action: AWP scope or Knife heavy stab!
    if (this.input.altFireJustPressed) {
      if (def.scoped) {
        a.scopeLevel = ((a.scopeLevel + 1) % 3) as 0 | 1 | 2;
        this.audio.playScope();
      } else if (def.category === 'melee' && !frozen && a.fireCooldown <= 0) {
        this.executeMelee(a, true);
      }
    }

    // Reload
    if (this.input.reload && inst && !a.reloading && def.magSize > 1 && inst.ammoInMag < def.magSize && inst.reserveAmmo > 0) {
      this.startReload(a, def.id);
    }

    // Firing
    if (!frozen && def.id !== 'c4') {
      const wantsShot = def.automatic ? this.input.fire : this.input.fireJustPressed;
      if (wantsShot && a.fireCooldown <= 0 && a.drawTimer <= 0 && !a.reloading) {
        if (def.category === 'melee') {
          this.executeMelee(a, false);
        } else if (inst && inst.ammoInMag > 0) {
          this.executeGunShot(a, def.id);
        } else if (inst && inst.ammoInMag === 0 && inst.reserveAmmo > 0) {
          this.startReload(a, def.id);
        }
      }
    }
  }

  private stepBotActor(a: CombatantState, dt: number, isClosestCTToBomb: boolean): void {
    const mem = this.botMemories.get(a.id);
    if (!mem) return;

    const cmd = updateBotAI(a, mem, this.actors, this.bomb, dt, this.simTime, this.roundTargetSite, isClosestCTToBomb);

    if (cmd.wantSlot && a.slots[cmd.wantSlot] && a.activeSlot !== cmd.wantSlot) {
      a.activeSlot = cmd.wantSlot;
      a.reloading = false;
      a.drawTimer = 0.25;
      a.scopeLevel = 0;
    }

    // Smooth yaw/pitch tracking
    let dy = cmd.targetYaw - a.yaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    a.yaw += dy * Math.min(1, dt * 8.5);
    a.pitch += (cmd.targetPitch - a.pitch) * Math.min(1, dt * 8.5);
    a.pitch = Math.max(-1.0, Math.min(1.0, a.pitch));

    a.crouching = cmd.crouch;
    a.scopeLevel = cmd.scopeDesired ? 1 : 0;

    // Planting / defusing AI
    if (cmd.usePlantOrDefuse) {
      a.vel.x = 0; a.vel.z = 0;
      if (a.team === 'T' && this.bomb.status === 'carried' && this.bomb.carrierId === a.id && getBombSiteAt(a.pos.x, a.pos.y, a.pos.z)) {
        a.plantingProgress += dt / PLANT_DURATION;
        if (a.plantingProgress >= 1) this.completeBombPlant(a);
        return;
      }
      if (a.team === 'CT' && this.bomb.status === 'planted') {
        const d = Math.hypot(a.pos.x - this.bomb.x, a.pos.z - this.bomb.z);
        if (d < 2.2) {
          a.defusingProgress += dt / DEFUSE_DURATION;
          if (a.defusingProgress >= 1) this.completeBombDefuse();
          return;
        }
      }
    } else {
      a.plantingProgress = 0;
      a.defusingProgress = 0;
    }

    const inst = a.slots[a.activeSlot];
    const def = inst ? WEAPONS[inst.defId] : WEAPONS.knife;
    const speed = def.moveSpeed * (a.crouching ? 0.52 : 0.88);
    a.vel.x += (cmd.moveDirX * speed - a.vel.x) * Math.min(1, dt * 10);
    a.vel.z += (cmd.moveDirZ * speed - a.vel.z) * Math.min(1, dt * 10);

    if (cmd.reload && inst && !a.reloading && inst.reserveAmmo > 0) {
      this.startReload(a, def.id);
    }

    if (cmd.fire && a.fireCooldown <= 0 && a.drawTimer <= 0 && !a.reloading && inst && inst.ammoInMag > 0 && def.category !== 'melee' && def.id !== 'c4') {
      this.executeGunShot(a, def.id, 1 + (1 - mem.skill) * 1.4);
    }
  }

  private integrateActorPhysics(a: CombatantState, dt: number): void {
    const height = a.crouching ? PLAYER_HEIGHT_CROUCH : PLAYER_HEIGHT_STAND;
    a.crouchAmount += ((a.crouching ? 1 : 0) - a.crouchAmount) * Math.min(1, dt * 12);

    a.pos.x += a.vel.x * dt;
    a.pos.z += a.vel.z * dt;

    // Collide against all solid walls, crates, and angled Mid/Long/B doors!
    resolveWorldCollision(a.pos, PLAYER_RADIUS, height);

    // Vertical gravity & ground/ramp elevation
    a.vel.y -= GRAVITY * dt;
    a.pos.y += a.vel.y * dt;

    // Ceiling clamp (for B Tunnels & Long Doors roofs!)
    const ceil = sampleCeilingHeight(a.pos.x, a.pos.z, a.pos.y);
    if (a.pos.y + height > ceil) {
      a.pos.y = ceil - height;
      if (a.vel.y > 0) a.vel.y = 0;
    }

    // Floor / Ramp / Crate support
    const support = sampleSupportHeight(a.pos.x, a.pos.z, a.pos.y + 0.08);
    if (a.pos.y <= support + 0.02 && a.vel.y <= 0) {
      a.pos.y = support;
      a.vel.y = 0;
      a.grounded = true;
    } else if (a.pos.y > support + 0.25) {
      a.grounded = false;
    } else if (a.grounded && a.pos.y - support <= 0.45 && a.vel.y <= 0) {
      // Stick smoothly going down ramps!
      a.pos.y = support;
      a.vel.y = 0;
    }

    // Safety floor recovery
    if (a.pos.y < -6) {
      a.pos.y = 2.0;
      a.vel.y = 0;
    }

    // Stride animation & footsteps
    const horizSpeed = Math.hypot(a.vel.x, a.vel.z);
    if (a.grounded && horizSpeed > 0.6) {
      a.walkPhase += horizSpeed * dt * 2.1;
      a.strideAccum += horizSpeed * dt;
      if (a.strideAccum >= 2.2) {
        a.strideAccum = 0;
        const quiet = a.crouching || (a.id === this.controllingId && this.input.walk);
        if (!quiet) {
          const surface = getSurfaceAt(a.pos.x, a.pos.y, a.pos.z);
          const cam = this.getCameraActor();
          if (cam) {
            this.audio.playFootstep(
              surface,
              a.id === cam.id,
              { x: cam.pos.x, y: cam.pos.y + EYE_HEIGHT_STAND, z: cam.pos.z },
              cam.yaw,
              a.pos
            );
          }
        }
      }
    }
  }

  private startReload(a: CombatantState, weaponId: WeaponId): void {
    const def = WEAPONS[weaponId];
    a.reloading = true;
    a.reloadTimer = def.reloadTime;
    a.reloadTotal = def.reloadTime;
    a.scopeLevel = 0;
    if (a.id === this.controllingId) {
      this.audio.playReload('start', weaponId);
    }
  }

  private executeMelee(a: CombatantState, heavy: boolean): void {
    const def = WEAPONS.knife;
    a.fireCooldown = heavy ? 0.8 : 0.42;
    a.muzzleFlashTimer = 0.05;

    const cam = this.getCameraActor();
    if (cam) {
      this.audio.playGunshot('knife', a.id === cam.id, cam.pos, cam.yaw, a.pos);
    }
    if (a.id === this.controllingId) this.viewmodel.triggerFire('knife');

    const eye = {
      x: a.pos.x,
      y: a.pos.y + (a.crouching ? EYE_HEIGHT_CROUCH : EYE_HEIGHT_STAND),
      z: a.pos.z,
    };
    const dir = this.aimDir(a.yaw, a.pitch);

    let hitEnemy: CombatantState | null = null;
    let bestT = def.range;
    let hitZone: HitboxZone = 'chest';
    for (const other of this.actors) {
      if (!other.isAlive || other.team === a.team) continue;
      for (const hb of getCharacterHitboxes(other.pos, other.yaw, other.crouchAmount)) {
        const res = raycastHitbox(eye, dir, hb, bestT);
        if (res && res.t < bestT) {
          bestT = res.t;
          hitEnemy = other;
          hitZone = hb.zone;
        }
      }
    }
    if (hitEnemy) {
      const dmg = heavy ? 85 : 55;
      this.applyDamage(hitEnemy, a, dmg, 'knife', hitZone, false);
    }
  }

  private executeGunShot(a: CombatantState, weaponId: WeaponId, botSpreadMult = 1): void {
    const def = WEAPONS[weaponId];
    const inst = a.slots[a.activeSlot];
    if (!inst) return;

    inst.ammoInMag -= 1;
    a.fireCooldown = 60 / def.rpm;
    a.muzzleFlashTimer = 0.065;
    this.soundPings.push({ x: a.pos.x, z: a.pos.z, team: a.team, time: this.simTime });

    const isLocal = a.id === this.controllingId;
    const camActor = this.getCameraActor();
    if (camActor) {
      this.audio.playGunshot(
        def.soundType,
        isLocal,
        { x: camActor.pos.x, y: camActor.pos.y + EYE_HEIGHT_STAND, z: camActor.pos.z },
        camActor.yaw,
        a.pos
      );
    }

    // Calculate live spread from movement, crouching, airborne, scope, and recoil bloom
    const speed = Math.hypot(a.vel.x, a.vel.z);
    let spread = def.scoped && a.scopeLevel > 0 ? (def.scopedSpread ?? 0.001) : def.baseSpread;
    if (!a.grounded) spread += def.airSpread;
    else if (speed > 0.7) spread += def.moveSpread * Math.min(1, speed / def.moveSpeed);
    if (a.crouching) spread *= def.crouchMult;
    spread += a.recoilBloom;
    spread *= botSpreadMult;

    // Recoil pattern kick + bloom escalation
    const patIdx = Math.min(a.recoilShotIndex, def.recoilPattern.length - 1);
    const pat = def.recoilPattern[patIdx] ?? [0, 0];
    const shotYaw = a.yaw + pat[0] * def.recoilYawSpread + (Math.random() - 0.5) * spread * 2;
    const shotPitch = a.pitch + pat[1] * def.recoilPitchKick * 0.45 + (Math.random() - 0.5) * spread * 1.8;

    a.recoilBloom = Math.min(def.recoilMax, a.recoilBloom + def.recoilPerShot);
    a.recoilShotIndex += 1;
    a.lastShotTime = this.simTime;

    // Noticeable camera kick for player (AK kicks hard, M4 smooth, AWP punches!)
    if (isLocal) {
      a.pitch = Math.min(1.42, a.pitch + def.recoilPitchKick * 0.55);
      a.yaw += (Math.random() - 0.5) * def.recoilYawSpread * 0.5;
      this.recoilCameraOffset = Math.min(0.11, this.recoilCameraOffset + def.recoilPitchKick * 0.35);
      this.cameraShake = Math.max(this.cameraShake, weaponId === 'awp' ? 0.032 : weaponId === 'ak47' ? 0.011 : 0.005);
      this.viewmodel.triggerFire(weaponId);
      if (weaponId === 'awp' && a.scopeLevel > 0) {
        a.scopeLevel = 0; // Authentic AWP bolt unscope after shot!
      }
    }

    const eye: Vec3 = {
      x: a.pos.x,
      y: a.pos.y + (a.crouching ? EYE_HEIGHT_CROUCH : EYE_HEIGHT_STAND),
      z: a.pos.z,
    };
    const dir = this.aimDir(shotYaw, shotPitch);

    // First trace: full map + opponents
    this.fireBulletSegment(a, eye, dir, weaponId, def.range, 1.0, false);
  }

  private fireBulletSegment(
    shooter: CombatantState,
    origin: Vec3,
    dir: Vec3,
    weaponId: WeaponId,
    maxDist: number,
    penetrationFactor: number,
    isWallbang: boolean
  ): void {
    const def = WEAPONS[weaponId];
    const mapHit = raycastMap(origin, dir, maxDist);
    let wallT = mapHit ? mapHit.t : maxDist;

    // Hitbox test against all opposing alive combatants
    let bestEnemy: CombatantState | null = null;
    let bestZone: HitboxZone = 'chest';
    let bestHitPoint: Vec3 | null = null;
    let bestT = wallT;

    for (const target of this.actors) {
      if (!target.isAlive || target.team === shooter.team) continue;
      // Fast coarse distance reject
      const cdx = target.pos.x - origin.x;
      const cdz = target.pos.z - origin.z;
      if (cdx * cdx + cdz * cdz > (bestT + 1.5) * (bestT + 1.5)) continue;

      const hitboxes = getCharacterHitboxes(target.pos, target.yaw, target.crouchAmount, target.walkPhase);
      for (const hb of hitboxes) {
        const res = raycastHitbox(origin, dir, hb, bestT);
        if (res && res.t < bestT) {
          bestT = res.t;
          bestEnemy = target;
          bestZone = hb.zone;
          bestHitPoint = res.point;
        }
      }
    }

    // Visual tracer origin slightly right-below camera for local shot
    const tracerStart =
      shooter.id === this.controllingId
        ? {
            x: origin.x + Math.cos(shooter.yaw) * 0.18 + dir.x * 0.5,
            y: origin.y - 0.1 + dir.y * 0.5,
            z: origin.z - Math.sin(shooter.yaw) * 0.18 + dir.z * 0.5,
          }
        : {
            x: origin.x + dir.x * 0.65,
            y: origin.y - 0.15 + dir.y * 0.65,
            z: origin.z + dir.z * 0.65,
          };

    if (bestEnemy && bestHitPoint) {
      const dmgRes = computeWeaponDamage(
        def,
        bestZone,
        bestEnemy.armor,
        bestEnemy.hasHelmet,
        penetrationFactor
      );
      if (dmgRes.armorDamage > 0) {
        bestEnemy.armor = Math.max(0, bestEnemy.armor - dmgRes.armorDamage);
      }
      this.spawnTracer(tracerStart, bestHitPoint, weaponId === 'awp' ? 0xfff0b0 : 0xffcf78);
      this.spawnImpactParticles(bestHitPoint, { x: -dir.x, y: -dir.y, z: -dir.z }, 0xb82420, 6);
      this.applyDamage(bestEnemy, shooter, dmgRes.hpDamage, weaponId, bestZone, isWallbang);
      return;
    }

    if (mapHit) {
      this.spawnTracer(tracerStart, mapHit.point, weaponId === 'awp' ? 0xfff0b0 : 0xffd888);
      const isWood = mapHit.material === 'wood' || mapHit.material === 'crate';
      this.spawnImpactParticles(
        mapHit.point,
        mapHit.normal,
        isWood ? 0x9b6b3e : mapHit.material === 'metal' ? 0xffe49e : 0xcfb284,
        5
      );
      this.addBulletDecal(mapHit.point, mapHit.normal);

      const cam = this.getCameraActor();
      if (cam) {
        this.audio.playBulletImpact(
          mapHit.material,
          { x: cam.pos.x, y: cam.pos.y + EYE_HEIGHT_STAND, z: cam.pos.z },
          cam.yaw,
          mapHit.point
        );
      }

      // Authentic Dust2 wooden Mid Doors penetration (wallbang)!
      if (mapHit.penetrable && !isWallbang && def.penetrationPower > 0.2) {
        const exitOrigin: Vec3 = {
          x: mapHit.point.x + dir.x * 0.42,
          y: mapHit.point.y + dir.y * 0.42,
          z: mapHit.point.z + dir.z * 0.42,
        };
        this.fireBulletSegment(shooter, exitOrigin, dir, weaponId, maxDist - mapHit.t, def.penetrationPower, true);
      }
    } else {
      const endPoint = { x: origin.x + dir.x * maxDist, y: origin.y + dir.y * maxDist, z: origin.z + dir.z * maxDist };
      this.spawnTracer(tracerStart, endPoint, 0xffd888);
    }
  }

  private applyDamage(
    victim: CombatantState,
    attacker: CombatantState,
    damage: number,
    weaponId: WeaponId | 'c4_blast',
    zone: HitboxZone,
    wallbang: boolean
  ): void {
    if (!victim.isAlive) return;
    victim.hp = Math.max(0, victim.hp - damage);
    victim.hitFlashTimer = 0.14;
    if (attacker.id !== victim.id) attacker.damageDealt += damage;

    const isHeadshot = zone === 'head' && weaponId !== 'c4_blast' && weaponId !== 'knife';

    // Hit confirmation feedback for player shooter
    if (attacker.id === this.controllingId && victim.id !== attacker.id) {
      this.hitMarkerAlpha = 1.0;
      this.hitMarkerHeadshot = isHeadshot;
      this.audio.playHitFeedback(isHeadshot);
    }

    // Directional damage indicator for player victim
    if (victim.id === this.controllingId) {
      this.damageFlashAlpha = Math.min(0.85, this.damageFlashAlpha + 0.45);
      this.cameraShake = Math.max(this.cameraShake, 0.018);
      if (attacker.id !== victim.id) {
        const dx = attacker.pos.x - victim.pos.x;
        const dz = attacker.pos.z - victim.pos.z;
        const worldAngle = Math.atan2(-dx, -dz);
        const rel = worldAngle - victim.yaw;
        this.damageArcs.push({ id: this.nextArcId++, angleRad: rel, alpha: 1.0 });
      }
    }

    if (victim.hp <= 0) {
      victim.isAlive = false;
      victim.deaths += 1;
      victim.deathTimer = 0;
      victim.scopeLevel = 0;
      victim.plantingProgress = 0;
      victim.defusingProgress = 0;
      const forwardX = -Math.sin(victim.yaw);
      const forwardZ = -Math.cos(victim.yaw);
      const hitDot = forwardX * (attacker.pos.x - victim.pos.x) + forwardZ * (attacker.pos.z - victim.pos.z);
      victim.deathDir = hitDot >= 0 ? 1 : -1;

      if (attacker.id !== victim.id) {
        attacker.kills += 1;
        attacker.cash += weaponId === 'c4_blast' ? 0 : WEAPONS[weaponId].killReward;
      }

      if (attacker.id === this.controllingId && victim.id !== attacker.id) {
        this.killFlashAlpha = 1.0;
        this.audio.playKillChime(isHeadshot);
      }

      // Drop C4 if victim carried it!
      if (this.bomb.status === 'carried' && this.bomb.carrierId === victim.id) {
        delete victim.slots[4];
        const groundY = sampleSupportHeight(victim.pos.x, victim.pos.z, victim.pos.y + 0.3);
        this.bomb = { status: 'dropped', x: victim.pos.x, y: groundY, z: victim.pos.z };
      }

      const wName = weaponId === 'c4_blast' ? 'C4 爆炸' : WEAPONS[weaponId].shortName;
      this.killfeed.unshift({
        id: this.nextKillId++,
        killerName: attacker.name,
        killerTeam: attacker.team,
        victimName: victim.name,
        victimTeam: victim.team,
        weaponId,
        weaponName: wName,
        headshot: isHeadshot,
        wallbang,
        timestamp: this.simTime,
      });
      if (this.killfeed.length > 6) this.killfeed.pop();
      this.emitHud();
    }
  }

  private completeBombPlant(carrier: CombatantState): void {
    const site = getBombSiteAt(carrier.pos.x, carrier.pos.y, carrier.pos.z) ?? 'A';
    const groundY = sampleSupportHeight(carrier.pos.x, carrier.pos.z, carrier.pos.y + 0.3);
    delete carrier.slots[4];
    if (carrier.activeSlot === 4) {
      carrier.activeSlot = carrier.slots[1] ? 1 : 2;
    }
    carrier.plantingProgress = 0;
    this.bomb = {
      status: 'planted',
      site,
      x: carrier.pos.x,
      y: groundY,
      z: carrier.pos.z,
      timeLeft: BOMB_DURATION,
      totalTime: BOMB_DURATION,
    };
    this.phase = 'BOMB_PLANTED';
    this.phaseTimer = BOMB_DURATION;
    this.bombBeepTimer = 0.8;
    this.audio.playBombPlanted();
    this.emitHud();
  }

  private completeBombDefuse(): void {
    if (this.bomb.status !== 'planted') return;
    this.bomb = { status: 'defused', x: this.bomb.x, y: this.bomb.y, z: this.bomb.z };
    this.audio.playBombDefused();
    this.endRound('CT', 'C4 已成功拆除 — CT 阵营获胜');
  }

  private detonateBomb(): void {
    if (this.bomb.status !== 'planted') return;
    const bx = this.bomb.x, by = this.bomb.y, bz = this.bomb.z;
    this.bomb = { status: 'exploded', x: bx, y: by, z: bz };

    const cam = this.getCameraActor();
    if (cam) this.audio.playBombExplosion(cam.pos, cam.yaw, { x: bx, y: by, z: bz });

    this.bombExplosionSphere.position.set(bx, by + 0.6, bz);
    this.bombExplosionLight.position.set(bx, by + 3.5, bz);
    this.explosionAnim = 1.4;
    this.cameraShake = 0.14;

    const dummyAttacker = this.actors.find((a) => a.team === 'T')!;
    for (const a of this.actors) {
      if (!a.isAlive) continue;
      const dist = Math.hypot(a.pos.x - bx, a.pos.z - bz);
      if (dist < 24) {
        const dmg = Math.round(Math.max(18, (1 - dist / 24) * 260));
        this.applyDamage(a, dummyAttacker, dmg, 'c4_blast', 'chest', false);
      }
    }
    this.endRound('T', 'C4 爆炸 — T 阵营获胜');
  }

  private endRound(winner: Team, reason: string): void {
    if (this.phase === 'ROUND_END') return;
    this.phase = 'ROUND_END';
    this.phaseTimer = ROUND_END_DURATION;
    this.roundWinner = winner;
    this.roundEndReason = reason;
    if (winner === 'T') this.tScore += 1;
    else this.ctScore += 1;

    for (const a of this.actors) {
      a.cash += a.team === winner ? 3250 : 2100;
    }
    this.audio.playRoundEnd(winner === this.playerTeam);
    this.emitHud();
  }

  private updatePlayerVisionSpotting(player: CombatantState): void {
    if (!player.isAlive) return;
    const eye = { x: player.pos.x, y: player.pos.y + EYE_HEIGHT_STAND, z: player.pos.z };
    for (const other of this.actors) {
      if (!other.isAlive || other.team === player.team) continue;
      const dx = other.pos.x - player.pos.x;
      const dz = other.pos.z - player.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 78) continue;
      const angle = Math.atan2(-dx, -dz);
      let diff = angle - player.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) > 1.05) continue;
      const dir = { x: dx / (dist || 1), y: (other.pos.y + 1.25 - eye.y) / (dist || 1), z: dz / (dist || 1) };
      const hit = raycastMap(eye, dir, dist - 0.35);
      if (!hit) {
        other.spottedUntil = Math.max(other.spottedUntil, this.simTime + 2.4);
        other.lastSeenPos = { x: other.pos.x, y: other.pos.y, z: other.pos.z };
      }
    }
  }

  private aimDir(yaw: number, pitch: number): Vec3 {
    const cp = Math.cos(pitch);
    return {
      x: -Math.sin(yaw) * cp,
      y: Math.sin(pitch),
      z: -Math.cos(yaw) * cp,
    };
  }

  // ==================== VISUAL EFFECTS ====================
  private spawnTracer(start: Vec3, end: Vec3, color: number): void {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(start.x, start.y, start.z),
      new THREE.Vector3(end.x, end.y, end.z),
    ]);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.78 });
    const line = new THREE.Line(geo, mat);
    this.scene.add(line);
    this.tracers.push({ line, life: 0.085, maxLife: 0.085 });
  }

  private spawnImpactParticles(point: Vec3, normal: Vec3, color: number, count: number): void {
    const geo = new THREE.BoxGeometry(0.055, 0.055, 0.055);
    const mat = new THREE.MeshBasicMaterial({ color });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(point.x, point.y, point.z);
      this.scene.add(m);
      this.particles.push({
        mesh: m,
        vel: new THREE.Vector3(
          normal.x * (1.8 + Math.random() * 2.5) + (Math.random() - 0.5) * 3.0,
          normal.y * (1.5 + Math.random() * 2.2) + Math.random() * 2.2,
          normal.z * (1.8 + Math.random() * 2.5) + (Math.random() - 0.5) * 3.0
        ),
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
        gravity: 12,
      });
    }
  }

  private addBulletDecal(point: Vec3, normal: Vec3): void {
    const mesh = new THREE.Mesh(this.decalGeo, this.decalMat);
    mesh.position.set(point.x + normal.x * 0.015, point.y + normal.y * 0.015, point.z + normal.z * 0.015);
    mesh.lookAt(point.x + normal.x * 2, point.y + normal.y * 2, point.z + normal.z * 2);
    this.scene.add(mesh);
    this.decals.push(mesh);
    if (this.decals.length > 64) {
      const old = this.decals.shift()!;
      this.scene.remove(old);
    }
  }

  private updateEffects(dt: number): void {
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const tr = this.tracers[i];
      tr.life -= dt;
      if (tr.life <= 0) {
        this.scene.remove(tr.line);
        tr.line.geometry.dispose();
        (tr.line.material as THREE.Material).dispose();
        this.tracers.splice(i, 1);
      } else {
        (tr.line.material as THREE.LineBasicMaterial).opacity = (tr.life / tr.maxLife) * 0.78;
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.particles.splice(i, 1);
      } else {
        p.vel.y -= p.gravity * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        const s = Math.max(0.1, p.life / p.maxLife);
        p.mesh.scale.setScalar(s);
      }
    }
  }

  // ==================== RENDERING ====================
  private renderFrame(dt: number): void {
    this.renderer.clear();

    if (this.phase === 'MENU') {
      // Sweeping sunlit showcase orbit over Dust2 (T Spawn -> Mid Doors -> Catwalk -> A Site!)
      const t = this.simTime * 0.14;
      const cx = Math.sin(t) * 34;
      const cz = Math.cos(t) * 34;
      this.camera.fov = 60;
      this.camera.updateProjectionMatrix();
      this.camera.position.set(cx, 24 + Math.sin(t * 2) * 3, cz);
      this.camera.lookAt(4, 2, -6);
      this.renderer.render(this.scene, this.camera);
      return;
    }

    const camActor = this.getCameraActor();
    if (!camActor) {
      this.renderer.render(this.scene, this.camera);
      return;
    }

    const isDeadCam = !camActor.isAlive;
    const inst = camActor.slots[camActor.activeSlot];
    const def = inst ? WEAPONS[inst.defId] : WEAPONS.knife;

    // AWP sniper scope FOV zoom!
    const targetFov =
      !isDeadCam && def.scoped && camActor.scopeLevel === 2
        ? (def.scopeFov2 ?? 17)
        : !isDeadCam && def.scoped && camActor.scopeLevel === 1
        ? (def.scopeFov1 ?? 36)
        : 75;
    if (Math.abs(this.camera.fov - targetFov) > 0.1) {
      this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 20);
      this.camera.updateProjectionMatrix();
    }

    const eyeY = isDeadCam
      ? camActor.pos.y + 0.45
      : camActor.pos.y + EYE_HEIGHT_STAND - camActor.crouchAmount * (EYE_HEIGHT_STAND - EYE_HEIGHT_CROUCH);

    const shakeX = (Math.random() - 0.5) * this.cameraShake;
    const shakeY = (Math.random() - 0.5) * this.cameraShake;

    this.camera.position.set(camActor.pos.x + shakeX, eyeY + shakeY, camActor.pos.z);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = camActor.yaw;
    this.camera.rotation.x = isDeadCam ? -0.35 : camActor.pitch + this.recoilCameraOffset;
    this.camera.rotation.z = isDeadCam ? 0.42 : 0;

    this.renderer.render(this.scene, this.camera);

    // Clear depth buffer & draw first-person weapon viewmodel (zero wall clipping!)
    if (!isDeadCam && inst) {
      this.renderer.clearDepth();
      const speed = Math.hypot(camActor.vel.x, camActor.vel.z);
      const reloadProgress = camActor.reloading && camActor.reloadTotal > 0
        ? 1 - camActor.reloadTimer / camActor.reloadTotal
        : 0;
      const drawProgress = def.drawTime > 0 ? Math.max(0, 1 - camActor.drawTimer / def.drawTime) : 1;
      const scoped = Boolean(def.scoped && camActor.scopeLevel > 0);
      this.viewmodel.setTeamGloves(camActor.team);
      this.viewmodel.update(
        dt,
        def.id,
        speed,
        camActor.walkPhase,
        camActor.reloading,
        reloadProgress,
        drawProgress,
        camActor.muzzleFlashTimer > 0,
        scoped,
        this.simTime
      );
      this.renderer.render(this.viewmodel.scene, this.viewmodel.camera);
    }
  }

  private emitHud(): void {
    const camActor = this.getCameraActor();
    const ctrlActor = this.getControlledActor();
    const active = camActor ?? ctrlActor;
    const inst = active?.slots[active.activeSlot];
    const def = inst ? WEAPONS[inst.defId] : WEAPONS.knife;

    const speed = active ? Math.hypot(active.vel.x, active.vel.z) : 0;
    const rawSpread =
      (def.baseSpread +
        (active && !active.grounded ? def.airSpread : def.moveSpread * Math.min(1, speed / Math.max(1, def.moveSpeed))) +
        (active?.recoilBloom ?? 0)) *
      (active?.crouching ? def.crouchMult : 1);
    const crosshairSpreadPx = Math.max(4, Math.min(54, rawSpread * 420));

    const inSite = active && active.isAlive ? getBombSiteAt(active.pos.x, active.pos.y, active.pos.z) : null;
    const hasC4 = Boolean(active?.slots[4]);
    const canPlant = Boolean(
      active?.isAlive &&
        this.phase === 'LIVE' &&
        hasC4 &&
        inSite &&
        this.bomb.status === 'carried' &&
        this.bomb.carrierId === active.id
    );
    const canDefuse = Boolean(
      active?.isAlive &&
        active.team === 'CT' &&
        this.bomb.status === 'planted' &&
        Math.hypot(active.pos.x - this.bomb.x, active.pos.z - this.bomb.z) <= 2.35
    );

    const actionProgress =
      active && active.plantingProgress > 0
        ? active.plantingProgress
        : active && active.defusingProgress > 0
        ? active.defusingProgress
        : 0;
    const actionLabel =
      active && active.plantingProgress > 0
        ? '正在安放 C4...'
        : active && active.defusingProgress > 0
        ? '正在拆除 C4...'
        : '';

    const slots: HudSnapshot['slots'] = ([1, 2, 3, 4] as WeaponSlot[])
      .filter((s) => Boolean(active?.slots[s]))
      .map((s) => {
        const w = active!.slots[s]!;
        return {
          slot: s,
          id: w.defId,
          name: WEAPONS[w.defId].shortName,
          ammo: w.ammoInMag,
          reserve: w.reserveAmmo,
        };
      });

    // Minimap actors: self + teammates + spotted enemies (within fade window)
    const minimapActors: HudSnapshot['minimapActors'] = this.actors
      .filter((a) => {
        if (!a.isAlive) return false;
        if (a.team === this.playerTeam) return true;
        return a.spottedUntil > this.simTime;
      })
      .map((a) => ({
        id: a.id,
        x: a.pos.x,
        z: a.pos.z,
        yaw: a.yaw,
        team: a.team,
        isPlayer: a.id === this.controllingId,
        isAlive: a.isAlive,
        hasBomb: this.bomb.status === 'carried' && this.bomb.carrierId === a.id && a.team === this.playerTeam,
        alpha: a.team === this.playerTeam ? 1.0 : Math.max(0.15, Math.min(1, (a.spottedUntil - this.simTime) / 1.5)),
      }));

    // Expire old killfeed entries visually after 8s
    const visibleFeed = this.killfeed.filter((k) => this.simTime - k.timestamp < 8.5);
    const spectating = this.isSpectating();

    const snap: HudSnapshot = {
      phase: this.phase,
      roundNumber: this.roundNumber,
      isPistolRound: this.isCurrentRoundPistol(),
      roundMode: this.roundMode,
      roundTimeLeft: Math.max(0, this.phaseTimer),
      tScore: this.tScore,
      ctScore: this.ctScore,
      tAlive: this.actors.filter((a) => a.team === 'T' && a.isAlive).length,
      ctAlive: this.actors.filter((a) => a.team === 'CT' && a.isAlive).length,
      roundWinner: this.roundWinner,
      roundEndReason: this.roundEndReason,
      playerTeam: this.playerTeam,
      controllingId: this.controllingId,
      controllingName: active?.name ?? '',
      isSpectating: spectating,
      canTakeOver: Boolean(spectating && this.spectateId),
      spectateTargetAlive: Boolean(camActor?.isAlive),
      hp: active?.hp ?? 0,
      armor: Math.round(active?.armor ?? 0),
      hasHelmet: Boolean(active?.hasHelmet),
      cash: active?.cash ?? 0,
      activeSlot: active?.activeSlot ?? 2,
      activeWeapon: def.id,
      activeWeaponName: def.name,
      ammoInMag: inst?.ammoInMag ?? 0,
      reserveAmmo: inst?.reserveAmmo ?? 0,
      reloading: Boolean(active?.reloading),
      reloadProgress: active && active.reloading && active.reloadTotal > 0 ? 1 - active.reloadTimer / active.reloadTotal : 0,
      scopeLevel: active?.scopeLevel ?? 0,
      crosshairSpreadPx,
      hitMarkerAlpha: this.hitMarkerAlpha,
      hitMarkerHeadshot: this.hitMarkerHeadshot,
      killFlashAlpha: this.killFlashAlpha,
      damageFlashAlpha: this.damageFlashAlpha,
      damageArcs: [...this.damageArcs],
      hasC4,
      inBombSite: inSite,
      canPlant,
      canDefuse,
      actionProgress,
      actionLabel,
      callout: active?.callout ?? '',
      bomb: this.bomb,
      slots,
      killfeed: visibleFeed,
      scoreboard: this.actors.map((a) => ({
        id: a.id,
        name: a.name,
        team: a.team,
        isPlayer: a.id === this.controllingId,
        isAlive: a.isAlive,
        hp: a.hp,
        kills: a.kills,
        deaths: a.deaths,
        assists: a.assists,
        cash: a.cash,
        weapon: WEAPONS[a.slots[a.activeSlot]?.defId ?? 'knife'].shortName,
        hasBomb: this.bomb.status === 'carried' && this.bomb.carrierId === a.id,
      })),
      minimapActors,
      soundPings: this.soundPings.map((p) => ({ ...p })),
      pointerLocked: this.pointerLocked,
      paused: this.paused,
      buyMenuOpen: this.buyMenuOpen,
      scoreboardOpen: this.scoreboardOpen,
      muted: this.audio.muted,
      inBuyZone: Boolean(this.phase === 'FREEZE' || (active && (active.callout === 'T 出生点' || active.callout === 'CT 出生点'))),
      aliveBanner: '',
    };

    this.onHudUpdate(snap);
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.boundResize);
    window.removeEventListener('keydown', this.boundKeyDown);
    window.removeEventListener('keyup', this.boundKeyUp);
    window.removeEventListener('mousemove', this.boundMouseMove);
    this.renderer.domElement.removeEventListener('mousedown', this.boundMouseDown);
    window.removeEventListener('mouseup', this.boundMouseUp);
    window.removeEventListener('wheel', this.boundWheel);
    this.renderer.domElement.removeEventListener('contextmenu', this.boundContextMenu);
    document.removeEventListener('pointerlockchange', this.boundPointerLockChange);
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
