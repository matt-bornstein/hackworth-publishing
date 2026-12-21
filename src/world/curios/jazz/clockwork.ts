import { Group } from 'three'
import { paint } from '../../../furniture/finishes'
import { Workshop, tau, type P } from '../../../furniture/workshop'
import type { GatsbySetting } from '../../../story/settings'

export { brass, bronze, ebony, gilt, ivory, mahogany, paint, rosewood, satinwood, silver, tone,
  walnut, type Paint } from '../../../furniture/finishes'
export { front, mix, oval, pi, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
export { garland, leaf, rosette, screw, shell } from '../../../furniture/ornament'

export const { cos, sin, abs } = Math
export const O: P = [0, 0, 0]
export const enamel = (color: number) => paint('lacquer', color)
export const matt = (color: number) => paint('satin', color)
export const cloth = (color: number) => paint('batiste', color)
export const jade = enamel(0x117874), cherry = enamel(0xb4283a), china = enamel(0xfff2d7)
export const ink = enamel(0x163455), lagoon = enamel(0x55b9b0), lilac = enamel(0x9871ad)
export const marigold = enamel(0xffb52f), leafGreen = enamel(0x548643), blush = enamel(0xf69187)
export const cocoa = matt(0x643127), ginger = matt(0xd58b41), pearl = enamel(0xffefd9)
export const coal = matt(0x26202a), straw = cloth(0xedc176), wine = cloth(0x97263e)
export const glass = paint('glass', 0xcdfaff)

/** All poses are functions of phase (one turn per performance), never
 * integrated velocities: jump cuts and the very first frame work alike. */
type Performance = (parent: Group) => (phase: number) => void
export function toy(title: string, joke: string, period: number, build: Performance) {
  return { title, joke, period, build }
}
export type Chapter = Partial<Record<GatsbySetting['id'], ReturnType<typeof toy>>>

export function hinge(parent: Group, [x,y,z]: P, yaw = 0, scale = 1) {
  const g = new Group()
  g.position.set(x,y,z)
  g.rotation.y = yaw
  g.scale.setScalar(scale)
  parent.add(g)
  return g
}

/** One rigid link of the automaton. Draw in centimetres, combining all the
 * stationary detail, including differently coloured pieces, per finish.
 * The workshop derives UVs from lengths; convert those to metres too. */
export function part(parent: Group, name: string, p: P, draw: (m: Workshop) => void, yaw = 0, scale = 1) {
  const g = hinge(parent, p, yaw, scale)
  g.name = name
  const m = new Workshop()
  draw(m)
  for (const [finish, batch] of m.batches) {
    for (let i = 0; i < batch.uv.length; i++) batch.uv[i] *= .01 * scale
    g.add(batch.mesh(finish))
  }
  return g
}

export const lift = (t: number) => .5 - .5 * cos(t)
export const beat = (t: number) => lift(t) ** 4
export const swing = (t: number) => Math.tanh(sin(t) * 3)
export const phase = (seconds: number, period: number) => tau * ((seconds / period) % 1)
