import * as THREE from "three";
import {
  applyPose, createFigure, float, idle, lerpPose, walk,
  type Figure, type Pose, type Skin,
} from "@agentbench/voxel-kit";
import {
  makeChangBody, makeChangUniform, makeCollectorBody, makeCollectorClothes,
  makeSuitClothes, makeAstronautBody, makeZhangBody, makeZhangUniform,
  type SuitVariantOpts,
} from "../art/skins";

export class Actor {
  readonly figure: Figure;
  readonly props: Record<string, THREE.Object3D> = {};
  private readonly skins: Record<string, THREE.Texture> = {};
  private readonly clothSkins: Record<string, THREE.Texture | null> = {};
  private curBodyKey = "";
  private curClothKey: string | null = null;

  constructor(opts: {
    body: Skin;
    clothes?: Skin;
    heightM?: number;
    arm?: "classic" | "slim";
    namedBody?: Record<string, Skin>;
    namedClothes?: Record<string, Skin | null>;
  }) {
    this.figure = createFigure({
      body: opts.body.texture,
      clothes: opts.clothes ? opts.clothes.texture : null,
      heightM: opts.heightM ?? 1.8,
      arm: opts.arm ?? "classic",
      castShadow: true,
    });
    this.figure.clothing.head.castShadow = false;
    this.skins.__default = opts.body.texture;
    this.clothSkins.__default = opts.clothes ? opts.clothes.texture : null;
    this.curClothKey = opts.clothes ? "__default" : null;
    for (const [k, s] of Object.entries(opts.namedBody ?? {})) this.skins[k] = s.texture;
    for (const [k, s] of Object.entries(opts.namedClothes ?? {})) this.clothSkins[k] = s ? s.texture : null;
  }

  addProp(name: string, obj: THREE.Object3D, anchor: keyof Figure["anchors"], pos?: [number, number, number], rot?: [number, number, number]): THREE.Object3D {
    if (pos) obj.position.set(...pos);
    if (rot) obj.rotation.set(...rot);
    this.figure.anchors[anchor].add(obj);
    obj.visible = false;
    this.props[name] = obj;
    return obj;
  }

  /** Hide all hand-mounted props then show only the named ones. Deterministic per frame. */
  showProps(...names: string[]): void {
    for (const k of Object.keys(this.props)) this.props[k].visible = false;
    for (const n of names) if (this.props[n]) this.props[n].visible = true;
  }

  body(key: string): void {
    if (this.curBodyKey !== key && this.skins[key]) {
      this.figure.setBody(this.skins[key]);
      this.curBodyKey = key;
    }
  }

  clothes(key: string | null): void {
    if (key === null) {
      if (this.curClothKey !== null) {
        this.figure.setClothes(null);
        this.curClothKey = null;
      }
      return;
    }
    if (this.curClothKey !== key && (key in this.clothSkins)) {
      this.figure.setClothes(this.clothSkins[key] ?? null);
      this.curClothKey = key;
    }
  }

  show(v: boolean): void {
    this.figure.root.visible = v;
  }

  pose(p: Pose): void {
    applyPose(this.figure, p);
  }

  /** Place root at (x,y,z) metres with yaw rotation (radians, 0 faces +Z). */
  place(x: number, y: number, z: number, yaw = 0, pitch = 0, roll = 0): void {
    this.figure.root.position.set(x, y, z);
    this.figure.root.rotation.set(pitch, yaw, roll, "YXZ");
  }
}

// ---------- Performance pose library (composed & blended from absolute time) ----------

export function blend(a: Pose, b: Pose, t: number): Pose {
  return lerpPose(a, b, Math.max(0, Math.min(1, t)));
}

export function stand(t: number, seed = 0): Pose {
  const base = idle(t + seed);
  return {
    ...base,
    neck: [Math.sin(t * 0.43 + seed) * 0.04, Math.sin(t * 0.31 + seed * 2) * 0.1, 0],
    armR: [Math.sin(t * 0.7 + seed) * 0.03, 0, 0.06],
    armL: [-Math.sin(t * 0.7 + seed) * 0.03, 0, -0.06],
  };
}

/** Natural conversational posture: slight hand emphasis & head nods. */
export function converse(t: number, energy = 1, seed = 0): Pose {
  const g1 = Math.sin(t * 2.2 + seed) * 0.12 * energy;
  const g2 = Math.sin(t * 1.6 + seed + 1.3) * 0.16 * energy;
  const nod = Math.max(0, Math.sin(t * 2.8 + seed)) * 0.06 * energy;
  return {
    hips: [0.02, Math.sin(t * 0.5 + seed) * 0.04, 0],
    neck: [nod + Math.sin(t * 0.8) * 0.03, Math.sin(t * 0.55 + seed) * 0.14, Math.sin(t * 0.9) * 0.03],
    armR: [-0.28 + g1, 0.12, 0.1 + Math.abs(g2) * 0.4],
    armL: [-0.18 + g2 * 0.7, -0.1, -0.1],
    legR: [0, 0, 0.02],
    legL: [0, 0, -0.02],
    lift: Math.sin(t * 1.5 + seed) * 0.06,
  };
}

