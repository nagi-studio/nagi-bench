import * as THREE from "three";
import { leanInspect, pistolAim, stand, workHands } from "../world/cast";
import type { Pose } from "@agentbench/voxel-kit";
import { BASEMENT_SHOT_TIMES } from "../cues/sound";
import {
  FShot, activateSets, camLerp, camSet, drift, lerp, pulse, win, wrapShot,
} from "./common";
import { hash01 } from "../fx/particles";
import { placePropMetres } from "../art/props";

const BUNDLE_BASE = new THREE.Vector3(-2.15, 0.65, -3.2);

export function buildAct2Shots(): FShot[] {
  const shots: FShot[] = [];

  // ==========================================================================
  // S19 WORKSHOP WIDE — empty hall, one lit CNC machine
  // ==========================================================================
  shots.push(wrapShot("S19_workshop_wide", 158, 165, (ctx, t) => {
    activateSets(ctx, ["workshop"]);
    const { workshop, zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x0c121a);
    ctx.scene.fog = new THREE.Fog(0x0d141e, 14, 44);

    // CNC vise world pos after cnc scale 1.18: (0, 1.51, -1)
    workshop.viseRock.visible = t < 164.2;
    workshop.rodPiece.visible = t >= 161.2 && t < 164.2;
    workshop.specialTool.visible = true;
    workshop.debrisPile.visible = false;
    workshop.specialTool.position.set(1.35, 1.36, -0.9);
    workshop.cutter.rotation.x = t * 75.0;
    workshop.spindleHead.position.x = Math.sin(t * 0.9) * 0.12;

    // Zhang clamps rock then steps to control panel on right
    zhangIndoor.body("stern");
    zhangIndoor.clothes("__default");
    if (t < 160.8) {
      const u = win(t, 158.2, 160.8);
      zhangIndoor.place(lerp(-0.8, -0.45, u), 0, lerp(2.4, 0.95, u), Math.PI);
      zhangIndoor.pose(workHands(t, 2.2));
      zhangIndoor.showProps();
    } else {
      const u = win(t, 160.8, 162.4);
      const x = lerp(-0.45, 1.85, u), z = lerp(0.95, 1.25, u);
      if (t < 162.4) {
        zhangIndoor.place(x, 0, z, lerp(Math.PI, Math.PI - 0.85, u));
        zhangIndoor.pose(workHands(t, 2.0)); // brief walk blended roughly; movePath nicer below
      } else {
        // at control panel (world ~ (2.77, 2.4, 0.36)) — stands slightly left of panel facing it
        zhangIndoor.place(2.05, 0, 1.15, Math.PI - 0.95);
        zhangIndoor.pose({ ...workHands(t, 1.3), armR: [-1.15, -0.2, 0.15], neck: [-0.18, -0.1, 0] });
      }
      zhangIndoor.showProps();
    }
    zhangIndoor.show(true);
    workshop.cncScreen.setState(t < 163.4 ? 0 : 6, t >= 160.0);

    updateWorkshopSparks(workshop.sparks, workshop.mist, t, new THREE.Vector3(0, 1.53, -0.95), t > 160.0 && t < 163.3 ? 1 : 0);

    camLerp(ctx, [-6.5, 3.6, 8.2], [-3.8, 2.8, 6.4], [0.4, 1.6, -0.8], [0.6, 1.65, -0.8], win(t, 158, 165), 44, 39);
    ctx.post.apply({ fade: 1 - win(t, 158, 159.6), vignette: 0.44, tint: new THREE.Color(0.92, 0.99, 1.07), bloom: undefined } as any);
    ctx.post.bloom.strength = 0.5;
  }));

  // S20a CUT MACRO
  shots.push(wrapShot("S20a_cut_macro", 165, 169.5, (ctx, t) => {
    activateSets(ctx, ["workshop"]);
    const { workshop } = ctx;
    ctx.scene.background = new THREE.Color(0x0c121a);
    workshop.viseRock.visible = false;
    workshop.rodPiece.visible = true;
    workshop.specialTool.visible = true;
    workshop.debrisPile.visible = false;
    workshop.cutter.rotation.x = t * 80.0;
    workshop.spindleHead.position.x = Math.sin(t * 0.8) * 0.08;

    workshop.cncScreen.setState(t < 167.4 ? Math.round(lerp(5, 8, win(t, 165, 166.5))) : Math.round(lerp(8, 18, win(t, 167.4, 169.5))), true);
    updateWorkshopSparks(workshop.sparks, workshop.mist, t, new THREE.Vector3(workshop.spindleHead.position.x * 1.18, 1.52, -0.95), 1);

    camLerp(ctx, [0.95, 1.78, 0.45], [0.62, 1.68, 0.25], [0.05, 1.5, -0.98], [0.0, 1.5, -0.98], win(t, 165, 169.5), 34, 30);
    ctx.post.apply({ vignette: 0.48, tint: new THREE.Color(0.96, 0.99, 1.05) });
    ctx.post.bloom.strength = 0.62;
  }));

  // S20b TRAY OF 36 SEGMENTS
  shots.push(wrapShot("S20b_tray_36", 169.5, 173, (ctx, t) => {
    activateSets(ctx, ["workshop"]);
    const { workshop, zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x0c121a);

    // Zhang stands on far side of side table (z=0.45) facing +Z toward tray at z=1.2
    zhangIndoor.show(true);
    zhangIndoor.place(3.15, 0, 0.25, 0.12);
    zhangIndoor.pose({ ...workHands(t, 3.2), armR: [-0.85 + Math.sin(t*5)*0.15, -0.1, 0.1], armL: [-0.7, 0.15, -0.1] });
    zhangIndoor.body("stern");
    zhangIndoor.showProps();

    workshop.trayPieces.visible = true;
    workshop.debrisPile.visible = false;
    workshop.viseRock.visible = false;
    workshop.rodPiece.visible = false;
    workshop.cncScreen.setState(t < 170.5 ? Math.round(lerp(22, 26, win(t, 169.5, 170.5))) : Math.round(lerp(26, 36, win(t, 170.5, 172.4))), t < 171.2);

    const dummy = new THREE.Object3D();
    const countFloat = t < 170.5 ? lerp(10, 14, win(t, 169.5, 170.5)) : lerp(14, 36, win(t, 170.5, 172.4));
    for (let i = 0; i < 36; i++) {
      const col = i % 6, row = Math.floor(i / 6);
      const vis = Math.max(0, Math.min(1, countFloat - i));
      dummy.position.set(3.5 - 0.32 + col * 0.128, 0.935 + 0.035 * vis, 1.2 - 0.2 + row * 0.08);
      dummy.scale.set(vis, vis, vis);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      workshop.trayPieces.setMatrixAt(i, dummy.matrix);
    }
    workshop.trayPieces.instanceMatrix.needsUpdate = true;

    // Pure overhead graphic shot of the 36 dark cylinders filling the black inspection tray
    camLerp(ctx, [3.5, 1.92, 1.32], [3.5, 1.68, 1.25], [3.5, 0.92, 1.2], [3.5, 0.92, 1.2], win(t, 169.5, 173), 30, 28);
    ctx.post.apply({ vignette: 0.46, tint: new THREE.Color(0.95, 0.99, 1.05) });
  }));

  // S21a CLEAN DEBRIS — brush sweep & vial on stainless side table
  shots.push(wrapShot("S21a_clean_debris", 173, 178, (ctx, t) => {
    activateSets(ctx, ["workshop"]);
    const { workshop, zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x0c121a);
    workshop.viseRock.visible = false;
    workshop.rodPiece.visible = false;
    workshop.debrisPile.visible = true;
    workshop.vial.visible = true;
    workshop.vial.position.set(3.28, 0.965, 1.12);
    workshop.specialTool.visible = true;
    workshop.specialTool.position.set(3.95, 0.955, 1.25);
    workshop.specialTool.rotation.set(0, 0.5, 0);

    // debris pile shrinks into vial as he brushes
    const sweepP = win(t, 174.0, 177.4);
    workshop.debrisPile.scale.setScalar(Math.max(0.05, 1 - sweepP * 0.95));
    workshop.debrisPile.position.set(0, 0, sweepP * -0.08);

    // Zhang on far side of side table (z=0.52) facing +Z toward table; camera on near side (+z) never inside him
    zhangIndoor.show(true);
    zhangIndoor.place(3.22, 0, 0.52, 0.08);
    zhangIndoor.pose({ ...workHands(t, 4.5), neck: [0.38, -0.05, 0] });
    zhangIndoor.body("stern");
    zhangIndoor.showProps("brush");

    camLerp(ctx, [3.65, 1.72, 2.32], [3.48, 1.58, 2.14], [3.28, 0.98, 1.15], [3.26, 0.98, 1.14], win(t, 173, 178), 32, 30);
    ctx.post.apply({ vignette: 0.5, tint: new THREE.Color(0.94, 0.99, 1.06) });
    ctx.post.bloom.strength = 0.32;
  }));

  // S21b REMOVE SPECIAL TOOL — wrench, into canvas tool bag, noir iris out
  shots.push(wrapShot("S21b_remove_tool", 178, 183, (ctx, t) => {
    activateSets(ctx, ["workshop"]);
    const { workshop, zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x0c121a);
    workshop.viseRock.visible = false;
    workshop.rodPiece.visible = false;
    workshop.debrisPile.visible = false;
    workshop.specialTool.visible = true;
    workshop.toolBag.visible = true;

    // tool starts on side table (3.85, 0.96, 1.28) and moves into tool bag (4.12, 0.91, 1.32)
    const carry = win(t, 180.5, 181.5);
    if (t < 180.5) {
      workshop.specialTool.position.set(3.82, 0.96, 1.25);
      workshop.specialTool.rotation.set(0, 0.4, 0);
    } else {
      const u = carry;
      workshop.specialTool.position.set(lerp(3.82, 4.12, u), lerp(0.96, 1.08, u) + Math.sin(u * Math.PI) * 0.26, lerp(1.25, 1.32, u));
      workshop.specialTool.rotation.set(u * 0.8, 0.4, u * 1.2);
      workshop.specialTool.visible = t < 181.45;
    }

    zhangIndoor.show(true);
    zhangIndoor.body("stern");
    // Zhang stands on far side of table z=0.55 facing +Z toward tools & camera
    if (t < 180.5) {
      zhangIndoor.place(3.75, 0, 0.55, -0.05);
      zhangIndoor.pose({ ...workHands(t, 7), armR: [-1.05 + Math.sin(t * 12) * 0.16, -0.15, 0.1], neck: [0.4, 0, 0] });
      zhangIndoor.showProps("wrench");
    } else if (t < 181.4) {
      zhangIndoor.place(3.6, 0, 0.55, 0);
      zhangIndoor.pose({ ...workHands(t, 3), armR: [-1.2 + carry * 0.3, -0.25 * carry, 0.12], neck: [0.35, 0.1, 0] });
      zhangIndoor.showProps();
    } else {
      // wipes tool site clean with white cloth
      zhangIndoor.place(3.65, 0, 0.55, 0);
      zhangIndoor.pose({ ...workHands(t, 6), neck: [0.38, -0.05, 0] });
      zhangIndoor.showProps("cloth");
    }

    ctx.post.apply({ vignette: 0.5, tint: new THREE.Color(0.94, 0.99, 1.06), iris: win(t, 181.75, 182.95) });
    ctx.post.bloom.strength = 0.32;
    camLerp(ctx, [3.85, 1.7, 2.3], [3.92, 1.6, 2.2], [3.8, 1.0, 1.25], [3.86, 1.0, 1.26], win(t, 178, 183), 32, 30);
  }));

  // ==========================================================================
  // S22 BASEMENT ASSEMBLY
  // ==========================================================================
  shots.push(wrapShot("S22_basement_build", 183, 196.5, (ctx, t) => {
    activateSets(ctx, ["basement"]);
    const { basement, zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x050507);

    zhangIndoor.clothes("__default");
    zhangIndoor.body("stern");
    zhangIndoor.show(true);
    zhangIndoor.place(0.2, 0, -1.95, 0.08);

    const baseX = 0.25 - 0.38, baseZ = -1.3 - 0.17;
    basement.cartridges.forEach((c, k) => {
      const col = k % 6, row = Math.floor(k / 6);
      const matX = baseX + col * 0.135, matZ = baseZ + row * 0.068;
      const matY = basement.tableTopY + 0.045;
      const pullT = 184.1 + k * 0.12;
      const glueT = 189.0 + k * 0.114;

      c.group.rotation.set(0, 0, 0);
      c.group.position.set(matX, matY, matZ);
      c.head.visible = t < pullT;
      c.meteorHead.visible = t >= glueT;
      c.head.position.y = 0.38;
      c.group.visible = true;

      if (t >= pullT && t < pullT + 0.4) {
        const u = (t - pullT) / 0.4;
        c.group.position.set(lerp(matX, 0.32, 0.7), lerp(matY, basement.tableTopY + 0.22, Math.sin(u * Math.PI * 0.5)), lerp(matZ, -1.35, 0.7));
        if (u > 0.5) c.head.position.y = 0.38 + (u - 0.5) * 0.55;
      }
      if (k < 4 && t >= 194.45 + k * 0.2) c.group.visible = false;
    });

    if (t < 188.6) {
      zhangIndoor.pose({ ...workHands(t, 5.5), neck: [0.38, 0, 0] });
      zhangIndoor.showProps("pliers");
    } else if (t < 192.7) {
      zhangIndoor.pose({ ...workHands(t, 3.6), neck: [0.4, 0, 0] });
      zhangIndoor.showProps("gluegun");
    } else {
      zhangIndoor.pose({ ...workHands(t, 5.2), neck: [0.42, 0, 0] });
      if (t >= 194.6) zhangIndoor.showProps("pistol", "mag");
      else zhangIndoor.showProps("mag");
    }

    basement.pistolProp.group.visible = t < 194.6;
    if (basement.pistolProp.group.visible) {
      placePropMetres(basement.root, basement.pistolProp.group, 0.235, [0.62, basement.tableTopY + 0.04, -1.15], [0, -0.35, Math.PI / 2]);
    }

    const d = drift(t, 0.008);
    if (t < 188.6) {
      camLerp(ctx, [0.15 + d[0], 1.86, -0.72], [0.2 + d[0], 1.7, -0.85], [0.25, 0.92, -1.3], [0.3, 0.98, -1.32], win(t, 183, 188.6), 32, 30);
    } else if (t < 193.0) {
      camLerp(ctx, [-0.35 + d[0], 1.55, -0.75], [-0.22 + d[0], 1.5, -0.82], [0.28, 1.08, -1.38], [0.28, 1.08, -1.38], win(t, 188.6, 193.0), 32, 30);
    } else {
      camLerp(ctx, [0.95, 1.5, -0.6], [0.85, 1.44, -0.68], [0.45, 1.15, -1.45], [0.45, 1.18, -1.45], win(t, 193.0, 196.5), 34, 32);
    }
    ctx.post.apply({ fade: 1 - win(t, 183, 183.9), vignette: 0.56, contrast: 1.08, tint: new THREE.Color(1.03, 0.97, 0.88) });
    ctx.post.bloom.strength = 0.24;
    ctx.post.bloom.strength = 0.32;
  }));

  // ==========================================================================
  // S23 BASEMENT FIRE
  // ==========================================================================
  shots.push(wrapShot("S23_basement_fire", 196.5, 206, (ctx, t) => {
    activateSets(ctx, ["basement"]);
    const { basement, zhangIndoor, post } = ctx;
    ctx.scene.background = new THREE.Color(0x050507);

    zhangIndoor.clothes("__default");
    zhangIndoor.body("stern");
    zhangIndoor.show(true);
    basement.pistolProp.group.visible = false;
    basement.magProp.visible = false;

    basement.cartridges.forEach((c, k) => {
      c.group.visible = k >= 4;
      c.group.position.set(0.25 - 0.38 + (k % 6) * 0.135, basement.tableTopY + 0.045, -1.3 - 0.17 + Math.floor(k / 6) * 0.068);
      c.head.visible = false;
      c.meteorHead.visible = true;
    });

    let flashAmt = 0, recoilSum = 0, slideKick = 0, bundleJolt = 0;
    for (const ts of BASEMENT_SHOT_TIMES) {
      flashAmt += pulse(t, ts, 0.002, 0.075);
      recoilSum += pulse(t, ts, 0.008, 0.085);
      slideKick += pulse(t, ts, 0.004, 0.038);
      bundleJolt += pulse(t, ts, 0.005, 0.11);
    }
    let rackPull = 0;
    if (t >= 196.7 && t < 197.12) rackPull = Math.sin(((t - 196.7) / 0.42) * Math.PI);
    const totalSlideBack = Math.min(1.0, rackPull + slideKick * 0.85);

    const target = BUNDLE_BASE;
    const standX = -0.15, standZ = -1.95;
    if (t < 197.25) {
      zhangIndoor.place(0.15, 0, -1.95, -0.15);
      zhangIndoor.pose({ ...stand(t), armR: [-1.45 + rackPull * 0.08, 0.1, 0.12], armL: [-1.35, -0.35, -0.1], neck: [0.28, -0.05, 0] });
    } else {
      const turn = win(t, 197.25, 197.95);
      const px = lerp(0.15, standX, turn), pz = lerp(-1.95, standZ, turn);
      const yawToBundle = Math.atan2(target.x - px, target.z - pz);
      zhangIndoor.place(px, 0, pz, lerp(-0.15, yawToBundle, turn));
      zhangIndoor.pose(pistolAim(0.06 - recoilSum * 0.12, recoilSum * 0.85, false));
    }
    zhangIndoor.showProps("pistol");

    const homeZ = -0.91;
    ctx.basementPistolSlide.position.z = homeZ - totalSlideBack * 0.55;

    zhangIndoor.figure.root.updateMatrixWorld(true);
    const pistolObj = zhangIndoor.props["pistol"];
    const muzzleLocal = new THREE.Vector3(0, 1.69, 3.4);
    const muzzleWorld = muzzleLocal.applyMatrix4(pistolObj.matrixWorld);
    const muzzleDir = new THREE.Vector3(0, 0, 1).applyQuaternion(pistolObj.getWorldQuaternion(new THREE.Quaternion())).normalize();

    // Muzzle flash 3D tongues
    const flame = ensureBasementFlame(pistolObj);
    flame.visible = flashAmt > 0.03 && t >= 198.6;
    if (flame.visible) {
      const s = 0.75 + flashAmt * 0.8;
      flame.scale.set(s, s, s * (0.8 + hash01(Math.floor(t * 200), 3) * 0.5));
      flame.rotation.z = hash01(Math.floor(t * 180), 5) * Math.PI;
    }

    basement.bundleGroup.position.set(BUNDLE_BASE.x - bundleJolt * 0.05, BUNDLE_BASE.y + bundleJolt * 0.015, BUNDLE_BASE.z - bundleJolt * 0.04);
    basement.bundleGroup.rotation.set(-bundleJolt * 0.22, bundleJolt * 0.08, bundleJolt * 0.15);
    ctx.basement.holeMarks.forEach((m, idx) => {
      m.visible = t >= BASEMENT_SHOT_TIMES[Math.floor(idx / 2)];
    });

    // Muzzle flash light placed AT THE MUZZLE (not table) with balanced peak so room flashes without clipping
    basement.muzzleLight.position.copy(muzzleWorld).addScaledVector(muzzleDir, 0.14);
    basement.muzzleLight.intensity = flashAmt * 36;
    basement.lampLight.intensity = 22 + flashAmt * 16;

    updateBasementSmoke(basement.smoke, t);

    const d = drift(t, 0.012);
    if (t < 197.3) {
      const handP = zhangIndoor.figure.anchors.handR.getWorldPosition(new THREE.Vector3());
      camSet(ctx, [handP.x + 0.45 + d[0], handP.y + 0.15, handP.z + 0.48], [handP.x, handP.y + 0.04, handP.z + 0.05], 30);
    } else if (t < 198.6) {
      camLerp(ctx, [0.65, 1.56, -0.95], [0.45, 1.52, -1.1], [-2.15, 1.0, -3.2], [-2.15, 0.95, -3.2], win(t, 197.3, 198.6), 40, 36);
    } else if (t < 199.85) {
      // Side stand-off angle: Zhang aiming in profile on right, white bundle flinching on left, lit by real muzzle flash
      const sh = dampedShakeLocal(t);
      camSet(ctx, [2.75 + sh[0] * 0.04, 1.48 + sh[1] * 0.03, -1.05], [-1.45, 1.0, -2.75], 46, 0.03);
    } else if (t < 203.0) {
      // Ear-ringing aftermath: slow orbit to Zhang's smoking gun & smoke drifting toward bundle
      camLerp(ctx, [1.6, 1.45, -0.6], [1.35, 1.42, -0.8], [-1.1, 1.0, -2.6], [-1.35, 0.95, -2.8], win(t, 199.85, 203.0), 38, 34, 0.03);
      post.apply({ grain: 0.045, contrast: 1.08 });
    } else {
      // Macro on five tiny bullet holes on white spacesuit fabric
      const bp = basement.bundleGroup.position;
      camLerp(ctx, [bp.x + 0.26, bp.y + 0.38, bp.z + 1.02], [bp.x + 0.2, bp.y + 0.32, bp.z + 0.9], [bp.x, bp.y + 0.04, bp.z + 0.42], [bp.x, bp.y + 0.04, bp.z + 0.42], win(t, 203.0, 206.0), 30, 27);
    }
    ctx.post.apply({ vignette: 0.52, contrast: t < 199.85 ? 1.1 : 1.05, tint: new THREE.Color(1.04, 0.97, 0.88) });
    ctx.post.bloom.strength = 0.36;
  }));

  // ==========================================================================
  // S24 TEST RESULT — palm stone dust, ammo box, lamp off, door exit
  // ==========================================================================
  shots.push(wrapShot("S24_test_palm_exit", 206, 219, (ctx, t) => {
    activateSets(ctx, ["basement"]);
    const { basement, zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x030405);

    basement.cartridges.forEach((c, k) => {
      const idx = k - 4;
      c.group.visible = t < 212.6 + idx * 0.045 && k >= 4;
      c.group.position.set(0.25 - 0.38 + (k % 6) * 0.135, basement.tableTopY + 0.045, -1.3 - 0.17 + Math.floor(k / 6) * 0.068);
      c.head.visible = false;
      c.meteorHead.visible = true;
    });

    zhangIndoor.clothes("__default");
    zhangIndoor.body("stern");
    zhangIndoor.show(true);

    const bp = basement.bundleGroup.position;
    const cut = win(t, 206.5, 207.6);
    basement.bundleFlapL.rotation.z = cut * 1.25;
    basement.bundleFlapL.position.x = -0.14 - cut * 0.08;
    basement.bundleFlapR.rotation.z = -cut * 1.25;
    basement.bundleFlapR.position.x = 0.14 + cut * 0.08;
    basement.bundleMeat.visible = t >= 206.4 && t < 212.5;
    basement.ammoBoxLid.rotation.x = -1.9 * win(t, 212.6, 213.4) * (1 - win(t, 215.1, 215.42));

    if (t < 216.7) basement.lampLight.intensity = 22;
    else basement.lampLight.intensity = lerp(22, 0, win(t, 216.65, 216.85));
    basement.muzzleLight.intensity = 0;
    const doorOpen = win(t, 217.2, 217.9) * (1 - win(t, 218.35, 218.55));
    basement.doorGroup.rotation.y = doorOpen * 1.45;
    basement.doorSpill.intensity = doorOpen * 7;

    if (t < 208.4) {
      const yawB = Math.atan2(-0.85, -0.78);
      zhangIndoor.place(bp.x + 0.85, 0, bp.z + 0.78, yawB);
      zhangIndoor.pose({ ...leanInspect(t, 0.7), armR: [-1.15 + Math.sin(t * 5) * 0.1, -0.2, 0.15] });
      zhangIndoor.showProps(t < 207.4 ? "knife" : "tweezers");
    } else if (t < 212.5) {
      zhangIndoor.place(-0.45, 0, -2.05, 0.32);
      zhangIndoor.pose({ ...stand(t), neck: [0.32, -0.06, 0], armR: [-1.42, 0.24, 0.12], armL: [-0.15, 0, -0.12] });
      zhangIndoor.showProps();
      ctx.palmStones.visible = t >= 208.3 && t < 212.4;
    } else if (t < 216.5) {
      zhangIndoor.place(0.2, 0, -1.92, 0.1);
      zhangIndoor.pose({ ...workHands(t, 5), neck: [0.36, 0.12, 0] });
      zhangIndoor.showProps();
    } else {
      if (t < 216.9) {
        zhangIndoor.place(0.25, 0, -1.75, Math.PI - 0.2);
        zhangIndoor.pose({ ...stand(t), armR: [-2.5, -0.1, 0.15], neck: [-0.4, 0, 0] });
        zhangIndoor.showProps();
      } else if (t < 218.4) {
        const u = win(t, 216.9, 218.35);
        const x = lerp(0.25, -2.35, u), z = lerp(-1.75, -3.85, u);
        zhangIndoor.place(x, 0, z, Math.PI - 0.35);
        zhangIndoor.pose({ ...boxCarryPose(t), armR: t > 217.2 && t < 217.9 ? [-1.2, -0.4, 0.2] : [-0.25, 0, 0.1] });
        zhangIndoor.showProps();
      } else {
        zhangIndoor.show(false);
      }
    }

    basement.palmLight.intensity = 0;
    if (ctx.palmStones.visible) {
      zhangIndoor.figure.root.updateMatrixWorld(true);
      const hp = zhangIndoor.figure.anchors.handR.getWorldPosition(new THREE.Vector3());
      ctx.palmStones.position.set(hp.x, hp.y + 0.045, hp.z + 0.08);
      basement.palmLight.position.set(hp.x + 0.12, hp.y + 0.32, hp.z + 0.2);
      basement.palmLight.intensity = 1.6 * win(t, 208.4, 208.9) * (1 - win(t, 212.0, 212.4));
    }

    if (t < 208.4) {
      camLerp(ctx, [bp.x + 1.1, 1.5, bp.z + 1.45], [bp.x + 0.95, 1.4, bp.z + 1.35], [bp.x, bp.y, bp.z + 0.1], [bp.x, bp.y, bp.z + 0.1], win(t, 206, 208.4), 32, 30);
    } else if (t < 212.5) {
      const hp = ctx.palmStones.position;
      camLerp(ctx, [hp.x + 0.1, hp.y + 0.24, hp.z + 0.44], [hp.x + 0.07, hp.y + 0.21, hp.z + 0.36], [hp.x, hp.y + 0.01, hp.z], [hp.x, hp.y + 0.01, hp.z], win(t, 208.4, 212.5), 30, 26);
    } else if (t < 216.5) {
      camLerp(ctx, [0.95, 1.55, -0.6], [0.85, 1.5, -0.68], [0.75, 0.94, -1.3], [0.75, 0.94, -1.3], win(t, 212.5, 216.5), 32, 30);
    } else {
      camLerp(ctx, [1.9, 1.55, 0.2], [1.2, 1.55, -0.4], [-1.2, 1.2, -3.2], [-2.35, 1.2, -4.0], win(t, 216.5, 219), 40, 38);
    }
    ctx.post.apply({
      fade: win(t, 218.35, 218.95),
      vignette: 0.58, contrast: 1.06,
      tint: t > 216.8 ? new THREE.Color(0.85, 0.94, 1.1) : new THREE.Color(1.04, 0.97, 0.88),
    });
  }));

  return shots;
}

