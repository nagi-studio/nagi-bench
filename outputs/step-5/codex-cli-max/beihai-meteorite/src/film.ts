import * as THREE from "three";
import {
  clamp01,
  easeInOutCubic,
  fadeEnvelope,
  lerp,
  segmentProgress,
  smoothstep,
  type Shot,
} from "@agentbench/cinematic-player";
import { applyPose, float, idle, lerpPose, walk, type Pose } from "@agentbench/voxel-kit";
import {
  COLORS,
  box,
  createBasement,
  createMacro,
  createMuseum,
  createSpace,
  createWorkshop,
  makeRock,
  material,
  suitPerformance,
  type BasementWorld,
  type MacroWorld,
  type MuseumWorld,
  type SpaceWorld,
  type WorkshopWorld,
} from "./art";

type RootName = "macro" | "micro" | "museum" | "workshop" | "basement" | "space";

export interface FilmContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  roots: Record<RootName, THREE.Group>;
  macro: MacroWorld;
  micro: MacroWorld;
  museum: MuseumWorld;
  workshop: WorkshopWorld;
  basement: BasementWorld;
  space: SpaceWorld;
  titleCard: HTMLElement;
  chapterCard: HTMLElement;
  scope: HTMLElement;
  screenFlash: HTMLElement;
  fade: HTMLElement;
  dealRocks: THREE.Mesh[];
  phone: THREE.Mesh;
  bagHoles: THREE.Mesh[];
  smoke: THREE.Group;
  assemblyRods: THREE.Mesh[];
  tracers: THREE.Mesh[];
  baseModule: THREE.Group;
  airlockDoor: THREE.Object3D | undefined;
  epilogueStars: THREE.Points;
  epilogueEarth: THREE.Mesh;
  epilogueFragments: THREE.Mesh[];
}

const vector = (values: [number, number, number]) => new THREE.Vector3(...values);

function setTitle(
  ctx: FilmContext,
  opacity: number,
  kicker: string,
  title: string,
  subtitle: string,
) {
  const card = ctx.titleCard;
  card.style.opacity = String(clamp01(opacity));
  card.querySelector(".title-kicker")!.textContent = kicker;
  card.querySelector("h1")!.textContent = title;
  card.querySelector("p")!.textContent = subtitle;
}

function setChapter(
  ctx: FilmContext,
  opacity: number,
  index: string,
  title: string,
  subtitle: string,
) {
  const card = ctx.chapterCard;
  card.style.opacity = String(clamp01(opacity));
  card.querySelector("span")!.textContent = index;
  card.querySelector("h2")!.textContent = title;
  card.querySelector("p")!.textContent = subtitle;
}

function resetOverlays(ctx: FilmContext) {
  setTitle(ctx, 0, "", "", "");
  setChapter(ctx, 0, "", "", "");
  ctx.scope.style.opacity = "0";
  ctx.screenFlash.style.opacity = "0";
  ctx.fade.style.opacity = "0";
}

function show(ctx: FilmContext, name: RootName) {
  for (const [key, root] of Object.entries(ctx.roots)) root.visible = key === name;
  ctx.scene.background = new THREE.Color(name === "space" ? 0x02050a : name === "macro" || name === "micro" ? 0x030507 : 0x0b0c0c);
  ctx.scene.fog = name === "space" || name === "macro" || name === "micro"
    ? null
    : new THREE.FogExp2(name === "museum" ? 0x17130f : 0x111516, name === "museum" ? 0.026 : 0.034);
  ctx.epilogueStars.visible = name === "macro";
  ctx.epilogueEarth.visible = name === "macro";
  for (const fragment of ctx.epilogueFragments) fragment.visible = name === "macro";
  resetOverlays(ctx);
}

function applyCamera(
  ctx: FilmContext,
  position: THREE.Vector3,
  target: THREE.Vector3,
  fov = 42,
  shake = 0,
  time = 0,
) {
  ctx.camera.position.copy(position);
  if (shake > 0) {
    ctx.camera.position.x += Math.sin(time * 83.1) * shake;
    ctx.camera.position.y += Math.sin(time * 117.7 + 1.3) * shake * 0.7;
    ctx.camera.position.z += Math.cos(time * 91.3) * shake * 0.45;
  }
  ctx.camera.fov = fov;
  ctx.camera.updateProjectionMatrix();
  ctx.camera.lookAt(target);
}

function cameraPath(
  ctx: FilmContext,
  from: [number, number, number],
  to: [number, number, number],
  targetFrom: [number, number, number],
  targetTo: [number, number, number],
  progress: number,
  fov = 42,
  shake = 0,
  time = 0,
) {
  const amount = easeInOutCubic(progress);
  applyCamera(
    ctx,
    vector(from).lerp(vector(to), amount),
    vector(targetFrom).lerp(vector(targetTo), amount),
    fov,
    shake,
    time,
  );
}

function collectorPose(time: number, gesture = 0.3): Pose {
  const speaking = Math.max(0, Math.sin(time * 2.25)) * gesture;
  return lerpPose(idle(time), {
    hips: [0, -0.05, 0.015],
    neck: [0.02, -0.16 + Math.sin(time * 0.42) * 0.08, -0.02],
    armR: [-0.55 - speaking * 0.65, -0.1, -0.18],
    armL: [-0.22 - Math.max(0, Math.sin(time * 1.4)) * 0.18, 0.08, 0.12],
    legR: [0.03, 0, 0],
    legL: [-0.03, 0, 0],
    lift: Math.sin(time * 1.6) * 0.06,
  }, 0.72);
}

