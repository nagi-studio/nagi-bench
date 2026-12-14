import * as THREE from 'three';
import { writeFileSync, mkdirSync } from 'node:fs';

function parseColor(value) {
  if (value && value.r !== undefined) return [value.r, value.g, value.b, value.a ?? 1];
  if (typeof value !== 'string') return [1, 1, 1, 1];
  if (value.startsWith('#')) {
    let h = value.slice(1);
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    if (h.length === 6) return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255, 1];
    if (h.length === 8) return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255, parseInt(h.slice(6, 8), 16) / 255];
  }
  return [1, 1, 1, 1];
}

class MockCanvas {
  constructor() { this.width = 0; this.height = 0; this._pixels = null; this._ctx = null; }
  getContext() {
    if (this._ctx) return this._ctx;
    const canvas = this;
    if (!canvas._pixels && canvas.width && canvas.height) canvas._pixels = new Uint8ClampedArray(canvas.width * canvas.height * 4);
    this._ctx = {
      imageSmoothingEnabled: false,
      fillStyle: '#000', strokeStyle: '#000', lineWidth: 1, font: '10px sans-serif',
      fillRect(x, y, w, h) {
        if (!canvas._pixels) return;
        const c = parseColor(this.fillStyle);
        for (let yy = Math.max(0, y | 0); yy < Math.min(canvas.height, (y + h) | 0); yy++) {
          for (let xx = Math.max(0, x | 0); xx < Math.min(canvas.width, (x + w) | 0); xx++) {
            const i = (yy * canvas.width + xx) * 4;
            const a = c[3];
            canvas._pixels[i] = canvas._pixels[i] * (1 - a) + c[0] * 255 * a;
            canvas._pixels[i + 1] = canvas._pixels[i + 1] * (1 - a) + c[1] * 255 * a;
            canvas._pixels[i + 2] = canvas._pixels[i + 2] * (1 - a) + c[2] * 255 * a;
            canvas._pixels[i + 3] = canvas._pixels[i + 3] * (1 - a) + 255 * a;
          }
        }
      },
      clearRect(x, y, w, h) {
        if (!canvas._pixels) return;
        for (let yy = Math.max(0, y | 0); yy < Math.min(canvas.height, (y + h) | 0); yy++) {
          for (let xx = Math.max(0, x | 0); xx < Math.min(canvas.width, (x + w) | 0); xx++) {
            const i = (yy * canvas.width + xx) * 4;
            canvas._pixels[i] = canvas._pixels[i + 1] = canvas._pixels[i + 2] = canvas._pixels[i + 3] = 0;
          }
        }
      },
      getImageData(x, y, w, h) {
        const data = new Uint8ClampedArray(w * h * 4);
        if (canvas._pixels) {
          for (let yy = 0; yy < h; yy++) data.set(canvas._pixels.subarray(((y + yy) * canvas.width + x) * 4, ((y + yy) * canvas.width + x + w) * 4), yy * w * 4);
        }
        return { data, width: w, height: h };
      },
      putImageData(image, x, y) {
        if (!canvas._pixels) return;
        for (let yy = 0; yy < image.height; yy++) canvas._pixels.set(image.data.subarray(yy * image.width * 4, (yy + 1) * image.width * 4), ((y + yy) * canvas.width + x) * 4);
      },
      createRadialGradient() { return { addColorStop() {} }; },
      strokeRect() {}, fillText() {}
    };
    return this._ctx;
  }
  toJSON() { return {}; }
}

globalThis.document = { createElement: (tag) => { if (tag !== 'canvas') throw new Error(tag); return new MockCanvas(); } };
const { buildFilm } = await import('../src/shots.js');
const { FILM_DURATION } = await import('../src/cues.js');

const W = 720, H = 405;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, W / H, 0.08, 600);
const context = { scene, camera, groups: [] };
const { shots } = buildFilm(context);
mkdirSync('previews', { recursive: true });

