import * as THREE from "three";
import {
  ARMILLARY_X,
  ARMILLARY_Z,
  BACKSTOP_ANGLE,
  BASIN_FLOOR_Y,
  BASIN_TOP_Y,
  BELL_PIVOT_Y,
  BELL_PIVOT_Z,
  BUCKET_HALF_H,
  BUCKET_HALF_W,
  BUCKET_HALF_Z,
  BUCKET_OFFSET_X,
  BUCKET_WALL,
  CAM_RADIUS,
  CAM_Y,
  DRUM_X,
  DRUM_Y,
  DRUM_Z,
  GEAR_RADIUS,
  GEAR_TEETH,
  GLOBE_GEAR_Y,
  GLOBE_RADIUS,
  GLOBE_X,
  GLOBE_Y,
  GLOBE_Z,
  LOCK_SHOE_HALF_X,
  LOCK_SHOE_HALF_Y,
  LOCK_SHOE_HALF_Z,
  LOCK_Y_AT_REST,
  LOWER_CW_LOCAL_X,
  LOWER_LEVER_Z,
  LOWER_PAD_LOCAL_X,
  LOWER_PIVOT_X,
  LOWER_PIVOT_Y,
  LOWER_ROD_LOCAL_X,
  LUG_LOCAL_X,
  LUG_LOCAL_Y,
  LUG_RADIUS,
  LUG_WORLD_Z,
  N_BUCKETS,
  PAVILION_FLOOR_Y,
  PEG_HALF_Z,
  PEG_HEIGHT,
  PEG_RADIUS,
  PEG_Z,
  PINION_Y,
  PUPPET_RADIUS,
  PUPPET_WHEEL_Y,
  R_PEG,
  R_RIM,
  SHAFT_X,
  SHAFT_Y_MAX,
  SHAFT_Y_MIN,
  SHAFT_Z,
  SPOUT_X,
  SPOUT_Y,
  SPOUT_Z,
  STEP_ANGLE,
  TANK_X,
  TANK_Y,
  TANK_Z,
  TERRACE_Y,
  UPPER_CW_LOCAL_X,
  UPPER_LEVER_Z,
  UPPER_LOCK_LOCAL_X,
  UPPER_PIVOT_X,
  UPPER_PIVOT_Y,
  UPPER_ROD_LOCAL_X,
  WATER_RADIUS,
  WHEEL_X,
  WHEEL_Y,
} from "../config";
import type { BodyPose, ClockPhysicsSnapshot } from "../physics/clockPhysics";
import type { ProceduralTextureSet } from "./textures";

export interface HighlightTargets {
  spout: THREE.Material[];
  bucket: THREE.Material[];
  lowerLever: THREE.Material[];
  tieRod: THREE.Material[];
  upperLever: THREE.Material[];
  lock: THREE.Material[];
  gears: THREE.Material[];
  shaft: THREE.Material[];
  puppets: THREE.Material[];
  bell: THREE.Material[];
  globe: THREE.Material[];
}

export interface SoundRipple {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  maxAge: number;
  active: boolean;
}

export interface BuiltTower {
  root: THREE.Group;
  highlights: HighlightTargets;
  update: (snap: ClockPhysicsSnapshot, dt: number) => void;
  spawnRipple: (x: number, y: number, z: number, colorHex?: number, size?: number) => void;
  setHighlight: (key: keyof HighlightTargets | null, strength: number) => void;
  dispose: () => void;
}

function applyPose(obj: THREE.Object3D, p: BodyPose) {
  obj.position.set(p.x, p.y, p.z);
  obj.quaternion.set(p.qx, p.qy, p.qz, p.qw);
}

function makeCurvedRoof(
  halfW: number,
  halfD: number,
  height: number,
  tileMat: THREE.Material,
  ridgeMat: THREE.Material,
  goldMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  // Seamless continuous Song-dynasty concave swept hip roof (无接缝飞檐屋顶!)
  const seg = 20;
  const topW = halfW * 0.42;
  const topD = halfD * 0.34;
  const eaveW = halfW * 1.12;
  const eaveD = halfD * 1.12;

  const verts: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  // Build 4 seamless sloped quadrants sharing exact corner ridge vertices!
  const addSlope = (
    c0x: number, c0z: number, // bottom-left eave corner
    c1x: number, c1z: number, // bottom-right eave corner
    t0x: number, t0z: number, // top-left ridge corner
    t1x: number, t1z: number, // top-right ridge corner
    uvScaleX: number
  ) => {
    const baseIdx = verts.length / 3;
    const rows = 8;
    for (let r = 0; r <= rows; r++) {
      const v = r / rows; // 0 = eave edge, 1 = ridge
      for (let c = 0; c <= seg; c++) {
        const u = c / seg; // 0..1 across width
        const x = THREE.MathUtils.lerp(
          THREE.MathUtils.lerp(c0x, c1x, u),
          THREE.MathUtils.lerp(t0x, t1x, u),
          v
        );
        const z = THREE.MathUtils.lerp(
          THREE.MathUtils.lerp(c0z, c1z, u),
          THREE.MathUtils.lerp(t0z, t1z, u),
          v
        );
        // Upturned flying corner lift peaks strictly at u=0 and u=1 on the eave edge (v=0)!
        const cornerness = Math.pow(Math.abs(u * 2 - 1), 3.0);
        const eaveEdge = Math.pow(1 - v, 1.8);
        const y = height * Math.pow(v, 1.48) + cornerness * eaveEdge * 0.34;
        // Outward flare at flying corners
        const flare = 1 + cornerness * eaveEdge * 0.055;
        verts.push(x * flare, y, z * flare);
        uvs.push(u * uvScaleX, v);
      }
    }
    const stride = seg + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < seg; c++) {
        const a = baseIdx + r * stride + c;
        const b = a + 1;
        const d = a + stride;
        const e = d + 1;
        indices.push(a, b, d, b, e, d);
      }
    }
  };

  // Front (+Z), Back (-Z), Right (+X), Left (-X)
  addSlope(-eaveW, eaveD, eaveW, eaveD, -topW, topD, topW, topD, 2.5);
  addSlope(eaveW, -eaveD, -eaveW, -eaveD, topW, -topD, -topW, -topD, 2.5);
  addSlope(eaveW, eaveD, eaveW, -eaveD, topW, topD, topW, -topD, 2.0);
  addSlope(-eaveW, -eaveD, -eaveW, eaveD, -topW, -topD, -topW, topD, 2.0);

  const roofGeo = new THREE.BufferGeometry();
  roofGeo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  roofGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  roofGeo.setIndex(indices);
  roofGeo.computeVertexNormals();
  const roofMesh = new THREE.Mesh(roofGeo, tileMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  g.add(roofMesh);

  // Solid dark timber soffit underside framing the eaves cleanly
  const under = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2.02, 0.14, halfD * 2.02), ridgeMat);
  under.position.y = 0.04;
  under.receiveShadow = true;
  g.add(under);

  // Main ridge cap & subtle ornamental hip-ridge ribs + golden corner finials (飞檐翘角)
  const cap = new THREE.Mesh(new THREE.BoxGeometry(topW * 2.15, 0.16, topD * 2.15), ridgeMat);
  cap.position.y = height + 0.02;
  g.add(cap);
  const goldRidge = new THREE.Mesh(new THREE.BoxGeometry(topW * 2.22, 0.055, 0.09), goldMat);
  goldRidge.position.y = height + 0.12;
  g.add(goldRidge);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), goldMat);
      finial.position.set(sx * eaveW * 1.055, 0.36, sz * eaveD * 1.055);
      g.add(finial);
    }
  }
  return g;
}

function makeDougongBracket(woodMat: THREE.Material, lacquerMat: THREE.Material): THREE.Group {
  const dg = new THREE.Group();
  const capBlock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.24), lacquerMat);
  dg.add(capBlock);
  const arm1 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.12), woodMat);
  arm1.position.y = 0.1;
  dg.add(arm1);
  const arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.56), woodMat);
  arm2.position.y = 0.1;
  dg.add(arm2);
  const topArm = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.09, 0.16), lacquerMat);
  topArm.position.y = 0.2;
  dg.add(topArm);
  return dg;
}

