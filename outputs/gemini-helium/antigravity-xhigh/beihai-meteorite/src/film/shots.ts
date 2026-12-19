import * as THREE from "three";
import {
  easeInOutCubic,
  lerp,
  segmentProgress,
  smoothstep,
  type Shot,
} from "@agentbench/cinematic-player";
import { applyPose, float as floatPose, lerpPose, walk } from "@agentbench/voxel-kit";
import {
  BASEMENT_SHOT_TIMES,
  BULLET_FLIGHT_START,
  BULLET_IMPACT_START,
  COLD_OPEN_FLASH_TIME,
  easeOutCubic,
  LOCATOR_BEEP_TIMES,
  METEORITE_PLACE_TIMES,
  ORBIT_MAG_SWAP_1,
  ORBIT_MAG_SWAP_2,
  ORBIT_SHOT_TIMES,
  PHONE_PAY_TIME,
  pulseDecay,
  SAFE_OPEN_TIME,
  TEACUP_RAISE_TIME,
  TEACUP_SET_TIME,
  THRUSTER_PANIC_TIME,
  VISOR_CRACK_TIME,
  ZHANG_DEPART_BURN_TIME,
} from "../config";
import {
  poseGestureTalk,
  poseHoldScope,
  poseInspectBench,
  poseOneHandAim,
  poseRaiseTeacup,
  poseRemoveGauntlet,
  poseStandCalm,
  poseZeroGAim,
  poseZeroGPanic,
} from "../characters/cast";
import type { CourtyardWorld } from "../scenes/courtyard";
import type { WorkshopWorld } from "../scenes/workshop";
import type { BasementWorld } from "../scenes/basement";
import type { BaseCabinWorld } from "../scenes/baseCabin";
import type { OrbitWorld } from "../scenes/orbit";
import type { OverlayElements } from "./overlays";
import { updateOverlays } from "./overlays";

export interface FilmContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  courtyard: CourtyardWorld;
  workshop: WorkshopWorld;
  basement: BasementWorld;
  baseCabin: BaseCabinWorld;
  orbit: OrbitWorld;
  overlays: OverlayElements;
}

type WorldName = "courtyard" | "workshop" | "basement" | "baseCabin" | "orbit";

const dummy = new THREE.Object3D();
const tmpVec = new THREE.Vector3();
const tmpVecB = new THREE.Vector3();

function showWorld(ctx: FilmContext, active: WorldName): void {
  ctx.courtyard.group.visible = active === "courtyard";
  ctx.workshop.group.visible = active === "workshop";
  ctx.basement.group.visible = active === "basement";
  ctx.baseCabin.group.visible = active === "baseCabin";
  ctx.orbit.group.visible = active === "orbit";

  if (active === "courtyard") {
    ctx.scene.background = new THREE.Color(0x120d0a);
    ctx.scene.fog = new THREE.FogExp2(0x140e0b, 0.055);
    ctx.renderer.toneMappingExposure = 1.12;
  } else if (active === "workshop") {
    ctx.scene.background = new THREE.Color(0x0c131b);
    ctx.scene.fog = new THREE.FogExp2(0x0d151e, 0.045);
    ctx.renderer.toneMappingExposure = 1.08;
  } else if (active === "basement") {
    ctx.scene.background = new THREE.Color(0x0b0b0c);
    ctx.scene.fog = new THREE.FogExp2(0x0d0c0b, 0.075);
    ctx.renderer.toneMappingExposure = 1.06;
  } else if (active === "baseCabin") {
    ctx.scene.background = new THREE.Color(0x06090f);
    ctx.scene.fog = null;
    ctx.renderer.toneMappingExposure = 1.04;
  } else {
    ctx.scene.background = new THREE.Color(0x020308);
    ctx.scene.fog = null;
    ctx.renderer.toneMappingExposure = 1.12;
  }
}

function setCam(
  cam: THREE.PerspectiveCamera,
  px: number,
  py: number,
  pz: number,
  tx: number,
  ty: number,
  tz: number,
  fov = 44,
): void {
  cam.position.set(px, py, pz);
  cam.fov = fov;
  cam.updateProjectionMatrix();
  cam.lookAt(tx, ty, tz);
}

function animateDust(world: CourtyardWorld, time: number): void {
  const count = world.dustMotes.count;
  for (let i = 0; i < count; i++) {
    const bx = world.dustBase[i * 3 + 0]!;
    const by = world.dustBase[i * 3 + 1]!;
    const bz = world.dustBase[i * 3 + 2]!;
    dummy.position.set(
      bx + Math.sin(time * 0.25 + i) * 0.22,
      by + Math.sin(time * 0.18 + i * 1.7) * 0.14,
      bz + Math.cos(time * 0.22 + i * 0.9) * 0.18,
    );
    const s = 0.65 + 0.35 * Math.sin(time * 1.4 + i);
    dummy.scale.setScalar(s);
    dummy.rotation.set(time * 0.2 + i, time * 0.15, 0);
    dummy.updateMatrix();
    world.dustMotes.setMatrixAt(i, dummy.matrix);
  }
  world.dustMotes.instanceMatrix.needsUpdate = true;
}

/** Update shared orbital sun/earth/station/crew base state purely from absolute time. */
function updateOrbitBase(ctx: FilmContext, time: number, sunsetProgress: number): void {
  const o = ctx.orbit;
  o.earthGroup.rotation.y = time * 0.004;
  o.cloudLayer.rotation.y = time * 0.007;
  o.stationWheel.rotation.z = time * 0.042;
  o.dockGroup.rotation.z = 0.18 + Math.sin(time * 0.02) * 0.02;

  // Sun descends behind voxel Earth horizon as sunsetProgress goes 0 -> 1
  const sunY = lerp(24, -18, sunsetProgress);
  const sunX = lerp(-24, -12, sunsetProgress);
  o.sunGroup.position.set(sunX, sunY, 215);

  if (sunsetProgress < 0.65) {
    const t = smoothstep(sunsetProgress / 0.65);
    o.sunLight.color.setRGB(1.0, lerp(0.96, 0.72, t), lerp(0.88, 0.42, t));
    o.sunLight.intensity = lerp(3.2, 2.35, t);
    o.rimLight.color.setHex(0xff9b4d);
    o.rimLight.intensity = lerp(0.65, 1.35, t);
  } else {
    const t = smoothstep((sunsetProgress - 0.65) / 0.35);
    o.sunLight.color.setRGB(lerp(1.0, 0.36, t), lerp(0.72, 0.56, t), lerp(0.42, 0.92, t));
    o.sunLight.intensity = lerp(2.35, 1.15, t);
    o.rimLight.color.setHex(0x6da8f0);
    o.rimLight.intensity = lerp(1.35, 0.95, t);
  }
  o.sunLight.position.set(sunX * 1.4, Math.max(-8, sunY + 18), 95);

  // Subtle default reset on transient FX
  o.muzzleFlash.visible = false;
  o.muzzleGlow.intensity = 0;
  o.zhangFloatingScope.visible = false;
  o.zhangSpareMag.visible = false;
  o.zhangPlume.visible = false;
  o.zhangPistolBare.visible = false;
  o.zhangPistolScoped.visible = false;

  // Hide bullets/vapor/blood off-screen unless actively animating in their shot window
  dummy.scale.setScalar(0);
  dummy.position.set(0, -500, 0);
  dummy.updateMatrix();
  if (time < 265.0 || time > 279.0) {
    for (let i = 0; i < 30; i++) o.bullets.setMatrixAt(i, dummy.matrix);
    o.bullets.instanceMatrix.needsUpdate = true;
  }
  if (time < BULLET_IMPACT_START || time > 298.5) {
    for (let i = 0; i < o.vaporCloud.count; i++) o.vaporCloud.setMatrixAt(i, dummy.matrix);
    o.vaporCloud.instanceMatrix.needsUpdate = true;
  }
  if (time < VISOR_CRACK_TIME || time > 298.5) {
    for (let i = 0; i < o.bloodIce.count; i++) o.bloodIce.setMatrixAt(i, dummy.matrix);
    o.bloodIce.instanceMatrix.needsUpdate = true;
  }
  if (time < 199.0 || time > 208.0) {
    for (let i = 0; i < o.airlockMist.count; i++) o.airlockMist.setMatrixAt(i, dummy.matrix);
    o.airlockMist.instanceMatrix.needsUpdate = true;
  }
}

