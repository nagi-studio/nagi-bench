import * as THREE from 'three';
import type { Game, GameEvent } from '../sim/game';
import type { Actor } from '../sim/actor';
import { clamp, dirFrom, lerp } from '../sim/math';
import { Effects } from './effects';
import { Humanoid } from './humanoid';
import { ViewModel } from './viewmodel';
import { buildBomb } from './weaponModels';
import { buildWorld } from './worldMesh';

export const BASE_FOV = 74;

/** 只读模拟状态 → 画面。位置在两个物理 tick 之间插值 */
export class Renderer {
  readonly camera = new THREE.PerspectiveCamera(BASE_FOV, 1, 0.05, 900);
  readonly vm = new ViewModel();
  private gl: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private sun = new THREE.DirectionalLight(0xffdfb0, 3.1);
  private fx: Effects;
  private people: (Humanoid | null)[] = [];
  private bomb = buildBomb();
  private off: () => void;
  private pending: GameEvent[] = [];
  private tmp = new THREE.Vector3();
  private lastView = -1;

  constructor(canvas: HTMLCanvasElement, private game: Game) {
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.gl.shadowMap.enabled = true;
    this.gl.shadowMap.type = THREE.PCFSoftShadowMap;
    this.gl.toneMapping = THREE.ACESFilmicToneMapping;
    this.gl.toneMappingExposure = 0.92;
    this.gl.autoClear = false;
    this.camera.rotation.order = 'YXZ';
    this.scene.fog = new THREE.Fog(0xf0cfae, 60, 260);
    this.scene.add(new THREE.HemisphereLight(0xd2e8ee, 0xe0b48e, 1.75));
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const c = this.sun.shadow.camera; c.left = c.bottom = -34; c.right = c.top = 34; c.near = 1; c.far = 120;
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.035;
    this.scene.add(this.sun, this.sun.target);
    buildWorld(this.scene);
    this.fx = new Effects(this.scene);
    this.scene.add(this.bomb.root);
    this.off = game.on(e => { this.pending.push(e); });
  }
  setQuality(high: boolean) {
    this.gl.setPixelRatio(high ? Math.min(window.devicePixelRatio, 2) : Math.min(window.devicePixelRatio, 1) * 0.75);
    this.sun.castShadow = high;
  }
  resize(w: number, h: number) {
    this.gl.setSize(w, h, false);
    this.camera.aspect = this.vm.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix(); this.vm.camera.updateProjectionMatrix();
  }
  dispose() {
    this.off();
    this.scene.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh) m.geometry.dispose(); });
    this.gl.dispose();
  }

  /** 菜单背景：无角色，镜头缓慢巡游 */
  frameMenu(t: number, dt: number) {
    const k = t * 0.05;
    this.people.forEach(p => { if (p) p.root.visible = false; });
    this.bomb.root.visible = false;
    this.camera.position.set(44 + Math.sin(k) * 17, 7.4 + Math.sin(k * 1.7) * 1.2, 38.5 + Math.cos(k * 0.8) * 2);
    this.camera.rotation.set(-0.2, -1.35 + Math.sin(k * 0.9) * 0.5, 0);
    this.setFov(66);
    this.fx.update(dt); this.placeSun(); this.gl.clear(); this.gl.render(this.scene, this.camera);
  }

  frame(alpha: number, dt: number) {
    const g = this.game, now = g.time, v = g.view;
    for (let i = 0; i < g.actors.length; i++) {
      const a = g.actors[i];
      let h = this.people[i];
      if (!h || h.team !== a.team) { // 首次创建或换边
        if (h) this.scene.remove(h.root);
        const b = buildBomb(); h = new Humanoid(a.team, b.root); this.people[i] = h; this.scene.add(h.root);
      }
      h.update(a, lerp(a.prev.x, a.pos.x, alpha), lerp(a.prev.y, a.pos.y, alpha) + (a.alive ? -a.stepOffset : 0), lerp(a.prev.z, a.pos.z, alpha), now, dt);
      h.root.visible = a !== v || !a.alive;
    }
    const b = g.bomb;
    this.bomb.root.visible = b.mode === 'dropped' || b.mode === 'planted' || b.mode === 'defused';
    this.bomb.root.position.set(b.pos.x, b.pos.y, b.pos.z);
    this.bomb.led.visible = b.mode === 'planted' ? b.nextBeep - now > clamp((b.explodeAt - now) / 40, 0.1, 1) * 0.75 : b.mode === 'dropped';

    this.placeCamera(v, alpha);
    if (this.lastView !== v.id) this.lastView = v.id;
    this.vm.update(v, now, dt);
    this.camera.updateMatrixWorld(); this.vm.scene.updateMatrixWorld();
    for (const e of this.pending) this.consume(e, v);
    this.pending.length = 0;
    this.fx.update(dt);
    this.placeSun();
    this.gl.clear();
    this.gl.render(this.scene, this.camera);
    if (v.alive) { this.gl.clearDepth(); this.gl.render(this.vm.scene, this.vm.camera); }
  }
  private setFov(f: number) {
    if (Math.abs(this.camera.fov - f) < 0.01) return;
    this.camera.fov = f; this.camera.updateProjectionMatrix();
  }
  private placeCamera(v: Actor, alpha: number) {
    const e = v.eye(), s = this.fx.shake;
    this.camera.position.set(lerp(v.prev.x, v.pos.x, alpha), lerp(v.prev.y, v.pos.y, alpha) + (v.alive ? e.y - v.pos.y - v.stepOffset : 0.95), lerp(v.prev.z, v.pos.z, alpha));
    this.camera.rotation.set(clamp(v.pitch + v.punchP, -1.55, 1.55) + (Math.random() - 0.5) * 0.05 * s, v.yaw + v.punchY + (Math.random() - 0.5) * 0.05 * s, (v.alive ? 0 : 0.22) + (Math.random() - 0.5) * 0.04 * s);
    const target = v.scoped && v.weapon.def.scope ? v.weapon.def.scope.fov : BASE_FOV;
    this.setFov(Math.abs(target - this.camera.fov) < 0.6 ? target : lerp(this.camera.fov, target, 0.42));
  }
  /** 阴影相机跟随视点，按纹素对齐以消除游动 */
  private placeSun() {
    const f = dirFrom(this.camera.rotation.y, 0), t = 68 / 2048 * 8;
    const x = Math.round((this.camera.position.x + f.x * 16) / t) * t, z = Math.round((this.camera.position.z + f.z * 16) / t) * t;
    this.sun.target.position.set(x, 0, z); this.sun.position.set(x - 27, 40, z + 30);
  }
  private consume(e: GameEvent, v: Actor) {
    if (e.t === 'shot') {
      const own = e.id === v.id, power = e.weapon.recoil.up;
      if (own) { // 手模空间 → 世界空间
        this.vm.fire(power);
        this.vm.muzzle(this.tmp).applyMatrix4(this.camera.matrixWorld);
      } else { this.people[e.id]?.fire(0.35 + power * 12); this.people[e.id]?.root.updateMatrixWorld(); this.people[e.id]?.muzzle(this.tmp); }
      this.fx.tracer(this.tmp, e.to, e.weapon.scope ? 2.4 : 1);
      this.fx.muzzle(this.tmp, this.camera, own ? 0.75 : 1, e.weapon.id === 'hush');
      if (e.hitWorld) this.fx.impact(e.to, e.n);
    } else if (e.t === 'hit') this.fx.hit(e.pos, e.armored, e.group === 'head');
    else if (e.t === 'exploded') this.fx.explode(e.pos);
    else if (e.t === 'land' && e.id === v.id) this.vm.thud();
    else if (e.t === 'round') this.fx.clear();
  }
}
