import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const PALETTE = {
  wood: 0x5b3426,
  woodLight: 0x8b5738,
  woodDark: 0x2d1c18,
  red: 0x7d352b,
  bronze: 0xa87536,
  bronzeLight: 0xd8aa5d,
  bronzeDark: 0x503a24,
  stone: 0x62645d,
  stoneDark: 0x303a39,
  roof: 0x243b3d,
  roofLight: 0x365356,
  water: 0x4cc7cf,
  paper: 0xe9d8ae,
};

function seeded(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function canvasTexture(kind) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const rand = seeded(kind === 'wood' ? 19 : 73);
  if (kind === 'wood') {
    ctx.fillStyle = '#765038';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 150; i++) {
      const y = rand() * 256;
      ctx.strokeStyle = `rgba(${35 + rand() * 35},${18 + rand() * 20},${12 + rand() * 15},${.05 + rand() * .16})`;
      ctx.lineWidth = .4 + rand() * 1.6;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= 256; x += 16) ctx.lineTo(x, y + Math.sin(x * .04 + i) * (1 + rand() * 2));
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#77786e';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2400; i++) {
      const v = 60 + Math.floor(rand() * 100);
      ctx.fillStyle = `rgba(${v},${v + 2},${v - 4},${.05 + rand() * .12})`;
      const r = .4 + rand() * 2.2;
      ctx.fillRect(rand() * 256, rand() * 256, r, r);
    }
    ctx.strokeStyle = 'rgba(30,35,32,.2)';
    ctx.lineWidth = 2;
    for (let y = 0; y <= 256; y += 64) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
    }
    for (let x = 0; x <= 256; x += 86) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createMaterials(headless = false) {
  const woodTex = canvasTexture('wood');
  const stoneTex = canvasTexture('stone');
  const standard = (color, roughness = .65, metalness = 0, extra = {}) => headless
    ? new THREE.MeshLambertMaterial({ color, ...extra })
    : new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  return {
    wood: standard(0x9a6b4a, .78, 0, { map: woodTex }),
    woodDark: standard(0x493026, .86, 0, { map: woodTex }),
    woodLight: standard(0xb47b50, .74, 0, { map: woodTex }),
    red: standard(0x7c382e, .72),
    redDark: standard(0x48241f, .8),
    bronze: standard(PALETTE.bronze, .34, .78),
    bronzeLight: standard(PALETTE.bronzeLight, .28, .82),
    bronzeDark: standard(PALETTE.bronzeDark, .48, .7),
    gold: standard(0xe2b96b, .25, .86, { emissive: 0x3a2107, emissiveIntensity: .22 }),
    stone: standard(0x8a8b7d, .92, 0, { map: stoneTex }),
    stoneDark: standard(0x4a5653, .95, 0, { map: stoneTex }),
    roof: standard(PALETTE.roof, .62, .18),
    roofEdge: standard(PALETTE.roofLight, .5, .25),
    water: headless
      ? new THREE.MeshBasicMaterial({ color: 0x53c9d0, transparent: true, opacity: .62 })
      : new THREE.MeshPhysicalMaterial({
        color: 0x53c9d0, roughness: .16, metalness: .05, transparent: true, opacity: .62,
        transmission: .18, thickness: .4, emissive: 0x0a4c54, emissiveIntensity: .32,
      }),
    waterBright: new THREE.MeshBasicMaterial({ color: 0xa9f5ef, transparent: true, opacity: .82 }),
    paper: standard(PALETTE.paper, .9),
    ink: standard(0x172426, .82),
    figure: standard(0xa56c43, .64),
    figureRed: standard(0x8b3b30, .7),
    black: standard(0x10191a, .7),
    glow: new THREE.MeshBasicMaterial({ color: 0xffd38a, transparent: true, opacity: .9 }),
  };
}

function mesh(geometry, material, parent, position = [0, 0, 0]) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(...position);
  object.castShadow = true;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

function box(parent, material, size, position = [0, 0, 0]) {
  return mesh(new THREE.BoxGeometry(...size), material, parent, position);
}

function cylinder(parent, material, top, bottom, height, position = [0, 0, 0], segments = 24) {
  return mesh(new THREE.CylinderGeometry(top, bottom, height, segments), material, parent, position);
}

