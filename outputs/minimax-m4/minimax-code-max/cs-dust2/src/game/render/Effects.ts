import * as THREE from 'three';
import type { Game } from '../Game';
import type { Material } from '../types';
import { blobShadowTexture, bulletHoleTexture, particleTexture } from './textures';
import { buildC4Model } from './weaponModels';

/**
 * Short-lived visual effects: tracers, impact dust / sparks / chips, blood, the C4
 * explosion, bullet-hole decals and the world model of the bomb. Everything is pooled
 * and drawn with a handful of instanced meshes.
 */

const MAX_PARTICLES = 1600;
const MAX_TRACERS = 64;
const MAX_HOLES = 220;
const TRACER_SPEED = 380;
const TRACER_LENGTH = 11;

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _n = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _m = new THREE.Matrix4();
const _s = new THREE.Vector3();
const Z_AXIS = new THREE.Vector3(0, 0, 1);
const rnd = Math.random;

/** Instanced camera-facing quads with premultiplied alpha (per particle additive mix). */
class Particles {
  readonly mesh: THREE.Mesh;
  private readonly geometry = new THREE.InstancedBufferGeometry();
  private readonly pos = new Float32Array(MAX_PARTICLES * 3);
  private readonly vel = new Float32Array(MAX_PARTICLES * 3);
  private readonly col = new Float32Array(MAX_PARTICLES * 4);
  private readonly size = new Float32Array(MAX_PARTICLES);
  private readonly add = new Float32Array(MAX_PARTICLES);
  private readonly life = new Float32Array(MAX_PARTICLES);
  private readonly maxLife = new Float32Array(MAX_PARTICLES);
  private readonly size0 = new Float32Array(MAX_PARTICLES);
  private readonly size1 = new Float32Array(MAX_PARTICLES);
  private readonly alpha = new Float32Array(MAX_PARTICLES);
  private readonly grav = new Float32Array(MAX_PARTICLES);
  private readonly drag = new Float32Array(MAX_PARTICLES);
  private count = 0;

  constructor() {
    const quad = new THREE.PlaneGeometry(1, 1);
    this.geometry.index = quad.index;
    this.geometry.setAttribute('position', quad.getAttribute('position'));
    this.geometry.setAttribute('uv', quad.getAttribute('uv'));
    this.geometry.setAttribute('iPos', new THREE.InstancedBufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('iColor', new THREE.InstancedBufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('iSize', new THREE.InstancedBufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('iAdd', new THREE.InstancedBufferAttribute(this.add, 1).setUsage(THREE.DynamicDrawUsage));
    this.geometry.instanceCount = 0;

    const material = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: particleTexture() } },
      vertexShader: /* glsl */ `
        attribute vec3 iPos;
        attribute vec4 iColor;
        attribute float iSize;
        attribute float iAdd;
        varying vec2 vUv;
        varying vec4 vColor;
        varying float vAdd;
        void main() {
          vUv = uv;
          vColor = iColor;
          vAdd = iAdd;
          vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
          mv.xy += position.xy * iSize;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        varying vec2 vUv;
        varying vec4 vColor;
        varying float vAdd;
        void main() {
          float a = texture2D(uMap, vUv).a * vColor.a;
          if (a < 0.004) discard;
          gl_FragColor = vec4(vColor.rgb * a, a * (1.0 - vAdd));
        }`,
      transparent: true,
      depthWrite: false,
      premultipliedAlpha: true,
      blending: THREE.NormalBlending,
      toneMapped: false,
    });
    this.mesh = new THREE.Mesh(this.geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
  }

  spawn(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    life: number,
    size0: number,
    size1: number,
    r: number,
    g: number,
    b: number,
    alpha: number,
    add: number,
    grav: number,
    drag: number,
  ): void {
    if (this.count >= MAX_PARTICLES) return;
    const i = this.count++;
    this.pos[i * 3] = x;
    this.pos[i * 3 + 1] = y;
    this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx;
    this.vel[i * 3 + 1] = vy;
    this.vel[i * 3 + 2] = vz;
    this.col[i * 4] = r;
    this.col[i * 4 + 1] = g;
    this.col[i * 4 + 2] = b;
    this.col[i * 4 + 3] = 0;
    this.life[i] = this.maxLife[i] = life;
    this.size0[i] = size0;
    this.size1[i] = size1;
    this.alpha[i] = alpha;
    this.add[i] = add;
    this.grav[i] = grav;
    this.drag[i] = drag;
  }

