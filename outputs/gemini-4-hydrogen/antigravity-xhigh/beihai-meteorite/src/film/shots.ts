import * as THREE from "three";
import {
  aim,
  applyPose,
  float as floatPose,
  idle,
  lerpPose,
  walk,
  type Figure,
  type Pose,
} from "@agentbench/voxel-kit";
import { clamp01, lerp, segmentProgress, smoothstep, type Shot } from "@agentbench/cinematic-player";
import type { CharacterSkins } from "../cast/skins";
import type { CourtyardSet } from "../scenes/courtyard";
import type { BasementSet, WorkshopSet } from "../scenes/workshopAndBasement";
import type { OrbitSet } from "../scenes/orbit";
import {
  BASEMENT_SHOT_TIMES,
  IMPACT_BURST_TIMES,
  SHOT_WINDOWS,
  VACUUM_FIRE_TIMES,
} from "../data/timeline";
import { updateHud, type HudElements } from "./hud";

export interface FilmContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  skins: CharacterSkins;
  zhang: Figure;
  collector: Figure;
  props: {
    pistolPlain: THREE.Group;
    pistolWithScope: THREE.Group;
    scopeInHandL: THREE.Group;
    floatingScope: THREE.Group;
    floatingGlove: THREE.Mesh;
    teacupZhang: THREE.Mesh;
    magnifierCollector: THREE.Mesh;
    phoneZhang: THREE.Mesh;
    pliersZhang: THREE.Mesh;
    knifeZhang: THREE.Mesh;
    brushZhang: THREE.Mesh;
  };
  courtyard: CourtyardSet;
  workshop: WorkshopSet;
  basement: BasementSet;
  orbit: OrbitSet;
  hud: HudElements;
}

const tmpMuzzle = new THREE.Vector3();
const tmpThrusterPos = new THREE.Vector3();
const tmpThrusterDir = new THREE.Vector3();
const tmpQuat = new THREE.Quaternion();

function setActiveWorld(
  ctx: FilmContext,
  world: "courtyard" | "workshop" | "basement" | "orbit",
): void {
  ctx.courtyard.root.visible = world === "courtyard";
  ctx.workshop.root.visible = world === "workshop";
  ctx.basement.root.visible = world === "basement";
  ctx.orbit.root.visible = world === "orbit";
  ctx.zhang.setBody(
    world === "orbit" ? ctx.skins.zhangBodyOrbit.texture : ctx.skins.zhangBody.texture,
  );

  // Background & fog per world
  if (world === "courtyard") {
    ctx.scene.background = new THREE.Color(0x0c0a09);
    ctx.scene.fog = new THREE.FogExp2(0x14100d, 0.045);
  } else if (world === "workshop") {
    ctx.scene.background = new THREE.Color(0x0d1419);
    ctx.scene.fog = new THREE.FogExp2(0x10181e, 0.04);
  } else if (world === "basement") {
    ctx.scene.background = new THREE.Color(0x080a0d);
    ctx.scene.fog = new THREE.FogExp2(0x0c0f14, 0.065);
  } else {
    ctx.scene.background = new THREE.Color(0x020408);
    ctx.scene.fog = null;
  }
}

function hideAllHandheldProps(ctx: FilmContext): void {
  ctx.props.pistolPlain.visible = false;
  ctx.props.pistolWithScope.visible = false;
  ctx.props.scopeInHandL.visible = false;
  ctx.props.floatingScope.visible = false;
  ctx.props.floatingGlove.visible = false;
  ctx.props.teacupZhang.visible = false;
  ctx.props.magnifierCollector.visible = false;
  ctx.props.phoneZhang.visible = false;
  ctx.props.pliersZhang.visible = false;
  ctx.props.knifeZhang.visible = false;
  ctx.props.brushZhang.visible = false;
}

function setCamera(
  camera: THREE.PerspectiveCamera,
  pos: [number, number, number],
  lookAt: [number, number, number],
  fov = 40,
): void {
  if (Math.abs(camera.fov - fov) > 0.05) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
}

function computeMuzzleAndThruster(ctx: FilmContext): void {
  ctx.zhang.root.updateMatrixWorld(true);
  tmpMuzzle.set(0, 0.25, 2.8);
  ctx.zhang.anchors.handR.localToWorld(tmpMuzzle);

  tmpThrusterPos.set(0, 4, -4);
  ctx.zhang.anchors.back.localToWorld(tmpThrusterPos);

  tmpThrusterDir.set(0, 0, -1);
  ctx.zhang.root.getWorldQuaternion(tmpQuat);
  tmpThrusterDir.applyQuaternion(tmpQuat).normalize();
}

function computeRecoilKick(time: number, shotTimes: readonly number[], window = 0.16): number {
  let kick = 0;
  for (const t of shotTimes) {
    const dt = time - t;
    if (dt >= 0 && dt < window) {
      kick = Math.max(kick, Math.sin((1 - dt / window) * Math.PI));
    }
  }
  return kick;
}

