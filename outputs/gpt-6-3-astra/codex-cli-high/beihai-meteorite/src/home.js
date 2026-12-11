import {T,V,mesh,put,group,box,batch,hemi,light,sun,flat,glow,halo,tex,label,rng,dust,PI,tau,cos,sin,abs,mix,S,shot,lens,max,min} from './world'
import {voxelMaterial,buildVoxelGeometry,voxelSphere} from '@agentbench/voxel-kit'
import {actor,silhouette,walk,idle,lerpPose} from './cast'
const brass=0xb78443,dark=0x311c18,walnut=0x754130,iron=0x1b2a32
function rock(p,seed,x,y,z,diam,high=false){
 let r=rng(seed*314),rad=high?10:4
 let colors=[0x202434,0x39323a,0x494b56,0x676059,0x8f8270,0xc9ac84]
 let geom=voxelSphere(rad,(i,j,k,d)=>{
  let edge=.858+.094*sin(.79*i+j*.62+seed)+.055*cos(j+k)+r()*.08
  if(d>edge)return null
  let l=(i*2+j-k+seed)%9===0?2:0
  return colors[Math.floor(r()*3.8)+l]
 },{voxel:diam/(rad*2)})
 let o=mesh(p,geom,voxelMaterial({metalness:.21,roughness:.48}),x,y,z)
 o.rotation.y=r()*3;o.scale.y=.69+.32*r()
 o.castShadow=o.receiveShadow=true
 return o
}
function shadow(p,x,y,z,w,d){
 let o=mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:halo,color:0x090304,transparent:true,opacity:.99,depthWrite:false}),x,y,z)
 o.rotation.x=-PI/2
}
function tea(p,x,z){
 let g=group(p,x,.84,z)
 let cup=buildVoxelGeometry({size:[18,14,18],at(i,j,k){
  let d=Math.hypot(i-8.5,k-8.5)
  if(d>min(9,6+Math.floor(j/3)))return null
  if(j>2&&d<min(7.7,4.7+Math.floor(j/3)))return j==10?0x883f0f:null
  if(j==0||j==12||j==3||j>5&&j<10&&(i+k+j)%5==1)return 0x225985
  return 0xe9e4cc
 }},{voxel:.008})
 let o=mesh(g,cup,voxelMaterial({roughness:.24}),0,.055,0)
 o.castShadow=true
 box(g,0x245069,0,.004,0,.176,.008,.176).rotation.y=.25
 shadow(g,0,.001,0,.44,.48)
 return g
}
function timber(){
 let r=rng(23)
 let map=tex(512,128,(c,w,h)=>{
  c.fillStyle='#87513a';c.fillRect(0,0,w,h)
  for(let i=0;i<510;i++){
   c.fillStyle=r()>.45?'#21091233':'#ffce7c26'
   c.fillRect(r()*w,r()*h,r()*153,.2+r()*1.8)
  }
 })
 return new T.MeshStandardMaterial({map,roughness:.65})
}
function archive(p,x,z,ry){
 let c=group(p,x,0,z);c.rotation.y=ry
 let a=batch(c),b=batch(c,true)
 a(dark,0,1.31,-.09,1.61,2.62,.26);a(0x482920,0,.28,.21,1.62,.56,.52)
 for(let j=0;j<2;j++){
  a(walnut,j*.76-.38,.28,.49,.72,.41,.066);a(brass,j*.76-.38,.31,.54,.18,.034,.04)
 }
 for(let i of [-1,1]){a(walnut,i*.8,1.31,.17,.099,2.62,.63);a(brass,i*.738,1.56,.467,.021,1.97,.029)}
 for(let i=0;i<4;i++){
  let y=.579+i*.66
  a(walnut,0,y,.23,1.66,.077,.62);a(brass,0,y,.55,1.53,.019,.018)
  if(i===3)break
  b(0xffefbc,0,y+.594,.23,1.35,.036,.1)
  for(let j=-1;j<=1;j++){
   let k=abs(x*100+61*z)+i*493+j*71
   let d=.29+.083*sin(k)
   rock(c,k,j*.485,y+.103+d*.41,.232,d).material.emissive.setHex(0x221615)
   a(iron,j*.485,y+.069,.239,.34,.057,.285)
   a(0xffcf8c,j*.485,y+.087,.422,.16,.053,.055)
   a(0x664231,j*.485,y+.094,.451,.12,.012,.004)
  }
  glow(c,0xffba56,0,y+.57,.515,2,.88,.35)
 }
 a.end();b.end()
 mesh(c,new T.PlaneGeometry(1.49,1.89),new T.MeshBasicMaterial({color:0x8cd9db,transparent:true,opacity:.062,depthWrite:false}),0,1.55,.474)
}
function study(p){
 const r=rng(7),wood=timber(),a=batch(p)
 for(let i=-9;i<=9;i++)box(p,wood,0,-.071,i*.378,7,.13,.375)
 a(0x433531,0,1.5,-2.96,7.2,3.5,.15)
 for(let i of [-1,1]){
  a(0x563f33,3.51*i,1.5,0,.13,3.5,6.2)
  archive(p,2.26*i,-2.73,0);archive(p,i*3.28,-1.27,-i*PI/2);archive(p,i*3.28,.56,-i*PI/2)
  a(walnut,i*1.31,1.5,-2.55,.16,3.1,.16)
 }
 for(let i=-7;i<=7;i++)a(dark,i*.63,2.87,0,.18,.21,6)
 for(let i=-5;i<=5;i++){
  a(dark,i*.252,1.75,-2.57,.048,2.4,.1)
  a(walnut,0,1.75+i*.212,-2.54,2.55,.04,.1)
 }
 const win=mesh(p,new T.PlaneGeometry(2.65,2.27),new T.MeshBasicMaterial({map:tex(256,256,(c,w,h)=>{
  c.fillStyle='#fff6bc';c.fillRect(0,0,w,h)
  for(let i=0;i<1100;i++){
   let x=r()*w,y=r()*h
   if(y<130+sin(x*.03)*60&&r()<.76)continue
   c.fillStyle=r()>.5?'#dca155':'#f9c376';c.fillRect(x,y,7+r()*18,9)
  }
 })}),0,1.77,-2.67)
 win.material.color.setRGB(2.9,1.66,.74)
 const sunlight=glow(p,0xff9a42,0,1.82,-2.22,5.4,3,.78)
 for(let j=0;j<6;j++){
  let beam=mesh(p,new T.PlaneGeometry(.3+r()*.25,4),new T.MeshBasicMaterial({map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.11,color:0xffab60}),-.75+j*.32,1.6,-1)
  beam.rotation.set(-.92,.06,.31)
 }
 // Walnut counter, brass corners, a writing mat and a stack of old catalogues.
 box(p,wood,0,.788,0,1.52,.10,1.32)
 a(dark,0,.669,0,1.38,.15,1.17)
 for(let i of [-1,1])for(let j of [-1,1]){
  a(walnut,i*.613,.33,j*.49,.1,.66,.1)
  a(brass,i*.71,.78,j*.634,.12,.076,.071)
 }
 a(0x28504b,.035,.84,.04,.82,.006,.97)
 for(let i=0;i<3;i++){
  a(0xd1ac79,-.44+i*.011,.873+.062*i,-.42,.41,.06,.27,0,i*.07)
  a([0x632e1f,0x194044,0x624838][i],-.44+i*.011,.905+.062*i,-.417,.42,.012,.28,0,i*.07)
 }
 // Green enamel lamp.
 a(brass,-.584,1.18,-.48,.032,.55,.033)
 a(brass,-.443,1.455,-.48,.306,.042,.042)
 for(let j=0;j<5;j++)a(0x185548,-.246,1.37+.037*j,-.48,.426-.061*j,.04,.28-.039*j)
 box(p,flat(0xffefb3),-.246,1.344,-.48,.34,.02,.24)
 glow(p,0xffb24c,-.246,1.32,-.434,1.01,.6,.53)
 a.end()
 light(p,0xffb357,1.09,2.23,-.247,1.27,-.46)
 let lamp=light(p,0xffbe76,3.4,4,.23,2.1,1.25)
 hemi(p,0xffdfbc,0xa3aec4,.49)
 let key=sun(p,0xffb963,3.31,-1.12,3.63,-4.4)
 key.castShadow=true;Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.1,far:10});key.shadow.mapSize.set(768,768);key.shadow.bias=-.00024;key.shadow.normalBias=.007
 sun(p,0x709fc6,1.05,2.5,1.31,.9)
 const night=light(p,0xe7984d,0,2.15,-1.28,1.46,-1.65)
 const motes=dust(p,660,4,5,3,4,0xffd589,.008)
 const c1=tea(p,.49,.23),c2=tea(p,-.51,.25)
 let steam=dust(p,74,553,.049,.22,.046,0xffdcc2,.009)
 steam.material.opacity=.25
 const tray=group(p,0,.85,.05)
 box(tray,brass,0,.013,0,.72,.025,.297)
 box(tray,0x811e19,0,.028,0,.69,.011,.282)
 for(let j=-1;j<=1;j++){
  rock(tray,8+j,j*.22,.114,.009,.191,true)
  shadow(tray,j*.22,.034,.02,.4,.39)
 }
 let radio=group(p,-1.19,.96,-1.93)
 box(radio,wood,0,-.5,0,1.28,.95,.58)
 box(radio,0x693321,0,.175,0,.69,.4,.25)
 box(radio,0x18222a,0,.18,.13,.625,.34,.022)
 for(let j=-6;j<=6;j++)box(radio,0x916b46,-.104+j*.025,.18,.154,.011,.29,.014)
 box(radio,flat(0xffb24a),.18,.256,.158,.21,.08,.012)
 for(let i of [-1,1])box(radio,brass,.174+i*.056,.119,.17,.075,.08,.07)
 return (t)=>{
  sunlight.visible=t<180;lamp.intensity=t>=180?1.21:3.42;win.material.color.setRGB(...(t>=180?[.17,.28,.43]:[2.9,1.66,.74]));key.intensity=t>=180?.31:3.31
  night.intensity=t>=180?.79:0;tray.visible=t>=53&&t<71;tray.position.z=.05-.14*(1-S(t,53,54.4))
  motes.position.set(sin(t*.16)*.31,1.36+.23*sin(t*.24),.23*cos(t*.21))
  steam.visible=t<71;steam.position.set(.49+.016*sin(t*4),1.07+.031*cos(t*3),.23);steam.rotation.y=t
  c1.visible=t<180||t>=187
 }
}
export function createHome(root){
 const home=study(root),a=actor(root,1,1,'收藏者',1.76),z=actor(root,0,0,'章北海',1.82)
 return (id,t,p)=>{
  home(t)
  const late=t>=180
  z.root.visible=!late;a.root.visible=t>=17.5&&t<187
  a.root.position.set(-1.097,0,-.012)
  a.root.rotation.y=1.16-.14*sin(t*.27)+(late?.94:0)
  let rise=(start,end)=>S(t,start,start+.7)-S(t,end-.7,end)
  let g=rise(24,26.6)+rise(29,35.7)+rise(45.5,48.8)+rise(60.8,63.9),present=rise(51.5,55.2)
  let pose=idle(t)
  let laugh=rise(45.5,48.9),down=rise(49.7,58.3)
  pose.neck=[.06+.36*down+.09*sin(5*t)*g-.14*laugh,.17+.089*sin(t*2.3)-.39*rise(29.8,34),.07*sin(t)+.15*rise(59.9,63.8)]
  pose.hips=[.042+.17*present,0,0]
  pose.armR=[-.36-g*(.88+.18*sin(t*4))-.57*present,.26,-.11-.34*g]
  pose.armL=[-.53-.38*laugh-.61*present,-.21,.13+.13*cos(t)]
  if(late){pose=idle(t);pose.neck=[.07+.23*S(t,184,186),-.18,.04];pose.hips=[.07,0,0];a.root.position.set(-1.12,0,-.77);a.root.rotation.y=-2.67}
  a.act(t,pose,laugh>.1?4:0)
  let arrive=S(t,17.53,20.25)
  z.root.position.set(1.16+.9*(1-arrive),0,.075+1.35*(1-arrive))
  z.root.rotation.y=-2.48+1.14*S(t,18.7,20.4)
  let tea=rise(38.3,44.8),reach=rise(49.6,52.9)
  let rest=idle(t)
  rest.neck=[.064+.13*rise(20.48,21.9)+.34*tea+.21*rise(54.3,58.6)+.068*sin(4*t)*rise(37,40)-.09*rise(65,70),-.13+.09*cos(t),-.04]
  rest.armL=[-.24-.86*tea-.96*reach,-.13,.14+.11*reach]
  z.act(t,lerpPose(walk(t,.78),rest,S(t,19.44,20.24)),t>36&&t<47?4:0)
  switch(id){
   case 'tea':shot([.48+.045*p,1.51-.18*p,.25+.29*p],[.48,.94,.235],23,.19-.17*p,.007);lens.flash=1.1*(1-S(t,14,14.5));break
   case 'visit':shot([-.34+.66*p,1.45+.29*p,3.24-.55*p],[.21-.17*p,1.24,-.01],35,.012,.001);break
   case 'survey':shot([.72-.25*p,1.43,.87+.09*p],[-.975,1.398,0],30,.03,.01,1.84-.21*p);break
   case 'collection':shot([.72+p*.83,1.13+.23*p,-1.18],[2.29,1.416,-2.42],32,.04,.007);break
   case 'world':shot([.53-.16*p,1.52,.61],[-1.04,1.51,-.02],27,-.04,.011,1.46-.13*p);break
   case 'earth':shot([-.86+.3*p,1.55,1.01],[1.01,1.45,.09],29,.015,.009,1.89-.23*p);break
   case 'water':shot([.08+.29*p,1.22+.06*p,.89-.16*p],[.5,.943,.2],23,-.077+.07*p,.014);break
   case 'joke':shot([.55+.15*p,1.32,.94],[-.96,1.422,.02],31,-.02,.01,1.63);break
   case 'request':shot([-.39,1.51,.86-.18*p],[1.09,1.436,.159],31,-.028,.008,1.46);break
   case 'three stones':shot([.44-.64*p,1.28-.14*p,.74],[.008,.951,.055],25,-.087+.14*p,.015,.81-.079*p);break
   case 'bargain':shot([.68-.27*p,1.48,.67],[-1.04,1.48,0],27,-.04,.011,1.64-.24*p);break
   case 'respect':shot([-.24+.27*p,1.585,.52-.22*p],[1.104,1.544,.102],28-.9*p,.017,.009,1.21-.32*p);break
   case 'hear':shot([-2.185+.2*p,1.67,-1.875],[-1.082,1.47,-.87],29,.015,.01,1.245-.156*p);break
   case 'radio':shot([-.38+.08*p,1.36+.12*p,-.59+.055*p],[-1.13,1.144+.035*p,-1.75],29,-.04,.01,1.4);break
   case 'return':shot([.38+.09*p,1.33+.24*p,.87-.59*p],[.493,.953,.226],25-.5*p,-.07,.013);break
  }
 }
}

