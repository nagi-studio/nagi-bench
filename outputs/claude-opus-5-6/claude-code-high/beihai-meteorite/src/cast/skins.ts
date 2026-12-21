import { createSkin, type SkinPainter } from "@agentbench/voxel-kit";
import type { CanvasTexture } from "three";

/** Everything that makes a person is painted here, texel by texel. */

export type Expr = "neutral" | "blink" | "talk" | "smile" | "narrow" | "scream" | "closed";
export const EXPRESSIONS: Expr[] = ["neutral", "blink", "talk", "smile", "narrow", "scream", "closed"];

export interface FaceSpec {
  skin: string;
  shade: string;
  hair: string;
  /** short crop, receding, bald with fringe, or a bob. */
  style: "crop" | "receding" | "fringe" | "bob" | "side";
  brow: string;
  iris: string;
  lip: string;
  glasses?: string;
  old?: boolean;
  blush?: string;
  stubble?: string;
  nose?: string;
}

function head(p: SkinPainter, s: FaceSpec, e: Expr): void {
  p.fill("head", "all", s.skin);
  p.fill("head", "bottom", s.shade);
  const f = (x: number, y: number, w: number, h: number, c: string) => p.rect("head", "front", x, y, w, h, c);

  // hair mass, shared by every side of the cube
  p.fill("head", "top", s.style === "fringe" ? s.skin : s.hair);
  p.fill("head", "back", s.hair);
  p.rect("head", "back", 0, 6, 8, 2, s.skin);
  for (const side of ["left", "right"] as const) {
    const front = side === "left" ? 0 : 7;
    p.rect("head", side, 0, 0, 8, 3, s.hair);
    p.rect("head", side, side === "left" ? 3 : 0, 3, 5, 2, s.hair);
    p.rect("head", side, side === "left" ? 3 : 4, 4, 1, 2, s.shade); // ear
    if (s.style === "fringe") {
      p.rect("head", side, 0, 0, 8, 2, s.skin);
      p.rect("head", side, front === 0 ? 3 : 0, 2, 5, 3, s.hair);
    }
    if (s.style === "bob") p.rect("head", side, side === "left" ? 1 : 0, 3, 7, 4, s.hair);
  }
  if (s.style === "crop") {
    f(0, 0, 8, 1, s.hair);
    f(0, 1, 1, 2, s.hair);
    f(7, 1, 1, 2, s.hair);
    f(1, 1, 6, 1, s.hair);
  } else if (s.style === "receding") {
    f(0, 0, 8, 1, s.hair);
    f(0, 1, 1, 2, s.hair);
    f(7, 1, 1, 2, s.hair);
    f(3, 1, 2, 1, s.hair);
  } else if (s.style === "side") {
    f(0, 0, 8, 1, s.hair);
    f(0, 1, 5, 1, s.hair);
    f(0, 2, 1, 1, s.hair);
    f(7, 1, 1, 2, s.hair);
  } else if (s.style === "bob") {
    f(0, 0, 8, 2, s.hair);
    f(0, 2, 1, 5, s.hair);
    f(7, 2, 1, 5, s.hair);
  } else {
    f(0, 2, 1, 2, s.hair);
    f(7, 2, 1, 2, s.hair);
  }

  // planes of the face
  f(3, 5, 2, 1, s.nose ?? s.shade);
  if (s.blush) {
    f(1, 5, 1, 1, s.blush);
    f(6, 5, 1, 1, s.blush);
  }
  if (s.stubble) {
    f(1, 7, 6, 1, s.stubble);
  }
  if (s.old) {
    f(1, 6, 1, 1, s.shade);
    f(6, 6, 1, 1, s.shade);
    f(2, 2, 4, 1, s.shade);
  }

  const white = "#f1ede4";
  if (e === "scream") {
    f(1, 2, 2, 1, s.brow);
    f(5, 2, 2, 1, s.brow);
    f(1, 3, 2, 2, white);
    f(5, 3, 2, 2, white);
    f(2, 4, 1, 1, s.iris);
    f(5, 4, 1, 1, s.iris);
    f(3, 5, 2, 2, "#2a0c0c");
    f(2, 6, 1, 1, s.lip);
    f(5, 6, 1, 1, s.lip);
    return;
  }
  f(1, 3, 2, 1, s.brow);
  f(5, 3, 2, 1, s.brow);
  if (e === "blink" || e === "closed") {
    f(1, 4, 2, 1, s.shade);
    f(5, 4, 2, 1, s.shade);
  } else {
    f(1, 4, 1, 1, e === "narrow" ? s.shade : white);
    f(2, 4, 1, 1, s.iris);
    f(5, 4, 1, 1, s.iris);
    f(6, 4, 1, 1, e === "narrow" ? s.shade : white);
  }
  if (s.glasses) {
    f(0, 4, 1, 1, s.glasses);
    f(3, 3, 2, 1, s.glasses);
    f(7, 4, 1, 1, s.glasses);
    p.rect("head", "left", 0, 4, 3, 1, s.glasses);
    p.rect("head", "right", 5, 4, 3, 1, s.glasses);
  }
  if (e === "talk") {
    f(3, 6, 2, 1, "#4a1c18");
    f(2, 6, 1, 1, s.lip);
    f(5, 6, 1, 1, s.lip);
    f(3, 7, 2, 1, s.lip);
  } else if (e === "smile") {
    f(2, 6, 4, 1, s.lip);
    f(1, 5, 1, 1, s.lip);
    f(6, 5, 1, 1, s.lip);
  } else {
    f(2, 6, 4, 1, s.lip);
  }
}

