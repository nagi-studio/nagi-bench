import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial, voxelSphere } from "@agentbench/voxel-kit";

export function box(
  w: number, h: number, d: number,
  mat: THREE.Material | THREE.Material[],
  x = 0, y = 0, z = 0,
  cast = false, receive = true,
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}

export function glowMat(hex: number, intensity = 1.5): THREE.MeshBasicMaterial {
  const c = new THREE.Color(hex).multiplyScalar(intensity);
  return new THREE.MeshBasicMaterial({ color: c });
}

/** Soft radial glow sprite (2D halo for sun, beacons and atmospheric scatter). */
export function makeGlowSprite(hex: number, size: number, opacity = 0.6, falloff = 2.2): THREE.Sprite {
  const s = 128;
  const c = document.createElement("canvas");
  c.width = s; c.height = s;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(s, s);
  const col = new THREE.Color(hex); // linear values stored, converted below via CSS-like raw
  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const dx = (x + 0.5) / s - 0.5;
      const dy = (y + 0.5) / s - 0.5;
      const d = Math.sqrt(dx * dx + dy * dy) * 2;
      const a = d >= 1 ? 0 : Math.pow(1 - d, falloff) * opacity;
      const i = (y * s + x) * 4;
      img.data[i] = Math.min(255, Math.round(col.r * 255));
      img.data[i + 1] = Math.min(255, Math.round(col.g * 255));
      img.data[i + 2] = Math.min(255, Math.round(col.b * 255));
      img.data[i + 3] = Math.min(255, a * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(size, size, 1);
  return sp;
}

/** Voxel torus ring in XY plane (axis along Z). */
export function voxelRing(
  outerRadius: number,
  tubeRadius: number,
  depth: number,
  gridN: number,
  colorFn: (u: number, y: number, z: number, angle: number) => number,
): THREE.BufferGeometry {
  const depthCells = Math.max(4, Math.round((depth / (outerRadius * 2)) * gridN * 2));
  const R = gridN / 2 - tubeRadius / (outerRadius * 2 / gridN) * 1.5;
  const tube = (tubeRadius / (outerRadius * 2)) * gridN * 1.6;
  return buildVoxelGeometry(
    {
      size: [gridN, gridN, depthCells],
      at(x, y, z) {
        const dx = x + 0.5 - gridN / 2;
        const dy = y + 0.5 - gridN / 2;
        const dz = z + 0.5 - depthCells / 2;
        const r = Math.sqrt(dx * dx + dy * dy);
        const dist = Math.sqrt((r - R) * (r - R) + dz * dz * 0.9);
        if (dist > tube) return null;
        const angle = Math.atan2(dy, dx);
        return colorFn((x + z * 0.5) / gridN, dy, dz, angle);
      },
    },
    { voxel: (outerRadius * 2) / gridN, anchor: "center" },
  );
}

export interface EarthRig {
  group: THREE.Group;
  body: THREE.Mesh;
  clouds: THREE.Mesh;
  halo: THREE.Sprite;
  radius: number;
}

export function buildEarth(radius = 340): EarthRig {
  const R = 54;
  const scale = radius / R;
  const bodyGeo = voxelSphere(R, (x, y, z) => {
    const span = R * 2;
    const nx = (x + 0.5 - span / 2) / R;
    const ny = (y + 0.5 - span / 2) / R;
    const nz = (z + 0.5 - span / 2) / R;
    // latitude ice caps
    if (Math.abs(ny) > 0.87) return 0xe9f1f6;
    // continent field: layered trig noise (stable, art-directed)
    const c =
      0.55 * Math.sin(nx * 3.4 + ny * 2.1) * Math.cos(nz * 3.1 - ny * 1.4) +
      0.32 * Math.sin(nx * 6.7 - nz * 5.3 + ny * 4.2) +
      0.2 * Math.cos(nz * 11.1 + nx * 9.3);
    // ocean trench/continental shelf shading
    if (c > 0.24) {
      if (c > 0.58) return 0xb8ab78; // dry plateau
      if (c > 0.42) return 0x47764b; // grassland
      return 0x2f5e42; // forest
    }
    if (c > 0.12) return 0x246ba8; // continental shelf
    return ny < -0.2 ? 0x17457e : 0x1b5294; // open ocean blue
  }, { voxel: scale });

  const body = new THREE.Mesh(bodyGeo, voxelMaterial({ roughness: 0.92, metalness: 0.02, emissive: 0x0b2c5c, emissiveIntensity: 0.5 }));

  // Voxel cloud shell (hollow spherical band with broken cloud bands)
  const S = 122;
  const half = S / 2;
  const cloudGeo = buildVoxelGeometry(
    {
      size: [S, S, S],
      at(x, y, z) {
        const nx = (x + 0.5 - half) / R;
        const ny = (y + 0.5 - half) / R;
        const nz = (z + 0.5 - half) / R;
        const d = Math.sqrt(nx * nx + ny * ny + nz * nz);
        if (d < R * 1.015 || d > R * 1.09) return null;
        const w =
          Math.sin(nx * 5.2 + ny * 7.5 + nz * 3.1) * Math.cos(nz * 6.3 - nx * 4.4) +
          0.55 * Math.sin(ny * 14.0 + nx * 3.7) +
          0.35 * Math.cos(nx * 17.3 + nz * 12.1);
        if (w < 0.62) return null;
        return 0xf3f6fa;
      },
    },
    { voxel: scale, anchor: "center" },
  );
  const clouds = new THREE.Mesh(
    cloudGeo,
    voxelMaterial({ transparent: true, opacity: 0.92, roughness: 1, depthWrite: false, emissive: 0x46566a, emissiveIntensity: 0.4 }),
  );

  const halo = makeGlowSprite(0x4c9aff, radius * 2.9, 0.42, 3.2);

  const group = new THREE.Group();
  group.add(halo);
  group.add(body);
  group.add(clouds);
  return { group, body, clouds, halo, radius };
}

export interface SunRig {
  group: THREE.Group;
  core: THREE.Mesh;
  haloOuter: THREE.Sprite;
  haloInner: THREE.Sprite;
}

export function buildSun(coreSize = 60): SunRig {
  const group = new THREE.Group();
  const coreMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 4.2, 2.2) });
  const core = new THREE.Mesh(new THREE.BoxGeometry(coreSize, coreSize, coreSize), coreMat);
  group.add(core);
  // blocky corona cubes around core
  const coronaMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.8, 1.4, 0.5), transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false });
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.BoxGeometry(coreSize * 0.32, coreSize * 0.32, coreSize * 0.32), coronaMat);
    b.position.set(Math.cos(a) * coreSize * 0.78, Math.sin(a) * coreSize * 0.78, 0);
    b.rotation.z = a;
    group.add(b);
  }
  // cross diffraction rays (thin glowing boxes — voxel style star flare)
  const rayMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.1, 0.6), transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
  const ray1 = new THREE.Mesh(new THREE.BoxGeometry(coreSize * 7, coreSize * 0.05, 1), rayMat);
  const ray2 = new THREE.Mesh(new THREE.BoxGeometry(coreSize * 0.05, coreSize * 7, 1), rayMat);
  group.add(ray1, ray2);

  const haloInner = makeGlowSprite(0xffb85c, coreSize * 4.5, 0.42, 2.4);
  const haloOuter = makeGlowSprite(0xff8c42, coreSize * 10, 0.2, 2.8);
  group.add(haloOuter, haloInner);

  return { group, core, haloOuter, haloInner };
}

