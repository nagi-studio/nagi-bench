import * as THREE from "three";

/**
 * The picture pipeline. One HDR scene buffer, a small two-level bloom built from
 * quarter-size buffers, then a single full-screen pass that does tone mapping,
 * sRGB encoding and the grade. Fewer full-size passes than a generic composer,
 * which is what keeps the film watchable on a software rasteriser.
 */

const TRIANGLE = new THREE.BufferGeometry();
TRIANGLE.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
TRIANGLE.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
const ORTHO = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/** 4-tap box downsample with a soft bright-pass and a ceiling on the highlights. */
const BRIGHT = /* glsl */ `
  uniform sampler2D tMap;
  uniform vec2 uTexel;
  uniform float uThreshold;
  uniform float uClamp;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tMap, vUv + uTexel * vec2(-1.0, -1.0)).rgb
           + texture2D(tMap, vUv + uTexel * vec2( 1.0, -1.0)).rgb
           + texture2D(tMap, vUv + uTexel * vec2(-1.0,  1.0)).rgb
           + texture2D(tMap, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
    c *= 0.25;
    float peak = max(c.r, max(c.g, c.b));
    float k = max(peak - uThreshold, 0.0) / max(peak, 1e-4);
    gl_FragColor = vec4(min(c * k, vec3(uClamp)), 1.0);
  }
`;

/** Separable 9-tap gaussian in 5 bilinear fetches. */
const BLUR = /* glsl */ `
  uniform sampler2D tMap;
  uniform vec2 uDir;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tMap, vUv).rgb * 0.2270270270;
    c += (texture2D(tMap, vUv + uDir * 1.3846153846).rgb + texture2D(tMap, vUv - uDir * 1.3846153846).rgb) * 0.3162162162;
    c += (texture2D(tMap, vUv + uDir * 3.2307692308).rgb + texture2D(tMap, vUv - uDir * 3.2307692308).rgb) * 0.0702702703;
    gl_FragColor = vec4(c, 1.0);
  }
`;

/**
 * Final pass: bloom composite, scope mask, ACES tone mapping, sRGB, reticle, flash,
 * tint, saturation, vignette, film grain and the fade to black.
 */
