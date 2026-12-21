import * as THREE from "three";

/**
 * The film's optical chain: scene -> linear HDR -> bloom -> grade.
 * ThreeStage talks to it as if it were the renderer, so transport, resize and
 * seeking stay entirely with the supplied player.
 */

export interface Look {
  exposure: number;
  bloom: number;
  threshold: number;
  saturation: number;
  contrast: number;
  lift: [number, number, number];
  gain: [number, number, number];
  vignette: number;
  grain: number;
  aberration: number;
  /** 0 = picture, 1 = black. */
  fade: number;
  /** 0 = picture, 1 = white. */
  flash: number;
  /** Telescopic sight overlay. */
  scope: number;
  /** Silver-halide still used for the group photograph. */
  still: number;
  /** Ice creeping in from the frame edge. */
  frost: number;
}

export const defaultLook = (): Look => ({
  exposure: 1,
  bloom: 0.55,
  threshold: 1,
  saturation: 1,
  contrast: 1.04,
  lift: [0, 0, 0],
  gain: [1, 1, 1],
  vignette: 0.5,
  grain: 0.035,
  aberration: 0,
  fade: 0,
  flash: 0,
  scope: 0,
  still: 0,
  frost: 0,
});

export interface Stage3D {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  look: Look;
  time: number;
  playing: boolean;
  /** Viewer's own glance, added on top of the authored camera. */
  glanceYaw: number;
  glancePitch: number;
}

/** Picture shape. Everything outside it is matte; subtitles live in the matte. */
export const PICTURE_ASPECT = 2.39;

const VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const PREFILTER = /* glsl */ `
varying vec2 vUv; uniform sampler2D tex; uniform vec2 texel; uniform float threshold;
vec3 tap(vec2 o){ return min(texture2D(tex, vUv + o*texel).rgb, vec3(24.0)); }
void main(){
  vec3 c = (tap(vec2(-1.,-1.))+tap(vec2(1.,-1.))+tap(vec2(-1.,1.))+tap(vec2(1.,1.)))*0.25;
  float l = max(c.r, max(c.g, c.b));
  float k = max(0.0, l - threshold) / max(l, 1e-4);
  gl_FragColor = vec4(c*k, 1.0);
}`;

const DOWN = /* glsl */ `
varying vec2 vUv; uniform sampler2D tex; uniform vec2 texel;
void main(){
  vec3 c = texture2D(tex, vUv).rgb*4.0;
  c += texture2D(tex, vUv+vec2(-1.,-1.)*texel).rgb + texture2D(tex, vUv+vec2(1.,-1.)*texel).rgb;
  c += texture2D(tex, vUv+vec2(-1.,1.)*texel).rgb + texture2D(tex, vUv+vec2(1.,1.)*texel).rgb;
  gl_FragColor = vec4(c/8.0, 1.0);
}`;

const UP = /* glsl */ `
varying vec2 vUv; uniform sampler2D tex; uniform sampler2D base; uniform vec2 texel;
void main(){
  vec3 c = vec3(0.0);
  c += texture2D(tex, vUv+vec2(-2.,0.)*texel).rgb + texture2D(tex, vUv+vec2(2.,0.)*texel).rgb;
  c += texture2D(tex, vUv+vec2(0.,-2.)*texel).rgb + texture2D(tex, vUv+vec2(0.,2.)*texel).rgb;
  c += (texture2D(tex, vUv+vec2(-1.,-1.)*texel).rgb + texture2D(tex, vUv+vec2(1.,1.)*texel).rgb)*2.0;
  c += (texture2D(tex, vUv+vec2(1.,-1.)*texel).rgb + texture2D(tex, vUv+vec2(-1.,1.)*texel).rgb)*2.0;
  gl_FragColor = vec4(texture2D(base, vUv).rgb + c/12.0, 1.0);
}`;

