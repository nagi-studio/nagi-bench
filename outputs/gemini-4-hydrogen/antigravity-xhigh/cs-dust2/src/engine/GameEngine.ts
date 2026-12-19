import * as THREE from 'three';
import {
  CT_BOT_NAMES,
  ECONOMY,
  PHYSICS,
  ROUND_CONFIG,
  T_BOT_NAMES,
} from './constants';
import { BotController } from './ai/botController';
import { SoundEngine } from './audio/soundEngine';
import { CharacterRig } from './entities/characterRig';
import { ViewModelRenderer } from './entities/viewmodel';
import { buildDust2Scene } from './map/dust2Builder';
import { createDust2MapData, type Dust2MapData } from './map/dust2Data';
import { Dust2NavGraph } from './map/dust2Nav';
import {
  clamp,
  dist2D,
  dist3D,
  lerp,
  lookAnglesToDir,
  normalizeAngle,
  normalizeVec3,
  randomRange,
} from './math';
import { resolveShotRay } from './physics/combat';
import { WorldPhysics } from './physics/worldPhysics';
import {
  createWeaponState,
  getDefaultPistolForTeam,
  WEAPONS,
} from './weapons';
import type {
  ActorState,
  C4Data,
  DamageDirectionIndicator,
  HitMarkerInfo,
  HudSnapshot,
  KillFeedItem,
  RoundPhase,
  Team,
  Vec3,
  WeaponId,
  WeaponSlot,
} from '../types/game';

interface TransientEffect {
  mesh: THREE.Object3D;
  expiresAt: number;
  update?: (dt: number) => void;
}

export class GameEngine {
  private readonly container: HTMLElement;
  private readonly onHudUpdate: (snapshot: HudSnapshot) => void;

  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly mapData: Dust2MapData;
  private readonly physics: WorldPhysics;
  private readonly nav: Dust2NavGraph;
  private readonly bots: BotController;
  private readonly sound: SoundEngine;
  private readonly viewmodel: ViewModelRenderer;

  private readonly rigs: Map<string, CharacterRig> = new Map();
  private readonly c4PropGroup: THREE.Group;
  private readonly c4PropLed: THREE.Mesh;
  private readonly effects: TransientEffect[] = [];

  private actors: ActorState[] = [];
  private controlledId = '';
  private viewedId = '';
  private playerTeam: Team = 'CT';
  private matchStarted = false;
  private startWithFullBuy = false;

  private roundNumber = 1;
  private ctScore = 0;
  private tScore = 0;
  private ctLossStreak = 0;
  private tLossStreak = 0;
  private phase: RoundPhase = 'freeze';
  private phaseTimer = ROUND_CONFIG.FREEZE_TIME;
  private roundTimeElapsed = 0;
  private roundWinner: Team | null = null;
  private roundWinReason = '';
  private matchWinner: Team | null = null;
  private announcement: string | null = null;
  private announcementUntil = 0;

  private c4: C4Data = {
    state: 'carried',
    carrierId: null,
    planterId: null,
    defuserId: null,
    position: { x: 0, y: 0, z: 0 },
    site: null,
    plantProgress: 0,
    defuseProgress: 0,
    bombTimer: ROUND_CONFIG.C4_EXPLODE_TIME,
    bombDuration: ROUND_CONFIG.C4_EXPLODE_TIME,
  };
  private nextBombBeepAt = 0;
  private nextPlantSoundAt = 0;
  private wasDefusingLastTick = false;

  private killfeed: KillFeedItem[] = [];
  private hitmarker: HitMarkerInfo | null = null;
  private damageIndicators: DamageDirectionIndicator[] = [];
  private dmgIndicatorId = 1;
  private screenShake = 0;

  // Input state
  private keys = new Set<string>();
  private mouseDownLeft = false;
  private mouseJustPressedLeft = false;
  private pointerLocked = false;
  private buyMenuOpen = false;
  private scoreboardOpen = false;
  private pauseMenuOpen = false;
  private sensitivity = 1.0;

  private simTime = 0;
  private accumulator = 0;
  private lastRafTime = 0;
  private rafId = 0;
  private lastHudEmit = 0;
  private destroyed = false;

  constructor(container: HTMLElement, onHudUpdate: (snapshot: HudSnapshot) => void) {
    this.container = container;
    this.onHudUpdate = onHudUpdate;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      PHYSICS.DEFAULT_FOV,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.08,
      240
    );
    this.scene.add(this.camera);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    this.mapData = createDust2MapData();
    this.physics = new WorldPhysics(this.mapData);
    this.nav = new Dust2NavGraph();
    this.bots = new BotController(this.nav, this.physics);
    this.sound = new SoundEngine();

    buildDust2Scene(this.scene, this.mapData);

    this.viewmodel = new ViewModelRenderer();
    this.camera.add(this.viewmodel.root);

