import {T,PI,sin,cos,mix,phase,S,bell,abs,min,max,rng,pos,mesh,vec,group,block,batch,plane,label,mat,unlit,hemi,point,sun,glow,dust,shadow,rock,chunks,texture,dolly,camera,voxelModel,voxelMaterial,voxelTerrain} from './lib'
import {actor,prop,walk,idle,lerpPose} from './cast'
const wood=0x512e24,ink=0x201c21,red=0x702e1d,oak=0x9f5840,brass=0xd9a349
export function alley(p){
 const r=rng(41),a=actor(p),b=batch(p),l=batch(p,false)
 const ground=mesh(p,voxelTerrain(44,98,()=>1,()=>r()>.5?0x293d4b:0x25303b,{voxel:.2}),voxelMaterial({metalness:.53,roughness:.35}),0,-.12,0)
 ground.receiveShadow=true
 for(let i=0;i<50;i++)for(let j=-4;j<=4;j++){
 let x=j*.62+i%2*.315,z=7-i*.317
 b(x,-.023,z,.613,.044,.31,[0x364957,0x475865,0x273949,0x3b4d59][Math.floor(r()*4)])
 }
 for(let k of [-1,1]){
 let x=k*2.64
 b(x,1,0,.67,2.2,19,0x506172)
 for(let i=0;i<52;i++)for(let j=0;j<13;j++)b(x-k*.33,.08+j*.162,7.3-i*.32+j%2*.16,.035,.152,.313,[0x49505a,0x5e636a,0x3d4752,0x59616c][Math.floor(r()*4)])
 for(let j=0;j<6;j++){
 b(x-1*k*j*.067,2.12+j*.12,0,.96-j*.07,.125,19,j%2?0x212837:0x3b4248)
 for(let i=0;i<84;i++)b(x-k*(.51+j*.035),2.18+j*.114,7-i*.194,.245,.12,.109,0x2d3843)
 }
 for(let i=0;i<5;i++){
 let z=6-i*3.7+(k>0?1:0)
 b(k*2.22,2.2,z,.16,4.6,.165,0x301b14)
 b(k*2.9,3.4,z,.65,1.4,3.6,0x3e3d3c)
 for(let j=0;j<11;j++)b(k*2.3,3.09,z-1.45+j*.29,.48,.62,.17,0x5f3426)
 l(k*2.49,3.2,z,.076,.68,3,r()>.6?0xff9853:0x325576)
 }
 }
 function lantern(x,z,y){
 b(x,y+.54,z,.033,.8,.033,ink)
 for(let j=-2;j<=2;j++){
 let w=.4-abs(j)*.061
 l(x,y+j*.104,z,w,.1,w,j===0?0xff7431:0xe73615)
 }
 for(let j of [-1,1])b(x,y+j*.275,z,.214,.07,.208,brass)
 b(x,y-.38,z,.055,.35,.06,0xea3914)
 glow(p,x,y,z+.23,1.7,1.65,0xff4918,.56)
 for(let i=0;i<34;i++)l(x*.86+.45*(r()-.5),.004,z+.12*i,r()*.16,.004,.016+r()*.045,[0xf46028,0xd74e1e,0x843216,0xb76e43][Math.floor(r()*4)])
 }
 for(let [x,z] of [[-1.9,-1.2],[1.9,2.35],[-1.9,4.45],[1.85,-3.9]])lantern(x,z,1.89)
 b(0,2,-7.6,8,4,.6,ink)
 b(0,1.34,-6.89,3.12,2.82,.5,red)
 for(let i=-5;i<=5;i++){
 b(i*.27,1.31,-6.61,.26,2.59,.09,i%2?0x883329:0x7a2718)
 for(let j=0;j<4;j++)b(i*.27,1.8-.33*j,-6.55,.045,.045,.04,brass)
 }
 for(let i of [-1,1]){
 b(i*1.71,1.46,-6.58,.36,2.88,.43,red)
 lantern(i*1.43,-5.82,2.03)
 for(let j=0;j<4;j++)b(i*1.68,2.75+j*.116,-6.35,.41+j*.21,.115,.9,oak)
 }
 for(let j=0;j<6;j++){
 b(0,3.17+j*.117,-6.41-j*.1,5.8-j*.13,.15,1.65,0x28303b)
 for(let i=-12;i<=12;i++)b(i*.23,3.2+j*.116+.33*(i/12)**6,-5.54-j*.14,.114,.146,.39,0x465162)
 }
 for(let j=0;j<3;j++)b(0,j*.063,-6-j*.15,3.55,.112,1.01,0x665957)
 b(0,2.73,-6.01,1.68,.54,.1,brass);b(0,2.73,-5.94,1.63,.49,.055,ink)
 label(p,0,2.747,-5.9,1.24,.36,'藏 星 斋','#fed78a',null,'serif')
 for(let j=0;j<13;j++){
 let x=r()*12-6,h=3+r()*7
 b(x,h/2,-10-j,.9+r(),h,2,0x283a51)
 for(let i=0;i<20;i++)l(x+(r()-.5),h*r(),-8.98-j,.1,.11,.04,r()>.85?0xeeba73:0x719cb8)
 }
 for(let j=0;j<3;j++)for(let i=-16;i<=16;i++)b(i*.154,3.75+.43*(i/16)**2+j*.22,-1-j*2+.06*i,.189,.017,.023,ink,0,-.34,i*.02)
 for(let i=0;i<130;i++){
 let v=r()*PI,h=r()
 b(-2.24+1.6*sin(v)*h,3.69+1.1*h*cos(v),-4.76+r(),.36,.33,.44,r()>.7?0x715121:0x223732)
 }
 b.done();l.done()
 let rain=chunks(p,920,0xa1cee8,false,.33),drops=Array.from({length:920},()=>[r()*5-2.5,r()*6,r()*13-6,r()])
 point(p,0,2.26,-5.31,0xff7a32,8,6);point(p,1.5,1.56,2.21,0xff591b,3,4)
 hemi(p,0x99c8ee,0x49333f,1.3);sun(p,-2,6,-4,0xffdd9d,1.82)
 let s=shadow(p,0,.003,0,1,1.6)
 return(ctx,id,t,u)=>{
 ctx.scene.fog=new T.FogExp2(0x547d93,.092);ctx.scene.background=new T.Color(0x94bcd6)
 let z=1.81-6.83*u,d=S(u,.89,1)
 a.root.position.set(-.21+.33*u,0,z);s.position.z=z
 a.root.rotation.y=PI-.04
 a.act(t,lerpPose({...walk(t,.92),neck:[.12,-.095,0]},idle(t),d))
 drops.forEach(([x,y,z,h],i)=>rain.put(i,x+.18*sin(y+t*3),6-(y+t*(6+3*h))%6,z,.006,.062+.128*h,.006,0,0,.16))
 rain.send()
 dolly(ctx,u,[.99,.59,5.7],[-.47,1.3,-1.08],[0,1.23,-1.17],[.04,1.38,-5.78],[38,37],[.024,0],.1)
 }
}
function museum(p){
 const b=batch(p,true,true),l=batch(p,false),r=rng(617)
 b(0,1.7,-2.99,8.5,3.5,.15,0x395956);b(0,3.42,0,8.6,.25,7.8,ink)
 for(let j=0;j<29;j++)b(-4.08+j*.294,-.052,0,.286,.1,7,[0x614335,0x594439,0x5e4b3b][j%3])
 for(let k of [-1,1]){
 b(k*4.19,1.75,0,.18,3.5,8,0x254346)
 for(let z=-2.7;z<3;z+=1.23)b(k*2.08,3.2,z,4.3,.24,.19,wood)
 for(let x of [1.21,3.8])b(k*x,1.62,-2.39,.22,3.3,.22,wood)
 }
 // Double lattice, built from individual mullions. The lit paper is non-casting.
 l(0,1.98,-2.84,2.57,2.17,.06,0xffc982)
 for(let i=-6;i<=6;i++){
 let x=i*.19
 b(x,1.91,-2.671,i%3?.033:.065,2.25,.12,wood)
 if(i<6)for(let j=0;j<2;j++)b(x+.095,1.23+1.37*j,-2.639,.13,.105,.05,red,0,0,PI*.25)
 }
 for(let j=0;j<9;j++)b(0,.935+j*.273,-2.59,2.36,j%3?.032:.072,.074,wood)
 b(0,.65,-2.56,2.58,.45,.39,wood)
 for(let i=-4;i<=4;i++)b(i*.25,.6,-2.31,.232,.38,.13,red)
 function cabinet(x,z,angle){
 let g=group(p,x,0,z),d=batch(g),f=batch(g,false)
 g.rotation.y=angle
 d(0,1.44,-.34,2.36,2.82,.09,0x152c31)
 for(let k of [-1,1]){d(k*1.16,1.44,0,.13,2.88,.7,wood);d(k*.98,1.37,.304,.038,2.62,.04,brass)}
 d(0,.29,0,2.28,.57,.68,wood)
 for(let i=-1;i<=1;i++){
 d(i*.738,.33,.35,.707,.41,.063,red);d(i*.738,.38,.39,.11,.05,.065,brass)
 }
 for(let j=0;j<4;j++){
 let y=.65+j*.729
 d(0,y-.061,0,2.36,.117,.74,wood)
 d(0,y-.038,.372,2.35,.017,.016,oak)
 f(0,y-.133,.154,2.14,.022,.115,0xffce88)
 if(j===3)break
 for(let i=-1;i<=1;i++){
 let s=.22+r()*.25
 d(i*.705,y+.021,.015,.518,.046,.376,0x362525)
 d(i*.705,y+.086,.236,.209,.09,.02,0xf8d59d)
 for(let k=-1;k<=1;k++)d(i*.705+.041*k,y+.086,.248,.02,.038,.005,0x4b2d19)
 let m=rock(g,i*.705,y+.044+s*.412,.006,s,j*14+i+floorRand(),i===-1&&j===1?[0x785127,0x6c3328,0xac5933,0xc09873,0xf9ba76]:undefined)
 m.rotation.y=r()*5
 }
 glow(g,0,y+.587,.399,2.3,.42,0xfda450,.204)
 }
 function floorRand(){return Math.floor(r()*50)}
 d.done();f.done()
 const glass=plane(g,0,1.73,.324,2.26,2.17,new T.MeshBasicMaterial({color:0x7fc6dc,opacity:.042,transparent:true,depthWrite:false}))
 glass.renderOrder=3
 for(let i=0;i<2;i++)plane(g,.53+.094*i,1.72,.33,i?.037:.114,1.94,new T.MeshBasicMaterial({color:0xd3f2f2,opacity:.045,transparent:true,depthWrite:false})).rotation.z=-.28
 }
 for(let k of [-1,1]){
 cabinet(k*2.52,-2.35,0)
 cabinet(k*3.72,-.41,-k*PI/2)
 cabinet(k*3.72,2.11,-k*PI/2)
 }
 // Table, inlaid lip, feet and writing mat.
 b(0,.813,0,1.955,.11,1.71,wood)
 for(let j=0;j<11;j++)b(0,.874,-.77+j*.154,1.99,.014,.152,j%2?0x975439:0x8c5033)
 b(0,.753,0,1.933,.024,1.679,brass)
 b(0,.887,.154,1.47,.018,1.04,0x735237);b(0,.897,.156,1.42,.006,.987,0x273e3c)
 for(let k of [-1,1]){
 b(0,.702,k*.74,1.79,.147,.074,red)
 for(let x of [-.8,.8]){b(x,.397,k*.683,.115,.77,.112,wood);b(x,.096,k*.683,.133,.128,.13,brass)}
 }
 // Little shortwave receiver and books.
 for(let j=0;j<4;j++)b(.48, .915+j*.049,-.586,.5,.045,.334,j%2?0x284047:0x8b5742)
 b(.499,1.254,-.582,.431,.301,.193,wood)
 b(.499,1.254,-.48,.4,.255,.022,0xc2884e)
 for(let j=0;j<8;j++)b(.329+j*.028,1.258,-.462,.017,.216,.013,ink)
 l(.605,1.303,-.465,.132,.053,.017,0xff9c33)
 b(.61,1.192,-.45,.062,.063,.053,ink)
 b(.708,1.563,-.59,.009,.589,.01,0xd1b083,0,0,-.25)
 b.done();l.done()
 for(let z of [-1,1]){
 let g=group(p,z*1.45,0,-1.57),pot=batch(g)
 pot(0,.29,0,.425,.56,.42,0x276662);pot(0,.558,0,.55,.105,.55,brass)
 for(let j=0;j<25;j++){
 let x=r()-.5,h=.34+r()*.58
 for(let k=0;k<6;k++)pot(x*.92*k/6,.64+h*k/6,.22*cos(j)*k/6,.105,.192,.112,j%2?0x55753e:0x37522b,0,j,-x*.84)
 }
 pot.done()
 }
 const lamp=group(p,-.63,0,-.555)
 block(lamp,0,.912,0,.309,.056,.285,0x184340)
 block(lamp,0,1.179,0,.033,.54,.033,brass)
 for(let i=0;i<3;i++)block(lamp,0,1.39+i*.053,0,.48-i*.068,.061,.317-i*.048,0x186557)
 block(lamp,0,1.348,0,.481,.028,.32,unlit(0xffe8ac),false)
 glow(lamp,0,1.311,.14,1.42,.68,0xffad45,.64)
 point(lamp,.012,1.262,.07,0xffbd6b,.85,2.3)
 glow(p,0,2.18,-2.15,5.4,4,0xffb95b,.27)
}

