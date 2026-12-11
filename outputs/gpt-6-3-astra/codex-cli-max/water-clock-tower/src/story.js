import {Vector3} from 'three'
import {PI,TAU,output,phase,pegR,mod,R,pitch} from './physics.js'
import {WX,WY,BX,CX,HX,HY,BELL} from './machine.js'
import {smooth,clamp} from './camera.js'
const {cos,sin,min,max}=Math
const gold='#ffcf79',cream='#fff1d6',water='#7ef6ff',paper='#fff9ed'
const serif='"Noto Serif CJK SC","Songti SC",SimSun,"Source Han Serif SC",serif'
const sans='"Noto Sans CJK SC","Microsoft YaHei","PingFang SC",sans-serif'
const chapter=[
  [3.5,7.3,'一','稳住水流'],[7.3,11.8,'二','水重开锁'],[11.8,16.7,'三','逐格计时'],
  [16.7,20.25,'四','齿轮传动'],[20.25,28.18,'五','木人报时']
]
const captions=[
  [3.46,7.26,'多余的水溢出，','水位稳定','，出水就均匀。',water],
  [7.26,9.63,'水斗接水后','越来越重','，向下压杠杆。',water],
  [9.63,11.92,'水斗压过配重，杠杆下沉，','放开轮销','。'],
  [11.92,14.46,'水重带动枢轮，杠杆复位，','挡住下一根销','。'],
  [14.46,16.93,'水流均匀，枢轮每走一格','用时相同','。'],
  [16.93,20.23,'枢轮每走一格，齿轮就带动','报时轮','转一点。'],
  [20.23,23.39,'轮上的拨销推动杠杆，木人','抬起钟槌','。'],
  [23.39,25.93,'到达预定位置，','拨销滑脱','。'],
  [25.93,28.2,'钟槌靠自重落下，','敲钟报时','。']
]
export function story(canvas,camera){
  const c=canvas.getContext('2d',{willReadFrequently:true})
  const proj=new Vector3()
  let t,e
  const windowAt=(a,b,f=.22)=>smooth((t-a)/f)*smooth((b-t)/f)
  function xy(x,y,z){
    proj.set(x,y,z).project(camera)
    return [(proj.x+1)*640,(1-proj.y)*360]
  }
  function line(list,color,w=1){
    c.beginPath();c.strokeStyle=color;c.lineWidth=w
    list.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
    c.stroke()
  }
  function circle(x,y,r,col,w,fill=false){
    c.beginPath();c.arc(x,y,r,0,TAU)
    if(fill){c.fillStyle=col;c.fill()}
    else{c.lineWidth=w;c.strokeStyle=col;c.stroke()}
  }
  function text(s,x,y,size,color=cream,font=serif,weight=700,align='center',spacing=0){
    c.font=weight+' '+size+'px '+font
    c.textBaseline='middle';c.textAlign=align
    c.fillStyle=color
    if(spacing)c.letterSpacing=spacing+'px'
    c.fillText(s,x,y)
    if(spacing)c.letterSpacing='0px'
  }
  function shade(x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color);g.addColorStop(1,'#02101c00')
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
  }
  function fade(color){c.globalAlpha*=color}
  function spark(x,y,size,col){
    c.beginPath();c.moveTo(x,y-size)
    c.quadraticCurveTo(x+1,y-1,x+size*.78,y);c.quadraticCurveTo(x+1,y+1,x,y+size)
    c.quadraticCurveTo(x-1,y+1,x-size*.78,y);c.quadraticCurveTo(x-1,y-1,x,y-size)
    c.fillStyle=col;c.fill()
  }
  function title(end=false){
    const a=end?smooth((t-28.28)/.68):1-smooth((t-2.82)/.55)
    if(!a)return
    c.save();fade(a)
    const cx=end?305:319
    const y=(end?298:325)+(1-a)*(end?18:-13)
    c.translate(cx,y)
    shade(0,0,355,'#021224a0')
    const titleSize=end?70:84
    let yy=-92
    line([[-166,yy],[-87,yy]],'#ebc17b9c')
    line([[87,yy],[166,yy]],'#ebc17b9c')
    spark(166,yy,5,gold);spark(-166,yy,5,gold)
    text('北 宋',-43,yy,20,gold)
    text('苏 颂',43,yy,20,gold)
    circle(0,yy,2,gold,0,true)
    let grad=c.createLinearGradient(0,-46,0,46)
    grad.addColorStop(0,'#fff7dc');grad.addColorStop(.53,'#ffe8b5');grad.addColorStop(1,'#dfa15c')
    c.shadowColor='#050e17';c.shadowBlur=17;c.shadowOffsetY=4
    text('水运仪象台',0,0,titleSize,grad,serif,700,'center',4)
    c.shadowBlur=0;c.shadowOffsetY=0
    if(!end){
      const x=231
      c.fillStyle='#b03421';c.beginPath();c.roundRect(x,-32,27,53,3);c.fill()
      c.strokeStyle='#ffcd8e';c.lineWidth=.8;c.strokeRect(x+2.6,-29.4,21.8,47.8)
      text('天',x+13.5,-16,17,paper);text('工',x+13.5,4,17,paper)
      text('一股水流，如何让木人准时敲钟？',0,89,23,cream,serif,700,'center',1.7)
    }else{
      text('把均匀的水流，变成准时的钟声',0,74,21.5,cream,serif,700,'center',1.3)
      const labels=['稳流','步进','传动','报时']
      for(let i=0;i<4;i++){
        c.save()
        const x=-156+i*104
        c.translate(x,148);c.lineWidth=1.7;c.strokeStyle=i?gold:water
        circle(0,0,26,'#061b29da',0,true)
        circle(0,0,26,i?'#f1c477aa':'#84e1e6aa',1)
        if(i===0){
          c.strokeStyle=water;c.lineWidth=2;c.beginPath();c.moveTo(0,-15)
          c.bezierCurveTo(-4,-8,-11,-1,-10,4);c.bezierCurveTo(-9,16,9,16,10,4)
          c.bezierCurveTo(11,-1,4,-8,0,-15);c.stroke()
          line([[-6,2],[-5,6],[-2,8]],water,1.6)
        }else if(i===1){
          circle(0,0,12,gold,1.8)
          for(let j=0;j<8;j++){
            line([[0,0],[13,0]],gold,1.4)
            line([[13,-3],[17,-3],[17,3],[13,3]],gold,1.5)
            c.rotate(PI/4)
          }
        }else if(i===2){
          circle(0,0,5,gold,1.8)
          circle(0,0,12,gold,2)
          for(let j=0;j<10;j++){line([[12,0],[16,0]],gold,3);c.rotate(TAU/10)}
        }else{
          c.beginPath();c.moveTo(-13,8);c.lineTo(13,8);c.bezierCurveTo(6,2,14,-12,0,-12);c.bezierCurveTo(-14,-12,-6,2,-13,8)
          c.strokeStyle=gold;c.lineWidth=1.8;c.stroke();circle(0,11,2.6,gold,0,true)
          line([[-9,4],[9,4]],gold,1.4)
        }
        if(i<3){line([[33,0],[68,0]],'#f5c573be',1);line([[62,-4],[68,0],[62,4]],gold,1.2)}
        text(labels[i],0,49,18,paper,serif,700,'center',2)
        c.restore()
      }
    }
    c.restore()
  }
  function chapterMark(){
    for(const [start,end,num,label] of chapter){
      const a=windowAt(start,end)
      if(a<=0)continue
      c.save();fade(a)
      c.translate(77,61)
      circle(0,0,24,'#090f19aa',0,true)
      circle(0,0,24,gold,1)
      circle(0,0,20,'#ffd38380',.75)
      for(let j=0;j<4;j++){spark(24,0,5,gold);c.rotate(PI/2)}
      text(num,0,-1,22,gold)
      text(label,41,-1,28,cream,serif,700,'left',2.2)
      c.restore()
      if(t<14.17){
        c.save();fade(a*.88*(1-smooth((t-13.78)/.34)))
        text('原理示意   ·   时间加速',1228,55,14,cream,sans,400,'right',1.3)
        c.restore()
      }
    }
    if(t>14.09&&t<27.73){
      // Each of three pins on the reduced output gear passes the
      // striker after eight loaded cups. Count actual seat impulses.
      const total=8, count=clamp((e.ticks-e.firstStrikeAt)/total)*total
      c.save();fade(windowAt(14.09,27.73))
      c.translate(1121,57)
      const g=c.createLinearGradient(-136,0,136,0)
      g.addColorStop(0,'#04111d00');g.addColorStop(.23,'#04111daa');g.addColorStop(.89,'#04111dbb');g.addColorStop(1,'#04111d00')
      c.fillStyle=g;c.fillRect(-136,-28,272,67)
      text('示意模型  ·  每八格一响',0,-9,16,cream,serif,700,'center',.82)
      for(let i=0;i<total;i++){
        c.save();c.translate((i-3.5)*24,19);c.rotate(PI/4)
        c.strokeStyle='#ffdf93ae';c.lineWidth=1.3
        if(i<count){
          c.fillStyle=gold
          if(i===count-1){c.shadowColor=gold;c.shadowBlur=14}
          c.fillRect(-4.55,-4.55,9.1,9.1)
        }
        c.strokeRect(-4.55,-4.55,9.1,9.1);c.restore()
      }
      c.restore()
    }
  }
  function subtitle(){
    for(const [start,end,before,main,after,col=gold]of captions){
      const a=windowAt(start,end,.125)
      if(a<=0)continue
      c.save();fade(a)
      c.shadowColor='black';c.shadowBlur=8;c.shadowOffsetY=2
      let size=27
      c.font='700 '+size+'px '+sans
      let left=640-c.measureText(before+main+after).width/2
      for(let [str,hue] of [[before,paper],[main,col],[after,paper]]){
        text(str,left,617+(1-a)*4,size,hue,sans,700,'left')
        left+=c.measureText(str).width
      }
      c.restore()
    }
  }
  function dot(p,col){
    const [x,y]=p
    shade(x,y,17,col+'61')
    circle(x,y,7,col,1.3);circle(x,y,3,'#fffde7',0,true)
  }
  function tag(start,end,str,x,y,p,col=gold){
    const a=windowAt(start,end,.20)
    if(a<=0)return
    c.save();fade(a)
    const w=str.length*21+34
    c.translate(0,0)
    const dir=x<p[0]?1:-1
    const side=x+dir*w*.5, mid=side+dir*min(49,abs(p[0]-side)*.37)
    c.shadowColor='#03101d';c.shadowBlur=4
    if(abs(p[0]-x)<w*.5+19){
      line([[x,y+Math.sign(p[1]-y)*19],p],col,1.32)
    }else line([[side,y],[mid,y],p],col,1.32)
    dot(p,col)
    c.fillStyle='#051725ed'
    c.beginPath();c.roundRect(x-w*.5,y-20,w,40,4);c.fill()
    c.strokeStyle=col+'98';c.lineWidth=.88;c.stroke()
    c.shadowBlur=0
    text(str,x,y-1,20,col,serif,700,'center',1)
    c.restore()
  }
  const abs=Math.abs
  function arrow(pts,col,w=3){
    c.save()
    c.shadowColor='#01131d';c.shadowBlur=5
    line(pts,col,w)
    const [x,y]=pts.at(-1),[x0,y0]=pts.at(-2)
    c.translate(x,y);c.rotate(Math.atan2(y-y0,x-x0))
    c.beginPath();c.moveTo(10,0);c.lineTo(-7,7);c.lineTo(-4,0);c.lineTo(-7,-7);c.closePath()
    c.fillStyle=col;c.fill();c.restore()
  }
  function arc(center,r,z,start,range,col){
    let pts=[]
    for(let i=0;i<=36;i++){
      let q=start+range*i/36
      pts.push(xy(center+r*cos(q),WY+r*sin(q),z))
    }
    arrow(pts,col,3.25)
  }
  function labels(){
    if(t<3.4||t>28.25)return
    // All leaders project the same joint coordinates as the visible parts.
    tag(3.92,6.98,'平水壶',858,159,xy(WX-3.49,WY+2.055,.518),water)
    tag(4.26,6.98,'溢流口',269,329,xy(WX-4.77,WY+1.91,.419),water)
    if(t>4.03&&t<6.95){
      c.save();fade(windowAt(4.03,6.95))
      c.setLineDash([7,5])
      line([xy(WX-4.45,WY+2.058,.54),xy(WX-3.038,WY+2.058,.54)],'#ffffff',1.5)
      c.restore()
    }
    if(t>7.27 && t<12.07){
      let alpha=windowAt(7.64,11.47)
      const q=mod(e.q+pitch*.42,pitch)-pitch*.42
      const xp=WX-3.12,yp=WY+.46
      tag(7.7,11.47,'配重',314,494,xy(xp-1.18*cos(e.a)-.32*sin(e.a),yp+1.18*sin(e.a)-.32*cos(e.a),.887))
      tag(7.7,9.75,'水斗',1092,238,xy(WX-R*cos(q)-.265,WY-R*sin(q)-.085,.47),water)
      tag(9.75,11.47,'轮销',1102,275,xy(WX-R*cos(q),WY-R*sin(q),.81))
      tag(8.19,11.47,'杠杆',471,395,xy(xp+.316*cos(e.a)-.43*sin(e.a),yp-.316*sin(e.a)-.43*cos(e.a),.76))
      c.save();fade(alpha)
      let p=xy(WX-R*cos(q)+.32,WY-R*sin(q),.68)
      arrow([[p[0],p[1]-84],[p[0],p[1]-25+22*e.a]],water,3.8)
      if(t>9.62){
        let [x,y]=xy(xp-1.03,yp+1.18*sin(e.a),.879)
        fade(smooth((t-9.62)*3))
        arrow([[x+65,y-4],[x+65,y-51]],gold,3.75)
      }
      c.restore()
    }
    tag(12.11,13.52,'重新锁住',266,464,xy(WX-2.187,WY-.133,.765))
    tag(12.4,16.32,'枢轮',1019,163,xy(WX+.8,WY+1.35,.518))
    if(t>12.2&&t<16.4){
      c.save();fade(windowAt(12.2,16.4))
      arc(WX,2.69,.642,1.29,1.01,gold)
      c.restore()
    }
    if(t>16.62&&t<20.24){
      c.save();fade(windowAt(16.62,20.24))
      arc(WX,.707,1.29,.71,1.96,gold)
      arc(BX,.554,1.779,2.7,-2.18,water)
      arc(CX,.804,1.774,.6,1.93,gold)
      c.restore()
      tag(16.72,19.135,'同轴转动',206,148,xy(WX,WY,1.37))
      tag(17.85,20.12,'报时轮',987,137,xy(CX-.47,WY+1.047,1.658))
    }
    if(t>20.13&&t<28){
      let camAngle=mod(e.q*output+phase,TAU/3)
      const peg=xy(CX+pegR*cos(camAngle),WY+pegR*sin(camAngle),2.01)
      tag(20.42,25.26,'拨销',478,411,peg)
      tag(21.5,24.31,'木人',1057,311,xy(HX+.39,HY+.447,1.06))
      if(t<25.32){
        c.save();fade(windowAt(20.57,25.32))
        circle(...peg,17,gold,2)
        c.restore()
      }
      if(e.hits>=2){
        // Only a physical impact launches the sound-wave annotation.
        const dt=e.time-e.lastImpact
        if(dt<1.59){
          const [x,y]=xy(BELL,HY+.912,1.28)
          c.save();c.strokeStyle=gold;c.lineWidth=2.72
          for(let j=0;j<3;j++){
            let v=dt-j*.145
            if(v<0||v>1.25)continue
            c.globalAlpha=1-smooth(v/1.25)
            for(let a of [PI,0]){
              c.beginPath();c.arc(x,y,119+v*110,a-.41,a+.41);c.stroke()
            }
          }
          c.restore()
        }
      }
    }
  }
  return function render(time,physics){
    e=physics;t=time
    c.setTransform(1.5,0,0,1.5,0,0)
    c.clearRect(0,0,1280,720)
    let middle=windowAt(2.79,29.14,.88)
    let v=c.createRadialGradient(640,327,158,640,330,804)
    v.addColorStop(0,'#02091700');v.addColorStop(.49,'#02091713');v.addColorStop(1,'rgba(0,8,20,'+(.29+middle*.49)+')')
    c.fillStyle=v;c.fillRect(0,0,1280,720)
    const g=c.createLinearGradient(0,0,0,720)
    g.addColorStop(0,'rgba(0,8,16,'+(.015+middle*.75)+')')
    g.addColorStop(.22,'#010c1600');g.addColorStop(.702,'#02121f00')
    g.addColorStop(.866,'rgba(0,9,19,'+(.055+middle*.803)+')')
    g.addColorStop(1,'#020910fa')
    c.fillStyle=g;c.fillRect(0,0,1280,720)
    labels();chapterMark();subtitle()
    title();title(true)
  }
}
