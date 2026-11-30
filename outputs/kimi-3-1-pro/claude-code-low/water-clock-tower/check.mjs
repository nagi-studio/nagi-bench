import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.wasm':'application/wasm' };
const server = http.createServer((req,res)=>{
  const clean = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(root, clean === '/' ? 'index.html' : clean);
  fs.readFile(file,(err,data)=>{if(err){res.writeHead(404);res.end('404');}else{res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(data);}});
});
await new Promise(r=>server.listen(4179,'127.0.0.1',r));
const browser = await chromium.launch({ executablePath:'/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox:false, args:['--no-sandbox','--enable-unsafe-swiftshader'] });
const page = await browser.newPage({viewport:{width:1280,height:720}});
const errors=[];
page.on('pageerror',e=>errors.push(String(e)));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
await page.goto('http://127.0.0.1:4179');
await page.waitForFunction(()=>window.__waterClock,{timeout:60000});
await page.evaluate(()=>document.querySelector('#sound').click());
for(const target of [2,6,12,19,25,30]){
  await page.waitForFunction(t=>window.__waterClock.time>=t,target,{timeout:60000});
  await page.evaluate(()=>document.querySelector('#pause').click());
  const data=await page.evaluate(()=>{const w=window.__waterClock,p=w.physics;return {time:w.time,releaseCount:p.releaseCount,wheelAngle:p.angle(p.wheel),wheelVelocity:p.wheel.angvel(),dialAngle:p.angle(p.dial),armillaryAngle:p.angle(p.armillary,'y'),audio:!!window.AudioContext};});
  console.log(target,JSON.stringify(data));
  await page.screenshot({path:`preview-exact/t${String(target).padStart(2,'0')}.png`});
  await page.evaluate(()=>document.querySelector('#pause').click());
}
console.log('ERRORS',JSON.stringify(errors));
await browser.close();server.close();
