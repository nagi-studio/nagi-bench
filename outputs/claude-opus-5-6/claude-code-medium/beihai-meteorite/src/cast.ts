import * as THREE from "three";
import { applyPose, createFigure, createSkin, type Figure, type Pose, type SkinPainter } from "@agentbench/voxel-kit";
import { Grid, glow, hash, matte, metal } from "./vox";

/* ---------- faces ---------------------------------------------------------- */

export interface Face {
  skin: string;
  shadow: string;
  hair: string;
  /** Rows of hair on the forehead; 0 is bald on top. */
  fringe: number;
  side: number;
  brow: string;
  lip: string;
  eye?: string;
  glasses?: string;
  bun?: boolean;
  lines?: boolean;
  stubble?: string;
}
export interface Expr {
  blink?: boolean;
  mouth?: "flat" | "open" | "smile" | "tight" | "cry";
  brow?: "rest" | "up" | "down";
  look?: -1 | 0 | 1;
}

const blendCss = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();

function paintBody(p: SkinPainter, f: Face, e: Expr): void {
  const nose = blendCss(f.skin, f.shadow, 0.45), lip = blendCss(f.lip, f.shadow, 0.5);
  p.fill("head", "all", f.skin).grain("head", "all", 0.035, 3);
  p.fill("head", "bottom", f.shadow);
  // hair cap
  if (f.fringe > 0) p.fill("head", "top", f.hair);
  else p.rect("head", "top", 0, 0, 1, 8, f.hair).rect("head", "top", 7, 0, 1, 8, f.hair).rect("head", "top", 0, 0, 8, 2, f.hair);
  p.rect("head", "back", 0, 0, 8, f.side + 2, f.hair);
  p.rect("head", "right", 0, 0, 8, Math.max(1, f.fringe), f.hair).rect("head", "left", 0, 0, 8, Math.max(1, f.fringe), f.hair);
  p.rect("head", "right", 0, 0, 6, f.side, f.hair).rect("head", "left", 2, 0, 6, f.side, f.hair);
  if (f.fringe > 0) p.rect("head", "front", 0, 0, 8, f.fringe, f.hair).px("head", "front", 0, f.fringe, f.hair).px("head", "front", 7, f.fringe, f.hair);
  if (f.bun) p.rect("head", "back", 2, 2, 4, 5, f.hair);
  // ears
  p.rect("head", "right", 4, 4, 1, 2, f.shadow).rect("head", "left", 3, 4, 1, 2, f.shadow);
  // brows: one texel row, shifted by expression
  const by = e.brow === "up" ? 2 : 3;
  p.rect("head", "front", 1, by, 2, 1, f.brow).rect("head", "front", 5, by, 2, 1, f.brow);
  if (e.brow === "down") p.px("head", "front", 3, 4, f.shadow).px("head", "front", 4, 4, f.shadow);
  // eyes
  const iris = f.eye ?? "#1d1512";
  if (e.blink) {
    p.rect("head", "front", 1, 4, 2, 1, f.shadow).rect("head", "front", 5, 4, 2, 1, f.shadow);
  } else {
    p.rect("head", "front", 1, 4, 2, 1, "#e9e6df").rect("head", "front", 5, 4, 2, 1, "#e9e6df");
    const l = e.look ?? 0;
    p.px("head", "front", l < 0 ? 1 : 2, 4, iris).px("head", "front", l > 0 ? 6 : 5, 4, iris);
  }
  if (f.glasses) {
    p.px("head", "front", 0, 4, f.glasses).px("head", "front", 7, 4, f.glasses);
    p.rect("head", "front", 3, 4, 2, 1, f.glasses);
    p.rect("head", "front", 3, 5, 2, 1, nose);
    p.rect("head", "right", 5, 4, 3, 1, f.glasses).rect("head", "left", 0, 4, 3, 1, f.glasses);
  } else {
    p.rect("head", "front", 3, 5, 2, 1, nose);
  }
  if (f.lines) { const crease = blendCss(f.skin, f.shadow, 0.4); p.px("head", "front", 0, 5, crease).px("head", "front", 7, 5, crease).px("head", "front", 1, 2, crease).px("head", "front", 6, 2, crease); }
  if (f.stubble) p.rect("head", "front", 1, 7, 6, 1, f.stubble);
  switch (e.mouth ?? "flat") {
    case "flat": p.rect("head", "front", 3, 6, 2, 1, lip); break;
    case "tight": p.rect("head", "front", 2, 6, 4, 1, lip); break;
    case "open": p.rect("head", "front", 3, 6, 2, 1, "#4a1d1a"); break;
    case "cry": p.rect("head", "front", 2, 6, 4, 2, "#3d1512").rect("head", "front", 3, 6, 2, 1, "#d8cfc6"); break;
    case "smile": { const m = blendCss(lip, "#3a1a14", 0.45); p.rect("head", "front", 3, 5, 2, 1, f.skin).px("head", "front", 2, 5, m).px("head", "front", 5, 5, m).rect("head", "front", 3, 6, 2, 1, m); break; }
  }
  // undershirt and hands: what shows when clothing is absent
  p.fill("torso", "all", "#8f938f").fill("legR", "all", "#55575a").fill("legL", "all", "#55575a");
  for (const a of ["armR", "armL"] as const) p.fill(a, "all", f.skin).grain(a, "all", 0.04, 9);
}

