import { createSkin, type Skin, type SkinPainter } from "@agentbench/voxel-kit";
import { makeRng } from "../config";

/**
 * 64x64 pixel-art body & clothing sheets using @agentbench/voxel-kit.
 * All facial features, glasses, visors, cracks, blood ice texels, insignia,
 * seams, and fabric folds live strictly in the textures (zero protruding geometry).
 */

function paintHairCap(
  p: SkinPainter,
  base: string,
  highlight: string,
  sideLength: number,
  bangs: Array<[number, number, number, number]>,
  templeGrey?: string,
): void {
  p.fill("head", "top", base);
  p.fill("head", "back", base);
  p.rect("head", "top", 1, 1, 6, 3, highlight);
  p.rect("head", "back", 0, 6, 8, 2, highlight);
  p.rect("head", "left", 0, 0, 8, sideLength, base);
  p.rect("head", "right", 0, 0, 8, sideLength, base);
  // Slight taper at back of ears
  p.rect("head", "left", 5, sideLength, 3, 2, base);
  p.rect("head", "right", 0, sideLength, 3, 2, base);
  for (const [x, y, w, h] of bangs) p.rect("head", "front", x, y, w, h, base);
  if (templeGrey) {
    p.rect("head", "left", 0, 2, 2, 2, templeGrey);
    p.rect("head", "right", 6, 2, 2, 2, templeGrey);
    p.px("head", "front", 0, 2, templeGrey);
    p.px("head", "front", 7, 2, templeGrey);
  }
}

export interface FacePalette {
  skin: string;
  shade: string;
  hair: string;
  hairHi: string;
  templeGrey?: string;
  eye: string;
  brow: string;
  mouth: string;
  glasses?: string;
  mustache?: string;
  panic?: boolean;
  /** Subtle undershirt on torso/arms/legs beneath removable clothing layer */
  underTop: string;
  underBottom: string;
  sideLength?: number;
}

