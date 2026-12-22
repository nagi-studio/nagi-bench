import * as THREE from "three";
import { createFigure, createSkin, applyPose, voxelModel, voxelMaterial, type Figure, type Pose, type SkinPainter, type PartName } from "@agentbench/voxel-kit";
import { voiceCues } from "./voices";
import { rnd } from "./util";

/** 选角与服装：身份全部画在 64×64 贴图上。 */
export type Expr = "calm" | "blink" | "talk" | "wide" | "hurt" | "shut";
interface Look { skin: string; shade: string; hair: string; hairHi: string; iris: string; brow: string; lip: string; style: "bob" | "grey" | "crop"; under: string }
const LOOKS: Record<string, Look> = {
  wen: { skin: "#dcb79c", shade: "#bb937a", hair: "#1d1a22", hairHi: "#342f3d", iris: "#2f4a4c", brow: "#1d1a22", lip: "#9c5548", style: "bob", under: "#2a3335" },
  hao: { skin: "#bf9a82", shade: "#967260", hair: "#8d9094", hairHi: "#b3b5b6", iris: "#3a3f4a", brow: "#75777b", lip: "#84503f", style: "grey", under: "#39424d" },
  zhou: { skin: "#d0a68a", shade: "#ad8269", hair: "#2a1d16", hairHi: "#47301f", iris: "#4a3320", brow: "#2a1d16", lip: "#a05a48", style: "crop", under: "#3b4a3a" },
  crew: { skin: "#b47c56", shade: "#946242", hair: "#17130f", hairHi: "#2c241d", iris: "#2a2018", brow: "#17130f", lip: "#8a4c3c", style: "crop", under: "#444444" },
  empty: { skin: "#101216", shade: "#0c0e11", hair: "#101216", hairHi: "#14171b", iris: "#101216", brow: "#101216", lip: "#101216", style: "crop", under: "#15181c" },
};
const PARTS: PartName[] = ["head", "torso", "armR", "armL", "legR", "legL"];
const SIDES = ["front", "back", "left", "right"] as const;
const ARMS = ["armR", "armL"] as const;
const LEGS = ["legR", "legL"] as const;

function paintBody(p: SkinPainter, L: Look, e: Expr) {
  const F = "front", white = L.skin === "#101216" ? L.skin : "#ece6da";
  for (const q of PARTS) p.fill(q, "all", q === "head" || q === "armR" || q === "armL" ? L.skin : L.under);
  p.fill("head", ["top", "back"], L.hair).fill("head", "bottom", L.shade);
  p.rect("head", F, 0, 0, 8, L.style === "crop" ? 1 : 2, L.hair);
  if (L.style === "bob") p.rect("head", F, 0, 2, 1, 4, L.hair).rect("head", F, 7, 2, 1, 5, L.hair).rect("head", F, 1, 2, 2, 1, L.hair);
  if (L.style === "grey") p.rect("head", F, 2, 1, 4, 1, L.skin).px("head", F, 0, 2, L.hair).px("head", F, 7, 2, L.hair);
  if (L.style === "crop") p.px("head", F, 0, 1, L.hair).px("head", F, 7, 1, L.hair).rect("head", F, 3, 1, 2, 1, L.hair);
  for (const s of ["left", "right"] as const) {
    const back = s === "right" ? 0 : 3;
    p.rect("head", s, 0, 0, 8, L.style === "bob" ? 3 : 2, L.hair).rect("head", s, back, 0, 5, L.style === "bob" ? 7 : 4, L.hair);
    if (L.style !== "bob") p.px("head", s, 4, 4, L.shade);
  }
  for (let i = 0; i < 9; i++) p.px("head", i % 2 ? "top" : "back", (i * 3 + 1) % 8, (i * 5) % 8, L.hairHi);

  const browY = e === "wide" ? 2 : 3;
  p.rect("head", F, 1, browY, 2, 1, L.brow).rect("head", F, 5, browY, 2, 1, L.brow);
  if (e === "blink" || e === "shut" || e === "hurt") p.rect("head", F, 1, 4, 2, 1, L.shade).rect("head", F, 5, 4, 2, 1, L.shade);
  else p.px("head", F, 1, 4, white).px("head", F, 2, 4, L.iris).px("head", F, 5, 4, L.iris).px("head", F, 6, 4, white);
  if (e === "hurt") p.px("head", F, 1, 3, L.skin).px("head", F, 6, 3, L.skin).px("head", F, 1, 4, L.brow).px("head", F, 6, 4, L.brow);
  p.rect("head", F, 3, 5, 2, 1, L.shade);
  if (e === "talk" || e === "wide") p.rect("head", F, 2, 6, 4, 1, L.lip).rect("head", F, 3, 6, 2, 1, "#4a1c18");
  else if (e === "hurt") p.rect("head", F, 2, 6, 4, 1, L.lip).rect("head", F, 3, 6, 2, 1, "#e9dfcf");
  else p.rect("head", F, 3, 6, 2, 1, L.lip);
  if (L.style === "grey") p.px("head", F, 1, 5, L.shade).px("head", F, 6, 5, L.shade).rect("head", F, 2, 7, 4, 1, L.hair).rect("head", F, 3, 7, 2, 1, L.hairHi);
}

