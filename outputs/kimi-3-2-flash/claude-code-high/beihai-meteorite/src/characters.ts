import * as THREE from "three";
import {
  createFigure,
  createSkin,
  type ArmVariant,
  type Figure,
  type Pose,
  type Skin,
} from "@agentbench/voxel-kit";
import { buildBackpack, buildSidePocket } from "./models";

type FaceT = "front" | "back" | "left" | "right" | "top" | "bottom";
const ALL_FACES: FaceT[] = ["front", "back", "left", "right", "top", "bottom"];

export type SkinPainterFn = Parameters<typeof createSkin>[0];
export type SkinPainterArg = Parameters<SkinPainterFn>[0];

function fillFaceFeatures(
  p: SkinPainterArg,
  opts: {
    skin: string;
    shade: string;
    hair: string;
    hairGrey?: string;
    brow: string;
    mouth?: "neutral" | "smile" | "laugh" | "awkward" | "cold" | "open" | "soft";
    glasses?: boolean;
    happyEyes?: boolean;
    hairStyle?: "short" | "officer";
  },
): void {
  const { skin, shade, hair, brow } = opts;
  p.fill("head", "all", skin);
  p.fill("head", "top", hair);
  p.fill("head", "back", hair);
  p.fill("head", ["left", "right"], skin);
  p.rect("head", "left", 0, 0, 8, 3, hair);
  p.rect("head", "right", 0, 0, 8, 3, hair);
  p.rect("head", "left", 0, 3, 2, 4, hair);
  p.rect("head", "right", 0, 3, 2, 4, hair);
  if (opts.hairGrey) {
    for (const x of [1, 4, 6]) p.px("head", "top", x, 2 + (x % 3), opts.hairGrey);
    p.px("head", "back", 2, 3, opts.hairGrey);
    p.px("head", "back", 5, 2, opts.hairGrey);
    p.px("head", "left", 1, 2, opts.hairGrey);
    p.px("head", "right", 1, 2, opts.hairGrey);
  }
  // Front hairline
  p.rect("head", "front", 0, 0, 8, 1, hair);
  p.rect("head", "front", 0, 1, 8, 1, hair);
  p.px("head", "front", 0, 2, hair);
  p.px("head", "front", 7, 2, hair);
  p.px("head", "front", 3, 1, opts.hairGrey ?? hair);
  // Brow & eyes (symmetric)
  p.rect("head", "front", 1, 3, 2, 1, brow);
  p.rect("head", "front", 5, 3, 2, 1, brow);
  if (opts.mouth === "cold") {
    p.px("head", "front", 2, 4, brow);
    p.px("head", "front", 5, 4, brow);
  }
  if (opts.happyEyes) {
    p.rect("head", "front", 1, 4, 2, 1, "#2a221e");
    p.rect("head", "front", 5, 4, 2, 1, "#2a221e");
    p.px("head", "front", 0, 4, shade); // laugh lines
    p.px("head", "front", 7, 4, shade);
  } else {
    p.px("head", "front", 1, 4, "#f2ede4");
    p.px("head", "front", 2, 4, "#1f1d24");
    p.px("head", "front", 5, 4, "#1f1d24");
    p.px("head", "front", 6, 4, "#f2ede4");
  }
  if (opts.glasses) {
    p.rect("head", "front", 0, 3, 8, 1, "#1c1f26");
    p.px("head", "front", 0, 4, "#1c1f26");
    p.px("head", "front", 3, 4, "#1c1f26");
    p.px("head", "front", 4, 4, "#1c1f26");
    p.px("head", "front", 7, 4, "#1c1f26");
    p.rect("head", "front", 1, 5, 2, 1, "#1c1f26");
    p.rect("head", "front", 5, 5, 2, 1, "#1c1f26");
    p.px("head", "front", 1, 4, "#d8ecf7");
    p.px("head", "front", 6, 4, "#d8ecf7");
  }
  p.px("head", "front", 4, 5, shade); // nose shadow
  const m = opts.mouth ?? "neutral";
  if (m === "neutral") {
    p.rect("head", "front", 3, 6, 2, 1, "#8b5449");
  } else if (m === "soft" || m === "smile") {
    p.px("head", "front", 2, 6, "#8b5449");
    p.px("head", "front", 5, 6, "#8b5449");
    p.rect("head", "front", 3, 6, 2, 1, m === "smile" ? "#9e6254" : "#925a4e");
    if (m === "smile") { p.px("head", "front", 2, 5, "#b98568"); p.px("head", "front", 5, 5, "#b98568"); }
  } else if (m === "laugh") {
    p.rect("head", "front", 2, 5, 4, 2, "#5e2b26");
    p.rect("head", "front", 2, 5, 4, 1, "#f5f1e6");
  } else if (m === "awkward") {
    p.rect("head", "front", 2, 6, 4, 1, "#5e2b26");
    p.rect("head", "front", 3, 6, 3, 1, "#f5f1e6");
    p.px("head", "front", 6, 5, "#7a3d34");
    p.px("head", "front", 7, 1, "#bfe3ff"); // painted sweat drop
    p.px("head", "front", 7, 2, "#bfe3ff");
  } else if (m === "cold") {
    p.rect("head", "front", 3, 6, 2, 1, "#6b3c35");
  } else if (m === "open") {
    p.rect("head", "front", 3, 5, 2, 3, "#3a1417");
    p.rect("head", "front", 3, 5, 2, 1, "#f4efe4");
  }
  // Neck shading at bottom row
  p.rect("head", "bottom", 0, 0, 8, 8, shade);
}

