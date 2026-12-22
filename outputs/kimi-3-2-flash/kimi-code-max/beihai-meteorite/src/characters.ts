import * as THREE from "three";
import {
  createSkin,
  createFigure,
  partSpecs,
  voxelMaterial,
  type ArmVariant,
  type Figure,
  type Skin,
  type SkinPainter,
  type FaceName,
  type PartName,
} from "@agentbench/voxel-kit";
import { mulberry32 } from "./materials";
import {
  makePistol,
  makeScope,
  makeTeacup,
  makeTeapot,
  makePhone,
  makeCap,
  makePliers,
  makeKnife,
  makeGlueTube,
  makeIronMeteorite,
  makeMarsMeteorite,
  type PistolRig,
} from "./props";
import { boxMesh, voxelMat, voxelRingGeometry } from "./materials";

const SIDES: FaceName[] = ["front", "back", "left", "right"];

function faceWidth(part: PartName, f: FaceName, arm: ArmVariant): number {
  const sp = partSpecs(arm)[part];
  return f === "left" || f === "right" ? sp.size[2] : sp.size[0];
}

function sideRect(p: SkinPainter, part: PartName, y: number, h: number, color: string, arm: ArmVariant = "classic"): void {
  for (const f of SIDES) p.rect(part, f, 0, y, faceWidth(part, f, arm), h, color);
}

function eraseSideRows(p: SkinPainter, part: PartName, y: number, h: number, arm: ArmVariant = "classic"): void {
  for (const f of SIDES) p.erase(part, f, 0, y, faceWidth(part, f, arm), h);
}

export interface FaceSpec {
  skin: string;
  hair: string;
  brow?: string;
  style?: "short" | "buzz" | "grey" | "silver" | "bob" | "bald";
  glasses?: boolean;
  mustache?: boolean;
  mouth?: "neutral" | "firm" | "smile" | "laugh" | "open" | "awkward";
  browRaise?: boolean;
  seed?: number;
}

export function drawFaceHead(p: SkinPainter, s: FaceSpec): void {
  const lip = "#744037";
  p.fill("head", "all", s.skin);
  p.fill("head", "bottom", "#a67454");
  p.grain("head", "front", 0.03, s.seed ?? 5);

  // hair on body head
  const hc = s.hair;
  p.fill("head", "top", hc);
  p.rect("head", "back", 0, 0, 8, 5, hc);
  p.fill("head", "left", shadeColor(s.skin, -10));
  p.fill("head", "right", shadeColor(s.skin, -10));
  if (s.style !== "bald") {
    p.rect("head", "left", 0, 0, 8, 3, hc);
    p.rect("head", "right", 0, 0, 8, 3, hc);
    p.rect("head", "left", 0, 3, 4, 2, hc);
    p.rect("head", "right", 0, 3, 4, 2, hc);
    p.rect("head", "front", 0, 0, 8, 1, hc);
    p.rect("head", "front", 0, 1, 1, 2, hc);
    p.rect("head", "front", 7, 1, 1, 2, hc);
  } else {
    p.rect("head", "back", 0, 0, 8, 2, hc);
    p.rect("head", "left", 0, 0, 8, 1, hc);
    p.rect("head", "right", 0, 0, 8, 1, hc);
  }
  if (s.style === "bob") {
    p.rect("head", "front", 0, 1, 1, 6, hc);
    p.rect("head", "front", 7, 1, 1, 6, hc);
    p.rect("head", "left", 0, 0, 8, 5, hc);
    p.rect("head", "right", 0, 0, 8, 5, hc);
  }
  if (s.style === "buzz") {
    p.rect("head", "left", 0, 0, 8, 2, s.skin);
    p.rect("head", "left", 0, 0, 8, 1, hc);
    p.rect("head", "right", 0, 0, 8, 1, hc);
  }

  const bc = s.brow ?? "#2b2320";
  if (s.mouth === "open") {
    p.rect("head", "front", 1, 2, 2, 1, bc);
    p.rect("head", "front", 5, 2, 2, 1, bc);
    p.rect("head", "front", 2, 4, 1, 1, "#141a22");
    p.rect("head", "front", 5, 4, 1, 1, "#141a22");
    p.rect("head", "front", 3, 5, 2, 2, "#5e1618");
    return;
  }

  if (s.browRaise || s.mouth === "awkward") {
    p.rect("head", "front", 1, 2, 2, 1, bc);
    p.rect("head", "front", 5, 1, 2, 1, bc);
  } else {
    p.rect("head", "front", 1, 2, 2, 1, bc);
    p.rect("head", "front", 5, 2, 2, 1, bc);
  }

  // crisp 1x1 pupils at (2,4) and (5,4) with skin gap below brows
  p.px("head", "front", 2, 4, "#1c232d");
  p.px("head", "front", 5, 4, "#1c232d");

  if (s.glasses) {
    const gc = "#8a6b45";
    p.px("head", "front", 3, 4, gc);
    p.px("head", "front", 4, 4, gc);
    p.px("head", "front", 1, 4, gc);
    p.px("head", "front", 6, 4, gc);
    p.rect("head", "left", 3, 4, 4, 1, gc);
    p.rect("head", "right", 1, 4, 4, 1, gc);
  } else if (s.mustache) {
    p.rect("head", "front", 2, 5, 4, 1, s.hair);
  }

  switch (s.mouth) {
    case "firm":
      p.rect("head", "front", 3, 6, 2, 1, "#985c4c");
      break;
    case "smile":
      p.rect("head", "front", 2, 6, 4, 1, "#a36050");
      break;
    case "laugh":
      p.rect("head", "front", 2, 5, 4, 2, "#6b2523");
      p.rect("head", "front", 2, 5, 4, 1, "#efe7dc");
      break;
    case "awkward":
      p.rect("head", "front", 3, 6, 3, 1, "#8a5044");
      break;
    default:
      p.rect("head", "front", 3, 6, 2, 1, "#985c4c");
  }
}

