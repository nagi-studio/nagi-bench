import {T,group,block,batch,plane,unlit,mat,label,chunks,hemi,point,glow,sun,dust,rock,shadow,S,sat,mix,bell,sin,cos,PI,rng,dolly,camera,phase} from './lib'
import {actor,sidearm,idle,lerpPose} from './cast'
import {flashes,flash} from './orbit'
export const reports=[81.43,82.71,83.81]
const navy=0x142333,steel=0x446073,pale=0x8196a4,carbon=0x0e171b,red=0xa42f16,amber=0xf99a31,teal=0x287580
function hazard(b,x,y,z,length){
 b(x,y,z,length,.108,.03,0xeda434)
 for(let i=0;i<length/.124-1;i++)b(x-length/2+.097+.124*i,y,z+.024,.069,.122,.02,carbon,0,0,-.49)
}
function walls(p,lab){
 const b=batch(p,true,true),l=batch(p,false),r=rng(86)
 for(let j=0;j<16;j++)for(let i=0;i<13;i++)b(i-6,-.068,j-8,.99,.13,.99,r()>.5?0x3f5255:0x455355)
 b(0,3.64,0,14,.2,16,navy)
 for(let k of [-1,1]){
 for(let i=0;i<14;i++)for(let j=0;j<5;j++){
 let c=lab?(j===1?teal:j===2?steel:navy):r()>.5?0x424447:0x3e4847
 b(i-6.5,.4+j*.79,-4.3,.994,.778,.241,c)
 b(k*5.66,.4+j*.79,i-7,.27,.788,.988,c)
 }
 for(let x=0;x<5;x++)b(k*(.3+x*.23),3.31,0,.153,.149,14,x%2?red:steel)
 for(let z=0;z<6;z++){
 b(k*5.23,1.8,z*1.52-4,.32,3.6,.22,navy)
 b(k*2.56,3.31,z*1.52-4,5.39,.26,.18,steel)
 if(lab){l(k*2.15,3.12,z*1.52-4,2.1,.074,.17,0xaffaff);glow(p,k*2.15,3.03,z*1.52-4,3.2,.88,0x84cdff,.38)}
 }
 for(let i=0;i<3;i++){
 b(k*4.7,1.8,i*.23-2.68,.21,3.61,.18,i===1?red:steel)
 b(k*4.7,2.05,i*.23-2.68,.33,.17,.23,carbon)
 }
 }
 for(let i=0;i<4;i++)b(0,2.63+i*.18,-4.063,11,.123,.105,i?steel:red)
 for(let i=-5;i<=5;i+=2)b(i,1.8,-4.025,.151,3.6,.266,steel)
 for(let i=0;i<5;i++){
 b(-3.49, .42+i*.64,-3.57,2.64,.073,.67,navy)
 for(let j=0;j<5;j++)b(-4.47+j*.48,.65+i*.64,-3.563,.428,r()*.38+.186,.51,r()>.64?0x655342:steel)
 }
 b.done();l.done()
}
export function shop(p){
 walls(p,true)
 const b=batch(p,true,true),l=batch(p,false),r=rng(61)
 const a=actor(p),g=group(p,-.56,0,0),m=batch(g)
 a.root.position.set(1.04,0,.2);a.root.rotation.y=-1.58
 m(0,.4,0,2.13,.8,1.37,navy);m(0,.839,.06,2.29,.136,1.4,steel)
 m(0,1.32,-.599,2.17,1.76,.22,teal)
 for(let i of [-1,1]){
 m(i*1.014,1.47,0,.216,1.421,1.41,steel);m(i*.967,1.5,.727,.058,1.23,.052,pale)
 }
 m(0,2.173,0,2.24,.34,1.423,pale);m(.53,2.167,.72,1.1,.177,.023,teal)
 for(let i=0;i<13;i++)m(i*.14-.84,.942,.1,.125,.079,1.052,carbon)
 hazard(m,0,.772,.784,2.2)
 m(0,1.021,0,.637,.108,.462,steel)
 m(0,.452,.728,1.73,.47,.139,steel)
 for(let i=0;i<16;i++)m(.1*i-.75,.41,.803,.056,.26,.021,navy)
 m.done()
 const piece=rock(g,0,1.165,0,.263,43)
 const head=group(g,0,1.67,0)
 block(head,0,.26,0,.44,.65,.43,navy);block(head,0,.061,0,.353,.212,.38,amber)
 const spindle=group(head)
 block(spindle,0,-.126,0,.205,.175,.2,steel);block(spindle,0,-.211,0,.11,.17,.111,pale)
 label(g,-.561,2.16,.721,.63,.145,'模型车间','#142d40')
 const monitor=group(p,.582,1.28,.886)
 monitor.rotation.y=1.1
 block(monitor,0,0,0,.49,.75,.149,navy)
 block(monitor,0,.099,.078,.4,.414,.019,unlit(0x022535))
 for(let i=0;i<10;i++)block(monitor,-.147+r()*.11,.255-i*.033,.092,r()*.184+.065,.012,.002,unlit(i%3?0x3dabab:0x84edcc))
 for(let i=0;i<4;i++)block(monitor,i*.096-.144,-.23,.088,.072,.069,.04,i?steel:red)
 const bin=group(p,1.64,0,1.414)
 block(bin,0,.39,0,1.58,.762,.817,navy)
 block(bin,0,.79,0,1.82,.079,.94,pale)
 for(let j=0;j<2;j++)rock(bin,.52-j*.27,.944,-.16,.27,45+j*2)
 let caseBox=group(bin,-.244,.843,.085)
 block(caseBox,0,.038,0,.689,.073,.375,carbon);block(caseBox,0,.079,0,.667,.023,.349,0x3f4843)
 for(let j=0;j<3;j++)for(let i=0;i<9;i++){
 let x=i*.069-.276,z=j*.101-.099
 block(caseBox,x,.117,z,.04,.074,.04,0x343137)
 block(caseBox,x,.145,z,.041,.014,.041,0x716052)
 }
 let lid=group(caseBox,0,.082,-.195)
 block(lid,0,0,.192,.705,.094,.39,navy)
 for(let i of [-1,1])block(lid,i*.218,-.033,.398,.069,.119,.028,amber)
 // Steam and incandescent fragments follow short, gravity-curved arcs.
 let spray=chunks(g,144,0xffc55b),shards=Array.from({length:144},()=>[r()*6.28,r()*2+1,r()*2.6+.7,r()*.55])
 let arc=point(g,0,1.363,.144,0xff7522,1,2.72),fl=glow(g,0,1.267,.156,1.11,1.22,0xff8b34)
 const motes=dust(p,0,1.89,0,5,3,5,175,0x559ccc)
 point(p,1.66,2.011,2.11,0xbddfff,3.4,3.5)
 point(p,1,1.9,-.532,0x4fbaff,3.57,4)
 sun(p,3,3.6,-2.4,0x9de5ff,2.36,4);hemi(p,0x90bddd,0x584668,.84)
 return (ctx,id,t,u)=>{
 let k=bell(t,68.35,69.26,74.79,75.41),energy=k*(.59+.41*sin(t*72)**2)
 ctx.scene.fog=new T.FogExp2(0x14283e,.112)
 motes(t);head.position.y=1.94-.4*k;spindle.rotation.y=t*36
 a.act(t,{...idle(t),neck:[.254+.064*sin(t*2),-.096,.05],armR:[-1.38+.093*cos(3*t),0,.56],armL:[-.512,0,-.17]})
 fl.material.opacity=energy*1.41;arc.intensity=energy*1.46
 shards.forEach(([a,v,h,dt],i)=>{
 let j=(t+dt)%.469,sz=.009*energy
 spray.put(i,j*v*cos(a),1.255+j*h-6.42*j*j,j*v*sin(a),sz,sz,sz*(1.5+4*j),j*3-.91,-a+PI/2)
 });spray.send()
 lid.rotation.x=-1.679*(1-S(t,77.72,78.54))
 if(id==='shift')dolly(ctx,u,[2.77,1.166,4.36],[-1.116,1.714,3.127],[.32,1.28,0],[.14,1.316,0],35,[-.02,.043],.28)
 if(id==='mill')dolly(ctx,u,[-1.024,1.191,.978],[-.298,1.538,.768],[-.528,1.241,.024],[-.545,1.214,.02],27,[.127,-.12],.85)
 if(id==='case')dolly(ctx,u,[1.04,1.66,2.16],[1.68,1.53,2.48],[1.39,.991,1.5],[1.47,.934,1.43],30,[.056,0],.42)
 }
}
export function cellar(p){
 walls(p,false)
 const a=actor(p),g=group(p,2.71,0,.03)
 a.root.position.set(-1.88,0,0);a.root.rotation.y=PI/2
 const item=sidearm(a),socket=group(a.anchors.handR,0,3.27,4.98);socket.scale.setScalar(32/1.82)
 const burst=flash(socket,0,0,0),light=point(p,-1.02,1.4,.31,0xff842c,0,8)
 block(g,0,.5,0,.33,1,.61,wood())
 function wood(){return 0x412c23}
 block(g,0,.793,0,.751,.088,1.18,wood())
 block(g,0,1.28,0,.601,.89,.846,0xa1957e)
 for(let i of [-1,1]){
 block(g,-.015,1.28,.302*i,.608,.902,.068,0x423024)
 block(g,0,1.28,.455*i,.536,.701,.087,0x796553)
 }
 const pits=reports.map((v,i)=>block(g,-.305,1.34+.049*sin(i*2),.152-.112*i,.017,.043,.039,0x291e1d))
 let flakes=chunks(p,108,0xe0b885,true),r=rng(448),data=Array.from({length:108},()=>[r()*3-2.17,r()*3.77-1.7,r()*3-1.5,.011+r()*.031])
 const shade=group(p,1.1,3.4,-.62)
 block(shade,0,-.42,0,.022,.85,.024,carbon)
 for(let j=0;j<3;j++)block(shade,0,-.84-j*.066,0,.235+.15*j,.07,.235+.15*j,teal)
 block(shade,0,-1.018,0,.329,.077,.329,unlit(0xffce86))
 glow(shade,0,-1.079,0,1.6,1,0xffc275,.7)
 point(shade,0,-1.162,0,0xffb46c,6.9,5.4)
 point(p,-.91,1.85,1.3,0xffb278,.94,3)
 point(p,-2.81,1.89,-.738,0xeb5c21,2.12,3)
 let d=dust(p,.1,1.4,0,6.2,2.8,3.8,420,0xc5a480,.44)
 sun(p,1,4,-2,0x53b6cc,1.26,4.41)
 hemi(p,0x7fa3b7,0x544958,.43)
 return (ctx,id,t,u)=>{
 d(t);ctx.scene.fog=new T.FogExp2(0x13222b,.097)
 let [recoil,flash]=flashes(t,reports)
 let up=S(t,79.41,81.02)*(1-S(t,85.1,86.85))
 a.act(t,{...idle(t),neck:[.15-.098*up+.32*S(t,87,89),-.132,.041],armR:[-.41-1.18*up-recoil*.4,0,.13],armL:[-.384-up*.25,0,-.172]})
 burst.visible=flash>0;light.intensity=19*flash
 shade.rotation.z=.132*sin(3.51*t)
 ctx.fx.wash.value=flash*.2
 pits.forEach((o,i)=>o.visible=t>=reports[i])
 data.forEach(([x,y,z,w],i)=>{
 let j=t-reports[i%3]
 flakes.put(i,2.393+x*j,1.34+y*j-4.9*j*j,.112+z*j,j<0?0:w,w*.57,w,j*10,j*6,j*13)
 });flakes.send()
 g.rotation.z=-recoil*.024
 if(id==='basement')dolly(ctx,u,[-.176,.84,5.62],[-.77,1.31,4.3],[.37,1.26,0],[.18,1.294,0],32,[.014,-.023+recoil*.035],.19)
 if(id==='impact')dolly(ctx,u,[1.125,1.36,.848],[1.363,1.576,.54],[2.37,1.286,0],[2.35,1.308,.045],33,[.123,-.038+recoil*.044],.55)
 if(id==='ringing')dolly(ctx,u,[-.462,1.639,.932],[-.611,1.449,.47],[-1.8,1.475,.11],[-1.82,1.51,.007],30,[.034,0],.72)
 }
}
