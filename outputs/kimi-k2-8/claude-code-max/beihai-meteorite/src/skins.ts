import { createSkin, type Skin, type SkinPainter } from "@agentbench/voxel-kit";
import { hash3 } from "./util";

/**
 * Casting & costume. Identity is painted into the 64x64 sheets, never built.
 * All faces are drawn with the same grammar: brow row, eye row, mouth row.
 */

interface FaceSpec {
  skin: string;
  shade: string;
  hair: string;
  hairStyle: "military" | "receding" | "sidepart" | "bun" | "short" | "bald";
  brow: string;
  browAngle: -1 | 0 | 1; // -1 stern, 0 neutral, 1 raised
  pupil: string;
  mouth: string;
  smile?: boolean;
  glasses?: boolean;
  ageLines?: boolean;
}

function paintFace(p: SkinPainter, f: FaceSpec): void {
  // Base skin over the whole head.
  p.fill("head", "all", f.skin);
  p.fill("head", ["left", "right"], f.shade);
  // Ears.
  p.px("head", "left", 3, 4, f.skin);
  p.px("head", "right", 4, 4, f.skin);

  // Hair.
  const h = f.hair;
  p.fill("head", "top", h);
  if (f.hairStyle === "military") {
    p.rect("head", "front", 0, 0, 8, 2, h);
    p.rect("head", "back", 0, 0, 8, 6, h);
    p.rect("head", "left", 0, 0, 8, 4, h);
    p.rect("head", "right", 0, 0, 8, 4, h);
    p.rect("head", "back", 0, 6, 8, 1, f.shade); // tapered neck
  } else if (f.hairStyle === "receding") {
    p.rect("head", "front", 0, 0, 8, 1, h);
    p.rect("head", "front", 0, 1, 1, 1, h);
    p.rect("head", "front", 7, 1, 1, 1, h);
    p.rect("head", "back", 0, 0, 8, 5, h);
    p.rect("head", "left", 0, 0, 8, 2, h);
    p.rect("head", "right", 0, 0, 8, 2, h);
    p.rect("head", "left", 5, 2, 3, 2, h);
    p.rect("head", "right", 0, 2, 3, 2, h);
  } else if (f.hairStyle === "sidepart") {
    p.rect("head", "front", 0, 0, 8, 2, h);
    p.rect("head", "front", 0, 2, 2, 1, h);
    p.rect("head", "back", 0, 0, 8, 5, h);
    p.rect("head", "left", 0, 0, 8, 4, h);
    p.rect("head", "right", 0, 0, 8, 4, h);
  } else if (f.hairStyle === "bun") {
    p.rect("head", "front", 0, 0, 8, 2, h);
    p.rect("head", "back", 0, 0, 8, 7, h);
    p.rect("head", "left", 0, 0, 8, 5, h);
    p.rect("head", "right", 0, 0, 8, 5, h);
  } else if (f.hairStyle === "short") {
    p.rect("head", "front", 0, 0, 8, 2, h);
    p.rect("head", "back", 0, 0, 8, 5, h);
    p.rect("head", "left", 0, 0, 8, 3, h);
    p.rect("head", "right", 0, 0, 8, 3, h);
  }
  // Brow line (row 2), eyes (row 3), nose hint (row 4-5), mouth (row 6).
  const by = f.browAngle === 1 ? 1 : 2;
  p.rect("head", "front", 1, by, 2, 1, f.brow);
  p.rect("head", "front", 5, f.browAngle === -1 ? 3 : by, 2, 1, f.brow);
  if (f.browAngle === -1) p.px("head", "front", 5, 2, f.brow);
  if (f.glasses) {
    p.rect("head", "front", 0, 3, 8, 1, "#2e2a26");
    p.px("head", "front", 1, 3, "#d8e2ea");
    p.px("head", "front", 6, 3, "#d8e2ea");
  } else {
    p.px("head", "front", 1, 3, "#f2f2f0");
    p.px("head", "front", 2, 3, f.pupil);
    p.px("head", "front", 5, 3, f.pupil);
    p.px("head", "front", 6, 3, "#f2f2f0");
  }
  p.px("head", "front", 3, 5, f.shade);
  p.px("head", "front", 4, 5, f.shade);
  if (f.smile) {
    p.px("head", "front", 2, 5, f.mouth);
    p.rect("head", "front", 3, 6, 2, 1, f.mouth);
    p.px("head", "front", 5, 5, f.mouth);
  } else {
    p.rect("head", "front", 3, 6, 2, 1, f.mouth);
  }
  if (f.ageLines) {
    p.px("head", "front", 0, 4, f.shade);
    p.px("head", "front", 7, 4, f.shade);
    p.px("head", "front", 1, 6, f.shade);
    p.px("head", "front", 6, 6, f.shade);
  }
}

