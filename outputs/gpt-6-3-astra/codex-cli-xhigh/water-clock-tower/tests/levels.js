// Render the whole mix into an OfflineAudioContext for peak and RMS checks.
// Samples remain in memory only.
import {chromium} from 'playwright-core'
import {readFile} from 'node:fs/promises'
import {Mechanism} from '../src/physics.js'
import {strict as assert} from 'node:assert'
const browser=await chromium.launch({executablePath:process.env.AGENTBENCH_BROWSER??'/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell',chromiumSandbox:false})
try{
  const page=await browser.newPage()
  const mod=await readFile('./src/audio.js','utf8')
  const sim=new Mechanism()
  sim.runUntil(37.00)
  const report=await page.evaluate(async({mod,events})=>{
    const {Sound}=await import('data:text/javascript;charset=utf-8,'+encodeURIComponent(mod))
    let time=0
    const offline=new OfflineAudioContext(1,48000*33,48000)
    const fake=new Proxy(offline,{get:(ctx,name)=>{
      if(name==='state')return 'running'
      if(name==='currentTime')return time
      if(typeof ctx[name]==='function')return ctx[name].bind(ctx)
      return ctx[name]
    }})
    window.AudioContext=function(){return fake}
    const sound=new Sound()
    sound.start(0,1)
    for(const e of events){
      time=e.t-5.00
      if(time>=0)sound.contact(e,time)
    }
    const out=(await offline.startRendering()).getChannelData(0)
    let peak=0,rms=0,diff=0
    for(let i=0;i<out.length;i++){
      peak=Math.max(peak,Math.abs(out[i]))
      rms+=out[i]**2
      if(i)diff=Math.max(diff,Math.abs(out[i]-out[i-1]))
    }
    return {peak,rms:Math.sqrt(rms/out.length),diff}
  },{mod,events:sim.events})
  console.log(report)
  assert(report.peak<.83 && report.peak>.04 && report.rms>.004 && report.diff<.18)
}finally{await browser.close()}
