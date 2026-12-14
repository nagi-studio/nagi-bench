import * as THREE from 'three';
import { GameAudio } from './audio';
import { createCharacter, createWeaponModel, rayHitActor, type CharacterRig } from './character';
import { createDustMap, type DustMap } from './map';
import { lineOfSight, moveBody, pointInSite, rayWorldDistance, type PhysicsBody } from './physics';
import { PRIMARY_BY_TEAM, TEAM_DEFAULT_PISTOL, WEAPONS, ZONE_MULTIPLIER } from './weapons';
import type {
  ActorSnapshot, BombSnapshot, EngineCallbacks, GameSnapshot, HitZone, KillEvent,
  RoundPhase, Team, Vec2, WeaponId, WeaponSlot,
} from './types';

interface WeaponState { mag: number; reserve: number }
type AIState = 'patrol' | 'engage' | 'objective' | 'plant' | 'defuse';

interface Actor {
  id: number;
  name: string;
  team: Team;
  isPlayer: boolean;
  controlled: boolean;
  rig: CharacterRig;
  body: PhysicsBody;
  yaw: number;
  pitch: number;
  health: number;
  armor: number;
  alive: boolean;
  current: WeaponId;
  primary: WeaponId | null;
  secondary: WeaponId;
  weapons: Record<WeaponId, WeaponState>;
  nextFire: number;
  reloadEnd: number;
  reloading: boolean;
  scoped: boolean;
  recoil: number;
  shotKick: number;
  footstepAt: number;
  kills: number;
  deaths: number;
  hasBomb: boolean;
  ai: {
    state: AIState;
    path: Vec2[];
    pathIndex: number;
    goal: Vec2 | null;
    repathAt: number;
    brainAt: number;
    targetId: number | null;
    seenUntil: number;
    strafe: number;
    interaction: number;
    site: 'A' | 'B';
  };
}

interface Tracer { line: THREE.Line; life: number; maxLife: number }
interface Impact { mesh: THREE.Mesh; life: number }
interface Explosion { mesh: THREE.Mesh; light: THREE.PointLight; life: number }

const ALL_WEAPONS = Object.keys(WEAPONS) as WeaponId[];
const BOT_NAMES: Record<Team, string[]> = {
  T: ['Viper', 'Havoc', 'Ghost', 'Sable'],
  CT: ['Aegis', 'Rook', 'Falcon', 'Nova'],
};
const PATROL_POINTS: Vec2[] = [
  { x: 0, z: 17 }, { x: 0, z: -17 }, { x: 16, z: -6 }, { x: 30, z: -23 },
  { x: -14, z: -17 }, { x: -33, z: -18 }, { x: -34, z: 12 }, { x: 36, z: 10 },
];

function freshWeapons(): Record<WeaponId, WeaponState> {
  return Object.fromEntries(ALL_WEAPONS.map((id) => [id, { mag: WEAPONS[id].mag, reserve: WEAPONS[id].reserve }])) as Record<WeaponId, WeaponState>;
}

