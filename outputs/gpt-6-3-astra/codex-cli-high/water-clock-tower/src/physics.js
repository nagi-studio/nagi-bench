// Planar rigid-body engine in reduced coordinates. Length and time units are
// scaled for the cutaway. Revolute bearings eliminate every translation.
// q is clockwise wheel travel. The two external gear contacts have zero
// backlash. Their Jacobians eliminate two DOFs, including reflected load.
export const dt=1/240, N=12, pitch=2*Math.PI/N, R=3.05, W=.94, H=.79, D=.95
export const globeRatio=1/12
export const gearRatio=[-14/28, (14*12)/(28*24)]
export const pivot=[-6.16,-.13], axle=-4.29, orbit=1.04, pins=8, offset=-.334
const g=14, flow=.235, eps=1e-8
const mod=(x,y)=>((x%y)+y)%y


// Cross-section of the liquid. In a tipped rectangular scoop it changes
// from trapezoid to triangle as the high side uncovers the bottom.
export function liquid(m,angle) {
  let slope=Math.tan(angle), k=Math.abs(slope), depth=m/(D*W)
  let peak=k*W<2*depth?depth+k*W/2:Math.sqrt(2*k*W*depth)
  let low=Math.max(0,peak-k*W), start=Math.max(-W/2,W/2-peak/(k+eps))
  return {peak,low,start,sign:slope<0?-1:1}
}
export class Clockwork {
  constructor() {
    this.ticks=0
    this.q=this.speed=this.arm=this.av=this.latch=this.lv=this.bell=this.bv=0
    this.step=0
    this.held=true
    this.water=Array(N).fill(0)
    this.drops=[]
    this.seed=789
    this.events=[]
    this.outflow=0
  }
  rand(){this.seed=Math.imul(1664525,this.seed)+1013904223>>>0;return this.seed/4294967296}
  get time(){return this.ticks*dt}
  emit(name){this.events.push([name,this.time])}
  advance(t){while(this.ticks<Math.round(t/dt))this.tick()}
  drop(x,y,z,vx,vy,vz,r,kind=0){
    this.drops.push({x,y,z,vx,vy,vz,r,kind})
  }
  hydraulic(){
    // Constant head reservoir with overflow. Each packet transfers its
    // mass only when it crosses the receiving lip. Other drops are spray.
    if(this.ticks%2===0){
      this.drop(R+(this.rand()-.5)*.011,1.65,.92+(this.rand()-.5)*.012,0,-1.42,-2.15,.077+this.rand()*.024,1)
      this.drop(6.89,2.95,0,.67,-.2,(this.rand()-.5)*.018,.054,2)
      this.drop(5.7,4.05,0,0,-1.5,(this.rand()-.5)*.031,.11,3)
    }
    const curr=Math.round(this.q/pitch), a=this.q-curr*pitch, i=curr%N
    const c=Math.cos(a), s=Math.sin(a)
    for(let n=this.drops.length-1;n>=0;n--){
      const b=this.drops[n]
      b.vy-=g*dt
      b.y+=dt*b.vy;b.x+=dt*b.vx;b.z+=dt*b.vz
      let remove=b.y< -4.4
      if(b.kind===1){
        const y=b.x*s+b.y*c,x=b.x*c-b.y*s-R
        if(y<0){b.kind=0;b.r=.038}
        if(y<=H*.5 && y>0 && Math.abs(x)<W/2) {
          this.water[i]+=flow*dt*2
          b.kind=4
          b.receiver=i
          if(this.rand()<.25){
            const level=this.water[i]/(W*D)-H*.5-R*s
            this.drop(b.x,level,b.z,this.rand()*1.7-.85,this.rand()*1.2+.95,this.rand()*1.6-.8,.023+this.rand()*.018)
          }
        }
      }
      if(b.kind===4){
        // Fluid is inside the bucket now. Draw the submerged end of the
        // stream until it meets the surface (or the bucket tips away).
        const angle=this.q-b.receiver*pitch
        const level=this.water[b.receiver]/(W*D)-H*.5-R*Math.sin(angle)
        if(b.y<level-.01 || b.y< -1.1 || b.receiver!==i)remove=true
      }
      if(b.kind===3 && b.y<2.95)remove=true
      if(remove){this.drops[n]=this.drops[this.drops.length-1];this.drops.pop()}
    }
    let torque=0, inertia=4.59+1.44*globeRatio**2+2*gearRatio[0]**2+2.2*gearRatio[1]**2
    for(let j=0;j<N;j++){
      if(this.water[j]===0)continue
      const angle=this.q-j*pitch, u=Math.cos(angle), v=Math.sin(angle)
      let k=Math.abs(v/u), cap=u<=0?0:D*(k*W<H?W*(H-k*W/2):H*H/(2*k))
      const spill=Math.max(0,this.water[j]-cap)
      this.water[j]-=spill
      this.outflow+=spill
      while(this.outflow>.002){
        this.outflow-=.002
        const x=(R+W/2)*u+H/2*v,y=-(R+W/2)*v+H/2*u
        this.drop(x,y,(this.rand()-.5)*D,this.speed*y+.63*u+this.rand()*.28,-this.speed*x-.63*v,this.rand()*.64-.32,.042+this.rand()*.045)
      }
      // Centre of mass of the clipped section relative to the bearing
      if(this.water[j]>0){
        const {peak,low,start,sign}=liquid(this.water[j],angle)
        const cx=sign*(start+(W/2-start)*(low+2*peak)/(3*(peak+low)))
        const cy=(peak*peak+peak*low+low*low)/(3*(peak+low))-H/2
        torque+=g*this.water[j]*((R+cx)*u+cy*v)
        inertia+=this.water[j]*((R+cx)**2+cy*cy)
      }
    }
    return {torque,inertia}
  }
  tick(){
    this.ticks++
    const {inertia,torque}=this.hydraulic()
    // Balance beam. Receiver and counterweight apply opposing moments.
    // The left end must clear the rim pin before the rim can advance.
    const gap=this.q-this.step*pitch
    const load=gap<.12?this.water[this.step%N]:0
    this.lv+=dt*((load-.456)*g*.94*Math.cos(this.latch)-.124*this.lv)/.033
    this.latch+=dt*this.lv
    if(this.latch<0){this.latch=0;this.lv=0}
    if(this.latch>.44){this.latch=.44;this.lv=0}
    if(this.held && this.latch>.339){
      this.held=false
      this.emit('unlock')
    }
    this.speed+=dt*(torque-6*this.speed)/inertia
    // Crank follower and pendulous bell, with restoring torques
    const I=.083, B=1.5
    this.av+=dt*((-8.5*this.arm-1.04)-.37*this.av)/I
    this.bv+=dt*(-27*Math.sin(this.bell)-3.9*this.bv)/B
    if(this.held)this.speed=0
    // Frictionless contact between each cam pin and the finite follower.
    // Normal impulse acts back through the gear train on the drive wheel.
    const h=gearRatio[1], period=2*Math.PI/pins
    const p=mod(this.q*h+offset+period/2,period)-period/2
    const x=axle-pivot[0]-orbit*Math.cos(p), y=orbit*Math.sin(p)-pivot[1]
    const co=Math.cos(this.arm),si=Math.sin(this.arm)
    const along=x*co+y*si, pen=.139-x*si+y*co
    if(along>0 && along<.96 && pen>=0 && pen<.31){
      const J=h*orbit*(co*Math.cos(p)-si*Math.sin(p))
      const impulse=Math.max(0,(J*this.speed-along*this.av+.22*pen/dt)/(along**2/I+(this.held?0:J*J/inertia)))
      this.av+=impulse*along/I
      if(!this.held)this.speed-=impulse*J/inertia
    }
    if(!this.held){
      this.q+=this.speed*dt
      if(this.q>=(this.step+1)*pitch && this.latch<.1){
        // Inelastic impact on the next locking face
        this.q=(++this.step)*pitch;this.speed=0;this.held=true
        this.emit('lock')
      }
    }
    this.arm+=dt*this.av
    this.bell+=dt*this.bv
    // Mallet/bell contact near the rest pose. Velocity of the point on
    // the skirt is the pendulum angular velocity times its moment arm.
    const overlap=-.85*this.arm+1.63*this.bell
    if(overlap>0 && this.av<0){
      const approach=1.63*this.bv-.85*this.av
      if(approach>0){
        if(approach>1.6)this.emit('bell')
        const impulse=1.26*approach/(.85**2/I+1.63**2/B)
        this.av+=impulse*.85/I
        this.bv-=impulse*1.63/B
      }
    }
    if(this.arm<-.02){this.arm=-.02;this.av=0}
  }
}
