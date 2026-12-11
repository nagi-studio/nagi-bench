import {rng} from './studio.js'
import {TAU,PI} from './physics.js'
export function sky(){
  const canvas=document.querySelector('#sky'),ctx=canvas.getContext('2d',{willReadFrequently:true,alpha:false})
  const rnd=rng(1092)
  const {cos,sin}=Math
  function halo(x,y,r,color){
    let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent')
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
  }
  let bg=ctx.createLinearGradient(0,0,0,1080)
  bg.addColorStop(0,'#040e1e');bg.addColorStop(.46,'#0a2230');bg.addColorStop(.82,'#175069');bg.addColorStop(1,'#0a202b')
  ctx.fillStyle=bg;ctx.fillRect(0,0,1920,1080)
  halo(1390,474,841,'#258f9a94')
  halo(1420,754,501,'#d3c69c58')
  halo(455,562,687,'#041221b8')
  for(let i=0;i<1300;i++){
    let x=rnd()*1920,y=rnd()*890,r=.34+rnd()**6*1.66
    ctx.globalAlpha=.15+.63*rnd()
    ctx.fillStyle=i%4?'#d6f8ff':'#ffd78a'
    ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()
    if(i%27===0)halo(x,y,12,'#8accee65')
  }
  ctx.globalAlpha=1
  function line(x,y,a,b){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()}
  function star(x,y,r){
    halo(x,y,r*3,'#ffc5556a')
    ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x+1,y-1,x+r*.74,y)
    ctx.quadraticCurveTo(x+1,y+1,x,y+r);ctx.quadraticCurveTo(x-1,y+1,x-.74*r,y)
    ctx.quadraticCurveTo(x-1,y-1,x,y-r);ctx.fillStyle='#ffdf98';ctx.fill()
  }
  // Hand-arranged paths of stars, including the seven stars of the Dipper.
  for(let set of [[[166,198],[254,184],[323,229],[416,246],[505,224],[519,154],[398,159],[416,246]],
    [[773,100],[808,162],[912,207],[850,236],[797,212]],
    [[73,688],[181,681],[211,757],[307,759],[374,703],[427,761]],
    [[1632,152],[1744,205],[1798,164],[1827,253],[1888,263]],
    [[718,756],[769,672],[838,685],[914,649],[911,751]]]){
    ctx.globalAlpha=.69;ctx.strokeStyle='#efc6827f'
    set.forEach(([x,y],i)=>{
      if(i>0)line(...set[i-1],x,y)
      if(!i || i===3)star(x,y,9)
      else {ctx.fillStyle='#ffe0a4';ctx.beginPath();ctx.arc(x,y,rnd()*2+1.25,0,TAU);ctx.fill()}
    })
  }
  ctx.globalAlpha=1
  // A faint brass planisphere behind the observatory.
  ctx.save()
  ctx.translate(1408,527)
  for(let [r,alpha] of [[460,.23],[511,.31],[529,.25],[534,.37],[621,.13],[750,.08]]){
    ctx.globalAlpha=alpha;ctx.strokeStyle='#d6be88';ctx.lineWidth=1.42
    ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.stroke()
  }
  ctx.globalAlpha=.38
  for(let i=0;i<240;i++){
    let a=i*TAU/240,r=i%10===0?489:i%2===0?507:515
    line(r*cos(a),r*sin(a),528*cos(a),528*sin(a))
    if(i%30===0)star(534*cos(a),534*sin(a),11)
  }
  ctx.globalAlpha=.23
  for(let i of [-.28,.45]){
    ctx.beginPath();ctx.ellipse(0,0,810,280,i,0,TAU);ctx.stroke()
  }
  ctx.restore()
  // Broken ink mountain ridges. Multiple octaves of line detail, drawn
  // locally once, keep the wide view quiet behind the moving machinery.
  for(let j=0;j<6;j++){
    let a=742+j*56,h=126-j*12
    let ridge=x=>a+h*(.49*sin(x*.005+2.7*j)+.24*cos(x*.017+j)+.14*cos(x*.041+17*j)+.049*sin(x*.089+4*j)+.043*cos(x*.153+1.3*j))
    ctx.beginPath();ctx.moveTo(0,1080)
    for(let x=-4;x<=1924;x+=2)ctx.lineTo(x,ridge(x)+rnd()*5)
    ctx.lineTo(1926,1080)
    let shade=ctx.createLinearGradient(0,a-h,0,a+80)
    shade.addColorStop(0,['#456d77','#275060','#194456','#113040','#0b212e','#061822'][j])
    shade.addColorStop(1,j<3?'#335967':'#071924')
    ctx.fillStyle=shade;ctx.globalAlpha=.48+j*.097;ctx.fill()
    ctx.strokeStyle='#edc57156';ctx.lineWidth=.82;ctx.stroke()
  }
  ctx.globalAlpha=1
  halo(356,474,471,'#02121f8f')
}
