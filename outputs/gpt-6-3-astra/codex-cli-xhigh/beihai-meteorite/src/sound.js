import {voiceCues} from './voices'
import {reports} from './work'
import {strikes} from './photo'
import {sparks} from './orbit'
import {rng} from './lib'

export const soundCues=[]
function add(name,start,end,gain=1,sustain=false,params={},group='fx'){
 soundCues.push({id:'s-'+name+'-'+String(soundCues.length).padStart(3,'0'),kind:'sound',sound:name,start,end,gain,sustain,params,group})
}
const hit=(name,t,length,gain=1,params={})=>add(name,t,t+length,gain,false,params)
const field=(name,s,e,g=1,params={})=>add(name,s,e,g,true,params,'atmosphere')
const notes=(s,e,f,level=.6)=>add('chord',s,e,level,true,{f},'music')
const bell=(s,f,g=.64,d=5)=>add('chime',s,s+d,g,false,{f},'music')
notes(0,8.34,[55,82.41,110,164.81,220.5],.86)
bell(.41,329.63,.64,6);bell(2.48,440,.48,5.1);bell(4.28,277.18,.39,4.1)
field('mask',.04,8.33,.64)
field('rain',7.99,14.93);field('rain',14.32,65.57,.275)
field('room',14.35,65.45)
for(let t=8.61;t<14.04;t+=.543)hit('step',t,.47,.87)
hit('knock',13.78,.67);hit('knock',14.05,.56,.76)
hit('clink',17.94,1.28,.64)
for(let i=0;i<48;i++)hit('tick',16+.998*i,.25,i%2?.22:.128)
bell(26.8,440,.36,6);bell(29.6,659.25,.28,5);bell(33.2,493.88,.26,5.76)
notes(27.41,44.76,[146.83,220,293.66],.36)
hit('clink',40.95,1.63,.62);hit('clink',46.88,1.58,.74)
hit('drag',48.74,2.13,.88)
for(let t of [49.91,50.17,50.59])hit('knock',t,.67,.6)
notes(54.53,65.66,[65.4,97.99,138.6,196.61],.74)
bell(59.79,277.18,.4,5.6)
field('motor',65.34,79.1,.77)
field('machine',67.39,75.635,.92)
hit('steel',68.46,.51);hit('steel',75.11,.39);hit('steel',78.48,.7,1.1)
field('cell',78.68,90,.78)
hit('steel',79.92,.62,.77)
reports.forEach(t=>hit('report',t,2.26))
field('ring',83.89,90,.79)
notes(88.76,107.1,[46.25,69.296,92.498,138.59,185,277.18],1)
bell(90.43,329.63,.83,7.73);bell(93.36,440,.63,7.7);bell(98.87,277.18,.48,6.6)
field('mask',98.64,111.37,.93)
field('lock',111,117.98,.73)
hit('tone',114.11,.63);hit('steel',116.85,.63,.52)
field('jets',118.18,124.05,.5)
notes(114,133.2,[61.74,92.5,138.6,185.0,220.26],.68)
bell(119.22,493.88,.43,6.8);bell(122.59,554.36,.31,5.1)
field('mask',125.07,141.45,.46)
notes(132.15,143.44,[82.41,123.47,164.81,246.94],.46)
field('mask',141.52,158.65,1.06)
notes(141.5,157.43,[41.2,65.41,82.47,130.81,138.59],.92)
field('tension',148.03,158.55)
hit('strap',154.98,.64);hit('steel',157.46,.46,.43)
for(let t=146.3;t<158.28;t+=1.19-(t-146.3)*.038)hit('pulse',t,.51,.72)
for(let t of sparks.slice(0,3))hit('contact',t,.37,.99)
// No sound crosses the cut to the exterior at 161.7 s.
field('mask',167.03,170.52,.48)
hit('pulse',167.32,.64,.89);hit('pulse',168.96,.5,.76)
hit('tone',171.52,.34,.35);hit('tone',172.57,.34,.41);hit('tone',173.47,.29,.53)
for(const [i,t] of strikes.entries()){
 hit('impact',t,.83,i===0?.98:.59);hit('air',t+.05,2.35,i===0?.97:.55)
}
field('alarm',177.43,187.87,.74)
field('jets',179.01,183.62,.76)
field('mask',183.54,188.5,1.17,{hurry:true})
field('mask',188.5,201.04,.865)
notes(188.8,204.31,[55,82.41,110.4,138.59,164.9],.75)
field('jets',195.25,200.55,.84)
bell(194.11,329.63,.41,7.1);bell(198.18,440,.31,6.6)
field('room',201.05,211.47);field('rain',201,211.25,.26)
for(let t=201.1;t<211;t++)hit('tick',t,.24,.44)
bell(206.44,277.18,.31,7.54)
hit('clink',210.24,2.26,.36)
for(let c of voiceCues){
 if(c.kind==='radio'||c.kind==='broadcast'){
 const isRadio=c.kind==='radio'
 field('carrier',c.start-.155,c.end+.098,isRadio?.7:.37)
 if(isRadio)hit('squelch',c.start-.124,.276,c.start>172?.8:.39)
 }
}
soundCues.sort((a,b)=>a.start-b.start)