export class GameEngine {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(75, 1, 0.05, 180);
  private viewScene = new THREE.Scene();
  private viewCamera = new THREE.PerspectiveCamera(68, 1, 0.02, 10);
  private map: DustMap;
  private audio = new GameAudio();
  private actors: Actor[] = [];
  private playerTeam: Team = 'T';
  private controlledId = 0;
  private playerActorId = 0;
  private status: GameSnapshot['status'] = 'menu';
  private paused = false;
  private pointerLocked = false;
  private phase: RoundPhase = 'buy';
  private round = 1;
  private maxRounds = 9;
  private score: Record<Team, number> = { T: 0, CT: 0 };
  private roundTime = 110;
  private buyTime = 5;
  private roundEndAt = 0;
  private roundResult = '';
  private time = 0;
  private lastFrame = 0;
  private accumulator = 0;
  private raf = 0;
  private snapshotAt = 0;
  private fps = 60;
  private fpsFrames = 0;
  private fpsTime = 0;
  private killfeed: KillEvent[] = [];
  private killId = 0;
  private visibleEnemies = new Set<number>();
  private lastHit = -10;
  private lastDamage = -10;
  private message = '';
  private submessage = '';
  private messageUntil = 0;
  private keys = new Set<string>();
  private mouseDown = false;
  private rightDown = false;
  private firePressed = false;
  private buyOpen = false;
  private playerPrimary: WeaponId = 'ak47';
  private playerSecondary: WeaponId = 'deagle';
  private attackSite: 'A' | 'B' = 'A';
  private bomb: BombSnapshot = { state: 'carried', x: 0, z: 31, timer: 40, site: null };
  private bombMesh: THREE.Group;
  private bombLight: THREE.PointLight;
  private bombBeepAt = 0;
  private bombPlantedAt = 0;
  private tracers: Tracer[] = [];
  private impacts: Impact[] = [];
  private explosions: Explosion[] = [];
  private weaponRoot = new THREE.Group();
  private viewWeapon: THREE.Group | null = null;
  private viewFlash: THREE.Mesh;
  private sway = new THREE.Vector2();
  private moveBob = 0;
  private disposed = false;
  private callbacks: EngineCallbacks;
  private canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement, callbacks: EngineCallbacks) {
    this.canvas = canvas;
    this.callbacks = callbacks;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.autoClear = false;

    this.scene.background = new THREE.Color(0x9fb9c5);
    this.scene.fog = new THREE.Fog(0xc9b78e, 48, 125);
    const hemi = new THREE.HemisphereLight(0xd9ecff, 0x775b35, 2.1); this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffe1ae, 3.2);
    sun.position.set(-28, 48, 24); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -55, right: 55, top: 50, bottom: -50, near: 1, far: 120 });
    sun.shadow.bias = -0.00025; this.scene.add(sun);
    this.map = createDustMap(this.scene);
    this.bombMesh = this.createBombModel(); this.scene.add(this.bombMesh);
    this.bombLight = new THREE.PointLight(0xff3b20, 0, 9); this.scene.add(this.bombLight);

    this.viewScene.add(new THREE.HemisphereLight(0xffffff, 0x6b6252, 2.4));
    const viewLight = new THREE.DirectionalLight(0xfff0d4, 2.2); viewLight.position.set(-1, 2, 2); this.viewScene.add(viewLight);
    this.viewScene.add(this.viewCamera);
    this.weaponRoot.position.set(0.34, -0.31, -0.62);
    this.weaponRoot.rotation.set(0.02, -0.035, 0);
    this.viewCamera.add(this.weaponRoot);
    this.addViewArms();
    this.viewFlash = new THREE.Mesh(
      new THREE.ConeGeometry(0.1, 0.32, 6),
      new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.9, depthWrite: false }),
    );
    this.viewFlash.rotation.x = -Math.PI / 2; this.viewFlash.position.set(0, 0.04, -0.95); this.viewFlash.visible = false;
    this.weaponRoot.add(this.viewFlash);

    this.buildActors();
    this.resize();
    window.addEventListener('resize', this.resize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mouseup', this.onMouseUp);
    window.addEventListener('contextmenu', this.onContextMenu);
    window.addEventListener('blur', this.onBlur);
    document.addEventListener('pointerlockchange', this.onPointerLockChange);
    this.lastFrame = performance.now();
    this.raf = requestAnimationFrame(this.frame);
    this.emitSnapshot();
  }

  private addViewArms() {
    const sleeve = new THREE.MeshStandardMaterial({ color: 0x3c4a43, roughness: 0.85 });
    const glove = new THREE.MeshStandardMaterial({ color: 0x252a26, roughness: 0.72 });
    const right = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.42), sleeve);
    right.position.set(0.08, -0.12, 0.2); right.rotation.x = -0.28; this.weaponRoot.add(right);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.14), glove);
    hand.position.set(0.02, -0.06, -0.02); this.weaponRoot.add(hand);
    const left = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.38), sleeve);
    left.position.set(-0.18, -0.13, -0.04); left.rotation.set(-0.45, 0.45, 0.1); this.weaponRoot.add(left);
  }

  private createBombModel() {
    const group = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.28), new THREE.MeshStandardMaterial({ color: 0x42483b, roughness: 0.7 }));
    body.castShadow = true; group.add(body);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.16), new THREE.MeshStandardMaterial({ color: 0x171c16 }));
    panel.position.y = 0.09; group.add(panel);
    for (let i = 0; i < 3; i++) {
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), new THREE.MeshBasicMaterial({ color: i === 0 ? 0xff3824 : 0x6bff65 }));
      led.position.set(-0.06 + i * 0.06, 0.11, 0); group.add(led);
    }
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.22, 5), new THREE.MeshStandardMaterial({ color: 0x222222 }));
    antenna.position.set(0.15, 0.15, 0.08); group.add(antenna);
    return group;
  }

  private buildActors() {
    for (const actor of this.actors) this.scene.remove(actor.rig.group);
    this.actors = [];
    const names = [...BOT_NAMES[this.playerTeam], ...BOT_NAMES[this.playerTeam === 'T' ? 'CT' : 'T']];
    for (let i = 0; i < 10; i++) {
      const team: Team = i < 5 ? this.playerTeam : this.playerTeam === 'T' ? 'CT' : 'T';
      const isPlayer = i === 0;
      const rig = createCharacter(team);
      this.scene.add(rig.group);
      const spawn = this.map.spawns[team][i % 5];
      const actor: Actor = {
        id: i, name: isPlayer ? 'YOU' : names[i - (isPlayer ? 1 : 0)], team, isPlayer,
        controlled: isPlayer, rig,
        body: { position: new THREE.Vector3(spawn.x, 0, spawn.z), velocity: new THREE.Vector3(), radius: 0.38, height: 1.78, onGround: true },
        yaw: team === 'T' ? 0 : Math.PI, pitch: 0, health: 100, armor: 100, alive: true,
        current: TEAM_DEFAULT_PISTOL[team], primary: null, secondary: TEAM_DEFAULT_PISTOL[team], weapons: freshWeapons(),
        nextFire: 0, reloadEnd: 0, reloading: false, scoped: false, recoil: 0, shotKick: 0, footstepAt: 0,
        kills: 0, deaths: 0, hasBomb: false,
        ai: { state: 'patrol', path: [], pathIndex: 0, goal: null, repathAt: 0, brainAt: 0, targetId: null, seenUntil: 0, strafe: i % 2 ? 1 : -1, interaction: 0, site: this.attackSite },
      };
      this.actors.push(actor);
    }
    this.controlledId = 0;
    this.setViewModel(this.actors[0].current);
  }

  start(team: Team = this.playerTeam) {
    this.audio.unlock();
    if (team !== this.playerTeam) { this.playerTeam = team; this.playerPrimary = team === 'T' ? 'ak47' : 'm4a4'; this.buildActors(); }
    this.status = 'playing'; this.paused = false; this.buyOpen = false;
    this.score = { T: 0, CT: 0 }; this.round = 1; this.killfeed = [];
    for (const actor of this.actors) { actor.kills = 0; actor.deaths = 0; }
    this.resetRound();
    this.requestPointerLock();
    this.emitSnapshot();
  }

  resume() { if (this.status !== 'playing') return; this.paused = false; this.buyOpen = false; this.requestPointerLock(); this.emitSnapshot(); }
  requestPointerLock() {
    this.audio.unlock();
    if (document.pointerLockElement !== this.canvas) {
      const result = this.canvas.requestPointerLock();
      if (result && typeof result.catch === 'function') result.catch(() => { this.paused = true; this.emitSnapshot(); });
    }
  }

  private resetRound() {
    this.phase = 'buy'; this.roundTime = 110; this.buyTime = this.round === 1 ? 5 : 8;
    this.roundResult = ''; this.roundEndAt = 0; this.bombPlantedAt = 0; this.bombBeepAt = 0;
    this.attackSite = (this.round % 2 === 1 ? 'A' : 'B') as 'A' | 'B';
    this.message = this.round === 1 ? 'PISTOL ROUND' : `ROUND ${this.round} // ${this.attackSite} SITE`;
    this.submessage = this.round === 1 ? 'Default pistols only · Buy disabled' : 'Press B to change loadout';
    this.messageUntil = this.time + 4;
    const carrierIndex = this.playerTeam === 'T' ? 0 : 5;
    for (const actor of this.actors) {
      const spawn = this.map.spawns[actor.team][actor.id % 5];
      actor.body.position.set(spawn.x, 0, spawn.z); actor.body.velocity.set(0, 0, 0); actor.body.onGround = true;
      actor.yaw = actor.team === 'T' ? 0 : Math.PI; actor.pitch = 0;
      actor.health = 100; actor.armor = 100; actor.alive = true; actor.controlled = actor.id === 0;
      actor.primary = this.round === 1 ? null : actor.isPlayer ? this.playerPrimary : PRIMARY_BY_TEAM[actor.team];
      actor.secondary = this.round === 1 ? TEAM_DEFAULT_PISTOL[actor.team] : actor.isPlayer ? this.playerSecondary : TEAM_DEFAULT_PISTOL[actor.team];
      actor.weapons = freshWeapons(); actor.current = actor.primary ?? actor.secondary;
      actor.nextFire = 0; actor.reloadEnd = 0; actor.reloading = false; actor.scoped = false; actor.recoil = 0; actor.shotKick = 0;
      actor.hasBomb = actor.id === carrierIndex;
      actor.ai.state = 'patrol'; actor.ai.path = []; actor.ai.pathIndex = 0; actor.ai.goal = null;
      actor.ai.repathAt = 0; actor.ai.brainAt = 0; actor.ai.targetId = null; actor.ai.seenUntil = 0; actor.ai.interaction = 0;
      actor.rig.group.visible = true; actor.rig.group.rotation.set(0, 0, 0); actor.rig.setWeapon(actor.current);
    }
    this.controlledId = 0;
    this.bomb = { state: 'carried', x: this.actors[carrierIndex].body.position.x, z: this.actors[carrierIndex].body.position.z, timer: 40, site: null };
    this.setViewModel(this.actors[0].current);
  }

  private nextRound() {
    if (this.score.T >= 5 || this.score.CT >= 5 || this.round >= this.maxRounds) {
      this.phase = 'matchEnd'; this.message = this.score.T === this.score.CT ? 'DRAW' : `${this.score.T > this.score.CT ? 'T' : 'CT'} WINS THE MATCH`;
      this.submessage = 'Press the button to play again'; this.emitSnapshot(); return;
    }
    this.round++; this.resetRound(); this.emitSnapshot();
  }

  private endRound(winner: Team, reason: string) {
    if (this.phase === 'ended' || this.phase === 'matchEnd') return;
    this.phase = 'ended'; this.score[winner]++; this.roundResult = reason; this.roundEndAt = this.time + 5;
    this.message = `${winner} WIN`; this.submessage = reason; this.messageUntil = this.time + 5;
    this.audio.round(winner === this.playerTeam);
    if (this.controlledId === this.playerActorId && !this.actors[this.playerActorId].alive) this.spectateNext();
    this.emitSnapshot();
  }

  private resize = () => {
    const width = this.canvas.clientWidth || window.innerWidth;
    const height = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height; this.camera.updateProjectionMatrix();
    this.viewCamera.aspect = width / height; this.viewCamera.updateProjectionMatrix();
  };

  private onContextMenu = (event: Event) => event.preventDefault();
  private onBlur = () => { this.keys.clear(); this.mouseDown = false; this.rightDown = false; };
  private onKeyDown = (event: KeyboardEvent) => {
    if (['Space', 'Tab', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(event.code)) event.preventDefault();
    this.keys.add(event.code);
    if (event.repeat) return;
    if (event.code === 'KeyR') this.reload();
    if (event.code === 'Digit1') this.switchSlot('primary');
    if (event.code === 'Digit2') this.switchSlot('secondary');
    if (event.code === 'Digit3') this.switchSlot('melee');
    if (event.code === 'KeyE') this.interact();
    if (event.code === 'KeyB') this.toggleBuy();
    if (event.code === 'Tab') this.spectateNext();
    if (event.code === 'Escape' && this.buyOpen) this.closeBuy();
  };
  private onKeyUp = (event: KeyboardEvent) => this.keys.delete(event.code);
  private onMouseMove = (event: MouseEvent) => {
    if (!this.pointerLocked || this.paused || this.buyOpen) return;
    const actor = this.actors[this.controlledId]; if (!actor?.alive) return;
    actor.yaw -= event.movementX * 0.0021;
    actor.pitch = THREE.MathUtils.clamp(actor.pitch - event.movementY * 0.0021, -1.48, 1.48);
    this.sway.x = THREE.MathUtils.clamp(this.sway.x + event.movementX * 0.00035, -0.06, 0.06);
    this.sway.y = THREE.MathUtils.clamp(this.sway.y + event.movementY * 0.00035, -0.05, 0.05);
  };
  private onMouseDown = (event: MouseEvent) => {
    if (this.status !== 'playing' || this.paused || this.buyOpen) return;
    if (!this.pointerLocked) { this.requestPointerLock(); return; }
    if (event.button === 0) { this.mouseDown = true; this.firePressed = true; }
    if (event.button === 2) { this.rightDown = true; this.toggleScope(); }
  };
  private onMouseUp = (event: MouseEvent) => {
    if (event.button === 0) this.mouseDown = false;
    if (event.button === 2) { this.rightDown = false; if (this.actors[this.controlledId]?.scoped) this.toggleScope(); }
  };
  private onPointerLockChange = () => {
    this.pointerLocked = document.pointerLockElement === this.canvas;
    if (!this.pointerLocked && this.status === 'playing' && !this.buyOpen) this.paused = true;
    this.callbacks.onPointerLock(this.pointerLocked);
    this.emitSnapshot();
  };

  private get controlled() { return this.actors[this.controlledId]; }

  toggleBuy() {
    if (this.status !== 'playing' || this.phase === 'ended' || this.phase === 'matchEnd') return;
    if (this.buyOpen) { this.closeBuy(); return; }
    if (this.round === 1) { this.flashMessage('PISTOL ROUND', 'Buying is disabled this round', 1.8); return; }
    if (this.phase !== 'buy') { this.flashMessage('BUY WINDOW CLOSED', 'Loadouts are available between rounds', 1.8); return; }
    this.buyOpen = true; this.mouseDown = false; this.keys.clear();
    if (document.pointerLockElement) document.exitPointerLock();
    this.audio.ui(); this.emitSnapshot();
  }

  closeBuy() { this.buyOpen = false; this.paused = false; this.requestPointerLock(); this.emitSnapshot(); }

  buy(item: WeaponId | 'armor') {
    if (this.round === 1 || this.phase !== 'buy') return;
    const actor = this.controlled;
    if (!actor?.alive) return;
    if (item === 'armor') { actor.armor = 100; this.audio.ui(); this.closeBuy(); return; }
    const spec = WEAPONS[item];
    if (spec.slot === 'primary') { this.playerPrimary = item; actor.primary = item; }
    else if (spec.slot === 'secondary') { this.playerSecondary = item; actor.secondary = item; }
    else return;
    actor.current = item; actor.scoped = false; actor.reloading = false; actor.reloadEnd = 0;
    actor.weapons[item] = { mag: spec.mag, reserve: spec.reserve };
    actor.rig.setWeapon(item); this.setViewModel(item); this.audio.ui(); this.closeBuy();
  }

  private setViewModel(id: WeaponId) {
    if (this.viewWeapon) this.weaponRoot.remove(this.viewWeapon);
    this.viewWeapon = createWeaponModel(id, true);
    this.weaponRoot.add(this.viewWeapon);
    this.viewWeapon.visible = this.status === 'playing';
  }

  private switchSlot(slot: WeaponSlot) {
    const actor = this.controlled; if (!actor?.alive || this.phase === 'ended') return;
    const id = slot === 'primary' ? actor.primary : slot === 'secondary' ? actor.secondary : 'knife';
    if (!id || actor.current === id) return;
    actor.current = id; actor.scoped = false; actor.reloading = false; actor.reloadEnd = 0; actor.shotKick = 0.25;
    actor.rig.setWeapon(id); this.setViewModel(id); this.audio.ui();
  }

  reload() {
    const actor = this.controlled; if (!actor?.alive || actor.reloading) return;
    const spec = WEAPONS[actor.current]; const state = actor.weapons[actor.current];
    if (spec.slot === 'melee' || state.mag >= spec.mag || state.reserve <= 0) return;
    actor.reloading = true; actor.reloadEnd = this.time + spec.reload; actor.scoped = false; this.audio.reload();
  }

  private toggleScope() {
    const actor = this.controlled; if (!actor?.alive || !WEAPONS[actor.current].scoped) return;
    actor.scoped = !actor.scoped; this.audio.scope();
  }

  spectateNext() {
    const player = this.actors[this.playerActorId];
    if (!player || player.alive) return;
    const mates = this.actors.filter((a) => a.team === this.playerTeam && a.alive);
    if (!mates.length) return;
    const index = mates.findIndex((a) => a.id === this.controlledId);
    const next = mates[(index + 1) % mates.length];
    this.controlledId = next.id;
    for (const actor of this.actors) actor.controlled = actor.id === next.id;
    this.setViewModel(next.current); this.emitSnapshot();
  }

  takeControl() {
    const actor = this.controlled;
    if (!actor?.alive || this.actors[this.playerActorId].alive) return;
    this.actors[this.playerActorId].controlled = false; actor.controlled = true;
    this.flashMessage(`CONTROLING ${actor.name.toUpperCase()}`, 'Tab switches living squadmates', 2);
  }

  interact() {
    const actor = this.controlled;
    if (!actor?.alive) return;
    this.updateInteraction(actor, 0);
  }

  private updateControlled(dt: number) {
    const actor = this.controlled;
    if (!actor?.alive) { this.mouseDown = false; this.firePressed = false; return; }
    let x = (this.keys.has('KeyD') ? 1 : 0) - (this.keys.has('KeyA') ? 1 : 0);
    let z = (this.keys.has('KeyW') ? 1 : 0) - (this.keys.has('KeyS') ? 1 : 0);
    const length = Math.hypot(x, z); if (length > 1) { x /= length; z /= length; }
    const walking = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    const speed = walking ? 2.7 : actor.scoped ? 3.2 : 5.4;
    const sin = Math.sin(actor.yaw), cos = Math.cos(actor.yaw);
    const targetX = (-sin * z + cos * x) * speed;
    const targetZ = (-cos * z - sin * x) * speed;
    const blend = 1 - Math.exp(-14 * dt);
    actor.body.velocity.x = THREE.MathUtils.lerp(actor.body.velocity.x, targetX, blend);
    actor.body.velocity.z = THREE.MathUtils.lerp(actor.body.velocity.z, targetZ, blend);
    if (this.keys.has('Space') && actor.body.onGround) { actor.body.velocity.y = 7.1; actor.body.onGround = false; }
    moveBody(actor.body, actor.body.velocity.x * dt, actor.body.velocity.z * dt, dt, this.map.colliders);
    const actualSpeed = Math.hypot(actor.body.velocity.x, actor.body.velocity.z);
    if (actualSpeed > 0.8 && actor.body.onGround && this.time >= actor.footstepAt) {
      actor.footstepAt = this.time + (walking ? 0.52 : 0.36); this.audio.footstep(!walking);
    }
    this.moveBob += dt * actualSpeed * 1.8;
    const spec = WEAPONS[actor.current];
    if ((spec.auto && this.mouseDown) || (!spec.auto && this.firePressed)) this.fireWeapon(actor);
    this.firePressed = false;
    if (this.keys.has('KeyE')) this.updateInteraction(actor, dt);
    else actor.ai.interaction = 0;
  }

  private updateInteraction(actor: Actor, dt: number) {
    if (this.bomb.state === 'carried' && actor.hasBomb) {
      const site = pointInSite(actor.body.position.x, actor.body.position.z, 'A') ? 'A'
        : pointInSite(actor.body.position.x, actor.body.position.z, 'B') ? 'B' : null;
      if (!site) { actor.ai.interaction = 0; return; }
      actor.ai.interaction += dt;
      if (actor.ai.interaction >= 3.2) { actor.ai.interaction = 0; this.plantBomb(actor, site); }
    } else if (this.bomb.state === 'planted' && actor.team === 'CT') {
      if (Math.hypot(actor.body.position.x - this.bomb.x, actor.body.position.z - this.bomb.z) > 2.1) { actor.ai.interaction = 0; return; }
      actor.ai.interaction += dt;
      if (actor.ai.interaction >= 6) { actor.ai.interaction = 0; this.defuseBomb(actor); }
    } else actor.ai.interaction = 0;
  }

  private plantBomb(actor: Actor, site: 'A' | 'B') {
    actor.hasBomb = false; this.bomb = { state: 'planted', x: actor.body.position.x, z: actor.body.position.z, timer: 40, site };
    this.bombPlantedAt = this.time; this.bombBeepAt = this.time; this.phase = 'planted';
    this.bombMesh.position.set(this.bomb.x, 0.13, this.bomb.z); this.bombMesh.visible = true;
    this.flashMessage('BOMB HAS BEEN PLANTED', `${site} site · CT must defuse`, 4); this.audio.plant(); this.emitSnapshot();
  }

  private defuseBomb(actor: Actor) {
    this.bomb.state = 'defused'; this.bombLight.intensity = 0; this.audio.defuse();
    this.flashMessage('BOMB DEFUSED', `${actor.name} saved the round`, 3);
    this.endRound('CT', 'Bomb defused');
  }

  private fireWeapon(actor: Actor, forcedDirection?: THREE.Vector3) {
    if (!actor.alive || this.phase === 'ended' || this.phase === 'matchEnd' || this.phase === 'buy') return;
    if (actor.reloading || this.time < actor.nextFire) return;
    const spec = WEAPONS[actor.current]; const state = actor.weapons[actor.current];
    if (spec.slot !== 'melee' && state.mag <= 0) { if (actor.controlled) this.reload(); return; }
    actor.nextFire = this.time + 60 / spec.rpm;
    actor.shotKick = 1; actor.recoil = Math.min(0.16, actor.recoil + spec.recoil);
    if (spec.slot !== 'melee') state.mag--;
    const origin = actor.controlled
      ? this.camera.position.clone()
      : actor.body.position.clone().add(new THREE.Vector3(0, 1.43, 0));
    const forward = new THREE.Vector3(-Math.sin(actor.yaw) * Math.cos(actor.pitch), Math.sin(actor.pitch), -Math.cos(actor.yaw) * Math.cos(actor.pitch));
    const direction = forcedDirection?.clone() ?? forward.clone();
    if (!forcedDirection) {
      const moving = Math.hypot(actor.body.velocity.x, actor.body.velocity.z) / 5.4;
      const spread = (spec.spread + spec.moveSpread * moving + actor.recoil * 0.16) * (actor.scoped ? 0.18 : 1);
      const right = new THREE.Vector3().crossVectors(direction, new THREE.Vector3(0, 1, 0)).normalize();
      const up = new THREE.Vector3().crossVectors(right, direction).normalize();
      const angle = Math.random() * Math.PI * 2; const radius = Math.sqrt(Math.random()) * spread;
      direction.addScaledVector(right, Math.cos(angle) * radius).addScaledVector(up, Math.sin(angle) * radius).normalize();
    }
    const wallDistance = rayWorldDistance(origin, direction, this.map.colliders, spec.range);
    let hitActor: Actor | null = null; let hitZone: HitZone = 'chest'; let hitDistance = wallDistance;
    for (const target of this.actors) {
      if (!target.alive || target.team === actor.team) continue;
      const hit = rayHitActor(origin, direction, target.body.position, target.yaw, hitDistance);
      if (hit && hit.distance < hitDistance) { hitActor = target; hitZone = hit.zone; hitDistance = hit.distance; }
    }
    const end = origin.clone().addScaledVector(direction, hitDistance);
    const muzzle = actor.body.position.clone().add(new THREE.Vector3(-Math.sin(actor.yaw) * 0.7, 1.28, -Math.cos(actor.yaw) * 0.7));
    this.spawnTracer(muzzle, end, actor.team === 'T' ? 0xffc46b : 0x8ecbff);
    if (hitActor) this.applyDamage(hitActor, actor, actor.current, hitZone);
    else if (hitDistance < spec.range - 0.01) this.spawnImpact(end);
    const distance = actor.controlled ? 0 : this.cameraDistance(this.camera.position, actor.body.position);
    this.audio.shot(spec, distance > 16);
    if (actor.controlled) {
      actor.pitch = Math.min(1.48, actor.pitch + spec.recoil * 0.58);
      actor.yaw += (Math.random() - 0.5) * spec.recoil * 0.36;
      if (actor.scoped) actor.recoil *= 0.65;
    }
    if (state.mag === 0 && actor.controlled && spec.slot !== 'melee') this.reload();
  }

  private applyDamage(target: Actor, attacker: Actor, weapon: WeaponId, zone: HitZone) {
    if (!target.alive) return;
    const raw = WEAPONS[weapon].damage * ZONE_MULTIPLIER[zone] * (0.94 + Math.random() * 0.1);
    const armorBefore = target.armor;
    const healthDamage = weapon === 'awp' ? Math.max(110, raw * (armorBefore > 0 ? 0.5 : 1)) : raw * (armorBefore > 0 ? 0.5 : 1);
    target.armor = Math.max(0, target.armor - raw * (armorBefore > 0 ? 0.28 : 0));
    target.health = Math.max(0, target.health - healthDamage);
    if (attacker.controlled || target.controlled) {
      this.lastHit = this.time; this.audio.hit(zone === 'head');
    }
    if (target.controlled) { this.lastDamage = this.time; this.audio.hurt(); }
    if (target.health <= 0) this.killActor(target, attacker, weapon, zone);
  }

  private killActor(target: Actor, killer: Actor, weapon: WeaponId, zone: HitZone) {
    target.alive = false; target.deaths++; target.scoped = false; target.reloading = false;
    target.body.velocity.set(0, 0, 0); target.ai.interaction = 0;
    killer.kills++;
    this.killfeed.unshift({ id: ++this.killId, killer: killer.name, victim: target.name, killerTeam: killer.team, victimTeam: target.team, weapon: WEAPONS[weapon].name, headshot: zone === 'head', at: this.time });
    this.killfeed = this.killfeed.slice(0, 6);
    if (killer.controlled) this.audio.kill();
    if (target.hasBomb) {
      target.hasBomb = false; this.bomb.state = 'dropped'; this.bomb.x = target.body.position.x; this.bomb.z = target.body.position.z;
      this.bombMesh.position.set(this.bomb.x, 0.13, this.bomb.z); this.bombMesh.visible = true;
      this.flashMessage('C4 DROPPED', 'A T player must recover it', 2.5);
    }
    if (target.controlled) { this.mouseDown = false; this.firePressed = false; this.spectateNext(); }
    this.checkElimination();
  }

  private checkElimination() {
    const tAlive = this.actors.filter((a) => a.team === 'T' && a.alive).length;
    const ctAlive = this.actors.filter((a) => a.team === 'CT' && a.alive).length;
    if (ctAlive === 0) this.endRound('T', this.bomb.state === 'planted' ? 'CT eliminated · bomb active' : 'CT eliminated');
    else if (tAlive === 0 && this.bomb.state !== 'planted') this.endRound('CT', 'T eliminated · no bomb planted');
  }

  private spawnTracer(start: THREE.Vector3, end: THREE.Vector3, color: number) {
    const geometry = new THREE.BufferGeometry().setFromPoints([start, end]);
    const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 }));
    this.scene.add(line); this.tracers.push({ line, life: 0.075, maxLife: 0.075 });
  }

  private spawnImpact(point: THREE.Vector3) {
    const spark = new THREE.Mesh(new THREE.SphereGeometry(0.045, 5, 5), new THREE.MeshBasicMaterial({ color: 0xffd28a }));
    spark.position.copy(point); this.scene.add(spark); this.impacts.push({ mesh: spark, life: 0.16 });
  }

  private explodeBomb() {
    this.bomb.state = 'exploded'; this.bombMesh.visible = false; this.bombLight.intensity = 0;
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 16), new THREE.MeshBasicMaterial({ color: 0xff7b24, transparent: true, opacity: 0.85 }));
    sphere.position.set(this.bomb.x, 1, this.bomb.z); this.scene.add(sphere);
    const light = new THREE.PointLight(0xff6a20, 18, 45); light.position.copy(sphere.position); this.scene.add(light);
    this.explosions.push({ mesh: sphere, light, life: 1.2 }); this.audio.explode();
    this.endRound('T', 'C4 detonated');
  }

  private flashMessage(message: string, submessage: string, duration: number) {
    this.message = message; this.submessage = submessage; this.messageUntil = this.time + duration;
  }

  private cameraDistance(a: THREE.Vector3, b: THREE.Vector3) { return a.distanceTo(b); }

  private update(dt: number) {
    this.time += dt;
    this.updateRound(dt);
    if (this.phase !== 'ended' && this.phase !== 'matchEnd') {
      this.updateControlled(dt);
      this.updateBots(dt);
      this.updateBomb(dt);
      this.updateVision();
    }
    for (const actor of this.actors) this.updateActorVisual(actor, dt);
    this.map.update(dt, this.actors.map((a) => ({ x: a.body.position.x, z: a.body.position.z })));
    this.updateEffects(dt);
    this.updateCamera(dt);
    if (this.time >= this.snapshotAt) { this.snapshotAt = this.time + 0.1; this.emitSnapshot(); }
  }

  private updateRound(dt: number) {
    if (this.phase === 'ended') {
      if (this.time >= this.roundEndAt) this.nextRound();
      return;
    }
    if (this.phase === 'matchEnd') return;
    if (this.phase === 'buy') {
      this.buyTime = Math.max(0, this.buyTime - dt);
      if (this.buyTime <= 0) { this.phase = 'live'; this.flashMessage('GO', this.round === 1 ? 'Pistol round live' : 'Round live', 1.3); }
      return;
    }
    this.roundTime = Math.max(0, this.roundTime - dt);
    if (this.roundTime <= 0 && this.bomb.state !== 'planted') this.endRound('CT', 'Time expired');
  }

  private updateActorVisual(actor: Actor, dt: number) {
    if (actor.reloading && this.time >= actor.reloadEnd) {
      const spec = WEAPONS[actor.current], state = actor.weapons[actor.current];
      const needed = spec.mag - state.mag; const amount = Math.min(needed, state.reserve);
      state.mag += amount; state.reserve -= amount; actor.reloading = false;
    }
    actor.recoil = THREE.MathUtils.damp(actor.recoil, 0, 8, dt);
    actor.shotKick = THREE.MathUtils.damp(actor.shotKick, 0, 13, dt);
    const speed = Math.hypot(actor.body.velocity.x, actor.body.velocity.z);
    actor.rig.group.position.copy(actor.body.position);
    actor.rig.group.rotation.y = actor.yaw;
    actor.rig.group.visible = !(actor.controlled && actor.alive && this.status === 'playing');
    actor.rig.animate(dt, actor.alive ? speed : 0, actor.shotKick, !actor.alive);
  }

  private updateBomb(dt: number) {
    if (this.bomb.state === 'carried') {
      const carrier = this.actors.find((a) => a.hasBomb);
      if (carrier) { this.bomb.x = carrier.body.position.x; this.bomb.z = carrier.body.position.z; }
      this.bombMesh.visible = false; this.bombLight.intensity = 0;
    } else if (this.bomb.state === 'dropped') {
      this.bombMesh.visible = true; this.bombMesh.position.set(this.bomb.x, 0.13 + Math.sin(this.time * 3) * 0.015, this.bomb.z);
      this.bombMesh.rotation.y += dt * 0.8;
      for (const actor of this.actors) {
        if (actor.team === 'T' && actor.alive && Math.hypot(actor.body.position.x - this.bomb.x, actor.body.position.z - this.bomb.z) < 1.35) {
          actor.hasBomb = true; this.bomb.state = 'carried'; this.bombMesh.visible = false;
          this.flashMessage(`${actor.name} RECOVERED C4`, 'Attack site is open', 1.8); break;
        }
      }
    } else if (this.bomb.state === 'planted') {
      this.bomb.timer = Math.max(0, this.bomb.timer - dt);
      this.bombMesh.visible = true; this.bombMesh.position.set(this.bomb.x, 0.13, this.bomb.z);
      this.bombLight.position.set(this.bomb.x, 0.6, this.bomb.z);
      this.bombLight.intensity = 1.5 + Math.sin(this.time * 9) * 0.8;
      if (this.time >= this.bombBeepAt) {
        const interval = this.bomb.timer > 20 ? 1 : this.bomb.timer > 10 ? 0.55 : 0.28;
        this.bombBeepAt = this.time + interval; this.audio.beep(this.bomb.timer <= 10);
      }
      if (this.bomb.timer <= 0) this.explodeBomb();
    }
  }

  private updateVision() {
    this.visibleEnemies.clear();
    const friends = this.actors.filter((a) => a.team === this.playerTeam && a.alive);
    const enemies = this.actors.filter((a) => a.team !== this.playerTeam && a.alive);
    for (const friend of friends) {
      const eye = friend.body.position.clone().add(new THREE.Vector3(0, 1.5, 0));
      for (const enemy of enemies) {
        const chest = enemy.body.position.clone().add(new THREE.Vector3(0, 1.2, 0));
        if (eye.distanceTo(chest) < 48 && lineOfSight(eye, chest, this.map.colliders)) this.visibleEnemies.add(enemy.id);
      }
    }
  }

  private canSee(actor: Actor, target: Actor) {
    const eye = actor.body.position.clone().add(new THREE.Vector3(0, 1.48, 0));
    const chest = target.body.position.clone().add(new THREE.Vector3(0, 1.18, 0));
    return eye.distanceTo(chest) < 46 && lineOfSight(eye, chest, this.map.colliders);
  }

  private findEnemy(actor: Actor) {
    let best: Actor | null = null; let bestDistance = Infinity;
    const forward = new THREE.Vector3(-Math.sin(actor.yaw), 0, -Math.cos(actor.yaw));
    for (const target of this.actors) {
      if (!target.alive || target.team === actor.team) continue;
      const delta = target.body.position.clone().sub(actor.body.position); delta.y = 0;
      const distance = delta.length(); if (distance > 46 || distance >= bestDistance) continue;
      const inView = distance < 7 || forward.dot(delta.normalize()) > 0.05 || actor.ai.targetId === target.id;
      if (inView && this.canSee(actor, target)) { best = target; bestDistance = distance; }
    }
    return best;
  }

  private updateBots(dt: number) {
    for (const actor of this.actors) {
      if (actor.controlled || !actor.alive) continue;
      if (this.time >= actor.ai.brainAt) {
        actor.ai.brainAt = this.time + 0.14;
        const enemy = this.findEnemy(actor);
        if (enemy) {
          actor.ai.targetId = enemy.id; actor.ai.seenUntil = this.time + 1.4; actor.ai.state = 'engage';
        } else if (this.time > actor.ai.seenUntil) {
          actor.ai.targetId = null;
          actor.ai.state = actor.team === 'T' ? 'objective' : this.bomb.state === 'planted' ? 'defuse' : 'patrol';
          this.chooseObjective(actor);
        }
      }
      const target = actor.ai.targetId === null ? null : this.actors[actor.ai.targetId];
      if (actor.ai.state === 'engage' && target?.alive && this.time < actor.ai.seenUntil && this.canSee(actor, target)) {
        this.updateCombat(actor, target, dt);
      } else {
        if (actor.ai.state === 'engage') {
          actor.ai.state = actor.team === 'T' ? 'objective' : this.bomb.state === 'planted' ? 'defuse' : 'patrol';
          this.chooseObjective(actor);
        }
        if (actor.ai.state === 'plant') {
          actor.body.velocity.x = THREE.MathUtils.damp(actor.body.velocity.x, 0, 12, dt);
          actor.body.velocity.z = THREE.MathUtils.damp(actor.body.velocity.z, 0, 12, dt);
          this.updateInteraction(actor, dt);
        } else if (actor.ai.state === 'defuse') {
          if (Math.hypot(actor.body.position.x - this.bomb.x, actor.body.position.z - this.bomb.z) < 2.1) {
            actor.body.velocity.x = THREE.MathUtils.damp(actor.body.velocity.x, 0, 12, dt);
            actor.body.velocity.z = THREE.MathUtils.damp(actor.body.velocity.z, 0, 12, dt);
            this.updateInteraction(actor, dt);
          } else this.followPath(actor, dt, 4.3);
        } else this.followPath(actor, dt, 4.15);
      }
      moveBody(actor.body, actor.body.velocity.x * dt, actor.body.velocity.z * dt, dt, this.map.colliders);
      if (actor.body.onGround && Math.hypot(actor.body.velocity.x, actor.body.velocity.z) > 1 && this.time > actor.footstepAt) {
        actor.footstepAt = this.time + 0.42;
        if (this.cameraDistance(this.camera.position, actor.body.position) < 12) this.audio.footstep(false);
      }
    }
  }

  private chooseObjective(actor: Actor) {
    if (actor.team === 'T') {
      if (actor.hasBomb) {
        const site = this.map.sites[actor.ai.site];
        if (pointInSite(actor.body.position.x, actor.body.position.z, actor.ai.site)) actor.ai.state = 'plant';
        else { actor.ai.state = 'objective'; this.setGoal(actor, site); }
      } else if (this.bomb.state === 'dropped') {
        actor.ai.state = 'objective'; this.setGoal(actor, { x: this.bomb.x, z: this.bomb.z });
      } else if (this.bomb.state === 'planted') {
        actor.ai.state = 'patrol'; this.setGoal(actor, this.map.sites[this.bomb.site ?? 'A']);
      } else {
        actor.ai.state = 'objective'; this.setGoal(actor, this.map.sites[actor.ai.site]);
      }
    } else if (this.bomb.state === 'planted') {
      actor.ai.state = 'defuse'; this.setGoal(actor, { x: this.bomb.x, z: this.bomb.z });
    } else {
      actor.ai.state = 'patrol';
      const defense = actor.id % 3;
      const point = defense === 0 ? { x: 0, z: -18 } : defense === 1 ? { x: 29, z: -24 } : { x: -33, z: -18 };
      this.setGoal(actor, point);
    }
  }

  private setGoal(actor: Actor, goal: Vec2, force = false) {
    if (!force && actor.ai.goal && Math.hypot(actor.ai.goal.x - goal.x, actor.ai.goal.z - goal.z) < 1.5 && this.time < actor.ai.repathAt) return;
    actor.ai.goal = goal; actor.ai.path = this.map.nav.findPath(actor.body.position, goal); actor.ai.pathIndex = 0;
    actor.ai.repathAt = this.time + 1.4 + (actor.id % 3) * 0.17;
  }

  private followPath(actor: Actor, dt: number, speed: number) {
    if (!actor.ai.goal) { this.setGoal(actor, PATROL_POINTS[Math.floor(Math.random() * PATROL_POINTS.length)], true); return; }
    if (this.time >= actor.ai.repathAt) this.setGoal(actor, actor.ai.goal, true);
    if (actor.ai.pathIndex >= actor.ai.path.length) {
      if (Math.hypot(actor.body.position.x - actor.ai.goal.x, actor.body.position.z - actor.ai.goal.z) < 2) {
        if (actor.team === 'CT' && this.bomb.state !== 'planted') actor.ai.goal = PATROL_POINTS[Math.floor(Math.random() * PATROL_POINTS.length)];
        this.setGoal(actor, actor.ai.goal, true);
      }
      actor.body.velocity.x = THREE.MathUtils.damp(actor.body.velocity.x, 0, 10, dt);
      actor.body.velocity.z = THREE.MathUtils.damp(actor.body.velocity.z, 0, 10, dt);
      return;
    }
    const waypoint = actor.ai.path[actor.ai.pathIndex];
    const dx = waypoint.x - actor.body.position.x, dz = waypoint.z - actor.body.position.z;
    const distance = Math.hypot(dx, dz);
    if (distance < 0.55) { actor.ai.pathIndex++; return; }
    actor.body.velocity.x = THREE.MathUtils.damp(actor.body.velocity.x, (dx / distance) * speed, 10, dt);
    actor.body.velocity.z = THREE.MathUtils.damp(actor.body.velocity.z, (dz / distance) * speed, 10, dt);
    const targetYaw = Math.atan2(-dx, -dz);
    actor.yaw = dampAngle(actor.yaw, targetYaw, 9, dt);
  }

  private updateCombat(actor: Actor, target: Actor, dt: number) {
    const delta = target.body.position.clone().sub(actor.body.position); delta.y = 0;
    const distance = Math.max(0.1, delta.length());
    const dir = delta.clone().divideScalar(distance);
    const targetYaw = Math.atan2(-dir.x, -dir.z);
    actor.yaw = dampAngle(actor.yaw, targetYaw, 13, dt);
    let moveX = 0, moveZ = 0;
    if (distance > 19) { moveX = dir.x; moveZ = dir.z; }
    else if (distance < 7) { moveX = -dir.x; moveZ = -dir.z; }
    else { moveX = -dir.z * actor.ai.strafe; moveZ = dir.x * actor.ai.strafe; }
    const speed = 3.4;
    actor.body.velocity.x = THREE.MathUtils.damp(actor.body.velocity.x, moveX * speed, 8, dt);
    actor.body.velocity.z = THREE.MathUtils.damp(actor.body.velocity.z, moveZ * speed, 8, dt);
    if (actor.primary && actor.current === actor.secondary && distance > 13) {
      actor.current = actor.primary; actor.rig.setWeapon(actor.primary); actor.reloading = false;
    }
    const spec = WEAPONS[actor.current];
    const aim = target.body.position.clone().add(new THREE.Vector3(0, Math.random() < 0.13 ? 1.72 : 1.16, 0));
    const origin = actor.body.position.clone().add(new THREE.Vector3(0, 1.43, 0));
    const direction = aim.sub(origin).normalize();
    const right = new THREE.Vector3().crossVectors(direction, new THREE.Vector3(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(right, direction).normalize();
    const inaccuracy = (0.012 + distance * 0.00075) * (actor.current === 'awp' ? 0.35 : 1);
    direction.addScaledVector(right, (Math.random() - 0.5) * inaccuracy * 2).addScaledVector(up, (Math.random() - 0.5) * inaccuracy * 2).normalize();
    const yawError = Math.abs(angleDifference(actor.yaw, targetYaw));
    if (yawError < 0.16 && this.time >= actor.nextFire) this.fireWeapon(actor, direction);
    if (spec.id === 'knife' && distance < 2 && yawError < 0.3) this.fireWeapon(actor, direction);
  }

  private updateEffects(dt: number) {
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const tracer = this.tracers[i]; tracer.life -= dt;
      (tracer.line.material as THREE.LineBasicMaterial).opacity = Math.max(0, tracer.life / tracer.maxLife);
      if (tracer.life <= 0) { this.scene.remove(tracer.line); tracer.line.geometry.dispose(); (tracer.line.material as THREE.Material).dispose(); this.tracers.splice(i, 1); }
    }
    for (let i = this.impacts.length - 1; i >= 0; i--) {
      const impact = this.impacts[i]; impact.life -= dt; impact.mesh.scale.multiplyScalar(1 + dt * 5);
      if (impact.life <= 0) { this.scene.remove(impact.mesh); impact.mesh.geometry.dispose(); (impact.mesh.material as THREE.Material).dispose(); this.impacts.splice(i, 1); }
    }
    for (let i = this.explosions.length - 1; i >= 0; i--) {
      const explosion = this.explosions[i]; explosion.life -= dt;
      explosion.mesh.scale.setScalar(1 + (1.2 - explosion.life) * 13);
      (explosion.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, explosion.life / 1.2);
      explosion.light.intensity = Math.max(0, explosion.life * 15);
      if (explosion.life <= 0) {
        this.scene.remove(explosion.mesh, explosion.light); explosion.mesh.geometry.dispose(); (explosion.mesh.material as THREE.Material).dispose(); this.explosions.splice(i, 1);
      }
    }
  }

  private updateCamera(dt: number) {
    if (this.status === 'menu') {
      const angle = this.time * 0.035;
      this.camera.position.set(Math.cos(angle) * 46, 30, Math.sin(angle) * 43 + 4);
      this.camera.lookAt(0, 0, -3); this.camera.fov = 55; this.camera.updateProjectionMatrix();
      if (this.viewWeapon) this.viewWeapon.visible = false;
      return;
    }
    const actor = this.controlled;
    if (!actor) return;
    if (actor.alive) {
      const speed = Math.hypot(actor.body.velocity.x, actor.body.velocity.z);
      const bob = actor.body.onGround ? Math.sin(this.moveBob * 2) * Math.min(speed / 5.4, 1) * 0.028 : 0;
      this.camera.position.set(actor.body.position.x, actor.body.position.y + 1.62 + bob, actor.body.position.z);
      this.camera.rotation.order = 'YXZ';
      this.camera.rotation.set(actor.pitch + actor.recoil * 0.38, actor.yaw, 0);
      const targetFov = actor.scoped && WEAPONS[actor.current].scoped ? 26 : 75;
      this.camera.fov = THREE.MathUtils.damp(this.camera.fov, targetFov, 14, dt); this.camera.updateProjectionMatrix();
      if (this.viewWeapon) this.viewWeapon.visible = !actor.scoped;
      this.weaponRoot.position.set(0.34 + this.sway.x + Math.sin(this.moveBob) * 0.008, -0.31 + this.sway.y + Math.abs(Math.cos(this.moveBob)) * 0.009 - actor.shotKick * 0.045, -0.62 + actor.shotKick * 0.09);
      this.weaponRoot.rotation.set(0.02 + actor.shotKick * 0.08 + this.sway.y, -0.035 - this.sway.x, actor.shotKick * 0.03);
      this.viewFlash.visible = actor.shotKick > 0.72;
      this.viewFlash.scale.setScalar(0.7 + Math.random() * 0.7);
    } else {
      this.camera.position.set(actor.body.position.x, actor.body.position.y + 2.4, actor.body.position.z + 2);
      this.camera.lookAt(actor.body.position.x, actor.body.position.y + 0.8, actor.body.position.z - 4);
      if (this.viewWeapon) this.viewWeapon.visible = false;
    }
    this.sway.multiplyScalar(Math.exp(-10 * dt));
  }

  private frame = (now: number) => {
    if (this.disposed) return;
    const dt = Math.min((now - this.lastFrame) / 1000, 0.05); this.lastFrame = now;
    this.fpsFrames++; this.fpsTime += dt;
    if (this.fpsTime >= 0.5) { this.fps = Math.round(this.fpsFrames / this.fpsTime); this.fpsFrames = 0; this.fpsTime = 0; }
    if (this.status === 'playing' && !this.paused) {
      this.accumulator += dt;
      const step = 1 / 60;
      while (this.accumulator >= step) { this.update(step); this.accumulator -= step; }
    } else if (this.status === 'menu') {
      this.time += dt;
      for (const actor of this.actors) actor.rig.animate(dt, 0, 0, false);
      this.map.update(dt, this.actors.map((a) => ({ x: a.body.position.x, z: a.body.position.z })));
      this.updateCamera(dt);
    }
    this.renderer.clear(); this.renderer.render(this.scene, this.camera);
    if (this.status === 'playing') { this.renderer.clearDepth(); this.renderer.render(this.viewScene, this.viewCamera); }
    this.raf = requestAnimationFrame(this.frame);
  };

  private interactionInfo() {
    const actor = this.controlled; if (!actor?.alive) return { label: '', progress: 0 };
    if (actor.hasBomb && this.bomb.state === 'carried') {
      const site = pointInSite(actor.body.position.x, actor.body.position.z, 'A') ? 'A' : pointInSite(actor.body.position.x, actor.body.position.z, 'B') ? 'B' : null;
      if (site) return { label: `HOLD E TO PLANT AT ${site}`, progress: actor.ai.interaction / 3.2 };
    }
    if (actor.team === 'CT' && this.bomb.state === 'planted' && Math.hypot(actor.body.position.x - this.bomb.x, actor.body.position.z - this.bomb.z) < 2.1) {
      return { label: 'HOLD E TO DEFUSE', progress: actor.ai.interaction / 6 };
    }
    return { label: '', progress: 0 };
  }

  getSnapshot(): GameSnapshot {
    const actor = this.controlled;
    const interaction = this.interactionInfo();
    const actors: ActorSnapshot[] = this.actors.map((a) => ({
      id: a.id, name: a.name, team: a.team, alive: a.alive, controlled: a.controlled,
      x: a.body.position.x, z: a.body.position.z, yaw: a.yaw, health: Math.ceil(a.health), armor: Math.ceil(a.armor),
      kills: a.kills, deaths: a.deaths, weapon: a.current, ammo: a.weapons[a.current].mag, reserve: a.weapons[a.current].reserve,
      hasBomb: a.hasBomb, visible: a.team === this.playerTeam || this.visibleEnemies.has(a.id), reloading: a.reloading, scoped: a.scoped,
    }));
    const controlledSpec = actor ? WEAPONS[actor.current] : WEAPONS.glock;
    const controlledMove = actor ? Math.hypot(actor.body.velocity.x, actor.body.velocity.z) / 5.4 : 0;
    const crosshairSpread = actor ? (controlledSpec.spread + controlledSpec.moveSpread * controlledMove + actor.recoil * 0.16) * (actor.scoped ? 0.18 : 1) : 0;
    const currentMessage = this.time < this.messageUntil ? this.message : this.phase === 'planted' ? 'BOMB IS ACTIVE' : this.phase === 'buy' ? 'BUY PHASE' : '';
    const currentSubmessage = this.time < this.messageUntil ? this.submessage : this.phase === 'planted' ? 'T defend · CT defuse' : '';
    return {
      status: this.status, paused: this.paused, pointerLocked: this.pointerLocked, phase: this.phase, round: this.round, maxRounds: this.maxRounds,
      roundTime: Math.ceil(this.roundTime), bombTimer: Math.ceil(this.bomb.timer), buyTime: Math.ceil(this.buyTime), score: { ...this.score }, actors,
      controlledId: this.controlledId, killfeed: [...this.killfeed], bomb: { ...this.bomb }, message: currentMessage, submessage: currentSubmessage,
      interactProgress: interaction.progress, interactLabel: interaction.label, hitMarker: this.time - this.lastHit,
      damageFlash: this.time - this.lastDamage, scope: actor?.scoped ? 1 : 0, crosshairSpread, fps: this.fps,
      spectating: !this.actors[this.playerActorId]?.alive, roundResult: this.roundResult, canBuy: this.round > 1 && this.phase === 'buy', buyOpen: this.buyOpen,
    };
  }

  private emitSnapshot() { this.callbacks.onSnapshot(this.getSnapshot()); }

  dispose() {
    this.disposed = true; cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.resize);
    window.removeEventListener('keydown', this.onKeyDown); window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('mousemove', this.onMouseMove); window.removeEventListener('mousedown', this.onMouseDown);
    window.removeEventListener('mouseup', this.onMouseUp); window.removeEventListener('contextmenu', this.onContextMenu);
    window.removeEventListener('blur', this.onBlur); document.removeEventListener('pointerlockchange', this.onPointerLockChange);
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
    this.audio.dispose();
    const disposeTree = (root: THREE.Object3D) => root.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        for (const mat of materials) {
          const map = (mat as THREE.MeshStandardMaterial).map; if (map) map.dispose(); mat.dispose();
        }
      }
    });
    disposeTree(this.scene);
    disposeTree(this.viewScene);
    this.renderer.dispose();
  }
}

function dampAngle(current: number, target: number, lambda: number, dt: number) {
  return current + angleDifference(current, target) * (1 - Math.exp(-lambda * dt));
}

function angleDifference(current: number, target: number) {
  let difference = (target - current) % (Math.PI * 2);
  if (difference > Math.PI) difference -= Math.PI * 2;
  if (difference < -Math.PI) difference += Math.PI * 2;
  return difference;
}