const lightDir = new THREE.Vector3(-0.45, 0.8, 0.65).normalize();
const va = new THREE.Vector3(), vb = new THREE.Vector3(), vc = new THREE.Vector3();
const edge = (a, b, p) => (p[0] - b[0]) * (a[1] - b[1]) - (a[0] - b[0]) * (p[1] - b[1]);

function sampleTexture(texture, u, v) {
  const image = texture?.image;
  const pixels = image?._pixels;
  if (!pixels || !image.width || !image.height) return [1, 1, 1, 1];
  const x = Math.max(0, Math.min(image.width - 1, Math.floor(u * image.width)));
  const y = Math.max(0, Math.min(image.height - 1, Math.floor(v * image.height)));
  const i = (y * image.width + x) * 4;
  return [pixels[i] / 255, pixels[i + 1] / 255, pixels[i + 2] / 255, pixels[i + 3] / 255];
}

function renderFrame(path) {
  const frame = new Uint8Array(W * H * 3);
  frame.fill(2);
  const zbuf = new Float32Array(W * H); zbuf.fill(Infinity);
  scene.updateMatrixWorld(true);
  camera.updateMatrixWorld(true);
  camera.matrixWorldInverse.copy(camera.matrixWorld).invert();

  scene.traverseVisible((node) => {
    if (node.isPoints) {
      const attr = node.geometry.attributes.position;
      for (let i = 0; i < attr.count; i++) {
        va.fromBufferAttribute(attr, i).applyMatrix4(node.matrixWorld).project(camera);
        if (va.z < -1 || va.z > 1) continue;
        const x = Math.floor((va.x * 0.5 + 0.5) * W), y = Math.floor((-va.y * 0.5 + 0.5) * H);
        if (x < 0 || y < 0 || x >= W || y >= H) continue;
        const j = (y * W + x) * 3;
        frame[j] = 150; frame[j + 1] = 175; frame[j + 2] = 195;
      }
      return;
    }
    if (node.isSprite) {
      va.setFromMatrixPosition(node.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
      const depth = -va.z;
      va.project(camera);
      if (depth <= 0.1 || va.z < -1 || va.z > 1) return;
      const cx = (va.x * 0.5 + 0.5) * W, cy = (-va.y * 0.5 + 0.5) * H;
      const radius = Math.max(2, Math.abs(node.scale.x) * H / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * depth) * 0.5);
      const col = node.material.color ?? new THREE.Color(0xffffff);
      for (let y = Math.max(0, cy - radius | 0); y < Math.min(H, cy + radius); y++) for (let x = Math.max(0, cx - radius | 0); x < Math.min(W, cx + radius); x++) {
        const d = Math.hypot(x - cx, y - cy) / radius;
        if (d > 1) continue;
        const a = Math.pow(1 - d, 2) * node.material.opacity;
        const j = (y * W + x) * 3;
        frame[j] = Math.min(255, frame[j] + col.r * 255 * a);
        frame[j + 1] = Math.min(255, frame[j + 1] + col.g * 255 * a);
        frame[j + 2] = Math.min(255, frame[j + 2] + col.b * 255 * a);
      }
      return;
    }
    if (!node.isMesh) return;
    const geometry = node.geometry;
    const pos = geometry.attributes.position;
    const normal = geometry.attributes.normal;
    const uv = geometry.attributes.uv;
    const colors = geometry.attributes.color;
    const index = geometry.index;
    const mat = node.material;
    if (!pos || Array.isArray(mat)) return;
    const count = index ? index.count : pos.count;
    for (let i = 0; i < count; i += 3) {
      const ia = index ? index.getX(i) : i, ib = index ? index.getX(i + 1) : i + 1, ic = index ? index.getX(i + 2) : i + 2;
      va.fromBufferAttribute(pos, ia).applyMatrix4(node.matrixWorld);
      vb.fromBufferAttribute(pos, ib).applyMatrix4(node.matrixWorld);
      vc.fromBufferAttribute(pos, ic).applyMatrix4(node.matrixWorld);
      const n = new THREE.Vector3().subVectors(vb, va).cross(new THREE.Vector3().subVectors(vc, va)).normalize();
      const diffuse = mat.isMeshBasicMaterial ? 1 : 0.40 + 0.60 * Math.max(0, n.dot(lightDir));
      const pa = va.clone().project(camera), pb = vb.clone().project(camera), pc = vc.clone().project(camera);
      if (pa.z < -1 || pb.z < -1 || pc.z < -1 || pa.z > 1 || pb.z > 1 || pc.z > 1) continue;
      const a = [(pa.x * 0.5 + 0.5) * W, (-pa.y * 0.5 + 0.5) * H];
      const b = [(pb.x * 0.5 + 0.5) * W, (-pb.y * 0.5 + 0.5) * H];
      const c = [(pc.x * 0.5 + 0.5) * W, (-pc.y * 0.5 + 0.5) * H];
      const area = edge(a, b, c);
      if (Math.abs(area) < 0.01) continue;
      const minX = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))), maxX = Math.min(W - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
      const minY = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))), maxY = Math.min(H - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
      for (let y = minY; y <= maxY; y++) for (let x = minX; x <= maxX; x++) {
        const p = [x + 0.5, y + 0.5];
        const w0 = edge(b, c, p) / area, w1 = edge(c, a, p) / area, w2 = 1 - w0 - w1;
        if (w0 < 0 || w1 < 0 || w2 < 0) continue;
        const z = w0 * pa.z + w1 * pb.z + w2 * pc.z;
        const zi = y * W + x;
        if (z >= zbuf[zi]) continue;
        let r = mat.color?.r ?? 1, g = mat.color?.g ?? 1, bl = mat.color?.b ?? 1, alpha = mat.opacity ?? 1;
        if (colors) {
          r *= colors.getX(ia) * w0 + colors.getX(ib) * w1 + colors.getX(ic) * w2;
          g *= colors.getY(ia) * w0 + colors.getY(ib) * w1 + colors.getY(ic) * w2;
          bl *= colors.getZ(ia) * w0 + colors.getZ(ib) * w1 + colors.getZ(ic) * w2;
        }
        if (mat.map && uv) {
          const u = uv.getX(ia) * w0 + uv.getX(ib) * w1 + uv.getX(ic) * w2;
          const v = uv.getY(ia) * w0 + uv.getY(ib) * w1 + uv.getY(ic) * w2;
          const tex = sampleTexture(mat.map, u, v);
          r *= tex[0]; g *= tex[1]; bl *= tex[2]; alpha *= tex[3];
        }
        if (mat.alphaTest && alpha < mat.alphaTest) continue;
        const j = zi * 3;
        frame[j] = frame[j] * (1 - alpha) + Math.min(255, r * diffuse * 255) * alpha;
        frame[j + 1] = frame[j + 1] * (1 - alpha) + Math.min(255, g * diffuse * 255) * alpha;
        frame[j + 2] = frame[j + 2] * (1 - alpha) + Math.min(255, bl * diffuse * 255) * alpha;
        if (alpha > 0.95) zbuf[zi] = z;
      }
    }
  });

  const header = Buffer.from(`P6\n${W} ${H}\n255\n`);
  writeFileSync(path, Buffer.concat([header, Buffer.from(frame)]));
}

for (const shot of shots) {
  const time = (shot.start + shot.end) / 2;
  const frame = { context, shot, time, previousTime: time, delta: 0, duration: FILM_DURATION, reason: 'seek', localTime: time - shot.start, progress: 0.5 };
  shot.enter?.(frame); shot.update?.(frame);
  renderFrame(`previews/${String(shots.indexOf(shot) + 1).padStart(2, '0')}-${shot.id}.ppm`);
  shot.leave?.(frame);
  console.log(`rendered ${shot.id} @ ${time.toFixed(1)}s`);
}
