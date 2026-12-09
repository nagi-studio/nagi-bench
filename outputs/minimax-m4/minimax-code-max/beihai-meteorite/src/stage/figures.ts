import * as THREE from "three";
import {
  applyPose,
  createFigure,
  createSkin,
  type ArmVariant,
  type FaceName,
  type Figure,
  type PartName,
  type Pose,
  type Skin,
  type SkinPainter,
} from "@agentbench/voxel-kit";
import { PX } from "./units";

/**
 * Casting. Every character is assembled by the voxel kit's createFigure; identity,
 * age, expression and clothing live entirely in the two 64x64 sheets (body + clothes).
 * Nothing is ever glued to a face: eyes, brows, glasses and mouths are texels.
 */

export type HairStyle = "short" | "crew" | "receding" | "bald" | "bun" | "bob" | "parted";
export type BrowStyle = "flat" | "stern" | "soft" | "raised" | "sad";
export type EyeStyle = "steady" | "wide" | "closed" | "glasses" | "squint";
export type Mouth = "firm" | "neutral" | "smile" | "open" | "shout" | "pressed";

export interface Look {
  skin: string;
  skinShade: string;
  hair: string;
  hairStyle: HairStyle;
  brow: string;
  browStyle: BrowStyle;
  eyes: EyeStyle;
  iris: string;
  mouth: Mouth;
  lip: string;
  blush?: string;
  wrinkles?: boolean;
}

export type LookPatch = Partial<Look>;

const PARTS: PartName[] = ["head", "torso", "armR", "armL", "legR", "legL"];
const SIDES: FaceName[] = ["front", "back", "left", "right"];

/** Paint a horizontal band across the four vertical faces of a part. */
function band(p: SkinPainter, part: PartName, y: number, h: number, colour: string): void {
  for (const side of SIDES) p.rect(part, side, 0, y, 8, h, colour);
}

function eraseBand(p: SkinPainter, part: PartName, y: number, h: number): void {
  for (const side of SIDES) p.erase(part, side, 0, y, 8, h);
}

function paintHair(p: SkinPainter, look: Look): void {
  const { hair, hairStyle: style } = look;
  const dark = shadeHex(hair, 0.82);
  const top = (x: number, y: number, w: number, h: number, c = hair) => p.rect("head", "top", x, y, w, h, c);
  const front = (x: number, y: number, w: number, h: number, c = hair) => p.rect("head", "front", x, y, w, h, c);
  const back = (x: number, y: number, w: number, h: number, c = hair) => p.rect("head", "back", x, y, w, h, c);
  // On the left face column 0 is the front edge; on the right face column 7 is.
  const left = (x: number, y: number, w: number, h: number, c = hair) => p.rect("head", "left", x, y, w, h, c);
  const right = (x: number, y: number, w: number, h: number, c = hair) => p.rect("head", "right", x, y, w, h, c);

  switch (style) {
    case "short":
      top(0, 0, 8, 8);
      front(0, 0, 8, 2);
      left(0, 0, 8, 3);
      right(0, 0, 8, 3);
      back(0, 0, 8, 5);
      left(5, 3, 3, 1, dark);
      right(0, 3, 3, 1, dark);
      break;
    case "crew":
      top(0, 0, 8, 8);
      front(0, 0, 8, 1);
      front(0, 1, 2, 1);
      front(6, 1, 2, 1);
      left(0, 0, 8, 3);
      right(0, 0, 8, 3);
      back(0, 0, 8, 4);
      break;
    case "receding":
      top(0, 0, 8, 5);
      front(0, 0, 2, 1);
      front(6, 0, 2, 1);
      left(2, 0, 6, 3);
      right(0, 0, 6, 3);
      back(0, 0, 8, 5);
      break;
    case "bald":
      left(3, 0, 5, 4);
      right(0, 0, 5, 4);
      back(0, 0, 8, 4);
      top(0, 0, 8, 2);
      break;
    case "bun":
      top(0, 0, 8, 8);
      front(0, 0, 8, 2);
      left(0, 0, 8, 4);
      right(0, 0, 8, 4);
      back(0, 0, 8, 6);
      back(3, 1, 2, 3, dark);
      top(3, 2, 2, 2, dark);
      break;
    case "bob":
      top(0, 0, 8, 8);
      front(0, 0, 8, 2);
      front(0, 2, 1, 1);
      front(7, 2, 1, 1);
      left(0, 0, 8, 6);
      right(0, 0, 8, 6);
      back(0, 0, 8, 6);
      break;
    case "parted":
      top(0, 0, 8, 8);
      front(0, 0, 8, 2);
      front(5, 1, 1, 1, look.skin);
      left(0, 0, 8, 3);
      right(0, 0, 8, 3);
      back(0, 0, 8, 5);
      break;
  }
}

