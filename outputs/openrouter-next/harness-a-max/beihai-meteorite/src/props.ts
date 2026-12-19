import * as THREE from "three";
import { buildVoxelGeometry, voxelModel, voxelMaterial, voxelSphere } from "@agentbench/voxel-kit";
import {
  boxMesh,
  meteorRockGeometry,
  voxelDiscGeometry,
  voxelRingGeometry,
  marsCraterGeometry,
  makePhoneScreenTexture,
  makeLabelTexture,
  voxelMat,
  mulberry32,
} from "./materials";

export interface PistolRig {
  root: THREE.Group;
  slide: THREE.Group;
  mag: THREE.Mesh;
  muzzle: THREE.Object3D;
  flash: THREE.Group;
  lightGlow: THREE.Mesh;
  scopeOnGun: THREE.Group;
  cell: number;
}

function scaleGroup(g: THREE.Object3D, s: number): THREE.Group {
  g.scale.setScalar(s);
  return g as THREE.Group;
}

export function buildScopeGeometry(cell: number): THREE.Group {
  const g = new THREE.Group();
  const geo = buildVoxelGeometry(
    {
      size: [9, 9, 20],
      at(x, y, z) {
        const dx = x - 4, dy = y - 4;
        const r = Math.sqrt(dx * dx + dy * dy);
        const maxR = z < 4 ? 3.1 : z > 14 ? 3.9 : 2.5;
        if (r > maxR) return null;
        if (z === 0 && r < 2) return 0x0c1218;
        if (z === 19 && r < 2.8) return 0x183a4a;
        if (r > maxR - 1) return 0x3a4350;
        return 0x49535f;
      },
    },
    { voxel: 1 },
  );
  const body = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.46, metalness: 0.38 }));
  body.castShadow = true;
  g.add(body);
  // adjustment turret & magnetic clamp foot
  const turretMat = voxelMat(0x4a5564, { roughness: 0.45, metalness: 0.4 });
  g.add(boxMesh(3, 2, 3, turretMat, 0, 3.4, -1));
  g.add(boxMesh(4.4, 1.4, 6, voxelMat(0x555f6e, { metalness: 0.8, roughness: 0.35 }), 0, -3.4, 0));
  // lens glints
  const glintMat = new THREE.MeshBasicMaterial({ color: 0x6fd4e8 });
  g.add(boxMesh(1.2, 1.2, 0.2, glintMat, -0.8, 0.8, 10.05, false));
  g.scale.setScalar(cell);
  return g;
}

export function makeMuzzleFlash(): THREE.Group {
  const g = new THREE.Group();
  const core = new THREE.MeshBasicMaterial({ color: 0xfff6d4, toneMapped: false });
  const outer = new THREE.MeshBasicMaterial({ color: 0xff9226, toneMapped: false });
  g.add(boxMesh(2.3, 2.3, 4.4, core, 0, 0, 1.9, false));
  g.add(boxMesh(0.95, 8.4, 0.95, outer, 0, 0, 0.9, false));
  g.add(boxMesh(8.4, 0.95, 0.95, outer, 0, 0, 0.9, false));
  const d1 = boxMesh(0.8, 6.8, 0.8, outer, 0, 0, 0.8, false);
  d1.rotation.z = Math.PI / 4;
  const d2 = boxMesh(0.8, 6.8, 0.8, outer, 0, 0, 0.8, false);
  d2.rotation.z = -Math.PI / 4;
  g.add(d1, d2);
  g.add(boxMesh(1.35, 1.35, 10.6, core, 0, 0, 4.7, false));
  return g;
}

