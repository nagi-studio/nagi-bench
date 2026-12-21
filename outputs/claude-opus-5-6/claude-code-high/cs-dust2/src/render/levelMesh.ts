import * as THREE from 'three';
import { Rng } from '../core/math';
import type { CollisionWorld } from '../map/collision';
import type { Level, LevelBox, MatId } from '../map/level';
import { Geo } from './geo';
import { makeMaterialMaps, softDot, textTexture, UV_SCALE } from './textures';

interface Buf {
  p: number[];
  n: number[];
  c: number[];
  u: number[];
  i: number[];
}

/** 半球采样方向（切线空间，z 为法线） */
const HEMI: [number, number, number][] = [];
{
  const N = 18;
  for (let i = 0; i < N; i++) {
    const r = Math.sqrt((i + 0.5) / N) * 0.97;
    const a = i * 2.399963;
    HEMI.push([Math.cos(a) * r, Math.sin(a) * r, Math.sqrt(1 - r * r)]);
  }
}
const AO_DIST = 5.5;

/**
 * 关卡网格：盒面按 1m 网格细分 → 剔除被遮住的面 → 逐顶点烘焙 AO 与洞内灯光 → 按材质合批。
 * 整张地图最终只有个位数 draw call。
 */
export function buildLevel(level: Level, world: CollisionWorld, aniso: number): THREE.Group {
  const group = new THREE.Group();
  const bufs = new Map<MatId, Buf>();
  const lamps = level.decor.filter((d) => d.kind === 'lamp').map((d) => ({ x: d.x, y: d.y - 0.25, z: d.z, c: new THREE.Color(d.color) }));
  const cache = new Map<string, [number, number, number]>();

  /** 返回该顶点的光照系数 rgb */
  const bake = (x: number, y: number, z: number, nx: number, ny: number, nz: number): [number, number, number] => {
    const key = `${Math.round(x * 50)},${Math.round(y * 50)},${Math.round(z * 50)},${nx},${ny},${nz}`;
    const hit = cache.get(key);
    if (hit) return hit;
    const ox = x + nx * 0.04;
    const oy = y + ny * 0.04;
    const oz = z + nz * 0.04;
    let occ = 0;
    for (const [a, b, c] of HEMI) {
      let dx: number, dy: number, dz: number;
      if (nx) { dx = nx * c; dy = a; dz = b; }
      else if (ny) { dx = a; dy = ny * c; dz = b; }
      else { dx = a; dy = b; dz = nz * c; }
      const h = world.raycast(ox, oy, oz, dx, dy, dz, AO_DIST);
      if (h) occ += 1 - h.t / AO_DIST;
    }
    const ao = Math.pow(1 - occ / HEMI.length, 1.25) * 0.9 + 0.1;
    const out: [number, number, number] = [ao, ao, ao];
    for (const l of lamps) {
      const dx = l.x - ox;
      const dy = l.y - oy;
      const dz = l.z - oz;
      const d = Math.hypot(dx, dy, dz);
      if (d > 11) continue;
      const cos = (dx * nx + dy * ny + dz * nz) / d;
      if (cos <= 0) continue;
      if (world.raycast(ox, oy, oz, dx / d, dy / d, dz / d, d - 0.05)) continue;
      const k = (cos * 0.75 + 0.25) * Math.pow(1 - d / 11, 1.6) * 1.9;
      out[0] += l.c.r * k;
      out[1] += l.c.g * k;
      out[2] += l.c.b * k;
    }
    cache.set(key, out);
    return out;
  };

  const col = new THREE.Color();
  const cuts = (a: number, b: number, step: number, grid: boolean): number[] => {
    const out = [a];
    if (grid) {
      for (let v = Math.floor(a / step) * step + step; v < b - 1e-4; v += step) if (v > a + 1e-4) out.push(v);
    } else {
      const n = Math.max(1, Math.round((b - a) / step));
      for (let k = 1; k < n; k++) out.push(a + ((b - a) * k) / n);
    }
    out.push(b);
    return out;
  };

  const emit = (box: LevelBox) => {
    let buf = bufs.get(box.mat);
    if (!buf) bufs.set(box.mat, (buf = { p: [], n: [], c: [], u: [], i: [] }));
    col.setHex(box.tint);
    const [x0, y0, z0] = box.min;
    const [x1, y1, z1] = box.max;
    const tile = box.kind === 'tile';
    const cx = cuts(x0, x1, tile ? 1 : 0.8, tile);
    // 4m 以上看不清 AO，纵向放宽到 2m 一格
    const cy = cuts(y0, y1, tile ? 1 : 0.8, tile).filter((v, i, a) => !tile || v <= 4 || i === a.length - 1 || v % 2 === 0);
    const cz = cuts(z0, z1, tile ? 1 : 0.8, tile);
    const scale = UV_SCALE[box.mat];
    const quad = (
      pts: [number, number, number][], n: [number, number, number], uv: [number, number][],
    ) => {
      // 中心与四角（内缩）全部被别的盒盖住才剔除；只盖住一部分的必须保留，否则掩体边缘会露洞
      const mx = (pts[0][0] + pts[2][0]) / 2;
      const my = (pts[0][1] + pts[2][1]) / 2;
      const mz = (pts[0][2] + pts[2][2]) / 2;
      const e = 0.004;
      let hidden = true;
      for (let k = -1; k < 4 && hidden; k++) {
        const f = k < 0 ? 0 : 0.96;
        const p = pts[Math.max(0, k)];
        const x = mx + (p[0] - mx) * f + n[0] * 0.02;
        const y = my + (p[1] - my) * f + n[1] * 0.02;
        const z = mz + (p[2] - mz) * f + n[2] * 0.02;
        hidden = world.overlaps(x - e, y - e, z - e, x + e, y + e, z + e);
      }
      if (hidden) return;
      const base = buf.p.length / 3;
      const lum: number[] = [];
      pts.forEach((p, k) => {
        const l = bake(p[0], p[1], p[2], n[0], n[1], n[2]);
        lum.push(l[0]);
        buf.p.push(...p);
        buf.n.push(...n);
        buf.c.push(col.r * l[0], col.g * l[1], col.b * l[2]);
        buf.u.push(...uv[k]);
      });
      // 选对角线以避免 AO 折痕
      if (lum[0] + lum[2] > lum[1] + lum[3]) buf.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
      else buf.i.push(base + 1, base + 2, base + 3, base + 1, base + 3, base);
    };
    const wood = box.mat === 'wood';
    const U = (v: number, a: number, b: number) => (wood ? (v - a) / (b - a) : v / scale);
    // ±x
    for (const s of [-1, 1]) {
      const x = s < 0 ? x0 : x1;
      if ((s < 0 && x <= 0) || (s > 0 && x >= level.W)) continue;
      for (let j = 0; j < cy.length - 1; j++)
        for (let k = 0; k < cz.length - 1; k++) {
          const a = s > 0 ? cz[k + 1] : cz[k];
          const b = s > 0 ? cz[k] : cz[k + 1];
          quad(
            [[x, cy[j], a], [x, cy[j], b], [x, cy[j + 1], b], [x, cy[j + 1], a]], [s, 0, 0],
            [[U(a, z0, z1), U(cy[j], y0, y1)], [U(b, z0, z1), U(cy[j], y0, y1)], [U(b, z0, z1), U(cy[j + 1], y0, y1)], [U(a, z0, z1), U(cy[j + 1], y0, y1)]],
          );
        }
    }
    // ±z
    for (const s of [-1, 1]) {
      const z = s < 0 ? z0 : z1;
      if ((s < 0 && z <= 0) || (s > 0 && z >= level.D)) continue;
      for (let j = 0; j < cy.length - 1; j++)
        for (let k = 0; k < cx.length - 1; k++) {
          const a = s > 0 ? cx[k] : cx[k + 1];
          const b = s > 0 ? cx[k + 1] : cx[k];
          quad(
            [[a, cy[j], z], [b, cy[j], z], [b, cy[j + 1], z], [a, cy[j + 1], z]], [0, 0, s],
            [[U(a, x0, x1), U(cy[j], y0, y1)], [U(b, x0, x1), U(cy[j], y0, y1)], [U(b, x0, x1), U(cy[j + 1], y0, y1)], [U(a, x0, x1), U(cy[j + 1], y0, y1)]],
          );
        }
    }
    // 顶 / 底
    for (const s of [-1, 1]) {
      const y = s < 0 ? y0 : y1;
      if (y <= -3) continue; // 地底永远看不到
      if (s > 0 && tile && y > 6) {
        // 屋顶只在菜单俯瞰时可见：整块一个四边形，不细分不烘焙
        let rb = bufs.get('roof');
        if (!rb) bufs.set('roof', (rb = { p: [], n: [], c: [], u: [], i: [] }));
        const base = rb.p.length / 3;
        for (const [px, pz] of [[x0, z1], [x1, z1], [x1, z0], [x0, z0]]) {
          rb.p.push(px, y, pz);
          rb.n.push(0, 1, 0);
          rb.c.push(0.42 + col.r * 0.2, 0.44 + col.g * 0.2, 0.46 + col.b * 0.2);
          rb.u.push(px, pz);
        }
        rb.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
        continue;
      }
      for (let j = 0; j < cz.length - 1; j++)
        for (let k = 0; k < cx.length - 1; k++) {
          const a = s > 0 ? cz[j + 1] : cz[j];
          const b = s > 0 ? cz[j] : cz[j + 1];
          quad(
            [[cx[k], y, a], [cx[k + 1], y, a], [cx[k + 1], y, b], [cx[k], y, b]], [0, s, 0],
            [[U(cx[k], x0, x1), U(-a, -z1, -z0)], [U(cx[k + 1], x0, x1), U(-a, -z1, -z0)], [U(cx[k + 1], x0, x1), U(-b, -z1, -z0)], [U(cx[k], x0, x1), U(-b, -z1, -z0)]],
          );
        }
    }
  };
  level.boxes.forEach(emit);

  const maps = makeMaterialMaps(aniso);
  bufs.forEach((b, mat) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2));
    g.setIndex(b.i);
    const m = new THREE.Mesh(
      g,
      new THREE.MeshLambertMaterial({ map: maps[mat], bumpMap: maps[mat], bumpScale: mat === 'metal' ? 2.5 : 1.4, vertexColors: true }),
    );
    m.castShadow = m.receiveShadow = true;
    m.matrixAutoUpdate = false;
    group.add(m);
  });

  buildTrim(group, level, world);
  buildDecor(group, level);
  return group;
}

