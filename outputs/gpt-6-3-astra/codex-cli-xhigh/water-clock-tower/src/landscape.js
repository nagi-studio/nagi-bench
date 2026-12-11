const {PI,sin,cos,pow}=Math
const tau=PI*2
// Ink mountains, illuminated mist, a star atlas and its gilded divisions,
// all drawn locally at the display's resolution.
export function landscape(c){
  let seed=137
  const rand=()=>((seed=seed*16807%2147483647)-1)/2147483646
  function grad(g,colors){
    colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a))
    return g
  }
  function paint(fill){c.fillStyle=fill;c.fillRect(0,0,1600,900)}
  function circle(x,y,r,color,w){
    c.beginPath();c.arc(x,y,r,0,tau)
    if(w){c.strokeStyle=color;c.lineWidth=w;c.stroke()}else{c.fillStyle=color;c.fill()}
  }
  function line(points,color,w){
    c.beginPath()
    points.forEach(([x,y])=>c.lineTo(x,y))
    c.lineWidth=w;c.strokeStyle=color;c.stroke()
  }
  function glow(x,y,r,colors){paint(grad(c.createRadialGradient(x,y,0,x,y,r),colors))}
  c.save()
  paint(grad(c.createLinearGradient(0,0,0,900),['#03131f','#0c2b39','#1d4b56','#8fb1a5','#112e37']))
  glow(1073,393,673,['#e7d497bb','#66d6cc45','#25889b24','#03456300'])
  glow(303,290,605,['#02121df0','#061a27aa','#06233300'])
  for(let i=0;i<740;i++){
    const x=rand()*1600,y=rand()*640,r=.42+rand()**6*1.65
    c.globalAlpha=rand()*.74
    circle(x,y,r,'#fce9b8')
    if(r>1.64){
      line([[x-r*3,y],[x+r*3,y]],'#fbda8e',.84)
      line([[x,y-r*3],[x,y+r*3]],'#fbda8e',.84)
    }
  }
  c.globalAlpha=1
  for(const stars of [
    [[26,91],[98,155],[174,151],[222,82],[292,99],[355,134],[457,124]],
    [[1363,55],[1386,119],[1462,151],[1521,98],[1596,130]],
    [[512,44],[545,96],[626,147],[679,136],[686,82],[630,56],[626,147]]
  ]){
    line(stars,'#e6c88646',1.2)
    for(const [x,y] of stars){
      circle(x,y,6.7,'#e6c88636',1);circle(x,y,2.6,'#f7d68ac4')
    }
  }
  c.save()
  c.translate(1094,363)
  for(const [r,w,a] of [[366,1,.36],[373,1,.22],[344,1.3,.5],[337,.9,.28],[298,.77,.33],[242,.6,.23],[198,.6,.21]]){
    c.globalAlpha=a
    circle(0,0,r,'#ffdc89',w)
  }
  c.globalAlpha=.51
  for(let i=0;i<240;i++){
    c.rotate(tau/240)
    line([[347,0],[i%10===0?365:i%2?351:355,0]],'#f1cc7f',i%10?1:1.9)
    if(i%20===0){
      circle(310,0,4.4,'#ffd082')
      circle(310,0,9,'#ffce71',.8)
      line([[0,0],[300,0]],'#ffce7166',.7)
    }
  }
  c.restore()
  function ridge(level,amp,col,base,phase){
    const nodes=Array.from({length:90},()=>rand()-.5)
    const noise=x=>{
      let i=Math.floor(x),a=x-i
      return nodes[i%90]*(1-a)+nodes[(i+1)%90]*a
    }
    const pts=[]
    for(let x=0;x<=1600;x+=2){
      const peaks=Math.abs(noise(x/153+phase))*1.69+Math.abs(noise(x/51+phase))*.49+Math.abs(noise(x/22+phase))*.24
      const y=level-amp*(peaks*(.61+.36*cos(x*.0083+phase))+.056*noise(x/3)+.06*sin(x*.022))
      pts.push([x,y])
    }
    c.beginPath()
    for(const [x,y] of pts)c.lineTo(x,y)
    c.lineTo(1600,900);c.lineTo(0,900);c.closePath()
    c.fillStyle=grad(c.createLinearGradient(0,level-amp,0,level+45),[col,base]);c.fill()
    c.save();c.clip()
    line(pts,'#c6cfac59',2)
    for(let i=0;i<870;i++) {
      const [x,y]=pts[Math.floor(rand()*pts.length)],d=rand()*68
      line([[x,y],[x-6,y+17],[x-d,y+17+d*1.7]],rand()>.4?'#0b293218':'#e2e1b715',rand()*5+.4)
    }
    c.restore()
  }
  ridge(753,201,'#3f7779','#77a39a',2)
  ridge(788,178,'#225461','#548787',12)
  ridge(798,119,'#0a3745','#2e6268',23)
  ridge(810,136,'#051f29','#143d4a',8)
  paint(grad(c.createLinearGradient(0,796,0,910),['#0d475200','#0b3544','#04151f']))
  for(let i=0;i<530;i++) {
    const x=rand()*1620-10,y=806+rand()*116
    line([[x,y],[x+rand()*65,y]],'#72c1ba18',rand()*1.8)
  }
  // Golden cloud contours
  function cloud(x,y,size) {
    c.save();c.translate(x,y);c.scale(size,size);c.strokeStyle='#f1cc7b5e';c.lineWidth=1.7
    for(let i=0;i<3;i++){
      c.beginPath();c.moveTo(-20,0);c.lineTo(212,0)
      c.bezierCurveTo(196,-9,156,-3,147,-14);c.bezierCurveTo(128,-54,100,-29,87,-29)
      c.bezierCurveTo(73,-80,5,-63,-5,-28);c.bezierCurveTo(-19,-8,33,-8,35,-26);c.bezierCurveTo(40,-48,7,-38,11,-29)
      c.stroke();c.translate(-3,7)
    }
    c.restore()
  }
  cloud(-17,622,1.13);cloud(1417,455,1.38);cloud(482,696,.68)
  glow(1091,824,314,['#03131cf2','#06192293','#092d3900'])
  const noise=c.createImageData(256,256)
  for(let i=0;i<noise.data.length;i+=4){let u=rand()*255;noise.data.set([u,u,u,10],i)}
  const temp=document.createElement('canvas');temp.width=temp.height=256
  temp.getContext('2d').putImageData(noise,0,0)
  paint(c.createPattern(temp,'repeat'))
  c.restore()
}