export function bodySet(s: FaceSpec): Record<Expr, CanvasTexture> {
  const out = {} as Record<Expr, CanvasTexture>;
  for (const e of EXPRESSIONS) {
    out[e] = createSkin((p) => {
      for (const part of ["torso", "armR", "armL", "legR", "legL"] as const) p.fill(part, "all", s.skin);
      p.grain("armR", "all", 0.04).grain("armL", "all", 0.04);
      head(p, s, e);
      p.grain("head", ["left", "right", "back", "top"], 0.08, 3);
    }).texture;
  }
  return out;
}

const SIDES = ["front", "back", "left", "right"] as const;

function ring(p: SkinPainter, part: "armR" | "armL" | "legR" | "legL" | "torso", y: number, h: number, c: string): void {
  for (const f of SIDES) p.rect(part, f, 0, y, part === "torso" ? 8 : 4, h, c);
}

/** Zhang Beihai in Beijing: a dark overcoat that hides a uniform but not a posture. */
export const coat = () => createSkin((p) => {
  const c = "#23272f", d = "#171a20", l = "#323844";
  p.fill("torso", "all", c).fill("armR", "all", c).fill("armL", "all", c);
  p.rect("torso", "front", 3, 0, 2, 4, "#c9c5b8").rect("torso", "front", 2, 0, 1, 3, l).rect("torso", "front", 5, 0, 1, 3, l);
  p.rect("torso", "front", 3, 1, 1, 3, "#3b2c2a").rect("torso", "front", 3, 4, 1, 8, d);
  p.px("torso", "front", 4, 6, "#6f6a5c").px("torso", "front", 4, 8, "#6f6a5c").px("torso", "front", 4, 10, "#6f6a5c");
  p.rect("torso", "back", 3, 6, 2, 6, d);
  ring(p, "torso", 0, 1, l);
  p.rect("torso", "front", 3, 0, 2, 1, "#c9c5b8");
  for (const a of ["armR", "armL"] as const) {
    ring(p, a, 8, 1, d);
    for (const f of SIDES) p.erase(a, f, 0, 10, 4, 2);
    p.clear(a, "bottom");
  }
  for (const g of ["legR", "legL"] as const) {
    p.fill(g, "all", "#1c1f26");
    ring(p, g, 0, 4, c);
    ring(p, g, 10, 2, "#0e0f12");
  }
  p.grain("torso", "all", 0.1).grain("armR", "all", 0.1).grain("armL", "all", 0.1).grain("legR", "all", 0.08).grain("legL", "all", 0.08);
}, { transparent: true }).texture;

/** At the machine and in the basement: rolled-up shirtsleeves, leather apron. */
export const workshirt = (gloves: boolean) => createSkin((p) => {
  const c = "#5a6250", d = "#434a3c", ap = "#3a2f27";
  p.fill("torso", "all", c).fill("armR", "all", c).fill("armL", "all", c);
  p.rect("torso", "front", 1, 3, 6, 9, ap).rect("torso", "front", 2, 1, 1, 2, ap).rect("torso", "front", 5, 1, 1, 2, ap);
  p.rect("torso", "front", 2, 7, 4, 3, "#2c231d").rect("torso", "back", 0, 8, 8, 1, ap);
  p.rect("torso", "front", 3, 0, 2, 1, d);
  for (const a of ["armR", "armL"] as const) {
    ring(p, a, 6, 1, d);
    if (gloves) {
      for (const f of SIDES) p.erase(a, f, 0, 7, 4, 2);
      ring(p, a, 9, 3, "#8a6a42");
      p.fill(a, "bottom", "#8a6a42");
    } else {
      for (const f of SIDES) p.erase(a, f, 0, 7, 4, 5);
      p.clear(a, "bottom");
    }
  }
  for (const g of ["legR", "legL"] as const) {
    p.fill(g, "all", "#2a2e2b");
    ring(p, g, 10, 2, "#121312");
  }
  p.grain("torso", "all", 0.1).grain("armR", "all", 0.1).grain("armL", "all", 0.1);
}, { transparent: true }).texture;

