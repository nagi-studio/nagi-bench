/**
 * Minimal DOM stand-ins so the film can be built and stepped under Bun.
 * Only what the voxel kit + film actually touch: a 2D canvas with pixel
 * access, plus generic element stubs for overlays.
 */

export interface RGBA {
  r: number; g: number; b: number; a: number;
}

export function parseColor(css: string): RGBA {
  const s = css.trim();
  if (s.startsWith("#")) {
    const hex = s.slice(1);
    if (hex.length === 3) {
      return {
        r: parseInt(hex[0]! + hex[0]!, 16),
        g: parseInt(hex[1]! + hex[1]!, 16),
        b: parseInt(hex[2]! + hex[2]!, 16),
        a: 255,
      };
    }
    if (hex.length === 6 || hex.length === 8) {
      return {
        r: parseInt(hex.slice(0, 2), 16),
        g: parseInt(hex.slice(2, 4), 16),
        b: parseInt(hex.slice(4, 6), 16),
        a: hex.length === 8 ? parseInt(hex.slice(6, 8), 16) : 255,
      };
    }
  }
  const m = s.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const parts = m[1]!.split(",").map((p) => parseFloat(p));
    return {
      r: parts[0] ?? 0,
      g: parts[1] ?? 0,
      b: parts[2] ?? 0,
      a: parts.length > 3 ? Math.round((parts[3] ?? 1) * 255) : 255,
    };
  }
  return { r: 255, g: 0, b: 255, a: 255 };
}

class MockGradient {
  stops: [number, RGBA][] = [];
  constructor(
    public x0: number, public y0: number, public r0: number,
    public x1: number, public y1: number, public r1: number,
  ) {}
  addColorStop(offset: number, color: string): void {
    this.stops.push([offset, parseColor(color)]);
    this.stops.sort((a, b) => a[0] - b[0]);
  }
  at(x: number, y: number): RGBA {
    const d = Math.sqrt((x - this.x1) ** 2 + (y - this.y1) ** 2);
    const t = Math.min(1, Math.max(0, (d - this.r0) / Math.max(1e-6, this.r1 - this.r0)));
    let a = this.stops[0] ?? [0, { r: 0, g: 0, b: 0, a: 0 }];
    let b = this.stops[this.stops.length - 1] ?? a;
    for (let i = 0; i < this.stops.length - 1; i++) {
      if (t >= this.stops[i]![0] && t <= this.stops[i + 1]![0]) {
        a = this.stops[i]!;
        b = this.stops[i + 1]!;
        break;
      }
    }
    const span = Math.max(1e-6, b[0] - a[0]);
    const k = Math.min(1, Math.max(0, (t - a[0]) / span));
    return {
      r: a[1].r + (b[1].r - a[1].r) * k,
      g: a[1].g + (b[1].g - a[1].g) * k,
      b: a[1].b + (b[1].b - a[1].b) * k,
      a: a[1].a + (b[1].a - a[1].a) * k,
    };
  }
}

export class MockContext2D {
  fillStyle: string | MockGradient = "#000000";
  imageSmoothingEnabled = true;
  pixels: Uint8ClampedArray;

  constructor(public canvas: MockCanvas) {
    this.pixels = new Uint8ClampedArray(canvas.width * canvas.height * 4);
  }

  private blend(x: number, y: number, c: RGBA): void {
    if (x < 0 || y < 0 || x >= this.canvas.width || y >= this.canvas.height) return;
    const i = (y * this.canvas.width + x) * 4;
    const sa = c.a / 255;
    const da = this.pixels[i + 3]! / 255;
    const outA = sa + da * (1 - sa);
    if (outA <= 0) {
      this.pixels[i] = this.pixels[i + 1] = this.pixels[i + 2] = this.pixels[i + 3] = 0;
      return;
    }
    this.pixels[i] = (c.r * sa + this.pixels[i]! * da * (1 - sa)) / outA;
    this.pixels[i + 1] = (c.g * sa + this.pixels[i + 1]! * da * (1 - sa)) / outA;
    this.pixels[i + 2] = (c.b * sa + this.pixels[i + 2]! * da * (1 - sa)) / outA;
    this.pixels[i + 3] = outA * 255;
  }