function dampedShakeLocal(t: number): [number, number, number] {
  let x = 0, y = 0, z = 0;
  for (const ts of BASEMENT_SHOT_TIMES) {
    if (t < ts) continue;
    const dt = t - ts;
    const a = Math.exp(-dt / 0.12);
    x += Math.sin(dt * 75) * a;
    y += Math.cos(dt * 63) * a;
  }
  return [x, y, z];
}

function slideBaseZ(): number { return -0.91; }

function ensureBasementFlame(pistolGroup: THREE.Object3D): THREE.Group {
  const existing = pistolGroup.getObjectByName("muzzle-flame") as THREE.Group | undefined;
  if (existing) return existing;
  const g = new THREE.Group();
  g.name = "muzzle-flame";
  const outer = new THREE.MeshBasicMaterial({ color: new THREE.Color(5.0, 1.8, 0.35) });
  const inner = new THREE.MeshBasicMaterial({ color: new THREE.Color(9.0, 6.8, 3.2) });
  g.add(new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.7), inner));
  const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 1.55), outer);
  tongue.position.z = 0.85;
  g.add(tongue);
  const cross1 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.2, 0.55), outer);
  cross1.position.z = 0.3;
  g.add(cross1);
  const cross2 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.95, 0.55), outer);
  cross2.position.z = 0.3;
  g.add(cross2);
  g.position.set(0, 1.69, 3.4);
  g.visible = false;
  pistolGroup.add(g);
  return g;
}