export function createWorks(root){
 const r=rng(18),lab=group(root),cellar=group(root)
 const a=batch(lab),b=batch(lab,true),dim=0x223544,ash=0x566674,grey=0x8aa9b2
 hemi(root,0x82b6ce,0x3a3040,.46)
 sun(lab,0xd4f5ff,2,-1,3,-2)
 const machinist=actor(lab,0,0),man=actor(cellar,0,0)
 silhouette(man)
 a(dim,0,-.05,0,12,.1,12)
 for(let i=-4;i<=4;i++){
  a(ash,i*1.2,2,-2.38,1.18,4,.14);a(iron,i*1.2,2.85,-2.21,.17,.44,.24)
  a(iron,i*1.2,3,-1,1.16,.42,.15)
  for(let j=0;j<8;j++)a(grey,i*1.2-.5+.14*j,3,-.896,.053,.32,.09)
  a(0xe9953f,i*1.2,2.41,-2.2,1.18,.11,.12)
  b(i%3?0xb0f5ff:0x174453,i*1.2,2.86,-.66,.97,.047,.15)
  a(0x879493,0,.012,i*.65,10,.012,.014)
 }
 for(let i of [-1,1]){
  a(ash,i*3,1,.6,1.9,2.05,2)
  a(dim,i*3,1.37,1.57,1.64,.99,.16)
  for(let j=-3;j<=3;j++)b(0xf1ab4f,i*3+j*.146,1.36,1.67,.056,.29,.02)
 }
 a(dim,0,.39,-.25,2.66,.78,1.13)
 a(grey,0,.84,-.2,2.71,.17,1.14)
 for(let i=-7;i<=7;i++)a(dim,i*.161,.945,-.08,.132,.066,.91)
 a(ash,0,1.43,-.74,2.65,1.35,.14)
 a(grey,0,2.05,-.18,2.71,.28,1.27)
 a(iron,-.39,1.81,-.21,.42,.33,.52)
 a(ash,-.39,1.64,-.17,.27,.23,.29)
 a(0xf7ac52,-.39,1.49,-.17,.184,.12,.2)
 a(grey,-.39,1.388,-.17,.065,.19,.073)
 a(iron,-.39,1.042,-.17,.55,.122,.48)
 a(ash,.97,1.5,-.07,.7,1.15,.87)
 a(dim,.98,1.51,.39,.61,.74,.084)
 b(0x167994,.98,1.61,.444,.44,.39,.044)
 for(let i=0;i<7;i++)b(0x80e8ee,.85+r()*.1,1.73-i*.042,.47,.06+r()*.19,.016,.012)
 for(let i=0;i<5;i++)b(i?0xffb544:0xc54c23,.8+i*.09,1.28,.46,.057,.051,.022)
 b(0xe5ffff,-.3,1.9,.23,1.54,.058,.08)
 a.end();b.end()
 glow(lab,0x59d6ff,-.4,1.93,.32,2.6,.61,.54)
 label(lab,'M  /  03','#254056',-.84,2.05,.463,.78,.16)
 const ore=rock(lab,9,-.39,1.218,-.17,.284,true)
 const s=group(lab,-.39,1.3,-.151),embers=[]
 for(let i=0;i<84;i++){
  let o=box(s,flat(i%2?0xfff284:0xff7a27),0,0,0,.007,.008,.012+r()*.04)
  embers.push({o,v:V(r()*1.42-1.12,r()*1.29,.1+r()*.7),delay:r()})
 }
 const flare=glow(s,0xff8c21,0,0,.076,1,.8),arc=light(s,0xff7632,1,1.81,-.05,.04,.13)
 light(lab,0x71e4fe,2.13,4,.27,1.61,.612)
 const wall=batch(cellar)
 for(let j=0;j<18;j++)for(let i=-6;i<=6;i++){
  wall(r()>.7?0x404b55:0x34434a,(i+j%2*.5)*.56,j*.223,-1.42,.553,.217,.19)
 }
 for(let i of [-1,1]){
  wall(dim,i*1.6,1.6,-1.14,.137,3.2,.12)
  for(let j=0;j<5;j++)wall(ash,i*1.6,.28+j*.64,-1.14,.18,.079,.18)
 }
 wall(ash,0,2.29,-.63,3.62,.11,.12)
 wall(0x11181c,0,.01,0,6,.02,8)
 wall.end()
 box(cellar,flat(0xb4feff),-.86,2.114,-.82,1.18,.054,.094)
 glow(cellar,0x91efff,-.86,2.08,-.7,2.2,.63,.57)
 light(cellar,0x6accee,3.51,4,-.79,1.92,-.74)
 light(cellar,0x909eb6,.47,3,1.3,1.33,.58)
 const bang=light(cellar,0xff903e,0,6,-1.19,1.28,.78)
 const mist=dust(cellar,1100,83,5,2.9,2.29,0xd8e9ea,.009)
 const smoke=Array.from({length:16},()=>glow(cellar,0x9aadb9,0,0,0,.7+r(),.7+r(),0))
 return (id,t,p)=>{
  lab.visible=t<80;cellar.visible=!lab.visible
  machinist.root.position.set(.59,0,.92);machinist.root.rotation.y=-2.52
  machinist.act(t,{...idle(t),neck:[.27+.05*sin(t*4),.1,0],armR:[-.74-.83*S(t,71.8,73.2),0,-.17],armL:[-.68,0,.21]})
  let e=S(t,74.17,75.36)
  ore.rotation.y=t*4
  s.visible=t>74
  let power=e*(.7+sin(t*84)*.26)
  flare.material.opacity=power*1.67;arc.intensity=power*1.06
  for(let {o,v,delay} of embers){
   let u=(t*2+delay)%1
   o.position.copy(v).multiplyScalar(u*.76);o.position.y-=u*u*.84
   o.rotation.set(-u*2,v.x,0);o.visible=u<power*1.47
  }
  let flareTime=max(0,t-84.82),kick=t<84.82?0:Math.exp(-flareTime*13)
  man.root.position.set(.25,0,-.09);man.root.rotation.y=-1.02
  man.act(t,{...idle(t),hips:[-.014*kick,0,.02],neck:[.24-.22*S(t,80.1,83)+.32*S(t,86.2,89),.02,.03],armR:[-.34-1.17*S(t,81.4,83.65)-.17*kick+.97*S(t,85.2,87.55),.06,0]})
  mist.position.y=1.36+.1*sin(t)
  bang.intensity=kick*55
  smoke.forEach((f,j)=>{
   f.material.opacity=.135*S(t,84.81,85.04)*(1-S(t,85.7,89.6))
   f.position.set(-.64+sin(t+j)*.47,1.14+.37*cos(t*.77+j)+flareTime*.24,.5+j/36)
  })
  if(id==='workshop')shot([-2+p*1.35,1.75-.36*p,4.5-p],[0,1.24,.28],32,-.055,.003)
  if(id==='metal')shot([-.83+p*.34,1.516-.19*p,.507],[-.391,1.289,-.142],21,.16-.17*p,.009,.68)
  if(id==='cellar')shot([-.57+p*.37,1.61,.96-.17*p],[.199,1.565,-.084],28,-.055,.009,1.03-.224*p)
  if(id==='reverb')shot([-.55-p*.45,1.19,1.83+p*.63],[.07,1.44,-.1],32,.04,.012,1.68+.85*p)
  lens.flash=kick*.81
 }
}