function updateCrewFormation(
  o: OrbitWorld,
  time: number,
  emergeProgress: number,
  clearVisorProgress: number,
  impactTime: number | null,
  panicTime: number | null,
): void {
  const airlockOrigin = tmpVec.set(0, -0.5, 41.2);
  for (const m of o.crew) {
    const stagger = Math.min(1, Math.max(0, (emergeProgress - m.index * 0.035) / 0.45));
    const e = easeOutCubic(stagger);
    m.figure.root.visible = emergeProgress > 0.005;

    let x = lerp(airlockOrigin.x, m.homePos.x, e);
    let y = lerp(airlockOrigin.y, m.homePos.y, e) + Math.sin(time * 0.55 + m.index * 1.3) * 0.08;
    let z = lerp(airlockOrigin.z, m.homePos.z, e);

    // Subtle zero-G drift while waiting for rear rows
    if (stagger >= 1 && impactTime === null) {
      x += Math.sin(time * 0.32 + m.index) * 0.04;
      y += Math.cos(time * 0.41 + m.index * 0.7) * 0.05;
    }

    // Impact knockback on the 5 struck attendees
    if (impactTime !== null && m.isHit) {
      const dt = Math.max(0, impactTime);
      z += Math.min(1.8, dt * 0.24);
      y += (m.index === 7 ? 0.32 : -0.18) * Math.min(1, dt * 0.35);
      x += (m.slot - 2) * 0.14 * Math.min(1, dt * 0.3);
      m.figure.root.rotation.set(
        Math.min(0.85, dt * 0.16) * (m.index % 2 === 0 ? -1 : 1),
        Math.PI + Math.sin(dt * 0.5 + m.index) * 0.25,
        Math.min(0.6, dt * 0.12) * (m.slot % 2 === 0 ? 1 : -1),
      );
    } else {
      m.figure.root.rotation.set(0, Math.PI, 0);
    }

    // Panic thruster escape back into the airlock!
    if (panicTime !== null) {
      const pt = smoothstep(Math.min(1, panicTime / 6.2));
      const delay = m.isHit ? 0.22 : 0.0;
      const pp = smoothstep(Math.max(0, (pt - delay) / (1 - delay)));
      x = lerp(x, airlockOrigin.x + (m.slot - 2.5) * 0.25, pp);
      y = lerp(y, airlockOrigin.y + (m.row - 1) * 0.35, pp);
      z = lerp(z, airlockOrigin.z + 1.8, pp);
      m.thrusterPlume.visible = !m.isHit && pp > 0.04 && pp < 0.92;
      m.thrusterPlume.scale.set(1, 1, 0.7 + 0.6 * Math.sin(time * 32 + m.index));
      m.figure.root.rotation.y = Math.PI + pp * (m.isHit ? 0.5 : Math.PI * 0.95);
    } else {
      m.thrusterPlume.visible = false;
    }

    m.figure.root.position.set(x, y, z);

    // Visor state transition: tinted -> clear -> crackedBlood (for center VIP after 282.5!)
    if (time >= VISOR_CRACK_TIME && m.isHit) {
      o.setCrewVisor(m, "crackedBlood");
    } else if (clearVisorProgress > m.index * 0.045 + 0.05) {
      o.setCrewVisor(m, "clear");
    } else {
      o.setCrewVisor(m, "tinted");
    }

    // Panic wide-mouth face expression ("陨石雨！")
    o.setCrewPanic(m, time >= 288.2 && !m.isCenterVip);

    // Poses
    if (impactTime !== null && m.isHit) {
      applyPose(m.figure, poseZeroGPanic(time, m.index));
    } else if (panicTime !== null) {
      applyPose(m.figure, poseZeroGPanic(time * 1.1, m.index + 5));
    } else {
      applyPose(m.figure, lerpPose(floatPose(time * 0.7 + m.index), poseStandCalm(time, 0, 0), m.row === 0 ? 0.45 : 0.25));
    }
  }
}

function setAirlockState(o: OrbitWorld, openAmount: number, green: boolean, mistProgress: number): void {
  const slide = easeInOutCubic(openAmount) * 1.95;
  o.airlockDoorL.position.x = -0.92 - slide;
  o.airlockDoorR.position.x = 0.92 + slide;
  if (green) {
    o.airlockBeaconMat.color.setHex(0x36ff8c);
    o.airlockBeaconMat.emissive.setHex(0x28ff7c);
  } else {
    o.airlockBeaconMat.color.setHex(0xff3b30);
    o.airlockBeaconMat.emissive.setHex(0xff2b20);
  }

  if (mistProgress > 0 && mistProgress < 1) {
    const count = o.airlockMist.count;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const spread = (0.6 + (i % 5) * 0.35) * easeOutCubic(mistProgress);
      dummy.position.set(
        Math.cos(a) * spread * 2.2,
        -1.0 + Math.sin(a) * spread * 1.9,
        40.8 - mistProgress * (4.0 + (i % 4) * 1.5),
      );
      dummy.scale.setScalar((1 - mistProgress) * (0.6 + (i % 3) * 0.45));
      dummy.rotation.set(mistProgress * 2, i, mistProgress);
      dummy.updateMatrix();
      o.airlockMist.setMatrixAt(i, dummy.matrix);
    }
    o.airlockMist.instanceMatrix.needsUpdate = true;
  }
}

function placeMuzzleFlashAtGun(o: OrbitWorld, gun: THREE.Object3D, intensity: number): void {
  if (intensity <= 0.01) {
    o.muzzleFlash.visible = false;
    o.muzzleGlow.intensity = 0;
    return;
  }
  o.zhang.root.updateMatrixWorld(true);
  tmpVec.set(0, 0.85, 4.6);
  gun.localToWorld(tmpVec);
  o.muzzleFlash.visible = true;
  o.muzzleFlash.position.copy(tmpVec);
  o.muzzleFlash.scale.setScalar(0.55 + intensity * 1.15);
  o.muzzleFlash.rotation.set(intensity * 2.5, intensity * 3.1, 0);
  o.muzzleGlow.position.copy(tmpVec);
  o.muzzleGlow.intensity = intensity * 14.0;
}

