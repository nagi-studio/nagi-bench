import * as T from 'three'
import {C,X,group,batch,box,cyl,ring,orb,radial,rod,beam,rim,lathe,path} from './studio.js'
import {N,PI,TAU,drive,output,phase,R,pitch,pivot,tip,pin,leverH,armX,armY,pegR,tail} from './physics.js'
import {fluid} from './water.js'

export const WX=-1.05,WY=2.77,BX=WX+2.8,CX=BX+2.25
export const HX=CX+armX,HY=WY+armY,BELL=HX-2.01
const {sin,cos}=Math
const {gilt,light,brass,bronze,old,iron,pewter,oak,rose,red,cedar,redlit,dark,blackwood,jade,deep,blue,ivory,green}=C
function cap(p,r,z,x=0,y=0,m=gilt){
  cyl(p,old,x,y,z,r,.037,'z',16)
  cyl(p,m,x,y,z+.028,r*.86,.045,'z',12,r*.71)
  orb(p,light,x,y,z+.057,r*.42,r*.42,.026,8)
}
function bucket(p){
  const o=group(p,-R,0,0)
  // Cut away the near wall so the amount of retained water can be seen.
  box(o,oak,0,-.333,0,.85,.072,.92,.015)
  box(o,rose,0,0,-.435,.83,.65,.056)
  for(let i of [-1,1]){
    box(o,cedar,.4*i,0,0,.051,.64,.885)
    for(let y of [-.285,.295])box(o,brass,.435*i,y,0,.03,.061,.91)
    box(o,brass,.398*i,-.011,.433,.077,.68,.044)
    box(o,gilt,.394*i,.305,0,.085,.042,.906)
  }
  box(o,bronze,0,-.31,.462,.887,.106,.073)
  box(o,gilt,0,-.257,.481,.89,.022,.038)
  box(o,brass,0,.31,-.425,.87,.045,.075)
  box(o,brass,0,.304,.438,.87,.043,.04)
  for(let x of [-.399,.399])for(let y of [-.31,.28])orb(o,light,x,y,.503,.024,.024,.016,8)
  box(o,red,0,-.13,.466,.13,.34,.092)
  cyl(o,bronze,0,0,.516,.135,.071,'z',24)
  cyl(o,gilt,0,0,.645,pin,.24,'z',20)
  cyl(o,redlit,0,0,.777,.087,.031,'z',20)
  orb(o,light,0,0,.796,.044,.044,.015)
}
function wheel(w){
  for(let z of [.435,-.435]){
    rim(w,rose,0,0,z,1.583,.20,.115,72)
    rim(w,brass,0,0,z+.064,1.63,.027,.026,72)
    rim(w,bronze,0,0,z+.064,1.51,.027,.026,72)
    rim(w,brass,0,0,z,1.691,.03,.135,72)
  }
  rim(w,cedar,0,0,0,1.55,.115,.79)
  radial(w,N,(o,i)=>{
    box(o,oak,-.974,0,0,1.58,.141,.795)
    box(o,cedar,-.972,0,.404,1.56,.098,.044)
    box(o,brass,-1.557,0,.502,.22,.225,.033,.02)
    cap(o,.071,.526,-1.55)
    cyl(o,old,-1.689,0,0,.075,.84,'z',12)
    bucket(o)
    const a=group(o,0,0,0,0,0,pitch/2)
    box(a,bronze,-1.587,0,.5,.19,.053,.038)
  })
  cyl(w,rose,0,0,-.2,.465,1.57,'z')
  cyl(w,brass,0,0,.72,.249,1.1,'z',28)
  cyl(w,bronze,0,0,-1.22,.241,1.68,'z')
  for(let z of [.51,-.54])cyl(w,bronze,0,0,z,.477,.1,'z',32)
}
function gear(p,r,n,k,m,accent,d=.204){
  const sp=r>.95?.119:.09
  rim(p,m,0,0,0,r-.163,.174,d,84,.025)
  rim(p,old,0,0,0,r-.251,.042,d+.018,80)
  rim(p,accent,0,0,d/2+.008,r-.215,.027,.021,76)
  rim(p,light,0,0,d/2,r-.112,.019,.022,76)
  // Matching tooth pitches. The larger wheels have a deep channel between
  // the turned mouldings, inlaid with small fasteners.
  radial(p,n,(a,i)=>{
    box(a,m,r-.005,0,0,.196,.131,d*.89,.018)
    if(i%2===0)orb(a,accent,r-.162,0,d/2+.013,.031,.031,.018,8)
  })
  radial(p,k,a=>{
    const len=r-.365
    box(a,m,len*.5+.157,0,0,len,sp*1.14,d*.75,.021)
    box(a,accent,len*.5+.157,0,d*.37,len-.15,.024,.018)
    for(let i of [-1,1]){
      const x=r-.31
      beam(a,m,[x-.15,0,0],[x+.04,.143*i,0],.059,d*.7)
    }
    for(let i of [-1,1]){
      beam(a,m,[.285,0,0],[.20,.122*i,0],.058,d*.73)
    }
    cap(a,.047,d*.41,r-.335,0)
  })
  cyl(p,old,0,0,0,.286,.28,'z',36)
  cyl(p,m,0,0,.093,.26,.178,'z',36,.23)
  ring(p,accent,0,0,.178,.203,.019)
  cyl(p,iron,0,0,.18,.158,.08,'z',24)
  cyl(p,brass,0,0,.23,.115,.077,'z',8,.11)
  cyl(p,accent,0,0,.276,.076,.035,'z',8)
  box(p,old,0,0,.297,.079,.018,.01)
}
function counterbalance(p){
  // The flat top is the colliding face, dimensions shared with physics.js.
  let y=-pin-pivot[1]-leverH/2
  beam(p,brass,[-.07,0,0],[.47,y,0],.163,.143,.018)
  beam(p,light,[-.028,.029,.077],[.466,y+.055,.077],.022,.019)
  box(p,gilt,(tip+.416)/2,y,0,tip-.416,leverH,.145,.013)
  box(p,bronze,.703,y,.075,.505,.055,.014)
  box(p,redlit,tip-.061,y,.079,.115,.122,.012)
  box(p,brass,-.689,0,0,1.54,.156,.159,.027)
  box(p,light,-.774,.045,.081,1.29,.024,.012)
  // Adjustable weight with graduated beam.
  for(let i=0;i<11;i++)box(p,old,-.317-i*.051,-.031,.083,.013,i%5?.044:.083,.008)
  const x=-1.182
  cyl(p,bronze,x,0,0,.145,.345,'y',16)
  lathe(p,red,x,0,0,[[0,-.511],[.217,-.511],[.232,-.432],[.091,-.13]],24)
  for(let [r,y] of [[.212,-.425],[.135,-.223],[.135,.112],[.232,-.485]])cyl(p,gilt,x,y,0,r,.047,'y')
  orb(p,gilt,x,.18,0,.083)
  cap(p,.201,.094)
  cyl(p,red,0,0,.173,.092,.04,'z')
  cyl(p,light,0,0,.201,.065,.034,'z',8)
}
function hydraulics(o){
  const x=-3.74
  // The constant-head pot and the two lips, shown in section.
  box(o,old,x,.94,0,1.65,.137,1.16,.032)
  box(o,blue,x,1.616,-.54,1.48,1.29,.094)
  for(let i of [-1,1]){
    box(o,jade,x+i*.743,1.624,0,.109,1.309,1.07,.022)
    box(o,gilt,x+i*.743,1.63,.535,.088,1.349,.054,.013)
    box(o,brass,x+i*.759,1.87,0,.087,.046,1.09)
  }
  for(let sign of [-1,1]){
    box(o,bronze,x,2.289,sign*.561,1.707,.101,.112,.024)
    box(o,gilt,x,2.329,sign*.564,1.75,.041,.127)
    box(o,bronze,x+.773*sign,2.289,0,.134,.111,1.09)
    box(o,gilt,x+.773*sign,2.329,0,.153,.041,1.132)
  }
  box(o,jade,x,1.13,.53,1.53,.32,.079)
  box(o,brass,x,1.305,.58,1.582,.039,.035)
  box(o,gilt,x,.998,.583,1.734,.047,.048)
  box(o,gilt,x,2.056,.537,1.47,.018,.014)
  for(let i=-3;i<=3;i++){
    const a=group(o,x+i*.191,1.151,.58,0,0,PI/4)
    box(a,brass,0,0,0,.129,.129,.016)
    box(a,deep,0,0,.011,.089,.089,.012)
    orb(a,light,0,0,.019,.026,.026,.016,8)
  }
  for(let i=0;i<8;i++)box(o,ivory,x-.632,1.43+i*.089,.541,i%2?.076:.133,.021,.018)
  for(let i of [-1,1]){
    const y=i>0?1.19:1.92,z=i>0?0:.41
    cyl(o,brass,x+i*.91,y,z,.119,.333,'x',20)
    cyl(o,bronze,x+i*.806,y,z,.159,.072,'x',24)
    cyl(o,light,x+i*1.073,y,z,.132,.045,'x',20)
    cyl(o,dark,x+i*1.098,y,z,.086,.008,'x',20)
  }
  // Feed trough.
  box(o,oak,-4.65,2.804,-.114,2.02,.082,.53)
  for(let z of [-.37,.144]){
    box(o,rose,-4.66,2.9,z,2.029,.231,.074)
    box(o,brass,-4.66,3.01,z,2.033,.027,.078)
    for(let x of [-3.75,-4.6,-5.31])box(o,gilt,x,2.9,z,.061,.243,.092)
  }
  box(o,C.water,-4.658,2.941,-.114,2.006,.034,.428)
  // Fixed frame and bearing of the balance.
  cyl(o,old,...pivot,-.211,.167,1.728,'z')
  for(let x of [-3.02,-4.411]){
    box(o,rose,x,-.77,-.592,.178,3.32,.203)
    box(o,brass,x,.714,-.59,.218,.119,.239)
    beam(o,oak,[x,-.025,-.586],[x,.871,.361],.125,.125)
  }
  box(o,bronze,x,.834,-.04,1.863,.103,1.205,.021)
  box(o,oak,pivot[0],-.768,-.009,.155,2.574,.172)
  box(o,dark,pivot[0],-.768,.086,.048,2.388,.019)
  // Sump with a stone lip.
  box(o,deep,-2.53,-2.54,0,6.084,.142,2.33)
  box(o,[0x086789,2],-2.56,-2.452,0,6.07,.031,2.22)
  box(o,C.pewter,-2.56,-2.475,1.14,6.18,.186,.115)
  box(o,gilt,-2.56,-2.398,1.14,6.18,.034,.118)
}
export function machine(world) {
  let fixed=group(world,WX,WY), w=group(world,WX,WY),a=group(world,WX+pivot[0],WY+pivot[1],.66)
  hydraulics(fixed)
  wheel(w);counterbalance(a)
  // Coaxial wheels have different axial offsets to clear the buckets.
  gear(group(w,0,0,1.044),1.2,24,6,bronze,gilt)
  const b=group(world,BX,WY,1.044)
  gear(group(b,0,0,0,0,0,PI/32),1.60,32,8,brass,light,.236)
  gear(group(b,0,0,.432),.90,18,6,bronze,gilt,.186)
  cyl(b,old,0,0,-.687,.171,2.166,'z')
  cyl(b,brass,0,0,.27,.209,.245,'z')
  const c=group(world,CX,WY,1.476)
  gear(c,1.35,27,6,brass,light,.182)
  cyl(c,old,0,0,-1.044,.18,2.1,'z')
  rim(c,red,0,0,.115,pegR,.11,.054,84)
  radial(c,3,k=>{
    cyl(k,bronze,pegR,0,.162,.116,.104,'z',24)
    cyl(k,gilt,pegR,0,.322,.065,.332,'z',24)
    cyl(k,redlit,pegR,0,.493,.077,.044,'z',24)
    orb(k,light,pegR,0,.52,.049,.049,.019)
  },phase)
  batch(fixed);batch(w);batch(a);batch(b);batch(c)
  const liquid=fluid(world,WX,WY)
  let arm=group(world,HX,HY,1.895)
  automaton(world,arm)
  return (e)=>{
    w.rotation.z=e.q; a.rotation.z=-e.a
    b.rotation.z=e.q*drive; c.rotation.z=e.q*output
    arm.rotation.z=-e.b
    liquid(e)
  }
}

