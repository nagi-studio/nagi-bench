import * as T from 'three'
import {createFigure,createSkin,applyPose,idle,float,voxelSphere,voxelModel,voxelMaterial} from '@agentbench/voxel-kit'
import {CinematicPlayer,ThreeStage,WebAudioCueBus,mountCinematicControls,validateVoiceCues} from '@agentbench/cinematic-player'
import {voiceCues,soundCues,register,pulses} from './sound'
const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,16/9,.015,700),renderer=new T.WebGLRenderer({antialias:true})
scene.background=new T.Color(0x030611)
let seed=71
const rand=()=> (seed=seed*16807%2147483647)/2147483647,S=Math.sin,C=Math.cos,pi=Math.PI,cl=x=>Math.min(1,Math.max(x,0)),step=(t,a,b)=>{let x=cl((t-a)/(b-a));return x*x*(3-2*x)}
function put(g,m,x=0,y=0,z=0){g.add(m);m.position.set(x,y,z);return m}
const group=(g,...p)=>put(g,new T.Group(),...p),cube=new T.BoxGeometry(),mats={}
function box(g,c,x,y,z,w,h,d,l=false){
 let k=c+':'+l,m=mats[k]??=l?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c})
 let o=put(g,new T.Mesh(cube,m),x,y,z);o.scale.set(w,h,d);return o
}
function point(g,c,i,x,y,z){return put(g,new T.PointLight(c,i),x,y,z)}
function light(g,c,i,x,y,z){return put(g,new T.DirectionalLight(c,i),x,y,z)}
const cv=document.createElement('canvas');cv.width=cv.height=128
let ctx=cv.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
;[1,.55,.18,.045,0].forEach((a,i)=>grad.addColorStop([0,.08,.26,.6,1][i],'rgba(255,255,255,'+a+')'))
ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
const tex=new T.CanvasTexture(cv)
function glow(g,c,x,y,z,w,h=w,a=.7){
 let s=put(g,new T.Sprite(new T.SpriteMaterial({map:tex,color:c,transparent:true,opacity:a,blending:T.AdditiveBlending,depthWrite:false})),x,y,z);s.scale.set(w,h,1);return s
}
function prop(g,rows,th,v,x,y,z){
 return put(g,new T.Mesh(voxelModel({layers:Array(th).fill(rows),axis:'x',voxel:v,palette:{a:0x334758,b:0xa9b9b9,c:0xf39c39,d:0x171a23}}),voxelMaterial()),x,y,z)
}
function actor(g,n,suit=false){
 let old=n>0&&n<=4,hair=old?['','#89908a','#d3cfb9','#626062','#eeeeea'][n]:'#201923',skin=['#da976d','#e8a270','#cf8659','#e5ae7c','#b77855'][n%5]
 let body=createSkin(p=>{
 for(let b of ['head','armR','armL','legR','legL','torso'])p.fill(b,'all',b==='head'?hair:suit?'#233749':skin)
 let r=(...a)=>p.rect('head','front',...a)
 r(0,old?1:2,8,old?7:6,skin)
 for(let x of [1,5]){r(x,3,2,1,old?hair:'#321e22');r(x,4,2,1,'#fff0cd');r(x===1?2:5,4,1,1,'#211627')}
 r(3,5,1,1,'#b26949');r(3,6,2,1,'#763d32')
 if(old){r(1,5,1,1,'#b87254');r(6,5,1,1,'#b87254');if(n===1||n===3)r(2,5,4,1,hair)}
 if(n===0)r(0,2,2,1,hair)
 })
 let col=suit?(n?'#e1e7e4':'#8199ac'):old?'#8a5234':'#263d45',trim=suit?(n<5?'#f48b33':'#26799e'):'#d6ae65',dark='#243447'
 let clothes=createSkin(p=>{
 for(let b of ['torso','armL','armR','legL','legR']){
 let w=b==='torso'?8:4
 for(let f of ['front','back','left','right']){
 p.rect(b,f,0,0,f==='left'||f==='right'?4:w,b.startsWith('arm')?10:12,b.startsWith('leg')&&!suit?dark:col)
 p.rect(b,f,0,9,f==='left'||f==='right'?4:w,1,suit?dark:'#382d29')
 if(b.startsWith('arm'))p.rect(b,f,0,2,4,1,trim)
 if(b.startsWith('leg'))p.rect(b,f,0,10,4,2,'#191e28')
 }
 p.fill(b,'top',col)
 }
 p.rect('torso','front',3,0,1,9,dark);p.rect('torso','front',5,3,2,1,trim)
 if(suit){
 p.fill('head','all',col);p.rect('head','front',0,0,8,8,dark)
 // visor aperture
 p.erase('head','front',1,2,6,5)
 p.rect('head','front',2,0,4,1,trim)
 p.rect('torso','front',1,4,6,4,dark);p.rect('torso','front',2,5,4,1,'#74dcff');p.px('torso','front',2,6,trim)
 }else for(let i=2;i<9;i+=2)p.px('torso','front',3,i,trim)
 },{transparent:true})
 let f=createFigure({body:body.texture,clothes:clothes.texture});g.add(f.root)
 if(suit)prop(f.anchors.back,['aaa','abb','abb','acc','abb','abb','abb','aaa','dad'],7,1,0,0,-1.55)
 return f
}
const room=group(scene),shop=group(scene),sky=group(scene)
put(room,new T.HemisphereLight(0xffddbf,0x643342,.74));point(room,0xffb05d,5,0,2.25,.65);light(room,0x89cbff,1.6,-3,3,-3)
for(let i=-9;i<=9;i++)box(room,i%2?0x462622:0x391f20,i*.4,-.06,0,.394,.1,8)
box(room,0x21151b,0,1.75,-2.8,8,3.5,.2)
function rock(g,x,y,z,s){
 let r=put(g,new T.Mesh(voxelSphere(4,(x,y,z,d)=>d>.87&&rand()<.46?null:[0x45424a,0x65584a,0x947151,0x302d37,0x444656][Math.floor(rand()*5)],{voxel:s/8}),voxelMaterial({metalness:.23,roughness:.5})),x,y,z)
 r.rotation.y=rand()*4;return r
}
for(let j=-2;j<=2;j++){
 let b=group(room,j*1.44,0,-2.28)
 for(let x of [-.69,.69])box(b,0x53271b,x,1.6,0,.09,3.2,.75)
 for(let i=0;i<5;i++){
 let y=.22+i*.63
 box(b,0x713923,0,y,0,1.38,.09,.79)
 box(b,0xffd08c,0,y+.54,.19,1.18,.021,.04,true)
 glow(b,0xff992b,0,y+.5,.35,1.95,.48,.5)
 for(let x of [-.42,0,.42]){
 let s=.16+rand()*.21
 rock(b,x,y+.04+s*.43,0,s)
 box(b,0xeec994,x,y+.074,.28,.17,.06,.02)
 }
 }
}
for(let x of [-3,3]){
 box(room,0xffbb75,x,1.7,0,.1,3.4,6,true)
 for(let i=-12;i<=12;i++)box(room,0x402325,x*.98,1.7,i*.25,.07,3.4,.045)
 for(let i=0;i<9;i++)box(room,0x301e19,x*.98,i*.4,0,.08,.06,6)
}
for(let i=-8;i<=8;i++)box(room,i%2?0x713b23:0x67351e,i*.18,.84,0,.179,.12,1.14)
box(room,0x204345,0,.91,0,1.32,.02,.59)
for(let i=-1;i<=1;i++){box(room,0x142024,i*.36,.926,0,.27,.016,.26);rock(room,i*.36,1.025,0,.21)}
for(let x of [-.94,.94]){
 box(room,0x92ccc5,x,.992,.23,.17,.18,.17)
 box(room,0x7d350b,x,1.084,.23,.135,.006,.135)
 box(room,0x226d74,x,1.04,.23,.174,.021,.174)
}
let steam=Array.from({length:24},(_,i)=>glow(room,0xfff1ce,.94,1,.23,.09,.17))
// Thin motes in the window light
let dust=Array.from({length:95},()=>box(room,0xffd592,rand()*5-2.5,rand()*3,rand()*3-2,.005,.005,.005,true))
let host=actor(room,1),zh=actor(room,0)
host.root.position.set(-.76,0,-.8);host.root.rotation.y=.82
zh.root.position.set(.91,0,-.74);zh.root.rotation.y=-.95
const tool=group(shop)
put(shop,new T.HemisphereLight(0x9bcfff,0x451717,.88))
point(shop,0x65cdff,3,-1,2,-.4)
let flash=point(shop,0xff8024,1,0,1.35,.24)
for(let i=-5;i<=5;i++){
 box(shop,0x2b3946,i*.56,1,-1,.55,4,.18)
 box(shop,0x91ebff,i*.56,2,-.89,.38,.035,.04,true)
 box(shop,0x263944,i*.24,.82,0,.22,.16,1.7)
}
let stone=rock(tool,0,1.08,0,.38)
for(let i of [-1,1]){
 box(tool,0x536579,i*.53,1.14,0,.66,.52,.67)
 box(tool,0xe09632,i*.29,1.14,0,.08,.54,.68)
}
let sparks=Array.from({length:100},()=>box(tool,rand()<.5?0xffb13e:0xffefe3,0,0,0,.008,.044,.008,true))
let witness=actor(shop,0);witness.root.position.set(.2,0,-.5)
let flare=glow(shop,0xff9130,0,1.2,.25,2)
put(sky,new T.HemisphereLight(0xb2d7ff,0x495484,1.35))
light(sky,0xffac61,4,5,2,-3);light(sky,0xffd6ab,1.58,3,2,4);light(sky,0x75bfff,2,-4,1,-3)
let stars=[]
for(let i=0;i<5500;i++)stars.push(440*rand()-220,210*rand()-105,-160-rand()*60)
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(stars,3))
put(sky,new T.Points(geo,new T.PointsMaterial({color:0xbcdfff,size:.43,transparent:true,opacity:.77})))
let sideStars=new T.Points(geo,new T.PointsMaterial({color:0xa9c6fe,size:.39}))
for(let angle of [-pi/2,pi/2,pi]){let field=sideStars.clone();field.rotation.y=angle;sky.add(field)}
let earth=put(sky,new T.Mesh(voxelSphere(56,(x,y,z,d)=>{
 if(d<.98)return 0x0e3863
 let a=(x-56)/56,b=(y-56)/56,c=(z-56)/56
 let cloud=S(.5*y+2*S(.13*x)+S(.19*z))+S(.28*y+.13*x)+.6*S(x*.63+z*.26)+rand()*.8
 let land=S(a*9+S(b*13))+C(b*8+c*9)+S(c*12+b*5)+rand()*.54
 let col=new T.Color(cloud>1.65?0xe0edf9:land>1.2?0x519497:0x1466ae)
 let day=cl(a*.65+b*.68+.12)
 col.multiplyScalar(.035+day*.92).lerp(new T.Color(0x021539),.27)
 if(day>.54)col.lerp(new T.Color(cloud>1.65?0xffd6ad:0xff7841),cl((day-.54)*2))
 if(c<.2)col.lerp(new T.Color(0x6abfff),cl(.6-c*3))
 if(day<.14&&land>1.5&&rand()<.09)col.set(0xffb857)
 return col.getHex()
},{voxel:.53}),new T.MeshBasicMaterial({vertexColors:true})),18,-21,-86)
glow(sky,0x357aff,18,-21,-91,92,92,.9)
let sun=group(sky,32,6,-90)
box(sun,0xfff5d4,0,0,0,2,2,1,true)
glow(sun,0xff9f43,0,0,1,51,51,1);glow(sun,0xffb258,0,0,1,90,2,.85);glow(sun,0xffedc3,0,0,1,12)
let wheel=group(sky,-3,2,-22)
for(let i=0;i<48;i++){
 let a=i*pi/24,g=group(wheel);g.rotation.z=a
 box(g,0x45536b,0,8,0,1.07,1.1,1.9)
 box(g,i%4?0xadb9c4:0xd76b29,0,8.47,.45,.99,.45,1.32)
 box(g,0x192538,0,8,1,.99,.4,.23)
 for(let j=-1;j<=1;j++)box(g,i%5?0x8cdffa:0xffb64e,j*.29,8,1.12,.17,.11,.05,true)
 if(i%6===0){
 box(g,0x88949b,0,4,0,.37,8,.66)
 for(let x of [-.32,.32])box(g,0xcacbcc,x,4,0,.08,8,.32)
 for(let y=1;y<8;y++)box(g,0x8697a4,0,y,.27,.84,.15,.13)
 box(g,0xff6236,0,8.8,0,.18,.15,.18,true);glow(g,0xff3b12,0,8.9,0,1.6)
 }
}
for(let j=-3;j<=3;j++)box(wheel,j%2?0x788598:0xe4dbcc,0,0,j*.84,2.4-Math.abs(j)*.28,2.4-Math.abs(j)*.28,.82)
for(let x of [-.2,.2])box(sky,0x597a95,x-3,-21,-22,.08,46,.14)
const pilot=actor(sky,0,true)
let hand=pilot.anchors.handR,object=prop(hand,['.aaaaaaa','dbbbbbbb','ddddd...','.dd.....','.dd.....'],2,.66,0,2,1.4)
let spark=glow(hand,0xffa542,0,2.8,4.2,17),sparkLight=point(sky,0xff8b35,0,-.4,1.3,.75)
let crowd=group(sky),team=[]
for(let i=0;i<17;i++){
 let f=actor(crowd,i+2,true),row=i<3?0:i<9?1:2,k=i<3?i-1:i<9?i-5.5:i-12.5
 team.push({f,row,k})
}
let mist=Array.from({length:360},(_,i)=>box(crowd,i%9?0xe0faff:0x8bb9e5,0,0,0,.02,.02,.02,true))
let trail=Array.from({length:86},()=>box(sky,0x9cdaff,0,0,0,.04,.04,.04,true))
const card=document.querySelector('#card'),fade=document.querySelector('#fade')
function draw(t,p,s,from,to,at,look,roll){
 room.visible=s===room;shop.visible=s===shop;sky.visible=s===sky
 let mix=(a,b)=>a.map((v,i)=>v+(b[i]-v)*p)
 camera.position.set(...mix(from,to));camera.lookAt(...mix(at,look));camera.rotateZ(roll*S(pi*p))
 let title=t<6?'留影<small>三 块 陨 石</small>':t>=50&&t<55?'黄河站<small>三个月后　·　同步轨道</small>':''
 if(card.innerHTML!==title)card.innerHTML=title
 card.style.fontSize=t<6?'':'min(3vw,5vh)'
 card.style.opacity=t<6?1-step(t,4,5.9):step(t,50,51)-step(t,54,55)
 fade.style.opacity=Math.max(step(t,128,131),step(t,49.4,50)-step(t,50,50.6))
 if(s===room){
 host.root.visible=zh.root.visible=t<124
 let nod=step(t,26,28)-step(t,30,31)
 applyPose(host,{...idle(t),neck:[.08+.07*S(t*4)+nod*.4,.32+.17*S(t*1.2),.06*S(t*2)],armL:[-.5-.83*(.5+.5*S(t*1.6)),0,-.2],armR:[-.65+.2*S(t*2),0,.15]})
 applyPose(zh,{...idle(t),neck:[.08+.36*nod+.05*S(3*t),-.37+.17*S(t),0],armR:[-.3-.98*step(t,22,24)+.9*step(t,26,27),0,.15]})
 steam.forEach((m,i)=>{let q=(t*.53+i/24)%1;m.position.set(.94+.045*S(7*q+t),1.1+q*.5,.23+.02*S(i));m.material.opacity=.12*S(pi*q)})
 dust.forEach((m,i)=>m.position.y=(i*.42+t*.04)%3)
 }else if(s===shop){
 tool.visible=t<45;witness.root.visible=!tool.visible
 stone.rotation.x=t*13
 let pulse=t<45?.25+.12*S(65*t):Math.max(...[46,47.5].map(a=>t<a?0:Math.exp(-(t-a)*13)))
 flash.intensity=pulse*7;flare.material.opacity=pulse
 applyPose(witness,{neck:[.3-pulse*.22,-.22,0],armR:[-1,0,.16]})
 sparks.forEach((m,i)=>{let q=(t*2+i*.01)%1;m.position.set(.45*q*S(i*7),1.25+q*(1+.7*S(i))-q*q*1.6,.13+q*(.6+.4*C(i)));m.rotation.z=i+t*5})
 }else{
 let photo=t>=6&&t<11||t>=62&&t<77||t>=94&&t<114
 crowd.visible=photo;pilot.root.visible=!photo
 let away=step(t,106,115),rise=step(t,83,87)-step(t,91,94),depart=step(t,117,126)
 let hit=Math.max(...pulses.map(a=>t<a?0:Math.exp((a-t)*19)))
 pilot.root.position.set(-depart*3,.09*S(t)+depart*4,-depart*15)
 pilot.root.rotation.set(0,t<6?-.7:t>=114?2.83: -.31,-.18+.07*S(t*.7))
 let pose=float(t)
 applyPose(pilot,{...pose,hips:[-.12+rise*.12,0,.02],neck:[.05+.16*C(t*.8)-rise*.09,.24*S(t*.6),.03],armR:[-.38-rise*1.19-hit*.18,0,.16],armL:[-.55-.42*rise,0,-.3]})
 object.visible=t>=83&&t<94;spark.material.opacity=hit;sparkLight.intensity=hit*3
 wheel.rotation.set(.22,-.42,t*.026)
 earth.rotation.z=.032*S(.1*t);sun.position.y=7-5*step(t,50,103)
 let u=t<11?t+93.4:t
 team.forEach(({f,row,k},i)=>{
 let injured=i<5,impact=step(t,102+i*.15,103.6+i*.15),drift=injured?Math.max(0,t-102-i*.15):0
 let spacing=1+(1-step(u,61,66))*.55
 f.root.position.set(k*1.12*spacing+.05*S(u+i)+drift*.13*S(i*2-1)-away*3,row*1.32+.05*S(u*1.2+i)+drift*.13*C(i*3)+away*2,-row*1.6-drift*.32-away*16)
 f.root.rotation.set(.04*S(u+i)+drift*.13,k*-.06+(!injured?impact*2.8:0),.06*S(u*.8+i)+drift*.29*(i%2?1:-1))
 let wave=i===1?step(u,72,73)-step(u,75,76):0
 applyPose(f,{...float(u+i),hips:[-.08,0,0],neck:[.03+.08*S(u*2+i)+impact*.24,(i<3?.32:.14)*S(u+i)* (1-step(u,76,94)),.04*C(i+u)],armL:[-.42-.4*impact,0,-.2-wave*2.18-impact*.95],armR:[-.38-.1*S(i+u),0,.17+impact*1.14]})
 })
 mist.forEach((m,i)=>{
 let j=i%5,v=team[j].f.root.position,q=((u+i*.037)*1.23)%1
 let burst=t>=102+j*.15,sz=burst?.065*(1-away):.018
 m.visible=burst||u<98&&u>92||u<66
 m.scale.setScalar(sz*(1-q)*(burst?1:cl((98-u)/3)))
 m.position.set(v.x+q*(S(i)*.88+(j%2?1:-1)*2),v.y+(burst?1.27:.7)+q*(burst?1.5+C(i*7):-.9),v.z+q*S(i*3))
 })
 trail.forEach((m,i)=>{let q=(i*.1+t*1.5)%1;m.visible=t>117;m.position.copy(pilot.root.position);m.position.x+=q*(1+S(i));m.position.y+=.8-q*2;m.position.z+=.3+q*4;m.scale.setScalar(.07*(1-q))})
 }
}
// Combine rigid architecture in local space. Actors and moving parts remain separate.
function batch(root,exclude=[]){
 root.updateWorldMatrix(true,true)
 let inverse=root.matrixWorld.clone().invert(),list=[[],[]]
 root.traverse(o=>{if(o.geometry===cube&&!exclude.includes(o))list[+!!o.material.isMeshBasicMaterial].push(o)})
 list.forEach((items,index)=>{
 if(!items.length)return
 let mesh=new T.InstancedMesh(cube,index?new T.MeshBasicMaterial():new T.MeshLambertMaterial(),items.length)
 items.forEach((o,i)=>{
 mesh.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld))
 mesh.setColorAt(i,o.material.color)
 o.removeFromParent()
 })
 root.add(mesh)
 })
}
batch(room,dust)
batch(wheel)

