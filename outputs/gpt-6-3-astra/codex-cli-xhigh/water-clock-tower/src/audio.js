// Sound is synthesized inside the browser. Mechanical events come only
// from the contact solver. Music is scheduled on the audio clock.
const pi=Math.PI
const phrases=[
  [0,-12,1],[.52,0,.8],[1.32,7,.66],[2.17,12,.54],[3.05,14,.48],
  [3.76,-5,.61],[4.54,7,.58],[5.2,4,.47],[6.02,2,.56],[6.92,0,.67],
  [7.66,-8,.6],[8.36,4,.43],[9.07,7,.6],[10.02,9,.43],[10.37,7,.43],[11.11,4,.63],
  [12,-12,.85],[12.5,0,.64],[13.2,2,.57],[14.16,4,.51],[15.16,7,.48],
  [16,-5,.73],[16.77,7,.61],[17.48,9,.53],[18.01,12,.54],[18.69,14,.47],[19.39,16,.43],
  [20.45,-8,.69],[21.1,7,.47],[21.79,4,.47],[22.48,0,.54],[23.12,2,.49],
  [25.1,-5,.52],[25.75,7,.35],[26.32,4,.41],[27.03,2,.36],
  [29,-12,.85],[29.51,0,.76],[29.69,7,.55],[29.91,12,.51],[30.21,19,.32]
]
const freq=n=>196*Math.pow(2,n/12)
function gain(ctx,out,val){
  const n=ctx.createGain()
  n.gain.value=val;n.connect(out);return n
}
export class Sound {
  constructor(){
    this.ctx=null;this.enabled=true;this.live=false
    this.last={}
    try{
      const c=this.ctx=new AudioContext()
      const master=c.createDynamicsCompressor()
      master.threshold.value=-17;master.knee.value=8;master.ratio.value=4
      master.attack.value=.003;master.release.value=.21
      master.connect(c.destination)
      this.mix=gain(c,master,.65)
      this.room=c.createDelay(1);this.room.delayTime.value=.231
      this.room.connect(gain(c,this.mix,.164))
      this.room.connect(gain(c,this.room,.252))
      this.noise=c.createBuffer(1,c.sampleRate*3,c.sampleRate)
      const samples=this.noise.getChannelData(0)
      for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
    }catch(e){this.enabled=false}
  }
  get audible(){return this.enabled && this.ctx?.state==='running'}
  unlock(){
    if(this.ctx?.state==='suspended')this.ctx.resume().catch(()=>{})
  }
  hush(){
    const c=this.ctx
    if(!c||!this.live)return
    const now=c.currentTime
    this.bus.gain.cancelScheduledValues(now)
    this.bus.gain.setTargetAtTime(.00001,now,.014)
    for(const n of this.nodes)try{n.stop(now+.088)}catch{}
    this.nodes=[];this.live=false
  }
  tone(t,f,level,decay,rise=.006,slide=0,shape='sine'){
    const c=this.ctx,o=c.createOscillator(),node=gain(c,this.bus,0),g=node.gain
    o.type=shape;o.frequency.setValueAtTime(f+slide,t)
    if(slide)o.frequency.exponentialRampToValueAtTime(f,t+.057)
    g.setValueAtTime(0,t)
    g.linearRampToValueAtTime(level,t+rise)
    g.exponentialRampToValueAtTime(.000015,t+rise+decay)
    o.connect(node)
    o.start(t);o.stop(t+rise+decay+.05)
    this.nodes.push(o)
  }
  hiss(t,f,q,vol,dur){
    const c=this.ctx,s=c.createBufferSource(),bp=c.createBiquadFilter(),node=gain(c,this.bus,0)
    s.buffer=this.noise;s.loop=true;bp.type='bandpass';bp.frequency.value=f;bp.Q.value=q
    s.connect(bp);bp.connect(node)
    const g=node.gain,rise=Math.min(.19,.07*dur)
    g.setValueAtTime(0,t);g.linearRampToValueAtTime(vol,t+rise)
    if(dur>1)g.setValueAtTime(vol,t+dur-.3)
    g.exponentialRampToValueAtTime(.00001,t+dur)
    s.start(t,Math.random()*2);s.stop(t+dur+.03)
    this.nodes.push(s)
  }
  pluck(t,n,vol){
    const f=freq(n)
    for(const [harm,v,d] of [[1,.115,3.18],[2.002,.048,1.64],[3.005,.025,1.29],[4.013,.016,.82],[6.037,.009,.44]]){
      this.tone(t,f*harm,v*vol,d,.007,f*harm*.008)
    }
    this.hiss(t,2480,.93,.023*vol,.085)
  }
  start(pos,speed){
    this.hush()
    if(!this.audible||pos>=32)return
    const c=this.ctx
    this.live=true
    this.bus=gain(c,this.mix,0)
    this.bus.connect(this.room);this.nodes=[];this.last={}
    this.anchor=c.currentTime+.035
    const T=t=>this.anchor+(t-pos)/speed
    this.bus.gain.linearRampToValueAtTime(1,this.anchor+.08)
    this.bus.gain.setTargetAtTime(.00001,T(31.12),.231/speed)
    for(const [t,n,v] of phrases)if(t>=pos)this.pluck(T(t),n,v)
    for(const [t,n] of [[0,-12],[4,-5],[8,-8],[12,-12],[16,-5],[20,-8],[25,-5],[29,-12]])if(t>=pos){
      this.tone(T(t),freq(n),.049,5.81,.55)
      this.tone(T(t),freq(n)*1.5,.025,4.88,.91)
      this.tone(T(t),freq(n)*2.004,.023,4.5,.56)
    }
    this.hiss(T(pos),696,.93,.009,(32-pos)/speed)
    if(pos<15.9){
      const begin=Math.max(3.47,pos)
      this.hiss(T(begin),2650,.54,.019,(16.12-begin)/speed)
      this.hiss(T(begin),817,1.64,.033,(16.12-begin)/speed)
      for(let i=0;i<72;i++){
        const t=3.69+(i+Math.random())*.167
        if(t>=pos)this.tone(T(t),511+400*Math.random(),.011+.007*Math.random(),.118,.007,-208)
      }
    }
  }
  contact({kind,force},pos){
    if(!this.live||!this.audible)return
    const t=this.ctx.currentTime+.006
    if(t-this.last[kind]<.2)return
    this.last[kind]=t
    if(kind==='bell'){
      const level=Math.min(1,force/.238)*(pos>20.55?.93:pos<3.6?.43:.14)
      for(const [harm,vol,dur] of [[.5,.07,3.42],[1,.15,4.67],[1.007,.062,3.6],[1.476,.068,2.74],[2.014,.043,2.19],[2.617,.033,1.77],[3.046,.031,1.66],[4.103,.027,1.18],[5.29,.013,.67]]){
        this.tone(t,392*harm,vol*level,dur,.004)
      }
      this.hiss(t,1900,1.5,level*.067,.117)
    }else{
      const v=Math.min(1,force/.684)*(pos>7&&pos<20.5?.92:.31)
      this.tone(t,202,.103*v,.188,.003,38)
      this.tone(t,596,.067*v,.132,.003,-19)
      this.hiss(t,1580,.85,.088*v,.114)
      this.tone(t+.061,478,.035*v,.127,.003,11)
    }
  }
}
