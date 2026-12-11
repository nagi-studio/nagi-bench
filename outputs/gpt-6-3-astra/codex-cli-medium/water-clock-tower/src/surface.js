import * as T from 'three'
// Studio lights and reflected strips. Attenuate the interior towards the
// back wall, retaining a cool bounce along the silhouette.
export function surface(metal){
 return new T.ShaderMaterial({
  vertexColors:true,
  defines:{POLISHED:metal?1:0},
  vertexShader:`
   varying vec3 pigment,world,n,local;
   void main(){
    world=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    local=position;
    pigment=color;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
   }`,
  fragmentShader:`
   varying vec3 pigment,world,n,local;
   void main(){
    vec3 N=normalize(n),V=normalize(cameraPosition-world);
    vec3 L=normalize(vec3(4.,7.,6.)-world*.44);
    float key=max(dot(L,N),0.);
    float depth=smoothstep(-2.3,1.2,world.z);
    float room=1.-smoothstep(3.1,4.1,world.y);
    float ao=mix(1.,.19+.81*depth,room);
    float rim=max(dot(N,vec3(-.85,.4,-.33)),0.);
    vec3 col=pigment*(vec3(.26,.25,.31)+key*vec3(1.27,1.13,.92)+rim*.83*vec3(.52,.92,1.));
    vec3 R=reflect(-V,N);
    float h=max(0.,dot(R,L));
    float edge=pow(1.-max(.0,dot(N,V)),3.);
    #if POLISHED
     float stripe=R.x+.34*R.y;
     float soft=1.-smoothstep(.0,.52,abs(stripe+.29));
     float glint=1.-smoothstep(.0,.135,abs(stripe+.34));
     col*=.56+soft*.50+glint*.54;
     col+=vec3(1.,.78,.41)*(glint*.106+pow(h,35.)*1.1+.28*edge);
     col+=.28*vec3(.48,.84,1.)*pow(max(0.,-R.x),7.);
    #else
     col+=.12*pow(h,26.)+.12*edge*vec3(.55,.85,1.);
     float u=local.x*23.+local.z*33.+sin(local.y*4.+local.x*7.)*.65;
     col*=.96+.04*sin(6.*u+sin(u*2.));
    #endif
    col*=ao;
    // Ground the posts and the two shaft bearings on the plinth.
    if(world.y< -2.58 && world.y> -2.71){
     vec2 post=abs(world.xz+vec2(.15,0.))-vec2(5.,1.78);
     col*=.52+.48*smoothstep(.15,1.2,length(post));
    }
    gl_FragColor=vec4(sqrt(max(col,vec3(0.))),1.);
   }`
 })
}
