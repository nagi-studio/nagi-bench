import * as THREE from "three";
import { makeCanvasTexture, mulberry32, hash3, clamp } from "./util";

function shade(hex: string, f: number): string {
  const c = new THREE.Color(hex);
  c.multiplyScalar(f);
  return `#${c.getHexString()}`;
}

export function brickTexture(
  base: string,
  mortar: string,
  seed = 1,
  repeat: [number, number] = [1, 1],
  rows = 4,
  cols = 2,
): THREE.CanvasTexture {
  return makeCanvasTexture(
    64,
    64,
    (ctx, w, h) => {
      const rng = mulberry32(seed * 101 + 3);
      ctx.fillStyle = mortar;
      ctx.fillRect(0, 0, w, h);
      const bh = h / rows;
      for (let r = 0; r < rows; r++) {
        const offset = r % 2 === 0 ? 0 : -w / cols / 2;
        for (let c = -1; c <= cols; c++) {
          const x = c * (w / cols) + offset;
          const y = r * bh;
          const f = 0.82 + rng() * 0.34;
          ctx.fillStyle = shade(base, f);
          ctx.fillRect(Math.round(x) + 1, Math.round(y) + 1, Math.round(w / cols) - 2, Math.round(bh) - 2);
          // worn corners & moisture
          if (rng() < 0.5) {
            ctx.fillStyle = shade(base, f * 0.78);
            ctx.fillRect(Math.round(x) + 1, Math.round(y) + Math.round(bh) - 3, 4, 2);
          }
          if (rng() < 0.25) {
            ctx.fillStyle = shade(base, f * 1.18);
            ctx.fillRect(Math.round(x) + 3, Math.round(y) + 2, 3, 1);
          }
        }
      }
    },
    { repeat },
  );
}

export function plankTexture(
  base: string,
  dark: string,
  seed = 1,
  repeat: [number, number] = [1, 1],
  planks = 6,
  vertical = false,
): THREE.CanvasTexture {
  return makeCanvasTexture(
    64,
    64,
    (ctx, w, h) => {
      const rng = mulberry32(seed * 211 + 9);
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      const step = h / planks;
      for (let i = 0; i < planks; i++) {
        const y = Math.round(i * step);
        const f = 0.86 + rng() * 0.26;
        ctx.fillStyle = shade(base, f);
        ctx.fillRect(0, y, w, Math.round(step));
        ctx.fillStyle = dark;
        ctx.fillRect(0, y, w, 1);
        // grain streaks
        for (let k = 0; k < 4; k++) {
          const gx = Math.floor(rng() * w);
          const gy = y + 1 + Math.floor(rng() * Math.max(1, step - 2));
          ctx.fillStyle = shade(base, f * 0.82);
          ctx.fillRect(gx, gy, 2 + Math.floor(rng() * 8), 1);
        }
        // plank end
        ctx.fillStyle = dark;
        ctx.fillRect(Math.floor((0.25 + rng() * 0.5) * w), y, 1, Math.round(step));
      }
      if (vertical) {
        // rotate by redrawing via canvas is awkward; the caller can swap repeat axes
      }
    },
    { repeat },
  );
}

export function tileTexture(
  base: string,
  joint: string,
  seed = 1,
  repeat: [number, number] = [1, 1],
  tiles = 4,
  size = 64,
): THREE.CanvasTexture {
  return makeCanvasTexture(
    size,
    size,
    (ctx, w, h) => {
      const rng = mulberry32(seed * 301 + 5);
      ctx.fillStyle = joint;
      ctx.fillRect(0, 0, w, h);
      const tw = w / tiles;
      const th = h / tiles;
      for (let r = 0; r < tiles; r++) {
        for (let c = 0; c < tiles; c++) {
          const f = 0.84 + rng() * 0.3;
          ctx.fillStyle = shade(base, f);
          ctx.fillRect(Math.round(c * tw) + 1, Math.round(r * th) + 1, Math.max(1, Math.round(tw) - 2), Math.max(1, Math.round(th) - 2));
          if (rng() < 0.35) {
            ctx.fillStyle = shade(base, f * 0.8);
            ctx.fillRect(Math.round(c * tw) + 2, Math.round(r * th) + 2, Math.round(tw * 0.4), 1);
          }
        }
      }
    },
    { repeat },
  );
}

