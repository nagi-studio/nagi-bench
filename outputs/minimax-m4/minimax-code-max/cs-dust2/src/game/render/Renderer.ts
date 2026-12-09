import * as THREE from 'three';
import { CAMERA } from '../config';
import type { Character } from '../entities/Character';
import type { GameEvent } from '../events';
import type { Game } from '../Game';
import type { BuiltMap } from '../map/MapBuilder';
import { angleDiff, damp, lerp, lerpAngle } from '../math';
import { CharacterView } from './CharacterView';
import { Effects } from './Effects';
import { MapView } from './MapView';
import { ViewModel } from './ViewModel';

export type Quality = 'low' | 'medium' | 'high';

const SUN_DIR = new THREE.Vector3(0.42, 0.78, 0.46).normalize();
const UP = new THREE.Vector3(0, 1, 0);
const HORIZON = 0xdccdae;
const ZENITH = 0x4f93dc;
const SHADOW_SPAN: Record<Quality, number> = { low: 84, medium: 84, high: 104 };
const SHADOW_SIZE: Record<Quality, number> = { low: 1024, medium: 2048, high: 4096 };

const _v = new THREE.Vector3();
const _from = new THREE.Vector3();
const _to = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _r = new THREE.Vector3();
const _u = new THREE.Vector3();
const _center = new THREE.Vector3();

function buildSky(): THREE.Mesh {
  const geo = new THREE.SphereGeometry(520, 32, 18);
  const horizon = new THREE.Color(HORIZON);
  const zenith = new THREE.Color(ZENITH);
  const haze = new THREE.Color(HORIZON).multiplyScalar(0.86);
  const pos = geo.getAttribute('position');
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = pos.getY(i) / 520;
    if (t >= 0) c.copy(horizon).lerp(zenith, Math.pow(t, 0.5));
    else c.copy(horizon).lerp(haze, Math.min(1, -t * 6));
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const sky = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false }));
  // Drawn after all other opaque geometry so the depth test skips every covered pixel.
  sky.renderOrder = 100;
  sky.frustumCulled = false;
  return sky;
}

function buildSunSprite(): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,252,235,1)');
  g.addColorStop(0.12, 'rgba(255,244,205,0.95)');
  g.addColorStop(0.3, 'rgba(255,225,160,0.35)');
  g.addColorStop(1, 'rgba(255,210,140,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false }));
  sprite.scale.setScalar(150);
  sprite.renderOrder = -9;
  return sprite;
}

function disposeTree(root: THREE.Object3D): void {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
    for (const m of Array.isArray(mat) ? mat : mat ? [mat] : []) {
      const map = (m as THREE.MeshStandardMaterial).map;
      if (map) map.dispose();
      const uniforms = (m as THREE.ShaderMaterial).uniforms;
      if (uniforms) {
        for (const u of Object.values(uniforms)) if (u.value instanceof THREE.Texture) u.value.dispose();
      }
      m.dispose();
    }
  });
}

/**
 * Owns the three.js scene: world geometry, the ten character models, effects, the
 * first-person camera and the view model. It only reads the simulation and reacts to
 * its events.
 */
