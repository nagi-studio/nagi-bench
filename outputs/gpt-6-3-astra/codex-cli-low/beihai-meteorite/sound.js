export const voiceCues=[
[6.2,8.7,'摄影师','前排三位老师，看我这儿。','带笑，轻快','radio'],
[9,10.8,'摄影师','三，二……','拉长，忽然截断','radio'],
[12,15,'收藏者','您一进门，我就知道是当兵的。','亲热，自得'],
[15.5,19,'章北海','您这屋里，收了多少个世界了？','环顾，微笑'],
[19.3,22.6,'收藏者','一块陨石一个世界。您挑挑？','笑呵呵'],
[23,26.8,'章北海','这么说，这杯茶，也是个世界。','温和，若有所思'],
[27.5,30.1,'章北海','这三块铁陨石，我都要了。','突然干脆'],
[30.3,33.6,'收藏者','十八万……哎，您倒是还个价呀。','犹疑变成错愕'],
[34,38.7,'章北海','就这个价吧。算是我对收礼人的尊重。','低声，重读尊重'],
[51,55.2,'黄河站','推进方案评审会结束。请各位出舱留影。','制式播报','broadcast'],
[56,60.8,'章北海','爸，您说过，人类得造出能飞到别的恒星的船。','遥远，平静','monologue'],
[62,65,'摄影师','三位老总师，往中间靠一靠。','热情指挥','radio'],
[65.4,68.4,'老总师','还记得第一张合影吗？','莞尔','radio'],
[68.8,72.5,'总师','记得。那年咱们连发射场都没有。','含笑，慢','radio'],
[73,76.7,'老总师','瞧，咱们把照相馆都搬上天了。','骄傲，轻叹','radio'],
[77.2,81.6,'章北海','他们送我们上天，却三次否决了辐射推进。','压低，后半加快','monologue'],
[82,86.8,'章北海','再沿着老路走，舰队永远也飞不出太阳系。','冷静，句尾变轻','monologue'],
[89.7,93.5,'章北海','我把三块陨石变成了子弹。','无起伏','monologue'],
[94,96.9,'摄影师','好，保持住，等白雾散了。','轻快','radio'],
[97.2,99.2,'章北海','他们都是无辜的。','低到近乎听不见','monologue'],
[99.4,101.9,'摄影师','三，二，一。','如片头，干净','radio'],
[103,104.7,'通讯员','陨石雨！','破音','radio'],
[105,108,'黄河站','全体撤回！马上撤回！','急促，重叠电流','radio'],
[109,113.4,'救援员','五个人！还有两个在后排，快来帮忙！','喘息，嘶喊','radio'],
[114.5,118,'黄河站','三位总师……都没能救回来。','疲惫，失神','radio'],
[119,123.3,'章北海','爸，我也不知道，他们会不会改航向。','停顿，坦白','monologue'],
[125,128.8,'收藏者','一块陨石，一个世界。','回忆，渐远','dialogue']
].map(([start,end,speaker,text,delivery,kind='dialogue'],i)=>({id:'V'+String(i+1).padStart(2,'0'),kind,speaker,text,delivery,start,end}))
export const soundCues=[]
function fx(t,d,f,v,type='sine',attack=.01,to=f,sustain=false){
let id='S'+soundCues.length
soundCues.push({id,kind:'sound',sound:id,start:t,end:t+d,group:'sfx',gain:1,sustain,params:[d,f,v,type,attack,to]})
}
for(let t of [0,11,19,27,34,50,61,69,77,82,90,114,120,124]){
 let base=t<11||t>=50?73.42:98
 ;[1,1.503,2.005,3,4.49].forEach((m,i)=>fx(t+i*.18,Math.min(7,132-t-i*.18),base*m,.055/(1+i*.6),'sine',1.2,base*m*.997,true))
}
for(let t of [6,51,62,65,69,73,94,99,103,105,109,114.5]){
 fx(t,.24,2800,.06,'noise');fx(t,.09,1040,.025)
}
fx(11,28,450,.035,'noise',1,280,true)
for(let t of [11,23,27.5,28,28.5,32,124]){fx(t,.45,860,.042,'triangle',.004,820);fx(t,.15,240,.13,'noise')}
fx(39,6,118,.09,'sawtooth',1,460,true)
for(let i=0;i<20;i++)fx(39+i*.29,.36,1500+i*90,.12,'noise',.05,800)
for(let t of [45,45.24,86.9,87.2]){fx(t,.18,2600,.17,'noise');fx(t,.12,420,.07,'square',.004,100)}
for(let t of [46,47.5]){
 fx(t,.48,145,.36,'triangle',.003,34)
 for(let i=0;i<10;i++)fx(t+i*.065,1.5,3900/(i+1),.6/(1+i),'noise',.002,150)
}
for(let t=50;t<90;t+=4){fx(t,1.7,620,.053,'noise',.8,940,true);fx(t+1.8,2,490,.05,'noise',.5,220,true)}
for(let t of [50,60,94,103,110,118])fx(t,3,270,.11,'noise',.3,95,true)
export const pulses=[87.7,87.91,88.12,88.62,88.83,89.04,89.54,89.75,89.96]
for(let t of pulses)fx(t,.15,80,.14,'sine',.007,35)
for(let t=92;t<102;t++)fx(t,.32,68,.11,'sine',.02,42)
fx(102.8,3,3200,.25,'noise',.08,490)
for(let t=103;t<114;t+=.85)fx(t,.47,740,.04,'triangle',.045,580)
export function register(bus){
for(const c of soundCues)bus.define(c.sound,({audioContext:a,output,offset})=>{
 const [d,f,v,type,r,to]=c.params,n=a.currentTime,end=n+Math.max(.03,d-offset),g=a.createGain()
 let s,p
 if(type==='noise'){
 s=a.createBufferSource();let b=a.createBuffer(1,a.sampleRate,a.sampleRate),x=b.getChannelData(0)
 for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1
 s.buffer=b;s.loop=true;let filter=a.createBiquadFilter();filter.type='bandpass';filter.Q.value=.8;p=filter.frequency;s.connect(filter).connect(g)
 }else{s=a.createOscillator();s.type=type;p=s.frequency;s.connect(g)}
 p.setValueAtTime(f,n);p.exponentialRampToValueAtTime(to,end)
 g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+Math.min(r,(end-n)*.6));g.gain.exponentialRampToValueAtTime(.00001,end)
 g.connect(output);s.start();s.stop(end);return{stop(){s.stop()}}
})
}
