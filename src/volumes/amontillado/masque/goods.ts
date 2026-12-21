import { brass, bronze, ebony, gilt, ivory, paint, silver, walnut } from '../../../furniture/finishes'
import { front, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { volto } from '../campo/market'

const { cos, sin, PI } = Math
const origin: P = [0, 0, 0]
const crimson = paint('lacquer', 0x982e2c)

/** The mask on the maker's handle is from his own stall. The new line
 * of shell gold is laid down by the brush in market.ts. */
export const mount: P = [.074, .172, .017]
export function workpiece(m: Workshop) {
  m.at(mount, origin, () => volto(m, 1))
  m.turn(walnut, origin, [[-.094, .011], [-.087, .015], [-.074, .011],
    [.074, .0091], [.079, .013], [.084, .009], [.171, .0064]], 19)
  for (const y of [-.086, .072, .089, .159, .167]) m.hoop(brass, [0, y, 0], y > .096 ? .006 : .012, .0016, 16)
  m.bead(brass, [0, .172, 0], [.009, .012, .009], 14, 7)
}

export const brushTip = .149
export function brush(m: Workshop) {
  m.turn(ebony, origin, [[-.071, .0031], [-.054, .0052], [.107, .0059]], 14)
  m.turn(brass, origin, [[.103, .0061], [.107, .0071], [.112, .006], [.124, .005]], 13)
  for (const y of [.105, .116, .12]) m.hoop(bronze, [0, y, 0], .006, .0013, 13)
  m.turn(walnut, origin, [[.123, .0053], [.131, .0059], [.143, .0028]], 16)
  m.turn(gilt, origin, [[.142, .0032], [brushTip, .00092]], 14)
  radial(11, a => m.rod(ebony, [.0054 * sin(a), .123, .0054 * cos(a)],
    [.0024 * sin(a), .142, .0024 * cos(a)], .00061, .00036, 5))
}

export function glass(m: Workshop, mirror: boolean) {
  const h = mirror ? .203 : .137, metal = mirror ? silver : gilt
  const w = mirror ? .068 : .037, r = mirror ? .089 : w
  m.turn(mirror ? ebony : walnut, origin, [[-.071, .006], [-.067, .012], [-.056, .011],
    [-.048, .008], [.047, .009], [.062, .013], [.068, .008], [h - r, .006]], 18)
  m.flutes(metal, origin, 10, [[.054, .011, .002], [.063, .015, .003], [.081, .007, .001]], .273)
  m.at([0, h, 0], front, () => {
    const rim = ring(w, 48, r)
    m.turn(mirror ? silver : paint('glass', 0xdce5de), origin, [[-.0021, w], [.0021, w]], 52, r / w)
    m.outline(metal, origin, rim, .0046, 8)
    m.outline(brass, [0, -.001, 0], ring(w + .0067, 48, r + .0067), .0026, 6)
    radial(mirror ? 26 : 13, a => m.bead(gilt, [(w + .005) * sin(a), -.0036,
      (r + .005) * cos(a)], .00268, 9, 5))
    if (!mirror) return
    m.turn(crimson, [0, .0025, 0], [[0, w - .003], [.004, w - .004]], 46, 1.31)
    radial(11, a => m.tube(gilt, sequence(14, i => {
      const theta = tau * i / 14, u = .031 + .024 * cos(theta), v = .0077 * sin(theta)
      return [u * sin(a) + v * cos(a), .007, 1.284 * (u * cos(a) - v * sin(a))]
    }), .00134, 5, 0, true))
    m.bead(ivory, [0, .008, 0], [.012, .006, .016], 16, 6)
  })
}

export function coin(m: Workshop) {
  m.turn(gilt, origin, [[-.0014, .014], [-.0009, .016], [.0009, .016], [.0014, .014]], 36)
  for (const k of signs) {
    m.hoop(brass, [0, k * .00138, 0], .0118, .00067, 32)
    radial(19, a => m.bead(gilt, [.0136 * sin(a), .00142 * k, .0136 * cos(a)], .00073, 6, 4))
  }
  for (const k of signs) {
    m.rod(brass, [-.007, .00141, k * .007], [.007, .00141, -k * .007], .00112)
    m.tube(brass, [[.002, -.0014, .008 * k], [-.006, -.0014, .007 * k], [-.002, -.0014, 0],
      [.004, -.0014, .006 * k]], .0011, 5, 9)
  }
}

export function purse(m: Workshop) {
  const velvet = paint('damask', 0x482843)
  const skin = (u: number, t: number): P => {
    const a = tau * u, frill = .0067 * cos(14 * a + 3 * t)
    const r = .017 + .041 * sin(t * PI) ** .62 + frill
    return [r * sin(a), -.208 + .132 * t, .732 * r * cos(a)]
  }
  m.patch(velvet, 68, 23, (u, t) => [...skin(u, t), .89 + .108 * sin(14 * u * tau), u * .42, .15 * t], true)
  m.turn(velvet, [0, -.214, 0], [[0, .007], [.019, .034]], 28, .75)
  for (const t of [.153, .21, .832, .908]) {
    m.tube(gilt, sequence(72, i => skin(i / 72, t)), .00178, 6, 0, true)
  }
  radial(14, (a, j) => {
    m.tube(brass, sequence(16, i => skin(j / 14 + .015 * cos(PI * i / 16), .2 + .67 * i / 15)), .00076, 5)
    for (let k = 0; k < 5; k++) {
      const at = skin(j / 14, .336 + k * .091 + .042 * sin(a * 3))
      m.bead(k % 2 ? gilt : ivory, at, .003, 8, 4)
    }
  })
  m.hoop(gilt, [0, -.084, 0], .026, .0043)
  for (const k of signs) {
    m.tube(gilt, [[-.03, -.084, 0], [-.046, -.034, k * .011], [-.017, -.002, k * .008],
      [.019, 0, k * .008], [.046, -.037, k * .011], [.03, -.084, 0]], .0031, 8, 38, false, .034)
  }
  m.turn(velvet, [0, -.267, 0], [[0, .016], [.018, .014], [.034, .004], [.054, .007]], 16)
  m.bead(gilt, [0, -.219, 0], .0097)
}

export function spindle(m: Workshop) {
  m.turn(walnut, origin, [[-.083, .006], [-.078, .015], [.031, .011], [.043, .019], [.056, .018],
    [.058, .062], [.066, .062], [.068, .027], [.124, .027], [.127, .061], [.133, .061],
    [.135, .018], [.157, .01], [.166, .006]], 32)
  const silk = paint('damask', 0xb23545)
  m.turn(silk, origin, [[.067, .051], [.073, .055], [.121, .055], [.126, .053]], 40)
  for (const y of [.061, .131]) m.hoop(brass, [0, y, 0], .062, .00191, 36)
  for (const y of [.075, .115]) m.hoop(gilt, [0, y, 0], .055, .00181, 40)
  radial(8, a => m.bead(ebony, [.041 * sin(a), .133, .041 * cos(a)], [.004, .002, .004], 10, 6))
}

export function admission(m: Workshop) {
  const card = paint('batiste', 0xf0d5a1)
  m.block(card, origin, [.103, .0021, .159], .00081, .008)
  for (const k of signs) {
    m.outline(ebony, [0, k * .00109, 0], [[.044, .071], [.044, -.071], [-.044, -.071], [-.044, .071]], .00084)
    m.hoop(crimson, [0, k * .00113, 0], .036, .00083, 34)
    for (const side of signs) {
      m.tube(ebony, [[0, k * .00104, -.026], [side * .024, k * .00104, -.011],
        [side * .019, k * .00104, .019], [side * .026, k * .00104, .022]], .00197, 5, 13)
    }
    for (let j = -2; j <= 2; ++j)
      m.rod(brass, [j * .0054, k * .00117, -.018], [j * .0054, k * .00117, .016], .00063)
    m.rod(ebony, [-.018, k * .00113, .014], [.018, k * .00113, .014], .00118)
  }
  m.disc(crimson, [.026, .0034, .051], .013, .0041, 18)
  m.hoop(gilt, [.026, .0057, .051], .0078, .00094, 20)
}
