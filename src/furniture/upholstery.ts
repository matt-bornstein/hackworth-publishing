import { brass, gilt, paint, rosewood, tone, type Paint } from './finishes.ts'
import { capitonne, scrollEnd, seat } from './seamwork.ts'
import { front, mix, model, pi, sequence, signs, tau, type P, type Sample, type Workshop, type XY } from './workshop.ts'

const { sin, cos, abs, pow, min } = Math

/** Feather-filled cushion built in sections, with a pinched welt, a slight
 * crown and little puckers where the cover is gathered into the seam. */
export function cushion(m: Workshop, p: Paint, [x, y, z]: P, [w, h, d]: P, soft = false) {
  // height, fraction of full girth, shading
  const contour = soft
    ? [[-1, 0, .62], [-.89, .57, .79], [-.6, .82, .9], [-.28, .94, .87], [0, 1, .78],
      [.15, .961, .79], [.36, .929, .96], [.53, .884, 1], [.67, .82, 1],
      [.8, .725, 1], [.91, .54, 1], [.99, .267, 1], [1, 0, 1]]
    : [[-1, 0, .62], [-.98, .86, .7], [-.81, .97, .72], [-.62, .987, .78],
      [-.49, .982, .81], [-.12, 1, .94], [.27, 1, 1], [.54, .983, .9],
      [.65, .99, .82], [.74, .979, .97], [.84, .955, 1], [.93, .897, 1],
      [.98, .76, 1], [.997, .49, 1], [1, 0, 1]]
  const n = soft ? 88 : w > .7 ? 72 : 48
  const pleat = (a: number, v: number) =>
    Math.max(0, sin(13 * a + .94 * sin(7 * a) + v * cos(3 * a) + 4 * w)) ** 5
  function point(a: number, j: number): P {
    const [v, r] = contour[j]
    const k = soft ? 4.8 : 11
    const edge = pow(pow(abs(sin(a)), k) + pow(abs(cos(a)), k), -1 / k)
    const gather = sin(a * 17 + x * 18) + .8 * sin(a * 21 - v)
    const wrinkle = (gather - pleat(a, v) * 1.4) * r ** 6 * (soft ? .005 : .0015)
    const b = .5 * r * edge
    return [
      x + (w * b + wrinkle) * sin(a),
      y + .5 * h * v + wrinkle,
      z + (d * b + wrinkle) * cos(a),
    ]
  }
  m.patch(p, n, contour.length - 1, (u, _v, _i, j) => {
    const [px, py, pz] = point(tau * u, j)
    const drop = 1 + (y + .5 * h - py) / Math.min(w, d)
    const [rise, girth, shade] = contour[j]
    const crease = pleat(u * tau, rise) * girth ** 7
    return [px, py, pz, shade * (1 - .17 * crease), 2 * (px - x) * drop, -2 * (pz - z) * drop]
  }, true)
  for (const j of soft ? [4] : [3, 8]) {
    m.tube(tone(p, .74), sequence(n, i => point(i * tau / n, j)), soft ? .004 : .0048, 7, 0, true)
  }
  if (soft) {
    // A box pleat flares out beyond the pillow case's sewn welt.
    function flange(a: number, v: number): P {
      const [px, py, pz] = point(a, 4)
      const extension = .024 * v * (1 + .14 * cos(16 * a))
      const flutter = .014 * sin(14 * a + .8 * sin(9 * a)) - .008 * cos(21 * a)
      return [px + extension * sin(a), py + flutter * v, pz + extension * cos(a)]
    }
    for (const side of signs) {
      m.patch(tone(p, side > 0 ? .97 : .76), n, 2, (u, v) => {
        const [px, py, pz] = flange(tau * u, v)
        return [px, py + .0006 * side, pz, 1 - .22 * (1 - v), u * 4, v * .1]
      }, true, side > 0)
    }
    m.tube(tone(p, .68), sequence(n, i => flange(tau * i / n, 1)), .0023, 5, 0, true)
  }
}

/** Intersecting bias seams gather into a staggered lattice of real buttons.
 * Lift is applied normal to the particular chair/back/headboard surface. */
