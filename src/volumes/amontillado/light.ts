import type { Vector3 } from 'three'
import { aim, type Duet } from './direction'
import { clamp, ease, hold, mix } from './phrasing'
import { point, vec, type Hand, type Player } from './players'
import { flambeau } from './props'

const {sin,cos} = Math

/** The same two shafts go from the wall to the two men, dim under the
 * arches, and are finally brought together over the seventh course. */
export class Torch {
  readonly object
  private wind = 0
  power = 1

  constructor(r:Duet, owner:Player, key:boolean) {
    this.object = flambeau(r.s,key)
    this.object.root.name = `Flambeau · ${owner.who}`
    this.object.tip.name = `Wick · ${owner.who}`
    r.after((p,t)=>{
      // The flame follows the fuel, including when the brand is horizontal.
      this.object.burn(t,this.power,clamp(this.wind+.091*sin(t*1.19+p*.1),-1,1))
      // The flambeaux light faces at half a metre, often from both sides.
      // Keep the core white-hot without bleaching out skin or the iris.
      // The stone sockets reflect the heat back out into the last room.
      // Ease out of that reflected pool as either light leaves the pier.
      const reflected = r.v.venue==='crypt' ? ease(p,70.53,71)*
        (1-ease(this.object.root.position.z,.18,.417))*
        ease(this.object.root.position.x,.408,.706) : 0
      this.object.light.intensity *= mix(.196,.59,reflected)
    })
  }

  set(at:Vector3, axis:Vector3, power:number, wind=0) {
    aim(this.object.root,at,axis)
    this.power = power
    this.wind = wind
  }

  // Uneven hands impart a slight counter-rotation to the head of the
  // torch. Keep it outboard of the face and use the live shoulder height.
  carriage(a:Player,t:number,raise=0,side:Hand='left') {
    const k = side==='left' ? 1 : -1, sway = a.mood.swing
    const x = (.38+.04*raise+.032*sway)*k, y = a.at('arm'+(k>0?'L':'R')).y
    const grip = a.local(x,0,.404+.039*cos(1.51*t)+.086*raise)
    grip.y = y-.277+raise*.38+.018*sin(3.3*t)+.024*sway
    const axis = vec(k*(.43+.062*sin(1.27*t)),1,.115+.033*sway).applyQuaternion(a.pivot.quaternion)
    return {grip,axis,wind:-.31*sway}
  }

  hold(a:Player,t:number,power:number,raise=0,side:Hand='left') {
    const {grip,axis,wind} = this.carriage(a,t,raise,side)
    const actual = a.hand(side,grip,1,.97,.82)
    this.set(actual,axis,power,wind)
    return actual
  }

  pass(a:Player,t:number,power:number,u:number) {
    if (u<=0 || u>=1) return this.hold(a,t,power,0,u<=0 ? 'left' : 'right')
    const from = this.carriage(a,t), to = this.carriage(a,t,0,'right')
    const fraction = ease(u,0,1)
    const grip = from.grip.lerp(to.grip,fraction)
    grip.y += .069*sin(u*Math.PI)
    const axis = from.axis.lerp(to.axis,fraction).normalize()
    const slide = .052*hold(u,0,.25,.75,1)
    const left = a.hand('left',grip.clone().addScaledVector(axis,slide),1-ease(u,.56,.81),.97,.82)
    const right = a.hand('right',grip.clone().addScaledVector(axis,-slide),ease(u,.19,.44),.97,.82)
    const where = left.addScaledVector(axis,-slide).lerp(right.addScaledVector(axis,slide),ease(u,.44,.56))
    this.set(where,axis,power,from.wind)
    return where
  }
}

/** The men tilt live coals away from one another. Keep the source and
 * basket together, including at a crossing and during a tight turn. */
export function fireGuard(r:Duet, fire:Pair) {
  r.contact(p=>{
    const free = hold(p,25.173,25.254,69.765,70)
    if (!free) return
    const [a,b] = [r.m,r.f].map(player=>player.at('eyeL').lerp(player.at('eyeR'),.5))
    for (const lamp of [fire.m,fire.f]) {
      const {root,tip} = lamp.object
      const last = point(tip)
      for(const face of [a,b]) {
        const away = last.clone().sub(face), d = away.length()
        away.y *= .36
        last.addScaledVector(away.normalize(),free*.46*(1-ease(d,.198,.721)))
      }
      const axis = last.sub(root.position)
      axis.y = mix(axis.y,Math.max(.284,axis.y),free)
      aim(root,root.position,axis)
    }
  })
}

export function torches(r:Duet) {
  return {
    m:new Torch(r,r.m,r.v.beat!=='descent'),
    f:new Torch(r,r.f,false),
  }
}
export type Pair = ReturnType<typeof torches>