  update(dt: number): void {
    let i = 0;
    while (i < this.count) {
      this.life[i] -= dt;
      if (this.life[i] <= 0) {
        const last = --this.count;
        if (i !== last) {
          for (let k = 0; k < 3; k++) {
            this.pos[i * 3 + k] = this.pos[last * 3 + k];
            this.vel[i * 3 + k] = this.vel[last * 3 + k];
          }
          for (let k = 0; k < 4; k++) this.col[i * 4 + k] = this.col[last * 4 + k];
          this.life[i] = this.life[last];
          this.maxLife[i] = this.maxLife[last];
          this.size0[i] = this.size0[last];
          this.size1[i] = this.size1[last];
          this.alpha[i] = this.alpha[last];
          this.add[i] = this.add[last];
          this.grav[i] = this.grav[last];
          this.drag[i] = this.drag[last];
        }
        continue;
      }
      const damp = Math.max(0, 1 - this.drag[i] * dt);
      this.vel[i * 3] *= damp;
      this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * damp - this.grav[i] * dt;
      this.vel[i * 3 + 2] *= damp;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      const t = 1 - this.life[i] / this.maxLife[i];
      this.size[i] = this.size0[i] + (this.size1[i] - this.size0[i]) * (1 - (1 - t) * (1 - t));
      const fadeIn = Math.min(1, t * 14);
      const fadeOut = (1 - t) * (1 - t);
      this.col[i * 4 + 3] = this.alpha[i] * fadeIn * fadeOut;
      i++;
    }
    this.geometry.instanceCount = this.count;
    const attrs = this.geometry.attributes;
    attrs.iPos.needsUpdate = true;
    attrs.iColor.needsUpdate = true;
    attrs.iSize.needsUpdate = true;
    attrs.iAdd.needsUpdate = true;
  }

  clear(): void {
    this.count = 0;
    this.geometry.instanceCount = 0;
  }
}

/** Bullet streaks: a short bright ribbon that flies from the muzzle to the impact point. */
class Tracers {
  readonly mesh: THREE.Mesh;
  private readonly geometry = new THREE.InstancedBufferGeometry();
  private readonly a = new Float32Array(MAX_TRACERS * 3);
  private readonly b = new Float32Array(MAX_TRACERS * 3);
  private readonly color = new Float32Array(MAX_TRACERS * 4);
  private readonly width = new Float32Array(MAX_TRACERS);
  private readonly origin = new Float32Array(MAX_TRACERS * 3);
  private readonly dir = new Float32Array(MAX_TRACERS * 3);
  private readonly dist = new Float32Array(MAX_TRACERS);
  private readonly start = new Float32Array(MAX_TRACERS);
  private readonly age = new Float32Array(MAX_TRACERS);
  private count = 0;