export interface ShipyardRig {
  group: THREE.Group;
  lights: THREE.Mesh[];
}

/** Colossal skeletal shipyard frame: "like the skeleton of a giant beast". */
export function buildShipyard(): ShipyardRig {
  const group = new THREE.Group();
  const L = 980, W = 340, H = 320;
  const beams: Array<[number, number, number, number, number, number]> = []; // cx, cy, cz, sx, sy, sz

  // 10 octagonal transverse ribs along X
  const ribX: number[] = [];
  for (let i = 0; i <= 10; i++) ribX.push(-L / 2 + (L / 10) * i);

  // octagon vertices in (y, z)
  const oct: Array<[number, number]> = [
    [H * 0.32, H * 0.5], [-H * 0.32, H * 0.5], [-H * 0.5, H * 0.32], [-H * 0.5, -H * 0.32],
    [-H * 0.32, -H * 0.5], [H * 0.32, -H * 0.5], [H * 0.5, -H * 0.32], [H * 0.5, H * 0.32],
  ];

  for (let r = 0; r < ribX.length; r++) {
    const x = ribX[r];
    // whale-like profile: fuller belly amidship, tapered stern and bow
    const u = (x + L / 2) / L; // 0..1
    const belly = 0.58 + 0.42 * Math.sin(Math.PI * (0.15 + u * 0.75));
    for (let k = 0; k < 8; k++) {
      const [y0, z0] = oct[k];
      const [y1, z1] = oct[(k + 1) % 8];
      const my = ((y0 + y1) / 2) * belly, mz = ((z0 + z1) / 2) * belly;
      const dy = Math.abs(y1 - y0) * belly, dz = Math.abs(z1 - z0) * belly;
      if (dy > dz) beams.push([x, my, mz, 9, dy + 9, 9]);
      else beams.push([x, my, mz, 9, 9, dz + 9]);
      beams.push([x, y1 * belly, z1 * belly, 13, 13, 13]);
    }
  }

  // longitudinal stringers connecting ribs along all octagon vertices
  for (let k = 0; k < 8; k++) {
    const [y, z] = oct[k];
    beams.push([0, y, z, L, 7, 7]);
    // inner parallel girder rings
    beams.push([0, y * 0.82, z * 0.82, L, 4.5, 4.5]);
  }

  // diagonal cross-bracing on side stringers (horizontal & vertical)
  for (let r = 0; r < ribX.length - 1; r++) {
    const x0 = ribX[r], x1 = ribX[r + 1];
    const step = (L / 10);
    for (const s of [-1, 1]) {
      // top/bottom horizontal cross braces
      const ySide = s * H * 0.5;
      for (const zz of [-H * 0.22, H * 0.22]) {
        beams.push([(x0 + x1) / 2, ySide, zz, step, 3.5, 3.5]);
      }
      // side panel lattice
      const zSide = s * H * 0.5;
      for (const yy of [-H * 0.28, 0, H * 0.28]) {
        beams.push([(x0 + x1) / 2, yy, zSide, step, 4, 4]);
      }
    }
  }

  // internal unfinished ship hull ribs (a spinal column + decks — bare skeleton)
  beams.push([0, 0, 0, L * 0.92, 26, 26]); // keel spine
  for (let i = 0; i < 22; i++) {
    const x = -L * 0.44 + i * (L * 0.88 / 21);
    // internal bulkhead frames decreasing toward bow
    const taper = 1 - Math.max(0, (x - L * 0.1) / (L * 0.42)) * 0.65;
    beams.push([x, 0, 0, 5, H * 0.62 * taper, 6]);
    beams.push([x, 0, 0, 5, 6, W * 0.62 * taper]);
    beams.push([x, -H * 0.31 * taper, 0, 6, 5, W * 0.62 * taper]);
    beams.push([x, H * 0.31 * taper, 0, 6, 5, W * 0.62 * taper]);
  }

  const geo = new THREE.BoxGeometry(1, 1, 1);
  const mat = new THREE.MeshStandardMaterial({ color: 0x7d8896, roughness: 0.65, metalness: 0.45 });
  const inst = new THREE.InstancedMesh(geo, mat, beams.length);
  const dummy = new THREE.Object3D();
  beams.forEach(([x, y, z, sx, sy, sz], i) => {
    dummy.position.set(x, y, z);
    dummy.scale.set(sx, sy, sz);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);
  });
  group.add(inst);

  // partial hull plating on rear third (blocks of armour already installed)
  const plateMat = new THREE.MeshStandardMaterial({ color: 0xaab3bf, roughness: 0.55, metalness: 0.35 });
  for (let i = 0; i < 5; i++) {
    const x = -L * 0.46 + i * 52;
    for (const s of [-1, 1]) {
      group.add(box(46, 6, H * 0.55, plateMat, x, s * H * 0.5 + s * 4, 0));
      group.add(box(46, H * 0.48, 6, plateMat, x, 0, s * (W * 0.5) - s * 4));
    }
  }
  // bow pointed skeletal nose (stepped voxel frames)
  for (let i = 0; i < 6; i++) {
    const x = L / 2 + 24 + i * 38;
    const k = 1 - i * 0.13;
    group.add(box(8, H * k, 8, mat, x, 0, 0));
    group.add(box(8, 8, W * k, mat, x, 0, 0));
    group.add(box(38, 6, 6, mat, x - 18, H * 0.3 * k, W * 0.3 * k));
    group.add(box(38, 6, 6, mat, x - 18, H * 0.3 * k, -W * 0.3 * k));
    group.add(box(38, 6, 6, mat, x - 18, -H * 0.3 * k, W * 0.3 * k));
    group.add(box(38, 6, 6, mat, x - 18, -H * 0.3 * k, -W * 0.3 * k));
  }

  // construction lights blinking along skeleton
  const lights: THREE.Mesh[] = [];
  const lMatA = glowMat(0xffc46b, 3.0);
  const lMatB = glowMat(0x7cc4ff, 3.0);
  for (let r = 0; r < ribX.length; r++) {
    for (const k of [0, 1, 4, 5]) {
      const [y, z] = oct[k];
      const m = new THREE.Mesh(new THREE.BoxGeometry(7, 7, 7), (r + k) % 3 === 0 ? lMatB : lMatA);
      m.position.set(ribX[r], y * 1.04, z * 1.04);
      group.add(m);
      lights.push(m);
    }
  }
  return { group, lights };
}