function paintFace(p: SkinPainter, look: Look): void {
  const { skinShade, brow, browStyle, eyes, iris, mouth, lip } = look;
  const f = (x: number, y: number, w: number, h: number, c: string) => p.rect("head", "front", x, y, w, h, c);
  const white = "#f4f1ea";

  if (look.wrinkles) {
    f(2, 2, 1, 1, skinShade);
    f(5, 2, 1, 1, skinShade);
    f(0, 4, 1, 1, skinShade);
    f(7, 4, 1, 1, skinShade);
  }

  // brows
  if (browStyle === "raised") {
    f(1, 2, 2, 1, brow);
    f(5, 2, 2, 1, brow);
  } else if (browStyle === "stern") {
    f(1, 2, 1, 1, brow);
    f(2, 3, 1, 1, brow);
    f(5, 3, 1, 1, brow);
    f(6, 2, 1, 1, brow);
  } else if (browStyle === "sad") {
    f(1, 3, 1, 1, brow);
    f(2, 2, 1, 1, brow);
    f(5, 2, 1, 1, brow);
    f(6, 3, 1, 1, brow);
  } else if (browStyle === "soft") {
    f(1, 3, 2, 1, brow);
    f(5, 3, 2, 1, brow);
  } else {
    f(1, 3, 2, 1, brow);
    f(5, 3, 2, 1, brow);
  }

  // eyes
  switch (eyes) {
    case "steady":
      f(1, 4, 1, 1, white);
      f(2, 4, 1, 1, iris);
      f(5, 4, 1, 1, iris);
      f(6, 4, 1, 1, white);
      break;
    case "wide":
      f(1, 3, 2, 1, white);
      f(5, 3, 2, 1, white);
      f(1, 4, 1, 1, white);
      f(2, 4, 1, 1, iris);
      f(5, 4, 1, 1, iris);
      f(6, 4, 1, 1, white);
      break;
    case "closed":
      f(1, 4, 2, 1, skinShade);
      f(5, 4, 2, 1, skinShade);
      break;
    case "squint":
      f(1, 4, 1, 1, skinShade);
      f(2, 4, 1, 1, iris);
      f(5, 4, 1, 1, iris);
      f(6, 4, 1, 1, skinShade);
      break;
    case "glasses": {
      const frame = "#2c2f33";
      const lens = "#dfe8ec";
      if (browStyle === "raised") {
        f(1, 2, 2, 1, brow);
        f(5, 2, 2, 1, brow);
      }
      f(1, 3, 6, 1, frame);
      f(0, 4, 1, 1, frame);
      f(7, 4, 1, 1, frame);
      f(1, 4, 1, 1, lens);
      f(2, 4, 1, 1, iris);
      f(3, 4, 2, 1, frame);
      f(5, 4, 1, 1, iris);
      f(6, 4, 1, 1, lens);
      f(1, 5, 2, 1, frame);
      f(5, 5, 2, 1, frame);
      break;
    }
  }

  // nose
  if (mouth !== "open" && mouth !== "shout") f(3, 5, 2, 1, skinShade);

  // mouth
  switch (mouth) {
    case "firm":
      f(2, 6, 1, 1, skinShade);
      f(3, 6, 2, 1, lip);
      f(5, 6, 1, 1, skinShade);
      break;
    case "neutral":
      f(3, 6, 2, 1, lip);
      break;
    case "smile":
      f(1, 5, 1, 1, lip);
      f(2, 6, 4, 1, lip);
      f(6, 5, 1, 1, lip);
      break;
    case "open":
      f(2, 5, 4, 1, "#f1eee6");
      f(2, 6, 4, 1, "#5a1f1c");
      break;
    case "shout":
      f(2, 5, 4, 1, "#4a1512");
      f(2, 6, 4, 1, "#4a1512");
      f(3, 5, 2, 1, "#f1eee6");
      break;
    case "pressed":
      f(2, 6, 4, 1, lip);
      break;
  }

  if (look.blush) {
    f(0, 5, 1, 1, look.blush);
    f(7, 5, 1, 1, look.blush);
  }
  // jaw line and ears
  f(0, 7, 1, 1, skinShade);
  f(7, 7, 1, 1, skinShade);
  p.rect("head", "left", 2, 4, 2, 1, skinShade);
  p.rect("head", "right", 4, 4, 2, 1, skinShade);
}

