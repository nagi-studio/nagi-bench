import * as T from 'three'
import {buildVoxelGeometry,voxelSphere,voxelMaterial,voxelModel,voxelTerrain} from '@agentbench/voxel-kit'
export {T,buildVoxelGeometry,voxelSphere,voxelMaterial,voxelModel,voxelTerrain}
export const {sin,cos,PI,exp,pow,abs,max,min,floor}=Math
export const mix=(a,b,p)=>a+(b-a)*p, sat=x=>min(1,max(0,x)), phase=(t,a,b)=>sat((t-a)/(b-a)), S=(t,a,b)=>{let q=phase(t,a,b);return q*q*(3-2*q)}
export const bell=(t,a,b,c,d)=>S(t,a,b)*(1-S(t,c,d))
export const rng=(seed=1)=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
export const vec=(...v)=>new T.Vector3(...v)
export const pos=(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o}
export const group=(p,...args)=>pos(p,new T.Group(),...args)
export const mesh=(p,g,m,...args)=>pos(p,new T.Mesh(g,m),...args)
const cube=new T.BoxGeometry(),unit=new T.PlaneGeometry(),mats=new Map()
export function mat(color,roughness=.8,metalness=.05){return new T.MeshStandardMaterial({color,roughness,metalness})}
export function unlit(color){return new T.MeshBasicMaterial({color})}
export function block(p,x,y,z,w,h,d,c,cast=true){
  if(!c?.isMaterial){if(!mats.has(c))mats.set(c,mat(c)); c=mats.get(c)}
  let o=mesh(p,cube,c,x,y,z);o.scale.set(w,h,d);o.receiveShadow=true;o.castShadow=cast;return o
}
export function plane(p,x,y,z,w,h,m){const o=mesh(p,unit,m,x,y,z);o.scale.set(w,h,1);return o}
// Pack repeated architectural details into two instanced draws.
export function batch(p,lit=true,cast=false){
 const rows=[],dummy=new T.Object3D()
 function b(x,y,z,w,h,d,c,rx=0,ry=0,rz=0){dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(w,h,d);dummy.updateMatrix();rows.push([dummy.matrix.clone(),new T.Color(c)])}
 b.done=()=>{let o=pos(p,new T.InstancedMesh(cube,lit?new T.MeshLambertMaterial():unlit(0xffffff),rows.length));rows.forEach(([m,c],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,c)});o.castShadow=cast;o.receiveShadow=true;return o}
 return b
}
export function texture(w,h,draw,near=false){
 const c=document.createElement('canvas');c.width=w;c.height=h
 draw(c.getContext('2d'),w,h)
 const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace
 if(near)m.magFilter=T.NearestFilter
 return m
}
export function label(p,x,y,z,w,h,str,col='#f6dda4',bg=null,font='sans-serif'){
 const tex=texture(768,Math.round(768*h/w),(g,W,H)=>{
 if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H)}
 g.font='bold '+H*.81+'px '+font;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(str,W/2,H*.52,W*.96)
 })
 return plane(p,x,y,z,w,h,new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}))
}
const halo=texture(256,256,g=>{let grad=g.createRadialGradient(128,128,0,128,128,128);[1,.46,.19,.095,.053,.024,.009,0].forEach((v,i)=>grad.addColorStop(i/7,'rgba(255,255,255,'+v+')'));g.fillStyle=grad;g.fillRect(0,0,256,256)})
export function glow(p,x,y,z,w,h,color,opacity=1){
 let o=pos(p,new T.Sprite(new T.SpriteMaterial({map:halo,color,transparent:true,opacity,blending:T.AdditiveBlending,depthWrite:false,fog:false})),x,y,z);o.scale.set(w,h,1);o.renderOrder=7;return o
}
export function shadow(p,x,y,z,w,d,opacity=.8){
 const s=plane(p,x,y,z,w,d,new T.MeshBasicMaterial({map:halo,color:0x080305,transparent:true,opacity,depthWrite:false}));s.rotation.x=-PI/2;return s
}
export function point(p,x,y,z,color,intensity=1,d=5){return pos(p,new T.PointLight(color,intensity,d,2),x,y,z)}
export function hemi(p,a,b,i){return pos(p,new T.HemisphereLight(a,b,i))}
export function sun(p,x,y,z,c,i,r=0,focus=[0,0,0]){
 let l=pos(p,new T.DirectionalLight(c,i),x,y,z);pos(p,l.target,...focus)
 if(r){l.castShadow=true;l.shadow.mapSize.setScalar(768);Object.assign(l.shadow.camera,{near:.1,far:32,left:-r,right:r,top:r,bottom:-r});l.shadow.bias=-.00025;l.shadow.normalBias=.009;l.shadow.radius=2}
 return l
}
export function chunks(p,n,col,lit=false,alpha=1){
 let m=lit?new T.MeshLambertMaterial({color:col}):unlit(col)
 if(alpha<1){m.transparent=true;m.opacity=alpha;m.depthWrite=false}
 const o=pos(p,new T.InstancedMesh(cube,m,n)),d=new T.Object3D();o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage)
 o.put=(i,x,y,z,w,h=w,l=w,a=0,b=0,c=0)=>{d.position.set(x,y,z);d.rotation.set(a,b,c);d.scale.set(w,h,l);d.updateMatrix();o.setMatrixAt(i,d.matrix)}
 o.send=()=>o.instanceMatrix.needsUpdate=true
 return o
}
export function dust(p,x,y,z,w,h,d,n,col=0xffdb9f,alpha=.65){
 let o=chunks(p,n,col,false,alpha),rand=rng(175),pts=Array.from({length:n},()=>[x+w*(rand()-.5),y+h*(rand()-.5),z+d*(rand()-.5),.0015+.005*rand()])
 return t=>{pts.forEach(([a,b,c,s],i)=>o.put(i,a+.17*sin(t*.53+i),b+.17*cos(t*.59+i*30),c,s*(.7+.3*sin(t*3+i))));o.send()}
}
export function rock(p,x,y,z,size,seed,colors=[0x544541,0x292831,0x363439,0x75624b,0x989590]){
 const r=rng(seed+55),N=14
 const g=buildVoxelGeometry({size:[N,12,N],at(a,b,c){
 let k=((a-6.5)/7)**2+((b-5.5)/6.5)**2+((c-6.5)/7)**2
 k+=.14*sin(a*.8+b+seed)+.19*cos(b*.8-c*.75)+.13*r()
 if(k>1)return null
 return colors[(a+2*b+c+seed)%11===1?4:r()>.9?3:floor(r()*3)]
 }},{voxel:size/N})
 let o=mesh(p,g,voxelMaterial({metalness:.34,roughness:.52}),x,y,z);o.castShadow=true;o.receiveShadow=true;return o
}
export function camera(ctx,eye,at,fov=36,roll=0,focus=null,dof=.27){
 let {camera:c,fx}=ctx;c.position.set(...eye);c.up.set(0,1,0);c.lookAt(...at);c.rotateZ(roll);c.fov=fov;c.updateProjectionMatrix()
 fx.focus.value=focus??c.position.distanceTo(vec(...at));fx.blur.value=dof
}
export function dolly(ctx,u,a,b,c,d,fov=36,roll=0,dof=.28){
 const l=(x,y)=>x.map((v,i)=>mix(v,y[i],u))
 camera(ctx,l(a,b),l(c,d),Array.isArray(fov)?mix(...fov,u):fov,Array.isArray(roll)?mix(...roll,u):roll,null,dof)
}