export class GameRenderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(CAMERA.fov, 16 / 9, 0.08, 900);
  readonly viewModel = new ViewModel();
  readonly effects = new Effects();

  private readonly sun: THREE.DirectionalLight;
  private readonly sky = buildSky();
  private readonly sunSprite = buildSunSprite();
  private map: BuiltMap | null = null;
  private mapView: MapView | null = null;
  private views: CharacterView[] = [];
  private quality: Quality = 'medium';
  private width = 1;
  private height = 1;
  /** Pixel ratio the quality level allows, and the dynamic-resolution factor on top. */
  private maxPixelRatio = 1;
  private resolutionScale = 1;
  private adaptTime = 0;
  private adaptFrames = 0;

  /**
   * Debug / automated visual checks: when set, the camera is parked at this fixed
   * position looking at a target and the first-person view model is hidden.
   */
  debugCamera: { x: number; y: number; z: number; tx: number; ty: number; tz: number } | null = null;

  /** Character the camera is currently inside (null for the death / cinematic camera). */
  private viewChar: Character | null = null;
  private lastView: Character | null = null;
  private eye = 1.63;
  private fov: number = CAMERA.fov;
  private dip = 0;
  private dipVel = 0;
  private shake = 0;
  private indoor = 0;
  private lastYaw = 0;
  private lastPitch = 0;
  private yawRate = 0;
  private pitchRate = 0;
  private deathYaw = 0;
  private orbit = 0.6;

  constructor(container: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', stencil: false });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.autoClear = false;
    container.appendChild(this.renderer.domElement);

    this.scene.fog = new THREE.Fog(HORIZON, 70, 330);
    this.scene.add(this.sky, this.sunSprite);

    this.scene.add(new THREE.HemisphereLight(0xcfe4ff, 0xc4a473, 1.05));
    this.sun = new THREE.DirectionalLight(0xfff0d6, 3.1);
    this.sun.castShadow = true;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.045;
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 320;
    this.scene.add(this.sun, this.sun.target);

    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.effects.group);
    this.setQuality(this.quality);
  }

  get canvas(): HTMLCanvasElement {
    return this.renderer.domElement;
  }

  setQuality(q: Quality): void {
    this.quality = q;
    const dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
    this.maxPixelRatio = q === 'low' ? 1 : q === 'medium' ? Math.min(dpr, 1.5) : Math.min(dpr, 2);
    this.resolutionScale = 1;
    this.adaptTime = this.adaptFrames = 0;
    this.renderer.setPixelRatio(this.maxPixelRatio);
    const size = SHADOW_SIZE[q];
    const span = SHADOW_SPAN[q];
    this.sun.castShadow = q !== 'low';
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.set(size, size);
      if (this.sun.shadow.map) {
        this.sun.shadow.map.dispose();
        this.sun.shadow.map = null;
      }
    }
    const cam = this.sun.shadow.camera;
    cam.left = -span / 2;
    cam.right = span / 2;
    cam.top = span / 2;
    cam.bottom = -span / 2;
    cam.updateProjectionMatrix();
    this.resize(this.width, this.height);
  }

  /**
   * Dynamic resolution: when frames get slow the render buffer shrinks (down to half
   * resolution), when there is headroom it grows back. Keeps weak GPUs playable.
   */
  adaptResolution(rawDt: number): void {
    if (rawDt > 1) return; // the tab was in the background
    // Sustained very slow frames still count (capped), so the buffer keeps shrinking
    // exactly when it is needed most; one long hitch barely moves the average.
    this.adaptTime += Math.min(rawDt, 0.25);
    this.adaptFrames++;
    if (this.adaptTime < 1) return;
    const avg = this.adaptTime / this.adaptFrames;
    this.adaptTime = this.adaptFrames = 0;
    let scale = this.resolutionScale;
    if (avg > 0.022 && scale > 0.5) scale = Math.max(0.5, scale * 0.85);
    else if (avg < 0.0125 && scale < 1) scale = Math.min(1, scale * 1.1);
    if (scale === this.resolutionScale) return;
    this.resolutionScale = scale;
    this.renderer.setPixelRatio(this.maxPixelRatio * scale);
    this.renderer.setSize(this.width, this.height, false);
  }

  resize(width: number, height: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.renderer.setSize(this.width, this.height, false);
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    this.viewModel.setAspect(this.camera.aspect);
  }

  /** (Re)build the scene for a simulation. The static map is reused when possible. */
  setGame(game: Game): void {
    if (this.map !== game.map) {
      if (this.mapView) {
        this.scene.remove(this.mapView.group);
        disposeTree(this.mapView.group);
      }
      this.mapView = new MapView(game.map);
      this.map = game.map;
      this.scene.add(this.mapView.group);
    }
    for (const v of this.views) {
      this.scene.remove(v.root);
      disposeTree(v.root);
    }
    const myTeam = game.characters[game.playerId].team;
    this.views = game.characters.map((c) => {
      const v = new CharacterView(c, c.team === myTeam);
      this.scene.add(v.root);
      return v;
    });
    this.viewModel.setTeam(myTeam);
    this.viewModel.reset();
    this.effects.reset();
    this.viewChar = null;
    this.lastView = null;
    this.dip = this.dipVel = this.shake = 0;
  }

  /** React to one simulation event. */
  handle(e: GameEvent, game: Game): void {
    switch (e.type) {
      case 'shot': {
        const own = this.viewChar !== null && e.shooter === this.viewChar.id;
        if (own) {
          this.viewModel.onShot(e.weapon);
          this.viewModel.muzzleWorld(this.camera, _from);
        } else {
          this.views[e.shooter].muzzleWorld(_from);
        }
        _to.set(e.ex, e.ey, e.ez);
        this.effects.tracer(_from, _to, own ? 1.2 : 0);
        this.effects.muzzleFlash(_from, e.weapon === 'awp' ? 1.8 : e.weapon === 'deagle' ? 1.3 : 1);
        break;
      }
      case 'impact':
        this.effects.impact(e.x, e.y, e.z, e.nx, e.ny, e.nz, e.mat);
        break;
      case 'hit': {
        const s = e.shooter >= 0 ? game.characters[e.shooter] : null;
        const v = game.characters[e.victim];
        if (s) _v.set(v.pos.x - s.pos.x, 0, v.pos.z - s.pos.z).normalize();
        else _v.set(0, 0, 0);
        this.effects.blood(e.x, e.y, e.z, _v.x, 0.15, _v.z);
        if (this.viewChar && e.victim === this.viewChar.id) this.shake = Math.max(this.shake, 0.25);
        break;
      }
      case 'knife':
        if (this.viewChar && e.id === this.viewChar.id) this.viewModel.onKnife(e.stab);
        break;
      case 'explosion': {
        this.effects.explosion(e.x, e.y, e.z);
        const d = this.camera.position.distanceTo(_v.set(e.x, e.y, e.z));
        this.shake = Math.max(this.shake, 1.6 / (1 + d * 0.09));
        break;
      }
      case 'bombBeep':
        this.effects.beep();
        break;
      case 'land':
        if (this.viewChar && e.id === this.viewChar.id) this.dipVel -= Math.min(e.speed, 12) * 0.14;
        break;
      case 'roundStart':
        this.effects.reset();
        this.viewModel.reset();
        break;
      default:
        break;
    }
  }

  private updateCamera(game: Game, vc: Character | null, alpha: number, dt: number, cinematic: boolean): void {
    const cam = this.camera;
    if (cinematic) {
      // Slow orbit over the whole map behind the menus.
      this.orbit += dt * 0.045;
      cam.position.set(Math.sin(this.orbit) * 62, 46, -8 + Math.cos(this.orbit) * 58);
      cam.rotation.set(0, 0, 0);
      cam.lookAt(0, 0, -8);
      this.viewChar = null;
      return;
    }
    if (vc) {
      const own = vc.controlledByPlayer;
      const x = lerp(vc.prevPos.x, vc.pos.x, alpha);
      const y = lerp(vc.prevPos.y, vc.pos.y, alpha);
      const z = lerp(vc.prevPos.z, vc.pos.z, alpha);
      const yaw = own ? vc.yaw : lerpAngle(vc.prevYaw, vc.yaw, alpha);
      const pitch = own ? vc.pitch : lerp(vc.prevPitch, vc.pitch, alpha);
      this.eye = damp(this.eye, vc.eyeHeight(), 18, dt);
      const punchP = own ? vc.punchPitch : vc.punchPitch * 0.5;
      const punchY = own ? vc.punchYaw : vc.punchYaw * 0.5;

      // Landing dip: a damped spring kicked by the fall speed. Integrated in small
      // slices, because one explicit step per frame blows up below ~12 fps.
      for (let left = dt; left > 1e-6; left -= 1 / 120) {
        const h = Math.min(left, 1 / 120);
        this.dipVel += (-this.dip * 190 - this.dipVel * 24) * h;
        this.dip += this.dipVel * h;
      }

      cam.position.set(x, y + this.eye + this.dip, z);
      cam.rotation.set(pitch + punchP, yaw + punchY, 0);

      if (dt > 1e-5) {
        this.yawRate = angleDiff(yaw, this.lastYaw) / dt;
        this.pitchRate = (pitch - this.lastPitch) / dt;
      }
      this.lastYaw = yaw;
      this.lastPitch = pitch;
      this.viewChar = vc;
      this.lastView = vc;
      this.deathYaw = yaw;
      return;
    }

    // Nobody left to watch: rise above the body and look towards whoever fired the shot.
    this.viewChar = null;
    const body = this.lastView ?? game.characters[game.playerId];
    const want = Math.atan2(body.deathFromX, body.deathFromZ);
    this.deathYaw += angleDiff(want, this.deathYaw) * (1 - Math.exp(-3 * dt));
    const bx = lerp(body.prevPos.x, body.pos.x, alpha);
    const by = lerp(body.prevPos.y, body.pos.y, alpha);
    const bz = lerp(body.prevPos.z, body.pos.z, alpha);
    cam.position.set(bx, by + 2.6, bz);
    cam.rotation.set(-0.62, this.deathYaw, 0);
  }

  private updateSun(): void {
    const span = SHADOW_SPAN[this.quality];
    const cam = this.camera;
    // Centre the shadow box a little ahead of the viewer.
    cam.getWorldDirection(_v);
    _v.y = 0;
    if (_v.lengthSq() > 1e-6) _v.normalize();
    _center.copy(cam.position).addScaledVector(_v, span * 0.3);
    // Snap to shadow-map texels so the shadow edges do not crawl as the camera moves.
    const texel = span / this.sun.shadow.mapSize.x;
    _r.crossVectors(UP, SUN_DIR).normalize();
    _u.crossVectors(SUN_DIR, _r).normalize();
    const cx = Math.round(_center.dot(_r) / texel) * texel;
    const cy = Math.round(_center.dot(_u) / texel) * texel;
    _center.set(0, 0, 0).addScaledVector(_r, cx).addScaledVector(_u, cy).addScaledVector(SUN_DIR, _center.dot(SUN_DIR));
    this.sun.target.position.copy(_center);
    this.sun.position.copy(_center).addScaledVector(SUN_DIR, 150);
    this.sun.target.updateMatrixWorld();
  }

  private readonly raycaster = new THREE.Raycaster();

  /** Debug: first map surface under a screen position (NDC, -1..1). */
  debugPick(x: number, y: number): { name: string; distance: number; point: number[]; normal: number[] } | null {
    this.raycaster.setFromCamera(new THREE.Vector2(x, y), this.camera);
    const hits = this.raycaster.intersectObjects(this.mapView ? this.mapView.group.children : [], false);
    const h = hits[0];
    if (!h) return null;
    return { name: h.object.name, distance: +h.distance.toFixed(2), point: h.point.toArray().map((v) => +v.toFixed(2)), normal: h.face ? h.face.normal.toArray() : [] };
  }

  /**
   * Draw one frame.
   * @param alpha      interpolation factor between the last two simulation ticks
   * @param cinematic  orbit camera for the menus instead of a first-person view
   */
  render(game: Game, alpha: number, dt: number, cinematic: boolean): void {
    const time = game.time;
    const vc = cinematic || this.debugCamera ? null : game.viewCharacter();
    for (let i = 0; i < this.views.length; i++) this.views[i].update(alpha, time, dt, game.characters[i] === vc);

    this.updateCamera(game, vc, alpha, dt, cinematic);
    if (this.debugCamera) {
      const d = this.debugCamera;
      this.camera.position.set(d.x, d.y, d.z);
      this.camera.rotation.set(0, 0, 0);
      this.camera.lookAt(d.tx, d.ty, d.tz);
      this.viewChar = null;
    }

    // Scope zoom.
    const targetFov = vc && vc.scopeLevel > 0 ? CAMERA.scopeFov[vc.scopeLevel - 1] : CAMERA.fov;
    this.fov = damp(this.fov, targetFov, 30, dt);
    if (Math.abs(this.camera.fov - this.fov) > 0.01) {
      this.camera.fov = this.fov;
      this.camera.updateProjectionMatrix();
    }

    // Explosion / damage shake.
    if (this.shake > 0.001) {
      const s = this.shake * 0.018;
      this.camera.rotation.x += (Math.sin(time * 97.3) + Math.sin(time * 61.7 + 1.7)) * s;
      this.camera.rotation.y += (Math.sin(time * 83.1 + 0.6) + Math.sin(time * 53.9)) * s;
      this.camera.rotation.z += Math.sin(time * 71.9 + 2.1) * s * 0.6;
      this.shake *= Math.exp(-dt * 4.5);
    }
    this.camera.updateMatrixWorld();

    this.sky.position.copy(this.camera.position);
    this.sunSprite.position.copy(this.camera.position).addScaledVector(SUN_DIR, 500);
    this.updateSun();

    const myTeam = game.characters[game.playerId].team;
    this.effects.updateBomb(game, dt, time, myTeam === 't');
    this.effects.update(dt, this.camera);

    // The view model lives in camera space: turn the sun into that space, and find out
    // whether the viewer is standing under a roof.
    const p = this.camera.position;
    const covered = game.world.raycast(p.x, p.y, p.z, 0, 1, 0, 40) !== null;
    this.indoor = damp(this.indoor, covered ? 1 : 0, 5, dt);
    _v.copy(SUN_DIR).applyQuaternion(_q.copy(this.camera.quaternion).invert());
    this.viewModel.update(vc, dt, time, this.yawRate, this.pitchRate, _v, this.indoor);

    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
    if (this.viewModel.visible) {
      this.renderer.clearDepth();
      this.renderer.render(this.viewModel.scene, this.viewModel.camera);
    }
  }

  dispose(): void {
    for (const v of this.views) disposeTree(v.root);
    this.views = [];
    if (this.mapView) disposeTree(this.mapView.group);
    disposeTree(this.effects.group);
    disposeTree(this.sky);
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
