import { Euler, Quaternion } from 'three'
import { ease, hold, mix, peak, turn, vec, type Direction, type Performer, type Role } from '../direction'
import { prop } from '../props'
import { rug } from './cord'
import { drum, hatchet } from './instruments'
import { half, holdAt, home, mark, outside, PI, sin, type Wood } from './marks'

// A watch, not a firing line. Those with their backs to the approach
// learn of it from the eyes of the person opposite them.
const watch: [Role,number,number,number][] = [
  ['lily',.193,3.43,-1.106], ['panther',-.45,4.46,2.76], ['leanWolf',-1.41,2.52,-1.34],
  ['scout',-1.91,1.26,.14], ['sentinel',2.13,1.24,.91], ['guard',1.11,4.44,-1.74],
  ['guard2',-1.79,3.52,1.24], ['guard3',-2.15,-.32,.21], ['guard4',2.47,2.96,-1.77],
  ['guard',-.13,1.84,-.37], ['guard2',1.94,-1.73,2.9], ['guard3',-.96,5.65,-2.26],
  ['guard4',-1.08,-1.94,-1.33],
]

// Ways round the cottage on both sides. Each final pin is clear of
// furniture and of the lane which Lily and Panther will open to the east.
const assault: [Role,number,number][] = [
  ['hook',-.51,2.66], ['alf',-2.92,2.62], ['turley',-2.962,4.185], ['cecco',-3.72,2.15],
  ['scourie',-3.19,-.073], ['foggerty',-2.16,-2.56], ['starkey',-2.69,4.18],
  ['bill',-.67,5.03], ['smee',1.58,3.73], ['noodler',2.83,4.18], ['giant',4.12,2.24],
  ['mullins',2.971,-2.64], ['cookson',4.29,-.83], ['teynte',4.24,5.19],
  ['sailor',-4.21,-2.571], ['sailor2',-.48,-3.34],
]

function fall(a: Performer, u: number, yaw: number) {
  if (!u) return
  const pitch = ease(u,.14,.93)
  a.place(a.x,a.z,turn(a.yaw,yaw,pitch),.184*pitch,-1.535*pitch,.29*sin(PI*u))
  a.pose('crouch',sin(PI*u))
  a.rest(pitch)
  a.mood.lids = pitch
  a.mood.smile = 0
}

