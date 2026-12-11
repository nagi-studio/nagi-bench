// Reduced-coordinate dynamics. q is clockwise wheel travel. An ideal gear
// constraint eliminates the second shaft (inertia reflected by ratio squared).
export const pitch=Math.PI/6, h=1/480, phase=-.19
const g=9.81, R=2.1, flow=.74, I=.88+1.2/4, J=.19
export class Clockwork {
 constructor(event=()=>{}){
  this.event=event; this.t=this.q=this.w=this.a=this.u=this.arm=this.v=this.bell=this.bv=this.count=0
  this.mass=Array(12).fill(0);this.drops=[];this.stream=0;this.seed=19
 }
 random(){this.seed=this.seed*16807%2147483647;return this.seed/2147483647}
 step(){
  this.t+=h
  let {q,w,a,u,count,mass}=this
  const i=count%12,d=q-count*pitch
  // Constant head supply. Each parcel carries a fixed mass.
  this.stream+=h*150
  if(this.stream>=1){
   this.stream--
   this.drops.push({x:2.34+(this.random()-.5)*.096,y:.80,z:-.62+(this.random()-.5)*.105,vz:1.8,vx:-.08,vy:-1.4,feed:true})
  }
  for(let k=this.drops.length-1;k>=0;k--){
   let p=this.drops[k]; if(p.feed)p.z+=p.vz*h;p.vy-=g*h;p.x+=p.vx*h;p.y+=p.vy*h
   let j=d<pitch/2?i:(i+1)%12, angle=d<pitch/2?d:d-pitch
   let c=Math.cos(angle),s=Math.sin(angle)
   if(p.feed&&Math.abs(p.x*c-p.y*s-R)<.40&&p.x*s+p.y*c<-.24+.48*mass[j]){
    mass[j]=Math.min(1.12,mass[j]+flow/150)
    this.drops.splice(k,1)
   }else if(p.y< -2.63)this.drops.splice(k,1)
  }
  let torque=0,inertia=I
  for(let n=0;n<12;n++)if(mass[n]){
   let b=q-n*pitch
   // Spilling over the lip as a cup tips away from the inlet
   if(Math.sin(b)>.32){
    let dm=Math.min(mass[n],h*9)
    mass[n]-=dm
    if(this.random()<dm*32)this.drops.push({x:2.5*Math.cos(b),y:-2.5*Math.sin(b),z:this.random()*.62-.31,vx:-w*2.5*Math.sin(b)+.26,vy:-w*2.5*Math.cos(b)})
   }
   torque+=g*R*mass[n]*Math.cos(b)
   inertia+=R*R*mass[n]
  }
  w+=(torque-3.1*w)*h/inertia
  u+=(-7.3*Math.cos(a)-.87*u)*h/J
  // Unilateral roller on weigh beam. Solve normal velocity and the two
  // end stops by projected impulses. The roller runs off the short toe.
  let x=R*Math.cos(d)-.08*Math.sin(d),y=-R*Math.sin(d)-.08*Math.cos(d)
  let dx=3.08-x,dy=y+.22, ca=Math.cos(a),sa=Math.sin(a)
  let l=dx*ca-dy*sa, gap=dx*sa+dy*ca-.14
  if(!this.free && l>1.04){this.free=true;this.event('release')}
  for(let it=0;it<15;it++){
   if(!this.free){
    let r=x*ca+y*sa
    let imp=Math.max(0,(w*r-u*l-gap*.22/h)/(r*r/inertia+l*l/J))
    w-=imp*r/inertia;u+=imp*l/J
   }
   u=Math.max(-a/h,Math.min((.46-a)/h,u))
   w=Math.max(-d/h,w)
  }
  this.a=a+h*u;this.u=u
  this.q=q+h*w;this.w=w
  if(this.q>=(count+1)*pitch){
   // The pawl takes up most of the angular impulse on capture.
   this.w*=.12;this.count++;this.free=false;this.event('tick')
  }
  this.striker(inertia)
 }
 striker(inertia){
  // Gravity pendulum. A passing pin pushes the underside of the lever
  // until it slides clear. Inelastic impact with the suspended bell.
  let b=this.arm,v=this.v
  v+=h*(-13*Math.sin(b)-1.1*v)
  let theta=this.q/2+phase
  for(let k=0;k<4;k++){
   let f=theta+k*Math.PI/2
   let x=1.65*Math.cos(f),y=1.65*Math.sin(f)-2.57
   let L=-x*Math.sin(b)-y*Math.cos(b),dist=x*Math.cos(b)-y*Math.sin(b)
   if(L>0 && L<1.055 && dist>-.05 && dist<.16){
    let cam=.825*Math.sin(f+b), armI=.043
    let impulse=Math.max(0,(cam*this.w-L*v+(.16-dist)*.15/h)/(L*L/armI+cam*cam/inertia))
    v+=impulse*L/armI
    this.w-=impulse*cam/inertia
   }
  }
  this.bv+=h*(-18*Math.sin(this.bell)-2.5*this.bv)
  if(b+this.bell<0 && v+this.bv<0){
   let imp=-(v+this.bv)*1.22/1.16
   if(imp>1)this.event('gong')
   v+=imp;this.bv+=.16*imp
  }
  this.bell+=this.bv*h;this.arm=b+v*h;this.v=v
 }
}