function shadeColor(hex: string, delta: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + delta));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + delta));
  const b = Math.max(0, Math.min(255, ((n >> 2) & 255) * 0 + (((n & 255) + delta) | 0)));
  const bc = Math.max(0, Math.min(255, (n & 255) + delta));
  void b;
  return `#${((1 << 24) + (r << 16) + (g << 8) + bc).toString(16).slice(1)}`;
}

function makeBodySkin(spec: FaceSpec, handColor?: string, sleeveColor = "#263648", arm: ArmVariant = "classic"): Skin {
  return createSkin((p) => {
    drawFaceHead(p, spec);
    p.fill("torso", "all", sleeveColor);
    for (const part of ["armR", "armL"] as PartName[]) {
      p.fill(part, "all", sleeveColor);
      for (const f of SIDES) p.rect(part, f, 0, 9, faceWidth(part, f, arm), 3, handColor ?? spec.skin);
      p.fill(part, "bottom", handColor ?? spec.skin);
    }
    for (const leg of ["legR", "legL"] as PartName[]) p.fill(leg, "all", "#222b38");
  }, { arm });
}

export interface UniformOptions {
  main: string;
  shade: string;
  trim: string;
  insignia: string;
  belt: string;
  cap?: boolean;
  capMain?: string;
  collarTabs?: string;
  workStyle?: boolean;
}

export function uniformClothes(o: UniformOptions, arm: ArmVariant = "classic"): Skin {
  return createSkin((p) => {
    p.fill("torso", "all", o.main);
    p.fill("torso", "back", o.shade);
    sideRect(p, "torso", 10, 2, o.belt, arm);
    p.rect("torso", "front", 3, 10, 2, 1, "#c6cdd6");
    for (let y = 2; y <= 8; y += 2) p.px("torso", "front", 4, y, o.trim);
    if (o.workStyle) {
      p.rect("torso", "front", 1, 3, 2, 2, o.shade);
      p.rect("torso", "front", 5, 3, 2, 2, o.shade);
      p.px("torso", "front", 2, 2, "#c4c9d0");
    } else {
      p.rect("torso", "front", 1, 4, 2, 1, o.shade);
      p.rect("torso", "front", 5, 4, 2, 1, o.shade);
      if (o.collarTabs) {
        p.rect("torso", "front", 1, 0, 2, 2, o.collarTabs);
        p.rect("torso", "front", 5, 0, 2, 2, o.collarTabs);
        p.px("torso", "front", 1, 0, o.trim);
        p.px("torso", "front", 6, 0, o.trim);
      }
    }

    for (const part of ["armR", "armL"] as PartName[]) {
      p.fill(part, "all", o.main);
      p.fill(part, "back", o.shade);
      if (!o.workStyle) {
        p.fill(part, "top", o.shade);
        p.rect(part, "top", 0, 1, faceWidth(part, "front", arm), 1, o.trim);
      }
      eraseSideRows(p, part, 9, 3, arm);
      sideRect(p, part, 8, 1, o.shade, arm);
      p.clear(part, "bottom");
    }

    for (const leg of ["legR", "legL"] as PartName[]) {
      p.fill(leg, "all", o.shade);
      p.fill(leg, "front", o.main);
      sideRect(p, leg, 10, 2, "#1c232e");
      p.fill(leg, "bottom", "#1c232e");
    }

    if (o.cap) {
      const cm = o.capMain ?? o.main;
      p.fill("head", "top", cm);
      p.rect("head", "front", 0, 0, 8, 2, cm);
      p.rect("head", "left", 0, 0, 8, 2, cm);
      p.rect("head", "right", 0, 0, 8, 2, cm);
      p.rect("head", "back", 0, 0, 8, 4, cm);
      p.rect("head", "front", 0, 1, 8, 1, o.insignia === "#c82828" ? "#b52929" : o.insignia);
      p.px("head", "front", 3, 0, "#f0c64e");
      p.px("head", "front", 4, 0, "#f0c64e");
    }
  }, { transparent: true, arm });
}

