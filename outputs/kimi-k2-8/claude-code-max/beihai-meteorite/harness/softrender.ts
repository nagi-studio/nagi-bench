import * as THREE from "three";
import type { MockCanvas } from "./dom";

/**
 * A small software rasterizer for verification stills: real geometry,
 * textures, vertex colours, the scene's actual lights, fog and tone map.
 * Shadows and post are skipped; it exists to judge framing, blocking and
 * lighting balance, not to replace the GPU.
 */

interface Light {
  kind: "dir" | "point" | "spot" | "ambient" | "hemi";
  color: THREE.Color;
  intensity: number;
  pos: THREE.Vector3;
  dir: THREE.Vector3;
  angle: number;
  penumbra: number;
  ground?: THREE.Color;
}

interface Tex {
  w: number;
  h: number;
  px: Uint8ClampedArray;
}

function textureOf(map: THREE.Texture | null | undefined): Tex | null {
  if (!map) return null;
  const img = map.image as MockCanvas | undefined;
  if (!img || !("pixels" in img)) return null;
  const px = (img as MockCanvas).pixels;
  if (!px) return null;
  return { w: img.width, h: img.height, px };
}

const _v = new THREE.Vector3();
const _n = new THREE.Matrix3();

export function renderFrame(
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  W = 480,
  H = 270,
): Uint8Array {
  scene.updateMatrixWorld(true);
  camera.updateMatrixWorld(true);
  const projView = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);

  // ---- Collect lights -------------------------------------------------
  const lights: Light[] = [];
  const fog = scene.fog as THREE.Fog | THREE.FogExp2 | null;
  const bg = scene.background instanceof THREE.Color ? scene.background : new THREE.Color(0x000000);
  scene.traverse((o) => {
    if (!isVisible(o)) return;
    const l = o as THREE.Light;
    if (!(l as unknown as { isLight?: boolean }).isLight) return;
    const pos = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);
    if ((l as THREE.DirectionalLight).isDirectionalLight) {
      const dl = l as THREE.DirectionalLight;
      const tgt = new THREE.Vector3().setFromMatrixPosition(dl.target.matrixWorld);
      lights.push({ kind: "dir", color: dl.color, intensity: dl.intensity, pos, dir: tgt.sub(pos).normalize(), angle: 0, penumbra: 0 });
    } else if ((l as THREE.SpotLight).isSpotLight) {
      const sl = l as THREE.SpotLight;
      const tgt = new THREE.Vector3().setFromMatrixPosition(sl.target.matrixWorld);
      lights.push({ kind: "spot", color: sl.color, intensity: sl.intensity, pos, dir: tgt.sub(pos).normalize(), angle: sl.angle, penumbra: sl.penumbra });
    } else if ((l as THREE.PointLight).isPointLight) {
      const pl = l as THREE.PointLight;
      lights.push({ kind: "point", color: pl.color, intensity: pl.intensity, pos, dir: new THREE.Vector3(), angle: 0, penumbra: 0 });
    } else if ((l as THREE.AmbientLight).isAmbientLight) {
      lights.push({ kind: "ambient", color: l.color, intensity: l.intensity, pos, dir: new THREE.Vector3(), angle: 0, penumbra: 0 });
    } else if ((l as THREE.HemisphereLight).isHemisphereLight) {
      const hl = l as THREE.HemisphereLight;
      lights.push({ kind: "hemi", color: hl.color, intensity: hl.intensity, pos, dir: new THREE.Vector3(), angle: 0, penumbra: 0, ground: hl.groundColor });
    }
  });

  const color = new Float32Array(W * H * 3);
  for (let i = 0; i < W * H; i++) {
    color[i * 3] = bg.r;
    color[i * 3 + 1] = bg.g;
    color[i * 3 + 2] = bg.b;
  }
  const zbuf = new Float32Array(W * H).fill(Infinity);

  interface Tri {
    x: [number, number, number];
    y: [number, number, number];
    z: [number, number, number]; // view depths (positive)
    nx: [number, number, number];
    ny: [number, number, number];
    nz: [number, number, number];
    u: [number, number, number];
    v: [number, number, number];
    cr: [number, number, number];
    cg: [number, number, number];
    cb: [number, number, number];
    mat: THREE.Material;
    tex: Tex | null;
    transparent: boolean;
    depthAvg: number;
  }
  const opaque: Tri[] = [];
  const transparent: Tri[] = [];

  const pushTri = (t: Tri) => (t.transparent ? transparent : opaque).push(t);

  const readMesh = (mesh: THREE.Mesh, worldMatrix: THREE.Matrix4) => {
    const geo = mesh.geometry as THREE.BufferGeometry;
    const pos = geo.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (!pos) return;
    const norm = geo.getAttribute("normal") as THREE.BufferAttribute | undefined;
    const uv = geo.getAttribute("uv") as THREE.BufferAttribute | undefined;
    const col = geo.getAttribute("color") as THREE.BufferAttribute | undefined;
    const index = geo.getIndex();
    const mat = mesh.material as THREE.MeshStandardMaterial;
    const tex = textureOf(mat.map);
    const isBasic = (mat as unknown as { isMeshBasicMaterial?: boolean }).isMeshBasicMaterial === true;
    const matAlphaTest = mat.alphaTest ?? 0;
    const matTransparent = Boolean(mat.transparent) && (mat.opacity ?? 1) < 1 && matAlphaTest === 0;
    _n.getNormalMatrix(worldMatrix);

    const triCount = index ? index.count / 3 : pos.count / 3;
    const va = new THREE.Vector3(), vb = new THREE.Vector3(), vc = new THREE.Vector3();
    const na = new THREE.Vector3(), nb = new THREE.Vector3(), nc = new THREE.Vector3();
    const readVert = (i: number, out: THREE.Vector3) => out.fromBufferAttribute(pos, i).applyMatrix4(worldMatrix);
    const readNorm = (i: number, out: THREE.Vector3) => {
      if (norm) out.fromBufferAttribute(norm, i).applyMatrix3(_n).normalize();
      else out.set(0, 1, 0);
    };
    const viewOf = (p: THREE.Vector3) => p.clone().applyMatrix4(camera.matrixWorldInverse);

    for (let t = 0; t < triCount; t++) {
      const i0 = index ? index.getX(t * 3) : t * 3;
      const i1 = index ? index.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = index ? index.getX(t * 3 + 2) : t * 3 + 2;
      readVert(i0, va); readVert(i1, vb); readVert(i2, vc);
      const vva = viewOf(va), vvb = viewOf(vb), vvc = viewOf(vc);
      const za = -vva.z, zb = -vvb.z, zc = -vvc.z;
      if (za <= camera.near || zb <= camera.near || zc <= camera.near) continue;
      if (za > camera.far && zb > camera.far && zc > camera.far) continue;
      readNorm(i0, na); readNorm(i1, nb); readNorm(i2, nc);
      const project = (vv: THREE.Vector3, z: number) => {
        const px = (vv.x / z) / Math.tan((camera.fov * Math.PI) / 360) / camera.aspect;
        const py = (vv.y / z) / Math.tan((camera.fov * Math.PI) / 360);
        return [(px * 0.5 + 0.5) * W, (1 - (py * 0.5 + 0.5)) * H];
      };
      const [ax, ay] = project(vva, za);
      const [bx, by] = project(vvb, zb);
      const [cx, cy] = project(vvc, zc);
      // Quick reject.
      if ((ax < 0 && bx < 0 && cx < 0) || (ax > W && bx > W && cx > W)) continue;
      if ((ay < 0 && by < 0 && cy < 0) || (ay > H && by > H && cy > H)) continue;
      const tri: Tri = {
        x: [ax, bx, cx], y: [ay, by, cy], z: [za, zb, zc],
        nx: [na.x, nb.x, nc.x], ny: [na.y, nb.y, nc.y], nz: [na.z, nb.z, nc.z],
        u: [uv ? uv.getX(i0) : 0, uv ? uv.getX(i1) : 0, uv ? uv.getX(i2) : 0],
        v: [uv ? uv.getY(i0) : 0, uv ? uv.getY(i1) : 0, uv ? uv.getY(i2) : 0],
        cr: [col ? col.getX(i0) : 1, col ? col.getX(i1) : 1, col ? col.getX(i2) : 1],
        cg: [col ? col.getY(i0) : 1, col ? col.getY(i1) : 1, col ? col.getY(i2) : 1],
        cb: [col ? col.getZ(i0) : 1, col ? col.getZ(i1) : 1, col ? col.getZ(i2) : 1],
        mat, tex, transparent: matTransparent,
        depthAvg: (za + zb + zc) / 3,
      };
      void isBasic;
      pushTri(tri);
    }
  };

  const renderPoints = (points: THREE.Points) => {
    const geo = points.geometry as THREE.BufferGeometry;
    const pos = geo.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (!pos) return;
    const mat = points.material as THREE.PointsMaterial;
    const col = geo.getAttribute("color") as THREE.BufferAttribute | undefined;
    const world = points.matrixWorld;
    const scaleF = H / 2 / Math.tan((camera.fov * Math.PI) / 360);
    for (let i = 0; i < pos.count; i++) {
      _v.fromBufferAttribute(pos, i).applyMatrix4(world);
      const vv = _v.clone().applyMatrix4(camera.matrixWorldInverse);
      const z = -vv.z;
      if (z <= camera.near || z > camera.far) continue;
      const px = ((vv.x / z) / Math.tan((camera.fov * Math.PI) / 360) / camera.aspect * 0.5 + 0.5) * W;
      const py = (1 - ((vv.y / z) / Math.tan((camera.fov * Math.PI) / 360) * 0.5 + 0.5)) * H;
      const size = mat.sizeAttenuation === false ? mat.size : Math.max(1, (mat.size * scaleF) / z);
      const r = col ? col.getX(i) * mat.color.r : mat.color.r;
      const g = col ? col.getY(i) * mat.color.g : mat.color.g;
      const b = col ? col.getZ(i) * mat.color.b : mat.color.b;
      const op = mat.opacity ?? 1;
      const half = Math.max(0, Math.floor(size / 2));
      const cx = Math.round(px), cy = Math.round(py);
      for (let yy = cy - half; yy <= cy + half; yy++) {
        for (let xx = cx - half; xx <= cx + half; xx++) {
          if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
          const idx = yy * W + xx;
          if (zbuf[idx]! < z) continue;
          const additive = mat.blending === THREE.AdditiveBlending;
          if (additive) {
            color[idx * 3] = color[idx * 3]! + r * op;
            color[idx * 3 + 1] = color[idx * 3 + 1]! + g * op;
            color[idx * 3 + 2] = color[idx * 3 + 2]! + b * op;
          } else {
            color[idx * 3] = color[idx * 3]! * (1 - op) + r * op;
            color[idx * 3 + 1] = color[idx * 3 + 1]! * (1 - op) + g * op;
            color[idx * 3 + 2] = color[idx * 3 + 2]! * (1 - op) + b * op;
          }
        }
      }
    }
  };

  const renderSprite = (sprite: THREE.Sprite) => {
    const mat = sprite.material as THREE.SpriteMaterial;
    _v.setFromMatrixPosition(sprite.matrixWorld);
    const vv = _v.clone().applyMatrix4(camera.matrixWorldInverse);
    const z = -vv.z;
    if (z <= camera.near) return;
    const scaleF = H / 2 / Math.tan((camera.fov * Math.PI) / 360);
    const sizeWorld = sprite.scale.x;
    const sizePx = (sizeWorld * scaleF) / z;
    if (sizePx < 1) return;
    const px = ((vv.x / z) / Math.tan((camera.fov * Math.PI) / 360) / camera.aspect * 0.5 + 0.5) * W;
    const py = (1 - ((vv.y / z) / Math.tan((camera.fov * Math.PI) / 360) * 0.5 + 0.5)) * H;
    const c = mat.color;
    const op = (mat.opacity ?? 1) * 0.85;
    const rad = sizePx / 2;
    const x0 = Math.max(0, Math.floor(px - rad)), x1 = Math.min(W - 1, Math.ceil(px + rad));
    const y0 = Math.max(0, Math.floor(py - rad)), y1 = Math.min(H - 1, Math.ceil(py + rad));
    for (let yy = y0; yy <= y1; yy++) {
      for (let xx = x0; xx <= x1; xx++) {
        const d = Math.sqrt((xx - px) ** 2 + (yy - py) ** 2) / rad;
        if (d > 1) continue;
        const fall = (1 - d) * (1 - d) * op;
        const idx = yy * W + xx;
        if (zbuf[idx]! < z) continue;
        color[idx * 3] = color[idx * 3]! + c.r * fall;
        color[idx * 3 + 1] = color[idx * 3 + 1]! + c.g * fall;
        color[idx * 3 + 2] = color[idx * 3 + 2]! + c.b * fall;
      }
    }
  };

  // ---- Gather triangles ----------------------------------------------
  scene.traverse((o) => {
    if (!isVisible(o)) return;
    const mesh = o as THREE.Mesh;
    if ((mesh as unknown as { isInstancedMesh?: boolean }).isInstancedMesh) {
      const im = mesh as THREE.InstancedMesh;
      const m = new THREE.Matrix4();
      for (let i = 0; i < im.count; i++) {
        im.getMatrixAt(i, m);
        readMesh(im as unknown as THREE.Mesh, new THREE.Matrix4().multiplyMatrices(im.matrixWorld, m));
      }
      return;
    }
    if ((mesh as unknown as { isPoints?: boolean }).isPoints) {
      renderPoints(mesh as unknown as THREE.Points);
      return;
    }
    if ((mesh as unknown as { isSprite?: boolean }).isSprite) {
      renderSprite(mesh as unknown as THREE.Sprite);
      return;
    }
    if (mesh.isMesh) readMesh(mesh, mesh.matrixWorld);
  });

  // ---- Rasterize ------------------------------------------------------
  const fogColor = fog ? (fog as THREE.Fog).color : null;
  const shade = (tri: Tri, b0: number, b1: number, b2: number, out: [number, number, number]) => {
    const wInv = b0 / tri.z[0]! + b1 / tri.z[1]! + b2 / tri.z[2]!;
    const depth = 1 / wInv;
    const interp = (a: [number, number, number]) =>
      (b0 * (a[0]! / tri.z[0]!) + b1 * (a[1]! / tri.z[1]!) + b2 * (a[2]! / tri.z[2]!)) * depth;
    let nx = interp(tri.nx), ny = interp(tri.ny), nz = interp(tri.nz);
    const nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    nx /= nl; ny /= nl; nz /= nl;
    let r = interp(tri.cr), g = interp(tri.cg), b = interp(tri.cb);
    const mat = tri.mat as THREE.MeshStandardMaterial;
    if (tri.tex) {
      const u = interp(tri.u), v = interp(tri.v);
      const tx = Math.min(tri.tex.w - 1, Math.max(0, Math.floor(u * tri.tex.w)));
      const ty = Math.min(tri.tex.h - 1, Math.max(0, Math.floor(v * tri.tex.h)));
      const ti = (ty * tri.tex.w + tx) * 4;
      const alpha = tri.tex.px[ti + 3]!;
      if (mat.alphaTest && alpha / 255 < mat.alphaTest) return null;
      r *= tri.tex.px[ti]! / 255;
      g *= tri.tex.px[ti + 1]! / 255;
      b *= tri.tex.px[ti + 2]! / 255;
    }
    r *= mat.color.r; g *= mat.color.g; b *= mat.color.b;
    const isBasic = (mat as unknown as { isMeshBasicMaterial?: boolean }).isMeshBasicMaterial === true;
    let lr = 0, lg = 0, lb = 0;
    if (!isBasic) {
      for (const L of lights) {
        if (L.kind === "ambient") {
          lr += L.color.r * L.intensity; lg += L.color.g * L.intensity; lb += L.color.b * L.intensity;
        } else if (L.kind === "hemi") {
          const k = (ny + 1) / 2;
          lr += (L.ground!.r + (L.color.r - L.ground!.r) * k) * L.intensity;
          lg += (L.ground!.g + (L.color.g - L.ground!.g) * k) * L.intensity;
          lb += (L.ground!.b + (L.color.b - L.ground!.b) * k) * L.intensity;
        } else if (L.kind === "dir") {
          const d = -(nx * L.dir.x + ny * L.dir.y + nz * L.dir.z);
          if (d > 0) {
            lr += L.color.r * L.intensity * d; lg += L.color.g * L.intensity * d; lb += L.color.b * L.intensity * d;
          }
        } else {
          // point / spot
          const dx = L.pos.x - interpPos[0], dy = L.pos.y - interpPos[1], dz = L.pos.z - interpPos[2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < 1e-4) continue;
          const ndotl = (nx * dx + ny * dy + nz * dz) / dist;
          if (ndotl <= 0) continue;
          let atten = L.intensity / (dist * dist);
          if (L.kind === "spot") {
            const cd = -(dx * L.dir.x + dy * L.dir.y + dz * L.dir.z) / dist;
            const cosA = Math.cos(L.angle);
            if (cd < cosA) continue;
            const soft = Math.min(1, (cd - cosA) / Math.max(1e-4, (1 - cosA) * (1 - L.penumbra * 0.9)));
            atten *= soft;
          }
          lr += L.color.r * atten * ndotl; lg += L.color.g * atten * ndotl; lb += L.color.b * atten * ndotl;
        }
      }
      if (mat.emissive) {
        lr += mat.emissive.r * (mat.emissiveIntensity ?? 1);
        lg += mat.emissive.g * (mat.emissiveIntensity ?? 1);
        lb += mat.emissive.b * (mat.emissiveIntensity ?? 1);
      }
    }
    let fr = r * (isBasic ? 1 : lr);
    let fg = g * (isBasic ? 1 : lg);
    let fb = b * (isBasic ? 1 : lb);
    if (isBasic) {
      if (mat.emissive) {
        fr += mat.emissive.r * (mat.emissiveIntensity ?? 1);
        fg += mat.emissive.g * (mat.emissiveIntensity ?? 1);
        fb += mat.emissive.b * (mat.emissiveIntensity ?? 1);
      }
    }
    if (fog && fogColor) {
      let f: number;
      if ((fog as THREE.FogExp2).isFogExp2) {
        const d = (fog as THREE.FogExp2).density * depth;
        f = 1 - Math.exp(-d * d);
      } else {
        const ff = fog as THREE.Fog;
        f = Math.min(1, Math.max(0, (depth - ff.near) / (ff.far - ff.near)));
      }
      fr = fr * (1 - f) + fogColor.r * f;
      fg = fg * (1 - f) + fogColor.g * f;
      fb = fb * (1 - f) + fogColor.b * f;
    }
    out[0] = fr; out[1] = fg; out[2] = fb;
    return depth;
  };

  const interpPos = [0, 0, 0];
  const c3: [number, number, number] = [0, 0, 0];
  const raster = (tri: Tri, writeZ: boolean, blend: boolean) => {
    const [ax, ay] = [tri.x[0]!, tri.y[0]!];
    const [bx, by] = [tri.x[1]!, tri.y[1]!];
    const [cx, cy] = [tri.x[2]!, tri.y[2]!];
    const area = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay);
    if (Math.abs(area) < 1e-6) return;
    const x0 = Math.max(0, Math.floor(Math.min(ax, bx, cx)));
    const x1 = Math.min(W - 1, Math.ceil(Math.max(ax, bx, cx)));
    const y0 = Math.max(0, Math.floor(Math.min(ay, by, cy)));
    const y1 = Math.min(H - 1, Math.ceil(Math.max(ay, by, cy)));
    for (let yy = y0; yy <= y1; yy++) {
      for (let xx = x0; xx <= x1; xx++) {
        const px = xx + 0.5, py = yy + 0.5;
        let b0 = ((bx - px) * (cy - py) - (cx - px) * (by - py)) / area;
        let b1 = ((cx - px) * (ay - py) - (ax - px) * (cy - py)) / area;
        let b2 = 1 - b0 - b1;
        if (b0 < 0 || b1 < 0 || b2 < 0) continue;
        const idx = yy * W + xx;
        const wInv = b0 / tri.z[0]! + b1 / tri.z[1]! + b2 / tri.z[2]!;
        const depth = 1 / wInv;
        if (depth >= zbuf[idx]!) continue;
        // World position for point lights (approx: interpolate view ray).
        const ndcX = (px / W) * 2 - 1;
        const ndcY = 1 - (py / H) * 2;
        const tanF = Math.tan((camera.fov * Math.PI) / 360);
        _v.set(ndcX * tanF * camera.aspect * depth, ndcY * tanF * depth, -depth).applyMatrix4(camera.matrixWorld);
        interpPos[0] = _v.x; interpPos[1] = _v.y; interpPos[2] = _v.z;
        const res = shade(tri, b0, b1, b2, c3);
        if (res === null) continue;
        if (blend) {
          const op = (tri.mat.opacity ?? 1);
          color[idx * 3] = color[idx * 3]! * (1 - op) + c3[0] * op;
          color[idx * 3 + 1] = color[idx * 3 + 1]! * (1 - op) + c3[1] * op;
          color[idx * 3 + 2] = color[idx * 3 + 2]! * (1 - op) + c3[2] * op;
        } else {
          color[idx * 3] = c3[0];
          color[idx * 3 + 1] = c3[1];
          color[idx * 3 + 2] = c3[2];
          if (writeZ) zbuf[idx] = depth;
        }
      }
    }
  };

  for (const tri of opaque) raster(tri, true, false);
  transparent.sort((a, b) => b.depthAvg - a.depthAvg);
  for (const tri of transparent) raster(tri, false, true);

  // ---- Tone map (ACES filmic approximation, matching the WebGL stage) ---
  const out = new Uint8Array(W * H * 3);
  const exposure = 1.15;
  for (let i = 0; i < W * H; i++) {
    for (let ch = 0; ch < 3; ch++) {
      const c = Math.max(0, color[i * 3 + ch]! * exposure);
      const aces = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14);
      out[i * 3 + ch] = Math.round(Math.pow(Math.min(1, aces), 1 / 2.2) * 255);
    }
  }
  return out;
}

function isVisible(o: THREE.Object3D): boolean {
  let cur: THREE.Object3D | null = o;
  while (cur) {
    if (!cur.visible) return false;
    cur = cur.parent;
  }
  return true;
}