/** 沿墙面自动生成踢脚、檐口、窗、落水管等细节（纯装饰，凸出不超过 25cm 且在头顶以上） */
function buildTrim(group: THREE.Group, level: Level, world: CollisionWorld) {
  const g = new Geo();
  const r = new Rng(4242);
  const solid = (x: number, z: number) => level.tile(x + 0.5, z + 0.5)?.solid ?? true;
  const topAt = (x: number, z: number) => world.support(x + 0.5, z + 0.5, 0.05, 90);
  const shutters = [0x2f8f92, 0xe2694a, 0x35536b, 0xd9b45b];
  const frame = 0xf6f2ea;

  type Run = { a: number; b: number; h: number; top: number };
  const wallRun = (axis: 'x' | 'z', line: number, s: 1 | -1, run: Run) => {
    // axis: 墙延伸方向；line: 墙面所在坐标；s: 法线符号
    const len = run.b - run.a;
    const mid = (run.a + run.b) / 2;
    const put = (along: number, y: number, out: number, w: number, h: number, d: number, color: number, geo = g, bevel = 0.012) => {
      const o = line + s * out;
      if (axis === 'x') geo.box(w, h, d, color, { x: along, y, z: o, bevel });
      else geo.box(d, h, w, color, { x: o, y, z: along, bevel });
    };
    put(mid, run.h + 0.16, 0.02, len, 0.32, 0.05, 0x7d8a90);
    put(mid, run.top - 0.14, 0.08, len + 0.1, 0.28, 0.2, 0xf4efe6);
    put(mid, run.top - 0.42, 0.04, len, 0.1, 0.1, 0xd9d2c6);
    const room = run.top - run.h;
    if (len >= 3 && room > 5) {
      const n = Math.floor(len / 3.4);
      const color = r.pick(shutters);
      for (let i = 0; i < n; i++) {
        if (r.chance(0.22)) continue;
        const x = run.a + ((i + 0.5) * len) / n;
        const wx = axis === 'x' ? x : line;
        const wz = axis === 'x' ? line : x;
        if (level.decor.some((d) => d.kind === 'sign' && Math.hypot(d.x - wx, d.z - wz) < 2.6)) continue;
        const y = run.h + 3.7;
        const w = 0.95;
        const h = 1.35;
        put(x, y, 0.015, w, h, 0.03, r.chance(0.18) ? 0xffcf8a : 0x24343d, g, 0.004);
        put(x, y + h / 2 + 0.05, 0.05, w + 0.24, 0.1, 0.12, frame);
        put(x, y - h / 2 - 0.05, 0.08, w + 0.3, 0.1, 0.18, frame);
        put(x - w / 2 - 0.04, y, 0.04, 0.08, h, 0.08, frame);
        put(x + w / 2 + 0.04, y, 0.04, 0.08, h, 0.08, frame);
        put(x, y, 0.035, 0.05, h, 0.03, frame, g, 0.004);
        if (r.chance(0.6)) {
          put(x - w / 2 - 0.3, y, 0.045, 0.44, h, 0.05, color);
          put(x + w / 2 + 0.3, y, 0.045, 0.44, h, 0.05, color);
        } else if (r.chance(0.35)) {
          // 遮阳篷
          const o = line + s * 0.35;
          const tilt = 0.55;
          if (axis === 'x') g.box(w + 0.5, 0.05, 0.75, color, { x, y: y + h / 2 + 0.2, z: o, rx: tilt * s });
          else g.box(0.75, 0.05, w + 0.5, color, { x: o, y: y + h / 2 + 0.2, z: x, rz: -tilt * s });
        } else if (r.chance(0.3)) {
          put(x, y - h / 2 - 0.45, 0.2, 0.7, 0.5, 0.36, 0xd8dcda, g, 0.03);
        }
      }
      if (r.chance(0.6)) {
        const x = run.a + 0.35;
        const o = line + s * 0.08;
        if (axis === 'x') g.cyl(0.05, 0.05, room - 0.3, 8, 0xb06a4c, { x, y: run.h + room / 2, z: o });
        else g.cyl(0.05, 0.05, room - 0.3, 8, 0xb06a4c, { x: o, y: run.h + room / 2, z: x });
      }
    }
  };
  const scan = (axis: 'x' | 'z', s: 1 | -1) => {
    const L = axis === 'x' ? level.W : level.D;
    const M = axis === 'x' ? level.D : level.W;
    for (let m = 1; m < M - 1; m++) {
      let run: Run | null = null;
      const flush = () => {
        if (run && run.b - run.a >= 1) wallRun(axis, s > 0 ? m : m + 1, s, run);
        run = null;
      };
      for (let l = 0; l < L; l++) {
        // 开放格 (l,m)，其 -s 侧是实心墙
        const ox = axis === 'x' ? l : m;
        const oz = axis === 'x' ? m : l;
        const wx = axis === 'x' ? l : m - s;
        const wz = axis === 'x' ? m - s : l;
        const t = level.tile(ox + 0.5, oz + 0.5);
        const ok = t && !t.solid && !t.ceil && solid(wx, wz);
        if (!ok) {
          flush();
          continue;
        }
        const top = topAt(wx, wz);
        const cur = run as Run | null;
        if (cur && Math.abs(cur.h - t.h) < 0.3 && Math.abs(cur.top - top) < 0.05) cur.b = l + 1;
        else {
          flush();
          run = { a: l, b: l + 1, h: t.h, top };
        }
      }
      flush();
    }
  };
  scan('x', 1);
  scan('x', -1);
  scan('z', 1);
  scan('z', -1);

  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const mesh = new THREE.Mesh(g.build(), mat);
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);
}