    // Procedural C4 world prop
    this.c4PropGroup = new THREE.Group();
    const c4Body = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.11, 0.36),
      new THREE.MeshStandardMaterial({ color: 0xb89f6b, roughness: 0.72 })
    );
    c4Body.position.y = 0.055;
    c4Body.castShadow = true;
    const c4Pad = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.02, 0.16),
      new THREE.MeshStandardMaterial({ color: 0x20242a, roughness: 0.5 })
    );
    c4Pad.position.set(0, 0.115, 0.03);
    this.c4PropLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.04, 0.05),
      new THREE.MeshBasicMaterial({ color: 0xff2222 })
    );
    this.c4PropLed.position.set(0.07, 0.13, -0.09);
    this.c4PropGroup.add(c4Body, c4Pad, this.c4PropLed);
    this.c4PropGroup.visible = false;
    this.scene.add(this.c4PropGroup);

    this.initMatch('CT', false, false);
    this.bindEvents();
    this.lastRafTime = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  public startMatch(team: Team, startFullBuy = false): void {
    this.sound.unlock();
    this.initMatch(team, startFullBuy, true);
    this.requestPointerLock();
    this.emitHud(true);
  }

  public restartMatch(): void {
    this.startMatch(this.playerTeam, this.startWithFullBuy);
  }

  public setSensitivity(sens: number): void {
    this.sensitivity = clamp(sens, 0.2, 3.0);
    this.emitHud(true);
  }

  public toggleBuyMenu(open?: boolean): void {
    if (!this.matchStarted) return;
    const next = open ?? !this.buyMenuOpen;
    this.buyMenuOpen = next;
    if (next && document.pointerLockElement === this.renderer.domElement) {
      document.exitPointerLock();
    } else if (!next && !this.pauseMenuOpen) {
      this.requestPointerLock();
    }
    this.emitHud(true);
  }

  public resumeGame(): void {
    this.pauseMenuOpen = false;
    this.buyMenuOpen = false;
    this.requestPointerLock();
    this.emitHud(true);
  }

  public requestPointerLock(): void {
    this.sound.unlock();
    if (document.pointerLockElement !== this.renderer.domElement) {
      this.renderer.domElement.requestPointerLock?.();
    }
  }

  public isPistolRound(): boolean {
    return this.roundNumber === 1 && !this.startWithFullBuy;
  }

  public isInBuyZone(actor: ActorState): boolean {
    if (this.phase === 'freeze') return true;
    if (this.phase === 'live' && this.roundTimeElapsed <= ROUND_CONFIG.BUY_WINDOW_TIME) {
      const spawns = actor.team === 'CT' ? this.mapData.ctSpawns : this.mapData.tSpawns;
      return spawns.some((s) => dist2D(actor.position.x, actor.position.z, s.x, s.z) < 12.5);
    }
    return false;
  }

  public buyWeapon(weaponId: WeaponId): boolean {
    const human = this.actors.find((a) => a.id === this.controlledId);
    if (!human || !human.alive || !this.isInBuyZone(human)) return false;

    const spec = WEAPONS[weaponId];
    if (!spec || spec.isMelee) return false;
    if (spec.teamRestriction && spec.teamRestriction !== human.team) return false;
    if (this.isPistolRound() && spec.slot === 'primary') return false;
    if (human.money < spec.price) return false;

    // Already owns exact weapon with full ammo
    const currentInSlot = human.inventory[spec.slot];
    if (currentInSlot?.weaponId === weaponId && currentInSlot.ammoReserve >= spec.reserveMax) {
      return false;
    }

    human.money -= spec.price;
    human.inventory[spec.slot] = createWeaponState(weaponId);
    human.activeSlot = spec.slot;
    human.scopeLevel = 0;
    human.reloadingUntil = 0;
    this.viewmodel.triggerDraw();
    this.sound.playReload(weaponId);
    this.emitHud(true);
    return true;
  }

  public buyArmor(withHelmet: boolean): boolean {
    const human = this.actors.find((a) => a.id === this.controlledId);
    if (!human || !human.alive || !this.isInBuyZone(human)) return false;
    const price = withHelmet ? ECONOMY.KEVLAR_HELMET_PRICE : ECONOMY.KEVLAR_PRICE;
    if (this.isPistolRound() && withHelmet) return false;
    if (human.money < price) return false;
    if (human.armor >= 100 && (!withHelmet || human.hasHelmet)) return false;

    human.money -= price;
    human.armor = 100;
    if (withHelmet) human.hasHelmet = true;
    this.emitHud(true);
    return true;
  }

  public takeOverSpectatedBot(): void {
    const human = this.actors.find((a) => a.id === this.controlledId);
    const viewed = this.actors.find((a) => a.id === this.viewedId);
    if (!human || human.alive || !viewed || !viewed.alive || viewed.team !== human.team || viewed.isHuman) {
      return;
    }
    human.isHuman = false;
    viewed.isHuman = true;
    this.controlledId = viewed.id;
    this.viewedId = viewed.id;
    this.showAnnouncement(`控制接管: ${viewed.name}`, 2.5);
    this.viewmodel.triggerDraw();
    this.emitHud(true);
  }

  private initMatch(team: Team, startFullBuy: boolean, started: boolean): void {
    this.playerTeam = team;
    this.startWithFullBuy = startFullBuy;
    this.matchStarted = started;
    this.roundNumber = 1;
    this.ctScore = 0;
    this.tScore = 0;
    this.ctLossStreak = 0;
    this.tLossStreak = 0;
    this.matchWinner = null;
    this.killfeed = [];
    this.buyMenuOpen = false;
    this.pauseMenuOpen = false;

    // Clear old rigs
    for (const rig of this.rigs.values()) {
      this.scene.remove(rig.root);
    }
    this.rigs.clear();
    this.actors = [];

    const startMoney = startFullBuy ? 10000 : ECONOMY.PISTOL_START_MONEY;

    // Create 5 CTs + 5 Ts
    for (let i = 0; i < 5; i++) {
      const isHumanCT = team === 'CT' && i === 0;
      const actor = this.createActor(
        `ct_${i}`,
        isHumanCT ? 'YOU (CT)' : CT_BOT_NAMES[i],
        'CT',
        isHumanCT,
        startMoney
      );
      this.actors.push(actor);
      const rig = new CharacterRig('CT');
      this.rigs.set(actor.id, rig);
      this.scene.add(rig.root);
    }

    for (let i = 0; i < 5; i++) {
      const isHumanT = team === 'T' && i === 0;
      const actor = this.createActor(
        `t_${i}`,
        isHumanT ? 'YOU (T)' : T_BOT_NAMES[i],
        'T',
        isHumanT,
        startMoney
      );
      this.actors.push(actor);
      const rig = new CharacterRig('T');
      this.rigs.set(actor.id, rig);
      this.scene.add(rig.root);
    }

    this.setupRound();
  }

  private createActor(
    id: string,
    name: string,
    team: Team,
    isHuman: boolean,
    money: number
  ): ActorState {
    const pistol = getDefaultPistolForTeam(team);
    return {
      id,
      name,
      team,
      isHuman,
      alive: true,
      hp: 100,
      maxHp: 100,
      armor: 100,
      hasHelmet: false,
      money,
      kills: 0,
      deaths: 0,
      position: { x: 0, y: 0, z: 0 },
      velocity: { x: 0, y: 0, z: 0 },
      yaw: 0,
      pitch: 0,
      grounded: true,
      crouching: false,
      walking: false,
      activeSlot: 'secondary',
      lastWeaponSlot: 'secondary',
      inventory: {
        primary: null,
        secondary: createWeaponState(pistol),
        melee: createWeaponState('knife'),
      },
      hasC4: false,
      reloadingUntil: 0,
      reloadDuration: 0,
      nextFireTime: 0,
      equipReadyTime: 0,
      recoilPitch: 0,
      recoilYaw: 0,
      spreadBloom: 0,
      scopeLevel: 0,
      stepAccum: 0,
      animWalkPhase: Math.random() * 6,
      muzzleFlashUntil: 0,
      hurtFlashUntil: 0,
      lastHitZone: null,
      spottedByEnemyUntil: 0,
      bot: {
        intent: 'HOLD',
        targetSite: 'A',
        assignedNodeId: 'ct_spawn_center',
        path: [],
        pathIndex: 0,
        targetEnemyId: null,
        lastEnemySeenPos: null,
        lastEnemySeenAt: -10,
        reactionReadyAt: 0,
        burstCounter: 0,
        burstCooldownUntil: 0,
        strafeDir: 1,
        strafeTimer: 1,
        stuckTimer: 0,
        lastProgressPos: { x: 0, y: 0, z: 0 },
        repathAt: 0,
        noiseOffset: 1,
      },
    };
  }

  private setupRound(): void {
    // Re-enable human ownership on original slot 0 of playerTeam
    for (const a of this.actors) {
      a.isHuman = (this.playerTeam === 'CT' && a.id === 'ct_0') || (this.playerTeam === 'T' && a.id === 't_0');
      a.name = a.isHuman
        ? `YOU (${a.team})`
        : a.team === 'CT'
          ? CT_BOT_NAMES[Number(a.id.split('_')[1])]
          : T_BOT_NAMES[Number(a.id.split('_')[1])];
    }

    const human = this.actors.find((a) => a.isHuman)!;
    this.controlledId = human.id;
    this.viewedId = human.id;

    let ctIdx = 0;
    let tIdx = 0;
    const isPistol = this.isPistolRound();

    for (const a of this.actors) {
      const wasDead = !a.alive;
      a.alive = true;
      a.hp = 100;
      a.velocity = { x: 0, y: 0, z: 0 };
      a.pitch = 0;
      a.crouching = false;
      a.walking = false;
      a.reloadingUntil = 0;
      a.recoilPitch = 0;
      a.recoilYaw = 0;
      a.spreadBloom = 0;
      a.scopeLevel = 0;
      a.hasC4 = false;
      a.spottedByEnemyUntil = 0;
      a.hurtFlashUntil = 0;
      a.muzzleFlashUntil = 0;

      if (isPistol) {
        // Strict Pistol Round setup: only default pistol + knife + pistol-round Kevlar (no helmet, no primary)
        a.inventory.primary = null;
        a.inventory.secondary = createWeaponState(getDefaultPistolForTeam(a.team));
        a.armor = 100;
        a.hasHelmet = false;
        a.activeSlot = 'secondary';
        a.lastWeaponSlot = 'secondary';
      } else {
        if (wasDead || !a.inventory.secondary) {
          a.inventory.secondary = createWeaponState(getDefaultPistolForTeam(a.team));
        } else {
          const secSpec = WEAPONS[a.inventory.secondary.weaponId];
          a.inventory.secondary.ammoInMag = secSpec.magSize;
          a.inventory.secondary.ammoReserve = secSpec.reserveMax;
        }
        if (wasDead) {
          a.inventory.primary = null;
          a.armor = 0;
          a.hasHelmet = false;
        } else if (a.inventory.primary) {
          const priSpec = WEAPONS[a.inventory.primary.weaponId];
          a.inventory.primary.ammoInMag = priSpec.magSize;
          a.inventory.primary.ammoReserve = priSpec.reserveMax;
        }

        if (!a.isHuman) {
          this.botAutoBuy(a, a.team === 'CT' ? ctIdx : tIdx);
        } else if (this.startWithFullBuy && !a.inventory.primary) {
          a.inventory.primary = createWeaponState(a.team === 'CT' ? 'm4a4' : 'ak47');
          a.armor = 100;
          a.hasHelmet = true;
        }

        a.activeSlot = a.inventory.primary ? 'primary' : 'secondary';
        a.lastWeaponSlot = a.activeSlot;
      }

      if (a.team === 'CT') {
        const sp = this.mapData.ctSpawns[ctIdx % this.mapData.ctSpawns.length];
        a.position = { ...sp };
        a.yaw = Math.PI; // face South toward Mid/Site
        ctIdx++;
      } else {
        const sp = this.mapData.tSpawns[tIdx % this.mapData.tSpawns.length];
        a.position = { ...sp };
        a.yaw = 0; // face North (-Z) toward Mid
        tIdx++;
      }
    }

    // Assign C4 to a Terrorist (Human on odd rounds when T, or random T bot)
    const tActors = this.actors.filter((a) => a.team === 'T');
    const carrier =
      this.playerTeam === 'T' && this.roundNumber % 2 === 1
        ? tActors[0]
        : tActors[1 + (this.roundNumber % Math.max(1, tActors.length - 1))];
    carrier.hasC4 = true;

    this.c4 = {
      state: 'carried',
      carrierId: carrier.id,
      planterId: null,
      defuserId: null,
      position: { ...carrier.position },
      site: null,
      plantProgress: 0,
      defuseProgress: 0,
      bombTimer: ROUND_CONFIG.C4_EXPLODE_TIME,
      bombDuration: ROUND_CONFIG.C4_EXPLODE_TIME,
    };
    this.c4PropGroup.visible = false;
    this.nextBombBeepAt = 0;
    this.wasDefusingLastTick = false;

    this.bots.assignRoundRoles(this.actors, this.roundNumber);

    this.phase = 'freeze';
    this.phaseTimer = ROUND_CONFIG.FREEZE_TIME;
    this.roundTimeElapsed = 0;
    this.roundWinner = null;
    this.roundWinReason = '';
    this.hitmarker = null;
    this.damageIndicators = [];

    if (isPistol) {
      this.showAnnouncement(`ROUND ${this.roundNumber} • 手枪局 (PISTOL ROUND)`, 3.5);
    } else {
      this.showAnnouncement(`ROUND ${this.roundNumber} • 按 [B] 购买装备`, 3.2);
    }
    this.sound.playRoundEvent('start');
    this.viewmodel.triggerDraw();
    this.emitHud(true);
  }

  private botAutoBuy(bot: ActorState, slotIdx: number): void {
    // Always get armor+helmet if affordable
    if (bot.armor < 80 || !bot.hasHelmet) {
      if (bot.money >= ECONOMY.KEVLAR_HELMET_PRICE) {
        bot.money -= ECONOMY.KEVLAR_HELMET_PRICE;
        bot.armor = 100;
        bot.hasHelmet = true;
      } else if (bot.money >= ECONOMY.KEVLAR_PRICE && bot.armor < 70) {
        bot.money -= ECONOMY.KEVLAR_PRICE;
        bot.armor = 100;
      }
    }

    if (!bot.inventory.primary) {
      // Slot 2 bot acts as dedicated AWPer if rich!
      if (slotIdx === 2 && bot.money >= WEAPONS.awp.price) {
        bot.money -= WEAPONS.awp.price;
        bot.inventory.primary = createWeaponState('awp');
      } else {
        const rifleId: WeaponId = bot.team === 'CT' ? 'm4a4' : 'ak47';
        const price = WEAPONS[rifleId].price;
        if (bot.money >= price) {
          bot.money -= price;
          bot.inventory.primary = createWeaponState(rifleId);
        } else if (bot.money >= WEAPONS.deagle.price && bot.inventory.secondary?.weaponId !== 'deagle') {
          bot.money -= WEAPONS.deagle.price;
          bot.inventory.secondary = createWeaponState('deagle');
        }
      }
    }
  }

  private showAnnouncement(text: string, duration = 2.8): void {
    this.announcement = text;
    this.announcementUntil = this.simTime + duration;
  }

  private loop = (now: number): void => {
    if (this.destroyed) return;
    const rawDt = Math.min(PHYSICS.MAX_FRAME_DT, Math.max(0, (now - this.lastRafTime) / 1000));
    this.lastRafTime = now;

    if (this.matchStarted && !this.pauseMenuOpen) {
      this.accumulator += rawDt;
      while (this.accumulator >= PHYSICS.FIXED_DT) {
        this.fixedUpdate(PHYSICS.FIXED_DT);
        this.accumulator -= PHYSICS.FIXED_DT;
      }
    }

    this.renderFrame(rawDt);

    if (now - this.lastHudEmit >= 40) {
      this.emitHud(false);
    }

    this.rafId = requestAnimationFrame(this.loop);
  };

  private fixedUpdate(dt: number): void {
    this.simTime += dt;
    this.screenShake = Math.max(0, this.screenShake - dt * 5.5);

    // Update phase timers
    if (this.phase === 'freeze') {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.phase = 'live';
        this.phaseTimer = ROUND_CONFIG.ROUND_TIME;
        this.buyMenuOpen = false;
        this.showAnnouncement('GO! 战斗开始', 1.8);
        this.sound.playRoundEvent('start');
        this.emitHud(true);
      }
    } else if (this.phase === 'live') {
      this.roundTimeElapsed += dt;
      if (this.c4.state !== 'planted') {
        this.phaseTimer -= dt;
      }
    } else if (this.phase === 'round_end') {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        if (this.ctScore >= ROUND_CONFIG.WIN_SCORE || this.tScore >= ROUND_CONFIG.WIN_SCORE || this.roundNumber >= ROUND_CONFIG.MAX_ROUNDS) {
          this.matchWinner = this.ctScore >= this.tScore ? 'CT' : 'T';
          this.initMatch(this.playerTeam, this.startWithFullBuy, true);
          return;
        }
        this.roundNumber++;
        this.setupRound();
        return;
      }
    }

    const isFreeze = this.phase === 'freeze';
    let anyPlantingThisTick = false;
    let anyDefusingThisTick = false;

    for (const actor of this.actors) {
      if (!actor.alive) continue;

      // Finish pending reload
      if (actor.reloadingUntil > 0 && this.simTime >= actor.reloadingUntil) {
        actor.reloadingUntil = 0;
        const slot = actor.activeSlot === 'c4' ? null : actor.inventory[actor.activeSlot];
        if (slot) {
          const spec = WEAPONS[slot.weaponId];
          const needed = spec.magSize - slot.ammoInMag;
          const load = Math.min(needed, slot.ammoReserve);
          slot.ammoInMag += load;
          slot.ammoReserve -= load;
        }
      }

      // Recover recoil & spread bloom
      actor.recoilPitch = lerp(actor.recoilPitch, 0, Math.min(1, dt * 8.5));
      actor.recoilYaw = lerp(actor.recoilYaw, 0, Math.min(1, dt * 8.5));
      actor.spreadBloom = Math.max(0, actor.spreadBloom - dt * 0.14);

      if (actor.isHuman) {
        const res = this.updateHumanActor(actor, dt, isFreeze);
        if (res.wantPlant) anyPlantingThisTick = true;
        if (res.wantDefuse) anyDefusingThisTick = true;
      } else {
        const out = this.bots.updateBot(
          actor,
          this.actors,
          this.c4,
          this.mapData.plantZones,
          this.simTime,
          dt,
          isFreeze
        );
        if (out.switchSlot) {
          this.switchActorSlot(actor, out.switchSlot);
        }
        actor.scopeLevel = out.wantScope;
        actor.crouching = out.move.crouch;
        const physRes = this.physics.stepCharacter(
          actor.position,
          actor.velocity,
          actor.grounded,
          out.move,
          dt
        );
        actor.grounded = physRes.grounded;

        if (!isFreeze) {
          if (out.reload) this.startReload(actor);
          if (out.fire) this.tryFireWeapon(actor);
          if (out.wantPlant) {
            this.advanceC4Plant(actor, dt);
            anyPlantingThisTick = true;
          }
          if (out.wantDefuse) {
            this.advanceC4Defuse(actor, dt);
            anyDefusingThisTick = true;
          }
        }
      }

      // Walk animation & footsteps
      const horizSpeed = Math.hypot(actor.velocity.x, actor.velocity.z);
      if (actor.grounded && horizSpeed > 0.45) {
        actor.animWalkPhase += horizSpeed * dt * 2.2;
        actor.stepAccum += horizSpeed * dt;
        if (actor.stepAccum >= 2.15) {
          actor.stepAccum = 0;
          if (actor.id === this.viewedId && !actor.walking && !actor.crouching) {
            this.sound.playFootstep(false, this.physics.isInTunnel(actor.position.x, actor.position.z));
          }
        }
      }
    }

    // Reset incomplete plant / defuse if interrupted
    if (!anyPlantingThisTick && this.c4.state === 'planting') {
      this.c4.state = 'carried';
      this.c4.plantProgress = 0;
      this.c4.planterId = null;
    }
    if (!anyDefusingThisTick) {
      this.c4.defuseProgress = 0;
      this.c4.defuserId = null;
      this.wasDefusingLastTick = false;
    }

    this.updateC4Tick(dt);
    this.checkRoundWinConditions();

    // Update transient tracer & spark lifetimes
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const fx = this.effects[i];
      fx.update?.(dt);
      if (this.simTime >= fx.expiresAt) {
        this.scene.remove(fx.mesh);
        this.effects.splice(i, 1);
      }
    }

    this.mouseJustPressedLeft = false;
  }

  private updateHumanActor(
    actor: ActorState,
    dt: number,
    isFreeze: boolean
  ): { wantPlant: boolean; wantDefuse: boolean } {
    const canAct = !this.buyMenuOpen && !this.pauseMenuOpen;
    let forward = 0;
    let strafe = 0;
    if (canAct) {
      if (this.keys.has('KeyW')) forward += 1;
      if (this.keys.has('KeyS')) forward -= 1;
      if (this.keys.has('KeyD')) strafe += 1;
      if (this.keys.has('KeyA')) strafe -= 1;
    }

    actor.walking = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    actor.crouching = this.keys.has('ControlLeft') || this.keys.has('KeyC');
    const jump = canAct && this.keys.has('Space');

    const fwdX = -Math.sin(actor.yaw);
    const fwdZ = -Math.cos(actor.yaw);
    const rightX = Math.cos(actor.yaw);
    const rightZ = -Math.sin(actor.yaw);

    const wishX = fwdX * forward + rightX * strafe;
    const wishZ = fwdZ * forward + rightZ * strafe;

    const activeSpec =
      actor.activeSlot === 'c4'
        ? WEAPONS.knife
        : WEAPONS[actor.inventory[actor.activeSlot]?.weaponId ?? 'knife'];
    const baseSpeed = actor.crouching
      ? PHYSICS.CROUCH_SPEED
      : actor.walking
        ? PHYSICS.WALK_SPEED
        : PHYSICS.RUN_SPEED;
    const maxSpeed = isFreeze ? 0 : baseSpeed * activeSpec.moveSpeedMult * (actor.scopeLevel > 0 ? 0.65 : 1);

    // Planting slows/halts carrier
    const holdingE = canAct && this.keys.has('KeyE');
    const inZone = actor.hasC4 ? this.physics.getPlantZoneAt(actor.position) : null;
    const wantPlant =
      !isFreeze &&
      this.phase === 'live' &&
      actor.team === 'T' &&
      actor.hasC4 &&
      inZone !== null &&
      this.c4.state !== 'planted' &&
      (holdingE || (actor.activeSlot === 'c4' && this.mouseDownLeft));

    const wantDefuse =
      !isFreeze &&
      this.phase === 'live' &&
      actor.team === 'CT' &&
      this.c4.state === 'planted' &&
      holdingE &&
      dist3D(actor.position, this.c4.position) <= ROUND_CONFIG.C4_INTERACT_RADIUS;

    const physRes = this.physics.stepCharacter(
      actor.position,
      actor.velocity,
      actor.grounded,
      {
        wishX: wantPlant ? 0 : wishX,
        wishZ: wantPlant ? 0 : wishZ,
        maxSpeed: wantPlant ? 0 : maxSpeed,
        jump: !wantPlant && jump,
        crouch: actor.crouching,
      },
      dt
    );
    actor.grounded = physRes.grounded;

    if (!isFreeze && canAct && this.pointerLocked) {
      if (wantPlant) {
        this.advanceC4Plant(actor, dt);
      } else if (wantDefuse) {
        this.advanceC4Defuse(actor, dt);
      } else if (actor.activeSlot !== 'c4') {
        const spec = WEAPONS[actor.inventory[actor.activeSlot]?.weaponId ?? 'knife'];
        const fireTrigger = spec.isAutomatic ? this.mouseDownLeft : this.mouseJustPressedLeft;
        if (fireTrigger) {
          this.tryFireWeapon(actor);
        }
      }
    }

    return { wantPlant, wantDefuse };
  }

  private switchActorSlot(actor: ActorState, slot: WeaponSlot): void {
    if (slot === 'primary' && !actor.inventory.primary) return;
    if (slot === 'secondary' && !actor.inventory.secondary) return;
    if (slot === 'c4' && !actor.hasC4) return;
    if (actor.activeSlot === slot) return;

    if (actor.activeSlot !== 'c4') {
      actor.lastWeaponSlot = actor.activeSlot;
    }
    actor.activeSlot = slot;
    actor.scopeLevel = 0;
    actor.reloadingUntil = 0;
    actor.equipReadyTime = this.simTime + 0.16;
    if (actor.id === this.viewedId) {
      this.viewmodel.triggerDraw();
    }
  }

  private startReload(actor: ActorState): void {
    if (actor.activeSlot === 'c4' || actor.activeSlot === 'melee') return;
    const runtime = actor.inventory[actor.activeSlot];
    if (!runtime) return;
    const spec = WEAPONS[runtime.weaponId];
    if (runtime.ammoInMag >= spec.magSize || runtime.ammoReserve <= 0) return;
    if (this.simTime < actor.reloadingUntil) return;

    actor.scopeLevel = 0;
    actor.reloadDuration = spec.reloadTime;
    actor.reloadingUntil = this.simTime + spec.reloadTime;
    if (actor.id === this.viewedId) {
      this.sound.playReload(spec.id);
    }
  }

  private tryFireWeapon(actor: ActorState): void {
    if (actor.activeSlot === 'c4') return;
    const runtime = actor.inventory[actor.activeSlot];
    if (!runtime) return;
    const spec = WEAPONS[runtime.weaponId];

    if (this.simTime < actor.nextFireTime || this.simTime < actor.equipReadyTime) return;
    if (this.simTime < actor.reloadingUntil) return;

    if (!spec.isMelee) {
      if (runtime.ammoInMag <= 0) {
        if (runtime.ammoReserve > 0) this.startReload(actor);
        return;
      }
      runtime.ammoInMag--;
    }

    const fireInterval = 60 / spec.fireRateRPM;
    actor.nextFireTime = this.simTime + fireInterval;
    actor.muzzleFlashUntil = this.simTime + 0.055;

    const viewed = this.actors.find((a) => a.id === this.viewedId);
    this.sound.playWeaponFire(
      spec.id,
      actor.position,
      viewed?.position,
      viewed?.yaw
    );

    if (actor.id === this.viewedId) {
      this.viewmodel.triggerFire(Boolean(spec.isMelee));
    }

    const eyeY =
      actor.position.y + (actor.crouching ? PHYSICS.CROUCH_EYE_HEIGHT : PHYSICS.STAND_EYE_HEIGHT);
    const origin: Vec3 = { x: actor.position.x, y: eyeY, z: actor.position.z };

    // Calculate spread & recoil direction
    const moveSpeed = Math.hypot(actor.velocity.x, actor.velocity.z);
    let spread = spec.baseSpread + (moveSpeed / PHYSICS.RUN_SPEED) * spec.moveSpread + actor.spreadBloom;
    if (actor.crouching) spread *= spec.crouchSpreadFactor;
    if (!actor.grounded) spread += 0.05;
    if (spec.id === 'awp' && actor.scopeLevel > 0 && moveSpeed < 1.0) {
      spread = 0.0005;
    }
    if (!actor.isHuman) {
      // Balanced bot angular inaccuracy so fights feel fair & tactical
      spread += spec.id === 'awp' ? 0.01 : 0.016;
    }

    const aimYaw = actor.yaw + actor.recoilYaw;
    const aimPitch = clamp(actor.pitch + actor.recoilPitch, -1.45, 1.45);
    const baseDir = lookAnglesToDir(aimYaw, aimPitch);
    const spreadDir = normalizeVec3({
      x: baseDir.x + randomRange(-spread, spread),
      y: baseDir.y + randomRange(-spread, spread),
      z: baseDir.z + randomRange(-spread, spread),
    });

    const result = resolveShotRay(origin, spreadDir, spec, actor, this.actors, this.physics);

    // Apply recoil kick & bloom
    actor.recoilPitch = clamp(actor.recoilPitch + spec.recoilPitch, -0.3, 0.25);
    actor.recoilYaw = clamp(
      actor.recoilYaw + randomRange(-spec.recoilYaw, spec.recoilYaw),
      -0.15,
      0.15
    );
    actor.spreadBloom = Math.min(0.085, actor.spreadBloom + (spec.id === 'ak47' ? 0.016 : 0.009));

    if (actor.isHuman) {
      // Physical camera kick on human shot (especially AK-47 & Deagle!)
      actor.pitch = clamp(actor.pitch + spec.recoilPitch * 0.45, -1.46, 1.46);
      actor.yaw = normalizeAngle(actor.yaw + randomRange(-spec.recoilYaw * 0.25, spec.recoilYaw * 0.25));
      if (spec.id === 'awp' && actor.scopeLevel > 0) {
        actor.scopeLevel = 0; // AWP unscopes on bolt cycle!
      }
    }

    if (!spec.isMelee) {
      // Muzzle tracer start slightly offset forward/right
      const startPt: Vec3 = {
        x: origin.x + spreadDir.x * 0.45 + Math.cos(actor.yaw) * 0.09,
        y: origin.y + spreadDir.y * 0.45 - 0.06,
        z: origin.z + spreadDir.z * 0.45 - Math.sin(actor.yaw) * 0.09,
      };
      this.spawnTracer(startPt, result.endPoint);
    }

    if (result.hitActor && result.hitZone) {
      this.applyHitDamage(actor, result.hitActor, result.damage, result.armorAbsorbed, result.hitZone, spec.shortName, spec.killReward, result.endPoint);
    } else if (result.hitWorld) {
      this.spawnImpact(result.endPoint, false);
    }

    // Auto-reload if magazine hit 0
    if (!spec.isMelee && runtime.ammoInMag === 0 && runtime.ammoReserve > 0) {
      this.startReload(actor);
    }
  }

  private applyHitDamage(
    attacker: ActorState,
    victim: ActorState,
    damage: number,
    armorLoss: number,
    zone: NonNullable<ActorState['lastHitZone']>,
    weaponShort: string,
    killReward: number,
    hitPoint: Vec3
  ): void {
    victim.hp = Math.max(0, victim.hp - damage);
    victim.armor = Math.max(0, victim.armor - armorLoss);
    victim.hurtFlashUntil = this.simTime + 0.22;
    victim.lastHitZone = zone;
    victim.spottedByEnemyUntil = Math.max(victim.spottedByEnemyUntil, this.simTime + 1.0);

    // Alert victim bot immediately toward attacker direction
    if (!victim.isHuman && victim.alive) {
      victim.bot.lastEnemySeenPos = { ...attacker.position };
      victim.bot.lastEnemySeenAt = this.simTime;
      victim.bot.targetEnemyId = attacker.id;
      victim.bot.reactionReadyAt = Math.min(victim.bot.reactionReadyAt, this.simTime + 0.16);
    }

    this.spawnImpact(hitPoint, true);

    const isHeadshot = zone === 'head';
    const killed = victim.hp <= 0;

    if (attacker.id === this.viewedId) {
      this.sound.playHitFeedback(isHeadshot);
      this.hitmarker = {
        until: this.simTime + 0.22,
        headshot: isHeadshot,
        kill: killed,
      };
    }

    if (victim.id === this.viewedId) {
      const angleToAttacker = Math.atan2(
        -(attacker.position.x - victim.position.x),
        -(attacker.position.z - victim.position.z)
      );
      this.damageIndicators.push({
        id: this.dmgIndicatorId++,
        fromAngle: normalizeAngle(angleToAttacker - victim.yaw),
        until: this.simTime + 0.9,
      });
      this.screenShake = Math.min(0.45, this.screenShake + 0.16);
    }

    if (killed) {
      this.killActor(victim, attacker, weaponShort, isHeadshot, killReward);
    }
    this.emitHud(true);
  }

  private killActor(
    victim: ActorState,
    attacker: ActorState | null,
    weaponShort: string,
    headshot: boolean,
    killReward: number
  ): void {
    victim.alive = false;
    victim.hp = 0;
    victim.scopeLevel = 0;
    victim.reloadingUntil = 0;
    victim.deaths++;

    if (attacker && attacker.id !== victim.id) {
      attacker.kills++;
      attacker.money = Math.min(ECONOMY.MAX_MONEY, attacker.money + killReward);
      if (attacker.id === this.viewedId) {
        this.sound.playKillChime();
      }
    }

    // Drop C4 if victim was carrying it
    if (victim.hasC4 && this.c4.state !== 'planted') {
      victim.hasC4 = false;
      this.c4.state = 'dropped';
      this.c4.carrierId = null;
      this.c4.planterId = null;
      this.c4.plantProgress = 0;
      const floorY = this.physics.getFloorHeight(victim.position.x, victim.position.z, victim.position.y);
      this.c4.position = { x: victim.position.x, y: floorY, z: victim.position.z };
      this.c4PropGroup.position.set(this.c4.position.x, this.c4.position.y, this.c4.position.z);
      this.c4PropGroup.visible = true;
      this.showAnnouncement('C4 炸弹已掉落!', 2.2);
    }

    this.killfeed.unshift({
      id: `${this.simTime.toFixed(3)}_${victim.id}`,
      killerName: attacker ? attacker.name : 'C4 Bomb',
      killerTeam: attacker ? attacker.team : 'T',
      victimName: victim.name,
      victimTeam: victim.team,
      weaponShort,
      headshot,
      timestamp: this.simTime,
    });
    if (this.killfeed.length > 5) {
      this.killfeed.length = 5;
    }

    // Switch viewed camera if the currently viewed actor died
    if (victim.id === this.viewedId) {
      const nextTeammate = this.actors.find((a) => a.alive && a.team === victim.team);
      if (nextTeammate) {
        this.viewedId = nextTeammate.id;
        this.viewmodel.triggerDraw();
      }
    }
  }

  private advanceC4Plant(actor: ActorState, dt: number): void {
    const zone = this.physics.getPlantZoneAt(actor.position);
    if (!zone || !actor.hasC4 || this.c4.state === 'planted') return;

    this.c4.state = 'planting';
    this.c4.planterId = actor.id;
    this.c4.site = zone.site;
    this.c4.plantProgress = Math.min(ROUND_CONFIG.C4_PLANT_TIME, this.c4.plantProgress + dt);

    if (this.simTime >= this.nextPlantSoundAt) {
      this.nextPlantSoundAt = this.simTime + 0.34;
      if (dist3D(actor.position, this.getListenerPos()) < 26) {
        this.sound.playC4PlantStep();
      }
    }

    if (this.c4.plantProgress >= ROUND_CONFIG.C4_PLANT_TIME) {
      actor.hasC4 = false;
      this.switchActorSlot(actor, actor.lastWeaponSlot);
      actor.money = Math.min(ECONOMY.MAX_MONEY, actor.money + ECONOMY.PLANT_BONUS);

      const floorY = this.physics.getFloorHeight(actor.position.x, actor.position.z, actor.position.y);
      this.c4.state = 'planted';
      this.c4.carrierId = null;
      this.c4.planterId = null;
      this.c4.site = zone.site;
      this.c4.position = { x: actor.position.x, y: floorY, z: actor.position.z };
      this.c4.bombTimer = ROUND_CONFIG.C4_EXPLODE_TIME;
      this.c4.plantProgress = 0;

      this.c4PropGroup.position.set(this.c4.position.x, this.c4.position.y, this.c4.position.z);
      this.c4PropGroup.visible = true;
      this.nextBombBeepAt = this.simTime + 0.2;

      this.sound.playRoundEvent('planted');
      this.showAnnouncement(`炸弹已安放在 ${zone.site} 点! (${ROUND_CONFIG.C4_EXPLODE_TIME}s)`, 3.2);
      this.emitHud(true);
    }
  }

  private advanceC4Defuse(actor: ActorState, dt: number): void {
    if (this.c4.state !== 'planted') return;
    if (dist3D(actor.position, this.c4.position) > ROUND_CONFIG.C4_INTERACT_RADIUS) return;

    if (!this.wasDefusingLastTick) {
      this.wasDefusingLastTick = true;
      if (actor.id === this.viewedId || dist3D(actor.position, this.getListenerPos()) < 20) {
        this.sound.playC4DefuseStart();
      }
    }

    this.c4.defuserId = actor.id;
    this.c4.defuseProgress = Math.min(ROUND_CONFIG.C4_DEFUSE_TIME, this.c4.defuseProgress + dt);

    if (this.c4.defuseProgress >= ROUND_CONFIG.C4_DEFUSE_TIME) {
      this.c4.state = 'defused';
      this.c4.defuseProgress = 0;
      this.c4.defuserId = null;
      actor.money = Math.min(ECONOMY.MAX_MONEY, actor.money + ECONOMY.DEFUSE_BONUS);
      this.sound.playC4Defused();
      this.endRound('CT', 'C4 炸弹已被成功拆除!');
    }
  }

  private updateC4Tick(dt: number): void {
    // Dropped C4 pickup check for alive Ts
    if (this.c4.state === 'dropped') {
      this.c4PropLed.visible = Math.floor(this.simTime * 3) % 2 === 0;
      for (const a of this.actors) {
        if (!a.alive || a.team !== 'T') continue;
        if (dist3D(a.position, this.c4.position) <= ROUND_CONFIG.C4_PICKUP_RADIUS) {
          a.hasC4 = true;
          this.c4.state = 'carried';
          this.c4.carrierId = a.id;
          this.c4PropGroup.visible = false;
          this.showAnnouncement(`${a.name} 拾取了 C4`, 2.0);
          this.emitHud(true);
          break;
        }
      }
      return;
    }

    if (this.c4.state === 'carried' && this.c4.carrierId) {
      const carrier = this.actors.find((a) => a.id === this.c4.carrierId);
      if (carrier) {
        this.c4.position = { ...carrier.position };
      }
      return;
    }

    if (this.c4.state === 'planted') {
      this.c4.bombTimer -= dt;
      const urgency = clamp(1 - this.c4.bombTimer / this.c4.bombDuration, 0, 1);
      const beepInterval = lerp(0.95, 0.14, urgency);
      this.c4PropLed.visible = this.simTime < this.nextBombBeepAt && this.nextBombBeepAt - this.simTime < 0.11;

      if (this.simTime >= this.nextBombBeepAt) {
        this.nextBombBeepAt = this.simTime + beepInterval;
        const viewed = this.actors.find((a) => a.id === this.viewedId);
        this.sound.playC4Beep(urgency, this.c4.position, viewed?.position, viewed?.yaw);
      }

      if (this.c4.bombTimer <= 0) {
        this.triggerC4Explosion();
      }
    }
  }

  private triggerC4Explosion(): void {
    this.c4.state = 'exploded';
    this.c4.bombTimer = 0;
    this.c4PropGroup.visible = false;

    const viewed = this.actors.find((a) => a.id === this.viewedId);
    this.sound.playC4Explosion(this.c4.position, viewed?.position, viewed?.yaw);
    this.screenShake = 0.85;
    this.spawnExplosionVisual(this.c4.position);

    // Blast damage to players within C4_BLAST_RADIUS
    for (const a of this.actors) {
      if (!a.alive) continue;
      const d = dist3D(a.position, this.c4.position);
      if (d <= ROUND_CONFIG.C4_BLAST_RADIUS) {
        const dmg = Math.round(160 * (1 - d / ROUND_CONFIG.C4_BLAST_RADIUS));
        a.hp = Math.max(0, a.hp - dmg);
        if (a.hp <= 0) {
          this.killActor(a, null, 'C4', false, 0);
        }
      }
    }

    this.endRound('T', '目标区域已摧毁 (C4 爆炸)!');
  }

  private checkRoundWinConditions(): void {
    if (this.phase !== 'live') return;

    const ctAlive = this.actors.filter((a) => a.team === 'CT' && a.alive).length;
    const tAlive = this.actors.filter((a) => a.team === 'T' && a.alive).length;

    if (ctAlive === 0) {
      this.endRound('T', 'CT 全员阵亡');
      return;
    }

    if (tAlive === 0 && this.c4.state !== 'planted') {
      this.endRound('CT', 'T 全员阵亡');
      return;
    }

    if (this.phaseTimer <= 0 && this.c4.state !== 'planted') {
      this.endRound('CT', '回合时间耗尽');
    }
  }

  private endRound(winner: Team, reason: string): void {
    if (this.phase === 'round_end') return;
    this.phase = 'round_end';
    this.phaseTimer = ROUND_CONFIG.ROUND_END_TIME;
    this.roundWinner = winner;
    this.roundWinReason = reason;
    this.buyMenuOpen = false;

    if (winner === 'CT') {
      this.ctScore++;
      this.ctLossStreak = 0;
      this.tLossStreak = Math.min(4, this.tLossStreak + 1);
      this.sound.playRoundEvent('ct_win');
      this.showAnnouncement(`COUNTER-TERRORISTS WIN • ${reason}`, 4.2);
    } else {
      this.tScore++;
      this.tLossStreak = 0;
      this.ctLossStreak = Math.min(4, this.ctLossStreak + 1);
      this.sound.playRoundEvent('t_win');
      this.showAnnouncement(`TERRORISTS WIN • ${reason}`, 4.2);
    }

    // Award round economy
    const ctBonus =
      winner === 'CT'
        ? ECONOMY.WIN_REWARD
        : Math.min(ECONOMY.LOSS_REWARD_MAX, ECONOMY.LOSS_REWARD_BASE + this.ctLossStreak * ECONOMY.LOSS_REWARD_STEP);
    const tBonus =
      winner === 'T'
        ? ECONOMY.WIN_REWARD
        : Math.min(ECONOMY.LOSS_REWARD_MAX, ECONOMY.LOSS_REWARD_BASE + this.tLossStreak * ECONOMY.LOSS_REWARD_STEP);

    for (const a of this.actors) {
      a.money = Math.min(ECONOMY.MAX_MONEY, a.money + (a.team === 'CT' ? ctBonus : tBonus));
    }

    this.emitHud(true);
  }

  private spawnTracer(start: Vec3, end: Vec3): void {
    const geom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(start.x, start.y, start.z),
      new THREE.Vector3(end.x, end.y, end.z),
    ]);
    const mat = new THREE.LineBasicMaterial({
      color: 0xffe484,
      transparent: true,
      opacity: 0.72,
    });
    const line = new THREE.Line(geom, mat);
    this.scene.add(line);
    this.effects.push({
      mesh: line,
      expiresAt: this.simTime + 0.065,
    });
  }

  private spawnImpact(point: Vec3, isBlood: boolean): void {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.11, 0.11),
      new THREE.MeshBasicMaterial({
        color: isBlood ? 0xd92626 : 0xf4c86c,
        transparent: true,
        opacity: 0.9,
      })
    );
    mesh.position.set(point.x, point.y, point.z);
    this.scene.add(mesh);
    this.effects.push({
      mesh,
      expiresAt: this.simTime + (isBlood ? 0.22 : 0.16),
      update: (dt) => {
        mesh.scale.multiplyScalar(1 + dt * 3.5);
      },
    });
  }

  private spawnExplosionVisual(pos: Vec3): void {
    const fireball = new THREE.Mesh(
      new THREE.SphereGeometry(0.9, 16, 12),
      new THREE.MeshBasicMaterial({
        color: 0xff6e1a,
        transparent: true,
        opacity: 0.88,
      })
    );
    fireball.position.set(pos.x, pos.y + 0.7, pos.z);
    this.scene.add(fireball);
    this.effects.push({
      mesh: fireball,
      expiresAt: this.simTime + 1.1,
      update: (dt) => {
        fireball.scale.addScalar(dt * 9.5);
        (fireball.material as THREE.MeshBasicMaterial).opacity = Math.max(
          0,
          (fireball.material as THREE.MeshBasicMaterial).opacity - dt * 0.8
        );
      },
    });
  }

  private getListenerPos(): Vec3 {
    const viewed = this.actors.find((a) => a.id === this.viewedId);
    return viewed ? viewed.position : { x: 0, y: 0, z: 0 };
  }

  private renderFrame(dt: number): void {
    const viewed = this.actors.find((a) => a.id === this.viewedId) ?? this.actors[0];
    if (viewed) {
      const eyeH = viewed.crouching ? PHYSICS.CROUCH_EYE_HEIGHT : PHYSICS.STAND_EYE_HEIGHT;
      const shakeX = this.screenShake > 0 ? (Math.random() - 0.5) * this.screenShake * 0.12 : 0;
      const shakeY = this.screenShake > 0 ? (Math.random() - 0.5) * this.screenShake * 0.12 : 0;

      this.camera.position.set(viewed.position.x + shakeX, viewed.position.y + eyeH + shakeY, viewed.position.z);
      this.camera.rotation.order = 'YXZ';
      this.camera.rotation.y = viewed.yaw;
      this.camera.rotation.x = viewed.pitch;

      const activeSpec =
        viewed.activeSlot === 'c4'
          ? null
          : WEAPONS[viewed.inventory[viewed.activeSlot]?.weaponId ?? 'knife'];
      const targetFov =
        viewed.alive && viewed.scopeLevel > 0 && activeSpec?.scopeFovs
          ? activeSpec.scopeFovs[Math.min(viewed.scopeLevel - 1, activeSpec.scopeFovs.length - 1)]
          : PHYSICS.DEFAULT_FOV;
      if (Math.abs(this.camera.fov - targetFov) > 0.1) {
        this.camera.fov = lerp(this.camera.fov, targetFov, clamp(dt * 18, 0, 1));
        this.camera.updateProjectionMatrix();
      }
    }

    for (const actor of this.actors) {
      const rig = this.rigs.get(actor.id);
      if (!rig) continue;
      const hideThirdPerson = actor.id === this.viewedId && actor.alive;
      rig.updateFromActor(actor, this.simTime, dt, hideThirdPerson);
    }

    this.viewmodel.update(viewed ?? null, this.simTime, dt);
    this.renderer.render(this.scene, this.camera);
  }

  private emitHud(force: boolean): void {
    const now = performance.now();
    if (!force && now - this.lastHudEmit < 36) return;
    this.lastHudEmit = now;

    // Clean expired killfeed & damage indicators
    this.killfeed = this.killfeed.filter((k) => this.simTime - k.timestamp < 7.0);
    this.damageIndicators = this.damageIndicators.filter((d) => this.simTime < d.until);
    if (this.hitmarker && this.simTime >= this.hitmarker.until) {
      this.hitmarker = null;
    }

    const human = this.actors.find((a) => a.id === this.controlledId) ?? this.actors[0];
    const viewed = this.actors.find((a) => a.id === this.viewedId) ?? human;

    const viewedSpec =
      viewed.activeSlot === 'c4'
        ? null
        : WEAPONS[viewed.inventory[viewed.activeSlot]?.weaponId ?? 'knife'];
    const viewedRuntime =
      viewed.activeSlot === 'c4' ? null : viewed.inventory[viewed.activeSlot];

    const moveSpeed = Math.hypot(viewed.velocity.x, viewed.velocity.z);
    const spreadNorm = viewedSpec
      ? clamp(
          (viewedSpec.baseSpread + (moveSpeed / PHYSICS.RUN_SPEED) * viewedSpec.moveSpread + viewed.spreadBloom) * 180,
          3,
          36
        )
      : 4;

    const plantZone =
      human.alive && human.team === 'T' && human.hasC4 && this.c4.state !== 'planted'
        ? this.physics.getPlantZoneAt(human.position)
        : null;
    const canDefuse =
      human.alive &&
      human.team === 'CT' &&
      this.c4.state === 'planted' &&
      dist3D(human.position, this.c4.position) <= ROUND_CONFIG.C4_INTERACT_RADIUS;

    const ctTeam = this.actors.filter((a) => a.team === 'CT');
    const tTeam = this.actors.filter((a) => a.team === 'T');

    // Radar visibility: player, teammates, spotted enemies (by ANY teammate!), and C4 (always for T if carried/dropped, or for both when planted!)
    const minimapActors = this.actors.map((a) => {
      const sameTeam = a.team === human.team;
      const spotted = sameTeam || this.simTime < a.spottedByEnemyUntil;
      return {
        id: a.id,
        team: a.team,
        x: a.position.x,
        z: a.position.z,
        yaw: a.yaw,
        alive: a.alive,
        isViewed: a.id === viewed.id,
        spotted,
        hasC4: a.hasC4 && sameTeam,
      };
    });

    const scoreboard = [...this.actors]
      .sort((a, b) => b.kills - a.kills || a.deaths - b.deaths)
      .map((a) => ({
        id: a.id,
        name: a.name,
        team: a.team,
        isHuman: a.isHuman,
        alive: a.alive,
        kills: a.kills,
        deaths: a.deaths,
        money: a.money,
        hasC4: a.hasC4 && a.team === human.team,
        weaponName: a.inventory.primary
          ? WEAPONS[a.inventory.primary.weaponId].shortName
          : WEAPONS[a.inventory.secondary?.weaponId ?? 'knife'].shortName,
      }));

    const reloading = this.simTime < viewed.reloadingUntil && viewed.reloadDuration > 0;
    const reloadProgress = reloading
      ? clamp(1 - (viewed.reloadingUntil - this.simTime) / viewed.reloadDuration, 0, 1)
      : 0;

    const snapshot: HudSnapshot = {
      matchStarted: this.matchStarted,
      pointerLocked: this.pointerLocked,
      buyMenuOpen: this.buyMenuOpen,
      scoreboardOpen: this.scoreboardOpen,
      pauseMenuOpen: this.pauseMenuOpen,
      playerTeam: this.playerTeam,
      roundNumber: this.roundNumber,
      isPistolRound: this.isPistolRound(),
      phase: this.phase,
      phaseTimer: Math.max(0, this.phaseTimer),
      ctScore: this.ctScore,
      tScore: this.tScore,
      roundWinner: this.roundWinner,
      roundWinReason: this.roundWinReason,
      matchWinner: this.matchWinner,

      controlledId: human.id,
      viewedId: viewed.id,
      viewedName: viewed.name,
      viewedTeam: viewed.team,
      isDead: !human.alive,
      isSpectating: !human.alive && viewed.id !== human.id && viewed.alive,
      canTakeOverBot: !human.alive && viewed.alive && viewed.team === human.team && !viewed.isHuman,
      humanAlive: human.alive,

      hp: viewed.hp,
      armor: viewed.armor,
      hasHelmet: viewed.hasHelmet,
      money: human.money,
      activeSlot: viewed.activeSlot,
      weaponId: viewed.activeSlot === 'c4' ? 'c4' : viewedSpec?.id ?? 'knife',
      weaponName: viewed.activeSlot === 'c4' ? 'C4 Explosive' : viewedSpec?.name ?? 'Knife',
      ammoInMag: viewedRuntime?.ammoInMag ?? 0,
      ammoReserve: viewedRuntime?.ammoReserve ?? 0,
      reloading,
      reloadProgress,
      hasPrimary: Boolean(viewed.inventory.primary),
      primaryName: viewed.inventory.primary ? WEAPONS[viewed.inventory.primary.weaponId].shortName : null,
      secondaryName: viewed.inventory.secondary ? WEAPONS[viewed.inventory.secondary.weaponId].shortName : null,
      hasC4: viewed.hasC4,
      scopeLevel: viewed.scopeLevel,
      crosshairSpread: spreadNorm,

      canPlantC4: Boolean(plantZone),
      plantSiteLabel: plantZone ? plantZone.site : null,
      canDefuseC4: canDefuse,
      inBuyZone: this.isInBuyZone(human),
      currentAreaName: this.physics.getAreaNameAt(viewed.position.x, viewed.position.z),

      c4: {
        state: this.c4.state,
        site: this.c4.site,
        bombTimer: Math.max(0, this.c4.bombTimer),
        bombDuration: this.c4.bombDuration,
        plantProgress: this.c4.plantProgress / ROUND_CONFIG.C4_PLANT_TIME,
        defuseProgress: this.c4.defuseProgress / ROUND_CONFIG.C4_DEFUSE_TIME,
        x: this.c4.position.x,
        z: this.c4.position.z,
        visibleOnRadar:
          this.c4.state === 'planted' ||
          (human.team === 'T' && (this.c4.state === 'carried' || this.c4.state === 'dropped' || this.c4.state === 'planting')),
      },

      ctAlive: ctTeam.filter((a) => a.alive).length,
      tAlive: tTeam.filter((a) => a.alive).length,
      ctPlayersAlive: ctTeam.map((a) => a.alive),
      tPlayersAlive: tTeam.map((a) => a.alive),

      killfeed: [...this.killfeed],
      minimapActors,
      scoreboard,
      hitmarker: this.hitmarker ? { ...this.hitmarker } : null,
      damageIndicators: [...this.damageIndicators],
      sensitivity: this.sensitivity,
      announcement: this.simTime < this.announcementUntil ? this.announcement : null,
    };

    this.onHudUpdate(snapshot);
  }

  private cycleSpectate(dir: 1 | -1): void {
    const human = this.actors.find((a) => a.id === this.controlledId);
    if (!human || human.alive) return;
    const aliveMates = this.actors.filter((a) => a.alive && a.team === human.team);
    if (aliveMates.length === 0) return;
    const idx = aliveMates.findIndex((a) => a.id === this.viewedId);
    const nextIdx = (idx + dir + aliveMates.length) % aliveMates.length;
    this.viewedId = aliveMates[nextIdx].id;
    this.viewmodel.triggerDraw();
    this.emitHud(true);
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    this.keys.add(e.code);

    if (!this.matchStarted) return;

    if (e.code === 'Tab') {
      e.preventDefault();
      this.scoreboardOpen = true;
      this.emitHud(true);
      return;
    }

    if (e.code === 'Space') {
      e.preventDefault();
    }

    if (e.code === 'KeyB') {
      e.preventDefault();
      this.toggleBuyMenu();
      return;
    }

    if (e.code === 'Escape' && this.buyMenuOpen) {
      e.preventDefault();
      this.toggleBuyMenu(false);
      return;
    }

    const human = this.actors.find((a) => a.id === this.controlledId);
    if (!human) return;

    if (!human.alive) {
      if (e.code === 'KeyF') {
        this.takeOverSpectatedBot();
      } else if (e.code === 'BracketLeft') {
        this.cycleSpectate(-1);
      } else if (e.code === 'BracketRight') {
        this.cycleSpectate(1);
      }
      return;
    }

    if (this.buyMenuOpen || this.pauseMenuOpen) return;

    if (e.code === 'Digit1') this.switchActorSlot(human, 'primary');
    else if (e.code === 'Digit2') this.switchActorSlot(human, 'secondary');
    else if (e.code === 'Digit3') this.switchActorSlot(human, 'melee');
    else if (e.code === 'Digit4') this.switchActorSlot(human, 'c4');
    else if (e.code === 'KeyQ') this.switchActorSlot(human, human.lastWeaponSlot);
    else if (e.code === 'KeyR') this.startReload(human);
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
    if (e.code === 'Tab') {
      this.scoreboardOpen = false;
      this.emitHud(true);
    }
  };

  private handleMouseMove = (e: MouseEvent): void => {
    if (!this.pointerLocked || !this.matchStarted || this.buyMenuOpen || this.pauseMenuOpen) return;
    const human = this.actors.find((a) => a.id === this.controlledId);
    if (!human || !human.alive) return;

    const zoomScale = human.scopeLevel === 2 ? 0.25 : human.scopeLevel === 1 ? 0.48 : 1.0;
    const sens = 0.0021 * this.sensitivity * zoomScale;

    human.yaw = normalizeAngle(human.yaw - e.movementX * sens);
    human.pitch = clamp(human.pitch - e.movementY * sens, -1.46, 1.46);
  };

  private handleMouseDown = (e: MouseEvent): void => {
    this.sound.unlock();
    if (!this.matchStarted || this.buyMenuOpen || this.pauseMenuOpen) return;

    if (!this.pointerLocked) {
      this.requestPointerLock();
      return;
    }

    const human = this.actors.find((a) => a.id === this.controlledId);
    if (!human) return;

    if (!human.alive) {
      if (e.button === 0) this.cycleSpectate(1);
      else if (e.button === 2) this.cycleSpectate(-1);
      return;
    }

    if (e.button === 0) {
      this.mouseDownLeft = true;
      this.mouseJustPressedLeft = true;
    } else if (e.button === 2) {
      const runtime = human.activeSlot === 'c4' ? null : human.inventory[human.activeSlot];
      if (runtime) {
        const spec = WEAPONS[runtime.weaponId];
        if (spec.scopeFovs && spec.scopeFovs.length > 0 && this.simTime >= human.reloadingUntil) {
          human.scopeLevel = (human.scopeLevel + 1) % (spec.scopeFovs.length + 1);
          this.sound.playScope();
          this.emitHud(true);
        }
      }
    }
  };

  private handleMouseUp = (e: MouseEvent): void => {
    if (e.button === 0) {
      this.mouseDownLeft = false;
    }
  };

  private handleWheel = (e: WheelEvent): void => {
    if (!this.pointerLocked || this.buyMenuOpen || this.pauseMenuOpen) return;
    const human = this.actors.find((a) => a.id === this.controlledId);
    if (!human || !human.alive) return;

    const slots: WeaponSlot[] = [];
    if (human.inventory.primary) slots.push('primary');
    if (human.inventory.secondary) slots.push('secondary');
    slots.push('melee');
    if (human.hasC4) slots.push('c4');

    const cur = slots.indexOf(human.activeSlot);
    const dir = e.deltaY > 0 ? 1 : -1;
    const next = slots[(cur + dir + slots.length) % slots.length];
    this.switchActorSlot(human, next);
  };

  private handlePointerLockChange = (): void => {
    this.pointerLocked = document.pointerLockElement === this.renderer.domElement;
    if (!this.pointerLocked && this.matchStarted && !this.buyMenuOpen) {
      this.pauseMenuOpen = true;
      this.mouseDownLeft = false;
      this.keys.clear();
    } else if (this.pointerLocked) {
      this.pauseMenuOpen = false;
    }
    this.emitHud(true);
  };

  private handleResize = (): void => {
    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  private handleContextMenu = (e: MouseEvent): void => {
    e.preventDefault();
  };

  private bindEvents(): void {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('mousemove', this.handleMouseMove);
    window.addEventListener('mousedown', this.handleMouseDown);
    window.addEventListener('mouseup', this.handleMouseUp);
    window.addEventListener('wheel', this.handleWheel, { passive: true });
    document.addEventListener('pointerlockchange', this.handlePointerLockChange);
    window.addEventListener('resize', this.handleResize);
    this.renderer.domElement.addEventListener('contextmenu', this.handleContextMenu);
  }

  public dispose(): void {
    this.destroyed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('mousedown', this.handleMouseDown);
    window.removeEventListener('mouseup', this.handleMouseUp);
    window.removeEventListener('wheel', this.handleWheel);
    document.removeEventListener('pointerlockchange', this.handlePointerLockChange);
    window.removeEventListener('resize', this.handleResize);
    this.renderer.domElement.removeEventListener('contextmenu', this.handleContextMenu);
    if (document.pointerLockElement === this.renderer.domElement) {
      document.exitPointerLock();
    }
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
