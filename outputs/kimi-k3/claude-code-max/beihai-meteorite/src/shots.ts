import * as THREE from "three";
import { applyPose, walk, idle, float, type Figure, type Pose } from "@agentbench/voxel-kit";
import { clamp01, easeInOutCubic, segmentProgress, smoothstep, type Shot } from "@agentbench/cinematic-player";
import { SHOT_TIMES, FIRE_TIMES } from "./cues";
import { suitClothes, suitClothesGloveOff, meteorite } from "./assets";
import type { Parlour, Shop, Basement } from "./env-earth";
import { updateSpace, PHOTO_CENTER, type Space } from "./env-space";

export interface Ctx {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  overlay: { fade: HTMLElement; title: HTMLElement; end: HTMLElement; scope: HTMLElement };
  zhang: Figure;
  zhangSuit: Figure;
  collector: Figure;
  props: {
    cupCollector: THREE.Mesh; cupZhang: THREE.Mesh; magnifier: THREE.Mesh; phone: THREE.Mesh;
    pistolCiv: THREE.Mesh; pistolSuit: THREE.Mesh; pistolScoped: THREE.Mesh;
    scopeHand: THREE.Mesh; scopeFree: THREE.Mesh; clips: THREE.Mesh[];
    pliers: THREE.Mesh; knife: THREE.Mesh; fragments: THREE.Mesh; nozzle: THREE.Mesh;
    flash: THREE.Mesh; flashLight: THREE.PointLight;
    flashCiv: THREE.Mesh; flashCivLight: THREE.PointLight;
  };
  env: {
    hutong: THREE.Group;
    parlour: Parlour;
    shop: Shop;
    basement: Basement;
    space: Space;
  };
}

const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const _look = new THREE.Vector3();

function setCam(ctx: Ctx, px: number, py: number, pz: number, lx: number, ly: number, lz: number, fov: number): void {
  ctx.camera.position.set(px, py, pz);
  _look.set(lx, ly, lz);
  ctx.camera.lookAt(_look);
  ctx.camera.fov = fov;
  ctx.camera.updateProjectionMatrix();
}

function lerp(a: number, b: number, k: number): number { return a + (b - a) * k; }

/** Sum of recoil kicks from every past fire time. */
function recoil(t: number): number {
  let r = 0;
  for (const f of FIRE_TIMES) {
    if (t >= f) r += Math.exp(-(t - f) * 9) * 0.085;
  }
  return r;
}

function flashOn(t: number, times: number[]): number {
  for (const f of times) {
    if (t >= f && t < f + 0.1) return 1 - (t - f) / 0.1;
  }
  return 0;
}

/** Every Earth-scene enter calls this: no prop survives a cut or a seek. */
function resetProps(ctx: Ctx): void {
  const p = ctx.props;
  p.cupCollector.visible = false; p.cupZhang.visible = false; p.magnifier.visible = false;
  p.phone.visible = false; p.pliers.visible = false; p.knife.visible = false;
  p.fragments.visible = false; p.pistolCiv.visible = false;
  p.flashCiv.visible = false; p.flashCivLight.intensity = 0;
  p.flash.visible = false; p.flashLight.intensity = 0;
}

/** Every space-scene enter calls this for the same reason. */
function resetSpaceProps(ctx: Ctx): void {
  const p = ctx.props;
  p.pistolSuit.visible = false; p.pistolScoped.visible = false;
  p.scopeHand.visible = false; p.scopeFree.visible = false;
  p.clips.forEach((c) => { c.visible = false; });
  p.nozzle.visible = false;
  p.flash.visible = false; p.flashLight.intensity = 0;
  ctx.zhangSuit.setClothes(suitClothes);
}

const TEST_FIRE = [118.2, 119.7, 121.2, 122.7];

/** Keep the figure's pose refreshed from absolute time every frame. */
function pose(fig: Figure, p: Pose): void { applyPose(fig, p); }

/* ============================== S1 · hutong exterior, dusk ================= */

