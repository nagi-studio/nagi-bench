import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial, voxelModel, voxelSphere } from "@agentbench/voxel-kit";
import { V, box, boxesGeometry, canvasTex, cl, ease, glow, mix, noise3, rnd, seg, setInst, std, unit, vox, Burst } from "./util";
import { Actor } from "./cast";

/** 太空：地球、太阳、远岸号船壳、脚手架与居住舱。船壳甲板为 y=0，船身沿 X 轴。 */
const EARTH_AT = V(520, -260, 1700), R = 470;
const EDIR = EARTH_AT.clone().normalize();
const EUP = V(0, 1, 0).addScaledVector(EDIR, -EDIR.y).normalize();
const ESIDE = V().crossVectors(EDIR, EUP);
const LIMB = (Math.asin(R / EARTH_AT.length()) * 180) / Math.PI;

/** 4117 号铆钉的位置；向 -X 编号递增。 */
export const HERO = V(0.75, 0, 2.65);
export const HATCH = V(-6, 15.4, -35.2);
const LANE = [V(26, 5, 11), V(12, 8.5, 2), V(2, 11, -14), HATCH.clone()];

function earthMaterial() {
  return new THREE.ShaderMaterial({
    vertexColors: true, uniforms: { sun: { value: V(0, 1, 0) } },
    vertexShader: `varying vec3 vC,vN,vF; void main(){ vC=color; vN=normalize(mat3(modelMatrix)*position); vF=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 vC,vN,vF; uniform vec3 sun;
      void main(){ float d=dot(normalize(vN),sun); float day=smoothstep(-.09,.34,d); float dusk=exp(-pow((d-.02)*8.,2.));
        float f=.74+.26*max(0.,dot(vF,normalize(sun+vec3(0.,.35,-.6))));
        vec3 c=vC*day*f*1.05+vC*vec3(1.6,.62,.28)*dusk*.5+vC*vec3(.010,.018,.034);
        float land=step(vC.b*1.02,vC.g); float city=step(.965,fract(sin(dot(floor(vN*58.),vec3(12.9,78.2,37.7)))*4375.5));
        c+=vec3(1.,.55,.2)*city*land*(1.-smoothstep(-.12,.02,d))*.55;
        gl_FragColor=vec4(c,1.); }`,
  });
}

function hullGeometry() {
  const X = 240, Y = 24, Z = 36, c = new THREE.Color();
  return buildVoxelGeometry({
    size: [X, Y, Z],
    at(x, y, z) {
      const cz = Math.abs(z + 0.5 - Z / 2), cy = Y - 1 - y;
      const taper = x > 196 ? (x - 196) * 0.36 : 0;
      if (cz > 18 - taper || cy < taper * 0.35 || cy > 23 - taper * 0.7) return null;
      if (cz > 15 && (cy < cz - 15 || y < cz - 15)) return null;
      // 船头尚未蒙皮：只剩肋骨，像一具巨兽的骨架
      const rib = x > 168;
      if (rib && !(x % 8 < 2 || (cz < 1.6 && (cy < 2 || y < 2)) || (Math.abs(cz - 13) < 1 && cy < 2))) return null;
      if (rib && cz < 15.5 - taper && cy > 1 + taper * 0.35 && y > 1 + taper * 0.7) return null;
      const seam = x % 8 === 0 || (z + 4) % 8 === 0;
      if (y === Y - 1 && seam && !rib) return null;
      const p = rnd(Math.floor(x / 8) * 3.3 + Math.floor((z + 4) / 8) * 19.1 + Math.floor(y / 8) * 7.7);
      const base = rib ? 0x6b5a4c : p > 0.93 ? 0xa9643a : p > 0.86 ? 0x4a5661 : 0x9aa0a4;
      c.setHex(base).multiplyScalar((seam ? 0.45 : 0.86 + p * 0.22) * (0.93 + 0.14 * rnd(x * 1.3 + y * 7.1 + z * 31.7)));
      return c.getHex();
    },
  }, { voxel: 0.5 });
}