export interface CastOutfits {
  bodyGround: THREE.Texture;
  bodySmile: THREE.Texture;
  bodySpace: THREE.Texture;
  bodySpaceSoft: THREE.Texture;
  bodySpaceCold: THREE.Texture;
  uniform: THREE.Texture;
  suitClear: THREE.Texture;
  suitMirror: THREE.Texture;
  colBody: THREE.Texture;
  colLaugh: THREE.Texture;
  colAwkward: THREE.Texture;
  colProud: THREE.Texture;
  colClothes: THREE.Texture;
  cwsBody: THREE.Texture;
  cwsUniform: THREE.Texture;
}

function makeZbhBody(hands: "skin" | "glove", mouth: "neutral" | "smile" | "soft" | "cold"): Skin {
  return createSkin((p) => {
    fillFaceFeatures(p, {
      skin: "#e0b28b",
      shade: "#c08f68",
      hair: "#1d1b1d",
      brow: "#251f20",
      mouth,
    });
    p.fill("torso", "all", "#e0b28b");
    p.fill("armR", "all", "#e0b28b");
    p.fill("armL", "all", "#e0b28b");
    p.fill("legR", "all", "#2b3038");
    p.fill("legL", "all", "#2b3038");
    if (hands === "glove") {
      p.fill("armR", "all", "#8d9aa8");
      p.fill("armL", "all", "#8d9aa8");
      p.rect("armR", "front", 0, 0, 4, 2, "#6e7b88");
      p.rect("armL", "front", 0, 0, 4, 2, "#6e7b88");
    }
  });
}

