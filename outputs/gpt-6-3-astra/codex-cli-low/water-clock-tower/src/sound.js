const ctx=new AudioContext(),out=ctx.createGain()
out.gain.value=.48;out.connect(ctx.destination)
let muted=false,beat=-1
function display(){document.querySelector('#sound').textContent=muted||ctx.state!=='running'?'♩ 开启声音':'♩ 声音开'}
display();ctx.onstatechange=display
window.addEventListener('pointerdown',e=>{if(e.target.id!=='sound')ctx.resume()})
function note(f,d,v,type='sine'){
 if(ctx.state!=='running')return
 let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
 o.type=type;o.frequency.value=f;o.connect(g);g.connect(out)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.start();o.stop(t+d+.02)
}
export const audio={
toggle(){if(ctx.state!=='running'){ctx.resume();muted=false}else muted=!muted;out.gain.setTargetAtTime(muted?0:.48,ctx.currentTime,.025);display()},
music(t){let k=Math.floor(t*2);if(beat===k)return;beat=k
 let f=[293.66,440,587,659,880,740,587,440,392,440,587,740,659,587,440,330][k%16]
 if(k%4!==3)note(f,1.36,.078,'triangle')
 if(k%4===0)note([147,110,98,110][k/4%4],3,.13)
 if(t>3&&t<17)note(1200+Math.random()*450,.14,.042)
},
fx(e){if(e==='bell')[220,443,664,948,1291,1780].forEach((f,i)=>note(f,4-i*.6,.30/(1+i*.65)))
 else {note(680,.11,.14,'triangle');note(310,.17,.16)}}
}
