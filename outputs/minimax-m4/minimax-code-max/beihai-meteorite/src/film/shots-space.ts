import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { handheld, mixCam, sceneOf, setCam, shot, type CamSpec, type Ctx } from "../stage/context";
import type { SpaceScene } from "./space";
import { sunDirection } from "../stage/sets/space";
import { DEG, lerp, ramp, smooth, wobble, type V3 } from "../stage/units";
import { EV, SHOT, SHOT_TIMES } from "./timing";

/** Unit direction from yaw (degrees to the left of -Z) and pitch (degrees up). */
const dir = (yawDeg: number, pitchDeg: number, dist = 100): V3 => {
  const y = yawDeg * DEG, p = pitchDeg * DEG;
  return [-Math.sin(y) * Math.cos(p) * dist, Math.sin(p) * dist, -Math.cos(y) * Math.cos(p) * dist];
};
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const v = (x: THREE.Vector3): V3 => [x.x, x.y, x.z];
const ORIGIN = new THREE.Vector3();

interface StageOptions {
  hideZhang?: boolean;
  shadow?: [THREE.Vector3, number];
}

/** Apply the blocking for absolute time `time`, then place the camera. */
function stage(ctx: Ctx, time: number, cam: CamSpec, options: StageOptions = {}): void {
  const scene = sceneOf<SpaceScene>(ctx, "space");
  scene.apply(time);
  scene.set.zhang.root.visible = !options.hideZhang;
  scene.set.focusShadow(options.shadow?.[0] ?? ORIGIN, options.shadow?.[1] ?? 6);
  setCam(ctx.camera, cam);
  scene.set.update(ctx.camera);
}

function pov(ctx: Ctx, time: number, look: THREE.Vector3, kick = 0, fov = 1.9): void {
  stage(ctx, time, { pos: [0, 0.42, -0.6], look: [look.x, look.y + kick, look.z], fov, near: 2, far: 120000 }, { hideZhang: true });
  ctx.post.uniforms.uScope!.value = 1;
}

const limbCam = (t: number): CamSpec => {
  const k = smooth(t / 8);
  const pos: V3 = [lerp(-7, -5.6, k), lerp(3.2, 2.6, k), lerp(16, 12.5, k)];
  return { pos, look: add(pos, dir(32, -8)), fov: 34, near: 1, far: 120000 };
};

