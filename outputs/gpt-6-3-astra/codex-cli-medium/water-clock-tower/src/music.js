// All voices use physical event times or the film transport.
export function music(){
 let ctx,out,bus,stream,muted=false,beat=-1
 function tone(f,d,g,type='sine',glide=1,attack=.008){
  const t=ctx.currentTime,o=ctx.createOscillator(),a=ctx.createGain()
  o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*glide,t+d)
  a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+attack);a.gain.exponentialRampToValueAtTime(.00001,t+d)
  o.connect(a).connect(bus);o.start(t);o.stop(t+d+.02)
 }
 function init(){
  if(ctx||!window.AudioContext)return
  ctx=new AudioContext()
  bus=ctx.createGain();out=ctx.createGain();out.gain.value=0
  let comp=ctx.createDynamicsCompressor();comp.threshold.value=-15;comp.ratio.value=6
  bus.connect(comp).connect(out).connect(ctx.destination)
  const b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate)
  let w=b.getChannelData(0);for(let i=0;i<w.length;i++)w[i]=Math.random()*2-1
  let n=ctx.createBufferSource(),filter=ctx.createBiquadFilter();filter.type='bandpass';filter.frequency.value=1250;filter.Q.value=.57
  stream=ctx.createGain();stream.gain.value=0;n.buffer=b;n.loop=true;n.connect(filter).connect(stream).connect(bus);n.start()
 }
 return {
  get enabled(){return !muted&&ctx?.state==='running'},
  unlock(){try{init();if(!muted)ctx?.resume().catch(()=>{})}catch{}},
  toggle(){muted=this.enabled;this.unlock()},
  hit(e){
   if(!this.enabled)return
   if(e==='gong'){
    for(let [ratio,amp] of [[1,.21],[1.008,.076],[2.02,.07],[2.69,.052],[3.76,.042],[5.4,.023],[6.85,.016]])tone(293.66*ratio,5/Math.sqrt(ratio),amp)
   }else if(e==='tick'){tone(315,.21,.17,'triangle',.56);tone(721,.113,.075,'sine',.76)}
   else tone(920,.085,.055,'triangle',.43)
  },
  update(t,run){
   if(!ctx)return
   let time=ctx.currentTime
   out.gain.setTargetAtTime(run && !muted ? .58 : 0,time,.045)
   stream.gain.setTargetAtTime(t>3.6&&t<15.7 ? .04 : .007,time,.24)
   if(!run||!this.enabled)return
   let n=Math.floor(t/.57)
   if(n===beat)return
   beat=n
   let f=[293.66,440,493.88,0,587.33,493.88,440,0,329.63,0,220,293.66,0,0,220,0,293.66,329.63,440,659.26,0,587.33,440,0][n%24]
   if(n%4===0)tone([146.83,110,98,110][(n/4)%4],3.5,.066,'sine',1,.24)
   if(f&&!(t>24&&t<27.6)){
    tone(f,2.2,.071,'triangle',.998,.018);tone(f*2.004,1.65,.031)
   }
   if(t>3.6&&t<11.3)tone(620+Math.random()*200,.122,.032,'sine',1.84)
  }
 }
}