/** Build pistol in grid cells with anchor min: barrel along +Z (muzzle z=15), grip along -Y (rows 0..7). */
export function makePistol(cell: number, withFlash = true): PistolRig {
  const root = new THREE.Group();
  const palette = { h: 0x6e7a88, f: 0x3d4652, g: 0x3d2c20, G: 0x4e3829, t: 0x1e242c, s: 0x303945, b: 0x171c22 };

  const frameRows = [
    "..fffff........",
    ".ffffgffffffff.",
    "..ggggftff..f..",
    "..ggGgftff.....",
    "..gGgggt.......",
    "..ggggg........",
    "..gGGgg........",
  ];
  const frameGeo = voxelModel({
    palette,
    axis: "x",
    anchor: "min",
    voxel: 1,
    layers: [frameRows, frameRows, frameRows],
  });
  const frameMat = voxelMaterial({ roughness: 0.5, metalness: 0.3 });
  const frameMesh = new THREE.Mesh(frameGeo, frameMat);
  frameMesh.castShadow = true;
  root.add(frameMesh);

  const slideRows = [
    ".s............s",
    "hhhhhhhhhhhhhhh",
    "ffffffffffffb..",
  ];
  const slide = new THREE.Group();
  const slideGeo = voxelModel({
    palette,
    axis: "x",
    anchor: "min",
    voxel: 1,
    layers: [slideRows, slideRows, slideRows],
  });
  const slideMesh = new THREE.Mesh(slideGeo, voxelMaterial({ roughness: 0.44, metalness: 0.36 }));
  slideMesh.castShadow = true;
  slide.add(slideMesh);
  slide.position.set(0, 7, 0);
  root.add(slide);

  // steel barrel visible when slide recoils
  const barrel = boxMesh(1.6, 1.5, 4.5, voxelMat(0x9aa6b4, { metalness: 0.8, roughness: 0.25 }), 1.5, 7.7, 12.5);
  root.add(barrel);

  const mag = boxMesh(1.7, 4.4, 2.4, voxelMat(0x262b32, { metalness: 0.5, roughness: 0.5 }), 1.5, 2.3, 3.7);
  root.add(mag);

  const muzzle = new THREE.Object3D();
  muzzle.position.set(1.5, 8.5, 15.2);
  slide.add(muzzle);

  let flash = new THREE.Group();
  if (withFlash) {
    flash = makeMuzzleFlash();
    flash.scale.setScalar(1.2);
    flash.visible = false;
    muzzle.add(flash);
  }

  const lightGlow = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 4.2, 4.2),
    new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.85, toneMapped: false }),
  );
  lightGlow.position.copy(muzzle.position);
  lightGlow.visible = false;
  slide.add(lightGlow);

  const scopeOnGun = buildScopeGeometry(0.42);
  scopeOnGun.position.set(1.5, 11.72, 6.2);
  scopeOnGun.visible = false;
  root.add(scopeOnGun);

  root.scale.setScalar(cell);
  return { root, slide, mag, muzzle, flash, lightGlow, scopeOnGun, cell };
}

export function makeMagazine(cell: number): THREE.Group {
  const g = new THREE.Group();
  const body = boxMesh(1.7, 5.2, 2.5, voxelMat(0x2b313a, { metalness: 0.5, roughness: 0.45 }), 0, 0, 0);
  const tip = boxMesh(1.3, 0.7, 1.6, voxelMat(0xb8783a, { metalness: 0.35, roughness: 0.5 }), 0, 2.9, 0.2);
  g.add(body, tip);
  g.scale.setScalar(cell);
  return g;
}

export function makeScope(cell: number): THREE.Group {
  return buildScopeGeometry(cell);
}

export function makeTeacup(cell: number): { root: THREE.Group; liquid: THREE.Mesh } {
  const root = new THREE.Group();
  const cupGeo = buildVoxelGeometry(
    {
      size: [8, 7, 8],
      at(x, y, z) {
        const dx = x - 3.5, dz = z - 3.5;
        const r2 = dx * dx + dz * dz;
        if (y === 0 && r2 < 6) return 0x8a5a3b;
        if (y >= 1 && r2 <= 12.2 && r2 >= 4.2) return (x + z + y) % 3 === 0 ? 0xa06d48 : 0x92603f;
        if (y === 6 && r2 <= 12.2) return 0xb5835c;
        return null;
      },
    },
    { voxel: 1, anchor: "min" },
  );
  const cup = new THREE.Mesh(cupGeo, voxelMaterial({ roughness: 0.35, metalness: 0.05 }));
  cup.castShadow = true;
  root.add(cup);
  root.add(boxMesh(1.2, 3, 1.2, voxelMat(0x92603f), -4.4, 3.5, 3.5));
  root.add(boxMesh(1.8, 1, 1.2, voxelMat(0x92603f), -3.9, 4.6, 3.5));
  root.add(boxMesh(1.8, 1, 1.2, voxelMat(0x92603f), -3.9, 2.3, 3.5));

  const liquid = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 0.6, 4.6),
    new THREE.MeshStandardMaterial({ color: 0xb56a1e, roughness: 0.15, metalness: 0.05, emissive: 0x3a1c04, emissiveIntensity: 0.3 }),
  );
  liquid.position.set(4, 4.7, 4);
  root.add(liquid);
  root.scale.setScalar(cell);
  return { root, liquid };
}

