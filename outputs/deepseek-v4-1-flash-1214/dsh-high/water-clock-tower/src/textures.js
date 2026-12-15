import * as THREE from 'three';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function makeGlowTexture(size = 128) {
  const c = canvas(size, size);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.42, 'rgba(255,255,255,0.32)');
  g.addColorStop(0.72, 'rgba(255,255,255,0.07)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeSoftCloudTexture(size = 256) {
  const c = canvas(size, size);
  const ctx = c.getContext('2d');
  const r = rng(771);
  ctx.clearRect(0, 0, size, size);
  for (let i = 0; i < 46; i++) {
    const x = size * (0.15 + r() * 0.7);
    const y = size * (0.28 + r() * 0.44);
    const rad = size * (0.08 + r() * 0.2);
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, `rgba(210,235,245,${0.05 + r() * 0.06})`);
    g.addColorStop(1, 'rgba(210,235,245,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeRoofTexture() {
  const w = 512, h = 512;
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  const r = rng(1207);
  // deep jade glazed tile base
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#1c4d50');
  bg.addColorStop(0.5, '#21585a');
  bg.addColorStop(1, '#173f43');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  const rows = 16, cols = 16;
  const rh = h / rows, cw = w / cols;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = i * cw, y = j * rh;
      const shade = 0.72 + r() * 0.4;
      const g = ctx.createLinearGradient(x, y, x, y + rh);
      g.addColorStop(0, `rgba(${Math.round(58 * shade)},${Math.round(128 * shade)},${Math.round(126 * shade)},0.95)`);
      g.addColorStop(0.62, `rgba(${Math.round(26 * shade)},${Math.round(76 * shade)},${Math.round(80 * shade)},0.95)`);
      g.addColorStop(1, `rgba(${Math.round(10 * shade)},${Math.round(34 * shade)},${Math.round(40 * shade)},0.95)`);
      ctx.fillStyle = g;
      ctx.fillRect(x + 1, y + 1, cw - 2, rh - 2);
      // raised round tile ridge
      ctx.fillStyle = 'rgba(130,196,184,0.22)';
      ctx.fillRect(x + cw * 0.42, y + 2, cw * 0.12, rh - 4);
      ctx.fillStyle = 'rgba(4,18,22,0.55)';
      ctx.fillRect(x, y + rh - 3, cw, 3);
      ctx.fillRect(x, y, 1.5, rh);
      if (r() > 0.86) {
        ctx.fillStyle = 'rgba(224,186,104,0.35)';
        ctx.fillRect(x + cw * 0.2, y + rh * 0.25, cw * 0.16, rh * 0.42);
      }
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function makeWoodTexture(base = '#7a3a28', dark = '#3a1a13', seed = 7) {
  const w = 256, h = 256;
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  const r = rng(seed);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 120; i++) {
    const y = r() * h;
    ctx.strokeStyle = i % 3 === 0 ? dark : 'rgba(255,220,170,0.06)';
    ctx.globalAlpha = 0.08 + r() * 0.18;
    ctx.lineWidth = 0.6 + r() * 2.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 32) ctx.lineTo(x, y + Math.sin(x * 0.03 + i) * 3 + (r() - 0.5) * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function makeStoneTexture() {
  const w = 256, h = 256;
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  const r = rng(51);
  ctx.fillStyle = '#27343d';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 1100; i++) {
    const x = r() * w, y = r() * h, s = 1 + r() * 14;
    ctx.fillStyle = r() > 0.5 ? 'rgba(170,196,204,0.035)' : 'rgba(0,0,0,0.08)';
    ctx.beginPath();
    ctx.ellipse(x, y, s, s * (0.3 + r() * 0.8), r() * 6, 0, Math.PI * 2);
    ctx.fill();
  }
  // subtle block joints
  ctx.strokeStyle = 'rgba(5,12,16,0.55)';
  ctx.lineWidth = 3;
  for (let y = 0; y <= h; y += 64) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  for (let row = 0; row < 4; row++) {
    for (let x = (row % 2) * 64; x <= w; x += 128) {
      ctx.beginPath(); ctx.moveTo(x, row * 64); ctx.lineTo(x, row * 64 + 64); ctx.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function makeLatticeTexture(seed = 3) {
  const w = 256, h = 384;
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  const r = rng(seed);
  // warm paper glow behind
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.52, 10, w * 0.5, h * 0.52, h * 0.72);
  bg.addColorStop(0, '#ffd58f');
  bg.addColorStop(0.48, '#e89943');
  bg.addColorStop(0.85, '#8d4b1f');
  bg.addColorStop(1, '#3b2113');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  // soft interior shapes (lantern / silhouettes) for depth
  ctx.fillStyle = 'rgba(60,25,8,0.35)';
  ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.64, w * 0.34, h * 0.2, 0, 0, Math.PI * 2); ctx.fill();
  // wooden lattice: ice-crack / square pattern
  const wood = '#3a1c12';
  ctx.strokeStyle = wood;
  ctx.lineCap = 'square';
  // border
  ctx.lineWidth = 22; ctx.strokeRect(0, 0, w, h);
  ctx.strokeStyle = '#6e3a22'; ctx.lineWidth = 4; ctx.strokeRect(16, 16, w - 32, h - 32);
  ctx.strokeStyle = wood;
  // main grid
  ctx.lineWidth = 11;
  for (let i = 1; i < 4; i++) { const x = (w / 4) * i; ctx.beginPath(); ctx.moveTo(x, 20); ctx.lineTo(x, h - 20); ctx.stroke(); }
  for (let j = 1; j < 6; j++) { const y = (h / 6) * j; ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(w - 20, y); ctx.stroke(); }
  // inner stepped fretwork in each cell
  ctx.lineWidth = 6;
  const cw = (w - 40) / 4, chh = (h - 40) / 6;
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 6; j++) {
      const x = 20 + i * cw, y = 20 + j * chh;
      ctx.strokeStyle = '#4b2517';
      ctx.strokeRect(x + 10, y + 10, cw - 20, chh - 20);
      ctx.strokeStyle = 'rgba(110,60,34,0.85)';
      ctx.strokeRect(x + 20, y + 20, cw - 40, chh - 40);
      if (r() > 0.6) {
        ctx.beginPath(); ctx.moveTo(x + cw / 2, y + chh / 2 - 9); ctx.lineTo(x + cw / 2, y + chh / 2 + 9); ctx.stroke();
      }
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function makeStarMapTexture(variant = 'globe') {
  const w = 1024, h = 512;
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  const r = rng(variant === 'globe' ? 2024 : 913);
  // night sky
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#071427');
  bg.addColorStop(0.45, '#0b2237');
  bg.addColorStop(0.55, '#0b2033');
  bg.addColorStop(1, '#06101d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  // milky way band
  for (let k = 0; k < 7; k++) {
    const off = (r() - 0.5) * 90;
    const g = ctx.createLinearGradient(0, h * 0.38 + off, 0, h * 0.62 + off);
    g.addColorStop(0, 'rgba(70,140,170,0)');
    g.addColorStop(0.5, `rgba(${80 + k * 8},${150 + k * 5},${180},${0.045 + r() * 0.035})`);
    g.addColorStop(1, 'rgba(70,140,170,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  // coordinate grid
  ctx.strokeStyle = 'rgba(212,178,104,0.16)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i <= 24; i++) {
    const x = (i / 24) * w;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  // equator line
  ctx.strokeStyle = 'rgba(224,186,110,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
  // ecliptic wave
  ctx.strokeStyle = 'rgba(111,221,210,0.45)'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 8) {
    const y = h / 2 + Math.sin((x / w) * Math.PI * 2) * h * 0.14;
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  // stars
  const star = (x, y, rad, alpha = 1, color = '255,232,190') => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad * 4.5);
    g.addColorStop(0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(0.22, `rgba(${color},${alpha * 0.9})`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, rad * 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgba(255,250,235,${alpha})`;
    ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
  };
  for (let i = 0; i < 520; i++) {
    const x = r() * w, y = 10 + r() * (h - 20);
    const rad = 0.55 + r() * 1.6;
    const alpha = 0.35 + r() * 0.6;
    if (r() > 0.8) star(x, y, rad, alpha, '160,224,255');
    else if (r() > 0.9) star(x, y, rad, alpha, '255,190,130');
    else {
      ctx.fillStyle = `rgba(228,236,255,${alpha})`;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
    }
  }
  // Big Dipper constellation
  const dipper = [
    [235, 170], [272, 152], [308, 166], [344, 190], [372, 238], [420, 248], [444, 204],
  ];
  ctx.strokeStyle = 'rgba(236,196,116,0.8)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  dipper.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  dipper.forEach(([x, y]) => star(x, y, 3.6, 1, '255,210,120'));
  // second asterism
  const arcs = [
    [[640, 120], [676, 150], [715, 145], [750, 172], [790, 160]],
    [[640, 380], [686, 356], [720, 390], [768, 372], [800, 404]],
    [[860, 250], [890, 214], [928, 236], [948, 286], [916, 316]],
  ];
  ctx.strokeStyle = 'rgba(128,210,220,0.55)';
  ctx.lineWidth = 2;
  arcs.forEach((pts) => {
    ctx.beginPath(); pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))); ctx.stroke();
    pts.forEach(([x, y]) => star(x, y, 2.8, 0.9, '160,226,255'));
  });
  // Chinese star-mansion names along equator
  ctx.font = '600 23px "Noto Serif CJK SC", "Songti SC", "STSong", serif';
  ctx.fillStyle = 'rgba(234,204,142,0.75)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const names = ['角', '亢', '氐', '房', '心', '尾', '箕', '斗', '牛', '女', '虚', '危', '室', '壁', '奎', '娄', '胃', '昴', '毕', '觜', '参', '井', '鬼', '柳', '星', '张', '翼', '轸'];
  names.forEach((n, i) => {
    const x = ((i + 0.5) / names.length) * w;
    const y = h * 0.5 + (i % 2 === 0 ? -32 : 34);
    ctx.fillText(n, x, y);
  });
  if (variant === 'globe') {
    ctx.font = '700 26px "Noto Serif CJK SC", "Songti SC", serif';
    ctx.fillStyle = 'rgba(244,214,146,0.88)';
    ctx.fillText('北 斗', 340, 128);
    ctx.font = '500 18px "Noto Sans CJK SC", sans-serif';
    ctx.fillStyle = 'rgba(160,208,214,0.65)';
    ctx.fillText('浑 象 · 星 图', 918, 450);
  } else {
    ctx.font = '700 44px "Noto Serif CJK SC", "Songti SC", serif';
    ctx.fillStyle = 'rgba(244,214,146,0.9)';
    ctx.fillText('仰 观 天 象', 512, 78);
    ctx.font = '500 22px "Noto Sans CJK SC", sans-serif';
    ctx.fillText('三 垣 二 十 八 宿', 512, 452);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function makePlaqueTexture(text, opts = {}) {
  const w = opts.width || 512, h = opts.height || 256;
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  const bg = opts.bg || '#0b1929';
  const fg = opts.fg || '#f2d9a2';
  const border = opts.border || '#c79a4a';
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, bg);
  g.addColorStop(0.5, opts.bg2 || bg);
  g.addColorStop(1, '#050b13');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = border;
  ctx.lineWidth = Math.max(6, h * 0.045);
  ctx.strokeRect(h * 0.04, h * 0.04, w - h * 0.08, h - h * 0.08);
  ctx.strokeStyle = 'rgba(255,225,170,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(h * 0.08, h * 0.08, w - h * 0.16, h - h * 0.16);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lines = Array.isArray(text) ? text : String(text).split('\n');
  const fontFamily = opts.font || '"Noto Serif CJK SC", "Songti SC", "STSong", serif';
  const weight = opts.weight || 700;
  if (opts.vertical) {
    const chars = Array.from(lines.join(''));
    const fs = Math.min(w * 0.68, (h * 0.82) / chars.length);
    ctx.font = `${weight} ${fs}px ${fontFamily}`;
    chars.forEach((ch, i) => ctx.fillText(ch, w / 2, h * 0.09 + (i + 0.5) * (h * 0.82 / chars.length)));
  } else {
    const fs = opts.fontSize || Math.min((h * 0.62) / lines.length, w / (Math.max(...lines.map((l) => l.length)) * 1.12));
    ctx.font = `${weight} ${fs}px ${fontFamily}`;
    lines.forEach((line, i) => {
      const y = h * 0.5 + (i - (lines.length - 1) / 2) * fs * 1.22;
      ctx.fillText(line, w / 2, y + fs * 0.03);
    });
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function makeHudSealTexture(text = '苏颂') {
  const s = 128;
  const c = canvas(s, s);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b33a2a';
  ctx.fillRect(0, 0, s, s);
  ctx.strokeStyle = '#f4e7cf';
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, s - 16, s - 16);
  ctx.fillStyle = '#f7ead4';
  ctx.font = '700 50px "Noto Serif CJK SC", "Songti SC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const chars = Array.from(text);
  if (chars.length <= 2) {
    ctx.fillText(chars[0], s / 2, s * 0.31);
    if (chars[1]) ctx.fillText(chars[1], s / 2, s * 0.69);
  } else {
    ctx.font = '700 42px "Noto Serif CJK SC", "Songti SC", serif';
    ctx.fillText(chars[0], s * 0.68, s * 0.31);
    ctx.fillText(chars[1], s * 0.68, s * 0.70);
    ctx.fillText(chars[2], s * 0.32, s * 0.31);
    if (chars[3]) ctx.fillText(chars[3], s * 0.32, s * 0.70);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