function makeSpaceForceUniform(rankHigh: boolean): Skin {
  return createSkin((p) => {
    const main = rankHigh ? "#1e3144" : "#23384c";
    const dark = "#162432";
    const gold = "#d9b158";
    p.fill("torso", "all", main);
    p.grain("torso", "all", 0.04, 11);
    // Collar
    p.rect("torso", "front", 3, 0, 2, 2, dark);
    p.px("torso", "front", 2, 0, dark);
    p.px("torso", "front", 5, 0, dark);
    // Insignia & name tag
    p.rect("torso", "front", 1, 3, 2, 1, rankHigh ? gold : "#d2d9df");
    p.rect("torso", "front", 5, 2, 2, 2, "#b3352d");
    p.px("torso", "front", 5, 2, "#f0cf6b");
    p.rect("torso", "front", 5, 5, 2, 1, "#cfd8e0");
    for (const y of [2, 4, 6, 8]) p.px("torso", "front", 4, y, dark);
    p.rect("torso", "front", 1, 6, 2, 1, "#4b6d8f");
    // Belt
    for (const f of ["front", "back", "left", "right"] as const) p.rect("torso", f, 0, 10, f === "front" || f === "back" ? 8 : 4, 2, "#121820");
    p.rect("torso", "front", 3, 10, 2, 2, "#9ba6b2");
    p.rect("torso", "back", 1, 1, 6, 1, dark);
    // Epaulettes & arms
    for (const arm of ["armR", "armL"] as const) {
      p.fill(arm, "all", main);
      p.grain(arm, "all", 0.04, 13);
      p.fill(arm, "top", "#2c4863");
      p.rect(arm, "top", 1, 0, 2, 4, rankHigh ? gold : "#3c5f80");
      if (rankHigh) {
        p.px(arm, "top", 1, 1, "#fff0b8");
        p.px(arm, "top", 2, 2, "#fff0b8");
      }
      for (const f of ["front", "back", "left", "right"] as const) {
        p.rect(arm, f, 0, 8, f === "front" || f === "back" ? 4 : 4, 1, rankHigh ? gold : dark);
        p.rect(arm, f, 0, 9, 4, 1, main);
      }
      // Leave bottom two rows transparent for hands
      for (const f of ALL_FACES) p.erase(arm, f, 0, 10, 4, 2);
    }
    for (const leg of ["legR", "legL"] as const) {
      p.fill(leg, "all", "#1b2b3b");
      p.rect(leg, "front", 1, 0, 2, 9, "#21364a");
      for (const f of ALL_FACES) p.rect(leg, f, 0, 9, 4, 3, "#14171c");
    }
  }, { transparent: true });
}

export interface SuitOptions {
  trim: string; // accent hex for arm band
  target?: boolean;
  visor: "clear" | "mirror" | "cracked";
}

