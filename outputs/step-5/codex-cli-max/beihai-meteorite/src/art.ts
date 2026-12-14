import * as THREE from "three";
import {
  applyPose,
  buildVoxelGeometry,
  createFigure,
  createSkin,
  float,
  lerpPose,
  voxelMaterial,
  voxelModel,
  voxelSphere,
  type Figure,
  type SkinPainter,
  type Pose,
} from "@agentbench/voxel-kit";

export const COLORS = {
  ink: 0x080b10,
  navy: 0x172a3a,
  navyLight: 0x29485a,
  ivory: 0xe9e2cf,
  paper: 0xcabfa3,
  wood: 0x4c3327,
  woodLight: 0x75543b,
  brass: 0xb58b4a,
  amber: 0xe2a34f,
  rust: 0x8c4938,
  concrete: 0x444746,
  steel: 0x7b8a8c,
  white: 0xe8eee9,
  red: 0xa83b36,
  blue: 0x2b6c91,
  ice: 0xb9e5ee,
};

const materialCache = new Map<string, THREE.MeshStandardMaterial>();

export function material(color: number, options: THREE.MeshStandardMaterialParameters = {}) {
  const key = `${color}:${JSON.stringify(options)}`;
  let value = materialCache.get(key);
  if (!value) {
    value = new THREE.MeshStandardMaterial({ color, roughness: 0.86, metalness: 0.04, ...options });
    materialCache.set(key, value);
  }
  return value;
}

export function box(
  parent: THREE.Object3D,
  size: [number, number, number],
  position: [number, number, number],
  color: number,
  options: THREE.MeshStandardMaterialParameters = {},
) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material(color, options));
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function beamBetween(
  parent: THREE.Object3D,
  start: THREE.Vector3,
  end: THREE.Vector3,
  width: number,
  color: number,
) {
  const delta = end.clone().sub(start);
  const mesh = box(parent, [width, delta.length(), width], [0, 0, 0], color, { metalness: 0.45 });
  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
  return mesh;
}

function hash(x: number, y: number, z: number, seed = 1) {
  const value = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + seed * 19.19) * 43758.5453;
  return value - Math.floor(value);
}

