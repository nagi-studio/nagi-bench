import * as T from 'three'
import {applyPose,idle,buildVoxelGeometry,voxelMaterial} from '@agentbench/voxel-kit'
import {actor,box,group,key,put,batch,sin,cos,PI,rand,glow,stone,s} from './atelier'
export function home(scene){
 const room=group(scene),set=group(room),cases=group(room)
 room.add(new T.HemisphereLight(0xcad9ff,0xf49659,.74))
 key(room,0xffcb83,3.1,-4,5,-5,true)
 put(room,new T.PointLight(0xffb869,4.6,5),.1,1.67,.51)
 put(room,new T.PointLight(0xffb661,7,5),-1,1.9,-1.4)
 const wood=0x512e26,dark=0x281d21,brass=0xc28d53
 for(let i=-16;i<=16;i++){
 box(set,i*.22,-.07,0,.216,.14,7,i%2?wood:0x633b2e)
 box(set,i*.22,1.7,-3,.217,3.4,.1,dark)
 }
 for(let j of [-1,1]){
 box(set,3.42*j,1.8,0,.1,3.6,7,dark)
 let wall=group(cases,3.1*j,0,0);wall.rotation.y=-j*PI/2
 for(let k=-2;k<=2;k++)cabinet(wall,k*1.28)
 cabinet(cases,2.05*j,-2.59)
 }
 function cabinet(parent,x,z=0){
 let g=group(parent,x,0,z)
 box(g,0,1.38,-.22,1.26,2.76,.1,0x191920)
 for(let i of [-1,1])box(g,i*.603,1.38,0,.062,2.76,.52,wood)
 for(let j=0;j<5;j++){
 const y=.37+j*.57
 box(g,0,y,0,1.2,.06,.55,wood);box(g,0,y,.28,1.2,.009,.01,brass)
 if(!j)continue
 box(g,0,y-.042,.07,.97,.02,.05,0xffce86,false)
 for(let k of [-1,0,1]){
 box(g,k*.37,y-.5,.03,.26,.074,.29,0x413139)
 box(g,k*.37,y-.496,.18,.11,.035,.01,0xcfa96a)
 stone(g,k*.37,y-.38,.04,.083+rand()*.092,2)
 }
 }
 }
 batch(cases)
 // Latticed window with late afternoon light behind it
 box(set,0,1.7,-2.9,2.65,2.24,.06,0xffd89a,false)
 for(let j=-6;j<=6;j++){
 box(set,j*.212,1.7,-2.81,j%3?.026:.069,2.3,.07,wood)
 box(set,0,1.7+j*.18,-2.79,2.7,j%4?.02:.064,.07,wood)
 }
 for(let j of [-1,1])for(let i=0;i<4;i++)
 box(set,j*.95,1.7+(i-1.5)*.54,-2.76,.26,.029,.04,wood).rotation.z=.785
 glow(room,-.7,1.78,-2.55,4.6,0xffb24a,4.6,.6)
 for(let j=-2;j<=2;j++)box(set,0,3.1,j*1.4,7,.21,.22,wood)
 box(set,0,3.32,0,7,.12,7,dark)
 // study desk, runner, ledger and specimen tray
 for(let i=-4;i<=4;i++)box(set,0,.81,i*.168,1.64,.12,.167,i%3?0x82452a:0x733921)
 for(let a of [-1,1])for(let b of [-1,1])box(set,a*.68,.4,b*.6,.11,.8,.11,wood)
 box(set,0,.88,0,.72,.018,1.48,0x39605a)
 for(let a of [-1,1])box(set,a*.332,.891,0,.007,.003,1.48,brass)
 box(set,0,.905,.14,.61,.04,.284,wood)
 box(set,0,.929,.14,.58,.012,.26,0x471d26)
 for(let a of [-1,1])box(set,0,.939,.14+a*.136,.609,.031,.015,brass)
 for(let i=0;i<4;i++){
 let book=group(set,.45,.91+i*.062,-.47);book.rotation.y=.11*i
 box(book,0,0,0,.34,.053,.22,0xe1b879)
 box(book,0,.026,0,.354,.01,.234,i%2?0x713331:0x304755)
 }
 const rocks=[-1,0,1].map(i=>stone(room,i*.186,1.003,.14,.086))
 // stepped porcelain, amber tea and steam
 const mist=[]
 // Warm pinprick on the last cup rhymes with the setting sun.
 let glint=glow(room,-.525,1.019,-.226,.09,0xffe7a4)
 let shine=glow(room,-.525,1.02,-.226,.13,0xffd489,.006)
 const shadows=[]
 for(let [x,y,z,w,d] of [[0,.891,.14,.74,.44],[.51,.872,.21,.34,.34],[-.51,.872,-.21,.34,.34],[.45,.892,-.47,.4,.34],...[-1,0,1].map(i=>[i*.186,.937,.14,.23,.21])]){
 let a=put(room,new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({color:0x10050a,transparent:true,opacity:.46,depthWrite:false})),x,y,z)
 a.rotation.x=-PI/2;shadows.push(a)
 }
 for(let j of [-1,1]){
 let x=.51*j,z=j*.21
 let cup=put(room,new T.Mesh(buildVoxelGeometry({size:[16,14,16],at(a,b,c){
 let r=Math.hypot(a-7.5,c-7.5)
 if(r> (b===0?7.8:b<4?4:5+b*.14))return null
 if(b===11&&r<5.8)return 0xa34e16
 if(b>4&&r<4+b*.14)return null
 return b===9||b===2?0x286370:0xf6e6c6}},{voxel:.012}),voxelMaterial({roughness:.26})),x,.957,z)
 cup.castShadow=true
 for(let i=0;i<14;i++)mist.push([glow(room,x,1,z,.078,0xffe9db,.124,.3),i,j])
 }
 // suspended amber lantern
 let lamp=group(set,0,2.5,-.35)
 box(lamp,0,.52,0,.025,.92,.025,dark)
 for(let i=-3;i<=3;i++)box(lamp,0,i*.074,0,.49-Math.abs(i)*.049,.071,.41,i%3?0xffb650:0x863a1e,false)
 glow(room,0,2.49,-.1,1.9,0xff982e)
 batch(set)
 let dust=new T.BufferGeometry(),pts=[]
 for(let i=0;i<550;i++)pts.push(rand()*5-2.5,rand()*3,rand()*2.8-2)
 dust.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 let motes=put(room,new T.Points(dust,new T.PointsMaterial({color:0xffd598,size:.009,transparent:true,opacity:.57})))
 let zhang=actor(room,0),host=actor(room,1)
 return {root:room,update(t){
 let late=t>=156
 rocks.forEach(r=>r.visible=!late)
 shadows.slice(4).forEach(a=>a.visible=!late)
 glint.material.opacity=shine.material.opacity=s(t,162,164)*1.22
 glint.position.x=shine.position.x=-.53+s(t,162,166)*.025
 motes.position.set(.11*sin(t*.4),.16*sin(t*.29),0)
 for(let [m,i,j] of mist){
 let f=(i/14+t*.43)%1
 m.position.set(.51*j+.029*sin(f*6+t*2+j)+f*.035,1.018+.35*f,.21*j+.021*sin(i))
 m.material.opacity=(1-f)*.21
 }
 for(let [a,j] of [[zhang,-1],[host,1]]){
 a.root.visible=!late;a.act(t)
 a.root.position.set(j*1.074,0,-.16);a.root.rotation.y=-j*1.22
 let look=s(t,18,20)-s(t,23,25)+s(t,28,30)-s(t,31,32)+s(t,34,36)-s(t,38,40)
 let talk=j>0?sin(3*t)*.049:sin(3*t)*.018
 let reach=j>0?s(t,19,21)-s(t,24,25)+s(t,38,39)-s(t,41,42):s(t,28,29)-s(t,31,32)+s(t,35,37)-s(t,40,41)
 applyPose(a,{...idle(t+j),hips:[.04+look*.07,0,0],neck:[.03+look*.39+talk,-j*.25+j*look*.24,.04*sin(t*1.35)+j*.12*(s(t,31,32)-s(t,34,35))],
 [j>0?'armL':'armR']:[-.16-reach*1.09+talk,0,j*.08], [j>0?'armR':'armL']:[-.34-.18*sin(t*1.4+j),0,-j*.13]})
 }
 }}
}
export function works(scene){
 let root=group(scene),set=group(root)
 root.add(new T.HemisphereLight(0x87adcc,0x303646,.42));key(root,0x86ecff,3,2,4,-4)
 let flare=put(root,new T.PointLight(0xff7528,0,4),-.25,1.18,.3)
 let pool=put(root,new T.PointLight(0x8df5ff,1,4),1.25,1.95,.8)
 for(let i=-5;i<=5;i++){
 box(set,i*.64,1.5,-2,.63,3,.12,i%2?0x243842:0x334353)
 box(set,i*.64,2.52,-1.91,.57,.047,.05,0x6dcedd,false)
 for(let j=0;j<5;j++)box(set,i*.64,1.9+j*.07,-1.89,.45,.024,.06,0x101e28)
 }
 let wall=group(root,0,0,-1.15)
 for(let j=0;j<10;j++)for(let i=-3;i<=3;i++)
 box(wall,i*.68+j%2*.34,j*.32,0,.672,.315,.1,(j+i)%3?0x4a4747:0x3b4042)
 batch(wall)
 let hero=actor(root,0);hero.root.position.set(.35,0,-.39);hero.root.rotation.y=-.4
 box(set,0,.54,.5,3,1,.9,0x334251)
 for(let i=0;i<9;i++)box(set,0,1.04,.13+i*.09,2.7,.02,.08,0x68737b)
 for(let i=-1;i<=1;i++)box(set,-1.16,1.64,.44+i*.19,.31,1.4,.16,0x293440)
 box(set,-.94,2.24,.42,.85,.32,.61,0x52737a)
 box(set,-.6,2.09,.43,.44,.035,.25,0xb7fdff,false)
 const press=group(root,-.45,1.6,.45)
 for(let j=0;j<6;j++)box(press,0,j*.078,0,.11+j*.05,.076,.11+j*.05,j===3?0xec9836:0x6c8086)
 batch(set)
 const ore=stone(root,-.45,1.17,.45,.18)
 let sparks=Array.from({length:90},()=>[box(root,0,0,0,.006,.006,.01,rand()>.5?0xffdb77:0xff7221,false),rand(),rand()*5,rand()*3])
 let light=glow(root,-.43,1.29,.54,.98,0xff902c)
 return {root,update(t){
 let test=t>=54,fire=Math.max(...[55,55.76,56.57].map(f=>t<f?0:Math.exp(-(t-f)*16)))
 wall.visible=test;set.visible=!test
 press.visible=ore.visible=!test;press.position.y=1.29+.37*(1-s(t,46,47.6))
 ore.rotation.y=t*4
 let on=s(t,47.3,47.59)*(1-s(t,53.4,54))
 flare.intensity=test?fire*21:on*(2.8+sin(t*64))
 pool.intensity=test?.32:1.1;light.material.opacity=on
 for(let [a,b,c,d] of sparks){
 let f=(b+t*2)%1
 a.visible=on>0;a.position.set(-.44+cos(c)*f*.6,1.26+f*d*.55-f*f,.45+sin(c)*f*.4)
 a.rotation.z=c+f;a.scale.x=.042*(1-f)*on
 }
 applyPose(hero,{...idle(t),neck:[test?.03:.39,-.24+.1*sin(t),.03],armR:[-.9,0,.11]})
 hero.act(t)
 }}
}