function updateWorkshopSparks(sparks: any, mist: any, t: number, origin: THREE.Vector3, active: number): void {
  sparks.begin();
  if (active > 0) {
    const N = 160;
    for (let i = 0; i < N; i++) {
      const life = 0.45;
      const age = (t * (1.0 + hash01(i, 2) * 0.4) + hash01(i, 1)) % life;
      const u = age / life;
      const speed = 2.2 + hash01(i, 3) * 4.2;
      const dirX = (hash01(i, 4) - 0.5) * 1.9;
      const dirY = 0.1 + hash01(i, 5) * 1.0;
      const dirZ = 0.4 + hash01(i, 6) * 1.2; // spray out front opening toward +Z
      const x = origin.x + dirX * speed * age * 0.45;
      const y = origin.y + dirY * speed * age * 0.35 - 4.0 * age * age;
      const z = origin.z + dirZ * speed * age * 0.45;
      const s = (0.005 + hash01(i, 7) * 0.007) * (1 - u * 0.5);
      const heat = 1 - u;
      sparks.push(x, y, z, s * 1.7, s, s, 3.2 * heat + 0.8, 1.4 * heat, 0.3 * heat, 1);
    }
  }
  sparks.end();

  mist.begin();
  if (active > 0) {
    for (let i = 0; i < 42; i++) {
      const life = 1.5;
      const age = (t * 0.7 + hash01(i, 21) * life) % life;
      const u = age / life;
      const a = hash01(i, 22) * Math.PI * 2;
      const r = 0.1 + u * 0.65;
      const x = origin.x + Math.cos(a) * r;
      const y = origin.y + 0.15 + u * 0.8;
      const z = origin.z + 0.15 + Math.sin(a) * r * 0.7;
      const s = 0.035 + u * 0.09;
      mist.push(x, y, z, s, s, s, 0.68, 0.76, 0.85, 0.09 * Math.sin(u * Math.PI));
    }
  }
  mist.end();
}

