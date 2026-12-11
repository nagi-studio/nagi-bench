import {createFigure,createSkin,voxelModel,voxelMaterial,applyPose,float,walk,idle,lerpPose} from '@agentbench/voxel-kit'
import {mesh,T} from './world'
import {voiceCues} from './voices'
export {applyPose,float,walk,idle,lerpPose}
const ink='#121824',snow='#eff7f5',steel='#7d96ab',navy='#21334b',copper='#e78e38',gold='#ffc965'
const cache=new Map()
function face(id,exp){
 const key=id+'/'+exp
 if(cache.has(key))return cache.get(key)
 const tan=['#e8ab80','#ecae80','#ffd2a2','#dd976e','#dfa27c','#b67456','#e7ac7f'][id%7]
 const hair=['#172334','#67544b','#ece2cd','#614539','#535364','#2f2327','#402a2d'][id%7]
 const old=id==1||id==2
 const t=createSkin(p=>{
  for(let part of ['torso','armR','armL','legR','legL','head'])p.fill(part,'all',tan)
  let f=(x,y,w,h,c)=>p.rect('head','front',x,y,w,h,c)
  p.fill('head','top',hair)
  p.fill('head','back',hair).rect('head','back',0,7,8,1,tan)
  for(let s of ['right','left']){
   let a=(x,y,w,h,c)=>p.rect('head',s,s=='right'?x:8-x-w,y,w,h,c)
   a(0,0,8,2,hair);a(0,2,6,2,hair);a(0,4,3,3,hair);a(5,4,1,1,old?'#ddd1bb':hair)
   a(3,5,2,1,'#b66e52');a(0,6,2,2,'#a56349')
   if(old)a(1,2,4,1,'#c0b2a0')
  }
  f(0,0,8,old?1:2,hair)
  f(0,1,1,2,hair);f(7,1,1,2,hair);f(6,1,1,1,hair)
  if(id==0)f(1,1,3,1,'#293444')
  for(let x of [1,5]){
   f(x,3,2,1,id==2?'#96755c':hair)
   f(x,4,2,1,exp==1?'#7d4134':snow)
   f(x+(x==1?1:0),4,1,1,exp==1?'#7d4134':ink)
   f(x,5,2,1,old?'#ce835d':'#db8d6c')
  }
  f(3,5,1,1,'#b96e4f');f(4,5,1,1,'#ffcc91')
  if(id==1){f(1,6,6,2,'#806353');f(2,6,4,1,'#bca48b');f(3,7,2,1,'#d4b899')}
  if(id==4)f(2,6,4,1,'#503b39')
  f(3,6,2,1,exp==2||exp==3?'#572924':'#9b4d39')
  if(exp==2)f(3,6,1,1,'#fee0be')
  if(exp==3)f(3,7,2,1,'#7a3326')
  if(exp==4||id==2&&exp==0){f(2,6,4,1,'#a64f3a');f(3,6,2,1,'#ffebd0')}
  p.grain('head','all',.058,id+52)
 }).texture
 cache.set(key,t);return t
}
function clothes(style,vis){
 let key=style+vis
 if(cache.has(key))return cache.get(key)
 const suit=style>=2, trim=[gold,'#bf8759',copper,'#b83531','#258b9e','#c5a25d','#215571'][style]
 let cloth=createSkin(p=>{
  let base=[navy,'#33605a', '#8198ac',snow,snow,snow,'#c1d1da'][style]
  let strip=suit?navy:ink
  let r=(x,y,w,h,c)=>p.rect('torso','front',x,y,w,h,c)
  for(let a of ['legR','legL','armR','armL']){
   const arm=a.startsWith('arm')
   p.fill(a,'all',arm||suit?base:ink)
   for(let s of ['front','left','right','back']){
    let b=(y,h,c)=>p.rect(a,s,0,y,4,h,c)
    b(arm?8:9,1,strip)
    if(suit){
     b(2,1,trim);b(3,1,steel);b(9,1,steel);b(11,1,navy)
     if(!arm){b(6,1,steel);p.rect(a,s,1,5,2,2,'#a4b5c0')}
     else {p.rect(a,s,1,4,2,2,navy);p.px(a,s,1,4,gold)}
    }else if(arm){
     b(9,1,style?'#d2bc94':trim);p.erase(a,s,0,10,4,2)
     if(!style){b(0,1,gold);b(1,1,'#99473f')}
    }else b(10,2,'#10151d')
   }
   if(arm&&!suit)p.clear(a,'bottom')
   p.grain(a,'all',.058)
  }
  p.fill('torso','all',base)
  r(0,0,8,1,strip);r(3,0,2,11,strip);r(0,10,8,1,strip);r(3,10,2,1,trim)
  if(suit){
   r(1,1,6,1,steel);r(2,3,4,5,navy);r(3,4,2,2,'#69e2f3');r(3,7,1,1,copper)
   r(0,3,1,5,steel);r(7,3,1,5,steel);r(5,2,3,1,trim);r(2,8,4,1,steel)
   p.fill('head','all',base)
   for(let side of ['right','left','back']){
    p.rect('head',side,0,1,8,1,trim).rect('head',side,0,6,8,1,steel)
    p.rect('head',side,2,3,3,3,navy).px('head',side,3,4,gold)
   }
   let h=(x,y,w,l,c)=>p.rect('head','front',x,y,w,l,c)
   h(0,1,8,7,navy);h(1,1,6,1,trim)
   if(vis==='shut'){h(1,2,6,5,'#163653');h(1,2,6,1,'#577591');h(1,5,4,1,copper);h(5,4,2,1,gold)}
   else {
    p.erase('head','front',1,2,6,5)
    h(1,2,3,1,'#d9fbff55');h(1,3,1,2,'#bcecff45');h(6,5,1,2,'#f69d5444')
    if(vis==='frost'){h(1,2,6,5,'#adc3d3');for(let j=0;j<5;j++){h(j+1,j+2,1,1,snow);h(5-j,2+j,1,1,steel)}h(4,5,3,2,'#8f3640')}
   }
   h(2,7,4,1,steel);h(0,2,1,4,base);h(7,2,1,4,base)
  }else{
   r(2,0,4,1,'#e1cfaf');r(3,1,2,1,'#ebe6d4')
   if(!style){r(5,3,3,1,'#a83535');r(6,3,1,1,gold);r(5,4,2,1,'#859fad')}
   for(let i=3;i<10;i+=2)r(style?2:3,i,style?4:1,1,trim)
  }
  p.grain('torso','all',.06);p.grain('head','all',.04)
 },{transparent:true}).texture
 cache.set(key,cloth);return cloth
}
const pack=['.gggggg.','nwwwwwwn','nwggggwn','nwgnngwn','nwgccgwn','nwggggwn','nwwwwwwn','nccccccn','nggggggn','ngwnnwgn','ngwnnwgn','.n....n.']
export function actor(parent,id,style,speaker='',heightM=1.8){
 let f=createFigure({heightM,body:face(id,0),clothes:clothes(style,'')})
 parent.add(f.root)
 if(style>=2){
  mesh(f.anchors.back,voxelModel({palette:{w:0xe3e8df,g:0x7d92a2,n:0x223041,c:0xee862a},layers:[pack,pack,pack,pack],axis:'z',voxel:.94}),voxelMaterial(),0,0,-1.87)
 }
 f.act=(t,pose,emotion=0,vis='')=>{
  const speaking=voiceCues.find(q=>q.speaker===speaker&&q.start<=t&&q.end>t&&q.kind!=='monologue')
  const exp=emotion==3?3:(t+id*.49)%4.27<.125?1:speaking&&Math.sin(t*23)>.0?2:emotion
  const body=face(id,exp),shirt=clothes(style,vis)
  if(f.parts.head.material.map!==body)f.setBody(body)
  if(f.clothing.head.material.map!==shirt)f.setClothes(shirt)
  applyPose(f,pose)
 }
 return f
}
export function prop(p,side,depth,palette,voxel,...pos){
 return mesh(p,voxelModel({layers:Array(depth).fill(side),palette,voxel}),voxelMaterial(),...pos)
}

export function silhouette(f){
 return prop(f.anchors.handR,['.aaaaaaa','bbbbbbbb','..bb....','..bb....'],2,{a:0x485362,b:0x121c2c},.78,0,2.2,1.95)
}
