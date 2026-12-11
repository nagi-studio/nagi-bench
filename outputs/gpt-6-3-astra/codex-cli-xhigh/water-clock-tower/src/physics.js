// A reduced-coordinate rigid-body engine. Each revolute bearing eliminates
// five degrees of freedom. The remaining coordinates have a diagonal mass
// matrix. Contacts, angular stops and gear meshes share one impulse solver.
const {sin,cos,max,min,abs,PI,sqrt,tan}=Math
export const N=12, pitch=2*PI/N, R=2.18, h=1/360
export const gate=[2.90,-.16], shoulder=[.9,4.22], hanger=[-1.49,5.96]
export const camPhase=2*PI/180, leverLength=.736, finger=.83
export const halfW=.325, H=.224, bot=-.132, tankX=3.53, jetX=2.70
const G=19.6, cap=1.14
class Rotor{
  constructor(inertia,drag) {
    this.q=this.w=this.torque=0
    this.inv=1/inertia;this.drag=drag
  }
  integrateForce(){
    this.w=(this.w+h*this.torque*this.inv)/(1+h*this.inv*this.drag)
    this.torque=0
  }
}
class Row {
  set(a,b,u,v,bias,bilateral){
    this.a=a;this.b=b;this.u=u;this.v=v;this.bias=bias
    this.mass=1/(a.inv*u*u+b.inv*v*v)
    this.free=bilateral
    this.lambda=0
    return this
  }
  solve(){
    const {a,b,u,v,bias,mass,lambda}=this
    const estimate=lambda+(bias-u*a.w-v*b.w)*mass
    const next=this.free?estimate:max(0,estimate), d=next-lambda
    this.lambda=next
    a.w+=d*u*a.inv;b.w+=d*v*b.inv
  }
}
// Hydrostatic cross section of a rectangular bucket. The liquid surface
// is horizontal in world space, including while the bucket tips over.
export function depths(a,m){
  const d=2*halfW*tan(a), avg=m*H/cap
  if(avg<=0 || cos(a)<=0)return [0,0]
  const deep=avg>=abs(d)*.5?avg+abs(d)*.5:sqrt(2*abs(d)*avg)
  return d>0?[min(deep,H),max(0,deep-d)]:[max(0,deep+d),min(deep,H)]
}
export function maxFill(a) {
  if(cos(a)<=0)return 0
  const d=abs(tan(a))*2*halfW
  return cap*(d<=H?1-d/(2*H):H/(2*d))
}
const base=new Rotor(Infinity,0)
export class Mechanism {
  constructor(flow=1) {
    this.ticks=0;this.flow=flow;this.seed=243025
    this.wheel=new Rotor(.72,12)
    this.scale=new Rotor(.135,1.25)
    this.idler=new Rotor(.050,.012)
    this.upper=new Rotor(.10,.012)
    this.cam=new Rotor(.055,.019)
    this.arm=new Rotor(.054,.046)
    this.bell=new Rotor(.61,.52)
    this.sky=new Rotor(.092,.015)
    this.bodies=[this.wheel,this.scale,this.idler,this.upper,this.cam,this.arm,this.bell,this.sky]
    this.gears=[[this.wheel,this.idler,2],[this.idler,this.upper,.5],[this.upper,this.cam,2],[this.upper,this.sky,-.18]]
    this.rows=Array.from({length:18},()=>new Row())
    this.loads=new Float64Array(N)
    this.liquid=[];this.events=[];this.basin=[]
    this.lastHit=this.lastLock=-1
    this.level=.53
  }
  get time(){return this.ticks*h}
  rand(){this.seed=(Math.imul(1664525,this.seed)+1013904223)>>>0;return this.seed/4294967296}
  event(kind,force){this.events.push({kind,force,t:this.time})}
  unilateral(a,b,u,v,gap,e=0){
    const v0=u*a.w+v*b.w
    if(gap>0 && gap+v0*h>.002)return
    const bias=gap>0?-gap/h:-.22*gap/h
    return this.rows[this.n++].set(a,b,u,v,max(bias,-e*min(0,v0)),false)
  }
  // Contact between a circular pin on rotor a and a rounded bar on
  // rotor b. Find closest point and both normal moment arms analytically.
  pin(a,b,x,y,px,py,l,thickness,ox=0,oy=0) {
    const dx=x+ox-px,dy=y+oy-py,c=cos(b.q),s=sin(b.q)
    const u=min(0,max(-l,dx*c+dy*s))
    const nx=dx-u*c,ny=dy-u*s
    const dist=sqrt(nx*nx+ny*ny)
    if(dist>thickness+.05)return
    return this.unilateral(a,b,(x*ny-y*nx)/dist,(dy*nx-dx*ny)/dist,dist-thickness)
  }
  spray(x,y,z,m,u,v,w,type) {this.liquid.push({x,y,z,m,u,v,w,type})}
  splash(x,y,z,amount){
    for(let i=0;i<amount;i++)
      this.spray(x,y,z,0,(this.rand()-.5)*2.1,.45+this.rand()*1.35,(this.rand()-.5)*2.45,2)
  }
  water(){
    const wheel=this.wheel, loads=this.loads, jet=this.flow*.824*sqrt(max(0,this.level/.53))
    // Elevated supply, overflow weir, and an orifice obeying Torricelli's law.
    const over=56*Math.pow(max(0,this.level-.5),1.5)
    this.level+=h*(this.flow*1.115-jet-over)/3
    if(jet>0 && this.ticks%2===0) {
      this.spray(jetX+.009*(this.rand()-.5),1.039,.08+.015*(this.rand()-.5),2*jet*h,-1.985,-1.48,(this.rand()-.5)*.08,0)
    }
    if(over>0 && this.ticks%4===0)
      this.spray(4.15,1.86,-.22,0,.27,-.7,(this.rand()-.5)*.13,3)
    const k=Math.round(-wheel.q/pitch), active=(k%N+N)%N, a=wheel.q+k*pitch
    const c=cos(a),s=sin(a)
    const [leftDepth,rightDepth]=depths(a,loads[active])
    const levelAtCenter=(s<0?rightDepth:leftDepth)-abs(s/c)*halfW
    for(let i=this.liquid.length-1;i>=0;i--){
      const p=this.liquid[i]
      p.x+=p.u*h;p.v-=G*h;p.y+=p.v*h;p.z+=p.w*h
      let die=p.y< -2.68 || (p.type===2&&p.v< -2.1)
      const dx=p.x*c+p.y*s-R,dy=p.y*c-p.x*s
      const surface=bot+max(0,levelAtCenter-dx*s/c)
      if(p.m>0 && dy<=surface && abs(dx)<halfW && dy>bot-.042) {
        // Inelastic mass transfer: add angular momentum of the incident water.
        const dI=p.m*R*R
        wheel.w=(wheel.w+wheel.inv*p.m*(p.x*p.v-p.y*p.u))/(1+dI*wheel.inv)
        wheel.inv=1/(1/wheel.inv+dI)
        loads[active]+=p.m
        if(this.rand()<.2)this.splash(p.x,p.y,p.z,1)
        die=true
      }
      if(die) {
        this.liquid[i]=this.liquid[this.liquid.length-1];this.liquid.pop()
        if(p.y< -2.68&&p.type!==2&&this.rand()<.38)this.splash(p.x,-2.65,p.z,2)
      }
    }
    let wetI=0
    for(let i=0;i<N;i++){
      if(!loads[i])continue
      const a=wheel.q+i*pitch
      const dm=max(0,loads[i]-maxFill(a))
      if(dm>0){
        loads[i]-=dm
        const d=sin(a)>0?-1:1, r=R+d*halfW
        const x=cos(a)*r-sin(a)*(bot+H),y=sin(a)*r+cos(a)*(bot+H)
        if(dm>.001 || this.rand()<dm*100)
          this.spray(x,y,(this.rand()-.5)*.37,0,d*.66-y*wheel.w,x*wheel.w-.1,(this.rand()-.5)*.56,1)
      }
      wetI+=loads[i]*R*R
      wheel.torque-=loads[i]*G*R*cos(a)
    }
    wheel.inv=1/(.72+wetI)
  }
  step(){
    const {wheel,scale,cam,arm,bell,bodies,gears,rows}=this
    this.water()
    scale.drag=.8+32*max(0,scale.w)**2*max(0,1-12*scale.q)
    scale.torque-=14.75*cos(scale.q)
    arm.torque+=.765*cos(arm.q-.26)
    bell.torque-=10.8*sin(bell.q)
    for(const b of bodies)b.integrateForce()
    this.n=0
    for(const [a,b,r] of gears)rows[this.n++].set(a,b,r,1,-.24*(a.q*r+b.q)/h,true)
    this.unilateral(scale,base,1,0,scale.q)
    this.unilateral(arm,base,-1,0,.026-arm.q)
    const a=wheel.q-Math.round(wheel.q/pitch)*pitch
    const lock=this.pin(wheel,scale,R*cos(a),R*sin(a),...gate,leverLength,.16)
    const p=cam.q+camPhase
    for(const r of [.407,-.407])this.pin(cam,arm,r*cos(p),r*sin(p),...shoulder,finger,.163,0,3.96)
    // Striker against the bell's curved flank (two moving contact circles).
    const x=-1.58*cos(arm.q)-.59*sin(arm.q),y=-1.58*sin(arm.q)+.59*cos(arm.q)
    const X=1.15*sin(bell.q),Y=-1.15*cos(bell.q)
    const dx=shoulder[0]+x-hanger[0]-X,dy=shoulder[1]+y-hanger[1]-Y
    const d=sqrt(dx*dx+dy*dy)
    const hit=this.unilateral(arm,bell,(x*dy-y*dx)/d,(Y*dx-X*dy)/d,d-.806,.29)
    for(let j=0;j<14;j++)for(let i=0;i<this.n;i++)rows[i].solve()
    for(const b of bodies)b.q+=b.w*h
    if(lock && lock.lambda>.18 && this.time-this.lastLock>.2){
      this.lastLock=this.time;this.event('lock',lock.lambda)
    }
    if(hit && hit.lambda>.13 && this.time-this.lastHit>.38) {
      this.hitIndex=Math.round(-wheel.q/pitch);this.lastHit=this.time;this.event('bell',hit.lambda)
    }
    this.ticks++
  }
  runUntil(t){
    const n=Math.floor(t/h+1e-6)
    while(this.ticks<n)this.step()
  }
}
