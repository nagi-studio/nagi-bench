import * as THREE from "three";
import { voxelMaterial, voxelModel } from "@agentbench/voxel-kit";

/**
 * Type-2010 caseless pistol built with barrel along +Z and grip along -Y,
 * matching figure.anchors.handR orientation.
 */
export function createPistolMesh(withScope = false): THREE.Group {
  const group = new THREE.Group();
  const pistolGeo = voxelModel({
    palette: {
      "#": 0x1d2129,
      m: 0x363d4a,
      g: 0x12151a,
      s: 0x626b7a,
    },
    axis: "x",
    voxel: 0.34,
    layers: [
      [
        "....##########",
        "...mmmmmmmmmmm",
        "...ggg........",
        "..ggg.........",
        "..gg..........",
      ],
      [
        "..s.##########",
        "...mmmmmmmmmmm",
        "...ggg.m......",
        "..ggg.........",
        "..gg..........",
      ],
      [
        "....##########",
        "...mmmmmmmmmmm",
        "...ggg........",
        "..ggg.........",
        "..gg..........",
      ],
    ],
  });
  const pistolMesh = new THREE.Mesh(
    pistolGeo,
    voxelMaterial({ roughness: 0.45, metalness: 0.65 }),
  );
  pistolMesh.position.set(0, -0.35, 1.5);
  pistolMesh.castShadow = true;
  group.add(pistolMesh);

  if (withScope) {
    const scope = createScopeMesh();
    scope.position.set(0, 1.05, 1.15);
    group.add(scope);
  }
  return group;
}

/** Modified rifle optical scope with magnetic base mount along +Z. */
export function createScopeMesh(): THREE.Group {
  const group = new THREE.Group();
  const scopeGeo = voxelModel({
    palette: {
      "#": 0x171b22,
      r: 0x2b323e,
      b: 0xa68342,
      l: 0x56b4d9,
      m: 0x454e5d,
    },
    axis: "x",
    voxel: 0.32,
    layers: [
      [
        "..bbb.......",
        "l#####rrrrr#",
        "l#####rrrrr#",
        "....mmmm....",
      ],
      [
        "..bbb..bb...",
        "l#####rrrrr#",
        "l#####rrrrr#",
        "....mmmm....",
      ],
      [
        "..bbb.......",
        "l#####rrrrr#",
        "l#####rrrrr#",
        "....mmmm....",
      ],
    ],
  });
  const mesh = new THREE.Mesh(
    scopeGeo,
    voxelMaterial({ roughness: 0.38, metalness: 0.72 }),
  );
  mesh.castShadow = true;
  group.add(mesh);
  return group;
}

export function createDetachedGloveMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: {
      w: 0xd9e1ea,
      s: 0x9aa6b4,
      r: 0x424c58,
      p: 0x707b88,
    },
    axis: "x",
    voxel: 0.55,
    layers: [
      ["rr", "ss", "ww", "ww", "ww"],
      ["rr", "ss", "ww", "ww", "pp"],
      ["rr", "ss", "ww", "ww", "pp"],
      ["rr", "ss", "ww", "ww", "ww"],
    ],
  });
  const mesh = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.8, metalness: 0.15 }));
  mesh.castShadow = true;
  return mesh;
}

export function createMeteoriteChunkMesh(variant: 0 | 1 | 2, scale = 0.06): THREE.Mesh {
  const layersByVariant: Record<0 | 1 | 2, string[][]> = {
    0: [
      [".##..", "###k.", ".####", "..##."],
      ["####.", "#k###", "####n", ".###."],
      [".###.", "####.", "##n#.", "..##."],
    ],
    1: [
      ["..##.", ".###n", "####.", ".##.."],
      [".###.", "##k##", "####k", "###.."],
      ["..##.", ".###.", ".#n#.", "..#.."],
    ],
    2: [
      [".###.", "####.", "#n###", "..##."],
      ["#####", "#k###", "####n", ".###."],
      [".##..", ".###.", ".###.", "..#.."],
    ],
  };

  const geo = voxelModel({
    palette: {
      "#": 0x2c3038,
      k: 0x484f5c,
      n: 0x8a95a6, // nickel-iron Widmanstätten glint
    },
    axis: "x",
    voxel: scale,
    layers: layersByVariant[variant],
  });
  const mesh = new THREE.Mesh(geo, voxelMaterial({ roughness: 0.42, metalness: 0.78 }));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function createMarsStoneMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: {
      r: 0x9c4530,
      d: 0x6e2d1e,
      o: 0xc26546,
    },
    axis: "x",
    voxel: 0.025,
    layers: [
      [".ro", "rrd"],
      ["orr", "dr."],
    ],
  });
  return new THREE.Mesh(geo, voxelMaterial({ roughness: 0.88, metalness: 0.05 }));
}

