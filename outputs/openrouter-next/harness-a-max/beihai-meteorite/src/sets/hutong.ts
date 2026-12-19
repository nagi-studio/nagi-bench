import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial, voxelSphere } from "@agentbench/voxel-kit";
import {
  boxMesh,
  voxelMat,
  makeBrickTexture,
  makeLabelTexture,
  makePaperWindowTexture,
  mulberry32,
} from "../materials";
import { T } from "../timeline";
import type { LightRig } from "../lighting";

export interface HutongSet {
  group: THREE.Group;
  update(t: number): void;
  lights(l: LightRig, t: number): void;
}

function voxelRoof(widthCells: number, lengthCells: number, riseCells: number, voxelSize: number): THREE.BufferGeometry {
  return buildVoxelGeometry(
    {
      size: [widthCells, riseCells + 2, lengthCells],
      at(x, y, z) {
        const dx = Math.abs(x - (widthCells - 1) / 2);
        const slopeY = riseCells - dx * (riseCells / (widthCells / 2));
        if (y < slopeY || y > slopeY + 1.6) return null;
        if (Math.abs(x - (widthCells - 1) / 2) < 1.2 && y < riseCells) return null;
        return (z % 2 === 0) ? 0x2d3644 : 0x242c38;
      },
    },
    { voxel: voxelSize },
  );
}

function bareTreeGeometry(): THREE.BufferGeometry {
  const cells = new Map<string, number>();
  const put = (x: number, y: number, z: number, c: number): void => {
    cells.set(`${x},${y},${z}`, c);
  };
  const branch = (x: number, y: number, z: number, dx: number, dy: number, dz: number, len: number, thickness: number, depth: number, seed: number): void => {
    const rng = mulberry32(seed);
    for (let i = 0; i < len; i++) {
      const px = Math.round(x + dx * i), py = Math.round(y + dy * i), pz = Math.round(z + dz * i);
      const r = Math.max(0, Math.floor(thickness));
      for (let ox = -r; ox <= r; ox++) {
        for (let oz = -r; oz <= r; oz++) {
          if (ox * ox + oz * oz > r * r + 0.5) continue;
          put(px + ox, py, pz + oz, (i + ox) % 3 === 0 ? 0x2c241e : 0x3b3027);
        }
      }
      if (depth > 0 && i > 3 && i % 4 === 0 && rng() > 0.35) {
        const angle = rng() * Math.PI * 2;
        const ndx = dx * 0.55 + Math.cos(angle) * 0.7;
        const ndz = dz * 0.55 + Math.sin(angle) * 0.7;
        branch(px, py, pz, ndx, 0.75 + rng() * 0.4, ndz, Math.max(3, len * 0.48), Math.max(0, thickness - 1), depth - 1, Math.floor(rng() * 100000));
      }
    }
  };
  branch(0, 0, 0, 0.08, 1, -0.05, 20, 1, 3, 17);
  const xs: number[] = [], ys: number[] = [], zs: number[] = [];
  for (const key of cells.keys()) {
    const [x, y, z] = key.split(",").map(Number);
    xs.push(x!); ys.push(y!); zs.push(z!);
  }
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const minZ = Math.min(...zs), maxZ = Math.max(...zs);
  return buildVoxelGeometry(
    {
      size: [maxX - minX + 1, maxY - minY + 1, maxZ - minZ + 1],
      at(x, y, z) {
        const c = cells.get(`${x + minX},${y + minY},${z + minZ}`);
        return c ?? null;
      },
    },
    { voxel: 0.16 },
  );
}

function makeDoorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#6e1d18";
  ctx.fillRect(0, 0, 128, 256);
  for (let x = 0; x < 128; x += 16) {
    ctx.fillStyle = "rgba(0,0,0,0.14)";
    ctx.fillRect(x, 0, 2, 256);
    ctx.fillStyle = "rgba(255,120,80,0.06)";
    ctx.fillRect(x + 4, 0, 3, 256);
  }
  ctx.fillStyle = "#c9a24e";
  for (let y = 26; y <= 210; y += 36) {
    for (let x = 20; x <= 108; x += 22) {
      ctx.fillRect(x - 4, y - 4, 8, 8);
      ctx.fillStyle = "#f0cf7a";
      ctx.fillRect(x - 3, y - 3, 3, 3);
      ctx.fillStyle = "#c9a24e";
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createHutongSet(): HutongSet {
  const group = new THREE.Group();

  const floorMat = new THREE.MeshStandardMaterial({
    map: makeBrickTexture(),
    roughness: 0.85,
    color: 0x8d98aa,
  });
  const floor = boxMesh(9.2, 0.3, 56, floorMat, 0, -0.15, -26, false);
  floor.receiveShadow = true;
  group.add(floor);

  // side grey brick walls and roofs
  const brickMat = new THREE.MeshStandardMaterial({ map: makeBrickTexture(), roughness: 0.95 });
  const darkWood = voxelMat(0x2a1a12, { roughness: 0.8 });
  for (const side of [-1, 1]) {
    const wall = boxMesh(0.7, 3.4, 54, brickMat, side * 4.65, 1.7, -25);
    group.add(wall);
    const roof = new THREE.Mesh(voxelRoof(10, 110, 4, 0.42), voxelMaterial());
    roof.position.set(side * 4.85, 3.35, -25);
    roof.castShadow = true;
    group.add(roof);
    // occasional wooden side door & grey stone threshold
    group.add(boxMesh(1.7, 2.4, 0.12, darkWood, side * 4.28, 1.2, -12 + side * 6));
    group.add(boxMesh(1.9, 0.18, 0.5, voxelMat(0x6b7078), side * 4.2, 0.09, -12 + side * 6));
  }

  // courtyard gatehouse at z=0
  group.add(boxMesh(3.3, 3.6, 1.1, brickMat, -2.95, 1.8, 0));
  group.add(boxMesh(3.3, 3.6, 1.1, brickMat, 2.95, 1.8, 0));
  group.add(boxMesh(2.7, 0.65, 1.1, brickMat, 0, 3.2, 0));
  const gateRoof = new THREE.Mesh(voxelRoof(22, 8, 5, 0.44), voxelMaterial());
  gateRoof.position.set(0, 3.55, 0);
  gateRoof.castShadow = true;
  group.add(gateRoof);

  // wooden door frame & plaque
  group.add(boxMesh(0.22, 2.95, 0.34, darkWood, -1.32, 1.47, -0.05));
  group.add(boxMesh(0.22, 2.95, 0.34, darkWood, 1.32, 1.47, -0.05));
  group.add(boxMesh(2.86, 0.26, 0.36, darkWood, 0, 2.92, -0.05));
  group.add(boxMesh(3.2, 0.18, 0.85, voxelMat(0x5f646d), 0, 0.09, -0.35)); // stone threshold

  const plaqueMat = new THREE.MeshStandardMaterial({
    map: makeLabelTexture("集石斋", "#1c130e", "#dcb962", 256, 72, "#8a6b34"),
    roughness: 0.55,
  });
  const plaque = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.44, 0.08), [darkWood, darkWood, darkWood, darkWood, plaqueMat, darkWood]);
  plaque.position.set(0, 3.24, -0.62);
  group.add(plaque);

  // red lacquer doors with painted brass studs & physical knockers
  const doorTex = makeDoorTexture();
  const doorFace = new THREE.MeshStandardMaterial({ map: doorTex, roughness: 0.5, metalness: 0.12 });
  const doorBack = voxelMat(0x4e1712, { roughness: 0.75 });
  const doorMats = [doorBack, doorBack, doorBack, doorBack, doorBack, doorFace]; // -Z face gets front texture (index 5? check below)
  // BoxGeometry material order: +x, -x, +y, -y, +z, -z. Doors face -Z toward alley -> index 5 is -Z.
  doorMats[4] = doorBack;
  doorMats[5] = doorFace;

  const doorLeftPivot = new THREE.Group();
  doorLeftPivot.position.set(-1.2, 0.15, 0);
  const dl = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.75, 0.11), doorMats);
  dl.position.set(0.6, 1.375, 0);
  dl.castShadow = true;
  doorLeftPivot.add(dl);
  const knockerL = boxMesh(0.06, 0.24, 0.05, voxelMat(0xd6ae4c, { metalness: 0.85, roughness: 0.3 }), 0.98, 1.35, -0.08);
  doorLeftPivot.add(knockerL);
  group.add(doorLeftPivot);

  const doorRightPivot = new THREE.Group();
  doorRightPivot.position.set(1.2, 0.15, 0);
  const dr = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.75, 0.11), doorMats);
  dr.position.set(-0.6, 1.375, 0);
  dr.castShadow = true;
  doorRightPivot.add(dr);
  const knockerR = boxMesh(0.06, 0.24, 0.05, voxelMat(0xd6ae4c, { metalness: 0.85, roughness: 0.3 }), -0.98, 1.35, -0.08);
  doorRightPivot.add(knockerR);
  group.add(doorRightPivot);

  // interior warm courtyard backdrop visible when doors open
  const innerWall = boxMesh(10, 3.8, 0.4, brickMat, 0, 1.9, 10.5);
  group.add(innerWall);
  const winMat = new THREE.MeshStandardMaterial({
    map: makePaperWindowTexture(),
    emissive: 0xff9d3c,
    emissiveIntensity: 0.85,
    emissiveMap: makePaperWindowTexture(),
  });
  group.add(boxMesh(3.4, 1.7, 0.1, winMat, 0, 1.75, 10.2, false));
  group.add(boxMesh(10, 0.25, 12, voxelMat(0x3d3b38), 0, -0.05, 5.5, false));

  // red lanterns
  const lanternRed = new THREE.MeshStandardMaterial({
    color: 0xd8281e,
    emissive: 0xff3f18,
    emissiveIntensity: 0.85,
    roughness: 0.7,
  });
  const goldCap = voxelMat(0xc39a3d, { metalness: 0.6, roughness: 0.4 });
  const tasselMat = voxelMat(0xd13026);
  const lanterns: THREE.Group[] = [];
  const lanternPositions: Array<[number, number, number]> = [
    [-1.95, 2.95, -0.95],
    [1.95, 2.95, -0.95],
    [-4.1, 2.8, -8.5],
    [4.1, 2.8, -18.5],
  ];
  for (const [lx, ly, lz] of lanternPositions) {
    const lg = new THREE.Group();
    lg.position.set(lx, ly, lz);
    lg.add(boxMesh(0.08, 0.35, 0.08, darkWood, 0, 0.2, 0, false));
    const body = new THREE.Mesh(
      voxelSphere(4, 0xd8281e, { voxel: 0.042 }),
      lanternRed,
    );
    body.scale.set(1, 0.86, 1);
    body.position.y = -0.22;
    lg.add(body);
    lg.add(boxMesh(0.34, 0.08, 0.34, goldCap, 0, -0.06, 0));
    lg.add(boxMesh(0.32, 0.08, 0.32, goldCap, 0, -0.4, 0));
    lg.add(boxMesh(0.06, 0.38, 0.06, tasselMat, 0, -0.62, 0, false));
    group.add(lg);
    lanterns.push(lg);
  }

  // bare tree silhouette & courtyard wall ends
  const tree = new THREE.Mesh(bareTreeGeometry(), voxelMaterial());
  tree.position.set(-4.05, 0, -3.2);
  tree.castShadow = true;
  group.add(tree);

  // drifting frost/dust motes (deterministic)
  const moteCount = 70;
  const moteGeo = new THREE.BoxGeometry(0.025, 0.025, 0.025);
  const moteMat = new THREE.MeshBasicMaterial({ color: 0xbfd0ea, transparent: true, opacity: 0.5 });
  const motes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
  group.add(motes);
  const dummy = new THREE.Object3D();
  const seeds = Array.from({ length: moteCount }, (_, i) => ({
    x: ((i * 73) % 80) / 10 - 4,
    y: ((i * 41) % 40) / 10,
    z: -((i * 29) % 240) / 10,
    s: 0.5 + ((i * 17) % 10) * 0.08,
  }));

  function update(t: number): void {
    for (let i = 0; i < lanterns.length; i++) {
      lanterns[i]!.rotation.z = Math.sin(t * 1.3 + i * 1.7) * 0.045;
      lanterns[i]!.rotation.x = Math.cos(t * 1.05 + i) * 0.03;
    }
    // door knocks & opening: knocks at T.knocks (11.7, 12.12); latch 14.3; swing 14.4-16.4
    const knockShake = Math.exp(-Math.max(0, t - T.knocks[0]!) * 14) * (t >= T.knocks[0]! ? Math.sin((t - T.knocks[0]!) * 60) * 0.012 : 0)
      + (t >= T.knocks[1]! ? Math.exp(-(t - T.knocks[1]!) * 14) * Math.sin((t - T.knocks[1]!) * 60) * 0.012 : 0);
    const openU = THREE.MathUtils.clamp((t - 14.35) / 2.1, 0, 1);
    const open = openU * openU * (3 - 2 * openU) * 1.42;
    doorLeftPivot.rotation.y = -open + knockShake;
    doorRightPivot.rotation.y = open - knockShake;

    for (let i = 0; i < moteCount; i++) {
      const s = seeds[i]!;
      const y = ((s.y - t * 0.16 * s.s) % 4 + 4) % 4;
      const x = s.x + Math.sin(t * 0.5 + i) * 0.25;
      dummy.position.set(x, y, s.z);
      dummy.scale.setScalar(s.s);
      dummy.updateMatrix();
      motes.setMatrixAt(i, dummy.matrix);
    }
    motes.instanceMatrix.needsUpdate = true;
  }

  function applyLights(l: LightRig, t: number): void {
    l.reset();
    l.setShadowBox(11);
    l.hemi.color.setHex(0x5e78ab);
    l.hemi.groundColor.setHex(0x1b1d26);
    l.hemi.intensity = 0.65;
    l.dirA.color.setHex(0x9dbbff);
    l.dirA.intensity = 1.5;
    l.dirAAt([-8, 13, -14], [0, 1, -2]);
    l.dirB.color.setHex(0x48628f);
    l.dirB.intensity = 0.35;
    l.dirB.position.set(6, 5, -12);

    l.ptA.color.setHex(0xff7a2a);
    l.ptA.intensity = 16;
    l.ptA.distance = 10;
    l.ptA.position.set(-1.95, 2.65, -1.1);
    l.ptB.color.setHex(0xff7a2a);
    l.ptB.intensity = 16;
    l.ptB.distance = 10;
    l.ptB.position.set(1.95, 2.65, -1.1);

    const openU = THREE.MathUtils.clamp((t - 14.35) / 2.1, 0, 1);
    l.ptC.color.setHex(0xffae54);
    l.ptC.intensity = 4 + openU * 38;
    l.ptC.distance = 15;
    l.ptC.position.set(0, 1.8, 1.4);
  }

  update(0);
  return { group, update, lights: applyLights };
}
