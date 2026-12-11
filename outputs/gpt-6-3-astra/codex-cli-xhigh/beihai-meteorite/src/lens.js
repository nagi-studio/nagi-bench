import {lightPass} from './software'
import {T} from './lib'
export function lens(){
 const renderer=new T.WebGLRenderer({powerPreference:'high-performance',antialias:false,alpha:false})

 const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
 const software=ext&&/swiftshader|llvmpipe/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
 renderer.shadowMap.enabled=!software
 renderer.shadowMap.type=T.PCFShadowMap
 const paint=software?lightPass():(scene,renderer,camera)=>renderer.render(scene,camera)
 const screen=new T.WebGLRenderTarget(4,4,{depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)})
 // Radiance is stored linearly, with an sRGB attachment for shadow precision.
 screen.texture.colorSpace=T.SRGBColorSpace
 const quad=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const uniforms={img:{value:screen.texture},depthTex:{value:screen.depthTexture},texel:{value:new T.Vector2()},focus:{value:1},blur:{value:1},time:{value:0},fade:{value:1},wash:{value:0}}
 const post=new T.ShaderMaterial({defines:{TAPS:software?5:12},uniforms,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 uniform sampler2D img,depthTex;
 uniform vec2 texel;
 uniform float focus,blur,time,fade,wash;
 varying vec2 v;
 float grain(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 void main(){
 vec2 uv=v;
 float d=texture2D(depthTex,uv).x;
 float invz=40.-d*(40.-.0002);
 float r=clamp(abs(focus*invz-1.)*blur,0.,1.);
 vec3 c=texture2D(img,uv).rgb;
 vec3 sum=c;
 vec2 offset=vec2(0.,1.);
 mat2 spin=mat2(-.7374,.67549,-.67549,-.7374);
 float noise=grain(gl_FragCoord.xy+floor(time*24.)*11.);
 if(r>.035){
 for(int i=0;i<TAPS;i++){
 offset=spin*offset;
 vec2 q=uv+texel*offset*sqrt(float(i)+.5)*r*.0032/texel.y;
 sum+=texture2D(img,q).rgb;
 }
 c=mix(c,sum/(float(TAPS)+1.),smoothstep(.035,.1,r));}
 float rr=dot(uv-.5,uv-.5);
 c*=1.06-.93*rr;
 c=pow(max(c,vec3(0.)),vec3(.49)) * 1.045;
 c+=vec3(.006,.012,.027)*(1.-c);
 c+=vec3(.89,.75,.55)*wash;
 c+=(noise-.5)*.026;
 gl_FragColor=vec4(c*fade,1.);
 }`})
 quad.add(new T.Mesh(new T.PlaneGeometry(2,2),post))
 let ratio=1
 return {fx:uniforms,domElement:renderer.domElement,setPixelRatio(r){ratio=r},
 setSize(w,h){let a=Math.round(Math.min(w*ratio,software?752:1728)),b=Math.round(a*h/w);renderer.setSize(a,b,false);screen.setSize(a,b);uniforms.texel.value.set(1/a,1/b)},
 render(scene,camera){renderer.setRenderTarget(screen);paint(scene,renderer,camera);renderer.setRenderTarget(null);renderer.render(quad,ortho)},dispose(){renderer.dispose()}}
}
