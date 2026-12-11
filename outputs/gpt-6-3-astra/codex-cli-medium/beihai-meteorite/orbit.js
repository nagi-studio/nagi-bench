import * as T from 'three'
import {applyPose,float,lerpPose,voxelSphere,voxelModel,voxelMaterial} from '@agentbench/voxel-kit'
import {actor,box,group,key,put,batch,sin,cos,PI,rand,glow,s,v} from './atelier'
const tau=2*PI
function globe(p){
 // A coloured voxel ocean. Larger vortices and fine broken streaks are evaluated
 // in object space, so the weather travels with the rotating globe.
 let R=52
 let geo=voxelSphere(R,(i,j,k,d)=>{
 if(d<.966)return 0x102548
 let x=(i-R)*1.31,y=(j-R)*1.31,z=(k-R)*1.31
 let a=x*.09+.8*sin(y*.092)+.31*sin(z*.18),b=y*.27+.65*sin(x*.13)+sin(z*.12)
 let w=sin(a+b)+sin(b*.72-a)+sin(2*b+sin(a*3))+sin(x*.66+y*.8+sin(z*.55))*.56+rand()*.58
 let land=sin(a*.9+sin(b*.54))+sin(b*.48+sin(a))+sin(z*.14)+rand()*.3
 return w>2.28?0xf3f3ed:w>1.36?0x97c7da:w>1.04?0x498cb4:land>1.7?0x396776:land>1.5?0x27768a:0x11518a
 },{voxel:72/R})
 let mat=new T.ShaderMaterial({vertexColors:true,vertexShader:`
 varying vec3 tint;
 void main(){
 vec3 n=normalize(mat3(modelMatrix)*position);
 vec3 face=mat3(modelMatrix)*normal;
 vec3 ray=normalize(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);
 float sun=dot(n,normalize(vec3(-.44,.89,-.24)));
 float day=smoothstep(-.29,.7,sun);
 float edge=pow(1.-max(0.,dot(n,ray)),3.);
 vec3 sunset=mix(vec3(.23,.68,1.2),vec3(1.8,.53,.19),smoothstep(.35,.94,sun));
 tint=vec3(.002,.006,.021)+color*(.012+.82*day)*mix(vec3(.42,.7,1.),vec3(1.65,.72,.49),smoothstep(.37,.88,sun))*(.84+.16*face.y);
 tint+=vec3(.004,.036,.15)*day+sunset*edge*(.24+day*1.8);
 tint+=vec3(1.2,.43,.14)*pow(max(0.,sun),12.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);
 #include <colorspace_fragment>
 }`})
 return put(p,new T.Mesh(geo,mat),34,-67,-146)
}
function station(p){
 const wheel=group(p),hull=0xb6c4cd,night=0x293850,grey=0x637288,gold=0xc07637
 for(let i=0;i<56;i++){
 const seg=group(wheel);seg.rotation.z=tau*i/56
 box(seg,0,4.52,0,.518,.62,1.05,i%7?grey:gold)
 box(seg,0,4.56,.54,.475,.51,.16,i%7?hull:gold)
 box(seg,0,4.5,.637,.44,.163,.035,night)
 box(seg,0,4.78,0,.448,.14,.87,hull)
 for(let j=-1;j<2;j++)box(seg,j*.127,4.51,.662,.088,.047,.02,(i+j)%4?0x96eaff:0xffba62,false)
 box(seg,0,3.84,0,.441,.13,.27,hull)
 box(seg,0,3.99,0,.061,.27,.07,grey).rotation.z=.61
 if(i%7===0){
 for(let j of [-1,1]){
 box(seg,j*.16,2.28,0,.095,3.98,.27,hull)
 box(seg,j*.22,4.63,0,.072,.91,1.4,night)
 }
 for(let j=0;j<11;j++)box(seg,0,.79+j*.303,0,.055,.43,.08,grey).rotation.z=j%2?.78:-.78
 box(seg,0,4.93,0,.08,.45,.08,grey)
 box(seg,0,5.16,0,.085,.092,.085,0xff4427,false)
 box(seg,0,4.28,.61,.65,.3,.32,hull)
 }
 }
 for(let i=0;i<12;i++){
 let a=group(wheel);a.rotation.z=i*tau/12
 box(a,0,.69,0,.37,.4,2.2,i%3?hull:grey)
 box(a,0,.51,1.13,.27,.15,.08,0xffac4b,false)
 }
 box(wheel,0,0,0,.76,.76,5,grey)
 for(let j of [-1,1]){
 box(wheel,0,0,j*2,.96,.96,.47,hull)
 box(wheel,0,0,j*1.44,.86,.86,.12,gold)
 box(wheel,0,0,j*9,.054,.054,14,grey)
 box(wheel,0,0,j*2.5,5,.11,.14,hull)
 for(let k of [-1,1])for(let u=0;u<7;u++){
 box(wheel,k*(.95+u*.234),0,j*2.5,.217,1.34,.065,0x253655)
 for(let h of [-1,1])box(wheel,k*(.95+u*.234),h*.66,j*2.5,.22,.026,.082,gold)
 }
 }
 batch(wheel);return wheel
}
export function orbit(scene){
 let root=group(scene)
 const planet=globe(root),wheel=station(root)
 // Exposure on the station falls as the sun goes down. Keep its port lights.
 const paint=new Map()
 wheel.traverse(o=>{
 if(!o.material)return
 if(!paint.has(o.material))paint.set(o.material,o.material.clone())
 o.material=paint.get(o.material)
 })
 let stars=new T.BufferGeometry(),pos=[],rgb=[]
 for(let i=0;i<6900;i++){
 let pt=v(rand()-.5,rand()-.5,rand()-.5).normalize().multiplyScalar(340)
 pos.push(...pt.toArray());let a=.06+rand()**5*.82;rgb.push(a*.81,a*.89,a)
 }
 stars.setAttribute('position',new T.Float32BufferAttribute(pos,3));stars.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 put(root,new T.Points(stars,new T.PointsMaterial({vertexColors:true,size:1.35,sizeAttenuation:false})))
 let sun=group(root,3,0,-140)
 glow(sun,0,0,0,72,0xff6922,72,.93);glow(sun,0,0,0,28,0xffbd68,28,1.6)
 glow(sun,0,0,0,114,0xff9148,1.34,1.4);glow(sun,0,0,0,8,0xfff7c3,8,3)
 put(sun,new T.Mesh(voxelSphere(6,0xfffce1,{voxel:.29}),new T.MeshBasicMaterial({vertexColors:true})))
 let fill=key(root,0xb6d4ff,1.46,2,-1,4),rim=key(root,0xffae62,5.4,-4,5,-2)
 root.add(new T.HemisphereLight(0x8cabe6,0x486394,.52))
 let z=actor(root,0,true),crowd=group(root),people=[]
 for(let row=0;row<3;row++)for(let i=-2-row;i<=2+row;i++){
 let id=row===0&&Math.abs(i)<=1?[3,2,4][i+1]:5+people.length
 let f=actor(crowd,id,true)
 people.push({f,row,i,id,phase:rand()*6})
 }
 // Silhouette prop, seen in a single oblique cut.
 const side=['.aaaaaaaaaaaa','bbbbbbbbbbbbb','cccccc.......','.ccc.........','.ccc.........']
 let shadow=put(z.anchors.handR,new T.Mesh(voxelModel({layers:[side,side,side],palette:{a:0x495264,b:0x202535,c:0x0c101e},voxel:.52}),voxelMaterial()),0,2,2.6)
 const flash=put(z.anchors.handR,new T.PointLight(0xffad54,0,1.8),0,2.4,6)
 let bloom=glow(z.anchors.handR,0,2.4,6,15,0xff9136)
 let hot=glow(z.anchors.handR,0,2.4,6,6,0xfff3bc)
 // Jets are moving cubes and overlapping plumes, expanding from a local source.
 const ice=new T.MeshBasicMaterial({color:0xc5e3ff,transparent:true,opacity:.72,depthWrite:false})
 const gas=Array.from({length:5},(_,i)=>{
 let mist=group(root)
 for(let k=0;k<12;k++)glow(mist,0,0,0,1,0xbed9f1)
 let chips=new T.InstancedMesh(new T.BoxGeometry(),ice,82);root.add(chips)
 return {mist,chips,dir:v([-1,.53,.9,-.58,.23][i],i%2?.68:1,.25).normalize()}
 })
 const helper=new T.Object3D()
 function jet(i,t,pt,scale=1){
 let {mist,chips,dir}=gas[i]
 mist.visible=chips.visible=t>0
 if(t<=0)return
 let limit=Math.min(t*3.6,3.9)*scale
 mist.children.forEach((a,k)=>{
 let u=(k+.6)/12
 a.position.copy(pt).addScaledVector(dir,limit*u)
 a.scale.setScalar(.18+limit*u*.62);a.material.opacity=(1-u)*.68
 })
 for(let k=0;k<82;k++){
 let f=(k*.618+t*.65)%1,r=f*limit
 helper.position.copy(pt).addScaledVector(dir,r).addScaledVector(v(sin(k*12),cos(k*7),sin(k*5)),r*.22)
 helper.scale.setScalar((.009+.03*(k%5)/5)*scale);helper.rotation.set(t,k,k+t);helper.updateMatrix()
 chips.setMatrixAt(k,helper.matrix)
 }
 chips.instanceMatrix.needsUpdate=true;chips.frustumCulled=false
 }
 return {root,update(t){
 let opening=t<8,groupPhoto=t>=82&&t<145&&!(t>=108.5&&t<119||t>=123&&t<126),attack=t>=113&&t<119,departure=t>=145
 crowd.visible=groupPhoto;z.root.visible=!groupPhoto&&!opening
 wheel.visible=opening||groupPhoto||t<68||departure
 wheel.position.set(opening?-3.7:groupPhoto?5:-6,opening?.12:groupPhoto?3.25:1,opening?-6:groupPhoto?-18:-25)
 wheel.scale.setScalar(groupPhoto?2.1:opening?1:.72)
 wheel.rotation.set(.28,opening?-.64:.49,t*.023+.16)
 planet.rotation.set(.04,t*.002,.24)
 let sunY=opening?1.5-t*.17:2-(t-59)*.096
 sun.position.y=sunY-(groupPhoto?14:0);sun.visible=sunY>-3
 rim.intensity=opening?5:5-2.1*s(t,74,110);fill.intensity=attack?.52:groupPhoto?1.92:1.48
 for(let [base,m] of paint)m.color.copy(base.color).multiplyScalar(opening?1:m.isMeshBasicMaterial?.54:.29)
 planet.position.y=groupPhoto?-81:-67
 gas.forEach(({mist,chips})=>mist.visible=chips.visible=false)
 let k=s(t,112.8,114.3),leave=s(t,145,157),moment=t-114.6
 let pulse=moment>0&&moment<3.35?Math.pow(.5+.5*cos(moment*12.56),5):0
 let roll=sin(t*.29)*.09
 z.root.position.set(departure?leave*6:0,-.94+.067*sin(t*.9)+2*leave,-leave*18)
 z.root.rotation.set(departure?-leave*.8:.08,departure?-2.47:attack?.97:-.27+.16*sin(t*.33),roll+leave*.5)
 shadow.visible=attack;bloom.visible=hot.visible=attack
 flash.intensity=4*pulse;hot.material.opacity=pulse*2;bloom.material.opacity=pulse
 let pose=float(t)
 pose.neck=[.02+.17*sin(t*.55),-.1+.27*cos(t*.42),.044]
 pose.armL=[-.52+.26*cos(t*.66),0,-.27]
 if(attack)pose=lerpPose(pose,{armR:[-1.66-pulse*.19,0,.09],armL:[-.74,0,-.39],neck:[.12,-.15,0],hips:[.07,0,.04],legL:[-.31,0,-.12],legR:[-.69,0,.16]},k)
 applyPose(z,pose);z.act(t,departure||t<68)
 if(departure){
 let pt=z.anchors.back.getWorldPosition(v());gas[0].dir.set(-.36,-.25,1).normalize();jet(0,t-146,pt,1.3)
 }else gas[0].dir.set(-1,1,.25).normalize()
 if(!groupPhoto)return
 for(let {f,row,i,id,phase} of people){
 let j=id<5?id-2:row===1&&Math.abs(i)===1?(i<0?3:4):-1
 let dt=Math.max(0,t-132.53-Math.max(0,j)*.29),panic=s(dt,.1,1.6)
 let arrive=1-s(t,82+phase*.5,89+phase*.43)
 let retreat=s(t,137+phase*.48,148),drift=.04*sin(t+phase)
 let x=i*1.42+drift+arrive*(sin(phase)*3-i)+panic*(j<0?.82*sin(phase):.18*i)
 let y=-1.47+row*1.51+drift+arrive*(cos(phase)*2-row)+panic*(j<0?.66*cos(phase):-.24*dt)
 let depth=-row*1.55-arrive*10-retreat*14
 f.root.position.set(x*(1-retreat*.8),y*(1-retreat)+retreat*1.7,depth)
 let wave=id===2?s(t,91.6,93)-s(t,95,96.4):0
 f.root.rotation.set(.085+arrive*.48+panic*(j<0?-.6:-.15*dt),-.073*i+arrive+panic*(j<0?2.45:.16*dt),drift+arrive*cos(phase)+panic*(j<0?.68*sin(phase):(.09+.05*j)*dt*(j%2?-1:1)))
 let rest={hips:[-.09,.02,0],neck:[.07+drift,(id===2?.19*sin(t*1.6):drift)+.1*i,.03],armL:[-.23-wave*1.66,0,.11+wave*(.66+sin(t*6)*.15)],armR:[-.31+drift,0,-.13],legL:[-.16,0,.075],legR:[-.15+drift,0,-.075]}
 let flight=float(t+phase)
 if(j>=0&&dt>0){
 flight.armL=[-.46+sin(phase)*.6,0,.28+.42*sin(phase+dt*.63)]
 flight.armR=[-.95+.57*cos(phase),0,-.49+.21*sin(phase+dt)]
 flight.neck=[.29,.13,.23]
 }else{
 flight.armL=[-1.28,0,.54+.18*sin(t+phase)]
 flight.armR=[-1.85+sin(t*3+phase)*.45,0,-.43]
 }
 applyPose(f,lerpPose(rest,flight,Math.max(arrive,panic)))
 f.act(t,(t<120.3+phase*.24&&!(id===2&&t>=92))||dt>.25&&j>=0)
 if(j>=0&&dt>0)jet(j,dt,f.anchors.back.getWorldPosition(v()).add(v(.25,.35,.58)))
 }
 }}
}