export function buildShots(): Shot<FilmContext>[] {
  const w = SHOT_WINDOWS;

  return [
    // 1. Cold Open: Floating scope & gold visor over sunset voxel Earth (0.0 - 8.5)
    {
      id: w.coldOpen.id,
      start: w.coldOpen.start,
      end: w.coldOpen.end,
      update({ context: ctx, time, progress }) {
        setActiveWorld(ctx, "orbit");
        hideAllHandheldProps(ctx);
        ctx.orbit.baseOneLockerGroup.visible = false;
        ctx.collector.root.visible = false;
        ctx.zhang.root.visible = true;
        ctx.zhang.setBody(ctx.skins.zhangBodyOrbit.texture);
        ctx.zhang.setClothes(ctx.skins.zhangEvaNoRightGlove.texture);
        const scopeMounted = progress >= 0.65;
        ctx.props.pistolPlain.visible = !scopeMounted;
        ctx.props.pistolWithScope.visible = scopeMounted;

        ctx.zhang.root.position.set(0, 0, 0);
        ctx.zhang.root.rotation.set(0, Math.PI, 0);
        const pose = lerpPose(floatPose(time * 0.6), aim(-0.04, 0), smoothstep(progress));
        applyPose(ctx.zhang, pose);

        ctx.props.floatingScope.visible = !scopeMounted;
        ctx.props.floatingScope.position.set(0.18, 1.48 + progress * 0.04, -0.58);
        ctx.props.floatingScope.rotation.set(0.2, Math.PI + progress * 0.9, 0.15);

        computeMuzzleAndThruster(ctx);
        ctx.orbit.update(time, {
          sunsetProgress: 0.56,
          hatchOpen: 0,
          beaconGreen: false,
          visorsClear: false,
          delegatesEgressProgress: 0,
          retreatProgress: 0,
          zhangPosition: ctx.zhang.root.position,
          muzzlePosition: tmpMuzzle,
          thrusterPosition: tmpThrusterPos,
          thrusterDir: tmpThrusterDir,
          zhangThrusterActive: false,
        });

        setCamera(
          ctx.camera,
          [lerp(0.82, 0.62, progress), lerp(1.56, 1.62, progress), lerp(-1.15, -0.95, progress)],
          [0.0, 1.45, 0.0],
          36,
        );
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 2. Cold Open Flash: Single silent muzzle flash reflected across gold visor (8.5 - 14.0)
    {
      id: w.coldFlash.id,
      start: w.coldFlash.start,
      end: w.coldFlash.end,
      update({ context: ctx, time, progress }) {
        setActiveWorld(ctx, "orbit");
        hideAllHandheldProps(ctx);
        ctx.orbit.baseOneLockerGroup.visible = false;
        ctx.collector.root.visible = false;
        ctx.zhang.root.visible = true;
        ctx.zhang.setClothes(ctx.skins.zhangEvaNoRightGlove.texture);
        ctx.props.pistolWithScope.visible = true;

        const kick = computeRecoilKick(time, [9.2], 0.25);
        const drift = time > 9.2 ? (time - 9.2) * 0.025 : 0;
        ctx.zhang.root.position.set(0, 0, drift);
        ctx.zhang.root.rotation.set(0, Math.PI, 0);
        const base = aim(-0.04 - kick * 0.14, 0);
        applyPose(ctx.zhang, base);

        computeMuzzleAndThruster(ctx);
        ctx.orbit.update(time, {
          sunsetProgress: 0.58,
          hatchOpen: 0,
          beaconGreen: false,
          visorsClear: false,
          delegatesEgressProgress: 0,
          retreatProgress: 0,
          zhangPosition: ctx.zhang.root.position,
          muzzlePosition: tmpMuzzle,
          thrusterPosition: tmpThrusterPos,
          thrusterDir: tmpThrusterDir,
          zhangThrusterActive: false,
        });

        setCamera(
          ctx.camera,
          [lerp(0.42, 0.55, progress), 1.54, lerp(-0.88, -1.05, progress)],
          [0.05, 1.48, 0.0],
          32,
        );
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 3. Title Card over Earth's dark limb (14.0 - 19.0)
    {
      id: w.title.id,
      start: w.title.start,
      end: w.title.end,
      update({ context: ctx, time, progress }) {
        setActiveWorld(ctx, "orbit");
        hideAllHandheldProps(ctx);
        ctx.zhang.root.visible = false;
        ctx.collector.root.visible = false;
        ctx.orbit.baseOneLockerGroup.visible = false;

        ctx.orbit.update(time, {
          sunsetProgress: 0.64,
          hatchOpen: 0,
          beaconGreen: false,
          visorsClear: false,
          delegatesEgressProgress: 0,
          retreatProgress: 0,
          zhangPosition: new THREE.Vector3(),
          muzzlePosition: new THREE.Vector3(),
          thrusterPosition: new THREE.Vector3(),
          thrusterDir: new THREE.Vector3(0, 0, -1),
          zhangThrusterActive: false,
        });

        setCamera(
          ctx.camera,
          [lerp(-22, 16, progress), 14, lerp(18, 6, progress)],
          [0, -120, -240],
          44,
        );
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 4. Courtyard Museum: Entering the dimly lit hutong geological museum (19.0 - 28.0)
    {
      id: w.courtyardEnter.id,
      start: w.courtyardEnter.start,
      end: w.courtyardEnter.end,
      update({ context: ctx, time, localTime, progress }) {
        setActiveWorld(ctx, "courtyard");
        hideAllHandheldProps(ctx);
        ctx.orbit.baseOneLockerGroup.visible = false;

        ctx.zhang.root.visible = true;
        ctx.zhang.setBody(ctx.skins.zhangBody.texture);
        ctx.zhang.setClothes(ctx.skins.zhangOfficerClothes.texture);
        ctx.collector.root.visible = true;
        ctx.collector.setBody(ctx.skins.collectorBody.texture);
        ctx.collector.setClothes(ctx.skins.collectorClothes.texture);

        ctx.courtyard.ironChunks.forEach((c) => { c.visible = false; });
        ctx.courtyard.marsStone.visible = false;
        ctx.courtyard.tableTeacupZhang.visible = true;
        ctx.courtyard.tableTeacupCollector.visible = true;

        // Zhang walks quietly in from doorway toward workbench, stops cleanly
        const walkFactor = clamp01(1 - smoothstep(segmentProgress(localTime, 1.0, 4.8)));
        const zPos = lerp(2.15, 0.45, smoothstep(segmentProgress(localTime, 0.0, 4.8)));
        ctx.zhang.root.position.set(-0.75, 0, zPos);
        ctx.zhang.root.rotation.set(0, Math.PI * 0.72, 0);
        applyPose(
          ctx.zhang,
          lerpPose(idle(time), walk(localTime, 1.1), walkFactor),
        );

        // Collector sits/stands behind workbench peering through magnifier
        ctx.collector.root.position.set(0.65, 0, -0.58);
        ctx.collector.root.rotation.set(0, -0.35, 0);
        ctx.props.magnifierCollector.visible = true;
        applyPose(ctx.collector, {
          hips: [0.15, 0, 0],
          neck: [0.24, -0.25, 0],
          armR: [-1.05, 0.25, 0.1],
          armL: [-0.35, 0, -0.08],
        });

        ctx.courtyard.update(time);
        setCamera(
          ctx.camera,
          [lerp(-2.5, -1.55, smoothstep(progress)), 1.58, lerp(3.4, 2.05, smoothstep(progress))],
          [0.15, 1.18, -0.55],
          42,
        );
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 5. Courtyard Banter: Tea, meteorites, "Earth itself is a big meteorite" (28.0 - 44.0)
    {
      id: w.museumBanter.id,
      start: w.museumBanter.start,
      end: w.museumBanter.end,
      update({ context: ctx, time, localTime }) {
        setActiveWorld(ctx, "courtyard");
        hideAllHandheldProps(ctx);
        ctx.courtyard.ironChunks.forEach((c) => { c.visible = false; });
        ctx.courtyard.marsStone.visible = false;

        ctx.zhang.root.visible = true;
        ctx.zhang.setClothes(ctx.skins.zhangOfficerClothes.texture);
        ctx.zhang.root.position.set(-0.78, 0, 0.42);
        ctx.zhang.root.rotation.set(0, Math.PI * 0.68, 0);

        ctx.collector.root.visible = true;
        ctx.collector.root.position.set(0.68, 0, -0.52);
        ctx.collector.root.rotation.set(0, -0.45, 0);

        // Collector pours tea / gestures warmly (28-38s)
        const gestureWave = Math.sin(localTime * 2.2) * 0.12;
        const collectorSpeaking = localTime < 10.2;
        applyPose(ctx.collector, {
          hips: [0.05, 0, 0],
          neck: [0.04, collectorSpeaking ? -0.15 : -0.22, 0],
          armR: [collectorSpeaking ? -0.78 + gestureWave : -0.35, 0.18, 0.08],
          armL: [-0.28, 0, -0.08],
        });

        // Zhang raises teacup calmly around 38.2s ("这茶杯里的水，也是陨石")
        const liftCup = smoothstep(segmentProgress(localTime, 9.6, 11.4))
          * (1 - smoothstep(segmentProgress(localTime, 14.5, 15.8)));
        ctx.courtyard.tableTeacupZhang.visible = liftCup < 0.15;
        ctx.props.teacupZhang.visible = liftCup >= 0.15;
        const zhangBase = idle(time);
        applyPose(ctx.zhang, lerpPose(zhangBase, {
          neck: [0.04, 0.16, 0],
          armR: [-1.18, -0.18, 0.12],
          armL: [-0.15, 0, -0.06],
        }, liftCup));

        ctx.courtyard.update(time);

        // Two-angle editorial cut inside Shot 05: Collector OTS (0..10s) -> Zhang MCU (10..16s)
        if (localTime < 10.0) {
          setCamera(ctx.camera, [-1.55, 1.5, 1.55], [0.55, 1.38, -0.45], 36);
        } else {
          setCamera(ctx.camera, [0.95, 1.48, -1.2], [-0.72, 1.42, 0.38], 34);
        }
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 6. Mars Achondrite in Safe -> "Need dense iron for lathe" (44.0 - 55.5)
    {
      id: w.marsStone.id,
      start: w.marsStone.start,
      end: w.marsStone.end,
      update({ context: ctx, time, localTime, progress }) {
        setActiveWorld(ctx, "courtyard");
        hideAllHandheldProps(ctx);
        ctx.courtyard.ironChunks.forEach((c) => { c.visible = false; });
        ctx.courtyard.marsStone.visible = true;

        ctx.zhang.root.visible = true;
        ctx.zhang.setClothes(ctx.skins.zhangOfficerClothes.texture);
        ctx.zhang.root.position.set(-0.72, 0, 0.35);
        ctx.zhang.root.rotation.set(0, Math.PI * 0.72, 0);

        ctx.collector.root.visible = true;
        ctx.collector.root.position.set(0.65, 0, -0.52);
        ctx.collector.root.rotation.set(0, -0.42, 0);

        applyPose(ctx.collector, {
          hips: [0.16, 0, 0],
          neck: [0.22, -0.18, 0],
          armR: [-0.88, 0.28, 0.06],
          armL: [-0.45, -0.1, -0.05],
        });
        applyPose(ctx.zhang, {
          hips: [0.08, 0, 0],
          neck: [0.24, 0.12, 0],
          armR: [-0.2, 0, 0.05],
          armL: [-0.18, 0, -0.05],
        });

        ctx.courtyard.update(time);

        if (localTime < 6.8) {
          // Close tabletop frame on the tiny red Mars meteorite under warm lamp
          setCamera(
            ctx.camera,
            [lerp(0.28, 0.18, progress), 1.38, lerp(0.55, 0.32, progress)],
            [0.02, 0.98, -0.12],
            32,
          );
        } else {
          // Cut to Zhang's composed, inscrutable gaze
          setCamera(ctx.camera, [0.42, 1.48, -0.65], [-0.7, 1.46, 0.35], 32);
        }
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 7. Three Iron Meteorites & 180,000 Yuan ("Respect for those I'm sending them to") (55.5 - 76.0)
    {
      id: w.ironStones.id,
      start: w.ironStones.start,
      end: w.ironStones.end,
      update({ context: ctx, time, localTime }) {
        setActiveWorld(ctx, "courtyard");
        hideAllHandheldProps(ctx);
        ctx.courtyard.marsStone.visible = false;
        ctx.courtyard.ironChunks.forEach((c) => { c.visible = true; });

        ctx.zhang.root.visible = true;
        ctx.zhang.setClothes(ctx.skins.zhangOfficerClothes.texture);
        ctx.zhang.root.position.set(-0.72, 0, 0.35);
        ctx.zhang.root.rotation.set(0, Math.PI * 0.72, 0);

        ctx.collector.root.visible = true;
        ctx.collector.root.position.set(0.65, 0, -0.52);
        ctx.collector.root.rotation.set(0, -0.42, 0);

        const paying = smoothstep(segmentProgress(localTime, 7.2, 9.2))
          * (1 - smoothstep(segmentProgress(localTime, 12.0, 14.0)));
        ctx.props.phoneZhang.visible = paying > 0.2;

        applyPose(ctx.collector, {
          hips: [0.06, 0, 0],
          neck: [0.08, -0.22, 0],
          armR: [-0.75 + Math.sin(localTime * 2) * 0.08, 0.2, 0.05],
          armL: [-0.55, -0.15, -0.08],
        });
        applyPose(ctx.zhang, lerpPose(idle(time), {
          neck: [0.22, 0.08, 0],
          armR: [-0.95, -0.22, 0.08],
          armL: [-0.25, 0, -0.06],
        }, paying));

        ctx.courtyard.update(time);

        if (localTime < 7.2) {
          // Table close-up of the 3 dark dense iron meteorites
          setCamera(ctx.camera, [-0.15, 1.44, 0.72], [0.0, 0.98, -0.18], 34);
        } else if (localTime < 14.5) {
          // Two-shot across table as Zhang pays instantly
          setCamera(ctx.camera, [-1.52, 1.5, 1.35], [0.2, 1.35, -0.2], 38);
        } else {
          // Slow push onto Zhang's steady eyes: "算是我对要送的人的尊重吧"
          const push = smoothstep(segmentProgress(localTime, 14.5, 20.5));
          setCamera(
            ctx.camera,
            [lerp(0.35, 0.12, push), 1.48, lerp(-0.72, -0.35, push)],
            [-0.72, 1.48, 0.35],
            30,
          );
        }
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 8. Night CNC Lathe Workshop: Machining 36 slugs, sweeping crumbs, removing blade (76.0 - 93.0)
    {
      id: w.latheWorkshop.id,
      start: w.latheWorkshop.start,
      end: w.latheWorkshop.end,
      update({ context: ctx, time, localTime }) {
        setActiveWorld(ctx, "workshop");
        hideAllHandheldProps(ctx);
        ctx.collector.root.visible = false;

        ctx.zhang.root.visible = true;
        ctx.zhang.setBody(ctx.skins.zhangBody.texture);
        ctx.zhang.setClothes(ctx.skins.zhangWorkClothes.texture);

        const cutting = localTime < 11.6;
        const sweeping = localTime >= 11.6 && localTime < 14.6;
        const cleaned = localTime >= 14.6;

        ctx.props.brushZhang.visible = sweeping;
        ctx.workshop.slugTrayGroup.visible = localTime >= 6.0;

        if (cutting) {
          ctx.zhang.root.position.set(-0.75, 0, 0.65);
          ctx.zhang.root.rotation.set(0, Math.PI * 0.92, 0);
          applyPose(ctx.zhang, {
            hips: [0.08, 0, 0],
            neck: [0.22, 0.08, 0],
            armR: [-0.88, 0.15, 0.04],
            armL: [-0.82, -0.25, -0.04],
          });
        } else if (sweeping) {
          ctx.zhang.root.position.set(-0.22, 0, 0.62);
          ctx.zhang.root.rotation.set(0, Math.PI, 0);
          const sweepOsc = Math.sin(localTime * 7.5) * 0.25;
          applyPose(ctx.zhang, {
            hips: [0.12, 0, 0],
            neck: [0.28, sweepOsc * 0.2, 0],
            armR: [-0.92, sweepOsc, 0.06],
            armL: [-0.35, 0, -0.08],
          });
        } else {
          ctx.zhang.root.position.set(-0.18, 0, 0.62);
          ctx.zhang.root.rotation.set(0, Math.PI * 0.85, 0);
          applyPose(ctx.zhang, {
            hips: [0.08, 0, 0],
            neck: [0.16, 0.12, 0],
            armR: [-0.95, 0.1, 0.05],
            armL: [-0.9, -0.15, -0.05],
          });
        }

        ctx.workshop.update(time, cutting, cleaned);

        if (localTime < 6.0) {
          setCamera(ctx.camera, [0.95, 1.48, 1.65], [-0.35, 1.05, -0.35], 38);
        } else if (localTime < 11.6) {
          // Close-up of sparks & tray of 36 slugs
          setCamera(ctx.camera, [0.68, 1.32, 0.85], [0.05, 0.92, -0.15], 34);
        } else {
          // Cleanup & removing special cutting blade
          setCamera(ctx.camera, [-1.25, 1.48, 1.35], [-0.2, 1.08, -0.25], 38);
        }
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 9. Concealed Concrete Basement: Pulling caseless bullets, gluing meteorite slugs (93.0 - 106.0)
    {
      id: w.basementCraft.id,
      start: w.basementCraft.start,
      end: w.basementCraft.end,
      update({ context: ctx, time, localTime }) {
        setActiveWorld(ctx, "basement");
        hideAllHandheldProps(ctx);
        ctx.collector.root.visible = false;
        ctx.basement.gravelPalmTray.visible = false;

        ctx.zhang.root.visible = true;
        ctx.zhang.setClothes(ctx.skins.zhangWorkClothes.texture);
        ctx.zhang.root.position.set(0.0, 0, 1.25);
        ctx.zhang.root.rotation.set(0, Math.PI, 0);

        const loadingPhase = localTime >= 8.5;
        ctx.props.pliersZhang.visible = !loadingPhase;
        ctx.props.pistolPlain.visible = loadingPhase;

        const workOsc = Math.sin(localTime * 3.8) * 0.08;
        applyPose(ctx.zhang, {
          hips: [0.22, 0, 0],
          neck: [0.35, 0, 0],
          armR: [-0.96 + workOsc, 0.22, 0.04],
          armL: [-0.92 - workOsc, -0.22, -0.04],
        });

        computeMuzzleAndThruster(ctx);
        ctx.basement.update(time, tmpMuzzle);

        if (localTime < 7.5) {
          // Tight tabletop shot across table showing 36 caseless cartridges, pliers, & Zhang's hands
          setCamera(
            ctx.camera,
            [lerp(-0.62, 0.48, localTime / 7.5), 1.36, -0.05],
            [0.0, 0.94, 0.55],
            34,
          );
        } else {
          // Medium shot under swinging bare bulb as he slides 4 rounds into Type-2010
          setCamera(ctx.camera, [-1.15, 1.55, 0.15], [0.0, 1.22, 0.85], 38);
        }
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 10. Basement Test Fire: 4 deafening shots into EVA-wrapped meat bag -> gravel in palm (106.0 - 120.0)
    {
      id: w.basementTest.id,
      start: w.basementTest.start,
      end: w.basementTest.end,
      update({ context: ctx, time, localTime }) {
        setActiveWorld(ctx, "basement");
        hideAllHandheldProps(ctx);
        ctx.collector.root.visible = false;

        ctx.zhang.root.visible = true;
        ctx.zhang.setClothes(ctx.skins.zhangWorkClothes.texture);

        const inspecting = localTime >= 6.8;
        ctx.basement.gravelPalmTray.visible = localTime >= 9.0;
        ctx.props.pistolPlain.visible = !inspecting;
        ctx.props.knifeZhang.visible = inspecting && localTime < 9.2;

        if (!inspecting) {
          ctx.zhang.root.position.set(0.05, 0, -0.15);
          ctx.zhang.root.rotation.set(0, Math.PI * 0.82, 0);
          const kick = computeRecoilKick(time, BASEMENT_SHOT_TIMES, 0.18);
          applyPose(ctx.zhang, aim(-0.08 - kick * 0.2, 0));
        } else {
          ctx.zhang.root.position.set(0.92, 0, -1.72);
          ctx.zhang.root.rotation.set(0, Math.PI * 0.78, 0);
          applyPose(ctx.zhang, {
            hips: [0.24, 0, 0],
            neck: [0.36, 0, 0],
            armR: [-0.92, 0.14, 0.05],
            armL: [-0.88, -0.12, -0.05],
          });
        }

        computeMuzzleAndThruster(ctx);
        ctx.basement.update(time, tmpMuzzle);

        if (localTime < 2.2) {
          // Aiming down range toward EVA meat bundle
          setCamera(ctx.camera, [-0.85, 1.52, 0.65], [0.85, 1.05, -1.85], 38);
        } else if (localTime < 6.8) {
          // Dramatic low angle capturing muzzle blasts + meat bundle bullet holes
          const shake = computeRecoilKick(time, BASEMENT_SHOT_TIMES, 0.12) * 0.04;
          setCamera(
            ctx.camera,
            [-0.45 + shake, 1.02 + shake, -0.85],
            [1.15, 0.96, -2.4],
            38,
          );
        } else if (localTime < 9.2) {
          // Cutting open the EVA-cloth bundle
          setCamera(ctx.camera, [0.45, 1.35, -1.65], [1.45, 0.88, -2.5], 34);
        } else {
          // Close-up on crushed meteorite gravel—zero machining traces remain
          setCamera(ctx.camera, [0.88, 1.32, -1.85], [1.2, 0.96, -2.25], 28);
        }
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 11. Base One Locker: Leaving transponder behind, drifting into orbit (120.0 - 129.0)
    {
      id: w.base1Transponder.id,
      start: w.base1Transponder.start,
      end: w.base1Transponder.end,
      update({ context: ctx, time, localTime, progress }) {
        setActiveWorld(ctx, "orbit");
        hideAllHandheldProps(ctx);
        ctx.collector.root.visible = false;
        ctx.orbit.baseOneLockerGroup.visible = true;

        ctx.zhang.root.visible = true;
        ctx.zhang.setBody(ctx.skins.zhangBodyOrbit.texture);
        ctx.zhang.setClothes(ctx.skins.zhangEvaFull.texture);

        // Turn away from pulsing transponder on shelf and drift toward hatch
        const turnP = smoothstep(segmentProgress(localTime, 2.2, 5.0));
        const driftP = smoothstep(segmentProgress(localTime, 4.2, 8.8));
        ctx.zhang.root.position.set(
          lerp(-0.52, 0.85, driftP),
          lerp(0, 0.15, driftP),
          lerp(-0.75, 1.35, driftP),
        );
        ctx.zhang.root.rotation.set(0, lerp(-Math.PI * 0.55, 0.25, turnP), 0);
        applyPose(
          ctx.zhang,
          lerpPose(
            {
              neck: [0.1, -0.2, 0],
              armL: [-1.05, 0.15, -0.1],
              armR: [-0.25, 0, 0.1],
            },
            floatPose(time),
            driftP,
          ),
        );

        computeMuzzleAndThruster(ctx);
        ctx.orbit.update(time, {
          sunsetProgress: 0.15,
          hatchOpen: 0,
          beaconGreen: false,
          visorsClear: false,
          delegatesEgressProgress: 0,
          retreatProgress: 0,
          zhangPosition: ctx.zhang.root.position,
          muzzlePosition: tmpMuzzle,
          thrusterPosition: tmpThrusterPos,
          thrusterDir: tmpThrusterDir,
          zhangThrusterActive: false,
        });

        setCamera(
          ctx.camera,
          [lerp(-0.25, -0.65, progress), 1.48, lerp(-0.1, 0.45, progress)],
          [-1.12, 1.45, -1.16],
          38,
        );
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 12. Geosynchronous Orbit Scale: Yellow River Station, Space Elevator, Shipyard Skeleton (129.0 - 143.0)
    {
      id: w.orbitScale.id,
      start: w.orbitScale.start,
      end: w.orbitScale.end,
      update({ context: ctx, time, progress }) {
        setActiveWorld(ctx, "orbit");
        hideAllHandheldProps(ctx);
        ctx.orbit.baseOneLockerGroup.visible = false;
        ctx.collector.root.visible = false;

        ctx.zhang.root.visible = true;
        ctx.zhang.setClothes(ctx.skins.zhangEvaFull.texture);
        ctx.zhang.root.position.set(0, 0, 0);
        ctx.zhang.root.rotation.set(0, Math.PI, 0);
        applyPose(ctx.zhang, floatPose(time));

        computeMuzzleAndThruster(ctx);
        ctx.orbit.update(time, {
          sunsetProgress: lerp(0.16, 0.34, progress),
          hatchOpen: 0,
          beaconGreen: false,
          visorsClear: false,
          delegatesEgressProgress: 0,
          retreatProgress: 0,
          zhangPosition: ctx.zhang.root.position,
          muzzlePosition: tmpMuzzle,
          thrusterPosition: tmpThrusterPos,
          thrusterDir: tmpThrusterDir,
          zhangThrusterActive: false,
        });

        // Grand sweeping crane moving past Zhang to reveal colossal Yellow River wheel, Space Elevator tether, & Shipyard skeleton
        setCamera(
          ctx.camera,
          [lerp(-6.5, 4.8, smoothstep(progress)), lerp(2.8, 5.4, progress), lerp(8.5, 16.5, progress)],
          [-24 * progress, -4, -180],
          46,
        );
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 13. Solitude in the Abyss: Sunset ocean mirror, pink clouds, father's gaze (143.0 - 160.0)
    {
      id: w.voidSolitude.id,
      start: w.voidSolitude.start,
      end: w.voidSolitude.end,
      update({ context: ctx, time, progress }) {
        setActiveWorld(ctx, "orbit");
        hideAllHandheldProps(ctx);
        ctx.orbit.baseOneLockerGroup.visible = false;
        ctx.collector.root.visible = false;

        ctx.zhang.root.visible = true;
        ctx.zhang.setClothes(ctx.skins.zhangEvaFull.texture);
        ctx.zhang.root.position.set(0, Math.sin(time * 0.4) * 0.08, 0);
        ctx.zhang.root.rotation.set(0, Math.PI, 0);
        applyPose(ctx.zhang, floatPose(time * 0.7));

        computeMuzzleAndThruster(ctx);
        ctx.orbit.update(time, {
          sunsetProgress: lerp(0.34, 0.52, progress),
          hatchOpen: 0,
          beaconGreen: false,
          visorsClear: false,
          delegatesEgressProgress: 0,
          retreatProgress: 0,
          zhangPosition: ctx.zhang.root.position,
          muzzlePosition: tmpMuzzle,
          thrusterPosition: tmpThrusterPos,
          thrusterDir: tmpThrusterDir,
          zhangThrusterActive: false,
        });

        // Orbit smoothly around Zhang so Earth's sunset sphere fills the abyss behind him
        const angle = lerp(-0.6, 0.9, smoothstep(progress));
        setCamera(
          ctx.camera,
          [Math.sin(angle) * 4.2, 1.9, Math.cos(angle) * 4.2],
          [0, 0.4, -22],
          42,
        );
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 14. Yellow River Station Egress (Scope POV): RED -> GREEN, hatch opens, 17+ white suits emerge (160.0 - 176.0)
    {
      id: w.stationEgress.id,
      start: w.stationEgress.start,
      end: w.stationEgress.end,
      update({ context: ctx, time, localTime, progress }) {
        setActiveWorld(ctx, "orbit");
        hideAllHandheldProps(ctx);
        ctx.orbit.baseOneLockerGroup.visible = false;
        ctx.collector.root.visible = false;

        ctx.zhang.root.visible = true;
        ctx.zhang.setClothes(ctx.skins.zhangEvaFull.texture);
        ctx.zhang.root.position.set(0, 0, 0);
        ctx.zhang.root.rotation.set(0, Math.PI, 0);
        ctx.props.scopeInHandL.visible = true;
        applyPose(ctx.zhang, {
          hips: [-0.08, 0, 0],
          neck: [0.02, 0, 0],
          armL: [-1.45, -0.25, 0.12],
          armR: [-0.35, 0, 0.15],
        });

        const beaconGreen = localTime >= 2.8;
        const hatchOpen = smoothstep(segmentProgress(localTime, 3.4, 6.2));
        const egress = smoothstep(segmentProgress(localTime, 5.5, 13.5));
        const visorsClear = localTime >= 12.2;

        computeMuzzleAndThruster(ctx);
        ctx.orbit.update(time, {
          sunsetProgress: lerp(0.52, 0.6, progress),
          hatchOpen,
          beaconGreen,
          visorsClear,
          delegatesEgressProgress: egress,
          retreatProgress: 0,
          zhangPosition: ctx.zhang.root.position,
          muzzlePosition: tmpMuzzle,
          thrusterPosition: tmpThrusterPos,
          thrusterDir: tmpThrusterDir,
          zhangThrusterActive: false,
        });

        // First 1.8s: Zhang raising scope with left hand -> then snap to high-mag optical Scope POV!
        const inScope = localTime >= 1.8;
        if (!inScope) {
          setCamera(ctx.camera, [-1.4, 1.55, -1.6], [0, 1.4, 0], 36);
        } else {
          const zoomFov = lerp(12.5, 5.8, smoothstep(segmentProgress(localTime, 5.8, 13.5)));
          setCamera(
            ctx.camera,
            [0.2, 1.5, -1.2],
            [0, 9.2, -216],
            zoomFov,
          );
        }
        updateHud(
          ctx.hud,
          time,
          inScope,
          visorsClear ? "5000m · TARGET VISORS CLEAR" : "5000m · AIRLOCK MONITOR",
        );
      },
    },

    // 15. Precision Ritual: Release scope, twist off right EVA glove, warm hand in sunlight, draw pistol & snap scope (176.0 - 194.0)
    {
      id: w.gloveAndArm.id,
      start: w.gloveAndArm.start,
      end: w.gloveAndArm.end,
      update({ context: ctx, time, localTime, progress }) {
        setActiveWorld(ctx, "orbit");
        hideAllHandheldProps(ctx);
        ctx.orbit.baseOneLockerGroup.visible = false;
        ctx.collector.root.visible = false;
        ctx.zhang.root.visible = true;

        // Stage sub-beats within Shot 15:
        // 0..3.0s: Scope released, floats before visor
        // 3.0..7.0s: Left hand twists off right EVA glove -> glove drifts away
        // 7.0..11.2s: Turns bare/thin-cloth right hand into dying golden sunbeam, draws pistol
        // 11.2..15.0s: Left hand catches floating scope & snaps magnetically onto pistol
        // 15.0..18.0s: Raises scoped pistol to eye line
        const gloveOff = localTime >= 3.2;
        const pistolDrawn = localTime >= 9.0;
        const scopeSnapped = localTime >= 14.4;

        ctx.zhang.setClothes(
          gloveOff ? ctx.skins.zhangEvaNoRightGlove.texture : ctx.skins.zhangEvaFull.texture,
        );

        ctx.props.floatingScope.visible = !scopeSnapped;
        ctx.props.pistolPlain.visible = pistolDrawn && !scopeSnapped;
        ctx.props.pistolWithScope.visible = scopeSnapped;

        // Floating scope hovers before visor until left hand grabs it at 11.5..14.4s
        const grabP = smoothstep(segmentProgress(localTime, 11.5, 14.4));
        ctx.props.floatingScope.position.set(
          lerp(0.18, 0.25, grabP),
          lerp(1.52 + Math.sin(time * 1.8) * 0.03, 1.38, grabP),
          lerp(-0.62, -0.52, grabP),
        );
        ctx.props.floatingScope.rotation.set(0.1, Math.PI + (1 - grabP) * localTime * 0.25, 0);

        // Detached right glove floats away downward/left after 3.2s
        if (gloveOff && localTime < 10.5) {
          const dt = localTime - 3.2;
          ctx.props.floatingGlove.visible = true;
          ctx.props.floatingGlove.position.set(
            0.36 + dt * 0.14,
            1.15 - dt * 0.08,
            -0.38 - dt * 0.11,
          );
          ctx.props.floatingGlove.rotation.set(dt * 0.7, dt * 1.1, dt * 0.4);
        }

        // Body yaw turns hand toward sunset sun (-X/-Z) at 6.5..10s, then locks back toward station (-Z)
        const sunTurn = Math.sin(smoothstep(segmentProgress(localTime, 6.2, 11.2)) * Math.PI) * 0.45;
        ctx.zhang.root.position.set(0, 0, 0);
        ctx.zhang.root.rotation.set(0, Math.PI - sunTurn, 0);

        let pose: Pose;
        if (localTime < 3.2) {
          pose = {
            hips: [-0.08, 0, 0],
            armL: [-1.15, -0.1, 0.15],
            armR: [-0.45, 0, 0.14],
          };
        } else if (localTime < 6.8) {
          // Left hand crosses to right wrist ring
          const twist = smoothstep(segmentProgress(localTime, 3.2, 5.2));
          pose = {
            hips: [-0.08, 0, 0],
            neck: [0.16, -0.1, 0],
            armR: [-0.95, -0.25, 0.05],
            armL: [-1.05, lerp(-0.1, -0.62, twist), 0.1],
          };
        } else if (localTime < 11.5) {
          // Warming thin-gloved hand in dwindling sunbeam, then drawing pistol from right pouch
          const drawP = smoothstep(segmentProgress(localTime, 8.8, 11.2));
          pose = lerpPose(
            {
              hips: [-0.05, 0, 0],
              neck: [0.1, -0.2, 0],
              armR: [-1.25, -0.35, -0.1],
              armL: [-0.55, 0, -0.18],
            },
            {
              hips: [-0.05, 0, 0],
              neck: [0.12, 0, 0],
              armR: [-0.95, 0.05, 0.08],
              armL: [-0.8, -0.15, -0.1],
            },
            drawP,
          );
        } else {
          // Snap scope & raise pistol into firing lock
          const raiseP = smoothstep(segmentProgress(localTime, 14.4, 17.5));
          pose = lerpPose(
            {
              hips: [-0.05, 0, 0],
              armR: [-1.05, 0.12, 0.06],
              armL: [-1.18, -0.38, -0.05],
            },
            aim(-0.03, 0),
            raiseP,
          );
        }
        applyPose(ctx.zhang, pose);

        computeMuzzleAndThruster(ctx);
        ctx.orbit.update(time, {
          sunsetProgress: lerp(0.6, 0.65, progress),
          hatchOpen: 1,
          beaconGreen: true,
          visorsClear: true,
          delegatesEgressProgress: 1,
          retreatProgress: 0,
          zhangPosition: ctx.zhang.root.position,
          muzzlePosition: tmpMuzzle,
          thrusterPosition: tmpThrusterPos,
          thrusterDir: tmpThrusterDir,
          zhangThrusterActive: false,
        });

        setCamera(
          ctx.camera,
          [lerp(0.85, 0.65, progress), lerp(1.42, 1.52, progress), lerp(-1.25, -1.05, progress)],
          [0.08, 1.32, -0.18],
          36,
        );
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 16. Vacuum Barrage: 30 silent rounds across 3 targets & 2 mag swaps (194.0 - 206.0)
    {
      id: w.vacuumBarrage.id,
      start: w.vacuumBarrage.start,
      end: w.vacuumBarrage.end,
      update({ context: ctx, time, localTime, progress }) {
        setActiveWorld(ctx, "orbit");
        hideAllHandheldProps(ctx);
        ctx.orbit.baseOneLockerGroup.visible = false;
        ctx.collector.root.visible = false;

        ctx.zhang.root.visible = true;
        ctx.zhang.setClothes(ctx.skins.zhangEvaNoRightGlove.texture);
        ctx.props.pistolWithScope.visible = true;

        // Subtle backward Newton recoil drift per shot fired
        let shotsFired = 0;
        for (const ft of VACUUM_FIRE_TIMES) {
          if (time >= ft) shotsFired++;
        }
        ctx.zhang.root.position.set(0, 0, shotsFired * 0.011);
        ctx.zhang.root.rotation.set(0, Math.PI, 0);

        const kick = computeRecoilKick(time, VACUUM_FIRE_TIMES, 0.11);
        const swap1 = Math.sin(segmentProgress(localTime, 3.05, 4.15) * Math.PI);
        const swap2 = Math.sin(segmentProgress(localTime, 5.85, 6.95) * Math.PI);
        const magDip = Math.max(swap1, swap2);

        const aimPose = aim(-0.03 - kick * 0.12, 0);
        const swapPose: Pose = {
          hips: [0, 0, 0],
          neck: [0.16, 0, 0],
          armR: [-0.95, 0.25, 0.08],
          armL: [-0.45, -0.3, -0.1],
        };
        applyPose(ctx.zhang, lerpPose(aimPose, swapPose, magDip));

        computeMuzzleAndThruster(ctx);
        ctx.orbit.update(time, {
          sunsetProgress: lerp(0.65, 0.71, progress),
          hatchOpen: 1,
          beaconGreen: true,
          visorsClear: true,
          delegatesEgressProgress: 1,
          retreatProgress: 0,
          zhangPosition: ctx.zhang.root.position,
          muzzlePosition: tmpMuzzle,
          thrusterPosition: tmpThrusterPos,
          thrusterDir: tmpThrusterDir,
          zhangThrusterActive: false,
        });

        // Intercut between crisp Scope Crosshair POV & exterior side profile showing silent flashes!
        const inScope =
          (localTime >= 1.2 && localTime < 2.9) ||
          (localTime >= 4.2 && localTime < 5.7) ||
          (localTime >= 7.0 && localTime < 8.7);

        if (inScope) {
          const targetIdx = localTime < 3.5 ? 0 : localTime < 6.3 ? 1 : 2;
          const tx = ctx.orbit.delegateBaseOffsets[targetIdx]![0];
          const ty = ctx.orbit.stationGroup.position.y + ctx.orbit.delegateBaseOffsets[targetIdx]![1] + 1.35;
          const tz = ctx.orbit.stationGroup.position.z + 29.5;
          setCamera(
            ctx.camera,
            [0.08, 1.48 + kick * 0.04, -1.1],
            [tx + kick * 0.12, ty + kick * 0.25, tz],
            5.5,
          );
          updateHud(ctx.hud, time, true, `TARGET 0${targetIdx + 1} · LOCK · ${shotsFired}/30`);
        } else {
          setCamera(
            ctx.camera,
            [lerp(0.88, 1.05, progress), 1.46, lerp(-1.18, -0.75, progress)],
            [0.02, 1.38, -0.15],
            34,
          );
          updateHud(ctx.hud, time, false, "");
        }
      },
    },

    // 17. Ten-Second Bullet Flight & Photo Lineup (206.0 - 217.0)
    {
      id: w.bulletFlight.id,
      start: w.bulletFlight.start,
      end: w.bulletFlight.end,
      update({ context: ctx, time, localTime, progress }) {
        setActiveWorld(ctx, "orbit");
        hideAllHandheldProps(ctx);
        ctx.orbit.baseOneLockerGroup.visible = false;
        ctx.collector.root.visible = false;

        ctx.zhang.root.visible = true;
        ctx.zhang.setClothes(ctx.skins.zhangEvaNoRightGlove.texture);
        ctx.props.pistolWithScope.visible = true;
        ctx.zhang.root.position.set(0, 0, 0.33);
        ctx.zhang.root.rotation.set(0, Math.PI, 0);
        applyPose(ctx.zhang, aim(-0.03, 0));

        computeMuzzleAndThruster(ctx);
        ctx.orbit.update(time, {
          sunsetProgress: lerp(0.71, 0.77, progress),
          hatchOpen: 1,
          beaconGreen: true,
          visorsClear: true,
          delegatesEgressProgress: 1,
          retreatProgress: 0,
          zhangPosition: ctx.zhang.root.position,
          muzzlePosition: tmpMuzzle,
          thrusterPosition: tmpThrusterPos,
          thrusterDir: tmpThrusterDir,
          zhangThrusterActive: false,
        });

        if (localTime < 5.5) {
          // Glide alongside the flying bullet swarm crossing black space toward Yellow River Station
          const pFlight = localTime / 5.5;
          const bZ = lerp(-28, -145, pFlight);
          setCamera(
            ctx.camera,
            [lerp(1.4, -1.6, pFlight), lerp(3.4, 6.2, pFlight), bZ + 4.8],
            [0, lerp(3.8, 7.6, pFlight), bZ - 28],
            42,
          );
        } else {
          // Cut to unsuspecting delegates lined up at Yellow River Station as photographer finishes framing
          const pLine = (localTime - 5.5) / 5.5;
          setCamera(
            ctx.camera,
            [lerp(-5.5, 4.5, pLine), 9.6, -203],
            [0, 9.2, -216],
            36,
          );
        }
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 18. Impact & Chaos: Vapor bursts, cracked visor & freezing blood crystals, "陨石雨！" (217.0 - 234.0)
    {
      id: w.impactChaos.id,
      start: w.impactChaos.start,
      end: w.impactChaos.end,
      update({ context: ctx, time, localTime, progress }) {
        setActiveWorld(ctx, "orbit");
        hideAllHandheldProps(ctx);
        ctx.orbit.baseOneLockerGroup.visible = false;
        ctx.collector.root.visible = false;
        ctx.zhang.root.visible = false;

        const retreat = smoothstep(segmentProgress(localTime, 6.2, 16.2));

        ctx.orbit.update(time, {
          sunsetProgress: lerp(0.77, 0.84, progress),
          hatchOpen: 1,
          beaconGreen: true,
          visorsClear: true,
          delegatesEgressProgress: 1,
          retreatProgress: retreat,
          zhangPosition: new THREE.Vector3(),
          muzzlePosition: new THREE.Vector3(),
          thrusterPosition: new THREE.Vector3(),
          thrusterDir: new THREE.Vector3(0, 0, -1),
          zhangThrusterActive: false,
        });

        if (localTime < 3.2) {
          // Medium shot catching first white oxygen & thruster blowouts
          setCamera(ctx.camera, [2.2, 9.6, -205], [0, 9.0, -216], 36);
        } else if (localTime < 7.2) {
          // Tight shot on Target 1 as helmet visor spiderwebs with red blood & ejects frozen blood-ice crystals
          const push = segmentProgress(localTime, 3.2, 7.2);
          setCamera(
            ctx.camera,
            [lerp(-1.2, -1.7, push), 9.65, lerp(-209.5, -210.8, push)],
            [-2.4, 9.55, -215.2],
            32,
          );
        } else {
          // Wide shot of panicking survivors blasting thrusters dragging 5 hit casualties back into hatch
          const p = segmentProgress(localTime, 7.2, 17.0);
          setCamera(
            ctx.camera,
            [lerp(-8, 12, p), lerp(11, 14, p), lerp(-196, -186, p)],
            [0, 9, -222],
            44,
          );
        }
        updateHud(ctx.hud, time, false, "");
      },
    },

    // 19. Epilogue: Thruster burn toward Base One, Earth falls into night, Father's gaze (234.0 - 252.0)
    {
      id: w.epilogue.id,
      start: w.epilogue.start,
      end: w.epilogue.end,
      update({ context: ctx, time, localTime, progress }) {
        setActiveWorld(ctx, "orbit");
        hideAllHandheldProps(ctx);
        ctx.orbit.baseOneLockerGroup.visible = false;
        ctx.collector.root.visible = false;

        ctx.zhang.root.visible = true;
        ctx.zhang.setClothes(ctx.skins.zhangEvaFull.texture);

        const burnActive = localTime < 8.0;
        const travel = smoothstep(segmentProgress(localTime, 0.2, 12.0));
        ctx.zhang.root.position.set(travel * 4.5, travel * 0.9, 0.4 + travel * 6.5);
        ctx.zhang.root.rotation.set(0.08, Math.PI * 0.78, 0);
        applyPose(ctx.zhang, floatPose(time * 0.65));

        computeMuzzleAndThruster(ctx);
        ctx.orbit.update(time, {
          sunsetProgress: lerp(0.84, 1.0, progress),
          hatchOpen: 0,
          beaconGreen: false,
          visorsClear: false,
          delegatesEgressProgress: 0,
          retreatProgress: 0,
          zhangPosition: ctx.zhang.root.position,
          muzzlePosition: tmpMuzzle,
          thrusterPosition: tmpThrusterPos,
          thrusterDir: tmpThrusterDir,
          zhangThrusterActive: burnActive,
        });

        const zp = ctx.zhang.root.position;
        setCamera(
          ctx.camera,
          [zp.x - 2.6, zp.y + 1.4, zp.z - 3.4],
          [zp.x + 8 * progress, zp.y + 1.0, zp.z + 18 * progress],
          42,
        );
        updateHud(ctx.hud, time, false, "");
      },
    },
  ];
}
