import * as THREE from 'three';
import { Rng } from '../core/math';
import type { MatId } from '../map/level';

/** 所有贴图都在运行时用 Canvas2D 画出来，浅色调，由顶点色染色。 */
type Paint = (g: CanvasRenderingContext2D, s: number, r: Rng) => void;

function canvas(size: number, paint: Paint, seed = 1): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  paint(g, size, new Rng(seed));
  return c;
}

/** 可平铺的软斑 */
function blotch(g: CanvasRenderingContext2D, s: number, r: Rng, n: number, rad: [number, number], color: string, alpha: number) {
  for (let i = 0; i < n; i++) {
    const x = r.next() * s;
    const y = r.next() * s;
    const q = r.range(rad[0], rad[1]) * s;
    for (const ox of [-s, 0, s])
      for (const oy of [-s, 0, s]) {
        if (x + ox + q < 0 || x + ox - q > s || y + oy + q < 0 || y + oy - q > s) continue;
        const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, q);
        gr.addColorStop(0, `rgba(${color},${alpha * r.range(0.4, 1)})`);
        gr.addColorStop(1, `rgba(${color},0)`);
        g.fillStyle = gr;
        g.fillRect(x + ox - q, y + oy - q, q * 2, q * 2);
      }
  }
}
function speckle(g: CanvasRenderingContext2D, s: number, r: Rng, n: number, lo: number, hi: number, a: number, size = 2) {
  for (let i = 0; i < n; i++) {
    const v = Math.floor(r.range(lo, hi));
    g.fillStyle = `rgba(${v},${v},${v},${a})`;
    const q = r.range(0.6, size);
    g.fillRect(r.next() * s, r.next() * s, q, q);
  }
}
const fill = (g: CanvasRenderingContext2D, s: number, c: string) => {
  g.fillStyle = c;
  g.fillRect(0, 0, s, s);
};

