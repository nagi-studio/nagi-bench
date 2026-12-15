import * as THREE from 'three';
import { createBulletHoleTexture, createGlowTexture, createMuzzleFlashTexture } from './textures';

interface TracerEntry {
  line: THREE.Line;
  mat: THREE.LineBasicMaterial;
  life: number;
  maxLife: number;
  active: boolean;
}

interface PuffEntry {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  life: number;
  maxLife: number;
  active: boolean;
  grow: number;
  baseOpacity: number;
}

interface DecalEntry {
  mesh: THREE.Mesh;
  active: boolean;
  born: number;
}

interface FlashEntry {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  life: number;
  active: boolean;
}

const FLESH_COLOR = new THREE.Color(0xb33226);
const DUST_COLOR = new THREE.Color(0xcfb489);
const DUST_COLOR_DARK = new THREE.Color(0x9b8667);

export class Effects {
  private readonly scene: THREE.Scene;
  private tracers: TracerEntry[] = [];
  private puffs: PuffEntry[] = [];
  private decals: DecalEntry[] = [];
  private flashes: FlashEntry[] = [];
  private decalCursor = 0;
  private decalTex: THREE.CanvasTexture;
  private dustTex: THREE.CanvasTexture;
  private flashTex: THREE.CanvasTexture;
  private dustMatBase: THREE.SpriteMaterial;

  // Explosion assets
  private explosionGroup = new THREE.Group();
  private explosionSphere: THREE.Mesh;
  private explosionSphereMat: THREE.MeshBasicMaterial;
  private explosionLight: THREE.PointLight;
  private explosionPoints: THREE.Points;
  private explosionPointsMat: THREE.PointsMaterial;
  private explosionVelocities: Float32Array;
  private explosionAge = -1;
  private explosionPos = new THREE.Vector3();
  private explosionCoreSprite: THREE.Sprite;
  private explosionCoreMat: THREE.SpriteMaterial;
  private explosionGlow2: THREE.Sprite;
  private explosionGlow2Mat: THREE.SpriteMaterial;
  private readonly explosionParticleCount = 110;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.decalTex = createBulletHoleTexture();
    this.dustTex = createGlowTexture('rgba(255,255,255,0.95)', 'rgba(255,255,255,0.45)');
    this.flashTex = createMuzzleFlashTexture();
    this.dustMatBase = new THREE.SpriteMaterial({ map: this.dustTex, transparent: true, depthWrite: false, opacity: 0.8 });

