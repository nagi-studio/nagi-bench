import * as THREE from "three";
import { voxelSphere } from "@agentbench/voxel-kit";
import { fbm, glyphGeometry, hash, noise3 } from "./vox";

/* ---------- overlay: vignette, grain, fades, rifle scope --------------------- */

export class Overlay {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 10);
  readonly u = {
    fade: { value: 0 }, fadeColor: { value: new THREE.Color(0, 0, 0) }, time: { value: 0 }, aspect: { value: 2.35 },
    vignette: { value: 0.55 }, scope: { value: 0 }, jitter: { value: new THREE.Vector2() },
  };
  readonly photo: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  readonly credit: THREE.Mesh;
  constructor(photoTexture: THREE.Texture) {
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false, uniforms: this.u,
      vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `varying vec2 v;uniform float fade,time,aspect,vignette,scope;uniform vec3 fadeColor;uniform vec2 jitter;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+time*7.13)*43758.5453);}
      void over(inout vec4 a,vec3 c,float k){a.rgb=mix(a.rgb,c,k);a.a=a.a+k*(1.-a.a);}
      void main(){
        vec2 p=(v-.5)*vec2(aspect,1.);
        vec4 o=vec4(0.);
        float g=h(floor(gl_FragCoord.xy*.5));
        float ga=abs(g-.5)*.075;o=vec4(vec3(step(.5,g)*.7*ga),ga);
        float vg=smoothstep(.42,1.32,length(p*vec2(.82,1.12)));
        over(o,vec3(0.),vg*vignette);
        if(scope>.5){
          vec2 q=p-jitter;float r=length(q);float px=.0026;
          float line=0.;
          float ax=abs(q.x),ay=abs(q.y);
          if((ay<px&&ax>.012)||(ax<px&&ay>.012))line=.85;
          if((ay<px*3.&&ax>.24)||(ax<px*3.&&ay>.24))line=1.;
          if(ay<.011&&ax<.24&&abs(fract(ax/.05+.5)-.5)<.035)line=.85;
          if(ax<.011&&ay<.24&&abs(fract(ay/.05+.5)-.5)<.035)line=.85;
          over(o,vec3(.01,.015,.02),line*step(r,.47));
          if(ax<px*1.5&&ay<px*1.5)over(o,vec3(1.,.16,.08),1.);
          over(o,vec3(.004,.006,.01),smoothstep(.36,.47,r));
          float rim=smoothstep(.012,.0,abs(r-.476));
          over(o,vec3(.05,.07,.09),rim*.8);
        }
        over(o,fadeColor,fade);
        gl_FragColor=vec4(o.rgb,o.a);
      }`,
    }));
    quad.frustumCulled = false;
    quad.renderOrder = 10;
    this.scene.add(quad);
    this.photo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), photoMaterial(photoTexture));
    this.photo.position.z = -1;
    this.photo.visible = false;
    this.scene.add(this.photo);
    this.credit = new THREE.Mesh(glyphGeometry("credit", 0.0032), new THREE.MeshBasicMaterial({ color: 0xc9b89c, transparent: true, depthTest: false }));
    this.credit.position.z = -2;
    this.credit.visible = false;
    this.credit.renderOrder = 5;
    this.scene.add(this.credit);
  }
  reset(time: number, aspect: number): void {
    const u = this.u;
    u.fade.value = 0;
    u.fadeColor.value.setRGB(0, 0, 0);
    u.time.value = Math.floor(time * 12) % 97;
    u.aspect.value = aspect;
    u.vignette.value = 0.55;
    u.scope.value = 0;
    u.jitter.value.set(0, 0);
    this.photo.visible = false;
    this.credit.visible = false;
    this.camera.left = -aspect / 2; this.camera.right = aspect / 2; this.camera.top = 0.5; this.camera.bottom = -0.5;
    this.camera.updateProjectionMatrix();
  }
  fade(k: number, hex = 0x000000): void {
    this.u.fade.value = Math.min(1, Math.max(0, k));
    this.u.fadeColor.value.setHex(hex, THREE.LinearSRGBColorSpace);
  }
}

