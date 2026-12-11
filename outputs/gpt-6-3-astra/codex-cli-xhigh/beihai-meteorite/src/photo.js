import {T,group,mesh,block,plane,mat,label,unlit,glow,point,sun,hemi,vec,PI,sin,cos,mix,max,min,exp,sat,S,phase,bell,dolly,camera,chunks,rng,batch,texture,voxelModel,voxelMaterial} from './lib'
import {actor,prop,float,lerpPose} from './cast'
import {sky,wheel} from './cosmos'
import {exhaust} from './orbit'

function lock(p){
 const wall=group(p,0,0,-8),s=batch(wall),l=batch(wall,false)
 const iron=0x435674,ivory=0xa9b2bb,blue=0x30435a,carbon=0x152538,orange=0xc05529
 let random=rng(8)
 for(let i=-7;i<=7;i++)for(let j=-5;j<=5;j++){
 if(Math.abs(i)<2&&Math.abs(j)<2)continue
 let x=i*1.82,y=j*1.82
 s(x,y,-.43,1.798,1.794,.76,[blue,iron,iron,0x5e7290][Math.floor(random()*4)])
 s(x,y,-.068,1.55,1.58,.135,i%4?ivory:blue)
 for(let k of [-1,1])for(let a of [-1,1])s(x+.65*k,y+.65*a,.018,.088,.091,.096,blue)
 if((i+j)%4===0)for(let k=0;k<7;k++)s(x,y-.4+k*.14,.03,.65,.074,.08,blue)
 }
 for(let k of [-1,1]){
 for(let i=0;i<6;i++)s(k*(4.91+.14*i),0,.163,.125,14,.184,i===0?orange:iron)
 for(let i=-5;i<=5;i++)s(k*5.33,1.2*i,.23,1.34,.132,.24,carbon)
 for(let i=0;i<15;i++)l(k*2.98,-3.56+i*.52,.35,.104,.34,.047,0x75e7ff)
 s(k*2.339,0,-.1,.73,5.61,.78,blue);s(0,k*2.316,-.11,4.83,.83,.783,blue)
 for(let i=0;i<3;i++)s(k*1.81,(i-1)*1.86,.24,.452,1.338,.32,iron)
 }
 for(let i=0;i<32;i++){
 let a=i*PI/16,x=cos(a),y=sin(a)
 s(2.096*x,2.096*y,.19,.49,.477,.62,carbon,0,0,a)
 s(2.237*x,2.237*y,.48,.359,.438,.234,i%4?ivory:orange,0,0,a)
 s(2.03*x,2.03*y,.572,.084,.397,.133,i%2?ivory:iron,0,0,a)
 s(1.883*x,1.883*y,-3.43,.125,.41,7.18,blue,0,0,a)
 if(i%2===0)for(let j=0;j<4;j++)l(1.794*x,1.794*y,-.83-j*1.36,.11,.31,.14,0xaafcff,0,0,a)
 }
 l(0,0,-7,4,4,.02,0x85e1f4)
 s(3.96,.06,.144,1.448,3.83,.336,0x162937)
 label(wall,3.94,.87,.321,1.06,.512,'黄河','#e8f4f2')
 label(wall,3.94,.33,.32,1.06,.161,'HUANG HE','#8da9be')
 label(wall,3.96,-.6,.32,1.037,.79,'07','#ef8a44')
 for(let k of [-1,1])s(3.96,1.612*k,.327,1.178,.103,.022,orange)
 s.done();l.done()
 let plates=[-1,1].map(k=>{
 let g=group(wall)
 block(g,k*.98,0,.039,1.956,3.954,.235,ivory)
 block(g,k*.125,0,.181,.238,3.903,.059,iron)
 for(let j=0;j<7;j++)block(g,k*.131,j*.49-1.47,.211,.19,.16,.036,orange,0)
 block(g,k*.68,0,.228,.324,1.763,.067,carbon)
 block(g,k*.68,0,.275,.185,1.611,.036,iron)
 return g
 })
 let signal=block(wall,0,2.714,.564,1.116,.21,.164,unlit(0xf54523))
 let halo=glow(wall,0,2.73,.67,3.85,1.511,0xff491e)
 const soft=glow(wall,0,0,-.058,6.11,6.11,0x63dfff,.4)
 return t=>{
 wall.visible=t<125
 let open=S(t,114.43,116.95),green=t>=114.11
 plates.forEach((o,i)=>o.position.x=(i*2-1)*open*1.899)
 halo.material.color.setHex(green?0x27ffc2:0xff3300)
 halo.material.opacity=green?1.1:.78+.18*sin(t*9)
 signal.material.color.setHex(green?0x94ffcc:0xff4421);soft.material.opacity=.48*open
 }
}
function cameraBody(p){
 const o=mesh(p,voxelModel({axis:'x',layers:Array(7).fill(['..ee....','ttddk...','kddddeee','skdddeek','kkdddeee','ttddk...']),palette:{e:0x778596,t:0x434859,d:0x18202d,s:0x96d3fb,k:0x0b121c},voxel:.054}),voxelMaterial())
 return o
}
export const strikes=[174.19,175.52,176.7,177.96,178.64]
function plume(p,i){
 const r=rng(116+i),o=chunks(p,174,0xddf6ff,false,.47),fl=glow(p,0,0,0,1,1,0xd4f5ff,.58)
 let red=chunks(p,41,0xc5482d,true),data=Array.from({length:174},()=>[r()*.955,r()*2-1,r()*2-1,.03+r()*.085,r()*4.06])
 return (t,x,y,z)=>{
 let d=t-strikes[i]
 red.visible=o.visible=fl.visible=d>=0&&d<6.5
 if(!o.visible)return
 fl.position.set(x,y,z+.17);fl.material.opacity=exp(-3*d)
 let direction=i===1?-1:1
 data.forEach(([dt,a,b,w,s],j)=>{
 let age=(d+dt)%.955,L=age*(s+1.1)
 let size=w*(1.55-age)*S(d,0,.09)*(1-S(d,2.1,6.5))
 if(age>d)size=0
 o.put(j,x+direction*L*(.95+a*.34),y+L*(.51+a*.62),z+L*(.23+b*.55),size*1.57,size,size,a*d,s*.63,d*.46)
 if(j<41){
 let k=.038*(.67+.42*a)*(1-S(d,.27,4))
 red.put(j,x+(.41+a)*d,y+.52*d+b*.77*d,z+.17+s*.45*d,k,k*.72,k*.8,d*s,b*d,2*d)
 }
 })
 red.send();o.send()
 }
}

