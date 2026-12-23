import * as THREE from "three";
import { applyPose, aim, float, idle, lerpPose, walk, type Pose } from "@agentbench/voxel-kit";
import { CharacterRig, buildCastOutfits, makeDelegateAssets, makeSuitClothes, type CastOutfits } from "./characters";
import { buildHouseSets, type HouseSets } from "./sets/house";
import { buildOfficeSet, type OfficeSet } from "./sets/office";
import { buildWorkshopSet, type WorkshopSet } from "./sets/workshop";
import { buildBasementSet, type BasementSet } from "./sets/basement";
import {
  buildSpaceSet,
  getSunDir,
  EARTH_CENTER,
  R_EARTH,
  HATCH_POS,
  HATCH_ROT_Y,
  DIR_BASE1,
  type SpaceSet,
} from "./sets/space";
import {
  buildCameraProp,
  buildGloveMesh,
  buildMagazine,
  buildPistol,
  buildPhone,
  buildScope,
  buildTeacup,
  makeMeteoriteMesh,
  type GunParts,
} from "./models";
import { box } from "./sets/common";
import { T } from "./timeline";
import { clamp01, hash1, lerp, seg, setCamera, smooth, syncToAnchor, placeWorldFromLocal, groundPath, faceYaw, scalarTrack } from "./util";
import { VoxelParticles } from "./particles";

export type SetName = "space" | "office" | "hutong" | "house" | "workshop" | "basement";

export const HATCH_RIGHT = new THREE.Vector3(Math.cos(HATCH_ROT_Y), 0, -Math.sin(HATCH_ROT_Y));
// For R_y(theta) applied to (1,0,0): (cos, 0, -sin); applied to (0,0,1): (sin, 0, cos)
export const HATCH_FWD = new THREE.Vector3(Math.sin(HATCH_ROT_Y), 0, Math.cos(HATCH_ROT_Y));
export const HATCH_UP = new THREE.Vector3(0, 1, 0);

export function hatchLocalOffset(x: number, y: number, z: number, out = new THREE.Vector3()): THREE.Vector3 {
  return out.set(
    HATCH_RIGHT.x * x + HATCH_UP.x * y + HATCH_FWD.x * z,
    HATCH_RIGHT.y * x + HATCH_UP.y * y + HATCH_FWD.y * z,
    HATCH_RIGHT.z * x + HATCH_UP.z * y + HATCH_FWD.z * z,
  );
}

export function hatchLocalToWorld(x: number, y: number, z: number, out = new THREE.Vector3()): THREE.Vector3 {
  return out.set(
    HATCH_POS.x + HATCH_RIGHT.x * x + HATCH_UP.x * y + HATCH_FWD.x * z,
    HATCH_POS.y + HATCH_RIGHT.y * x + HATCH_UP.y * y + HATCH_FWD.y * z,
    HATCH_POS.z + HATCH_RIGHT.z * x + HATCH_UP.z * y + HATCH_FWD.z * z,
  );
}

export const TARGET_INDICES = [4, 5, 6]; // front row center 3
export const HIT_INDICES = [4, 5, 3, 6, 7]; // 3 targets + 2 neighbors, order of impacts

export function hitTimeFor(i: number): number {
  const order = HIT_INDICES.indexOf(i);
  return order < 0 ? 9999 : T.impactTime + order * 0.19;
}

export function isTarget(i: number): boolean {
  return TARGET_INDICES.includes(i);
}

/** Formation slot in hatch-local coordinates. */
export function slotLocal(i: number): [number, number, number] {
  if (i < 11) {
    return [(i - 5) * 2.35, -1.2 + (hash1(i * 7) - 0.5) * 0.25, 46];
  }
  if (i < 20) {
    const k = i - 11;
    return [(k - 4) * 2.55 + 0.7, -0.1 + (hash1(i * 11) - 0.5) * 0.5, 50.5];
  }
  const k = i - 20;
  return [(k - 3.5) * 2.7 - 0.3, 1.2 + (hash1(i * 13) - 0.5) * 0.6, 55];
}

