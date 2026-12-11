import * as T from 'three'
import {build} from './model'
import {initial,step,dt} from './physics'
import {audio} from './sound'
const $=s=>document.querySelector(s),scene=new T.Scene(),cam=new T.PerspectiveCamera(33,16/9,.1,100)
const renderer=new T.WebGLRenderer({canvas:$('canvas'),alpha:true,antialias:true})
renderer.setSize(Math.min(1440,innerWidth),Math.min(1440,innerWidth)*9/16,false)
scene.add(new T.HemisphereLight(0xfff6e7,0xd59a83,1.48))
for(let [x,y,z,c,k] of [[5,8,6,0xffe1ac,2.32],[-6,5,-4,0x93e8ff,3],[-3,1,4,0x9addff,.65]]){
 let l=new T.DirectionalLight(c,k);l.position.set(x,y,z);scene.add(l)}
let rng=718
const random=()=> (rng=rng*16807%2147483647)/2147483647
let points=new T.BufferGeometry().setFromPoints(Array.from({length:1750},()=>new T.Vector3(random()*48-24,random()*30-10,-4-random()*10)))
scene.add(new T.Points(points,new T.PointsMaterial({size:.036,color:0xeac381,transparent:true,opacity:.58})))
const sync=build(scene)
const shots=[
// time, center x y, frame height, azimuth, elevation
[0,-3.65,4.32,12.4,-.37,.15,'细细的水流，怎样让木人按时敲钟？','北宋　·　苏颂等人创制','水运仪象台','一座用水计时的天文钟'],
[3.5,-.46,3.12,4.98,-.14,.14,'水箱匀速放水，轮边的水斗越来越重。',['水箱',.82,4.42,.34]],
[7.6,.44,2.83,3.23,.08,.12,'水重压下杠杆，另一端的配重升起，卡口松开。',['配重',1.48,2.55,.6],['卡口',.06,2.49,.56]],
[11.1,-.96,2.59,5.5,.17,.08,'重斗带着水轮转一格，配重落下，卡住下一斗。',['枢轮',-2.74,3.34,.23]],
[14.6,-.63,2.57,5.83,-.15,.17,'水流均匀，装到同样重就一样久。一格就是一拍。'],
[17.5,0,1.94,3.79,-.31,.26,'水轮转动轮轴，齿轮一对对咬合，把节拍传给报时轮。',['同轴齿轮',-1.64,2.55,1.12],['报时轮',1.62,1.55,1.14]],
[21,2.61,2.45,4.65,.12,.12,'轮上的红色凸钉顶开推杆，木人抬起钟槌。',['推杆',2.32,1.66,1.42]],
[24.3,3.14,3.66,2.8,-.04,.04,'第六拍，凸钉滑脱，钟槌落下报时。'],
[27.4,-3.07,4.35,13.25,.09,.12,'匀速注水，逐格计时，数够节拍就报时。','北宋　·　苏颂','水运仪象台','把水的重量变成时间'],
[31.5]]
let t=0,playing=true,s=initial(),prev=-1,labels=[]
function draw(){
 let j=shots.findLastIndex(a=>a[0]<=t&&a.length>1)
 let [start,x,y,h,a,b,line,...info]=shots[j],p=(t-start)/(shots[j+1][0]-start)
 let d=h*(1-p*.074)/.592;a+=.135*p
 let center=new T.Vector3(x,y,.52)
 cam.position.set(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)).multiplyScalar(d).add(center)
 cam.lookAt(center);cam.updateMatrixWorld()
 if(j!==prev){
 prev=j;$('#sub').textContent=line
 for(let [el] of labels)el.remove()
 labels=[];$('article').innerHTML=''
 if(typeof info[0]=='string')$('article').innerHTML='<small>'+info[0]+'</small><h1>'+info[1]+'</h1><p>'+info[2]+'</p>'
 else for(let [title,...v] of info){let el=document.createElement('aside');el.textContent=title;$('main').append(el);labels.push([el,new T.Vector3(...v)])}
 }
 for(let [el,v] of labels){let q=v.clone().project(cam);el.style.left=(50+50*q.x)+'%';el.style.top=(45.55-50*q.y)+'%'}
 const meter=$('#count')
 meter.hidden=t<14.74||t>=27.4
 if(!meter.hidden){
 let n=Math.max(0,s.index-8);if(n>6)n-=6
 meter.innerHTML='演示计拍　'+n+' / 6 '+ '<em class="on"></em>'.repeat(n)+'<em></em>'.repeat(6-n)
 }
 sync(s);renderer.render(scene,cam)
 $('i').style.width=t/31.5*100+'%';$('time').textContent='00:'+String(Math.floor(t)).padStart(2,'0')+' / 00:31'
 $('#play').textContent=playing?'Ⅱ':'▶'
}
function seek(n,silent=true){
 if(n<t)s=initial()
 t=Math.min(n,31.5)
 while(s.elapsed+dt<=t)step(s,e=>{if(!silent)audio.fx(e)})
 if(t>=31.5)playing=false
 draw()
}
let last=performance.now()
function loop(now){
 if(playing){let delta=(now-last)/1000;audio.music(t);seek(t+Math.max(0,delta),false)}
 last=now;requestAnimationFrame(loop)
}
function toggle(){if(t>=31.5)seek(0);playing=!playing;last=performance.now();draw()}
$('#play').onclick=toggle;$('canvas').onclick=toggle
$('#again').onclick=()=>{playing=true;seek(0)}
$('#bar').onclick=e=>seek(e.offsetX/e.currentTarget.clientWidth*31.5)
$('#sound').onclick=()=>audio.toggle()
window.onkeydown=e=>{if(e.code==='Space'){e.preventDefault();toggle()}}
window.inspectTime=n=>{playing=false;seek(n)}
draw();last=performance.now();requestAnimationFrame(loop)
