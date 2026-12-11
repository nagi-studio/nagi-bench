import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
const browser=await chromium.launch({executablePath:'/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell',chromiumSandbox:false,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']})
const w=Number(process.env.W)||1280
const p=await browser.newPage({viewport:{width:w,height:Math.round(w*9/16)}})
p.on('pageerror',m=>console.error(m))
p.on('console',m=>console.log(m.text()))
const dest=process.env.PREVIEW||'preview'
await mkdir(dest,{recursive:true})
const start=Date.now()
await p.goto('file://'+process.cwd()+'/dist/index.html'+(process.env.QUALITY?'?quality='+process.env.QUALITY:''),{timeout:100000})
console.log('loaded',Date.now()-start,await p.title())
for(let t of process.argv.slice(2)){
  await p.evaluate(t=>{
    if(document.querySelector('#play').getAttribute('aria-label')==='暂停')document.querySelector('#play').click()
    const range=document.querySelector('input')
    range.value=+t;range.dispatchEvent(new Event('input'))
  },t)
  await p.screenshot({path:dest+'/'+t+'.png',timeout:100000})
  console.log('shot',t,Date.now()-start)
}
await browser.close()
