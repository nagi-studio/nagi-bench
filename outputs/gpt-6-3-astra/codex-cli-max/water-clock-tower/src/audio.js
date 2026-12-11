// All voices — including the noise bed — are created locally by Web Audio.
// The collision voices only receive events from the impulse solver.
import {rng} from './studio.js'
import {duration} from './camera.js'

const notes=[
 [0.06,50,1.26],[.16,57,.74],[.69,62,.84],[1.36,69,.89],[2.47,66,.75],[2.83,64,.61],
 [3.52,59,.87],[4.31,62,.67],[5.12,64,.71],[5.79,66,.56],[6.21,69,.66],
 [7.42,54,.93],[7.55,61,.64],[8.23,64,.63],[9.08,66,.48],[10.14,62,.69],[11.39,57,.54],
 [12.12,50,.91],[12.19,62,.64],[12.92,66,.48],[13.71,69,.63],[14.54,71,.58],[15.31,69,.57],[16.09,66,.68],
 [16.84,52,.84],[16.94,59,.67],[17.59,64,.67],[18.07,66,.62],[18.42,69,.72],[19.18,71,.62],[19.59,74,.52],
 [20.38,50,.8],[20.49,57,.67],[21.07,62,.66],[21.74,64,.54],[22.57,66,.6],[23.28,69,.67],[23.97,64,.52],[24.62,57,.47],
 [27.97,50,.8],[28.2,57,.64],[28.54,62,.61],[28.96,69,.6],[29.39,74,.68],[29.96,66,.55],[30.36,62,.45]
]
const pads=[[.08,38,4.1],[3.35,47,4.2],[6.9,42,4.9],[11.7,38,5.5],[16.51,40,4.9],[20.18,38,5.4],[27.81,38,3.6]]
const frequency=n=>440*Math.pow(2,(n-69)/12)
export class Sound{
  constructor(onStatus){
    this.onStatus=onStatus;this.muted=false;this.active=false
    const Audio=window.AudioContext||window.webkitAudioContext
    if(!Audio)return
    const ac=this.ctx=new Audio()
    const bus=ac.createGain()
    const safety=ac.createDynamicsCompressor()
    safety.threshold.value=-17;safety.knee.value=9;safety.ratio.value=5
    safety.attack.value=.003;safety.release.value=.21
    this.output=ac.createGain();this.output.gain.value=.75
    bus.connect(safety).connect(this.output).connect(ac.destination)
    this.bus=bus
    const len=ac.sampleRate*2
    const noise=this.noise=ac.createBuffer(1,len,ac.sampleRate)
    let data=noise.getChannelData(0),rand=rng(418)
    for(let i=0;i<len;i++)data[i]=2*rand()-1
    ac.onstatechange=()=>this.onStatus()
  }
  get enabled(){return !!this.ctx&&!this.muted&&this.ctx.state==='running'}
  unlock(){if(this.ctx?.state==='suspended')this.ctx.resume().catch(()=>{})}
  toggle(){
    this.muted=this.enabled
    if(!this.muted)this.unlock()
    if(this.ctx)this.output.gain.setTargetAtTime(this.muted?0:.75,this.ctx.currentTime,.012)
    this.onStatus()
  }
  stop(){
    if(!this.active)return
    this.active=false
    let now=this.ctx.currentTime, group=this.group
    const param=group.gain
    param.cancelScheduledValues(now);param.setTargetAtTime(0,now,.012)
    setTimeout(()=>{group.disconnect()},125)
  }
  start(at){
    if(!this.ctx || this.active || !this.enabled || at>=duration-.01)return
    const ac=this.ctx,start=ac.currentTime+.035
    this.active=true
    const group=this.group=ac.createGain()
    const end=start+duration-at
    group.gain.setValueAtTime(0,start)
    group.gain.linearRampToValueAtTime(1,start+Math.min(.12,(end-start)*.25))
    group.gain.setValueAtTime(1,Math.max(end-.53,start+(end-start)*.6))
    group.gain.linearRampToValueAtTime(0,end)
    group.connect(this.bus)
    this.dry=ac.createGain()
    this.dry.connect(group)
    // Quiet stereo room reflections, filtered to roll off metallic overtones.
    for(let i of [-1,1]){
      const delay=ac.createDelay(.6),filter=ac.createBiquadFilter(),echo=ac.createGain(),pan=ac.createStereoPanner()
      delay.delayTime.value=i<0?.169:.259;echo.gain.value=.145
      pan.pan.value=.63*i;filter.frequency.value=1680
      this.dry.connect(delay).connect(filter).connect(echo).connect(pan).connect(group)
    }
    const score=this.score=[]
    for(let [s,pitch,gain] of notes)score.push({s,pitch,gain})
    for(let [s,pitch,length] of pads)score.push({s,pitch,length})
    let r=rng(342)
    for(let t=3.64;t<16.9;t+=.16+r()*.34){
      score.push({s:t,pitch:495+r()*490,drop:true})
    }
    score.sort((a,b)=>a.s-b.s)
    this.zero=start-at
    // Broadband rushing water and a softer, lower resonant layer.
    for(let [hz,level]of [[840,.026],[3650,.015]]){
      let source=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain(),pan=ac.createStereoPanner()
      source.buffer=this.noise;source.loop=true;filter.type='bandpass'
      filter.frequency.value=hz;filter.Q.value=.58;pan.pan.value=-.32
      const volume=t=>t<3.1?.16:t<12.2?1:t<16?.65:.08
      gain.gain.setValueAtTime(level*volume(at),start)
      for(let t of [2,3.1,4.07,10.9,12.2,15.96,17.69])if(t>at)gain.gain.linearRampToValueAtTime(level*volume(t),this.zero+t)
      source.connect(filter).connect(gain).connect(pan).connect(group)
      source.start(start);source.stop(end+.05)
    }
    this.schedule(at)
  }
  tone(freq,level,start,length,attack=.008,glide=0){
    const ac=this.ctx,osc=ac.createOscillator(),gain=ac.createGain()
    osc.frequency.setValueAtTime(freq*(1+glide),start)
    if(glide)osc.frequency.exponentialRampToValueAtTime(freq,start+Math.min(length*.66,.072))
    gain.gain.setValueAtTime(0,start)
    gain.gain.linearRampToValueAtTime(level,start+attack)
    gain.gain.exponentialRampToValueAtTime(.00001,start+length)
    gain.gain.linearRampToValueAtTime(0,start+length+.016)
    osc.connect(gain).connect(this.dry)
    osc.start(start);osc.stop(start+length+.023)
  }
  schedule(t){
    if(!this.active)return
    while(this.score.length && this.score[0].s<t+2.5){
      let {s,pitch,gain,length,drop}=this.score.shift()
      const now=this.ctx.currentTime
      if(s<t-.065 || this.zero+s<now-.06)continue
      const when=Math.max(now+.005,this.zero+s),f=frequency(pitch)
      if(length){
        this.tone(f,.053,when,length,.83)
        this.tone(f*1.5,.026,when,length,.897)
        this.tone(f*2.004,.017,when,length,.991)
      }else if(drop){
        this.tone(pitch,.011,when,.146,.008,-.38)
        this.tone(pitch*1.58,.003,when,.114,.007,-.28)
      }else{
        // A plucked string with lightly stretched partials.
        const duration=pitch<61?3.55:2.43
        for(let [ratio,amp,factor]of [[1,.083,1],[2.002,.031,.63],[3.007,.014,.46],[4.016,.007,.33],[6.036,.0038,.24]]){
          this.tone(f*ratio,amp*gain,when,duration*factor,.009,.0065)
        }
      }
    }
  }
  contact(type,force,t){
    if(!this.active||!this.enabled)return
    const now=this.ctx.currentTime+.009
    if(type==='strike'){
      const k=Math.min(1.1,force*.34)*(t>21?1:.12)
      for(let [hz,amp,d] of [[146.8,.105,5.2],[292,.132,5.6],[294.3,.065,5.7],[397,.044,4.85],[558.3,.032,3.1],[711,.026,1.95],[889,.036,2.95],[1218,.019,2.3],[1771,.016,1.95],[2279,.008,.82]]){
        this.tone(hz,amp*k,now,d,hz<400?.01:.003)
      }
      this.tone(118,.064*k,now,.134,.004,.72)
    }else if(type==='tick'){
      let k=t<3||t>24?.28:1
      this.tone(206,.082*k,now,.138,.002,.4)
      this.tone(481,.049*k,now,.093,.002,.16)
      this.tone(1179,.031*k,now+.018,.13,.002,.05)
      this.tone(1522,.014*k,now+.02,.15,.003)
    }
  }
}
