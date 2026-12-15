import * as THREE from "three";
import {
  applyPose,
  createFigure,
  createSkin,
  type FaceName,
  type Figure,
  type PartName,
  type Pose,
  type SkinPainter,
} from "@agentbench/voxel-kit";

/* ------------------------------------------------------------------ */
/* small paint helpers                                                 */
/* ------------------------------------------------------------------ */

const HEAD = "head" as const;
const TORSO = "torso" as const;
const ARM_R = "armR" as const;
const ARM_L = "armL" as const;
const LEG_R = "legR" as const;
const LEG_L = "legL" as const;
const ALL_PARTS: PartName[] = ["head", "torso", "armR", "armL", "legR", "legL"];
const SIDE_FACES: FaceName[] = ["front", "back", "left", "right"];

function fillBase(paint: SkinPainter, colour: string): void {
  for (const part of ALL_PARTS) paint.fill(part, "all", colour);
}

function armBand(paint: SkinPainter, part: PartName, y: number, h: number, colour: string, insetX = 0): void {
  for (const face of SIDE_FACES) {
    const width = face === "front" || face === "back" ? 4 : 4;
    paint.rect(part, face, insetX, y, width - insetX * 2, h, colour);
  }
}

/** Generic block face: eyes, brows, nose and mouth are all texels. */
interface FaceSpec {
  skin: string;
  skinShade: string;
  hair: string;
  hairShade: string;
  brow: string;
  eye: string;
  eyeWhite: string;
  mouth: string;
  jaw?: string;
  smile?: boolean;
  mustache?: string;
  glasses?: boolean;
  goggles?: boolean;
  age?: number;
  hairline?: number;
  seed: number;
}

