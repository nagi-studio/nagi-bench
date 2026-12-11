import {chromium} from 'playwright-core'
const b=await chromium.launch({executablePath:'/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell',chromiumSandbox:false,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']})
let p=await b.newPage({viewport:{width:800,height:450}})
p.on('pageerror',console.log);p.on('console',m=>console.log(m.text()))
console.log('loading');await p.goto('file:///workspace/dist/index.html')
console.log('loaded');for(let t of process.argv.slice(2)){
 await p.evaluate(t=>window.inspectTime(+t),t)
 console.log(t);await p.screenshot({timeout:120000,path:'view'+t+'.jpg'})
}
await b.close()
