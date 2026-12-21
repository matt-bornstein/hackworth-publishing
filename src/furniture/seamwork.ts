import { tone, type Paint } from './finishes.ts'
import { front, pi, sequence, tau, type P, type Workshop } from './workshop.ts'

const { abs, cos, exp, min, sin } = Math

// These patterns are cut specifically for the loose seats and high-backed
// furniture. The much smaller carriage pads and room cushions use their own
// existing pattern in upholstery.ts.
type Section = [rise: number, girth: number, shade: number]
const boxing: Section[] = [
  [-1, 0, .62], [-.98, .86, .7], [-.81, .97, .72], [-.62, .987, .78],
  [-.53, .979, .69], [-.47, .985, .81], [-.31, .995, .9], [-.14, .999, .95],
  [.06, 1, .99], [.27, 1, 1], [.46, .992, .96], [.535, .981, .83],
  [.598, .98, .69], [.65, .99, .83], [.693, .983, .85], [.747, .978, .94],
  [.811, .965, .99], [.876, .941, 1], [.927, .906, 1], [.959, .852, 1],
  [.979, .779, 1], [.99, .68, 1], [.997, .49, 1], [1, 0, 1],
]

/** The soft boxing puckers inwards under the welt. Radial knife folds
 * open at the four corners and die away before reaching the sitting plane. */
export function seat(m: Workshop, p: Paint, [x, y, z]: P, [w, h, d]: P) {
  const steps = w > .7 ? 128 : 96
  const phase = 3.7 * w + 2.3 * x
  const cords: P[][] = [[], []]
  m.patch(p, steps, boxing.length - 1, (u, _v, i, j) => {
    const [rise, girth, shade] = boxing[j]
    const a = tau * u, sx = sin(a), sz = cos(a)
    const edge = (abs(sx) ** 11 + abs(sz) ** 11) ** (-1 / 11)
    const radius = .5 * girth * edge
    const corners = sin(2 * a) ** 6
    const pull = 19 * a + phase + 1.1 * sin(5 * a) + rise * cos(3 * a)
    const tuck = (.5 + .5 * cos(pull)) ** 6
    const lip = (.5 + .5 * cos(pull - 1.16)) ** 4
    const tension = (.3 + .7 * corners) * girth ** 7
    const gather = sin(13 * a + phase) + .67 * sin(23 * a - rise)
    const slack = h * tension * (.012 * gather + .013 * lip - .043 * tuck)
    const inset = .0054 * tension * tuck
    const px = x + sx * (w * radius - inset)
    const py = y + .5 * h * rise + slack
    const pz = z + sz * (d * radius - inset)
    if (i < steps && (j === 3 || j === 13)) {
      cords[j === 3 ? 0 : 1].push([px, py, pz])
    }
    const drop = 1 + (y + .5 * h - py) / min(w, d)
    return [px, py, pz, shade * (1 - .2 * tension * tuck), 2 * (px - x) * drop, -2 * (pz - z) * drop]
  }, true)
  m.tube(tone(p, .71), cords[0], .0048, 7, 0, true)
  m.tube(tone(p, .79), cords[1], .0048, 9, 0, true, .072)
}

/** Deeply bound diamond upholstery. Two converging bias cuts form each
 * crease; the narrower raised lip sits on just one side of the folded seam.
 * Pull lines radiate from the nail underneath each cloth-covered button. */
export function capitonne(
  m: Workshop, p: Paint, cols: number, rows: number, depth: number,
  place: (u: number, v: number, lift: number) => P,
) {
  const n = cols > 5 && rows > 2 ? 13 : 9
  function fold(t: number) {
    const f = t - Math.round(t)
    const lip = exp(-260 * (f - .079) ** 2)
    return abs(sin(pi * f)) ** .67 + .066 * lip
  }
  m.patch(p, cols * 2 * n, rows * n, (u, v) => {
    const x = cols * u, y = rows * v
    const offset = .032 * sin(pi * y) * cos(4.77 * x)
    const a = x + .5 * y + offset, b = x - .5 * y - offset
    const d1 = a - Math.round(a), d2 = b - Math.round(b)
    const distance = d1 * d1 + d2 * d2
    const warp = fold(a), weft = fold(b)
    const socket = exp(-58 * distance)
    const crease = cos(6 * Math.atan2(d1, d2) + .7 * sin(4 * x))
    const wrinkle = .064 * crease * exp(-13 * distance) * (1 - socket)
    const edge = min(1, 6 * min(x, cols - x), 5 * min(y, rows - y))
    const dome = (.67 * warp * weft + .165 * (warp + weft) + wrinkle) * edge
    const light = .48 + .52 * dome - .19 * socket
    return [...place(u, v, .0015 + depth * dome), light, x * .57, y * .265]
  })
  const button = tone(p, .82)
  for (let j = 1; j < rows; j++) {
    for (let i = j % 2 ? .5 : 1; i < cols; i++) {
      m.at(place(i / cols, j / rows, .005), front, () => {
        // Recess, wrapped skirt, pinched welt and the crown of the button.
        m.turn(button, [0, 0, 0], [
          [0, .014, .41], [.005, .013, .62], [.007, .014, .78], [.009, .014, .97],
          [.011, .012, .72], [.013, .011, .98], [.016, .007], [.017, 0],
        ], cols > 5 ? 14 : 10, 1, false)
      })
    }
  }
}

/** The end of the padded arm is pulled tight by the brass stud rows.
 * Coordinates here are on the cut face, so +Y points out at the viewer. */
export function scrollEnd(m: Workshop, p: Paint, center: number, side: number, r: number) {
  m.patch(p, 84, 12, (u, v) => {
    const a = tau * u, d = 1 - v
    const ripple = (.5 + .5 * cos(26 * a + .9 * sin(6 * a) + 4 * v)) ** 4
    const pinch = ripple * d ** 3 * sin(pi * v)
    const x = center + .106 * d * sin(a), z = r * .843 * d * cos(a)
    return [x, .0004 + .0068 * (1 - d * d) - .003 * pinch, z, .86 + .14 * v - .37 * pinch, x * 2, -z * 2]
  }, true)
  m.patch(p, 76, 16, (u, v) => {
    const h = .189 + (abs(center) - .297) * u
    const t = 2 * v - 1
    const valley = (.5 + .5 * cos(tau * (h - .204) / .032 + .48 * sin(7 * v))) ** 3
    const pinch = valley * t ** 4
    const lift = .0061 * sin(pi * u) ** .36 * (1 - t * t) * (1 - .4 * pinch)
    const z = r * (-.105 + t * .655)
    return [-side * h, .00025 + lift, z, .95 - .28 * pinch, -side * h * 2, -z * 2]
  }, false, side < 0)
  const welt = tone(p, .72)
  m.tube(welt, sequence<P>(67, i => {
    const a = i * .032 * pi, taper = .9 - .0119 * i
    return [center - side * .118 * taper * sin(a), .007 - .0038 * taper ** 2, r * taper * cos(a)]
  }), .0051, 9, 0, false, .036)
}
