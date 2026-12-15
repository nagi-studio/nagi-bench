/**
 * effects.js — procedural sky, stars, moon, mist, fireflies, water sparks and
 * the illustrated "power flow" motes. None of this drives any mechanism; it
 * is atmosphere and annotation around the physics simulation.
 */
import * as THREE from 'three';
import { makeGlowTexture } from './textures.js';

export function createSky() {
  const geom = new THREE.SphereGeometry(260, 32, 20);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTop: { value: new THREE.Color(0x040711) },
      uMid: { value: new THREE.Color(0x0c1630) },
      uHorizon: { value: new THREE.Color(0x1d2b4d) },
      uWarm: { value: new THREE.Color(0x6d3f2d) },
    },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 uTop, uMid, uHorizon, uWarm;
      varying vec3 vDir;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
        col = mix(col, uTop, smoothstep(0.16, 0.72, h));
        // low warm light-pollution glow behind the city (toward -Z)
        float back = smoothstep(-0.2, 0.9, -d.z) * smoothstep(0.24, 0.0, abs(d.y - 0.015));
        col += uWarm * back * 0.55;
        // very soft cloud veil using layered smooth noise
        vec2 p = d.xz / max(0.18, d.y + 0.25) * 2.0;
        float n = sin(p.x * 1.7 + sin(p.y * 2.3) * 1.4) * 0.5 + 0.5;
        n *= sin(p.y * 1.3 - p.x * 0.6 + 1.2) * 0.5 + 0.5;
        col += vec3(0.05, 0.075, 0.12) * smoothstep(0.35, 0.95, n) * smoothstep(0.02, 0.3, h) * 0.6;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geom, mat);
  mesh.renderOrder = -20;
  mesh.frustumCulled = false;
  return mesh;
}