function bell(p){
  // Thin-walled cast body and inner lip.
  lathe(p,brass,0,0,0,[[.49,.014],[.522,.018],[.526,.059],[.463,.149],[.391,.521],[.374,.808],[.333,.961],[.276,1.02],[.135,1.061],[0,1.062],[0,1.016],[.264,.98],[.312,.946],[.344,.8],[.369,.52],[.43,.135],[.49,.014]],64)
  for(let [r,y,t] of [[.518,.046,.019],[.48,.129,.016],[.45,.218,.018],[.412,.39,.011],[.391,.547,.019],[.377,.754,.022],[.369,.858,.012],[.327,.961,.014],[.219,1.042,.021]]){
    ring(p,light,0,y,0,r,t,'y',64)
  }
  for(let i=0;i<16;i++){
    const a=group(p,0,0,0,0,TAU*i/16)
    for(let y of [.598,.686,.807])orb(a,bronze,0,y,.386-.07*(y-.59),.035)
    box(a,bronze,0,.306,.432,.089,.089,.016,0,PI/4)
    box(a,gilt,0,.306,.444,.06,.06,.017,0,PI/4)
    orb(a,light,0,.306,.454,.015)
    rod(a,bronze,[0,.534,.392],[0,.404,.412],.012,6)
  }
  ring(p,gilt,0,1.117,0,.111,.044)
  ring(p,bronze,0,1.238,0,.107,.033,'x')
  cyl(p,brass,0,1.35,0,.042,.14)
}
function automaton(world,arm){
  const f=group(world,HX,HY,.806)
  const bellG=group(f,BELL-HX,.413,.43)
  bell(bellG)
  // Pavilion hanging beam and the striker's dais.
  box(f,rose,-.905,1.851,.44,3.515,.166,.318,.038)
  box(f,brass,-.905,1.773,.458,3.497,.028,.333)
  box(f,jade,-.905,1.978,.44,3.671,.103,.383,.016)
  for(let x of [-2.5,.702]){
    cyl(f,red,x,.995,-.33,.082,2.107)
    cyl(f,gilt,x,1.684,-.33,.11,.074)
    beam(f,oak,[x,1.17,-.35],[x,1.81,.448],.108,.133)
  }
  box(f,rose,0,-1.468,0,1.419,.168,.976,.052)
  box(f,brass,0,-1.4,.008,1.441,.049,1.015)
  box(f,jade,0,-1.357,0,1.308,.069,.933)
  box(f,old,0,-2.14,.07,.226,1.246,.218)
  for(let i of [-1,1])beam(f,bronze,[0,-1.98,0],[.57*i,-1.474,0],.084,.11)
  // Carved drummer in scholar's cap. Local +Z faces the bell.
  const doll=group(f,.236,.058,0,0,-.744)
  const skin=[0xf5ad68,-.28],robe=[0xb9321e,-.42]
  for(let i of [-1,1]){
    orb(doll,blackwood,i*.148,-1.298,.071,.116,.088,.229)
    cyl(doll,deep,i*.138,-1.14,0,.127,.233)
  }
  lathe(doll,robe,0,0,0,[[.02,-1.113],[.401,-1.118],[.407,-1.037],[.294,-.464],[.328,-.096],[.298,.038],[.207,.139],[.104,.142]],24)
  for(let [r,y,t,m]of [[.398,-1.074,.023,gilt],[.393,-1,.011,gilt],[.304,-.415,.023,brass],[.296,-.508,.025,gilt],[.19,.121,.04,ivory]])ring(doll,m,0,y,0,r,t,'y',28)
  cyl(doll,blackwood,0,-.46,0,.305,.09)
  box(doll,gilt,0,-.449,.299,.165,.124,.029,.013)
  for(let i of [-1,1])beam(doll,ivory,[i*.181,.104,.143],[-i*.105,-.184,.311],.059,.039)
  beam(doll,gilt,[.117,-.15,.315],[.14,-.437,.273],.02,.03)
  for(let y of [-.18,-.289,-.38])orb(doll,light,.031,y,.322,.019)
  for(let i=-2;i<=2;i++)beam(doll,redlit,[.083*i,-.554,.262-.011*i*i],[.112*i,-1.032,.392-.019*i*i],.02,.02)
  orb(doll,skin,0,.398,.015,.273,.304,.273,32)
  for(let i of [-1,1]){
    orb(doll,skin,.268*i,.369,0,.061,.089,.065)
    orb(doll,C.ink,i*.107,.416,.266,.024,.034,.016)
    orb(doll,ivory,i*.107+.004,.423,.28,.006)
    orb(doll,[0xe1794f,0],i*.154,.352,.23,.043,.022,.016)
    path(doll,C.ink,[[i*.044,.454,.282],[i*.095,.475,.273],[i*.157,.465,.236]],.012,6)
  }
  orb(doll,skin,0,.368,.282,.034,.042,.028)
  path(doll,rose,[[-.051,.287,.263],[0,.279,.268],[.042,.287,.263]],.009,6)
  lathe(doll,iron,0,0,0,[[.303,.516],[.296,.627],[.243,.768],[.21,.799],[0,.813]],32)
  ring(doll,brass,0,.537,0,.297,.019,'y')
  ring(doll,old,0,.724,0,.261,.013,'y')
  for(let i of [-1,1]){
    box(doll,iron,i*.459,.612,-.14,.522,.092,.068,.027,i*.094)
    orb(doll,brass,i*.71,.637,-.14,.034)
  }
  orb(doll,gilt,0,.581,.298,.057,.069,.018)
  orb(doll,light,0,.817,0,.054)
  beam(doll,robe,[-.259,.014,0],[-.341,-.224,.255],.218,.226,.043)
  orb(doll,skin,-.33,-.264,.336,.079)
  // The return lever, shoulder, sleeve, hand and mallet share one rigid DOF.
  box(arm,gilt,0,-tail/2,.011,.102,tail,.106,.016)
  box(arm,old,0,-tail/2,.066,.046,tail-.081,.014)
  cap(arm,.061,.047,0,-tail+.031)
  cyl(arm,bronze,0,0,-.419,.107,1.108,'z')
  cap(arm,.132,.119)
  const sleeve=group(arm,0,0,-.645,0,0,-.40)
  cyl(sleeve,red,-.281,0,0,.175,.55,'x',24,.133)
  cyl(sleeve,gilt,-.529,0,0,.184,.041,'x',24)
  cyl(sleeve,ivory,-.58,0,0,.141,.086,'x')
  orb(sleeve,[0xf2aa62,-.3],-.655,0,0,.11,.123,.11)
  cap(sleeve,.152,.121)
  cyl(sleeve,cedar,-1.099,0,0,.044,.905,'x')
  for(let x of [-.81,-1.29])cyl(sleeve,gilt,x,0,0,.054,.055,'x')
  orb(sleeve,rose,-1.537,0,0,.151,.163,.161,24)
  ring(sleeve,gilt,-1.537,0,0,.157,.024,'x')
  cyl(sleeve,brass,-1.393,0,0,.103,.047,'x')
  batch(arm);batch(f)
}
