import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial, voxelModel } from "@agentbench/voxel-kit";
import { fbm3, hash3 } from "../config";

/**
 * All held & hero props constructed procedurally via voxelModel / buildVoxelGeometry.
 * Hand anchors expect barrel/front along +Z and top along +Y.
 */

export function buildPistolMesh(withScope = false): THREE.Group {
  const group = new THREE.Group();
  // 2010 standard caseless pistol: axis = "x", row 0 = top, col 0 = back (+Z is barrel!)
  const slidePalette: Record<string, number> = {
    s: 0x3b414a, // slide gunmetal
    d: 0x20242a, // dark frame / grip
    m: 0x5c6673, // machined rail / sight edge
    b: 0x111418, // barrel bore / trigger
    g: 0x2c3037, // polymer grip
  };
  const mid = [
    ".ssssmmmmssss.",
    "ssssssssssssss",
    "dddddddddd..b.",
    "..gg...b......",
    "..gg..........",
    "..gd..........",
  ];
  const side = [
    ".sssss..sssss.",
    "ssssssssssssss",
    "dddddddddd....",
    "..gg..........",
    "..gg..........",
    "..gd..........",
  ];
  const gunGeo = voxelModel({
    palette: slidePalette,
    layers: [side, mid, side],
    axis: "x",
    voxel: 0.42,
  });
  const gunMat = voxelMaterial({ roughness: 0.46, metalness: 0.72 });
  const gunMesh = new THREE.Mesh(gunGeo, gunMat);
  gunMesh.name = "prop:pistol-2010";
  gunMesh.position.set(0, 0.25, 1.5);
  gunMesh.castShadow = true;
  group.add(gunMesh);

  if (withScope) {
    const scope = buildScopeMesh();
    scope.scale.setScalar(0.86);
    scope.position.set(0, 1.9, 1.55);
    group.add(scope);
  }
  return group;
}

export function buildScopeMesh(): THREE.Group {
  const group = new THREE.Group();
  const palette: Record<string, number> = {
    k: 0x1b1f25, // matte anodized tube
    a: 0x323944, // ring mounts / turrets
    c: 0x6ba8d6, // coated glass front lens
    e: 0x101318, // rubber eyepiece
    m: 0x6e7885, // custom magnetic clamp base!
  };
  const outer = [
    "....aa....aa...",
    "e.kkkkkkkkkkk..",
    "e.kkkkkkkkkkkc.",
    "....aa....aa...",
    "...mm......mm..",
  ];
  const center = [
    "...aaa...aaaa..",
    "eekkkkkkkkkkkc.",
    "eekkkkkkkkkkkc.",
    "...aaa...aaaa..",
    "...mmmmmmmmmm..",
  ];
  const geo = voxelModel({
    palette,
    layers: [outer, center, center, outer],
    axis: "x",
    voxel: 0.34,
  });
  const mesh = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.38, metalness: 0.76 }));
  mesh.name = "prop:magnetic-scope";
  mesh.castShadow = true;
  group.add(mesh);
  return group;
}

export function buildMagazineMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: { k: 0x1f2329, m: 0x454d59, c: 0x7a6544 },
    layers: [
      ["cc", "kk", "kk", "kk", "kk", "mm"],
      ["kk", "kk", "kk", "kk", "kk", "mm"],
    ],
    axis: "x",
    voxel: 0.38,
  });
  const mesh = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.55, metalness: 0.55 }));
  mesh.name = "prop:mag";
  return mesh;
}

export function buildThrusterPackMesh(): THREE.Group {
  const group = new THREE.Group();
  const palette: Record<string, number> = {
    w: 0xd9e0e8, // white thermal shell
    g: 0x9aa5b3, // recessed grey panel
    d: 0x303742, // dark harness / nozzle
    a: 0xd9683f, // amber caution band
    b: 0x4ca6e6, // telemetry strip
  };
  const slice = [
    ".wwwwww.",
    "wggggggw",
    "waaaaaaw",
    "wggggggw",
    "wggggggw",
    "wbggggbw",
    "wggggggw",
    "wddddddw",
    ".dd..dd.",
  ];
  const front = [
    ".wwwwww.",
    "wwwwwwww",
    "waaaaaaw",
    "wggggggw",
    "wggggggw",
    "wggggggw",
    "wwwwwwww",
    "wddddddw",
    ".dd..dd.",
  ];
  const geo = voxelModel({
    palette,
    layers: [slice, front, front, front],
    axis: "z",
    voxel: 0.92,
  });
  const mesh = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.62, metalness: 0.16 }));
  mesh.position.set(0, 0.2, -1.8);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  // Subtle rear comms whip antenna mounted strictly on the backpack (never on head!)
  const antGeo = new THREE.BoxGeometry(0.28, 4.2, 0.28);
  const ant = new THREE.Mesh(antGeo, new THREE.MeshStandardMaterial({ color: 0x727c88, metalness: 0.7, roughness: 0.4 }));
  ant.position.set(2.5, 5.4, -2.0);
  group.add(ant);
  return group;
}

