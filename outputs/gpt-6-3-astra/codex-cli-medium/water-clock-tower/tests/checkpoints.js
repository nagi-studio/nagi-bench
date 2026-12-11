import {mkdir} from 'node:fs/promises';await mkdir('shots',{recursive:true})
import {chromium} from 'playwright-core'
let browser=await chromium.launch({chromiumSandbox:false,executablePath:'/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell',args:['--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']})
let page=await browser.newPage({viewport:{width:960,height:540}})
page.on('pageerror',e=>console.log(e.message));page.on('console',m=>console.log(m.text()))
await page.addInitScript(()=>{window.requestAnimationFrame=f=>window.nextFrame=f})
await page.goto('file://'+process.cwd()+'/dist/index.html')
for(let t of process.argv.slice(2)){
 let img=await page.evaluate(t=>{
 ui.setPointerCapture=()=>{}
 const c=document.createElement('canvas');c.width=960;c.height=540
 ui.onpointerdown({offsetX:(174+t/31.5*1192)*.6,offsetY:511,pointerId:0})
 for(let a of document.querySelectorAll('canvas'))c.getContext('2d').drawImage(a,0,0)
 return c.toDataURL('image/jpeg',.93).split(',')[1]
 },Number(t))
 await Bun.write('shots/v'+t+'.jpg',Buffer.from(img,'base64'))
 console.log(t)
}
await browser.close()
