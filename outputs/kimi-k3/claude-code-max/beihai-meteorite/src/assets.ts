import * as THREE from "three";
import {
  createSkin, createFigure, type Figure, type SkinPainter,
  buildVoxelGeometry, voxelMaterial, voxelModel,
} from "@agentbench/voxel-kit";

/* ------------------------------------------------------------------ bodies */

const SKIN = "#d9a97c";

function headBase(p: SkinPainter, skin: string, hair: string, style: "full" | "thin" | "bald"): void {
  p.fill("head", "all", skin);
  if (style !== "bald") p.fill("head", "top", hair);
  if (style === "full") {
    p.rect("head", "front", 0, 0, 8, 2, hair);
    p.rect("head", "left", 0, 0, 8, 4, hair);
    p.rect("head", "right", 0, 0, 8, 4, hair);
    p.rect("head", "back", 0, 0, 8, 5, hair);
  } else if (style === "thin") {
    p.rect("head", "front", 0, 0, 8, 1, hair);
    p.rect("head", "left", 0, 0, 8, 3, hair);
    p.rect("head", "right", 0, 0, 8, 3, hair);
    p.rect("head", "back", 0, 0, 8, 3, hair);
    // sparse crown: leave skin showing through
    for (let i = 0; i < 8; i += 2) p.px("head", "top", i, i % 4, skin);
  } else {
    p.rect("head", "left", 0, 1, 8, 3, hair);
    p.rect("head", "right", 0, 1, 8, 3, hair);
    p.rect("head", "back", 0, 1, 8, 3, hair);
  }
}

function face(p: SkinPainter, opts: { eyes?: string; brow?: string; mouthOpen?: boolean; mouthColor?: string; glasses?: boolean; mustache?: string }): void {
  const eyeWhite = opts.eyes ?? "#f4f4ee";
  const dark = "#1a1a20";
  const brow = opts.brow ?? "#2b2b33";
  if (opts.glasses) {
    p.rect("head", "front", 0, 4, 8, 1, dark);
    p.rect("head", "front", 1, 4, 2, 1, eyeWhite);
    p.rect("head", "front", 5, 4, 2, 1, eyeWhite);
  } else {
    p.rect("head", "front", 1, 4, 2, 1, eyeWhite);
    p.rect("head", "front", 5, 4, 2, 1, eyeWhite);
    p.px("head", "front", 2, 4, dark);
    p.px("head", "front", 6, 4, dark);
  }
  p.rect("head", "front", 1, 3, 2, 1, brow);
  p.rect("head", "front", 5, 3, 2, 1, brow);
  if (opts.mustache) p.rect("head", "front", 2, 5, 4, 1, opts.mustache);
  if (opts.mouthOpen) {
    p.rect("head", "front", 2, 6, 4, 1, "#3a1414");
    p.rect("head", "front", 3, 6, 2, 1, "#6a1e1e");
  } else {
    p.rect("head", "front", 2, 6, 4, 1, opts.mouthColor ?? "#8a5a3a");
  }
}

function bodyPaint(p: SkinPainter, skin: string): void {
  p.fill("torso", "all", skin);
  p.fill("armR", "all", skin);
  p.fill("armL", "all", skin);
  p.fill("legR", "all", skin);
  p.fill("legL", "all", skin);
}

export function zhangBody(): THREE.Texture {
  return createSkin((p) => {
    bodyPaint(p, SKIN);
    headBase(p, SKIN, "#20201f", "full");
    face(p, { brow: "#20201f" });
  }).texture;
}

export function collectorBody(): THREE.Texture {
  return createSkin((p) => {
    bodyPaint(p, "#d8a377");
    headBase(p, "#d8a377", "#c9c9c2", "thin");
    face(p, { eyes: "#f4f4ee", brow: "#b9b9b2", mouthColor: "#a06a4a" });
    // smile wrinkles at mouth corners
    p.px("head", "front", 1, 5, "#b98a63");
    p.px("head", "front", 6, 5, "#b98a63");
    p.px("head", "front", 1, 6, "#b98a63");
    p.px("head", "front", 6, 6, "#b98a63");
  }).texture;
}

interface FaceSpec { skin: string; hair: string; style: "full" | "thin" | "bald"; glasses?: boolean; mustache?: string; brow?: string }

function attendeeBody(spec: FaceSpec, open: boolean): THREE.Texture {
  return createSkin((p) => {
    bodyPaint(p, spec.skin);
    headBase(p, spec.skin, spec.hair, spec.style);
    face(p, { glasses: spec.glasses, mustache: spec.mustache, mouthOpen: open, brow: spec.brow ?? spec.hair });
  }).texture;
}

