import * as T from 'three'
import {voxelSphere,voxelMaterial} from '@agentbench/voxel-kit'
export {T}
export const {sin,cos,PI,abs,max,min}=Math, tau=2*PI, clamp=x=>max(0,min(1,x)), mix=(x,y,k)=>x+(y-x)*k
export function S(t,a,b){let f=clamp((t-a)/(b-a));return f*f*(3-2*f)}
export function rng(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
export const V=(...p)=>new T.Vector3(...p)
export function put(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
export const group=(p,...v)=>put(p,new T.Group(),...v), mesh=(p,g,m,...v)=>put(p,new T.Mesh(g,m),...v)
const cube=new T.BoxGeometry(), mats=new Map()
export const flat=c=>new T.MeshBasicMaterial({color:c})
export function mat(c){
 if(c.isMaterial)return c
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.78}))
 return mats.get(c)
}
export function box(p,c,x,y,z,w,h,d){
 let o=mesh(p,cube,mat(c),x,y,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=!o.material.isMeshBasicMaterial;return o
}
export function batch(p,unlit=false){
 const sets=[],o=new T.Object3D()
 function add(c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(w,h,d);o.updateMatrix();sets.push([o.matrix.clone(),new T.Color(c)])
 }
 add.end=()=>{
 const ins=new T.InstancedMesh(cube,unlit?flat(0xffffff):mat(0xffffff),sets.length)
 sets.forEach(([m,c],i)=>{ins.setMatrixAt(i,m);ins.setColorAt(i,c)})
 ins.castShadow=ins.receiveShadow=!unlit;p.add(ins);return ins
 }
 return add
}
export function tex(w,h,draw){
 let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h)
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
export function label(p,s,color,x,y,z,w,h){
 let map=tex(1024,160,(c,W,H)=>{c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.font='bold 112px sans-serif';c.fillText(s,W/2,H/2,W)})
 return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z)
}
export const light=(p,c,i,d,...v)=>put(p,new T.PointLight(c,i,d),...v)
export function sun(p,c,i,...v){return put(p,new T.DirectionalLight(c,i),...v)}
export function hemi(p,sky,ground,i){return put(p,new T.HemisphereLight(sky,ground,i),0,1,0)}
export const halo=tex(256,256,c=>{
 let g=c.createRadialGradient(128,128,0,128,128,128)
 for(let [d,a] of [[0,1],[.07,.6],[.2,.25],[.5,.056],[1,0]])g.addColorStop(d,'rgba(255,255,255,'+a+')')
 c.fillStyle=g;c.fillRect(0,0,256,256)
})
export function glow(p,c,x,y,z,w,h=w,a=.5){
 const o=put(p,new T.Sprite(new T.SpriteMaterial({color:c,map:halo,blending:T.AdditiveBlending,transparent:true,opacity:a,depthWrite:false})),x,y,z)
 o.scale.set(w,h,1);return o
}
export function dust(p,n,seed,w,h,d,col,size=.012){
 let a=[],r=rng(seed)
 for(let i=0;i<n;i++)a.push((r()-.5)*w,(r()-.5)*h,(r()-.5)*d)
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3))
 return put(p,new T.Points(g,new T.PointsMaterial({color:col,transparent:true,opacity:.52,depthWrite:false,size,blending:T.AdditiveBlending})))
}
export const lens={focus:4,aperture:0,flash:0}
export const camera=new T.PerspectiveCamera(34,2.12,.035,1400)
export function shot(eye,at,fov=32,roll=0,aperture=0,focus){
 camera.position.set(...eye);camera.lookAt(...at);camera.rotateZ(roll)
 camera.fov=fov;camera.updateProjectionMatrix();camera.updateMatrixWorld()
 lens.focus=focus??V(...eye).distanceTo(V(...at));lens.aperture=aperture;lens.flash=0
}
// Thin lens diffusion and highlight bleed. Work in linear light until the final pass.
export function cinema(){
 const r=new T.WebGLRenderer({powerPreference:'high-performance',alpha:false})
 const gl=r.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
 const soft=ext&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
 r.shadowMap.enabled=true;r.shadowMap.type=soft?T.BasicShadowMap:T.PCFShadowMap
 const rt=new T.WebGLRenderTarget(8,8,{depthTexture:new T.DepthTexture(8,8),type:T.HalfFloatType})
 const quad=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const U={img:{value:rt.texture},depth:{value:rt.depthTexture},lens:{value:new T.Vector3()},tick:{value:0}}
 mesh(quad,new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,vertexShader:`
 varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 v;uniform sampler2D img,depth;uniform vec3 lens;uniform float tick;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))+tick));}
 void main(){
 float q=texture2D(depth,v).x;
 float coc=min(.017,abs(1.-lens.x*(1.0-q)/.035)*lens.y);
 float f=hash(gl_FragCoord.xy);
 vec2 dir=vec2(cos(f*6.28)*.472,sin(f*6.28));
 vec3 base=texture2D(img,v).rgb, col=base, bloom=vec3(0.);
 for(int i=1;i<=${soft?6:12};i++){
   dir=mat2(-.737,.675*2.12,-.675/2.12,-.737)*dir;
   float k=float(i)/${soft?6:12}.;
   if(coc>.00045)col+=texture2D(img,v+dir*coc*sqrt(k)).rgb;
   vec3 lit=texture2D(img,v+dir*(.002+.036*k*k)).rgb;
   bloom+=clamp(lit-.62,0.,3.);
 }
 if(coc>.00045)col/=${soft?7:13}.;
 col+=bloom*${soft?.036:.018};
 vec2 xy=2.*v-1.; col*=1.18-.26*dot(xy,xy);
 col=max(vec3(.0),col-.003);
 col=col*(2.16*col+.17)/(col*(2.11*col+.86)+.19);
 col=pow(max(col,vec3(0.)),vec3(.47));
 col+=vec3(.005,.012,.025)+(f-.5)*.031+lens.z;
 gl_FragColor=vec4(col,1.);
 }`}))
 let lastTime=-1
 return {domElement:r.domElement,setSize(w,h){
  lastTime=-1
  let k=Math.min(devicePixelRatio,(soft?900:1760)/w);w=Math.round(w*k);h=Math.round(h*k)
  if(r.domElement.width===w&&r.domElement.height===h&&rt.width!==8)return
  r.setSize(w,h,false);rt.setSize(soft?Math.round(w*.82):w,soft?Math.round(h*.82):h)
 },render(scene,cam){
  if(lastTime===scene.userData.time)return
  lastTime=scene.userData.time
  U.lens.value.set(lens.focus,lens.aperture,lens.flash);U.tick.value=scene.userData.time%10
  r.setRenderTarget(rt);r.render(scene,cam);r.setRenderTarget(null);r.render(quad,ortho)
 },dispose(){rt.dispose();r.dispose()}}
}
