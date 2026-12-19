import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial } from "@agentbench/voxel-kit";

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash3(x: number, y: number, z: number): number {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

export function noise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = smooth(x - xi), yf = smooth(y - yi), zf = smooth(z - zi);
  const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
  const c000 = hash3(xi, yi, zi), c100 = hash3(xi + 1, yi, zi);
  const c010 = hash3(xi, yi + 1, zi), c110 = hash3(xi + 1, yi + 1, zi);
  const c001 = hash3(xi, yi, zi + 1), c101 = hash3(xi + 1, yi, zi + 1);
  const c011 = hash3(xi, yi + 1, zi + 1), c111 = hash3(xi + 1, yi + 1, zi + 1);
  return lerp(
    lerp(lerp(c000, c100, xf), lerp(c010, c110, xf), yf),
    lerp(lerp(c001, c101, xf), lerp(c011, c111, xf), yf),
    zf,
  );
}

export function fbm3(x: number, y: number, z: number, octaves = 4): number {
  let v = 0, amp = 0.5, freq = 1, norm = 0;
  for (let i = 0; i < octaves; i++) {
    v += noise3(x * freq, y * freq, z * freq) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return v / norm;
}

export interface TexOptions {
  nearest?: boolean;
  repeat?: [number, number];
  srgb?: boolean;
}

export function canvasTexture(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  options: TexOptions = {},
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = options.nearest === false ? THREE.LinearFilter : THREE.NearestFilter;
  tex.minFilter = options.nearest === false ? THREE.LinearMipmapLinearFilter : THREE.NearestFilter;
  tex.colorSpace = options.srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  if (options.repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(options.repeat[0], options.repeat[1]);
  }
  return tex;
}

export function makeWoodTexture(base = "#4a2c1c", dark = "#2e1a10", planks = 8, repeat: [number, number] = [1, 1]): THREE.CanvasTexture {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const rng = mulberry32(42);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    const ph = h / planks;
    for (let p = 0; p < planks; p++) {
      const y0 = p * ph;
      ctx.fillStyle = p % 2 === 0 ? "rgba(255,220,170,0.04)" : "rgba(0,0,0,0.06)";
      ctx.fillRect(0, y0, w, ph);
      ctx.fillStyle = dark;
      ctx.fillRect(0, y0, w, 2);
      for (let g = 0; g < 26; g++) {
        ctx.fillStyle = rng() > 0.5 ? "rgba(20,10,5,0.18)" : "rgba(255,210,150,0.06)";
        const gy = y0 + 3 + rng() * (ph - 5);
        ctx.fillRect(0, gy, w, 1);
      }
      const seamX = Math.floor(rng() * w);
      ctx.fillStyle = dark;
      ctx.fillRect(seamX, y0, 2, ph);
    }
  }, { repeat });
}

export function makeBrickTexture(): THREE.CanvasTexture {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const rng = mulberry32(77);
    ctx.fillStyle = "#343a42";
    ctx.fillRect(0, 0, w, h);
    const bw = 32, bh = 16;
    for (let row = 0; row < h / bh; row++) {
      const off = (row % 2) * (bw / 2);
      for (let col = -1; col < w / bw + 1; col++) {
        const x = col * bw + off, y = row * bh;
        const v = 62 + Math.floor(rng() * 24);
        ctx.fillStyle = `rgb(${v},${v + 3},${v + 8})`;
        ctx.fillRect(x + 2, y + 2, bw - 3, bh - 3);
        ctx.fillStyle = "rgba(255,255,255,0.05)";
        ctx.fillRect(x + 2, y + 2, bw - 3, 2);
      }
    }
  }, { repeat: [4, 2] });
}

export function makeConcreteTexture(): THREE.CanvasTexture {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const rng = mulberry32(901);
    ctx.fillStyle = "#55575a";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2400; i++) {
      const v = Math.floor(rng() * 36) - 18;
      ctx.fillStyle = v > 0 ? `rgba(255,255,255,${v / 400})` : `rgba(0,0,0,${-v / 220})`;
      ctx.fillRect(Math.floor(rng() * w), Math.floor(rng() * h), 2, 2);
    }
    ctx.fillStyle = "rgba(25,27,30,0.45)";
    for (let y = 64; y < h; y += 64) ctx.fillRect(0, y, w, 2);
    for (let x = 64; x < w; x += 64) ctx.fillRect(x, 0, 2, h);
    ctx.fillStyle = "rgba(28,30,26,0.35)";
    for (let s = 0; s < 14; s++) {
      const x = Math.floor(rng() * w);
      ctx.fillRect(x, 0, 3 + Math.floor(rng() * 5), 40 + Math.floor(rng() * 160));
    }
    // formwork tie holes
    ctx.fillStyle = "#26282a";
    for (let y = 32; y < h; y += 64) {
      for (let x = 32; x < w; x += 64) ctx.fillRect(x - 2, y - 2, 4, 4);
    }
  }, { repeat: [2, 1] });
}