/** Three bystander face variants and the three targets, closed + shouting. */
export const attendeeBodies = {
  a: attendeeBody({ skin: "#d9a97c", hair: "#20201f", style: "full" }, false),
  b: attendeeBody({ skin: "#e2b58a", hair: "#5a3a22", style: "thin" }, false),
  c: attendeeBody({ skin: "#b98a5f", hair: "#141416", style: "full" }, false),
  t1: attendeeBody({ skin: "#d8a377", hair: "#8f8f8a", style: "thin", glasses: true }, false),
  t2: attendeeBody({ skin: "#e0b184", hair: "#3a3630", style: "bald" }, false),
  t3: attendeeBody({ skin: "#d9a97c", hair: "#2a2018", style: "full", mustache: "#2a2018" }, false),
};
export const attendeeBodiesOpen = {
  a: attendeeBody({ skin: "#d9a97c", hair: "#20201f", style: "full" }, true),
  b: attendeeBody({ skin: "#e2b58a", hair: "#5a3a22", style: "thin" }, true),
  c: attendeeBody({ skin: "#b98a5f", hair: "#141416", style: "full" }, true),
  t1: attendeeBody({ skin: "#d8a377", hair: "#8f8f8a", style: "thin", glasses: true }, true),
  t2: attendeeBody({ skin: "#e0b184", hair: "#3a3630", style: "bald" }, true),
  t3: attendeeBody({ skin: "#d9a97c", hair: "#2a2018", style: "full", mustache: "#2a2018" }, true),
};

/* ----------------------------------------------------------------- clothes */

export function civilianClothes(): THREE.Texture {
  return createSkin((p) => {
    const jacket = "#38424c", jacketD = "#2c3540", pants = "#2c3036", shoe = "#17191c";
    p.fill("torso", "all", jacket);
    p.rect("torso", "front", 3, 1, 2, 11, jacketD);       // zipper
    p.rect("torso", "front", 0, 0, 2, 2, jacketD);        // collar V left
    p.rect("torso", "front", 6, 0, 2, 2, jacketD);        // collar V right
    p.rect("torso", "front", 0, 8, 2, 2, "#4a5560");      // pocket flap
    p.rect("torso", "front", 6, 8, 2, 2, "#4a5560");
    p.fill("armR", "all", jacket);
    p.fill("armL", "all", jacket);
    p.rect("armR", "front", 0, 10, 4, 2, jacketD);        // cuffs
    p.rect("armL", "front", 0, 10, 4, 2, jacketD);
    p.fill("legR", "all", pants);
    p.fill("legL", "all", pants);
    p.rect("legR", "front", 0, 10, 4, 2, shoe);
    p.rect("legL", "front", 0, 10, 4, 2, shoe);
    p.rect("legR", "back", 0, 10, 4, 2, shoe);
    p.rect("legL", "back", 0, 10, 4, 2, shoe);
  }, { transparent: true }).texture;
}

export function collectorClothes(): THREE.Texture {
  return createSkin((p) => {
    const sweater = "#7a4436", sweaterD = "#5f3529", pants = "#5a524a", shoe = "#33302c";
    p.fill("torso", "all", sweater);
    p.rect("torso", "front", 3, 0, 2, 12, sweaterD);      // cardigan opening
    for (let y = 3; y < 11; y += 2) p.px("torso", "front", 4, y, "#d8c9a8"); // buttons
    p.rect("torso", "front", 0, 0, 8, 1, "#8a5244");      // collar
    p.fill("armR", "all", sweater);
    p.fill("armL", "all", sweater);
    p.rect("armR", "front", 0, 10, 4, 2, sweaterD);
    p.rect("armL", "front", 0, 10, 4, 2, sweaterD);
    p.fill("legR", "all", pants);
    p.fill("legL", "all", pants);
    p.rect("legR", "front", 0, 10, 4, 2, shoe);
    p.rect("legL", "front", 0, 10, 4, 2, shoe);
  }, { transparent: true }).texture;
}

const SUIT = "#d5dde2", SUIT_D = "#aab4ba", PACK = "#b8c2c8", BOOT = "#8f979d";

