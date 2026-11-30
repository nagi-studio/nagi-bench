import * as THREE from "three";
import { createFigure, createSkin, voxelMaterial, voxelModel, voxelSphere, type Figure, type SkinPainter } from "@agentbench/voxel-kit";

export const C = {
  ink: 0x101820, navy: 0x182a39, uniform: 0x34483f, gold: 0xc5a369,
  white: 0xd9e0df, metal: 0x5e6b70, dark: 0x151b20, rust: 0x715044,
};

export function box(size: [number, number, number], color: number, position: [number, number, number] = [0, 0, 0], options: THREE.MeshStandardMaterialParameters = {}): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), new THREE.MeshStandardMaterial({ color, roughness: 0.78, ...options }));
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function lightRig(root: THREE.Group, color = 0xdde8ef, intensity = 2.2): void {
  const hemi = new THREE.HemisphereLight(color, 0x13161b, 0.55);
  root.add(hemi);
  const key = new THREE.DirectionalLight(color, intensity);
  key.position.set(4, 7, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -8; key.shadow.camera.right = 8;
  key.shadow.camera.top = 8; key.shadow.camera.bottom = -8;
  root.add(key);
}

function face(p: SkinPainter, skin: string, mood: "calm" | "warm" | "stern" = "calm"): void {
  p.fill("head", "all", skin);
  p.fill("head", "top", "#302a25");
  p.rect("head", "front", 0, 0, 8, 2, "#302a25");
  p.rect("head", "front", 1, 3, 2, 1, mood === "stern" ? "#27221f" : "#4b3c30");
  p.rect("head", "front", 5, 3, 2, 1, mood === "stern" ? "#27221f" : "#4b3c30");
  p.px("head", "front", 1, 4, "#e7e4d9"); p.px("head", "front", 5, 4, "#e7e4d9");
  p.px("head", "front", 2, 4, "#172027"); p.px("head", "front", 6, 4, "#172027");
  p.rect("head", "front", 3, 6, 2, 1, mood === "warm" ? "#8f5549" : "#67463e");
}

export function makeFigure(role: "zhang" | "collector" | "suit" | "expert" | "crowd", index = 0): Figure {
  const skinTone = role === "collector" ? "#c99b78" : role === "zhang" ? "#b98668" : ["#c39370", "#a8775b", "#d0a383"][index % 3]!;
  const body = createSkin((p) => {
    face(p, skinTone, role === "zhang" ? "stern" : role === "collector" ? "warm" : "calm");
    p.fill("torso", "all", skinTone); p.fill("armR", "all", skinTone); p.fill("armL", "all", skinTone);
    p.fill("legR", "all", "#282a2c"); p.fill("legL", "all", "#282a2c");
  });
  const isSuit = role === "suit" || role === "expert" || role === "crowd";
  const clothes = createSkin((p) => {
    if (isSuit) {
      const suit = role === "expert" ? "#d2c6ac" : ["#c8d1d2", "#bac7c9", "#d5d8d2"][index % 3]!;
      for (const part of ["torso", "armR", "armL", "legR", "legL"] as const) p.fill(part, "all", suit).grain(part, "all", 0.08, index + 4);
      p.fill("head", "all", suit);
      p.erase("head", "front", 1, 1, 6, 6);
      p.rect("head", "front", 0, 0, 8, 1, "#637985");
      p.rect("torso", "front", 1, 2, 6, 4, "#6c7d80");
      p.rect("torso", "front", 2, 3, 2, 1, "#263840");
      p.px("torso", "front", 5, 3, role === "expert" ? "#d99b52" : "#7aa9ad");
      p.rect("torso", "front", 2, 8, 4, 1, "#9c3632");
      p.rect("legR", "front", 0, 8, 4, 2, "#687b82"); p.rect("legL", "front", 0, 8, 4, 2, "#687b82");
    } else if (role === "zhang") {
      for (const part of ["torso", "armR", "armL", "legR", "legL"] as const) p.fill(part, "all", "#35483f").grain(part, "all", 0.08, 11);
      p.rect("torso", "front", 0, 0, 8, 2, "#1d2a28");
      p.rect("torso", "front", 1, 3, 2, 1, "#b33a32");
      p.rect("torso", "front", 5, 3, 2, 1, "#c7a55f");
      p.rect("torso", "front", 3, 5, 1, 6, "#1f302c");
      p.rect("legR", "front", 0, 9, 4, 3, "#171d20"); p.rect("legL", "front", 0, 9, 4, 3, "#171d20");
    } else {
      for (const part of ["torso", "armR", "armL"] as const) p.fill(part, "all", "#786f5c").grain(part, "all", 0.12, 21);
      p.fill("legR", "all", "#3c403c"); p.fill("legL", "all", "#3c403c");
      p.rect("torso", "front", 2, 0, 4, 9, "#b0a48c");
      p.rect("torso", "front", 1, 5, 1, 1, "#6b4f39");
    }
  }, { transparent: true });
  const figure = createFigure({ body: body.texture, clothes: clothes.texture, heightM: role === "collector" ? 1.72 : 1.8 });
  figure.root.name = role;
  if (isSuit) {
    const pack = new THREE.Mesh(voxelModel({
      palette: { "#": 0x73858c, O: 0x394c55 }, voxel: 0.26,
      layers: [["###", "#O#", "###", "###"], ["###", "#O#", "###", "###"]],
      axis: "x",
    }), voxelMaterial({ roughness: 0.65, metalness: 0.15 }));
    pack.position.set(0, -0.1, -0.15);
    figure.anchors.back.add(pack);
  }
  return figure;
}

export function makeMeteor(radius = 4, voxel = 0.035): THREE.Mesh {
  return new THREE.Mesh(voxelSphere(radius, (x, y, z, d) => {
    if (d > 0.76 && ((x * 13 + y * 7 + z * 3) % 11 === 0)) return null;
    const v = (x * 5 + y * 11 + z * 17) % 4;
    return [0x3d4140, 0x514d46, 0x646058, 0x343b3e][v]!;
  }, { voxel }), voxelMaterial({ metalness: 0.65, roughness: 0.52 }));
}

export function makePistol(): THREE.Group {
  const group = new THREE.Group();
  const layers = [
    "..#########...",
    ".###########..",
    "...##....##...",
    "...##.........",
    "..###.........",
    "..##..........",
  ];
  const gun = new THREE.Mesh(voxelModel({ palette: { "#": 0x283238 }, layers: [layers, layers], voxel: 0.25 }), voxelMaterial({ metalness: 0.75, roughness: 0.28 }));
  gun.position.set(-0.12, 0.08, -0.35);
  group.add(gun);
  const scope = box([0.13, 0.13, 0.52], 0x35464c, [0, 0.28, 0.06], { metalness: 0.8, roughness: 0.25 });
  group.add(scope);
  const lens = box([0.14, 0.14, 0.03], 0x7da4a5, [0, 0.28, 0.34], { emissive: 0x172b30, emissiveIntensity: 1 });
  group.add(lens);
  const flash = box([0.28, 0.28, 0.45], 0xffe6a1, [0, 0.05, 0.55], { emissive: 0xff9c36, emissiveIntensity: 7, transparent: true });
  flash.name = "muzzle-flash"; flash.visible = false; group.add(flash);
  return group;
}

export function textPanel(text: string, width: number, height: number, fg = "#d9dfd6", bg = "#182026", size = 34): THREE.Mesh {
  const canvas = document.createElement("canvas"); canvas.width = 512; canvas.height = 256;
  const ctx = canvas.getContext("2d")!; ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = fg; ctx.globalAlpha = 0.35; ctx.strokeRect(14, 14, 484, 228); ctx.globalAlpha = 1;
  ctx.fillStyle = fg; ctx.font = `${size}px sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const lines = text.split("\n"); lines.forEach((line, i) => ctx.fillText(line, 256, 128 + (i - (lines.length - 1) / 2) * size * 1.4));
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: texture }));
}

export function starField(count: number, spread: number, seed = 7): THREE.Points {
  const positions = new Float32Array(count * 3); let s = seed;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (rnd() - 0.5) * spread;
    positions[i * 3 + 1] = (rnd() - 0.5) * spread;
    positions[i * 3 + 2] = -rnd() * spread * 0.8 + 20;
  }
  const geometry = new THREE.BufferGeometry(); geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0xb9cbd3, size: 1.15, sizeAttenuation: false, transparent: true, opacity: 0.8 }));
}

export function vaporCloud(color = 0xdcebf0): THREE.Group {
  const group = new THREE.Group();
  for (let i = 0; i < 18; i++) {
    const p = box([0.06 + (i % 3) * 0.03, 0.06, 0.06], color, [0, 0, 0], { transparent: true, opacity: 0.65, emissive: color, emissiveIntensity: 0.25 });
    p.userData.seed = i; group.add(p);
  }
  return group;
}
