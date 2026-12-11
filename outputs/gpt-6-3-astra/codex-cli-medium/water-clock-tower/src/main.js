import * as T from 'three'
import {Clockwork,h} from './physics.js'
import {create} from './art.js'
import {overlay,background} from './ui.js'
import {music} from './music.js'
const $=id=>document.getElementById(id),ui=$('ui'),sound=music()
const renderer=new T.WebGLRenderer({canvas:$('model'),antialias:true,alpha:true})
const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,16/9,.05,120)
const sync=create(scene)
scene.add(new T.HemisphereLight(0xfff4dc,0xcfa2aa,1.45))
function sun(color,strength,x,y,z){let l=new T.DirectionalLight(color,strength);l.position.set(x,y,z);scene.add(l)}
sun(0xffe3b2,2.35,5,9,6);sun(0x83eaff,3,-6,5,-4);sun(0xffb863,1,-5,0,3)
const duration=31.5
let t=0,run=true,drag=false,last=0,m,flash=-5,bang=-5
function simulate(){
 if(!m||m.t>t+.952){flash=bang=-5;m=new Clockwork(e=>{
 let ts=m.t-.95
 if(e==='tick')flash=ts
 if(e==='gong')bang=ts
 if(t-ts<.52&&run&&!drag)sound.hit(e)
 })}
 while(m.t<t+.95)m.step()
 sync(m,t<3.65||t>=27.48)
}
function view(){
 let a,x,y,z,size,side,up,cx=.66
 if(t<3.65||t>=27.48){
 a=t<4?t/3.65:(t-27.48)/4
 x=-.1;y=2.64;z=0;size=t<4?16.62-a*.85:15.79+a*.7;side=t<4?.37-a*.24:-.26+a*.32;up=.135;cx=.679
 }else if(t<7.34){
 a=(t-3.65)/3.69;x=2.89;y=.57;z=.24;size=3.94-.59*a;side=.27-.27*a;up=.34-.14*a
 }else if(t<11.33){
 a=(t-7.34)/3.99;x=2.88;y=-.06;z=.46;size=3.49-.47*a;side=-.16+.24*a;up=.09-a*.16
 }else if(t<15.68){
 a=(t-11.33)/4.35;x=.55;y=.04;z=.16;size=6.87+.36*a;side=.33-.25*a;up=.15;cx=.642
 }else if(t<20.5){
 a=(t-15.68)/4.82;x=-1.53;y=.08+a*.51;z=1.01;size=4.72+a*.75;side=-.32+.44*a;up=.18-.23*a
 }else{
 a=(t-20.5)/7;x=-2.56;y=1.99;z=1.71;size=4.49-a*1.03;side=-.32+a*.42;up=.049-a*.15
 }
 let dist=size/(2*Math.tan(16*Math.PI/180))
 cam.position.set(side,up,1).normalize().multiplyScalar(dist).add(new T.Vector3(x,y,z))
 cam.lookAt(x,y,z);cam.setViewOffset(1600,900,(.5-cx)*1600,22,1600,900);cam.updateMatrixWorld()
}
function project(x,y,z){let a=new T.Vector3(x,y,z).project(cam);return [(1+a.x)*800,(1-a.y)*450]}
function render(){
 simulate();view()
 renderer.render(scene,cam)
 overlay(ui,t,m,run,sound.enabled,project,t-flash,t-bang)
}
document.addEventListener('visibilitychange',()=>{last=0;sound.update(t,!document.hidden&&run)})
function resize(){
 let w=Math.min(1920,Math.max(960,Math.round(innerWidth*devicePixelRatio)))
 renderer.setSize(w,w*9/16,false)
 for(let c of [ui,$('sky')]){c.width=w;c.height=w*9/16;c.getContext('2d').scale(c.width/1600,c.height/900)}
 background($('sky'));render()
}
function loop(time){
 if(run&&!drag){
 if(last)t=Math.min(duration,t+Math.max(0,time-last)/1000)
 if(t>=duration)run=false
 sound.update(t,run);render()
 }
 last=time;requestAnimationFrame(loop)
}
function toggle(){
 if(t>=duration){t=0;run=true}else run=!run
 sound.unlock();sound.update(t,run);last=0;render()
}
function coords(e){return [e.offsetX/ui.clientWidth*1600,e.offsetY/ui.clientHeight*900]}
function seek(x){t=T.MathUtils.clamp((x-174)/1192,0,1)*duration;render()}
ui.onpointerdown=e=>{
 let [x,y]=coords(e)
 if(y>798&&x>1465){sound.toggle();sound.update(t,run);render()}
 else if(y>812&&x>149&&x<1399){drag=true;sound.update(t,false);sound.unlock();ui.setPointerCapture(e.pointerId);seek(x)}
 else toggle()
}
ui.onpointermove=e=>{if(drag)seek(coords(e)[0])}
ui.onpointerup=ui.onpointercancel=()=>{if(drag){drag=false;last=0;run=t<duration;render()}}
window.onkeydown=e=>{if(e.code==='Space')toggle();if(e.key==='ArrowRight'||e.key==='ArrowLeft'){t=T.MathUtils.clamp(t+(e.key==='ArrowRight'?2:-2),0,duration);render()}}
window.onresize=resize
resize();sound.unlock();requestAnimationFrame(loop)
