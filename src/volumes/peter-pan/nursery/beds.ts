import type { Group } from 'three'
import { brass, bronze, gilt, paint, rosewood, satinwood, tone, walnut } from '../../../furniture/finishes'
import { leaf, rosette, screw } from '../../../furniture/ornament'
import { capitonne } from '../../../furniture/seamwork'
import { cushion } from '../../../furniture/upholstery'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { group } from '../../../world/workshop'
import { blued, carve, clamp, cut, footprint, honey, milk, origin, pleat, scan, thread, type House } from './workroom'

const { abs, cos, exp, sin } = Math
const green = paint('lacquer', 0x385657), blue = paint('lacquer', 0x356485)
const trim = paint('batiste', 0x9b4b40)

// Porcelain and brass collars on iron tube. The acorn button belongs to the
// very top of the post – its crown is also the perch for the last crow.
function post(m: Workshop, x: number, z: number, top: number) {
  m.at([x, 0, z], origin, () => {
    m.at([0, .029, -.009], [0, 0, pi / 2], () => {
      m.disc(blued, origin, .029, .029, 22)
      for (const k of signs) {
        m.block(brush, [.019, k * .017, .004], [.053, .006, .028], .003)
        screw(m, [0, k * .022, 0], .008, brass)
      }
    })
    m.turn(green, origin, [[.042, .019], [.059, .03], [.073, .03], [.089, .023],
      [.258, .023], [.266, .03], [.29, .033], [.379, .032], [.393, .023], [top - .183, .021]], 22)
    for (const y of [.08, .259, .359, top - .215]) {
      m.turn(brass, [0, y, 0], [[-.011, .025], [-.006, .033], [0, .034], [.011, .026]], 20)
    }
    m.turn(milk, origin, [[top - .205, .022], [top - .18, .032], [top - .146, .029],
      [top - .139, .021]], 26)
    radial(8, a => m.at([0, top - .162, 0], [0, a, 0], () => {
      leaf(m, blue, [0, -.011, .031], .024, .006, .002)
    }))
    m.turn(brass, [0, top, 0], [[-.148, .03], [-.141, .034], [-.126, .031],
      [-.118, .018], [-.101, .015], [-.086, .038], [-.073, .042], [-.067, .04]], 28)
    m.turn(gilt, [0, top, 0], [[-.072, .037], [-.066, .042], [-.041, .039], [-.019, .031],
      [-.009, .024], [-.002, .015], [0, 0]], 28)
    m.hoop(bronze, [0, top - .068, 0], .041, .003, 26)
  })
}
const brush = paint('metal', 0x856448)

function rails(m: Workshop, high: boolean) {
  const z = high ? -.93 : .93, crown = high ? 1.22 : .94
  for (const k of signs) post(m, .47 * k, z, crown)
  const arc = (x: number) => crown - .177 + .062 * (1 - (x / .47) ** 2)
  const span = (offset: number) => sequence<P>(49, j => {
    const x = .47 * (j / 24 - 1)
    return [x, arc(x) - offset, z]
  })
  m.tube(brush, span(0), .017, 14)
  m.tube(gilt, span(-.014), .005, 8)
  m.tube(green, span(.057), .012, 12)
  const bottom = high ? .515 : .48
  m.rod(green, [-.47, bottom, z], [.47, bottom, z], .019, .019, 12)
  for (let i = -4; i <= 4; i++) {
    const x = .09 * i, h = arc(x) - .057
    m.rod(green, [x, bottom, z], [x, h, z], .009, .009, 11)
    for (const y of [bottom + .012, h - .018]) {
      m.turn(brass, [x, y, z], [[-.012, .013], [0, .018], [.014, .015], [.022, .009]], 14)
    }
    if (i % 2 || !high) continue
    m.at([x, h - .18, z], origin, () => {
      for (const k of signs) {
        m.tube(green, [[0, -.176, 0], [.062 * k, -.064, .008], [.042 * k, .036, .015],
          [0, .094, 0]], .0065, 7, 17)
        m.at([.036 * k, .032, .017], [0, 0, -.38 * k], () => leaf(m, brass, origin, .047, .011, -.016 * k))
      }
      rosette(m, [0, 0, .012], .026)
    })
  }
  // A centre ornament facing out into the room, not into the mattress.
  if (!high) {
    m.at([0, .624, z + .021], front, () => {
      m.outline(brass, origin, oval(.276, .118, .055, 8), .008, 9)
      m.face(milk, origin, oval(.268, .11, .048))
    })
    for (const k of signs) m.at([.02 * k, .624, z + .024], [0, 0, k * -1.37],
      () => leaf(m, blue, origin, .077, .014, .004))
    rosette(m, [0, .624, z + .026], .031, blue)
  }
}