function updateImpactVaporAndBlood(o: OrbitWorld, time: number): void {
  const dt = time - BULLET_IMPACT_START;
  if (dt >= 0 && time <= 298.5) {
    const count = o.vaporCloud.count;
    for (let i = 0; i < count; i++) {
      const sx = o.vaporSeeds[i * 4 + 0]!;
      const sy = o.vaporSeeds[i * 4 + 1]!;
      const sz = o.vaporSeeds[i * 4 + 2]!;
      const sp = o.vaporSeeds[i * 4 + 3]!;
      // First 56 cubes burst from the exploded thruster pack between Row 1 and Row 2!
      if (i < 56) {
        const delay = 0.7;
        const t = Math.max(0, dt - delay);
        const rad = t * sp * 1.35;
        dummy.position.set(-0.6 + sx * rad * 2.4, 0.95 + sy * rad * 2.1, 33.1 + sz * rad * 1.9);
        const s = t > 0 ? Math.max(0.01, (0.7 + t * 0.35) * (1 - Math.max(0, t - 6) / 9)) : 0;
        dummy.scale.setScalar(s);
      } else {
        // Oxygen jets venting silently from the 5 stricken suits!
        const victim = [1, 2, 3, 4, 7][i % 5]!;
        const m = o.crew[victim]!;
        const jetT = Math.max(0, dt - (victim % 3) * 0.14);
        const dist = (jetT * sp * 0.9) % 2.6;
        dummy.position.set(
          m.figure.root.position.x + sx * 0.55 + (victim % 2 === 0 ? -0.15 : 0.15),
          m.figure.root.position.y + 1.1 + sy * 0.45,
          m.figure.root.position.z - 0.35 - dist * 0.9,
        );
        dummy.scale.setScalar(jetT > 0 ? Math.max(0.01, (0.35 + dist * 0.25) * (1 - dist / 2.9)) : 0);
      }
      dummy.rotation.set(dt * 0.4 + i, i * 0.7, dt * 0.2);
      dummy.updateMatrix();
      o.vaporCloud.setMatrixAt(i, dummy.matrix);
    }
    o.vaporCloud.instanceMatrix.needsUpdate = true;
  }

  // Sparkling crimson-pink frozen blood crystals drifting from VIP-2 cracked visor
  const bdt = time - VISOR_CRACK_TIME;
  if (bdt >= 0 && time <= 298.5) {
    const vip = o.crew[2]!;
    const originX = vip.figure.root.position.x;
    const originY = vip.figure.root.position.y + 1.48;
    const originZ = vip.figure.root.position.z - 0.28;
    for (let i = 0; i < o.bloodIce.count; i++) {
      const bx = o.bloodSeeds[i * 4 + 0]!;
      const by = o.bloodSeeds[i * 4 + 1]!;
      const bz = o.bloodSeeds[i * 4 + 2]!;
      const bsp = o.bloodSeeds[i * 4 + 3]!;
      const rad = easeOutCubic(Math.min(1, bdt / 4.2)) * bsp * 1.45;
      dummy.position.set(originX + bx * rad, originY + by * rad, originZ + bz * rad);
      const s = Math.max(0.01, (0.7 + Math.sin(bdt * 3 + i) * 0.25) * (1 - Math.max(0, bdt - 9) / 7));
      dummy.scale.setScalar(s);
      dummy.rotation.set(bdt * 0.6 + i, bdt * 0.5, i);
      dummy.updateMatrix();
      o.bloodIce.setMatrixAt(i, dummy.matrix);
    }
    o.bloodIce.instanceMatrix.needsUpdate = true;
  }
}