export function roofTexture(base: string, dark: string, seed = 1, repeat: [number, number] = [1, 1]): THREE.CanvasTexture {
  return makeCanvasTexture(
    64,
    64,
    (ctx, w, h) => {
      const rng = mulberry32(seed * 401 + 11);
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        ctx.fillStyle = dark;
        ctx.fillRect(0, y, w, 2);
        for (let x = 0; x < w; x += 8) {
          const f = 0.8 + rng() * 0.4;
          ctx.fillStyle = shade(base, f);
          ctx.fillRect(x + 1, y + 2, 6, 6);
          ctx.fillStyle = shade(base, f * 1.25);
          ctx.fillRect(x + 2, y + 2, 4, 1);
          ctx.fillStyle = shade(base, f * 0.7);
          ctx.fillRect(x + 1, y + 7, 6, 1);
        }
      }
    },
    { repeat },
  );
}

export function plasterTexture(base: string, stain: string, seed = 1, repeat: [number, number] = [1, 1]): THREE.CanvasTexture {
  return makeCanvasTexture(
    64,
    64,
    (ctx, w, h) => {
      const rng = mulberry32(seed * 409 + 17);
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) {
        const x = Math.floor(rng() * w);
        const y = Math.floor(rng() * h);
        const f = rng() < 0.6 ? 0.86 + rng() * 0.16 : 0.7 + rng() * 0.15;
        ctx.fillStyle = rng() < 0.85 ? shade(base, f) : stain;
        ctx.globalAlpha = 0.45 + rng() * 0.4;
        ctx.fillRect(x, y, 1 + Math.floor(rng() * 5), 1 + Math.floor(rng() * 3));
      }
      ctx.globalAlpha = 1;
      // hairline cracks
      ctx.fillStyle = shade(stain, 0.75);
      for (let c = 0; c < 2; c++) {
        let x = Math.floor(rng() * w);
        let y = Math.floor(rng() * h * 0.5);
        for (let s = 0; s < 10; s++) {
          ctx.fillRect(x, y, 1, 2);
          x += rng() < 0.5 ? 1 : -1;
          y += 2;
        }
      }
    },
    { repeat },
  );
}

export function metalPanelTexture(
  base: string,
  seam: string,
  accent: string,
  seed = 1,
  repeat: [number, number] = [1, 1],
  panels = 2,
): THREE.CanvasTexture {
  return makeCanvasTexture(
    64,
    64,
    (ctx, w, h) => {
      const rng = mulberry32(seed * 503 + 21);
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      const p = w / panels;
      for (let i = 1; i < panels; i++) {
        ctx.fillStyle = seam;
        ctx.fillRect(Math.round(i * p), 0, 1, h);
        ctx.fillStyle = shade(base, 1.18);
        ctx.fillRect(Math.round(i * p) + 1, 0, 1, h);
      }
      // rivets
      ctx.fillStyle = accent;
      for (let i = 0; i < panels; i++) {
        for (let y = 6; y < h; y += 26) {
          ctx.fillRect(Math.round(i * p) + 4, y, 2, 2);
          ctx.fillRect(Math.round((i + 1) * p) - 6, y, 2, 2);
        }
      }
      // scuffs
      for (let k = 0; k < 28; k++) {
        ctx.fillStyle = rng() < 0.5 ? shade(base, 0.88) : shade(base, 1.08);
        ctx.globalAlpha = 0.45;
        ctx.fillRect(Math.floor(rng() * w), Math.floor(rng() * h), 1 + Math.floor(rng() * 7), 1);
      }
      ctx.globalAlpha = 1;
    },
    { repeat },
  );
}

export function clothTexture(base: string, dark: string, seed = 1, repeat: [number, number] = [1, 1]): THREE.CanvasTexture {
  return makeCanvasTexture(
    32,
    32,
    (ctx, w, h) => {
      const rng = mulberry32(seed * 601 + 3);
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        for (let x = (y / 2) % 2 === 0 ? 0 : 1; x < w; x += 4) {
          ctx.fillStyle = rng() < 0.5 ? dark : shade(base, 1.08);
          ctx.fillRect(x, y, 2, 1);
        }
      }
      for (let i = 0; i < 18; i++) {
        ctx.fillStyle = shade(base, 0.8 + rng() * 0.35);
        ctx.fillRect(Math.floor(rng() * w), Math.floor(rng() * h), 1, 1);
      }
    },
    { repeat },
  );
}

export function beefTexture(seed = 3): THREE.CanvasTexture {
  return makeCanvasTexture(
    64,
    64,
    (ctx, w, h) => {
      const rng = mulberry32(seed * 701 + 5);
      ctx.fillStyle = "#8f2c33";
      ctx.fillRect(0, 0, w, h);
      // muscle fibres
      for (let i = 0; i < 120; i++) {
        ctx.fillStyle = rng() < 0.5 ? "#a83b41" : "#742229";
        ctx.fillRect(Math.floor(rng() * w), Math.floor(rng() * h), 2 + Math.floor(rng() * 6), 1);
      }
      // fat marbling
      for (let i = 0; i < 16; i++) {
        let x = Math.floor(rng() * w);
        let y = Math.floor(rng() * h);
        for (let s = 0; s < 9; s++) {
          ctx.fillStyle = rng() < 0.7 ? "#e6c5b3" : "#c98a7c";
          ctx.fillRect(x, y, 2, 1);
          x += 1 + Math.floor(rng() * 3);
          y += Math.floor(rng() * 3) - 1;
        }
      }
    },
    { repeat: [1, 1] },
  );
}