/* ---------- wardrobe ------------------------------------------------------- */

export function civilian(o: { coat: string; seam: string; shirt: string; trousers: string; shoe: string; open?: boolean; glove?: string }): THREE.Texture {
  return createSkin((p) => {
    p.fill("torso", "all", o.coat).grain("torso", "all", 0.09, 4);
    p.rect("torso", "front", 3, 0, 2, o.open ? 12 : 3, o.shirt);
    p.rect("torso", "front", 2, 0, 1, o.open ? 12 : 4, o.seam).rect("torso", "front", 5, 0, 1, o.open ? 12 : 4, o.seam);
    if (!o.open) p.rect("torso", "front", 4, 4, 1, 8, o.seam).px("torso", "front", 6, 3, o.seam).px("torso", "front", 5, 3, o.seam);
    else for (let y = 2; y < 12; y += 3) p.px("torso", "front", 5, y, "#2a201a");
    p.rect("torso", "back", 0, 11, 8, 1, o.seam).rect("torso", "top", 2, 1, 4, 3, o.shirt);
    for (const a of ["armR", "armL"] as const) {
      p.fill(a, "all", o.coat).grain(a, "all", 0.09, 6);
      for (const s of ["front", "back", "left", "right"] as const) {
        p.rect(a, s, 0, 9, 4, 1, o.seam);
        if (o.glove) p.rect(a, s, 0, 10, 4, 2, o.glove);
        else p.erase(a, s, 0, 10, 4, 2);
      }
      if (o.glove) p.fill(a, "bottom", o.glove);
      else p.clear(a, "bottom");
    }
    for (const l of ["legR", "legL"] as const) {
      p.fill(l, "all", o.trousers).grain(l, "all", 0.07, 8);
      for (const s of ["front", "back", "left", "right"] as const) p.rect(l, s, 0, 10, 4, 2, o.shoe);
      p.fill(l, "bottom", o.shoe);
    }
  }, { transparent: true }).texture;
}