// One deterministic noise table for excitation. All signals start and stop with their cue.
const buffers=new WeakMap()
function noiseFor(ac){
 if(!buffers.has(ac)){
 let b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),a=b.getChannelData(0),r=rng(667)
 for(let i=0;i<a.length;i++)a[i]=r()*2-1
 buffers.set(ac,b)
 }
 return buffers.get(ac)
}
function instrument({audioContext:ac,output,cue,offset}){
 const now=ac.currentTime,span=cue.end-cue.start,params=cue.params,rand=rng(Math.round(cue.start*100)+1),sources=[]
 // Piecewise automation measured in cue time. Restore the current value on mid-cue entry.
 function automate(param,points){
 let value=points[0][1]
 for(let k=1;k<points.length;k++){
 let [b,v]=points[k],[a,u]=points[k-1]
 if(offset>=b)value=v
 else if(offset>a)value=u+(v-u)*(offset-a)/(b-a)
 }
 param.setValueAtTime(value,now)
 for(let [t,v] of points)if(t>offset)param.linearRampToValueAtTime(v,now+t-offset)
 }
 function emit(type,frequency,level,start,duration,attack,pan=0,Q=.85,tail=true){
 let end=Math.min(start+duration,span)
 if(offset>=end||end<=start)return
 let src,head
 if(['bandpass','highpass','lowpass'].includes(type)){
 src=ac.createBufferSource();src.buffer=noiseFor(ac);src.loop=true
 head=ac.createBiquadFilter();head.type=type;head.Q.value=Q;src.connect(head)
 }else{
 src=ac.createOscillator();src.type=type;head=src
 }
 let freq=Array.isArray(frequency)?frequency:[frequency,frequency]
 automate(head.frequency,[[start,freq[0]],[end,freq[1]]])
 const env=ac.createGain(),wide=ac.createStereoPanner()
 wide.pan.value=pan
 const stop=end-start,peak=start+Math.min(attack,stop*.43),release=end-peak
 let curve=tail?[[start,0],[peak,level],[peak+.16*release,level*.48],[peak+.43*release,level*.164],[end,0]]:
 [[start,0],[peak,level],[end-Math.min(stop*.38,attack*1.62+.029),level*.89],[end,0]]
 automate(env.gain,curve)
 head.connect(env);env.connect(wide);wide.connect(output)
 let at=now+Math.max(0,start-offset)
 if(src.buffer)src.start(at,(rand()*2.99+Math.max(0,offset-start))%3)
 else src.start(at)
 src.stop(now+end-offset+.005);sources.push(src)
 }
 function tone(f,v,t=0,d=span,a=.004,p=0,w='sine',sustain=false){emit(w,f,v,t,d,a,p,0,!sustain)}
 function noise(f,v,t=0,d=span,a=.006,p=0,q=.7,type='bandpass',sustain=false){emit(type,f,v,t,d,a,p,q,!sustain)}
 function wind(f,v,q=.56){noise(f,v,0,span,.22,-.4,q,'bandpass',true);noise(f,v*.76,0,span,.18,.46,q,'bandpass',true)}
 function snap(t=0,k=1){
 noise(3200,.21*k,t,.044,.001,0,1.3)
 tone([1450,780],.072*k,t,.063,.001,.11,'triangle')
 noise([1750,640],.12*k,t+.017,.081,.001,.18,1.94)
 }
 switch(cue.sound){
 case 'chord':
 params.f.forEach((f,i)=>{
 let pan=Math.sin(i*21)*.51,k=.055/(1+i*.42)
 tone([f*.996,f],k,0,span,Math.min(2.65,span*.32),pan,'sine',true)
 tone([f*1.005,f*1.007],k*.47,.14,span,2.2,-pan,'sine',true)
 tone(2*f,k*.136,.61,span,2.9,-pan,'triangle',true)
 })
 break
 case 'chime':
 for(let [k,v,d] of [[1,1,1],[2.006,.23,.816],[3.02,.17,.425],[4.122,.05,.31],[.5,.45,.85]])tone(k*params.f,.086*v,0,span*d,.016,rand()-.5)
 tone(params.f*1.003,.045,.146,span-.15,.22,.48)
 break
 case 'rain':
 wind(3400,.051,.68);wind(631,.051,.47)
 for(let i=0;i<span*2.5;i++){
 let t=i*.4+rand()*.36
 noise(2400+rand()*3555,.059,t,.055,.002,rand()*2-1,1.82)
 tone([654+rand()*240,221],.009,t,.078,.002,rand()-.5)
 }
 break
 case 'room':wind(214,.014);tone(100,.005,0,span,.45,0,'sine',true);break
 case 'step':
 noise([446,168],.21,0,.276,.008,-.17,.6,'lowpass')
 tone([114,52],.12,0,.144,.01);noise(3102,.064,.052,.27,.022,.19);break
 case 'knock':tone([210,142],.17,0,.23);tone(377,.089,0,.23,.003,.17);noise(670,.24,0,.175);break
 case 'clink':
 for(let j of [0,.064]){
 tone(1320,.041,j,.7,.002,.22);tone(2206,.037,j,.91,.002,-.06);tone(3546,.022,j,.32)
 noise(1872,.08,j,.056)
 }
 break
 case 'tick':noise(2035,.107,0,.041,.001,-.41,3.5);tone(788,.046,0,.048,.001,-.41);break
 case 'drag':noise([230,590],.115,0,1.81,.47,-.17);noise(1048,.041,.17,1.34,.32);break
 case 'motor':wind(360,.059);tone(98,.053,0,span,.18,0,'triangle',true);tone(50,.045,0,span,.26,0,'sine',true);break
 case 'machine':
 for(let [f,w] of [[162,.071],[324,.041],[810,.019],[1913,.02]]){
 tone([.28*f,f],w,0,1.68,.41,-.19,'triangle',true)
 tone([f,f*.96],w,1.45,5.42,.21,-.26,'triangle',true)
 tone([f*.94,f*.31],w,6.65,1.42,.074,-.18,'triangle')
 }
 noise([1248,3493],.16,1.66,5.64,.39,.13,.88,'bandpass',true)
 for(let t=1.79;t<7.25;t+=.122)noise(3141+rand()*2761,.07+rand()*.056,t,.119,.006,-.18,2)
 break
 case 'steel':snap(0,1.22);snap(.103,.91);tone([278,140],.102,.1,.21);tone(1543,.044,.002,.43);break
 case 'cell':wind(277,.055,.86);tone(51,.048,0,span,.24,0,'sine',true);break
 case 'report':
 // Direct impulse, asymmetric hard-wall reflections, then a long diffuse low tail.
 tone([131,33],.37,0,.34,.001,-.11)
 noise(3100,.57,0,.1,.001,-.16,.56,'lowpass')
 noise(691,.46,0,.201,.002,-.22,.48)
 for(let [t,w,p] of [[.019,.38,.76],[.034,.29,-.95],[.056,.236,.53],[.083,.218,-.68],[.122,.191,.83],[.176,.14,-.49],[.257,.113,.58],[.337,.09,-.84]]){
 noise([2950,630],w,t,.28,.001,p,.59,'lowpass')
 tone([211,87],w*.31,t,.158,.002,p)
 }
 for(let pan of [-.71,.71]){
 noise([811,122],.26,.046,2.14,.092,pan,.71,'lowpass')
 noise([2121,535],.12,.07,1.46,.037,pan)
 }
 tone(93,.068,.139,1.22,.031)
 break
 case 'ring':tone([2980,2890],.024,0,span,.35);tone(1524,.011,0,span,.6);break
 case 'mask':{
 wind(287,.023,.97)
 let step=params.hurry?2.03:4.59
 for(let t=0;t<span;t+=step){
 noise([544,1066],.074,t,step*.405,step*.17,-.1,1.06)
 noise([1424,780],.039,t+.08,step*.353,step*.14,.16)
 noise([717,261],.102,t+.47*step,step*.49,.24,.12,.8)
 noise(2034,.052,t+step*.426,.066,.007,.29,2.56)
 }
 break}
 case 'carrier':wind(1760,.022,1.38);break
 case 'squelch':noise([4600,1480],.155,0,.186,.008,.19);tone(1422,.028,.008,.058);break
 case 'tone':tone(880,.071,0,.23,.005);tone(1320,.059,.1,.25);break
 case 'lock':
 wind(121,.102,.44);tone(65,.063,0,span,.4,0,'triangle',true)
 noise([3241,512],.146,.56,2.91,.33,.24)
 snap(3.397);noise([290,151],.164,3.53,2.457,.138,-.15,.75,'lowpass')
 tone([209,139],.088,3.44,2.477,.163,.12,'triangle',true)
 break
 case 'jets':noise([320,112],.31,0,span,.22,.02,.68,'lowpass',true);wind(1082,.048);tone([64,44],.078,0,span,.28,0,'sine',true);break
 case 'pulse':tone([75,43],.16,0,.218,.016);tone([103,51],.1,.176,.21,.018);break
 case 'strap':noise(857,.067,0,.48,.059);snap(.39,.34);break
 case 'tension':tone([54,84],.084,0,span,3.7,0,'sine',true);tone([110,165],.04,0,span,3.91,.39,'triangle',true);break
 case 'contact':tone([77,39],.181,0,.218,.005);noise(127,.18,0,.13,.002,.12,.72,'lowpass');break
 case 'impact':tone([121,46],.24,0,.42,.004);noise(512,.27,0,.19,.003,0,.87,'lowpass');for(let k=0;k<7;k++)snap(k*.034,.38/(1+k*.33));break
 case 'air':noise([4110,830],.222,0,span,.008,-.21);noise([1060,294],.204,.05,span,.066,.36);break
 case 'alarm':
 for(let t=0;t<span;t+=1.47){
 tone(734,.062,t,.366,.034,.3,'triangle',true)
 tone(587,.064,t+.428,.39,.031,-.21,'triangle',true)
 }break
 }
 return {stop(){for(let s of sources){try{s.stop()}catch{}}}}
}
export function install(audio,player){
 for(let name of new Set(soundCues.map(c=>c.sound)))audio.define(name,args=>{
 // A forward scrub may cross many old one-shots. Only voice the active instant.
 if(!player.isPlaying||player.currentTime>args.cue.end)return
 return instrument(args)
 })
}
