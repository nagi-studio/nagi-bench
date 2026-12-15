import * as THREE from "three";
import { createSkin, type PartName, type SkinPainter, type Skin } from "@agentbench/voxel-kit";
import { mulberry32 } from "./util";

/* ————————————————————————————————————————————————————————————————
   Every character in this film is assembled by voxel-kit `createFigure`.
   Identity (faces, uniforms, suit details, cracks, blood, glove state)
   lives exclusively in these 64×64 body / clothing sheets.
   ———————————————————————————————————————————————————————————————— */

export interface SkinSet {
  body: THREE.Texture;
  clothes: THREE.Texture;
}

type Part = PartName;

const ALL: Part[] = ["head", "torso", "armR", "armL", "legR", "legL"];

/* ————————————————————— face vocabulary ————————————————————— */

export interface FaceCfg {
  skin: string;
  shade: string;
  rosy: string;
  hair: string;
  hairDark: string;
  brow: string;
  eye: string;
  lip: string;
  hairline?: "full" | "short" | "receding";
  glasses?: boolean;
  facialHair?: "none" | "mustache" | "beard" | "stubble";
  smile?: number;
  age?: number;
  faceWidth?: "normal" | "broad";
  stern?: boolean;
}

export const FACES: Record<string, FaceCfg> = {
  zhang: {
    skin: "#c39470",
    shade: "#a57757",
    rosy: "#b88362",
    hair: "#1b1d21",
    hairDark: "#101216",
    brow: "#3a2a22",
    eye: "#1b1613",
    lip: "#5f3a32",
    hairline: "short",
    smile: 0.1,
    age: 0.3,
    stern: false,
  },
  collector: {
    skin: "#d4a27d",
    shade: "#b2805f",
    rosy: "#cb8b77",
    hair: "#9b9a95",
    hairDark: "#6f6f6c",
    brow: "#797874",
    eye: "#2b211a",
    lip: "#9a5a4e",
    hairline: "short",
    smile: 0.9,
    age: 0.6,
  },
  chang: {
    skin: "#bd8c69",
    shade: "#9e7052",
    rosy: "#ad7661",
    hair: "#c9c8c1",
    hairDark: "#96958f",
    brow: "#676661",
    eye: "#231a14",
    lip: "#825046",
    hairline: "receding",
    smile: 0.05,
    age: 0.85,
    stern: true,
  },
  targetA: {
    skin: "#c69470",
    shade: "#a47758",
    rosy: "#b77d66",
    hair: "#b9b7b0",
    hairDark: "#85847f",
    brow: "#7c7b76",
    eye: "#221a15",
    lip: "#895247",
    hairline: "receding",
    glasses: true,
    smile: 0.15,
    age: 0.85,
  },
  targetB: {
    skin: "#b98663",
    shade: "#986a4e",
    rosy: "#ad735d",
    hair: "#3e3f42",
    hairDark: "#25262a",
    brow: "#222327",
    eye: "#1d1612",
    lip: "#7c4a42",
    hairline: "short",
    facialHair: "mustache",
    smile: 0.0,
    age: 0.7,
    faceWidth: "broad",
    stern: true,
  },
  targetC: {
    skin: "#c99874",
    shade: "#a77759",
    rosy: "#bb7f66",
    hair: "#24252a",
    hairDark: "#14151a",
    brow: "#18191d",
    eye: "#1c1511",
    lip: "#844c43",
    hairline: "short",
    facialHair: "beard",
    smile: 0.08,
    age: 0.5,
    stern: true,
  },
  officerA: {
    skin: "#c79672",
    shade: "#a67859",
    rosy: "#ba7e64",
    hair: "#1b1c20",
    hairDark: "#101115",
    brow: "#18191d",
    eye: "#1f1713",
    lip: "#8c5046",
    hairline: "short",
    smile: 0.1,
    age: 0.2,
  },
  officerB: {
    skin: "#d7a986",
    shade: "#b48668",
    rosy: "#c78e77",
    hair: "#2e2622",
    hairDark: "#1b1614",
    brow: "#241c18",
    eye: "#241a14",
    lip: "#9b5c50",
    hairline: "full",
    smile: 0.35,
    age: 0.15,
  },
  officerC: {
    skin: "#b98563",
    shade: "#966a4f",
    rosy: "#aa715b",
    hair: "#17181b",
    hairDark: "#0c0d10",
    brow: "#121317",
    eye: "#1b1310",
    lip: "#7e4a41",
    hairline: "full",
    smile: 0.2,
    age: 0.3,
  },
  officerD: {
    skin: "#cfa07d",
    shade: "#ad7f61",
    rosy: "#c28670",
    hair: "#4a3a30",
    hairDark: "#2c221b",
    brow: "#33261f",
    eye: "#201711",
    lip: "#915549",
    hairline: "full",
    smile: 0.3,
    age: 0.2,
  },
  officerE: {
    skin: "#c18e6c",
    shade: "#9f7054",
    rosy: "#b37660",
    hair: "#232327",
    hairDark: "#141418",
    brow: "#1a1a1e",
    eye: "#1d1512",
    lip: "#864c43",
    hairline: "short",
    smile: 0.25,
    age: 0.35,
  },
};

