// Live synthesis only. All attacks and releases have finite ramps, including
// the transport bus, so jumps and replay never cut an oscillator at full gain.
export function music(){
  const ac=new AudioContext()
  const master=ac.createGain(), comp=ac.createDynamicsCompressor()
  master.gain.value=.53
  comp.threshold.value=-16;comp.knee.value=9;comp.ratio.value=5
  comp.attack.value=.003;comp.release.value=.24
  master.connect(comp).connect(ac.destination)
  const buffer=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate)
  const ch=buffer.getChannelData(0)
  for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1
  let bus,stream,last=-1,active=false,muted=false
  function tone(f,v,at,len,attack=.012,end=f){
    const osc=ac.createOscillator(),amp=ac.createGain()
    osc.frequency.setValueAtTime(f,at)
    osc.frequency.exponentialRampToValueAtTime(end,at+len)
    amp.gain.setValueAtTime(0,at)
    amp.gain.linearRampToValueAtTime(v,at+attack)
    amp.gain.exponentialRampToValueAtTime(.00005,at+len)
    osc.connect(amp).connect(bus);osc.start(at);osc.stop(at+len+.04)
  }
  function noise(f,q){
    const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),amp=ac.createGain()
    src.buffer=buffer;src.loop=true
    filter.type='bandpass';filter.frequency.value=f;filter.Q.value=q
    amp.gain.value=0;src.connect(filter).connect(amp).connect(bus)
    src.start()
    return {src,amp:amp.gain}
  }
  function click(f,v){
    const n=noise(f,1.4),now=ac.currentTime
    n.amp.linearRampToValueAtTime(v,now+.004)
    n.amp.exponentialRampToValueAtTime(.00005,now+.16)
    n.src.stop(now+.2)
  }
  function event(type,t){
    const at=ac.currentTime+.006
    if(type==='bell'){
      const loud=t>23?.235:.052
      ;[1,1.008,2.01,2.73,3.91,5.38,6.64].forEach((m,i)=>{
        tone(220*m,loud*[1,.42,.56,.295,.2,.127,.12][i],at,6.3/(1+i*.36),.007)
      })
      click(777,loud*.7)
    }else if(type==='unlock'){
      click(1810,.127)
      tone(715,.036,at,.134,.005,505)
    }else{
      click(879,.149)
      tone(313,.096,at,.237,.004,201)
      tone(520,.04,at+.023,.11,.003)
    }
  }
  function pluck(f,at,s){
    tone(f,s,at,2.45,.015,f*.998)
    tone(2*f,s*.32,at,1.27,.006)
    tone(3.005*f,s*.13,at,.58,.005)
    tone(f,s*.17,at+.248,1.73,.026)
  }
  const score=[[0,146.83],[.37,220],[.73,293.66],[1.4,440],[2.67,392],[3.25,330],[4.5,293.66],
    [5.4,220],[6.19,196],[7.5,146.83],[8.83,220],[9.2,247],[10.47,293.66],[11.6,392],
    [12.75,440],[13.1,392],[14.49,330],[15.2,293.66],[16.2,196],[16.92,220],[18.4,293.66],
    [18.8,330],[19.15,392],[20.5,293.66],[21.45,220],[22.45,247],[23.07,293.66],[24.21,440],
    [28.46,220],[28.87,330],[29.23,440],[29.98,293.66]]
  function begin(t){
    active=true
    bus=ac.createGain();bus.gain.value=0;bus.connect(master)
    const now=ac.currentTime
    bus.gain.linearRampToValueAtTime(1,now+.048)
    stream=noise(1930,.57)
    for(const [time,f] of score){
      if(time>=t-.04)pluck(f,now+Math.max(.005,time-t),time<3?.106:.067)
    }
    for(let i=0;i<8;i++){
      const f=[146.83,110,98,146.83,110,98,110,146.83][i]
      if(i*4>=t-.05){
        const at=now+Math.max(.008,i*4-t)
        tone(f,.07,at,4.8,.48);tone(f*1.502,.032,at,4,.69)
      }
    }
    last=t
  }
  function end(){
    if(!active)return
    active=false
    let old=bus
    const now=ac.currentTime
    old.gain.cancelScheduledValues(now)
    old.gain.setTargetAtTime(0,now,.016)
    stream.src.stop(now+.18)
    setTimeout(()=>old.disconnect(),266)
  }
  return {
    get on(){return !muted&&ac.state==='running'},
    get locked(){return ac.state==='suspended'},
    refresh(fn){ac.onstatechange=fn},
    unlock(){if(ac.state==='suspended')ac.resume()},
    toggle(){if(ac.state==='suspended'){ac.resume();muted=false}else muted=!muted
      master.gain.setTargetAtTime(muted?0:.53,ac.currentTime,.018)},
    update(t,run,events){
      if(!run||ac.state!=='running'){end();return}
      if(active&&last>t)end()
      if(!active)begin(t)
      stream.amp.setTargetAtTime(t<3.6?.017:t<15.7?.093:t<21?.035:.011,ac.currentTime,.14)
      if(t>31.34)bus.gain.setTargetAtTime(0,ac.currentTime,.18)
      for(const [type,when] of events)if(when-5.3>last&&when-5.3<=t&&(type==='bell'||t-(when-5.3)<.4))event(type,t)
      if(t>3.6&&t<15.7&&Math.floor(t*5)>Math.floor(last*5)){
        const f=630+Math.random()*670
        tone(f,.009+Math.random()*.012,ac.currentTime+.01,.148,.007,f*1.58)
      }
      last=t
    }
  }
}
