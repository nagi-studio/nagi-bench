import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export const TAU=Math.PI*2
export const vec=(...args)=>new T.Vector3(...args)
export function mat(color,metalness=0,roughness=.53,extra={}){
  return new T.MeshStandardMaterial({color,metalness,roughness,...extra})
}
export const gold=mat(0xffbc54,.63,.31), pale=mat(0xffdf95,.52,.28),brass=mat(0xc8792b,.7,.38),
  bronze=mat(0x753717,.53),patina=mat(0x236363,.5), jade=mat(0x138685,.39,.34),
  deep=mat(0x0b343c,.34), ink=mat(0x081823,.25), red=mat(0xb32919,.15), ruby=mat(0x77190f),
  wood=mat(0x834123),light=mat(0xbd622b),dark=mat(0x381e19),ivory=mat(0xffe2a2),
  aqua=mat(0x23dcf2,.34,.19,{emissive:0x057292}),foam=mat(0xccffff,.2,.18,{emissive:0x40cbdc}),
  lamp=mat(0xffbf5b,.12,.45,{emissive:0xff8118,emissiveIntensity:1.8})
export function group(p,x=0,y=0,z=0){
  const g=new T.Group()
  p.add(g);g.position.set(x,y,z);return g
}
export function mesh(p,geo,m,x=0,y=0,z=0){
  const a=new T.Mesh(geo,m);a.position.set(x,y,z);p.add(a)
  a.castShadow=a.receiveShadow=true;return a
}
const cube=new T.BoxGeometry(), sphere=new T.SphereGeometry(1,20,14),bead=new T.SphereGeometry(1,8,5)
export function box(p,m,x,y,z,a,b,c,rot=0){
  const o=mesh(p,cube,m,x,y,z)
  o.scale.set(a,b,c);o.rotation.z=rot;return o
}
export function ball(p,m,x,y,z,r,h=r,w=r){
  const o=mesh(p,r<.09?bead:sphere,m,x,y,z)
  o.scale.set(r,h,w);return o
}
export function cyl(p,m,x,y,z,r,h,t=r,n=24){
  return mesh(p,new T.CylinderGeometry(t,r,h,n),m,x,y,z)
}
export function disc(p,m,x,y,z,r,h,n=40){
  const o=cyl(p,m,x,y,z,r,h,r,n);o.rotation.x=Math.PI/2;return o
}
export function ring(p,m,x,y,z,r,d,n=64){
  return mesh(p,new T.TorusGeometry(r,d,8,n),m,x,y,z)
}
export function band(p,m,x,y,z,r,inner,h,n=64){
  const s=new T.Shape();s.absarc(0,0,r,0,TAU,false)
  const hole=new T.Path();hole.absarc(0,0,inner,0,TAU,true);s.holes.push(hole)
  const a=extrude(p,m,s,h,Math.min(.014,(r-inner)*.16),n/2)
  a.position.set(x,y,z-h/2);return a
}
export function extrude(p,m,s,h,b=.014,n=12){
  return mesh(p,new T.ExtrudeGeometry(s,{depth:h,bevelThickness:b,bevelSize:b,bevelSegments:1,curveSegments:n}),m)
}
export function rod(p,m,a,b,r,t=r,n=12){
  const v=vec(...a),w=vec(...b),mid=v.clone().lerp(w,.5)
  const o=cyl(p,m,mid.x,mid.y,mid.z,r,v.distanceTo(w),t,n)
  o.quaternion.setFromUnitVectors(vec(0,1,0),w.sub(v).normalize());return o
}
export function rail(p,m,pts,r,n=12){
  const path=new T.CatmullRomCurve3(pts.map(a=>vec(...a)))
  return mesh(p,new T.TubeGeometry(path,n,r,6,false),m)
}
export function polar(p,n,fn,offset=0){
  for(let i=0;i<n;i++){
    const a=group(p);a.rotation.z=offset+i*TAU/n;fn(a,i)
  }
}
// Batch static ornamental parts, but never merge across a physical joint.
export function bake(g){
  g.updateWorldMatrix(true,true)
  const inv=g.matrixWorld.clone().invert(),byMat=new Map()
  g.traverse(o=>{
    if(!o.isMesh)return
    let list=byMat.get(o.material)
    if(!list){list=[];byMat.set(o.material,list)}
    const geo=o.geometry.clone()
    if(!geo.index){
      const a=geo.attributes.position.count,idx=a<65536?new Uint16Array(a):new Uint32Array(a)
      for(let i=0;i<a;i++)idx[i]=i
      geo.setIndex(new T.BufferAttribute(idx,1))
    }
    geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
    list.push(geo)
  })
  g.clear()
  for(const [m,geos] of byMat)mesh(g,mergeGeometries(geos),m)
  return g
}
export function canvas(w,h,draw){
  const cn=document.createElement("canvas");cn.width=w;cn.height=h
  draw(cn.getContext("2d"),w,h)
  const tex=new T.CanvasTexture(cn);tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=4;return tex
}
export function inscription(p,str,x,y,z,h,color='#ffdfa1'){
  const w=str.length*h
  const map=canvas(str.length*128,128,(c,W)=>{
    c.font='bold 106px "Noto Serif CJK SC",serif'
    c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.fillText(str,W/2,64)
  })
  const o=mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z)
  o.castShadow=false;return o
}
export function hub(p,x,y,z,r){
  disc(p,bronze,x,y,z,r,.16)
  disc(p,gold,x,y,z+.093,r*.87,.082)
  disc(p,deep,x,y,z+.14,r*.66,.052)
  disc(p,pale,x,y,z+.18,r*.455,.07,8)
  disc(p,bronze,x,y,z+.218,r*.22,.027,8)
}
export function setup(scene){
  const tex=canvas(512,256,(c,w,h)=>{
    const grad=c.createLinearGradient(0,0,0,h)
    ;['#c3f2ff','#50657c','#182939','#dca679','#281b1a'].forEach((s,i)=>grad.addColorStop(i*.25,s))
    c.fillStyle=grad;c.fillRect(0,0,w,h)
    for(const x of [18,140,280,402]){
      c.fillStyle=x>200?'#ffeabe':'#bef7ff';c.fillRect(x,28,48,92)
    }
  })
  tex.mapping=T.EquirectangularReflectionMapping
  scene.environment=tex;scene.environmentIntensity=.77
  scene.add(new T.HemisphereLight(0xdaf3ff,0x996151,1.05))
  const sun=new T.DirectionalLight(0xffe5c4,2.46)
  scene.add(sun,sun.target)
  sun.castShadow=true
  sun.shadow.mapSize.set(2048,2048)
  Object.assign(sun.shadow.camera,{left:-10,right:10,top:8,bottom:-8,near:.5,far:50})
  sun.shadow.normalBias=.013;sun.shadow.bias=-.00024
  const rim=new T.DirectionalLight(0x87edff,2.3)
  rim.position.set(3,5,-6);scene.add(rim)
  return sun
}

