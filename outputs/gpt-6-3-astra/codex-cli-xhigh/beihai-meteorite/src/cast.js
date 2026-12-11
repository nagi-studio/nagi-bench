import {createSkin,createFigure,applyPose,walk,idle,float,lerpPose} from '@agentbench/voxel-kit'
import {T,mesh,voxelModel,voxelMaterial,pos,sin,cos,PI} from './lib'
import {voiceCues} from './voices'
export {applyPose,walk,idle,float,lerpPose}
const f='front', sides=['left','right'], legs=['legR','legL'],arms=['armR','armL']
const suitColors=['#cb5027','#d99d41','#3fafaf','#b94e36','#63758e','#286785']
const dark='#172439',skin=['#ce8759','#ebae73','#db915e','#eeb57c','#db915b','#a56542','#edb987']
function face(n,state){
 let old=n>0&&n<5,hair=['#141a23','#c6b699','#cedeec','#6b6362','#f0e3ce','#242132','#4b2a21'][n%7],s=skin[n%7],H='head',shader=old?'#b67550':'#9e553d'
 return createSkin(p=>{
 for(let a of [H,'torso',...arms,...legs])p.fill(a,'all',s)
 p.fill(H,['top','back',...sides],hair)
 for(let b of sides){
 let l=b==='left'
 p.rect(H,b,l?0:5,3,3,5,s).rect(H,b,l?2:5,3,1,2,old?'#cbc1ae':hair)
 p.rect(H,b,l?3:3,5,2,2,shader).rect(H,b,l?3:4,5,1,1,s)
 p.rect(H,b,l?3:0,7,5,1,shader)
 if(old)p.rect(H,b,1,1,6,1,'#eee1c2')
 }
 p.rect(H,f,0,0,8,old?1:2,hair).rect(H,f,0,1,1,2,hair).rect(H,f,7,1,1,2,hair)
 if(n===1||n===4)p.rect(H,f,2,0,4,1,s)
 if(n===3||n>4)p.rect(H,f,1,1,2,2,hair)
 if(n===0)p.rect(H,f,1,1,2,1,'#293241').px(H,f,6,2,hair)
 p.rect(H,f,0,7,8,1,shader).rect(H,f,1,7,6,1,s)
 for(let x of [1,5]){
 p.rect(H,f,x,3,2,1,old?'#736157':'#482824')
 p.rect(H,f,x,4,2,1,state===1?shader:'#ffe8c9').px(H,f,x===1?2:5,4,state===1?shader:'#171624')
 p.rect(H,f,x,5,1,1,old?'#b96a48':s)
 }
 if(n===1)p.rect(H,f,2,5,4,1,'#e5cfac').rect(H,f,2,6,4,2,'#ceb493')
 if(n===3)p.rect(H,f,2,5,4,1,'#756760')
 p.rect(H,f,3,6,2,1,state===2?'#5d2a24':'#924832')
 if(state===2)p.rect(H,f,3,7,2,1,'#b56750')
 if(state===3)p.rect(H,f,2,6,4,1,'#fff1d3').px(H,f,1,5,shader).px(H,f,6,5,shader)
 p.grain(H,'all',.045,n+12)
 }).texture
}
function uniform(n,mode,visor){
 return createSkin(p=>{
 let u=mode==='eva',host=n===1, stripe=suitColors[n%6],base=u?'#d6dedf':host?'#375652':n===0?'#203345':'#252e3b',edge=u?'#92a9b8':host?'#253a3b':'#132234',brass=host?'#c79256':'#f4ba65',H='head',b='torso'
 p.fill(b,'all',base)
 for(let part of [...legs,...arms]){
 let leg=legs.includes(part)
 p.fill(part,'all',leg&&!u?'#233042':base)
 for(let side of [...sides,f,'back']){
 if(leg||u)p.rect(part,side,0,9,4,3,dark).rect(part,side,0,9,4,1,edge)
 else p.erase(part,side,0,9,4,3).rect(part,side,0,8,4,1,edge)
 if(u)p.rect(part,side,0,leg?7:2,4,1,stripe).rect(part,side,0,5,4,1,edge)
 }
 p.rect(part,f,1,leg?4:1,2,leg?3:1,u?edge:leg?'#283343':brass)
 if(u){p.fill(part,'bottom',dark).rect(part,f,1,9,2,2,'#566675')
 p.rect(part,part.endsWith('L')?'left':'right',1,3,2,1,'#cd4429')}
 p.grain(part,'all',.07,n)
 }
 if(!u){
 p.rect(b,f,3,0,2,10,edge).rect(b,f,0,0,8,1,edge).rect(b,f,0,10,8,1,'#271a1a').rect(b,f,3,10,2,1,brass)
 for(let i=2;i<10;i+=2)p.rect(b,f,3,i,host?3:1,1,brass)
 if(!host)p.rect(b,f,5,3,2,1,'#e65833').px(b,f,6,3,brass).rect(b,f,1,4,2,1,edge)
 else p.rect(b,f,0,7,3,3,'#416860')
 }else{
 p.rect(b,f,0,0,8,2,dark).rect(b,f,1,1,6,2,edge).rect(b,f,0,9,8,2,dark)
 p.rect(b,f,1,3,6,5,'#f7edda').rect(b,f,2,4,4,3,'#274051').rect(b,f,2,4,3,1,'#71edef').px(b,f,5,6,'#ff5a22').rect(b,f,2,6,2,1,'#819199').rect(b,f,3,9,2,2,edge).px(b,f,3,9,stripe)
 p.fill(H,'all',base).rect(H,f,0,1,8,6,'#1c2937').rect(H,f,0,7,8,1,edge)
 for(let side of sides)p.rect(H,side,0,1,8,1,stripe).rect(H,side,2,3,4,4,edge).rect(H,side,3,4,2,2,dark).px(H,side,4,4,'#5dc7d9').rect(H,side,0,7,8,1,dark)
 p.rect(H,'back',0,1,8,1,stripe).rect(H,'back',2,4,4,2,edge).rect(H,'back',3,4,2,1,'#f9c061').rect(H,'top',2,2,4,3,'#b5c6cd')
 if(visor===1||visor===3){
 p.rect(H,f,1,2,6,4,'#704128').rect(H,f,1,2,6,1,'#372939').rect(H,f,1,4,6,1,'#f4a449').rect(H,f,2,5,5,1,'#3e3745').rect(H,f,1,5,2,1,'#88583b').px(H,f,1,3,'#ffeda8').px(H,f,2,3,'#fabd64')
 if(visor===3)p.erase(H,f,1,4,6,2)
 }else{
 p.erase(H,f,1,2,6,5)
 if(visor===2)for(let [x,y] of [[3,2],[4,3],[4,4],[3,4],[5,5],[6,5],[2,5],[3,6],[5,3],[6,2],[1,4]])p.px(H,f,x,y,'#d4f8ff')
 }
 p.px(H,f,0,2,'#9bcada').px(H,f,7,6,'#ffa552').grain(H,'all',.04)
 }
 p.grain(b,'all',.055)
 },{transparent:true}).texture
}
const skins=new Map()
function cache(k,build){if(!skins.has(k))skins.set(k,build());return skins.get(k)}
export function actor(p,n=0,mode='home',h=1.82,name=['章北海','收藏者','周总师','陈总师'][n]){
 const body=i=>cache('b'+n+i,()=>face(n,i)),outfit=i=>cache(mode+n+'-'+i,()=>uniform(n,mode,i))
 const a=createFigure({heightM:h,body:body(0),clothes:outfit(0)})
 // Hard alpha on the clothing keeps a clear face aperture through glass and vapor.
 a.clothing.head.material.transparent=false
 a.clothing.head.material.roughness=mode==='eva'?.56:.87
 p.add(a.root)
 let b=0,c=0
 a.act=(t,pose,visor=0,smile=false,frozen=false)=>{
 let talk=voiceCues.some(v=>v.speaker===name&&v.start<t&&t<v.end&&['radio','dialogue'].includes(v.kind))
 let state=frozen?1:(t*1.18+n*1.63)%4.65<.12?1:talk&&sin(25*t+sin(10*t)*2)>-.18?2:smile?3:0
 if(state!==b){b=state;a.setBody(body(b))}
 if(visor!==c){c=visor;a.setClothes(outfit(c))}
 applyPose(a,pose)
 }
 if(mode==='eva')prop(a,'back',['..wwww..','.weeeew.','wwwwwwww','wsddddsw','wwwwwwww','weeeewew','weddewew','weeeewew','wwwwwwww','dddwwddd','wowwwwww','wwwwwwww','dwwwwwwd','dd....dd'],5,.85,[0,0,-2.13],'z')
 return a
}
export function prop(a,anchor,grid,depth,voxel,xyz,axis='x',custom={}){
 const palette={w:0xe3e6db,e:0x8299a3,d:0x1c2a37,s:0x52c6d4,o:0xd9571c,g:0xd79850,k:0x090f16,t:0x445063,...custom}
 const m=mesh(a.anchors[anchor],voxelModel({palette,axis,layers:Array(depth).fill(grid),voxel}),voxelMaterial({roughness:.58,metalness:.18}),...xyz)
 m.castShadow=true;return m
}
export function sidearm(a){
 return prop(a,'handR',['..t...........','eeetttttttttte','ttddddddddddtt','dddddddddddddd','..kkk..k......','..dkkddk......','.tdd..........','.tdd..........','.ddd..........'],3,.47,[0,2.24,1.67])
}
