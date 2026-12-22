import * as THREE from "three";

/** 每帧由镜头重置的调色 / 后期参数。 */
const DEFAULTS = { fade: 1, flash: 0, red: 0, bloom: 0.55, sat: 1, vig: 0.9, grain: 0.035, exposure: 1, blur: 0 };
export const grade = { ...DEFAULTS, shadow: new THREE.Color(0, 0, 0), tint: new THREE.Color(1, 1, 1) };
export function resetGrade() {
  Object.assign(grade, DEFAULTS);
  grade.shadow.setRGB(0, 0, 0);
  grade.tint.setRGB(1, 1, 1);
}

const VS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
const mat = (fs: string, u: Record<string, any>) => new THREE.ShaderMaterial({
  vertexShader: VS, fragmentShader: fs, depthTest: false, depthWrite: false, toneMapped: false,
  uniforms: Object.fromEntries(Object.entries(u).map(([k, value]) => [k, { value }])),
});

/** 渲染器外壳：场景 → HDR 目标 → 两级泛光 → 调色、画幅、颗粒。交给 ThreeStage 当作普通 renderer 使用。 */
export class FilmRenderer {
  readonly domElement: HTMLCanvasElement;
  time = 0;
  private w = 1;
  private h = 1;
  private pr = 1;
  private q = 1;
  private rt = this.target(4);
  private a = [this.target(0), this.target(0)];
  private b = [this.target(0), this.target(0)];
  private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  private qs = new THREE.Scene();
  private qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private bright = mat(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float cut;
    vec3 s(vec2 o){ return min(texture2D(t,vUv+o*px).rgb,vec3(12.)); }
    void main(){ vec3 c=.25*(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)));
      float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(cut,cut+.6,l),1.); }`,
    { t: null, px: new THREE.Vector2(), cut: 0.9 });
  private blurM = mat(`varying vec2 vUv; uniform sampler2D t; uniform vec2 d;
    void main(){ vec3 c=texture2D(t,vUv).rgb*.2042;
      c+=(texture2D(t,vUv+d*1.407).rgb+texture2D(t,vUv-d*1.407).rgb)*.3040;
      c+=(texture2D(t,vUv+d*3.294).rgb+texture2D(t,vUv-d*3.294).rgb)*.0939; gl_FragColor=vec4(c,1.); }`,
    { t: null, d: new THREE.Vector2() });
  private comp = mat(`varying vec2 vUv; uniform sampler2D t,b0,b1;
    uniform float fade,flash,red,bloom,sat,vig,grain,exposure,blur,time,aspect; uniform vec3 shadow,tint; uniform vec2 res;
    float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+time*17.13)*43758.5453); }
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){
      vec2 c=vUv-.5; float bar=min(.5,.5*aspect/2.3);
      if(abs(c.y)>bar){ gl_FragColor=vec4(0.,0.,0.,1.); return; }
      vec2 e=vec2(c.x,c.y*.5/bar); float r=dot(e,e);
      vec2 ab=c*r*.006;
      vec3 s=vec3(texture2D(t,vUv+ab).r,texture2D(t,vUv).g,texture2D(t,vUv-ab).b);
      vec3 g0=texture2D(b0,vUv).rgb, g1=texture2D(b1,vUv).rgb;
      s=mix(s,g1+g0*.6,blur*.7);
      s+=(g0*.55+g1*.75)*bloom;
      s*=exposure*tint; s*=1.-vig*smoothstep(.06,.62,r)*.95;
      s=aces(s*.92+shadow);
      s=mix(vec3(dot(s,vec3(.2126,.7152,.0722))),s,sat);
      s+=vec3(.5,.02,.0)*red*(.35+r*1.8);
      s=mix(s,vec3(1.,.95,.88),flash); s*=fade;
      s=mix(12.92*s,1.055*pow(max(s,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,s));
      s+=(h(floor(vUv*res*.75))-.5)*grain*fade;
      gl_FragColor=vec4(s,1.); }`,
    { t: null, b0: null, b1: null, ...grade, time: 0, aspect: 1, res: new THREE.Vector2() });

  constructor(readonly gl: THREE.WebGLRenderer) {
    this.domElement = gl.domElement;
    // 没有独立显卡（软件光栅化）时，播放直接从最省的一档开始
    const ctx = gl.getContext(), ext = ctx.getExtension("WEBGL_debug_renderer_info");
    if (ext && /swiftshader|llvmpipe|software/i.test(String(ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL)))) this.level = 3;
    this.quad.frustumCulled = false;
    this.qs.add(this.quad);
  }

  private target(samples: number) {
    return new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples, depthBuffer: samples > 0, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  }
  setPixelRatio(r: number) { this.pr = r; }
  setSize(w: number, h: number) {
    this.w = w; this.h = h;
    this.gl.setPixelRatio(this.pr);
    this.gl.setSize(w, h, false);
    this.alloc();
  }
  private alloc() {
    const W = Math.max(8, Math.round(this.w * this.pr * this.q)), H = Math.max(8, Math.round(this.h * this.pr * this.q));
    this.rt.setSize(W, H);
    [4, 16].forEach((k, i) => {
      this.a[i].setSize(Math.ceil(W / k), Math.ceil(H / k));
      this.b[i].setSize(Math.ceil(W / k), Math.ceil(H / k));
    });
  }

  private acc = 0;
  private n = 0;
  private last = 0;
  private level = 0;
  private shown = 0;
  /** 播放中若长期掉帧，逐级降低内部分辨率并关闭多重采样；暂停时恢复全画质。只影响清晰度，不影响时间轴。 */
  tick(playing: boolean) {
    const now = performance.now(), dt = now - this.last;
    this.last = now;
    if (playing && dt < 1500) {
      this.acc += dt;
      if (++this.n >= 20) {
        if (this.acc / this.n > 42) this.level = Math.min(3, this.level + 1);
        this.acc = this.n = 0;
      }
    } else this.acc = this.n = 0;
    const want = playing ? this.level : 0;
    if (want === this.shown) return;
    this.shown = want;
    this.q = [1, 0.85, 0.65, 0.5][want];
    this.rt.dispose();
    this.rt.samples = want ? 0 : 4;
    this.alloc();
  }

  private pass(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null) {
    this.quad.material = m;
    this.gl.setRenderTarget(to);
    this.gl.render(this.qs, this.qc);
  }

  render(scene: unknown, camera: unknown) {
    this.gl.setRenderTarget(this.rt);
    this.gl.render(scene as THREE.Scene, camera as THREE.Camera);
    let src = this.rt.texture;
    for (let i = 0; i < 2; i++) {
      const W = this.a[i].width, H = this.a[i].height;
      this.bright.uniforms.t.value = src;
      this.bright.uniforms.cut.value = i ? -1 : 0.9;
      this.bright.uniforms.px.value.set(0.5 / W, 0.5 / H);
      this.pass(this.bright, this.a[i]);
      for (let k = 1; k < 3; k++) {
        this.blurM.uniforms.t.value = this.a[i].texture;
        this.blurM.uniforms.d.value.set(k / W, 0);
        this.pass(this.blurM, this.b[i]);
        this.blurM.uniforms.t.value = this.b[i].texture;
        this.blurM.uniforms.d.value.set(0, k / H);
        this.pass(this.blurM, this.a[i]);
      }
      src = this.a[i].texture;
    }
    const u = this.comp.uniforms;
    for (const k of Object.keys(grade)) u[k].value = (grade as any)[k];
    u.t.value = this.rt.texture;
    u.b0.value = this.a[0].texture;
    u.b1.value = this.a[1].texture;
    u.time.value = (Math.floor(this.time * 24) / 24) % 61;
    u.aspect.value = this.w / this.h;
    u.res.value.set(this.w, this.h);
    this.pass(this.comp, null);
  }
  dispose() { this.gl.dispose(); }
}
