import {PI,TAU,random,brass,gold,pale,bronze,old,patina,jade,ink,slate,tile,wood,lightWood,ember,red,dark,ebony,pearl,lamp,glow,sea} from './art'
const {sin,cos,sqrt}=Math
const sides=[-1,1], stone=[0x556769,.19], darkstone=[0x293b42,.18],wall=[0x0b222a,.13],lattice=[0x642a17,.18,1],amber=[0xee8e2c,0,2]
function lantern(d,x,y,z,big=true){
  d.at(x,y,z,()=>{
    const w=big?.234:.151,h=big?.345:.249
    d.cyl(0,h+.14,0,.024,.38,brass)
    d.lathe(0,0,0,[[.02,-h],[.65*w,-h*.95],[w,-h*.68],[w,h*.68],[.65*w,h*.95],[.02,h]],lamp,12)
    for(let i=0;i<8;i++)d.frame(0,0,0,0,TAU*i/8,0,()=>d.rod([0,-h*.823,w*.948],[0,h*.823,w*.948],.012,red,6))
    for(const s of sides){
      d.cyl(0,s*h,0,w*.85,.097,bronze,w*.85,12)
      d.cyl(0,s*(h-.055),0,w*.947,.044,ember,w*.947,12)
    }
    d.ball(0,-h-.082,0,.065,gold)
    d.cyl(0,-h-.221,0,.057,.222,red,.023)
  })
}
function rail(d,x1,x2,y,z,n) {
  const len=x2-x1
  d.box(x1+len/2,y+.39,z,len,.08,.095,red,.018)
  d.box(x1+len/2,y+.1,z,len,.07,.085,bronze)
  for(let i=0;i<=n;i++){
    const x=x1+i*len/n
    const major=i%3===0||i===n
    d.box(x,y+.263,z,major?.101:.046,major?.564:.42,major?.101:.046,red)
    if(major){
      d.box(x,y+.49,z,.142,.066,.143,gold)
      d.ball(x,y+.573,z,.069,brass,.083,.069,8)
    }
  }
}
function post(d,x,z,bot,top,r){
  d.cyl(x,(top+bot)/2,z,r,top-bot,red,r*.92,16)
  for(const y of [bot+.183,top-.206]){
    d.cyl(x,y,z,r*1.125,.227,brass,r*1.125,16)
    d.cyl(x,y,z,r*1.155,.152,dark,r*1.155,16)
  }
  d.box(x,bot+.085,z,r*2.7,.17,r*2.7,bronze,.027)
  d.box(x,top-.038,z,r*2.95,.141,r*2.95,wood,.022)
}
function bracket(d,x,y,z){
  for(let i=0;i<3;i++){
    d.box(x,y+i*.129,z+i*.093,.443+.318*i,.124,.31, i===1?patina:wood,.015)
    d.box(x,y+i*.129-.035,z+.102,.181,.123,.485+.178*i,i===1?red:bronze,.014)
    for(const s of sides)d.box(x+s*(.179+i*.142),y+.081+i*.129,z+i*.098,.146,.105,.175,i===1?brass:ember)
  }
}
// The eaves are swept ruled surfaces. Rows of semicircular tiles follow
// the same quadratic cross sections as the ornamental ridge caps.
function eave(d,w,z,y,apron,height,wing=0){
  const f=(u,t)=>[u*(w-apron*(1-t)),y+height*(1-t)**2+.477*t*Math.abs(u)**6,z+apron*t]
  const sections=Math.ceil(w/.112)
  let last=null
  for(let i=0;i<=sections;i++){
    const u=(i/sections)*2-1
    if(wing&&Math.abs(u)<wing){last=null;continue}
    const path=Array.from({length:7},(_,j)=>f(u,j/6))
    if(last){
      for(let j=1;j<path.length;j++){
        const a=last[j-1],b=path[j-1],c=path[j],k=last[j]
        const x=(a[0]+b[0]+c[0]+k[0])*.25,sy=(a[1]+b[1]+c[1]+k[1])*.25
        d.box(x,sy-.037,(a[2]+c[2])*.5,(c[0]-k[0])+.068,.081,Math.hypot(c[2]-a[2],c[1]-b[1])+.05,tile,0,Math.atan2(c[1]-k[1],c[0]-k[0]),0,Math.atan2(b[1]-c[1],c[2]-b[2]))
      }
    }
    d.curve(path,.066,slate,7,8)
    const [x1,y1,z1]=path[6]
    d.disc(x1,y1,z1,.084,.098,brass,10)
    d.disc(x1,y1,z1+.051,.05,.015,jade,8)
    if(i%2===0)d.box(x1,y1-.127,z1-.128,.106,.142,.32,wood)
    last=path
  }
  for(const s of sides){
    const rim=Array.from({length:20},(_,i)=>f(s*(wing+i/19*(1-wing)),1))
    d.curve(rim,.087,bronze,8,26)
    d.curve(rim.map(([x,y,z])=>[x,y-.112,z+.041]),.039,gold,8,26)
    const path=Array.from({length:9},(_,j)=>f(s,j/8))
    path.push([s*(w+.197),y+.721,z+apron+.163],[s*(w+.261),y+.98,z+apron+.204])
    d.curve(path,.128,slate,10,14)
    d.curve(path.map(([x,y,z])=>[x+.014*s,y+.101,z]),.035,brass,8,14)
    d.ball(s*(w+.26),y+.981,z+apron+.204,.093,gold,.155,.096)
    for(let i=4;i<=7;i++) {
      let [x,y1,z1]=path[i]
      d.ball(x,y1+.159,z1,.073,bronze,.125,.076,10)
    }
  }
}
function screen(d,x,y,z,w,h,lit=false){
  d.at(x,y,z,()=>{
    d.box(0,0,-.042,w,h,.074,lit?[0xa54a20,.08]:wall)
    for(const s of sides){
      d.box(w*.5*s,0,0,.085,h+.136,.142,lattice)
      d.box(0,h*.5*s,0,w,.077,.167,lattice)
      d.box((w*.5-.082)*s,0,.009,.017,h,.053,brass)
    }
    const n=Math.max(1,Math.floor(w/.475)),m=Math.max(1,Math.floor(h/.59))
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      const a=w/n,b=h/m
      d.at((i+.5)*a-w*.5,(j+.5)*b-h*.5,0,()=>{
        const oct=.27*Math.min(a,b)
        for(const s of sides){
          d.box(a*s*.5,0,0,.031,b,.071,wood)
          d.box(0,b*s*.5,0,a,.034,.07,wood)
        }
        d.box(0,0,.019,a,.027,.054,lattice)
        d.box(0,0,.018,.03,b,.051,lattice)
        d.around(4,()=>d.box(oct,0,.047,.029,oct*2,.049,lit?wood:slate),PI/4)
        d.box(0,0,.065,.059,.059,.042,bronze,0,PI/4)
      })
    }
  })
}
function lower(d){
  d.box(0,-3.445,0,10.884,.317,5.526,darkstone,.067)
  d.box(0,-3.258,0,10.94,.103,5.536,brass,.024)
  d.box(0,-3.103,0,10.694,.241,5.277,stone,.044)
  d.box(0,-2.911,0,10.884,.169,5.474,darkstone,.05)
  d.box(0,-2.791,0,10.4,.081,5.128,bronze,.021)
  for(let i=0;i<4;i++)d.box(0,-3.528+i*.182,3.738-i*.322,3.679,.19,.672,stone,.023)
  for(const s of sides)for(let i=0;i<5;i++){
    const x=s*(2.143+i*.687)
    d.box(x,-3.087,2.654,.623,.19,.043,darkstone,.009)
    d.box(x,-3.087,2.686,.079,.079,.023,gold,0,PI/4)
  }
  d.box(0,-2.717,-.048,9.585,.063,2.53,[0x146575,.43,3])
  for(const s of sides) {
    d.box(0,-2.646,1.297*s,9.68,.211,.145,wood,.02)
    d.box(0,-2.541,1.297*s,9.711,.046,.154,brass)
    rail(d,Math.min(2.45*s,4.784*s),Math.max(2.45*s,4.784*s),-2.79,2.276,7)
  }
  d.box(0,-.023,-1.901,9.514,5.514,.155,wall)
  d.rim(0,0,-1.765,2.346,2.591,.18,jade,96)
  d.ring(0,0,-1.631,2.488,.031,brass,96)
  d.around(48,i=>d.box(2.339,0,-1.606,i%4===0?.231:.116,.029,.053,brass))
  d.around(24,()=>d.box(1.157,0,-1.766,2.25,.046,.131,ink))
  d.disc(0,0,-.92,.274,1.655,bronze)
  d.box(0,0,-1.201,6.472,.352,.388,dark,.024)
  d.box(0,0,-1.407,.425,5.295,.399,wood,.023)
  for(const s of sides){
    screen(d,3.458*s,-.015,-1.669,1.755,4.881)
    screen(d,3.991*s,1.615,-1.589,.638,1.247,true)
    rail(d,Math.min(2.32*s,4.64*s),Math.max(2.32*s,4.64*s),2.882,1.746,7)
    for(const z of [1.847,-1.784]){
      post(d,4.594*s,z,-2.767,2.202,.175)
      bracket(d,4.594*s,2.132,z)
    }
    d.frame(4.601*s,0,.012,0,s*PI/2,0,()=>screen(d,0,-.03,0,3.232,4.811))
    lantern(d,s*4.876,1.845,2.439)
    d.box(s*3.852,2.604,-.018,2.786,.335,4.032,wood,.019)
    d.box(s*3.852,2.763,-.018,2.837,.065,4.132,brass)
    d.box(3.705*s,2.91,0,2.666,.207,3.617,dark)
  }
  d.box(0,2.642,-.85,5.372,.36,2.802,wood)
  d.box(0,2.851,-.858,6.566,.122,2.874,bronze)
  eave(d,5.461,1.392,2.573,1.155,.433,.51)
}
function upper(d){
  d.box(0,4.489,-1.601,8.128,3.133,.234,dark)
  screen(d,0,4.466,-1.403,4.815,2.922)
  for(const s of sides){
    screen(d,s*3.28,4.463,-1.233,1.345,2.87,true)
    for(const z of [1.385,-1.388]){
      post(d,s*3.926,z,2.937,5.78,.166)
      bracket(d,3.926*s,5.674,z)
    }
    bracket(d,2.364*s,5.708,1.483)
    d.frame(3.94*s,0,0,0,s*PI/2,0,()=>screen(d,0,4.38,0,2.43,2.72))
    screen(d,s*3.134,4.343,1.331,1.268,2.633)
    post(d,s*2.436,1.397,2.946,5.786,.098)
    lantern(d,s*3.126,4.891,1.764)
    lantern(d,s*4.673,5.803,2.484,false)
    d.box(s*4.037,6.036,-.1,.48,.266,3.3,red)
  }
  d.box(0,6.091,-.049,8.688,.203,3.88,red)
  d.box(0,6.232,-.055,8.82,.088,4.03,brass)
  d.box(0,6.434,-.055,8.64,.369,4.13,slate)
  d.box(0,6.725,0,8.027,.383,3.584,ink)
  d.box(0,6.951,0,7.95,.125,3.664,wood)
  d.box(0,7.047,0,8.093,.12,3.732,brass)
  for(const s of sides){
    d.frame(0,0,0,0,s===1?0:PI,0,()=>eave(d,5.113,1.576,6.204,1.213,.781))
    d.frame(s*3.966,0,0,0,s*PI/2,0,()=>rail(d,-1.787,1.787,7.109,0,9))
    rail(d,-3.924,3.924,7.109,s*1.752,18)
  }
}
function instrument(d){
  d.cyl(0,7.169,0,1.544,.211,bronze,1.51,48)
  d.cyl(0,7.288,0,1.369,.118,jade,1.254,48)
  for(const s of sides){
    d.cyl(s*1.765,7.832,0,.156,1.44,brass,.094)
    d.cyl(s*1.765,7.344,0,.237,.368,bronze,.156)
    d.ball(s*1.765,8.631,0,.175,gold,.211,.175)
    d.curve([[1.05*s,7.308,0],[1.482*s,7.628,0],[1.554*s,8.027,0],[1.749*s,8.311,0]],.068,brass)
  }
  d.at(0,8.955,0,()=>{
    d.rim(0,0,0,1.635,1.774,.116,gold,96)
    d.ring(0,0,.071,1.67,.021,bronze,96)
    d.around(72,i=>d.box(1.712,0,.068,i%3?.055:.113,.021,.016,bronze))
    d.ring(0,0,0,1.817,.064,brass,96,PI/2)
    d.ring(0,0,0,1.632,.047,brass,96,0,PI/2)
    d.rod([-.949,-1.76,0],[.949,1.76,0],.037,brass)
    d.ball(.949,1.76,0,.106,lamp)
  })
}
export function tower({build}){
  build(lower)
  build(upper)
  build(instrument)
  build(d=>{
    d.frame(0,0,0,0,0,-.495,()=>{
      d.ring(0,0,0,1.464,.067,gold,96,PI/2)
      d.ring(0,0,0,1.451,.052,brass,96,0,PI/2)
      d.ring(0,0,0,1.413,.043,brass,96)
      d.ring(0,0,0,1.326,.081,patina,96,1.087)
      d.ball(0,0,0,.926,[0x0d525f,.5],.926,.926,48)
      for(let i=0;i<185;i++){
        const a=TAU*random(),h=random()*1.86-.93,r=sqrt(.93*.93-h*h),w=.011+random()**3*.036
        d.ball(cos(a)*r,h,sin(a)*r,w,i%6===0?glow:gold,w,w,6)
      }
      for(const y of [-.524,0,.524])d.ring(0,y,0,sqrt(.932**2-y*y),.011,brass,64,PI/2)
      for(let i=0;i<6;i++)d.ring(0,0,0,.93,.009,brass,64,0,i*PI/6)
    })
  },'sky',0,8.955,0,'polar')
}
