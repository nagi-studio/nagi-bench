// 程序化类人角色：独立的头 / 躯干 / 双臂 / 双腿，CT 蓝色作战服、T 沙漠便装。
// 第三人称模型，含行走摆动、持枪姿态、死亡倒地动画。

import * as THREE from 'three';
import type { Team } from './types.ts';

export interface CharacterRig {
  group: THREE.Group;
  torso: THREE.Mesh;
  head: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  gun: THREE.Group;
  muzzle: THREE.Object3D;
  bombProp: THREE.Mesh;
  setWeapon(id: string): void;
  animate(dt: number, speed: number, alive: boolean, pitch: number): void;
  die(): void;
  reset(): void;
}

const SKIN = 0xc99b72;

function box(
  w: number, h: number, d: number,
  color: number,
  cx: number, cy: number, cz: number,
): THREE.Mesh {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshLambertMaterial({ color });
  const m = new THREE.Mesh(geo, mat);
  m.position.set(cx, cy, cz);
  m.castShadow = true;
  return m;
}

interface Palette {
  torso: number;
  sleeves: number;
  pants: number;
  boots: number;
  headgear: number;
  vest: number;
}

const PALETTES: Record<Team, Palette> = {
  CT: {
    torso: 0x33517a, sleeves: 0x2b4568, pants: 0x3a4a63,
    boots: 0x22262e, headgear: 0x27394f, vest: 0x22354e,
  },
  T: {
    torso: 0x9a7d55, sleeves: 0x8a6f4a, pants: 0x6e5c42,
    boots: 0x4a3d2c, headgear: 0x7a4030, vest: 0x5d4c36,
  },
};

function buildGunMesh(id: string): { gun: THREE.Group; muzzle: THREE.Object3D } {

  const gun = new THREE.Group();
  const dark = 0x2a2a2e;
  const wood = 0x6e4f2f;
  let len = 0.62;
  if (id === 'awp') len = 0.85;
  if (id === 'glock' || id === 'usp' || id === 'deagle') len = 0.26;
  if (id === 'knife') {
    const blade = box(0.02, 0.05, 0.3, 0xb8bcc4, 0, 0, -0.2);
    const grip = box(0.03, 0.06, 0.12, 0x333336, 0, 0, 0.02);
    gun.add(blade, grip);
    const muzzle = new THREE.Object3D();
    muzzle.position.set(0, 0, -0.35);
    gun.add(muzzle);
    return { gun, muzzle };
  }
  const bodyColor = id === 'awp' ? 0x3d5c3a : id === 'ak47' ? wood : id === 'deagle' ? 0x9ea3ab : dark;
  const body = box(0.05, 0.09, len * 0.62, bodyColor, 0, 0, -len * 0.18);
  const barrel = box(0.025, 0.035, len * 0.5, dark, 0, 0.02, -len * 0.62);
  gun.add(body, barrel);
  if (id === 'ak47' || id === 'm4a4' || id === 'awp') {
    const mag = box(0.04, 0.14, 0.07, id === 'ak47' ? 0x54402a : dark, 0, -0.1, -0.08);
    mag.rotation.x = 0.25;
    const stock = box(0.045, 0.08, 0.2, id === 'ak47' ? wood : dark, 0, -0.01, 0.22);
    gun.add(mag, stock);
  }
  if (id === 'awp') {
    const scope = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.2, 8),
      new THREE.MeshLambertMaterial({ color: 0x1c1c20 }),
    );
    scope.rotation.x = Math.PI / 2;
    scope.position.set(0, 0.07, -0.1);
    gun.add(scope);
  }
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.02, -len * 0.9);
  gun.add(muzzle);
  return { gun, muzzle };
}

/** 掉落武器道具（世界中的拾取物） */
export function createWeaponProp(id: string): THREE.Group {
  return buildGunMesh(id).gun;
}