function beamBetween(parent, material, a, b, radius = .05, segments = 8) {
  const start = new THREE.Vector3(...a);
  const end = new THREE.Vector3(...b);
  const direction = end.clone().sub(start);
  const object = cylinder(parent, material, radius, radius, direction.length(), [0, 0, 0], segments);
  object.position.copy(start.add(end).multiplyScalar(.5));
  object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return object;
}

function torus(parent, material, radius, tube, position = [0, 0, 0], radial = 8, tubular = 64) {
  return mesh(new THREE.TorusGeometry(radius, tube, radial, tubular), material, parent, position);
}

export function makeGear(radius, teeth, thickness, materials, axis = 'z') {
  const group = new THREE.Group();
  const rim = torus(group, materials.bronze, radius * .82, radius * .12, [0, 0, 0], 8, 48);
  const hub = cylinder(group, materials.bronzeDark, radius * .23, radius * .23, thickness * 1.45, [0, 0, 0], 20);
  const toothGeometry = new THREE.BoxGeometry(radius * .19, radius * .14, thickness);
  for (let i = 0; i < teeth; i++) {
    const angle = i / teeth * Math.PI * 2;
    const tooth = mesh(toothGeometry, i % 4 === 0 ? materials.bronzeLight : materials.bronze, group);
    tooth.position.set(Math.cos(angle) * radius * .91, Math.sin(angle) * radius * .91, 0);
    tooth.rotation.z = angle;
  }
  for (let i = 0; i < 6; i++) {
    const angle = i / 6 * Math.PI * 2;
    beamBetween(group, materials.bronzeDark,
      [Math.cos(angle) * radius * .18, Math.sin(angle) * radius * .18, 0],
      [Math.cos(angle) * radius * .74, Math.sin(angle) * radius * .74, 0], radius * .045, 6);
  }
  if (axis === 'z') {
    hub.rotation.x = Math.PI / 2;
  }
  // Gear artwork is authored in XY. Rotate the complete assembly for other axes.
  if (axis === 'y') group.rotation.x = -Math.PI / 2;
  if (axis === 'x') group.rotation.y = Math.PI / 2;
  return group;
}

export function makeWaterWheel(materials) {
  const group = new THREE.Group();
  for (const z of [-.32, .32]) {
    const rim = torus(group, materials.woodDark, 1.64, .11, [0, 0, z], 10, 64);
    rim.castShadow = true;
    torus(group, materials.bronzeDark, 1.76, .035, [0, 0, z], 6, 64);
  }
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    beamBetween(group, materials.wood,
      [Math.cos(a) * .18, Math.sin(a) * .18, -.32],
      [Math.cos(a) * 1.58, Math.sin(a) * 1.58, -.32], .065, 6);
    beamBetween(group, materials.wood,
      [Math.cos(a) * .18, Math.sin(a) * .18, .32],
      [Math.cos(a) * 1.58, Math.sin(a) * 1.58, .32], .065, 6);
    const paddle = box(group, i % 3 === 0 ? materials.bronzeDark : materials.woodLight ?? materials.wood,
      [.48, .12, .78], [Math.cos(a) * 1.68, Math.sin(a) * 1.68, 0]);
    paddle.rotation.z = a + .22;
  }
  cylinder(group, materials.bronze, .24, .24, 1.05, [0, 0, 0], 24).rotation.x = Math.PI / 2;
  return group;
}

function roofPanel(width, depth, rise, side, materials) {
  const segments = 12;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const halfWidth = THREE.MathUtils.lerp(width * .18, width * .5, t);
    const y = rise * (1 - t) + Math.pow(t, 7) * rise * .28;
    const z = depth * .5 * t;
    for (let j = 0; j <= 1; j++) {
      const x = (j * 2 - 1) * halfWidth;
      if (side < 2) positions.push(x, y, side === 0 ? z : -z);
      else positions.push(side === 2 ? z : -z, y, x);
      uvs.push(j, t);
    }
  }
  for (let i = 0; i < segments; i++) {
    const a = i * 2;
    indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const panel = mesh(geometry, materials.roof, new THREE.Group());
  return panel;
}