export function makeSuitClothes(opts: SuitOptions): Skin {
  return createSkin((p) => {
    const white = "#e9eef4";
    const seam = "#b4c0cc";
    const dark = "#8592a0";
    const gold = "#d8b25a";
    const shoulderColor = opts.target ? gold : opts.trim;

    p.fill("torso", "all", white);
    p.grain("torso", "all", 0.025, 21);
    p.fill("torso", "top", "#d2dbe4");
    // Chest life-support panel (painted flat)
    p.rect("torso", "front", 2, 2, 4, 4, "#cbd5df");
    p.rect("torso", "front", 2, 2, 3, 1, "#2d4a63");
    p.px("torso", "front", 5, 3, "#cf4b3e");
    p.px("torso", "front", 5, 4, "#3e82c9");
    p.rect("torso", "front", 2, 4, 2, 1, "#7d8b98");
    // Target gold chest rank bar
    if (opts.target) {
      p.rect("torso", "front", 1, 1, 6, 1, gold);
      p.rect("torso", "back", 2, 1, 4, 1, gold);
    }
    // Vertical seam & hoses
    p.rect("torso", "front", 0, 1, 1, 9, seam);
    p.rect("torso", "front", 7, 1, 1, 9, seam);
    p.rect("torso", "back", 0, 0, 8, 10, "#dde5ed");
    p.rect("torso", "back", 1, 1, 6, 8, "#9aa7b5"); // pack edge outline
    for (const f of ["front", "back", "left", "right"] as const) {
      const w = f === "front" || f === "back" ? 8 : 4;
      p.rect("torso", f, 0, 10, w, 2, dark); // waist bearing ring
      p.rect("torso", f, 0, 10, w, 1, "#aab6c2");
    }
    p.rect("torso", "front", 3, 10, 2, 1, "#46525e");

    for (const arm of ["armR", "armL"] as const) {
      p.fill(arm, "all", white);
      p.fill(arm, "top", shoulderColor);
      p.rect(arm, "top", 1, 1, 2, 2, opts.target ? "#fff0c2" : white);
      p.rect(arm, "front", 0, 2, 4, 1, shoulderColor);
      p.rect(arm, "front", 1, 1, 2, 2, opts.target ? gold : opts.trim);
      p.rect(arm, "back", 1, 1, 2, 2, opts.target ? gold : opts.trim);
      p.rect(arm, "front", 0, 5, 4, 1, seam);
      p.rect(arm, "front", 0, 8, 4, 1, seam);
      // Transparent bottom so inner glove or hand shows; outer glove prop covers it
      for (const f of ALL_FACES) p.erase(arm, f, 0, 10, 4, 2);
    }
    for (const leg of ["legR", "legL"] as const) {
      p.fill(leg, "all", "#e1e8ef");
      p.rect(leg, "front", 0, 4, 4, 2, "#b2beca");
      p.rect(leg, "front", 0, 5, 4, 1, "#cfd8e2");
      p.rect(leg, "front", 0, 8, 4, 3, "#8b98a6"); // boots
      for (const f of ALL_FACES) p.rect(leg, f, 0, 11, 4, 1, "#4e5864");
    }

    // Helmet shell on clothing head
    p.fill("head", "all", white);
    p.rect("head", "front", 0, 7, 8, 1, dark);
    p.rect("head", "left", 0, 7, 8, 1, dark);
    p.rect("head", "right", 0, 7, 8, 1, dark);
    // Helmet hinge blocks painted on sides
    p.rect("head", "left", 2, 2, 3, 3, "#9aa8b6");
    p.rect("head", "right", 3, 2, 3, 3, "#9aa8b6");
    p.rect("head", "left", 3, 3, 1, 1, "#43505e");
    p.rect("head", "right", 4, 3, 1, 1, "#43505e");
    if (opts.target) {
      p.rect("head", "top", 0, 0, 8, 1, gold);
      p.rect("head", "left", 0, 0, 8, 1, gold);
      p.rect("head", "right", 0, 0, 8, 1, gold);
    }
    if (opts.visor === "clear") {
      // Open visor window so face texture is visible
      p.erase("head", "front", 1, 1, 6, 6);
      p.px("head", "front", 1, 1, "#d9ebfb");
      p.px("head", "front", 2, 1, "#d9ebfb");
    } else if (opts.visor === "mirror") {
      const rows = ["#2b455e", "#355673", "#476c8c", "#6d7d8c", "#9d8f73", "#c4a36a"];
      for (let y = 1; y <= 6; y++) p.rect("head", "front", 1, y, 6, 1, rows[y - 1]);
      // Sunset reflection diagonal
      p.px("head", "front", 2, 2, "#f5d78e");
      p.px("head", "front", 3, 2, "#f5d78e");
      p.px("head", "front", 3, 3, "#f5d78e");
      p.px("head", "front", 4, 3, "#f5d78e");
      p.px("head", "front", 4, 4, "#ffe7b0");
      p.px("head", "front", 5, 4, "#ffe7b0");
    } else {
      // Cracked, opaque, blood-splashed from inside
      p.rect("head", "front", 1, 1, 6, 6, "#b9c8d4");
      p.rect("head", "front", 2, 4, 4, 2, "#a82320");
      p.px("head", "front", 2, 3, "#c32f28");
      p.px("head", "front", 5, 3, "#8c1b19");
      p.px("head", "front", 3, 5, "#d13d34");
      p.px("head", "front", 4, 6, "#7a1412");
      p.px("head", "front", 1, 4, "#c22b24");
      // White fracture web
      const crack = [[3, 3], [4, 3], [3, 2], [2, 1], [5, 2], [6, 1], [4, 4], [3, 5], [2, 6], [5, 4], [6, 5], [5, 5], [6, 6]];
      for (const [x, y] of crack) p.px("head", "front", x, y, "#f5f9fc");
    }
  }, { transparent: true });
}

