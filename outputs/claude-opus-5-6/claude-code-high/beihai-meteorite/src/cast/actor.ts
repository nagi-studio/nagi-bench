import * as THREE from "three";
import { applyPose, createFigure, type Figure, type Pose } from "@agentbench/voxel-kit";
import { hash } from "../engine/blocks";
import { voiceCues } from "../film/voice";
import { bodySet, FACES, type Expr } from "./skins";

export type FaceName = keyof typeof FACES;

const bodies = new Map<FaceName, Record<Expr, THREE.CanvasTexture>>();

/** A figure from the kit plus the acting layer: face changes, blinking, speech. */
export class Actor {
  readonly fig: Figure;
  readonly root: THREE.Group;
  private readonly faces: Record<Expr, THREE.CanvasTexture>;
  private expr: Expr = "neutral";
  private cloth: THREE.Texture;
  private readonly seed: number;
  private readonly bodyMat: THREE.MeshLambertMaterial;
  private readonly clothMat: THREE.MeshLambertMaterial;

  constructor(readonly name: FaceName, clothes: THREE.Texture, heightM = 1.78, readonly speaker = "") {
    let set = bodies.get(name);
    if (!set) bodies.set(name, (set = bodySet(FACES[name])));
    this.faces = set;
    this.cloth = clothes;
    this.fig = createFigure({ body: set.neutral, clothes, heightM });
    this.root = this.fig.root;
    this.seed = hash(name.length, heightM);
    // Same kit rig and sheets, lit with the matte model used by the rest of the world.
    this.bodyMat = new THREE.MeshLambertMaterial({ map: set.neutral });
    this.clothMat = new THREE.MeshLambertMaterial({ map: clothes, alphaTest: 0.5 });
    for (const m of Object.values(this.fig.parts)) m.material = this.bodyMat;
    for (const m of Object.values(this.fig.clothing)) m.material = this.clothMat;
  }

  at(x: number, y: number, z: number, yaw = 0, pitch = 0, roll = 0): this {
    this.root.position.set(x, y, z);
    this.root.rotation.set(pitch, yaw, roll, "YXZ");
    return this;
  }

  pose(p: Pose): this {
    applyPose(this.fig, p);
    return this;
  }

  dress(texture: THREE.Texture): this {
    if (texture !== this.cloth) {
      this.cloth = texture;
      this.clothMat.map = texture;
    }
    return this;
  }

  private set(e: Expr): void {
    if (e === this.expr) return;
    this.expr = e;
    this.bodyMat.map = this.faces[e];
  }

  /** Resting expression for absolute film time T, with lip flap on this actor's lines. */
  face(T: number, base: Expr = "neutral"): this {
    if (this.speaker) {
      for (const c of voiceCues) {
        if (c.speaker !== this.speaker || c.kind === "monologue" || T < c.start || T > c.end - 0.25) continue;
        const beat = Math.floor((T - c.start) * 7.5);
        this.set(hash(beat, c.start) > 0.42 ? "talk" : base === "narrow" ? "narrow" : "neutral");
        return this;
      }
    }
    if (base !== "scream" && base !== "closed") {
      const cell = Math.floor(T / 3.4 + this.seed * 7);
      const at = (cell - this.seed * 7) * 3.4 + hash(cell, this.seed) * 2.6;
      if (T > at && T < at + 0.13) {
        this.set("blink");
        return this;
      }
    }
    this.set(base);
    return this;
  }

  /** A sealed suit hides everything but the face; skip drawing what it covers. */
  sealed(): this {
    for (const [name, m] of Object.entries(this.fig.parts)) {
      if (name === "head") m.castShadow = false;
      else m.visible = false;
    }
    return this;
  }

  shadow(cast: boolean, receive = cast): this {
    for (const m of [...Object.values(this.fig.parts), ...Object.values(this.fig.clothing)]) {
      m.castShadow = cast;
      m.receiveShadow = receive;
    }
    return this;
  }
}

/** Layer several partial poses; later ones replace whole joints. */
export function pose(...layers: Pose[]): Pose {
  return Object.assign({}, ...layers) as Pose;
}

/** Seated on a stool: thighs forward, spine upright. */
export const SIT: Pose = { legR: [-1.45, 0.06, 0], legL: [-1.45, -0.06, 0] };
