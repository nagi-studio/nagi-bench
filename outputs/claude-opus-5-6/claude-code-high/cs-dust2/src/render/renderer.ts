import * as THREE from 'three';
import { clamp, damp, lerp, lerpAngle, v3, type V3 } from '../core/math';
import type { SimEvent, Actor } from '../sim/types';
import { WEAPONS } from '../sim/weapons';
import { TIMES, type GameSim } from '../sim/world';
import { CharacterView } from './character';
import { Effects } from './effects';
import { buildLevel, buildSky } from './levelMesh';
import { softDot, textTexture } from './textures';
import { ViewModel } from './viewmodel';
import { makeWeapon } from './weaponMeshes';

export const BASE_FOV = 72;
const SUN = new THREE.Vector3(-0.55, 0.78, 0.42).normalize();

export type Quality = 'high' | 'low';

export interface ViewState {
  /** 当前视角所属角色；-1 表示自由机位（菜单） */
  viewId: number;
  firstPerson: boolean;
  /** 覆盖朝向：真人用未经 tick 量化的鼠标角度 */
  yaw: number | null;
  pitch: number | null;
}

/** three.js 场景的唯一持有者。每帧从 GameSim 读取状态并插值，不向模拟层写任何东西。 */
export class Renderer {
  readonly gl: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(BASE_FOV, 1, 0.05, 420);
  readonly effects = new Effects();
  readonly viewModel: ViewModel;
  private chars: CharacterView[] = [];
  private markers: THREE.Sprite[] = [];
  private sun: THREE.DirectionalLight;
  private sky: THREE.Mesh;
  private level: THREE.Group;
  private bombMesh: THREE.Group;
  private bombLight: THREE.Sprite;
  private bombBlink = 0;
  private eyeY = 0;
  private lastView = -1;
  private fov = BASE_FOV;
  private menuT = 0;
  private w = 0;
  private h = 0;
  /** 当前实际视场角（供鼠标灵敏度换算与准星像素换算） */
  get currentFov() {
    return this.fov;
  }

  /** 启动各阶段耗时 (ms)，仅供诊断 */
  readonly bootMs: Record<string, number> = {};
  private quality: Quality = 'high';