export function createStars() {
  const group = new THREE.Group();
  const count = 1900;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  let s = 12345;
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  // spherical uniform upper sky
  for (let i = 0; i < count; i++) {
    let x, y, z;
    if (i < count * 0.72) {
      // uniform dome
      const az = rand() * Math.PI * 2, el = Math.asin(0.02 + rand() * 0.97);
      x = Math.cos(el) * Math.cos(az); y = Math.sin(el); z = Math.cos(el) * Math.sin(az);
    } else {
      // milky band: a tilted great circle with gaussian blur
      const t = rand() * Math.PI * 2;
      x = Math.cos(t) * 0.94; y = 0.28 + Math.sin(t) * 0.42; z = Math.sin(t) * 0.94 - 0.15;
      const len = Math.hypot(x, y, z); x /= len; y /= len; z /= len;
      y += (rand() - 0.5) * 0.22; x += (rand() - 0.5) * 0.12; z += (rand() - 0.5) * 0.12;
      const l2 = Math.hypot(x, y, z); x /= l2; y /= l2; z /= l2;
      if (y < 0.015) { y = 0.015 + rand() * 0.1; const l3 = Math.hypot(x, y, z); x /= l3; y /= l3; z /= l3; }
    }
    const R = 210;
    positions[i * 3] = x * R; positions[i * 3 + 1] = y * R; positions[i * 3 + 2] = z * R;
    const warm = rand() > 0.78;
    const bright = 0.45 + rand() * 0.7;
    colors[i * 3] = bright * (warm ? 1.0 : 0.82);
    colors[i * 3 + 1] = bright * (warm ? 0.82 : 0.9);
    colors[i * 3 + 2] = bright * (warm ? 0.6 : 1.0);
    sizes[i] = (rand() < 0.035 ? 3.6 + rand() * 2.6 : 0.9 + rand() * 1.9);
    phases[i] = rand() * Math.PI * 2;
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geom.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  geom.setAttribute('phase', new THREE.BufferAttribute(phases, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { uTime: { value: 0 }, uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) } },
    vertexShader: /* glsl */`
      attribute float size; attribute float phase; attribute vec3 color;
      uniform float uTime; uniform float uPixelRatio;
      varying vec3 vColor; varying float vTw;
      void main() {
        vColor = color;
        vTw = 0.72 + 0.28 * sin(uTime * 1.7 + phase * 7.0);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * vTw * uPixelRatio;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */`
      varying vec3 vColor; varying float vTw;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        float core = smoothstep(0.5, 0.0, d);
        float glow = exp(-d * 9.0) * 0.65;
        float a = (core * 0.45 + glow) * vTw;
        gl_FragColor = vec4(vColor * (0.9 + glow), a);
      }
    `,
  });
  const pts = new THREE.Points(geom, mat);
  pts.frustumCulled = false;
  pts.renderOrder = -15;
  group.add(pts);
  group.userData.material = mat;
  return group;
}

export function createMoon(pos = new THREE.Vector3(-34, 34, -88)) {
  const group = new THREE.Group();
  // soft halo
  const haloMat = new THREE.SpriteMaterial({
    map: makeGlowTexture(128, 'rgba(255,236,200,0.95)', 'rgba(255,205,140,0.25)'),
    color: 0xffe2b8, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
  });
  const halo = new THREE.Sprite(haloMat);
  halo.scale.set(44, 44, 1);
  group.add(halo);
  // moon disc painted on canvas
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(110, 100, 10, 128, 128, 128);
  gr.addColorStop(0, '#fff8e6'); gr.addColorStop(0.6, '#f4dfbd'); gr.addColorStop(0.92, '#d8b58e'); gr.addColorStop(1, '#b9906a');
  g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill();
  let s = 5; const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < 16; i++) {
    g.globalAlpha = 0.10 + rand() * 0.10; g.fillStyle = '#8d7a68';
    g.beginPath(); g.ellipse(40 + rand() * 176, 40 + rand() * 176, 8 + rand() * 26, 6 + rand() * 18, rand() * 3, 0, 7); g.fill();
  }
  g.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(5.2, 48), new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: false, toneMapped: false }));
  disc.position.z = 0.1; group.add(disc);
  group.position.copy(pos);
  group.lookAt(0, 5, 10);
  group.userData = { halo, disc };
  return group;
}

export function createDistantCity() {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: 0x070d19, fog: true });
  const mat2 = new THREE.MeshBasicMaterial({ color: 0x0a1424, fog: true });
  let s = 88; const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < 46; i++) {
    const x = -55 + i * 2.45 + (rand() - 0.5) * 2;
    const z = -34 - rand() * 18;
    const w = 2 + rand() * 3, h = 1.6 + rand() * 3.6, d = 2 + rand() * 3;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), rand() > 0.4 ? mat : mat2);
    m.position.set(x, h / 2, z); group.add(m);
    // roof
    const roof = new THREE.Mesh(new THREE.ConeGeometry(w * 0.85, 1.1 + rand() * 0.8, 4), mat);
    roof.position.set(x, h + 0.55, z); roof.rotation.y = Math.PI / 4; group.add(roof);
  }
  // two distant pagodas
  for (const [px, pz, ph] of [[-27, -42, 11], [31, -48, 13]]) {
    for (let k = 0; k < 5; k++) {
      const w = 2.6 - k * 0.36;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, ph / 5 * 0.68, w), mat);
      b.position.set(px, k * ph / 5 + 1.0, pz); group.add(b);
      const r = new THREE.Mesh(new THREE.ConeGeometry(w * 0.95, 1.1, 6), mat2);
      r.position.set(px, k * ph / 5 + 1.0 + ph / 10 + 0.55, pz); group.add(r);
    }
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.28, 2.2, 5), mat);
    spire.position.set(px, ph + 2.0, pz); group.add(spire);
  }
  // scattered warm window embers in the town
  const count = 220;
  const pos = new Float32Array(count * 3); const col = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (rand() - 0.5) * 110; pos[i * 3 + 1] = 0.6 + rand() * 4.6; pos[i * 3 + 2] = -33 - rand() * 16;
    col[i * 3] = 1.0; col[i * 3 + 1] = 0.58 + rand() * 0.2; col[i * 3 + 2] = 0.25;
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const pm = new THREE.PointsMaterial({
    size: 0.45, map: makeGlowTexture(32, 'rgba(255,220,160,1)', 'rgba(255,170,80,0.3)'),
    vertexColors: true, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, sizeAttenuation: true,
  });
  group.add(new THREE.Points(pg, pm));
  return group;
}

export function createMist(glowTex) {
  const group = new THREE.Group();
  const layers = [];
  const defs = [
    // x, y, z, sx, sy, opacity, color, speed
    [-8, 0.9, -9, 28, 5.5, 0.16, 0x516f9c, 0.024],
    [11, 1.2, -10, 30, 6.5, 0.13, 0x49658f, -0.018],
    [0, 0.7, 7.5, 24, 3.0, 0.055, 0x6b88b3, 0.016],
    [-13, 0.6, 4.5, 16, 2.6, 0.07, 0x5a7aa6, -0.02],
    [14, 0.8, 6.0, 18, 2.8, 0.06, 0x5c78a0, 0.014],
    [0, 13.0, -24, 46, 10, 0.10, 0x2a4064, 0.01],
  ];
  defs.forEach(([x, y, z, sx, sy, op, col, speed], i) => {
    const mat = new THREE.SpriteMaterial({ map: glowTex, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.NormalBlending, fog: false });
    const sp = new THREE.Sprite(mat);
    sp.position.set(x, y, z); sp.scale.set(sx, sy, 1);
    if (i === 5) sp.material.blending = THREE.AdditiveBlending;
    group.add(sp);
    layers.push({ sp, x, y, z, speed, phase: i * 1.7, baseOpacity: op });
  });
  group.userData.update = (t) => {
    for (const l of layers) {
      l.sp.position.x = l.x + Math.sin(t * 0.12 + l.phase) * 1.8 + (t * l.speed * 8 % 4) * 0.2;
      l.sp.position.y = l.y + Math.sin(t * 0.18 + l.phase * 2) * 0.25;
      l.sp.material.opacity = l.baseOpacity * (0.82 + 0.18 * Math.sin(t * 0.33 + l.phase));
    }
  };
  return group;
}

export function createFireflies(glowTex) {
  const count = 70;
  const geom = new THREE.BufferGeometry();
  const base = new Float32Array(count * 3);
  const seed = new Float32Array(count * 4);
  let s = 77; const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < count; i++) {
    base[i * 3] = (rand() - 0.5) * 16;
    base[i * 3 + 1] = 1.0 + rand() * 6.5;
    base[i * 3 + 2] = -3.5 + rand() * 12;
    seed[i * 4] = rand() * 6.28; seed[i * 4 + 1] = 0.3 + rand() * 0.7; seed[i * 4 + 2] = 0.5 + rand() * 1.3; seed[i * 4 + 3] = 0.6 + rand() * 1.2;
  }
  geom.setAttribute('position', new THREE.BufferAttribute(base, 3));
  geom.setAttribute('seed', new THREE.BufferAttribute(seed, 4));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { uTime: { value: 0 }, uMap: { value: glowTex }, uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) } },
    vertexShader: /* glsl */`
      attribute vec4 seed; uniform float uTime, uPixelRatio; varying float vGlow;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.35 * seed.y + seed.x) * 1.2 + sin(uTime * 0.17 + seed.z) * 0.6;
        p.y += sin(uTime * 0.5 * seed.z + seed.x * 2.0) * 0.55;
        p.z += cos(uTime * 0.3 * seed.y + seed.x) * 0.9;
        vGlow = smoothstep(-0.2, 0.8, sin(uTime * (1.2 + seed.w) + seed.x * 3.0));
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = (14.0 + 16.0 * seed.w) * uPixelRatio * (8.0 / max(4.0, -mv.z));
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */`
      uniform sampler2D uMap; varying float vGlow;
      void main() {
        vec4 t = texture2D(uMap, gl_PointCoord);
        gl_FragColor = vec4(1.0, 0.72, 0.34, 1.0) * t * (0.25 + 0.75 * vGlow);
      }
    `,
  });
  const pts = new THREE.Points(geom, mat);
  pts.frustumCulled = false;
  return { points: pts, mat };
}

