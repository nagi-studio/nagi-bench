// Low-overhead diffuse pass for software WebGL. It reads the same lights, skin maps,
// model transforms and depth buffer as the hardware pass, with no PBR shader permutations.
import {T,v} from './art.js'
const uniform=value=>({value})
export function portable(){
  const palette=new WeakMap()
  const tops=uniform(v()),bottoms=uniform(v()),sun=uniform([v(),v()]),dir=uniform([v(),v()])
  const bulb=uniform([v(),v(),v(),v()]),pos=uniform(Array.from({length:4},()=>new T.Vector4()))
  const fog=uniform(new T.Vector4())
  const shared={tops,bottoms,sun,dir,bulb,pos,fog}
  const vertexShader=`
    uniform vec3 tops,bottoms,sun[2],dir[2];
    uniform vec3 diffuse;
    varying vec2 texCoord;
    varying vec3 albedo,base,n,world;
    void main(){
      mat4 m=modelMatrix;
      #ifdef USE_INSTANCING
        m=m*instanceMatrix;
      #endif
      vec4 p=m*vec4(position,1.);
      world=p.xyz;
      n=normalize(mat3(m)*normal);
      albedo=diffuse;
      #ifdef USE_COLOR
        albedo*=color;
      #endif
      texCoord=uv;
      base=mix(bottoms,tops,n.y*.5+.5);
      for(int i=0;i<2;i++)base+=max(dot(n,dir[i]),0.)*sun[i];
      gl_Position=projectionMatrix*viewMatrix*p;
    }
  `
  const fragmentShader=`
    uniform vec3 bulb[4];
    uniform vec4 pos[4],fog;
    uniform sampler2D image;
    varying vec2 texCoord;
    varying vec3 albedo,base,n,world;
    void main(){
      vec3 col=albedo;
      #ifdef SHEET
        vec4 texel=texture2D(image,texCoord);
        if(texel.a<.5)discard;
        col*=texel.rgb;
      #endif
      vec3 light=base;
      for(int i=0;i<4;i++){
        vec3 d=pos[i].xyz-world;
        float d2=dot(d,d)+.018;
        float att=max(0.,1.-d2*d2*pos[i].w);
        light+=bulb[i]*max(dot(d,n),0.)*inversesqrt(d2)*att*att/d2;
      }
      float mist=fog.w/gl_FragCoord.w;
      gl_FragColor=vec4(mix(fog.rgb,col*light,exp(-mist*mist)),1.);
    }
  `
  function replace(m){
    let o=palette.get(m)
    if(!o){
      const uniforms={...shared,image:uniform(m.map),diffuse:uniform(m.color.clone().multiplyScalar(1-.53*m.metalness))}
      o=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,vertexColors:m.vertexColors,defines:m.map?{SHEET:1}:{}})
      palette.set(m,o)
    }
    o.uniforms.image.value=m.map
    return o
  }
  const load=(vec,c,level)=>vec.set(c.r,c.g,c.b).multiplyScalar(level/Math.PI)
  const undo=[]
  function prepare(scene){
    const haze=scene.fog
    if(haze)fog.value.set(haze.color.r,haze.color.g,haze.color.b,haze.density)
    else fog.value.set(0,0,0,0)
    for(const c of sun.value)c.setScalar(0)
    for(const c of bulb.value)c.setScalar(0)
    let a=0,b=0
    scene.traverseVisible(o=>{
      if(o.isDirectionalLight){
        load(sun.value[a],o.color,o.intensity)
        dir.value[a++].copy(o.position).sub(o.target.position).normalize()
      }else if(o.isHemisphereLight){
        load(tops.value,o.color,o.intensity)
        load(bottoms.value,o.groundColor,o.intensity)
      }else if(o.isPointLight){
        load(bulb.value[b],o.color,o.intensity)
        pos.value[b++].set(o.position.x,o.position.y,o.position.z,1/o.distance**4)
      }else if(o.material?.isMeshStandardMaterial){
        undo.push(o,o.material)
        o.material=replace(o.material)
      }
    })
  }
  function restore(){
    for(let i=0;i<undo.length;i+=2)undo[i].material=undo[i+1]
    undo.length=0
  }
  return {prepare,restore}
}