function paintSuit(p: SkinPainter, opts: { gloveOff?: boolean; cracked?: boolean }): void {
  // torso + limbs
  p.fill("torso", "all", SUIT);
  p.rect("torso", "front", 2, 4, 4, 3, "#6a7480");        // chest control panel
  p.px("torso", "front", 3, 5, "#d84a3a");
  p.px("torso", "front", 4, 5, "#4ad86a");
  p.px("torso", "front", 5, 5, "#e8c84a");
  p.rect("torso", "front", 0, 0, 8, 1, SUIT_D);           // neck ring
  p.rect("torso", "back", 1, 2, 6, 8, PACK);              // backpack
  p.rect("torso", "back", 3, 9, 2, 2, "#4a5258");         // nozzles
  for (const arm of ["armR", "armL"] as const) {
    p.fill(arm, "all", SUIT);
    p.rect(arm, "front", 0, 5, 4, 1, SUIT_D);             // elbow band
    p.rect(arm, "front", 0, 2, 2, 2, "#c23a2e");          // mission patch
    if (opts.gloveOff && arm === "armR") {
      // bare hand: skin texels where the glove would be
      for (const f of ["front", "back", "left", "right", "bottom"] as const) {
        p.rect(arm, f, 0, 9, 4, 3, SKIN);
      }
      p.rect(arm, "front", 0, 8, 4, 1, BOOT);             // cuff ring
    } else {
      p.rect(arm, "front", 0, 9, 4, 3, BOOT);
      p.rect(arm, "back", 0, 9, 4, 3, BOOT);
    }
  }
  for (const leg of ["legR", "legL"] as const) {
    p.fill(leg, "all", SUIT);
    p.rect(leg, "front", 0, 6, 4, 1, SUIT_D);
    p.rect(leg, "front", 0, 9, 4, 3, BOOT);
    p.rect(leg, "back", 0, 9, 4, 3, BOOT);
    p.rect(leg, "bottom", 0, 0, 4, 4, "#5a6268");
  }
  // helmet: painted ring; face window either erased (clear visor) or frosted
  p.fill("head", "all", "#e6ecef");
  p.rect("head", "left", 0, 4, 8, 2, SUIT_D);
  p.rect("head", "right", 0, 4, 8, 2, SUIT_D);
  p.rect("head", "back", 0, 6, 8, 2, PACK);
  if (opts.cracked) {
    // visor frosted by cracks; blood freezes against the inside
    p.fill("head", "front", "#dde4e8");
    p.rect("head", "front", 0, 0, 8, 1, SUIT_D);
    p.rect("head", "front", 0, 7, 8, 1, SUIT_D);
    const crack = "#f4f8fa";
    p.rect("head", "front", 3, 2, 1, 5, crack);
    p.rect("head", "front", 2, 3, 4, 1, crack);
    p.rect("head", "front", 4, 4, 3, 1, crack);
    p.rect("head", "front", 5, 2, 1, 3, crack);
    const blood = "#7e1c14";
    p.px("head", "front", 2, 2, blood); p.px("head", "front", 3, 5, blood);
    p.px("head", "front", 5, 5, blood); p.px("head", "front", 6, 3, blood);
    p.px("head", "front", 1, 4, blood); p.px("head", "front", 4, 6, blood);
    p.rect("head", "front", 5, 4, 2, 2, "#5a140e");
  } else {
    p.erase("head", "front", 1, 1, 6, 6);                 // clear visor window
    p.rect("head", "front", 0, 0, 8, 1, SUIT_D);
    p.rect("head", "front", 0, 7, 8, 1, SUIT_D);
    p.rect("head", "front", 0, 0, 1, 8, SUIT_D);
    p.rect("head", "front", 7, 0, 1, 8, SUIT_D);
  }
}

export const suitClothes = createSkin((p) => paintSuit(p, {}), { transparent: true }).texture;
export const suitClothesGloveOff = createSkin((p) => paintSuit(p, { gloveOff: true }), { transparent: true }).texture;
export const suitClothesCracked = createSkin((p) => paintSuit(p, { cracked: true }), { transparent: true }).texture;

/* ------------------------------------------------------------------ figures */

export function makeZhang(civilian = true): Figure {
  return createFigure({
    body: zhangBody(),
    clothes: civilian ? civilianClothes() : suitClothes,
    heightM: 1.82,
  });
}

export function makeCollector(): Figure {
  return createFigure({ body: collectorBody(), clothes: collectorClothes(), heightM: 1.72 });
}

/* -------------------------------------------------------------------- props */

const vm = (spec: Parameters<typeof voxelModel>[0]) => new THREE.Mesh(voxelModel(spec), voxelMaterial());

export function teacup(): THREE.Mesh {
  return vm({
    palette: { w: 0xe8e4da, t: 0xcaa46a },
    layers: [
      ["w"],
      ["w"],
      ["t"],
    ].map((r) => [r.join(""), r.join("")]),
    axis: "y",
    voxel: 0.9,
  });
}

export function magnifier(): THREE.Mesh {
  return vm({
    palette: { f: 0x3a3f45, g: 0x9fc4d8 },
    layers: [
      ["fggf", "gfgg", "gffg", "fggf"],
      ["..f.", "..f.", "..f.", "...."],
    ],
    axis: "y",
    voxel: 0.6,
  });
}

