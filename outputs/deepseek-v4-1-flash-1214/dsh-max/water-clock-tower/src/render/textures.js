/**
 * textures.js — every texture in the film is painted at runtime on a canvas.
 * No image files, no remote assets.
 */
import * as THREE from 'three';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function finish(tex, repeatX = 1, repeatY = 1, srgb = true) {
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Painted wood grain with long fibres and a few darker knots. */
export function makeWoodTexture({ base = '#6b3d22', dark = '#3c1f10', light = '#9a6336', seed = 7, w = 512, h = 512, vertical = true } = {}) {
  const c = canvas(w, h), g = c.getContext('2d');
  const r = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  // broad tonal bands
  for (let i = 0; i < 26; i++) {
    const x = r() * w, bw = 6 + r() * 34;
    g.globalAlpha = 0.06 + r() * 0.08;
    g.fillStyle = r() > 0.5 ? dark : light;
    if (vertical) g.fillRect(x, 0, bw, h); else g.fillRect(0, x, w, bw);
  }
  // fine fibres
  g.globalAlpha = 0.18;
  for (let i = 0; i < 180; i++) {
    const x = r() * (vertical ? w : h);
    g.strokeStyle = r() > 0.5 ? dark : light;
    g.lineWidth = 0.6 + r() * 1.6;
    g.beginPath();
    if (vertical) {
      g.moveTo(x, 0);
      for (let y = 0; y <= h; y += 24) g.lineTo(x + Math.sin(y * 0.02 + i) * 2.5, y);
    } else {
      g.moveTo(0, x);
      for (let xx = 0; xx <= w; xx += 24) g.lineTo(xx, x + Math.sin(xx * 0.02 + i) * 2.5);
    }
    g.stroke();
  }
  // knots
  g.globalAlpha = 0.22;
  for (let k = 0; k < 3; k++) {
    const kx = r() * w, ky = r() * h;
    for (let rr = 2; rr < 16; rr += 2.4) {
      g.strokeStyle = dark; g.lineWidth = 1.2;
      g.beginPath();
      g.ellipse(kx, ky, rr * (vertical ? 0.65 : 1.6), rr * (vertical ? 1.6 : 0.65), 0, 0, Math.PI * 2);
      g.stroke();
    }
  }
  g.globalAlpha = 1;
  return finish(new THREE.CanvasTexture(c));
}

/** Glazed barrel roof tiles: vertical ribs + overlapping courses. */
export function makeTileTexture({ w = 256, h = 256 } = {}) {
  const c = canvas(w, h), g = c.getContext('2d');
  const r = rng(31);
  g.fillStyle = '#20302f'; g.fillRect(0, 0, w, h);
  const cols = 8, colW = w / cols;
  for (let i = 0; i < cols; i++) {
    const x = i * colW;
    const grad = g.createLinearGradient(x, 0, x + colW, 0);
    grad.addColorStop(0, '#0d1c1d');
    grad.addColorStop(0.25, '#2a5452');
    grad.addColorStop(0.5, '#4b8279');
    grad.addColorStop(0.72, '#29514f');
    grad.addColorStop(1, '#0b191a');
    g.fillStyle = grad; g.fillRect(x, 0, colW, h);
  }
  // overlapping tile courses
  const rows = 6, rowH = h / rows;
  for (let j = 0; j <= rows; j++) {
    const y = j * rowH;
    g.fillStyle = 'rgba(4,10,12,0.55)'; g.fillRect(0, y - 2, w, 4);
    g.fillStyle = 'rgba(160,210,195,0.20)'; g.fillRect(0, y + 2, w, 2);
  }
  // speckle
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(${r() > 0.5 ? 190 : 10},${r() > 0.5 ? 225 : 35},${r() > 0.5 ? 210 : 40},${0.03 + r() * 0.05})`;
    g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
  }
  return finish(new THREE.CanvasTexture(c));
}

/** Stone blocks for terrace and plaza. */
export function makeStoneTexture({ w = 512, h = 512, tint = '#8b8d88' } = {}) {
  const c = canvas(w, h), g = c.getContext('2d');
  const r = rng(53);
  g.fillStyle = '#6e716d'; g.fillRect(0, 0, w, h);
  const rows = 6, rowH = h / rows;
  for (let j = 0; j < rows; j++) {
    const off = (j % 2) * 52;
    for (let x = -60; x < w + 60; x += 104) {
      const bx = x + off + (r() - 0.5) * 4;
      const v = 102 + Math.floor(r() * 34);
      g.fillStyle = `rgb(${v},${v + 2},${v - 2})`;
      g.fillRect(bx + 2, j * rowH + 2, 100, rowH - 4);
      g.fillStyle = 'rgba(255,255,255,0.05)';
      g.fillRect(bx + 2, j * rowH + 2, 100, 3);
    }
  }
  g.strokeStyle = 'rgba(24,27,26,0.55)'; g.lineWidth = 3;
  for (let j = 0; j <= rows; j++) { g.beginPath(); g.moveTo(0, j * rowH); g.lineTo(w, j * rowH); g.stroke(); }
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = `rgba(${r() > 0.5 ? 220 : 20},${r() > 0.5 ? 220 : 24},${r() > 0.5 ? 210 : 24},${0.02 + r() * 0.04})`;
    g.fillRect(r() * w, r() * h, 2, 2);
  }
  return finish(new THREE.CanvasTexture(c));
}

/** Warm paper window with dark timber lattice (used as emissive map too). */
export function makeLatticeTexture({ w = 256, h = 256 } = {}) {
  const c = canvas(w, h), g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#ffd99a'); bg.addColorStop(0.55, '#e9a95a'); bg.addColorStop(1, '#9a5728');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  // subtle calligraphy-like blotches on the paper
  const r = rng(11);
  for (let i = 0; i < 30; i++) {
    g.fillStyle = `rgba(255,240,200,${0.04 + r() * 0.06})`;
    g.beginPath(); g.ellipse(r() * w, r() * h, 10 + r() * 30, 6 + r() * 20, r() * 3, 0, 7); g.fill();
  }
  g.strokeStyle = '#2a150c'; g.lineCap = 'square';
  // border
  g.lineWidth = 24; g.strokeRect(12, 12, w - 24, h - 24);
  // lattice grid with diagonal accent
  g.lineWidth = 9;
  const n = 4;
  for (let i = 1; i < n; i++) { const p = 22 + (w - 44) * i / n; g.beginPath(); g.moveTo(p, 22); g.lineTo(p, h - 22); g.stroke(); }
  for (let j = 1; j < n; j++) { const p = 22 + (h - 44) * j / n; g.beginPath(); g.moveTo(22, p); g.lineTo(w - 22, p); g.stroke(); }
  g.lineWidth = 6;
  g.beginPath(); g.moveTo(22, 22); g.lineTo(w - 22, h - 22); g.moveTo(w - 22, 22); g.lineTo(22, h - 22); g.stroke();
  g.strokeStyle = 'rgba(255,205,130,0.35)'; g.lineWidth = 2;
  g.strokeRect(23, 23, w - 46, h - 46);
  return finish(new THREE.CanvasTexture(c));
}

/** Chinese-style star chart for the celestial globe (equirectangular). */
export function makeStarChartTexture({ w = 1024, h = 512 } = {}) {
  const c = canvas(w, h), g = c.getContext('2d');
  const r = rng(1092);
  const bg = g.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#0b2033'); bg.addColorStop(0.5, '#12364e'); bg.addColorStop(1, '#0b2033');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  // faint coordinate net (equator + hour circles + latitude circles)
  g.strokeStyle = 'rgba(190,160,95,0.22)'; g.lineWidth = 1;
  for (let i = 0; i <= 12; i++) { const x = i * w / 12; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let j = 1; j < 6; j++) { const y = j * h / 6; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = 'rgba(230,185,95,0.45)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
  // ecliptic
  g.strokeStyle = 'rgba(232,170,95,0.5)'; g.lineWidth = 2.2;
  g.beginPath();
  for (let x = 0; x <= w; x += 8) { const y = h / 2 + Math.sin((x / w) * Math.PI * 2) * h * 0.11; if (x === 0) g.moveTo(x, y); else g.lineTo(x, y); }
  g.stroke();
  // constellation clusters (Chinese asterism flavour)
  const stars = [];
  for (let k = 0; k < 34; k++) {
    const cx = r() * w, cy = 40 + r() * (h - 80), n = 4 + Math.floor(r() * 4);
    const pts = [];
    for (let i = 0; i < n; i++) {
      const px = cx + (r() - 0.5) * 90, py = cy + (r() - 0.5) * 60;
      pts.push([px, py]);
      stars.push([px, py, 1.1 + r() * 2.2]);
    }
    g.strokeStyle = 'rgba(255,210,128,0.62)'; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.stroke();
  }
  for (let i = 0; i < 420; i++) stars.push([r() * w, r() * h, r() * 1.8 + 0.4]);
  for (const [x, y, s] of stars) {
    const gr = g.createRadialGradient(x, y, 0, x, y, s * 3.6);
    gr.addColorStop(0, 'rgba(255,248,225,1)');
    gr.addColorStop(0.35, 'rgba(255,215,140,0.8)');
    gr.addColorStop(1, 'rgba(255,200,110,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, s * 3.6, 0, 7); g.fill();
  }
  // soft dark vignette near poles so UV seams blend
  const top = g.createLinearGradient(0, 0, 0, 50); top.addColorStop(0, 'rgba(6,18,30,0.9)'); top.addColorStop(1, 'rgba(6,18,30,0)');
  g.fillStyle = top; g.fillRect(0, 0, w, 50);
  const bot = g.createLinearGradient(0, h - 50, 0, h); bot.addColorStop(0, 'rgba(6,18,30,0)'); bot.addColorStop(1, 'rgba(6,18,30,0.9)');
  g.fillStyle = bot; g.fillRect(0, h - 50, w, 50);
  const tex = finish(new THREE.CanvasTexture(c), 1, 1);
  tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** Soft radial glow sprite used for stars, fireflies, lamp halos. */
export function makeGlowTexture(size = 128, inner = 'rgba(255,255,255,1)', mid = 'rgba(255,255,255,0.35)') {
  const c = canvas(size, size), g = c.getContext('2d');
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gr.addColorStop(0, inner);
  gr.addColorStop(0.18, inner);
  gr.addColorStop(0.42, mid);
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/** Painted plaque with Chinese characters (for a carved signboard). */
export function makePlaqueTexture(text = '水运仪象台', { w = 768, h = 192 } = {}) {
  const c = canvas(w, h), g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#1a1e28'); bg.addColorStop(1, '#0b0d14');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#b88a45'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20);
  g.strokeStyle = 'rgba(184,138,69,0.45)'; g.lineWidth = 2; g.strokeRect(22, 22, w - 44, h - 44);
  g.fillStyle = '#e7bd6a';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `700 ${Math.floor(h * 0.56)}px "Noto Serif CJK SC", "Songti SC", "STSong", "SimSun", serif`;
  g.shadowColor = 'rgba(255,180,80,0.45)'; g.shadowBlur = 14;
  g.fillText(text, w / 2, h / 2 + 4);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.needsUpdate = true;
  return tex;
}

/** A small round medallion with a Chinese numeral for the five puppet floors. */
export function makeNumeralTexture(text = '一', { size = 128 } = {}) {
  const c = canvas(size, size), g = c.getContext('2d');
  g.clearRect(0, 0, size, size);
  const bg = g.createRadialGradient(size * .4, size * .35, 2, size / 2, size / 2, size / 2);
  bg.addColorStop(0, '#52301c'); bg.addColorStop(0.75, '#27150c'); bg.addColorStop(1, '#120906');
  g.fillStyle = bg; g.beginPath(); g.arc(size / 2, size / 2, size * 0.46, 0, 7); g.fill();
  g.strokeStyle = '#d2a457'; g.lineWidth = size * 0.045; g.beginPath(); g.arc(size / 2, size / 2, size * 0.42, 0, 7); g.stroke();
  g.fillStyle = '#f0cc83'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `700 ${Math.floor(size * 0.48)}px "Noto Serif CJK SC", "Songti SC", "STSong", serif`;
  g.fillText(text, size / 2, size / 2 + size * 0.02);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;
  return tex;
}
