import * as T from 'three'
import {createSkin,createFigure,voxelModel,voxelMaterial,voxelSphere,blankBody} from '@agentbench/voxel-kit'
import {voiceCues} from './voices'
export const {sin,cos,PI}=Math
export const s=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
export const v=(...a)=>new T.Vector3(...a)
let seed=6789
export const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
export function put(parent,obj,x=0,y=0,z=0){parent.add(obj);obj.position.set(x,y,z);return obj}
export function group(...a){return put(a.shift(),new T.Group(),...a)}
const unit=new T.BoxGeometry(),materials=new Map()
export function mat(c,lit=true){
 if(c?.isMaterial)return c
 let k=c+'-'+lit
 if(!materials.has(k))materials.set(k,lit?new T.MeshStandardMaterial({color:c}):new T.MeshBasicMaterial({color:c}))
 return materials.get(k)
}
export function box(p,x,y,z,w,h,d,c,lit=true){
 let b=put(p,new T.Mesh(unit,mat(c,lit)),x,y,z);b.scale.set(w,h,d);b.receiveShadow=b.castShadow=lit;return b
}
export function batch(g){
 let sets=new Map()
 g.updateWorldMatrix(true,true)
 let inv=g.matrixWorld.clone().invert()
 g.traverse(o=>{if(o.geometry===unit&&!o.isInstancedMesh){
 let m=o.material;if(!sets.has(m))sets.set(m,[]);sets.get(m).push(o)}})
 for(let [m,list] of sets){
 let b=new T.InstancedMesh(unit,m,list.length);list.forEach((o,i)=>{b.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));o.removeFromParent()})
 b.castShadow=b.receiveShadow=list[0].castShadow;g.add(b)
 }
}
function haloTexture(){
 let c=document.createElement('canvas');c.width=c.height=256;let a=c.getContext('2d'),g=a.createRadialGradient(128,128,0,128,128,128)
 for(let [r,f] of [[0,1],[.06,.79],[.2,.34],[.52,.09],[1,0]])g.addColorStop(r,'rgba(255,255,255,'+f+')')
 a.fillStyle=g;a.fillRect(0,0,256,256);return new T.CanvasTexture(c)
}
const halo=haloTexture()
export function glow(p,x,y,z,w,c,h=w,alpha=.7){
 let o=put(p,new T.Sprite(new T.SpriteMaterial({map:halo,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:alpha})),x,y,z)
 o.scale.set(w,h,1);return o
}
export function key(p,c,i,x,y,z,shadow=false){
 let l=put(p,new T.DirectionalLight(c,i),x,y,z)
 if(shadow){l.castShadow=true;Object.assign(l.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:20});l.shadow.mapSize.set(1024,1024);l.shadow.normalBias=.007;l.shadow.bias=-.0003}
 return l
}
export function stone(p,x,y,z,r,N=6){
 let o=put(p,new T.Mesh(voxelSphere(N,(i,j,k,d)=>d>.79+rand()*.26?null:[0x372933,0x6b5952,0x554441,0x292937,0x897e77,0x383037][Math.floor(rand()*6)],{voxel:r/N}),voxelMaterial({metalness:.34,roughness:.45})),x,y,z)
 o.scale.y=.78;o.rotation.y=rand()*4;o.castShadow=N>2;return o
}
const ink='#1b1822',silver='#c8ccc7',rim='#35465b',white='#e5eced'
export function actor(parent,id,suit=false){
 const elder=id===1,hero=id===0,old=id<=4&&id>0
 const hair=hero?'#191925':old?['', '#928782','#ece2cb','#494655','#afa69e'][id]:['#302334','#4f2e27','#191921'][id%3]
 let skin=['#d79772','#efb277','#e5a377','#ce905e','#ecb692','#94563f','#f6c599'][id%7]
 function face(p,blink,talk){
 blankBody(skin)(p)
 const rect=(...a)=>p.rect('head','front',...a)
 p.fill('head',['back','top'],hair)
 for(let f of ['left','right']){
 p.fill('head',f,hair).rect('head',f,0,6,8,2,skin).rect('head',f,f==='left'?0:6,2,2,5,skin).rect('head',f,3,4,2,2,'#b97154')
 if(old)p.rect('head',f,0,3,8,1,silver)
 }
 rect(0,0,8,old?1:2,hair)
 rect(0,1,1,3,hair);rect(7,1,1,3,hair)
 if(!old)rect(id%2?5:1,2,2,1,hair)
 for(let x of [1,5]){
 rect(x,3,2,1,old?hair:'#432729')
 rect(x,4,2,1,blink?'#975743':'#fff1d5')
 if(!blink)rect(x+(x===1?1:0),4,1,1,ink)
 rect(x,5,2,1,old?'#c57d58':'#d18c69')
 }
 if(elder||id===4){rect(2,6,4,1,hair);rect(3,7,2,1,hair)}
 rect(3,5,1,1,'#b26e4b')
 rect(3,6,2,talk?2:1,talk?'#542833':'#844639')
 if(talk)rect(3,6,2,1,'#fce6cc')
 p.grain('head','all',.043,id)
 }
 const bodies=[0,1,2].map(i=>createSkin(p=>face(p,i===1,i===2)).texture)
 let stripe=hero?'#ff7835':old?'#b94631':['#327492','#e09b41','#447985'][id%3]
 function dress(p,closed){
 let coat=suit?white:elder?'#98552e':'#25364b',trim=suit?rim:elder?'#4c2e2a':'#121e33'
 for(let part of ['torso','armL','armR','legL','legR']){
 const arm=part.startsWith('arm'),leg=part.startsWith('leg'),w=part==='torso'?8:4
 p.fill(part,'all',leg&&!suit?trim:coat)
 for(let f of ['front','left','right','back']){
 const width=f==='front'||f==='back'?w:4
 p.rect(part,f,0,leg?9:8,width,1,trim)
 if(leg)p.rect(part,f,0,10,4,2,suit?rim:ink)
 if(arm&&!suit)p.erase(part,f,0,10,4,2)
 if(arm&&suit)p.rect(part,f,0,2,4,1,stripe).rect(part,f,0,10,4,2,'#788a9c')
 if(suit&&leg)p.rect(part,f,0,6,4,2,'#adc0cb')
 }
 if(arm&&!suit)p.clear(part,'bottom')
 p.grain(part,'all',.055)
 }
 const chest=(...a)=>p.rect('torso','front',...a)
 chest(3,0,1,12,trim);chest(2,0,4,1,trim)
 if(suit){
 chest(1,3,6,4,rim);chest(2,4,4,1,'#6ad7ed');chest(2,6,1,1,stripe);chest(6,0,1,12,'#8998a5')
 p.fill('head','all',white)
 for(let f of ['left','right'])p.rect('head',f,0,2,8,1,stripe).rect('head',f,2,3,4,4,rim).rect('head',f,3,4,2,2,silver)
 p.rect('head','front',0,1,8,7,rim).rect('head','front',1,2,6,5,'#11283d')
 if(closed)p.rect('head','front',1,2,6,1,'#df9153').rect('head','front',1,3,6,1,'#815248').rect('head','front',1,4,2,1,'#75b4c8')
 else p.erase('head','front',1,2,6,5)
 p.rect('head','front',3,7,2,1,'#98abba').rect('head','back',0,2,8,1,stripe)
 }else if(elder){for(let i of [2,5,8])chest(2,i,3,1,'#dfaa66')}
 else {chest(5,3,2,1,'#ecb74f');chest(3,0,2,2,white);chest(4,1,1,4,ink);chest(0,0,2,1,'#bc873d')}
 }
 let open=createSkin(p=>dress(p,false),{transparent:true}).texture
 let closed=suit?createSkin(p=>dress(p,true),{transparent:true}).texture:open
 let f=createFigure({body:bodies[0],clothes:open,heightM:hero?1.82:1.72+sin(id)*.06})
 put(parent,f.root)
 f.act=(t,opaque=false)=>{
 let talking=voiceCues.some(q=>q.start<t&&q.end>t&&q.speaker===(hero?'章北海':elder?'收藏者':id===2?'老总工':'')&&['dialogue','radio'].includes(q.kind))
 f.parts.head.material.map=bodies[(t+id*.8)%3.67<.12?1:talking&&sin(27*t)>.1?2:0]
 f.clothing.head.material.map=opaque?closed:open
 }
 if(suit){
 let rows=['.aaaaaa.','abbbbbba','baaqqaab','baaaaaab','baaaaaab','baaqqaab','baaqqaab','baaaaaab','bccccccb','.bb..bb.']
 put(f.anchors.back,new T.Mesh(voxelModel({axis:'z',layers:[rows,rows,rows],palette:{a:0xc7d1d9,b:0x465369,c:0xdf6536,q:0x7bbdd4}}),voxelMaterial()),0,0,-1.5)
 }
 return f
}
