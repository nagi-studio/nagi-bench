import * as THREE from 'three';
import { mulberry32 } from '../math';

function makeCanvas(w: number, h = w): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

function finishTexture(canvas: HTMLCanvasElement, repeat = true, anisotropy = 4): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function addNoise(ctx: CanvasRenderingContext2D, size: number, count: number, rand: () => number, alphaMin: number, alphaMax: number, dark = true): void {
  for (let i = 0; i < count; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.4 + rand() * 1.8;
    const a = alphaMin + rand() * (alphaMax - alphaMin);
    ctx.fillStyle = dark ? `rgba(50, 35, 20, ${a})` : `rgba(255, 244, 220, ${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function wrappedBlob(ctx: CanvasRenderingContext2D, size: number, x: number, y: number, r: number, draw: (cx: number, cy: number) => void): void {
  for (let ox = -1; ox <= 1; ox++) {
    for (let oy = -1; oy <= 1; oy++) {
      const cx = x + ox * size;
      const cy = y + oy * size;
      if (cx + r < 0 || cx - r > size || cy + r < 0 || cy - r > size) continue;
      draw(cx, cy);
    }
  }
}

// ---------------------------------------------------------------------------
// Sandstone walls
// ---------------------------------------------------------------------------

export function createWallBodyTexture(): THREE.CanvasTexture {
  const size = 512;
  const { canvas, ctx } = makeCanvas(size);
  const rand = mulberry32(1337);

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#d2b080');
  grad.addColorStop(0.5, '#c6a271');
  grad.addColorStop(1, '#bb9564');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Large soft sun-bleached patches
  for (let i = 0; i < 16; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 40 + rand() * 110;
    wrappedBlob(ctx, size, x, y, r, (cx, cy) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      const warm = rand() > 0.5;
      g.addColorStop(0, warm ? 'rgba(236, 210, 164, 0.20)' : 'rgba(116, 84, 48, 0.14)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    });
  }

  // Ashlar stone courses (rows) — ~0.52m tall blocks with 3.2m texture tile
  const rows = 6;
  const rowH = size / rows;
  for (let row = 0; row < rows; row++) {
    const y0 = row * rowH;
    const offset = (row % 2) * 72 + (rand() * 30 - 15);
    let x = -offset;
    while (x < size) {
      const w = 120 + rand() * 90;
      const tint = rand();
      if (tint > 0.45) {
        const shade = rand() > 0.5 ? 'rgba(236, 211, 166, 0.34)' : 'rgba(110, 79, 45, 0.18)';
        ctx.fillStyle = shade;
        ctx.fillRect(x + 2, y0 + 2, Math.min(w, size - x) - 4, rowH - 4);
      }
      // mortar / bevel lines
      ctx.strokeStyle = 'rgba(74, 51, 29, 0.34)';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x + 1, y0 + 1, w - 2, rowH - 2);
      ctx.strokeStyle = 'rgba(255, 241, 211, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x + 3, y0 + rowH - 3);
      ctx.lineTo(x + 3, y0 + 3);
      ctx.lineTo(x + Math.min(w - 3, size), y0 + 3);
      ctx.stroke();
      // occasional chipped corner
      if (rand() > 0.72) {
        ctx.fillStyle = 'rgba(92, 67, 40, 0.22)';
        ctx.beginPath();
        ctx.ellipse(x + rand() * w, y0 + rowH - 4, 10 + rand() * 16, 4 + rand() * 4, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      x += w;
    }
  }

  // Weathering streaks
  for (let i = 0; i < 34; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 30 + rand() * 130;
    const g = ctx.createLinearGradient(x, y, x + rand() * 12 - 6, y + len);
    g.addColorStop(0, 'rgba(70, 48, 26, 0.14)');
    g.addColorStop(1, 'rgba(70, 48, 26, 0)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 1 + rand() * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() * 12 - 6), y + len);
    ctx.stroke();
  }

  // Cracks
  for (let i = 0; i < 7; i++) {
    let x = rand() * size;
    let y = rand() * size;
    ctx.strokeStyle = 'rgba(63, 43, 24, 0.32)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const segs = 4 + Math.floor(rand() * 5);
    for (let s = 0; s < segs; s++) {
      x += (rand() - 0.5) * 28;
      y += 8 + rand() * 22;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  addNoise(ctx, size, 1500, rand, 0.03, 0.1, true);
  addNoise(ctx, size, 700, rand, 0.03, 0.09, false);
  return finishTexture(canvas, true, 8);
}

export function createWallBaseTexture(): THREE.CanvasTexture {
  const size = 512;
  const { canvas, ctx } = makeCanvas(size);
  const rand = mulberry32(4242);
  ctx.fillStyle = '#8f7251';
  ctx.fillRect(0, 0, size, size);
  const rows = 4;
  const rowH = size / rows;
  for (let row = 0; row < rows; row++) {
    const y0 = row * rowH;
    const offset = (row % 2) * 90;
    let x = -offset;
    while (x < size) {
      const w = 120 + rand() * 80;
      const shades = ['#9b7d59', '#8a6c4b', '#a1845f', '#816446'];
      ctx.fillStyle = shades[Math.floor(rand() * shades.length)];
      ctx.fillRect(x + 3, y0 + 3, w - 6, rowH - 6);
      ctx.strokeStyle = 'rgba(43, 29, 16, 0.5)';
      ctx.lineWidth = 4;
      ctx.strokeRect(x + 1.5, y0 + 1.5, w - 3, rowH - 3);
      ctx.fillStyle = 'rgba(240, 215, 170, 0.10)';
      ctx.fillRect(x + 5, y0 + 5, w - 10, 7);
      // chipped marks
      for (let k = 0; k < 3; k++) {
        ctx.fillStyle = 'rgba(40, 27, 15, 0.22)';
        ctx.beginPath();
        ctx.ellipse(x + rand() * w, y0 + rand() * rowH, 5 + rand() * 12, 3 + rand() * 5, rand() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      x += w;
    }
  }
  addNoise(ctx, size, 1600, rand, 0.05, 0.16, true);
  addNoise(ctx, size, 500, rand, 0.03, 0.08, false);
  return finishTexture(canvas, true, 8);
}

// ---------------------------------------------------------------------------
// Floors
// ---------------------------------------------------------------------------

export function createDirtTexture(): THREE.CanvasTexture {
  const size = 512;
  const { canvas, ctx } = makeCanvas(size);
  const rand = mulberry32(9001);
  ctx.fillStyle = '#bb9868';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 26; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 50 + rand() * 120;
    wrappedBlob(ctx, size, x, y, r, (cx, cy) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      const light = rand() > 0.45;
      g.addColorStop(0, light ? 'rgba(231, 204, 158, 0.34)' : 'rgba(116, 84, 51, 0.26)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    });
  }

  // Dry sand ripples
  ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 50 + rand() * 130;
    const amp = 6 + rand() * 12;
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(233, 208, 164, 0.30)' : 'rgba(122, 90, 56, 0.22)';
    ctx.lineWidth = 2 + rand() * 5;
    wrappedBlob(ctx, size, x, y, len, (cx, cy) => {
      ctx.beginPath();
      ctx.moveTo(cx - len / 2, cy);
      ctx.quadraticCurveTo(cx, cy - amp, cx + len / 2, cy + rand() * 4 - 2);
      ctx.stroke();
    });
  }

  // Pebbles
  for (let i = 0; i < 240; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rx = 1.5 + rand() * 4.5;
    const ry = rx * (0.55 + rand() * 0.35);
    const rot = rand() * Math.PI;
    wrappedBlob(ctx, size, x, y, rx * 2, (cx, cy) => {
      ctx.fillStyle = 'rgba(78, 57, 36, 0.35)';
      ctx.beginPath();
      ctx.ellipse(cx + 1.2, cy + 1.4, rx, ry, rot, 0, Math.PI * 2);
      ctx.fill();
      const shades = ['#d7bc92', '#a98c68', '#c8ab80', '#8f7658', '#e0c8a1'];
      ctx.fillStyle = shades[Math.floor(rand() * shades.length)];
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 246, 224, 0.35)';
      ctx.beginPath();
      ctx.ellipse(cx - rx * 0.25, cy - ry * 0.3, rx * 0.35, ry * 0.3, rot, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  addNoise(ctx, size, 3000, rand, 0.03, 0.12, true);
  addNoise(ctx, size, 1500, rand, 0.03, 0.1, false);
  return finishTexture(canvas, true, 8);
}

export function createCobbleTexture(): THREE.CanvasTexture {
  const size = 512;
  const { canvas, ctx } = makeCanvas(size);
  const rand = mulberry32(2718);
  // sandy mortar base
  ctx.fillStyle = '#a38964';
  ctx.fillRect(0, 0, size, size);
  addNoise(ctx, size, 800, rand, 0.04, 0.1, true);

  const rowH = 46;
  const rows = Math.ceil(size / rowH);
  for (let row = 0; row < rows; row++) {
    const y = row * rowH + 3;
    let x = row % 2 === 0 ? -20 : -46;
    while (x < size) {
      const w = 52 + rand() * 30;
      const h = rowH - 8 + rand() * 4;
      const colors = ['#c2a987', '#b69c79', '#cdb593', '#aa9071', '#bfa584'];
      const col = colors[Math.floor(rand() * colors.length)];
      const drawStone = (ox: number, oy: number) => {
        const rx = 10;
        ctx.fillStyle = 'rgba(60, 43, 27, 0.35)';
        roundRect(ctx, ox + 2, oy + 3, w - 2, h, rx);
        ctx.fill();
        ctx.fillStyle = col;
        roundRect(ctx, ox, oy, w - 4, h - 2, rx);
        ctx.fill();
        ctx.strokeStyle = 'rgba(67, 48, 29, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        // top-left sheen
        ctx.fillStyle = 'rgba(255, 243, 216, 0.20)';
        roundRect(ctx, ox + 5, oy + 4, w - 18, h * 0.32, rx * 0.7);
        ctx.fill();
        // speckle
        for (let k = 0; k < 4; k++) {
          ctx.fillStyle = 'rgba(70, 50, 30, 0.16)';
          ctx.beginPath();
          ctx.arc(ox + 8 + rand() * (w - 18), oy + 8 + rand() * (h - 14), 1 + rand() * 2, 0, Math.PI * 2);
          ctx.fill();
        }
      };
      // wrap drawing at tile edges
      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          const px = x + ox * size;
          const py = y + oy * size;
          if (px > size + 10 || px + w < -10 || py > size + 10 || py + h < -10) continue;
          drawStone(px, py);
        }
      }
      x += w;
    }
  }

  // dust / sand blown over stones
  for (let i = 0; i < 18; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 30 + rand() * 90;
    wrappedBlob(ctx, size, x, y, r, (cx, cy) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, 'rgba(196, 165, 118, 0.32)');
      g.addColorStop(1, 'rgba(196, 165, 118, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    });
  }
  addNoise(ctx, size, 1800, rand, 0.03, 0.11, true);
  addNoise(ctx, size, 900, rand, 0.02, 0.08, false);
  return finishTexture(canvas, true, 8);
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function createSiteTexture(): THREE.CanvasTexture {
  const size = 512;
  const { canvas, ctx } = makeCanvas(size);
  const rand = mulberry32(555);
  ctx.fillStyle = '#a98c61';
  ctx.fillRect(0, 0, size, size);

  const tile = 128;
  for (let ty = 0; ty < 4; ty++) {
    for (let tx = 0; tx < 4; tx++) {
      const x = tx * tile;
      const y = ty * tile;
      const shades = ['#ceb386', '#c7ab7d', '#d3b98e', '#c2a678'];
      ctx.fillStyle = shades[Math.floor(rand() * shades.length)];
      ctx.fillRect(x + 3, y + 3, tile - 6, tile - 6);
      // worn corners
      ctx.fillStyle = 'rgba(110, 82, 49, 0.18)';
      ctx.beginPath();
      ctx.ellipse(x + rand() * tile, y + rand() * tile, 18 + rand() * 26, 10 + rand() * 16, rand() * 3, 0, Math.PI * 2);
      ctx.fill();
      // cracks
      if (rand() > 0.5) {
        ctx.strokeStyle = 'rgba(78, 56, 32, 0.35)';
        ctx.lineWidth = 1.4;
        let px = x + 12 + rand() * (tile - 24);
        let py = y + 8;
        ctx.beginPath();
        ctx.moveTo(px, py);
        for (let s = 0; s < 5; s++) {
          px += (rand() - 0.5) * 34;
          py += 10 + rand() * 16;
          ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      // highlight edge
      ctx.fillStyle = 'rgba(255, 239, 205, 0.2)';
      ctx.fillRect(x + 6, y + 6, tile - 12, 4);
    }
  }
  // grout lines (tile borders)
  ctx.strokeStyle = 'rgba(92, 68, 40, 0.5)';
  ctx.lineWidth = 4;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * tile, 0);
    ctx.lineTo(i * tile, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * tile);
    ctx.lineTo(size, i * tile);
    ctx.stroke();
  }

  // blown sand drifts
  for (let i = 0; i < 24; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 40 + rand() * 100;
    wrappedBlob(ctx, size, x, y, r, (cx, cy) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, rand() > 0.5 ? 'rgba(236, 212, 168, 0.32)' : 'rgba(160, 127, 86, 0.20)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    });
  }
  addNoise(ctx, size, 2600, rand, 0.03, 0.1, true);
  addNoise(ctx, size, 1000, rand, 0.03, 0.09, false);
  return finishTexture(canvas, true, 8);
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export function createWoodTexture(): THREE.CanvasTexture {
  const size = 256;
  const { canvas, ctx } = makeCanvas(size);
  const rand = mulberry32(808);
  ctx.fillStyle = '#94643a';
  ctx.fillRect(0, 0, size, size);
  const planks = 5;
  const pw = size / planks;
  for (let i = 0; i < planks; i++) {
    const x = i * pw;
    const shades = ['#9b6b3f', '#8e5f36', '#a37347', '#875831'];
    ctx.fillStyle = shades[i % shades.length];
    ctx.fillRect(x + 1, 0, pw - 2, size);
    // grain
    for (let g = 0; g < 16; g++) {
      ctx.strokeStyle = rand() > 0.5 ? 'rgba(65, 38, 17, 0.22)' : 'rgba(226, 181, 123, 0.16)';
      ctx.lineWidth = 1 + rand() * 1.5;
      const gx = x + 4 + rand() * (pw - 8);
      ctx.beginPath();
      ctx.moveTo(gx, -5);
      ctx.bezierCurveTo(gx + (rand() - 0.5) * 8, 80, gx + (rand() - 0.5) * 8, 170, gx + (rand() - 0.5) * 5, size + 5);
      ctx.stroke();
    }
    if (rand() > 0.45) {
      const kx = x + pw * (0.3 + rand() * 0.4);
      const ky = 40 + rand() * 170;
      ctx.strokeStyle = 'rgba(56, 32, 14, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(kx, ky, 4 + rand() * 3, 7 + rand() * 4, 0.1, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(40, 23, 10, 0.55)';
    ctx.fillRect(x - 1.5, 0, 3, size);
  }
  addNoise(ctx, size, 500, rand, 0.04, 0.12, true);
  return finishTexture(canvas, true, 4);
}

export function createCrateTexture(): THREE.CanvasTexture {
  const size = 256;
  const { canvas, ctx } = makeCanvas(size);
  const rand = mulberry32(3131);
  ctx.fillStyle = '#aa7a48';
  ctx.fillRect(0, 0, size, size);
  const planks = 5;
  const ph = size / planks;
  for (let i = 0; i < planks; i++) {
    const y = i * ph;
    const shades = ['#b58552', '#a57543', '#bc8c57', '#9d6f40'];
    ctx.fillStyle = shades[i % shades.length];
    ctx.fillRect(0, y + 1, size, ph - 2);
    for (let g = 0; g < 8; g++) {
      ctx.strokeStyle = rand() > 0.5 ? 'rgba(72, 43, 20, 0.20)' : 'rgba(240, 200, 144, 0.16)';
      ctx.lineWidth = 1.5;
      const gy = y + 5 + rand() * (ph - 10);
      ctx.beginPath();
      ctx.moveTo(-5, gy);
      ctx.bezierCurveTo(80, gy + (rand() - 0.5) * 8, 160, gy + (rand() - 0.5) * 8, size + 5, gy + (rand() - 0.5) * 5);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(45, 26, 11, 0.55)';
    ctx.fillRect(0, y - 1.5, size, 3);
  }
  // frame border
  const frame = 22;
  ctx.strokeStyle = '#7d552f';
  ctx.lineWidth = frame;
  ctx.strokeRect(frame / 2, frame / 2, size - frame, size - frame);
  ctx.strokeStyle = 'rgba(40, 23, 10, 0.6)';
  ctx.lineWidth = 3;
  ctx.strokeRect(frame, frame, size - frame * 2, size - frame * 2);
  ctx.strokeStyle = 'rgba(250, 210, 150, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(5, 5, size - 10, size - 10);
  // diagonal brace
  ctx.save();
  ctx.strokeStyle = '#875c34';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(frame + 6, frame + 6);
  ctx.lineTo(size - frame + 6, size - frame + 6);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(40, 23, 10, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(frame + 14, frame + 4);
  ctx.lineTo(size - frame + 4, size - frame + 14);
  ctx.stroke();
  ctx.restore();
  // metal corners
  ctx.fillStyle = 'rgba(55, 55, 58, 0.85)';
  const cs = 20;
  for (const [cx, cy] of [[frame / 2, frame / 2], [size - frame / 2, frame / 2], [frame / 2, size - frame / 2], [size - frame / 2, size - frame / 2]]) {
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // stencil mark
  ctx.save();
  ctx.translate(size / 2, size / 2);
  ctx.rotate(-0.06);
  ctx.fillStyle = 'rgba(54, 34, 17, 0.5)';
  ctx.font = 'bold 30px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('D2 · 05', 0, 0);
  ctx.restore();
  addNoise(ctx, size, 400, rand, 0.04, 0.14, true);
  return finishTexture(canvas, true, 4);
}

export function createContainerTexture(colorA: string, colorB: string, rust = 'rgba(120, 62, 30, 0.55)'): THREE.CanvasTexture {
  const size = 512;
  const { canvas, ctx } = makeCanvas(size);
  const rand = mulberry32(771);
  const g = ctx.createLinearGradient(0, 0, size, 0);
  g.addColorStop(0, colorB);
  g.addColorStop(0.5, colorA);
  g.addColorStop(1, colorB);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  // corrugated ribs
  const rib = 24;
  for (let x = 0; x < size; x += rib) {
    const lg = ctx.createLinearGradient(x, 0, x + rib, 0);
    lg.addColorStop(0, 'rgba(0, 0, 0, 0.24)');
    lg.addColorStop(0.3, 'rgba(255, 255, 255, 0.16)');
    lg.addColorStop(0.55, 'rgba(255, 255, 255, 0.04)');
    lg.addColorStop(1, 'rgba(0, 0, 0, 0.26)');
    ctx.fillStyle = lg;
    ctx.fillRect(x, 26, rib, size - 52);
  }
  // frame
  ctx.strokeStyle = 'rgba(14, 22, 30, 0.65)';
  ctx.lineWidth = 16;
  ctx.strokeRect(8, 8, size - 16, size - 16);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, size - 40, size - 40);
  // rust patches
  for (let i = 0; i < 24; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * 46;
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, rust);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 30; i++) {
    ctx.fillStyle = 'rgba(40, 28, 18, 0.22)';
    ctx.fillRect(rand() * size, rand() * size, 1 + rand() * 3, 10 + rand() * 60);
  }
  addNoise(ctx, size, 1000, rand, 0.03, 0.12, true);
  return finishTexture(canvas, true, 4);
}

// ---------------------------------------------------------------------------
// Decals, signs, sprites
// ---------------------------------------------------------------------------

export function createBombsiteDecal(site: 'A' | 'B'): THREE.CanvasTexture {
  const size = 512;
  const { canvas, ctx } = makeCanvas(size);
  ctx.clearRect(0, 0, size, size);
  const red = 'rgba(172, 48, 28, 0.82)';
  const dark = 'rgba(74, 24, 14, 0.55)';

  // dashed rectangular border
  ctx.strokeStyle = red;
  ctx.lineWidth = 10;
  ctx.setLineDash([34, 22]);
  ctx.strokeRect(28, 28, size - 56, size - 56);
  ctx.setLineDash([]);
  // corner braces
  ctx.lineWidth = 16;
  const c = 44;
  for (const [x, y, sx, sy] of [
    [20, 20, 1, 1],
    [size - 20, 20, -1, 1],
    [20, size - 20, 1, -1],
    [size - 20, size - 20, -1, -1],
  ]) {
    ctx.beginPath();
    ctx.moveTo(x + sx * c, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * c);
    ctx.stroke();
  }

  // big stencil letter with shadow
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 300px "Arial Black", Impact, "Segoe UI", sans-serif';
  ctx.fillStyle = dark;
  ctx.fillText(site, size / 2 + 7, size / 2 - 10 + 8);
  ctx.fillStyle = red;
  ctx.fillText(site, size / 2, size / 2 - 10);
  // stencil cuts
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillRect(size / 2 - 18, size / 2 - 150, 9, 300);
  ctx.fillRect(size / 2 + 8, size / 2 - 150, 9, 300);
  ctx.globalCompositeOperation = 'source-over';
  ctx.font = 'bold 36px Arial, sans-serif';
  ctx.fillStyle = 'rgba(132, 38, 22, 0.78)';
  ctx.fillText(`BOMBSITE ${site}`, size / 2, size - 58);
  ctx.font = '600 22px Arial, sans-serif';
  ctx.fillStyle = 'rgba(132, 38, 22, 0.6)';
  ctx.fillText('PLANT ZONE · 安放区域', size / 2, 62);
  return finishTexture(canvas, false, 8);
}

export function createSignTexture(text: string, accent = '#e2c28b'): THREE.CanvasTexture {
  const w = 512;
  const h = 128;
  const { canvas, ctx } = makeCanvas(w, h);
  ctx.fillStyle = '#2f261d';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#6d5234';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, w - 10, h - 10);
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 3;
  ctx.strokeRect(15, 15, w - 30, h - 30);
  // weathering
  const rand = mulberry32(text.length * 97 + 3);
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = 'rgba(200, 170, 120, 0.08)';
    ctx.fillRect(rand() * w, rand() * h, 4 + rand() * 30, 1 + rand() * 2);
  }
  ctx.fillStyle = accent;
  ctx.font = '900 66px "Arial Black", Impact, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2 + 4);
  return finishTexture(canvas, false, 8);
}

export function createGlowTexture(inner: string, outer: string, size = 128): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.35, outer);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return finishTexture(canvas, false, 1);
}

export function createMuzzleFlashTexture(): THREE.CanvasTexture {
  const size = 128;
  const { canvas, ctx } = makeCanvas(size);
  ctx.clearRect(0, 0, size, size);
  ctx.translate(size / 2, size / 2);
  const rand = mulberry32(404);
  // hotspot
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 0.46);
  g.addColorStop(0, 'rgba(255,255,236,1)');
  g.addColorStop(0.2, 'rgba(255,220,120,0.95)');
  g.addColorStop(0.5, 'rgba(255,140,40,0.55)');
  g.addColorStop(1, 'rgba(255,90,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.46, 0, Math.PI * 2);
  ctx.fill();
  // spiky rays
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2 + rand() * 0.35;
    const len = size * (0.24 + rand() * 0.26);
    const w = 0.06 + rand() * 0.07;
    ctx.save();
    ctx.rotate(a);
    const lg = ctx.createLinearGradient(0, 0, len, 0);
    lg.addColorStop(0, 'rgba(255, 240, 190, 0.95)');
    lg.addColorStop(0.5, 'rgba(255, 170, 60, 0.65)');
    lg.addColorStop(1, 'rgba(255, 90, 0, 0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(0, -size * w);
    ctx.lineTo(len, 0);
    ctx.lineTo(0, size * w);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  return finishTexture(canvas, false, 1);
}

export function createBulletHoleTexture(): THREE.CanvasTexture {
  const size = 64;
  const { canvas, ctx } = makeCanvas(size);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
  g.addColorStop(0, 'rgba(10, 8, 6, 0.95)');
  g.addColorStop(0.35, 'rgba(25, 18, 12, 0.75)');
  g.addColorStop(0.7, 'rgba(90, 70, 45, 0.32)');
  g.addColorStop(1, 'rgba(90, 70, 45, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return finishTexture(canvas, false, 1);
}
