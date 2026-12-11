import {portable} from './portable.js'
import {T,v,mix,sat,sin,cos} from './art.js'
export const camera=new T.PerspectiveCamera(38,2,.035,680)
export const scene=new T.Scene()
export const lens={focus:4,blur:0,time:0,flash:0,fade:0,print:0,bloom:.29}
export function frame(a,b,angle=38,roll=0,blur=.4,focal=0){
  camera.position.set(...a);camera.up.set(0,1,0)
  camera.lookAt(...b);camera.rotateZ(roll)
  camera.fov=angle;camera.updateProjectionMatrix();camera.updateMatrixWorld()
  lens.blur=blur;lens.focus=focal||camera.position.distanceTo(v(...b))
}
export function track(u,a,c,b,d,angle=38,endAngle=angle,roll=0,roll2=roll,blur=.48){
  const lerp=(f,g)=>f.map((n,i)=>mix(n,g[i],u))
  frame(lerp(a,c),lerp(b,d),mix(angle,endAngle,u),mix(roll,roll2,u),blur)
}
export function cutTo(set){
  if(scene.children[0]!==set){scene.clear();scene.add(set)}
  scene.background=set.bg;scene.fog=set.haze
}
// Optical print. Linear HDR lights, two-pass diffusion and a depth-dependent circle of confusion.
export function cinematography(player){
  const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance',alpha:false})
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
  const quad=new T.Scene(), ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const page=new T.Mesh(new T.PlaneGeometry(2,2))
  quad.add(page)
  const hdr=renderer.extensions.has('EXT_color_buffer_float')
  const target=(depthBuffer=false)=>new T.WebGLRenderTarget(8,8,{type:hdr?T.HalfFloatType:T.UnsignedByteType,depthBuffer,stencilBuffer:false})
  const color=target(true), small=target(), diffuse=target()
  color.depthTexture=new T.DepthTexture(8,8)
  const gl=renderer.getContext()
  const slow=/swiftshader|llvmpipe/i.test(gl.getExtension('WEBGL_debug_renderer_info')?gl.getParameter(0x9246):'')
  const basic=slow?portable():null
  if(slow)renderer.shadowMap.enabled=false
  const uniform=value=>({value})
  const size=new T.Vector2(1,1)
  const base={sceneMap:uniform(color.texture),diff:uniform(diffuse.texture),zMap:uniform(color.depthTexture),size:uniform(size),state:uniform(new T.Vector4()),photo:uniform(new T.Vector3())}
  const make=(fragmentShader,uniforms=base)=>new T.ShaderMaterial({
    vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:'varying vec2 u; uniform vec2 size;'+fragmentShader,uniforms,depthTest:false,depthWrite:false
  })
  const smear=make(`
    uniform sampler2D src;
    uniform vec2 stepper;
    void main(){
      vec3 light=vec3(0.);
      for(int i=-5;i<=5;i++){
        float t=float(i);
        vec3 c=texture2D(src,u+t*stepper/size).rgb;
        if(stepper.x>0.) c=max(c-.38,vec3(0.));
        light+=min(c,vec3(6.))*exp(-t*t*.112);
      }
      gl_FragColor=vec4(light*.19,1.);
    }`,{size:base.size,src:uniform(null),stepper:uniform(new T.Vector2())})
  const grade=make(`
    uniform sampler2D sceneMap,zMap,diff;
    uniform vec4 state;
    uniform vec3 photo;
    float depth(vec2 p){return .035/(1.-texture2D(zMap,p).r*.99994853);}
    vec3 stock(vec3 x){
      x=max(vec3(0.),x-.0015);
      return pow(clamp(x*(2.0*x+.24)/(x*(1.94*x+.84)+.21),0.,1.),vec3(.48));
    }
    void main(){
      vec2 p=(u-.5)*2.;
      float d=depth(u);
      float r=clamp(abs(1.-state.x/d)*state.y,0.,1.)*size.y*.012;
      vec3 c=texture2D(sceneMap,u).rgb;
      float sum=1.;
      float contact=0.;
      if(r>.48||d<20.){
        vec2 dir=vec2(.83,.56);
        for(int i=0;i<12;i++){
          dir=mat2(-.737,-.676,.676,-.737)*dir;
          vec2 q=u+max(r,2.5)*dir*sqrt((float(i)+.65)/12.)/size;
          float dz=depth(q);
          float w=smoothstep(.4,1.9,r)*(dz<d*.86?.08:1.);
          c+=texture2D(sceneMap,q).rgb*w;
          sum+=w;
          float delta=(d-dz)/d;
          contact+=smoothstep(.002,.009,delta)*(1.-smoothstep(.018,.062,delta));
        }
      }
      c=c/sum*(1.-contact*.034);
      c+=texture2D(diff,u).rgb*photo.x;
      c*=1.-.245*dot(p,p);
      c=stock(c);
      float l=dot(c,vec3(.25,.64,.11));
      c=mix(vec3(l),c,1.085);
      c+=vec3(.009,.016,.036)*(1.-l);
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(state.z*24.),vec2(.06711,.005837))));
      c=mix(c,vec3(l)*vec3(1.066,.995,.89)+.013,photo.y);
      c+= (grain-.5)*(.027+.055*photo.y);
      c=mix(c,vec3(1.,.98,.91),state.w);
      gl_FragColor=vec4(c*(1.-photo.z),1.);
    }`)
  if(slow){
    grade.fragmentShader=grade.fragmentShader.replace('i<12','i<5').replace('/12.)','/5.)').replace('contact*.034','contact*.074')
    smear.fragmentShader=smear.fragmentShader.replace('i=-5;i<=5','i=-3;i<=3').replace('t*stepper','t*1.6*stepper').replace('t*t*.112','t*t*.26').replace('light*.19','light*.29')
  }
  let fence=null,force=true,lastTime=-1,lastShot=null,litFrame=false
  player.addTypedEventListener('frame',({detail})=>{if(detail.reason==='seek')force=true})
  let viewWidth=0,viewHeight=0,motion=false
  const updateResolution=()=>{
    let w=viewWidth,h=viewHeight
    const scale=Math.min(devicePixelRatio||1.0,slow?(motion?512:1152)/w:1920/w)
    w=Math.max(2,Math.round(w*scale));h=Math.max(2,Math.round(h*scale))
    if(w===size.x&&h===size.y)return
    force=true;size.set(w,h);renderer.setSize(w,h,false);color.setSize(w,h)
    small.setSize(Math.ceil(w/4),Math.ceil(h/4));diffuse.setSize(small.width,small.height)
  }
  const output={
    domElement:renderer.domElement,
    setPixelRatio(){},setSize(w,h){
      viewWidth=w;viewHeight=h;updateResolution()
    },
    render(scene,cam){
      if(motion!==player.isPlaying){motion=player.isPlaying;updateResolution()}
      // Prioritize the head of each shot and shutter flashes, even on a software GPU.
      // Skip redundant in-between frames if the previous draw has not completed yet.
      if(lastShot!==lens.shot||(!litFrame&&lens.flash>.32))force=true
      if(fence){
        if(!force&&motion&&gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)return
        gl.deleteSync(fence);fence=null
      }
      if(!force&&lastTime===lens.time)return
      lastTime=lens.time;lastShot=lens.shot;litFrame=lens.flash>.32;force=false
      basic?.prepare(scene)
      renderer.setRenderTarget(color);renderer.render(scene,cam)
      basic?.restore()
      const pass=(m,out)=>{page.material=m;renderer.setRenderTarget(out);renderer.render(quad,ortho)}
      smear.uniforms.src.value=color.texture;smear.uniforms.stepper.value.set(4,0);pass(smear,small)
      smear.uniforms.src.value=small.texture;smear.uniforms.stepper.value.set(0,4);pass(smear,diffuse)
      base.state.value.set(lens.focus,lens.blur,lens.time,lens.flash)
      base.photo.value.set(lens.bloom,lens.print,lens.fade)
      pass(grade,null)
      if(slow&&motion){fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush()}
    },dispose(){renderer.dispose()}
  }
  if(slow)player.addTypedEventListener('statechange',()=>{
    if(!player.isPlaying)output.render(scene,camera)
  })
  return output
}