  constructor(canvas: HTMLCanvasElement, private sim: GameSim, quality: Quality = 'high') {
    const t0 = performance.now();
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: quality === 'high', powerPreference: 'high-performance' });
    this.gl.shadowMap.enabled = true;
    this.gl.shadowMap.type = THREE.PCFSoftShadowMap;
    this.gl.toneMapping = THREE.ACESFilmicToneMapping;
    this.gl.toneMappingExposure = 1.02;
    this.gl.autoClear = false;

    this.scene.fog = new THREE.Fog(0xe3c9b8, 55, 230);
    this.sky = buildSky(SUN);
    this.scene.add(this.sky);
    this.scene.add(new THREE.HemisphereLight(0xb9d9e6, 0xc9a78f, 1.55));
    this.sun = new THREE.DirectionalLight(0xffd9ae, 3.1);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    sc.left = sc.bottom = -34;
    sc.right = sc.top = 34;
    sc.near = 1;
    sc.far = 120;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.035;
    this.scene.add(this.sun, this.sun.target);

    this.bootMs.context = performance.now() - t0;
    this.level = buildLevel(sim.level, sim.world, Math.min(8, this.gl.capabilities.getMaxAnisotropy()));
    this.scene.add(this.level);
    this.bootMs.level = performance.now() - t0 - this.bootMs.context;
    this.scene.add(this.effects.group);
    this.viewModel = new ViewModel(this.effects.flashTex);

    // 金属反射用的小型环境图（取自天空本身）
    const pm = new THREE.PMREMGenerator(this.gl);
    const envScene = new THREE.Scene();
    envScene.add(buildSky(SUN));
    const floor = new THREE.Mesh(new THREE.CircleGeometry(280, 24), new THREE.MeshBasicMaterial({ color: 0x9a8c82 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -6;
    envScene.add(floor);
    const env = pm.fromScene(envScene, 0.02, 0.1, 500).texture;
    pm.dispose();
    this.scene.environment = env;
    this.viewModel.scene.environment = env;

    const chevron: Record<'T' | 'CT', THREE.Texture> = {
      T: textTexture('▼', { w: 64, h: 64, font: 48, fg: '#ffb08c' }),
      CT: textTexture('▼', { w: 64, h: 64, font: 48, fg: '#8ff0ee' }),
    };
    for (const a of sim.actors) {
      const c = new CharacterView(a.id);
      this.chars.push(c);
      this.scene.add(c.root);
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: chevron[a.team], depthTest: false, transparent: true, opacity: 0.85, sizeAttenuation: false }));
      m.scale.setScalar(0.022);
      m.renderOrder = 5;
      m.visible = false;
      m.userData.tex = chevron;
      this.markers.push(m);
      this.scene.add(m);
    }

    this.bombMesh = makeWeapon('c4').group;
    this.bombMesh.scale.setScalar(1.15);
    this.bombMesh.traverse((o) => (o.castShadow = true));
    this.bombLight = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: softDot('rgba(255,90,70,1)', 'rgba(255,30,20,0)', [0.3, 'rgba(255,50,40,0.6)']), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }),
    );
    this.bombLight.position.set(-0.095, 0.26, -0.12);
    this.bombMesh.add(this.bombLight);
    this.scene.add(this.bombMesh);
    this.setQuality(quality);
    this.bootMs.total = performance.now() - t0;
  }

  /** 低画质：关闭凹凸贴图与软阴影、降低阴影分辨率、像素比封顶 1；抗锯齿随上下文创建，下次打开页面生效 */
  setQuality(q: Quality) {
    if (q === this.quality) return;
    this.quality = q;
    const hi = q === 'high';
    this.gl.shadowMap.type = hi ? THREE.PCFSoftShadowMap : THREE.BasicShadowMap;
    this.sun.shadow.mapSize.setScalar(hi ? 2048 : 1024);
    this.sun.shadow.map?.dispose();
    this.sun.shadow.map = null;
    this.level.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.MeshLambertMaterial | undefined;
      if (!m?.map || !m.vertexColors) return;
      m.bumpMap = hi ? m.map : null;
    });
    this.scene.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.Material | undefined;
      if (m) m.needsUpdate = true;
    });
    this.w = 0; // 触发 resize 重设像素比
  }

  /** 换一局：关卡网格与角色视图全部复用 */
  setSim(sim: GameSim) {
    this.sim = sim;
    this.effects.reset();
    this.lastView = -1;
  }

  resize(w: number, h: number, dpr: number) {
    if (w === this.w && h === this.h) return;
    this.w = w;
    this.h = h;
    this.gl.setPixelRatio(Math.min(dpr, this.quality === 'high' ? 1.75 : 1));
    this.gl.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.viewModel.camera.aspect = w / h;
    this.viewModel.camera.updateProjectionMatrix();
  }

  private tmp = new THREE.Vector3();

  /** 消费一次性事件 → 粒子 / 动画 */
  onEvent(e: SimEvent, view: ViewState) {
    const own = (id: number) => id === view.viewId && view.firstPerson;
    switch (e.t) {
      case 'shot': {
        const mine = own(e.id);
        const from = mine ? this.viewModel.muzzleWorld(this.camera, this.tmp) : this.tmp.copy(this.chars[e.id].muzzle);
        const p = { x: from.x, y: from.y, z: from.z };
        const silent = e.weapon === 'usp';
        if (mine) {
          this.viewModel.shoot(e.weapon);
          const r = this.tmp.set(1, 0, 0).applyQuaternion(this.camera.quaternion);
          this.effects.shell({ x: p.x - (p.x - this.camera.position.x) * 0.35, y: p.y + 0.02, z: p.z - (p.z - this.camera.position.z) * 0.35 }, { x: r.x, y: 0, z: r.z });
        }
        this.effects.muzzleFlash(p, WEAPONS[e.weapon].slot === 'primary' ? 0.75 : 0.5, mine, silent);
        this.effects.tracer(p, e.to);
        if (e.surface && e.n) this.effects.impact(e.to, e.n, e.surface);
        break;
      }
      case 'swing':
        if (own(e.id)) this.viewModel.stab();
        break;
      case 'hit': {
        const d = v3(e.pos.x - e.from.x, 0, e.pos.z - e.from.z);
        const l = Math.hypot(d.x, d.z) || 1;
        this.effects.blood(e.pos, { x: d.x / l, y: 0, z: d.z / l }, e.part === 'head');
        this.chars[e.victim].hit();
        break;
      }
      case 'land':
        if (own(e.id)) this.viewModel.land(6);
        break;
      case 'bomb':
        if (e.k === 'beep') this.bombBlink = 1;
        if (e.k === 'explode') this.effects.explosion(e.pos);
        break;
      case 'round':
        if (e.k === 'freeze') this.effects.reset();
        break;
      default:
        break;
    }
  }

  render(view: ViewState, alpha: number, dt: number) {
    const { sim, camera } = this;
    const time = sim.time - (1 - alpha) / 64;
    const me: Actor | null = view.viewId >= 0 ? sim.actors[view.viewId] : null;
    const fp = !!me && view.firstPerson && me.alive;

    // ---- 角色
    for (const a of sim.actors) {
      const c = this.chars[a.id];
      c.update(a, alpha, time, dt);
      c.root.visible = !(fp && a.id === view.viewId);
      const mk = this.markers[a.id];
      mk.visible = !!me && a.alive && a.team === me.team && a.id !== view.viewId;
      if (mk.visible) {
        mk.position.copy(c.root.position);
        mk.position.y += 2.08 - a.crouch * 0.45;
        const d = mk.position.distanceTo(camera.position);
        mk.material.opacity = clamp(1.05 - d / 90, 0.35, 0.9);
        const tex = (mk.userData.tex as Record<'T' | 'CT', THREE.Texture>)[a.team];
        if (mk.material.map !== tex) {
          mk.material.map = tex;
          mk.material.needsUpdate = true;
        }
      }
    }

    // ---- 相机
    if (me) {
      const x = lerp(me.prev.x, me.pos.x, alpha);
      const y = lerp(me.prev.y, me.pos.y, alpha);
      const z = lerp(me.prev.z, me.pos.z, alpha);
      let yaw = view.yaw ?? lerpAngle(me.prevYaw, me.yaw, alpha);
      let pitch = view.pitch ?? lerp(me.prevPitch, me.pitch, alpha);
      const target = y + sim.eyeHeight(me);
      // 台阶平滑：落地时缓动，空中直接跟随
      if (this.lastView !== view.viewId || Math.abs(target - this.eyeY) > 1.2) this.eyeY = target;
      else this.eyeY = me.grounded ? damp(this.eyeY, target, 22, dt) : target;
      this.lastView = view.viewId;
      let roll = 0;
      if (fp) {
        yaw += me.punch.y;
        pitch += me.punch.p;
        camera.position.set(x, this.eyeY, z);
      } else {
        // 刚阵亡：镜头跌落到地面附近
        const t = clamp((time - me.diedAt) / 0.7, 0, 1);
        camera.position.set(x, lerp(this.eyeY, y + 0.45, t * t), z);
        roll = t * 0.5;
      }
      if (this.effects.shake > 0) {
        const s = this.effects.shake ** 2 * 0.05;
        yaw += (Math.random() - 0.5) * s;
        pitch += (Math.random() - 0.5) * s;
        roll += (Math.random() - 0.5) * s;
      }
      camera.rotation.set(pitch, yaw, roll, 'YXZ');
    } else {
      // 菜单：缓慢环绕 A 点平台 / 中路上空
      this.menuT += dt;
      const t = this.menuT * 0.045 + 0.6;
      camera.position.set(60 + Math.cos(t) * 34, 24, 34 + Math.sin(t) * 26);
      camera.lookAt(60, 0, 36);
      this.lastView = -1;
    }

    const def = me ? WEAPONS[sim.weapon(me).id] : null;
    const scoped = fp && me!.scope > 0 && !!def?.scope;
    const want = scoped ? def!.scope!.fov[me!.scope - 1] : BASE_FOV;
    this.fov = Math.abs(this.fov - want) < 0.05 ? want : damp(this.fov, want, 26, dt);
    if (camera.fov !== this.fov || this.w) {
      camera.fov = this.fov;
      camera.updateProjectionMatrix();
    }
    camera.updateMatrixWorld();

    // ---- C4
    const b = sim.bomb;
    this.bombMesh.visible = b.mode === 'dropped' || b.mode === 'planted' || b.mode === 'defused';
    if (this.bombMesh.visible) {
      this.bombMesh.position.set(b.pos.x, b.pos.y, b.pos.z);
      this.bombMesh.rotation.y = b.pos.x * 1.7;
    }
    this.bombBlink = damp(this.bombBlink, 0, 9, dt);
    const lit = b.mode === 'planted' ? this.bombBlink : b.mode === 'dropped' ? 0.35 + 0.25 * Math.sin(time * 5) : 0;
    this.bombLight.material.opacity = lit;
    this.bombLight.scale.setScalar(0.35 + lit * (b.mode === 'planted' ? 1.4 : 0.4));

    this.effects.update(dt);

    // ---- 阴影相机跟随视点前方，对齐 texel 防抖
    const f = this.tmp.set(0, 0, -1).applyQuaternion(camera.quaternion);
    const fl = Math.hypot(f.x, f.z) || 1;
    const ahead = me ? 18 : 0;
    const snap = 68 / 2048;
    const cx = me ? camera.position.x + (f.x / fl) * ahead : 60;
    const cz = me ? camera.position.z + (f.z / fl) * ahead : 36;
    this.sun.target.position.set(Math.round(cx / snap) * snap, 0, Math.round(cz / snap) * snap);
    this.sun.position.copy(this.sun.target.position).addScaledVector(SUN, 60);

    (this.sky.material as THREE.ShaderMaterial).uniforms.time.value = time;
    this.gl.clear();
    this.gl.render(this.scene, camera);

    // ---- 第一人称手模
    if (fp && !scoped && b.planter !== me!.id && b.defuser !== me!.id) {
      const vm = this.viewModel;
      vm.update(me!, time, dt, view.yaw ?? lerpAngle(me!.prevYaw, me!.yaw, alpha), view.pitch ?? me!.pitch);
      // 在洞里压暗手模，与环境光一致
      const t = sim.level.tile(me!.pos.x, me!.pos.z);
      const indoor = t?.ceil ? 0.5 : 1;
      vm.key.intensity = damp(vm.key.intensity, 2.4 * indoor, 6, dt);
      vm.fill.intensity = damp(vm.fill.intensity, 1.5 * lerp(1, indoor, 0.6), 6, dt);
      this.gl.clearDepth();
      this.gl.render(vm.scene, vm.camera);
    }
  }

  /** 供 HUD：世界坐标投影到屏幕（0..1），在身后返回 null */
  project(p: V3): { x: number; y: number } | null {
    this.tmp.set(p.x, p.y, p.z).project(this.camera);
    if (this.tmp.z > 1) return null;
    return { x: this.tmp.x * 0.5 + 0.5, y: 0.5 - this.tmp.y * 0.5 };
  }

  get bombProgressTime() {
    return TIMES.bomb;
  }

  dispose() {
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose?.();
      const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
      for (const k of mats) {
        (k as THREE.MeshLambertMaterial).map?.dispose();
        k.dispose();
      }
    });
    this.gl.dispose();
  }
}