/** Pure position of delegate i in world space at time t (for trails & motion). */
export function delegateLocalPos(i: number, t: number, out = new THREE.Vector3()): THREE.Vector3 {
  const [sx, sy, sz] = slotLocal(i);
  const tOut = 251.3 + i * 0.15; // starts emerging through hatch
  const pEmergeEnd = tOut + 4.2;

  // Phase 1: fly from inside airlock out through circular doorway
  const laneX = ((i % 3) - 1) * 0.95;
  const laneY = ((i % 2) - 0.5) * 0.8;
  if (t < tOut) {
    return out.set(laneX, laneY, -5);
  }
  // Intermediate hover point further out (they fly out a distance to fit station in background)
  const ix = sx * 1.2 + (hash1(i * 29) - 0.5) * 3.5;
  const iy = sy + (hash1(i * 31) - 0.5) * 2.2;
  const iz = sz + 22 + hash1(i * 37) * 9;

  if (t < pEmergeEnd) {
    const u = smooth(seg(t, tOut, pEmergeEnd));
    // Piecewise through doorway center then outward
    const start = new THREE.Vector3(laneX, laneY, -5);
    const door = new THREE.Vector3(0, 0, 4.5);
    const end = new THREE.Vector3(ix, iy, iz);
    if (u < 0.42) {
      return out.copy(start).lerp(door, smooth(u / 0.42));
    }
    return out.copy(door).lerp(end, smooth((u - 0.42) / 0.58));
  }

  // Phase 2: lineup into slot. Front row settles early & stays very still; back rows keep shuffling
  const settleDur = i < 11 ? 2.2 : 14.0 + hash1(i * 41) * 22.0; // back rows settle slowly up to ~311
  const uLine = smooth(seg(t, pEmergeEnd, pEmergeEnd + settleDur));
  const hoverJitter = 0.28;
  const stillness = i < 11 ? 0.04 : hoverJitter;
  const wobX = Math.sin(t * 0.7 + i * 1.7) * stillness;
  const wobY = Math.cos(t * 0.62 + i * 2.3) * stillness * 0.8;

  const baseX = lerp(ix, sx, uLine) + wobX;
  const baseY = lerp(iy, sy, uLine) + wobY;
  const baseZ = lerp(iz, sz, uLine) + (i >= 11 ? Math.sin(t * 0.45 + i) * 0.6 : 0);

  // Panic retreat toward hatch from 324.2 onward
  if (t >= T.fullRetreat) {
    const isHit = HIT_INDICES.includes(i);
    const hitDelay = isHit ? 0.35 : 0;
    const dur = isHit ? 5.3 : 4.3 + hash1(i * 17) * 1.4;
    const uRet = clamp01((t - T.fullRetreat - hitDelay) / dur);
    const a = uRet * uRet * 0.55 + uRet * 0.45; // accelerating
    const ex = (hash1(i * 53) - 0.5) * 3.0;
    const ey = (hash1(i * 59) - 0.5) * 2.6;
    const endX = ex;
    const endY = ey;
    const endZ = -7.5; // inside dark airlock tunnel
    // Curved path via point near hatch mouth
    const mx = baseX * 0.35;
    const my = baseY * 0.35 + 1.5;
    const mz = 14;
    const x = (1 - a) * (1 - a) * baseX + 2 * (1 - a) * a * mx + a * a * endX;
    const y = (1 - a) * (1 - a) * baseY + 2 * (1 - a) * a * my + a * a * endY;
    const z = (1 - a) * (1 - a) * baseZ + 2 * (1 - a) * a * mz + a * a * endZ;
    out.set(x, y, z);
    return out;
  }

  // Panic recoil scatter after impacts (before full retreat)
  if (t >= T.impactTime && t < T.fullRetreat) {
    const uPanic = seg(t, T.impactTime, T.fullRetreat);
    const isHit = HIT_INDICES.includes(i);
    const dx = (hash1(i * 61) - 0.5) * (isHit ? 1.2 : 4.5) * uPanic;
    const dy = (hash1(i * 67) - 0.3) * (isHit ? 0.5 : 3.8) * uPanic;
    const dz = (isHit ? 0.6 : 3.2) * uPanic + Math.sin(t * 3 + i) * 0.12 * uPanic;
    out.set(baseX + dx, baseY + dy, baseZ + dz);
    return out;
  }

  out.set(baseX, baseY, baseZ);
  return out;
}

export function delegateWorldPos(i: number, t: number, out = new THREE.Vector3()): THREE.Vector3 {
  delegateLocalPos(i, t, out);
  const [x, y, z] = [out.x, out.y, out.z];
  return hatchLocalToWorld(x, y, z, out);
}

export interface ZbhGroundOpts {
  x: number;
  z: number;
  ry: number;
  pose: Pose;
}

export class World {
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly outfits: CastOutfits;
  readonly house: HouseSets;
  readonly office: OfficeSet;
  readonly workshop: WorkshopSet;
  readonly basement: BasementSet;
  readonly space: SpaceSet;

  readonly actorsRoot = new THREE.Group();
  readonly propsRoot = new THREE.Group();

  readonly zbh: CharacterRig;
  readonly zbhPack: THREE.Object3D;
  readonly zbhPocket: THREE.Object3D;
  readonly collector: CharacterRig;
  readonly chang: CharacterRig;
  readonly delegates: CharacterRig[] = [];
  readonly photographer: CharacterRig;
  readonly commuter: CharacterRig;

  readonly pistol: GunParts;
  readonly scopeGroup: THREE.Group;
  readonly mags: THREE.Group[]; // 4 magazine meshes
  readonly gloveR: THREE.Group;
  readonly teacupHeld: THREE.Group;
  readonly phone: THREE.Group;
  readonly marsStone: THREE.Mesh;
  readonly wrapParcel: THREE.Group;
  readonly zbhMuzzleLight: THREE.PointLight;
  readonly palmGravel: VoxelParticles;
  readonly faceLight: THREE.PointLight;

  readonly targetGroupIndex = [4, 5, 6]; // delegate indices of 3 targets