export function buildTeacupMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: { w: 0xeae5d9, t: 0x6b4722, b: 0x396387 },
    layers: [
      [".bbb.", ".www.", ".wtw.", "..w.."],
      ["w...w", "wtttw", "wtttw", ".www."],
      ["w...w", "wtttw", "wtttw", ".www."],
      [".bbb.", ".www.", ".wtw.", "..w.."],
    ],
    axis: "x",
    voxel: 0.48,
  });
  const mesh = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.28, metalness: 0.05 }));
  mesh.name = "prop:teacup";
  return mesh;
}

export function buildLoupeMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: { b: 0xb89046, g: 0xaad8f5, k: 0x29241e },
    layers: [
      [".bbb.", "bgggb", "bgggb", ".bbb.", "..k..", "..k..", "..k.."],
      [".bbb.", "bg.gb", "bg.gb", ".bbb.", "..k..", "..k..", "..k.."],
    ],
    axis: "z",
    voxel: 0.45,
  });
  return new THREE.Mesh(geo, voxelMaterial({ roughness: 0.32, metalness: 0.72 }));
}

export function buildPhoneMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: { k: 0x1a1e24, s: 0x4ca8cf, w: 0xdff5ff },
    layers: [
      ["kkk", "ksk", "kwk", "ksk", "kkk"],
    ],
    axis: "z",
    voxel: 0.42,
  });
  return new THREE.Mesh(geo, voxelMaterial({ roughness: 0.22, metalness: 0.6, emissive: 0x19384a, emissiveIntensity: 0.7 }));
}

export function buildPliersMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: { m: 0x8d97a4, r: 0x8f342c },
    layers: [
      ["m..m..rr", ".mm..rr.", ".mm..rr.", "m..m..rr"],
    ],
    axis: "x",
    voxel: 0.42,
  });
  return new THREE.Mesh(geo, voxelMaterial({ roughness: 0.42, metalness: 0.75 }));
}

export function buildKnifeMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: { h: 0x2c3037, y: 0xc2983a, b: 0xb8c2cf },
    layers: [
      ["hhhyybbbbbb", "hhhhhbbbb.."],
    ],
    axis: "x",
    voxel: 0.42,
  });
  return new THREE.Mesh(geo, voxelMaterial({ roughness: 0.36, metalness: 0.8 }));
}

export function buildLocatorMesh(): { group: THREE.Group; ledMat: THREE.MeshStandardMaterial } {
  const group = new THREE.Group();
  const bodyGeo = voxelModel({
    palette: { k: 0x2d3540, m: 0x5c6878, a: 0x9fa9b5 },
    layers: [
      ["mmmmm", "mkkkm", "mkkkm", "mkkkm"],
      ["maaaa", "mkakm", "mkkkm", "mmmmm"],
      ["mmmmm", "mkkkm", "mkkkm", "mmmmm"],
    ],
    axis: "y",
    voxel: 0.045,
  });
  const body = new THREE.Mesh(bodyGeo, voxelMaterial({ roughness: 0.42, metalness: 0.65 }));
  body.castShadow = true;
  group.add(body);

  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x28d67b,
    emissive: 0x28ff8c,
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });
  const led = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.025, 0.035), ledMat);
  led.position.set(0.06, 0.075, 0.04);
  group.add(led);
  return { group, ledMat };
}

/**
 * Irregular chunky voxel iron meteorite with subtle Widmanstätten metallic striations.
 */
export function buildIronMeteorite(seed: number, voxel = 0.022, span = 9): THREE.Mesh {
  const c = span / 2;
  const geo = buildVoxelGeometry(
    {
      size: [span, span, span],
      at(x, y, z) {
        const dx = (x + 0.5 - c) / (span * 0.44);
        const dy = (y + 0.5 - c) / (span * 0.38);
        const dz = (z + 0.5 - c) / (span * 0.42);
        const n = fbm3(x * 0.42 + seed, y * 0.42 + seed * 0.3, z * 0.42, 3);
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz) + (n - 0.5) * 0.55;
        if (d > 0.96) return null;
        // Widmanstätten / Neumann cross-hatch metallic banding!
        const bandA = Math.abs(Math.sin((x + y * 0.8 + z * 0.3) * 1.4 + seed));
        const bandB = Math.abs(Math.sin((x * 0.6 - y + z * 0.9) * 1.6 + seed * 0.5));
        if (bandA > 0.88) return 0x8994a2;
        if (bandB > 0.86) return 0x6f7987;
        return hash3(x + seed, y, z) > 0.5 ? 0x4b5159 : 0x3b4048;
      },
    },
    { voxel },
  );
  const mesh = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.34, metalness: 0.84 }));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