export interface SuitClothesOptions {
  visor: "gold" | "clear" | "cracked" | "hairline" | "blood";
  accent?: string;
  gloveOffRight?: boolean;
  seed?: number;
}

export function suitClothes(o: SuitClothesOptions): Skin {
  const arm: ArmVariant = "classic";
  const main = "#eef1f5";
  const shade = "#d5dde8";
  const joint = "#aeb9c8";
  return createSkin((p) => {
    p.fill("torso", "all", main);
    p.fill("torso", "back", "#d7dde5");
    p.rect("torso", "front", 1, 2, 6, 5, "#d5dce6");
    p.rect("torso", "front", 2, 3, 3, 1, "#5d768c");
    p.px("torso", "front", 2, 5, "#c62c2c");
    p.px("torso", "front", 3, 5, "#2d7ec4");
    p.px("torso", "front", 5, 5, "#e8be4a");
    p.rect("torso", "front", 1, 1, 2, 1, "#c62b2b");
    p.px("torso", "front", 1, 1, "#f2d268");
    sideRect(p, "torso", 10, 1, "#95a1b0", arm);
    sideRect(p, "torso", 0, 1, o.accent ?? shade, arm);
    // shoulder harness lines on back
    p.rect("torso", "back", 1, 1, 1, 9, joint);
    p.rect("torso", "back", 6, 1, 1, 9, joint);

    for (const part of ["armR", "armL"] as PartName[]) {
      p.fill(part, "all", main);
      p.fill(part, "back", shade);
      sideRect(p, part, 5, 1, joint, arm);
      sideRect(p, part, 6, 1, shade, arm);
      if (o.accent) sideRect(p, part, 1, 2, o.accent, arm);
      p.rect(part, "front", 1, 2, 2, 2, "#c62b2b");
      const off = part === "armR" && o.gloveOffRight;
      if (off) {
        sideRect(p, part, 8, 1, "#95a3b5", arm);
        sideRect(p, part, 9, 3, "#617186", arm);
        for (const f of ["front", "back", "left", "right"] as FaceName[]) {
          // longitudinal finger seams running along arm length (y 9..11) instead of cuff rings
          p.rect(part, f, 1, 9, 1, 3, "#3c4857");
          if (faceWidth(part, f, arm) >= 4) p.rect(part, f, 3, 10, 1, 2, "#465363");
        }
        // distal end face: 4 finger-pad blocks separated by grooves -> unmistakable hand silhouette
        p.fill(part, "bottom", "#37424f");
        p.rect(part, "bottom", 0, 0, 1, 1, "#7b8da4");
        p.rect(part, "bottom", 2, 0, 2, 1, "#7b8da4");
        p.rect(part, "bottom", 0, 2, 2, 2, "#72859b");
        p.rect(part, "bottom", 3, 2, 1, 2, "#7b8da4");
      } else {
        sideRect(p, part, 8, 1, shade, arm);
        sideRect(p, part, 9, 3, "#e3e7ec", arm);
        p.fill(part, "bottom", "#d4dbe3");
      }
    }

    for (const leg of ["legR", "legL"] as PartName[]) {
      p.fill(leg, "all", main);
      p.fill(leg, "back", shade);
      sideRect(p, leg, 5, 1, joint);
      sideRect(p, leg, 10, 2, "#4c5766");
      p.fill(leg, "bottom", "#4c5766");
    }

    // helmet shell
    p.fill("head", "all", "#eff2f5");
    p.rect("head", "left", 2, 2, 4, 4, "#b9c3d0");
    p.rect("head", "left", 3, 3, 2, 2, "#6e7a88");
    p.rect("head", "right", 2, 2, 4, 4, "#b9c3d0");
    p.rect("head", "right", 3, 3, 2, 2, "#6e7a88");
    p.fill("head", "bottom", "#aab4c0");
    p.rect("head", "top", 3, 0, 2, 8, "#d3dae2");
    p.rect("head", "front", 0, 0, 8, 1, "#f7f9fb");
    p.rect("head", "front", 0, 7, 8, 1, "#c4ccd6");
    p.px("head", "front", 0, 4, "#b8c2ce");
    p.px("head", "front", 7, 4, "#b8c2ce");

    const v = o.visor;
    if (v === "gold") {
      p.rect("head", "front", 1, 1, 6, 6, "#d29427");
      p.rect("head", "front", 1, 1, 6, 1, "#f4cd68");
      p.rect("head", "front", 1, 2, 4, 1, "#ecc15b");
      p.rect("head", "front", 3, 4, 4, 3, "#a96c16");
      p.rect("head", "front", 2, 2, 2, 1, "#ffe49c");
      p.px("head", "front", 2, 3, "#ffe49c");
    } else if (v === "clear") {
      p.erase("head", "front", 1, 1, 6, 6);
    } else if (v === "cracked") {
      p.rect("head", "front", 1, 1, 6, 6, "#cbd3da");
      // spiderweb cracks
      const white = "#ffffff", dark = "#8c98a4";
      const pts: Array<[number, number]> = [
        [1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [4, 3], [4, 4],
        [5, 1], [4, 2], [6, 2], [5, 3], [1, 4], [2, 4], [2, 5], [3, 5], [5, 5], [6, 5],
      ];
      pts.forEach(([x, y], i) => p.px("head", "front", x, y, i % 2 ? white : dark));
      p.rect("head", "front", 3, 2, 1, 4, white);
      // blood spray from inside
      const rng = mulberry32(o.seed ?? 17);
      for (let i = 0; i < 14; i++) {
        const x = 1 + Math.floor(rng() * 6), y = 2 + Math.floor(rng() * 5);
        p.px("head", "front", x, y, rng() > 0.45 ? "#961c24" : "#bd3034");
      }
      p.rect("head", "front", 4, 4, 2, 2, "#7c141c");
    } else if (v === "hairline") {
      p.erase("head", "front", 1, 1, 6, 6);
      const crack = "#dfe8f2";
      p.px("head", "front", 1, 1, crack);
      p.px("head", "front", 2, 1, crack);
      p.px("head", "front", 6, 1, crack);
      p.px("head", "front", 6, 2, crack);
    } else if (v === "blood") {
      p.rect("head", "front", 1, 1, 6, 6, "#b9c2cc");
      p.rect("head", "front", 2, 2, 4, 4, "#8f1b22");
      p.px("head", "front", 3, 2, "#b32b30");
      p.px("head", "front", 5, 4, "#6e1118");
      p.rect("head", "front", 1, 5, 2, 2, "#d8e0e6");
      p.px("head", "front", 1, 1, "#ffffff");
      p.px("head", "front", 2, 1, "#ffffff");
    }
  }, { transparent: true, arm });
}

function cardiganClothes(): Skin {
  const arm: ArmVariant = "slim";
  return createSkin((p) => {
    p.fill("torso", "all", "#5d342f");
    p.fill("torso", "back", "#4f2b27");
    p.grain("torso", "front", 0.08, 3);
    p.rect("torso", "front", 2, 0, 4, 1, "#cbb796");
    p.px("torso", "front", 3, 1, "#cbb796");
    p.px("torso", "front", 4, 1, "#cbb796");
    p.px("torso", "front", 4, 4, "#b99754");
    p.px("torso", "front", 4, 7, "#b99754");
    sideRect(p, "torso", 10, 2, "#4a2824", arm);
    for (const part of ["armR", "armL"] as PartName[]) {
      p.fill(part, "all", "#5d342f");
      p.rect(part, "back", 0, 6, 3, 3, "#4a2824");
      eraseSideRows(p, part, 9, 3, arm);
      p.clear(part, "bottom");
      sideRect(p, part, 8, 1, "#4a2824", arm);
    }
    for (const leg of ["legR", "legL"] as PartName[]) {
      p.fill(leg, "all", "#2c2f36");
      sideRect(p, leg, 10, 2, "#201f22");
      p.fill(leg, "bottom", "#201f22");
    }
  }, { transparent: true, arm });
}

export interface AstroActor {
  fig: Figure;
  bodyNormal: THREE.Texture;
  bodySmile: THREE.Texture;
  bodyShocked: THREE.Texture;
  suitGold: THREE.Texture;
  suitClear: THREE.Texture;
  suitCracked: THREE.Texture;
  suitHairline: THREE.Texture;
  suitBlood: THREE.Texture;
  clearAt: number;
  leader: boolean;
  accent?: string;
}

export interface CastMounts {
  // Zhang handR attachments
  zPistolMount: THREE.Group;
  zPistol: PistolRig;
  zScopeR: THREE.Group;
  zCupR: THREE.Group;
  zPhoneR: THREE.Group;
  zKnifeR: THREE.Group;
  zPack: THREE.Group;
  zThrustJets: THREE.Group;
  // Zhang handL attachments
  zCapL: THREE.Group;
  zScopeL: THREE.Group;
  zMagL: THREE.Group;
  zPliersL: THREE.Group;
  // Collector mounts
  cTeapotMount: THREE.Group;
  cTeapotTilt: THREE.Group;
  cTeapotSpout: THREE.Object3D;
  cStoneR: THREE.Group;
  cMagnifier: THREE.Group;
  cMarsCase: THREE.Group;
  // Chang pointer
  changPointer: THREE.Group;
}

export interface Cast {
  zhang: Figure;
  collector: Figure;
  chang: Figure;
  astronauts: AstroActor[];
  commuters: Figure[];
  zTex: {
    uniformCap: THREE.Texture;
    uniformNoCap: THREE.Texture;
    work: THREE.Texture;
    suitGold: THREE.Texture;
    suitOff: THREE.Texture;
    bodyNormal: THREE.Texture;
    bodySmile: THREE.Texture;
  };
  cTex: {
    cardigan: THREE.Texture;
    normal: THREE.Texture;
    smile: THREE.Texture;
    laugh: THREE.Texture;
    awkward: THREE.Texture;
    absorbed: THREE.Texture;
  };
  changTex: { clothes: THREE.Texture; body: THREE.Texture };
  mounts: CastMounts;
  allFigures: Figure[];
}

export function createCast(scene: THREE.Scene): Cast {
  const addFig = (f: Figure): Figure => {
    scene.add(f.root);
    return f;
  };

  // Zhang Beihai — sharp, calm, disciplined features
  const zBodyNormal = makeBodySkin({
    skin: "#c99570", hair: "#1d1c1e", brow: "#1b1a1c", style: "short", mouth: "firm", seed: 11,
  }, "#c99570", "#24354a");
  const zBodySmile = makeBodySkin({
    skin: "#c99570", hair: "#1d1c1e", brow: "#1b1a1c", style: "short", mouth: "smile", seed: 12,
  }, "#c99570", "#24354a");

  const zUniformCapSkin = uniformClothes({
    main: "#2e4563", shade: "#24364d", trim: "#e5c160", insignia: "#c82828",
    belt: "#151c26", cap: true, capMain: "#2b4362", collarTabs: "#b22929",
  });
  const zUniformNoCapSkin = uniformClothes({
    main: "#2e4563", shade: "#24364d", trim: "#e5c160", insignia: "#c82828",
    belt: "#151c26", cap: false, collarTabs: "#b22929",
  });
  const zWorkSkin = uniformClothes({
    main: "#33414f", shade: "#29343f", trim: "#9aa6b2", insignia: "#c82828",
    belt: "#1d242c", cap: false, workStyle: true,
  });
  const zSuitGoldSkin = suitClothes({ visor: "gold" });
  const zSuitOffSkin = suitClothes({ visor: "gold", gloveOffRight: true });

  const zhang = addFig(createFigure({
    body: zBodyNormal.texture,
    clothes: zUniformNoCapSkin.texture,
    heightM: 1.8,
    arm: "classic",
  }));

  // Collector — warm, boyish enthusiasm, glasses, silvering hair, cardigan
  const cBase: FaceSpec = { skin: "#ca9069", hair: "#6e675f", brow: "#5c544d", style: "grey", glasses: true, mouth: "smile", seed: 21 };
  const cNormal = makeBodySkin({ ...cBase, mouth: "neutral" }, "#ca9069", "#5d342f", "slim");
  const cSmile = makeBodySkin(cBase, "#ca9069", "#5d342f", "slim");
  const cLaugh = makeBodySkin({ ...cBase, mouth: "laugh" }, "#ca9069", "#5d342f", "slim");
  const cAwkward = makeBodySkin({ ...cBase, mouth: "awkward", browRaise: true }, "#ca9069", "#5d342f", "slim");
  const cAbsorbed = makeBodySkin({ ...cBase, mouth: "neutral", browRaise: true }, "#ca9069", "#5d342f", "slim");
  const cCardigan = cardiganClothes();

  const collector = addFig(createFigure({
    body: cSmile.texture,
    clothes: cCardigan.texture,
    heightM: 1.73,
    arm: "slim",
  }));

  // Chang Weisi — admiral, square face, grey hair under cap
  const chBody = makeBodySkin({
    skin: "#c38e68", hair: "#9a9b9e", brow: "#6d6e72", style: "short", mouth: "firm", seed: 31,
  }, "#c38e68", "#2e3d2c");
  const chClothes = uniformClothes({
    main: "#2f3e2e", shade: "#263225", trim: "#e0bc55", insignia: "#c82828",
    belt: "#1b221a", cap: true, capMain: "#2b3a2a", collarTabs: "#b52b2b",
  });
  const chang = addFig(createFigure({
    body: chBody.texture,
    clothes: chClothes.texture,
    heightM: 1.82,
    arm: "classic",
  }));

  // 30 conference / photo participants with diverse pixel faces
  const skinTones = ["#d2a17d", "#c99570", "#be8a63", "#dfb08b", "#c48f6a"];
  const hairTones = ["#1d1c1e", "#2b2622", "#54504d", "#8d8b88", "#3b2d24"];
  const accents = [undefined, "#b64632", "#3f6d9c", undefined, "#c9a24f"];
  const astronauts: AstroActor[] = [];
  for (let i = 0; i < 30; i++) {
    const isTarget = i === 10 || i === 11 || i === 12;
    const female = i % 5 === 2 || i === 12;
    const accent = isTarget ? "#c9a24f" : accents[i % accents.length];
    const skin = skinTones[i % skinTones.length]!;
    const hair = isTarget
      ? (i === 10 ? "#7d7c7a" : i === 11 ? "#232023" : "#3a3532")
      : hairTones[i % hairTones.length]!;
    const style = female ? "bob" : isTarget && i === 10 ? "silver" : i % 4 === 0 ? "grey" : "short";
    const baseFace: FaceSpec = {
      skin,
      hair,
      brow: hair,
      style: style as FaceSpec["style"],
      glasses: i % 6 === 1,
      mustache: i === 10,
      mouth: "firm",
      seed: 100 + i,
    };
    const bN = makeBodySkin({ ...baseFace, mouth: "neutral" }, skin, "#e7eaee");
    const bS = makeBodySkin({ ...baseFace, mouth: "smile" }, skin, "#e7eaee");
    const bO = makeBodySkin({ ...baseFace, mouth: "open" }, skin, "#e7eaee");

    const sG = suitClothes({ visor: "gold", accent });
    const sC = suitClothes({ visor: "clear", accent });
    const sCr = suitClothes({ visor: "cracked", accent, seed: 200 + i });
    const sH = suitClothes({ visor: "hairline", accent });
    const sB = suitClothes({ visor: "blood", accent });

    const fig = addFig(createFigure({
      body: bN.texture,
      clothes: sG.texture,
      heightM: 1.68 + ((i * 37) % 17) * 0.01,
      arm: "classic",
    }));

    // staggered visor transparency timing during formation photo (set per shot from absolute times)
    const clearAt = 0;
    astronauts.push({
      fig,
      bodyNormal: bN.texture,
      bodySmile: bS.texture,
      bodyShocked: bO.texture,
      suitGold: sG.texture,
      suitClear: sC.texture,
      suitCracked: sCr.texture,
      suitHairline: sH.texture,
      suitBlood: sB.texture,
      clearAt,
      leader: isTarget,
      accent,
    });
  }

  // 6 distant commuters ("space bicycles")
  const commBody = makeBodySkin({ skin: "#c99570", hair: "#222", mouth: "neutral" }, "#e3e7ec", "#e7eaee");
  const commSuit = suitClothes({ visor: "gold", accent: "#3f6d9c" });
  const commuters: Figure[] = [];
  for (let i = 0; i < 6; i++) {
    commuters.push(addFig(createFigure({ body: commBody.texture, clothes: commSuit.texture, heightM: 1.78, arm: "classic" })));
  }

  // Backpack on Zhang's back anchor (allowed equipment prop)
  const zPack = new THREE.Group();
  const packMat = voxelMat(0xe2e6eb, { roughness: 0.65 });
  zPack.add(boxMesh(8.6, 11.5, 4.6, packMat, 0, 0, -3.1));
  zPack.add(boxMesh(2.2, 8.5, 1.4, voxelMat(0x9aa6b5, { metalness: 0.5 }), -2.6, -0.5, -5.5));
  zPack.add(boxMesh(2.2, 8.5, 1.4, voxelMat(0x9aa6b5, { metalness: 0.5 }), 2.6, -0.5, -5.5));
  zPack.add(boxMesh(5.4, 3.2, 1.0, voxelMat(0x5c6b7d), 0, 2.8, -5.4));
  zPack.add(boxMesh(1.6, 1.6, 2.4, voxelMat(0x454f5c, { metalness: 0.7 }), -3.4, -4.8, -4.4));
  zPack.add(boxMesh(1.6, 1.6, 2.4, voxelMat(0x454f5c, { metalness: 0.7 }), 3.4, -4.8, -4.4));
  const zThrustJets = new THREE.Group();
  const jetCoreMat = new THREE.MeshBasicMaterial({ color: 0xe8f8ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const jetTailMat = new THREE.MeshBasicMaterial({ color: 0x8fd0ff, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  for (const tx of [-2.4, 2.4]) {
    const core = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 20), jetCoreMat);
    core.position.set(tx, -4.5, -16);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.4, 46), jetTailMat);
    tail.position.set(tx, -4.5, -32);
    zThrustJets.add(core, tail);
  }
  zThrustJets.visible = false;
  zPack.add(zThrustJets);
  zPack.visible = false;
  zhang.anchors.back.add(zPack);

  // Hand mounts on Zhang
  const zPistolMount = new THREE.Group();
  const zPistol = makePistol(0.3);
  zPistol.root.position.set(-1.5 * 0.3, 0.75, -1.8);
  zPistolMount.add(zPistol.root);
  zPistolMount.visible = false;
  zhang.anchors.handR.add(zPistolMount);

  const zScopeR = makeScope(0.24);
  zScopeR.position.set(0, 0.5, -4.2);
  zScopeR.visible = false;
  zhang.anchors.handR.add(zScopeR);

  const zScopeL = makeScope(0.24);
  zScopeL.position.set(0, 0.5, -4.2);
  zScopeL.visible = false;
  zhang.anchors.handL.add(zScopeL);

  const zCupWrap = new THREE.Group();
  const zCup = makeTeacup(0.24);
  zCup.root.position.set(-4 * 0.24, 2.0, -4.8 - 4 * 0.24);
  zCupWrap.add(zCup.root);
  zCupWrap.visible = false;
  zhang.anchors.handR.add(zCupWrap);

  const zPhoneWrap = makePhone(0.38);
  zPhoneWrap.position.set(0, 2.35, -1.6);
  zPhoneWrap.visible = false;
  zhang.anchors.handR.add(zPhoneWrap);

  const zKnifeWrap = makeKnife(0.34);
  zKnifeWrap.position.set(0, -2.2, 0.3);
  zKnifeWrap.rotation.set(Math.PI / 2, 0, 0);
  zKnifeWrap.visible = false;
  zhang.anchors.handR.add(zKnifeWrap);

  const zCapWrap = makeCap(0.62);
  zCapWrap.position.set(0, 2.2, -1.8);
  zCapWrap.visible = false;
  zhang.anchors.handL.add(zCapWrap);

  const zMagL = new THREE.Group();
  zMagL.add(boxMesh(1.7, 5.2, 2.5, voxelMat(0x566373, { metalness: 0.4, roughness: 0.5 }), 0, 0, 0));
  zMagL.add(boxMesh(1.5, 0.8, 2.2, voxelMat(0xc99858, { metalness: 0.5 }), 0, 2.7, 0));
  zMagL.position.set(0, 2.6, -1.6);
  zMagL.scale.setScalar(0.3);
  zMagL.visible = false;
  zhang.anchors.handL.add(zMagL);

  const zPliersObj = makePliers(0.28);
  const zPliersL = zPliersObj.root;
  zPliersL.position.set(0, 2.2, -1.8);
  zPliersL.visible = false;
  zhang.anchors.handL.add(zPliersL);

  // Collector mounts
  const cTeapotMount = new THREE.Group();
  const cTeapotTilt = new THREE.Group();
  const cTeapotObj = makeTeapot(0.25);
  cTeapotObj.root.position.set(0, 0, 5.2 * 0.25);
  cTeapotTilt.rotation.y = -Math.PI / 2;
  cTeapotTilt.add(cTeapotObj.root);
  cTeapotMount.add(cTeapotTilt);
  cTeapotMount.position.set(0, 0, -4.2);
  cTeapotMount.visible = false;
  collector.anchors.handR.add(cTeapotMount);

  const cStoneWrap = new THREE.Group();
  const heldStone = makeIronMeteorite(0.05, 77, true);
  heldStone.scale.setScalar(17.8); // compensate figure root scale for ~0.09m stone
  cStoneWrap.add(heldStone);
  cStoneWrap.position.set(0, 2.8, -0.9);
  cStoneWrap.visible = false;
  collector.anchors.handR.add(cStoneWrap);

  const cMagGroup = new THREE.Group();
  const magRing = new THREE.Mesh(
    voxelRingGeometry(4, 3, 1, 0xc9a34e, 1),
    voxelMat(0xc9a34e, { metalness: 0.75, roughness: 0.3 }),
  );
  magRing.rotation.x = Math.PI / 2;
  magRing.scale.setScalar(0.28);
  cMagGroup.add(magRing);
  cMagGroup.add(boxMesh(0.8, 3.5, 0.8, voxelMat(0x3b2417), 0, -1.4, 0));
  cMagGroup.position.set(0, 0, -4.4);
  cMagGroup.visible = false;
  collector.anchors.handR.add(cMagGroup);

  const cMarsCase = new THREE.Group();
  cMarsCase.add(boxMesh(5.6, 1.4, 5.6, voxelMat(0x2c1b2e, { roughness: 0.8 }), 0, 0, 0));
  const caseLid = boxMesh(5.6, 5.4, 0.8, voxelMat(0x3b233d, { roughness: 0.8 }), 0, 2.4, -2.8);
  caseLid.rotation.x = -0.25;
  cMarsCase.add(caseLid);
  cMarsCase.add(boxMesh(4.4, 0.4, 4.4, voxelMat(0x7d1e2a, { roughness: 0.95 }), 0, 0.85, 0));
  const tinyMars = makeMarsMeteorite(0.02);
  // parent chain scale = cMarsCase(0.34) * figureRoot(~0.05625); stone natural diameter ~0.05 in local units
  tinyMars.scale.setScalar(22.5);
  tinyMars.position.set(0, 1.5, 0);
  cMarsCase.add(tinyMars);
  cMarsCase.scale.setScalar(0.34);
  cMarsCase.position.set(0, 2.0, -4.4);
  cMarsCase.visible = false;
  collector.anchors.handR.add(cMarsCase);

  const changPointer = new THREE.Group();
  changPointer.add(boxMesh(0.55, 0.55, 18, voxelMat(0x2b2018), 0, 0, 8));
  changPointer.visible = false;
  chang.anchors.handR.add(changPointer);

  const allFigures: Figure[] = [zhang, collector, chang, ...astronauts.map((a) => a.fig), ...commuters];

  return {
    zhang,
    collector,
    chang,
    astronauts,
    commuters,
    zTex: {
      uniformCap: zUniformCapSkin.texture,
      uniformNoCap: zUniformNoCapSkin.texture,
      work: zWorkSkin.texture,
      suitGold: zSuitGoldSkin.texture,
      suitOff: zSuitOffSkin.texture,
      bodyNormal: zBodyNormal.texture,
      bodySmile: zBodySmile.texture,
    },
    cTex: {
      cardigan: cCardigan.texture,
      normal: cNormal.texture,
      smile: cSmile.texture,
      laugh: cLaugh.texture,
      awkward: cAwkward.texture,
      absorbed: cAbsorbed.texture,
    },
    changTex: { clothes: chClothes.texture, body: chBody.texture },
    mounts: {
      zPistolMount,
      zPistol,
      zScopeR,
      zCupR: zCupWrap,
      zPhoneR: zPhoneWrap,
      zKnifeR: zKnifeWrap,
      zPack,
      zThrustJets,
      zCapL: zCapWrap,
      zScopeL,
      zMagL,
      zPliersL,
      cTeapotMount,
      cTeapotTilt,
      cTeapotSpout: cTeapotObj.spoutTip,
      cStoneR: cStoneWrap,
      cMagnifier: cMagGroup,
      cMarsCase,
      changPointer,
    },
    allFigures,
  };
}

export function dressFigure(fig: Figure, clothesTex: THREE.Texture | null, bodyTex?: THREE.Texture): void {
  const cMat = fig.clothing.torso.material as THREE.MeshStandardMaterial;
  if (cMat.map !== clothesTex) fig.setClothes(clothesTex);
  if (bodyTex !== undefined) {
    const bMat = fig.parts.torso.material as THREE.MeshStandardMaterial;
    if (bMat.map !== bodyTex) fig.setBody(bodyTex);
  }
}