/** Curved outer hull facade with circular sliding airlock hatch & beacon light. */
export interface AirlockRig {
  group: THREE.Group;
  door: THREE.Group;
  beaconMat: THREE.MeshBasicMaterial;
  beaconGlow: THREE.Sprite;
  doorCenterLocal: THREE.Vector3;
}

export function buildAirlockFacade(): AirlockRig {
  const group = new THREE.Group();
  // Curved hull wall built from voxel cells (curved slightly along X to read as large curved metallic hull)
  const W = 54, H = 54;
  const cellsX = 54, cellsY = 54;
  const voxelSizeOverride = 1;
  const voxelSize = 1; // 1m voxel cells -> exact 54m x 54m hull front
  const hatchR = 8.4;

  const hullGeo = buildVoxelGeometry(
    {
      size: [cellsX, cellsY, 4],
      at(x, y, z) {
        // local coords centred, z from -2..+1 -> hull thickness, curved in Z as function of x
        const wx = (x + 0.5 - cellsX / 2) * voxelSize;
        const wy = (y + 0.5 - cellsY / 2) * voxelSize;
        const r = Math.sqrt(wx * wx + wy * wy);
        if (r > 25.5) return null; // circular docking collar module, not square board
        if (r < hatchR - 0.5) return null;
        // panel colour variation & seams
        const seamX = x % 12 === 0;
        const seamY = y % 16 === 0;
        if (z === 3) {
          if (seamX || seamY) return 0x778390;
          if (r > hatchR + 0.5 && r < hatchR + 1.7) return (x + y) % 5 < 3 ? 0x5d6875 : 0x9aa6b4;
          return 0x96a2b0;
        }
        return z === 0 ? 0x5a6572 : 0x86929f;
      },
    },
    { voxel: voxelSize, anchor: "center" },
  );
  // Curve the hull wall in Z as a function of X (positions are read from merged geometry -> displace vertices)
  const pos = hullGeo.attributes.position as THREE.BufferAttribute;
  const curveZ = (wx: number) => (wx * wx) / (2 * 190);
  for (let i = 0; i < pos.count; i++) {
    const wx = pos.getX(i);
    pos.setZ(i, pos.getZ(i) - curveZ(wx));
  }
  pos.needsUpdate = true;
  hullGeo.computeVertexNormals();
  const hull = new THREE.Mesh(hullGeo, voxelMaterial({ roughness: 0.52, metalness: 0.42 }));
  hull.castShadow = false;
  hull.receiveShadow = true; // people's long shadows fall on this hull!
  group.add(hull);

  // Inner airlock tunnel recess (dark lit collar inside opening)
  const innerRingGeo = buildVoxelGeometry(
    {
      size: [26, 26, 3],
      at(x, y, z) {
        const dx = x + 0.5 - 13, dy = y + 0.5 - 13;
        const r = Math.sqrt(dx * dx + dy * dy);
        if (r < 6.4 || r > 8.6) return null;
        return z === 2 ? 0xb8c4d2 : 0x6f7c8c;
      },
    },
    { voxel: 1.05, anchor: "center" },
  );
  const innerRing = new THREE.Mesh(innerRingGeo, voxelMaterial({ roughness: 0.4, metalness: 0.5 }));
  innerRing.position.z = 1.9;
  group.add(innerRing);

  // Dark interior backdrop visible behind open door
  const interior = box(hatchR * 1.8, hatchR * 1.8, 0.5, new THREE.MeshStandardMaterial({ color: 0x101824, roughness: 0.8 }), 0, 0, -1.9);
  group.add(interior);
  // warm interior strip lights inside airlock
  const stripMat = glowMat(0xffd9a0, 1.4);
  group.add(box(0.6, 12, 0.2, stripMat, -6.2, 0, -1.65));
  group.add(box(0.6, 12, 0.2, stripMat, 6.2, 0, -1.65));

  // Circular sliding hatch door (voxel disc with cross braces & small window)
  const door = new THREE.Group();
  const doorGeo = buildVoxelGeometry(
    {
      size: [22, 22, 2],
      at(x, y, z) {
        const dx = x + 0.5 - 11, dy = y + 0.5 - 11;
        const r = Math.sqrt(dx * dx + dy * dy);
        if (r > 8.4) return null;
        if (r < 1.9) return null;
        if (r > 7.0) return 0xc79b34;
        if (Math.abs(dx) < 1.2 || Math.abs(dy) < 1.2) return 0x626e7c;
        return z === 1 ? 0xb4c0ce : 0x7d8996;
      },
    },
    { voxel: 1.02, anchor: "center" },
  );
  const doorMesh = new THREE.Mesh(doorGeo, voxelMaterial({ roughness: 0.42, metalness: 0.5 }));
  doorMesh.castShadow = true;
  door.add(doorMesh);
  // viewport glass
  const port = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 0.4), new THREE.MeshBasicMaterial({ color: 0x7fb0d8 }));
  port.position.z = 0.55;
  door.add(port);
  door.position.z = 2.45; // sits cleanly on outer hull face (outer z = 2.0)
  group.add(door);

  // Beacon housing & status lamp above the hatch (red -> green)
  group.add(box(4.8, 2.6, 1.2, new THREE.MeshStandardMaterial({ color: 0x2f3742, roughness: 0.5 }), 0, hatchR + 4.4, 2.2));
  const beaconMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 0.22, 0.16) });
  group.add(box(4.4, 2.4, 1.2, beaconMat, 0, hatchR + 4.4, 2.7));
  const beaconGlow = makeGlowSprite(0xff3020, 14, 0.65, 2.0);
  beaconGlow.position.set(0, hatchR + 4.4, 3.6);
  group.add(beaconGlow);

  // Handrails & guide markings beside airlock (voxel bars)
  const railMat = new THREE.MeshStandardMaterial({ color: 0xd0d6de, roughness: 0.4, metalness: 0.6 });
  group.add(box(0.4, 7, 0.4, railMat, -hatchR - 3.2, -2, 2.3));
  group.add(box(0.4, 7, 0.4, railMat, hatchR + 3.2, -2, 2.3));

  return { group, door, beaconMat, beaconGlow, doorCenterLocal: new THREE.Vector3(0, 0, 4.4) };
}

/** A small generic orbital module ("nomad tent" facilities around the wheel). */
export function buildSmallModule(seed: number): THREE.Group {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xc9d2dc, roughness: 0.6, metalness: 0.3 });
  const grey = new THREE.MeshStandardMaterial({ color: 0x77828f, roughness: 0.55, metalness: 0.4 });
  const solar = new THREE.MeshStandardMaterial({ color: 0x1d3d6e, roughness: 0.35, metalness: 0.6 });
  const w = 18 + (seed % 4) * 6;
  g.add(box(w, 10, 10, white, 0, 0, 0));
  g.add(box(w * 0.35, 12, 12, grey, 0, 0, 0));
  g.add(box(w * 0.6, 8, 8, white, w * 0.55, 2, 0));
  g.add(box(w * 2.4, 0.5, 8, solar, 0, 0, 11));
  g.add(box(w * 2.4, 0.5, 8, solar, 0, 0, -11));
  const winMat = glowMat(0xffd890, 1.3);
  for (let k = -1; k <= 1; k++) g.add(box(2, 2, 0.3, winMat, k * 5, 1.5, 5.1));
  return g;
}
