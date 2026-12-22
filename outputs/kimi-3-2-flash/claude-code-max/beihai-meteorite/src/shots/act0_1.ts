import * as THREE from "three";
import { blend, converse, holdCup, laughPose, leanInspect, movePath, present, stand, workHands, type Actor } from "../world/cast";
import { updateSiheyuanDust } from "../world/set-siheyuan";
import { buildMeteorRock, placePropMetres } from "../art/props";
import {
  FShot, activateSets, camLerp, camSet, drift, faceCam, lerp, otsCam,
  twoShotCam, win, wrapShot,
} from "./common";
import type { FilmContext } from "../world/context";

function placeFacing(actor: Actor, x: number, y: number, z: number, tx: number, tz: number): void {
  actor.place(x, y, z, Math.atan2(tx - x, tz - z));
}

export function buildAct0And1Shots(): FShot[] {
  const sampleRoot = new THREE.Group();
  sampleRoot.visible = false;
  const walnut = buildMeteorRock(3, 201, false);
  placePropMetres(sampleRoot, walnut, 0.062, [-0.18, 0.031, 0], [0.2, 0.4, 0]);
  const apple = buildMeteorRock(4, 202, false);
  placePropMetres(sampleRoot, apple, 0.092, [0.14, 0.046, 0.02], [0.1, 0.8, 0.1]);
  const threeRocks: THREE.Object3D[] = [];
  for (let i = 0; i < 3; i++) {
    const r = buildMeteorRock(4, 210 + i * 3, false);
    placePropMetres(sampleRoot, r, 0.088, [0, 0.044, 0], [0.2 * i, i * 1.1, 0.1]);
    threeRocks.push(r);
  }
  walnut.visible = false; apple.visible = false;
  for (const r of threeRocks) r.visible = false;

  const placeSamples = (ctx: FilmContext, cx: number, cy: number, cz: number) => {
    sampleRoot.position.set(cx, cy, cz);
    if (sampleRoot.parent !== ctx.siheyuan.root) ctx.siheyuan.root.add(sampleRoot);
    sampleRoot.visible = true;
  };

  const shots: FShot[] = [];

  // S01 PROLOGUE
  shots.push(wrapShot("S01_prologue", 0, 11, (ctx, t) => {
    activateSets(ctx, ["prologue"]);
    ctx.scene.background = new THREE.Color(0x020305);
    ctx.post.apply({
      fade: win(t, 9.4, 10.9),
      vignette: 0.55, grain: 0.025, contrast: 1.06,
      titleAlpha: win(t, 1.5, 4.0) * (1 - win(t, 7.2, 9.2)),
    });
    ctx.post.bloom.strength = 0.25;
    ctx.prologueRockHolder.rotation.set(0.2 + Math.sin(t * 0.2) * 0.08, t * 0.16, 0.12);
    ctx.prologueRockHolder.position.y = 0.92 + Math.sin(t * 0.55) * 0.03;
    ctx.prologueRockHolder.scale.setScalar(0.78);
    const d = drift(t, 0.03);
    camLerp(ctx, [0.35 + d[0], 0.4 + d[1], 7.0], [0.12 + d[0], 0.25 + d[1], 5.6], [0, 0.35, 0], [0, 0.35, 0], win(t, 0, 11), 34, 30);
  }));

  // S02 HUTONG NEWS WIDE
  shots.push(wrapShot("S02_hutong_wide", 11, 18.5, (ctx, t) => {
    activateSets(ctx, ["hutong"]);
    const { hutong, zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x1f2b42);
    ctx.scene.fog = new THREE.Fog(0x1f2b42, 16, 95);
    hutong.newsScreen.setPhase(0);

    movePath(zhangIndoor, new THREE.Vector3(-8.6, 0, -2.1), new THREE.Vector3(-0.2, 0, -2.2), t, 11.0, 20.0, 0);
    zhangIndoor.clothes("__default");
    zhangIndoor.body("calm");
    zhangIndoor.show(true);

    const p = drift(t, 0.04);
    const zx = zhangIndoor.figure.root.position.x;
    camLerp(ctx, [zx + 4.8 + p[0], 1.95 + p[1], 2.9], [zx + 3.8 + p[0], 1.85 + p[1], 2.7], [zx + 0.8, 2.0, -3.3], [zx + 0.7, 1.98, -3.3], win(t, 11, 18.5), 42, 39, -0.015);
    ctx.post.apply({ fade: 1 - win(t, 11, 11.8), vignette: 0.36, tint: new THREE.Color(0.95, 0.99, 1.06) });
  }));

  // S03 HUTONG GATE
  shots.push(wrapShot("S03_hutong_gate", 18.5, 26, (ctx, t) => {
    activateSets(ctx, ["hutong"]);
    const { hutong, zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x1f2b42);
    ctx.scene.fog = new THREE.Fog(0x1f2b42, 14, 85);
    hutong.newsScreen.setPhase(t < 20.55 ? 1 : 2);

    if (t < 22.2) {
      movePath(zhangIndoor, new THREE.Vector3(-0.2, 0, -2.2), new THREE.Vector3(3.85, 0, -2.85), t, 18.5, 22.2, 0);
    } else if (t < 23.8) {
      placeFacing(zhangIndoor, 3.85, 0, -2.85, 4.0, -4.2);
      zhangIndoor.pose({ ...stand(t), neck: [-0.06, 0.12, 0], armR: [t > 23.0 ? -1.0 : -0.15, -0.1, 0.12] });
    } else {
      movePath(zhangIndoor, new THREE.Vector3(3.85, 0, -2.85), new THREE.Vector3(4.0, 0, -7.4), t, 23.8, 25.4, 0);
      if (t >= 25.4) {
        zhangIndoor.place(4.0, 0, -7.4, Math.PI);
        zhangIndoor.pose(stand(t));
      }
    }
    zhangIndoor.clothes("__default");
    zhangIndoor.body("calm");
    zhangIndoor.show(true);

    const openAmt = win(t, 23.4, 24.5) * (1 - win(t, 25.2, 26.3));
    hutong.leftDoor.rotation.y = openAmt * 1.38;
    hutong.rightDoor.rotation.y = -openAmt * 1.38;

    const d = drift(t, 0.02);
    if (t < 23.3) {
      camLerp(ctx, [1.2 + d[0], 1.85, 1.9], [2.5 + d[0], 1.78, 1.6], [2.5, 1.85, -3.6], [3.4, 1.85, -3.8], win(t, 18.5, 23.3), 40, 36);
    } else if (t < 25.1) {
      camLerp(ctx, [4.65 + d[0], 1.88, -1.25], [4.5 + d[0], 1.8, -2.1], [4.0, 1.55, -5.5], [4.0, 1.5, -7.0], win(t, 23.3, 25.1), 42, 38);
    } else {
      camLerp(ctx, [4.15, 1.5, -10.2], [4.1, 1.5, -10.8], [4.0, 1.5, -5.5], [4.0, 1.55, -5.5], win(t, 25.1, 26), 36, 34);
    }
    ctx.post.apply({ vignette: 0.38, tint: new THREE.Color(0.96, 0.99, 1.05), fade: win(t, 25.6, 26.0) * 0.7 });
  }));

  // S04 MUSEUM WIDE
  shots.push(wrapShot("S04_museum_wide", 26, 39, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, zhangIndoor, collector } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);
    ctx.scene.fog = new THREE.FogExp2(0x241a10, 0.02);
    updateSiheyuanDust(siheyuan, t, 1);

    movePath(zhangIndoor, new THREE.Vector3(0, 0.45, -20.2), new THREE.Vector3(1.25, 0.45, -26.2), t, 26.0, 30.4, 0);
    if (t >= 30.4) {
      placeFacing(zhangIndoor, 1.25, 0.45, -26.2, -0.3, -30.2);
      const sweep = t < 35.5 ? Math.sin((t - 30.4) * 0.55) * 0.35 : 0;
      zhangIndoor.pose({ ...stand(t, 0), neck: [-0.02, sweep, 0], hips: [0, Math.sin((t - 30.4) * 0.45) * 0.1, 0] });
    }
    zhangIndoor.clothes("__default");
    zhangIndoor.body("calm");
    zhangIndoor.show(true);

    if (t < 27.6) {
      placeFacing(collector, -0.15, 0.45, -30.25, -0.3, -29.4);
      collector.pose(leanInspect(t, 0.9));
      collector.body("glasses");
      collector.showProps("magnifier");
    } else if (t < 28.8) {
      const k = win(t, 27.6, 28.8);
      placeFacing(collector, lerp(-0.15, -0.25, k), 0.45, lerp(-30.25, -30.3, k), 1.25, -26.2);
      collector.pose(blend(leanInspect(t, 0.9), stand(t), k));
      collector.body("smile");
      collector.showProps();
    } else {
      placeFacing(collector, -0.25, 0.45, -30.25, 1.25, -26.2);
      collector.pose(t < 33.2 ? holdCup(t, 0.25, 1) : converse(t, 0.6, 1));
      collector.body("smile");
      collector.showProps(t < 33.0 ? "teacup" : "");
    }
    collector.show(true);

    if (t < 32.5) {
      camLerp(ctx, [-5.2, 2.35, -22.4], [-3.6, 2.2, -24.2], [0.1, 1.75, -28.8], [-0.1, 1.75, -29.0], win(t, 26, 32.5), 48, 42);
    } else {
      faceCam(ctx, zhangIndoor, 20, 2.1, 32, 0.08, -0.02);
    }
    ctx.post.apply({ fade: 1 - win(t, 26, 27.3), vignette: 0.38, tint: new THREE.Color(1.03, 1.0, 0.94) });
    ctx.post.bloom.strength = 0.32;
  }));

  // S05 "您是军人吧"
  shots.push(wrapShot("S05_soldiers_ask", 39, 46.8, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, zhangIndoor, collector } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);
    updateSiheyuanDust(siheyuan, t, 1);

    placeFacing(zhangIndoor, 0.95, 0.45, -28.05, -0.25, -30.25);
    zhangIndoor.body("calm");
    zhangIndoor.pose(stand(t, 0));
    zhangIndoor.showProps();
    zhangIndoor.show(true);

    placeFacing(collector, -0.25, 0.45, -30.25, 0.95, -28.05);
    collector.body("smile");
    collector.pose(t < 41.2 ? holdCup(t, 0, 3) : converse(t, 0.85, 3));
    collector.showProps(t < 41.2 ? "teacup" : "");
    collector.show(true);

    if (t < 41.2) twoShotCam(ctx, zhangIndoor, collector, 1, 4.0, 36, 2.05, 1.8);
    else faceCam(ctx, collector, -26, 2.2, 32, 0.08, -0.02);
    ctx.post.apply({ vignette: 0.4, tint: new THREE.Color(1.03, 1.0, 0.94) });
  }));

  // S06 ZHANG REPLY
  shots.push(wrapShot("S06_zhang_reply", 46.8, 49.4, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);
    updateSiheyuanDust(siheyuan, t, 0.8);

    placeFacing(zhangIndoor, 0.95, 0.45, -28.05, -0.25, -30.25);
    zhangIndoor.body("calm");
    zhangIndoor.pose({ ...stand(t), neck: [-0.02, 0.04, 0] });
    zhangIndoor.showProps();
    zhangIndoor.show(true);

    faceCam(ctx, zhangIndoor, 24, 1.65, 30, 0.06, -0.01);
    ctx.post.apply({ vignette: 0.42, tint: new THREE.Color(1.03, 1.0, 0.94) });
  }));

  // S07 ANTARCTIC STORY
  shots.push(wrapShot("S07_antarctic", 49.4, 69, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, zhangIndoor, collector } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);
    updateSiheyuanDust(siheyuan, t, 1);

    placeFacing(zhangIndoor, 0.95, 0.45, -28.05, -0.25, -30.25);
    zhangIndoor.body("calm");
    zhangIndoor.pose(stand(t));
    zhangIndoor.showProps();

    if (t < 54.0) {
      zhangIndoor.show(false);
      placeFacing(collector, -0.25, 0.45, -30.25, 0.95, -28.05);
      collector.body(t < 51.4 ? "laugh" : "smile");
      collector.pose(t < 50.8 ? blend(converse(t, 1.2, 1), laughPose(t), 0.45) : converse(t, 0.95, 1));
      collector.showProps();
      collector.show(true);
      faceCam(ctx, collector, -22, 2.2, 32, 0.08, -0.02);
    } else if (t < 59.6) {
      zhangIndoor.show(true);
      const k = win(t, 53.8, 55.0);
      placeFacing(collector, lerp(-0.25, -0.9, k), 0.45, lerp(-30.25, -30.55, k), lerp(0.95, -3.2, k), lerp(-28.05, -33.5, k));
      collector.pose(present(t, "R", 0.85));
      collector.body("smile");
      collector.showProps();
      collector.show(true);
      otsCam(ctx, zhangIndoor, collector, 0.85, 1.25, 40, 0.22);
    } else {
      zhangIndoor.show(false);
      placeFacing(collector, -1.5, 0.45, -30.6, -3.4, -33.4);
      collector.body("smile");
      collector.pose({ ...converse(t, 0.4, 4), armR: [-0.8 + Math.sin(t * 0.8) * 0.05, -0.2, 0.2] });
      collector.showProps();
      collector.show(true);
      faceCam(ctx, collector, -32, 2.2, 31, 0.06, -0.03);
    }
    ctx.post.apply({ vignette: 0.4, tint: new THREE.Color(1.03, 1.0, 0.94) });
    ctx.post.bloom.strength = 0.36;
  }));

  // S08 CUP DEBATE
  shots.push(wrapShot("S08_cup_debate", 69, 82.4, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, zhangIndoor, collector } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);
    updateSiheyuanDust(siheyuan, t, 0.9);

    placeFacing(collector, -0.35, 0.45, -30.25, 0.85, -28.0);
    collector.body(t < 77.5 ? "glasses" : "smile");
    collector.pose(converse(t, 0.3, 5));
    collector.showProps("teacup");
    collector.show(t < 77.4);

    placeFacing(zhangIndoor, 0.85, 0.45, -28.0, -0.35, -30.25);
    zhangIndoor.body("smile");
    const toast = win(t, 77.5, 78.8) * (1 - win(t, 81.2, 82.2));
    zhangIndoor.pose(holdCup(t, toast, 0));
    zhangIndoor.showProps("teacup");
    zhangIndoor.show(true);

    if (t < 77.4) {
      // From his left-front slightly above: face plus raised teacup in right hand clearly separated
      zhangIndoor.pose({ ...stand(t, 0), neck: [-0.02, 0, 0], armR: [-1.3 - toast * 0.25, 0.22, 0.24], armL: [-0.18, 0, -0.1] });
      faceCam(ctx, zhangIndoor, 32, 2.25, 33, 0.34, -0.16);
    } else {
      // Macro insert on white porcelain teacups on wooden tea tray catching warm lamp light (amber tea surface)
      const topY = siheyuan.tableTopY;
      // tea tray is at (tx - 0.95 = -0.55, topY, tz + 0.28 = -28.92)
      const tx0 = -0.55, tz0 = -28.92;
      camLerp(
        ctx,
        [tx0 + 0.24, topY + 0.3, tz0 + 0.4], [tx0 + 0.18, topY + 0.26, tz0 + 0.34],
        [tx0 + 0.1, topY + 0.05, tz0], [tx0 + 0.1, topY + 0.05, tz0],
        win(t, 77.4, 82.4), 28, 25,
      );
    }
    ctx.post.apply({ vignette: 0.42, tint: new THREE.Color(1.03, 1.0, 0.94) });
    ctx.post.bloom.strength = 0.32;
  }));

  // S09 COLLECTOR LAUGHS
  shots.push(wrapShot("S09_collector_laugh", 82.4, 90, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, zhangIndoor, collector } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);
    updateSiheyuanDust(siheyuan, t, 0.9);

    placeFacing(zhangIndoor, 0.85, 0.45, -28.0, -0.35, -30.1);
    zhangIndoor.body("smile");
    zhangIndoor.pose(stand(t));
    zhangIndoor.showProps("teacup");
    zhangIndoor.show(false);

    placeFacing(collector, 0.1, 0.45, -30.2, 0.85, -28.0);
    if (t < 87.0) {
      collector.body("laugh");
      collector.pose(laughPose(t));
      collector.showProps();
    } else {
      collector.body("smile");
      collector.pose({ ...stand(t, 1), neck: [0.06, 0.1, -0.05], armR: [-1.22, 0.55, 0.4] });
      collector.showProps();
    }
    collector.show(true);

    faceCam(ctx, collector, -18, 2.25, 32, 0.08, -0.05);
    ctx.post.apply({ vignette: 0.4, tint: new THREE.Color(1.03, 1.0, 0.94) });
  }));

  // S10 SAFE OPEN
  shots.push(wrapShot("S10_safe_open", 90, 96.8, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, zhangIndoor, collector } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);
    updateSiheyuanDust(siheyuan, t, 1);

    movePath(collector, new THREE.Vector3(-0.35, 0.45, -30.1), new THREE.Vector3(4.0, 0.45, -32.3), t, 90.0, 91.3, 1);
    if (t >= 91.3) {
      placeFacing(collector, 4.0, 0.45, -32.3, 4.75, -32.5);
      collector.pose(t < 92.2 ? workHands(t, 4.5) : { ...converse(t, 0.4, 3), armL: [-0.85, 0.35, -0.2], neck: [-0.12, 0.12, 0] });
      collector.body(t < 92.2 ? "glasses" : "smile");
    } else {
      collector.pose(stand(t));
      collector.body("smile");
    }
    collector.showProps();
    collector.show(true);

    siheyuan.safeDial.rotation.z = -t * 5.0 * win(t, 90.2, 90.5) * (1 - win(t, 91.6, 91.85));
    siheyuan.safeDoorPivot.rotation.y = -win(t, 92.3, 93.6) * 1.85;

    if (t < 91.5) {
      placeFacing(zhangIndoor, 1.4, 0.45, -28.3, 5.4, -32.4);
      zhangIndoor.pose(stand(t));
    } else {
      movePath(zhangIndoor, new THREE.Vector3(1.4, 0.45, -28.3), new THREE.Vector3(3.55, 0.45, -30.95), t, 91.5, 94.4, 0);
      if (t >= 94.4) {
        placeFacing(zhangIndoor, 3.55, 0.45, -30.95, 5.25, -32.2);
        zhangIndoor.pose({ ...stand(t), neck: [0.34, 0.05, 0] });
      }
    }
    zhangIndoor.body("calm");
    zhangIndoor.clothes("__default");
    zhangIndoor.showProps();
    zhangIndoor.show(true);

    // Camera south of safe angled slightly right so collector on left presents open safe on right unobstructed
    const d = drift(t, 0.01);
    camLerp(ctx, [2.25 + d[0], 1.92, -29.2], [2.45 + d[0], 1.84, -29.55], [4.9, 1.4, -32.2], [4.8, 1.38, -32.2], win(t, 90, 96.8), 38, 34);
    ctx.post.apply({ vignette: 0.4, tint: new THREE.Color(1.03, 1.0, 0.94) });
  }));

  // S11 MICROSCOPE + BLACK-AG STORY
  shots.push(wrapShot("S11_microscope", 96.8, 106, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, zhangIndoor, collector } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);
    updateSiheyuanDust(siheyuan, t, 0.8);

    if (t < 100.4) {
      siheyuan.microGroup.visible = true;
      const baseX = 60, baseY = 40, baseZ = 60;
      const k = (t - 96.8) / 3.6;
      // crater[0] is at grid (46,48) -> world offset ((46-48)*0.03 = -0.06, (48-48)*0.03 = 0)
      const cx0 = baseX - 0.06, cz0 = baseZ;
      camLerp(ctx, [cx0 + 0.18, baseY + 1.5, cz0 + 0.48], [cx0 + 0.05, baseY + 1.28, cz0 + 0.32], [cx0, baseY - 0.05, cz0], [cx0, baseY - 0.05, cz0], k, 20, 17, 0.08);
      ctx.post.apply({ circleAlpha: 1, vignette: 0.65, grain: 0.035, contrast: 1.12 });
    } else {
      placeFacing(collector, 4.2, 0.45, -30.95, 2.95, -30.1);
      collector.body("smile");
      collector.pose(t < 105.6 ? converse(t, 0.65, 3) : workHands(t, 2));
      collector.showProps();
      collector.show(true);

      placeFacing(zhangIndoor, 2.95, 0.45, -30.1, 4.2, -30.95);
      zhangIndoor.body("calm");
      zhangIndoor.pose(stand(t, 2));
      zhangIndoor.showProps();
      zhangIndoor.show(t >= 105.6);

      if (t < 105.6) faceCam(ctx, collector, 22, 2.0, 31, 0.08, -0.04);
      else faceCam(ctx, zhangIndoor, -25, 1.95, 31, 0.08, -0.04);
      ctx.post.apply({ vignette: 0.4, tint: new THREE.Color(1.03, 1.0, 0.94) });
    }
  }));

  // S12 REQUIREMENTS
  shots.push(wrapShot("S12_requirements", 106, 111, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);
    updateSiheyuanDust(siheyuan, t, 0.9);

    placeFacing(zhangIndoor, 0.95, 0.45, -27.95, -0.35, -30.2);
    zhangIndoor.body("calm");
    zhangIndoor.pose({ ...stand(t, 4), armR: [-0.42, 0, 0.12], neck: [0.03, -0.03, 0] });
    zhangIndoor.showProps();
    zhangIndoor.show(true);

    faceCam(ctx, zhangIndoor, -22, 1.8, 29, 0.06, -0.04);
    ctx.post.apply({ vignette: 0.44, tint: new THREE.Color(1.03, 1.0, 0.94) });
  }));

  // S13a COLLECTOR OFFERS IRON METEORITE — face + walnut on velvet
  shots.push(wrapShot("S13a_iron_offer", 111, 115.8, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, collector } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);
    updateSiheyuanDust(siheyuan, t, 0.8);

    placeSamples(ctx, 0.25, siheyuan.tableTopY + 0.02, -29.35);
    walnut.visible = true;
    walnut.position.set(0.05, 0.032, 0.05);
    apple.visible = false;
    for (const r of threeRocks) r.visible = false;

    placeFacing(collector, -0.15, 0.45, -30.25, 0.85, -27.95);
    collector.body("smile");
    collector.pose({ ...converse(t, 0.6, 21), armR: [-0.75 + Math.sin(t * 2) * 0.12, -0.2, 0.2] });
    collector.showProps();
    collector.show(true);

    faceCam(ctx, collector, -22, 2.05, 33, 0.05, -0.22);
    ctx.post.apply({ vignette: 0.44, tint: new THREE.Color(1.03, 1.0, 0.94) });
  }));

  // S14a ZHANG: "小了点儿，再大些有吗？" — shot-reverse-shot
  shots.push(wrapShot("S14a_smaller_zhang", 115.8, 119.4, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);
    placeFacing(zhangIndoor, 0.85, 0.45, -27.95, -0.15, -30.25);
    zhangIndoor.body("calm");
    zhangIndoor.pose({ ...stand(t), neck: [0.04, -0.04, 0], armR: [-0.5, 0, 0.1] });
    zhangIndoor.showProps();
    zhangIndoor.show(true);
    faceCam(ctx, zhangIndoor, 18, 1.85, 30, 0.06, -0.04);
    ctx.post.apply({ vignette: 0.42, tint: new THREE.Color(1.03, 1.0, 0.94) });
  }));

  // S14b COLLECTOR: "大的很贵" holding up apple-sized meteorite
  shots.push(wrapShot("S14b_bigger_price", 119.4, 122.6, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, collector } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);

    // Apple meteorite held up near collector's hand on right side of frame
    placeSamples(ctx, -0.05, siheyuan.tableTopY + 0.35, -29.95);
    walnut.visible = false; apple.visible = true;
    apple.position.set(-0.12, 0.0, 0.0);
    for (const r of threeRocks) r.visible = false;

    placeFacing(collector, -0.15, 0.45, -30.25, 0.85, -27.95);
    collector.body("smile");
    collector.pose({ ...converse(t, 0.7, 22), armR: [-1.05, -0.1, 0.2], neck: [0.02, 0, 0] });
    collector.showProps();
    collector.show(true);

    // keep sample rock next to his raised hand visually by syncing position above
    const rp = collector.figure.anchors.handR.getWorldPosition(new THREE.Vector3());
    sampleRoot.position.set(rp.x + 0.04, rp.y - 0.02, rp.z - 0.05);
    sampleRoot.updateMatrixWorld(true);

    faceCam(ctx, collector, 18, 2.05, 32, 0.06, -0.12);
    ctx.post.apply({ vignette: 0.42, tint: new THREE.Color(1.03, 1.0, 0.94) });
  }));

  // S15a ZHANG: "要三块" (brief beat)
  shots.push(wrapShot("S14c_three_asked", 122.6, 124.8, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);
    placeFacing(zhangIndoor, 0.85, 0.45, -27.95, -0.15, -30.25);
    zhangIndoor.body("calm");
    zhangIndoor.pose(stand(t));
    zhangIndoor.showProps();
    zhangIndoor.show(true);
    faceCam(ctx, zhangIndoor, -16, 1.75, 29, 0.05, -0.03);
    ctx.post.apply({ vignette: 0.42, tint: new THREE.Color(1.03, 1.0, 0.94) });
  }));

  // S15b THREE METEORITES ON VELVET + PRICE "三块十八万"
  shots.push(wrapShot("S14d_three_and_price", 124.8, 130.4, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, collector } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);

    placeSamples(ctx, 0.35, siheyuan.tableTopY + 0.02, -29.32);
    walnut.visible = false; apple.visible = false;
    threeRocks.forEach((r, i) => {
      const app = 124.8 + i * 0.2;
      r.visible = t >= app;
      r.position.set(-0.24 + i * 0.24, 0.044 + (1 - win(t, app, app + 0.25)) * 0.08, 0.02);
    });

    placeFacing(collector, -0.15, 0.45, -30.2, 0.85, -27.95);
    collector.body("smile");
    collector.pose(t < 125.4 ? workHands(t, 2.6) : { ...converse(t, 0.5, 8), neck: [0.08, -0.04, 0] });
    collector.showProps();
    collector.show(t >= 125.4);

    if (t < 125.4) {
      // pure 1.5s insert of three stones settling on velvet (no dialogue)
      const topY = siheyuan.tableTopY;
      camLerp(ctx, [0.35, topY + 0.42, -28.78], [0.35, topY + 0.36, -28.84], [0.35, topY + 0.04, -29.32], [0.35, topY + 0.04, -29.32], win(t, 124.8, 125.4), 32, 29);
    } else {
      collector.figure.root.updateMatrixWorld(true);
      const headP = collector.figure.parts.head.getWorldPosition(new THREE.Vector3());
      const topY = siheyuan.tableTopY;
      camLerp(
        ctx,
        [0.3, topY + 0.32, -28.38],
        [0.25, topY + 0.33, -28.44],
        [headP.x * 0.4 + 0.1, lerp(topY + 0.05, headP.y - 0.18, win(t, 125.4, 130.4)), headP.z],
        [headP.x * 0.5, headP.y - 0.2, headP.z],
        win(t, 125.4, 130.4), 34, 32,
      );
    }
    ctx.post.apply({ vignette: 0.44, tint: new THREE.Color(1.03, 1.0, 0.94) });
  }));

  // S15 PHONE PAY
  shots.push(wrapShot("S15_phone_pay", 130.4, 136.5, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { siheyuan, zhangIndoor, collector } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);

    placeFacing(zhangIndoor, 0.85, 0.45, -27.95, -0.15, -30.1);
    zhangIndoor.body("calm");
    zhangIndoor.pose(t < 133.4 ? { ...stand(t), armR: [-1.32, -0.16, 0.22], neck: [0.08, 0, 0] } : stand(t));
    zhangIndoor.showProps(t < 133.6 ? "phone" : "");
    zhangIndoor.show(t < 132.65);

    placeFacing(collector, -0.15, 0.45, -30.1, 0.85, -27.95);
    if (t < 132.65) {
      collector.body("smile");
      collector.pose(stand(t, 2));
      collector.showProps("teacup");
    } else if (t < 133.5) {
      collector.body("shocked");
      collector.pose({ ...stand(t, 2), armR: [-0.75, 0, 0.2], neck: [-0.05, 0, 0] });
      collector.showProps();
    } else {
      collector.body("smile");
      collector.pose({ ...converse(t, 0.9, 12), armR: [-0.95 + Math.sin(t * 9) * 0.08, 0.35, 0.3], armL: [-0.85 - Math.sin(t * 9) * 0.08, -0.35, -0.3], neck: [0.08, Math.sin(t * 3) * 0.08, 0.05] });
      collector.showProps();
    }
    collector.show(true);

    if (t < 132.65) faceCam(ctx, zhangIndoor, 22, 2.2, 32, 0.12, -0.2);
    else faceCam(ctx, collector, -20, t < 133.5 ? 1.85 : 2.1, 31, 0.06, -0.04);
    ctx.post.apply({ vignette: 0.42, tint: new THREE.Color(1.03, 1.0, 0.94) });
  }));

  // S16 RESPECT PRICE — crisp shot-reverse-shot per line
  shots.push(wrapShot("S16_respect_price", 136.5, 147, (ctx, t) => {
    activateSets(ctx, ["siheyuan"]);
    const { zhangIndoor, collector } = ctx;
    ctx.scene.background = new THREE.Color(0x16110c);

    placeFacing(collector, -0.15, 0.45, -30.1, 0.85, -27.95);
    collector.body("smile");
    collector.pose(t >= 138.4 && t < 140.7
      ? { ...converse(t, 0.6, 14), armR: [-0.55 + Math.sin(t * 2) * 0.18, -0.2, 0.2] }
      : { ...stand(t, 5), neck: [-0.03, 0.06, 0] });
    collector.showProps();
    collector.show(true);

    placeFacing(zhangIndoor, 0.85, 0.45, -27.95, -0.15, -30.1);
    zhangIndoor.body("calm");
    zhangIndoor.pose(t >= 140.6 && t < 144.6 ? { ...stand(t, 4), armR: [-0.85, 0.1, 0.2] } : stand(t, 4));
    zhangIndoor.showProps();
    zhangIndoor.show(t < 138.4 || (t >= 140.7 && t < 144.9));
    collector.show(!(t < 138.4 || (t >= 140.7 && t < 144.9)));

    if (t < 138.4) faceCam(ctx, zhangIndoor, -16, 1.8, 30, 0.05, -0.03);        // "不，我接受。"
    else if (t < 140.7) faceCam(ctx, collector, 20, 2.0, 31, 0.06, -0.03);      // "现在价格跌了……"
    else if (t < 144.9) faceCam(ctx, zhangIndoor, -18, 1.7, 28, 0.05, -0.02);   // "不，就这个价……"
    else faceCam(ctx, collector, -16, 1.95, 30, 0.06, -0.03);                  // touched smile

    ctx.post.apply({ vignette: 0.42, tint: new THREE.Color(1.03, 1.0, 0.94), fade: win(t, 146.45, 147) });
    ctx.post.bloom.strength = 0.34;
  }));

  // S17 OFFICE FLASHBACK
  shots.push(wrapShot("S17_office_flashback", 147, 155.4, (ctx, t) => {
    activateSets(ctx, ["office"]);
    const { office, zhangIndoor, chang } = ctx;
    ctx.scene.background = new THREE.Color(0x0d1726);
    ctx.scene.fog = new THREE.Fog(0x0d1726, 6, 22);

    office.stamp.visible = t >= 152.1;
    placeFacing(chang, 0.05, 0, -1.05, 0.22, 1.28);
    chang.show(true);
    chang.pose(t < 152.1 ? converse(t, 0.45, 2) : { ...stand(t), neck: [0.22, 0.04, 0], armR: [-1.1 + (t > 154.2 ? -0.18 : Math.sin((t - 152.1) * 1.6) * 0.2), -0.1, 0.1] });
    chang.showProps();

    placeFacing(zhangIndoor, 0.22, 0, 1.28, 0.05, -1.05);
    zhangIndoor.body("calm");
    zhangIndoor.clothes("__default");
    zhangIndoor.pose({ ...stand(t, 0), neck: [-0.02, 0, 0], armR: [0.05, 0, 0.05], armL: [-0.05, 0, -0.05] });
    zhangIndoor.showProps();
    zhangIndoor.show(t < 152.2);

    if (t < 152.3) office.stamp.position.set(0.16, 1.2, -0.3);
    else if (t < 154.2) {
      const u = win(t, 152.3, 154.2);
      const lift = Math.sin(u * Math.PI) * 0.14;
      office.stamp.position.set(lerp(0.05, 0.16, u), lerp(1.15, 1.04, u) + lift, lerp(-0.3, 0.12, u));
    } else office.stamp.position.set(0.16, 0.915, 0.12);

    zhangIndoor.show(false); // clean camera framing across desk without foreground torso blocking
    if (t < 152.2) {
      // Zhang POV seated/standing across desk looking at Chang Weisi with strategic map behind & document on desk
      camLerp(ctx, [0.18, 1.62, 1.55], [0.14, 1.6, 1.42], [0.06, 1.36, -1.05], [0.08, 1.34, -1.05], win(t, 147, 152.2), 30, 28);
    } else {
      // Slightly higher angle framing Chang's face + red-header document + stamp slam on desk
      camLerp(ctx, [-0.78, 1.85, 1.05], [-0.66, 1.78, 0.88], [0.1, 1.12, -0.58], [0.12, 1.1, -0.58], win(t, 152.2, 155.4), 40, 38);
    }

    ctx.post.apply({
      fade: (1 - win(t, 147, 147.45)) + win(t, 154.95, 155.4),
      vignette: 0.48, grain: 0.03,
      tint: new THREE.Color(0.92, 0.98, 1.1),
    });
  }));

  // S18 LEAVE HUTONG
  shots.push(wrapShot("S18_leave_hutong", 155.4, 158, (ctx, t) => {
    activateSets(ctx, ["hutong"]);
    const { hutong, zhangIndoor } = ctx;
    ctx.scene.background = new THREE.Color(0x162033);
    ctx.scene.fog = new THREE.Fog(0x162033, 10, 55);
    const closeAmt = win(t, 155.6, 157.2);
    hutong.leftDoor.rotation.y = (1 - closeAmt) * 0.7;
    hutong.rightDoor.rotation.y = -(1 - closeAmt) * 0.7;

    zhangIndoor.clothes("__default");
    zhangIndoor.body("calm");
    zhangIndoor.showProps("briefcase");
    zhangIndoor.show(true);
    if (t < 156.9) movePath(zhangIndoor, new THREE.Vector3(4.0, 0, -2.8), new THREE.Vector3(-1.5, 0, -1.6), t, 155.4, 156.9, 3);
    else {
      zhangIndoor.place(-1.5, 0, -1.6, -1.35);
      zhangIndoor.pose({ ...stand(t), neck: [0, -0.5, 0] });
    }

    camLerp(ctx, [-4.5, 1.7, 2.8], [-5.8, 1.65, 2.4], [1.5, 1.5, -2.6], [-0.5, 1.5, -1.8], win(t, 155.4, 158), 40, 38);
    ctx.post.apply({ fade: win(t, 157.1, 158), vignette: 0.45, tint: new THREE.Color(0.88, 0.95, 1.12) });
  }));

  return shots;
}
