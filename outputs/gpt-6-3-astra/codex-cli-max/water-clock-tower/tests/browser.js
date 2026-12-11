import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
const launch=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']
if(!process.env.BLOCK)launch.push('--autoplay-policy=no-user-gesture-required')
const browser=await chromium.launch({executablePath:'/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell',chromiumSandbox:false,args:launch})
const w=Number(process.env.W)||1280
const p=await browser.newPage({viewport:{width:w,height:Math.round(w*9/16)},offline:true})
const errors=[]
p.on('pageerror',m=>{errors.push(m);console.error(m)})
p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
p.on('console',m=>console.log(m.text()))
await p.addInitScript(()=>{
  window.framesObserved=[]
  const connect=AudioNode.prototype.connect
  AudioNode.prototype.connect=function(...args){
    if(args[0]===this.context.destination){
      const a=this.context.createAnalyser();a.fftSize=4096
      connect.call(this,a)
      window.audioProbe=a
    }
    return connect.apply(this,args)
  }
  window.record=function(){
    const a=window.audioProbe
    const data=new Float32Array(a.fftSize)
    a.getFloatTimeDomainData(data)
    return [a.context.state,Math.max(...data.map(Math.abs)).toFixed(3)]
  }
  const clear=CanvasRenderingContext2D.prototype.clearRect
  CanvasRenderingContext2D.prototype.clearRect=function(...args){
    const el=document.querySelector('#scrub')
    if(this.canvas.id==='captions'&&el){
      const entry=[el.value,(performance.now()*.001).toFixed(2)]
      if(window.audioProbe)entry.push(...window.record())
      framesObserved.push(entry)
    }
    return clear.apply(this,args)
  }
})
const start=Date.now()
await p.goto('file://'+(process.env.FILE||process.cwd()+'/dist/index.html'),{timeout:100000})
console.log('loaded',Date.now()-start,await p.evaluate(()=>window.record()))
if(process.env.BLOCK){
  await p.evaluate(()=>document.querySelector('#play').click())
  console.log('paused',await p.evaluate(()=>[document.querySelector('#play').title,document.querySelector('#unlock').hidden,window.record()]))
  await p.keyboard.press('KeyM')
  await p.waitForTimeout(700)
  console.log('enabled',await p.evaluate(()=>[document.querySelector('#audio').title,document.querySelector('#unlock').hidden,window.record()]))
  await p.keyboard.press('ArrowRight')
  await p.keyboard.press('Space')
  await p.waitForTimeout(1200)
  console.log('resumed',await p.evaluate(()=>[document.querySelector('#play').title,document.querySelector('#time').textContent,window.record()]))
  await p.keyboard.press('KeyM')
  await p.waitForTimeout(650)
  console.log('muted',await p.evaluate(()=>[document.querySelector('#audio').title,window.record()]))
  await p.keyboard.press('r')
  console.log('restarted',await p.evaluate(()=>[document.querySelector('#time').textContent,window.record()]))
}else{
  await p.waitForFunction(()=>document.querySelector('#play').getAttribute('aria-label')==='重播',undefined,{timeout:100000})
}
const frames=await p.evaluate(()=>framesObserved)
console.log('total ms',Date.now()-start,'frames',frames.length)
console.log(frames.filter((_,i)=>i%Math.max(1,Math.floor(frames.length/40))===0))
await browser.close()
assert.equal(errors.length,0)
