import './style.css'
import * as T from 'three'
import {Clockwork} from './physics.js'
import {setup,group,studio} from './art.js'
import {makeTower} from './tower.js'
import {makeMachine} from './machine.js'
import {sky} from './sky.js'
import {compose} from './film.js'
import {music} from './sound.js'
const $=s=>document.getElementById(s)
sky()
const ctx=$('stage').getContext('webgl2',{antialias:true,alpha:true})
const debug=ctx.getExtension('WEBGL_debug_renderer_info')
const soft=debug&&/swiftshader|llvmpipe|software/i.test(ctx.getParameter(debug.UNMASKED_RENDERER_WEBGL))
const renderer=new T.WebGLRenderer({context:ctx,canvas:$('stage'),alpha:true,antialias:true})
renderer.shadowMap.enabled=!soft
renderer.shadowMap.type=T.PCFShadowMap
const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,16/9,.06,88)
const sun=setup(scene),tower=group(scene),works=group(scene)
const renderTower=makeTower(tower),renderMachine=makeMachine(works)
if(soft){scene.environment=null;studio(scene)}
let engine=new Clockwork(),t=0,running=true,mark=null,dragging=false,cont=true
const sound=music()
function size(){
  const width=Math.round(Math.min(soft?1100:2304,$('film').clientWidth*devicePixelRatio))
  renderer.setSize(width,Math.round(width*9/16),false)
}
size()
const icon=d=>'<svg viewBox="0 0 24 24">'+d+'</svg>'
function buttons(){
  $('play').innerHTML=icon(running?'<path d="M8 5v14m8-14v14" stroke-width="4"/>':'<path d="M6 4l13 8-13 8z" fill="currentColor"/>')
  $('sound').innerHTML=icon('<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/>'+(sound.on?'<path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>':'<path d="M16 10l5 5m-5 0l5-5"/>'))
  $('film').classList.toggle('paused',!running)
  $('sound').classList.toggle('unlock',sound.locked)
}
function paint(){
  if(t+5.3<engine.time-.003)engine=new Clockwork()
  engine.advance(t+5.3)
  compose(t,engine,camera,sun,tower,works)
  if(tower.visible)renderTower(engine)
  else renderMachine(engine)
  sound.update(t,running,engine.events)
  renderer.render(scene,camera)
  $('elapsed').textContent='00:'+String(Math.floor(t)).padStart(2,'0')
  $('seek').value=t;$('seek').style.setProperty('--p',t/32*100+'%')
}
function frame(now){
  if(running){
    if(mark!==null)t=Math.min(32,t+Math.max(0,now-mark)*.001)
    if(t>=32){running=false;buttons()}
    paint()
    mark=now
  }
  requestAnimationFrame(frame)
}
function play(go= !running){
  if(go&&t>=32)t=0
  mark=null;running=go;buttons();paint()
}
$('play').onclick=()=>play()
$('replay').onclick=()=>{t=0;play(true)}
$('sound').onclick=()=>{sound.toggle();buttons()}
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('film').requestFullscreen()
$('film').onclick=e=>{if(!e.target.closest('footer'))play()}
$('seek').onpointerdown=()=>{cont=running;dragging=true;play(false)}
$('seek').oninput=()=>{t=+$('seek').value;mark=null;paint()}
window.addEventListener('pointerup',()=>{if(dragging){dragging=false;play(cont&&t<32)}})
window.addEventListener('keydown',e=>{
  if(e.code==='Space'){e.preventDefault();play()}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();t=T.MathUtils.clamp(t+(e.key==='ArrowLeft'?-2:2),0,32);mark=null;sound.update(t,false,[]);paint()
  }
})
window.addEventListener('resize',()=>{size();paint()})
window.addEventListener('pointerdown',e=>{if(!e.target.closest('#sound'))sound.unlock()})
window.addEventListener('keydown',()=>sound.unlock())
sound.refresh(buttons)
buttons()
requestAnimationFrame(frame)
