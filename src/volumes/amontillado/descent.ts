import { brass, bronze, gilt, paint, tone } from '../../furniture/finishes'
import { front, model, radial } from '../../furniture/workshop'
import { type Duet, path } from './direction'
import type { Pair } from './light'
import { stairPath } from './palazzo'
import { ease, hold, mix, peak, ramp, turn } from './phrasing'
import { type Player, vec } from './players'

const { sin, cos, PI, atan2 } = Math
const upright = vec(0,1,0)

// A latch-key, a warded key and a small watch key: the servant at the
// door would ordinarily have relieved him of these.
function houseKeys() {
  return model('Palazzo · keys of the house',m=>{
    const steel = paint('metal',0x676661)
    m.at([0,0,0],front,()=>m.hoop(brass,[0,0,0],.036,.0021,61,9))
    for (let i=0;i<3;i++) {
      const k=i-1, r=i===2?.011:.017, len=[.103,.088,.051][i]
      const cut = [steel,bronze,gilt][i]
      m.at([k*.023,-.042+.007*k*k,i*.006],[.091*k,.64*k,.264*k],()=>{
        m.at([0,0,0],front,()=>{
          m.hoop(cut,[0,0,0],r,.0025,29,8)
          radial(6,a=>m.bead(tone(cut,1.38),[r*cos(a),0,r*sin(a)],.0028,9,6))
        })
        m.turn(cut,[0,-len,0],[[0,.004],[.007,.004],[.008,.003],[len-r-.008,.003],
          [len-r-.005,.005],[len-r-.001,.005],[len-r,.003]],16)
        for (const [j,w] of [7,10,8,4,12].entries())
          m.block(cut,[w*.0005,.014+j*.004-len,0],[w*.001,.0037,.0038],.00043)
        for(const y of [r+.008,r+.011,len-.011]) m.hoop(brass,[0,-y,0],.0038,.00071,17)
      })
    }
  })
}

/** Sample by the length along the fan of winders, not by the angle swept
 * about the well. The actors and the observer share the same height field. */
function stairs(a:Player, u:number, gait:number, turnBack:number, arrival:number) {
  const plan = (q:number):[number,number,number]=>{
    const [x,z] = stairPath(q)
    const [x0,z0] = stairPath(q-.017), [x1,z1] = stairPath(q+.017)
    const facing = atan2(x1-x0,z1-z0)
    const end = a.fort ? .37 : -2.49
    const dx = (a.fort ? .284 : -.284)*arrival
    return [x+dx,z,turn(facing,end,arrival)]
  }
  a.place(...plan(u))
  // A half-turn at the well: looking back with the light, without
  // sending the whole body backwards down the stair.
  a.pivot.rotation.y += turnBack*.83
  a.stride(21.817*u,gait)
  if (gait>.02) a.footfalls(u,67,plan,true)
  const [lookX,lookZ] = stairPath(u+.074)
  const [previousX,previousZ] = stairPath(u-.056)
  const tread = vec(lookX,a.s.heightAt(lookX,lookZ)+.72,lookZ)
    .lerp(vec(previousX,a.s.heightAt(previousX,previousZ)+1.53,previousZ),turnBack)
  a.concentrate(tread,gait*(1-arrival))
  a.mood.bend += .092*gait
  a.mood.nod += .163*gait+.031*sin(a.steps*12.566)
}