    // Tracer pool
    for (let i = 0; i < 28; i++) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      const mat = new THREE.LineBasicMaterial({
        color: 0xffe1a1,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      const line = new THREE.Line(geo, mat);
      line.visible = false;
      line.frustumCulled = false;
      scene.add(line);
      this.tracers.push({ line, mat, life: 0, maxLife: 0.075, active: false });
    }

    // Puff pool
    for (let i = 0; i < 26; i++) {
      const mat = new THREE.SpriteMaterial({ map: this.dustTex, transparent: true, depthWrite: false, opacity: 0.8 });
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      scene.add(sprite);
      this.puffs.push({ sprite, mat, life: 0, maxLife: 0.3, active: false, grow: 1.6, baseOpacity: 0.8 });
    }

    // Bullet-hole decal pool
    const decalGeo = new THREE.PlaneGeometry(0.17, 0.17);
    for (let i = 0; i < 46; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: this.decalTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.9,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
      });
      const mesh = new THREE.Mesh(decalGeo, mat);
      mesh.visible = false;
      mesh.renderOrder = 3;
      scene.add(mesh);
      this.decals.push({ mesh, active: false, born: 0 });
    }

    // World muzzle flash sprites
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.flashTex,
        color: 0xffffff,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      scene.add(sprite);
      this.flashes.push({ sprite, mat, life: 0, active: false });
    }

    // --- Explosion rig --------------------------------------------------------
    this.explosionGroup.visible = false;
    this.scene.add(this.explosionGroup);

    this.explosionSphereMat = new THREE.MeshBasicMaterial({
      color: 0xffb046,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    });
    this.explosionSphere = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), this.explosionSphereMat);
    this.explosionGroup.add(this.explosionSphere);

    this.explosionLight = new THREE.PointLight(0xffa64a, 0, 55, 2);
    this.explosionGroup.add(this.explosionLight);

    this.explosionCoreMat = new THREE.SpriteMaterial({
      map: this.dustTex,
      color: 0xfff0c9,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.explosionCoreSprite = new THREE.Sprite(this.explosionCoreMat);
    this.explosionCoreSprite.scale.set(9, 9, 1);
    this.explosionGroup.add(this.explosionCoreSprite);

    this.explosionGlow2Mat = new THREE.SpriteMaterial({
      map: this.dustTex,
      color: 0xff7b2e,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.explosionGlow2 = new THREE.Sprite(this.explosionGlow2Mat);
    this.explosionGlow2.scale.set(18, 18, 1);
    this.explosionGroup.add(this.explosionGlow2);

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.explosionParticleCount * 3), 3));
    this.explosionVelocities = new Float32Array(this.explosionParticleCount * 3);
    this.explosionPointsMat = new THREE.PointsMaterial({
      map: this.dustTex,
      color: 0xffb15c,
      size: 0.55,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
      toneMapped: false,
    });
    this.explosionPoints = new THREE.Points(pGeo, this.explosionPointsMat);
    this.explosionPoints.frustumCulled = false;
    this.explosionGroup.add(this.explosionPoints);
  }

  spawnTracer(from: THREE.Vector3, to: THREE.Vector3): void {
    let entry = this.tracers.find((t) => !t.active);
    if (!entry) {
      entry = this.tracers.reduce((a, b) => (a.life < b.life ? a : b));
    }
    const pos = entry.line.geometry.getAttribute('position') as THREE.BufferAttribute;
    pos.setXYZ(0, from.x, from.y, from.z);
    pos.setXYZ(1, to.x, to.y, to.z);
    pos.needsUpdate = true;
    entry.line.visible = true;
    entry.mat.opacity = 0.9;
    entry.life = 0.075;
    entry.maxLife = 0.075;
    entry.active = true;
  }

  spawnMuzzleFlash(pos: THREE.Vector3, scale = 0.55): void {
    let entry = this.flashes.find((f) => !f.active) ?? this.flashes[0];
    entry.sprite.position.copy(pos);
    const s = scale * (0.85 + Math.random() * 0.3);
    entry.sprite.scale.set(s, s, 1);
    entry.mat.rotation = Math.random() * Math.PI * 2;
    entry.mat.opacity = 1;
    entry.sprite.visible = true;
    entry.life = 0.055;
    entry.active = true;
  }

  spawnImpact(x: number, y: number, z: number, nx: number, ny: number, nz: number, kind: 'world' | 'flesh' | 'none' = 'world'): void {
    const point = new THREE.Vector3(x, y, z);
    const normal = new THREE.Vector3(nx, ny, nz);
    if (kind === 'none') return;
    // Dust / flesh puff
    const ghost = this.puffs.find((p) => !p.active);
    if (ghost) {
      ghost.sprite.position.copy(point).addScaledVector(normal, 0.06);
      ghost.mat.color.copy(kind === 'flesh' ? FLESH_COLOR : DUST_COLOR);
      ghost.mat.opacity = kind === 'flesh' ? 0.85 : 0.72;
      ghost.baseOpacity = ghost.mat.opacity;
      ghost.sprite.scale.set(0.16, 0.16, 1);
      ghost.life = 0.3;
      ghost.maxLife = 0.3;
      ghost.grow = kind === 'flesh' ? 1.5 : 2.4;
      ghost.sprite.visible = true;
      ghost.active = true;
    }
    if (kind === 'world' && ny < 0.8) {
      // Bullet hole on vertical-ish surfaces
      const decal = this.decals[this.decalCursor % this.decals.length];
      this.decalCursor++;
      decal.mesh.position.copy(point).addScaledVector(normal, 0.012);
      decal.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      const s = 0.8 + Math.random() * 0.45;
      decal.mesh.scale.set(s, s, s);
      (decal.mesh.material as THREE.MeshBasicMaterial).opacity = 0.9;
      decal.mesh.rotateZ(Math.random() * Math.PI * 2);
      decal.mesh.visible = true;
      decal.active = true;
    } else if (kind === 'world' && ny >= 0.8) {
      const decal = this.decals[this.decalCursor % this.decals.length];
      this.decalCursor++;
      decal.mesh.position.copy(point).addScaledVector(normal, 0.012);
      decal.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      const s = 0.95 + Math.random() * 0.45;
      decal.mesh.scale.set(s, s, s);
      decal.mesh.rotateZ(Math.random() * Math.PI * 2);
      decal.mesh.visible = true;
      decal.active = true;
    }
  }

  spawnExplosion(x: number, y: number, z: number): void {
    this.explosionPos.set(x, y, z);
    this.explosionAge = 0;
    this.explosionGroup.visible = true;
    this.explosionGroup.position.set(x, y, z);
    this.explosionSphere.position.set(0, 0.6, 0);
    this.explosionSphere.scale.setScalar(0.5);
    this.explosionSphereMat.opacity = 0.95;
    this.explosionLight.position.set(0, 2.2, 0);
    this.explosionLight.intensity = 380;
    this.explosionCoreSprite.position.set(0, 1.3, 0);
    this.explosionGlow2.position.set(0, 1.8, 0);
    this.explosionCoreMat.opacity = 1;
    this.explosionGlow2Mat.opacity = 0.8;
    this.explosionPointsMat.opacity = 1;
    const pos = this.explosionPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < this.explosionParticleCount; i++) {
      pos.setXYZ(i, 0, 0.6 + Math.random() * 0.6, 0);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.55;
      const speed = 4 + Math.random() * 13;
      this.explosionVelocities[i * 3] = Math.cos(theta) * Math.sin(phi) * speed;
      this.explosionVelocities[i * 3 + 1] = Math.cos(phi) * speed * 0.8 + 2.5;
      this.explosionVelocities[i * 3 + 2] = Math.sin(theta) * Math.sin(phi) * speed;
    }
    pos.needsUpdate = true;
  }

  clearTransient(): void {
    for (const t of this.tracers) {
      t.active = false;
      t.line.visible = false;
    }
    for (const p of this.puffs) {
      p.active = false;
      p.sprite.visible = false;
    }
    for (const d of this.decals) {
      d.active = false;
      d.mesh.visible = false;
    }
    for (const f of this.flashes) {
      f.active = false;
      f.sprite.visible = false;
    }
    this.explosionAge = -1;
    this.explosionGroup.visible = false;
    this.explosionLight.intensity = 0;
  }

  update(dt: number): void {
    for (const t of this.tracers) {
      if (!t.active) continue;
      t.life -= dt;
      if (t.life <= 0) {
        t.active = false;
        t.line.visible = false;
      } else {
        t.mat.opacity = Math.max(0, t.life / t.maxLife) * 0.9;
      }
    }
    for (const p of this.puffs) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        p.sprite.visible = false;
      } else {
        const k = 1 - p.life / p.maxLife;
        const sc = 0.16 + k * p.grow;
        p.sprite.scale.set(sc, sc, 1);
        p.mat.opacity = p.baseOpacity * (1 - k) * (1 - k);
      }
    }
    for (const f of this.flashes) {
      if (!f.active) continue;
      f.life -= dt;
      if (f.life <= 0) {
        f.active = false;
        f.sprite.visible = false;
      } else {
        f.mat.opacity = Math.min(1, f.life / 0.03);
      }
    }
    if (this.explosionAge >= 0) {
      this.explosionAge += dt;
      const t = this.explosionAge;
      // Fireball sphere expands quickly then fades
      const sphereK = Math.min(1, t / 0.55);
      this.explosionSphere.scale.setScalar(0.5 + sphereK * 6.0);
      this.explosionSphereMat.opacity = Math.max(0, 0.95 * (1 - sphereK) * (1 - sphereK));
      this.explosionLight.intensity = Math.max(0, 380 * (1 - Math.min(1, t / 0.75)) ** 2);
      const coreScale = 6 + Math.min(1, t / 0.35) * 16;
      this.explosionCoreSprite.scale.set(coreScale, coreScale, 1);
      this.explosionCoreMat.opacity = Math.max(0, 1 - t / 0.45);
      const glowScale = 12 + Math.min(1, t / 0.9) * 26;
      this.explosionGlow2.scale.set(glowScale, glowScale, 1);
      this.explosionGlow2Mat.opacity = Math.max(0, 0.8 * (1 - t / 1.15));
      // Particles
      const pos = this.explosionPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
      const drag = Math.exp(-1.8 * dt);
      for (let i = 0; i < this.explosionParticleCount; i++) {
        const ix = i * 3;
        this.explosionVelocities[ix] *= drag;
        this.explosionVelocities[ix + 1] = this.explosionVelocities[ix + 1] * drag - 9.0 * dt;
        this.explosionVelocities[ix + 2] *= drag;
        pos.setXYZ(
          i,
          pos.getX(i) + this.explosionVelocities[ix] * dt,
          Math.max(0.05, pos.getY(i) + this.explosionVelocities[ix + 1] * dt),
          pos.getZ(i) + this.explosionVelocities[ix + 2] * dt,
        );
      }
      pos.needsUpdate = true;
      this.explosionPointsMat.opacity = Math.max(0, 1 - t / 1.25);
      this.explosionPointsMat.size = 0.55 * (1 + t * 0.6);
      if (t > 1.5) {
        this.explosionAge = -1;
        this.explosionGroup.visible = false;
        this.explosionLight.intensity = 0;
      }
    }
    // Keep dust material reference used for variant tint if needed
    void this.dustMatBase;
    void this.explosionPos;
    void DUST_COLOR_DARK;
  }
}