const PAINT: Record<MatId, Paint> = {
  plaster(g, s, r) {
    fill(g, s, '#f2f0ec');
    blotch(g, s, r, 26, [0.08, 0.26], '150,140,128', 0.16);
    blotch(g, s, r, 18, [0.05, 0.16], '255,255,255', 0.3);
    speckle(g, s, r, 9000, 170, 255, 0.16);
    // 细裂纹
    g.strokeStyle = 'rgba(110,100,92,0.35)';
    g.lineWidth = 1;
    for (let i = 0; i < 7; i++) {
      let x = r.next() * s;
      let y = r.next() * s;
      g.beginPath();
      g.moveTo(x, y);
      for (let k = 0; k < 14; k++) {
        x += r.range(-9, 9);
        y += r.range(2, 13);
        g.lineTo(x, y);
      }
      g.stroke();
    }
  },
  brick(g, s, r) {
    fill(g, s, '#cfc8be');
    const rows = 12;
    const h = s / rows;
    const w = s / 5;
    for (let j = 0; j < rows; j++)
      for (let i = -1; i < 6; i++) {
        const v = Math.floor(r.range(214, 250));
        g.fillStyle = `rgb(${v},${v - 4},${v - 9})`;
        const x = i * w + (j % 2 ? w / 2 : 0);
        // 首尾半砖颜色需一致才能无缝：跨边砖固定色
        if (x < 0 || x + w > s) g.fillStyle = 'rgb(232,228,223)';
        g.fillRect(x + 2, j * h + 2, w - 4, h - 4);
        g.fillStyle = 'rgba(90,80,70,0.13)';
        g.fillRect(x + 2, j * h + h - 6, w - 4, 4);
      }
    blotch(g, s, r, 14, [0.1, 0.25], '120,108,98', 0.14);
    speckle(g, s, r, 6000, 150, 255, 0.14);
  },
  paver(g, s, r) {
    fill(g, s, '#9a9794');
    const n = 4;
    const c = s / n;
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const v = Math.floor(r.range(206, 244));
        g.fillStyle = `rgb(${v},${v - 2},${v - 5})`;
        const split = (i + j) % 2 === 0;
        if (split) {
          g.fillRect(i * c + 2, j * c + 2, c - 4, c / 2 - 3);
          g.fillStyle = `rgb(${v - 12},${v - 14},${v - 16})`;
          g.fillRect(i * c + 2, j * c + c / 2 + 1, c - 4, c / 2 - 3);
        } else {
          g.fillRect(i * c + 2, j * c + 2, c / 2 - 3, c - 4);
          g.fillStyle = `rgb(${v - 9},${v - 11},${v - 13})`;
          g.fillRect(i * c + c / 2 + 1, j * c + 2, c / 2 - 3, c - 4);
        }
      }
    blotch(g, s, r, 20, [0.06, 0.2], '96,88,84', 0.18);
    speckle(g, s, r, 8000, 130, 255, 0.16);
  },
  salt(g, s, r) {
    fill(g, s, '#efedeb');
    blotch(g, s, r, 34, [0.05, 0.2], '176,170,172', 0.22);
    blotch(g, s, r, 24, [0.04, 0.12], '255,255,255', 0.5);
    // 盐壳龟裂：扰动六边形网
    g.strokeStyle = 'rgba(255,255,255,0.75)';
    g.lineWidth = 3;
    const n = 6;
    const pts: [number, number][][] = [];
    for (let j = 0; j < n; j++) {
      pts.push([]);
      for (let i = 0; i < n; i++) pts[j].push([((i + (j % 2) * 0.5 + r.range(-0.2, 0.2)) * s) / n, ((j + r.range(-0.2, 0.2)) * s) / n]);
    }
    const line = (a: [number, number], b: [number, number], ox: number, oy: number) => {
      g.beginPath();
      g.moveTo(a[0], a[1]);
      g.lineTo(b[0] + ox, b[1] + oy);
      g.stroke();
      g.beginPath();
      g.moveTo(a[0] - ox, a[1] - oy);
      g.lineTo(b[0], b[1]);
      g.stroke();
    };
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const right = i + 1 < n ? 0 : s;
        const down = j + 1 < n ? 0 : s;
        line(pts[j][i], pts[j][(i + 1) % n], right, 0);
        line(pts[j][i], pts[(j + 1) % n][i], 0, down);
      }
    speckle(g, s, r, 9000, 180, 255, 0.25);
  },
  concrete(g, s, r) {
    fill(g, s, '#e2e2e0');
    blotch(g, s, r, 30, [0.05, 0.24], '120,122,124', 0.17);
    blotch(g, s, r, 16, [0.05, 0.14], '255,255,255', 0.2);
    speckle(g, s, r, 14000, 110, 255, 0.14);
    g.strokeStyle = 'rgba(80,82,84,0.4)';
    g.lineWidth = 3;
    g.strokeRect(1, 1, s - 2, s - 2);
    g.strokeStyle = 'rgba(255,255,255,0.35)';
    g.lineWidth = 2;
    g.strokeRect(5, 5, s - 10, s - 10);
  },
  wood(g, s, r) {
    // 板条箱单面：外框 + 斜撑
    const plank = (x: number, y: number, w: number, h: number, horiz: boolean) => {
      const v = Math.floor(r.range(206, 242));
      g.fillStyle = `rgb(${v},${v - 6},${v - 14})`;
      g.fillRect(x, y, w, h);
      g.strokeStyle = 'rgba(92,62,34,0.2)';
      g.lineWidth = 1;
      const n = Math.floor((horiz ? h : w) / 5);
      for (let i = 0; i < n; i++) {
        const o = r.next() * (horiz ? h : w);
        g.beginPath();
        if (horiz) {
          g.moveTo(x, y + o);
          g.bezierCurveTo(x + w * 0.3, y + o + r.range(-4, 4), x + w * 0.6, y + o + r.range(-4, 4), x + w, y + o);
        } else {
          g.moveTo(x + o, y);
          g.bezierCurveTo(x + o + r.range(-4, 4), y + h * 0.3, x + o + r.range(-4, 4), y + h * 0.6, x + o, y + h);
        }
        g.stroke();
      }
      g.strokeStyle = 'rgba(50,32,16,0.55)';
      g.lineWidth = 3;
      g.strokeRect(x + 1, y + 1, w - 2, h - 2);
    };
    fill(g, s, '#6d5238');
    for (let i = 0; i < 6; i++) plank((i * s) / 6, 0, s / 6, s, false);
    g.fillStyle = 'rgba(40,24,10,0.18)';
    g.fillRect(0, 0, s, s);
    const f = s * 0.11;
    g.save();
    g.translate(s / 2, s / 2);
    g.rotate(-Math.PI / 4);
    plank(-s * 0.62, -f / 2, s * 1.24, f, true);
    g.restore();
    plank(0, 0, s, f, true);
    plank(0, s - f, s, f, true);
    plank(0, 0, f, s, false);
    plank(s - f, 0, f, s, false);
    g.fillStyle = 'rgba(60,56,52,0.9)';
    for (const x of [f / 2, s - f / 2]) for (const y of [f / 2, s - f / 2]) {
      g.beginPath();
      g.arc(x, y, 4, 0, 7);
      g.fill();
    }
  },
  metal(g, s, r) {
    // 波纹板
    const n = 10;
    for (let i = 0; i < n; i++) {
      const w = s / n;
      const gr = g.createLinearGradient(i * w, 0, (i + 1) * w, 0);
      gr.addColorStop(0, '#a9a9a9');
      gr.addColorStop(0.25, '#f4f4f4');
      gr.addColorStop(0.55, '#e8e8e8');
      gr.addColorStop(0.8, '#b0b0b0');
      gr.addColorStop(1, '#a9a9a9');
      g.fillStyle = gr;
      g.fillRect(i * w, 0, w + 1, s);
    }
    blotch(g, s, r, 12, [0.03, 0.1], '120,70,40', 0.35);
    g.fillStyle = 'rgba(110,64,36,0.25)';
    for (let i = 0; i < 22; i++) g.fillRect(r.next() * s, r.next() * s, r.range(1, 3), r.range(12, 60));
    speckle(g, s, r, 3000, 100, 255, 0.12);
  },
  roof(g, s) {
    fill(g, s, '#cccccc');
  },
};

