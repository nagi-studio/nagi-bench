import {rng} from './art.js'
import {voiceCues} from './voice.js'
import {basementShots} from './ground.js'
import {shivers} from './orbit.js'
/** @type {import('@agentbench/cinematic-player').SoundCue[]} */
export const soundCues=[]
function cue(sound,start,end,gain=1,sustain=false,group='foley',param=0){
  soundCues.push({id:'S'+(soundCues.length+1)+'-'+sound,kind:'sound',sound,group,start,end,gain,sustain,param})
}
const bed=(name,a,b,k=1)=>cue(name,a,b,k,true,'air')
const fx=(name,a,len,k=1,pan=0)=>cue(name,a,a+len,k,false,'foley',pan)
const glass=(t,key,len,gain)=>cue('porcelain',t,t+len,gain,false,'score',key)
const chord=(a,b,tones,gain)=>cue('bow',a,b,gain,true,'score',tones)
// The cadence never quite lands on its tonic until the photo is developed.
chord(0,8.31,[36.71,73.42,110.24,164.81,220],.93)
glass(.37,587.33,6.77,.66);glass(2.81,440,5.34,.66);glass(5.59,329.63,4.99,.59)
bed('wind',11.68,17.59,1.16)
for(let i=0;i<8;i++)fx('step',12.23+i*.553,.53,1-i*.049,i%2?-.19:.08)
fx('timber',16.21,1.39,.75,-.25)
bed('room',16.73,72.44,1.14)
fx('slide',17.06,1.45,.63,-.21)
fx('china',18.37,1.4,.9,-.27)
for(let t=19.3;t<71;t+=1.06)fx('tick',t,.227,.32,.39)
chord(20.32,35.7,[97.999,146.83,246.94],.38)
glass(31.96,293.66,5.47,.37);glass(35.42,440,4.73,.26)
fx('china',38.38,.89,.41,-.36)
fx('cloth',38.66,1.39,.49,-.37)
fx('china',43.94,1.39,.63,-.37)
fx('slide',46.89,1.89,1,.38);fx('timber',48.55,.7,.72,-.01)
fx('stone',52.77,1.2,.78,.28)
chord(49,61.4,[55,82.41,110.1,146.83],.5)
glass(55.64,220,5.54,.56)
chord(61.36,76,[54.99,82.41,110,164.81,233.08],.54)
glass(68,293.66,5.66,.52)
bed('plant',71.86,82.1);fx('switch',74.59,.83,.86)
bed('mill',74.64,82.05)
bed('auditorium',81.73,91.1)
fx('cloth',85.58,.88,.43)
chord(87.6,95.51,[36.71,55,73.43,155.56],.81)
bed('hum',90.93,103.6)
fx('mechanical',91.57,.86,.77,-.28)
fx('mechanical',92.01,.73,.65,.17)
fx('cloth',92.24,1.91,.77)
for(const t of basementShots){
  fx('report',t,2.67,.9)
  fx('fabric',t+.049,.64,.83,.24)
}
bed('ringing',97.18,104.62)
chord(103.35,119.68,[36.71,73.42,110.23,164.81,185],1.08)
glass(105.74,587.33,7.75,.5);glass(110.84,440,6.73,.39)
for(const [a,b,k] of [[7.84,11.92,.6],[111.59,124.15,1],[124,136.2,.54],[135.93,157.18,.65],[157.16,170.48,1],[179.09,185.6,.61],[186.27,202,.81],[202.12,214.48,.93]])bed('suit',a,b,k)
for(const t of [112,116.68,120.82,124.17,128.21,132.41,137,141.1,146.41,151.13,155.34,159.57,163.31,179.65,188,190.86,193.45,196,199.26,202.38,206.62,211.22]){
  const rapid=t>186&&t<201
  fx('valve',t,rapid?2.16:3.75,rapid?1.1:t>124&&t<157?.47:.82)
}
fx('hatchTone',126.19,.68,.85)
bed('valveMotor',126.72,129.79,.72)
for(const t of [129.96,132.2,135.79,138.94])fx('gas',t,1.67,.39,-.33)
chord(125,142.15,[49,73.42,146.83],.55)
chord(140.83,157.73,[41.2,82.41,123.47,185,293.66],.51)
for(const t of [143.13,144.62,145.21])fx('switch',t,.59,.39,-.36)
chord(154.46,167.16,[36.71,55,77.78,110,155.56],.89)
for(let i=0;i<11;i++)fx('beat',157.3+i*1.124-i*i*.017,.77,.79+i*.055)
fx('cloth',162,1.66,.63)
fx('mechanical',164.69,.88,.37,-.4)
// Only the subjective helmet close-up carries vibration. The distant flashes have no events.
for(const t of shivers)fx('bone',t,Math.min(.31,170.49-t),.89)
glass(174.91,329.63,4.95,.46)
for(let i=0;i<3;i++)fx('tick',182.94+i*.96,.23,.44)
fx('shutter',185.56,.418,1)
fx('stress',186.39,.88,.89,-.31)
bed('loss',186.42,189.95,.93)
bed('alarm',187.48,201.94,.74)
for(const t of [191.42,193.08,194.93,197.62,198.91])fx('gas',t,1.93,.61,t%1-.5)
fx('switch',202.015,.42,.34)
fx('gas',207.46,3.21,.68,.14)
chord(203.89,219.6,[36.71,73.42,110,146.83,220],.72)
glass(207.46,587.33,6.6,.43);glass(211.62,440,7.51,.36)
bed('room',221.52,227.44,.87)
fx('china',222.27,1.61,.45,.27)
fx('tick',223.69,.36,.49,.39)
fx('tick',224.75,.36,.38,.39)
fx('shutter',225.94,.44,.49)
chord(225.74,239.87,[49,73.42,110,146.83,196,293.66],.74)
glass(227.65,293.66,6.42,.55);glass(230.87,220,7.17,.49);glass(234.39,146.83,5.61,.92)
for(const c of voiceCues){
  if(c.kind!=='radio'&&c.kind!=='broadcast')continue
  const volume=c.speaker==='街边广播'?.27:c.kind==='broadcast'?.43:.76
  fx('comm',c.start-.114,.305,volume)
  bed('carrier',c.start-.025,c.end+.018,volume)
  fx('comm',c.end-.04,.19,.43*volume)
}
const buffers=new WeakMap()
function grain(ac){
  if(buffers.has(ac))return buffers.get(ac)
  const b=ac.createBuffer(2,ac.sampleRate*3,ac.sampleRate),random=rng(70511)
  for(let j=0;j<2;j++){
    const chan=b.getChannelData(j)
    for(let k=0;k<chan.length;k++)chan[k]=random()*2-1
  }
  buffers.set(ac,b);return b
}
function synth({audioContext:ac,output,offset,cue}){
  const t0=ac.currentTime+.004, span=cue.end-cue.start, dur=span-offset
  if(dur<.009)return
  const active=[]
  const random=rng(5031+Math.round(cue.start*3099))
  const p=typeof cue.param==='number'&&Math.abs(cue.param)<=1?cue.param:0
  // Each recipe specifies its own envelope. Offset preserves sustained sound across cuts and seeking.
  function source(node,start,length,level,attack,hold,pan,filter){
    const skipped=Math.max(0,offset-start),life=Math.min(dur,Math.max(0,length-skipped))
    const end=Math.min(t0+dur,t0+start-offset+length)
    const at=t0+Math.max(0,start-offset)
    if(end-at<.003||life<.002)return
    const g=ac.createGain(),vol=g.gain
    const peak=Math.min(end-.001,at+Math.max(.001,attack-skipped))
    const release=Math.max(peak,Math.min(hold+start+t0-offset,end-.001))
    const amp=Math.max(.00011,level*(skipped>hold?Math.exp(-6*(skipped-hold)/(length-hold)):1))
    vol.setValueAtTime(.00001,at)
    vol.linearRampToValueAtTime(amp,peak)
    vol.setValueAtTime(amp,release)
    if(hold>attack+.1)vol.linearRampToValueAtTime(0,end)
    else vol.exponentialRampToValueAtTime(.00001,end)
    if(filter)node.connect(filter).connect(g)
    else node.connect(g)
    if(pan!==0){
      const stereo=ac.createStereoPanner();stereo.pan.value=pan;g.connect(stereo).connect(output)
    }else g.connect(output)
    if(node.buffer)node.start(at,(skipped+random()*2.9)%3)
    else node.start(at)
    node.stop(end+.002);active.push(node)
    return {at,end}
  }
  function tone(freq,level,len=dur,attack=.006,hold=attack,start=0,to=freq,pan=p,type='sine'){
    const osc=ac.createOscillator()
    osc.type=type
    const life=source(osc,start,len,level,attack,hold,pan)
    if(life){
      osc.frequency.setValueAtTime(freq,life.at)
      if(to!==freq)osc.frequency.exponentialRampToValueAtTime(to,life.end)
    }
    return osc
  }
  function noise(freq,level,len=dur,attack=.008,hold=attack,start=0,to=freq,q=.72,pan=p,mode='bandpass'){
    const n=ac.createBufferSource();n.buffer=grain(ac);n.loop=true
    const filter=ac.createBiquadFilter()
    filter.type=mode;filter.Q.value=q
    const life=source(n,start,len,level,attack,hold,pan,filter)
    if(life){
      filter.frequency.setValueAtTime(freq,life.at)
      if(to!==freq)filter.frequency.exponentialRampToValueAtTime(to,life.end)
    }
    return filter
  }
  function mod(parameter,hz,range,kind='sine'){
    const l=ac.createOscillator(),g=ac.createGain()
    l.frequency.value=hz;l.type=kind;g.gain.value=range;l.connect(g).connect(parameter)
    l.start(t0);l.stop(t0+dur);active.push(l)
  }
  function click(x,k,at=0,pan=p){
    tone(x,k*.074,.095,.001,.002,at,x*.64,pan,'triangle')
    noise(x*2.8,k*.163,.071,.001,.003,at,x,.76,pan)
  }
  const drone=(hz,k,fade=.5,pan=p)=>tone(hz,k,span,Math.min(fade,span*.32),Math.max(span*.56,span-fade),0,hz,pan)
  const air=(hz,k,q=.74,pan=p)=>noise(hz,k,span,Math.min(.28,span*.2),span*.79,0,hz,q,pan)
  switch(cue.sound){
    case 'porcelain':{
      const f=cue.param
      for(const [mul,g,k] of [[1,.067,1],[1.003,.022,.83],[2.007,.021,.71],[3.014,.013,.43],[4.51,.009,.32],[6.08,.005,.18]]){
        tone(f*mul,g,span*k,.018,.041,0,f*mul*.999,random()-.5)
      }
      noise(f*4,.022,.13,.002,.013)
      tone(f*.5,.024,span*.89,.06,.21,.038)
      tone(f,.012,span*.91,.16,.47,.17,f*.999,.54)
      break
    }
    case 'bow':
      cue.param.forEach((f,i)=>{
        const k=.064/(1+i*.39)
        const pan=(i%2?.54:-.48)*Math.min(1,f/135)
        const osc=tone(f,k,span,span*(.18+.12*random()),span*.69,0,f,pan)
        mod(osc.frequency,.154+i*.093,.0017*f)
        tone(f*1.0026,k*.61,span*.975,span*.38,span*.72,0,f*1.0011,-pan)
        tone(f*2.003,k*.17,span,span*.41,span*.64,0,f*2,-pan,'triangle')
      })
      air(486,.024,1.9)
      break
    case 'wind':
      mod(air(418,.149,1.07,-.42).frequency,.17,186)
      air(196,.175,.82,.53);air(982,.041)
      tone(628,.005,4,1.87,2.14,.16,477,-.43)
      break
    case 'step':
      noise(976,.133,.349,.008,.021,0,290)
      noise(3817,.07,.29,.008,.062,.016,2026,1.3)
      tone(122,.092,.213,.004,.009,0,48)
      click(317,.35,.097)
      break
    case 'room':
      air(331,.066);air(1321,.015,1.3,.47);drone(98,.009)
      mod(air(124,.058,.82,-.44).frequency,.072,39)
      break
    case 'tick':
      click(924,.53);tone(1307,.014,.068,.001)
      break
    case 'china':
      click(1103,.79)
      for(const [f,k] of [[1234,.041],[2077,.032],[3741,.014],[4430,.008]])tone(f,k,.4+random()*.64,.002)
      tone(576,.016,.23,.002,.006,.069);noise(199,.16,.29,.006)
      break
    case 'timber':
      noise(280,.26,.53,.01,.022,0,119)
      tone(143,.078,.64,.004,.015,0,102)
      tone(82,.074,.76,.002,.017);click(419,.68,.081)
      break
    case 'slide':
      mod(noise(456,.19,span,.26,span*.57,0,188).frequency,14.4,55)
      noise(1174,.053,span,.2,span*.61,0,638)
      break
    case 'cloth':
      noise(751,.094,span,.27,span*.49,0,452)
      noise(1960,.043,span*.62,.1,.24,span*.21,992)
      break
    case 'stone':
      click(641,.83);click(1115,.36,.081)
      tone(308,.072,.33,.004,.01);noise(356,.124,.44,.005)
      break
    case 'plant':
      drone(50,.047);drone(149.7,.017);air(128,.214);air(1227,.058)
      mod(air(413,.071,3,-.21).frequency,.62,37)
      break
    case 'switch':
      click(341,.71);click(557,.67,.054)
      tone(1244,.021,.19,.004,.05,.06)
      break
    case 'mill':{
      tone(64,.071,span,.45,span*.83,0,157)
      const osc=tone(187,.047,span,1.23,span*.88,0,620,-.32,'triangle')
      mod(osc.frequency,8.57,8)
      mod(noise(867,.19,span,.81,span*.84,0,2452,2,.23).frequency,4.63,229)
      noise(3865,.091,span-1.25,.28,span-1.83,1.25,3003)
      for(let i=0;i<56;i++)click(1300+random()*1500,random()*.32,1.35+random()*(span-1.41),random()*.9-.45)
      break
    }
    case 'auditorium':
      air(427,.062);air(1599,.019,1.8);drone(59.7,.012)
      break
    case 'hum':
      drone(49.96,.049);drone(100.04,.017);drone(150,.01)
      mod(air(1261,.031,3.31,.55).frequency,49.98,266);air(119,.161)
      break
    case 'mechanical':
      for(const [a,b,c] of [[0,513,.86],[.042,338,.53],[.076,721,1],[.217,489,1.12]]){
        click(b,c,a)
        tone(2.73*b,.028*c,.235,.002,.003,a)
      }
      noise(2256,.127,.23,.018,.048,.059,790)
      tone(215,.052,.214,.002,.006,.216,104)
      break
    case 'report':
      // Broadband transient, descending pressure wave and a stereo field of early wall returns.
      noise(4096,.53,.122,.001,.003,0,612,.65)
      noise(801,.59,.33,.001,.014,0,240)
      tone(161,.31,.345,.001,.008,.003,39)
      tone(74,.139,.51,.003,.009,.014,41)
      for(const [at,pos,k] of [[.019,-.77,.59],[.031,.76,.55],[.047,-.34,.43],[.078,.59,.37],[.107,-.74,.28],[.157,.42,.2],[.222,-.31,.15],[.287,.53,.13]]){
        noise(1765,k*.49,.204,.001,.009,at,382,.57,pos)
        tone(178,k*.129,.218,.002,.005,at,69,pos)
      }
      for(let i=0;i<6;i++){
        const f=[62,104.1,155,233,324,498][i]
        tone(f,.034/(1+i*.29),2.24-random()*.49,.056,.084,.035,f*.996,random()*1.5-.75)
      }
      noise(860,.33,1.98,.039,.082,.052,138,.47,-.42)
      noise(1440,.16,1.56,.056,.09,.07,190,.61,.64)
      break
    case 'fabric':
      click(740,.74);noise(409,.43,.39,.002,.021,0,128);tone(137,.102,.31,.006,.016,0,77)
      break
    case 'ringing':
      tone(2620,.019,span,.32,1.46,0,2520,-.19)
      tone(3682,.006,span,.22,1.5,0,3690,.23)
      air(196,.118)
      break
    case 'comm':
      noise(1924,.136,.12,.003,.017,0,3156,2.27)
      tone(1162,.022,.077,.003,.039,.033)
      click(411,.37,.014)
      break
    case 'carrier':
      air(2610,.022,1.9);air(784,.026);drone(172,.005,.16)
      break
    case 'suit':
      drone(67.6,.022);drone(175,.011);air(296,.084);air(630,.021,2.8)
      break
    case 'valve':
      // Only air and the mechanical regulator, no vocal tract or speech.
      click(265,.29)
      noise(546,.143,span*.46,.46,.68,0,946,1.04,-.19)
      noise(1660,.053,span*.39,.3,.58,.04,1261,1.25,.31)
      noise(476,.193,span*.55,.34,.57,span*.43,216,.71,.22)
      noise(1144,.051,span*.51,.43,.59,span*.44,569,1.22,-.21)
      break
    case 'hatchTone':
      tone(659,.047,.21,.009,.12);tone(988,.034,.4,.01,.13,.174)
      break
    case 'valveMotor':
      drone(72,.061);noise(330,.158,span,.69,2.01,0,186)
      tone(179,.027,span,.38,1.88,.01,81,.29,'triangle')
      click(346,.61,2.83)
      break
    case 'gas':
      noise(352,.194,span,.133,span*.52,0,211)
      noise(1648,.073,span,.07,span*.43,.022,682,1.12)
      tone(95,.055,span,.17,span*.46,0,71)
      break
    case 'beat':
      tone(69,.104,.24,.016,.028,0,34)
      tone(78,.061,.25,.013,.023,.167,45);noise(143,.095,.21,.014)
      break
    case 'bone':
      tone(104,.166,.198,.006,.014,0,34)
      noise(157,.279,.212,.004,.018,0,66,1.18)
      tone(196,.027,.083,.002,.004,.024,114)
      break
    case 'shutter':
      click(576,.94);click(361,1,.071);click(982,.71,.125)
      noise(2513,.118,.173,.003,.02,.007,406)
      tone(196,.064,.33,.012,.026,.091,110)
      break
    case 'stress':
      for(let j=0;j<17;j++)click(612+random()*3100,.16+random()*.58,random()*.36,random()*1.48-.74)
      tone(117,.112,.58,.014,.022,0,48)
      break
    case 'loss':
      noise(3840,.179,span,.029,.21,0,1510,.91)
      noise(642,.259,span,.036,.15,.019,149,.85)
      break
    case 'alarm':
      for(let j=0;j<11;j++)for(let k=0;k<2;k++){
        const at=1.33*j+k*.221
        tone(k?749:588,.046,.266,.011,.113,at)
        tone(k?1498:1176,.008,.225,.009,.083,at)
      }
      air(911,.063)
      break
  }
  return {stop(){for(const n of active){try{n.stop()}catch{}n.disconnect()}}}
}
export function designSound(bus,player){
  for(const sound of new Set(soundCues.map(c=>c.sound)))bus.define(sound,ctx=>{
    // A forward scrub can cross many one-shots at once. Let the bus resume only its active beds.
    if(!player.isPlaying||ctx.offset===0&&player.currentTime-ctx.cue.start>.26)return
    return synth(ctx)
  })
}