export function photo(p){
 const background=sky(p),hatch=lock(p),station=wheel(p)
 let key=sun(p,-4,2,2,0xffb468,3.24),blue=sun(p,2,1,-2,0x75b9ff,2.54)
 hemi(p,0xe2e9ff,0x7985ac,.885)
 const guide=group(p),photographer=actor(guide,6,'eva',1.76,'摄影师')
 photographer.root.position.y=-1.037
 const cam=cameraBody(p)
 let cast=[],jets=[],ice=strikes.map((_,i)=>plume(p,i))
 const count=15
 for(let i=0;i<count;i++){
 let lead=i<3,n=lead?i+2:5+i%7,pivot=group(p)
 let a=actor(pivot,n,'eva',lead?[1.78,1.725,1.83][i]:1.69+.14*sin(i)**2)
 a.root.position.y=-1.03
 cast.push({a,pivot})
 jets.push(exhaust(pivot,0,-.27,-.24))
 }
 const focusFrame=group(p)
 for(let x of [-1,1])for(let y of [-1,1]){
 let col=unlit(0xc1cbbd)
 block(focusFrame,x*.163,.113*y,0,.038,.002,.001,col,false)
 block(focusFrame,x*.182,.097*y,0,.002,.033,.001,col,false)
 }
 let dot=block(focusFrame,.16,.09,0,.006,.006,.001,unlit(0xff4023))
 const loose=chunks(p,63,0xc6dbfe,true)
 const spread=[0,-1,1,-2,2,-3,3]
 return(ctx,id,t,u)=>{
 hatch(t);station.visible=t>=125
 station.position.set(-9,2.45,-23)
 if(id==='mentors'||id==='eyes'||id==='fracture')station.position.set(-16,5,-28)
 if(id==='shower'||id==='reach')station.position.set(-22,7,-32)
 station.rotation.set(.285,-.37,.013*t)
 station.scale.setScalar(id==="photographer"?1.12:id==="count"?.91:.68)
 let panic=S(t,174.94,178.8)
 key.intensity=3.4-1.36*panic
 key.position.set(-3.45,2.2,2.8)
 const exiting=t<125,returning=t>=178,close=id==='reach'
 guide.visible=t>=125&&id!=='count'&&id!=='mentors'&&id!=='eyes'&&id!=='fracture'
 cam.visible=guide.visible
 let rescue=S(t,178,183.54)
 guide.position.set(mix(-.71,1.27,rescue),mix(.44,.098,rescue)+.058*sin(t),mix(5.07,.18,rescue))
 guide.rotation.set(.07,.1*sin(t*.55)+PI+rescue*1.49,.1*sin(t*.86)+rescue*.9)
 let wave=bell(t,125.16,126.39,128.81,130.41)
 const signal={...float(t),hips:[-.068,.097,.019],neck:[.115,-.23+.24*cos(t),.044],armR:[-1.888,0,.132],armL:[-.904-wave*1.61+.121*sin(7*t),0,-.6]}
 photographer.act(t,lerpPose(signal,{...float(t),hips:[.03,0,0],neck:[.42,.17,0],armR:[-2.29,0,.24],armL:[-1.92,.03,-.3]},S(t,175.1,180.4)))
 if(close){
 const reach=bell(t,183.48,184.99,185.83,188.41)
 guide.position.set(1.16-.224*reach+.23*u,-.23+.1*u,.15)
 guide.rotation.set(-.04,-1.01,.21)
 photographer.act(t,{...float(t),hips:[.044,0,.14],neck:[.164,-.31,.04],armL:[-1.82-.22*reach,0,-.16],armR:[-1.1-.37*reach,0,.13]})
 }
 photographer.anchors.handR.getWorldPosition(cam.position);photographer.anchors.handR.getWorldQuaternion(cam.quaternion)
 cam.position.add(vec(0,.16,.076).applyQuaternion(cam.quaternion))
 if(t>=178){let d=t-178;cam.position.set(-.41-.114*d,.57+.106*d,4.7-.41*d);cam.rotation.set(d*1.07,PI-d*.64,d*.42)}
 cast.forEach(({a,pivot},i)=>{
 let row=i<7?0:1,idx=i%7
 let start=116.7+i*.464,q=S(t,start,start+5.6)
 let x=row?(i===14?-4.418:spread[idx]*1.177+.548):spread[i]*1.17
 let y=row?1.886+.087*cos(i)-.57*(1-S(t,126+i*.137,129.7+i*.13)):0
 let z=row?-1.365:0
 let inj=[0,1,2,7,8].indexOf(i)
 let age=inj<0?-10:t-strikes[inj],hurt=S(age,0,.68)
 let drift=.068*sin(.85*t+i*3.46)
 const stagger=exiting?1-q:0
 pivot.position.set(x*q+drift+sin(i*3)*stagger*.19,y*q+.068*cos(t*.86+i*1.58),mix(-9.42,z,q)+.064*sin(t*.72+i))
 pivot.visible=t>start-.3&&(!close||i===0)
 let turn=bell(t,130.81,131.92,135.59,136.96)
 let reply=bell(t,133.73,135.87,138.61,141.41)
 let pose=float(t+i*2.11)
 pose.hips=[-.115+.032*sin(t+i),.075*sin(t*.621+i),.045*sin(t*.79+i)]
 pose.neck=[.094+.041*sin(t*2+i)+(i===0?.16*reply:0),-.041*x+(i===1?.609*turn:i===0?-.47*reply:0),i===0?reply*.106:0]
 pose.armL=[-.312-.531*stagger,-.047,-.173]
 pose.armR=[-.368-.482*stagger-(i===0?1.13*reply:0),-.11,.18+(i===0?.18*reply:0)]
 pose.legR=[-.27+.12*cos(t+i),0,.057];pose.legL=[-.194-.11*sin(t*1.31+i),0,-.082]
 pivot.rotation.set(stagger*(-.28),stagger*1.16*sin(i*2.16),stagger*.48*sin(i)+.054*sin(i+t*.6))
 if(inj>=0){
 let d=max(0,age),hang=i===0?min(d,8):d,force=inj%2?1:-1
 pivot.position.x+=force*(.064*hang+.165*hurt)
 pivot.position.y+=sin(d*.67)*.213+(i===0?-.054:.088)*hang
 pivot.position.z-=.154*hang+.28*hurt
 pivot.rotation.z+=force*(.37*hurt+.14*hang);pivot.rotation.x+=.29*hurt+.081*hang
 pose=lerpPose(pose,{...float(t),neck:[.36,-.18,.11],armL:[-.63-.34*sin(d),0,-.84],armR:[-.75,0,.68],legL:[-.21,0,-.31]},hurt)
 if(close&&i===0){
 pivot.position.set(-.747-.152*u,-.121-.18*u,-.12)
 pivot.rotation.set(.05,.46,-.776-.478*u)
 pose={...pose,hips:[0,0,0],armL:[-1.84,0,-.25],armR:[-.352,0,.38],neck:[.18,-.12,.02]}
 }
 ice[inj](t,pivot.position.x,pivot.position.y+(inj===0?.44:.19),pivot.position.z+.22)
 }else if(t>=174){
 let wind=S(t,174.25+i*.169,176.99+i*.13),run=phase(t,177.52+i*.116,184.75)**1.6
 pose=lerpPose(pose,{...float(t+i),armL:[-1.2,0,-.74],armR:[-1.84,0,.72],neck:[.197,-.37*Math.sign(x),0]},wind)
 pivot.rotation.y+=wind*2.92*Math.sign(x);pivot.rotation.x-=wind*.76
 pivot.rotation.z+=wind*.66*sin(i*4)
 pivot.position.add(vec(run*(x-3.34),run*(3.72+2*cos(i*4)),-run*(14+i%3)))
 }
 let visor=t<131+i*.094?1:t<131.72+i*.094?3:age>0&&inj===0?2:0
 a.act(t,pose,visor,i<3&&t>132&&t<174,age>.06)
 jets[i](t,max(bell(t,start+.32,start+1.56,start+3.16,start+5.21)*.5,inj<0?bell(t,177+i*.12,178.7+i*.18,182,184):0))
 })
 loose.visible=t>=175&&id!=='reach'
 for(let i=0;i<63;i++){
 let d=max(0,t-175.1)
 loose.put(i,d*sin(i*38.21)*.849,cos(i*3)*d*.592,sin(i*2)*d*.833,d>0?.026:0,.027,.034,i,d*3,i)
 }
 loose.send()
 let skyFrame=(...args)=>background(ctx,t,...args)
 focusFrame.visible=id==='count'
 switch(id){
 case 'airlock':
 dolly(ctx,u,[3.59,1.901,-1.66],[.8,.765,.88],[1.561,.96,-7.7],[.4,.21,-7.78],[33,38],[-.26,-.034],.13)
 skyFrame(0,0,0);break
 case 'procession':
 dolly(ctx,u,[2.14,.224,-.038],[5.17,.859,5.66],[0,0,-6.641],[.1,.371,-1.72],39,[-.18,.144],.17)
 skyFrame(0,0,0);break
 case 'photographer':
 dolly(ctx,u,[-3.54,.891,6.76],[-2.31,.595,7.41],[-.283,.416,2.55],[-.21,.58,2.94],39,[.143,-.051],.085)
 skyFrame(.871,-.87,1.119,2.09,.56);break
 case 'mentors':
 dolly(ctx,u,[-.96,.249,4.015],[.043,.63,3.57],[-.157,.25,-.048],[-.046,.297,.014],[31,29],[.046,-.027],.3)
 skyFrame(.733,-.675,1.18,2.07,.79);break
 case 'eyes':
 dolly(ctx,u,[-.81,.77,1.66],[-.395,.686,1.52],[-.092,.46,0],[-.095,.465,0],[33,32],[.024,-.02],.41)
 skyFrame(.62,-.49,.986,2.16,.9);break
 case 'count':
 dolly(ctx,u,[.15,.83,7.68],[.01,.773,7.74],[.026,.675,-.32],[0,.654,-.32],36,[.04,0],.067)
 skyFrame(.94,-.978,1.196,2.083,1.26)
 focusFrame.position.set(0,0,-.5).applyQuaternion(ctx.camera.quaternion).add(ctx.camera.position);focusFrame.quaternion.copy(ctx.camera.quaternion);dot.visible=t%1<.61
 break
 case 'fracture':{
 let k=phase(t,174.19,178),j=sin(k*8)*exp(-k*8)
 dolly(ctx,S(k,0,.87),[.28,.568,1.256],[.824,.43,3.41],[0,.486,0],[-.478,-.049,-.675],34,[.026+.28*j,-.365],.22)
 skyFrame(.842,-.732,1.2,2.16,1.54);break}
 case 'shower':
 dolly(ctx,u,[3.604,-.414,8.286],[-3.74,2.26,10.55],[0,.52,-1.11],[-1.6,.688,-2.58],43,[-.231,.412],.061)
 skyFrame(.886,-.798,1.126,2.23,1.89);break
 case 'reach':
 dolly(ctx,u,[.624,.69,3.282],[-.012,.517,2.673],[.11,.012,0],[.194,.055,.034],34,[.216,-.125],.14)
 skyFrame(.74,-.99,1.01,2.03,2.57);break
 }
 }
}
