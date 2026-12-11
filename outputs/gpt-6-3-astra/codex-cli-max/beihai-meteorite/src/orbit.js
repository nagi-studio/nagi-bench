import {T,v,pi,tau,sin,cos,s,mix,min,max,sat,ramp,abs,exp,pow,hump,group,mesh,box,mat,lit,rng,hemi,sun,lamp,glow,batch,set,label,flecks} from './art.js'
import {sky,wheel,traffic} from './universe.js'
import {frame,track,lens} from './optics.js'
import {actor,drift,lerpPose,silhouette} from './cast.js'

const flickers=[167.2,167.67,168.08,168.59,169.28,169.65,170.15,170.83,171.28,171.76,172.44,172.9,173.37]
export const shivers=flickers.slice(0,7)
const pulse=t=>flickers.reduce((z,n)=>z+exp(-abs(t-n)*13),0)
function port(p){
  const root=group(p,0,1.35,-7.15),build=group(root)
  const c=mat(0x657790,.55,.48),dark=mat(0x273647,.67,.48),pale=mat(0xc1cec9,.56,.33),gold=mat(0xde8531,.44,.38)
  const light=lit(0xb0ecff,2.8)
  box(build,0,0,-1.15,45,27,1.25,dark)
  box(build,0,0,-.5,6.7,6.7,.15,lit(0x050a11))
  for(let k of [-1,1]){
    for(let i=0;i<9;i++){
      let x=k*(4.2+i*2.52)
      for(let j=-4;j<=4;j++){
        const y=j*3.22
        box(build,x,y,-.18,2.48,3.16,.48,c)
        box(build,x,y+.12,.076,2.07,2.55,.086,(i+j)%4===0?pale:c)
        box(build,x,y-1.07,.143,1.66,.15,.12,dark)
        if(j%2===0){
          box(build,x-.12,y+.33,.16,1.37,.48,.11,dark)
          box(build,x-.12,y+.34,.24,1.27,.126,.06,light)
        }
      }
    }
    for(let j=0;j<5;j++)box(build,0,k*(4+j*2.06),-.176,5.86,2.02,.51,c)
    box(build,k*5.64,0,.25,.26,20,.5,gold)
    box(build,k*5.93,0,.32,.17,20,.43,dark)
    box(build,k*3.86,0,.35,1.25,4.32,.42,dark)
    for(let j=-3;j<=3;j++)box(build,k*3.86,j*.56,.567,.55,.16,.05,pale)
    box(build,k*3.86,0,.659,.25,2.85,.16,light)
  }
  for(let i=0;i<32;i++){
    const b=group(build);b.rotation.z=tau*i/32
    box(b,0,2.98,.23,.645,.64,.89,dark)
    box(b,0,3.21,.55,.65,.26,.52,i%4===0?gold:pale)
    box(b,0,2.86,.8,.61,.2,.24,c)
    box(b,0,2.66,.73,.582,.12,.16,i%4?light:dark)
    if(i%4===0)box(b,0,3.01,1,.315,.49,.4,gold)
  }
  box(build,0,4.23,.13,5.4,1,.18,dark)
  label(root,0,4.25,.24,4.66,.71,'黄 河　／　H H – 0 7','#d6e6eb')
  const lights=box(root,0,3.5,1,.91,.22,.24,light),led=glow(root,0xff6413,0,3.5,1.21,3,2)
  const doors=[-1,1].map(k=>{
    const g=group(root)
    box(g,0,0,.13,2.98,6,.43,c)
    box(g,-k*1.28,0,.396,.28,5.75,.12,gold)
    for(let i=0;i<9;i++)box(g,k*.12,(i-4)*.615,.372,2.18,.54,.083,i===4?dark:pale)
    box(g,k*.22,0,.439,1.81,.11,.065,light)
    return batch(g)
  })
  batch(build)
  return {root,animate(t){
    const green=t>=126.2&&t<180
    lights.material=green?lit(0x50ff8f,3.5):lit(0xff4824,3.5)
    led.material.color.copy(lights.material.color);led.material.opacity=.35+.2*cos(t*9)
    doors.forEach((o,i)=>o.position.x=(i===0?-1:1)*(1.498+3*s(t,126.72,129.55)))
  }}
}
// Gas billows near the leak. Further out it resolves into a stream of tiny crystals.
function jet(p,count,c,scale,seed,red=false){
  const g=group(p),random=rng(seed)
  const fine=flecks(g,count,.026*scale,c,true)
  const params=Array.from({length:count},()=>[random(),random()*tau,random(),random()])
  const billow=Array.from({length:red?0:12},()=>glow(g,c,0,0,0,1,1,.16,false))
  return (time,power,x,y,z,a,b,d,wide=.39)=>{
    g.visible=power>.004
    if(!g.visible)return
    g.position.set(x,y,z)
    fine.material.opacity=min(.75,power*.82)
    const dir=v(a,b,d),n=dir.clone().normalize(),h=n.clone().cross(v(0,0,1)).normalize(),j=n.clone().cross(h)
    const pt=v()
    for(let i=0;i<count;i++){
      const [o,r,u,m]=params[i],q=(time*(.66+u*.37)+o)%1
      const spread=q*wide*(.26+m)
      pt.copy(dir).multiplyScalar(q).addScaledVector(h,sin(r)*spread).addScaledVector(j,cos(r)*spread)
      fine.dot(i,pt.x,pt.y,pt.z,(.25+m)*(1.22-q)*power,q*7+r,1.4)
      if(i<billow.length){
        const f=billow[i],size=(.45+q*2.5)*wide*2.3
        f.position.copy(pt);f.scale.set(size,size,1)
        f.material.opacity=power*(1-q)*.48
      }
    }
    fine.commit()
  }
}
function debris(p){
  const random=rng(187),bits=flecks(p,145,.018,0xffdfb6,true)
  const points=Array.from({length:145},()=>[random()*52-26,random()*32-16,-random()*39-1,random()])
  return t=>{
    points.forEach(([x,y,z,w],i)=>bits.dot(i,x+sin(i+t*.24)*.82,y+cos(i+t*.32)*.62,z,w*(1+sin(t*1.85+i)*.63)*2.47,w+t*.32,1.6))
    bits.commit()
  }
}
function portrait(p){
  const g=group(p),crew=[]
  const photographer=actor(g,'photo',5,.25,-.12,5.5,pi,1.73)
  const rowSize=[5,7,5]
  for(let row=0;row<3;row++){
    for(let idx=0;idx<rowSize[row];idx++){
      const x=idx-(rowSize[row]-1)/2
      const center=row===0&&abs(x)<1.5
      const f=actor(g,center?'lead':'eva',center?[3,2,4][x+1]:5+(idx*2+row)%3,0,0,0,0,center?1.8:1.66+.11*sin(idx*67))
      crew.push({f,x:x*1.17,y:row*.93,z:-row*1.36,row,idx})
    }
  }
  const leaks=[jet(g,240,0xe1f3ff,1,12),jet(g,290,0xc9e7ff,1.6,42),jet(g,185,0xffffff,1.2,35),jet(g,117,0xff7762,.68,81,true)]
  const puffs=Array.from({length:7},(_,i)=>jet(g,45,0x98d5ff,.52,63+i))
  const mist=Array.from({length:14},(_,i)=>glow(g,0xd1e2ec,0,0,0,2,2,.22,false))
  return {root:g,animate(t,hasCamera){
    const lost=s(t,186.15,191.75)
    photographer.root.visible=hasCamera
    photographer.root.position.set(.55+.22*sin(t*.7),-.13+.08*sin(t*.85),5.28)
    const gesture=hump(t,135.5,136.5,139.6,141.3)
    photographer.root.rotation.set(-.11,pi+.09*sin(t),.09*sin(t*.78))
    photographer.perform(t,{...drift(t),armR:[-1.83,.22,.06],armL:[-.74-gesture*1.26,.09,.27+gesture*.68],neck:[.12,-.06,.04]},'摄影师','rest','clear')
    const burst=s(t,186.18,186.46)
    crew.forEach(({f,x,y,z,row,idx},i)=>{
      let start=128.05+row*1.8+abs(x)*.44
      let travel=s(t,start,start+7.47),adjust=s(t,136+i*.16,142+i*.135)
      const victim=(i>0&&i<4)||i===7||i===8
      const hit=victim?s(t,186.18+.087*i,187.3+.108*i):s(t,187.25+i*.045,189+i*.063)
      const lift=s(t,192.1+(i*7%6)*.32,200.5+(i%4)*1.44)
      const evac=s(t,193+(i%4)*.33,202+(i%4)*1.17)
      const glide=1-s(t,139,146)
      const center=s(t,137,142)
      const j=i*.73+t*.72,aim=x+.025*sin(j*.56)
      f.root.visible=t>start-.1&&evac<.993
      let X=mix(x*.39,aim,travel)+sin(j)*glide*.19+(1-center)*x*.12
      let Y=mix(y*.34,y,travel)+cos(j*.64)*.055+(1-adjust)*(sin(i)*.41-y*.27)
      let Z=mix(-7.52,z,travel)+.1*sin(j*.42)
      const tumble=(i%2?1:-1)
      if(i===1||i===3)X+=tumble*lost*.25
      if(i===2){X+=lost*.58;Y-=lost*.36}
      if(i===9){X-=hit*.7;Y-=hit*.19;Z+=hit*1.64}
      if(i===0||i===4){X-=Math.sign(X)*hit*.52;Y+=hit*.18}
      X+=(!victim&&i>5?tumble*hit*.41:0)
      Y+=hit*(victim?.26*sin(i*3):.45*cos(i))
      f.root.position.set(mix(X,x*.44,lift),mix(Y,y*.35,lift),mix(Z,-8,evac))
      const twist=hit*(victim?tumble*.78:tumble*.37)
      f.root.rotation.set(-.08+glide*.28+cos(j)*.023+hit*(victim?-.48:.15),-x*.048+.09*sin(j)*(glide+.21)+twist*.25+lift*(victim?.53:tumble*pi),sin(j*.84)*(.03+.23*glide)+twist)
      let wave=i===2?hump(t,146.25,148,151.1,154.7):0
      const lean=i===2?hump(t,145,146,150,153):0
      const still={hips:[-.04,.02*sin(j),.03*cos(j)],legR:[-.18-.12*cos(j),0,.08],legL:[-.1-.09*sin(j),0,-.09],
        armR:[-.18-.09*cos(j)-wave*1.94,.035,-.055-wave*(.88+.22*sin(t*6))],
        armL:[-.13-.09*sin(j),-.05,-.11],neck:[.092-.11*lean,.07*cos(j)+.1*lean,.025*sin(j)+lean*.11]}
      const panic={...drift(j),armR:[-1.34+.38*sin(t*3+i),.14,.82],armL:[-1.46,-.1,-1.03+.45*sin(i+t*2)],neck:[.33,-.6*tumble,-.13]}
      const fallen={armL:[-.5,.23,-.89],armR:[-.29,0,.6],legR:[-.2,0,.27],legL:[.17,0,-.18],neck:[.4,.17,.24]}
      let body=lerpPose(drift(j),still,s(t,start+4,145))
      body=lerpPose(body,victim?fallen:panic,hit)
      const visor=t<143.13+((i*3)%7)*.354?'gold':i===2&&t>=186.45?'ice':'clear'
      f.perform(t,body,i===2?'总设计师':'',hit>.3&&!victim?'shock':!victim||t<186.4?'smile':'rest',visor)
    })
    if(t>=198&&t<202){
      const sh=s(t,198,202),touch=s(t,198,200.1)
      crew.forEach(({f},i)=>f.root.visible=i===2||i===9)
      const elder=crew[2].f, rescue=crew[9].f
      elder.root.position.set(-.69+sh*.14,.11,-3.68-sh*1.6)
      elder.root.rotation.set(-.11,.23,-.24+sh*.16)
      elder.perform(t,{armR:[-.12,0,-.45],armL:[-.23,.25,.36],neck:[.28,.11,.21],legL:[.35,0,.21]},'','shut','ice')
      rescue.root.position.set(.92-sh*.43,.12+sh*.22,-3.92-sh*1.6)
      rescue.root.rotation.set(.09,-1.17,.13)
      rescue.perform(t,{neck:[.22,.39,.14],armR:[-1.04-.45*touch,-.11,-.2],armL:[-1.2,-.38,.17],legL:[-.61,0,.1]},'工程师','shock')
    }
    const u=t-186
    for(let i=0;i<puffs.length;i++){
      const person=crew[[0,4,5,6,9,11,14][i]].f.root
      const power=(hump(t,129+i*.39,130+i*.43,134+i*.6,139+i*.46)*.82+hump(t,191+i*.35,193+i*.36,200,203))
      const {x,y,z}=person.position
      puffs[i](t*1.44,power*(1-s(t,197,198)),x,y+.75,z-.24,x*.28,-2.51,t<180?-2.1:3.6,.34)
    }
    const there=(i,y,x=0)=>v(x,y,0).applyEuler(crew[i].f.root.rotation).add(crew[i].f.root.position).toArray()
    leaks[0](u*1.39,burst,...there(2,1.46,.16),3.28,1.34,.56,.64)
    leaks[1](u*1.18,hump(t,186.61,187.28,191,198),...there(7,.82),-1,4,-2,1.68)
    leaks[2](u*1.69,hump(t,186.32,186.55,192,199),...there(1,1.06,-.13),-3.41,-1.3,.96,.53)
    leaks[3](u*.83,hump(t,186.61,186.94,190,193),...there(2,1.53,-.12),1.5,.76,2.4,.35)
    mist.forEach((o,i)=>{
      const a=s(t,178,183.82)
      o.position.set((i%7-3)*.95+(a-.4)*sin(i*3)*1.8,1.06+sin(i*3.88+t*.57)*.89+a*i*.102,1.1+.13*(i%5))
      o.scale.setScalar(1.67+.53*sin(i)+a*1.47)
      o.material.opacity=(hump(t,171,178,179.22,184.14)*.39+hump(t,130,136,140,145)*.22)
      o.visible=o.material.opacity>.001
    })
  }}
}
export function orbitalShots(shots){
  const space=set('同步轨道',0x020513)
  const skybox=sky(),ring=wheel(space),hatch=port(space),flybys=traffic(space),particles=debris(space)
  const cast=portrait(space),zhang=actor(space,'eclipse',0,0,0,0,0,1.86)
  const silhouetteProp=silhouette(zhang)
  const fill=hemi(space,0x9ccfff,0x496589,1.09)
  const rim=sun(space,0xffb168,4.8,[-5,5,-3])
  const bounce=sun(space,0x75b5ff,1.76,[4,1,4])
  const flash=lamp(space,0xffbc62,0,4,0,1.34,.98)
  const flares=group(space)
  const fl=glow(flares,0xff9d47,0,0,0,.94,.81,1),flare=glow(flares,0xffdd96,0,0,0,1.98,.09)
  const exhaust=jet(space,124,0x7dbdfc,.7,453)
  const distant=group(space)
  for(let k=0;k<4;k++){
    box(distant,0,0,0,.02,1.09,.08,lit(0xf6cc97,.58)).rotation.z=k*pi/4
  }
  glow(distant,0xffcf92,0,0,0,1.83,1.83,1.45)
  const shot=(start,name,view,options='')=>shots.push([start,name,space,(t,u,l)=>{
    const p=options.includes('P'),hero=options.includes('Z'),r=options.includes('R'),h=options.includes('H')
    cast.root.visible=p;zhang.root.visible=hero;ring.visible=r;hatch.root.visible=h
    flash.intensity=0;flares.visible=false;
    distant.visible=false
    const grey=options.includes('D')
    rim.intensity=grey?2.3:4.26;fill.intensity=p?1.27:.85;bounce.intensity=p?1.63:1.34
    rim.position.set(-5,4.5,p?1.68:-3);bounce.position.set(4,1,3)
    if(r){
      ring.position.set(0,.2,-26);ring.rotation.set(-.19,.42,-.32+.013*(t>225?185.51:t));ring.scale.setScalar(.92)
    }
    const tp=t<12?179.15+(t-8.45):t>225?185.51:t
    if(p)cast.animate(tp,options.includes('C'))
    if(h)hatch.animate(t)
    exhaust(t,0)
    silhouetteProp.visible=t>=161.8&&t<202
    if(hero){
      const rise=s(t,157.34,166.9),lower=1-s(t,202.75,206.4)
      const kick=pulse(t),w=rise*lower
      const arm=drift(t*.68)
      arm.armR=[-.61-w*.94-kick*.16,.1+w*.14,.18]
      arm.armL=[-.42-w*.71,.01,-.38+w*.24]
      arm.neck=[.17+.15*sin(t*.57)-w*.04,-.16+.17*sin(t*.47),-.04]
      arm.hips=[-.16+rise*.12,-.07,.028*cos(t*.45)]
      zhang.perform(t,arm,'','rest',t<119?'gold':'clear')
      zhang.root.position.set(0,.09*sin(t*.68),-.09*kick)
      zhang.root.rotation.set(.01+.044*sin(t*.37),-.38+.071*sin(t*.48),.11*sin(t*.38))
    }
    flybys(tp);particles(tp)
    let viewSky=view(t,u,l)
    skybox(space,t>225?185.51:t,...(viewSky||[0,0,0]))
  }])
  shot(0,'留影',(t,u)=>{
    track(u,[0,1,5.84],[.59,1.31,4.52],[0,1,0],[.09,1.1,0],34,35,0,-.066,.04)
    zhang.root.position.set(1.46-.13*u,.033+.071*sin(t*.6),0)
    zhang.root.rotation.set(.01,3.87-u*.29,.24-.06*u)
    ring.position.set(-.32,1.65,-18.5);ring.rotation.set(-.31,.62,.38+t*.024);ring.scale.setScalar(.373)
    bounce.intensity=.62;rim.intensity=5.12
    return [.42-u*.07,-.738,1.055,1.77,.1+.27*u,.31]
  },'ZR')
  shot(8,'白雾里的三个人',(t,u)=>{
    track(u,[-.28,1.42,4.86],[.26,1.61,4.1],[0,1.26,0],[0,1.34,0],27,25,.027,-.01,.45)
    lens.flash=s(t,11.72,12)
    return [.94,-.82,1.18,1.7,1.5]
  },'PR')
  shot(104,'天梯',(t,u)=>{
    track(u,[-6,-1.7,16.2],[3.74,3.7,23],[2,-1,-11],[4.02,.37,-12],44,43,-.26,.015,.012)
    ring.position.set(-2,0,-12);ring.rotation.set(-.25,.74,-.7+t*.014)
    ring.scale.setScalar(1.01);lens.fade=1-s(t,104,105)
    return [.76-.14*u,-.63,1.05,1.69,.13+u*.15,.44]
  },'R')
  shot(112,'离群',(t,u)=>{
    track(u,[-1.6,-.16,7.8],[.22,1.65,5.82],[.38,1.1,0],[1.03,1.3,0],39,35,-.04,.08,.09)
    zhang.root.rotation.set(.055,2.65+.12*u,-.24)
    ring.position.set(8,2,-26);ring.rotation.set(.42,-.68,.27+.18*u);ring.scale.setScalar(.38)
    return [-.74,.07,.636,1.05,.59]
  },'ZR')
  shot(119,'父亲',(t,u)=>{
    track(u,[-1.37,1.16,1.72],[-.84,1.69,1.61],[.18,1.54,0],[.1,1.62,0],28,25,.12,.045,.56)
    rim.position.set(-5,2,1)
    return [.91,-.36,.67,1.99,.57]
  },'Z')
  shot(124,'七号气闸',(t,u)=>{
    track(u,[3.52,4.86,5.6],[.27,1.7,4],[0,2.26,-6.7],[0,1.17,-6.87],35,40,-.08,0,.25)
  },'HP')
  shot(130,'出舱',(t,u)=>{
    track(u,[1.72,2.03,-2.32],[4.41,2.31,4.12],[.22,1.37,-6.6],[0,1.4,-.82],44,39,.08,-.075,.29)
  },'HP')
  shot(136,'调度',(t,u)=>{
    track(u,[3.63,2.12,.3],[2.4,1.06,.88],[1.01,1.21,5.44],[.67,1.24,5.3],29,26,.075,.017,.44)
    return [-.68,-.31,.71,1.39,.48]
  },'PC')
  shot(142,'镜面退去',(t,u)=>{
    track(u,[2.54,1.89,8.95],[.72,1.66,7.37],[0,1.76,0],[0,1.65,0],34,29,.06,.01,.14)
    return [.94,-.77,1,1.65,1.5]
  },'PR')
  shot(147.8,'爷爷',(t,u)=>{
    track(u,[-.6,1.41,2.09],[.24,1.56,1.85],[-.26,1.49,.12],[-.065,1.52,.04],31,29,-.024,.041,.77)
    return [.94,-.77,1,1.65,1.5]
  },'PR')
  shot(154,'看得清',(t,u)=>{
    track(u,[1.65,1.44,3.56],[1.4,1.62,3.67],[.47,1.26,5.24],[.41,1.29,5.39],34,32,.02,.05,.7)
    return [-.7,-.31,.71,1.39,.53]
  },'PC')
  shot(157,'开拓者',(t,u)=>{
    track(u,[-4.59,2.11,7],[.22,2.19,8.81],[.33,1.71,0],[-.56,1.49,0],34,30,.045,-.045,.17)
    return [.94,-.77,1,1.65,1.5]
  },'PR')
  shot(161.8,'背光',(t,u)=>{
    track(u,[-3.34,1.31,.86],[-2.34,1.38,.57],[0,1.26,.29],[0,1.359,.387],29,30,.025,-.14,.34)
    zhang.root.rotation.y=-.17
    return [.75,-.22,.78,2.39,.66+u*.31]
  },'Z')
  shot(167,'传导',(t,u)=>{
    const k=pulse(t)
    frame([-.83,1.54-k*.016,1.06],[.005,1.575+.041*sin(t*1.34),0],28-2*u,.04+k*.024,.9)
    flash.position.set(-.62,1.42,.95);flash.intensity=11*k
    rim.intensity=.4;bounce.intensity=.49
    lens.bloom=.55
  },'ZD')
  shot(170.5,'萤火',(t,u)=>{
    frame([0,2,21+u*8],[2,1.53,0],34,-.075+.07*u,.04)
    zhang.root.rotation.y=pi/2-.25
    flares.visible=true;flares.position.set(1.01,1.27,.2)
    const k=pulse(t)
    fl.material.opacity=9*k;flare.material.opacity=4*k
    return [-.86,-.4,.648,1.47,1.53]
  },'ZD')
  shot(174,'沉没',(t,u)=>{
    track(u,[0,1.73,4],[0,1.26,4.5],[.37,1.44,0],[0,1.12,0],32,29,.02,.15,0)
    lens.bloom=.51
    return [.3,-.96,1.428,1.74,-.78+u*2.03,.42]
  })
  shot(179,'等雾散',(t,u)=>{
    track(u,[.07,1.61,5.6],[-.05,1.59,5],[0,1.44,0],[0,1.51,0],32,29,0,0,.32)
    return [.94,-.77,1,1.65,1.5]
  },'PR')
  shot(182.8,'合影',(t,u)=>{
    frame([0,1.91,8.9],[.02,1.94,0],29.2-.65*u,0,.1)
    lens.flash=hump(t,185.49,185.61,185.78,186.15)
    return [.94,-.77,1,1.65,1.5]
  },'PR')
  shot(186,'失压',(t,u,l)=>{
    const a=l<.25?0:exp(-l)*.06
    track(u,[.49,1.59,2.08],[2.36,1.99,2.74],[0,1.52,0],[.62,1.52,0],27,36,-.03+a*sin(l*50),.36,.3)
    lens.flash=1-s(t,185.78,186.15)
    return [.94,-.77,1,1.65,1.5]
  },'PR')
  shot(190,'陨石雨',(t,u)=>{
    track(u,[-3.4,.8,5.89],[-5.64,3.13,6.3],[0,1.63,0],[0,1,-.44],40,42,.42,-.12,.06)
    return [.94,-.77,1,1.65,1.5]
  },'PR')
  shot(193.3,'回撤',(t,u)=>{
    track(u,[.2,3.6,8.1],[1.84,2.16,5.99],[0,1.26,-.59],[0,1.48,-4],42,42,.116,-.236,.09)
    rim.color.setRGB(1.7,1,.6)
    flash.position.set(1.65,1,-3);flash.color.setHex(0xff371d);flash.intensity=13*(.5+.5*cos(t*11))
  },'PH')
  shot(198,'松手',(t,u)=>{
    track(u,[.15,1.52,-.24],[-.14,1.21,-2.55],[.05,1.29,-3.7],[.04,1.42,-5.35],29,26,-.12,-.29,.35)
    lens.fade=s(t,201.6,202.13)
  },'PH')
  shot(202,'归航',(t,u)=>{
    track(u,[.58,1.39,2.4],[1,1.63,3.45],[.16,1.49,0],[.58,1.32,0],30,33,.09,-.04,.44)
    lens.fade=1-s(t,202,202.55)
    zhang.root.rotation.y=-.47+3*s(t,203.62,207.4)
    return [.88,-.41,.93,2.09,1.29]
  },'ZD')
  shot(207,'三人',(t,u)=>{
    track(u,[-1.67,-.37,5.21],[2.73,1.24,8.47],[0,1,0],[.4,1.41,-1],36,35,.03,.21,.12)
    zhang.root.rotation.set(-.36,pi-.32,-.31)
    zhang.root.position.set(.57*u,.25+u*u*2,-u*u*6.7)
    const {x,y,z}=zhang.root.position
    exhaust(t*2,hump(t,207.21,207.77,213.9,215.01),x-.4,y+.81,z+.24,-.77,-1.68,2.84,.22)
    ring.position.set(-8,-1,-21);ring.rotation.set(.46,-.73,t*.024);ring.scale.setScalar(.47)
    return [-.39,-1.21,1.494,1.9,1.49]
  },'ZR')
  shot(215,'彼岸',(t,u)=>{
    frame([0,.6,8+u*2],[0,.8,0],36,.04-u*.14,.06)
    distant.visible=true;distant.position.set(5.5,3.1,-9);distant.scale.setScalar(.28)
    zhang.root.rotation.set(-.16,pi-.8,-.67)
    zhang.root.position.set(-.8+1.45*u,1.81*u,-u*19)
    lens.fade=s(t,220.75,221.5)
    return [-1.07,-.25,.84,1.57,1.6]
  },'ZD')
  shot(226,'定格',(t,u)=>{
    frame([0,1.91,8.9],[.02,1.94,0],28.55-u*4,0,.12)
    lens.flash=.35*(1-s(t,226,226.86));lens.print=.69+s(t,228,233)*.3
    lens.fade=s(t,232.2,234.1)
    return [.94,-.77,1,1.65,1.5]
  },'PR')
  shot(234,'片尾',()=>{frame([0,1,4],[0,1,0]);lens.fade=1})
  const reset=()=>{flash.color.setHex(0xffbc62);rim.color.setHex(0xffb168)}
  for(const q of shots.filter(q=>q[2]===space)){const run=q[3];q[3]=(...args)=>{reset();run(...args)}}
}
