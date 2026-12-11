// Reduced-coordinate rigid body engine. Coordinates q, a, b are the rotation
// of the train (CCW), the balance (CW) and the striking arm (CW), in radians.
// Fixed bearings remove translations. Rigid gears eliminate all other DOFs
// through pitch constraints, with each inertia reflected by ratio^2.
export const PI = Math.PI, TAU=PI*2
export const N=12, pitch=TAU/N, R=2.1, width=.76, height=.66, full=1.16
export const pivot=[-3.12,.46], tip=1.13, pin=.073, leverH=.15
export const armX=.57, armY=1.75, tail=.795, pegR=1.16
export const drive=-24/32, output=-drive*18/27
export const h=1/360, g=9.81
const {sin,cos,max,min,sqrt,abs,floor}=Math
const limit=(v,l,r)=>min(r,max(l,v))
export const mod=(x,n)=>x-n*floor(x/n)
export const source={x:-2.652,y:1.19}
export const phase=0.02

// Cross section of a rectangular cup below its lower rim when inclined.
// At large angles only a triangle of water is retained.
function capacity(q){
  const c=cos(q)
  if (c<=0) return 0
  const slope=width*abs(sin(q))/c/height
  return full*(slope<1 ? 1-slope/2 : .5/slope)
}

// Circle against the swept rectangle in a joint's local frame. Return the
// signed gap and its angular derivatives. Both bodies receive the impulse.
function contact(x,y,dx,dy,a,l,r,b,t,radius){
  const c=cos(a),s=sin(a), X=x*c-y*s,Y=x*s+y*c
  const u=X-limit(X,l,r),v=Y-limit(Y,b,t)
  const d=sqrt(u*u+v*v)
  if (d>=radius+.007 || d<1e-8) return null
  return [(d-radius), (u*(c*dx-s*dy)+v*(s*dx+c*dy))/d,(X*v-Y*u)/d]
}