function paintBodySkin(p: SkinPainter, skin: string, shade: string): void {
  for (const part of ["torso", "armR", "armL", "legR", "legL"] as const) {
    p.fill(part, "all", skin);
  }
  p.fill("armR", ["left", "right", "back"], shade);
  p.fill("armL", ["left", "right", "back"], shade);
}

/** 章北海 — crew-cut, stern brows, level mouth. */
export function makeZhangBody(): Skin {
  return createSkin((p) => {
    paintBodySkin(p, "#c9915e", "#b57f4f");
    paintFace(p, {
      skin: "#c9915e", shade: "#b57f4f", hair: "#17181c", hairStyle: "military",
      brow: "#1c1a18", browAngle: -1, pupil: "#23262e", mouth: "#8a5a48",
    });
  });
}

/** 收藏者 — silver-haired, glasses, permanent smile. */
export function makeCollectorBody(): Skin {
  return createSkin((p) => {
    paintBodySkin(p, "#d8a377", "#c28e63");
    paintFace(p, {
      skin: "#d8a377", shade: "#c28e63", hair: "#b9b9b4", hairStyle: "receding",
      brow: "#8f8f8a", browAngle: 1, pupil: "#2b2b30", mouth: "#96604c",
      smile: true, glasses: true, ageLines: true,
    });
  });
}

const CROWD_FACES: FaceSpec[] = [
  { skin: "#c9915e", shade: "#b57f4f", hair: "#1b1c20", hairStyle: "short", brow: "#22201e", browAngle: 0, pupil: "#262a33", mouth: "#8a5a48" },
  { skin: "#d8a377", shade: "#c28e63", hair: "#3a2e24", hairStyle: "sidepart", brow: "#33291f", browAngle: 0, pupil: "#2b2b30", mouth: "#96604c", smile: true },
  { skin: "#b57f52", shade: "#a26f45", hair: "#101114", hairStyle: "bun", brow: "#191715", browAngle: 0, pupil: "#20242c", mouth: "#7d5140" },
  { skin: "#e0b088", shade: "#cb9c74", hair: "#6e6e6a", hairStyle: "receding", brow: "#5c5c58", browAngle: 1, pupil: "#2b2b30", mouth: "#96604c", ageLines: true },
  { skin: "#c9915e", shade: "#b57f4f", hair: "#24262b", hairStyle: "military", brow: "#1c1a18", browAngle: 0, pupil: "#23262e", mouth: "#8a5a48" },
  { skin: "#d8a377", shade: "#c28e63", hair: "#191a1e", hairStyle: "short", brow: "#22201e", browAngle: 0, pupil: "#262a33", mouth: "#8a5a48", smile: true },
];

export function makeCrowdBody(index: number): Skin {
  const face = CROWD_FACES[index % CROWD_FACES.length]!;
  return createSkin((p) => {
    paintBodySkin(p, face.skin, face.shade);
    paintFace(p, face);
  });
}

/** 章北海 ground uniform: olive jacket, dark trousers, black boots. */
export function makeZhangUniform(): Skin {
  return createSkin((p) => {
    const olive = "#4a5140", oliveD = "#3f4636", seam = "#343a2e", boot = "#22252a";
    p.fill("torso", "all", olive);
    p.fill("torso", "front", olive);
    p.rect("torso", "front", 3, 1, 1, 10, seam); // placket
    p.rect("torso", "front", 1, 3, 2, 2, oliveD); // pockets
    p.rect("torso", "front", 5, 3, 2, 2, oliveD);
    p.rect("torso", "front", 0, 0, 8, 1, seam); // collar
    p.rect("torso", "front", 0, 11, 8, 1, "#26292e"); // belt
    p.rect("torso", "back", 0, 11, 8, 1, "#26292e");
    p.rect("torso", "left", 0, 11, 4, 1, "#26292e");
    p.rect("torso", "right", 0, 11, 4, 1, "#26292e");
    p.px("torso", "front", 3, 2, "#c8b46a"); // insignia pip
    for (const arm of ["armR", "armL"] as const) {
      p.fill(arm, "all", olive);
      p.rect(arm, "front", 0, 0, 4, 2, oliveD); // shoulder
      p.rect(arm, "back", 0, 0, 4, 2, oliveD);
      p.erase(arm, "front", 0, 10, 4, 2); // hands bare
      p.erase(arm, "back", 0, 10, 4, 2);
      p.erase(arm, "left", 0, 10, 4, 2);
      p.erase(arm, "right", 0, 10, 4, 2);
    }
    for (const leg of ["legR", "legL"] as const) {
      p.fill(leg, "all", "#3a4034");
      p.rect(leg, "front", 0, 9, 4, 3, boot);
      p.rect(leg, "back", 0, 9, 4, 3, boot);
      p.rect(leg, "left", 0, 9, 4, 3, boot);
      p.rect(leg, "right", 0, 9, 4, 3, boot);
      p.rect(leg, "bottom", 0, 0, 4, 4, boot);
    }
    p.grain("torso", "all", 0.08, 7);
  }, { transparent: true });
}

