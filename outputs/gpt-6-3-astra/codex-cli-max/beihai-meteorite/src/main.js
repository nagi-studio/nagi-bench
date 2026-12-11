import './screen.css'
import {CinematicPlayer,ThreeStage,WebAudioCueBus,validateVoiceCues,mountCinematicControls} from '@agentbench/cinematic-player'
import {voiceCues} from './voice.js'
import {s,hump} from './art.js'
import {scene,camera,lens,cutTo,cinematography} from './optics.js'
import {orbitalShots} from './orbit.js'
import {groundShots} from './ground.js'
import {soundCues,designSound} from './sound.js'
const duration=240
const byId=name=>document.getElementById(name)
const theater=byId('theater'),gate=byId('frame')
const list=[]
orbitalShots(list)
groundShots(list)
list.sort((a,b)=>a[0]-b[0])
const shots=list.map(([start,id,set,direct],i)=>({
  id,start,end:list[i+1]?.[0]??duration,
  enter(){cutTo(set)},
  update({time:t,localTime:l,progress:u}){
    Object.assign(lens,{time:t,fade:0,flash:0,print:0,bloom:.28})
    direct(t,u,l)
    byId('title').style.opacity=1-s(t,5.3,7.68)
    byId('locale').style.opacity=hump(t,105.24,106.35,110.27,111.61)
    byId('finish').style.opacity=s(t,234.14,235.65)
  },
  leave(){scene.remove(set)}
}))
const player=new CinematicPlayer({duration,context:{scene,camera},shots,cues:[...validateVoiceCues(voiceCues,duration),...soundCues]})
const renderer=cinematography(player)
const stage=new ThreeStage({player,renderer,scene,camera,container:gate,maxPixelRatio:1.5})
const audio=new WebAudioCueBus(player)
designSound(audio,player)
const controls=mountCinematicControls({player,audio,container:theater})
gate.appendChild(controls.subtitle)
const button=k=>controls.root.querySelector('[data-action="'+k+'"]')
const play=button('play'),seek=button('seek'),volume=button('volume')
const speaker=document.createElement('button')
speaker.id='speaker'
speaker.type='button'
speaker.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9H7L12 5V19L7 15H3Z" fill="currentColor"/><path class="waves" d="M16 9Q19 12 16 15M19 6Q25 12 19 18"/><path class="silent" d="M16 9L22 15M16 15L22 9"/></svg>'
volume.before(speaker)
let lastLevel=.8
function volumeIcon(){
  const muted=volume.valueAsNumber===0
  speaker.setAttribute('aria-label',muted?'取消静音':'静音')
  speaker.setAttribute('aria-pressed',String(muted))
  if(!muted)lastLevel=volume.valueAsNumber
}
speaker.addEventListener('click',()=>{
  volume.value=volume.valueAsNumber===0?lastLevel:0
  volume.dispatchEvent(new Event('input'))
})
volumeIcon()
volume.addEventListener('input',volumeIcon)
function progress(el){
  el.style.setProperty('--u',el.valueAsNumber/el.max*100+'%')
}
progress(volume);progress(seek)
volume.addEventListener('input',()=>progress(volume))
player.addTypedEventListener('frame',()=>progress(seek))
let timer
function reveal(){
  clearTimeout(timer)
  theater.classList.remove('watch')
  if(player.isPlaying)timer=setTimeout(()=>theater.classList.add('watch'),1650)
}
player.addTypedEventListener('statechange',reveal)
theater.addEventListener('pointermove',reveal)
gate.addEventListener('click',()=>play.click())
button('fullscreen').addEventListener('click',e=>{
  if(document.fullscreenElement){e.stopImmediatePropagation();document.exitFullscreen()}
},true)
window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return
  if(e.code==='Space'){e.preventDefault();play.click()}
  else if(e.code==='ArrowRight'||e.code==='ArrowLeft'){e.preventDefault();player.seek(Math.max(0,player.currentTime+(e.code==='ArrowRight'?5:-5)))}
  else if(e.code==='KeyM')speaker.click()
  else if(e.code==='KeyF')button('fullscreen').click()
  else return
  reveal()
})
window.film=player
