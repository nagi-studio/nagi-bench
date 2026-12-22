import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";

function makeScopeTexture(): THREE.CanvasTexture {
  const s = 1024;
  const c = document.createElement("canvas");
  c.width = s; c.height = s;
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, s, s);
  const cx = s / 2, cy = s / 2, R = 452;
  // outer opaque black mask
  ctx.fillStyle = "#000";
  ctx.beginPath();
  ctx.rect(0, 0, s, s);
  ctx.closePath();
  ctx.moveTo(cx + R, cy);
  ctx.arc(cx, cy, R, 0, Math.PI * 2, true);
  ctx.closePath();
  ctx.fill("evenodd");

  // inner ring rim
  ctx.strokeStyle = "rgba(10,12,14,0.95)";
  ctx.lineWidth = 18;
  ctx.beginPath(); ctx.arc(cx, cy, R - 6, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(220,230,240,0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, cy, R - 18, 0, Math.PI * 2); ctx.stroke();

  // reticle: fine crosshair with mil-dots & drop stadia lines
  ctx.strokeStyle = "rgba(8,10,12,0.88)";
  ctx.fillStyle = "rgba(8,10,12,0.9)";
  ctx.lineWidth = 3;
  // horizontal thick-to-thin lines
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - R + 30, cy); ctx.lineTo(cx - 90, cy);
  ctx.moveTo(cx + 90, cy); ctx.lineTo(cx + R - 30, cy);
  ctx.stroke();
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx - 90, cy); ctx.lineTo(cx + 90, cy);
  ctx.stroke();
  // vertical
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy - R + 30); ctx.lineTo(cx, cy - 90);
  ctx.moveTo(cx, cy + 160); ctx.lineTo(cx, cy + R - 30);
  ctx.stroke();
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 90); ctx.lineTo(cx, cy + 160);
  ctx.stroke();

  // mil dots along axes
  for (let k = 1; k <= 5; k++) {
    const d = 44 * k;
    for (const sx of [-1, 1]) {
      ctx.beginPath(); ctx.arc(cx + sx * d, cy, 3.2, 0, Math.PI * 2); ctx.fill();
    }
  }
  for (let k = 1; k <= 4; k++) {
    ctx.beginPath(); ctx.arc(cx, cy + 44 * k, 3.4, 0, Math.PI * 2); ctx.fill();
  }
  // central aiming pip
  ctx.fillStyle = "rgba(180,40,30,0.85)";
  ctx.beginPath(); ctx.arc(cx, cy, 2.6, 0, Math.PI * 2); ctx.fill();

  // top magnification ticks & bottom range marks
  ctx.strokeStyle = "rgba(8,10,12,0.75)";
  ctx.lineWidth = 3;
  for (let k = -8; k <= 8; k++) {
    const x = cx + k * 36;
    const len = k % 4 === 0 ? 26 : 14;
    ctx.beginPath(); ctx.moveTo(x, cy - R + 24); ctx.lineTo(x, cy - R + 24 + len); ctx.stroke();
  }
  ctx.font = 'bold 22px "Noto Sans Mono", monospace';
  ctx.fillStyle = "rgba(20,24,28,0.75)";
  ctx.textAlign = "center";
  ctx.fillText("4×", cx - 110, cy - R + 70);
  ctx.fillText("500", cx + 110, cy - R + 70);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

