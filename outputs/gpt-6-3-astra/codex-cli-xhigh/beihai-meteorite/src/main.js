import './style.css'
import {CinematicPlayer,ThreeStage,mountCinematicControls,WebAudioCueBus,validateVoiceCues} from '@agentbench/cinematic-player'
import {T,bell,S} from './lib'
import {lens} from './lens'
import {orbit} from './orbit'
import {home,alley} from './earth'
import {shop,cellar} from './work'
import {photo} from './photo'
import {voiceCues} from './voices'
import {soundCues,install} from './sound'

const renderer=lens(),scene=new T.Scene(),camera=new T.PerspectiveCamera(37,2,.025,5000)
const duration=214,container=document.querySelector('#cinema'),frame=document.querySelector('#screen')
const title=document.querySelector('#title'),location=document.querySelector('#place')
const context={scene,camera,fx:renderer.fx}
const edit=[
 [0,'opening',orbit],[8.4,'rain',alley],[14.5,'loupe',home],[20.5,'guest',home],[26.5,'collection',home],
 [32.5,'south',home],[38,'earth',home],[44.5,'wit',home],[49,'three',home],[54.5,'sold',home],[56.25,'surprise',home],[59.5,'respect',home],
 [65.5,'shift',shop],[70,'mill',shop],[75.5,'case',shop],[79,'basement',cellar],[82.4,'impact',cellar],[85.5,'ringing',cellar],
 [90,'river',orbit],[99,'adrift',orbit],[105,'father',orbit],[111,'airlock',photo],[118,'procession',photo],
 [125,'photographer',photo],[130.5,'mentors',photo],[136.5,'eyes',photo],[141.5,'choice',orbit],[148,'skeleton',orbit],
 [154,'oath',orbit],[158.5,'fire',orbit],[161.7,'firefly',orbit],[164.5,'crossing',orbit],[167,'innocent',orbit],
 [170.5,'count',photo],[174,'fracture',photo],[178,'shower',photo],[183.5,'reach',photo],
 [188.5,'after',orbit],[195,'launch',orbit],[201,'morning',home],[206.3,'vacancy',home],[211,'end',home]
]
const sets=new Map()
const shots=edit.map(([start,id,setup],i)=>{
 if(!sets.has(setup)){
 let group=new T.Group();group.visible=false;scene.add(group)
 sets.set(setup,{group,update:setup(group)})
 }
 const {group,update}=sets.get(setup)
 return {id,start,end:edit[i+1]?.[0]??duration,enter(){group.visible=true},leave(){group.visible=false},
 update({time:t,progress:u}){
 scene.background=new T.Color(0x020611);scene.fog=null
 context.fx.fade.value=1-bell(t,210,211,214,215)
 context.fx.time.value=t
 context.fx.wash.value=0
 update(context,id,t,u)
 const end=t>=211
 title.style.opacity=end?S(t,211,211.55):1-S(t,3.95,5.33)
 title.style.transform='translate(-50%,-50%) scale('+(end?.64:1+Math.min(.05,t*.009))+')'
 title.style.left=end?'50%':'23%'
 title.style.top=end?'48%':'45%'
 location.textContent=t<90?'三个月前　 北京':'三个月后　 黄河空间站'
 location.style.opacity=bell(t,8.6,9.32,12.81,13.71)+bell(t,90.63,91.5,93.6,94.54)
 }}
})
const player=new CinematicPlayer({context,duration,shots,cues:[...validateVoiceCues(voiceCues,duration),...soundCues]})
const stage=new ThreeStage({player,renderer,scene,camera,container:frame,maxPixelRatio:1.5})
const audio=new WebAudioCueBus(player)
install(audio,player)
const {root}=mountCinematicControls({player,audio,container})
let timer
function wake(){
 container.classList.remove('idle');clearTimeout(timer)
 if(player.isPlaying)timer=setTimeout(()=>container.classList.add('idle'),1900)
}
player.addEventListener('statechange',wake)
container.addEventListener('pointermove',wake)
container.addEventListener('pointerdown',wake)
frame.addEventListener('click',()=>root.querySelector('[data-action=play]').click())
document.addEventListener('keydown',e=>{
 if(e.key===' '){e.preventDefault();root.querySelector('[data-action=play]').click()}
 if(e.target.tagName!=='INPUT'&&['ArrowRight','ArrowLeft'].includes(e.key))player.seek(Math.max(0,player.currentTime+(e.key==='ArrowRight'?5:-5)))
 wake()
})

let lastSize=frame.clientWidth
new ResizeObserver(()=>{
 if(frame.clientWidth!==lastSize){lastSize=frame.clientWidth;stage.resize();player.refresh()}
}).observe(frame)
window.player=player
