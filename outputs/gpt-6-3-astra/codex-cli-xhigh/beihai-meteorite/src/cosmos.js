import {T,vec,mesh,group,glow,texture,plane,unlit,voxelSphere,rng,batch,block,PI,sin,cos,max,min,pow,abs,floor,mix,S,sat,pos} from './lib'
// Smooth 3D value noise sampled at the centers of the exposed planet cells.
function noise(x,y,z){
 let X=floor(x),Y=floor(y),Z=floor(z),u=S(x-X,0,1),v=S(y-Y,0,1),w=S(z-Z,0,1)
 const h=i=>{i=Math.imul(i^(i>>>15),0x2c1b3c6d);i=Math.imul(i^(i>>>12),0x297a2d39);return ((i^(i>>>15))>>>0)/4294967296}
 let i=X+571*Y+13579*Z
 const layer=j=>mix(mix(h(j),h(j+1),u),mix(h(j+571),h(j+572),u),v)
 return mix(layer(i),layer(i+13579),w)
}
function fbm(x,y,z){
 let r=0,a=.55
 for(let i=0;i<5;i++){r+=a*noise(x,y,z);x=x*2.13+7;y=y*2.13+9;z=z*2.13+7;a*=.47}
 return r
}
let sharedPlanet
function globe(parent){
 const n=52,rand=rng(8)
 const g=sharedPlanet??=voxelSphere(n,(x,y,z,d)=>{
 if(d<1-1.05/n)return 0x305b85
 x=(x-n+.5)/n;y=(y-n+.5)/n;z=(z-n+.5)/n
 let land=fbm(x*4-20,y*4,z*4),bands=fbm(x*4,y*4+2,z*4)*1.7, cloud=fbm(x*7+bands,y*12+bands+sin(7*x+4*z)*.53,z*7+bands)
 let c=new T.Color(0x0d3b74).lerp(new T.Color(0x227eb0),S(land,.25,.57))
 if(land>.54)c.setHex(land<.56?0x48a6bb:land<.62?0x507e77:0xa09476)
 c.lerp(new T.Color(0xf0fafc),max(S(cloud,.475,.68),S(abs(y),.79,.96)))
 if(land>.565&&cloud<.5&&rand()>.88)c.setHex(0xffb645)
 return c.getHex()
 },{voxel:1/n})
 const m=new T.ShaderMaterial({vertexColors:true,uniforms:{light:{value:vec()},spin:{value:0}},
 vertexShader:`
 uniform float spin;
 varying vec3 coord,albedo;
 void main(){
 float a=cos(spin),b=sin(spin);
 coord=mat3(a,0.,b,0.,1.,0.,-b,0.,a)*position;
 albedo=color*(.95+dot(normal,normalize(vec3(-.9,.8,.3)))*.145);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(coord,1.);
 }`,
 fragmentShader:`
 varying vec3 coord,albedo;
 uniform vec3 light;
 void main(){
 vec3 n=normalize(coord);float facing=max(n.z,0.);
 float l=dot(n,light);
 float sun=smoothstep(-.09,.8,l);
 float edge=pow(1.-facing,3.);
 float city=step(.76,albedo.r)*step(albedo.b,.15);
 vec3 deep=vec3(.002,.007,.024)+albedo*vec3(.022,.045,.10)+vec3(.82,.29,.04)*city;
 vec3 noon=(albedo+vec3(.005,.033,.095))*vec3(.98,1.05,1.23);
 vec3 c=mix(deep,noon,sun);
 float glow=smoothstep(.22,1.,dot(n,normalize(vec3(light.xy,.21))));
 float gold=pow(glow,4.)*smoothstep(-.95,-.23,light.z);
 c=mix(c,vec3(1.,.39,.155)*(albedo.r+.37),gold*.91);
 c+=vec3(1.2,.49,.14)*pow(glow,15.)*smoothstep(-.94,-.17,light.z)*(.5+albedo.r);
 c+=edge*mix(vec3(.084,.33,.79),vec3(1.3,.72,.33),glow);
 gl_FragColor=vec4(c,1.);
 }`})
 return mesh(parent,g,m)
}
export function sky(p){
 const rand=rng(27),g=group(p),field=new T.BufferGeometry(),coords=[],colors=[],sizes=[]
 // A broken, cool band of faint stars and knots across the ecliptic.
 for(let i=0;i<19400;i++){
 let a=rand()*PI*2,b=i<9800?Math.asin(rand()*2-1):.3*sin(2*a)+.14+(rand()+rand()+rand()-1.5)*.21+.041*cos(a*15)
 coords.push(3550*cos(b)*sin(a),3550*sin(b),3550*cos(b)*cos(a))
 let q=rand()**6,lum=(i<9800?.26+.74*q:.07+.32*q),c=new T.Color([0x91ccff,0xffffff,0xffc994,0xcad9fd,0x94aada][floor(rand()*5)]).multiplyScalar(lum)
 colors.push(c.r,c.g,c.b);sizes.push(i<9800?.8+1.65*q:.7+.43*q)
 }
 for(let [k,a,s] of [['position',coords,3],['color',colors,3],['size',sizes,1]])field.setAttribute(k,new T.Float32BufferAttribute(a,s))
 const stars=pos(p,new T.Points(field,new T.ShaderMaterial({vertexColors:true,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
 vertexShader:'attribute float size; varying vec3 c; void main(){c=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}',
 fragmentShader:'varying vec3 c; void main(){gl_FragColor=vec4(c,.85);}'
 })));stars.renderOrder=-5
 const earth=globe(g)
 let atmo=texture(768,768,(c,w)=>{
 let s=w/2,r=c.createRadialGradient(s,s,0,s,s,s)
 for(let [t,a] of [[0,0],[.762,0],[.80,.24],[.828,.87],[.834,.8],[.845,.49],[.859,.27],[.88,.12],[.94,.03],[1,0]])r.addColorStop(t,'rgba(81,171,255,'+a+')')
 c.fillStyle=r;c.fillRect(0,0,w,w)
 })
 let rim=plane(g,0,0,-.06,2.4,2.4,new T.MeshBasicMaterial({transparent:true,map:atmo,blending:T.AdditiveBlending,depthWrite:false}))
 rim.renderOrder=-4
 let sun=mesh(g,voxelSphere(10,0xfffadf,{voxel:.1}),unlit(0xfffadb))
 let halo=glow(g,0,0,0,1,1,0xff822d),core=glow(g,0,0,0,1,1,0xffcb6e),ray=glow(g,0,0,0,1,1,0xffa553)
 let wash=glow(g,0,0,0,1,1,0xf55929,.32)
 earth.scale.z=.078
 return (ctx,t,x=.54,y=-.34,r=.68,ang=2.08,sink=0,turn=0)=>{
 const cam=ctx.camera
 stars.position.copy(cam.position);stars.rotation.y=t*.00075
 g.visible=r>0
 if(!r)return
 const s=2*1450*Math.tan(cam.fov*PI/360)
 g.position.set(x*s,y*s,-1450).applyQuaternion(cam.quaternion).add(cam.position)
 g.quaternion.copy(cam.quaternion);g.scale.setScalar(r*s)
 earth.material.uniforms.spin.value=.013*t+turn
 earth.material.uniforms.light.value.set(cos(ang),sin(ang),-.18-sink*sink*.112).normalize()
 let sr=min(.12,.046/r),a=cos(ang)*(1+sr*(.58-sink)),b=sin(ang)*(1+sr*(.58-sink)),strength=1-S(sink,1.25,2.75)
 sun.position.set(a,b,-.056);sun.scale.setScalar(sr)
 for(let [sprite,w,h,o] of [[halo,1.1,1.1,.85],[core,.39,.39,1.75],[ray,1.84,.027,.85],[wash,1.7,.52,.4]]){
 sprite.position.set(a,b,.096);sprite.scale.set(w/r,h/r,1);sprite.material.opacity=strength*o
 }
 }
}

