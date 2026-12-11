const ivory='#fff0cf',gold='#f7c477',cyan='#74f4ff',ink='#061825',tau=2*Math.PI
let g
function path(pts,c,w=1){
 g.strokeStyle=c;g.lineWidth=w;g.beginPath()
 for(let [x,y] of pts)g.lineTo(x,y)
 g.stroke()
}
function circle(x,y,r,c,fill=false,w=1){
 g.beginPath();g.arc(x,y,r,0,tau)
 if(fill){g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.lineWidth=w;g.stroke()}
}
function label(s,x,y,size,color=ivory,align='left',font=0){
 g.fillStyle=color;g.textAlign=align;g.textBaseline='middle'
 g.font=(font===0?'bold ':'')+size+'px '+['"Noto Serif CJK SC","Songti SC",SimSun,serif','"Noto Sans CJK SC","Microsoft YaHei",sans-serif','Georgia,serif'][font]
 g.fillText(s,x,y)
}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function fade(x,y,X,Y,stops){
 let grad=g.createLinearGradient(x,y,X,Y);for(let [s,c] of stops)grad.addColorStop(s,c);rect(0,0,1600,900,grad)
}
export function background(c){
 g=c.getContext('2d')
 let grad=g.createRadialGradient(1070,354,50,1060,390,965)
 grad.addColorStop(0,'#306a71');grad.addColorStop(.62,'#0c303e');grad.addColorStop(1,'#041420')
 rect(0,0,1600,900,grad)
 let seed=134
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<1650;i++)circle(rand()*1600,rand()*820,rand()**5*1.86+.34,'#ffe2a371',true)
 g.save();g.translate(1087,397);g.rotate(-.32)
 for(let r of [407,424,435,542,735,753,770])circle(0,0,r,'#d2bb7c52')
 for(let j=0;j<360;j++){
 let r=j%5?747:735;path([[r,0],[753,0]],'#d2bb7c65',1.5);g.rotate(tau/360)
 }
 g.scale(1,.37);circle(0,0,1050,'#eedba244')
 g.restore()
 for(let i=0;i<4;i++){
 let pts=[]
 for(let x=-10;x<1612;x+=7){
 let y=652+i*55+43*Math.cos(x/83+i)+25*Math.sin(x/41+i)+13*Math.sin(x/17)+rand()*10
 pts.push([x,y])
 }
 path(pts,'#58818462');g.lineTo(1612,900);g.lineTo(0,900);g.fillStyle=['#15404b','#103340','#0b2734','#081d2a'][i];g.fill()
 }
 let pts=[[68,196],[107,142],[183,156],[241,128],[267,77],[334,68],[353,110],[241,128]]
 path(pts,'#f1d59b70')
 for(let [x,y] of pts){circle(x,y,3.3,gold,true);circle(x,y,7,'#fff1ad65')}
 for(let i=0;i<8400;i++)rect(rand()*1600,rand()*900,1,1,'#fff5c412')
}
const texts=[
 ['水运仪象台','北宋 · 苏颂','一股水流，怎样让木人准时敲钟？'],
 ['匀速注水','水箱的水位不变，出水就匀','轮边的水斗接水，越来越重'],
 ['水重开锁','水够重，水斗就压下秤杆','斗上的销钉从杆头滑脱'],
 ['一停一走','水斗带动水轮，倾斜倒水','配重拉回秤杆，只放行一格'],
 ['齿轮传动','水轮带着同轴的小齿轮转','小齿轮咬住大齿轮，推它反转'],
 ['拨销举槌','大齿轮上，拨销等距排列','依次拨起木人的手臂'],
 ['落槌报时','拨销滑脱，木槌靠重力落下','敲响铜钟，报出时辰'],
 ['以水计时','水流和配重不变，每格用时相同','水轮每走固定格数，木人就敲钟']
]
function diamond(x,y,s,c){g.save();g.translate(x,y);g.rotate(Math.PI/4);rect(-s/2,-s/2,s,s,c);g.restore()}
function tag(s,[x,y],dx,dy,c=gold){
 let xx=x+dx,yy=y+dy,w=s.length*25+33
 xx=Math.max(dx<0?w+26:24,Math.min(dx<0?1578:1575-w,xx));yy=Math.max(96,Math.min(760,yy))
 let X=dx<0?xx-w:xx
 g.save();g.shadowColor='#02101d';g.shadowBlur=5
 path([[x,y],[xx,yy]],c,1.9);circle(x,y,9,c,false,2);circle(x,y,3.6,c,true)
 rect(X,yy-24,w,48,'#061927ee');rect(X,yy+22,w,2,c);label(s,X+w/2,yy,24,c,'center')
 g.restore()
}
function arrow(P,x,y,z,r,start,stop){
 let a=[]
 for(let i=0;i<=40;i++){
  let f=start+(stop-start)*i/40
  a.push(P(x+r*Math.cos(f),y+r*Math.sin(f),z))
 }
 let [X,Y]=a[40],d=Math.atan2(Y-a[39][1],X-a[39][0])
 g.save();g.shadowColor=ink;g.shadowBlur=5
 path(a,cyan,4);g.translate(X,Y);g.rotate(d)
 path([[9,0],[-13,-10],[-9,0],[-13,10]],cyan);g.fillStyle=cyan;g.fill();g.restore()
}
function pad(n){return String(n).padStart(2,'0')}
export function overlay(c,t,m,run,on,P,tick,bang){
 g=c.getContext('2d');g.clearRect(0,0,1600,900)
 let k=[3.65,7.34,11.33,15.68,20.5,25.55,27.48].filter(v=>t>=v).length
 let wide=!k||k===7
 if(!wide)fade(0,0,842,0,[[0,'#041320fa'],[.37,'#041522f8'],[.65,'#061928d8'],[1,'#07192800']])
 fade(0,680,0,905,[[0,'#02111b00'],[.72,'#03121ed9'],[1,'#04111bf7']])
 let [head,line1,line2]=texts[k]
 let x=89
 if(wide){
 label('北 宋   ·   苏 颂',x+2,264,29,gold)
 path([[337,264],[565,264]],'#edc48288');diamond(565,264,8,gold)
 label(head,x-4,372,k?101:100,ivory)
 label(k?line1:line2,x,495,32,ivory)
 if(k)label(line2,x,550,32,ivory)
 else{
 rect(x,571,4,26,'#d0573c')
 label('机 构 简 化    /    加 速 演 示',x+19,583,21,gold,'left',1)
 }
 }else{
 let n=Math.min(k,5)
 rect(x,95,49,51,'#ae3720');label('一二三四五'[n-1],x+24,120,32,ivory,'center')
 label('水 运 仪 象 台',x+72,118,26,gold)
 path([[x,182],[502,182]],'#e9c78885');diamond(502,182,7,gold)
 label(head,x-3,275,76)
 label(line1,x,403,32,ivory);label(line2,x,463,32,ivory)
 let amount=m.mass[m.count%12]
 if(k<=2){
 label('斗 内 水 量',x,603,23,cyan)
 for(let i=0;i<32;i++)rect(x+i*12,642,9,24,i<amount*28.58?cyan:'#618d957d')
 }else if(k<=5){
 label('水 轮 格 数',x,609,23,gold)
 let step=(m.count+4)%6||6
 label(pad(step),x+204,601,59,tick<.36?cyan:ivory,'center',2)
 for(let i=0;i<6;i++)diamond(x+10+i*50,669,15,i<step?gold:'#618d9588')
 if(k>=4)label('示意模型每走六格，敲一次钟',x,734,23,gold,'left',1)
 }
 }
 if(k===1){
 tag('出水口',P(2.34,.82,-.53),-118,-97,cyan)
 if(!m.free)tag('水斗',P(2.39*Math.cos(m.q% (Math.PI/6)),-.06-2.39*Math.sin(m.q%(Math.PI/6)),.44),83,93)
 }
 if(k===2){
 let a=m.a
 let d=m.q%(Math.PI/6)
 if(!m.free)tag('销钉',P(2.1*Math.cos(d)-.08*Math.sin(d),-2.1*Math.sin(d)-.08*Math.cos(d),.76),-107,137,cyan)
 tag('配重',P(3.08+.86*Math.cos(a),-.22+.86*Math.sin(a),.87),-45,-202)
 tag('秤杆',P(3.08-.48*Math.cos(a),-.22-.48*Math.sin(a),.8),87,143)
 }
 if(k===3){
 tag('水轮',P(-1.54,.08,.33),102,-124)
 arrow(P,0,0,1.55,1.19,-.47,-1.26)
 }
 if(k===4){
 tag('小齿轮',P(0,0,1.5),-97,-154)
 tag('大齿轮',P(-2.82,0,1.5),104,173)
 arrow(P,-2.82,0,1.54,1.19,.47,1.77)
 arrow(P,0,0,1.54,.79,-.4,-1.99)
 }
 if(k===5&&m.count>=12){
 let f=m.q/2-.19-Math.PI*.5
 tag('拨销',P(-2.82+1.65*Math.cos(f),1.65*Math.sin(f),1.65),-118,143,cyan)
 }
 if(k===5&&m.count<12)tag('木槌',P(-2.75,1.55,2.08),-106,141,cyan)
 if(k===6&&bang>=0&&bang<1.25){
 let [x,y]=P(-1.96,1.8,2)
 g.globalAlpha=1-bang/1.25
 for(let i=0;i<3;i++){g.beginPath();g.arc(x,y,162+i*34+bang*120,-.67,.67);g.strokeStyle=gold;g.lineWidth=4;g.stroke()}
 g.globalAlpha=1
 }
 // playback
 let y=850
 if(t>=31.5){g.beginPath();g.arc(86,y,14,-1,4);g.lineWidth=3;g.strokeStyle=ivory;g.stroke();path([[73,y-18],[74,y-7],[86,y-10]],ivory,3)}
 else if(run){rect(77,y-11,6,22,ivory);rect(90,y-11,6,22,ivory)}
 else{path([[78,y-13],[99,y],[78,y+13]],ivory);g.fillStyle=ivory;g.fill()}
 rect(174,y-1,1192,2,'#aec2bc59');rect(174,y-1,t/31.5*1192,2,gold)
 for(let v of [3.65,7.34,11.33,15.68,20.5,27.48])diamond(174+v/31.5*1192,y,7,v<t?gold:'#75979c')
 circle(174+t/31.5*1192,y,6,gold,true)
 label('0:'+pad(Math.floor(t)),1424,y,23,ivory,'center',2)
 path([[1491,y-5],[1499,y-5],[1508,y-13],[1508,y+13],[1499,y+5],[1491,y+5]],ivory);g.fillStyle=ivory;g.fill()
 if(on)for(let r of [10,17]){g.beginPath();g.arc(1510,y,r,-.88,.88);g.strokeStyle=ivory;g.lineWidth=2;g.stroke()}
 else{path([[1516,y-6],[1528,y+6]],ivory,2);path([[1516,y+6],[1528,y-6]],ivory,2)}
}