function zhangCivilPose(time: number, gesture = 0.2): Pose {
  return lerpPose(idle(time), {
    hips: [0.02, 0.04, 0],
    neck: [0.03, 0.12 + Math.sin(time * 0.3) * 0.05, 0],
    armR: [-0.12 - gesture, 0.03, 0.08],
    armL: [-0.18 - gesture * 0.5, -0.04, -0.1],
    legR: [0.02, 0, 0.02],
    legL: [-0.02, 0, -0.02],
    lift: Math.sin(time * 1.5) * 0.05,
  }, 0.62);
}

function volleyPulse(time: number, start: number) {
  let value = 0;
  for (let index = 0; index < 10; index += 1) {
    const phase = time - (start + index * 0.22);
    if (phase >= 0 && phase < 0.085) value = Math.max(value, 1 - phase / 0.085);
  }
  return value;
}

function resetSpace(ctx: FilmContext, time: number) {
  const { space } = ctx;
  space.zhang.root.position.set(0, 12.2, 95);
  space.zhang.root.rotation.set(0, Math.PI, 0);
  applyPose(space.zhang, suitPerformance(time, "zhang"));
  for (const part of Object.values(space.zhang.clothing)) part.visible = true;
  space.pistol.pistol.visible = false;
  if (space.pistol.scope) space.pistol.scope.visible = false;
  (space.pistol.flash.material as THREE.MeshBasicMaterial).opacity = 0;
  space.zhangPlume.visible = false;
  space.targets.forEach((target, index) => {
    target.root.position.copy(target.root.userData.basePosition as THREE.Vector3);
    target.root.rotation.set(0, 0, 0);
    if (target.root.userData.cracked) {
      target.setClothes(space.targetNormal[index]);
      target.root.userData.cracked = false;
    }
    applyPose(target, suitPerformance(time + index * 0.37, "officer"));
    space.plumes[index].visible = false;
  });
  for (const cloud of space.impactClouds) cloud.visible = false;
  for (const crystals of space.iceCrystals) crystals.visible = false;
  for (const tracer of ctx.tracers) tracer.visible = false;
  if (ctx.airlockDoor) ctx.airlockDoor.position.x = 0;
}

function resetMuseum(ctx: FilmContext, time: number) {
  ctx.museum.zhang.root.position.set(2.4, 0, 1.0);
  ctx.museum.zhang.root.rotation.set(0, Math.PI, 0);
  ctx.museum.collector.root.position.set(1.1, 0, -2.8);
  ctx.museum.collector.root.rotation.set(0, 0, 0);
  applyPose(ctx.museum.collector, collectorPose(time));
  applyPose(ctx.museum.zhang, zhangCivilPose(time));
  ctx.phone.visible = false;
  for (const rock of ctx.dealRocks) rock.visible = false;
}

function makeMicroDetails(root: THREE.Group) {
  const positions: Array<[number, number, number]> = [
    [-1.4, 0.8, 2.9], [-0.7, 1.4, 3.0], [0.2, 1.0, 3.05], [1.2, 0.5, 2.95],
    [-1.0, -0.5, 3.0], [0.1, -0.9, 3.05], [1.3, -0.7, 2.9], [0.7, 0.1, 3.08],
  ];
  positions.forEach((position, index) => {
    const size = 0.18 + (index % 3) * 0.07;
    box(root, [size, size, 0.08], position, 0x241f1c, { roughness: 1 });
    box(root, [size * 0.7, 0.035, 0.09], [position[0], position[1] + size * 0.42, position[2] + 0.01], 0x9b7b5d);
  });
}

function makeEpilogueExtras(ctx: FilmContext) {
  ctx.epilogueStars = new THREE.Points(ctx.space.stars.geometry, ctx.space.stars.material);
  ctx.macro.root.add(ctx.epilogueStars);
  ctx.epilogueEarth = new THREE.Mesh(ctx.space.earth.geometry, ctx.space.earth.material);
  ctx.epilogueEarth.position.set(10, -8, -32);
  ctx.epilogueEarth.scale.setScalar(0.38);
  ctx.epilogueEarth.rotation.set(0.3, -0.8, -0.15);
  ctx.macro.root.add(ctx.epilogueEarth);
  ctx.epilogueFragments = [];
  for (let index = 0; index < 36; index += 1) {
    const fragment = makeRock(0.035 + (index % 4) * 0.008, index + 180, 0x8a806c);
    const angle = (index / 36) * Math.PI * 2;
    const radius = 2.2 + (index % 5) * 0.22;
    fragment.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.62, -1.5 - (index % 3) * 0.4);
    ctx.macro.root.add(fragment);
    ctx.epilogueFragments.push(fragment);
  }
}