const edits=[
[0,sky,[0,1,10],[.6,1.5,6],[-1.2,1,0],[-.7,1,0],.03],
[6,sky,[0,1.8,6],[0,1.55,4],[0,1.2,0]],
[11,room,[1,1.85,2.75],[-.2,1.58,2.5],[0,1.3,-.4]],
[15.3,room,[-.63,1.6,.52],[-.34,1.58,.48],[.86,1.49,-.74]],
[19,room,[.55,1.49,.55],[.78,1.5,.37],[-.72,1.44,-.76]],
[23,room,[.42,1.34,.79],[.63,1.26,.88],[.94,1.12,.23]],
[27,room,[-.47,1.62,.92],[.36,1.35,.94],[0,1,0]],
[30.2,room,[.63,1.53,.27],[.39,1.52,.17],[-.76,1.51,-.8]],
[34,room,[-.49,1.52,.36],[-.08,1.52,.09],[.87,1.53,-.74]],
[39,shop,[.8,1.56,1.39],[0,1.36,.84],[0,1.15,0],undefined,.16],
[42.6,shop,[-.44,1.59,.56],[.15,1.53,.66],[0,1.18,0]],
[45,shop,[-.62,1.45,.93],[-.17,1.57,.65],[.15,1.49,-.48]],
[50,sky,[1,2,12],[0,1.5,7],[0,1.8,0],undefined,-.1],
[55.3,sky,[-2,1.7,3.6],[-1,1.5,2.2],[.32,1.2,0],[.17,1.36,0]],
[62,sky,[3,3,11],[0,2.6,8],[0,1.9,-1],undefined,.05],
[65.3,sky,[-.42,1.6,2.12],[.45,1.49,1.75],[0,1.42,0]],
[68.6,sky,[.03,1.7,2.28],[-.55,1.58,1.95],[-1.09,1.44,0]],
[72.7,sky,[-.37,1.66,4],[.28,1.53,3.6],[0,1.32,0]],
[77,sky,[-1.1,1.5,1.36],[-.4,1.47,1.14],[-.13,1.48,0]],
[82,sky,[2.4,1,3.1],[1.4,1,2.6],[0,1.01,0],undefined,.13],
[87.5,sky,[-2.7,1.26,-.55],[-2.3,1.34,-.32],[-.22,1.23,.22]],
[90.2,sky,[0,1.7,10],[0,2.4,16],[0,1,0]],
[94,sky,[0,2,8],[0,1.7,5],[0,1.42,0]],
[97,sky,[.68,1.48,1.46],[.37,1.51,1.3],[1.13,1.49,0]],
[99.4,sky,[0,1.8,6],[0,1.55,4],[0,1.2,0]],
[102,sky,[0,1.55,4],[.6,2.2,6],[0,1.2,0],undefined,-.2],
[105,sky,[-2,2,7],[1,3,10],[0,1.7,-1],[-1,1.8,-6],.21],
[110,sky,[2,2,4],[1,2,1],[-2,3,-10],[-3,3,-19]],
[114,sky,[1.3,1.44,2.6],[.55,1.51,3.2],[0,1.3,0]],
[118,sky,[0,1.7,5],[0,1.7,8],[0,1,0],[-2,4,-10],-.08],
[124,room,[1.37,1.52,.84],[1.03,1.64,.63],[.94,1.09,.23]],
]
const duration=132,shots=edits.map(([start,s,a,b,c,d=c,r=0],i)=>({id:'cut'+i,start,end:edits[i+1]?.[0]??duration,update:({time,progress})=>draw(time,progress,s,a,b,c,d,r)}))
validateVoiceCues(voiceCues,duration)
const player=window.player=new CinematicPlayer({duration,shots,context:{scene,camera},cues:[...voiceCues,...soundCues]})
const stage=new ThreeStage({player,renderer,scene,camera:()=>camera,container:document.querySelector('main'),maxPixelRatio:1.5})
const audio=new WebAudioCueBus(player);register(audio)
mountCinematicControls({player,audio,container:document.querySelector('main')})