function paintFace(paint: SkinPainter, spec: FaceSpec): void {
  // hair volume on top, back and sides
  paint.fill(HEAD, "top", spec.hair);
  paint.fill(HEAD, "back", spec.hair);
  // profile faces: hair cap, hair at the back of the skull, skin at cheek and jaw, one ear
  for (const side of ["left", "right"] as FaceName[]) {
    paint.fill(HEAD, side, spec.skin);
    paint.rect(HEAD, side, 0, 0, 8, 2, spec.hair);
    // hair wraps both the temple and the back of the skull, whichever way the UV runs
    paint.rect(HEAD, side, 0, 2, 2, 4, spec.hair);
    paint.rect(HEAD, side, 6, 2, 2, 4, spec.hair);
    paint.px(HEAD, side, 1, 2, spec.hairShade);
    paint.px(HEAD, side, 6, 2, spec.hairShade);
    paint.px(HEAD, side, 0, 6, spec.hairShade);
    paint.px(HEAD, side, 7, 6, spec.hairShade);
    paint.px(HEAD, side, 1, 6, spec.hairShade);
    paint.rect(HEAD, side, 3, 3, 2, 2, spec.skinShade);
    paint.px(HEAD, side, 4, 4, spec.skin);
    paint.px(HEAD, side, 3, 5, spec.skinShade);
    paint.rect(HEAD, side, 2, 7, 4, 1, spec.jaw ?? spec.skinShade);
  }
  paint.rect(HEAD, "back", 0, 6, 8, 2, spec.skinShade);
  paint.rect(HEAD, "front", 0, 0, 8, 1, spec.hair);
  paint.px(HEAD, "front", 0, 1, spec.hair);
  paint.px(HEAD, "front", 7, 1, spec.hair);
  if ((spec.hairline ?? 0) > 0) {
    // greying / receding temples
    paint.px(HEAD, "front", 1, 1, spec.hairShade);
    paint.px(HEAD, "front", 6, 1, spec.hairShade);
  }
  // brows
  paint.rect(HEAD, "front", 1, 2, 2, 1, spec.brow);
  paint.rect(HEAD, "front", 5, 2, 2, 1, spec.brow);
  // eyes
  paint.rect(HEAD, "front", 1, 3, 2, 1, spec.eyeWhite);
  paint.rect(HEAD, "front", 5, 3, 2, 1, spec.eyeWhite);
  paint.px(HEAD, "front", 2, 3, spec.eye);
  paint.px(HEAD, "front", 5, 3, spec.eye);
  // nose
  paint.px(HEAD, "front", 3, 4, spec.skinShade);
  paint.px(HEAD, "front", 4, 4, spec.skinShade);
  paint.px(HEAD, "front", 3, 5, spec.skinShade);
  // cheeks / jaw
  paint.px(HEAD, "front", 0, 5, spec.skinShade);
  paint.px(HEAD, "front", 7, 5, spec.skinShade);
  paint.rect(HEAD, "front", 0, 7, 8, 1, spec.jaw ?? spec.skinShade);
  // mouth
  paint.rect(HEAD, "front", 2, 6, 4, 1, spec.mouth);
  if (spec.smile) {
    paint.px(HEAD, "front", 1, 5, spec.mouth);
    paint.px(HEAD, "front", 6, 5, spec.mouth);
  } else {
    paint.px(HEAD, "front", 1, 6, spec.skinShade);
    paint.px(HEAD, "front", 6, 6, spec.skinShade);
  }
  if (spec.mustache) {
    paint.rect(HEAD, "front", 2, 5, 4, 1, spec.mustache);
    paint.px(HEAD, "front", 1, 5, spec.mustache);
    paint.px(HEAD, "front", 6, 5, spec.mustache);
  }
  if (spec.age) {
    // crow's feet and forehead line
    paint.px(HEAD, "front", 0, 4, spec.skinShade);
    paint.px(HEAD, "front", 7, 4, spec.skinShade);
    paint.px(HEAD, "front", 1, 1, spec.skinShade);
    paint.px(HEAD, "front", 6, 1, spec.skinShade);
    if (spec.age > 1) {
      paint.px(HEAD, "front", 3, 1, spec.skinShade);
      paint.px(HEAD, "front", 4, 1, spec.skinShade);
    }
  }
  if (spec.glasses) {
    const frame = "#3a2a1b";
    paint.px(HEAD, "front", 1, 4, frame);
    paint.px(HEAD, "front", 2, 4, frame);
    paint.px(HEAD, "front", 5, 4, frame);
    paint.px(HEAD, "front", 6, 4, frame);
    paint.px(HEAD, "front", 0, 3, frame);
    paint.px(HEAD, "front", 7, 3, frame);
    paint.px(HEAD, "front", 3, 3, frame);
    paint.px(HEAD, "front", 4, 3, frame);
    paint.px(HEAD, "front", 1, 3, "#c7d7d9");
    paint.px(HEAD, "front", 6, 3, "#c7d7d9");
    paint.px(HEAD, "front", 2, 3, spec.eye);
    paint.px(HEAD, "front", 5, 3, spec.eye);
  }
  if (spec.goggles) {
    const frame = "#22282c";
    paint.rect(HEAD, "front", 0, 2, 3, 1, frame);
    paint.rect(HEAD, "front", 5, 2, 3, 1, frame);
    paint.px(HEAD, "front", 0, 4, frame);
    paint.px(HEAD, "front", 1, 4, frame);
    paint.px(HEAD, "front", 2, 4, frame);
    paint.px(HEAD, "front", 5, 4, frame);
    paint.px(HEAD, "front", 6, 4, frame);
    paint.px(HEAD, "front", 7, 4, frame);
    paint.px(HEAD, "front", 3, 3, frame);
    paint.px(HEAD, "front", 4, 3, frame);
    for (const x of [1, 2, 5, 6]) {
      paint.px(HEAD, "front", x, 3, x === 1 || x === 6 ? "#9fd3d6" : "#c8eceb");
    }
    paint.px(HEAD, "front", 2, 3, "#233238");
    paint.px(HEAD, "front", 5, 3, "#233238");
    paint.px(HEAD, "front", 1, 3, "#d9f3f1");
    paint.px(HEAD, "front", 6, 3, "#d9f3f1");
  }
}

function shadeColour(hex: string, amount = -0.18): string {
  const c = new THREE.Color(hex);
  const hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl);
  c.setHSL(hsl.h, hsl.s, Math.max(0, Math.min(1, hsl.l * (1 + amount))));
  return `#${c.getHexString()}`;
}

/* ------------------------------------------------------------------ */
/* body sheets                                                         */
/* ------------------------------------------------------------------ */

const bodyTextures = new Map<string, THREE.Texture>();

interface BodySpec extends FaceSpec {
  key: string;
  armTone?: string;
}

