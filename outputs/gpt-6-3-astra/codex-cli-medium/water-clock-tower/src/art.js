import {surface} from "./surface.js"
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {pitch,phase} from './physics.js'
const tau=Math.PI*2, gold=0xffbe58,light=0xffdf8a,bronze=0xb36024, dark=0x391919, red=0xa42e16,wood=0x883616, teal=0x126369, jade=0x30928b, ink=0x092533, blue=0x174151, water=0x219bc6
function group(p,x=0,y=0,z=0){let g=new T.Group;p.add(g);g.position.set(x,y,z);return g}
const metal=surface(true)
const matte=surface(false)
// Batch each rigid assembly in local coordinates
function bake(g){
 g.updateWorldMatrix(true,true)
 let inv=g.matrixWorld.clone().invert(), parts=[[],[]]
 g.traverse(o=>{
 if(!o.isMesh)return
 let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 a.applyMatrix4(inv.clone().multiply(o.matrixWorld));a.deleteAttribute('uv')
 let c=new T.Color(o.userData.color),n=a.attributes.position.count,f=new Float32Array(n*3)
 for(let i=0;i<n;i++) c.toArray(f,3*i)
 a.setAttribute('color',new T.BufferAttribute(f,3))
 parts[+[gold,bronze,light,jade].includes(o.userData.color)].push(a)
 })
 g.clear()
 parts.forEach((list,i)=>{if(list.length)g.add(new T.Mesh(mergeGeometries(list),i?metal:matte))})
}
function shape(p,geo,c,x,y,z){let o=new T.Mesh(geo,matte);o.userData.color=c;p.add(o);o.position.set(x,y,z);return o}
const cube=new T.BoxGeometry, sphere=new T.SphereGeometry(1,10,7)
function box(p,c,x,y,z,w,h,d){let o=shape(p,cube,c,x,y,z);o.scale.set(w,h,d);return o}
const tiny=new T.SphereGeometry(1,6,4)
function ball(p,c,x,y,z,r,h=r,d=r){let o=shape(p,r<.1?tiny:sphere,c,x,y,z);o.scale.set(r,h,d);return o}
function cyl(p,c,x,y,z,r,h,b=r,n=20){return shape(p,new T.CylinderGeometry(r,b,h,r<.1?Math.min(n,10):n),c,x,y,z)}
function disc(p,c,x,y,z,r,d){let o=cyl(p,c,x,y,z,r,d);o.rotation.x=Math.PI/2;return o}
function hoop(p,c,x,y,z,r,t){return shape(p,new T.TorusGeometry(r,t,6,r<.6?32:48),c,x,y,z)}
function hub(p,r,z){
 disc(p,dark,0,0,z,r,.34);disc(p,bronze,0,0,z+.16,r*.96,.09)
 hoop(p,gold,0,0,z+.22,r*.87,.026);disc(p,teal,0,0,z+.23,r*.69,.052)
 disc(p,gold,0,0,z+.29,r*.45,.13);ball(p,light,0,0,z+.35,r*.21)
}
function gear(g,r,n){
 let c=n===18?gold:bronze
 // stepped, tapered teeth and pierced web
 for(let i=0;i<n;i++){
  let f=group(g);f.rotation.z=(i+(n===36?.5:0))*tau/n
  box(f,c,r-.014,0,0,.205,.15,.205)
  box(f,light,r+.078,0,0,.036,.116,.195)
  if(i%3===0)disc(f,gold,r-.195,0,.116,.038,.046)
 }
 for(let i=0;i<6;i++){
  let f=group(g);f.rotation.z=i*tau/6
  box(f,c,r*.47,0,0,r*.86,.16,.16)
  box(f,gold,r*.47,0,.083,r*.81,.034,.018)
 }
 shape(g,new T.ExtrudeGeometry(ring(r-.085,r-.30),{depth:.18,bevelThickness:.013,bevelSize:.012,bevelSegments:1,curveSegments:48}),c,0,0,-.09)
 hoop(g,gold,0,0,.105,r-.12,.023)
 hoop(g,gold,0,0,.105,r-.29,.019)
 hub(g,.36,0)
}
function ring(r,b){let s=new T.Shape;s.absarc(0,0,r,0,tau);let h=new T.Path;h.absarc(0,0,b,0,tau,true);s.holes.push(h);return s}
function roof(p,y,w,d,h){
 // Hipped tiled roof, raised eaves
 let a=w/2,b=d/2
 const pt=(x,z,t)=>new T.Vector3(x*(a-b*t),y+h*t*t+.32*Math.pow(Math.abs(x*z),4)*(1-t),z*b*(1-t))
 function line(v1,v2,r,c){
 let m=v1.clone().lerp(v2,.5),dir=v2.clone().sub(v1)
 let o=cyl(p,c,m.x,m.y,m.z,r,dir.length()+.02,r,5)
 o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize())
 }
 for(let side of [-1,1])for(let end of [0,1]){
 let N=Math.ceil((end?d:w)/.185)
 for(let i=0;i<=N;i++){
 let s=i*2/N-1,at=t=>end?pt(side,s,t):pt(s,side,t)
 for(let j=0;j<4;j++)line(at(j/4),at((j+1)/4),i===0||i===N?.145:.107,i===0||i===N?gold:j===0?teal:blue)
 let v=at(0);ball(p,i%3?jade:gold,v.x,v.y-.02,v.z,.093)
 if(i%6===0)box(p,red,v.x*.89,y-.18,v.z*.84,.28,.4,.28)
 }
 }
 box(p,teal,0,y+h,0,w-d+.65,.27,.28)
 box(p,gold,0,y+h+.15,0,w-d+.82,.064,.16)
 for(let s of [-1,1]){
 ball(p,gold,s*(a-b+.33),y+h+.25,0,.14,.27,.14)
 for(let z of [-1,1]){
 cyl(p,gold,s*a,y+.49,z*b,.015,.42,.13)
 ball(p,gold,s*a,y+.72,z*b,.085)
 }}
}
function building(g,upper){
 for(let [y,w,d,h,c] of [[-3.34,11.85,6.15,.35,blue],[-3.11,11.55,5.92,.14,gold],[-2.89,11.29,5.7,.34,teal],[-2.68,11.45,5.85,.115,bronze],[3.65,10.4,4.54,.26,red],[3.47,10.56,4.6,.08,gold],[4.55,8.85,4.28,.18,red],[4.66,9,4.35,.06,gold],[7.42,8.25,4.22,.33,red],[7.25,8.35,4.3,.07,gold]])
 box(g,c,-.15,y,0,w,h,d)
 for(let side of [-1,1])for(let z of [-1.78,1.78])for(let top of [0,1]){
 let x=-.15+side*(top?3.64:5),y=top?4.65:-2.62,H=top?2.64:6.1
 cyl(g,red,x,y+H/2,z,.163,H,.2)
 for(let j of [0,.14,.28,H-.36,H-.15])cyl(g,j===.14||j===H-.36?gold:teal,x,y+j,z,.232,.11)
 for(let j=0;j<3;j++)box(g,[teal,red,bronze][j],x,y+H-.29+j*.13,z,.52+j*.27,.14,.52+j*.18)
 }
 for(let i=-12;i<=12;i++){
 let x=i*.4
 box(g,dark,x,0,-2.12,.395,6.7,.11)
 box(g,wood,x,0,-2.02,.048,6.7,.08)
 if(i%2===0){
 box(g,red,x,-2.98,2.91,.64,.21,.09)
 disc(g,gold,x,-2.98,2.98,.065,.06)
 }}
 for(let y of [-2.1,.05,2.93])box(g,red,0,y,-1.8,10,.18,.22)
 for(let j of [0,1]){
 let r=group(upper,-.15,0,0);roof(r,j?7.77:3.97,j?10:12,j?5.4:5.9,j?1.22:.81)
 }
 for(let x of [-2.98,2.68]){
 for(let y of [4.94,5.48])box(g,red,x,y,2,2.35,.09,.11)
 for(let i=-3;i<=3;i++){
 let a=x+i*.37
 box(g,teal,a,5.12,2,.095,.92,.095);ball(g,gold,a,5.61,2,.079)
 }}
 // Armillary instrument
 let a=group(upper,-.15,5.99,.57)
 ball(a,0x123f56,0,0,0,.82)
 for(let k=-2;k<=2;k++)hoop(a,bronze,0,k*.29,0,Math.sqrt(.83**2-(k*.29)**2),.011).rotation.x=Math.PI/2
 for(let j=0;j<130;j++){let t=j*2.4,v=j/65-1,r=.825*Math.sqrt(1-v*v);ball(a,light,r*Math.cos(t),.825*v,r*Math.sin(t),j%5?.014:.031)}
 hoop(a,gold,0,0,0,1.18,.065)
 hoop(a,gold,0,0,0,1.09,.031).rotation.y=.9
 let e=group(a);e.rotation.z=.42
 hoop(e,gold,0,0,0,1.28,.065).rotation.x=1.34
 hoop(e,gold,0,0,0,1.37,.023).rotation.x=1.34
 cyl(e,gold,0,0,0,.048,2.98)
 for(let x of [-2.6,2.6]){cyl(a,gold,x,1,0,.025,.65);ball(a,red,x,.45,0,.24,.38,.24);cyl(a,gold,x,.08,0,.126,.13);cyl(a,red,x,-.16,0,.031,.42)}
}
function inlet(g){
 // bronze constant-head cistern
 cyl(g,teal,3.94,1.255,0,.75,1.13,.58)
 for(let [y,r] of [[.7,.6],[.85,.62],[1.62,.73],[1.84,.772]])cyl(g,gold,3.94,y,0,r,.068)
 cyl(g,water,3.94,1.88,0,.711,.015)
 for(let i=0;i<16;i++){let f=group(g,3.94,1.23);f.rotation.y=i*tau/16;box(f,bronze,0,0,.664,.038,.73,.04).rotation.x=.14}
 box(g,wood,3.93,.55,-.11,1.68,.19,1.51)
 box(g,gold,3.93,.61,-.11,1.74,.039,1.55)
 cyl(g,bronze,2.99,1.07,-.67,.129,1.38).rotation.z=Math.PI/2
 ball(g,bronze,2.34,1.07,-.67,.147)
 cyl(g,bronze,2.34,.94,-.67,.13,.27)
 for(let x of [2.53,3.24])cyl(g,gold,x,1.07,-.67,.155,.078).rotation.z=Math.PI/2
 cyl(g,gold,2.34,.826,-.67,.154,.072)
 disc(g,bronze,3.08,-.22,-.33,.114,2.22)
 disc(g,gold,3.08,-.22,.836,.151,.092)
 disc(g,teal,3.08,-.22,.9,.084,.06)
 box(g,wood,3.08,-1.4,-.46,.19,2.4,.25)
 for(let x of [-2.82,0]){disc(g,bronze,x,0,-.4,.22,2.98);box(g,wood,x,-1.25,-.87,.32,2.63,.4);box(g,gold,x,-2.47,-.87,.5,.18,.56)}
 box(g,teal,1.87,-2.58,0,5.38,.09,1.61)
 box(g,water,1.87,-2.53,0,5.27,.028,1.47)
}
function puppet(p){
 let g=group(p,-3.25,2.57,1.12)
 // carved court attendant and winged cap
 cyl(g,red,0,-.29,0,.285,1.01,.46)
 cyl(g,gold,0,-.78,0,.463,.058)
 cyl(g,ink,0,-.36,0,.363,.135,.393)
 box(g,gold,0,-.36,.388,.21,.105,.04)
 for(let s of [-1,1]){
 box(g,gold,s*.105,.03,.275,.07,.416,.042).rotation.z=-s*.52
 ball(g,red,s*.31,-.034,0,.171,.29,.231)
 }
 ball(g,0xffba77,0,.465,.04,.336,.382,.32)
 for(let s of [-1,1]){
 ball(g,ink,.06+s*.134,.488,.336,.025,.04,.021)
 box(g,dark,.06+s*.134,.55,.336,.112,.021,.017).rotation.z=s*.12
 ball(g,dark,.049+s*.051,.338,.355,.064,.021,.01).rotation.z=-s*.23
 ball(g,0xf4814b,.055+s*.181,.41,.299,.042,.026,.021)
 ball(g,ink,s*.427,.715,.021,.24,.047,.061).rotation.z=s*.14
 }
 cyl(g,ink,0,.79,0,.291,.287,.358)
 cyl(g,gold,0,.664,0,.36,.042)
 ball(g,jade,0,.772,.34,.073)
 disc(p,bronze,-2.82,2.57,1.36,.114,.82)
 // suspension
 box(p,red,-1.96,3.22,1.09,1.68,.134,1.86)
 box(p,gold,-1.96,3.16,1.97,1.63,.052,.116)
 cyl(p,bronze,-1.96,2.99,1.99,.056,.36)
 hoop(p,gold,-1.96,2.8,1.99,.123,.039)
}
export function create(scene){
 let frame=group(scene),upper=group(scene);building(frame,upper);bake(upper);bake(frame);let fixed=group(scene);inlet(fixed);puppet(fixed);bake(fixed)
 let lever=group(scene,3.08,-.22,.692)
 box(lever,red,-.023,0,0,2.034,.13,.172)
 for(let y of [-.057,.057])box(lever,gold,-.023,y,.085,2.034,.02,.028)
 for(let i=0;i<13;i++)box(lever,light,.19+i*.06,.023,.088,.012,i%3?.036:.068,.009)
 box(lever,gold,-.98,0,0,.117,.142,.177)
 cyl(lever,bronze,.86,-.047,0,.192,.442,.252)
 for(let y of [-.26,-.2,.152])cyl(lever,gold,.86,y,0,y>0?.209:.26,.044)
 bake(lever)
 let wheel=group(scene),liquids=[]
 for(let i=0;i<12;i++){
 let f=group(wheel);f.rotation.z=i*pitch
 box(f,wood,.94,0,0,1.87,.155,.38)
 box(f,bronze,1,0,.2,1.75,.065,.028)
 let b=group(f,2.1,0)
 box(b,teal,0,0,-.422,.82,.579,.065)
 for(let s of [-1,1]){
 box(b,teal,.396*s,0,0,.055,.574,.84)
 box(b,gold,.396*s,.267,0,.086,.056,.892)
 box(b,bronze,.39*s,0,.427,.063,.56,.059)
 }
 box(b,bronze,0,-.264,0,.84,.074,.893)
 box(b,gold,0,.265,.422,.845,.041,.053)
 box(b,gold,0,-.244,.441,.85,.06,.043)
 box(b,teal,0,-.152,.436,.138,.2,.06)
 disc(b,gold,0,-.08,.548,.075,.39);disc(b,light,0,-.08,.753,.053,.031)
 disc(f,gold,1.53,0,.329,.078,.054)
 }
 for(let z of [-.27,.27]){
 shape(wheel,new T.ExtrudeGeometry(ring(1.635,1.423),{depth:.064,bevelEnabled:false,curveSegments:64}),red,0,0,z-.032)
 for(let r of [1.43,1.624])hoop(wheel,gold,0,0,z+.037,r,.023)
 }
 disc(wheel,bronze,0,0,.41,.272,1.52)
 let small=group(wheel,0,0,1.12);gear(small,.94,18)
 bake(wheel)
 let liquidMat=new T.MeshPhongMaterial({color:0x27cdfa,emissive:0x064363,shininess:65,specular:0x75f8ff})
 for(let i=0;i<12;i++){
 let f=group(wheel);f.rotation.z=i*pitch
 let o=new T.Mesh(cube,liquidMat);f.add(o);liquids.push(o)
 }
 let big=group(scene,-2.82,0,1.12)
 gear(big,1.88,36)
 for(let i=0;i<4;i++){
 let f=group(big);f.rotation.z=i*tau/4+phase
 disc(f,red,1.65,0,.29,.105,.433);disc(f,light,1.65,0,.515,.084,.04)
 }
 bake(big)
 let arm=group(scene,-2.82,2.57,1.76)
 cyl(arm,red,0,-.225,0,.176,.48,.133)
 cyl(arm,gold,0,-.46,0,.144,.059)
 ball(arm,0xffbb7c,0,-.562,0,.123,.149,.124)
 cyl(arm,wood,0,-.78,0,.046,.5)
 disc(arm,gold,0,-.982,-.094,.079,.24)
 disc(arm,red,0,-1.021,.214,.116,.395)
 cyl(arm,wood,.068,-1.021,.28,.115,.414).rotation.z=1.5708
 cyl(arm,gold,.216,-1.021,.28,.127,.046).rotation.z=1.5708
 ball(arm,red,.268,-1.021,.28,.076,.116,.116)
 disc(arm,gold,0,-1.021,.392,.125,.069)
 disc(arm,gold,0,0,.178,.11,.071)
 bake(arm)
 let bell=group(scene,-1.96,2.8,1.99)
 let pts=[[.025,-.07],[.288,-.16],[.388,-.265],[.426,-.61],[.454,-.99],[.534,-1.21],[.55,-1.32],[.473,-1.32],[.377,-.99],[.322,-.29],[.023,-.16]]
 shape(bell,new T.LatheGeometry(pts.map(v=>new T.Vector2(...v)),48),bronze,0,0,0)
 for(let [y,r] of [[-.235,.369],[-.33,.396],[-.693,.437],[-.786,.449],[-1.166,.521],[-1.296,.55]])hoop(bell,gold,0,y,0,r,.029).rotation.x=Math.PI/2
 for(let i=0;i<16;i++){
 let f=group(bell);f.rotation.y=i*tau/16
 for(let y of [-.425,-.55,-.94])ball(f,gold,0,y,y<-.8?.454:.411,.042)
 box(f,gold,0,-.74,.442,.059,.059,.025).rotation.z=.785
 }
 bake(bell)
 let stream=new T.InstancedMesh(tiny,liquidMat,256),tmp=new T.Object3D;scene.add(stream);stream.frustumCulled=false
 return (m,wide)=>{
 upper.visible=wide
 wheel.rotation.z=-m.q;big.rotation.z=m.q/2;lever.rotation.z=m.a;arm.rotation.z=-m.arm;bell.rotation.z=m.bell
 liquids.forEach((o,i)=>{
 let H=m.mass[i]*.448;o.visible=H>.003
 o.scale.set(.73,H,.793);o.position.set(2.1,-.23+H/2,0)
 })
 stream.count=m.drops.length
 m.drops.forEach((p,i)=>{
 tmp.position.set(p.x,p.y,p.z);let r=p.feed?.048:.039
 tmp.scale.set(r,r*(1-p.vy*.36),r);tmp.updateMatrix();stream.setMatrixAt(i,tmp.matrix)
 })
 stream.instanceMatrix.needsUpdate=true
 }
}