export function shadeHex(hex: string, k: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * k));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * k));
  const b = Math.min(255, Math.round((n & 255) * k));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

function paintBody(p: SkinPainter, look: Look, under: string, hand: string): void {
  for (const part of PARTS) p.fill(part, "all", under);
  p.fill("head", "all", look.skin);
  paintHair(p, look);
  paintFace(p, look);
  for (const arm of ["armR", "armL"] as PartName[]) {
    for (const side of SIDES) p.rect(arm, side, 0, 10, 8, 2, hand);
    p.fill(arm, "bottom", hand);
  }
}

export interface Outfit {
  torso: string;
  sleeve: string;
  trousers: string;
  shoes: string;
  gloves?: string;
  details?: (p: SkinPainter) => void;
  head?: (p: SkinPainter) => void;
  grain?: number;
}

function paintOutfit(p: SkinPainter, o: Outfit, arm: ArmVariant): void {
  const w = arm === "slim" ? 3 : 4;
  p.fill("torso", "all", o.torso);
  for (const part of ["armR", "armL"] as PartName[]) {
    p.fill(part, "all", o.sleeve);
    for (const side of SIDES) {
      if (o.gloves) p.rect(part, side, 0, 10, w, 2, o.gloves);
      else p.erase(part, side, 0, 10, w, 2);
    }
    if (o.gloves) p.fill(part, "bottom", o.gloves);
    else p.clear(part, "bottom");
  }
  for (const part of ["legR", "legL"] as PartName[]) {
    p.fill(part, "all", o.trousers);
    for (const side of SIDES) p.rect(part, side, 0, 10, 4, 2, o.shoes);
    p.fill(part, "bottom", o.shoes);
  }
  o.details?.(p);
  o.head?.(p);
  if (o.grain) for (const part of PARTS) p.grain(part, "all", o.grain, 7);
}

// ---------------------------------------------------------------------------
// Wardrobe
// ---------------------------------------------------------------------------

/** 章北海：便装。深色夹克、灰色高领，站姿笔挺。 */
export const OUTFIT_ZHANG_COAT: Outfit = {
  torso: "#1c2632",
  sleeve: "#1c2632",
  trousers: "#25282e",
  shoes: "#0e0f11",
  grain: 0.07,
  details: (p) => {
    p.rect("torso", "front", 3, 0, 2, 2, "#8b949c");
    p.rect("torso", "front", 2, 1, 1, 3, "#2a3848");
    p.rect("torso", "front", 5, 1, 1, 3, "#2a3848");
    p.rect("torso", "front", 3, 2, 2, 10, "#18202a");
    p.px("torso", "front", 4, 4, "#b9a36a");
    p.px("torso", "front", 4, 7, "#b9a36a");
    p.px("torso", "front", 4, 10, "#b9a36a");
    p.rect("torso", "front", 1, 8, 1, 1, "#2a3848");
    p.rect("torso", "front", 6, 8, 1, 1, "#2a3848");
    for (const side of SIDES) p.rect("armR", side, 0, 9, 4, 1, "#2a3848");
    for (const side of SIDES) p.rect("armL", side, 0, 9, 4, 1, "#2a3848");
  },
};