export function surprise(d: Direction, wood: Wood) {
  const here = d.cue(5,'Keep the sleepers’ rugs over twelve wakeful pairs of knees. Tiger Lily listens uphill.')
  const news = d.word(5,'accounts afterwards','Two distant scouts see the company taking the level road.')
  const hill = d.word(5,'rising ground','Hook passes the turn without breaking step.')
  const run = d.word(5,'on he pounded','A long stride outpaces the sentries, then brings the rest of the column in.')
  const pursue = d.word(5,'trot helplessly','The scouts break cover and run openly after him.')
  const call = d.word(5,'coyote cry','The warning almost catches up with the column; it reaches the guard too late.')
  const see = d.cue(6,'The closer watch sees the charge. Let the eyes lead the heads.')
  const attack = d.word(6,'bearing down','The whole front comes into the flower light together.')
  const death = d.word(6,'happy hunting-grounds','Lily understands the position. She finds Panther’s eyes.')
  const shield = d.word(6,'phalanx','A fraction of a turn would bring their shoulders together.')
  const freeze = d.word(6,'stationary','A moment’s terrible composure. No one unlocks a knee.')
  const late = d.word(6,'Then, indeed','Throw back the folded wool; it lies where each of them sat.')
  const arms = d.word(6,'seized their weapons','The handles leave the ground and each grip closes.')
  const shout = d.word(6,'war-cry','The front rank answers. Panther is already looking for a way out.')
  const account = d.cue(7,'Show the loss by the gaps it leaves. The blades meet in the air, not in flesh.')
  const breach = d.word(7,'perished','The line breaks in two places at once and the crescent opens.')
  const pair = d.word(7,'with Lean Wolf','Lean Wolf goes down beside the abandoned blanket.')
  const mason = d.word(7,'Alf Mason','Alf goes with him, dropping his cutlass on the opposite side.')
  const scourie = d.word(7,'Geo. Scourie','Scourie falls behind the left return of the cottage.')
  const foggerty = d.word(7,'Alsatian Foggerty','The other gap, behind the house. A guard slips out between the stakes.')
  const turnBack = d.word(7,'Turley fell','Turn the line of Turley’s cutlass over the head of the kneeling man.')
  const block = d.word(7,'tomahawk','Catch the blade on the bright edge of Panther’s hatchet.')
  const path = d.word(7,'cut a way','Turley drops back. One sign brings Tiger Lily and the others through.')
  const clear = d.word(7,'small remnant','The few survivors break for the light between the trees.')
  const history = d.cue(8,'The escaping scouts vanish into the wood. Leave the field to its silent victor.')
  const judge = d.word(8,'rising ground','The captain glances once towards the hill he passed.')
  const signal = d.word(8,'acquaint his opponents','A hand starts up as if to give that missing courtesy.')
  const doubt = d.word(8,'difficulties','The hand falls; the men give their captain room.')
  const plan = d.word(8,'fell genius','Hook turns from the field to the cottage.')
  home(d,.056)
  drum(d)
  const defenders = watch.map(([id,x,z,yaw],i)=>{
    const a = d.actor(id,x,z,yaw)
    const wrap = rug(d.s.live,[0x456478,0x923d28,0x75726a,0x674754,0x39614e,0x754a2b][i%6])
    const steel = i<2 || i%3===0 ? hatchet(d) : prop(d.s,'dagger')
    const rugAt = vec(x,0,z)
    const trail = id==='scout' || id==='sentinel'
    const flee = [0,1,3,4,8].includes(i)
    return { a, i, wrap, steel, x,z,yaw,rugAt,trail,flee }
  })
  const pirates = assault.map(([id,x,z],i)=>({
    id,x,z,i,a:d.actor(id,x,z,half), blade: id==='hook' ? undefined : prop(d.s,'cutlass'),
  }))
  const [lily,panther,wolf,scout,sentry] = defenders.map(w=>w.a)
  const [hook,alf,turley] = pirates.map(w=>w.a)
  const tink = d.actor('tink',0,0)
  const homeward = outside(wood.trees.michael,0)
  const guide = mark(d,'Tiger Lily'), next = mark(d,'A way through',true)
  d.s.view(.34,6.178,.239,3.287,1.029)
  const chase = (p:number)=>ease(p,news,pursue)
  const hit = (p:number)=>peak(p,turnBack,block,path)
  const scatter = (p:number)=>ease(p,path,history+.04)
  const lean = (p:number)=>ease(p,pair,mason+.06)
  const leave = (p:number)=>ease(p,history,doubt)
  const loss = (p:number,i:number)=>i===2 ? lean(p) : i===6 ? ease(p,breach,pair) :
    ease(p,mason+.016*(i%6),turnBack+.012*(i%4))
  const down = (p:number,id:Role)=> id==='alf' ? ease(p,mason,mason+.082) :
    id==='scourie' ? ease(p,scourie,scourie+.071) : id==='foggerty' ? ease(p,foggerty,turnBack+.037) :
      id==='turley' ? ease(p,block,path) : 0
  d.block((p,time)=>{
    const opening = ease(p,see,attack)
    const still = hold(p,shield,freeze,late,arms)
    for (const {id,a,x,z,i} of pirates) {
      const wide = z<0
      const f = d.u(p,news+i*.013,attack+i*.022)
      const hurry = ease(p,run,call)
      const forward = mix(-15.28-i*.39,-4.76-.37*i,f)
      const move = ease(p,attack+.04*(i%4),i<=2 ? death : shout+.056*(i%3))
      const reach = i===0 ? -.51 : x
      const angle = id==='hook' ? .16 : Math.atan2(-.51-x,2.66-z)
      const lane = wide ? -1.94+.114*(i%3) : 2.43+.83*(i%2)
      const giveWay = id==='turley' ? .11*hit(p) : (z>0 && x>-.2 ? .57 : -.21)*peak(p,block,clear,history)
      a.place(mix(forward,reach,move),mix(lane,z,move)+giveWay,turn(half,angle,move))
      a.stride(f*(10.52+.02*i)+(reach+4.76+.37*i)*move,
        Math.max(sin(PI*f),sin(PI*move)),hurry>.44)
      a.visible = p>=news+i*.01 && a.x>-16.2
      a.pose('brace',.43*peak(p,late,account,breach))
      a.watch(i===2 ? panther : i===1 ? wolf : i%2===0 ? lily : hook)
      a.mood.bend = .173*hurry*(1-move)
      a.mood.damp = .47*move
      a.mood.jaw = .33*peak(p,arms,shout,breach)
      a.mood.brow = -.41*move
      if (id!=='hook') {
        const fallen = down(p,id)
        fall(a,fallen,id==='alf' ? half : id==='turley' ? .42 : -1.35)
        if (fallen===1 && p>history) a.visible = false
      }
    }
    if (p>=history) {
      hook.place(-.51,2.66,turn(-half,.16,leave(p)))
      hook.watch(p<judge ? vec(-14,1,-1) : vec(0,1.18,.61))
      hook.mood.nod = .17*peak(p,signal,doubt,plan)
      hook.mood.smile = -.115
    }
    for (const {a,i,x,z,yaw,wrap,rugAt,trail,flee} of defenders) {
      const ready = ease(p,late+.004*(i%3),shout)
      const save = scatter(p)
      const slow = .37*(1-still)*peak(p,death,shield,freeze)
      wrap.visible = !trail && p<doubt
      wrap.position.copy(rugAt)
      wrap.rotation.set(-.11*ready,yaw+.51*ready,0,'YXZ')
      wrap.scale.set(1+.185*ready,1.14-.97*ready,.96+.22*ready)
      if (trail && p<attack) {
        const far = i===3 ? 1 : -1
        const seeIt = d.u(p,hill,attack)
        const sprint = chase(p)
        a.place(mix(-16+far,x,seeIt),mix(1.13*far,z,seeIt),half)
        a.stride(14.31*seeIt,sin(PI*seeIt),sprint>.73)
        a.mood.jaw = a.mood.round = .59*peak(p,pursue,call,see)
        a.watch(hook)
      } else {
        const lastGuard = i===8
        const defend = i===1 ? ease(p,arms,turnBack) : 0
        const rush = flee ? save : 0
        const lane = i===0 ? 3.64 : i===1 ? 3.94 : lastGuard ? 2.79 : i===3 ? 2.33 : 1.51
        const px = x-1.13*defend-.17*hit(p)
        const angle = i===1 ? -half : -1.408
        const getUp = trail ? 1 : ready
        a.place(mix(px,12.36-.53*i,rush),mix(z-.16*defend,lane,ease(rush,0,.25)),
          turn(turn(yaw,angle,Math.max(slow,opening)),half,ease(rush,0,.136)))
        a.stride((12.36-.53*i-px)*rush,sin(PI*rush),true)
        a.pose('crouch',1-getUp)
        a.pose('brace',.6*getUp*(1-rush))
        a.mood.jaw = .64*peak(p,arms,shout,account)
        a.mood.tilt = (i%2 ? .2 : -.16)*peak(p,attack,death,freeze)
        a.mood.brow = .38*peak(p,see,attack,death)-.59*ready
        a.mood.lean = -.23*hit(p)*(i===1 ? 1 : 0)
        a.watch(p<see ? vec(-7,1.24,-5) : p<late && i===0 ? panther : i===1 ? turley : i===2 ? alf : hook,1-rush)
        if (!flee) fall(a,loss(p,i),i%3===0 ? .32 : i%2 ? 1.42 : -1.45)
        a.visible = p<history
      }
    }
    const dart = ease(p,here,news)
    tink.place(mix(homeward.x,-1.44,dart),mix(homeward.z,1.53,dart),PI,
      mix(.13,1.826,dart)+.064*sin(5.2*time))
    tink.fly(.91)
    tink.watch(lily)
    tink.mood.glow = .29-.18*opening
    guide(vec(lily.x,1.47,lily.z))
    next(p<history ? vec(panther.x,1.98,panther.z) : vec(hook.x,2.08,hook.z))
  })
  d.contact(p=>{
    const meet = hit(p)
    const clash = vec(-2.169,1.531,4.211)
    const edge = new Quaternion().setFromEuler(new Euler(.459,-half,.08,'YXZ'))
    for (const {a,i,x,z,steel,trail,flee} of defenders) {
      const take = trail ? 1 : ease(p,late,arms)
      const fallen = flee ? 0 : loss(p,i)
      const high = peak(p,arms,shout,account)
      const grip = a.local(-.236,1.072+.55*high,.364)
      if (i===1) grip.lerp(clash.clone().sub(vec(0,.208,.1183).applyQuaternion(edge)),meet)
      a.hand('right',grip,take,.96)
      holdAt(steel,a,'right',.74-.579*high,-.279)
      if (i===1) steel.quaternion.slerp(edge,meet)
      steel.position.lerp(vec(x-.327,.036,z+.085),1-take+fallen)
      steel.quaternion.slerp(new Quaternion().setFromEuler(new Euler(half,0,.03)),1-take+fallen)
      if (trail) a.hand('left',a.at('lips',.032,0,.045),peak(p,pursue,call,see),.56)
    }
    for (const {a,id,blade} of pirates) {
      if (!blade) continue
      const lost = down(p,id)
      const swing = peak(p,late,shout,breach)
      const grip = a.local(-.26,1.073+.51*swing,.31)
      if (id==='turley') grip.lerp(clash.clone().sub(vec(.55,.496,.164).normalize().multiplyScalar(.76)),meet)
      a.hand('right',grip,1,.94)
      holdAt(blade,a,'right',.78-swing,-.16)
      if (id==='turley') blade.quaternion.slerp(new Quaternion().setFromUnitVectors(
        vec(0,1,0),clash.clone().sub(blade.position).normalize()),meet)
      blade.position.lerp(vec(a.x-.43,.041,a.z-.31),lost)
      blade.quaternion.slerp(new Quaternion().setFromEuler(new Euler(half,.07,.052)),lost)
    }
    hook.hand('left',hook.local(.21,1.34,.375),peak(p,judge,signal,doubt),.24)
    hook.hand('right',hook.local(-.21,1.46,.44),peak(p,late,shout,account),.98)
    scout.hand('left',scout.at('lips',.012,0,.014),peak(p,pursue,call,see),.58)
    sentry.hand('left',sentry.at('lips',.012,0,.014),peak(p,pursue,call,see),.58)
  })
}