export function quilt(
  m: Workshop, p: Paint, cols: number, rows: number, depth: number,
  place: (u: number, v: number, lift: number) => P,
) {
  const detail = cols >= 7 && rows > 2 ? 10 : 7
  m.patch(p, cols * 2 * detail, rows * detail, (u, v) => {
    const x = u * cols, y = v * rows
    const pull = .036 * sin(pi * y) * cos(5 * x)
    const a = abs(sin(pi * (x + y / 2 + pull))), b = abs(sin(pi * (x - y / 2 - pull)))
    const edge = min(1, 6 * min(x, cols - x), 4 * min(y, rows - y))
    const tuck = .074 * sin(27 * x + y) * sin(11 * y) * Math.exp(-3 * (a * a + b * b))
    const puff = (.62 * (a * b) ** .43 + .19 * (a + b) + tuck) * edge
    const t = .48 + .52 * puff - .17 * Math.exp(-7 * (a * a + b * b))
    return [...place(u, v, .0015 + depth * puff), t, x * .57, y * .265]
  })
  const button = tone(p, .78)
  for (let j = 1; j < rows; j++) {
    for (let i = j % 2 ? .5 : 1; i < cols; i++) {
      m.at(place(i / cols, j / rows, .007), front, () => {
        m.turn(button, [0, 0, 0], [[0, .011, .56], [.006, .013], [.011, .012], [.014, .008], [.015, 0]],
          cols >= 7 ? 12 : 9, 1, false)
      })
    }
  }
}

function bun(m: Workshop, x: number, z: number, carved: boolean) {
  m.turn(rosewood, [x, 0, z], [
    [.012, .034], [.024, .041], [.035, .041], [.043, .032], [.056, .052],
    [.078, carved ? .056 : .065], [.093, carved ? .057 : .067], [.108, carved ? .052 : .06],
    [.12, .041], [.127, .042], [.139, .056],
  ], 18)
  if (carved) m.flutes(rosewood, [x, 0, z], 11, [
    [.054, .05, 0], [.067, .062, .004], [.086, .068, .008], [.101, .065, .007], [.116, .049, 0],
  ], .31)
  m.turn(brass, [x, 0, z], [[0, .029], [.009, .036], [.017, .036]], 12)
  m.hoop(brass, [x, .115, z], .049, .004, 12)
}

/** The whole roll (not a cylinder atop a box) runs around the back and arms.
 * The outer shell tucks under the apron, the inner panel is deeply pulled. */
