// 第一人称手持武器模型（挂在相机下），含走路摆动、后坐、换弹、开镜隐藏动画。

import * as THREE from 'three';

function box(w: number, h: number, d: number, color: number, x: number, y: number, z: number): THREE.Mesh {
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshLambertMaterial({ color }),
  );
  m.position.set(x, y, z);
  return m;
}

function buildWeapon(id: string): THREE.Group {
  const g = new THREE.Group();
  const dark = 0x26262b;
  const grip = 0x3a3a40;
  const wood = 0x77522e;
  const skin = 0xc99b72;

  if (id === 'knife') {
    g.add(box(0.03, 0.05, 0.14, 0x2e2e33, 0, 0, 0.02));
    const blade = box(0.015, 0.06, 0.34, 0xc9ced6, 0, 0.01, -0.22);
    g.add(blade);
    g.add(box(0.08, 0.08, 0.1, skin, 0, -0.03, 0.06)); // 手
    return g;
  }

  if (id === 'glock' || id === 'usp' || id === 'deagle') {
    const bodyColor = id === 'deagle' ? 0xb0b5bd : id === 'usp' ? 0x30343a : 0x232326;
    g.add(box(0.045, 0.07, 0.24, bodyColor, 0, 0.02, -0.06)); // 套筒
    g.add(box(0.04, 0.12, 0.06, grip, 0, -0.06, 0.06)); // 握把
    if (id === 'usp') g.add(box(0.035, 0.045, 0.12, 0x1c1c20, 0, 0.02, -0.24)); // 消音管
    g.add(box(0.07, 0.07, 0.08, skin, 0, -0.08, 0.07)); // 手
    return g;
  }

  // 步枪 / 狙击
  const isAK = id === 'ak47';
  const isAWP = id === 'awp';
  const bodyColor = isAWP ? 0x406344 : isAK ? wood : 0x2c2f33;
  const len = isAWP ? 0.95 : 0.72;
  g.add(box(0.055, 0.1, len * 0.55, bodyColor, 0, 0, -len * 0.1)); // 机匣
  g.add(box(0.03, 0.04, len * 0.55, dark, 0, 0.03, -len * 0.55)); // 枪管
  g.add(box(0.05, 0.09, 0.22, isAK ? wood : dark, 0, -0.02, 0.26)); // 枪托
  if (!isAWP) {
    const mag = box(0.045, 0.16, 0.08, isAK ? 0x5a4426 : 0x24262a, 0, -0.12, -0.05);
    mag.rotation.x = 0.3;
    g.add(mag);
  } else {
    const scope = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.24, 10),
      new THREE.MeshLambertMaterial({ color: 0x17171a }),
    );
    scope.rotation.x = Math.PI / 2;
    scope.position.set(0, 0.09, -0.08);
    g.add(scope);
    g.add(box(0.05, 0.14, 0.09, 0x24262a, 0, -0.11, 0.02)); // 弹匣
  }
  if (isAK) g.add(box(0.05, 0.06, 0.16, wood, 0, -0.045, -0.3)); // 护木
  g.add(box(0.07, 0.07, 0.09, skin, 0, -0.09, 0.12)); // 右手
  g.add(box(0.07, 0.07, 0.09, skin, 0, -0.05, -0.28)); // 左手
  return g;
}

export class ViewModel {
  root: THREE.Group;
  private current: THREE.Group | null = null;
  private currentId = '';
  private bobT = 0;
  private kick = 0;
  private reloadT = 0;
  private reloadDur = 0;
  private drawT = 0;
  private basePos = new THREE.Vector3(0.26, -0.24, -0.45);
  readonly muzzleWorld = new THREE.Vector3();
  private muzzleLocal = new THREE.Object3D();
  private camera: THREE.PerspectiveCamera;

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
    this.root = new THREE.Group();
    camera.add(this.root);
  }

  setWeapon(id: string): void {
    if (id === this.currentId) return;
    this.currentId = id;
    if (this.current) this.root.remove(this.current);
    this.current = buildWeapon(id);
    this.current.add(this.muzzleLocal);
    this.muzzleLocal.position.set(0, 0.02, id === 'awp' ? -0.95 : -0.6);
    this.root.add(this.current);
    this.drawT = 0.25;
  }

  onFire(): void {
    this.kick = Math.min(0.16, this.kick + 0.07);
  }

  onReload(dur: number): void {
    this.reloadT = dur;
    this.reloadDur = dur;
  }

  update(dt: number, speed: number, grounded: boolean, scoped: boolean): void {
    if (!this.current) return;
    this.bobT += dt * (3 + speed * 1.9);
    this.kick = Math.max(0, this.kick - dt * 0.55);
    if (this.reloadT > 0) this.reloadT -= dt;
    if (this.drawT > 0) this.drawT -= dt;

    const bobAmp = grounded ? Math.min(1, speed / 4.5) * 0.012 : 0.002;
    const bx = Math.sin(this.bobT) * bobAmp;
    const by = Math.abs(Math.cos(this.bobT)) * bobAmp * 0.8;
    let ry = 0;
    let rx = this.kick * 1.4;
    let pz = this.kick * 0.9;

    if (this.reloadT > 0) {
      const t = 1 - this.reloadT / this.reloadDur;
      const dip = Math.sin(Math.min(1, t * 1.15) * Math.PI);
      rx += dip * 0.7;
      ry += dip * 0.25;
    }
    if (this.drawT > 0) {
      const t = this.drawT / 0.25;
      rx += t * 0.8;
    }

    this.root.position.set(
      this.basePos.x + bx,
      this.basePos.y + by - (scoped ? 0.4 : 0),
      this.basePos.z + pz,
    );
    this.root.rotation.set(rx, ry, 0);
    this.root.visible = !scoped;

    // 枪口世界坐标（供曳光 / 火光）
    this.muzzleLocal.getWorldPosition(this.muzzleWorld);
  }
}