/** 收藏者 costume: dark mandarin jacket with frog buttons. */
export function makeCollectorGown(): Skin {
  return createSkin((p) => {
    const gown = "#2b333c", gownD = "#222932";
    p.fill("torso", "all", gown);
    p.rect("torso", "front", 3, 1, 1, 10, gownD); // front overlap
    for (let y = 2; y <= 8; y += 2) {
      p.px("torso", "front", 3, y, "#c8b46a"); // frog buttons
      p.px("torso", "front", 4, y, "#1a2027");
    }
    p.rect("torso", "front", 0, 0, 8, 1, gownD); // collar
    for (const arm of ["armR", "armL"] as const) {
      p.fill(arm, "all", gown);
      p.erase(arm, "front", 0, 10, 4, 2);
      p.erase(arm, "back", 0, 10, 4, 2);
      p.erase(arm, "left", 0, 10, 4, 2);
      p.erase(arm, "right", 0, 10, 4, 2);
      p.rect(arm, "front", 0, 9, 4, 1, gownD); // cuff
    }
    for (const leg of ["legR", "legL"] as const) {
      p.fill(leg, "all", "#33363c");
      p.rect(leg, "front", 0, 10, 4, 2, "#1d1f24");
      p.rect(leg, "back", 0, 10, 4, 2, "#1d1f24");
      p.rect(leg, "left", 0, 10, 4, 2, "#1d1f24");
      p.rect(leg, "right", 0, 10, 4, 2, "#1d1f24");
      p.rect(leg, "bottom", 0, 0, 4, 4, "#1d1f24");
    }
    p.grain("torso", "all", 0.07, 21);
  }, { transparent: true });
}

/** ------------------------------------------------------------------ */
/** Pressure suit. One factory, repaintable visor state per wearer.     */
/** ------------------------------------------------------------------ */

export type VisorState = "gold" | "dark" | "clear" | "cracked";

export interface SuitOptions {
  tint?: string;
  stripe?: string | null;   // shoulder stripe colour (target marking)
  flag?: boolean;           // red flag patch on the left arm
  visor: VisorState;
  gloveOff?: boolean;       // right hand bare
}

export interface SuitSkin {
  skin: Skin;
  state: SuitOptions;
  set(next: Partial<SuitOptions>): void;
}

