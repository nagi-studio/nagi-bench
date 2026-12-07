import * as THREE from "three";
import {
  applyPose, createFigure, idle, lerpPose, walk, aim, float,
  type Figure, type Pose,
} from "@agentbench/voxel-kit";
import { easeInOutCubic, fadeEnvelope, type Shot } from "@agentbench/cinematic-player";
import { DURATION, FIRE_TIMES, IMPACT_TIMES, PREP, T, VISOR_CLEAR_T } from "./cues";
import {
  makeCartridgeTray, makeClothBundle, makeGrit, makeMagazine, makePhone, makePistol, makeScope,
} from "./props";
import { buildBasement, buildHutong, buildRoom, buildWorkshop, type BasementSet, type HutongSet, type RoomSet, type WorkshopSet } from "./sets";
import {
  AIRLOCK_POS, CRACKED_VICTIMS, VICTIM_SLOTS, ZHANG_POS,
  buildSpace, bulletPosition, crowdSlots, muzzlePulse, sunColorAt, sunDirection,
  sunVisibility, updateVaporJet, type SpaceSet,
} from "./space";
import {
  crowdHash, crowdTint, makeCollectorBody, makeCollectorGown, makeCrowdBody, makeSuit,
  makeZhangBody, makeZhangUniform, type SuitSkin,
} from "./skins";
import { applyCamTrack, lerp, samplePose, type CamKey, type PoseKey } from "./util";

export interface OverlayEls {
  fade: { style: { opacity: string } };
  title: { style: { opacity: string } };
  endcard: { style: { opacity: string } };
  scope: { style: { opacity: string } };
}

export interface FilmContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  overlays: OverlayEls;
  hutong: HutongSet;
  room: RoomSet;
  workshop: WorkshopSet;
  basement: BasementSet;
  space: SpaceSet;
  zhang: Figure;
  collector: Figure;
  crowd: Figure[];
  photographer: Figure;
  zhangUniformSkin: ReturnType<typeof makeZhangUniform>;
  zhangSuit: SuitSkin;
  crowdSuit: SuitSkin;
  victimSuits: SuitSkin[];
  pistol: THREE.Group;
  scope: THREE.Group;
  magInHand: THREE.Mesh;
  gloveProp: THREE.Mesh;
  phone: THREE.Group;
  grit: THREE.Group;
  trayRaw: THREE.Group;
  trayDone: THREE.Group;
  crowdSuitCleared: boolean;
}

const ROOM_BG = new THREE.Color(0x0a0806);
const SHOP_BG = new THREE.Color(0x04050a);
const BASEMENT_BG = new THREE.Color(0x060505);
const SPACE_BG = new THREE.Color(0x010208);

/* ------------------------------------------------------------------ */
/* Pose vocabulary                                                      */
/* ------------------------------------------------------------------ */

const P = {
  pour: { hips: [0.1, 0, 0], armR: [-0.95, 0, 0.18], armL: [-0.45, 0, -0.25] } as Pose,
  offer: { armR: [-1.3, 0, 0.12], neck: [0.06, 0, 0] } as Pose,
  toast: { armR: [-1.55, 0, -0.2], neck: [-0.05, 0, 0] } as Pose,
  laugh: { neck: [-0.24, 0, 0], armR: [-0.5, 0, 0.4], armL: [-0.5, 0, -0.4] } as Pose,
  rub: { armR: [-0.75, 0, 0.4], armL: [-0.75, 0, -0.4], neck: [0.14, 0, 0] } as Pose,
  pointCab: { armR: [-1.25, -0.55, 0], neck: [0, -0.3, 0] } as Pose,
  leanBench: { hips: [0.32, 0, 0], neck: [0.3, 0, 0], armR: [-0.75, 0, 0.12], armL: [-0.6, 0, -0.12] } as Pose,
  operate: { hips: [0.07, 0, 0], armR: [-0.9, 0, 0.12], armL: [-0.65, 0, -0.18], neck: [0.18, 0, 0] } as Pose,
  benchWork: { hips: [0.38, 0, 0], neck: [0.34, 0, 0], armR: [-1.1, 0, 0.14], armL: [-1.0, 0, -0.14] } as Pose,
  scopeHold: { armR: [-1.5, 0, 0.14], neck: [0.04, 0, 0] } as Pose,
  pistolLow: { armR: [-0.5, 0, 0.1] } as Pose,
  watch: { armR: [-0.35, 0, 0.08], neck: [-0.04, 0, 0] } as Pose,
};