const opening: Shot<Ctx> = {
  id: "s1-opening",
  start: SHOT_TIMES.opening.start,
  end: SHOT_TIMES.opening.end,
  enter({ context: ctx }) {
    ctx.scene.background = new THREE.Color(0x262a33);
    ctx.scene.fog = new THREE.Fog(0x262a33, 18, 60);
    ctx.scene.add(ctx.env.hutong);
    resetProps(ctx);
    const moon = new THREE.DirectionalLight(0x8fa4c8, 0.55);
    moon.position.set(-10, 14, 9);
    moon.name = "s1-moon";
    ctx.scene.add(moon);
    ctx.scene.add(new THREE.AmbientLight(0x3c4250, 1.1));
    ctx.zhang.root.position.set(4.8, 0, 3);
    ctx.zhang.root.rotation.y = -2.7;
    ctx.scene.add(ctx.zhang.root);
  },
  update({ context: ctx, time: t }) {
    const k = smoothstep(segmentProgress(t, 0, 16));
    setCam(ctx, lerp(4.5, 1.5, k), lerp(2.8, 2.2, k), lerp(13, 7.5, k), 0, 2.0, -8, 42);

    // Zhang Beihai walks down the alley and through the gate
    if (t < 5) {
      pose(ctx.zhang, idle(t));
    } else if (t < 14.5) {
      const wk = (t - 5) / 9.5;
      ctx.zhang.root.position.set(lerp(4.8, 0.4, wk), 0, lerp(3, -6.2, wk));
      ctx.zhang.root.rotation.y = -2.7;
      pose(ctx.zhang, walk(t, 1.15));
    } else {
      ctx.zhang.root.position.set(0.4, 0, -6.9);
      pose(ctx.zhang, idle(t));
    }
    // gate door swings open for him
    const doorR = ctx.env.hutong.children.find((c) => c.position.x === 0.65);
    if (doorR) doorR.rotation.y = -1.1 * smoothstep(segmentProgress(t, 13.5, 15));
  },
  leave({ context: ctx }) {
    ctx.scene.remove(ctx.env.hutong, ctx.zhang.root);
    ctx.scene.children.filter((c) => c.name === "s1-moon" || c instanceof THREE.AmbientLight)
      .forEach((c) => ctx.scene.remove(c));
    ctx.scene.fog = null;
  },
};

/* ============================ S2 · the collector ============================ */

