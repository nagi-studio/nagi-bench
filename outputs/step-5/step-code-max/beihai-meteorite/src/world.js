import * as THREE from 'three';
import { buildVoxelGeometry, voxelSphere, voxelMaterial } from '@agentbench/voxel-kit';

export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const ease = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const hash = (x, y = 0, z = 0) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return n - Math.floor(n);
};

const materialCache = new Map();
export function material(color, options = {}) {
  const { map, ...rest } = options;
  const key = `${color}-${map?.uuid ?? 'nomap'}-${JSON.stringify(rest)}`;
  if (!materialCache.has(key)) materialCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.86, metalness: 0.05, ...options }));
  return materialCache.get(key);
}

export function addBox(parent, size, position, color, options = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), options.basic ? new THREE.MeshBasicMaterial({ color }) : material(color, options.material));
  mesh.position.set(...position);
  mesh.castShadow = options.castShadow ?? true;
  mesh.receiveShadow = options.receiveShadow ?? true;
  if (options.rotation) mesh.rotation.set(...options.rotation);
  parent.add(mesh);
  return mesh;
}

export function addVoxel(parent, geometry, position = [0, 0, 0], options = {}) {
  const mesh = new THREE.Mesh(geometry, options.material ?? voxelMaterial({ roughness: options.roughness ?? 0.9, metalness: options.metalness ?? 0.08 }));
  mesh.position.set(...position);
  mesh.castShadow = options.castShadow ?? true;
  mesh.receiveShadow = options.receiveShadow ?? true;
  parent.add(mesh);
  return mesh;
}

export function canvasTexture(draw, size = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  draw(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  return texture;
}

export function panelTexture(base = '#17252d', accent = '#6f9aa7', label = '') {
  return canvasTexture((ctx, s) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 8) for (let x = 0; x < s; x += 8) {
      const n = hash(x, y);
      ctx.fillStyle = n > 0.72 ? '#ffffff0b' : '#00000012';
      ctx.fillRect(x, y, 8, 8);
    }
    ctx.strokeStyle = accent; ctx.lineWidth = 2; ctx.strokeRect(6, 6, s - 12, s - 12);
    ctx.fillStyle = accent;
    for (let i = 0; i < 5; i++) ctx.fillRect(14, 16 + i * 10, 18 + (i % 3) * 12, 3);
    ctx.fillStyle = '#d0b36f'; ctx.fillRect(s - 34, 16, 18, 4); ctx.fillRect(s - 34, 24, 10, 4);
    if (label) { ctx.fillStyle = '#dce6e5'; ctx.font = '10px monospace'; ctx.fillText(label, 14, s - 16); }
  });
}

export function makeStars(count = 1600, radius = 230) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = hash(i, 1) * 2 - 1;
    const theta = hash(i, 2) * TAU;
    const r = radius * (0.7 + hash(i, 3) * 0.3);
    const s = Math.sqrt(1 - u * u);
    positions[i * 3] = r * s * Math.cos(theta);
    positions[i * 3 + 1] = r * u;
    positions[i * 3 + 2] = r * s * Math.sin(theta);
    const c = new THREE.Color().setHSL(0.53 + hash(i, 4) * 0.12, 0.08 + hash(i, 5) * 0.25, 0.55 + hash(i, 6) * 0.4);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return new THREE.Points(geometry, new THREE.PointsMaterial({ size: 0.38, vertexColors: true, sizeAttenuation: true, transparent: true, opacity: 0.8, depthWrite: false }));
}

export function makeEarth(radius = 10) {
  const group = new THREE.Group();
  const geometry = voxelSphere(24, (x, y, z, d) => {
    const n = Math.sin(x * 0.42 + Math.sin(z * 0.31) * 2) + Math.cos(z * 0.39 + y * 0.24) + Math.sin((x + z) * 0.19);
    const cloud = Math.sin(x * 0.72 + z * 0.27) + Math.cos(y * 0.61 - z * 0.33);
    if (cloud > 1.35) return 0xc9d9d6;
    if (n > 0.8) return 0x647a61;
    if (n > 0.15) return 0x315d70;
    if (d > 0.93) return 0x56879a;
    return 0x173b55;
  }, { voxel: radius / 24 });
  addVoxel(group, geometry, [0, 0, 0], { roughness: 0.94, metalness: 0, castShadow: false });
  return group;
}

export function makeMeteorite(size = 1, seed = 1) {
  const n = Math.max(5, Math.round(size * 6));
  const geometry = buildVoxelGeometry({
    size: [n, n, n],
    at(x, y, z) {
      const dx = (x + 0.5 - n / 2) / (n / 2);
      const dy = (y + 0.5 - n / 2) / (n / 2);
      const dz = (z + 0.5 - n / 2) / (n / 2);
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const rough = hash(x + seed * 9, y, z) * 0.20;
      if (d > 0.76 + rough) return null;
      const k = hash(x, y + seed, z);
      return k > 0.78 ? 0x756b59 : k > 0.40 ? 0x3d4140 : 0x242a2b;
    }
  }, { voxel: size / n });
  return addVoxel(new THREE.Group(), geometry, [0, 0, 0], { metalness: 0.55, roughness: 0.62 }).parent;
}

