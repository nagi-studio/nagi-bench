import {voiceCues} from './voices'
import {rng} from './world'
import {pulses} from './space'
/** @type {import('@agentbench/cinematic-player').SoundCue[]} */
export const soundCues=[]
const factories=new Map()
function cue(sound,start,end,gain=1,sustain=false,group='foley'){
 soundCues.push({id:'sound-'+soundCues.length,kind:'sound',sound,start,end,gain,sustain,group})
}
function instrument(name,play){factories.set(name,play)}
// No sampled inputs. All envelopes and offsets are local to one cue.
let white
function synth({audioContext:ac,output,offset,cue}){
 let nodes=[],now=ac.currentTime,D=cue.end-cue.start
 if(!white){
  white=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate)
  let rand=rng(83312),v=white.getChannelData(0)
  for(let i=0;i<v.length;i++)v[i]=rand()*2-1
 }
 function pipe(source,tail,at,len,level,attack,release,pan){
  let start=now+Math.max(0,at-offset),end=now+Math.min(D,at+len)-offset
  if(end-start<.006)return
  let amp=ac.createGain(),k=amp.gain
  let balance=ac.createStereoPanner();balance.pan.value=pan
  tail.connect(amp).connect(balance).connect(output)
  let peak=Math.min(end-.004,start+Math.max(.002,attack-Math.max(0,offset-at)))
  k.setValueAtTime(.00001,start)
  k.linearRampToValueAtTime(level,peak)
  if(end-release>peak)k.setValueAtTime(level,end-release)
  if(release<len*.65)k.linearRampToValueAtTime(0,end)
  else k.exponentialRampToValueAtTime(.00001,end)
  if(source.buffer)source.start(start,(offset+at*.379)%3)
  else source.start(start)
  source.stop(end+.01);nodes.push(source)
 }
 function tone(f,at,len,level,attack=.004,last=f,wave='sine',pan=0,release=len){
  if(at+len<offset)return
  let o=ac.createOscillator();o.type=wave
  let t=now+Math.max(0,at-offset)
  o.frequency.setValueAtTime(f,t)
  o.frequency.exponentialRampToValueAtTime(last,t+len)
  pipe(o,o,at,len,level,attack,release,pan)
 }
 function air(f,q,at,len,level,attack=.004,release=len,pan=0,last=f,type='bandpass'){
  if(at+len<offset)return
  let s=ac.createBufferSource();s.buffer=white;s.loop=true
  let b=ac.createBiquadFilter();b.type=type;b.Q.value=q
  let t=now+Math.max(0,at-offset);b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(last,t+len)
  s.connect(b);pipe(s,b,at,len,level,attack,release,pan)
 }
 factories.get(cue.sound)({tone,air,D,offset})
 return {stop(){for(const node of nodes)try{node.stop()}catch{}}}
}
export function orchestrate(bus){
 for(let name of factories.keys())bus.define(name,synth)
}
const chord=(name,notes)=>instrument(name,({D,tone,air})=>{
 notes.forEach((f,j)=>{
  let side=j%2?-.51:.51
  tone(f,0,D,.042/(1+j*.27),D*.32,f*.999,'sine',side,D*.56)
  tone(f+.4+j*.07,0,D,.019/(j+1),D*.42,f,'triangle',-side,D*.56)
 })
 air(260,1,0,D,.05,D*.53,D*.43,0,591)
})
chord('orbit',[55,82.4,110,130.81,246.94,329.63])
chord('memory',[65.4,98,164.81,196,293.66])
chord('cold',[41.2,61.74,92.5,123.47,130.8,261.63])
chord('fall',[49,73.42,110,146.83,220,246.94])
for(let [n,t,e,g] of [['orbit',0,12,.97],['memory',26,42,.56],['cold',52.7,68,.51],['fall',64.5,77,.71],['orbit',88,106,1.28],['fall',97,115,.81],['memory',114,131,.75],['cold',127.7,146,.91],['cold',161,174,.88],['fall',168,185,.89],['memory',182.5,196,.66]])cue(n,t,e,g,true,'music')
for(let note of [196,246.94,261.63,293.66,329.63,392,493.88]){
 instrument('glass'+note,({tone,D})=>{
  for(let [m,g,d] of [[1,.076,1],[2.006,.018,.71],[3.99,.006,.4],[5.2,.004,.22]]){
   tone(note*m,0,D*d,g,.018)
   tone(note*m+.9,.187,D*d*.84,g*.32,.17,note*m,'sine',-.57)
  }
 })
}
for(let [t,n,g] of [[.18,493.88,1],[2.43,329.63,.8],[5.14,293.66,.85],[13.82,196,.7],[31.71,392,.6],[34.7,293.66,.41],[37,329.63,.35],[54,246.94,.55],[58.28,196,.51],[68.55,261.63,.48],[91,493.88,.9],[94.57,329.63,.75],[100,293.66,.67],[116,392,.42],[119.5,293.66,.47],[123,329.63,.67],[126.7,196,.47],[133,246.94,.4],[152.1,493.88,.36],[172.5,196,.76],[176,261.63,.43],[184.8,392,.5],[187.3,493.88,.8],[189.6,329.63,.86],[192.2,293.66,.8]])cue('glass'+n,t,Math.min(196,t+5),g,false,'music')