function paintPersonBody(p: SkinPainter, spec: FacePalette, seed: number): void {
  // Base skin & neutral underlayer
  p.fill("head", "all", spec.skin);
  p.grain("head", ["front", "left", "right"], 0.035, seed);
  p.fill("torso", "all", spec.underTop);
  p.fill("armR", "all", spec.underTop);
  p.fill("armL", "all", spec.underTop);
  p.fill("legR", "all", spec.underBottom);
  p.fill("legL", "all", spec.underBottom);
  // Hands & neck peek through
  p.rect("armR", "front", 0, 9, 4, 3, spec.skin);
  p.rect("armR", "back", 0, 9, 4, 3, spec.skin);
  p.rect("armR", "left", 0, 9, 4, 3, spec.skin);
  p.rect("armR", "right", 0, 9, 4, 3, spec.skin);
  p.fill("armR", "bottom", spec.shade);
  p.rect("armL", "front", 0, 9, 4, 3, spec.skin);
  p.rect("armL", "back", 0, 9, 4, 3, spec.skin);
  p.rect("armL", "left", 0, 9, 4, 3, spec.skin);
  p.rect("armL", "right", 0, 9, 4, 3, spec.skin);
  p.fill("armL", "bottom", spec.shade);

  // Subtle nose/cheek/jaw shading (strictly 2D pixels)
  p.rect("head", "front", 3, 5, 2, 1, spec.shade);
  p.rect("head", "front", 0, 7, 8, 1, spec.shade);
  p.fill("head", "bottom", spec.shade);
  // Ears on left/right faces
  p.rect("head", "left", 3, 4, 1, 2, spec.shade);
  p.rect("head", "right", 4, 4, 1, 2, spec.shade);

  // Hair cap
  paintHairCap(
    p,
    spec.hair,
    spec.hairHi,
    spec.sideLength ?? 3,
    [[0, 0, 8, 2], [0, 2, 1, 1], [7, 2, 1, 1]],
    spec.templeGrey,
  );

  // Brows
  p.rect("head", "front", 1, 3, 2, 1, spec.brow);
  p.rect("head", "front", 5, 3, 2, 1, spec.brow);

  // Eyes (2px wide: sclera + pupil for sharp readability)
  p.px("head", "front", 1, 4, "#eef2f6");
  p.px("head", "front", 2, 4, spec.eye);
  p.px("head", "front", 5, 4, spec.eye);
  p.px("head", "front", 6, 4, "#eef2f6");

  if (spec.panic) {
    // Wide startled eyes + raised brows + open gasping mouth ("陨石雨！")
    p.rect("head", "front", 1, 2, 2, 1, spec.brow);
    p.rect("head", "front", 5, 2, 2, 1, spec.brow);
    p.rect("head", "front", 1, 3, 2, 2, "#f4f6fa");
    p.rect("head", "front", 5, 3, 2, 2, "#f4f6fa");
    p.px("head", "front", 2, 4, "#11161d");
    p.px("head", "front", 5, 4, "#11161d");
    p.rect("head", "front", 3, 6, 2, 2, "#2b1010");
    p.rect("head", "front", 3, 6, 2, 1, "#5c1b1b");
  } else {
    // Mouth
    p.rect("head", "front", 3, 6, 2, 1, spec.mouth);
    if (spec.mustache) {
      p.rect("head", "front", 2, 5, 4, 1, spec.mustache);
    }
  }

  // Painted round glasses (strictly texels on front face!)
  if (spec.glasses) {
    p.rect("head", "front", 0, 4, 1, 1, spec.glasses);
    p.rect("head", "front", 3, 4, 2, 1, spec.glasses);
    p.rect("head", "front", 7, 4, 1, 1, spec.glasses);
    p.rect("head", "front", 1, 5, 2, 1, spec.glasses);
    p.rect("head", "front", 5, 5, 2, 1, spec.glasses);
    p.rect("head", "left", 0, 4, 3, 1, spec.glasses);
    p.rect("head", "right", 5, 4, 3, 1, spec.glasses);
  }
}

/** Zhang Beihai's canonical body sheet (calm, sharp, military bearing). */
export function createZhangBody(): Skin {
  return createSkin((p) => {
    paintPersonBody(
      p,
      {
        skin: "#cfa380",
        shade: "#b58564",
        hair: "#1b1d22",
        hairHi: "#282c34",
        eye: "#161a21",
        brow: "#181a20",
        mouth: "#8c5b4a",
        underTop: "#243038",
        underBottom: "#1b2228",
        sideLength: 2,
      },
      101,
    );
    // Extra crisp Zhang Beihai determination: subtly deeper brow line
    p.px("head", "front", 2, 3, "#14161a");
    p.px("head", "front", 5, 3, "#14161a");
    p.grain("head", "top", 0.06, 102);
  });
}

