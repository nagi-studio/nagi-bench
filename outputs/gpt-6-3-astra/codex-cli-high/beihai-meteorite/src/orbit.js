import {T,V,group,mesh,batch,put,rng,glow,dust,PI,tau,cos,sin,clamp,tex,abs,mix} from './world'
import {voxelSphere} from '@agentbench/voxel-kit'

// Noise in object space keeps the weather attached to the globe during a roll.
function noise(x,y,z){
 const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z)
 x-=a;y-=b;z-=c
 const n=(i,j,k)=>{let h=Math.imul(i,1629371)^Math.imul(j,75149)^Math.imul(k,177571);h=Math.imul(h^(h>>>14),0x85ebca6b);return ((h^(h>>>13))>>>0)/4294967295}
 const u=(j,k)=>mix(n(a,j,k),n(a+1,j,k),x)
 const v=k=>mix(u(b,k),u(b+1,k),y)
 return mix(v(c),v(c+1),z)
}
export function cosmos(camera){
 const root=group(camera),r=rng(44)
 const stars=group(root)
 for(let j=0;j<3;j++){
  let pts=dust(stars,[4600,1500,320][j],j+2,2050,1100,290,[0xa2c0ed,0xffedcf,0xcdedff][j],[1.65,2.25,3.1][j])
  pts.position.z=-800;pts.material.opacity=[.7,.9,1][j]
 }
 let cloud=tex(512,256,(c,w,h)=>{
  let img=c.createImageData(w,h)
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   let x=i/39,y=j/38
   let a=noise(x,y,8)*.46+noise(x*3,y*3,3)*.29+noise(x*8,y*8,9)*.18+r()*.12
   let d=(y-3.2+.27*(x-5)+a*.8)
   let m=clamp((a-.19)*.7/(1+d*d))
   img.data.set([43+55*m,69+47*m,102+40*m,m*255],(j*w+i)*4)
  }
  c.putImageData(img,0,0)
 })
 const mist=mesh(stars,new T.PlaneGeometry(1780,890),new T.MeshBasicMaterial({map:cloud,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),0,0,-1020)
 const R=62,ice=[0xa7bdc7,0xc9e0e5,0xecffff]
 const shape=voxelSphere(R,(i,j,k,d)=>{
  if(d<.96)return 0x104c75
  let x=(i-R)/R,y=(j-R)/R,z=(k-R)/R
  const n=(a,s=0)=>noise((x+5)*a,(y+7)*a,(z+6)*a+s)
  let land=n(3)*.57+n(7)*.23+n(16)*.13+n(40)*.07
  let u=x*6,v=y*12+sin(x*6+z)*1.6+n(6)*1.9
  let vap=noise(u,v,z*6)*.45+noise(u*2,v*2,z*9)*.27+n(29)*.17+r()*.11
  if(vap>.568||abs(y)>.93)return ice[Math.min(2,Math.floor((vap-.56)*16))]
  if(land>.545)return land>.61?0x426773:0x558785
  return land>.52?0x167ca1:[0x104681,0x144e89,0x185896][Math.floor(r()*3)]
 },{voxel:1/R})
 const globe=group(root)
 let earth=mesh(globe,shape,new T.ShaderMaterial({vertexColors:true,vertexShader:`
 varying vec3 coord,shade,fac;
 void main(){coord=mat3(modelViewMatrix)*position;fac=normalMatrix*normal;shade=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`
 varying vec3 coord,shade,fac;
 void main(){
 vec3 n=normalize(coord),l=normalize(vec3(.59,.77,-.23)),eye=vec3(0,0,1);
 float d=dot(n,l),sun=smoothstep(-.18,.45,d);
 float limb=pow(1.-clamp(dot(n,eye),0.,1.),3.);
 float spec=pow(max(0.,dot(normalize(l+eye),n)),64.);
 float grid=dot(normalize(fac),l)*.25+.84;
 vec3 day=shade*vec3(.84,1.02,1.26)*grid*(.23+1.04*max(0.,d));
 vec3 night=shade*vec3(.017,.035,.074)*grid+vec3(.002,.006,.018);
 vec3 col=mix(night,day,sun)+vec3(1.,.46,.15)*spec;
 col+=vec3(.09,.39,1.04)*limb*(.12+sun*1.65);
 col+=vec3(1.32,.42,.092)*pow(max(0.,dot(n,normalize(vec3(.61,.79,.05)))),23.)*1.3;
 gl_FragColor=vec4(col,1.);
 }`}))
 const corona=mesh(globe,new T.PlaneGeometry(2.7,2.7),new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:'varying vec2 u;void main(){u=(uv-.5)*2.7;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 u;void main(){
    float d=abs(length(u)-1.);vec3 c=vec3(.065,.35,.97)*(.08+smoothstep(-.32,.8,dot(u,vec2(.55,.75))));
    gl_FragColor=vec4(c,(1.48*exp(-d*65.)+.16*exp(-d*15.)));}`}))
 const dawn=group(root)
 const fire=[glow(dawn,0xff8229,0,0,0,1,1,1),glow(dawn,0xffb859,0,0,0,1,1,1),glow(dawn,0xffedbc,0,0,0,1,1,1),glow(dawn,0xfda969,0,0,0,1,1,1)]
 const disc=mesh(dawn,voxelSphere(9,0xffffff,{voxel:.0018}),new T.MeshBasicMaterial({color:0xfff5cf}))
 return (t,x=0,y=-2,radius=0,br=0)=>{
  root.visible=true
  let h=2*Math.tan(camera.fov*PI/360)
  stars.rotation.z=t*.0014;stars.position.x=sin(t*.057)*31
  globe.visible=radius>0;dawn.visible=br>.001
  if(!radius)return
  let depth=202,dh=h*depth
  globe.position.set(x*dh,y*dh,-depth)
  globe.quaternion.setFromUnitVectors(V(0,0,1),globe.position.clone().normalize().negate())
  globe.scale.setScalar(radius*dh/Math.sqrt(1+(radius*h)**2))
  earth.rotation.set(.39,.32+t*.009,.26)
  const p=V(x+.61*radius,y+.793*radius,0)
  dawn.position.set(p.x*h*79,p.y*h*79,-79)
  dawn.scale.setScalar(79*h)
  fire.forEach((o,i)=>{o.scale.set([1.12,.44,.18,1.48][i],[1.12,.44,.18,.019][i],1);o.material.opacity=[.78,1.3,2,.5][i]*br})
  disc.scale.setScalar(clamp(br))
 }
}
export function station(p){
 const g=group(p),stone=batch(g),glass=batch(g,true),r=rng(9)
 const silver=0x9babba,white=0xe8e2ca,ink=0x1a2636,copper=0xc46526,blue=0x2c4564
 for(let j=0;j<80;j++){
  let theta=j/80*tau,s=sin(theta),c=cos(theta)
  function unit(col,a,b,z,w,h,d,lit=false){(lit?glass:stone)(col,a*c-b*s,a*s+b*c,z,w,h,d,0,0,theta)}
  unit(ink,6,0,0,1.08,.51,.96)
  unit(silver,6,0,0,.92,.45,1.19)
  unit(j%8===0?copper:white,6.23,0,0,.42,.432,1.32)
  unit(blue,5.74,0,0,.18,.468,1.25)
  for(let k=0;k<4;k++){
   unit(r()>.35?0xffde90:0x446486,5.75,k*.095-.15,.636,.079,.063,.02,true)
   unit(r()>.65?0xa6dcff:0x39485b,6.56,0,k*.25-.34,.03,.2,.11,true)
  }
  unit(white,5.38,0,0,.11,.45,.33)
  if(j%2==0){unit(ink,6.74,0,0,.14,.98,.23);unit(silver,6.71,0,0,.19,.13,.94)}
  if(j%10==0){
   unit(ink,3.3,0,0,5,.3,.45);unit(white,3.3,0,.22,5,.15,.12)
   unit(silver,3.24,.22,-.22,5,.048,.06);unit(silver,3.24,-.22,-.22,5,.048,.06)
   for(let i=1;i<6;i++)unit(i==2?copper:silver,i,0,.02,.26,.49,.68)
   unit(white,6,0,0,1.52,.62,1.78);unit(copper,6,0,.9,1.04,.48,.15)
   unit(white,7,0,0,1.38,.088,.089);unit(0xff6746,7.68,0,0,.072,.076,.094,true)
  }
 }
 for(let i=-5;i<=6;i++){
  let w=abs(i)<3?2.4:1.35
  stone(i%3?white:ink,0,0,i*.4,w,w,.37,0,0,i*.21)
 }
 stone(copper,0,0,2.58,1.21,1.21,.28);stone(blue,0,0,2.75,.9,.9,.2)
 glass(0x98ecff,0,0,2.86,.43,.43,.05)
 for(let x of [-1,1]){
  stone(silver,5.1*x,0,-2,10,.16,.22)
  for(let i=0;i<7;i++){
   let a=x*(2.28+i*1.23)
   stone(ink,a,0,-2,1.17,3.18,.09)
   for(let j=-4;j<=4;j++){
    stone(j%2?0x35457f:0x283c68,a,j*.34,-1.92,1.02,.31,.08)
    stone(copper,a,j*.34,-1.876,.026,.31,.01)
   }
  }
 }
 stone(0xb4b5ae,0,-22,-2.4,.08,44,.08)
 stone.end();glass.end()
 return g
}