function addRoof(parent, materials, y, width, depth, rise) {
  const roof = new THREE.Group();
  roof.position.y = y;
  parent.add(roof);
  for (let side = 0; side < 4; side++) {
    const panel = roofPanel(width, depth, rise, side, materials);
    roof.add(panel);
    const edge = new THREE.Group();
    roof.add(edge);
    const halfWidth = width * .5;
    const halfDepth = depth * .5;
    const yEdge = rise * .28;
    if (side < 2) {
      beamBetween(edge, materials.roofEdge,
        [-halfWidth, yEdge, side === 0 ? halfDepth : -halfDepth],
        [halfWidth, yEdge, side === 0 ? halfDepth : -halfDepth], .07, 6);
      for (let i = 0; i <= 16; i++) {
        const x = THREE.MathUtils.lerp(-halfWidth, halfWidth, i / 16);
        const cornerLift = Math.pow(Math.abs(x) / halfWidth, 7) * rise * .22;
        const cap = cylinder(edge, materials.roofEdge, .035, .035, .16,
          [x, yEdge + cornerLift, side === 0 ? halfDepth : -halfDepth], 6);
        cap.rotation.x = Math.PI / 2;
      }
    } else {
      beamBetween(edge, materials.roofEdge,
        [side === 2 ? halfDepth : -halfDepth, yEdge, -halfWidth],
        [side === 2 ? halfDepth : -halfDepth, yEdge, halfWidth], .07, 6);
    }
  }
  cylinder(roof, materials.bronzeDark, .09, .14, .55, [0, rise + .2, 0], 10);
  mesh(new THREE.SphereGeometry(.13, 12, 8), materials.gold, roof, [0, rise + .52, 0]);
  return roof;
}

function addLattice(parent, materials, y, width, depth, height, bays = 5) {
  const frame = new THREE.Group();
  parent.add(frame);
  for (const z of [-depth / 2, depth / 2]) {
    box(frame, materials.woodDark, [width + .18, .16, .16], [0, y, z]);
    box(frame, materials.woodDark, [width + .18, .16, .16], [0, y + height, z]);
    for (let i = 0; i <= bays; i++) {
      const x = THREE.MathUtils.lerp(-width / 2, width / 2, i / bays);
      box(frame, materials.red, [.12, height, .12], [x, y + height / 2, z]);
    }
    for (let row = 0; row < 3; row++) {
      const yy = y + height * (row + 1) / 4;
      box(frame, materials.wood, [width, .055, .075], [0, yy, z + .015]);
      for (let i = 0; i < bays * 3; i++) {
        const x = -width / 2 + (i + .5) * width / (bays * 3);
        beamBetween(frame, materials.wood,
          [x - .14, yy, z], [x + .14, yy + height / 4, z], .018, 4);
        beamBetween(frame, materials.wood,
          [x + .14, yy, z], [x - .14, yy + height / 4, z], .018, 4);
      }
    }
  }
  for (const x of [-width / 2, width / 2]) {
    box(frame, materials.woodDark, [.16, .16, depth], [x, y, 0]);
    box(frame, materials.woodDark, [.16, .16, depth], [x, y + height, 0]);
    for (let i = 0; i <= 3; i++) {
      const z = THREE.MathUtils.lerp(-depth / 2, depth / 2, i / 3);
      box(frame, materials.red, [.12, height, .12], [x, y + height / 2, z]);
    }
  }
  return frame;
}

function makeFigure(materials, robeMaterial = materials.figureRed) {
  const group = new THREE.Group();
  cylinder(group, robeMaterial, .16, .28, .68, [0, .45, 0], 12);
  mesh(new THREE.SphereGeometry(.16, 16, 12), materials.paper, group, [0, .96, 0]);
  cylinder(group, materials.black, .18, .2, .09, [0, 1.1, 0], 12);
  box(group, materials.black, [.34, .035, .18], [0, 1.15, 0]);
  const leftArm = new THREE.Group();
  leftArm.position.set(-.2, .75, 0);
  group.add(leftArm);
  beamBetween(leftArm, robeMaterial, [0, 0, 0], [-.16, -.35, .04], .065, 8);
  const rightArm = new THREE.Group();
  rightArm.position.set(.2, .75, 0);
  group.add(rightArm);
  beamBetween(rightArm, robeMaterial, [0, 0, 0], [.18, -.28, .05], .065, 8);
  mesh(new THREE.SphereGeometry(.06, 10, 8), materials.paper, rightArm, [.18, -.28, .05]);
  return { group, leftArm, rightArm };
}