export class CharacterRig {
  readonly figure: Figure;
  private bodyKey = "";
  private clothesKey = "";
  readonly skins = new Map<string, THREE.Texture>();

  constructor(opts: { heightM: number; body: THREE.Texture; clothes?: THREE.Texture; arm?: ArmVariant; castShadow?: boolean }) {
    this.figure = createFigure({
      body: opts.body,
      clothes: opts.clothes ?? null,
      heightM: opts.heightM,
      arm: opts.arm,
      castShadow: opts.castShadow ?? true,
    });
  }

  setBody(key: string, tex: THREE.Texture): void {
    if (this.bodyKey === key) return;
    this.bodyKey = key;
    this.figure.setBody(tex);
  }

  setClothes(key: string, tex: THREE.Texture | null): void {
    if (this.clothesKey === key) return;
    this.clothesKey = key;
    this.figure.setClothes(tex);
  }

  addBackpack(): { nozzleL: THREE.Object3D; nozzleR: THREE.Object3D } {
    const bp = buildBackpack();
    this.figure.anchors.back.add(bp.group);
    return { nozzleL: bp.nozzleL, nozzleR: bp.nozzleR };
  }

  addSidePocket(): void {
    this.figure.anchors.hipR.add(buildSidePocket());
  }

  place(x: number, y: number, z: number, rotY = 0, rotX = 0, rotZ = 0): void {
    this.figure.root.position.set(x, y, z);
    this.figure.root.rotation.set(rotX, rotY, rotZ);
  }

  pose(p: Pose): void {
    // applyPose imported by callers
    void p;
  }
}

export function buildCastOutfits(): CastOutfits {
  const zUniform = makeSpaceForceUniform(false);
  const cUniform = makeSpaceForceUniform(true);
  const zbhSuitClearSkin = makeSuitClothes({ trim: "#3b7fc4", visor: "clear" });
  const zbhSuitMirrorSkin = makeSuitClothes({ trim: "#3b7fc4", visor: "mirror" });

  const colClothes = createSkin((p) => {
    const jacket = "#4d3b30";
    const jDark = "#3b2d24";
    p.fill("torso", "all", jacket);
    p.grain("torso", "all", 0.06, 31);
    p.rect("torso", "front", 3, 0, 2, 2, jDark);
    p.px("torso", "front", 2, 0, jDark);
    p.px("torso", "front", 5, 0, jDark);
    for (const y of [2, 4, 6, 8]) p.px("torso", "front", 4, y, "#9c825f");
    p.rect("torso", "front", 1, 6, 2, 3, "#5c4738");
    p.rect("torso", "front", 5, 6, 2, 3, "#5c4738");
    p.rect("torso", "front", 1, 6, 2, 1, jDark);
    p.rect("torso", "front", 5, 6, 2, 1, jDark);
    for (const arm of ["armR", "armL"] as const) {
      p.fill(arm, "all", jacket);
      p.grain(arm, "all", 0.06, 33);
      for (const f of ALL_FACES) p.erase(arm, f, 0, 10, 4, 2);
      p.rect(arm, "front", 0, 9, 4, 1, jDark);
    }
    for (const leg of ["legR", "legL"] as const) {
      p.fill(leg, "all", "#494c50");
      for (const f of ALL_FACES) p.rect(leg, f, 0, 9, 4, 3, "#262321");
    }
  }, { transparent: true });

  const colBase = (mouth: "smile" | "laugh" | "awkward" | "soft"): THREE.Texture =>
    createSkin((p) => {
      fillFaceFeatures(p, {
        skin: "#d7a57f",
        shade: "#b88562",
        hair: "#4e4944",
        hairGrey: "#a39d94",
        brow: "#4c4640",
        mouth,
        happyEyes: mouth === "laugh",
      });
      p.fill("torso", "all", "#d7a57f");
      p.fill("armR", "all", "#d7a57f");
      p.fill("armL", "all", "#d7a57f");
      p.fill("legR", "all", "#494c50");
      p.fill("legL", "all", "#494c50");
      // Forehead wrinkles
      p.px("head", "front", 2, 2, "#c4916c");
      p.px("head", "front", 5, 2, "#c4916c");
    }).texture;

  const cwsBody = createSkin((p) => {
    fillFaceFeatures(p, {
      skin: "#c99572",
      shade: "#ab7958",
      hair: "#2e2b2b",
      hairGrey: "#8a8580",
      brow: "#2c2625",
      mouth: "neutral",
      glasses: true,
    });
    p.fill("torso", "all", "#c99572");
    p.fill("armR", "all", "#c99572");
    p.fill("armL", "all", "#c99572");
    p.fill("legR", "all", "#1b2b3b");
    p.fill("legL", "all", "#1b2b3b");
  }).texture;

  return {
    bodyGround: makeZbhBody("skin", "neutral").texture,
    bodySmile: makeZbhBody("skin", "smile").texture,
    bodySpace: makeZbhBody("glove", "neutral").texture,
    bodySpaceSoft: makeZbhBody("glove", "soft").texture,
    bodySpaceCold: makeZbhBody("glove", "cold").texture,
    uniform: zUniform.texture,
    suitClear: zbhSuitClearSkin.texture,
    suitMirror: zbhSuitMirrorSkin.texture,
    colBody: colBase("smile"),
    colLaugh: colBase("laugh"),
    colAwkward: colBase("awkward"),
    colProud: colBase("soft"),
    colClothes: colClothes.texture,
    cwsBody,
    cwsUniform: cUniform.texture,
  };
}