const GRADE = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tex; uniform sampler2D bloomTex;
uniform float exposure, bloom, saturation, contrast, vignette, grain, aberration, fade, flash, scope, still, frost, time, aspect;
uniform vec3 lift, gain; uniform vec2 res;
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx)*0.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
void main(){
  vec2 p = (vUv-0.5)*vec2(aspect,1.0);
  float r2 = dot(p,p);
  vec3 c;
  if (aberration > 0.0005) {
    vec2 o = (vUv-0.5)*aberration*(0.3+r2);
    c = vec3(texture2D(tex, vUv+o).r, texture2D(tex, vUv).g, texture2D(tex, vUv-o).b);
  } else c = texture2D(tex, vUv).rgb;
  c += texture2D(bloomTex, vUv).rgb*bloom;
  c *= exposure;
  c *= mix(1.0, smoothstep(1.55, 0.15, r2*0.9), vignette);
  c = aces(c*gain);
  c = c + lift*(1.0-c);
  float l = dot(c, vec3(0.2126,0.7152,0.0722));
  c = mix(vec3(l), c, saturation);
  c = clamp((c-0.18)*contrast+0.18, 0.0, 1.0);
  c = mix(c*12.92, 1.055*pow(max(c,vec3(1e-5)), vec3(1.0/2.4))-0.055, step(vec3(0.0031308), c));
  if (still > 0.0) {
    float g = dot(c, vec3(0.3,0.59,0.11));
    g = smoothstep(0.02, 0.86, g);
    c = mix(c, vec3(g)*vec3(1.02,0.98,0.9)+0.03, still);
  }
  if (frost > 0.0) {
    vec2 q = floor(vUv*vec2(aspect,1.0)*54.0);
    float e = max(abs(vUv.x-0.5)*1.9, abs(vUv.y-0.5)*2.0);
    float f = smoothstep(1.02-frost*0.45, 1.06, e + (hash(q)-0.5)*0.34);
    c = mix(c, vec3(0.70,0.78,0.86), f*f*0.34*step(0.3, hash(q+7.0)));
  }
  if (scope > 0.0) {
    // The tube is stepped like everything else in this world.
    vec2 q = (floor(p*96.0)+0.5)/96.0;
    float r = length(q);
    float inside = step(r, 0.455);
    float rim = step(r, 0.47)*(1.0-inside);
    vec2 a = abs(p);
    float px = 1.35/res.y;
    float cross = max(step(a.x, px)*step(0.03, a.y), step(a.y, px)*step(0.03, a.x));
    float heavy = max(step(a.x, px*3.0)*step(0.24, a.y), step(a.y, px*3.0)*step(0.24, a.x));
    vec2 m = abs(fract(p/0.045+0.5)-0.5)*0.045;
    float mil = max(step(a.x, 0.007)*step(m.y, px)*step(0.04, a.y), step(a.y, 0.007)*step(m.x, px)*step(0.04, a.x))*step(max(a.x,a.y), 0.235);
    float centre = step(max(a.x,a.y), px*1.7);
    c *= mix(1.0, 0.72+0.28*smoothstep(0.47, 0.30, r), scope);
    c = mix(c, vec3(0.012), max(max(cross, heavy), mil)*0.92*scope*inside);
    c = mix(c, vec3(0.95,0.16,0.10), centre*scope);
    c = mix(c, vec3(0.035,0.04,0.05)*rim, (1.0-inside)*scope);
  }
  float gr = hash(floor(vUv*res) + floor(time*24.0)*17.13) - 0.5;
  c += gr*grain*(1.0-0.55*l);
  c = mix(c, vec3(1.0,0.985,0.95), flash);
  c *= 1.0-fade;
  gl_FragColor = vec4(c, 1.0);
}`;

const LEVELS = 5;

export class Pipeline {
  readonly renderer: THREE.WebGLRenderer;
  readonly domElement: HTMLCanvasElement;
  private readonly software: boolean;
  private readonly forcedScale: number;
  private readonly quad: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly quadScene = new THREE.Scene();
  private readonly quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly mats: Record<"pre" | "down" | "up" | "grade", THREE.ShaderMaterial>;
  private main?: THREE.WebGLRenderTarget;
  private chain: THREE.WebGLRenderTarget[] = [];
  private ups: THREE.WebGLRenderTarget[] = [];
  private width = 1;
  private height = 1;
  private ratio = 1;
  /** Resolution while playing; stills are always drawn at full size. */
  private motionScale: number;
  private scale = 1;
  private lastMs = 0;
  private ema = 16;
  private settle = 0;

  constructor(private readonly stage: Stage3D) {
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance", stencil: false });
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.autoClear = false;
    this.domElement = this.renderer.domElement;
    const gl = this.renderer.getContext();
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    this.software = /swiftshader|llvmpipe|software|basic render/i.test(name);
    this.forcedScale = Number(new URLSearchParams(location.search).get("scale")) || 0;
    this.motionScale = this.software ? 0.6 : 1;
    this.renderer.shadowMap.type = this.software ? THREE.BasicShadowMap : THREE.PCFShadowMap;

    const mk = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) =>
      new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
    this.mats = {
      pre: mk(PREFILTER, { tex: { value: null }, texel: { value: new THREE.Vector2() }, threshold: { value: 1 } }),
      down: mk(DOWN, { tex: { value: null }, texel: { value: new THREE.Vector2() } }),
      up: mk(UP, { tex: { value: null }, base: { value: null }, texel: { value: new THREE.Vector2() } }),
      grade: mk(GRADE, {
        tex: { value: null }, bloomTex: { value: null }, exposure: { value: 1 }, bloom: { value: 0.5 },
        saturation: { value: 1 }, contrast: { value: 1 }, vignette: { value: 0.5 }, grain: { value: 0.03 },
        aberration: { value: 0 }, fade: { value: 0 }, flash: { value: 0 }, scope: { value: 0 }, still: { value: 0 },
        frost: { value: 0 }, time: { value: 0 }, aspect: { value: PICTURE_ASPECT }, res: { value: new THREE.Vector2(1, 1) },
        lift: { value: new THREE.Vector3() }, gain: { value: new THREE.Vector3(1, 1, 1) },
      }),
    };
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mats.grade);
    this.quad.frustumCulled = false;
    this.quadScene.add(this.quad);
  }

  setPixelRatio(ratio: number): void {
    this.ratio = ratio;
    this.renderer.setPixelRatio(ratio);
  }

  setSize(width: number, height: number): void {
    this.width = width;
    this.height = height;
    this.renderer.setSize(width, height, false);
    this.allocate();
  }

  /** Picture rectangle in CSS pixels. */
  picture(): { x: number; y: number; w: number; h: number } {
    const w = Math.min(this.width, this.height * PICTURE_ASPECT);
    const h = Math.min(this.height, this.width / PICTURE_ASPECT);
    return { x: (this.width - w) / 2, y: (this.height - h) / 2, w, h };
  }

  private allocate(): void {
    this.main?.dispose();
    for (const t of [...this.chain, ...this.ups]) t.dispose();
    this.chain = [];
    this.ups = [];
    const pic = this.picture();
    const w = Math.max(2, Math.round(pic.w * this.ratio * this.scale));
    const h = Math.max(2, Math.round(pic.h * this.ratio * this.scale));
    this.main = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType,
      samples: 4,
      depthBuffer: true,
    });
    for (let i = 0; i < LEVELS; i++) {
      const s = 2 ** (i + 1);
      const sw = Math.max(2, Math.round(w / s));
      const sh = Math.max(2, Math.round(h / s));
      this.chain.push(new THREE.WebGLRenderTarget(sw, sh, { type: THREE.HalfFloatType, depthBuffer: false }));
      if (i < LEVELS - 1) this.ups.push(new THREE.WebGLRenderTarget(sw, sh, { type: THREE.HalfFloatType, depthBuffer: false }));
    }
  }

  private pass(mat: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null): void {
    this.quad.material = mat;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.quadScene, this.quadCam);
  }

  render(): void {
    const scale = this.forcedScale || (this.stage.playing ? this.motionScale : 1);
    if (scale !== this.scale) {
      this.scale = scale;
      this.allocate();
    }
    if (!this.main) return;
    const { scene, camera, look, glanceYaw, glancePitch } = this.stage;
    camera.aspect = PICTURE_ASPECT;
    camera.updateProjectionMatrix();
    const r = this.renderer;

    r.setRenderTarget(this.main);
    r.setClearColor(0x000000, 1);
    r.clear();
    if (look.fade < 0.999) {
      const keep = camera.quaternion.clone();
      camera.rotateY(glanceYaw);
      camera.rotateX(glancePitch);
      r.render(scene, camera);
      camera.quaternion.copy(keep);
    }

    const { pre, down, up, grade } = this.mats;
    pre.uniforms.tex!.value = this.main.texture;
    pre.uniforms.texel!.value.set(1 / this.main.width, 1 / this.main.height);
    pre.uniforms.threshold!.value = look.threshold;
    this.pass(pre, this.chain[0]!);
    for (let i = 1; i < LEVELS; i++) {
      const src = this.chain[i - 1]!;
      down.uniforms.tex!.value = src.texture;
      down.uniforms.texel!.value.set(1 / src.width, 1 / src.height);
      this.pass(down, this.chain[i]!);
    }
    let acc = this.chain[LEVELS - 1]!;
    for (let i = LEVELS - 2; i >= 0; i--) {
      up.uniforms.tex!.value = acc.texture;
      up.uniforms.base!.value = this.chain[i]!.texture;
      up.uniforms.texel!.value.set(1 / acc.width, 1 / acc.height);
      this.pass(up, this.ups[i]!);
      acc = this.ups[i]!;
    }

    const u = grade.uniforms;
    u.tex!.value = this.main.texture;
    u.bloomTex!.value = acc.texture;
    u.time!.value = this.stage.time;
    for (const key of ["exposure", "saturation", "contrast", "vignette", "grain", "aberration", "fade", "flash", "scope", "still", "frost"] as const) {
      u[key]!.value = look[key];
    }
    u.bloom!.value = look.bloom * 0.35;
    u.lift!.value.set(...look.lift);
    u.gain!.value.set(...look.gain);
    const pic = this.picture();
    u.res!.value.set(pic.w * this.ratio, pic.h * this.ratio);
    r.setRenderTarget(null);
    r.setViewport(0, 0, this.width, this.height);
    r.clear();
    r.setViewport(pic.x, pic.y, pic.w, pic.h);
    this.quad.material = grade;
    r.render(this.quadScene, this.quadCam);
    this.adapt();
  }

  /** Draw the staged scene off-screen only, to build its programs and shadow maps. */
  prewarm(): () => boolean {
    if (!this.main) return () => true;
    this.renderer.setRenderTarget(this.main);
    this.renderer.clear();
    this.renderer.render(this.stage.scene, this.stage.camera);
    this.renderer.setRenderTarget(null);
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    return () => {
      if (!fence) return true;
      const s = gl.clientWaitSync(fence, 0, 0);
      if (s === gl.TIMEOUT_EXPIRED) return false;
      gl.deleteSync(fence);
      return true;
    };
  }

  /** Trade resolution for motion on slow machines; the timeline itself never changes. */
  private adapt(): void {
    const now = performance.now();
    const dt = now - this.lastMs;
    this.lastMs = now;
    if (!this.stage.playing || dt > 1500) {
      this.settle = 0;
      return;
    }
    this.ema += (dt - this.ema) * 0.08;
    this.settle++;
    if (!this.forcedScale && this.settle > 16 && this.ema > 44 && this.motionScale > 0.4) {
      this.motionScale = Math.max(0.4, this.motionScale * 0.85);
      this.settle = 0;
      this.ema = 30;
    }
  }

  dispose(): void {
    this.renderer.dispose();
  }
}