export type Visor = "gold" | "clear" | "cracked";
export function spacesuit(o: { accent: string; visor: Visor; white?: string; bareR?: boolean; seed?: number }): THREE.Texture {
  const w = o.white ?? "#d9dcdf", g = "#8b9197", d = "#4d545c";
  return createSkin((p) => {
    p.fill("head", "all", w).grain("head", "all", 0.03, 2);
    p.rect("head", "top", 3, 0, 2, 8, o.accent).rect("head", "back", 3, 0, 2, 8, o.accent).rect("head", "back", 1, 7, 6, 1, g);
    p.rect("head", "front", 0, 1, 8, 7, g);
    const win = (c: string | null) => {
      if (c) p.rect("head", "front", 1, 2, 6, 6, c).rect("head", "right", 6, 2, 2, 5, c).rect("head", "left", 0, 2, 2, 5, c);
      else p.erase("head", "front", 1, 2, 6, 6).erase("head", "right", 6, 2, 2, 5).erase("head", "left", 0, 2, 2, 5);
    };
    p.rect("head", "right", 5, 1, 3, 7, g).rect("head", "left", 0, 1, 3, 7, g);
    if (o.visor === "gold") {
      win("#a8702a");
      p.rect("head", "front", 1, 2, 6, 1, "#5c3a1c").rect("head", "front", 1, 6, 6, 2, "#d19a48").rect("head", "front", 2, 3, 2, 1, "#ffe2a0").px("head", "front", 2, 4, "#f0bf6a");
      p.rect("head", "right", 6, 6, 2, 1, "#d19a48").rect("head", "left", 0, 6, 2, 1, "#d19a48");
    } else {
      win(null);
      p.px("head", "front", 6, 2, "#f4fbff");
      if (o.visor === "cracked") {
        const c = "#e8f1f4", r = "#6a1c1c";
        for (const [x, y] of [[1, 3], [2, 4], [3, 4], [4, 3], [5, 2], [4, 5], [5, 6], [6, 7], [2, 6], [1, 7], [3, 2], [6, 4]] as const) p.px("head", "front", x, y, c);
        for (const [x, y] of [[4, 6], [3, 7]] as const) p.px("head", "front", x, y, r);
      }
    }
    p.fill("torso", "all", w).grain("torso", "all", 0.04, o.seed ?? 4);
    p.rect("torso", "front", 0, 0, 8, 1, g).rect("torso", "front", 2, 3, 4, 3, d).px("torso", "front", 3, 4, "#5fd08a").px("torso", "front", 4, 4, o.accent);
    p.rect("torso", "front", 0, 8, 8, 1, g).rect("torso", "back", 0, 8, 8, 1, g).rect("torso", "left", 0, 8, 4, 1, g).rect("torso", "right", 0, 8, 4, 1, g);
    p.rect("torso", "front", 6, 1, 1, 1, o.accent);
    for (const a of ["armR", "armL"] as const) {
      p.fill(a, "all", w).grain(a, "all", 0.04, 6);
      for (const s of ["front", "back", "left", "right"] as const) {
        p.rect(a, s, 0, 2, 4, 1, o.accent).rect(a, s, 0, 5, 4, 1, g).rect(a, s, 0, 8, 4, 1, d);
        p.rect(a, s, 0, 9, 4, 3, "#a9afb5");
        if (a === "armR" && o.bareR) p.erase(a, s, 0, 9, 4, 3);
      }
      p.fill(a, "bottom", "#83898f");
      if (a === "armR" && o.bareR) p.clear(a, "bottom");
    }
    for (const l of ["legR", "legL"] as const) {
      p.fill(l, "all", w).grain(l, "all", 0.04, 8);
      for (const s of ["front", "back", "left", "right"] as const) p.rect(l, s, 0, 5, 4, 1, g).rect(l, s, 0, 9, 4, 3, "#9aa0a6").rect(l, s, 0, 9, 4, 1, d);
      p.fill(l, "bottom", d);
    }
  }, { transparent: true }).texture;
}

/* ---------- actor ---------------------------------------------------------- */

export class Actor {
  readonly fig: Figure;
  private readonly cache = new Map<string, THREE.Texture>();
  private bodyKey = "";
  private clothes: THREE.Texture | null = null;
  constructor(readonly face: Face, clothes: THREE.Texture, heightM: number, readonly thinGlove = false, castShadow = true) {
    this.fig = createFigure({ body: this.sheet({}), clothes, heightM, castShadow });
    this.clothes = clothes;
    this.bodyKey = "{}";
  }
  private sheet(e: Expr): THREE.Texture {
    const key = JSON.stringify(e);
    let t = this.cache.get(key);
    if (!t) {
      t = createSkin((p) => {
        paintBody(p, this.face, e);
        // The liner glove belongs to the body sheet; the suit gauntlet is clothing.
        if (this.thinGlove) for (const s of ["front", "back", "left", "right", "bottom"] as const) {
          p.fill("armR", s, "#2b2e33");
          if (s !== "bottom") p.rect("armR", s, 0, 9, 4, 1, "#6a7078").rect("armR", s, 1, 11, 1, 1, "#1b1d21").rect("armR", s, 3, 11, 1, 1, "#1b1d21");
        }
      }).texture;
      this.cache.set(key, t);
    }
    return t;
  }
  express(e: Expr): this {
    const key = JSON.stringify(e);
    if (key !== this.bodyKey) {
      this.bodyKey = key;
      (this.fig.parts.head.material as THREE.MeshStandardMaterial).map = this.sheet(e);
    }
    return this;
  }
  wear(t: THREE.Texture): this {
    if (t !== this.clothes) {
      this.clothes = t;
      (this.fig.clothing.head.material as THREE.MeshStandardMaterial).map = t;
    }
    return this;
  }
  /** Position, facing (yaw), pose. */
  put(x: number, y: number, z: number, yaw: number, pose: Pose): this {
    const r = this.fig.root;
    r.visible = true;
    r.rotation.set(0, yaw, 0);
    r.position.set(x, y, z);
    applyPose(this.fig, pose);
    return this;
  }
  /** Slide the whole body so one hand's anchor lands on a world point. */
  reach(hand: "R" | "L", x: number, y: number, z: number): this {
    const r = this.fig.root;
    r.updateMatrixWorld(true);
    const a = (hand === "R" ? this.fig.anchors.handR : this.fig.anchors.handL).getWorldPosition(new THREE.Vector3());
    r.position.x += x - a.x;
    r.position.y += y - a.y;
    r.position.z += z - a.z;
    return this;
  }
  hide(): this {
    this.fig.root.visible = false;
    return this;
  }
}