export function descent(r:Duet, torches:Pair) {
  const {s,m,f} = r
  s.view(.31,2.678,-.031,-.164,1.328)
  r.follow(m,f)
  const keys = houseKeys()
  s.live.add(keys)
  const home = r.cue(24,'Listen for the servant who ought to take the keys.')
  const gone = r.word(24,'absconded','Montresor extends the ring into thin air.')
  const merry = r.word(24,'merry','Fortunato looks back towards the music.')
  const told = r.word(24,'told them','The master draws back his hand. His guest misses the little smile.')
  const dawn = r.word(24,'morning','Check the room beyond the open door.')
  const orders = r.word(24,'explicit orders','Count the keys back into his own palm.')
  const sure = r.word(24,'sufficient','He pockets them under the cloak.')
  const vanish = r.word(24,'disappearance','Both turn to the light left burning.')
  const back = r.word(24,'back was turned','Step under the two iron sockets.')
  const take = r.cue(25,'Reach with both hands for the flambeaux.')
  const first = r.word(25,'sconces','Lift the left shaft from its cup.')
  const other = r.word(25,'two flambeaux','Draw the second clear of the wall.')
  const give = r.word(25,'giving','Turn on the heel and offer the lower grip.')
  const receive = r.word(25,'Fortunato','Let go only after the guest closes his fingers.')
  const bow = r.word(25,'bowed','Sweep the right hand low and bow.')
  const suites = r.word(25,'several','Enter the first apartment.')
  const rooms = r.word(25,'rooms','Raise the flame; shadows run across the next doorway.')
  const arch = r.word(25,'archway','Lead him through the arch, heads lowered.')
  const stair = r.word(25,'passed down','Test the first damp tread with the ball of a foot.')
  const wind = r.word(25,'winding staircase','Wind round the central well; Fortunato lags a few steps.')
  const warn = r.word(25,'requesting','Half-turn with a warning hand.')
  const caution = r.word(25,'cautious','Fortunato checks his fall against the rail.')
  const follow = r.word(25,'followed','Resume the descent, the light advancing first.')
  const foot = r.word(25,'foot of the descent','Leave the last shallow riser.')
  const earth = r.word(25,'stood together','Stand aside for Fortunato on the landing.')
  const still = r.word(25,'damp ground','Lower both lights to the water on the paving.')
  const vault = r.word(25,'catacombs','Look past the torches into the opening.')

  r.block((p,t)=>{
    m.route(p,[home,-.56,.1,1.22],[gone,-.521,.164,.12],[told,-.531,.21,1.156],
      [dawn,-.587,.194,2.86],[orders,-.587,.21,2.76],[sure,-.542,.185,2.375],
      [vanish,-.838,.096,-2.742],[back,-.942,-.055,-PI],[first,-.942,-.055,-PI],
      [other,-.934,.015,2.859],[give,-.617,.16,1.32],[receive,-.483,.213,1.263],
      [bow,-.346,.051,1.39],[suites,0,-.36,PI])
    f.route(p,[home,.66,.48,-1.27],[merry,.669,.492,.39],[dawn,.724,.593,-.87],
      [orders,.74,.631,-1.68],[back,.497,.54,-1.95],[other,.463,.35,-1.876],
      [give,.35,.211,-1.43],[receive,.335,.163,-1.567],[bow,.28,.412,-2.04],
      [suites,.171,.672,-2.834],[suites+.037,0,-.36,-PI])
    if (p>=suites) {
      const step = ramp(p,suites,earth)
      const u = step*.91+.09*ease(step,0,1)
      const turnBack = peak(p,warn,caution,follow)
      stairs(m,u,hold(p,suites,suites+.025,foot,earth),turnBack,ease(p,foot,still))
      if (p>=suites+.037) {
        const lag = ramp(p,suites+.037,still)
        const v = .944*(lag*.91+.09*ease(lag,0,1))-.024*turnBack
        stairs(f,v,hold(p,suites+.037,suites+.059,earth,still),0,ease(p,earth,vault))
        f.mood.swing -= .67*turnBack
        f.mood.lean += .141*turnBack
        f.mood.jaw = .163*turnBack
        m.mood.brow += .41*turnBack
      }
    } else {
      m.watch(home,told,vec(-2.14,1.6,2.87))
      f.watch(merry,orders,vec(2,1.6,2.451))
      m.watch(told,orders,vec(0,1.7,-6.7))
      m.watch(orders,vanish,m.local(-.14,1.129,.304))
      for (const a of [m,f]) a.watch(vanish,give,vec(-.94,1.618,-.48))
      m.mood.smile = .05+.317*peak(p,merry,told,orders)
      m.mood.nod = .31*peak(p,orders,sure,vanish)+.44*peak(p,receive,bow,suites)
      m.mood.bend = .338*peak(p,receive,bow,suites)
      m.mood.cloak -= .36*peak(p,orders,sure,vanish)
      f.mood.nod = -.134*peak(p,gone,merry,dawn)+.196*peak(p,give,receive,bow)
      f.mood.tilt = .138*sin(t*2.4)*peak(p,sure,back,take)
    }
    const gaze = ease(p,still,vault)
    const landing = vec(4.14,m.s.heightAt(m.x,m.z)+mix(.12,1.35,gaze),-6.32+1.6*gaze)
    for (const a of [m,f]) a.watch(still,Infinity,landing)
    m.mood.nod += .198*peak(p,rooms,arch,stair)
    f.mood.nod += .227*peak(p,arch,stair,wind)
  })
  r.contact((p,t)=>{
    const open = path(p,[home,m.local(-.132,1.034,.22)],[gone,m.local(-.36,1.142,.476)],
      [told,m.local(-.23,1.146,.413)],[orders,m.local(-.064,1.238,.296)],[sure,m.local(.121,1.103,.096)])
    const ring = m.hand('right',open,1-ease(p,sure,vanish),.54)
    keys.visible = p<sure
    if (keys.visible) {
      keys.position.copy(ring)
      keys.rotation.set(.14*sin(t*7),m.yaw+.21*cos(t*4),.165*cos(t*6))
      m.hand('left',open.clone().add(vec(.047,-.041,.011)),peak(p,dawn,orders,sure),.32)
    }
    if (p<give) {
      const lift = ease(p,first,other), free = ease(p,other,give)
      const a = vec(-1.12-.024*lift,1.28+.162*lift,-.48+.38*free)
      const b = vec(-.74+.355*free,1.28+.156*free,-.48+.394*free)
      const left = m.hand('left',a,ease(p,back,take))
      const right = m.hand('right',b,ease(p,take,first))
      torches.m.set(p<first ? a : left,upright,1)
      torches.f.set(p<other ? b : right,upright,1)
      return
    }
    const low = ease(p,earth,still)
    const drawUp = ease(p,give,receive)
    if (drawUp<1) {
      const walk = torches.m.carriage(m,t)
      const firstGrip = vec(-1.144,1.442,-.1).lerp(walk.grip,drawUp)
      const hand = m.hand('left',firstGrip,1,mix(.91,.97,drawUp),mix(.91,.82,drawUp))
      torches.m.set(hand,upright.clone().lerp(walk.axis,drawUp),1,drawUp*walk.wind)
    } else torches.m.hold(m,t,1-.15*low,.67*peak(p,suites,rooms,arch)-.35*low)
    const gesture = m.local(-.496,.93,.338)
    if (p<bow) {
      const out = ease(p,receive,bow), walk = torches.f.carriage(f,t)
      const pass = vec(-.385,1.436,-.086).lerp(vec(-.055,1.248,.263),drawUp)
      const palm = vec(1,-.22,-.21).applyQuaternion(m.pivot.quaternion).lerp(upright,out)
      const a = m.hand('right',pass.clone().lerp(gesture,out),1,mix(.91,.19,out),mix(.91,.04,out),palm)
      const target = pass.add(vec(0,-.074,0)).lerp(walk.grip,out)
      const b = f.hand('left',target,drawUp,mix(.91,.97,out),mix(.91,.82,out))
      const hand = p<receive ? a : b.add(vec(0,.074*(1-out),0))
      torches.f.set(hand,upright.clone().lerp(walk.axis,out),1,out*walk.wind)
    } else {
      torches.f.hold(f,t,1-.13*low,.23*peak(p,arch,stair,wind)-.34*low)
      m.hand('right',gesture,peak(p,receive,bow,suites),.19,.04,upright)
      m.hand('right',m.local(-.48,1.412,.237),peak(p,warn,caution,follow),.115)
      // Right side of this flight is the inside of the turn.
      f.hand('right',f.local(-.788,.928,.104),peak(p,warn,caution,follow),.41)
    }
  })
}