const BODY_SPECS: BodySpec[] = [
  {
    key: "zhang",
    skin: "#c8946d",
    skinShade: "#a67856",
    hair: "#18191c",
    hairShade: "#101114",
    brow: "#151515",
    eye: "#1d1a17",
    eyeWhite: "#ece6da",
    mouth: "#8b5748",
    jaw: "#b68460",
    seed: 3,
  },
  {
    key: "zhangGoggles",
    skin: "#c8946d",
    skinShade: "#a67856",
    hair: "#18191c",
    hairShade: "#101114",
    brow: "#151515",
    eye: "#1d1a17",
    eyeWhite: "#ece6da",
    mouth: "#8b5748",
    jaw: "#b68460",
    goggles: true,
    seed: 3,
  },
  {
    key: "collector",
    skin: "#d4a57f",
    skinShade: "#b18561",
    hair: "#6d6862",
    hairShade: "#918b83",
    brow: "#5b5045",
    eye: "#2a2118",
    eyeWhite: "#f0e8d8",
    mouth: "#8e5345",
    jaw: "#b98b68",
    smile: true,
    glasses: true,
    age: 1,
    hairline: 1,
    seed: 7,
  },
  {
    key: "chang",
    skin: "#bd8a64",
    skinShade: "#9a6d4e",
    hair: "#8a8b8d",
    hairShade: "#b9babb",
    brow: "#6c6d70",
    eye: "#211c18",
    eyeWhite: "#e8e1d4",
    mouth: "#7d4b3e",
    jaw: "#a77858",
    mustache: "#9a9b9d",
    age: 2,
    hairline: 1,
    seed: 13,
  },
  {
    key: "crowdA",
    skin: "#d0a07a",
    skinShade: "#ad8160",
    hair: "#26201c",
    hairShade: "#1a1512",
    brow: "#1d1814",
    eye: "#1f1a17",
    eyeWhite: "#eee8dc",
    mouth: "#8f5a4c",
    jaw: "#ba8a67",
    seed: 21,
  },
  {
    key: "crowdB",
    skin: "#b9815c",
    skinShade: "#956545",
    hair: "#171614",
    hairShade: "#0f0e0d",
    brow: "#141210",
    eye: "#1a1512",
    eyeWhite: "#e9e2d6",
    mouth: "#7f4c3f",
    jaw: "#a57150",
    seed: 27,
  },
  {
    key: "crowdC",
    skin: "#e0b28c",
    skinShade: "#bd9069",
    hair: "#4a3a2d",
    hairShade: "#33271e",
    brow: "#3d2e22",
    eye: "#27201b",
    eyeWhite: "#f1ebdf",
    mouth: "#996253",
    jaw: "#c99a74",
    smile: true,
    seed: 31,
  },
  {
    key: "crowdD",
    skin: "#a97450",
    skinShade: "#855737",
    hair: "#121212",
    hairShade: "#0b0b0c",
    brow: "#111111",
    eye: "#171412",
    eyeWhite: "#e5dfd2",
    mouth: "#744439",
    jaw: "#966443",
    seed: 37,
  },
];

function bodyTextureFor(spec: BodySpec): THREE.Texture {
  const existing = bodyTextures.get(spec.key);
  if (existing) return existing;
  const skin = createSkin((paint) => {
    fillBase(paint, spec.skin);
    paintFace(paint, spec);
    // subtle weave / skin variation
    paint.grain(HEAD, "all", 0.035, spec.seed + 1);
    paint.grain(TORSO, "all", 0.04, spec.seed + 2);
    paint.grain(ARM_R, "all", 0.045, spec.seed + 3);
    paint.grain(ARM_L, "all", 0.045, spec.seed + 4);
    paint.grain(LEG_R, "all", 0.04, spec.seed + 5);
    paint.grain(LEG_L, "all", 0.04, spec.seed + 6);
    // darker hands
    for (const arm of [ARM_R, ARM_L]) {
      paint.rect(arm, "front", 0, 10, 4, 2, spec.skinShade);
      paint.rect(arm, "back", 0, 10, 4, 2, spec.skinShade);
    }
  });
  bodyTextures.set(spec.key, skin.texture);
  return skin.texture;
}

for (const spec of BODY_SPECS) bodyTextureFor(spec);

/* ------------------------------------------------------------------ */
/* clothing sheets                                                     */
/* ------------------------------------------------------------------ */

const clothesTextures = new Map<string, THREE.Texture>();
type ClothesPainter = (paint: SkinPainter) => void;

function clothes(key: string, draw: ClothesPainter): THREE.Texture {
  const existing = clothesTextures.get(key);
  if (existing) return existing;
  const skin = createSkin(draw, { transparent: true });
  clothesTextures.set(key, skin.texture);
  return skin.texture;
}