/** 收藏者：枣红开衫、浅色衬衫。 */
export const OUTFIT_COLLECTOR: Outfit = {
  torso: "#6e3a2a",
  sleeve: "#6e3a2a",
  trousers: "#3a3d42",
  shoes: "#1c1512",
  grain: 0.09,
  details: (p) => {
    p.rect("torso", "front", 3, 0, 2, 4, "#d5dde0");
    p.rect("torso", "front", 2, 0, 1, 1, "#d5dde0");
    p.rect("torso", "front", 5, 0, 1, 1, "#d5dde0");
    p.rect("torso", "front", 3, 4, 2, 1, "#b8c2c6");
    p.px("torso", "front", 3, 6, "#3f2018");
    p.px("torso", "front", 3, 8, "#3f2018");
    p.px("torso", "front", 3, 10, "#3f2018");
    p.rect("torso", "front", 1, 7, 1, 2, "#5a2e21");
    p.rect("torso", "front", 6, 7, 1, 2, "#5a2e21");
    for (const arm of ["armR", "armL"] as PartName[]) {
      for (const side of SIDES) p.rect(arm, side, 0, 9, 4, 1, "#d5dde0");
    }
  },
};

/** 邻居甲：紫花坎肩。 */
export const OUTFIT_GRANNY: Outfit = {
  torso: "#5a3b6c",
  sleeve: "#d8d0c2",
  trousers: "#2c2b31",
  shoes: "#15151a",
  grain: 0.08,
  details: (p) => {
    const dots: Array<[number, number, string]> = [
      [1, 2, "#e7b7c8"], [5, 3, "#f0e2b6"], [2, 6, "#f0e2b6"], [6, 7, "#e7b7c8"], [1, 9, "#e7b7c8"], [4, 10, "#f0e2b6"], [6, 1, "#e7b7c8"],
    ];
    for (const [x, y, c] of dots) p.px("torso", "front", x, y, c);
    p.rect("torso", "front", 3, 0, 2, 1, "#d8d0c2");
    p.rect("torso", "front", 3, 1, 2, 11, "#4c315c");
    for (const side of SIDES) p.rect("torso", side, 0, 0, 4, 12, "#4c315c");
  },
};

/** 邻居乙：蓝色工装。 */
export const OUTFIT_WORKER: Outfit = {
  torso: "#3d5870",
  sleeve: "#3d5870",
  trousers: "#474d44",
  shoes: "#141414",
  grain: 0.08,
  details: (p) => {
    p.rect("torso", "front", 3, 0, 2, 1, "#d9d4c6");
    p.rect("torso", "front", 2, 1, 4, 1, "#33495d");
    p.px("torso", "front", 4, 3, "#c9c2ad");
    p.px("torso", "front", 4, 6, "#c9c2ad");
    p.px("torso", "front", 4, 9, "#c9c2ad");
    p.rect("torso", "front", 1, 4, 1, 2, "#33495d");
    p.rect("torso", "front", 6, 4, 1, 2, "#33495d");
    p.rect("torso", "front", 1, 9, 2, 1, "#33495d");
    p.rect("torso", "front", 5, 9, 2, 1, "#33495d");
  },
  head: (p) => {
    // flat cap
    p.fill("head", "top", "#2f3a44");
    p.rect("head", "front", 0, 0, 8, 2, "#2f3a44");
    p.rect("head", "front", 0, 2, 8, 1, "#222b33");
    p.rect("head", "left", 0, 0, 8, 3, "#2f3a44");
    p.rect("head", "right", 0, 0, 8, 3, "#2f3a44");
    p.rect("head", "back", 0, 0, 8, 3, "#2f3a44");
  },
};

export interface SuitOptions {
  /** Arm band colour: red for the commander, amber for the photographer. */
  band?: string;
  /** Right glove removed (thin under-glove shows). */
  bare?: boolean;
}

