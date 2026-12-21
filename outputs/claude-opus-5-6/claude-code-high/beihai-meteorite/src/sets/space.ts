import * as THREE from "three";
import { buildVoxelGeometry, float, lerpPose, voxelSphere, type Pose } from "@agentbench/voxel-kit";
import { lerp, segmentProgress as seg, smoothstep } from "@agentbench/cinematic-player";
import { Actor, pose, type FaceName } from "../cast/actor";
import { suit } from "../cast/skins";
import { camera as cameraProp, glove, ironMaterial, jetpack, pistol, scopeProp, slug, spareClip, stone } from "../cast/props";
import { Blocks, Cubes, glow, hash, noise3, rng, setGlow, voxel as lit } from "../engine/blocks";
import { GLYPHS } from "../engine/glyphs";

/**
 * Orbit. Beihai hangs at the origin looking down +Z at the station; Earth and
 * the setting sun are behind him, so he must turn his head to read the time.
 */

export const DEG = Math.PI / 180;
const EARTH_ANGLE = 27 * DEG;
const SUN_ANGLE = 3.1 * DEG;
const EARTH_D = 1500;
const EARTH_R = EARTH_D * Math.sin(EARTH_ANGLE);
const VOX = 52;

const E = new THREE.Vector3(0.0, -0.3, -1).normalize();
const R = new THREE.Vector3(1, 0, 0);
const U = new THREE.Vector3().crossVectors(R, E).negate().normalize();
if (U.y < 0) U.negate();
const SUN_PHI = 0.42;

/** Direction of the sun when it has set by `s` (0 = touching the limb, 1 = gone). */
export function sunDir(s: number, out = new THREE.Vector3()): THREE.Vector3 {
  const a = EARTH_ANGLE + SUN_ANGLE * (1 - 2 * s);
  const c = Math.cos(a), k = Math.sin(a);
  return out.set(0, 0, 0).addScaledVector(E, c).addScaledVector(U, k * Math.cos(SUN_PHI)).addScaledVector(R, k * Math.sin(SUN_PHI));
}