/** Paint an 8×8 head (plus hair on the other faces). */
function paintHead(p: SkinPainter, cfg: FaceCfg): void {
  p.fill("head", "all", cfg.skin);
  // sides & back hair
  p.fill("head", "top", cfg.hair);
  p.grain("head", "top", 0.08, 3);
  const backBottom = cfg.hairline === "receding" ? 2 : 4;
  for (let y = 0; y < backBottom; y++) p.rect("head", "back", 0, y, 8, 1, cfg.hair);
  for (let y = 0; y < backBottom; y++) {
    p.rect("head", "left", 0, y, 8, 1, cfg.hair);
    p.rect("head", "right", 0, y, 8, 1, cfg.hair);
  }
  // sideburn / ear hints
  p.rect("head", "left", 3, 4, 2, 2, cfg.shade);
  p.rect("head", "right", 3, 4, 2, 2, cfg.shade);

  // front hairline
  const hl = cfg.hairline ?? "short";
  if (hl === "receding") {
    p.rect("head", "front", 0, 0, 8, 1, cfg.hair);
    p.rect("head", "front", 0, 1, 1, 3, cfg.hair);
    p.rect("head", "front", 7, 1, 1, 3, cfg.hair);
    p.rect("head", "front", 1, 1, 1, 1, cfg.hairDark);
    p.rect("head", "front", 6, 1, 1, 1, cfg.hairDark);
  } else {
    p.rect("head", "front", 0, 0, 8, 2, cfg.hair);
    p.rect("head", "front", 0, 2, 1, 1, cfg.hair);
    p.rect("head", "front", 7, 2, 1, 1, cfg.hair);
    if (hl === "full") {
      p.rect("head", "front", 1, 2, 1, 1, cfg.hairDark);
      p.rect("head", "front", 6, 2, 1, 1, cfg.hairDark);
    }
  }
  // hair sheen
  p.px("head", "front", 2, 0, cfg.hairDark);
  p.px("head", "front", 5, 1, cfg.hairDark);

  // forehead lines for older faces
  if ((cfg.age ?? 0) > 0.45) {
    p.rect("head", "front", 2, 2, 4, 1, cfg.shade);
  }

  if (cfg.glasses) {
    // dark rectangular spectacles; bridge in the middle
    p.rect("head", "front", 0, 2, 1, 2, "#26262a");
    p.rect("head", "front", 3, 2, 2, 1, "#26262a");
    p.rect("head", "front", 7, 2, 1, 2, "#26262a");
    p.px("head", "front", 1, 2, "#3b3b40");
    p.px("head", "front", 6, 2, "#3b3b40");
  } else {
    // brows
    p.rect("head", "front", 1, 2, 2, 1, cfg.brow);
    p.rect("head", "front", 5, 2, 2, 1, cfg.brow);
    if ((cfg.age ?? 0) > 0.6) {
      p.px("head", "front", 1, 1, cfg.brow);
      p.px("head", "front", 6, 1, cfg.brow);
    }
  }

  // eyes — sharp dark eyes for the soldiers, brighter eyes for the civilians
  if (cfg.stern) {
    p.rect("head", "front", 1, 3, 2, 1, cfg.eye);
    p.rect("head", "front", 5, 3, 2, 1, cfg.eye);
  } else {
    p.px("head", "front", 1, 3, "#efe6d8");
    p.px("head", "front", 2, 3, cfg.eye);
    p.px("head", "front", 5, 3, cfg.eye);
    p.px("head", "front", 6, 3, "#efe6d8");
  }
  // lower eyelid / age
  if ((cfg.age ?? 0) > 0.6) {
    p.px("head", "front", 2, 4, cfg.shade);
    p.px("head", "front", 5, 4, cfg.shade);
  }

  // nose
  p.px("head", "front", 3, 4, cfg.shade);
  p.px("head", "front", 4, 4, cfg.shade);
  p.px("head", "front", 3, 3, cfg.skin);

  // cheeks
  p.px("head", "front", 0, 4, cfg.stern ? cfg.shade : cfg.rosy);
  p.px("head", "front", 7, 4, cfg.stern ? cfg.shade : cfg.rosy);

  const smile = cfg.smile ?? 0;
  if (cfg.facialHair === "mustache" || cfg.facialHair === "beard") {
    p.rect("head", "front", 2, 4, 4, 1, cfg.hairDark);
  }
  // mouth
  const lipRow = cfg.facialHair === "mustache" ? 5 : 5;
  if (smile > 0.5) {
    p.rect("head", "front", 2, lipRow, 4, 1, cfg.lip);
    p.px("head", "front", 1, lipRow - 1, cfg.lip);
    p.px("head", "front", 6, lipRow - 1, cfg.lip);
    p.px("head", "front", 1, lipRow, cfg.shade);
    p.px("head", "front", 6, lipRow, cfg.shade);
    p.rect("head", "front", 3, lipRow + 1, 2, 1, cfg.shade);
  } else {
    p.rect("head", "front", 3, lipRow, 2, 1, cfg.lip);
    p.px("head", "front", 2, lipRow, cfg.shade);
    p.px("head", "front", 5, lipRow, cfg.shade);
    if (smile > 0.15 && smile < 0.5) {
      p.px("head", "front", 2, lipRow, cfg.lip);
      p.px("head", "front", 5, lipRow, cfg.lip);
    }
  }

  if (cfg.facialHair === "beard") {
    p.rect("head", "front", 0, 5, 2, 2, cfg.hairDark);
    p.rect("head", "front", 6, 5, 2, 2, cfg.hairDark);
    p.rect("head", "front", 1, 6, 6, 1, cfg.hairDark);
    p.rect("head", "front", 2, 5, 1, 1, cfg.hairDark);
    p.rect("head", "front", 5, 5, 1, 1, cfg.hairDark);
  } else if (cfg.facialHair === "stubble") {
    p.rect("head", "front", 0, 6, 8, 1, cfg.shade);
  }
}

