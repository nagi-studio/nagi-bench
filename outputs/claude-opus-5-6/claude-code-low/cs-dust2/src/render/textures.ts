import * as THREE from 'three';
import { hash2 } from '../sim/math';

/** 所有贴图都在运行时用 Canvas 2D 绘制，无外部文件 */
function make(size: number, draw: (c: CanvasRenderingContext2D, s: number) => void, repeat = true) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  draw(cv.getContext('2d')!, size);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
function speckle(c: CanvasRenderingContext2D, s: number, n: number, a: number) {
  for (let i = 0; i < n; i++) {
    const v = hash2(i, 3.1) > 0.5 ? 255 : 30, r = 0.5 + hash2(i, 9) * 2;
    c.fillStyle = `rgba(${v},${v},${v},${a * hash2(i, 5)})`;
    c.fillRect(hash2(i, 1) * s, hash2(i, 2) * s, r, r);
  }
}
/** 石灰抹面：斑驳、刷痕、细裂纹 */
export const plaster = () => make(512, (c, s) => {
  c.fillStyle = '#f1ece2'; c.fillRect(0, 0, s, s);
  for (let i = 0; i < 90; i++) {
    const x = hash2(i, 11) * s, y = hash2(i, 12) * s, r = 20 + hash2(i, 13) * 70;
    for (const ox of [-s, 0, s]) for (const oy of [-s, 0, s]) {
      const g = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
      const d = hash2(i, 14) > 0.5 ? '255,255,255' : '176,156,140';
      g.addColorStop(0, `rgba(${d},0.16)`); g.addColorStop(1, `rgba(${d},0)`);
      c.fillStyle = g; c.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
    }
  }
  c.strokeStyle = 'rgba(120,100,90,0.25)';
  for (let i = 0; i < 9; i++) {
    let x = hash2(i, 21) * s, y = hash2(i, 22) * s;
    c.beginPath(); c.moveTo(x, y);
    for (let k = 0; k < 7; k++) { x += (hash2(i, k + 30) - 0.5) * 40; y += hash2(i, k + 40) * 22; c.lineTo(x, y); }
    c.stroke();
  }
  speckle(c, s, 5000, 0.14);
});
/** 人字形石板 */
export const paving = () => make(512, (c, s) => {
  c.fillStyle = '#9c93a0'; c.fillRect(0, 0, s, s);
  const u = s / 8;
  for (let y = -1; y < 9; y++) for (let x = -1; x < 9; x++) {
    const k = (((x - y) % 4) + 4) % 4;
    if (k !== 0 && k !== 3) continue; // k=0 横砖占 0,1；k=3 竖砖占 3,2
    const horiz = k === 0, wx = ((x % 8) + 8) % 8, wy = ((y % 8) + 8) % 8, v = 196 + hash2(wx + 1, wy + 5) * 34;
    c.fillStyle = `rgb(${v},${v - 5},${v - 2})`;
    if (horiz) c.fillRect(x * u + 1.5, y * u + 1.5, u * 2 - 3, u - 3); else c.fillRect(x * u + 1.5, y * u + 1.5, u - 3, u * 2 - 3);
  }
  speckle(c, s, 7000, 0.2);
});
/** 墙裙釉面砖：八芒星 */
export const tiles = () => make(256, (c, s) => {
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, s, s);
  const n = 4, u = s / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    c.save(); c.translate((x + 0.5) * u, (y + 0.5) * u);
    c.fillStyle = (x + y) % 2 ? '#c4cfd6' : '#dfe6ea'; c.fillRect(-u / 2 + 1, -u / 2 + 1, u - 2, u - 2);
    c.fillStyle = (x + y) % 2 ? '#ffffff' : '#8f9fab';
    for (const r of [0, Math.PI / 4]) { c.save(); c.rotate(r); c.fillRect(-u * 0.24, -u * 0.24, u * 0.48, u * 0.48); c.restore(); }
    c.fillStyle = '#e8b04a'; c.beginPath(); c.arc(0, 0, u * 0.1, 0, 7); c.fill();
    c.restore();
  }
  c.fillStyle = '#6d7b86'; c.fillRect(0, 0, s, 9); c.fillStyle = '#e8b04a'; c.fillRect(0, 9, s, 5);
});
export const wood = () => make(256, (c, s) => {
  c.fillStyle = '#cbb898'; c.fillRect(0, 0, s, s);
  for (let i = 0; i < 5; i++) {
    const v = 205 + hash2(i, 4) * 45;
    c.fillStyle = `rgb(${v},${v * 0.9},${v * 0.76})`; c.fillRect(0, i * (s / 5) + 2, s, s / 5 - 4);
    c.strokeStyle = 'rgba(70,45,25,0.22)';
    for (let k = 0; k < 6; k++) { c.beginPath(); const y = i * (s / 5) + 6 + k * 7; c.moveTo(0, y); c.bezierCurveTo(s / 3, y + 5 * hash2(i, k), s / 1.5, y - 5 * hash2(k, i), s, y); c.stroke(); }
  }
  // 边框与对角加固 + 铆钉
  c.fillStyle = '#a8957a'; for (const [x, y, w, h] of [[0, 0, s, 24], [0, s - 24, s, 24], [0, 0, 24, s], [s - 24, 0, 24, s]]) c.fillRect(x, y, w, h);
  c.strokeStyle = '#a8957a'; c.lineWidth = 18; c.beginPath(); c.moveTo(20, s - 20); c.lineTo(s - 20, 20); c.stroke();
  c.fillStyle = '#e8b04a'; for (const x of [12, s / 2, s - 12]) for (const y of [12, s - 12]) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }
  speckle(c, s, 1500, 0.2);
});
export const glyph = (ch: string, color: string) => make(256, (c, s) => {
  c.clearRect(0, 0, s, s);
  c.strokeStyle = c.fillStyle = color; c.lineWidth = 13;
  c.beginPath(); c.arc(s / 2, s / 2, s * 0.42, 0, 7); c.stroke();
  c.lineWidth = 4; c.beginPath(); c.arc(s / 2, s / 2, s * 0.35, 0, 7); c.stroke();
  c.font = `900 ${s * 0.5}px Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ch, s / 2, s * 0.53);
  c.globalCompositeOperation = 'destination-out'; // 磨损
  for (let i = 0; i < 260; i++) { c.globalAlpha = hash2(i, 7) * 0.8; c.fillRect(hash2(i, 1) * s, hash2(i, 2) * s, 2 + hash2(i, 3) * 5, 2); }
}, false);
export const flash = () => make(128, (c, s) => {
  c.translate(s / 2, s / 2);
  for (let i = 0; i < 7; i++) {
    c.rotate(0.9); const l = s * (0.28 + hash2(i, 2) * 0.2);
    const g = c.createLinearGradient(0, 0, l, 0); g.addColorStop(0, 'rgba(255,240,190,1)'); g.addColorStop(1, 'rgba(255,130,30,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(0, -7); c.lineTo(l, 0); c.lineTo(0, 7); c.fill();
  }
  const g = c.createRadialGradient(0, 0, 0, 0, 0, s * 0.22); g.addColorStop(0, 'rgba(255,255,240,1)'); g.addColorStop(1, 'rgba(255,170,60,0)');
  c.fillStyle = g; c.fillRect(-s / 2, -s / 2, s, s);
}, false);
export const hole = () => make(64, (c, s) => {
  const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(20,16,14,0.95)'); g.addColorStop(0.3, 'rgba(40,32,28,0.8)'); g.addColorStop(0.45, 'rgba(110,95,85,0.35)'); g.addColorStop(1, 'rgba(120,100,90,0)');
  c.fillStyle = g; c.fillRect(0, 0, s, s);
}, false);