function fillSuit(paint: SkinPainter, colour: string): void {
  for (const part of ALL_PARTS) paint.fill(part, "all", colour);
}

function trousersAndBoots(paint: SkinPainter, trousers: string, shoes: string, shade: string): void {
  for (const leg of [LEG_R, LEG_L]) {
    paint.fill(leg, "all", trousers);
    paint.fill(leg, "front", shade);
    paint.fill(leg, "back", shade);
    paint.fill(leg, "left", shade);
    paint.fill(leg, "right", shade);
    for (const face of ["front", "back", "left", "right"] as FaceName[]) {
      paint.rect(leg, face, 0, 9, 4, 3, shoes);
    }
    paint.rect(leg, "front", 0, 11, 4, 1, "#0e0f11");
    paint.rect(leg, "front", 1, 3, 2, 1, shade);
  }
}

function coatTorso(
  paint: SkinPainter,
  base: string,
  shade: string,
  highlight: string,
  options: { doubleBreasted?: boolean; belt?: string; buckle?: string; coat?: boolean; ribbons?: boolean; tabs?: string; strip?: string } = {},
): void {
  paint.fill(TORSO, "all", base);
  paint.fill(TORSO, "back", shade);
  paint.fill(TORSO, "left", shade);
  paint.fill(TORSO, "right", shade);
  paint.rect(TORSO, "front", 0, 0, 8, 1, shade);
  // collar
  paint.rect(TORSO, "front", 1, 0, 2, 2, shade);
  paint.rect(TORSO, "front", 5, 0, 2, 2, shade);
  paint.rect(TORSO, "front", 3, 0, 2, 2, options.coat ? highlight : "#d8d1c2");
  if (options.tabs) {
    paint.rect(TORSO, "front", 1, 0, 2, 1, options.tabs);
    paint.rect(TORSO, "front", 5, 0, 2, 1, options.tabs);
  }
  // front seam and buttons
  paint.rect(TORSO, "front", 3, 2, 1, 10, shade);
  const buttonRows = options.doubleBreasted ? [3, 5, 7, 9] : [3, 6, 9];
  for (const y of buttonRows) {
    for (const x of options.doubleBreasted ? [2, 5] : [4]) {
      paint.px(TORSO, "front", x, y, options.buckle ?? "#c9a25a");
    }
  }
  if (options.coat) {
    // lapels
    paint.rect(TORSO, "front", 1, 2, 1, 4, shade);
    paint.rect(TORSO, "front", 6, 2, 1, 4, shade);
    // pockets
    paint.rect(TORSO, "front", 1, 7, 2, 2, shade);
    paint.rect(TORSO, "front", 5, 7, 2, 2, shade);
    paint.px(TORSO, "front", 1, 7, buttonRows[0] !== undefined ? "#9c8457" : base);
  }
  if (options.strip) {
    paint.rect(TORSO, "front", 0, 6, 8, 1, options.strip);
    paint.rect(TORSO, "back", 0, 6, 8, 1, options.strip);
  }
  if (options.ribbons) {
    const colours = ["#b4473a", "#d5a94b", "#3d7f9c", "#6c8e54", "#c9c1a8", "#8e5a9c"];
    for (let i = 0; i < 6; i++) paint.px(TORSO, "front", 1 + (i % 3), 4 + Math.floor(i / 3), colours[i]!);
    paint.px(TORSO, "front", 6, 2, "#d5b25e");
    paint.px(TORSO, "front", 6, 3, "#d5b25e");
  }
  if (options.belt) {
    paint.rect(TORSO, "front", 0, 8, 8, 1, options.belt);
    paint.rect(TORSO, "back", 0, 8, 8, 1, options.belt);
    paint.rect(TORSO, "left", 0, 8, 4, 1, options.belt);
    paint.rect(TORSO, "right", 0, 8, 4, 1, options.belt);
    paint.rect(TORSO, "front", 3, 8, 2, 1, "#b58c4a");
  }
  // shoulder boards (top of torso)
  paint.rect(TORSO, "top", 0, 0, 8, 4, shade);
  paint.rect(TORSO, "top", 0, 1, 2, 1, "#c9a25a");
  paint.rect(TORSO, "top", 6, 1, 2, 1, "#c9a25a");
  // back seam
  paint.rect(TORSO, "back", 3, 2, 1, 8, base);
}

