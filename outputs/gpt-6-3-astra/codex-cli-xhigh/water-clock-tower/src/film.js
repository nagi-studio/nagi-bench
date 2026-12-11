import {V} from './art'
import {gate,R,pitch,camPhase} from './physics'
import {landscape} from './landscape'
const {cos,sin,PI,max,min}=Math
const serif='"Noto Serif CJK SC","Songti SC","STSong","SimSun",serif'
const sans='"Noto Sans CJK SC","PingFang SC","Microsoft YaHei",sans-serif'
const white='#fff6df',gold='#ffd589',teal='#84f8fb',black='#061821'
const sat=x=>min(1,max(x,0))
export const cuts=[0,3.6,7.45,11.97,15.96,20.47,24.68,29,32]
export const startClock=5
export function titles(camera){
  const canvas=document.querySelector('#overlay')
  const c=canvas.getContext('2d',{willReadFrequently:true})
  const background=document.querySelector('#sky')
  function resize(){
    const w=Math.min(2560,Math.max(1280,Math.round(canvas.clientWidth*devicePixelRatio)))
    for(const layer of [canvas,background]){
      layer.width=w;layer.height=Math.round(w*9/16)
      const ctx=layer.getContext('2d',{willReadFrequently:true})
      ctx.setTransform(w/1600,0,0,w/1600,0,0)
      if(layer===background)landscape(ctx)
    }
  }
  function fill(style){c.fillStyle=style;c.fillRect(0,0,1600,900)}
  function blend(g,colors){
    colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s))
    return g
  }
  function halo(x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
    c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  function line(pts,color,width=1.5){
    c.beginPath()
    for(let p of pts)c.lineTo(...p)
    c.strokeStyle=color;c.lineWidth=width;c.stroke()
  }
  function dot(x,y,r,color,w=0){
    c.beginPath();c.arc(x,y,r,0,2*PI)
    if(!w){c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.lineWidth=w;c.stroke()}
  }
  function text(value,x,y,size,color=white,align='left',font=serif,spacing=0,bold=true){
    c.letterSpacing=spacing+'px';c.textAlign=align;c.textBaseline='middle'
    c.font=(bold?'700 ':'400 ')+size+'px '+font
    c.fillStyle=color;c.fillText(value,x,y)
    c.letterSpacing='0px'
  }
  function gem(x,y,r,color){
    c.save();c.translate(x,y);c.rotate(PI*.25);c.fillStyle=color
    c.fillRect(-r,-r,2*r,2*r);c.restore()
  }
  function project(x,y,z){
    const p=V(x,y,z).project(camera)
    return [(1+p.x)*800,(1-p.y)*450]
  }
  function cover(end,t) {
    const k=end?1-sat((t-29)/2.6):sat(t/3.6)
    c.save()
    c.translate(101+11*k,0)
    line([[0,285],[68,285]],gold,1.65)
    gem(71,285,4.2,gold)
    text('北宋  ·  苏颂',101,282,30,gold,'left',serif,6)
    const title=blend(c.createLinearGradient(0,320,0,457),['#fffde7','#fff4d1','#e9bb6e'])
    c.shadowColor='#001016';c.shadowBlur=10;c.shadowOffsetY=5
    text('水运仪象台',-6,391,109,title,'left',serif,5)
    c.shadowColor='transparent';c.shadowOffsetY=0
    c.fillStyle='#ae3423'
    c.beginPath();c.roundRect(586,359,42,73,5);c.fill()
    c.strokeStyle='#ffbf8c';c.lineWidth=1;c.strokeRect(590,363,34,65)
    text('天',607,379,27,'#ffe8c9','center')
    text('工',607,409,27,'#ffe8c9','center')
    if(!end){
      text('一斗水，怎样让木人准时报时？',1,513,34,'#f6f1d9','left',serif,2.4,false)
    }else{
      text('水轮计时，木人报时',0,510,40,white,'left',serif,5)
      text('原台的水轮有三十六个水斗',2,584,25,'#bdd8d4','left',sans,2,false)
    }
    c.restore()
  }
  function chapter(num,name) {
    c.save()
    const g=c.createRadialGradient(0,0,0,0,0,463)
    g.addColorStop(0,'#02101999');g.addColorStop(1,'#02101900')
    c.fillStyle=g;c.fillRect(0,0,510,507)
    c.fillStyle='#b33520';c.fillRect(60,52,46,49)
    c.strokeStyle='#edbc80';c.lineWidth=1;c.strokeRect(63,55,40,43)
    text(num,83,76,28,white,'center')
    text(name,126,74,38,white,'left',serif,4)
    c.restore()
  }
  function subtitle(str){
    const parts=str.split('|')
    const size=38
    c.save()
    c.font='700 '+size+'px '+serif
    const widths=parts.map(p=>c.measureText(p).width)
    let x=800-widths.reduce((a,b)=>a+b)/2
    c.shadowColor='#02080f';c.shadowBlur=5;c.shadowOffsetY=2
    for(let i=0;i<parts.length;i++){
      text(parts[i],x,789,size,i%2?gold:'#fffbef')
      x+=widths[i]
    }
    c.restore()
  }
  function label(name,origin,x,y,color=gold){
    const [a,b]=origin
    const len=name.length*31+24,dir=x>a?-1:1
    const elbowX=x+dir*len*.5
    c.save()
    c.lineCap='round';c.lineJoin='round'
    const points=[[a,b],[elbowX,y+25],[x-dir*len*.5,y+25]]
    line(points,'#001011b3',4.75);line(points,color,2)
    dot(a,b,9,'#0b2026a0')
    dot(a,b,9,color,2)
    dot(a,b,4.3,color)
    const fade=blend(c.createLinearGradient(x-len*.76,0,x+len*.76,0),['#04182000','#041820e6','#041820f5','#041820e6','#04182000'])
    c.fillStyle=fade;c.fillRect(x-len*.76,y-25,len*1.52,49)
    c.shadowColor='#051314';c.shadowBlur=4
    text(name,x,y-3,29,color,'center',serif,2)
    c.restore()
  }
  function arrow(x,y,z,r,angle,arc,color=gold){
    const pts=[]
    for(let i=0;i<=30;i++){
      const a=angle+i/30*arc
      pts.push(project(x+r*cos(a),y+r*sin(a),z))
    }
    line(pts,'#0b18209c',8);line(pts,color,4)
    const [a,b]=pts[30],[u,v]=pts[29]
    c.save();c.translate(a,b);c.rotate(Math.atan2(b-v,a-u))
    c.beginPath();c.moveTo(14,0);c.lineTo(-9,11);c.lineTo(-6,0);c.lineTo(-9,-11);c.closePath()
    c.fillStyle=color;c.fill();c.restore()
  }
  function draw(t,sim){
    c.clearRect(0,0,1600,900)
    const hero=t<3.6||t>=29
    const vignette=c.createRadialGradient(800,412,270,800,412,944)
    vignette.addColorStop(0,'#000c1600');vignette.addColorStop(.65,'#02101825')
    vignette.addColorStop(1,hero?'#020c188a':'#000912c9')
    fill(vignette)
    // Lantern glow and suspended specks in the light
    c.save()
    c.globalCompositeOperation='screen'
    for(let s of [-1,1])for(let [x,y,z] of [[3.126,4.891,1.764],[4.876,1.845,2.439],[4.673,5.803,2.484]]){
      const [u,v]=project(s*x,y,z)
      halo(u,v,hero?66:157,'#ff872478')
    }
    for(let i=1;i<=79;i++){
      const x=(i*793.23+12*sin(i+1.2*t))%1590
      const y=(i*967.22-t*(3+i%8)+960)%940
      c.globalAlpha=(hero?.66:.29)*(.6+.4*sin(i*63+t*2.31))
      dot(x,y,(i%5)*.41+.57,'#ffd386')
    }
    c.restore()
    if(hero)cover(t>=29,t)
    else {
      const low=c.createLinearGradient(0,648,0,900)
      low.addColorStop(0,'#02091100');low.addColorStop(.62,'#020911c7');low.addColorStop(1,'#020911f8')
      fill(low)
      fill(blend(c.createLinearGradient(0,0,0,182),['#000711a1','#01111f3b','#03131b00']))
      let sub
      const a=sim.wheel.q-Math.round(sim.wheel.q/pitch)*pitch
      const peg=project(R*cos(a),R*sin(a),.69)
      if(t<7.45){
        chapter('一','恒流注水')
        label('平水壶',project(3.657,1.884,.467),1304,210,teal)
        if(t<5.38)label('多余的水溢出',project(4.23,.92,-.22),1401,491,teal)
        else label('水斗',project(R*cos(a)+.13,R*sin(a)+.015,.32),327,463,teal)
        sub='平水壶保持|水位不变|，水就均匀流进斗里'
      }else if(t<11.97){
        chapter('二','称重放行')
        const g=sim.scale.q
        label('配重',project(gate[0]+.9*cos(g),gate[1]+.9*sin(g),.798),1376,221)
        if(t<9.82){
          label('杠杆',project(gate[0]-.42*cos(g),gate[1]-.42*sin(g),.638),326,613)
          sub='水斗|足够重|，才能压下杠杆，抬起配重'
        }else{
          label('挡销',peg,359,311)
          sub='挡销滑出，|水的重力|带动枢轮转动'
        }
      }else if(t<15.96){
        chapter('三','逐格计时')
        if(t<14.07){
          label('杠杆回位',project(gate[0]-.655*cos(sim.scale.q),gate[1]-.655*sin(sim.scale.q),.61),1250,584)
          sub='配重落回，杠杆挡住|下一根销|'
        }else{
          label('枢轮',project(-1.63,.413,.33),192,463)
          sub='每斗接水用时相同，枢轮就能|定时走一格|'
        }
        arrow(0,0,.24,2.66,3.132,-.604)
      }else if(t<20.47){
        chapter('四','齿轮传动')
        sub='枢轮带动|同轴的齿轮|，一层层往上传'
        const yy=t<18.535?0:2.64
        if(project(0,yy,1.133)[1]<760)arrow(0,yy,1.133,.645,2.61,-1.39)
        if(t<19.01)arrow(0,1.32,1.14,.572,.13,1.31,teal)
        if(t>19.77)arrow(0,3.96,1.14,.573,-1.24,1.115,teal)
        if(t<17.44)label('轮轴',project(0,0,1.19),392,437)
        else label('齿轮啮合',project(0,t<18.02?.88:t<19.37?1.76:3.52,1.079),354,456)
      }else{
        const dt=sim.time-sim.lastHit
        if(dt>=0 && dt<.93){
          c.save()
          const [u,v]=project(-1.49,4.98,1.71)
          for(let i=0;i<3;i++){
            const a=(dt-.105*i)/.64
            if(a<0||a>1)continue
            c.globalAlpha=(1-a)*.95
            for(let k of [0,PI]){
              c.beginPath();c.arc(u,v,194+a*133,k-.542,k+.542)
              c.lineWidth=4;c.strokeStyle='#ffe396';c.stroke()
            }
          }
          c.restore()
        }
        if(t<24.68){
          chapter('五','拨销抬臂')
          const p=sim.cam.q+camPhase
          const r=.407
          label('拨销',project(r*cos(p),3.96+r*sin(p),1.592),407,653)
        }else {
          chapter('六','木人报时')
          c.save()
          const count=dt<.62?3:Math.floor(-sim.wheel.q/pitch+.052)-sim.hitIndex
          const [cx,cy]=project(-1.49,3.827,1.71)
          const x=cx-76
          line([[x,cy],[x+152,cy]],'#feda8c9c',1.8)
          for(let i=0;i<3;i++){
            const on=count>i
            const xx=x+i*76
            dot(xx,cy,24,'#0c2029')
            dot(xx,cy,23,on?gold:'#9a8569',2)
            if(on)halo(xx,cy,36,'#ffbd4157')
            text('一二三'[i],xx,cy,25,on?white:'#989582','center')
          }
          c.restore()
        }
        sub=t<23.36?'转到设定位置，轮上的|拨销|托起木人的手臂':t<24.68?'拨销转过，|木槌落下|，敲响铜钟':t<26.63?'|拨销的间距|决定多久敲一次钟':'这里枢轮|每走三格|，木人就敲一次钟'
      }
      subtitle(sub)
    }
    if(!hero)text('机构简化  ·  加速演示',1542,69,21,'#faf0d3e5','right',sans,1,false)
    if(hero&&t>29)text('机构简化  ·  加速演示',114,660,20,'#c5dfddc9','left',sans,1.5,false)
  }
  return {draw,resize}
}
