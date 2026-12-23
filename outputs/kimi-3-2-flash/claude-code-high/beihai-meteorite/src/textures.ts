import * as THREE from "three";
import { hash1 } from "./util";

export interface TexHandle {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  texture: THREE.CanvasTexture;
}

export function makeTex(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  pixelated = true,
): TexHandle {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  draw(ctx, w, h);
  const texture = new THREE.CanvasTexture(canvas);
  if (pixelated) {
    texture.magFilter = THREE.NearestFilter;
    texture.minFilter = THREE.NearestFilter;
    texture.generateMipmaps = false;
  } else {
    texture.magFilter = THREE.LinearFilter;
    texture.minFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
  }
  texture.colorSpace = THREE.SRGBColorSpace;
  return { canvas, ctx, texture };
}

const CJK_FONT = '"Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK", sans-serif';
const SERIF_CJK = '"Noto Serif CJK SC", "Songti SC", "SimSun", "Noto Serif CJK", serif';

export function grainRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, base: [number, number, number], amt: number, seed = 1): void {
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const k = 1 + (hash1(i * 73 + j * 191 + seed * 997) - 0.5) * 2 * amt;
      const r = Math.max(0, Math.min(255, Math.round(base[0] * k)));
      const g = Math.max(0, Math.round(base[1] * k));
      const b = Math.max(0, Math.round(base[2] * k));
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x + i, y + j, 1, 1);
    }
  }
}

export function woodTexture(): THREE.CanvasTexture {
  return makeTex(128, 128, (ctx) => {
    grainRect(ctx, 0, 0, 128, 128, [88, 58, 36], 0.16, 3);
    for (let p = 0; p < 8; p++) {
      const y = p * 16;
      ctx.fillStyle = "rgba(35,20,10,0.65)";
      ctx.fillRect(0, y, 128, 1);
      for (let g = 0; g < 5; g++) {
        ctx.fillStyle = `rgba(48,28,14,${0.12 + (g % 2) * 0.1})`;
        const gy = y + 2 + ((g * 3 + p) % 13);
        ctx.fillRect(0, gy, 128, 1);
      }
      ctx.fillStyle = "rgba(140,95,55,0.25)";
      ctx.fillRect(0, y + 1, 128, 1);
    }
  }).texture;
}

export function brickTexture(): THREE.CanvasTexture {
  return makeTex(128, 128, (ctx) => {
    ctx.fillStyle = "#6f7376";
    ctx.fillRect(0, 0, 128, 128);
    const bh = 16;
    const bw = 32;
    for (let row = 0; row < 8; row++) {
      const off = row % 2 === 0 ? 0 : 16;
      for (let col = -1; col < 5; col++) {
        const x = col * bw + off;
        const y = row * bh;
        const shade = 96 + Math.floor(hash1(row * 31 + col * 7) * 32);
        ctx.fillStyle = `rgb(${shade - 4},${shade},${shade + 4})`;
        ctx.fillRect(x + 1, y + 1, bw - 2, bh - 2);
        for (let m = 0; m < 14; m++) {
          ctx.fillStyle = hash1(m * 13 + row * 7 + col * 5) > 0.5 ? "rgba(0,0,0,0.09)" : "rgba(255,255,255,0.07)";
          ctx.fillRect(x + 2 + ((m * 7) % (bw - 4)), y + 2 + ((m * 5) % (bh - 4)), 2, 1);
        }
      }
    }
  }).texture;
}

export function redDoorTexture(): THREE.CanvasTexture {
  return makeTex(128, 128, (ctx) => {
    grainRect(ctx, 0, 0, 128, 128, [112, 38, 30], 0.12, 9);
    for (let i = 1; i < 8; i++) {
      ctx.fillStyle = "rgba(45,12,10,0.55)";
      ctx.fillRect(i * 16, 0, 1, 128);
    }
    // Door stud bosses (men-ding)
    ctx.fillStyle = "#b89243";
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        ctx.fillRect(14 + c * 30, 16 + r * 28, 5, 5);
        ctx.fillStyle = "#d8b45d";
        ctx.fillRect(15 + c * 30, 17 + r * 28, 2, 2);
        ctx.fillStyle = "#b89243";
      }
    }
  }).texture;
}

export function concreteTexture(): THREE.CanvasTexture {
  return makeTex(128, 128, (ctx) => {
    grainRect(ctx, 0, 0, 128, 128, [86, 88, 91], 0.11, 17);
    ctx.fillStyle = "rgba(40,42,45,0.35)";
    for (const y of [0, 64]) ctx.fillRect(0, y, 128, 1);
    for (const x of [0, 64]) ctx.fillRect(x, 0, 1, 128);
    // Water stain streaks
    for (let i = 0; i < 7; i++) {
      const x = (i * 19 + 7) % 120;
      ctx.fillStyle = "rgba(50,52,46,0.14)";
      ctx.fillRect(x, 0, 3, 40 + (i * 13) % 80);
    }
  }).texture;
}