/** The collector: quilted waistcoat over a wool jumper, chalk-dusty cuffs. */
export const waistcoat = () => createSkin((p) => {
  const v = "#3d4a5c", w = "#9a6a3f", d = "#2c3645";
  p.fill("torso", "all", v).fill("armR", "all", w).fill("armL", "all", w);
  for (let y = 2; y < 12; y += 3) ring(p, "torso", y, 1, d);
  p.rect("torso", "front", 3, 0, 2, 12, w).rect("torso", "front", 3, 0, 2, 1, "#d8cdb6");
  p.px("torso", "front", 2, 4, "#c8a45c").px("torso", "front", 2, 7, "#c8a45c").px("torso", "front", 2, 10, "#c8a45c");
  p.rect("torso", "front", 6, 3, 1, 2, "#d9d3c4");
  for (const a of ["armR", "armL"] as const) {
    ring(p, a, 9, 1, "#7a5230");
    for (const f of SIDES) p.erase(a, f, 0, 10, 4, 2);
    p.clear(a, "bottom");
  }
  for (const g of ["legR", "legL"] as const) {
    p.fill(g, "all", "#4b443c");
    ring(p, g, 10, 2, "#1e1a17");
  }
  p.grain("torso", "all", 0.12).grain("armR", "all", 0.14).grain("armL", "all", 0.14).grain("legR", "all", 0.08).grain("legL", "all", 0.08);
}, { transparent: true }).texture;

export type Visor = "gold" | "clear" | "cracked" | "blood";

export interface SuitSpec {
  shell: string;
  shade: string;
  stripe: string;
  visor: Visor;
  /** Right outer glove removed; only the thin liner is left. */
  bareRight?: boolean;
}

/**
 * The spacesuit. The orange banding is a story element: the same cloth is
 * wrapped around the beef in the basement.
 */