/** Zhang Beihai's dark olive-navy Space Force dress/duty uniform clothing shell. */
export function createZhangUniform(): Skin {
  return createSkin(
    (p) => {
      const coat = "#273733";
      const coatDark = "#1c2825";
      const lapel = "#324741";
      const gold = "#cfa95c";
      const belt = "#17191c";
      const boot = "#16181b";

      // Jacket torso
      p.fill("torso", "all", coat);
      p.grain("torso", "all", 0.05, 201);
      // V-neck collar opening reveals crisp white shirt beneath
      p.rect("torso", "front", 3, 0, 2, 2, "#d8dce0");
      p.rect("torso", "front", 2, 0, 1, 3, lapel);
      p.rect("torso", "front", 5, 0, 1, 3, lapel);
      // Center placket & brass buttons
      p.rect("torso", "front", 3, 2, 2, 10, coatDark);
      p.px("torso", "front", 4, 3, gold);
      p.px("torso", "front", 4, 5, gold);
      p.px("torso", "front", 4, 7, gold);
      // Chest pockets + subtle service ribbon bar
      p.rect("torso", "front", 1, 4, 2, 2, coatDark);
      p.rect("torso", "front", 5, 4, 2, 2, coatDark);
      p.px("torso", "front", 5, 3, "#9c3832");
      p.px("torso", "front", 6, 3, "#3b6b94");
      // Shoulder boards with gold rank pips
      p.rect("torso", "top", 0, 0, 2, 4, coatDark);
      p.rect("torso", "top", 6, 0, 2, 4, coatDark);
      p.px("torso", "top", 0, 2, gold);
      p.px("torso", "top", 7, 2, gold);
      // Leather belt + buckle
      p.rect("torso", "front", 0, 9, 8, 1, belt);
      p.rect("torso", "back", 0, 9, 8, 1, belt);
      p.rect("torso", "left", 0, 9, 4, 1, belt);
      p.rect("torso", "right", 0, 9, 4, 1, belt);
      p.rect("torso", "front", 3, 9, 2, 1, gold);

      // Sleeves (leave bottom 3 px bare to reveal body hands!)
      for (const arm of ["armR", "armL"] as const) {
        p.fill(arm, "all", coat);
        p.grain(arm, "all", 0.05, arm === "armR" ? 202 : 203);
        p.rect(arm, "front", 0, 8, 4, 1, coatDark);
        p.rect(arm, "back", 0, 8, 4, 1, coatDark);
        p.rect(arm, "left", 0, 8, 4, 1, coatDark);
        p.rect(arm, "right", 0, 8, 4, 1, coatDark);
        p.erase(arm, "front", 0, 9, 4, 3);
        p.erase(arm, "back", 0, 9, 4, 3);
        p.erase(arm, "left", 0, 9, 4, 3);
        p.erase(arm, "right", 0, 9, 4, 3);
        p.clear(arm, "bottom");
      }
      // Subtle cuff gold stripe on sleeves
      p.rect("armR", "front", 0, 7, 4, 1, "#3d554e");
      p.rect("armL", "front", 0, 7, 4, 1, "#3d554e");
      // Space Force patch on left arm
      p.rect("armL", "left", 1, 2, 2, 2, "#355e82");
      p.px("armL", "left", 1, 2, gold);

      // Trousers + polished boots
      for (const leg of ["legR", "legL"] as const) {
        p.fill(leg, "all", "#202c29");
        p.grain(leg, "all", 0.04, leg === "legR" ? 204 : 205);
        p.rect(leg, "front", 0, 9, 4, 3, boot);
        p.rect(leg, "back", 0, 9, 4, 3, boot);
        p.rect(leg, "left", 0, 9, 4, 3, boot);
        p.rect(leg, "right", 0, 9, 4, 3, boot);
        p.fill(leg, "bottom", "#0d0f11");
      }
    },
    { transparent: true },
  );
}

export type VisorMode = "tinted" | "clear" | "crackedBlood";

export interface EvaSuitOptions {
  stripeColour: string;
  accentColour?: string;
  visor: VisorMode;
  rightGloveOff?: boolean;
  bloodChest?: boolean;
  seed?: number;
}

/**
 * Reusable orbital EVA spacesuit shell.
 * Helmet frame lives on the inflated head clothing shell;
 * visor transparency reveals the painted face on the body sheet underneath!
 */