/** 每种材质一个瓦片覆盖多少米（wood 用面 UV，不走世界坐标） */
export const UV_SCALE: Record<MatId, number> = { plaster: 4, brick: 2.4, paver: 2, salt: 5, concrete: 3, wood: 1, metal: 2, roof: 4 };

export function makeMaterialMaps(aniso: number): Record<MatId, THREE.Texture> {
  const out = {} as Record<MatId, THREE.Texture>;
  (Object.keys(PAINT) as MatId[]).forEach((k, i) => {
    const t = new THREE.CanvasTexture(canvas(k === 'roof' ? 8 : 512, PAINT[k], 17 + i * 13));
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = aniso;
    out[k] = t;
  });
  return out;
}

export function softDot(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)', mid?: [number, string]): THREE.Texture {
  return new THREE.CanvasTexture(
    canvas(64, (g, s) => {
      const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      gr.addColorStop(0, inner);
      if (mid) gr.addColorStop(mid[0], mid[1]);
      gr.addColorStop(1, outer);
      g.fillStyle = gr;
      g.fillRect(0, 0, s, s);
    }),
  );
}

export function flashTexture(): THREE.Texture {
  return new THREE.CanvasTexture(
    canvas(128, (g, s, r) => {
      g.translate(s / 2, s / 2);
      for (let i = 0; i < 9; i++) {
        const l = r.range(0.28, 0.5) * s;
        g.rotate((Math.PI * 2) / 9 + r.range(-0.2, 0.2));
        const gr = g.createLinearGradient(0, 0, l, 0);
        gr.addColorStop(0, 'rgba(255,240,200,0.95)');
        gr.addColorStop(0.4, 'rgba(255,180,90,0.6)');
        gr.addColorStop(1, 'rgba(255,120,40,0)');
        g.fillStyle = gr;
        g.beginPath();
        g.moveTo(0, -s * 0.07);
        g.lineTo(l, 0);
        g.lineTo(0, s * 0.07);
        g.fill();
      }
      const c = g.createRadialGradient(0, 0, 0, 0, 0, s * 0.22);
      c.addColorStop(0, 'rgba(255,255,255,1)');
      c.addColorStop(1, 'rgba(255,210,140,0)');
      g.fillStyle = c;
      g.fillRect(-s / 2, -s / 2, s, s);
    }, 5),
  );
}

export function holeTexture(): THREE.Texture {
  return new THREE.CanvasTexture(
    canvas(64, (g, s, r) => {
      const c = s / 2;
      const gr = g.createRadialGradient(c, c, 0, c, c, c);
      gr.addColorStop(0, 'rgba(12,10,9,0.95)');
      gr.addColorStop(0.22, 'rgba(24,20,18,0.9)');
      gr.addColorStop(0.32, 'rgba(120,112,104,0.55)');
      gr.addColorStop(1, 'rgba(140,130,120,0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, s, s);
      g.strokeStyle = 'rgba(40,34,30,0.6)';
      for (let i = 0; i < 6; i++) {
        const a = r.next() * 6.28;
        g.beginPath();
        g.moveTo(c + Math.cos(a) * 7, c + Math.sin(a) * 7);
        g.lineTo(c + Math.cos(a + 0.2) * r.range(12, 24), c + Math.sin(a + 0.2) * r.range(12, 24));
        g.stroke();
      }
    }, 3),
  );
}

export function textTexture(text: string, o: { w: number; h: number; font: number; fg: string; bg?: string; frame?: string }): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = o.w;
  c.height = o.h;
  const g = c.getContext('2d')!;
  if (o.bg) {
    g.fillStyle = o.bg;
    g.fillRect(0, 0, o.w, o.h);
  }
  if (o.frame) {
    g.strokeStyle = o.frame;
    g.lineWidth = o.h * 0.05;
    g.strokeRect(g.lineWidth, g.lineWidth, o.w - g.lineWidth * 2, o.h - g.lineWidth * 2);
  }
  g.fillStyle = o.fg;
  g.font = `800 ${o.font}px "Arial Narrow", Arial, "Noto Sans CJK SC", sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, o.w / 2, o.h / 2 + o.font * 0.04);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