function coatArms(paint: SkinPainter, base: string, shade: string, cuff: string, accent?: string): void {
  for (const arm of [ARM_R, ARM_L]) {
    paint.fill(arm, "all", base);
    paint.fill(arm, "left", shade);
    paint.fill(arm, "right", shade);
    for (const face of ["front", "back"] as FaceName[]) {
      paint.rect(arm, face, 0, 0, 4, 1, shade);
      paint.rect(arm, face, 0, 10, 4, 2, cuff);
      paint.rect(arm, face, 0, 3, 4, 1, accent ?? shade);
    }
  }
}

/* --- Zhang Beihai's many costumes --- */

clothes("zhangOvercoat", (paint) => {
  coatTorso(paint, "#28323b", "#1a2229", "#394653", { coat: true, belt: "#12171c", buckle: "#b58c4a" });
  coatArms(paint, "#28323b", "#1a2229", "#13191f", "#3d4b59");
  trousersAndBoots(paint, "#202830", "#101214", "#161c22");
  paint.grain(TORSO, "all", 0.05, 11);
  paint.grain(ARM_R, "all", 0.05, 12);
  paint.grain(ARM_L, "all", 0.05, 13);
});

clothes("zhangUniform", (paint) => {
  coatTorso(paint, "#192943", "#101b2e", "#263b5d", { doubleBreasted: true, belt: "#0b0e14", ribbons: true, tabs: "#b1473f" });
  coatArms(paint, "#192943", "#101b2e", "#0c121d", "#c9a25a");
  paint.rect(ARM_R, "front", 0, 1, 1, 2, "#c9a25a");
  paint.rect(ARM_L, "front", 0, 1, 1, 2, "#c9a25a");
  trousersAndBoots(paint, "#151f31", "#0c0d10", "#0d1422");
  paint.grain(TORSO, "all", 0.04, 21);
});

clothes("zhangWork", (paint) => {
  // teal work jacket over dark trousers
  coatTorso(paint, "#27525a", "#17343b", "#346b73", { strip: "#c7d7d5" });
  paint.rect(TORSO, "front", 1, 3, 2, 2, "#17343b");
  paint.rect(TORSO, "front", 4, 2, 2, 1, "#d8a84e");
  paint.rect(TORSO, "front", 5, 8, 2, 2, "#17343b");
  coatArms(paint, "#27525a", "#17343b", "#1c2a2e", "#c7d7d5");
  trousersAndBoots(paint, "#252c33", "#3a2a1d", "#1b2126");
  paint.grain(TORSO, "all", 0.045, 31);
  paint.grain(ARM_R, "all", 0.045, 32);
});

clothes("zhangBasement", (paint) => {
  // charcoal knit, olive field vest
  coatTorso(paint, "#3a3c31", "#282a22", "#4b4e3f", { coat: true });
  paint.rect(TORSO, "front", 3, 1, 1, 11, "#23252a");
  paint.rect(TORSO, "front", 1, 2, 2, 5, "#44473a");
  paint.rect(TORSO, "front", 5, 2, 2, 5, "#44473a");
  coatArms(paint, "#2b2d31", "#202226", "#1a1c20", "#393c40");
  trousersAndBoots(paint, "#282828", "#1a1614", "#1c1c1c");
  paint.grain(TORSO, "all", 0.05, 41);
  paint.grain(ARM_R, "all", 0.05, 42);
});

/* --- collector --- */

clothes("collectorClothes", (paint) => {
  // cream shirt and brown cardigan
  paint.fill(TORSO, "all", "#8a5731");
  paint.fill(TORSO, "left", "#68401f");
  paint.fill(TORSO, "right", "#68401f");
  paint.fill(TORSO, "back", "#7a4b2a");
  paint.rect(TORSO, "front", 3, 0, 2, 8, "#d8cbb0");
  paint.rect(TORSO, "front", 3, 8, 2, 4, "#6e4628");
  paint.rect(TORSO, "front", 0, 0, 2, 2, "#6e4628");
  paint.rect(TORSO, "front", 6, 0, 2, 2, "#6e4628");
  for (const y of [2, 4, 6]) paint.px(TORSO, "front", 4, y, "#3d2a1c");
  paint.rect(TORSO, "front", 1, 7, 2, 2, "#6e4628");
  paint.rect(TORSO, "front", 5, 7, 2, 2, "#6e4628");
  paint.rect(TORSO, "front", 0, 10, 8, 2, "#a0663c");
  paint.rect(TORSO, "back", 0, 10, 8, 2, "#8b5a33");
  paint.rect(TORSO, "top", 0, 0, 8, 4, "#7d4c2b");
  for (const arm of [ARM_R, ARM_L]) {
    paint.fill(arm, "all", "#875530");
    paint.fill(arm, "left", "#68401f");
    paint.fill(arm, "right", "#68401f");
    for (const face of ["front", "back"] as FaceName[]) {
      paint.rect(arm, face, 0, 4, 4, 2, "#5d3a1f");
      paint.rect(arm, face, 0, 10, 4, 2, "#6f4627");
    }
  }
  trousersAndBoots(paint, "#3c342c", "#5b3d29", "#2c2620");
  paint.grain(TORSO, "all", 0.055, 51);
  paint.grain(ARM_R, "all", 0.055, 52);
  paint.grain(ARM_L, "all", 0.055, 53);
});