const GRADE = /* glsl */ `
  uniform sampler2D tScene;
  uniform sampler2D tBloomA;
  uniform sampler2D tBloomB;
  uniform float uBloom;
  uniform float uExposure;
  uniform float uTime;
  uniform float uAspect;
  uniform float uFade;
  uniform float uGrain;
  uniform float uVignette;
  uniform float uSat;
  uniform vec3 uTint;
  uniform float uScope;
  uniform float uScopeR;
  uniform float uReticle;
  uniform float uFlash;
  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  vec3 rrtOdtFit(vec3 v) {
    vec3 a = v * (v + 0.0245786) - 0.000090537;
    vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
    return a / b;
  }

  vec3 aces(vec3 color) {
    const mat3 inM = mat3(
      vec3(0.59719, 0.07600, 0.02840),
      vec3(0.35458, 0.90834, 0.13383),
      vec3(0.04823, 0.01566, 0.83777)
    );
    const mat3 outM = mat3(
      vec3( 1.60475, -0.10208, -0.00327),
      vec3(-0.53108,  1.10813, -0.07276),
      vec3(-0.07367, -0.00605,  1.07602)
    );
    color = inM * (color / 0.6);
    color = rrtOdtFit(color);
    return clamp(outM * color, 0.0, 1.0);
  }

  vec3 toSRGB(vec3 c) {
    return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  }

  void main() {
    vec3 hdr = texture2D(tScene, vUv).rgb;
    hdr += (texture2D(tBloomA, vUv).rgb * 0.62 + texture2D(tBloomB, vUv).rgb * 0.38) * uBloom;

    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    float r = length(p);
    float R = uScopeR;
    float inside = 1.0 - smoothstep(R - 0.003, R, r);
    if (uScope > 0.001) {
      hdr *= mix(1.0, 0.3, smoothstep(R * 0.72, R, r));
      hdr *= mix(1.0, inside, uScope);
    }

    vec3 col = toSRGB(aces(hdr * uExposure));

    if (uScope > 0.001) {
      // reticle: thin cross with an open centre, a centre dot and range ticks
      float lw = 0.0012;
      float gap = step(0.022, r);
      float cross = max(step(abs(p.x), lw), step(abs(p.y), lw)) * gap;
      float dotc = 1.0 - smoothstep(0.0022, 0.0034, r);
      float tickX = step(abs(p.y), lw) * step(0.06, abs(p.x)) * step(abs(fract(abs(p.x) / 0.06 + 0.5) - 0.5), 0.06);
      float tickY = step(abs(p.x), lw) * step(0.06, abs(p.y)) * step(abs(fract(abs(p.y) / 0.06 + 0.5) - 0.5), 0.06);
      float ret = clamp(max(max(cross, dotc), max(tickX, tickY) * 0.8), 0.0, 1.0);
      col = mix(col, vec3(1.0, 0.62, 0.28), ret * uReticle * inside * uScope * 0.9);
    }

    col += uFlash * vec3(1.0, 0.86, 0.62);
    col *= uTint;

    float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(vec3(luma), col, uSat);

    vec2 q = (vUv - 0.5) * vec2(1.0, 1.0 / max(uAspect, 0.001) * 1.9);
    float v = smoothstep(0.92, 0.28, length(q));
    col *= mix(1.0, v, uVignette);

    float n = hash12(vUv * vec2(1920.0, 1080.0) + fract(uTime * 7.31) * 913.0) - 0.5;
    col += n * uGrain * (1.0 - 0.5 * luma);

    col *= 1.0 - uFade;
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

function material(fragmentShader: string, uniforms: Record<string, THREE.IUniform>): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
}

export interface QualityTier {
  name: string;
  msaa: number;
  pixelRatio: number;
  bloom: boolean;
  /** Size of the first bloom buffer relative to the picture. */
  bloomScale: number;
  shadowSize: number;
  softShadows: boolean;
  /** Lower bound of the resolution governor. */
  minScale: number;
  /** Frame time above which the governor lowers the resolution. */
  slowMs: number;
}

export const TIERS: Record<string, QualityTier> = {
  gpu: { name: "gpu", msaa: 4, pixelRatio: 1.5, bloom: true, bloomScale: 0.5, shadowSize: 2048, softShadows: true, minScale: 0.6, slowMs: 70 },
  software: { name: "software", msaa: 0, pixelRatio: 1, bloom: true, bloomScale: 0.25, shadowSize: 1024, softShadows: false, minScale: 0.6, slowMs: 120 },
};

/** Renderer wrapper handed to ThreeStage: it owns the HDR buffer, the bloom and the grade. */
export class Post {
  readonly renderer: THREE.WebGLRenderer;
  readonly tier: QualityTier;
  readonly bloom = { strength: 0.5, radius: 1, threshold: 1.6 };
  exposure = 1;
  readonly uniforms: Record<string, THREE.IUniform> = {
    uTime: { value: 0 },
    uAspect: { value: 2.39 },
    uFade: { value: 0 },
    uGrain: { value: 0.035 },
    uVignette: { value: 0.55 },
    uSat: { value: 1 },
    uTint: { value: new THREE.Vector3(1, 1, 1) },
    uScope: { value: 0 },
    uScopeR: { value: 0.46 },
    uReticle: { value: 1 },
    uFlash: { value: 0 },
  };
  private readonly sceneTarget: THREE.WebGLRenderTarget;
  /** [level 1, level 1 scratch, level 2, level 2 scratch] */
  private readonly levels: THREE.WebGLRenderTarget[] = [];
  private readonly bright: THREE.ShaderMaterial;
  private readonly blur: THREE.ShaderMaterial;
  private readonly grade: THREE.ShaderMaterial;
  private readonly quad: THREE.Mesh;
  private scale = 1;
  private basePixelRatio = 1;
  private width = 2;
  private height = 2;

  constructor(renderer: THREE.WebGLRenderer, tier: QualityTier) {
    this.renderer = renderer;
    this.tier = tier;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = tier.softShadows ? THREE.PCFSoftShadowMap : THREE.BasicShadowMap;

    this.sceneTarget = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: tier.msaa, depthBuffer: true });
    for (let i = 0; i < 4; i++) {
      this.levels.push(new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false }));
    }
    this.bright = material(BRIGHT, { tMap: { value: null }, uTexel: { value: new THREE.Vector2() }, uThreshold: { value: 0 }, uClamp: { value: 8 } });
    this.blur = material(BLUR, { tMap: { value: null }, uDir: { value: new THREE.Vector2() } });
    this.grade = material(GRADE, {
      tScene: { value: this.sceneTarget.texture },
      tBloomA: { value: this.levels[0]!.texture },
      tBloomB: { value: this.levels[2]!.texture },
      uBloom: { value: 0 },
      uExposure: { value: 1 },
      ...this.uniforms,
    });
    this.quad = new THREE.Mesh(TRIANGLE, this.grade);
    this.quad.frustumCulled = false;
  }

  /** Resolution scale chosen by the frame-time governor (1 = full). */
  setScale(scale: number): void {
    if (scale === this.scale) return;
    this.scale = scale;
    this.apply();
  }

  getScale(): number {
    return this.scale;
  }

  setPixelRatio(ratio: number): void {
    this.basePixelRatio = ratio;
    this.apply();
  }

  setSize(width: number, height: number): void {
    this.width = width;
    this.height = height;
    this.apply();
  }

  private apply(): void {
    const ratio = this.basePixelRatio * this.scale;
    const w = Math.max(2, Math.round(this.width * ratio));
    const h = Math.max(2, Math.round(this.height * ratio));
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(this.width, this.height, false);
    this.sceneTarget.setSize(w, h);
    const l1w = Math.max(2, Math.round(w * this.tier.bloomScale)), l1h = Math.max(2, Math.round(h * this.tier.bloomScale));
    const l2w = Math.max(2, Math.round(l1w / 2)), l2h = Math.max(2, Math.round(l1h / 2));
    this.levels[0]!.setSize(l1w, l1h);
    this.levels[1]!.setSize(l1w, l1h);
    this.levels[2]!.setSize(l2w, l2h);
    this.levels[3]!.setSize(l2w, l2h);
    this.uniforms.uAspect!.value = this.width / Math.max(1, this.height);
  }

  private draw(mat: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null): void {
    this.quad.material = mat;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.quad, ORTHO);
  }

  render(scene: THREE.Scene, camera: THREE.Camera): void {
    const r = this.renderer;
    r.setRenderTarget(this.sceneTarget);
    r.render(scene, camera);

    const [a1, b1, a2, b2] = this.levels as [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget, THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];
    const bu = this.bright.uniforms;
    const lu = this.blur.uniforms;
    const bloomOn = this.tier.bloom && this.bloom.strength > 0.001;
    if (bloomOn) {
      // level 1: bright-pass from the picture, then a separable blur
      bu.tMap!.value = this.sceneTarget.texture;
      (bu.uTexel!.value as THREE.Vector2).set(1 / this.sceneTarget.width, 1 / this.sceneTarget.height);
      bu.uThreshold!.value = this.bloom.threshold;
      bu.uClamp!.value = 8;
      this.draw(this.bright, a1);
      lu.tMap!.value = a1.texture;
      (lu.uDir!.value as THREE.Vector2).set(this.bloom.radius / a1.width, 0);
      this.draw(this.blur, b1);
      lu.tMap!.value = b1.texture;
      (lu.uDir!.value as THREE.Vector2).set(0, this.bloom.radius / a1.height);
      this.draw(this.blur, a1);
      // level 2: half again, blurred again, for the wide soft halo
      bu.tMap!.value = a1.texture;
      (bu.uTexel!.value as THREE.Vector2).set(1 / a1.width, 1 / a1.height);
      bu.uThreshold!.value = 0;
      bu.uClamp!.value = 64;
      this.draw(this.bright, a2);
      lu.tMap!.value = a2.texture;
      (lu.uDir!.value as THREE.Vector2).set(this.bloom.radius / a2.width, 0);
      this.draw(this.blur, b2);
      lu.tMap!.value = b2.texture;
      (lu.uDir!.value as THREE.Vector2).set(0, this.bloom.radius / a2.height);
      this.draw(this.blur, a2);
    }

    const gu = this.grade.uniforms;
    gu.uBloom!.value = bloomOn ? this.bloom.strength : 0;
    gu.uExposure!.value = this.exposure;
    this.draw(this.grade, null);
  }

  dispose(): void {
    this.sceneTarget.dispose();
    for (const level of this.levels) level.dispose();
    this.bright.dispose();
    this.blur.dispose();
    this.grade.dispose();
  }
}