export function makeDelegateAssets(): {
  bodies: THREE.Texture[];
  screamBodies: THREE.Texture[];
  suitsMirror: THREE.Texture[];
  suitsClear: THREE.Texture[];
  suitsCrackedTarget: THREE.Texture;
  suitsCrackedBystander: THREE.Texture;
} {
  const skins = ["#d3a27c", "#c7906b", "#b77f58", "#dbb18c"];
  const hairs = ["#211d1c", "#1d1b1d", "#3a322c", "#2d2724"];
  const bodies: THREE.Texture[] = [];
  const screamBodies: THREE.Texture[] = [];
  skins.forEach((sk, i) => {
    const shade = "#a8795b";
    bodies.push(createSkin((p) => {
      fillFaceFeatures(p, { skin: sk, shade, hair: hairs[i], brow: "#26201e", mouth: "neutral" });
      p.fill("torso", "all", sk);
      p.fill("armR", "all", sk);
      p.fill("armL", "all", sk);
    }).texture);
    screamBodies.push(createSkin((p) => {
      fillFaceFeatures(p, { skin: sk, shade, hair: hairs[i], brow: "#26201e", mouth: "open" });
      p.rect("head", "front", 1, 3, 2, 1, "#f2ede4");
      p.rect("head", "front", 5, 3, 2, 1, "#f2ede4");
      p.fill("torso", "all", sk);
      p.fill("armR", "all", sk);
      p.fill("armL", "all", sk);
    }).texture);
  });

  const trims = ["#3b7fc4", "#c94b40", "#d29b3d"];
  const suitsMirror: THREE.Texture[] = [];
  const suitsClear: THREE.Texture[] = [];
  for (let i = 0; i < 6; i++) {
    const target = i < 3;
    const trim = trims[i % 3];
    suitsMirror.push(makeSuitClothes({ trim, target, visor: "mirror" }).texture);
    suitsClear.push(makeSuitClothes({ trim, target, visor: "clear" }).texture);
  }

  return {
    bodies,
    screamBodies,
    suitsMirror,
    suitsClear,
    suitsCrackedTarget: makeSuitClothes({ trim: "#3b7fc4", target: true, visor: "cracked" }).texture,
    suitsCrackedBystander: makeSuitClothes({ trim: "#c94b40", target: false, visor: "cracked" }).texture,
  };
}
