import {voxelSphere} from '@agentbench/voxel-kit'
import {T,v,pi,tau,sin,cos,mix,min,max,sat,floor,abs,rng,s,group,mesh,box,lit,mat,glow,plane,batch,put} from './art.js'
import {camera} from './optics.js'
function clouds(){
  const random=rng(713)
  const a=Float32Array.from({length:65536},()=>random())
  const g=(x,y,z)=>a[(x+y*171+z*2297)&65535]
  return (x,y,z)=>{
    const X=floor(x),Y=floor(y),Z=floor(z)
    let f=s(x-X,0,1),h=s(y-Y,0,1),k=s(z-Z,0,1)
    const row=z=>mix(mix(g(X,Y,z),g(X+1,Y,z),f),mix(g(X,Y+1,z),g(X+1,Y+1,z),f),h)
    return mix(row(Z),row(Z+1),k)
  }
}
function world(){
  const n=clouds(),random=rng(419)
  const color=new T.Color(),water=new T.Color(0x064294),coast=new T.Color(0x2aadc1),ground=new T.Color(0x356c69),sand=new T.Color(0xdcb792),snow=new T.Color(0xfffaf0)
  const radius=60
  const geometry=voxelSphere(radius,(i,j,k,d)=>{
    if(d<.951)return 0x062942
    const x=(i+.5-radius)/radius,y=(j+.5-radius)/radius,z=(k+.5-radius)/radius
    const octave=(scale)=>n(x*scale+13,y*scale,z*scale)
    const land=octave(3.1)*.49+octave(7.6)*.23+octave(15)*.14+octave(34)*.09+octave(67)*.05
    const wrap=n(4*x+35,4*y,4*z),shear=y*13+wrap*5+sin(7*x+4*z)*.75
    const vapor=.52*n(8*x,shear,9*z)+.26*n(20*x,shear*3.2,18*z)+.14*n(50*x,shear*6,48*z)+.08*random()
    if(land>.559)color.copy(ground).lerp(sand,s(octave(4.5)+land*.28,.45,.98)*.85)
    else color.copy(water).multiplyScalar(.36+octave(5)).lerp(coast,s(land,.47,.58)*.7)
    return color.lerp(snow,max(s(vapor,.485,.69),s(abs(y),.8,.95))).getHex()
  },{voxel:1/radius})
  const material=new T.ShaderMaterial({
    uniforms:{sun:{value:v(0,1,0)}},vertexColors:true,
    vertexShader:`varying vec3 paint,n,f;
    void main(){
      paint=color;
      n=normalize(normalMatrix*normalize(position));
      f=normalize(normalMatrix*normal);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader:`uniform vec3 sun;
    varying vec3 paint,n,f;
    void main(){
      vec3 r=normalize(n);
      float k=dot(r,sun);
      float day=smoothstep(-.12,.64,k);
      float rim=pow(1.-abs(r.z),3.);
      float glow=pow(max(dot(r,normalize(vec3(sun.xy,.46))),0.),20.);
      float sunup=smoothstep(-.05,.47,k);
      vec3 night=vec3(.002,.012,.049)+paint*vec3(.015,.049,.096);
      vec3 light=paint*mix(vec3(1.7,.65,.41),vec3(1.35,1.45,1.78),sunup);
      light*=.82+max(dot(normalize(f),sun),0.)*.38;
      vec3 planet=mix(night,light,day);
      planet+=vec3(.018,.158,.55)*rim*(.55+day*2.7);
      planet+=vec3(1.6,.53,.11)*glow*(.18+rim*2.2);
      planet+=vec3(.24,.062,.02)*smoothstep(.85,1.,k);
      gl_FragColor=vec4(planet,1.);
    }`
  })
  return new T.Mesh(geometry,material)
}
function starField(){
  const random=rng(921),points=[],colors=[]
  for(let i=0;i<19300;i++){
    const a=random()*tau,b=random()*2-1
    const pos=v(Math.cos(a)*Math.sqrt(1-b*b),b,Math.sin(a)*Math.sqrt(1-b*b))
    if(i>9600){
      pos.y=pos.x*.27+pos.z*.19+(random()+random()-1)*.25
      pos.normalize()
    }
    points.push(...pos.multiplyScalar(420).toArray())
    const power=(i>9600?.075:1)*(.04+Math.pow(random(),7)*1.9)
    colors.push(power*(.47+random()*.63),power*.84,power*(.83+random()*.61))
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  return new T.Points(geo,new T.ShaderMaterial({
    vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`varying vec3 c; void main(){c=color; gl_PointSize=1.1+min(2.,c.g); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 c; void main(){gl_FragColor=vec4(c,smoothstep(0.,.5,.5-length(gl_PointCoord-.5))*.87);}`
  }))
}
// Coordinates of the distant globe are given in fractions of gate height on the camera plane.
export function sky(){
  const g=group(),stars=starField(),earth=world(),halo=group(g),fire=group(g)
  g.add(stars);halo.add(earth)
  const atmosphere=plane(halo,0,0,0,2.94,2.94,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:'varying vec2 q; void main(){q=(uv-.5)*2.94;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 q;void main(){
      float r=length(q)-1.;
      vec3 air=vec3(.02,.13,.34)*(.35+smoothstep(-.8,.88,q.y)*.85);
      gl_FragColor=vec4(air*(exp(-max(0.,r)*56.)*1.45+exp(-max(0.,r)*10.)*.21),smoothstep(-.047,-.015,r));
    }`
  }))
  const rays=[
    glow(fire,0xff6116,0,0,0,2.1,2.1,.36),glow(fire,0xff7921,0,0,0,.85,.85,1.3),
    glow(fire,0xffce82,0,0,0,.32,.32,2.9),glow(fire,0xfff1c2,0,0,0,.126,.126,10),
    glow(fire,0xff8030,0,0,0,1.7,.012,1.3),glow(fire,0xffcd7d,0,0,0,.55,.039,1.85)]
  const disc=mesh(fire,voxelSphere(8,0xfffaef,{voxel:.0056}),lit(0xfff1bc,8))
  const set=(parent,t,x,y,r,theta=1.4,setting=.0,turn=.42)=>{
    parent.add(g);stars.position.copy(camera.position)
    halo.visible=r>0;fire.visible=r>0&&setting<1.2
    if(r<=0)return
    const h=2*Math.tan(camera.fov*pi/360),dist=187
    const direction=v(h*x,h*y,-1),len=direction.length()
    let size=h*r/Math.sqrt(1+(h*r/len)**2)
    halo.position.copy(direction).multiplyScalar(dist).applyQuaternion(camera.quaternion).add(camera.position)
    halo.quaternion.copy(camera.quaternion)
    halo.scale.setScalar(size*dist);earth.rotation.set(.21,turn+t*.0019,.31)
    const a=cos(theta),b=sin(theta)
    const towards=direction.clone().normalize().negate()
    atmosphere.quaternion.setFromUnitVectors(v(0,0,1),towards)
    atmosphere.scale.setScalar(1/Math.sqrt(1-(size/len)**2))
    const tangent=v(a,b,0).projectOnPlane(towards).normalize()
    const light=tangent.clone().addScaledVector(towards,-.36-setting*.39).normalize()
    earth.material.uniforms.sun.value.copy(light)
    const sunPos=direction.clone().addScaledVector(tangent,size*atmosphere.scale.x*(1.016-.063*setting))
    fire.position.copy(sunPos.multiplyScalar(dist).applyQuaternion(camera.quaternion)).add(camera.position)
    fire.scale.setScalar(h*dist*(1-.36*sat(setting)))
    rays.forEach((o,i)=>{
      o.material.depthTest=i===3
      o.material.opacity=[.31,.94,2.2,9,1.08,1.55][i]*(1-s(setting,.2,1.14))
    })
    disc.visible=setting<1
  }
  return set
}
export function wheel(p){
  const hub=group(p),steel=mat(0x8394a3,.52,.45),silver=mat(0xdbe1dc,.47,.32),dark=mat(0x273749,.58,.45)
  const gold=mat(0xc08239,.43,.35),glass=mat(0x124474,.32,.45),cyan=lit(0x7eddff,2.6),amber=lit(0xffad4e,4.1)
  const random=rng(692)
  for(let i=0;i<56;i++){
    const seg=group(hub);seg.rotation.z=i*tau/56
    const big=i%7===0
    box(seg,0,10,0,1.18,1.15,1.88,dark)
    for(let k of [-1,1]){
      box(seg,0,10.27,k*.78,1.18,.91,.55,steel)
      box(seg,0,10.15,k*1.06,1.065,.57,.18,i%4===2?gold:silver)
      box(seg,0,9.57,k*.88,1.13,.16,.38,silver)
      box(seg,0,10.8,k*.47,1.17,.085,.14,steel)
      box(seg,.52,10.09,k*1.15,.065,.93,.09,dark)
      for(let j=0;j<4;j++)box(seg,-.38+j*.232,10.09,k*1.16,.17,.1,.04,random()>.61?dark:random()>.22?cyan:amber)
    }
    box(seg,0,10.64,0,1.09,.2,1.94,i%3?steel:silver)
    box(seg,.28,10.8,.42,.36,.14,.75,dark)
    box(seg,-.26,10.8,.34,.3,.26,.41,steel)
    box(seg,0,9.25,0,.92,.41,1.42,i%3?steel:dark)
    box(seg,0,9.13,.75,.73,.078,.15,i%6===1?amber:cyan)
    if(big){
      box(seg,0,10.15,0,.76,1.94,2.7,dark)
      box(seg,0,10,1.34,.61,1.23,.22,gold)
      box(seg,0,11.51,0,.21,.93,.3,silver)
      box(seg,0,12.04,0,.23,.17,.19,lit(0xff3722,6))
      for(const k of [-1,1]){
        box(seg,k*.31,5.13,0,.16,7.94,.4,silver)
        box(seg,0,5.13,k*.33,.18,7.94,.1,steel)
        box(seg,0,7.15,k*.46,.69,1.42,.23,steel)
        box(seg,0,7.16,k*.61,.51,.8,.13,gold)
        box(seg,0,8.83,k*.47,1.42,.53,.23,silver)
      }
      for(let j=0;j<9;j++)box(seg,0,1.9+j*.8,0,.08,1.06,.14,dark).rotation.z=j%2?.68:-.68
    }
    if(i%14===3||i%14===11){
      box(seg,0,12.05,0,.13,2.73,.17,steel)
      for(const k of [-1,1]){
        box(seg,k*1.32,12.51,0,2.64,.12,.15,gold)
        for(let j=0;j<5;j++){
          box(seg,k*(.48+j*.51),12.53,0,.478,1.17,.102,glass)
          box(seg,k*(.48+j*.51),12.53,.055,.036,1.16,.02,steel)
        }
      }
    }
  }
  for(let i=0;i<12;i++){
    let part=group(hub)
    part.rotation.z=tau*i/12
    box(part,0,1,0,.66,1.98,3.34,steel)
    box(part,0,1.83,0,.97,.47,4.42,i%3?dark:gold)
    for(let k of [-1,1]){
      box(part,0,1.53,k*1.82,.73,.41,.68,silver)
      box(part,0,1.8,k*2.24,.86,.12,.1,cyan)
      box(part,0,1.07,k*2.25,.6,.61,1.64,steel)
      box(part,0,.79,k*3.03,.48,.5,.67,i%2?gold:silver)
    }
  }
  box(hub,0,0,0,1.43,1.43,7,dark)
  for(let k of [-1,1]){
    box(hub,0,0,k*5.4,.39,.39,4.8,silver)
    for(let i=0;i<9;i++)box(hub,0,0,k*(3.54+i*.34),.65,.65,.12,dark)
    box(hub,0,0,k*7.96,.46,.46,1.2,gold)
    box(hub,0,0,k*41,.076,.076,66,steel)
  }
  return batch(hub)
}
export function traffic(p){
  const ships=Array.from({length:6},(_,i)=>{
    const o=group(p)
    box(o,0,0,0,.45,.51,1.72,0x657688)
    box(o,0,0,.64,.55,.56,.57,0xe7d3b0)
    box(o,0,0,-.886,.22,.24,.11,lit(0x81cdff,4))
    glow(o,0x56abff,0,0,-1.07,1.4,1.4,.85)
    for(let k of [-1,1])box(o,k*.44,0,0,.34,.15,1.29,0x253c67)
    o.rotation.y=pi/2
    o.scale.setScalar(.38+i*.06)
    return o
  })
  return t=>ships.forEach((o,i)=>{
    o.position.set(((i*17+t*(1+i*.132)+10)%54)-27,sin(12+i*17)*8+sin(i+t*.26)*.54,-15-i*3)
  })
}