export function createEvaSuit(opts: EvaSuitOptions): Skin {
  const seed = opts.seed ?? 500;
  return createSkin(
    (p) => {
      const suit = "#d8dee6";
      const panel = "#b7c0cc";
      const seam = "#8f9aa8";
      const dark = "#2f3640";
      const ring = "#5d6775";
      const stripe = opts.stripeColour;
      const accent = opts.accentColour ?? "#e05b3f";

      // Helmet shell on head (inflated 0.5px over head!)
      p.fill("head", "all", suit);
      p.grain("head", ["top", "back", "left", "right"], 0.035, seed);
      // Helmet collar ring & side comms pods (painted flat)
      p.rect("head", "left", 0, 3, 2, 3, dark);
      p.px("head", "left", 1, 4, "#47b5ff");
      p.rect("head", "right", 6, 3, 2, 3, dark);
      p.px("head", "right", 6, 4, accent);
      p.rect("head", "back", 1, 1, 6, 1, stripe);
      p.rect("head", "top", 1, 6, 6, 1, stripe);
      p.rect("head", "front", 0, 0, 8, 2, suit);
      p.rect("head", "front", 0, 7, 8, 1, ring);
      p.rect("head", "front", 0, 2, 1, 5, suit);
      p.rect("head", "front", 7, 2, 1, 5, suit);

      // Visor window rectangle: [1..6, 2..6]
      if (opts.visor === "tinted") {
        // Dark mirrored obsidian-gold orbital visor
        p.rect("head", "front", 1, 2, 6, 5, "#1b1d24");
        p.rect("head", "front", 1, 2, 6, 1, "#5c4a2e");
        p.rect("head", "front", 2, 2, 2, 1, "#d9a65c");
        p.px("head", "front", 2, 3, "#a8793e");
        p.px("head", "front", 4, 4, "#354963");
        p.px("head", "front", 5, 5, "#232a36");
      } else if (opts.visor === "clear") {
        // Transparent opening lets painted face show right through!
        p.erase("head", "front", 1, 2, 6, 5);
        // Subtle corner glint texels keep the glass rim readable
        p.px("head", "front", 1, 2, "#a9c7de");
        p.px("head", "front", 6, 6, "#8aa6bd");
      } else {
        // Cracked visor with frozen crimson blood splatter from inside!
        p.rect("head", "front", 1, 2, 6, 5, "#c9d4de");
        // Pale fracture lines
        p.px("head", "front", 2, 2, "#f6fafc");
        p.px("head", "front", 3, 3, "#f6fafc");
        p.px("head", "front", 4, 4, "#ffffff");
        p.px("head", "front", 5, 3, "#eef4fa");
        p.px("head", "front", 2, 5, "#f0f5fa");
        p.px("head", "front", 5, 5, "#eef4fa");
        p.px("head", "front", 1, 4, "#dce7f0");
        p.px("head", "front", 6, 2, "#e8f0f7");
        // Frozen dark crimson blood spatter inside the cracked glass
        p.px("head", "front", 3, 4, "#8a161c");
        p.px("head", "front", 4, 3, "#a82026");
        p.px("head", "front", 4, 5, "#741118");
        p.px("head", "front", 3, 5, "#b62a32");
        p.px("head", "front", 5, 4, "#8f1920");
        p.px("head", "front", 2, 4, "#681015");
      }

      // Torso shell
      p.fill("torso", "all", suit);
      p.grain("torso", "all", 0.035, seed + 1);
      // Neck collar ring
      p.rect("torso", "top", 1, 0, 6, 4, ring);
      p.rect("torso", "front", 0, 0, 8, 1, ring);
      // Shoulder & chest identification stripe
      p.rect("torso", "front", 0, 1, 8, 1, stripe);
      p.rect("torso", "back", 0, 1, 8, 1, stripe);
      // Chest DCM (life-support control box)
      p.rect("torso", "front", 2, 3, 4, 4, panel);
      p.rect("torso", "front", 2, 3, 4, 1, seam);
      p.px("torso", "front", 2, 4, "#3cc27c");
      p.px("torso", "front", 3, 4, "#e0b352");
      p.px("torso", "front", 5, 4, "#d95040");
      p.rect("torso", "front", 2, 6, 4, 1, dark);
      // Ribbed waist bearing
      p.rect("torso", "front", 0, 9, 8, 1, seam);
      p.rect("torso", "back", 0, 9, 8, 1, seam);
      p.rect("torso", "left", 0, 9, 4, 1, seam);
      p.rect("torso", "right", 0, 9, 4, 1, seam);
      p.rect("torso", "front", 0, 10, 8, 2, panel);

      if (opts.bloodChest) {
        p.rect("torso", "front", 3, 5, 2, 2, "#8c171d");
        p.px("torso", "front", 2, 6, "#5c0e13");
        p.px("torso", "front", 5, 5, "#a32229");
      }

      // Arms
      for (const arm of ["armR", "armL"] as const) {
        p.fill(arm, "all", suit);
        p.grain(arm, "all", 0.035, seed + (arm === "armR" ? 2 : 3));
        p.rect(arm, "front", 0, 2, 4, 1, stripe);
        p.rect(arm, "back", 0, 2, 4, 1, stripe);
        p.rect(arm, "left", 0, 2, 4, 1, stripe);
        p.rect(arm, "right", 0, 2, 4, 1, stripe);
        // Elbow joint pad
        p.rect(arm, "front", 0, 5, 4, 1, seam);
        p.rect(arm, "back", 0, 5, 4, 1, panel);
        // Wrist metal locking ring
        p.rect(arm, "front", 0, 8, 4, 1, ring);
        p.rect(arm, "back", 0, 8, 4, 1, ring);
        p.rect(arm, "left", 0, 8, 4, 1, ring);
        p.rect(arm, "right", 0, 8, 4, 1, ring);

        if (arm === "armR" && opts.rightGloveOff) {
          // Thin dark cloth inner liner glove exposed in vacuum!
          for (const f of ["front", "back", "left", "right"] as const) {
            p.rect(arm, f, 0, 9, 4, 3, "#262a33");
          }
          p.fill(arm, "bottom", "#191c22");
        } else {
          // Bulky insulated white/grey EVA gauntlet
          for (const f of ["front", "back", "left", "right"] as const) {
            p.rect(arm, f, 0, 9, 4, 3, panel);
            p.rect(arm, f, 0, 11, 4, 1, dark);
          }
          p.fill(arm, "bottom", dark);
        }
      }

      // Legs & magnetic boots
      for (const leg of ["legR", "legL"] as const) {
        p.fill(leg, "all", suit);
        p.grain(leg, "all", 0.035, seed + (leg === "legR" ? 4 : 5));
        p.rect(leg, "front", 0, 5, 4, 2, panel);
        p.rect(leg, "front", 0, 4, 4, 1, seam);
        // Utility thigh pocket on right leg (holds 2010 pistol & mags)
        if (leg === "legR") {
          p.rect(leg, "right", 0, 1, 4, 3, panel);
          p.rect(leg, "right", 1, 1, 2, 1, dark);
        }
        for (const f of ["front", "back", "left", "right"] as const) {
          p.rect(leg, f, 0, 9, 4, 3, dark);
        }
        p.rect(leg, "front", 0, 9, 4, 1, ring);
        p.fill(leg, "bottom", "#151920");
      }
    },
    { transparent: true },
  );
}