// A compact studio lighting shader for software WebGL. Analytic softboxes
// replace the prefiltered environment and shadow pass on CPU renderers.
export function studio(scene){
  const shaders=new Map()
  scene.traverse(o=>{
    const m=o.material
    if(!m?.isMeshStandardMaterial)return
    if(!shaders.has(m))shaders.set(m,new T.ShaderMaterial({
      uniforms:{
        paint:{value:m.color.clone().convertLinearToSRGB()},
        metal:{value:m.metalness},
        glow:{value:m.emissive.clone().multiplyScalar(.47*m.emissiveIntensity)}
      },
      vertexShader:`
        varying vec3 N;
        varying vec3 V;
        varying float ao;
        void main(){
          vec4 p=vec4(position,1.);
          #ifdef USE_INSTANCING
            p=instanceMatrix*p;
          #endif
          vec4 v=modelViewMatrix*p;
          V=-v.xyz;
          N=normalMatrix*normal;
          vec3 w=(modelMatrix*p).xyz;
          ao=.58+.42*smoothstep(-1.25,1.49,w.z);
          gl_Position=projectionMatrix*v;
        }`,
      fragmentShader:`
        varying vec3 N;
        varying vec3 V;
        varying float ao;
        uniform vec3 paint;
        uniform float metal;
        uniform vec3 glow;
        void main(){
          vec3 n=normalize(N),v=normalize(V);
          float up=n.y*.5+.5;
          float key=clamp(dot(n,vec3(-.537,.683,.5)),0.,1.);
          float edge=clamp(1.-dot(n,v),0.,1.);
          vec3 r=reflect(-v,n);
          float a=max(0.,dot(r,vec3(-.56,.701,.441)));
          float b=max(0.,dot(r,vec3(.729,.462,.504)));
          float sheen=pow(a,30.)+.48*pow(b,19.);
          vec3 base=paint*(.48+.21*up+.57*key)*vec3(1.04,1.,.98);
          float strip=smoothstep(.48,.62,r.y)-smoothstep(.85,.94,r.y);
          vec3 c=base+sheen*mix(vec3(.19),paint+.29,metal)
            +paint*metal*(.29*strip+.201*r.y)
            +vec3(.32,.55,.57)*edge*edge*(.58+metal);
          gl_FragColor=vec4(ao*c+glow,1.);
        }`
    }))
    o.material=shaders.get(m)
  })
}
