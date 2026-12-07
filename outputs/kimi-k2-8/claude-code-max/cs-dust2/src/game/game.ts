// 游戏主引擎：three 场景 / 渲染循环 / 玩家控制 / 战斗判定 / C4 流程 / 观战接管 / HUD 同步。
// React 只负责 HUD 渲染，游戏状态全部在这里以固定步长推进。

import * as THREE from 'three';
import { BotBrain } from './ai.ts';
import type { AIContext } from './ai.ts';
import { SoundEngine } from './audio.ts';
import { createCharacterRig, createWeaponProp } from './character.ts';
import { CFG, CT_NAMES, HITBOXES, PART_MULT, ARMORED_PARTS, T_NAMES } from './config.ts';
import { Effects } from './effects.ts';
import { currentWeapon, eyePos } from './entity.ts';
import type { Entity } from './entity.ts';
import { FLOOR_RECTS, MAP, floorHeightAt } from './map/layout.ts';
import { boxFromCenter, groundHeightAt, moveBody, raycastBoxes, rayEntityHitboxes, segmentClear } from './physics.ts';
import type { Box } from './physics.ts';
import { RoundManager } from './round.ts';
import type { RoundEndReason } from './round.ts';
import { hudStore } from './store.ts';
import type { KillEvent, MiniDot, ScoreRow } from './store.ts';
import { ViewModel } from './viewmodel.ts';
import { falloffMult, fireInterval, makeWeaponInstance, WEAPONS } from './weapons.ts';
import type { WeaponInstance } from './weapons.ts';
import type { HitPart, Team, V3 } from './types.ts';
import { clamp, dist2D, forwardX, forwardZ, otherTeam, yawTo } from './types.ts';

interface BombState {
  carrier: Entity | null;
  dropped: V3 | null;
  planted: boolean;
  plantPos: V3 | null;
  mesh: THREE.Group;
  led: THREE.Mesh;
  beepAcc: number;
  ledOn: boolean;
}

interface WeaponPickup {
  id: string;
  pos: V3;
  mesh: THREE.Group;
}

const STEP = 1 / 60;

export class Game {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private viewModel: ViewModel;
  private effects: Effects;
  private sound = new SoundEngine();
  private round: RoundManager;

  private worldBoxes: Box[] = [];
  private entities: Entity[] = [];
  private brains = new Map<number, BotBrain>();
  private player!: Entity;
  private playerTeam: Team;

  private bomb: BombState;
  private pickups: WeaponPickup[] = [];

  private keys = new Set<string>();
  private mouseDown = false;
  private mouseEdge = false;
  private rightEdge = false;
  private scoped = false;
  private punchPitch = 0;
  private punchYaw = 0;
  private shakeAmp = 0;
  private fovTarget = CFG.fov;

  private spectateTarget: Entity | null = null;
  private deathCamT = 0;

  private killfeed: KillEvent[] = [];
  private killId = 0;
  private hitCount = 0;
  private killCount = 0;
  private damageCount = 0;
  private flashCount = 0;

  private enemySeenAt = new Map<number, number>();
  private visScanT = 0;
  private hudT = 0;
  private acc = 0;
  private last = 0;
  private raf = 0;
  private disposed = false;
  private time = 0;
  private hint = '';
  private pointerLocked = false;
  private banner: { title: string; sub: string; tone: 'ct' | 't' | 'neutral' } | null = null;

  constructor(canvas: HTMLCanvasElement, playerTeam: Team) {
    this.canvas = canvas;
    this.playerTeam = playerTeam;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xc8d6e2);
    this.scene.fog = new THREE.Fog(0xd8cbaa, 70, 240);

    this.camera = new THREE.PerspectiveCamera(CFG.fov, 1, 0.05, 400);
    this.scene.add(this.camera);

    this.buildLights();
    this.buildMapMeshes();

    this.effects = new Effects(this.scene);
    this.viewModel = new ViewModel(this.camera);