function updateBasementSmoke(smoke: any, t: number): void {
  smoke.begin();
  // 1) fabric & dust chips bursting off white bundle on each bullet impact (flying toward camera side +Z)
  for (let sh = 0; sh < BASEMENT_SHOT_TIMES.length; sh++) {
    const ts = BASEMENT_SHOT_TIMES[sh];
    for (let i = 0; i < 14; i++) {
      const age = t - ts;
      if (age < 0 || age > 0.7) continue;
      const u = age / 0.7;
      const vx = (hash01(sh * 50 + i, 1) - 0.5) * 3.2;
      const vy = 0.5 + hash01(sh * 50 + i, 2) * 2.6;
      const vz = 1.2 + hash01(sh * 50 + i, 3) * 3.0;
      const x = -2.15 + (hash01(sh * 50 + i, 4) - 0.5) * 0.18 + vx * age;
      const y = 0.75 + (hash01(sh * 50 + i, 5) - 0.5) * 0.2 + vy * age - 4.2 * age * age * 0.4;
      const z = -2.85 + vz * age;
      const sz = 0.014 + hash01(sh * 50 + i, 6) * 0.016;
      smoke.push(x, y, z, sz, sz, sz, 0.95, 0.9, 0.8, 0.9 * (1 - u));
    }
  }
  // 2) lingering concrete smoke haze drifting in tungsten lamp cone
  if (t >= 198.6) {
    const smokeLife = 7.5;
    for (let i = 0; i < 170; i++) {
      const birth = 198.6 + hash01(i, 41) * 1.8;
      const age = t - birth;
      if (age < 0 || age > smokeLife) continue;
      const u = age / smokeLife;
      const spread = 0.14 + age * 0.25;
      const x = -1.75 + (hash01(i, 42) - 0.5) * spread * 2.2 + age * 0.03;
      const y = 0.75 + hash01(i, 43) * 0.5 + age * 0.1;
      const z = -2.95 + (hash01(i, 44) - 0.5) * spread * 1.8 + age * 0.08;
      const s = (0.05 + hash01(i, 45) * 0.06) * (0.5 + age * 0.16);
      const a = 0.036 * Math.min(1, age * 3) * Math.pow(1 - u, 1.6);
      smoke.push(x, y, z, s, s, s, 0.58, 0.52, 0.46, a);
    }
  }
  smoke.end();
}

function boxCarryPose(t: number): Pose {
  return { ...stand(t), armL: [0.04, 0, -0.04], armR: [-0.25, 0, 0.1] };
}
