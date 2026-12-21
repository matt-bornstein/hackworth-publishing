import type { Vector3 } from 'three'
import { bell, ease, fade, type Anchor, type Dye, type Sheet } from './armature'

const { abs, cos, max, sin } = Math
export type Hide = (u: number, t: number, height: number) => [Vector3, Dye, Anchor]

/** Dress the *same* parameterized skin used below the shell. The lip sinks
 * back into it. No floating plaques on a bend, even over the last few joints
 * of a swimming tail. A taller midrib rises towards the trailing corner. */
export function scute(m: Sheet, hide: Hide, u: number, t: number, du: number, dt: number,
  rise: number, keel: number, phase: number, n=7) {
  const worn = .84+.137*sin(phase*1.78), skew = .114*cos(phase*4.3)
  m.patch(n,n,(s,q) => {
    const x = s*2-1, y = q*2-1
    const rim = max(abs(x),abs(y)), bevel = 1-ease(.64,1,rim)
    const joint = bell(x,skew*y,.212+.071*y)*(.69-.44*y)
    const pit = .138*sin(phase+7*x)*cos(8*y-phase) - .38*bell(x,.47,.126)*bell(y,.36,.134)
    const relief = rise*((.93+pit)*bevel-.16)+keel*joint*bevel
    const cross = x*(1-.118*y**6)+skew*y
    const down = y*(1-.139*x**6)+.086*sin(phase+4*x)
    const [p,ink,b] = hide(u+du*cross,t+dt*down,relief)
    return [p,fade(ink,worn*(.85+.62*bevel+.19*pit+.26*joint)),b]
  })
}