export function makeRock(size = 1, seed = 1, tint = 0x3b3732) {
  const geometry = buildVoxelGeometry(
    {
      size: [7, 6, 6],
      at(x, y, z) {
        const dx = (x - 3) / 3.7;
        const dy = (y - 2.8) / 3.2;
        const dz = (z - 2.5) / 3.2;
        const distance = dx * dx + dy * dy + dz * dz;
        const rough = hash(x, y, z, seed);
        if (distance > 0.86 + rough * 0.3) return null;
        const shade = 0.72 + rough * 0.42;
        const color = new THREE.Color(tint).multiplyScalar(shade);
        return color.getHex();
      },
    },
    { voxel: size / 6, anchor: "center" },
  );
  const mesh = new THREE.Mesh(geometry, voxelMaterial({ roughness: 0.94, metalness: 0.16 }));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function paintFace(
  paint: SkinPainter,
  options: { skin: string; hair: string; brow?: string; mouth?: string; glasses?: boolean; beard?: boolean },
) {
  paint.fill("head", "all", options.skin);
  paint.fill("head", "top", options.hair);
  paint.rect("head", "front", 0, 0, 8, 2, options.hair);
  paint.rect("head", "front", 0, 2, 1, 3, options.hair);
  paint.rect("head", "front", 7, 2, 1, 3, options.hair);
  paint.rect("head", "front", 1, 3, 2, 1, "#f1eee5");
  paint.rect("head", "front", 5, 3, 2, 1, "#f1eee5");
  paint.rect("head", "front", 2, 3, 1, 1, "#20272a");
  paint.rect("head", "front", 5, 3, 1, 1, "#20272a");
  paint.rect("head", "front", 1, 2, 2, 1, options.brow ?? options.hair);
  paint.rect("head", "front", 5, 2, 2, 1, options.brow ?? options.hair);
  paint.rect("head", "front", 3, 5, 2, 1, options.skin);
  paint.rect("head", "front", 3, 6, 2, 1, options.mouth ?? "#765044");
  paint.fill("armR", "all", options.skin);
  paint.fill("armL", "all", options.skin);
  paint.fill("legR", "all", "#30363a");
  paint.fill("legL", "all", "#30363a");
  if (options.glasses) {
    paint.rect("head", "front", 1, 3, 2, 1, "#20201d");
    paint.rect("head", "front", 5, 3, 2, 1, "#20201d");
    paint.rect("head", "front", 3, 3, 2, 1, "#20201d");
  }
  if (options.beard) {
    paint.rect("head", "front", 2, 6, 4, 1, "#a9a397");
    paint.rect("head", "front", 3, 7, 2, 1, "#a9a397");
  }
}

export function createZhangBody() {
  return createSkin((paint) => {
    paintFace(paint, {
      skin: "#c89572",
      hair: "#171d20",
      brow: "#252a2a",
      mouth: "#6c4439",
    });
  }).texture;
}

export function createCollectorBody() {
  return createSkin((paint) => {
    paintFace(paint, {
      skin: "#bd8767",
      hair: "#aaa69b",
      brow: "#6d685f",
      mouth: "#71483a",
      glasses: true,
      beard: true,
    });
  }).texture;
}

export function createOfficerBody(target = 0) {
  return createSkin((paint) => {
    paintFace(paint, {
      skin: target === 1 ? "#c79574" : "#d0a17f",
      hair: target === 2 ? "#5b5750" : "#22282b",
      brow: "#343738",
      mouth: "#765148",
    });
    paint.rect("head", "front", target === 1 ? 4 : 2, 4, target === 1 ? 3 : 4, 1, "#b78268");
  }).texture;
}

export function createCivilClothes(role: "zhang" | "collector") {
  return createSkin(
    (paint) => {
      if (role === "zhang") {
        paint.fill("torso", "all", "#1d3040");
        paint.fill("armR", "all", "#1d3040");
        paint.fill("armL", "all", "#1d3040");
        paint.fill("legR", "all", "#17232d");
        paint.fill("legL", "all", "#17232d");
        paint.rect("torso", "front", 3, 2, 2, 1, "#c5a55b");
        paint.rect("torso", "front", 3, 4, 2, 1, "#334b5c");
        paint.rect("torso", "front", 0, 0, 8, 1, "#101b25");
        paint.rect("armR", "front", 1, 10, 2, 1, "#c5a55b");
      } else {
        paint.fill("torso", "all", "#665443");
        paint.fill("armR", "all", "#665443");
        paint.fill("armL", "all", "#665443");
        paint.fill("legR", "all", "#353631");
        paint.fill("legL", "all", "#353631");
        paint.rect("torso", "front", 3, 0, 2, 12, "#85715a");
        paint.rect("torso", "front", 1, 5, 1, 1, "#b49a6f");
        paint.rect("torso", "front", 6, 5, 1, 1, "#b49a6f");
        paint.rect("torso", "front", 1, 8, 1, 1, "#b49a6f");
        paint.rect("torso", "front", 6, 8, 1, 1, "#b49a6f");
      }
      paint.grain("torso", "all", 0.08, role === "zhang" ? 5 : 9);
    },
    { transparent: true },
  ).texture;
}

export function createSuitClothes(options: { target?: number; cracked?: boolean; zh?: boolean } = {}) {
  return createSkin(
    (paint) => {
      paint.fill("torso", "all", "#dbe1dc");
      paint.fill("armR", "all", "#dbe1dc");
      paint.fill("armL", "all", "#dbe1dc");
      paint.fill("legR", "all", "#cbd3ce");
      paint.fill("legL", "all", "#cbd3ce");
      paint.fill("head", "all", "#c7d0cc");
      paint.clear("head", "front");
      paint.rect("head", "front", 0, 0, 8, 1, "#eef1e9");
      paint.rect("head", "front", 0, 7, 8, 1, "#aab7b3");
      paint.rect("head", "front", 0, 1, 1, 6, "#e8ede7");
      paint.rect("head", "front", 7, 1, 1, 6, "#9dadaa");
      paint.rect("head", "front", 1, 1, 6, 1, "#eef3ed");
      paint.rect("torso", "front", 2, 3, 4, 3, "#aebbb7");
      paint.rect("torso", "front", 3, 4, 2, 1, options.zh ? "#2d617b" : "#a54139");
      paint.rect("torso", "front", 3, 6, 2, 1, "#657b79");
      paint.rect("armL", "front", 1, 2, 2, 1, options.zh ? "#2d617b" : "#a54139");
      paint.rect("legR", "front", 1, 8, 2, 1, "#7e8f8c");
      paint.rect("legL", "front", 1, 8, 2, 1, "#7e8f8c");
      if (options.target) {
        paint.rect("torso", "front", 1, 1, 6, 1, "#c8a44e");
        paint.rect("armL", "front", 1, 1, 2, 2, "#c8a44e");
      }
      if (options.cracked) {
        const crack = "#eef8f5";
        const blood = "#9f2e31";
        const pixels = [
          [1, 2], [2, 2], [2, 3], [3, 3], [3, 4], [4, 4], [4, 5], [5, 5],
          [6, 3], [5, 3], [5, 4], [6, 4], [6, 5], [1, 5], [2, 5], [2, 6],
        ];
        for (const [x, y] of pixels) paint.rect("head", "front", x, y, 1, 1, crack);
        paint.rect("head", "front", 2, 4, 2, 1, blood);
        paint.rect("head", "front", 4, 5, 2, 1, blood);
        paint.rect("head", "front", 5, 2, 1, 2, blood);
      }
      paint.grain("torso", "all", 0.035, 17);
    },
    { transparent: true },
  ).texture;
}

export function makeFigure(options: {
  body: THREE.Texture;
  clothes: THREE.Texture;
  heightM?: number;
  position?: [number, number, number];
  rotationY?: number;
}) {
  const figure = createFigure({
    body: options.body,
    clothes: options.clothes,
    heightM: options.heightM ?? 1.8,
    castShadow: true,
  });
  figure.root.position.set(...(options.position ?? [0, 0, 0]));
  figure.root.rotation.y = options.rotationY ?? 0;
  applyPose(figure, {});
  return figure;
}

export function createPistol() {
  return checkedVoxelModel("pistol", {
    palette: { "#": 0x242a2c, g: 0x3d3028, s: 0x7a8582 },
    layers: [
      ["..sss", "..###", "..###"],
      ["..sss", "#####", "#####"],
      ["..sss", "#####", "g####"],
      [".....", "#####", "g####"],
      [".....", "..###", ".g###"],
      [".....", "..###", ".g###"],
    ],
    axis: "x",
    voxel: 0.9,
  });
}

export function createScope() {
  return checkedVoxelModel("scope", {
    palette: { "#": 0x22292a, s: 0x7d8e8b, g: 0x4b3a2b },
    layers: [
      ["..ssss", "..####", "....##"],
      ["..ssss", "..####", ".g####"],
      ["..ssss", "..####", ".g####"],
      ["..ssss", "..####", "....##"],
    ],
    axis: "x",
    voxel: 0.7,
  });
}

export function createBackpack() {
  return checkedVoxelModel("backpack", {
    palette: { w: 0xcbd4cf, s: 0x849691, b: 0x46616a },
    layers: [
      ["wwwww", "wwwww", "wwwww"],
      ["wsssw", "wbbsw", "wsssw"],
      ["wwwww", "wwwww", "wwwww"],
    ],
    axis: "z",
    voxel: 0.75,
  });
}

export function createLocator() {
  return checkedVoxelModel("locator", {
    palette: { d: 0x303b3d, g: 0xc4a45c, l: 0x81c9b1 },
    layers: [
      ["ddddd", "dgggd", "dglgd", "dgggd", "ddddd"],
      ["ddddd", "dgggd", "dglgd", "dgggd", "ddddd"],
      ["ddddd", "ddddd", "ddddd", "ddddd", "ddddd"],
    ],
    axis: "y",
    voxel: 0.42,
  });
}

function checkedVoxelModel(name: string, spec: Parameters<typeof voxelModel>[0]) {
  try {
    return voxelModel(spec);
  } catch (error) {
    throw new Error(`${name}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function addProp(figure: Figure, anchor: "handR" | "handL" | "back" | "hipL", mesh: THREE.Mesh) {
  figure.anchors[anchor].add(mesh);
  return mesh;
}

export function equipPistol(figure: Figure, withScope = true) {
  const pistol = new THREE.Mesh(createPistol(), voxelMaterial({ metalness: 0.55, roughness: 0.42 }));
  pistol.position.set(0, 0, 0.08);
  addProp(figure, "handR", pistol);
  let scopeMesh: THREE.Mesh | undefined;
  if (withScope) {
    const scope = new THREE.Mesh(createScope(), voxelMaterial({ metalness: 0.5, roughness: 0.35 }));
    scope.position.set(0, 0.15, 0.18);
    addProp(figure, "handR", scope);
    scopeMesh = scope;
  }
  const flash = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.22, 0.75),
    new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0 }),
  );
  flash.position.set(0, 0.02, 0.62);
  figure.anchors.handR.add(flash);
  return { pistol, scope: scopeMesh, flash };
}

export function suitPerformance(time: number, variant: "zhang" | "officer" | "panic" = "officer"): Pose {
  if (variant === "zhang") {
    return lerpPose(float(time), {
      hips: [-0.1, 0.05, 0],
      neck: [0.06, -0.04, 0],
      armR: [-0.82, 0.02, 0.2],
      armL: [-0.52, -0.04, -0.34],
      legR: [-0.4, 0, 0.12],
      legL: [-0.18, 0, -0.14],
      lift: Math.sin(time * 0.42) * 0.35,
    }, 0.62);
  }
  if (variant === "panic") {
    return {
      hips: [-0.36 + Math.sin(time * 2.7) * 0.08, Math.sin(time * 1.9) * 0.22, 0.08],
      neck: [0.24, Math.sin(time * 3.2) * 0.25, -0.08],
      armR: [-1.7 + Math.sin(time * 4.2) * 0.25, 0.2, 0.58],
      armL: [-1.45 + Math.cos(time * 3.7) * 0.3, -0.2, -0.62],
      legR: [-0.82 + Math.sin(time * 2.1) * 0.16, 0, 0.18],
      legL: [-0.5 + Math.cos(time * 2.5) * 0.2, 0, -0.2],
      lift: Math.sin(time * 1.3) * 0.5,
    };
  }
  return {
    hips: [-0.14 + Math.sin(time * 0.55) * 0.05, Math.sin(time * 0.28) * 0.07, 0.02],
    neck: [0.1, Math.sin(time * 0.33) * 0.09, 0],
    armR: [-0.64, 0, 0.13],
    armL: [-0.55, 0, -0.16],
    legR: [-0.34, 0, 0.08],
    legL: [-0.18, 0, -0.1],
    lift: Math.sin(time * 0.5) * 0.28,
  };
}

export interface MuseumWorld {
  root: THREE.Group;
  collector: Figure;
  zhang: Figure;
  tea: THREE.Group;
  displayRocks: THREE.Mesh[];
  dust: THREE.Points;
  microscopeRock: THREE.Mesh;
}

function addDust(parent: THREE.Object3D, count: number, spread: [number, number, number], color: number) {
  const positions = new Float32Array(count * 3);
  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = (hash(index, 2, 4, 8) - 0.5) * spread[0];
    positions[index * 3 + 1] = hash(index, 8, 1, 3) * spread[1];
    positions[index * 3 + 2] = (hash(index, 4, 7, 5) - 0.5) * spread[2];
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const points = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({ color, size: 0.035, transparent: true, opacity: 0.5, depthWrite: false }),
  );
  parent.add(points);
  return points;
}

export function createMuseum(): MuseumWorld {
  const root = new THREE.Group();
  root.name = "museum";
  box(root, [14, 0.35, 11], [0, -0.2, 0], 0x3c2e25);
  box(root, [14, 6.5, 0.35], [0, 3.1, -5.2], 0x40372f);
  box(root, [0.35, 6.5, 11], [-7, 3.1, 0], 0x302e2a);
  box(root, [0.35, 6.5, 11], [7, 3.1, 0], 0x39342e);
  for (let index = -3; index <= 3; index += 1) {
    box(root, [0.18, 6.2, 0.12], [index * 1.8, 3.0, -4.98], 0x241f1b);
  }
  box(root, [13.5, 0.22, 0.18], [0, 5.8, -4.98], 0x211c18);

  const displayRocks: THREE.Mesh[] = [];
  const cabinetPositions: Array<[number, number, number]> = [
    [-4.6, 1.65, -4.45], [-0.1, 1.65, -4.45], [4.4, 1.65, -4.45],
    [-6.25, 1.65, -1.6], [-6.25, 1.65, 2.0],
  ];
  cabinetPositions.forEach((position, index) => {
    box(root, [3.0, 3.3, 0.8], position, 0x2b251f);
    box(root, [2.65, 0.12, 0.7], [position[0], 1.0, position[2] + 0.05], 0x806b4d);
    const glass = box(
      root,
      [2.7, 2.75, 0.05],
      [position[0], 1.9, position[2] + 0.43],
      0x9ec3bd,
      { transparent: true, opacity: 0.14, roughness: 0.15, metalness: 0.05, depthWrite: false },
    );
    glass.castShadow = false;
    box(root, [2.8, 0.1, 0.15], [position[0], 3.15, position[2] + 0.48], 0xd7b66f, {
      emissive: 0xd7a24a,
      emissiveIntensity: 1.2,
    });
    for (let rockIndex = 0; rockIndex < 3; rockIndex += 1) {
      const rock = makeRock(0.38 + hash(index, rockIndex, 2) * 0.3, index * 4 + rockIndex, 0x51463a);
      rock.position.set(position[0] - 0.7 + rockIndex * 0.7, 1.27, position[2] + 0.15);
      root.add(rock);
      displayRocks.push(rock);
    }
  });

  box(root, [5.4, 0.28, 1.9], [0.8, 1.02, -2.1], 0x654932);
  for (const x of [-1.4, 3.0]) {
    for (const z of [-2.75, -1.45]) box(root, [0.18, 1.0, 0.18], [x, 0.5, z], 0x38291f);
  }
  box(root, [1.1, 0.1, 0.7], [0.5, 1.22, -2.1], 0x252a29);
  box(root, [0.22, 0.8, 0.22], [0.72, 1.63, -2.15], 0x7f8d84, { metalness: 0.55 });
  const microscopeArm = box(root, [0.18, 0.8, 0.2], [0.55, 1.85, -2.15], 0x3d4845, { metalness: 0.5 });
  microscopeArm.rotation.z = -0.45;
  box(root, [0.5, 0.22, 0.35], [0.42, 2.17, -2.15], 0x202827);
  box(root, [0.16, 0.5, 0.16], [0.82, 1.53, -2.15], 0x303b38);
  const microscopeRock = makeRock(0.18, 31, 0x6d493b);
  microscopeRock.position.set(0.48, 1.36, -2.04);
  root.add(microscopeRock);

  const table = new THREE.Group();
  table.position.set(-1.6, 0, 1.15);
  box(table, [2.1, 0.16, 1.5], [0, 0.72, 0], 0x5b402d);
  for (const x of [-0.8, 0.8]) {
    for (const z of [-0.55, 0.55]) box(table, [0.14, 0.72, 0.14], [x, 0.36, z], 0x35271e);
  }
  const cupMaterial = material(0xd8d0b7, { roughness: 0.6 });
  for (const [x, z] of [[-0.4, 0.15], [0.45, -0.2]]) {
    const cup = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.22, 0.25), cupMaterial);
    cup.position.set(x, 0.92, z);
    table.add(cup);
    box(table, [0.16, 0.02, 0.16], [x, 1.04, z], 0x5b3c26);
  }
  root.add(table);

  const windowFrame = new THREE.Group();
  windowFrame.position.set(-6.78, 3.1, 1.0);
  windowFrame.rotation.y = Math.PI / 2;
  box(windowFrame, [3.2, 3.3, 0.08], [0, 0, 0], 0x52788a, {
    emissive: 0x243e50,
    emissiveIntensity: 0.45,
  });
  for (const x of [-1.1, 0, 1.1]) box(windowFrame, [0.08, 3.4, 0.12], [x, 0, 0.08], 0x211f1b);
  for (const y of [-1.1, 0, 1.1]) box(windowFrame, [3.3, 0.08, 0.12], [0, y, 0.08], 0x211f1b);
  root.add(windowFrame);

  const collector = makeFigure({
    body: createCollectorBody(),
    clothes: createCivilClothes("collector"),
    heightM: 1.76,
    position: [1.1, 0, -2.8],
  });
  const zhang = makeFigure({
    body: createZhangBody(),
    clothes: createCivilClothes("zhang"),
    heightM: 1.84,
    position: [2.4, 0, 1.0],
    rotationY: Math.PI,
  });
  root.add(collector.root, zhang.root);

  const ambient = new THREE.HemisphereLight(0x8da7b5, 0x3b291c, 1.0);
  root.add(ambient);
  const key = new THREE.SpotLight(0xffcf86, 115, 22, Math.PI / 5, 0.65, 1.4);
  key.position.set(1.5, 5.7, 1.8);
  key.target.position.set(0.7, 1.0, -2.0);
  key.castShadow = true;
  key.shadow.mapSize.set(512, 512);
  key.shadow.bias = -0.001;
  root.add(key, key.target);
  const blue = new THREE.PointLight(0x6597b5, 30, 12, 1.6);
  blue.position.set(-5.5, 3.0, 1.0);
  root.add(blue);
  const dust = addDust(root, 140, [12, 5.5, 9], 0xe9c98e);

  return { root, collector, zhang, tea: table, displayRocks, dust, microscopeRock };
}

export interface WorkshopWorld {
  root: THREE.Group;
  zhang: Figure;
  spindle: THREE.Mesh;
  stock: THREE.Mesh;
  rods: THREE.Mesh[];
  chips: THREE.Points;
  lamp: THREE.PointLight;
}

export function createWorkshop(): WorkshopWorld {
  const root = new THREE.Group();
  box(root, [17, 0.35, 13], [0, -0.2, 0], 0x353b3b);
  box(root, [17, 6.5, 0.35], [0, 3.1, -6.3], 0x343b3d);
  box(root, [0.35, 6.5, 13], [-8.4, 3.1, 0], 0x2c3336);
  box(root, [0.35, 6.5, 13], [8.4, 3.1, 0], 0x2c3336);
  for (let index = -4; index <= 4; index += 1) {
    box(root, [0.14, 6.0, 0.16], [index * 1.8, 3.0, -6.05], 0x22292c);
  }
  for (let index = 0; index < 3; index += 1) {
    box(root, [3.4, 1.5, 0.08], [-5.5 + index * 4.6, 4.2, -6.04], 0x1f3b4b, {
      emissive: 0x173141,
      emissiveIntensity: 0.55,
    });
  }

  box(root, [7.0, 1.0, 3.1], [0, 0.55, -0.7], 0x405256, { metalness: 0.35 });
  box(root, [6.2, 1.4, 2.5], [0, 1.7, -1.0], 0x697b7c, { metalness: 0.4 });
  box(root, [5.8, 0.25, 2.3], [0, 2.48, -1.0], 0x303b3d);
  box(root, [2.1, 1.2, 0.18], [1.5, 1.8, 0.32], 0x1b292d);
  box(root, [1.3, 0.55, 0.04], [1.5, 1.92, 0.43], 0x315c61, {
    emissive: 0x1f4e53,
    emissiveIntensity: 0.75,
  });
  const spindle = box(root, [0.22, 1.5, 0.22], [0.2, 2.0, 0.2], 0xb1bab2, { metalness: 0.75 });
  const blade = box(root, [0.12, 1.7, 1.4], [0.65, 1.8, 0.55], 0x9da8a2, { metalness: 0.8, roughness: 0.3 });
  blade.rotation.x = 0.3;
  const stock = makeRock(0.75, 47, 0x4b4840);
  stock.position.set(-1.2, 1.9, 0.45);
  root.add(stock);
  box(root, [3.4, 0.18, 1.7], [3.6, 1.15, 1.4], 0x4b5553);
  const rods: THREE.Mesh[] = [];
  for (let index = 0; index < 36; index += 1) {
    const rod = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.11, 0.48),
      material(0x625d52, { metalness: 0.65, roughness: 0.45 }),
    );
    rod.position.set(2.35 + (index % 6) * 0.48, 1.28, 0.95 + Math.floor(index / 6) * 0.22);
    rod.rotation.y = (hash(index, 4, 2) - 0.5) * 0.25;
    root.add(rod);
    rods.push(rod);
  }
  const zhang = makeFigure({
    body: createZhangBody(),
    clothes: createCivilClothes("zhang"),
    heightM: 1.84,
    position: [1.2, 0, 3.0],
    rotationY: Math.PI,
  });
  root.add(zhang.root);
  const lamp = new THREE.PointLight(0xffc270, 90, 16, 1.7);
  lamp.position.set(0.5, 5.1, 1.0);
  root.add(lamp);
  root.add(new THREE.HemisphereLight(0x557f95, 0x232221, 0.75));
  const cool = new THREE.DirectionalLight(0x5b91ad, 1.4);
  cool.position.set(-5, 5, -5);
  root.add(cool);
  const chips = addDust(root, 180, [7, 2.5, 4], 0xd5b878);
  chips.position.set(0.4, 1.4, 0.5);
  return { root, zhang, spindle, stock, rods, chips, lamp };
}

export interface BasementWorld {
  root: THREE.Group;
  zhang: Figure;
  pistol: ReturnType<typeof equipPistol>;
  bag: THREE.Group;
  beef: THREE.Mesh;
  bullets: THREE.Group[];
  fragments: THREE.Group;
  lamp: THREE.PointLight;
  dust: THREE.Points;
}

export function createBasement(): BasementWorld {
  const root = new THREE.Group();
  box(root, [11, 0.3, 9], [0, -0.2, 0], 0x383b38);
  box(root, [11, 6.2, 0.35], [0, 3.0, -4.4], 0x4a4b45);
  box(root, [0.35, 6.2, 9], [-5.4, 3.0, 0], 0x40433f);
  box(root, [0.35, 6.2, 9], [5.4, 3.0, 0], 0x40433f);
  for (let index = 0; index < 6; index += 1) {
    box(root, [10.5, 0.05, 0.04], [0, 0.6 + index * 0.85, -4.19], 0x313531);
  }
  box(root, [6.8, 0.25, 2.5], [0, 1.0, 0], 0x5c4a38);
  for (const x of [-2.9, 2.9]) {
    for (const z of [-0.9, 0.9]) box(root, [0.2, 1.0, 0.2], [x, 0.5, z], 0x3c3026);
  }
  box(root, [0.7, 0.35, 0.55], [-1.8, 1.3, 0.25], 0x384343, { metalness: 0.5 });
  box(root, [0.25, 0.25, 0.65], [-1.8, 1.55, 0.25], 0x788581, { metalness: 0.7 });
  const tray = box(root, [2.1, 0.08, 0.85], [1.4, 1.16, 0.15], 0x2a3030);
  tray.rotation.y = -0.1;
  const bullets: THREE.Group[] = [];
  for (let index = 0; index < 12; index += 1) {
    const bullet = new THREE.Group();
    box(bullet, [0.09, 0.09, 0.34], [0, 0, 0], 0x8b6a3d, { metalness: 0.75, roughness: 0.35 });
    box(bullet, [0.1, 0.1, 0.13], [0, 0, 0.22], 0x4a4841, { metalness: 0.55 });
    bullet.position.set(0.75 + (index % 6) * 0.25, 1.26, -0.05 + Math.floor(index / 6) * 0.28);
    root.add(bullet);
    bullets.push(bullet);
  }
  const beef = box(root, [1.1, 0.45, 0.75], [-0.6, 1.37, -0.35], 0x8e3d3b, { roughness: 0.72 });
  box(root, [0.85, 0.04, 0.55], [-0.6, 1.61, -0.35], 0xc2786c, { roughness: 0.8 });

  const bag = new THREE.Group();
  bag.position.set(-2.3, 1.95, -3.7);
  box(bag, [1.55, 1.9, 0.5], [0, 0, 0], 0xb9b6a4);
  box(bag, [1.7, 0.16, 0.58], [0, 0.9, 0], 0x7d8278);
  box(bag, [0.2, 1.9, 0.56], [-0.72, 0, 0], 0x777e75);
  box(bag, [0.2, 1.9, 0.56], [0.72, 0, 0], 0x777e75);
  root.add(bag);

  const fragments = new THREE.Group();
  for (let index = 0; index < 18; index += 1) {
    const fragment = makeRock(0.045 + hash(index, 1, 2) * 0.035, index + 70, 0x59564c);
    fragment.position.set((hash(index, 4, 3) - 0.5) * 0.45, hash(index, 7, 2) * 0.12, (hash(index, 3, 8) - 0.5) * 0.3);
    fragments.add(fragment);
  }
  fragments.visible = false;
  root.add(fragments);

  const zhang = makeFigure({
    body: createZhangBody(),
    clothes: createCivilClothes("zhang"),
    heightM: 1.84,
    position: [1.2, 0, 2.35],
    rotationY: Math.PI,
  });
  root.add(zhang.root);
  const pistol = equipPistol(zhang, false);
  pistol.pistol.visible = false;
  const lamp = new THREE.PointLight(0xffbd72, 105, 17, 1.6);
  lamp.position.set(0, 5.5, 0.6);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(512, 512);
  root.add(lamp);
  box(root, [0.08, 1.3, 0.08], [0, 6.0, 0.6], 0x1c211f);
  box(root, [0.7, 0.22, 0.7], [0, 5.35, 0.6], 0xd7b16d, {
    emissive: 0xffa94e,
    emissiveIntensity: 2.2,
  });
  root.add(new THREE.HemisphereLight(0x56636a, 0x211a14, 0.38));
  const dust = addDust(root, 160, [9, 5.5, 7], 0xc7ae82);
  return { root, zhang, pistol, bag, beef, bullets, fragments, lamp, dust };
}

export interface SpaceWorld {
  root: THREE.Group;
  earth: THREE.Mesh;
  atmosphere: THREE.Mesh;
  sun: THREE.Mesh;
  station: THREE.Group;
  zhang: Figure;
  pistol: ReturnType<typeof equipPistol>;
  targets: Figure[];
  targetNormal: THREE.Texture[];
  targetCracked: THREE.Texture[];
  plumes: THREE.Group[];
  zhangPlume: THREE.Group;
  stars: THREE.Points;
  locator: THREE.Mesh;
  scaffold: THREE.Group;
  elevator: THREE.Mesh;
  impactClouds: THREE.Group[];
  iceCrystals: THREE.Group[];
}

function makeStars() {
  const count = 900;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let index = 0; index < count; index += 1) {
    const radius = 320 + hash(index, 2, 3) * 260;
    const theta = hash(index, 4, 9) * Math.PI * 2;
    const phi = Math.acos(2 * hash(index, 8, 1) - 1);
    positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[index * 3 + 1] = radius * Math.cos(phi);
    positions[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    const tone = 0.6 + hash(index, 7, 5) * 0.4;
    colors[index * 3] = tone * 0.82;
    colors[index * 3 + 1] = tone * 0.9;
    colors[index * 3 + 2] = tone;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({ size: 0.72, vertexColors: true, transparent: true, opacity: 0.9, sizeAttenuation: true }),
  );
}

function makeEarth() {
  const geometry = voxelSphere(
    34,
    (x, y, z, distance) => {
      const n = hash(Math.floor(x / 3), Math.floor(y / 3), Math.floor(z / 3), 12);
      const n2 = hash(Math.floor(x / 2), Math.floor(y / 2), Math.floor(z / 2), 19);
      const polar = Math.abs(y - 34) / 34;
      if (polar > 0.84 + n * 0.06) return n2 > 0.45 ? 0xd7e4df : 0xb8cfcb;
      if (n > 0.74) return 0x5e8065;
      if (n > 0.62) return 0x8b9a6c;
      if (n2 > 0.84) return 0xd7ddd2;
      if (distance > 0.94) return 0x347ea2;
      return n2 > 0.55 ? 0x2b6c91 : 0x255878;
    },
    { voxel: 0.82 },
  );
  const earth = new THREE.Mesh(geometry, voxelMaterial({ roughness: 0.92, metalness: 0.0 }));
  earth.position.set(0, -89, -215);
  earth.rotation.set(0.18, -0.55, -0.12);
  return earth;
}

function makeStation() {
  const station = new THREE.Group();
  station.name = "yellow-river-station";
  for (let index = 0; index < 44; index += 1) {
    const angle = (index / 44) * Math.PI * 2;
    const segment = box(
      station,
      [3.1, 2.0, 3.4],
      [Math.cos(angle) * 18, Math.sin(angle) * 18, 0],
      index % 4 === 0 ? 0x9aa6a2 : 0x748481,
      { metalness: 0.55, roughness: 0.55 },
    );
    segment.rotation.z = angle + Math.PI / 2;
    if (index % 4 === 0) {
      const lamp = box(station, [0.35, 0.35, 0.15], [Math.cos(angle) * 18, Math.sin(angle) * 18, 1.78], 0xe9b75f, {
        emissive: 0xffb84d,
        emissiveIntensity: 2.4,
      });
      lamp.rotation.z = angle;
    }
  }
  for (let index = 0; index < 8; index += 1) {
    const angle = (index / 8) * Math.PI * 2;
    const spoke = box(station, [0.75, 17, 0.85], [Math.cos(angle) * 9, Math.sin(angle) * 9, 0], 0x5d6f70, {
      metalness: 0.5,
    });
    spoke.rotation.z = angle - Math.PI / 2;
  }
  box(station, [8, 8, 7], [0, 0, 0], 0x8b9995, { metalness: 0.48 });
  box(station, [5.8, 5.8, 0.4], [0, 0, 3.7], 0x44585b, { metalness: 0.5 });
  box(station, [4.8, 4.8, 3.8], [0, 0, 5.5], 0x879591, { metalness: 0.5 });
  const airlockDoor = box(station, [3.6, 3.6, 0.25], [0, 0, 7.5], 0x273b42, { metalness: 0.5 });
  airlockDoor.name = "airlock-door";
  box(station, [0.18, 3.4, 0.15], [0, 0, 7.7], 0x7fc6a5, {
    emissive: 0x54c993,
    emissiveIntensity: 2.0,
  });
  for (const side of [-1, 1]) {
    const panel = box(station, [12, 5.5, 0.25], [side * 28, 0, 0], 0x25465f, { metalness: 0.35 });
    panel.rotation.z = side * 0.08;
    for (let index = -2; index <= 2; index += 1) {
      box(station, [0.08, 5.3, 0.32], [side * 28 + index * 2.3, 0, 0], 0x577184, { metalness: 0.45 });
    }
    beamBetween(station, new THREE.Vector3(side * 18, 0, 0), new THREE.Vector3(side * 23, 0, 0), 0.5, 0x74817e);
  }
  return station;
}

function makeScaffold() {
  const scaffold = new THREE.Group();
  scaffold.position.set(-82, 8, -74);
  for (const x of [-12, 0, 12]) {
    for (const z of [-8, 8]) {
      beamBetween(scaffold, new THREE.Vector3(x, -10, z), new THREE.Vector3(x, 18, z), 0.8, 0x536264);
    }
  }
  for (const y of [-10, 0, 10, 18]) {
    for (const z of [-8, 8]) beamBetween(scaffold, new THREE.Vector3(-12, y, z), new THREE.Vector3(12, y, z), 0.55, 0x536264);
    for (const x of [-12, 0, 12]) beamBetween(scaffold, new THREE.Vector3(x, y, -8), new THREE.Vector3(x, y, 8), 0.55, 0x536264);
  }
  return scaffold;
}

function makePlume(parent: THREE.Object3D, scale = 1) {
  const plume = new THREE.Group();
  for (let index = 0; index < 7; index += 1) {
    const puff = new THREE.Mesh(
      new THREE.BoxGeometry((0.22 + index * 0.06) * scale, (0.22 + index * 0.06) * scale, 0.65 * scale),
      new THREE.MeshBasicMaterial({ color: index < 2 ? 0xd9f6ff : 0xaecbd2, transparent: true, opacity: 0.42 - index * 0.045, depthWrite: false }),
    );
    puff.position.set((hash(index, 1, 4) - 0.5) * 0.2 * scale, (hash(index, 5, 2) - 0.5) * 0.2 * scale, -0.55 - index * 0.55 * scale);
    plume.add(puff);
  }
  parent.add(plume);
  return plume;
}

function makeImpactCloud() {
  const group = new THREE.Group();
  for (let index = 0; index < 16; index += 1) {
    const size = 0.25 + hash(index, 2, 7) * 0.55;
    const puff = new THREE.Mesh(
      new THREE.BoxGeometry(size, size, size),
      new THREE.MeshBasicMaterial({ color: index % 3 === 0 ? 0xd6f2f3 : 0xf1f5ed, transparent: true, opacity: 0.75, depthWrite: false }),
    );
    puff.userData.velocity = new THREE.Vector3(
      (hash(index, 3, 1) - 0.5) * 2.4,
      (hash(index, 8, 2) - 0.2) * 2.0,
      (hash(index, 1, 9) - 0.5) * 2.0,
    );
    group.add(puff);
  }
  group.visible = false;
  return group;
}

function makeIceCrystals() {
  const group = new THREE.Group();
  for (let index = 0; index < 26; index += 1) {
    const crystal = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.06, 0.16 + hash(index, 3, 3) * 0.16),
      new THREE.MeshBasicMaterial({ color: index % 4 === 0 ? 0xc06b67 : 0xd6edf0, transparent: true, opacity: 0.9 }),
    );
    crystal.userData.velocity = new THREE.Vector3(
      (hash(index, 2, 1) - 0.5) * 3.2,
      (hash(index, 5, 8) - 0.35) * 3.0,
      (hash(index, 7, 4) - 0.5) * 2.8,
    );
    crystal.rotation.set(hash(index, 1, 2) * 3, hash(index, 2, 3) * 3, hash(index, 3, 4) * 3);
    group.add(crystal);
  }
  group.visible = false;
  return group;
}

export function createSpace(): SpaceWorld {
  const root = new THREE.Group();
  root.name = "orbit";
  const stars = makeStars();
  root.add(stars);
  const earth = makeEarth();
  root.add(earth);
  const atmosphere = new THREE.Mesh(
    earth.geometry,
    new THREE.MeshBasicMaterial({ color: 0x64bfe0, transparent: true, opacity: 0.09, side: THREE.BackSide, depthWrite: false }),
  );
  atmosphere.position.copy(earth.position);
  atmosphere.rotation.copy(earth.rotation);
  atmosphere.scale.setScalar(1.045);
  root.add(atmosphere);
  const sun = new THREE.Mesh(
    voxelSphere(6, (x, y, z) => hash(x, y, z, 4) > 0.5 ? 0xffd27d : 0xffb85e, { voxel: 0.8 }),
    new THREE.MeshBasicMaterial({ vertexColors: true }),
  );
  sun.position.set(155, 30, -260);
  root.add(sun);
  const station = makeStation();
  root.add(station);
  const scaffold = makeScaffold();
  root.add(scaffold);
  const elevator = beamBetween(
    root,
    new THREE.Vector3(-14, -55, -115),
    new THREE.Vector3(-10, 4, -28),
    0.22,
    0x7d8983,
  );
  box(root, [2.0, 1.2, 2.0], [-10, 4, -28], 0x7b8782, { metalness: 0.45 });
  box(root, [5, 2, 4], [30, -2, -48], 0x58696a, { metalness: 0.4 });
  box(root, [3, 1.4, 3], [-35, 4, -40], 0x58696a, { metalness: 0.4 });

  const targetNormal: THREE.Texture[] = [];
  const targetCracked: THREE.Texture[] = [];
  const targets: Figure[] = [];
  const plumes: THREE.Group[] = [];
  const hitIndices = new Set([2, 3, 4, 9, 12]);
  for (let index = 0; index < 21; index += 1) {
    const row = Math.floor(index / 7);
    const column = index % 7;
    const body = createOfficerBody(index);
    const normal = createSuitClothes({ target: index < 7 ? 1 : 0 });
    const cracked = createSuitClothes({ target: index < 7 ? 1 : 0, cracked: true });
    targetNormal.push(normal);
    targetCracked.push(cracked);
    const target = makeFigure({
      body,
      clothes: normal,
      heightM: 1.76 + hash(index, 4, 2) * 0.1,
      position: [(column - 3) * 3.1, 2.5 + row * 2.5, 30 - row * 5.5],
    });
    target.root.userData.basePosition = target.root.position.clone();
    target.root.userData.hit = hitIndices.has(index);
    target.root.userData.index = index;
    const pack = new THREE.Mesh(createBackpack(), voxelMaterial({ roughness: 0.75 }));
    target.anchors.back.add(pack);
    const plume = makePlume(target.root, 0.9);
    plume.visible = false;
    root.add(target.root);
    targets.push(target);
    plumes.push(plume);
  }
  const photographer = makeFigure({
    body: createOfficerBody(2),
    clothes: createSuitClothes(),
    position: [11.5, 2.0, 32],
    rotationY: -Math.PI / 2,
  });
  const cameraProp = box(photographer.root, [0.5, 0.35, 0.3], [0, 1.35, 0.45], 0x273437, { metalness: 0.5 });
  cameraProp.castShadow = false;
  root.add(photographer.root);

  const zhang = makeFigure({
    body: createZhangBody(),
    clothes: createSuitClothes({ zh: true }),
    heightM: 1.84,
    position: [0, 12.2, 95],
    rotationY: Math.PI,
  });
  const zhangPack = new THREE.Mesh(createBackpack(), voxelMaterial({ roughness: 0.72 }));
  zhang.anchors.back.add(zhangPack);
  const pistol = equipPistol(zhang, true);
  pistol.pistol.visible = false;
  const zhangPlume = makePlume(zhang.root, 1.25);
  zhangPlume.visible = false;
  root.add(zhang.root);

  const impactClouds = [2, 3, 4, 9, 12].map((index) => {
    const cloud = makeImpactCloud();
    cloud.position.copy(targets[index].root.position);
    cloud.position.z += 0.8;
    root.add(cloud);
    return cloud;
  });
  const iceCrystals = [2, 3, 4].map((index) => {
    const crystals = makeIceCrystals();
    crystals.position.copy(targets[index].root.position);
    crystals.position.z += 0.8;
    root.add(crystals);
    return crystals;
  });
  const locator = new THREE.Mesh(createLocator(), voxelMaterial({ metalness: 0.45 }));
  locator.position.set(-6, 0.9, 8);
  locator.visible = false;
  root.add(locator);

  root.add(new THREE.AmbientLight(0x5d7791, 0.5));
  const sunLight = new THREE.DirectionalLight(0xffd4a0, 3.2);
  sunLight.position.set(120, 35, -110);
  sunLight.target.position.set(0, 0, 20);
  root.add(sunLight, sunLight.target);
  const earthBounce = new THREE.DirectionalLight(0x4e9bc4, 1.25);
  earthBounce.position.set(0, -60, -80);
  root.add(earthBounce);
  const rim = new THREE.DirectionalLight(0xb7d9e8, 1.4);
  rim.position.set(-60, 20, 80);
  root.add(rim);

  return {
    root, earth, atmosphere, sun, station, zhang, pistol, targets, targetNormal, targetCracked,
    plumes, zhangPlume, stars, locator, scaffold, elevator, impactClouds, iceCrystals,
  };
}

export interface MacroWorld {
  root: THREE.Group;
  rock: THREE.Mesh;
  ring: THREE.Group;
  dust: THREE.Points;
}

export function createMacro(options: { seed?: number; tint?: number; size?: number; ring?: boolean } = {}): MacroWorld {
  const root = new THREE.Group();
  const rock = makeRock(options.size ?? 4.2, options.seed ?? 91, options.tint ?? 0x51483c);
  rock.rotation.set(0.2, -0.4, 0.15);
  root.add(rock);
  const ring = new THREE.Group();
  for (let index = 0; index < 32; index += 1) {
    const angle = (index / 32) * Math.PI * 2;
    const mark = box(ring, [0.08, index % 4 === 0 ? 0.3 : 0.14, 0.05], [Math.cos(angle) * 3.3, Math.sin(angle) * 3.3, 0], 0xb28b4c, {
      emissive: 0x6b4e25,
      emissiveIntensity: 0.4,
    });
    mark.rotation.z = angle - Math.PI / 2;
  }
  ring.visible = options.ring ?? true;
  root.add(ring);
  const ambient = new THREE.HemisphereLight(0x8da3ad, 0x1a1410, 0.55);
  root.add(ambient);
  const key = new THREE.DirectionalLight(0xffc078, 4.0);
  key.position.set(-4, 6, 5);
  root.add(key);
  const rim = new THREE.DirectionalLight(0x5789a3, 3.2);
  rim.position.set(4, -1, -4);
  root.add(rim);
  const dust = addDust(root, 120, [12, 8, 8], 0xc4a574);
  return { root, rock, ring, dust };
}

export function resetPose(figure: Figure, time: number, variant: "zhang" | "officer" | "panic" = "officer") {
  applyPose(figure, suitPerformance(time, variant));
}
