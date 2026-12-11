// Generalized coordinates. Positive q is clockwise. Mesh constraints
// eliminate dependent gear angles. Units m, kg, s. Semi-implicit Euler.
export const pitch=Math.PI/6,dt=1/480
export function initial(){return {q:0,w:0,b:0,v:0,index:0,m:Array(12).fill(0),h:1,u:0,drops:[],elapsed:0,flux:0}}
export function step(s,event){
 s.elapsed+=dt
 // constant head jet, ballistic parcels and capture by moving bucket
 s.flux+=dt*55
 if(s.flux>=1){s.flux--;s.drops.push({x:.29,y:3.63,z:0,vy:-.7,vx:0,m:1/55})}
 s.drops=s.drops.filter(d=>{
 d.vy-=9.81*dt;d.y+=d.vy*dt;d.x+=d.vx*dt
 if(d.m && d.y<2.83){
 let k=Math.round(s.q/pitch),a=k*pitch-s.q
 if(Math.abs(a)<.14){
 s.m[k%12]+=d.m
 s.w-=d.m*d.vy*1.78/6
 return false
 }
 d.m=0
 }
 return d.y>.47
 })
 let torque=0
 for(let i=0;i<12;i++){
 let a=s.q-i*pitch,c=Math.cos(a),r=Math.sin(a)
 if(r>.63 && s.m[i]>0){
 let loss=Math.min(s.m[i],dt*7)
 s.m[i]-=loss
 if(Math.floor(s.elapsed*120)%4===0)s.drops.push({x:-1.65+1.78*c+.16,y:2.55-1.78*r,z:.12,vy:-1,vx:-.5,m:0})
 }
 torque+=s.m[i]*9.81*1.78*c
 }
 // Loaded scoop bears on the short pallet until release. Counterweight
 // torque returns the beam when the pin clears it.
 let gap=s.q-s.index*pitch
 let force=gap>-.045?s.m[s.index%12]*9.81:0
 s.v+=(force*.69-7.6-1.6*s.v)*dt/.074
 s.b+=s.v*dt
 if(s.b<0||s.b>.31){s.b=Math.max(0,Math.min(.31,s.b));s.v=0}
 if(s.b>.17 && gap>=0){s.index++;event('tick')}
 // Three equally spaced pins, spring follower contact and reflected load
 let phi=(s.q*2/3+2*Math.PI/3-.53)%(2*Math.PI/3)-Math.PI/6
 // Slider face follows the horizontal component of the advancing pin.
 // A slotted joint constrains slider displacement to the pendulum foot.
 let reach=.57*Math.sin(phi)-.137
 let lift=Math.asin(Math.max(0,reach)/1.4)
 let contact=lift>0?Math.max(0,320*(s.h-1+lift)+1.85*s.u):0
 s.u+=(1.85-.44*s.u-contact)*dt/.048
 s.h+=s.u*dt
 if(s.h>1){if(s.u>1.6)event('bell');s.h=1;s.u=-s.u*.24}
 s.w+=(torque-11*s.w-contact*(lift>0?.57*Math.cos(phi)*2/3/(1.4*Math.cos(lift)):0))*dt/6
 s.q+=s.w*dt
 if(s.q>=s.index*pitch){s.q=s.index*pitch;s.w=0}
}
