import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
const browser=await chromium.launch({executablePath:process.env.AGENTBENCH_BROWSER??'/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell',chromiumSandbox:false,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']})
const width=+(process.env.W||1280)
const page=await browser.newPage({viewport:{width,height:width*9/16}})
page.on('console',m=>console.log('log',m.text()))
page.on('pageerror',m=>console.log('error',m))
page.on('requestfailed',r=>console.log('network',r.url()))
await page.addInitScript(()=>{window.requestAnimationFrame=(cb)=>0})
const out=process.env.OUT||'shots'
await mkdir(out,{recursive:true})
await page.goto('file://'+process.cwd()+'/dist/index.html',{timeout:120000})
for (let t of process.argv.slice(2)){
 const p=performance.now()
 await page.evaluate(t=>window.seekFrame(+t),t)
 await page.screenshot({timeout:120000,path:out+'/'+t+'.png'})
 console.log(t,Math.round(performance.now()-p))
}
await browser.close()