function double(m: Workshop) {
  const rise = (x: number) => 1.12 + .197 * exp(-6.6 * x * x) - .032 * cos(x * 7)
  const profile = (inset: number): XY[] => [[.89 - inset, -.28 - inset],
    ...sequence<XY>(53, i => {
      const x = (.89 - inset) * (1 - i / 26)
      return [x, -rise(x) + inset]
    }), [-.89 + inset, -.28 - inset]]
  m.at([0, 0, -1.023], front, () => {
    m.mould(rosewood, origin, [[-.036, profile(.017)], [-.021, profile(0)], [.019, profile(0)], [.035, profile(.017)]])
    m.outline(walnut, [0, .03, 0], profile(.023), .012, 9)
    m.outline(satinwood, [0, .035, 0], profile(.04), .004)
    m.outline(brass, [0, .036, 0], profile(.077), .014, 10)
  })
  capitonne(m, paint('damask', 0x854c42), 7, 4, .042, (u, v, lift) => {
    const x = (u - .5) * 1.62
    return [x, .55 + (rise(x) - .631) * v, -.987 + lift]
  })
  m.block(walnut, [0, .486, 1.027], [1.78, .296, .069], .011)
  m.block(rosewood, [0, .641, 1.027], [1.8, .036, .086], .011)
  for (const side of signs) {
    for (const end of signs) {
      const x = .9 * side, z = end * 1.03, top = end < 0 ? 1.279 : 1.126
      m.turn(rosewood, [x, 0, z], [[0, .041], [.021, .047], [.072, .05], [.12, .038],
        [.242, .03], [.253, .057], [.283, .057], [.294, .049], [.597, .049], [.611, .057],
        [.639, .057], [.655, .046], [top - .133, .033], [top - .111, .045], [top - .089, .043],
        [top - .074, .03], [top - .047, .045], [top - .026, .039], [top, 0]], 28)
      m.flutes(walnut, [x, 0, z], 12, [[.661, .046, 0], [.694, .047, .005],
        [top - .168, .038, .004], [top - .133, .034, 0]], .21)
      for (const y of [.27, .628, top - .102]) m.hoop(brass, [x, y, z], y > .75 ? .045 : .056, .004, 24, 8)
    }
    rosette(m, [.681 * side, .485, 1.064], .062)
    m.block(satinwood, [side * .412, .576, 1.063], [.707, .008, .004])
  }
}

function bedstead(m: Workshop, wide: boolean) {
  const r = wide ? .9 : .47, h = wide ? .61 : .55, d = wide ? 2.00 : 1.805
  if (wide) double(m)
  else {
    rails(m, false)
    rails(m, true)
  }
  for (const k of signs) {
    m.block(wide ? walnut : green, [k * (r - .029), h - .211, 0], [.054, .115, d + .042], .007)
    m.rod(wide ? satinwood : brass, [r * k, h - .236, -d / 2], [r * k, h - .236, d / 2], .006)
    for (const end of signs) {
      m.at([k * r, h - .198, end * (d / 2 - .049)], [0, 0, -k * pi / 2], () => screw(m, origin, .014))
    }
  }
  for (let i = 0; i < 13; i++) m.block(tone(walnut, .71), [0, h - .188, d * (i - 6) / 13],
    [2 * r - .056, .041, .096], .005)
  cushion(m, cut(0xfffbef), [0, h - .087, 0], [2 * r, .174, d])
  const pillow = (x: number, z: number) => {
    m.at([x, h + .049, z], [.081, .043 * sin(z * 19 + x), -.018], () => {
      cushion(m, cut(), origin, [wide ? .795 : .736, .108, .449], true)
      for (const k of signs) {
        m.tube(thread, sequence(33, i => {
          const t = i / 16 - 1
          return [.321 * k - k * .016 * t * t, .032 - .01 * t ** 4, .15 * t]
        }), .002, 6)
      }
    })
  }
  if (wide) {
    pillow(-.48, -.68)
    pillow(.35, -.66)
  } else pillow(0, -.62)
}

