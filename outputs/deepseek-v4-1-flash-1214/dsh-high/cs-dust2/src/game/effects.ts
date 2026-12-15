import * as THREE from 'three';

interface TracerFx {
  line: THREE.Line;
  mat: THREE.LineBasicMaterial;
  bornAt: number;
  until: number;
}

interface ImpactFx {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  bornAt: number;
  until: number;
  baseScale: number;
}

interface BoomFx {
  core: THREE.Mesh;
  coreMat: THREE.MeshBasicMaterial;
  shell: THREE.Mesh;
  shellMat: THREE.MeshBasicMaterial;
  light: THREE.PointLight;
  bornAt: number;
  until: number;
}

// ---------------------------------------------------------------------------
// Pooled-ish transient effects: bullet tracers, impact sparks, C4 fireball.
// ---------------------------------------------------------------------------
export class Effects {
  private scene: THREE.Scene;
  private tracers: TracerFx[] = [];
  private impacts: ImpactFx[] = [];
  private booms: BoomFx[] = [];

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  tracer(ax: number, ay: number, az: number, bx: number, by: number, bz: number, color: number, now: number, life = 0.085): void {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(ax, ay, az), new THREE.Vector3(bx, by, bz),
    ]);
    const mat = new THREE.LineBasicMaterial({
      color, transparent: true, opacity: 0.92, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const line = new THREE.Line(geo, mat);
    line.frustumCulled = false;
    this.scene.add(line);
    this.tracers.push({ line, mat, bornAt: now, until: now + life });
  }

  impact(x: number, y: number, z: number, now: number, color = 0xffc56a, scale = 0.11, life = 0.2): void {
    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), mat);
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(scale);
    mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    this.scene.add(mesh);
    this.impacts.push({ mesh, mat, bornAt: now, until: now + life, baseScale: scale });
    // quick secondary spark
    if (Math.random() < 0.7) {
      const mat2 = mat.clone();
      const mesh2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), mat2);
      mesh2.position.set(x + (Math.random() - 0.5) * 0.15, y + Math.random() * 0.12, z + (Math.random() - 0.5) * 0.15);
      mesh2.scale.setScalar(scale * 0.55);
      this.scene.add(mesh2);
      this.impacts.push({ mesh: mesh2, mat: mat2, bornAt: now + 0.03, until: now + life + 0.1, baseScale: scale * 0.55 });
    }
  }

  explosion(x: number, y: number, z: number, now: number): void {
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xfff0c0, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const core = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), coreMat);
    core.position.set(x, y + 1.0, z);

    const shellMat = new THREE.MeshBasicMaterial({
      color: 0xff7a2a, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), shellMat);
    shell.position.set(x, y + 1.2, z);

    const light = new THREE.PointLight(0xffa24a, 650, 46, 2);
    light.position.set(x, y + 2.0, z);

    this.scene.add(core, shell, light);
    this.booms.push({ core, coreMat, shell, shellMat, light, bornAt: now, until: now + 1.1 });
  }

  update(now: number): void {
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const t = this.tracers[i];
      const k = (now - t.bornAt) / (t.until - t.bornAt);
      if (k >= 1) {
        this.scene.remove(t.line);
        t.line.geometry.dispose();
        t.mat.dispose();
        this.tracers.splice(i, 1);
      } else {
        t.mat.opacity = Math.max(0, 0.92 * (1 - k) * (1 - k));
      }
    }
    for (let i = this.impacts.length - 1; i >= 0; i--) {
      const f = this.impacts[i];
      const k = (now - f.bornAt) / (f.until - f.bornAt);
      if (k >= 1) {
        this.scene.remove(f.mesh);
        f.mesh.geometry.dispose();
        f.mat.dispose();
        this.impacts.splice(i, 1);
      } else if (k >= 0) {
        const s = f.baseScale * (0.6 + k * 1.8);
        f.mesh.scale.setScalar(s);
        f.mat.opacity = Math.max(0, 0.95 * (1 - k));
      }
    }
    for (let i = this.booms.length - 1; i >= 0; i--) {
      const b = this.booms[i];
      const k = (now - b.bornAt) / (b.until - b.bornAt);
      if (k >= 1) {
        this.scene.remove(b.core, b.shell, b.light);
        b.core.geometry.dispose();
        b.shell.geometry.dispose();
        b.coreMat.dispose();
        b.shellMat.dispose();
        this.booms.splice(i, 1);
      } else {
        const e = 1 - Math.pow(1 - k, 3);
        b.core.scale.setScalar(0.7 + e * 4.2);
        b.shell.scale.setScalar(0.9 + e * 8.5);
        b.coreMat.opacity = Math.max(0, 1 - k * 1.8);
        b.shellMat.opacity = Math.max(0, 0.8 * (1 - k) * (1 - k));
        b.light.intensity = Math.max(0, 650 * (1 - k) * (1 - k));
        b.shell.position.y = 1.2 + e * 3.2;
      }
    }
  }

  clear(): void {
    for (const t of this.tracers) {
      this.scene.remove(t.line);
      t.line.geometry.dispose();
      t.mat.dispose();
    }
    this.tracers = [];
    for (const f of this.impacts) {
      this.scene.remove(f.mesh);
      f.mesh.geometry.dispose();
      f.mat.dispose();
    }
    this.impacts = [];
    for (const b of this.booms) {
      this.scene.remove(b.core, b.shell, b.light);
      b.core.geometry.dispose();
      b.shell.geometry.dispose();
      b.coreMat.dispose();
      b.shellMat.dispose();
    }
    this.booms = [];
  }
}