function makeTabletMaterial() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#e9d8ae';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#9d3f31';
  ctx.lineWidth = 8;
  ctx.strokeRect(7, 7, 114, 114);
  ctx.fillStyle = '#3b2920';
  ctx.font = '76px "Noto Serif CJK SC", "Songti SC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('時', 64, 68);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshLambertMaterial({ map: texture });
}

function makeCelestialGlobe(materials) {
  const group = new THREE.Group();
  const sphere = mesh(new THREE.SphereGeometry(1.03, 32, 24), materials.ink, group);
  sphere.material = materials.ink.clone();
  sphere.material.color.set(0x18373b);
  sphere.material.metalness = .38;
  sphere.material.roughness = .42;
  for (let lat = -60; lat <= 60; lat += 30) {
    const ring = torus(group, materials.bronze, 1.045 * Math.cos(THREE.MathUtils.degToRad(lat)), .012,
      [0, 1.045 * Math.sin(THREE.MathUtils.degToRad(lat)), 0], 5, 48);
    ring.rotation.x = Math.PI / 2;
  }
  for (let lon = 0; lon < 180; lon += 30) {
    const ring = torus(group, materials.bronze, 1.045, .01, [0, 0, 0], 5, 48);
    ring.rotation.y = THREE.MathUtils.degToRad(lon);
  }
  const rand = seeded(1092);
  const starGeo = new THREE.BufferGeometry();
  const points = [];
  for (let i = 0; i < 90; i++) {
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    const r = 1.065;
    points.push(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  group.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
    color: 0xffdf9c, size: .035, sizeAttenuation: true, transparent: true, opacity: .9,
  })));
  const baseGear = makeGear(.58, 28, .12, materials, 'y');
  baseGear.position.y = -1.22;
  group.add(baseGear);
  return group;
}

function makeArmillary(materials) {
  const group = new THREE.Group();
  const rings = [
    { r: 1.38, tilt: [Math.PI / 2, 0, 0], mat: materials.bronzeLight },
    { r: 1.18, tilt: [0, Math.PI / 2, 0], mat: materials.bronze },
    { r: 1.02, tilt: [.55, .2, .35], mat: materials.gold },
  ];
  for (const spec of rings) {
    const ring = torus(group, spec.mat, spec.r, .035, [0, 0, 0], 8, 80);
    ring.rotation.set(...spec.tilt);
  }
  mesh(new THREE.SphereGeometry(.18, 16, 12), materials.gold, group);
  for (const axis of [[1.65, 0, 0], [-1.65, 0, 0], [0, 1.65, 0], [0, -1.65, 0]]) {
    cylinder(group, materials.bronzeDark, .055, .07, .28, axis, 10)
      .quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...axis).normalize());
  }
  return group;
}

function mergeGroup(root) {
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert();
  const buckets = new Map();
  const originals = [];
  root.traverse((object) => {
    if (!object.isMesh || Array.isArray(object.material)) return;
    const signature = `${object.material.uuid}:${Object.keys(object.geometry.attributes).sort().join(',')}:${!!object.geometry.index}`;
    if (!buckets.has(signature)) buckets.set(signature, { material: object.material, geometries: [] });
    const geometry = object.geometry.clone();
    geometry.applyMatrix4(inverse.clone().multiply(object.matrixWorld));
    buckets.get(signature).geometries.push(geometry);
    originals.push(object);
  });
  for (const object of originals) object.removeFromParent();
  for (const bucket of buckets.values()) {
    const merged = mergeGeometries(bucket.geometries, false);
    if (!merged) continue;
    const object = new THREE.Mesh(merged, bucket.material);
    object.castShadow = object.receiveShadow = true;
    root.add(object);
    for (const geometry of bucket.geometries) geometry.dispose();
  }
  return root;
}

function addStars(scene) {
  const rand = seeded(2026);
  const positions = [];
  const colors = [];
  for (let i = 0; i < 850; i++) {
    const radius = 45 + rand() * 35;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions.push(radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi) + 8, radius * Math.sin(phi) * Math.sin(theta));
    const warm = rand();
    colors.push(.55 + warm * .4, .68 + warm * .25, .78 + warm * .16);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  scene.add(new THREE.Points(geometry, new THREE.PointsMaterial({
    size: .11, vertexColors: true, transparent: true, opacity: .72, sizeAttenuation: true,
    depthWrite: false, fog: false,
  })));
}

