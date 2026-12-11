import {vec} from './art.js'
import {gearRatio,orbit,offset,axle,pins,R,N,pitch} from './physics.js'
const $=s=>document.getElementById(s)
const clamp=x=>Math.max(0,Math.min(x,1))
const ease=x=>x*x*(3-2*x)
function pointer(camera,xyz,tx,ty,txt,col='#ffce79'){
  const v=vec(...xyz).project(camera),x=(1+v.x)*800,y=(1-v.y)*450
  const side=x>tx?1:-1,width=txt.length*31+16,end=tx+side*width*.5
  return `<g class="pointer"><path d="M${tx-side*width*.5} ${ty}H${end} L${x} ${y}" stroke="${col}" stroke-width="1.8" fill="none"/><circle cx="${x}" cy="${y}" r="7" fill="#051222" stroke="${col}" stroke-width="2.3"/><circle cx="${x}" cy="${y}" r="2.5" fill="${col}"/><text x="${tx}" y="${ty-14}" text-anchor="middle" style="fill:${col}">${txt}</text></g>`
}
const shots=[
  [0,'','',''],
  [3.6,'壹','稳住水流','多余的水溢出，<b>水位不变</b>，水就匀速流进斗里'],
  [7.02,'贰','称出时间','水斗够重时，<b>压下杠杆</b>，挡销就能通过'],
  [10.3,'叁','一停一走','水斗下沉带动枢轮，杠杆再<b>卡住下一个挡销</b>'],
  [13.23,'叁','一停一走','每斗装到同样重，所以<b>每走一格，用时相同</b>'],
  [15.84,'肆','齿轮计时','枢轮带动同轴小齿轮，<b>小轮拨动大轮</b>'],
  [18.55,'肆','齿轮计时','大轮齿多，转得慢，这里<b>每六格报时一次</b>'],
  [21.18,'伍','木人报时','<b>拨销</b>抬起杠杆一端，另一端的木槌向后摆'],
  [24.17,'伍','木人报时','拨销滑过杆头，木槌<b>弹回敲钟</b>'],
  [26.42,'伍','木人报时','拨销间距相等，钟声就<b>按时响起</b>'],
  [28.5,'','','']
]
export function compose(t,w,camera,sun,tower,works){
  const n=shots.findLastIndex(s=>t>=s[0]), [from,num,title,caption]=shots[n]
  const isTower=!num
  tower.visible=isTower;works.visible=!isTower
  $('film').classList.toggle('inside',!isTower)
  $('titles').style.opacity=isTower?(n===0?1:clamp((t-from)*2.5)):0
  $('hook').textContent=n===0?'水，怎样让木人按时敲钟？':'水定节拍，齿轮计时，木人报时'
  for(const key of ['chapter','note','caption'])$(key).style.display=isTower?'none':'block'
  $('num').textContent=num;$('topic').textContent=title
  if($('caption').innerHTML!==caption)$('caption').innerHTML=caption

  let labels=''
  if(n>=3&&n<=9){
    const baseline=w.events.filter(([type,sec])=>type==='lock' && sec<=5.3+shots[3][0]).length
    const count=Math.min(6,w.step-baseline)
    const marks=Array.from({length:6},(_,i)=>'<i class="'+(i<count?'lit':'')+'"></i>').join('')
    $('note').innerHTML='<div>加速示意 · 枢轮 '+count+' / 6 格</div><div class="meter">'+marks+'</div>'
  }else $('note').textContent='原理示意 · 时间加速'
  // Project the direction of motion onto the plane of the actual wheel.
  function arrow(x,y,z,r,start,span,col){
    const pts=[]
    for(let j=0;j<=26;j++){
      let a=start+j*span/26
      const v=vec(x+r*Math.cos(a),y+r*Math.sin(a),z).project(camera)
      pts.push([(v.x+1)*800,(1-v.y)*450])
    }
    let [u,v]=pts[26], [s,t]=pts[25], a=Math.atan2(v-t,u-s)
    labels+='<g class="pointer" fill="none" stroke="'+col+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><polyline points="'+pts.join(' ')+'"/><path d="M'+[u-17*Math.cos(a-.53),v-17*Math.sin(a-.53)]+' L'+[u,v]+' '+[u-17*Math.cos(a+.53),v-17*Math.sin(a+.53)]+'"/></g>'
  }
  function shot(x,y,z,height,az,el,off=0){
    const r=height*.5/Math.tan(Math.PI*camera.fov/360)
    camera.position.set(x+r*Math.sin(az)*Math.cos(el),y+r*Math.sin(el),z+r*Math.cos(az)*Math.cos(el))
    camera.lookAt(x,y,z)
    camera.updateProjectionMatrix();camera.projectionMatrix.elements[8]=-off
    camera.updateMatrixWorld()
  }
  function pin(p,x,y,text,water=false){labels+=pointer(camera,p,x,y,text,water?'#8ff3ff':'#ffcf83')}
  sun.target.position.y=isTower?5:0;sun.position.set(-7,isTower?16:9,8)
  if(isTower){
    const f=n===0?t/3.6:(t-28.5)/3.5
    shot(0,4.98,0,n===0?15.58-f*.73:14.91+f*.78,n===0?.46-f*.27:-.16-.32*f,.178,.446)
  } else if(n===1){
    const f=(t-from)/3.42
    shot(4.58-.36*f,1.51-.15*f,.33,5.22-.29*f,.37-f*.29,.213-.13*f)
    pin([5.63,2.924,.78],1217,189,'平水壶',true)
    pin([6.908,2.739,.01],1425,453,'溢水口',true)
    pin([3.04,.14,.609],308,540,'水斗')
  } else if(n===2){
    const f=(t-from)/3.28
    shot(3.67,.24,.44,2.73+.46*f,.07+.232*f,.179-.067*f)
    const a=w.q-Math.round(w.q/pitch)*pitch
    pin([3.99+.94*Math.cos(w.latch),.45+.94*Math.sin(w.latch),.884],1331,245,'配重')
    if(Math.abs(a)<.188)pin([R*Math.cos(a),-R*Math.sin(a),.794],419,273,'挡销')
    pin([3.99,.45,.99],1229,591,w.held?'杠杆挡住':'杠杆放行')
    if(w.held)pin([2.782,w.water[w.step%N]/.893-.402,.47],320,589,'水位上升',true)
  } else if(n<=4){
    const f=(t-10.3)/5.54
    shot(1.23,-.13,.26,8.36+f*.29,.29-.44*f,.155-.12*f)
    pin([-.98,2.107,.52],391,197,'枢轮')
    arrow(0,0,.58,1.96,1.25,-1.08,'#ffdf87')
    pin([3.97,.416,1],1375,516,w.held?'重新锁住':'放行一格')
    pin([2.11,-2.58,.308],1225,693,'倾水卸重',true)
  } else if(n<=6){
    const f=(t-15.84)/5.34
    shot(-1.06-2.34*ease(f),-.04,1.39,4.36-.54*Math.sin(f*Math.PI),-.432+.68*f,.22-.241*f)
    if(n===5){
      pin([.0,0,1.72],1233,303,'同轴小轮')
      pin([-2.77,1.25,1.47],355,233,'大轮')
      arrow(0,0,1.59,.911,-.19,-1.36,'#ffdf87')
      arrow(-2.31,0,1.51,1.04,-2.5,1.38,'#91f3ff')
    }else{
      pin([axle,0,2.18],414,232,'报时轮')
      pin([-2.24,.03,2.23],1201,364,'同轴小轮')
      arrow(axle,0,2.17,.776,-.65,-1.68,'#ffdf87')
      arrow(-2.31,0,2.14,.856,-2.33,1.51,'#91f3ff')
    }
  }else if(n===7){
    let f=(t-from)/3
    shot(-5.86-.39*f,-.31,2.143,3.43+.58*f,.27-.29*f,.173-.117*f)
    const q=w.q*gearRatio[1]+offset-Math.PI*2/pins
    pin([axle-orbit*Math.cos(q),orbit*Math.sin(q),2.25],1319,259,'拨销')
    pin([-6.16,-.13,3.12],420,246,'转轴')
  }else{
    let f=(t-from)/4.33
    shot(-6.87-.174*f,-.182,2.25,4.12+.58*f,.046-.345*f,.056+.10*f)
    const last=w.events.findLast(e=>e[0]==='bell')
    if(last && w.time-last[1]<1.9){
      const v=vec(-8,-.78,2.5).project(camera)
      for(let i=0;i<3;i++){
        const a=(w.time-last[1]-.19*i)/1.45
        if(a>=0 && a<=1)labels+=`<circle cx="${(1+v.x)*800}" cy="${(1-v.y)*450}" r="${130+220*a}" stroke="#ffdb84" stroke-width="3" fill="none" opacity="${.82*(1-a)}"/>`
      }
    }
  }
  $('guides').innerHTML=labels
}