export class Engine {
  constructor(){
    this.q=0; this.w=0; this.a=0; this.va=0; this.b=0; this.vb=0
    this.mass=new Float64Array(N)
    this.mass[1]=capacity(pitch); this.mass[2]=capacity(2*pitch)
    this.time=0; this.water=1; this.feed=1
    this.drops=[]; this.events=[]; this.hits=0; this.ticks=0
    this.cam0=phase
    this.flux=0; this.spray=0; this.seed=376
    this.spills=new Float64Array(N)
  }
  random(){
    this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0
    return this.seed/4294967296
  }
  event(type,power=1){ this.events.push({time:this.time,type,power}) }
  // Ballistic finite parcels, with a perfectly inelastic catch at the open
  // rim. Rejected fluid falls through to the sump and exerts no drive torque.
  spawn(x,y,z,vx,vy,vz,m,kind){
    this.drops.push({x,y,z,vx,vy,vz,m,kind,age:0})
  }
  splash(x,y,z,k){
    for(let j=0;j<k;j++){
      let a=this.random()*TAU,v=.22+.92*this.random()
      this.spawn(x,y,z,v*cos(a),this.random()*1.06,v*sin(a),0,2)
    }
  }
  flow(){
    const input=this.feed*.99
    const rate=.77*sqrt(this.water)
    const overflow=max(0,4.4*(this.water-.95))
    this.water=max(0,this.water+(input-rate-overflow)*h/1.4)
    this.flux+=h
    if(this.flux>=2*h){
      if(rate>0) this.spawn(source.x,source.y,0,1.03*sqrt(this.water),-.07,0,rate*this.flux,0)
      if(overflow>0) this.spawn(-4.78,1.92,.41,-.26,0,0,overflow*this.flux,3)
      this.flux=0
    }
    let n=0
    for(let i=0;i<this.drops.length;i++){
      const p=this.drops[i]
      p.age+=h; p.vy-=g*h; p.x+=p.vx*h; p.y+=p.vy*h; p.z+=p.vz*h
      if((p.kind===0||p.kind===4) && p.y<1.54 && p.y>-1.32){
        const id=Math.round((Math.atan2(-p.y,-p.x)-this.q)/pitch)
        const k=mod(id,N),angle=this.q+id*pitch,c=cos(angle),s=sin(angle)
        const v=p.y*c-p.x*s,u=p.x*c+p.y*s+R
        if(p.kind===4){
          const surface=height*(this.mass[k]/full-.5)-u*s/max(.1,c)
          if(v<=surface || abs(u)>width/2){
            if(this.random()<.16) this.splash(p.x,p.y,p.z,1)
            continue
          }
        }else if(v<=height*.5 && v>height*.5-.036 && abs(u)<=width*.5){
          this.mass[k]+=p.m
          this.momentum+=p.m*(p.x*p.vy-p.y*p.vx-this.w*R*R)
          // Keep a massless tracer until the jet reaches the free surface.
          p.kind=4; p.m=0
        }else if(abs(v)<height*.5-.036 && abs(u)<width*.5+.035){
          // Water striking the next cup's solid outside edge is deflected.
          p.kind=1; p.vx=-.62-this.random()*.69; p.vy*=.74
          p.vz=(this.random()-.5)*1.36
        }
      }
      if(p.y<=-2.44){
        if(p.kind!==2 && this.random()<.09)this.splash(p.x,-2.42,p.z,2)
        continue
      }
      this.drops[n++]=p
    }
    this.drops.length=n
  }
  step(){
    this.time+=h
    this.momentum=0; this.flow()
    // The net weight on either side of the axis drives the entire train.
    let torque=0, inertia=.96+.17*drive**2+.16*output**2
    for(let i=0;i<N;i++){
      if(this.mass[i]<=0)continue
      const q=this.q+pitch*i,c=cos(q),s=sin(q)
      const excess=this.mass[i]-capacity(q)
      if(excess>0){
        this.mass[i]-=excess; this.spills[i]+=excess
        if(this.spills[i]>.005){
          const x=-(R+Math.sign(s)*width*.5)*c-height*.5*s
          const y=-(R+Math.sign(s)*width*.5)*s+height*.5*c
          this.spawn(x,y,.29*(this.random()-.5),-this.w*y-.44,this.w*x+.06,(this.random()-.5)*.26,this.spills[i],1)
          this.spills[i]=0
        }
      }
      torque+=this.mass[i]*g*R*c
      inertia+=this.mass[i]*R*R
    }
    const inv=1/inertia, ia=1/.63, ib=1/.052
    this.w+=inv*(h*(torque-1.65*this.w)+this.momentum)
    this.va+=ia*h*(-g*1.40*cos(this.a)-1.7*this.va)
    this.vb+=ib*h*(-g*.051*cos(.40+this.b)-.024*this.vb)
    // The next stud engages the balance. The dead stop takes the impact at
    // the seat. A stationary stud can still push the movable balance down.
    const z=mod(this.q+pitch*.4,pitch)-pitch*.4
    let pawl=contact(-R*cos(z)-pivot[0],-R*sin(z)-pivot[1],
      R*sin(z),-R*cos(z),this.a,.44,tip,-pin-pivot[1]-leverH,-pin-pivot[1],pin)
    const cam=mod(this.cam0+this.q*output,TAU/3)
    const arm=contact(pegR*cos(cam)-armX,pegR*sin(cam)-armY,
      -output*pegR*sin(cam),output*pegR*cos(cam),this.b,-.051,.051,-tail,-.03,.065)
    if(z<0 && z+h*this.w>=0 && this.w>.18 && this.a<.001){
      this.w=-z/h; pawl=null; this.seating=true
    }else if(this.seating){
      this.seating=false
      this.w=0
      if(this.time-(this.lastSeat??-1)>.25){this.ticks++; this.event('tick')}
      this.lastSeat=this.time
    }
    // Projected Gauss-Seidel unilateral impulse solver. At each contact
    // J v >= -gap / dt. Positive impulses alone are permitted.
    for(let j=0;j<28;j++){
      if(pawl){
        const [gap,u,v]=pawl
        let impulse=max(0,-(this.w*u+this.va*v+gap*(gap>0?1:.23)/h)/(u*u*inv+v*v*ia))
        this.w+=inv*u*impulse; this.va+=ia*v*impulse
      }
      if(arm){
        const [gap,u,v]=arm
        let impulse=max(0,-(this.w*u+this.vb*v+gap*(gap>0?1:.23)/h)/(u*u*inv+v*v*ib))
        this.w+=inv*u*impulse; this.vb+=ib*v*impulse
      }
      // Backstop and hard joint limits.
      this.va=limit(this.va,-this.a/h,(.56-this.a)/h)
      this.w=max(0,this.w)
      if(this.b+h*this.vb<=0){
        if(this.vb<-.75){
          this.hits++; this.firstStrikeAt??=this.ticks; this.lastImpact=this.time; this.event('strike',abs(this.vb))
          this.vb*=-.18
        }else this.vb=-this.b/h
      }
    }
    this.q+=h*this.w; this.a+=h*this.va; this.b+=h*this.vb
  }
}