/** Holding teacup with right hand at chest level, optional toast raise (0..1). */
export function holdCup(t: number, toast = 0, seed = 0): Pose {
  const lift = toast;
  return {
    neck: [-0.08 * (1 - lift) + Math.sin(t * 0.7) * 0.03, Math.sin(t * 0.4 + seed) * 0.08, 0],
    armR: [-1.15 - lift * 0.5, 0.18 - lift * 0.08, 0.22 - lift * 0.08],
    armL: [-0.35, -0.1, -0.12],
    legR: [0, 0, 0.03],
    legL: [0, 0, -0.03],
  };
}

/** Enthusiastic pointing / presenting gesture toward shelves. */
export function present(t: number, side: "R" | "L" = "R", amount = 1): Pose {
  const wave = Math.sin(t * 2.4) * 0.15 * amount;
  const base = converse(t, 0.7, 2);
  if (side === "R") {
    return {
      ...base,
      neck: [-0.05, -0.28 * amount, 0],
      armR: [-0.95 * amount - 0.3, -0.35 * amount, 0.25 + wave],
      armL: [-0.2, 0, -0.1],
    };
  }
  return {
    ...base,
    neck: [-0.05, 0.28 * amount, 0],
    armL: [-0.95 * amount - 0.3, 0.35 * amount, -0.25 - wave],
    armR: [-0.2, 0, 0.1],
  };
}

/** Big hearty laugh: torso leans back, head back, shoulders shaking, one hand pointing. */
export function laughPose(t: number): Pose {
  const shake = Math.sin(t * 13) * 0.07;
  return {
    hips: [-0.12 + shake * 0.3, 0, shake * 0.4],
    neck: [-0.26 + shake, 0.05, 0],
    armR: [-1.35 + shake, -0.3, 0.35],
    armL: [-0.55 - shake, 0.2, -0.35],
    legR: [0.05, 0, 0.05],
    legL: [-0.03, 0, -0.05],
    lift: shake * 0.5,
  };
}

/** Leaning over microscope / workbench. */
export function leanInspect(t: number, intensity = 1): Pose {
  return {
    hips: [0.42 * intensity, 0, 0],
    neck: [0.22 * intensity, Math.sin(t * 0.6) * 0.04, 0],
    armR: [-1.0 - Math.sin(t * 1.7) * 0.06, -0.18, 0.16],
    armL: [-0.92, 0.2, -0.2],
    legR: [0.08, 0, 0.05],
    legL: [-0.1, 0, -0.05],
    lift: -1.2 * intensity,
  };
}

/** Operating machine / tool on a table with precise right-hand work. */
export function workHands(t: number, speed = 2.5): Pose {
  const a = Math.sin(t * speed);
  const b = Math.sin(t * speed * 2 + 1.1);
  return {
    hips: [0.18, 0.02 * a, 0],
    neck: [0.32, 0.06 * Math.sin(t * 0.9), 0],
    armR: [-1.05 + a * 0.18, -0.14 + b * 0.06, 0.14],
    armL: [-0.98 - a * 0.12, 0.16 - b * 0.05, -0.16],
    legR: [0, 0, 0.04],
    legL: [0, 0, -0.04],
  };
}

/** Suited figure floating weightlessly, gentle zero-G drift & tuck. */
export function spaceFloat(t: number, seed = 0, energy = 1): Pose {
  const base = float(t * 0.75 + seed);
  const yawSway = Math.sin(t * 0.23 + seed) * 0.12;
  return {
    ...base,
    hips: [-0.12 + Math.sin(t * 0.4 + seed) * 0.05 * energy, yawSway, Math.sin(t * 0.33 + seed) * 0.06],
    neck: [0.08 + Math.sin(t * 0.5 + seed) * 0.05, Math.sin(t * 0.31 + seed * 2) * 0.12, 0],
    armR: [base.armR![0] * 0.8, 0, 0.22 + Math.sin(t * 0.5) * 0.06],
    armL: [base.armL![0] * 0.8, 0, -0.26 + Math.sin(t * 0.6) * 0.06],
  };
}

