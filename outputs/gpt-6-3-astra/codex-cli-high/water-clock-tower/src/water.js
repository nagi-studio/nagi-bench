import * as T from 'three'

// Shaded cut surface. Top follows the world-space free surface of the
// simulated volume. The shader adds colour only, no vertex displacement.
export function pool(level,depth){
  return new T.ShaderMaterial({
    uniforms:{level:{value:level},depth:{value:depth}},
    vertexShader:`
      varying vec3 w;
      varying vec3 n;
      void main(){
        w=(modelMatrix*vec4(position,1.)).xyz;
        n=normalMatrix*normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
      }`,
    fragmentShader:`
      varying vec3 w;
      varying vec3 n;
      uniform float level;
      uniform float depth;
      void main(){
        float d=clamp((level-w.y)/depth,0.,1.);
        vec3 water=mix(vec3(.16,.896,.926),vec3(.012,.33,.53),pow(d,.79));
        float rays=.5+.5*sin(18.*w.x+8.*w.y+sin(w.x*7.));
        float shine=pow(.5+.5*cos(w.x*59.+w.y*12.),4.);
        water+=(rays*.067+shine*.044)*(1.-d);
        water+=.053*pow(.5+.5*cos(19.*w.y+2.*sin(7.*w.x)),3.);
        if(d<.019)water=vec3(.69,.99,1.);
        gl_FragColor=vec4(water*(.82+.18*abs(normalize(n).z)),1.);
      }`
  })
}
export const surface=new T.MeshBasicMaterial({color:0x9df5f4})
// Reconstruct a continuous surface through successive ballistic packets.
// Cross section narrows as the speed increases (constant flux).
export function jet(parent,kind){
  const n=12, count=174
  const g=new T.BufferGeometry()
  const position=new T.BufferAttribute(new Float32Array(3*n*count),3)
  const index=[]
  for(let i=0;i<count-1;i++)for(let j=0;j<n;j++){
    const a=n*i+j,b=n*i+(j+1)%n
    index.push(a,b,a+n,b,b+n,a+n)
  }
  g.setAttribute('position',position);g.setIndex(index)
  const m=new T.ShaderMaterial({
    side:T.DoubleSide,
    vertexShader:`
      varying vec3 vN;
      void main(){
        vN=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 vN;
      void main(){
        vec3 n=normalize(vN);
        float shine=pow(max(dot(n,vec3(-.49,.2,.844)),0.),32.);
        vec3 col=mix(vec3(.36,.94,1.),vec3(.02,.56,.76),abs(n.z));
        col+=.62*shine+.14*max(0.,n.x);
        gl_FragColor=vec4(col,1.);
      }`
  })
  const obj=new T.Mesh(g,m)
  obj.frustumCulled=false;parent.add(obj)
  return w=>{
    const packets=w.drops.filter(b=>b.kind===kind||kind===1&&b.kind===4)
    packets.sort((a,b)=>b.y-a.y)
    const len=Math.min(packets.length,count)
    for(let i=0;i<len;i++){
      const b=packets[i]
      const r=(kind===1?.145:kind===2?.086:.173)/Math.sqrt(Math.max(1.55,-b.vy))
      for(let j=0;j<n;j++){
        const a=2*Math.PI*j/n
        position.setXYZ(i*n+j,b.x+r*Math.cos(a),b.y,b.z+r*Math.sin(a))
      }
    }
    position.needsUpdate=true
    g.setDrawRange(0,Math.max(0,len-1)*6*n)
    g.computeVertexNormals()
  }
}
