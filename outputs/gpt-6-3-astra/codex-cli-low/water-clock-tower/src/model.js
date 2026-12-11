import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {pitch} from './physics'
const pi=Math.PI,tau=pi*2
export function build(scene){
const gold=0xf2ad47,light=0xffda86,brass=0xb36423,wood=0x853621,red=0xc63718,dark=0x36191a,sea=0x096163,teal=0x0e9490,ink=0x102735,stone=0x354654,cream=0xffdea6
const base=new T.MeshPhongMaterial({vertexColors:true,shininess:28,specular:0x433628})
function group(p,x=0,y=0,z=0,a=0){
 let g=new T.Group();p.add(g);g.position.set(x,y,z);g.rotation.z=a;return g}
function add(p,g,c,x,y,z,a=0){
 let m=new T.Mesh(g,base);m.userData.c=c;p.add(m);m.position.set(x,y,z);m.rotation.z=a;return m}
const box=(p,c,x,y,z,w,h,d,a)=>add(p,new T.BoxGeometry(w,h,d),c,x,y,z,a)
const cyl=(p,c,x,y,z,r,h,r2=r,n=24)=>add(p,new T.CylinderGeometry(r,r2,h,n),c,x,y,z)
const disc=(p,c,x,y,z,r,h)=>{let m=cyl(p,c,x,y,z,r,h);m.rotation.x=pi/2;return m}
const ball=(p,c,x,y,z,r)=>add(p,new T.SphereGeometry(r,9,6),c,x,y,z)
const ring=(p,c,x,y,z,r,d)=>add(p,new T.TorusGeometry(r,d,6,60),c,x,y,z)
function batch(root){
 root.updateWorldMatrix(true,true)
 let inv=root.matrixWorld.clone().invert(),arr=[]
 root.traverse(m=>{if(!m.isMesh)return
 let geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry
 geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,m.matrixWorld))
 let col=new T.Color(m.userData.c),attr=new Float32Array(geo.attributes.position.count*3)
 for(let j=0;j<attr.length;j+=3)col.toArray(attr,j)
 geo.setAttribute('color',new T.BufferAttribute(attr,3));geo.deleteAttribute('uv');arr.push(geo)})
 root.clear();root.add(new T.Mesh(mergeGeometries(arr),base))}
