// 特效池：弹道曳光、命中火花 / 血雾、枪口火光。全部几何体程序化。

import * as THREE from 'three';
import type { V3 } from './types.ts';

interface Tracer {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
}

interface Puff {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  vel: THREE.Vector3;
}

export class Effects {
  private scene: THREE.Scene;
  private tracers: Tracer[] = [];
  private puffs: Puff[] = [];
  private flash: THREE.PointLight;
  private flashT = 0;
  private tracerMat = new THREE.MeshBasicMaterial({ color: 0xffd580, transparent: true });
  private sparkMat = new THREE.MeshBasicMaterial({ color: 0xffcc66, transparent: true });
  private bloodMat = new THREE.MeshBasicMaterial({ color: 0xa01818, transparent: true });

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.flash = new THREE.PointLight(0xffc060, 0, 9, 2);
    scene.add(this.flash);
  }

  tracer(from: V3, to: V3): void {
    let tr = this.tracers.find((t) => t.life <= 0);
    if (!tr) {
      if (this.tracers.length >= 32) return;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 1), this.tracerMat.clone());
      this.scene.add(mesh);
      tr = { mesh, life: 0, maxLife: 0.07 };
      this.tracers.push(tr);
    }
    const a = new THREE.Vector3(from.x, from.y, from.z);
    const b = new THREE.Vector3(to.x, to.y, to.z);
    const dir = b.clone().sub(a);
    const len = dir.length();
    if (len < 0.1) return;
    tr.mesh.position.copy(a.clone().add(b).multiplyScalar(0.5));
    tr.mesh.lookAt(b);
    tr.mesh.scale.set(1, 1, len);
    tr.mesh.visible = true;
    (tr.mesh.material as THREE.MeshBasicMaterial).opacity = 0.85;
    tr.life = tr.maxLife;
  }

  impact(pos: V3, blood: boolean): void {
    for (let i = 0; i < (blood ? 4 : 3); i++) {
      let pf = this.puffs.find((p) => p.life <= 0);
      if (!pf) {
        if (this.puffs.length >= 48) return;
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.07, 0.07, 0.07),
          (blood ? this.bloodMat : this.sparkMat).clone(),
        );
        this.scene.add(mesh);
        pf = { mesh, life: 0, maxLife: 0.35, vel: new THREE.Vector3() };
        this.puffs.push(pf);
      }
      pf.mesh.visible = true;
      pf.mesh.position.set(pos.x, pos.y, pos.z);
      pf.mesh.scale.setScalar(blood ? 1.6 : 1);
      (pf.mesh.material as THREE.MeshBasicMaterial).opacity = 1;
      pf.vel.set((Math.random() - 0.5) * 2.4, Math.random() * 2 + 0.5, (Math.random() - 0.5) * 2.4);
      pf.life = pf.maxLife;
    }
  }

  muzzle(pos: V3): void {
    this.flash.position.set(pos.x, pos.y, pos.z);
    this.flash.intensity = 14;
    this.flashT = 0.045;
  }

  explosionFx(pos: V3): void {
    this.flash.position.set(pos.x, pos.y + 1, pos.z);
    this.flash.intensity = 300;
    this.flash.distance = 60;
    this.flashT = 0.5;
    for (let i = 0; i < 20; i++) {
      this.impact(
        { x: pos.x + (Math.random() - 0.5) * 4, y: pos.y + Math.random() * 3, z: pos.z + (Math.random() - 0.5) * 4 },
        false,
      );
    }
  }

  update(dt: number): void {
    for (const tr of this.tracers) {
      if (tr.life > 0) {
        tr.life -= dt;
        (tr.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (tr.life / tr.maxLife) * 0.85);
        if (tr.life <= 0) tr.mesh.visible = false;
      }
    }
    for (const pf of this.puffs) {
      if (pf.life > 0) {
        pf.life -= dt;
        pf.vel.y -= 6 * dt;
        pf.mesh.position.addScaledVector(pf.vel, dt);
        (pf.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, pf.life / pf.maxLife);
        if (pf.life <= 0) pf.mesh.visible = false;
      }
    }
    if (this.flashT > 0) {
      this.flashT -= dt;
      if (this.flashT <= 0) {
        this.flash.intensity = 0;
        this.flash.distance = 9;
      } else {
        this.flash.intensity *= 0.75;
      }
    }
  }
}