function makeTracers(ctx: FilmContext) {
  ctx.tracers = [];
  const starts = [229.0, 241.0, 253.0];
  const targets = [3, 4, 2];
  for (let volley = 0; volley < 3; volley += 1) {
    for (let index = 0; index < 10; index += 1) {
      const tracer = new THREE.Mesh(
        new THREE.BoxGeometry(0.045, 0.045, 1.3),
        new THREE.MeshBasicMaterial({ color: 0xffd08a, transparent: true, opacity: 0.88 }),
      );
      tracer.userData.start = starts[volley] + index * 0.22;
      tracer.userData.target = targets[volley];
      tracer.userData.spread = new THREE.Vector3(
        ((index % 3) - 1) * 0.28,
        (Math.floor(index / 3) - 1.5) * 0.22,
        0,
      );
      tracer.visible = false;
      ctx.space.root.add(tracer);
      ctx.tracers.push(tracer);
    }
  }
}

function makeBaseModule(ctx: FilmContext) {
  const module = new THREE.Group();
  module.position.set(-9, 0, 4);
  box(module, [7, 3.6, 5], [0, 1.4, 0], 0x4c5a5b, { metalness: 0.4 });
  box(module, [5.4, 2.8, 0.18], [0, 1.4, 2.55], 0x27383d, { metalness: 0.4 });
  box(module, [0.12, 2.5, 0.2], [0, 1.4, 2.68], 0x78b9a3, {
    emissive: 0x4f9d84,
    emissiveIntensity: 1.2,
  });
  box(module, [1.0, 0.12, 0.7], [1.8, 1.0, 2.8], 0x687674, { metalness: 0.5 });
  ctx.space.root.add(module);
  ctx.baseModule = module;
}

export function createFilmContext(documentRef: Document): FilmContext {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.05, 1400);
  const macro = createMacro();
  const micro = createMacro({ seed: 137, tint: 0x705345, size: 7.2, ring: false });
  const museum = createMuseum();
  const workshop = createWorkshop();
  const basement = createBasement();
  const space = createSpace();
  makeMicroDetails(micro.root);
  scene.add(macro.root, micro.root, museum.root, workshop.root, basement.root, space.root);

  const dealRocks = [0, 1, 2].map((index) => {
    const rock = makeRock(0.38 + index * 0.045, 210 + index, 0x49463e);
    rock.position.set(-0.2 + index * 0.7, 1.28, -1.95);
    rock.rotation.set(index * 0.4, index * 0.8, index * 0.2);
    rock.visible = false;
    museum.root.add(rock);
    return rock;
  });

  const phone = box(museum.zhang.anchors.handL, [2.2, 3.8, 0.45], [0, -1.2, 1.2], 0x172126, {
    metalness: 0.45,
    roughness: 0.35,
  });
  box(phone, [1.7, 2.9, 0.08], [0, 0, 0.27], 0x3e6872, {
    emissive: 0x214b55,
    emissiveIntensity: 0.65,
  });
  phone.visible = false;

  const bagHoles: THREE.Mesh[] = [];
  for (let index = 0; index < 4; index += 1) {
    const hole = box(basement.bag, [0.11, 0.11, 0.04], [-0.42 + index * 0.28, 0.12 - (index % 2) * 0.24, 0.28], 0x171916);
    hole.visible = false;
    bagHoles.push(hole);
  }
  const smoke = new THREE.Group();
  for (let index = 0; index < 14; index += 1) {
    const puff = new THREE.Mesh(
      new THREE.BoxGeometry(0.22 + (index % 4) * 0.08, 0.22 + (index % 3) * 0.07, 0.22),
      new THREE.MeshBasicMaterial({ color: 0xb9b5a4, transparent: true, opacity: 0.18, depthWrite: false }),
    );
    puff.userData.seed = index;
    smoke.add(puff);
  }
  smoke.position.set(-2.3, 2.0, -3.35);
  basement.root.add(smoke);

  const assemblyRods: THREE.Mesh[] = [];
  for (let index = 0; index < 12; index += 1) {
    const rod = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.07, 0.2),
      material(0x625d52, { metalness: 0.7, roughness: 0.4 }),
    );
    rod.position.set(0.6 + (index % 6) * 0.25, 1.24, 0.5 + Math.floor(index / 6) * 0.2);
    basement.root.add(rod);
    assemblyRods.push(rod);
  }

  const ctx: FilmContext = {
    scene,
    camera,
    roots: { macro: macro.root, micro: micro.root, museum: museum.root, workshop: workshop.root, basement: basement.root, space: space.root },
    macro,
    micro,
    museum,
    workshop,
    basement,
    space,
    titleCard: documentRef.querySelector("#title-card")!,
    chapterCard: documentRef.querySelector("#chapter-card")!,
    scope: documentRef.querySelector("#scope")!,
    screenFlash: documentRef.querySelector("#screen-flash")!,
    fade: documentRef.querySelector("#fade")!,
    dealRocks,
    phone,
    bagHoles,
    smoke,
    assemblyRods,
    tracers: [],
    baseModule: new THREE.Group(),
    airlockDoor: space.station.getObjectByName("airlock-door"),
    epilogueStars: new THREE.Points(),
    epilogueEarth: new THREE.Mesh(),
    epilogueFragments: [],
  };
  makeEpilogueExtras(ctx);
  makeTracers(ctx);
  makeBaseModule(ctx);
  return ctx;
}