export function makeTeapot(cell: number): { root: THREE.Group; spoutTip: THREE.Object3D } {
  const root = new THREE.Group();
  const clay = voxelMaterial({ roughness: 0.55, metalness: 0.08 });
  const bodyGeo = voxelSphere(5, (x, y, z) => {
    const dx = x - 5, dy = y - 5, dz = z - 5;
    return dx * dx + dy * dy * 1.5 + dz * dz > 27 ? 0 : (y % 2 === 0 ? 0x6b3f2a : 0x5b3423);
  }, { voxel: 1 });
  void bodyGeo;
  // solid voxelSphere variant (null for empty cells, palette for solid)
  const solidGeo = voxelSphere(5, (x, y, z, d) => {
    if (d > 0.96) return (y % 3 === 0) ? 0x6e422c : 0x5a3422;
    return 0x5a3422;
  }, { voxel: 1 });
  const body = new THREE.Mesh(solidGeo, clay);
  body.castShadow = true;
  body.scale.set(1, 0.85, 1);
  root.add(body);
  // lid
  const lid = new THREE.Mesh(voxelDiscGeometry(3, 1, 0x6e422c, 1), clay);
  lid.position.set(0, 4.4, 0);
  root.add(lid);
  root.add(boxMesh(1.8, 1.4, 1.8, voxelMat(0x4a291b), 0, 5.4, 0));
  // spout toward +Z
  const spoutMat = voxelMat(0x633a26, { roughness: 0.55 });
  root.add(boxMesh(2.2, 2.2, 3.5, spoutMat, 0, 0.5, 5.5));
  root.add(boxMesh(1.8, 1.8, 3.2, spoutMat, 0, 1.8, 7.4));
  root.add(boxMesh(1.5, 1.5, 2.2, spoutMat, 0, 3.0, 8.8));
  // handle toward -Z
  const hMat = voxelMat(0x4a291b, { roughness: 0.6 });
  root.add(boxMesh(1.4, 6.5, 1.4, hMat, 0, 0.6, -6.4));
  root.add(boxMesh(1.4, 1.4, 2.4, hMat, 0, 3.4, -5.6));
  root.add(boxMesh(1.4, 1.4, 2.4, hMat, 0, -2.2, -5.6));

  const spoutTip = new THREE.Object3D();
  spoutTip.position.set(0, 3.2, 10.0);
  root.add(spoutTip);
  root.scale.setScalar(cell);
  return { root, spoutTip };
}

export function makePhone(cell: number): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = voxelMat(0x14181e, { roughness: 0.3, metalness: 0.5 });
  const phoneTex = makePhoneScreenTexture();
  const screenMat = new THREE.MeshStandardMaterial({
    map: phoneTex,
    roughness: 0.85,
    metalness: 0,
    emissive: 0xffffff,
    emissiveMap: phoneTex,
    emissiveIntensity: 0.92,
  });
  const mats = [bodyMat, bodyMat, screenMat, bodyMat, bodyMat, bodyMat];
  const phone = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.5, 6.4), mats);
  phone.castShadow = true;
  phone.position.set(0, 0, 1.2);
  g.add(phone);
  g.scale.setScalar(cell);
  return g;
}