/** 航天服：白色外壳、灰色关节环、头盔面罩窗口留空。 */
export function outfitSuit(options: SuitOptions = {}): Outfit {
  const white = "#e8ebee";
  const grey = "#99a2ab";
  const dark = "#6d7680";
  return {
    torso: white,
    sleeve: white,
    trousers: white,
    shoes: "#7a828a",
    gloves: "#aab2ba",
    grain: 0.04,
    details: (p) => {
      p.rect("torso", "front", 0, 0, 8, 1, grey);
      p.rect("torso", "front", 2, 3, 4, 3, "#343a41");
      p.px("torso", "front", 2, 3, "#e0483c");
      p.px("torso", "front", 3, 3, "#57c26a");
      p.px("torso", "front", 4, 3, "#e8b23c");
      p.px("torso", "front", 5, 3, "#4c8fe0");
      p.rect("torso", "front", 3, 5, 2, 1, "#cfd6dc");
      p.px("torso", "front", 6, 1, "#2f5fa8");
      p.px("torso", "front", 6, 2, "#2f5fa8");
      p.px("torso", "front", 5, 1, "#dfe7ee");
      p.rect("torso", "front", 0, 10, 8, 1, grey);
      p.rect("torso", "front", 0, 11, 8, 1, dark);
      for (const side of SIDES) {
        p.rect("torso", side, 0, 0, 4, 1, grey);
        p.rect("torso", side, 0, 10, 4, 1, grey);
        p.rect("torso", side, 0, 11, 4, 1, dark);
        p.rect("torso", "back", 0, 0, 8, 1, grey);
      }
      for (const arm of ["armR", "armL"] as PartName[]) {
        for (const side of SIDES) {
          p.rect(arm, side, 0, 4, 4, 2, grey);
          p.rect(arm, side, 0, 8, 4, 1, dark);
          p.rect(arm, side, 0, 9, 4, 3, "#aab2ba");
        }
      }
      if (options.band) {
        for (const side of SIDES) p.rect("armL", side, 0, 2, 4, 1, options.band);
      }
      if (options.bare) {
        eraseBand(p, "armR", 8, 4);
        p.clear("armR", "bottom");
      }
      for (const leg of ["legR", "legL"] as PartName[]) {
        for (const side of SIDES) {
          p.rect(leg, side, 0, 5, 4, 2, grey);
          p.rect(leg, side, 0, 9, 4, 3, "#7a828a");
        }
      }
    },
    head: (p) => {
      p.fill("head", "all", "#f0f2f4");
      // visor window: leave the face visible
      p.erase("head", "front", 1, 1, 6, 6);
      p.rect("head", "front", 0, 0, 8, 1, "#f0f2f4");
      p.rect("head", "front", 0, 7, 8, 1, grey);
      p.px("head", "front", 0, 0, grey);
      p.px("head", "front", 7, 0, grey);
      p.rect("head", "top", 2, 3, 4, 2, "#c9d0d6");
      p.rect("head", "top", 3, 4, 2, 1, "#f6e7a8");
      p.rect("head", "back", 2, 3, 4, 3, grey);
      p.rect("head", "left", 2, 5, 4, 2, grey);
      p.rect("head", "right", 2, 5, 4, 2, grey);
    },
  };
}

// ---------------------------------------------------------------------------
// Actor
// ---------------------------------------------------------------------------

export interface ActorOptions {
  look: Look;
  /** Named expression variants, e.g. { smile: { mouth: "smile" } }. "base" is the look itself. */
  faces?: Record<string, LookPatch>;
  outfit: Outfit;
  /** Alternative outfits (e.g. the suit without its right glove). */
  extraOutfits?: Record<string, Outfit>;
  heightM?: number;
  arm?: ArmVariant;
  hand?: string;
  under?: string;
  visor?: boolean;
}

let blank: THREE.DataTexture | null = null;
/** A 1x1 white texture: the neutral stand-in for "no picture". */
export function blankTexture(): THREE.DataTexture {
  if (!blank) {
    blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
    blank.colorSpace = THREE.SRGBColorSpace;
    blank.needsUpdate = true;
  }
  return blank;
}