export function makePaperWindowTexture(): THREE.CanvasTexture {
  return canvasTexture(128, 128, (ctx, w, h) => {
    const rng = mulberry32(31);
    ctx.fillStyle = "#d8c49a";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = `rgba(120,90,50,${rng() * 0.08})`;
      ctx.fillRect(rng() * w, rng() * h, 2, 2);
    }
    ctx.fillStyle = "#2c1b12";
    const bar = 6;
    for (let x = 0; x <= w; x += 32) ctx.fillRect(x - bar / 2, 0, bar, h);
    for (let y = 0; y <= h; y += 32) ctx.fillRect(0, y - bar / 2, w, bar);
    ctx.fillRect(0, 0, w, 10);
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillRect(0, 0, 10, h);
    ctx.fillRect(w - 10, 0, 10, h);
  });
}

export function makeWidmanstattenTexture(): THREE.CanvasTexture {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const rng = mulberry32(555);
    ctx.fillStyle = "#3b4048";
    ctx.fillRect(0, 0, w, h);
    // fine parallel Neumann lines
    ctx.strokeStyle = "rgba(170,180,192,0.28)";
    ctx.lineWidth = 1;
    for (let i = -h; i < w; i += 7) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h, h);
      ctx.stroke();
    }
    // intersecting Widmanstatten lamellae (two families)
    ctx.strokeStyle = "rgba(214,222,232,0.75)";
    ctx.lineWidth = 2;
    for (let i = -h; i < w + h; i += 22) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h * 0.85, h);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(185,196,210,0.65)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i < w + h; i += 26) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i - h * 0.85, h);
      ctx.stroke();
    }
    for (let i = 0; i < 500; i++) {
      ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.12)";
      ctx.fillRect(rng() * w, rng() * h, 3, 3);
    }
  }, { nearest: false });
}

export function makeAntarcticPhotoTexture(): THREE.CanvasTexture {
  return canvasTexture(128, 96, (ctx, w, h) => {
    ctx.fillStyle = "#e8e2d4";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#6f93b8";
    ctx.fillRect(6, 6, w - 12, h - 20);
    ctx.fillStyle = "#a9c8e2";
    ctx.fillRect(6, 28, w - 12, 20);
    // ice ridges (blocky)
    ctx.fillStyle = "#dcecf7";
    ctx.fillRect(6, 42, 34, 36);
    ctx.fillRect(30, 34, 26, 44);
    ctx.fillRect(50, 46, 40, 32);
    ctx.fillStyle = "#f5fbff";
    ctx.fillRect(6, 54, w - 12, 24);
    ctx.fillStyle = "#9ec4e4";
    ctx.fillRect(40, 44, 8, 12);
    ctx.fillRect(88, 40, 12, 14);
    // three blocky expedition figures in orange parkas
    const fx = [44, 66, 88];
    for (const x of fx) {
      ctx.fillStyle = "#2b2d33";
      ctx.fillRect(x + 2, 62, 4, 10);
      ctx.fillRect(x + 8, 62, 4, 10);
      ctx.fillStyle = "#d95724";
      ctx.fillRect(x, 44, 14, 19);
      ctx.fillStyle = "#c9a07c";
      ctx.fillRect(x + 3, 35, 8, 8);
      ctx.fillStyle = "#e86b2c";
      ctx.fillRect(x + 1, 32, 12, 4);
    }
    // red flag
    ctx.fillStyle = "#332820";
    ctx.fillRect(26, 24, 2, 44);
    ctx.fillStyle = "#c62b27";
    ctx.fillRect(28, 25, 16, 10);
    ctx.fillStyle = "#5b4a36";
    ctx.font = "9px sans-serif";
    ctx.fillText("南极考察 · 测绘", 10, 88);
  });
}