function makePuppet(
  idx: number,
  shichenTex: THREE.Texture,
  skinMat: THREE.Material,
  hatMat: THREE.Material,
  goldMat: THREE.Material
): THREE.Group {
  const p = new THREE.Group();
  // Alternating Song-dynasty official robe colors (crimson, jade, indigo, ochre)
  const robeColors = [0x9e3428, 0x3b6f63, 0x2f4b70, 0x9b6b2f];
  const robeMat = new THREE.MeshStandardMaterial({
    color: robeColors[idx % robeColors.length],
    roughness: 0.65,
    metalness: 0.08,
  });
  // Skirt/robe body (tapered cylinder)
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.165, 0.58, 10), robeMat);
  body.position.y = 0.29;
  body.castShadow = true;
  p.add(body);
  // Wide sash belt
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.128, 0.132, 0.06, 10), goldMat);
  belt.position.y = 0.33;
  p.add(belt);
  // Sleeves holding plaque forward (+Z)
  for (const sx of [-1, 1]) {
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.062, 0.24, 8), robeMat);
    sleeve.rotation.x = Math.PI * 0.44;
    sleeve.rotation.z = sx * -0.22;
    sleeve.position.set(sx * 0.11, 0.44, 0.10);
    p.add(sleeve);
  }
  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), skinMat);
  head.position.y = 0.67;
  p.add(head);
  // Song dynasty official hat (幞头) with horizontal wings!
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.10, 0.11, 10), hatMat);
  cap.position.y = 0.745;
  p.add(cap);
  const brim = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.02, 0.036), hatMat);
  brim.position.set(0, 0.755, -0.02);
  p.add(brim);

  // Timekeeping Wooden Tablet (司辰报时牌) facing radially outward (+Z)
  const plaqueMat = new THREE.MeshStandardMaterial({
    map: shichenTex,
    roughness: 0.42,
    metalness: 0.16,
    emissive: new THREE.Color(0x2a1808),
    emissiveIntensity: 0.22,
  });
  const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.44, 0.028), [
    goldMat, goldMat, goldMat, goldMat, plaqueMat, goldMat,
  ]);
  plaque.position.set(0, 0.45, 0.205);
  p.add(plaque);

  return p;
}

