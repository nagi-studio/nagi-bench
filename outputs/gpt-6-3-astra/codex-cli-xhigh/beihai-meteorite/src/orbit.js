import {T,group,mesh,block,plane,mat,unlit,glow,point,sun,hemi,rock,vec,PI,sin,cos,mix,max,min,exp,sat,S,phase,bell,dolly,camera,chunks,rng,batch,voxelModel,voxelMaterial} from './lib'
import {actor,prop,sidearm,float,lerpPose} from './cast'
import {sky,wheel,dock} from './cosmos'

export const sparks=[159.12,159.73,160.47,162.04,162.75,163.54]
export function flashes(t,times=sparks){
 let dt=t-times.reduce((a,v)=>t>=v?v:a,-100)
 return [exp(-dt*16),dt<.177?1-dt*5.54:0]
}
export function flash(parent,x,y,z){
 let g=group(parent,x,y,z),c=unlit(0xffefb4),r=rng(98)
 for(let i=0;i<13;i++){
 let h=r()*.07+.02
 block(g,0,0,.07,h,h,.04+r()*.35,i%2?c:unlit(0xffa441),false).rotation.set(r()-.5,r()-.5,0)
 }
 glow(g,0,0,.13,1.55,1.55,0xff8f23,1.32);glow(g,0,0,.15,2.65,.12,0xffa73f)
 return g
}
export function exhaust(parent,x,y,z){
 let g=group(parent,x,y,z),o=chunks(g,80,0xc7ebff,false,.25),light=glow(g,0,0,0,.9,.87,0x67cfff,.85)
 return (t,power)=>{
 g.visible=power>0
 if(!g.visible)return
 light.material.opacity=power*.95
 for(let i=0;i<80;i++){
 let v=(i*.013+t*1.45)%1,w=.035+.19*v
 o.put(i,sin(i*11)*w,-v*power*2.4,cos(i*13)*w,.045*power*(1-v),.24*(1-v)*power,.045*power*(1-v))
 }
 o.send()
 }
}
export function orbit(p){
 const universe=sky(p),wheelA=wheel(p),yard=dock(p)
 const pivot=group(p),a=actor(pivot,0,'eva')
 a.root.position.y=-1.05
 const torch=group(a.anchors.handR,0,3.32,4.96);torch.scale.setScalar(32/1.82)
 const fire=flash(torch,0,0,0),gun=sidearm(a),hot=point(p,0,0,0,0xff9639,0,3)
 const back=exhaust(pivot,0,-.32,-.28)
 const key=sun(p,-4,2,-3,0xffaa5b,3.66),fill=sun(p,3,-1,3,0x8fc6ff,1.58)
 hemi(p,0xc7dafa,0x51678c,.71)
 let stone=rock(p,0,0,0,.152,47)
 const dust=chunks(p,33,0xb1c7db,true),rand=rng(14)
 for(let i=0;i<33;i++){let s=.011+.09*rand();dust.put(i,rand()*27-12,rand()*10-6,-4-11*rand(),s*1.32,s*.65,s,rand()*4,rand()*4,rand()*4)}
 dust.send()
 return (ctx,id,t,u)=>{
 let [jump,flare]=flashes(t),up=S(t,154.56,157.95)*(1-S(t,188.5,193.3)),out=S(t,195,198)
 let suit=float(t*.93)
 suit.neck=[.17+.15*sin(t*.88)-.2*S(t,104,107)+.19*S(t,109,111),-.23+.13*sin(t*.8)+.35*S(t,144,147),.02]
 suit.armR=[-.45+.14*cos(t),.09,.32];suit.armL=[-1.04+.14*sin(.9*t),0,-.36]
 if(t>141.4&&t<154){suit.armL=[-.47,0,-.15];suit.neck[1]+=.26}
 if(t>185){suit.neck=[.15+.38*S(t,189.5,194),-.12,.04];suit.armR=[-.32,0,.25]}
 let pose=lerpPose(suit,{...suit,hips:[.03,-.03,.047],neck:[.09,-.17,-.06],armR:[-1.59-jump*.35,-.022,.12],armL:[-.63,0,-.32]},up)
 pivot.rotation.set(.08*cos(.45*t),-.41+.09*sin(t*.34),.16+.055*sin(t*.58))
 if(t>=154&&t<189)pivot.rotation.set(-.02-jump*.08,-.08,.042+sin(t*.77)*.04)
 pivot.position.set(.08*sin(t*.68),.047*sin(t*.8),-.04*cos(t*.8)-max(t-159,0)*.054*up)
 let traveling=phase(t,195,201)**2
 if(t>=195){pivot.rotation.set(.17+.8*out,-.14+.55*out,.15);pivot.position.set(traveling*5,traveling*2,traveling*7)}
 a.act(t,pose,t<9||t>=195?1:0,false,t>=193.25&&t<194.1)
 back(t,bell(t,195.13,195.75,199.6,200.8))
 gun.visible=t>=154&&t<195
 fire.visible=flare>0;fire.scale.setScalar(.32+flare*1.22)
 torch.getWorldPosition(hot.position);hot.intensity=flare*3
 wheelA.scale.setScalar(1)
 wheelA.visible=id==='river'||id==='launch'||id==='skeleton'
 yard.visible=id==='river'||id==='skeleton'
 stone.visible=id==='crossing'
 dust.visible=t>90&&id!=='crossing';dust.rotation.set(0,t*.009,t*.008)
 pivot.visible=!['river','skeleton','crossing'].includes(id)
 key.intensity=3.8;fill.intensity=1.38
 key.position.set(-4,2,-3)
 const skyFrame=(...a)=>universe(ctx,t,...a)
 switch(id){
 case 'opening':
 dolly(ctx,u,[2.05,.83,6.48],[1.05,.35,5.26],[-.85,.1,0],[-.89,.1,0],31,[-.04,.042],.042)
 skyFrame(.78-.08*u,-.51+.05*u,.865,2.53,.18+.42*u,1.5)
 break
 case 'river':
 wheelA.rotation.set(.06+u*.12,-.56+u*.23,.29+t*.021);wheelA.position.set(-4,.25,-2)
 yard.position.set(22,-2,-48);yard.rotation.set(.16,.65,-.4);yard.scale.setScalar(.53)
 dolly(ctx,u,[2,4.1,43],[7,2,34],[1,0,0],[1,-.26,0],[34,37],[-.11,.025],.018)
 skyFrame(.77,-.85+.09*u,1.07,1.89,-.1)
 break
 case 'adrift':
 dolly(ctx,u,[-3.1,1.02,-5.15],[-1,.71,-3.86],[.53,0,0],[.41,.13,.2],42,[-.09,-.01],.001)
 skyFrame(-.31+.065*u,.065,.385,1.03,.26)
 break
 case 'father':
 dolly(ctx,u,[-1.21,.67,1.39],[-.87,.65,1.27],[.05,.412,.06],[.063,.44,.04],32,[.035,-.01],.19)
 skyFrame(.85,-.63,.97,2.23,.49)
 break
 case 'choice':
 dolly(ctx,u,[.38,.65,2.15],[-.36,.54,1.61],[.19,.37,.075],[.026,.45,.03],[30,28],[.045,-.009],.25)
 skyFrame(-.96,-.4,.84,.88,1.1)
 break
 case 'skeleton':
 yard.position.set(0,0,-2);yard.rotation.set(.05,.22,.28);yard.scale.setScalar(1)
 wheelA.position.set(22,10,-89);wheelA.rotation.set(.11,.49,.02*t)
 dolly(ctx,u,[-6,-2.58,13],[-2.6,1.3,5],[2,1,-14],[2,1,-14],51,[.2,.09],.01)
 skyFrame(-.49,-.64,.852,.94,1.03)
 break
 case 'oath':
 dolly(ctx,u,[2.53,-.68,-1.58],[2.1,-.08,-1.14],[0,.2,.21],[0,.27,.25],31,[-.09,.02],.065)
 skyFrame(-.52,-.63,.97,1.13,1)
 break
 case 'fire':
 dolly(ctx,u,[-2.48,.3,.83],[-2.14,.37,1.14],[0,.33,.3],[0,.28,.14],27,[.01,-.04],.16)
 skyFrame(.66,-1.15,1.03,2.17,1.28)
 break
 case 'firefly':
 dolly(ctx,u,[-11,5,26],[-11,5.2,27],[6,1,3],[6,1,3],26,0,0)
 key.intensity=.75;fill.intensity=.44;fire.scale.multiplyScalar(2.5)
 skyFrame(-1.63,.9,.95,-1.08,3)
 break
 case 'crossing':
 stone.position.set(.26-.6*u,.059-.1*u,-u*.46);stone.rotation.set(t*1.2,t*.85,t*.7)
 dolly(ctx,u,[.42,.17,.79],[-.21,.14,.55],[.22,.05,0],[-.26,-.04,-.46],22,-.24,.13)
 skyFrame(-.24,-.62+u*.22,.81,1.58,1.3);break
 case 'innocent':
 camera(ctx,[-.52+.1*u,.46,1.01-.12*u],[-.02,.46,-.27],24,.02,null,.36)
 skyFrame(.96,-1,1.12,2.48,1.5)
 break
 case 'after':
 dolly(ctx,u,[-.52,.53,1.33],[-1.63,.79,2.4],[-.04,.426,-.12],[-.27,.22,0],31,[.024,.078],.12)
 key.intensity=3.4-2.72*u
 skyFrame(.64,-.76,.98,2.04,1.45+u*1.33)
 break
 case 'launch':
 wheelA.position.set(-11,2,44);wheelA.rotation.set(-.4,.38,t*.02);wheelA.scale.setScalar(.42)
 dolly(ctx,u,[-2,.53,-3],[-2.23,-.26,-5.2],[.53,.09,0],[2.61,1,3],42,[.06,-.11],.016)
 skyFrame(.82,-1.03,1.2,1.95,2.85)
 }
 }
}