  fillRect(x: number, y: number, w: number, h: number): void {
    const x0 = Math.max(0, Math.floor(x)), y0 = Math.max(0, Math.floor(y));
    const x1 = Math.min(this.canvas.width, Math.ceil(x + w));
    const y1 = Math.min(this.canvas.height, Math.ceil(y + h));
    for (let yy = y0; yy < y1; yy++) {
      for (let xx = x0; xx < x1; xx++) {
        const c = typeof this.fillStyle === "string"
          ? parseColor(this.fillStyle)
          : this.fillStyle.at(xx + 0.5, yy + 0.5);
        this.blend(xx, yy, c);
      }
    }
  }

  clearRect(x: number, y: number, w: number, h: number): void {
    const x0 = Math.max(0, Math.floor(x)), y0 = Math.max(0, Math.floor(y));
    const x1 = Math.min(this.canvas.width, Math.ceil(x + w));
    const y1 = Math.min(this.canvas.height, Math.ceil(y + h));
    for (let yy = y0; yy < y1; yy++) {
      for (let xx = x0; xx < x1; xx++) {
        const i = (yy * this.canvas.width + xx) * 4;
        this.pixels[i] = this.pixels[i + 1] = this.pixels[i + 2] = this.pixels[i + 3] = 0;
      }
    }
  }

  getImageData(x: number, y: number, w: number, h: number): { data: Uint8ClampedArray; width: number; height: number } {
    const out = new Uint8ClampedArray(w * h * 4);
    for (let yy = 0; yy < h; yy++) {
      for (let xx = 0; xx < w; xx++) {
        const sx = x + xx, sy = y + yy;
        if (sx < 0 || sy < 0 || sx >= this.canvas.width || sy >= this.canvas.height) continue;
        const si = (sy * this.canvas.width + sx) * 4;
        const di = (yy * w + xx) * 4;
        out[di] = this.pixels[si]!;
        out[di + 1] = this.pixels[si + 1]!;
        out[di + 2] = this.pixels[si + 2]!;
        out[di + 3] = this.pixels[si + 3]!;
      }
    }
    return { data: out, width: w, height: h };
  }

  putImageData(img: { data: Uint8ClampedArray; width: number; height: number }, x: number, y: number): void {
    for (let yy = 0; yy < img.height; yy++) {
      for (let xx = 0; xx < img.width; xx++) {
        const dx = x + xx, dy = y + yy;
        if (dx < 0 || dy < 0 || dx >= this.canvas.width || dy >= this.canvas.height) continue;
        const si = (yy * img.width + xx) * 4;
        const di = (dy * this.canvas.width + dx) * 4;
        this.pixels[di] = img.data[si]!;
        this.pixels[di + 1] = img.data[si + 1]!;
        this.pixels[di + 2] = img.data[si + 2]!;
        this.pixels[di + 3] = img.data[si + 3]!;
      }
    }
  }

  createRadialGradient(x0: number, y0: number, r0: number, x1: number, y1: number, r1: number): MockGradient {
    return new MockGradient(x0, y0, r0, x1, y1, r1);
  }
}

export class MockCanvas {
  width = 300;
  height = 150;
  private ctx: MockContext2D | null = null;
  getContext(kind: string): MockContext2D | null {
    if (kind !== "2d") return null;
    if (!this.ctx) this.ctx = new MockContext2D(this);
    return this.ctx;
  }
  get pixels(): Uint8ClampedArray | null {
    return this.ctx ? this.ctx.pixels : null;
  }
}

