import {T,pi,tau,cos,sin,pow,abs,exp,max,min,floor,s,sat,rng,ramp,hump,mix,group,mesh,box,plane,mat,lit,canvas,grid,glow,sun,hemi,lamp,pool,label,batch,set,flecks,rock} from './art.js'
import {actor,idle,lerpPose,silhouette} from './cast.js'
import {houseShots} from './house.js'
import {lens,frame,track} from './optics.js'
const dark=mat(0x172531,.61,.29),grey=mat(0x445563,.64,.39),alloy=mat(0x9ba6a9,.48,.47),rust=mat(0xb85822,.61,.23)
const strip=lit(0xb2eeff,3.35),signal=lit(0xfa6525,2.32)
function workshop(shots){
  const shop=set('模型车间',0x08171f,.062),rig=group(shop)
  const r=rng(1381)
  hemi(shop,0x739ab4,0x25354a,.83)
  sun(shop,0xb1eaff,1.74,[-3,7,-5],[0,0,0],5.6)
  lamp(shop,0x52c9ff,7.76,5.21,.24,2.2,.24)
  lamp(shop,0x23adbb,6.11,5,-2.3,2.61,-3.2)
  const sparkLight=lamp(shop,0xff7821,0,2.91,-.32,1.41,.54)
  box(rig,0,-.08,0,24,.157,14,dark)
  for(let j=-6;j<=6;j++){
    box(rig,j*1.55,0,0,.043,.021,14,grey)
    box(rig,0,0,j*1.55,24,.021,.045,grey)
    box(rig,j*1.55,2.62,-4,1.5,5.28,.18,0x28404b)
    box(rig,j*1.55,2.73,-3.88,1.19,3.66,.13,dark)
    box(rig,j*1.55,3.65,-3.76,.92,.264,.1,j%3?lit(0x5fa5bc,.7):strip)
    for(let i=-1;i<=1;i++){
      box(rig,j*1.55+i*.321,2.31,-3.7,.081,1.9,.174,grey)
      box(rig,j*1.55+i*.32,1.48,-3.59,.174,.061,.16,rust)
    }
    box(rig,j*1.55,4.91,0,.21,.32,12,grey)
    box(rig,j*1.55,4.73,-1.05,.126,.066,2.6,j%2===0?strip:grey)
  }
  for(let k of [-1,1]){
    box(rig,k*2.71,2.35,-.74,.3,4.7,.46,grey)
    box(rig,k*2.71,2.37,-.455,.104,4.7,.178,dark)
    box(rig,k*2.71,2.3,-.32,.034,1.27,.132,strip)
    for(let j=0;j<5;j++){
      box(rig,k*4.1,.55+j*.114,-.48,2.16,.11,1.4,j%2?grey:dark)
      box(rig,k*4.1,.55+j*.114,.23,.26,.072,.11,alloy)
      box(rig,k*3.48,.11,.03,.11,2,.06,dark)
    }
    box(rig,k*4.21,1.76,-.32,1.76,1.32,.32,grey)
    box(rig,k*4.21,1.76,-.142,1.61,1.04,.07,lit(0x0a303c))
    for(let i=0;i<13;i++)box(rig,k*4.21,1.33+.066*i,-.09,1.23*r(),.019,.06,i%3?lit(0x398792):strip)
    box(rig,k*1.96,.014,0,.031,.01,10,rust)
  }
  // Machine enclosure and suspended carriage.
  box(rig,-.25,.56,0,2.57,1.118,1.39,grey)
  box(rig,-.25,.58,.7,2.31,.91,.13,dark)
  for(let i=0;i<15;i++){
    box(rig,-1.26+.14*i,.65,.78,.063,.51,.052,grey)
    box(rig,-1.26+.14*i,1.069,.72,.077,.05,.03,rust).rotation.z=-.46
  }
  for(let k of [-1,1]){
    box(rig,k*1.09-.25,1.79,-.21,.2,1.83,.85,alloy)
    box(rig,k*1.09-.25,1.79,.27,.26,1.65,.11,dark)
    box(rig,k*1.09-.25,1.83,.33,.077,1.56,.05,rust)
    box(rig,k*.826-.25,1.99,-.52,.069,1.51,.072,strip)
  }
  box(rig,-.25,2.658,-.04,2.66,.42,1.25,dark)
  box(rig,-.25,2.506,.58,2.31,.038,.044,strip)
  box(rig,-.25,2.389,-.05,2.04,.105,.184,alloy)
  box(rig,-.25,1.755,-.61,2,1.34,.158,grey)
  for(let j=0;j<10;j++){
    box(rig,-.25,1.26+j*.118,-.5,1.88,.063,.14,dark)
    box(rig,-.25,1.132,-.46+j*.119,2.12,.052,.061,alloy)
  }
  box(rig,-.25,1.22,.14,.79,.14,.62,dark)
  box(rig,-.25,1.294,.14,.66,.081,.48,alloy)
  box(rig,.99,1.71,.47,.56,.91,.34,grey)
  box(rig,.99,1.84,.649,.46,.46,.031,lit(0x002f39))
  for(let i=0;i<6;i++)box(rig,.948,1.697+i*.057,.667,r()*.35,.019,.019,i===2?signal:strip)
  for(let i=-1;i<=1;i++)box(rig,.99+i*.123,1.46,.66,.081,.08,.06,i?alloy:signal)
  label(shop,-.24,2.681,.594,1.91,.192,'模型研究室   /   FAB   06','#9dc9ca')
  batch(rig)
  const f=actor(shop,'work',0,1.004,0,1.51,pi+.09)
  const object=rock(shop,.197,-.25,1.483,.158,1,8)
  const head=group(shop,-.25,2.27,.23)
  box(head,0,.123,0,.54,.19,.58,grey)
  box(head,0,-.11,0,.328,.41,.37,alloy)
  box(head,0,-.272,0,.393,.116,.44,dark)
  box(head,0,-.347,0,.23,.086,.242,rust)
  box(head,0,-.471,0,.134,.207,.123,alloy)
  box(head,0,-.556,0,.097,.115,.082,dark)
  const light=glow(shop,0xff912a,-.25,1.601,.33,.76,.87)
  const hot=glow(shop,0xffef97,-.25,1.601,.33,.27,.28)
  const sparks=flecks(shop,217,.008,0xffbd52,true)
  const data=Array.from({length:217},()=>[r(),r()*2-1,r(),r(),r()])
  const take=(a,name,run)=>shots.push([a,name,shop,(t,u,l)=>{
    const active=hump(t,75.95,76.22,81.46,81.96)
    const x=-.251+.077*sin(t*4)
    head.position.set(x,2.377-s(t,74.82,76.11)*.17+.011*cos(t*16),.228)
    light.position.x=hot.position.x=x
    object.rotation.y=1.84+max(0,t-75.31)*6.1
    f.perform(t,{...idle(t),hips:[.06,.14,.026],neck:[.27,.27+.22*s(t,75,76.5),0],armR:[-.38,0,-.085],armL:[-.74-.83*hump(t,73.61,74.34,75.1,75.92),0,-.035]})
    let flicker=active*(.8+.24*sin(43*t)+.12*sin(t*99))
    sparkLight.intensity=flicker*2.36;light.material.opacity=flicker*1.21;hot.material.opacity=flicker*3.39
    sparks.visible=active>0
    if(active>0){
      data.forEach(([o,a,b,c,d],i)=>{
        let q=(o+t*(1.12+b*2.16))%1
        sparks.dot(i,x+a*q*(.25+c),1.596+q*b*.48-1.26*q*q,.233+q*d*.864,(1-q)*active*(.4+c),a*1.47+q*1.69,1+d*7)
      })
      sparks.commit()
    }
    run(t,u,l)
  }])
  take(72,'下班以后',(t,u)=>{
    track(u,[4.61,2.95,5.62],[2.91,2.03,4.26],[.38,1.377,.47],[.12,1.5,.61],36,34,-.062,.018,.35)
    lens.fade=1-s(t,72,72.7)
  })
  take(77,'金属雨',(t,u)=>{
    track(u,[-.81,1.923,1.21],[-.36,1.518,.933],[-.25,1.532,.193],[-.25,1.545,.247],28,27,.089,-.042,.93)
    lens.bloom=.45
  })
  take(80.14,'灼痕',(t,u)=>{
    track(u,[-.731,1.42,.576],[-.609,1.58,.74],[-.217,1.58,.255],[-.23,1.578,.26],24,22,.037,-.137,.81)
    lens.flash=s(t,81.6,81.97)*.46
  })
}
function conference(shots){
  const p=set('听证会',0x131b24,.037),g=group(p),r=rng(675)
  hemi(p,0xbcd6ed,0x876758,1.24)
  sun(p,0xffe1af,2.07,[-1.8,4.5,4])
  sun(p,0x85cfff,2.66,[.5,4,-4])
  box(g,0,0,0,18,.3,10,dark)
  box(g,0,2.3,-3.1,17,6,.4,dark)
  const screen=canvas(1536,640,(ctx,w,h)=>{
    ctx.fillStyle='#133444';ctx.fillRect(0,0,w,h)
    for(let i=0;i<94;i++){
      ctx.fillStyle='#8bbecc16';ctx.fillRect(i*19,0,1,h);ctx.fillRect(0,i*19,w,1)
      ctx.fillStyle='#b4ecf6';ctx.fillRect(r()*w,r()*h,2,2)
    }
    ctx.lineWidth=2
    for(let i=0;i<9;i++){
      ctx.strokeStyle='#90bbc555';ctx.beginPath();ctx.ellipse(732,595,68+i*146,49+i*56,-.17,0,tau);ctx.stroke()
    }
    ctx.fillStyle='#f6db9a';ctx.fillRect(280,92,92,7)
    ctx.fillStyle='#e0e7df';ctx.font='bold 62px sans-serif';ctx.fillText('星 际 航 行   /   推 进 技 术 听 证 会',280,201)
    ctx.fillStyle='#95bdcf';ctx.font='22px monospace';ctx.fillText('I N T E R S T E L L A R    F L I G H T     •     P R O P U L S I O N     /     0 6',283,259)
    ctx.fillStyle='#e8ae5c';ctx.fillRect(238,454,7,7);ctx.fillRect(1178,418,7,7)
  })
  plane(p,0,2.1,-2.82,11.42,4.76,new T.MeshBasicMaterial({map:screen}))
  for(let k of [-1,1])for(let i=0;i<6;i++)box(g,k*(5.57+.27*i),2.33,-2.5,.14,4.84,.2,i===0?strip:grey)
  const walnut=mat(0x683724,.57,.19)
  box(g,0,.515,.65,8.78,1.07,1.03,walnut)
  box(g,0,1.028,.631,8.91,.101,1.16,0xb57a4a)
  box(g,0,.85,1.174,8.79,.067,.035,0xc89c5b)
  box(g,0,.494,1.154,8.49,.488,.089,dark)
  const leaders=[-1,0,1].map((k,i)=>{
    const x=k*1.72
    box(g,x,1.32,-.374,1.09,.922,.297,dark)
    box(g,x,1.772,-.354,.99,.109,.296,grey)
    box(g,x,1.2,.96,.751,.238,.064,0x22232b)
    label(p,x,1.197,.997,.689,.145,'总 设 计 师','#f9d197')
    box(g,x+.39,1.1,.59,.19,.045,.2,dark)
    box(g,x+.39,1.207,.51,.024,.262,.034,dark).rotation.x=-.61
    box(g,x+.39,1.339,.405,.082,.088,.115,0x171f25)
    box(g,x+.39,1.359,.474,.03,.031,.036,signal)
    box(g,x-.32,1.105,.531,.573,.044,.34,0xfcf1df,.12)
    return actor(p,'formal',[3,2,4][i],x,.18,0,-.12*k,1.77)
  })
  batch(g)
  for(const [start,id] of [[82,'三位总师'],[86.38,'归家']])shots.push([start,id,p,(t,u)=>{
    leaders.forEach((f,i)=>{
      const pause=hump(t,85.33,86.22,86.56,87.42)
      const gesture=hump(t,86.59,87.81,88.6,90.5)
      const focus=i===1
      f.perform(t,{...idle(t),neck:[.053+.021*cos(t*3)+(focus?pause*.21:i*.09),focus?.164*sin(t*.52):(.24+s(t,84,88)*.27)*(1-i),.017*cos(t*2)],hips:[.071,0,-.013],
        armR:[-1.04-(focus?.53*gesture:0),.04,-.097],armL:[-1.14,-.01,.08]},focus?'总设计师':'')
    })
    if(start===82){
      track(u,[-.56,1.4,6.85],[0,1.55,6.1],[0,1.995,0],[0,1.88,0],31,32,0,0,.1)
      lens.flash=.47*(1-s(t,82,82.29))
    }else track(u,[1.06,1.52,2.25],[.49,1.801,1.83],[.05,1.644,.16],[.048,1.701,.061],26,24,-.019,0,.61)
  }])
}
export const basementShots=[95.56,96.34,97.09]
function basement(shots){
  const p=set('地下室',0x0c151d,.068),g=group(p),r=rng(5071)
  hemi(p,0x8db8d5,0x443b38,.36)
  const cold=lamp(p,0x90deff,5.3,5.8,.74,2.5,-.3)
  lamp(p,0xff5826,3.41,4,-1.95,1.66,1.2)
  const glare=lamp(p,0xff9d40,0,8,0,1.49,.51)
  const wall=mat(0x4c5759),black=mat(0x1f2427)
  box(g,0,-.07,0,9,.135,9,black)
  for(let k of [-1,1]){
    box(g,k*3.39,1.46,0,.17,3,8,black)
    for(let j=0;j<14;j++){
      box(g,0,j*.203,k*3.33,7,.193,.17,j%3?wall:0x38434a)
      for(let i=-4;i<=4;i++)box(g,i*.92+(j%2)*.46,j*.203,k*3.23,.033,.204,.033,black)
    }
    for(let i=0;i<5;i++){
      box(g,k*2.77,2.072+i*.151,0,.13,.135,6.46,i===0?rust:grey)
      box(g,k*(2.93-i*.19),1.46,2.842,.131,2.91,.136,i===2?rust:dark)
    }
    for(let j=-2;j<=2;j++)box(g,k*3.01,1.402,1.1*j,.42,2.88,.12,grey)
    box(g,k*2.89,1.66,-.35,.63,.56,1.23,dark)
  }
  box(g,0,2.9,0,8,.24,8,wall)
  for(let j=-1;j<=1;j++){
    box(g,0,2.64,j*1.84,1.36,.093,.42,dark)
    for(let k of [-1,1])box(g,0,2.579,j*1.84+k*.14,1.24,.06,.04,j===0?strip:grey)
  }
  box(g,-2.7,1.82,1.28,.67,.53,.26,dark)
  box(g,-2.51,1.92,1.29,.46,.12,.31,signal)
  glow(g,0xff6725,-2.159,1.93,1.331,1.33,1.13,.57)
  for(let k of [-1,1]){
    box(g,k*.91,.473,2.536,.17,.936,.64,dark)
    box(g,k*.91,.454,2.52,.14,.112,.73,rust)
  }
  box(g,0,.848,2.56,2.03,.115,.784,grey)
  const cloth=mat(0x96968a),stitch=mat(0x767562)
  const bundle=group(p,0,.897,2.62)
  for(let i=0;i<11;i++){
    const w=.86+.088*sin(i*.41)
    box(bundle,0,i*.094,0,w,.098,.54+sin(i*.67)*.025,i%4?cloth:stitch)
  }
  for(let k of [-1,1]){
    box(bundle,k*.29,.45,-.292,.066,1.062,.076,0x534030)
    box(bundle,k*.29,.96,0,.066,.06,.65,0x534030)
    box(bundle,k*.29,.35,-.34,.103,.12,.02,grey)
  }
  batch(bundle);batch(g)
  const z=actor(p,'work',0,-.05,0,-1.199,-.08)
  const prop=silhouette(z)
  const flare=glow(p,0xffb052,-.31,1.298,-.15,1.82,1.76,0)
  const marks=[],bursts=[]
  for(let i=0;i<3;i++){
    const x=[-.154,.119,.04][i],y=[1.537,1.473,1.228][i]
    const mark=group(p,x,y,2.328)
    rock(mark,.034,0,0,0,0,3)
    box(mark,.01,.007,-.021,.066,.033,.022,black)
    marks.push(mark)
    const dust=flecks(p,63,.014,0xf6e6c3)
    const plume=glow(p,0xd4ccc1,x,y,2.18,.57,.58,.37,false)
    const params=Array.from({length:63},()=>[r()*2-1,r(),r(),r()])
    bursts.push(q=>{
      dust.visible=plume.visible=q>=0&&q<1.6
      if(!dust.visible)return
      params.forEach(([a,b,c,d],j)=>dust.dot(j,x+a*q*.84,y+(b-.1)*q*1.55-1.74*q*q,2.29-q*d*1.6,d+c,3*q+a,1.32))
      dust.commit()
      dust.material.opacity=.76*(1-s(q,.2,1.15))
      plume.scale.setScalar(.22+q*1.15);plume.position.y=y+.36*q;plume.material.opacity=.67*(1-s(q,0,1.46))
    })
  }
  const fog=Array.from({length:8},(_,i)=>glow(p,0x92b7c4,-.12,1.31,-.16,.4,.34,0,false))
  function take(start,id,run){
    shots.push([start,id,p,(t,u,l)=>{
      let power=0
      basementShots.forEach((at,i)=>{
        power+=exp(-abs(at-t)*19)
        const q=t-at-.041
        marks[i].visible=q>=0;bursts[i](q)
      })
      const lift=hump(t,92.04,94.5,97.53,100.96)
      cold.intensity=5.85+sin(t*57)*.25+sin(t*48)*.31
      glare.intensity=power*42;flare.material.opacity=power*2.47
      z.perform(t,{...idle(t),neck:[.23-.158*lift+.044*s(t,99.15,100.49),-.03-.1*lift,.014],armR:[-.44-lift*1.14-.13*power,.14,.04],armL:[-.37-.57*lift,0,-.09],hips:[.048,-.11,.012]})
      fog.forEach((o,i)=>{
        const a=s(t,95.5+i*.21,99.5+i*.26)
        o.position.set(-.328+.184*cos(t+i),1.31+a*.73+i*.015,-.136-.14*i)
        o.scale.setScalar(.6+.66*a)
        o.material.opacity=hump(t,95.48+i*.16,96.81+i*.152,99+.15*i,103+i*.28)*(.127-.009*i)
      })
      run(t,u,l,power)
    }])
  }
  take(91,'灯管',(t,u)=>{
    track(u,[2.61,1.86,2.03],[2.41,1.45,.85],[.1,1.413,-.86],[-.14,1.3,-.764],33,31,-.115,-.051,.45)
  })
  take(94.33,'回声',(t,u,l,k)=>{
    track(u,[1.14,1.41,-2.63],[.59,1.46,-2.34],[0,1.34,1.39],[0,1.34,1.99],32,30,.05,.011+k*.08,.48)
    lens.flash=k*.59
  })
  take(96.02,'白布',(t,u,l,k)=>{
    frame([.48-.63*u,1.38+k*.08,.74+u*.13],[0,1.398,2.42],33,.026*sin(t)+k*.08,.57)
    lens.flash=k*.6
  })
  take(99,'耳鸣',(t,u)=>{
    track(u,[-.99,1.324,.387],[-.416,1.69,.071],[-.09,1.436,-1.05],[-.035,1.539,-1.072],29,26,-.041,0,.53)
    lens.fade=s(t,102.7,103.97)
  })
}
export function groundShots(shots){
  houseShots(shots)
  workshop(shots)
  conference(shots)
  basement(shots)
}