const rivetGeo = boxesGeometry([
  [0.25, 0.05, 0.25, 0, -0.05, 0, 0x8f8b84],
  [0.15, 0.05, 0.25, 0, 0, 0, 0xb9b4aa], [0.25, 0.05, 0.15, 0, 0, 0, 0xb0aba1],
  [0.15, 0.05, 0.05, 0, 0.05, 0, 0x3c3a38], [0.05, 0.05, 0.15, 0, 0.05, 0, 0x3c3a38],
]);
const shankGeo = buildVoxelGeometry({ size: [5, 14, 5], at: (x, y, z) => {
  const d = Math.max(Math.abs(x - 2), Math.abs(z - 2)), corner = Math.abs(x - 2) + Math.abs(z - 2);
  if (y > 10) return corner > 3 || (y === 13 && d > 1) ? null : 0xb9b4aa;
  return d > 1 ? null : y % 2 ? 0x8a8782 : 0x6d6a66;
} }, { voxel: 0.05 });

export function makeSpace(scene: THREE.Scene) {
  const g = new THREE.Group();
  scene.add(g);

  // ——— 天体 ———
  const sky = new THREE.Group();
  g.add(sky);
  const N = 1900, sp = new Float32Array(N * 3), sc = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const u = rnd(i) * 2 - 1, a = rnd(i + 5000) * 6.283, s = Math.sqrt(1 - u * u), b = 0.25 + Math.pow(rnd(i + 900), 5) * 1.5, w = rnd(i + 77);
    sp.set([s * Math.cos(a) * 4500, u * 4500, s * Math.sin(a) * 4500], i * 3);
    sc.set([b * (0.8 + 0.3 * w), b * 0.92, b * (1.15 - 0.3 * w)], i * 3);
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
  sg.setAttribute("color", new THREE.BufferAttribute(sc, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ size: 2, sizeAttenuation: false, vertexColors: true, depthWrite: false }));
  stars.frustumCulled = false;
  sky.add(stars);

  const eM = earthMaterial(), vr = 52;
  const earth = new THREE.Mesh(voxelSphere(vr, (x, y, z, depth) => {
    if (depth < 0.95) return 0; // 内部不可见，跳过噪声计算
    const s = 0.062, lat = Math.abs(y - vr) / vr;
    const cloud = noise3(x * 0.1 + 30, y * 0.19, z * 0.1) * 0.65 + noise3(x * 0.24, y * 0.4, z * 0.24 + 9) * 0.35;
    if (cloud > 0.6) return cloud > 0.67 ? 0xf0eee8 : 0xc4cfd8;
    const land = noise3(x * s, y * s + 7, z * s) * 0.7 + noise3(x * 0.15, y * 0.15, z * 0.15) * 0.3;
    if (lat > 0.88) return 0xe6ebee;
    if (land > 0.55) return land > 0.67 ? 0x8d7a50 : lat < 0.3 && land > 0.6 ? 0xa88f56 : 0x44693f;
    return land > 0.51 ? 0x2c6d8c : 0x15406f;
  }, { voxel: R / vr }), eM);
  earth.position.copy(EARTH_AT);
  sky.add(earth);

  const hM = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { dir: { value: new THREE.Vector2(0, 1) }, k: { value: 1 }, warm: { value: 0 } },
    vertexShader: `varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec2 p; uniform vec2 dir; uniform float k,warm; void main(){
      float r=length(p); float d=floor((r-1.)*90.)/90.; if(r<.97||r>1.9) discard;
      float a=pow(max(0.,dot(p/r,dir)*.5+.5),mix(1.6,7.,warm));
      float g=exp(-max(d,0.)*22.)*1.1+exp(-max(d,0.)*5.)*.16;
      vec3 c=mix(vec3(.28,.55,1.),vec3(1.7,.62,.2),warm*a); gl_FragColor=vec4(c*g*a*k,1.); }`,
  });
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), hM);
  halo.position.copy(EARTH_AT);
  halo.scale.setScalar(R);
  halo.lookAt(0, 0, 0);
  sky.add(halo);

  const sunM = glow(0xffe2b0, 9);
  const sunMesh = new THREE.Mesh(unit, sunM);
  sunMesh.scale.setScalar(150);
  sky.add(sunMesh);

  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  g.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0x8fb0dd, 0x1a1c26, 0.25);
  g.add(hemi);
  const key = new THREE.PointLight(0xffffff, 0, 14, 1.6), accent = new THREE.PointLight(0xffffff, 0, 60, 1.4);
  g.add(key, accent);

  // ——— 船坞 ———
  const yard = new THREE.Group();
  g.add(yard);
  const hullM = voxelMaterial({ roughness: 0.62, metalness: 0.25 });
  const hull = new THREE.Mesh(hullGeometry(), hullM);
  hull.position.y = -6;
  hull.castShadow = hull.receiveShadow = true;
  yard.add(hull);
  vox(yard, [14, 26, 26], 0.5, [-63.5, -6, 0], (x, y, z) => {
    const r = Math.max(Math.abs((y % 13) - 6), Math.abs((z % 13) - 6));
    return r > 5 - x * 0.12 ? null : r < 3 && x < 6 ? null : 0x3f444b;
  }, 0.12);
  // 甲板上的设备箱、管线
  const props = std(0x6f767c, { roughness: 0.7, metalness: 0.3 }), dark = std(0x2b2f35), orange = std(0xb8622c);
  for (let i = 0; i < 26; i++) {
    const x = -54 + i * 3.4, z = (i % 2 ? 1 : -1) * (5.4 + rnd(i) * 1.6);
    if (Math.abs(x) < 7) continue;
    box(yard, [1 + rnd(i + 3) * 1.6, 0.5 + rnd(i + 7), 0.9 + rnd(i + 9)], [x, 0.4, z], i % 5 ? props : orange);
  }
  box(yard, [70, 0.3, 0.3], [-18, 0.2, -4.6], dark);
  box(yard, [70, 0.22, 0.22], [-18, 0.15, -5.2], orange);

  // 脚手架
  const beams: number[][] = [];
  const frame = (x: number) => {
    for (const s of [-1, 1]) beams.push([0.7, 34, 0.7, x, -4, s * 16], [0.7, 0.7, 32, x, s * 17 - 4, 0], [0.45, 0.45, 6.6, x, 5.5, s * 12.7], [0.45, 0.45, 6.6, x, -13, s * 12.7]);
  };
  for (let i = 0; i < 9; i++) frame(-56 + i * 14);
  for (const y of [13, -21]) for (const z of [-16, 16]) beams.push([113, 0.7, 0.7, 0, y, z]);
  for (let i = 0; i < 8; i++) for (const z of [-16, 16]) beams.push([14, 0.4, 0.4, -49 + i * 14, 5.5, z], [14, 0.4, 0.4, -49 + i * 14, -13, z]);
  const scaf = new THREE.InstancedMesh(unit, std(0xa8752f, { roughness: 0.75 }), beams.length);
  beams.forEach((b, i) => setInst(scaf, i, b[3], b[4], b[5], b[0], b[1], b[2]));
  scaf.castShadow = scaf.receiveShadow = true;
  scaf.frustumCulled = false;
  yard.add(scaf);
  const lamps = new THREE.InstancedMesh(unit, glow(0xffc873, 3.2), 54);
  let li = 0;
  for (let i = 0; i < 9; i++) for (const y of [12.4, 5.1, -20]) for (const z of [-15.4, 15.4]) setInst(lamps, li++, -56 + i * 14, y, z, 0.5, 0.25, 0.5);
  lamps.frustumCulled = false;
  yard.add(lamps);

  // 居住舱：亮着灯的窗，一扇绿灯舱门
  const hab = new THREE.Group();
  hab.position.set(-6, 16, -42);
  g.add(hab);
  vox(hab, [60, 22, 24], 0.5, [0, 0, 0], (x, y, z) => {
    const e = +(x < 1 || x > 58) + +(y < 1 || y > 20) + +(z < 1 || z > 22);
    if (e > 1) return null;
    if (z === 23 && Math.abs(x - 29.5) < 3.6 && Math.abs(y - 9.5) < 3.6) return null;
    return x % 10 === 0 ? 0x6b7178 : y > 15 && y < 18 ? 0x3b5470 : 0xb9bab6;
  }, 0.06);
  const win = new THREE.InstancedMesh(unit, glow(0xffd9a0, 2.4), 18);
  for (let i = 0; i < 18; i++) setInst(win, i, -13 + (i % 9) * 3.25 + (i % 9 > 3 ? 0.4 : 0), i < 9 ? 3.4 : -3.6, 6.01, 1.5, 0.7, 0.1);
  hab.add(win);
  const hatchIn = box(hab, [3.4, 3.4, 0.2], [0, -0.7, 5.3], glow(0xffe3b8, 2.2), false);
  const lampM = glow(0x47ff9a, 4);
  box(hab, [0.6, 0.6, 0.4], [2.7, 1.6, 6.1], lampM, false);
  for (const s of [-1, 1]) {
    box(hab, [16, 0.3, 9], [s * 25, 0, 0], std(0x1d3357, { metalness: 0.5, roughness: 0.4 }));
    box(hab, [3, 0.5, 0.5], [s * 16, 0, 0], dark);
  }

  // ——— 铆钉 ———
  const rows: number[] = [HERO.z, -1.65, 1.65, -2.65];
  const rv: THREE.Vector3[] = [];
  for (const z of rows) for (let x = -47; x < 23; x++) {
    const px = x + 0.75;
    if (((px + 60) % 4) < 0.6) continue;
    rv.push(V(px, 0, z));
  }
  for (let x = -44; x < 24; x += 4) for (let z = -7.5; z < 8; z += 1) if (Math.abs(Math.abs(z) - 2.2) > 0.9) rv.push(V(x + 0.72, 0, z), V(x - 0.24, 0, z));
  const heroIdx = rv.findIndex((p) => p.distanceTo(HERO) < 0.01);
  const rivM = voxelMaterial({ roughness: 0.42, metalness: 0.35 });
  const rivets = new THREE.InstancedMesh(rivetGeo, rivM, rv.length);
  rivets.castShadow = rivets.receiveShadow = true;
  rivets.frustumCulled = false;
  yard.add(rivets);
  const near = rv.map((p, i) => i).filter((i) => i !== heroIdx && Math.abs(rv[i].x) < 17);
  // 日落时将被挤射出去的那一批
  const firing = near.filter((i) => rnd(i * 1.9 + 4) > 0.3).sort((a, b) => rnd(a) - rnd(b)).slice(0, 170);
  const SHOTS = firing.map((i, k) => ({ i, t: 245.6 + Math.pow(k / firing.length, 1.7) * 25 + rnd(k) * 0.9, vx: (rnd(k + 20) - 0.5) * 0.5, vz: (rnd(k + 60) - 0.5) * 0.5 }));
  const sockTex = canvasTex(32, 32, (c) => {
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
      const d = Math.hypot(x - 15.5, y - 15.5);
      c.fillStyle = d < 8.5 ? "#020203" : d < 10.5 ? "#5b5048" : d < 13 ? "#c9c2b4" : "rgba(0,0,0,0)";
      c.fillRect(x, y, 1, 1);
    }
  });
  const holes = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshStandardMaterial({ map: sockTex, transparent: true, alphaTest: 0.5, roughness: 0.6 }), SHOTS.length + 1);
  holes.frustumCulled = false;
  yard.add(holes);
  const flyers = new THREE.InstancedMesh(unit, glow(0xffa24a, 7), SHOTS.length);
  flyers.frustumCulled = false;
  g.add(flyers);
  const flyHead = new THREE.InstancedMesh(shankGeo, rivM, SHOTS.length);
  flyHead.frustumCulled = false;
  g.add(flyHead);

  // 编号漆字
  for (let k = -3; k <= 3; k++) {
    const n = 4117 + k;
    const t = canvasTex(64, 24, (c) => {
      c.font = "bold 21px monospace"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillStyle = "#e9e2d2"; c.fillText(String(n), 32, 13);
      for (let i = 0; i < 60; i++) c.clearRect(rnd(i + n) * 64, rnd(i * 3 + n) * 24, 1.4, 1.4);
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.21), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2 }));
    m.rotation.set(-Math.PI / 2, 0, Math.PI);
    m.position.set(HERO.x - k, 0.006, HERO.z - 0.34);
    m.receiveShadow = true;
    if (((HERO.x - k + 60) % 4) > 0.6) yard.add(m);
  }

  // 主角铆钉（可单独运动 / 尾声里的新铆钉）
  const heroRivet = new THREE.Mesh(shankGeo, rivM.clone());
  heroRivet.castShadow = true;
  yard.add(heroRivet);

  // ——— 演员 ———
  const zhou = new Actor(g, "zhou", "suitZhou", 1.78, "周屿", true);
  const wen = new Actor(g, "wen", "suitWen", 1.7, "闻溪", true);
  const hao = new Actor(g, "hao", "suitHao", 1.76, "郝成钧", true);
  const crew = Array.from({ length: 15 }, (_, i) => new Actor(g, "crew", i % 3 ? "suitCrew" : "suitCrew2", 1.68 + rnd(i) * 0.16, "", true));
  const wrenchGeo = voxelModel({ palette: { a: 0xb8bcc0, r: 0xc05a2c, d: 0x54585e }, layers: [["....aa..", "rrraaaa.", "rrrddaaa", "....aa.."], ["....aa.a", "rrraaaaa", "rrrddaaa", "....aa.a"]], voxel: 1.1 });
  const wrench = new THREE.Mesh(wrenchGeo, voxelMaterial({ metalness: 0.4, roughness: 0.5 }));
  g.add(wrench);
  const PX = 1.78 / 32;
  wrench.scale.setScalar(PX);
  const tether = new THREE.InstancedMesh(unit, std(0xd9772b), 40);
  tether.frustumCulled = false;
  g.add(tether);

  // ——— 粒子 ———
  const white = new THREE.MeshBasicMaterial({ color: 0xcfe0f0, transparent: true, opacity: 0.3, depthWrite: false });
  const bursts = {
    plume: new Burst(g, white, { n: 260, size: 0.022, life: 1.7, speed: 3.4, spread: 0.26, drag: 0.7, emit: 4.2, grow: 1.6 }),
    ice: new Burst(g, std(0xeaf4ff, { emissive: 0x33475c, roughness: 0.2 }), { n: 150, size: 0.022, life: 9, speed: 1.1, spread: 0.8, drag: 0.25, emit: 2.5, seed: 4 }),
    leak: new Burst(g, white, { n: 900, size: 0.02, life: 1.5, speed: 3.2, spread: 0.24, drag: 0.8, emit: 34, grow: 1.6, seed: 15 }),
    frost: new Burst(g, std(0xeaf4ff, { emissive: 0x33475c, roughness: 0.2 }), { n: 420, size: 0.016, life: 5, speed: 1.3, spread: 0.6, drag: 0.25, emit: 34, seed: 24 }),
    weld: new Burst(g, glow(0x9fd0ff, 5), { n: 700, size: 0.02, life: 0.6, speed: 2.4, spread: 0.9, emit: 16, stretch: 3, seed: 3 }),
    chips: new Burst(g, glow(0xffb566, 4), { n: 46, size: 0.03, life: 1.6, speed: 7, spread: 0.8, stretch: 3, seed: 6 }),
    jet: new Burst(g, white, { n: 420, size: 0.03, life: 0.8, speed: 3, spread: 0.16, emit: 12, grow: 2.4, seed: 8 }),
  };
  const jets = crew.map((_, i) => new Burst(g, white, { n: 300, size: 0.05, life: 1, speed: 3.4, spread: 0.14, emit: 14, grow: 2.4, seed: i + 11 }));

  const sunDir = V(), focus = V(), tmp = V(), col = new THREE.Color();
  const api = {
    g, sky, yard, hab, sun, hemi, key, accent, zhou, wen, hao, crew, wrench, bursts, jets, heroRivet, hatchIn, sunDir, rv, SHOTS, heroIdx,
    /** 每帧归零：隐藏所有非本镜头元素。 */
    reset() {
      for (const a of [zhou, wen, hao, ...crew]) a.g.visible = false;
      for (const b of [...Object.values(bursts), ...jets]) b.hide();
      wrench.visible = tether.visible = heroRivet.visible = false;
      flyers.visible = flyHead.visible = false;
      key.intensity = accent.intensity = 0;
      hab.visible = yard.visible = true;
      wrench.parent !== g && g.add(wrench);
      lampM.color.setHex(0x47ff9a).multiplyScalar(4);
      hatchIn.visible = true;
    },
    alarmLamp(t: number) { lampM.color.setHex(0xff3a24).multiplyScalar(Math.sin(t * 9) > 0 ? 9 : 1.2); },
    /** el：太阳高于地球边缘的角度（度）；负值即没入地球。返回日照强度 0..1。 */
    setSun(el: number, side = 0, around = V(), shadow = 16) {
      const a = ((LIMB + el) * Math.PI) / 180, s = (side * Math.PI) / 180;
      sunDir.copy(EDIR).multiplyScalar(Math.cos(a) * Math.cos(s)).addScaledVector(EUP, Math.sin(a)).addScaledVector(ESIDE, Math.sin(s)).normalize();
      const lit = cl((el + 1.3) / 2.6), warm = 1 - seg(el, 1, 13);
      sunMesh.position.copy(sunDir).multiplyScalar(3600);
      sunMesh.lookAt(0, 0, 0);
      sunMesh.visible = el > -4;
      sunM.color.setRGB(1, mix(0.88, 0.5, warm), mix(0.7, 0.18, warm)).multiplyScalar(9);
      col.setRGB(1, mix(0.95, 0.45, warm), mix(0.88, 0.16, warm));
      sun.color.copy(col);
      sun.intensity = lit * mix(3.6, 3, warm);
      focus.copy(around);
      sun.target.position.copy(focus);
      sun.position.copy(focus).addScaledVector(sunDir, 80);
      const c = sun.shadow.camera;
      if (c.right !== shadow) { c.left = c.bottom = -shadow; c.right = c.top = shadow; c.near = 1; c.far = 200; c.updateProjectionMatrix(); }
      hemi.intensity = mix(0.13, 0.34, ease(seg(el, -2, 14)));
      eM.uniforms.sun.value.copy(sunDir);
      hM.uniforms.dir.value.set(-Math.sin(s) * 3, Math.sin(a)).normalize();
      hM.uniforms.warm.value = 1 - seg(el, -0.5, 9);
      hM.uniforms.k.value = mix(0.9, 1.9, warm) * cl((el + 7) / 6, 0.25);
      return lit;
    },
    /** 铆钉阵列：loose 0..1 向外挤出，fireT 之后射出。 */
    setRivets(t: number, loose = 0, hero: "in" | "gone" | "new" = "gone", fire = false) {
      rv.forEach((p, i) => {
        const k = i === heroIdx ? 0 : loose * Math.pow(rnd(i * 1.9 + 4), 2.2);
        const j = k > 0.12 ? Math.sin(t * 31 + i * 2) * 0.05 * k : 0;
        setInst(rivets, i, p.x, 0.075 + k * 0.2, p.z, 1, 1, 1, j, 0, j * 0.7);
      });
      let h = 0;
      setInst(holes, h++, HERO.x, 0.008, HERO.z, hero === "gone" ? 1 : 0, 1, 1, -Math.PI / 2);
      if (hero !== "in") setInst(rivets, heroIdx, 0, -50, 0, 0);
      flyers.visible = flyHead.visible = fire;
      SHOTS.forEach((s, k) => {
        const p = rv[s.i], a = fire ? t - s.t : -1, on = a > 0;
        setInst(holes, h++, p.x, 0.008, p.z, on ? 1 : 0, 1, 1, -Math.PI / 2);
        if (on) setInst(rivets, s.i, 0, -50, 0, 0);
        const y = a * 10, v = on && a < 4;
        setInst(flyers, k, p.x + s.vx * y * 0.2, y - Math.min(2.8, y) / 2, p.z + s.vz * y * 0.2, v ? 0.055 : 0, Math.min(2.8, y), 0.055, s.vz * 0.2, 0, -s.vx * 0.2);
        setInst(flyHead, k, p.x + s.vx * y * 0.2, y, p.z + s.vz * y * 0.2, v ? 1 : 0, 1, 1, 0, a * 9, 0);
      });
      for (const m of [rivets, holes, flyers, flyHead]) m.instanceMatrix.needsUpdate = true;
    },
    holdWrench(a: Actor) {
      a.fig.anchors.handR.add(wrench);
      wrench.scale.setScalar(1);
      wrench.position.set(0, 0, 3);
      wrench.rotation.set(0, 0, Math.PI / 2);
      wrench.visible = true;
    },
    looseWrench(p: THREE.Vector3, t: number) {
      wrench.scale.setScalar(PX);
      wrench.position.copy(p);
      wrench.rotation.set(t * 0.8, t * 0.5, t * 0.3);
      wrench.visible = true;
    },
    /** 橙色安全绳：两端点间的悬垂曲线。 */
    setTether(a: THREE.Vector3, b: THREE.Vector3, slack: number, t: number) {
      tether.visible = true;
      const at = (u: number, o: THREE.Vector3) => o.lerpVectors(a, b, u).add(V(Math.sin(u * 6 + t * 0.5) * slack * 0.4, Math.sin(u * Math.PI) * slack, Math.cos(u * 5 + t * 0.4) * slack * 0.3).multiplyScalar(Math.sin(u * Math.PI)));
      const p = V(), q = V(), e = new THREE.Euler();
      for (let i = 0; i < 40; i++) {
        at(i / 40, p); at((i + 1) / 40, q);
        const L = p.distanceTo(q);
        tmp.subVectors(q, p).normalize();
        e.setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), tmp));
        setInst(tether, i, (p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2, 0.035, 0.035, L * 0.86, e.x, e.y, e.z);
      }
      tether.instanceMatrix.needsUpdate = true;
    },
    lane(u: number, o = V()) {
      const k = cl(u) * 3, i = Math.min(2, Math.floor(k)), f = k - i;
      const p = (j: number) => LANE[Math.min(3, Math.max(0, j))];
      const [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
      const h = (x: "x" | "y" | "z") => 0.5 * (2 * b[x] + (c[x] - a[x]) * f + (2 * a[x] - 5 * b[x] + 4 * c[x] - d[x]) * f * f + (3 * b[x] - a[x] - 3 * c[x] + d[x]) * f * f * f);
      return o.set(h("x"), h("y"), h("z"));
    },
    crewU(i: number, t: number) {
      const base = 0.06 + i * 0.05 + (t - 187) * 0.0055, d = Math.max(0, t - 231.6 - (15 - i) * 0.13);
      return base + 0.0115 * Math.pow(d, 1.7);
    },
    setCrew(t: number, alarm: boolean) {
      crew.forEach((a, i) => {
        const u = api.crewU(i, t);
        if (u >= 0.995) return;
        const off = V(rnd(i) - 0.5, rnd(i + 9) - 0.5, rnd(i + 19) - 0.5).multiplyScalar(2.6 * (1 - u));
        const p = api.lane(u, V()).add(off), q = api.lane(u + 0.02, V()).add(off).sub(p).normalize();
        const w = Math.sin(t * (alarm ? 5 : 1.1) + i * 2);
        a.fly(p, Math.atan2(q.x, q.z), alarm ? 1.15 : 0.75, w * 0.12);
        a.act(t, { armR: [alarm ? -2.3 + w * 0.4 : -0.5 + w * 0.2, 0, -0.35], armL: [alarm ? -0.4 - w * 0.4 : -0.3 - w * 0.2, 0, 0.35], legR: [0.1 + w * 0.14, 0, 0], legL: [0.2 - w * 0.14, 0, 0], neck: [-0.55, 0, 0] }, alarm ? "wide" : undefined);
        if (alarm) {
          const t0 = 231.6 + (15 - i) * 0.13;
          jets[i].at(t - t0, (b) => api.lane(api.crewU(i, t0 + b), V()).add(off), q.clone().negate());
        }
      });
    },
  };
  return api;
}
export type Space = ReturnType<typeof makeSpace>;