  constructor(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    this.scene = scene;
    this.camera = camera;
    scene.add(this.actorsRoot, this.propsRoot);

    this.outfits = buildCastOutfits();
    this.house = buildHouseSets(scene);
    this.office = buildOfficeSet(scene);
    this.workshop = buildWorkshopSet(scene);
    this.basement = buildBasementSet(scene);
    this.space = buildSpaceSet(scene);

    // --- Cast ---
    this.zbh = new CharacterRig({ heightM: 1.82, body: this.outfits.bodyGround, clothes: this.outfits.uniform });
    const packInfo = this.zbh.addBackpack();
    this.zbhPack = packInfo.nozzleL.parent!;
    this.zbh.addSidePocket();
    this.zbhPocket = this.zbh.figure.anchors.hipR.children[0];
    this.zbhPack.visible = false;
    this.zbhPocket.visible = false;
    this.actorsRoot.add(this.zbh.figure.root);

    this.collector = new CharacterRig({ heightM: 1.74, body: this.outfits.colBody, clothes: this.outfits.colClothes });
    this.actorsRoot.add(this.collector.figure.root);

    this.chang = new CharacterRig({ heightM: 1.79, body: this.outfits.cwsBody, clothes: this.outfits.cwsUniform });
    this.actorsRoot.add(this.chang.figure.root);

    const dAssets = delegateAssetsRef();
    for (let i = 0; i < 28; i++) {
      const h = isTarget(i) ? 1.83 + (i - 4) * 0.015 : 1.7 + hash1(i * 3) * 0.15;
      const rig = new CharacterRig({
        heightM: h,
        body: dAssets.bodies[i % dAssets.bodies.length],
        clothes: dAssets.suitsMirror[i % dAssets.suitsMirror.length],
        castShadow: true,
      });
      // Simple single-box PLSS backpack on back anchor (figure px local units)
      const packMesh = new THREE.Mesh(
        new THREE.BoxGeometry(5.8, 7.8, 2.8),
        new THREE.MeshStandardMaterial({ color: 0xdde6ef, roughness: 0.8 }),
      );
      packMesh.position.set(0, 0.5, -1.6);
      rig.figure.anchors.back.add(packMesh);
      this.delegates.push(rig);
      this.actorsRoot.add(rig.figure.root);
    }

    this.photographer = new CharacterRig({
      heightM: 1.76,
      body: dAssets.bodies[1],
      clothes: dAssets.suitsMirror[1],
    });
    this.photographer.figure.anchors.back.add(new THREE.Mesh(
      new THREE.BoxGeometry(5.8, 7.8, 2.8),
      new THREE.MeshStandardMaterial({ color: 0xdde6ef, roughness: 0.8 }),
    ));
    this.photographer.figure.anchors.back.children[0].position.set(0, 0.5, -1.6);
    const camProp = buildCameraProp();
    // Scale prop in figure px: camProp built around ~3.4 units -> scale to 3.5 figure px width? It is already ~3.4 figure px when unscaled in anchor!
    camProp.position.set(0, 1.2, 1.5);
    this.photographer.figure.anchors.handR.add(camProp);
    this.actorsRoot.add(this.photographer.figure.root);

    this.commuter = new CharacterRig({
      heightM: 1.78,
      body: dAssets.bodies[2],
      clothes: makeSuitClothes({ trim: "#d98a32", visor: "clear" }).texture,
    });
    this.commuter.addBackpack();
    this.actorsRoot.add(this.commuter.figure.root);

    // --- Hero shared props (world positioned) ---
    this.pistol = buildPistol();
    const riser = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.55, 1.9),
      new THREE.MeshStandardMaterial({ color: 0x252c36, roughness: 0.4, metalness: 0.6 }),
    );
    riser.position.set(0, this.pistol.scopeMountPos.y - 0.78, this.pistol.scopeMountPos.z);
    this.pistol.group.add(riser);
    this.propsRoot.add(this.pistol.group);
    this.scopeGroup = buildScope().group;
    this.propsRoot.add(this.scopeGroup);
    this.mags = Array.from({ length: 4 }, () => {
      const m = buildMagazine();
      this.propsRoot.add(m);
      return m;
    });
    this.gloveR = buildGloveMesh();
    this.propsRoot.add(this.gloveR);
    this.teacupHeld = buildTeacup();
    this.propsRoot.add(this.teacupHeld);
    this.phone = buildPhone();
    this.propsRoot.add(this.phone);
    this.marsStone = makeMeteoriteMesh(3, 99, 0.011, [0x844632, 0x9c5a3f, 0x5f3224], 0.1);
    this.propsRoot.add(this.marsStone);
    this.wrapParcel = new THREE.Group();
    box(this.wrapParcel, 0.22, 0.1, 0.16, 0x2a2421, 0, 0, 0, { roughness: 0.95 });
    box(this.wrapParcel, 0.012, 0.104, 0.164, 0x6b5c47, 0, 0, 0);
    this.propsRoot.add(this.wrapParcel);

    this.zbhMuzzleLight = new THREE.PointLight(0xffb457, 0, 3.2, 1.6);
    this.propsRoot.add(this.zbhMuzzleLight);
    this.faceLight = new THREE.PointLight(0xffd2a0, 0, 6, 1.6);
    this.propsRoot.add(this.faceLight);

    this.palmGravel = new VoxelParticles(this.propsRoot, 80, { additive: false, opacity: 1 });
  }

  setActiveSet(name: SetName): void {
    this.house.extRoot.visible = name === "hutong";
    this.house.intRoot.visible = name === "house";
    this.office.root.visible = name === "office";
    this.workshop.root.visible = name === "workshop";
    this.basement.root.visible = name === "basement";
    this.space.root.visible = name === "space";
    this.scene.background = new THREE.Color(name === "space" ? 0x010307 : 0x07080a);
    // Space stars & sun are only inside space.root except points attached to root (all in root — good)
  }

  /** Reset per-frame visibility so seeking never leaks state from another shot. */
  beginFrame(t = 0): void {
    this.setActiveSet("space");
    this.zbh.figure.root.visible = false;
    this.zbh.figure.root.position.set(0, 0, 0);
    this.zbh.figure.root.rotation.set(0, 0, 0);
    this.zbh.figure.anchors.handL.children.forEach((c) => { if (c.name === "leftOuterGlove") c.visible = false; });
    this.collector.figure.root.visible = false;
    this.chang.figure.root.visible = false;
    for (const d of this.delegates) d.figure.root.visible = false;
    this.photographer.figure.root.visible = false;
    this.commuter.figure.root.visible = false;

    for (const child of this.propsRoot.children) child.visible = false;
    this.zbhMuzzleLight.visible = true;
    this.zbhMuzzleLight.intensity = 0;
    this.faceLight.visible = true;
    this.faceLight.intensity = 0;
    this.faceLight.distance = 6;
    this.faceLight.position.set(0, -999, 0);
    this.basement.muzzleLight.intensity = 0;
    this.basement.pliersProp.visible = true;
    this.basement.pliersProp.position.set(0.4, 0.77, 0.25);
    this.basement.pliersProp.rotation.set(0, 0.4, 0);
    this.basement.knifeProp.visible = false;
    this.basement.glueBottle.visible = true;
    this.basement.glueBottle.position.set(0.47, 0.815, 0.3);
    this.basement.glueBottle.rotation.set(0, 0, 0);
    this.pistol.muzzle.getObjectByName("muzzleFlash")!.visible = false;
    this.space.fireflySprite.visible = false;
    this.space.fxGlow.begin();
    this.space.fxSolid.begin();
    this.house.steam.begin();
    this.house.dust.begin();
    this.workshop.chips.begin();
    this.basement.smoke.begin();
    this.basement.ventDust.begin();
    this.palmGravel.begin();
    this.palmGravel.mesh.visible = true;

    // House props baseline
    this.house.cupA.visible = true;
    this.house.cupB.visible = true;
    this.house.walnut.visible = false;
    this.house.apple.visible = false;
    this.house.threeStones.visible = false;
    this.house.handStone.visible = false;
    this.house.handStone2.visible = false;
    this.house.magnifier.visible = false;
    this.house.magnifier.scale.setScalar(0.05);
    this.house.safeStone.visible = false;
    this.house.widenSlice.visible = true;
    this.house.microBody.visible = true;
    void t;
  }

  endFrame(): void {
    this.space.fxGlow.end();
    this.space.fxSolid.end();
    this.house.steam.end();
    this.house.dust.end();
    this.workshop.chips.end();
    this.basement.smoke.end();
    this.basement.ventDust.end();
    this.palmGravel.end();
    this.actorsRoot.updateMatrixWorld(true);
    this.propsRoot.updateMatrixWorld(true);
  }

  placeCamera(pos: [number, number, number], target: [number, number, number], fov: number, roll = 0): void {
    setCamera(this.camera, pos, target, fov, roll);
  }

  /** Set ZBH's ground outfit & expression deterministically. */
  setZbhGround(expr: "neutral" | "smile" = "neutral"): void {
    this.zbh.setBody(expr === "smile" ? "smile" : "neutralG", expr === "smile" ? this.outfits.bodySmile : this.outfits.bodyGround);
    this.zbh.setClothes("uniform", this.outfits.uniform);
    this.zbhPack.visible = false;
    this.zbhPocket.visible = false;
    this.zbh.figure.anchors.handL.children.forEach((c) => { if (c.name === "leftOuterGlove") c.visible = false; });
    this.zbh.figure.root.visible = true;
  }

  /** Set ZBH's spacesuit outfit and visor state. */
  setZbhSuit(visor: "clear" | "mirror" = "clear", body: "space" | "soft" | "cold" = "space"): void {
    const bodyTex = body === "soft" ? this.outfits.bodySpaceSoft : body === "cold" ? this.outfits.bodySpaceCold : this.outfits.bodySpace;
    this.zbh.setBody(`suit-${body}`, bodyTex);
    this.zbh.setClothes(visor === "clear" ? "suitClear" : "suitMirror", visor === "clear" ? this.outfits.suitClear : this.outfits.suitMirror);
    this.zbhPack.visible = true;
    this.zbhPocket.visible = true;
    this.zbh.figure.anchors.handL.children.forEach((c) => { if (c.name === "leftOuterGlove") c.visible = true; });
    this.zbh.figure.root.visible = true;
  }

  /** Updates sun direction, Earth orientation, ring glow, moving pods, beacons, debris. */
  updateSpaceEnvironment(t: number): void {
    const sd = getSunDir(t);
    const sunColor = new THREE.Color().setHSL(0.09 + Math.max(-0.025, Math.min(0, (t - 220) * 0.0008)), 0.85, 0.66);
    this.space.sunLight.color.copy(t > 232 ? new THREE.Color(0xff9c52) : new THREE.Color(0xffdcb8));
    void sunColor;
    this.space.sunLight.position.copy(sd).multiplyScalar(10000);
    this.space.sunLight.target.position.set(0, 0, 0);

    this.space.sunDisc.position.copy(sd).multiplyScalar(24000);
    this.space.sunCorona.position.copy(sd).multiplyScalar(24250);
    // Sunset ring jewel around the half-sunk sun at Earth's edge
    let ringAlpha = 0;
    if (t >= 5.5 && t <= 10.0) {
      ringAlpha = smooth(seg(t, 5.5, 6.8)) * 0.95;
    } else if (t >= 241.0 && t < 245.5) {
      ringAlpha = smooth(seg(t, 241.0, 243.4)) * (1 - smooth(seg(t, 245.0, 245.5)));
    }
    this.space.ringSprite.visible = ringAlpha > 0.005;
    this.space.ringSprite.material.depthTest = true;
    this.space.ringSprite.position.copy(sd).multiplyScalar(24120);
    this.space.ringSprite.scale.setScalar(4200);
    this.space.ringSprite.material.opacity = ringAlpha * 0.95;
    this.space.sunCorona.material.opacity = (0.78 + Math.sin(t * 2.3) * 0.04) * (1 - 0.45 * ringAlpha);

    // Space station slow rotation & climber pods
    this.space.ringRotor.rotation.y = t * 0.008;
    this.space.climberPods.forEach((pod, i) => {
      const speed = i % 2 === 0 ? 95 : -75;
      pod.position.y = (((i * 1800 + t * speed + 12000) % 18000) + 18000) % 18000 - 8500 + 120;
    });
    this.space.beacons.forEach((b, i) => {
      const on = Math.sin(t * 3.2 + i * 1.7) > 0.2;
      (b.material as THREE.MeshBasicMaterial).color.setHex(on ? (i % 2 ? 0xff4433 : 0x44ff88) : 0x1b222c);
    });
    // Welding glint on shipyard ribs
    const weldPulse = Math.pow(Math.max(0, Math.sin(t * 2.7) * Math.sin(t * 11.3)), 6);
    this.space.weldSprite.material.opacity = 0.2 + weldPulse * 0.85;
    const wi = Math.floor(t / 2.4) % 7;
    this.space.weldSprite.position.set(-600 + wi * 210, 180 + (wi % 3) * 45, 70);

    // Floating debris deterministic slow tumble (pure function of t)
    const dDummy = new THREE.Object3D();
    for (let i = 0; i < this.space.debris.count; i++) {
      const a = hash1(i * 3 + 1) * Math.PI * 2;
      const r = 70 + hash1(i * 5 + 2) * 620;
      const sideX = (hash1(i * 7 + 19) > 0.5 ? 1 : -1) * (95 + hash1(i * 3 + 21) * 520);
      const baseX = sideX + 20;
      const baseZ = -50 - hash1(i * 7 + 3) * 720;
      const baseY = (hash1(i * 11 + 4) - 0.5) * 260 + 40;
      dDummy.position.set(
        baseX + Math.sin(t * 0.03 + i) * 12,
        baseY + Math.cos(t * 0.027 + i) * 9,
        baseZ + Math.sin(t * 0.02 + i * 2) * 10,
      );
      dDummy.rotation.set(t * (hash1(i + 9) - 0.5) * 0.2 + i, t * 0.06 + i * 0.3, i * 0.7);
      const kind = i % 4;
      if (kind === 0) dDummy.scale.set(2.8, 2.2, 2.2); // human-body-sized junk
      else if (kind === 1) dDummy.scale.set(11, 0.7, 6); // panel
      else if (kind === 2) dDummy.scale.set(14, 1.6, 1.6); // beam
      else dDummy.scale.set(4.2, 4.2, 4.2);
      dDummy.updateMatrix();
      this.space.debris.setMatrixAt(i, dDummy.matrix);
    }
    this.space.debris.instanceMatrix.needsUpdate = true;

    // Hatch door slide & lamp
    let openFrac = 0;
    if (t < T.hatchSlideStart) openFrac = 0;
    else if (t < T.hatchSlideEnd) openFrac = smooth(seg(t, T.hatchSlideStart, T.hatchSlideEnd));
    else if (t < T.hatchCloseStart) openFrac = 1;
    else openFrac = 1 - smooth(seg(t, T.hatchCloseStart, T.hatchCloseEnd));
    this.space.hatchDoor.position.x = openFrac * 17.5;
    this.space.hatchGlowLight.intensity = openFrac * 260;

    const isGreen = t >= T.hatchGreen && t < T.hatchRed;
    this.space.hatchLampMat.color.setHex(isGreen ? 0x38ff78 : 0xff3b2e);
    this.space.hatchLampMat.emissive.setHex(isGreen ? 0x22ff66 : 0xff2214);

    // Base1 beacon gentle pulse (reset scale here for pure-time determinism)
    this.space.base1Beacon.scale.setScalar(46);
    this.space.base1Beacon.material.opacity = 0.65 + 0.3 * Math.sin(t * 2.1);
  }

  /** Ambient particle emitters in house interior (steam & window dust). */
  emitHouseAmbient(t: number): void {
    const h = this.house;
    h.pendulum.rotation.z = Math.sin(t * Math.PI) * 0.22;
    const cups: THREE.Vector3[] = [];
    if (h.cupA.visible) cups.push(h.cupA.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.085, 0)));
    if (h.cupB.visible) cups.push(h.cupB.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.085, 0)));
    if (this.teacupHeld.visible) cups.push(this.teacupHeld.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.085, 0)));
    cups.forEach((c, ci) => {
      for (let k = 0; k < 22; k++) {
        const life = ((t * 0.45 + k / 22 + ci * 0.3) % 1);
        const y = life * 0.19;
        const r = 0.005 + life * 0.01;
        const fade = Math.sin(Math.PI * life);
        h.steam.add(
          c.x + Math.sin(life * 7 + k * 1.3) * 0.025,
          c.y + y,
          c.z + Math.cos(life * 6 + k * 1.7) * 0.025,
          r,
          0.25 + 0.35 * fade,
          0.25 + 0.35 * fade,
          0.25 + 0.35 * fade,
        );
      }
    });
    // Dust motes in window shafts
    for (let i = 0; i < 70; i++) {
      const x = -4.2 + hash1(i * 7) * 4.5 + Math.sin(t * 0.13 + i) * 0.25;
      const y = 0.6 + hash1(i * 13) * 2.2 + Math.sin(t * 0.17 + i * 2) * 0.12;
      const z = -1.6 + hash1(i * 19) * 4.8;
      h.dust.add(x, y, z, 0.006, 0.32, 0.26, 0.18);
    }
  }

  /** Safe door & cabinet door angle in house interior. */
  updateHouseMechanisms(t: number): void {
    const safeOpen = smooth(seg(t, T.safeOpen, T.safeOpen + 0.85));
    this.house.safeDoorPivot.rotation.y = -safeOpen * 1.85;
    this.house.safeLight.intensity = safeOpen * 2.6;
    const cabOpen = smooth(seg(t, T.cabinetOpen, T.cabinetOpen + 0.8)) * (1 - smooth(seg(t, 109.3, 110.1)));
    this.house.cabDoorPivot.rotation.y = -cabOpen * 1.45;
  }

  /** Place collector figure with given pose & optional body texture variant. */
  placeCollector(x: number, z: number, ry: number, pose: Pose, bodyVariant: "normal" | "laugh" | "awkward" | "proud" = "normal"): void {
    this.collector.figure.root.visible = true;
    this.collector.figure.root.position.set(x, 0, z);
    this.collector.figure.root.rotation.set(0, ry, 0);
    applyPose(this.collector.figure, pose);
    const tex = bodyVariant === "laugh" ? this.outfits.colLaugh : bodyVariant === "awkward" ? this.outfits.colAwkward : bodyVariant === "proud" ? this.outfits.colProud : this.outfits.colBody;
    this.collector.setBody(`col-${bodyVariant}`, tex);
  }

  /** Place ZBH on ground in uniform. */
  placeZbhGround(x: number, z: number, ry: number, pose: Pose, expr: "neutral" | "smile" = "neutral"): void {
    this.setZbhGround(expr);
    this.zbh.figure.root.position.set(x, 0, z);
    this.zbh.figure.root.rotation.set(0, ry, 0);
    applyPose(this.zbh.figure, pose);
  }

  /** Attach props to ZBH's hand anchors in world space (call after updating matrices). */
  syncPropsToHands(opts: { teacup?: boolean; phone?: boolean; pistol?: boolean; scope?: boolean; pliers?: boolean; knife?: boolean }): void {
    this.zbh.figure.root.updateMatrixWorld(true);
    if (opts.teacup) {
      this.teacupHeld.visible = true;
      syncToAnchor(this.teacupHeld, this.zbh.figure.anchors.handR, new THREE.Vector3(0, 0.55, 0.8));
    }
    if (opts.phone) {
      this.phone.visible = true;
      syncToAnchor(this.phone, this.zbh.figure.anchors.handR, new THREE.Vector3(0, 0.6, 1.4), new THREE.Euler(-0.5, 0, 0));
    }
    if (opts.pistol) {
      this.pistol.group.visible = true;
      syncToAnchor(this.pistol.group, this.zbh.figure.anchors.handR, new THREE.Vector3(0, 0, 0.2));
    }
  }

  /** Recoil envelope from recent shots: returns kick amount 0..1 (sharp spike then damped decay). */
  recoilKick(t: number, times: number[]): number {
    let kick = 0;
    for (const st of times) {
      const age = t - st;
      if (age >= 0 && age < 0.3) kick = Math.max(kick, Math.exp(-age * 24) * Math.sin(Math.min(1, age / 0.015) * Math.PI * 0.5));
    }
    return kick;
  }

  /** Update pistol muzzle flash meshes and lights on a list of shot times. */
  updateGunshotFX(t: number, times: number[], flashDur: number, space: boolean): void {
    let active = false;
    for (const st of times) {
      const age = t - st;
      if (age >= 0 && age < flashDur) active = true;
    }
    const flashMesh = this.pistol.muzzle.getObjectByName("muzzleFlash") as THREE.Object3D;
    if (this.pistol.group.visible && active) {
      flashMesh.visible = true;
      const flick = 0.85 + hash1(Math.floor(t * 300)) * 0.45;
      flashMesh.scale.setScalar(flick * (space ? 2.0 : 1.1));
      flashMesh.rotation.z = Math.floor(t * 100) * 0.7;
      this.pistol.muzzle.getWorldPosition(this.zbhMuzzleLight.position);
      this.zbhMuzzleLight.intensity = space ? 5.5 : 28;
      if (!space) {
        this.basement.muzzleLight.position.copy(this.zbhMuzzleLight.position);
        this.basement.muzzleLight.intensity = 48;
      }
      if (space) {
        this.space.fireflySprite.visible = true;
        this.space.fireflySprite.position.copy(this.zbhMuzzleLight.position);
        this.space.fireflySprite.material.opacity = 1;
        const s = 2.4 + flick * 1.4;
        this.space.fireflySprite.scale.set(s, s, s);
      }
    } else if (!space) {
      this.basement.muzzleLight.intensity = 0;
    }
  }

  /** Space delegate positions, poses, visors, trails, gas plumes, blood & ice, retreat. */
  updateDelegates(t: number): void {
    const assets = delegateAssetsRef();
    const tmpPos = new THREE.Vector3();
    const tmpPrev = new THREE.Vector3();
    const hatchFwd = HATCH_FWD;

    for (let i = 0; i < 28; i++) {
      const rig = this.delegates[i];
      rig.figure.root.visible = true;
      delegateWorldPos(i, t, tmpPos);
      rig.figure.root.position.copy(tmpPos);

      // Face away from hull toward photographer (plus personal drift orientation)
      const yawBase = Math.atan2(hatchFwd.x, hatchFwd.z);
      let yaw = yawBase + (hash1(i * 23) - 0.5) * 0.35;
      let pitch = Math.sin(t * 0.4 + i) * 0.05;
      let roll = (hash1(i * 19) - 0.5) * 0.28 + Math.sin(t * 0.5 + i) * 0.06;

      // Base floating pose with individual phase
      let p = float(t + i * 1.37);
      const slotP = idle(t + i * 2.1);
      p = lerpPose(slotP, p, i < 11 ? 0.28 : 0.62);

      const panicT = t - T.panicPuffStart;
      const isHit = HIT_INDICES.includes(i);
      if (t >= T.impactTime && isHit) {
        // Hit bodies go limp: head drooped, arms hanging slack
        const uHit = smooth(seg(t, hitTimeFor(i), hitTimeFor(i) + 0.8));
        p = lerpPose(p, {
          neck: [0.32, 0.1, 0.15],
          armR: [-0.2, 0, 0.25],
          armL: [-0.25, 0, -0.25],
          legR: [-0.15, 0, 0.08],
          legL: [-0.1, 0, -0.06],
          hips: [0.12, 0, 0],
        }, uHit);
        roll += Math.sin(t * 0.7 + i) * (i === 4 ? 0.08 : 0.28) * uHit;
      } else if (panicT > 0) {
        // Unhurt people first freeze/flail screaming outward (lip-read window), then turn & flee at fullRetreat
        const toHatchYaw = Math.atan2(-hatchFwd.x, -hatchFwd.z);
        yaw = lerp(yaw, toHatchYaw, smooth(seg(t, T.fullRetreat - 0.4, T.fullRetreat + 1.2)));
        const wave = Math.sin(t * (i % 2 ? 11 : 8.5) + i * 3) * 0.45;
        p = {
          neck: [-0.1, 0, 0],
          armR: [-2.1 + wave, 0.2, 0.3],
          armL: [-1.8 - wave, -0.2, -0.3],
          legR: [-0.5 + wave * 0.4, 0, 0.12],
          legL: [-0.35 - wave * 0.4, 0, -0.12],
          hips: [-0.12, 0, 0],
        };
      }

      rig.figure.root.rotation.set(pitch, yaw, roll);
      applyPose(rig.figure, p);

      // Body & clothes visor states
      const screamFace = t >= T.screamFaceTime && !isHit;
      if (screamFace) rig.setBody(`dsc-${i % 4}`, assets.screamBodies[i % 4]);
      else rig.setBody(`db-${i % 4}`, assets.bodies[i % 4]);

      if (isHit && t >= visorCrackTimeFor(i)) {
        if (isTarget(i)) rig.setClothes("crT", assets.suitsCrackedTarget);
        else rig.setClothes("crB", assets.suitsCrackedBystander);
      } else {
        const clearAt = T.visorClear + (i * 0.083) % 2.3;
        const idx = isTarget(i) ? (i - 4) % 3 : 3 + (i % 3);
        if (t >= clearAt) rig.setClothes(`sClr${idx}`, assets.suitsClear[idx]);
        else rig.setClothes(`sMir${idx}`, assets.suitsMirror[idx]);
      }
      void tmpPrev;
    }

    // Rescuers drag the 5 hit bodies during retreat (escort alongside + outstretched arm)
    if (t >= T.panicPuffStart) {
      const escorts: Array<[number, number]> = [];
      const rescuers = [24, 25, 26, 27, 21];
      for (let k = 0; k < HIT_INDICES.length; k++) escorts.push([rescuers[k], HIT_INDICES[k]]);
      for (const [ri, hi] of escorts) {
        const rigR = this.delegates[ri];
        const wEsc = smooth(seg(t, T.panicPuffStart, T.fullRetreat));
        const ownPos = delegateWorldPos(ri, t, new THREE.Vector3());
        const hitW = delegateWorldPos(hi, t, new THREE.Vector3());
        const side = ri % 2 === 0 ? 1 : -1;
        const off = hatchLocalOffset(side * 0.82, 0.32, 0.38);
        const targetPos = hitW.clone().add(off);
        rigR.figure.root.position.copy(ownPos.lerp(targetPos, wEsc));
        const toHatchYaw = Math.atan2(-hatchFwd.x, -hatchFwd.z);
        rigR.figure.root.rotation.set(0.05, toHatchYaw + side * 0.35, side * 0.12);
        // Inner arm extended toward hit body
        const reachPose: Pose = side > 0
          ? { neck: [0.08, -side * 0.3, 0], armR: [-1.15, -side * 0.5, 0.1], armL: [-1.6, 0.1, -0.2], legR: [-0.7, 0, 0.1], legL: [-0.5, 0, -0.1], hips: [0, side * 0.2, 0] }
          : { neck: [0.08, -side * 0.3, 0], armL: [-1.15, -side * 0.5, -0.1], armR: [-1.6, -0.1, 0.2], legR: [-0.5, 0, 0.1], legL: [-0.7, 0, -0.1], hips: [0, side * 0.2, 0] };
        applyPose(rigR.figure, reachPose);
        void escorts;
      }
    }

    // Photographer floating in front of formation, directing lineup with camera on handR
    const phPosLocal = new THREE.Vector3(13.5, -1.2, 63.5);
    if (t >= T.panicPuffStart) {
      const u = clamp01((t - T.panicPuffStart) / 6.5);
      phPosLocal.z = lerp(63.5, -7, u * u);
      phPosLocal.x = lerp(13.5, 1.8, u);
    } else {
      phPosLocal.x += Math.sin(t * 0.5) * 0.4;
      phPosLocal.z += Math.sin(t * 0.35) * 0.5;
    }
    const phW = hatchLocalToWorld(phPosLocal.x, phPosLocal.y, phPosLocal.z);
    this.photographer.figure.root.visible = t < T.hatchCloseEnd;
    this.photographer.figure.root.position.copy(phW);
    this.photographer.figure.root.rotation.set(0, Math.atan2(HATCH_FWD.x, HATCH_FWD.z), Math.sin(t * 0.6) * 0.12); // faces group (away from hull)
    const directing = t < T.impactTime;
    const phPose: Pose = directing
      ? {
        neck: [0.04, Math.sin(t * 0.8) * 0.3, 0],
        armR: [-1.15, -0.1, 0.05], // holds camera forward
        armL: t > 252.2 && t < 257.5 ? [-1.9 + Math.sin(t * 3.4) * 0.45, -0.6, -0.5] : [-0.8, 0, -0.3], // waving back rows into place
        legR: [-0.45, 0, 0.12],
        legL: [-0.3, 0, -0.1],
      }
      : {
        neck: [0, -0.4, 0],
        armR: [-1.4, 0, 0],
        armL: [-1.2, 0, 0],
        legR: [-0.6, 0, 0.1],
        legL: [-0.5, 0, -0.1],
      };
    applyPose(this.photographer.figure, phPose);

    // Emit visual FX for group: emergence vapor, thruster trails, impact gas, blood->ice crystals
    this.emitGroupFX(t);
  }

  private emitGroupFX(t: number): void {
    const fx = this.space.fxGlow;
    const fxSolid = this.space.fxSolid;
    const tmp = new THREE.Vector3();
    const hatchFwd = HATCH_FWD;

    // Airlock vent white mist when hatch opens (vacuum venting gas expanding away)
    if (t >= T.hatchSlideStart && t < T.hatchSlideEnd + 4) {
      for (let k = 0; k < 40; k++) {
        const life = ((t - T.hatchSlideStart) * 0.6 + k / 40) % 1;
        const a = k * 2.399;
        const rr = 4.2 + life * 11;
        const p = hatchLocalToWorld(Math.cos(a) * rr, Math.sin(a) * rr, 3 + life * 14);
        const b = (1 - life) * 0.55;
        fx.add(p.x, p.y, p.z, 0.55 + life * 0.8, b, b, b);
      }
    }

    // Formation position adjusting thruster puffs from back rows before impact
    for (let i = 0; i < 28; i++) {
      const isHit = HIT_INDICES.includes(i);
      // Normal tiny station-keeping puffs from backs (back rows shuffle)
      if (t > 254.5 && t < T.impactTime && (i >= 11 || t < 258)) {
        const phase = (t * 0.9 + hash1(i * 7) * 3) % 2.4;
        if (phase < 0.5) {
          delegateWorldPos(i, t, tmp);
          for (let k = 1; k <= 5; k++) {
            const d = k * 0.32 + phase * 1.5;
            const b = (1 - phase / 0.5) * 0.55 * (1 - k / 6);
            fx.add(tmp.x - hatchFwd.x * d, tmp.y - hatchFwd.y * d + 0.2, tmp.z - hatchFwd.z * d, 0.22 + k * 0.08, b, b, b);
          }
        }
      }

      // Impact white gas jets from each of 5 hit persons (5 streams each = 25+ hits feel)
      if (isHit && t >= hitTimeFor(i)) {
        delegateWorldPos(i, t, tmp);
        const age0 = t - hitTimeFor(i);
        for (let s = 0; s < 5; s++) {
          const dirA = hash1(i * 31 + s * 7) * Math.PI * 2;
          const dirB = (hash1(i * 17 + s * 13) - 0.5) * 1.8;
          const dx = Math.cos(dirA) * 0.9;
          const dy = Math.sin(dirB) * 0.8;
          const dz = Math.sin(dirA) * 0.9 + 0.35; // biased outward into +Z view
          for (let k = 0; k < 18; k++) {
            const subAge = age0 - (k / 18) * Math.min(age0, 3.2);
            if (subAge < 0) continue;
            const travel = (1 - Math.exp(-1.4 * subAge)) / 1.4 * 9.5;
            const spread = subAge * 0.22 * k * 0.14;
            const b = Math.max(0, 0.95 - subAge * 0.22) * 0.9;
            if (b <= 0.02) continue;
            const px = tmp.x + dx * travel + Math.cos(dirA + k) * spread;
            const py = tmp.y - 0.15 + dy * travel + Math.sin(dirA * 2 + k) * spread;
            const pz = tmp.z + dz * travel + Math.sin(dirA + k * 0.7) * spread;
            fx.add(px, py, pz, 0.15 + Math.min(subAge, 2.5) * 0.11, b * 0.85, b * 0.85, b * 0.85);
          }
        }
      }

      // Full-power retreat thruster plumes + long mist trails following curved trajectory
      if (t >= T.panicPuffStart) {
        const power = seg(t, T.panicPuffStart, T.fullRetreat);
        const jetOrigin = delegateWorldPos(i, t, new THREE.Vector3());
        // Trails by sampling historical position (exact on seek!)
        for (let k = 1; k <= 14; k++) {
          const pastT = t - k * (t > T.fullRetreat ? 0.11 : 0.18);
          delegateWorldPos(i, pastT, tmpPrevForTrails);
          const age = k / 14;
          const bright = (1 - age) * (0.35 + power * 0.85);
          // backpack offset opposite movement direction
          const dx = jetOrigin.x - tmpPrevForTrails.x;
          const dz = jetOrigin.z - tmpPrevForTrails.z;
          const len = Math.hypot(dx, dz) + 0.001;
          const offX = (dx / len) * -0.35;
          const offZ = (dz / len) * -0.35;
          fx.add(tmpPrevForTrails.x + offX + Math.sin(k * 2.1 + i) * 0.18, tmpPrevForTrails.y - 0.25 + Math.cos(k + i) * 0.15, tmpPrevForTrails.z + offZ, 0.2 + age * 0.42, bright * 0.7, bright * 0.7, bright * 0.75);
        }
      }

      // Rescuers attached to the 5 hit bodies during retreat
      const hitOrder = HIT_INDICES.indexOf(i);
      if (hitOrder >= 0) {
        // Emit tether/hand link visual? Handled via rescuer rig placement below.
        void hitOrder;
      }
    }

    // Big secondary vapor explosion between row 1 and row 2 (pierced thruster pack)
    if (t >= T.bigPlumeTime) {
      const age = t - T.bigPlumeTime;
      const center = delegateWorldPos(5, t, new THREE.Vector3());
      center.y -= 1.6;
      center.addScaledVector(hatchFwd, -1.4);
      for (let k = 0; k < 90; k++) {
        const dirA = hash1(k * 19) * Math.PI * 2;
        const dirZ = hash1(k * 29) - 0.5;
        const rad = ((1 - Math.exp(-1.1 * age)) / 1.1) * (4 + hash1(k * 7) * 6);
        const px = center.x + Math.cos(dirA) * rad;
        const py = center.y + (hash1(k * 37) - 0.5) * rad * 1.1;
        const pz = center.z + Math.sin(dirA) * rad + dirZ * rad;
        const b = Math.max(0, 1.0 - age * 0.25) * 0.9;
        if (b > 0.02) fx.add(px, py, pz, 0.45 + age * 0.35, b, b, b);
      }
    }

    // Blood spraying out of cracked visors and condensing into ice crystals
    if (t >= T.bloodSprayTime) {
      for (let hi = 0; hi < 3; hi++) {
        const i = TARGET_INDICES[hi];
        const age0 = t - (hitTimeFor(i) + 1.55);
        if (age0 < 0) continue;
        delegateWorldPos(i, t, tmp);
        const headY = tmp.y + 1.45;
        for (let k = 0; k < 36; k++) {
          const life = 2.4;
          const tEmit = (k / 36) * Math.min(age0, 4.5);
          const age = age0 - tEmit;
          if (age < 0 || age > life) continue;
          const a = hash1(k * 41 + hi * 97) * Math.PI * 2;
          const speed = 0.6 + hash1(k * 13 + hi) * 2.4;
          const d = age * speed * (1 / (1 + age * 0.4));
          const px = tmp.x + Math.cos(a) * d * 0.6;
          const py = headY + (hash1(k * 17) - 0.35) * d * 0.5;
          const pz = tmp.z + 0.35 + Math.abs(Math.sin(a)) * d * 0.8;
          const uFreeze = clamp01(age / 1.3);
          // Crimson red -> frosty pink-white ice crystals
          const r = lerp(0.85, 1.0, uFreeze);
          const g = lerp(0.1, 0.85, uFreeze);
          const b = lerp(0.12, 0.92, uFreeze);
          const s = lerp(0.045, 0.065, uFreeze) * (k % 3 === 0 ? 1.35 : 1);
          fxSolid.add(px, py, pz, s, r, g, b);
        }
      }
    }
  }

  /** Rescuer offsets during retreat so 5 non-hit delegates visibly drag the 5 hit bodies. */
  rescuerForHit(hitDelegateIdx: number): number {
    const order = HIT_INDICES.indexOf(hitDelegateIdx);
    const rescuers = [24, 25, 26, 27, 21];
    return rescuers[order] ?? 24;
  }
}

const _prevForTrails = new THREE.Vector3();
const tmpPrevForTrails = _prevForTrails;

function visorCrackTimeFor(i: number): number {
  if (i === 4) return T.visorCrackTime; // Target 1 cracks on cue at 313.6
  const order = HIT_INDICES.indexOf(i);
  return Math.max(T.visorCrackTime + 0.25, hitTimeFor(i) + 1.55);
}

let _assetsCache: ReturnType<typeof makeDelegateAssets> | null = null;
function delegateAssetsRef() {
  if (!_assetsCache) _assetsCache = makeDelegateAssets();
  return _assetsCache;
}