/** The coloured silk stitches lie on the rippled surface, rather than on a
 * plane above it. Three tints and three patterns from the same workbasket. */
function counterpane(m: Workshop, wide: boolean, motif: number) {
  const r = wide ? .9 : .47, foot = wide ? .966 : .866
  const cloth = (u: number, v: number, hem = 0): P => {
    const t = 2 * u - 1, drape = clamp((abs(t) - .82) / .18)
    const ruche = .011 * sin(46 * v + 2 * t) + .006 * cos(21 * v - 3 * t)
    const x = t * r / .82 + Math.sign(t) * drape * (.029 + ruche - r * .18 / .82)
    const line = (.004 * sin(v * tau * 8 + .71 * t) + .0037 * cos(18 * t - 5 * v)) * (1 - drape)
    const grid = abs(sin(pi * (t * 6 + v * 7)) * sin(pi * (t * 6 - v * 7))) ** .55
    return [x + Math.sign(t) * hem * drape, .017 + line + .009 * grid +
      hem * (1 - drape) - (.164 + ruche) * drape ** 1.33, foot - (foot + .397) * v + .016 * sin(8 * t) * v]
  }
  m.patch(cut(), 96, 81, (u, v) => {
    const [x, y, z] = cloth(u, v)
    return [x, y, z, .91 + 1.32 * y, u * 2.47 * r, z]
  })
  for (const side of signs) {
    for (const k of [0, .043, .14]) {
      const u = side < 0 ? k : 1 - k
      m.tube(k ? thread : honey, sequence(90, i => cloth(u, i / 89, .002)), k ? .0026 : .0045, 6, 0, false, .042)
    }
    for (let j = 0; j < 29; j++) {
      const [x, y, z] = cloth((side + 1) / 2, (j + .5) / 29)
      m.bead(honey, [x, y - .006, z], [.004, .008, .006], 6, 3)
      m.tube(thread, [[x, y - .008, z], [x + .009 * side, y - .023, z + .004],
        [x + .002 * sin(j), y - .041 + .006 * cos(j * 2), z + .005]], [.002, .0034, .005], 5)
    }
  }
  const sheet = (u: number, v: number) => cloth(u, .838 + .163 * v + .009 * cos(14 * u),
    .019 + .015 * exp(-147 * (v - .084) ** 2) + .003 * cos(44 * u + 6 * v))
  m.patch(thread, 93, 14, (u, v) => [...sheet(u, v), .94 + .044 * cos(47 * u), 2 * r * u, .26 * v])
  for (const edge of [0, .162, .214, 1]) m.tube(edge === .214 ? honey : thread,
    sequence(105, i => sheet(i / 104, edge)), edge ? .003 : .008, 7)
  // Raised feather-stitch; each chain doubles back below the next bud.
  const border = (u: number, v: number): P => {
    const [x, y, z] = sheet(.113 + .774 * u, v)
    return [x, y + .002, z]
  }
  const loops = wide ? 31 : 19
  m.tube(trim, sequence(loops * 9 + 1, j => border(j / (loops * 9), .38 + .103 * cos(j * tau / 9))), .0018)
  for (let i = 0; i < loops; i++) {
    for (const k of signs) {
      m.tube(honey, sequence(13, j => border((i + .5 + k * .238 * sin(j * pi / 12)) / loops,
        .328 + j * .026)), [.001, .003, .001], 5)
    }
  }
  // A central flower, compass or miniature sun in successive rings of yarn.
  const points = [7, 8, 12, 9][motif]
  for (const distance of [.103, .115, .19, .196]) {
    m.tube(distance < .14 ? honey : thread, sequence(92, i => {
      const a = i * tau / 92, d = distance + .009 * cos(points * a)
      return cloth(.5 + .413 * d * cos(a) / r, .464 + .76 * d * sin(a), .0029)
    }), .0021, 6, 0, true)
  }
  radial(points, a => {
    for (const k of signs) {
      m.tube(motif === 1 ? honey : thread, sequence(22, i => {
        const f = i / 21, d = (.039 + .121 * f)
        const b = a + k * .18 * sin(pi * f) + .11 * f
        return cloth(.5 + .413 * d * cos(b) / r, .464 + .76 * d * sin(b), .0034)
      }), [.002, .004, .002], 6)
    }
  })
}

