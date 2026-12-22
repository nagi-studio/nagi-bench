import * as THREE from "three";
import { boxMesh, voxelMat, makeWoodTexture, makeSpaceMapTexture, makeLabelTexture, canvasTexture } from "../materials";
import { makeLocator } from "../props";
import { T } from "../timeline";
import type { LightRig } from "../lighting";

export interface OfficeSet {
  group: THREE.Group;
  lights(l: LightRig, t: number): void;
  update(t: number, l: LightRig): void;
}

export function createOfficeSet(): OfficeSet {
  const group = new THREE.Group();
  const wallMat = voxelMat(0x334138, { roughness: 0.92 });
  const dadoMat = voxelMat(0x4a3524, { roughness: 0.8 });
  const woodMat = new THREE.MeshStandardMaterial({ map: makeWoodTexture("#452b1b", "#2a190f", 6), roughness: 0.65 });
  const floorMat = new THREE.MeshStandardMaterial({ map: makeWoodTexture("#38261b", "#22150d", 9, [3, 3]), roughness: 0.85 });
  const brass = voxelMat(0xc8a44e, { metalness: 0.7, roughness: 0.35 });

  group.add(boxMesh(9, 0.2, 8, floorMat, 0, -0.1, 0));
  group.add(boxMesh(9, 0.2, 8, voxelMat(0x2b342e), 0, 3.9, 0));
  group.add(boxMesh(9, 4, 0.3, wallMat, 0, 2, -3.2));
  group.add(boxMesh(9, 1.2, 0.06, dadoMat, 0, 0.6, -3.03));
  group.add(boxMesh(0.3, 4, 8, wallMat, -4.4, 2, 0));
  group.add(boxMesh(0.3, 4, 8, wallMat, 4.4, 2, 0));
  group.add(boxMesh(9, 4, 0.3, wallMat, 0, 2, 3.8));

  // venetian-blind frosted window on right wall (cool light bars)
  const blindTex = canvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = "#2a3c52";
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 10) {
      ctx.fillStyle = "#6d8fb5";
      ctx.fillRect(0, y, w, 4);
      ctx.fillStyle = "#1c2733";
      ctx.fillRect(0, y + 4, w, 6);
    }
  });
  group.add(boxMesh(0.06, 2.2, 2.6, new THREE.MeshStandardMaterial({ map: blindTex, emissive: 0x3b5b80, emissiveIntensity: 0.45 }), 4.22, 2.15, -0.8));

  // large tactical space map on back wall
  const mapTex = makeSpaceMapTexture();
  group.add(boxMesh(3.5, 2.4, 0.08, dadoMat, 0.2, 2.2, -2.98));
  group.add(boxMesh(3.3, 2.2, 0.04, new THREE.MeshStandardMaterial({ map: mapTex, emissive: 0xffffff, emissiveMap: mapTex, emissiveIntensity: 0.22, roughness: 0.8 }), 0.2, 2.2, -2.92));

  // red flag on pole with yellow star texture
  const flagTex = canvasTexture(128, 86, (ctx) => {
    ctx.fillStyle = "#b92320";
    ctx.fillRect(0, 0, 128, 86);
    ctx.fillStyle = "#f4cf42";
    ctx.fillRect(18, 16, 12, 12);
    ctx.fillRect(36, 10, 5, 5);
    ctx.fillRect(42, 20, 5, 5);
    ctx.fillRect(42, 32, 5, 5);
    ctx.fillRect(36, 40, 5, 5);
  });
  group.add(boxMesh(0.07, 3.2, 0.07, brass, 3.35, 1.6, -2.55));
  group.add(boxMesh(1.3, 0.88, 0.04, new THREE.MeshStandardMaterial({ map: flagTex, roughness: 0.85 }), 3.95, 2.7, -2.53));

  // heavy desk at (0, 0, -1.3)
  group.add(boxMesh(2.5, 0.1, 1.1, woodMat, 0, 0.86, -1.3));
  group.add(boxMesh(0.7, 0.8, 1.0, woodMat, -0.82, 0.4, -1.3));
  group.add(boxMesh(0.7, 0.8, 1.0, woodMat, 0.82, 0.4, -1.3));

  // green banker's lamp on desk
  group.add(boxMesh(0.22, 0.04, 0.16, brass, 0.88, 0.93, -1.42));
  group.add(boxMesh(0.03, 0.3, 0.03, brass, 0.88, 1.08, -1.42));
  const greenShade = new THREE.MeshStandardMaterial({ color: 0x1e7a4b, emissive: 0x1b8f52, emissiveIntensity: 0.65, roughness: 0.25 });
  group.add(boxMesh(0.3, 0.1, 0.2, greenShade, 0.88, 1.23, -1.38));

  // manila document folder with red stamp & red phone
  const folderTex = makeLabelTexture("增援未来 · 特遣队任命", "#d6c49a", "#b52720", 256, 64);
  const folder = boxMesh(0.34, 0.025, 0.24, new THREE.MeshStandardMaterial({ map: folderTex, roughness: 0.9 }), 0.12, 0.92, -1.05);
  folder.rotation.y = 0.12;
  group.add(folder);
  group.add(boxMesh(0.22, 0.1, 0.18, voxelMat(0xa8221e), 0.86, 0.96, -1.46));
  group.add(boxMesh(0.24, 0.06, 0.07, voxelMat(0x8f1c18), 0.86, 1.05, -1.5));

  // chair behind desk
  group.add(boxMesh(0.62, 0.1, 0.6, woodMat, 0, 0.48, -2.05));
  group.add(boxMesh(0.62, 0.85, 0.08, woodMat, 0, 0.92, -2.32));

  function lights(l: LightRig, _t: number): void {
    l.reset();
    l.setShadowBox(5);
    l.hemi.color.setHex(0x8fa8b8);
    l.hemi.groundColor.setHex(0x232a24);
    l.hemi.intensity = 0.62;
    l.dirA.color.setHex(0xffe8cc);
    l.dirA.intensity = 1.35;
    l.dirAAt([-2.5, 4.2, 4.5], [-0.6, 1.3, -1.3]);
    l.dirB.color.setHex(0x7ba4dc);
    l.dirB.intensity = 0.45;
    l.dirB.position.set(4, 2.4, -0.5);

    l.spot.color.setHex(0xffe0a8);
    l.spot.intensity = 16;
    l.spot.distance = 7;
    l.spot.angle = 0.95;
    l.spotAt([0.88, 1.22, -1.38], [0.3, 0.85, -1.0]);

    l.ptA.color.setHex(0xbcd6e8);
    l.ptA.intensity = 7;
    l.ptA.distance = 10;
    l.ptA.position.set(-1.8, 3.1, 0.5);
    l.ptB.color.setHex(0xffd28a);
    l.ptB.intensity = 4;
    l.ptB.distance = 4;
    l.ptB.position.set(0.88, 1.05, -1.1);
    l.ptC.intensity = 0;
  }

  return { group, lights, update: (t: number, l: LightRig) => lights(l, t) };
}