export class Actor {
  readonly figure: Figure;
  readonly root: THREE.Group;
  readonly skins: Record<string, Skin> = {};
  readonly clothes: Record<string, Skin> = {};
  visor: THREE.Mesh | null = null;
  visorMaterial: THREE.MeshStandardMaterial | null = null;
  private currentFace = "base";
  private currentOutfit = "base";

  constructor(readonly options: ActorOptions) {
    const arm = options.arm ?? "classic";
    const under = options.under ?? "#3a3a3a";
    const hand = options.hand ?? options.look.skin;
    const variants: Record<string, LookPatch> = { base: {}, ...(options.faces ?? {}) };
    for (const [key, patch] of Object.entries(variants)) {
      this.skins[key] = createSkin((p) => paintBody(p, { ...options.look, ...patch }, under, hand), { arm });
    }
    this.clothes.base = createSkin((p) => paintOutfit(p, options.outfit, arm), { arm, transparent: true });
    for (const [key, outfit] of Object.entries(options.extraOutfits ?? {})) {
      this.clothes[key] = createSkin((p) => paintOutfit(p, outfit, arm), { arm, transparent: true });
    }
    this.figure = createFigure({
      body: this.skins.base!.texture,
      clothes: this.clothes.base!.texture,
      arm,
      heightM: options.heightM ?? 1.8,
    });
    this.root = this.figure.root;
    // The kit's anchors are in figure px (the root carries the px -> metre scale), while the
    // props in this film are modelled in metres. Every mount point is therefore pre-scaled by
    // the inverse, so a prop parented to an anchor keeps its authored size. The skeleton, the
    // joints and the part proportions are untouched.
    const pxToMetres = this.root.scale.x;
    for (const anchor of Object.values(this.figure.anchors)) anchor.scale.setScalar(1 / pxToMetres);
    if (options.visor) {
      this.visorMaterial = new THREE.MeshStandardMaterial({
        // A blank map from the start, so swapping in the cracked pane never needs a new shader.
        map: blankTexture(),
        color: 0xd9a441,
        roughness: 0.22,
        metalness: 0.35,
        transparent: true,
        opacity: 0.55,
        emissive: 0x5a3a08,
        emissiveIntensity: 0.35,
        depthWrite: false,
      });
      // Parented to the neck joint, so its size and place are in figure px like the head itself.
      this.visor = new THREE.Mesh(new THREE.BoxGeometry(6.3, 6.3, 0.35), this.visorMaterial);
      this.visor.position.set(0, 4, 4.62);
      this.visor.renderOrder = 3;
      this.figure.joints.neck.add(this.visor);
    }
  }

  /** Switch expression (texels only). */
  face(key: string): this {
    const skin = this.skins[key];
    if (skin && key !== this.currentFace) {
      this.figure.setBody(skin.texture);
      this.currentFace = key;
    }
    return this;
  }

  outfit(key: string): this {
    const skin = this.clothes[key];
    if (skin && key !== this.currentOutfit) {
      this.figure.setClothes(skin.texture);
      this.currentOutfit = key;
    }
    return this;
  }

  /** True once the visor has been replaced by a cracked, frosted pane that no longer follows setVisor. */
  visorLocked = false;

  /** 1 = gold reflective visor, 0 = clear. */
  setVisor(amount: number): this {
    if (this.visorMaterial && !this.visorLocked) {
      this.visorMaterial.opacity = 0.1 + 0.45 * amount;
      this.visorMaterial.emissiveIntensity = 0.35 * amount;
    }
    return this;
  }

  place(x: number, y: number, z: number, yaw = 0): this {
    this.root.position.set(x, y, z);
    this.root.rotation.set(0, yaw, 0);
    return this;
  }

  pose(pose: Pose): this {
    applyPose(this.figure, pose);
    return this;
  }
}

// ---------------------------------------------------------------------------
// Cast
// ---------------------------------------------------------------------------

export const LOOK_ZHANG: Look = {
  skin: "#c99a72",
  skinShade: "#a87a55",
  hair: "#16181b",
  hairStyle: "crew",
  brow: "#16181b",
  browStyle: "flat",
  eyes: "steady",
  iris: "#1c1a18",
  mouth: "firm",
  lip: "#7a4a3a",
};

