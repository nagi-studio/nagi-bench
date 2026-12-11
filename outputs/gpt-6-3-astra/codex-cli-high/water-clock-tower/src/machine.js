import {jet,pool,surface} from './water.js'
import * as T from 'three'
import {group,mesh,box,cyl,ball,disc,band,ring,rod,rail,polar,bake,extrude,hub,inscription,mat,TAU,
gold,pale,brass,bronze,patina,jade,deep,ink,red,ruby,wood,light,dark,ivory,aqua,foam,lamp} from './art.js'
import {R,H,D,W,N,pitch,liquid,gearRatio,orbit,pins,offset,axle,pivot} from './physics.js'
import {makeStriker} from './striker.js'

export function gear(g,n,z,phase,color){
  const r=.055*n,a=TAU/n, o=group(g,0,0,z)
  o.rotation.z=phase
  const s=new T.Shape()
  for(let i=0;i<n;i++){
    for(const [f,h] of [[-.5,-.113],[-.296,-.113],[-.226,.025],[-.129,.094],[.129,.094],[.226,.025],[.296,-.113]]){
      const u=(i+f)*a
      s[s.curves.length===0&&i===0&&f===-.5?'moveTo':'lineTo']((r+h)*Math.cos(u),(r+h)*Math.sin(u))
    }
  }
  s.closePath()
  const hole=new T.Path();hole.absarc(0,0,r-.34,0,TAU,true);s.holes.push(hole)
  extrude(o,color,s,.22,.01,28).position.z=-.11
  band(o,bronze,0,0,.113,r-.172,r-.289,.028)
  ring(o,pale,0,0,.14,r-.18,.012)
  ring(o,gold,0,0,.14,r-.305,.018)
  polar(o,n,(p,i)=>{
    disc(p,i%2?gold:pale,r-.23,0,.145,.026,.04,8)
    if(i===0)box(p,red,r-.23,0,.169,.112,.112,.04,.785)
  })
  polar(o,n>20?8:6,p=>{
    box(p,brass,r*.415,0,0,r*.72,.145,.17)
    box(p,color,r*.423,0,.068,r*.7,.098,.065)
    box(p,pale,r*.423,0,.103,r*.67,.024,.008)
    if(n>20){
      for(const k of [-1,1])rail(p,color,[[r*.32,0,0],[r*.55,k*.09,0],[r*.715,k*.25,0]],.048)
    }
  })
  disc(o,bronze,0,0,0,.29,.265)
  hub(o,0,0,.115,.252)
}
function receiver(p){
  // Open cut plane faces the viewer.
  box(p,wood,0,-H/2-.034,0,W+.12,.068,D+.08)
  box(p,dark,0,0,-.51,W,H,.08)
  for(const k of [-1,1]){
    box(p,light,k*(W/2+.03),0,0,.06,H,D+.08)
    box(p,gold,k*(W/2+.03),0,.514,.047,H,.038)
    for(const h of [-.36,.384]){
      box(p,brass,k*(W/2+.033),h,0,.08,.082,D+.13)
      disc(p,pale,k*(W/2+.033),h,.57,.026,.025,8)
    }
    box(p,bronze,0,-H/2,k*.525,W+.15,.1,.066)
    box(p,pale,0,-H/2,k*.564,W+.15,.025,.017)
  }
  box(p,brass,0,-.196,.545,.12,.4,.06)
  disc(p,bronze,0,0,.568,.124,.095)
  disc(p,gold,0,0,.671,.088,.18)
  disc(p,pale,0,0,.772,.062,.026)
}
function makeRim(g){
  for(const z of [-.66,.34]){
    const r=z>0?2.3:3.05
    band(g,wood,0,0,z,r+.16,r-.16,.19,86)
    for(const sign of [-1,1]){
      ring(g,brass,0,0,z+.087,r+sign*.139,.035,96)
      ring(g,gold,0,0,z+.104,r+sign*.098,.009,96)
    }
    polar(g,12,p=>{
      box(p,wood,r/2,0,z,r,.204,.174)
      box(p,light,r/2,0,z+.076,r,.14,.055)
      box(p,brass,r/2,0,z+.104,r,.029,.016)
      for(const t of [.73,r-.29]){
        box(p,bronze,t,0,z,.122,.25,.216)
        box(p,gold,t,0,z+.113,.071,.243,.012)
      }
      disc(p,bronze,r,0,z+.11,.132,.036,8)
      disc(p,pale,r,0,z+.16,.068,.06,8)
      for(const s of [-1,1]){
        box(p,wood,r-.28,s*.287,z-.035,.75,.1,.14,s*.78)
        disc(p,brass,r*Math.cos(.26),s*r*Math.sin(.26),z+.121,.043,.044,8)
      }
    })
  }
  polar(g,N,p=>{
    box(p,bronze,2.49,0,-.01,.143,.286,.99)
    receiver(group(p,R,0,0))
  })
  disc(g,wood,0,0,0,.62,1.04)
  ring(g,gold,0,0,.52,.55,.035)
  disc(g,bronze,0,0,.84,.25,.93)
  gear(g,14,1.27,0,gold)
}
function makeTank(a){
  box(a,deep,5.5,2.45,-.51,2.6,1.46,.16)
  box(a,patina,5.5,1.725,.16,2.7,.13,1.44)
  box(a,pool(2.95,1.16),5.5,2.37,.17,2.49,1.16,1.21)
  box(a,surface,5.5,2.945,.18,2.49,.026,1.212)
  for(const k of [-1,1]){
    const x=5.5+k*1.28
    box(a,patina,x,2.35,.17,.1,1.26,1.4)
    box(a,gold,x,2.35,.89,.05,1.26,.03)
    for(const y of [2.04,2.43,2.82])box(a,pale,x-k*.075,y,.88,.17,.025,.04)
    box(a,brass,x,2.97,.17,.18,.08,1.47)
    box(a,gold,x,3.01,.17,.19,.027,1.48)
    cyl(a,deep,x,-.96,-.58,.116,5.31)
    cyl(a,gold,x,1.54,-.42,.144,.08)
  }
  for(let k=0;k<16;k++){
    const x=4.25+k/6
    box(a,brass,x,1.737,.974,.068,.068,.013,.785)
  }
  for(const k of [-1,1]){
    const x=5.5+k*1.26
    for(let j=0;j<8;j++)box(a,pale,x-k*.057,1.93+j*.131,.887,.092,.014,.021)
    box(a,bronze,x,1.578,.87,.271,.147,.182)
    disc(a,gold,x,1.59,.978,.071,.051,8)
    disc(a,pale,x,1.591,1.019,.031,.03)
    box(a,deep,x,1.726,.28,.233,.165,1.112)
  }
  box(a,bronze,5.5,1.73,.89,2.86,.19,.12)
  box(a,gold,5.5,1.73,.958,2.84,.036,.018)
  rod(a,patina,[4.42,1.78,.57],[3.07,1.78,.92],.14)
  for(let i=0;i<4;i++){
    const k=i*.315
    rod(a,gold,[4.21-k,1.78,.63+k*.26],[4.16-k,1.78,.646+k*.26],.157)
  }
  cyl(a,bronze,R,1.783,.92,.148,.24)
  cyl(a,pale,R,1.674,.92,.169,.06)
  box(a,gold,6.88,2.91,0,.22,.047,.32)
  
  rail(a,patina,[[5.7,4.04,0],[5.7,4.39,0],[5.7,4.56,-.23],[5.7,4.56,-2]],.17)
  cyl(a,gold,5.7,4.085,0,.194,.09)
}
function makeLatch(p,s){
  // The bent left end seats just below a receiver pin.
  const P=[3.99,.45,.695]
  p.position.set(...P)
  const points=[[-1.12,-.574,.00],[-.85,-.574,0],[-.25,-.02,0],[0,0,0],[1.13,0,0]]
  for(let i=0;i<4;i++){
    const [x,y]=points[i],[xx,yy]=points[i+1], angle=Math.atan2(yy-y,xx-x)
    box(p,i===0?pale:gold,(x+xx)/2,(y+yy)/2,0,Math.hypot(xx-x,yy-y)+.04,i===0?.066:.126,.13,angle)
    if(i)box(p,bronze,(x+xx)/2,(y+yy)/2,.069,Math.hypot(xx-x,yy-y),.035,.02,angle)
  }
  cyl(p,bronze,.94,0,0,.185,.44,.235,12)
  for(const y of [-.2,.12,.2])cyl(p,gold,.94,y,0,.244,.055,.244,12)
  cyl(p,red,.94,-.046,0,.22,.21,.233,12)
  disc(s,deep,...P,.12,.47)
  hub(p,0,0,.084,.174)
  cyl(s,deep,P[0],-.97,.43,.119,2.84)
  for(const y of [.26,-1.95,-2.21])cyl(s,gold,P[0],y,.43,.15,.09)
}
function liquidMesh(p){
  const geo=new T.BoxGeometry(1,1,1)
  const obj=mesh(p,geo,pool(0,H))
  const attr=geo.attributes.position, base=attr.array.slice()
  const top=box(p,surface,0,0,0,1,.018,D)
  return function(m,angle){
    top.visible=obj.visible=m>.0001
    if(!obj.visible)return
    const {peak,low,start,sign}=liquid(m,angle)
    for(let i=0;i<attr.count;i++){
      const far=base[3*i]*sign>0,up=base[3*i+1]>0
      attr.setXYZ(i,sign*(far?W/2:start),-H/2+(up?(far?peak:low):0),D*base[3*i+2])
    }
    attr.needsUpdate=true
    geo.computeVertexNormals()
    top.position.set(sign*(start+W/2)/2,(peak+low-H)/2,0)
    obj.material.uniforms.level.value=-(R+top.position.x)*Math.sin(angle)+top.position.y*Math.cos(angle)
    top.scale.x=Math.hypot(W/2-start,peak-low);top.rotation.z=angle
  }
}
export function makeMachine(p){
  const fixed=group(p),wheel=group(p),mid=group(p,-2.31),end=group(p,axle)
  const latch=group(p)
  makeTank(fixed);makeLatch(latch,fixed)
  makeRim(wheel);bake(wheel)
  const water=Array.from({length:N},(_,i)=>{
    const g=group(wheel);g.rotation.z=i*pitch;return liquidMesh(group(g,R))
  })
  gear(mid,28,1.27,Math.PI/28,brass)
  gear(mid,12,1.8,0,pale)
  disc(mid,bronze,0,0,1.54,.16,.54)
  gear(end,24,1.8,Math.PI/24,gold)
  polar(end,pins,g=>{
    disc(g,bronze,-orbit,0,2.045,.086,.32)
    disc(g,pale,-orbit,0,2.213,.079,.03)
    disc(g,red,-orbit,0,2.233,.049,.02)
  },-offset)
  bake(mid);bake(end)
  for(const [x,z] of [[0,.45],[-2.31,1.13],[axle,1.64]]){
    disc(fixed,bronze,x,0,(z-1.4)/2,.162,z+1.4)
    box(fixed,dark,x,-.22,-1.4,.41,7.4,.41)
    box(fixed,bronze,x,-.14,-1.15,.52,.6,.16)
    for(let y of [-2.92,-2.71,2.53,2.69])box(fixed,brass,x,y,-1.4,.435,.064,.433)
  }
  for(let y of [-2.65,2.48]){
    box(fixed,wood,-.84,y,-1.69,15.65,.25,.36)
    box(fixed,brass,-.84,y-.11,-1.47,15.7,.054,.076)
  }
  box(fixed,deep,2,-3.99,0,11.3,.35,2.8)
  box(fixed,aqua,2,-3.79,0,11.2,.08,2.38)
  box(fixed,gold,2,-3.77,1.36,11.39,.11,.11)
  bake(fixed)
  const strike=makeStriker(p)
  const particles=new T.InstancedMesh(new T.SphereGeometry(1,8,6),aqua,760)
  particles.frustumCulled=false
  p.add(particles)
  const streams=[jet(p,1),jet(p,2),jet(p,3)]
  const dummy=new T.Object3D()
  return w=>{
    wheel.rotation.z=-w.q
    mid.rotation.z=-gearRatio[0]*w.q
    end.rotation.z=-gearRatio[1]*w.q
    latch.rotation.z=w.latch
    strike(w)
    for(let i=0;i<N;i++)water[i](w.water[i],w.q-i*pitch)
    for(const apply of streams)apply(w)
    let i=0
    for(const b of w.drops){
      if(b.kind!==0)continue
      if(i>=760)break
      dummy.position.set(b.x,b.y,b.z)
      dummy.scale.set(b.r,b.r*1.28,b.r)
      dummy.updateMatrix();particles.setMatrixAt(i++,dummy.matrix)
    }
    particles.count=i;particles.instanceMatrix.needsUpdate=true
  }
}
