// 水的屏幕空间融合（把刚体水珠画成连续的水）与最终合成。
import * as THREE from 'three';
import { L } from '../layout.js';

const FS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';

export function createPost(renderer, camera, maxBalls, Q) {
  const mk = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...o });
  const rtScene = mk({ depthBuffer: true, samples: Q.msaa });
  rtScene.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  const rtFluid = mk();

  // ---- 水珠飞溅面片 ----
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  const aP = new THREE.InstancedBufferAttribute(new Float32Array(maxBalls * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const aV = new THREE.InstancedBufferAttribute(new Float32Array(maxBalls * 3), 3).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('aP', aP); geo.setAttribute('aV', aV);
  geo.instanceCount = 0;
  const near = { value: camera.near }, far = { value: camera.far };
  const splat = new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation,
    uniforms: { tD: { value: null }, uRes: { value: new THREE.Vector2() }, uR: { value: L.BALL_R * 2.05 }, near, far },
    vertexShader: `attribute vec3 aP; attribute vec3 aV; uniform float uR; varying vec2 vQ; varying float vZ;
      void main(){ vec4 c=viewMatrix*vec4(aP,1.); vec3 v=(viewMatrix*vec4(aV,0.)).xyz;
        float sp=length(v.xy); vec2 d=sp>1e-3? v.xy/sp : vec2(1.,0.); vec2 n=vec2(-d.y,d.x);
        float st=min(sp*.024,.10); vQ=position.xy; vZ=-c.z;
        float thin=1.-min(sp*.045,.28);
        c.xy += d*position.x*(uR+st) + n*position.y*uR*thin; gl_Position=projectionMatrix*c; }`,
    fragmentShader: `uniform sampler2D tD; uniform vec2 uRes; uniform float near,far; varying vec2 vQ; varying float vZ;
      void main(){ float r=dot(vQ,vQ); if(r>1.) discard;
        float d=texture2D(tD,gl_FragCoord.xy/uRes).x; float z=near*far/(far-d*(far-near));
        if(z<vZ-.045) discard;
        float w=(1.-r); w*=w; gl_FragColor=vec4(w,w*vZ,0.,w); }`,
  });
  const splats = new THREE.Mesh(geo, splat); splats.frustumCulled = false;
  const sFluid = new THREE.Scene(); sFluid.add(splats);

  // ---- 合成 ----
  const comp = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, defines: Q.ao ? { FINE: 1 } : {},
    uniforms: {
      tC: { value: null }, tD: { value: null }, tF: { value: null }, px: { value: new THREE.Vector2() }, fpx: { value: new THREE.Vector2() },
      uAspect: { value: 1.78 }, uFocus: { value: 6 }, uDof: { value: 0 }, near, far, uFade: { value: 0 }, uT: { value: 0 }, uTan: { value: 0.4 }, uAO: { value: Q.ao }, uHaze: { value: 0 },
    },
    vertexShader: FS,
    fragmentShader: `varying vec2 vUv; uniform sampler2D tC,tD,tF; uniform vec2 px,fpx; uniform float uAspect,uFocus,uDof,near,far,uFade,uT,uTan,uAO,uHaze;
      float lin(float d){ return near*far/(far-d*(far-near)); }
      float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
      float hh(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      vec3 tone(vec3 c){ // Khronos neutral
        float x=min(c.r,min(c.g,c.b)); float o=x<.08? x-6.25*x*x : .04; c-=o; float p=max(c.r,max(c.g,c.b));
        const float s=.76; if(p<s) return c; float d=1.-s; float np=1.-d*d/(p+d-s); c*=np/p; float g=1.-1./(.15*(p-np)+1.); return mix(c,vec3(np),g); }
      vec4 fl(vec2 u){ return texture2D(tF,u); }
      void main(){
        float z=lin(texture2D(tD,vUv).x);
        // 景深：小圆盘采样
        vec3 col; float coc=clamp(abs(z-uFocus)/uFocus-.14,0.,1.)*uDof;
        float a0=hs(gl_FragCoord.xy)*6.2831853;
        if(coc>.03){ vec3 s=texture2D(tC,vUv).rgb; float w=1.;
          for(int i=0;i<12;i++){ float f=(float(i)+.5)/12.; float r=sqrt(f)*coc*.0085, a=a0+float(i)*2.39996; vec2 u=vUv+vec2(cos(a),sin(a)*uAspect)*r;
            float zz=lin(texture2D(tD,u).x); float cc=clamp(abs(zz-uFocus)/uFocus-.14,0.,1.)*uDof; float ww=(zz<z-.1? smoothstep(0.,.2,cc):1.); s+=texture2D(tC,u).rgb*ww; w+=ww; }
          col=s/w; } else col=texture2D(tC,vUv).rgb;
        // 接触阴影（轻量 AO）
        if(uAO>.5 && z<30.){ float occ=0.; float R=.20/(z*uTan*2.); R=min(R,.09);
          for(int i=0;i<10;i++){ float f=(float(i)+.6)/10.; float a=a0+float(i)*2.39996; vec2 u=vUv+vec2(cos(a)/uAspect,sin(a))*R*f; float dz=z-lin(texture2D(tD,u).x);
            occ+=smoothstep(.012,.06,dz)*(1.-smoothstep(.22,.5,dz)); }
          col*=1.-.62*pow(occ/10.,1.1); }
        // 留白：主体之后的东西退进绢色里
        if(uHaze>.01){ float hz=smoothstep(uFocus+.55,uFocus+3.2,z)*(1.-smoothstep(30.,45.,z));
          #ifdef FINE
          for(int i=0;i<4;i++){ vec2 o=vec2(i<2? float(i*2-1):0., i<2? 0.:float(i*2-5)); float zz=lin(texture2D(tD,vUv+o*px).x); hz+=smoothstep(uFocus+.55,uFocus+3.2,zz)*(1.-smoothstep(30.,45.,zz)); } hz*=.2;
          #endif
          col=mix(col,vec3(.80,.755,.63),uHaze*hz); }
        // 水
        vec4 f=fl(vUv); float D=f.r;
        if(D>.05){
          float al=smoothstep(.20,.34,D);
          vec2 e=fpx*1.5; float gx=fl(vUv+vec2(e.x,0.)).r-fl(vUv-vec2(e.x,0.)).r, gy=fl(vUv+vec2(0.,e.y)).r-fl(vUv-vec2(0.,e.y)).r;
          float zf=f.g/max(f.r,1e-4);
          float sc=zf*uTan*2.; // 画面高度对应米数
          vec2 g=vec2(gx,gy)/(1.+D*.35)*.030/(sc*e.y*2.)*1.1;
          vec3 n=normalize(vec3(-g,1.));
          vec3 bg=texture2D(tC,vUv+n.xy*.012*vec2(1./uAspect,1.)).rgb;
          float th=clamp(D*.42,0.,1.6);
          vec3 body=mix(vec3(.10,.50,.70),vec3(.035,.24,.46),clamp(th*.7,0.,1.));
          vec3 c=mix(bg*exp(-vec3(1.6,.42,.22)*th),body,clamp(.40+th*.32,0.,.86));
          float fr=pow(1.-n.z,2.2); c+=vec3(.75,.92,1.)*fr*.55;
          vec3 l=normalize(vec3(.35,.75,.55)); c+=vec3(1.)*pow(max(dot(n,l),0.),42.)*.9; c+=vec3(.5,.8,.95)*max(dot(n,l),0.)*.10;
          col=mix(col,c,al);
        }
        col=tone(col*1.04);
        vec2 q=(vUv-.5)*vec2(uAspect/1.78,1.); float vg=smoothstep(.36,.95,length(q)*1.18);
        col=mix(col,col*vec3(.74,.62,.48),vg*.55);
        col*=1.+.022*(hh(gl_FragCoord.xy*.5)-.5);
        col=mix(col,vec3(.80,.70,.52),uFade);
        gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2)),1.);
      }`,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), comp); quad.frustumCulled = false;
  const sComp = new THREE.Scene(); sComp.add(quad);

  function setSize(w, h, pr) {
    const W = Math.max(4, Math.round(w * pr)), H = Math.max(4, Math.round(h * pr));
    rtScene.setSize(W, H);
    const s = Math.min(1, 900 / H);
    const FW = Math.round(W * s), FH = Math.round(H * s);
    rtFluid.setSize(FW, FH);
    splat.uniforms.uRes.value.set(FW, FH);
    comp.uniforms.px.value.set(1 / W, 1 / H); comp.uniforms.fpx.value.set(1 / FW, 1 / FH);
    comp.uniforms.uAspect.value = w / h;
  }
  function sync(sim, alpha) {
    let n = 0;
    for (const b of sim.balls) {
      if (!b.live) continue;
      aP.setXYZ(n, b.px + (b.x - b.px) * alpha, b.py + (b.y - b.py) * alpha, b.pz + (b.z - b.pz) * alpha);
      aV.setXYZ(n, b.vx, b.vy, b.vz); n++;
    }
    geo.instanceCount = n; aP.needsUpdate = aV.needsUpdate = true;
  }
  // 深度预通道：先只写深度，正式着色时每个像素基本只算一次（对软件渲染尤其划算）
  const pre = new THREE.MeshBasicMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 });
  const skip = [];
  function prepass(scene) {
    skip.length = 0;
    scene.traverseVisible((o) => { if (o.isMesh && (o.material.transparent || o.userData.noPre || Array.isArray(o.material) || o.material.isShaderMaterial)) skip.push(o); });
    for (const o of skip) o.visible = false;
    const env = scene.environment, au = renderer.shadowMap.needsUpdate; renderer.shadowMap.needsUpdate = false;
    scene.overrideMaterial = pre; renderer.render(scene, camera); scene.overrideMaterial = null;
    renderer.shadowMap.needsUpdate = au; scene.environment = env;
    for (const o of skip) o.visible = true;
  }
  function render(scene) {
    renderer.setRenderTarget(rtScene); renderer.clear();
    if (Q.pre) prepass(scene);
    renderer.render(scene, camera);
    splat.uniforms.tD.value = rtScene.depthTexture;
    renderer.setRenderTarget(rtFluid); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(sFluid, camera);
    renderer.setRenderTarget(null);
    const u = comp.uniforms;
    u.tC.value = rtScene.texture; u.tD.value = rtScene.depthTexture; u.tF.value = rtFluid.texture;
    u.uTan.value = Math.tan((camera.fov * Math.PI) / 360);
    renderer.render(sComp, camera);
  }
  return { setSize, sync, render, u: comp.uniforms };
}
