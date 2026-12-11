import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { TAU,PI } from './physics.js'
const {cos,sin}=Math
const vec=T.Vector3
export let lightMode=false
export const X=PI/2
export const C={
  bronze: [0xaa5b28,1], brass:[0xd2903d,1],gilt:[0xf4bb57,1], light:[0xffdc8a,1],
  old:[0x70402a,.8], dark:[0x352229,.48], iron:[0x23343e,.6], pewter:[0x5b7375,.7],
  oak:[0x944629,-1], rose:[0x692927,-1],cedar:[0xbc6534,-1], blackwood:[0x391e20,-1],
  red:[0xb62d1b,-.65], redlit:[0xe04a21,-.35], jade:[0x11605b,.45],
  blue:[0x125065,.33], deep:[0x0d303f,.24],tile:[0x176074,.34],green:[0x278174,.24],
  rock:[0x55616a,-.16],marble:[0x899697,-.15], ivory:[0xffdf9e,.12],
  water:[0x1acede,2],foam:[0x95fff9,2],aqua:[0x0097b3,2],
  glow:[0xffcd69,3], pearl:[0xfff0c2,3], ink:[0x130e17,0]
}
export function rng(seed=1){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
export function group(p,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  let g=new T.Group()
  g.position.set(x,y,z);g.rotation.set(rx,ry,rz);p.add(g);return g
}
// Build shapes in local joint frames and bake their transforms into a single
// indexed buffer per body, including grain orientation and alloy attributes.
const cache=new Map()
function cached(k,f){ if(!cache.has(k))cache.set(k,f());return cache.get(k) }
function shape(p,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  let o=group(p,x,y,z,rx,ry,rz)
  o.geo=geo;o.paint=m
  return o
}
export function box(p,m,x,y,z,w,h,d,b=0,rz=0,ry=0,rx=0){
  if(lightMode)b=0
  let geo=b?cached('b'+[w,h,d,b],()=>new RoundedBoxGeometry(w,h,d,1,b)):
    cached('box',()=>new T.BoxGeometry(1,1,1))
  let o=shape(p,geo,m,x,y,z,rx,ry,rz)
  if(!b)o.scale.set(w,h,d)
  return o
}
export function cyl(p,m,x,y,z,r,h,axis='y',n=24,rt=r){
  if(lightMode)n=Math.max(6,Math.ceil(.62*n))
  const geo=cached('c'+[n,rt/r],()=>new T.CylinderGeometry(rt/r,1,1,n))
  let o=shape(p,geo,m,x,y,z,axis==='z'?X:0,0,axis==='x'?X:0)
  o.scale.set(r,h,r)
  return o
}
export function orb(p,m,x,y,z,r,ry=r,rz=r,n=12){
  if(lightMode)n=r<.052?5:Math.max(7,Math.floor(n*.8))
  let o=shape(p,cached('s'+n,()=>new T.SphereGeometry(1,n,Math.max(3,n/2))),m,x,y,z)
  o.scale.set(r,ry,rz);return o
}
export function ring(p,m,x,y,z,r,t,axis='z',n=48,n2=7){
  if(lightMode){n2=4;n=Math.max(10,Math.ceil(n*.58))}
  const geo=cached('t'+[r,t,n,n2],()=>new T.TorusGeometry(r,t,n2,n))
  return shape(p,geo,m,x,y,z,axis==='y'?X:0,axis==='x'?X:0)
}
export function lathe(p,m,x,y,z,points,n=40){
  if(lightMode)n=Math.ceil(n*.75)
  const geo=cached('l'+[points,n],()=>new T.LatheGeometry(points.map(a=>new T.Vector2(...a)),n))
  return shape(p,geo,m,x,y,z)
}
export function rim(p,m,x,y,z,r,w,d,n=64,bevel=.014){
  if(lightMode){let t=d/2,i=r-w/2,o=r+w/2;return lathe(p,m,x,y,z,[[i,-t],[o,-t],[o,t],[i,t],[i,-t]],n*.78).rotateX(X)}
  let b=Math.min(bevel,w*.32,d*.32),t=d/2,i=r-w/2,o=r+w/2
  return lathe(p,m,x,y,z,[[i,-t+b],[i+b,-t],[o-b,-t],[o,-t+b],[o,t-b],[o-b,t],[i+b,t],[i,t-b],[i,-t+b]],n).rotateX(X)
}
export function rod(p,m,a,b,r,n=10){
  let start=new vec(...a),end=new vec(...b)
  const o=cyl(p,m,...start.clone().lerp(end,.5).toArray(),r,start.distanceTo(end),'y',n)
  o.quaternion.setFromUnitVectors(new vec(0,1,0),end.sub(start).normalize())
  return o
}
export function beam(p,m,a,b,w,d,bv=0){
  const dir=new vec(...b).sub(new vec(...a)), len=dir.length()
  let o=box(p,m,...new vec(...a).lerp(new vec(...b),.5).toArray(),w,len,d,bv)
  o.quaternion.setFromUnitVectors(new vec(0,1,0),dir.normalize())
  return o
}
export function path(p,m,points,r,n=18,n2=6){
  if(lightMode){n2=4;n=Math.max(4,Math.ceil(n*.72))}
  return shape(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new vec(...a))),n,r,n2),m)
}
export function surface(p,m,fn,nx,ny){
  const positions=[],idx=[]
  for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){
    positions.push(...fn(x/nx,y/ny))
    if(x&&y){let a=x+(nx+1)*y,b=a-(nx+1);idx.push(b-1,b,a,b-1,a,a-1)}
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setIndex(idx);g.computeVertexNormals()
  return shape(p,g,m)
}
export function radial(p,n,fn,angle=0){
  for(let i=0;i<n;i++)fn(group(p,0,0,0,0,0,angle+TAU*i/n),i)
}
const vertexShader=`
attribute vec4 pigment;
attribute vec2 grain;
varying vec4 base;
varying vec2 uvWood;
varying vec3 N;
varying vec3 P;
void main(){
  base=pigment;
  uvWood=grain;
  N=mat3(modelMatrix)*normal;
  vec4 world=modelMatrix*vec4(position,1.);
  P=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}
`
const fragmentShader=`
varying vec4 base;
varying vec2 uvWood;
varying vec3 N;
varying vec3 P;
uniform sampler2D pattern;
uniform highp sampler2D shadows;
uniform mat4 sunMatrix;
uniform vec3 sun;
uniform float px;
uniform float fadeBack;
float sampleLight(vec2 coord,float z){
  return step(z,texture2D(shadows,coord).r);
}
float shadow(vec3 n){
  vec3 pos=(sunMatrix*vec4(P+n*.011,1.)).xyz*.5+.5;
  float z=pos.z-.00029;
  vec2 coord=pos.xy;
  if(min(coord.x,coord.y)<.001||max(coord.x,coord.y)>.999)return 1.;
  vec2 texel=coord/px-.5;
  vec2 f=fract(texel);
  vec2 lo=(texel-f+.5)*px;
  vec2 hi=lo+px;
  return mix(mix(sampleLight(lo,z),sampleLight(vec2(hi.x,lo.y),z),f.x),
             mix(sampleLight(vec2(lo.x,hi.y),z),sampleLight(hi,z),f.x),f.y);
}
void main(){
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 v=normalize(cameraPosition-P);
  vec3 refl=reflect(-v,n);
  float sp=clamp(base.w,0.,1.);
  float wood=max(-base.w,0.);
  vec3 albedo=base.rgb;
  float grain=texture2D(pattern,uvWood).r-.5;
  float fleck=texture2D(pattern,uvWood.yx*1.5).g-.5;
  albedo*=1.+grain*(.16+wood*.48)+fleck*.11;
  float fr=pow(clamp(1.-dot(n,v),0.,1.),3.);
  float ndl=dot(n,sun);
  float sha=shadow(n);
  vec3 key=vec3(1.04,.91,.76);
  vec3 ambient=mix(vec3(.29,.26,.33),vec3(.53,.62,.71),n.y*.5+.5);
  vec3 col=albedo*(ambient+key*(sha*(.67*max(0.,ndl)+.09)));
  vec3 edge=normalize(vec3(.72,.64,-.68));
  col+=vec3(.3,.74,.93)*pow(max(0.,dot(n,edge)),3.)*(.12+.36*sp+.45*fr);
  float spec=max(0.,dot(refl,sun));
  float sideSpec=max(0.,dot(refl,normalize(vec3(.85,.25,.46))));
  vec3 gloss=mix(vec3(.12),albedo*1.15,sp);
  col+=gloss*key*sha*(pow(spec,26.)*.85+pow(spec,5.)*.24);
  col+=gloss*vec3(.48,.7,.94)*(.58*pow(sideSpec,38.)+.08*max(0.,n.x));
  col+=sp*albedo*.38*smoothstep(.38,.63,refl.y)*(1.-smoothstep(.73,.84,refl.y));
  col+=vec3(.33,.54,.76)*fr*(.11+sp*.25);
  if(base.w>1.5){
    col=base.rgb*vec3(.84,.97,1.)*(.86+.14*n.y)+vec3(.21,.34,.38)*(fr+pow(spec,12.));
  }
  if(base.w>2.5)col=base.rgb;
  col+=base.rgb*vec3(.31,.23,.14)*(1.-sha)*max(n.z,0.);
  col=mix(col,vec3(.025,.082,.119),smoothstep(1.2,5.0,-P.z)*.66);
  col*=mix(1.,.45,fadeBack*smoothstep(.45,1.,1.-P.z*.6));
  gl_FragColor=vec4(col,1.);
}
`
const lite=`
varying vec4 base;
varying vec2 uvWood;
varying vec3 N,P;
uniform sampler2D pattern;
uniform vec3 sun;
uniform float fadeBack;
void main(){
  vec3 n=normalize(N);
  vec3 v=normalize(cameraPosition-P);
  float metal=clamp(base.w,0.,1.);
  float wood=max(0.,-base.w);
  vec3 c=base.rgb;
  float grain=texture2D(pattern,uvWood).r-.5;
  float face=max(0.,dot(n,sun));
  float fr=max(0.,1.-dot(n,v));
  vec3 refl=reflect(-v,n);
  float s=max(dot(refl,sun),0.);
  float back=smoothstep(.4,2.,-P.z);
  vec3 diffuse=vec3(.365,.361,.42)+vec3(.84,.74,.57)*face;
  c*=diffuse*(1.+grain*(.18+wood*.41));
  c+=vec3(.11,.24,.28)*max(0.,dot(n,vec3(.67,.54,-.51)))*(.3+fr);
  c+=mix(vec3(.17),base.rgb,metal)*(pow(s,19.)+s*.19+smoothstep(.25,.58,refl.y)*(1.-smoothstep(.77,.9,refl.y))*.35);
  c+=fr*fr*vec3(.12,.17,.18)*(.35+.65*metal);
  c*=1.-back*.57;
  c*=.77+.23*smoothstep(-.43,.45,P.z);
  c*=.67+.33*smoothstep(.0,.78,P.y);
  c+=metal*vec3(.062,.045,.02);
  if(base.w>1.5)c=base.rgb*(.77+.23*n.y)+vec3(.07,.26,.32)*fr;
  if(base.w>2.5)c=base.rgb*(.78+.22*abs(n.z));
  c*=1.-fadeBack*.55*smoothstep(.0,.9,1.-P.z*.6);
  gl_FragColor=vec4(c,1.);
}`
function noiseTexture(){
  const rand=rng(93),N=256,pixels=new Uint8Array(N*N*4)
  const wave=new Float32Array(N).map(()=>rand()-.5)
  for(let x=0;x<N;x++)for(let y=0;y<N;y++){
    let a=x/N*TAU,k=Math.floor(y+4*sin(a*2)+1.45*sin(5*a+y*.045)+1.5*cos(a))
    const i=(y*N+x)*4
    pixels[i]=Math.max(0,Math.min(255,127+wave[k&255]*144+24*sin(k*.3)+28*(rand()-.5)))
    pixels[i+1]=rand()*255
    pixels[i+2]=pixels[i+3]=255
  }
  const tex=new T.DataTexture(pixels,N,N)
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter
  tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true
  return tex
}
let paint
export function batch(obj){
  obj.updateMatrixWorld(true)
  const inv=obj.matrixWorld.clone().invert(),m=new T.Matrix4(),matrixN=new T.Matrix3()
  const v=new vec(), normal=new vec()
  let n=0
  obj.traverse(o=>{if(o.geo)n+=o.geo.attributes.position.count})
  if(!n)return
  let pos=new Float32Array(3*n),nor=new Float32Array(3*n),cols=new Float32Array(4*n),uv=new Float32Array(2*n),idx=[]
  let start=0
  obj.traverse(o=>{
    if(!o.geo)return
    m.multiplyMatrices(inv,o.matrixWorld);matrixN.getNormalMatrix(m)
    let {position,normal:norA}=o.geo.attributes,col=o.paint
    const a=(col[0]>>16)/255,b=((col[0]>>8)&255)/255,c=(col[0]&255)/255
    let shift=sin(o.position.x*15+o.position.y*6.7+o.position.z)*.5
    let wide=o.scale.x>=o.scale.y
    for(let i=0;i<position.count;i++){
      let j=start+i
      v.fromBufferAttribute(position,i)
      const x=v.x*o.scale.x,y=v.y*o.scale.y,z=v.z*o.scale.z
      uv[2*j]=(wide?x:y)*.54+z*.16+shift
      uv[2*j+1]=((wide?y:x)+z*.7)*.73+shift
      v.applyMatrix4(m).toArray(pos,j*3)
      normal.fromBufferAttribute(norA,i).applyNormalMatrix(matrixN).toArray(nor,j*3)
      cols[j*4]=a;cols[j*4+1]=b;cols[j*4+2]=c;cols[j*4+3]=col[1]
    }
    let index=o.geo.index
    if(index){for(let i=0;i<index.count;i++)idx.push(index.array[i]+start)}
    else for(let i=0;i<position.count;i++)idx.push(i+start)
    start+=position.count
  })
  const geo=new T.BufferGeometry()
  for(let [name,array,k] of [['position',pos,3],['normal',nor,3],['pigment',cols,4],['grain',uv,2]])geo.setAttribute(name,new T.BufferAttribute(array,k))
  geo.setIndex(idx)
  geo.computeBoundingSphere()
  obj.clear();obj.add(new T.Mesh(geo,paint))
  return obj
}
export function studio(canvas){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
  const gl=renderer.getContext(),debug=gl.getExtension('WEBGL_debug_renderer_info')
  lightMode=!!(debug&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)))
  const preset=new URLSearchParams(location.search).get('quality')
  if(preset==='full')lightMode=false
  if(preset==='low')lightMode=true
  renderer.setClearColor(0x000000,0)
  const world=new T.Scene(),camera=new T.PerspectiveCamera(33,16/9,.08,120)
  const light=new T.OrthographicCamera(-10,10,10,-10,.2,55)
  const sun=new vec(-.56,.88,.8).normalize()
  const size=2048, map=new T.WebGLRenderTarget(size,size,{depthTexture:new T.DepthTexture(size,size,T.UnsignedIntType)})
  const depth=new T.MeshDepthMaterial({side:T.DoubleSide})
  const sunMatrix=new T.Matrix4()
  const uniforms={sunMatrix:{value:sunMatrix},sun:{value:sun},shadows:{value:map.depthTexture},pattern:{value:noiseTexture()},px:{value:1/size},fadeBack:{value:0}}
  paint=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader:lightMode?lite:fragmentShader,side:T.FrontSide})
  function render(close,focus){
    if(lightMode){
      camera.layers.enableAll()
      uniforms.fadeBack.value=focus
      renderer.render(world,camera)
      return
    }
    let s=close?7.5:10.5
    light.left=light.bottom=-s;light.right=light.top=s;light.updateProjectionMatrix()
    const mid=new vec(0,close?3.25:6.62,0)
    light.position.copy(mid).addScaledVector(sun,27);light.lookAt(mid)
    light.updateMatrixWorld();sunMatrix.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)
    uniforms.fadeBack.value=focus
    world.overrideMaterial=depth
    renderer.setRenderTarget(map)
    camera.layers.enableAll()
    renderer.render(world,light)
    world.overrideMaterial=null;renderer.setRenderTarget(null)
    renderer.render(world,camera)
  }
  return {renderer,world,camera,render}
}
export function clearGeometryCache(){cache.clear()}