let f=group(scene)
for(let [y,w,d,h,c] of [[0,10.9,4.7,.25,ink],[.16,10.7,4.55,.08,gold],[.3,10.5,4.4,.24,stone],[.46,10.65,4.5,.12,wood],[.54,10.55,4.45,.05,brass],[5.02,10,3,.24,wood],[5.18,10.3,3.4,.1,gold],[5.3,10.6,3.7,.15,dark]])box(f,c,0,y,0,w,h,d)
for(let x of [-4.72,-.5,1.85,4.72])for(let z of [-1.28,1.28]){
 if(z>0&&Math.abs(x)<4)continue
 cyl(f,red,x,2.8,z,.14,4.6,.19)
 for(let y of [.66,.87,4.49,4.66,4.85])cyl(f,y===4.66?sea:gold,x,y,z,.22,.095)
 for(let j=0;j<3;j++)box(f,j%2?red:sea,x,4.68+j*.14,z,.52+j*.38,.135,.48+j*.17)
}
for(let x=-4.4;x<4.5;x+=.28)box(f,wood,x,2.8,-1.55,.05,4.5,.07)
for(let y of [1,2.55,4.52])box(f,wood,0,y,-1.39,9.5,.17,.2)
for(let x=-5;x<=5;x+=.31)box(f,light,x,5.05,1.53,.105,.105,.06,pi/4)
// Swept tiled eaves
for(let side of [-1,1])for(let j=-32;j<=32;j++){
 let x=j*.17,bend=.48*(j/32)**6
 for(let k=0;k<5;k++){
 let z=k*.44,y=6.19-.78*(1-(1-k/5)**2)+bend
 let dy=-.78*(1-(1-(k+1)/5)**2)+6.19+bend-y
 let m=box(f,k===4?sea:ink,x,y+dy/2,side*(z+.22),.176,.105,.49)
 m.rotation.x=-side*Math.atan(dy/.44)
 let tile=cyl(f,j%2?sea:0x12666b,x,y+dy/2+.065,side*(z+.22),.055,Math.hypot(.44,dy)+.02,.055,7)
 tile.rotation.x=Math.atan2(side*.44,dy)
 }
 disc(f,gold,x,5.44+bend,side*2.21,.045,.036)
}
box(f,sea,0,6.23,0,10.9,.18,.36)
for(let x of [-5.34,5.34]){ball(f,gold,x,6.78,0,.15);cyl(f,gold,x,6.99,0,.01,.4,.12)}
cyl(f,wood,0,6.43,0,1.32,.22,1.55)
cyl(f,gold,0,6.6,0,1.1,.12,1.31)
for(let x of [-1,1])cyl(f,brass,x,7.04,0,.055,.87)
let sky=group(f,0,7.78,0)
for(let a of [0,.7,1.57])ring(sky,gold,0,0,0,1.13,.045).rotation.y=a
ring(sky,light,0,0,0,1.27,.055).rotation.x=pi/2
ring(sky,brass,0,0,0,1.19,.075).rotation.set(1.2,.2,.52)
cyl(sky,gold,0,0,0,.035,2.84).rotation.z=.47
ball(sky,light,0,0,0,.18)
for(let j=0;j<48;j++){let a=tau*j/48;ball(sky,light,1.28*Math.cos(a),0,1.28*Math.sin(a),j%4?.025:.052)}
// Scoop wheel
let wheel=group(scene,-1.65,2.55,0),liquid=[]
disc(f,brass,-1.65,2.55,-.16,.19,2.64)
for(let z of [-.23,.23]){
 ring(wheel,wood,0,0,z,1.43,.113)
 for(let r of [1.35,1.52])ring(wheel,gold,0,0,z+.054,r,.027)
}
const water=new T.MeshStandardMaterial({color:0x35e8fa,emissive:0x07849b,roughness:.19})
for(let i=0;i<12;i++){
 let a=i*pitch,g=group(wheel,0,0,0,a)
 box(g,wood,.82,0,0,1.47,.142,.43)
 box(g,brass,.86,0,.22,1.18,.042,.025)
 disc(g,light,1.43,0,.34,.062,.04)
 let cup=group(g,1.78,0,0)
 box(cup,sea,0,-.205,0,.48,.055,.59)
 for(let k of [-1,1]){
 box(cup,teal,.24*k,0,0,.042,.45,.59,-k*.14)
 box(cup,gold,.27*k,.22,0,.056,.044,.64)
 box(cup,sea,0,0,.29*k,.49,.42,.026).material=base
 box(cup,gold,0,.21,k*.3,.57,.045,.046)
 box(cup,brass,0,-.19,k*.3,.46,.036,.046)
 }
 disc(cup,gold,0,0,.41,.049,.22)
 let w=new T.Mesh(new T.BoxGeometry(.36,1,.012),water);scene.add(w);liquid.push(w)
}
disc(wheel,wood,0,0,0,.39,.72);ring(wheel,gold,0,0,.36,.32,.04)
batch(wheel)
// Water clock reservoir, spout, catch basin
box(f,sea,.66,4.28,-.31,1.16,.82,1.08)
for(let y of [3.89,4.52,4.71])box(f,gold,.66,y,-.31,1.25,.054,1.16)
for(let x of [.12,1.2])box(f,brass,x,4.29,.25,.057,.79,.06)
cyl(f,brass,.29,3.78,0,.115,.27);cyl(f,light,.29,3.65,0,.15,.055)
box(f,ink,-.34,.59,0,1.55,.12,.88)
// Weighing lever
let beam=group(scene,.82,2.44,.55)
box(f,wood,.82,1.53,.28,.14,1.93,.27)
box(beam,gold,0,0,0,1.59,.084,.14)
box(beam,brass,-.73,.105,0,.065,.25,.14)
cyl(beam,brass,.66,.03,0,.148,.36,.2)
for(let y of [-.13,.13])cyl(beam,light,.66,y,0,.2,.04)
disc(beam,wood,0,0,.02,.129,.25);disc(beam,light,0,0,.16,.073,.04)
batch(beam)
// Pitch circles and tooth phases
let gears=[],offset=0
for(let [x,y,n,dir] of [[-1.65,2.55,16,0],[-.93,1.59,24,Math.atan2(-.96,.72)],[.33,1.59,18,0],[1.59,1.59,24,0]]){
 let r=n*.03,g=group(scene,x,y,1.02)
 disc(f,dark,x,y,.71,.116,.53)
 if(gears.length)offset=dir+pi- (pi-(dir-offset)*gears.at(-1).n)/n
 let rim=group(g,0,0,0,offset)
 for(let j=0;j<n;j++){
 let a=j*tau/n
 box(rim,gold,(r-.027)*Math.cos(a),(r-.027)*Math.sin(a),0,.148,.092,.148,a)
 }
 ring(g,brass,0,0,0,r-.095,.081);ring(g,light,0,0,.077,r-.097,.018)
 for(let j=0;j<6;j++){
 let a=j*tau/6;box(g,gold,.47*r*Math.cos(a),.47*r*Math.sin(a),0,r*.85,.079,.098,a)
 }
 disc(g,brass,0,0,0,.155,.22);disc(g,light,0,0,.12,.096,.052)
 if(gears.length===3){
 for(let j=0;j<3;j++){let a=j*tau/3-.53;disc(g,red,.57*Math.cos(a),.57*Math.sin(a),.18,.085,.32);disc(g,light,.57*Math.cos(a),.57*Math.sin(a),.35,.04,.02)}
 }
 batch(g);gears.push({g,n})
}
// Robed wooden timekeeper
let slider=group(scene,0,0,1.33)
box(slider,brass,1.85,1.245,0,.075,.58,.1)
box(slider,light,2.085,1.38,.08,.525,.07,.09)
box(slider,gold,2.32,1.55,.08,.085,.4,.09)
disc(slider,brass,2.32,1.64,.085,.069,.1)
batch(slider)
let man=group(f,2.32,2.27,.68)
box(f,wood,2.41,2.22,.28,1.03,.15,1.21)
cyl(man,red,0,.39,0,.21,.77,.355)
for(let y of [.056,.54,.74])cyl(man,gold,0,y,0,y<.1?.35:.263,.05)
ball(man,red,0,.77,0,.265)
ball(man,cream,.02,1.121,0,.25).scale.y=1.15
cyl(man,ink,0,1.36,0,.217,.24,.279)
ball(man,ink,0,1.466,0,.21).scale.y=.45
box(man,ink,-.3,1.38,0,.65,.06,.097)
ball(man,gold,.19,1.39,.102,.052)
ball(man,cream,.26,1.12,0,.051)
for(let z of [-.149,.149])ball(man,ink,.209,1.17,z,.022)
ball(man,ink,.22,.98,.045,.108).scale.set(.77,1.52,1.05)
ball(man,ink,.151,1.155,.213,.026)
box(man,ink,.163,1.216,.206,.083,.018,.025,.15)
ball(man,0xecac76,-.036,1.11,.235,.055)
disc(man,gold,.04,1.38,.272,.049,.021)
let hammer=group(scene,2.32,3.04,1.04)
let tail=group(hammer,0,0,.27,1)
box(tail,brass,0,-.7,0,.065,1.44,.08)
disc(tail,light,0,-1.4,0,.095,.09)
cyl(hammer,wood,0,.71,0,.045,1.16)
cyl(hammer,red,0,.22,0,.155,.44,.113)
cyl(hammer,gold,0,.44,0,.158,.043)
ball(hammer,cream,0,.51,0,.092)
ball(hammer,dark,0,1.22,0,.143)
cyl(hammer,gold,0,1.22,0,.147,.06)
disc(hammer,gold,0,0,.15,.086,.37)
batch(hammer)
let bell=group(f,3.906,3.42,1.02)
ring(bell,brass,0,1.06,0,.135,.045)
cyl(bell,gold,0,1.33,0,.035,.38)
add(bell,new T.LatheGeometry([[.565,0],[.565,.08],[.48,.17],[.413,.84],[.34,.94],[.1,1],[0,1]].map(p=>new T.Vector2(...p)),48),gold,0,0,0)
for(let [y,r] of [[0,.56],[.13,.521],[.29,.471],[.73,.43],[.84,.415]])ring(bell,brass,0,y,0,r,.03).rotation.x=pi/2
for(let i=0;i<16;i++)for(let y of [.4,.53,.66])ball(bell,light,.451*Math.cos(i*pi/8),y,.451*Math.sin(i*pi/8),.034)
for(let x of [-1.65,-.93,.33,1.59]){
 let y=x===-1.65?2.55:1.59
 box(f,wood,x,y,-.28,.14,.16,2.35)
}
batch(f)
for(let [x,z,sx,sz] of [[-1.6,0,2.9,1.3],[.42,1,2.6,.79],[2.78,.2,1.77,1.28],[-4.72,1.28,.6,.6],[4.72,1.28,.6,.6]]){
 for(let i=1;i<=10;i++){
 let m=new T.Mesh(new T.CircleGeometry(1,36),new T.MeshBasicMaterial({transparent:true,opacity:.095,color:0x160c12,depthWrite:false}))
 m.position.set(x,.571,z);m.rotation.x=-pi/2;m.scale.set(sx*i/10,sz*i/10,1);scene.add(m)
 }
}
let drops=new T.InstancedMesh(new T.SphereGeometry(.045,8,6),water,128),dummy=new T.Object3D()
scene.add(drops);drops.frustumCulled=false
return s=>{
 slider.position.x=1.4*Math.sin(1-s.h);wheel.rotation.z=-s.q;beam.rotation.z=s.b;hammer.rotation.z=-s.h
 gears.forEach(({g,n},j)=>g.rotation.z=(j%2?1:-1)*s.q*16/n)
 liquid.forEach((w,i)=>{
 let a=i*pitch-s.q,h=Math.min(.36,s.m[i]*.29)
 w.visible=h>.002;w.rotation.z=a;w.scale.y=h
 w.position.set(-1.65+1.78*Math.cos(a)-(.5*h-.157)*Math.sin(a),2.55+1.78*Math.sin(a)+(.5*h-.157)*Math.cos(a),.312)
 })
 drops.count=s.drops.length
 s.drops.forEach((d,i)=>{dummy.position.set(d.x,d.y,d.z);dummy.scale.set(1,1+Math.abs(d.vy)*.28,1);dummy.updateMatrix();drops.setMatrixAt(i,dummy.matrix)})
 drops.instanceMatrix.needsUpdate=true
}
}