export function home(p){
 museum(p)
 let motes=dust(p,0,1.55,-.33,4.25,2.41,3.94,286)
 let host=actor(p,1,'home',1.73),guest=actor(p,0)
 host.root.position.set(-1.282,0,-.036);guest.root.position.set(1.258,0,.069)
 host.root.rotation.y=1.39;guest.root.rotation.y=-1.43
 const lens=prop(host,'handR',['.gggg.','gg..gg','g....g','g....g','gg..gg','.gggg.','..gg..','..gg..','..gg..','..gg..'],1,.61,[0,3.1,.55],'z')
 let cup=group(guest.anchors.handL);cup.position.set(0,0,0)
 const saucer=mesh(cup,voxelModel({axis:'y',voxel:.55,palette:{w:0xe6e1bf,b:0x2a6679,t:0xa95d21},layers:[
 ['...','.w.','...'],['www','www','www'],['bbb','bbb','bbb'],['www','wtw','www'],['www','w.w','www']
 ]}),voxelMaterial(),0,2.31,0)
 saucer.scale.x=saucer.scale.z=1.36
 let steam=chunks(cup,30,0xffe7c2,false,.18)
 const tray=group(p,0,.902,.191)
 block(tray,0,.031,0,1.041,.06,.412,0x572c22)
 block(tray,0,.066,0,1.023,.013,.395,0x7f2016)
 for(let i of [-1,1]){
 block(tray,i*.525,.049,0,.026,.093,.445,brass);block(tray,0,.048,i*.216,1.076,.09,.02,0x56251c)
 }
 for(let i=0;i<3;i++){
 let m=rock(tray,(i-1)*.319,.173,0,.245,43+i*2)
 m.rotation.y=i*1.75;shadow(tray,(i-1)*.319,.074,0,.49,.45,1)
 }
 const sunlight=sun(p,.91,3.01,-2.78,0xffc377,3.77,3.5,[0,.92,.44])
 sunlight.name='window'
 let room=hemi(p,0xffddb6,0x968db3,.91)
 sun(p,3.4,5.1,3.74,0x8ac5ee,.69)
 point(p,.178,1.97,1.1,0xffbd78,1.86,4)
 for(let i of [-1,1])point(p,i*2.68,2.204,-1.478,0xffb874,2.96,3.71)
 let beam=texture(128,512,(g,w,h)=>{
 let s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#ffcf80');s.addColorStop(1,'#ffcf8000');g.fillStyle=s;g.fillRect(0,0,w,h)
 })
 for(let i=-2;i<=2;i++){
 let shaft=plane(p,-.31+i*.49,1.64,-.845,i%2?.38:.13,4.17,new T.MeshBasicMaterial({map:beam,transparent:true,depthWrite:false,opacity:.057,side:T.DoubleSide,blending:T.AdditiveBlending}))
 shaft.rotation.order='YXZ';shaft.rotation.set(-.922,-.33,0)
 }
 return (ctx,id,t,u)=>{
 let morning=t>=201
 ctx.scene.fog=new T.FogExp2(morning?0x172e39:0x462722,.082)
 sunlight.color.setHex(morning?0x8db0cc:0xffbb68);room.intensity=morning?.58:1.0
 motes(t)
 let up=1-S(t,16.22,18.11),look=S(t,15.9,17.4),laugh=bell(t,44.5,45.18,47.71,49),motion=bell(t,27,29,34,37),ask=bell(t,55.73,56.68,58.58,59.8)
 let offer=bell(t,48.1,49.64,52,54.3),down=bell(t,48.4,49.62,52.53,54.32)
 if(morning)host.root.rotation.y=.86+.49*S(t,202,205)
 else host.root.rotation.y=1.39
 let hpose={...idle(t),hips:[.045+up*.17+offer*.095,0,.012*sin(t*1.4)],neck:[.14+.18*(1-look)-.19*look+.27*down+.096*up+.14*ask-.18*laugh+.13*laugh*sin(11*t)+.05*cos(3*t),.08-.25*up-.38*motion-.23*ask,-.08*ask+.03*sin(t)],armR:[-.51-1.17*up-.43*offer,-.12,.08],armL:[-.36-1.25*motion-.64*offer-1.12*ask-.82*laugh+.06*sin(4*t),0,-.17-.21*laugh]}
 if(morning)hpose={...idle(t),neck:[.048+.48*S(t,203.74,206.3),.51-.12*u,-.04],armL:[-.91+.72*S(t,203.9,206),0,-.12],armR:[-.4,0,.18]}
 host.act(t,hpose,0,!morning&&(laugh>.12||t>17&&t<37||t>57&&t<59))
 lens.visible=t<18.32
 let sip=bell(t,40.7,43.17,44.32,47.32),angle=-1.245-sip*.424+.036*cos(2*t)
 guest.root.visible=!morning
 guest.act(t,{...idle(t),armL:[angle,.32*sip,-.09],armR:[-.15,0,.115],neck:[.012*sin(t*4)+.3*sip+.42*bell(t,49.2,50.4,61.1,63.77)+.15*bell(t,54.5,54.9,55,55.64),-.04+.27*sip+.42*motion,.03*cos(t*1.89)]},0,t>39&&t<47)
 cup.rotation.x=-angle-PI/2
 for(let i=0;i<30;i++){
 let k=(i/30+t*.57)%1
 steam.put(i,sin(5*k+t*3+i*.05)*.46,3.78+k*5,sin(i*32)*.34,.17+k*.14,.31,.21)
 }
 steam.send()
 tray.position.x=-.28+.35*S(t,48.5,50.79)
 tray.visible=t>48&&!morning
 switch(id){
 case 'loupe':
 dolly(ctx,u,[.24,1.44,.52],[.51,1.52,.74],[-1.05,1.417,.014],[-1.188,1.434,.082],[34,29],[.044,0],.53);break
 case 'guest':
 dolly(ctx,u,[.62,1.42,3.36],[-.54,1.48,3.22],[.12,1.15,0],[-.065,1.143,0],35,[.016,-.012],.24);break
 case 'collection':
 dolly(ctx,u,[-1.82,1.42,-1.225],[-2.91,1.79,-1.16],[-2.95,1.56,-2.275],[-2.176,1.603,-2.347],32,[-.055,.016],.61);break
 case 'south':
 dolly(ctx,u,[.76,1.41,.836],[.63,1.69,.342],[-1.134,1.392,.22],[-1.106,1.418,.14],[35,29],[-.03,0],.42);break
 case 'earth':
 dolly(ctx,u,[-.68,1.411,1.121],[-.33,1.55,.773],[1.061,1.356,.102],[1.043,1.464,.206],[34,32],[.022,0],.51);break
 case 'wit':
 dolly(ctx,u,[.21,1.6,.69],[.31,1.42,.61],[-1.181,1.416,.119],[-1.153,1.392,.12],32,[0,.035],.57);break
 case 'three':
 dolly(ctx,u,[.62,1.5,1.043],[.031,1.303,1.19],[-.145,1.047,.183],[.07,1.032,.18],35,[-.075,.02],.72);break
 case 'sold':
 dolly(ctx,u,[-1.12,1.49,.55],[-1.062,1.525,.56],[1.17,1.362,.018],[1.182,1.36,.035],27,0,.4);break
 case 'surprise':
 dolly(ctx,u,[.418,1.48,.52],[.15,1.53,.48],[-1.16,1.428,.111],[-1.18,1.465,.111],28,0,.55);break
 case 'respect':
 dolly(ctx,u,[-.323,1.307,.82],[.066,1.514,.363],[1.119,1.48,.142],[1.197,1.55,.14],[29,27],[.028,0],.71);break
 case 'morning':
 dolly(ctx,u,[.911,1.46,.645],[.607,1.6,1.79],[.39,1.254,-.521],[-.685,1.216,-.223],[29,33],[-.07,.01],.7);break
 case 'vacancy':
 case 'end':
 dolly(ctx,u,[.06,1.526,1.266],[.83,1.86,2.499],[0,.966,.18],[-.27,1.071,.168],[32,36],[.015,0],.48);break
 }
 }
}