function mix(...poses: Pose[]): Pose {
  const out: Pose = {};
  for (const p of poses) {
    for (const k of ["hips", "neck", "armR", "armL", "legR", "legL"] as const) {
      if (p[k]) out[k] = p[k];
    }
    if (p.lift !== undefined) out.lift = p.lift;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Small helpers                                                        */
/* ------------------------------------------------------------------ */

function setCam(camera: THREE.PerspectiveCamera, near: number, far: number): void {
  if (camera.near !== near || camera.far !== far) {
    camera.near = near;
    camera.far = far;
    camera.updateProjectionMatrix();
  }
}

function showOnly(ctx: FilmContext, which: "hutong" | "room" | "workshop" | "basement" | "space"): void {
  ctx.hutong.group.visible = which === "hutong";
  ctx.room.group.visible = which === "room";
  ctx.workshop.group.visible = which === "workshop";
  ctx.basement.group.visible = which === "basement";
  ctx.space.group.visible = which === "space";
  ctx.zhang.root.visible = true;
  ctx.collector.root.visible = which === "room";
  const crowdVisible = which === "space";
  for (const f of ctx.crowd) f.root.visible = crowdVisible;
  ctx.photographer.root.visible = crowdVisible;
  if (which !== "space") {
    ctx.scope.visible = false;
    ctx.magInHand.visible = false;
    ctx.gloveProp.visible = false;
    ctx.pistol.visible = false;
  }
}

/** Zhang in his ground uniform (idempotent, seek-safe). */
function dressGround(ctx: FilmContext): void {
  ctx.zhang.setClothes(ctx.zhangUniformSkin.texture);
}

function setOverlay(el: { style: { opacity: string } }, v: number): void {
  const s = String(Math.round(v * 1000) / 1000);
  if (el.style.opacity !== s) el.style.opacity = s;
}

function ease01(x: number): number {
  return easeInOutCubic(Math.min(1, Math.max(0, x)));
}

/* ------------------------------------------------------------------ */
/* Film construction                                                    */
/* ------------------------------------------------------------------ */

export function createFilm(overlays: OverlayEls): { context: FilmContext; shots: Shot<FilmContext>[] } {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.05, 300);
  scene.add(camera);

  const hutong = buildHutong();
  const room = buildRoom();
  const workshop = buildWorkshop();
  const basement = buildBasement();
  const space = buildSpace();
  scene.add(hutong.group, room.group, workshop.group, basement.group, space.group);

  // ---- Cast ----------------------------------------------------------
  const zhangBody = makeZhangBody();
  const zhangUniform = makeZhangUniform();
  const zhang = createFigure({ body: zhangBody.texture, clothes: zhangUniform.texture, heightM: 1.86 });
  scene.add(zhang.root);

  const collector = createFigure({
    body: makeCollectorBody().texture,
    clothes: makeCollectorGown().texture,
    heightM: 1.7,
  });
  scene.add(collector.root);

  const crowdSuit = makeSuit({ visor: "gold" });
  const slots = crowdSlots();
  const victimSlotSet = new Map<number, number>(); // slot index -> victim order
  VICTIM_SLOTS.forEach((s, vi) => victimSlotSet.set(s, vi));
  const victimSuits: SuitSkin[] = VICTIM_SLOTS.map((_, vi) =>
    makeSuit({ visor: "gold", stripe: vi <= 2 && vi !== 1 ? "#c8a04a" : null, tint: "#e9ebee" }),
  );
  // Targets (front row centre) wear a gold shoulder stripe.
  victimSuits[0]!.set({ stripe: "#c8a04a" });
  victimSuits[2]!.set({ stripe: "#c8a04a" });
  victimSuits[4]!.set({ stripe: "#c8a04a" });

  const crowd: Figure[] = [];
  for (let i = 0; i < 30; i++) {
    const body = makeCrowdBody(i);
    const vi = victimSlotSet.get(i);
    const clothes = vi !== undefined ? victimSuits[vi]!.skin.texture : crowdSuit.skin.texture;
    const fig = createFigure({
      body: body.texture,
      clothes,
      heightM: 1.66 + crowdHash(i, 3) * 0.22,
    });
    fig.root.visible = false;
    scene.add(fig.root);
    crowd.push(fig);
  }
  const photographer = createFigure({
    body: makeCrowdBody(3).texture,
    clothes: crowdSuit.skin.texture,
    heightM: 1.78,
  });
  photographer.root.visible = false;
  scene.add(photographer.root);

  const zhangSuit = makeSuit({ visor: "dark", flag: true, tint: "#dcdfe3" });

  // ---- Hand props ------------------------------------------------------
  const pistol = makePistol();
  pistol.visible = false;
  zhang.anchors.handR.add(pistol);
  pistol.position.set(0, -0.01, 0.02);

  const scope = makeScope();
  scope.visible = false;
  scene.add(scope);

  const magInHand = makeMagazine();
  magInHand.visible = false;
  zhang.anchors.handL.add(magInHand);

  const gloveProp = new THREE.Mesh(
    new THREE.BoxGeometry(0.07, 0.1, 0.07),
    new THREE.MeshStandardMaterial({ color: 0xdfe2e7, roughness: 0.9 }),
  );
  gloveProp.visible = false;
  zhang.anchors.hipL.add(gloveProp);
  gloveProp.position.set(0.02, 0.02, 0.06);

  const phone = makePhone();
  phone.visible = false;
  zhang.anchors.handR.add(phone);

  const grit = makeGrit();
  grit.visible = false;
  zhang.anchors.handL.add(grit);
  grit.position.set(0, 0.03, 0.02);

  // Basement trays: raw rounds vs completed rounds.
  const trayRaw = basement.tray;
  const trayDone = makeCartridgeTray();
  trayDone.position.copy(trayRaw.position);
  trayDone.visible = false;
  basement.group.add(trayDone);
  trayDone.traverse((o) => {
    if ((o as THREE.Mesh).isMesh && (o as THREE.Mesh).geometry.type === "BoxGeometry") {
      const m = o as THREE.Mesh;
      if ((m.material as THREE.MeshStandardMaterial).color.getHex() === 0x3b3733) {
        (m.material as THREE.MeshStandardMaterial) = new THREE.MeshStandardMaterial({ color: 0x2e2a25, metalness: 0.6, roughness: 0.4 });
      }
    }
  });

  const ctx: FilmContext = {
    scene, camera, overlays,
    hutong, room, workshop, basement, space,
    zhang, collector, crowd, photographer,
    zhangUniformSkin: zhangUniform,
    zhangSuit, crowdSuit, victimSuits,
    pistol, scope, magInHand, gloveProp, phone, grit,
    trayRaw, trayDone,
    crowdSuitCleared: false,
  };

  const shots = buildShots(ctx);
  return { context: ctx, shots };
}

/* ------------------------------------------------------------------ */
/* Space act shared state                                               */
/* ------------------------------------------------------------------ */

const PHOTOGRAPHER_SLOT = new THREE.Vector3(92, 2.8, -6);
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();

function zhangSpaceState(ctx: FilmContext, t: number): void {
  const z = ctx.zhang;
  // Position: drift at the sniping point, steadying to shoot after 226.
  const damp = 1 - 0.88 * ease01((t - 226) / 4);
  const drift = _v1.set(
    Math.sin(t * 0.11) * 0.6 * damp,
    Math.sin(t * 0.161 + 2) * 0.5 * damp,
    Math.sin(t * 0.089 + 4) * 0.6 * damp,
  );
  let px = ZHANG_POS.x + drift.x, py = ZHANG_POS.y + drift.y, pz = ZHANG_POS.z + drift.z;
  let yaw = -Math.PI / 2; // face the station (-X)
  if (t > 292) {
    const turn = ease01((t - 292) / 2.2);
    const targetYaw = Math.atan2(25000, -26000); // toward 一号基地
    yaw = -Math.PI / 2 + (targetYaw - -Math.PI / 2) * turn;
    if (t > PREP.gloveOff) {
      const burnT = Math.max(0, t - 293.5);
      const dist = 60 * Math.log(1 + burnT / 4);
      const dir = _v2.set(25000, 2370, -26000).normalize();
      px += dir.x * dist; py += dir.y * dist; pz += dir.z * dist;
    }
  }
  z.root.position.set(px, py, pz);
  z.root.rotation.set(0, yaw, 0);

  // Pose by phase.
  let pose: Pose;
  if (t < 228) {
    const base = float(t * 0.7);
    const watching = (t > 180 && t < 188.5) || (t > 220 && t < 228);
    pose = watching ? mix(base, P.scopeHold) : mix(base, { armR: [-0.85, 0, 0.2] });
  } else if (t < 242) {
    // Preparation: keyframed procedure.
    const keys: PoseKey[] = [
      { t: 228, pose: mix(float(228 * 0.7), { armR: [-0.6, 0, 0.15] }) },
      { t: PREP.gloveOff, pose: { armR: [-0.9, 0.3, 0.2], armL: [-0.7, -0.4, -0.2], neck: [0.18, 0, 0] } },
      { t: 232, pose: { armR: [-0.45, 0.5, 0.15], armL: [-0.6, -0.3, -0.2], neck: [0.22, 0.1, 0] } },
      { t: PREP.pistolOut, pose: { armR: [-0.35, 0.2, 0.1], neck: [0.15, 0, 0] } },
      { t: PREP.scopeMount, pose: { armR: [-0.95, 0.15, 0.12], armL: [-0.95, -0.2, -0.12], neck: [0.16, 0, 0] } },
      { t: PREP.magIn, pose: { armR: [-0.9, 0.1, 0.1], armL: [-0.75, -0.25, -0.15], neck: [0.14, 0, 0] } },
      { t: 242.5, pose: aim(0.006, 0) },
    ];
    pose = samplePose(keys, t);
  } else if (t < 254.2) {
    // Aiming; recoil kicks the muzzle up on every shot.
    let kick = 0;
    for (const ft of FIRE_TIMES) {
      const d = t - ft;
      if (d >= 0 && d < 0.5) kick = Math.max(kick, Math.exp(-d * 14) * 0.055);
    }
    const a = aim(0.006, 0);
    a.armR = [a.armR![0] - kick, a.armR![1], a.armR![2]];
    pose = a;
  } else if (t < 292) {
    // Watching the consequences, pistol lowered a touch.
    const settle = ease01((t - 254.2) / 3);
    pose = lerpPose(aim(0.006, 0), mix(float(t * 0.5), P.watch), settle * 0.55);
  } else {
    pose = mix(float(t * 0.6), { armR: [-0.3, 0, 0.1] });
  }
  applyPose(z, pose);

  // Wardrobe state.
  ctx.zhangSuit.set({ gloveOff: t >= PREP.gloveOff });
  ctx.gloveProp.visible = t >= PREP.gloveOff + 0.6;
  ctx.pistol.visible = t >= PREP.pistolOut;
  ctx.magInHand.visible = (t > PREP.magIn - 0.9 && t < PREP.magIn + 0.4)
    || (t > 246.5 && t < 247.5) || (t > 250.1 && t < 251.1);

  // Scope parenting: hand -> free float -> pistol mount.
  const scope = ctx.scope;
  if (t >= PREP.scopeMount) {
    if (scope.parent !== ctx.pistol) {
      ctx.pistol.add(scope);
      scope.position.set(0, 0.075, 0.06);
      scope.rotation.set(0, 0, 0);
    }
    scope.visible = true;
  } else if (t >= 235.5) {
    if (scope.parent !== ctx.space.group) {
      ctx.space.group.add(scope);
    }
    scope.visible = true;
    const k = t - 235.5;
    scope.position.set(4999.2 + Math.sin(k * 0.5) * 0.05, 30.62 + Math.sin(k * 0.8) * 0.04, 0.35);
    scope.rotation.set(k * 0.1, k * 0.16, 0);
  } else if (t >= 164) {
    if (scope.parent !== ctx.zhang.anchors.handR) {
      ctx.zhang.anchors.handR.add(scope);
      scope.position.set(0, 0.03, 0.03);
      scope.rotation.set(0, 0, 0);
    }
    scope.visible = true;
  } else {
    scope.visible = false;
  }
}

function crowdState(ctx: FilmContext, t: number): void {
  const slots = crowdSlots();
  const exitStart = (i: number) => 199 + i * 0.32;
  const returnStart = (i: number) => 272 + (i % 7) * 0.5;

  for (let i = 0; i < 30; i++) {
    const fig = ctx.crowd[i]!;
    const slot = slots[i]!;
    const vi = VICTIM_SLOTS.indexOf(i);
    const isVictim = vi >= 0;
    const impacted = isVictim && t >= IMPACT_TIMES[vi]!;

    // Visibility & position phases.
    const es = exitStart(i);
    if (t < es) {
      fig.root.visible = false;
      continue;
    }
    fig.root.visible = true;

    let px: number, py: number, pz: number;
    let yaw = Math.PI / 2; // face +X (away from station)
    if (t < es + 9) {
      // Exit: dip below the ring plane, then rise into the formation slot.
      const k = ease01((t - es) / 9);
      const lane = slot.pos.z * 0.25;
      const ax = AIRLOCK_POS.x + 5.5, ay = 0.5, az = lane * 0.4;
      const mx = 48, my = -9.5 + (i % 5) * 0.4, mz = lane;
      const omk = 1 - k;
      px = omk * omk * ax + 2 * omk * k * mx + k * k * slot.pos.x;
      py = omk * omk * ay + 2 * omk * k * my + k * k * slot.pos.y;
      pz = omk * omk * az + 2 * omk * k * mz + k * k * slot.pos.z;
      yaw = Math.PI / 2 + Math.sin(k * Math.PI) * 0.6 * (i % 2 ? 1 : -1);
    } else {
      px = slot.pos.x; py = slot.pos.y; pz = slot.pos.z;
      // Idle bob.
      const bobK = t < 268 ? 1 : 1.6;
      px += Math.sin(t * 0.31 + i * 1.7) * 0.12 * bobK;
      py += Math.sin(t * 0.42 + i * 2.3) * 0.14 * bobK;
      pz += Math.sin(t * 0.27 + i * 0.9) * 0.1 * bobK;
    }

    if (impacted) {
      // Hit: drift and tumble until the medics reach them.
      const age = t - IMPACT_TIMES[vi]!;
      const drift = Math.min(age, 14) * 0.22;
      px += drift * 0.9;
      py += drift * 0.28;
      fig.root.rotation.set(Math.sin(age * 0.4 + i) * 0.14 * Math.min(1, age), yaw, Math.cos(age * 0.33 + i) * 0.12 * Math.min(1, age));
    } else {
      fig.root.rotation.set(0, yaw, 0);
    }

    // Panic scatter, then the return to the airlock.
    if (t >= 268 && !impacted) {
      const k = Math.min(1, (t - 268) / 3);
      px += Math.sin(i * 3.1) * 1.4 * k;
      py += Math.cos(i * 1.9) * 0.9 * k;
    }
    const rs = impacted ? 274.5 : returnStart(i);
    if (t >= rs) {
      const k = ease01((t - rs) / 13);
      const doorX = AIRLOCK_POS.x + 5.2;
      px = lerp(px, doorX, k);
      py = lerp(py, 0.4 + (i % 4) * 0.25, k);
      pz = lerp(pz, slot.pos.z * 0.18, k);
      if (k >= 0.995) fig.root.visible = false;
    }
    fig.root.position.set(px, py, pz);

    // Pose: weightless drift, stiller while posing for the camera.
    const stillness = t > 210 && t < 266 ? 0.4 : 0.8;
    let pose = lerpPose(idle(t + i), float(t * 0.8 + i * 1.3), stillness);
    if (impacted) {
      const age = t - IMPACT_TIMES[vi]!;
      pose = lerpPose(pose, { armR: [-1.4, 0, 0.5], armL: [-1.2, 0, -0.6], legR: [-0.7, 0, 0.2], legL: [-0.5, 0, -0.3] }, Math.min(1, age * 1.5) * 0.7);
    }
    applyPose(fig, pose);
  }

  // Photographer: exits late, drops the camera at 276, returns last.
  const ph = ctx.photographer;
  const pes = 204.5;
  if (t < pes) {
    ph.root.visible = false;
  } else {
    ph.root.visible = true;
    let px: number, py: number, pz: number;
    if (t < pes + 7) {
      const k = ease01((t - pes) / 7);
      px = lerp(AIRLOCK_POS.x + 5.5, PHOTOGRAPHER_SLOT.x, k);
      py = lerp(0.5, PHOTOGRAPHER_SLOT.y, k);
      pz = lerp(0, PHOTOGRAPHER_SLOT.z, k);
    } else {
      px = PHOTOGRAPHER_SLOT.x + Math.sin(t * 0.35) * 0.1;
      py = PHOTOGRAPHER_SLOT.y + Math.sin(t * 0.45 + 1) * 0.12;
      pz = PHOTOGRAPHER_SLOT.z;
    }
    if (t >= 276) {
      const k = ease01((t - 276) / 12);
      px = lerp(px, AIRLOCK_POS.x + 5.2, k);
      py = lerp(py, 0.6, k);
      if (k >= 0.995) ph.root.visible = false;
    }
    ph.root.position.set(px, py, pz);
    ph.root.rotation.set(0, -Math.PI / 2, 0); // face the crowd (-X)
    const pose = t < 268
      ? mix(float(t * 0.6), { armR: [-1.35, 0, 0.2], armL: [-1.35, 0, -0.2] })
      : float(t * 0.9);
    applyPose(ph, pose);
  }

  // The dropped camera drifts away after 276.
  const dc = ctx.space.dropCam;
  if (t >= 276) {
    dc.visible = true;
    const k = t - 276;
    dc.position.set(86 + k * 0.12, 2.8 + k * 0.05, -2.5 + k * 0.08);
    dc.rotation.set(k * 0.21, k * 0.34, k * 0.13);
  } else {
    dc.visible = false;
  }
}

function updateSpaceCommon(ctx: FilmContext, t: number): void {
  const sp = ctx.space;
  // Sun & light. sunDirection() points TOWARD the sun, so the light sits
  // on the sun side and shines back along -dir.
  const vis = sunVisibility(t);
  const dir = sunDirection(t);
  sp.sunLight.position.copy(dir).multiplyScalar(1200);
  sp.sunLight.target.position.set(0, 0, 0);
  sp.sunLight.intensity = 3.8 * vis + 0.05;
  sp.sunLight.color.copy(sunColorAt(t));
  sp.earthFill.intensity = 0.9 + 0.15 * vis;
  (sp.stars.material as THREE.PointsMaterial).opacity = 0.55 + 0.45 * (1 - vis);

  // Earth & station motion.
  sp.earth.rotation.y = t * 0.004;
  sp.ring.rotation.y = t * 0.02;
  sp.climber.position.y = -5200 + Math.sin(t * 0.02) * 300 - t * 1.2;
  for (const chunk of sp.debris.children) {
    const [bx, by, bz] = chunk.userData.baseRot as [number, number, number];
    const [sx, sy, sz] = chunk.userData.spin as [number, number, number];
    chunk.rotation.set(bx + sx * t, by + sy * t, bz + sz * t);
  }
  // Beacons & airlock lamp.
  ((sp.baseBlink.material as THREE.MeshStandardMaterial).emissiveIntensity) = (t % 2.2) < 0.15 ? 5 : 0.4;
  const lampMat = sp.airlockLamp.material as THREE.MeshStandardMaterial;
  const green = t >= 197 && t < 290.5;
  lampMat.color.setHex(green ? 0x30ff60 : 0xff3020);
  lampMat.emissive.setHex(green ? 0x10ff40 : 0xff2010);
  lampMat.emissiveIntensity = ((t * 1.4) % 1) < 0.6 ? 3 : 1.2;

  // Airlock door: open 197.5-199, close 290.5-292.
  let doorK = 0;
  if (t >= 197.5 && t < 199) doorK = ease01((t - 197.5) / 1.5);
  else if (t >= 199 && t < 290.5) doorK = 1;
  else if (t >= 290.5 && t < 292) doorK = 1 - ease01((t - 290.5) / 1.5);
  sp.airlockDoor.position.y = doorK * 4.4;
  sp.airlockFlood.intensity = t >= 197 && t < 292 ? 90 : 0;
  // The photographer's lamp: on for the session, dead after the first hits.
  let photoK = 0;
  if (t >= 208 && t < 210) photoK = (t - 208) / 2;
  else if (t >= 210 && t < 266) photoK = 1;
  else if (t >= 266 && t < 269) photoK = Math.max(0, 1 - (t - 266) / 3);
  sp.photoLight.intensity = photoK * 60;

  // Zhang + crowd.
  zhangSpaceState(ctx, t);
  crowdState(ctx, t);

  // Muzzle flash & firefly (anchored to his actual drifted position).
  // The firefly is how the shots read from kilometres away; up close the
  // flash mesh does the work, and both stay out of the scope POV's face.
  const pulse = muzzlePulse(t);
  const muzzle = _v1.copy(ctx.zhang.root.position).add(_v2.set(-0.72, 0.62, 0));
  const camDist = ctx.camera.position.distanceTo(muzzle);
  if (pulse > 0.03) {
    sp.muzzleFlash.visible = camDist > 1.4;
    sp.muzzleFlash.position.copy(muzzle).x -= 0.22;
    sp.muzzleFlash.scale.setScalar(0.5 + pulse * 1.1);
    sp.muzzleLight.position.copy(muzzle);
    sp.muzzleLight.intensity = pulse * 9;
    sp.fireflyGlow.visible = camDist > 60;
    sp.fireflyGlow.position.copy(muzzle);
    (sp.fireflyGlow.material as THREE.SpriteMaterial).opacity = pulse;
  } else {
    sp.muzzleFlash.visible = false;
    sp.muzzleLight.intensity = 0;
    sp.fireflyGlow.visible = false;
  }

  // Bullets.
  for (let i = 0; i < sp.bullets.length; i++) {
    const b = sp.bullets[i]!;
    if (bulletPosition(i, t, _v1, sp.bulletStarts, sp.bulletDirs)) {
      b.visible = true;
      b.position.copy(_v1);
      b.rotation.set(t * 2.1 + i, t * 1.3 + i * 0.7, 0);
    } else {
      b.visible = false;
    }
  }

  // Vapor jets & ice: origins track the drifting victims.
  sp.vaporJets.forEach((jet, vi) => {
    const fig = ctx.crowd[VICTIM_SLOTS[vi]!];
    if (fig) jet.origin.copy(fig.root.position).add(_v2.set(0.25, 0.72, 0));
    updateVaporJet(jet, t);
  });
  for (const ice of sp.iceClouds) {
    const vi = CRACKED_VICTIMS[sp.iceClouds.indexOf(ice)]!;
    const fig = ctx.crowd[VICTIM_SLOTS[vi]!];
    if (fig) ice.origin.copy(fig.root.position).add(_v2.set(0.25, 0.72, 0));
    updateVaporJet(ice, Math.min(t, ice.t0 + 24));
    if (t > ice.t0 + 24) {
      // Ice lingers, drifting imperceptibly.
      ice.points.visible = true;
      (ice.points.material as THREE.PointsMaterial).opacity = 0.55;
    }
  }

  // Thruster plume while burning away.
  const burn = t >= 293.5 && t <= 300.5;
  const tmat = sp.thrusterJet.material as THREE.PointsMaterial;
  if (burn) {
    const age = t - 293.5;
    const attr = sp.thrusterJet.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const dirBack = _v2.set(25000, 2370, -26000).normalize().multiplyScalar(-1);
    for (let i = 0; i < arr.length / 3; i++) {
      const s0 = sp.thrusterSeeds[i * 4]!, s1 = sp.thrusterSeeds[i * 4 + 1]!, s2 = sp.thrusterSeeds[i * 4 + 2]!, s3 = sp.thrusterSeeds[i * 4 + 3]!;
      const cycle = 1.6;
      const a = ((age * (0.8 + s3 * 0.6) + s0 * cycle) % cycle);
      const speed = 6 + s1 * 8;
      const spread = a * 0.8;
      arr[i * 3] = ctx.zhang.root.position.x + dirBack.x * (1 + speed * a) + (s1 - 0.5) * spread;
      arr[i * 3 + 1] = ctx.zhang.root.position.y + dirBack.y * (1 + speed * a) + (s2 - 0.5) * spread;
      arr[i * 3 + 2] = ctx.zhang.root.position.z + dirBack.z * (1 + speed * a) + (s0 - 0.5) * spread;
    }
    attr.needsUpdate = true;
    tmat.opacity = Math.min(0.8, age * 2) * (t > 299.5 ? Math.max(0, 1 - (t - 299.5)) : 1);
    sp.thrusterJet.visible = true;
  } else {
    sp.thrusterJet.visible = false;
  }

  // Visors.
  const cleared = t >= VISOR_CLEAR_T;
  if (cleared !== ctx.crowdSuitCleared) {
    ctx.crowdSuit.set({ visor: cleared ? "clear" : "gold" });
    ctx.crowdSuitCleared = cleared;
  }
  VICTIM_SLOTS.forEach((slotIdx, vi) => {
    const suit = ctx.victimSuits[vi]!;
    const cracked = CRACKED_VICTIMS.includes(vi);
    let visor: "gold" | "clear" | "cracked" = "gold";
    if (cracked && t >= IMPACT_TIMES[vi]! + 0.25) visor = "cracked";
    else if (cleared) visor = "clear";
    suit.set({ visor });
    void slotIdx;
  });
}

function placeSunAt(ctx: FilmContext, t: number): void {
  const dir = sunDirection(t);
  ctx.space.sunMesh.position.copy(ctx.camera.position).addScaledVector(dir, 28000);
  ctx.space.sunGlow.position.copy(ctx.camera.position).addScaledVector(dir, 27500);
  const vis = sunVisibility(t);
  (ctx.space.sunGlow.material as THREE.SpriteMaterial).opacity = 0.25 + vis * 0.75;
  (ctx.space.sunMesh.material as THREE.MeshBasicMaterial).color.copy(sunColorAt(t));
}

/* ------------------------------------------------------------------ */
/* Shots                                                                */
/* ------------------------------------------------------------------ */

function buildShots(ctx: FilmContext): Shot<FilmContext>[] {
  const shots: Shot<FilmContext>[] = [];
  const add = (id: string, range: readonly [number, number], fns: Partial<Shot<FilmContext>>) => {
    shots.push({ id, start: range[0], end: range[1], ...fns });
  };

  /* ---- S01 cold open ---- */
  add("coldopen", T.coldOpen, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      context.scene.fog = null;
      setCam(context.camera, 0.3, 90000);
      context.zhang.setClothes(context.zhangSuit.skin.texture);
      context.pistol.visible = false;
      context.scope.visible = false;
    },
    update: ({ context, time }) => {
      updateSpaceCommon(context, time);
      applyCamTrack(context.camera, [
        { t: 0, pos: [5022, 42, 5], look: [4999, 23, 0], fov: 42 },
        { t: 12, pos: [5012, 36, 2.5], look: [4999.5, 25, 0], fov: 38 },
      ], time);
      placeSunAt(context, time);
      setOverlay(context.overlays.fade, 1 - Math.min(1, time / 2.8));
      setOverlay(context.overlays.title, 0);
      setOverlay(context.overlays.endcard, 0);
      setOverlay(context.overlays.scope, 0);
    },
    leave: ({ context }) => setOverlay(context.overlays.fade, 0),
  });

  /* ---- S02 title ---- */
  add("title", T.title, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      setCam(context.camera, 0.3, 90000);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      applyCamTrack(context.camera, [
        { t: 0, pos: [4991.5, 30.4, 0.5], look: [5000, 30.3, 0], fov: 34 },
        { t: 8, pos: [4994.6, 30.3, 0.2], look: [5000, 30.3, 0], fov: 32 },
      ], localTime);
      placeSunAt(context, time);
      const o = fadeEnvelope(time, 12.6, 19.6, 1.6, 1.4);
      setOverlay(context.overlays.title, o);
      setOverlay(context.overlays.fade, 0);
    },
    leave: ({ context }) => setOverlay(context.overlays.title, 0),
  });

  /* ---- S03 hutong ---- */
  add("hutong", T.hutong, {
    enter: ({ context }) => {
      showOnly(context, "hutong");
      context.scene.background = new THREE.Color(0x151a26);
      context.scene.fog = new THREE.Fog(0x151a26, 18, 60);
      setCam(context.camera, 0.05, 300);
      dressGround(context);
    },
    update: ({ context, time, localTime }) => {
      const z = context.zhang;
      // Walk to the red door, then through it.
      const walkT = Math.min(localTime, 6.4);
      const wz = lerp(0.5, -11.4, Math.min(1, walkT / 6.2));
      z.root.position.set(0.35, 0, wz);
      z.root.rotation.set(0, Math.PI, 0);
      if (localTime < 6.3) {
        applyPose(z, walk(localTime * 1.05));
      } else {
        applyPose(z, mix(idle(localTime), { armR: [-0.5, 0, 0.1] }));
        z.root.position.z = lerp(-11.4, -12.6, Math.min(1, (localTime - 6.3) / 2.5));
      }
      // Door swings open 26.2-28.2 (absolute).
      const doorK = ease01((time - 26.2) / 2);
      context.hutong.doorL.rotation.y = -doorK * 1.9;
      context.hutong.doorR.rotation.y = doorK * 1.9;
      context.hutong.doorGlow.intensity = doorK * 12;
      context.hutong.lanternLight.intensity = 8 + Math.sin(time * 7) * 0.9;
      applyCamTrack(context.camera, [
        { t: 0, pos: [1.7, 2.5, 12.5], look: [0.2, 1.8, -12], fov: 42 },
        { t: 6.5, pos: [1.1, 1.9, 4.5], look: [0.1, 1.6, -12.2], fov: 40 },
        { t: 10, pos: [0.8, 1.7, 1.5], look: [0, 1.6, -12.4], fov: 38 },
      ], localTime);
      setOverlay(context.overlays.fade, 0);
    },
  });

  /* ---- S04 room: greeting ---- */
  add("roomGreet", T.roomGreet, {
    enter: ({ context }) => {
      showOnly(context, "room");
      context.scene.background = ROOM_BG;
      context.scene.fog = new THREE.FogExp2(0x0a0806, 0.028);
      setCam(context.camera, 0.05, 120);
      dressGround(context);
      context.room.stonesOnTable.visible = false;
      context.room.clothBundle.visible = false;
    },
    update: ({ context, time, localTime }) => {
      const z = context.zhang;
      const c = context.collector;
      // Zhang enters and crosses to the tea table.
      const zk = ease01(Math.min(1, localTime / 4.5));
      z.root.position.set(lerp(2.9, -1.95, zk), 0, lerp(3.1, 0.95, zk));
      z.root.rotation.set(0, Math.PI + 0.5 - zk * 0.9, 0);
      applyPose(z, localTime < 4.2 ? walk(localTime * 1.0) : mix(idle(time), { neck: [0.05, -0.2, 0] }));
      // Collector: bench -> table, pours, offers the cup.
      const ck = ease01(Math.min(1, Math.max(0, (localTime - 1) / 2.4)));
      c.root.position.set(lerp(3.3, -0.35, ck), 0, lerp(-1.15, 0.35, ck));
      c.root.rotation.set(0, lerp(Math.PI / 2, -Math.PI / 2 - 0.3, ck), 0);
      let cpose: Pose;
      if (localTime < 1) cpose = P.leanBench;
      else if (localTime < 3.4) cpose = walk(localTime);
      else if (localTime < 5.4) cpose = P.pour;
      else cpose = mix(idle(time), P.offer);
      applyPose(c, cpose);
      // Teapot in hand while pouring.
      const pot = context.room.teapot;
      if (localTime >= 3.4 && localTime < 5.6) {
        if (pot.parent !== c.anchors.handR) {
          c.anchors.handR.add(pot);
          pot.position.set(0, -0.02, 0.05);
        }
      } else if (pot.parent !== context.room.group) {
        context.room.group.add(pot);
        pot.position.set(-1.35, 0.78, 0.45);
      }
      // Dust motes drift.
      updateDust(context.room, time);
      applyCamTrack(context.camera, [
        { t: 0, pos: [2.75, 1.35, -0.45], look: [3.6, 1.0, -1.25], fov: 36 },
        { t: 3.2, pos: [2.0, 1.6, 1.9], look: [0.4, 1.1, -0.2], fov: 40 },
        { t: 8, pos: [0.9, 1.68, 2.75], look: [-0.9, 1.05, 0.55], fov: 42 },
        { t: 14, pos: [0.2, 1.62, 2.9], look: [-1.0, 1.05, 0.55], fov: 41 },
      ], localTime);
    },
  });

  /* ---- S05 room: the collection ---- */
  add("roomStory", T.roomStory, {
    enter: ({ context }) => {
      showOnly(context, "room");
      context.scene.background = ROOM_BG;
      context.scene.fog = new THREE.FogExp2(0x0a0806, 0.028);
      setCam(context.camera, 0.05, 120);
      dressGround(context);
    },
    update: ({ context, time, localTime }) => {
      const z = context.zhang;
      const c = context.collector;
      z.root.position.set(-1.95, 0, 0.95);
      z.root.rotation.set(0, Math.PI - 0.4, 0);
      c.root.position.set(-0.3, 0, 0.3);
      c.root.rotation.set(0, -Math.PI / 2 - 0.25, 0);
      // Collector gestures at the cabinets during v04; Zhang toasts during v05.
      let cpose: Pose = mix(idle(time), { neck: [0, -0.4, 0] });
      if (localTime > 2 && localTime < 8) cpose = mix(idle(time), P.pointCab);
      if (localTime > 13.4) cpose = mix(idle(time), P.laugh);
      applyPose(c, cpose);
      let zpose: Pose = mix(idle(time + 3), { neck: [0.04, 0.15, 0] });
      const toastK = fadeEnvelope(localTime, 8, 14.2, 0.8, 0.8);
      zpose = lerpPose(zpose, P.toast, toastK);
      applyPose(z, zpose);
      // The teacup travels to Zhang's hand for the toast.
      const cup = context.room.teacupA;
      if (toastK > 0.5) {
        if (cup.parent !== z.anchors.handR) {
          z.anchors.handR.add(cup);
          cup.position.set(0, 0.01, 0.03);
        }
      } else if (cup.parent !== context.room.group) {
        context.room.group.add(cup);
        cup.position.set(-0.85, 0.78, 0.75);
      }
      updateDust(context.room, time);
      applyCamTrack(context.camera, [
        { t: 0, pos: [1.9, 2.4, -2.5], look: [-1.0, 0.95, 0.6], fov: 40 },
        { t: 8, pos: [0.4, 2.1, -2.2], look: [-1.0, 0.95, 0.6], fov: 38 },
        { t: 16, pos: [-2.9, 1.7, 2.4], look: [-0.6, 1.1, 0.4], fov: 36 },
      ], localTime);
    },
    leave: ({ context }) => {
      // Return the teacup to the table whatever the timeline does next.
      const cup = context.room.teacupA;
      if (cup.parent !== context.room.group) {
        context.room.group.add(cup);
        cup.position.set(-0.85, 0.78, 0.75);
        cup.rotation.set(0, 0, 0);
      }
    },
  });

  /* ---- S06 room: the request ---- */
  add("roomRequest", T.roomRequest, {
    enter: ({ context }) => {
      showOnly(context, "room");
      context.scene.background = ROOM_BG;
      setCam(context.camera, 0.05, 120);
      dressGround(context);
      context.room.stonesOnTable.visible = false;
    },
    update: ({ context, time, localTime }) => {
      const z = context.zhang;
      const c = context.collector;
      z.root.position.set(-1.95, 0, 0.95);
      z.root.rotation.set(0, Math.PI - 0.4, 0);
      applyPose(z, mix(idle(time + 1), { neck: [0.03, 0.1, 0] }));
      // Collector walks to the cabinet, takes the stones, lays them out.
      const goK = ease01(Math.min(1, Math.max(0, (localTime - 6.8) / 1.6)));
      const backK = ease01(Math.min(1, Math.max(0, (localTime - 9.2) / 1.8)));
      const cx = lerp(lerp(-0.3, 1.4, goK), -0.35, backK);
      const cz = lerp(lerp(0.3, -2.6, goK), 0.35, backK);
      c.root.position.set(cx, 0, cz);
      c.root.rotation.set(0, goK > 0.5 && backK < 0.5 ? Math.PI : -Math.PI / 2 - 0.25, 0);
      let cpose: Pose = mix(idle(time), P.rub);
      if (localTime > 6.8 && localTime < 9) cpose = walk(localTime * 1.1);
      else if (localTime >= 9 && localTime < 12.5) cpose = mix(idle(time), { armR: [-1.0, 0, 0.15], armL: [-0.8, 0, -0.2], hips: [0.12, 0, 0] });
      else if (localTime >= 12.5) cpose = mix(idle(time), { armR: [-0.85, 0, 0.1] });
      applyPose(c, cpose);
      // Stones appear one by one with their clunks (absolute 69.6/71/72.4).
      const stones = context.room.stonesOnTable;
      stones.visible = time >= 69.6;
      stones.children.forEach((s, i) => {
        s.visible = time >= [69.6, 71.0, 72.4][i]!;
      });
      updateDust(context.room, time);
      applyCamTrack(context.camera, [
        { t: 0, pos: [0.6, 1.62, 2.3], look: [-2.0, 1.35, 0.9], fov: 34 },
        { t: 6.5, pos: [0.2, 1.55, 3.3], look: [-0.4, 1.0, -1.2], fov: 42 },
        { t: 16, pos: [-0.4, 1.5, 3.1], look: [-0.8, 0.95, 0.2], fov: 40 },
      ], localTime);
    },
  });

  /* ---- S07 room: the price ---- */
  add("roomPrice", T.roomPrice, {
    enter: ({ context }) => {
      showOnly(context, "room");
      context.scene.background = ROOM_BG;
      setCam(context.camera, 0.05, 120);
      dressGround(context);
      context.room.stonesOnTable.visible = true;
      context.room.stonesOnTable.children.forEach((s) => (s.visible = true));
    },
    update: ({ context, time, localTime }) => {
      const z = context.zhang;
      const c = context.collector;
      z.root.position.set(-1.95, 0, 0.95);
      z.root.rotation.set(0, Math.PI - 0.4, 0);
      c.root.position.set(-0.3, 0, 0.3);
      c.root.rotation.set(0, -Math.PI / 2 - 0.25, 0);
      applyPose(c, mix(idle(time), localTime < 6.5 ? P.rub : localTime < 10 ? { neck: [0.1, 0.2, 0], armR: [-0.3, 0, 0.2] } : { neck: [0.16, 0, 0] }));
      // Phone out during the payment beat (83.2-86.5 abs).
      context.phone.visible = time >= 83.2 && time <= 87.5;
      const zpose = context.phone.visible
        ? mix(idle(time + 1), { armR: [-1.05, 0, 0.12], neck: [0.12, 0, 0] })
        : mix(idle(time + 1), { neck: [0.02, 0.08, 0] });
      applyPose(z, zpose);
      updateDust(context.room, time);
      applyCamTrack(context.camera, [
        { t: 0, pos: [-1.7, 1.62, 2.35], look: [-0.15, 1.25, 0.28], fov: 32 },   // collector close
        { t: 5.4, pos: [-1.7, 1.62, 2.35], look: [-0.15, 1.25, 0.28], fov: 32 },  // hold
        { t: 7, pos: [-0.6, 1.66, 2.95], look: [-2.1, 1.35, 0.9], fov: 34 },      // pan to zhang + phone
        { t: 10.5, pos: [-1.6, 1.6, 2.4], look: [-0.2, 1.25, 0.3], fov: 32 },     // embarrassed
        { t: 15, pos: [-1.15, 1.66, 2.75], look: [-2.05, 1.45, 0.92], fov: 30 },  // push on zhang
        { t: 20, pos: [-1.35, 1.62, 2.45], look: [-2.05, 1.47, 0.92], fov: 27 },  // closer
      ], localTime);
    },
  });

  /* ---- S08 room: wrapping up ---- */
  add("roomWrap", T.roomWrap, {
    enter: ({ context }) => {
      showOnly(context, "room");
      context.scene.background = ROOM_BG;
      setCam(context.camera, 0.05, 120);
      dressGround(context);
      const bundle = context.room.clothBundle;
      if (bundle.parent !== context.room.group) context.room.group.add(bundle);
      bundle.position.set(-0.95, 0.78, 0.35);
      bundle.rotation.set(0, 0, 0);
    },
    update: ({ context, time, localTime }) => {
      const z = context.zhang;
      const c = context.collector;
      z.root.position.set(-1.95, 0, 0.95);
      z.root.rotation.set(0, Math.PI - 0.4, 0);
      c.root.position.set(-0.55, 0, 0.35);
      c.root.rotation.set(0, -Math.PI / 2 - 0.4, 0);
      applyPose(c, mix(idle(time), P.benchWork));
      applyPose(z, mix(idle(time + 2), { neck: [0.1, 0, 0] }));
      // Stones into the cloth, then the bundle into Zhang's left hand.
      const stones = context.room.stonesOnTable;
      const bundle = context.room.clothBundle;
      stones.visible = time < 100.5;
      bundle.visible = time >= 100.5;
      if (time >= 101.5) {
        if (bundle.parent !== z.anchors.handL) {
          z.anchors.handL.add(bundle);
          bundle.position.set(0, -0.03, 0.04);
        }
      } else if (bundle.parent !== context.room.group) {
        context.room.group.add(bundle);
        bundle.position.set(-0.95, 0.78, 0.35);
      }
      // Zhang carries it out late in the shot.
      if (localTime > 6) {
        const wk = ease01((localTime - 6) / 6);
        z.root.position.set(lerp(-1.95, 2.7, wk), 0, lerp(0.95, 3.3, wk));
        z.root.rotation.set(0, Math.PI - 0.9 + wk * 0.7, 0);
        applyPose(z, walk(localTime));
      }
      updateDust(context.room, time);
      applyCamTrack(context.camera, [
        { t: 0, pos: [-0.85, 2.55, 0.85], look: [-0.9, 0.75, 0.5], fov: 36 },
        { t: 5, pos: [-0.6, 2.2, 1.4], look: [-0.9, 0.8, 0.5], fov: 38 },
        { t: 10, pos: [2.4, 2.0, 3.2], look: [-1.0, 1.0, 0.3], fov: 44 },
        { t: 14, pos: [3.1, 1.9, 3.3], look: [-0.8, 1.05, 0.4], fov: 44 },
      ], localTime);
      // Act break dip.
      setOverlay(context.overlays.fade, Math.max(0, (time - 109.2) / 0.8) * 0.9);
    },
    leave: ({ context }) => {
      context.room.stonesOnTable.visible = false;
      context.room.clothBundle.visible = false;
      if (context.room.clothBundle.parent !== context.room.group) {
        context.room.group.add(context.room.clothBundle);
        context.room.clothBundle.position.set(-0.95, 0.78, 0.35);
        context.room.clothBundle.rotation.set(0, 0, 0);
      }
    },
  });

  /* ---- S09 workshop ---- */
  add("workshop", T.workshop, {
    enter: ({ context }) => {
      showOnly(context, "workshop");
      context.scene.background = SHOP_BG;
      context.scene.fog = new THREE.FogExp2(0x04050a, 0.05);
      setCam(context.camera, 0.05, 120);
      dressGround(context);
      context.workshop.coreTray.visible = false;
    },
    update: ({ context, time, localTime }) => {
      const z = context.zhang;
      z.root.position.set(0.25, 0, 0.55);
      z.root.rotation.set(0, Math.PI, 0);
      applyPose(z, localTime < 8 ? mix(idle(time), P.operate) : mix(idle(time), { armR: [-0.7, -0.3, 0.1], armL: [-0.4, 0, -0.1] }));
      const cnc = context.workshop.cnc;
      const cutting = time >= 111 && time <= 118.5;
      cnc.spindle.rotation.y = time < 111 ? 0 : cutting ? (time - 111) * 30 : 225;
      cnc.head.position.x = cutting ? 0.1 + Math.sin(time * 2.2) * 0.32 : 0.42;
      cnc.head.position.y = cutting ? 1.95 : 2.15;
      cnc.rod.visible = time < 118.5;
      context.workshop.coreTray.visible = time >= 122.5;
      context.workshop.cutGlow.visible = cutting;
      if (cutting) {
        const g = 0.8 + Math.sin(time * 31) * 0.2;
        context.workshop.cutGlow.scale.setScalar(g);
        context.workshop.cutGlow.position.x = context.workshop.cnc.sparkOrigin.x + context.workshop.cnc.group.position.x + Math.sin(time * 2.2) * 0.32;
      }
      updateSparks(context.workshop, time, cutting);
      applyCamTrack(context.camera, [
        { t: 0, pos: [-2.7, 1.75, 2.4], look: [0.2, 1.35, -0.9], fov: 40 },
        { t: 8, pos: [-0.6, 1.5, 2.9], look: [0.15, 1.25, -1.0], fov: 38 },
        { t: 16, pos: [2.3, 1.6, 2.2], look: [-0.3, 1.15, -0.7], fov: 40 },
      ], localTime);
      setOverlay(context.overlays.fade, Math.max(0, 0.9 - localTime * 1.2));
    },
    leave: ({ context }) => setOverlay(context.overlays.fade, 0),
  });

  /* ---- S10 basement bench ---- */
  add("bench", T.bench, {
    enter: ({ context }) => {
      showOnly(context, "basement");
      context.scene.background = BASEMENT_BG;
      context.scene.fog = new THREE.FogExp2(0x060505, 0.06);
      setCam(context.camera, 0.05, 60);
      dressGround(context);
      context.basement.bundle.closed.visible = true;
      context.basement.bundle.opened.visible = false;
      context.basement.bundle.group.position.set(-1.7, 1.35, -1.95);
      context.trayRaw.visible = true;
      context.trayDone.visible = false;
      context.basement.grit.visible = false;
      // Pliers ride his right hand while he works.
      const pliers = context.basement.pliers;
      context.zhang.anchors.handR.add(pliers);
      pliers.position.set(0, 0.01, 0.04);
      pliers.rotation.set(0, 0, 0);
    },
    update: ({ context, time, localTime }) => {
      const z = context.zhang;
      z.root.position.set(0.1, 0, 1.32);
      z.root.rotation.set(0, Math.PI, 0);
      // Working rhythm: lean in, hands cycling over the tray.
      const cyc = Math.sin(localTime * 2.4);
      applyPose(z, mix(P.benchWork, { armR: [-1.1 + cyc * 0.1, 0, 0.14] }));
      // Completed tray replaces the raw one (process ellipsis).
      context.trayRaw.visible = time < 137.5;
      context.trayDone.visible = time >= 137.5;
      applyCamTrack(context.camera, [
        { t: 0, pos: [0.15, 2.15, 0.1], look: [0.1, 0.85, 0.5], fov: 32 },
        { t: 7, pos: [-0.75, 1.6, -0.35], look: [0.3, 0.85, 0.75], fov: 34 },
        { t: 14, pos: [0.75, 1.7, -0.3], look: [-0.1, 0.85, 0.7], fov: 33 },
      ], localTime);
    },
    leave: ({ context }) => {
      const pliers = context.basement.pliers;
      if (pliers.parent !== context.basement.group) {
        context.basement.group.add(pliers);
        pliers.position.set(0.75, 0.85, 0.25);
        pliers.rotation.set(0, 0.9, 0);
      }
    },
  });

  /* ---- S11 test fire ---- */
  add("testfire", T.testfire, {
    enter: ({ context }) => {
      showOnly(context, "basement");
      context.scene.background = BASEMENT_BG;
      context.scene.fog = new THREE.FogExp2(0x060505, 0.06);
      setCam(context.camera, 0.05, 60);
      dressGround(context);
      context.pistol.visible = true;
      context.trayRaw.visible = false;
      context.trayDone.visible = true;
      context.basement.bundle.closed.visible = true;
      context.basement.bundle.opened.visible = false;
      context.basement.bundle.closed.traverse((o) => {
        if (o.name === "hole") o.visible = false;
      });
    },
    update: ({ context, time, localTime }) => {
      const z = context.zhang;
      z.root.position.set(0.4, 0, 1.15);
      z.root.rotation.set(0, Math.PI + 0.55, 0); // face the bundle in the corner
      // Procedure: load, rack, aim; recoil at each test shot.
      let kick = 0;
      for (const ft of [144.2, 144.8, 145.5, 146.1]) {
        const d = time - ft;
        if (d >= 0 && d < 0.4) kick = Math.max(kick, Math.exp(-d * 16) * 0.06);
      }
      let pose: Pose;
      if (localTime < 1.2) pose = mix(P.benchWork, { armR: [-0.9, 0, 0.12] });
      else if (localTime < 3.4) pose = mix(idle(time), { armR: [-0.85, 0.1, 0.1], armL: [-0.7, -0.2, -0.15], neck: [0.1, 0, 0] });
      else if (time < 147.4) {
        const a = aim(-0.02, 0.12);
        a.armR = [a.armR![0] - kick, a.armR![1], a.armR![2]];
        pose = a;
      } else {
        pose = mix(idle(time), { armR: [-0.5, 0, 0.1], neck: [0.14, 0, 0] });
      }
      applyPose(z, pose);
      // Walk to the bundle and inspect.
      if (time >= 147.6) {
        const wk = ease01((time - 147.6) / 1.6);
        z.root.position.set(lerp(0.4, -0.85, wk), 0, lerp(1.15, -0.9, wk));
        z.root.rotation.set(0, Math.PI + 0.55 + wk * 0.35, 0);
      }
      // Bundle: holes appear after the shots; opened for the inspection.
      const holesAt = 146.4;
      context.basement.bundle.closed.traverse((o) => {
        if (o.name === "hole") o.visible = time >= holesAt;
      });
      const opened = time >= 148.6;
      context.basement.bundle.opened.visible = opened;
      context.basement.bundle.closed.visible = !opened;
      // Grit in the palm for the final look.
      context.grit.visible = time >= 149.4;
      // Muzzle light + smoke.
      let flash = 0;
      for (const ft of [144.2, 144.8, 145.5, 146.1]) {
        const d = time - ft;
        if (d >= 0 && d < 0.14) flash = Math.max(flash, 1 - d / 0.14);
      }
      context.basement.muzzleLight.intensity = flash * 120;
      updateSmoke(context.basement, time);
      applyCamTrack(context.camera, [
        { t: 0, pos: [1.35, 1.62, 2.05], look: [-1.7, 1.3, -1.95], fov: 40 },   // over his shoulder
        { t: 6.5, pos: [1.2, 1.55, 1.85], look: [-1.7, 1.3, -1.95], fov: 38 },
        { t: 8.5, pos: [-0.5, 1.5, 0.1], look: [-1.7, 1.3, -1.95], fov: 38 },
        { t: 12, pos: [-2.55, 1.55, -0.35], look: [-1.1, 1.05, -1.8], fov: 44 },
      ], localTime);
    },
    leave: ({ context }) => {
      context.pistol.visible = false;
      context.grit.visible = false;
    },
  });

  /* ---- S12 reveal ---- */
  add("reveal", T.reveal, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      context.scene.fog = null;
      setCam(context.camera, 0.5, 120000);
      context.zhang.setClothes(context.zhangSuit.skin.texture);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      // Open on the sunlit arc of the limb, then crane up to the station.
      applyCamTrack(context.camera, [
        { t: 0, pos: [400, -1600, 220], look: [-2800, -7600, 0], fov: 46 },
        { t: 4, pos: [350, -900, 180], look: [-1400, -4600, 0], fov: 46 },
        { t: 7, pos: [280, -420, 150], look: [-350, -1500, 0], fov: 45 },
        { t: 9.5, pos: [225, -80, 225], look: [0, 5, 0], fov: 44 },
        { t: 12, pos: [205, -55, 215], look: [0, 8, 0], fov: 43 },
      ], localTime);
      placeSunAt(context, time);
    },
  });

  /* ---- S13 drift ---- */
  add("drift", T.drift, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      setCam(context.camera, 0.3, 120000);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      applyCamTrack(context.camera, [
        { t: 0, pos: [5012, 40, 6], look: [4999, 26, -0.5], fov: 40 },
        { t: 8, pos: [5009, 36, 3], look: [4999.5, 27, 0], fov: 38 },
        { t: 16, pos: [5007, 33.5, 1], look: [5000, 28, 0], fov: 36 },
      ], localTime);
      placeSunAt(context, time);
    },
  });

  /* ---- S14 scope watch ---- */
  add("scopeWatch", T.scopeWatch, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      setCam(context.camera, 0.3, 120000);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      if (localTime < 8) {
        // Telescope POV on the airlock, breathing sway.
        const sway = 0.0006;
        const jx = Math.sin(time * 1.1) * sway * 900;
        const jy = Math.cos(time * 0.9) * sway * 700;
        applyCamTrack(context.camera, [
          { t: 0, pos: [4999.65, 31.5, 0.1], look: [14.8 + jx, 0.6 + jy, 0], fov: 0.6 },
          { t: 8, pos: [4999.65, 31.5, 0.1], look: [14.8 - jx, 0.6 - jy, 0], fov: 0.5 },
        ], localTime);
        setOverlay(context.overlays.scope, Math.min(1, localTime / 0.5));
      } else {
        // The sun sinking onto the Earth's edge.
        const dir = sunDirection(time);
        const eye = new THREE.Vector3(4998.5, 29.2, 0);
        applyCamTrack(context.camera, [
          { t: 8, pos: [eye.x, eye.y, eye.z], look: [eye.x + dir.x * 100, eye.y + dir.y * 100, eye.z + dir.z * 100], fov: 30 },
          { t: 16, pos: [eye.x, eye.y - 0.4, eye.z + 0.6], look: [eye.x + dir.x * 100, eye.y + dir.y * 100 - 0.4, eye.z + dir.z * 100], fov: 26 },
        ], localTime);
        setOverlay(context.overlays.scope, Math.max(0, 1 - (localTime - 8) / 0.4));
      }
      placeSunAt(context, time);
    },
    leave: ({ context }) => setOverlay(context.overlays.scope, 0),
  });

  /* ---- S15 exodus ---- */
  add("exodus", T.exodus, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      setCam(context.camera, 0.3, 120000);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      applyCamTrack(context.camera, [
        { t: 0, pos: [26, 1.6, 18], look: [13, 0.6, 0], fov: 44 },
        { t: 8, pos: [33, -9, 21], look: [40, -3, 0], fov: 44 },
        { t: 16, pos: [46, -13, 25], look: [66, 0.5, 0], fov: 42 },
      ], localTime);
      placeSunAt(context, time);
    },
  });

  /* ---- S16 lineup ---- */
  add("lineup", T.lineup, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      setCam(context.camera, 0.3, 120000);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      if (localTime < 8) {
        // The photographer's framing: the row with the station behind.
        applyCamTrack(context.camera, [
          { t: 0, pos: [96, 3.8, 2.5], look: [76, 2.2, 0], fov: 36 },
          { t: 8, pos: [94, 3.2, -1], look: [76, 2.3, 0], fov: 34 },
        ], localTime);
        setOverlay(context.overlays.scope, 0);
      } else {
        // Zhang's scope finds the front row.
        const k = (localTime - 8) / 8;
        const jx = Math.sin(time * 1.3) * 0.35;
        const jy = Math.cos(time * 1.05) * 0.3;
        applyCamTrack(context.camera, [
          { t: 8, pos: [4999.65, 31.5, 0], look: [78 + jx, 2.6 + jy, 0], fov: 0.4 },
          { t: 16, pos: [4999.65, 31.5, 0], look: [78 - jx * 0.4, 2.6 - jy * 0.4, 0.4], fov: 0.2 },
        ], localTime);
        setOverlay(context.overlays.scope, Math.min(1, (localTime - 8) / 0.5));
        void k;
      }
      placeSunAt(context, time);
    },
    leave: ({ context }) => setOverlay(context.overlays.scope, 0),
  });

  /* ---- S17 preparation ---- */
  add("prep", T.prep, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      setCam(context.camera, 0.3, 120000);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      const zr = context.zhang.root.position;
      applyCamTrack(context.camera, [
        { t: 0, pos: [zr.x + 3.3, zr.y + 1.9, zr.z + 2.9], look: [zr.x - 0.3, zr.y + 1.15, zr.z], fov: 35 },
        { t: 5, pos: [zr.x + 2.7, zr.y + 1.5, zr.z + 2.3], look: [zr.x - 0.35, zr.y + 1.1, zr.z + 0.1], fov: 34 },
        { t: 9, pos: [zr.x + 1.7, zr.y + 1.7, zr.z - 2.9], look: [zr.x - 0.3, zr.y + 1.15, zr.z], fov: 35 },
        { t: 13, pos: [zr.x + 2.9, zr.y + 1.3, zr.z - 1.8], look: [zr.x - 0.3, zr.y + 1.1, zr.z], fov: 33 },
        { t: 16, pos: [zr.x + 3.5, zr.y + 1.6, zr.z + 1.1], look: [zr.x - 0.35, zr.y + 1.15, zr.z], fov: 35 },
      ], localTime);
      placeSunAt(context, time);
    },
  });

  /* ---- S18 volley ---- */
  add("volley", T.volley, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      setCam(context.camera, 0.3, 120000);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      if (localTime < 2.5) {
        // Scope POV on the first target; recoil kicks the view.
        let kick = 0;
        for (const ft of FIRE_TIMES) {
          const d = time - ft;
          if (d >= 0 && d < 0.3) kick = Math.max(kick, Math.exp(-d * 18) * 0.5);
        }
        applyCamTrack(context.camera, [
          { t: 0, pos: [4999.65, 31.5, 0], look: [78, 2.6 + kick * 3, 0], fov: 0.2 },
          { t: 2.5, pos: [4999.65, 31.5, 0], look: [78, 2.6 + kick * 3, 0], fov: 0.19 },
        ], localTime);
        setOverlay(context.overlays.scope, Math.min(1, localTime / 0.3));
      } else if (localTime < 5) {
        // Profile: the silent flashes.
        const zr = context.zhang.root.position;
        applyCamTrack(context.camera, [
          { t: 2.5, pos: [zr.x + 1.1, zr.y + 1.45, zr.z + 5.2], look: [zr.x - 0.6, zr.y + 1.1, zr.z], fov: 32 },
          { t: 5, pos: [zr.x + 0.9, zr.y + 1.3, zr.z + 4.0], look: [zr.x - 0.6, zr.y + 1.1, zr.z], fov: 30 },
        ], localTime);
        setOverlay(context.overlays.scope, 0);
      } else if (localTime < 7.5) {
        // From the crowd: a firefly in the dark.
        applyCamTrack(context.camera, [
          { t: 5, pos: [82, 2.6, 8], look: [3000, 26, 0], fov: 24 },
          { t: 7.5, pos: [82.5, 2.8, 6.5], look: [3000, 26, 0], fov: 22 },
        ], localTime);
      } else {
        // Close profile for the last volley.
        const zr = context.zhang.root.position;
        applyCamTrack(context.camera, [
          { t: 7.5, pos: [zr.x + 1.1, zr.y + 1.35, zr.z - 3.4], look: [zr.x - 0.6, zr.y + 1.15, zr.z], fov: 29 },
          { t: 10, pos: [zr.x + 0.9, zr.y + 1.3, zr.z - 2.6], look: [zr.x - 0.6, zr.y + 1.15, zr.z], fov: 27 },
        ], localTime);
      }
      placeSunAt(context, time);
    },
    leave: ({ context }) => setOverlay(context.overlays.scope, 0),
  });

  /* ---- S19 flight ---- */
  add("flight", T.flight, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      setCam(context.camera, 0.3, 120000);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      if (localTime < 1.2) {
        const zr = context.zhang.root.position;
        applyCamTrack(context.camera, [
          { t: 0, pos: [zr.x + 2.2, zr.y + 1.3, zr.z - 1.8], look: [zr.x - 0.5, zr.y + 1.15, zr.z], fov: 26 },
          { t: 1.2, pos: [zr.x + 2.0, zr.y + 1.3, zr.z - 1.5], look: [zr.x - 0.5, zr.y + 1.15, zr.z], fov: 26 },
        ], localTime);
      } else if (localTime < 6.5) {
        // Riding beside the last volley, the night Earth far below.
        const bi = 27;
        const bt = Math.min(Math.max(time, FIRE_TIMES[bi]!), FIRE_TIMES[bi]! + 9.8);
        const bp = new THREE.Vector3();
        bulletPosition(bi, bt, bp, context.space.bulletStarts, context.space.bulletDirs);
        const wob = Math.sin(time * 0.8) * 0.1;
        applyCamTrack(context.camera, [
          { t: 1.2, pos: [bp.x + 1.9, bp.y + 1.6 + wob, bp.z + 1.3], look: [bp.x - 0.6, bp.y - 1.0, bp.z - 0.1], fov: 40 },
          { t: 6.5, pos: [bp.x + 1.5, bp.y + 1.3, bp.z + 1.0], look: [bp.x - 0.6, bp.y - 0.9, bp.z - 0.1], fov: 38 },
        ], localTime);
      } else {
        // The row, already blooming.
        applyCamTrack(context.camera, [
          { t: 6.5, pos: [96, 4.2, -7.5], look: [77, 2.4, 0], fov: 30 },
          { t: 10, pos: [93, 3.6, -5], look: [77, 2.5, 0], fov: 28 },
        ], localTime);
      }
      placeSunAt(context, time);
    },
  });

  /* ---- S20 impact ---- */
  add("impact", T.impact, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      setCam(context.camera, 0.3, 120000);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      if (localTime < 4.5) {
        // Close on the cracked visor, tracking the drifting victim.
        const v = context.crowd[VICTIM_SLOTS[2]!]!.root.position;
        applyCamTrack(context.camera, [
          { t: 0, pos: [v.x + 2.7, v.y + 1.6, v.z + 2.0], look: [v.x, v.y + 1.1, v.z], fov: 26 },
          { t: 4.5, pos: [v.x + 2.3, v.y + 1.45, v.z + 1.6], look: [v.x, v.y + 1.1, v.z], fov: 24 },
        ], localTime);
      } else if (localTime < 13) {
        // Wide: thrusters everywhere, dragging the hit ones home.
        applyCamTrack(context.camera, [
          { t: 4.5, pos: [91, 6.5, 17], look: [77, 2.4, 0], fov: 36 },
          { t: 13, pos: [97, 8.5, 23], look: [74, 2.2, 0], fov: 38 },
        ], localTime);
      } else if (localTime < 26.5) {
        // The airlock swallows them; the door seals.
        applyCamTrack(context.camera, [
          { t: 13, pos: [38, 4.5, 25], look: [44, 1, 0], fov: 44 },
          { t: 20, pos: [30, 3.5, 16], look: [26, 0.5, 0], fov: 40 },
          { t: 26.5, pos: [26, 3, 11], look: [15.2, 0.8, 0], fov: 37 },
        ], localTime);
      } else {
        // Empty space; one dropped camera tumbling.
        applyCamTrack(context.camera, [
          { t: 26.5, pos: [92, 4.6, 8], look: [87.6, 3.5, -1.3], fov: 28 },
          { t: 28, pos: [91, 4.3, 7], look: [87.6, 3.5, -1.3], fov: 27 },
        ], localTime);
      }
      placeSunAt(context, time);
    },
  });

  /* ---- S21 leave ---- */
  add("leave", T.leave, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      setCam(context.camera, 0.3, 120000);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      // Static camera: he burns away and shrinks toward the base speck.
      const zr = context.zhang.root.position;
      applyCamTrack(context.camera, [
        { t: 0, pos: [4991, 32.4, 16.5], look: [zr.x, zr.y + 1.0, zr.z], fov: 34 },
        { t: 7, pos: [4991.5, 32.3, 15.5], look: [zr.x, zr.y + 1.0, zr.z], fov: 33 },
        { t: 14, pos: [4992, 32.2, 14.5], look: [zr.x, zr.y + 1.0, zr.z], fov: 32 },
      ], localTime);
      placeSunAt(context, time);
    },
  });

  /* ---- S22 calm ---- */
  add("calm", T.calm, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      setCam(context.camera, 0.3, 120000);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      // Above and behind him: a lone speck drifting over the night Earth.
      const z = context.zhang.root.position;
      applyCamTrack(context.camera, [
        { t: 0, pos: [z.x + 9, z.y + 15, z.z + 11], look: [z.x - 7, z.y - 11, z.z - 8], fov: 38 },
        { t: 16, pos: [z.x + 7, z.y + 13, z.z + 9], look: [z.x - 9, z.y - 14, z.z - 10], fov: 36 },
      ], localTime);
      placeSunAt(context, time);
    },
  });

  /* ---- S23 endcard ---- */
  add("endcard", T.endcard, {
    enter: ({ context }) => {
      showOnly(context, "space");
      context.scene.background = SPACE_BG;
      setCam(context.camera, 0.3, 120000);
    },
    update: ({ context, time, localTime }) => {
      updateSpaceCommon(context, time);
      const z = context.zhang.root.position;
      applyCamTrack(context.camera, [
        { t: 0, pos: [z.x + 6.5, z.y + 12, z.z + 8.5], look: [z.x - 10, z.y - 15, z.z - 11], fov: 35 },
        { t: 12, pos: [z.x + 5.5, z.y + 10.5, z.z + 7.5], look: [z.x - 11, z.y - 17, z.z - 12], fov: 34 },
      ], localTime);
      placeSunAt(context, time);
      setOverlay(context.overlays.fade, Math.min(1, Math.max(0, (localTime - 0.5) / 4)));
      setOverlay(context.overlays.endcard, fadeEnvelope(time, 327, 333.4, 1.5, 1.2));
    },
    leave: ({ context }) => {
      setOverlay(context.overlays.fade, 1);
    },
  });

  return shots;
}