export const suit = (s: SuitSpec) => createSkin((p) => {
  const dark = "#39404d", metal = "#8d96a5";
  p.fill("head", "all", s.shell).fill("torso", "all", s.shell);
  p.fill("armR", "all", s.shell).fill("armL", "all", s.shell).fill("legR", "all", s.shell).fill("legL", "all", s.shell);

  // helmet
  p.rect("head", "top", 3, 0, 2, 8, s.stripe);
  p.rect("head", "back", 3, 0, 2, 8, s.shade).rect("head", "back", 1, 5, 6, 1, dark);
  for (const f of ["left", "right"] as const) p.rect("head", f, 3, 3, 3, 3, dark).rect("head", f, 4, 4, 1, 1, s.stripe).rect("head", f, 0, 7, 8, 1, s.shade);
  p.rect("head", "front", 0, 0, 8, 8, s.shell).rect("head", "front", 0, 7, 8, 1, s.shade);
  if (s.visor === "gold") {
    const g = ["#f3cf7c", "#dca84a", "#b97d2e", "#8b5524", "#5d3620", "#3a2420"];
    g.forEach((c, i) => p.rect("head", "front", 1, i + 1, 6, 1, c));
    p.rect("head", "front", 1, 1, 2, 1, "#fff1c4").px("head", "front", 1, 2, "#ffe6a0").px("head", "front", 5, 5, "#6d86a8").rect("head", "front", 2, 6, 4, 1, "#31435f");
  } else {
    p.erase("head", "front", 1, 1, 6, 6);
    p.px("head", "front", 6, 1, "#cfe4f2");
    if (s.visor !== "clear") {
      const k = s.visor === "blood" ? "#9fb0bd" : "#e4eef4";
      for (const [x, y] of [[4, 3], [3, 4], [5, 2], [2, 5], [6, 1], [2, 2], [1, 1], [5, 4], [6, 5]] as const) p.px("head", "front", x, y, k);
      p.px("head", "front", 4, 3, "#0b0d12");
    }
    if (s.visor === "blood") {
      for (const [x, y] of [[4, 4], [4, 5], [3, 5], [5, 6], [2, 6], [4, 6], [3, 6], [5, 5], [6, 6]] as const) p.px("head", "front", x, y, (x + y) % 3 ? "#6e1115" : "#4a0b0e");
    }
  }

  // torso
  ring(p, "torso", 0, 1, metal);
  p.rect("torso", "front", 1, 3, 6, 4, dark).rect("torso", "front", 2, 4, 2, 1, "#9fd0e0").px("torso", "front", 5, 4, "#7fe0a0").px("torso", "front", 5, 5, s.stripe).rect("torso", "front", 2, 6, 3, 1, "#59616f");
  ring(p, "torso", 9, 1, s.shade);
  p.rect("torso", "front", 0, 10, 8, 1, s.stripe).rect("torso", "back", 0, 10, 8, 1, s.stripe);
  p.rect("torso", "left", 1, 1, 2, 8, s.shade).rect("torso", "right", 1, 1, 2, 8, s.shade);

  for (const a of ["armR", "armL"] as const) {
    ring(p, a, 2, 2, s.stripe);
    ring(p, a, 6, 1, s.shade);
    if (a === "armR" && s.bareRight) {
      ring(p, a, 8, 1, "#c9a25a");
      ring(p, a, 9, 3, "#a79c8c");
      for (const f of SIDES) p.rect(a, f, 1, 10, 1, 2, "#8f8474").rect(a, f, 3, 10, 1, 2, "#8f8474");
      p.fill(a, "bottom", "#9b9080");
    } else {
      ring(p, a, 8, 1, metal);
      ring(p, a, 9, 3, "#525a68");
      for (const f of SIDES) p.rect(a, f, 1, 10, 1, 2, "#434a57").rect(a, f, 3, 10, 1, 2, "#434a57");
      p.fill(a, "bottom", "#434a57");
    }
  }
  for (const g of ["legR", "legL"] as const) {
    ring(p, g, 2, 1, s.stripe);
    ring(p, g, 5, 1, s.shade);
    ring(p, g, 9, 3, "#525a68");
    p.fill(g, "bottom", dark);
  }
  p.grain("torso", "all", 0.04).grain("armR", "all", 0.04).grain("armL", "all", 0.04).grain("legR", "all", 0.04).grain("legL", "all", 0.04).grain("head", ["left", "right", "back", "top"], 0.03);
}, { transparent: true }).texture;

export const FACES = {
  zhang: { skin: "#c79a74", shade: "#a87c5a", hair: "#15161a", style: "crop", brow: "#5d4738", iris: "#140f0d", lip: "#a5745a", stubble: "#ba8d69", nose: "#b98b67" },
  collector: { skin: "#d8a581", shade: "#b98261", hair: "#8d8a86", style: "receding", brow: "#a79a8f", iris: "#2a1c14", lip: "#b0705a", glasses: "#9c7a4c", old: true, blush: "#dc957a" },
  chief: { skin: "#d9b08e", shade: "#bb8e6c", hair: "#e8e6e1", style: "receding", brow: "#d5d2cb", iris: "#2a1f18", lip: "#b27a65", glasses: "#a08c6c", old: true },
  second: { skin: "#cfa07b", shade: "#b0805c", hair: "#a7a6a4", style: "fringe", brow: "#8d8a86", iris: "#231a14", lip: "#9c6150", old: true },
  third: { skin: "#d2a988", shade: "#b28766", hair: "#5a5856", style: "side", brow: "#8a6f5c", iris: "#231a14", lip: "#a87260", old: true, glasses: "#7d6a56" },
  young: { skin: "#dcb492", shade: "#c0946f", hair: "#1d1a19", style: "side", brow: "#80604c", iris: "#1d1512", lip: "#ad6b58" },
  crewA: { skin: "#d0a27d", shade: "#b1825e", hair: "#211e1d", style: "crop", brow: "#775642", iris: "#1d1512", lip: "#9c5f4d" },
  crewB: { skin: "#e0b998", shade: "#c39a77", hair: "#1b1718", style: "bob", brow: "#87654f", iris: "#1d1512", lip: "#b5655a" },
  crewC: { skin: "#c49470", shade: "#a47652", hair: "#3b3836", style: "receding", brow: "#7a5a46", iris: "#1d1512", lip: "#9a624e", glasses: "#6f5a48" },
  photographer: { skin: "#d6a983", shade: "#b88862", hair: "#1c1a1a", style: "side", brow: "#7c5a45", iris: "#1d1512", lip: "#a36553" },
} satisfies Record<string, FaceSpec>;