function addGround(scene, materials) {
  const ground = new THREE.Group();
  scene.add(ground);
  cylinder(ground, materials.stoneDark, 8.2, 8.7, .5, [0, -.28, 0], 96);
  cylinder(ground, materials.stone, 7.3, 7.6, .32, [0, .08, 0], 96);
  cylinder(ground, materials.stoneDark, 5.4, 5.7, .22, [0, .31, 0], 96);
  const lineMaterial = new THREE.LineBasicMaterial({ color: 0x6e9a98, transparent: true, opacity: .2 });
  for (const radius of [9.5, 12.5, 16]) {
    const points = [];
    for (let i = 0; i <= 128; i++) {
      const a = i / 128 * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(a) * radius, -.01, Math.sin(a) * radius));
    }
    ground.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), lineMaterial));
  }
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    beamBetween(ground, materials.stoneDark,
      [Math.cos(a) * 7.5, .25, Math.sin(a) * 7.5],
      [Math.cos(a) * 8.05, .25, Math.sin(a) * 8.05], .025, 4);
  }
  const floor = mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshStandardMaterial({
    color: 0x071316, roughness: 1, metalness: 0,
  }), ground, [0, -.55, 0]);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  return ground;
}

export function createScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x071216);
  scene.fog = new THREE.FogExp2(0x071216, .018);
  const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, .1, 160);
  camera.position.set(14, 9.2, 19);
  const headless = /HeadlessChrome/i.test(navigator.userAgent);
  document.body.classList.toggle('headless', headless);
  const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#stage'), antialias: !headless, alpha: false,
    preserveDrawingBuffer: headless, powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(headless ? .5 : Math.min(devicePixelRatio, 1.65));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = !headless;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;

  const materials = createMaterials(headless);
  materials.roof.side = THREE.DoubleSide;
  addStars(scene);
  const ground = addGround(scene, materials);
  mergeGroup(ground);

  scene.add(new THREE.HemisphereLight(0x8fc7cc, 0x1b1410, headless ? .85 : 1.5));
  const key = new THREE.DirectionalLight(0xffd29a, headless ? 2.2 : 4.1);
  key.position.set(-7, 16, 10);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -12; key.shadow.camera.right = 12;
  key.shadow.camera.top = 17; key.shadow.camera.bottom = -5;
  key.shadow.camera.near = 1; key.shadow.camera.far = 42;
  key.shadow.bias = -.00025;
  key.shadow.normalBias = .035;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x65cbd3, headless ? 1.1 : 2.4);
  rim.position.set(8, 10, -9);
  scene.add(rim);
  const warmFill = new THREE.PointLight(0xffa85c, 24, 15, 2);
  warmFill.position.set(-2, 5.4, 4.2);
  if (!headless) scene.add(warmFill);
  const topGlow = new THREE.PointLight(0x8ce7e5, 18, 12, 2);
  topGlow.position.set(0, 11.2, 1.8);
  if (!headless) scene.add(topGlow);

  const structure = new THREE.Group();
  scene.add(structure);

  // Stone plinth and broad stair.
  box(structure, materials.stoneDark, [7.4, .65, 5.7], [0, .65, 0]);
  box(structure, materials.stone, [6.9, .22, 5.25], [0, 1.05, 0]);
  for (let i = 0; i < 5; i++) {
    box(structure, materials.stone, [2.5 - i * .12, .18, .55], [0, .25 + i * .17, 4.45 - i * .42]);
  }

  // Lower open mechanism chamber.
  for (const x of [-3.05, 3.05]) {
    for (const z of [-2.15, 2.15]) {
      cylinder(structure, materials.red, .15, .18, 4.85, [x, 3.45, z], 12);
      cylinder(structure, materials.bronzeDark, .22, .22, .12, [x, 1.08, z], 12);
    }
  }
  box(structure, materials.woodDark, [6.55, .28, 4.7], [0, 5.83, 0]);
  box(structure, materials.wood, [6.2, .12, 4.4], [0, 6.02, 0]);
  // The lower chamber is intentionally open: the power train must stay readable.
  box(structure, materials.woodDark, [5.9, 4.45, .08], [0, 3.42, -2.15]);
  for (const x of [-3.05, 3.05]) {
    box(structure, materials.woodDark, [.08, 4.45, 4.2], [x, 3.42, 0]);
  }

  // Middle reporting gallery.
  for (const x of [-2.75, 2.75]) {
    for (const z of [-1.95, 1.95]) {
      cylinder(structure, materials.red, .12, .15, 3.05, [x, 7.57, z], 12);
    }
  }
  box(structure, materials.woodDark, [6.0, .22, 4.45], [0, 9.15, 0]);
  addLattice(structure, materials, 6.08, 5.45, 3.85, 2.9, 5);
  for (let i = 0; i <= 12; i++) {
    const x = -2.6 + i * 5.2 / 12;
    box(structure, materials.red, [.055, .72, .055], [x, 6.52, 2.02]);
  }
  box(structure, materials.wood, [5.55, .08, .1], [0, 6.9, 2.02]);
  box(structure, materials.wood, [5.55, .06, .1], [0, 6.28, 2.02]);

  // Upper observing pavilion.
  for (const x of [-2.25, 2.25]) {
    for (const z of [-1.65, 1.65]) {
      cylinder(structure, materials.red, .105, .13, 2.85, [x, 10.78, z], 10);
    }
  }
  box(structure, materials.woodDark, [4.9, .18, 3.7], [0, 9.42, 0]);

  addRoof(structure, materials, 5.92, 7.8, 6.0, 1.05);
  addRoof(structure, materials, 9.28, 7.1, 5.55, 1.18);
  addRoof(structure, materials, 12.25, 6.3, 5.1, 1.45);
  mergeGroup(structure);

  const mechanism = createMechanism(scene, materials);
  return { scene, camera, renderer, materials, key, warmFill, topGlow, ...mechanism };
}

