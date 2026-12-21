import type { Vector3 } from 'three'
import { aim, type Duet } from './direction'
import { clamp, ease, hold, mix, peak, ramp, turn } from './phrasing'
import { vec } from './players'
import { trowel } from './props'
import { prisoner, type Mechanism } from './recess'
import type { MasonryState } from './masonry'

const { sin, cos, PI, floor, max, min } = Math

// A course does not appear all at once. The two jamb stones above ten
// are laid before the final load breaks free of the store. Times here
// are the ends of physical strokes, not the beginnings of the words.
const courses = [
  [75.805,0],[75.949,.5],[76.038,1],[76.281,1],
  [76.372,2],[76.397,3],[76.424,4],[76.711,4],
  [76.773,5],[76.79,6],[76.809,7],
  [78.042,7],[78.158,8],[78.186,9],[78.224,9.5],[78.319,10],
] as const

export function tiersAt(p:number) {
  const j = courses.findLastIndex(([at])=>at<=p)
  if (j<0) return 0
  const [start,value] = courses[j], next = courses[j+1]
  return next ? mix(value,next[1],ramp(p,start,next[0])) : value
}
export const slideAt = (p:number) => .5*ease(p,78.402,78.584)+.5*ease(p,89.484,89.635)
export function vibration(p:number, t:number) {
  const pull = hold(p,76.412,76.449,76.593,76.694)
  return pull*(.69*sin(t*21)+.29*sin(t*39+.61))+.084*sin(t*14)*hold(p,77,77.088,77.808,77.989)
}

// Compress the mason's repeated journeys in the places where Poe lists
// several courses in a single breath. Blend through the *next* pick-up:
// the hands have to release the horizontal bed before the torso turns.
function load(state:MasonryState) {
  const {p,tiers} = state
  const progress = tiers<9 ? tiers*2 : 18+(tiers-9)*4
  const i = floor(progress)
  const u = progress-i
  const working = max(hold(p,75.704,75.805,76.038,76.119),hold(p,76.238,76.281,76.424,76.492),
    hold(p,76.689,76.711,76.809,76.864),hold(p,78.009,78.042,78.319,78.344))
  const effort = working*hold(u,0,.087,.906,1)
  const slab = max(hold(p,78.344,78.431,78.581,78.714),hold(p,89.42,89.499,89.63,89.667))
  return {i,u,working,effort,slab}
}

// The active stone changes instantaneously; the man's centre of mass
// cannot. Bridge the last push on one face and the reach for the next,
// including the long trip from the upper courses to the depleted pile.
function purchase(iron:Mechanism, i:number, u:number) {
  if (i>0 && u<.108) return iron.palm(i-1).lerp(iron.grip,ease(u,-.108,.108))
  if (i<22 && u>.892) return iron.palm(i).lerp(iron.palm(i+1),ease(u,.892,1.108))
  return iron.grip
}

function placement(r:Duet, rock:Vector3, f:number, u:number, slab?:Mechanism['slab']) {
  const {m} = r
  const heavy = !!slab
  const lift = ease(rock.y,1.543,1.992)
  const low = 1-ease(rock.y,.26,1.18)
  const stoop = 1-ease(rock.y,.128,.344)
  const gather = heavy ? 1 : hold(u,0,.105,.901,1)
  const near = mix(-.459,rock.x+(heavy ? 0 : .151),gather)
  // Step closer as the load passes shoulder level. The last rise is
  // made with both knees straight, without the dip of a walking pose.
  const distance = .515-.256*lift+.097*low-.046*stoop
  const z = mix(.967,rock.z+distance,gather)
  const bearing = Math.atan2(rock.x-near,rock.z-z)
  const turnWeight = (.72-.69*stoop-.58*lift)*gather
  m.brace(near,z,turn(PI,bearing,turnWeight),f,.53*(1-lift)*sin(PI*u)**2)
  m.pose('crouch',low*f)
  m.pose('brace',.23*f*peak(rock.y,.47,.884,1.246))
  m.mood.bend += f*(.084+low*.619+.451*stoop+lift*.053)
  // Follow the canted face with both shoulders. The right jamb seats
  // first and cannot be reached with the shoulders square to the wall.
  if (slab) m.mood.twist += f*slab.rotation.y
  m.mood.nod += f*(.12+low*.189-lift*.315)
  m.mood.lean -= f*.047*(1-lift)*sin(u*PI)
  m.mood.brow -= (.28+.31*Number(heavy))*f
  m.mood.cloak -= f*(.34+.17*low)
  m.concentrate(rock,f)
}