export const ZHANG: Face = { skin: "#c4946e", shadow: "#96694c", hair: "#17171a", fringe: 1, side: 3, brow: "#3b2a22", lip: "#8a5446", eye: "#120d0c" };
export const COLLECTOR: Face = { skin: "#d6a986", shadow: "#a97c5c", hair: "#8d8a86", fringe: 0, side: 4, brow: "#7a756f", lip: "#a0604e", glasses: "#b08c50", lines: true };
export const CHIEF_DESIGNER: Face = { skin: "#d0a583", shadow: "#a27a5c", hair: "#e4e2dd", fringe: 1, side: 4, brow: "#cfccc5", lip: "#9a5f50", glasses: "#9aa1a8", lines: true };
export const ACADEMICIAN: Face = { skin: "#d9b092", shadow: "#ab8167", hair: "#a7a4a3", fringe: 2, side: 6, brow: "#8d8783", lip: "#a8564f", bun: true, lines: true };
export const COMMANDER: Face = { skin: "#b98862", shadow: "#8c6145", hair: "#4a4847", fringe: 1, side: 3, brow: "#383433", lip: "#84503f", stubble: "#a3775a", lines: true };

export function extraFace(i: number): Face {
  const skins = [["#cfa27d", "#a0765a"], ["#bd8d67", "#8f6448"], ["#dcb596", "#ad856a"], ["#c79a77", "#987056"]] as const;
  const hairs = ["#1c1a1b", "#2a2220", "#4a4644", "#6f6b68", "#151517"];
  const s = skins[Math.floor(hash(i, 1) * 4)]!;
  const long = hash(i, 4) > 0.62;
  return {
    skin: s[0], shadow: s[1], hair: hairs[Math.floor(hash(i, 2) * 5)]!, fringe: long ? 2 : 1, side: long ? 6 : 3,
    brow: "#2b2523", lip: long ? "#a5534d" : "#8a5446", bun: long, glasses: hash(i, 3) > 0.7 ? "#8a8f96" : undefined,
  };
}

/* ---------- props for figures (figure-pixel units) -------------------------- */

export function backpack(accent: number): THREE.Mesh {
  const g = new Grid(14, 20, 7);
  g.box(0, 0, 1, 14, 20, 6, 0xc3c8cc, 0.04);
  g.box(0, 0, 0, 14, 1, 7, null).box(2, 3, 0, 10, 12, 1, 0x8b9197, 0.05).box(5, 5, 0, 4, 7, 1, accent, 0.04);
  g.box(0, 0, 0, 3, 4, 7, 0x59616a).box(11, 0, 0, 3, 4, 7, 0x59616a).box(0, 16, 0, 2, 3, 2, 0x59616a).box(12, 16, 0, 2, 3, 2, 0x59616a);
  const m = g.mesh({ voxel: 0.5, ao: 0.4 });
  m.position.set(0, 0.5, -1.85);
  return m;
}