/* --- Chang Weisi --- */

clothes("changUniform", (paint) => {
  coatTorso(paint, "#142238", "#0d1626", "#213553", {
    doubleBreasted: true,
    belt: "#090c12",
    ribbons: true,
    tabs: "#a13d36",
  });
  // star-like chest decoration
  paint.rect(TORSO, "front", 5, 1, 1, 2, "#d9b463");
  paint.px(TORSO, "front", 5, 2, "#a1342c");
  // gold aiguillette on the right chest
  for (let i = 0; i < 4; i++) paint.px(TORSO, "front", 6 - (i > 1 ? 1 : 0), 3 + i, "#d6b061");
  coatArms(paint, "#142238", "#0d1626", "#0a101a", "#d6b061");
  paint.rect(ARM_R, "front", 0, 2, 1, 3, "#d6b061");
  paint.rect(ARM_L, "front", 0, 2, 1, 3, "#d6b061");
  trousersAndBoots(paint, "#121c2c", "#0b0c0e", "#0b121e");
  paint.grain(TORSO, "all", 0.04, 61);
});

/* --- space suits --- */

export const SUIT_ACCENTS = {
  zhang: 0xe17a32,
  blue: 0x3e7fc0,
  teal: 0x47a08a,
  gold: 0xc9a04a,
  violet: 0x8a6db8,
  red: 0xb8543f,
  steel: 0x6c8ea8,
} as const;
export type SuitAccentName = keyof typeof SUIT_ACCENTS;
export type VisorMode = "clear" | "opaque" | "cracked";

const suitCache = new Map<string, THREE.Texture>();