export function wheel(p){
 let root=group(p),b=batch(root),l=batch(root,false)
 const ash=0x7d93a6,white=0xd6d5c8,grey=0x405368,black=0x1c2c43,amber=0xc05e29
 const n=72
 for(let i=0;i<n;i++){
 let a=2*PI*i/n
 function part(u,r,z,w,h,d,c,ang=0,builder=b){
 builder(u*cos(a)-r*sin(a),r*cos(a)+u*sin(a),z,w,h,d,c,0,0,a+ang)
 }
 for(let k of [-1,1]){
 part(0,10,k*.84,.92,.92,.56,i%4?ash:white)
 part(0,10.6,k*.84,.89,.25,.65,i%6?white:amber)
 part(0,9.43,k*.84,.87,.21,.61,grey)
 part(0,10.1,k*1.16,.81,.24,.08,black)
 for(let j=-2;j<=2;j++)part(j*.135,10.1,k*1.211,.077,.09,.02,i%3?0xffc775:0x94eaff,0,l)
 part(0,9.72,k*1.16,.75,.16,.13,i%7?ash:amber)
 part(0,11.32,k*.73,1,.1,.15,ash)
 }
 part(0,9.95,0,.92,1.05,1.3,black)
 part(0,10.54,0,.87,.13,1,grey)
 part(0,8.37,0,.75,.16,.36,ash)
 if(i%2===0)part(0,9.1,0,.12,1.35,.48,grey)
 if(i%3===0){
 part(0,10,0,.4,2.86,2.92,i%6?grey:ash)
 part(0,10,1.51,.23,.31,.14,0xff571e,0,l)
 part(0,11.87,0,.08,.94,.12,white)
 }
 if(i%9===0){
 for(let k of [-1,1])part(.32*k,5.33,0,.18,8.66,.56,white)
 for(let j=0;j<12;j++)part(0,1.46+j*.67,.01,.12,.97,.24,grey,(j%2?1:-1)*.76)
 part(0,5.33,-.42,.34,8.64,.35,amber)
 part(0,9.32,0,1.16,1.88,2.7,white)
 for(let k of [-1,1]){
 part(k*.9,7.31,0,.86,1.82,.22,black)
 for(let j=-4;j<=4;j++)part(k*.9,7.3+.19*j,.14,.8,.158,.04,0x345889)
 }
 }
 }
 for(let j=-4;j<=4;j++){
 let s=3.7-abs(j)*.55
 b(0,0,j*.63,s,s,.68,j%2?grey:white,0,0,j*.28)
 }
 b(0,0,0,.44,.44,9,ash);b(0,0,0,.042,.042,380,0x687989)
 for(let i of [-1,1])for(let j=0;j<4;j++){
 b(i*2.56,0,3.25+j*.17,4.79,.12,.1,white)
 b(i*3.79,0,3.45,2.46,1.88,.21,black)
 for(let k=-4;k<=4;k++)b(i*3.79,k*.19,3.59,2.39,.162,.06,0x9e6735)
 }
 b.done();l.done()
 return root
}
export function dock(p){
 const g=group(p),b=batch(g),l=batch(g,false)
 for(let k=0;k<10;k++){
 let z=-4*k
 for(let i of [-1,1]){
 b(7*i,-1,z,.48,12,.6,0x94adbe);b(6*i,5.5,z,.4,2.8,.46,0xd5703e,0,0,.76*i)
 b(0,-6,z,15,.58,.73,0x939a91);b(i*7,4,z,.8,1.6,1,0xddd4bd)
 for(let j of [-5,-3,3])b(7*i,j,-18,.36,.36,37,0x536581)
 if(k!==9)b(i*7,-.5,z-2,.2,8.08,.24,0x849aab,k%2?.51:-.51)
 for(let j=0;j<3;j++)l(7*i,4+j*.19,z+.51,.5,.09,.02,0xffbb5a)
 l(i*5,6.5,z,.22,.22,.25,0xff4c12)
 }
 }
 b.done();l.done();return g
}