export function buildTowerScene(scene: THREE.Scene, tex: ProceduralTextureSet): BuiltTower {
  const root = new THREE.Group();
  scene.add(root);

  // Shared PBR Materials
  const woodMat = new THREE.MeshStandardMaterial({
    map: tex.woodMap,
    bumpMap: tex.woodBump,
    bumpScale: 0.025,
    roughness: 0.72,
    metalness: 0.05,
  });
  const darkWoodMat = new THREE.MeshStandardMaterial({
    map: tex.darkWoodMap,
    bumpMap: tex.woodBump,
    bumpScale: 0.03,
    roughness: 0.78,
    metalness: 0.04,
  });
  const bucketWoodMat = woodMat.clone();
  const lowerLeverWoodMat = woodMat.clone();
  const upperLeverWoodMat = woodMat.clone();
  const lacquerMat = new THREE.MeshStandardMaterial({
    map: tex.lacquerMap,
    roughness: 0.42,
    metalness: 0.12,
  });
  const bronzeMat = new THREE.MeshStandardMaterial({
    map: tex.bronzeMap,
    bumpMap: tex.bronzeBump,
    bumpScale: 0.015,
    color: 0xd0a25a,
    roughness: 0.36,
    metalness: 0.84,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xe6be68,
    roughness: 0.24,
    metalness: 0.90,
  });
  const gearBrassMat = brassMat.clone();
  const lockBrassMat = brassMat.clone();
  const tieRodBrassMat = brassMat.clone();
  const bellBronzeMat = bronzeMat.clone();
  const shaftWoodMat = darkWoodMat.clone();
  const spoutMat = bronzeMat.clone();
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x3b3d40,
    roughness: 0.5,
    metalness: 0.78,
  });
  const stoneMat = new THREE.MeshStandardMaterial({
    map: tex.stoneMap,
    bumpMap: tex.stoneBump,
    bumpScale: 0.04,
    roughness: 0.84,
    metalness: 0.04,
  });
  const roofTileMat = new THREE.MeshStandardMaterial({
    map: tex.roofTileMap,
    bumpMap: tex.roofTileBump,
    bumpScale: 0.035,
    roughness: 0.48,
    metalness: 0.18,
    side: THREE.DoubleSide,
  });
  const celadonMat = new THREE.MeshStandardMaterial({
    map: tex.celadonMap,
    color: 0x5c807c,
    roughness: 0.34,
    metalness: 0.08,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xbce8f5,
    transparent: true,
    opacity: 0.22,
    roughness: 0.08,
    metalness: 0.05,
    depthWrite: false,
  });
  const basinWaterMat = new THREE.MeshPhysicalMaterial({
    color: 0x2f88a8,
    transparent: true,
    opacity: 0.72,
    roughness: 0.1,
    metalness: 0.15,
    emissive: new THREE.Color(0x0c3448),
    emissiveIntensity: 0.35,
  });
  const dropletMat = new THREE.MeshPhysicalMaterial({
    color: 0x62d6f8,
    roughness: 0.06,
    metalness: 0.05,
    emissive: new THREE.Color(0x1f88b8),
    emissiveIntensity: 0.42,
  });
  const starGlobeMat = new THREE.MeshStandardMaterial({
    map: tex.starMap,
    roughness: 0.28,
    metalness: 0.18,
    emissive: new THREE.Color(0x182b4d),
    emissiveIntensity: 0.45,
  });
  const puppetSkinMat = new THREE.MeshStandardMaterial({ color: 0xe2bc92, roughness: 0.65 });
  const hatMat = new THREE.MeshStandardMaterial({ color: 0x222024, roughness: 0.55 });
  const drumSkinMat = new THREE.MeshStandardMaterial({
    map: tex.drumSkin,
    roughness: 0.72,
    metalness: 0.02,
  });

  // ------------------------------------------------------------------
  // 1. SKY DOME + COURTYARD + DISTANT SONG ROOF SILHOUETTES
  // ------------------------------------------------------------------
  const skyGeo = new THREE.SphereGeometry(95, 24, 18);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x111d30) },
      midColor: { value: new THREE.Color(0x2d4660) },
      horizonColor: { value: new THREE.Color(0xcf915e) },
      groundColor: { value: new THREE.Color(0x1a2029) },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 horizonColor;
      uniform vec3 groundColor;
      varying vec3 vWorldPos;
      void main() {
        float h = normalize(vWorldPos).y;
        vec3 col;
        if (h < 0.0) {
          col = mix(horizonColor * 0.45, groundColor, clamp(-h * 3.0, 0.0, 1.0));
        } else if (h < 0.22) {
          col = mix(horizonColor, midColor, smoothstep(0.0, 0.22, h));
        } else {
          col = mix(midColor, topColor, smoothstep(0.22, 0.85, h));
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  root.add(new THREE.Mesh(skyGeo, skyMat));

  // Courtyard floor & raised carved bluestone plinth
  const courtyard = new THREE.Mesh(new THREE.CylinderGeometry(48, 48, 0.2, 48), stoneMat);
  courtyard.position.y = -0.1;
  courtyard.receiveShadow = true;
  root.add(courtyard);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.52, 7.6), stoneMat);
  plinth.position.set(0.15, 0.26, -0.75);
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  root.add(plinth);

  // Subtle carved plinth border step
  const plinthStep = new THREE.Mesh(new THREE.BoxGeometry(11.3, 0.16, 8.1), stoneMat);
  plinthStep.position.set(0.15, 0.08, -0.75);
  plinthStep.receiveShadow = true;
  root.add(plinthStep);

  // Layered ink-wash Bianjing horizon hills & palace skyline silhouettes blended into dawn mist!
  const hillBackMat = new THREE.MeshBasicMaterial({ color: 0x263244, fog: true });
  const hillMidMat = new THREE.MeshBasicMaterial({ color: 0x1e2836, fog: true });
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const dist = 56 + (i % 3) * 8;
    const r = 13 + (i % 4) * 5;
    const h = 4.5 + (i % 3) * 3.8 + Math.sin(i * 1.7) * 2.0;
    const hill = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), i % 2 === 0 ? hillBackMat : hillMidMat);
    hill.position.set(Math.cos(a) * dist, h * 0.38 - 1.2, Math.sin(a) * dist);
    hill.scale.set(1.5, 1.0, 0.65);
    hill.rotation.y = -a + Math.PI * 0.5;
    root.add(hill);
  }
  // Low carved bluestone courtyard wall ringing the distant terrace (replaces flat stripe!)
  const wallGeo = new THREE.CylinderGeometry(28, 28.2, 0.9, 48, 1, true);
  const outerWall = new THREE.Mesh(
    wallGeo,
    new THREE.MeshStandardMaterial({ color: 0x3b4450, roughness: 0.9, side: THREE.DoubleSide })
  );
  outerWall.position.y = 0.45;
  root.add(outerWall);
  const wallCap = new THREE.Mesh(
    new THREE.TorusGeometry(28.05, 0.14, 6, 48),
    new THREE.MeshStandardMaterial({ color: 0x525d6b, roughness: 0.85 })
  );
  wallCap.rotation.x = Math.PI / 2;
  wallCap.position.y = 0.92;
  root.add(wallCap);
  // Subtle distant watch-pavilion corner silhouettes with upturned roofs (far back so they never distract!)
  for (const [bx, bz] of [[-26, -24], [27, -26], [-29, 8], [28, 12]]) {
    const bMat = new THREE.MeshBasicMaterial({ color: 0x222c3c, fog: true });
    const base = new THREE.Mesh(new THREE.BoxGeometry(5.8, 2.8, 4.2), bMat);
    base.position.set(bx, 1.3, bz);
    base.lookAt(0, 1.3, 0);
    root.add(base);
    const rf = new THREE.Mesh(new THREE.ConeGeometry(5.2, 1.9, 4), bMat);
    rf.position.set(bx, 3.6, bz);
    rf.rotation.y = Math.atan2(-bx, -bz) + Math.PI * 0.25;
    root.add(rf);
  }

  // ------------------------------------------------------------------
  // 2. DRAIN BASIN (退水池) WITH CUTAWAY GLASS FRONT WALL
  // ------------------------------------------------------------------
  const bFloor = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.12, 2.2), stoneMat);
  bFloor.position.set(WHEEL_X, BASIN_FLOOR_Y - 0.06, 0);
  bFloor.receiveShadow = true;
  root.add(bFloor);

  const bBack = new THREE.Mesh(new THREE.BoxGeometry(7.2, BASIN_TOP_Y - BASIN_FLOOR_Y, 0.16), stoneMat);
  bBack.position.set(WHEEL_X, (BASIN_TOP_Y + BASIN_FLOOR_Y) * 0.5, -1.06);
  bBack.receiveShadow = true;
  bBack.castShadow = true;
  root.add(bBack);

  for (const sx of [-1, 1]) {
    const bSide = new THREE.Mesh(new THREE.BoxGeometry(0.16, BASIN_TOP_Y - BASIN_FLOOR_Y, 2.2), stoneMat);
    bSide.position.set(WHEEL_X + sx * 3.6, (BASIN_TOP_Y + BASIN_FLOOR_Y) * 0.5, 0);
    bSide.castShadow = true;
    root.add(bSide);
  }
  // Cutaway glass front wall framed with thin bronze coping
  const bFrontGlass = new THREE.Mesh(new THREE.BoxGeometry(7.04, BASIN_TOP_Y - BASIN_FLOOR_Y - 0.08, 0.05), glassMat);
  bFrontGlass.position.set(WHEEL_X, (BASIN_TOP_Y + BASIN_FLOOR_Y) * 0.5, 1.06);
  root.add(bFrontGlass);
  const bLip = new THREE.Mesh(new THREE.BoxGeometry(7.32, 0.08, 0.14), bronzeMat);
  bLip.position.set(WHEEL_X, BASIN_TOP_Y + 0.02, 1.06);
  root.add(bLip);

  const basinWaterSurface = new THREE.Mesh(new THREE.BoxGeometry(6.95, 0.34, 1.98), basinWaterMat);
  basinWaterSurface.position.set(WHEEL_X, BASIN_FLOOR_Y + 0.17, 0);
  root.add(basinWaterSurface);

  // ------------------------------------------------------------------
  // 3. CONSTANT-HEAD WATER TANK (天池 / 平水壶) & SUPPORT TRESTLE
  // ------------------------------------------------------------------
  // Sturdy cedar stilts supporting tank at (TANK_X, TANK_Y, TANK_Z)
  for (const dx of [-0.62, 0.62]) {
    for (const dz of [-0.52, 0.52]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, TANK_Y - 0.6 - BASIN_FLOOR_Y, 0.16), darkWoodMat);
      post.position.set(TANK_X + dx, BASIN_FLOOR_Y + (TANK_Y - 0.6 - BASIN_FLOOR_Y) * 0.5, TANK_Z + dz);
      post.castShadow = true;
      root.add(post);
    }
  }
  const tankShelf = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.14, 1.55), woodMat);
  tankShelf.position.set(TANK_X, TANK_Y - 0.56, TANK_Z);
  tankShelf.castShadow = true;
  root.add(tankShelf);

  // Celadon tank body with cutaway front glass so viewers see constant water head!
  const tankBack = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.15, 0.12), celadonMat);
  tankBack.position.set(TANK_X, TANK_Y, TANK_Z - 0.55);
  root.add(tankBack);
  for (const sx of [-1, 1]) {
    const tSide = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.15, 1.15), celadonMat);
    tSide.position.set(TANK_X + sx * 0.70, TANK_Y, TANK_Z);
    root.add(tSide);
  }
  const tBottom = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.12, 1.18), celadonMat);
  tBottom.position.set(TANK_X, TANK_Y - 0.52, TANK_Z);
  root.add(tBottom);
  const tFront = new THREE.Mesh(new THREE.BoxGeometry(1.28, 1.0, 0.05), glassMat);
  tFront.position.set(TANK_X, TANK_Y, TANK_Z + 0.55);
  root.add(tFront);
  const tRim = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.09, 1.28), bronzeMat);
  tRim.position.set(TANK_X, TANK_Y + 0.59, TANK_Z);
  root.add(tRim);

  // Steady water volume inside tank (symbolizing constant water head 恒水位!)
  const tankWater = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.80, 0.96), basinWaterMat);
  tankWater.position.set(TANK_X, TANK_Y - 0.06, TANK_Z);
  root.add(tankWater);
  // Crisp bronze decorative hoops & water-level marker line on front glass
  for (const hy of [-0.36, 0.34]) {
    const hoop = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.06, 1.22), bronzeMat);
    hoop.position.set(TANK_X, TANK_Y + hy, TANK_Z);
    root.add(hoop);
  }
  const meniscus = new THREE.Mesh(
    new THREE.BoxGeometry(1.28, 0.032, 0.06),
    new THREE.MeshBasicMaterial({ color: 0x9cecff, transparent: true, opacity: 0.85 })
  );
  meniscus.position.set(TANK_X, TANK_Y + 0.34, TANK_Z + 0.56);
  root.add(meniscus);
  // Subtle diagonal wooden X-bracing under tank trestle
  for (const sz of [-0.52, 0.52]) {
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.6, 0.08), darkWoodMat);
    brace.position.set(TANK_X, BASIN_FLOOR_Y + 2.0, TANK_Z + sz);
    brace.rotation.z = 0.36;
    root.add(brace);
  }

  // Secondary feeder pipe (平水壶溢流槽) leading down to exact spout coordinates (SPOUT_X, SPOUT_Y)
  const spoutLen = Math.hypot(TANK_X - 0.65 - SPOUT_X, TANK_Y - 0.25 - SPOUT_Y);
  const spoutAngle = Math.atan2(TANK_Y - 0.25 - SPOUT_Y, TANK_X - 0.65 - SPOUT_X);
  const spoutPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, spoutLen + 0.2, 12), spoutMat);
  spoutPipe.position.set((TANK_X - 0.65 + SPOUT_X) * 0.5, (TANK_Y - 0.25 + SPOUT_Y) * 0.5, SPOUT_Z);
  spoutPipe.rotation.z = spoutAngle + Math.PI * 0.5;
  spoutPipe.castShadow = true;
  root.add(spoutPipe);

  const spoutNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.058, 0.24, 12), spoutMat);
  spoutNozzle.position.set(SPOUT_X, SPOUT_Y + 0.12, SPOUT_Z);
  root.add(spoutNozzle);

  // ------------------------------------------------------------------
  // 4. STATIC TOWER FRAME, CUTAWAY PAVILION, ROOFS & LANTERNS
  // ------------------------------------------------------------------
  // Front & rear support pillars for waterwheel axle & balance levers
  const addPost = (x: number, y0: number, y1: number, z: number, r: number, mat: THREE.Material) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.05, y1 - y0, 12), mat);
    post.position.set(x, (y0 + y1) * 0.5, z);
    post.castShadow = true;
    post.receiveShadow = true;
    root.add(post);
    // Stone column plinth (柱础)
    if (y0 < 1.0) {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.45, r * 1.75, 0.22, 10), stoneMat);
      base.position.set(x, y0 + 0.11, z);
      root.add(base);
    }
  };

  // Lower structural frame (open cutaway on front-right for unobstructed mechanical sightlines!)
  for (const [px, pz] of [
    [-3.75, -3.45], [2.05, -3.45], [-3.75, -0.55], [2.05, -0.55],
  ]) {
    addPost(px, 0.52, PAVILION_FLOOR_Y, pz, 0.19, darkWoodMat);
  }
  // Subtle recessed back screen wall (gives rich dark contrast behind gears & puppets!)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(5.6, PAVILION_FLOOR_Y - 0.8, 0.18), darkWoodMat);
  backWall.position.set(SHAFT_X, (PAVILION_FLOOR_Y + 0.8) * 0.5, -3.45);
  backWall.receiveShadow = true;
  root.add(backWall);

  // Decorative horizontal cross-tie beams on rear frame
  for (const hy of [2.4, 4.8, PAVILION_FLOOR_Y - 0.15]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.24, 0.26), darkWoodMat);
    beam.position.set(SHAFT_X, hy, -3.45);
    root.add(beam);
  }

  // Front axle pedestal bearing support for wheel shaft (slender A-frame in front at z = 0.72 so wheel rim stays open!)
  const wheelFrontStand = new THREE.Mesh(new THREE.BoxGeometry(0.24, WHEEL_Y - BASIN_FLOOR_Y + 0.1, 0.22), darkWoodMat);
  wheelFrontStand.position.set(WHEEL_X, (WHEEL_Y + BASIN_FLOOR_Y) * 0.5, 0.92);
  wheelFrontStand.castShadow = true;
  root.add(wheelFrontStand);
  const wheelBearing = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.28, 12), bronzeMat);
  wheelBearing.rotation.x = Math.PI / 2;
  wheelBearing.position.set(WHEEL_X, WHEEL_Y, 0.88);
  root.add(wheelBearing);

  // Pedestals supporting LOWER_LEVER (枢衡) and UPPER_LEVER (天衡) pivots!
  const lowerStand = new THREE.Mesh(new THREE.BoxGeometry(0.2, LOWER_PIVOT_Y - BASIN_FLOOR_Y, 0.2), darkWoodMat);
  lowerStand.position.set(LOWER_PIVOT_X, (LOWER_PIVOT_Y + BASIN_FLOOR_Y) * 0.5, LOWER_LEVER_Z + 0.18);
  lowerStand.castShadow = true;
  root.add(lowerStand);
  const lowerPin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.42, 12), bronzeMat);
  lowerPin.rotation.x = Math.PI / 2;
  lowerPin.position.set(LOWER_PIVOT_X, LOWER_PIVOT_Y, LOWER_LEVER_Z + 0.06);
  root.add(lowerPin);

  // Upper lever fulcrum bracket anchored back to pavilion beam!
  const upperBracket = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.9, 0.22), darkWoodMat);
  upperBracket.position.set(UPPER_PIVOT_X, UPPER_PIVOT_Y + 0.42, UPPER_LEVER_Z);
  root.add(upperBracket);
  const upperCross = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 1.4), darkWoodMat);
  upperCross.position.set(UPPER_PIVOT_X, PAVILION_FLOOR_Y - 0.14, UPPER_LEVER_Z - 0.65);
  root.add(upperCross);
  const upperPin = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.34, 12), bronzeMat);
  upperPin.rotation.x = Math.PI / 2;
  upperPin.position.set(UPPER_PIVOT_X, UPPER_PIVOT_Y, UPPER_LEVER_Z);
  root.add(upperPin);

  // Backstop pivot bracket at 135°
  const bsR = R_PEG + 0.34;
  const bsX = WHEEL_X + Math.cos(BACKSTOP_ANGLE) * bsR;
  const bsY = WHEEL_Y + Math.sin(BACKSTOP_ANGLE) * bsR;
  const bsPin = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.22, 10), bronzeMat);
  bsPin.rotation.x = Math.PI / 2;
  bsPin.position.set(bsX, bsY, PEG_Z);
  root.add(bsPin);
  const bsStrut = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 1.3), darkWoodMat);
  bsStrut.position.set(bsX, bsY, PEG_Z - 0.65);
  root.add(bsStrut);

  // Storytelling Pavilion Deck (报时木阁, y = PAVILION_FLOOR_Y = 7.42)
  const pavDeck = new THREE.Mesh(new THREE.BoxGeometry(6.35, 0.34, 3.65), woodMat);
  pavDeck.position.set(SHAFT_X, PAVILION_FLOOR_Y, SHAFT_Z);
  pavDeck.castShadow = true;
  pavDeck.receiveShadow = true;
  root.add(pavDeck);

  // Lower Pavilion Cinnabar Columns + Dougong Brackets + Front Plaque
  const pavTopY = 10.22;
  for (const [px, pz] of [
    [-3.75, -3.5], [1.95, -3.5], [-3.75, -0.45], [1.95, -0.45],
  ]) {
    addPost(px, PAVILION_FLOOR_Y + 0.15, pavTopY, pz, 0.16, lacquerMat);
    const dg = makeDougongBracket(woodMat, lacquerMat);
    dg.position.set(px, pavTopY - 0.25, pz);
    root.add(dg);
  }
  // Recessed dark rear backdrop behind puppets so red/gold robes gleam!
  const pavBack = new THREE.Mesh(new THREE.BoxGeometry(5.5, pavTopY - PAVILION_FLOOR_Y - 0.2, 0.16), darkWoodMat);
  pavBack.position.set(SHAFT_X, (pavTopY + PAVILION_FLOOR_Y) * 0.5, -3.5);
  root.add(pavBack);
  // Decorative cinnabar front railing (low enough not to block puppets or bell!)
  for (const sx of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 0.1), lacquerMat);
    rail.position.set(SHAFT_X + sx * 1.9, PAVILION_FLOOR_Y + 0.45, -0.45);
    root.add(rail);
  }

  // Eave Roof Tier 1 (above Storytelling Pavilion)
  const roof1 = makeCurvedRoof(3.15, 1.92, 0.86, roofTileMat, darkWoodMat, brassMat);
  roof1.position.set(SHAFT_X, pavTopY - 0.06, SHAFT_Z);
  root.add(roof1);

  // Golden Plaque 「水運儀象臺」 mounted prominently on front eave lintel!
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.66, 0.1),
    [goldOrBronze(brassMat), goldOrBronze(brassMat), goldOrBronze(brassMat), goldOrBronze(brassMat),
      new THREE.MeshStandardMaterial({ map: tex.plaqueMap, roughness: 0.4, metalness: 0.25 }),
      darkWoodMat]
  );
  plaque.position.set(SHAFT_X, pavTopY - 0.36, -0.14);
  root.add(plaque);

  // Celestial Globe Pavilion (浑象阁, y = 10.6 -> 12.95)
  const globeDeckY = 10.62;
  const globeDeck = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.26, 3.2), woodMat);
  globeDeck.position.set(SHAFT_X, globeDeckY, SHAFT_Z);
  globeDeck.castShadow = true;
  root.add(globeDeck);

  for (const [px, pz] of [
    [-2.85, -3.28], [1.05, -3.28], [-2.85, -0.64], [1.05, -0.64],
  ]) {
    addPost(px, globeDeckY + 0.1, TERRACE_Y - 0.1, pz, 0.125, lacquerMat);
    const dg = makeDougongBracket(woodMat, lacquerMat);
    dg.scale.setScalar(0.8);
    dg.position.set(px, TERRACE_Y - 0.32, pz);
    root.add(dg);
  }

  // Eave Roof Tier 2 (above Celestial Globe Pavilion, carrying open Armillary Terrace!)
  const roof2 = makeCurvedRoof(2.55, 1.76, 0.62, roofTileMat, darkWoodMat, brassMat);
  roof2.position.set(SHAFT_X, TERRACE_Y - 0.08, SHAFT_Z);
  root.add(roof2);

  // Top Terrace Deck + Vermilion Railings (lifted cleanly above roof2 crown!)
  const terraceYTop = TERRACE_Y + 0.56;
  const terrace = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.18, 2.5), woodMat);
  terrace.position.set(SHAFT_X, terraceYTop, SHAFT_Z);
  terrace.castShadow = true;
  root.add(terrace);
  for (const sx of [-1, 1]) {
    const rSide = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 2.35), lacquerMat);
    rSide.position.set(SHAFT_X + sx * 1.38, terraceYTop + 0.42, SHAFT_Z);
    root.add(rSide);
    for (const sz of [-1, 0, 1]) {
      const rp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.08), lacquerMat);
      rp.position.set(SHAFT_X + sx * 1.38, terraceYTop + 0.21, SHAFT_Z + sz * 1.12);
      root.add(rp);
    }
  }
  for (const sz of [-1, 1]) {
    const rFB = new THREE.Mesh(new THREE.BoxGeometry(2.84, 0.08, 0.08), lacquerMat);
    rFB.position.set(SHAFT_X, terraceYTop + 0.42, SHAFT_Z + sz * 1.15);
    root.add(rFB);
  }

  // Crown Armillary Sphere (浑仪) seated cleanly on top terrace!
  const armillary = new THREE.Group();
  armillary.position.set(ARMILLARY_X, terraceYTop + 1.05, ARMILLARY_Z);
  const armPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 0.92, 10), bronzeMat);
  armPedestal.position.y = -0.54;
  armillary.add(armPedestal);
  const horizonRing = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.04, 10, 40), bronzeMat);
  horizonRing.rotation.x = Math.PI / 2;
  armillary.add(horizonRing);
  const meridianRing = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.042, 10, 40), brassMat);
  meridianRing.rotation.y = Math.PI / 2;
  armillary.add(meridianRing);
  const equatorRing = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.036, 10, 36), brassMat);
  equatorRing.rotation.x = Math.PI / 2 + 0.61;
  armillary.add(equatorRing);
  const eclipticRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.03, 10, 36), bronzeMat);
  eclipticRing.rotation.set(0.95, 0.45, 0.25);
  armillary.add(eclipticRing);
  // Sighting tube (窥管) pointing polar skyward
  const sightTube = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.85, 8), brassMat);
  sightTube.rotation.x = -0.61;
  armillary.add(sightTube);
  root.add(armillary);

  // Hanging Palace Lanterns (宫灯) with warm glowing additive halos!
  const lanternGlows: THREE.Sprite[] = [];
  const lanternMat = new THREE.MeshBasicMaterial({ color: 0xffcf82 });
  for (const [lx, ly, lz] of [
    [-3.6, pavTopY - 0.85, -0.3], [1.8, pavTopY - 0.85, -0.3],
    [-2.7, TERRACE_Y - 0.72, -0.5], [0.9, TERRACE_Y - 0.72, -0.5],
  ]) {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.35, 6), ironMat);
    cord.position.set(lx, ly + 0.34, lz);
    root.add(cord);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.32, 6), lanternMat);
    body.position.set(lx, ly, lz);
    root.add(body);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 6), lacquerMat);
    cap.position.set(lx, ly + 0.17, lz);
    root.add(cap);
    const capB = cap.clone();
    capB.position.y = ly - 0.17;
    root.add(capB);
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: tex.glowSprite,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.7,
      })
    );
    sprite.position.set(lx, ly, lz);
    sprite.scale.set(1.85, 1.85, 1);
    root.add(sprite);
    lanternGlows.push(sprite);
  }

  // Static Ornate Crimson Drum (朱漆大鼓) & timber frame in left bay
  const drumGroup = new THREE.Group();
  drumGroup.position.set(DRUM_X, DRUM_Y, DRUM_Z);
  const drumShell = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.48, 22), lacquerMat);
  drumShell.rotation.z = Math.PI / 2;
  drumShell.castShadow = true;
  drumGroup.add(drumShell);
  for (const sx of [-1, 1]) {
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.33, 22), drumSkinMat);
    face.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
    face.position.x = sx * 0.245;
    drumGroup.add(face);
    // Gold tack ring around drum edge
    const studRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.022, 6, 20), brassMat);
    studRing.rotation.y = Math.PI / 2;
    studRing.position.x = sx * 0.22;
    drumGroup.add(studRing);
  }
  root.add(drumGroup);

  // Overhead crossbeam supporting Bell & Hammers inside Storytelling Pavilion
  const bellBeam = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.16, 0.24), darkWoodMat);
  bellBeam.position.set(SHAFT_X, BELL_PIVOT_Y + 0.04, BELL_PIVOT_Z);
  root.add(bellBeam);

  // ------------------------------------------------------------------
  // 5. DYNAMIC PHYSICS-DRIVEN MECHANICAL GROUPS
  // ------------------------------------------------------------------

  // (a) Great Waterwheel (枢轮)
  const wheelGroup = new THREE.Group();
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 2.0, 14), darkWoodMat);
  axle.rotation.x = Math.PI / 2;
  axle.position.z = -0.05;
  axle.castShadow = true;
  wheelGroup.add(axle);

  const hubRing = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.86, 16), bronzeMat);
  hubRing.rotation.x = Math.PI / 2;
  wheelGroup.add(hubRing);

  // Twin stout timber rim rings
  for (const rz of [-0.34, 0.34]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R_RIM, 0.095, 10, 48), woodMat);
    rim.position.z = rz;
    rim.castShadow = true;
    rim.receiveShadow = true;
    wheelGroup.add(rim);
  }
  // 12 radial spokes + 12 gleaming brass escapement teeth (止轮牙) at R_PEG!
  for (let i = 0; i < N_BUCKETS; i++) {
    const a = i * STEP_ANGLE;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    for (const rz of [-0.34, 0.34]) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(R_RIM, 0.12, 0.09), woodMat);
      spoke.position.set(ca * (R_RIM * 0.5), sa * (R_RIM * 0.5), rz);
      spoke.rotation.z = a;
      spoke.castShadow = true;
      wheelGroup.add(spoke);
    }
    // Escapement peg bracket extending cleanly past rim out to R_PEG
    const pegArm = new THREE.Mesh(new THREE.BoxGeometry(R_PEG - R_RIM, 0.08, 0.06), ironMat);
    pegArm.position.set(ca * (R_RIM + R_PEG) * 0.5, sa * (R_RIM + R_PEG) * 0.5, PEG_Z);
    pegArm.rotation.z = a;
    wheelGroup.add(pegArm);
    const peg = new THREE.Mesh(
      new THREE.BoxGeometry(PEG_HEIGHT, PEG_RADIUS * 1.44, PEG_HALF_Z * 2),
      lockBrassMat
    );
    peg.position.set(ca * R_PEG, sa * R_PEG, PEG_Z);
    peg.rotation.z = a;
    peg.castShadow = true;
    wheelGroup.add(peg);
  }

  // Right-angle Crown Gear (立轮) on back of axle (z = -0.79)
  const crownRing = new THREE.Mesh(new THREE.TorusGeometry(GEAR_RADIUS, 0.068, 10, 36), bronzeMat);
  crownRing.position.z = -0.74;
  crownRing.castShadow = true;
  wheelGroup.add(crownRing);
  for (let i = 0; i < GEAR_TEETH; i++) {
    const a = i * STEP_ANGLE;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const cSpoke = new THREE.Mesh(new THREE.BoxGeometry(GEAR_RADIUS, 0.07, 0.06), woodMat);
    cSpoke.position.set(ca * GEAR_RADIUS * 0.5, sa * GEAR_RADIUS * 0.5, -0.74);
    cSpoke.rotation.z = a;
    wheelGroup.add(cSpoke);
    const cTooth = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.14, 10), gearBrassMat);
    cTooth.rotation.x = Math.PI / 2;
    cTooth.position.set(ca * GEAR_RADIUS, sa * GEAR_RADIUS, -0.79);
    cTooth.castShadow = true;
    wheelGroup.add(cTooth);
  }
  root.add(wheelGroup);

  // (b) 12 Hinged Buckets (受水壶) — exact match to Rapier3D local colliders!
  const bucketGroups: THREE.Group[] = [];
  for (let i = 0; i < N_BUCKETS; i++) {
    const a = i * STEP_ANGLE;
    const bBodyGrp = new THREE.Group();
    const localRot = new THREE.Group();
    localRot.rotation.z = a;
    bBodyGrp.add(localRot);

    const cx = BUCKET_OFFSET_X;
    const t = BUCKET_WALL;
    // Bottom
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry((BUCKET_HALF_W + t) * 2, t * 1.3, (BUCKET_HALF_Z + t) * 2),
      bucketWoodMat
    );
    floor.position.set(cx, -BUCKET_HALF_H, 0);
    floor.castShadow = true;
    localRot.add(floor);
    // Inner wall (tall)
    const inner = new THREE.Mesh(
      new THREE.BoxGeometry(t * 1.1, (BUCKET_HALF_H + 0.12) * 2, (BUCKET_HALF_Z + t) * 2),
      bucketWoodMat
    );
    inner.position.set(cx - BUCKET_HALF_W - t * 0.4, 0.12, 0);
    localRot.add(inner);
    // Outer wall
    const outer = new THREE.Mesh(
      new THREE.BoxGeometry(t * 1.1, (BUCKET_HALF_H + 0.06) * 2, (BUCKET_HALF_Z + t) * 2),
      bucketWoodMat
    );
    outer.position.set(cx + BUCKET_HALF_W + t * 0.4, 0.05, 0);
    localRot.add(outer);
    // Front & back Z walls (subtle front iron strap!)
    for (const sz of [-1, 1]) {
      const side = new THREE.Mesh(
        new THREE.BoxGeometry((BUCKET_HALF_W + t) * 2, (BUCKET_HALF_H + 0.11) * 2, t * 1.1),
        bucketWoodMat
      );
      side.position.set(cx, 0.10, sz * (BUCKET_HALF_Z + t * 0.4));
      side.castShadow = true;
      localRot.add(side);
      const strap = new THREE.Mesh(
        new THREE.BoxGeometry((BUCKET_HALF_W + t) * 2.04, 0.045, 0.025),
        ironMat
      );
      strap.position.set(cx, -0.05, sz * (BUCKET_HALF_Z + t));
      localRot.add(strap);
    }
    // Hinge arm + gleaming bronze pivot pin boss!
    const hArm = new THREE.Mesh(new THREE.BoxGeometry(cx, 0.08, 0.62), ironMat);
    hArm.position.set(cx * 0.45, -0.02, 0);
    localRot.add(hArm);
    const hPin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.78, 10), brassMat);
    hPin.rotation.x = Math.PI / 2;
    localRot.add(hPin);

    // Front brass trigger lug roller colliding with 枢衡
    const lugStem = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, LUG_WORLD_Z - BUCKET_HALF_Z, 8), ironMat);
    lugStem.rotation.x = Math.PI / 2;
    lugStem.position.set(LUG_LOCAL_X, LUG_LOCAL_Y, (LUG_WORLD_Z + BUCKET_HALF_Z) * 0.5);
    localRot.add(lugStem);
    const lugBall = new THREE.Mesh(new THREE.SphereGeometry(LUG_RADIUS, 12, 10), brassMat);
    lugBall.position.set(LUG_LOCAL_X, LUG_LOCAL_Y, LUG_WORLD_Z);
    localRot.add(lugBall);

    root.add(bBodyGrp);
    bucketGroups.push(bBodyGrp);
  }

  // (c) Lower Balance Lever (枢衡)
  const lowerLeverGroup = new THREE.Group();
  const lBeam = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.12, 0.12), lowerLeverWoodMat);
  lBeam.position.set(-0.14, 0, 0);
  lBeam.castShadow = true;
  lowerLeverGroup.add(lBeam);
  // Brass roller pin on left tip
  const rollerMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 16), brassMat);
  rollerMesh.rotation.x = Math.PI / 2;
  rollerMesh.position.set(LOWER_PAD_LOCAL_X, -0.085, 0);
  lowerLeverGroup.add(rollerMesh);
  // Tie-rod bottom pin collar
  const lRodPin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 10), bronzeMat);
  lRodPin.rotation.x = Math.PI / 2;
  lRodPin.position.set(LOWER_ROD_LOCAL_X, 0, 0);
  lowerLeverGroup.add(lRodPin);
  // Ornate bronze counterweight (权) on right arm
  const cwWeight = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.20, 0.34, 14), bronzeMat);
  cwWeight.position.set(LOWER_CW_LOCAL_X, -0.14, 0);
  cwWeight.castShadow = true;
  lowerLeverGroup.add(cwWeight);
  const cwRing = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.022, 6, 12), brassMat);
  cwRing.position.set(LOWER_CW_LOCAL_X, 0.05, 0);
  lowerLeverGroup.add(cwRing);
  root.add(lowerLeverGroup);

  // (d) Upper Balance Lever (天衡) & 天锁
  const upperLeverGroup = new THREE.Group();
  const uCenter = (UPPER_LOCK_LOCAL_X + UPPER_ROD_LOCAL_X) * 0.5;
  const uHalf = (UPPER_ROD_LOCAL_X - UPPER_LOCK_LOCAL_X) * 0.5 + 0.1;
  const uBeam = new THREE.Mesh(new THREE.BoxGeometry(uHalf * 2, 0.13, 0.12), upperLeverWoodMat);
  uBeam.position.set(uCenter, 0, 0);
  uBeam.castShadow = true;
  upperLeverGroup.add(uBeam);
  // Subtle counterweight cylinder
  const uCW = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.20, 12), bronzeMat);
  uCW.rotation.x = Math.PI / 2;
  uCW.position.set(UPPER_CW_LOCAL_X * -0.5, 0, 0);
  upperLeverGroup.add(uCW);
  // 天锁 arm + gleaming brass stop shoe reaching back to z = PEG_Z
  const lockArm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, Math.abs(PEG_Z - UPPER_LEVER_Z) + 0.16), ironMat);
  lockArm.position.set(UPPER_LOCK_LOCAL_X + 0.092, LOCK_Y_AT_REST - UPPER_PIVOT_Y, (PEG_Z - UPPER_LEVER_Z) * 0.5);
  upperLeverGroup.add(lockArm);
  const lockShoeMesh = new THREE.Mesh(
    new THREE.BoxGeometry(LOCK_SHOE_HALF_X * 2, LOCK_SHOE_HALF_Y * 2, LOCK_SHOE_HALF_Z * 2),
    lockBrassMat
  );
  lockShoeMesh.position.set(UPPER_LOCK_LOCAL_X + 0.092, LOCK_Y_AT_REST - UPPER_PIVOT_Y, PEG_Z - UPPER_LEVER_Z);
  lockShoeMesh.castShadow = true;
  upperLeverGroup.add(lockShoeMesh);
  root.add(upperLeverGroup);

  // (e) Vertical Tie-Rod (天关)
  const rodLen = UPPER_PIVOT_Y - LOWER_PIVOT_Y;
  const tieRodGroup = new THREE.Group();
  const rodMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, rodLen, 10), tieRodBrassMat);
  rodMesh.castShadow = true;
  tieRodGroup.add(rodMesh);
  for (const ry of [-rodLen * 0.5, rodLen * 0.5]) {
    const eye = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.022, 6, 12), bronzeMat);
    eye.position.y = ry;
    tieRodGroup.add(eye);
  }
  root.add(tieRodGroup);

  // (f) Backstop Pawl (反掣)
  const backstopGroup = new THREE.Group();
  const pawlDir = BACKSTOP_ANGLE + Math.PI + 1.05;
  const bsMesh = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.064, 0.14), bronzeMat);
  bsMesh.position.set(Math.cos(pawlDir) * 0.25, Math.sin(pawlDir) * 0.25, 0);
  bsMesh.rotation.z = pawlDir;
  backstopGroup.add(bsMesh);
  root.add(backstopGroup);

  // (g) Tall Central Vertical Shaft (天柱) + Pinion + Cams + 12 Puppets + Top Gear!
  const shaftGroup = new THREE.Group();
  const shaftPole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.19, SHAFT_Y_MAX - SHAFT_Y_MIN, 8),
    shaftWoodMat
  );
  shaftPole.position.y = (SHAFT_Y_MAX + SHAFT_Y_MIN) * 0.5;
  shaftPole.castShadow = true;
  shaftGroup.add(shaftPole);
  // Decorative bronze bearing collars along 天柱
  for (const cy of [1.2, 4.4, 7.1, 9.6]) {
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 12), bronzeMat);
    collar.position.y = cy;
    shaftGroup.add(collar);
  }

  // Horizontal Pinion Wheel (平轮) at PINION_Y = 2.43
  const pinionRing = new THREE.Mesh(new THREE.TorusGeometry(GEAR_RADIUS, 0.064, 10, 36), bronzeMat);
  pinionRing.rotation.x = Math.PI / 2;
  pinionRing.position.y = PINION_Y - 0.11;
  pinionRing.castShadow = true;
  shaftGroup.add(pinionRing);
  for (let i = 0; i < GEAR_TEETH; i++) {
    const a = i * STEP_ANGLE - (6 * Math.PI) / 180;
    const px = Math.sin(a) * GEAR_RADIUS;
    const pz = Math.cos(a) * GEAR_RADIUS;
    const pSpoke = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.07, GEAR_RADIUS), woodMat);
    pSpoke.position.set(px * 0.5, PINION_Y - 0.11, pz * 0.5);
    pSpoke.rotation.y = a;
    shaftGroup.add(pSpoke);
    const pTooth = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.16, 10), gearBrassMat);
    pTooth.position.set(px, PINION_Y, pz);
    pTooth.castShadow = true;
    shaftGroup.add(pTooth);
  }

  // 12 Cam Trigger Pins (拨齿) at CAM_Y = 8.38
  const camDisc = new THREE.Mesh(new THREE.CylinderGeometry(CAM_RADIUS + 0.06, CAM_RADIUS + 0.06, 0.07, 24), woodMat);
  camDisc.position.y = CAM_Y - 0.22;
  shaftGroup.add(camDisc);
  for (let i = 0; i < N_BUCKETS; i++) {
    const a = i * STEP_ANGLE + (15 * Math.PI) / 180;
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.16, 8), gearBrassMat);
    pin.position.set(Math.sin(a) * CAM_RADIUS, CAM_Y - 0.12, Math.cos(a) * CAM_RADIUS);
    shaftGroup.add(pin);
  }

  // Puppet Carousel (昼夜机轮) carrying 12 司辰木人 figurines!
  const carouselDisc = new THREE.Mesh(new THREE.CylinderGeometry(PUPPET_RADIUS + 0.18, PUPPET_RADIUS + 0.22, 0.12, 24), lacquerMat);
  carouselDisc.position.y = PUPPET_WHEEL_Y - 0.56;
  carouselDisc.castShadow = true;
  shaftGroup.add(carouselDisc);
  const puppetTrim = new THREE.Mesh(new THREE.TorusGeometry(PUPPET_RADIUS + 0.20, 0.03, 6, 28), brassMat);
  puppetTrim.rotation.x = Math.PI / 2;
  puppetTrim.position.y = PUPPET_WHEEL_Y - 0.50;
  shaftGroup.add(puppetTrim);

  const puppetMaterials: THREE.Material[] = [];
  for (let i = 0; i < N_BUCKETS; i++) {
    const a = i * STEP_ANGLE;
    const pup = makePuppet(i, tex.shichenMaps[i], puppetSkinMat, hatMat, brassMat);
    pup.position.set(Math.sin(a) * PUPPET_RADIUS, PUPPET_WHEEL_Y - 0.50, Math.cos(a) * PUPPET_RADIUS);
    pup.rotation.y = a;
    shaftGroup.add(pup);
    pup.traverse((c) => {
      if (c instanceof THREE.Mesh && c.material instanceof THREE.MeshStandardMaterial) {
        puppetMaterials.push(c.material);
      }
    });
  }

  // Top Pinion Ring at GLOBE_GEAR_Y = 10.72 meshing with Celestial Globe!
  const topGearR = 0.62;
  const topRing = new THREE.Mesh(new THREE.TorusGeometry(topGearR, 0.04, 8, 28), bronzeMat);
  topRing.rotation.x = Math.PI / 2;
  topRing.position.y = GLOBE_GEAR_Y - 0.08;
  shaftGroup.add(topRing);
  for (let i = 0; i < GEAR_TEETH; i++) {
    const a = i * STEP_ANGLE;
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.22, 8), gearBrassMat);
    pin.position.set(Math.sin(a) * topGearR, GLOBE_GEAR_Y, Math.cos(a) * topGearR);
    shaftGroup.add(pin);
  }
  root.add(shaftGroup);

  // (h) Hanging Bronze Bell (青铜大钟) — bottom-to-top profile so normals face cleanly OUTWARD + DoubleSide!
  const bellGroup = new THREE.Group();
  bellBronzeMat.side = THREE.DoubleSide;
  const bellPts = [
    new THREE.Vector2(0.28, -1.10),
    new THREE.Vector2(0.32, -1.08),
    new THREE.Vector2(0.295, -0.94),
    new THREE.Vector2(0.26, -0.74),
    new THREE.Vector2(0.225, -0.46),
    new THREE.Vector2(0.185, -0.22),
    new THREE.Vector2(0.135, -0.06),
    new THREE.Vector2(0.05, 0.0),
  ];
  const bellMesh = new THREE.Mesh(new THREE.LatheGeometry(bellPts, 28), bellBronzeMat);
  bellMesh.castShadow = true;
  bellGroup.add(bellMesh);
  for (const ry of [-0.52, -0.78, -1.00]) {
    const r = ry < -0.9 ? 0.305 : ry < -0.68 ? 0.265 : 0.232;
    const band = new THREE.Mesh(new THREE.TorusGeometry(r, 0.017, 6, 26), brassMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = ry;
    bellGroup.add(band);
  }
  const bellLoop = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.025, 8, 16), bronzeMat);
  bellLoop.position.y = -0.02;
  bellGroup.add(bellLoop);
  root.add(bellGroup);

  // (i) Bell Hammer (击钟锤)
  const bellHammerGroup = new THREE.Group();
  const bhStem = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.50, 8), woodMat);
  bhStem.position.set(0, -0.23, 0.1);
  bellHammerGroup.add(bhStem);
  const bhBall = new THREE.Mesh(new THREE.SphereGeometry(0.092, 12, 10), brassMat);
  bhBall.position.set(0, -0.46, 0.1);
  bellHammerGroup.add(bhBall);
  const bhTail = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.04, 0.04), ironMat);
  bhTail.position.set(-0.24, -0.54, -0.14);
  bellHammerGroup.add(bhTail);
  const bhTip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.08), brassMat);
  bhTip.position.set(-0.44, -0.58, -0.24);
  bellHammerGroup.add(bhTip);
  root.add(bellHammerGroup);

  // (j) Drum Hammer (鼓槌)
  const drumHammerGroup = new THREE.Group();
  const dhStem = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.50, 8), woodMat);
  dhStem.position.set(0, -0.23, 0.16);
  drumHammerGroup.add(dhStem);
  const dhBall = new THREE.Mesh(new THREE.SphereGeometry(0.092, 12, 10), lacquerMat);
  dhBall.position.set(0, -0.46, 0.16);
  drumHammerGroup.add(dhBall);
  const dhTail = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.04, 0.04), ironMat);
  dhTail.position.set(0.24, -0.54, -0.12);
  drumHammerGroup.add(dhTail);
  const dhTip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.08), brassMat);
  dhTip.position.set(0.44, -0.58, -0.24);
  drumHammerGroup.add(dhTip);
  root.add(drumHammerGroup);

  // (k) Celestial Globe (浑象) with star map + gold equatorial/ecliptic rings + base gear ring!
  const globeGroup = new THREE.Group();
  const globeBall = new THREE.Mesh(new THREE.SphereGeometry(GLOBE_RADIUS, 32, 24), starGlobeMat);
  globeBall.castShadow = true;
  globeGroup.add(globeBall);
  const eqBand = new THREE.Mesh(new THREE.TorusGeometry(GLOBE_RADIUS + 0.025, 0.024, 8, 40), brassMat);
  eqBand.rotation.x = Math.PI / 2;
  globeGroup.add(eqBand);
  const ecBand = new THREE.Mesh(new THREE.TorusGeometry(GLOBE_RADIUS + 0.03, 0.018, 8, 40), lacquerMat);
  ecBand.rotation.set(Math.PI / 2 + 0.41, 0, 0);
  globeGroup.add(ecBand);
  const gStem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.15, 10), bronzeMat);
  gStem.position.y = -0.62;
  globeGroup.add(gStem);
  const gRing = new THREE.Mesh(new THREE.TorusGeometry(topGearR, 0.036, 8, 28), bronzeMat);
  gRing.rotation.x = Math.PI / 2;
  gRing.position.y = GLOBE_GEAR_Y - GLOBE_Y + 0.12;
  globeGroup.add(gRing);
  for (let i = 0; i < GEAR_TEETH; i++) {
    const a = i * STEP_ANGLE - (10 * Math.PI) / 180;
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.24, 8), gearBrassMat);
    pin.position.set(Math.sin(a) * topGearR, GLOBE_GEAR_Y - GLOBE_Y, Math.cos(a) * topGearR);
    globeGroup.add(pin);
  }
  root.add(globeGroup);

  // Static brass horizon cradle around celestial globe
  const gCradle = new THREE.Mesh(new THREE.TorusGeometry(GLOBE_RADIUS + 0.13, 0.038, 8, 40), bronzeMat);
  gCradle.rotation.x = Math.PI / 2;
  gCradle.position.set(GLOBE_X, GLOBE_Y, GLOBE_Z);
  root.add(gCradle);

  // ------------------------------------------------------------------
  // 6. WATER DROPLETS (SINGLE INSTANCED MESH) + SOUND RIPPLES
  // ------------------------------------------------------------------
  const MAX_DROPLETS = 240;
  const dropGeo = new THREE.SphereGeometry(WATER_RADIUS * 1.14, 10, 8);
  const dropInst = new THREE.InstancedMesh(dropGeo, dropletMat, MAX_DROPLETS);
  dropInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  dropInst.frustumCulled = false;
  root.add(dropInst);

  // Expanding golden ripple rings for bell strikes, drum strikes & escapement lock catches
  const ripples: SoundRipple[] = [];
  for (let i = 0; i < 6; i++) {
    const rm = new THREE.MeshBasicMaterial({
      color: 0xf6cf78,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const rMesh = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.36, 32), rm);
    rMesh.visible = false;
    root.add(rMesh);
    ripples.push({ mesh: rMesh, mat: rm, age: 0, maxAge: 1.0, active: false });
  }

  // Highlightable material registry (subtle warm emissive cue guiding the viewer's eye!)
  const highlights: HighlightTargets = {
    spout: [spoutMat, celadonMat],
    bucket: [bucketWoodMat],
    lowerLever: [lowerLeverWoodMat],
    tieRod: [tieRodBrassMat],
    upperLever: [upperLeverWoodMat],
    lock: [lockBrassMat],
    gears: [gearBrassMat],
    shaft: [shaftWoodMat],
    puppets: [brassMat],
    bell: [bellBronzeMat],
    globe: [starGlobeMat],
  };

  const baseEmissive = new Map<THREE.Material, { color: number; intensity: number }>();
  for (const list of Object.values(highlights)) {
    for (const m of list) {
      if (m instanceof THREE.MeshStandardMaterial && !baseEmissive.has(m)) {
        baseEmissive.set(m, { color: m.emissive.getHex(), intensity: m.emissiveIntensity });
      }
    }
  }

  const dummy = new THREE.Object3D();
  let animClock = 0;

  return {
    root,
    highlights,
    spawnRipple(x, y, z, colorHex = 0xf6cf78, size = 1.0) {
      const slot = ripples.find((r) => !r.active) ?? ripples[0];
      slot.active = true;
      slot.age = 0;
      slot.maxAge = 1.15;
      slot.mesh.visible = true;
      slot.mesh.position.set(x, y, z + 0.36);
      slot.mesh.scale.setScalar(0.35 * size);
      slot.mat.color.setHex(colorHex);
      slot.mat.opacity = 0.85;
    },
    setHighlight(key, strength) {
      for (const [m, base] of baseEmissive.entries()) {
        if (m instanceof THREE.MeshStandardMaterial) {
          m.emissive.setHex(base.color);
          m.emissiveIntensity = base.intensity;
        }
      }
      if (!key || strength <= 0) return;
      for (const m of highlights[key]) {
        if (m instanceof THREE.MeshStandardMaterial) {
          if (key === "globe") {
            // Preserve the celestial globe's deep-indigo star map jewel tone!
            m.emissive.setHex(0x234378);
            m.emissiveIntensity = 0.48 + 0.22 * strength;
          } else {
            m.emissive.setHex(0xffbe55);
            m.emissiveIntensity = 0.12 + 0.36 * strength;
          }
        }
      }
    },
    update(snap, dt) {
      animClock += dt;
      applyPose(wheelGroup, snap.wheel);
      for (let i = 0; i < N_BUCKETS; i++) {
        applyPose(bucketGroups[i], snap.buckets[i]);
      }
      applyPose(lowerLeverGroup, snap.lowerLever);
      applyPose(upperLeverGroup, snap.upperLever);
      applyPose(tieRodGroup, snap.tieRod);
      applyPose(backstopGroup, snap.backstop);
      applyPose(shaftGroup, snap.shaft);
      applyPose(bellGroup, snap.bell);
      applyPose(bellHammerGroup, snap.bellHammer);
      applyPose(drumHammerGroup, snap.drumHammer);
      applyPose(globeGroup, snap.globe);

      // Update water droplets in one single draw call
      for (let i = 0; i < MAX_DROPLETS; i++) {
        const w = snap.water[i];
        if (!w || !w.active) {
          dummy.position.set(0, -100, 0);
          dummy.scale.setScalar(0.001);
        } else {
          dummy.position.set(w.x, w.y, w.z);
          // Slightly stretch mid-air falling drops for fluid stream beauty!
          const falling = w.y > 3.85 && w.x > 1.5;
          dummy.scale.set(falling ? 0.88 : 1.0, falling ? 1.38 : 0.92, falling ? 0.88 : 1.0);
        }
        dummy.updateMatrix();
        dropInst.setMatrixAt(i, dummy.matrix);
      }
      dropInst.instanceMatrix.needsUpdate = true;

      // Subtle living shimmer on basin surface & tank water & palace lanterns
      basinWaterSurface.position.y = BASIN_FLOOR_Y + 0.17 + Math.sin(animClock * 2.3) * 0.014;
      tankWater.position.y = TANK_Y - 0.02 + Math.sin(animClock * 1.8) * 0.008;
      for (let i = 0; i < lanternGlows.length; i++) {
        lanternGlows[i].material.opacity = 0.56 + Math.sin(animClock * 3.1 + i * 1.7) * 0.08;
      }

      // Update expanding sound ripples
      for (const r of ripples) {
        if (!r.active) continue;
        r.age += dt;
        const p = r.age / r.maxAge;
        if (p >= 1) {
          r.active = false;
          r.mesh.visible = false;
        } else {
          r.mesh.scale.setScalar(0.35 + p * 3.2);
          r.mat.opacity = (1 - p) * (1 - p) * 0.82;
        }
      }
    },
    dispose() {
      scene.remove(root);
    },
  };
}

function goldOrBronze(m: THREE.Material): THREE.Material {
  return m;
}