export function hullTexture(): THREE.CanvasTexture {
  return makeTex(128, 128, (ctx) => {
    grainRect(ctx, 0, 0, 128, 128, [184, 192, 201], 0.05, 23);
    ctx.fillStyle = "#8f9aa6";
    for (let y = 0; y < 128; y += 32) ctx.fillRect(0, y, 128, 1);
    for (let x = 0; x < 128; x += 64) ctx.fillRect(x, 0, 1, 128);
    ctx.fillStyle = "#6f7b87";
    for (let y = 4; y < 128; y += 32) {
      for (let x = 4; x < 128; x += 16) ctx.fillRect(x, y, 1, 1);
    }
  }).texture;
}

export function shopFloorTexture(): THREE.CanvasTexture {
  return makeTex(128, 128, (ctx) => {
    grainRect(ctx, 0, 0, 128, 128, [62, 76, 74], 0.06, 29);
    ctx.fillStyle = "rgba(25,35,34,0.35)";
    for (let i = 0; i < 128; i += 32) {
      ctx.fillRect(i, 0, 1, 128);
      ctx.fillRect(0, i, 128, 1);
    }
  }).texture;
}

/** Etched iron meteorite Widmanstätten cross-hatch lamellae. */
export function widmanstattenTexture(): THREE.CanvasTexture {
  return makeTex(128, 128, (ctx) => {
    grainRect(ctx, 0, 0, 128, 128, [138, 143, 148], 0.07, 41);
    const drawBands = (angleDeg: number, spacing: number, width: number, color: string) => {
      ctx.save();
      ctx.translate(64, 64);
      ctx.rotate((angleDeg * Math.PI) / 180);
      ctx.fillStyle = color;
      for (let y = -140; y < 140; y += spacing) {
        const wob = Math.round(width + hash1(y * 13) * 2);
        ctx.fillRect(-140, y, 280, wob);
        ctx.fillStyle = "rgba(245,243,235,0.65)";
        ctx.fillRect(-140, y + 1, 280, 1);
        ctx.fillStyle = color;
      }
      ctx.restore();
    };
    drawBands(58, 13, 3, "#3e444c");
    drawBands(118, 17, 2, "#525860");
    drawBands(-15, 29, 1, "#2f353c");
  }).texture;
}

