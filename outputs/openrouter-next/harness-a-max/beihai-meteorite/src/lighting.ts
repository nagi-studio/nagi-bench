import * as THREE from "three";

export interface LightRig {
  hemi: THREE.HemisphereLight;
  dirA: THREE.DirectionalLight;
  dirB: THREE.DirectionalLight;
  dirC: THREE.DirectionalLight;
  spot: THREE.SpotLight;
  ptA: THREE.PointLight;
  ptB: THREE.PointLight;
  ptC: THREE.PointLight;
  dirTarget: THREE.Object3D;
  spotTarget: THREE.Object3D;
  reset(): void;
  setShadowBox(half: number): void;
  dirAAt(pos: [number, number, number], target: [number, number, number]): void;
  spotAt(pos: [number, number, number], target: [number, number, number]): void;
}

export function createLightRig(scene: THREE.Scene): LightRig {
  const hemi = new THREE.HemisphereLight(0x8899bb, 0x221c18, 0.4);
  scene.add(hemi);

  const dirTarget = new THREE.Object3D();
  scene.add(dirTarget);
  const dirA = new THREE.DirectionalLight(0xffffff, 1.5);
  dirA.castShadow = true;
  dirA.shadow.mapSize.set(768, 768);
  dirA.shadow.camera.near = 0.5;
  dirA.shadow.camera.far = 120;
  dirA.shadow.bias = -0.0004;
  dirA.shadow.normalBias = 0.03;
  dirA.target = dirTarget;
  scene.add(dirA);

  const dirB = new THREE.DirectionalLight(0x8fb5ff, 0.4);
  scene.add(dirB);
  const dirC = new THREE.DirectionalLight(0xffd49a, 0.3);
  scene.add(dirC.target);
  scene.add(dirC);

  const spotTarget = new THREE.Object3D();
  scene.add(spotTarget);
  const spot = new THREE.SpotLight(0xffd9a0, 40, 25, 1.05, 0.45, 1.6);
  spot.castShadow = false;
  spot.shadow.mapSize.set(768, 768);
  spot.shadow.camera.near = 0.2;
  spot.shadow.camera.far = 30;
  spot.shadow.bias = -0.0003;
  spot.shadow.normalBias = 0.02;
  spot.target = spotTarget;
  scene.add(spot);

  const ptA = new THREE.PointLight(0xffb35c, 10, 14, 1.8);
  const ptB = new THREE.PointLight(0xffc880, 8, 12, 1.8);
  const ptC = new THREE.PointLight(0x7fa8ff, 5, 16, 1.8);
  scene.add(ptA, ptB, ptC);

  const rig: LightRig = {
    hemi,
    dirA,
    dirB,
    dirC,
    spot,
    ptA,
    ptB,
    ptC,
    dirTarget,
    spotTarget,
    reset() {
      hemi.color.setHex(0x8899bb);
      hemi.groundColor.setHex(0x221c18);
      hemi.intensity = 0.4;
      dirA.color.setHex(0xffffff);
      dirA.intensity = 1.2;
      dirB.color.setHex(0x8fb5ff);
      dirB.intensity = 0.35;
      dirB.position.set(-4, 6, 5);
      dirC.color.setHex(0xffd49a);
      dirC.intensity = 0.25;
      dirC.position.set(5, 4, -6);
      spot.color.setHex(0xffd9a0);
      spot.intensity = 40;
      spot.distance = 25;
      spot.angle = 1.05;
      spot.penumbra = 0.45;
      spot.decay = 1.6;
      ptA.color.setHex(0xffb35c);
      ptA.intensity = 8;
      ptA.distance = 12;
      ptA.decay = 1.8;
      ptB.color.setHex(0xffc880);
      ptB.intensity = 6;
      ptB.distance = 10;
      ptB.decay = 1.8;
      ptC.color.setHex(0x7fa8ff);
      ptC.intensity = 4;
      ptC.distance = 14;
      ptC.decay = 1.8;
      dirTarget.position.set(0, 1, 0);
      spotTarget.position.set(0, 0, 0);
    },
    setShadowBox(half: number) {
      const c = dirA.shadow.camera as THREE.OrthographicCamera;
      c.left = -half;
      c.right = half;
      c.top = half;
      c.bottom = -half;
      c.near = 0.5;
      c.far = half * 8 + 40;
      c.updateProjectionMatrix();
      dirA.shadow.camera.updateProjectionMatrix();
    },
    dirAAt(pos, target) {
      dirA.position.set(pos[0], pos[1], pos[2]);
      dirTarget.position.set(target[0], target[1], target[2]);
      dirA.target.updateMatrixWorld();
    },
    spotAt(pos, target) {
      spot.position.set(pos[0], pos[1], pos[2]);
      spotTarget.position.set(target[0], target[1], target[2]);
      spot.target.updateMatrixWorld();
    },
  };
  rig.reset();
  rig.setShadowBox(8);
  return rig;
}