const designs = {
  wendy:   [-3.1, -1.18, pi / 2, 0xbf7464, 0],
  john:    [3.1, 2.10, -pi / 2, 0x557989, 1],
  michael: [-3.1, .72, pi / 2, 0xc09b58, 2],
  parents: [-7.4, -1.75, 0, 0x849379, 3],
}

export function bed(p: House, name: keyof typeof designs, present: boolean) {
  const [x, z, yaw, tint, motif] = designs[name]
  const wide = name === 'parents', h = wide ? .61 : .55
  const title = `Bedstead · ${name}`, stop = footprint(p.s)
  const frame = name === 'john' ? p.live(title, [x, 0, z], yaw) : p.place(title, [x, 0, z], yaw)
  const body = name === 'john' ? frame : frame.parent as Group
  const pillow = group(body, wide ? .35 : 0, h + .10, wide ? -.66 : -.62)
  const perch = group(body, wide ? .9 : -.47 * Math.sign(yaw), wide ? 1.126 : .94, wide ? 1.03 : .93)
  const cover = p.live(`Embroidered counterpane · ${name}`, [x, h, z], yaw)
  const dye = scan('linen', tint, .38)
  let fold: ReturnType<typeof pleat> | undefined
  if (present) {
    carve(frame, m => bedstead(m, wide), scan('linen', 0xfffcf4, .366))
    carve(cover, m => counterpane(m, wide, motif), dye)
    const warp = (overFace: boolean) => (u: number, v: number, w: number): P => {
      const a = clamp((.874 - w) / 1.27), x = u / (wide ? .623 : .318)
      const load = exp(-1.76 * (x * x)) * (.107 + .102 * a + .05 * sin(9 * a) ** 2)
      const dome = overFace ? .163 * exp(-36 * (1 - a) ** 2 - 4 * x * x) : 0
      return [u, v + (load + dome) * clamp(a * 5), w - a * (overFace ? .441 : .055)]
    }
    const shapes = [warp(false), warp(true)]
    if (name === 'john') {
      // The outside hem crumples out sideways when John and his bedclothes
      // land together. His director moves the same cover from .55 to zero.
      shapes.push((x, y, z) => {
        const drop = Math.max(0, .018 - y)
        return [x + Math.sign(x) * .543 * drop, y + .945 * drop, z]
      })
      p.s.script!.details.push(() => fold?.ground(clamp((.224 - cover.position.y) / .224)))
    }
    fold = pleat(cover, shapes)
  }
  function show(on: boolean) {
    const drawn = present && on
    body.visible = cover.visible = drawn
    stop(x, z, wide ? 1.94 : 1.064, wide ? 2.19 : 1.96, yaw, drawn)
  }
  show(present)
  return {
    body, pillow, post: perch, cover, show,
    tuck(amount: number) {
      const head = clamp(amount - 1)
      fold?.(clamp(amount) - head, head)
    },
    dress(jane: boolean) {
      dye.color.setHex(jane ? name === 'wendy' ? 0xe4e1cc : 0xa67889 : tint)
    },
  }
}
