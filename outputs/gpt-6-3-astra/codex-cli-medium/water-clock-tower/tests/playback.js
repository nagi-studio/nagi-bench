import {mkdir} from 'node:fs/promises';await mkdir('shots',{recursive:true})
import {chromium} from 'playwright-core'
let browser=await chromium.launch({chromiumSandbox:false,executablePath:'/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell',args:['--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']})
let page=await browser.newPage({viewport:{width:960,height:540}})
page.on('pageerror',e=>console.log(e.message));page.on('console',m=>console.log(m.text()))
page.on('request', r=>console.log(r.url()))
await page.addInitScript(()=>{
 let peak=0,frames=0
 const connect=AudioNode.prototype.connect
 AudioNode.prototype.connect=function(dst,...params){
  if(dst===this.context.destination){
   let analyser=this.context.createAnalyser()
   let values=new Float32Array(4096);analyser.fftSize=4096
   connect.call(this,analyser)
   setInterval(()=>{analyser.getFloatTimeDomainData(values);for(let v of values)peak=Math.max(peak,Math.abs(v))},65)
  }
  return connect.call(this,dst,...params)
 }
 let origin=performance.now(),stage=''
 let txt=CanvasRenderingContext2D.prototype.fillText
 CanvasRenderingContext2D.prototype.fillText=function(t,...args){
  if(this.font.includes('76px')||this.font.includes('100px')||this.font.includes('101px')){
   if(t!==stage){console.log(t,performance.now()-origin,frames,peak);stage=t}
   frames++
  }
  if(t==='0:31')window.finished=true
  return txt.call(this,t,...args)
 }
 window.stats=()=>({peak,frames})
})
await page.goto('file://'+process.cwd()+'/dist/index.html',{timeout:120000})
await page.waitForFunction(()=>window.finished,null,{timeout:170000,polling:500})
await page.waitForTimeout(1100)
console.log(await page.evaluate(()=>window.stats()))
await page.screenshot({path:'shots/end.jpg',timeout:120000})
await page.mouse.click(50,511)
await page.waitForTimeout(1000)
await page.keyboard.press('Space')
await page.screenshot({path:'shots/replay.jpg',timeout:120000})
await browser.close()