export function lavaTexture(seed = 9): THREE.CanvasTexture {
  return makeCanvasTexture(
    64,
    64,
    (ctx, w, h) => {
      const rng = mulberry32(seed);
      ctx.fillStyle = "#2a1c14";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 80; i++) {
        ctx.fillStyle = rng() < 0.5 ? "#ff9a3c" : "#ffd27a";
        ctx.globalAlpha = 0.35 + rng() * 0.5;
        ctx.fillRect(Math.floor(rng() * w), Math.floor(rng() * h), 2 + Math.floor(rng() * 5), 1 + Math.floor(rng() * 2));
      }
      ctx.globalAlpha = 1;
    },
    { repeat: [1, 1] },
  );
}

/** A stylised pixel-art Earth seen through the training-hall window. */
export function earthWindowTexture(seed = 4): THREE.CanvasTexture {
  return makeCanvasTexture(
    512,
    256,
    (ctx, w, h) => {
      const rng = mulberry32(seed * 911 + 3);
      ctx.fillStyle = "#02050d";
      ctx.fillRect(0, 0, w, h);
      // stars
      for (let i = 0; i < 190; i++) {
        const b = 0.35 + rng() * 0.65;
        ctx.fillStyle = `rgba(${200 + Math.floor(rng() * 55)},${215 + Math.floor(rng() * 35)},255,${b})`;
        const s = rng() < 0.1 ? 2 : 1;
        ctx.fillRect(Math.floor(rng() * w), Math.floor(rng() * h), s, s);
      }
      // Earth disc rising from the bottom-left
      const cx = 170;
      const cy = 300;
      const R = 190;
      const img = ctx.getImageData(0, 0, w, h);
      const data = img.data;
      const setPx = (x: number, y: number, r: number, g: number, b: number, a = 255) => {
        if (x < 0 || y < 0 || x >= w || y >= h) return;
        const i = (y * w + x) * 4;
        data[i] = r;
        data[i + 1] = g;
        data[i + 2] = b;
        data[i + 3] = a;
      };
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dx = x - cx;
          const dy = y - cy;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d > R + 5) continue;
          if (d > R) {
            // atmosphere rim
            const k = 1 - (d - R) / 5;
            setPx(x, y, 60, 130, 230, Math.floor(90 * k));
            continue;
          }
          const nx = dx / R;
          const ny = dy / R;
          const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
          const land = Math.sin(nx * 7.2 + 1.3) * Math.cos(ny * 5.4) + Math.sin((nx + ny) * 11.3 + 0.5) * 0.35;
          const cloud = Math.sin(nx * 15.3 + ny * 9.1) * Math.cos(nx * 8.3 - ny * 13.7);
          let r: number;
          let g: number;
          let b: number;
          if (cloud > 0.5) {
            r = 226; g = 236; b = 240;
          } else if (land > 0.35) {
            r = 52 + rng() * 18; g = 103 + rng() * 22; b = 78 + rng() * 12;
          } else if (land > 0.1) {
            r = 108 + rng() * 18; g = 104 + rng() * 14; b = 70 + rng() * 12;
          } else {
            r = 18 + rng() * 10; g = 64 + rng() * 24; b = 126 + rng() * 34;
          }
          // sunlit from the upper right
          const lit = clamp(0.44 + 0.62 * (nx * 0.55 + ny * 0.2 + nz * 0.65), 0.16, 1.25);
          setPx(x, y, Math.min(255, r * lit), Math.min(255, g * lit), Math.min(255, b * lit), 255);
        }
      }
      ctx.putImageData(img, 0, 0);
      // a few big blocky clouds
      for (let i = 0; i < 18; i++) {
        const x = 40 + Math.floor(rng() * 300);
        const y = 120 + Math.floor(rng() * 120);
        ctx.fillStyle = "rgba(232,240,244,0.55)";
        ctx.fillRect(x, y, 18 + Math.floor(rng() * 34), 3 + Math.floor(rng() * 4));
        ctx.fillRect(x + 8, y - 4, 14 + Math.floor(rng() * 18), 3);
      }
    },
    { nearest: true },
  );
}

export { hash3 };
