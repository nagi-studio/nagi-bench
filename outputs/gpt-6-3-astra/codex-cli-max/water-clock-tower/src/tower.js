import {C,X,box,beam,cyl,group,lathe,batch,orb,ring,rim,path,rod,surface,rng,radial} from './studio.js'
import {PI,TAU,drive} from './physics.js'
import {WY,BX} from './machine.js'
const {sin,cos,abs}=Math
const {bronze,brass,old,gilt,light,oak,cedar,rose,red,redlit,blackwood,deep,blue,tile,jade,green,pewter,rock,marble,ivory,glow}=C
function post(p,x,start,z,h,r){
  let y=start+h
  cyl(p,red,x,start+h/2,z,r*1.1,h,'y',20,r*.96)
  for(let [m,dy,a,b] of [[pewter,.105,1.5,.21],[brass,.26,1.2,.082],[bronze,.363,1.12,.078],[gilt,.43,1.11,.038],[brass,h-.27,1.11,.055],[old,h-.18,1.12,.096]])cyl(p,m,x,start+dy,z,r*a,b,'y',20)
  box(p,rose,x,y,z,r*2.82,.294,r*2.88)
}
function lattice(p,x,y,z,w,h,n){
  const g=group(p,x,y,z)
  for(let i of [-1,1]){
    box(g,oak,0,i*h/2,0,w,.118,.167)
    box(g,brass,0,i*(h/2-.09),.017,w,.018,.144)
    box(g,rose,i*w/2,0,0,.157,h,.174)
    box(g,oak,0,i*(h/2-.42),0,w,.043,.09)
  }
  for(let i=1;i<n;i++){
    let a=(i/n-.5)*w
    box(g,rose,a,0,0,.057,h,.091)
    for(let j of [-1,1])box(g,bronze,a,j*(h*.5-.42),.043,.223,.223,.074,0,PI/4)
  }
}
function bracket(p,x,y,z,r){
  const a=group(p,x,y,z)
  a.scale.setScalar(r)
  box(a,bronze,0,0,0,.61,.181,.668)
  for(let i of [-1,1]){
    beam(a,red,[0,.034,.024],[i*.56,.36,.156],.16,.26)
    box(a,green,i*.492,.352,.149,.288,.15,.33)
    box(a,gilt,i*.492,.334,.328,.189,.051,.044)
    box(a,red,i*.628,.526,.008,.479,.156,.55)
  }
  box(a,jade,0,.216,.281,.283,.16,.804)
  box(a,brass,0,.235,.682,.222,.137,.076)
  box(a,rose,0,.485,.426,.376,.183,.88)
  box(a,gilt,0,.492,.867,.294,.108,.052)
}
function roof(p,y,w,d,W,D,h,curve){
  const level=group(p,0,y,0)
  // A swept tile field. Four flared eaves meet along upturned hip ridges.
  for(let k=0;k<4;k++){
    let side=group(level,0,0,0,0,k*X),odd=k%2
    let a=odd?d:w,b=odd?w:d,A=odd?D:W,B=odd?W:D
    const f=(x,v,dy=0)=>[x*(a+(A-a)*v),h*(1-v)**1.8+curve*(abs(x)**5)*v**2+dy,b+(B-b)*v]
    surface(side,deep,(u,v)=>f(1-u*2,v),30,6)
    const len=Math.floor(2*A/.289)
    for(let i=0;i<=len;i++){
      let x=2*i/len-1
      path(side,i%2?tile:blue,[f(x,0),f(x,.38),f(x,.75),f(x,1)],.083,6,6)
      const pt=f(x,1)
      cyl(side,jade,...pt,.096,.118,'z',9)
      cyl(side,i%3===0?brass:green,pt[0],pt[1],pt[2]+.065,.055,.036,'z',8)
      const under=f(x,.69,-.191)
      beam(side,red,[under[0],under[1],under[2]-.41],f(x,.93,-.172),.089,.11)
    }
    const pts=Array.from({length:15},(_,i)=>f(i/7-1,1,-.131))
    path(side,brass,pts,.046,32,6)
    path(side,rose,pts.map(([x,y,z])=>[x,y-.111,z-.082]),.117,32)
    path(side,gilt,pts.map(([x,y,z])=>[x,y-.192,z-.033]),.022,32)
    const ridge=[f(1,0,.045),f(1,.32,.066),f(1,.82,.084),f(1,1,.11),[A+.21,curve+.399,B+.19]]
    path(side,green,ridge,.124,14)
    path(side,gilt,ridge.map(([x,y,z])=>[x,y+.111,z]),.046,14)
    orb(side,gilt,A+.207,curve+.464,B+.197,.098,.135,.094)
    for(let i=0;i<3;i++)orb(side,brass,...f(1,.92-i*.172,.235),.087,.132,.083)
  }
  box(level,rose,0,-.237,0,2*(W-.82),.329,2*(D-.77))
  box(level,jade,0,-.345,0,2*(W-.75),.11,2*(D-.702))
  box(level,gilt,0,-.388,0,2*(W-.742),.028,2*(D-.681))
  box(level,blackwood,0,-.442,0,2*(W-1.065),.163,2*(D-.91))
  box(level,rose,0,h-.169,0,2*w,.294,2*d)
  box(level,brass,0,h-.049,0,2*w+.083,.099,2*d+.07)
}
function railing(p,w,d,y){
  for(let k=0;k<4;k++){
    const o=group(p,0,y,0,0,X*k)
    let a=k%2?d:w,z=k%2?w:d,n=Math.ceil(a*1.87)
    for(let j=0;j<n;j++){
      let x=(2*j/n-1)*a
      box(o,red,x,.269,z,.082,.52,.082)
      cyl(o,brass,x,.531,z,.073,.053,'y',8)
      orb(o,gilt,x,.59,z,.058,.086,.058,8)
      for(let f of [.25,.5,.75])box(o,cedar,x+f*2*a/n,.27,z,.033,.28,.044)
    }
    for(let h of [.116,.431]){
      box(o,red,0,h,z,2*a,.067,.084)
      box(o,gilt,0,h+.037,z,2*a,.017,.093)
    }
  }
}
function skyInstrument(p,y,r,sky=false){
  let pos=group(p,0,y,0),fixed=group(pos),axis=group(pos,0,0,0,.39,0,-.57),star=group(axis)
  fixed.scale.setScalar(r);star.scale.setScalar(r)
  for(let i of [-1,1]){
    for(let j of [-1,1]){
      let a=group(fixed,.656*i,0,.656*j)
      box(a,bronze,0,-.982,0,.265,.107,.265)
      cyl(a,gilt,0,-.583,0,.051,.81,'y',12)
      cyl(a,jade,0,-.463,0,.076,.59,'y',12)
      for(let y of [-.151,-.742,-.881])cyl(a,brass,0,y,0,.091,.062,'y',12)
      path(a,brass,[[0,-.546,0],[.096*i,-.216,.096*j],[.146*i,-.017,.146*j]],.036,8)
    }
  }
  // Meridian, equator, ecliptic, horizon, and alidade.
  ring(fixed,gilt,0,0,0,1,.036,'z',84)
  ring(fixed,brass,0,0,0,.947,.018,'z',84)
  const horizon=group(fixed,0,0,0,X)
  rim(horizon,gilt,0,0,0,1.039,.121,.061,84)
  radial(horizon,64,(o,i)=>box(o,old,1.042,0,-.031,i%4?.049:.102,.014,.01))
  ring(star,brass,0,0,0,.86,.029,'x',74)
  ring(star,gilt,0,0,0,.886,.037,'y',74)
  ring(star,light,0,0,0,.802,.024,'z',74)
  ring(group(star,0,0,0,.58,0,.22),gilt,0,0,0,.89,.029,'y',74)
  cyl(star,brass,0,0,0,.031,2.31)
  orb(star,light,0,1.144,0,.062)
  if(!sky){
    const alidade=group(star,0,0,0,0,0,-.86)
    cyl(alidade,gilt,0,0,0,.052,1.711)
    for(let i of [-1,1])cyl(alidade,bronze,0,.811*i,0,.09,.124)
    orb(star,gilt,0,0,0,.153,.153,.153,24)
  }else{
    orb(star,blue,0,0,0,.762,.762,.762,56)
    for(let i=-3;i<=3;i++){
      const u=i*.355
      ring(star,i?brass:gilt,0,.764*sin(u),0,.764*cos(u),.007,'y',56,4)
    }
    for(let j=0;j<6;j++)ring(group(star,0,0,0,0,j*PI/6),bronze,0,0,0,.764,.006,'z',48,4)
    const rnd=rng(470)
    for(let k=0;k<32;k++){
      let a=TAU*rnd(),b=rnd()*2.6-1.3,prev
      for(let j=0;j<5;j++){
        let pt=[.778*sin(a)*cos(b),.778*sin(b),.778*cos(a)*cos(b)]
        orb(star,rnd()>.5?glow:light,...pt,.013+rnd()*.012,.016,.016,6)
        if(prev)rod(star,gilt,prev,pt,.004,4)
        prev=pt;a+=.235*(rnd()-.33);b+=.222*(rnd()-.5)
      }
    }
  }
  batch(fixed);batch(star)
  return star
}
function lantern(p,x,y,z,r){
  const q=group(p,x,y,z)
  q.scale.setScalar(r)
  cyl(q,bronze,0,.466,0,.031,.422)
  orb(q,[0xff8233,2.8],0,0,0,.277,.392,.277,16)
  for(let i of [-1,1]){
    cyl(q,red,0,i*.334,0,.19,.078,'y',16)
    cyl(q,gilt,0,i*.39,0,.139,.051,'y',12)
  }
  for(let i=0;i<10;i++){
    let a=TAU*i/10
    path(q,red,[[.15*sin(a),-.32,.15*cos(a)],[.28*sin(a),0,.28*cos(a)],[.15*sin(a),.32,.15*cos(a)]],.012,7,4)
  }
  cyl(q,redlit,0,-.649,0,.061,.435,'y',8,.024)
}
export function tower(world){
  const base=group(world)
  for(let [m,y,w,h,d] of [[rock,-.612,14.52,.342,8.72],[marble,-.416,14.27,.111,8.48],[pewter,-.23,13.921,.36,8.21],[marble,-.053,14.01,.13,8.32],[blackwood,.051,13.39,.097,7.68]])box(base,m,0,y,0,w,h,d,.041)
  for(let i=0;i<3;i++)box(base,rock,0,-.16-.216*i,4.38+.39*i,4.17,.237,.48,.03)
  box(base,deep,0,3.36,-2.66,12.51,6.529,.214)
  for(let i=-8;i<=8;i++)box(base,[0x183442,-.4],.735*i,3.36,-2.545,.678,6.38,.059)
  for(let h of [.508,5.82])box(base,blackwood,0,h,-2.34,12.44,.211,.267)
  for(let i of [-1,1]){
    for(let z of [-2.61,.187,2.69]){
      post(base,i*6.32,.113,z,6.23,.213)
      bracket(base,i*6.32,6.076,z,1.152)
    }
    for(let x of [5.26,2.946])bracket(base,i*x,6.195,2.624,.856)
    const wall=group(base,6.32*i,3.39,0,0,X)
    for(let z of [-1.245,1.245]) lattice(wall,z,0,0,2.471,5.927,7)
    box(base,rose,6.15*i,6.077,0,.303,.27,5.811)
    lantern(base,i*6.09,5.591,3.264,.732)
  }
  for(let x of [-1.05,BX,BX+2.25]){
    cyl(base,bronze,x,WY,-1.835,.188,1.585,'z')
    box(base,rose,x,WY,-1.96,.436,5.363,.319)
    box(base,old,x,WY,-1.715,.684,.718,.216)
    cyl(base,gilt,x,WY,-1.55,.299,.141,'z')
  }
  // Intermediate shaft continues to the sky display by a reduction pair.
  cyl(base,bronze,BX,5.464,-1.325,.086,5.551)
  for(let y of [3.04,6.153,7.714])cyl(base,brass,BX,y,-1.325,.223,.222)
  batch(base)
  const roofA=group(world),upper=group(world)
  roof(roofA,6.975,5.017,2.375,7.457,3.916,.554,.551)
  batch(roofA)
  railing(upper,4.93,2.315,7.50)
  for(let i of [-1,1]){
    for(let x of [2.176,4.306]){
      for(let z of [-1.943,1.647]){
        post(upper,x*i,7.474,z,2.629,.144)
        bracket(upper,x*i,9.903,z,.824)
      }
    }
    lattice(upper,i*3.274,8.819,1.506,2.016,2.598,8)
    box(upper,deep,i*3.274,8.82,1.437,2.043,2.531,.055)
    lantern(upper,i*4.326,9.327,2.016,.693)
  }
  box(upper,deep,0,8.82,-2.013,8.591,2.67,.127)
  box(upper,rose,0,9.964,1.667,9.268,.25,.351)
  roof(upper,10.506,3.092,1.947,5.883,3.773,.723,.664)
  railing(upper,3.014,1.898,11.205)
  box(upper,deep,0,11.267,0,4.03,.138,3.04)
  batch(upper)
  const top=skyInstrument(world,12.954,1.57)
  const sky=skyInstrument(world,8.753,1.211,true)
  return e=>{top.rotation.y=sky.rotation.y=drive*e.q/4}
}