/** Martian meteorite close-up micro craters as seen under a microscope. */
export function craterTexture(): THREE.CanvasTexture {
  return makeTex(256, 256, (ctx) => {
    grainRect(ctx, 0, 0, 256, 256, [128, 86, 62], 0.22, 53);
    // Rust & dark mineral mottling patches
    for (let i = 0; i < 140; i++) {
      const x = Math.floor(hash1(i * 17) * 250);
      const y = Math.floor(hash1(i * 29 + 3) * 250);
      ctx.fillStyle = i % 3 === 0 ? "rgba(70,46,36,0.35)" : i % 3 === 1 ? "rgba(176,124,82,0.28)" : "rgba(92,60,45,0.25)";
      ctx.fillRect(x, y, 4 + (i % 7), 3 + (i % 5));
    }
    // Round micro-craters with sunlit rims and shadowed inner walls
    const craters = 95;
    for (let i = 0; i < craters; i++) {
      const x = 14 + Math.floor(hash1(i * 41 + 9) * 228);
      const y = 14 + Math.floor(hash1(i * 61 + 21) * 228);
      const r = 3 + Math.floor(hash1(i * 11 + 5) * 10);
      ctx.fillStyle = "#3b241b";
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#2a1812";
      ctx.beginPath(); ctx.arc(x + r * 0.2, y + r * 0.2, r * 0.62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#c99768";
      ctx.beginPath(); ctx.arc(x - r * 0.18, y - r * 0.22, r * 0.96, Math.PI * 1.05, Math.PI * 1.85); ctx.arc(x - r * 0.15, y - r * 0.15, r * 0.76, Math.PI * 1.85, Math.PI * 1.05, true); ctx.fill();
      ctx.fillStyle = "#9b6847";
      ctx.beginPath(); ctx.arc(x + r * 0.1, y + r * 0.12, r * 0.35, 0, Math.PI * 2); ctx.fill();
    }
  }).texture;
}

export function calligraphyTexture(): THREE.CanvasTexture {
  return makeTex(128, 320, (ctx) => {
    grainRect(ctx, 0, 0, 128, 320, [219, 207, 177], 0.04, 61);
    ctx.strokeStyle = "#3a3228";
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 112, 304);
    ctx.fillStyle = "#23201d";
    ctx.font = `bold 56px ${SERIF_CJK}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const chars = ["天", "外", "飞", "石"];
    chars.forEach((ch, i) => ctx.fillText(ch, 64, 52 + i * 62));
    // Red seal stamp
    ctx.fillStyle = "#a82e24";
    ctx.fillRect(48, 272, 32, 30);
    ctx.fillStyle = "#e8dcc4";
    ctx.fillRect(53, 277, 8, 8);
    ctx.fillRect(67, 277, 8, 8);
    ctx.fillRect(53, 290, 8, 7);
    ctx.fillRect(67, 290, 8, 7);
  }, false).texture;
}

export function posterTexture(): THREE.CanvasTexture {
  return makeTex(192, 256, (ctx) => {
    ctx.fillStyle = "#122a47";
    ctx.fillRect(0, 0, 192, 256);
    // Sun rays
    ctx.fillStyle = "#1d4d78";
    for (let i = 0; i < 12; i++) {
      ctx.save();
      ctx.translate(96, 120);
      ctx.rotate((i * Math.PI) / 6);
      ctx.fillRect(-6, -110, 12, 90);
      ctx.restore();
    }
    // Pixel planet horizon
    ctx.fillStyle = "#2c7fc4";
    ctx.beginPath(); ctx.arc(96, 300, 160, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#53b2e8";
    ctx.fillRect(0, 170, 192, 4);
    // Space elevator line
    ctx.fillStyle = "#e8edf2";
    ctx.fillRect(92, 24, 6, 158);
    // Wheel station block
    ctx.fillStyle = "#d8e0e8";
    ctx.fillRect(58, 62, 74, 14);
    ctx.fillStyle = "#e8edf2";
    ctx.fillRect(72, 54, 46, 30);
    ctx.fillStyle = "#f2b84b";
    ctx.fillRect(84, 60, 22, 18);
    ctx.fillStyle = "#f5efe0";
    ctx.font = `bold 26px ${CJK_FONT}`;
    ctx.textAlign = "center";
    ctx.fillText("太空电梯", 96, 32);
    ctx.font = `bold 18px ${CJK_FONT}`;
    ctx.fillStyle = "#ffd36b";
    ctx.fillText("走向星海 · 增援未来", 96, 226);
  }, false).texture;
}

export function labelTexture(
  lines: string[],
  opts: { bg?: string; fg?: string; border?: string; w?: number; h?: number; fontPx?: number } = {},
): THREE.CanvasTexture {
  const w = opts.w ?? 256;
  const h = opts.h ?? 128;
  const fontPx = opts.fontPx ?? 26;
  return makeTex(w, h, (ctx) => {
    ctx.fillStyle = opts.bg ?? "#e6e1d3";
    ctx.fillRect(0, 0, w, h);
    if (opts.border !== "none") {
      ctx.strokeStyle = opts.border ?? "#3b3f44";
      ctx.lineWidth = 5;
      ctx.strokeRect(4, 4, w - 8, h - 8);
    }
    ctx.fillStyle = opts.fg ?? "#202428";
    ctx.font = `bold ${fontPx}px ${CJK_FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const step = (h - 24) / lines.length;
    lines.forEach((line, i) => ctx.fillText(line, w / 2, 16 + step * (i + 0.5)));
  }, false).texture;
}

/** Pixel-art radial glow sprite texture (square texels, blocky feel). */
export function glowTexture(colorInner = "#ffffff", colorOuter = "rgba(255,160,60,0)"): THREE.CanvasTexture {
  return makeTex(64, 64, (ctx) => {
    ctx.clearRect(0, 0, 64, 64);
    for (let y = 0; y < 64; y += 2) {
      for (let x = 0; x < 64; x += 2) {
        const dx = (x + 1 - 32) / 32;
        const dy = (y + 1 - 32) / 32;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d >= 1) continue;
        const a = Math.pow(1 - d, 2.6);
        ctx.globalAlpha = a;
        ctx.fillStyle = colorInner;
        ctx.fillRect(x, y, 2, 2);
      }
    }
    ctx.globalAlpha = 1;
    void colorOuter;
  }).texture;
}

/** Dazzling ring-of-sun around Earth's limb: blocky corona ring + cross rays. */
export function ringGlowTexture(): THREE.CanvasTexture {
  return makeTex(128, 128, (ctx) => {
    ctx.clearRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 2) {
      for (let x = 0; x < 128; x += 2) {
        const dx = (x + 1 - 64) / 64;
        const dy = (y + 1 - 64) / 64;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d >= 1) continue;
        const ring = Math.exp(-Math.pow((d - 0.72) / 0.022, 2));
        const halo = Math.exp(-Math.abs(d - 0.72) * 9) * 0.42;
        const rayAxis = Math.max(0, 1 - Math.min(Math.abs(dx), Math.abs(dy)) * 55);
        const rayDiag = Math.max(0, 1 - Math.abs(Math.abs(dx) - Math.abs(dy)) * 55);
        const rays = (rayAxis + rayDiag * 0.6) * Math.exp(-Math.max(0, d - 0.72) * 9) * (d > 0.7 ? 0.45 : 0);
        const a = Math.min(1, ring + halo + rays);
        if (a < 0.03) continue;
        ctx.globalAlpha = a;
        ctx.fillStyle = ring > 0.6 ? "#fff4d2" : "#ffcf7c";
        ctx.fillRect(x, y, 2, 2);
      }
    }
    ctx.globalAlpha = 1;
  }).texture;
}