const cache = new Map<string, THREE.Texture>();
function bodyTex(who: string, e: Expr) {
  const k = who + ":" + e;
  let t = cache.get(k);
  if (!t) { t = createSkin((p) => paintBody(p, LOOKS[who], e)).texture; cache.set(k, t); }
  return t;
}

/** 航天服：头盔也是画出来的一层壳，面罩处镂空露脸。 */
const suit = (base: string, dark: string, accent: string, old = false) => (p: SkinPainter) => {
  const boot = "#5c6067";
  for (const q of PARTS) p.fill(q, "all", base).grain(q, "all", old ? 0.09 : 0.04, 3);
  p.rect("head", "front", 0, 1, 8, 7, dark).erase("head", "front", 1, 2, 6, 5);
  p.px("head", "front", 1, 0, "#fff2c8").px("head", "front", 6, 0, "#fff2c8");
  p.rect("head", "top", 3, 0, 2, 8, accent).rect("head", "back", 3, 0, 2, 8, accent);
  p.rect("head", "left", 2, 3, 3, 3, dark).rect("head", "right", 3, 3, 3, 3, dark).fill("head", "bottom", dark);
  p.rect("torso", "front", 2, 3, 4, 4, dark).px("torso", "front", 3, 4, "#7fd6c2").px("torso", "front", 4, 4, accent).rect("torso", "front", 3, 5, 2, 1, "#8a8f96");
  p.rect("torso", "front", 0, 9, 8, 1, dark).rect("torso", "back", 0, 9, 8, 1, dark).rect("torso", "front", 0, 1, 1, 7, accent).rect("torso", "front", 7, 1, 1, 7, accent);
  for (const f of SIDES) {
    for (const a of ARMS) p.rect(a, f, 0, 2, 4, 1, accent).rect(a, f, 0, 5, 4, 1, dark).rect(a, f, 0, 8, 4, 1, dark).rect(a, f, 0, 9, 4, 3, boot);
    for (const l of LEGS) p.rect(l, f, 0, 4, 4, 1, dark).rect(l, f, 0, 8, 4, 1, accent).rect(l, f, 0, 9, 4, 3, boot);
  }
  for (const q of [...ARMS, ...LEGS]) p.fill(q, "bottom", "#3f4349");
  if (old) p.rect("torso", "front", 5, 8, 2, 1, "#8e8371").rect("torso", "front", 1, 10, 2, 1, "#8e8371").rect("legR", "front", 1, 6, 2, 1, "#8e8371").rect("armL", "front", 2, 6, 2, 1, "#8e8371");
};

/** 闻溪：墨青长外套，赭色围巾。 */
const coat = (goggles: boolean) => (p: SkinPainter) => {
  const c = "#27484b", d = "#1b3335", s = "#c98a35", k = "#15181a";
  for (const q of ["torso", "armR", "armL"] as const) p.fill(q, "all", c);
  p.rect("torso", "front", 2, 2, 4, 10, d).rect("torso", "front", 3, 2, 2, 10, "#d8cfbf");
  for (const f of SIDES) {
    p.rect("torso", f, 0, 0, f === "left" || f === "right" ? 4 : 8, 2, s);
    for (const l of LEGS) p.rect(l, f, 0, 0, 4, 5, c).rect(l, f, 0, 10, 4, 2, "#2a211c");
    for (const a of ARMS) p.erase(a, f, 0, 10, 4, 2).rect(a, f, 0, 9, 4, 1, d);
  }
  p.rect("torso", "front", 5, 2, 2, 4, s).fill("torso", "top", s).clear("armR", "bottom").clear("armL", "bottom");
  for (const q of ["torso", "armR", "armL"] as const) p.grain(q, "all", 0.07, 5);
  if (goggles) {
    p.rect("head", "front", 0, 2, 8, 1, "#1d1a22").rect("head", "front", 0, 3, 8, 3, "#4a3a2c").erase("head", "front", 1, 4, 2, 1).erase("head", "front", 5, 4, 2, 1);
    for (const f of ["left", "right", "back"] as const) p.rect("head", f, 0, 4, 8, 1, k);
  }
};