export function pistol(scope: boolean): THREE.Group {
  const root = new THREE.Group();
  const g = new Grid(5, 13, 20);
  const s = 0x646d78;
  g.box(1, 8, 1, 3, 4, 18, s, 0.08); // slide
  g.box(1, 7, 2, 3, 1, 15, 0x4b535d, 0.08); // frame
  g.box(2, 9, 19, 1, 2, 1, 0x0c0d0f);
  g.box(1, 0, 2, 3, 8, 5, 0x3a4048, 0.1); // grip
  for (let y = 1; y < 6; y += 2) g.box(0, y, 3, 5, 1, 3, 0x545c66);
  g.box(1, 4, 10, 3, 1, 1, s).box(1, 4, 7, 3, 1, 4, 0x4b535d).box(2, 5, 7, 1, 2, 3, null).box(2, 5, 8, 1, 2, 1, 0x7b828a);
  g.box(4, 9, 8, 1, 2, 4, 0x15171a).box(2, 12, 18, 1, 1, 1, 0xb8bcc0).box(1, 12, 1, 3, 1, 1, 0x16181b);
  for (let z = 1; z < 6; z += 2) g.box(1, 9, z, 1, 2, 1, 0x1a1d21).box(3, 9, z, 1, 2, 1, 0x1a1d21);
  const body = g.mesh({ voxel: 0.3, ao: 0.35, material: metal(0.45, 0.4) });
  body.position.set(0, 0.2, 1.4);
  root.add(body);
  const sc = scopeProp();
  sc.name = "scope";
  sc.position.set(0, 2.9, 1.3);
  sc.visible = scope;
  root.add(sc);
  return root;
}

export function scopeProp(): THREE.Group {
  const root = new THREE.Group();
  const g = new Grid(7, 8, 22);
  const tube = (z0: number, z1: number, r: number, c: number) => {
    for (let z = z0; z < z1; z++) for (let y = 0; y < 8; y++) for (let x = 0; x < 7; x++)
      if (Math.hypot(x + 0.5 - 3.5, y + 0.5 - 4.5) <= r) g.set(x, y, z, c);
  };
  tube(0, 5, 3, 0x505a65); tube(5, 16, 2, 0x687380); tube(16, 22, 3.4, 0x505a65);
  g.box(3, 7, 9, 2, 1, 3, 0x59606a).box(2, 0, 6, 3, 3, 9, 0x8d2f28, 0.05); // the magnet block he filed himself
  const m = g.mesh({ voxel: 0.3, ao: 0.3, material: metal(0.4, 0.4) });
  root.add(m);
  const lens = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), glow(0x6fb7d8, 0.8));
  lens.position.set(0, 0.15, 3.32);
  root.add(lens);
  return root;
}

export function magazine(): THREE.Mesh {
  const g = new Grid(3, 9, 5);
  g.box(0, 0, 0, 3, 9, 5, 0x5e6772, 0.08).box(0, 0, 0, 3, 1, 5, 0x1c1f23);
  for (let y = 2; y < 8; y += 2) g.box(0, y, 2, 1, 1, 1, 0x8a6a48).box(2, y, 2, 1, 1, 1, 0x8a6a48);
  g.box(1, 8, 1, 1, 1, 4, 0x8f8a82);
  return g.mesh({ voxel: 0.3, ao: 0.2, material: metal(0.45, 0.4) });
}

export function gauntlet(accent: number): THREE.Mesh {
  const g = new Grid(9, 9, 9);
  g.box(0, 0, 0, 9, 7, 9, 0xa9afb5, 0.05).box(0, 7, 0, 9, 2, 9, 0x59616a, 0.05).box(1, 3, 1, 7, 6, 7, null).box(1, 2, 1, 7, 1, 7, 0x33383e);
  for (let x = 2; x < 9; x += 3) g.box(x, 0, 0, 1, 3, 9, 0x83898f);
  g.box(0, 6, 0, 9, 1, 9, accent, 0.03).box(1, 6, 1, 7, 1, 7, null);
  return g.mesh({ voxel: 0.5, ao: 0.35 });
}

export function photoCamera(): THREE.Mesh {
  const g = new Grid(12, 9, 9);
  g.box(0, 0, 0, 12, 7, 4, 0x2b2f35, 0.07).box(3, 1, 4, 6, 5, 5, 0x1b1e22, 0.05).box(4, 2, 8, 4, 3, 1, 0x7fb4cc).box(4, 7, 0, 4, 2, 3, 0x3b4048).box(9, 7, 1, 2, 1, 2, 0xc25a2c);
  return g.mesh({ voxel: 0.5, ao: 0.3, material: matte() });
}
