import {strict as assert} from 'node:assert'
import {Engine,h,pitch,N,full} from '../src/physics.js'
import {physicsTime,duration} from '../src/camera.js'

function run(flow,seconds,dry=false){
  const e=new Engine()
  e.feed=flow
  if(dry){e.mass.fill(0);e.water=0}
  const seats=[],impacts=[]
  let previous=0,last=0
  for(let i=0;i<Math.round(seconds/h);i++){
    e.step()
    assert.ok(e.q>=previous && Number.isFinite(e.q))
    assert.ok(e.a>=-1e-9&&e.a<.57&&e.b>=-1e-9&&e.b<1.3)
    assert.ok(e.mass.every(m=>m>=0&&m<=full+1e-8))
    assert.ok(e.drops.length<512)
    for(const ev of e.events){
      if(ev.type==='tick'){
        assert.ok(Math.abs(e.q/pitch-last-1)<.003)
        last=e.ticks
        seats.push(e.time)
      }
      if(ev.type==='strike'){
        assert.ok(ev.power>1)
        impacts.push(e.ticks)
      }
    }
    e.events.length=0
    previous=e.q
  }
  return {e,seats,impacts}
}
const seconds=physicsTime(duration)
const normal=run(1,seconds)
const dry=run(0,seconds,true)
const slow=run(.65,seconds)
assert.equal(dry.e.q,0)
assert.equal(dry.e.hits,0)
assert.equal(normal.e.hits,2)
assert.ok(slow.e.ticks<normal.e.ticks)
assert.equal(normal.impacts[1]-normal.impacts[0],8)
assert.ok(normal.e.lastImpact>physicsTime(26)&&normal.e.lastImpact<physicsTime(26.7))
const periods=normal.seats.slice(1).map((n,i)=>n-normal.seats[i])
assert.ok(Math.max(...periods)-Math.min(...periods)<.05)
console.log('Simulation passed.',{steps:normal.e.ticks,period:[Math.min(...periods),Math.max(...periods)],strikesAt:normal.impacts,reducedFlowSteps:slow.e.ticks,drySteps:dry.e.ticks})
