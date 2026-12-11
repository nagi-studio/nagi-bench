import {T,pi,tau,sin,cos,mix,s,hump,ramp,v,group,mesh,box,mat,lit,grid,batch,glow,lamp,hemi,sun,label,plane,canvas,pool,flecks,rock,set,rng} from './art.js'
import {actor,idle,walk,lerpPose} from './cast.js'
import {track,frame,lens} from './optics.js'
import {voxelModel,voxelMaterial,voxelTerrain} from '@agentbench/voxel-kit'

const brass=mat(0xc48a44,.46,.43),wood=mat(0x592c20,.83,.01),ebony=mat(0x281e1a,.48,.16)
function timber(color,seed){
  const map=canvas(256,128,(ctx,w,h)=>{
    const rand=rng(seed)
    ctx.fillStyle=color;ctx.fillRect(0,0,w,h)
    for(let i=0;i<1300;i++){
      ctx.fillStyle=rand()>.58?'#ffcb7813':'#0b04081d'
      ctx.fillRect(rand()*w|0,rand()*h|0,rand()*37+2,1)
    }
    for(let j=0;j<4;j++){
      ctx.fillStyle='#240e09aa';ctx.fillRect(0,j*32,w,1)
      ctx.fillStyle='#f4b77d66';ctx.fillRect(0,j*32+1,w,1)
    }
  },true)
  return new T.MeshStandardMaterial({map,roughness:.62})
}
function lantern(p,x,y,z){
  const g=group(p,x,y,z)
  box(g,0,.54,0,.04,.77,.04,ebony)
  box(g,0,0,0,.45,.43,.45,lit(0xf94c11,1.05))
  box(g,0,0,0,.39,.61,.39,lit(0xff7424,1.36))
  for(let k of [-1,1]){
    box(g,0,k*.33,0,.34,.06,.34,brass)
    box(g,0,k*.39,0,.24,.08,.24,ebony)
    box(g,k*.17,0,.225,.026,.44,.026,lit(0x902918))
  }
  box(g,0,-.56,0,.056,.25,.056,0xcd4b20)
  glow(g,0xff6324,0,0,.18,1.8,1.8,.41)
  return g
}
function courtyard(){
  const p=set('胡同',0x628699,.061),random=rng(6612),build=group(p)
  const slate=mat(0x253843),snow=mat(0xb0c9d2),red=mat(0x903424),sky=lit(0xffbe63,1.56)
  hemi(p,0x8cb7fb,0x324153,1.02)
  sun(p,0xb1e4ff,1.77,[-5,6,-5],[0,0,-2],6)
  lamp(p,0xff8e35,3.9,4,1.75,2.1,-2.36)
  lamp(p,0xff762d,2.87,4,-1.46,2.49,-2.29)
  box(build,0,-.12,-2,26,.12,35,slate)
  for(let j=0;j<23;j++)for(let i=-4;i<=4;i++){
    box(build,(i+j%2*.5)*.83,-.06+random()*.012,5-j*.72,.821,.1,.707,random()>.25?0x697d82:0x51616c)
  }
  for(let side of [-1,1]){
    const snowdrift=voxelTerrain(12,60,(i,j)=>1+random()*1.7+3* Math.abs(i-5)/6,(i,y,z,top)=>top?0xc8d5dc:0x98adbb,{voxel:.149})
    mesh(build,snowdrift,voxelMaterial(),side*2.89,-.18,-.22)
  }
  function facade(x,z,rotation,len,gate=false){
    const wall=group(build,x,0,z);wall.rotation.y=rotation
    const width=len*.53
    for(let i=0;i<len;i++){
      const a=(i-(len-1)*.5)*.53
      for(let j=0;j<12;j++)box(wall,a+(j%2)*.254,.128+j*.234,0,.519,.224,.4,[0x4c5561,0x626b74,0x555e68,0x646d75][random()*4|0])
      box(wall,a,2.77,.16,.52,.31,.73,slate)
      for(let k=0;k<4;k++){
        box(wall,a,2.96+k*.16,.69-k*.32,.53,.15,.35,slate)
        box(wall,a,3.057+k*.16,.69-k*.32,.528,.063,.35,snow)
        box(wall,a,3.104+k*.16,.69-k*.32,.088,.066,.35,0x93a9b9)
      }
    }
    box(wall,0,.23,.2,width,.41,.11,slate)
    box(wall,0,2.55,.24,width,.16,.32,wood)
    if(gate){
      box(wall,0,1.29,.27,3.1,2.61,.17,ebony)
      box(wall,0,1.32,.37,2.72,2.46,.07,sky)
      for(let k of [-1,1]){
        box(wall,k*.766,1.32,.46,1.283,2.4,.12,red)
        box(wall,k*1.45,1.32,.53,.191,2.53,.24,wood)
        box(wall,k*1.47,.18,.54,.37,.38,.44,slate)
        for(let j=0;j<5;j++)box(wall,k*.735,.38+j*.43,.53,1.1,.044,.06,wood)
        for(let j=0;j<3;j++)for(let i=0;i<4;i++)box(wall,k*(.358+.34*j),.77+i*.43,.565,.075,.07,.061,brass)
        box(wall,k*.356,1.15,.59,.2,.2,.12,brass)
      }
      for(let i=0;i<4;i++)box(wall,0,2.84+i*.17,1.14-i*.29,3.73+i*.16,.134,.35,i%2?slate:0x81909e)
      box(wall,0,2.58,.85,4.12,.27,.61,wood)
      box(wall,0,.041,.66,3.71,.1,.8,0x838487)
      box(wall,0,2.58,1.18,1.34,.45,.11,ebony)
      label(wall,0,2.58,1.24,1.23,.343,'拾 星 斋','#ffd48b',null,'serif')
    }else{
      for(let i=-2;i<=2;i++){
        const a=i*2.35
        box(wall,a,1.57,.23,1.69,1.34,.1,ebony)
        box(wall,a,1.57,.29,1.48,1.19,.075,i%3===0?lit(0xffbd67,.79):0x243641)
        for(let j=-2;j<=2;j++)box(wall,a+j*.237,1.58,.34,.063,1.27,.068,wood)
        box(wall,a,1.58,.34,1.54,.08,.07,wood)
      }
    }
  }
  facade(0,-3.85,0,29,true);facade(-3.23,.88,pi/2,24);facade(3.23,.88,-pi/2,24)
  const lamps=[lantern(p,1.68,1.98,-2.76),lantern(p,-1.68,1.98,-2.76)]
  for(let n=0;n<13;n++){
    const h=random()*6+4
    const x=n*2.83-18
    box(build,x,h/2,-10-random()*3,2.74,h,2.71,slate)
    for(let i=0;i<4;i++)box(build,x-.9+i*.58,h*.6,-8.22,.06,h*.42,.08,lit(0xa5dfff,.47))
  }
  for(let i=0;i<28;i++){
    const x=(i-14)*.52
    box(build,x,4.1+x*x*.048,-3,.56,.037,.037,ebony).rotation.z=x*.096
  }
  for(let k=0;k<20;k++){
    const x=-2.24-.041*k
    box(build,x,.21*k,-1.9,.26,.25,.28,ebony)
    if(k>10)for(let i=0;i<(k%3+3)*2;i++){
      box(build,x+i*.18,.21*k+i*.091,-1.9-i*.074,.21,.1,.11,ebony)
    }
  }
  batch(build)
  const hero=actor(p,'officer',0,0,0,0,pi,1.84)
  const shadow=pool(p,0,.009,0,1.4,.94)
  const flurry=flecks(p,820,.019,0xdbeafa)
  const flakes=Array.from({length:820},()=>[random()*11-5.5,random()*7,random()*9-4,.47+random()])
  return [12,'冬天',p,(t,u,l)=>{
    lens.flash=1-s(t,12,12.59)
    track(u,[2.62,1.14,4.32],[1.18,1.73,2.85],[.09,1.59,-1.5],[0,1.57,-1.45],40,39,.012,0,.22)
    const k=1-s(l,3.75,4.9)
    hero.root.position.set(-.51+.55*u,0,2.45-l*1.12+.7*s(l,3.63,5))
    shadow.position.set(hero.root.position.x,.016,hero.root.position.z)
    hero.perform(t,lerpPose({...idle(t),neck:[-.19,0,.038]},walk(l,.9),k))
    lamps.forEach((o,i)=>o.rotation.z=.064*sin(t*2.34+i))
    flakes.forEach(([x,y,z,a],i)=>flurry.dot(i,x+.44*sin(l+i)-l*.41,(y+21-l*a)%7,z,a,t+i,1.31))
    flurry.commit()
  }]
}
function cabinet(p,x,z,a,n,seed){
  const r=rng(seed),g=group(p,x,0,z);g.rotation.y=a
  const backing=mat(0x172830),warm=lit(0xffcb7f,2.3)
  box(g,0,1.5,-.4,n*.96,3,.16,backing)
  for(let i=0;i<=n;i++)box(g,(i-n/2)*.957,1.5,.02,.086,3.04,.74,wood)
  for(let j=0;j<4;j++){
    const y=.52+j*.72
    box(g,0,y+.04,0,n*.965,.098,.76,ebony)
    box(g,0,y+.066,.39,n*.965,.026,.017,brass)
    if(j===3)continue
    for(let i=0;i<n;i++){
      const x=(i-n/2+.5)*.955
      box(g,x,y+.62,.03,.66,.037,.084,warm)
      box(g,x,y+.117,0,.57,.065,.39,0x322823)
      const size=.113+.113*r()
      const sample=rock(g,size,x,y+.16+size*.71,-.03,r()*9|0,4+(i+j)%2)
      sample.material=new T.MeshBasicMaterial({vertexColors:true,color:new T.Color(1.25,1.1,1)})
      box(g,x,y+.146,.246,.244,.095,.033,lit(0xfbe1b0,.53))
      box(g,x,y+.155,.269,.172,.013,.01,wood)
      glow(g,0xffc577,x,y+.46,.115,.88,.57,.21)
    }
  }
  box(g,0,2.84,0,n*.98,.21,.87,wood)
  box(g,0,.24,0,n*.96,.48,.74,ebony)
  for(let i=0;i<n;i++){
    const x=(i-(n-1)*.5)*.955
    box(g,x,.267,.387,.81,.344,.055,wood)
    box(g,x,.267,.45,.115,.12,.102,brass)
  }
  const cover=plane(g,0,1.65,.343,n*.928,2.1,new T.MeshBasicMaterial({color:0xa8d8e1,transparent:true,depthWrite:false,opacity:.072}))
  return g
}
function cupArt(){
  const layers=[]
  for(let i=0;i<8;i++){
    const d=i===0?3.25:i===1?3.8:i>=6?5.5:4.9
    let section=[]
    for(let z=-5;z<=5;z++){
      let row=''
      for(let x=-5;x<=5;x++){
        const m=Math.hypot(x,z)
        row+=m>d?'.':m>d-1.21||i<2?(i===6||i===1?'b':i===4&&(x+z)%3===0?'c':'p'):i<7?(x===-2||z===3?'y':'t'):'.'
      }
      section.push(row)
    }
    layers.push(section)
  }
  return voxelModel({palette:{p:0xe7e5cb,b:0x214371,c:0x406583,t:0xa04a16,y:0xd99b4c},axis:'y',layers,voxel:.0186})
}
function museum(){
  const house=set('拾星斋',0x1d181b,.041),g=group(house),r=rng(1568)
  const table=timber('#774332',82),floor=timber('#472a25',32),stucco=mat(0x827361)
  hemi(house,0x9dbee2,0x875042,.59)
  sun(house,0x86cfff,2.04,[-2,4,-6],[0,.34,0],3.78)
  lamp(house,0xffc982,3.41,3.4,.16,1.96,.82)
  lamp(house,0xffd399,1.97,3,-.49,1.9,-.41)
  lamp(house,0xffbd72,2.08,3,.56,1.32,-.52)
  lamp(house,0x6dc9f3,3.28,5,2.52,2.31,-1.58)
  box(g,0,-.105,0,10,.2,10,floor)
  box(g,0,3.72,0,10,.21,10,ebony)
  for(let i=-3;i<=3;i++)box(g,i*1.42,3.42,0,.22,.4,9.4,wood)
  for(let k of [-1,1]){
    box(g,k*4.31,1.76,0,.2,3.66,9.1,stucco)
    cabinet(g,k*3.76,-.52,-k*pi/2,6,k+2)
    cabinet(g,k*2.52,-2.92,0,3,k+81)
    box(g,k*2.54,1.78,-3.47,3.55,3.6,.15,stucco)
    box(g,k*.94,1.73,-2.8,.24,3.62,.25,wood)
    box(g,k*1.01,1.73,-2.66,.05,3.57,.043,brass)
  }
  box(g,0,1.67,-3.46,1.72,3.45,.08,lit(0x79b7ce,1.48)).castShadow=false
  for(let i=-4;i<=4;i++){
    box(g,i*.212,1.75,-3.15,.045,3.47,.066,wood)
    box(g,0,1.75+i*.411,-3.15,1.83,.057,.06,wood)
    if(i%2===0)box(g,i*.212+.076,1.75,-3.135,.026,3.47,.058,wood)
  }
  box(g,0,.39,-3,1.91,.86,.17,wood)
  for(let k of [-1,1])lantern(g,k*1.57,2.83,-1.93).scale.setScalar(.64)
  box(g,0,1.76,4.26,9.14,3.8,.2,wood)
  cabinet(g,-.34,3.71,pi,7,26)
  // Low lacquered work table and a brass reading lamp.
  box(g,0,.812,0,1.52,.117,1.96,table)
  box(g,0,.736,0,1.48,.036,1.92,brass)
  for(let k of [-1,1])for(let j of [-1,1])box(g,k*.63,.36,j*.84,.13,.72,.13,wood)
  box(g,0,.887,-.08,1.414,.024,1.41,0x303c39)
  for(let k of [-1,1])box(g,k*.683,.9,-.08,.011,.004,1.37,brass)
  const lampstand=group(g,.52,.88,-.72)
  box(lampstand,0,.02,0,.29,.045,.21,ebony)
  box(lampstand,0,.061,0,.17,.03,.14,brass)
  box(lampstand,0,.326,0,.034,.54,.032,brass)
  box(lampstand,-.138,.652,0,.036,.396,.04,brass).rotation.z=.8
  for(let j=0;j<4;j++)box(lampstand,-.292,.63+j*.04,0,.47-j*.071,.043,.36-j*.057,0x2b6251)
  box(lampstand,-.292,.606,0,.5,.023,.38,brass)
  box(lampstand,-.292,.576,0,.429,.044,.32,lit(0xffdc84,5))
  glow(lampstand,0xffa848,-.292,.565,.11,1.11,.97,.46)
  for(let i=0;i<5;i++){
    box(g,-.37,.914+i*.032,-.521,.47,.027,.3,[0xc2ae79,0xb18354,0xd0bd98][i%3],.12*i)
    box(g,-.37,.928+i*.032,-.52,.49,.006,.31,0x382729,.12*i)
  }
  const chart=plane(g,.12,.901,.39,.46,.34,new T.MeshStandardMaterial({map:canvas(256,180,ctx=>{
    ctx.fillStyle='#ceb88f';ctx.fillRect(0,0,256,180)
    for(let i=0;i<150;i++){
      ctx.fillStyle=i%9?'#755d3c':'#974733';ctx.fillRect(15+~~(r()*16)*13,18+~~(r()*18)*8,8,3)
    }
    ctx.strokeStyle='#793320';ctx.lineWidth=3;ctx.strokeRect(10,10,236,160)
  },true)}))
  chart.rotation.set(-pi/2,0,.28)
  box(g,.096,.917,.54,.31,.021,.021,brass,.35)
  for(let i=0;i<4;i++)box(g,-.26+i*.18,.92,.825,.15,.068,.18,0x784430)
  batch(g)
  const z=actor(house,'officer',0,-1.035,0,-.032,1.34,1.837)
  const c=actor(house,'dealer',1,1.03,0,-.048,-1.33,1.755)
  pool(house,-1.04,.003,0,1.6,1.04);pool(house,1.03,.003,0,1.6,1.04)
  const tray=group(house,0,.9,0)
  box(tray,0,.027,0,1.25,.054,.54,ebony)
  box(tray,0,.055,0,1.17,.021,.474,0x7d2821)
  for(let k of [-1,1]){
    box(tray,0,.059,k*.264,1.25,.026,.021,brass)
    box(tray,k*.621,.055,0,.021,.042,.54,brass)
  }
  const specimens=[]
  for(let i=0;i<3;i++){
    specimens.push(rock(tray,.139+i*.008,(i-1)*.381,.181,0,[0,1,2][i],7))
    pool(tray,(i-1)*.381,.068,0,.472,.37)
  }
  const cups=cupArt(),porcelain=voxelMaterial({roughness:.24})
  const tea=mesh(house,cups,porcelain),other=mesh(house,cups,porcelain,.56,.973,.47)
  const handTea=mesh(z.anchors.handR,cups,porcelain,0,0,0);handTea.scale.setScalar(32/1.837)
  const saucer=box(house,-.46,.908,.35,.253,.015,.24,ebony)
  const teaShadow=pool(house,-.46,.918,.35,.33,.28)
  const steam=Array.from({length:18},(_,i)=>glow(house,0xf6ebd5,0,0,0,.12,.13,.08,false))
  const dust=flecks(house,286,.006,0xffdfa9,true)
  const dustPos=Array.from({length:286},()=>[r()*6-3,r()*3,r()*5-3,r()])
  const act=t=>{
    const u=t>220?65:t
    const q=sin(u*1.8)
    const presenting=hump(u,17,18.3,18.56,20.8)
    const bigSmile=hump(u,42.8,44,45.5,46.97)
    const offer=hump(u,46.73,47.93,49,51.31)
    const touch=hump(u,51.55,53.07,54.61,55.89)
    const point=hump(u,31,33,35,36.24)
    const tilt=hump(u,49,50.37,57,58.39)
    const cupLift=hump(u,37.13,39.84,42.42,45.16)
    const nod=hump(u,23.98,24.41,24.53,25)+hump(u,59.23,59.62,60,60.4)
    const dry=hump(u,60.5,61.7,64.29,65.5)
    const zLook=hump(u,36.88,38,41,42)+hump(u,46.6,47.9,57,58)+hump(u,64,65.38,67.17,70)
    const liftAngle=-.22-1.53*cupLift
    z.perform(t,{...idle(u),neck:[.012+.29*zLook+.201*nod+.017*q,-.094-.19*cupLift+.052*sin(u),-.029*nod],
      hips:[.043*zLook,-.017,.012],armR:[liftAngle,.013,-.048],armL:[-.19-.29*tilt,.01,.07]},'章北海',u<45.9?'smile':'rest')
    c.perform(t,{...idle(u),neck:[-.073+.36*tilt+.27*dry-.11*bigSmile+.042*q,-.018+.78*point+q*.064,.04*sin(u*.82)+dry*.1],
      hips:[.068*tilt+.142*presenting+.1*offer,-.08+.19*point,.019*q],
      armR:[-.26-.69*offer-.948*presenting-.97*touch-.47*bigSmile-.31*dry,-.11,.07+.21*offer+.18*presenting+.31*touch-.81*bigSmile],
      armL:[-.28-.42*dry-.58*offer-1.45*point,-.04,.081+.42*point+.18*dry]},'收藏家',bigSmile>.2||u<37||dry>.3?'smile':'rest')
    tray.visible=u>=46.8||t>221
    tray.position.x=.73*(1-s(u,46.75,48.58))
    const held=u>=38.43&&u<43.91
    tea.visible=!held;handTea.visible=held
    handTea.position.set(0,1.45,1.27)
    handTea.rotation.x=-pi/2-liftAngle
    const drop=1-s(u,17.33,18.39)
    tea.position.set(-.46+.28*drop,.989,.35-.075*drop)
    saucer.position.set(tea.position.x,.908,tea.position.z);teaShadow.position.set(tea.position.x,.918,tea.position.z)
    if(held)handTea.getWorldPosition(tea.position)
    steam.forEach((o,i)=>{
      const pc=(i/steam.length+u*.42)%1
      o.position.copy(tea.position);o.position.y+=.065+pc*.43
      o.position.x+=.043*sin(pc*5+u*2)+.022*sin(i*9)
      o.position.z+=.033*cos(pc*4+i)
      o.scale.set(.11+.13*pc,.17+.19*pc,1)
      o.material.opacity=sin(pc*pi)*(.075+.067*(1-s(u,19,24)))
    })
    dustPos.forEach(([x,y,z,k],i)=>dust.dot(i,x+.15*sin(u*.4+i),y+.17*sin(u*.69+i),z,.23+k,k+u))
    dust.material.opacity=.37;dust.commit()
  }
  return {house,act}
}
export function houseShots(shots){
  shots.push(courtyard())
  const room=museum()
  const take=(start,name,run)=>shots.push([start,name,room.house,(t,u,l)=>{room.act(t);run(t,u,l)}])
  take(17,'杯中',(t,u)=>{
    const k=1-s(t,17.33,18.39),x=-.46+.28*k,y=.989,z=.35-.075*k
    frame([x+.253-u*.31,y+.32-u*.155,z+.53+u*.24],[x,y+.049,z],31-u*3,.044-u*.068,1.3)
  })
  take(21,'一眼',(t,u)=>track(u,[-.61,1.32,3.48],[.34,1.55,3.05],[0,1.28,0],[0,1.28,0],34,32,0,0,.39))
  take(27,'老兵',(t,u)=>track(u,[-1.47,1.66,.64],[-1.19,1.6,.78],[.81,1.39,-.06],[.9,1.474,-.035],25,24,.015,0,.74))
  take(32,'异星',(t,u)=>track(u,[1.66,1.46,1.35],[2.51,1.55,.14],[3.48,1.546,-.625],[3.48,1.506,-.19],38,34,-.04,-.01,.62))
  take(37,'大陨石',(t,u)=>track(u,[1.02,1.46,.82],[.43,1.47,.97],[-.96,1.47,0],[-.87,1.447,.1],28,32,-.01,.027,.79))
  take(41,'举杯',(t,u)=>track(u,[.21,1.62,1.06],[.49,1.77,.81],[-.67,1.49,.22],[-.59,1.418,.293],24,24,.06,.03,.82))
  take(43.36,'还价',(t,u)=>track(u,[-.25,1.35,.86],[-.61,1.49,.81],[1.06,1.442,0],[.99,1.38,-.02],29,31,-.04,.01,.65))
  take(47,'三块',(t,u)=>{
    track(u,[.48,2.34,.82],[-.29,1.58,1.17],[.355,1.025,0],[0,1.043,0],32,31,-.079,.01,.72)
  })
  take(52,'沙漠',(t,u)=>{
    track(u,[-.82,1.226,.635],[-.54,1.464,.61],[.07,1.104,.04],[.238,1.081,-.07],24,29,.057,-.015,.98)
  })
  take(56,'开价',(t,u)=>track(u,[-1.57,1.65,.66],[-1.36,1.71,.59],[.78,1.41,0],[.92,1.441,-.04],27,25,-.012,.02,.78))
  take(59.38,'成交',(t,u)=>track(u,[.24,1.59,.45],[.21,1.62,.41],[-1,1.556,0],[-1,1.556,0],33,32,.01,0,.68))
  take(61.42,'迟疑',(t,u)=>track(u,[-.15,1.42,.79],[.14,1.55,.93],[1,1.452,-.02],[.99,1.463,-.01],32,34,0,.03,.52))
  take(65,'礼物',(t,u)=>{
    track(u,[.54,1.19,1.29],[.21,1.54,.55],[-.97,1.38,.07],[-.96,1.599,-.034],28,27,.048,.003,.94)
    lens.fade=s(t,71.23,72)
  })
  take(221.5,'余温',(t,u)=>{
    track(u,[-.5,1.42,3.64],[.16,1.52,4.41],[0,1.235,0],[0,1.21,0],31,31,0,0,.3)
    lens.fade=1-s(t,221.5,222.6)
  })
}