/** The Collector (50s, genial retired Total Staff Survey Corps officer). */
export function createCollectorBody(): Skin {
  return createSkin((p) => {
    paintPersonBody(
      p,
      {
        skin: "#d29d76",
        shade: "#b57f5c",
        hair: "#52504c",
        hairHi: "#6d6a64",
        templeGrey: "#a7a49e",
        eye: "#1e1a18",
        brow: "#45423e",
        mouth: "#92594a",
        glasses: "#c29c57",
        underTop: "#e6dfcf",
        underBottom: "#35302a",
        sideLength: 3,
      },
      301,
    );
    // Warm crow's-feet grin texels
    p.px("head", "front", 2, 6, "#b87e64");
    p.px("head", "front", 5, 6, "#b87e64");
  });
}

export function createCollectorClothes(): Skin {
  return createSkin(
    (p) => {
      const cardigan = "#6e4c32";
      const rib = "#5a3d28";
      const shirt = "#e7e0d0";
      const slacks = "#332e2a";
      const slipper = "#211d1a";

      // Warm brown knitted cardigan over cream button-up shirt
      p.fill("torso", "all", cardigan);
      p.grain("torso", "all", 0.08, 401);
      // Ribbed center V-neck revealing shirt
      p.rect("torso", "front", 3, 0, 2, 4, shirt);
      p.px("torso", "front", 3, 1, "#c7bfa8");
      p.rect("torso", "front", 2, 0, 1, 12, rib);
      p.rect("torso", "front", 5, 0, 1, 12, rib);
      // Wooden cardigan buttons
      p.px("torso", "front", 4, 5, "#2e1f14");
      p.px("torso", "front", 4, 7, "#2e1f14");
      p.px("torso", "front", 4, 9, "#2e1f14");
      // Pockets
      p.rect("torso", "front", 0, 7, 2, 3, rib);
      p.rect("torso", "front", 6, 7, 2, 3, rib);

      // Sleeves (roll slightly revealing wrists/hands)
      for (const arm of ["armR", "armL"] as const) {
        p.fill(arm, "all", cardigan);
        p.grain(arm, "all", 0.07, arm === "armR" ? 402 : 403);
        p.rect(arm, "front", 0, 8, 4, 1, rib);
        p.rect(arm, "back", 0, 8, 4, 1, rib);
        p.rect(arm, "left", 0, 8, 4, 1, rib);
        p.rect(arm, "right", 0, 8, 4, 1, rib);
        p.erase(arm, "front", 0, 9, 4, 3);
        p.erase(arm, "back", 0, 9, 4, 3);
        p.erase(arm, "left", 0, 9, 4, 3);
        p.erase(arm, "right", 0, 9, 4, 3);
        p.clear(arm, "bottom");
      }

      // Corduroy trousers + cloth slippers
      for (const leg of ["legR", "legL"] as const) {
        p.fill(leg, "all", slacks);
        p.grain(leg, "all", 0.05, leg === "legR" ? 404 : 405);
        for (const f of ["front", "back", "left", "right"] as const) {
          p.rect(leg, f, 0, 10, 4, 2, slipper);
        }
        p.fill(leg, "bottom", "#14110f");
      }
    },
    { transparent: true },
  );
}

