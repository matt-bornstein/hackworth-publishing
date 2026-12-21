import { brass, bronze, ebony, gilt, ivory, paint, rosewood, satinwood, silver, walnut } from '../../../furniture/finishes'
import { front, mix, radial, ring, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { bell } from '../../../cast/fitting/pattern'
import { clamp } from '../phrasing'

const { sin, cos, PI, abs, max, min } = Math
const varnish = paint('veneer', 0xc57232), edge = paint('lacquer', 0x602517)
const gut = paint('satin', 0xe7c592), reed = paint('veneer', 0xad622b)
const root: P = [0, 0, 0]

// Lower bout, corners, waist and upper bout; observed in the plane of
// the ribs. The bridge is at z=0, the nut 321 mm farther along +Z.
const sections = [
  [-.196, .005], [-.192, .034], [-.182, .059], [-.166, .081], [-.142, .096],
  [-.117, .103], [-.088, .098], [-.061, .082], [-.05, .084], [-.046, .073],
  [-.027, .058], [-.003, .054], [.024, .056], [.042, .065], [.05, .075],
  [.055, .072], [.09, .083], [.117, .077], [.143, .055], [.155, .034], [.16, .014],
]
function half(z: number) {
  const j = min(sections.length - 2, max(0, sections.findLastIndex(([a]) => z >= a)))
  const [a, from] = sections[j], [b, to] = sections[j + 1]
  const tangent = (i: number) => {
    const before = sections[max(0, i - 1)], after = sections[min(sections.length - 1, i + 1)]
    return (after[1] - before[1]) / (after[0] - before[0])
  }
  const t = clamp((z - a) / (b - a))
  return mix(from, to, t * t * (3 - 2 * t)) +
    (b - a) * t * (1 - t) * ((1 - t) * tangent(j) - t * tangent(j + 1))
}
const rise = (x: number, z: number) => .015 * max(0, sin(PI * (z + .196) / .356) *
  (1 - (x / half(z)) ** 2)) ** .773
const course = [-.0162, -.0054, .0054, .0162]
export function stringAt(i: number, z: number): P {
  const h = z / .321
  const x = course[i], y = .0495 - 10.6 * x * x
  return [x * (1 - .412 * h), mix(y, .0365 - 4.2 * x * x, h), z]
}

function body(m: Workshop) {
  const n = 124
  const zAt = (t: number) => mix(-.196, .16, t)
  const side = sequence<XY>(n + 1, i => {
    const z = zAt(1 - i / n)
    return [half(z), z]
  })
  const outline = side.concat(side.toReversed().map(([x, z]): XY => [-x, z]))
  const ribs = outline.map(([x, z]): XY => [.982 * x, .987 * z])
  m.mould(edge, root, [[-.033, outline], [-.03, outline, .76], [-.029, ribs, .52]], false)
  m.mould(varnish, root, [[-.029, ribs, .81], [-.004, ribs]], false)
  m.mould(edge, root, [[-.004, ribs], [-.003, outline, .68], [0, outline]], false)
  for (const k of signs) {
    // The spruce is arched continuously right up to both edges of each
    // sound hole. Form actual apertures and return the cut into the box.
    const slit = (z: number, flank: number) => {
      const u = clamp((z + .049) / .087)
      const a = min(.72 * half(z), .036 + .0071 * cos(PI * u) - .0027 * sin(2 * PI * u))
      const cut = .00145 + .0038 * bell(u, .083, .054) + .0033 * bell(u, .916, .048)
      return a + flank * cut * min(1, min(u, 1 - u) * 13)
    }
    for (const flank of signs) {
      m.patch(varnish, 14, n, (u, t) => {
        const z = zAt(t), lip = slit(z, flank)
        const x = k * (flank < 0 ? lip * u : mix(lip, half(z), u))
        return [x, rise(x, z), z, .862 + .138 * cos(177 * x + 3.71 * z), z * 3, x * 1.71]
      }, false, k > 0)
      m.patch(edge, 1, 32, (u, t) => {
        const z = zAt((51 + t * 32) / n), x = k * slit(z, flank)
        return [x, rise(x, z) - .0032 * u, z, 1 - .76 * u]
      }, false, k === flank)
    }
    m.patch(rosewood, 19, n, (u, t) => {
      const z = zAt(t), x = k * half(z) * u
      return [x, -.033 - .839 * rise(x, z), z, .89 + .11 * cos(299 * z + k * u), z * 2, x]
    }, false, k < 0)
    // The bare inner back can be seen through the f-holes.
    m.patch(walnut, 8, 44, (u, t) => {
      const z = zAt(t), x = k * half(z) * u
      return [x, -.029 - .837 * rise(x, z), z, .47]
    }, false, k > 0)
  }
  for (const [d, colour] of [[.947, ebony], [.96, gut], [.972, ebony]] as const) {
    const fillet = (back: boolean) => outline.map(([x, z]): P => {
      const u = d * x, w = z * (.645 + .355 * d), h = rise(u, w)
      return [u, back ? -.033 - .839 * h : h, w]
    })
    m.tube(colour, fillet(false), .00064, 5, 0, true)
    m.tube(colour, fillet(true), .00061, 5, 0, true)
  }
  m.at([0, -.017, -.199], front, () => m.turn(ebony, root,
    [[-.012, .005], [-.01, .008], [-.002, .007], [0, .004], [.016, .006]], 16))
  for (const k of signs) m.tube(gut, [[0, -.017, -.205], [k * .007, .001, -.196], [k * .006, .014, -.166]], .0017, 7, 12)
  const tail: XY[] = [[.018, -.069], [.022, -.079], [.014, -.115], [.01, -.17],
    [-.01, -.17], [-.014, -.115], [-.022, -.079], [-.018, -.069]]
  m.at([0, .033, 0], [-.093, 0, 0], () => {
    m.mould(ebony, root, [[-.007, tail], [.001, tail]])
    m.rod(ivory, [-.018, .002, -.077], [.018, .002, -.077], .00148)
    m.tube(gilt, [[-.008, .001, -.101], [0, .001, -.091], [.008, .001, -.101],
      [0, .001, -.126]], .00077, 5, 16, true)
  })
}

function scroll(m: Workshop) {
  m.tube(satinwood, [[0, -.016, .147], [0, -.012, .167], [0, .009, .182], [0, .009, .225],
    [0, .015, .318], [0, .007, .346]], [.021, .022, .016, .015, .013], 20, 29)
  const wedge: XY[] = [[.013, .321], [.022, .058], [-.022, .058], [-.013, .321]]
  m.mould(ebony, [0, .026, 0], [[-.007, wedge], [.002, wedge]], false)
  m.face(ebony, [0, .019, 0], wedge, true)
  const height = (x: number, t: number) => .0418 - .0073 * t - 8.41 * x * x
  m.patch(ebony, 18, 23, (u, t) => {
    const x = (u - .5) * mix(.044, .026, t)
    return [x, height(x, t), mix(.058, .321, t), .98 - .18 * abs(2 * u - 1)]
  }, false, true)
  for (const t of [0, 1]) m.patch(ebony, 18, 2, (u, w) => {
    const x = (u - .5) * mix(.044, .026, t)
    return [x, mix(.028, height(x, t), w), mix(.058, .321, t)]
  }, false, !t)
  for (const k of signs) {
    m.patch(ebony, 2, 23, (u, t) => {
      const x = k * mix(.022, .013, t)
      return [x, mix(.028, height(x, t), u), mix(.058, .321, t)]
    }, false, k < 0)
    m.tube(varnish, [[.011 * k, .016, .32], [.012 * k, .009, .338], [.009 * k, .002, .391],
      [.008 * k, .008, .412]], [.007, .006, .005, .009], 13, 21)
    const spiral = sequence<P>(53, j => {
      const a = j * PI / 13, r = .021 * (1 - j / 58)
      return [k * (.007 + .00016 * j), .006 - r * cos(a), .414 + r * sin(a)]
    })
    m.tube(varnish, spiral, [.009, .0048, .0021], 10)
    m.tube(edge, spiral.map(([x, y, z]) => [x * 1.29, y, z]), .00108)
  }
  m.block(ivory, [0, .0335, .32], [.027, .0044, .0047], .0014)
  for (let i = 0; i < 4; i++) {
    const x = course[i] * .843, k = i % 2 ? -1 : 1, z = .341 + i * .0157
    m.at([0, .012 - i * .0027, z], [0, 0, -k * PI / 2], () => {
      m.turn(ebony, root, [[-.017, .0032], [.017, .0043], [.023, .0053], [.027, .0048]], 12)
      m.hoop(gilt, [0, .018, 0], .0047, .00074, 12)
      m.bead(ebony, [0, .033, 0], [.0038, .009, .012], 16, 9)
      m.bead(ivory, [0, .042, 0], [.0031, .0016, .0031])
    })
    m.tube(i < 2 ? silver : gut, [[x, .025, -.087], [x, .028, -.073], stringAt(i, 0), stringAt(i, .321),
      [x * .48, .016 - i * .0027, z]], .00061 - i * .000077, 8)
    m.bead(ivory, [x, .026, -.086], .00192)
  }
}

function bridge(m: Workshop) {
  // Faces and inner returns share their contours; there is no plate
  // backing the central heart or either kidney.
  const points: XY[] = [[.022, -.013], [.014, -.014], [.01, -.019], [-.01, -.019],
    [-.014, -.014], [-.022, -.013], [-.018, -.025], [-.02, -.042], [-.0163, -.0467],
    [-.0054, -.0492], [.0054, -.0492], [.0163, -.0467], [.021, -.042], [.018, -.024]]
  const heart = sequence<XY>(31, j => {
    const a = tau * j / 31
    return [.0053 * sin(a) ** 3, -.036 - .0034 * (cos(a) - .43 * cos(2 * a))]
  })
  const holes = [heart, ...signs.map(k => ring(.0033, 16, .0051).map(([x, y]): XY =>
    [.0111 * k + x, -.029 + y + k * x * .33]))]
  m.at(root, front, () => {
    for (const contour of [points, ...holes]) {
      const path = contour.toReversed()
      m.mould(satinwood, root, [[-.002, path], [.002, path]], false)
    }
    for (const k of signs) m.face(satinwood, [0, k * .002, 0], points, k < 0, undefined, holes)
  })
}

export function violin(m: Workshop) {
  body(m)
  bridge(m)
  scroll(m)
}

export const hairY = -.022
export function bow(m: Workshop) {
  // Outward camber of the older bow; open frog, no modern chin rest,
  // shoulder pad, adjuster on the violin or electric pickup.
  const wood = paint('veneer', 0x9e4929)
  m.tube(wood, [[-.069, .003, 0], [.06, .003, 0], [.32, .014, 0], [.563, .009, 0], [.626, .001, 0]],
    [.0051, .0047, .0038, .0032, .0027], 13, 39)
  m.at([-.051, .003, 0], [0, 0, PI / 2], () => {
    m.turn(ebony, root, [[-.004, .0055], [.012, .0068], [.019, .0068], [.021, .005]], 10)
    for (const y of [.003, .016]) m.hoop(gilt, [0, y, 0], .0062, .00077, 16)
  })
  m.block(ebony, [-.017, -.009, 0], [.039, .025, .012], .002)
  m.block(ivory, [.622, -.009, 0], [.012, .027, .009], .0023)
  for (const k of signs) m.bead(ivory, [-.017, -.01, k * .0057], [.003, .003, .0012])
  for (let j = -5; j <= 5; j++) m.rod(j % 3 ? ivory : gut, [0, hairY, .00079 * j],
    [.618, hairY, .00079 * j], .0004, .0004, 6)
  m.tube(brass, sequence(168, j => [.021 + .000164 * j, .003 + .0048 * cos(j * PI / 4),
    .0048 * sin(j * PI / 4)]), .00061, 5)
}

export const holes = [-.144, -.166, -.189, -.264, -.286, -.309]
export const bore = (y: number) => .0116 - .0178 * y

export function piffero(m: Workshop) {
  const inner = paint('veneer', 0x402319)
  // Wrap the bore around the cut-outs. Each pass has its own register;
  // the closing fingertip is keyed to this same table of six holes.
  const edge = (i: number) => i === 0 ? -.077 : i === holes.length ? -.369 : (holes[i] + holes[i - 1]) * .5
  holes.forEach((y, i) => {
    const r = .00421
    for (const [a, b] of [[edge(i + 1), y - r], [y + r, edge(i)]])
      m.turn(reed, root, [[a, bore(a)], [b, bore(b)]], 44, 1, false)
    m.patch(reed, 44, 16, (u, t) => {
      const h = y - r * cos(PI * t), radius = bore(h)
      const cut = Math.asin(r * sin(t * PI) / radius)
      const a = mix(cut, tau - cut, u)
      return [radius * sin(a), h, radius * cos(a), .94 + .048 * cos(7 * a), h, .13 * u]
    })
    m.at([0, y, bore(y)], front, () => {
      m.hoop(gut, root, r, .00091, 20)
      m.turn(inner, root, [[0, r], [-.006, r * .86]], 20, 1, false)
    })
  })
  m.turn(inner, root, [[-.079, .007], [-.371, .011]], 32, 1, false)
  m.turn(reed, root, [[-.077, bore(-.077)], [-.076, .018], [-.071, .018],
    [-.069, .015], [-.058, .013], [-.054, .019], [-.051, .017], [-.047, .011],
    [-.044, .007], [-.022, .0044]], 32)
  m.turn(gut, root, [[-.023, .0044], [-.017, .006], [0, .0048]], 18, .41)
  for (const y of [-.053, -.102, -.217, -.232, -.344, -.359]) {
    m.hoop(ebony, [0, y, 0], bore(y) + .001, .0024, 32)
    m.hoop(gilt, [0, y + .004, 0], bore(y) + .001, .0013, 32)
  }
  m.turn(reed, root, [[-.504, .046], [-.503, .056], [-.502, .061], [-.497, .061],
    [-.493, .054], [-.486, .047], [-.466, .035], [-.427, .025], [-.382, .021],
    [-.38, .023], [-.375, .025], [-.369, bore(-.369)]], 48, 1, false)
  m.turn(inner, root, [[-.368, .011], [-.446, .021], [-.482, .033], [-.504, .046]], 42, 1, false)
  m.hoop(almond, [0, -.498, 0], .0599, .0029, 48)
  m.hoop(gilt, [0, -.484, 0], .045, .0023, 44)
  m.flutes(walnut, root, 20, [[-.418, .026, .0028], [-.402, .024, .0017], [-.388, .0224, .0016]])
}

const almond = paint('satin', 0xc49764)
export const drumR = .156
export const slots = 8
export function tamburello(m: Workshop) {
  const red = paint('lacquer', 0xa53125), skin = paint('batiste', 0xdfbe8f)
  const r = drumR
  for (const dy of [-.055, -.014]) {
    const h = dy < -.05 ? .014 : .0124
    m.turn(varnish, [0, dy, 0], [[0, r - .008], [0, r], [h, r], [h, r - .008],
      [0, r - .008]], 80, 1, false)
    m.hoop(red, [0, dy + .007, 0], r, .003, 64)
  }
  radial(slots, a => {
    const gap = .147, angle = PI / slots - gap
    const panel = sequence<XY>(12, j => [r * sin(a + angle * (2 * j / 11 - 1)), r * cos(a + angle * (2 * j / 11 - 1))])
    panel.push(...panel.toReversed().map(([x, z]): XY => [.952 * x, .952 * z]))
    m.mould(rosewood, root, [[-.041, panel], [-.014, panel]])
    const b = a + PI / slots
    m.rod(brass, [r * sin(b), -.049, r * cos(b)], [r * sin(b), -.004, r * cos(b)], .00184)
    m.at([r * sin(a), -.028, r * cos(a)], [0, a, 0], () => {
      m.bead(gilt, root, [.0065, .0065, .0025], 12, 6)
      for (const k of signs)
        m.tube(brass, [[k * .024, .009, -.001], [k * .017, .002, .001],
          [k * .02, -.008, 0], [k * .009, -.008, .001], [0, 0, .002]], .0013, 6, 11)
    })
  })
  m.disc(skin, [0, -.0008, 0], r, .0016, 88)
  m.hoop(almond, [0, -.0015, 0], r - .001, .0032, 80, 8)
  m.hoop(rosewood, [0, .00021, 0], r - .011, .00073, 80)
  radial(54, (a, i) => {
    const b = a + .026
    m.tube(i % 2 ? gut : ivory, [[.146 * sin(a), .0008, .146 * cos(a)], [.156 * sin(b), .0013, .156 * cos(b)],
      [.157 * sin(b), -.009, .157 * cos(b)]], .00086, 5, 5)
  })
}

export function plates(m: Workshop) {
  for (const k of signs) {
    m.at([0, .002 * k, 0], [k < 0 ? PI : 0, 0, 0], () => {
      m.turn(brass, root, [[.003, .0023], [.003, .008], [.001, .011], [0, .019],
        [.001, .019], [.002, .011], [.004, .008], [.004, .0023]], 26, 1, false)
      m.hoop(bronze, [0, .00196, 0], .012, .00078)
      m.hoop(gilt, [0, .001, 0], .018, .00062)
    })
  }
}