  constructor() {
    const quad = new THREE.PlaneGeometry(1, 1);
    this.geometry.index = quad.index;
    this.geometry.setAttribute('position', quad.getAttribute('position'));
    this.geometry.setAttribute('uv', quad.getAttribute('uv'));
    this.geometry.setAttribute('iA', new THREE.InstancedBufferAttribute(this.a, 3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('iB', new THREE.InstancedBufferAttribute(this.b, 3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('iColor', new THREE.InstancedBufferAttribute(this.color, 4).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('iWidth', new THREE.InstancedBufferAttribute(this.width, 1).setUsage(THREE.DynamicDrawUsage));
    this.geometry.instanceCount = 0;

    const material = new THREE.ShaderMaterial({
      vertexShader: /* glsl */ `
        attribute vec3 iA;
        attribute vec3 iB;
        attribute vec4 iColor;
        attribute float iWidth;
        varying vec2 vUv;
        varying vec4 vColor;
        void main() {
          vec3 p0 = (modelViewMatrix * vec4(iA, 1.0)).xyz;
          vec3 p1 = (modelViewMatrix * vec4(iB, 1.0)).xyz;
          vec3 axis = p1 - p0;
          vec3 mid = p0 + axis * (position.x + 0.5);
          vec3 side = normalize(cross(axis, mid));
          gl_Position = projectionMatrix * vec4(mid + side * position.y * iWidth, 1.0);
          vUv = uv;
          vColor = iColor;
        }`,
      fragmentShader: /* glsl */ `
        varying vec2 vUv;
        varying vec4 vColor;
        void main() {
          float across = 1.0 - abs(vUv.y * 2.0 - 1.0);
          float along = smoothstep(0.0, 0.5, vUv.x) * (1.0 - smoothstep(0.94, 1.0, vUv.x));
          float a = across * across * along * vColor.a;
          gl_FragColor = vec4(vColor.rgb * a, 0.0);
        }`,
      transparent: true,
      depthWrite: false,
      premultipliedAlpha: true,
      blending: THREE.NormalBlending,
      toneMapped: false,
    });
    this.mesh = new THREE.Mesh(this.geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
  }

  add(from: THREE.Vector3, to: THREE.Vector3, lead: number): void {
    _a.subVectors(to, from);
    const dist = _a.length();
    if (dist < lead + 1.5 || this.count >= MAX_TRACERS) return;
    const i = this.count++;
    _a.divideScalar(dist);
    this.origin[i * 3] = from.x;
    this.origin[i * 3 + 1] = from.y;
    this.origin[i * 3 + 2] = from.z;
    this.dir[i * 3] = _a.x;
    this.dir[i * 3 + 1] = _a.y;
    this.dir[i * 3 + 2] = _a.z;
    this.dist[i] = dist;
    this.start[i] = lead;
    this.age[i] = 0;
  }

  update(dt: number, camera: THREE.Camera): void {
    let i = 0;
    while (i < this.count) {
      this.age[i] += dt;
      const head = Math.min(this.dist[i], this.start[i] + this.age[i] * TRACER_SPEED);
      const tail = Math.max(this.start[i], head - TRACER_LENGTH);
      if (tail >= this.dist[i] - 0.05) {
        const last = --this.count;
        if (i !== last) {
          for (let k = 0; k < 3; k++) {
            this.origin[i * 3 + k] = this.origin[last * 3 + k];
            this.dir[i * 3 + k] = this.dir[last * 3 + k];
          }
          this.dist[i] = this.dist[last];
          this.start[i] = this.start[last];
          this.age[i] = this.age[last];
        }
        continue;
      }
      const ox = this.origin[i * 3];
      const oy = this.origin[i * 3 + 1];
      const oz = this.origin[i * 3 + 2];
      const dx = this.dir[i * 3];
      const dy = this.dir[i * 3 + 1];
      const dz = this.dir[i * 3 + 2];
      this.a[i * 3] = ox + dx * tail;
      this.a[i * 3 + 1] = oy + dy * tail;
      this.a[i * 3 + 2] = oz + dz * tail;
      this.b[i * 3] = ox + dx * head;
      this.b[i * 3 + 1] = oy + dy * head;
      this.b[i * 3 + 2] = oz + dz * head;
      // Keep the streak at least a pixel wide however far away it is.
      const d = Math.hypot(ox + dx * head - camera.position.x, oy + dy * head - camera.position.y, oz + dz * head - camera.position.z);
      this.width[i] = Math.min(0.16, 0.016 + d * 0.0024);
      const flash = this.age[i] < 0.03 ? 1.6 : 1;
      this.color[i * 4] = 1 * flash;
      this.color[i * 4 + 1] = 0.86 * flash;
      this.color[i * 4 + 2] = 0.5 * flash;
      this.color[i * 4 + 3] = 0.85;
      i++;
    }
    this.geometry.instanceCount = this.count;
    const attrs = this.geometry.attributes;
    attrs.iA.needsUpdate = true;
    attrs.iB.needsUpdate = true;
    attrs.iColor.needsUpdate = true;
    attrs.iWidth.needsUpdate = true;
  }

  clear(): void {
    this.count = 0;
    this.geometry.instanceCount = 0;
  }
}

const DUST: Record<Material, [number, number, number]> = {
  sand: [0.8, 0.71, 0.54],
  plaster: [0.84, 0.79, 0.67],
  stone: [0.66, 0.62, 0.54],
  concrete: [0.62, 0.6, 0.56],
  crate: [0.52, 0.38, 0.22],
  door: [0.46, 0.33, 0.2],
  container: [0.4, 0.46, 0.56],
  car: [0.5, 0.26, 0.22],
  metal: [0.55, 0.55, 0.56],
};

export class Effects {
  readonly group = new THREE.Group();
  private readonly particles = new Particles();
  private readonly tracers = new Tracers();
  private readonly holes: THREE.InstancedMesh;
  private holeCount = 0;
  private holeNext = 0;
  private readonly muzzleLights: THREE.PointLight[] = [];
  private muzzleNext = 0;
  private readonly blastLight = new THREE.PointLight(0xffa040, 0, 90, 2);
  private readonly shock: THREE.Mesh;
  private shockT = -1;
  private readonly scorch: THREE.Mesh;
  private readonly bomb = buildC4Model();
  private readonly bombLight = new THREE.PointLight(0xff3010, 0, 7, 2);
  private readonly bombRing: THREE.Mesh;
  private bombPulse = 0;
  private blast = 0;

  constructor() {
    this.group.add(this.particles.mesh, this.tracers.mesh);

    this.holes = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: bulletHoleTexture(),
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4,
      }),
      MAX_HOLES,
    );
    this.holes.count = 0;
    this.holes.frustumCulled = false;
    this.holes.renderOrder = 2;
    this.group.add(this.holes);

    // A fixed set of lights that are always in the scene (switching lights on and off
    // would force every lit material to recompile its shader).
    for (let i = 0; i < 1; i++) {
      const l = new THREE.PointLight(0xffc070, 0, 16, 2);
      this.muzzleLights.push(l);
      this.group.add(l);
    }
    this.group.add(this.blastLight, this.bombLight);

    this.shock = new THREE.Mesh(
      new THREE.RingGeometry(0.82, 1, 56),
      new THREE.MeshBasicMaterial({ color: 0xffe2b0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }),
    );
    this.shock.rotation.x = -Math.PI / 2;
    this.shock.visible = false;
    this.group.add(this.shock);

    this.scorch = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 12),
      new THREE.MeshBasicMaterial({
        map: blobShadowTexture(),
        color: 0x000000,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -3,
      }),
    );
    this.scorch.rotation.x = -Math.PI / 2;
    this.scorch.visible = false;
    this.scorch.renderOrder = 1;
    this.group.add(this.scorch);

    this.bomb.group.visible = false;
    this.bomb.group.scale.setScalar(1.5);
    this.group.add(this.bomb.group);
    this.bombRing = new THREE.Mesh(
      new THREE.RingGeometry(0.34, 0.42, 32),
      new THREE.MeshBasicMaterial({ color: 0xffb040, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }),
    );
    this.bombRing.rotation.x = -Math.PI / 2;
    this.bombRing.visible = false;
    this.group.add(this.bombRing);
  }

  reset(): void {
    this.particles.clear();
    this.tracers.clear();
    this.holeCount = 0;
    this.holeNext = 0;
    this.holes.count = 0;
    this.shockT = -1;
    this.shock.visible = false;
    this.scorch.visible = false;
    this.bomb.group.visible = false;
    this.bombRing.visible = false;
    this.bombLight.intensity = 0;
    this.blast = 0;
    this.blastLight.intensity = 0;
    for (const l of this.muzzleLights) l.intensity = 0;
  }

  tracer(from: THREE.Vector3, to: THREE.Vector3, lead: number): void {
    this.tracers.add(from, to, lead);
  }

  muzzleFlash(at: THREE.Vector3, strength: number): void {
    const l = this.muzzleLights[this.muzzleNext++ % this.muzzleLights.length];
    l.position.copy(at);
    l.intensity = 55 * strength;
  }

  impact(x: number, y: number, z: number, nx: number, ny: number, nz: number, mat: Material): void {
    const c = DUST[mat];
    const p = this.particles;
    // Soft dust puff along the surface normal.
    for (let i = 0; i < 5; i++) {
      const sp = 0.8 + rnd() * 2.2;
      p.spawn(
        x + nx * 0.03,
        y + ny * 0.03,
        z + nz * 0.03,
        nx * sp + (rnd() - 0.5) * 1.2,
        ny * sp + (rnd() - 0.5) * 1.2 + 0.4,
        nz * sp + (rnd() - 0.5) * 1.2,
        0.4 + rnd() * 0.5,
        0.1,
        0.45 + rnd() * 0.3,
        c[0],
        c[1],
        c[2],
        0.5,
        0,
        0.5,
        2.6,
      );
    }
    if (mat === 'metal' || mat === 'container' || mat === 'car') {
      for (let i = 0; i < 7; i++) {
        const sp = 3 + rnd() * 6;
        p.spawn(x, y, z, nx * sp + (rnd() - 0.5) * 5, ny * sp + (rnd() - 0.5) * 5, nz * sp + (rnd() - 0.5) * 5, 0.12 + rnd() * 0.22, 0.05, 0.012, 1, 0.78, 0.38, 1, 1, 9.8, 0.6);
      }
      p.spawn(x + nx * 0.04, y + ny * 0.04, z + nz * 0.04, 0, 0, 0, 0.07, 0.3, 0.1, 1, 0.85, 0.55, 0.9, 1, 0, 0);
    } else if (mat === 'crate' || mat === 'door') {
      for (let i = 0; i < 5; i++) {
        const sp = 1.5 + rnd() * 3.5;
        p.spawn(x, y, z, nx * sp + (rnd() - 0.5) * 3, ny * sp + (rnd() - 0.5) * 3 + 1, nz * sp + (rnd() - 0.5) * 3, 0.35 + rnd() * 0.4, 0.05, 0.03, 0.45, 0.31, 0.17, 1, 0, 9.8, 0.4);
      }
    }

    // Bullet hole decal.
    _n.set(nx, ny, nz);
    _q.setFromUnitVectors(Z_AXIS, _n);
    _q.multiply(_q2.setFromAxisAngle(Z_AXIS, rnd() * Math.PI * 2));
    _s.setScalar(0.13 + rnd() * 0.08);
    _m.compose(_b.set(x + nx * 0.012, y + ny * 0.012, z + nz * 0.012), _q, _s);
    this.holes.setMatrixAt(this.holeNext, _m);
    this.holeNext = (this.holeNext + 1) % MAX_HOLES;
    this.holeCount = Math.min(MAX_HOLES, this.holeCount + 1);
    this.holes.count = this.holeCount;
    this.holes.instanceMatrix.needsUpdate = true;
  }

  /** Blood mist at a hit point; (dx, dy, dz) is the direction the bullet was travelling. */
  blood(x: number, y: number, z: number, dx: number, dy: number, dz: number): void {
    const p = this.particles;
    for (let i = 0; i < 7; i++) {
      const sp = 0.8 + rnd() * 2.6;
      p.spawn(x, y, z, dx * sp + (rnd() - 0.5) * 2.2, dy * sp + (rnd() - 0.5) * 2.2 + 0.6, dz * sp + (rnd() - 0.5) * 2.2, 0.3 + rnd() * 0.35, 0.06, 0.2 + rnd() * 0.14, 0.45, 0.03, 0.03, 0.8, 0, 6, 1.5);
    }
  }

  explosion(x: number, y: number, z: number): void {
    const p = this.particles;
    p.spawn(x, y + 1.2, z, 0, 0, 0, 0.2, 12, 24, 1, 0.9, 0.7, 0.9, 1, 0, 0);
    for (let i = 0; i < 70; i++) {
      const a = rnd() * Math.PI * 2;
      const up = rnd() * 0.95;
      const sp = 4 + rnd() * 13;
      const h = Math.sqrt(1 - up * up);
      const hot = rnd();
      p.spawn(x, y + 0.6, z, Math.cos(a) * h * sp, up * sp, Math.sin(a) * h * sp, 0.45 + rnd() * 0.7, 1.1, 3.2 + rnd() * 1.4, 1, 0.38 + hot * 0.45, 0.1 + hot * 0.3, 0.85, 0.85, -1.5, 2.3);
    }
    for (let i = 0; i < 55; i++) {
      const a = rnd() * Math.PI * 2;
      const up = rnd() * 0.8;
      const sp = 2 + rnd() * 7;
      const h = Math.sqrt(1 - up * up);
      const g = 0.1 + rnd() * 0.12;
      p.spawn(x, y + 0.8, z, Math.cos(a) * h * sp, up * sp + 1.5, Math.sin(a) * h * sp, 1.8 + rnd() * 2.2, 1.6, 5 + rnd() * 1.5, g, g, g, 0.6, 0, -1.1, 1.4);
    }
    for (let i = 0; i < 45; i++) {
      const a = rnd() * Math.PI * 2;
      const sp = 8 + rnd() * 9;
      p.spawn(x, y + 0.3, z, Math.cos(a) * sp, 0.4 + rnd() * 1.6, Math.sin(a) * sp, 1 + rnd() * 1.2, 1, 3.2, 0.72, 0.62, 0.46, 0.45, 0, 0.2, 1.9);
    }
    for (let i = 0; i < 30; i++) {
      const a = rnd() * Math.PI * 2;
      const sp = 5 + rnd() * 12;
      p.spawn(x, y + 0.4, z, Math.cos(a) * sp * 0.7, 5 + rnd() * 12, Math.sin(a) * sp * 0.7, 1 + rnd() * 1.3, 0.1, 0.06, 0.14, 0.11, 0.09, 1, 0, 12, 0.2);
    }
    this.blast = 1;
    this.blastLight.position.set(x, y + 2.2, z);
    this.shock.position.set(x, y + 0.06, z);
    this.shockT = 0;
    this.shock.visible = true;
    this.scorch.position.set(x, y + 0.02, z);
    this.scorch.visible = true;
  }

  beep(): void {
    this.bombPulse = 1;
  }

  /** Mirror the bomb's state into the world model. */
  updateBomb(game: Game, dt: number, time: number, showRing: boolean): void {
    const b = game.round.bomb;
    const onGround = b.state === 'dropped' || b.state === 'planted' || b.state === 'defused';
    this.bomb.group.visible = onGround;
    this.bombRing.visible = onGround && showRing;
    if (!onGround) {
      this.bombLight.intensity = 0;
      return;
    }
    this.bomb.group.position.set(b.pos.x, b.pos.y + 0.01, b.pos.z);
    this.bomb.group.rotation.y = b.state === 'planted' ? 0.4 : time * 0.6;
    this.bombPulse = Math.max(0, this.bombPulse - dt * 7);
    const led = this.bomb.led.material as THREE.MeshStandardMaterial;
    led.emissiveIntensity = b.state === 'defused' ? 0 : this.bombPulse * 6;
    this.bombLight.position.set(b.pos.x, b.pos.y + 0.35, b.pos.z);
    this.bombLight.intensity = b.state === 'defused' ? 0 : this.bombPulse * 16;
    if (showRing) {
      const s = 1 + 0.25 * Math.sin(time * 5);
      this.bombRing.position.set(b.pos.x, b.pos.y + 0.03, b.pos.z);
      this.bombRing.scale.set(s, s, 1);
    }
  }

  update(dt: number, camera: THREE.Camera): void {
    this.particles.update(dt);
    this.tracers.update(dt, camera);
    for (const l of this.muzzleLights) l.intensity = l.intensity < 0.05 ? 0 : l.intensity * Math.exp(-dt * 38);
    if (this.blast > 0) {
      this.blast = Math.max(0, this.blast - dt * 1.1);
      this.blastLight.intensity = 1400 * this.blast * this.blast;
    }
    if (this.shockT >= 0) {
      this.shockT += dt / 0.55;
      if (this.shockT >= 1) {
        this.shockT = -1;
        this.shock.visible = false;
      } else {
        const r = 1 + this.shockT * 13;
        this.shock.scale.set(r, r, 1);
        (this.shock.material as THREE.MeshBasicMaterial).opacity = 0.55 * (1 - this.shockT);
      }
    }
  }
}