export function buildShots(ctx: FilmContext): Shot<FilmContext>[] {
  const shots: Shot<FilmContext>[] = [];
  const add = (shot: Shot<FilmContext>) => shots.push(shot);

  add({
    id: "01-cold-open",
    start: 0,
    end: 7.5,
    enter: () => {
      show(ctx, "macro");
      ctx.epilogueStars.visible = false;
      ctx.epilogueEarth.visible = false;
      for (const fragment of ctx.epilogueFragments) fragment.visible = false;
    },
    update: ({ localTime, progress, time }) => {
      ctx.macro.ring.visible = true;
      ctx.macro.rock.rotation.y = -0.4 + localTime * 0.055;
      ctx.macro.ring.rotation.z = localTime * 0.018;
      ctx.macro.dust.rotation.y = localTime * 0.01;
      cameraPath(ctx, [0.7, 0.4, 9.5], [0.1, 0.1, 7.7], [0, 0, 0], [0, 0, 0], progress, 39);
      const opacity = fadeEnvelope(time, 0.35, 7.5, 1.2, 0.9);
      setTitle(ctx, opacity, "A PROCEDURAL VOXEL FILM", "石 心", "宇宙沉默，石头记得。");
    },
  });

  add({
    id: "02-museum-reveal",
    start: 7.5,
    end: 18,
    enter: () => { show(ctx, "museum"); resetMuseum(ctx, 7.5); },
    update: ({ localTime, progress, time }) => {
      resetMuseum(ctx, time);
      const travel = smoothstep(segmentProgress(localTime, 0, 5.5));
      ctx.museum.zhang.root.position.set(lerp(5.2, 2.4, travel), 0, lerp(3.8, 1.0, travel));
      applyPose(ctx.museum.zhang, travel < 0.98 ? walk(localTime, 1.25) : zhangCivilPose(time));
      applyPose(ctx.museum.collector, collectorPose(time, 0.45));
      ctx.museum.dust.rotation.y = localTime * 0.006;
      cameraPath(ctx, [8.4, 4.5, 9.2], [5.7, 3.5, 6.9], [0, 2.0, -2.0], [0.5, 1.9, -1.8], progress, 43);
    },
  });

  add({
    id: "03-the-stranger",
    start: 18,
    end: 31,
    enter: () => { show(ctx, "museum"); resetMuseum(ctx, 18); },
    update: ({ localTime, progress, time }) => {
      resetMuseum(ctx, time);
      applyPose(ctx.museum.collector, collectorPose(time, localTime < 8 ? 0.75 : 0.4));
      applyPose(ctx.museum.zhang, zhangCivilPose(time, 0.08));
      ctx.museum.tea.rotation.y = Math.sin(localTime * 0.4) * 0.008;
      cameraPath(ctx, [4.8, 2.8, 4.6], [3.8, 2.45, 3.4], [0.8, 1.75, -1.9], [0.9, 1.72, -1.8], progress, 38);
    },
  });

  add({
    id: "04-earth-is-a-meteorite",
    start: 31,
    end: 44,
    enter: () => { show(ctx, "museum"); resetMuseum(ctx, 31); },
    update: ({ localTime, progress, time }) => {
      resetMuseum(ctx, time);
      applyPose(ctx.museum.collector, collectorPose(time, localTime < 4 ? 0.55 : 0.85));
      applyPose(ctx.museum.zhang, zhangCivilPose(time, localTime > 5 ? 0.42 : 0.12));
      cameraPath(ctx, [1.2, 2.25, 4.1], [-0.2, 1.95, 3.0], [-0.7, 1.55, 0.4], [-0.4, 1.58, -0.2], progress, 40);
    },
  });

  add({
    id: "05-mars-under-glass",
    start: 44,
    end: 56,
    enter: () => show(ctx, "micro"),
    update: ({ localTime, progress }) => {
      ctx.micro.rock.rotation.y = -0.18 + localTime * 0.025;
      ctx.micro.rock.rotation.x = 0.08 + Math.sin(localTime * 0.2) * 0.02;
      ctx.micro.dust.rotation.z = localTime * 0.008;
      cameraPath(ctx, [0.2, 0.1, 9.6], [-0.3, -0.1, 7.4], [0, 0, 1.2], [0.2, 0.1, 1.5], progress, 34);
    },
  });

  add({
    id: "06-three-stones",
    start: 56,
    end: 69,
    enter: () => {
      show(ctx, "museum");
      resetMuseum(ctx, 56);
      for (const rock of ctx.dealRocks) rock.visible = true;
    },
    update: ({ localTime, progress, time }) => {
      resetMuseum(ctx, time);
      for (const rock of ctx.dealRocks) rock.visible = true;
      applyPose(ctx.museum.collector, collectorPose(time, 0.92));
      applyPose(ctx.museum.zhang, zhangCivilPose(time, 0.2));
      ctx.dealRocks.forEach((rock, index) => {
        rock.rotation.y = index * 0.8 + localTime * 0.08;
      });
      cameraPath(ctx, [4.0, 2.0, 2.4], [2.9, 1.75, 1.5], [0.4, 1.3, -1.9], [0.4, 1.35, -1.9], progress, 36);
    },
  });

  add({
    id: "07-respect",
    start: 69,
    end: 81,
    enter: () => {
      show(ctx, "museum");
      resetMuseum(ctx, 69);
      for (const rock of ctx.dealRocks) rock.visible = true;
      ctx.phone.visible = true;
    },
    update: ({ localTime, progress, time }) => {
      resetMuseum(ctx, time);
      for (const rock of ctx.dealRocks) rock.visible = true;
      ctx.phone.visible = true;
      applyPose(ctx.museum.zhang, zhangCivilPose(time, localTime < 5 ? 0.65 : 0.08));
      applyPose(ctx.museum.collector, collectorPose(time, 0.22));
      const close = smoothstep(segmentProgress(localTime, 5.5, 11.5));
      cameraPath(
        ctx,
        [4.5, 2.35, 3.1],
        [3.45, 2.12, 2.15],
        [1.6, 1.55, 0.1],
        [2.35, 1.62, 0.95],
        close,
        37,
      );
    },
  });

  add({
    id: "08-thirty-six",
    start: 81,
    end: 89,
    enter: () => show(ctx, "workshop"),
    update: ({ localTime, progress }) => {
      ctx.workshop.zhang.root.visible = false;
      ctx.workshop.rods.forEach((rod, index) => {
        rod.visible = index < Math.floor(progress * 36) + 1;
      });
      ctx.workshop.spindle.rotation.y = localTime * 0.4;
      cameraPath(ctx, [3.6, 5.8, 4.8], [3.6, 4.4, 3.3], [3.6, 1.2, 1.3], [3.6, 1.2, 1.3], progress, 39);
      const opacity = fadeEnvelope(81 + localTime, 81, 89, 0.7, 0.7);
      setChapter(ctx, opacity, "01 / 36", "三 十 六", "一次不能署名的加工");
    },
    leave: () => { ctx.workshop.zhang.root.visible = true; },
  });

  add({
    id: "09-cutting",
    start: 89,
    end: 104,
    enter: () => show(ctx, "workshop"),
    update: ({ localTime, progress, time }) => {
      ctx.workshop.zhang.root.visible = true;
      ctx.workshop.spindle.rotation.y = localTime * 18;
      ctx.workshop.stock.position.x = -1.2 - Math.sin(localTime * 1.8) * 0.08;
      ctx.workshop.chips.rotation.y = localTime * 0.18;
      ctx.workshop.chips.position.y = 1.4 + Math.sin(localTime * 2.2) * 0.08;
      ctx.workshop.rods.forEach((rod, index) => {
        rod.visible = index < Math.floor(progress * 36);
      });
      applyPose(ctx.workshop.zhang, lerpPose(zhangCivilPose(time), {
        armR: [-1.15, 0.1, 0.15],
        armL: [-0.92, -0.1, -0.2],
        neck: [0.18, 0.05, 0],
      }, 0.7));
      cameraPath(ctx, [-2.9, 2.9, 3.7], [-1.25, 2.45, 2.55], [0.1, 1.85, 0.25], [0.2, 1.82, 0.25], progress, 34);
    },
  });

  add({
    id: "10-assembly",
    start: 104,
    end: 117,
    enter: () => show(ctx, "basement"),
    update: ({ localTime, progress, time }) => {
      ctx.basement.pistol.pistol.visible = false;
      ctx.basement.bullets.forEach((bullet, index) => {
        bullet.rotation.y = Math.sin(localTime * 1.3 + index) * 0.08;
        bullet.position.y = 1.26 + Math.max(0, Math.sin(localTime * 2.2 - index * 0.4)) * 0.025;
      });
      ctx.assemblyRods.forEach((rod, index) => {
        rod.visible = index < Math.floor(progress * 12);
      });
      applyPose(ctx.basement.zhang, lerpPose(zhangCivilPose(time), {
        armR: [-1.2 + Math.sin(localTime * 3.0) * 0.16, 0.1, 0.12],
        armL: [-1.0 + Math.cos(localTime * 2.4) * 0.12, -0.1, -0.15],
        neck: [0.24, 0.03, 0],
      }, 0.78));
      cameraPath(ctx, [2.9, 2.55, 3.25], [1.55, 2.1, 2.1], [0.2, 1.25, 0.1], [-0.2, 1.28, -0.05], progress, 35);
    },
  });

  add({
    id: "11-the-test",
    start: 117,
    end: 130,
    enter: () => show(ctx, "basement"),
    update: ({ localTime, progress, time }) => {
      ctx.basement.pistol.pistol.visible = localTime >= 8.4;
      ctx.basement.beef.visible = true;
      ctx.basement.zhang.root.position.set(0.9, 0, 1.65);
      ctx.basement.zhang.root.rotation.y = Math.PI - 0.18;
      const aimAmount = smoothstep(segmentProgress(localTime, 6.5, 10.5));
      applyPose(ctx.basement.zhang, lerpPose(zhangCivilPose(time), {
        hips: [0, -0.08, 0],
        neck: [0.08, -0.06, 0],
        armR: [-1.48, -0.04, 0.06],
        armL: [-1.32, -0.04, -0.18],
        legR: [-0.1, 0, 0.04],
        legL: [0.08, 0, -0.04],
      }, aimAmount));
      cameraPath(ctx, [4.1, 2.7, 4.1], [2.8, 2.3, 2.7], [-1.0, 1.6, -1.7], [-1.8, 1.9, -3.0], progress, 39);
    },
  });

  add({
    id: "12-gunshot",
    start: 130,
    end: 141,
    enter: () => show(ctx, "basement"),
    update: ({ localTime, time }) => {
      const since = time - 130.4;
      const flash = since >= 0 && since < 0.12 ? 1 - since / 0.12 : 0;
      (ctx.basement.pistol.flash.material as THREE.MeshBasicMaterial).opacity = flash;
      ctx.basement.pistol.pistol.visible = true;
      ctx.basement.zhang.root.position.set(0.9, 0, 1.65);
      ctx.basement.zhang.root.rotation.y = Math.PI - 0.18;
      applyPose(ctx.basement.zhang, {
        armR: [-1.5, -0.04, 0.05],
        armL: [-1.34, -0.04, -0.16],
        neck: [0.08, -0.06, 0],
        legR: [-0.12, 0, 0.04],
        legL: [0.1, 0, -0.04],
      });
      for (const hole of ctx.bagHoles) hole.visible = since > 0.05;
      ctx.smoke.visible = since >= 0;
      ctx.smoke.children.forEach((puff, index) => {
        const age = Math.max(0, since - index * 0.025);
        puff.position.set(
          Math.sin(index * 2.1) * age * 0.18,
          age * (0.32 + (index % 3) * 0.08),
          age * 0.24,
        );
        puff.scale.setScalar(1 + age * 0.55);
        (puff as THREE.Mesh<THREE.BoxGeometry, THREE.MeshBasicMaterial>).material.opacity = Math.max(0, 0.2 - age * 0.045);
      });
      const shake = since >= 0 ? Math.exp(-since * 7) * 0.09 : 0;
      cameraPath(ctx, [2.3, 2.35, 2.3], [1.9, 2.2, 1.8], [-2.3, 2.0, -3.7], [-2.3, 2.0, -3.7], segmentProgress(localTime, 0, 11), 40, shake, time);
    },
  });

  add({
    id: "13-fragments",
    start: 141,
    end: 152,
    enter: () => {
      show(ctx, "basement");
      ctx.basement.fragments.visible = true;
      ctx.smoke.visible = false;
      ctx.basement.fragments.position.set(-0.6, 1.65, -0.35);
    },
    update: ({ localTime, progress, time }) => {
      ctx.basement.fragments.visible = true;
      ctx.basement.fragments.rotation.y = localTime * 0.08;
      ctx.basement.pistol.pistol.visible = false;
      applyPose(ctx.basement.zhang, lerpPose(zhangCivilPose(time), {
        armR: [-1.35, 0.15, 0.18],
        armL: [-1.2, -0.15, -0.2],
        neck: [0.3, 0.1, 0],
      }, 0.72));
      cameraPath(ctx, [0.4, 2.8, 1.0], [-0.2, 2.4, 0.5], [-0.6, 1.58, -0.35], [-0.6, 1.6, -0.35], progress, 28);
    },
    leave: () => { ctx.basement.fragments.visible = false; },
  });

  add({
    id: "14-no-record",
    start: 152,
    end: 164,
    enter: () => {
      show(ctx, "space");
      resetSpace(ctx, 152);
      ctx.space.locator.visible = true;
      ctx.baseModule.visible = true;
    },
    update: ({ localTime, progress, time }) => {
      resetSpace(ctx, time);
      ctx.space.locator.visible = true;
      ctx.baseModule.visible = true;
      ctx.space.locator.rotation.y = localTime * 0.18;
      ctx.space.zhang.root.position.set(-4.5, 0.2, 11);
      ctx.space.zhang.root.rotation.y = -Math.PI / 2;
      applyPose(ctx.space.zhang, suitPerformance(time, "zhang"));
      const pull = smoothstep(segmentProgress(localTime, 7.5, 12));
      cameraPath(ctx, [-2.4, 2.7, 13.5], [5.5, 7.5, 24], [-7.2, 1.1, 7.6], [-2.0, 4.0, 12], pull, 38);
    },
  });

  add({
    id: "15-flight",
    start: 164,
    end: 180,
    enter: () => {
      show(ctx, "space");
      resetSpace(ctx, 164);
      ctx.baseModule.visible = false;
      ctx.space.locator.visible = false;
    },
    update: ({ localTime, progress, time }) => {
      resetSpace(ctx, time);
      ctx.baseModule.visible = false;
      ctx.space.locator.visible = false;
      const travel = smoothstep(progress);
      ctx.space.zhang.root.position.set(lerp(0, -1.5, travel), lerp(12.2, 13.5, travel), lerp(95, 79, travel));
      ctx.space.zhangPlume.visible = localTime < 5.5;
      ctx.space.zhangPlume.scale.z = 0.8 + Math.sin(localTime * 8) * 0.12;
      cameraPath(ctx, [17, 20, 116], [12, 18, 105], [0, 11.5, 88], [-0.5, 12.5, 80], progress, 44);
    },
  });

  add({
    id: "16-sunset",
    start: 180,
    end: 195,
    enter: () => show(ctx, "space"),
    update: ({ localTime, progress, time }) => {
      resetSpace(ctx, time);
      ctx.space.zhang.root.position.set(-1.5, 13.5 + Math.sin(localTime * 0.25) * 0.3, 79);
      ctx.space.sun.position.y = lerp(30, 11, progress);
      ctx.space.sun.position.x = lerp(155, 139, progress);
      ctx.space.earth.rotation.y = -0.55 + localTime * 0.0015;
      cameraPath(ctx, [18, 17, 101], [12, 15.5, 96], [0, 12.8, 84], [-1, 13.2, 80], progress, 42);
    },
  });

  add({
    id: "17-the-photograph",
    start: 195,
    end: 210,
    enter: () => show(ctx, "space"),
    update: ({ localTime, progress, time }) => {
      resetSpace(ctx, time);
      if (ctx.airlockDoor) ctx.airlockDoor.position.x = smoothstep(segmentProgress(localTime, 0, 2.2)) * 3.7;
      ctx.space.targets.forEach((target, index) => {
        const emerge = smoothstep(segmentProgress(localTime, index * 0.055, 3.6 + index * 0.055));
        const base = target.root.userData.basePosition as THREE.Vector3;
        target.root.position.set(
          lerp(0, base.x, emerge),
          lerp(0.5, base.y, emerge),
          lerp(9, base.z, emerge),
        );
        applyPose(target, suitPerformance(time + index * 0.31, "officer"));
        ctx.space.plumes[index].visible = localTime < 5.2;
      });
      cameraPath(ctx, [37, 24, 101], [25, 17, 80], [0, 4.0, 17], [0, 4.2, 22], progress, 45);
    },
  });

  add({
    id: "18-preparation",
    start: 210,
    end: 225,
    enter: () => show(ctx, "space"),
    update: ({ localTime, progress, time }) => {
      resetSpace(ctx, time);
      ctx.space.zhang.root.position.set(0, 12.2, 95);
      ctx.space.zhang.clothing.armR.visible = localTime < 3.8;
      const ready = smoothstep(segmentProgress(localTime, 5.5, 11.5));
      applyPose(ctx.space.zhang, lerpPose(suitPerformance(time, "zhang"), {
        hips: [-0.08, 0.02, 0],
        neck: [0.12, -0.03, 0],
        armR: [-1.18 + ready * 0.12, 0.02, 0.08],
        armL: [-0.95 + ready * 0.1, -0.03, -0.2],
        legR: [-0.35, 0, 0.1],
        legL: [-0.16, 0, -0.1],
      }, 0.78));
      ctx.space.pistol.pistol.visible = localTime >= 7.2;
      if (ctx.space.pistol.scope) ctx.space.pistol.scope.visible = localTime >= 7.2;
      cameraPath(ctx, [5.8, 14.8, 104], [3.2, 13.7, 100.5], [0, 12.2, 94], [0, 12.4, 94.5], progress, 34);
    },
  });

  const scopeShot = (id: string, start: number, end: number, targetIndex: number, volley: number): Shot<FilmContext> => ({
    id,
    start,
    end,
    enter: () => show(ctx, "space"),
    update: ({ localTime, progress, time }) => {
      resetSpace(ctx, time);
      ctx.scope.style.opacity = "1";
      const target = ctx.space.targets[targetIndex].root.position;
      const pulse = volleyPulse(time, volley);
      ctx.screenFlash.style.opacity = String(pulse * 0.32);
      applyPose(ctx.space.zhang, {
        hips: [0, 0, 0],
        neck: [0.06, 0, 0],
        armR: [-1.48, 0, 0.04],
        armL: [-1.38, 0, -0.16],
        legR: [-0.28, 0, 0.08],
        legL: [-0.12, 0, -0.08],
      });
      ctx.space.pistol.pistol.visible = true;
      if (ctx.space.pistol.scope) ctx.space.pistol.scope.visible = true;
      (ctx.space.pistol.flash.material as THREE.MeshBasicMaterial).opacity = pulse;
      const sway = Math.sin(time * 0.7) * 0.025;
      applyCamera(
        ctx,
        new THREE.Vector3(sway, 13.25 + Math.cos(time * 0.5) * 0.02, 91.5),
        new THREE.Vector3(target.x, target.y + 0.15, target.z),
        9,
        pulse * 0.012,
        time,
      );
      ctx.camera.position.x += Math.sin(progress * Math.PI) * 0.04;
    },
  });

  add(scopeShot("19-first-target", 225, 237, 3, 229));
  add(scopeShot("20-second-target", 237, 249, 4, 241));
  add(scopeShot("21-third-target", 249, 261, 2, 253));

  add({
    id: "22-ten-seconds",
    start: 261,
    end: 271,
    enter: () => show(ctx, "space"),
    update: ({ localTime, progress, time }) => {
      resetSpace(ctx, time);
      ctx.space.pistol.pistol.visible = true;
      if (ctx.space.pistol.scope) ctx.space.pistol.scope.visible = true;
      for (const tracer of ctx.tracers) {
        const launch = tracer.userData.start as number;
        const flight = (time - launch) / 10;
        if (flight < 0 || flight > 1) continue;
        const target = ctx.space.targets[tracer.userData.target as number].root.position;
        const spread = tracer.userData.spread as THREE.Vector3;
        tracer.visible = true;
        tracer.position.set(
          lerp(0, target.x, flight) + spread.x * (1 - flight),
          lerp(12.4, target.y, flight) + spread.y * (1 - flight),
          lerp(94, target.z, flight),
        );
      }
      const firstImpact = time >= 265.2 && time < 265.55 ? 1 - (time - 265.2) / 0.35 : 0;
      ctx.screenFlash.style.opacity = String(firstImpact * 0.1);
      cameraPath(ctx, [22, 15, 77], [16, 12, 68], [0, 8, 57], [0, 6, 43], progress, 39);
    },
  });

  add({
    id: "23-meteor-shower",
    start: 271,
    end: 283,
    enter: () => show(ctx, "space"),
    update: ({ localTime, progress, time }) => {
      resetSpace(ctx, time);
      const hitTimes = [265.2, 265.6, 266.0, 269.0, 270.0];
      const hitIndices = [2, 3, 4, 9, 12];
      ctx.space.targets.forEach((target, index) => {
        const hitOrder = hitIndices.indexOf(index);
        const hitTime = hitOrder >= 0 ? hitTimes[hitOrder] : Infinity;
        if (time >= hitTime && target.root.userData.hit && !target.root.userData.cracked) {
          target.setClothes(ctx.space.targetCracked[index]);
          target.root.userData.cracked = true;
        }
        if (time >= 272) applyPose(target, suitPerformance(time + index * 0.29, "panic"));
        if (time >= 274) {
          ctx.space.plumes[index].visible = true;
          const retreat = smoothstep(segmentProgress(time, 274.5 + index * 0.03, 283));
          const base = target.root.userData.basePosition as THREE.Vector3;
          target.root.position.z = lerp(base.z, 12, retreat);
          target.root.position.x += Math.sin(time * 1.7 + index) * 0.05;
        }
      });
      ctx.space.impactClouds.forEach((cloud, index) => {
        const age = Math.max(0, time - hitTimes[index]);
        cloud.visible = age >= 0 && age < 12;
        cloud.children.forEach((puff) => {
          const velocity = puff.userData.velocity as THREE.Vector3;
          puff.position.copy(velocity).multiplyScalar(age);
          puff.scale.setScalar(1 + age * 0.45);
          (puff as THREE.Mesh<THREE.BoxGeometry, THREE.MeshBasicMaterial>).material.opacity = Math.max(0, 0.85 - age * 0.045);
        });
      });
      ctx.space.iceCrystals.forEach((crystals, index) => {
        const age = Math.max(0, time - hitTimes[index]);
        crystals.visible = age >= 0 && age < 14;
        crystals.children.forEach((crystal) => {
          const velocity = crystal.userData.velocity as THREE.Vector3;
          crystal.position.copy(velocity).multiplyScalar(age);
        });
      });
      cameraPath(ctx, [6.5, 5.4, 40], [4.2, 4.8, 36.5], [0, 3.0, 30], [0, 3.2, 27], progress, 30, time > 272 ? 0.012 : 0, time);
    },
  });

  add({
    id: "24-departure",
    start: 283,
    end: 290,
    enter: () => show(ctx, "space"),
    update: ({ localTime, progress, time }) => {
      resetSpace(ctx, time);
      const travel = smoothstep(progress);
      ctx.space.zhang.root.position.set(lerp(0, 4, travel), lerp(12.2, 18, travel), lerp(95, 128, travel));
      ctx.space.zhang.root.rotation.y = Math.PI - travel * 0.22;
      ctx.space.zhangPlume.visible = true;
      ctx.space.zhangPlume.scale.z = 1 + Math.sin(localTime * 9) * 0.12;
      applyPose(ctx.space.zhang, suitPerformance(time, "zhang"));
      cameraPath(ctx, [15, 20, 116], [23, 25, 137], [0, 13, 101], [3, 17, 122], progress, 43);
    },
  });

  add({
    id: "25-epilogue",
    start: 290,
    end: 300,
    enter: () => show(ctx, "macro"),
    update: ({ localTime, progress, time }) => {
      ctx.macro.ring.visible = false;
      ctx.macro.rock.scale.setScalar(0.72);
      ctx.macro.rock.position.set(0, 0, 0);
      ctx.macro.rock.rotation.y = -0.4 + localTime * 0.035;
      ctx.epilogueStars.rotation.y = localTime * 0.002;
      ctx.epilogueEarth.rotation.y = -0.8 + localTime * 0.004;
      ctx.epilogueFragments.forEach((fragment, index) => {
        fragment.rotation.x = localTime * (0.05 + (index % 3) * 0.01);
        fragment.rotation.y = localTime * 0.04;
      });
      cameraPath(ctx, [0.3, 0.2, 8.4], [-0.2, 0.0, 7.2], [0, 0, 0], [0, 0, 0], progress, 38);
      const titleOpacity = fadeEnvelope(time, 293.0, 300, 1.4, 0.1);
      setTitle(ctx, titleOpacity, "THE END", "石 心", "宇宙沉默，石头记得。");
      ctx.fade.style.opacity = String(smoothstep(segmentProgress(time, 299.1, 300)));
    },
    leave: () => {
      ctx.macro.rock.scale.setScalar(1);
      ctx.macro.ring.visible = true;
    },
  });

  return shots;
}
