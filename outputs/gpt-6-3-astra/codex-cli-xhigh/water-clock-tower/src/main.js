import {titles,cuts,startClock} from './film'
import {Sound} from './audio'
import {world,V} from './art'
import {Mechanism} from './physics'
import {mill} from './mill'
import {chime} from './chime'
import {tower} from './pavilion'
const film=document.querySelector('main'),w=world(document.querySelector('#stage'))
const water=mill(w)
const ui=titles(w.camera)
chime(w)
tower(w)
let sim=new Mechanism(),dur=32, t=0
function resize(){
  const W=Math.min(w.soft?1072:1920,Math.round(film.clientWidth*devicePixelRatio))
  w.renderer.setSize(W,W*9/16,false)
  ui.resize()
}
resize()
function camera(t){
  const {camera:c}=w
  function move(a,b,start,end){
    let u=Math.min(1,Math.max(0,(t-start)/(end-start)))
    u=u*(.45+.55*u*(3-2*u))
    const [x,y,z,h,az,el,offset=0,fov=32]=a.map((v,i)=>v+(b[i]-v)*u)
    const r=h/(2*Math.tan(fov*Math.PI/360))
    const target=V(x,y,z)
    c.fov=fov
    c.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(r).add(target)
    c.lookAt(target)
    c.setViewOffset(1600,900,-offset*1600,0,1600,900)
    c.updateMatrixWorld()
  }
  if(t<3.6||t>=29) move([0,3.14,0,17.95,.37,.119,.186,29],[0,3.12,0,16.95,.169,.088,.183,27],t<4?0:29,t<4?3.6:32)
  else if(t<7.45) move([3.011,.827,.129,3.88,.093,.115],[2.747,.574,.172,3.245,-.199,.204],3.6,7.45)
  else if(t<11.97) move([2.747,-.045,.351,2.261,-.19,.27],[2.748,-.054,.322,2.59,.148,.137],7.45,11.97)
  else if(t<15.96)move([1.08,-.219,0,5.254,-.227,.116],[.71,-.12,0,6.44,-.082,.051],11.97,15.96)
  else if(t<20.47)move([.399,.519,.852,3.866,-.332,.261],[-.083,3.166,.964,3.546,.274,.118],15.96,20.47)
  else if(t<24.68)move([.298,4.257,1.319,2.134,.215,.128],[-.015,4.419,1.352,2.887,-.063,.087],20.47,24.68)
  else move([-.031,4.417,1.375,3.994,-.194,.068],[-.192,4.467,1.377,3.629,.107,.079],24.68,29)
}
const sound=new Sound()
const el=id=>document.getElementById(id)
for(const time of cuts.slice(1,-1)){
  const tick=document.createElement('i')
  tick.style.left=time/dur*100+'%'
  el('track').appendChild(tick)
}
const svg=d=>'<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+d+'"/></svg>'
const icons={
  play:svg('M5 3v18l15-9z'),pause:svg('M5 4h5v16H5zm9 0h5v16h-5z'),
  replay:svg('M2 4v7h7L6 8a7 7 0 1 1-1 6H2.5A9.5 9.5 0 1 0 4.2 6.3z'),
  on:svg('M2 9h5l5-5v16l-5-5H2zm12-2a5.5 5.5 0 0 1 0 10v-2a3.8 3.8 0 0 0 0-6zm2-4a9.7 9.7 0 0 1 0 18v-2.2a7.7 7.7 0 0 0 0-13.6z'),
  off:svg('M2 9h5l5-5v16l-5-5H2zm12-1 1.3-1.3L18 9.5l2.7-2.8L22 8l-2.7 2.8 2.7 2.8-1.3 1.3L18 12.1l-2.7 2.8-1.3-1.3 2.7-2.8z')
}
el('hint').innerHTML=icons.on+'点击开启声音'
let playing=true,speed=1,start=0,baseTime=0,hideTimer,dragging=false,wasPlaying=false,raf=0
function showControls(){
  clearTimeout(hideTimer)
  el('controls').classList.add('visible')
  if(playing)hideTimer=setTimeout(()=>el('controls').classList.remove('visible'),1820)
}
function buttons(){
  const done=t===dur
  el('play').innerHTML=done?icons.replay:playing?icons.pause:icons.play
  el('play').title=done?'重播':playing?'暂停':'播放'
  el('play').setAttribute('aria-label',el('play').title)
  el('sound').innerHTML=sound.audible?icons.on:icons.off
  el('sound').title=sound.audible?'静音':'开启声音'
  el('sound').setAttribute('aria-label',el('sound').title)
  el('hint').hidden=!!(sound.audible || !sound.enabled || !playing)
  el('speed').textContent=speed+'×'
}
function progress(){
  el('fill').style.width=(t/dur)*100+'%'
  if(!dragging)el('seek').value=String(t)
  const str='00:'+String(Math.floor(t)).padStart(2,'0')+' / 00:32'
  if(el('clock').textContent!==str)el('clock').textContent=str
}
function frame(time,soundFX=false) {
  t=Math.max(0,Math.min(dur,time))
  if(sim.time>startClock+t+.0001)sim=new Mechanism()
  sim.runUntil(startClock+t)
  if(soundFX)for(const ev of sim.events)if(sim.time-ev.t<.85)sound.contact(ev,ev.t-startClock)
  sim.events.length=0
  water(sim)
  camera(t)
  w.draw(sim)
  ui.draw(t,sim)
  progress()
}
// Avoid letting slow software GL build an unbounded queue of stale views.
const gl=w.renderer.getContext()
let fence=null
function mark() {
  if(!w.soft)return
  if(fence)gl.deleteSync(fence)
  fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
  gl.flush()
}
function render(){
  if(!playing)return
  if(t===0 && performance.now()-start<360){raf=requestAnimationFrame(render);return}
  if(!fence || gl.clientWaitSync(fence,0,0)!==gl.TIMEOUT_EXPIRED){
    frame(baseTime+(performance.now()-start)*.001*speed,true)
    mark()
    if(t>=dur){
      playing=false
      sound.hush()
      buttons();showControls()
      return
    }
  }
  raf=requestAnimationFrame(render)
}
function resume(){
  if(t>=dur)frame(0)
  playing=true
  sound.start(t,speed)
  start=performance.now();baseTime=t
  buttons()
  cancelAnimationFrame(raf);raf=requestAnimationFrame(render)
}
function pause(){
  playing=false
  cancelAnimationFrame(raf)
  sound.hush();buttons();showControls()
}
function seekTo(sec){
  const run=playing
  pause();frame(sec)
  if(run&&t<dur)resume()
  buttons();showControls()
}
function toggle(){
  if(sound.enabled)sound.unlock()
  if(playing)pause();else resume()
  showControls()
}
function toggleSound(){
  sound.enabled=!sound.audible
  if(sound.enabled){sound.unlock();if(playing)sound.start(t,speed)}
  else sound.hush()
  buttons()
}
function fullscreen(){
  if(document.fullscreenElement)document.exitFullscreen()
  else document.documentElement.requestFullscreen?.()?.catch(()=>{})
}
el('full').onclick=fullscreen
el('play').onclick=toggle
el('sound').onclick=toggleSound
el('hint').onclick=toggleSound
el('speed').onclick=()=>{
  speed=speed===1?.5:1
  if(playing)resume()
  buttons();showControls()
}
film.addEventListener('pointermove',showControls)
film.addEventListener('pointerleave',()=>{if(playing)el('controls').classList.remove('visible')})
film.addEventListener('click',e=>{
  if(e.target===film){
    if(!sound.audible&&sound.enabled&&playing){toggleSound();return}
    toggle()
  }
  if(e.target.closest('button'))e.target.closest('button').blur()
})
el('seek').onpointerdown=()=>{
  dragging=true;wasPlaying=playing;pause()
}
el('seek').oninput=e=>{
  if(dragging)frame(+e.target.value)
  else seekTo(+e.target.value)
}
function finishSeek(){
  if(!dragging)return
  dragging=false
  if(wasPlaying&&t<dur)resume()
  el('seek').blur()
  buttons();showControls()
}
window.addEventListener('pointerup',finishSeek)
window.addEventListener('pointercancel',finishSeek)
window.addEventListener('keydown',e=>{
  if(e.target instanceof HTMLInputElement)return
  if(e.code==='Space'){e.preventDefault();toggle()}
  else if(e.key==='ArrowRight'||e.key==='ArrowLeft')seekTo(t+(e.key==='ArrowLeft'?-2:2))
  else if(e.code==='KeyM')toggleSound()
  else if(e.code==='KeyF')fullscreen()
  else if(e.code==='KeyR')seekTo(0)
})
window.addEventListener('resize',()=>{resize();frame(t)})
if(sound.ctx)sound.ctx.onstatechange=()=>{
  if(sound.audible && playing && !sound.live)sound.start(t,speed)
  buttons()
}
window.seekFrame=time=>{playing=false;cancelAnimationFrame(raf);sound.hush();frame(time);buttons()}
frame(0)
if(w.soft)gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))
resume()
