import * as T from 'three'
import {group,lightMode} from './studio.js'
import {R,N,width,height,pitch,full} from './physics.js'
const {abs,sin,cos,min,max,sqrt}=Math
// Exact intersection of a horizontal free surface with the inclined cup.
// Volume is supplied by the particle solver. Invert the trapezoid/triangle
// area formula to get the level at either side of the cutaway.
function section(q,m){
  let c=cos(q),s=sin(q),a=abs(s)/max(.0001,c)
  let d=m/full*height+.5*a*width
  if(d<width*a)d=sqrt(2*m/full*height*a*width)
  let top=min(height,d),lo=max(0,top-width*a),extent=min(width,top/max(.00001,a))
  let x=-R-Math.sign(s||1)*width/2, other=x+Math.sign(s||1)*extent
  let pts=[[x,-height/2],[x,top-height/2],[other,lo-height/2],[other,-height/2]]
  return pts.map(([x,y])=>[x*c-y*s,y*c+x*s])
}
export function fluid(parent,x,y) {
  const root=group(parent,x,y,0)
  const verts=new Float32Array(1024*3),colors=new Float32Array(1024*3)
  const buffer=new T.BufferGeometry()
  buffer.setAttribute('position',new T.BufferAttribute(verts,3))
  buffer.setAttribute('color',new T.BufferAttribute(colors,3))
  const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  let mesh=new T.Mesh(buffer,mat);mesh.frustumCulled=false;mesh.layers.set(1);root.add(mesh)
  let n=0
  function plane(a,b,c,d,high=0x46eff6,low=0x007eaa){
    const h=new T.Color(high),l=new T.Color(low)
    for(let v of [a,b,c,c,d,a]){
      verts.set(v,n)
      ;(v===a||v===b?h:l).toArray(colors,n);n+=3
    }
  }
  function fill(pts,z,z2=-z){
    let [a,b,c,d]=pts
    plane([...b,z],[...c,z],[...d,z],[...a,z])
    plane([...b,z],[...b,z2],[...c,z2],[...c,z],0xb4fffc,0x19dced)
    plane([b[0],b[1]+.002,z],[c[0],c[1]+.002,z],[c[0],c[1]-.016,z],[b[0],b[1]-.016,z],0xffffff,0x70ffff)
    for(let [bot,top] of [[a,b],[d,c]])plane([...top,z],[...top,z2],[...bot,z2],[...bot,z])
  }
  const balls=new T.InstancedMesh(new T.SphereGeometry(1,lightMode?6:9,lightMode?4:6),new T.ShaderMaterial({
    vertexShader:`
      varying vec3 v,worldN;
      varying vec3 tint;
      void main(){
        vec4 pos=modelMatrix*instanceMatrix*vec4(position,1.);
        worldN=normalize(mat3(instanceMatrix)*normal);
        v=cameraPosition-pos.xyz;
        tint=instanceColor;
        gl_Position=projectionMatrix*viewMatrix*pos;
      }`,
    fragmentShader:`
      varying vec3 v,worldN;
      varying vec3 tint;
      void main(){
        vec3 n=normalize(worldN);
        float rim=pow(1.-abs(dot(n,normalize(v))),1.7);
        float light=max(0.,dot(n,normalize(vec3(-.65,.48,1.))));
        gl_FragColor=vec4(tint*(.82+.18*light)+vec3(.78,.55,.42)*(rim+pow(light,8.)),1.);
      }`}),1024)
  balls.frustumCulled=false;balls.layers.set(1);root.add(balls)
  const dummy=new T.Object3D(),up=new T.Vector3(0,1,0),vv=new T.Vector3()
  let count=0
  const water=new T.Color(.032,.829,.949),spray=new T.Color(.49,.963,1),mist=new T.Color(.17,.92,.953)
  function droplet(x,y,z,vx,vy,vz,r,stretch,color){
    dummy.position.set(x,y,z);dummy.scale.set(r,r*stretch,r)
    dummy.quaternion.setFromUnitVectors(up,vv.set(vx,vy,vz).normalize())
    dummy.updateMatrix()
    balls.setMatrixAt(count,dummy.matrix); balls.setColorAt(count++,color)
  }
  return e=>{
    n=0;count=0
    for(let i=0;i<N;i++)if(e.mass[i]>.004)fill(section(e.q+i*pitch,e.mass[i]),.418)
    let level=1.058+e.water
    fill([[-4.433,1],[-4.433,level],[-3.046,level],[-3.046,1]],.508)
    buffer.setDrawRange(0,n/3)
    buffer.attributes.position.needsUpdate=buffer.attributes.color.needsUpdate=true
    for(let p of e.drops){
      let v=sqrt(p.vx**2+p.vy**2)
      let r=p.kind===2?.012+.008*sin(p.vx*29):p.kind===1?.035:
        (p.kind===3?.037:.068)/sqrt(max(1,v*.61))
      let stretch=p.kind===2?1.18:p.kind===1?1.68:1.94
      droplet(p.x,p.y,p.z,p.vx,p.vy,p.vz,r,stretch,p.kind===2?spray:p.kind===1?mist:water)
      if(p.kind!==2 && (count%7===0 || Math.round((e.time-p.age)*180)%11===0)){
        droplet(p.x-r*.39,p.y,p.z+r*.826,p.vx,p.vy,p.vz,.193*r,3.8,spray)
      }
    }
    // Inlet from the upper channel, ballistic fall until it reaches the tank.
    if(e.feed>0)for(let i=0;i<46;i++){
      let t=i*.0099
      let y=2.914-4.905*t*t
      if(y<level)break
      droplet(-3.676+.71*t,y,-.09,.71,-9.81*t,0,.091- .072*t,1.52,water)
    }
    balls.count=count
    balls.instanceMatrix.needsUpdate=balls.instanceColor.needsUpdate=true
  }
}