const EARTH_VERT = /* glsl */ `
attribute vec3 color; varying vec3 vC; varying vec3 vP; varying vec3 vN;
void main(){ vC = color; vP = position; vN = normal; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;

const EARTH_FRAG = /* glsl */ `
varying vec3 vC; varying vec3 vP; varying vec3 vN;
uniform vec3 sun; uniform vec3 toEye; uniform float voxel; uniform float night; uniform float cloud; uniform float warm; uniform float power;
float h(vec3 p){ p = fract(p*0.3183099+0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
void main(){
  vec3 cell = floor((vP - vN*voxel*0.5)/voxel)+0.5;
  vec3 n = normalize(cell);
  float d = dot(n, sun);
  float facet = 0.80 + 0.20*max(dot(vN, n), 0.0);
  float day = smoothstep(-0.02, 0.42, d);
  float dusk = exp(-pow((d-0.10)/0.15, 2.0));
  vec3 lit = mix(vec3(1.0,0.98,0.94), vec3(1.0,0.46,0.20), clamp(warm*(1.0-smoothstep(0.05,0.62,d)),0.0,1.0));
  vec3 c = vC*lit*day*1.25*facet;
  c += vC*vec3(1.0,0.36,0.16)*dusk*0.85*warm;
  float sea = step(vC.r*1.5, vC.b)*(1.0-cloud);
  vec3 rf = reflect(-sun, n);
  c += sea*vec3(1.0,0.50,0.22)*pow(max(dot(rf, toEye),0.0), 7.0)*2.4*smoothstep(-0.05,0.18,d)*(0.75+0.5*h(cell));
  float dark = 1.0-smoothstep(-0.12, 0.10, d);
  c += vC*vec3(0.10,0.16,0.30)*0.30*dark*facet;
  float land = (1.0-step(vC.r*1.15, vC.b))*(1.0-cloud);
  float city = step(0.86, h(cell*1.7))*land*night*dark;
  c += city*vec3(1.0,0.66,0.28)*2.1;
  float rim = pow(1.0-max(dot(n, toEye),0.0), 3.0);
  c += rim*mix(vec3(0.20,0.42,0.85), vec3(1.0,0.45,0.2), warm*0.55)*(0.10+0.34*smoothstep(-0.25,0.5,d));
  gl_FragColor = vec4(c*power, 1.0);
}`;

const HALO_FRAG = /* glsl */ `
varying vec2 vUv; uniform float cells, r0, set, power; uniform vec2 sunAt;
void main(){
  vec2 p = (floor(vUv*cells)+0.5)/cells*2.0-1.0;
  p *= 2.0;
  float r = length(p);
  float d = max(0.0, r-r0);
  float toward = max(0.0, dot(normalize(p), normalize(sunAt))*0.5+0.5);
  float spread = mix(26.0, 5.0, smoothstep(0.0,0.8,set)) ;
  float w = pow(toward, spread) + 0.10*pow(toward, 2.0) + 0.028;
  float late = 1.0-smoothstep(0.98, 1.25, set)*0.78;
  float thin = exp(-d*46.0), wide = exp(-d*11.0);
  vec3 hot = mix(vec3(1.0,0.80,0.52), vec3(1.0,0.42,0.16), clamp(set,0.0,1.0));
  vec3 c = mix(vec3(0.16,0.40,0.95), hot, clamp(pow(toward, spread*0.6),0.0,1.0));
  vec3 col = c*(thin*3.0 + wide*0.45)*w*late*power;
  float amount = max(col.r, max(col.g, col.b));
  gl_FragColor = vec4(col/max(amount, 1e-4)*floor(amount*40.0+0.5)/40.0, 1.0);
}`;

const SUN_FRAG = /* glsl */ `
varying vec2 vUv; uniform float cells, set, power, disc;
void main(){
  vec2 p = (floor(vUv*cells)+0.5)/cells*2.0-1.0;
  float r = length(p);
  float body = step(r, 0.2);
  vec3 hot = mix(vec3(1.0,0.90,0.72), vec3(1.0,0.55,0.22), smoothstep(-0.2,1.0,set));
  float cor = pow(max(0.0,1.0-r), 5.0)*0.22 + pow(max(0.0,1.0-r),14.0)*0.7;
  vec3 c = disc > 0.5 ? hot*body*7.0 : hot*cor*(1.0-smoothstep(0.35,1.02,set));
  gl_FragColor = vec4(c*power, 1.0);
}`;

const QUAD_VERT = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;

export type SpaceMode = "void" | "zhang" | "hatch" | "group";

export const GROUP_Z = 400;
const ROWS = 3;
const COLS = 8;

interface Member {
  actor: Actor;
  row: number;
  col: number;
  home: THREE.Vector3;
  clearAt: number;
  hits: number[];
  buddy: number;
}

export function spaceSet() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000102);
  const sky = new THREE.Group();
  scene.add(sky);

  // --- stars: square, as they should be here --------------------------------
  const r = rng(2010);
  for (const [n, size, power] of [[1500, 1.4, 0.5], [420, 2.2, 0.95], [70, 3.4, 1.7]] as const) {
    const pos: number[] = [], col: number[] = [];
    for (let i = 0; i < n; i++) {
      const v = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize();
      if (r() < 0.6) {
        v.y = v.y * 0.22 + v.x * 0.5;
        v.normalize();
      }
      v.multiplyScalar(4200);
      pos.push(v.x, v.y, v.z);
      const t = r(), b = power * (0.4 + r() * 0.8);
      col.push(b * (0.75 + t * 0.35), b * 0.88, b * (1.12 - t * 0.35));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true, depthWrite: false }));
    pts.frustumCulled = false;
    sky.add(pts);
  }

  // --- Earth ----------------------------------------------------------------
  const earth = new THREE.Group();
  const spin = new THREE.Group();
  const voxel = EARTH_R / VOX;
  spin.rotation.set(0.5, 2.45, 0.35);
  const eyeLocal = E.clone().negate().applyQuaternion(new THREE.Quaternion().setFromEuler(spin.rotation).invert());
  /** The far side is never seen; leave it out of the mesh. */
  const hidden = (x: number, y: number, z: number, c: number) => (x - c) * eyeLocal.x + (y - c) * eyeLocal.y + (z - c) * eyeLocal.z < c * 0.12;
  const land = (x: number, y: number, z: number) => noise3(x / 17, y / 17, z / 17, 11) * 0.62 + noise3(x / 7, y / 7, z / 7, 5) * 0.28 + noise3(x / 3, y / 3, z / 3, 2) * 0.1;
  const mk = (cloud: number) => new THREE.ShaderMaterial({
    vertexShader: EARTH_VERT, fragmentShader: EARTH_FRAG, toneMapped: false,
    uniforms: { sun: { value: new THREE.Vector3() }, toEye: { value: E.clone().negate() }, voxel: { value: voxel }, night: { value: 1 }, cloud: { value: cloud }, warm: { value: 1 }, power: { value: 1 } },
  });
  const globeMat = mk(0), cloudMat = mk(1);
  const lin = (hex: number) => hex;
  const globe = new THREE.Mesh(voxelSphere(VOX, (x, y, z, d) => {
    if (hidden(x, y, z, VOX)) return null;
    if (d < 0.94) return 0;
    const v = land(x, y, z), lat = Math.abs(y - VOX) / VOX;
    if (lat > 0.86) return lin(0xdfe9f2);
    if (v > 0.56) return v > 0.66 ? 0x8d7650 : lat < 0.3 ? 0x4f7a3c : 0x7c8a4c;
    if (v > 0.535) return 0xb59c68;
    return v > 0.5 ? 0x2673a8 : v > 0.42 ? 0x15508c : 0x0f3c74;
  }, { voxel }), globeMat);
  const clouds = new THREE.Mesh(voxelSphere(VOX + 1.6, (x, y, z, d) => {
    if (d < 0.972 || hidden(x, y, z, VOX + 2)) return null;
    const v = noise3(x / 13, y / 4.5, z / 13, 21) * 0.65 + noise3(x / 4, y / 2.5, z / 4, 22) * 0.35;
    return v > 0.6 ? 0xf2f4f7 : null;
  }, { voxel }), cloudMat);
  spin.add(globe, clouds);
  earth.add(spin);
  earth.position.copy(E).multiplyScalar(EARTH_D);
  sky.add(earth);

  const add = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false } as const;
  const haloMat = new THREE.ShaderMaterial({ vertexShader: QUAD_VERT, fragmentShader: HALO_FRAG, ...add, uniforms: { cells: { value: VOX * 4 }, r0: { value: 1 / Math.cos(EARTH_ANGLE) - 0.012 }, set: { value: 0 }, power: { value: 1 }, sunAt: { value: new THREE.Vector2(Math.sin(SUN_PHI), Math.cos(SUN_PHI)) } } });
  const basis = new THREE.Matrix4().makeBasis(R, U, E.clone().negate());
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(EARTH_R * 4, EARTH_R * 4), haloMat);
  halo.quaternion.setFromRotationMatrix(basis);
  halo.position.copy(earth.position);
  halo.renderOrder = 1;
  sky.add(halo);

  const sunMats = [1, 0].map((disc) => new THREE.ShaderMaterial({ vertexShader: QUAD_VERT, fragmentShader: SUN_FRAG, ...add, uniforms: { cells: { value: disc ? 75 : 90 }, set: { value: 0 }, power: { value: 1 }, disc: { value: disc } } }));
  const SUN_D = 2600;
  const sunSize = (SUN_D * Math.tan(SUN_ANGLE) * 2) / 0.2;
  const sunMeshes = sunMats.map((m, i) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(sunSize * (i ? 1.7 : 1), sunSize * (i ? 1.7 : 1)), m);
    mesh.renderOrder = 2 + i;
    sky.add(mesh);
    return mesh;
  });

  // --- light ----------------------------------------------------------------
  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  const fill = new THREE.DirectionalLight(0xc4cfe0, 0.3);
  const ambient = new THREE.HemisphereLight(0x565d69, 0x2c313b, 0.6);
  const signal = new THREE.PointLight(0xff2a1a, 0, 9, 1.6);
  const muzzleLight = new THREE.PointLight(0xffc27a, 0, 9, 1.4);
  scene.add(sun, sun.target, fill, fill.target, ambient, signal, muzzleLight);

  // --- station wheel -----------------------------------------------------------
  const station = new THREE.Group();
  const SV = 2.1, SR = 41;
  const hullAt = (x: number, y: number, z: number): number | null => {
    const dx = x - SR - 0.5, dy = y - SR - 0.5, dz = z - 7;
    const d = Math.hypot(dx, dy);
    const n = hash(Math.floor(x / 3), Math.floor(y / 3), z);
    const plate = n > 0.86 ? 0x9aa3ae : n > 0.4 ? 0xd4d8dd : 0xc6cbd2;
    const a = Math.atan2(dy, dx);
    if (d > 32.5 && d < 40.6 && Math.abs(dz) < 5) {
      if (Math.abs(dz) >= 4 && (d > 39 || d < 34)) return null;
      const s = ((a / (Math.PI * 2)) * 36 + 36) % 1;
      if (s < 0.07) return 0x59626f;
      if (d > 36 && d < 37.2) return 0x3b434f;
      if (Math.floor(((a / (Math.PI * 2)) + 1) * 36) % 9 === 2 && d > 37.2) return 0xd9702a;
      return plate;
    }
    if (d < 9 && Math.abs(dz) < 7) return d > 7.6 && (Math.floor((a / Math.PI) * 9 + 18) % 3 === 0) ? 0x59626f : d < 3.4 ? 0x39414d : plate;
    if (d >= 9 && d <= 33 && Math.abs(dz) < 2) {
      for (let k = 0; k < 6; k++) {
        const b = (k * Math.PI) / 3 + 0.26;
        const across = Math.abs(-dx * Math.sin(b) + dy * Math.cos(b)), along = dx * Math.cos(b) + dy * Math.sin(b);
        if (along > 0 && across < 1.7) return Math.floor(along) % 5 === 0 ? 0x77818e : plate;
      }
    }
    return null;
  };
  station.add(new THREE.Mesh(buildVoxelGeometry({ size: [SR * 2 + 2, SR * 2 + 2, 14], at: hullAt }, { voxel: SV }), lit()));
  const windows = new Cubes(520, new THREE.MeshBasicMaterial());
  windows.begin();
  for (let i = 0; i < 260; i++) {
    const a = (i / 260) * Math.PI * 2;
    if (hash(i, 8) < 0.32) continue;
    const rr = 36.6 * SV;
    windows.add(Math.cos(a) * rr, Math.sin(a) * rr, -5.15 * SV, 1.1, hash(i, 3) > 0.3 ? 0xffd9a0 : 0xbfe0ff, 1.6 + hash(i, 4) * 1.8, 0, 0);
  }
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    windows.add(Math.cos(a) * 5.6 * SV, Math.sin(a) * 5.6 * SV, -7.1 * SV, 0.9, 0xffe2b4, 2.4);
  }
  windows.end();
  station.add(windows.mesh);
  // the elevator cable, running down to the world it came from
  const cable = new THREE.Group();
  cable.add(new Blocks().box(0, 0, 0, 1.2, 1.2, 2600, 0x8d96a5).mesh("plain", { cast: false, receive: false }));
  const cars = [0, 1, 2, 3, 4, 5].map(() => {
    const c = new Blocks().box(0, 2.2, 0, 4, 3.2, 9, 0xc6cbd2).box(0, 2.4, 0, 4.1, 0.8, 7, 0x3b434f).mesh("panel", { cast: false });
    const l = glow(0xfff0cc, 5, 1.6, 1.2, 0.4);
    l.position.set(0, 2.4, -4.8);
    c.add(l);
    cable.add(c);
    return c;
  });
  cable.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), E);
  scene.add(station, cable);

  // the dockyard: only ribs so far
  const dock = new THREE.Group();
  const ribs = new Blocks();
  for (let i = 0; i < 9; i++) {
    const h = 24 + Math.sin((i / 8) * Math.PI) * 26, z = i * 17, c = i % 4 === 1 ? 0xd9702a : 0x8791a0;
    ribs.box(-h * 0.8, 0, z, 2, h * 1.5, 2, c).box(h * 0.8, i > 5 ? -h * 0.4 : 0, z, 2, i > 5 ? h * 0.7 : h * 1.5, 2, c).box(0, -h * 0.75, z, h * 1.6, 2, 2, c);
    if (i < 6) ribs.box(0, h * 0.75, z, h * 1.6, 2, 2, c);
  }
  ribs.box(0, -20, 68, 3, 3, 140, 0x77818e).box(-28, 0, 68, 1.6, 1.6, 140, 0x77818e).box(28, 0, 40, 1.6, 1.6, 84, 0x77818e);
  dock.add(ribs.mesh("plain", { cast: false, receive: false }));
  for (let i = 0; i < 7; i++) {
    const w = glow(0xd8ecff, 5, 1.6, 1.6, 1.6);
    w.position.set((hash(i, 1) - 0.5) * 60, (hash(i, 2) - 0.5) * 50, i * 19);
    dock.add(w);
  }
  scene.add(dock);

  // --- hatch section ----------------------------------------------------------
  const hatch = new THREE.Group();
  const HV = 0.25, HW = 116, HH = 54;
  const glyphAt = (gx: number, gy: number): boolean => {
    for (const [k, ox] of [[0, 78], [1, 96]] as const) {
      const row = GLYPHS.hull[k]![15 - (gy - 19)];
      if (row && gx >= ox && gx < ox + 16 && row[gx - ox] === "#") return true;
    }
    return false;
  };
  const CX = 48, CY = 27;
  hatch.add(new THREE.Mesh(buildVoxelGeometry({
    size: [HW, HH, 14],
    at(x, y, z) {
      const bow = Math.round(Math.pow((y - HH / 2) / (HH / 2), 2) * 7);
      if (z < bow || z > bow + 4) return null;
      const d = Math.hypot(x - CX + 0.5, y - CY + 0.5);
      if (d < 10) return null;
      if (d < 13) return z > bow + 2 ? null : d > 12 ? 0x59626f : Math.floor((Math.atan2(y - CY, x - CX) / Math.PI) * 14 + 28) % 2 ? 0xe0a030 : 0x2c333d;
      if (z !== bow) return 0xaab2bd;
      if (glyphAt(HW - 1 - x + 0, y)) return 0x2c3a52;
      if (y === 8 || y === 9 || y === 45) return 0xd9702a;
      if (x % 18 === 0 || y % 14 === 5) return 0x8791a0;
      const n = hash(Math.floor(x / 18), Math.floor(y / 14), 3);
      return n > 0.7 ? 0xc9ced5 : hash(x, y) > 0.95 ? 0xbcc2ca : 0xd6dade;
    },
  }, { voxel: HV }), lit()));
  const doorLeaf = (side: number) => buildVoxelGeometry({
    size: [10, 20, 2],
    at(x, y, z) {
      const dx = side < 0 ? 9.5 - x : x + 0.5, d = Math.hypot(dx, y - 9.5);
      if (d > 10.4) return null;
      if (z === 1) return 0x77818e;
      return dx < 1 ? 0x2c333d : d > 8.6 ? 0x8791a0 : Math.abs(y - 9.5) < 1.2 && dx > 3 ? 0xe0a030 : 0xb9c0c9;
    },
  }, { voxel: HV });
  const doorX = (CX - HW / 2) * HV, doorY = (CY - HH / 2) * HV;
  const leaves = [-1, 1].map((s) => {
    const m = new THREE.Mesh(doorLeaf(s), lit());
    hatch.add(m);
    return m;
  });
  const lock = new Blocks().box(doorX, doorY, 2.1, 5.2, 5.2, 0.1, 0xc9d2da).box(doorX - 2.6, doorY, 0.8, 0.1, 5.2, 2.6, 0x9aa6b2).box(doorX + 2.6, doorY, 0.8, 0.1, 5.2, 2.6, 0x9aa6b2).box(doorX, doorY - 2.6, 0.8, 5.2, 0.1, 2.6, 0x7f8a96).box(doorX, doorY + 2.6, 0.8, 5.2, 0.1, 2.6, 0x9aa6b2);
  hatch.add(lock.mesh("panel", { material: new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(0xbfe0ff).multiplyScalar(0.75) }) }));
  const lamps = [-1, 1].map((s) => {
    const l = glow(0xff2a1a, 6, 0.7, 0.35, 0.3);
    l.position.set(doorX + s * 4.1, doorY + 1.6, -1.9);
    hatch.add(l);
    return l;
  });
  scene.add(hatch);

  // --- cast: the visitor ----------------------------------------------------------
  const own = { shell: "#b9c1cb", shade: "#8a94a2", stripe: "#3d5a84" };
  const wardrobe = {
    gold: suit({ ...own, visor: "gold" }), clear: suit({ ...own, visor: "clear" }),
    bare: suit({ ...own, visor: "clear", bareRight: true }), bareGold: suit({ ...own, visor: "gold", bareRight: true }),
  };
  const zhang = new Actor("zhang", wardrobe.gold, 1.8, "章北海").sealed();
  scene.add(zhang.root);
  zhang.fig.anchors.back.add(jetpack(0xaab3be, 0x2f5b9e));
  const gun = pistol();
  zhang.fig.anchors.handR.add(gun.root);
  const handScope = scopeProp();
  zhang.fig.anchors.handL.add(handScope);
  const floatScope = scopeProp();
  const floatGlove = glove();
  const floatClip = spareClip();
  for (const o of [floatScope, floatGlove, floatClip]) {
    o.scale.setScalar(1.8 / 32);
    scene.add(o);
  }
  const burst = new Cubes(90, new THREE.MeshBasicMaterial());
  const jet = new Cubes(160, new THREE.MeshBasicMaterial({ color: 0xdfe9f5, transparent: true, opacity: 0.35, depthWrite: false }));
  scene.add(burst.mesh, jet.mesh);

  // --- cast: the photograph ----------------------------------------------------------
  const orange = { shell: "#eceef1", shade: "#c2c8d1", stripe: "#e0762c" };
  const suits = { gold: suit({ ...orange, visor: "gold" }), clear: suit({ ...orange, visor: "clear" }), cracked: suit({ ...orange, visor: "cracked" }), blood: suit({ ...orange, visor: "blood" }) };
  const crowd: FaceName[] = ["crewA", "crewB", "crewC", "young", "crewB", "crewA", "photographer", "crewC"];
  const members: Member[] = [];
  const packGeo = jetpack(0xd2d6dc, 0xe0762c);
  for (let row = 0; row < ROWS; row++) for (let col = 0; col < COLS; col++) {
    const front: FaceName[] = ["crewC", "crewA", "third", "chief", "second", "young", "crewB", "crewC"];
    const name = row === 0 ? front[col]! : crowd[(col * 3 + row * 5) % crowd.length]!;
    const speaker = row === 0 && col === 3 ? "老总师" : "";
    const actor = new Actor(name, suits.gold, 1.62 + hash(row, col) * 0.2, speaker).sealed();
    actor.fig.anchors.back.add(packGeo.clone());
    scene.add(actor.root);
    members.push({
      actor, row, col,
      home: new THREE.Vector3((col - 3.5) * 1.22 + (row % 2) * 0.55, row * 0.98 + (hash(col, row, 4) - 0.5) * 0.12, GROUP_Z + row * 0.95),
      clearAt: 232.6 + (row === 0 && col === 3 ? 0 : 1 + hash(col, row) * 4.5),
      hits: [], buddy: -1,
    });
  }
  const at = (row: number, col: number) => members[row * COLS + col]!;
  at(0, 3).hits = [298.0, 298.12, 298.3, 298.42, 298.6, 298.85];
  at(0, 4).hits = [298.55, 298.7, 298.95, 299.1, 299.3];
  at(0, 2).hits = [299.05, 299.2, 299.45, 299.6, 299.8];
  at(0, 5).hits = [299.7, 299.9];
  at(1, 3).hits = [298.4, 298.9];
  at(0, 3).buddy = 2 * COLS + 3;
  at(0, 4).buddy = 1 * COLS + 4;
  at(0, 2).buddy = 1 * COLS + 2;
  at(0, 5).buddy = 0 * COLS + 6;
  at(1, 3).buddy = 2 * COLS + 4;
  const photographer = new Actor("photographer", suits.clear, 1.72, "摄影师").sealed();
  photographer.fig.anchors.back.add(packGeo.clone());
  const cam = cameraProp();
  cam.position.set(0, 0, 1.5);
  photographer.fig.anchors.handR.add(cam);
  scene.add(photographer.root);

  const gas = new Cubes(900, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.3, depthWrite: false }));
  const ice = new Cubes(700, new THREE.MeshLambertMaterial());
  scene.add(gas.mesh, ice.mesh);

  // --- ordnance and the wanderer -------------------------------------------------------
  const slugGeo = slug(0.02, 3, 14).rotateX(Math.PI / 2);
  const bullets = new THREE.InstancedMesh(slugGeo, ironMaterial(), 30);
  bullets.frustumCulled = false;
  scene.add(bullets);
  const wanderer = new THREE.Mesh(stone("iron", 21, 0.05, 12), ironMaterial());
  scene.add(wanderer);
  const last = new THREE.Mesh(slug(0.05, 3, 16), ironMaterial());
  scene.add(last);

  const TV = 0.05;
  const title = new THREE.Group();
  GLYPHS.title.forEach((rows, i) => {
    const m = new THREE.Mesh(buildVoxelGeometry({ size: [26, 26, 4], at: (x, y, z) => rows[25 - y]![x] === "#" ? (z === 3 ? 0xe4e0d6 : hash(x, y, z) > 0.5 ? 0x4a4e55 : 0x3a3e45) : null }, { voxel: TV }), new THREE.MeshLambertMaterial({ vertexColors: true }));
    m.position.x = (i - 1.5) * 1.72;
    title.add(m);
  });
  scene.add(title);

  const tmp = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const muzzle = new THREE.Vector3();

  /** Common per-frame state; shots add their own staging afterwards. */
  function setup(mode: SpaceMode, T: number, camera: THREE.PerspectiveCamera, s: number): void {
    sky.position.copy(camera.position);
    camera.far = 6000;
    camera.near = mode === "zhang" ? 0.06 : mode === "void" ? 0.05 : 0.3;
    const space = mode !== "void";
    earth.visible = halo.visible = space;
    sunMeshes[0]!.visible = sunMeshes[1]!.visible = space;
    station.visible = space && mode !== "hatch";
    cable.visible = space && mode !== "hatch";
    dock.visible = space && mode !== "hatch";
    hatch.visible = mode === "hatch";
    zhang.root.visible = mode === "zhang";
    zhang.dress(wardrobe.gold);
    for (const o of [floatScope, floatGlove, floatClip, handScope, gun.root, title, wanderer, last, bullets]) o.visible = false;
    gun.scope.visible = true;
    gun.clip.visible = true;
    gun.slide.position.z = 3.6;
    photographer.root.visible = mode === "group";
    for (const m of members) m.actor.root.visible = mode === "group";
    for (const c of [burst, jet, gas, ice]) {
      c.begin();
      c.end();
    }

    sunDir(s, dir);
    sunMeshes.forEach((m, i) => {
      m.position.copy(dir).multiplyScalar(SUN_D - i * 60);
      m.lookAt(sky.position);
      m.material.uniforms.set!.value = s;
      m.material.uniforms.power!.value = 1;
    });
    haloMat.uniforms.set!.value = s;
    // the lit crescent is pulled round towards us so the ocean can be read
    const shade = tmp.copy(dir).lerp(E.clone().negate(), lerp(0.24, 0.06, smoothstep((s + 0.3) / 1.4))).normalize();
    const inv = new THREE.Quaternion().setFromEuler(spin.rotation).invert();
    for (const m of [globeMat, cloudMat]) {
      m.uniforms.sun!.value.copy(shade).applyQuaternion(inv);
      m.uniforms.toEye!.value.copy(E).negate().applyQuaternion(inv);
      m.uniforms.warm!.value = 0.45 + 0.55 * smoothstep((s + 0.7) / 1.0);
    }
    spin.rotation.y = 2.35 + T * 0.0006;

    const day = 1 - smoothstep((s - 0.15) / 0.95);
    sun.color.set(0xfff1dc).lerp(new THREE.Color(0xffa066), smoothstep((s + 0.1) / 0.9));
    sun.intensity = mode === "group" ? lerp(1.7, 3.2, day) * (1 - 0.72 * smoothstep((s - 0.93) / 0.14)) : lerp(0.08, 3.6, day);
    fill.color.set(0xc4cfe0);
    fill.intensity = 0.3;
    fill.position.set(0, 0, 0);
    ambient.intensity = 0.6;
    signal.intensity = 0;
    muzzleLight.intensity = 0;

    const focus = mode === "zhang" || mode === "void" ? tmp.set(0, 0, 0) : tmp.set(0, 1.2, mode === "hatch" ? GROUP_Z + 5 : GROUP_Z + 1);
    sun.target.position.copy(focus);
    sun.position.copy(focus).addScaledVector(dir, 40);
    const w = mode === "zhang" || mode === "void" ? 3 : mode === "hatch" ? 16 : 9;
    const sc = sun.shadow.camera;
    if (sc.right !== w) {
      Object.assign(sc, { left: -w, right: w, top: w, bottom: -w, near: 1, far: 90 });
      sc.updateProjectionMatrix();
    }
    fill.target.position.copy(focus);
    fill.position.copy(focus).add(tmp.set(-4, 3, 6));

    if (mode === "zhang") {
      station.position.set(46, 26, 700);
      station.scale.setScalar(0.42);
      station.rotation.set(0.05, 0.42, T * 0.006);
      dock.position.set(-300, 60, 760);
      dock.rotation.set(0.3, 0.9, 0.1);
      dock.scale.setScalar(0.9);
      cable.position.set(46, 26, 700);
    } else {
      station.position.set(8, 16, GROUP_Z + 175);
      station.scale.setScalar(1);
      station.rotation.set(0.04, 0.16, T * 0.006);
      dock.position.set(-330, 90, GROUP_Z + 420);
      dock.rotation.set(0.3, 0.9, 0.1);
      dock.scale.setScalar(1);
      cable.position.set(-42, 60, GROUP_Z + 175);
    }
    cars.forEach((c, i) => c.position.set(0, 0, 1200 - ((T * 16 + i * 410) % 2400)));
    hatch.position.set(-doorX, -doorY + 1.0, GROUP_Z + 11);
  }

  /** Door 0..1, signal colour, and the procession that comes out of it. */
  function hatchState(open: number, green: boolean): void {
    leaves.forEach((m, i) => m.position.set(doorX + (i ? 1 : -1) * (1.25 + open * 2.45), doorY, -0.9 + (open > 0 ? 0.35 : 0)));
    for (const l of lamps) setGlow(l, green ? 0x35ff7a : 0xff2a1a, 6);
    signal.color.set(green ? 0x35ff7a : 0xff2a1a);
    signal.intensity = 9;
    signal.position.set(-4.1, 2.9, GROUP_Z + 8.4);
  }

  function procession(T: number, t0: number): void {
    members.forEach((m, i) => {
      const order = m.row * COLS + ((m.col * 5) % COLS);
      const t = T - t0 - order * 0.34;
      m.actor.root.visible = t > 0;
      if (t <= 0) return;
      const drift = 1 - Math.exp(-t * 0.42);
      const x = (hash(i, 1) - 0.5) * 1.6 + (m.home.x * 1.1) * drift;
      const y = -0.2 + (hash(i, 2) - 0.5) * 1.5 + (m.home.y * 1.0 - 0.4) * drift;
      m.actor.at(x, y, GROUP_Z + 11.8 - t * 1.9, Math.PI + (hash(i, 3) - 0.5) * 0.4, 0.22, (hash(i, 4) - 0.5) * 0.5);
      m.actor.pose(float(T * 1.2 + i * 2.1)).dress(suits.gold).face(T);
    });
  }

  function hitPoint(m: Member, k: number, out: THREE.Vector3): THREE.Vector3 {
    const head = k === 2 || k === 4;
    out.set((hash(k, m.col, 7) - 0.5) * 0.26, head ? 1.42 : 0.92 + hash(k, m.col, 8) * 0.34, -0.17);
    return out;
  }

  /** The whole photograph, from "closer together!" to the empty field after it. */
  function photograph(T: number): void {
    const settle = smoothstep(seg(T, 226, 233));
    const flee0 = 316.6;
    const pathOf = (m: Member, time: number, out: THREE.Vector3) => {
      const i = m.row * COLS + m.col;
      const sway = 0.05 + (1 - settle) * 0.35;
      out.copy(m.home);
      out.x += Math.sin(time * 0.5 + i * 1.7) * sway + (1 - settle) * (hash(i, 5) - 0.5) * 2.4;
      out.y += Math.cos(time * 0.43 + i * 2.3) * sway + (1 - settle) * (hash(i, 6) - 0.5) * 1.6;
      out.z += (1 - settle) * hash(i, 7) * 3;
      const panic = Math.max(0, Math.min(1, (time - 299.8 - hash(i, 9) * 1.2) / 5));
      out.x += (hash(i, 10) - 0.5) * 1.8 * panic;
      out.y += (hash(i, 11) - 0.5) * 1.5 * panic;
      out.z += hash(i, 12) * 1.6 * panic;
      const f = time - flee0 - hash(i, 13) * 1.5;
      if (f > 0) {
        const k = 1 - 1 / (1 + f * f * 0.055);
        out.x += (6 - out.x) * k * 0.95;
        out.y += (4 - out.y) * k * 0.9;
        out.z += k * 118;
      }
      return out;
    };
    const p = new THREE.Vector3();
    members.forEach((m, i) => {
      const a = m.actor;
      const first = m.hits[0] ?? Infinity;
      const struck = T >= first;
      pathOf(m, T, p);
      const alarmed = T > 300 + hash(i, 9) * 0.9;
      const attentive: Pose = pose(float(T * 0.8 + i), {
        hips: [-0.04 + Math.sin(T * 0.5 + i) * 0.04, Math.sin(T * 0.3 + i) * 0.06, Math.cos(T * 0.4 + i) * 0.05],
        neck: [0.02, Math.sin(T * 0.45 + i * 3) * 0.1, 0],
        armR: [-0.12 + Math.sin(T * 0.6 + i) * 0.07, 0, 0.14], armL: [-0.12 + Math.sin(T * 0.55 + i * 2) * 0.07, 0, -0.14],
        legR: [-0.16, 0, 0.05], legL: [-0.05, 0, -0.05],
      });
      if (struck) {
        const t = T - first;
        const jolt = m.hits.reduce((v, h) => v + (T > h ? Math.exp(-(T - h) * 6) : 0), 0);
        const roll = 1 - Math.exp(-t * 0.7);
        const limp: Pose = { hips: [-0.35 - jolt * 0.25, 0.15 * (m.col - 3), 0.1], neck: [0.5 * roll - jolt * 0.5, (hash(i, 2) - 0.5) * 0.8, 0.25 * roll], armR: [-1.1 * roll - jolt * 0.6, 0, 0.9 * roll], armL: [-0.8 * roll - jolt * 0.4, 0, -1.1 * roll], legR: [-0.7 * roll, 0, 0.12], legL: [-0.25 * roll + jolt * 0.3, 0, -0.16] };
        const tow = smoothstep(seg(T, 311, 316));
        p.z += (1 - Math.exp(-t * 0.8)) * 0.7;
        p.y += Math.sin(t * 0.3 + i) * 0.25;
        if (m.buddy >= 0 && tow > 0) {
          const b = pathOf(members[m.buddy]!, T, tmp);
          b.z -= 0.95;
          b.y -= 0.35;
          p.lerp(b, tow);
        }
        a.at(p.x, p.y, p.z, Math.PI + 0.25 * roll * (m.col - 3.4), -0.5 * roll, (hash(i, 6) - 0.5) * 1.4 * roll);
        a.pose(limp).dress(t < 0.25 ? suits.clear : t < 1.0 ? suits.cracked : suits.blood).face(T, t < 1.1 ? "scream" : "closed");
      } else {
        const flee = smoothstep(seg(T, flee0 + hash(i, 13) * 1.5 - 0.6, flee0 + hash(i, 13) * 1.5 + 0.9));
        const flail: Pose = { hips: [-0.1, Math.sin(T * 2 + i) * 0.3, Math.sin(T * 1.6 + i) * 0.15], neck: [0, Math.sin(T * 2.4 + i * 2) * 0.5, 0], armR: [-1.6 + Math.sin(T * 5 + i) * 0.6, 0, 0.5], armL: [-1.5 + Math.cos(T * 4.6 + i) * 0.6, 0, -0.5], legR: [-0.5 + Math.sin(T * 4 + i) * 0.4, 0, 0.1], legL: [-0.4 - Math.sin(T * 4 + i) * 0.4, 0, -0.1] };
        a.at(p.x, p.y, p.z, Math.PI + flee * Math.PI * 0.95 + (alarmed ? Math.sin(T * 0.9 + i * 3) * 0.35 * (1 - flee) : 0), flee * 1.1, (hash(i, 3) - 0.5) * 0.16);
        a.pose(lerpPose(attentive, flail, alarmed ? smoothstep((T - 300 - hash(i, 9) * 0.9) / 0.4) * (1 - flee * 0.7) : 0));
        a.dress(T > m.clearAt ? suits.clear : suits.gold);
        a.face(T, alarmed ? "scream" : T > 289 && hash(i, 2) > 0.2 ? "smile" : m.row === 0 && m.col === 3 ? "smile" : "neutral");
      }
    });
    const back = smoothstep(seg(T, 301, 304));
    photographer.at(3.2 + Math.sin(T * 0.4) * 0.1, 0.4 + Math.cos(T * 0.5) * 0.1, GROUP_Z - 8.5, -0.36, 0.05, 0.06);
    photographer.pose({ hips: [-0.15, 0, 0], neck: [0.05 + back * 0.2, 0, 0], armR: [-1.62 + back * 0.7, 0, 0.42], armL: [-1.62 + back * 0.9, 0, -0.42 - back * 0.5], legR: [-0.6, 0, 0.1], legL: [-0.3, 0, -0.1] }).face(T, T > 300 ? "scream" : "neutral");
    if (T > flee0) photographer.root.visible = false;

    // venting air, then blood that freezes before it can fall
    gas.begin();
    ice.begin();
    for (const m of members) {
      const i = m.row * COLS + m.col;
      m.hits.forEach((h, k) => {
        if (T < h) return;
        hitPoint(m, k, tmp);
        const src = p.copy(m.home).add(tmp);
        const t = T - h;
        const rate = 26, life = 1.5, stop = 6.5;
        const lastId = Math.floor(Math.min(t, stop) * rate);
        for (let n = 0; n < rate * life + 2; n++) {
          const id = lastId - n;
          if (id < 0) break;
          const age = t - id / rate;
          if (age < 0 || age > life) continue;
          const u = 1 - (id / rate / stop) * 0.7;
          const sx = (hash(id, k, i) - 0.5), sy = (hash(id, k, i, 2) - 0.35), v = 3.4 * u * (1 - age * 0.25);
          const ax = (hash(k, i, 21) - 0.5) * 1.1, ay = (hash(k, i, 22) - 0.25) * 1.0;
          gas.add(src.x + (ax + sx * 0.34) * age * v, src.y + (ay + sy * 0.3) * age * v, src.z + 0.4 * Math.min(1, t) - age * v * 0.6, (0.035 + age * 0.12) * (1 - age / life) * 1.4, 0xf3f1ee, 0.85, id, age);
        }
        if (k > 3) return;
        // crystals leave from where the body has drifted, not from where it stood
        pathOf(m, Math.min(T, 311), src);
        src.z += (1 - Math.exp(-t * 0.8)) * 0.7;
        src.y += 1.1;
        for (let n = 0; n < 26; n++) {
          const born = 0.35 + n * 0.12;
          const age = t - born;
          if (age < 0) continue;
          const sx = hash(n, k, i, 5) - 0.5, sy = hash(n, k, i, 6) - 0.4;
          const d = (1 - Math.exp(-age * 0.5)) * 2.6;
          ice.add(src.x + sx * d * 1.3, src.y + sy * d, src.z - d * (0.1 + hash(n, 9) * 0.55), 0.018 + hash(n, k, 4) * 0.034, n % 4 === 0 ? 0xe9c9c6 : n % 3 ? 0xa3121a : 0x6d0a10, 1.15, age * 0.7 + n, age * 0.9);
        }
      });
    }
    // the pack behind the front row goes in one white bloom
    const b = T - 298.45;
    if (b > 0 && b < 7) {
      const c = at(1, 3).home;
      for (let n = 0; n < 130; n++) {
        const a = hash(n, 1) * 6.283, e = (hash(n, 2) - 0.45) * 2.2, v = 0.5 + hash(n, 3);
        const d = (1 - Math.exp(-b * 1.1)) * 2.3 * v;
        gas.add(c.x + Math.cos(a) * Math.cos(e) * d, c.y + 1.0 + Math.sin(e) * d, c.z + 0.3 + Math.sin(a) * Math.cos(e) * d * 0.8, 0.26 * (0.35 + v * 0.65) * Math.min(1, b * 5) * Math.pow(1 - b / 7, 1.8), 0xf3f1ee, 0.85, n + b * 0.2, n * 2);
      }
    }
    // retreat: every pack at full burn
    if (T > flee0) {
      for (const m of members) {
        const i = m.row * COLS + m.col;
        if (m.hits.length) continue;
        for (let n = 0; n < 26; n++) {
          const age = n * 0.12 + (T % 0.12);
          if (T - age < flee0 + hash(i, 13) * 1.5) break;
          pathOf(m, T - age, p);
          gas.add(p.x + (hash(n, i) - 0.5) * age * 0.7, p.y + 0.9 + (hash(i, n) - 0.5) * age * 0.7, p.z - 0.4 - age * 0.7, (0.09 + age * 0.09) * (1 - age / 3.2), 0xf3f7fb, 0.75, n, i);
        }
      }
    }
    gas.end();
    ice.end();
  }

  /** Weapon fire in vacuum: light and gas, nothing else. */
  function fire(T: number, times: readonly number[], boost = 1): number {
    zhang.root.updateWorldMatrix(true, true);
    gun.muzzle.getWorldPosition(muzzle);
    const f = tmp.set(0, 0, 1).applyQuaternion(gun.muzzle.getWorldQuaternion(new THREE.Quaternion())).clone();
    let kick = 0, light = 0;
    burst.begin();
    jet.begin();
    for (const [k, s] of times.entries()) {
      const a = T - s;
      if (a < 0 || a > 2.6) continue;
      kick += Math.exp(-a * 15) * Math.min(1, a * 60 + 0.25);
      if (a < 0.075) {
        light = 1 - a / 0.075;
        for (let i = 0; i < 26; i++) {
          const d = (0.05 + hash(i, k) * 0.42) * (0.45 + a * 9);
          const sx = (hash(i, k, 1) - 0.5) * 0.9, sy = (hash(i, k, 2) - 0.5) * 0.9;
          burst.add(muzzle.x + f.x * d + sx * d, muzzle.y + f.y * d + sy * d, muzzle.z + f.z * d, 0.055 * (1 - d * 1.4) * boost, i % 3 ? 0xffb050 : 0xfff3d0, 5, i, i * 2);
        }
      }
      for (let i = 0; i < 6; i++) {
        const d = (1 - Math.exp(-a * 2.2)) * (0.5 + hash(i, k, 4) * 1.4);
        jet.add(muzzle.x + f.x * d + (hash(i, k, 5) - 0.5) * d, muzzle.y + f.y * d + (hash(i, k, 6) - 0.5) * d, muzzle.z + f.z * d, 0.05 * (1 - a / 2.6), 0xb9c4d4, 0.55, i + a, k);
      }
    }
    burst.end();
    jet.end();
    muzzleLight.position.copy(muzzle).addScaledVector(f, 0.18);
    muzzleLight.intensity = light * 2.6;
    return Math.min(1.2, kick);
  }

  /** Cold-gas thruster exhaust behind the visitor. */
  function thrust(T: number, on: number): void {
    zhang.root.updateWorldMatrix(true, true);
    jet.begin();
    if (on > 0) {
      const src = zhang.fig.anchors.back.getWorldPosition(new THREE.Vector3());
      const q = zhang.root.getWorldQuaternion(new THREE.Quaternion());
      for (let n = 0; n < 60; n++) {
        const age = (n * 0.016 + (T % 0.016));
        const side = n % 2 ? 1 : -1;
        const v = tmp.set(side * 0.16 + (hash(n, 1) - 0.5) * age * 0.5, -0.35 - age * 3.0, -0.22 + (hash(n, 2) - 0.5) * age * 0.5).applyQuaternion(q);
        jet.add(src.x + v.x, src.y + v.y, src.z + v.z, (0.03 + age * 0.13) * (1 - age), 0xe5eef8, 1.1 * on, n, age * 4);
      }
    }
    jet.end();
  }

  /** Thirty stones in formation, travelling so evenly that they seem to hang. */
  function flight(T: number, z: number): void {
    bullets.visible = true;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < 30; i++) {
      const c = Math.floor(i / 10);
      tmp.set((hash(i, 1) - 0.5) * 1.9 + (c - 1) * 0.5, (hash(i, 2) - 0.5) * 1.0, z - i * 0.42 - hash(i, 3) * 0.3);
      q.setFromEuler(e.set((hash(i, 4) - 0.5) * 0.16, (hash(i, 5) - 0.5) * 0.16, T * (9 + hash(i, 6) * 3)));
      bullets.setMatrixAt(i, m.compose(tmp, q, one));
    }
    bullets.instanceMatrix.needsUpdate = true;
  }

  return {
    scene, zhang, gun, handScope, floatScope, floatGlove, floatClip, wardrobe, members, at, photographer, suits,
    sun, fill, ambient, signal, station, dock, cable, title, wanderer, last, bullets, earth, globeMat, haloMat, burst, gas, ice,
    hatchVisible: () => hatch.visible, setup, hatchState, procession, photograph, fire, thrust, flight, muzzle,
  };
}