export function makeLabelTexture(
  text: string,
  bg: string,
  fg: string,
  w = 256,
  h = 64,
  border?: string,
): THREE.CanvasTexture {
  return canvasTexture(w, h, (ctx) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, w - 8, h - 8);
    }
    ctx.fillStyle = fg;
    ctx.font = `bold ${Math.floor(h * 0.52)}px "Noto Serif CJK SC", "AR PL UMing CN", serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, w / 2, h / 2 + 2);
  }, { nearest: false });
}

export function makeSpaceMapTexture(): THREE.CanvasTexture {
  return canvasTexture(512, 384, (ctx, w, h) => {
    ctx.fillStyle = "#102030";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(80,140,180,0.2)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    // Earth arc at bottom
    ctx.fillStyle = "#1e568c";
    ctx.beginPath();
    ctx.arc(w * 0.5, h + 340, 420, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#65b6ff";
    ctx.lineWidth = 4;
    ctx.stroke();
    // space elevator tether & counterweight
    ctx.strokeStyle = "#e2c06a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, h * 0.74);
    ctx.lineTo(w * 0.5, h * 0.2);
    ctx.stroke();
    ctx.fillStyle = "#d8dee8";
    ctx.fillRect(w * 0.5 - 18, h * 0.2 - 6, 36, 12);
    ctx.fillStyle = "#e2c06a";
    ctx.font = 'bold 20px "Noto Sans CJK SC", sans-serif';
    ctx.fillText("太空电梯", w * 0.5 + 26, h * 0.45);
    ctx.fillText("同步轨道 · 黄河站", w * 0.5 + 26, h * 0.2 + 6);
    // base 1 and orbit ring
    ctx.strokeStyle = "rgba(226,192,106,0.55)";
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.2, 150, 34, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#d9573b";
    ctx.fillRect(w * 0.5 - 140, h * 0.2 + 12, 10, 10);
    ctx.fillText("一号基地", w * 0.5 - 132, h * 0.2 + 22);
    ctx.fillStyle = "#d84b3e";
    ctx.fillRect(22, 22, 132, 32);
    ctx.fillStyle = "#f4e8d0";
    ctx.font = 'bold 20px "Noto Sans CJK SC", sans-serif';
    ctx.fillText("增援未来计划", 34, 46);
  }, { nearest: false });
}

export function makeCncScreenTexture(): THREE.CanvasTexture {
  return canvasTexture(128, 96, (ctx, w, h) => {
    ctx.fillStyle = "#08171c";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#37d6b0";
    ctx.font = "bold 10px monospace";
    ctx.fillText("CNC-7X  AUTO", 6, 13);
    ctx.fillStyle = "#8fe8d0";
    ctx.font = "9px monospace";
    ctx.fillText("G01 X012.40 Z-36.0", 6, 30);
    ctx.fillText("S 1450   F 0.08", 6, 43);
    ctx.fillText("M03  COOLANT ON", 6, 56);
    ctx.strokeStyle = "#37d6b0";
    ctx.strokeRect(6, 65, 116, 18);
    ctx.fillStyle = "#2bbf97";
    ctx.fillRect(8, 67, 88, 14);
  });
}

export function makePhoneScreenTexture(): THREE.CanvasTexture {
  return canvasTexture(64, 128, (ctx, w, h) => {
    ctx.fillStyle = "#102024";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#e8f0ee";
    ctx.font = "bold 9px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("银行转账", w / 2, 18);
    ctx.fillStyle = "#f4f6f5";
    ctx.font = "bold 11px monospace";
    ctx.fillText("¥180,000", w / 2, 44);
    ctx.fillStyle = "#23b26d";
    ctx.fillRect(14, 62, 36, 36);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(23, 80);
    ctx.lineTo(30, 87);
    ctx.lineTo(42, 73);
    ctx.stroke();
    ctx.fillStyle = "#bfe8d2";
    ctx.font = "bold 9px sans-serif";
    ctx.fillText("支付成功", w / 2, 114);
  }, { nearest: false });
}

export function makeGlowTexture(core = "#ffffff", mid = "#ffae45"): THREE.CanvasTexture {
  return canvasTexture(64, 64, (ctx, w, h) => {
    const steps = 16;
    const cell = w / steps;
    for (let y = 0; y < steps; y++) {
      for (let x = 0; x < steps; x++) {
        const dx = (x + 0.5 - steps / 2) / (steps / 2);
        const dy = (y + 0.5 - steps / 2) / (steps / 2);
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > 1) continue;
        const a = Math.pow(1 - d, 2.2);
        ctx.fillStyle = d < 0.22 ? core : mid;
        ctx.globalAlpha = a;
        ctx.fillRect(x * cell, y * cell, cell, cell);
      }
    }
    ctx.globalAlpha = 1;
  }, { nearest: true });
}

export function boxMesh(
  w: number,
  h: number,
  d: number,
  material: THREE.Material | THREE.Material[],
  x = 0,
  y = 0,
  z = 0,
  shadow = true,
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  return m;
}

/** Blocky voxel disc/octagon cylinder using voxel grid culling (no smooth cylinder geometry). */
export function voxelDiscGeometry(
  radiusCells: number,
  heightCells: number,
  color: number | ((x: number, y: number, z: number) => number),
  voxelSize = 1,
): THREE.BufferGeometry {
  const span = radiusCells * 2 + 1;
  return buildVoxelGeometry(
    {
      size: [span, heightCells, span],
      at(x, y, z) {
        const dx = x - radiusCells;
        const dz = z - radiusCells;
        if (dx * dx + dz * dz > radiusCells * radiusCells + 0.5) return null;
        return typeof color === "function" ? color(x, y, z) : color;
      },
    },
    { voxel: voxelSize },
  );
}

export function voxelRingGeometry(
  outerCells: number,
  innerCells: number,
  heightCells: number,
  color: number,
  voxelSize = 1,
): THREE.BufferGeometry {
  const span = outerCells * 2 + 1;
  return buildVoxelGeometry(
    {
      size: [span, heightCells, span],
      at(x, y, z) {
        const dx = x - outerCells;
        const dz = z - outerCells;
        const d2 = dx * dx + dz * dz;
        if (d2 > outerCells * outerCells + 0.5 || d2 < innerCells * innerCells - 0.5) return null;
        return color;
      },
    },
    { voxel: voxelSize },
  );
}

/** Lumpy angular voxel rock geometry (never a smooth sphere). */
export function meteorRockGeometry(
  radiusCells: number,
  voxelSize: number,
  seed: number,
  palette: number[],
  baseTintWhite = false,
  widmanstatten = false,
): THREE.BufferGeometry {
  const span = radiusCells * 2 + 2;
  const half = span / 2;
  return buildVoxelGeometry(
    {
      size: [span, span, span],
      at(x, y, z) {
        const dx = (x + 0.5 - half) / radiusCells;
        const dy = (y + 0.5 - half) / radiusCells;
        const dz = (z + 0.5 - half) / radiusCells;
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        const n = noise3(x * 0.36 + seed * 7.1, y * 0.36 - seed * 3.7, z * 0.36 + seed * 1.9);
        const n2 = noise3(x * 0.8 - seed, y * 0.8, z * 0.8 + seed * 5);
        const boundary = 0.78 + (n - 0.5) * 0.5 + (n2 - 0.5) * 0.14;
        if (d > boundary) return null;

        if (baseTintWhite) {
          const v = 0.86 + 0.14 * n;
          return new THREE.Color(v, v, v).getHex();
        }
        if (widmanstatten) {
          const crust = [0x4a5461, 0x586270, 0x3f4854];
          return crust[Math.floor(n2 * crust.length) % crust.length]!;
        }
        const region = noise3(x * 0.28 + seed, y * 0.28 - seed, z * 0.28);
        const idx = Math.min(palette.length - 1, Math.floor(region * palette.length));
        const c = new THREE.Color(palette[idx]!);
        c.multiplyScalar(0.88 + 0.24 * n2);
        return c.getHex();
      },
    },
    { voxel: voxelSize },
  );
}

export function marsCraterGeometry(radiusCells: number, voxelSize: number): THREE.BufferGeometry {
  const span = radiusCells * 2 + 2;
  const half = span / 2;
  // craters placed on visible upper/front hemisphere
  const craters: Array<[number, number, number, number]> = [
    [-2.2, 5.2, 3.2, 1.7],
    [2.4, 5.6, 2.0, 1.4],
    [0.4, 4.2, 5.0, 1.25],
    [-3.8, 3.8, 1.6, 1.2],
    [3.8, 3.5, 4.4, 1.1],
    [1.5, 6.4, -1.5, 1.5],
    [-1.4, 6.5, -2.8, 1.1],
  ];
  return buildVoxelGeometry(
    {
      size: [span, span, span],
      at(x, y, z) {
        const px = x + 0.5 - half, py = y + 0.5 - half, pz = z + 0.5 - half;
        const d = Math.sqrt(px * px + py * py + pz * pz);
        const n = noise3(x * 0.5 + 11, y * 0.5, z * 0.5);
        if (d > radiusCells * (0.86 + n * 0.26)) return null;
        let craterShade = 0;
        let rimLight = false;
        for (const [cx, cy, cz, cr] of craters) {
          const cd = Math.sqrt((px - cx) ** 2 + (py - cy) ** 2 + (pz - cz) ** 2);
          if (cd < cr * 1.15) {
            const surfaceY = cy - (cr * cr - Math.min(cd * cd, cr * cr)) * 0.22 - 0.45;
            if (cd < cr * 0.82 && py > surfaceY) return null;
            if (cd < cr * 0.5) craterShade = 1;
            else if (cd >= cr * 0.78 && cd < cr * 1.08) rimLight = true;
          }
        }
        const palette = craterShade ? [0x2b120e, 0x3b1913] : rimLight ? [0x8e402c, 0x9c4932] : [0x66271b, 0x763020, 0x582117, 0x813824];
        return palette[Math.floor(hash3(x, y, z) * palette.length) % palette.length]!;
      },
    },
    { voxel: voxelSize },
  );
}

export function voxelMat(color: number, params: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.95, ...params });
}