    // C4 模型
    const bombMesh = new THREE.Group();
    const bombBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.13, 0.22),
      new THREE.MeshLambertMaterial({ color: 0x2c4430 }),
    );
    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.04, 0.05),
      new THREE.MeshBasicMaterial({ color: 0xff2222 }),
    );
    led.position.set(0.08, 0.08, 0);
    bombMesh.add(bombBody, led);
    bombMesh.visible = false;
    this.scene.add(bombMesh);
    this.bomb = { carrier: null, dropped: null, planted: false, plantPos: null, mesh: bombMesh, led, beepAcc: 0, ledOn: true };

    this.createEntities();

    this.round = new RoundManager({
      onLive: () => this.onLive(),
      onRoundEnd: (w, r) => this.onRoundEnd(w, r),
      onNextRound: () => this.resetRound(),
      onMatchEnd: () => this.syncHud(true),
    });

    this.bindInput();
    this.onResize();
    window.addEventListener('resize', this.onResize);

    this.resetRound();
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.loop);
  }

  // ============================================================ 场景搭建
  private buildLights(): void {
    const hemi = new THREE.HemisphereLight(0xd8e6f5, 0xb09872, 0.9);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff0d8, 1.6);
    sun.position.set(70, 100, 40);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -90;
    sun.shadow.camera.right = 90;
    sun.shadow.camera.top = 90;
    sun.shadow.camera.bottom = -90;
    sun.shadow.camera.far = 300;
    sun.shadow.bias = -0.0006;
    this.scene.add(sun);
  }

  private makeSandTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d')!;
    g.fillStyle = '#c4b08a';
    g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 900; i++) {
      const v = 165 + Math.random() * 60;
      g.fillStyle = `rgba(${v}, ${v * 0.9}, ${v * 0.68}, 0.35)`;
      g.fillRect(Math.random() * 128, Math.random() * 128, 1.5, 1.5);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 8);
    return tex;
  }

  private makeLetterTexture(letter: string): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d')!;
    g.clearRect(0, 0, 128, 128);
    g.fillStyle = 'rgba(190, 60, 40, 0.85)';
    g.font = 'bold 110px sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(letter, 64, 70);
    return new THREE.CanvasTexture(c);
  }

  private buildMapMeshes(): void {
    const sandTex = this.makeSandTexture();
    const floorMat = new THREE.MeshLambertMaterial({ map: sandTex, color: 0xd6c49c });
    const catMat = new THREE.MeshLambertMaterial({ color: 0xb5a078 });

    // 地面（斜坡渲染为阶梯，猫道为实心高台）
    for (const r of FLOOR_RECTS) {
      if (r.ramp === 'none') {
        const w = r.x2 - r.x1;
        const d = r.z2 - r.z1;
        const top = r.h0;
        const geo = new THREE.BoxGeometry(w, top + 0.3, d);
        const m = new THREE.Mesh(geo, top > 0.5 ? catMat : floorMat);
        m.position.set((r.x1 + r.x2) / 2, (top - 0.3) / 2, (r.z1 + r.z2) / 2);
        m.receiveShadow = true;
        m.castShadow = top > 0.5;
        this.scene.add(m);
      } else {
        const steps = 10;
        for (let k = 0; k < steps; k++) {
          const t0 = k / steps;
          const t1 = (k + 1) / steps;
          const h = floorHeightAt(r, r.x1 + (r.x2 - r.x1) * t1, r.z1);
          let sx0: number, sx1: number, sz0: number, sz1: number;
          if (r.ramp === 'x') {
            sx0 = r.x1 + (r.x2 - r.x1) * t0;
            sx1 = r.x1 + (r.x2 - r.x1) * t1;
            sz0 = r.z1;
            sz1 = r.z2;
          } else {
            sx0 = r.x1;
            sx1 = r.x2;
            sz0 = r.z1 + (r.z2 - r.z1) * t0;
            sz1 = r.z1 + (r.z2 - r.z1) * t1;
          }
          const m = new THREE.Mesh(
            new THREE.BoxGeometry(sx1 - sx0, h + 0.3, sz1 - sz0),
            catMat,
          );
          m.position.set((sx0 + sx1) / 2, (h - 0.3) / 2, (sz0 + sz1) / 2);
          m.receiveShadow = true;
          m.castShadow = true;
          this.scene.add(m);
        }
      }
    }

    // 外围沙地
    const outer = new THREE.Mesh(
      new THREE.PlaneGeometry(500, 500),
      new THREE.MeshLambertMaterial({ map: sandTex, color: 0xcbb98f }),
    );
    outer.rotation.x = -Math.PI / 2;
    outer.position.y = -0.32;
    outer.receiveShadow = true;
    this.scene.add(outer);

    // 墙体 + 障碍（同时注册碰撞盒）
    for (const w of MAP.walls) {
      const geo = new THREE.BoxGeometry(w.maxX - w.minX, w.maxY - w.minY, w.maxZ - w.minZ);
      const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: w.color }));
      m.position.set((w.minX + w.maxX) / 2, (w.minY + w.maxY) / 2, (w.minZ + w.maxZ) / 2);
      m.castShadow = true;
      m.receiveShadow = true;
      this.scene.add(m);
      this.worldBoxes.push({ minX: w.minX, minY: w.minY, minZ: w.minZ, maxX: w.maxX, maxY: w.maxY, maxZ: w.maxZ });
    }
    for (const o of MAP.obstacles) {
      const color = o.color ?? (o.kind === 'crate' ? 0x8a6b45 : 0xb39a72);
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(o.w, o.h, o.d),
        new THREE.MeshLambertMaterial({ color }),
      );
      m.position.set(o.x, o.y + o.h / 2, o.z);
      m.castShadow = true;
      m.receiveShadow = true;
      this.scene.add(m);
      this.worldBoxes.push(boxFromCenter(o.x, o.y, o.z, o.w, o.h, o.d));
    }

    // 包点字母
    const mkLetter = (letter: string, x: number, z: number) => {
      const tex = this.makeLetterTexture(letter);
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(7, 7),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true }),
      );
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.03, z);
      this.scene.add(m);
    };
    mkLetter('A', 39, -9);
    mkLetter('B', -43, -10);
  }

  // ============================================================ 实体
  private createEntities(): void {
    let id = 1;
    const mk = (name: string, team: Team, isPlayer: boolean): Entity => {
      const rig = createCharacterRig(team, name);
      this.scene.add(rig.group);
      const e: Entity = {
        id: id++,
        name,
        team,
        isPlayer,
        alive: true,
        pos: { x: 0, y: 0, z: 0 },
        velY: 0,
        yaw: 0,
        pitch: 0,
        grounded: true,
        speed: 0,
        hp: 100,
        armor: 0,
        primary: null,
        secondary: makeWeaponInstance(team === 'CT' ? 'usp' : 'glock'),
        melee: makeWeaponInstance('knife'),
        slot: 'secondary',
        kills: 0,
        deaths: 0,
        rig,
        stepAcc: 0,
        hasBomb: false,
        plantT: -1,
        defuseT: -1,
        drawT: 0,
      };
      this.entities.push(e);
      return e;
    };

    this.player = mk('You', this.playerTeam, true);
    this.player.rig.group.visible = false;
    const mateNames = this.playerTeam === 'CT' ? CT_NAMES : T_NAMES;
    const enemyNames = this.playerTeam === 'CT' ? T_NAMES : CT_NAMES;
    const enemyTeam = otherTeam(this.playerTeam);
    for (let i = 0; i < 4; i++) mk(mateNames[i], this.playerTeam, false);
    for (let i = 0; i < 5; i++) mk(enemyNames[i], enemyTeam, false);

    for (const e of this.entities) {
      if (!e.isPlayer) this.brains.set(e.id, new BotBrain(e, this.aiCtx));
    }
  }

  // AIContext 实现
  private aiCtx: AIContext = {
    entities: [],
    boxes: [],
    sites: { A: MAP.zones.aSite, B: MAP.zones.bSite },
    bomb: { carrier: null, dropped: null, planted: false, plantPos: null },
    phase: () => this.round?.phase ?? 'freeze',
    botFire: (bot, aim) => this.botFire(bot, aim),
    reload: (e) => this.startReload(e),
    plantBomb: (e) => this.plantBomb(e),
    defuseBomb: (e) => this.defuseBomb(e),
    pickupBomb: (e) => this.pickupBomb(e),
    footstep: (e) => this.sound.footstep(e.pos, false, true),
    now: () => this.time,
  };

  private syncAiCtx(): void {
    this.aiCtx.entities = this.entities;
    this.aiCtx.boxes = this.worldBoxes;
    this.aiCtx.bomb.carrier = this.bomb.carrier;
    this.aiCtx.bomb.dropped = this.bomb.dropped;
    this.aiCtx.bomb.planted = this.bomb.planted;
    this.aiCtx.bomb.plantPos = this.bomb.plantPos;
  }

  // ============================================================ 回合流程
  private resetRound(): void {
    const pistol = this.round.isPistolRound;
    const tSpawns = MAP.spawns.T;
    const ctSpawns = MAP.spawns.CT;
    let ti = 0;
    let ci = 0;

    for (const e of this.entities) {
      const spawn = e.team === 'T' ? tSpawns[ti++ % tSpawns.length] : ctSpawns[ci++ % ctSpawns.length];
      e.pos.x = spawn.x;
      e.pos.z = spawn.z;
      e.pos.y = groundHeightAt(spawn.x, spawn.z, 2, this.worldBoxes, CFG.radius);
      e.velY = 0;
      e.yaw = spawn.yaw;
      e.pitch = 0;
      e.hp = 100;
      e.armor = pistol ? 0 : 100;
      e.alive = true;
      e.hasBomb = false;
      e.plantT = -1;
      e.defuseT = -1;
      e.speed = 0;
      e.drawT = 0;

      // 配装
      e.secondary = makeWeaponInstance(e.team === 'CT' ? 'usp' : 'glock');
      e.melee = makeWeaponInstance('knife');
      if (pistol) {
        e.primary = null;
        e.slot = 'secondary';
      } else {
        e.primary = makeWeaponInstance(e.team === 'CT' ? 'm4a4' : 'ak47');
        e.slot = 'primary';
      }
      if (e.isPlayer && !pistol) {
        e.secondary = makeWeaponInstance('deagle');
      }
      e.rig.reset();
      e.rig.group.visible = !e.isPlayer;
      e.rig.setWeapon(currentWeapon(e).def.id);

      // 确保每个非玩家实体都有大脑（接管后旧身体重新变为 bot）
      if (!e.isPlayer && !this.brains.has(e.id)) {
        this.brains.set(e.id, new BotBrain(e, this.aiCtx));
      }
    }

    // 一把 AWP 分给双方各一个 bot
    if (!pistol) {
      for (const team of ['CT', 'T'] as Team[]) {
        const bots = this.entities.filter((e) => e.team === team && !e.isPlayer);
        if (bots.length > 0) {
          const lucky = bots[Math.floor(Math.random() * bots.length)];
          lucky.primary = makeWeaponInstance('awp');
          lucky.slot = 'primary';
        }
      }
    }

    // C4 交给随机 T
    const ts = this.entities.filter((e) => e.team === 'T');
    const carrier = ts[Math.floor(Math.random() * ts.length)];
    carrier.hasBomb = true;
    this.bomb.carrier = carrier;
    this.bomb.dropped = null;
    this.bomb.planted = false;
    this.bomb.plantPos = null;
    this.bomb.mesh.visible = false;

    // 清理掉落武器
    for (const p of this.pickups) this.scene.remove(p.mesh);
    this.pickups = [];

    // AI 任务分配
    this.assignObjectives();

    // 玩家状态
    this.scoped = false;
    this.fovTarget = CFG.fov;
    this.punchPitch = 0;
    this.spectateTarget = null;
    this.deathCamT = 0;
    this.viewModel.setWeapon(currentWeapon(this.player).def.id);
    this.banner = null;
    this.syncAiCtx();
    this.syncHud(true);
  }

  private assignObjectives(): void {
    const routes = MAP.routes;
    const zones = MAP.zones;
    const tBots = this.entities.filter((e) => e.team === 'T' && !e.isPlayer);
    const ctBots = this.entities.filter((e) => e.team === 'CT' && !e.isPlayer);

    // T：全队主攻一个点
    const siteChoice: 'A' | 'B' = Math.random() < 0.5 ? 'A' : 'B';
    tBots.forEach((bot, i) => {
      const brain = this.brains.get(bot.id);
      if (!brain) return;
      let wps: { x: number; z: number }[];
      if (siteChoice === 'A') {
        const r = i % 2 === 0 ? routes.toA_long : routes.toA_cat;
        const zx = zones.aSite.x1 + Math.random() * (zones.aSite.x2 - zones.aSite.x1);
        const zz = zones.aSite.z1 + Math.random() * (zones.aSite.z2 - zones.aSite.z1);
        wps = [...r, { x: zx, z: zz }];
      } else {
        const zx = zones.bSite.x1 + Math.random() * (zones.bSite.x2 - zones.bSite.x1);
        const zz = zones.bSite.z1 + Math.random() * (zones.bSite.z2 - zones.bSite.z1);
        wps = [...routes.toB, { x: zx, z: zz }];
      }
      const hold = wps[wps.length - 1];
      brain.reset(wps, hold, Math.random() * Math.PI * 2, siteChoice);
    });

    // CT：2A 2B 1中
    const spots = [
      ...MAP.ctSpots.A.slice(0, 2),
      ...MAP.ctSpots.B.slice(0, 2),
      ...MAP.ctSpots.mid,
    ];
    ctBots.forEach((bot, i) => {
      const brain = this.brains.get(bot.id);
      if (!brain) return;
      const spot = spots[i % spots.length];
      brain.reset([{ x: spot.x, z: spot.z }], { x: spot.x, z: spot.z }, spot.yaw, 'A');
    });
  }

  private onLive(): void {
    this.banner = null;
    this.syncHud(true);
  }

  private onRoundEnd(winner: Team, reason: RoundEndReason): void {
    if (reason === 'bomb_exploded' && this.bomb.plantPos) {
      this.doExplosion(this.bomb.plantPos);
    }
    const reasonText: Record<RoundEndReason, string> = {
      elimination: winner === 'CT' ? '敌方全员歼灭' : 'CT 全员歼灭',
      bomb_exploded: 'C4 引爆',
      bomb_defused: 'C4 被拆除',
      time_expired: '时间耗尽',
    };
    this.banner = {
      title: winner === 'CT' ? 'CT 阵营获胜' : 'T 阵营获胜',
      sub: reasonText[reason],
      tone: winner === 'CT' ? 'ct' : 't',
    };
    this.sound.roundEnd(winner === this.playerTeam);
    this.scoped = false;
    this.fovTarget = CFG.fov;
    this.syncHud(true);
  }

  restartMatch(): void {
    this.round.startMatch();
    this.resetRound();
  }

  // ============================================================ 输入
  private onKeyDown = (ev: KeyboardEvent): void => {
    if (ev.code === 'Tab') {
      ev.preventDefault();
      this.syncHud(true, true);
    }
    if (ev.repeat) return;
    this.keys.add(ev.code);
    const p = this.player;
    if (!p.alive) {
      if (ev.code === 'KeyF') this.takeover();
      return;
    }
    if (this.round.phase !== 'live') return;
    switch (ev.code) {
      case 'Digit1':
        this.switchSlot('primary');
        break;
      case 'Digit2':
        this.switchSlot('secondary');
        break;
      case 'Digit3':
        this.switchSlot('melee');
        break;
      case 'KeyR':
        this.startReload(p);
        break;
      case 'KeyG':
        if (p.hasBomb) this.dropBomb(p);
        break;
    }
  };

  private onKeyUp = (ev: KeyboardEvent): void => {
    this.keys.delete(ev.code);
    if (ev.code === 'Tab') this.syncHud(true, false);
  };

  private onMouseDown = (ev: MouseEvent): void => {
    this.sound.ensure();
    if (!this.pointerLocked) {
      this.canvas.requestPointerLock();
      return;
    }
    if (ev.button === 0) {
      this.mouseDown = true;
      this.mouseEdge = true;
      if (!this.player.alive) this.cycleSpectate();
    } else if (ev.button === 2) {
      this.rightEdge = true;
    }
  };

  private onMouseUp = (ev: MouseEvent): void => {
    if (ev.button === 0) this.mouseDown = false;
  };

  private onMouseMove = (ev: MouseEvent): void => {
    if (!this.pointerLocked) return;
    const p = this.player;
    const sens = CFG.mouseSens * (this.scoped ? CFG.scopeSensMult : 1);
    const target = p.alive ? p : this.spectateTarget;
    if (!target) return;
    target.yaw -= ev.movementX * sens;
    target.pitch = clamp(target.pitch - ev.movementY * sens, -1.45, 1.45);
  };

  private onWheel = (ev: WheelEvent): void => {
    const p = this.player;
    if (!p.alive) return;
    const order: ('primary' | 'secondary' | 'melee')[] = ['primary', 'secondary', 'melee'];
    const avail = order.filter((s) => (s === 'primary' ? p.primary : true));
    let idx = avail.indexOf(p.slot);
    idx = (idx + (ev.deltaY > 0 ? 1 : -1) + avail.length) % avail.length;
    this.switchSlot(avail[idx]);
  };

  private onContext = (ev: Event): void => ev.preventDefault();

  private onLockChange = (): void => {
    this.pointerLocked = document.pointerLockElement === this.canvas;
    this.syncHud(true);
  };

  private bindInput(): void {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    this.canvas.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mouseup', this.onMouseUp);
    window.addEventListener('mousemove', this.onMouseMove);
    this.canvas.addEventListener('wheel', this.onWheel);
    this.canvas.addEventListener('contextmenu', this.onContext);
    document.addEventListener('pointerlockchange', this.onLockChange);
  }

  // ============================================================ 武器
  private switchSlot(slot: 'primary' | 'secondary' | 'melee'): void {
    const p = this.player;
    if (slot === 'primary' && !p.primary) return;
    if (p.slot === slot) return;
    p.slot = slot;
    p.drawT = 0.3;
    const w = currentWeapon(p);
    w.reloading = 0;
    this.scoped = false;
    this.fovTarget = CFG.fov;
    this.viewModel.setWeapon(w.def.id);
    this.syncHud(true);
  }

  private startReload(e: Entity): void {
    const w = currentWeapon(e);
    if (w.reloading > 0 || w.def.mag === Infinity) return;
    if (w.mag >= w.def.mag || w.reserve <= 0) return;
    w.reloading = w.def.reloadTime;
    if (e.isPlayer) {
      this.sound.reload();
      this.viewModel.onReload(w.def.reloadTime);
      if (this.scoped) {
        this.scoped = false;
        this.fovTarget = CFG.fov;
      }
      this.syncHud(true);
    }
  }

  private finishReload(e: Entity, w: WeaponInstance): void {
    const need = w.def.mag - w.mag;
    const take = Math.min(need, w.reserve);
    w.mag += take;
    if (w.reserve !== Infinity) w.reserve -= take;
    if (e.isPlayer) this.syncHud(true);
  }

  /** 当前有效扩散（度） */
  private spreadOf(e: Entity, w: WeaponInstance): number {
    const def = w.def;
    let s = this.scoped && e.isPlayer ? def.spreadScoped : def.spreadHip;
    if (!e.isPlayer) s = 1.5;
    s += w.bloom * def.bloomMax;
    s += Math.min(1, e.speed / 4.5) * def.moveSpread;
    if (!e.grounded) s += def.airSpread;
    return s;
  }

  private tryFire(e: Entity, wantSemi: boolean): void {
    const w = currentWeapon(e);
    if (w.cooldown > 0 || w.reloading > 0 || e.drawT > 0) return;
    if (w.def.meleeRange > 0) {
      this.meleeAttack(e, w);
      return;
    }
    if (!w.def.auto && !wantSemi) return;
    if (w.mag <= 0) {
      if (e.isPlayer && wantSemi) {
        this.sound.dryFire();
        this.startReload(e);
      }
      return;
    }
    // AWP 未开镜且站着不动也极不准（spreadOf 已含）
    w.mag--;
    w.cooldown = fireInterval(w.def);
    w.bloom = Math.min(1, w.bloom + w.def.bloomPerShot);

    const origin = eyePos(e);
    const spread = this.spreadOf(e, w);
    let dir: V3;
    if (e.isPlayer) {
      dir = this.cameraDir();
      this.punchPitch += w.def.recoilPitch * (0.85 + Math.random() * 0.3);
      this.punchYaw += (Math.random() - 0.5) * w.def.recoilYaw * 2;
      this.viewModel.onFire();
      this.sound.shot(w.def.id, undefined, true);
      this.effects.muzzle(this.viewModel.muzzleWorld);
    } else {
      // AI 在 botFire 中已给定方向
      dir = this.cameraDir();
      this.sound.shot(w.def.id, e.pos, false);
      const mz = new THREE.Vector3();
      e.rig.muzzle.getWorldPosition(mz);
      this.effects.muzzle({ x: mz.x, y: mz.y, z: mz.z });
    }
    this.fireHitscan(e, origin, dir, w, spread);
    if (e.isPlayer) this.syncHud(true);
  }

  private cameraDir(): V3 {
    const d = new THREE.Vector3(0, 0, -1);
    d.applyQuaternion(this.camera.quaternion);
    return { x: d.x, y: d.y, z: d.z };
  }

  private fireHitscan(shooter: Entity, origin: V3, dir: V3, w: WeaponInstance, spreadDeg: number): void {
    // 圆锥内随机偏转
    const rad = (spreadDeg * Math.PI) / 180;
    const a = Math.random() * Math.PI * 2;
    const r = Math.tan(rad) * Math.sqrt(Math.random());
    // 构建正交基
    const f = new THREE.Vector3(dir.x, dir.y, dir.z).normalize();
    const up = Math.abs(f.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const right = new THREE.Vector3().crossVectors(f, up).normalize();
    const up2 = new THREE.Vector3().crossVectors(right, f).normalize();
    const d3 = f.clone()
      .addScaledVector(right, Math.cos(a) * r)
      .addScaledVector(up2, Math.sin(a) * r)
      .normalize();
    const d = { x: d3.x, y: d3.y, z: d3.z };

    const maxDist = 250;
    const wallHit = raycastBoxes(origin, d, maxDist, this.worldBoxes);
    const wallT = wallHit ? wallHit.t : maxDist;

    // 命中实体（只判定敌对阵营，无友伤）
    let bestT = wallT;
    let bestEnt: Entity | null = null;
    let bestPart: HitPart | null = null;
    for (const e of this.entities) {
      if (!e.alive || e === shooter || e.team === shooter.team) continue;
      const hit = rayEntityHitboxes(origin, d, bestT, e.pos, e.yaw, HITBOXES);
      if (hit) {
        bestT = hit.t;
        bestEnt = e;
        bestPart = hit.part as HitPart;
      }
    }

    const end = {
      x: origin.x + d.x * bestT,
      y: origin.y + d.y * bestT,
      z: origin.z + d.z * bestT,
    };

    // 曳光
    const muzzleFrom = shooter.isPlayer
      ? { x: this.viewModel.muzzleWorld.x, y: this.viewModel.muzzleWorld.y, z: this.viewModel.muzzleWorld.z }
      : (() => {
          const v = new THREE.Vector3();
          shooter.rig.muzzle.getWorldPosition(v);
          return { x: v.x, y: v.y, z: v.z };
        })();
    this.effects.tracer(muzzleFrom, end);

    if (bestEnt && bestPart) {
      const dist = bestT;
      let dmg = w.def.damage * PART_MULT[bestPart] * falloffMult(w.def, dist);
      if (bestEnt.armor > 0 && ARMORED_PARTS[bestPart]) {
        dmg *= CFG.armorMult;
        bestEnt.armor = Math.max(0, bestEnt.armor - dmg * 0.5);
      }
      this.effects.impact(end, true);
      this.applyDamage(bestEnt, dmg, shooter, w.def.id, bestPart === 'head');
      if (shooter.isPlayer) {
        this.hitCount++;
        this.sound.hitmarker();
      }
    } else if (wallHit) {
      this.effects.impact(end, false);
    }
  }

  private meleeAttack(e: Entity, w: WeaponInstance): void {
    w.cooldown = fireInterval(w.def);
    if (e.isPlayer) this.sound.knife();
    const origin = eyePos(e);
    const dir = e.isPlayer ? this.cameraDir() : { x: forwardX(e.yaw), y: 0, z: forwardZ(e.yaw) };
    let bestT = w.def.meleeRange;
    let bestEnt: Entity | null = null;
    let bestPart: HitPart = 'chest';
    for (const t of this.entities) {
      if (!t.alive || t === e || t.team === e.team) continue;
      const hit = rayEntityHitboxes(origin, dir, w.def.meleeRange, t.pos, t.yaw, HITBOXES);
      if (hit && hit.t < bestT) {
        bestT = hit.t;
        bestEnt = t;
        bestPart = hit.part as HitPart;
      }
    }
    if (bestEnt) {
      this.applyDamage(bestEnt, w.def.damage * PART_MULT[bestPart], e, 'knife', false);
      this.effects.impact({ x: origin.x + dir.x * bestT, y: origin.y + dir.y * bestT, z: origin.z + dir.z * bestT }, true);
      if (e.isPlayer) {
        this.hitCount++;
        this.sound.hitmarker();
      }
    }
  }

  /** AI 开火回调：先检查队友挡枪 */
  private botFire(bot: Entity, aim: V3): boolean {
    const w = currentWeapon(bot);
    if (w.cooldown > 0 || w.reloading > 0 || w.mag <= 0) return false;
    const origin = eyePos(bot);
    const dir = { x: aim.x - origin.x, y: aim.y - origin.y, z: aim.z - origin.z };
    const len = Math.hypot(dir.x, dir.y, dir.z);
    if (len < 0.5) return false;
    dir.x /= len;
    dir.y /= len;
    dir.z /= len;
    // 队友挡枪检查
    for (const m of this.entities) {
      if (!m.alive || m.team !== bot.team || m === bot) continue;
      const hit = rayEntityHitboxes(origin, dir, len, m.pos, m.yaw, HITBOXES);
      if (hit) return false;
    }
    w.mag--;
    w.cooldown = fireInterval(w.def);
    this.sound.shot(w.def.id, bot.pos, false);
    const spread = 1.4 + Math.min(2.5, len * 0.03);
    this.fireHitscan(bot, origin, dir, w, spread);
    if (w.mag <= 0) this.startReload(bot);
    return true;
  }

  private applyDamage(victim: Entity, dmg: number, attacker: Entity | null, weaponId: string, headshot: boolean): void {
    if (!victim.alive) return;
    if (weaponId !== 'c4' && (this.round.phase === 'roundEnd' || this.round.phase === 'matchEnd')) return;
    victim.hp -= dmg;
    if (!victim.isPlayer) {
      this.brains.get(victim.id)?.onDamaged(attacker);
    }
    if (victim.isPlayer) {
      this.damageCount++;
      this.shakeAmp = Math.min(0.05, this.shakeAmp + 0.02);
      this.sound.hurt();
      this.syncHud(true);
    }
    if (victim.hp <= 0) {
      this.kill(victim, attacker, weaponId, headshot);
    }
  }

  private kill(victim: Entity, killer: Entity | null, weaponId: string, headshot: boolean): void {
    victim.hp = 0;
    victim.alive = false;
    victim.deaths++;
    victim.rig.die();
    victim.rig.group.visible = true; // 尸体可见（包括玩家自己）
    if (killer && killer !== victim) killer.kills++;

    this.killfeed.unshift({
      id: this.killId++,
      killer: killer ? killer.name : 'C4',
      victim: victim.name,
      weapon: WEAPONS[weaponId]?.name ?? weaponId,
      headshot,
      killerTeam: killer ? killer.team : 'T',
      victimTeam: victim.team,
      time: this.time,
    });
    if (this.killfeed.length > 6) this.killfeed.pop();

    if (killer?.isPlayer) {
      this.killCount++;
      this.sound.killConfirm();
    }
    if (victim.isPlayer) {
      this.deathCamT = 1.5;
      this.spectateTarget = null;
      this.scoped = false;
      this.fovTarget = CFG.fov;
    }

    // 掉包
    if (victim.hasBomb) {
      victim.hasBomb = false;
      this.bomb.carrier = null;
      this.bomb.dropped = { x: victim.pos.x, y: victim.pos.y, z: victim.pos.z };
      this.bomb.mesh.position.set(victim.pos.x, victim.pos.y + 0.1, victim.pos.z);
      this.bomb.mesh.visible = true;
    }
    // 掉落主武器
    if (victim.primary) {
      const mesh = createWeaponProp(victim.primary.def.id);
      mesh.position.set(victim.pos.x + 0.4, victim.pos.y + 0.15, victim.pos.z + 0.3);
      this.scene.add(mesh);
      this.pickups.push({ id: victim.primary.def.id, pos: { ...victim.pos }, mesh });
      victim.primary = null;
    }

    // 全灭判定
    const ctAlive = this.entities.filter((e) => e.team === 'CT' && e.alive).length;
    const tAlive = this.entities.filter((e) => e.team === 'T' && e.alive).length;
    if (ctAlive === 0) this.round.teamEliminated('CT');
    else if (tAlive === 0) this.round.teamEliminated('T');

    this.syncHud(true);
  }

  // ============================================================ C4
  private plantBomb(e: Entity): void {
    if (!e.hasBomb || this.bomb.planted) return;
    e.hasBomb = false;
    this.bomb.carrier = null;
    this.bomb.dropped = null;
    this.bomb.planted = true;
    this.bomb.plantPos = { x: e.pos.x, y: e.pos.y, z: e.pos.z };
    this.bomb.mesh.position.set(e.pos.x, e.pos.y + 0.07, e.pos.z);
    this.bomb.mesh.visible = true;
    this.round.bombPlantedNow();
    this.sound.c4Plant();
    for (const brain of this.brains.values()) brain.onBombPlanted();
    this.banner = { title: 'C4 已安放', sub: e.team === this.playerTeam ? '守住炸弹直到引爆' : '前往拆除 C4！', tone: 'neutral' };
    setTimeout(() => { if (this.banner?.title === 'C4 已安放') { this.banner = null; this.syncHud(true); } }, 3000);
    this.syncHud(true);
  }

  private defuseBomb(e: Entity): void {
    if (!this.bomb.planted) return;
    this.bomb.planted = false;
    this.bomb.mesh.visible = false;
    this.round.bombDefused();
  }

  private pickupBomb(e: Entity): void {
    if (this.bomb.carrier || this.bomb.planted || !this.bomb.dropped) return;
    if (e.team !== 'T' || !e.alive) return;
    this.bomb.dropped = null;
    this.bomb.carrier = e;
    e.hasBomb = true;
    this.bomb.mesh.visible = false;
    if (e.isPlayer) this.syncHud(true);
  }

  private dropBomb(e: Entity): void {
    e.hasBomb = false;
    this.bomb.carrier = null;
    this.bomb.dropped = { x: e.pos.x, y: e.pos.y, z: e.pos.z };
    this.bomb.mesh.position.set(e.pos.x, e.pos.y + 0.1, e.pos.z);
    this.bomb.mesh.visible = true;
    this.syncHud(true);
  }

  private doExplosion(pos: V3): void {
    this.sound.explosion(pos);
    this.effects.explosionFx(pos);
    this.flashCount++;
    this.shakeAmp = 0.12;
    for (const e of this.entities) {
      if (!e.alive) continue;
      const d = Math.hypot(e.pos.x - pos.x, e.pos.y - pos.y, e.pos.z - pos.z);
      if (d < 22) {
        const dmg = 200 * (1 - d / 22);
        e.armor = Math.max(0, e.armor - dmg * 0.4);
        this.applyDamage(e, dmg, null, 'c4', false);
      }
    }
    this.bomb.mesh.visible = false;
    this.syncHud(true);
  }

  // ============================================================ 观战 / 接管
  private cycleSpectate(): void {
    const mates = this.entities.filter((e) => e.alive && e.team === this.playerTeam && e !== this.player);
    if (mates.length === 0) return;
    const idx = this.spectateTarget ? mates.indexOf(this.spectateTarget) : -1;
    this.spectateTarget = mates[(idx + 1) % mates.length];
    this.syncHud(true);
  }

  private takeover(): void {
    if (this.player.alive || !this.spectateTarget) return;
    const bot = this.spectateTarget;
    this.player.isPlayer = false;
    bot.isPlayer = true;
    bot.name = 'You';
    this.brains.delete(bot.id);
    this.player = bot;
    bot.rig.group.visible = false;
    this.spectateTarget = null;
    this.viewModel.setWeapon(currentWeapon(bot).def.id);
    this.scoped = false;
    this.fovTarget = CFG.fov;
    this.syncHud(true);
  }

  // ============================================================ 主循环
  private loop = (): void => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const now = performance.now();
    let frameDt = (now - this.last) / 1000;
    this.last = now;
    if (frameDt > 0.25) frameDt = 0.25;
    this.acc += frameDt;
    while (this.acc >= STEP) {
      this.acc -= STEP;
      this.update(STEP);
    }
    this.render(frameDt);
  };

  private update(dt: number): void {
    this.time += dt;
    this.round.update(dt);
    this.syncAiCtx();
    if (this.round.phase !== 'live') this.mouseEdge = false;

    // 武器冷却 / 换弹 / bloom 衰减
    for (const e of this.entities) {
      for (const w of [e.primary, e.secondary, e.melee]) {
        if (!w) continue;
        if (w.cooldown > 0) w.cooldown -= dt;
        if (w.reloading > 0) {
          w.reloading -= dt;
          if (w.reloading <= 0) this.finishReload(e, w);
        }
        if (w.bloom > 0) w.bloom = Math.max(0, w.bloom - w.def.bloomDecay * dt * 0.25);
      }
      if (e.drawT > 0) e.drawT -= dt;
    }

    if (this.round.phase === 'live') {
      if (this.player.alive) this.updatePlayer(dt);
      else this.updateSpectate(dt);
    } else if (this.round.phase === 'freeze') {
      // 冻结期只更新视角
      if (!this.player.alive) this.updateSpectate(dt);
    }

    // AI
    for (const brain of this.brains.values()) brain.update(dt);

    // C4 状态
    this.updateBomb(dt);

    // 敌人可见性扫描（小地图）
    this.visScanT -= dt;
    if (this.visScanT <= 0) {
      this.visScanT = 0.25;
      this.scanVisibility();
    }

    // 后坐力恢复
    this.punchPitch *= Math.max(0, 1 - dt * 7);
    this.punchYaw *= Math.max(0, 1 - dt * 7);
    this.shakeAmp *= Math.max(0, 1 - dt * 5);

    // FOV
    const fovGoal = this.scoped ? CFG.awpFov : CFG.fov;
    if (Math.abs(this.camera.fov - fovGoal) > 0.1) {
      this.camera.fov += (fovGoal - this.camera.fov) * Math.min(1, dt * 12);
      this.camera.updateProjectionMatrix();
    }

    this.effects.update(dt);

    this.hudT -= dt;
    if (this.hudT <= 0) {
      this.hudT = 0.05;
      this.syncHud(false);
    }
  }

  private updatePlayer(dt: number): void {
    const p = this.player;
    const w = currentWeapon(p);
    this.viewModel.root.visible = true;

    // 移动
    let fx = 0;
    let fz = 0;
    if (this.keys.has('KeyW')) fz -= 1;
    if (this.keys.has('KeyS')) fz += 1;
    if (this.keys.has('KeyA')) fx -= 1;
    if (this.keys.has('KeyD')) fx += 1;
    const len = Math.hypot(fx, fz);
    const moving = len > 0 && this.round.phase === 'live';
    let speed = 0;
    if (moving) {
      fx /= len;
      fz /= len;
      const cos = Math.cos(p.yaw);
      const sin = Math.sin(p.yaw);
      // 本地 (fx, fz) -> 世界（yaw=0 朝 -z）
      const wx = cos * fx + sin * fz;
      const wz = -sin * fx + cos * fz;
      speed = CFG.walkSpeed * w.def.moveSpeed;
      if (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')) speed *= CFG.shiftMult;
      if (this.scoped) speed *= 0.6;
      const st = { pos: p.pos, vy: p.velY, grounded: p.grounded };
      moveBody(st, wx * speed, wz * speed, dt, this.worldBoxes);
      p.velY = st.vy;
      p.grounded = st.grounded;
      p.speed = speed;
      p.stepAcc += speed * dt;
      if (p.stepAcc > 2.6 && p.grounded) {
        p.stepAcc = 0;
        this.sound.footstep(undefined, true, speed > 3);
      }
    } else {
      const st = { pos: p.pos, vy: p.velY, grounded: p.grounded };
      moveBody(st, 0, 0, dt, this.worldBoxes);
      p.velY = st.vy;
      p.grounded = st.grounded;
      p.speed = 0;
    }

    // 跳跃
    if (this.keys.has('Space') && p.grounded && this.round.phase === 'live') {
      p.velY = CFG.jumpVel;
      p.grounded = false;
    }

    // 开火
    if (this.mouseDown && this.round.phase === 'live') {
      this.tryFire(p, this.mouseEdge);
    }
    this.mouseEdge = false;

    // 开镜
    if (this.rightEdge) {
      this.rightEdge = false;
      if (w.def.scopeTime > 0 && p.slot === 'primary') {
        this.scoped = !this.scoped;
        this.sound.scope();
        this.syncHud(true);
      }
    }

    // 下包 / 拆包（按住 E）
    const holdE = this.keys.has('KeyE');
    p.plantT = -1;
    p.defuseT = -1;
    if (this.round.phase === 'live' && holdE && !moving) {
      if (p.hasBomb && !this.bomb.planted) {
        const inA = this.inZone(MAP.zones.aSite, p.pos);
        const inB = this.inZone(MAP.zones.bSite, p.pos);
        if (inA || inB) {
          if (this.playerPlantT < 0) this.playerPlantT = 0;
          this.playerPlantT += dt;
          p.plantT = this.playerPlantT;
          if (this.playerPlantT >= CFG.plantTime) {
            this.playerPlantT = -1;
            this.plantBomb(p);
          }
        }
      } else if (this.bomb.planted && p.team === 'CT' && this.bomb.plantPos) {
        const d = dist2D(p.pos.x, p.pos.z, this.bomb.plantPos.x, this.bomb.plantPos.z);
        if (d < CFG.defuseRadius) {
          if (this.playerDefuseT < 0) this.playerDefuseT = 0;
          this.playerDefuseT += dt;
          p.defuseT = this.playerDefuseT;
          if (Math.floor(this.playerDefuseT * 3) !== Math.floor((this.playerDefuseT - dt) * 3)) {
            this.sound.c4DefuseTick();
          }
          if (this.playerDefuseT >= CFG.defuseTime) {
            this.playerDefuseT = -1;
            this.defuseBomb(p);
          }
        }
      }
    } else {
      this.playerPlantT = -1;
      this.playerDefuseT = -1;
    }

    // 自动拾取：C4（T）与武器
    if (p.team === 'T' && this.bomb.dropped && !this.bomb.planted) {
      if (dist2D(p.pos.x, p.pos.z, this.bomb.dropped.x, this.bomb.dropped.z) < CFG.pickupRadius) {
        this.pickupBomb(p);
      }
    }
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const pk = this.pickups[i];
      if (dist2D(p.pos.x, p.pos.z, pk.pos.x, pk.pos.z) < CFG.pickupRadius) {
        const newW = makeWeaponInstance(pk.id);
        if (p.primary) {
          // 换枪：丢下当前
          const old = p.primary;
          const mesh = createWeaponProp(old.def.id);
          mesh.position.set(p.pos.x, p.pos.y + 0.15, p.pos.z);
          this.scene.add(mesh);
          this.pickups.push({ id: old.def.id, pos: { x: p.pos.x, y: p.pos.y, z: p.pos.z }, mesh });
        }
        p.primary = newW;
        this.scene.remove(pk.mesh);
        this.pickups.splice(i, 1);
        if (p.slot === 'primary') this.viewModel.setWeapon(newW.def.id);
        this.syncHud(true);
      }
    }

    // 相机
    this.camera.position.set(p.pos.x, p.pos.y + CFG.eyeHeight, p.pos.z);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = p.yaw + this.punchYaw + (Math.random() - 0.5) * this.shakeAmp;
    this.camera.rotation.x = p.pitch + this.punchPitch + (Math.random() - 0.5) * this.shakeAmp;
    this.camera.rotation.z = 0;

    this.viewModel.update(dt, p.speed, p.grounded, this.scoped);
    this.sound.setListener(p.pos.x, p.pos.y + CFG.eyeHeight, p.pos.z, p.yaw);

    // 提示
    this.hint = this.computeHint();
  }

  private playerPlantT = -1;
  private playerDefuseT = -1;

  private computeHint(): string {
    const p = this.player;
    if (!p.alive) {
      return this.spectateTarget
        ? `观战中：${this.spectateTarget.name} — 点击切换队友，按 F 接管操控`
        : '你已阵亡';
    }
    if (this.round.phase === 'freeze') return '回合即将开始…';
    if (p.hasBomb) {
      const inSite = this.inZone(MAP.zones.aSite, p.pos) || this.inZone(MAP.zones.bSite, p.pos);
      return inSite ? '按住 E 安放 C4（保持不动）' : '你是炸弹携带者 — 前往 A 点或 B 点';
    }
    if (this.bomb.planted && p.team === 'CT' && this.bomb.plantPos) {
      const d = dist2D(p.pos.x, p.pos.z, this.bomb.plantPos.x, this.bomb.plantPos.z);
      if (d < CFG.defuseRadius + 2) return '按住 E 拆除 C4（保持不动）';
    }
    if (!this.pointerLocked) return '点击画面锁定鼠标';
    return '';
  }

  private updateSpectate(dt: number): void {
    this.viewModel.root.visible = false;
    if (this.deathCamT > 0) {
      this.deathCamT -= dt;
      if (this.deathCamT <= 0) this.cycleSpectate();
      // 死亡镜头：原地缓慢上升俯视
      const p = this.player;
      this.camera.position.set(p.pos.x, p.pos.y + 2.5 + (1.5 - this.deathCamT) * 2, p.pos.z + 2);
      this.camera.lookAt(p.pos.x, p.pos.y + 0.5, p.pos.z);
      return;
    }
    if (!this.spectateTarget || !this.spectateTarget.alive) this.cycleSpectate();
    const t = this.spectateTarget;
    if (t) {
      this.camera.position.set(t.pos.x, t.pos.y + CFG.eyeHeight, t.pos.z);
      this.camera.rotation.order = 'YXZ';
      this.camera.rotation.y = t.yaw;
      this.camera.rotation.x = t.pitch;
      this.camera.rotation.z = 0;
      this.sound.setListener(t.pos.x, t.pos.y + CFG.eyeHeight, t.pos.z, t.yaw);
    }
    this.hint = this.computeHint();
  }

  private updateBomb(dt: number): void {
    if (!this.bomb.planted || !this.bomb.plantPos) {
      // 掉落的包缓慢旋转提示
      if (this.bomb.dropped) this.bomb.mesh.rotation.y += dt * 1.5;
      return;
    }
    // 已安放：蜂鸣加速 + LED 闪烁
    const timer = this.round.bombTimer;
    const urgency = 1 - clamp(timer / CFG.bombTime, 0, 1);
    this.bomb.beepAcc += dt;
    const interval = 1.0 - urgency * 0.85;
    if (this.bomb.beepAcc >= interval) {
      this.bomb.beepAcc = 0;
      this.bomb.ledOn = !this.bomb.ledOn;
      (this.bomb.led.material as THREE.MeshBasicMaterial).color.setHex(this.bomb.ledOn ? 0xff2222 : 0x441111);
      this.sound.c4Beep(this.bomb.plantPos, urgency);
    }
  }

  private inZone(z: { x1: number; z1: number; x2: number; z2: number }, p: V3): boolean {
    return p.x >= z.x1 && p.x <= z.x2 && p.z >= z.z1 && p.z <= z.z2;
  }

  private scanVisibility(): void {
    const friendlies = this.entities.filter((e) => e.alive && e.team === this.playerTeam);
    for (const e of this.entities) {
      if (!e.alive || e.team === this.playerTeam) continue;
      for (const f of friendlies) {
        const d = dist2D(f.pos.x, f.pos.z, e.pos.x, e.pos.z);
        if (d > 55) continue;
        const angTo = yawTo(f.pos.x, f.pos.z, e.pos.x, e.pos.z);
        let dy = angTo - f.yaw;
        while (dy > Math.PI) dy -= Math.PI * 2;
        while (dy < -Math.PI) dy += Math.PI * 2;
        if (Math.abs(dy) > CFG.visionFov / 2) continue;
        if (!segmentClear(eyePos(f), { x: e.pos.x, y: e.pos.y + 1.3, z: e.pos.z }, this.worldBoxes)) continue;
        this.enemySeenAt.set(e.id, this.time);
        break;
      }
    }
  }

  // ============================================================ 渲染与同步
  private render(dt: number): void {
    // 实体动画：尸体与无大脑实体在这里更新；存活 bot 的 rig 由其 brain 更新
    for (const e of this.entities) {
      if (e.isPlayer && e.alive) continue;
      if (!e.alive || !this.brains.has(e.id)) {
        e.rig.group.position.set(e.pos.x, e.pos.y, e.pos.z);
        e.rig.group.rotation.y = e.yaw;
        e.rig.animate(dt, 0, e.alive, e.pitch);
      }
    }
    // 拾取物旋转
    for (const pk of this.pickups) pk.mesh.rotation.y += dt * 2;

    this.renderer.render(this.scene, this.camera);
  }

  private syncHud(force: boolean, scoreboard?: boolean): void {
    const p = this.player;
    const w = currentWeapon(p);
    const spread = this.spreadOf(p, w);
    const fovRad = (this.camera.fov * Math.PI) / 180;
    const spreadPx = Math.tan((spread * Math.PI) / 180) / Math.tan(fovRad / 2) * (window.innerHeight / 2) + 4;

    const ctAlive = this.entities.filter((e) => e.team === 'CT' && e.alive).length;
    const tAlive = this.entities.filter((e) => e.team === 'T' && e.alive).length;

    const miniDots: MiniDot[] = [];
    for (const e of this.entities) {
      if (e === p) continue;
      if (e.team === p.team) {
        if (e.alive) miniDots.push({ x: e.pos.x, z: e.pos.z, yaw: e.yaw, kind: 'mate' });
      } else if (e.alive) {
        const seen = this.enemySeenAt.get(e.id);
        if (seen !== undefined && this.time - seen < 2.5) {
          miniDots.push({ x: e.pos.x, z: e.pos.z, yaw: e.yaw, kind: 'enemy' });
        }
      }
    }
    if (this.bomb.carrier && this.bomb.carrier.team === p.team) {
      miniDots.push({ x: this.bomb.carrier.pos.x, z: this.bomb.carrier.pos.z, yaw: 0, kind: 'bombCarried' });
    } else if (this.bomb.dropped) {
      miniDots.push({ x: this.bomb.dropped.x, z: this.bomb.dropped.z, yaw: 0, kind: 'bombDropped' });
    } else if (this.bomb.planted && this.bomb.plantPos) {
      miniDots.push({ x: this.bomb.plantPos.x, z: this.bomb.plantPos.z, yaw: 0, kind: 'bombPlanted' });
    }

    let scoreboardRows: ScoreRow[] | undefined;
    const showSb = scoreboard !== undefined ? scoreboard : hudStore.get().showScoreboard;
    if (showSb) {
      scoreboardRows = this.entities
        .map((e) => ({
          name: e.name,
          team: e.team,
          kills: e.kills,
          deaths: e.deaths,
          hp: Math.max(0, Math.round(e.hp)),
          alive: e.alive,
          isPlayer: e.isPlayer,
          hasBomb: e.hasBomb,
        }))
        .sort((a, b) => (a.team === b.team ? b.kills - a.kills : a.team === 'CT' ? -1 : 1));
    }

    hudStore.set({
      phase: this.round.phase === 'freeze' ? 'freeze' : this.round.phase === 'live' ? 'live' : this.round.phase === 'roundEnd' ? 'roundEnd' : 'matchEnd',
      playerTeam: p.team,
      hp: Math.max(0, Math.round(p.hp)),
      armor: Math.round(p.armor),
      weaponName: w.def.name,
      weaponId: w.def.id,
      slot: p.slot,
      mag: w.mag === Infinity ? -1 : w.mag,
      reserve: w.reserve === Infinity ? -1 : w.reserve,
      reloading: w.reloading > 0,
      scoped: this.scoped,
      spreadPx,
      roundNumber: this.round.roundNumber,
      roundTime: this.round.phase === 'freeze' ? this.round.timeLeft : this.round.timeLeft,
      ctScore: this.round.ctScore,
      tScore: this.round.tScore,
      ctAlive,
      tAlive,
      isPistolRound: this.round.isPistolRound,
      bombState: this.bomb.planted ? 'planted' : this.bomb.dropped ? 'dropped' : this.bomb.carrier ? 'carried' : 'none',
      bombTimer: this.round.bombTimer,
      isCarrier: p.hasBomb,
      killfeed: [...this.killfeed],
      banner: this.banner,
      hint: this.hint,
      plantProgress: p.plantT >= 0 ? p.plantT / CFG.plantTime : -1,
      defuseProgress: p.defuseT >= 0 ? p.defuseT / CFG.defuseTime : -1,
      dead: !p.alive,
      spectateName: this.spectateTarget?.name ?? '',
      canTakeover: !p.alive && !!this.spectateTarget,
      hitCount: this.hitCount,
      killCount: this.killCount,
      damageCount: this.damageCount,
      flashCount: this.flashCount,
      matchWinner: this.round.matchWinner,
      showScoreboard: showSb,
      scoreboard: scoreboardRows ?? hudStore.get().scoreboard,
      playerX: p.pos.x,
      playerZ: p.pos.z,
      playerYaw: p.yaw,
      miniDots,
      pointerLocked: this.pointerLocked,
    });
    void force;
  }

  private onResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    this.canvas.removeEventListener('mousedown', this.onMouseDown);
    window.removeEventListener('mouseup', this.onMouseUp);
    window.removeEventListener('mousemove', this.onMouseMove);
    this.canvas.removeEventListener('wheel', this.onWheel);
    this.canvas.removeEventListener('contextmenu', this.onContext);
    document.removeEventListener('pointerlockchange', this.onLockChange);
    window.removeEventListener('resize', this.onResize);
    this.renderer.dispose();
  }
}
