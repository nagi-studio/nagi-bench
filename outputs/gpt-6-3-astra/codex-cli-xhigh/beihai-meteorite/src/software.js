// Compact forward lighting pass for browsers exposing CPU-only WebGL.
// The same meshes, skin layers, materials, lights and cameras drive both paths.
// Fixed light slots prevent a fresh family of shader compilations at every cut.
import {T,vec} from './lib'
export function lightPass(){
 const programs=new WeakMap()
 const list=(n,fn)=>Array.from({length:n},fn)
 const color=()=>new T.Color(0)
 const data={
   sky:{value:color()},floorTint:{value:color()},
   key:{value:list(2,color)},direction:{value:list(2,()=>vec(0,1,0))},
   lamps:{value:list(4,color)},bulbs:{value:list(4,()=>new T.Vector4())},
   haze:{value:new T.Vector4()},lattice:{value:0}
 }
 const vertexShader=`
 varying vec3 base;
 varying vec3 wn;
 varying vec3 wp;
 varying vec2 tex;
 uniform vec3 tint;
 void main(){
   base=tint;
   tex=uv;
   vec4 p=vec4(position,1.0);
   vec3 n=normal;
   #ifdef USE_COLOR
    base*=color;
   #endif
   #ifdef USE_INSTANCING
    p=instanceMatrix*p;
    n=mat3(instanceMatrix)*n;
   #endif
   #ifdef USE_INSTANCING_COLOR
    base*=instanceColor;
   #endif
   vec4 world=modelMatrix*p;
   wp=world.xyz;
   wn=normalize(mat3(modelMatrix)*n);
   gl_Position=projectionMatrix*viewMatrix*world;
 }`
 const fragmentShader=`
 varying vec3 base;
 varying vec3 wn;
 varying vec3 wp;
 varying vec2 tex;
 uniform vec3 sky,floorTint,key[2],direction[2],lamps[4];
 uniform vec4 bulbs[4],haze;
 uniform float lattice,metal;
 #ifdef SKIN
 uniform sampler2D sheet;
 #endif
 void main(){
   vec3 albedo=base;
   #ifdef SKIN
   vec4 dye=texture2D(sheet,tex);
   if(dye.a<.5)discard;
   albedo*=dye.rgb;
   #endif
   vec3 light=mix(floorTint,sky,wn.y*.5+.5);
   float shade=1.;
   if(lattice>.5){
     vec2 projected=wp.xy+direction[0].xy*(wp.z+2.61)/(-direction[0].z);
     vec2 bars=abs(fract(projected/vec2(.19,.273)-vec2(0.,.425))-.5);
     float mask=step(abs(projected.x),1.19)*step(abs(projected.y-2.),1.11)*step(max(bars.x,bars.y),.411);
     shade=.13+.87*mask;
   }
   light+=key[0]*max(dot(wn,direction[0]),0.)*shade;
   light+=key[1]*max(dot(wn,direction[1]),0.);
   vec3 glint=vec3(0.);
   for(int i=0;i<4;i++){
     vec3 toLamp=bulbs[i].xyz-wp;
     float range2=dot(toLamp,toLamp);
     vec3 L=toLamp*inversesqrt(range2+.00001);
     float rolloff=range2*bulbs[i].w;
     float fade=max(1.-rolloff*rolloff,0.);
     vec3 power=lamps[i]*fade*fade/max(range2,.025);
     light+=power*max(0.,dot(wn,L));
     if(metal>.15){
       float edge=max(0.,dot(wn,normalize(L+normalize(cameraPosition-wp))));
       glint+=power*metal*pow(edge,20.);
     }
   }
   vec3 c=albedo*(light*(1.-.76*metal)+glint)*.31831;
   float dist=length(wp-cameraPosition)*haze.a;
   gl_FragColor=vec4(mix(c,haze.rgb,1.-exp(-dist*dist)),1.);
 }`
 function shade(m){
   if(!programs.has(m)){
     programs.set(m,new T.ShaderMaterial({uniforms:{...data,tint:{value:m.color},metal:{value:m.metalness||0},sheet:{value:m.map}},
       defines:m.map?{SKIN:1}:{},vertexColors:m.vertexColors,vertexShader,fragmentShader,
       transparent:m.transparent,depthWrite:m.depthWrite}))
   }
   const replacement=programs.get(m)
   replacement.uniforms.sheet.value=m.map
   return replacement
 }
 const temp=vec()
 return (scene,renderer,camera)=>{
   const restore=[]
   let dir=0,point=0
   data.key.value.forEach(c=>c.setHex(0))
   data.lamps.value.forEach(c=>c.setHex(0))
   const fog=scene.fog
   if(fog)data.haze.value.set(fog.color.r,fog.color.g,fog.color.b,fog.density)
   else data.haze.value.set(0,0,0,0)
   data.lattice.value=0
   scene.traverseVisible(o=>{
     if(o.isHemisphereLight){
       data.sky.value.copy(o.color).multiplyScalar(o.intensity)
       data.floorTint.value.copy(o.groundColor).multiplyScalar(o.intensity)
     }else if(o.isDirectionalLight&&dir<2){
       data.direction.value[dir].copy(o.position).sub(o.target.position).normalize()
       data.key.value[dir++].copy(o.color).multiplyScalar(o.intensity)
       if(o.name==='window')data.lattice.value=1
     }else if(o.isPointLight&&point<4){
       o.getWorldPosition(temp)
       data.bulbs.value[point].set(temp.x,temp.y,temp.z,o.distance>0?1/o.distance**2:0)
       data.lamps.value[point++].copy(o.color).multiplyScalar(o.intensity)
     }
     let m=o.material
     if(m?.isMeshStandardMaterial||m?.isMeshLambertMaterial){
       restore.push([o,m]);o.material=shade(m)
     }
   })
   renderer.render(scene,camera)
   for(let [o,m] of restore)o.material=m
 }
}