/* ------------------------------------------------------------------ */
/* Per-set animated details                                             */
/* ------------------------------------------------------------------ */

function updateDust(room: RoomSet, t: number): void {
  const attr = room.dust.geometry.getAttribute("position") as THREE.BufferAttribute;
  const arr = attr.array as Float32Array;
  for (let i = 0; i < arr.length / 3; i++) {
    arr[i * 3] = room.dustBase[i * 3]! + Math.sin(t * 0.22 + i * 1.3) * 0.05;
    arr[i * 3 + 1] = room.dustBase[i * 3 + 1]! + Math.sin(t * 0.15 + i * 2.1) * 0.06;
    arr[i * 3 + 2] = room.dustBase[i * 3 + 2]! + Math.cos(t * 0.18 + i * 0.7) * 0.05;
  }
  attr.needsUpdate = true;
}

function updateSparks(ws: WorkshopSet, t: number, active: boolean): void {
  const attr = ws.sparks.geometry.getAttribute("position") as THREE.BufferAttribute;
  const arr = attr.array as Float32Array;
  const n = arr.length / 3;
  if (!active) {
    ws.sparks.visible = false;
    return;
  }
  ws.sparks.visible = true;
  for (let i = 0; i < n; i++) {
    const phase = ws.sparkSeed[i * 4]!;
    const angle = ws.sparkSeed[i * 4 + 1]! * Math.PI * 2;
    const speed = 0.6 + ws.sparkSeed[i * 4 + 2]! * 1.8;
    const life = 0.5 + ws.sparkSeed[i * 4 + 3]! * 0.4;
    const a = ((t * (1 / life) + phase) % 1) * life;
    const vx = Math.cos(angle) * speed;
    const vz = Math.sin(angle) * speed * 0.6;
    const vy = 1.2 + ws.sparkSeed[i * 4 + 1]! * 1.4;
    arr[i * 3] = vx * a;
    arr[i * 3 + 1] = vy * a - 4.5 * a * a;
    arr[i * 3 + 2] = vz * a;
  }
  attr.needsUpdate = true;
}

