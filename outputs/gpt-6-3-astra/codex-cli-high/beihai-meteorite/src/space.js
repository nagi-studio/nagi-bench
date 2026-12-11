import {T,group,mesh,put,box,batch,hemi,sun,flat,light,label,glow,cos,sin,PI,tau,rng,V,S,clamp,shot,camera,lens,mix,max,min,abs} from './world'
import {actor,float,prop,silhouette} from './cast'
import {station,cosmos} from './orbit'
export const pulses=[144.32,144.69,145.1,146.15,146.54,146.93,147.55,147.94]
function hatch(root){
 const g=group(root,0,0,-4.5),b=batch(g),l=batch(g,true)
 const grey=0xa4b2c1,blue=0x233656,w=0xe6e0cf
 for(let i=-5;i<=5;i++)for(let j=-3;j<=3;j++){
  b((i+j)%2?grey:0x8797a6,i*3,j*3,-.4,2.97,2.97,.78)
  b(blue,i*3-1.23,j*3-1,-.01,.18,.61,.07)
  b(0x354760,i*3,j*3+1.35,.01,2.7,.055,.06)
 }
 for(let i=-4;i<=4;i++){
  b(blue,i*3,3.8,0,2.95,.74,.25);b(0xd29b4f,i*3,-3.3,0,2.95,.24,.26)
  for(let j=-2;j<=2;j++)l(j%3?0x9cdcfe:0xfbe0ac,i*3+j*.54,3.81,.14,.4,.32,.07)
 }
 for(let i=0;i<40;i++){
  let a=i*tau/40
  for(let [r,c,d,h] of [[2.55,i%5===0?0xcc6334:w,.9,.48],[2.19,blue,.66,.32],[1.99,grey,.58,.12]]){
   b(c,sin(a)*r,cos(a)*r,.07,d*.5,h,d,0,0,-a)
  }
  if(i%5==0)l(0xafe9ff,sin(a)*2.54,cos(a)*2.54,.53,.21,.18,.07,0,0,-a)
 }
 b(0x080d1a,0,0,.1,4.1,4.1,.09)
 b(0x192437,3.5,1.9,.2,1.22,.6,.3)
 b.end();l.end()
 label(g,'黄 河  /  07','#e4f3ff',-5.23,.22,.76,3.79,.72)
 label(g,'HUANG HE   •   EVA','#20375a',-5.23,-.48,.76,3.6,.46)
 const lamp=box(g,flat(0xff381c),3.5,1.92,.4,1,.31,.1),halo=glow(g,0xff381c,3.5,1.92,.51,3)
 const doors=[-1,1].map(x=>{
  let pane=group(g)
  box(pane,grey,x*1,0,.24,1.98,3.97,.16)
  for(let y of [-1,1]){
   box(pane,blue,x*.97,y*.9,.33,1.9,.08,.03)
   box(pane,w,x*.83,y*.45,.33,1.36,.77,.03)
  }
  box(pane,blue,x*.15,0,.35,.15,.94,.04);return pane
 })
 return t=>{
  let u=S(t,108.85,111.7);g.visible=t<115&&t>=107
  lamp.material.color.setHex(t<108.42?0xff3010:0x25ffc5);halo.material.color.copy(lamp.material.color)
  doors.forEach((o,i)=>{o.position.x=(i*2-1)*u*2.06})
 }
}
function plume(p,r,amount,sz,color){
 const pieces=[],geo=new T.BoxGeometry(1,1,1)
 const smoke=new T.InstancedMesh(geo,new T.MeshBasicMaterial({transparent:true,opacity:.37,blending:T.AdditiveBlending,depthWrite:false,color}),amount)
 p.add(smoke);smoke.frustumCulled=false
 let tmp=new T.Object3D()
 for(let i=0;i<amount;i++)pieces.push([r()-.5,r()-.5,r()-.5,r(),r()])
 return (age,origin,direction,strength,loop=false)=>{
  smoke.visible=strength>0&&age>0
  if(!smoke.visible)return
  smoke.material.opacity=.36*strength
  pieces.forEach(([x,y,z,a,b],i)=>{
   let u=loop?(age+b)%1:age*(.4+b)
   tmp.position.copy(origin).addScaledVector(direction,u).addScaledVector(tmp.scale.set(x,y,z),sz*(.28+u*2.6))
   tmp.rotation.set(a*7,b*22,u*4)
   tmp.scale.setScalar(sz*(.05+a*.24)*(1+u)*max(.01,1-u*.5))
   tmp.updateMatrix();smoke.setMatrixAt(i,tmp.matrix)
  })
  smoke.instanceMatrix.needsUpdate=true
 }
}
export function createSpace(parent){
 const root=group(parent),sky=cosmos(camera),r=rng(198)
 const key=sun(root,0xffce88,3.6,6,3.5,1.94),rim=sun(root,0x82caff,2.45,-2,1,-4)
 hemi(root,0xb3d1ff,0x7586bc,.72)
 const alarm=light(root,0xff3511,0,9,2,1,2)
 const wheel=station(root),airlock=hatch(root)
 wheel.children.forEach(o=>o.material=o.material.clone())
 const man=actor(root,0,2,'章北海')
 const hand=man.anchors.handR
 const dark=silhouette(man)
 const flare=glow(hand,0xff9a45,0,3,6,18,18,2),spark=glow(hand,0xffed92,0,3,6,38,3,2)
 let flicker=light(root,0xffad56,0,4)
 const camMan=actor(root,5,6,'摄影师')
 prop(camMan.anchors.handR,['ggg.....','wwwbbsss','nwnbbssn','ggg.....'],5,{w:0x68748b,n:0xf4a24b,g:0x151e2c,b:0x2f3845,s:0x0a1726},1,2.5,2,2)
 const people=group(root),crowd=[]
 for(let row=0;row<3;row++){
  let width=[5,7,9][row]
  for(let j=0;j<width;j++){
   let x=j-(width-1)/2,chief=!row&&abs(x)<2
   let id=chief?[4,2,3][x+1]:3+Math.floor(r()*4)
   let f=actor(people,id,chief?3:row===1?4:5,chief&&!x?'老总师':'',1.73+r()*.1)
   let hit=chief?158.03+(x+1)*.49:row===1&&abs(x)===2?159.21+x*.06:0
   crowd.push({x,row,f,chief,hit,phase:r()*6,vent:hit?plume(root,r,110,.91,0xbedefc):null,jet:plume(root,r,26,.32,0x97cfff)})
  }
 }
 const gas=plume(root,r,190,1.21,0xd2dbff)
 const escape=plume(root,r,105,.65,0xa6dfff)
 const flyby=group(root)
 const fleck=batch(flyby)
 for(let i=0;i<84;i++)fleck(i%5?0x607690:0xf3ab7b,(r()-.5)*32,(r()-.5)*16,-7-r()*13,.02+r()*.055,.045,.06,r()*3,r()*6)
 fleck.end()
 function formation(t){
  const open=S(t,109.92,114.9),evac=S(t,162.7,171.5)
  for(let {x,row,chief,f,phase,hit,vent,jet} of crowd){
   let time=t+phase,move=S(t,110.35+row*.52+abs(x)*.27,115.1+row*.86+abs(x)*.51)
   let shock=hit?S(t,hit,hit+1.5):S(t,159.2+phase*.18,162.9)
   let helper=row===1&&abs(x)<2||row===2&&abs(x)===2
   let reach=helper?S(t,160.3+phase*.12,163.8):0
   let retreat=(helper||hit)?S(t,164.1+.24*x,172):S(t,162.9+phase*.33,171.6+row*.71)
   let k=move*(1-.82*retreat),dx=x*(1.25-.16*S(t,112,117))+.046*sin(time)
   let pos=f.root.position.set(dx*k+(phase-3)*.14*shock,-.97+row*1.37*k+.08*cos(time*.8)-shock*(hit?.72:.14)+.92*retreat,-3.34+3.34*move-row*1.1*k-18*retreat+shock*cos(phase))
   if(helper){
    let partner=crowd.find(q=>q.hit&&q.x===x).f.root.position
    pos.lerp(partner.clone().add(V(.47,.83,-.35)),reach)
   }
   f.root.visible=move>.001
   f.root.rotation.set(.05*sin(time)+shock*(hit?-.69:0),-.037*x+.07*cos(time*.7)+(chief&&!x?.36*(S(t,121.4,123.8)-S(t,126,128)):0)+retreat*PI+.44*shock,.037*sin(time*.82)+shock*(hit?sin(phase)*1.19:.26))
   let pose=float(time)
   pose.hips=[-.08,.04*sin(time),.01];pose.neck=[.02*sin(time*1.23)-.11*sin(phase)-.09*shock,.13*sin(time*.57),.055*cos(time)]
   if(!x&&chief)pose.neck=[-.06+.12*(S(t,115.1,115.9)-S(t,116,117)),.14*sin(t*1.22),-.08]
   let wave=chief&&!x?(S(t,116.3,117.4)-S(t,118.8,120.2)):0
   pose.armR=[-.28-.12*cos(time)-1.66*shock,-.15,-.14-.22*shock]
   pose.armL=[-.33-.15*sin(time)-1.63*wave-1.4*shock,.13,.16+wave*.76+shock*.4]
   if(helper){
    pose.armR[0]=mix(pose.armR[0],-.62,reach)
    pose.armL[0]=mix(pose.armL[0],-.74,reach)
    pose.armL[2]=mix(pose.armL[2],-.49,reach)
    pose.neck[0]+=.59*reach
    f.root.rotation.x+=.42*reach
   }
   pose.lift*=.47
   f.act(t,pose,shock>.3&&!hit?3:chief&&t>155?4:0,hit&&t>hit+.19?'frost':t<114.16+phase*.18?'shut':'')
   const origin=pos.clone().add(V(.19,1.25,.25))
   if(vent)vent((t-hit)*.49,origin,V(.75+cos(phase),1.63,.58),1-S(t,hit+.48,hit+3.54))
   let go=move>.05&&move<.97||retreat>.01
   jet(time,pos.clone().add(V(0,.7,0)),V(.14,-1.5,1.2),go&&!hit?.76:0,true)
  }
  gas((t-159.13)*.46,V(.35,.8,-.66),V(-.6,2,0),1-S(t,160,163))
 }
 return (id,t,p)=>{
  if(id==='marble'){
   wheel.visible=man.root.visible=camMan.root.visible=people.visible=flyby.visible=false
   airlock(t);formation(0);escape(0,V(),V(),0)
   shot([0,0,6],[0,0,0],31)
   sky(t,-.39*S(p,0,1),0,.254-.064*p,1.07-p*.71)
   return
  }
  let intro=t<8,photo=t>=8&&t<14||t>=115&&t<120
  let a=photo&&t<14?t+107:t
  let squad=photo||t>=107&&t<171&&!(t>=135&&t<149)&&!(t>=152&&t<156)&&!(t>=120&&t<123.4)
  let hero=intro||t>=99&&t<107||t>=135&&t<149||t>=152&&t<156||t>=171
  wheel.visible=t<99&&!photo||squad&&a>=115
  man.root.visible=hero;camMan.root.visible=id==='photographer'
  flyby.visible=!photo;flyby.rotation.z=t*.021
  key.intensity=id==='departure'?1.35:3.6
  alarm.intensity=t>159&&t<171?7*(1+cos(t*11)):0
  wheel.children.forEach(o=>o.material.color.setScalar(squad?(photo||id==='smile'?.27:.54):1))
  people.visible=squad;airlock(a)
  formation(squad?a:0)
  wheel.position.set(4,1,-13);wheel.rotation.set(.2,-.66,-.48+t*.024,'YXZ')
  if(squad){
   wheel.position.set(-4.1,1,-16);wheel.scale.setScalar(1.53)
   wheel.rotation.set(-.12,.28,.11+a*.011)
  }else wheel.scale.setScalar(1)
  // The first six seconds of the portrait recur at their original focal length.
  let far=0
  if(photo){
    shot([-.34+p*.47,.69,1.88-p*.28],[.115,.53,0],30,.027-p*.04,.006,1.57-p*.28)
    sky(a,.66,-.57,.94,.22)
  }else if(id==='title'){
    wheel.position.set(6.17,1.72,-12)
    wheel.rotation.set(.28,-.75,.25+t*.033,'YXZ')
    shot([-.9+p*1.5,1.2+p*.4,12-p*1.43],[0,1,0],31,-.072+.07*p)
    sky(t,-.42,-1.01+p*.06,1.12,1.23)
  }else if(id==='huanghe'){
    wheel.position.set(-1,0,0)
    wheel.rotation.set(.22,.68,-.46+p*.35,'YXZ')
    shot([10-p*9,4.2-p*5.4,16+6*p],[.5,0,0],35,-.19+p*.16)
    sky(t,.46,-.82,1.01,.95)
  }else if(id==='waiting'){
    shot([-3.2+1.8*p,1.8-.62*p,-4.35-p*2.6],[-1.25,1.42,0],35,.2-.13*p)
    sky(t,.28,-.005,.41,1.1-p*.33)
  }else if(id==='hatch'){
    shot([3.5-3.9*S(p,0,.71),1.9-1.31*S(p,0,.72),-1.29+9*p],[3.09-3*S(p,0,.58),1.54-1.44*S(p,0,.65),-4],34+.8*p,.058-.09*p)
    sky(t)
  }else if(id==='photographer'){
    camMan.root.position.set(0,-1,0);camMan.root.rotation.z=-.15+p*.09
    let pose=float(t);pose.armR=[-1.76,.1,.12];pose.armL=[-1.57-.46*sin(t*5),0,.71]
    camMan.act(t,pose)
    shot([1.5-.5*p,.84,2.79],[.14,.26,.17],32,.01,.003)
    sky(t,-.73,-.85,1.21,.94)
  }else if(id==='three'){
    shot([1.72-2.8*p,.95-p*.75,3.31+.32*p],[.11-.26*p,.41,0],30,.04-.06*p,.004,3.56)
    sky(t,.46,-.74,1.13,.69)
  }else if(id==='portrait'){
    shot([-3.8+p*4,.47+p*.71,7.84+p*2],[0,1,0],34,.09-.1*p,.001)
    sky(t,.65,-.79,1.06,.86)
  }else if(id==='decree'){
    shot([1.52-1.43*p,1.62+.03*p,1.77-.41*p],[.11,1.52,.09],30-.8*p,-.039,.006,2.04-.91*p)
    sky(t,-.93,-.32,1.04,.4)
  }else if(id==='glint'){
    shot([-2.78+p*1.25,1.32,1.33-p*2],[0,1.19,.37],34,.16,.003)
    sky(t,-.68,-.96,1.1,.66)
  }else if(id==='silence'){
    shot([0,1.45,27+21*p],[6,1.5,0],28,-.08)
    sky(t)
  }else if(id==='hold'){
    shot([-.7+1.4*p,1.2,8.37-p*.6],[0,1,0],34)
    sky(t,.55,-.78,1.02,.54)
  }else if(id==='eyes'){
    shot([-.4+p*.42,1.61,1.18-p*.11],[0,1.558,.08],20,-.08,.003,.88)
    sky(t)
  }else if(id==='smile'){
    shot([-.3+p*.6,.6,1.51],[0,.54,.06],28,.027,.004,1.24)
    sky(t,.62,-.54,.65,.24)
    lens.flash=1.4*Math.exp(-abs(t-157.96)*24)
  }else if(id==='rupture'){
    shot([1.76-p*2.47,.39+.48*p,3.72],[.14,.49-.45*p,0],32+p*6,.03+S(p,.09,.94)*.27)
    sky(t,.32,-.91,1.17,.3)
  }else if(id==='rescue'){
    shot([-3.36+p*4,1.7+p*1.38,5+p*4],[0,.3,-1-2*p],37,.23-p*.4)
    sky(t,-.36,-1,1.13,.27)
  }else if(id==='evacuate'){
    shot([2-4*p,.15,11+p*5],[0,1,-4],31,-.12+.32*p)
    sky(t,-.48,-.61,.78,.09)
  }else if(id==='departure'){
    far=S(t,171.6,180)
    shot([-1-4*p,1.7+2*p,-2.23-9*far],[-.6,1.23,.5],34,.07-.19*p)
    sky(t,-.29,-.3,.56,1.1*(1-p))
  }
  let raised=S(t,141.2,143.92)-S(t,154.3,156.8)
  let kick=0
  for(let q of pulses)if(t>=q)kick=max(kick,Math.exp(-(t-q)*10))
  man.root.position.set(intro?-.91:far*7,intro?-.85:far*3,intro?3.1:far*17)
  man.root.rotation.set(intro?-.21:0,intro?2.49:t<107?-.42:far*.38,intro?.15:far*-.52)
  let pose=float(t)
  if(t>=135&&t<171){
    pose.hips=[-.05,0,.012*sin(t)];pose.neck=[.09+.09*(S(t,137,139)-S(t,140.2,142)),.14-.24*S(t,138,142),.015]
    pose.lift=.12*sin(t)
    pose.armR=[-.46-raised*1.07-.14*kick,.07,.11];pose.armL=[-.42-raised*.94,.04,-.3]
  }else{
    pose.neck=[.05+.12*cos(t),.34*sin(t*.7),.12*cos(t)]
    pose.armL=[-.49-.48*sin(t*.45),0,.4]
  }
  man.act(t,pose,0)
  dark.visible=raised>.02;flare.visible=spark.visible=kick>.01;flare.material.opacity=kick*4;spark.material.opacity=kick*2
  flare.getWorldPosition(flicker.position);flicker.intensity=kick*1.74
  escape(t,man.root.position.clone().add(V(0,.88,-.36)),V(-.74,-.55,-3.58),far>.005?.78:0,true)
 }
}