export function createCharacterRig(team: Team, name: string): CharacterRig {
  const pal = PALETTES[team];
  const group = new THREE.Group();
  group.name = name;

  // 髋部
  const hips = box(0.36, 0.2, 0.26, pal.pants, 0, 0.86, 0);
  group.add(hips);

  // 躯干（含战术背心）
  const torso = box(0.46, 0.52, 0.28, pal.torso, 0, 1.3, 0);
  const vest = box(0.5, 0.34, 0.32, pal.vest, 0, 1.32, 0);
  group.add(torso, vest);

  // 头（CT 头盔 / T 头巾）
  const head = new THREE.Group();
  head.position.set(0, 1.66, 0);
  const face = box(0.26, 0.26, 0.26, SKIN, 0, 0, 0);
  head.add(face);
  if (team === 'CT') {
    const helmet = box(0.3, 0.14, 0.3, pal.headgear, 0, 0.1, 0);
    const visor = box(0.24, 0.06, 0.02, 0x101820, 0, 0.02, -0.14);
    head.add(helmet, visor);
  } else {
    const wrap = box(0.29, 0.12, 0.29, pal.headgear, 0, 0.1, 0);
    const mask = box(0.27, 0.1, 0.02, pal.headgear, 0, -0.06, -0.14);
    head.add(wrap, mask);
  }
  group.add(head);

  // 手臂：肩部为枢轴，持枪前伸姿态
  const makeArm = (side: 1 | -1): THREE.Group => {
    const arm = new THREE.Group();
    arm.position.set(side * 0.3, 1.48, 0);
    const upper = box(0.13, 0.32, 0.15, pal.sleeves, 0, -0.14, 0);
    const fore = box(0.11, 0.3, 0.13, pal.sleeves, 0, -0.42, -0.02);
    const hand = box(0.09, 0.09, 0.09, SKIN, 0, -0.58, -0.04);
    arm.add(upper, fore, hand);
    // 前伸持枪
    arm.rotation.x = -1.15;
    arm.rotation.z = side * -0.18;
    return arm;
  };
  const armL = makeArm(-1);
  const armR = makeArm(1);
  // 左臂更前伸（扶前握把）
  armL.rotation.x = -1.3;
  armL.position.z = -0.04;
  group.add(armL, armR);

  // 腿：髋部为枢轴
  const makeLeg = (side: 1 | -1): THREE.Group => {
    const leg = new THREE.Group();
    leg.position.set(side * 0.13, 0.78, 0);
    const thigh = box(0.17, 0.4, 0.19, pal.pants, 0, -0.2, 0);
    const shin = box(0.14, 0.38, 0.16, pal.pants, 0, -0.58, 0);
    const boot = box(0.15, 0.1, 0.24, pal.boots, 0, -0.75, -0.03);
    leg.add(thigh, shin, boot);
    return leg;
  };
  const legL = makeLeg(-1);
  const legR = makeLeg(1);
  group.add(legL, legR);

  // 武器（挂在躯干前方，随朝向）
  let weaponId = '';
  let gunBundle = buildGunMesh('ak47');
  gunBundle.gun.position.set(0.14, 1.28, -0.42);
  group.add(gunBundle.gun);
  weaponId = 'ak47';

  // C4 背负道具（默认隐藏）
  const bombProp = box(0.24, 0.1, 0.18, 0x27402a, 0, 1.36, 0.22);
  const led = box(0.04, 0.03, 0.03, 0xff2020, 0.06, 1.42, 0.22);
  bombProp.add(led);
  bombProp.visible = false;
  group.add(bombProp);

  let walkPhase = 0;
  let deadT = -1;
  let bobT = 0;

  const rig: CharacterRig = {
    group,
    torso,
    head,
    armL,
    armR,
    legL,
    legR,
    get gun() { return gunBundle.gun; },
    get muzzle() { return gunBundle.muzzle; },
    bombProp,
    setWeapon(id: string) {
      if (id === weaponId) return;
      weaponId = id;
      group.remove(gunBundle.gun);
      gunBundle = buildGunMesh(id);
      gunBundle.gun.position.set(0.14, 1.28, -0.42);
      group.add(gunBundle.gun);
    },
    animate(dt: number, speed: number, alive: boolean, pitch: number) {
      if (!alive) {
        if (deadT >= 0 && deadT < 0.5) {
          deadT += dt;
          const t = Math.min(1, deadT / 0.45);
          group.rotation.z = t * (Math.PI / 2) * 0.96;
          group.position.y = -t * 0.55;
        }
        return;
      }
      // 行走摆动
      const sf = Math.min(1, speed / 4.5);
      walkPhase += dt * (4 + speed * 2.2);
      const swing = Math.sin(walkPhase) * 0.55 * sf;
      legL.rotation.x = swing;
      legR.rotation.x = -swing;
      bobT += dt * (2 + speed * 2);
      torso.position.y = 1.3 + Math.abs(Math.sin(bobT)) * 0.015 * sf;
      // 持枪俯仰（跟随视线）
      const armPitch = -1.15 + pitch * 0.55;
      armL.rotation.x = armPitch - 0.15;
      armR.rotation.x = armPitch;
      gunBundle.gun.rotation.x = pitch * 0.8;
      head.rotation.x = pitch * 0.45;
    },
    die() {
      deadT = 0;
    },
    reset() {
      deadT = -1;
      group.rotation.set(0, 0, 0);
      legL.rotation.x = 0;
      legR.rotation.x = 0;
      bombProp.visible = false;
    },
  };
  return rig;
}
