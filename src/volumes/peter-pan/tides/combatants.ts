import { Quaternion, type Group, type Vector3 } from 'three'
import { type Direction, type Performer, mix, vec } from '../direction'
import { dinghy } from '../oars/dinghy'
import { children, glints } from '../oars/waterline'
import { prop } from '../props'
import { hatOnPole } from './islet'
import { type Lagoon, east, west, sin, stroke, surface } from './navigation'
import { overshirt } from './shirt'

const up = vec(0,1,0)

/** The dagger must start in the selfsame frog as it occupied aboard the
 * boat, including while its owner climbs horizontally over the rock. */
export const frog = (a: Performer, small = false) => a.at('waist',small ? -.196 : .196,-.042,.074)
export function blade(tool: Group, from: Vector3, axis: Vector3) {
  tool.position.copy(from)
  tool.quaternion.setFromUnitVectors(up,axis.clone().normalize())
}
export function draw(tool: Group, a: Performer, amount: number, direction: Vector3, small = false) {
  const q = a.part('waist').getWorldQuaternion(new Quaternion())
  const belt = q.multiply(new Quaternion().setFromAxisAngle(vec(1,0,0),small ? -2.73 : -2.34))
  belt.multiply(new Quaternion().setFromAxisAngle(vec(0,0,1),small ? .15 : -.15))
  tool.quaternion.copy(belt).slerp(new Quaternion().setFromUnitVectors(up,direction.clone().normalize()),amount)
  tool.position.copy(frog(a,small)).lerp(a.grip('right'),amount)
}

export function combatants(d: Direction, set: Lagoon) {
  const full = children(d)
  const { boys,peter,wendy } = full
  const hook = d.actor('hookBare',-.35,.32,east)
  const starkey = d.actor(d.v.beat==='skirmish' ? 'starkey' : 'starkeyBare',-1.66,-.26,east-.22)
  const smee = d.actor('smee',-1.34,.90,east+.05)
  const boat = dinghy(d.s)
  const { hat } = hatOnPole(d)
  const lantern = prop(d.s,'lantern'), dagger = prop(d.s,'dagger'), cork = prop(d.s,'cutlass')
  lantern.name = 'Starkey · storm lantern'
  dagger.name = 'Hook · knife at the belt'
  cork.name = 'Smee · Johnny Corkscrew'
  overshirt(d,peter)
  const company = [hook,smee,starkey,wendy,...boys]
  const beads = glints(d,company)
  const wakes = company.map(()=>set.wake())
  d.after((_,t) => {
    beads(t,.46)
    for (const [i,a] of company.entries()) {
      const eye = a.at('eyeL')
      const show = a.visible && eye.y>-.58 && eye.y<.045 && Math.abs(eye.x)>2.83
      wakes[i](eye.x,eye.z,a.yaw,show ? .4+.26*sin(t*3.86+i) : 0,.91)
    }
  })
  return { ...full, hook,smee,starkey,boat,hat,lantern,dagger,cork }
}

export type Company = ReturnType<typeof combatants>

/** Blend over a short takeoff or splash into a swimmer pose already set
 * by surface(). The pivot, unlike a swimming head mark, is at the soles. */
export function jump(a: Performer, from: Vector3, u: number, yaw: number, height: number, pitch = 0) {
  const end = a.pivot.position
  const r = a.pivot.rotation
  a.place(mix(from.x,end.x,u),mix(from.z,end.z,u),yaw,
    mix(from.y,end.y,u)+height*4*u*(1-u),mix(pitch,r.x,u),r.z*u)
}

// These are head marks. Each member leaves the fight at the same place
// where he starts the next visit; the two pairs are not interchangeable.
export const openWater = [
  [-7.64,-1.51,west], [-4.62,1.31,west], [4.02,-1.39,east], [-3.84,1.67,west],
  [-10.36,-.43,east], [6.29,.76,west], [-10.01,-1.4,east], [-10.23,.61,east],
]

export function tread(a: Performer, x: number, z: number, yaw: number, t: number, i: number, eye = .19, hard = .5) {
  const f = i*2.7+t*(2.19+.12*i)
  surface(a,x,-.4,z,yaw,t,.25+.33*hard+.057*sin(f),.075*hard*sin(f*2),eye+.036*sin(f),hard)
}

export function swimHands(a: Performer, t: number, strength = 1) {
  stroke(a,'right',t,strength)
  stroke(a,'left',t,strength)
}