/** One assembly throughout the visit. Resolve a stone's actual face before
 * blocking the labour, then the exact moving waist before drawing the iron. */
export function work(r:Duet, iron:Mechanism) {
  const {m,f} = r
  const steel = trowel(r.s)
  steel.name = 'Plastering trowel'
  let state:MasonryState
  r.block((p,t)=>{
    state = {
      p, waist:vec(0,.962,-.855), enclosure:1, lock:1, key:1, rattle:vibration(p,t),
      uncover:ease(p,75.157,75.54), tiers:tiersAt(p), slide:slideAt(p),
      plaster:ease(p,89.636,89.695), rampart:ease(p,89.7,89.827), years:ease(p,89.839,89.954),
    }
    iron.sample(state)
    const {i,u,working,slab} = load(state)
    if (slab>0) placement(r,iron.grip,slab,state.slide,iron.slab)
    else if (working>0) placement(r,purchase(iron,i,u),working,u)
    m.mood.sweat = .448+.536*ease(p,75.822,77)
    f.mood.sweat = .543+.379*ease(p,75.697,76.607)
  })
  r.contact((p,t)=>{
    const {i,u,working,effort,slab} = load(state)
    state.waist.copy(prisoner(r,p).waist)
    iron.sample(state)
    const active = iron.grip
    const skim = hold(p,89.624,89.658,89.684,89.715)
    const lay = hold(p,75.611,75.751,76.842,76.883)+hold(p,78.007,78.062,78.312,78.368)
    const folded = p<75.659 || p>89.802
    const rest = vec(-.64,.064,.799)
    const resting = vec(-.41,0,.93)
    steel.visible = !folded
    if (!folded) aim(steel,rest,resting,'z')
    if (lay>0) {
      const reach = mix(-.094,.104,ease(active.x,-.13,.13))*sin(u*PI*2)
      const target = active.clone()
      target.x += reach+.126
      target.y += .139
      target.z += .279
      const butter = clamp(working*hold(u,.29,.496,.815,.974))
      const level = m.local(-.322,.887+.068*cos(t*2.68),.32)
      level.y = Math.min(level.y,m.at('armR').y-.207)
      const near = level.lerp(target,butter)
      const grip = m.hand('right',near,lay,.973,.81)
      const tip = vec(.143,-.084,-.87).lerp(vec(-.136+reach,-.15,-.43),butter)
      aim(steel,rest.clone().lerp(grip,lay),resting.clone().lerp(tip,lay),'z',.221*sin(u*PI))
    }
    if (effort>0 && i<22) m.hand('left',active,effort,.452,.51,vec(0,0,-1))
    if (slab>0) {
      // The right edge touches the wall before the left. Use two posts
      // on the canted face, not two points in the plane of the wall.
      const palm = vec(0,0,-1).applyQuaternion(iron.slab.quaternion)
      for(const k of [-1,1]) {
        const grip = vec(k*.216,-.009,.007).applyQuaternion(iron.slab.quaternion).add(active)
        m.hand(k<0?'left':'right',grip,slab,.289,.233,palm)
      }
    }
    if (skim>0) {
      const stroke = state.plaster
      const high = .15*peak(stroke,0,.22,.48)+.16*peak(stroke,.49,.72,1)
      const grip = m.hand('right',vec(mix(.295,-.288,stroke),1.799+high,.355),skim,.951,.727)
      const tip = vec(.054,.135,-.254)
      aim(steel,rest.clone().lerp(grip,skim),resting.clone().lerp(tip,skim),'z',.51*skim)
    }
    if (state.rampart>0 && state.rampart<1) {
      const u = state.rampart
      for (const k of [-1,1]) {
        const hand = k===-1?'left':'right'
        const lift = clamp(.5+.59*sin(u*PI*5+k*1.48))
        const height = mix(.528,min(1.815,.672+u*1.31),lift)
        const target = vec(mix(-.741,k*.266,lift),height,.544)
        m.hand(hand,target,hold(u,0,.14,.914,1),.687-.52*lift)
      }
    }
  })
}
