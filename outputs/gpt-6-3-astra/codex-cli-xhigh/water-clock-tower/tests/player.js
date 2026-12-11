// Playback controls and local file sandbox. Run from the repository root.
import { chromium } from 'playwright-core'
import {strict as assert} from 'node:assert'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch({
  executablePath:process.env.AGENTBENCH_BROWSER??'/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell',
  chromiumSandbox:false,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage','--autoplay-policy=document-user-activation-required']
})
try{
  const page=await browser.newPage({viewport:{width:800,height:450},offline:true})
  const errors=[],requests=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('request',r=>requests.push(r.url()))
  const url=pathToFileURL(process.cwd()+'/dist/index.html').href
  await page.goto(url,{timeout:120000})
  await page.waitForFunction(()=>window.seekFrame!==undefined)
  console.log('Sound before gesture',await page.locator('#sound').getAttribute('title'))
  await page.keyboard.press('Space')
  const query=()=>page.evaluate(()=>[document.querySelector('#play').title,document.querySelector('#speed').textContent,document.querySelector('#sound').title,Number(document.querySelector('#seek').value)])
  assert.equal((await query())[0],'播放')
  await page.waitForFunction(()=>document.querySelector('#sound').title==='静音')
  await page.keyboard.press('m')
  assert.equal((await query())[2],'开启声音')
  await page.keyboard.press('m')
  await page.evaluate(()=>{
    document.querySelector('#speed').click()
    const field=document.querySelector('#seek')
    field.value='27.5';field.dispatchEvent(new Event('input'))
  })
  assert.deepEqual(await query(),['播放','0.5×','静音',27.5])
  await page.evaluate(()=>document.querySelector('#speed').click())
  await page.keyboard.press('Space')
  await page.waitForFunction(()=>document.querySelector('#play').title==='重播',null,{timeout:90000})
  assert.equal((await query())[3],32)
  await page.keyboard.press('Space')
  const after=await query()
  assert.equal(after[0],'暂停')
  assert(after[3]<7)
  await page.keyboard.press('Space')
  assert.deepEqual(requests,[url])
  assert.deepEqual(errors,[])
  console.log('Offline check passed. Pause, mute, speed, seek, play to end, replay.')
}finally{await browser.close()}
