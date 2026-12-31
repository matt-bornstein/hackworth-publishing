import { Color, Vector3 as V } from 'three'
import { atlas, Growth, radial, turn, type Dye } from '../../../world/botany/growth'
import { random } from '../../../world/workshop'

export { radial, spiral, turn } from '../../../world/botany/growth'
export type Path = (t: number) => V
export type Stain = (colour: Color, t: number, angle: number) => void
const { cos, sin, PI } = Math
export const chalk = new Color(0xfff6da), sepia = new Color(0x5b3e2b)
export const off = (p: V, a: number, r: number, h = 0) => radial(a, r, h).add(p)
export const arc = (p: V, a: number, r: number, h: number, bow = 0, lean = 0): Path =>
  t => off(p, a, r*t + lean*sin(PI*t), h*t + bow*sin(PI*t))

/** A single indexed drawing, from the roots to the last fleck of pollen.
 * Keep the random stream for *structure* alone: a vine must not lose its
 * pods or move their attachment points when it changes resolution. */
export class Sprout extends Growth {
  readonly rng: () => number
  readonly lod: number

  constructor(lod: number, seed: number, flex?: (p: V) => number) {
    super(flex)
    this.lod = lod
    this.rng = random(14838 + seed*79273)
  }

  steps(near: number, bed: number, far: number) {
    return this.lod === 0 ? near : this.lod === 1 ? bed : far
  }

  stroke(path: Path, r: number, end: number, colour: Dye, steps = this.steps(7,4,2), sides = this.steps(7,5,3)) {
    const points = Array.from({length: steps+1}, (_,i) => path(i/steps))
    this.sweep(points, points.map((_,i) => r + (end-r)*i/steps), sides, colour)
  }

  /** Carry a section round bends so the ridges, watercolour and longitudinal
   * grain stay in register. A cap is a fan, never a ring of zero-area faces. */
  body(path: Path, rows: number, sides: number, radius: (t: number, a: number) => number,
    dye: Dye, paint?: Stain, depth = 1, tile = 2) {
    const spine = Array.from({length: rows+1}, (_,i) => path(i/rows))
    const axis = new V(), side = new V(1,0,0), front = new V()
    const base = new Color(dye), c = new Color()
    const root = this.point(spine[0], base, .71, ...atlas(tile, .5, 0))
    for (let j=0; j<=rows; j++) {
      const t = j/rows
      axis.subVectors(spine[Math.min(j+1,rows)], spine[Math.max(j-1,0)]).normalize()
      if (Math.abs(axis.dot(side)) > .995) {
        if (Math.abs(axis.y)<.9) side.set(0,1,0)
        else side.set(1,0,0)
      }
      front.crossVectors(side,axis).normalize()
      side.crossVectors(axis,front)
      for (let i=0; i<=sides; i++) {
        const a = i===sides ? 0 : turn*i/sides
        const r = radius(t,a)
        const p = spine[j].clone().addScaledVector(side,r*sin(a)).addScaledVector(front,depth*r*cos(a))
        c.copy(base)
        paint?.(c,t,a)
        this.point(p, c, .98 + .105*cos(a+.7), ...atlas(tile,i/sides,t))
      }
      if (j) this.row(sides+1, true)
    }
    const tip = this.point(spine[rows], c, 1.06, ...atlas(tile,.5,1))
    for (let i=0; i<sides; i++) {
      this.face(root, root+i+2, root+i+1)
      this.face(tip, tip-sides-1+i, tip-sides+i)
    }
  }

  /** Little spheres and ovoids, from stem scar down to blossom end. */
  pip(p: V, r: number, h: number, dye: Dye, sides = this.steps(12,8,5), paint?: Stain) {
    const rows = Math.max(3,Math.round(sides*.57))
    const base = new Color(dye), c = new Color()
    const top = this.point(p.clone().setY(p.y+h), base, 1.16, ...atlas(1,.5,0))
    for (let j=1; j<rows; j++) {
      const t = j/rows, y = h*cos(PI*t)
      for (let i=0; i<=sides; i++) {
        const a = i===sides ? 0 : -turn*i/sides
        c.copy(base)
        paint?.(c,t,a)
        const q = off(p,a,r*sin(PI*t),y)
        this.point(q, c, 1.15 - .39*t + .097*cos(a+.8), ...atlas(1,1-i/sides,t))
      }
      if (j>1) this.row(sides+1, true)
    }
    const bottom = this.point(p.clone().setY(p.y-h), base, .73, ...atlas(1,.5,1))
    for (let i=0; i<sides; i++) {
      this.face(top, top+2+i, top+1+i)
      this.face(bottom, bottom-sides-1+i, bottom-sides+i)
    }
  }
}

/** Reserve a crescent of white paper high on each ripe fruit. */
export const reserve: Stain = (c,t,a) => {
  const d = Math.max(0, 1 - 35*(t-.32)**2 - 5*(1-cos(a+.64)))
  c.lerp(chalk, .69*d*d)
}