export function makeCap(cell: number): THREE.Group {
  const g = new THREE.Group();
  const navy = voxelMat(0x22344a, { roughness: 0.85 });
  g.add(boxMesh(9, 2.4, 8.6, navy, 0, 2.2, 0));
  g.add(boxMesh(8.4, 1.2, 7.8, voxelMat(0x2a3f59), 0, 3.8, 0));
  g.add(boxMesh(8.6, 0.6, 8.8, voxelMat(0x8f2424), 0, 1.2, 0.1));
  g.add(boxMesh(8.8, 0.9, 4.2, voxelMat(0x11161d, { roughness: 0.3 }), 0, 0.7, 5.4));
  g.add(boxMesh(1.4, 1.4, 0.4, voxelMat(0xd8b24a), 0, 2.2, 4.4));
  g.scale.setScalar(cell);
  return g;
}

export function makePliers(cell: number): { root: THREE.Group; jaws: THREE.Group } {
  const root = new THREE.Group();
  const steel = voxelMat(0x8e99a6, { metalness: 0.8, roughness: 0.3 });
  const grip = voxelMat(0x8e2b24, { roughness: 0.7 });
  const handleL = boxMesh(0.9, 6, 1, grip, -1.3, -2.2, 0);
  handleL.rotation.z = -0.2;
  const handleR = boxMesh(0.9, 6, 1, grip, 1.3, -2.2, 0);
  handleR.rotation.z = 0.2;
  root.add(handleL, handleR);
  const jaws = new THREE.Group();
  jaws.position.set(0, 0.8, 0);
  jaws.add(boxMesh(0.9, 4.2, 1.1, steel, -0.55, 1.8, 0));
  jaws.add(boxMesh(0.9, 4.2, 1.1, steel, 0.55, 1.8, 0));
  jaws.add(boxMesh(1.6, 1.4, 1.3, steel, 0, 0, 0));
  root.add(jaws);
  root.scale.setScalar(cell);
  return { root, jaws };
}

export function makeKnife(cell: number): THREE.Group {
  const g = new THREE.Group();
  g.add(boxMesh(1.5, 1.6, 4.5, voxelMat(0x3c2618), 0, 0, -1));
  g.add(boxMesh(1.2, 2.2, 7.5, voxelMat(0xd4dce4, { metalness: 0.85, roughness: 0.2 }), 0, -0.3, 4.8));
  g.scale.setScalar(cell);
  return g;
}

export function makeGlueTube(cell: number): THREE.Group {
  const g = new THREE.Group();
  const labelTex = makeLabelTexture("舱体修补胶", "#e8e4da", "#b52b25", 128, 48);
  const bodyMat = new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.5 });
  g.add(boxMesh(3.2, 8, 2.6, bodyMat, 0, 0, 0));
  g.add(boxMesh(1.2, 2.5, 1.2, voxelMat(0xd84a3a), 0, 5, 0));
  g.scale.setScalar(cell);
  return g;
}

export function makeGloveProp(cell: number): THREE.Group {
  const g = new THREE.Group();
  const white = voxelMat(0xe8ebee, { roughness: 0.8 });
  g.add(boxMesh(4.4, 4.8, 3.2, white, 0, 0.6, 0));
  g.add(boxMesh(1.6, 2.8, 2.2, white, 2.7, 0.4, 0.4));
  g.add(boxMesh(4.8, 2.0, 3.6, voxelMat(0x9aa5b4, { metalness: 0.6, roughness: 0.35 }), 0, -2.4, 0));
  g.scale.setScalar(cell);
  return g;
}

export function makeLocator(cell: number): { root: THREE.Group; led: THREE.Mesh } {
  const root = new THREE.Group();
  root.add(boxMesh(6, 3.2, 8, voxelMat(0x59636f, { metalness: 0.4, roughness: 0.5 }), 0, 0, 0));
  root.add(boxMesh(4, 1.2, 2, voxelMat(0x2a3138), 0, 1.8, -1.5));
  const led = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.8, 1.2),
    new THREE.MeshBasicMaterial({ color: 0x38ff7a, toneMapped: false }),
  );
  led.position.set(1.8, 1.85, 2.4);
  root.add(led);
  root.scale.setScalar(cell);
  return { root, led };
}