export const LOOK_COLLECTOR: Look = {
  skin: "#d9a585",
  skinShade: "#b98263",
  hair: "#a9adb1",
  hairStyle: "receding",
  brow: "#8d9196",
  browStyle: "soft",
  eyes: "glasses",
  iris: "#2a2622",
  mouth: "smile",
  lip: "#8d4f43",
  blush: "#d98a7a",
  wrinkles: true,
};

export const LOOK_GRANNY: Look = {
  skin: "#d6ab8c",
  skinShade: "#b8896b",
  hair: "#b8b8bc",
  hairStyle: "bun",
  brow: "#8f8f93",
  browStyle: "soft",
  eyes: "squint",
  iris: "#2b2622",
  mouth: "smile",
  lip: "#93544a",
  wrinkles: true,
};

export const LOOK_WORKER: Look = {
  skin: "#c08f68",
  skinShade: "#a0714e",
  hair: "#22201e",
  hairStyle: "short",
  brow: "#22201e",
  browStyle: "flat",
  eyes: "steady",
  iris: "#201c18",
  mouth: "neutral",
  lip: "#7c4a3c",
};

const SKINS = ["#d8ad8d", "#c99a72", "#e0b99b", "#b98661", "#d2a07a"];
const HAIRS = ["#17181b", "#2a2420", "#3b2f27", "#8e9296", "#c9ccd0", "#5a4a3c"];
const HAIR_STYLES: HairStyle[] = ["short", "crew", "parted", "receding", "bob", "bald", "short", "receding"];
const IRIS = ["#1c1a18", "#2b2622", "#24303a", "#33261c"];

/** A deterministic delegate for the group photograph. `rank` 0..2 marks the three targets. */
export function delegateLook(index: number): Look {
  const h = (n: number) => {
    let x = Math.imul(index + 1, 2654435761) ^ Math.imul(n + 7, 40503);
    x = Math.imul(x ^ (x >>> 15), 2246822519);
    x ^= x >>> 13;
    return (x >>> 0) / 4294967296;
  };
  const old = h(1) > 0.45;
  return {
    skin: SKINS[Math.floor(h(2) * SKINS.length)]!,
    skinShade: shadeHex(SKINS[Math.floor(h(2) * SKINS.length)]!, 0.8),
    hair: old ? HAIRS[3 + Math.floor(h(3) * 3)]! : HAIRS[Math.floor(h(3) * 3)]!,
    hairStyle: HAIR_STYLES[Math.floor(h(4) * HAIR_STYLES.length)]!,
    brow: old ? "#6f7276" : "#221f1c",
    browStyle: h(5) > 0.6 ? "stern" : "flat",
    eyes: h(6) > 0.72 ? "glasses" : "steady",
    iris: IRIS[Math.floor(h(7) * IRIS.length)]!,
    mouth: "smile",
    lip: "#84493e",
    wrinkles: old,
  };
}

/** The three men in the front row. */
export const TARGET_LOOKS: Look[] = [
  {
    skin: "#d9ad8e",
    skinShade: "#b98a6c",
    hair: "#d5d8db",
    hairStyle: "parted",
    brow: "#a9adb1",
    browStyle: "flat",
    eyes: "glasses",
    iris: "#2a2622",
    mouth: "smile",
    lip: "#8a4f44",
    wrinkles: true,
  },
  {
    skin: "#c99a72",
    skinShade: "#a87a55",
    hair: "#8e9296",
    hairStyle: "receding",
    brow: "#6f7276",
    browStyle: "stern",
    eyes: "steady",
    iris: "#1c1a18",
    mouth: "neutral",
    lip: "#7a4a3a",
    wrinkles: true,
  },
  {
    skin: "#d2a07a",
    skinShade: "#b07f5c",
    hair: "#b9bcc0",
    hairStyle: "bald",
    brow: "#8f9296",
    browStyle: "soft",
    eyes: "squint",
    iris: "#2b2622",
    mouth: "smile",
    lip: "#84493e",
    wrinkles: true,
  },
];