export function createFilmShots(): Shot<FilmContext>[] {
  const shots: Shot<FilmContext>[] = [
    // ==================== ACT 0: COLD OPEN (0–20 s) ====================
    {
      id: "s01-cold-open-earth",
      start: 0.0,
      end: 9.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, 0.28 + progress * 0.06);
        ctx.orbit.zhang.root.position.set(0, 0, 0);
        ctx.orbit.zhang.root.rotation.set(0, 0.12, 0);
        ctx.orbit.zhang.setClothes(ctx.orbit.zhangSuitTinted.texture);
        ctx.orbit.zhangPistolScoped.visible = true;
        applyPose(ctx.orbit.zhang, poseZeroGAim(time, 0.05, 0.0, 0));
        updateCrewFormation(ctx.orbit, time, 0, 0, null, null);
        setAirlockState(ctx.orbit, 0, false, 0);
        // Camera positions Zhang cleanly on the RIGHT third, leaving left sky clear for poster title!
        setCam(
          ctx.camera,
          lerp(1.55, 1.18, progress),
          lerp(1.62, 1.54, progress),
          lerp(-3.55, -2.95, progress),
          1.05,
          0.92,
          5.0,
          48,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s02-cold-open-flash",
      start: 9.0,
      end: 15.5,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, 0.35 + progress * 0.05);
        const flash = pulseDecay(time, COLD_OPEN_FLASH_TIME, 0.22);
        const recoil = pulseDecay(time, COLD_OPEN_FLASH_TIME, 0.38);
        ctx.orbit.zhang.root.position.set(0, 0, 0);
        ctx.orbit.zhang.root.rotation.set(0, 0.05, 0);
        ctx.orbit.zhang.setClothes(ctx.orbit.zhangSuitNoGlove.texture);
        ctx.orbit.zhangPistolScoped.visible = true;
        applyPose(ctx.orbit.zhang, poseZeroGAim(time, 0.02, 0, recoil));
        placeMuzzleFlashAtGun(ctx.orbit, ctx.orbit.zhangPistolScoped, flash);
        updateCrewFormation(ctx.orbit, time, 0, 0, null, null);
        setCam(
          ctx.camera,
          lerp(-1.58, -1.32, progress),
          lerp(1.42, 1.46, progress),
          lerp(1.75, 1.55, progress),
          -0.25,
          1.26,
          0.42,
          36,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s03-cold-open-match",
      start: 15.5,
      end: 20.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "courtyard");
        const c = ctx.courtyard;
        animateDust(c, time);
        c.ironChunks.forEach((m) => (m.visible = false));
        c.zhang.root.position.set(-1.35, 0, 1.8);
        c.collector.root.position.set(0.42, 0, -1.78);
        c.collectorLoupe.visible = true;
        applyPose(c.collector, poseInspectBench(time, 0.1));
        applyPose(c.zhang, poseStandCalm(time));
        // Macro tungsten shot on the prized Mars meteorite under the brass desk lamp
        setCam(
          ctx.camera,
          lerp(0.68, 0.45, progress),
          lerp(1.32, 1.24, progress),
          lerp(-0.18, -0.34, progress),
          0.32,
          1.0,
          -0.64,
          34,
        );
        updateOverlays(ctx.overlays, time);
      },
    },

    // ==================== ACT I: BEIJING COURTYARD (20–98 s) ====================
    {
      id: "s04-hutong-establish",
      start: 20.0,
      end: 31.0,
      update: ({ context: ctx, time, localTime, progress }) => {
        showWorld(ctx, "courtyard");
        const c = ctx.courtyard;
        animateDust(c, time);
        c.ironChunks.forEach((m) => (m.visible = false));
        c.safeDoorPivot.rotation.y = 0;
        c.cabinetSlideDoor.position.x = 0;
        c.zhangCup.visible = false;
        c.tableCup.visible = true;
        c.zhangPhone.visible = false;
        c.collectorLoupe.visible = localTime < 2.2;

        // Zhang walks quietly in to meet the collector across the workbench
        const wp = smoothstep(Math.min(1, localTime / 3.0));
        c.zhang.root.position.set(lerp(-2.2, -0.92, wp), 0, lerp(1.55, 0.18, wp));
        c.zhang.root.rotation.y = Math.atan2(0.42 - c.zhang.root.position.x, -1.78 - c.zhang.root.position.z);
        applyPose(c.zhang, wp < 0.99 ? walk(time, 1.1) : poseStandCalm(time, -0.05, 0.02));

        c.collector.root.position.set(0.42, 0, -1.78);
        c.collector.root.rotation.y = Math.atan2(-0.92 - 0.42, 0.18 - -1.78);
        applyPose(c.collector, localTime < 2.2 ? poseInspectBench(time, -0.25) : poseGestureTalk(time, 0.55));

        setCam(
          ctx.camera,
          lerp(-0.35, 0.18, progress),
          lerp(1.78, 1.56, progress),
          lerp(3.25, 2.38, progress),
          -0.25,
          1.22,
          -0.85,
          44,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s05-flash-dock-future",
      start: 31.0,
      end: 44.0,
      update: ({ context: ctx, time, localTime }) => {
        if (time < 38.5) {
          // Intercut orbital memory vision: unfinished Space Dock & Elevator umbilical cord!
          showWorld(ctx, "orbit");
          const p = segmentProgress(time, 31.0, 38.5);
          updateOrbitBase(ctx, time, 0.12);
          ctx.orbit.zhang.root.visible = false;
          ctx.orbit.crew.forEach((m) => (m.figure.root.visible = false));
          setCam(
            ctx.camera,
            lerp(-38, -16, p),
            lerp(24, 15, p),
            lerp(38, 62, p),
            34,
            10,
            118,
            48,
          );
        } else {
          // Cut back to collector's warm nostalgic study
          showWorld(ctx, "courtyard");
          ctx.orbit.zhang.root.visible = true;
          const c = ctx.courtyard;
          animateDust(c, time);
          c.zhang.root.position.set(-0.92, 0, 0.18);
          c.zhang.root.rotation.y = Math.atan2(1.34, -1.96);
          c.collector.root.position.set(0.42, 0, -1.78);
          c.collector.root.rotation.y = Math.atan2(-1.34, 1.96);
          c.collectorLoupe.visible = false;
          applyPose(c.zhang, poseStandCalm(time, -0.04, 0.01));
          applyPose(c.collector, poseGestureTalk(time, 0.72));
          const p2 = segmentProgress(time, 38.5, 44.0);
          setCam(
            ctx.camera,
            lerp(-1.18, -0.92, p2),
            1.52,
            lerp(0.95, 0.65, p2),
            0.35,
            1.42,
            -1.7,
            38,
          );
        }
        void localTime;
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s06-teacup-irony",
      start: 44.0,
      end: 59.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "courtyard");
        const c = ctx.courtyard;
        animateDust(c, time);
        c.zhang.root.position.set(-0.92, 0, 0.18);
        c.zhang.root.rotation.y = Math.atan2(1.34, -1.96);
        c.collector.root.position.set(0.42, 0, -1.78);
        c.collector.root.rotation.y = Math.atan2(-1.34, 1.96);
        c.ironChunks.forEach((m) => (m.visible = false));

        // Zhang raises teacup during his iconic "Earth itself is a meteorite" line!
        const liftUp = smoothstep(segmentProgress(time, TEACUP_RAISE_TIME, TEACUP_RAISE_TIME + 0.9));
        const putDown = 1 - smoothstep(segmentProgress(time, TEACUP_SET_TIME - 0.8, TEACUP_SET_TIME));
        const cupAmt = time < TEACUP_SET_TIME ? Math.min(liftUp, putDown) : 0;
        c.zhangCup.visible = time >= TEACUP_RAISE_TIME - 0.1 && time < TEACUP_SET_TIME + 0.1;
        c.tableCup.visible = !c.zhangCup.visible;
        applyPose(c.zhang, poseRaiseTeacup(time, cupAmt));

        // Collector chuckles, then opens safe to reveal tiny glowing Mars meteorite!
        const safeOpen = smoothstep(segmentProgress(time, SAFE_OPEN_TIME, SAFE_OPEN_TIME + 1.1));
        c.safeDoorPivot.rotation.y = -safeOpen * 1.45;
        applyPose(c.collector, poseGestureTalk(time, time > 51 ? 0.9 : 0.45));

        if (time < 55.0) {
          setCam(
            ctx.camera,
            lerp(0.55, -0.15, progress * 1.3),
            1.48,
            lerp(2.05, 1.82, progress),
            -0.38,
            1.36,
            -0.82,
            40,
          );
        } else {
          // Shift attention to the prized Mars rock on crimson velvet
          const mp = segmentProgress(time, 55.0, 59.0);
          setCam(
            ctx.camera,
            lerp(-0.1, 0.25, mp),
            lerp(1.42, 1.28, mp),
            lerp(0.7, 0.12, mp),
            0.32,
            1.02,
            -0.64,
            34,
          );
        }
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s07-iron-meteorites",
      start: 59.0,
      end: 77.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "courtyard");
        const c = ctx.courtyard;
        animateDust(c, time);
        c.zhangCup.visible = false;
        c.tableCup.visible = true;
        c.zhangPhone.visible = false;
        // Cabinet slides open as collector fetches the three iron meteorites
        c.cabinetSlideDoor.position.x = smoothstep(segmentProgress(time, 59.6, 60.8)) * 0.85;
        // Place three apple-sized iron meteorites progressively on the felt mat!
        c.ironChunks.forEach((m, i) => {
          const placed = time >= METEORITE_PLACE_TIMES[i]!;
          m.visible = placed;
          if (placed) {
            const drop = easeOutCubic(segmentProgress(time, METEORITE_PLACE_TIMES[i]!, METEORITE_PLACE_TIMES[i]! + 0.28));
            m.position.y = lerp(1.22, 1.04, drop);
          }
        });
        c.zhang.root.position.set(-0.92, 0, 0.18);
        c.collector.root.position.set(0.42, 0, -1.78);
        applyPose(c.zhang, poseInspectBench(time, -0.15));
        applyPose(c.collector, poseGestureTalk(time, 0.65));

        if (time < 69.5) {
          setCam(
            ctx.camera,
            lerp(-0.22, 0.08, progress),
            lerp(1.52, 1.38, progress),
            lerp(0.82, 0.45, progress),
            -0.05,
            1.08,
            -0.78,
            38,
          );
        } else {
          // Dramatic low macro glide across the Widmanstätten cross-hatch bands
          const mp = segmentProgress(time, 69.5, 77.0);
          setCam(
            ctx.camera,
            lerp(-0.85, 0.72, mp),
            1.28,
            0.05,
            -0.04,
            1.05,
            -0.78,
            32,
          );
        }
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s08-the-price",
      start: 77.0,
      end: 98.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "courtyard");
        const c = ctx.courtyard;
        animateDust(c, time);
        c.ironChunks.forEach((m) => {
          m.visible = true;
          m.position.y = 1.04;
        });
        c.zhang.root.position.set(-0.92, 0, 0.18);
        c.zhang.root.rotation.y = Math.atan2(1.34, -1.96);
        c.collector.root.position.set(0.42, 0, -1.78);
        c.collector.root.rotation.y = Math.atan2(-1.34, 1.96);
        const holdingPhone = time >= PHONE_PAY_TIME - 1.4 && time < 88.0;
        c.zhangPhone.visible = holdingPhone;
        applyPose(
          c.zhang,
          holdingPhone
            ? { ...poseStandCalm(time, -0.05, 0.14), armL: [-0.95, 0.2, -0.18] }
            : poseStandCalm(time, -0.02, 0),
        );
        applyPose(c.collector, time < 85.4 ? poseGestureTalk(time, 0.5) : poseStandCalm(time, 0.08, 0.04));

        if (time < 85.6) {
          // Slow chilling push-in on Zhang as he pays full asking price immediately
          const p = segmentProgress(time, 77.0, 85.6);
          setCam(ctx.camera, lerp(0.18, -0.22, p), 1.48, lerp(1.75, -0.78, p * 0.6), -0.82, 1.42, 0.1, 36);
        } else if (time < 90.8) {
          // Reverse shot: collector stunned, awkwardly trying to lower the price
          const p = segmentProgress(time, 85.6, 90.8);
          setCam(ctx.camera, lerp(-0.55, -0.35, p), 1.48, 0.72, 0.42, 1.38, -1.75, 38);
        } else {
          // Chilling tight close-up on Zhang's unwavering painted eyes: "算是我对要送的人的尊重吧"
          const p = segmentProgress(time, 90.8, 98.0);
          setCam(ctx.camera, lerp(-0.18, -0.32, p), 1.56, lerp(-1.15, -0.92, p), -0.92, 1.52, 0.18, 30);
        }
        void progress;
        updateOverlays(ctx.overlays, time);
      },
    },

    // ==================== ACT II: WORKSHOP & BASEMENT (98–158 s) ====================
    {
      id: "s09-workshop-cnc",
      start: 98.0,
      end: 113.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "workshop");
        const w = ctx.workshop;
        // High-speed lathe chuck rotation + meteorite transforming cleanly into pencil cylinder!
        w.chuckPivot.rotation.x = time * 26.0;
        const cut = smoothstep(progress);
        w.rawMeteorite.scale.setScalar(lerp(1.0, 0.36, cut));
        w.turnedRod.visible = cut > 0.15;
        w.turnedRod.scale.set(lerp(0.25, 1.15, cut), 1, 1);
        w.carriage.position.x = lerp(0.26, -0.22, (Math.sin(progress * Math.PI * 3) * 0.5 + 0.5));
        w.slugs.forEach((s) => (s.visible = false));

        // Reset overhead workshop lights
        w.overheadLightA.intensity = 13.0;
        w.overheadLightB.intensity = 6.2;
        w.fluoroLights.forEach((b) => {
          (b.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.3;
        });

        // Deterministic orange voxel sparks bursting from the cutting edge!
        const sparkX = w.carriage.position.x - 0.55;
        for (let i = 0; i < w.sparks.count; i++) {
          const ph = (time * w.sparkSeeds[i * 4 + 3]! * 3.8 + w.sparkSeeds[i * 4 + 0]!) % 1.0;
          const vx = w.sparkSeeds[i * 4 + 2]! * 0.75;
          const vy = w.sparkSeeds[i * 4 + 1]! * 0.9;
          dummy.position.set(
            sparkX + vx * ph,
            1.36 + vy * ph - 2.2 * ph * ph,
            -1.08 + (w.sparkSeeds[i * 4 + 0]! - 0.5) * 0.65 * ph,
          );
          dummy.scale.setScalar((1 - ph) * 1.15);
          dummy.rotation.set(time * 8 + i, i, 0);
          dummy.updateMatrix();
          w.sparks.setMatrixAt(i, dummy.matrix);
        }
        w.sparks.instanceMatrix.needsUpdate = true;

        w.zhang.root.position.set(1.22, 0, 0.35);
        w.zhang.root.rotation.y = Math.atan2(-1.22, -1.5);
        applyPose(w.zhang, poseInspectBench(time, -0.22));

        setCam(
          ctx.camera,
          lerp(-1.45, 0.25, progress),
          lerp(1.75, 1.56, progress),
          lerp(1.95, 0.55, progress),
          -0.28,
          1.34,
          -1.15,
          42,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s10-workshop-cleanup",
      start: 113.0,
      end: 124.0,
      update: ({ context: ctx, time, localTime, progress }) => {
        showWorld(ctx, "workshop");
        const w = ctx.workshop;
        // Lathe coasts down to stillness
        const coast = Math.max(0, 1 - localTime / 2.6);
        w.chuckPivot.rotation.x = localTime * 14 * coast * coast;
        // Hide sparks
        dummy.scale.setScalar(0);
        dummy.position.set(0, -100, 0);
        dummy.updateMatrix();
        for (let i = 0; i < w.sparks.count; i++) w.sparks.setMatrixAt(i, dummy.matrix);
        w.sparks.instanceMatrix.needsUpdate = true;

        // Reveal all 36 gleaming iron meteorite slugs lined neatly in 6×6 grid!
        w.slugs.forEach((s, idx) => {
          s.visible = idx < Math.floor(Math.min(36, (localTime + 2) * 5.2));
        });

        // Overhead fluorescent lights click off sequentially at the end!
        const off1 = time > 121.6;
        const off2 = time > 122.4;
        const off3 = time > 123.1;
        (w.fluoroLights[0]!.material as THREE.MeshStandardMaterial).emissiveIntensity = off1 ? 0.08 : 2.3;
        (w.fluoroLights[1]!.material as THREE.MeshStandardMaterial).emissiveIntensity = off2 ? 0.08 : 2.3;
        (w.fluoroLights[2]!.material as THREE.MeshStandardMaterial).emissiveIntensity = off3 ? 0.08 : 2.3;
        w.overheadLightA.intensity = off2 ? 1.5 : off1 ? 7.5 : 13.0;
        w.overheadLightB.intensity = off3 ? 0.4 : off2 ? 2.2 : 6.2;

        w.zhang.root.position.set(1.05, 0, 1.48);
        w.zhang.root.rotation.y = Math.atan2(0.4, -0.43);
        applyPose(w.zhang, poseInspectBench(time, 0));

        setCam(
          ctx.camera,
          lerp(1.42, 1.75, progress),
          lerp(1.78, 1.48, progress),
          lerp(1.98, 1.82, progress),
          1.45,
          0.98,
          1.05,
          36,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s11-basement-assemble",
      start: 124.0,
      end: 137.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "basement");
        const b = ctx.basement;
        b.bulbPivot.rotation.z = Math.sin(time * 0.95) * 0.055;
        b.bulbLight.intensity = 12.2;
        b.muzzleLight.intensity = 0;
        b.muzzleFlash.visible = false;
        b.pistol.visible = false;
        b.pliers.visible = true;
        b.knife.visible = false;
        b.bundleClosed.visible = true;
        b.bundleOpened.visible = false;
        b.rounds.forEach((r) => {
          (r.tip.material as THREE.MeshStandardMaterial).color.setHex(0x8894a3);
          r.tip.scale.set(0.95, 1.15, 0.95);
        });

        // Clear smoke
        dummy.scale.setScalar(0);
        dummy.position.set(0, -100, 0);
        dummy.updateMatrix();
        for (let i = 0; i < b.smoke.count; i++) b.smoke.setMatrixAt(i, dummy.matrix);
        b.smoke.instanceMatrix.needsUpdate = true;

        // Progressive tip swap: copper standard bullets -> dark metallic iron meteorite slugs!
        const swapped = Math.floor(progress * 38);
        b.rounds.forEach((r, i) => {
          const mat = r.tip.material as THREE.MeshStandardMaterial;
          if (i < swapped) {
            mat.color.setHex(0x8894a3); // iron meteorite slug
            r.tip.scale.set(0.95, 1.15, 0.95);
          } else {
            mat.color.setHex(0xb8763e); // standard copper bullet
            r.tip.scale.set(1, 1, 1);
          }
        });

        b.zhang.root.position.set(-0.55, 0, 0.52);
        b.zhang.root.rotation.y = Math.atan2(0.15, -0.87);
        applyPose(b.zhang, poseInspectBench(time, Math.sin(time * 0.7) * 0.14));

        setCam(
          ctx.camera,
          lerp(-1.28, -0.15, progress),
          lerp(1.36, 1.18, progress),
          lerp(0.15, 0.25, progress),
          -0.46,
          0.96,
          -0.38,
          36,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s12-basement-fire",
      start: 137.0,
      end: 148.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "basement");
        const b = ctx.basement;
        b.bulbPivot.rotation.z = Math.sin(time * 1.1) * 0.06;
        b.pliers.visible = false;
        b.knife.visible = false;
        b.pistol.visible = true;
        b.bundleClosed.visible = true;
        b.bundleOpened.visible = false;
        b.rounds.forEach((r) => {
          (r.tip.material as THREE.MeshStandardMaterial).color.setHex(0x8894a3);
          r.tip.scale.set(0.95, 1.15, 0.95);
        });

        // Calculate combined muzzle flash & recoil across all 4 deafening shots!
        let flash = 0;
        let recoil = 0;
        let shake = 0;
        for (const t of BASEMENT_SHOT_TIMES) {
          flash = Math.max(flash, pulseDecay(time, t, 0.14));
          recoil = Math.max(recoil, pulseDecay(time, t, 0.34));
          shake = Math.max(shake, pulseDecay(time, t, 0.24));
        }

        b.zhang.root.position.set(-0.55, 0, 0.52);
        const yawToTarget = Math.atan2(1.85 - -0.55, -1.55 - 0.52);
        b.zhang.root.rotation.y = yawToTarget;
        const aimBlend = smoothstep(segmentProgress(time, 139.2, 140.6));
        applyPose(b.zhang, lerpPose(poseInspectBench(time), poseOneHandAim(-0.08, 0, recoil), aimBlend));

        // Muzzle flash strobes entire concrete cellar white-amber!
        b.zhang.root.updateMatrixWorld(true);
        tmpVec.set(0, 0.75, 4.1);
        b.pistol.localToWorld(tmpVec);
        b.muzzleLight.position.copy(tmpVec);
        b.muzzleLight.intensity = flash * 38.0;
        b.muzzleFlash.visible = flash > 0.02;
        b.muzzleFlash.position.copy(tmpVec);
        b.muzzleFlash.scale.setScalar(0.5 + flash * 1.4);
        b.bulbLight.intensity = 12.2 + flash * 5.0;

        // Target bundle jolts backward on each hit!
        let punch = 0;
        for (const t of BASEMENT_SHOT_TIMES) punch += pulseDecay(time, t + 0.02, 0.22);
        b.targetGroup.position.set(1.85 + punch * 0.08, 0, -1.55 - punch * 0.06);

        // Billowing cordite smoke voxel cubes from muzzle toward corner
        const smokeAge = Math.max(0, time - BASEMENT_SHOT_TIMES[0]!);
        for (let i = 0; i < b.smoke.count; i++) {
          const seedT = (smokeAge * b.smokeSeeds[i * 4 + 3]! + b.smokeSeeds[i * 4 + 0]!) % 1.0;
          if (smokeAge <= 0.02) {
            dummy.scale.setScalar(0);
          } else {
            const grow = Math.min(1, smokeAge / 2.2);
            dummy.position.set(
              tmpVec.x + b.smokeSeeds[i * 4 + 2]! * 1.6 * grow + Math.sin(time + i) * 0.25,
              tmpVec.y + seedT * 0.9 * grow + b.smokeSeeds[i * 4 + 1]! * 0.4,
              tmpVec.z - seedT * 1.4 * grow,
            );
            dummy.scale.setScalar((0.35 + seedT * 1.25) * grow);
          }
          dummy.rotation.set(time * 0.4 + i, i, 0);
          dummy.updateMatrix();
          b.smoke.setMatrixAt(i, dummy.matrix);
        }
        b.smoke.instanceMatrix.needsUpdate = true;

        setCam(
          ctx.camera,
          lerp(-1.68, -1.42, progress) + Math.sin(time * 68) * shake * 0.075,
          lerp(1.48, 1.42, progress) + Math.cos(time * 54) * shake * 0.055,
          lerp(1.82, 1.56, progress),
          0.65,
          1.08,
          -0.68,
          46,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s13-basement-inspect",
      start: 148.0,
      end: 158.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "basement");
        const b = ctx.basement;
        b.bulbPivot.rotation.z = Math.sin(time * 0.85) * 0.04;
        b.bulbLight.intensity = time > 157.2 ? 0.1 : 11.4;
        b.muzzleLight.intensity = 0;
        b.muzzleFlash.visible = false;
        b.pistol.visible = false;
        b.pliers.visible = false;
        b.knife.visible = true;
        b.targetGroup.position.set(1.85, 0, -1.55);

        const opened = time >= 149.6;
        b.bundleClosed.visible = !opened;
        b.bundleOpened.visible = opened;
        b.rounds.forEach((r) => {
          (r.tip.material as THREE.MeshStandardMaterial).color.setHex(0x8894a3);
          r.tip.scale.set(0.95, 1.15, 0.95);
        });

        // Lingering haze smoke fading gently
        for (let i = 0; i < b.smoke.count; i++) {
          const drift = progress * 0.9;
          dummy.position.set(
            0.2 + b.smokeSeeds[i * 4 + 2]! * 1.9,
            1.4 + b.smokeSeeds[i * 4 + 1]! * 0.9 + drift * 0.5,
            -0.8 + (b.smokeSeeds[i * 4 + 0]! - 0.5) * 1.6,
          );
          dummy.scale.setScalar((1 - progress * 0.65) * 0.85);
          dummy.rotation.set(time * 0.2 + i, i, 0);
          dummy.updateMatrix();
          b.smoke.setMatrixAt(i, dummy.matrix);
        }
        b.smoke.instanceMatrix.needsUpdate = true;

        b.zhang.root.position.set(1.12, 0, -0.78);
        b.zhang.root.rotation.y = Math.atan2(1.85 - 1.12, -1.55 - -0.78);
        applyPose(b.zhang, poseInspectBench(time, 0));

        setCam(
          ctx.camera,
          lerp(0.82, 1.38, progress),
          lerp(1.42, 1.16, progress),
          lerp(-0.22, -0.68, progress),
          1.82,
          0.84,
          -1.52,
          36,
        );
        updateOverlays(ctx.overlays, time);
      },
    },

    // ==================== ACT III: ORBIT (158–250 s) ====================
    {
      id: "s14-orbit-panorama",
      start: 158.0,
      end: 174.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, 0.08 + progress * 0.08);
        ctx.orbit.zhang.root.visible = true;
        ctx.orbit.zhang.root.position.set(0, 0, 0);
        ctx.orbit.zhang.setClothes(ctx.orbit.zhangSuitTinted.texture);
        applyPose(ctx.orbit.zhang, floatPose(time));
        updateCrewFormation(ctx.orbit, time, 0, 0, null, null);
        setAirlockState(ctx.orbit, 0, false, 0);

        // Sweeping monumental orbital reveal: Earth -> Elevator -> Yellow River Station -> Space Dock!
        setCam(
          ctx.camera,
          lerp(-28, 18, easeInOutCubic(progress)),
          lerp(20, 8, progress),
          lerp(-26, -16, progress),
          8,
          2,
          52,
          50,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s15-base-locator-insert",
      start: 174.0,
      end: 181.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "baseCabin");
        const bc = ctx.baseCabin;
        let blink = 0.25;
        for (const t of LOCATOR_BEEP_TIMES) blink = Math.max(blink, pulseDecay(time, t, 0.35) * 3.8);
        bc.ledMat.emissiveIntensity = blink;
        setCam(
          ctx.camera,
          lerp(-0.62, -0.35, progress),
          lerp(1.24, 1.18, progress),
          lerp(0.18, -0.22, progress),
          0.08,
          1.08,
          -1.08,
          36,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s16-void-detachment",
      start: 181.0,
      end: 198.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, lerp(0.16, 0.38, progress));
        ctx.orbit.zhang.root.visible = true;
        ctx.orbit.zhang.root.position.set(0, 0, 0);
        ctx.orbit.zhang.root.rotation.set(0, 0.22 * Math.sin(progress * Math.PI), 0);
        ctx.orbit.zhang.setClothes(ctx.orbit.zhangSuitTinted.texture);
        applyPose(ctx.orbit.zhang, floatPose(time * 0.72));
        updateCrewFormation(ctx.orbit, time, 0, 0, null, null);
        setAirlockState(ctx.orbit, 0, false, 0);

        // Poetic drifting portrait: Zhang floating alone beside the burning golden limb of Earth
        setCam(
          ctx.camera,
          lerp(6.8, -1.6, easeInOutCubic(progress)),
          lerp(2.6, 1.48, progress),
          lerp(-5.8, 2.8, progress),
          0.0,
          1.15,
          0.0,
          44,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s17-sunset-airlock-open",
      start: 198.0,
      end: 213.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, lerp(0.38, 0.56, progress));
        ctx.orbit.zhang.root.visible = false; // Scope POV!
        const green = time >= 200.6;
        const openAmt = segmentProgress(time, 201.0, 203.2);
        const mistP = segmentProgress(time, 200.9, 206.8);
        setAirlockState(ctx.orbit, openAmt, green, mistP);
        const emerge = segmentProgress(time, 202.2, 212.5);
        updateCrewFormation(ctx.orbit, time, emerge, 0, null, null);

        setCam(
          ctx.camera,
          Math.sin(time * 0.5) * 0.16,
          0.2 + Math.cos(time * 0.42) * 0.12,
          lerp(18.5, 21.5, progress),
          0,
          -0.2,
          38.0,
          26,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s18-visors-clear-targets",
      start: 213.0,
      end: 229.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, lerp(0.56, 0.72, progress));
        ctx.orbit.zhang.root.visible = false; // 40× Scope POV!
        setAirlockState(ctx.orbit, 1, true, 1);
        const clearAmt = segmentProgress(time, 214.0, 220.2);
        updateCrewFormation(ctx.orbit, time, 1, clearAmt, null, null);

        // Crosshair sweeps carefully across the front row and settles dead center on the 3 VIPs!
        const panX = time < 221.5
          ? lerp(-2.6, -0.66, easeInOutCubic(segmentProgress(time, 214.0, 221.5)))
          : lerp(-0.66, -0.66 + Math.sin((time - 221.5) * 0.9) * 0.45, 0.8);
        setCam(
          ctx.camera,
          panX * 0.25,
          1.12,
          lerp(23.5, 25.4, progress),
          panX,
          1.16,
          32.4,
          19,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s19-glove-and-scope-rig",
      start: 229.0,
      end: 250.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, lerp(0.72, 0.8, progress));
        const o = ctx.orbit;
        o.zhang.root.visible = true;
        o.zhang.root.position.set(0, 0, 0);
        o.zhang.root.rotation.set(0, 0.14, 0);

        const scopeReleased = time >= 230.2 && time < 248.1;
        const gloveOff = time >= 236.2;
        const drawGun = time >= 241.0;
        const scopeSnapped = time >= 248.1;

        o.zhang.setClothes(gloveOff ? o.zhangSuitNoGlove.texture : o.zhangSuitTinted.texture);
        o.zhangFloatingScope.visible = scopeReleased;
        if (scopeReleased) {
          const snapBlend = smoothstep(segmentProgress(time, 246.2, 248.1));
          o.zhangFloatingScope.position.set(
            lerp(0.18, -0.25, snapBlend),
            lerp(1.42 + Math.sin(time * 0.9) * 0.06, 1.32, snapBlend),
            lerp(0.74, 0.62, snapBlend),
          );
          o.zhangFloatingScope.rotation.set(
            lerp(time * 0.55, 0, snapBlend),
            lerp(time * 0.38, 0, snapBlend),
            lerp(0.4, 0, snapBlend),
          );
        }
        o.zhangPistolBare.visible = drawGun && !scopeSnapped;
        o.zhangPistolScoped.visible = scopeSnapped;

        if (time < 234.5) applyPose(o.zhang, poseHoldScope(time));
        else if (time < 241.0) applyPose(o.zhang, poseRemoveGauntlet(time, segmentProgress(time, 234.5, 239.0)));
        else applyPose(o.zhang, lerpPose(poseRemoveGauntlet(time, 1), poseZeroGAim(time, 0, 0, 0), segmentProgress(time, 241.0, 248.4)));

        updateCrewFormation(o, time, 1, 1, null, null);
        setAirlockState(o, 1, true, 1);

        setCam(
          ctx.camera,
          lerp(-1.45, -1.05, progress),
          lerp(1.52, 1.44, progress),
          lerp(2.25, 1.85, progress),
          -0.08,
          1.26,
          0.35,
          36,
        );
        updateOverlays(ctx.overlays, time);
      },
    },

    // ==================== ACT IV: 30 SILENT FLASHES & METEOR SHOWER (250–298 s) ====================
    {
      id: "s20-silent-barrage",
      start: 250.0,
      end: 266.0,
      update: ({ context: ctx, time }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, 0.82);
        const o = ctx.orbit;
        o.zhang.root.visible = true;
        o.zhang.root.position.set(0, 0, 0);
        o.zhang.root.rotation.set(0, 0, 0);
        o.zhang.setClothes(o.zhangSuitNoGlove.texture);
        o.zhangPistolScoped.visible = true;

        let flash = 0;
        let recoil = 0;
        let activeShot = -1;
        for (let i = 0; i < ORBIT_SHOT_TIMES.length; i++) {
          const st = ORBIT_SHOT_TIMES[i]!;
          const f = pulseDecay(time, st, 0.14);
          if (f > flash) {
            flash = f;
            activeShot = i;
          }
          recoil = Math.max(recoil, pulseDecay(time, st, 0.24));
        }

        // Shift aim subtly across VIP 1 -> VIP 2 -> VIP 3
        const yawAim = time < 255.2 ? 0.06 : time < 260.6 ? 0.0 : -0.05;
        applyPose(o.zhang, poseZeroGAim(time, 0.0, yawAim, recoil));
        placeMuzzleFlashAtGun(o, o.zhangPistolScoped, flash);

        // Spent mag tumbling gently away after mag swap #1 and #2
        const swapTime = time >= ORBIT_MAG_SWAP_2 ? ORBIT_MAG_SWAP_2 : time >= ORBIT_MAG_SWAP_1 ? ORBIT_MAG_SWAP_1 : -1;
        if (swapTime > 0 && time - swapTime < 4.5) {
          const dt = time - swapTime;
          o.zhangSpareMag.visible = true;
          o.zhangSpareMag.position.set(-0.28 - dt * 0.22, 1.05 - dt * 0.28, 0.45 - dt * 0.18);
          o.zhangSpareMag.rotation.set(dt * 3.1, dt * 2.2, dt * 1.4);
        }

        updateCrewFormation(o, time, 1, 1, null, null);
        setAirlockState(o, 1, true, 1);

        if (time < 261.0) {
          // Over-the-shoulder surgical firing cadence (shots 1–20)
          const p = segmentProgress(time, 250.0, 261.0);
          setCam(
            ctx.camera,
            lerp(0.95, 0.72, p),
            lerp(1.56, 1.48, p),
            lerp(-1.85, -1.55, p),
            -0.25,
            1.28,
            8.0,
            40,
          );
        } else {
          // Distant side angle: Zhang's muzzle flickers like a lonely firefly in the void!
          const p = segmentProgress(time, 261.0, 266.0);
          setCam(
            ctx.camera,
            lerp(-9.5, -12.5, p),
            lerp(3.2, 4.0, p),
            lerp(3.5, 5.2, p),
            0.0,
            1.0,
            1.0,
            42,
          );
        }
        void activeShot;
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s21-ten-second-flight",
      start: 266.0,
      end: 278.0,
      update: ({ context: ctx, time }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, 0.85);
        const o = ctx.orbit;
        o.zhang.root.visible = time >= 271.2 && time < 274.2;
        o.zhang.root.position.set(0, 0, 0);
        o.zhang.setClothes(o.zhangSuitNoGlove.texture);
        o.zhangPistolScoped.visible = true;
        applyPose(o.zhang, poseZeroGAim(time, 0, 0, 0));
        updateCrewFormation(o, time, 1, 1, null, null);
        setAirlockState(o, 1, true, 1);

        // 30 razor-straight silent iron meteorite slugs crossing the vacuum over 10.0 s!
        o.zhang.root.updateMatrixWorld(true);
        const muzzleOrigin = tmpVecB.set(-0.28, 1.26, 0.96);
        for (let i = 0; i < 30; i++) {
          const offset = (i / 30) * 1.4;
          const p = segmentProgress(time, BULLET_FLIGHT_START + offset, BULLET_IMPACT_START + (i % 5) * 0.14);
          if (p <= 0 || p >= 1) {
            dummy.scale.setScalar(0);
            dummy.position.set(0, -500, 0);
          } else {
            const tgt = o.bulletTargets[i]!;
            dummy.position.lerpVectors(muzzleOrigin, tgt, p);
            dummy.scale.set(1, 1, 1.6);
            dummy.lookAt(tgt);
          }
          dummy.updateMatrix();
          o.bullets.setMatrixAt(i, dummy.matrix);
        }
        o.bullets.instanceMatrix.needsUpdate = true;

        if (time < 271.2) {
          // Scope POV watching unsuspecting crowd adjusting pose
          const p = segmentProgress(time, 266.0, 271.2);
          setCam(ctx.camera, lerp(0.15, -0.35, p), 0.72, 24.5, -0.5, 0.85, 32.5, 22);
        } else if (time < 274.2) {
          // Zhang calm behind empty pistol, inner monologue
          const p = segmentProgress(time, 271.2, 274.2);
          setCam(ctx.camera, -0.95, 1.48, lerp(2.05, 1.72, p), 0.0, 1.32, 0.0, 34);
        } else {
          // Side-angle chase gliding alongside the streaking silent iron bullets toward the white suits!
          const p = segmentProgress(time, 274.2, 278.0);
          setCam(
            ctx.camera,
            lerp(-4.2, -1.8, p),
            lerp(1.4, 0.9, p),
            lerp(12.0, 25.5, p),
            -0.5,
            0.95,
            32.4,
            30,
          );
        }
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s22-impact-blood-ice",
      start: 278.0,
      end: 289.0,
      update: ({ context: ctx, time }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, 0.88);
        const o = ctx.orbit;
        o.zhang.root.visible = false;
        const impactDt = Math.max(0, time - BULLET_IMPACT_START);
        updateCrewFormation(o, time, 1, 1, impactDt, null);
        setAirlockState(o, 1, true, 1);
        updateImpactVaporAndBlood(o, time);

        if (time < VISOR_CRACK_TIME) {
          // Silent white oxygen plumes & exploding thruster pack between Row 1 and Row 2!
          const p = segmentProgress(time, 278.0, VISOR_CRACK_TIME);
          setCam(ctx.camera, lerp(-1.2, -0.45, p), 0.95, lerp(24.8, 26.6, p), -0.4, 0.95, 32.8, 28);
        } else {
          // Devastating close-up on VIP-2 cracked visor & frozen crimson snowflakes!
          const p = segmentProgress(time, VISOR_CRACK_TIME, 289.0);
          const vip = o.crew[2]!;
          const vx = vip.figure.root.position.x;
          const vy = vip.figure.root.position.y + 1.52;
          const vz = vip.figure.root.position.z;
          setCam(
            ctx.camera,
            vx + lerp(0.55, 0.25, p),
            vy + lerp(0.18, 0.08, p),
            vz - lerp(2.1, 1.72, p),
            vx,
            vy,
            vz,
            28,
          );
        }
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s23-meteor-shower-panic",
      start: 289.0,
      end: 298.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, 0.91);
        const o = ctx.orbit;
        o.zhang.root.visible = false;
        const impactDt = time - BULLET_IMPACT_START;
        const panicDt = time >= THRUSTER_PANIC_TIME ? time - THRUSTER_PANIC_TIME : null;
        updateCrewFormation(o, time, 1, 1, impactDt, panicDt);
        setAirlockState(o, 1 - smoothstep(segmentProgress(time, 296.0, 297.8)), true, 1);
        updateImpactVaporAndBlood(o, time);

        setCam(
          ctx.camera,
          lerp(-0.5, 1.2, progress),
          lerp(1.1, 2.2, progress),
          lerp(24.0, 17.5, progress),
          -0.2,
          0.35,
          35.0,
          32,
        );
        updateOverlays(ctx.overlays, time);
      },
    },

    // ==================== ACT V: COLD CALM & DEPARTURE (298–318 s) ====================
    {
      id: "s24-departure-burn",
      start: 298.0,
      end: 308.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, 0.96);
        const o = ctx.orbit;
        o.zhang.root.visible = true;
        o.zhang.setClothes(o.zhangSuitTinted.texture);
        const burnDt = Math.max(0, time - ZHANG_DEPART_BURN_TIME);
        const accel = burnDt * burnDt * 0.45;
        // Turn smoothly toward Base One (-82, 12, -55) and ignite silent thruster pack!
        const dirX = -0.82;
        const dirY = 0.14;
        const dirZ = -0.55;
        o.zhang.root.position.set(dirX * accel, dirY * accel, dirZ * accel);
        o.zhang.root.rotation.set(0, Math.atan2(dirX, dirZ), 0);
        o.zhangPlume.visible = burnDt > 0.05;
        o.zhangPlume.scale.set(1, 1, 0.75 + 0.5 * Math.sin(time * 36));
        applyPose(o.zhang, lerpPose(floatPose(time * 0.65), { hips: [0.32, 0, 0], neck: [-0.25, 0, 0], armR: [0.3, 0, 0.15], armL: [0.3, 0, -0.15], legR: [0.22, 0, 0.08], legL: [0.18, 0, -0.08] }, smoothstep(Math.min(1, burnDt / 2.2))));

        updateCrewFormation(o, time, 1, 1, null, null);
        o.crew.forEach((m) => (m.figure.root.visible = false));
        setAirlockState(o, 0, false, 0);

        setCam(
          ctx.camera,
          lerp(2.2, 5.8, progress),
          lerp(1.45, 2.8, progress),
          lerp(2.8, 7.2, progress),
          o.zhang.root.position.x,
          o.zhang.root.position.y + 1.0,
          o.zhang.root.position.z,
          44,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s25-vanish-in-stars",
      start: 308.0,
      end: 314.0,
      update: ({ context: ctx, time, progress }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, 1.0);
        const o = ctx.orbit;
        o.zhang.root.visible = true;
        const burnDt = time - ZHANG_DEPART_BURN_TIME;
        const dist = burnDt * burnDt * 0.45;
        o.zhang.root.position.set(-0.82 * dist, 0.14 * dist, -0.55 * dist);
        o.zhang.root.rotation.set(0, Math.atan2(-0.82, -0.55), 0);
        o.zhangPlume.visible = true;
        o.crew.forEach((m) => (m.figure.root.visible = false));
        setAirlockState(o, 0, false, 0);

        setCam(
          ctx.camera,
          lerp(6.5, 16.0, progress),
          lerp(3.5, 10.0, progress),
          lerp(8.5, 26.0, progress),
          o.zhang.root.position.x * 0.5,
          o.zhang.root.position.y * 0.5,
          o.zhang.root.position.z * 0.5,
          50,
        );
        updateOverlays(ctx.overlays, time);
      },
    },
    {
      id: "s26-end-credits",
      start: 314.0,
      end: 318.0,
      update: ({ context: ctx, time }) => {
        showWorld(ctx, "orbit");
        updateOrbitBase(ctx, time, 1.0);
        ctx.orbit.zhang.root.visible = false;
        ctx.orbit.crew.forEach((m) => (m.figure.root.visible = false));
        setCam(ctx.camera, 18, 12, 32, 0, 0, 0, 48);
        updateOverlays(ctx.overlays, time);
      },
    },
  ];

  return shots;
}
