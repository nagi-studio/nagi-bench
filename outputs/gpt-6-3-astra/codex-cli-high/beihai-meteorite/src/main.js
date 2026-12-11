import './style.css'
import {CinematicPlayer,WebAudioCueBus,mountCinematicControls,ThreeStage,validateVoiceCues} from '@agentbench/cinematic-player'
import {T,camera,cinema,group,S,shot} from './world'
import {voiceCues} from './voices'
import {createSpace} from './space'
import {createHome,createWorks} from './home'
import {soundCues,orchestrate} from './score'

const duration=196,scene=new T.Scene(),renderer=cinema()
scene.add(camera)
const roots=[group(scene),group(scene),group(scene)],plays=[createSpace(roots[0]),createHome(roots[1]),createWorks(roots[2])]
const word=document.querySelector('#word'),place=document.querySelector('#place'),fade=document.querySelector('#fade')
const edit=[
 [0,'title'],[8,'question'],[14,'tea',1],[17.5,'visit',1],[23.2,'survey',1],[27,'collection',1],[32.1,'world',1],[36.7,'earth',1],[41.3,'water',1],[45.4,'joke',1],[49.3,'request',1],[53,'three stones',1],[59.8,'bargain',1],[64.2,'respect',1],
 [71,'workshop',2],[75,'metal',2],[80,'cellar',2],[85,'reverb',2],
 [90,'huanghe'],[99,'waiting'],[107,'hatch'],[115,'question again'],[120,'photographer'],[123.4,'three'],[128,'portrait'],[135,'decree'],[143,'glint'],[146,'silence'],[149,'hold'],[152,'eyes'],[156,'smile'],[158.33,'rupture'],[161.6,'rescue'],[165.6,'evacuate'],[171,'departure'],[180,'radio',1],[183.7,'hear',1],[187,'return',1],[191.3,'marble']
]
const shots=edit.map(([start,id,set=0],i)=>({
 start,end:edit[i+1]?.[0]??duration,id,
 enter(){
  place.textContent=start<70?'北京　·　旧城':start<90?'太空军研究所':'三个月后　·　黄河空间站'
  roots.forEach((g,j)=>g.visible=set===j);camera.children.forEach(c=>c.visible=set===0)
  scene.background=new T.Color([0x020510,0x20191e,0x090e16][set])
  scene.fog=set?new T.FogExp2(set==1?0x3f2721:0x192b37,set==1?.114:.135):null
 },
 update({time:t,progress:p}){
  scene.userData.time=t
  plays[set](id,t,p)
  word.style.opacity=t<8?1-S(t,5.4,7.68):S(t,191.5,194.5)
  word.style.left=t<8?'22%':'69%';word.style.top=t<8?'40%':'48%'

  place.style.opacity=Math.max(...[[17.5,22.9],[71,74.8],[90.5,96]].map(([a,b])=>S(t,a,a+.5)-S(t,b-.6,b)))
  fade.style.opacity=Math.max(S(t,88.6,90)-S(t,90,91),S(t,193,196)*.19)
 },
 leave(){roots[set].visible=false}
}))
const player=new CinematicPlayer({duration,context:{camera,scene},shots,cues:[...validateVoiceCues(voiceCues,duration),...soundCues]})
// Do not instantiate transients crossed by a forward scrub. The bus
// rebuilds active ambience on the subsequent seek frame.
player.addEventListener('cue',event=>{
 if(event.detail.frame.reason==='seek' && event.detail.cue.kind==='sound')event.stopImmediatePropagation()
})
const bus=new WebAudioCueBus(player)
orchestrate(bus)
const main=document.querySelector('main')
const stage=new ThreeStage({player,renderer,scene,camera,container:document.querySelector('#screen')})
const controls=mountCinematicControls({player,audio:bus,container:main})
let hide
function wake(){
 clearTimeout(hide);main.classList.remove('quiet')
 if(player.isPlaying)hide=setTimeout(()=>main.classList.add('quiet'),2100)
}
player.addTypedEventListener('statechange',wake)
main.addEventListener('pointermove',wake)
const toggle=()=>controls.root.querySelector('[data-action="play"]').click()
document.querySelector('#screen').addEventListener('click',toggle)
window.addEventListener('keydown',e=>{
 if(e.key===' '){e.preventDefault();toggle()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();player.seek(Math.max(0,player.currentTime+(e.key==='ArrowLeft'?-5:5)));wake()}
})
window.addEventListener('resize',()=>{stage.resize();if(!player.isPlaying)player.refresh()})
document.addEventListener('fullscreenchange',()=>{
 stage.resize()
 if(!player.isPlaying)player.refresh()
})
window.film=player
