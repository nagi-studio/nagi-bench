// textures.js — all textures are generated procedurally on canvas at runtime.
import * as THREE from 'three';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}
function toTex(c, repeatX = 1, repeatY = 1) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
// tiny deterministic rng
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

export function woodTexture(base = '#8a5a33', dark = '#6e4423', planks = 6, seed = 7) {
  const [c, g] = canvas(256, 256);
  const R = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  const pw = 256 / planks;
  for (let i = 0; i < planks; i++) {
    g.fillStyle = `rgba(0,0,0,${0.05 + R() * 0.06})`;
    g.fillRect(i * pw, 0, 2, 256);
    // grain
    for (let k = 0; k < 26; k++) {
      g.strokeStyle = `rgba(40,20,5,${0.05 + R() * 0.09})`;
      g.lineWidth = 0.8 + R() * 1.2;
      g.beginPath();
      const x = i * pw + 3 + R() * (pw - 6);
      g.moveTo(x, 0);
      g.bezierCurveTo(x + (R() - 0.5) * 9, 85, x + (R() - 0.5) * 9, 170, x + (R() - 0.5) * 7, 256);
      g.stroke();
    }
    g.fillStyle = `rgba(255,230,180,${0.04 + R() * 0.05})`;
    g.fillRect(i * pw + 2, 0, 1.5, 256);
  }
  g.fillStyle = dark; g.globalAlpha = 0.12; g.fillRect(0, 0, 256, 256); g.globalAlpha = 1;
  return toTex(c);
}