export function suitTexture(accentIn: SuitAccentName | number, mode: VisorMode = "opaque", seed = 1): THREE.Texture {
  const accentHex = typeof accentIn === "number" ? accentIn : SUIT_ACCENTS[accentIn];
  const accent = `#${accentHex.toString(16).padStart(6, "0")}`;
  const key = `suit-${accentHex}-${mode}-${seed}`;
  const existing = suitCache.get(key);
  if (existing) return existing;
  const base = seed % 2 === 0 ? "#dedfd9" : "#e6e6df";
  const shade = "#aeb4b4";
  const joint = "#6e767e";
  const boot = "#454c54";
  const tex = clothes(key, (paint) => {
    fillSuit(paint, base);
    // soil / wear
    paint.grain(TORSO, "all", 0.04, seed * 7 + 1);
    paint.grain(ARM_R, "all", 0.045, seed * 7 + 2);
    paint.grain(ARM_L, "all", 0.045, seed * 7 + 3);
    paint.grain(LEG_R, "all", 0.05, seed * 7 + 4);
    paint.grain(LEG_L, "all", 0.05, seed * 7 + 5);
    // torso: shoulder yoke, chest control unit, hoses
    paint.rect(TORSO, "front", 0, 0, 8, 1, accent);
    paint.rect(TORSO, "back", 0, 0, 8, 1, accent);
    paint.rect(TORSO, "left", 0, 0, 4, 1, accent);
    paint.rect(TORSO, "right", 0, 0, 4, 1, accent);
    paint.rect(TORSO, "front", 0, 1, 1, 3, accent);
    paint.rect(TORSO, "front", 7, 1, 1, 3, accent);
    paint.rect(TORSO, "front", 1, 8, 6, 1, shade);
    paint.rect(TORSO, "front", 0, 10, 8, 2, joint);
    paint.rect(TORSO, "back", 0, 10, 8, 2, joint);
    paint.rect(TORSO, "back", 1, 2, 6, 6, "#b8bdc0");
    paint.rect(TORSO, "back", 2, 3, 4, 1, accent);
    // chest pack
    paint.rect(TORSO, "front", 2, 3, 4, 3, "#4b555f");
    paint.rect(TORSO, "front", 3, 4, 1, 1, "#7fe6ff");
    paint.px(TORSO, "front", 4, 4, accent);
    paint.px(TORSO, "front", 4, 5, "#ffbe5a");
    paint.px(TORSO, "front", 3, 5, "#a9d8e6");
    paint.rect(TORSO, "front", 2, 2, 4, 1, "#2e363f");
    paint.px(TORSO, "front", 6, 2, "#7fe6ff");
    paint.px(TORSO, "front", 5, 7, "#f1e6cf"); // name tag
    paint.px(TORSO, "front", 6, 7, "#f1e6cf");
    paint.rect(TORSO, "front", 1, 6, 1, 1, "#c74a3e");
    // arms
    for (const arm of [ARM_R, ARM_L]) {
      for (const face of SIDE_FACES) {
        paint.rect(arm, face, 0, 0, 4, 1, accent);
        if (face === "front" || face === "back") {
          paint.rect(arm, face, 0, 7, 4, 1, shade);
          paint.rect(arm, face, 0, 8, 4, 2, joint);
          paint.rect(arm, face, 0, 10, 4, 2, "#384047");
          paint.rect(arm, face, 1, 10, 2, 1, accent);
        }
      }
    }
    paint.rect(ARM_R, "front", 1, 3, 2, 2, "#41546e");
    paint.rect(ARM_L, "front", 1, 3, 2, 2, "#41546e");
    // legs
    for (const leg of [LEG_R, LEG_L]) {
      for (const face of ["front", "back", "left", "right"] as FaceName[]) {
        paint.rect(leg, face, 0, 5, 4, 1, shade);
        paint.rect(leg, face, 0, 9, 4, 3, boot);
      }
      paint.rect(leg, "front", 0, 11, 4, 1, "#262b30");
      paint.rect(leg, "front", 1, 2, 2, 2, "#cfd2cc");
    }
    paint.rect(LEG_R, "left", 1, 3, 2, 1, accent);
    // helmet
    paint.fill(HEAD, "all", base);
    paint.grain(HEAD, "all", 0.025, seed * 7 + 8);
    paint.rect(HEAD, "top", 0, 2, 8, 4, accent);
    paint.rect(HEAD, "top", 0, 0, 8, 2, "#c5c9c7");
    paint.rect(HEAD, "back", 0, 6, 8, 2, joint);
    paint.rect(HEAD, "left", 0, 7, 8, 1, joint);
    paint.rect(HEAD, "right", 0, 7, 8, 1, joint);
    paint.rect(HEAD, "front", 2, 0, 4, 1, "#f4f3ee");
    paint.px(HEAD, "front", 0, 1, joint);
    paint.px(HEAD, "front", 7, 1, joint);
    paint.rect(HEAD, "front", 0, 6, 8, 2, "#d3d5cf");
    paint.px(HEAD, "front", 0, 5, accent);
    paint.px(HEAD, "front", 7, 5, accent);
    if (mode === "opaque") {
      // closed, mirror-blue visor
      paint.rect(HEAD, "front", 1, 1, 6, 6, "#0d1c2c");
      paint.rect(HEAD, "front", 2, 2, 2, 1, "#2f5d82");
      paint.rect(HEAD, "front", 4, 2, 2, 2, "#3a719c");
      paint.rect(HEAD, "front", 2, 3, 1, 2, "#5c9bc0");
      paint.rect(HEAD, "front", 5, 3, 1, 3, "#1b3852");
      paint.rect(HEAD, "front", 1, 5, 2, 1, "#132a40");
      paint.px(HEAD, "front", 3, 6, "#69a9cc");
    } else {
      // open / transparent face window showing the body sheet beneath
      paint.erase(HEAD, "front", 1, 1, 6, 6);
      // leave a slim visor frame
      paint.rect(HEAD, "front", 1, 1, 1, 1, "#cdd1ce");
      paint.rect(HEAD, "front", 6, 1, 1, 1, "#cdd1ce");
      paint.rect(HEAD, "front", 1, 6, 1, 1, "#cdd1ce");
      paint.rect(HEAD, "front", 6, 6, 1, 1, "#cdd1ce");
      if (mode === "cracked") {
        // blood freezing on the inside of the visor, cracks in the faceplate
        paint.rect(HEAD, "front", 3, 2, 2, 4, "#8d1f25");
        paint.rect(HEAD, "front", 2, 3, 3, 3, "#b3262c");
        paint.rect(HEAD, "front", 5, 4, 1, 2, "#9b2027");
        paint.px(HEAD, "front", 1, 2, "#c53a3e");
        paint.px(HEAD, "front", 6, 3, "#c53a3e");
        paint.px(HEAD, "front", 2, 6, "#7a161c");
        paint.rect(HEAD, "front", 2, 3, 4, 1, "#e7ecec");
        paint.px(HEAD, "front", 4, 2, "#f4f7f7");
        paint.px(HEAD, "front", 4, 4, "#3a4a58");
        paint.rect(HEAD, "front", 5, 5, 1, 1, "#f4f7f7");
        paint.px(HEAD, "front", 1, 4, "#eef2f2");
        paint.px(HEAD, "front", 6, 2, "#eef2f2");
        paint.px(HEAD, "front", 3, 5, "#f4f7f7");
        // frosted breath around the edges
        paint.rect(HEAD, "front", 2, 1, 4, 1, "#dfe7e8");
        paint.rect(HEAD, "front", 2, 6, 4, 1, "#dfe7e8");
      }
    }
  });
  return tex;
}

