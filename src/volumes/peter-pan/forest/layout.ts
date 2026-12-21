import { MathUtils } from 'three'
import { half, PI, type XYZ } from '../../../world/workshop'
import type { Visit } from '../story'

const { abs, cos, hypot, max, min, sin } = Math
const { lerp, smoothstep } = MathUtils

// The mark is the axis of the shaft, not the point on the bark. Facing out
// is important both to the blocking and to the cut in the collision plan.
function door(x: number, z: number, yaw: number, radius: number) {
  return { x, z, yaw, radius }
}
export const trees = {
  curly: door(-5.45, 5.4, half, .34),
  tootles: door(-5.45, -3.75, half, .33),
  twin1: door(-2.65, -5.1, 0, .32),
  peter: door(0, -5.95, 0, .31),
  twin2: door(2.65, -5.1, 0, .325),
  nibs: door(5.45, -3.75, -half, .35),
  slightly: door(5.45, 5.4, -half, .51),
  wendy: door(-3.1, 7.85, PI, .33),
  john: door(3.1, 7.85, PI, .335),
  michael: door(0, 9.3, PI, .285),
}
export type Tenant = keyof typeof trees
export const vent = { x: 2.85, z: .55, radius: .147 }
export const perch: XYZ = [-3.3, 2.78, 1.85]
export const spring = { x: 11.4, z: -10.6 }
export const grotto = { x: spring.x, z: -13.19 }
export const shelter = { x: -13.3, z: 12 }
export const tide = -.15

export function siteOf(v: Visit) {
  switch (v.venue) {
    case 'glade': case 'gulch': case 'canopy': return v.venue
    case 'trail': return v.chapter === 5 ? 'cane' : v.chapter === 12 ? 'hillock' : 'shore'
    default: throw new Error(`No Neverwood in ${v.id}`)
  }
}
export type Site = ReturnType<typeof siteOf>

export function tenants(v: Visit): Tenant[] {
  if (v.venue === 'glade' || v.venue === 'gulch') {
    return (Object.keys(trees) as Tenant[]).slice(0, v.chapter < 7 ? 7 : 10)
  }
  return v.beat === 'snow' ? ['peter'] : []
}

export function streamZ(x: number) {
  return -5.6 + smoothstep(abs(x), 1, 5) * (.76 * sin(.51 * x) + .28 * sin(1.06 * x))
}

export function beach(z: number) {
  return 6 + smoothstep(abs(z), 2.5, 8) * (1.28 * sin(.41 * z) + .47 * cos(.81 * z))
}

// Distance fields are shared by the worn earth, the flowering verges and
// the thick brush. Each byway comes back to the central action by a loop.
export function trail(site: Site, x: number, z: number) {
  const way = site === 'cane' || site === 'hillock' || site === 'shore'
  const lane = abs(z - (way ? .85 : .48) * sin(.34 * x))
  const out = abs(abs(x) - 10.33 - .212 * z - 1.26 * sin(.59 * z + .24 * x))
  const back = abs(z - 11.1 - 1.02 * cos(.41 * x))
  const fork = abs(abs(x) - 5.72 - 1.4 * cos(z * .71) - .52 * z)
  const ridge = abs(z + 10.31 - 1.46 * cos(.53 * x))
  const spur = site === 'hillock' && z < 0 ? abs(x) : 100
  return min(lane, out, back, ridge, spur, z > 0 ? fork : 100)
}

/** The unbroken sward is also the floor under the portable house. Extend
 * it west through the wood for the four carriers and across the relay. */
function sward(site: Site, x: number, z: number) {
  const ax = abs(x)
  if (site === 'glade' || site === 'gulch') {
    return min(max(ax - 6.75, -7.3 - z, z - 10.7), max(abs(z) - 3.65, ax - 10.7),
      max(-17.8 - x, x, abs(z) - 2.5))
  }
  return min(max(ax - 17.8, abs(z) - 2.44), max(ax - 4.4, z - 6.85, -3.4 - z),
    site === 'shore' ? max(ax - 1.6, -7.45 - z, z) : 100)
}

export function springRadius(x: number, z: number) {
  return hypot((x - spring.x) * .87, z - spring.z)
}

// s.heightAt is evaluated continuously by both the guide and the reader.
// The little humps break the silhouette of the two banks, not the footpath.
export function ground(site: Site, x: number, z: number) {
  const ax = abs(x)
  const apron = smoothstep(sward(site, x, z), 0, 3.8)
  const roll = .47 + .32 * cos(.43 * x + .38 * z) + .33 * sin(.19 * x - .54 * z)
    + .081 * sin(1.24 * z + x) * cos(1.77 * x) + .036 * cos(3.69 * z - 2.12 * x)
  let y = roll * apron
  if (site === 'gulch') {
    y += smoothstep(abs(z) + .17 * ax, 10.9, 18.5) * (1.6 + sin(.82 * x))
  }
  const hollow = hypot(x - shelter.x, z - shelter.z)
  y = lerp(.52, y, smoothstep(hollow, 2.82, 5.2))
  if (site === 'shore') {
    const edge = x - beach(z)
    const sand = edge < 0 ? tide * smoothstep(edge, -1, 0) : tide - min(6.24, .3 * edge)
    return lerp(y, sand, smoothstep(edge, -4, -1))
  }
  if (site === 'hillock') {
    const hill = smoothstep(-z, 5.38, 9) * (1 - smoothstep(-z, 11.72, 16.6))
    y = lerp(y, 1.65 * hill, 1 - smoothstep(ax, 2.42, 7.53))
    const bank = abs(z - streamZ(x))
    const bed = -.56 + .097 * sin(.98 * x)
    y = lerp(bed, y, smoothstep(bank, .39, 1.41))
  }
  const pool = springRadius(x, z)
  y = lerp(.63, y, smoothstep(hypot(x - 13.28, z - 12.47), 2.1, 3.7))
  // A stone shelf continues behind the waterfall under the overhang.
  y = lerp(.12, y, smoothstep(pool, 3.1, 5.7))
  y = lerp(-.61, y, smoothstep(pool, 1.44, 2.89))
  if (site === 'gulch') {
    const shelf = max(abs(x - grotto.x) - .79, abs(z - grotto.z - .61) - 1.23)
    y = lerp(.086, y, smoothstep(shelf, 0, .91))
  }
  // Break to a second, more mountainous island behind the playable wood.
  const range = hypot(x, z)
  return y + smoothstep(range, 23, 59) * (4.6 + 3.6 * sin(.17 * x - .083 * z) + 1.71 * cos(.31 * x + .34 * z))
}

export const bridge = (z: number) => .016 + .13 * sin(PI * (-z - 4.19) / 2.96) + .27 * (-z - 4.19)

export function floor(site: Site, x: number, z: number) {
  if (site === 'canopy') return 0
  if (site === 'hillock' && abs(x) <= 1.02 && z <= -4.19 && z >= -7.15) return bridge(z)
  return ground(site, x, z)
}

// Planting exclusion, not a collision boundary. Keep the routes out of
// the clearing, spaces for the lookouts and the whole stand approach free.
export function protectedGround(site: Site, x: number, z: number, margin: number) {
  if (sward(site, x, z) < margin || hypot(x - shelter.x, z - 11.5) < margin + 2.8) return true
  if (site === 'shore') return x > beach(z) - margin - 2.35
  if (site === 'hillock' && (abs(x) < 3.7 + margin && z < 0 || abs(z - streamZ(x)) < 1.46 + margin)) return true
  return springRadius(x, z) < margin + 3.2
}
