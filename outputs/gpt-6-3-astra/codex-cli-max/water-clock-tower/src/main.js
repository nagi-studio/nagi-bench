import './style.css'
import {studio,clearGeometryCache,lightMode} from './studio.js'
import {tower} from './tower.js'
import {machine} from './machine.js'
import {Engine,h} from './physics.js'
import {cinematography,physicsTime,duration} from './camera.js'
import {sky} from './sky.js'
import {story} from './story.js'
import {Sound} from './audio.js'

const $=id=>document.getElementById(id)
const film=$('film'),audio=$('audio'),scrub=$('scrub')
sky()
const env=studio($('world')),moveSky=tower(env.world),moveMachine=machine(env.world)
clearGeometryCache()
const typeset=story($('captions'),env.camera)
let e=new Engine(),elapsed=0,playing=false,frame=0,anchor=0,dragging=false
let request=0,sync=null
const gl=env.renderer.getContext()
const clock=()=>performance.now()/1000
const sound=new Sound(audioState)
function audioState(){
  const available=sound.enabled
  audio.classList.toggle('muted',!available)
  audio.setAttribute('aria-label',available?'静音':'开启声音')
  audio.title=available?'静音（M）':'开启声音（M）'
  $('unlock').hidden=available||sound.muted||!sound.ctx
  if(available&&playing)sound.start(elapsed)
}
function resize(){
  const w=film.getBoundingClientRect().width,sz=Math.round(Math.min(lightMode?1088:2160,w*devicePixelRatio))
  env.renderer.setSize(sz,Math.round(sz*9/16),false)
}
function draw(t,live=false){
  elapsed=Math.min(duration,Math.max(0,t))
  const target=Math.round(physicsTime(elapsed)/h)
  // Seeking always integrates the physical state from a known earlier state.
  // No interpolation of poses, playback data, or timelines of body angles.
  if(frame>target){e=new Engine();frame=0}
  while(frame<target){e.step();frame++}
  if(live){
    sound.schedule(elapsed)
    // Preserve impact order, suppress duplicate clicks on severely late frames.
    let clicked=false
    for(const v of e.events){
      if(v.type==='tick'&&clicked)continue
      if(v.type==='tick')clicked=true
      sound.contact(v.type,v.power,elapsed)
    }
  }
  e.events.length=0
  moveSky(e);moveMachine(e)
  cinematography(env.camera,elapsed)
  env.render(elapsed>3.4&&elapsed<28.3,0)
  typeset(elapsed,e)
  $('time').textContent='00:'+String(elapsed===duration?Math.round(duration):Math.floor(elapsed)).padStart(2,'0')
  scrub.value=elapsed;$('filled').style.width=100*elapsed/duration+'%'
  if(sync)gl.deleteSync(sync)
  if(lightMode){
    sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
    gl.flush()
  }
}
function playerState(){
  const label=playing?'暂停':elapsed>=duration?'重播':'播放'
  $('play').title=label+'（空格）'
  $('play').setAttribute('aria-label',label)
  $('play').querySelector('path').setAttribute('d',playing?'M5 4h5v16H5zm9 0h5v16h-5z':'M6 3v18l15-9z')
}
function animate(){
  if(!playing)return
  // Never let slow software WebGL queue a long backlog of stale frames.
  if(!sync||gl.clientWaitSync(sync,0,0)!==gl.TIMEOUT_EXPIRED){
    draw(clock()-anchor,true)
    if(elapsed>=duration){pause();return}
  }
  request=requestAnimationFrame(animate)
}
function play(){
  if(playing)return
  if(elapsed>=duration)draw(0)
  playing=true;anchor=clock()-elapsed
  sound.start(elapsed);playerState()
  request=requestAnimationFrame(animate)
}
function pause(){
  playing=false;cancelAnimationFrame(request);sound.stop();playerState()
}
function toggle(){if(playing)pause();else play()}
function seek(t,run=playing){
  pause();draw(t);playerState()
  if(run&&elapsed<duration)play()
}
function fullscreen(){
  if(document.fullscreenElement)document.exitFullscreen()
  else document.documentElement.requestFullscreen?.().catch(()=>{})
}
$('play').onclick=toggle
$('captions').onclick=toggle
$('expand').onclick=fullscreen
$('restart').onclick=()=>seek(0,true)
$('unlock').onclick=()=>sound.unlock()
audio.onclick=()=>sound.toggle()
document.addEventListener('pointerdown',event=>{
  if(!audio.contains(event.target)&&!sound.muted)sound.unlock()
},true)
scrub.addEventListener('pointerdown',()=>{dragging=playing;pause()})
scrub.addEventListener('input',()=>seek(+scrub.value))
function drop(){if(dragging&&elapsed<duration)play();dragging=false}
scrub.addEventListener('change',drop);scrub.addEventListener('pointercancel',drop)
window.addEventListener('pointerup',drop)
document.addEventListener('keydown',ev=>{
  if(ev.altKey||ev.metaKey||ev.ctrlKey)return
  if(ev.code!=='KeyM')sound.unlock()
  switch(ev.code){
    case 'Space':toggle();break
    case 'KeyR':seek(0,true);break
    case 'KeyF':fullscreen();break
    case 'KeyM':sound.toggle();break
    case 'ArrowRight':seek(elapsed+2);break
    case 'ArrowLeft':seek(elapsed-2);break
    default:return
  }
  ev.preventDefault()
})
let resume=false
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){resume=playing;pause()}
  else if(resume){play();resume=false}
})
window.addEventListener('resize',()=>{resize();draw(elapsed)})
resize()
draw(0)
audioState()
// Finish the initial shader pass before starting the playback clock on
// machines that emulate WebGL on the CPU.
if(lightMode)gl.finish()
play()