export function getClothesTexture(key: string): THREE.Texture {
  const tex = clothesTextures.get(key);
  if (!tex) throw new Error(`Unknown clothes sheet: ${key}`);
  return tex;
}

/* ------------------------------------------------------------------ */
/* figures                                                             */
/* ------------------------------------------------------------------ */

export type BodyKey = "zhang" | "zhangGoggles" | "collector" | "chang" | "crowdA" | "crowdB" | "crowdC" | "crowdD";

export interface FigureOptions {
  heightM?: number;
  castShadow?: boolean;
}

export function makeFigure(bodyKey: BodyKey, clothesTexture: THREE.Texture | null, options: FigureOptions = {}): Figure {
  const body = bodyTextures.get(bodyKey);
  if (!body) throw new Error(`Unknown body sheet: ${bodyKey}`);
  return createFigure({
    body,
    clothes: clothesTexture,
    heightM: options.heightM ?? 1.8,
    arm: "classic",
    castShadow: options.castShadow ?? true,
  });
}

/** Create a block spacefarer: body, suit sheet and the standard life-support pack. */
export function makeSpaceFigure(
  bodyKey: BodyKey,
  accent: SuitAccentName | number,
  visor: VisorMode,
  packGeometry: THREE.BufferGeometry,
  packMaterial: THREE.Material,
  options: FigureOptions & { seed?: number; seedClothes?: number } = {},
): Figure {
  const figure = makeFigure(bodyKey, suitTexture(accent, visor, options.seedClothes ?? 1), {
    heightM: options.heightM ?? 1.8,
    castShadow: options.castShadow ?? false,
  });
  const pack = new THREE.Mesh(packGeometry, packMaterial);
  pack.castShadow = false;
  pack.receiveShadow = false;
  figure.anchors.back.add(pack);
  return figure;
}

/* ------------------------------------------------------------------ */
/* performance helpers                                                 */
/* ------------------------------------------------------------------ */

export function setPose(figure: Figure, pose: Pose): void {
  applyPose(figure, pose);
}

/** Face a figure at a world point while it stays planted at root.position. */
export function faceToward(figure: Figure, x: number, z: number): void {
  const dx = x - figure.root.position.x;
  const dz = z - figure.root.position.z;
  figure.root.rotation.y = Math.atan2(dx, dz);
}

export const SEATED: Pose = {
  lift: -4.2,
  legR: [-1.42, 0, 0.02],
  legL: [-1.42, 0, -0.02],
  hips: [0.04, 0, 0],
};

export function breath(time: number, amount = 0.02): Pose {
  return {
    neck: [Math.sin(time * 1.25) * amount, Math.sin(time * 0.42) * 0.08, 0],
    armR: [Math.sin(time * 1.25) * amount, 0, 0.05],
    armL: [-Math.sin(time * 1.25) * amount, 0, -0.05],
    lift: Math.sin(time * 1.25) * 0.08,
  };
}

export { ALL_PARTS, SIDE_FACES, TORSO, HEAD, ARM_R, ARM_L, LEG_R, LEG_L };