function buildDecor(group: THREE.Group, level: Level) {
  const g = new Geo();
  const far = new Geo();
  const glowTex = softDot('rgba(255,225,170,0.9)', 'rgba(255,170,80,0)', [0.25, 'rgba(255,190,110,0.35)']);
  for (const d of level.decor) {
    switch (d.kind) {
      case 'silo': {
        const r = d.r!;
        const h = d.h!;
        g.cyl(r, r, h, 24, 0xece7da, { x: d.x, y: d.y + h / 2, z: d.z });
        g.cyl(r * 1.04, 0.3, 1.3, 24, 0xe2694a, { x: d.x, y: d.y + h + 0.65, z: d.z });
        for (let i = 0; i < 4; i++) g.cyl(r * 1.03, r * 1.03, 0.12, 24, 0x2f8f92, { x: d.x, y: d.y + 0.6 + (i * (h - 1.2)) / 3, z: d.z });
        break;
      }
      case 'lamp': {
        g.box(0.5, 0.1, 0.24, 0x3b4246, { x: d.x, y: d.y - 0.05, z: d.z });
        const s = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.06, 0.16), new THREE.MeshBasicMaterial({ color: 0xffe2b0 }));
        s.position.set(d.x, d.y - 0.12, d.z);
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.55, fog: false }));
        halo.position.set(d.x, d.y - 0.2, d.z);
        halo.scale.setScalar(1.7);
        group.add(s, halo);
        break;
      }
      case 'sign': {
        const wide = (d.text!.length > 2 ? 2.6 : 1.5) * 1;
        const big = d.text!.length <= 1;
        const tex = textTexture(d.text!, { w: big ? 256 : 512, h: big ? 256 : 160, font: big ? 200 : 110, fg: '#f7f1e6', bg: '#17586199', frame: '#f7f1e6' });
        const m = new THREE.Mesh(new THREE.PlaneGeometry(big ? 2.2 : wide, big ? 2.2 : (wide * 160) / 512), new THREE.MeshLambertMaterial({ map: tex, transparent: true }));
        m.position.set(d.x, d.y, d.z);
        m.rotation.y = d.rot!;
        group.add(m);
        break;
      }
      case 'crane': {
        const c = 0xc65a3f;
        const h = d.h!;
        const cs = Math.cos(d.rot!);
        const sn = Math.sin(d.rot!);
        far.box(1.6, h, 1.6, c, { x: d.x, y: h / 2, z: d.z, bevel: 0 });
        far.box(34, 1.3, 1.3, c, { x: d.x + cs * 9, y: h - 1, z: d.z - sn * 9, ry: d.rot, bevel: 0 });
        far.box(3, 3, 2.4, 0xe9e4da, { x: d.x, y: h - 3, z: d.z, ry: d.rot, bevel: 0.1 });
        far.box(3, 2.6, 2.2, 0x555b60, { x: d.x - cs * 7, y: h - 2.6, z: d.z + sn * 7, ry: d.rot, bevel: 0.1 });
        far.box(0.12, 12, 0.12, 0x3a3f43, { x: d.x + cs * 20, y: h - 7.5, z: d.z - sn * 20, bevel: 0 });
        break;
      }
      case 'chimney': {
        const h = d.h!;
        const n = 6;
        for (let i = 0; i < n; i++) {
          const t0 = i / n;
          const t1 = (i + 1) / n;
          far.cyl(d.r! * (1.25 - t0 * 0.4), d.r! * (1.25 - t1 * 0.4), h / n, 16, i % 2 ? 0xf1ede4 : 0xd96a50, { x: d.x, y: (h * (t0 + t1)) / 2, z: d.z });
        }
        break;
      }
      case 'heap_far':
        far.cyl(d.r!, d.r! * 0.12, d.h!, 20, 0xf3f1ee, { x: d.x, y: d.h! / 2, z: d.z });
        break;
      default:
        break;
    }
  }
  const near = new THREE.Mesh(g.build(), new THREE.MeshLambertMaterial({ vertexColors: true }));
  near.castShadow = near.receiveShadow = true;
  group.add(near, new THREE.Mesh(far.build(), new THREE.MeshLambertMaterial({ vertexColors: true })));

  // 包点地面喷漆
  for (const id of ['A', 'B'] as const) {
    const r = level.sites[id];
    const w = r.x1 - r.x0;
    const h = r.z1 - r.z0;
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = Math.round((1024 * h) / w);
    const x = c.getContext('2d')!;
    x.strokeStyle = 'rgba(226,90,62,0.85)';
    x.lineWidth = 16;
    x.setLineDash([64, 30]);
    x.strokeRect(14, 14, c.width - 28, c.height - 28);
    x.setLineDash([]);
    x.fillStyle = 'rgba(226,90,62,0.7)';
    x.font = '900 420px Arial, sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    // 字母放在未被掩体压住的角落
    x.fillText(id, c.width * (id === 'A' ? 0.68 : 0.78), c.height * (id === 'A' ? 0.3 : 0.42));
    x.globalCompositeOperation = 'destination-out';
    const rr = new Rng(9);
    for (let i = 0; i < 900; i++) {
      x.fillStyle = `rgba(0,0,0,${rr.range(0.2, 0.9)})`;
      x.fillRect(rr.next() * c.width, rr.next() * c.height, rr.range(2, 14), rr.range(2, 7));
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshLambertMaterial({ map: t, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set((r.x0 + r.x1) / 2, level.floorAt(r.x0 + 1, r.z0 + 1) + 0.012, (r.z0 + r.z1) / 2);
    m.receiveShadow = true;
    group.add(m);
  }
}

/** 天空：黄昏渐变 + 太阳光晕 + 程序噪声云 */
export function buildSky(sunDir: THREE.Vector3): THREE.Mesh {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: { sun: { value: sunDir.clone().normalize() }, time: { value: 0 } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }`,
    fragmentShader: `
      varying vec3 vDir; uniform vec3 sun; uniform float time;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+7.1; a*=0.5; } return s; }
      void main(){
        vec3 d = normalize(vDir);
        float y = max(d.y, 0.0);
        vec3 c = mix(vec3(0.98,0.79,0.66), vec3(0.55,0.76,0.82), smoothstep(0.0,0.28,y));
        c = mix(c, vec3(0.17,0.42,0.60), smoothstep(0.2,0.95,y));
        float s = max(dot(d, sun), 0.0);
        c += vec3(1.0,0.62,0.36)*pow(s,7.0)*0.35 + vec3(1.0,0.9,0.7)*pow(s,900.0)*5.0;
        if (d.y > 0.02) {
          vec2 uv = d.xz/(d.y+0.18)*1.5 + time*0.004;
          float cl = smoothstep(0.5,0.85,fbm(uv)) * smoothstep(0.02,0.25,d.y);
          c = mix(c, mix(vec3(1.0,0.86,0.78), vec3(1.0), smoothstep(0.1,0.7,y)), cl*0.75);
        }
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 20), mat);
  m.frustumCulled = false;
  m.renderOrder = -10;
  return m;
}