export function phone(): THREE.Mesh {
  return vm({
    palette: { d: 0x1c2024, s: 0x7fd0e8 },
    layers: [["ds"], ["ds"]],
    axis: "y",
    voxel: 0.55,
  });
}

export function pistol(): THREE.Mesh {
  return vm({
    palette: { "#": 0x2f3540, g: 0x4a3a2c },
    layers: [
      ["..######", "###.####", "#.......", "#.......", "g......."],
      ["..######", "###.####", "#.......", "#.......", "g......."],
      ["..######", "###.####", "#.......", "#.......", "g......."],
    ],
    axis: "x",
    voxel: 0.5,
  });
}

export function pistolScoped(): THREE.Mesh {
  return vm({
    palette: { "#": 0x2f3540, g: 0x4a3a2c, o: 0x14181e, l: 0x3fd0e8 },
    layers: [
      ["...lll..", "..######", "###.####", "#.......", "#.......", "g......."],
      ["...lol..", "..######", "###.####", "#.......", "#.......", "g......."],
      ["...lll..", "..######", "###.####", "#.......", "#.......", "g......."],
    ],
    axis: "x",
    voxel: 0.5,
  });
}

export function scope(): THREE.Mesh {
  return vm({
    palette: { o: 0x14181e, l: 0x3fd0e8 },
    layers: [
      ["looo", "oooo"],
      ["looo", "oooo"],
    ],
    axis: "x",
    voxel: 0.5,
  });
}

export function pliers(): THREE.Mesh {
  return vm({
    palette: { m: 0x8a929a, r: 0xb03028 },
    layers: [
      ["m..", "mmm", ".r.", ".r."],
    ],
    axis: "x",
    voxel: 0.5,
  });
}

export function knife(): THREE.Mesh {
  return vm({
    palette: { b: 0xd0d6dc, h: 0x3a2e22 },
    layers: [["bbb", "..h"]],
    axis: "x",
    voxel: 0.5,
  });
}

/** Irregular meteorite blob; deterministic seeded noise. */
export function meteorite(radius: number, voxel: number, seed = 5): THREE.Mesh {
  const span = Math.ceil(radius) * 2;
  const c = span / 2;
  let s = seed;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return (s & 0xffff) / 0xffff; };
  const geo = buildVoxelGeometry({
    size: [span, span, span],
    at(x, y, z) {
      const dx = x - c, dy = y - c, dz = z - c;
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (d > radius * (0.75 + rnd() * 0.4)) return null;
      const t = rnd();
      return t > 0.8 ? 0x6a4a32 : t > 0.45 ? 0x4a3f38 : 0x35322e;
    },
  }, { voxel });
  return new THREE.Mesh(geo, voxelMaterial({ roughness: 0.85, metalness: 0.35 }));
}

/** One assembled meteorite cartridge: brass case + dark stone tip. */
export function meteoriteBullet(): THREE.Mesh {
  return vm({
    palette: { b: 0xc8a44a, t: 0x4a4038 },
    layers: [["b"], ["b"], ["t"]],
    axis: "y",
    voxel: 0.45,
  });
}

/** Pencil-thick meteorite cylinder fresh off the lathe. */
export function meteoriteCylinder(): THREE.Mesh {
  return vm({
    palette: { m: 0x5a5258, e: 0x3f3a42 },
    layers: [["e"], ["m"], ["m"], ["m"], ["e"]],
    axis: "y",
    voxel: 0.5,
  });
}

/** Cloth bundle (spacesuit fabric) wrapped around a beef slab, on a stand. */
export function clothBundle(): THREE.Group {
  const g = new THREE.Group();
  const cloth = new THREE.Mesh(
    buildVoxelGeometry({
      size: [6, 7, 5],
      at(x, y, z) {
        if (x === 0 || x === 5 || z === 0 || z === 4 || y === 6) return 0xd8d2c4;
        return null;
      },
    }, { voxel: 0.09 }),
    voxelMaterial(),
  );
  const beef = new THREE.Mesh(
    buildVoxelGeometry({
      size: [4, 5, 3],
      at: () => 0x6e2018,
    }, { voxel: 0.09 }),
    voxelMaterial({ roughness: 0.9 }),
  );
  beef.position.set(0.09, 0.045, 0.09);
  g.add(beef, cloth);
  return g;
}

/** Dark hole dots that appear on the bundle as shots strike it. */
export function holeDot(): THREE.Mesh {
  return new THREE.Mesh(
    buildVoxelGeometry({ size: [1, 1, 1], at: () => 0x14100c }, { voxel: 0.03 }),
    voxelMaterial(),
  );
}
