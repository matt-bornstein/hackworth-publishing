import { MathUtils } from 'three'
import type { Visit } from '../story'
import { at } from '../time'

const { sin, cos, abs, hypot, max } = Math
const { smoothstep: ease, lerp } = MathUtils

// Heights in metres, on the source-paragraph clock. Continue the same flood
// through the cut to The Never Bird. Chop is separate: a swimmer can still
// gauge the height of a boat's gunwale against the mean level on either side.
const ebb = -.40
const flood: [paragraph: number, height: number][] = [
  [137, ebb], [at(8,139,'water was rising')-.19, -.322], [140, -.26],
  [at(8,141,'growing smaller'), -.211], [153, -.10], [153.94, -.078],
  [162, -.02], [164, -.012], // chapter IX starts here
  [165, -.007], [163 + at(9,2,'nibbling'), .002], [163 + at(9,2,'feet'), .01],
  [165.31, .021], [167.6, .048], [181, .10], [185, .18], [186, .29],
]

/** Local paragraph + fraction, as in the blocking tracks, not a caption ID. */
export function seaLevel(v: Visit, p: number) {
  if (v.chapter !== 8 && v.chapter !== 9) return ebb
  const line = v.chapter === 8 ? p : 163 + p
  if (line <= flood[0][0]) return ebb
  for (let i = 1; i < flood.length; i++) {
    const [end, high] = flood[i]
    if (line <= end) {
      const [begin, low] = flood[i - 1]
      return lerp(low, high, (line - begin) / (end - begin))
    }
  }
  return flood.at(-1)![1]
}

// Smooth at both lips of each navigable gut. Inside the gullies the floor
// drops below the swimmers; the walkable tidal flats remain contiguous
// around their ends and across the north and south shoulders of the rock.
function gut(x: number, z: number) {
  return ease(abs(x), 2.94, 3.35) * (1 - ease(abs(z), 2, 2.36)) * (1 - ease(x, 9.2, 9.8))
}

export function rockHeight(x: number, z: number, r = hypot(x, z)) {
  if (r <= 1.05) return 0
  if (r > 3.55) return -10
  // The raised centre is a bed barely big enough for the whole company.
  // Long seams in the aprons, rounded by the sea, catch the climbing foam.
  const seams = .008 * sin(7 * x - 2 * z) * cos(3 * z + sin(8 * x))
    + .003 * sin(17 * z + 9 * x) * sin(26 * x)
  if (r < 2.35) {
    const u = (r - 1.05) / 1.30
    return -.09 * u * u + seams * u * (1 - u) * 2
  }
  if (r < 2.80) {
    const u = (r - 2.35) / .45
    return -.09 - .31 * u * (.2 + .8 * u) + 3 * seams * sin(Math.PI * u)
  }
  const slope = ebb - 1.14 * (r - 2.80) - gut(x, z) * 2.1 + 6 * seams * ease(r, 2.8, 3.3)
  // The bow socket is high above the water. A tongue of submerged slate
  // projects just far enough west to catch the rake of the actual stem.
  if (x >= 0 || abs(z) > .52) return slope
  const tongue = ebb - .13*(r-2.8) - 2.32*ease(r,3.055,3.35) - 3.1*ease(abs(z),.096,.51)
  return max(slope,tongue)
}

export function sandHeight(x: number, z: number) {
  // Clean wind-ripples give way to two distinct beaches. Flatten just the
  // apron of the discovery so both ends of the stone stand bear weight.
  const ripple = .011 * cos(16 * x + 3 * z + 2 * sin(2 * z - x))
  const dune = .054 * sin(1.31 * x + .57 * z) + .067 * cos(1.58 * z + sin(.93 * x))
  const rise = max(ease(x + .24 * sin(.9 * z), 9.46, 11.91),
    ease(z + .32 * cos(.87 * x), 8.92, 11.81))
  // Windrows of sand catch the eastern rim of the shallow rush vessel
  // while the rest is still in the wash (IX:23).
  const lip = ease(x,10.65,10.872) * (1-ease(x,10.9,11.4)) * (1-ease(abs(z-.56),.24,.88))
  const bed = -.718 + dune + ripple + 1.54 * rise + .046 * lip
  // A scoured run round the north of the rock carries the loaded boat
  // home, deep enough for the keel and spoons but still safe to wade.
  const run = ease(-z,1.8,2.28) * (1-ease(-z,8.19,9.11)) * (1-ease(x,9.1,9.72))
  const sweep = ease(z,1.85,2.32) * (1-ease(z,2.97,3.69)) * (1-ease(x,-4.1,-2.83))
  const flat = lerp(bed,-.859 + .27*dune + .66*ripple,max(run,sweep))
  const apron = 1 - ease(hypot(x + 8.4, z - 11.7), 1.71, 4.13)
  const back = ease(-z, 11.95, 12.65) * (1 - ease(abs(x), 7.6, 8.6))
  const offing = ease(max(abs(x), abs(z)), 14.5, 23)
  return lerp(flat - gut(x, z) * 1.86 - 2.19 * back, .78, apron) - 4.1 * offing
}

export const pools = [[-5.85, 7.76], [5.65, 7.88]] as const

/** Eroded oval basins in the raised fore-reef. Their wet rims disappear
 * one after the other as the tide floods the low channels between them. */
export function shelfHeight(x: number, z: number) {
  if (abs(x) > 9.7 || z < 4 || z > 11.9) return -10
  const [cx, cz] = pools[Number(x > 0)]
  const scallop = .049 * sin(4.3 * x + z) * cos(4.9 * z - 2.8 * x)
  const rim = hypot((x - cx) * .81, (z - cz) * 1.14) + scallop
  const shore = z + .27 * cos(.86 * x) + .09 * cos(3.62 * x)
  const bench = ease(shore, 4.24, 6.54) * (1 - ease(abs(x) + scallop, 7.43, 9.64))
    * (1 - ease(z, 9.37, 11.9)) * ease(rim, .48, 2.19)
  const veins = .018 * sin(8 * z + 4 * x + sin(x)) * cos(7 * x + z)
    + .046 * cos(2 * x - .91 * z) + .008 * sin(19 * x - 11 * z)
  return -.901 + bench * (1.47 + veins)
}

/** Physical surface shared by the observer, the casts and water shoaling. */
export function lagoonGround(x: number, z: number) {
  return max(rockHeight(x, z), sandHeight(x, z), shelfHeight(x, z))
}
