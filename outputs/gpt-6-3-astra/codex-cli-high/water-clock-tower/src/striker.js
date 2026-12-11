import * as T from 'three'
import {group,mesh,box,cyl,ball,disc,band,ring,rod,rail,polar,bake,hub,inscription,mat,TAU,vec,
gold,pale,brass,bronze,patina,jade,deep,ink,red,ruby,wood,light,dark,ivory,aqua,foam,lamp} from './art.js'
import {pivot} from './physics.js'

const skin=mat(0xe89b57,.09)
function bell(g){
  const pts=[[.072,-.16],[.262,-.194],[.39,-.25],[.46,-.36],[.49,-.46],[.53,-1.1],[.58,-1.4],[.68,-1.635],[.676,-1.684],[.61,-1.684],[.52,-1.42],[.435,-.46],[.36,-.3],[.067,-.25]]
  mesh(g,new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),64),brass)
  ring(g,gold,0,0,0,.148,.046)
  for(const [y,r,h,m] of [[-.234,.296,.023,pale],[-.427,.48,.022,gold],[-.51,.499,.026,bronze],[-.786,.512,.013,pale],[-.839,.52,.015,gold],[-1.27,.558,.028,gold],[-1.323,.57,.02,bronze],[-1.535,.637,.019,pale],[-1.655,.683,.035,gold]]){
    ring(g,m,0,y,0,r,h).rotation.x=1.571
  }
  for(let i=0;i<24;i++){
    const a=group(g);a.rotation.y=i*TAU/24
    for(let y of [-.581,-.696])ball(a,gold,0,y,.501,.039)
    if(i%3===0){
      box(a,gold,0,-1.05,.53,.017,.416,.024)
      disc(a,bronze,0,-1.07,.53,.151,.062)
      ring(a,gold,0,-1.07,.57,.123,.019,24)
      ball(a,pale,0,-1.07,.569,.076,.076,.027)
    }
    box(a,bronze,0,-1.432,.6,.087,.087,.023,.785)
  }
}
export function figure(g){
  for(const s of [-1,1]){
    cyl(g,ink,.159*s,-1.408,0,.107,.39)
    ball(g,ink,s*.159,-1.61,.068,.132,.094,.195)
    ball(g,ivory,s*.159,-1.663,.068,.135,.033,.197)
  }
  cyl(g,ruby,0,-.911,0,.398,.73,.245,16)
  cyl(g,gold,0,-1.254,0,.404,.047,.401,16)
  cyl(g,red,0,-.271,0,.26,.55,.335)
  ball(g,red,0,-.062,0,.35,.17,.32)
  for(const [s,z] of [[1,.312],[-1,.296]]){
    rod(g,s===1?gold:ivory,[-s*.163,.064,.198],[s*.12,-.325,z-.04],.031)
  }
  cyl(g,ink,0,-.539,0,.284,.143,.284)
  for(let i=-3;i<=3;i++){
    const a=group(g);a.rotation.y=i*.504
    box(a,gold,0,-.54,.286,.097,.092,.023)
  }
  cyl(g,skin,0,.139,0,.132,.236)
  ball(g,skin,0,.381,0,.286,.32,.275)
  ball(g,ink,0,.468,-.079,.296,.29,.247)
  for(let side of [-1,1]){
    ball(g,skin,side*.272,.381,.023,.056,.088,.054)
    ball(g,dark,side*.105,.409,.254,.026,.037,.019)
    ball(g,ink,side*.105,.488,.248,.07,.014,.018).rotation.z=side*.15
    ball(g,ink,side*.061,.265,.245,.082,.022,.023).rotation.z=-side*.33
    ball(g,ruby,side*.176,.327,.211,.052,.019,.011).rotation.y=side*.68
  }
  ball(g,skin,0,.345,.275,.043,.061,.059)
  ball(g,ink,0,.152,.167,.102,.123,.059)
  cyl(g,ink,0,.667,0,.313,.205,.324)
  ball(g,ink,0,.815,-.078,.302,.17,.234)
  cyl(g,deep,0,.619,0,.32,.046,.32)
  box(g,gold,0,.669,.318,.092,.092,.031,.785)
  for(let side of [-1,1]){
    rod(g,ink,[.26*side,.689,-.069],[.694*side,.729,-.094],.033,.047)
    ball(g,ink,.712*side,.731,-.094,.072,.047,.052)
  }
  rod(g,red,[-.28,-.065,0],[-.33,-.7,.068],.157,.19)
  ball(g,skin,-.329,-.754,.095,.099)
}
export function makeStriker(p){
  const base=group(p)
  const hanger=group(p,-8,.65,2.43)
  bell(hanger);bake(hanger)
  for(const x of [-9.02,-6.98]){
    cyl(base,ruby,x,-.39,1.41,.119,3.42)
    for(const y of [-1.809,-1.694,.79,.944])cyl(base,brass,x,y,1.41,.155,.065)
    box(base,red,x,1.015,1.96,.265,.221,1.42)
    for(const s of [-1,1])box(base,gold,x+s*.102,1.015,2.68,.032,.221,.028)
    disc(base,gold,x,1.015,2.686,.064,.053)
  }
  box(base,ruby,-8,1.254,2.43,2.845,.219,.276)
  box(base,gold,-8,1.38,2.43,2.919,.057,.309)
  box(base,deep,-8,1.235,2.577,2.641,.104,.038)
  cyl(base,bronze,-8,.979,2.43,.05,.37)
  ring(base,gold,-8,.774,2.43,.088,.023).rotation.y=1.57
  box(base,dark,-7.38,-1.834,1.99,4.46,.28,2.192)
  box(base,red,-7.38,-1.759,3.08,4.49,.052,.044)
  box(base,gold,-7.38,-1.922,3.08,4.49,.042,.044)
  const puppet=group(base,...pivot,2.45)
  puppet.position.y=0;puppet.rotation.y=-.79
  figure(puppet)
  bake(base)
  const arm=group(p,...pivot,2.123)
  box(arm,gold,.48,0,0,.96,.116,.118)
  box(arm,bronze,.478,0,.063,.876,.052,.016)
  disc(arm,bronze,0,0,.374,.082,.836)
  const sleeve=group(arm,0,0,.693)
  rod(sleeve,red,[0,0,0],[-.434,-.477,0],.166,.21)
  rod(sleeve,gold,[-.389,-.43,0],[-.44,-.49,0],.214,.217)
  rod(sleeve,ivory,[-.44,-.49,0],[-.477,-.532,0],.183,.18)
  hub(sleeve,0,0,.132,.172)
  rod(sleeve,light,[-.484,-.515,0],[-1.026,-.85,-.386],.067)
  ball(sleeve,skin,-.546,-.579,-.039,.123)
  rod(sleeve,bronze,[-.918,-.85,-.386],[-1.146,-.85,-.386],.148)
  for(const x of [-1.102,-.95])rod(sleeve,gold,[x,-.85,-.386],[x+.03,-.85,-.386],.156)
  ball(sleeve,dark,-1.14,-.85,-.386,.059,.147,.147)
  bake(arm)
  return w=>{arm.rotation.z=w.arm;hanger.rotation.z=w.bell}
}