export function makeOfficeScreen(): { texture: THREE.CanvasTexture; draw: (t: number) => void } {
  const handle = makeTex(512, 256, () => {}, false);
  let lastQ = -999;
  const draw = (t: number) => {
    const q = Math.floor(t * 2);
    if (q === lastQ) return;
    lastQ = q;
    const { ctx, canvas } = handle;
    ctx.fillStyle = "#0b1d2b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "rgba(80,180,220,0.14)";
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
    for (let y = 0; y < canvas.height; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }

    ctx.fillStyle = "#7fd8f5";
    ctx.font = `bold 22px ${CJK_FONT}`;
    ctx.textAlign = "left";
    ctx.fillText("太空防御规划 · 战略态势通报", 20, 32);
    ctx.fillStyle = "#ff5b52";
    ctx.fillRect(20, 44, 472, 3);

    // Left column stats
    ctx.fillStyle = "#d5eef8";
    ctx.font = `18px ${CJK_FONT}`;
    ctx.fillText("太空电梯：已建成投入运行", 22, 78);
    ctx.fillText("可控核聚变：技术突破", 22, 106);
    ctx.fillStyle = "#f4c96b";
    ctx.fillText("船坞建设：仅完成框架", 22, 134);
    ctx.fillText("预计技术准备周期：100 年", 22, 162);
    ctx.fillStyle = "#ff8b80";
    ctx.fillText("资源消耗预警：生活水平或倒退百年", 22, 198);

    // Right column schematic bars
    ctx.strokeStyle = "#59c6e8";
    ctx.lineWidth = 3;
    ctx.strokeRect(340, 70, 130, 118);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i < 1 ? "#59c6e8" : "rgba(89,198,232,0.25)";
      ctx.fillRect(348, 164 - i * 22, 114, 14);
    }
    ctx.fillStyle = "#7fd8f5";
    ctx.font = `bold 15px ${CJK_FONT}`;
    ctx.fillText("第一阶段完成度", 346, 210);
    ctx.fillStyle = "#ff5b52";
    ctx.fillRect(22, 222, 472, 24);
    ctx.fillStyle = "#ffffff";
    ctx.font = `bold 16px ${CJK_FONT}`;
    ctx.fillText("绝密 · 太空军政工干部增援未来计划 · 第一批特遣队", 30, 240);
    handle.texture.needsUpdate = true;
  };
  draw(10);
  return { texture: handle.texture, draw };
}

export function makeCncScreen(): { texture: THREE.CanvasTexture; draw: (t: number) => void } {
  const handle = makeTex(256, 192, () => {}, false);
  let lastQ = -999;
  const draw = (t: number) => {
    const q = Math.floor(t * 4);
    if (q === lastQ) return;
    lastQ = q;
    const { ctx, canvas } = handle;
    ctx.fillStyle = "#07140e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#39f28a";
    ctx.font = "bold 16px monospace";
    ctx.textAlign = "left";
    ctx.fillText("CNC-2010  航天精密车削", 10, 24);
    ctx.strokeStyle = "#2ab865";
    ctx.strokeRect(6, 32, 244, 120);
    const cutting = (t > 140.6 && t < 145.1) || (t > 146.4 && t < 149.6) || (t > 150.2 && t < 157.5);
    let count = 0;
    if (t >= 140.6) count = Math.min(36, Math.floor(((t - 138.6) / 19) * 36));
    ctx.font = "15px monospace";
    ctx.fillText(`主轴转速  ${cutting ? "1200" : t > 138.6 ? "400" : "0"} RPM`, 16, 56);
    ctx.fillText("刀具规格  石材专用 PCD", 16, 80);
    ctx.fillText("加工直径  Ø 7.62 mm", 16, 104);
    ctx.fillText(`已成圆柱  ${String(count).padStart(2, "0")} / 36`, 16, 128);
    ctx.fillStyle = "#f5c94c";
    ctx.fillText(cutting ? "状态：车削加工中..." : t > 158 ? "状态：停机 · 刀具已卸" : "状态：待机", 16, 146);
    ctx.fillStyle = "#2ab865";
    ctx.fillRect(10, 162, Math.min(236, (count / 36) * 236), 10);
    handle.texture.needsUpdate = true;
  };
  draw(138);
  return { texture: handle.texture, draw };
}