/** Generate varied crew/VIP bodies with optional panic expressions. */
export function createCrewBody(variant: number, panic = false): Skin {
  const rng = makeRng(700 + variant * 31);
  const skins = ["#d4a682", "#c89672", "#dbb391", "#bd8a67"];
  const shades = ["#b58462", "#a57352", "#ba8f6f", "#99694a"];
  const hairs = ["#222225", "#4c4a47", "#6e6c67", "#8e8c87", "#2e241d"];
  const si = variant % skins.length;
  const hi = Math.floor(rng() * hairs.length);
  const hasGlasses = variant === 0 || variant === 2 || variant === 5 || variant === 11;
  const hasMustache = variant === 1 || variant === 7;
  return createSkin((p) => {
    paintPersonBody(
      p,
      {
        skin: skins[si]!,
        shade: shades[si]!,
        hair: hairs[hi]!,
        hairHi: hairs[(hi + 1) % hairs.length]!,
        templeGrey: variant < 4 ? "#a9a7a2" : undefined,
        eye: "#16191f",
        brow: hairs[hi]!,
        mouth: "#8a5648",
        glasses: hasGlasses ? "#b7b9bd" : undefined,
        mustache: hasMustache ? hairs[hi]! : undefined,
        panic,
        underTop: "#28323e",
        underBottom: "#1d242c",
        sideLength: variant % 3 === 0 ? 2 : 3,
      },
      700 + variant * 17,
    );
  });
}