/** 郝成钧：洗旧的蓝灰工装，胸口别着项目徽记。 */
const uniform = (p: SkinPainter) => {
  const c = "#46586b", d = "#33414f";
  for (const q of ["torso", "armR", "armL"] as const) p.fill(q, "all", c);
  for (const q of LEGS) p.fill(q, "all", d);
  p.rect("torso", "front", 4, 1, 1, 10, d).rect("torso", "front", 1, 3, 2, 2, d).rect("torso", "front", 5, 3, 2, 1, "#d9772b");
  p.rect("torso", "front", 0, 10, 8, 1, "#251f1b").px("torso", "front", 4, 10, "#c9a24a").rect("torso", "front", 2, 0, 4, 1, "#c9c3b5");
  for (const f of SIDES) {
    for (const l of LEGS) p.rect(l, f, 0, 10, 4, 2, "#1d1b1a");
    for (const a of ARMS) p.erase(a, f, 0, 10, 4, 2).rect(a, f, 0, 9, 4, 1, d);
  }
  for (const q of ["torso", "armR", "armL", "legR", "legL"] as const) p.grain(q, "all", 0.08, 8);
  p.clear("armR", "bottom").clear("armL", "bottom");
};

const OUTFITS: Record<string, (p: SkinPainter) => void> = {
  coat: coat(false), coatG: coat(true), uniform,
  suitWen: suit("#e4e0d6", "#30343b", "#d99a2b"), suitZhou: suit("#dfddd4", "#30343b", "#4f9a6a"), suitHao: suit("#c9bda4", "#3a3a3c", "#3f6fa3", true),
  suitCrew: suit("#d6d6d2", "#33373e", "#5b87b8"), suitCrew2: suit("#d8d2c4", "#33373e", "#b85b4a"),
};

const PACK = ["dddddddd", "dhhhhhhd", "dhhaahhd", "dhhhhhhd", "dhhhhhhd", "dhddddhd", "dhhhhhhd", "dhhhhhhd", "dkkddkkd", ".kk..kk."];
const packGeo = voxelModel({ palette: { d: 0x555b64, h: 0xc4c2ba, a: 0xd9772b, k: 0x22262b }, layers: [PACK, PACK, PACK], axis: "z", voxel: 0.95 });

export class Actor {
  g = new THREE.Group();
  fig: Figure;
  private e = "";
  private talks: { start: number; end: number }[];
  constructor(parent: THREE.Object3D, readonly who: string, outfit: string, height = 1.75, speaker = "", pack = false) {
    const key = "o:" + outfit, arm = who === "wen" ? "slim" as const : "classic" as const;
    let clothes = cache.get(key);
    if (!clothes) { clothes = createSkin(OUTFITS[outfit], { transparent: true }).texture; cache.set(key, clothes); }
    this.fig = createFigure({ body: bodyTex(who, "calm"), clothes, heightM: height, arm });
    // 枢轴放在腰部，失重翻转才自然
    this.fig.root.position.y = -height * 0.53;
    this.g.add(this.fig.root);
    this.g.rotation.order = "YXZ";
    parent.add(this.g);
    this.talks = speaker ? voiceCues.filter((c) => c.speaker === speaker && c.kind !== "monologue" && c.kind !== "scene") : [];
    if (pack) {
      const m = new THREE.Mesh(packGeo, voxelMaterial());
      m.position.z = -1.6;
      m.castShadow = true;
      this.fig.anchors.back.add(m);
    }
  }
  get waist() { return -this.fig.root.position.y; }
  stand(x: number, y: number, z: number, yaw = 0, pitch = 0) {
    this.g.position.set(x, y + this.waist, z);
    this.g.rotation.set(pitch, yaw, 0);
    return this;
  }
  fly(p: THREE.Vector3, yaw = 0, pitch = 0, roll = 0) {
    this.g.position.copy(p);
    this.g.rotation.set(pitch, yaw, roll);
    return this;
  }
  /** 摆姿势并决定表情：说话时口型由语音清单驱动，其余时间眨眼。 */
  act(t: number, pose: Pose, expr?: Expr) {
    this.g.visible = true;
    applyPose(this.fig, pose);
    let e: Expr = expr ?? "calm";
    if (!expr || expr === "wide") {
      if (this.talks.some((c) => t > c.start + 0.1 && t < c.end - 0.35) && rnd(Math.floor(t * 7) + 3) > 0.42) e = "talk";
      else if (e === "calm" && (t * 0.29 + this.who.length * 0.37) % 1 < 0.035) e = "blink";
    }
    if (e !== this.e) { this.e = e; this.fig.setBody(bodyTex(this.who, e)); }
    return this;
  }
}
