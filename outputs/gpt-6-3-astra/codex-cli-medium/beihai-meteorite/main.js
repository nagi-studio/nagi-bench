import * as T from 'three'
import {CinematicPlayer,ThreeStage,WebAudioCueBus,mountCinematicControls,validateVoiceCues} from '@agentbench/cinematic-player'
import {home,works} from './earthside'
import {orbit} from './orbit'
import {voiceCues} from './voices'
import {soundCues,score} from './score'
import {s,sin,v} from './atelier'

const duration=169,scene=new T.Scene(),camera=new T.PerspectiveCamera(40,2,.018,490)
const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})
const gl=renderer.getContext(),dbg=gl.getExtension("WEBGL_debug_renderer_info"),software=dbg&&/swiftshader|llvmpipe/i.test(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
renderer.shadowMap.enabled=!software;renderer.shadowMap.type=T.PCFSoftShadowMap
scene.background=new T.Color(0x020511)
const H=home(scene),W=works(scene),O=orbit(scene)
for(let world of [H,W,O])world.root.visible=false
// Each cut has independent endpoints for the dolly and the centre of attention.
const cuts=[
[0,O,38,[.6,.55,10],[0,0,0],[-.55,.1,8],[.1,0,0],-.07],
[8,H,37,[.05,1.94,3.54],[0,1.31,0],[.38,1.68,2.78]],
[12.8,H,28,[.72,1.53,.6],[-.93,1.49,-.1],[.61,1.54,.82]],
[15.8,H,31,[-.79,1.51,.59],[.93,1.42,-.1],[-.63,1.42,.77]],
[20,H,32,[-.65,1.28,.69],[0,1,.14],[-.28,1.17,.76],[.06,1,.14]],
[25,H,29,[.54,1.33,.84],[-.93,1.44,-.14],[.34,1.48,.66]],
[28.8,H,28,[-.17,1.26,.3],[-.51,.989,-.21],[-.14,1.15,.22]],
[31.6,H,28,[-.45,1.54,.63],[1,1.49,-.12],[-.45,1.6,.44]],
[35.3,H,33,[.23,1.88,.25],[0,.96,.14],[-.16,1.76,.29]],
[38.8,H,32,[-.58,1.35,.62],[1,1.45,-.13],[-.5,1.38,.53]],
[41.8,H,24,[.63,1.54,.48],[-1,1.54,-.13],[.42,1.54,.41]],
[46,W,36,[.51,1.55,1.8],[-.41,1.32,.43],[-.13,1.44,1.44],null,-.08],
[49.7,W,32,[-.11,1.49,.78],[.32,1.55,-.35],[.05,1.58,.75]],
[52.3,W,25,[-.2,1.24,1.07],[-.43,1.23,.45],[-.43,1.31,.94]],
[54,W,29,[-.72,1.66,.39],[.35,1.54,-.35],[-.5,1.57,.45]],
[59,O,41,[1,1,11],[.2,.2,0],[-1,-.6,6.9],[.81,0,0],.15],
[68,O,28,[-1.47,.22,1.94],[0,.49,0],[-.45,.58,1.67],[.09,.55,0],-.09],
[74,O,49,[.51,-.68,2.56],[.9,-.44,0],[1.52,-1.13,3.63],[1.1,-.55,0],-.37],
[79.5,O,15,[3,.2,6],[3,-.5,-140],[3,.43,6],[3,-1,-140]],
[82,O,40,[-3,1.9,10],[0,.76,-3],[.3,.46,7.7],[0,.34,-2],-.09],
[88,O,33,[-3.5,-.33,4.7],[-.6,-.18,0],[-1.5,.08,4.55],[0,-.24,0]],
[92,O,33,[.67,.18,2],[0,-.07,0],[.28,.06,1.65],[.15,-.045,0]],
[96,O,27,[2.8,.43,3.97],[.1,-.16,0],[.8,.2,4.19],[0,-.13,0]],
[100,O,23,[.4,.13,1.54],[0,.064,0],[-.27,.12,1.37],[0,.06,0]],
[105,O,31,[-2.76,.54,3],[0,-.18,0],[-1.58,.3,3.12],[0,-.18,0]],
[108.5,O,24,[-.44,.68,1.26],[0,.61,0],[-.35,.68,1.06]],
[113,O,37,[-.5,.14,2.53],[.21,.42,0],[-.94,.3,2.24],[.32,.45,0],.06],
[116.6,O,42,[-3,-.6,5.4],[.46,.02,0],[-3.7,-.56,6.8],null,.2],
[119,O,29,[0,.34,5.86],[0,-.1,0],[0,.23,4.15],[0,-.16,0]],
[123,O,24,[-.27,.67,1.14],[0,.66,0],[.16,.61,1.21]],
[126,O,26,[-2.23,.08,1.83],[-1.31,.064,0],[-1.01,.12,1.85],[-.74,.06,0]],
[129.4,O,27,[.21,.18,1.79],[0,.05,0],[.01,.15,1.61]],
[132.5,O,32,[.1,.24,4.1],[0,-.19,0],[.5,.19,5.47],[0,-.31,0],-.08],
[135.6,O,41,[1.73,.68,2.2],[.38,-.37,0],[2.48,1.01,2.56],[.32,-.32,-.26],.23],
[139.7,O,42,[-4,1.7,6],[0,.02,-2],[1.6,2.4,9.6],[.35,.1,-4],-.25],
[145,O,38,[-1.1,.45,2.22],[0,.27,0],[-1.4,1.24,4.11],[2,.14,-4],.13],
[151,O,37,[-3,2.1,11],[1,0,-6],[-3,1.5,12],[1,0,-6]],
[156,H,34,[.42,1.37,1.24],[0,.96,.14],[.12,1.47,1.17],[0,.94,.14]],
[162,H,26,[-.12,1.39,.27],[-.51,.98,-.21],[-.29,1.51,.052],[-.51,.99,-.21]]
]
const el=id=>document.getElementById(id)
const shots=cuts.map(([start,world,fov,a,b,c,d,roll=0],i)=>({
 id:'cut'+i,start,end:cuts[i+1]?.[0]??duration,
 enter(){world.root.visible=true},leave(){world.root.visible=false},
 update({time:t,progress:u}){
 world.update(t)
 camera.fov=fov;camera.updateProjectionMatrix()
 camera.position.copy(v(...a).lerp(v(...c),u))
 camera.lookAt(v(...b).lerp(v(...(d||b)),u))
 camera.rotateZ(roll*(.7+u*.6))
 if(t>=55&&t<57)camera.rotateX(.024*sin(92*t)*Math.max(...[55,55.76,56.57].map(x=>t<x?0:Math.exp(-12*(t-x)))))
 el('title').style.opacity=1-s(t,3,5)
 let loc=[[8,12.7,'四个月前\n北京  ·  旧城'],[46,49.8,'当夜  ·  模型车间'],[54,56,'地下室'],[59,65,'同步轨道\n黄河空间站外'],[145,150,'稍后  ·  返航途中']].find(([a,b])=>t>=a&&t<b)
 el('loc').textContent=loc?.[2]||''
 el('loc').style.opacity=loc?s(t,loc[0],loc[0]+.36)*(1-s(t,loc[1]-.45,loc[1])):0
 el('veil').style.opacity=Math.max(s(t,56.75,58)*(1-s(t,59,60.4)),s(t,165.4,168),s(t,7.48,8)*(1-s(t,8,8.5)),s(t,144,145)*(1-s(t,145,145.9)))
 }}))
validateVoiceCues(voiceCues,duration)
const player=new CinematicPlayer({duration,context:{},shots,cues:[...voiceCues,...soundCues]})
window.player=player
const stage=new ThreeStage({player,renderer,scene,camera,container:el('stage'),maxPixelRatio:software?Math.min(1,800/el("stage").clientWidth):1.5})
// Scrubbing across a cut must not fire all transient cues between the two times.
player.addEventListener('cue',e=>{
 if(e.detail.frame.reason==='seek' && e.detail.cue.kind==='sound')e.stopImmediatePropagation()
})
const audio=new WebAudioCueBus(player);score(audio)
const controls=mountCinematicControls({player,audio})
let timeout
function wake(){document.body.classList.remove('quiet');clearTimeout(timeout);if(player.isPlaying)timeout=setTimeout(()=>document.body.classList.add('quiet'),1600)}
player.addEventListener('statechange',wake);window.addEventListener('pointermove',wake);window.addEventListener('pointerdown',wake)
window.addEventListener('keydown',e=>{if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();controls.root.querySelector('button').click()}})