export function spaceShots(): Shot<Ctx>[] {
  const shots: Shot<Ctx>[] = [];
  const S = (id: string) => SHOT[id]!;

  // 冷开场：黑场里先有一点光，然后是地球的边缘。
  shots.push(
    shot("black", S("black").start, S("black").end, "space", (f) => {
      stage(f.context, f.time, limbCam(f.time), { hideZhang: true });
      f.context.post.uniforms.uFade!.value = lerp(0.93, 0.86, f.progress);
      f.context.post.bloom.strength = 0.55;
    }),
  );
  shots.push(
    shot("limb", S("limb").start, S("limb").end, "space", (f) => {
      stage(f.context, f.time, limbCam(f.time), { hideZhang: true });
      f.context.post.uniforms.uFade!.value = 0.86 * (1 - ramp(f.time, 1.6, 4.4));
      f.context.post.bloom.strength = 0.55;
    }),
  );
  shots.push(
    shot("figure", S("figure").start, S("figure").end, "space", (f) => {
      const k = smooth(f.progress);
      // Behind his right shoulder: he stands on the right third, looking left into the low sun.
      const pos: V3 = [lerp(2.7, 2.3, k), lerp(0.36, 0.3, k), lerp(6.1, 5.5, k)];
      stage(f.context, f.time, handheld({ pos, look: add(pos, dir(32, -5)), fov: 32, near: 0.3, far: 120000 }, f.time, 0.4, 3));
      f.context.post.bloom.strength = 0.65;
    }),
  );
  shots.push(
    shot("scope", S("scope").start, S("scope").end, "space", (f) => {
      const ctx = f.context;
      if (f.time < 18.3) {
        const k = smooth((f.time - 14.6) / 3.7);
        const cam: CamSpec = { pos: [lerp(-1.5, -1.3, k), lerp(0.55, 0.5, k), lerp(-2.1, -1.9, k)], look: [0.05, 0.32, -0.25], fov: 30, near: 0.1, far: 120000 };
        stage(ctx, f.time, handheld(cam, f.time, 0.3, 5));
      } else {
        const kick = f.time >= EV.coldShot ? Math.exp(-(f.time - EV.coldShot) / 0.06) * 0.3 : 0;
        pov(ctx, f.time, sceneOf<SpaceScene>(ctx, "space").set.hatchPoint, kick);
        if (f.time >= EV.coldShot && f.time < EV.coldShot + 0.05) ctx.post.uniforms.uFlash!.value = 0.12;
      }
    }),
  );
  shots.push(
    shot("title", S("title").start, S("title").end, "space", (f) => {
      stage(f.context, f.time, limbCam(f.time), { hideZhang: true });
      f.context.post.uniforms.uFade!.value = 1;
    }),
  );

  // 跃迁：电梯的细线、平衡配重的车轮。
  shots.push(
    shot("jump", S("jump").start, S("jump").end, "space", (f) => {
      const ctx = f.context;
      const k = smooth(f.progress);
      const pos: V3 = [lerp(250, 215, k), lerp(110, 92, k), lerp(300, 262, k)];
      const cam: CamSpec = { pos, look: [lerp(-60, -75, k), -20, -600], fov: 30, near: 2, far: 120000 };
      stage(ctx, f.time, cam, { hideZhang: true, shadow: [sceneOf<SpaceScene>(ctx, "space").set.station.position, 170] });
      ctx.post.uniforms.uFade!.value = 1 - ramp(f.time, 222, 224.6);
      ctx.post.bloom.strength = 0.6;
    }),
  );

  // 等待
  shots.push(
    shot("wide", S("wide").start, S("wide").end, "space", (f) => {
      const k = smooth(f.progress);
      const pos: V3 = [lerp(4.9, 4.2, k), lerp(1.0, 0.8, k), lerp(7.6, 6.6, k)];
      stage(f.context, f.time, handheld({ pos, look: add(pos, dir(45, -4)), fov: 38, near: 0.3, far: 120000 }, f.time, 0.35, 7), { shadow: [ORIGIN, 5] });
      f.context.post.uniforms.uFade!.value = 1 - ramp(f.time, 236, 237.6);
      f.context.post.bloom.strength = 0.65;
    }),
  );
  shots.push(
    shot("float", S("float").start, S("float").end, "space", (f) => {
      const ctx = f.context;
      const k = smooth(f.progress);
      const cam: CamSpec = { pos: [lerp(-0.98, -0.74, k), lerp(0.3, 0.33, k), lerp(-2.75, -2.3, k)], look: [0.05, 0.3, 0], fov: 30, near: 0.1, far: 120000 };
      stage(ctx, f.time, handheld(cam, f.time, 0.3, 9), { shadow: [ORIGIN, 4] });
      sceneOf<SpaceScene>(ctx, "space").set.zhang.setVisor(0.72);
    }),
  );
  shots.push(
    shot("sunset", S("sunset").start, S("sunset").end, "space", (f) => {
      const ctx = f.context;
      const look = sunDirection(0.29).multiplyScalar(1000);
      stage(ctx, f.time, { pos: [0, 0.4, 0], look: v(look), fov: 8.5, near: 1, far: 120000 }, { hideZhang: true });
      ctx.post.bloom.strength = 0.6;
      (sceneOf<SpaceScene>(ctx, "space").set.flare.material as THREE.SpriteMaterial).opacity *= 0.6;
    }),
  );
  shots.push(
    shot("raise", S("raise").start, S("raise").end, "space", (f) => {
      const k = smooth(f.progress);
      const cam: CamSpec = { pos: [lerp(-1.35, -1.2, k), 0.55, lerp(1.75, 1.55, k)], look: [0.1, 0.38, -0.6], fov: 32, near: 0.1, far: 120000 };
      stage(f.context, f.time, handheld(cam, f.time, 0.3, 11), { shadow: [ORIGIN, 4] });
    }),
  );
  shots.push(
    shot("hatch", S("hatch").start, S("hatch").end, "space", (f) => {
      const ctx = f.context;
      const look = new THREE.Vector3().copy(sceneOf<SpaceScene>(ctx, "space").set.hatchPoint).addScaledVector(sceneOf<SpaceScene>(ctx, "space").set.axis, 2);
      look.lerp(sceneOf<SpaceScene>(ctx, "space").set.groupCentre, smooth((f.time - 269.6) / 4.0));
      look.x += wobble(f.time * 0.9, 21) * 0.25;
      look.y += wobble(f.time * 0.8, 22) * 0.2;
      pov(ctx, f.time, look);
    }),
  );
  shots.push(
    shot("group", S("group").start, S("group").end, "space", (f) => {
      const ctx = f.context;
      const s = sceneOf<SpaceScene>(ctx, "space").set;
      const k = smooth(f.progress);
      const pos = s.groupCentre.clone().addScaledVector(s.facing, lerp(21, 19.5, k)).add(new THREE.Vector3(s.facing.z, 0, -s.facing.x).normalize().multiplyScalar(-7)).add(new THREE.Vector3(0, 1.2, 0));
      const cam: CamSpec = { pos: v(pos), look: v(s.groupCentre.clone().add(new THREE.Vector3(0, 0.2, 0))), fov: 30, near: 0.3, far: 120000 };
      stage(ctx, f.time, handheld(cam, f.time, 0.35, 13), { shadow: [s.groupCentre, 30] });
    }),
  );

  // 射击
  shots.push(
    shot("glove", S("glove").start, S("glove").end, "space", (f) => {
      const k = smooth(f.progress);
      const cam: CamSpec = { pos: [lerp(-1.5, -1.3, k), lerp(0.2, 0.22, k), lerp(-1.7, -1.55, k)], look: [0, 0.14, -0.36], fov: 34, near: 0.05, far: 120000 };
      stage(f.context, f.time, handheld(cam, f.time, 0.3, 15), { shadow: [ORIGIN, 4] });
    }),
  );
  shots.push(
    shot("draw", S("draw").start, S("draw").end, "space", (f) => {
      const k = smooth(f.progress);
      const cam: CamSpec = { pos: [lerp(-0.95, -0.72, k), lerp(0.12, 0.2, k), lerp(-1.65, -1.5, k)], look: [0, 0.08, -0.32], fov: 28, near: 0.05, far: 120000 };
      stage(f.context, f.time, handheld(cam, f.time, 0.3, 17), { shadow: [ORIGIN, 4] });
    }),
  );
  shots.push(
    shot("aimSide", S("aimSide").start, S("aimSide").end, "space", (f) => {
      const k = smooth(f.progress);
      const cam: CamSpec = { pos: [lerp(-1.6, -1.45, k), 0.62, lerp(2.3, 2.1, k)], look: [0.05, 0.3, -1.2], fov: 32, near: 0.1, far: 120000 };
      stage(f.context, f.time, handheld(cam, f.time, 0.3, 19), { shadow: [ORIGIN, 4] });
    }),
  );
  shots.push(
    shot("aimPov", S("aimPov").start, S("aimPov").end, "space", (f) => {
      const ctx = f.context;
      const look = sceneOf<SpaceScene>(ctx, "space").aimPoint(f.time, new THREE.Vector3());
      const last = sceneOf<SpaceScene>(ctx, "space").lastShot(f.time);
      let kick = 0;
      let flash = 0;
      if (last >= 0) {
        const dt = f.time - SHOT_TIMES[last]!;
        if (dt < 0.2) kick = Math.exp(-dt / 0.045) * 0.28;
        if (dt < 0.05) flash = 0.1 * (1 - dt / 0.05);
      }
      look.x += wobble(f.time * 1.1, 31) * 0.12;
      look.y += wobble(f.time * 0.9, 32) * 0.1;
      pov(ctx, f.time, look, kick, 1.0);
      ctx.post.uniforms.uFlash!.value = flash;
    }),
  );
  shots.push(
    shot("insert", S("insert").start, S("insert").end, "space", (f) => {
      const ctx = f.context;
      const s = sceneOf<SpaceScene>(ctx, "space").set;
      const k = smooth(f.progress);
      const side = new THREE.Vector3(s.facing.z, 0, -s.facing.x).normalize();
      const pos = s.groupCentre.clone().addScaledVector(s.facing, lerp(8.8, 8.0, k)).addScaledVector(side, lerp(2.2, 1.4, k)).add(new THREE.Vector3(0, -1.0, 0));
      const look = sceneOf<SpaceScene>(ctx, "space").targets[1]!.clone().add(new THREE.Vector3(0, 0.22, 0));
      stage(ctx, f.time, handheld({ pos: v(pos), look: v(look), fov: 26, near: 0.2, far: 120000 }, f.time, 0.3, 23), { shadow: [s.groupCentre, 25] });
    }),
  );
  shots.push(
    shot("firefly", S("firefly").start, S("firefly").end, "space", (f) => {
      const k = smooth(f.progress);
      const pos: V3 = [lerp(7.4, 6.8, k), 1.6, lerp(20.5, 19, k)];
      stage(f.context, f.time, { pos, look: add(pos, dir(10, -1)), fov: 34, near: 0.5, far: 120000 }, { shadow: [ORIGIN, 5] });
      f.context.post.bloom.strength = 0.6;
    }),
  );
  shots.push(
    shot("flight", S("flight").start, S("flight").end, "space", (f) => {
      const ctx = f.context;
      sceneOf<SpaceScene>(ctx, "space").apply(f.time);
      const p = new THREE.Vector3();
      sceneOf<SpaceScene>(ctx, "space").bulletPosition(0, f.time, p);
      const ahead = sceneOf<SpaceScene>(ctx, "space").targets[1]!.clone().sub(p).normalize();
      const right = new THREE.Vector3().crossVectors(ahead, new THREE.Vector3(0, 1, 0)).normalize();
      const pos = p.clone().addScaledVector(right, -0.2).addScaledVector(ahead, -0.3).add(new THREE.Vector3(0, 0.06, 0));
      const look = p.clone().addScaledVector(ahead, 40).addScaledVector(right, 0.9);
      sceneOf<SpaceScene>(ctx, "space").set.zhang.root.visible = false;
      sceneOf<SpaceScene>(ctx, "space").set.focusShadow(p, 1.5);
      setCam(ctx.camera, { pos: v(pos), look: v(look), fov: 14, near: 0.02, far: 120000 });
      sceneOf<SpaceScene>(ctx, "space").set.update(ctx.camera);
      ctx.post.bloom.strength = 0.55;
    }),
  );
  shots.push(
    shot("wait", S("wait").start, S("wait").end, "space", (f) => {
      const ctx = f.context;
      const look = sceneOf<SpaceScene>(ctx, "space").targets[1]!.clone();
      look.x += wobble(f.time * 0.7, 41) * 0.1;
      look.y += wobble(f.time * 0.6, 42) * 0.08;
      pov(ctx, f.time, look, 0, 1.0);
      const dt = f.time - EV.photoFlash;
      if (dt >= 0 && dt < 0.18) ctx.post.uniforms.uFlash!.value = 0.55 * Math.exp(-dt / 0.05);
    }),
  );
  shots.push(
    shot("impact", S("impact").start, S("impact").end, "space", (f) => {
      const ctx = f.context;
      const s = sceneOf<SpaceScene>(ctx, "space").set;
      const k = smooth(f.progress);
      const side = new THREE.Vector3(s.facing.z, 0, -s.facing.x).normalize();
      const pos = s.groupCentre.clone().addScaledVector(s.facing, lerp(11.5, 9.8, k)).addScaledVector(side, lerp(-4.6, -3.8, k)).add(new THREE.Vector3(0, -0.5, 0));
      const look = sceneOf<SpaceScene>(ctx, "space").targets[0]!.clone().lerp(sceneOf<SpaceScene>(ctx, "space").targets[1]!, smooth((f.time - 307.0) / 1.2)).add(new THREE.Vector3(0, 0.2, 0));
      stage(ctx, f.time, handheld({ pos: v(pos), look: v(look), fov: 26, near: 0.2, far: 120000 }, f.time, 0.5, 27), { shadow: [s.groupCentre, 25] });
    }),
  );
  shots.push(
    shot("crack", S("crack").start, S("crack").end, "space", (f) => {
      const ctx = f.context;
      const s = sceneOf<SpaceScene>(ctx, "space").set;
      const k = smooth(f.progress);
      const side = new THREE.Vector3(s.facing.z, 0, -s.facing.x).normalize();
      const scene = sceneOf<SpaceScene>(ctx, "space");
      scene.apply(f.time);
      // the helmet itself, wherever the limp body has drifted to
      const victim = s.delegates.find((d) => d.target === 2)!;
      const head = victim.actor.figure.joints.neck.getWorldPosition(new THREE.Vector3());
      head.y += 4 * (1.8 / 32) * victim.actor.root.scale.y;
      const pos = head.clone().addScaledVector(s.facing, lerp(2.7, 2.3, k)).addScaledVector(side, lerp(-1.0, -0.65, k)).add(new THREE.Vector3(0, 0.05, 0));
      stage(ctx, f.time, handheld({ pos: v(pos), look: v(head), fov: 30, near: 0.05, far: 120000 }, f.time, 0.5, 29), { shadow: [s.groupCentre, 25] });
    }),
  );
  shots.push(
    shot("scatter", S("scatter").start, S("scatter").end, "space", (f) => {
      const ctx = f.context;
      const s = sceneOf<SpaceScene>(ctx, "space").set;
      const k = smooth(f.progress);
      const side = new THREE.Vector3(s.facing.z, 0, -s.facing.x).normalize();
      const pos = s.groupCentre.clone().addScaledVector(s.facing, lerp(17, 15.5, k)).addScaledVector(side, lerp(7, 6, k)).add(new THREE.Vector3(0, 2.6, 0));
      stage(ctx, f.time, handheld({ pos: v(pos), look: v(s.groupCentre.clone().add(new THREE.Vector3(0, 0.3, 0))), fov: 32, near: 0.3, far: 120000 }, f.time, 0.6, 33), { shadow: [s.groupCentre, 30] });
    }),
  );
  shots.push(
    shot("flee", S("flee").start, S("flee").end, "space", (f) => {
      const ctx = f.context;
      const k = smooth(f.progress);
      const pos: V3 = [lerp(34, 30, k), lerp(7, 5.5, k), lerp(-418, -424, k)];
      const look = sceneOf<SpaceScene>(ctx, "space").set.hatchPoint.clone().addScaledVector(sceneOf<SpaceScene>(ctx, "space").set.axis, lerp(13, 6, k));
      stage(ctx, f.time, { pos, look: v(look), fov: 11, near: 1, far: 120000 }, { hideZhang: true, shadow: [sceneOf<SpaceScene>(ctx, "space").set.groupCentre, 40] });
    }),
  );

  // 离开
  shots.push(
    shot("turn", S("turn").start, S("turn").end, "space", (f) => {
      const k = smooth(f.progress);
      // From the station side: he turns his back on it and faces us as the pack fires.
      const cam: CamSpec = { pos: [lerp(1.7, 1.5, k), 0.3, lerp(2.5, 2.3, k)], look: [0, 0.3, -0.3], fov: 30, near: 0.1, far: 120000 };
      stage(f.context, f.time, handheld(cam, f.time, 0.3, 35), { shadow: [ORIGIN, 6] });
    }),
  );
  shots.push(
    shot("leave", S("leave").start, S("leave").end, "space", (f) => {
      const z = 15 + 2.4 * (f.time - EV.thrust);
      const pos: V3 = [1.4, 0.6, z];
      const centre = sceneOf<SpaceScene>(f.context, "space").zhangCentre(f.time, new THREE.Vector3());
      centre.y += 0.9;
      const look = add(pos, dir(13, -3));
      const cam: CamSpec = mixCam({ pos, look, fov: 30, near: 0.5, far: 120000 }, { pos, look: v(centre), fov: 30, near: 0.5, far: 120000 }, 0.6);
      stage(f.context, f.time, cam, { shadow: [centre, 6] });
      f.context.post.uniforms.uFade!.value = ramp(f.time, 331.2, 332.6);
    }),
  );
  shots.push(
    shot("endTitle", S("endTitle").start, S("endTitle").end, "space", (f) => {
      stage(f.context, f.time, { pos: [1.2, 0.5, 60], look: add([1.2, 0.5, 60], dir(13, -3)), fov: 30, near: 0.5, far: 120000 });
      f.context.post.uniforms.uFade!.value = 1;
    }),
  );

  return shots;
}