/** The group portrait: monochrome print with a pale border. */
export function photoMaterial(tex: THREE.Texture, light = 1): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: tex }, light: { value: light }, ratio: { value: 1.78 }, opacity: { value: 1 } },
    vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 v;uniform sampler2D map;uniform float light,ratio;
    void main(){vec2 b=vec2(.022,.022*ratio);vec3 c;
      if(v.x<b.x||v.x>1.-b.x||v.y<b.y||v.y>1.-b.y*1.0)c=vec3(.86,.83,.76);
      else{vec3 t=texture2D(map,(v-b)/(1.-2.*b)).rgb;t=t/(t+.35)*1.25;float g=dot(t,vec3(.4,.45,.15));c=mix(vec3(.02,.022,.03),vec3(.95,.9,.8),pow(clamp(g,0.,1.),.75));}
      gl_FragColor=vec4(c*light,1.);}`,
  });
}

/* ---------- sky --------------------------------------------------------------- */

export function starfield(count: number, radius: number, seed = 1, size = 2): THREE.Points {
  const pos: number[] = [], col: number[] = [];
  for (let i = 0; i < count; i++) {
    const y = hash(i, seed, 1) * 2 - 1, a = hash(i, seed, 2) * Math.PI * 2, r = Math.sqrt(1 - y * y);
    pos.push(Math.cos(a) * r * radius, y * radius, Math.sin(a) * r * radius);
    const m = Math.pow(hash(i, seed, 3), 5) * 0.95 + 0.1, w = hash(i, seed, 4);
    col.push(m * (0.75 + w * 0.3), m * 0.88, m * (1.12 - w * 0.35));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true, depthWrite: false, toneMapped: false, transparent: true, blending: THREE.AdditiveBlending }));
  p.frustumCulled = false;
  return p;
}

/** The planet is only ever seen from one place: keep just the faces turned that way. */
function nearSide(geo: THREE.BufferGeometry, turn: THREE.Euler, dir: THREE.Vector3): THREE.BufferGeometry {
  const back = dir.clone().negate().applyQuaternion(new THREE.Quaternion().setFromEuler(turn).invert());
  const P = geo.attributes.position as THREE.BufferAttribute, N = geo.attributes.normal as THREE.BufferAttribute, src = geo.index!.array;
  const n = new THREE.Vector3(), p = new THREE.Vector3(), keep: number[] = [];
  for (let f = 0; f < src.length; f += 6) {
    const i = src[f]!;
    if (n.fromBufferAttribute(N, i).dot(back) < -0.36 || p.fromBufferAttribute(P, i).normalize().dot(back) < 0.05) continue;
    for (let q = 0; q < 6; q++) keep.push(src[f + q]!);
  }
  const out = new THREE.BufferGeometry();
  for (const name of ["position", "normal", "color"]) out.setAttribute(name, geo.attributes[name]!);
  out.setIndex(keep);
  out.boundingSphere = geo.boundingSphere;
  return out;
}

const EARTH_VOX = 46;
/** Unit-voxel planet, meshed once and shared by both skies. */
let earthCache: THREE.BufferGeometry | null = null;

export class EarthSky {
  readonly root = new THREE.Group();
  readonly u = { sunDir: { value: new THREE.Vector3(1, 0, 0) }, fade: { value: 1 } };
  private readonly sun: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly halo: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly limb: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  readonly earth: THREE.Mesh;
  readonly stars: THREE.Points;
  private readonly R: number;
  readonly sunPos = new THREE.Vector3();
  constructor(readonly dir: THREE.Vector3, private readonly sunSide: THREE.Vector3, readonly dist = 400, angular = 0.27) {
    dir.normalize();
    this.R = Math.sin(angular) * dist;
    const v = this.R / EARTH_VOX;
    const c = EARTH_VOX;
    const geo = (earthCache ??= voxelSphere(EARTH_VOX, (x, y, z, d) => {
      if (d < 0.95) return 0x10253d;
      const nx = (x + 0.5 - c) / c, ny = (y + 0.5 - c) / c, nz = (z + 0.5 - c) / c;
      const cloud = fbm(nx * 3.1 + 7, ny * 6.2, nz * 3.1 + 2, 4);
      if (cloud > 0.592) return cloud > 0.64 ? 0xf2f4f6 : 0xb9c6cf;
      const land = fbm(nx * 1.7 + 3.4, ny * 1.7 + 9, nz * 1.7 + 1.2, 4);
      if (land > 0.535) {
        if (Math.abs(ny) > 0.82) return 0xe4ecef;
        const dry = noise3(nx * 4 + 20, ny * 4, nz * 4);
        return dry > 0.56 ? 0x9a7d4e : land > 0.6 ? 0x50633a : 0x3f6a44;
      }
      return land > 0.5 ? 0x1f5f80 : 0x123f68;
    }, { voxel: 1 }));
    this.earth = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      uniforms: this.u, vertexColors: true,
      vertexShader: `varying vec3 vC,vN,vW,vF;void main(){vC=color;vF=normal;vN=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*vN);vF=normalize(mat3(modelMatrix)*normal);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `varying vec3 vC,vN,vW,vF;uniform vec3 sunDir;uniform float fade;
      float h(vec3 p){return fract(sin(dot(floor(p),vec3(12.98,78.23,37.71)))*43758.54);}
      void main(){vec3 n=normalize(vN+vF*.09);float d=dot(n,sunDir);vec3 V=normalize(cameraPosition-vW);
        float day=smoothstep(-.06,.42,d);float tw=exp(-pow((d-.02)*6.5,2.));
        float sea=step(vC.r*2.2,vC.b);
        vec3 c=vC*(day*vec3(1.25,1.18,1.1)+tw*vec3(1.7,.62,.3)+vec3(.022,.034,.07));
        float sp=pow(max(dot(reflect(-sunDir,normalize(vN)),V),0.),9.);
        c+=sea*sp*vec3(1.5,.62,.24)*smoothstep(-.1,.12,d)*.8;
        float fr=pow(1.-max(dot(normalize(vN),V),0.),3.);
        c+=fr*smoothstep(-.34,.3,d)*mix(vec3(.95,.38,.16),vec3(.25,.5,1.),smoothstep(-.02,.4,d))*.75;
        c+=fr*vec3(.015,.035,.08);
        float city=step(.955,h(vW*.55))*step(.25,vC.r)*step(vC.b,.16)*(1.-smoothstep(-.25,-.03,d));
        c+=city*vec3(1.,.55,.2)*.5;
        gl_FragColor=vec4(c*fade,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    }));
    this.earth.geometry = nearSide(geo, new THREE.Euler(0.35, 2.1, 0.12), dir);
    this.earth.scale.setScalar(v);
    this.earth.position.copy(dir).multiplyScalar(dist);
    this.earth.rotation.set(0.35, 2.1, 0.12);
    const glowMat = (frag: string, depthTest: boolean, extra: Record<string, THREE.IUniform> = {}) => new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest, blending: THREE.AdditiveBlending,
      uniforms: { k: { value: 1 }, warm: { value: 0 }, ...extra },
      vertexShader: "varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 v;uniform float k,warm;${frag}`,
    });
    // The solar disc: a stepped square-cornered disc, so the sun belongs to the same world.
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), glowMat("void main(){vec2 q=(floor(v*7.)+.5)/7.;float r=length(q);if(r>1.)discard;gl_FragColor=vec4(mix(vec3(1.6,1.5,1.3),vec3(1.7,.95,.42),warm)*k,1.);}", true));
    this.halo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), glowMat("void main(){vec2 q=(floor(v*46.)+.5)/46.;float r=length(q);float a=exp(-r*5.2)*.95+exp(-r*17.)*1.1;a+=exp(-abs(q.y)*70.)*exp(-abs(q.x)*3.4)*.4;a*=smoothstep(1.,.55,r);gl_FragColor=vec4(mix(vec3(1.,.8,.58),vec3(1.,.45,.16),warm)*a*k,1.);}", false));
    this.limb = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), glowMat(`uniform vec2 side;uniform float tight;void main(){vec2 q=(floor(v*70.)+.5)/70.;float r=length(q)*1.3;if(r<.955)discard;float a=max(dot(normalize(q),side)*.5+.5,0.);
      float e=exp(-(r-.985)*34.);float s=pow(a,tight);vec3 c=mix(vec3(.12,.3,.75),vec3(1.4,.5,.16),smoothstep(.55,1.,s));gl_FragColor=vec4(c*min(e,1.2)*(s*1.25+.05)*k,1.);}`, true, { side: { value: new THREE.Vector2(1, 0) }, tight: { value: 4 } }));
    this.limb.scale.setScalar(this.R * 1.3);
    this.limb.position.copy(this.earth.position);
    this.halo.renderOrder = 4;
    this.limb.renderOrder = 2;
    this.sun.renderOrder = 1;
    this.stars = starfield(1500, 1500, 3, 2);
    this.root.add(this.stars, this.sun, this.limb, this.earth, this.halo);
  }
  /** Solar elevation above the limb: >1 clear of it, 0 half sunk, -1 gone. */
  set(elevation: number, camera: THREE.Camera): void {
    const side = this.sunSide.clone().addScaledVector(this.dir, -this.sunSide.dot(this.dir)).normalize();
    const D = this.dist * 1.6;
    const sunR = this.R * 1.6 * 0.105;
    const offset = this.R * 1.6 * 1.004 + elevation * sunR;
    this.sunPos.copy(this.dir).multiplyScalar(D).addScaledVector(side, offset);
    this.sun.position.copy(this.sunPos);
    this.sun.scale.setScalar(sunR);
    this.halo.position.copy(this.sunPos);
    this.halo.scale.setScalar(this.R * 2.5);
    this.sun.quaternion.copy(camera.quaternion);
    this.halo.quaternion.copy(camera.quaternion);
    this.limb.quaternion.copy(camera.quaternion);
    const warm = 1 - THREE.MathUtils.smoothstep(elevation, -0.4, 2.2);
    const vis = THREE.MathUtils.smoothstep(elevation, -1.25, 0.9);
    this.sun.material.uniforms.warm!.value = warm;
    this.halo.material.uniforms.warm!.value = warm;
    this.halo.material.uniforms.k!.value = 0.12 + vis * 0.88;
    if (elevation < -1.05) this.halo.material.uniforms.k!.value = Math.max(0, 0.12 * (1 - (-1.05 - elevation) * 1.4));
    const inv = camera.quaternion.clone().invert();
    const s2 = side.clone().applyQuaternion(inv);
    (this.limb.material.uniforms.side!.value as THREE.Vector2).set(s2.x, s2.y).normalize();
    this.limb.material.uniforms.k!.value = 0.35 + 0.65 * THREE.MathUtils.smoothstep(elevation, -1.9, -0.2) ;
    this.limb.material.uniforms.tight!.value = 3 + (1 - vis) * 9;
    const a = THREE.MathUtils.mapLinear(elevation, 3, -1.2, 0.18, 0.92);
    this.u.sunDir.value.copy(side).multiplyScalar(Math.cos(a)).addScaledVector(this.dir, Math.sin(a)).normalize();
  }
}