/** Paint the 6×6 face visible through a transparent EVA visor. */
function paintMiniVisorFace(p: SkinPainter, cfg: FaceCfg): void {
  const glass = "#13212b";
  p.rect("head", "front", 1, 1, 6, 6, glass);
  // rim pixels
  p.rect("head", "front", 1, 1, 6, 1, "#1b2c38");
  // hair
  for (let x = 1; x <= 6; x++) {
    if ((cfg.hairline ?? "short") === "receding" && x >= 2 && x <= 5) continue;
    p.px("head", "front", x, 1, cfg.hair);
  }
  // hairline / brow row 2
  p.px("head", "front", 1, 2, cfg.hair);
  p.px("head", "front", 6, 2, cfg.hair);
  p.px("head", "front", 2, 2, cfg.glasses ? cfg.skin : cfg.brow);
  p.px("head", "front", 5, 2, cfg.glasses ? cfg.skin : cfg.brow);
  p.px("head", "front", 3, 2, cfg.skin);
  p.px("head", "front", 4, 2, cfg.skin);
  // eyes row 3
  p.px("head", "front", 1, 3, cfg.glasses ? "#232327" : cfg.skin);
  p.px("head", "front", 2, 3, cfg.eye);
  p.px("head", "front", 3, 3, cfg.shade);
  p.px("head", "front", 4, 3, cfg.skin);
  p.px("head", "front", 5, 3, cfg.eye);
  p.px("head", "front", 6, 3, cfg.glasses ? "#232327" : cfg.skin);
  // nose / cheeks row 4
  p.px("head", "front", 1, 4, cfg.rosy);
  p.px("head", "front", 2, 4, cfg.skin);
  p.px("head", "front", 3, 4, cfg.shade);
  p.px("head", "front", 4, 4, cfg.shade);
  p.px("head", "front", 5, 4, cfg.skin);
  p.px("head", "front", 6, 4, cfg.rosy);
  // mouth row 5
  p.px("head", "front", 1, 5, cfg.skin);
  p.px("head", "front", 2, 5, cfg.facialHair === "mustache" || cfg.facialHair === "beard" ? cfg.hairDark : cfg.skin);
  p.px("head", "front", 3, 5, cfg.lip);
  p.px("head", "front", 4, 5, cfg.lip);
  p.px("head", "front", 5, 5, cfg.facialHair === "mustache" || cfg.facialHair === "beard" ? cfg.hairDark : cfg.skin);
  p.px("head", "front", 6, 5, cfg.skin);
  // chin row 6
  p.rect("head", "front", 1, 6, 6, 1, cfg.facialHair === "beard" ? cfg.hairDark : cfg.skin);
  if (cfg.facialHair === "beard") {
    p.px("head", "front", 3, 5, cfg.lip);
    p.px("head", "front", 4, 5, cfg.lip);
  }
  // glass sheen
  p.rect("head", "front", 1, 1, 1, 1, "#4f7488");
  p.px("head", "front", 2, 2, "#35566a");
  p.rect("head", "front", 6, 6, 1, 1, "#2a4354");
}

/** Opaque golden EVA visor: clean amber glass with a diagonal reflection and a tiny blue Earth glint. */
function paintOpaqueVisor(p: SkinPainter, accent = "#ffd58b"): void {
  const rows = [
    ["#f4c877", "#ffd992", "#f0bd68", "#d59742", "#b0742d", "#8d5a22"],
    ["#e2aa56", "#ffe6ad", "#ffd58b", "#d59640", "#a76c2a", "#75481b"],
    ["#c98e40", "#efc070", "#ffe3a6", "#e0a34a", "#ad702c", "#6c4118"],
    ["#a36c2c", "#cf9545", "#e7b25d", "#c68b3e", "#8f5923", "#563214"],
    ["#7c4f20", "#a16a2e", "#b97e35", "#9b652b", "#6f471d", "#3f2511"],
    ["#4f3116", "#6f461e", "#845424", "#6b421d", "#452912", "#2c1a0d"],
  ];
  for (let y = 1; y <= 6; y++) {
    for (let x = 1; x <= 6; x++) {
      p.px("head", "front", x, y, rows[y - 1][x - 1]);
    }
  }
  // a cool reflection of Earth in the lower right of the visor
  p.px("head", "front", 5, 5, "#3e6d8e");
  p.px("head", "front", 5, 4, "#79aac6");
  p.px("head", "front", 6, 5, "#294c66");
  // crisp glass sheen
  p.px("head", "front", 2, 1, accent);
  p.px("head", "front", 1, 2, accent);
  // dark rubber gasket edge
  p.rect("head", "front", 1, 1, 6, 1, "rgba(24,15,8,0.0)");
  p.px("head", "front", 1, 1, "#8f6a3a");
  p.px("head", "front", 6, 6, "#2a1a0e");
}

