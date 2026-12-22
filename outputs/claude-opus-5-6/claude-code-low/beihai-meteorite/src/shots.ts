import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { float, idle, lerpPose, walk, type Pose } from "@agentbench/voxel-kit";
import { DURATION } from "./voices";
import { V, cl, ease, mix, rnd, seas, seg, wob } from "./util";
import { grade, resetGrade } from "./post";
import { HATCH, HERO, makeSpace } from "./space";
import { makeArchive, makeBasement, makeControl, makeShop } from "./interiors";

export interface Card { opacity: number; title: string; sub: string }
export interface Film { scene: THREE.Scene; camera: THREE.PerspectiveCamera; card: Card }

export function buildFilm(film: Film) {
  const { scene, camera, card } = film;
  const sp = makeSpace(scene), ar = makeArchive(scene), sh = makeShop(scene), ba = makeBasement(scene), co = makeControl(scene);
  const sets = { space: sp.g, archive: ar.g, shop: sh.g, basement: ba.g, control: co.g };
  type SetName = keyof typeof sets;
  const use = (n: SetName, withSpace = false) => { for (const k of Object.keys(sets) as SetName[]) sets[k].visible = k === n || (withSpace && k === "space"); };

  const pos = V(), tgt = V();
  /** 机位：a→b 缓动，附带极轻的手持呼吸感。 */
  const cam = (k: number, a: THREE.Vector3, b: THREE.Vector3, ta: THREE.Vector3, tb: THREE.Vector3, fov: number, t = 0, shake = 0, roll = 0) => {
    pos.lerpVectors(a, b, k); tgt.lerpVectors(ta, tb, k);
    if (shake) { pos.x += wob(t, 1) * shake; pos.y += wob(t, 5) * shake; tgt.x += wob(t, 9) * shake; }
    camera.position.copy(pos); camera.up.set(0, 1, 0); camera.lookAt(tgt); camera.rotateZ(roll);
    if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
  };
  const p = (o: Pose): Pose => o;

  const shots: Shot<Film>[] = [];
  let cursor = 0;
  const shot = (id: string, end: number, fn: (l: number, k: number, t: number) => void) => {
    const start = cursor;
    cursor = end;
    shots.push({
      id, start, end,
      update: ({ localTime, progress, time }) => {
        resetGrade();
        card.opacity = 0;
        sp.reset();
        fn(localTime, progress, time);
      },
    });
  };
  const space = () => { use("space"); grade.bloom = 0.6; grade.shadow.setRGB(0.001, 0.002, 0.005); };
  const control = () => {
    use("control", true);
    sp.hab.visible = false;
    co.hao.g.visible = co.wen.g.visible = false;
    co.old.g.visible = true;
    co.old.fly(V(-2.6, 1.22, -3.5), 0).act(0, { armR: [0, 0, -0.08], armL: [0, 0, 0.08] });
    co.face.intensity = 0; co.red.intensity = 0; co.room.intensity = 9;
    grade.vig = 1; co.face.color.setHex(0xffe6cc);
  };
  const W = co.origin;
  const at = (x: number, y: number, z: number) => V(W.x + x, W.y + y, W.z + z);

  // ═════════ 序幕 ═════════
  const zhouAt = V(HERO.x + 0.05, 0, HERO.z + 0.95);
  const kneel = (t: number, work: number): Pose => p({ hips: [0.5, 0, 0], neck: [0.25, 0, 0], armR: [-1.0 + Math.sin(t * 7) * 0.12 * work, 0, 0.2], armL: [-0.7, 0, 0.25], legR: [-1.35, 0, 0], legL: [0.35, 0, 0], lift: -4.5 });
  const working = (t: number) => ((t > 10.5 && t < 11.6) || (t > 13.3 && t < 14.4) || (t > 15.2 && t < 18.4) ? 1 : 0.12);

  shot("open-wide", 9, (l, k, t) => {
    space(); sp.setSun(mix(8.5, 7, k), 26, V(1, 0, 2), 22); sp.setRivets(t, 0, "in");
    sp.zhou.stand(zhouAt.x, 0, zhouAt.z, Math.PI).act(t, kneel(t, 0.8)); sp.holdWrench(sp.zhou);
    sp.bursts.weld.at(l + 6, V(3.1, 0.25, 3.4), V(0, 1, 0));
    sp.accent.position.set(3.1, 1, 3.4); sp.accent.color.setHex(0x9fd0ff); sp.accent.intensity = 5 + rnd(Math.floor(t * 20)) * 9;
    sp.key.position.set(0.5, 2, 1.4); sp.key.color.setHex(0xffd9a8); sp.key.intensity = 4;
    cam(ease(k), V(-9.5, 4.6, -15), V(-4.2, 2.3, -5.2), V(3.4, 1.8, 7), V(2.2, 1.5, 6), 40, t, 0.02);
    grade.fade = seas(l, -1.4, 1.6);
  });
  shot("open-close", 17, (l, k, t) => {
    space(); sp.setSun(mix(6, 4.2, k), -14, zhouAt, 6); sp.setRivets(t, 0, "in");
    const talk = t > 12.8 && t < 15;
    sp.zhou.stand(zhouAt.x, 0, zhouAt.z, Math.PI).act(t, { ...kneel(t, working(t)), neck: [talk ? -0.15 : 0.2, talk ? -0.35 : 0, 0] }); sp.holdWrench(sp.zhou);
    sp.key.position.set(1.2, 1.4, 1.9); sp.key.color.setHex(0xffdcb0); sp.key.intensity = 3.2;
    cam(ease(k), V(-1.1, 0.95, 0.9), V(-0.55, 1.05, 1.05), V(0.85, 1.08, 3.3), V(0.8, 1.15, 3.3), 41, t, 0.008);
  });
  shot("open-rivet", 21, (l, k, t) => {
    space(); sp.setSun(mix(3.6, 1.2, k), -18, HERO, 3); sp.setRivets(t, 0, "gone");
    const out = seas(l, 1.2, 4) * 0.12;
    sp.heroRivet.visible = true; sp.heroRivet.position.set(HERO.x + Math.sin(t * 40) * 0.0025 * k, -0.2 + out, HERO.z); sp.heroRivet.rotation.set(0, 0.4 + k * 0.1, 0);
    sp.zhou.stand(zhouAt.x + 0.1, 0, zhouAt.z + 0.35, Math.PI).act(t, kneel(t, 0));
    sp.key.position.set(1.6, 0.9, 2); sp.key.color.setHex(0xffc890); sp.key.intensity = 0.8;
    cam(ease(k), V(0.3, 0.85, 1.15), V(0.5, 0.6, 1.5), V(0.75, 0, 2.52), V(0.75, 0.03, 2.55), 34, t, 0.002);
  });
  const hitT = 23.6;
  shot("open-face", 27.4, (l, k, t) => {
    space(); const a = t - hitT; sp.setSun(mix(1.4, -1.6, seas(t, 21, 24.6)), -14, zhouAt, 5); sp.setRivets(t, 0, a > 0 ? "gone" : "in");
    const j = a > 0 ? Math.exp(-a * 5) : 0;
    const base = V(zhouAt.x, 0.95 + cl(a, 0, 9) * 0.22, zhouAt.z + cl(a, 0, 9) * 0.1);
    sp.zhou.fly(base, Math.PI, a > 0 ? -0.1 - a * 0.1 : 0).act(t, a > 0 ? lerpPose(kneel(t, 0), float(t), ease(a / 1.6)) : { ...kneel(t, 0), neck: [0.05 - seas(t, 22, 23) * 0.2, 0.1, 0] }, a > 2 ? "shut" : a > 0 ? "wide" : undefined);
    sp.bursts.plume.at(a, (b) => V(base.x, base.y + 0.15 + (b - a) * 0.1, base.z - 0.3), V(0.15, 0.55, -0.9));
    sp.bursts.ice.at(a - 0.2, V(base.x, 1.2, base.z - 0.35), V(0.1, 0.5, -0.7));
    sp.key.position.set(0.2, 1.7, 1.9); sp.key.color.setHex(0x9dc3ff); sp.key.intensity = mix(3.4, 4.6, k);
    cam(ease(k), V(0.5, 1.35, 1.35), V(0.2, 1.75, 0.5), V(0.75, 1.3, 3.3), V(0.75, 1.65, 3.5), 40, t, 0.006 + j * 0.05, j * 0.03);
    grade.exposure = 1.1;
  });
  shot("open-drift", 34.4, (l, k, t) => {
    space(); sp.setSun(mix(-0.9, -2.2, k), 8, V(), 20); sp.setRivets(t, 0, "gone");
    const b = V(0.8 - l * 0.12, 3.2 + l * 0.42, 3.8 + l * 0.12);
    sp.zhou.fly(b, 2.6 + l * 0.1, -0.5 - l * 0.09, 0.3 + l * 0.07).act(t, float(t * 0.4), "shut");
    sp.setTether(V(-1.4, 0.05, 4.6), b, 0.9, t);
    sp.looseWrench(V(2.1 + l * 0.15, 2.4 + l * 0.33, 2.6), t);
    sp.bursts.ice.at(l + 3.5, V(b.x, 2.6, 3.2), V(0.1, 0.5, -0.4));
    sp.key.position.copy(b).add(V(-1.5, 1.2, -2.4)); sp.key.color.setHex(0x9dc3ff); sp.key.intensity = 7;
    sp.accent.position.set(-6, 4, -8); sp.accent.color.setHex(0xffb766); sp.accent.intensity = 40;
    cam(ease(k), V(-2.6, 1.2, -8.2), V(-3.6, 0.9, -12), V(1.4, 4.3, 6), V(2.6, 5.4, 9), 42, t, 0.01);
    grade.exposure = 1.25; grade.fade = 1 - seas(t, 33.4, 34.4);
  });
  shot("title", 40.6, (l, k) => {
    space(); sp.setSun(-6); cam(0, V(0, 30, 0), V(), V(-500, 300, -900), V(), 40); grade.fade = 0.0;
    card.title = "第4117号铆钉"; card.sub = "";
    card.opacity = seas(l, 0.6, 1.6) * (1 - seas(k, 0.82, 0.98));
  });

  // ═════════ 证物室 ═════════
  const archive = (t: number) => {
    use("archive"); ar.relic.act(0, { armR: [0, 0, -0.12], armL: [0, 0, 0.12], legR: [0, 0, -0.05], legL: [0, 0, 0.05] });
    grade.tint.setRGB(0.93, 1.02, 1.0); grade.shadow.setRGB(0.002, 0.005, 0.005); void t;
  };
  const lean = (t: number) => p({ hips: [0.34, 0.08, 0], neck: [0.28 + Math.sin(t * 0.8) * 0.02, 0.1, 0], armR: [-0.75, 0, 0.1], armL: [-0.8, 0, -0.12] });
  const haoStand = (t: number) => p({ ...idle(t * 0.8), hips: [0.04, 0, 0], armR: [0.32, 0, 0.28], armL: [0.32, 0, -0.28], neck: [0.14, 0.05, 0] });
  shot("arch-wide", 49.6, (l, k, t) => {
    archive(t); ar.wen.stand(0.72, 0, -0.95, 0.05).act(t, lean(t)); ar.hao.stand(-2.7, 0, 1.0, 1.9).act(t, haoStand(t));
    cam(ease(k), V(-3.9, 1.95, 3.7), V(-3.1, 1.75, 3.35), V(0.3, 1.0, -0.6), V(0.35, 1.05, -0.6), 40, t, 0.006);
    grade.fade = seas(l, 0, 1.4);
  });
  shot("arch-hole", 56.4, (l, k, t) => {
    archive(t); ar.wen.stand(0.98, 0, -0.95, -0.1).act(t, { ...lean(t), hips: [0.2, 0, 0], neck: [0.2, 0.05, 0] }); ar.hao.stand(-2.7, 0, 1.0, 1.9).act(t, haoStand(t));
    cam(ease(k), V(0.3, 1.42, 1.62), V(0.62, 1.32, 1.05), V(0.95, 1.38, 0), V(0.95, 1.33, 0.1), 34, t, 0.004);
  });
  shot("arch-hao", 64, (l, k, t) => {
    archive(t); ar.wen.stand(0.72, 0, -0.95, -0.6).act(t, idle(t)); const turn = seas(t, 57, 58.4) - seas(t, 62.4, 63.6) * 1.2;
    ar.hao.stand(-2.4, 0, 0.9, 1.5).act(t, { ...haoStand(t), neck: [0.18 - turn * 0.14, mix(-0.5, 0.25, turn), 0], hips: [0.05, 0.1, 0] });
    ar.warm.position.set(-1.1, 1.6, 1.5);
    cam(ease(k), V(-0.75, 1.58, 1.55), V(-1.05, 1.58, 1.4), V(-2.4, 1.52, 0.86), V(-2.4, 1.54, 0.86), 30, t, 0.004);
    ar.warm.intensity = 1.5;
  });
  shot("arch-two", 71, (l, k, t) => {
    archive(t); ar.warm.position.set(1, 1.3, 0.75); ar.warm.intensity = 0.5; const go = seas(t, 66.2, 70.6);
    ar.wen.stand(0.78, 0, -0.9, -0.55).act(t, { ...idle(t), neck: [0.05 + seas(t, 69, 70.4) * 0.35, -0.2 + seas(t, 68.8, 70) * 0.7, 0], armL: [-0.9 * seas(t, 69, 70.4), 0, -0.1] });
    ar.hao.stand(mix(-2.2, -4.0, go), 0, mix(1.0, 1.9, go), mix(1.6, -1.2, seas(t, 65.6, 66.8))).act(t, go > 0 && go < 1 ? walk(t, 1.35) : haoStand(t));
    cam(ease(k), V(2.7, 1.5, 2.3), V(2.3, 1.45, 1.8), V(-0.5, 1.2, -0.2), V(0.1, 1.25, -0.4), 40, t, 0.005);
    grade.fade = 1 - seas(t, 70.3, 71);
  });

  // ═════════ 车床 ═════════
  const CUTS = [[78.6, 82], [82.9, 87.7], [88.6, 92.4]];
  const shop = (t: number) => {
    use("shop"); grade.tint.setRGB(1.05, 1, 0.92); grade.bloom = 0.7;
    const which = t < 82.4 ? 0 : t < 88.1 ? 1 : 2;
    sh.blanks.forEach((b, i) => { b.visible = i === which; });
    sh.chuck.rotation.x = seas(t, 72, 74) * t * 23;
    const [a, b] = CUTS[which], cut = t > a && t < b, k = seg(t, a, b);
    sh.post.position.set(mix(0.42, -0.24, k), 0, cut ? -0.05 : 0.08);
    sh.sparks.at(cut ? t - a + 1 : -1, V(sh.post.position.x, 1.2, -0.52), V(0.25, 0.35, 1));
    sh.spark.position.set(sh.post.position.x, 1.25, -0.3);
    sh.spark.intensity = cut ? (which ? 0.8 : 0.4) * (0.6 + rnd(Math.floor(t * 24)) * 0.7) : 0;
    sh.benchL.intensity = 0;
    return cut;
  };
  const operate = (t: number, cut: boolean) => p({ hips: [0.16, 0, 0], neck: [0.3, 0, 0], armR: [-1.05 + (cut ? Math.sin(t * 3) * 0.05 : 0), 0, 0.12], armL: [-1.2, 0, -0.08] });
  shot("lathe-wide", 78, (l, k, t) => {
    const c = shop(t); sh.wen.stand(0.15, 0, 0.42, Math.PI).act(t, operate(t, c));
    cam(ease(k), V(-3.9, 1.35, 2.6), V(-2.7, 1.4, 2.0), V(0, 1.2, -0.7), V(0, 1.2, -0.6), 38, t, 0.004);
    grade.fade = seas(l, 0, 0.8);
  });
  shot("lathe-macro", 85.4, (l, k, t) => {
    const c = shop(t); sh.wen.stand(0.15, 0, 0.5, Math.PI).act(t, operate(t, c));
    cam(ease(k), V(0.95, 1.5, 0.18), V(0.62, 1.4, 0.06), V(0.0, 1.17, -0.55), V(-0.1, 1.17, -0.55), 34, t, 0.003);
  });
  shot("lathe-face", 88.4, (l, k, t) => {
    const c = shop(t); sh.wen.stand(0.0, 0, 0.42, Math.PI).act(t, { ...operate(t, c), neck: [0.18, 0, 0] });
    sh.spark.intensity *= 0.9;
    cam(ease(k), V(-0.4, 1.36, -1.15), V(-0.3, 1.38, -1.05), V(0, 1.47, 0.3), V(0, 1.48, 0.3), 32, t, 0.004);
  });
  shot("lathe-steel", 93, (l, k, t) => {
    const c = shop(t); sh.wen.stand(0.15, 0, 0.5, Math.PI).act(t, operate(t, c));
    cam(ease(k), V(-0.15, 1.28, 0.22), V(-0.3, 1.24, 0.0), V(0.05, 1.18, -0.6), V(-0.1, 1.18, -0.6), 30, t, 0.003);
  });
  shot("three-slugs", 101, (l, k, t) => {
    shop(t); const put = seas(t, 96.6, 98.9), B = sh.bench.position;
    sh.slugs.forEach((s, i) => { s.visible = i < 2 || t > 95.8; });
    const third = sh.slugs[2]; third.position.y = 1.028 + (1 - put) * 0.17; third.rotation.y = (1 - put) * 0.8;
    sh.wen.stand(B.x - 0.1, 0, B.z - 0.86, 0).act(t, { hips: [0.32, 0, 0], neck: [0.4, 0.1, 0], armL: [mix(-1.12, -0.95, put) - seas(t, 99, 100) * 0.35, 0, -0.16], armR: [-0.3, 0, -0.1] });
    sh.wen.g.updateWorldMatrix(true, true);
    const hand = sh.wen.fig.anchors.handL.getWorldPosition(V()), top = third.getWorldPosition(V());
    sh.wen.g.position.add(top.sub(hand)).add(V(0.0, 0.055 + seas(t, 99, 100.2) * 0.25, -0.02 - seas(t, 99, 100.2) * 0.1));
    sh.benchL.intensity = 3.2; sh.benchL.position.set(B.x + 0.7, 1.55, B.z + 0.45);
    cam(ease(k), V(B.x - 0.28, 1.17, B.z + 0.72), V(B.x + 0.02, 1.13, B.z + 0.55), V(B.x, 1.1, B.z), V(B.x + 0.04, 1.08, B.z), 38, t, 0.002);
    grade.vig = 1.1; grade.fade = 1 - seas(t, 100.3, 101);
  });

  // ═════════ 地下室 ═════════
  const FIRE = [117.6, 127.2, 137];
  const shooter = V(0, 0, -1.5);
  const base = (t: number) => {
    use("basement"); grade.tint.setRGB(1.04, 1, 0.9); grade.shadow.setRGB(0.004, 0.003, 0.001);
    const last = FIRE.filter((f) => t >= f).pop() ?? -99, a = t - last;
    ba.bulb.rotation.x = 0.03 * Math.sin(t * 1.4) + (a < 12 ? 0.11 * Math.exp(-a * 0.28) * Math.sin(a * 3.4) : 0);
    ba.targets.forEach((g, i) => { const hit = t >= FIRE[i]; g.p.material = hit ? g.hit : ba.fresh; g.b.visible = hit; });
    const on = a >= 0 && a < 0.075;
    ba.flash.visible = on; ba.flash.rotation.z = last * 3; ba.muzzle.intensity = on ? 14 : 0;
    const idx = Math.max(0, FIRE.indexOf(last)), aimX = 1.06 - idx * 1.06;
    ba.muzzle.position.set(aimX * 0.12, 1.45, -0.6);
    ba.smoke.at(a - 0.03, V(aimX * 0.12 - 0.1, 1.42, -0.55), V(aimX * 0.1, 0.12, 0.7));
    ba.debris.at(a - 0.01, V(aimX, 1.5, 4.45), V(0, 0.3, -1));
    ba.shell.position.set(-0.3 - a * 1.4, 1.45 + a * 2.2 - 4.9 * a * a, -0.85 - a * 0.3); ba.shell.rotation.set(a * 21, a * 13, 0); ba.shell.visible = a >= 0 && a < 0.85;
    ba.gun.visible = true;
    if (on) grade.flash = 0.05;
    return a;
  };
  const aimAt = (i: number, a: number, t: number): Pose => {
    const kick = a >= 0 ? Math.exp(-a * 7) : 0, yaw = Math.atan2(1.06 - i * 1.06, 6);
    return { hips: [-0.03 - kick * 0.05, yaw, 0], neck: [0.02, yaw * 0.2, 0.04], armR: [-1.5 - kick * 0.4 + Math.sin(t * 1.3) * 0.008, 0, 0.34], armL: [-1.5 - kick * 0.36, 0, -0.46], legR: [-0.2, 0, -0.06], legL: [0.24, 0, 0.06] };
  };
  shot("base-wide", 110.4, (l, k, t) => {
    base(t); ba.gun.visible = false; const w = seas(l, 0, 5.4);
    const back = mix(3.55, 2.9, seas(t, 108, 110.2)), moving = l < 5.2;
    ba.wen.stand(mix(-1.5, 1.0, w), 0, back, mix(0.5, 0.05, w)).act(t, moving ? lerpPose(walk(t, 0.9), { armL: [-1.45, 0, -0.1], neck: [0, 0.35, 0] }, 0.55) : { ...idle(t), armL: [-1.4 * (1 - seas(t, 107.4, 108.4)), 0, -0.1], neck: [0, 0.2, 0] });
    cam(ease(k), V(-1.9, 1.25, -4.3), V(-1.2, 1.35, -2.6), V(0.2, 1.35, 3), V(0.1, 1.4, 3.6), 44, t, 0.005);
    grade.fade = seas(l, 0, 0.8);
  });
  shot("base-load", 116.4, (l, k, t) => {
    base(t); const up = seas(t, 114.3, 116), mag = seas(t, 110.5, 111.2) * (1 - seas(t, 111.4, 112)), rk = seas(t, 112.7, 113.2) * (1 - seas(t, 113.3, 113.7));
    ba.wen.stand(shooter.x, 0, shooter.z, 0).act(t, lerpPose({ hips: [0.08, -0.1, 0], neck: [0.42, 0, 0], armR: [-1.05, 0, 0.42], armL: [-0.98 + mag * 0.2 - rk * 0.12, 0, -0.52 + rk * 0.12] }, aimAt(0, -1, t), up));
    cam(ease(k), V(-1.05, 1.5, 0.15), V(-1.35, 1.55, 0.3), V(-0.02, 1.16, -1.15), V(0, 1.36, -1.05), 36, t, 0.004);
  });
  shot("shot-stone", 121.4, (l, k, t) => {
    const a = base(t); ba.wen.stand(0, 0, shooter.z).act(t, aimAt(0, a, t), a > 0 && a < 0.35 ? "shut" : undefined);
    const j = a > 0 ? Math.exp(-a * 6) * 0.05 : 0;
    cam(ease(k), V(-3.0 + 0.55, 1.5, 1.0), V(-2.3, 1.5, 0.8), V(0, 1.4, -0.7), V(0, 1.42, -0.6), 44, t, 0.004 + j, j * 0.3);
  });
  const insert = (i: number, k: number, t: number, d0: number, d1: number) => {
    base(t); ba.wen.stand(0, 0, shooter.z).act(t, idle(t));
    const x = 1.06 - i * 1.06;
    cam(ease(k), V(x - 0.4, 1.62, 4.5 - d0), V(x - 0.24, 1.56, 4.5 - d1), V(x, 1.5, 4.5), V(x, 1.5, 4.5), 34, t, 0.003);
  };
  shot("hole-stone", 126, (l, k, t) => insert(0, k, t, 1.35, 1.0));
  shot("shot-iron", 129.4, (l, k, t) => {
    const a = base(t); ba.wen.stand(0, 0, shooter.z).act(t, aimAt(1, a, t), a > 0 && a < 0.3 ? "shut" : undefined);
    const j = a > 0 ? Math.exp(-a * 6) * 0.06 : 0;
    cam(ease(k), V(0.42, 1.5, 1.35), V(0.36, 1.5, 1.2), V(-0.02, 1.43, -1.5), V(-0.02, 1.44, -1.5), 30, t, 0.004 + j, -j * 0.3);
  });
  shot("hole-iron", 133, (l, k, t) => insert(1, k, t, 1.3, 1.0));
  shot("shot-steel", 139, (l, k, t) => {
    const a = base(t); ba.wen.stand(0, 0, shooter.z).act(t, aimAt(2, a, t), a > 0 && a < 0.5 ? "shut" : undefined);
    const j = a > 0 ? Math.exp(-a * 5) * 0.05 : 0;
    cam(ease(k), V(-1.15, 1.6, 0.1), V(-0.85, 1.56, -0.2), V(-0.02, 1.44, -1.4), V(0, 1.45, -1.45), 33, t, 0.003 + j, j * 0.4);
  });
  // 同一个圆：地下室的孔 → 证物室的孔（匹配剪辑），最后被黑暗吞没
  shot("hole-steel", 145, (l, k, t) => {
    base(t); ba.wen.stand(-1.06 - 0.75, 0, 3.3, 0.55).act(t, { ...idle(t), neck: [0.08, 0.15, 0], hips: [0.05, 0, 0] });
    const x = -1.06;
    cam(ease(k), V(x + 0.55, 1.62, 2.6), V(x, 1.5, 3.95), V(x - 0.1, 1.5, 4.5), V(x, 1.5, 4.5), 34, t, 0.002);
  });
  shot("hole-match", 150, (l, k, t) => {
    archive(t); ar.wen.g.visible = ar.hao.g.visible = false;
    ar.patch.updateWorldMatrix(true, false);
    const c = ar.patch.getWorldPosition(V()), n = V(0, 0, 1).applyQuaternion(ar.lb.quaternion);
    const d = mix(0.33, 0.055, ease(seg(l, 0.3, 5)));
    const from = c.clone().addScaledVector(n, d);
    cam(0, from, from, c, c, 34); grade.vig = 0.7;
    grade.exposure = mix(1, 0.8, k); grade.fade = 1 - seas(t, 149.3, 150);
  });
  const restore = () => { ar.wen.g.visible = ar.hao.g.visible = true; };

  // ═════════ 船坞 ═════════
  shot("dock-wide", 161, (l, k, t) => {
    restore(); space(); sp.setSun(mix(26, 24, k), 68, V(0, 0, 0), 64); sp.setRivets(t, 0, "gone"); sp.setCrew(180 + l * 0.5, false);
    const w = V(mix(-17, 5, ease(k)), mix(13, 4.5, ease(k)), mix(-29, -3, ease(k)));
    sp.wen.fly(w, 0.72, 0.8).act(t, { ...float(t), neck: [-0.45, 0, 0] });
    sp.bursts.jet.at(l, (b) => V(mix(-17, 5, ease(b / 11)), mix(13, 4.5, ease(b / 11)) - 0.3, mix(-29, -3, ease(b / 11)) - 0.3), V(-0.6, 0.2, -0.7));
    cam(ease(k), V(-40, 21, -47), V(-15, 9.5, -22), V(8, -4, 14), V(9, 1, 12), 46, t, 0.03);
    grade.fade = seas(l, 0, 1.6); grade.exposure = 0.95;
  });
  const hullPose = (t: number, mv: number) => lerpPose({ ...idle(t), neck: [0.42, 0, 0], hips: [0.12, 0, 0], armR: [-0.35, 0, -0.2], armL: [-0.3, 0, 0.2] }, walk(t, 0.62), mv);
  shot("hull-walk", 169.4, (l, k, t) => {
    space(); sp.setSun(mix(17, 15, k), -20, V(1.5, 0, 3), 8); sp.setRivets(t, 0.12, "gone"); sp.setCrew(t, false);
    const x = mix(5.6, 1.5, seg(t, 161, 169.2));
    sp.wen.stand(x, 0, 3.75, Math.PI + 0.55).act(t, hullPose(t, 0.7));
    sp.key.position.set(x - 1, 1.6, 2); sp.key.color.setHex(0xe6eeff); sp.key.intensity = 2.4;
    cam(ease(k), V(5.4, 1.15, -1.1), V(1.9, 0.95, -0.4), V(3.9, 0.8, 4.2), V(0.9, 0.6, 4), 36, t, 0.006);
  });
  shot("socket", 177, (l, k, t) => {
    space(); sp.setSun(13, -24, HERO, 3); sp.setRivets(t, 0.12, "gone");
    sp.wen.stand(0.95, 0, 3.75, Math.PI + 0.15).act(t, { ...hullPose(t, 0), hips: [0.3 + seas(l, 1, 3) * 0.2, 0, 0] });
    cam(ease(seg(l, 0, 6)), V(1.55, 1.25, 1.3), V(0.8, 0.95, 1.62), V(0.9, 0.1, 2.7), V(0.75, 0, 2.52), 36, t, 0.003);
  });
  const touch = (t: number): Pose => p({ hips: [0.85, 0, 0], neck: [mix(0.1, -0.5, seas(t, 183, 184.6)), 0.1, 0], armR: [-1.45, 0, 0.12], armL: [-0.75, 0, 0.3], legR: [-1.75, 0, 0], legL: [0.1, 0, 0], lift: -5.2 });
  shot("listen", 187, (l, k, t) => {
    space(); sp.setSun(mix(10.5, 9, k), -28, V(0, 0, 3), 7); sp.setRivets(t, mix(0.25, 0.95, k), "gone"); sp.setCrew(t, false);
    sp.wen.stand(1.25, 0, 3.75, Math.PI + 0.35).act(t, touch(t), t > 183.4 ? "wide" : undefined);
    sp.key.position.set(0.6, 1.5, 1.7); sp.key.color.setHex(0xffe4c4); sp.key.intensity = 2;
    cam(ease(k), V(-1.7, 0.42, 1.35), V(-2.3, 0.5, 0.7), V(1.1, 0.6, 3.2), V(1.2, 0.75, 3.3), 36, t, 0.003 + Math.max(0, Math.sin(t * 2.6)) * 0.004);
  });
  shot("lane", 194, (l, k, t) => {
    space(); sp.setSun(mix(8.2, 7.6, k), -12, V(2, 6, 0), 26); sp.setRivets(t, 0.7, "gone"); sp.setCrew(t, false);
    sp.wen.stand(1.3, 0, 3.6, Math.PI + 0.3).act(t, { neck: [-0.75, 0, 0], hips: [-0.08, 0, 0], armR: [-0.4, 0, -0.3], armL: [-0.3, 0, 0.3] }, "wide");
    sp.accent.position.set(8, 6, -4); sp.accent.color.setHex(0xffc47c); sp.accent.intensity = 60;
    cam(ease(k), V(2.6, 0.7, 8.2), V(2.3, 0.45, 7.2), V(3.5, 5.2, -6), V(2, 8.4, -10), 50, t, 0.006);
  });

  // ═════════ 对峙 ═════════
  const atDesk = (t: number): Pose => p({ hips: [0.14, 0, 0], neck: [0.1 + Math.sin(t * 0.7) * 0.02, 0, 0], armR: [-0.72, 0, 0.06], armL: [-0.72, 0, -0.06] });
  shot("control-back", 204.6, (l, k, t) => {
    control(); sp.setSun(mix(7, 6.2, k), 4, V(0, 0, 0), 40); sp.setRivets(t, 0.7, "gone"); sp.setCrew(t, false); co.drawScreen("tape", 0, 0, 0);
    co.hao.stand(-0.35, 0, 0.62, 0.1).act(t, { ...atDesk(t), neck: [0.08, seas(t, 200, 201) * 0.35, 0] });
    cam(ease(k), V(W.x + 1.7, W.y + 2.0, W.z - 2.6), V(W.x + 1.1, W.y + 1.85, W.z - 1.5), at(-0.3, 1.25, 4), at(-0.25, 1.2, 4), 42, t, 0.004);
    grade.exposure = 1.1;
  });
  shot("ask", 210.4, (l, k, t) => {
    space(); sp.setSun(mix(5.6, 5, k), -24, V(1.3, 0, 3.6), 5); sp.setRivets(t, 0.8, "gone"); sp.setCrew(t, false);
    const soft = seas(t, 207.2, 208.2);
    sp.wen.stand(1.3, 0, 3.6, Math.PI + 0.3).act(t, { neck: [mix(-0.3, 0.02, soft), mix(0.2, 0, soft), 0], hips: [0, 0, 0], armR: [mix(-1.1, -0.2, soft), 0, -0.12], armL: [-0.25, 0, 0.2] });
    sp.key.position.set(0.4, 1.8, 1.9); sp.key.color.setHex(0xffd9b0); sp.key.intensity = 2.2;
    cam(ease(k), V(0.35, 1.5, 0.85), V(0.6, 1.52, 1.35), V(1.28, 1.48, 3.6), V(1.3, 1.5, 3.6), 32, t, 0.006);
  });
  shot("hao-window", 221.8, (l, k, t) => {
    control(); sp.setSun(mix(4.8, 4, k), 4, V(-2, 15, -37), 9); sp.sun.intensity *= 1.1; co.drawScreen("tape", 0, 0, 0);
    const look = seas(t, 217.8, 219), down = seas(t, 219.6, 221);
    co.hao.stand(-0.35, 0, 0.62, 0).act(t, { ...atDesk(t), neck: [0.02 - look * 0.12 + down * 0.42, Math.sin(t * 0.4) * 0.08 * (1 - look), 0] }, down > 0.6 ? "shut" : undefined);
    co.face.intensity = 1.6; co.face.position.set(0.6, 1.9, 2.1);
    cam(ease(k), at(0.75, 1.66, 3.5), at(0.2, 1.62, 2.75), at(-0.4, 1.5, 0.6), at(-0.36, 1.52, 0.6), 30, t, 0.003);
    grade.exposure = 1.05;
  });
  shot("lie", 231, (l, k, t) => {
    space(); sp.setSun(mix(3.6, 2.6, k), -24, V(1.3, 0, 3.6), 5); sp.setRivets(t, 0.95, "gone"); sp.setCrew(t, false);
    const hand = seas(t, 224.6, 226.4), shout = t > 227.3;
    sp.wen.stand(1.3, 0, 3.6, Math.PI + 0.25).act(t, { neck: [shout ? -0.35 : mix(0.12, 0.38, hand) , 0, 0], hips: [shout ? -0.08 : 0, 0, 0], armR: [mix(-0.2, -1.25, hand), 0, mix(-0.1, 0.62, hand)], armL: [shout ? -2.7 + Math.sin(t * 8) * 0.16 : -0.25, 0, 0.25] }, shout ? "wide" : undefined);
    sp.key.position.set(0.5, 1.6, 2.2); sp.key.color.setHex(shout ? 0xffa088 : 0xffd9b0); sp.key.intensity = shout ? 2.5 + 2 * Math.sin(t * 9) : 2;
    cam(ease(seg(l, 0, 5.4)), V(0.2, 1.42, 1.0), V(0.45, 1.44, 1.35), V(1.25, 1.36, 3.6), V(1.28, 1.42, 3.6), shout ? 42 : 34, t, shout ? 0.014 : 0.004);
    if (shout) { sp.alarmLamp(t); grade.red = 0.045 * (0.5 + 0.5 * Math.sin(t * 9)); }
  });
  shot("scatter", 240, (l, k, t) => {
    space(); sp.setSun(mix(2.6, 1.3, k), -6, V(0, 8, -12), 30); sp.setRivets(t, 1, "gone"); sp.setCrew(t, true); sp.alarmLamp(t);
    sp.accent.position.copy(HATCH).add(V(0, 1.5, 4)); sp.accent.color.setHex(0xff4028); sp.accent.intensity = 90 * (0.5 + 0.5 * Math.sin(t * 9));
    sp.key.position.set(-6, 15, -31); sp.key.color.setHex(0xffe0b0); sp.key.intensity = 40;
    cam(ease(k), V(15, 7, 15), V(6, 11, 1), V(6, 8, -8), V(-6, 14.5, -35), mix(52, 44, k), t, 0.03);
    grade.red = 0.03 * (0.5 + 0.5 * Math.sin(t * 9)); grade.exposure = 1.15;
  });

  // ═════════ 日落 ═════════
  shot("sunset", 245.4, (l, k, t) => {
    space(); sp.setSun(mix(1.5, -0.7, ease(k)), 0, V(0, 0, 0), 24); sp.setRivets(t, 1, "gone");
    sp.wen.stand(1.3, 0, 3.6, 0.35).act(t, { ...idle(t), neck: [-0.05, 0, 0], armR: [-0.1, 0, -0.18], armL: [-0.1, 0, 0.18] });
    cam(ease(k), V(0.0, 0.62, -1.7), V(0.1, 0.5, -0.9), V(2.0, 1.55, 6), V(1.95, 1.75, 6), 46, t, 0.004);
    grade.bloom = 0.5;
  });
  const last = (t: number) => { // 落在最后的那名工人
    const push = seas(t, 251, 254.4);
    return V(mix(6 - (t - 245.4) * 0.5, -5.5, push), mix(4.2 + (t - 245.4) * 0.16, 14.8, push), mix(1.5 - (t - 245.4) * 0.35, -34, push));
  };
  shot("silent-fire", 250.6, (l, k, t) => {
    space(); sp.setSun(mix(-0.35, -1.0, k), 0, V(), 26); sp.setRivets(t, 1, "gone", true);
    sp.wen.stand(1.3, 0, 3.6, Math.PI - 0.6).act(t, { neck: [-0.4, 0.4, 0], hips: [-0.05, 0, 0], armR: [-0.6, 0, -0.5], armL: [-0.7, 0, 0.5] }, "wide");
    const a = sp.crew[0]; a.fly(last(t), -2.4, 0.6, Math.sin(t) * 0.3).act(t, { ...float(t * 2.4), armR: [-2.2 + Math.sin(t * 5) * 0.4, 0, -0.4] }, "wide");
    sp.accent.position.set(4, 7, 9); sp.accent.color.setHex(0xff9a4a); sp.accent.intensity = 60;
    sp.key.position.set(0, 2.4, 1.6); sp.key.color.setHex(0xa8c6ff); sp.key.intensity = 6;
    cam(ease(k), V(-7.5, 1.0, -7.2), V(-6, 1.3, -6.2), V(2.4, 2.6, 3.4), V(2.6, 3.4, 3), 46, t, 0.006);
    grade.exposure = 1.3; grade.bloom = 0.85;
  });
  const hit = 254.5;
  const wenPath = (t: number) => {
    const j = seas(t, 250.4, 252.2), a = Math.max(0, t - hit);
    return V(mix(1.3, 7, j) - a * 0.04, mix(0.95, 4.6, j) + a * 0.2, mix(3.6, 0.2, j) + a * 0.12);
  };
  shot("push", 254.5, (l, k, t) => {
    space(); sp.setSun(-1.1, 0, V(), 26); sp.setRivets(t, 1, "gone", true); sp.alarmLamp(t);
    const w = wenPath(t), pushed = seas(t, 251.7, 252.3);
    sp.wen.fly(w, Math.PI + 0.25, 0.35).act(t, { neck: [-0.4, 0, 0], armR: [mix(-0.9, -1.75, pushed), 0, 0.1], armL: [mix(-0.9, -1.75, pushed), 0, -0.1], legR: [0.3, 0, 0], legL: [0.55, 0, 0] }, "wide");
    sp.bursts.jet.at(t - 250.4, (b) => wenPath(250.4 + b).add(V(0, -0.7, 0.4)), V(0.1, -0.6, 0.7));
    const lp = last(t).lerp(V(6.7, 5.1, -1.2), 1 - seas(t, 251.8, 252.8)); if (t > 252.8) lp.copy(last(t));
    sp.crew[0].fly(lp, Math.PI - 0.5, 0.9 , l * 0.5).act(t, float(t * 2), "wide");
    sp.key.position.copy(w).add(V(-1.6, 1, -1.6)); sp.key.color.setHex(0xb4ccff); sp.key.intensity = 9;
    sp.accent.position.set(6, 7, 6); sp.accent.color.setHex(0xff9a4a); sp.accent.intensity = 70;
    cam(ease(k), V(1.4, 2.4, 3.6), V(2.6, 4.0, 4.8), V(5.6, 3.6, -0.6), V(6.9, 6.0, -8), 50, t, 0.012);
    grade.exposure = 1.3; grade.bloom = 0.8;
  });
  const wound = V(0.12, 0.28, 0.2);
  const drift = (t: number) => ({ p: wenPath(t), yaw: Math.PI + 0.25 + (t - hit) * 0.13, pitch: 0.35 - (t - hit) * 0.07, roll: (t - hit) * 0.055 });
  const hurtPose = (t: number, weak: number): Pose => lerpPose({ ...float(t * 1.5), armL: [-1.25, 0, -0.75], armR: [-1.35, 0, 0.75], neck: [0.35, 0, 0] }, float(t * 0.4), weak);
  const leak = (t: number, d: ReturnType<typeof drift>, end = 1e9) => {
    if (t > end) return;
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(d.pitch, d.yaw, d.roll, "YXZ"));
    const o = d.p.clone().add(wound.clone().applyQuaternion(q));
    sp.bursts.leak.at(t - hit, o, V(0.3, 0.35, 1).applyQuaternion(q));
    sp.bursts.frost.at(t - hit, o, V(0.3, 0.35, 1).applyQuaternion(q));
  };
  shot("struck", 262, (l, k, t) => {
    space(); sp.setSun(-1.5, 0, V(), 26); sp.setRivets(t, 1, "gone", true);
    const d = drift(t), j = Math.exp(-l * 4);
    sp.wen.fly(d.p, d.yaw, d.pitch, d.roll).act(t, lerpPose({ neck: [-0.5, 0, 0], armR: [-1.9, 0, -0.6], armL: [-1.7, 0, 0.6] }, hurtPose(t, 0), ease(l / 0.7)), l < 0.5 ? "wide" : "hurt");
    leak(t, d); sp.bursts.chips.at(l, d.p.clone().add(wound), V(0, 0.6, -0.6));
    const f = V(0, 0, 1).applyEuler(new THREE.Euler(0, d.yaw, 0));
    sp.key.position.copy(d.p).addScaledVector(f, 1.5).add(V(-0.7, 0.9, 0)); sp.key.color.setHex(Math.sin(t * 5.6) > 0.2 ? 0xffb4a4 : 0xa8c4ff); sp.key.intensity = 3.4;
    sp.accent.position.copy(d.p).add(V(2, 2, 3)); sp.accent.color.setHex(0xffa050); sp.accent.intensity = 12;
    const eye = d.p.clone().addScaledVector(f, mix(3.0, 1.95, ease(k))).add(V(-0.35, 0.35, 0)), look = d.p.clone().add(V(0, 0.38, 0));
    cam(0, eye, eye, look, look, 38, t, 0.01 + j * 0.12, j * 0.08 - l * 0.02);
    grade.exposure = 1.25; grade.red = 0.05 * Math.max(0, Math.sin(t * 5.6)); if (l < 0.07) grade.flash = 0.25;
  });
  shot("tape", 271, (l, k, t) => {
    control(); sp.setSun(-2.4, 4, V(0, 0, 0), 40); sp.setRivets(t, 1, "gone", true);
    const go = seas(t, 268.6, 270.8), playing = t < 270.8; co.drawScreen("tape", playing ? 1 : 0, 0, t);
    co.hao.stand(mix(-0.05, -1.5, go), 0, mix(0.55, -0.7, go), mix(0.45, Math.PI + 0.35, seas(t, 268.2, 269.4))).act(t, go > 0.02 && go < 0.98 ? walk(t, 1.7) : { ...atDesk(t), neck: [0.3, 0.3, 0], hips: [0.22, 0, 0] }, t > 266.5 && t < 268.4 ? "shut" : undefined);
    co.face.position.set(0.6, 1.5, 1.0); co.face.color.setHex(0xffb066); co.face.intensity = 1.6; co.red.intensity = 2.6 * Math.max(0, Math.sin(t * 6.8)); co.room.intensity = 1.2;
    cam(ease(k), at(2.25, 1.85, -1.25), at(2.0, 1.75, -1.7), at(0.35, 1.32, 1.0), at(-0.35, 1.25, 0.2), 40, t, 0.005);
    grade.exposure = 1.25;
  });
  const haoIn = (t: number) => { const w = drift(t); const f = V(0, 0, 1).applyEuler(new THREE.Euler(0, w.yaw, 0)); return w.p.clone().addScaledVector(f, mix(22, 0.78, 1 - Math.pow(1 - seg(t, 271, 280.3), 2.2))).add(V(0, 0.02, 0)); };
  shot("adrift", 278, (l, k, t) => {
    space(); sp.setSun(-3, 0, V(), 26); sp.setRivets(t, 1, "gone", true);
    const d = drift(t); sp.wen.fly(d.p, d.yaw, d.pitch, d.roll).act(t, hurtPose(t, ease(k)), k > 0.55 ? "shut" : "hurt"); leak(t, d);
    const f = V(0, 0, 1).applyEuler(new THREE.Euler(0, d.yaw, 0)), h = haoIn(t);
    sp.hao.fly(h, d.yaw + Math.PI, 0.9).act(t, { neck: [-0.8, 0, 0], armR: [-2.6, 0, 0.1], armL: [-2.6, 0, -0.1], legR: [0.2, 0, 0], legL: [0.1, 0, 0] });
    sp.bursts.jet.at(l + 0.6, (b) => haoIn(270.4 + b).add(V(0, -0.8, 0)), f.clone().multiplyScalar(1));
    sp.accent.position.copy(h).addScaledVector(f, -0.8).add(V(0, 0.8, 0)); sp.accent.color.setHex(0xfff0d0); sp.accent.intensity = mix(4, 26, k);
    sp.key.position.copy(d.p).add(V(-1, 1.2, 1.4)); sp.key.color.setHex(0x86aaf0); sp.key.intensity = 2.2;
    const s = V().crossVectors(f, V(0, 1, 0));
    const eye = d.p.clone().addScaledVector(f, -mix(2.3, 3.0, k)).addScaledVector(s, 1.25).add(V(0, 0.8, 0)), look = d.p.clone().addScaledVector(f, 3).add(V(0, 0.3, 0));
    cam(0, eye, eye, look, look, 42, t, 0.012, 0.12 - k * 0.1);
    grade.exposure = 1.3; grade.sat = mix(1, 0.6, k); grade.vig = mix(1, 1.5, k); grade.blur = 0.25 * k;
  });
  shot("rescue", 289, (l, k, t) => {
    space(); sp.setSun(-3.5, 0, V(), 26); sp.setRivets(t, 1, "gone", true);
    const freeze = 280.4, tt = t < freeze ? t : freeze + (t - freeze) * 0.35, d = drift(tt);
    const awake = seas(t, 283.4, 284.6), grab = seas(t, 279.6, 280.4), seal = t > 283;
    const lev = mix(1, 0.15, grab); d.pitch *= lev; d.roll *= lev;
    sp.wen.fly(d.p, d.yaw, d.pitch, d.roll).act(t, lerpPose(hurtPose(t, 1), { neck: [0.05, -0.75, 0], armR: [-1.5, 0, -0.18], armL: [-1.2, 0, 0.18], legR: [-0.1, 0, 0], legL: [0.12, 0, 0] }, awake), awake < 0.7 ? "shut" : "calm");
    if (!seal) leak(t, d);
    const f = V(0, 0, 1).applyEuler(new THREE.Euler(0, d.yaw, 0)), h = t < 280.3 ? haoIn(t) : d.p.clone().addScaledVector(f, mix(0.78, 0.62, seas(t, 283, 284.4))).add(V(0, 0.02, 0));
    sp.hao.fly(h, d.yaw + Math.PI, mix(0.5, 0.03, grab)).act(t, { neck: [mix(-0.5, 0.06, grab), awake * 0.8, 0], armR: [mix(-2, -1.35, grab), 0, 0.2], armL: [mix(-2, -1.35, grab), 0, -0.2], legR: [0.15, 0, 0], legL: [-0.05, 0, 0] });
    const s = V().crossVectors(f, V(0, 1, 0)), mid = d.p.clone().lerp(h, 0.5);
    sp.key.position.copy(mid).addScaledVector(s, 1.1).add(V(0, 0.95, 0)); sp.key.color.setHex(0xffe2ba); sp.key.intensity = 2.6;
    sp.accent.position.copy(mid).addScaledVector(s, -3).add(V(0, 2, 0)); sp.accent.color.setHex(0x7fa8ff); sp.accent.intensity = 14;
    const eye = mid.clone().addScaledVector(s, mix(2.4, 1.8, seas(t, 281.4, 285))).addScaledVector(f, mix(1.4, -0.15, seas(t, 281.4, 285))).add(V(0, 0.72, 0)), look = mid.clone().addScaledVector(f, 0.12 * seas(t, 281.4, 285)).add(V(0, mix(0.3, 0.52, k), 0));
    cam(0, eye, eye, look, look, 38, t, 0.006); grade.exposure = 1.2;
    grade.fade = 1 - seas(t, 288.3, 289);
  });

  // ═════════ 改写 ═════════
  const erase = (t: number) => cl(Math.floor((t - 296.6) / 0.2) + 1, 0, 6);
  const typed = (t: number) => (t < 298.2 ? 0 : t < 300.7 ? Math.min(7, Math.floor((t - 298.2) / 0.2) + 1) : 7 + Math.min(5, Math.floor((t - 300.7) / 0.56) + 1));
  shot("report-two", 296.4, (l, k, t) => {
    control(); sp.setSun(-4, 4, V(), 40); sp.setRivets(t, 0, "gone"); co.drawScreen("report", erase(t), typed(t), t);
    co.hao.stand(0.25, 0, 0.6, 0.3).act(t, { ...atDesk(t), neck: [0.2, 0.15 - seas(t, 292.4, 293.4) * 0.8, 0] });
    co.wen.stand(-1.15, 0, 0.55, 0.75).act(t, { ...idle(t), hips: [0.06, 0, 0], armL: [-0.75, 0, -0.65], neck: [0.12, 0.1, 0] });
    co.face.position.set(-0.35, 1.75, 1.75); co.face.intensity = 2.2; co.room.intensity = 3;
    cam(ease(k), at(-0.75, 1.7, 3.6), at(-0.55, 1.68, 3.2), at(-0.45, 1.42, 0.5), at(-0.42, 1.44, 0.5), 38, t, 0.003);
    grade.fade = seas(l, 0, 0.9); grade.exposure = 1.15;
  });
  shot("report-screen", 306, (l, k, t) => {
    control(); sp.setSun(-4, 4, V(), 40); co.drawScreen("report", erase(t), typed(t), t);
    co.hao.stand(-0.25, 0, 0.3, 0.45).act(t, { ...atDesk(t), neck: [0.3, 0.3, 0] });
    co.face.position.set(0.7, 1.5, 0.9); co.face.color.setHex(0x9fd8cc); co.face.intensity = 0.9; co.room.intensity = 1.5;
    cam(ease(k), at(0.5, 1.62, -0.15), at(0.7, 1.44, 0.42), at(0.93, 1.3, 1.42), at(0.94, 1.28, 1.42), 42, t, 0.002);
    grade.fade = 1 - seas(t, 305, 306); grade.bloom = 0.4;
  });

  // ═════════ 尾声：日出 ═════════
  shot("new-rivet", 318, (l, k, t) => {
    space(); sp.setSun(mix(-0.4, 3.2, ease(k)), -14, V(0.75, 0, 3.4), 5); sp.setRivets(t, 0, "gone");
    const turn = [[308.4, 309.3], [310, 310.9], [314.4, 315.4]].reduce((s, [a, b]) => s + seg(t, a, b), 0);
    sp.heroRivet.visible = true; sp.heroRivet.position.set(HERO.x, mix(-0.32, -0.555, turn / 3), HERO.z); sp.heroRivet.rotation.set(0, turn * 1.05, 0);
    const act = [[308.4, 309.3], [310, 310.9], [314.4, 315.4]].some(([a, b]) => t > a && t < b) ? 1 : 0;
    const rise = seas(t, 316.4, 318);
    sp.wen.stand(zhouAt.x, 0, zhouAt.z, Math.PI).act(t, { ...kneel(t, act), neck: [mix(0.32, -0.2, seas(t, 310.6, 311.4) * (1 - seas(t, 313.6, 314.4)) + rise), 0, 0] }); sp.holdWrench(sp.wen);
    sp.key.position.set(0, 1.5, 1.5); sp.key.color.setHex(0xffd9b0); sp.key.intensity = mix(2.4, 1.2, k);
    cam(ease(k), V(-0.55, 0.62, 1.35), V(-0.75, 1.0, 0.85), V(0.8, 0.8, 3.1), V(0.82, 1.1, 3.3), 46, t, 0.004);
    grade.fade = seas(l, 0, 1.4);
  });
  shot("last-wide", 331.6, (l, k, t) => {
    space(); sp.setSun(mix(2.6, 7.2, ease(k)), 6, V(2, 0, 2), 34); sp.setRivets(t, 0, "in");
    sp.wen.stand(zhouAt.x, 0, zhouAt.z, 0.3).act(t, { ...idle(t), neck: [-0.08, 0, 0], armR: [-0.1, 0, -0.14], armL: [-0.1, 0, 0.14] });
    sp.hao.stand(zhouAt.x + 1.5, 0, zhouAt.z - 0.1, 0.2).act(t, { ...idle(t + 2), neck: [0.12, 0, 0], armR: [-0.06, 0, -0.12], armL: [-0.06, 0, 0.12] });
    sp.crew.slice(0, 9).forEach((a, i) => a.stand(-14 + i * 4.3 + rnd(i) * 1.5 + (i > 2 ? 4 : 0), 0, 5.4 + rnd(i + 4) * 2, Math.PI * (i % 3 ? 1 : 0.8)).act(t, kneel(t + i, 0.6)));
    sp.accent.position.set(-3, 5, -6); sp.accent.color.setHex(0xffc890); sp.accent.intensity = 40;
    cam(ease(k), V(-0.4, 1.7, -2.6), V(-7.5, 7.2, -19), V(2.6, 1.7, 8), V(5.5, 1.6, 10), mix(38, 44, k), t, 0.008);
    grade.fade = 1 - seas(t, 329.6, 331.6); grade.bloom = 0.65;
  });
  shot("end-card", DURATION, (l) => {
    space(); sp.setSun(-6); cam(0, V(0, 30, 0), V(), V(-500, 300, -900), V(), 40); grade.fade = 0;
    card.title = "第4117号铆钉"; card.sub = "完";
    card.opacity = seas(l, 0.4, 1.8) * (1 - seas(l, 8.6, 10.2));
  });

  return { shots, sets, use };
}
