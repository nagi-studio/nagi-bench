import * as T from 'three'
export const duration=31.5
export const clamp=x=>Math.max(0,Math.min(1,x))
export function smooth(x){x=clamp(x);return x*x*(3-2*x)}
const {sin,cos,tan}=Math
const timing=[[0,.48],[7.3,7.96],[11.9,9.56],[14,11.1],[19.9,17.7],[24.55,22.47],[26.12,23.15],[31.5,28.53]]
export function physicsTime(time){
  for(let i=1;i<timing.length;i++){
    const [a,b]=timing[i-1],[c,d]=timing[i]
    if(time<=c)return b+(time-a)*(d-b)/(c-a)
  }
  return timing.at(-1)[1]
}
// Optical axis: aim xyz, span at aim, azimuth, pitch, horizontal film shift.
const shots=[
  [0,0,5.68,0,20.24,-.345,.131,.202],
  [2.83,0,5.77,0,19.58,-.128,.11,.201],
  [4.06,-4.52,4.09,.12,4.67,.23,.218,0],
  [6.71,-4.45,4.07,.05,4.46,.072,.187,0],
  [7.76,-3.95,2.95,.26,2.525,.14,.161,0],
  [10.84,-4.001,2.888,.28,2.366,-.045,.085,0],
  [12.56,-1.922,2.856,.32,6.44,-.31,.082,0],
  [15.66,-1.61,2.784,.4,6.52,-.112,.109,0],
  [17.04,.82,2.701,1,4.77,.21,.17,0],
  [19.64,2.141,2.827,1.23,4.23,.338,.166,0],
  [20.88,3.693,4.152,1.17,4.6,-.062,.152,0],
  [23.87,3.65,4.421,1.2,4.25,.135,.096,0],
  [24.94,3.711,4.498,1.37,4.11,.188,.085,0],
  [26.33,3.569,4.982,1.17,3.097,-.121,.106,0],
  [27.27,3.59,4.904,1.18,3.13,-.097,.101,0],
  [28.94,0,5.65,0,19.55,.178,.11,.208],
  [31.5,0,5.68,0,20.287,.34,.138,.208]
]
export function cinematography(cam,t){
  let i=1
  while(i<shots.length-1 && t>shots[i][0])i++
  const a=shots[i-1],b=shots[i]
  let u=clamp((t-a[0])/(b[0]-a[0]))
  let f=smooth(u)
  let [,x,y,z,span,yaw,tilt,offset]=a.map((v,j)=>v+(b[j]-v)*f)
  // Interpolate the apparent size of the subject geometrically in dollies.
  span=a[4]*Math.pow(b[4]/a[4],f)
  let dst=span/(2*tan(cam.fov*Math.PI/360))
  cam.position.set(x+dst*cos(tilt)*sin(yaw),y+dst*sin(tilt),z+dst*cos(tilt)*cos(yaw))
  cam.lookAt(new T.Vector3(x,y,z))
  cam.setViewOffset(1920,1080,-1920*offset,0,1920,1080)
  cam.updateMatrixWorld()
}