function createMechanism(scene, materials) {
  const mechanical = {};
  const fixtures = new THREE.Group();
  scene.add(fixtures);

  // Water supply: an elevated tank, a spout, and a return basin.
  box(fixtures, materials.stoneDark, [2.25, .24, 1.55], [-4.75, 5.52, -.25]);
  box(fixtures, materials.bronzeDark, [2.05, .68, .12], [-4.75, 5.91, -.94]);
  box(fixtures, materials.bronzeDark, [2.05, .68, .12], [-4.75, 5.91, .44]);
  box(fixtures, materials.bronzeDark, [.12, .68, 1.5], [-5.73, 5.91, -.25]);
  box(fixtures, materials.bronzeDark, [.12, .68, 1.5], [-3.77, 5.91, -.25]);
  const tankWater = box(fixtures, materials.water, [1.92, .05, 1.34], [-4.75, 6.19, -.25]);
  beamBetween(fixtures, materials.bronzeDark, [-5.28, 5.82, .05], [-5.28, 5.05, .05], .12, 12);
  beamBetween(fixtures, materials.bronze, [-5.28, 5.08, .05], [-5.08, 4.84, .05], .1, 12);
  box(fixtures, materials.stoneDark, [3.2, .34, 2.05], [-4.1, .52, 1.25]);
  const basinWater = box(fixtures, materials.water, [2.9, .045, 1.78], [-4.1, .72, 1.25]);
  for (const z of [.55, 1.95]) {
    beamBetween(fixtures, materials.woodDark, [-5.35, .72, z], [-2.85, .72, z], .1, 8);
    beamBetween(fixtures, materials.woodDark, [-4.1, .72, z], [-4.1, 2.6, z], .12, 8);
  }

  // Water wheel and its large driving gear share one physical axle.
  const wheel = makeWaterWheel(materials);
  wheel.position.set(-4.1, 2.6, 1.25);
  const gearA = makeGear(1.25, 36, .16, materials, 'z');
  gearA.position.z = -.62;
  wheel.add(gearA);
  mesh(new THREE.SphereGeometry(.09, 10, 8), materials.gold, wheel, [.28, 0, .3]);
  mergeGroup(wheel);
  scene.add(wheel);
  mechanical.wheel = wheel;

  const gearB = new THREE.Group();
  const bPinion = makeGear(.52, 16, .18, materials, 'z');
  const bWheel = makeGear(.92, 28, .18, materials, 'z');
  bWheel.position.z = .3;
  gearB.add(bPinion, bWheel);
  gearB.position.set(-2.5, 3.35, .63);
  mergeGroup(gearB);
  scene.add(gearB);
  mechanical.gearB = gearB;

  const gearC = new THREE.Group();
  const cPinion = makeGear(.48, 14, .18, materials, 'z');
  const cWheel = makeGear(.78, 24, .18, materials, 'z');
  cWheel.position.z = .3;
  gearC.add(cPinion, cWheel);
  gearC.position.set(-1.1, 3.35, .63);
  mergeGroup(gearC);
  scene.add(gearC);
  mechanical.gearC = gearC;

  const gearD = new THREE.Group();
  const dPinion = makeGear(.5, 14, .18, materials, 'z');
  const dWheel = makeGear(.68, 20, .18, materials, 'z');
  dWheel.position.z = .3;
  gearD.add(dPinion, dWheel);
  gearD.position.set(.18, 3.87, .63);
  mergeGroup(gearD);
  scene.add(gearD);
  mechanical.gearD = gearD;

  // Bearings make the power path readable.
  for (const [x, y] of [[-2.5, 3.35], [-1.1, 3.35], [.18, 3.87]]) {
    box(fixtures, materials.woodDark, [.26, .62, .28], [x, y - .45, .38]);
    cylinder(fixtures, materials.bronze, .16, .16, .22, [x, y, .42], 16).rotation.x = Math.PI / 2;
  }

  // The heavenly balance: beam, pointer, chains and two pans.
  const balance = new THREE.Group();
  box(balance, materials.gold, [2.35, .12, .16], [0, 0, 0]);
  cylinder(balance, materials.bronzeDark, .13, .13, .3, [0, 0, 0], 16).rotation.x = Math.PI / 2;
  beamBetween(balance, materials.bronzeLight, [0, 0, .04], [0, .55, .04], .025, 6);
  mesh(new THREE.SphereGeometry(.07, 10, 8), materials.gold, balance, [0, .6, .04]);
  for (const side of [-1, 1]) {
    const x = side * 1.08;
    for (const dz of [-.08, .08]) {
      beamBetween(balance, materials.bronzeDark, [x, -.03, dz], [x, -.62, dz], .012, 4);
    }
    const pan = cylinder(balance, materials.bronze, .3, .18, .1, [x, -.68, 0], 24);
    pan.rotation.z = side * .04;
  }
  balance.position.set(-3.15, 5.18, 1.32);
  mergeGroup(balance);

  const connectingRod = new THREE.Group();
  cylinder(connectingRod, materials.bronzeLight, .035, .035, 1, [0, 0, 0], 8);
  mesh(new THREE.SphereGeometry(.075, 10, 8), materials.bronzeDark, connectingRod, [0, -.5, 0]);
  mesh(new THREE.SphereGeometry(.075, 10, 8), materials.bronzeDark, connectingRod, [0, .5, 0]);
  mergeGroup(connectingRod);
  const rodDirection = new THREE.Vector3(-.67, -2.58, .23);
  connectingRod.scale.y = rodDirection.length();
  connectingRod.position.copy(rodDirection.clone().multiplyScalar(.5));
  connectingRod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), rodDirection.clone().normalize());
  balance.add(connectingRod);
  scene.add(balance);
  mechanical.balance = balance;
  mechanical.connectingRod = connectingRod;

  // Main vertical shaft with a crown gear, a twelve-hour drum and upper gear.
  const vertical = new THREE.Group();
  cylinder(vertical, materials.bronzeDark, .09, .09, 7.45, [0, 0, 0], 12);
  const crown = makeGear(.55, 24, .14, materials, 'y');
  crown.position.y = -2.68;
  vertical.add(crown);
  const drum = cylinder(vertical, materials.woodDark, .72, .72, 1.2, [0, -.05, 0], 32);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    const tablet = box(vertical, i % 3 === 0 ? materials.paper : materials.red,
      [.22, .48, .045], [Math.sin(a) * .735, -.05, Math.cos(a) * .735]);
    tablet.rotation.y = a;
  }
  const upperGear = makeGear(.54, 24, .14, materials, 'y');
  upperGear.position.y = 3.45;
  vertical.add(upperGear);
  vertical.position.set(1.2, 6.55, .45);
  mergeGroup(vertical);
  scene.add(vertical);
  mechanical.vertical = vertical;

  // Celestial globe, armillary sphere and fixed meridian support.
  const globe = makeCelestialGlobe(materials);
  globe.position.set(-.05, 8.15, .45);
  mergeGroup(globe);
  scene.add(globe);
  mechanical.globe = globe;

  const armillary = makeArmillary(materials);
  const armillaryGear = makeGear(.54, 24, .14, materials, 'y');
  armillaryGear.position.y = -1.5;
  armillary.add(armillaryGear);
  armillary.position.set(-.05, 11.1, .45);
  mergeGroup(armillary);
  scene.add(armillary);
  mechanical.armillary = armillary;

  const fixedMeridian = torus(fixtures, materials.bronzeDark, 1.7, .055, [-.05, 11.1, .45], 8, 80);
  fixedMeridian.rotation.y = Math.PI / 2;
  for (const x of [-1.78, 1.68]) {
    beamBetween(fixtures, materials.bronzeDark, [x, 9.45, .45], [x, 11.1, .45], .07, 8);
  }

  // Five timekeepers; three arms are independent rigid bodies driven by the main cam.
  const figurePositions = [-2.15, -1.08, 0, 1.08, 2.15];
  const figures = [];
  const tabletMaterial = makeTabletMaterial();
  for (let i = 0; i < figurePositions.length; i++) {
    const figure = makeFigure(materials, i % 2 ? materials.figure : materials.figureRed);
    figure.group.position.set(figurePositions[i], 6.08, 2.32);
    scene.add(figure.group);
    if (i === 1 || i === 2 || i === 3) {
      if (i === 2) {
        const tablet = mesh(new THREE.BoxGeometry(.34, .27, .035), tabletMaterial, figure.rightArm, [.18, -.3, .1]);
        tablet.rotation.z = -.08;
      }
      const shoulder = figure.group.position.clone().add(new THREE.Vector3(.2, .75, 0));
      figure.rightArm.removeFromParent();
      figure.rightArm.position.copy(shoulder);
      scene.add(figure.rightArm);
      if (i === 1) mechanical.drumArm = figure.rightArm;
      else if (i === 2) mechanical.tabletArm = figure.rightArm;
      else mechanical.bellArm = figure.rightArm;
    }
    figures.push(figure);
  }
  mechanical.figures = figures;

  const bellStand = new THREE.Group();
  bellStand.position.set(2.55, 6.08, 2.35);
  box(bellStand, materials.woodDark, [.12, 1.65, .12], [-.42, .82, 0]);
  box(bellStand, materials.woodDark, [.12, 1.65, .12], [.42, .82, 0]);
  box(bellStand, materials.woodDark, [1.02, .12, .14], [0, 1.63, 0]);
  const bellProfile = [
    new THREE.Vector2(.08, 1.5), new THREE.Vector2(.17, 1.43), new THREE.Vector2(.24, 1.25),
    new THREE.Vector2(.28, 1.05), new THREE.Vector2(.38, .84), new THREE.Vector2(.43, .78),
  ];
  mesh(new THREE.LatheGeometry(bellProfile, 32), materials.bronze, bellStand);
  mergeGroup(bellStand);
  scene.add(bellStand);

  const drumStand = new THREE.Group();
  drumStand.position.set(-2.55, 6.08, 2.35);
  box(drumStand, materials.woodDark, [.1, .8, .1], [-.35, .4, 0]);
  box(drumStand, materials.woodDark, [.1, .8, .1], [.35, .4, 0]);
  const drumBody = cylinder(drumStand, materials.red, .38, .38, .55, [0, .66, 0], 28);
  drumBody.rotation.z = Math.PI / 2;
  for (const x of [-.29, .29]) {
    const skin = cylinder(drumStand, materials.paper, .39, .39, .025, [x, .66, 0], 28);
    skin.rotation.z = Math.PI / 2;
  }
  mergeGroup(drumStand);
  scene.add(drumStand);

  // Tiny cams rotate with the main shaft and visibly meet the followers.
  const camWheel = makeGear(.34, 10, .1, materials, 'z');
  camWheel.position.set(0, 0, .4);
  mergeGroup(camWheel);
  gearD.add(camWheel);
  mechanical.camWheel = camWheel;

  mergeGroup(fixtures);
  return {
    mechanical,
    water: { tankWater, basinWater },
    anchors: {
      wheel: new THREE.Vector3(-4.1, 3.65, 1.9),
      balance: new THREE.Vector3(-3.15, 5.85, 1.65),
      gears: new THREE.Vector3(-.8, 4.25, 1.35),
      globe: new THREE.Vector3(-.05, 8.75, 1.35),
      armillary: new THREE.Vector3(-.05, 12.0, 1.25),
      report: new THREE.Vector3(.1, 7.15, 2.85),
    },
  };
}