function updateSmoke(bs: BasementSet, t: number): void {
  const t0 = 146.15;
  const age = t - t0;
  const mat = bs.smoke.material as THREE.PointsMaterial;
  if (age < 0 || age > 6) {
    mat.opacity = 0;
    bs.smoke.visible = false;
    return;
  }
  bs.smoke.visible = true;
  const attr = bs.smoke.geometry.getAttribute("position") as THREE.BufferAttribute;
  const arr = attr.array as Float32Array;
  for (let i = 0; i < arr.length / 3; i++) {
    const s0 = bs.smokeSeed[i * 4]!, s1 = bs.smokeSeed[i * 4 + 1]!, s2 = bs.smokeSeed[i * 4 + 2]!, s3 = bs.smokeSeed[i * 4 + 3]!;
    const a = Math.max(0, age - s3 * 1.2);
    arr[i * 3] = (s0 - 0.5) * 0.5 + a * (0.14 + s1 * 0.1);
    arr[i * 3 + 1] = (s1 - 0.5) * 0.3 + a * (0.1 + s2 * 0.08);
    arr[i * 3 + 2] = (s2 - 0.5) * 0.4 - a * 0.05;
  }
  attr.needsUpdate = true;
  mat.opacity = Math.min(0.4, age * 0.6) * Math.max(0, 1 - age / 6);
}

export { DURATION };