function roll(m: Workshop, p: Paint, length: number, r: number, cy: number, cols: number, arm = 0) {
  const outside = 23, skirt = 16
  const profile: XY[] = [
    [.17, r * .58], [.35, r * .76], [cy - .077, r * .7], [cy - .045, r * .91],
    ...sequence<XY>(19, i => [cy + .125 * sin(i * pi / 19), r * cos(i * pi / 19)]),
    ...sequence<XY>(skirt + 1, j => [
      mix(cy - .14, .24, j / skirt), -r * mix(.975, .92, j / skirt) - .003 * sin(pi * j / skirt),
    ]),
    [.18, -r * .85], [.17, -r * .76],
  ]
  const crown = (u: number) => arm ? .028 * (u - .5) * arm : .018 * sin(pi * u)
  const coord = (u: number, v: number, dz: number): P => [
    (u - .5) * length, .35 + v * (cy - .427 + crown(u)), (.76 - .06 * v) * r + dz,
  ]
  const spacing = [0]
  for (let i = 1; i <= profile.length; i++) {
    const [y, z] = profile[i % profile.length], prev = profile[i - 1]
    spacing.push(spacing[i - 1] + Math.hypot(y - prev[0], z - prev[1]))
  }
  const segments = arm ? 42 : cols * 11
  function section(u: number, j: number): Sample {
    const [y, z] = profile[j % profile.length]
    const f = min(1, Math.max(0, (y - .35) / (cy - .427)))
    const pleats = ((1 + cos(tau * cols * u + .17 * j)) * .5) ** 4 * sin(pi * u)
    const pinch = j >= 3 && j < outside ? pleats * Math.exp(-.023 * (j - 7) ** 2) : 0
    // Tension along the outside of the rolled arm: long ripples disappear
    // near the centre of the panel and gather into the two fitted seams.
    const v = Math.max(0, min(1, (j - outside) / skirt))
    const span = sin(pi * u) * sin(pi * v)
    const valley = (.5 + .5 * cos(tau * (cols * 2 * u + .23 * sin(6 * v)) + .43 * sin(17 * u))) ** 5
    const pull = span ** .48 * valley * (1 - .77 * sin(pi * v))
    const bow = .002 * span - .014 * pull
    return [(u - .5) * length, y + crown(u) * f - .007 * pinch, z - .006 * pinch - bow,
      .78 + .22 * f - .16 * pinch - .23 * pull, u * length * 2, spacing[j] * 2]
  }
  m.patch(p, segments, profile.length, (u, _v, _i, j) => section(u, j))
  for (const j of [18, outside + skirt]) {
    const seam = sequence<P>(segments + 1, i => {
      const [x, y, z] = section(i / segments, j)
      return [x, y, z]
    })
    m.tube(tone(p, .8), seam, j === 18 ? .0048 : .0038, 6)
  }
  // On the arms, omit the portion concealed inside the back.
  capitonne(m, p, cols, 3, arm ? .039 : .054, (u, v, lift) =>
    coord(!arm ? u : u * .77 + (arm > 0 ? .23 : 0), v, lift))
  for (const side of signs) {
    const u = (side + 1) / 2
    const end = profile.map<XY>(([y, z]) => [
      -side * (y + crown(u) * min(1, Math.max(0, (y - .35) / (cy - .427)))), z,
    ])
    // Rotate the local horizontal tooling plane onto the cut end of the roll.
    m.at([side * length / 2, 0, 0], [0, 0, -side * pi / 2], () => {
      m.face(p, [0, 0, 0], end)
      if (arm !== side) return
      const welt = tone(p, .72)
      const center = -side * (cy + crown(u))
      m.outline(welt, [0, .002, 0], end, .006)
      scrollEnd(m, p, center, side, r)
      m.bead(brass, [center, .003, 0], [.018, .009, .018], 10)
      for (let i = 0; i < 13; i++) {
        const a = (i / 12 - .04) * pi
        m.bead(gilt, [center - side * .1 * sin(a), .004, r * .78 * cos(a)], [.0075, .005, .0075], 6, 3)
      }
      for (let i = 0; i < 16; i++) {
        const y = .204 + i * .032
        for (const k of signs) {
          m.bead(brass, [-side * y, .004, k > 0 ? r * .54 : -r * .75], [.0065, .005, .0065], 6, 3)
        }
      }
    })
  }
}

function chesterfield(width: number, fabric: string, single: boolean) {
  const p = paint('damask', fabric)
  return model(`${single ? 'Club chair' : 'Chesterfield'} · ${p.color.getHexString()}`, m => {
    const half = width / 2, radius = single ? .117 : .146, inner = half - 2 * radius
    for (const side of signs) {
      for (const end of signs) bun(m, side * (half - .124), end * .384, !single)
    }
    m.block(rosewood, [0, .154, -.006], [width - .087, .055, .927], .009, .055)
    m.block(brass, [0, .151, -.005], [width - .085, .005, .93], .001, .055)
    m.block(tone(p, .7), [0, .235, -.022], [width - .069, .138, .92], .022, .044)
    // Narrow buttoned front rail below the loose cushions.
    capitonne(m, p, single ? 3 : 10, 2, .033, (u, v, lift) =>
      [(u - .5) * (2 * inner + .067), .174 + .127 * v, .44 + lift])
    const threadCount = Math.ceil(width * 58)
    for (const y of [.175, .298]) {
      const line = sequence<P>(threadCount, i => [(i / (threadCount - 1) - .5) * (2 * inner + .088), y, .445])
      m.tube(tone(p, .73), line, .006, 9, 0, false, .046)
    }
    const count = single ? 1 : 3, cushionWidth = (2 * inner + .07) / count
    for (let i = 0; i < count; i++) {
      seat(m, p, [(i + .5 - count / 2) * cushionWidth, .37, .06], [cushionWidth - .006, .16, .8])
    }
    m.at([0, 0, -.369], [0, 0, 0], () => roll(m, p, width - .045, .131, single ? .824 : .787, single ? 4 : 10))
    for (const side of signs) {
      m.at([side * (half - radius), 0, -.001], [0, -side * pi / 2, 0],
        () => roll(m, p, .978, radius, .753, 3, side))
    }
  })
}

export function sofa(fabric = '#fff1da') {
  return chesterfield(3, fabric, false)
}

export function armchair(fabric = '#a24437') {
  return chesterfield(1.05, fabric, true)
}