const collectorShot: Shot<Ctx> = {
  id: "s2-collector",
  start: SHOT_TIMES.collector.start,
  end: SHOT_TIMES.collector.end,
  enter({ context: ctx }) {
    ctx.scene.background = new THREE.Color(0x241c14);
    ctx.scene.fog = new THREE.Fog(0x241c14, 12, 34);
    ctx.scene.add(ctx.env.parlour.group);
    resetProps(ctx);
    ctx.scene.add(ctx.zhang.root, ctx.collector.root);
    ctx.zhang.root.position.set(-4.5, 0, 2.5);
    ctx.collector.root.position.set(3.4, 0, -2.6);
    ctx.env.parlour.safeDoor.rotation.y = 0;
    // the three iron meteorites appear on the bench when the deal begins
    const irons: THREE.Mesh[] = [];
    const sizes: Array<[number, number]> = [[1.6, 0.07], [1.9, 0.07], [2.3, 0.065]];
    sizes.forEach(([r, v], i) => {
      const m = meteorite(r, v, 20 + i);
      m.position.set(2.7 + i * 0.75, 1.12, -1.75 + (i % 2) * 0.4);
      m.visible = false;
      ctx.env.parlour.group.add(m);
      irons.push(m);
    });
    (this as unknown as { irons: THREE.Mesh[] }).irons = irons;
  },
  update({ context: ctx, time: t }) {
    const irons = (this as unknown as { irons: THREE.Mesh[] }).irons;
    for (const m of irons) m.visible = t >= 46.5;

    /* ---- camera setups (hard cuts inside the shot) ---- */
    if (t < 22.5) setCam(ctx, 0, 2.2, 5.4, 0.5, 1.3, -3, 40);
    else if (t < 33) setCam(ctx, 1.9, 1.72, -0.5, 3.5, 1.45, -2.7, 32);
    else if (t < 45.5) setCam(ctx, -3.7, 1.85, 2.5, -2, 1.25, -0.8, 36);
    else if (t < 49) setCam(ctx, 4.5, 1.5, -3.1, 6.2, 0.85, -4.4, 34);
    else if (t < 52.5) setCam(ctx, 3.3, 1.9, 0.6, 3.4, 0.95, -1.7, 30);
    else if (t < 57.8) setCam(ctx, 0.8, 1.72, -0.2, 2.6, 1.3, -1.9, 30);
    else setCam(ctx, 0.35, 1.62, 0.15, 1.65, 1.6, -0.85, 26);

    /* ---- the collector ---- */
    const c = ctx.collector;
    const mag = ctx.props.magnifier, cupC = ctx.props.cupCollector;
    if (t < 33) {
      c.root.position.set(3.4, 0, -2.6);
      c.root.rotation.y = -1.0;
      mag.visible = true; cupC.visible = false;
      pose(c, { neck: [-0.12, Math.sin(t * 0.5) * 0.1, 0], armR: [-2.25, 0.1, 0.28], armL: [-0.35, 0, -0.15], lift: Math.sin(t * 1.6) * 0.06 });
    } else if (t < 45.5) {
      c.root.position.set(-2.9, 0, -1.55);
      c.root.rotation.y = 0.9;
      mag.visible = false; cupC.visible = true;
      pose(c, { neck: [0, 0.15 + Math.sin(t * 0.6) * 0.08, 0], armR: [-0.75, 0, 0.15], armL: [-0.3, 0, -0.2], lift: Math.sin(t * 1.6) * 0.06 });
    } else if (t < 49) {
      c.root.position.set(5.0, 0, -3.3);
      c.root.rotation.y = 2.2;
      cupC.visible = false;
      pose(c, { armR: [-0.9, 0, 0.2], armL: [-0.2, 0, -0.2], neck: [-0.1, 0.3, 0] });
    } else if (t < 52.5) {
      c.root.position.set(2.5, 0, -2.9);
      c.root.rotation.y = -0.43;
      const g = Math.sin(t * 2.2) * 0.06;
      pose(c, { armR: [-0.6 + g, 0, 0.5], armL: [-0.3, 0, -0.3], neck: [0.05, 0.2, 0] });
    } else if (t < 57.8) {
      c.root.position.set(2.5, 0, -2.9);
      c.root.rotation.y = -0.43;
      const shrug = smoothstep(segmentProgress(t, 55.2, 56.2)) * (1 - smoothstep(segmentProgress(t, 57.2, 58.4)));
      pose(c, { armR: [-0.5 - shrug * 0.35, 0, 0.3 + shrug * 0.35], armL: [-0.5 - shrug * 0.35, 0, -0.3 - shrug * 0.35], neck: [0, 0, shrug * 0.12] });
    } else {
      pose(c, idle(t));
    }
    ctx.env.parlour.safeDoor.rotation.y = -1.5 * smoothstep(segmentProgress(t, 45.5, 47));

    /* ---- Zhang Beihai ---- */
    const z = ctx.zhang;
    const cupZ = ctx.props.cupZhang, phone = ctx.props.phone;
    phone.visible = t >= 52.5 && t < 56.5;
    if (t < 19) {
      const wk = clamp01((t - 16.3) / 2.5);
      z.root.position.set(lerp(-4.5, -2.5, wk), 0, lerp(2.5, 0.3, wk));
      z.root.rotation.y = wk < 1 ? 2.4 : 2.0;
      cupZ.visible = false;
      pose(z, wk < 1 ? walk(t, 1.1) : idle(t));
    } else if (t < 33) {
      z.root.position.set(-2.5, 0, 0.3);
      z.root.rotation.y = 2.0;
      cupZ.visible = false;
      pose(z, idle(t));
    } else if (t < 45.5) {
      z.root.position.set(-1.3, 0, 0.15);
      z.root.rotation.y = -2.38;
      cupZ.visible = true;
      const raise = smoothstep(segmentProgress(t, 34, 35)) * (1 - smoothstep(segmentProgress(t, 41, 42)));
      pose(z, { neck: [0, -0.1, 0], armR: [-0.4 - raise * 1.2, 0, 0.15], armL: [-0.3, 0, -0.2], lift: Math.sin(t * 1.6) * 0.06 });
    } else if (t < 57.8) {
      z.root.position.set(1.5, 0, -0.7);
      z.root.rotation.y = 2.7;
      cupZ.visible = false;
      const up = t >= 52.5 && t < 56.5 ? 1 : 0;
      pose(z, { neck: [0, 0.08, 0], armL: [-0.4 - up * 1.4, 0, -0.15 - up * 0.2], armR: [-0.25, 0, 0.1], lift: Math.sin(t * 1.6) * 0.05 });
    } else {
      z.root.position.set(1.65, 0, -0.85);
      z.root.rotation.y = 2.7;
      cupZ.visible = false;
      pose(z, { neck: [0.02, 0.05, 0], armL: [-0.2, 0, -0.1], armR: [-0.2, 0, 0.1], lift: Math.sin(t * 1.4) * 0.05 });
    }
  },
  leave({ context: ctx }) {
    const irons = (this as unknown as { irons: THREE.Mesh[] }).irons;
    for (const m of irons) ctx.env.parlour.group.remove(m);
    ctx.scene.remove(ctx.env.parlour.group, ctx.zhang.root, ctx.collector.root);
    ctx.scene.fog = null;
  },
};

/* ============================ S3 · the machine shop ============================ */