export interface CabinSet {
  group: THREE.Group;
  lights(l: LightRig, t: number): void;
  update(t: number, l: LightRig): void;
  ledWorld: THREE.Vector3;
}

export function createCabinSet(): CabinSet {
  const group = new THREE.Group();
  const panelMat = voxelMat(0x4d5b6c, { metalness: 0.35, roughness: 0.6 });
  const panelDark = voxelMat(0x2c3642, { metalness: 0.4, roughness: 0.6 });
  const frameMat = voxelMat(0x6f7d8c, { metalness: 0.5, roughness: 0.45 });

  // cabin wall at z = -1.2, shelf locker open at (0, 1.2, -1.0)
  group.add(boxMesh(5, 3.2, 0.2, panelMat, 0, 1.6, -1.3));
  group.add(boxMesh(5, 0.2, 4, panelDark, 0, -0.1, 0));
  group.add(boxMesh(5, 0.2, 4, panelDark, 0, 3.1, 0));
  // panel seams & rivets
  for (let x = -2; x <= 2; x += 1) group.add(boxMesh(0.03, 3, 0.03, frameMat, x, 1.5, -1.18));

  // open wall locker (shell + open door on hinge)
  const locker = new THREE.Group();
  locker.position.set(0.2, 1.25, -1.05);
  locker.add(boxMesh(1.3, 0.06, 0.7, frameMat, 0, 0.45, 0));
  locker.add(boxMesh(1.3, 0.06, 0.7, frameMat, 0, -0.45, 0));
  locker.add(boxMesh(0.06, 0.9, 0.7, frameMat, -0.65, 0, 0));
  locker.add(boxMesh(0.06, 0.9, 0.7, frameMat, 0.65, 0, 0));
  locker.add(boxMesh(1.24, 0.84, 0.04, panelDark, 0, 0, -0.33));
  // shelf board mid
  locker.add(boxMesh(1.24, 0.035, 0.64, frameMat, 0, -0.12, 0));
  // open locker door swung to left
  const doorHinge = new THREE.Group();
  doorHinge.position.set(-0.68, 0, 0.35);
  doorHinge.rotation.y = -1.95;
  doorHinge.add(boxMesh(1.3, 0.94, 0.05, panelMat, 0.65, 0, 0));
  locker.add(doorHinge);

  // locator unit on shelf (center hero of shot)
  const loc = makeLocator(0.045);
  loc.root.position.set(0.05, -0.095, 0.06);
  loc.root.rotation.y = 0.25;
  locker.add(loc.root);
  // small label plate above on inner wall
  const label = makeLabelTexture("定位单元", "#cfd8e2", "#2b3644", 128, 40);
  locker.add(boxMesh(0.36, 0.09, 0.02, new THREE.MeshStandardMaterial({ map: label }), -0.32, 0.3, -0.3));

  // folded navy coverall & pouch beside locker
  locker.add(boxMesh(0.42, 0.18, 0.44, voxelMat(0x25374d), -0.32, -0.28, -0.02));
  group.add(locker);

  // crew bunk edge in foreground right for depth
  group.add(boxMesh(1.6, 0.22, 0.8, voxelMat(0x1f3048), 1.8, 0.65, -0.2));
  group.add(boxMesh(1.6, 0.06, 0.8, frameMat, 1.8, 0.5, -0.2));

  group.updateMatrixWorld(true);
  const ledWorld = new THREE.Vector3();
  loc.led.getWorldPosition(ledWorld);

  function lights(l: LightRig, t: number): void {
    l.reset();
    l.setShadowBox(3);
    l.hemi.color.setHex(0x8fb4d8);
    l.hemi.groundColor.setHex(0x1b2430);
    l.hemi.intensity = 0.55;
    l.dirA.color.setHex(0xa8d0ff);
    l.dirA.intensity = 1.0;
    l.dirAAt([-2, 3, 2.5], [0.2, 1.1, -1]);
    l.dirB.intensity = 0.2;

    l.spot.color.setHex(0xd0ecff);
    l.spot.intensity = 12;
    l.spot.distance = 6;
    l.spot.angle = 0.85;
    l.spotAt([0.2, 2.5, -0.4], [0.25, 1.1, -1.0]);

    l.ptA.color.setHex(0x7fc4ff);
    l.ptA.intensity = 3.5;
    l.ptA.position.set(-1.5, 1.8, 0.5);
    l.ptB.intensity = 0;
    l.ptC.intensity = 0;
    void t;
  }

  function update(t: number, l: LightRig): void {
    // blink synced to locator_bed pings at T.spaceLocatorStart + k
    const phase = ((t - T.spaceLocatorStart) % 1 + 1) % 1;
    const on = phase < 0.28;
    (loc.led.material as THREE.MeshBasicMaterial).color.setHex(on ? 0x45ff85 : 0x123822);
    lights(l, t);
  }

  return { group, lights, update, ledWorld };
}