export function makeRingStation(radius = 6, tube = 0.9, voxel = 0.42) {
  const span = Math.ceil((radius + tube) * 2 / voxel);
  const depth = Math.ceil(tube * 2 / voxel);
  const geometry = buildVoxelGeometry({
    size: [span, span, depth],
    at(x, y, z) {
      const dx = (x + 0.5 - span / 2) * voxel;
      const dy = (y + 0.5 - span / 2) * voxel;
      const dz = (z + 0.5 - depth / 2) * voxel;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (Math.abs(d - radius) < tube && Math.abs(dz) < tube * 0.62) {
        const sector = Math.floor((Math.atan2(dy, dx) + Math.PI) / TAU * 16);
        return sector % 4 === 0 ? 0x9ca9a8 : sector % 2 === 0 ? 0x687b82 : 0xb9c2be;
      }
      return null;
    }
  }, { voxel });
  const group = new THREE.Group();
  addVoxel(group, geometry, [0, 0, 0], { metalness: 0.42, roughness: 0.55, castShadow: false });
  addBox(group, [radius * 1.7, 0.32, 0.38], [0, 0, 0], 0x6c7d81, { castShadow: false });
  addBox(group, [0.32, radius * 1.7, 0.38], [0, 0, 0], 0x6c7d81, { castShadow: false });
  addBox(group, [1.8, 1.8, 2.1], [0, 0, 0], 0xa8b5b2, { castShadow: false });
  addBox(group, [0.9, 0.9, 5.4], [0, 0, 2.8], 0x566a72, { castShadow: false });
  addBox(group, [2.3, 0.25, 1.5], [0, 0, 5.0], 0xb8c4bf, { castShadow: false });
  return group;
}

export function makeSpaceStation() {
  const group = new THREE.Group();
  const ring = makeRingStation(5.3, 0.82, 0.40);
  group.add(ring);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU;
    const panel = addBox(group, [2.6, 0.10, 1.35], [Math.cos(a) * 7.3, Math.sin(a) * 7.3, 0], 0x1c3449, { castShadow: false, material: { metalness: 0.35 } });
    panel.rotation.z = a;
    for (let j = -1; j <= 1; j++) {
      const line = addBox(group, [2.5, 0.025, 0.03], [Math.cos(a) * 7.3, Math.sin(a) * 7.3, 0.72], 0x58798d, { castShadow: false });
      line.rotation.z = a;
      line.position.x += Math.cos(a + Math.PI / 2) * j * 0.38;
      line.position.y += Math.sin(a + Math.PI / 2) * j * 0.38;
    }
  }
  return group;
}

export function makeDebris(count = 70, spread = 50) {
  const group = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const s = 0.12 + hash(i, 8) * 0.7;
    const b = addBox(group, [s, s * (0.5 + hash(i, 9)), s * (0.7 + hash(i, 10))], [(hash(i, 1) - 0.5) * spread, (hash(i, 2) - 0.5) * spread, (hash(i, 3) - 0.5) * spread], i % 5 === 0 ? 0x9a7951 : 0x5b686d, { castShadow: false });
    b.rotation.set(hash(i, 4) * TAU, hash(i, 5) * TAU, hash(i, 6) * TAU);
  }
  return group;
}

export function addInteriorLights(group, warm = true) {
  group.add(new THREE.HemisphereLight(warm ? 0x7d6650 : 0x243746, warm ? 0x20160f : 0x05080c, warm ? 0.72 : 0.35));
  const key = new THREE.DirectionalLight(warm ? 0xffd9a1 : 0x91b7ce, warm ? 1.8 : 1.2);
  key.position.set(4, 7, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -9; key.shadow.camera.right = 9; key.shadow.camera.top = 9; key.shadow.camera.bottom = -9;
  key.shadow.bias = -0.001;
  group.add(key);
  return key;
}

export function pointLight(group, color, intensity, distance, position) {
  const light = new THREE.PointLight(color, intensity, distance, 2);
  light.position.set(...position);
  group.add(light);
  return light;
}

export function lookAt(camera, position, target, fov = 42) {
  camera.position.set(...position);
  camera.fov = fov;
  camera.lookAt(...target);
  camera.updateProjectionMatrix();
}

export function moveCamera(camera, from, to, targetFrom, targetTo, t, fov = 42) {
  const k = ease(t);
  camera.position.set(lerp(from[0], to[0], k), lerp(from[1], to[1], k), lerp(from[2], to[2], k));
  const target = new THREE.Vector3(lerp(targetFrom[0], targetTo[0], k), lerp(targetFrom[1], targetTo[1], k), lerp(targetFrom[2], targetTo[2], k));
  camera.fov = lerp(fov, fov * 0.96, k);
  camera.lookAt(target);
  camera.updateProjectionMatrix();
}

export function glowSprite(color = 0xffd38b, scale = 2) {
  const hex = `#${color.toString(16).padStart(6, '0')}`;
  const texture = canvasTexture((ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.16, hex); g.addColorStop(0.5, `${hex}55`); g.addColorStop(1, `${hex}00`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  }, 64);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  sprite.scale.set(scale, scale, 1);
  return sprite;
}