function paintSuit(p: SkinPainter, o: SuitOptions): void {
  const white = o.tint ?? "#e7e9ec";
  const shadeC = "#cdd2d9";
  const trim = "#aab2bd";
  const glove = "#dfe2e7";

  // Helmet shell.
  p.fill("head", "all", white);
  p.rect("head", "top", 2, 2, 4, 4, shadeC);
  p.rect("head", "back", 1, 1, 6, 6, shadeC); // backpack neck ring
  // Visor on the front face.
  if (o.visor === "gold") {
    p.rect("head", "front", 1, 2, 6, 5, "#caa04a");
    p.px("head", "front", 2, 3, "#ecd28a");
    p.px("head", "front", 3, 3, "#e2c474");
    p.rect("head", "front", 1, 6, 6, 1, "#8a6c2e");
  } else if (o.visor === "dark") {
    p.rect("head", "front", 1, 2, 6, 5, "#232830");
    p.px("head", "front", 2, 3, "#4a5866");
    p.px("head", "front", 3, 3, "#39434e");
    p.rect("head", "front", 1, 6, 6, 1, "#151920");
  } else if (o.visor === "clear") {
    // Erase the visor so the face underneath shows through.
    p.erase("head", "front", 1, 2, 6, 5);
    p.rect("head", "front", 1, 6, 6, 1, trim);
  } else {
    // Cracked: dark, webbed with fractures, blood misting inside.
    p.rect("head", "front", 1, 2, 6, 5, "#3a3f47");
    p.px("head", "front", 3, 3, "#e8ecf2");
    p.px("head", "front", 3, 4, "#dfe4ec");
    p.px("head", "front", 4, 4, "#e8ecf2");
    p.px("head", "front", 4, 5, "#c9ced6");
    p.px("head", "front", 2, 2, "#d5dae2");
    p.px("head", "front", 5, 5, "#d5dae2");
    p.px("head", "front", 6, 3, "#c9ced6");
    p.px("head", "front", 1, 4, "#c9ced6");
    p.px("head", "front", 5, 2, "#b8bec8");
    p.px("head", "front", 2, 6, "#7d2020");
    p.px("head", "front", 4, 6, "#8e2424");
    p.px("head", "front", 5, 6, "#6d1b1b");
  }

  // Torso: chest pack + life-support back.
  p.fill("torso", "all", white);
  p.rect("torso", "front", 1, 2, 6, 6, shadeC); // chest pack
  p.rect("torso", "front", 2, 3, 4, 2, "#8f9aa8"); // display
  p.px("torso", "front", 2, 6, "#c23b2e"); // buttons
  p.px("torso", "front", 3, 6, "#3e7dc2");
  p.px("torso", "front", 4, 6, "#3fae62");
  p.px("torso", "front", 5, 6, "#c8b46a");
  p.rect("torso", "front", 0, 10, 8, 2, trim); // waist ring
  p.fill("torso", "back", shadeC); // backpack
  p.rect("torso", "back", 1, 1, 6, 4, trim);
  p.rect("torso", "back", 1, 6, 6, 5, white);
  p.rect("torso", "left", 0, 10, 4, 2, trim);
  p.rect("torso", "right", 0, 10, 4, 2, trim);

  // Arms with gloves; optional bare right hand.
  for (const arm of ["armR", "armL"] as const) {
    p.fill(arm, "all", white);
    p.rect(arm, "front", 0, 8, 4, 1, trim); // cuff ring
    p.rect(arm, "back", 0, 8, 4, 1, trim);
    p.rect(arm, "left", 0, 8, 4, 1, trim);
    p.rect(arm, "right", 0, 8, 4, 1, trim);
    if (o.gloveOff && arm === "armR") {
      p.erase(arm, "front", 0, 9, 4, 3);
      p.erase(arm, "back", 0, 9, 4, 3);
      p.erase(arm, "left", 0, 9, 4, 3);
      p.erase(arm, "right", 0, 9, 4, 3);
    } else {
      p.rect(arm, "front", 0, 9, 4, 3, glove);
      p.rect(arm, "back", 0, 9, 4, 3, glove);
      p.rect(arm, "left", 0, 9, 4, 3, glove);
      p.rect(arm, "right", 0, 9, 4, 3, glove);
    }
    if (o.stripe) {
      p.rect(arm, "front", 0, 1, 4, 1, o.stripe);
      p.rect(arm, "back", 0, 1, 4, 1, o.stripe);
    }
  }
  if (o.flag) {
    p.rect("armL", "front", 0, 3, 3, 2, "#c23b2e");
    p.px("armL", "front", 0, 3, "#e8c84a");
  }

  // Legs with boots.
  for (const leg of ["legR", "legL"] as const) {
    p.fill(leg, "all", white);
    p.rect(leg, "front", 0, 9, 4, 3, shadeC);
    p.rect(leg, "back", 0, 9, 4, 3, shadeC);
    p.rect(leg, "left", 0, 9, 4, 3, shadeC);
    p.rect(leg, "right", 0, 9, 4, 3, shadeC);
    p.rect(leg, "bottom", 0, 0, 4, 4, trim);
  }
  p.grain("torso", ["front", "back"], 0.04, 5);
}

export function makeSuit(initial: SuitOptions): SuitSkin {
  const state: SuitOptions = { ...initial };
  const skin = createSkin((p) => paintSuit(p, state), { transparent: true });
  return {
    skin,
    state,
    set(next: Partial<SuitOptions>) {
      let dirty = false;
      for (const key of Object.keys(next) as (keyof SuitOptions)[]) {
        if (state[key] !== next[key]) dirty = true;
      }
      if (!dirty) return;
      Object.assign(state, next);
      skin.repaint((p) => paintSuit(p, state));
    },
  };
}

/** Slight per-figure tint so the crowd is not one flat white. */
export function crowdTint(i: number): string {
  const tones = ["#e7e9ec", "#e2e5ea", "#eceef0", "#e5e6e2", "#eaebee"];
  return tones[i % tones.length]!;
}

/** Deterministic per-index hash for crowd variation. */
export function crowdHash(i: number, salt: number): number {
  return hash3(i * 7 + salt, salt * 13 + 1, i + salt * 3);
}
