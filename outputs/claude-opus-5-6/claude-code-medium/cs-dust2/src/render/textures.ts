import * as THREE from 'three';
import type { Mat } from '../sim/physics';

/** 全部贴图在运行时用 Canvas 2D 绘制，不加载任何文件 */
type Ctx = CanvasRenderingContext2D;

function rng(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

function canvasTex(w: number, h: number, draw: (c: Ctx, r: () => number) => void, seed = 7): THREE.CanvasTexture {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  draw(cv.getContext('2d')!, rng(seed));
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function speckle(c: Ctx, r: () => number, w: number, h: number, n: number, dark: string, light: string, max = 3) {
  for (let i = 0; i < n; i++) {
    c.fillStyle = r() < 0.5 ? dark : light;
    const s = 0.5 + r() * max;
    c.fillRect(r() * w, r() * h, s, s);
  }
}

function blotches(c: Ctx, r: () => number, w: number, h: number, n: number, color: string, rad: number) {
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, q = rad * (0.4 + r());
    const g = c.createRadialGradient(x, y, 0, x, y, q);
    g.addColorStop(0, color);
    // 末端保持同色仅透明度归零，否则插值会产生黑圈
    g.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
    c.fillStyle = g;
    c.fillRect(x - q, y - q, q * 2, q * 2);
  }
}

/** 每种材质一张贴图与其对应的世界尺寸（米） */
export interface MatTex { map: THREE.Texture; w: number; h: number; perFace?: boolean }

export function makeTextures(): Record<Mat, MatTex> {
  const S = 512;
  return {
    ground: {
      w: 8, h: 8, map: canvasTex(S, S, (c, r) => {
        c.fillStyle = '#b9b2a4'; c.fillRect(0, 0, S, S);
        blotches(c, r, S, S, 26, 'rgba(236,232,222,0.55)', 90);
        blotches(c, r, S, S, 16, 'rgba(112,104,98,0.28)', 70);
        c.strokeStyle = 'rgba(92,86,80,0.5)'; c.lineWidth = 2;
        for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
          const o = y % 2 ? 64 : 0;
          c.strokeRect(((x * 128 + o) % S) + 1, y * 128 + 1, 126, 126);
        }
        speckle(c, r, S, S, 6000, 'rgba(70,64,60,0.2)', 'rgba(255,253,246,0.28)', 1.6);
      }),
    },
    wall: {
      w: 8, h: 8, map: canvasTex(S, S, (c, r) => {
        c.fillStyle = '#d8cfc0'; c.fillRect(0, 0, S, S);
        blotches(c, r, S, S, 22, 'rgba(178,164,148,0.4)', 80);
        // 褪色的玫瑰灰墙裙：贴图底部对应地面
        c.fillStyle = '#9c6f68'; c.fillRect(0, S - 88, S, 88);
        c.fillStyle = '#e9e3d6'; c.fillRect(0, S - 92, S, 4);
        blotches(c, r, S, S, 12, 'rgba(228,220,206,0.5)', 46);
        const g = c.createLinearGradient(0, S - 60, 0, S);
        g.addColorStop(0, 'rgba(60,48,46,0)'); g.addColorStop(1, 'rgba(60,48,46,0.55)');
        c.fillStyle = g; c.fillRect(0, S - 60, S, 60);
        c.strokeStyle = 'rgba(110,98,88,0.35)'; c.lineWidth = 1.5;
        for (let i = 0; i < 9; i++) {
          let x = r() * S, y = r() * (S - 100);
          c.beginPath(); c.moveTo(x, y);
          for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 36; y += r() * 20; c.lineTo(x, y); }
          c.stroke();
        }
        speckle(c, r, S, S, 3200, 'rgba(80,70,62,0.18)', 'rgba(255,252,244,0.35)', 2);
      }, 21),
    },
    brick: {
      w: 4, h: 4, map: canvasTex(S, S, (c, r) => {
        c.fillStyle = '#6d5a55'; c.fillRect(0, 0, S, S);
        const cols = ['#a86a58', '#9a5f52', '#b47a66', '#8f574e', '#c0907c'];
        for (let y = 0; y < 16; y++) for (let x = -1; x < 8; x++) {
          c.fillStyle = cols[Math.floor(r() * cols.length)];
          c.fillRect(x * 64 + (y % 2 ? 32 : 0) + 2, y * 32 + 2, 60, 28);
        }
        blotches(c, r, S, S, 12, 'rgba(236,230,220,0.35)', 60);
        speckle(c, r, S, S, 2600, 'rgba(40,24,22,0.25)', 'rgba(255,240,228,0.2)', 2);
      }, 5),
    },
    crate: {
      w: 1, h: 1, perFace: true, map: canvasTex(256, 256, (c, r) => {
        for (let i = 0; i < 6; i++) {
          const k = 150 + Math.floor(r() * 30);
          c.fillStyle = `rgb(${k + 32},${k},${Math.floor(k * 0.55)})`;
          c.fillRect(0, i * 43, 256, 41);
        }
        c.strokeStyle = 'rgba(80,58,30,0.35)';
        for (let i = 0; i < 60; i++) { const y = r() * 256, x = r() * 200; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 30 + r() * 40, y); c.stroke(); }
        c.strokeStyle = '#5f6b6e'; c.lineWidth = 22; c.strokeRect(11, 11, 234, 234);
        c.strokeStyle = 'rgba(20,26,28,0.45)'; c.lineWidth = 3; c.strokeRect(23, 23, 210, 210);
        c.fillStyle = '#dfe4e2';
        for (const [x, y] of [[11, 11], [245, 11], [11, 245], [245, 245]]) { c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); }
        // 自有标识：盐晶菱形
        c.save(); c.translate(128, 128); c.rotate(Math.PI / 4);
        c.strokeStyle = 'rgba(245,242,232,0.85)'; c.lineWidth = 7; c.strokeRect(-28, -28, 56, 56); c.strokeRect(-10, -10, 20, 20);
        c.restore();
      }, 3),
    },
    metal: {
      w: 2.4, h: 2.4, map: canvasTex(S, S, (c, r) => {
        for (let x = 0; x < S; x++) {
          const v = 0.82 + 0.18 * Math.sin((x / S) * Math.PI * 2 * 8);
          c.fillStyle = `rgb(${Math.floor(92 * v)},${Math.floor(122 * v)},${Math.floor(118 * v)})`;
          c.fillRect(x, 0, 1, S);
        }
        c.fillStyle = 'rgba(30,40,40,0.5)'; c.fillRect(0, 0, S, 10); c.fillRect(0, S - 10, S, 10);
        blotches(c, r, S, S, 14, 'rgba(158,92,54,0.45)', 46);
        speckle(c, r, S, S, 1500, 'rgba(20,20,20,0.25)', 'rgba(230,240,236,0.2)', 2);
      }, 11),
    },
    concrete: {
      w: 4, h: 4, map: canvasTex(S, S, (c, r) => {
        c.fillStyle = '#9ca3a6'; c.fillRect(0, 0, S, S);
        blotches(c, r, S, S, 24, 'rgba(70,78,84,0.25)', 80);
        blotches(c, r, S, S, 14, 'rgba(232,236,234,0.35)', 60);
        c.strokeStyle = 'rgba(60,66,70,0.45)'; c.lineWidth = 2; c.strokeRect(0, 0, S, S);
        speckle(c, r, S, S, 4200, 'rgba(50,54,58,0.25)', 'rgba(250,250,250,0.25)', 2);
      }, 13),
    },
    roof: {
      w: 3, h: 3, map: canvasTex(256, 256, (c, r) => {
        c.fillStyle = '#6d7270'; c.fillRect(0, 0, 256, 256);
        c.strokeStyle = 'rgba(28,32,34,0.6)'; c.lineWidth = 5; c.strokeRect(0, 0, 256, 256); c.beginPath(); c.moveTo(128, 0); c.lineTo(128, 256); c.stroke();
        blotches(c, r, 256, 256, 8, 'rgba(150,88,52,0.35)', 40);
      }, 17),
    },
    door: {
      w: 2, h: 3.2, map: canvasTex(256, 384, (c, r) => {
        c.fillStyle = '#c79a3c'; c.fillRect(0, 0, 256, 384);
        c.save(); c.beginPath(); c.rect(0, 316, 256, 68); c.clip();
        c.fillStyle = '#2c2f33';
        for (let i = -3; i < 10; i++) { c.beginPath(); c.moveTo(i * 44, 384); c.lineTo(i * 44 + 22, 384); c.lineTo(i * 44 + 62, 316); c.lineTo(i * 44 + 40, 316); c.fill(); }
        c.restore();
        c.strokeStyle = 'rgba(50,36,12,0.6)'; c.lineWidth = 6; c.strokeRect(10, 10, 236, 296);
        blotches(c, r, 256, 384, 12, 'rgba(120,66,30,0.4)', 40);
      }, 19),
    },
    salt: { w: 4, h: 4, map: canvasTex(64, 64, (c) => { c.fillStyle = '#f0eee8'; c.fillRect(0, 0, 64, 64); }) },
    machine: { w: 4, h: 4, map: canvasTex(64, 64, (c) => { c.fillStyle = '#68787a'; c.fillRect(0, 0, 64, 64); }) },
  };
}

export function labelTexture(text: string, fg: string, bg: string | null, w = 256, h = 256, size = 190): THREE.CanvasTexture {
  return canvasTex(w, h, (c) => {
    if (bg) { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.lineWidth = 10; c.strokeRect(12, 12, w - 24, h - 24); }
    c.fillStyle = fg;
    c.font = `900 ${size}px "Arial Black", "Microsoft YaHei", sans-serif`;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(text, w / 2, h / 2 + size * 0.05);
  });
}

export function glowTexture(inner: string, outer: string): THREE.CanvasTexture {
  return canvasTex(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, inner); g.addColorStop(0.35, outer); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  });
}
