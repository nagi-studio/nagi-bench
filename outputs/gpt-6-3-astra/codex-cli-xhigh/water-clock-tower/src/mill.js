import * as T from 'three'
import {PI,TAU,Draw,brass,gold,pale,bronze,old,patina,jade,ink,slate,wood,lightWood,ember,red,dark,ebony,pearl,lamp,sea,waterLight} from './art'
import {gate,shoulder,hanger,camPhase,leverLength,finger,bot,halfW,H,R,N,pitch,depths} from './physics'
const {cos,sin}=Math
const pump=[0x23867d,.48]
const sides=[-1,1]
function gear(d,big,cam=false) {
  const n=big?32:16,r=n*.0275, color=big?brass:patina, z=.97
  d.rim(0,0,z,r-.196,r-.045,.193,color)
  d.rim(0,0,z+.097,r-.16,r-.085,.012,big?bronze:jade)
  for(const a of [.163,.079])d.ring(0,0,z+.107,r-a,.011,gold,64)
  d.around(n,()=>{
    d.flat([[r-.054,-.057],[r-.054,.057],[r+.006,.036],[r+.048,.024],[r+.048,-.024],[r+.006,-.036]],z,.155,big?brass:gold,.006)
  },big?0:PI/n)
  d.around(big?8:6,()=>{
    d.box(r*.42,0,z,r*.78,big?.113:.077,.123,big?lightWood:brass,.014)
    if(big){
      d.box(r*.5,0,z+.067,r*.56,.028,.017,gold,.004)
      for(const s of sides)d.rod([.41,0,z],[.68,s*.154,z],.026,brass,8)
      d.disc(r-.123,0,z+.127,.043,.017,old,16)
      d.ball(r-.123,0,z+.14,.028,pale,.028,.018,8)
    }
  })
  const hub=big?.22:.139
  d.disc(0,0,z,hub,.259,bronze)
  d.disc(0,0,z+.126,hub*.93,.055,gold)
  d.disc(0,0,z+.166,hub*.76,.053,ink,12)
  d.disc(0,0,z+.202,hub*.5,.071,brass,8)
  d.box(0,0,z+.24,hub*.52,hub*.53,.014,old,.005)
  if(big)d.around(8,()=>d.ball(.145,0,z+.20,.018,pale,.018,.02,8))
  if(cam){
    d.frame(0,0,0,0,0,camPhase,()=>{
      d.box(0,0,1.235,.945,.166,.086,ember,.022)
      d.box(0,0,1.286,.801,.033,.016,brass)
      for(const a of sides){
        d.disc(a*.407,0,1.39,.085,.31,gold)
        d.disc(a*.407,0,1.55,.074,.03,bronze)
        d.disc(a*.407,0,1.57,.046,.033,lamp)
      }
      d.disc(0,0,1.292,.097,.078,brass,8)
    })
  }
}
function waterWheel(d) {
  // Twin felloes and twelve open-front scoops.
  for(const z of [-.273,.268]){
    d.rim(0,0,z,1.582,1.851,.135,wood,96)
    d.rim(0,0,z,1.817,1.873,.158,brass,96)
    d.rim(0,0,z,1.555,1.603,.159,bronze,96)
    d.ring(0,0,z+.071,1.712,.014,brass,96)
    d.rim(0,0,z,.48,.67,.15,red,56)
    d.rim(0,0,z,.632,.693,.162,brass,56)
    d.around(N,i=>{
      d.box(.948,0,z,1.655,.156,.163,i%2===0?lightWood:wood,.023)
      d.box(1.15,0,z+.084,1.102,.03,.013,brass)
      for(const s of sides)d.rod([1.228,0,z],[1.60,.242*s,z],.041,bronze,8,.065)
      d.box(1.722,0,z,.398,.249,.201,bronze,.024)
      d.disc(1.709,0,z+.117,.077,.041,gold,12)
      d.disc(1.709,0,z+.145,.042,.023,old,6)
      d.disc(1.709,0,z+.16,.019,.025,brass,8)
      d.disc(1.666,.43,z+.082,.041,.04,brass,10)
    })
  }
  d.disc(0,0,.0,.429,.89,lightWood,24)
  d.disc(0,0,.0,.161,1.88,old)
  d.around(N,()=>{
    d.box(1.916,-.022,0,.246,.15,.56,wood,.016)
    // The front cutaway shows the moving liquid, with two bronze corner straps.
    d.at(R,0,0,()=>{
      d.box(0,bot-.029,0,.733,.057,.669,bronze,.014)
      d.box(0,-.033,-.315,.714,.264,.048,lightWood,.01)
      d.box(0,.092,-.318,.758,.042,.071,gold,.01)
      for(const s of sides){
        d.box(s*.348,bot+H/2,0,.049,H,.64,lightWood,.012)
        d.box(s*.349,.095,0,.071,.045,.69,gold,.009)
        d.box(s*.311,-.018,.321,.102,.276,.06,bronze,.012)
        d.box(s*.31,-.013,.357,.05,.237,.018,brass,.004)
        d.disc(s*.31,.037,.37,.018,.022,pale,8)
        d.disc(s*.31,-.085,.37,.018,.022,pale,8)
      }
      d.box(0,.092,.324,.717,.039,.044,brass,.009)
      d.box(0,-.134,.327,.716,.049,.054,brass,.009)
      d.box(0,-.053,.341,.138,.188,.063,red,.02)
      d.disc(0,0,.381,.106,.077,bronze,12)
      d.disc(0,0,.538,.085,.29,gold,20)
      d.disc(0,0,.68,.064,.02,old,8)
      d.disc(0,0,.698,.035,.021,gold,10)
    })
  })
  gear(d,true)
}
function scale(d){
  d.box((1.073-leverLength)/2,0,.543,1.073+leverLength,.141,.155,ember,.038)
  d.box(.212,0,.625,1.48,.045,.015,gold,.004)
  d.box(-.638,0,.544,.205,.151,.182,brass,.024)
  d.disc(-leverLength,0,.541,.076,.174,gold,18)
  d.disc(0,0,.567,.173,.265,brass)
  d.disc(0,0,.716,.121,.059,ink)
  d.disc(0,0,.754,.089,.052,gold,8)
  d.disc(0,0,.785,.045,.018,bronze,6)
  d.box(.90,-.018,.532,.388,.452,.391,old,.045)
  d.box(.9,0,.532,.415,.311,.425,brass,.035)
  d.box(.9,0,.532,.43,.203,.447,jade,.015)
  for(const s of sides)d.box(.9,s*.151,.532,.443,.044,.449,gold,.012)
  d.disc(.9,0,.77,.097,.043,gold,12)
  d.disc(.9,0,.799,.056,.031,bronze,10)
}
function tank(d){
  // Overflow pot with a viewing slot and small upper supply channel.
  d.box(3.487,1.34,-.061,1.326,.148,.994,bronze,.03)
  d.box(3.49,1.73,-.505,1.298,.796,.11,jade,.033)
  for(const x of [2.881,4.082])d.box(x,1.728,-.056,.089,.735,.907,pump,.018)
  for(const y of [1.363,2.113]){
    d.box(3.488,y,.433,1.357,.085,.103,brass,.015)
    d.box(3.488,y,-.577,1.37,.087,.106,brass,.017)
    for(const x of [2.856,4.122])d.box(x,y,-.073,.101,.087,1.045,gold,.019)
  }
  for(const x of [3.023,3.954]){
    d.box(x,1.733,.409,.329,.681,.072,pump,.026)
    for(const y of [1.51,1.94])d.disc(x,y,.453,.042,.052,gold,8)
  }
  for(const x of [3.174,3.797])d.box(x,1.737,.453,.058,.67,.078,gold,.012)
  d.box(3.498,1.507,.412,.686,.26,.104,jade,.02)
  d.box(3.495,1.63,.468,.675,.04,.038,brass)
  for(let i=0;i<6;i++)d.box(3.232,1.68+i*.067,.47,i%2?.117:.066,.012,.012,pale)
  d.cyl(3.123,1.265,.074,.142,.279,bronze)
  d.rod([3.17,1.288,.083],[2.95,1.288,.083],.107,brass,20)
  d.curve([[3.138,1.288,.083],[2.977,1.265,.083],[2.859,1.158,.083],[2.70,1.039,.083]],.103,brass,18,12)
  d.rod([2.798,1.11,.083],[2.708,1.043,.083],.137,bronze,24)
  d.rod([2.731,1.061,.083],[2.69,1.03,.083],.143,gold,24)
  d.rod([2.705,1.042,.083],[2.68,1.023,.083],.103,ink,24)
  d.rod([4.04,1.89,-.22],[4.17,1.89,-.22],.069,brass)
  d.cyl(3.68,2.365,-.24,.106,.54,bronze)
  d.cyl(3.68,2.127,-.24,.121,.063,brass)
  d.cyl(3.68,2.01,-.24,.056,.23,sea)
  // Supports
  for(const x of [3.05,3.948]){
    d.box(x,1.216,-.385,.13,.17,.855,wood,.016)
    d.box(x,1.827,-.605,.13,1.61,.14,dark,.016)
  }
  d.box(2.93,-.36,.019,.246,2.78,.25,wood,.018)
  d.box(2.93,-.956,.029,.27,.103,.27,bronze,.015)
  d.box(3.35,-1.732,-.34,1.44,.138,1.355,dark,.014)
  d.box(3.65,-.66,.016,.174,2.006,.201,wood,.014)
  d.disc(2.9,-.16,.257,.115,.494,old)
  d.box(3.258,-.303,.425,.191,.137,.384,bronze,.01)
  d.box(3.289,-.373,.103,.502,.094,.305,brass,.01)
}
export function mill(world){
  const {build}=world
  build(tank)
  build(scale,'scale',...gate)
  build(waterWheel,'wheel')
  build(d=>gear(d,false),'idler',0,1.32)
  build(d=>gear(d,true),'upper',0,2.64)
  build(d=>gear(d,false,true),'cam',0,3.96)
  build(d=>{
    for(const y of [1.32,2.64,3.96]){
      d.disc(0,y,.653,.119,.582,old)
      d.disc(0,y,.663,.21,.123,bronze)
    }
    d.box(0,2.74,.577,.188,3.044,.157,dark,.016)
    d.box(0,2.7,.696,2.926,.168,.161,bronze,.024)
  })
  return makeWater(world)
}
// Fluid geometry is rebuilt from mass and orientation, never from film time.
function makeWater(world) {
  const {figures,surface}=world
  const geo=new T.SphereGeometry(1,7,5)
  const attr=(x,y,z,w)=>new T.Float32BufferAttribute(Array.from({length:geo.attributes.position.count},()=>[x,y,z,w]).flat(),4)
  geo.setAttribute('pigment',attr(.055,.77,.93,.27))
  geo.setAttribute('local',attr(0,0,0,3))
  const liquid=new T.InstancedMesh(geo,surface,1410)
  liquid.frustumCulled=false
  figures.add(liquid)
  const mat=new T.Matrix4()
  const fills=new T.Mesh(new T.BufferGeometry(),surface)
  fills.frustumCulled=false
  figures.add(fills)
  return (sim)=>{
    let j=0
    const jet=[],weir=[]
    for(const p of sim.liquid) {
      if(p.type===0 && p.m>0 && p.y>-.34){jet.push(p);continue}
      if(p.type===3){weir.push(p);continue}
      const r=p.type===0?.031:p.type===2?.014:.026
      const v=Math.sqrt(p.u*p.u+p.v*p.v+p.w*p.w)
      const len=p.type===0?.05:p.type===1?.059:.025
      const nx=p.u/v,ny=p.v/v,nz=p.w/v,l=len-r
      mat.set(r+l*nx*nx,l*nx*ny,l*nx*nz,p.x,l*ny*nx,r+l*ny*ny,l*ny*nz,p.y,l*nz*nx,l*nz*ny,r+l*nz*nz,p.z,0,0,0,1)
      liquid.setMatrixAt(j++,mat)
      if(j>=1410)break
    }
    liquid.count=j
    liquid.instanceMatrix.needsUpdate=true
    const d=new Draw()
    // Join the centres of the unbroken jets. Radii follow continuity, A*v=Q.
    for(const line of [jet,weir]){
      line.sort((a,b)=>b.y-a.y)
      const main=line===jet
      if(line.length>=3){
        const pts=[main?[2.704,1.044,.08]:[4.15,1.89,-.22]]
        const widths=[main?.076:.037]
        for(let i=0;i<line.length;i+=main?1:2){
          const p=line[i]
          if(pts.at(-1)[1]-p.y>.38)break
          pts.push([p.x,p.y,p.z]);widths.push((main?.12:.053)/Math.sqrt(Math.hypot(p.u,p.v)))
        }
        if(pts.length<3)continue
        const tube=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),36,1,12)
        const pos=tube.attributes.position
        for(let i=0;i<=36;i++){
          const t=i/36
          const middle=tube.parameters.path.getPointAt(t)
          const f=(widths.length-1)*Math.sqrt(t)
          const width=widths[Math.floor(f)]*(1-f%1)+widths[Math.ceil(f)]*(f%1)
          for(let k=0;k<=12;k++){
            const j=i*13+k
            const v=new T.Vector3().fromBufferAttribute(pos,j).sub(middle).multiplyScalar(width).add(middle)
            pos.setXYZ(j,v.x,v.y,v.z)
          }
        }
        d.add(tube,main?[0x27d6e3,.35,3]:[0x479ea8,.19,3],new T.Matrix4())
      }
    }
    d.box(3.495,1.405+sim.level/2,-.021,1.157,sim.level,.841,sea)
    d.box(3.495,1.405+sim.level,-.021,1.157,.018,.855,waterLight)
    for(let i=0;i<N;i++){
      if(sim.loads[i]<.002)continue
      const a=sim.wheel.q+i*pitch,[u,v]=depths(a,sim.loads[i])
      const slope=Math.tan(a)
      let l=-halfW,r=halfW
      if(u===0)l=r+v/slope
      if(v===0)r=l+u/slope
      d.frame(0,0,0,0,0,a,()=>{
        d.flat([[R+l,bot],[R+r,bot],[R+r,bot+v],[R+l,bot+u]],0,.602,sea,0)
        d.rod([R+l,bot+u,.30],[R+r,bot+v,.30],.009,waterLight)
      })
    }
    fills.geometry.dispose();fills.geometry=d.geometry()
  }
}
