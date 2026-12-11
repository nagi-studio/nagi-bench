import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
export const PI=Math.PI, TAU=2*PI, V=(...a)=>new T.Vector3(...a)
export const brass=[0xd49945,.86], gold=[0xffcf70,.91], pale=[0xffe6a5,.78], bronze=[0x94532c,.71], old=[0x644033,.63], patina=[0x3f9585,.48], jade=[0x116664,.35], ink=[0x112c38,.36], slate=[0x245361,.43], tile=[0x266272,.46], wood=[0x81351d,.08,1], lightWood=[0xbb602c,.11,1], ember=[0xd33919,.17,1], red=[0xa02216,.13,1], dark=[0x441c15,.12,1], ebony=[0x281b1b,.11,1], pearl=[0xffedc2,.18], lamp=[0xffbd50,0,2], glow=[0xffec9d,0,2], sea=[0x25dbe7,.4,3], waterLight=[0x99ffff,.25,3]
export const makeMat=(col,metal=0,kind=0)=>[col,metal,kind]
const {sin,cos}=Math
let seed=2026, portable=false
export function random(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
const geoms=new Map()
const store=(id,func)=>{if(!geoms.has(id))geoms.set(id,func());return geoms.get(id)}
const rot=(x,y,z)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(x,y,z,'ZYX'))
const v=V(),n=V(), nm=new T.Matrix3()
export class Draw {
  constructor() {
    this.m=new T.Matrix4()
    this.batches=null
    this.p=[];this.n=[];this.col=[];this.index=[];this.uv=[]
  }
  // All dimensions are model-space. Bake the ornament and joinery of
  // each rigid part into one indexed draw call.
  add(geo,c,mat,scale){
    if(this.batches) {
      const pos=V().setFromMatrixPosition(mat).applyMatrix4(this.m)
      const key=[Math.round(pos.x/2.3),Math.round(pos.y/2.2),Math.round(pos.z/1.3)].join(',')
      const sub=this.batches[key]??=new Draw()
      sub.m=this.m
      sub.add(geo,c,mat,scale)
      return
    }
    const {position:P,normal:N}=geo.attributes, I=geo.index, count=P.count
    const k=this.p.length/3
    const M=this.m.clone().multiply(mat)
    if(scale)M.scale(scale)
    nm.getNormalMatrix(M)
    const [color,metal=0,type=0]=Array.isArray(c)?c:[c]
    const a=(color>>16)/255,b=((color>>8)&255)/255,d=(color&255)/255
    for(let i=0;i<count;i++){
      v.fromBufferAttribute(P,i)
      this.uv.push(v.x*(scale?.x??1),v.y*(scale?.y??1),v.z*(scale?.z??1),type)
      v.applyMatrix4(M)
      n.fromBufferAttribute(N,i).applyNormalMatrix(nm)
      this.p.push(v.x,v.y,v.z);this.n.push(n.x,n.y,n.z);this.col.push(a,b,d,metal)
    }
    if(I)for(let i=0;i<I.count;i++)this.index.push(k+I.array[i])
    else for(let i=0;i<count;i++)this.index.push(k+i)
  }
  geometry(){
    const geo=new T.BufferGeometry()
    for(const [key,a,k] of [['position',this.p,3],['normal',this.n,3],['pigment',this.col,4],['local',this.uv,4]])geo.setAttribute(key,new T.Float32BufferAttribute(a,k))
    geo.setIndex(this.index)
    return geo
  }
  frame(x,y,z,rx,ry,rz,fn){
    const old=this.m
    this.m=old.clone().multiply(rot(rx,ry,rz).setPosition(x,y,z))
    fn()
    this.m=old
  }
  at(x,y,z,fn){this.frame(x,y,z,0,0,0,fn)}
  around(k,fn,phase=0){for(let i=0;i<k;i++)this.frame(0,0,0,0,0,i*TAU/k+phase,()=>fn(i))}
  box(x,y,z,w,h,d,color,r=0,rz=0,ry=0,rx=0){
    if(r && (!portable||r>=.015)) this.add(store('b'+[w,h,d,r],()=>new RoundedBoxGeometry(w,h,d,1,r)),color,rot(rx,ry,rz).setPosition(x,y,z))
    else this.add(store('box',()=>new T.BoxGeometry()),color,rot(rx,ry,rz).setPosition(x,y,z),V(w,h,d))
  }
  cyl(x,y,z,r,h,c,top=r,k=24,rx=0,rz=0){
    if(portable&&k>=16)k=Math.max(8,Math.floor(k*(r<.119?.55:.81)))
    this.add(store('c'+[top/r,k],()=>new T.CylinderGeometry(top/r,1,1,k)),c,rot(rx,0,rz).setPosition(x,y,z),V(r,h,r))
  }
  disc(x,y,z,r,h,c,k=32,t=r){this.cyl(x,y,z,r,h,c,t,k,PI/2)}
  ring(x,y,z,r,t,c,k=48,rx=0,ry=0){
    if(portable)k=Math.max(10,Math.round(k*.72))
    this.add(store('o'+[r,t,k],()=>new T.TorusGeometry(r,t,portable?5:8,k)),c,rot(rx,ry,0).setPosition(x,y,z))
  }
  rim(x,y,z,inner,outer,h,c,k=64,bevel=.013) {
    const b=Math.min(bevel,h*.35,(outer-inner)*.4),a=h/2
    this.lathe(x,y,z,[[inner,-a+b],[inner+b,-a],[outer-b,-a],[outer,-a+b],[outer,a-b],[outer-b,a],[inner+b,a],[inner,a-b],[inner,-a+b]],c,k,PI/2)
  }
  ball(x,y,z,w,c,h=w,d=w,k=16) {
    if(portable)k=w<.06?5:Math.max(7,Math.round(k*.77))
    this.add(store('s'+k,()=>new T.SphereGeometry(1,k,Math.max(6,k*.625|0))),c,new T.Matrix4().setPosition(x,y,z),V(w,h,d))
  }
  lathe(x,y,z,profile,c,k=48,rx=0,rz=0){
    if(portable)k=Math.max(12,Math.round(k*.76))
    this.add(new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),k),c,rot(rx,0,rz).setPosition(x,y,z))
  }
  rod(a,b,r,c,k=10,r2=r){
    const line=V(...b).sub(V(...a)),mid=V(...a).lerp(V(...b),.5)
    const mat=new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),line.clone().normalize())).setPosition(mid)
    this.add(store('r'+[k,r2/r],()=>new T.CylinderGeometry(r2/r,1,1,k)),c,mat,V(r,line.length(),r))
  }
  curve(points,r,c,sides=6,res=14,closed=false){
    if(portable){res=Math.max(4,Math.round(res*.69));sides=Math.max(4,sides-2)}
    this.add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a)),closed),res,r,sides,closed),c,new T.Matrix4())
  }
  flat(points,z,h,c,b=.008){
    const shape=new T.Shape(points.map(a=>new T.Vector2(...a)))
    this.add(new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:b>0,bevelSegments:1,bevelThickness:b,bevelSize:b}),c,new T.Matrix4().setPosition(0,0,z-h/2))
  }
}
export function world(canvas){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:true})
  renderer.setClearColor(0x000000,0)
  const camera=new T.PerspectiveCamera(32,16/9,.06,100)
  const scene=new T.Scene(), figures=new T.Group()
  scene.add(figures)
  const shadowCam=new T.OrthographicCamera(-8,8,8,-8,.1,40)
  const key=V(-.48,.86,.72).normalize()
  shadowCam.position.copy(key).multiplyScalar(20).add(V(0,2.6,0))
  shadowCam.lookAt(0,2.6,0);shadowCam.updateMatrixWorld()
  const gl=renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info')
  const soft=info && /swiftshader|llvmpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  portable=!!soft
  const side=soft?1536:2048
  const depth=new T.DepthTexture(side,side,T.UnsignedIntType)
  const shadowTarget=new T.WebGLRenderTarget(side,side,{depthTexture:depth})
  const grain=new Uint8Array(256*256)
  for(let i=0;i<grain.length;i++)grain[i]=random()*255
  const texture=new T.DataTexture(grain,256,256,T.RedFormat)
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.magFilter=T.LinearFilter; texture.generateMipmaps=true
  texture.minFilter=T.LinearMipmapLinearFilter;texture.needsUpdate=true
  const uniforms={key:{value:key},shadow:{value:depth},ls:{value:new T.Matrix4().multiplyMatrices(shadowCam.projectionMatrix,shadowCam.matrixWorldInverse)},noiseTex:{value:texture}}
  // A studio light rig in display space. The reflections model long strip
  // lights, cool skylight and two warm paper screens flanking the gears.
  const surface=new T.ShaderMaterial({uniforms,defines:soft?{PORTABLE:1}:{},
    vertexShader:`
      attribute vec4 pigment,local;
      varying vec4 col,uv3;
      varying vec3 wp,wn,sc;
      uniform mat4 ls;
      void main(){
        col=pigment;uv3=local;
        vec4 mp=vec4(position,1.);
        #ifdef USE_INSTANCING
          mp=instanceMatrix*mp;
        #endif
        vec4 p=modelMatrix*mp;
        wn=mat3(modelMatrix)*normal;
        wp=p.xyz;
        sc=(ls*vec4(wp+wn*.012,1.)).xyz*.5+.5;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader:`
      uniform vec3 key;
      uniform sampler2D shadow,noiseTex;
      varying vec4 col,uv3;
      varying vec3 wp,wn,sc;
      float noise(vec2 p){return texture2D(noiseTex,p).r-.5;}
      float shade(){
        if(max(abs(sc.x-.5),abs(sc.y-.5))>.499)return .83;
        #ifdef PORTABLE
          return smoothstep(-.00063,.00063,texture2D(shadow,sc.xy).r-sc.z+.00062);
        #else
        float v=0.;
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
          float d=texture2D(shadow,sc.xy+vec2(float(i),float(j))*.00085).r;
          v+=smoothstep(-.00036,.00036,d-sc.z+.00042);
        }
        return v/9.;
        #endif
      }
      float lobe(vec3 R,vec3 dir,float f) {return pow(max(0.,dot(R,normalize(dir))),f);}
      void main(){
        vec3 n=normalize(wn),v=normalize(cameraPosition-wp);
        vec3 R=reflect(-v,n);
        float nv=max(0.,dot(n,v)), m=col.w,f=pow(1.-nv,3.);
        vec3 base=col.rgb;vec3 p=uv3.xyz;
        vec2 st=vec2(p.x+.59*p.z,p.y-.52*p.z);
        float freckle=noise(st*.66), cloud=noise(st*.032);
        float k=uv3.w;
        float grain=cloud*.088+freckle*.105;
        if(k>.5&&k<1.5){
          vec2 g=vec2(p.x*.047+p.z*.13,p.y*.37+p.z*.34+cloud*.008);
          grain+=noise(g)*.28+noise(g*vec2(.2,.22))*.18;
        }
        base*=1.+grain;
        float diff=max(0.,dot(n,key));
        float sh=shade();
        float edge=pow(max(0.,dot(n,normalize(vec3(.84,.67,-.4)))),2.);
        float oc=clamp((wp.z+1.68)*.36+.4,.32,1.);
        vec3 sky=vec3(.44,.51,.60)+n.y*vec3(.12,.14,.19);
        vec3 warm=vec3(1.,.84,.62);
        vec3 light=sky*oc+vec3(.97,.854,.694)*diff*(.16+.84*sh)+vec3(.29,.46,.56)*edge;
        light+=vec3(.18,.095,.044)*max(0.,-n.y);
        vec3 c=base*light;
        float a=lobe(R,key,36.);
        float softbox=lobe(R,vec3(.82,.25,.65),24.);
        float skylight=lobe(R,vec3(-.83,.25,-.4),10.);
        float stripe=pow(max(0.,1.-abs(R.y-.4)),13.);
        vec3 env=vec3(.33,.38,.48)+max(R.y,0.)*vec3(.85,.86,.88)
          +warm*(a*1.6+stripe*.9)+vec3(1.,.86,.63)*softbox*1.7
          +vec3(.8,1.,1.1)*skylight;
        c=mix(c,c*.54+base*env*(.58+.25*sh),m);
        c+=(.07+.51*m)*(warm*(.58*a+.62*lobe(R,key,125.)+.38*stripe)*(.4+.6*sh)
          +softbox*vec3(.56,.51,.36)+skylight*vec3(.28,.6,.78));
        c+=f*(vec3(.13,.21,.23)+m*vec3(.38,.32,.16))*(.35+max(n.y,0.)+.45*abs(n.x));
        if(k>1.5&&k<2.5)c=base*vec3(1.24,1.08,.95)*(.87+.19*nv);
        if(k>3.5)c=base*(.78+.14*nv+.07*n.y+.1*diff+.104*noise(st*vec2(.22,.47)));
        if(k>2.5&&k<3.5)c=base*(.58+.48*nv+.27*n.y)+vec3(.36,.51,.5)*(f+stripe+.4*softbox)+.16*sh;
        c=mix(c,vec3(.012,.065,.094),clamp((-wp.z-.9)*.14,0.,.29));
        c*=vec3(1.022,.982,.97)*(.82+.13*clamp(wp.z+.26,0.,1.));
        c*=1.-.13*max(0.,1.-abs(wp.y-2.958)*4.0);
        if(k<1.5)c+=vec3(.028,.012,.006)*max(0.,1.-abs(wp.y-4.75));
        c=mix(c,.81+.207*(1.-exp((.81-c)*4.82)),step(.81,c));
        gl_FragColor=vec4(c,1.);
      }`
  })
  if(soft) {
    // Software renderers use the same studio rig, evaluated per vertex.
    // The hardware path keeps per-pixel highlights on all facets.
    surface.vertexShader=surface.vertexShader.replace('void main()',`
      varying vec3 direct;
      uniform vec3 key;
      float lobe(vec3 R,vec3 dir,float a){return pow(max(0.,dot(R,normalize(dir))),a);}
      void main()`).replace('gl_Position=',`
        vec3 n=wn,v=normalize(cameraPosition-wp),R=reflect(-v,n);
        float m=col.w,nv=max(0.,dot(n,v)),diff=max(0.,dot(n,key)),k=local.w;
        vec3 base=col.rgb;
        vec3 amb=vec3(.44,.51,.6)+n.y*vec3(.12,.14,.19)+vec3(.17,.09,.04)*max(-n.y,0.);
        vec3 edge=vec3(.29,.46,.56)*lobe(n,vec3(.84,.67,-.4),2.);
        float occ=clamp((wp.z+1.68)*.36+.4,.32,1.);
        vec3 a=base*(amb*occ+edge);
        vec3 warm=vec3(1.,.84,.62);
        float spec=lobe(R,key,33.);
        float softbox=lobe(R,vec3(.82,.25,.65),22.);
        float blue=lobe(R,vec3(-.83,.25,-.4),10.);
        float stripe=pow(max(0.,1.-abs(R.y-.4)),11.);
        float f=pow(1.-nv,3.);
        vec3 env=vec3(.33,.38,.48)+max(R.y,0.)*.87+warm*(1.55*spec+.94*stripe+1.7*softbox)+vec3(.8,1.,1.1)*blue;
        vec3 lit=mix(a,a*.54+base*env*.58,m);
        lit+=(.07+.51*m)*(warm*(.45*spec+.30*stripe)+softbox*vec3(.56,.51,.36)+blue*vec3(.28,.6,.78));
        lit+=f*(vec3(.13,.21,.23)+m*vec3(.38,.32,.16))*(.35+max(n.y,0.)+.45*abs(n.x));
        direct=base*vec3(.97,.854,.694)*diff*(1.-.46*m)+m*base*env*.25+m*warm*spec*.32;
        if(k>1.5){
          direct=vec3(0.);
          if(k<2.5)lit=base*vec3(1.24,1.08,.95)*(.87+.19*nv);
          else if(k<3.5)lit=base*(.58+.48*nv+.27*n.y)+vec3(.36,.51,.5)*(f+stripe+.4*softbox)+.11;
          else lit=base*(.78+.14*nv+.07*n.y+.095*diff);
        }
        if(k<1.5)lit+=vec3(.028,.012,.006)*max(0.,1.-abs(wp.y-4.75));
        lit=mix(lit,vec3(.012,.065,.094),clamp((-wp.z-.9)*.14,0.,.29));
        col=vec4(lit,(.82+.13*clamp(wp.z+.26,0.,1.))*(1.-.13*max(0.,1.-abs(wp.y-2.958)*4.)));
        uv3.xy=vec2(local.x+.59*local.z,local.y-.52*local.z)*.32;
        if(k==1. || k==4.)uv3.xy=vec2(local.x*.044+local.z*.13,local.y*.41+local.z*.35);
        uv3.z=k==1.?.28:.123;
        gl_Position=`)
    surface.fragmentShader=`
      uniform sampler2D shadow,noiseTex;
      varying vec4 col,uv3;
      varying vec3 direct,sc;
      void main(){
        float sh=smoothstep(-.00058,.00058,texture2D(shadow,sc.xy).r-sc.z+.00056);
        float grain=(texture2D(noiseTex,uv3.xy).r-.5)*uv3.z;
        vec3 c=(col.rgb+direct*(.16+.84*sh))*(col.a*(1.+grain))*vec3(1.022,.982,.97);
        vec3 over=max(vec3(0.),c-.8);
        gl_FragColor=vec4(min(c,vec3(.8))+over/(1.+over*4.63),1.);
      }`
    texture.minFilter=T.LinearFilter
    texture.generateMipmaps=false
  }
  const shadowMat=new T.MeshBasicMaterial({color:0xffffff,colorWrite:false})
  const animated=[],fixed=[],polar=V(.949,1.76,0).normalize()
  let baked=false
  function build(fn,body,x=0,y=0,z=0,axis='z'){
    const draw=new Draw()
    if(!body)draw.batches={}
    fn(draw)
    if(!body) {
      for(const item of Object.values(draw.batches)){
        const piece=new T.Mesh(item.geometry(),surface)
        piece.geometry.computeBoundingBox()
        piece.renderOrder=-Math.round(piece.geometry.boundingBox.getCenter(V()).z*5)
        figures.add(piece)
        fixed.push(piece)
      }
      return
    }
    const mesh=new T.Mesh(draw.geometry(),surface)
    mesh.position.set(x,y,z)
    mesh.renderOrder=-6
    if(body)animated.push({mesh,body,axis})
    figures.add(mesh)
    return mesh
  }
  const frustum=new T.Frustum(), PV=new T.Matrix4()
  return {renderer,camera,scene,figures,surface,build,soft,
    draw(sim){
      for(const b of animated){
        const q=sim[b.body].q
        if(b.axis==='polar')b.mesh.quaternion.setFromAxisAngle(polar,q)
        else b.mesh.rotation[b.axis]=q
      }
      // The fixed beams, roofs and carved screens cast a static depth map
      // on software WebGL. GPU playback also updates moving shadows.
      if(!soft || !baked){
        if(soft)for(const m of figures.children) m.visible=fixed.includes(m)
        else for(const f of fixed)f.visible=true
        scene.overrideMaterial=shadowMat
        renderer.setRenderTarget(shadowTarget);renderer.render(scene,shadowCam)
        scene.overrideMaterial=null
        if(soft)for(const m of figures.children)m.visible=true
        baked=true
      }
      frustum.setFromProjectionMatrix(PV.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
      for(const f of fixed) f.visible=frustum.intersectsBox(f.geometry.boundingBox)
      renderer.setRenderTarget(null);renderer.render(scene,camera)
    }}
}