instrument('yard',({air,tone,D})=>{
 air(379,.38,0,D,.063,1,1,-.3,236)
 air(1180,.71,0,D,.016,.7,1,.32,1740)
 tone(97,0,D,.011,.66,97.44,'sine',0,1)
})
cue('yard',14,71,1,true,'room');cue('yard',180,195,.66,true,'room')
instrument('swallow',({tone})=>{
 tone(2110,0,.23,.009,.048,2910,'sine',-.68,.09)
 tone(2960,.21,.18,.009,.03,2230,'sine',-.68,.09)
 tone(2102,.5,.32,.006,.07,2655,'sine',-.68,.13)
})
for(let t of [15.6,21.7,30,40.92,47.93,59.3])cue('swallow',t,t+.95)
instrument('clink',({tone,air})=>{
 tone(1536,0,.78,.034);tone(2635,0,.38,.016);tone(860,.056,.25,.021);air(2951,1,0,.092,.13)
})
cue('clink',14.16,15.3);cue('clink',41.85,42.85,.76);cue('clink',187,188,.38)
instrument('knock',({air,tone})=>{
 air(345,.8,0,.26,.3);air(1537,.39,.016,.13,.072)
 tone(148,.009,.34,.092,.003,71)
})
for(let [t,g] of [[17.65,.38],[18.27,.43],[18.91,.56],[19.55,.46],[20.18,.39],[53.11,.78],[53.66,.81],[54.13,.69],[71.5,.34],[111.48,.56]])cue('knock',t,t+.49,g)
instrument('latch',({air,tone})=>{
 for(let t of [0,.094,.132]){
  air(3100,1,t,.15,.15);air(851,1,t,.11,.16)
  tone(614,t,.22,.042,.002,414,'triangle')
 }
})
cue('latch',73.08,73.78);cue('latch',81.82,82.37,1.2);cue('latch',108.82,109.45,.69)
instrument('machine',({air,tone,D})=>{
 air(138,.51,0,D,.17,.42,.34);tone(69,0,D,.043,.63,72,'triangle',.12,.43)
 air(2206,2,3.44,5.56,.115,.44,.31,-.4,1322)
 tone(123,2,2.5,.031,1,427,'sawtooth',-.25,.19)
 for(let i=0;i<7;i++){
  tone(426,i*.65+4.22,.74,.029,.07,371,'triangle',-.2,.3)
  air(3491,2,4.41+i*.65,.53,.082,.14,.17,.31,4996)
 }
})
cue('machine',71,80,.97,true)
instrument('concrete',({air,tone,D})=>{
 tone(52,0,D,.028,.16,52.3,'sine',0,.43);air(167,1,0,D,.086,.1,.32)
})
cue('concrete',80,89.4,1,true)
instrument('basement',({air,tone})=>{
 // Early wall reflections, a diffuse low tail and subjective ringing.
 for(let [t,g,x] of [[0,1,0],[.018,.47,-.7],[.032,.32,.54],[.053,.27,-.53],[.076,.22,.39],[.105,.15,-.31],[.15,.12,.32]]){
  tone(208,t,.25,.25*g,.001,43,'sine',x)
  air(4230,.6,t,.122,.52*g,.002,.122,x,800)
  air(660,.34,t,.38,.52*g,.002,.38,x,110)
 }
 air(261,.43,.062,2.6,.45,.03,2.6,-.16,103)
 air(794,.67,.085,1.91,.2,.04,1.91,.28,235)
 tone(3150,.14,4.44,.016,.15,3038)
})
cue('basement',84.82,89.65)
instrument('channel',({air,tone,D})=>{
 air(2266,1.7,0,D,.026,.013,.086,.17)
 air(1630,.61,0,.11,.09)
 tone(1060,.035,.094,.016,.007,1043)
 air(3648,1,D-.113,.1,.048)
})
for(let v of voiceCues)if(['broadcast','radio'].includes(v.kind))cue('channel',v.start-.15,v.end+.1,.87,true,'comm')
instrument('suit',({air,D})=>{
 air(157,.48,0,D,.098,.5,.58,0,232)
 for(let t=0;t<D;t+=4.56){
  air(564,1.3,t,1.64,.136,.81,.81,-.25,972)
  air(1145,1.6,t+1.89,2.13,.09,.5,1.28,.23,389)
  air(291,.8,t+1.9,1.84,.123,.34,1.07,.17,175)
 }
})
for(let [s,e] of [[8,14],[99,107],[114.7,127.7],[134,145.93],[149,157.92],[171,179.46]])cue('suit',s,e,1,true,'room')
instrument('hydraulics',({air,tone,D})=>{
 air(900,.4,0,D,.12,.14,1,0,116)
 tone(132,0,D,.041,.34,54,'triangle',.27,.76)
})
cue('hydraulics',108.81,111.72,.92,true)
instrument('ping',({tone})=>{tone(872,0,.21,.038,.007,871,'sine',0,.092);tone(1308,.19,.31,.026)})
cue('ping',91.3,92.1);cue('ping',108.37,108.89,.82);cue('ping',157.55,158,.66)
instrument('conducted',({tone,air})=>{
 tone(115,0,.24,.149,.003,41);air(172,1,0,.19,.3,.01,.19,0,90,'lowpass')
})
// Hard cut to the outside at 146. No exterior report.
for(let t of pulses)if(t<146)cue('conducted',t,t+.3)
instrument('pulse',({tone})=>{
 tone(78,0,.37,.098,.045,41);tone(63,.2,.34,.067,.026,39)
})
for(let t of [65,67.4,70,136.1,137.9,139.56,141,142.26,143.28,149.7,150.88,152,153,154,155,156.13])cue('pulse',t,t+.69)
instrument('shutter',({air,tone})=>{
 air(2467,.68,0,.18,.118);air(1012,.34,.067,.18,.16);tone(374,.082,.14,.034,.003,110)
})
cue('shutter',13.86,14.2);cue('shutter',157.94,158.29)
instrument('leak',({air,D})=>{
 air(2741,.91,0,D,.139,.044,D*.6,-.34,611)
 air(660,.58,.1,D-.35,.154,.19,D*.62,.26,238)
})
cue('leak',159.96,163.1,.85,true,'comm')
instrument('alarm',({tone})=>{
 for(let t of [0,.264])tone(760,t,.217,.028,.022,610,'triangle',-.18,.072)
})
for(let t=160.64;t<169;t+=1.34)cue('alarm',t,t+.66,.83,false,'comm')
instrument('boost',({air,tone,D})=>{
 air(389,.5,0,D,.19,.49,D*.59,0,89);tone(58,0,D,.073,.4,45,'sine',0,D*.57)
})
cue('boost',111.43,115,.5,true,'comm');cue('boost',165,169,.5,true,'comm');cue('boost',171.97,176,1,true)
