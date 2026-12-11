import {voiceCues} from './voices'
export const soundCues=[]
function cue(sound,start,len,gain=1,f=100,sustain=false,pan=0){
 soundCues.push({id:'fx'+soundCues.length,kind:'sound',sound,start,end:Math.min(169,start+len),gain,f,pan,sustain})
}
// An unresolved falling figure. Three pitches return in different registers.
for(let [start,span,base,level] of [[.01,7.9,73.42,.8],[19.7,11,146.83,.38],[35,10.9,110,.58],[59,22,73.42,.86],[82,13,98,.47],[96,17,65.41,.9],[145,21,73.42,.8]]){
 cue('strings',start,span,level,base,true)
 for(let i=0;i<3;i++)cue('bell',start+.36+i*span*.22,span*.5,.53*level,base*[6,4.5,4][i],false,(i-1)*.4)
}
for(let t of [8,156]){
 cue('room',t,t===8?38:12,1,210,true)
 for(let i=0;i<(t===8?38:11);i++)cue('tick',t+.25+i,.17,.22,i%2?980:760,false,-.45)
}
for(let t of [10.65,29.23,36.88,157.2,162.65])cue('china',t,1.35,.45,1340+(t%1)*170,false,.24)
cue('drive',46,8,1,90,true);cue('grind',47.48,6.36,1,720,true)
for(let t of [46.2,47.4,52.3,54.36,54.53])cue('metal',t,.4,.72)
for(let t of [55,55.76,56.57])cue('roomshot',t,1.93)
cue('ring',56.6,3.25,.4,2620,true)
for(let t of [60.3,65,69.9,74.2,78.8,97,101.8,108.7,112.6,119.2,123.4,145.3,150.5])cue('air',t,3.7,.72,490,true)
for(let q of voiceCues.filter(q=>['radio','broadcast','scene'].includes(q.kind)&&q.start<156)){
 cue('radio',q.start-.16,q.end-q.start+.29,.72,1820,true)
}
for(let i=0;i<7;i++)cue('contact',114.6+i*.5,.36,i<4?.9:.38)
cue('jet',82,3.4,.44,370,true)
cue('jet',132.55,7,.9,1300,true)
cue('jet',146,5,.68,235,true)
for(let i=0;i<9;i++)cue('alarm',133.42+i*1.17,.62,.54,710)
cue('tick',132.43,.1,.86,1640)
let noise
export function score(bus){
 function sound({audioContext:ac,output,cue:q,offset}){
 const now=ac.currentTime,L=q.end-q.start
 const out=ac.createStereoPanner(),nodes=[];out.pan.value=q.pan;out.connect(output)
 if(!noise){
 noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate)
 let data=noise.getChannelData(0),seed=421
 for(let i=0;i<data.length;i++){seed=Math.imul(16807,seed)>>>0;data[i]=seed/2147483648-1}
 }
 // Envelope in cue time, including the unfinished portion after a seek.
 function layer(type,hz,to,volume,dur=L,attack=.006,delay=0,Q=1){
 let elapsed=offset-delay
 if(elapsed>=dur)return
 let node,src,freq,env=ac.createGain(),t=now+Math.max(0,-elapsed),a=Math.max(elapsed,0)
 if(type==='noise'){
 src=ac.createBufferSource();src.buffer=noise;src.loop=true
 node=ac.createBiquadFilter();node.type='bandpass';node.Q.value=Q;src.connect(node);freq=node.frequency
 }else{src=node=ac.createOscillator();src.type=type;freq=src.frequency}
 freq.setValueAtTime(hz*Math.pow(to/hz,a/dur),t);freq.exponentialRampToValueAtTime(to,t+dur-a)
 env.gain.setValueAtTime(.00001,t)
 const peak=Math.max(.002,attack-a),end=t+dur-a
 env.gain.linearRampToValueAtTime(volume*(a>attack?Math.exp(-4*(a-attack)/(dur-attack)):1),Math.min(t+peak,end))
 env.gain.exponentialRampToValueAtTime(.00001,end+.001)
 node.connect(env).connect(out)
 if(type==='noise')src.start(t,a%3);else src.start(t)
 src.stop(end+.005);nodes.push(src)
 }
 const tone=(...a)=>layer('sine',...a),n=(...a)=>layer('noise',...a),f=q.f
 function bed(type,hz,to,vol,d=L,delay=0,Q=.8){
 let a=offset-delay;if(a>=d)return
 let start=now+Math.max(0,-a),end=start+d-Math.max(0,a),g=ac.createGain(),src,b
 if(type==='noise'){
 src=ac.createBufferSource();src.buffer=noise;src.loop=true;b=ac.createBiquadFilter();b.type='bandpass';b.Q.value=Q;src.connect(b)
 }else src=b=ac.createOscillator()
 b.frequency.setValueAtTime(hz,start);b.frequency.linearRampToValueAtTime(to,end)
 g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(vol,start+Math.min((end-start)*.24,.55))
 g.gain.setValueAtTime(vol,end-Math.min((end-start)*.42,2));g.gain.linearRampToValueAtTime(0,end)
 b.connect(g).connect(out);src.start(start);src.stop(end);nodes.push(src)
 }
 switch(q.sound){
 case 'strings':
 for(let [k,g] of [[1,.066],[1.008,.037],[1.5,.031],[2,.018],[3.01,.012],[4.49,.009]])bed('sine',f*k,f*k*.997,g)
 bed('noise',f*3,f*2,.049,L,0,4);break
 case 'bell':case 'china':
 for(let [h,g] of [[1,.115],[2.011,.035],[3.84,.018]])tone(f*h,f*h*.998,g,L/h,.009)
 n(3700,700,.084,.082);break
 case 'room':bed('noise',f,350,.078);bed('noise',2400,1500,.012);break
 case 'tick':n(f*2,620,.17,.049);tone(f,420,.08,.102);break
 case 'metal':for(let i of [0,.086]){n(4900,740,.21,.154,.002,i);tone(650+i*2600,440,.072,.23,.002,i)}break
 case 'drive':bed('sine',54,86,.068);bed('noise',110,260,.3);layer('triangle',80,332,.07,2,1.3);break
 case 'grind':bed('noise',4100,2200,.11);bed('noise',950,1740,.19,L,0,6);bed('sine',713,846,.019)
 for(let i=0;i<35;i++)n(6400,720,.12,.13,.004,i*.174);break
 case 'roomshot':
 tone(179,36,.34,.68,.002);n(4400,120,.57,.34,.001);n(400,82,.68,.9,.004)
 for(let i=0;i<14;i++)n(2050/(1+i*.23),270,.3/(1+i*.34),.38+i*.049,.004,.028+i*.045,.66)
 n(740,200,.22,1.83,.097);break
 case 'ring':tone(f,f*.95,.054,L,.26);break
 case 'air':n(370,1180,.16,1.49,.88,0,1.7);n(890,266,.17,2.05,1,1.52,1.3);break
 case 'radio':n(5100,1250,.105,.13);tone(1390,1390,.035,.117);bed('noise',f,f*.88,.028,L,0,3);n(3000,810,.1,.13,.008,L-.14);break
 case 'contact':tone(86,39,.16,.31,.016);n(210,70,.28,.19,.01);break
 case 'alarm':for(let d of [0,.255])tone(f,f,.086,.232,.045,d);break
 case 'jet':bed('noise',f,f*.48,.24);n(2500,370,.18,L,.15);bed('sine',64,42,.06)
 }
 return {stop(){nodes.forEach(o=>{try{o.stop()}catch{}});out.disconnect()}}
 }
 for(let id of new Set(soundCues.map(q=>q.sound)))bus.define(id,sound)
}
