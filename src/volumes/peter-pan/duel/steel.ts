import { Quaternion, type Group, type Vector3 } from 'three'
import { clamp, ease, vec, type Direction, type Hand, type Performer } from '../direction'
import { prop } from '../props'
import { cloth } from './cloth'
import { edge, grasp } from './rig'

const { abs, cos, sin, sqrt, PI, max } = Math
export type Line = { grip:Vector3; q:Quaternion }
type Kind = 'sword'|'rapier'|'dagger'

export function weapon(d: Direction, kind: Kind, name: string) {
  const blade = prop(d.s,kind)
  blade.name = name
  return blade
}

export function between(a: Line, b: Line, u: number): Line {
  return { grip:a.grip.clone().lerp(b.grip,u), q:a.q.clone().slerp(b.q,u) }
}

export function position(blade: Group, line: Line) {
  blade.position.copy(line.grip)
  blade.quaternion.copy(line.q)
}

export function wield(a: Performer, side: Hand, blade: Group, line: Line, close = 1) {
  blade.position.copy(grasp(a,side,line.grip,line.q,close))
  blade.quaternion.copy(line.q)
}

// The rim of the shell guard and the point land on the same plank.
// Heights here include half a millimetre for the shipwright's camber.
export function down(kind: Kind, x: number, z: number, yaw: number): Line {
  const [h,length] = {rapier:[.0705,.96],sword:[.0182,.6],dagger:[.0203,.29]}[kind]
  const drop = (h-.0007)/length, run = sqrt(1-drop*drop)
  const side = kind==='rapier' ? 'left' : 'right'
  const axis = vec(run*sin(yaw),-drop,run*cos(yaw))
  const q = edge(axis,side,PI/2,vec(-cos(yaw),0,sin(yaw)))
  return {grip:vec(x,h,z),q}
}

export const pinned = down('rapier',.156,-.335,1.396)
export const released = {
  grip:vec(.201,1.045,-.366), q:edge(vec(.823,.21,-.22),'left',.51),
}

// First the guard, then the point, then the short skid. The two little
// rebounds are shorter than the time it takes the boy to put out his foot.
export function fall(blade: Group, start: Line, rest: Line, elapsed: number) {
  const t = sqrt(2*(start.grip.y-rest.grip.y)/9.81)
  const u = clamp(elapsed/t), after = elapsed-t
  const light = rest.grip.y < .05
  const skid = (light ? .082 : .174)*(1-ease(after,0,.54))
  const direction = rest.grip.clone().sub(start.grip).setY(0).normalize()
  blade.position.copy(start.grip).lerp(rest.grip,u).addScaledVector(direction,-skid*u)
  blade.position.y += (start.grip.y-rest.grip.y)*u*(1-u)
  blade.quaternion.copy(start.q).slerp(rest.q,ease(u,0,.96))
  const bounce = (begin: number, span: number) => {
    const q = clamp((after-begin)/span)
    return 4.905*span*span*q*(1-q)
  }
  const lift = bounce(0,.182)+bounce(.182,.134)
  blade.position.y += lift
  blade.rotateX(lift*.68)
}

/** Lay the shoulders of the two ground edges together, not their grip
 * centres. Depth falls away along the foible; the half widths and flutes
 * here are sections of the actual two patterns in props/steel. */
function shoulder(q: Quaternion, n: Vector3, length: number, long: boolean) {
  const t = clamp((length-(long ? .110 : .059))/(long ? .85 : .541))
  const local = n.clone().applyQuaternion(q.clone().invert())
  const width = (long ? .011*(1-.59*t) : .016*(1-.31*t))*abs(local.x)
  const full = (long ? .0036 : .00294)*(1-.63*t)*abs(local.z)
  return max(width,.76*width+.5972*full,.28*width+.8516*full,full*(1-(long ? .19 : .37)*clamp((.72-t)*4)))
}

export type Bind = {
  // x divides the gap, y & z offset the bind in its normal plane.
  x:number; y:number; z:number; side:number; force:number
}

/** Project two independent grips onto one moving plane of contact. The
 * same beat can slide from foible to forte while both wrists roll. Solve
 * again against the *actual* grip if a fully extended arm came up short. */
export function oppose(h: Performer, rapier: Group, left: Line,
  b: Performer, sword: Group, right: Line, bind: Bind, rollH: number, rollB: number) {
  const { x,y,z,side,force } = bind
  const line = right.grip.clone().sub(left.grip)
  const length = line.length()
  const outside = line.clone().cross(vec(0,1,0)).normalize()
  const up = outside.clone().cross(line.normalize())
  const to = clamp(x,1-.514/length,.867/length)
  const radius = Math.min(.917**2-(to*length)**2,.556**2-((1-to)*length)**2)
  const fit = Math.min(1,sqrt(max(.001,radius)/(y*y+z*z)))
  const at = left.grip.clone().lerp(right.grip,to).addScaledVector(up,fit*y).addScaledVector(outside,fit*z)
  const lg = left.grip.clone(), rg = right.grip.clone()
  for (let pass=0;pass<3;pass++) {
    const u = at.clone().sub(lg), v = at.clone().sub(rg)
    const n = u.clone().cross(v).normalize().multiplyScalar(side)
    const l = shoulder(edge(u,'left',rollH),n,u.length(),true)
    const r = shoulder(edge(v,'right',rollB),n,v.length(),false)
    const ql = left.q.clone().slerp(edge(u.addScaledVector(n,l),'left',rollH),force)
    const qr = right.q.clone().slerp(edge(v.addScaledVector(n,-r),'right',rollB),force)
    wield(h,'left',rapier,{grip:left.grip,q:ql})
    wield(b,'right',sword,{grip:right.grip,q:qr})
    if (rapier.position.distanceToSquared(lg)+sword.position.distanceToSquared(rg)<1e-12) break
    lg.copy(rapier.position)
    rg.copy(sword.position)
  }
  return at
}

/** A touch to the moving doublet. Meet the braid and recoil; no wound
 * effect or blade travelling through a body on a frame between cues. */
export function touch(b: Performer, sword: Group, guard: Line, h: Performer,
  target: Vector3, weight: number, roll: number) {
  const base = b.at('armR').lerp(guard.grip,.64)
  const seam = cloth(h,base,target,'chest')
  const axis = seam.clone().sub(base).normalize()
  const toward = {
    grip:seam.addScaledVector(axis,-.6),
    q:edge(axis,'right',roll,vec(cos(b.yaw),0,-sin(b.yaw))),
  }
  wield(b,'right',sword,between(guard,toward,weight))
}
