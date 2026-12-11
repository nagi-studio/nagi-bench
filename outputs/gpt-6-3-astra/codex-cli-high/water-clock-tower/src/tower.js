import {globeRatio} from './physics.js'
import * as T from 'three'
import {group,mesh,box,cyl,ball,disc,band,ring,rod,rail,polar,bake,hub,inscription,mat,TAU,
gold,pale,brass,bronze,patina,jade,deep,ink,red,ruby,wood,light,dark,ivory,aqua,foam,lamp} from './art.js'

const stone=mat(0xb6b3a0),slate=mat(0x627376),tile=mat(0x10515a,.38),navy=mat(0x093c52,.41)
function four(p,fn){
  for(let i=0;i<4;i++){const s=group(p);s.rotation.y=TAU*i/4;fn(s,i)}
}
function roof(p,y,r,R){
  const o=group(p,0,y,0)
  four(o,a=>{
    function point(u,v){
      const d=r+(R-r)*v
      return [d*u,.77*(1-v)**2+.42*u**6*v*v,d]
    }
    const g=new T.PlaneGeometry(1,1,32,8)
    for(let i=0;i<=8;i++)for(let j=0;j<=32;j++){
      g.attributes.position.setXYZ(i*33+j,...point(j/16-1,i/8))
    }
    g.computeVertexNormals()
    mesh(a,g,tile)
    for(let j=-13;j<=13;j++){
      const u=j/13
      rail(a,Math.abs(u)===1?gold:patina,[0,.25,.5,.75,1].map(v=>point(u,v)),Math.abs(u)===1?.075:.036,6)
      const [x,h,z]=point(u,1)
      disc(a,brass,x,h,z+.033,.055,.09,9)
    }
    for(const [h,c,t] of [[-.047,gold,.046],[-.135,ruby,.064],[-.2,brass,.032]]){
      rail(a,c,Array.from({length:17},(_,j)=>{const [x,y,z]=point(j/8-1,1);return [x,y+h,z]}),t,32)
    }
    rail(a,gold,[[R-.28,.29,R-.28],[R,.42,R],[R+.18,.64,R+.18],[R+.22,.82,R+.22]],.079)
    ball(a,gold,R+.22,.82,R+.22,.065,.146,.065)
    rod(a,gold,[R,.34,R],[R,-.12,R],.018)
    cyl(a,brass,R,-.158,R,.114,.165,.055,12)
    ball(a,gold,R,-.259,R,.049)
  })
  bake(o)
}
function fence(g,y,r,num,frontGap){
  four(g,(a,i)=>{
    for(let j=0;j<num;j++){
      const w=2*r/num,x=-r+j*w
      if(i===0&&frontGap&&Math.abs(x+w/2)<1.0)continue
      for(const h of [.146,.448])box(a,h>.2?red:brass,x+w/2,y+h,r,w,.056,.076)
      for(let k=1;k<4;k++)box(a,red,x+w*k/4,y+.29,r,.045,.274,.051)
      for(const xx of [x,x+w]){
        box(a,ruby,xx,y+.276,r,.09,.55,.09)
        ball(a,gold,xx,y+.571,r,.068)
      }
    }
  })
}
function supports(g,r,base,height){
  four(g,a=>{
    for(let i=-2;i<=2;i++){
      const x=r*i/2
      cyl(a,red,x,base+height/2,r,.104,height,.096,12)
      for(const h of [.07,height-.22])cyl(a,gold,x,base+h,r,.117,.082,.117,12)
      for(let j=0;j<3;j++){
        box(a,j===1?jade:ruby,x,base+height+j*.11-.225,r+j*.088,.32+j*.178,.138,.42+j*.193)
        box(a,gold,x,base+height+j*.11-.224,r+.231+j*.184,.23+j*.13,.029,.019)
      }
    }
    box(a,ruby,0,base+height-.38,r,r*2,.27,.16)
    box(a,deep,0,base+height-.37,r+.084,r*2,.154,.012)
    for(let i=0;i<12;i++)box(a,brass,((2*i+1)/12-1)*r,base+height-.369,r+.103,.101,.101,.028,.785)
  })
}
function lantern(g,x,y,z){
  cyl(g,brass,x,y+.31,z,.021,.33)
  ball(g,lamp,x,y,z,.157,.222,.157)
  for(let h of [-.194,.194])cyl(g,ruby,x,y+h,z,.104,.076,.104,12)
  cyl(g,red,x,y-.313,z,.037,.17,.015)
}
function armillary(g){
  for(let a=0;a<4;a++){
    const p=group(g);p.rotation.y=Math.PI/4+a*TAU/4
    cyl(p,bronze,1.24,-.903,0,.11,1.494,.076)
    for(const h of [-1.51,-1.38,-.39,-.17])cyl(p,gold,1.24,h,0,.132,.073)
    rail(p,brass,[[.41,-1.51,0],[.73,-1.43,0],[1.08,-1.031,0],[1.25,-.84,0]],.071)
    box(p,brass,0,-1.522,0,2.94,.124,.211)
  }
  ring(g,gold,0,0,0,1.59,.071,88)
  ring(g,brass,0,0,0,1.468,.047,88)
  polar(g,48,(a,i)=>box(a,pale,1.52,0,0,.124,i%4?.022:.043,.067))
  const horizon=group(g);horizon.rotation.x=Math.PI*.5
  band(horizon,gold,0,0,0,1.769,1.57,.09)
  polar(horizon,36,(a,i)=>box(a,bronze,1.675,0,.056,.136,.026,.024))
  const eq=group(g);eq.rotation.z=.66
  ring(eq,gold,0,0,0,1.326,.064).rotation.y=1.57
  ring(eq,brass,0,0,0,1.284,.034).rotation.x=1.57
  ring(eq,pale,0,0,0,1.211,.049).rotation.x=1.23
  rod(eq,gold,[0,-1.8,0],[0,1.8,0],.045)
  for(const k of [-1,1])ball(eq,gold,0,1.681*k,0,.136)
  ball(eq,lamp,0,0,0,.158)
}
export function makeTower(g){
  const base=group(g)
  for(let i=0;i<4;i++)box(base,[slate,stone,slate,stone][i],0,.12+i*.167,0,7.31-.163*i,.197,7.31-.163*i)
  for(let i=0;i<6;i++)box(base,stone,0,.054+i*.114,4.749-i*.192,2.144,.124,.26)
  for(const k of [-1,1])rod(base,slate,[k*1.14,.027,4.937],[k*1.14,.749,3.363],.142,.142,6)
  fence(base,.681,3.192,8,true)
  box(base,ruby,0,2.214,0,4.812,3.079,4.818)
  supports(base,2.485,.709,3.246)
  four(base,(a,i)=>{
    for(let j=-3;j<=3;j++){
      const x=j*.621
      box(a,dark,x,2.162,2.441,.56,2.286,.062)
      for(let k=-1;k<=1;k++){
        box(a,red,x+k*.17,2.149,2.501,.033,2.234,.031)
      }
      for(let k=-5;k<=5;k++)box(a,brass,x,2.164+.204*k,2.51,.54,.032,.024)
    }
    for(let k of [-1,1])lantern(a,2.388*k,3.13,2.8)
  })
  for(let j=0;j<3;j++){
    const y=1.192+.748*j
    box(base,deep,0,y,2.563,2.667,.71,.111)
    box(base,gold,0,y-.364,2.609,2.927,.059,.164)
    for(let k=-1;k<=1;k++){
      const x=k*.831
      box(base,ink,x,y,2.631,.554,.619,.035)
      for(let s of [-1,1])box(base,brass,x+s*.323,y,2.651,.061,.707,.081)
      const man=group(base,x,y+.069,2.732)
      man.scale.setScalar(.237)
      cyl(man,red,0,-.64,0,.42,1.32,.29,9)
      cyl(man,gold,0,-.52,0,.379,.141,.379,9)
      cyl(man,ivory,0,.315,0,.261,.56,.273,9)
      cyl(man,ink,0,.701,0,.337,.311,.224,9)
      box(man,ink,0,.691,0,1.36,.089,.13)
      for(let s of [-1,1]){
        box(man,ink,s*.182,-1.491,.03,.192,.396,.295)
        box(man,ruby,s*.333,-.303,.213,.233,.733,.257,s*.28)
        box(man,dark,s*.113,.432,.263,.031,.053,.02)
      }
      box(man,k===0?gold:ivory,0,-.319,.496,.441,.711,.111)
      box(man,ruby,0,-.269,.565,.196,.182,.02,.785)
    }
  }
  box(base,bronze,0,3.427,2.749,1.97,.492,.131)
  box(base,deep,0,3.427,2.826,1.88,.421,.044)
  inscription(g,"水运仪象台",0,3.425,2.863,.345)
  roof(g,4,2.02,3.446)
  for(const [h,r,c] of [[4.671,4.63,ruby],[4.794,4.86,brass],[4.886,5.063,deep],[6.59,4.4,ruby],[7.451,4.612,brass],[7.557,4.855,deep]])box(base,c,0,h,0,r,.131,r)
  fence(base,4.927,2.384,6)
  fence(base,7.637,2.257,6)
  supports(base,1.988,4.876,1.951)
  for(const x of [-1.77,1.77])lantern(base,x,6.029,2.192)
  roof(g,6.83,1.97,3.061)
  armillary(group(base,0,9.25,0))
  bake(base)
  const globe=group(g,0,5.817,.62)
  ball(globe,navy,0,0,0,.931)
  for(let j=-3;j<=3;j++)ring(globe,brass,0,j*.228,0,Math.sqrt(.933**2-(j*.228)**2),.012).rotation.x=1.571
  for(let j=0;j<9;j++)ring(globe,brass,0,0,0,.935,.009).rotation.y=j*Math.PI/9
  ring(globe,gold,0,0,0,.956,.041).rotation.x=1.141
  for(let i=0;i<78;i++){
    let a=2.4*i,y=(i/78-.5)*1.742,r=Math.sqrt(.937**2-y*y)
    ball(globe,lamp,r*Math.cos(a),y,r*Math.sin(a),.022)
  }
  bake(globe)
  return w=>{globe.rotation.y=-w.q*globeRatio}
}