class MockElement {
  style: Record<string, string> = {};
  children: MockElement[] = [];
  innerHTML = "";
  textContent = "";
  className = "";
  appendChild(child: MockElement): MockElement {
    this.children.push(child);
    return child;
  }
  querySelector(): MockElement | null {
    return new MockElement();
  }
  addEventListener(): void {}
  removeEventListener(): void {}
  setAttribute(): void {}
}

export function installDom(): void {
  const doc = {
    createElement(tag: string): unknown {
      if (tag === "canvas") return new MockCanvas();
      return new MockElement();
    },
    createElementNS(_ns: string, tag: string): unknown {
      return this.createElement(tag);
    },
    body: new MockElement(),
    querySelector(): MockElement {
      return new MockElement();
    },
    addEventListener(): void {},
  };
  const g = globalThis as Record<string, unknown>;
  if (typeof g.document === "undefined") g.document = doc;
  if (typeof g.window === "undefined") {
    g.window = { devicePixelRatio: 1, addEventListener(): void {}, innerWidth: 1280, innerHeight: 720 };
  }
  if (typeof g.requestAnimationFrame === "undefined") {
    g.requestAnimationFrame = () => 0;
    g.cancelAnimationFrame = () => {};
  }
}

/* ------------------------------------------------------------------ */
/* Mock Web Audio                                                       */
/* ------------------------------------------------------------------ */

class MockParam {
  value = 0;
  setValueAtTime(): this { return this; }
  linearRampToValueAtTime(): this { return this; }
  exponentialRampToValueAtTime(): this { return this; }
  setTargetAtTime(): this { return this; }
  cancelScheduledValues(): this { return this; }
}

class MockNode {
  connections = 0;
  connect<T>(dest: T): T { this.connections++; return dest; }
  disconnect(): void {}
}

class MockGain extends MockNode { gain = new MockParam(); }
class MockOscillator extends MockNode {
  frequency = new MockParam();
  detune = new MockParam();
  type = "sine";
  start(): void {}
  stop(): void {}
}
class MockBufferSource extends MockNode {
  buffer: MockAudioBuffer | null = null;
  loop = false;
  loopStart = 0;
  loopEnd = 0;
  playbackRate = new MockParam();
  start(): void {}
  stop(): void {}
}
class MockFilter extends MockNode {
  type = "lowpass";
  frequency = new MockParam();
  Q = new MockParam();
  gain = new MockParam();
}
class MockCompressor extends MockNode {
  threshold = new MockParam();
  knee = new MockParam();
  ratio = new MockParam();
  attack = new MockParam();
  release = new MockParam();
}
class MockPanner extends MockNode { pan = new MockParam(); }
class MockDelay extends MockNode { delayTime = new MockParam(); }

export class MockAudioBuffer {
  private channels: Float32Array[];
  constructor(public numberOfChannels: number, public length: number, public sampleRate: number) {
    this.channels = Array.from({ length: numberOfChannels }, () => new Float32Array(length));
  }
  getChannelData(i: number): Float32Array {
    return this.channels[i]!;
  }
}

export class MockAudioContext {
  currentTime = 0;
  state = "running";
  destination = new MockNode();
  sampleRate = 44100;
  createGain(): MockGain { return new MockGain(); }
  createOscillator(): MockOscillator { return new MockOscillator(); }
  createBufferSource(): MockBufferSource { return new MockBufferSource(); }
  createBiquadFilter(): MockFilter { return new MockFilter(); }
  createDynamicsCompressor(): MockCompressor { return new MockCompressor(); }
  createStereoPanner(): MockPanner { return new MockPanner(); }
  createDelay(): MockDelay { return new MockDelay(); }
  createBuffer(ch: number, len: number, rate: number): MockAudioBuffer {
    return new MockAudioBuffer(ch, len, rate);
  }
  resume(): Promise<void> { return Promise.resolve(); }
  close(): Promise<void> { return Promise.resolve(); }
}