/** Two-handed or one-handed pistol aim; aimPitch rotates muzzle up/down. */
export function pistolAim(pitch = 0, recoil = 0, twoHanded = false): Pose {
  const r = recoil;
  const armAngle = -Math.PI / 2 + pitch - r * 0.22;
  if (twoHanded) {
    return {
      hips: [0.04, -0.14, 0],
      neck: [pitch * 0.4, 0.1, 0],
      armR: [armAngle, 0.12, 0.08],
      armL: [armAngle + 0.04, -0.22, -0.22],
      legR: [-0.08, 0, 0.08],
      legL: [0.06, 0, -0.08],
    };
  }
  // one-handed crisp service pistol stance
  return {
    hips: [0.02, -0.1, 0],
    neck: [pitch * 0.35, 0.06, 0],
    armR: [armAngle, 0.06, 0.06],
    armL: [-0.32, 0.1, -0.16],
    legR: [-0.06, 0, 0.09],
    legL: [0.05, 0, -0.09],
  };
}

/** Move an actor along a straight path from A to B between t0 and t1 (walk cycle when moving). */
export function movePath(actor: Actor, a: THREE.Vector3, b: THREE.Vector3, t: number, t0: number, t1: number, seed = 0): void {
  const u = Math.max(0, Math.min(1, (t - t0) / Math.max(0.001, t1 - t0)));
  const eased = u * u * (3 - 2 * u);
  const x = a.x + (b.x - a.x) * eased;
  const y = a.y + (b.y - a.y) * eased;
  const z = a.z + (b.z - a.z) * eased;
  const dx = b.x - a.x, dz = b.z - a.z;
  const yaw = Math.hypot(dx, dz) > 0.001 ? Math.atan2(dx, dz) : 0;
  actor.place(x, y, z, yaw);
  const moving = u > 0.01 && u < 0.99;
  actor.pose(moving ? blend(walk(t + seed, 1.15), stand(t, seed), u < 0.1 ? 1 - u * 10 : u > 0.9 ? (u - 0.9) * 10 : 0) : stand(t, seed));
}

// ---------- Factory helpers for our cast ----------

export function makeZhangActor(): Actor {
  const calm = makeZhangBody("calm");
  const smile = makeZhangBody("smile");
  const stern = makeZhangBody("stern");
  const uniform = makeZhangUniform();
  const suitOpts: SuitVariantOpts = { visor: "gold", accent: "commander" };
  const suitGold = makeSuitClothes(suitOpts);
  const suitClear = makeSuitClothes({ visor: "clear", accent: "commander" });
  const suitClearGloveOff = makeSuitClothes({ visor: "clear", accent: "commander", rightGloveOff: true });
  const suitGoldGloveOff = makeSuitClothes({ visor: "gold", accent: "commander", rightGloveOff: true });

  return new Actor({
    body: calm,
    clothes: uniform,
    heightM: 1.8,
    namedBody: { calm, smile, stern },
    namedClothes: { suitGold, suitClear, suitClearGloveOff, suitGoldGloveOff },
  });
}

export function makeCollectorActor(): Actor {
  const glasses = makeCollectorBody("glasses");
  const laugh = makeCollectorBody("laugh");
  const shocked = makeCollectorBody("shocked");
  const smile = makeCollectorBody("smile");
  const vest = makeCollectorClothes();
  return new Actor({
    body: glasses,
    clothes: vest,
    heightM: 1.73,
    arm: "classic",
    namedBody: { glasses, laugh, shocked, smile },
  });
}

export function makeChangActor(): Actor {
  return new Actor({
    body: makeChangBody(),
    clothes: makeChangUniform(),
    heightM: 1.78,
  });
}

export function makeAstronautActor(seed: number, suitKey = "civil"): Actor {
  const suitGold = makeSuitClothes({ visor: seed % 3 === 0 ? "mirror" : "gold", accent: seed % 4 === 0 ? "blue" : seed % 5 === 0 ? "red" : "civil" });
  const suitClear = makeSuitClothes({ visor: "clear", accent: seed % 4 === 0 ? "blue" : "civil" });
  const suitCrack = makeSuitClothes({ visor: "cracked", accent: "civil" });
  const suitCrackBlood = makeSuitClothes({ visor: "crackedBlood", accent: "civil" });
  return new Actor({
    body: makeAstronautBody(seed, "calm"),
    clothes: suitGold,
    heightM: 1.76 + ((seed * 37) % 9) * 0.01,
    namedBody: {
      calm: makeAstronautBody(seed, "calm"),
      smile: makeAstronautBody(seed, "smile"),
      laugh: makeAstronautBody(seed, "laugh"),
      shocked: makeAstronautBody(seed, "shocked"),
      shout: makeAstronautBody(seed, "shout"),
    },
    namedClothes: { suitGold, suitClear, suitCrack, suitCrackBlood },
  });
}