export function createTeacupMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: {
      c: 0xe6e0d2,
      t: 0x9c6525,
      s: 0xc9c2b2,
    },
    axis: "x",
    voxel: 0.35,
    layers: [
      [".c.", ".c.", "sss"],
      ["ctc", "ccc", "sss"],
      [".c.", ".c.", "sss"],
    ],
  });
  return new THREE.Mesh(geo, voxelMaterial({ roughness: 0.35, metalness: 0.05 }));
}

export function createMagnifierMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: {
      b: 0xb68d40,
      g: 0x9ad8ee,
      w: 0x4a2f1d,
    },
    axis: "x",
    voxel: 0.32,
    layers: [
      [".bbb.", "bgggb", "bgggb", ".bbb.", "..w..", "..w..", "..w.."],
    ],
  });
  return new THREE.Mesh(geo, voxelMaterial({ roughness: 0.4, metalness: 0.5 }));
}

export function createPhoneMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: {
      "#": 0x161920,
      s: 0x4ea3e0,
    },
    axis: "x",
    voxel: 0.32,
    layers: [
      ["#s", "#s", "#s", "##"],
    ],
  });
  return new THREE.Mesh(geo, voxelMaterial({ roughness: 0.3, metalness: 0.4 }));
}

export function createPliersMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: {
      m: 0x7e8794,
      r: 0xb5392e,
    },
    axis: "x",
    voxel: 0.35,
    layers: [
      ["rrrmm", ".rrm.", "rrrmm"],
      ["rrrmm", ".rrm.", "rrrmm"],
    ],
  });
  return new THREE.Mesh(geo, voxelMaterial({ roughness: 0.45, metalness: 0.5 }));
}

export function createKnifeMesh(): THREE.Mesh {
  const geo = voxelModel({
    palette: {
      s: 0xc2cbd6,
      h: 0x22262e,
    },
    axis: "x",
    voxel: 0.34,
    layers: [
      ["hhhssss"],
    ],
  });
  return new THREE.Mesh(geo, voxelMaterial({ roughness: 0.28, metalness: 0.85 }));
}

export function createTransponderMesh(): THREE.Group {
  const group = new THREE.Group();
  const bodyGeo = voxelModel({
    palette: {
      "#": 0x2b313a,
      a: 0x788496,
      l: 0xff6e2b,
    },
    axis: "x",
    voxel: 0.04,
    layers: [
      ["..a.", "####", "#l##"],
      ["..a.", "####", "####"],
      ["....", "####", "####"],
    ],
  });
  const body = new THREE.Mesh(bodyGeo, voxelMaterial({ roughness: 0.45, metalness: 0.55 }));
  const led = new THREE.Mesh(
    new THREE.BoxGeometry(0.038, 0.038, 0.038),
    new THREE.MeshBasicMaterial({ color: 0xff6a28 }),
  );
  led.position.set(0.02, 0.02, 0.068);
  group.add(body, led);
  group.userData.led = led;
  return group;
}

export function createCaselessRoundMesh(withMeteoriteTip = false): THREE.Mesh {
  const geo = voxelModel({
    palette: {
      p: 0xa68952, // solid propellant block
      c: 0xb87638, // standard copper tip
      m: 0x3f4652, // dark iron meteorite slug
    },
    axis: "x",
    voxel: 0.018,
    layers: [
      [withMeteoriteTip ? "m" : "c", withMeteoriteTip ? "m" : "c", "p", "p", "p"],
      [withMeteoriteTip ? "m" : "c", withMeteoriteTip ? "m" : "c", "p", "p", "p"],
    ],
  });
  return new THREE.Mesh(geo, voxelMaterial({ roughness: 0.5, metalness: 0.45 }));
}
