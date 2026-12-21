import { boys, east, eyes, ring, sheathe, west, type Boy, type Marks, type Ship } from '../cabin/company'
import { buckler } from '../cabin/buckler'
import { ease, hold, mix, peak, turn, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { machine } from '../watch/machine'
import { edge, grasp } from './rig'
import { down, fall, position, weapon, wield } from './steel'

const { atan2, sin, cos } = Math

// Leave a sight line from the foot of the mast right through the ring.
export const bank: Marks<Boy> = {
  johnIsland:[2.51,1.22], michaelIsland:[1.75,1.95], tootles:[-2.25,1.36], nibs:[-2.4,-.32],
  slightly:[2.9,-.08], curly:[.74,2.38], twin1:[-1.78,-1.71], twin2:[-.86,2.31],
}
export const aside = {
  rapier:down('rapier',.37,.81,1.88),
  sword:down('sword',1.94,-.87,1.87),
  dagger:down('dagger',-4.82,.36,-.43),
}

export function aboard(d: Direction, set: Ship) {
  machine(d.s)
  const peter = d.actor('peter',1.12,-.04,west)
  const wendy = d.actor('wendyIsland',1.72,-3.55)
  const child = {} as Record<Boy,Performer>
  for (const key of boys) child[key] = d.actor(key,...ring[key],[-.84,-.04])
  const knife = weapon(d,'dagger','The dagger brought aboard')
  const rapier = weapon(d,'rapier','Rio · the captain’s rapier')
  const sword = weapon(d,'sword','Barbecue · Peter’s sword')
  const lantern = prop(d.s,'lantern')
  lantern.name = 'Slightly’s battle lantern'
  d.block(p=>{
    set.door(1)
    set.plank(1)
    set.wheel(0)
    set.cabin(ease(p,100.69,100.79))
    peter.mood.damp = .32*(1-ease(p,71,99))
    wendy.mood.tears = .42+.32*hold(p,78.65,78.79,79.1,79.47)+.29*hold(p,94,97,100.24,100.41)
    wendy.mood.pupil = 3.3
  })
  d.contact((p,t)=>{
    if (p<91) sheathe(knife,peter)
    if (p>=91) {
      position(rapier,aside.rapier)
      position(sword,aside.sword)
    }
    // The lantern has a real bail and a moving light. Slightly has to
    // set it down before he can clap both hands over his ears.
    const a = child.slightly
    const show = hold(p,78.92,78.986,79.27,79.74)
    const lower = ease(p,86.36,86.53)
    const rest = vec(2.759,.365,-.389)
    const inHand = a.local(-.259,1.12+.37*show,.336+.17*show).lerp(rest,lower)
    const effort = 1-ease(p,86.553,86.62)
    const grip = a.hand('right',inHand,effort,.94*(1-ease(p,86.53,86.557)))
    lantern.position.copy(grip).lerp(rest,lower)
    lantern.rotation.y = turn(a.yaw,-2.02,lower)
    lantern.getObjectByName('body')!.rotation.x = (1-lower)*(.06*sin(2*t)-.13*show)
    lantern.userData.burn(t,1-ease(p,86.48,86.53),.19)
  })
  for (const [i,key] of boys.entries()) {
    if (key!=='slightly') putUp(d,child[key],key,i)
  }
  return {d,set,peter,wendy,child,knife,rapier,sword}
}
export type Company = ReturnType<typeof aboard>

export function captain(c: Company) {
  const hook = c.d.actor('hook',-.84,-.04,east)
  c.d.block(()=>{ hook.mood.damp = .56 })
  c.d.contact(()=>{ hook.part('Hook holder').visible = false })
  return {...c,hook}
}
export type Fight = ReturnType<typeof captain>

// They retire their points at the order. Put each weapon down on the
// outside of its owner's station; the ring stays open for the two leads.
function putUp(d: Direction, a: Performer, key: Boy, i: number) {
  const little = key==='michaelIsland'
  const kind = little ? 'dagger' : 'sword'
  const blade = weapon(d,kind,`Put up · ${key}`)
  const [x,z] = bank[key], yaw = atan2(-x,-z)
  const rest = down(kind,x-.24*cos(yaw)-.08*sin(yaw),z+.24*sin(yaw)-.08*cos(yaw),yaw-1.78)
  if (d.start>71) { position(blade,rest); return }
  const when = d.phase(d.at(72,'ring'))+.107*i
  const release = {
    grip:vec(x-.321*a.scale*cos(yaw)+.178*a.scale*sin(yaw),.938*a.scale,
      z+.321*a.scale*sin(yaw)+.178*a.scale*cos(yaw)),
    q:edge(vec(sin(yaw)*cos(.15),sin(.15),cos(yaw)*cos(.15)),'right',.64,vec(cos(yaw),0,-sin(yaw))),
  }
  d.after((p,t)=>{
    if (t>=when+1.1) { position(blade,rest); return }
    if (t>when) {
      grasp(a,'right',release.grip,release.q,0,1-ease(t,when,when+.51))
      fall(blade,release,rest,t-when)
      return
    }
    const retire = ease(p,71.11+.026*i,71.41+.026*i)
    const low = ease(t,when-1.08,when-.16)
    const angle = a.yaw
    const up = little ? -.73+.68*retire : .22+.85*retire
    const pitch = mix(up,.15,low), inward = vec(cos(angle),0,-sin(angle))
    const axis = vec(sin(angle)*cos(pitch),sin(pitch),cos(angle)*cos(pitch))
    const hand = {
      grip:a.local(mix(-.238,-.321,low),mix(1.25,.938,low),mix(.477,.178,low)),
      q:edge(axis,'right',.12+.52*low,inward),
    }
    wield(a,'right',blade,hand,1-ease(t,when-.089,when))
  })
}

export function audience({d,child,wendy,hook,peter}: Fight) {
  const {johnIsland:john,michaelIsland:michael} = child
  const release = d.at(71,'newcomer'), back = d.at(72,'drew back')
  const mine = d.at(71,'mine'), settle = d.at(72,'formed')
  const paw = d.at(78,'iron hook'), duck = d.at(78,'doubled'), ribs = d.at(78,'ribs')
  const clang = d.at(78,'fell',2), invitation = d.at(79,'gesture')
  const sword = d.at(79,'sword'), again = d.at(84,'again')
  const flail = d.at(85,'flail'), sweep = d.at(85,'sweep')
  const retreat = (a: Performer, key: Boy, i: number, p: number) => {
    const [x,z] = bank[key]
    const face = atan2(-x,-z)
    if (p>=settle) {
      const distance = (.24+.072*(i%4))*hold(p,78.957,79.048+.007*i,79.135,invitation+.012*i)
      const away = (.15+.052*(i%3))*hold(p,again,flail+.01*i,85.67,85.984)
      a.place(x+sin(face)*(distance-away),z+cos(face)*(distance-away),face)
      a.stride(distance-away,Math.min(1,4*(distance+away)))
    } else if (key==='michaelIsland') {
      const free = ease(p,release,mine)
      a.route(p,[71,-.2,.24,east,.56,.06,-.08],[release,-.2,.24,east,.56,.06,-.08],
        [mine,.18,.88,east],[72.21,1.39,1.23,1.12],[72.43,1.89,1.49,.24],[settle,x,z,face])
      a.fly(.59*(1-free),.8)
      a.pose('crouch',.49*peak(p,release,mine,72.16))
    } else if (key==='johnIsland') {
      a.route(p,[71,...ring[key],[-.84,-.04]],[release,1.56,-1.06,-.71],
        [mine,2.02,.26,.03],[72.21,2.05,1.26,west],[72.43,2.26,1.39,west],[settle,x,z,face])
    } else {
      const from = key==='curly' ? release : back-.027*i
      a.route(p,[71,...ring[key],[-.84,-.04]],[from,...ring[key],[-.84,-.04]],[settle,x,z,face])
    }
  }
  d.block((p,t)=>{
    const alarm = hold(p,paw,duck,ribs,78.904)
    const close = hold(p,78.974,79.022,79.114,invitation)
    const clear = hold(p,again,sweep,85.48,85.93)
    for (const [i,key] of boys.entries()) {
      const a = child[key]
      retreat(a,key,i,p)
      const flinch = peak(p,78.745+.002*i,duck+.003*i,78.85+.003*i)
      a.mood.brow = .38*alarm-.52*close+.43*clear
      a.mood.jaw = .44*flinch+.26*hold(p,clang,78.994,79.006,79.08)
      a.mood.bend = (.05+.016*i)*close+.12*peak(p,78.94,clang+.043,79.19)
      a.mood.smile = .07+.51*peak(p,81.93,82.8,83.77)-.17*alarm
      a.mood.tilt = .041*sin(i*3.4)+.183*(i%2 ? 1:-1)*peak(p,80.11,81.2,82.13)
      a.pose('brace',.39*close)
      eyes(d,a,t,key==='michaelIsland'?hook:peter,[72.43,hook],[73.66,peter],[74,hook],[75,peter],
        [76,hook],[77,peter],[78.31,hook],[78.41,peter],[paw,hook],[duck,peter],[ribs,hook],
        [clang,vec(.38,.13,-.26)],[79,peter],[sword,hook],[82,peter],[again,hook],[85.52,peter])
    }
    // Nobody pushes the quiet one to the front. He moves when the boy
    // falls, and Wendy's hand goes up to her own mouth.
    child.tootles.pose('reach',.54*hold(p,release,mine,72.2,back))
    child.twin1.pose('crouch',.76*peak(p,78.159,78.212,78.305)+.53*clear)
    child.twin2.pose('jump',.53*peak(p,78.97,79.054,79.18))
    child.nibs.pose('brace',.64*peak(p,78.246,78.315,78.379)+.72*peak(p,85.2,85.34,85.53))
    child.curly.pose('crouch',.44*alarm+.61*peak(p,85.063,85.16,85.241))
    child.slightly.mood.lean = -.18*hold(p,78.94,79,79.38,79.67)
    john.pose('crouch',.29*hold(p,mine,72.27,72.44,back))
    michael.pose('brace',.43*alarm+.45*clear)
    wendy.route(p,[71,1.72,-3.55,[1.1,0]],[mine,1.72,-3.55,[1.42,0]],
      [settle,1.95,-1.89,[-.72,0]],[78.693,1.95,-1.89,[1.23,0]],[ribs,1.79,-1.71,[.55,0]],
      [invitation,1.79,-1.71,[.5,.11]],[flail,1.99,-1.94,[-.24,0]])
    wendy.watch(peter)
    wendy.mood.brow = .25+.57*alarm+.25*clear
    wendy.mood.grief = .29*alarm+.11*clear
    wendy.mood.bend = .08*close-.13*alarm
    wendy.mood.smile = .08+.45*hold(p,79.43,79.96,83.21,again)
  })
  d.contact(p=>{
    // Lower the borrowed shield before letting the back of his coat
    // slip off the point. John's hand is there for the landing.
    buckler(hook,michael,1-ease(p,71.711,mine),1-ease(p,release,71.787))
    john.hand('left',michael.at('armL'),hold(p,72.12,72.29,72.45,72.62),.45)
    wendy.hand('right',wendy.at('lips',-.027,-.061,.051),hold(p,paw,duck,clang,invitation),.16)
    child.nibs.hand('right',child.nibs.local(-.37,1.48,.49),hold(p,78.962,79.014,79.106,invitation),.76,.01)
    child.curly.hand('left',child.curly.local(.39,1.83,.32),peak(p,78.981,79.075,79.236),.92)
    child.twin2.hand('left',child.twin2.local(.58,1.4,.25),hold(p,78.954,79.016,79.138,79.27),.24)
    child.tootles.hand('left',child.tootles.at('chest',.14,.01,.21),hold(p,79.123,invitation,79.885,80.81),.58)
    michael.hand('left',michael.local(.33,1.71,.39),hold(p,78.981,79.026,79.14,79.231),.81)
  })
}
