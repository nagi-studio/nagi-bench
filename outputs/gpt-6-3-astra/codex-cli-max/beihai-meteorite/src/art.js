import * as T from 'three'
import {voxelSphere,voxelModel,voxelMaterial} from '@agentbench/voxel-kit'
export {T}
export const pi=Math.PI, tau=pi*2, {sin,cos,exp,pow,min,max,abs,floor}=Math
export const v=(...a)=>new T.Vector3(...a), mix=(a,b,u)=>a+(b-a)*u, sat=x=>min(1,max(0,x)), ramp=(x,a,b)=>sat((x-a)/(b-a))
export const ease=x=>x*x*(3-2*x), s=(x,a,b)=>ease(ramp(x,a,b)), hump=(t,a,b,c,d)=>s(t,a,b)*(1-s(t,c,d))
export function rng(n=123){
  return ()=>{n=(Math.imul(1664525,n)+1013904223)>>>0; return n/4294967296}
}
export function put(p,o,x=0,y=0,z=0){
  o.position.set(x,y,z)
  if(p)p.add(o)
  return o
}
export const group=(p,...xyz)=>put(p,new T.Group(),...xyz)
const cube=new T.BoxGeometry(1,1,1)
const mats=new Map()
export function mat(color,roughness=.77,metalness=.04){
  if(color?.isMaterial)return color
  let k=[color,roughness,metalness].join('|')
  if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color,roughness,metalness}))
  return mats.get(k)
}
export function lit(c,intensity=1){
  const k=c+'!'+intensity
  if(!mats.has(k))mats.set(k,new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(intensity)}))
  return mats.get(k)
}
export function mesh(p,geo,m,x=0,y=0,z=0,shadow=true){
  const o=put(p,new T.Mesh(geo,mat(m)),x,y,z)
  o.castShadow=shadow && !m?.isMeshBasicMaterial
  o.receiveShadow=true
  return o
}
export function box(p,x,y,z,w,h,d,m,angle=0){
  const o=mesh(p,cube,m,x,y,z)
  o.scale.set(w,h,d);o.rotation.y=angle
  return o
}
// Static architectural details share geometry, transforms and draw calls per finish.
export function batch(root){
  const bins=new Map()
  root.updateWorldMatrix(true,true)
  const inv=root.matrixWorld.clone().invert()
  root.traverse(o=>{
    if(o.geometry!==cube||o.isInstancedMesh||o.material.transparent)return
    let bin=bins.get(o.material)
    if(!bin)bins.set(o.material,bin=[])
    bin.push(o)
  })
  for(const [m,items] of bins)if(items.length>1){
    const o=new T.InstancedMesh(cube,m,items.length)
    items.forEach((b,i)=>{o.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,b.matrixWorld)); b.removeFromParent()})
    o.castShadow=items[0].castShadow;o.receiveShadow=true
    root.add(o)
  }
  return root
}
export function grid(p,rows,palette,voxel,depth=1,axis='z',...xyz){
  const geo=voxelModel({layers:Array(depth).fill(rows),palette,voxel,axis})
  return mesh(p,geo,voxelMaterial({roughness:.58,metalness:.18}),...xyz)
}
export function canvas(w,h,draw,nearest=false){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const tex=new T.CanvasTexture(c)
  tex.colorSpace=T.SRGBColorSpace
  if(nearest)tex.magFilter=T.NearestFilter
  tex.anisotropy=4
  return tex
}
export function plane(p,x,y,z,w,h,m){
  return mesh(p,new T.PlaneGeometry(w,h),m,x,y,z,false)
}
export function label(p,x,y,z,w,h,txt,ink='#ebe3ce',paper=null,font='sans-serif',strength=1){
  const map=canvas(768,Math.max(64,Math.round(768*h/w)),(ctx,W,H)=>{
    if(paper){ctx.fillStyle=paper;ctx.fillRect(0,0,W,H)}
    ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle=ink
    ctx.font='bold '+(H*.76)+'px '+font
    ctx.fillText(txt,W*.5,H*.51,W*.94)
  })
  return plane(p,x,y,z,w,h,new T.MeshBasicMaterial({map,color:new T.Color(strength,strength,strength),transparent:!paper,depthWrite:!!paper}))
}
export const lamp=(p,c,power,range,x,y,z)=>put(p,new T.PointLight(c,power,range,1.8),x,y,z)
export const hemi=(p,c,b,power)=>put(p,new T.HemisphereLight(c,b,power))
export function sun(p,c,intensity,pos,aim=[0,0,0],span=0){
  const o=put(p,new T.DirectionalLight(c,intensity),...pos)
  put(p,o.target,...aim)
  if(span){
    o.castShadow=true
    Object.assign(o.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.1,far:40})
    o.shadow.mapSize.set(1024,1024);o.shadow.normalBias=.012;o.shadow.bias=-.00024
    o.shadow.radius=2
  }
  return o
}
const halo=canvas(128,128,(ctx,w,h)=>{
  const g=ctx.createRadialGradient(64,64,0,64,64,64)
  for(const [q,a] of [[0,1],[.13,.68],[.32,.35],[.56,.125],[1,0]])g.addColorStop(q,'rgba(255,255,255,'+a+')')
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
})
export function glow(p,c,x,y,z,w,h=w,opacity=.5,blend=true){
  const m=new T.SpriteMaterial({color:c,map:halo,transparent:true,opacity,depthWrite:false,blending:blend?T.AdditiveBlending:T.NormalBlending})
  const o=put(p,new T.Sprite(m),x,y,z);o.scale.set(w,h,1);return o
}
export function pool(p,x,y,z,w,h,c=0x000000,opacity=.92){
  const o=plane(p,x,y,z,w,h,new T.MeshBasicMaterial({map:halo,color:c,transparent:true,opacity,depthWrite:false}))
  o.rotation.x=-pi/2;return o
}
export function flecks(p,count,size,c,add=false){
  const o=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending}),count)
  const dummy=new T.Object3D()
  o.frustumCulled=false;p.add(o)
  o.dot=(i,x,y,z,k=1,a=0,ratio=1)=>{
    dummy.position.set(x,y,z);dummy.scale.set(size*k,size*k*ratio,size*k);dummy.rotation.set(a*.7,a*.4,a)
    dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix)
  }
  o.commit=()=>{o.instanceMatrix.needsUpdate=true}
  return o
}
const rocks={}
export function rock(p,r,x,y,z,key=1,detail=5){
  const id=key+'_'+detail
  if(!rocks[id]){
    const random=rng(23+key)
    const colors=[[0x313335,0x504840,0x877966,0xc0a984,0x696054],[0x282d37,0x464954,0x71828d,0xcedce0,0x9d8772],[0x382921,0x655043,0x85715e,0xd49861,0xbb8558]][key%3]
    rocks[id]=voxelSphere(detail,(a,b,c,t)=>{
      if(t>.73+sin(b*1.4+key)*.095+random()*.29)return null
      const n=(a+2*b+c+key)%8
      return colors[n===1&&random()>.41?3:random()<.42?0:random()<.65?1:random()<.32?4:2]
    },{voxel:1/detail})
  }
  const o=mesh(p,rocks[id],voxelMaterial({metalness:.38,roughness:.51}),x,y,z)
  o.scale.set(r*1.15,r*.89,r);o.rotation.y=key*1.84
  return o
}
export function set(name,color=0x03050c,fog=0){
  const root=group();root.name=name
  root.bg=new T.Color(color);root.haze=fog?new T.FogExp2(color,fog):null
  return root
}
