export function sky(){
  const c=document.querySelector('#sky').getContext('2d')
  let seed=8368
  const rng=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
  const w=1920,h=1080
  const bg=c.createLinearGradient(0,0,0,h)
  bg.addColorStop(0,'#061321');bg.addColorStop(.37,'#103541');bg.addColorStop(.68,'#347079');bg.addColorStop(.89,'#102531')
  c.fillStyle=bg;c.fillRect(0,0,w,h)
  function halo(x,y,r,color){
    const l=c.createRadialGradient(x,y,0,x,y,r)
    l.addColorStop(0,color);l.addColorStop(1,'rgba(70,155,174,0)')
    c.fillStyle=l;c.fillRect(x-r,y-r,r*2,r*2)
  }
  halo(1378,416,780,'rgba(119,209,196,.51)')
  function star(x,y,r,alpha=1){
    c.fillStyle='rgba(255,229,171,'+alpha+')'
    c.beginPath();c.arc(x,y,r,0,7);c.fill()
    if(r>2){
      halo(x,y,7*r,'#f4ba543d')
      c.fillRect(x-2*r,y-.5,4*r,1);c.fillRect(x-.5,y-2*r,1,4*r)
    }
  }
  for(let j=0;j<1250;j++)star(rng()*w,rng()*842,.55+rng()**6*2,rng()*.67)
  function chart(x,y,r){
    c.save()
    c.translate(x,y);c.strokeStyle='#efc78240'
    for(let k of [.698,.892,.931,1]){
      c.beginPath();c.arc(0,0,r*k,0,7);c.stroke()
    }
    for(let i=0;i<180;i++){
      c.rotate(Math.PI/90)
      c.beginPath();c.moveTo(.931*r,0);c.lineTo(r*(i%5?.912:.892),0);c.stroke()
      if(i%15===0)star(r,0,3,.73)
    }
    c.restore()
  }
  chart(1406,484,422)
  chart(-132,48,359)
  function stars(pts){
    c.strokeStyle='#f8de993a';c.lineWidth=1.5;c.beginPath()
    for(let [x,y] of pts)c.lineTo(x,y)
    c.stroke()
    for(let [x,y] of pts)star(x,y,2+rng()*2,.74)
  }
  stars([[352,211],[448,184],[520,199],[600,166],[676,234],[802,182],[768,108],[600,166]])
  stars([[1566,189],[1642,133],[1748,169],[1774,247],[1642,133]])
  stars([[904,514],[970,462],[1042,493],[1072,532]])
  for(let j=0;j<6;j++){
    const points=new Float32Array(w)
    for(let d=480;d>=2;d/=2){
      let a=rng(),b=rng()
      for(let x=0;x<w;x++){
        const f=(x%d)/d
        if(f<1/d){a=b;b=rng()}
        points[x]+=d**.78*(a*(1-f)+b*f-.5)
      }
    }
    c.beginPath();c.moveTo(0,h)
    for(let x=0;x<w;x++){
      const y=732+56*j+points[x]*1.42-89*Math.cos(x*.006+1.21*j)-104*Math.cos(x*.0033)
      c.lineTo(x,y)
    }
    c.lineTo(w,h);c.closePath()
    const s=c.createLinearGradient(0,600+57*j,0,1050+55*j)
    s.addColorStop(0,['#24515d','#1a4551','#123544','#102e3c','#0a1f2e','#071923'][j])
    s.addColorStop(.65,j<3?'#57858b':'#102a36');s.addColorStop(1,'#0e2432')
    c.fillStyle=s;c.fill()
  }
  const data=c.getImageData(0,0,w,h)
  for(let i=0;i<data.data.length;i+=4){
    const r=7*(rng()-.5)
    for(let j=0;j<3;j++)data.data[i+j]+=r
  }
  c.putImageData(data,0,0)
}