const shopShot: Shot<Ctx> = {
  id: "s3-shop",
  start: SHOT_TIMES.shop.start,
  end: SHOT_TIMES.shop.end,
  enter({ context: ctx }) {
    ctx.scene.background = new THREE.Color(0x101214);
    ctx.scene.fog = new THREE.Fog(0x101214, 12, 32);
    ctx.scene.add(ctx.env.shop.group);
    resetProps(ctx);
    ctx.scene.add(ctx.zhang.root);
    ctx.zhang.root.position.set(0.9, 0, 0.9);
    ctx.zhang.root.rotation.y = Math.PI;
    ctx.env.shop.keyLight.intensity = 30;
  },
  update({ context: ctx, time: t }) {
    const shop = ctx.env.shop;
    shop.spindle.rotation.z = t * 18;
    shop.chuckStone.rotation.z = t * 18;
    shop.sparks.points.visible = t < 90;
    shop.sparks.update(t);
    (shop.screen.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.6 + Math.sin(t * 7) * 0.3;

    const n = Math.min(36, Math.floor((t - 62) / 0.75));
    shop.trayCylinders.forEach((c, i) => { c.visible = i < n; });
    shop.debris.visible = t < 92;

    if (t < 70) setCam(ctx, -5, 2.6, 5, 0.5, 1.2, -1, 40);
    else if (t < 84) setCam(ctx, 0.2, 1.95, 2.7, -0.35, 1.55, 0.5, 30);
    else if (t < 90) setCam(ctx, 3.6, 1.85, 2.3, 3.6, 1.0, 0.55, 28);
    else setCam(ctx, -4, 2.4, 6.5, 0.6, 1.4, 0.5, 40);

    const z = ctx.zhang;
    if (t < 90) {
      z.root.position.set(0.9, 0, 0.9);
      z.root.rotation.y = Math.PI;
      pose(z, {
        neck: [0.22, Math.sin(t * 0.4) * 0.05, 0],
        armR: [-0.8 + Math.sin(t * 1.3) * 0.06, 0, 0.12],
        armL: [-0.4, 0, -0.2],
        lift: Math.sin(t * 1.6) * 0.04,
      });
    } else if (t < 92.5) {
      // unscrewing the special tool
      pose(z, { neck: [0.15, 0, 0], armR: [-2.0 + Math.sin(t * 6) * 0.1, 0, 0.2], armL: [-0.5, 0, -0.3] });
    } else {
      const wk = clamp01((t - 92.5) / 3.5);
      z.root.position.set(0.9, 0, lerp(0.9, 4.5, wk));
      z.root.rotation.y = 0;
      pose(z, walk(t, 1.25));
    }
    shop.keyLight.intensity = lerp(30, 3, smoothstep(segmentProgress(t, 94.6, 96)));
  },
  leave({ context: ctx }) {
    ctx.scene.remove(ctx.env.shop.group, ctx.zhang.root);
    ctx.scene.fog = null;
  },
};

/* ============================ S4 · the basement ============================ */

const basementShot: Shot<Ctx> = {
  id: "s4-basement",
  start: SHOT_TIMES.basement.start,
  end: SHOT_TIMES.basement.end,
  enter({ context: ctx }) {
    ctx.scene.background = new THREE.Color(0x0c0a08);
    ctx.scene.fog = new THREE.Fog(0x0c0a08, 8, 26);
    ctx.scene.add(ctx.env.basement.group);
    resetProps(ctx);
    ctx.scene.add(ctx.zhang.root);
    ctx.zhang.root.position.set(0.4, 0, -1.9);
    ctx.zhang.root.rotation.y = 0;
    for (const h of ctx.env.basement.holes) h.visible = false;
    const cloth = ctx.env.basement.bundle.children[1]!;
    cloth.visible = true;
    ctx.props.fragments.visible = false;
    ctx.props.knife.visible = false;
  },
  update({ context: ctx, time: t }) {
    const b = ctx.env.basement;
    const z = ctx.zhang;
    const p = ctx.props;

    // assembly progress: cartridges become meteorite rounds
    const nAsm = Math.min(36, Math.floor((t - 96) / 0.58));
    b.bullets.forEach((m, i) => { m.visible = i < nAsm; });
    b.cartridges.forEach((m, i) => { m.visible = i >= nAsm; });

    // bullet holes appear with each test shot (plus one through-and-through)
    b.holes.forEach((h, i) => {
      const idx = Math.min(i, 3);
      h.visible = t > TEST_FIRE[idx]! + (i === 4 ? 0.6 : 0);
    });
    // cloth unwrapped at 126 to reveal the beef underneath
    (b.bundle.children[1] as THREE.Object3D).visible = t < 126;

    // muzzle flash + light kick on every test shot
    const fl = flashOn(t, TEST_FIRE);
    p.flashCiv.visible = fl > 0;
    p.flashCivLight.intensity = fl * 60;
    const shake = TEST_FIRE.reduce((acc, f) => acc + (t > f && t < f + 0.4 ? 0.5 : 0), 0);
    b.bulb.intensity = 7 * (1 + Math.sin(t * 11) * 0.04 - shake * 0.45);
    (b.bulbMesh.material as THREE.MeshStandardMaterial).emissiveIntensity = 3 * (1 - shake * 0.4);

    // powder smoke hangs in the little room
    const smokeOp = t < 118.2 ? 0 : Math.min(0.5, (t - 118.2) * 0.3) * (t > 126 ? Math.max(0, 1 - (t - 126) * 0.2) : 1);
    (b.smoke.points.material as THREE.PointsMaterial).opacity = smokeOp;
    b.smoke.update(t * 0.6);

    /* ---- camera setups ---- */
    if (t < 110) setCam(ctx, -2.5, 1.9, 2.6, 0.4, 1.0, -0.7, 36);
    else if (t < 117.5) setCam(ctx, 0.5, 1.62, -1.35, 0.55, 0.95, -0.7, 26);
    else if (t < 123.5) setCam(ctx, -0.4, 1.55, -0.9, -3.2, 1.4, -2.8, 30);
    else if (t < 128.5) setCam(ctx, -2.1, 1.5, -1.5, -3.2, 1.3, -2.8, 24);
    else setCam(ctx, -2.55, 1.42, -2.15, -2.95, 1.22, -2.75, 20);

    /* ---- Zhang Beihai ---- */
    if (t < 117.5) {
      z.root.position.set(0.4, 0, -1.9);
      z.root.rotation.y = 0;
      p.pliers.visible = true;
      p.pistolCiv.visible = false;
      const cyc = (t - 96) * 3.2;
      pose(z, {
        neck: [0.28, Math.sin(cyc * 0.5) * 0.08, 0],
        armR: [-0.85 + Math.sin(cyc) * 0.28, Math.sin(cyc * 0.5) * 0.35, 0.1],
        armL: [-0.6 + Math.cos(cyc) * 0.1, 0, -0.15],
        lift: 0,
      });
    } else if (t < 123.5) {
      z.root.position.set(1.6, 0, -1.2);
      z.root.rotation.y = Math.atan2(-3.2 - 1.6, -2.8 + 1.2);
      p.pliers.visible = false;
      p.pistolCiv.visible = true;
      const r = recoil(t);
      pose(z, { armR: [-1.55 - r, 0.1, 0.05], armL: [-0.35, 0, -0.2], neck: [0, -0.1, 0] });
    } else if (t < 128.5) {
      const wk = clamp01((t - 123.5) / 1.6);
      z.root.position.set(lerp(1.6, -2.3, wk), 0, lerp(-1.2, -1.9, wk));
      z.root.rotation.y = lerp(z.root.rotation.y, -2.36, 0.2);
      p.pistolCiv.visible = false;
      p.knife.visible = t >= 126;
      pose(z, wk < 1 ? walk(t, 1.2) : { neck: [0.2, 0, 0], armL: [-1.15, 0.2, -0.2], armR: [-0.5, 0, 0.15] });
    } else {
      z.root.position.set(-2.3, 0, -1.9);
      z.root.rotation.y = -2.36;
      p.fragments.visible = true;
      p.knife.visible = true;
      pose(z, { neck: [0.3, 0, 0], armR: [-1.25, 0, 0.35], armL: [-1.0, 0.25, -0.25] });
    }
  },
  leave({ context: ctx }) {
    ctx.scene.remove(ctx.env.basement.group, ctx.zhang.root);
    ctx.scene.fog = null;
  },
};

/* ============================== S5 · orbit ============================== */

function spaceEnter(ctx: Ctx): void {
  ctx.scene.background = new THREE.Color(0x02030a);
  ctx.scene.fog = null;
  ctx.scene.add(ctx.env.space.group);
  resetSpaceProps(ctx);
  ctx.scene.add(ctx.zhangSuit.root);
}

const orbitShot: Shot<Ctx> = {
  id: "s5-orbit",
  start: SHOT_TIMES.orbit.start,
  end: SHOT_TIMES.orbit.end,
  enter({ context: ctx }) {
    spaceEnter(ctx);
    ctx.zhangSuit.root.position.set(0, -0.9, 0);
    ctx.zhangSuit.root.rotation.set(0, Math.PI, 0);
  },
  update({ context: ctx, time: t }) {
    updateSpace(ctx.env.space, t);
    pose(ctx.zhangSuit, float(t));
    if (t < 148) {
      const k = smoothstep(segmentProgress(t, 132, 148));
      setCam(ctx, lerp(9, 5, k), lerp(2.0, 1.2, k), lerp(11, 7.5, k), 0, 0.6, 0, 46);
    } else {
      const k = smoothstep(segmentProgress(t, 148, 162));
      setCam(ctx, lerp(1.2, 0.8, k), lerp(1.1, 1.0, k), lerp(4.2, 3.4, k), 8, 5, -300, 40);
    }
  },
  leave({ context: ctx }) {
    ctx.scene.remove(ctx.env.space.group, ctx.zhangSuit.root);
  },
};

/* ============================== S6 · the photo session ============================== */

const photoShot: Shot<Ctx> = {
  id: "s6-photo",
  start: SHOT_TIMES.photo.start,
  end: SHOT_TIMES.photo.end,
  enter({ context: ctx }) {
    spaceEnter(ctx);
    ctx.zhangSuit.root.visible = false;   // his POV
  },
  update({ context: ctx, time: t }) {
    updateSpace(ctx.env.space, t);
    ctx.overlay.scope.style.opacity = String(smoothstep(segmentProgress(t, 167, 168.5)));
    const wob = Math.sin(t * 1.1) * 0.25 + Math.sin(t * 2.7) * 0.08;
    const zoom = t < 168 ? 14 : lerp(14, 6, smoothstep(segmentProgress(t, 168, 190)));
    setCam(ctx, 0, 0.78, 0.8, PHOTO_CENTER.x + wob, 0.5 + Math.cos(t * 0.9) * 0.2, -130, zoom);
  },
  leave({ context: ctx }) {
    ctx.scene.remove(ctx.env.space.group, ctx.zhangSuit.root);
    ctx.zhangSuit.root.visible = true;
    ctx.overlay.scope.style.opacity = "0";
  },
};

/* ============================== S7 · preparation ============================== */

const prepShot: Shot<Ctx> = {
  id: "s7-prep",
  start: SHOT_TIMES.prep.start,
  end: SHOT_TIMES.prep.end,
  enter({ context: ctx }) {
    spaceEnter(ctx);
    ctx.zhangSuit.root.position.set(0, -0.9, 0);
    ctx.zhangSuit.root.rotation.set(0, Math.PI - 0.55, 0);
    ctx.scene.add(ctx.props.scopeFree);
    (this as unknown as { glove: boolean }).glove = true;
  },
  update({ context: ctx, time: t }) {
    updateSpace(ctx.env.space, t);
    const z = ctx.zhangSuit;
    const p = ctx.props;
    const self = this as unknown as { glove: boolean };

    // the right glove comes off at ~201.5
    const gloveOff = t >= 201.5;
    if (gloveOff === self.glove) {
      z.setClothes(gloveOff ? suitClothesGloveOff : suitClothes);
      self.glove = !gloveOff;
    }

    // props
    p.scopeHand.visible = t < 200.5;
    p.scopeFree.visible = t >= 200.5 && t < 209.5;
    p.scopeFree.position.set(0.45, 0.95 + Math.sin((t - 200.5) * 0.8) * 0.03, -0.4);
    p.scopeFree.rotation.y = t * 0.15;
    p.scopeFree.rotation.z = 0.1;
    p.clips.forEach((c) => { c.visible = t < 206; });
    p.pistolSuit.visible = t >= 206 && t < 209.5;
    p.pistolScoped.visible = t >= 209.5;

    // performance phases
    let arms: Pose;
    if (t < 200.5) {
      arms = { armL: [-2.3, 0.2, -0.25], armR: [-0.4, 0, 0.2], neck: [0, 0.12, 0] };
    } else if (t < 206) {
      arms = { armR: [-0.2, 0, 0.5], armL: [-0.5, 0, -0.3], neck: [0.1, 0.3, 0] };
    } else if (t < 209.5) {
      arms = { armR: [-0.95, 0.3, 0.1], armL: [-0.6, 0, -0.3], neck: [0.15, 0.1, 0] };
    } else if (t < 224) {
      // bare right hand turned into the weakening sunlight
      const meet = smoothstep(segmentProgress(t, 209.5, 211)) * (1 - smoothstep(segmentProgress(t, 214, 216)));
      arms = {
        armR: [lerp(-1.1, -0.55, smoothstep(segmentProgress(t, 212, 216))), 0, lerp(0.1, 0.75, smoothstep(segmentProgress(t, 212, 216)))],
        armL: [-0.6 - meet * 0.6, meet * 0.3, -0.3 - meet * 0.15],
        neck: [0.05, 0.25, 0],
      };
    } else {
      const k = smoothstep(segmentProgress(t, 224, 228));
      arms = { armR: [lerp(-0.55, -1.5, k), lerp(0, 0.05, k), lerp(0.75, 0.05, k)], armL: [-0.5, 0, -0.3], neck: [0, lerp(0.25, 0.05, k), 0] };
    }
    pose(z, {
      hips: [-0.1 + Math.sin(t * 0.5) * 0.03, 0, 0.03],
      legR: [-0.4, 0, 0.1], legL: [-0.25, 0, -0.12],
      lift: Math.sin(t * 0.5) * 0.3,
      ...arms,
    });

    const k = smoothstep(segmentProgress(t, 198, 230));
    setCam(ctx, lerp(2.6, 1.5, k), lerp(0.9, 0.85, k), lerp(1.8, 0.7, k), -0.2, 0.7, -0.5, 30);
  },
  leave({ context: ctx }) {
    ctx.scene.remove(ctx.env.space.group, ctx.zhangSuit.root, ctx.props.scopeFree);
    ctx.zhangSuit.setClothes(suitClothes);
  },
};

/* ============================== S8 · thirty rounds ============================== */

const TARGET_LOOK = [
  V3(PHOTO_CENTER.x - 4.5, 0.9, -132),
  V3(PHOTO_CENTER.x - 1.5, 0.9, -132),
  V3(PHOTO_CENTER.x + 1.5, 0.9, -132),
];

const shotsShot: Shot<Ctx> = {
  id: "s8-shots",
  start: SHOT_TIMES.shots.start,
  end: SHOT_TIMES.shots.end,
  enter({ context: ctx }) {
    spaceEnter(ctx);
    ctx.zhangSuit.root.position.set(0, -0.9, 0);
    ctx.zhangSuit.root.rotation.set(0, Math.PI, 0);
    ctx.zhangSuit.setClothes(suitClothesGloveOff);
    ctx.props.pistolScoped.visible = true;
  },
  update({ context: ctx, time: t }) {
    updateSpace(ctx.env.space, t);
    const z = ctx.zhangSuit;
    const p = ctx.props;

    const r = recoil(t);
    pose(z, {
      hips: [-0.1, 0, 0.02],
      armR: [-1.5 - r, 0.05, 0.05],
      armL: [-0.5, 0, -0.3],
      legR: [-0.4, 0, 0.1], legL: [-0.25, 0, -0.12],
      neck: [0, 0.05, 0],
      lift: Math.sin(t * 0.5) * 0.3,
    });

    const fl = flashOn(t, FIRE_TIMES);
    p.flash.visible = fl > 0;
    p.flashLight.intensity = fl * 24;
    p.flash.scale.setScalar(0.6 + fl * 0.9);

    // scope POV strings vs. side-view reloads
    const scopeA = t < 236.95, scopeC = t >= 238.3 && t < 243.25, scopeE = t >= 244.8 && t < 249.75;
    const scoped = scopeA || scopeC || scopeE;
    ctx.overlay.scope.style.opacity = String(scoped ? 1 : 0);
    z.root.visible = !scoped;

    if (scopeA) {
      setCam(ctx, 0, 0.78, 0.8, TARGET_LOOK[0]!.x, TARGET_LOOK[0]!.y, TARGET_LOOK[0]!.z, 6);
    } else if (t < 238.3) {
      setCam(ctx, 2.8, 1.0, 1.6, -0.3, 0.6, -0.5, 28);
    } else if (scopeC) {
      setCam(ctx, 0, 0.78, 0.8, TARGET_LOOK[1]!.x, TARGET_LOOK[1]!.y, TARGET_LOOK[1]!.z, 6);
    } else if (t < 244.8) {
      setCam(ctx, 2.4, 0.8, 2.2, -0.3, 0.6, -0.5, 28);
    } else if (scopeE) {
      setCam(ctx, 0, 0.78, 0.8, TARGET_LOOK[2]!.x, TARGET_LOOK[2]!.y, TARGET_LOOK[2]!.z, 6);
    } else if (t < 262) {
      // empty gun, slow push on the calm face behind the visor
      const k = smoothstep(segmentProgress(t, 249.75, 262));
      setCam(ctx, lerp(2.2, 1.3, k), lerp(1.0, 0.85, k), lerp(1.4, 0.7, k), 0, 0.75, 0, 30);
    } else if (t < 268) {
      // the firefly view: one tiny flickering figure against the abyss
      setCam(ctx, 34, 12, 55, 0, 0, -40, 36);
    } else {
      const k = smoothstep(segmentProgress(t, 268, 276));
      setCam(ctx, lerp(0.9, 0.7, k), lerp(0.8, 0.78, k), lerp(0.5, 0.35, k), 0, 0.72, -0.1, 24);
    }
  },
  leave({ context: ctx }) {
    ctx.scene.remove(ctx.env.space.group, ctx.zhangSuit.root);
    ctx.overlay.scope.style.opacity = "0";
    ctx.zhangSuit.root.visible = true;
    ctx.props.flash.visible = false;
    ctx.props.flashLight.intensity = 0;
  },
};

/* ============================== S9 · impacts and retreat ============================== */

const impactShot: Shot<Ctx> = {
  id: "s9-impact",
  start: SHOT_TIMES.impact.start,
  end: SHOT_TIMES.impact.end,
  enter({ context: ctx }) {
    spaceEnter(ctx);
    ctx.zhangSuit.root.position.set(0, -0.9, 0);
    ctx.zhangSuit.root.rotation.set(0, Math.PI, 0);
    ctx.zhangSuit.setClothes(suitClothesGloveOff);
    ctx.props.pistolScoped.visible = true;
  },
  update({ context: ctx, time: t }) {
    updateSpace(ctx.env.space, t);
    const z = ctx.zhangSuit;

    const lower = smoothstep(segmentProgress(t, 306, 310));
    pose(z, {
      hips: [-0.1, 0, 0.02],
      armR: [lerp(-1.5, -0.4, lower), 0.05, lerp(0.05, 0.15, lower)],
      armL: [-0.5, 0, -0.3],
      legR: [-0.4, 0, 0.1], legL: [-0.25, 0, -0.12],
      lift: Math.sin(t * 0.5) * 0.3,
    });

    if (t < 289.5) {
      z.root.visible = false;
      ctx.overlay.scope.style.opacity = "1";
      setCam(ctx, 0, 0.78, 0.8, PHOTO_CENTER.x, 0.6, -133, 7);
    } else if (t < 294) {
      z.root.visible = false;
      setCam(ctx, 0, 0.78, 0.8, -6.6, 1.6, -132, 4.5);
    } else if (t < 301) {
      z.root.visible = false;
      setCam(ctx, 0, 0.78, 0.8, PHOTO_CENTER.x + 1, 0.4, -134, 9);
    } else {
      // wide: the silent scramble back to the airlock, him watching
      z.root.visible = true;
      ctx.overlay.scope.style.opacity = String(1 - smoothstep(segmentProgress(t, 305, 307)));
      setCam(ctx, 6, 2.5, 8, PHOTO_CENTER.x, 0, -133, 32);
    }
  },
  leave({ context: ctx }) {
    ctx.scene.remove(ctx.env.space.group, ctx.zhangSuit.root);
    ctx.overlay.scope.style.opacity = "0";
    ctx.zhangSuit.root.visible = true;
  },
};

/* ============================== S10 · coda ============================== */

const codaShot: Shot<Ctx> = {
  id: "s10-coda",
  start: SHOT_TIMES.coda.start,
  end: SHOT_TIMES.coda.end,
  enter({ context: ctx }) {
    spaceEnter(ctx);
    ctx.zhangSuit.setClothes(suitClothesGloveOff);
    ctx.props.pistolScoped.visible = false;
  },
  update({ context: ctx, time: t }) {
    updateSpace(ctx.env.space, t);
    const z = ctx.zhangSuit;
    const burn = smoothstep(segmentProgress(t, 322, 326)) * (1 - smoothstep(segmentProgress(t, 340, 343)));
    ctx.props.nozzle.visible = burn > 0.02;
    (ctx.props.nozzle.material as THREE.MeshStandardMaterial).emissiveIntensity = 4 * burn;

    // he lights the thruster and slides away toward Base One
    const kFly = easeInOutCubic(segmentProgress(t, 322, 340));
    z.root.position.set(lerp(0, 10, kFly), lerp(-0.9, 3.5, kFly), lerp(0, -55, kFly));
    z.root.rotation.set(lerp(0, -0.35, kFly), Math.PI, 0);
    pose(z, {
      hips: [lerp(-0.15, -0.3, kFly), Math.sin(t * 0.3) * 0.04, 0.02],
      armR: [-0.3, 0, 0.15], armL: [-0.3, 0, -0.15],
      legR: [-0.12, 0, 0.05], legL: [-0.08, 0, -0.05],
      neck: [0.1, 0, 0],
      lift: Math.sin(t * 0.45) * 0.25 * (1 - kFly),
    });

    const kCam = easeInOutCubic(segmentProgress(t, 318, 344));
    const zx = z.root.position.x, zy = z.root.position.y, zz = z.root.position.z;
    setCam(ctx,
      lerp(0.8, 16, kCam), lerp(2.2, 7, kCam), lerp(6.5, 38, kCam),
      lerp(0, zx, 0.7), lerp(0.5, zy, 0.7), lerp(0, zz, 0.7), 42);
  },
  leave({ context: ctx }) {
    ctx.scene.remove(ctx.env.space.group, ctx.zhangSuit.root);
  },
};

export const shots: Shot<Ctx>[] = [
  opening, collectorShot, shopShot, basementShot,
  orbitShot, photoShot, prepShot, shotsShot, impactShot, codaShot,
];
