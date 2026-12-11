import {createFigure,createSkin,applyPose,lerpPose,idle,walk,float as drift} from '@agentbench/voxel-kit'
import {grid,sin,cos,sat,pi} from './art.js'
import {voiceCues} from './voice.js'
export {applyPose,lerpPose,idle,walk,drift}

const faceCache=new Map(), coatCache=new Map()
const H='head',F='front',A='all',B='back',L='left',R='right',U='top',D='bottom'
const walls=[F,B,R,L]
const faces=[
// complexion, shadow, hair, highlight, brow
  ['#d89b70','#a96044','#151923','#34323a','#372327'], // 章
  ['#ebb07b','#bd7250','#57463c','#cec7ad','#694532'], // 收藏家
  ['#edb484','#c27b56','#9a9993','#f5e9cf','#766158'], // 老总师
  ['#dba07b','#a45849','#2e2125','#756060','#512f2e'],
  ['#bb7955','#8d4934','#483635','#9d8d80','#342121'],
  ['#f0bc90','#b47761','#5a3a29','#a46a3a','#583127'],
  ['#a56544','#794437','#251822','#3b2b2b','#322328'],
  ['#e6a16c','#b96c45','#201e29','#42363d','#37232b']
]
function face(id,state){
  const code=id+'-'+state
  if(faceCache.has(code))return faceCache.get(code)
  const [skin,shade,hair,high,brow]=faces[id]
  const old=id===1||id===2||id===4
  const body=createSkin(p=>{
    for(const part of [H,'torso','armL','armR','legL','legR'])p.fill(part,A,skin)
    p.fill(H,[B,U],hair).fill(H,D,shade)
    for(const side of [L,R]){
      const x=side===R?5:1
      p.fill(H,side,hair).rect(H,side,side===R?5:0,2,3,6,skin)
       .rect(H,side,x,2,2,2,old?high:hair).rect(H,side,side===R?0:2,6,6,2,id===3?hair:shade)
       .rect(H,side,side===R?4:2,4,2,2,shade).px(H,side,x,4,skin).px(H,side,x,5,skin)
       .rect(H,side,0,0,8,1,high)
      if(old)p.rect(H,side,0,2,8,1,high).px(H,side,x,3,hair)
      if(id===1||id===4)p.rect(H,side,side===R?5:0,3,3,1,'#514239')
    }
    p.rect(H,F,0,0,8,1,hair).rect(H,F,0,1,8,1,id===1?skin:hair)
    if(old){
      p.rect(H,F,1,1,6,1,skin).rect(H,F,0,2,1,2,high).rect(H,F,7,2,1,2,high)
      if(id===2)p.rect(H,F,1,0,6,1,high).px(H,F,1,1,high).px(H,F,6,1,high)
      if(id===1)p.rect(H,F,2,0,4,1,skin)
    }else{
      p.rect(H,F,0,2,1,2,hair).rect(H,F,7,2,1,2,hair).rect(H,F,id%2?1:5,1,2,1,skin)
       .rect(H,F,id%2?4:1,0,3,1,high)
      if(id===3||id===5)p.rect(H,F,0,1,1,6,hair).rect(H,F,7,1,1,6,hair).px(H,F,1,1,hair).px(H,F,2,2,hair)
    }
    p.rect(H,F,0,7,8,1,shade).rect(H,F,2,7,4,1,skin)
    p.rect(H,F,1,3,2,1,brow).rect(H,F,5,3,2,1,brow)
    if(id===1||id===4){
      p.rect(H,F,0,3,8,1,'#534343').rect(H,F,0,4,3,2,'#755241').rect(H,F,5,4,3,2,'#755241')
    }
    for(const col of [1,5]){
      if(state==='shut')p.rect(H,F,col,4,2,1,brow)
      else p.rect(H,F,col,4,2,1,'#fff4d9').px(H,F,col===1?2:5,4,'#201b20')
    }
    p.px(H,F,4,5,shade)
    if(id===2)p.px(H,F,1,5,shade).px(H,F,6,5,shade)
    if(id===1)p.rect(H,F,2,5,4,1,hair).rect(H,F,2,7,4,1,high)
    if(id===4)p.rect(H,F,1,6,6,1,hair).rect(H,F,2,7,4,1,high)
    p.rect(H,F,3,6,2,1,state==='talk'?'#532524':id===3?'#a04940':shade)
    if(state==='smile')p.rect(H,F,2,6,4,1,'#fff1d2')
    if(state==='shock')p.rect(H,F,3,6,2,2,'#5c2e2d').rect(H,F,2,3,4,1,skin)
    p.grain(H,A,.05)
  })
  faceCache.set(code,body.texture)
  return body.texture
}
const schemes={
  officer:['#223044','#121e2d','#41516a','#deb363','#e4d8bc'],
  dealer:['#3c625c','#213d41','#668176','#c99754','#e2d6ab'],
  formal:['#43525c','#182533','#73808b','#ba5b3e','#ded7c1'],
  work:['#25404b','#102027','#416570','#dc7931','#c6d7d4'],
  eclipse:['#374b60','#131d2d','#8aa3ad','#ff9c39','#efcd91'],
  eva:['#d0d5cf','#465566','#f3f2e4','#d95132','#90e5ed'],
  lead:['#d7d2bf','#435064','#fff6e1','#e5a335','#a1e6f4'],
  photo:['#a3becb','#224061','#d6e4e9','#3588c7','#9ee7ff']
}
const spacewear=k=>['eclipse','eva','lead','photo'].includes(k)
function wardrobe(key,visor='clear'){
  const id=key+visor
  if(coatCache.has(id))return coatCache.get(id)
  const [base,dark,light,accent,trim]=schemes[key]
  const suit=spacewear(key),jade=key==='dealer'
  const cloth=createSkin(p=>{
    const torso='torso'
    p.fill(torso,A,base)
    for(const side of walls){
      p.rect(torso,side,0,9,[L,R].includes(side)?4:8,1,dark)
      for(const leg of ['legL','legR']){
        if(side===F)p.fill(leg,A,suit?base:dark)
        p.rect(leg,side,0,9,4,3,'#17212a')
        if(suit)p.rect(leg,side,0,1,4,1,dark).rect(leg,side,0,4,4,1,light).rect(leg,side,1,5,2,2,dark).rect(leg,side,0,9,4,1,light)
      }
      for(const arm of ['armL','armR']){
        if(side===F)p.fill(arm,A,base)
        p.rect(arm,side,0,0,4,1,light)
        if(suit){
          p.rect(arm,side,0,2,4,1,accent).rect(arm,side,0,6,4,1,dark).rect(arm,side,0,8,4,1,light)
           .rect(arm,side,0,9,4,3,dark).rect(arm,side,1,9,2,1,trim).fill(arm,D,dark)
        }else{
          p.rect(arm,side,0,8,4,2,light)
          if(key==='officer')p.rect(arm,side,0,8,4,1,accent).rect(arm,side,0,1,4,1,accent).fill(arm,U,accent)
          if(key==='work')p.rect(arm,side,0,9,4,3,dark).fill(arm,D,dark)
          else p.erase(arm,side,0,10,4,2).clear(arm,D)
        }
      }
    }
    p.rect('armL',L,1,3,3,2,'#c04029').px('armL',L,1,3,'#f9d087')
    if(suit){
      p.fill(H,A,base).fill(H,U,light).fill(H,D,dark)
      for(const side of [L,R,B]){
        p.rect(H,side,0,1,8,1,accent).rect(H,side,0,7,8,1,dark)
         .rect(H,side,2,2,4,4,dark).rect(H,side,3,3,2,2,light)
         .rect(H,side,0,6,8,1,light).rect(H,side,3,5,2,1,accent)
        if(side!==B)p.rect(H,side,side===L?0:7,2,1,4,'#1a2735')
      }
      p.fill(H,F,dark).rect(H,F,0,0,8,1,light).rect(H,F,1,7,6,1,base)
        .px(H,F,0,1,accent).px(H,F,7,1,accent).px(H,F,0,6,light).px(H,F,7,6,light)
        .px(H,F,2,0,base).px(H,F,5,0,base).rect(H,F,3,7,2,1,light)
      if(visor==='gold'){
        p.rect(H,F,1,1,6,6,'#171f2d').rect(H,F,1,4,6,2,'#ad5128').rect(H,F,1,3,6,1,'#e7943c')
         .rect(H,F,2,2,3,1,'#f7bf5d').px(H,F,2,3,'#ffffce').rect(H,F,4,5,3,1,'#3a5267')
         .px(H,F,6,4,'#69bbd8').rect(H,F,3,6,3,1,'#344158')
      }else{
        p.erase(H,F,1,1,6,6).px(H,F,1,1,'#a6d0dc').px(H,F,6,1,'#57758b')
        if(visor==='ice'){
          p.rect(H,F,1,1,2,3,'#e3f5ff').rect(H,F,2,2,2,2,'#ccdeeb')
            .px(H,F,4,1,'#ffffff').px(H,F,4,4,'#ffffff').px(H,F,5,5,'#cfdfdf')
            .rect(H,F,1,5,2,2,'#8f4140').px(H,F,3,6,'#ac4e42')
        }
      }
      p.rect(torso,F,0,0,8,2,dark).rect(torso,F,1,1,6,1,light)
        .rect(torso,F,0,3,8,1,accent).rect(torso,F,1,3,1,6,dark)
        .rect(torso,F,6,3,1,6,dark).rect(torso,F,2,4,4,4,light)
        .rect(torso,F,2,5,3,2,dark).rect(torso,F,2,5,2,1,trim).px(torso,F,5,6,accent)
        .rect(torso,F,3,9,2,1,light).rect(torso,F,1,11,6,1,dark)
    }else if(jade){
      p.rect(torso,F,0,0,8,1,light).rect(torso,F,4,0,1,12,dark)
      for(let i=1;i<12;i+=3)p.rect(torso,F,3,i,3,1,light).px(torso,F,4,i,accent)
    }else{
      p.rect(torso,F,3,0,2,5,dark).rect(torso,F,2,0,4,1,trim)
       .rect(torso,F,3,1,2,1,trim).rect(torso,F,1,1,1,2,light)
       .rect(torso,F,6,1,1,2,light).px(torso,F,2,3,light).px(torso,F,5,3,light)
       .rect(torso,F,5,5,3,1,accent).px(torso,F,7,5,trim).rect(torso,F,0,6,3,1,light)
       .px(torso,F,3,6,accent).px(torso,F,3,8,accent).rect(torso,F,3,9,2,1,accent)
    }
    for(const part of [H,torso,'legR','legL','armL','armR'])p.grain(part,A,.052)
  },{transparent:true})
  coatCache.set(id,cloth.texture)
  return cloth.texture
}
function pack(f,key){
  const [base,dark,light,accent]=schemes[key].map(x=>parseInt(x.slice(1),16))
  const pattern=['..gggggg..','.gttttttg.','gggggggggg','gsttttttsg','gstggggtsg','gstgbbgtsg','gssssssssg','gsggggggsg','gsgtggtgsg','gsgtggtgsg','gsggggggsg','.gggggggg.','..bb..bb..']
  grid(f.anchors.back,pattern,{g:base,t:light,s:dark,b:accent},.93,4,'z',0,.45,-1.87)
}
export function actor(p,key,id,x,y,z,yaw=0,height=1.8){
  const f=createFigure({body:face(id,'rest'),clothes:wardrobe(key),heightM:height})
  p.add(f.root);f.root.position.set(x,y,z);f.root.rotation.y=yaw
  if(spacewear(key))pack(f,key)
  f.state='rest';f.visor='clear'
  f.perform=(t,pose,speaker='',mood='rest',visor='clear')=>{
    applyPose(f,pose)
    const speaking=speaker&&voiceCues.some(c=>c.speaker===speaker&&c.kind!=='monologue'&&t>=c.start&&t<c.end)
    const blink=(t*1.11+id*1.67+x*.73+30)%4.72<.125
    const state=blink&&mood!=='shock'?'shut':speaking&&sin(t*21+sin(t*14))>-.19?'talk':mood
    if(f.state!==state){f.setBody(face(id,state));f.state=state}
    if(f.visor!==visor){f.setClothes(wardrobe(key,visor));f.visor=visor}
  }
  if(key==='photo'){
    grid(f.anchors.handR,['..gggggg..','dddddddddd','dgdddttddd','ddtttddddd','ddtttddddd','dddddddddd'],{g:0x6a8394,d:0x1f303e,t:0x4a7483},.59,6,'z',.4,1.2,2.3)
    grid(f.anchors.handR,['.ggg.','gdddg','gdbdg','gdddg','.ggg.'],{g:0x35485b,d:0x172539,b:0x6eb2cc},.51,6,'z',-.35,.95,5.52)
  }
  return f
}

// A flat, unmarked silhouette for backlit shots. All action is told in the cuts.
export function silhouette(figure){
  return grid(figure.anchors.handR,[
    'gggggggggggg','dddddddddddd','ddddddddd...', 'dddd........','ddd.........'
  ],{d:0x121b29,g:0x394255},.57,3,'x',0,1.38,2.61)
}