export function paperLatticeTexture() {
  const [c, g] = canvas(256, 256);
  g.fillStyle = '#efe3c4'; g.fillRect(0, 0, 256, 256);
  const R = rng(31);
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(120,100,60,${R() * 0.05})`;
    g.fillRect(R() * 256, R() * 256, 2, 2);
  }
  g.strokeStyle = '#7c5a34'; g.lineWidth = 7;
  const step = 64;
  for (let i = 0; i <= 256; i += step) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
    g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
  }
  g.strokeStyle = '#8f6b3f'; g.lineWidth = 2.5;
  for (let i = 0; i <= 256; i += step / 2) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
    g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
  }
  return toTex(c);
}

export function roofTileTexture() {
  const [c, g] = canvas(256, 256);
  g.fillStyle = '#46586e'; g.fillRect(0, 0, 256, 256);
  const R = rng(77);
  for (let row = 0; row < 8; row++) {
    const y = row * 32;
    for (let i = 0; i < 8; i++) {
      const x = i * 32 + (row % 2) * 16;
      const grad = g.createLinearGradient(x - 16, y, x + 16, y);
      grad.addColorStop(0, '#3a4a5e'); grad.addColorStop(0.5, '#5b7089'); grad.addColorStop(1, '#33424f');
      g.fillStyle = grad;
      g.beginPath(); g.arc(x, y + 26, 15, Math.PI, 0); g.fill();
      g.fillRect(x - 15, y + 8, 30, 18);
    }
    g.fillStyle = `rgba(20,28,38,0.55)`; g.fillRect(0, y + 26, 256, 5);
    g.fillStyle = `rgba(200,220,240,${0.05 + R() * 0.04})`; g.fillRect(0, y, 256, 3);
  }
  return toTex(c, 4, 3);
}

export function starGlobeTexture() {
  const [c, g] = canvas(1024, 512);
  // deep indigo sky with faint milky band
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#101c3f'); grad.addColorStop(0.5, '#182552'); grad.addColorStop(1, '#0e1838');
  g.fillStyle = grad; g.fillRect(0, 0, 1024, 512);
  const R = rng(1234);
  g.save();
  g.translate(512, 256); g.rotate(-0.35);
  const band = g.createLinearGradient(0, -160, 0, 160);
  band.addColorStop(0, 'rgba(140,160,220,0)');
  band.addColorStop(0.5, 'rgba(150,170,230,0.16)');
  band.addColorStop(1, 'rgba(140,160,220,0)');
  g.fillStyle = band; g.fillRect(-700, -160, 1400, 320);
  g.restore();
  // stars
  const stars = [];
  for (let i = 0; i < 420; i++) {
    const x = R() * 1024, y = R() * 512, r = 0.5 + R() * 1.6;
    const warm = R() > 0.75;
    g.fillStyle = warm ? `rgba(255,226,170,${0.5 + R() * 0.5})` : `rgba(220,230,255,${0.45 + R() * 0.55})`;
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    if (r > 1.6) stars.push([x, y]);
  }
  // constellation lines
  g.strokeStyle = 'rgba(200,214,255,0.28)'; g.lineWidth = 1;
  for (let i = 0; i < stars.length - 1; i += 2) {
    const [x1, y1] = stars[i], [x2, y2] = stars[i + 1];
    if (Math.hypot(x2 - x1, y2 - y1) < 130) {
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    }
  }
  // equator & ecliptic circles (on the texture they become grids)
  g.strokeStyle = 'rgba(240,214,140,0.5)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(0, 256); g.lineTo(1024, 256); g.stroke();
  g.strokeStyle = 'rgba(240,214,140,0.22)'; g.lineWidth = 1.2;
  for (const y of [128, 384, 64, 448]) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
  for (let x = 0; x <= 1024; x += 85.3) {
    g.strokeStyle = 'rgba(160,180,230,0.14)';
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke();
  }
  return toTex(c);
}

export function stoneTexture() {
  const [c, g] = canvas(256, 256);
  g.fillStyle = '#9d988c'; g.fillRect(0, 0, 256, 256);
  const R = rng(555);
  for (let i = 0; i < 1600; i++) {
    g.fillStyle = `rgba(${60 + R() * 40},${58 + R() * 36},${52 + R() * 30},${R() * 0.12})`;
    g.fillRect(R() * 256, R() * 256, 2.5, 2.5);
  }
  g.strokeStyle = 'rgba(50,48,44,0.5)'; g.lineWidth = 3;
  for (let i = 0; i <= 256; i += 64) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
    g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
  }
  return toTex(c, 10, 10);
}

export function streamTexture() {
  // vertical streaks, scrolled at runtime to fake flowing water
  const [c, g] = canvas(64, 256);
  g.clearRect(0, 0, 64, 256);
  const R = rng(99);
  for (let i = 0; i < 26; i++) {
    const x = 6 + R() * 52, w = 1 + R() * 2.6, y = R() * 256, l = 30 + R() * 90;
    const grad = g.createLinearGradient(0, y, 0, y + l);
    grad.addColorStop(0, 'rgba(190,230,255,0)');
    grad.addColorStop(0.5, `rgba(190,230,255,${0.5 + R() * 0.4})`);
    grad.addColorStop(1, 'rgba(190,230,255,0)');
    g.fillStyle = grad;
    g.fillRect(x - w / 2, y, w, l);
  }
  const t = toTex(c, 1, 1);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function waterSurfaceTexture() {
  const [c, g] = canvas(128, 128);
  g.fillStyle = '#3f9fd8'; g.fillRect(0, 0, 128, 128);
  const R = rng(2024);
  for (let i = 0; i < 42; i++) {
    g.strokeStyle = `rgba(220,245,255,${0.10 + R() * 0.22})`;
    g.lineWidth = 1 + R() * 1.6;
    g.beginPath();
    const x = R() * 128, y = R() * 128, r = 4 + R() * 16;
    g.ellipse(x, y, r, r * 0.38, 0, 0, Math.PI * 2);
    g.stroke();
  }
  return toTex(c, 2, 2);
}

export function gradientSkyTexture() {
  const [c, g] = canvas(16, 512);
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#6fa8dc');
  grad.addColorStop(0.45, '#a8c8e4');
  grad.addColorStop(0.72, '#e8dcc0');
  grad.addColorStop(1.0, '#f2e2c4');
  g.fillStyle = grad; g.fillRect(0, 0, 16, 512);
  const t = toTex(c);
  t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

export function glyphTexture(text, bg = '#f2e4bc', fg = '#40260f') {
  const [c, g] = canvas(128, 128);
  g.fillStyle = bg; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = '#8a6a3a'; g.lineWidth = 6; g.strokeRect(5, 5, 118, 118);
  g.fillStyle = fg;
  g.font = '900 88px "Noto Serif CJK SC", "AR PL UMing CN", serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 64, 70);
  return toTex(c);
}

export function softDiscTexture() {
  const [c, g] = canvas(128, 128);
  const grad = g.createRadialGradient(64, 64, 6, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255,255,255,0.9)');
  grad.addColorStop(0.6, 'rgba(255,255,255,0.35)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
  return toTex(c);
}