/** Polyline-sampled points that drift along a power path. */
export class FlowPath {
  constructor({ points, count = 60, color = 0x7fe2ff, size = 0.16, speed = 0.35, reverse = false, glowTex }) {
    this.points = points.map((p) => p.clone());
    this.segs = [];
    let total = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const len = points[i].distanceTo(points[i + 1]);
      this.segs.push({ a: points[i], b: points[i + 1], len, start: total });
      total += len;
    }
    this.total = total;
    this.count = count; this.speed = speed; this.reverse = reverse;
    this.s = new Float32Array(count);
    this.phase = new Float32Array(count);
    this.offset = new Float32Array(count * 3);
    let seed = 5; const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < count; i++) {
      this.s[i] = rand();
      this.phase[i] = rand() * 6.28;
      this.offset[i * 3] = (rand() - 0.5) * 0.22;
      this.offset[i * 3 + 1] = (rand() - 0.5) * 0.22;
      this.offset[i * 3 + 2] = (rand() - 0.5) * 0.22;
    }
    this.positions = new Float32Array(count * 3);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    const aAlpha = new Float32Array(count).fill(1);
    geom.setAttribute('aAlpha', new THREE.BufferAttribute(aAlpha, 1));
    this.material = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      uniforms: { uMap: { value: glowTex }, uColor: { value: new THREE.Color(color) }, uOpacity: { value: 0 }, uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) } },
      vertexShader: /* glsl */`
        attribute float aAlpha; uniform float uPixelRatio; varying float vA;
        void main() {
          vA = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = (14.0 + 10.0 * aAlpha) * uPixelRatio * (7.0 / max(3.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */`
        uniform sampler2D uMap; uniform vec3 uColor; uniform float uOpacity; varying float vA;
        void main() {
          vec4 t = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(uColor * (0.8 + 0.5 * vA), 1.0) * t * uOpacity * vA;
        }
      `,
    });
    this.points = new THREE.Points(geom, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    this.time = 0;
  }
  sample(s, out) {
    s = ((s % 1) + 1) % 1;
    if (this.reverse) s = 1 - s;
    const d = s * this.total;
    let seg = this.segs[this.segs.length - 1];
    for (let i = 0; i < this.segs.length; i++) {
      if (d >= this.segs[i].start && d <= this.segs[i].start + this.segs[i].len) { seg = this.segs[i]; break; }
    }
    const t = seg.len > 1e-6 ? (d - seg.start) / seg.len : 0;
    out.copy(seg.a).lerp(seg.b, t);
    return out;
  }
  update(dt, opacity) {
    this.time += dt;
    this.material.uniforms.uOpacity.value = opacity;
    this.points.visible = opacity > 0.005;
    if (!this.points.visible) return;
    const v = new THREE.Vector3();
    for (let i = 0; i < this.count; i++) {
      const s = (this.s[i] + this.time * this.speed + this.phase[i] * 0.012) % 1;
      this.sample(s, v);
      this.positions[i * 3] = v.x + this.offset[i * 3];
      this.positions[i * 3 + 1] = v.y + this.offset[i * 3 + 1];
      this.positions[i * 3 + 2] = v.z + this.offset[i * 3 + 2];
    }
    this.points.geometry.attributes.position.needsUpdate = true;
  }
}

/** CPU particle pool used for the pouring water stream and bucket splashes. */
export class WaterParticles {
  constructor({ max = 260, size = 0.085, color = 0x8cecff, glowTex }) {
    this.max = max;
    this.pos = new Float32Array(max * 3);
    this.vel = new Float32Array(max * 3);
    this.life = new Float32Array(max);
    this.maxLife = new Float32Array(max);
    this.alpha = new Float32Array(max);
    this.cursor = 0;
    for (let i = 0; i < max; i++) { this.pos[i * 3 + 1] = -99; }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geom.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1));
    this.material = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      uniforms: { uMap: { value: glowTex }, uColor: { value: new THREE.Color(color) }, uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) } },
      vertexShader: /* glsl */`
        attribute float aAlpha; uniform float uPixelRatio; varying float vA;
        void main() {
          vA = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = (10.0 + 8.0 * aAlpha) * uPixelRatio * (6.5 / max(2.5, -mv.z));
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */`
        uniform sampler2D uMap; uniform vec3 uColor; varying float vA;
        void main() { vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.35), 1.0) * t * vA * 0.95; }
      `,
    });
    this.points = new THREE.Points(geom, this.material);
    this.points.frustumCulled = false; this.points.renderOrder = 4;
  }
  emit(x, y, z, vx, vy, vz, life = 0.7, size = 1) {
    const i = this.cursor; this.cursor = (this.cursor + 1) % this.max;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.life[i] = this.maxLife[i] = life * (0.7 + 0.5 * Math.random());
    this.alpha[i] = size;
  }
  update(dt) {
    const g = -6.2;
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) { this.alpha[i] = 0; continue; }
      this.life[i] -= dt;
      this.vel[i * 3 + 1] += g * dt;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      this.alpha[i] = Math.max(0, this.life[i] / this.maxLife[i]);
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.aAlpha.needsUpdate = true;
  }
}