export function makeIronMeteorite(radiusMeters: number, seed: number, patterned: boolean): THREE.Mesh {
  const radiusCells = patterned ? 10 : 5;
  const voxelSize = (radiusMeters * 2) / (radiusCells * 2);
  const geo = meteorRockGeometry(radiusCells, voxelSize, seed, patterned ? [0x3f4650] : [0x585f69, 0x6c7480, 0x474d56], false, patterned);
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: patterned ? 0.36 : 0.44,
    metalness: patterned ? 0.48 : 0.4,
  });
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function makeMarsMeteorite(radiusMeters: number): THREE.Mesh {
  const geo = marsCraterGeometry(6, (radiusMeters * 2) / 13);
  const m = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.78, metalness: 0.18 }));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function makeBeefSlab(): THREE.Group {
  const g = new THREE.Group();
  const geo = buildVoxelGeometry(
    {
      size: [18, 10, 12],
      at(x, y, z) {
        const nx = (x - 9) / 9, ny = (y - 5) / 5, nz = (z - 6) / 6;
        if (nx * nx * 0.85 + ny * ny * 0.7 + nz * nz > 1.05) return null;
        const marb = (x * 7 + z * 13 + y * 5) % 17;
        if (marb === 0 || marb === 1) return 0xe6bdb0;
        if (marb === 2) return 0xc9535c;
        return y > 7 ? 0xb52834 : 0x8c1c26;
      },
    },
    { voxel: 0.018 },
  );
  const m = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.38, metalness: 0.05 }));
  m.castShadow = true;
  m.receiveShadow = true;
  g.add(m);
  return g;
}

export function makeGravelPile(radius = 0.045): THREE.Mesh {
  const pebbles: Array<{ x: number; y: number; z: number; s: number; c: number }> = [];
  const rng = mulberry32(8821);
  const colors = [0x424850, 0x58606a, 0x31363d, 0x6d747e, 0x4b4741];
  for (let i = 0; i < 42; i++) {
    const a = rng() * Math.PI * 2;
    const r = Math.sqrt(rng()) * radius * 0.82;
    pebbles.push({
      x: Math.cos(a) * r,
      y: (1 - r / radius) * radius * 0.42 + rng() * 0.006,
      z: Math.sin(a) * r,
      s: 0.007 + rng() * 0.009,
      c: colors[Math.floor(rng() * colors.length)]!,
    });
  }
  const span = radius * 2.6;
  const cell = radius / 11;
  const n = Math.ceil(span / cell) + 2;
  const half = n / 2;
  const geo = buildVoxelGeometry(
    {
      size: [n, Math.ceil(n / 2), n],
      at(x, y, z) {
        const px = (x + 0.5 - half) * cell;
        const pz = (z + 0.5 - half) * cell;
        const py = (y + 0.5) * cell;
        for (const p of pebbles) {
          const s2 = p.s * 0.55;
          if (Math.abs(px - p.x) < s2 && Math.abs(pz - p.z) < s2 && py > p.y - s2 * 0.4 && py < p.y + s2 * 1.2) {
            return p.c;
          }
        }
        return null;
      },
    },
    { voxel: cell },
  );
  const mesh = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.92, metalness: 0.12 }));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function makeVoxelMugOrStand(color = 0x231714): THREE.Mesh {
  return boxMesh(0.09, 0.012, 0.09, voxelMat(color), 0, 0, 0);
}

export function ringMesh(outerR: number, innerR: number, h: number, color: number, cellScale = 1): THREE.Mesh {
  const ratio = outerR / Math.max(1, innerR);
  void ratio;
  const geo = voxelRingGeometry(Math.round(outerR / cellScale), Math.round(innerR / cellScale), Math.max(1, Math.round(h / cellScale)), color, cellScale);
  return new THREE.Mesh(geo, voxelMaterial());
}

export { voxelRingGeometry, voxelDiscGeometry, scaleGroup };