/* ---------- block vapour ------------------------------------------------------- */

export interface Emitter {
  from: THREE.Vector3;
  dir: THREE.Vector3;
  start: number;
  stop: number;
  count: number;
  life: number;
  speed: number;
  spread: number;
  size: number;
  grow?: number;
  gravity?: number;
  color?: number;
  seed?: number;
  /** Moving source: returns the position at a birth time. */
  path?: (t: number, out: THREE.Vector3) => void;
}

/** Instanced cubes whose state is a pure function of time. */
export class Puffs {
  readonly mesh: THREE.InstancedMesh;
  private n = 0;
  private readonly m = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly e = new THREE.Euler();
  private readonly p = new THREE.Vector3();
  private readonly s = new THREE.Vector3();
  private readonly c = new THREE.Color();
  constructor(private readonly max: number, material: THREE.Material) {
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, max);
    this.mesh.frustumCulled = false;
    this.mesh.setColorAt(0, this.c);
    this.mesh.count = 0;
  }
  begin(): this { this.n = 0; return this; }
  emit(o: Emitter, t: number): this {
    const seed = o.seed ?? 0;
    this.c.setHex(o.color ?? 0xffffff);
    for (let i = 0; i < o.count && this.n < this.max; i++) {
      const born = o.start + ((o.stop - o.start) * i) / o.count;
      const age = t - born;
      if (age < 0 || age > o.life) continue;
      const k = age / o.life;
      const r = (j: number) => hash(i, seed, j) * 2 - 1;
      if (o.path) o.path(born, this.p); else this.p.copy(o.from);
      const v = o.speed * (0.55 + hash(i, seed, 9) * 0.6);
      this.p.x += (o.dir.x + r(1) * o.spread) * v * age;
      this.p.y += (o.dir.y + r(2) * o.spread) * v * age - (o.gravity ?? 0) * age * age * 0.5;
      this.p.z += (o.dir.z + r(3) * o.spread) * v * age;
      const size = o.size * (0.5 + hash(i, seed, 4)) * (1 + (o.grow ?? 0) * k) * Math.min(1, (1 - k) * 2.2);
      this.e.set(r(5) * 3 + age * r(6), r(7) * 3 + age, r(8) * 3);
      this.m.compose(this.p, this.q.setFromEuler(this.e), this.s.setScalar(size));
      this.mesh.setMatrixAt(this.n, this.m);
      this.mesh.setColorAt(this.n, this.c);
      this.n++;
    }
    return this;
  }
  end(): void {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}

/** Additive soft-stepped glow card used for lamps, sparks and muzzle light. */
export function glowCard(hex: number, size: number, steps = 14): THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial> {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { c: { value: new THREE.Color(hex) }, k: { value: 1 }, n: { value: steps } },
    vertexShader: `varying vec2 v;void main(){v=uv*2.-1.;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);vec2 s=vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*(c+vec4(position.xy*s,0.,0.));}`,
    fragmentShader: `varying vec2 v;uniform vec3 c;uniform float k,n;void main(){vec2 q=(floor(v*n)+.5)/n;float r=length(q);float a=pow(max(1.-r,0.),2.6);gl_FragColor=vec4(c*a*k,1.);}`,
  }));
  m.renderOrder = 6;
  return m;
}