/** Cracked, blood-daubed visor after a meteor bullet impact. */
function paintCrackedVisor(p: SkinPainter, seed: number): void {
  const rng = mulberry32(seed * 193 + 7);
  p.rect("head", "front", 1, 1, 6, 6, "#8fa4ad");
  // glass shards
  for (let y = 1; y <= 6; y++) {
    for (let x = 1; x <= 6; x++) {
      const v = rng();
      p.px("head", "front", x, y, v < 0.25 ? "#c8d8df" : v < 0.55 ? "#7e939d" : v < 0.8 ? "#a9bcc4" : "#657a85");
    }
  }
  // fracture lines radiating from an impact point
  const ix = 3 + Math.floor(rng() * 2);
  const iy = 3 + Math.floor(rng() * 2);
  const dirs: Array<[number, number]> = [
    [1, 0],
    [0, 1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
    [-1, 0],
    [0, -1],
  ];
  for (const [dx, dy] of dirs) {
    let x = ix;
    let y = iy;
    if (rng() < 0.25) continue;
    for (let s = 0; s < 4; s++) {
      x += dx + (rng() < 0.35 ? (dy !== 0 ? (rng() < 0.5 ? 1 : -1) : 0) : 0);
      y += dy;
      if (x < 1 || x > 6 || y < 1 || y > 6) break;
      p.px("head", "front", x, y, rng() < 0.7 ? "#f1f6f7" : "#3a4b55");
    }
  }
  // dark impact pit
  p.rect("head", "front", ix, iy, 2, 1, "#3a1515");
  p.px("head", "front", ix, iy, "#140b0b");
  // blood frozen against the inside of the visor
  const blood = ["#9d1f1f", "#c0322d", "#751414", "#d2473c"];
  for (let i = 0; i < 9; i++) {
    const bx = 2 + Math.floor(rng() * 4);
    const by = 2 + Math.floor(rng() * 4);
    p.px("head", "front", bx, by, blood[Math.floor(rng() * blood.length)]);
    if (rng() < 0.55) p.px("head", "front", Math.min(6, bx + 1), by, blood[Math.floor(rng() * blood.length)]);
    if (rng() < 0.4) p.px("head", "front", bx, Math.min(6, by + 1), "#8e1a1a");
  }
}

/* ————————————————————— body base (under normal clothes) ————————————————————— */

function paintCivilianBody(p: SkinPainter, cfg: FaceCfg, shirt: string, pants: string): void {
  p.fill("torso", "all", shirt);
  p.fill("armR", "all", shirt);
  p.fill("armL", "all", shirt);
  p.fill("legR", "all", pants);
  p.fill("legL", "all", pants);
  paintHead(p, cfg);
}

/* ————————————————————— normal clothing ————————————————————— */

interface UniformCfg {
  coat: string;
  coatDark: string;
  pants: string;
  boots: string;
  trim: string;
  collar: string;
  buttons: string;
  shirt: string;
  ribbons?: boolean;
  tie?: boolean;
  knit?: boolean;
  cardigan?: boolean;
  flightSuit?: boolean;
  zip?: boolean;
  seed?: number;
}

function paintUniformClothes(p: SkinPainter, cfg: UniformCfg): void {
  const seed = cfg.seed ?? 1;
  // base fills
  p.fill("torso", "all", cfg.coat);
  p.fill("armR", "all", cfg.coat);
  p.fill("armL", "all", cfg.coat);
  p.fill("legR", "all", cfg.pants);
  p.fill("legL", "all", cfg.pants);
  p.grain("torso", "all", cfg.knit ? 0.12 : 0.055, seed);
  p.grain("armR", "all", cfg.knit ? 0.12 : 0.055, seed + 1);
  p.grain("armL", "all", cfg.knit ? 0.12 : 0.055, seed + 2);
  p.grain("legR", "all", 0.05, seed + 3);
  p.grain("legL", "all", 0.05, seed + 4);

  // shaded sides / back folds
  p.fill("torso", ["left", "right"], cfg.coatDark);
  p.rect("torso", "front", 0, 0, 1, 12, cfg.coatDark);
  p.rect("torso", "front", 7, 0, 1, 12, cfg.coatDark);
  p.rect("torso", "front", 1, 9, 6, 1, cfg.coatDark);

  // trousers: seams & boots
  for (const leg of ["legR", "legL"] as Part[]) {
    p.rect(leg, "front", 1, 1, 1, 8, cfg.coatDark);
    p.rect(leg, "back", 2, 1, 1, 8, cfg.coatDark);
    p.rect(leg, "front", 0, 9, 4, 3, cfg.boots);
    p.rect(leg, "back", 0, 9, 4, 3, cfg.boots);
    p.rect(leg, "left", 0, 9, 4, 3, cfg.boots);
    p.rect(leg, "right", 0, 9, 4, 3, cfg.boots);
    p.fill(leg, "bottom", cfg.boots);
    p.rect(leg, "front", 0, 9, 4, 1, cfg.trim);
  }

  // sleeves
  for (const arm of ["armR", "armL"] as Part[]) {
    p.fill(arm, "bottom", cfg.boots);
    p.rect(arm, "front", 0, 10, 4, 2, cfg.coatDark);
    p.rect(arm, "back", 0, 10, 4, 2, cfg.coatDark);
    p.rect(arm, "left", 0, 10, 4, 2, cfg.coatDark);
    p.rect(arm, "right", 0, 10, 4, 2, cfg.coatDark);
    // cuff trim
    p.rect(arm, "front", 0, 10, 4, 1, cfg.trim);
    p.rect(arm, "back", 0, 10, 4, 1, cfg.trim);
    // shoulder board (top) and sleeve top band
    p.rect(arm, "top", 0, 0, 4, 4, cfg.coatDark);
    p.rect(arm, "top", 1, 1, 2, 2, cfg.trim);
    p.rect(arm, "front", 0, 1, 4, 1, cfg.trim);
    p.rect(arm, "left", 0, 1, 4, 1, cfg.trim);
    p.rect(arm, "right", 0, 1, 4, 1, cfg.trim);
  }
  // left arm mission patch
  p.rect("armL", "left", 1, 4, 2, 2, cfg.trim);
  p.px("armL", "left", 1, 4, "#f0e6c8");
  p.rect("armL", "front", 1, 4, 1, 1, "#f0e6c8");

  // torso top: epaulettes
  p.rect("torso", "top", 1, 1, 2, 2, cfg.trim);
  p.rect("torso", "top", 5, 1, 2, 2, cfg.trim);
  p.rect("torso", "top", 3, 0, 2, 4, cfg.coat);
  // back yoke & seam
  p.rect("torso", "back", 0, 2, 8, 1, cfg.coatDark);
  p.rect("torso", "back", 4, 0, 1, 12, cfg.coatDark);
  p.rect("torso", "back", 1, 9, 6, 1, cfg.coatDark);
  p.rect("torso", "back", 2, 3, 4, 1, cfg.trim);

  // front details
  const f = "front" as const;
  if (cfg.cardigan) {
    // open cardigan over a warm shirt
    p.rect("torso", f, 2, 0, 4, 1, cfg.shirt);
    p.rect("torso", f, 2, 1, 4, 1, cfg.shirt);
    p.rect("torso", f, 3, 2, 2, 2, cfg.shirt);
    p.px("torso", f, 3, 4, cfg.shirt);
    p.rect("torso", f, 1, 0, 1, 12, cfg.coatDark);
    p.rect("torso", f, 6, 0, 1, 12, cfg.coatDark);
    // collar folds
    p.px("torso", f, 2, 0, cfg.shirt);
    p.px("torso", f, 5, 0, cfg.shirt);
    p.rect("torso", f, 4, 1, 1, 8, cfg.coatDark);
    for (let y = 2; y <= 8; y += 2) p.px("torso", f, 3, y, cfg.buttons);
    // cardigan pockets
    p.rect("torso", f, 1, 7, 2, 2, cfg.coatDark);
    p.rect("torso", f, 5, 7, 2, 2, cfg.coatDark);
    p.rect("torso", f, 1, 7, 2, 1, cfg.trim);
    p.rect("torso", f, 5, 7, 2, 1, cfg.trim);
    // knit ribbing at hem
    p.rect("torso", f, 0, 11, 8, 1, cfg.coatDark);
    p.rect("torso", "back", 0, 11, 8, 1, cfg.coatDark);
  } else {
    // shirt / collar V
    const vDepth = cfg.tie ? 4 : 3;
    for (let y = 0; y < vDepth; y++) {
      const half = Math.max(0, 2 - Math.floor(y / 2) - (y === vDepth - 1 ? 1 : 0));
      p.rect("torso", f, 4 - half - 1, y, half * 2 + 2, 1, cfg.shirt);
    }
    // collar tabs
    p.rect("torso", f, 2, 0, 2, 1, cfg.collar);
    p.rect("torso", f, 4, 0, 2, 1, cfg.collar);
    p.px("torso", f, 2, 0, cfg.buttons);
    p.px("torso", f, 5, 0, cfg.buttons);
    // lapels
    p.rect("torso", f, 2, 1, 1, 3, cfg.coatDark);
    p.rect("torso", f, 5, 1, 1, 3, cfg.coatDark);
    if (cfg.tie) {
      p.rect("torso", f, 3, 1, 2, 1, cfg.tie ? cfg.collar : cfg.coatDark);
      p.px("torso", f, 4, 2, cfg.buttons);
      p.rect("torso", f, 4, 2, 1, 2, cfg.coat);
    }
    if (cfg.zip) {
      p.rect("torso", f, 4, 0, 1, 8, cfg.coatDark);
      p.px("torso", f, 4, 1, cfg.trim);
      p.px("torso", f, 4, 3, cfg.trim);
      p.px("torso", f, 4, 5, cfg.trim);
      p.px("torso", f, 4, 7, cfg.trim);
      p.rect("torso", f, 5, 3, 2, 2, cfg.coatDark);
      p.rect("torso", f, 5, 3, 2, 1, cfg.trim);
    } else {
      for (let y = 2; y <= 7; y += 2) p.px("torso", f, 4, y, cfg.buttons);
    }
    // pockets
    p.rect("torso", f, 5, 5, 2, 2, cfg.coatDark);
    p.rect("torso", f, 5, 5, 2, 1, cfg.trim);
    p.rect("torso", f, 1, 5, 2, 2, cfg.coatDark);
    p.rect("torso", f, 1, 5, 2, 1, cfg.trim);
    if (cfg.ribbons) {
      const cols = ["#b5433a", "#d2aa4e", "#3e7fb1", "#e8e1cf", "#4d8d68"];
      for (let i = 0; i < 3; i++) p.rect("torso", f, 1, 2 + i, 2, 1, cols[i % cols.length]);
      p.rect("torso", f, 1, 2, 1, 1, "#f1e6c5");
      p.rect("torso", f, 2, 3, 1, 1, cols[1]);
    }
    // name tag
    p.rect("torso", f, 6, 3, 1, 1, "#e5dcc5");
    p.rect("torso", f, 5, 4, 2, 1, cfg.trim);
    // belt
    p.rect("torso", f, 0, 8, 8, 1, "#131518");
    p.rect("torso", f, 3, 8, 2, 1, cfg.buttons);
    p.rect("torso", "back", 0, 8, 8, 1, "#131518");
    p.rect("torso", "left", 0, 8, 4, 1, "#131518");
    p.rect("torso", "right", 0, 8, 4, 1, "#131518");
    // hem
    p.rect("torso", f, 0, 11, 8, 1, cfg.coatDark);
  }

  if (cfg.flightSuit) {
    // chest harness & zip pockets for the 30 trainees
    p.rect("torso", f, 1, 1, 2, 1, cfg.trim);
    p.rect("torso", f, 2, 2, 1, 4, cfg.coatDark);
    p.rect("torso", f, 5, 2, 1, 4, cfg.coatDark);
    p.rect("torso", f, 0, 8, 8, 1, cfg.coatDark);
    p.rect("torso", "back", 1, 3, 6, 2, cfg.trim);
    p.rect("torso", "back", 3, 5, 2, 4, cfg.coatDark);
  }
}

/* ————————————————————— EVA suit ————————————————————— */

interface EvaCfg {
  accent: string;
  accentDark: string;
  rank?: string;
  officer?: boolean;
  seed?: number;
}

function paintEvaBody(p: SkinPainter, visor: "opaque" | "cracked" | { face: FaceCfg }, seed = 1, visorAccent?: string): void {
  const suit = "#dde5e8";
  const suitShade = "#bcc9cf";
  // body is the inner layer visible only at the visor and un-gloved hand
  for (const part of ["torso", "armR", "armL", "legR", "legL"] as Part[]) {
    p.fill(part, "all", suit);
  }
  p.fill("armR", "all", suit);
  // thin inner glove in case the outer glove is removed
  p.rect("armR", "front", 0, 8, 4, 4, "#4b4f54");
  p.rect("armR", "back", 0, 8, 4, 4, "#3f4348");
  p.rect("armR", "left", 0, 8, 4, 4, "#454a4f");
  p.rect("armR", "right", 0, 8, 4, 4, "#3a3e43");
  p.fill("armR", "bottom", "#51565c");
  p.rect("armR", "front", 0, 9, 4, 1, "#6a6f74");
  // helmet shell
  p.fill("head", "all", suit);
  p.fill("head", "top", "#e9eff1");
  p.rect("head", "left", 0, 1, 2, 6, suitShade);
  p.rect("head", "right", 0, 1, 2, 6, suitShade);
  p.rect("head", "back", 0, 1, 8, 5, suitShade);
  // visor window 6×6
  if (visor === "opaque") paintOpaqueVisor(p, visorAccent);
  else if (visor === "cracked") paintCrackedVisor(p, seed);
  else paintMiniVisorFace(p, visor.face);
}

function paintEvaClothes(p: SkinPainter, cfg: EvaCfg, removedGlove = false): void {
  const suit = "#e3e9eb";
  const suitLight = "#f1f5f6";
  const suitShade = "#bfcdd4";
  const panel = "#2a3138";
  const seed = cfg.seed ?? 1;
  const acc = cfg.accent;
  const accD = cfg.accentDark;

  for (const part of ["torso", "armR", "armL", "legR", "legL"] as Part[]) {
    p.fill(part, "all", suit);
    p.grain(part, "all", 0.045, seed + part.length);
  }

  // helmet shell: white frame with a 6×6 visor window cut out of the front
  p.fill("head", "all", suitLight);
  p.grain("head", "all", 0.03, seed + 9);
  p.rect("head", "left", 1, 2, 6, 1, acc);
  p.rect("head", "right", 1, 2, 6, 1, acc);
  p.rect("head", "back", 2, 3, 4, 3, suitShade);
  p.rect("head", "back", 2, 4, 4, 1, suitShade);
  p.rect("head", "back", 3, 5, 2, 1, "#8fa0a8");
  p.rect("head", "top", 2, 2, 4, 4, suitShade);
  p.rect("head", "top", 3, 3, 2, 2, suitLight);
  for (let y = 1; y <= 6; y++) {
    for (let x = 1; x <= 6; x++) {
      p.erase("head", "front", x, y, 1, 1);
    }
  }
  p.px("head", "front", 0, 0, "#fff2c2");
  p.px("head", "front", 7, 0, "#fff2c2");

  // torso shading & suit seams
  p.fill("torso", ["left", "right"], suitShade);
  p.rect("torso", "front", 0, 0, 1, 12, suitShade);
  p.rect("torso", "front", 7, 0, 1, 12, suitShade);
  p.rect("torso", "back", 0, 0, 8, 2, suitShade);
  p.rect("torso", "back", 0, 10, 8, 2, suitShade);
  p.rect("torso", "top", 0, 0, 8, 4, suitLight);
  p.rect("torso", "top", 1, 1, 2, 2, acc);
  p.rect("torso", "top", 5, 1, 2, 2, acc);

  // chest control pack
  p.rect("torso", "front", 2, 2, 4, 5, panel);
  p.rect("torso", "front", 3, 3, 2, 1, "#9fe7ef");
  p.px("torso", "front", 3, 4, "#e6b35e");
  p.px("torso", "front", 4, 4, "#7fe0c2");
  p.px("torso", "front", 3, 5, "#7fe0c2");
  p.px("torso", "front", 4, 5, "#d9e0df");
  p.rect("torso", "front", 2, 6, 4, 1, "#181d22");
  // badge stripe & rank tab
  p.rect("torso", "front", 6, 2, 1, 3, acc);
  p.rect("torso", "front", 1, 2, 1, 2, cfg.rank ?? accD);
  p.rect("torso", "front", 6, 6, 1, 1, "#dfe6e8");

  // waist ring
  p.rect("torso", "front", 0, 8, 8, 1, panel);
  p.rect("torso", "front", 3, 8, 2, 1, acc);
  p.rect("torso", "back", 0, 8, 8, 1, panel);
  p.rect("torso", "left", 0, 8, 4, 1, panel);
  p.rect("torso", "right", 0, 8, 4, 1, panel);
  p.rect("torso", "front", 0, 11, 8, 1, suitShade);
  // life-support harness on the back
  p.rect("torso", "back", 1, 2, 1, 6, panel);
  p.rect("torso", "back", 6, 2, 1, 6, panel);

  // sleeves
  for (const arm of ["armR", "armL"] as Part[]) {
    for (const face of ["front", "back", "left", "right"] as const) {
      p.rect(arm, face, 0, 1, 4, 1, acc);
      p.rect(arm, face, 0, 4, 4, 1, suitShade);
      p.rect(arm, face, 0, 9, 4, 1, accD);
      p.rect(arm, face, 0, 10, 4, 2, suitShade);
    }
    p.fill(arm, "top", suitLight);
    p.rect(arm, "top", 1, 1, 2, 2, acc);
    p.fill(arm, "bottom", suitShade);
  }
  // shoulder patches
  p.rect("armL", "left", 1, 3, 2, 2, acc);
  p.px("armL", "left", 1, 3, "#f4f1e4");
  p.rect("armR", "right", 1, 3, 2, 2, cfg.rank ?? accD);
  p.px("armR", "right", 2, 4, "#f4f1e4");
  if (cfg.rank) {
    p.rect("armR", "front", 0, 2, 4, 1, cfg.rank);
    p.rect("armR", "left", 0, 2, 4, 1, cfg.rank);
  }

  // legs
  for (const leg of ["legR", "legL"] as Part[]) {
    for (const face of ["front", "back", "left", "right"] as const) {
      p.rect(leg, face, 0, 4, 4, 1, suitShade);
      p.rect(leg, face, 0, 2, 4, 1, accD);
    }
    p.rect(leg, "front", 1, 5, 2, 2, panel);
    p.rect(leg, "front", 1, 5, 2, 1, accD);
    for (const face of ["front", "back", "left", "right"] as const) {
      p.rect(leg, face, 0, 9, 4, 3, face === "back" ? "#95a3aa" : "#a9b6bd");
      p.rect(leg, face, 0, 11, 4, 1, panel);
    }
    p.fill(leg, "bottom", panel);
  }

  if (removedGlove) {
    // strip the outer glove from the right hand — the dark inner glove on the
    // body sheet shows through instead.
    for (const face of ["front", "back", "left", "right"] as const) {
      p.erase("armR", face, 0, 8, 4, 4);
    }
    p.clear("armR", "bottom");
  }
}

/* ————————————————————— factories with cache ————————————————————— */

interface CachedSet extends SkinSet {
  bodySkin: Skin;
  clothesSkin: Skin;
}

const setCache = new Map<string, CachedSet>();

function makeSet(key: string, bodyDraw: (p: SkinPainter) => void, clothesDraw: (p: SkinPainter) => void): CachedSet {
  const hit = setCache.get(key);
  if (hit) return hit;
  const bodySkin = createSkin(bodyDraw);
  const clothesSkin = createSkin(clothesDraw, { transparent: true });
  const set: CachedSet = { body: bodySkin.texture, clothes: clothesSkin.texture, bodySkin, clothesSkin };
  setCache.set(key, set);
  return set;
}

export function zhangSurfaceSkins(): SkinSet {
  return makeSet(
    "zhang-surface",
    (p) => paintCivilianBody(p, FACES.zhang, "#26332f", "#1f282a"),
    (p) =>
      paintUniformClothes(p, {
        coat: "#30423d",
        coatDark: "#1e2b28",
        pants: "#222b2d",
        boots: "#121617",
        trim: "#b6955c",
        collar: "#9c3d31",
        buttons: "#d2b273",
        shirt: "#cdc4ae",
        ribbons: true,
        seed: 11,
      }),
  );
}

export function zhangWorkSkins(): SkinSet {
  return makeSet(
    "zhang-work",
    (p) => paintCivilianBody(p, FACES.zhang, "#22303a", "#1b262e"),
    (p) =>
      paintUniformClothes(p, {
        coat: "#273843",
        coatDark: "#18242d",
        pants: "#1d2a32",
        boots: "#10151a",
        trim: "#5f8799",
        collar: "#273843",
        buttons: "#98aab3",
        shirt: "#b9c3c8",
        zip: true,
        seed: 23,
      }),
  );
}

export function collectorSkins(): SkinSet {
  return makeSet(
    "collector",
    (p) => paintCivilianBody(p, FACES.collector, "#d4c8b1", "#343438"),
    (p) =>
      paintUniformClothes(p, {
        coat: "#72533a",
        coatDark: "#503823",
        pants: "#3a3b3f",
        boots: "#2a2019",
        trim: "#c2a173",
        collar: "#d8ccb4",
        buttons: "#3d2b1e",
        shirt: "#ddd2ba",
        knit: true,
        cardigan: true,
        seed: 31,
      }),
  );
}

export function changSkins(): SkinSet {
  return makeSet(
    "chang",
    (p) => paintCivilianBody(p, FACES.chang, "#18222c", "#18212b"),
    (p) =>
      paintUniformClothes(p, {
        coat: "#1f2d3d",
        coatDark: "#141e2a",
        pants: "#19232f",
        boots: "#0e1319",
        trim: "#cfae69",
        collar: "#a1362c",
        buttons: "#e0c27e",
        shirt: "#d8d1c0",
        tie: true,
        ribbons: true,
        seed: 37,
      }),
  );
}

const OFFICER_VARIANTS: Array<{ face: keyof typeof FACES; coat: string; dark: string; trim: string; shirt: string }> = [
  { face: "officerA", coat: "#2a3e5a", dark: "#1b2b43", trim: "#69aaca", shirt: "#c5ced4" },
  { face: "officerB", coat: "#31465f", dark: "#203248", trim: "#d2ae68", shirt: "#d3d7d8" },
  { face: "officerC", coat: "#253a53", dark: "#18283d", trim: "#6bb0b7", shirt: "#bcc8ce" },
  { face: "officerD", coat: "#33465b", dark: "#223145", trim: "#c89e5b", shirt: "#c7d0d4" },
  { face: "officerE", coat: "#2b3b50", dark: "#1c293a", trim: "#86b3c9", shirt: "#c9d0d2" },
];

/** Trainee / bridge officer uniform (same set reused across 30 figures). */
export function officerUniformSkins(variant: number, flight = false): SkinSet {
  const v = OFFICER_VARIANTS[((variant % OFFICER_VARIANTS.length) + OFFICER_VARIANTS.length) % OFFICER_VARIANTS.length];
  const key = `officer-${variant % OFFICER_VARIANTS.length}-${flight ? "flight" : "dress"}`;
  return makeSet(
    key,
    (p) => paintCivilianBody(p, FACES[v.face], v.dark, v.dark),
    (p) =>
      paintUniformClothes(p, {
        coat: v.coat,
        coatDark: v.dark,
        pants: flight ? v.dark : "#18212b",
        boots: "#0d1218",
        trim: v.trim,
        collar: flight ? v.trim : "#9c3a2f",
        buttons: "#d9c085",
        shirt: v.shirt,
        ribbons: !flight,
        flightSuit: flight,
        zip: flight,
        seed: 41 + variant,
      }),
  );
}

/* ————— EVA suits ————— */

const EVA_VARIANTS: Array<{ accent: string; accentDark: string; rank?: string }> = [
  { accent: "#3d84ad", accentDark: "#255676" },
  { accent: "#3b9d94", accentDark: "#23615d" },
  { accent: "#5c8fb5", accentDark: "#345b7a" },
  { accent: "#9a7b51", accentDark: "#5f4a2e" },
  { accent: "#6a83b2", accentDark: "#3f5275" },
];

export function zhangEvaSkins(removedGlove = false): SkinSet {
  return makeSet(
    `zhang-eva-${removedGlove ? "open" : "glove"}`,
    (p) => paintEvaBody(p, "opaque", 3, "#ffd48a"),
    (p) =>
      paintEvaClothes(
        p,
        { accent: "#3d86b2", accentDark: "#244f6b", rank: "#f0a04a", seed: 5 },
        removedGlove,
      ),
  );
}

export function officerEvaSkins(variant: number, visor: "opaque" | { face: FaceCfg }, suitVariant?: number): SkinSet {
  const sv = EVA_VARIANTS[(suitVariant ?? variant) % EVA_VARIANTS.length];
  const key = `eva-${variant % OFFICER_VARIANTS.length}-${typeof visor === "string" ? visor : visor.face.skin}-${(suitVariant ?? variant) % EVA_VARIANTS.length}`;
  return makeSet(
    key,
    (p) => paintEvaBody(p, visor, 10 + variant),
    (p) => paintEvaClothes(p, { ...sv, seed: 61 + variant }),
  );
}

export function targetEvaSkins(which: 0 | 1 | 2, visor: "opaque" | { face: FaceCfg }): SkinSet {
  const faceKey = which === 0 ? "targetA" : which === 1 ? "targetB" : "targetC";
  const sv = [
    { accent: "#b8553d", accentDark: "#783324", rank: "#e8b763" },
    { accent: "#b9893b", accentDark: "#775722", rank: "#e8cf88" },
    { accent: "#9d6b3f", accentDark: "#654226", rank: "#e8b763" },
  ][which];
  const key = `target-eva-${which}-${typeof visor === "string" ? visor : "clear"}`;
  return makeSet(
    key,
    (p) => paintEvaBody(p, visor, 20 + which),
    (p) => paintEvaClothes(p, { ...sv, seed: 81 + which }),
  );
}

/** Body-only cracked visor skin; the suit clothes are shared with the target's clear suit. */
export function crackedEvaBody(which: number, seed = 1): Skin {
  return createSkin((p) => paintEvaBody(p, "cracked", seed));
}

/** Clear-visor body with a generic officer face (for photo-lineup people or as needed). */
export function clearVisorBody(variant: number): SkinSet {
  const face = FACES[OFFICER_VARIANTS[variant % OFFICER_VARIANTS.length].face];
  return makeSet(
    `clear-visor-${variant % OFFICER_VARIANTS.length}`,
    (p) => paintEvaBody(p, { face }, 40 + variant),
    (p) => {
      const sv = EVA_VARIANTS[variant % EVA_VARIANTS.length];
      paintEvaClothes(p, { ...sv, seed: 91 + variant });
    },
  );
}

/** No clothes sheet: just the body texture for clear-visored officers (clothes sheet is the EVA shell). */
export function officerEvaClearSkins(variant: number): { body: THREE.Texture; clothes: THREE.Texture } {
  const face = FACES[OFFICER_VARIANTS[variant % OFFICER_VARIANTS.length].face];
  const sv = EVA_VARIANTS[variant % EVA_VARIANTS.length];
  // body = clear visor with face, clothes = matching EVA suit
  const key = `eva-clear-${variant % OFFICER_VARIANTS.length}`;
  return makeSet(
    key,
    (p) => paintEvaBody(p, { face }, 50 + variant),
    (p) => paintEvaClothes(p, { ...sv, seed: 101 + variant }),
  );
}