function makeTitleTexture(): THREE.CanvasTexture {
  const w = 2048, h = 1024;
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, w, h);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // thin letterspaced main title (draw per character for wide tracking)
  const chars = "尘世之外".split("");
  ctx.font = '300 176px "Noto Serif CJK SC", "Songti SC", "SimSun", serif';
  const spacing = 212;
  const startX = w / 2 - (spacing * (chars.length - 1)) / 2;
  ctx.fillStyle = "#ece3cf";
  chars.forEach((ch, i) => ctx.fillText(ch, startX + i * spacing, h * 0.44));
  // fine divider line
  ctx.fillStyle = "rgba(210,180,120,0.65)";
  ctx.fillRect(w / 2 - 140, h * 0.62, 280, 2);
  ctx.font = '400 38px "Noto Sans CJK SC", sans-serif';
  ctx.fillStyle = "rgba(226,212,182,0.72)";
  const en = "B E Y O N D   T H E   M O R T A L   W O R L D";
  ctx.fillText(en, w / 2, h * 0.68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

function makeCreditTexture(): THREE.CanvasTexture {
  const w = 2048, h = 1024;
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, w, h);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const chars = "尘世之外".split("");
  ctx.font = '300 152px "Noto Serif CJK SC", "Songti SC", "SimSun", serif';
  const spacing = 192;
  const startX = w / 2 - (spacing * (chars.length - 1)) / 2;
  ctx.fillStyle = "#e8decb";
  chars.forEach((ch, i) => ctx.fillText(ch, startX + i * spacing, h * 0.42));
  ctx.fillStyle = "rgba(200,175,125,0.45)";
  ctx.fillRect(w / 2 - 90, h * 0.59, 180, 2);
  ctx.font = '400 32px "Noto Serif CJK SC", "Songti SC", serif';
  ctx.fillStyle = "rgba(206,196,178,0.72)";
  ctx.fillText("叙事意象改编自刘慈欣《三体Ⅱ·黑暗森林》", w / 2, h * 0.66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

const FilmOverlayShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uFade: { value: 0 },
    uVignette: { value: 0.36 },
    uGrain: { value: 0.028 },
    uContrast: { value: 1.04 },
    uTint: { value: new THREE.Color(1, 1, 1) },
    uScope: { value: null },
    uScopeAlpha: { value: 0 },
    uTitle: { value: null },
    uTitleAlpha: { value: 0 },
    uCredit: { value: null },
    uCreditAlpha: { value: 0 },
    uCircleAlpha: { value: 0 },
    uIris: { value: 0 },
    uRes: { value: null },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform sampler2D uScope;
    uniform sampler2D uTitle;
    uniform sampler2D uCredit;
    uniform vec2 uRes;
    uniform float uTime, uFade, uVignette, uGrain, uContrast, uScopeAlpha, uTitleAlpha, uCreditAlpha, uCircleAlpha, uIris;
    uniform vec3 uTint;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec4 src = texture2D(tDiffuse, vUv);
      vec3 col = src.rgb;

      // gentle contrast & colour tint
      col = (col - 0.5) * uContrast + 0.5;
      col *= uTint;

      // vignette
      vec2 q = vUv - 0.5;
      q.x *= 1.25;
      float v = smoothstep(0.85, 0.22, length(q));
      col *= mix(1.0 - uVignette, 1.0, v);

      // film grain (frame-quantized at 24fps for determinism & cinema feel)
      float ft = floor(uTime * 24.0);
      float g = hash12(gl_FragCoord.xy + vec2(ft * 13.7, ft * 7.3)) - 0.5;
      col += g * uGrain;

      // microscope simple circular vignette (aspect-correct pixels)
      if (uCircleAlpha > 0.001) {
        vec2 dpx = (vUv - 0.5) * uRes;
        float rad = length(dpx) / (0.45 * min(uRes.x, uRes.y));
        float mask = smoothstep(0.92, 1.04, rad);
        col = mix(col, vec3(0.0), mask * uCircleAlpha);
      }

      // scope reticle overlay (aspect-correct circular projection)
      if (uScopeAlpha > 0.001) {
        float minRes = min(uRes.x, uRes.y);
        vec2 offsetPx = (vUv - 0.5) * uRes;
        vec2 tuv = vec2(0.5) + offsetPx * (452.0 / (0.45 * minRes)) / 1024.0;
        vec4 sc = vec4(0.0);
        if (tuv.x >= 0.0 && tuv.x <= 1.0 && tuv.y >= 0.0 && tuv.y <= 1.0) {
          sc = texture2D(uScope, tuv);
        } else {
          sc = vec4(0.0, 0.0, 0.0, 1.0);
        }
        col = mix(col, sc.rgb, sc.a * uScopeAlpha);
      }

      // prologue title overlay
      if (uTitleAlpha > 0.001) {
        vec4 t1 = texture2D(uTitle, vUv);
        col = mix(col, t1.rgb, t1.a * uTitleAlpha);
      }

      // end credit overlay
      if (uCreditAlpha > 0.001) {
        vec4 t2 = texture2D(uCredit, vUv);
        col = mix(col, t2.rgb, t2.a * uCreditAlpha);
      }

      // noir iris-out (uIris 0 = open, 1 = fully closed)
      if (uIris > 0.001) {
        vec2 dpx = (vUv - 0.5) * uRes;
        float r = length(dpx) / (0.62 * min(uRes.x, uRes.y));
        float openR = (1.0 - uIris) * 1.25;
        float m = smoothstep(openR, openR + 0.035, r);
        col = mix(col, vec3(0.0), m);
      }

      // fade to black
      col *= (1.0 - uFade);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};

export interface PostState {
  fade: number;
  vignette: number;
  grain: number;
  contrast: number;
  tint: THREE.Color;
  scopeAlpha: number;
  titleAlpha: number;
  creditAlpha: number;
  circleAlpha: number;
  iris: number;
}

export interface PostPipeline {
  composer: EffectComposer;
  render: (time: number) => void;
  setSize: (w: number, h: number) => void;
  apply: (s: Partial<PostState>) => void;
  bloom: UnrealBloomPass;
}

export function createPost(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): PostPipeline {
  const size = renderer.getSize(new THREE.Vector2());
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(Math.max(1, size.x), Math.max(1, size.y)), 0.36, 0.62, 0.88);
  composer.addPass(bloom);
  const output = new OutputPass();
  composer.addPass(output);

  const film = new ShaderPass(FilmOverlayShader as any);
  film.uniforms.uScope.value = makeScopeTexture();
  film.uniforms.uTitle.value = makeTitleTexture();
  film.uniforms.uCredit.value = makeCreditTexture();
  composer.addPass(film);

  const state: PostState = {
    fade: 0,
    vignette: 0.34,
    grain: 0.022,
    contrast: 1.04,
    tint: new THREE.Color(1, 1, 1),
    scopeAlpha: 0,
    titleAlpha: 0,
    creditAlpha: 0,
    circleAlpha: 0,
    iris: 0,
  };
  film.uniforms.uRes.value = new THREE.Vector2(size.x, size.y);

  const apply = (s: Partial<PostState>) => {
    Object.assign(state, s);
  };

  const render = (time: number) => {
    film.uniforms.uTime.value = time;
    film.uniforms.uFade.value = state.fade;
    film.uniforms.uVignette.value = state.vignette;
    film.uniforms.uGrain.value = state.grain;
    film.uniforms.uContrast.value = state.contrast;
    film.uniforms.uTint.value.copy(state.tint);
    film.uniforms.uScopeAlpha.value = state.scopeAlpha;
    film.uniforms.uTitleAlpha.value = state.titleAlpha;
    film.uniforms.uCreditAlpha.value = state.creditAlpha;
    film.uniforms.uCircleAlpha.value = state.circleAlpha;
    film.uniforms.uIris.value = state.iris;
    composer.render();
  };

  const setSize = (w: number, h: number) => {
    composer.setSize(w, h);
    (film.uniforms.uRes.value as THREE.Vector2).set(w, h);
  };

  return { composer, render, setSize, apply, bloom };
}
